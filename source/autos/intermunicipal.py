# Bus intermunicipal de 12,8 m, hecho por código: no hay malla libre de un bus de carretera colombiano
# (ver la sección «Intermunicipal» de README.md). Proporciones de los Marcopolo Paradiso y Busscar que se
# ven en las fotos de Wikimedia Commons de Copetran y Berlinave: piso alto, bodegas bajo las ventanas, pilar
# inclinado entre la cabina y el salón, y espejos en «orejas».
# Uso: uv run -q --with numpy,scipy,shapely python -I source/autos/intermunicipal.py
# Escribe lo mismo que convertir.py (dist/autos/<clave>.bin, lejos/ y meta/); después va juntar.py.
#
# La carcasa es una superficie P(a, y): a avanza por el costado (a = -z) y sigue por la trompa hasta el
# centro, o por la cola hacia el lado negativo. Vidrios, bodegas, luces y franjas son polígonos en (a, y)
# que se restan unos a otros: quedan a ras y nunca hay dos caras en el mismo sitio.
#
# Pintura de dos tonos: el gris de la chapa dice cuál va (blanco = primero, 0,5 lineal = segundo, en medio =
# mezcla). Con un solo color queda un tono más oscuro del mismo. Ver dosTintas en dist/autosReales.js.
import json,math,os
import numpy as np
from scipy.interpolate import PchipInterpolator
from shapely import constrained_delaunay_triangles
from shapely.geometry import Polygon,Point,LineString,box
from shapely.ops import unary_union
aqui=os.path.dirname(os.path.abspath(__file__));salida=os.path.join(aqui,'..','..','dist','autos');clave='intermunicipal'
ESCALA=4000;PI=math.pi
R=.5;ZD,ZT=-3.3,3.3;VIA,ANCHO_RUEDA=.985,.47
UNO,DOS,MEZCLA=(255,)*3,(188,)*3,(225,)*3
NEGRO,GOMA,JUNTA,VIDRIO,CLARO=(20,21,23),(26,26,28),(52,54,57),(14,20,24),(39,57,70)

# ---- Carcasa -------------------------------------------------------------------------------------------
curva=lambda *q:PchipInterpolator([y for y,_ in q],[v for _,v in q])
ancho=curva((.34,1.235),(.6,1.262),(1.2,1.275),(1.9,1.272),(2.6,1.245),(3.15,1.205),(3.35,1.165),(3.5,1.07),(3.6,.92),(3.64,.80))
trompa=curva((.34,5.78),(.5,5.93),(.8,5.98),(1.2,5.97),(1.5,5.92),(2.2,5.74),(2.9,5.50),(3.2,5.36),(3.4,5.20),(3.55,4.95),(3.64,4.60))
hombro=curva((.34,5.),(3.2,5.),(3.4,4.85),(3.55,4.55),(3.64,4.2))
cola=curva((.34,6.68),(.6,6.78),(1.5,6.80),(2.4,6.76),(3.2,6.66),(3.4,6.60),(3.55,6.42),(3.64,6.1))
cadera=curva((.34,6.4),(3.2,6.4),(3.4,6.32),(3.55,6.12),(3.64,5.8))
Y0,Y1,AF,AT=.34,3.64,5.,-6.4
def esquina(w,d,n):
    """Superelipse del costado al eje, repartida por longitud: t 0..1 -> (x, adelanto)."""
    f=np.linspace(0,PI/2,900);x=w*np.cos(f)**(2/n);z=d*np.sin(f)**(2/n);s=np.concatenate([[0],np.cumsum(np.hypot(np.diff(x),np.diff(z)))])
    return f,s/s[-1],s[-1],x
FD,TD,KD,XD=esquina(1.27,.95,3.6);FT,TT,KT,XT=esquina(1.27,.38,4.2)
A1,A0=AF+KD,AT-KT
def P(a,y):
    a,y=np.broadcast_arrays(np.asarray(a,float),np.asarray(y,float));w,h,c=ancho(y),hombro(y),cadera(y)
    f=np.interp((a-AF)/KD,TD,FD);g=np.interp((AT-a)/KT,TT,FT)
    x=np.where(a>AF,w*np.cos(f)**(2/3.6),np.where(a<AT,w*np.cos(g)**(2/4.2),w))
    z=np.where(a>AF,-h-(trompa(y)-h)*np.sin(f)**(2/3.6),np.where(a<AT,c+(cola(y)-c)*np.sin(g)**(2/4.2),np.where(a>0,-a*h/AF,a*c/AT)))
    return np.stack([x,y,z],-1)
def normal(a,y):
    e=.004;a=np.clip(a,A0+e,A1-e);y=np.clip(y,Y0+e,Y1-e)
    n=np.cross(P(a+e,y)-P(a-e,y),P(a,y+e)-P(a,y-e));n=n/np.maximum(np.linalg.norm(n,axis=-1,keepdims=True),1e-9)
    return np.where((n[...,:1]*1.+n[...,1:2]*.2)<0,-n,n) if np.ndim(a)==0 else n
