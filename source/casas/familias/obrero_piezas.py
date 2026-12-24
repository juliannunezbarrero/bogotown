"""Carpintería del barrio obrero consolidado: garajes que cierran el antejardín, ventanales de marco
crema o negro, talleres y locales de Restrepo y Ricaurte. Dibujo propio; los avisos son inventados."""
def piezas(l):
    R=l.R;T=l.tono;BL=l.BL;K=(34,35,38,255);CM=(224,212,180,255);OC=(140,112,78,255);SO=l.SO;GR=(112,120,126,255)
    def patio(q,x,y,w,h,muro=(120,58,44),carro=None):
        # Lo que se ve por entre la reja: techo oscuro, pared de la casa, su puerta y el piso de tablón.
        n=12
        for j in range(n):
            f=j/n;q.r(x,y+h*.78*f,w,h*.78/n+.01,T(muro,.2+.42*f))
        q.r(x,y,w,h*.09,(20,20,22,255))
        for j in range(6):f=j/6;q.r(x,y+h*(.78+.22*f),w,h*.22/6+.01,T((132,74,56),.42+.4*f))
        a=x+w*.12;q.r(a,y+h*.2,.8,h*.58,(66,54,46,255));q.r(a+.08,y+h*.25,.64,h*.24,(40,48,54,255))
        a=x+w*.46;q.r(a,y+h*.24,w*.4,h*.3,(196,190,176,255));q.r(a+.05,y+h*.27,w*.4-.1,h*.24,(46,54,60,255));q.r(a+w*.2,y+h*.27,.03,h*.24,(196,190,176,255))
        if carro:
            c=carro;a=x+w*.3;W=min(1.75,w*.6);b=y+h*.97
            q.r(a+.06,b-.3,.24,.3,(16,16,18,255));q.r(a+W-.3,b-.3,.24,.3,(16,16,18,255));q.r(a,b-.78,W,.56,T(c,.72));q.r(a+.03,b-.84,W-.06,.08,T(c,.95))
            q.d.polygon([(p*q.k,s*q.k) for p,s in((a+.2,b-.84),(a+.36,b-1.26),(a+W-.36,b-1.26),(a+W-.2,b-.84))],fill=(52,62,70,255))
            for e in(a+.08,a+W-.4):q.r(e,b-.68,.32,.14,(226,228,220,255))
            q.r(a+.45,b-.64,W-.9,.12,(28,28,30,255));q.r(a+W/2-.18,b-.42,.36,.12,(226,190,60,255));q.r(a,b-.26,W,.05,(30,30,32,255))
    def abierta(c,muro,carro=None,adorno=None,paso=.115,travesanos=(.33,.66)):
        # Portón de tubo: se ve la casa detrás.
        def f(q):
            patio(q,0,0,q.w,q.h,muro,carro);n=round(q.w/1.2);b=q.w/n
            for i in range(n):
                l.barras(q,i*b,.04,b,q.h-.08,c,paso,.026)
                if adorno:adorno(q,i*b+.05,q.h*.3,b-.1,q.h*.4,c)
            for t in travesanos:q.r(0,q.h*t,q.w,.045,c);q.r(0,q.h*t+.045,q.w,.014,T(c,.45))
            for i in range(n+1):q.r(max(0,min(q.w-.06,i*b-.03)),0,.06,q.h,T(c,.92))
            l.marco(q,0,0,q.w,q.h,c,.06);q.r(0,q.h-.03,q.w,.03,(24,24,24,255))
        return f
    def volutas(q,x,y,w,h,c):
        for i in range(3):
            X=x+w*(i+.5)/3
            for s in(-1,1):q.o(X+s*.075,y+h*.3,.075,.1,c,.024);q.o(X+s*.075,y+h*.7,.075,.1,c,.024)
            q.o(X,y+h*.5,.045,.07,c,.026)
    def vidrio_plomo(q,x,y,w,h,c):# paños largos desiguales, a dos alturas
        n=max(3,round(w/.2))
        for i in range(1,n):q.r(x+w*i/n-.013,y,.026,h,c)
        for i in range(n):
            for t in((.36,.8) if i%2 else (.22,.62)):q.r(x+w*i/n,y+h*t-.013,w/n,.026,c)
    def liso(q,x,y,w,h,c):pass
    def murete(c,muro,lad):
        # Costa Azul y Timiza: antepecho de ladrillo, reja blanca encima y portón de tubo.
        def f(q):
            patio(q,0,0,q.w,q.h,muro);m=q.w*.52;y=q.h-.78;q.r(0,y,m,.78,T(lad,.55));j=0
            while j<9:
                p=-.12 if j%2 else 0.
                while p<m:a=max(0,p);q.r(a,y+j*.087,min(p+.225,m)-a,.074,T(lad,R.uniform(.82,1.12)));p+=.24
                j+=1
            q.r(0,y-.07,m,.08,T((208,204,194),.95));l.barras(q,0,.1,m,y-.16,c,.13,.028);q.r(0,.34,m,.04,c);q.r(0,y-.3,m,.04,c)
            l.barras(q,m,.05,q.w-m,q.h-.1,c,.13,.03);l.lamina(q,m+.05,q.h-.85,q.w-m-.1,.8,c,.13)
            for t in(m-.05,(m+q.w)/2-.03,q.w-.07):q.r(t,0,.07,q.h,c)
            q.r(0,0,q.w,.08,c);q.r(0,q.h-.03,q.w,.03,(30,30,30,255))
        return f
    def franjas(c):# portón nuevo de lámina lisa con tiras de vidrio esmerilado
        def f(q):
            q.r(0,0,q.w,q.h,c);n=3;b=q.w/n
            for i in range(n):
                for k in range(6):q.r(i*b+.16,.18+k*.34,b-.32,.13,T((196,204,206),.62+.05*(k%3)));q.r(i*b+.16,.31+k*.34,b-.32,.012,T(c,.5))
                q.r(i*b-.008,0,.016,q.h,T(c,.4))
            for k in range(1,7):q.r(0,.05+k*.34,q.w,.01,T(c,.6))
            l.marco(q,0,0,q.w,q.h,T(c,1.3),.05)
        return f
    def ovalos(q):# hojas blancas con óvalo de vidrio y forja negra: Garcés Navas
        q.r(0,0,q.w,q.h,BL);n=3;b=q.w/n
        for i in range(n):
            X=(i+.5)*b;Y=q.h*.42;q.d.ellipse([(X-.25)*q.k,(Y-.55)*q.k,(X+.25)*q.k,(Y+.55)*q.k],fill=(44,50,56,255));q.o(X,Y,.27,.57,T(BL,.72),.035)
            for s in(-1,1):q.o(X+s*.09,Y-.2,.08,.13,(232,232,228,255),.022);q.o(X+s*.09,Y+.2,.08,.13,(232,232,228,255),.022)
            q.l([(X,Y-.5),(X,Y+.5)],(232,232,228,255),.02);l.marco(q,i*b+.09,.1,b-.18,q.h-.2,T(BL,.86),.018);l.marco(q,i*b+.2,q.h-.72,b-.4,.5,T(BL,.82),.016);q.r(i*b-.01,0,.02,q.h,T(BL,.42))
        l.marco(q,0,0,q.w,q.h,T(BL,.84),.045)
    def ranura(c):# lámina ancha con un vidrio vertical por hoja: Las Ferias
        def f(q):
            l.lamina(q,0,0,q.w,q.h,c,.16);n=4;b=q.w/n
            for i in range(n):
                if i%2:X=i*b+.09;l.vidrio(q,X,.28,.15,q.h-.75);l.marco(q,X,.28,.15,q.h-.75,T(c,.6),.014)
                q.r(i*b-.009,0,.018,q.h,T(c,.4))
            l.marco(q,0,0,q.w,q.h,T(c,.84),.05);q.r(q.w*.5+.05,q.h*.55,.1,.05,(90,86,78,255))
        return f
    def ventanal(cols,alza,cort,c,reja=None,g=.05,ab=0.):
        def f(q):
            l.vidrio(q,0,0,q.w,q.h,cort,ab);t=sum(cols);x=0
            for p in cols:
                q.r(max(0,x-g*.4),0,g*.8,q.h,c);q.r(x+g*.4,0,.012,q.h,(24,26,28,255));x+=q.w*p/t
            if alza:q.r(0,q.h*alza-g*.35,q.w,g*.7,c);q.r(0,q.h*alza+g*.35,q.w,.012,(24,26,28,255))
            if reja:reja(q,.04,.04,q.w-.08,q.h-.08,c)
            l.marco(q,0,0,q.w,q.h,c,g*1.2);q.r(0,0,q.w,.016,(24,24,24,255))
        return f
    def balaustre(q,x,y,w,h,c):# reja baja de palitos con argolla, por fuera del ventanal
        n=round(w/.15)
        for i in range(n+1):q.l([(x+w*i/n,y+h*.42),(x+w*i/n,y+h)],c,.026)
        for t in(.42,.58,.97):q.r(x,y+h*t,w,.032,c)
        for i in range(n):q.o(x+w*(i+.5)/n,y+h*.5,.045,.05,c,.016)
    def rombo(q,x,y,w,h,c):# vidrio de rombos emplomados en blanco: Kennedy
        p=.3;i=-h
        while i<w:
            for s in(0,1):
                a=[max(0,-i),min(h,w-i)]
                if a[1]>a[0]:q.l([(x+i+t,y+(h-t if s else t)) for t in a],c,.02)
            i+=p
    def taller(q):# taller mecánico abierto
        n=10
        for j in range(n):q.r(0,q.h*j/n,q.w,q.h/n+.01,T((92,90,86),.24+.05*j))
        q.r(0,q.h*.84,q.w,q.h*.16,(58,56,54,255));q.r(.12,.42,q.w*.42,.85,(120,96,64,255))
        for i in range(16):a=.18+(i%8)*(q.w*.42-.14)/8;b=.5+(i//8)*.4;q.r(a,b,.035,R.uniform(.16,.32),T((186,188,190),R.uniform(.6,1)));q.r(a-.02,b,.075,.05,T((186,60,44),R.uniform(.6,1)))
        q.r(.12,1.45,q.w*.4,.06,(150,120,84,255));q.r(.18,1.51,.06,.75,(80,66,50,255));q.r(q.w*.4,1.51,.06,.75,(80,66,50,255))
        for i in range(4):q.r(.22+i*.28,1.27,.2,.18,T(R.choice([(196,54,40),(48,92,150),(210,170,50),(70,72,76)]),.8))
        for k in range(2):
            for j in range(5):X=q.w-.42-k*.66;Y=q.h-.14-j*.2;q.d.rounded_rectangle([(X-.31)*q.k,(Y-.09)*q.k,(X+.31)*q.k,(Y+.09)*q.k],radius=.07*q.k,fill=(28,28,30,255));q.r(X-.29,Y-.03,.58,.012,(66,66,68,255));q.r(X-.29,Y+.03,.58,.012,(54,54,56,255))
        q.r(q.w*.3,.16,q.w*.4,.05,(236,240,236,255));l.marco(q,0,0,q.w,q.h,(70,74,78,255),.07)
    def zapatos(q):# vitrina de calzado
        q.r(0,0,q.w,q.h,(226,220,206,255));C=[(28,26,26),(120,66,36),(176,44,40),(236,232,226),(40,60,110),(196,150,96),(196,84,120)]
        for j in range(6):
            y=.3+j*.31;q.r(.05,y+.02,q.w-.1,.022,(140,128,110,255));q.r(.05,y+.042,q.w-.1,.05,(176,168,152,255));x=.12
            while x<q.w-.3:
                c=T(R.choice(C),R.uniform(.75,1));q.d.polygon([(a*q.k,b*q.k) for a,b in((x,y+.02),(x,y-.1),(x+.07,y-.11),(x+.12,y-.045),(x+.22,y-.02),(x+.23,y+.02))],fill=c);x+=R.uniform(.25,.31)
        q.r(0,0,q.w,.16,(246,240,214,255));q.r(q.w/2-.04,0,.08,q.h,SO);l.marco(q,0,0,q.w,q.h,SO,.07)
    def repuestos(q):# mostrador de repuestos: cajas hasta el techo y mangueras colgadas
        q.r(0,0,q.w,q.h,(40,38,36,255));C=[(206,46,40),(236,196,48),(40,82,150),(232,232,226),(64,120,80),(210,116,40)]
        for j in range(5):
            y=.1+j*.28;q.r(.05,y+.24,q.w-.1,.02,(120,122,124,255));x=.07
            while x<q.w-.22:w=R.uniform(.12,.3);h=R.uniform(.13,.22);q.r(x,y+.24-h,w,h,T(R.choice(C),R.uniform(.5,.85)));q.r(x+.02,y+.24-h*.6,w-.04,h*.22,T((236,236,230),.8));x+=w+.008
        for i in range(5):X=.35+i*.52;q.o(X,.3,.13,.19,(18,18,20,255),.04)
        q.r(.1,q.h-.95,q.w-.2,.95,(150,152,150,255));q.r(.1,q.h-1.,q.w-.2,.07,(196,188,170,255));q.r(.22,q.h-.8,q.w-.44,.62,(74,84,92,255))
        for i in range(8):q.r(.3+i*(q.w-.7)/8,q.h-.6,.2,.3,T(R.choice(C),.72))
        l.marco(q,0,0,q.w,q.h,SO,.06)
    def rail(c,panza):
        def f(q):
            q.r(0,0,q.w,.05,c);q.r(0,q.h-.07,q.w,.05,c);n=round(q.w/.12)
            for i in range(n+1):q.r(i*(q.w-.022)/n,0,.022,q.h,c)
            if panza:
                m=round(q.w/.36)
                for i in range(m):X=q.w*(i+.5)/m;q.o(X,q.h*.36,.1,.13,c,.022);q.o(X,q.h*.64,.1,.13,c,.022)
        return f
    av=l.aviso;W=(250,250,246,255);G='Georgia Bold Italic.ttf'
    return[
     ('ob_g0',3.6,2.25,l.garaje(4,vidrio_plomo,BL,1.15)),('ob_g1',3.6,2.25,abierta(OC,(96,70,54),None,None,.085,(.5,))),
     ('ob_g2',3.6,2.25,abierta(K,(150,66,46),(150,34,34))),('ob_g3',3.6,2.25,abierta(K,(168,138,96),None,volutas)),
     ('ob_g4',3.6,2.25,murete(BL,(150,126,104),(158,86,64))),('ob_g5',3.6,2.25,franjas((40,42,46,255))),('ob_g6',2.8,2.25,ovalos),('ob_g7',2.8,2.25,ranura(CM)),
     ('ob_p0',.95,2.15,l.puerta(vidrio_plomo,BL,1.0)),('ob_p1',.95,2.15,l.puerta(volutas,K,.9)),('ob_p2',.95,2.15,ranura(CM)),
     ('ob_u0',3.2,1.5,ventanal((1,1,1,1),.3,l.CR,CM,balaustre)),('ob_u1',3.2,1.5,ventanal((1,1,1,1,1),.28,l.CB,K,None,.036,.2)),('ob_u2',3.2,1.5,ventanal((1,1,1),0,None,BL,rombo)),
     ('ob_u3',3.2,1.5,ventanal((1,1.5,1.5,1),.0,(150,158,166),(176,180,182,255),None,.045)),('ob_u4',3.2,1.5,ventanal((1,1,1,1),.26,(104,146,186),BL)),
     ('ob_s0',1.3,1.4,ventanal((1,1),.3,l.CR,CM,balaustre)),('ob_s1',1.3,1.4,ventanal((1,1,1),.3,l.CB,K,None,.034)),
     ('ob_v0',1.6,1.35,ventanal((1,1),0,l.CR,CM,lambda q,x,y,w,h,c:l.barras(q,x,y,w,h,c,.15,.034))),('ob_v1',1.6,1.35,ventanal((1,1),0,l.CB,K,volutas,.04)),
     ('bob_0',2.4,.95,rail(K,True)),('bob_1',2.4,.95,rail(BL,False)),
     ('ob_c0',2.8,2.4,l.cortina((214,214,208))),('ob_c1',2.8,2.4,l.cortina((62,64,68))),('ob_c2',2.8,2.4,l.cortina((172,50,44))),
     ('ob_t0',2.8,2.4,taller),('ob_t1',2.8,2.4,zapatos),('ob_t2',2.8,2.4,repuestos),
     ('ob_a0',3.4,.75,av('CALZADO LA HORMA','FÁBRICA · DAMA · CABALLERO · COLEGIAL',(36,34,38,255),(246,204,74,255))),
     ('ob_a1',3.4,.75,av('SUELAS Y CUEROS','INSUMOS PARA ZAPATERÍA',(150,34,34,255),W)),
     ('ob_a2',3.4,.75,av('AUTOPARTES EL PISTÓN','REPUESTOS NUEVOS Y USADOS',(240,196,30,255),(24,26,34,255))),
     ('ob_a3',3.4,.75,av('MUELLES Y FRENOS','ALINEACIÓN · SUSPENSIÓN · SOLDADURA',(26,60,132,255),W)),
     ('ob_a4',3.4,.75,av('LITOGRAFÍA PUNTO Y TINTA','VOLANTES · TALONARIOS · AVISOS',(236,238,236,255),(20,96,150,255))),
     ('ob_a5',3.4,.75,av('Creaciones Nataly','CALZADO Y BOLSOS AL POR MAYOR',(206,64,128,255),W,G)),
     ('ob_a6',3.4,.75,av('PESCADERÍA EL PUERTO','MARISCOS · TILAPIA · SALSAMENTARIA',(222,112,52,255),W)),
    ]
