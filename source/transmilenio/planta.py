"""Genera dist/plantaTM.js con la planta real de cada estación troncal.

Uso: planta.py referencia.json   (ver source/transmilenio/README.md)
Cada ficha: {id,nombre,estado,viajes,portal,ancla:[x,z,a],piezas:[[tipo,puntos]],
 bordes:[[tipo,x,z,X,Z,pieza]],entradas:[[x,z,a,ancho,acceso]],cruces:[puntos]}
"""
import json,sys
from math import atan2,cos,sin,hypot,pi,dist
from collections import Counter
from pathlib import Path
from shapely import union_all,STRtree
from shapely.geometry import Polygon,LineString,Point,MultiPolygon
from shapely.geometry.polygon import orient
from shapely.affinity import translate
import bocas
ROOT=Path(__file__).resolve().parents[2]
R=json.loads(Path(sys.argv[1]).read_text())
VIAS=[LineString(v[4]) for v in R['vias']]; T=STRtree(VIAS)
TIPOS={'Vagon':0,'Transicion':1,'Conexion':2,'Conexa':3,'Entrada':4,'Plataforma':5,'Edificio':6}
EXTRA={7000:('Plataforma',1007742129)}
OSM=json.loads((Path(sys.argv[1]).parent/'osm/extracto.json').read_text())
FORMAS={w[0]:[(x,z) for _,x,z in w[2]] for w in OSM['plat']+OSM['peat'] if len(w[2])>3}

def rect(x,z,a,l,w):
    c,s=cos(a),sin(a); return Polygon([(x+u*c-v*s,z+u*s+v*c) for u,v in[(-w/2,-l/2),(w/2,-l/2),(w/2,l/2),(-w/2,l/2)]])
def eje(g):
    c=list(g.minimum_rotated_rectangle.exterior.coords)[:4]
    if dist(c[0],c[1])<dist(c[1],c[2]): c=c[1:]+c[:1]
    a=atan2(c[1][0]-c[0][0],c[0][1]-c[1][1]); m=g.minimum_rotated_rectangle.centroid
    return m.x,m.y,a,dist(c[0],c[1]),dist(c[1],c[2])
def derivar(f):
    """Estaciones sin planta oficial: isla entre los dos carriles, un vagón por pareja de paradas."""
    P=[Point(p[:2]) for p in f['paradas']]; a=f['paradas'][0][2]; ux,uz=sin(a),-cos(a)
    m=Point(sum(p.x for p in P)/len(P),sum(p.y for p in P)/len(P)); s=[(p.x-m.x)*ux+(p.y-m.y)*uz for p in P]; t=[(p.x-m.x)*uz*-1+(p.y-m.y)*ux for p in P]
    grupos=[]
    for v in sorted(s):
        if grupos and v-grupos[-1][-1]<14: grupos[-1].append(v)
        else: grupos.append([v])
    cen=[sum(g)/len(g) for g in grupos]
    if len(cen)==1: cen=[cen[0]-26,cen[0]+26]
    hueco=max(t)-min(t); lat=(max(t)+min(t))/2; w=min(6,max(3.6,hueco-7.4)); l=min(47,min(b-c for c,b in zip(cen,cen[1:]))-6)
    pos=lambda v:(m.x+ux*v-uz*lat,m.y+uz*v+ux*lat)
    piezas=[['Vagon',rect(*pos(c),a,l,w)] for c in cen]
    piezas+=[['Transicion',rect(*pos((b+c)/2),a,b-c-l,w)] for c,b in zip(cen,cen[1:])]
    for s_,c in((-1,cen[0]),(1,cen[-1])): piezas.append(['Conexa',rect(*pos(c+s_*(l/2+7)),a,14,min(w,4.6))])
    return piezas
def lineal(g):
    g=orient(g.simplify(.12),1.0); return [(round(x,2),round(z,2)) for x,z in g.exterior.coords[:-1]]
