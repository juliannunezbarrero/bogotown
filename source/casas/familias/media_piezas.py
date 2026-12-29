"""Carpintería, rejas y matas de los barrios de clase media con antejardín.
De paso mide el antejardín de cada casa (antejardines) y lo anota en su ficha: la receta lo necesita y el
juego no le pasa el sardinel. Corre aquí porque barrio.sh dibuja la lámina después de datos.py y antes de publicar.py."""
import json,math,os,sys
aqui=os.path.dirname(os.path.abspath(__file__));DATOS=os.path.join(aqui,'..','datos');sys.path.insert(0,os.path.join(aqui,'..'))
from celdas import abrir
ANDEN=2.62;FONDO=5.;G=16
SENDA={6:.97,7:1.3,8:2.55,9:1.6,10:3.6}
def antejardines(solo=()):
    """Sexto dato de la ficha: [lado, decímetros, ...] libres entre cada frente y el andén. Se mide con rayos
    cada metro contra sardineles, ejes viales, senderos, parques y vecinos; manda el más corto."""
    ciudad={}
    def leer(c):
        if c not in ciudad:
            ciudad[c]=abrir(c)
        return ciudad[c]
    tot=con=0
    for c in solo or sorted({c for l in json.load(open(aqui+'/media_celdas.json')).values() for c in l}):
        i,j=map(int,c.split('_'));R={};ruta=f'{DATOS}/{c}.json'
        def seg(a,b,resta,mitad,dueno):
            a=(a[0]/10,a[1]/10);b=(b[0]/10,b[1]/10);n=max(1,math.ceil(math.dist(a,b)/G*2));e=(a,b,resta,mitad,dueno)
            for k in {(math.floor((a[0]+(b[0]-a[0])*t/n)/G),math.floor((a[1]+(b[1]-a[1])*t/n)/G)) for t in range(n+1)}:R.setdefault(k,[]).append(e)
        for q in range(i-1,i+2):
            for w in range(j-1,j+2):
                d=leer(f'{q}_{w}')
                if not d:continue
                for m in d[4]:
                    for a,b in zip(m,m[1:]):seg(a,b,ANDEN,1,0)
                for v in d[0]:
                    for a,b in zip(v[3],v[3][1:]):seg(a,b,v[0]/100+ANDEN,1,0)
                for z in d[2]:
                    for a,b in zip(z[1],z[1][1:]):seg(a,b,SENDA.get(z[0],1.2),1,0)
                for e in d[1]:
                    for a,b in zip(e[3],e[3][1:]+e[3][:1]):seg(a,b,2.,2,e[0])
        F=json.load(open(ruta))
        for e in leer(c)[1]:
            f=F.get(str(e[0]))
            if not f:continue
            r=[(x/10,y/10) for x,y in e[3]];N=len(r);o=[]
            grande=abs(sum(r[k][0]*r[k-1][1]-r[k-1][0]*r[k][1] for k in range(N)))>840
            for k in range(N) if grande or not e[4] else e[4]:
                a=r[k];b=r[(k+1)%N];L=math.dist(a,b)
                if L<2.4:continue
                u=(b[0]-a[0])/L;v=(b[1]-a[1])/L;D=99.;n=max(2,math.ceil(L))
                for t in range(n+1):
                    s=.3+(L-.6)*t/n;x=a[0]+u*s;z=a[1]+v*s;vistos=set()
                    for h in range(-1,14):
                        for g in R.get((math.floor((x+v*h)/G),math.floor((z-u*h)/G)),()):
                            if id(g) in vistos or g[4]==e[0]:continue
                            vistos.add(id(g));ex=g[1][0]-g[0][0];ez=g[1][1]-g[0][1];det=-v*ez-u*ex
                            if abs(det)<1e-7:continue
                            w=g[0][0]-x;y=g[0][1]-z;l=(-w*ez+y*ex)/det;m=(v*y+u*w)/det
                            if -.6<l<14 and -.001<=m<=1.001:D=min(D,(l-g[2])/g[3])
                if D<90 and D>=.9:o+=[k,round(min(D,FONDO)*10)]
            tot+=1;con+=bool(o);F[str(e[0])]=f[:5]+[o]
        json.dump(F,open(ruta,'w'),separators=(',',':'))
    print('antejardines',con,'de',tot)