frente=lambda x:float(AF+KD*np.interp(-x,-XD,TD))      # a de la trompa donde el ancho es x
atras=lambda x:float(AT-KT*np.interp(-x,-XT,TT))       # y de la cola
# ---- Mallas --------------------------------------------------------------------------------------------
reg=np.dtype([('p','<i2',3),('n','i1',3),('x','i1'),('c','u1',3),('u','u1'),('v','u1'),('y','u1')])
class Nivel:
    def __init__(s):s.piezas={}
    def tri(s,parte,p,n,c,u=0.,v=0.):
        """p, n: (k,3,3). El orden se corrige para que la cara mire hacia su normal."""
        p=np.asarray(p,float).reshape(-1,3,3).copy();n=np.asarray(n,float).reshape(-1,3,3).copy()
        g=np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0]);area=np.linalg.norm(g,axis=1);mal=np.einsum('ij,ij->i',g,n.sum(1))<0
        p[mal]=p[mal][:,::-1];n[mal]=n[mal][:,::-1];bien=area>2e-6;p,n=p[bien],n[bien]
        r=np.zeros(len(p)*3,reg);r['p']=np.round(p.reshape(-1,3)*ESCALA);r['n']=np.round(n.reshape(-1,3)/np.maximum(np.linalg.norm(n.reshape(-1,3),axis=1,keepdims=True),1e-9)*127)
        r['c']=c(p.reshape(-1,3)[:,1]) if callable(c) else c;r['u']=round(u*32);r['v']=np.where(p.reshape(-1,3)[:,0]>0,32,0) if parte=='faro' else round(v*32)
        s.piezas.setdefault(parte,[]).append(r)
    def cara(s,parte,q,c,u=0.,hacia=None):
        q=np.asarray(q,float);n=np.cross(q[1]-q[0],q[2]-q[0]);n/=max(np.linalg.norm(n),1e-9)
        if hacia is not None and n@np.asarray(hacia,float)<0:n=-n
        for i in range(1,len(q)-1):s.tri(parte,[q[0],q[i],q[i+1]],[n,n,n],c,u)
    def caja(s,parte,c,x,y,z,w,h,l,quita='',sesgo=0.,u=0.):
        """Centro x,z y base y. sesgo corre la tapa hacia atrás. quita: caras que no se ven (b base, t tapa, f frente, a atrás)."""
        X=[x-w/2,x+w/2];Z=[z-l/2,z+l/2];q=lambda i,j,k:[X[i],y+h*j,Z[k]+sesgo*j]
        for k,f,n in(('b',[q(0,0,0),q(1,0,0),q(1,0,1),q(0,0,1)],(0,-1,0)),('t',[q(0,1,0),q(1,1,0),q(1,1,1),q(0,1,1)],(0,1,0)),('f',[q(0,0,0),q(1,0,0),q(1,1,0),q(0,1,0)],(0,0,-1)),
         ('a',[q(0,0,1),q(1,0,1),q(1,1,1),q(0,1,1)],(0,0,1)),('i',[q(0,0,0),q(0,0,1),q(0,1,1),q(0,1,0)],(-1,0,0)),('d',[q(1,0,0),q(1,0,1),q(1,1,1),q(1,1,0)],(1,0,0))):
            if k not in quita:s.cara(parte,f,c,u,n)
    def tubo(s,parte,c,puntos,radios,lados=6):
        p=np.asarray(puntos,float);an=[]
        for i,q in enumerate(p):
            d=p[min(i+1,len(p)-1)]-p[max(i-1,0)];d/=np.linalg.norm(d);u=np.cross(d,[0,1,0] if abs(d[1])<.9 else [1,0,0]);u/=np.linalg.norm(u);v=np.cross(d,u)
            an.append([(q+radios[i]*(math.cos(t)*u+math.sin(t)*v),math.cos(t)*u+math.sin(t)*v) for t in np.arange(lados)*2*PI/lados])
        for A,B in zip(an,an[1:]):
            for i in range(lados):
                j=(i+1)%lados;s.tri(parte,[A[i][0],A[j][0],B[j][0]],[A[i][1],A[j][1],B[j][1]],c);s.tri(parte,[A[i][0],B[j][0],B[i][0]],[A[i][1],B[j][1],B[i][1]],c)
    def giro(s,parte,x,z,lado,perfil,c,lados,liso=True):
        """Revolución alrededor del eje de la rueda. perfil: [(hacia afuera, radio)]."""
        for (d0,r0),(d1,r1) in zip(perfil,perfil[1:]):
            l=math.hypot(r1-r0,d1-d0);nr=1 if d1!=d0 else 0
            for i in range(lados):
                t=[2*PI*i/lados,2*PI*(i+1)/lados];p=lambda d,r,k:(x+lado*d,R+r*math.sin(t[k]),z+r*math.cos(t[k]))
                # Hacia afuera de la llanta: radial en la banda, lateral en los flancos.
                m=lambda k:(lado*abs(r1-r0)/l,nr*abs(d1-d0)/l*math.sin(t[k]),nr*abs(d1-d0)/l*math.cos(t[k]))
                q=[p(d0,r0,0),p(d1,r1,0),p(d1,r1,1),p(d0,r0,1)];n=[m(0),m(0),m(1),m(1)]
                s.tri(parte,[q[0],q[1],q[2]],[n[0],n[1],n[2]],c)
                if r0>1e-6:s.tri(parte,[q[0],q[2],q[3]],[n[0],n[2],n[3]],c)
    def carcasa(s,capas,cortesA,cortesY,lado):
        """Pinta las capas de abajo hacia arriba; cada una sólo donde no la tapa otra posterior."""
        tapado=[];resto=Polygon()
        for parte,color,g,u in reversed(capas):
            g=g.intersection(todo)
            visible=g.difference(resto) if not resto.is_empty else g
            resto=unary_union([resto,g])
            if parte:tapado.append((parte,color,visible,u))
        for parte,color,g,u in tapado:
            for pol in getattr(g,'geoms',[g]):
                if pol.geom_type!='Polygon' or pol.area<1e-5:continue
                x0,y0,x1,y1=pol.bounds
                A=[A0-1,*[k for k in cortesA if x0+1e-6<k<x1-1e-6],A1+1];Y=[0,*[k for k in cortesY if y0+1e-6<k<y1-1e-6],9]
                for a,b in zip(A,A[1:]):
                    for c,d in zip(Y,Y[1:]):
                        q=pol if len(A)==2 and len(Y)==2 else pol.intersection(box(a,c,b,d))
                        for w in getattr(q,'geoms',[q]):
                            if w.geom_type!='Polygon' or w.area<1e-6:continue
                            w=w.simplify(1e-5);v=[list(k.exterior.coords)[:3] for k in constrained_delaunay_triangles(w).geoms]
                            if not v:continue
                            v=np.array(v);p=P(v[...,0],v[...,1]);n=normal(v[...,0],v[...,1])
                            # La normal analítica puede salir hacia adentro según el sentido de a.
                            fuera=p-np.array([0,1.9,0]);fuera[...,2]=np.where(abs(p[...,2])>4.5,fuera[...,2]-np.sign(p[...,2])*4.4,0);fuera[...,1]*=np.where(p[...,1]>3.1,1,0)
                            n=np.where((n*fuera).sum(-1,keepdims=True)<0,-n,n)
                            p[...,0]*=lado;n[...,0]*=lado;s.tri(parte,p,n,color,u)
    def pega(s,parte,color,g,lado,d=.012,cortes=()):
        """Calcomanía: caras sueltas a d de la carcasa. Un detalle así cuesta dos o tres triángulos y no la corta.
        Se parte en cortes para doblar la esquina con ella."""
        if cortes:
            for a,b in zip((A0-1,*cortes),(*cortes,A1+1)):
                w=g.intersection(box(a,Y0,b,Y1))
                if w.area>1e-4:s.pega(parte,color,w,lado,d)
            return
        v=np.array([list(k.exterior.coords)[:3] for w in getattr(g,'geoms',[g]) for k in constrained_delaunay_triangles(w).geoms]);n=normal(v[...,0],v[...,1])
        p=P(v[...,0],v[...,1]);z=np.where(abs(p[...,2])>4.5,p[...,2]-np.sign(p[...,2])*4.4,0);n=np.where((n[...,0]*p[...,0]+n[...,2]*z)[...,None]<0,-n,n)
        p=(p+n*d)*[lado,1,1];s.tri(parte,p,n*[lado,1,1],color)
    def tapa(s,cortesA,color):
        """Cierra el techo entre los dos bordes altos, con algo de lomo."""
        a=[A0+.0,*[k for k in cortesA if A0<k<A1],A1];b=P(np.array(a),Y1);lomo=b*[0,1,1]+[0,.035,0]
        for i in range(len(a)-1):
            for l in(-1,1):
                q=[b[i]*[l,1,1],b[i+1]*[l,1,1],lomo[i+1],lomo[i]];n=[[.18*l,1,0],[.18*l,1,0],[0,1,0],[0,1,0]]
                s.tri('chapa',[q[0],q[1],q[2]],[n[0],n[1],n[2]],color);s.tri('chapa',[q[0],q[2],q[3]],[n[0],n[2],n[3]],color)
    def empacar(s):
        b=bytearray();tabla={};total=0
        for parte in('rin','chapa','luna','moldura','faro'):
            if parte not in s.piezas:continue
            u,inv=np.unique(np.concatenate(s.piezas[parte]),return_inverse=True);inv=inv.reshape(-1);assert len(u)<65536
            tabla[parte]=[len(b),len(u),len(inv)];total+=len(inv)//3;b+=u.tobytes()+inv.astype('<u2').tobytes()
            while len(b)%4:b.append(0)
        return b,tabla,total