def ensamblar(final,f):
    ocup=union_all([g for _,g in final])
    cent=ocup.centroid; bordes=[];entradas=[];abordaje=[t in('Vagon','Plataforma') for t,_ in final]
    todos=[g for _,g in final]
    for k,(t,g) in enumerate(final):
        ps=lineal(g); otros=union_all([o.buffer(.55) for j,o in enumerate(todos) if j!=k]) if len(todos)>1 else Polygon()
        for a,b in zip(ps,ps[1:]+ps[:1]):
            L=dist(a,b)
            if L<.25: continue
            nx,nz=(b[1]-a[1])/L,-(b[0]-a[0])/L
            q=Point((a[0]+b[0])/2+nx*.2,(a[1]+b[1])/2+nz*.2)
            if g.contains(q): nx,nz=-nx,-nz
            n=max(1,round(L/.5)); clase=[]
            for i in range(n):
                u=(i+.5)/n; p=Point(a[0]+(b[0]-a[0])*u+nx*.12,a[1]+(b[1]-a[1])*u+nz*.12)
                clase.append(otros.contains(p))
            anda=False
            if t in('Vagon','Plataforma') and L>9:
                # Carril paralelo que se alcanza sin pasar por otra pieza.
                bien=0
                for u in(.2,.35,.5,.65,.8):
                    p=Point(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u); rayo=LineString([(p.x-nx*1.6,p.y-nz*1.6),(p.x+nx*7.4,p.y+nz*7.4)])
                    corte=[VIAS[i].intersection(rayo) for i in T.query(rayo,predicate='intersects')]
                    d=min((c.distance(p)*(1 if not g.contains(c.centroid) else -1) for c in corte if not c.is_empty),default=99)
                    libre=not any(j!=k and abordaje[j] and todos[j].intersects(LineString([(p.x+nx*.6,p.y+nz*.6),(p.x+nx*max(.7,d),p.y+nz*max(.7,d))])) for j in range(len(todos)))
                    bien+=d<90 and libre
                anda=bien>=3
            i=0
            while i<n:
                j=i
                while j<n and clase[j]==clase[i]: j+=1
                A=(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n);B=(a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n)
                if not clase[i]: bordes.append([2 if anda else 0,*(round(v,2) for v in(*A,*B)),k])
                i=j
    # Entrada: el borde corto más alejado de cada acceso.
    puentes=[LineString(p[3]) for p in f['puentes']]+[Polygon(q) for q in f['idu']]
    for k,(t,g) in enumerate(final):
        if t not in('Conexa','Entrada'): continue
        c=[b for b in bordes if b[5]==k and b[0]==0 and dist(b[1:3],b[3:5])>1.4]
        if not c: continue
        if t=='Entrada' and any(final[j][0]=='Conexa' and final[j][1].distance(g)<1 for j in range(len(final))): continue
        ve=union_all([o for j,o in enumerate(todos) if j!=k]) if len(todos)>1 else cent
        largo,corto=eje(g)[3:]
        pasos=[q for q in f['pasos'] if q!='boca' and g.distance(Point(q))<.6]
        cand=c if pasos or any(g.distance(Point(q))<.6 for q in f.get('bocas',[])) else [b for b in c if dist(b[1:3],b[3:5])<max(corto*1.35,3) or len(c)<3 or corto>8] or c
        def valor(b):
            m=Point((b[1]+b[3])/2,(b[2]+b[4])/2); v=m.distance(ve)
            for q in f.get('bocas',[]):
                if g.distance(Point(q))<.6: v-=9*m.distance(Point(q))
            for q in pasos: v-=30*LineString([b[1:3],b[3:5]]).distance(Point(q))
            if puentes: v+=max(0,14-min(p.distance(m) for p in puentes))*2
            return v
        b=max(cand,key=valor); m=((b[1]+b[3])/2,(b[2]+b[4])/2); w=dist(b[1:3],b[3:5]); L=w
        nx,nz=(b[4]-b[2])/L,-(b[3]-b[1])/L
        if g.contains(Point(m[0]+nx*.2,m[1]+nz*.2)): nx,nz=-nx,-nz
        cerca=min((p.distance(Point(m)) for p in puentes),default=99)
        if any(g.distance(Point(q))<.6 for q in f.get('bocas',[])): cerca=99
        if pasos or 'boca' in f['pasos']: cerca=0
        if any(q=='todas' or LineString([b[1:3],b[3:5]]).distance(Point(q))<1 for q in f['nivel']): cerca=99
        tope=12 if f.get('tipo')==1 else 5
        if w>tope*1.5:
            # Una fachada entera no es puerta: abrir solo frente al puente o al centro.
            A,B=b[1:3],b[3:5]; en=lambda u:(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u); h=tope/w/2
            u=min([i/40 for i in range(41)],key=lambda u:(min(p.distance(Point(en(u))) for p in ([Point(q) for q in pasos] or puentes)),abs(u-.5))) if cerca<9 else .5
            u=max(h,min(1-h,u)); a1,b1=en(u-h),en(u+h)
            for c0,c1 in((A,a1),(b1,B)):
                if dist(c0,c1)>.3: bordes.append([0,*(round(v,2) for v in(*c0,*c1)),k])
            b[1:5]=[round(v,2) for v in(*a1,*b1)]; m=en(u); w=tope
        b[0]=1; entradas.append([round(m[0],2),round(m[1],2),round(atan2(nx,-nz),4),round(w,2),1 if cerca<9 else 0,k])
    if not entradas:
        c=[b for b in bordes if b[0]==0 and dist(b[1:3],b[3:5])>1.4 and (final[b[5]][0] not in('Vagon','Transicion','Plataforma') or dist(b[1:3],b[3:5])<9)]
        zona=Polygon(ocup.convex_hull.exterior)
        if not c: c=[b for b in bordes if b[0]==0]
        b=max(c,key=lambda b:Point((b[1]+b[3])/2,(b[2]+b[4])/2).distance(cent)*.1-(4*min([p.distance(Point((b[1]+b[3])/2,(b[2]+b[4])/2)) for p in puentes]+[30])))
        L=dist(b[1:3],b[3:5]); m=((b[1]+b[3])/2,(b[2]+b[4])/2); nx,nz=(b[4]-b[2])/L,-(b[3]-b[1])/L
        if final[b[5]][1].contains(Point(m[0]+nx*.2,m[1]+nz*.2)): nx,nz=-nx,-nz
        b[0]=1; entradas.append([round(m[0],2),round(m[1],2),round(atan2(nx,-nz),4),round(min(L,6),2),1 if min((p.distance(Point(m)) for p in puentes),default=99)<9 else 0,b[5]])
    ejes=[eje(g) for t,g in final if t in('Vagon','Plataforma')]; aa=ejes[0][2] if ejes else 0
    # Grupos de piezas unidas: comparten rasante. [x,z,rumbo,desde,hasta] sobre su eje.
    grupo=[-1]*len(final);grupos=[]
    for k in range(len(final)):
        if grupo[k]>=0: continue
        grupo[k]=len(grupos); cola=[k]
        while cola:
            i=cola.pop()
            for j in range(len(final)):
                if grupo[j]<0 and todos[i].distance(todos[j])<.6: grupo[j]=grupo[k]; cola.append(j)
        u=union_all([todos[j] for j in range(len(final)) if grupo[j]==grupo[k]]); x,z,a,l,w=eje(u)
        if cos(a-aa)<0: a+=pi
        ss=[(q[0]-x)*sin(a)-(q[1]-z)*cos(a) for q in u.convex_hull.exterior.coords]
        grupos.append([round(x,2),round(z,2),round(a,4),round(min(ss),2),round(max(ss),2)])
    return cent,aa,bordes,entradas,grupo,grupos
