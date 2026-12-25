# Ambulancia de furgón sobre camión liviano, hecha por código: no sale de una malla bajada.
# Proporciones a ojo de las ambulancias que compró el Distrito en 2022 (cabina adelantada tipo NHR y furgón),
# en las fotos de bogota.gov.co. Rótulos según el numeral 13 de ambulancias terrestres de la Resolución 3100
# de 2019: «ambulancia» en todos los lados y el techo, al revés adelante; TAB, municipio y estrella de la vida.
# Sin escudos ni logos de entidades.
# Uso: uv run -q --with numpy,scipy,shapely python -I source/autos/ambulancia.py
# Escribe lo mismo que convertir.py (dist/autos/<clave>.bin, lejos/ y meta/); después va juntar.py.
#
# Cada cara es un plano (u, v) con capas de polígonos que se restan unas a otras: vidrios, franjas y letras
# quedan a ras y nunca hay dos caras en el mismo sitio. La cabina es la misma idea sobre una superficie curva.
import json,math,os
import numpy as np
from scipy.interpolate import PchipInterpolator
from shapely import constrained_delaunay_triangles
from shapely.affinity import affine_transform,translate
from shapely.geometry import Polygon,Point,LineString,box
from shapely import transform
from shapely.ops import unary_union
aqui=os.path.dirname(os.path.abspath(__file__));salida=os.path.join(aqui,'..','..','dist','autos');clave='ambulancia'
ESCALA=8000;PI=math.pi
R=.365;ZD,ZT=-1.23,1.23;VIA,ANCHO_RUEDA=.80,.28
BLANCO=(255,)*3
NEGRO,GOMA,JUNTA,VIDRIO,CLARO=(20,21,23),(26,26,28),(84,87,90),(16,22,27),(39,57,70)
AMARILLO,ROJO,AZUL,ALUMINIO=(246,178,26),(206,32,38),(24,72,158),(168,172,175)
# Luces: 0 delantera, 1 freno, 2 direccional, 3 reversa, 4 y 5 balizas que se alternan (farosReales en dist/cars.js).
BALIZA_ROJA,BALIZA_BLANCA=4,5

# ---- Letras de trazo -----------------------------------------------------------------------------------
def arco(x,y,rx,ry,a,b,n=7):return [(x+rx*math.cos(math.radians(a+(b-a)*i/n)),y+ry*math.sin(math.radians(a+(b-a)*i/n))) for i in range(n+1)]
# Ancho y trazos de cada letra en una caja de alto 1; el grueso va por dentro.
LETRAS={'A':(.74,[[(0,0),(.37,1),(.74,0)],[(.14,.32),(.60,.32)]]),'M':(.84,[[(0,0),(0,1),(.42,.30),(.84,1),(.84,0)]]),
 'B':(.62,[[(0,0),(0,1),(.34,1),*arco(.34,.76,.24,.24,90,-90,5),(0,.52)],[(.34,.52),*arco(.34,.26,.28,.26,90,-90,5),(0,0)]]),
 'U':(.64,[[(0,1),(0,.32),*arco(.32,.32,.32,.32,180,360,7),(.64,1)]]),'L':(.52,[[(0,1),(0,0),(.52,0)]]),
 'N':(.66,[[(0,0),(0,1),(.66,0),(.66,1)]]),'C':(.64,[arco(.34,.5,.34,.5,48,312,10)]),'I':(0,[[(0,0),(0,1)]]),
 'T':(.64,[[(0,1),(.64,1)],[(.32,1),(.32,0)]]),'O':(.70,[arco(.35,.5,.35,.5,90,450,14)]),
 'G':(.68,[[*arco(.35,.5,.35,.5,48,340,10),(.68,.44),(.40,.44)]]),'1':(.22,[[(0,.78),(.22,1),(.22,0)]]),
 '2':(.56,[[*arco(.28,.71,.28,.29,165,-20,7),(0,0),(.58,0)]]),'3':(.56,[[*arco(.27,.76,.25,.24,155,-90,7)],[*arco(.27,.27,.29,.27,90,-155,7)]]),
 'Á':(.74,[[(0,0),(.37,1),(.74,0)],[(.14,.32),(.60,.32)],[(.32,1.20),(.50,1.36)]])}
def texto(t,cx,y,alto,ancho=None,grueso=.19,cursiva=0.,espejo=False):
    """Polígono centrado en cx con la base en y. ancho estira o encoge la palabra hasta esa medida."""
    x=0;p=[];h=grueso/2
    for i,l in enumerate(t):
        w,trazos=LETRAS[l]
        # Remates cuadrados cortados a la altura de la caja: las patas de la A y la M quedan planas.
        p.append(unary_union([LineString([(x+a,b) for a,b in q]).buffer(h,cap_style=3,join_style=2,mitre_limit=3) for q in trazos]).intersection(box(-9,-h,99,(1.6 if l=='Á' else 1)+h)))
        x+=w+grueso+(-.12 if t[i:i+2]=='LA' else .02 if 'A' in t[i:i+2] else .10)
    g=affine_transform(affine_transform(unary_union(p),[1,0,0,1/(1+grueso),0,h/(1+grueso)]),[1,cursiva,0,1,0,0]);x0,_,x1,_=g.bounds;k=(ancho/(x1-x0)) if ancho else alto
    g=affine_transform(g,[-k if espejo else k,0,0,alto,0,y]);x0,_,x1,_=g.bounds
    return translate(g,cx-(x0+x1)/2,0).simplify(.0012)
