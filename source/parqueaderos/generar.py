# Parqueaderos a cielo abierto a partir de su contorno real. Idempotente.
#
#   uv run --with shapely,numpy,scipy python source/parqueaderos/generar.py [--plano carpeta]
#
# Lee source/parqueaderos/lotes.json (contornos de OpenStreetMap, ODbL, o huecos entre predios del
# propio mapa) y las cuadras de dist/ciudad. Escribe dist/ciudad/parqueo (piso, cajones, líneas)
# y source/predios/cerramientos/parqueaderos.json (muros, rejas y porterías). Después hay que correr
# source/predios/cerramientos.mjs y source/al_dia.mjs.
#
# Por lote: recorta el contorno contra edificios, vía y andén; busca los frentes que dan a la calle;
# prueba acomodos de módulos (cajón, pasillo, cajón) en las dos direcciones del lote y todas las
# entradas posibles; descarta los cajones a los que un carro no llega desde la entrada; y se queda
# con el que más carros guarda. Los árboles que ya existen se respetan.
import json,gzip,math,os,sys,zlib
import numpy as np
from scipy import ndimage
from shapely.geometry import Polygon,LineString,Point,box
from shapely.ops import unary_union
from shapely import affinity,prepare
from multiprocessing import Pool
import pickle,hashlib
RAIZ=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
# Ancho y largo del cajón, pasillo, vano de la portería y holguras de maniobra (borde, a lo ancho, a lo
# largo). Primero las de parqueaderos.js; en un lote chico, las apretadas de un parqueadero de barrio.
MEDIDAS=[(2.5,5.0,6.0,7.5,1.9,2.45,3.5),(2.4,4.7,5.2,6.6,1.3,1.9,2.9),(2.4,4.7,5.2,5.0,1.3,1.9,2.9)]
ACCESO=45                                # hasta dónde puede quedar la calle, sin edificios de por medio
ANDEN=4.0                                # se deja libre más allá del borde de la calzada
azar=lambda s:zlib.crc32(str(s).encode())/2**32
partes=lambda g:[p for p in getattr(g,'geoms',[g]) if p.geom_type=='Polygon' and p.area>1]
# Parqueaderos abiertos a la plaza, sin reja ni talanquera (vistos en foto): atrio de La Medalla Milagrosa.
SIN_REJA={'osm.1123883706'}
def cuadra(i,j,_c={}):
    if (i,j) not in _c:
        _c[i,j]=None
        for c in ('','urbana/','norte/'):
            f=f'{RAIZ}dist/ciudad/{c}{i}_{j}.bin'
            if os.path.exists(f):_c[i,j]=json.loads(gzip.decompress(open(f,'rb').read()));break
    return _c[i,j]
def entorno(g):
    x0,z0,x1,z1=g.buffer(45).bounds;P=[];V=[];A=[]
    for i in range(math.floor((x0+128)/256),math.floor((x1+128)/256)+1):
        for j in range(math.floor((z0+243)/256),math.floor((z1+243)/256)+1):
            d=cuadra(i,j)
            if not d:continue
            for q in d[1]:
                p=Polygon([(x/10,z/10) for x,z in q[3]]).buffer(0)
                if p.intersects(box(x0,z0,x1,z1)):P.append(p)
            for v in d[0]:
                if len(v[3])>1:
                    l=LineString([(x/10,z/10) for x,z in v[3]])
                    if l.intersects(box(x0,z0,x1,z1)):V.append((l,v[0]/100,v[2]))
            A+=[(a[0]/10,a[1]/10) for a in d[3]]
    return unary_union(P),V,A
def trozo(l,p,ed,vias):
    calle=unary_union([v.buffer(w+ANDEN,cap_style=2) for v,w,_ in vias])
    g=p.difference(ed.buffer(.12)).difference(calle).buffer(-1.2,join_style=2).buffer(1.2,join_style=2)
    return max(partes(g),key=lambda q:q.area,default=None)
