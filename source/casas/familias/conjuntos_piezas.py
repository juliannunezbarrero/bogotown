"""Carpintería de los conjuntos cerrados: ventanas de bloque, punto fijo con calado, portería, rejas de cerramiento."""
import math
from PIL import ImageDraw
AL=(188,190,188,255);BR=(74,64,56,255);MD=(104,70,46,255);CO=(168,164,154,255);NG=(34,36,38,255);VE=(44,86,68,255);VN=(232,232,226,255)
VEL=(222,222,214);CRE=(212,198,168);AZU=(140,154,172);OSC=(118,92,78);GRI=(170,172,170)
def piezas(l):
    R=l.R
    def sillar(q,c=CO,h=.07):# alféizar de concreto dibujado en la misma pieza
        q.r(0,q.h-h,q.w,h,c);q.r(0,q.h-h,q.w,.012,l.tono(c,1.15));q.r(0,q.h-.016,q.w,.016,l.tono(c,.55))
    def hojas(partes,c,cort,abierta=.2,alza=0,reja=None,baja=0):
        def f(q):
            h=q.h-.07;l.vidrio(q,0,0,q.w,h,cort,abierta);t=sum(partes);x=0
            for p in partes:q.r(max(0,x-.022),0,.044,h,c);x+=q.w*p/t
            if alza:q.r(0,h*alza-.018,q.w,.036,c)
            if baja:q.r(0,h*(1-baja)-.02,q.w,.04,c)
            if reja:reja(q,.02,.02,q.w-.04,h-.04,VN)
            l.marco(q,0,0,q.w,h,c,.05);q.r(0,0,q.w,.02,(26,26,26,255));sillar(q)
        return f
    def persiana(partes,c):# vidrio con persiana horizontal a media altura
        def f(q):
            h=q.h-.07;l.vidrio(q,0,0,q.w,h,None);n=round(h*.72/.05)
            for i in range(n):q.r(.03,.03+i*.05,q.w-.06,.036,l.tono((206,204,194),.72+.2*(i%2)*.4))
            t=sum(partes);x=0
            for p in partes:q.r(max(0,x-.022),0,.044,h,c);x+=q.w*p/t
            l.marco(q,0,0,q.w,h,c,.05);q.r(0,0,q.w,.02,(26,26,26,255));sillar(q)
        return f
    def bano(q):
        h=q.h-.06;q.r(0,0,q.w,h,(120,134,138,255))
        for i in range(6):q.r(0,h*i/6,q.w,h/12,(150,164,166,255))
        l.marco(q,0,0,q.w,h,AL,.045);q.r(q.w/2-.015,0,.03,h,AL);sillar(q,CO,.06)
    def calado(q):# bloque calado de concreto: así ventila la escalera
        q.r(0,0,q.w,q.h,(38,36,34,255));n=5;m=round(q.h/(q.w/n));a=q.w/n;b=q.h/m
        for i in range(n):
            for j in range(m):
                c=l.tono((184,178,166),R.uniform(.86,1.05));x=i*a;y=j*b
                l.marco(q,x+.004,y+.004,a-.008,b-.008,c,.034);q.l([(x+.02,y+.02),(x+a-.02,y+b-.02)],c,.034)
        l.marco(q,0,0,q.w,q.h,CO,.05)
    def punto(q):# ventanería corrida del punto fijo, con antepecho y barandas a la vista
        l.vidrio(q,0,0,q.w,q.h,None);q.d.line([(0,q.h*.86*q.k),(q.w*q.k,q.h*.34*q.k)],fill=(150,146,136,255),width=round(.13*q.k))
        for f in(0,.5):q.r(q.w*f-.02,0,.045,q.h,AL)
        for f in(.3,.62):q.r(0,q.h*f,q.w,.04,AL)
        q.r(0,q.h-.32,q.w,.32,CO);q.r(0,q.h-.32,q.w,.02,l.tono(CO,1.15));l.marco(q,0,0,q.w,q.h,AL,.05)
    def porteria(c):# entrada al bloque: puerta de lámina y vidrio con luz fija al lado
        def f(q):
            q.r(0,0,q.w,q.h,l.tono(c,.7));l.vidrio(q,.06,.06,q.w-.12,q.h-.12)
            q.r(0,.42,q.w,.05,c);q.r(q.w*.62,.0,.06,q.h,c);q.r(.06,q.h-.62,q.w*.62-.06,.6,c);l.barras(q,.08,.48,q.w*.62-.1,q.h-1.12,c,.12,.018)
            q.r(q.w*.62+.06,q.h-.5,q.w*.38-.1,.48,l.tono(c,.9));l.marco(q,0,0,q.w,q.h,c,.06);q.r(q.w*.54,q.h*.52,.05,.16,(210,206,190,255));q.r(0,q.h-.03,q.w,.03,(40,38,36,255))
        return f
    def arabesco(q,x,y,w,h,c=VN):# los dos vanos altos con hierro curvo de las puertas blancas
        for f in(.26,.74):
            X=x+w*f;a=w*.17
            for t in(.12,.32,.52,.72,.9):q.o(X,y+h*t,a,h*.11,c,.024)
            q.l([(X,y),(X,y+h)],c,.016)
        q.r(x+w/2-.05,y,.1,h,c)
    def paneles(c,filas,veta=0):# portón seccional o de madera en tableros
        def f(q):
            q.r(0,0,q.w,q.h,c);b=q.h/filas
            for j in range(filas):
                q.r(0,j*b,q.w,.014,l.tono(c,.58));q.r(0,j*b+.014,q.w,.01,l.tono(c,1.1))
                for i in range(4):
                    x=.08+i*(q.w-.08)/4;w=(q.w-.08)/4-.08
                    if veta:
                        for t in range(6):q.r(x+w*t/6,j*b+.06,w/6-.008,b-.1,l.tono(c,R.uniform(.8,1.08)))
                    else:l.marco(q,x,j*b+.09,w,b-.18,l.tono(c,.84),.014)
            l.marco(q,0,0,q.w,q.h,l.tono(c,.8),.05);q.r(0,q.h-.03,q.w,.03,l.tono(c,.4))
        return f
    def negro(q):# portón de hierro forjado, se ve el garaje oscuro detrás
        q.r(0,0,q.w,q.h,(22,23,25,255));q.r(0,q.h*.62,q.w,q.h*.38,(46,46,48,255));c=(70,72,76,255);b=q.w/2
        for i in(0,1):
            l.barras(q,i*b+.03,.05,b-.06,q.h-.1,c,.12,.018);q.r(i*b+.03,q.h*.6,b-.06,.05,c);q.r(i*b+.03,q.h*.62,b-.06,q.h*.36,(40,41,44,255));l.marco(q,i*b+.02,.03,b-.04,q.h-.05,c,.045)
            for k in range(4):q.o(i*b+b*(k+.5)/4,q.h*.32,.12,.2,c,.022)
        l.marco(q,0,0,q.w,q.h,NG,.05)
    def vano(q):# paño café de piso a techo: ventana ancha y antepecho de piedra
        h=q.h;q.r(0,0,q.w,h,(92,54,44,255));l.vidrio(q,.12,.1,q.w-.24,1.36,VEL,.25)
        for f in(.36,.68):q.r(q.w*f-.02,.1,.04,1.36,(92,54,44,255))
        y=1.56
        while y<h-.1:
            a=.12;b=R.uniform(.07,.11)
            while a<q.w-.13:
                w=min(R.uniform(.16,.42),q.w-.12-a);q.r(a,y,w-.012,min(b,h-.08-y)-.01,l.tono((168,142,118),R.uniform(.72,1.12)));a+=w
            y+=b
        l.marco(q,.12,.1,q.w-.24,1.36,(120,78,64,255),.03)
    def aguda(q):# vidrio del hastial, cortado por la pendiente
        w,h=q.w,q.h;p=[(0,h),(0,h*.42),(w/2,0),(w,h*.42),(w,h)];k=q.k;m=q.i;q.d.polygon([(a*k,b*k) for a,b in p],fill=(56,68,78,255))
        q.d.polygon([(w*.5*k,.12*k),(w*.78*k,h*.36*k),(w*.5*k,h*.8*k)],fill=(112,130,142,255));q.l(p+[p[0]],AL,.06);q.l([(w/2,0),(w/2,h)],AL,.04);q.l([(0,h*.5),(w,h*.5)],AL,.035)
    def reja(c,punta=1):# cerramiento de tubo vertical con la punta doblada
        def f(q):
            n=round(q.w/.14);t=.16 if punta else .04
            for i in range(n):
                x=(i+.5)*q.w/n;q.r(x-.014,t,.028,q.h-t,c)
                if punta:q.l([(x,t+.03),(x+.05,.03)],c,.03)
            for y in(t+.12,q.h-.16):q.r(0,y,q.w,.045,c)
            q.r(0,.06,.07,q.h-.06,l.tono(c,.9));q.r(q.w-.02,.06,.02,q.h-.06,l.tono(c,.9))
        return f
    def malla(q):
        c=(176,178,176,255);n=round(q.w/.11)
        for i in range(-round(q.h/.11),n):
            q.l([(i*.11,q.h),(i*.11+q.h,0)],c,.012);q.l([(i*.11,0),(i*.11+q.h,q.h)],c,.012)
        for x in(0,q.w-.05):q.r(x,0,.05,q.h,(190,192,190,255))
        q.r(0,0,q.w,.05,(190,192,190,255));q.r(0,q.h-.05,q.w,.05,(190,192,190,255))
    def baranda(q):
        c=(214,214,206,255);q.r(0,0,q.w,.05,c);q.r(0,q.h-.06,q.w,.06,c)
        for i in range(round(q.w/.12)+1):q.r(i*(q.w-.022)/round(q.w/.12),0,.022,q.h,c)
    def lejos(q):# cuatro crujías de ventanas para la vista lejana: entre ellas se ve el muro
        for i,(a,w) in enumerate(((.5,2.1),(3.5,1.6),(6.6,2.1),(9.7,1.6))):
            q.r(a,.04,w,q.h-.1,(74,84,92,255));q.r(a+.06,.08,w*.36,q.h-.2,(168,168,160,255));l.marco(q,a,.04,w,q.h-.1,AL,.06);q.r(a+w/2-.03,.04,.06,q.h-.1,AL)
    def rejilla(q,x,y,w,h):
        q.r(x,y,w,h,(112,112,106,255))
        for k in range(5):q.r(x+.03,y+.04+k*(h-.06)/5,w-.06,.02,(54,54,52,255))
    def gas(q):
        q.r(0,0,q.w,q.h,(196,192,182,255))
        for i in range(3):
            for j in range(2):rejilla(q,.05+i*q.w/3,.05+j*q.h/2,q.w/3-.09,q.h/2-.09)
        l.marco(q,0,0,q.w,q.h,(140,140,134,255),.03)
    def numero(t):
        def f(q):q.r(0,0,q.w,q.h,(236,234,224,255));l.marco(q,0,0,q.w,q.h,(60,74,68,255),.03);q.t(q.w/2,q.h/2,t,.34,(40,58,50,255),'Arial Bold.ttf',q.w-.14)
        return f
    def madera(q):
        q.r(0,0,q.w,q.h,MD);n=6
        for i in range(n):q.r(.07+i*(q.w-.14)/n,.07,(q.w-.14)/n-.012,q.h-.1,l.tono(MD,R.uniform(.86,1.2)))
        l.marco(q,0,0,q.w,q.h,l.tono(MD,.62),.06);q.r(q.w-.17,q.h*.45,.045,.3,(190,180,150,255))
    def lateral(c):
        def f(q):
            q.r(0,0,q.w,q.h,c)
            for i in range(9):q.r(.08,.12+i*(q.h-.2)/9,q.w-.16,.014,l.tono(c,.66))
            l.marco(q,0,0,q.w,q.h,l.tono(c,.72),.05);q.r(q.w-.16,q.h*.5,.05,.12,(200,196,180,255));q.r(q.w*.3,.22,q.w*.4,.42,(60,72,80,255))
        return f
    return [
     ('co_v0',1.6,1.32,hojas((1,1),AL,VEL,.3)),('co_v1',2.3,1.42,hojas((1,1.5,1),AL,CRE,.35)),('co_v2',.62,.66,bano),('co_v3',1.15,1.72,hojas((1,1),AL,VEL,.2,0,None,.3)),
     ('co_v4',1.95,1.42,hojas((1,1,1),BR,VEL,.0,.24)),('co_v5',1.6,1.32,hojas((1,1),VN,CRE,.0,0,l.barras)),('co_v6',1.6,1.32,persiana((1,1),AL)),('co_v7',2.3,1.42,hojas((1,1.5,1),AL,AZU,.0)),
     ('co_v8',2.2,1.5,hojas((1,1,1),MD,VEL,.4,.0)),('co_v9',1.6,1.32,hojas((1,1),AL,OSC,.5)),('co_va',2.0,1.4,hojas((1,1),NG,GRI,.3,0,l.rombos)),
     ('co_e0',1.25,2.3,calado),('co_e1',1.25,2.42,punto),('co_p0',1.6,2.35,porteria(AL)),('co_p3',1.6,2.35,porteria(VE)),
     ('co_p1',.95,2.15,l.puerta(arabesco,VN,.9)),('co_p2',.98,2.15,madera),('co_p4',.95,2.15,lateral((52,92,74,255))),('co_p5',.95,2.15,lateral((226,224,214,255))),
     ('co_g0',2.6,2.2,paneles((224,222,212,255),4)),('co_g1',2.7,2.2,negro),('co_g2',2.6,2.2,paneles((128,86,56,255),3,1)),('co_c0',1.95,2.36,vano),('co_m0',1.25,.86,gas),
     ('co_n0',1.15,.52,numero('BL 1')),('co_n1',1.15,.52,numero('BL 2')),('co_n2',1.15,.52,numero('INT 3')),('co_n3',1.15,.52,numero('INT 4')),
     ('bco_t0',1.5,1.15,aguda),('bco_r0',2.5,1.75,reja(VE)),('bco_r1',2.5,1.75,reja((40,42,46,255))),('bco_r2',2.5,1.55,malla),('bco_b0',2.3,.92,baranda),('bco_l0',11.8,1.32,lejos)]
