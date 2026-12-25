"""Calzadas de TransMilenio que son la calle misma: la Avenida Caracas bajo la Línea 1.

  uv run -q --with shapely python source/metro/vias_troncal.py     escribe dist/viasTroncal.js (idempotente)

La Caracas no está en las celdas: OSM marca sus carriles mixtos como obra (highway=construction) y los buses
van por calzadas exclusivas, que osm.py descarta y que el juego dibuja aparte (carrilTM.js). Por eso no salía
en el mapa, ni en el minimapa, ni en el letrero de la vía. Aquí se recogen esas mismas calzadas, sin repetir
las que OSM parte en dos ni los sobreanchos de estación, para que las tres cosas lean el mismo eje.
Después de este guion va source/urbana/atlas_mapa.py.
"""
import json,re
from pathlib import Path
import shapely.geometry as sh
from shapely.ops import linemerge,unary_union
D=Path(__file__).resolve().parents[2]/'dist'
def datos(archivo,nombre):
    t=(D/archivo).read_text();i=t.index('[',t.index('export const '+nombre))
    return json.JSONDecoder().raw_decode(re.sub(r',\s*\]',']',t[i:]))[0]
# [nombre, clase en el mapa, desde y hasta sobre el eje del metro, en puntos del juego]
CORREDORES=[['Avenida Caracas',2,(612,10345),(-250,1400)]]
LEJOS=48        # del eje del metro a la calzada más abierta, en las estaciones
REPETIDA=5.2    # dos ejes más juntos que esto son la misma calzada
CRUCE=62        # en los cruces OSM corta la calzada: se une si las dos puntas van en la misma línea
eje=sh.LineString(datos('metroDatos.js','ejeSurMetro')+datos('metroDatos.js','ejeMetro'))
lineas=[(r['puntos'],r['tramos'][0][1] if r.get('tramos') else 2) for r in datos('redTM.js','rutas')]
lineas+=[(c[0],c[1]) for c in datos('operacionTM.js','calzadasDistritales')+datos('estructurasTM.js','calzadasRas')]
lineas+=[([q[:2] for q in g[-1]],2) for p in datos('estructurasTM.js','pasosTM') for g in p[1]]
def rumbo(l,s):
    a=l.interpolate(max(0,s-6));b=l.interpolate(min(l.length,s+6));m=a.distance(b) or 1
    return (b.x-a.x)/m,(b.y-a.y)/m
def longitudinales(p,desde,hasta):
    """Pedazos de la línea que acompañan al corredor, sin cruces ni retornos."""
    l=sh.LineString(p);s=[];sal=[]
    for a,b in zip(p,p[1:]):
        m=sh.Point((a[0]+b[0])/2,(a[1]+b[1])/2);k=eje.project(m);u,v=rumbo(eje,k);d=sh.Point(a).distance(sh.Point(b)) or 1
        va=desde<=k<=hasta and eje.distance(m)<LEJOS and abs((b[0]-a[0])*u+(b[1]-a[1])*v)/d>.8
        if va:s=s or [a];s.append(b)
        elif s:sal.append(s);s=[]
    if s:sal.append(s)
    return [sh.LineString(q) for q in sal]