def estrella(cx,cy,r):
    """Estrella de la vida: tres barras cruzadas."""
    b=box(-r*.27,-r,r*.27,r);giro=lambda g,a:affine_transform(g,[math.cos(a),-math.sin(a),math.sin(a),math.cos(a),cx,cy])
    return unary_union([giro(b,a) for a in(0,PI/3,-PI/3)])
rect=lambda a,b,c,d,r=0:box(min(a,b)+r,c+r,max(a,b)-r,d-r).buffer(r,quad_segs=2) if r else box(min(a,b),c,max(a,b),d)
pol=lambda *q:Polygon(q).buffer(0)
linea=lambda w,*q:LineString(q).buffer(w/2,cap_style=2,join_style=2)

# ---- Mallas --------------------------------------------------------------------------------------------
reg=np.dtype([('p','<i2',3),('n','i1',3),('x','i1'),('c','u1',3),('u','u1'),('v','u1'),('y','u1')])
def partes(g):return [p for p in getattr(g,'geoms',[g]) if p.geom_type=='Polygon' and p.area>1e-6]
class Nivel:
    def __init__(s):s.piezas={}
    def tri(s,parte,p,n,c,u=0.):
        """p, n: (k,3,3). El orden se corrige para que la cara mire hacia su normal."""
        p=np.asarray(p,float).reshape(-1,3,3).copy();n=np.asarray(n,float).reshape(-1,3,3).copy()
        g=np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0]);area=np.linalg.norm(g,axis=1);mal=np.einsum('ij,ij->i',g,n.sum(1))<0
        p[mal]=p[mal][:,::-1];n[mal]=n[mal][:,::-1];bien=area>1e-6;p,n=p[bien].reshape(-1,3),n[bien].reshape(-1,3)
        r=np.zeros(len(p),reg);r['p']=np.round(p*ESCALA);r['n']=np.round(n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)*127)
        r['c']=c;r['u']=round(u*32);r['v']=np.where(p[:,0]>0,32,0) if parte=='faro' else 0;s.piezas.setdefault(parte,[]).append(r)
    def cara(s,parte,q,c,hacia,u=0.):
        q=np.asarray(q,float);n=np.cross(q[1]-q[0],q[2]-q[0]);n/=max(np.linalg.norm(n),1e-9)
        if n@np.asarray(hacia,float)<0:n=-n
        for i in range(1,len(q)-1):s.tri(parte,[q[0],q[i],q[i+1]],[n,n,n],c,u)
    def caja(s,parte,c,x,y,z,w,h,l,quita='',u=0.):
        """Centro x,z y base y. quita: caras que no se ven (b base, t tapa, f frente, a atrás, i izquierda, d derecha)."""
        X,Y,Z=(x-w/2,x+w/2),(y,y+h),(z-l/2,z+l/2);q=lambda i,j,k:(X[i],Y[j],Z[k])
        for k,f,n in(('b',[q(0,0,0),q(1,0,0),q(1,0,1),q(0,0,1)],(0,-1,0)),('t',[q(0,1,0),q(1,1,0),q(1,1,1),q(0,1,1)],(0,1,0)),
         ('f',[q(0,0,0),q(1,0,0),q(1,1,0),q(0,1,0)],(0,0,-1)),('a',[q(0,0,1),q(1,0,1),q(1,1,1),q(0,1,1)],(0,0,1)),
         ('i',[q(0,0,0),q(0,0,1),q(0,1,1),q(0,1,0)],(-1,0,0)),('d',[q(1,0,0),q(1,0,1),q(1,1,1),q(1,1,0)],(1,0,0))):
            if k not in quita:s.cara(parte,f,c,n,u)
    def tubo(s,parte,c,puntos,r,lados=6):
        p=np.asarray(puntos,float);an=[]
        for i,q in enumerate(p):
            d=p[min(i+1,len(p)-1)]-p[max(i-1,0)];d/=np.linalg.norm(d);u=np.cross(d,[0,1,0] if abs(d[1])<.9 else [1,0,0]);u/=np.linalg.norm(u);v=np.cross(d,u)
            an.append([(q+r*(math.cos(t)*u+math.sin(t)*v),math.cos(t)*u+math.sin(t)*v) for t in np.arange(lados)*2*PI/lados])
        for A,B in zip(an,an[1:]):
            for i in range(lados):
                j=(i+1)%lados;s.tri(parte,[A[i][0],A[j][0],B[j][0]],[A[i][1],A[j][1],B[j][1]],c);s.tri(parte,[A[i][0],B[j][0],B[i][0]],[A[i][1],B[j][1],B[i][1]],c)
    def giro(s,parte,z,lado,perfil,c,lados):
        """Revolución alrededor del eje de la rueda. perfil: [(x, radio)]."""
        for (d0,r0),(d1,r1) in zip(perfil,perfil[1:]):
            l=math.hypot(r1-r0,d1-d0)
            for i in range(lados):
                t=[2*PI*(i+k)/lados for k in(0,1)];p=lambda d,r,k:(lado*d,R+r*math.sin(t[k]),z+r*math.cos(t[k]))
                m=lambda k:(lado*abs(r1-r0)/l,abs(d1-d0)/l*math.sin(t[k]),abs(d1-d0)/l*math.cos(t[k]))
                q=[p(d0,r0,0),p(d1,r1,0),p(d1,r1,1),p(d0,r0,1)];s.tri(parte,q[:3],[m(0),m(0),m(1)],c);s.tri(parte,[q[0],q[2],q[3]],[m(0),m(1),m(1)],c)
    def capas(s,todo,capas,mapa,cortesU=(),cortesV=()):
        """Pinta las capas de abajo hacia arriba; cada una sólo donde no la tapa otra posterior. parte None abre un hueco.
        mapa(u, v) da los puntos y las normales."""
        resto=Polygon();ver=[]
        for parte,color,g,u in reversed(capas):
            g=g.intersection(todo);v=g.difference(resto) if not resto.is_empty else g;resto=unary_union([resto,g])
            if parte:ver.append((parte,color,v,u))
        U,V=[-99,*sorted(cortesU),99],[-99,*sorted(cortesV),99]
        for parte,color,g,u in ver:
            for p in partes(g):
                x0,y0,x1,y1=p.bounds
                for a,b in zip(U,U[1:]):
                    if b<=x0 or a>=x1:continue
                    for c,d in zip(V,V[1:]):
                        if d<=y0 or c>=y1:continue
                        for w in partes(p.intersection(box(a,c,b,d))):
                            t=[list(k.exterior.coords)[:3] for k in constrained_delaunay_triangles(w).geoms]
                            if t:t=np.array(t);s.tri(parte,*mapa(t[...,0],t[...,1]),color,u)
    def empacar(s):
        b=bytearray();tabla={};total=0
        for parte in('rin','chapa','luna','moldura','faro'):
            if parte not in s.piezas:continue
            u,inv=np.unique(np.concatenate(s.piezas[parte]),return_inverse=True);inv=inv.reshape(-1);assert len(u)<65536
            tabla[parte]=[len(b),len(u),len(inv)];total+=len(inv)//3;b+=u.tobytes()+inv.astype('<u2').tobytes()
            while len(b)%4:b.append(0)
        return b,tabla,total
