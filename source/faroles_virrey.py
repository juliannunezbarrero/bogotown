"""Recalcular las hileras estimadas desde los senderos empaquetados."""
import gzip, json, math, re
from pathlib import Path

base = Path(__file__).resolve().parents[1]
celdas = [(i,2) for i in range(-2,6)]+[(i,3) for i in range(-2,1)]
arboles, trazos, sendas, puntos = [], [], [], []
for i,j in celdas:
    with gzip.open(base/f'dist/ciudad/{i}_{j}.bin') as f:
        vias,lotes,zonas,copas,*_ = json.load(f)
    arboles.extend((x/10,z/10) for x,z,*_ in copas if 4000<z<5800)
    for t,r,*_ in zonas:
        if t not in (6,7,9): continue
        r=[(x/10,z/10) for x,z in r]
        trazos.append((r,{6:1.14,7:1.5,9:5.1}[t]))
        if t!=9 and abs(r[-1][0]-r[0][0])>=8 and all(430<=z<545 for x,z in r):
            sendas.append((r,t))
    for w,_,_,r,*_ in vias:
        trazos.append(([(x/10,z/10) for x,z in r],w/100+1.1))
    for _,_,_,r,*_ in lotes:
        trazos.append(([(x/10,z/10) for x,z in r+r[:1]],1.3))

def cerca(x,z,segmentos):
    for a,h,u,v,l,r in segmentos:
        if abs(x-a)>abs(u)+r or abs(z-h)>abs(v)+r: continue
        t=min(1,max(0,((x-a)*u+(z-h)*v)/l))
        if math.hypot(x-a-t*u,z-h-t*v)<r: return True
    return False

segmentos=[(x,z,a-x,h-z,(a-x)**2+(h-z)**2,r) for fila,r in trazos
           for (x,z),(a,h) in zip(fila,fila[1:]) if (x,z)!=(a,h) and min(z,h)<560 and max(z,h)>410]
muebles=[(float(p[3]),float(p[4])) for l in (base/'source/parques.tsv').read_text().splitlines()
         if (p:=l.split('\t'))[0]=='Parque El Virrey']
# Postes altos, línea de alta tensión, puentes y muebles que ya ocupan sitio.
js=(base/'dist/farolesVirrey.js').read_text()
for nombre in ('altos','torresLinea'):
    muebles+=[(x,z) for x,z in json.loads(re.search(r'export const '+nombre+r'=(\[\[.*?\]\])',js)[1])]
fijos=[(x/1,z/1) for x,z in ((-301.6,483.6),(182.3,461),(349,458.5))]
fijos+=[(x+u*s,z+v*s) for x,z,a in ((-303.48,490.05,-1.285),(-102.06,488.69,1.909),(4.6,487.11,1.5),(180.38,467.53,1.863),
        (344.88,464.93,-.992),(911.97,453.63,-.785)) for u,v in [(math.cos(a),math.sin(a))] for s in range(-8,9)]
for fila,tipo in sendas:
    if fila[0][0]>fila[-1][0]: fila=fila[::-1]
    pasos=[math.dist(a,b) for a,b in zip(fila,fila[1:])]
    n=max(1,round(sum(pasos)/17.8))
    for k in range(n):
        for offset in (0,1.6,-1.6,3.4,-3.4,5,-5):
            s=(k+.5)*sum(pasos)/n+offset
            if s<=0 or s>=sum(pasos): continue
            for i,l in enumerate(pasos):
                if s<=l: break
                s-=l
            A,B=fila[i],fila[i+1]
            a=math.atan2(B[1]-A[1],B[0]-A[0])
            u,v=math.cos(a),math.sin(a)
            for lado in ([1,-1] if A[1]<460 else [-1,1]):
                d=lado*(1.59 if tipo==6 else 1.95)
                x,z=round(A[0]+s*u-d*v,2),round(A[1]+s*v+d*u,2)
                if not -520<x<1160 or 51<x<137 and z<512: continue
                if 624<x<659 or 904<x<919 or 1005<x<1017:continue
                if cerca(x,z,segmentos):continue
                if any(math.hypot(x-X,z-Z)<1.8 for X,Z in arboles):continue
                if any(math.hypot(x-X,z-Z)<2.5 for X,Z in muebles):continue
                if any(math.hypot(x-X,z-Z)<1.7 for X,Z in fijos):continue
                if any(math.hypot(x-X,z-Z)<9 for X,Z,_ in puntos):continue
                puntos.append((x,z,round(a-lado*math.pi/2,3)))
                break
            else: continue
            break
salida={}
for x,z,a in sorted(puntos):
    key=f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
    salida.setdefault(key,[]).append([x,z,a])
print(len(puntos),{k:len(r) for k,r in salida.items()})
p=base/'dist/farolesVirrey.js'
s=p.read_text().split('// Hileras generadas')[0] if p.exists() else ''
p.write_text(s+'// Hileras generadas por source/faroles_virrey.py. [x,z,ángulo hacia la senda]\nexport const hileras={\n'+',\n'.join(json.dumps(k)+':'+json.dumps(v,separators=(',',':')) for k,v in sorted(salida.items()))+'\n}\n')
