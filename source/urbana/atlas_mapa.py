"""Vías y zonas del mapa del juego (dist/ciudad/urbana/atlas.bin), tal como están hoy en las celdas.
   uv run --with shapely,numpy python source/urbana/atlas_mapa.py
Conserva las anclas de barrios, que atlas.py calcula con la caché. completar_zonas.mjs y ampliar.py
también escriben en el atlas, pero sólo lo suyo: este guion va después y deja el conjunto exacto."""
import gzip,json,pathlib
import numpy as np,shapely.geometry as sh
D=pathlib.Path(__file__).resolve().parents[2]/'dist/ciudad/urbana'
leer=lambda p:json.loads(gzip.decompress(p.read_bytes()))
# Capas que no son una zona del mapa: el fondo de los árboles de ladera (el pasto ya sale de
# sueloPintado.js) y los pisos de un predio.
FUERA={'ladera','tierra','recebo','asfalto'}
V=[];G=[]
for k in sorted(tuple(map(int,f.stem.split('_'))) for f in D.glob('*_*.bin')):
    d=leer(D/f'{k[0]}_{k[1]}.bin')
    for v in d[0]:
        l=sh.LineString(np.array(v[3])/10)
        if l.length>=.8:V.append([v[1],v[2],[[round(x),round(z)] for x,z in l.simplify(.75).coords]])
    for t,r,*e in d[2]:
        e=e[0] if e else ''
        if t>5 or len(r)<3 or e in FUERA:continue
        p=sh.Polygon(np.array(r)/10)
        if p.area>430:G.append([t,[[round(x),round(z)] for x,z in p.simplify(1.8).exterior.coords][:-1],*([e] if e in ('cobertura','prado') else [])])
# Las calzadas de TransMilenio que son la calle misma, como la Caracas bajo el metro, no están en las celdas.
t=(D.parents[1]/'viasTroncal.js').read_text()
V+=[[c,n,[[round(x),round(z)] for x,z in p]] for n,c,_,p in json.JSONDecoder().raw_decode(t[t.index('=[')+1:])[0]]
# Las celdas del centro y del norte tienen su propio atlas, sin las zonas que completó completar_zonas.mjs:
# ésas van aquí, salvo en las celdas que tapa la capa urbana.
for dir in ('norte','.'):
    for f in sorted((D.parent/dir).glob('*_*.bin')):
        if not f.stem.replace('_','').replace('-','').isdigit() or (D/f.name).exists() or dir=='.' and (D.parent/'norte'/f.name).exists():continue
        for t,r,*e in leer(f)[2]:
            if t>5 or len(r)<3 or e[:1]!=['cobertura']:continue
            p=sh.Polygon(np.array(r)/10)
            if p.area>430:G.append([t,[[round(x),round(z)] for x,z in p.simplify(1.8).exterior.coords][:-1],'cobertura'])
# El mapa pinta en orden: como en el juego, el prado de un predio va debajo y el agua sobre el verde.
G.sort(key=lambda z:(z[2:]!=['prado'],z[0]))
G=[z[:2] if z[2:]==['prado'] else z for z in G]
a=D/'atlas.bin';antes=leer(a);datos=[V,G,antes[2]]
if datos!=antes:a.write_bytes(gzip.compress(json.dumps(datos,ensure_ascii=False,separators=(',',':')).encode(),compresslevel=9,mtime=0))
print('Atlas',len(V),'vías',len(G),'zonas',len(antes[2]),'anclas','actualizado' if datos!=antes else 'igual')