def plano(o,eu,ev,n):
    o,eu,ev,n=(np.array(k,float) for k in(o,eu,ev,n))
    return lambda u,v:(o+u[...,None]*eu+v[...,None]*ev,np.broadcast_to(n,(*u.shape,3)))

# ---- Cabina --------------------------------------------------------------------------------------------
# P(a, y): a avanza por el costado desde la espalda (0) hasta la esquina (AF) y la dobla hasta el centro de la trompa (A1).
curva=lambda *q:PchipInterpolator([y for y,_ in q],[v for _,v in q])
ESPALDA,Y0,Y1,AF=.66,.40,2.08,1.32
ancho=curva((.40,.83),(.60,.86),(1.15,.87),(1.35,.855),(1.85,.795),(1.98,.755),(2.05,.69),(2.08,.60))
trompa=curva((.40,2.29),(.52,2.34),(.70,2.34),(1.15,2.31),(1.30,2.26),(1.85,1.98),(1.98,1.88),(2.05,1.77),(2.08,1.62))
FONDO,EXP=.30,3.4
_f=np.linspace(0,PI/2,900);_x=np.cos(_f)**(2/EXP);_z=np.sin(_f)**(2/EXP);_s=np.concatenate([[0],np.cumsum(np.hypot(.86*np.diff(_x),FONDO*np.diff(_z)))]);KD=float(_s[-1])
A1=AF+KD
def P(a,y):
    w=ancho(y);t=trompa(y);h=t-FONDO;f=np.interp((a-AF)/KD,_s/KD,_f);e=a>AF
    return np.stack([np.where(e,w*np.cos(f)**(2/EXP),w),y,np.where(e,-h-FONDO*np.sin(f)**(2/EXP),-ESPALDA-(h-ESPALDA)*a/AF)],-1)