salida=[]
for nombre,clase,a,b in CORREDORES:
    desde,hasta=sorted((eje.project(sh.Point(a)),eje.project(sh.Point(b))))
    piezas=[(l,n) for p,n in lineas if len(p)>1 for l in longitudinales(p,desde,hasta)]
    hecho=sh.Point(0,0).buffer(0);ejes=[]
    for l,n in sorted(piezas,key=lambda q:(-q[1],-q[0].length)):
        r=l.difference(hecho)
        for g in getattr(r,'geoms',[r]):
            if g.geom_type=='LineString' and g.length>14:ejes.append(g)
        hecho=hecho.union(l.buffer(REPETIDA,cap_style='flat'))
    m=linemerge(unary_union(ejes));m=list(getattr(m,'geoms',[m]))
    puntas=[]
    for i,g in enumerate(m):
        c=list(g.coords)
        for (x,z),k in ((c[0],0),(c[-1],g.length)):
            u,v=rumbo(g,k);f=1 if k else -1
            puntas.append((i,x,z,f*u,f*v))
    uniones=[]
    for i,x,z,u,v in puntas:
        for j,X,Z,U,V in puntas:
            d=((X-x)**2+(Z-z)**2)**.5
            if i<j and .05<d<CRUCE and u*(X-x)+v*(Z-z)>.93*d and U*(x-X)+V*(z-Z)>.93*d:uniones.append((d,i,j,(x,z),(X,Z)))
    usadas=set()
    for d,i,j,p,q in sorted(uniones):
        if p in usadas or q in usadas:continue
        usadas|={p,q};m.append(sh.LineString([p,q]))
    m=linemerge(m);m=getattr(m,'geoms',[m])
    for g in sorted(m,key=lambda g:-g.length):
        g=g.simplify(.3)
        if g.length>14:salida.append([nombre,clase,634,[[round(x,1),round(z,1)] for x,z in g.coords]])
(D/'viasTroncal.js').write_text('// Generado por source/metro/vias_troncal.py. © colaboradores de OpenStreetMap (ODbL).\n'
 '// Calzadas que dibuja carrilTM.js y que no están en las celdas: [nombre, clase, ancho en cm, eje].\n'
 'export const viasTroncal=[\n'+',\n'.join(json.dumps(v,ensure_ascii=False,separators=(',',':')) for v in salida)+'\n]\n'+"""
const tramos=viasTroncal.flatMap(([nombre,,ancho,p])=>p.slice(1).map(([X,Z],i)=>({nombre,x:p[i][0],z:p[i][1],dx:X-p[i][0],dz:Z-p[i][1],w:ancho/200})))
const x0=Math.min(...tramos.map(s=>s.x)),x1=Math.max(...tramos.map(s=>s.x)),z0=Math.min(...tramos.map(s=>s.z)),z1=Math.max(...tramos.map(s=>s.z))
// Nombre de la troncal si está más cerca que la calle de las celdas, a \`d\` metros de su borde.
export function nombreTroncal(x,z,d=Infinity){
 if(x<x0-60||x>x1+60||z<z0-60||z>z1+60)return null
 let nombre=null;d=Math.min(d,14)
 for(const s of tramos){
  const t=Math.max(0,Math.min(1,((x-s.x)*s.dx+(z-s.z)*s.dz)/(s.dx*s.dx+s.dz*s.dz)))
  const e=Math.hypot(x-s.x-t*s.dx,z-s.z-t*s.dz)-s.w
  if(e<d){d=e;nombre=s.nombre}
 }
 return nombre
}
// Plano del minimapa: el mismo trazo de ciudad.js, sobre las calles que ya pintó. Devuelve las vías para rotularlas.
export function pintarTroncal(ctx,x,z,l,tonos){
 const vistas=viasTroncal.filter(([,,,p])=>p.some(([a,b],i)=>{
  const [c,d]=p[i-1]??p[i];return Math.min(a,c)<x+l&&Math.max(a,c)>x-l&&Math.min(b,d)<z+l&&Math.max(b,d)>z-l
 }))
 ctx.lineCap=ctx.lineJoin='round'
 for(const [grueso,tono] of [[1.2,tonos.orilla],[0,tonos.avenida]])for(const [,,ancho,p] of vistas){
  ctx.beginPath();for(const q of p)ctx.lineTo(...q)
  ctx.lineWidth=ancho/100+grueso;ctx.strokeStyle=tono;ctx.stroke()
 }
 return vistas.map(([nombre,,ancho,p])=>[nombre,p,ancho/2])
}
""".replace('\\`','`'))
print(len(salida),'calzadas',round(sum(sh.LineString(v[3]).length for v in salida)),'m')
