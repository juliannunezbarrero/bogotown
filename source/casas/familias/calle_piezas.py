"""Lámina de la vida del andén: mercancía, canastillas, ropa, llantas, tableros y el interior de los
locales que abren la cortina. Las piezas claras (liso, reja, silla, mesa) se tiñen desde casasCalle.js.
Las que empiezan por b llevan transparencia. Se dibujan más grandes que su tamaño real para ganar
resolución: casasCalle.js siempre da las medidas."""
import math
from PIL import Image,ImageDraw
def piezas(l):
    R=l.R;tono=l.tono;U=R.uniform
    ne=(26,26,28,255);BL=(238,238,232,255)
    def elipse(q,x,y,a,b,c):q.d.ellipse([(x-a)*q.k,(y-b)*q.k,(x+a)*q.k,(y+b)*q.k],fill=c)
    def poli(q,P,c):q.d.polygon([(x*q.k,y*q.k) for x,y in P],fill=c)
    def bola(q,x,y,g,c,alto=1.):
        elipse(q,x,y+g*.1,g*1.04,g*1.04*alto,tono(c,.42))
        for e,f in((1,.72),(.84,.92),(.62,1.06)):elipse(q,x-g*(1-e)*.35,y-g*(1-e)*.45,g*e,g*e*alto,tono(c,f))
        elipse(q,x-g*.3,y-g*.36,g*.16,g*.12,tono(c,1.35))
    def monton(colores,g,alto=1.,hoja=0):# fruta redonda vista desde arriba, en hileras corridas
        def f(q):
            q.r(0,0,q.w,q.h,tono(colores[0],.3));j=0;y=-g*.2
            while y<q.h+g:
                x=-g*.3+(j%2)*g
                while x<q.w+g:bola(q,x+U(-.15,.15)*g,y+U(-.15,.15)*g,g*U(.9,1.08),tono(R.choice(colores),U(.86,1.06)),alto);x+=g*2
                y+=g*1.62*alto;j+=1
            for _ in range(hoja):
                x,y,a=U(0,q.w),U(0,q.h),U(0,6.3);poli(q,[(x,y),(x+.07*math.cos(a),y+.07*math.sin(a)),(x+.11*math.cos(a+.3),y+.11*math.sin(a+.3)),(x+.06*math.cos(a+.8),y+.06*math.sin(a+.8))],tono((70,118,52),U(.7,1.1)))
        return f
    def banano(q):
        q.r(0,0,q.w,q.h,(70,60,24,255))
        for j in range(5):
            for i in range(5):
                x=q.w*(i+.5*(j%2)+.2)/4.8;y=q.h*(j+.6)/5.
                for n in range(5):
                    a=.5+n*.2;q.o(x+n*.022,y+.05,.1,.12,tono((214,180,62),U(.82,1.05)-.05*n),.034,180+n*8,320+n*6)
                elipse(q,x-.075,y+.02,.018,.018,(84,72,34,255))
    def verdura(q):
        q.r(0,0,q.w,q.h,(28,44,22,255))
        for _ in range(230):
            x,y,g=U(0,q.w),U(0,q.h),U(.03,.075);c=tono(R.choice([(78,122,54),(104,146,70),(56,98,48),(132,166,92)]),U(.7,1.1))
            elipse(q,x,y,g,g*U(.6,1),c);q.l([(x-g*.6,y),(x+g*.6,y+U(-.02,.02))],tono(c,1.25),.006)
        for _ in range(9):bola(q,U(.05,q.w),U(.05,q.h),.04,(198,92,42))
    def liso(q):q.r(0,0,q.w,q.h,(244,244,240,255))
    def madera(q):
        for i in range(4):
            y=q.h*i/4;c=tono((150,112,74),U(.8,1.08));q.r(0,y,q.w,q.h/4,c)
            for _ in range(9):a=U(0,q.w*.7);z=y+U(.01,q.h/4-.01);q.l([(a,z),(a+U(.1,.5),z+U(-.006,.006))],tono(c,U(.72,.9)),.005)
            q.r(0,y,q.w,.008,tono(c,.4))
        for i in(.06,.5,.94):
            for j in range(4):elipse(q,q.w*i,q.h*(j+.5)/4,.007,.007,(60,56,52,255))
    def carton(q):
        q.r(0,0,q.w,q.h,(170,130,88,255));q.r(q.w*.42,0,q.w*.16,q.h,(190,160,112,255));q.r(0,q.h*.96,q.w,q.h*.04,(120,90,60,255));q.r(0,0,q.w,.012,(120,90,60,255))
        q.r(q.w*.07,q.h*.55,q.w*.27,q.h*.28,(150,112,74,255));q.t(q.w*.2,q.h*.69,'FRÁGIL',.07,(90,60,40,255),ancho=q.w*.24)
        for i in(.7,.8):poli(q,[(q.w*i,q.h*.6),(q.w*(i+.035),q.h*.7),(q.w*(i-.035),q.h*.7)],(90,60,40,255));q.r(q.w*i-.008,q.h*.7,.016,q.h*.14,(90,60,40,255))
    def reja(q):# canastilla plástica: borde macizo, celosía y asa
        q.r(0,0,q.w,q.h,(70,70,68,255));c=(232,232,228,255)
        for i in range(12):q.r(q.w*i/11-.011,0,.022,q.h,c)
        for j in(.36,.58,.8):q.r(0,q.h*j-.012,q.w,.024,tono(c,.92))
        q.r(0,0,q.w,q.h*.2,c);q.r(0,q.h*.2,q.w,.012,tono(c,.6));q.r(0,q.h*.92,q.w,q.h*.08,tono(c,.8));q.r(0,0,.045,q.h,c);q.r(q.w-.045,0,.045,q.h,tono(c,.9));q.r(q.w*.36,q.h*.06,q.w*.28,q.h*.1,(60,60,58,255))
    def costal(q):# malla o fique con la papa asomada arriba
        for j in range(30):q.r(0,q.h*j/30,q.w,q.h/30+.01,tono((176,142,92),.72+.4*math.sin(math.pi*(j+4)/36)))
        for i in range(int(q.w/.03)):q.l([(i*.03,q.h*.16),(i*.03+.02,q.h)],(122,94,58,255),.006)
        for j in range(int(q.h/.03)):q.l([(0,j*.03),(q.w,j*.03+.006)],(196,166,116,255),.005)
        q.r(q.w*.2,q.h*.45,q.w*.6,q.h*.22,(70,96,70,255));q.t(q.w*.5,q.h*.56,'50 KG',.12,(226,214,180,255));q.r(0,0,q.w,q.h*.05,(120,92,58,255))
    TELA=[(150,58,62),(62,88,128),(196,186,164),(74,108,84),(176,132,70),(58,58,64),(168,92,116),(108,128,138),(132,76,52),(204,196,188)]
    def camisa(q,x,y,w,h,c,manga=.2):
        P=[(x+w*.36,y),(x+w*.64,y),(x+w*.86,y+h*.07),(x+w,y+h*(.12+manga)),(x+w*.86,y+h*(.17+manga)),(x+w*.8,y+h*.2),(x+w*.8,y+h),(x+w*.2,y+h),(x+w*.2,y+h*.2),(x+w*.14,y+h*(.17+manga)),(x,y+h*(.12+manga)),(x+w*.14,y+h*.07)]
        poli(q,P,tono(c,.62));poli(q,[(x+w*.5+(a-x-w*.5)*.93,y+.006+(b-y)*.985) for a,b in P],c)
        poli(q,[(x+w*.38,y),(x+w*.62,y),(x+w*.5,y+h*.1)],tono(c,.5))
        for k in(.33,.46,.6,.72):q.l([(x+w*k,y+h*.3),(x+w*(k+U(-.02,.02)),y+h*.97)],tono(c,U(.78,.9)),.012)
        e=R.random()
        if e<.3:q.r(x+w*.2,y+h*.42,w*.6,h*.1,tono(R.choice(TELA),1.05))
        elif e<.55:elipse(q,x+w*.5,y+h*.38,w*.13,w*.13,tono(R.choice(TELA),1.1))
    def ropa(q):# ganchos en fila, cada prenda tapa a la vecina
        n=11;q.r(0,.03,q.w,.03,(150,152,154,255))
        for i in range(n):
            x=.01+(q.w-.46)*i/(n-1);c=tono(R.choice(TELA),U(.85,1.08));q.l([(x+.21,.05),(x+.21,.1)],(110,110,112,255),.014);camisa(q,x,.1+U(-.01,.01),.42,U(.78,1.02)*(q.h-.18),c,U(.05,.3))
    def jeans(q):
        n=10;q.r(0,.03,q.w,.03,(150,152,154,255))
        for i in range(n):
            x=.03+(q.w-.4)*i/(n-1);c=tono(R.choice([(52,68,100),(74,96,132),(40,44,54),(100,118,140),(128,112,88),(86,60,72)]),U(.85,1.1));h=(q.h-.16)*U(.84,1)
            q.l([(x+.16,.05),(x+.16,.12)],(110,110,112,255),.014);P=[(x+.02,.12),(x+.3,.12),(x+.33,.12+h),(x+.2,.12+h),(x+.165,.12+h*.42),(x+.12,.12+h),(x-.01,.12+h)]
            poli(q,P,c);q.r(x+.02,.12,.28,.03,tono(c,.62));q.l([(x+.16,.15),(x+.165,.12+h*.42)],tono(c,.55),.01);q.l([(x+.02,.14),(x-.01,.12+h)],tono(c,.6),.012);q.l([(x+.08,.2),(x+.06,.1+h)],tono(c,1.2),.014)
    def zapato(q,x,y,w,c,bota=0):
        h=w*.42;poli(q,[(x,y-h*(1.1 if bota else .7)),(x+w*.3,y-h*(1.1 if bota else .74)),(x+w*.42,y-h*.6),(x+w*.8,y-h*.38),(x+w,y-h*.2),(x+w,y),(x,y)],c);q.r(x-.004,y-h*.14,w+.008,h*.16,tono(BL,.86));q.l([(x+w*.36,y-h*.62),(x+w*.66,y-h*.42)],tono(BL,.95),.01);q.l([(x+w*.1,y-h*.35),(x+w*.4,y-h*.22)],tono(c,1.5),.012)
    def zapatos(q):
        q.r(0,0,q.w,q.h,(62,58,56,255));n=6
        for j in range(n):
            y=q.h*(j+1)/n-.02;q.r(0,y-.004,q.w,.028,(168,164,156,255));q.r(0,y-q.h/n+.05,q.w,.05,(48,44,42,255));x=.05
            while x<q.w-.26:
                c=tono(R.choice([(40,40,44),(214,210,202),(150,46,44),(58,84,130),(118,80,52),(186,96,120),(84,100,72)]),U(.85,1.05));zapato(q,x,y-.045,.25,c,j>n-3);zapato(q,x+.03,y,.25,tono(c,1.08),j>n-3);x+=.3
    def empanadas(q):# vitrina caliente con luz amarilla
        for j in range(12):q.r(0,q.h*j/12,q.w,q.h/12+.01,tono((214,164,84),.55+.035*j))
        for j,(c,w,h) in enumerate((((206,146,62),.13,.07),((184,112,48),.1,.1))):
            y=q.h*(.5+.42*j);q.r(0,y,q.w,.022,(196,198,196,255))
            for f in(0,1):
                x=.05+f*.05
                while x<q.w-.14:
                    if j:elipse(q,x+w/2,y-h/2-f*.05,w/2,h/2,tono(c,U(.8,1.1)))
                    else:q.d.pieslice([x*q.k,(y-h-f*.05)*q.k,(x+w)*q.k,(y+h-f*.05)*q.k],180,360,fill=tono(c,U(.85,1.12)))
                    x+=w+.018
        m=Image.new('L',q.i.size,0);poli2=ImageDraw.Draw(m);a,b=q.i.size
        for c in(.12,.62):poli2.polygon([(a*c,0),(a*(c+.13),0),(a*(c-.1),b),(a*(c-.23),b)],fill=52)
        q.i.paste(Image.new('RGBA',q.i.size,(255,250,240,255)),(0,0),m);l.marco(q,0,0,q.w,q.h,(190,192,192,255),.035)
    BEB=[(158,34,34),(196,140,40),(40,92,58),(44,72,122),(206,200,190),(92,52,34),(196,92,34)]
    def nevera(q):
        q.r(0,0,q.w,q.h,(206,208,206,255));q.r(.05,.05,q.w-.1,q.h*.13,(158,36,38,255));q.t(q.w/2,.05+q.h*.065,'BEBIDAS FRÍAS',.17,(246,240,228,255),ancho=q.w-.2);y0=q.h*.17;H=q.h*.71;q.r(.06,y0,q.w-.12,H,(58,70,76,255))
        for j in range(5):
            y=y0+H*(j+1)/5;x=.08;q.r(.06,y-.022,q.w-.12,.02,(188,194,196,255))
            while x<q.w-.15:
                c=tono(R.choice(BEB),U(.8,1.05));h=H/5*.72;q.r(x,y-.022-h*.72,.07,h*.72,c);q.r(x+.022,y-.022-h,.026,h*.3,tono(c,.8));q.r(x,y-.022-h*.48,.07,h*.2,tono(BL,.85));x+=.084
        m=Image.new('L',q.i.size,0);a,b=q.i.size;ImageDraw.Draw(m).polygon([(a*.55,b*.17),(a*.8,b*.17),(a*.36,b*.88),(a*.11,b*.88)],fill=44);q.i.paste(Image.new('RGBA',q.i.size,(214,228,240,255)),(0,0),m)
        l.marco(q,.05,y0,q.w-.1,H,(44,46,48,255),.03);q.r(q.w-.13,q.h*.42,.035,q.h*.2,(214,216,216,255));q.r(.05,q.h*.905,q.w-.1,q.h*.07,(40,40,42,255))
        for i in range(12):q.r(.08+i*(q.w-.16)/12,q.h*.915,.03,q.h*.045,(76,76,78,255))
    def colgados(q):# parrilla de alambre con juguetes, bolsas y cuadernos
        q.r(0,0,q.w,q.h,(86,84,82,255))
        for i in range(20):q.r(q.w*i/19-.004,0,.008,q.h,(150,150,148,255))
        for j in range(24):q.r(0,q.h*j/23-.004,q.w,.008,(150,150,148,255))
        for j in range(5):
            x=.03
            while x<q.w-.2:
                w=U(.17,.27);h=U(.24,.33);y=.05+j*(q.h-.1)/5+U(0,.02);c=tono(R.choice([(178,62,64),(66,104,152),(196,164,74),(88,136,90),(186,104,140),(206,200,188),(124,92,150),(198,120,58)]),U(.85,1.05))
                w=min(w,q.w-.02-x)
                q.r(x+.008,y+.01,w,h,(44,42,40,255));q.r(x,y,w,h,c);q.r(x,y,w,h*.2,tono(BL,.9));e=R.randrange(3)
                if e==0:elipse(q,x+w/2,y+h*.6,w*.3,w*.3,tono(c,1.35));elipse(q,x+w/2,y+h*.6,w*.13,w*.13,tono(c,.5))
                elif e==1:q.r(x+w*.15,y+h*.34,w*.7,h*.46,tono(BL,.78));q.r(x+w*.22,y+h*.42,w*.4,h*.1,tono(c,.6))
                else:
                    for k in range(3):bola(q,x+w*(.26+.24*k),y+h*.62,w*.12,R.choice(TELA))
                x+=w+.02
    PL=(230,228,220,255)
    def silla(q):# perfil de la silla plástica: brazo, pata delantera y trasera
        poli(q,[(q.w*.02,q.h*.0),(q.w*.14,q.h*.0),(q.w*.24,q.h*.5),(q.w*.14,q.h),(q.w*.02,q.h),(q.w*.1,q.h*.52)],PL);poli(q,[(q.w*.8,q.h*.3),(q.w*.93,q.h*.3),(q.w,q.h),(q.w*.88,q.h),(q.w*.8,q.h*.56)],tono(PL,.95));q.r(q.w*.12,q.h*.27,q.w*.8,q.h*.06,PL);q.r(q.w*.12,q.h*.5,q.w*.76,q.h*.09,tono(PL,.86))
    def respaldo(q):
        g=q.w*.13;poli(q,[(q.w*.08,0),(q.w*.92,0),(q.w,q.h),(0,q.h)],PL)
        for i in range(4):
            x=q.w*(.2+.17*i);q.d.rectangle([x*q.k,q.h*.24*q.k,(x+q.w*.07)*q.k,q.h*.86*q.k],fill=(0,0,0,0))
        q.r(q.w*.08,0,q.w*.84,.025,tono(PL,1.05))
    def mesa(q):
        q.r(0,0,q.w,q.h*.11,PL);q.r(0,q.h*.11,q.w,.015,tono(PL,.62));poli(q,[(q.w*.04,q.h*.1),(q.w*.17,q.h*.1),(q.w*.09,q.h),(q.w*.01,q.h)],tono(PL,.92));poli(q,[(q.w*.96,q.h*.1),(q.w*.83,q.h*.1),(q.w*.91,q.h),(q.w*.99,q.h)],tono(PL,.84))
    def cara(q,c):
        X=q.w/2
        elipse(q,X,X,X*.99,X*.99,(40,40,42,255));elipse(q,X,X,X*.9,X*.9,c)
        for i in range(48):a=i*math.pi/24;q.l([(X+X*.91*math.cos(a),X+X*.91*math.sin(a)),(X+X*.98*math.cos(a),X+X*.98*math.sin(a))],(22,22,24,255),.012)
        for g,t in((.82,1.3),(.7,.75)):q.o(X,X,X*g,X*g,tono(c,t),.012)
    def llanta(q):
        cara(q,(54,54,57,255));X=q.w/2;elipse(q,X,X,X*.56,X*.56,(18,18,19,255));q.o(X,X,X*.57,X*.57,(92,92,94,255),.014)
    def letrero(q):# llanta pintada que se cuelga o se para al frente
        cara(q,(182,150,62,255));X=q.w/2;elipse(q,X,X,X*.52,X*.52,(206,204,196,255));q.t(X,X*.86,'SE DESPINCHA',.19,(150,34,34,255),ancho=X*.92);q.t(X,X*1.12,'AIRE',.17,(26,28,34,255),ancho=X*.6)
    def tablero(titulo,lineas,fondo,c):
        def f(q):
            q.r(0,0,q.w,q.h,(132,96,60,255));q.r(.05,.05,q.w-.1,q.h-.1,fondo);q.t(q.w/2,q.h*.12,titulo,.16,c,ancho=q.w-.2)
            for i,(a,b) in enumerate(lineas):
                y=q.h*(.27+.62*(i+.5)/len(lineas));q.t(q.w*.36,y,a,.088,BL,'Arial Bold.ttf',q.w*.52);q.t(q.w*.79,y,b,.092,(236,206,96,255),'Arial Bold.ttf',q.w*.26)
            q.l([(.12,q.h*.2),(q.w-.12,q.h*.2)],c,.012)
        return f
    def naranjada(q):# frente de la carreta de jugo
        q.r(0,0,q.w,q.h,(192,106,38,255));q.r(0,0,q.w,q.h*.12,(238,232,216,255))
        for x,y,g in((.2,.5,.2),(.52,.72,.17),(.86,.46,.21),(1.12,.78,.18),(.18,.86,.15),(.8,.9,.13)):
            X=x*q.w/1.3;Y=y*q.h
            elipse(q,X,Y,g,g,(200,118,38,255));elipse(q,X,Y,g*.88,g*.88,(244,222,166,255));elipse(q,X,Y,g*.8,g*.8,(208,134,50,255))
            for i in range(9):a=i*math.pi*2/9;q.l([(X,Y),(X+g*.8*math.cos(a),Y+g*.8*math.sin(a))],(244,222,166,255),.012)
        q.r(q.w*.12,q.h*.2,q.w*.76,q.h*.2,(54,104,58,255));q.t(q.w/2,q.h*.3,'JUGO DE NARANJA',.15,(250,244,222,255),ancho=q.w*.7)
    def tinto(q):# cajón del puesto de tinto: dulces y paquetes
        q.r(0,0,q.w,q.h,(120,34,36,255));q.r(.05,.05,q.w-.1,q.h*.2,(232,222,196,255));q.t(q.w/2,.05+q.h*.1,'TINTO · AROMÁTICA',.13,(96,40,26,255),ancho=q.w-.18)
        for j in range(3):
            y=q.h*(.32+.21*j);q.r(.05,y,q.w-.1,q.h*.18,(66,34,32,255));x=.07
            while x<q.w-.12:w=U(.06,.11);c=tono(R.choice(BEB+[(70,120,160),(180,110,140)]),U(.9,1.1));q.r(x,y+.02,w,q.h*.14,c);q.r(x,y+q.h*.07,w,q.h*.03,tono(BL,.85));x+=w+.01
    def planta(q):
        for i in range(34):
            a=U(-1.25,1.25);h=q.h*U(.5,.98);x=q.w/2+U(-.08,.08);X=x+math.sin(a)*h*.55;Y=q.h-h*math.cos(a*.75);c=tono(R.choice([(66,104,52),(88,128,64),(52,84,46),(112,146,78)]),U(.75,1.1))
            q.l([(x,q.h),((x+X)/2,(q.h+Y)/2-.05),(X,Y)],tono(c,.8),.018);g=U(.07,.13);b=U(-.5,.5);poli(q,[(X-g*math.cos(b),Y-g*math.sin(b)),(X,Y-g*.55),(X+g*math.cos(b),Y+g*math.sin(b)),(X,Y+g*.55)],c)
    def escobas(q):# palos, escobas y palas que asoman de una caneca
        for i,(p,c) in enumerate((((.2,.02),(178,64,60)),((.36,.0),(64,96,140)),((.5,.04),(196,164,74)),((.66,.0),(84,130,88)),((.82,.05),(60,60,64)))):
            x=q.w*p[0];y=q.h*p[1];q.l([(q.w*(.38+.06*i),q.h),(x,y+.2)],tono((178,146,98),U(.85,1.1)),.026)
            if i==4:poli(q,[(x-.1,y),(x+.1,y),(x+.08,y+.22),(x,y+.29),(x-.08,y+.22)],(112,116,120,255))
            else:
                poli(q,[(x-.05,y+.21),(x+.05,y+.21),(x+.13,y+.02),(x-.13,y+.02)],c+(255,))
                for k in range(8):q.l([(x-.03+.008*k,y+.18),(x-.12+.034*k,y+.02)],tono(c,.66),.007)
    def rueda(q):
        X=q.w/2;q.o(X,X,X*.96,X*.96,(34,34,36,255),.06);q.o(X,X,X*.86,X*.86,(168,170,172,255),.022)
        for i in range(12):a=i*math.pi/6;q.l([(X,X),(X+X*.86*math.cos(a),X+X*.86*math.sin(a))],(150,152,154,255),.018)
        elipse(q,X,X,.05,.05,(90,90,92,255))
    # Interiores con la cortina enrollada: penumbra al fondo y mercancía en las paredes.
    def local(f,piso=(96,92,88)):
        def g(q):
            for j in range(24):q.r(0,q.h*j/24,q.w,q.h/24+.01,tono((92,86,78),.38+.018*j))
            q.r(q.w*.34,.19,q.w*.32,.035,(244,246,240,255));poli(q,[(0,q.h),(q.w,q.h),(q.w*.86,q.h*.8),(q.w*.14,q.h*.8)],tono(piso,.75));f(q)
            for i,v in enumerate((.62,.8,.96,.84,.7,.9,.6)):q.r(0,i*.024,q.w,.025,tono((160,164,166),v))
            for x in(0,q.w-.05):q.r(x,0,.05,q.h,(120,122,122,255))
        return g
    def surtido(q,x,y,w,h,filas,C,m=(.05,.13)):
        for j in range(filas):
            b=y+h*(j+1)/filas;q.r(x,b-.02,w,.022,(150,140,122,255));a=x+.01
            while a<x+w-m[0]:v=min(U(*m),x+w-a);t=U(.5,.9)*h/filas;q.r(a,b-.02-t,v-.008,t,tono(R.choice(C),U(.5,.85)));q.r(a,b-.02-t*.6,v-.008,t*.2,tono(BL,.62));a+=v
    def taller(q):
        for j in range(2):
            for i in range(7):X=.27+i*.36;Y=.42+j*.36;elipse(q,X,Y,.17,.17,(26,26,28,255));elipse(q,X,Y,.09,.09,(66,62,58,255));q.o(X,Y,.14,.14,(58,58,60,255),.014)
        q.r(.2,1.2,1.0,.04,(150,60,48,255));q.r(.24,1.24,.05,.7,(130,54,44,255));q.r(1.1,1.24,.05,.7,(130,54,44,255));surtido(q,.24,1.02,.92,.2,1,[(70,90,120),(150,120,60),(120,120,118)])
        q.r(1.6,1.3,.42,.62,(148,44,40,255));elipse(q,1.81,1.28,.24,.12,(168,52,46,255));q.r(1.74,.95,.05,.35,(150,152,154,255));elipse(q,2.35,1.72,.24,.24,(30,30,32,255));elipse(q,2.35,1.72,.12,.12,(120,122,124,255))
    def carnes(q):
        q.r(.1,.42,q.w-.2,.03,(190,192,192,255))
        for i in range(8):
            x=.24+i*.31;h=U(.45,.7);c=tono(R.choice([(150,52,48),(176,84,76),(126,38,38)]),U(.85,1.05));elipse(q,x,.5+h/2,.105,h/2,tono(c,.8));elipse(q,x-.02,.5+h/2,.07,h/2-.04,c);q.l([(x+.03,.56),(x+.02,.42+h)],(222,196,180,255),.022)
        q.r(.12,1.32,q.w-.24,.42,(176,190,194,255));q.r(.16,1.36,q.w-.32,.34,(214,206,204,255))
        for i in range(9):elipse(q,.3+i*.262,1.58,.12,.075,tono(R.choice([(162,58,54),(186,96,84),(206,150,132)]),U(.9,1.05)))
        q.r(.12,1.74,q.w-.24,.46,(206,206,200,255))
        for i in range(12):q.r(.12+i*.205,1.74,.012,.46,(166,166,160,255))
    def asadero(q):
        q.r(.3,.4,1.25,1.0,(170,172,172,255));q.r(.36,.46,1.13,.86,(120,58,22,255))
        for j in range(3):
            q.r(.36,.62+j*.27,1.13,.016,(200,200,196,255))
            for i in range(5):elipse(q,.5+i*.215,.62+j*.27,.095,.085,tono((190,110,42),U(.8,1.1)));elipse(q,.48+i*.215,.59+j*.27,.04,.03,(228,164,86,255))
        surtido(q,1.7,.5,.8,.9,3,[(166,40,36),(196,160,60),(70,110,70)]);q.r(.12,1.4,q.w-.24,.78,(150,44,36,255));q.r(.12,1.38,q.w-.24,.05,(214,210,200,255));q.r(.12,1.72,q.w-.24,.1,(214,176,72,255))
    def ferreteria(q):
        surtido(q,.12,.3,1.15,1.05,4,[(60,84,120),(170,60,50),(196,160,64),(120,122,124),(84,120,84)])
        for i in range(9):x=1.42+i*.13;h=U(.3,.75);q.r(x,.34,.05,h,tono(R.choice([(170,140,96),(150,152,154),(160,60,54)]),.8));q.r(x-.03,.34+h,.11,.1,(96,98,102,255))
        q.r(.12,1.4,q.w-.24,.05,(170,136,92,255));q.r(.12,1.45,q.w-.24,.72,(104,82,58,255))
        for i in range(6):q.r(.2+i*.4,1.55,.3,.5,tono(R.choice([(150,152,150),(168,120,60),(74,96,124)]),.8));elipse(q,.35+i*.4,1.55,.15,.04,(44,42,40,255))
    def estantes(q):
        surtido(q,.12,.28,q.w-.24,1.12,4,[(190,60,54),(206,200,186),(64,104,150),(96,144,96),(206,166,70),(160,96,130)]);q.r(.12,1.42,q.w-.24,.05,(214,214,206,255));q.r(.12,1.47,q.w-.24,.7,(176,190,192,255));surtido(q,.18,1.52,q.w-.36,.56,2,[(190,60,54),(206,200,186),(64,104,150),(206,166,70)],(.07,.16))
    menu=tablero('ALMUERZOS',[('Bandeja paisa','18.000'),('Sancocho','14.000'),('Pechuga','13.000'),('Mojarra','17.000'),('Corrientazo','11.000')],(34,52,44,255),(240,232,206,255))
    promo=tablero('PROMOCIÓN',[('2 x 1','HOY'),('Minutos','200'),('Recargas','SÍ'),('Pago fácil','AQUÍ')],(44,58,96,255),(244,206,92,255))
    # Avisos de barrio: el nombre lleva el negocio, y de ahí lo leen casasPopulares.js y casasCalle.js.
    bl=(250,250,244,255);am=(248,204,52,255);ro=(196,38,36,255);az=(28,62,140,255);vd=(24,112,66,255);nn=(26,28,32,255);cr=(240,230,204,255);na=(222,104,34,255);mo=(92,44,120,255)
    AR='Arial Bold.ttf';IM='Impact.ttf';TR='Trebuchet MS Bold.ttf';BK='Arial Black.ttf';GE='Georgia Bold.ttf';VE='Verdana Bold Italic.ttf';BR='Brush Script.ttf'
    A=[('tienda','EL PORVENIR','VÍVERES · LICORES · CIGARRERÍA',vd,bl,TR),('tienda','TIENDA LA ESQUINA','ABIERTO TODOS LOS DÍAS',am,nn,IM),('tienda','Supermercado La 12','GRANOS · ASEO · LÁCTEOS',az,am,VE),('tienda','CIGARRERÍA EL PUNTO','GASEOSAS · PASABOCAS · RECARGAS',ro,am,BK),('tienda','Donde Marthica','CERVEZA FRÍA Y MINUTOS',cr,ro,BR),
     ('panaderia','PAN DE LA ABUELA','PAN · PONQUÉS · DESAYUNOS',(120,66,30,255),cr,GE),('panaderia','Panadería Trigo Dorado','PANDEBONO · ALMOJÁBANA · CAFÉ',cr,(130,60,24,255),VE),('panaderia','PASTELERÍA NATALIA','TORTAS POR ENCARGO',(226,120,150,255),bl,TR),
     ('peluqueria','BARBERÍA EL PARCHE','CORTE · BARBA · CEJAS',nn,(214,176,92,255),IM),('peluqueria','Sala de Belleza Luz Dary','UÑAS · CEPILLADO · TINTES',(232,214,224,255),mo,BR),('peluqueria','UÑAS Y ESTILO','MANICURE · PESTAÑAS',(204,84,130,255),bl,TR),
     ('ferreteria','FERRELÉCTRICOS J.R.','TUBERÍA · CEMENTO · HERRAMIENTA',am,az,BK),('ferreteria','DEPÓSITO LA ROCA','ARENA · LADRILLO · CEMENTO',(150,70,44,255),bl,IM),('ferreteria','CERRAJERÍA','LLAVES · CHAPAS · A DOMICILIO',nn,am,AR),('ferreteria','VIDRIOS Y ALUMINIOS','VENTANAS · ESPEJOS · MARCOS',(196,212,220,255),az,TR),
     ('papeleria','PAPELERÍA EL LÁPIZ','IMPRESIONES · ÚTILES · TRABAJOS',(38,132,178,255),bl,TR),('papeleria','CAFÉ INTERNET','ESCÁNER · FOTOCOPIAS · TRÁMITES',(230,232,230,255),az,IM),
     ('comida','RESTAURANTE EL FOGÓN','ALMUERZO CORRIENTE Y EJECUTIVO',ro,bl,GE),('comida','COMIDAS RÁPIDAS NICO','PERRO · HAMBURGUESA · SALCHIPAPA',nn,na,BK),('comida','Lechonería La Tolimense','LECHONA Y TAMALES',(238,222,180,255),(140,32,24,255),VE),('comida','EMPANADAS EL MANÁ','CON AJÍ DE LA CASA',am,ro,IM),('comida','Arepas y Jugos Rosita','NATURALES TODO EL DÍA',na,bl,BR),('comida','PESCADERÍA EL PUERTO','MOJARRA · BAGRE · CAZUELA',(24,96,128,255),bl,TR),
     ('miscelanea','TODO A MIL','HOGAR · JUGUETES · ASEO',am,ro,BK),('miscelanea','PIÑATERÍA ARCOÍRIS','GLOBOS · DULCES · SORPRESAS',(126,72,160,255),am,TR),('miscelanea','REMATES EL BARATÓN','PLÁSTICOS Y COBIJAS',ro,bl,IM),
     ('llantas','TALLER DE MOTOS','REPUESTOS · FRENOS · SINCRONIZACIÓN',nn,bl,IM),('llantas','LUBRICANTES EL PISTÓN','CAMBIO DE ACEITE Y FILTROS',am,nn,BK),('llantas','BICICLETERÍA','ARREGLO · PARCHES · REPUESTOS',(60,128,84,255),bl,TR),
     ('carnes','CARNES LA NOVILLA','RES · CERDO · VÍSCERAS',ro,bl,GE),('carnes','POLLO FRESCO','HUEVOS · MENUDENCIAS',am,ro,IM),
     ('drogueria','DROGUERÍA LA SALUD','MEDICAMENTOS · CONSULTA',bl,vd,TR),('drogueria','ÓPTICA VISIÓN','EXAMEN · MONTURAS',(220,230,236,255),az,GE),('drogueria','VETERINARIA HUELLAS','VACUNAS · BAÑO · CONCENTRADO',(70,150,150,255),bl,TR),
     ('fruver','FRUTAS Y VERDURAS','DIRECTO DEL CAMPO',vd,am,BK),('fruver','Fruver El Campesino','PAPA · PLÁTANO · CÍTRICOS',cr,vd,VE),
     ('moda','CREACIONES ANGIE','ROPA INTERIOR · PIJAMAS',(196,70,110,255),bl,BR),('moda','JEANS Y MODA','LEVANTACOLA · DETAL Y MAYOR',az,bl,IM),('moda','CALZADO EL CAMINANTE','BOTAS · TENIS · COLEGIAL',(104,64,38,255),cr,GE),
     ('celulares','TECNOCELL','PANTALLAS · FORROS · CARGADORES',nn,(90,196,220,255),TR),('celulares','ELECTRODOMÉSTICOS','REPARAMOS LAVADORAS Y NEVERAS',bl,ro,AR)]
    n={};avisos=[]
    for rubro,t,sub,f,c,letra in A:i=n.get(rubro,0);n[rubro]=i+1;avisos.append((f'ca_a_{rubro}{i}',2.8,.62,l.aviso(t,sub,f,c,letra)))
    G=[('SKAZ',(236,196,60,255),(28,28,34,255)),('DREY',(120,196,96,255),(30,44,30,255)),('LOKOS',(204,72,66,255),(30,22,24,255)),('KENSY',(222,130,176,255),(66,26,70,255)),('BTA',(240,238,232,255),(196,44,44,255)),('RIOT',(110,150,214,255),(24,28,56,255)),('PAZ',(250,250,244,255),(44,96,70,255)),('ÑERO',(232,150,60,255),(52,30,24,255)),('LUNA',(168,140,210,255),(36,26,60,255))]
    pintas=[(f'bca_q{i}',3.4,1.45,l.grafiti(t,b,a,(255,252,240,255))) for i,(t,b,a) in enumerate(G)]
    return avisos+pintas+[('ca_liso',.3,.3,liso),('ca_madera',1.2,.36,madera),('ca_carton',.8,.6,carton),('ca_reja',.8,.46,reja),('ca_costal',.62,.8,costal),
     ('ca_naranja',.85,.6,monton([(196,108,40),(204,120,46)],.055,1,3)),('ca_tomate',.85,.6,monton([(176,50,40),(190,70,46),(160,42,36)],.045,.95,3)),('ca_papa',.85,.6,monton([(156,122,80),(138,104,66),(170,138,96)],.05,.8)),
     ('ca_aguacate',.85,.6,monton([(72,92,46),(58,78,42),(92,110,56)],.062,1.15)),('ca_mango',.85,.6,monton([(208,150,54),(190,98,52),(198,166,70),(120,134,62)],.066,.9,4)),('ca_banano',.85,.6,banano),('ca_verdura',.85,.6,verdura),
     ('bca_ropa',2.4,1.35,ropa),('bca_jeans',2.2,1.5,jeans),('ca_zapatos',1.7,1.7,zapatos),('ca_empanadas',1.3,.75,empanadas),('ca_nevera',.95,2.5,nevera),('ca_colgados',1.7,2.0,colgados),
     ('bca_silla',.8,1.2,silla),('bca_respaldo',.7,.62,respaldo),('bca_mesa',1.1,1.0,mesa),('bca_llanta',.9,.9,llanta),('bca_letrero',1.1,1.1,letrero),('ca_menu',1.0,1.5,menu),('ca_promo',1.0,1.5,promo),
     ('ca_jugo',1.3,1.1,naranjada),('ca_tinto',1.0,1.0,tinto),('bca_planta',1.1,1.0,planta),('bca_escobas',1.1,1.5,escobas),('bca_rueda',.8,.8,rueda),
     ('ca_taller',2.7,2.3,local(taller)),('ca_carnes',2.7,2.3,local(carnes)),('ca_asadero',2.7,2.3,local(asadero)),('ca_ferreteria',2.7,2.3,local(ferreteria)),('ca_estantes',2.7,2.3,local(estantes))]