def cabina(lado):
    def mapa(a,y):
        e=.004;A,Y=np.clip(a,e,A1-e),np.clip(y,Y0+e,Y1-e);n=np.cross(P(A,Y+e)-P(A,Y-e),P(A+e,Y)-P(A-e,Y));n/=np.maximum(np.linalg.norm(n,axis=-1,keepdims=True),1e-9)
        p=P(a,y);fuera=p-np.array([0,1.2,-1.5]);n=np.where((n*fuera).sum(-1,keepdims=True)<0,-n,n)
        return p*[lado,1,1],n*[lado,1,1]
    return mapa
frente=lambda x:float(AF+np.interp(-abs(x)/.86,-_x,_s))     # a de la trompa donde el medio ancho es x
def al_frente(g,lado):
    """Pasa un dibujo hecho en x (metros, derecha del carro positiva) a la mitad de trompa de ese lado."""
    g=g.intersection(box(0,0,.84,9) if lado>0 else box(-.84,0,0,9))
    return transform(g.segmentize(.06),lambda q:np.stack([[frente(x) for x in q[:,0]],q[:,1]],1)) if not g.is_empty else Polygon()
def capas_cabina(lado,cerca):
    f=frente;todo=box(0,Y0,A1,Y1);c=[('chapa',BLANCO,todo,0)]
    # Franjas del Distrito: amarilla arriba y roja abajo, hasta la farola.
    c+=[('moldura',AMARILLO,rect(0,f(.80),1.00,1.13),0),('moldura',ROJO,rect(0,f(.80),.84,1.00),0)]
    c.append(('moldura',NEGRO,pol((.10,1.30),(1.26,1.30),(1.26,1.44),(1.06,1.90),(.10,1.90)),0))
    ventana=pol((.13,1.33),(1.23,1.33),(1.23,1.44),(1.045,1.87),(.13,1.87));c.append(('luna',CLARO,ventana,0))
    c.append(('moldura',NEGRO,rect(f(.80),A1,1.27,1.93),0));c.append(('luna',CLARO,rect(f(.775),A1,1.30,1.90),0))
    # Paso de rueda.
    centro=(-ZD-ESPALDA)*AF/(float(trompa(.6))-FONDO-ESPALDA);c.append(('moldura',NEGRO,Point(centro,R).buffer(.475,quad_segs=8 if cerca else 3),0))
    if cerca:c.append((None,None,Point(centro,R).buffer(.445,quad_segs=8),0))
    # Farola en la esquina, direccional al costado, parrilla y defensa.
    farola=pol((AF-.06,.70),(f(.56),.70),(f(.56),.90),(AF-.02,1.03));c.append(('moldura',(24,26,29),farola,0));o=farola.buffer(-.016)
    corte=f(.80)
    c.append(('faro' if cerca else 'moldura',(238,242,244),o.intersection(rect(corte,A1,0,9)),0));c.append(('faro' if cerca else 'moldura',(232,144,42),o.intersection(rect(0,corte-.014,0,9)),2))
    c.append(('moldura',(38,40,43),rect(f(.50),A1,.72,.92),0))
    if not cerca:return c
    c.append(('moldura',(24,26,29),rect(f(.685)-.007,f(.685)+.007,.70,.95),0))
    for y in(.755,.81,.865):c.append(('moldura',(206,209,211),rect(f(.48),A1,y,y+.022),0))
    c.append(('moldura',JUNTA,rect(f(.86),A1,.655,.665),0));c.append(('moldura',(30,32,34),rect(f(.34),A1,.47,.56),0))
    c.append(('faro',(230,234,236),rect(f(.66),f(.52),.48,.55,.012),0))
    for x in(.62,.745):
        aro=Point(f(x),.825 if x>.7 else .80).buffer(.058,quad_segs=4);c.append(('moldura',(150,155,159),aro,0));c.append(('faro',(250,251,252),aro.buffer(-.012),0))
    # Limpiabrisas, juntas de la puerta, manija y peldaño.
    for x in(-.52,.10):c.append(('moldura',(18,19,20),al_frente(linea(.015,(x,1.31),(x+.10,1.36),(x+.56,1.43)),lado),0))
    j=.009;c.append(('moldura',JUNTA,unary_union([linea(j,(.08,.86),(.08,1.93)),linea(j,(1.285,.95),(1.285,1.44),(1.08,1.93),(.08,1.93)),linea(j,(.98,.44),(1.0,.72))]).difference(ventana),0))
    c.append(('moldura',NEGRO,rect(.14,.27,1.17,1.215,.01),0))
    rotulo=texto('123',0,1.16,.095,grueso=.24)
    c.append(('moldura',ROJO,translate(affine_transform(rotulo,[-1,0,0,1,0,0]) if lado<0 else rotulo,.72,0),0))
    # «AMBULANCIA» al revés: se lee en el espejo del carro de adelante.
    c.append(('moldura',ROJO,al_frente(texto('AMBULANCIA',0,1.045,.15,1.36,.24),lado),0))
    return c

