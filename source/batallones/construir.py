"""Datos de dist/batallones.js: lo que se ve desde la calle de los batallones y cantones de Bogotá.
Toma las huellas públicas de Catastro que ya están en las celdas y source/batallones/entrada.json (linderos y canchas de
OpenStreetMap, ODbL; copas y tono de cubierta, mirados en la aérea). Los edificios son volúmenes genéricos: el estilo
sale del tono de la cubierta y ninguno se identifica. Idempotente: no cambia las celdas.
  python3 source/batallones/construir.py"""
import gzip,json,math,os,sys
RAIZ=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
sys.path.insert(0,os.path.join(RAIZ,'source/predios'))
from prediosGrandes import rectangulos,dentro,area,celda,texto
E=json.load(open(os.path.join(RAIZ,'source/batallones/entrada.json')))
# Ya tienen modelo en institucionalOnce.js (Carrera 11) y calle100.js.
AJENOS={684478714,1608453461,1441369097,586078641,1900259779,1666242611,2064918887,341363250,476776200,826166248,814069399,1694318601,1344099974,2052984006,1472725587}
# Frentes que se ven en las fotos de calle.
ESTILO={728864387:'colonial',1057127546:'colonial',1248523585:'ladrillo',470903224:'blanco',656746449:'blanco',2048354916:'iglesia',1986265301:'concreto',2220439131:'taller',2220189227:'taller'}
# Casetas de Catastro bajo la cubierta de la portada de la Carrera 46, que va aparte, y una que pisa la entrada del Cantón Sur.
SOBRAN={2218366466,2215253504,2215253505,2215253506}
# Guardia Presidencial: Catastro conserva los lotes viejos; van los volúmenes de OpenStreetMap y la aérea.
GUARDIA=[('piedraAlta',2,[[1562,9511],[1606.6,9512],[1605.6,9535.6],[1561,9534.6]]),('piedra',2,[[1569,9535],[1601.6,9535.4],[1599,9592],[1566,9592]]),
 ('piedra',2,[[1520,9591],[1602.4,9592],[1601,9618],[1518.6,9612]]),('piedra',2,[[1498.6,9540],[1523.6,9541],[1519,9606],[1493.4,9605]]),
 ('piedraAlta',2,[[1503.6,9494.6],[1546,9497],[1544,9531],[1502,9530]]),('piedra',3,[[1514.6,9427],[1536,9427.6],[1533,9484.6],[1512.4,9484]]),
 ('piedra',3,[[1537,9423.4],[1585.6,9426],[1584.8,9445],[1536.6,9442.6]]),('museo',1,[[1589,9426.6],[1611.4,9428.4],[1610.6,9444.6],[1588,9442.8]]),('piedra',2,[[1590.6,9446],[1605,9446.8],[1604,9469],[1589,9468]])]
# pasto: si el predio es verde (None: el suelo no se toca). alto: pisos que como mucho se reemplazan. solo: metros desde la
# vía pública hasta donde se cambian volúmenes; más adentro queda el genérico que ya estaba.
SITIOS={
 'norte':{'pasto':True,'alto':3,'calle':[[[1250,-1598],[1257,-1417],[1268,-1219],[1056,-1213],[1052,-1051],[854,-1051]],[[1295,-1703],[1303,-1590],[1310,-1451],[1313,-1357],[1325,-1099],[1324,-1047]]]},
 'guardia':{'pasto':False,'calle':[[[1500,9414],[1613.6,9413.2],[1603.4,9634.6],[1489.6,9632.6],[1494.3,9525],[1500,9414]]]},
 'caldas':{'pasto':True,'alto':4,'calle':[[[-2758,7338],[-2724,7141],[-2692,6952],[-2661,6779],[-2334,6887],[-2411,7235],[-2423,7362],[-2420,7410]]]},
 'sur':{'pasto':True,'alto':4,'calle':[[[-92,16422],[-244,16136],[-329,15989],[-457,15775],[-597,15526]]]},
 'mantenimiento':{'pasto':False,'calle':[[[1317,11916],[1268,12079],[1468,12145],[1504,11970],[1317,11916]]]},
 'logistica':{'pasto':None,'calle':[[[3387,11531],[3415,11512],[3526,11425]]]},
 'transporte':{'pasto':None,'solo':80,'calle':[[[-11009,2569],[-10609,2642]]]}
}
def leer(i,j):
 for c in ('urbana/',''):
  p=os.path.join(RAIZ,'dist/ciudad',c+f'{i}_{j}.bin')
  if os.path.exists(p):return json.loads(gzip.open(p).read())
def aLinea(p,l):
 m=9e9
 for a,b in zip(l,l[1:]):
  u,w=b[0]-a[0],b[1]-a[1];t=max(0,min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w or 1)));m=min(m,math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t))
 return m