def tallar(final,k,m,dx,dz):
    """Rampa tallada en la plataforma k: entra por m hacia (dx,dz) y sale a la calle."""
    t,g=final[k]; fondo=0
    while fondo<11 and g.contains(Point(m[0]+dx*(fondo+2.6),m[1]+dz*(fondo+2.6))): fondo+=.25
    if fondo<3.5: return None
    for w in(4.4,3.2,2.4):
        r=rect(m[0]+dx*(fondo/2-.4),m[1]+dz*(fondo/2-.4),atan2(dx,-dz),fondo+.8,w).intersection(g); q=g.difference(r.buffer(.01))
        if q.geom_type=='Polygon' and r.geom_type=='Polygon' and not q.interiors: break
    else: return None
    return final[:k]+[[t,q]]+final[k+1:]+[['Conexa',r]]
fichas=[];avisos=Counter()
for f in R['estaciones']:
    # Museo Nacional es subterránea: sus bocas viven en museoTM.js.
    if not f['dentro'] or f['estado']=='obra' or f['id']==10009: continue
    portal=f.get('tipo')==1; der=not f.get('piezas')
    pz=derivar(f) if der else [[t,Polygon(q).buffer(0)] for t,q in f['piezas'] if len(q)>2]
    if f['id']==7005:
        # Alquería: el "Vagon2" de 9 x 8 m del esquema cae sobre el carril. No es un andén.
        malos=[g for t,g in pz if t=='Vagon' and g.area<110]; pz=[[t,g] for t,g in pz if not any(g.distance(m)<1 for m in malos)] if malos else pz
    if f['id']==9001:
        # Molinos: el esquema oficial está corrido 7,6 m respecto a los dos carriles y a las
        # paradas de OSM. Se centra entre ellos, donde un bus con puertas a la izquierda atiende.
        isla=union_all([g for t,g in pz if t=='Vagon']).buffer(1); pz=[[t,translate(g,-4.6,6.1) if g.intersects(isla) else g] for t,g in pz]
    if f['id'] in EXTRA:
        t,w=EXTRA[f['id']]
        if w in FORMAS: pz.append([t,Polygon(FORMAS[w]).buffer(0)])
    limpias=[];cruces=[]
    for t,g in pz:
        if isinstance(g,MultiPolygon): g=max(g.geoms,key=lambda q:q.area)
        if g.area<2.5: continue
        if t=='Vagon':
            x,z,a,l,w=eje(g)
            if l>8 and w<9 and g.area/(l*w)>.86: g=rect(x,z,a,l,w)
        # Un pasillo que atraviesa un carril es túnel o puente: no va a ras.
        cruza=any(VIAS[i].intersection(g.buffer(-.4)).length>1.2 for i in T.query(g,predicate='intersects'))
        if cruza and t in('Conexion','Entrada','Conexa','Edificio'):
            cruces.append([t,lineal(g)]); avisos['cruza '+t]+=1; continue
        limpias.append([t,g])
    # Sin solapes: el vagón y la plataforma mandan sobre los pasillos.
    orden={'Vagon':0,'Plataforma':0,'Transicion':1,'Conexa':2,'Entrada':3,'Edificio':4,'Conexion':5}
    limpias.sort(key=lambda p:orden[p[0]]); final=[];ocup=None
    for t,g in limpias:
        if ocup is not None and g.intersects(ocup):
            g=g.difference(ocup.buffer(.02));
            if g.is_empty: continue
            if g.geom_type!='Polygon':
                g=max((q for q in g.geoms if q.geom_type=='Polygon'),key=lambda q:q.area,default=None)
                if g is None: continue
            if g.area<2: continue
        if g.interiors: g=Polygon(g.exterior)
        final.append([t,g]); ocup=g if ocup is None else union_all([ocup,g])
    final=bocas.aplicar(final,f)
    if not final: print('vacía',f['id'],f['nombre']); continue
    datos=ensamblar(final,f)
    # Plataformas aisladas por los carriles: cruce a nivel y rampa tallada.
    for _ in range(4):
        cent,aa,bordes,entradas,grupo,grupos=datos
        con={grupo[q[5]] for q in entradas}; sin_=[n for n in range(len(grupos)) if n not in con]
        if not sin_ or not con: break
        otros=union_all([final[i][1] for i in range(len(final)) if grupo[i] in con]); hecho=False
        guias=[Polygon(c[1]) for c in cruces]
        for n in sorted(sin_,key=lambda n:min(final[i][1].distance(otros) for i in range(len(final)) if grupo[i]==n)):
            op=[]
            for b in bordes:
                if grupo[b[5]]!=n or b[0]==1: continue
                L=dist(b[1:3],b[3:5])
                if L<5: continue
                for u in [.5]+[k/12 for k in range(1,12)]:
                    m=(b[1]+(b[3]-b[1])*u,b[2]+(b[4]-b[2])*u);
                    if min(u,1-u)*L<2.6: continue
                    nx,nz=(b[4]-b[2])/L,-(b[3]-b[1])/L; g=final[b[5]][1]
                    if not g.contains(Point(m[0]+nx*.3,m[1]+nz*.3)): nx,nz=-nx,-nz
                    p=Point(m); op.append((p.distance(otros)+4*min([p.distance(q) for q in guias]+[25]),b[5],m,nx,nz))
            for _,k,m,nx,nz in sorted(op)[:40]:
                r=tallar(final,k,m,nx,nz)
                if r:
                    # El borde de calle de la rampa manda: m debe quedar de entrada.
                    final=r; f.setdefault('bocas',[]).append((round(m[0],2),round(m[1],2))); hecho=True; break
            if hecho: break
        if not hecho:
            # Vagón angosto y aislado: rampa propia en la punta que quede libre de carriles.
            for n in sin_:
                for i in range(len(final)):
                    if grupo[i]!=n or final[i][0]!='Vagon' or hecho: continue
                    x,z,a,l,w=eje(final[i][1])
                    for c in(1,-1):
                        q=c*(l/2+6.5); r=rect(x+sin(a)*q,z-cos(a)*q,a,13,w)
                        if len(T.query(r.buffer(.3),predicate='intersects')) or any(r.intersects(o) for j,(_,o) in enumerate(final) if j!=i): continue
                        final=final+[['Conexa',r]]; hecho=True; break
        if not hecho:
            # O rampa perpendicular hacia el separador, por el costado sin buses.
            for b in bordes:
                L=dist(b[1:3],b[3:5]); k=b[5]
                if hecho or grupo[k] not in sin_ or b[0]!=0 or L<9: continue
                m=((b[1]+b[3])/2,(b[2]+b[4])/2); nx,nz=(b[4]-b[2])/L,-(b[3]-b[1])/L
                if final[k][1].contains(Point(m[0]+nx*.3,m[1]+nz*.3)): nx,nz=-nx,-nz
                r=rect(m[0]+nx*4.9,m[1]+nz*4.9,atan2(nx,-nz),9.8,3)
                if len(T.query(r,predicate='intersects')): continue
                final=final+[['Conexa',r]]; f.setdefault('bocas',[]).append((m[0]+nx*9.8,m[1]+nz*9.8)); hecho=True
        if not hecho: print('grupo sin salida',f['id'],f['nombre'],sin_); break
        datos=ensamblar(final,f)
    cent,aa,bordes,entradas,grupo,grupos=datos
    fichas.append(dict(id=f['id'],nombre=f['nombre'],estado=0 if f['estado']=='opera' else 1,viajes=f['viajes'],portal=int(portal),troncal=f.get('troncal',''),derivada=int(der),
        ancla=[round(cent.x,2),round(cent.y,2),round(aa,4)],piezas=[[TIPOS[t],lineal(g),grupo[k]] for k,(t,g) in enumerate(final)],grupos=grupos,bordes=bordes,entradas=entradas,cruces=[[TIPOS[t],p] for t,p in cruces],rutas=sorted(f['rutas'],key=lambda r:-f['rutas'][r])[:10]))