# ---- Furgón --------------------------------------------------------------------------------------------
W,FZ0,FZ1,FY0,FY1,BISEL=1.0,-.50,2.80,.58,2.72,.045
LARGO=FZ1-FZ0
def capas_costado(derecha,cerca):
    """u de izquierda a derecha para quien mira ese costado; el frente queda a la derecha en el costado derecho."""
    z=lambda k:(-k if derecha else k);u=lambda a,b,c,d,r=0:rect(z(a),z(b),c,d,r)
    y0,y1=FY0,FY1-BISEL;todo=u(FZ0+BISEL,FZ1-BISEL,y0,y1);c=[('chapa',BLANCO,todo,0)]
    c+=[('moldura',AMARILLO,u(FZ0,FZ1,1.03,1.23),0),('moldura',ROJO,u(FZ0,FZ1,.84,1.03),0),('moldura',ALUMINIO,u(FZ0,FZ1,FY0,.655),0)]
    c.append(('moldura',NEGRO,Point(z(ZT),R).buffer(.485,quad_segs=8 if cerca else 3),0))
    if cerca:c.append((None,None,Point(z(ZT),R).buffer(.45,quad_segs=8),0))
    # Ventana del compartimiento del paciente: sólo deja ver de adentro hacia afuera, por eso es opaca.
    if derecha:c.append(('moldura',(18,24,30),u(.02,.78,1.72,2.20,.04 if cerca else 0),0))
    medio=1.80 if derecha else 1.62
    c.append(('moldura',ROJO,texto('AMBULANCIA',z(medio),1.33,.27,1.56,.24,.14),0) if cerca else ('moldura',ROJO,u(medio-.75,medio+.75,1.40,1.53),0))
    c.append(('moldura',AZUL,estrella(z(.52 if not derecha else .50),1.47,.17) if cerca else u(.42,.62,1.37,1.57),0))
    if not cerca:return todo,c
    # Puerta lateral a la derecha y gabinete del oxígeno a la izquierda.
    if derecha:
        c.append(('moldura',JUNTA,u(-.10,.90,.70,2.44,.03).difference(u(-.092,.892,.708,2.432,.03)),0));c.append(('moldura',(150,154,158),u(.02,.78,1.94,1.955),0));c.append(('moldura',NEGRO,u(.80,.86,1.27,1.33,.01),0))
    else:
        c.append(('moldura',JUNTA,u(-.38,.18,.70,2.05,.02).difference(u(-.372,.172,.708,2.042,.02)),0));c.append(('moldura',NEGRO,u(.09,.15,1.27,1.32,.01),0))
    c.append(('moldura',ROJO,texto('TAB',z(.25),2.53,.105,grueso=.24),0));c.append(('moldura',ROJO,texto('123',z(1.98),2.50,.15,grueso=.24),0))
    c.append(('moldura',AZUL,texto('BOGOTÁ',z(2.28),.70,.085,grueso=.2),0))
    return todo,[*c]
def capas_cola(cerca):
    todo=rect(-W+BISEL,W-BISEL,FY0,FY1-BISEL);c=[('chapa',BLANCO,todo,0),('moldura',AMARILLO,rect(-W,W,1.03,1.23),0),('moldura',ROJO,rect(-W,W,.84,1.03),0),('moldura',(44,46,49),rect(-W,W,FY0,.66),0)]
    for l in(-1,1):
        c.append(('moldura',(18,24,30),rect(l*.10,l*.66,1.62,2.12,.04 if cerca else 0),0))
        for k,(color,t) in enumerate((((190,24,30),1),((232,144,42),2),((238,240,242),3))):
            c.append(('faro' if cerca else 'moldura',color,rect(l*.80,l*.93,1.60-k*.13,1.71-k*.13),t))
    if not cerca:return todo,c+[('moldura',ROJO,rect(-.6,.6,2.28,2.38),0)]
    c.append(('moldura',ROJO,texto('AMBULANCIA',0,2.24,.17,1.40,.23),0))
    for l in(-1,1):
        c.append(('moldura',JUNTA,rect(l*.004,l*.74,.68,2.20).difference(rect(l*.010,l*.733,.687,2.193)),0));c.append(('moldura',AZUL,estrella(l*.37,1.42,.13),0))
        for y in(.95,1.42,1.95):c.append(('moldura',(120,124,127),rect(l*.72,l*.78,y,y+.07),0))
    c.append(('moldura',NEGRO,rect(.04,.09,1.10,1.40,.01),0));c.append(('moldura',ROJO,texto('TAB',-.865,1.86,.06,grueso=.24),0));c.append(('moldura',ROJO,texto('123',.865,1.86,.06,grueso=.24),0))
    return todo,c
