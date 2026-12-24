"""Carpintería de los barrios de ladera: lámina soldada en el taller de la esquina, vidrio azul, rejas de
telaraña y de óvalos, persianas oscuras de las casas nuevas y madera vieja de La Perseverancia."""
import math
def piezas(l):
    R=l.R;tono=l.tono;BL=l.BL
    CA=(62,62,64,255);PA=(108,84,58,255);TU=(96,158,140,255);RO=(116,60,52,255);VE=(70,96,74,255);AZ=(66,96,140,255);AL=(186,188,186,255);OC=(150,126,74,255);MD=(98,68,46,255)
    AZUL=(36,48,84)
    def azul(q,x,y,w,h):# vidrio azul de película: casi marino, con un brillo
        l.vidrio(q,x,y,w,h,None)
        for j in range(6):q.r(x,y+h*j/6,w,h/6+.005,tono(AZUL,.62+.09*j))
        q.d.polygon([(a*q.k,b*q.k) for a,b in((x+w*.55,y),(x+w*.8,y),(x+w*.45,y+h),(x+w*.2,y+h))],fill=tono(AZUL,1.06))
    def telar(q,x,y,w,h,c=BL):# telaraña de varilla: estrellas que se tocan
        n=max(1,round(w/.62));m=max(1,round(h/.62));a=w/n;b=h/m
        for i in range(n):
            for j in range(m):
                X=x+a*(i+.5);Y=y+b*(j+.5)
                for k in range(8):
                    t=math.pi*k/4;f=1/max(abs(math.cos(t)),abs(math.sin(t)));q.l([(X,Y),(X+a/2*f*math.cos(t),Y+b/2*f*math.sin(t))],c,.017)
                q.l([(X+a*.3*math.cos(math.pi*k/4)*(1 if k%2 else .62),Y+b*.3*math.sin(math.pi*k/4)*(1 if k%2 else .62)) for k in range(9)],c,.017)
    def ovalos(q,x,y,w,h,c=BL):
        l.barras(q,x,y,w,h,c,max(.16,w/round(max(1,w/.26))/2),.016);n=max(1,round(w/.46))
        for i in range(n):
            X=x+w*(i+.5)/n;q.o(X,y+h/2,min(.15,w/n*.4),h*.4,c,.026);q.o(X,y+h*.32,.05,.07,c,.018);q.o(X,y+h*.68,.05,.07,c,.018)
        q.l([(x,y+h/2),(x+w,y+h/2)],c,.02)
    def rombito(q,x,y,w,h,c=BL):# malla de rombos
        p=.2;n=int((w+h)/p)+2
        for i in range(n):
            for s in(1,-1):
                X0=x+(i*p if s>0 else w-i*p);X1=X0-s*h;Y0=y;Y1=y+h;t0=0.;t1=1.;dx=X1-X0
                # Recortar la varilla al vano.
                for lim,sg in((x,1),(x+w,-1)):
                    v0=(X0-lim)*sg;dv=dx*sg
                    if dv==0:
                        if v0<0:t0=2
                    elif dv>0:t0=max(t0,-v0/dv)
                    else:t1=min(t1,-v0/dv)
                if t0<t1:q.l([(X0+dx*t0,Y0+(Y1-Y0)*t0),(X0+dx*t1,Y0+(Y1-Y0)*t1)],c,.015)
    def hoja(q,x,w,c,ad,zoc,vid,h0=.08):
        H=q.h-zoc-h0;(azul if vid=='azul' else (lambda *a:l.vidrio(*a,vid)))(q,x,h0,w,H)
        ad(q,x,h0,w,H,c);l.marco(q,x,h0,w,H,c,.035);q.r(x,h0+H,w,zoc,c)
        # Tablero repujado de abajo.
        q.r(x+.05,h0+H+.08,w-.1,zoc-.16,tono(c,.86));q.r(x+.07,h0+H+.1,w-.14,zoc-.2,tono(c,1.04));l.barras(q,x+.07,h0+H+.1,w-.14,zoc-.2,tono(c,.8),.1,.01)
    def puerta(c,ad,zoc,vid=(200,190,168)):
        def f(q):
            q.r(0,0,q.w,q.h,c);hoja(q,.07,q.w-.14,c,ad,zoc,vid);l.marco(q,0,0,q.w,q.h,tono(c,.8),.045);q.r(q.w-.15,q.h*.55,.05,.13,(150,146,130,255));mugre(q,c)
        return f
    def garaje(n,c,ad,zoc,vid=None):
        def f(q):
            q.r(0,0,q.w,q.h,tono(c,.9));b=q.w/n
            for i in range(n):hoja(q,i*b+.04,b-.08,c,ad,zoc,vid);q.r(i*b-.01,0,.02,q.h,tono(c,.4))
            l.marco(q,0,0,q.w,q.h,tono(c,.8),.05);mugre(q,c)
        return f
    def mugre(q,c):# barro salpicado y óxido abajo
        for _ in range(int(60*q.w)):
            x=R.random()*q.w;h=R.uniform(.02,.16);q.r(x,q.h-h,R.uniform(.01,.03),h,tono((112,92,70),R.uniform(.7,1)) if R.random()<.5 else tono(c,.62))
        q.r(0,q.h-.03,q.w,.03,tono(c,.4))
    def persiana(n,c):# tabletas horizontales oscuras y vidrio esmerilado
        def f(q):
            q.r(0,0,q.w,q.h,c);b=q.w/n
            for i in range(n):
                x=i*b+.05;w=b-.1;y=.1
                while y<q.h*.46:q.r(x,y,w,.085,tono((150,156,158),R.uniform(.62,.8)));q.r(x,y+.085,w,.05,tono(c,1.25));q.r(x,y+.135,w,.02,tono(c,.5));y+=.155
                q.r(x,q.h*.5,w,q.h*.46,tono(c,1.12));l.marco(q,x,q.h*.5,w,q.h*.46,tono(c,.7),.02);q.r(i*b-.008,0,.016,q.h,tono(c,.4))
            l.marco(q,0,0,q.w,q.h,tono(c,.75),.05);mugre(q,c)
        return f
    def tablas(c,n):
        def f(q):
            q.r(0,0,q.w,q.h,tono(c,.6));b=q.w/n
            for i in range(n):
                t=R.uniform(.8,1.12);q.r(i*b+.006,0,b-.012,q.h,tono(c,t))
                for _ in range(5):a=i*b+R.uniform(.02,b-.02);q.l([(a,0),(a+R.uniform(-.01,.01),q.h)],tono(c,t*.86),.006)
            for y in(.22,q.h-.4):q.r(.03,y,q.w-.06,.1,tono(c,.82))
        return f
    def ventana(partes,c,vid,reja=None,alza=0,persi=0):
        def f(q):
            (azul(q,0,0,q.w,q.h) if vid=='azul' else l.vidrio(q,0,0,q.w,q.h,vid,R.choice((0,0,.3))));t=sum(partes);x=0
            if persi:
                for k in range(3):y=q.h*(1-persi)+q.h*persi*k/3;q.r(0,y,q.w,q.h*persi/3-.02,tono((120,130,140),.8+.1*k));q.r(0,y,q.w,.025,c)
            for p in partes:q.r(max(0,x-.02),0,.04,q.h,c);x+=q.w*p/t
            if alza:q.r(0,q.h*alza-.018,q.w,.036,c)
            if reja:reja(q,.03,.03,q.w-.06,q.h-.06,BL if vid=='azul' else c)
            l.marco(q,0,0,q.w,q.h,c,.05);q.r(0,0,q.w,.02,(24,24,24,255))
        return f
    def rev(c,f):return lambda q,x,y,w,h,_:f(q,x,y,w,h,c)
    def vano(q):# hueco sin ventana todavía: guadua y plástico
        for j in range(10):q.r(0,q.h*j/10,q.w,q.h/10+.01,tono((40,38,36),.7+.07*j))
        q.r(.12,.1,q.w*.52,q.h-.1,(92,98,92,255));q.r(.12,.1,q.w*.52,.02,(150,156,146,255))
        for x in(.2,.55,.82):q.r(q.w*x,0,.06,q.h,tono((138,112,74),R.uniform(.7,1)))
        q.r(0,q.h*.4,q.w,.05,(120,98,66,255))
    def calado(q):# tres bloques puestos de canto para ventilar
        q.r(0,0,q.w,q.h,(150,90,62,255))
        for i in range(2):
            for j in range(3):q.r(.03+i*q.w/2,.03+j*q.h/3,q.w/2-.05,q.h/3-.05,(34,26,24,255));q.r(.03+i*q.w/2+q.w/4-.035,.03+j*q.h/3,.02,q.h/3-.05,(140,84,58,255))
    def enrollable(q):l.cortina((132,108,84))(q);[q.l([(x,y),(x,min(q.h,y+R.uniform(.1,.7)))],tono((118,84,62),R.uniform(.86,1.05)),R.uniform(.006,.02)) for x,y in((R.random()*q.w,R.random()*q.h) for _ in range(46))]
    def contadores(q):
        q.r(0,0,q.w,q.h,(48,50,52,255))
        for i in range(2):
            for j in range(2):x=.04+i*q.w/2;y=.05+j*q.h/2;w=q.w/2-.07;h=q.h/2-.08;q.r(x,y,w,h,(70,72,74,255));q.r(x+.04,y+.05,w-.08,h*.42,(150,158,160,255));l.marco(q,x,y,w,h,(30,32,34,255),.015)
    def llanta(q):
        q.r(0,0,q.w,q.h,(34,34,36,255));X=q.w/2
        for a,c in((.31,(44,44,47)),(.25,(26,26,28)),(.2,(58,58,60)),(.17,(104,88,74))):q.d.ellipse([(X-a)*q.k,(X-a)*q.k,(X+a)*q.k,(X+a)*q.k],fill=c+(255,))
    def ropa(q):
        q.l([(0,.06),(q.w/2,.1),(q.w,.06)],(210,206,196,255),.014);x=.08
        while x<q.w-.4:
            w=R.uniform(.24,.62);h=R.uniform(.4,.86);c=R.choice([(196,78,66),(82,110,158),(222,218,206),(226,190,90),(104,142,112),(64,66,84),(200,140,160),(150,176,190)])
            if x+w>q.w-.04:break
            if w<.42:q.r(x,.09,w,h*.7,tono(c,.96));q.r(x-.06,.11,w+.12,.2,tono(c,.88))
            else:q.r(x,.09,w,h,tono(c,.96));q.r(x+w*.3,.09,.03,h,tono(c,.82));q.r(x+w*.7,.09,.02,h,tono(c,.86))
            x+=w+R.uniform(.07,.2)
    def antena(q):
        g=(150,152,154,255);X=q.w*.5;q.l([(X,q.h),(X,.1)],g,.03)
        for k in range(6):y=.14+k*.09;q.l([(X-.42+k*.05,y+.05),(X+.42-k*.05,y-.03)],g,.018)
        q.d.ellipse([(X+.05)*q.k,q.h*.56*q.k,(X+.55)*q.k,(q.h*.56+.5)*q.k],fill=(176,180,184,255));q.d.ellipse([(X+.12)*q.k,(q.h*.56+.05)*q.k,(X+.52)*q.k,(q.h*.56+.43)*q.k],fill=(204,207,210,255));q.l([(X+.3,q.h*.56+.25),(X+.02,q.h*.56+.34)],g,.02)
    def franja(c):# rombos pintados sobre el filo del volado
        def f(q):
            n=round(q.w/.5)
            for i in range(n):
                X=q.w*(i+.5)/n;Y=q.h/2
                for a,k in((.22,c),(.12,None)):
                    p=[((X+dx*a)*q.k,(Y+dy*a*q.h/.5)*q.k) for dx,dy in((-1,0),(0,-1),(1,0),(0,1))];q.d.polygon(p,fill=k or (0,0,0,0))
        return f
    def mata(q):# matas en tarros de pintura
        for i in range(4):
            x=.12+i*q.w/4+R.uniform(-.03,.03);c=R.choice([(196,92,60),(70,110,150),(214,206,190),(120,120,116)]);q.r(x,q.h-.24,.24,.24,tono(c,.9));q.r(x,q.h-.24,.24,.03,tono(c,.6))
            for _ in range(44):
                a=R.uniform(-1.3,1.3);g=R.uniform(.1,.36);X=x+.12;q.l([(X,q.h-.23),(X+g*math.sin(a),q.h-.23-g*math.cos(a)*1.2)],tono(R.choice([(74,112,58),(96,132,66),(60,92,52)]),R.uniform(.7,1.1)),.022)
            if i%2:
                for _ in range(6):q.r(x+R.uniform(0,.24),q.h-R.uniform(.35,.6),.035,.035,(204,70,84,255))
    def yerba(q):
        for _ in range(int(90*q.w)):
            x=R.random()*q.w;g=R.uniform(.05,q.h*.95)*R.random()**.5;q.l([(x,q.h),(x+R.uniform(-.08,.08),q.h-g)],tono(R.choice([(92,110,58),(120,124,70),(74,96,50)]),R.uniform(.7,1.1)),.012)
    def pasamanos(q):
        c=(96,100,102,255);q.r(0,0,q.w,.05,c);q.r(0,q.h*.5,q.w,.03,c)
        for i in range(3):q.r(i*(q.w-.04)/2,0,.04,q.h,c)
    def postigo(q):# ventana de madera con barrotes, de casa obrera
        q.r(0,0,q.w,q.h,MD);l.vidrio(q,.08,.08,q.w-.16,q.h-.16,(190,180,160));q.r(q.w/2-.025,0,.05,q.h,MD);q.r(0,q.h*.3,q.w,.04,MD);l.barras(q,.04,.04,q.w-.08,q.h-.08,(44,44,46,255),.13,.022);l.marco(q,0,0,q.w,q.h,tono(MD,1.2),.07)
    def porton(c):# dos hojas de madera entablerada
        def f(q):
            q.r(0,0,q.w,q.h,c);b=q.w/2
            for i in(0,1):
                for y,h in((.12,.5),(.68,.7),(1.46,.62)):q.r(i*b+.08,y,b-.14,h,tono(c,.74));q.r(i*b+.1,y+.02,b-.18,h-.04,tono(c,1.1));q.r(i*b+.14,y+.07,b-.26,h-.14,tono(c,.94))
            q.r(b-.01,0,.02,q.h,tono(c,.4));l.marco(q,0,0,q.w,q.h,tono(c,.7),.05);q.o(b-.09,1.25,.03,.04,(170,150,90,255),.016);mugre(q,c)
        return f
    cr=(206,192,160);cb=(222,220,212)
    return [
     ('la_p0',.95,2.1,puerta(BL,ovalos,.95,'azul')),('la_p1',.95,2.1,puerta(TU,rev(BL,rombito),.95)),('la_p2',.95,2.1,persiana(1,CA)),('la_p3',.95,2.1,puerta(OC,ovalos,1.0,None)),('la_p4',.95,2.1,puerta(RO,rev(BL,l.barras),1.0)),('la_p5',.95,2.1,puerta((92,104,118,255),l.cuadros,1.05)),('la_p6',.95,2.1,tablas((122,100,78),7)),
     ('la_g0',2.6,2.15,garaje(3,BL,ovalos,1.05,'azul')),('la_g1',2.6,2.15,persiana(3,CA)),('la_g2',2.6,2.15,garaje(4,PA,l.barras,.6)),('la_g3',2.6,2.15,garaje(3,TU,rev(BL,rombito),1.2)),('la_g4',2.6,2.15,garaje(4,RO,rev(BL,l.barras),1.1)),
     ('la_v0',1.6,1.25,ventana((1,1),BL,cb,telar)),('la_v1',1.6,1.25,ventana((1,1),OC,None,ovalos)),('la_v2',1.6,1.25,ventana((1,1),TU,cr,rombito)),('la_v3',1.6,1.25,ventana((1,1,1),AL,cb,rev(BL,l.barras))),
     ('la_u0',2.6,1.45,ventana((1,1.6,1),CA,(170,176,176),None,0,.26)),('la_u1',2.6,1.45,ventana((1,1),BL,cb)),('la_u2',2.6,1.45,ventana((.8,1.4,.8),PA,cr,l.barras)),('la_u3',2.6,1.45,ventana((1,1,1),BL,'azul',ovalos)),
     ('la_s0',1.2,1.2,ventana((1,1),CA,cr)),('la_s1',1.2,1.2,ventana((1,1),BL,None,l.cuadros)),('la_s2',1.2,1.2,vano),('la_s3',1.2,1.2,ventana((1,1),(150,116,70,255),cr,rev(BL,l.barras))),
     ('la_cal',.42,.62,calado),('la_c0',2.6,2.15,enrollable),('la_med',.8,.8,contadores),('la_lla',.68,.68,llanta),
     ('bla_ropa',2.6,1.0,ropa),('bla_ant',1.2,1.5,antena),('bla_fr0',3.,.3,franja((190,62,110,255))),('bla_fr1',3.,.3,franja((232,226,212,255))),('bla_mata',1.5,.7,mata),('bla_yer',2.6,.32,yerba),('bla_pas',1.5,.8,pasamanos),
     ('la_vw',1.05,1.35,postigo),('la_pw0',1.15,2.25,porton(VE)),('la_pw1',1.15,2.25,porton(MD))]