def ocupantes():
    # Bodegas del catastro y de OSM que son la propia estación o quedaron encima.
    import gzip
    r={}
    for f in fichas:
        u=union_all([Polygon(q).buffer(0) for _,q,_ in f['piezas']]+[Polygon(q).buffer(0) for _,q in f['cruces']]); b=u.bounds
        for i in range(int((b[0]+68)//256),int((b[2]+188)//256)+1):
            for j in range(int((b[1]+183)//256),int((b[3]+303)//256)+1):
                ruta=next((ROOT/'dist/ciudad'/c/f'{i}_{j}.bin' for c in('urbana','norte','') if (ROOT/'dist/ciudad'/c/f'{i}_{j}.bin').exists()),None)
                if not ruta: continue
                for id_,*_,ring in ((e[0],e[3]) for e in json.loads(gzip.decompress(ruta.read_bytes()))[1]):
                    g=Polygon([(x/10,z/10) for x,z in ring]).buffer(0); a=g.intersection(u).area
                    pegado=g.area<200 and g.distance(u)<1
                    if a>3 and (a>.3*g.area or a>45) or pegado: r.setdefault(f'{i}_{j}',{})[id_]=round(a/g.area,2)
    return r
oc=ocupantes()
# Bodegas del catastro montadas sobre la calzada exclusiva (Bosa, Tunal y Carrera 10).
for k,v in {'-45_57':2201056866,'-45_56':2201052673,'-12_59':2214229504,'6_29':2220365328}.items(): oc.setdefault(k,{})[v]=1
cab='// Planta de TransMilenio S.A. (esquemas de estaciones y GTFS) y © colaboradores de OpenStreetMap, ODbL.\n// Generado por source/transmilenio/planta.py. Tipos: 0 vagón, 1 transición, 2 conexión, 3 acceso, 4 vestíbulo, 5 plataforma, 6 edificio.\n// Bordes: 0 cerrado, 1 entrada, 2 abordaje. Piezas: tipo, contorno, grupo. Grupos: eje x, z, rumbo y tramo [desde,hasta].\n// Entradas: x, z, rumbo hacia afuera, ancho, 1 si llega un puente, pieza.\n'
(ROOT/'dist/plantaTM.js').write_text(cab+'export const plantasTM=[\n'+',\n'.join(json.dumps(f,ensure_ascii=False,separators=(',',':')) for f in fichas)+'\n]\n'
    +'// Edificios genéricos que la planta reemplaza, por celda.\nexport const edificiosTM='+json.dumps({k:sorted(v) for k,v in sorted(oc.items())},separators=(',',':'))+'\n')
print('edificios retirados',sum(map(len,oc.values())),oc)
print(len(fichas),'estaciones',(ROOT/'dist/plantaTM.js').stat().st_size//1024,'KB',dict(avisos))
print('sin entrada',[(f['id'],f['nombre']) for f in fichas if not f['entradas']]); print('sin abordaje',[(f['id'],f['nombre']) for f in fichas if not any(b[0]==2 for b in f['bordes'])])
v=[(f['id'],sum(b[0]==2 for b in f['bordes']),sum(p[0] in(0,5) for p in f['piezas'])) for f in fichas]; print('abordajes raros',[x for x in v if x[1]>2*x[2] or x[1]<x[2]])
print('entradas con puente',sum(e[4] for f in fichas for e in f['entradas']),'a nivel',sum(1-e[4] for f in fichas for e in f['entradas']))