# ---- Dibujo en (a, y) ----------------------------------------------------------------------------------
pol=lambda *q:Polygon(q).buffer(0)
rect=lambda a,b,y0,y1,r=0:box(min(a,b)+r,y0+r,max(a,b)-r,y1-r).buffer(r,quad_segs=3) if r else box(min(a,b),y0,max(a,b),y1)
linea=lambda w,*q:LineString(q).buffer(w/2,cap_style=2,join_style=2)
def suave(q,n):
    q=np.array(q,float);t=np.arange(len(q));f=[PchipInterpolator(t,q[:,k]) for k in(0,1)];s=np.linspace(0,len(q)-1,n);return [(float(f[0](k)),float(f[1](k))) for k in s]
todo=box(A0,Y0,A1,Y1)
SALON0,SALON1=2.02,3.13
# De lejos no hay interior: el vidrio lleva su tono, más oscuro abajo (tablero y sillas) que arriba (cielo del otro lado).
def degradado(y0,y1,bajo,alto):return lambda y:np.round(np.array(bajo)+(np.array(alto)-np.array(bajo,float))*np.clip((y-y0)/(y1-y0),0,1)[:,None])
SALON=degradado(SALON0,SALON1,(82,92,106),(126,134,141));FRENTE=degradado(1.45,3.1,(76,90,106),(124,138,152))
LOMO=[(4.75,.34),(3.95,.86),(2.5,1.32),(.5,1.72),(-1.8,1.90),(-4.4,1.92),(-6.4,1.84),(A0,1.80)]
def capasLejos(derecha):
    """La silueta, los dos tonos y los vidrios. Lo demás va encima, en detallesLejos() y rueda()."""
    pie=1.06 if derecha else 1.46
    return [('chapa',UNO,todo,0),('chapa',DOS,pol(*LOMO,(A0,Y0)),0),('chapa',UNO,rect(AF,A1+1,Y0-1,.80),0),
     ('moldura',NEGRO,pol((-6.3,SALON0),(3.3,SALON0),(2.78,SALON1),(-6.3,SALON1)),0),
     ('moldura',NEGRO,pol((3.02,SALON1),(3.10,3.17),(A1,3.17),(A1,1.36),(4.99,1.40),(4.99,pie),(4.02,pie),(3.55,SALON0)),0),
     ('luna',FRENTE,pol((5.09,1.48),(A1,1.43),(A1,3.09),(5.09,3.09)),0),('moldura',NEGRO,rect(A0,atras(.98),2.08,3.10),0)]