def hueco(l,ed,vias):
    # Vacío entre predios alrededor de un punto: lo que queda de la manzana al quitar edificios y vías.
    x,z=l['hueco'];r=l.get('radio',32);calle=unary_union([v.buffer(w+ANDEN,cap_style=2) for v,w,_ in vias])
    g=box(x-r,z-r,x+r,z+r).difference(ed.buffer(.12)).difference(calle).buffer(-4,join_style=2).buffer(4,join_style=2)
    return next((q for q in partes(g) if q.contains(Point(x,z))),None)
def frentes(g,ed,vias):
    r=[];c=list(g.exterior.coords);s=1 if g.exterior.is_ccw else -1
    for (x,z),(X,Z) in zip(c,c[1:]):
        L=math.hypot(X-x,Z-z)
        if L<.05:continue
        u=((X-x)/L,(Z-z)/L);n=(u[1]*s,-u[0]*s);tipos=[]
        for k in range(max(1,round(L))):
            t=(k+.5)/max(1,round(L));p=(x+(X-x)*t,z+(Z-z)*t);tipo='fondo';via=None
            if ed.distance(Point(p))<2 and ed.intersects(LineString([p,(p[0]+n[0]*2.6,p[1]+n[1]*2.6)])):tipo='pared'
            else:
                rayo=LineString([p,(p[0]+n[0]*ACCESO,p[1]+n[1]*ACCESO)])
                a=min(((v.buffer(w).intersection(rayo).distance(Point(p)),w,m,v) for v,w,m in vias if v.buffer(w).intersects(rayo)),key=lambda q:q[0],default=None)
                if a and (not ed.intersects(rayo) or ed.intersection(rayo).distance(Point(p))>a[0]):tipo='calle';via=a
            tipos.append((tipo,via))
        r.append(dict(a=(x,z),b=(X,Z),L=L,u=u,n=n,tipos=tipos))
    return r