def alisar(r,tol=.7):
 # Fuera los vértices que se apartan menos de `tol`: escalones de pocos centímetros no se ven desde la calle.
 r=r[:-1] if math.dist(r[0],r[-1])<.05 else r[:]
 while len(r)>4:
  d,i=min((aLinea(r[i],[r[i-1],r[(i+1)%len(r)]]),i) for i in range(len(r)))
  if d>tol:break
  r.pop(i)
 return r
def cubierta(c):
 r,g,b=c;l=(r+g+b)/3
 if r-g>62:return 'rojo'
 if r-g>22:return 'teja'
 if b-r>12:return 'azul'
 if g-r>14 or g-b>32 and l<190:return 'verde'
 return 'claro' if l>165 else 'gris'
sal=['// Generado por source/batallones/construir.py. No editar a mano.','// Huellas: Catastro (mapa de referencia). Linderos y canchas: OpenStreetMap (ODbL).','// edificios: [celda, predio de Catastro (0: no está), muro, cubierta, pisos, planta, faldones]']
total=0
for n,s in SITIOS.items():
 e=E[n];C=e['contornos'];en=lambda x,z:any(dentro(c,x,z) for c in C);ed=[];quitar=[];celdas=set();arb=[];plantas=[]
 X=[p[0] for c in C for p in c];Z=[p[1] for c in C for p in c];(i0,j0),(i1,j1)=celda(min(X),min(Z)),celda(max(X),max(Z))
 for i in range(i0,i1+1):
  for j in range(j0,j1+1):
   d=leer(i,j)
   if not d:continue
   k=f'{i}_{j}';suelo=s['pasto'] is not None and any(en(i*256-128+a*8,j*256-243+b*8) for a in range(33) for b in range(33))
   if suelo:celdas.add(k)
   for p in d[1]:
    r=[[q[0]/10,q[1]/10] for q in p[3]]
    if len(r)<3:continue
    c=[sum(q[t] for q in r)/len(r) for t in (0,1)]
    if en(*c):plantas.append(r)
    if en(*c) and n=='guardia':quitar.append(p[0]);continue
    if not en(*c) or p[0] in AJENOS or p[1]>s.get('alto',3) or abs(area(r))<24 or min(aLinea(c,l) for l in s['calle'])>s.get('solo',9e9):continue
    if p[0] in SOBRAN:quitar.append(p[0]);continue
    celdas.add(k);r=alisar(r if area(r)>0 else r[::-1],.7 if min(aLinea(c,l) for l in s['calle'])<70 else 1.8);A=abs(area(r));t=e['tonos'].get(str(p[0]),[130,130,126])
    m=ESTILO.get(p[0]) or ('taller' if A>700 and p[1]==1 else 'cuartel');cu='plano' if m in ('concreto','iglesia') else cubierta(t)
    ed.append([k,p[0],m,cu,p[1],r,rectangulos(r,2.5,.14)[:4]])
 if n=='guardia':
  for m,h,r in GUARDIA:
   r=r if area(r)>0 else r[::-1];plantas.append(r);ed.append(['%d_%d'%celda(*r[0]),0,m,'teja' if m=='museo' else 'plano',h,r,[r]])
 # Árboles: tantos por celda como los que repartía el mapa, pero donde la aérea muestra copas y primero junto a la calle.
 if s['pasto'] is not None:
  for k in sorted(celdas):
   i,j=map(int,k.split('_'));d=leer(i,j);viejos=[(a[0]/10,a[1]/10) for a in d[3]]
   libres=[a for a in viejos if en(*a) and min(aLinea(a,c+c[:1]) for c in C)>9];quedan=[a for a in viejos if a not in libres]
   op=[]
   for x,z,q in e['copas']:
    if celda(x,z)!=(i,j) or any(dentro(r,x,z) or aLinea((x,z),r+r[:1])<1.8 for r in plantas):continue
    if any(dentro(c[1],x,z) or aLinea((x,z),c[1]+c[1][:1])<2 for c in e['canchas']) or min(aLinea((x,z),c+c[:1]) for c in C)<2.6:continue
    if any(math.dist((x,z),a)<4.5 for a in quedan):continue
    op.append((min(aLinea((x,z),l) for l in s['calle'])/60-q*.12,x,z,q))
   for _,x,z,q in sorted(op)[:max(3,int(len(libres)*.86))]:
    h=int(abs(x*7.3+z*3.1));arb.append([x,z,round(3+q*1.6+h%5*.35,1),[2,8,3,2,5,8,3][h%7] if q>2.6 else [8,1,7][h%3]])
 sal.append(f"export const {n}={texto({'celdas':sorted(celdas),'suelo':s['pasto'],'contornos':C if s['pasto'] is not None else [],'calle':s['calle'],'quitar':sorted(quitar),'edificios':ed,'arboles':arb,'canchas':e['canchas']})}")
 total+=len(ed);print(n,len(ed),'edificios',sum(len(a[6]) for a in ed),'faldones',len(arb),'árboles',len(celdas),'celdas')
open(os.path.join(RAIZ,'dist/batallonesDatos.js'),'w').write('\n'.join(sal)+'\n')
print(total,'edificios')