def detallesLejos(m,derecha,lado):
    f,t=frente,atras;pie=1.06 if derecha else 1.46;q=lambda *a:m.pega(*a[:3],lado,*a[3:]);cola_=(A0+KT*.55,AT);esq=(AF,AF+KD*.2)
    # Las mismas franjas de capas(): cinta clara, ola de media tinta y línea sobre las ventanas.
    q('chapa',UNO,pol(*[(a,y-.075) for a,y in LOMO],*[(a,y-.125) for a,y in reversed(LOMO)]).intersection(todo).simplify(.012),.012,cola_)
    q('chapa',MEZCLA,pol((1.6,.34),(-.4,.72),(-2.6,.92),(-4.8,1.22),(-6.4,1.62),(A0,1.70),(A0,1.22),(-6.4,1.12),(-5.2,.74),(-3.2,.46),(-1.2,.34)),.012,cola_)
    q('chapa',DOS,rect(A0,4.35,3.20,3.29),.022,cola_)
    # Vidrio del salón con sus parales, puerta o ventanilla, y luneta.
    q('luna',SALON,pol((-6.24,SALON0+.05),(3.20,SALON0+.05),(2.74,SALON1-.05),(-6.24,SALON1-.05)))
    for a in(-4.72,-3.16,-1.6,-.04,1.52):q('moldura',NEGRO,rect(a-.03,a+.03,SALON0+.03,SALON1-.03),.02)
    q('luna',FRENTE,rect(4.09,4.93,pie+.07,3.02),.035);q('luna',SALON,pol((3.2,SALON1-.05),(3.68,SALON0+.06),(4.0,1.62),(4.0,SALON1-.05)))
    q('luna',SALON,rect(A0,t(.90),2.16,3.03))
    # Aviso de destino, faros con direccional, parrilla y toma de aire.
    q('moldura',NEGRO,rect(f(.63),A1,2.83,3.05));q('moldura',(236,160,44),rect(f(.33),A1,2.90,2.98),.02)
    q('moldura',(24,26,29),pol((f(.52),.93),(f(.98),1.05),(4.99,1.24),(4.93,1.13),(f(1.0),.83),(f(.56),.78)),.012,esq)
    q('moldura',(226,232,236),pol((f(.56),.91),(f(1.0),1.03),(f(1.03),.86),(f(.60),.80)),.02);q('moldura',(232,144,42),pol((f(1.03),1.04),(4.99,1.21),(4.96,1.12),(f(1.05),.88)),.02,esq)
    q('moldura',(44,46,49),rect(f(.42),A1,.96,1.10));q('moldura',(24,26,28),rect(f(.62),A1,.47,.60))
    # Stops y rejilla del motor.
    q('moldura',(178,22,28),pol((t(.98),1.02),(t(1.17),1.02),(t(1.13),2.5),(t(1.04),2.5)))
    for y0,y1,c in((1.33,1.50,(232,144,42)),(1.19,1.31,(238,240,242))):q('moldura',c,rect(t(1.0),t(1.15),y0,y1),.02)
    q('moldura',(44,46,49),rect(A0,t(.80),1.26,1.72),.03)