def furgon(m,cerca):
    for l in(-1,1):m.capas(*capas_costado(l>0,cerca),plano((l*W,0,0),(0,0,-l),(0,1,0),(l,0,0)))
    # Quien mira la cola tiene la derecha del carro a su derecha; quien mira el frente, a su izquierda.
    m.capas(*capas_cola(cerca),plano((0,0,FZ1),(1,0,0),(0,1,0),(0,0,1)))
    y=FY1-BISEL;todo=rect(-W+BISEL,W-BISEL,FY0,y);c=[('chapa',BLANCO,todo,0),('moldura',(40,42,45),rect(-W,W,FY0,1.9),0)]
    # Al revés y con el 90 % del frente: sobre la x del carro la palabra crece hacia la derecha del conductor.
    c.append(('moldura',ROJO,texto('AMBULANCIA',0,2.33,.24,1.82,.22) if cerca else rect(-.8,.8,2.38,2.52),0))
    m.capas(todo,c,plano((0,0,FZ0),(1,0,0),(0,1,0),(0,0,-1)))
    techo=rect(-W+BISEL,W-BISEL,-FZ1+BISEL,-FZ0-BISEL);c=[('chapa',BLANCO,techo,0)]
    if cerca:c+=[('moldura',ROJO,texto('AMBULANCIA',0,-1.25,.26,1.55,.22),0),('moldura',AZUL,estrella(0,-1.85,.30),0)]
    m.capas(techo,c,plano((0,FY1,0),(1,0,0),(0,0,-1),(0,1,0)))
    # Perfiles biselados de las aristas.
    b=BISEL;tono=(214,216,217);s=.7071
    for l in(-1,1):
        m.cara('moldura',[(l*W,FY1-b,FZ0+b),(l*W,FY1-b,FZ1-b),(l*(W-b),FY1,FZ1-b),(l*(W-b),FY1,FZ0+b)],tono,(l*s,s,0))
        for zc,d in((FZ0,1),(FZ1,-1)):
            m.cara('moldura',[(l*W,FY0,zc+d*b),(l*W,FY1-b,zc+d*b),(l*(W-b),FY1-b,zc),(l*(W-b),FY0,zc)],tono,(l*s,0,-d*s))
            m.cara('moldura',[(l*W,FY1-b,zc+d*b),(l*(W-b),FY1,zc+d*b),(l*(W-b),FY1-b,zc)],tono,(l,1,-d))
    for zc,d in((FZ0,1),(FZ1,-1)):m.cara('moldura',[(-W+b,FY1-b,zc),(W-b,FY1-b,zc),(W-b,FY1,zc+d*b),(-W+b,FY1,zc+d*b)],tono,(0,s,-d*s))
    m.cara('moldura',[(-W,FY0,FZ0),(W,FY0,FZ0),(W,FY0,ZT-.45),(-W,FY0,ZT-.45)],(13,13,14),(0,-1,0));m.cara('moldura',[(-W,FY0,ZT+.45),(W,FY0,ZT+.45),(W,FY0,FZ1),(-W,FY0,FZ1)],(13,13,14),(0,-1,0))
def luces(m,cerca):
    parte=lambda:'faro' if cerca else 'moldura'
    # Barra sobre el borde delantero del furgón: dos módulos que se alternan y uno blanco al centro.
    y=FY1;z=FZ0+.20;m.caja('moldura',(34,36,39),0,y,z,1.50,.045,.24,'b')
    for l in(-1,1):m.caja(parte(),(214,24,28),l*.50,y+.045,z,.48,.095,.22,'b',BALIZA_ROJA if l<0 else BALIZA_BLANCA)
    m.caja(parte(),(236,240,243),0,y+.045,z,.50,.08,.20,'b',BALIZA_BLANCA)
    if not cerca:return
    # Módulos de delimitación: dos rojos intermitentes y dos blancos fijos en cada costado, y dos rojos atrás.
    for l in(-1,1):
        for zc,color,t in((-.22,(214,24,28),4),(.72,(236,240,243),3),(2.36,(236,240,243),3),(2.60,(214,24,28),5)):
            m.caja('moldura',(196,199,201),l*(W+.008),2.515,zc,.016,.125,.19,'i' if l>0 else 'd');m.caja('faro',color,l*(W+.022),2.535,zc,.014,.085,.15,'i' if l>0 else 'd',t)
        m.caja('moldura',(196,199,201),l*.84,2.44,FZ1+.008,.20,.125,.016,'f');m.caja('faro',(214,24,28),l*.84,2.46,FZ1+.022,.16,.085,.014,'f',4 if l<0 else 5)
        m.caja('faro',(232,144,42),l*(W+.005),.70,2.62,.012,.03,.09,'i' if l>0 else 'd',3)

