"""Dibuja la planta real de una estación contra la del juego. Uso: planta.py salida.png id [id...]"""
import json,sys,subprocess
from math import cos,sin,hypot
from PIL import Image,ImageDraw,ImageFont
from shapely.geometry import Polygon,LineString,box,shape
G=str(__import__('pathlib').Path(__file__).resolve().parents[3])
sys.path.insert(0,G+'/source/transmilenio')
from inventario import local,partes
ESQ=[(f['properties'],local(f)) for f in json.load(open('oficial/esquemas.json'))['features']]
PUE=[(f['properties'],local(f)) for o in(0,1000) for f in json.load(open(f'oficial/puentes_{o}.json'))['features'] if f['properties']['TIPOPUENTE']=='Peatonal']
OSM=json.load(open('osm/extracto.json'))
BUS=[(w[1],[(x,z) for _,x,z in w[2]]) for w in OSM['busway'] if len(w[2])>1]
PEA=[(w[1],[(x,z) for _,x,z in w[2]]) for w in OSM['peat'] if len(w[2])>1]
STOP=[(s[1].get('name'),s[2],s[3]) for s in OSM['stop'] if s[1].get('public_transport')=='stop_position']
txt=open(G+'/dist/estacionesTM.js').read()
EST=json.loads(txt.split('estacionesDistritales = ')[1].split('\n]\n')[0]+']')
COL={'Vagon':(200,30,50),'Conexa':(230,140,30),'Transicion':(240,200,60),'Externa':(170,120,200),'Conexion':(90,180,220),'Entrada':(40,160,80),'Plataforma':(220,80,120),'Edificio':(110,110,110)}
def tipo(p):
    s=p['secciontipo'];
    for k in ('Vagon','Transicion','Plataforma','Edificio','Entrada','Externa'):
        if s.startswith(k[:5]): return k
    return 'Conexion' if s.startswith('Conx') or s=='Conexion' else 'Conexa'
def dibujar(cx,cz,R=130,T=900):
    im=Image.new('RGB',(T,T),(247,246,242)); d=ImageDraw.Draw(im,'RGBA'); k=T/(2*R)
    f=lambda p:((p[0]-cx+R)*k,(p[1]-cz+R)*k); V=box(cx-R,cz-R,cx+R,cz+R)
    for p,g in PUE:
        if g.intersects(V):
            for q in partes(g,'Polygon'): d.polygon([f(c) for c in q.exterior.coords],fill=(120,150,255,90),outline=(60,80,220))
    for t,l in PEA:
        if LineString(l).intersects(V): d.line([f(c) for c in l],fill=(20,120,20) if t.get('bridge') else (150,60,200) if t.get('tunnel') else (180,205,180),width=3 if t.get('bridge') or t.get('tunnel') else 1)
    for t,l in BUS:
        if LineString(l).intersects(V): d.line([f(c) for c in l],fill=(90,90,90) if not t.get('bridge') else (0,0,0),width=2)
    for p,g in ESQ:
        if g.intersects(V):
            c=COL[tipo(p)]
            for q in partes(g,'Polygon'): d.polygon([f(c) for c in q.exterior.coords],fill=c+(150,),outline=c)
    for n,x,z in STOP:
        if V.contains(LineString([(x,z),(x+.1,z)])): u,v=f((x,z)); d.ellipse([u-4,v-4,u+4,v+4],fill=(0,0,255))
    for e in EST:
        id_,n,x,z,a,tp,L,A,m,co,anx=e
        if hypot(x-cx,z-cz)>R*1.5: continue
        for u,v,g,l,w in anx:
            X=x+u*cos(a)-v*sin(a);Z=z+u*sin(a)+v*cos(a);b=a+g
            pts=[(X+s*cos(b)-t*sin(b),Z+s*sin(b)+t*cos(b)) for s,t in[(-w/2,-l/2),(w/2,-l/2),(w/2,l/2),(-w/2,l/2)]]
            d.polygon([f(c) for c in pts],outline=(0,0,0)); d.line([f(c) for c in pts+[pts[0]]],fill=(0,0,0),width=3)
    return im,d
if __name__=='__main__':
    ids=sys.argv[2:]; E={e[0]:e for e in EST}; ims=[]
    font=ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc',28)
    for i in ids:
        e=E[i]; im,d=dibujar(e[2],e[3],max(110,e[6]*.8),640); d.text((8,6),f'{i} {e[1]}',fill=(0,0,0),font=font); ims.append(im)
    n=min(4,len(ims)); m=-(-len(ims)//n); S=Image.new('RGB',(n*640,m*640))
    for j,im in enumerate(ims): S.paste(im,(j%n*640,j//n*640))
    S.save(sys.argv[1])