def capas(derecha,cerca):
    if not cerca:return capasLejos(derecha)
    k=26 if cerca else 9;c=[('chapa',UNO,todo,0)]
    # Onda del segundo color, del guardabarros delantero a la cola, con una ola de media tinta por dentro.
    lomo=suave(LOMO,k)
    onda=pol(*lomo,(A0,Y0));c.append(('chapa',DOS,onda,0))
    ola=suave([(1.6,.34),(-.4,.72),(-2.6,.92),(-4.8,1.22),(-6.4,1.62),(A0,1.70)],k);bajo=suave([(-1.2,.34),(-3.2,.46),(-5.2,.74),(-6.4,1.12),(A0,1.22)],k)
    c.append(('chapa',MEZCLA,pol(*ola,*reversed(bajo)).intersection(onda),0))
    # Cinta clara que separa los dos tonos, y la línea sobre las ventanas.
    c.append(('chapa',UNO,LineString([(a,y-.10) for a,y in lomo]).buffer(.022,cap_style=2).intersection(box(A0,Y0,A1,Y1)),0))
    c.append(('chapa',DOS,rect(A0,4.35,3.20,3.29),0))
    # Paso de rueda.
    for z in(-ZD,-ZT):
        arco=Point(z,R).buffer(.66,quad_segs=8 if cerca else 3).intersection(box(-9,Y0,9,2))
        c.append(('moldura',JUNTA if cerca else NEGRO,arco,0))
        if cerca:c.append((None,None,Point(z,R).buffer(.615,quad_segs=8).intersection(box(-9,Y0,9,2)),0))
    # Banda negra del salón, con la punta delantera inclinada, y sus paños de vidrio.
    c.append(('moldura' if cerca else 'luna',NEGRO if cerca else VIDRIO,pol((-6.3,SALON0+.1),(-6.2,SALON0),(3.27,SALON0),(3.31,SALON0+.06),(2.78,SALON1),(-6.2,SALON1),(-6.3,SALON1-.1)),0))
    if cerca:
        paños=[-6.24,-4.72,-3.16,-1.6,-.04,1.52,3.4];marco=pol((-6.24,SALON0+.05),(3.22,SALON0+.05),(2.74,SALON1-.05),(-6.24,SALON1-.05))
        for a,b in zip(paños,paños[1:]):c.append(('luna',VIDRIO,rect(a+.025,b-.025,SALON0,SALON1).intersection(marco),0))
    # Cabina: vidrio que baja hasta el pie de la puerta (o hasta la ventanilla del conductor) y parabrisas entero.
    pie=1.06 if derecha else 1.46;cab=pol((3.02,SALON1),(3.10,3.17),(A1,3.17),(A1,1.36),(frente(.95),1.38),(4.99,1.43),(4.99,pie),(4.02,pie),(3.55,SALON0+.02))
    c.append(('moldura',NEGRO,cab,0))
    if cerca:
        c.append(('luna',CLARO,pol((5.09,1.50),(frente(1.1),1.47),(A1,1.43),(A1,3.09),(5.09,3.09)),0))
        if derecha:
            c.append(('luna',VIDRIO,pol((3.2,SALON1-.05),(3.68,SALON0+.06),(4.0,1.62),(4.0,SALON1-.05)),0));c.append(('luna',CLARO,rect(4.09,4.95,pie+.07,3.02,.05),0))
        else:c.append(('luna',CLARO,pol((3.2,SALON1-.05),(3.66,SALON0+.06),(3.95,1.53),(4.95,1.53),(4.95,SALON1-.05)),0));c.append(('moldura',NEGRO,rect(4.28,4.31,1.53,SALON1-.05),0))
        if derecha:c.append(('moldura',NEGRO,rect(4.09,4.93,1.86,1.92),0))
    else:
        c.append(('luna',CLARO,pol((5.09,1.50),(frente(1.1),1.47),(A1,1.43),(A1,3.09),(5.09,3.09)),0));c.append(('luna',CLARO,rect(4.09,4.95,pie+.07,3.02) if derecha else pol((3.2,SALON1-.05),(3.66,SALON0+.06),(3.95,1.53),(4.95,1.53),(4.95,SALON1-.05)),0))
    # Luces: carcasa negra en la esquina, con dos ópticas y la direccional.
    f=frente;opt=[(f(.52),.93),(f(.98),1.05),(4.99,1.24),(4.80,1.36),(4.93,1.13),(f(1.0),.83),(f(.56),.78)]
    optica=pol(*opt).intersection(box(4.985,0,9,9));c.append(('moldura',(24,26,29),optica,0))
    if not cerca:c.append(('faro',(206,214,220),optica.buffer(-.03),0))
    if cerca:
        ob=optica.buffer(-.018)
        c.append(('faro',(236,241,244),ob.intersection(box(f(1.17),0,f(.60),9)),0));c.append(('faro',(232,144,42),ob.intersection(box(4,0,f(1.19),9)),2))
        c.append(('moldura',(24,26,29),ob.intersection(unary_union([rect(f(x)-.012,f(x)+.012,0,9) for x in(.80,1.0)])),0))
        for x in(.10,.85):c.append(('moldura',(18,19,20),linea(.022,(f(x),1.40),(f(x)-.16,1.62),(f(x)-.62,1.74)),0))
        c.append(('moldura',(24,26,28),rect(f(.62),A1+.1,.47,.60,.02),0));c.append(('faro',(226,232,236),Point(f(.86),.55).buffer(.055,quad_segs=3),0))
        c.append(('moldura',(34,36,39),rect(f(.42),A1+.1,.96,1.10,.02),0))
        for y in(1.01,1.05):c.append(('moldura',(120,124,127),rect(f(.41),A1,y,y+.012),0))
        c.append(('moldura',JUNTA,rect(4.0,A1,.68,.692).difference(rect(f(.42),A1,0,9)),0))
    # Bodegas de maletas, puerta y demás juntas.
    j=.013 if cerca else .04
    lados=[1.86,.62,-.62,-1.86] if cerca else [1.86,.0,-1.86]
    c.append(('moldura',JUNTA,linea(j,(2.60,1.46),(-2.60,1.46)),0))
    for a in [2.60,*lados,-2.60]:c.append(('moldura',JUNTA,linea(j,(a,.42 if abs(a)<2.5 else 1.10),(a,1.46)),0))
    if cerca:
        for a in(1.24,0,-1.24):c.append(('moldura',(30,32,34),rect(a-.09,a+.09,.62,.68,.012),0))
        c.append(('moldura',JUNTA,linea(j,(4.05,.40),(4.05,pie if derecha else 1.46)),0))
        if derecha:c.append(('moldura',JUNTA,linea(j,(4.05,.40),(4.97,.40),(4.97,pie)),0));c.append(('moldura',(30,32,34),rect(4.14,4.24,.94,.99,.01),0))
        else:c.append(('moldura',JUNTA,linea(j,(-3.99,1.02),(-4.36,1.02),(-4.36,1.40),(-3.99,1.40),(-3.99,1.02)),0))
        # Rejilla del motor, luces de costado y cinta reflectiva.
        c.append(('moldura',(38,40,43),rect(-5.95,-4.75,.98,1.52,.03),0))
        for y in np.arange(1.03,1.49,.085):c.append(('moldura',(86,89,92),rect(-5.90,-4.80,y,y+.032),0))
        for a in(4.3,2.2,.0,-2.2,-4.5,-6.1):c.append(('moldura',(232,144,42),rect(a-.06,a+.06,.74,.775),0))
        for i,a in enumerate(np.arange(-6.3,4.0,.30)):
            if min(abs(a+.15-z) for z in(-ZD,-ZT))>.85:c.append(('moldura',(196,34,38) if i%2 else (226,226,222),rect(a,a+.30,.375,.425),0))
    # Cola: luneta, tiras de luces, rejilla y defensa.
    t=atras;c.append(('moldura' if cerca else 'luna',NEGRO if cerca else VIDRIO,pol((A0,2.08),(t(.98),2.12),(t(.92),3.10),(A0,3.10)),0))
    if cerca:c.append(('luna',VIDRIO,pol((A0,2.14),(t(.92),2.18),(t(.86),3.04),(A0,3.04)),0))
    tira=pol((t(.98),1.02),(t(1.17),1.02),(t(1.13),2.5),(t(1.04),2.5));c.append(('moldura' if cerca else 'faro',(24,25,27) if cerca else (150,24,28),tira,0))
    if cerca:
        d=tira.buffer(-.016)
        for y0,y1,color,tipo in((1.52,2.6,(178,22,28),1),(1.33,1.50,(232,144,42),2),(1.19,1.31,(238,240,242),3),(1.0,1.17,(178,22,28),1)):c.append(('faro',color,d.intersection(rect(A0,0,y0,y1)),tipo))
        c.append(('moldura',(34,36,39),rect(A0-.1,t(.80),1.26,1.72,.03),0))
        for y in np.arange(1.32,1.70,.085):c.append(('moldura',(84,87,90),rect(A0,t(.76),y,y+.032),0))
        c.append(('moldura',JUNTA,rect(A0,-6.1,.78,.792),0));c.append(('moldura',JUNTA,linea(.012,(t(.90),.80),(t(.90),1.96),(A0,1.98)),0))
        c.append(('faro',(178,22,28),rect(A0,t(.30),3.17,3.20),1))
        for i,x in enumerate(np.arange(0,1.0,.2)):c.append(('moldura',(196,34,38) if i%2 else (226,226,222),rect(t(x+.2),t(x),.50,.55),0))
    return c