# ---- Ruedas, chasis e interior -------------------------------------------------------------------------
def rueda(m,z,l,cerca):
    e=.95 if z>0 else .855
    if not cerca:
        o=lambda x,r,k,n:(l*x,R+r*math.sin(k*2*PI/n),z+r*math.cos(k*2*PI/n))
        m.cara('moldura',[o(e,R,k+.5,8) for k in range(8)],GOMA,(l,0,0));m.cara('moldura',[o(e+.008,.21,k,6) for k in range(6)],(150,153,156),(l,0,0))
        for k in range(8):a=(k+1)*PI/4;m.cara('moldura',[o(e,R,k+.5,8),o(e,R,k+1.5,8),o(e-.22,R,k+1.5,8),o(e-.22,R,k+.5,8)],GOMA,(0,math.sin(a),math.cos(a)))
        return
    n=24;g=lambda p,c,k=n:m.giro('rin',z,l,p,c,k)
    g([(e-.215,.20),(e-.21,.33),(e-.185,R),(e-.035,R),(e-.008,.335),(e,.27),(e-.012,.205)],GOMA)
    g([(e-.012,.205),(e-.03,.19)],(206,209,211));g([(e-.03,.19),(e-.075,.165)],(128,132,136));f=e-.075 if z>0 else e-.045
    g([(e-.075,.165),(f,.10)],(176,180,183));g([(f,.10),(f+.035,.075),(f+.045,0)],(146,150,153),12)
    for i in range(6):
        t=2*PI*i/6;p=lambda r,t:(l*(f+.012),R+r*math.sin(t),z+r*math.cos(t));cy,cz=R+.088*math.sin(t+.5),z+.088*math.cos(t+.5)
        m.cara('rin',[p(.118,t-.20),p(.152,t-.17),p(.152,t+.17),p(.118,t+.20)],(30,31,33),(l,0,0));m.caja('rin',(206,209,211),l*(f+.02),cy-.009,cz,.024,.018,.018)
def bajos(m,cerca):
    m.caja('moldura',(22,23,25),0,.38,.24,.86,.20,4.6)
    if not cerca:m.cara('moldura',[(-.8,Y0,-2.25),(.8,Y0,-2.25),(.8,Y0,-.66),(-.8,Y0,-.66)],(13,13,14),(0,-1,0))
    # Defensa trasera, peldaño antideslizante y tanque.
    m.caja('moldura',(58,60,64),0,.40,FZ1+.07,1.80,.09,.18)
    if not cerca:return
    m.caja('moldura',(150,154,158),0,.49,FZ1+.07,1.10,.012,.17,'b');m.caja('moldura',(40,42,45),-.66,.34,.22,.44,.26,.80);m.caja('moldura',(150,154,158),.66,.36,.20,.44,.22,.50)
    for l in(-1,1):
        m.caja('moldura',(26,27,29),l*.80,.22,ZT+.52,.26,.36,.012)
        for z,r,x in((ZD,.445,.855),(ZT,.45,W)):
            for k in range(8):
                a,b=[-.05+(PI+.1)*(k+i)/8 for i in(0,1)];q=lambda t,x:(l*x,R+r*math.sin(t),z+r*math.cos(t));m.cara('moldura',[q(a,x),q(b,x),q(b,.46),q(a,.46)],(17,17,18),(0,-math.sin((a+b)/2),-math.cos((a+b)/2)))
            m.cara('moldura',[(l*.46,.34,z-r),(l*.46,.34,z+r),(l*.46,R+r,z+r),(l*.46,R+r,z-r)],(12,12,13),(l,0,0))
def interior(m):
    gris,silla=(52,54,58),(70,74,82)
    # Panel interior de las puertas y bajo del tablero: tapan el revés de las franjas y los rótulos.
    ys=np.array([.84,1.02,1.15,1.29])
    for l in(-1,1):
        q=P(np.full(4,.05),ys)-[.03,0,0];w=P(np.full(4,AF+KD*.10),ys)-[.045,0,0]
        for i in range(3):m.cara('moldura',[q[i]*[l,1,1],w[i]*[l,1,1],w[i+1]*[l,1,1],q[i+1]*[l,1,1]],(92,95,99),(-l,0,0))
    m.cara('moldura',[(-.80,.84,-2.0),(.80,.84,-2.0),(.80,.84,-ESPALDA),(-.80,.84,-ESPALDA)],(34,35,38),(0,1,0));m.cara('moldura',[(-.80,.84,-ESPALDA-.02),(.80,.84,-ESPALDA-.02),(.66,1.98,-ESPALDA-.02),(-.66,1.98,-ESPALDA-.02)],gris,(0,0,-1))
    for x,w in((-.40,.48),(.34,.80)):
        m.caja('moldura',silla,x,.88,-1.08,w,.18,.46,'b');m.caja('moldura',silla,x,1.06,-.80,w,.56,.12,'b')
        for d in((0,) if w<.6 else (-.2,.2)):m.caja('moldura',silla,x+d,1.62,-.79,.24,.15,.09,'b')
    # Tablero, visera de relojes y timón.
    m.cara('moldura',[(-.78,1.27,-2.10),(.78,1.27,-2.10),(.78,1.24,-1.74),(-.78,1.24,-1.74)],(44,46,49),(0,1,0));m.cara('moldura',[(-.78,1.24,-1.74),(.78,1.24,-1.74),(.78,.95,-1.82),(-.78,.95,-1.82)],gris,(0,0,1))
    m.caja('moldura',(28,29,31),-.40,1.24,-1.80,.40,.09,.12,'b');m.cara('moldura',[(-.12,1.08,-1.775),(.12,1.08,-1.775),(.12,1.20,-1.745),(-.12,1.20,-1.745)],(38,92,122),(0,0,1))
    aro=lambda r,k:(-.40+r*math.cos(k*PI/7),1.24+r*math.sin(k*PI/7)*.62,-1.60-r*math.sin(k*PI/7)*.78)
    for k in range(14):m.cara('moldura',[aro(.165,k),aro(.195,k),aro(.195,k+1),aro(.165,k+1)],(24,25,27),(0,.78,.62))
    for k in(0,7,10.5):m.cara('moldura',[aro(.03,k-3),aro(.17,k-.3),aro(.17,k+.3),aro(.03,k+3)],(38,40,43),(0,.78,.62))
    m.tubo('moldura',(38,40,43),[(-.40,1.23,-1.61),(-.40,1.02,-1.80)],.03,6)
