"""Carpintería de la casa popular en lo plano fuera de Bosa: Patio Bonito, Corabastos, Tunjuelito,
Engativá, Suba y Usme. La primera letra manda en casasPopulares.js: p puerta, g garaje, v reja del
primer piso, u ventanal, s ventana, c cortina, t local abierto, a aviso, b con transparencia."""
import math
GRI=(122,127,130,255);CRE=(206,190,150,255);VER=(54,86,70,255);CAF=(112,92,64,255);OXI=(142,82,58,255);AZU=(66,100,132,255);NEG=(36,37,40,255);ROJ=(166,48,48,255)
def piezas(l):
    BL=l.BL;t=l.tono
    # --- Rejas ---
    def telarana(q,x,y,w,h,c=BL,g=.018):# hexágonos amarrados a las esquinas, la reja de Patio Bonito
        n=max(1,round(w/.62));m=max(1,round(h/.62));a=w/n;b=h/m
        for i in range(n):
            for j in range(m):
                X=x+a*(i+.5);Y=y+b*(j+.5);p=[(X+a*.27*math.cos(k*math.pi/3),Y+b*.27*math.sin(k*math.pi/3)) for k in range(6)]
                q.l(p+p[:1],c,g)
                for (u,v),(e,f) in zip(p,((a/2,0),(a/2,b/2),(-a/2,b/2),(-a/2,0),(-a/2,-b/2),(a/2,-b/2))):q.l([(u,v),(X+e,Y+f)],c,g)
        for i in range(n+1):q.l([(x+a*i,y),(x+a*i,y+h)],c,g)
        for j in range(m+1):q.l([(x,y+b*j),(x+w,y+b*j)],c,g)
    def laberinto(q,x,y,w,h,c=BL,g=.026):# platina en cuadros trabados, la reja blanca de Engativá
        n=max(1,round(w/.5));m=max(1,round(h/.55));a=w/n;b=h/m
        for i in range(n):
            for j in range(m):
                X=x+a*i;Y=y+b*j;e=(i+j)%2
                for f,k in((.3,0),(.72,1)):q.l([(X+a*f,Y+b*(.0 if k^e else .34)),(X+a*f,Y+b*(.66 if k^e else 1))],c,g)
                for f,k in((.34,0),(.66,1)):q.l([(X+a*(.0 if k^e else .3),Y+b*f),(X+a*(.72 if k^e else 1),Y+b*f)],c,g)
    def abanico(q,x,y,w,h,c=BL,g=.018):# medias lunas con rayos, una sobre otra
        m=max(1,round(h/.62));b=h/m
        for j in range(m):
            X=x+w/2;Y=y+b*(j+1)
            for f in(.42,.9):q.o(X,Y,w*.5*f,b*f,c,g,180,360)
            for i in range(1,6):
                k=math.pi*i/6;q.l([(X+w*.21*math.cos(k),Y-b*.42*math.sin(k)),(X+w*.5*math.cos(k),Y-b*.97*math.sin(k))],c,g)
            q.l([(x,Y),(x+w,Y)],c,g)
    def anillos(q,x,y,w,h,c=BL,g=.03):# arcos dobles encadenados, la reja crema de Lisboa
        n=max(2,round(w/.17));a=w/n
        for i in range(n):
            X=x+a*(i+.5);q.o(X,y+a*.7,a*.4,a*.6,c,g,180,360);q.o(X,y+h-a*.7,a*.4,a*.6,c,g,0,180)
            for e in(-.4,.4):q.l([(X+a*e,y+a*.7),(X+a*e,y+h-a*.7)],c,g)
        q.l([(x,y+h/2),(x+w,y+h/2)],c,g)
    def malla(q,x,y,w,h,c=BL,g=.03,d=.24):# rombo de platina
        k=x-h
        while k<x+w:
            for s in(0,1):
                p=[]
                for i in range(41):
                    Y=y+h*i/40;X=k+(h*i/40 if s else h-h*i/40)
                    if x<=X<=x+w:p.append((X,Y))
                if len(p)>1:q.l(p,c,g)
            k+=d
    def cruces(q,x,y,w,h,c=BL):# cuadros con equis y roseta
        n=max(2,round(w/.28));m=max(2,round(h/.3));a=w/n;b=h/m
        for i in range(n):
            for j in range(m):
                X=x+a*i;Y=y+b*j;q.l([(X,Y),(X+a,Y+b)],c,.014);q.l([(X+a,Y),(X,Y+b)],c,.014);q.o(X+a/2,Y+b/2,a*.16,b*.16,c,.016)
        l.cuadros(q,x,y,w,h,c)
    def bastones(q,x,y,w,h,c=BL):l.barras(q,x,y,w,h,c,.12,.024);q.l([(x,y+h*.2),(x+w,y+h*.2)],c,.02);q.l([(x,y+h*.8),(x+w,y+h*.8)],c,.02)
    # --- Puertas y garajes ---
    def lisa(c,ranuras=0,vertical=1):# lámina corrida, con una ventanita o sin ella
        def f(q):
            q.r(0,0,q.w,q.h,c)
            if vertical:l.lamina(q,.05,.05,q.w-.1,q.h-.1,c,.13)
            if ranuras:
                l.vidrio(q,.12,.14,q.w-.24,.3,None);l.barras(q,.12,.14,q.w-.24,.3,c,.12,.03);l.marco(q,.12,.14,q.w-.24,.3,t(c,.8),.02)
            l.marco(q,0,0,q.w,q.h,t(c,.78),.045);q.r(q.w-.17,q.h*.5,.05,.14,(150,146,130,255));q.r(0,q.h-.04,q.w,.04,t(c,.45))
        return f
    def tablero(q):# puerta blanca de seis tableros
        q.r(0,0,q.w,q.h,BL)
        for x,w in((.11,.32),(q.w-.43,.32)):
            for y,h in((.12,.34),(.56,.72),(1.38,.62)):q.r(x,y,w,h,t(BL,.8));q.r(x+.02,y+.025,w-.03,h-.035,t(BL,1.03));q.r(x+.06,y+.07,w-.12,h-.14,t(BL,.93));q.r(x+.07,y+.085,w-.14,h-.16,t(BL,1.02))
        l.marco(q,0,0,q.w,q.h,t(BL,.8),.045);q.d.ellipse([(q.w-.13)*q.k,1.06*q.k,(q.w-.07)*q.k,1.12*q.k],fill=(176,150,84,255))
    def bicolor(q):# reja blanca arriba y tabla roja y blanca abajo
        l.puerta(malla,BL,1.05)(q);k=.09;i=0
        while k<q.w-.1:q.r(k,q.h-1.0,.07,.9,ROJ if i%2 else BL);k+=.077;i+=1
        q.r(.09,q.h-1.04,q.w-.18,.05,ROJ)
    def porton(c,hojas=2,alto=.34):# lámina de piso a techo con una fila de luces arriba
        def f(q):
            q.r(0,0,q.w,q.h,t(c,.9));b=q.w/hojas
            for i in range(hojas):
                x=i*b+.04;w=b-.08;l.vidrio(q,x,.08,w,alto,None);l.barras(q,x,.08,w,alto,c,.13,.05);l.marco(q,x,.08,w,alto,c,.03);l.lamina(q,x,alto+.12,w,q.h-alto-.18,c,.15);l.marco(q,x,alto+.12,w,q.h-alto-.18,t(c,.85),.03)
                q.r(i*b-.008,0,.016,q.h,t(c,.4))
            # Puerta de paso recortada en la última hoja.
            l.marco(q,q.w-b+.12,alto+.3,b-.26,q.h-alto-.34,t(c,.55),.018);q.r(q.w-b+.2,q.h*.58,.05,.12,(40,40,40,255));l.marco(q,0,0,q.w,q.h,t(c,.8),.045);q.r(0,q.h-.03,q.w,.03,t(c,.4))
        return f
    def doble(c):# hojas con reja de arcos en dos filas
        def f(q):
            q.r(0,0,q.w,q.h,t(c,.9));b=q.w/3
            for i in range(3):
                x=i*b+.05;w=b-.1
                for y,h in((.08,.36),(.56,.5)):l.vidrio(q,x,y,w,h,None);anillos(q,x,y,w,h,c);l.marco(q,x,y,w,h,c,.03)
                l.lamina(q,x,1.12,w,q.h-1.2,c,.11);q.r(i*b-.008,0,.016,q.h,t(c,.45))
            l.marco(q,0,0,q.w,q.h,t(c,.86),.045);q.r(0,q.h-.03,q.w,.03,t(c,.42))
        return f
    # --- Ventanas ---
    def jaula(q):# contadores de gas y luz enjaulados, junto a una ventana angosta
        w=.56;q.r(0,0,w,q.h,(120,116,108,255))
        for j in range(3):
            y=.06+j*q.h/3;q.r(.08,y,.4,.3,(214,214,206,255));q.o(.28,y+.13,.09,.09,(50,50,50,255),.014);q.r(.12,y+.32,.32,.03,(176,150,60,255))
        l.cuadros(q,0,0,w,q.h,BL);l.marco(q,0,0,w,q.h,BL,.035);x=w+.16;l.vidrio(q,x,0,q.w-x,q.h,l.CB);laberinto(q,x,0,q.w-x,q.h,BL);l.marco(q,x,0,q.w-x,q.h,BL,.05)
    def arabesco(q):# ventanal con hojas angostas de arcos y roseta a cada lado
        l.vidrio(q,0,0,q.w,q.h,(96,80,70),0);w=.62
        for x in(0,q.w-w):
            for e in(0,1):
                X=x+w*(e+.5)/2;q.r(x+w*(e+1)/2-.015,0,.03,q.h,BL);q.o(X,.3,.11,.2,BL,.03,180,360);q.o(X,q.h-.3,.11,.2,BL,.03,0,180);q.o(X,q.h/2,.1,.14,BL,.03)
                for s in(-.11,.11):q.l([(X+s,.3),(X+s,q.h*.41)],BL,.025);q.l([(X+s,q.h*.59),(X+s,q.h-.3)],BL,.025)
            l.marco(q,x,0,w,q.h,BL,.05)
        q.r(w,q.h-.42,q.w-2*w,.04,BL);n=9
        for i in range(n):q.o(w+(q.w-2*w)*(i+.5)/n,q.h-.2,.085,.13,BL,.022)
        l.marco(q,0,0,q.w,q.h,BL,.055)
    def espejo(q):# vidrio azul espejado con la franja de abajo en laberinto
        l.vidrio(q,0,0,q.w,q.h,(120,150,190),.0);q.i.alpha_composite(l.Image.new('RGBA',q.i.size,(46,78,128,120)));h=.42
        for f in(.0,.24,.76):q.r(q.w*f-.02,0,.045,q.h,BL)
        for x,w in((0,q.w*.24),(q.w*.76,q.w*.24)):laberinto(q,x,.04,w,q.h-h-.04,BL,.02)
        q.r(0,q.h-h-.02,q.w,.04,BL);n=round(q.w/.36)
        for i in range(1,n):q.r(q.w*i/n-.014,q.h-h,.028,h,BL)
        l.marco(q,0,0,q.w,q.h,BL,.055)
    def pinta(txt,b,a,brillo):# letra gruesa con sombra, relleno propio y un brillo arriba
        def f(q):
            R=l.R;F='/System/Library/Fonts/MarkerFelt.ttc';e=l.ImageFont.truetype(F,round(q.k),index=1);n=sum(e.getlength(c) for c in txt)*.86/q.k;z=min(1.05,(q.w-.6)/n);e=l.ImageFont.truetype(F,round(z*q.k),index=1)
            m=l.Image.new('RGBA',q.i.size,(0,0,0,0));d=l.ImageDraw.Draw(m);x=(q.w-n*z)/2*q.k;P=[]
            for c in txt:P.append((x,(q.h*.55+R.uniform(-.09,.09))*q.k,c));x+=e.getlength(c)*.86
            for o,g,c in((.06,.1,a),(0,.05,a),(0,0,b)):
                for X,Y,h in P:d.text((X+o*q.k,Y+o*q.k),h,font=e,fill=c,anchor='lm',stroke_width=round(g*q.k),stroke_fill=c)
            for X,Y,h in P:d.line([(X+.12*q.k,Y-.2*z*q.k),(X+.2*q.k,Y-.27*z*q.k)],fill=brillo,width=round(.03*q.k))
            q.i.alpha_composite(m.rotate(R.uniform(2,6),resample=l.Image.BICUBIC))
        return f
    # --- Comercio mayorista ---
    def bodega(q):# local abierto: bultos al fondo, canastillas adelante
        R=l.R;q.r(0,0,q.w,q.h,(26,24,22,255));q.r(0,0,q.w,.16,(130,134,134,255))
        for i in range(4):q.r(0,.02+i*.036,q.w,.012,(92,96,96,255))
        q.r(.5,.3,1.5,.03,(236,240,230,255))
        for j in range(5):
            c=[(196,172,122,255),(188,96,58,255),(206,190,150,255),(170,60,64,255)][j%4];y=.5+j*.27;x=.06+(j%2)*.12
            while x<q.w-.4:
                v=t(c,R.uniform(.5,.78));q.d.rounded_rectangle([x*q.k,y*q.k,(x+.42)*q.k,(y+.26)*q.k],.09*q.k,fill=v);q.l([(x+.05,y+.2),(x+.37,y+.2)],t(c,.42),.014);x+=.44
        C=[(40,110,66),(38,84,150),(190,50,44),(222,196,60),(60,60,64)];F=[(214,60,40),(232,146,40),(88,150,56),(240,210,80),(120,70,40),(190,214,120)]
        for j in range(3):
            y=q.h-.36*(3-j);x=.03
            while x<q.w-.45:
                c=R.choice(C);f=R.choice(F)
                for i in range(9):
                    X=x+.04+i*.046;q.d.ellipse([(X-.01)*q.k,(y-.055)*q.k,(X+.065)*q.k,(y+.06)*q.k],fill=t(f,R.uniform(.7,1.05)))
                q.r(x,y,.48,.3,t(c,.9))
                for a in range(2):
                    for i in range(6):q.r(x+.035+i*.072,y+.06+a*.11,.045,.07,t(c,.45))
                q.r(x,y,.48,.025,t(c,1.15));x+=.52
        l.marco(q,0,0,q.w,q.h,(112,116,116,255),.06)
    def pintada(c,txt,b,a,brillo):
        def f(q):l.cortina(c)(q);pinta(txt,b,a,brillo)(q)
        return f
    def mural(q):# pieza grande de muro: manchas, flechas y letra gruesa
        R=l.R
        for c in((24,24,28,255),(232,150,50,255),(236,236,230,255),(24,24,28,255)):
            for _ in range(5):
                X=R.uniform(.5,q.w-.5);Y=R.uniform(.45,q.h-.45);n=R.randint(5,9);p=[(X+R.uniform(.25,.62)*math.cos(6.283*i/n),Y+R.uniform(.18,.42)*math.sin(6.283*i/n)) for i in range(n)];q.d.polygon([(x*q.k,y*q.k) for x,y in p],fill=c)
        for _ in range(7):
            X=R.uniform(.6,q.w-.6);Y=R.uniform(.5,q.h-.5);q.o(X,Y,R.uniform(.2,.5),R.uniform(.15,.4),R.choice([(60,140,170,255),(236,236,230,255),(232,150,50,255)]),.05,R.randint(0,180),R.randint(200,360))
        pinta('RAYO',(206,212,214,255),(20,20,26,255),(255,255,255,255))(q)
    def calado(q):# celosía de bloque vibrado pintada, el antepecho de Patio Bonito
        q.r(0,0,q.w,q.h,(34,38,38,255));n=round(q.w/.26);m=3;a=q.w/n;b=q.h/m;c=(226,228,220,255)
        for i in range(n):
            for j in range(m):
                X=(i+.5)*a;Y=(j+.5)*b;q.l([(X-a/2,Y),(X,Y-b/2),(X+a/2,Y),(X,Y+b/2),(X-a/2,Y)],c,.03);q.o(X,Y,a*.16,b*.16,c,.026)
        l.marco(q,0,0,q.w,q.h,c,.035)
    def baranda(q):
        telarana(q,.03,.05,q.w-.06,q.h-.1,(206,210,210,255),.024);l.marco(q,0,0,q.w,q.h,(214,216,214,255),.045)
    V=l.ventana;A=l.aviso
    return [
     ('pl_p0',.95,2.15,l.puerta(telarana,GRI,1.05)),('pl_p1',.95,2.15,tablero),('pl_p2',.95,2.15,bicolor),('pl_p3',.95,2.15,lisa(AZU)),('pl_p4',.95,2.15,l.puerta(cruces,NEG,.8)),('pl_p5',.95,2.15,l.puerta(malla,VER,.85)),('pl_p6',.95,2.15,lisa(CRE,1)),
     ('gpl_0',2.7,2.2,l.garaje(3,telarana,GRI,1.0)),('gpl_1',2.7,2.2,l.garaje(3,laberinto,BL,.95)),('gpl_2',2.7,2.2,porton(BL)),('gpl_3',2.7,2.2,l.garaje(3,abanico,CAF,.7,l.CR)),('gpl_4',2.7,2.2,porton((70,56,48,255),2,.42)),('gpl_5',2.7,2.2,doble((196,190,158,255))),('gpl_6',2.7,2.2,porton(OXI,4,.4)),('gpl_7',2.7,2.2,porton(AZU,2,.6)),
     ('vpl_0',1.5,1.35,V((1,1),0,l.CB,cruces,NEG)),('vpl_1',1.5,1.35,jaula),('vpl_2',1.5,1.35,V((1,1),0,l.CR,l.cuadros,CRE)),('vpl_3',1.5,1.35,V((1,1),0,l.CR,bastones)),
     ('upl_0',3.3,1.55,arabesco),('upl_1',3.3,1.55,espejo),('upl_2',3.3,1.55,V((1,1.6,1),0,l.CB,None,NEG,.3)),('upl_3',3.3,1.55,V((1,1,1),0,l.CR,l.cuadros,CRE)),('upl_4',3.3,1.55,V((1,1.5),0,l.CB,malla,VER)),
     ('spl_0',1.4,1.4,V((1,1),0,l.CR,l.cuadros,CRE)),('spl_1',1.4,1.4,V((1,1),0,l.CB,None,NEG,.35)),
     ('bpl_b',2.8,1.02,baranda),('bpl_c',2.6,.72,calado),('bpl_m',4.4,1.9,mural),
     ('tpl_0',2.7,2.3,bodega),('cpl_0',2.7,2.3,pintada((176,180,178),'NEKO',(236,120,60,255),(30,28,60,255),(255,240,200,255))),('cpl_1',2.7,2.3,pintada((96,128,108),'FASE',(226,226,220,255),(26,26,30,255),(255,255,255,255))),
     ('apl_0',2.8,.62,A('ABARROTES','AL POR MAYOR Y AL DETAL',(200,36,36,255),(255,236,120,255))),('apl_1',2.8,.62,A('PAPA Y CEBOLLA','BULTOS · ARROBAS · CARGA',(28,96,58,255),(255,240,190,255))),('apl_2',2.8,.62,A('EMPAQUES Y COSTALES','LONA · FIQUE · BOLSA',(34,62,130,255),(255,255,255,255))),
     ('apl_3',2.8,.62,A('DEPÓSITO DE HUEVOS','CANASTA · CUBETA',(244,200,60,255),(140,34,26,255))),('apl_4',2.8,.62,A('BODEGA 14','CARGUE Y DESCARGUE',(236,236,228,255),(186,34,34,255)))]