def rueda(m,x0,z,lado,trasera,cerca):
    e=1.225
    if not cerca:
        # Encima del costado, de adentro hacia afuera: arco negro, llanta y rin; por debajo, la banda que apoya.
        o=lambda x,r,k,n:(lado*x,R+r*math.sin(k*2*PI/n),z+r*math.cos(k*2*PI/n));hacia=(lado,0,0)
        m.cara('moldura',[(lado*1.297,max(q[1],.34),q[2]) for q in(o(0,.68,k+.5,8) for k in range(-1,5))],NEGRO,0,hacia)
        m.cara('moldura',[o(1.306,R,k+.5,8) for k in range(8)],GOMA,0,hacia);m.cara('moldura',[o(1.315,.30,k,6) for k in range(6)],(168,172,175),0,hacia)
        for k in(5,6):m.cara('moldura',[o(1.306,R,k+.5,8),o(1.306,R,k+1.5,8),o(.9,R,k+1.5,8),o(.9,R,k+.5,8)],GOMA,0,(0,math.sin((k+1)*PI/4),math.cos((k+1)*PI/4)))
        return
    lados=26
    def llanta(d):   # d: cara exterior
        m.giro('rin',0,z,lado,[(d-.28,.30),(d-.275,.44),(d-.24,.488),(d-.20,R),(d-.08,R),(d-.04,.488),(d-.008,.45),(d,.38),(d-.012,.305)],GOMA,lados)
        for r in(-.17,-.11):m.giro('rin',0,z,lado,[(d+r-.008,R+.0012),(d+r+.008,R+.0012)],(12,12,13),lados)
    llanta(e)
    if trasera:llanta(e-.31)
    # Rin de aluminio: aro, plato (saliente adelante, hundido atrás), diez agujeros, tuercas y cubo.
    plata,sombra,oscuro=(186,190,193),(128,132,136),(30,31,33);h=e-.02;f=e-.055 if not trasera else e-.17
    m.giro('rin',0,z,lado,[(h,.305),(h-.012,.278)],(208,211,213),lados);m.giro('rin',0,z,lado,[(h-.012,.278),(f-.02,.262)],sombra,lados)
    m.giro('rin',0,z,lado,[(f-.02,.262),(f,.15)],plata,lados);m.giro('rin',0,z,lado,[(f,.15),(f+.035,.12),(f+.05,.085),(f+.05,0)],(150,154,157),14)
    for i in range(10):
        t=2*PI*i/10;cy,cz=R+.213*math.sin(t),z+.213*math.cos(t);d=lado*(f-.007)
        q=[(d,cy+.029*math.sin(k*PI/3),cz+.029*math.cos(k*PI/3)) for k in range(6)];m.cara('rin',q,oscuro,0,(lado,0,0))
        t+=PI/10;cy,cz=R+.136*math.sin(t),z+.136*math.cos(t);m.caja('rin',(206,209,211),lado*(f+.018),cy-.011,cz,.03,.022,.022,'')
