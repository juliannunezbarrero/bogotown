"""Comprobar continuidad, índices y obstáculos sobre los ejes de la ampliación."""
from base import *
from collections import Counter
dir=dist/'ciudad';dest=dir/'urbana'
n=nuevas();prev=existentes();todo=prev|n
assert len(todo)==len(prev)+len(n)
assert len(set(i*256+j for i,j in todo))==len(todo)
pendientes=[(0,0)]
resto=todo-{(0,0)}
for i,j in pendientes:
    for k in [(i+1,j),(i-1,j),(i,j-1),(i,j+1)]:
        if k in resto:resto.remove(k);pendientes.append(k)
assert not resto,sorted(resto)
per=perimetro()
assert per.difference(sh.coverage_union_all([caja(*k) for k in todo])).area<1
paginas={}
for k in todo:
    ij=tuple(round(m/3) for m in k)
    if ij in paginas:continue
    ruta=dir/'mdt'/(nombre(*ij)+'.bin')
    if not ruta.exists():ruta=dest/'mdt'/(nombre(*ij)+'.bin')
    paginas[ij]=np.frombuffer(gzip.decompress(ruta.read_bytes()),'<i2').reshape(103,103).cumsum(0).cumsum(1)
error=[]
for (i,j),g in paginas.items():
    if (i+1,j) in paginas:error.append(abs(paginas[i+1,j][:,:7]-g[:,-7:]).max())
    if (i,j+1) in paginas:error.append(abs(paginas[i,j+1][:7,:]-g[-7:,:]).max())
print('Páginas',len(paginas),'salto máximo',max(error)/40,'m',flush=True)
calles=[];dueno=[];totales=Counter()
for k in sorted(todo):
    ruta=dest if k in n else dir/'norte' if max(map(abs,k))>11 else dir
    data=leer(ruta/(nombre(*k)+'.bin'))
    for cm,cat,nom,r,*_ in data[0]:
        calles.append(sh.LineString(r));dueno.append(k)
    if k in n:
        for l,v in zip('vias edificios zonas arboles bordillos nodos'.split(),data):totales[l]+=len(v)
print('Nuevas',totales,flush=True)
tree=sh.STRtree(calles)
problemas=[];arboles=0;polys=[];llaves=[];invalidas=0
def cotejar():
    global invalidas
    if not polys:return
    invalidas+=int(sum(~sh.is_valid(polys)))
    a,b=tree.query(polys,predicate='dwithin',distance=10.)
    for u,v in zip(a,b):problemas.append([llaves[u],dueno[v],int(v)])
    polys.clear();llaves.clear()
for k in sorted(n):
    d=leer(dest/(nombre(*k)+'.bin'))
    for i,(_,h,perfil,r,fr) in enumerate(d[1]):
        assert len(r)>=3 and all(0<=l<len(r) for l in fr) and 1<=h<=65 and 0<=perfil<8
        polys.append(sh.Polygon(r));llaves.append((k,i))
    if len(polys)>6000:cotejar()
    if d[3]:arboles+=len(tree.query(sh.points([p[:2] for p in d[3]]),predicate='dwithin',distance=12.)[0])
cotejar()
print('Anillos inválidos',invalidas,'conflictos de fachada a 1 m',len(problemas),'árboles a 1,2 m',arboles,flush=True)
(cache/'conflictos.json').write_text(json.dumps(problemas))
assert max(error)<=1 and not invalidas and not problemas and not arboles
