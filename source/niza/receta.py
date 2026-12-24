"""Pasa las cuadras de Niza a la receta mediaNiza: una sola familia de láminas por celda, jardín en vez de baldosa y andén de losa con
franja verde. Tres celdas de Niza VIII no tenían receta: entran con su ficha de Catastro (source/casas/datos.py).
Cambia media_celdas.json, norte_celdas.json, dist/casasIndice.js y los bloques de esas tres celdas; da lo mismo que publicar.py, sin tocar
los demás bloques. Uso: uv run -q --with shapely python source/niza/receta.py   (idempotente)"""
import hashlib,json,os,re,sys
A=os.path.dirname(os.path.abspath(__file__));C=A+'/../casas/';sys.path.insert(0,C)
from celdas import abrir
from respetar import respetados
G=A+'/../../dist/casasIndice.js'
NUEVAS=['-14_-10','-13_-10','-12_-10']
MIAS=sorted(['-16_-7','-16_-6','-15_-8','-15_-7','-15_-6','-15_-5','-14_-8','-14_-7','-14_-6','-14_-5','-13_-7','-13_-6','-12_-6','-14_-9','-13_-9','-13_-8','-12_-9','-12_-8',
 '-11_-9','-11_-8','-17_-10','-16_-10']+NUEVAS)
def pasar(d,lista,unir):
    for k in list(d):
        l=lista(d[k])
        if k!='mediaNiza' and set(l)&set(MIAS):d[k]=unir([c for c in l if c not in MIAS])
    return d
for f in('media','norte'):
    p=C+f'familias/{f}_celdas.json';d=pasar(json.load(open(p)),list,list)
    if f=='media':d['mediaNiza']=MIAS
    open(p,'w').write(json.dumps(d,separators=(',',':')))
J=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False)
s=open(G).read();m=re.search(r'const recetas=(\{.*?\})\nconst bloques=(\{.*?\})\n',s);d=pasar(json.loads(m[1]),str.split,' '.join);d['mediaNiza']=' '.join(MIAS);b=json.loads(m[2])
area=lambda p:abs(sum(p[k][0]*p[k-1][1]-p[k-1][0]*p[k][1] for k in range(len(p))))/200
for c in NUEVAS:
    no=respetados(c);f=json.load(open(C+f'datos/{c}.json'));i,j=map(int,c.split('_'));k=f'{i//4}_{j//4}';p=A+f'/../../dist/ciudad/casas/{k}.json'
    t=json.load(open(p)) if os.path.exists(p) else {}
    t[c]={str(e[0]):f[str(e[0])] for e in abrir(c)[1] if e[0] not in no and e[1]<=8 and e[2] in(0,1,3,5,6) and area(e[3])<=6000}
    x=json.dumps(dict(sorted(t.items())),separators=(',',':')).encode();open(p,'wb').write(x);b[k]=hashlib.sha256(x).hexdigest()[:8];print(c,len(t[c]),'fichas')
open(G,'w').write(s[:m.start(1)]+J(d)+'\nconst bloques='+J(b)+s[m.end(2):])