def interior(m):
    piso=1.34;gris,tela,paño=(58,60,64),(66,84,120),(214,216,214)
    m.cara('moldura',[(-1.2,piso,-3.9),(1.2,piso,-3.9),(1.2,piso,6.3),(-1.2,piso,6.3)],gris,0,(0,1,0));m.cara('moldura',[(-1.2,.98,-5.3),(1.2,.98,-5.3),(1.2,.98,-3.9),(-1.2,.98,-3.9)],(44,46,49),0,(0,1,0))
    m.cara('moldura',[(-.27,.98,-3.9),(.27,.98,-3.9),(.27,piso,-3.9),(-.27,piso,-3.9)],(70,72,76),0,(0,0,-1))
    for l in(-1,1):m.cara('moldura',[(l*.27,.98,-3.9),(l*1.2,.98,-3.9),(l*1.2,piso+.55,-3.9),(l*.27,piso+.55,-3.9)],(52,54,58),0,(0,0,-1))
    for i in range(11):
        z=-3.05+i*.84
        for l in(-1,1):
            x=l*.70;m.caja('moldura',tela,x,piso+.30,z,.92,.16,.44,'ba')
            for d in(-.235,.235):
                m.caja('moldura',tela,x+d,piso+.40,z+.24,.44,.72,.13,'b',.12);m.caja('moldura',paño,x+d,piso+.96,z+.335,.34,.18,.155,'b',.02)
    # Puesto del conductor. Las manos del piloto del juego quedan a 1,85 de alto y 4,95 adelante; sus ojos, en OJO.
    x=-.62;silla,vivo=(74,88,118),(150,160,176)
    m.caja('moldura',(46,48,52),x,.98,-4.40,.34,.24,.36,'b');m.caja('moldura',silla,x,1.22,-4.42,.50,.20,.50,'b');m.caja('moldura',silla,x,1.40,-4.17,.50,.66,.13,'b',.09);m.caja('moldura',vivo,x,2.07,-4.09,.28,.20,.10,'b',.02)
    # Tablero: repisa que sigue el parabrisas, frente inclinado, visera con relojes, pantalla y consola lateral.
    alto,bajo,frente_,caja_=(70,72,77),(48,50,54),(58,60,65),(30,31,34)
    X=[-1.14,-.75,-.3,.3,.75,1.14];fondo=[-(5.0+.80*(1-min(1,abs(v)/1.27)**3.6)**(1/3.6)) for v in X]
    for a,b,fa,fb in zip(X,X[1:],fondo,fondo[1:]):
        m.cara('moldura',[(a,1.72,-5.12),(b,1.72,-5.12),(b,1.50,fb),(a,1.50,fa)],alto,0,(0,1,0));m.cara('moldura',[(a,1.72,-5.12),(b,1.72,-5.12),(b,1.30,-5.24),(a,1.30,-5.24)],frente_,0,(0,0,1));m.cara('moldura',[(a,1.30,-5.24),(b,1.30,-5.24),(b,.98,-5.36),(a,.98,-5.36)],bajo,0,(0,0,1))
    m.cara('moldura',[(x-.36,1.71,-5.105),(x+.36,1.71,-5.105),(x+.32,1.90,-5.17),(x-.32,1.90,-5.17)],caja_,0,(0,.2,1))
    m.cara('moldura',[(x-.36,1.92,-5.10),(x+.36,1.92,-5.10),(x+.30,1.86,-5.42),(x-.30,1.86,-5.42)],alto,0,(0,1,0));m.cara('moldura',[(x-.36,1.92,-5.10),(x+.36,1.92,-5.10),(x+.36,1.89,-5.10),(x-.36,1.89,-5.10)],bajo,0,(0,0,1))
    for l in(-1,1):m.cara('moldura',[(x+l*.36,1.71,-5.11),(x+l*.36,1.92,-5.10),(x+l*.30,1.86,-5.42),(x+l*.30,1.66,-5.42)],alto,0,(l,0,0))
    en=lambda u,v,d:(x+u,1.805+v,-5.137-v*.34+d)
    for c,r in((-.17,.075),(.07,.075),(.235,.045)):
        for q,color,d in((r,(206,210,212),.004),(r*.86,(18,19,21),.007)):
            m.cara('moldura',[en(c+q*math.cos(k*PI/6),q*math.sin(k*PI/6),d) for k in range(12)],color,0,(0,.3,1))
        m.cara('moldura',[en(c-.006,-.004,.010),en(c+.008,.004,.010),en(c-r*.55,r*.45,.010)],(232,120,40),0,(0,.3,1))
    m.cara('moldura',[(.02,1.42,-5.195),(.34,1.42,-5.195),(.34,1.62,-5.139),(.02,1.62,-5.139)],(38,92,122),0,(0,.2,1))
    for k in range(6):m.caja('moldura',(196,198,200) if k%3 else (206,60,44),-.20+(k%3)*.065,1.46+(k//3)*.08,-5.17+(k//3)*.02,.04,.03,.02,'a')
    m.caja('moldura',frente_,-1.12,.98,-4.86,.14,.62,.52,'b');m.caja('moldura',(24,25,27),-.20,.98,-4.78,.05,.52,.05,'b',-.03);m.caja('moldura',(24,25,27),-.20,1.48,-4.82,.08,.07,.08,'b')
    # Timón: aro grueso, tres radios y columna que nace del tablero.
    aro=lambda r,k,h=0.:(x+r*math.cos(k*PI/8),1.845+r*math.sin(k*PI/8)*.66+h*.75,-4.955-r*math.sin(k*PI/8)*.75+h*.66)
    for k in range(16):
        m.cara('moldura',[aro(.205,k),aro(.24,k),aro(.24,k+1),aro(.205,k+1)],(28,29,31),0,(0,.75,.66))
        m.cara('moldura',[aro(.24,k),aro(.24,k,-.03),aro(.24,k+1,-.03),aro(.24,k+1)],(20,21,23),0,(math.cos((k+.5)*PI/8),.5*math.sin((k+.5)*PI/8),-math.sin((k+.5)*PI/8)*.8))
    for k in(0,8,12):m.cara('moldura',[aro(.05,k-3),aro(.21,k-.3),aro(.21,k+.3),aro(.05,k+3)],(40,42,45),0,(0,.75,.66))
    m.cara('moldura',[aro(.062,k*2,.006) for k in range(8)],(52,54,58),0,(0,.75,.66))
    m.tubo('moldura',(38,40,43),[(x,1.83,-4.97),(x,1.55,-5.19)],[.04,.05],6)
def armar(cerca):
    m=Nivel()
    if cerca:
        cA=[A0+KT*k for k in(.18,.36,.52,.62,.70,.78,.88)]+[AT,-3.3,0,3.3,AF]+[AF+KD*k for k in(.07,.14,.21,.28,.35,.43,.52,.64,.78,.90)]
        cY=[.42,.5,.65,.8,1.2,1.6,1.9,2.25,2.6,2.9,3.15,3.27,3.36,3.44,3.5,3.55,3.59,3.62]
    else:cA=[A0+KT*.55,AT,AF]+[AF+KD*k for k in(.2,.42)];cY=[3.30,3.52]
    for l in(1,-1):
        m.carcasa(capas(l==1,cerca),cA,cY,l)
        if not cerca:detallesLejos(m,l==1,l)
    m.tapa(cA,UNO)
    # Bajos y pasos de rueda.
    if cerca:
     for w,a,b in((1.2,-5.1,-3.98),(.58,-3.98,-2.62),(1.2,-2.62,2.62),(.58,2.62,3.98),(1.2,3.98,6.42)):m.cara('moldura',[(-w,.36,a),(w,.36,a),(w,.36,b),(-w,.36,b)],(13,13,14),0,(0,-1,0))
    for z,t in((ZD,False),(ZT,True)):
        for l in(-1,1):
            rueda(m,VIA,z,l,t,cerca)
            if cerca:
                for k in range(9):
                    a,b=[-.12+(PI+.24)*(k+i)/9 for i in(0,1)];q=lambda t,x:(l*x,R+.62*math.sin(t),z+.62*math.cos(t));n=(0,-math.sin((a+b)/2),-math.cos((a+b)/2))
                    m.cara('moldura',[q(a,1.24),q(b,1.24),q(b,.58),q(a,.58)],(17,17,18),0,n)
                m.cara('moldura',[(l*.58,.34,z-.62),(l*.58,.34,z+.62),(l*.58,1.12,z+.62),(l*.58,1.12,z-.62)],(12,12,13),0,(l,0,0))
                m.caja('moldura',(22,22,24),l*.95,.20,z+.70,.5,.36,.02,'')
    # Aire acondicionado y claraboya sobre el techo.
    if cerca:
        w0,w1,y0,y1=1.62,1.50,3.60,3.80;Z=(-.9,1.7)
        m.cara('chapa',[(-w1/2,y1,Z[0]+.3),(w1/2,y1,Z[0]+.3),(w1/2,y1,Z[1]-.12),(-w1/2,y1,Z[1]-.12)],UNO,0,(0,1,0))
        m.cara('chapa',[(-w0/2,y0,Z[0]),(w0/2,y0,Z[0]),(w1/2,y1,Z[0]+.3),(-w1/2,y1,Z[0]+.3)],UNO,0,(0,.7,-.7));m.cara('moldura',[(-w0/2,y0,Z[1]),(w0/2,y0,Z[1]),(w1/2,y1,Z[1]-.12),(-w1/2,y1,Z[1]-.12)],(40,42,45),0,(0,.3,1))
        for l in(-1,1):m.cara('chapa',[(l*w0/2,y0,Z[0]),(l*w0/2,y0,Z[1]),(l*w1/2,y1,Z[1]-.12),(l*w1/2,y1,Z[0]+.3)],UNO,0,(l,.3,0))
        m.caja('moldura',(48,50,53),0,3.65,.75,1.2,.155,1.4,'b');m.caja('chapa',UNO,0,3.655,-2.7,.7,.06,.7,'b');m.caja('chapa',UNO,0,3.655,3.6,.7,.06,.7,'b')
        for x in(-.95,-.32,.32,.95):
            m.caja('faro',(236,150,40),x,3.44 if abs(x)>.5 else 3.52,-5.02 if abs(x)>.5 else -5.03,.13,.05,.07,'b',0,0);m.caja('faro',(178,22,28),x,3.47 if abs(x)>.5 else 3.53,6.44,.13,.05,.07,'b',0,1)
    else:m.caja('chapa',UNO,0,3.60,.4,1.56,.19,2.4,'b')
    # Espejos en «orejas», del segundo color.
    if cerca:
        for l in(-1,1):
            m.tubo('chapa',DOS,[(l*1.02,3.20,-5.02),(l*1.22,3.17,-5.48),(l*1.33,3.06,-5.80),(l*1.37,2.86,-5.93)],[.075,.07,.062,.05],7)
            m.caja('moldura',(26,27,29),l*1.37,2.28,-5.93,.22,.58,.11,'');m.cara('luna',[(l*1.37-.09,2.31,-5.872),(l*1.37+.09,2.31,-5.872),(l*1.37+.09,2.83,-5.872),(l*1.37-.09,2.83,-5.872)],(99,119,134),3.5,(0,0,1))
            m.caja('chapa',DOS,l*1.37,2.30,-5.99,.20,.54,.02,'a')
    if not cerca:
        # Espejos: un brazo y una paleta, planos (el material lejano se ve por las dos caras).
        for l in(-1,1):
            m.cara('chapa',[(l*1.0,3.26,-5.02),(l*1.02,3.12,-5.02),(l*1.36,2.88,-5.95),(l*1.36,3.05,-5.95)],DOS,0,(l,.3,-.3))
            m.cara('chapa',[(l*1.26,2.28,-5.95),(l*1.48,2.28,-5.95),(l*1.48,2.90,-5.95),(l*1.26,2.90,-5.95)],DOS,0,(0,0,-1))
            m.cara('moldura',[(l*1.26,2.28,-5.93),(l*1.48,2.28,-5.93),(l*1.48,2.90,-5.93),(l*1.26,2.90,-5.93)],(26,27,29),0,(0,0,1))
    if cerca:interior(m)
    return m
def principal():
    for d in(salida,os.path.join(aqui,'lejos'),os.path.join(aqui,'meta')):os.makedirs(d,exist_ok=True)
    cerca,tc,nc=armar(True).empacar();m=armar(False)
    # De lejos las luces van con las molduras, como en convertir.py.
    if 'faro' in m.piezas:
        for r in m.piezas.pop('faro'):r['u']=r['v']=0;m.piezas['moldura'].append(r)
    lejos,tl,nl=m.empacar();zp=float(trompa(.72)+.012);zq=float(cola(.98)+.012)
    puerta=[-4.97,-4.05,1,.40]
    meta={'nombre':'Bus intermunicipal de 12,8 m','credito':None,'familia':1,'estilo':'van','escala':ESCALA,'ejes':[VIA,R,ZD,ZT],'anchoRueda':ANCHO_RUEDA,
     'placas':[[0,.72,round(-zp,4),.335,.165,round(PI,5)],[0,1.05,round(zq,4),.335,.165,0]],'conductor':[0,0,0],'tris':[nc,nl],
     'bus':{'intermunicipal':True,'puesto':[-.62,1.47,-4.36],'ojo':[-.62,2.37,-4.62],'rutero':[2.93,-5.5,1.25,.2],'ruteroLado':None,'costado':None,'costadoIzq':None,'puertas':[puerta]},
     'caja':[[-1.275,0,-5.98],[1.275,3.8,6.8]],'cerca':tc,'lejos':tl}
    open(os.path.join(salida,clave+'.bin'),'wb').write(cerca);open(os.path.join(aqui,'lejos',clave+'.bin'),'wb').write(lejos)
    open(os.path.join(aqui,'meta',clave+'.json'),'w').write(json.dumps(meta,separators=(',',':')))
    print('triángulos cerca/lejos',nc,nl,'| bytes',len(cerca),len(lejos))
    for n,t in(('cerca',tc),('lejos',tl)):print(' ',n,{k:[v[1],v[2]//3] for k,v in t.items()})
if __name__=='__main__':principal()
