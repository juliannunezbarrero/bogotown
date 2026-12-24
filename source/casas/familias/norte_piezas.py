"""Carpintería de norte: portones, ventanería y avisos industriales, y puertas, garajes y calados de las
casas del norte. Los portones, grafitis y avisos se dibujan más chicos de lo que miden: la receta los estira."""
import random,math
from PIL import Image,ImageDraw,ImageFont
def piezas(l):
    tono,marco,vidrio,barras,lamina=l.tono,l.marco,l.vidrio,l.barras,l.lamina;R=random.Random(41)
    BL=l.BL;GR=(126,130,130,255);NE=(46,48,50,255);AL=(178,180,176,255);BR=(74,64,54,255);MA=(116,78,50,255)
    def mugre(q,c,n=26,ini=.45):
        for _ in range(n):
            x=R.random()*q.w;y=R.uniform(ini,1)*q.h;q.l([(x,y),(x+R.uniform(-.02,.02),min(q.h,y+R.uniform(.05,.5)))],tono(c,R.uniform(.62,.84)),R.uniform(.006,.02))
    def batiente(c,vent=0):# dos hojas de lámina con puerta de paso y refuerzos soldados
        def f(q):
            q.r(0,0,q.w,q.h,c)
            for k in(0,1):
                x=k*q.w/2+.04;w=q.w/2-.08;y=.06;h=q.h-.1
                for i in range(round(w/.1)):q.r(x+i*.1,y,.01,h,tono(c,.74));q.r(x+i*.1+.01,y,.012,h,tono(c,1.1))
                for f_ in(.0,.34,.68):q.r(x,y+h*f_,w,.045,tono(c,.86));q.r(x,y+h*f_+.045,w,.012,tono(c,.5))
                marco(q,x,y,w,h,tono(c,.92),.04)
                if vent:
                    for i in range(4):vidrio(q,x+.08+i*(w-.1)/4,y+.08,(w-.1)/4-.06,.3);marco(q,x+.08+i*(w-.1)/4,y+.08,(w-.1)/4-.06,.3,tono(c,.7),.014)
            q.r(q.w/2-.01,0,.02,q.h,tono(c,.3));x=q.w/2+.14;h=1.36;marco(q,x,q.h-h-.05,.62,h,tono(c,.56),.016);q.r(x+.06,q.h-.72,.09,.05,(190,186,170,255));q.r(q.w/2-.16,q.h*.6,.32,.035,(70,70,66,255))
            mugre(q,c);q.r(0,0,q.w,.035,tono(c,.45));q.r(0,q.h-.05,q.w,.05,tono(c,.35))
        return f
    def enrollable(q):# cortina industrial con guías pintadas a franjas
        l.cortina((158,162,160))(q)
        q.r(0,0,q.w,.24,(120,122,120,255));q.r(0,.24,q.w,.03,(52,54,54,255))
        for x in(0,q.w-.1):
            q.r(x,.27,.1,q.h-.27,(212,170,48,255))
            for i in range(12):
                y=.3+i*(q.h-.3)/12;q.d.polygon([(a*q.k,b*q.k) for a,b in((x,y),(x+.1,y+.08),(x+.1,y+.17),(x,y+.09))],fill=(40,40,40,255))
        mugre(q,(158,162,160,255),40)
    def tablilla(c):# corredizo de tablilla horizontal
        def f(q):
            q.r(0,0,q.w,q.h,tono(c,.5))
            for k in range(3):
                x=k*q.w/3+.03;w=q.w/3-.06
                for i in range(round(q.h/.075)):q.r(x+.03,i*.075,w-.06,.05,tono(c,R.uniform(.92,1.06)));q.r(x+.03,i*.075,w-.06,.01,tono(c,1.5))
                marco(q,x,0,w,q.h,tono(c,.9),.04)
            q.r(0,q.h-.06,q.w,.06,tono(c,.4));mugre(q,c,14)
        return f
    def muelle(q):# puerta de cargue alta: topes de caucho y nivelador
        q.r(0,0,q.w,q.h,(70,72,72,255));h=q.h-.72
        for i in range(5):q.r(.22,.12+i*(h-.16)/5,q.w-.44,(h-.16)/5-.012,(204,206,200,255));q.r(.22,.12+i*(h-.16)/5,q.w-.44,.02,(150,152,148,255))
        vidrio(q,q.w*.42,.12+(h-.16)*.44,.42,.16);q.r(0,0,.2,h,(34,35,36,255));q.r(q.w-.2,0,.2,h,(34,35,36,255));q.r(0,0,q.w,.12,(34,35,36,255))
        q.r(0,h,q.w,.72,(140,135,126,255));q.r(0,h,q.w,.06,(206,166,50,255))
        for i in range(9):q.d.polygon([(a*q.k,b*q.k) for a,b in((i*q.w/9,h),(i*q.w/9+.12,h),(i*q.w/9+.06,h+.06),(i*q.w/9-.06,h+.06))],fill=(36,36,36,255))
        for x in(.24,q.w-.5):q.r(x,h+.08,.26,.4,(28,28,28,255))
        mugre(q,(140,135,126,255),20,.82)
    def peatonal(q):
        q.r(0,0,q.w,q.h,NE);marco(q,0,0,q.w,q.h,tono(NE,1.5),.04);marco(q,.12,1.2,q.w-.24,.8,tono(NE,1.35),.02);q.r(.2,.2,q.w-.4,.4,(24,26,28,255));barras(q,.2,.2,q.w-.4,.4,GR,.08,.014);q.r(q.w-.2,1.06,.06,.13,(170,168,156,255));mugre(q,NE,8)
    def acceso(q):
        vidrio(q,0,0,q.w,q.h,None);q.r(0,.5,q.w,.05,AL)
        for x in(0,q.w/2-.03,q.w-.05):q.r(x,0,.055,q.h,AL)
        marco(q,0,0,q.w,q.h,AL,.06);q.r(q.w/2-.14,1.2,.03,.5,(214,214,208,255));q.r(q.w/2+.11,1.2,.03,.5,(214,214,208,255));q.t(q.w/2,.28,'OFICINAS',.17,(226,226,218,255))
    def cuadricula(q):
        vidrio(q,0,0,q.w,q.h,None);n,m=12,3;a,b=q.w/n,q.h/m
        for i in range(n):
            for j in range(m):
                v=R.random();c=(118,130,124,255) if v<.3 else (96,110,106,255) if v<.62 else (158,160,150,255) if v<.7 else (40,43,45,255) if v<.75 else None
                if c:q.r(i*a,j*b,a,b,tono(c,R.uniform(.72,.98)))
        for i in range(n+1):q.r(i*a-.014,0,.026 if i%4 else .05,q.h,(104,108,104,255))
        for j in range(1,m):q.r(0,j*b-.014,q.w,.028,(104,108,104,255))
        marco(q,0,0,q.w,q.h,(112,114,108,255),.05)
    def cinta(c,cort,partes=4,abierta=0):
        def f(q):
            vidrio(q,0,0,q.w,q.h,cort,abierta)
            for i in range(1,partes):q.r(q.w*i/partes-.02,0,.04,q.h,c)
            q.r(0,q.h*.28,q.w,.03,c);marco(q,0,0,q.w,q.h,c,.05);q.r(0,0,q.w,.014,(28,28,28,255))
        return f
    def baja(q):
        q.r(0,0,q.w,q.h,(150,156,150,255));n=6
        for i in range(n):q.r(i*q.w/n,0,q.w/n,q.h,tono((168,174,168,255),R.uniform(.6,1.05)))
        for i in range(n+1):q.r(i*q.w/n-.014,0,.028,q.h,(96,98,94,255))
        barras(q,0,0,q.w,q.h,(120,122,116,255),.12,.014);marco(q,0,0,q.w,q.h,(120,122,116,255),.04)
    def calados(q):# ventilación de bloque calado
        q.r(0,0,q.w,q.h,(158,150,138,255));n=round(q.w/.26)
        for i in range(n):
            for j in(0,1):
                x=i*q.w/n+.03;y=.04+j*q.h/2;w=q.w/n-.06;h=q.h/2-.07;q.r(x,y,w,h,(34,32,30,255));q.r(x,y,w,.02,(16,16,16,255));q.r(x+w/2-.012,y,.024,h,(140,132,120,255))
    def rejilla(q):
        q.r(0,0,q.w,q.h,(96,98,96,255))
        for i in range(9):q.r(.05,.05+i*(q.h-.1)/9,q.w-.1,.035,(156,158,152,255));q.r(.05,.085+i*(q.h-.1)/9,q.w-.1,.03,(38,40,40,255))
        marco(q,0,0,q.w,q.h,(140,142,136,255),.04)
    def cargue(q):
        q.r(0,0,q.w,q.h,(238,236,226,255));marco(q,0,0,q.w,q.h,(196,40,36,255),.03);q.o(.27,q.h/2,.17,.17,(200,40,36,255),.045);q.t(.27,q.h/2,'P',.24,(30,30,30,255));q.l([(.15,q.h/2-.12),(.39,q.h/2+.12)],(200,40,36,255),.04)
        q.t(.78,q.h*.36,'NO PARQUEAR',.12,(30,30,30,255),'Arial Bold.ttf',.6);q.t(.78,q.h*.66,'ENTRADA Y SALIDA DE CARGA',.09,(196,40,36,255),'Arial Bold.ttf',.6)
    def pieza(txt,A,B,C,D):# grafiti lleno: letras gordas traslapadas, sombra corrida, nube y goteo
        def g(q):
            f=ImageFont.truetype('/System/Library/Fonts/MarkerFelt.ttc',round(1.05*q.k),index=1);m=Image.new('RGBA',q.i.size,(0,0,0,0));d=ImageDraw.Draw(m);n=sum(f.getlength(t) for t in txt)*.8;e=(q.w-.5)*q.k/n;e=min(e,1.05)
            f=ImageFont.truetype(f.path,round(1.05*q.k*e),index=1);X=(q.w*q.k-n*e)/2;P=[]
            for t in txt:P.append((X,(q.h*.5+R.uniform(-.06,.06))*q.k,t));X+=f.getlength(t)*.8
            for i in range(16):
                x=q.w*(i+.5)/16;r=R.uniform(.14,.24);y=q.h*.5+R.uniform(-.3,.3);d.ellipse([(x-r*1.5)*q.k,(y-r)*q.k,(x+r*1.5)*q.k,(y+r)*q.k],fill=D)
            for x,y,t in P:d.text((x+.06*q.k,y+.06*q.k),t,font=f,fill=C,anchor='lm',stroke_width=round(.09*q.k),stroke_fill=C)
            for x,y,t in P:
                c=Image.new('RGBA',q.i.size,(0,0,0,0));k=ImageDraw.Draw(c);k.text((x,y),t,font=f,fill=A,anchor='lm',stroke_width=round(.05*q.k),stroke_fill=A);z=Image.new('RGBA',q.i.size,B);a=Image.linear_gradient('L').resize(q.i.size);c2=Image.composite(z,Image.new('RGBA',q.i.size,A),a);c2.putalpha(c.getchannel('A'))
                d.text((x,y),t,font=f,fill=C,anchor='lm',stroke_width=round(.075*q.k),stroke_fill=C);m.alpha_composite(c2);d=ImageDraw.Draw(m)
                d.arc([x+.05*q.k,y-.26*q.k,x+.25*q.k,y],180,270,fill=(250,250,250,255),width=round(.025*q.k))
            q.i.alpha_composite(m)
        return g
    def tag(q):# firmas de una sola línea
        for t,x,y,s,c in(('RAKO',.75,.42,.55,(40,36,48,255)),('ZEN 41',2.2,.62,.62,(30,60,120,255)),('mugre',1.35,.98,.4,(150,40,50,255))):
            f=ImageFont.truetype('/System/Library/Fonts/MarkerFelt.ttc',round(s*q.k),index=0);q.d.text((x*q.k,y*q.k),t,font=f,fill=c,anchor='mm')
            q.l([(x-.45,y+s*.42),(x+.1,y+s*.36),(x+.55,y+s*.48)],c,.03)
    # --- casas ---
    def madera(q):
        c=MA;q.r(0,0,q.w,q.h,c);vidrio(q,q.w-.25,.1,.17,q.h-.2,None);marco(q,q.w-.25,.1,.17,q.h-.2,tono(c,.7),.02)
        for i in range(8):q.r(.07+i*.085,.08,.075,q.h-.16,tono(c,R.uniform(.85,1.1)));q.r(.07+i*.085,.08,.008,q.h-.16,tono(c,.5))
        marco(q,0,0,q.w,q.h,tono(c,.76),.05);q.r(q.w-.34,1.05,.03,.24,(196,188,160,255))
    def gmadera(q):
        c=(112,84,56,255);q.r(0,0,q.w,q.h,c);n=round(q.w/.1)
        for i in range(n):q.r(i*q.w/n,0,q.w/n-.012,q.h,tono(c,R.uniform(.84,1.1)));q.r(i*q.w/n,0,.008,q.h,tono(c,.46))
        for x in(q.w/3,2*q.w/3):q.r(x-.012,0,.024,q.h,tono(c,.34))
        for k in range(3):vidrio(q,k*q.w/3+.14,.16,q.w/3-.28,.34);marco(q,k*q.w/3+.14,.16,q.w/3-.28,.34,tono(c,.6),.025)
        marco(q,0,0,q.w,q.h,tono(c,.74),.05);q.r(0,q.h-.03,q.w,.03,tono(c,.35))
    def seccional(q):
        c=(222,218,206,255);q.r(0,0,q.w,q.h,c);n=5
        for j in range(n):
            y=j*q.h/n;q.r(0,y,q.w,.012,tono(c,.58));q.r(0,y+.012,q.w,.012,tono(c,1.06))
            for k in range(4):marco(q,k*q.w/4+.07,y+.08,q.w/4-.14,q.h/n-.15,tono(c,.86),.014)
        marco(q,0,0,q.w,q.h,tono(c,.8),.045);q.r(0,q.h-.03,q.w,.03,(48,48,46,255))
    def persiana(q):# marco blanco, vidrio partido y barrotes horizontales finos
        cinta(BL,l.CB,3)(q)
        for j in range(1,6):q.r(.04,q.h*(.3+.7*j/6),q.w-.08,.012,(236,236,230,255))
    def calado(q):# baranda de calado de arcilla en flor
        c=(190,140,112,255);a=.3;n=round(q.w/a);m=2;h=(q.h-.12)/m;a=q.w/n
        for i in range(n):
            for j in range(m):
                x=i*a+a/2;y=.06+j*h+h/2
                for t in range(4):
                    b=math.pi/4+t*math.pi/2;q.o(x+a*.25*math.cos(b),y+h*.25*math.sin(b),a*.2,h*.2,tono(c,R.uniform(.9,1.06)),.036)
                marco(q,x-a/2,y-h/2,a,h,c,.028)
        q.r(0,0,q.w,.07,(186,178,166,255));q.r(0,.07,q.w,.012,(96,88,80,255));q.r(0,q.h-.06,q.w,.06,tono(c,.9))
    def seto(q):
        for i in range(900):
            x=R.random()*q.w;t=R.random();lim=.12+.1*math.sin(x*5.1)+.07*math.sin(x*13);y=lim+t*(q.h-lim);r=R.uniform(.025,.06);f=.55+.75*(1-t)*R.uniform(.7,1.1);c=tono(R.choice([(74,92,48),(86,104,56),(62,82,46),(98,112,62)]),f);q.d.ellipse([(x-r)*q.k,(y-r*.7)*q.k,(x+r)*q.k,(y+r*.7)*q.k],fill=c)
        for i in range(26):x=R.random()*q.w;y=R.uniform(.25,.7)*q.h;q.o(x,y,.02,.02,R.choice([(206,90,110,255),(232,228,214,255),(196,70,60,255)]),.03)
        q.r(0,q.h*.86,q.w,q.h*.14,(52,58,34,255))
    A=lambda t,s,f,c:l.aviso(t,s,f,c)
    B='Arial Bold.ttf'
    return [
     ('no_m0',2.9,2.8,batiente((142,58,46,255))),('no_m1',2.9,2.8,enrollable),('no_m2',3.2,2.6,tablilla((54,60,68,255))),('no_m3',2.9,2.8,batiente((44,92,68,255),1)),('no_m4',2.8,2.9,muelle),('no_m5',2.9,2.8,batiente((112,118,120,255),1)),('no_m6',2.9,2.8,batiente((40,72,112,255))),
     ('no_d0',.95,2.15,peatonal),('no_d1',1.7,2.3,acceso),
     ('no_w0',3.6,1.3,cuadricula),('no_w1',3.6,1.3,cinta(AL,None,5)),('no_w2',3.,.7,baja),('no_w3',2.9,.5,calados),('no_x0',.9,.9,rejilla),('no_x1',1.1,.6,cargue),
     ('no_a0',2.8,.6,A('ACEROS Y LÁMINAS','CORTE · DOBLEZ · FIGURADO',(34,56,104,255),(250,250,246,255))),('no_a1',2.8,.6,A('TORNILLERÍA INDUSTRIAL','PERNOS · TUERCAS · ANCLAJES',(214,172,44,255),(30,30,34,255))),
     ('no_a2',2.8,.6,A('REPUESTOS DIÉSEL','MOTORES · FILTROS · FRENOS',(168,38,34,255),(255,236,190,255))),('no_a3',2.8,.6,A('EMPAQUES Y CARTÓN','CAJAS POR MAYOR Y DETAL',(232,228,216,255),(40,92,60,255))),
     ('no_a4',2.8,.6,A('TORNO Y SOLDADURA','TALLER INDUSTRIAL',(40,44,48,255),(236,196,60,255))),('no_a5',2.8,.6,A('BODEGA 14','DISTRIBUCIÓN NACIONAL',(236,234,226,255),(30,50,96,255))),
     ('no_a6',2.8,.6,A('MADERAS Y TRIPLEX','AGLOMERADOS · CORTE A MEDIDA',(108,70,40,255),(250,236,200,255))),('no_a7',2.8,.6,A('FRUTAS POR MAYOR','DESPACHOS A TODA LA CIUDAD',(58,120,60,255),(255,246,190,255))),
     ('no_a8',2.8,.6,A('SE ARRIENDA BODEGA','INFORMES EN LA PORTERÍA',(244,214,50,255),(24,24,24,255))),('no_a9',2.8,.6,A('PLÁSTICOS Y EMPAQUES','FÁBRICA · PUNTO DE VENTA',(26,96,140,255),(255,255,255,255))),
     ('bno_g0',3.5,1.3,pieza('KRONO',(84,190,196,255),(40,96,170,255),(20,24,40,255),(120,60,140,255))),('bno_g1',3.5,1.3,pieza('NIKTO',(226,190,74,255),(204,84,52,255),(38,20,30,255),(96,150,110,255))),('bno_g2',3.5,1.3,pieza('SALEM',(206,210,214,255),(134,140,150,255),(22,22,26,255),(66,70,82,255))),('bno_g3',3.5,1.3,tag),
     ('no_p0',1.05,2.2,madera),('no_g0',2.6,2.2,gmadera),('no_g1',2.6,2.2,seccional),('no_h0',3.,1.25,persiana),('no_h1',3.,1.25,cinta((122,104,82,255),l.CR,4)),
     ('bno_c',2.6,.8,calado),('bno_s',2.6,.95,seto)]