def espejos(m,cerca):
    for l in(-1,1):
        x=l*1.04
        if cerca:m.tubo('moldura',(26,27,29),[(l*.83,1.72,-1.90),(x,1.74,-2.02),(x,1.28,-2.04),(l*.86,1.20,-1.96)],.012,5)
        m.caja('moldura',(26,27,29),x,1.36,-2.02,.17,.32,.07,'' if cerca else 'bt')
        if cerca:m.cara('luna',[(x-.07,1.375,-1.983),(x+.07,1.375,-1.983),(x+.07,1.665,-1.983),(x-.07,1.665,-1.983)],(99,119,134),(0,0,1),3.5)
def armar(cerca):
    m=Nivel();esq=(.07,.15,.23,.31,.39,.48,.60,.78) if cerca else (.16,.36)
    cU=[AF,*[AF+KD*k for k in esq]];cV=[.52,.70,1.15,1.30,1.58,1.85,1.93,1.98,2.02,2.05] if cerca else [1.28,1.92]
    for l in(-1,1):m.capas(box(0,Y0,A1,Y1),capas_cabina(l,cerca),cabina(l),cU,cV)
    # Techo de la cabina, con algo de lomo, y espalda.
    a=np.array([0,*cU,A1]);b=P(a,np.full(len(a),Y1));eje=b*[0,1,1]+[0,.02,0]
    for i in range(len(a)-1):
        for l in(-1,1):
            q=[b[i]*[l,1,1],b[i+1]*[l,1,1],eje[i+1],eje[i]];n=[[.12*l,1,0]]*2+[[0,1,0]]*2;m.tri('chapa',q[:3],n[:3],BLANCO);m.tri('chapa',[q[0],q[2],q[3]],[n[0],n[2],n[3]],BLANCO)
    ys=np.array([Y0,.60,1.35,1.85,1.98,2.05,Y1]);w=ancho(ys);m.cara('chapa',[*[(-k,y,-ESPALDA) for k,y in zip(w,ys)],*[(k,y,-ESPALDA) for k,y in reversed(list(zip(w,ys)))]],BLANCO,(0,0,1))
    furgon(m,cerca);luces(m,cerca);bajos(m,cerca);espejos(m,cerca)
    for z in(ZD,ZT):
        for l in(-1,1):rueda(m,z,l,cerca)
    if cerca:interior(m)
    return m
def principal():
    for d in(salida,os.path.join(aqui,'lejos'),os.path.join(aqui,'meta')):os.makedirs(d,exist_ok=True)
    m=armar(True);caja=[np.concatenate([np.concatenate(p)['p'] for p in m.piezas.values()]).reshape(-1,3)/ESCALA][0];lo,hi=caja.min(0),caja.max(0)
    cerca,tc,nc=m.empacar();lejos,tl,nl=armar(False).empacar()
    meta={'nombre':'Ambulancia de furgón (cabina tipo Chevrolet NHR)','credito':None,'familia':1,'estilo':'camion','escala':ESCALA,'ejes':[VIA,R,ZD,ZT],'anchoRueda':ANCHO_RUEDA,
     'placas':[[0,.60,round(-float(trompa(.60))-.012,4),.335,.165,round(PI,5)],[0,.76,round(FZ1+.012,4),.335,.165,0]],'conductor':[0,0,0],'tris':[nc,nl],
     'caja':[[round(float(k),3) for k in lo],[round(float(k),3) for k in hi]],'cerca':tc,'lejos':tl}
    open(os.path.join(salida,clave+'.bin'),'wb').write(cerca);open(os.path.join(aqui,'lejos',clave+'.bin'),'wb').write(lejos)
    open(os.path.join(aqui,'meta',clave+'.json'),'w').write(json.dumps(meta,separators=(',',':')))
    print('triángulos cerca/lejos',nc,nl,'| bytes',len(cerca),len(lejos),'| caja',meta['caja'])
    for n,t in(('cerca',tc),('lejos',tl)):print(' ',n,{k:[v[1],v[2]//3] for k,v in t.items()})
if __name__=='__main__':principal()