def piezas(l):
    antejardines();R=l.R;T=l.tono;BL=l.BL;NG=(34,35,37,255);BR=(70,58,48,255);BE=(176,164,134,255);GR=(118,122,124,255)
    def liso(c,paso=.4,h=1):# lámina o madera en tableros
        def f(q):
            q.r(0,0,q.w,q.h,c);y=0
            while h and y<q.h-.02:q.r(0,y,q.w,.014,T(c,.55));q.r(0,y+.014,q.w,.012,T(c,1.16));y+=paso
            l.marco(q,0,0,q.w,q.h,T(c,.8),.05);q.r(0,q.h-.03,q.w,.03,T(c,.4))
        return f
    def madera(c,n):
        def f(q):
            b=q.w/n
            for k in range(n):
                t=R.uniform(.86,1.1);q.r(k*b,0,b,q.h,T(c,t))
                for _ in range(5):x=k*b+R.random()*b;q.l([(x,0),(x+R.uniform(-.01,.01),q.h)],T(c,t*R.uniform(.8,.95)),.008)
                q.r(k*b,0,.012,q.h,T(c,.45))
            q.r(q.w/2-.01,0,.02,q.h,T(c,.3));l.marco(q,0,0,q.w,q.h,T(c,.7),.05);q.r(q.w/2-.16,q.h*.52,.1,.05,(150,140,110,255))
        return f
    def ranuras(q):# portón blanco con ranuras altas de vidrio
        q.r(0,0,q.w,q.h,BL);b=q.w/3
        for k in range(3):
            x=k*b+.07;w=b-.14
            for m in range(3):a=x+w*(m+.5)/3-.07;l.vidrio(q,a,.3,.14,.82);l.marco(q,a,.3,.14,.82,T(BL,.72),.012)
            l.marco(q,x,1.28,w,q.h-1.42,T(BL,.76),.014);q.r(k*b-.01,0,.02,q.h,T(BL,.4))
        l.marco(q,0,0,q.w,q.h,T(BL,.84),.05);q.r(b*2-.2,1.18,.12,.05,(90,90,86,255))
    def barrotes(c,n):# portón de lámina abajo y vidrio con barras horizontales arriba
        def f(q):
            q.r(0,0,q.w,q.h,c);b=q.w/n
            for k in range(n):
                x=k*b+.06;w=b-.12;l.vidrio(q,x,.1,w,1.25,(120,120,118))
                for m in range(1,5):q.r(x,.1+1.25*m/5-.022,w,.044,c)
                q.r(x+w/2-.015,.1,.03,1.25,c);l.marco(q,x,1.42,w,q.h-1.5,T(c,1.35),.014);q.r(k*b-.008,0,.016,q.h,T(c,.4))
            l.marco(q,0,0,q.w,q.h,T(c,1.25),.045)
        return f
    def entrada(c,luz,tab):# puerta de una hoja con vidrio lateral
        def f(q):
            q.r(0,0,q.w,q.h,T(c,.7));w=.92;l.vidrio(q,w+.05,.06,q.w-w-.11,q.h-.12,(200,196,184));l.marco(q,w+.02,0,q.w-w-.02,q.h,T(c,.85),.04);q.r(.04,.05,w-.06,q.h-.05,c)
            for x,y,a,b in tab:l.marco(q,.04+x*(w-.06),.05+y*(q.h-.1),a*(w-.06),b*(q.h-.1),T(c,.66),.018);q.r(.06+x*(w-.06),.07+y*(q.h-.1),a*(w-.06)-.04,.012,T(c,1.25))
            if luz:l.vidrio(q,.3,.35,.36,.7);l.marco(q,.3,.35,.36,.7,T(c,.6),.02)
            q.r(w-.16,q.h*.5,.045,.16,(186,170,120,255));q.r(0,q.h-.03,q.w,.03,T(c,.35))
        return f
    def ventanal(c,partes,cort,ab=0,persiana=None):
        def f(q):
            l.vidrio(q,0,0,q.w,q.h,None if persiana else cort,ab)
            if persiana:
                y=.05;a,b=persiana
                while y<q.h-.05:q.r(q.w*a,y,q.w*(b-a),.036,T((206,202,190,255),R.uniform(.62,.74)));q.r(q.w*a,y+.036,q.w*(b-a),.016,(66,64,60,255));y+=.052
            t=sum(partes);x=0
            for p in partes[:-1]:x+=q.w*p/t;q.r(x-.025,0,.05,q.h,c);q.r(x+.025,0,.012,q.h,(30,32,34,255))
            l.marco(q,0,0,q.w,q.h,c,.055);q.r(.05,.05,q.w-.1,.03,(24,26,28,255))
        return f
    def adorno(q,x,y,w,h,c=BL):
        n=max(1,round(w/.5))
        for i in range(n):
            a=x+w*(i+.5)/n;b=w/n
            for f in(.46,.3,.14):q.l([(a,y+h/2-h*f),(a+b*f,y+h/2),(a,y+h/2+h*f),(a-b*f,y+h/2),(a,y+h/2-h*f)],c,.016)
            q.l([(a-b/2,y),(a-b/2,y+h)],c,.022)
        for f in(.02,.98):q.l([(x,y+h*f),(x+w,y+h*f)],c,.022)
    def reja(c,paso,punta,g=.026,dos=False):# paño de reja, fondo transparente
        def f(q):
            n=round(q.w/paso)
            for k in range(n):
                x=(k+.5)*q.w/n;y=.0 if punta else .05;q.r(x-g/2,y+(.08 if punta else 0),g,q.h-y-.08*(punta>0),c);q.r(x+g/2,y+.08,.007,q.h-.1,T(c,.55))
                if punta:q.d.polygon([(a*q.k,b*q.k) for a,b in((x-.028,.1),(x,0),(x+.028,.1))],fill=c)
            for y in(.16,q.h*.5 if dos else q.h-.1,q.h-.1):q.r(0,y,q.w,.042,c);q.r(0,y+.042,q.w,.01,T(c,.55))
            q.r(0,.05,.045,q.h,c);q.r(q.w-.045,.05,.045,q.h,c)
        return f
    def porton(c,paso,n,zoc):
        def f(q):
            b=q.w/n;reja(c,paso,0)(q)
            for k in range(n):
                x=k*b;l.marco(q,x+.012,.05,b-.024,q.h-.07,c,.06)
                if zoc:l.lamina(q,x+.06,q.h-zoc,b-.12,zoc-.05,c,.12)
            q.r(q.w/2-.09,q.h*.52,.18,.11,T(c,.7))
        return f
    HO=[(70,92,42),(84,108,50),(58,78,38),(98,120,58),(48,66,34)]
    def fondo(q,c=(66,84,42)):q.i.paste((*c,88),(0,0,*q.i.size))# verde casi transparente: el borde no se aclara al alejarse
    def hojas(q,cx,cy,a,b,n,t=.05,flor=None):
        for _ in range(n):
            g=R.random()*6.283;e=R.random()**.6;x=cx+a*e*math.cos(g);y=cy+b*e*math.sin(g);s=t*R.uniform(.6,1.4);l0=.62+.5*(1-(y-cy+b)/(2*b))-.12*(x>cx)
            col=flor if flor and e>.35 and R.random()<.16 else R.choice(HO);q.d.ellipse([(x-s)*q.k,(y-s*.62)*q.k,(x+s)*q.k,(y+s*.62)*q.k],fill=T(col,l0*R.uniform(.82,1.18)))
    def mata(grupos,flor=None):
        def f(q):
            fondo(q)
            for x,y,a,b,n in grupos:hojas(q,x*q.w,y*q.h,a*q.w,b*q.h,n,.045,flor)
        return f
    def palma(q):# hoja larga: agave, lirio o palma de jardín
        fondo(q)
        for k in range(46):
            g=math.pi*(.06+.88*(k%23)/22+R.uniform(-.03,.03));L=q.h*R.uniform(.6,1.02);x=q.w/2;y=q.h;p=[]
            for t in range(7):e=t/6;p.append((x+math.cos(g)*L*e*.72,y-math.sin(g)*L*e+L*.26*e*e*abs(math.cos(g))))
            q.l(p,T(R.choice(HO),R.uniform(.7,1.25)),R.uniform(.025,.05))
    def arbol(copas,alto,flor=None):
        def f(q):
            fondo(q);M=(74,60,46,255);x=q.w/2;q.l([(x,q.h),(x-.03,q.h*.6),(x+.02,q.h*.4)],M,.1);q.l([(x-.02,q.h*.62),(x-.4,q.h*.36)],M,.05);q.l([(x,q.h*.56),(x+.42,q.h*.34)],M,.05)
            for a,b,c,d,n in copas:hojas(q,a*q.w,b*q.h,c*q.w,d*q.h,n,.06,flor)
        return f
    def balcon(q):
        c=NG;q.r(0,0,q.w,.05,c);q.r(0,q.h-.05,q.w,.05,c);n=round(q.w/.12)
        for k in range(n+1):q.r(k*(q.w-.02)/n,0,.02,q.h,c)
    MA=(104,70,46,255);MC=(134,94,60,255);cua=[(.08,.05,.36,.26),(.54,.05,.36,.26),(.08,.36,.36,.26),(.54,.36,.36,.26),(.08,.68,.84,.26)];CB=l.CB
    return [
     ('me_p0',1.3,2.15,entrada(MA,0,cua)),('me_p1',1.3,2.15,entrada(BL,1,[(.08,.56,.84,.36)])),('me_p2',1.3,2.15,entrada(MC,0,[(.1,.06,.2,.86),(.4,.06,.2,.86),(.7,.06,.2,.86)])),('me_p3',1.3,2.15,entrada((58,60,62,255),1,[(.08,.56,.84,.36)])),
     ('me_g0',2.7,2.2,ranuras),('me_g1',2.7,2.2,barrotes(NG,3)),('me_g2',2.7,2.2,madera(MA,18)),('me_g3',2.7,2.2,liso((186,186,180,255),.44)),('me_g4',2.7,2.2,madera(MC,24)),('me_g5',2.7,2.2,barrotes((92,84,72,255),3)),('me_g6',2.7,2.2,liso((92,96,98,255),.32)),
     ('me_u0',3.,1.5,ventanal(BL,(1,1.2,1),CB)),('me_u1',3.,1.5,ventanal(BR,(1,1,1),l.CR,.25)),('me_u2',3.,1.5,ventanal(BL,(1,1),None,0,(.03,.97))),('me_u3',3.,1.5,ventanal(NG,(.6,1.6,.6),(196,190,176))),('me_u4',3.,1.5,ventanal((150,152,152,255),(1,1,1,1),None,0,(.27,.97))),
     ('me_s0',1.2,1.4,ventanal(BL,(1,1),CB)),('me_s1',1.2,1.4,ventanal(BR,(1,1),l.CR)),('me_s2',.7,.7,ventanal(BL,(1,),(200,206,206))),
     ('me_v0',1.8,1.4,l.ventana((1,1),0,CB,adorno)),('me_v1',1.8,1.4,l.ventana((1,1,1),0,l.CR,lambda q,x,y,w,h,c:l.barras(q,x,y,w,h,NG,.13),BR)),
     ('bme_r0',2.6,1.6,reja(NG,.125,1)),('bme_r1',2.6,1.6,reja(BL,.13,0,.034)),('bme_r2',2.6,1.6,reja(BE,.15,0,.045,True)),
     ('bme_q0',2.7,2.1,porton(NG,.125,2,.55)),('bme_q1',2.7,2.1,porton(BL,.13,2,0)),('bme_q2',2.7,2.1,porton(BE,.15,2,0)),
     ('bme_m0',1.4,1.,mata([(.5,.62,.44,.36,900),(.3,.42,.22,.26,300),(.72,.4,.2,.24,260)])),('bme_m1',1.4,1.1,mata([(.5,.6,.45,.38,1000),(.66,.34,.24,.26,300)],(176,72,112))),('bme_m2',1.3,1.,palma),('bme_m3',.9,1.5,mata([(.5,.55,.36,.44,900),(.5,.3,.24,.28,300)])),
     ('bme_a0',2.6,3.1,arbol([(.5,.3,.44,.27,1500),(.28,.4,.22,.16,400),(.74,.36,.2,.17,400)],3.1)),('bme_a1',2.4,3.,arbol([(.5,.28,.36,.25,1000),(.3,.36,.26,.16,500),(.7,.36,.24,.16,450)],3.,(178,84,120))),
     ('bme_b0',2.6,.95,balcon)]

if __name__=='__main__':antejardines(sys.argv[1:])