def acomodar(g,F,arboles,medida,cuantos=6):
    """Los mejores acomodos con entradas distintas, de más a menos cajones útiles."""
    ANCHO,LARGO,PASILLO,VANO,HB,HA,HL=medida
    m=g.minimum_rotated_rectangle;c=list(m.exterior.coords);l0,l1=math.dist(c[0],c[1]),math.dist(c[1],c[2])
    base=math.atan2(c[1][1]-c[0][1],c[1][0]-c[0][0]) if l0>=l1 else math.atan2(c[2][1]-c[1][1],c[2][0]-c[1][0])
    o=g.centroid;puertas=[]
    for f in F:
        q=[i for i,(t,_) in enumerate(f['tipos']) if t=='calle']
        if f['L']<VANO+1.5 or len(q)<f['L']*.6:continue
        k=f['L']/len(f['tipos']);via=f['tipos'][q[len(q)//2]][1];s=VANO/2+.7;paso=max(1.25,f['L']/14)
        while s<=f['L']-VANO/2-.7:
            q0=(f['a'][0]+f['u'][0]*s,f['a'][1]+f['u'][1]*s);cruce=LineString([q0,(q0[0]+f['n'][0]*(via[0]+.5),q0[1]+f['n'][1]*(via[0]+.5))])
            libre=all(cruce.distance(Point(t))>VANO/2-.2 for t in arboles) # sin árboles del andén en el paso
            if libre and all(f['tipos'][min(len(f['tipos'])-1,int((s+d)/k))][0]=='calle' for d in(-2.5,0,2.5)):
                # El tránsito del juego necesita 30 m de calle por delante para recibir un carro, y una
                # avenida cuesta: casi siempre se entra por la calle lateral.
                e=via[3].coords;multa=(6 if min(Point(q0).distance(Point(e[0])),Point(q0).distance(Point(e[-1])))<34 else 0)+(2.5 if via[1]>4.4 else 0)+max(0,via[0]-12)*.08
                puertas.append((f,s,via,multa))
            s+=paso
    if len(puertas)>26:puertas=puertas[::math.ceil(len(puertas)/26)]
    if not puertas:return []
    top={};from_xy=__import__('shapely').contains_xy
    for giro in(0,math.pi/2):
        a=base+giro;G=affinity.rotate(g,-a,origin=o,use_radians=True);x0,y0,x1,y1=G.bounds;e=.5 if g.area<4000 else .75
        xs=np.arange(x0-1,x1+1,e);ys=np.arange(y0-1,y1+1,e);X,Y=np.meshgrid(xs+e/2,ys+e/2)
        dentro=from_xy(G.buffer(-HB),X,Y);A=[affinity.rotate(Point(q),-a,origin=o,use_radians=True) for q in arboles if g.contains(Point(q))]
        copas=unary_union([q.buffer(.7) for q in A]) if A else None
        util=G.buffer(-.15);holgado=G.buffer(.2);P=[]
        prepare(util);prepare(holgado)
        for f,s,via,multa in puertas:
            p=(f['a'][0]+f['u'][0]*s,f['a'][1]+f['u'][1]*s);q=affinity.rotate(Point(p),-a,origin=o,use_radians=True)
            n=affinity.rotate(Point(-f['n'][0],-f['n'][1]),-a,origin=(0,0),use_radians=True);P.append((f,s,via,multa,(q.x,q.y),(n.x,n.y)))
        R=[]
        # Filas a lo ancho: P pasillo, C cajón. En los lotes largos, un pasillo transversal por la mitad.
        for patron in(['C','P','C'],['P','C','C'],['C','C','P'],['C','P'],['P','C']):
            for corr in np.arange(0,2.01,.5 if g.area<4000 else 1):
                y=y0+.2+corr;filas=[];k=0
                while y<y1-1:
                    t=patron[k%len(patron)];h=LARGO if t=='C' else PASILLO
                    if t=='C':
                        ant=patron[(k-1)%len(patron)]=='P' and k>0;sig=patron[(k+1)%len(patron)]=='P'
                        for lado,ok in((1,sig),(-1,ant)):
                            if ok and (lado==1 or not sig):filas.append((y,lado))
                    y+=h;k+=1
                cortes=[()] if x1-x0<52 else [tuple(x0+(x1-x0)*w/n for w in range(1,n)) for n in [math.ceil((x1-x0)/45)]]
                for ini in(0,PASILLO):
                    for fin in(0,PASILLO):
                        for fase in(0,.8,1.6) if g.area<4000 else(0,):
                            for corte in cortes:
                                C=[]
                                for y,lado in filas:
                                    x=x0+.2+ini+fase
                                    while x+ANCHO<=x1-fin-.1:
                                        if any(abs(x+ANCHO/2-w)<PASILLO/2+ANCHO/2 for w in corte):x+=ANCHO;continue
                                        b=box(x,y,x+ANCHO,y+LARGO);frente=box(x,y+LARGO,x+ANCHO,y+LARGO+PASILLO-.6) if lado==1 else box(x,y-PASILLO+.6,x+ANCHO,y)
                                        if util.contains(b) and holgado.contains(frente) and not(copas and (copas.intersects(b) or copas.intersects(frente))):C.append((x+ANCHO/2,y+LARGO/2,lado))
                                        x+=ANCHO
                                if C:R.append(C)
        R.sort(key=len,reverse=True);R=R[:60 if g.area<4000 else 16];bordes=dentro
        if copas:bordes=bordes&~from_xy(copas.buffer(1.2),X,Y)
        for C in R:
            K=np.array([[c[0],c[1]] for c in C])
            # Lo que tapa cada cajón, con las holguras de parqueaderos.js más medio cuadro.
            for f,s,via,multa,q,n in P:
                clave=(round(q[0]*math.cos(a)-q[1]*math.sin(a)),id(f),round(s/5))
                if len(C)<top.get(clave,(0,))[0]:continue
                t=(-n[1],n[0])
                rect=lambda c0,w,d0,d1:Polygon([(q[0]+t[0]*(c0+i*w)+n[0]*d,q[1]+t[1]*(c0+i*w)+n[1]*d) for i,d in((-1,d0),(1,d0),(1,d1),(-1,d1))])
                paso=rect(0,VANO/2,-.5,7.4);opc=[(lado,cas) for lado in((1,-1) if HB>1.5 else()) for cas in[rect(lado*(VANO/2+1.75),1.45,1.2,3.9)] if G.contains(cas)] or[(0,None)]
                for lado,cas in opc:
                    D=[]
                    for c in C:
                        if abs(c[0]-q[0])+abs(c[1]-q[1])<22:
                            b=box(c[0]-ANCHO/2,c[1]-LARGO/2,c[0]+ANCHO/2,c[1]+LARGO/2)
                            if b.intersects(paso) or cas and b.intersects(cas):continue
                        D.append(c)
                    if len(D)-multa-(0 if cas else 3)<=top.get(clave,(0,))[0]:continue
                    libre=bordes|from_xy(paso.intersection(holgado).buffer(-1.5 if HB>1.5 else -1,join_style=2),X,Y)
                    for x,y,_ in D:
                        i0,i1=int((x-HA-xs[0])/e),int((x+HA-xs[0])/e)+1;j0,j1=int((y-HL-ys[0])/e),int((y+HL-ys[0])/e)+1;libre[max(0,j0):j1,max(0,i0):i1]=False
                    if cas:libre&=~from_xy(cas.buffer(1.1),X,Y)
                    lab,_=ndimage.label(libre);iy=int((q[1]+n[1]*2.6-ys[0])/e);ix=int((q[0]+n[0]*2.6-xs[0])/e)
                    if not(0<=iy<lab.shape[0] and 0<=ix<lab.shape[1]) or not lab[iy,ix]:continue
                    z=lab[iy,ix];E=[]
                    for x,y,l in D:
                        yy=int((y+l*(HL+1.9 if HB<1.5 else LARGO/2+3.2)-ys[0])/e);xx=int((x-xs[0])/e)
                        if 0<=yy<lab.shape[0] and lab[yy,xx]==z:E.append((x,y,l))
                    v=len(E)-(0 if cas else 3)-multa
                    if v>top.get(clave,(0,))[0]:top[clave]=(v,dict(E=E,m=medida,a=a,o=(o.x,o.y),f=f,s=s,via=via,lado=lado,q=q,n=n))
    # De cada entrada, su mejor acomodo; y las entradas, separadas entre sí.
    r=[]
    for v,d in sorted(top.values(),key=lambda q:-q[0]):
        pu=(d['f']['a'][0]+d['f']['u'][0]*d['s'],d['f']['a'][1]+d['f']['u'][1]*d['s'])
        if v<3 or r and v<r[0][0]*.7:break
        if all(math.dist(pu,w)>4.5 for _,_,w in r):r.append((v,d,pu))
        if len(r)==cuantos:break
    return [d for _,d,_ in r]
def proponer(l):
    p0=Polygon(l['contorno']) if 'contorno' in l else Point(l['hueco']).buffer(l.get('radio',32))
    ed,vias,arb=entorno(p0);g=trozo(l,p0,ed,vias) if 'contorno' in l else hueco(l,ed,vias)
    if g is None or g.area<140:return l['id'],None,'sin espacio'
    g=g.simplify(.35);F=frentes(g,ed,vias);r=[]
    for medida in MEDIDAS:
        r=r or[d for d in acomodar(g,F,arb,medida) if len(d['E'])>=4]
    return l['id'],(g,F,r) if r else None,f'{g.area:.0f} m2: no cabe un acomodo'
def redondear(v):return [round(c,2)+0 for c in v]
def main():
    lotes=json.load(open(RAIZ+'source/parqueaderos/lotes.json'));sal={};cerc={'predio':'Parqueaderos a cielo abierto','fuente':'source/parqueaderos/generar.py','dentro':[0,0],'tramos':[],'porterias':[]};dib=[];fuera_=[]
    # Las propuestas tardan; se guardan por si sólo cambia el dibujo. --opcion n arma la n-ésima entrada
    # de cada lote para que el juez (juez.py) las compare; sin ella vale lo que diga eleccion.json.
    op=lambda k,d=None:sys.argv[sys.argv.index(k)+1] if k in sys.argv else d
    cache=op('--propuestas');P=None
    if cache and os.path.exists(cache):P=pickle.load(open(cache,'rb'))
    if P is None:
        with Pool(max(1,(os.cpu_count() or 4)-4)) as pool:P=pool.map(proponer,lotes,chunksize=1)
        if cache:pickle.dump(P,open(cache,'wb'))
    f_=RAIZ+'source/parqueaderos/eleccion.json';elige=json.load(open(f_)) if os.path.exists(f_) else {}
    salida=op('--salida',RAIZ)
    for l,(_,prop,motivo) in zip(lotes,P):
        if not prop:fuera_.append(l['id']+' '+motivo);continue
        g,F,opciones=prop;n_=int(op('--opcion',elige.get(l['id'],0)))
        if n_<0:fuera_.append(l['id']+' descartado por el juez');continue
        r=opciones[min(n_,len(opciones)-1)];ANCHO,LARGO,_,VANO=r['m'][:4]
        gira=lambda x,y:affinity.rotate(Point(x,y),r['a'],origin=r['o'],use_radians=True).coords[0]
        dg=lambda x,y:(x*math.cos(r['a'])-y*math.sin(r['a']),x*math.sin(r['a'])+y*math.cos(r['a']))
        h=azar(l['id']);C=[];L=set();topes=[]
        for x,y,k in r['E']:
            c=gira(x,y);d=dg(0,k) # d: hacia el pasillo
            C.append(redondear([*c,math.atan2(-d[0],d[1])]))
            for s in(-1,1):L.add((round(x+s*ANCHO/2,2),round(y,2),k))
            topes.append(redondear([*gira(x,y-k*(LARGO/2-.75)),math.atan2(*reversed(dg(1,0)))]))
        lin=[redondear([*gira(x,y-k*LARGO/2),*gira(x,y+k*LARGO/2)]) for x,y,k in sorted(L)]
        f,s,via=r['f'],r['s'],r['via'];pu=(f['a'][0]+f['u'][0]*s,f['a'][1]+f['u'][1]*s);n=(-f['n'][0],-f['n'][1])
        fuera=(pu[0]-n[0]*(via[0]-.6),pu[1]-n[1]*(via[0]-.6))
        tipo=l.get('piso') or('asfalto' if h<.72 else 'concreto' if h<.93 else 'gravilla')
        marco=[('reja-zocalo','#1f2427',2.2),('malla-eslabonada','#3f6b4d',2.3),('reja-zocalo','#5b5f60',2),('muro-ladrillo',None,1.1)][int(azar(l['id']+'c')*4)]
        marco=l.get('marco',marco)
        muro=[('muro-concreto','#8f8c82'),('muro-ladrillo','#ab8272'),('muro-concreto','#a09a88')][int(azar(l['id']+'m')*3)]
        for q in ([] if l.get('abierto') else F): # «abierto»: sin muro ni reja, visto en foto
            k=q['L']/len(q['tipos']);i=0
            while i<len(q['tipos']):
                t=q['tipos'][i][0];j=i
                while j<len(q['tipos']) and q['tipos'][j][0]==t:j+=1
                if t!='pared' and (j-i)*k>.8 and (t=='calle' or not l.get('soloCalle')):
                    a=[q['a'][w]+q['u'][w]*i*k-q['n'][w]*.12 for w in(0,1)];b=[q['a'][w]+q['u'][w]*j*k-q['n'][w]*.12 for w in(0,1)]
                    e=marco if t=='calle' or (j-i)*k<5 else(*muro,2.4);tr={'tipo':e[0],'alto':e[2],'puntos':[redondear(a),redondear(b)],'dentro':redondear(g.representative_point().coords[0]),'nombre':l['id']}
                    if e[1]:tr['color']=e[1]
                    if e[0]=='reja-zocalo':tr['altoZocalo']=.35;tr['zocalo']='#a9a69c'
                    if l.get('seto'):tr['seto']=True
                    if not l.get('interno') and l['id'] not in SIN_REJA:cerc['tramos'].append(tr) # interno: dentro de un predio que ya tiene su cerramiento
                i=j
        # caseta: el marco de la portería mira hacia adentro con u a la derecha de quien entra
        po={'x':round(pu[0]-f['n'][0]*.12,2),'z':round(pu[1]-f['n'][1]*.12,2),'ancho':VANO,'tipo':'talanquera','rumbo':round(math.atan2(n[0],-n[1]),4),'color':'#d9a520','nombre':l['id'],'pilares':False}
        if r['lado']:
            t=dg(-r['n'][1]*r['lado'],r['n'][0]*r['lado']);der=(-n[1],n[0]) # derecha de quien entra
            po['caseta']='derecha' if t[0]*der[0]+t[1]*der[1]>0 else 'izquierda';po['colorCaseta']=['#e6e2d6','#d9a520','#3f6b4d'][int(azar(l['id']+'k')*3)]
        po.update(l.get('porteria',{}))
        if not l.get('interno') and l['id'] not in SIN_REJA:cerc['porterias'].append(po)
        lados=[(-n[1]*k,n[0]*k) for k in(1,-1)];d1=lados[0] if po.get('caseta')!='derecha' else lados[1]
        aviso=redondear([pu[0]+d1[0]*(VANO/2+1.35)-n[0]*.05,pu[1]+d1[1]*(VANO/2+1.35)-n[1]*.05,math.atan2(n[0],-n[1])])
        # Luminarias sobre el borde, cada 16 m, lejos de la portería.
        post=[];Lb=g.exterior.length;q=8
        while q<Lb:
            w=g.exterior.interpolate(q);b=g.buffer(-.45,join_style=2).exterior;w=b.interpolate(b.project(w))
            if math.dist((w.x,w.y),pu)>6 and all(math.dist((w.x,w.y),z)>9 for z in post):post.append(redondear((w.x,w.y)))
            q+=16
        flecha=redondear([pu[0]+n[0]*4.6,pu[1]+n[1]*4.6,math.atan2(n[0],-n[1])])
        cen=g.representative_point();cel=f'{math.floor((cen.x+128)/256)}_{math.floor((cen.y+243)/256)}'
        sal.setdefault(cel,[]).append(dict(id=l['id'],piso=tipo,suelo=[redondear(q) for q in g.exterior.coords[:-1]],cajones=C,lineas=lin,topes=topes,entrada=redondear(fuera),paso=redondear([*pu,*n,VANO]),flecha=flecha,aviso=aviso,postes=post,lleno=l.get('lleno',round(.45+.4*azar(l['id']+'l'),2)),**({'surtido':l['surtido']} if 'surtido' in l else {}),raya='#d8b23c' if azar(l['id']+'r')<.6 else '#dcd9cf'))
        if '--detalle' in sys.argv:print(l['id'],round(g.area),'m2',len(C),'cajones',tipo,'por',via[2],'opciones',len(opciones))
        dib.append((g,C,lin,pu))
    # Una cuadra, un archivo: el juego sólo pide las que va a armar.
    d_=salida+'dist/ciudad/parqueo/';os.makedirs(d_,exist_ok=True)
    for q in os.listdir(d_):os.remove(d_+q)
    ind=[]
    for k,v in sorted(sal.items()):
        t=json.dumps(v,separators=(',',':'),ensure_ascii=False);open(d_+k+'.json','w').write(t);ind.append([k,hashlib.sha1(t.encode()).hexdigest()[:8]])
    with open(salida+'dist/lotesParqueoIndice.js','w') as f:f.write('// Generado por source/parqueaderos/generar.py: celdas con parqueaderos por programa y versión de sus datos.\n// Contornos: © colaboradores de OpenStreetMap (ODbL).\nexport const celdasParqueo=new Map('+json.dumps(ind,separators=(',',':'))+')\n')
    json.dump(cerc,open(salida+'source/predios/cerramientos/parqueaderos.json','w'),ensure_ascii=False,indent=1)
    print(len(dib),'lotes',sum(len(d[1]) for d in dib),'cajones; fuera',len(fuera_));print('\n'.join(fuera_))
if __name__=='__main__':main()
