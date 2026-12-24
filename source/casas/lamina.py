"""Dibuja por código la lámina de carpintería popular: puertas, garajes, rejas, ventanas, tiendas y avisos.
Escribe dist/casas/carpinteria.webp y dist/casasPiezas.js (nombre -> [u0,v0,u1,v1,ancho,alto] en metros).
Todo es dibujo propio; ninguna foto entra aquí."""
import os,random,math
from PIL import Image,ImageDraw,ImageFont,ImageFilter
S=2;K=155*S;W=2048*S;H=256*S;R=random.Random(7)
raiz=os.path.join(os.path.dirname(__file__),'..','..','dist')
hoja=Image.new('RGBA',(W,H),(0,0,0,0));tabla={};cx=cy=fila=0
def pieza(n,w,h,f,k=None):
    global cx,cy,fila
    k=k or K;a,b=round(w*k),round(h*k);m=8*S
    if cx+a+m>W:cx=0;cy+=fila+m;fila=0
    assert cy+b<=H,n
    i=Image.new('RGBA',(a,b),(0,0,0,0));f(Lienzo(i,k,w,h));hoja.paste(i,(cx,cy))
    # Sangrado: repetir el borde para que los mipmaps no traigan el vacío.
    if n[0]!='b':
        for t in range(1,m//2):
            if cx+a+t<W:hoja.paste(i.crop((a-1,0,a,b)),(cx+a+t-1,cy))
            if cy+b+t<H:hoja.paste(i.crop((0,b-1,a,b)),(cx,cy+b+t-1))
    tabla[n]=[cx/W,1-(cy+b)/H,(cx+a)/W,1-cy/H,w,h];cx+=a+m;fila=max(fila,b)
class Lienzo:
    def __init__(s,i,k,w,h):s.i=i;s.k=k;s.w=w;s.h=h;s.d=ImageDraw.Draw(i)
    def r(s,x,y,w,h,c):
        a=x*s.k;b=y*s.k;s.d.rectangle([a,b,max(a,(x+w)*s.k-1),max(b,(y+h)*s.k-1)],fill=c)
    def l(s,p,c,g=.018):s.d.line([(x*s.k,y*s.k) for x,y in p],fill=c,width=max(1,round(g*s.k)),joint='curve')
    def o(s,x,y,a,b,c,g=.018,i=0,f=360):s.d.arc([(x-a)*s.k,(y-b)*s.k,(x+a)*s.k,(y+b)*s.k],i,f,fill=c,width=max(1,round(g*s.k)))
    def t(s,x,y,txt,alto,c,fuente='Arial Bold.ttf',ancho=None):
        f=ImageFont.truetype('/System/Library/Fonts/Supplemental/'+fuente,round(alto*s.k))
        if ancho:
            q=f.getlength(txt)
            if q>ancho*s.k:f=ImageFont.truetype(f.path,round(alto*s.k*ancho*s.k/q))
        s.d.text((x*s.k,y*s.k),txt,font=f,fill=c,anchor='mm')
BL=(232,232,226,255);SO=(176,178,174,255);NE=(38,40,42,255);VI=(44,50,54,255)
def tono(c,f):return tuple(min(255,max(0,round(v*f))) for v in c[:3])+(255,)
def vidrio(q,x,y,w,h,cortina=None,abierta=.0):
    # Penumbra; la cortina cuelga en pliegues, más oscura arriba; encima, el reflejo del cielo.
    n=24
    for j in range(n):
        f=j/n;q.r(x,y+h*f,w,h/n+.01,tono((58+30*(1-f),66+34*(1-f),74+40*(1-f)),.72))
    if cortina:
        p=0.
        while p<w:
            a=R.uniform(.03,.07);v=R.uniform(.5,.78)
            if not(abierta and w*(.5-abierta/2)<p<w*(.5+abierta/2)):
                for j in range(6):q.r(x+p,y+.02+(h-.02)*j/6,min(a,w-p),h/6+.01,tono(cortina,v*(.62+.4*min(1,(j+1)/4))))
            p+=a
    a=round(w*q.k);b=round(h*q.k);m=Image.new('L',(a,b),0);d=ImageDraw.Draw(m)
    for c,g,t in((R.uniform(.05,.3),R.uniform(.2,.34),70),(R.uniform(.5,.72),R.uniform(.08,.16),46)):
        d.polygon([(a*c,0),(a*(c+g),0),(a*(c+g)-b*.45,b),(a*c-b*.45,b)],fill=t)
    q.i.paste(Image.new('RGBA',(a,b),(188,208,226,255)),(round(x*q.k),round(y*q.k)),m.filter(ImageFilter.GaussianBlur(2)))
def marco(q,x,y,w,h,c=BL,g=.045):
    q.r(x,y,w,g,c);q.r(x,y+h-g,w,g,tono(c,.86));q.r(x,y,g,h,c);q.r(x+w-g,y,g,h,tono(c,.92))
def lamina(q,x,y,w,h,c=BL,paso=.09):
    q.r(x,y,w,h,c);k=x
    while k<x+w-.01:
        q.r(k,y,.012,h,tono(c,.66));q.r(k+.012,y,.012,h,tono(c,1.06));k+=paso
def barras(q,x,y,w,h,c=BL,paso=.11,g=.018):
    n=max(2,round(w/paso))
    for i in range(1,n):
        a=x+w*i/n;q.l([(a+.012,y),(a+.012,y+h)],(20,22,24,255),g);q.l([(a,y),(a,y+h)],c,g)
def chevron(q,x,y,w,h,c=BL):
    for i in range(7):
        a=y+h*i/6
        q.l([(x,a-h*.22),(x+w/2,a),(x+w,a-h*.22)],c,.02)
    for f in(.2,.5,.8):q.l([(x+w*f,y),(x+w*f,y+h)],c,.02)
def rombos(q,x,y,w,h,c=BL):
    n=max(2,round(w/.4))
    for i in range(n):
        a=x+w*i/n;b=w/n
        for f in(1,.62,.3):q.l([(a+b/2,y+h/2-h/2*f),(a+b/2+b/2*f,y+h/2),(a+b/2,y+h/2+h/2*f),(a+b/2-b/2*f,y+h/2),(a+b/2,y+h/2-h/2*f)],c,.017)
    barras(q,x,y,w,h,c,w/n,.02)
def sol(q,x,y,w,h,c=BL):
    X=x+w/2;Y=y+h
    for r in(.25,.55,.85):q.o(X,Y,w/2*r*1.1,h*r,c,.02,180,360)
    for i in range(1,8):
        a=math.pi*i/8;q.l([(X+w*.13*math.cos(a),Y-h*.22*math.sin(a)),(X+w*.6*math.cos(a),Y-h*1.0*math.sin(a))],c,.018)
def forja(q,x,y,w,h,c=BL):
    barras(q,x,y,w,h,c,.14,.016);n=max(1,round(w/.42))
    for i in range(n):
        X=x+w*(i+.5)/n;Y=y+h*.5
        q.o(X,Y-.11,.1,.11,c,.018);q.o(X,Y+.11,.1,.11,c,.018);q.o(X,Y,.05,.05,c,.02)
CR=(214,196,160);CB=(222,220,212);CV=(156,60,58);CG=(150,158,160)
def puerta(adorno,c=BL,zoc=.95,cort=CB):
    def f(q):
        q.r(0,0,q.w,q.h,c);x=.09;w=q.w-.18;y=.1;h=q.h-zoc-.12
        vidrio(q,x,y,w,h,cort);adorno(q,x,y,w,h,c);marco(q,x,y,w,h,c,.03);lamina(q,x,y+h+.05,w,zoc-.12,c,.085)
        marco(q,0,0,q.w,q.h,tono(c,.84),.04);q.r(q.w-.15,q.h*.52,.05,.12,(150,146,130,255));q.r(0,q.h-.04,q.w,.04,tono(c,.5))
    return f
def garaje(hojas,adorno,c=BL,zoc=1.0,cort=None):
    def f(q):
        q.r(0,0,q.w,q.h,tono(c,.9));b=q.w/hojas
        for i in range(hojas):
            x=i*b+.05;w=b-.1;y=.08;h=q.h-zoc-.1
            vidrio(q,x,y,w,h,cort);adorno(q,x,y,w,h,c);marco(q,x,y,w,h,c,.035);lamina(q,x,y+h+.04,w,zoc-.1,c,.1)
            q.r(i*b-.008,0,.016,q.h,tono(c,.45))
        marco(q,0,0,q.w,q.h,tono(c,.86),.045);q.r(q.w/hojas-.16,q.h*.56,.1,.05,(120,118,110,255));q.r(0,q.h-.03,q.w,.03,tono(c,.42))
    return f
def cuadros(q,x,y,w,h,c=BL):
    n=max(2,round(w/.21));m=max(2,round(h/.24))
    for i in range(1,n):q.r(x+w*i/n-.014,y,.028,h,c)
    for j in range(1,m):q.r(x,y+h*j/m-.014,w,.028,c)
def cortina(c,pinta=0):
    def f(q):
        n=round(q.h/.085)
        for i in range(n):
            y=q.h*i/n;b=q.h/n
            for j,v in enumerate((.62,.9,1.04,1.1,1.02,.94,.84)):q.r(0,y+b*j/7,q.w,b/7+.003,tono(c,v*R.uniform(.97,1.02)))
        for _ in range(26):
            x=R.random()*q.w;y=R.uniform(.4,1)*q.h;q.l([(x,y),(x+R.uniform(-.02,.02),min(q.h,y+R.uniform(.1,.6)))],tono(c,R.uniform(.7,.85)),.01)
        if pinta:
            a,b,txt=((30,30,34,255),(226,226,222,255),'KRAZE') if pinta==1 else ((150,34,60,255),(244,206,90,255),'SUR 7')
            f=ImageFont.truetype('/System/Library/Fonts/MarkerFelt.ttc',round(.78*q.k),index=1);m=Image.new('RGBA',q.i.size,(0,0,0,0));d=ImageDraw.Draw(m);X=q.w*.17*q.k
            for l in txt:d.text((X,(q.h*.62+R.uniform(-.09,.09))*q.k),l,font=f,fill=b,anchor='lm',stroke_width=round(.05*q.k),stroke_fill=a);X+=f.getlength(l)*.9
            q.i.alpha_composite(m.rotate(R.uniform(3,7),center=(q.w*q.k/2,q.h*.6*q.k),resample=Image.BICUBIC))
        q.r(0,0,q.w,.05,tono(c,.5));q.r(0,q.h-.07,q.w,.07,tono(c,.62));q.r(q.w/2-.1,q.h-.06,.2,.03,(40,40,40,255))
    return f
def ventana(partes,alza,cort,reja=None,c=BL,abierta=0):
    def f(q):
        vidrio(q,0,0,q.w,q.h,cort,abierta);t=sum(partes);x=0
        for p in partes:
            w=q.w*p/t;q.r(max(0,x-.02),0,.04,q.h,c);x+=w
        if alza:q.r(0,q.h*alza-.018,q.w,.036,c)
        if reja:reja(q,.03,.03,q.w-.06,q.h-.06,c)
        marco(q,0,0,q.w,q.h,c,.05);q.r(0,0,q.w,.012,(30,30,30,255))
    return f
def tienda(q):
    q.r(0,0,q.w,q.h,(34,30,28,255));C=[(214,54,44),(240,190,50),(60,130,72),(46,92,160),(236,232,220),(226,120,40),(150,60,120)]
    for j in range(5):
        y=.32+j*.36;q.r(.06,y+.27,q.w-.12,.03,(150,120,84,255));x=.09
        while x<q.w-.2:
            w=R.uniform(.05,.15);h=R.uniform(.12,.25);q.r(x,y+.27-h,w,h,tono(R.choice(C),R.uniform(.55,.95)));q.r(x,y+.27-h*.55,w,h*.2,tono((240,236,220),.8));x+=w+.012
    q.r(.12,q.h-.95,q.w-.24,.95,(120,132,134,255));q.r(.2,q.h-.86,q.w-.4,.6,(176,196,200,255))
    for i in range(9):q.r(.26+i*(q.w-.6)/9,q.h-.7,.17,.34,tono(R.choice(C),.9))
    barras(q,0,.06,q.w,q.h-1.05,(210,210,204,255),.16,.018);marco(q,0,0,q.w,q.h,(196,198,194,255),.06)
def vitrina(q):
    vidrio(q,0,0,q.w,q.h,None)
    for i in range(5):
        x=.36+i*(q.w-.72)/4;c=R.choice([(196,60,80),(70,110,170),(226,214,190),(90,140,110),(230,170,70)])
        q.d.polygon([(a*q.k,b*q.k) for a,b in((x-.1,q.h*.3),(x+.1,q.h*.3),(x+.24,q.h*.4),(x+.17,q.h*.46),(x+.13,q.h*.42),(x+.15,q.h*.68),(x-.15,q.h*.68),(x-.13,q.h*.42),(x-.17,q.h*.46),(x-.24,q.h*.4))],fill=tono(c,.72));q.l([(x,q.h*.3),(x,q.h*.2)],(150,150,146,255),.012)
    for f in(0,.5):q.r(q.w*f,0,.05,q.h,SO)
    q.r(.07,q.h*.2,q.w-.14,.02,(150,150,146,255));q.r(.07,q.h*.76,q.w-.14,.4,(112,104,96,255));marco(q,0,0,q.w,q.h,SO,.07);q.t(q.w*.5,.24,'PROMOCIÓN',.17,(250,226,90,255))
def baranda(t):
    def f(q):
        c=(236,236,230,255);q.r(0,0,q.w,.05,c);q.r(0,q.h-.06,q.w,.05,tono(c,.86))
        n=round(q.w/.13)
        for i in range(n+1):q.r(i*(q.w-.024)/n,0,.024,q.h,c)
        if t:
            m=round(q.w/.52)
            for i in range(m):X=q.w*(i+.5)/m;q.o(X,q.h*.5,.19,.26,c,.03);q.o(X,q.h*.5,.09,.13,c,.028)
    return f
def contador(q):
    q.r(0,0,q.w,q.h,(196,196,188,255))
    for i in(0,1):q.r(.05+i*.25,.06,.2,.28,(226,226,218,255));q.o(.15+i*.25,.17,.06,.06,(60,60,60,255),.012);q.r(.05+i*.25,.33,.2,.012,(110,110,104,255))
    marco(q,0,0,q.w,q.h,(150,150,144,255),.02)
def gas(q):
    q.r(0,0,q.w,q.h,(58,58,56,255));cuadros(q,0,0,q.w,q.h,BL);marco(q,0,0,q.w,q.h,BL,.03)
def tapa(q):# caja de contador de agua en el andén
    q.r(0,0,q.w,q.h,(120,116,108,255));q.r(.05,.05,q.w-.1,q.h-.1,(62,62,60,255));marco(q,.05,.05,q.w-.1,q.h-.1,(92,90,86,255),.02)
    for i in range(6):q.r(.1,.09+i*.045,q.w-.2,.014,(96,94,90,255))
    q.r(q.w/2-.05,q.h/2-.025,.1,.05,(36,36,36,255))
def arco(q,x,y,w,h,c=BL):# reja blanca de medio punto, la de los ventanales azules
    n=max(1,round(w/.55));b=w/n
    for i in range(n):
        a=x+i*b;q.o(a+b/2,y+h*.34,b*.36,h*.24,c,.03,180,360);q.l([(a+b*.14,y+h*.34),(a+b*.14,y+h)],c,.026);q.l([(a+b*.86,y+h*.34),(a+b*.86,y+h)],c,.026);q.l([(a+b/2,y+h*.1),(a+b/2,y+h)],c,.018)
        q.o(a+b/2,y+h*.62,b*.16,b*.16,c,.022)
    for f in(.34,.8):q.l([(x,y+h*f),(x+w,y+h*f)],c,.022)
def azul(f):# vidrio con película azul
    def g(q):
        vidrio(q,0,0,q.w,q.h,(120,150,190),.3);q.i.alpha_composite(Image.new('RGBA',q.i.size,(28,72,150,120)));f(q,.03,.03,q.w-.06,q.h-.06,BL)
        for k in range(1,round(q.w/1.1)):q.r(k*1.1-.02,0,.04,q.h,BL)
        marco(q,0,0,q.w,q.h,BL,.055)
    return g
def grafiti(txt,b,a,brillo):# letra gruesa sobre fondo transparente, para muros ciegos
    def g(q):
        F='/System/Library/Fonts/MarkerFelt.ttc';e=ImageFont.truetype(F,round(q.k),index=1);n=sum(e.getlength(c) for c in txt)*.86/q.k;z=min(1.05,(q.w-.6)/n);e=ImageFont.truetype(F,round(z*q.k),index=1)
        m=Image.new('RGBA',q.i.size,(0,0,0,0));d=ImageDraw.Draw(m);x=(q.w-n*z)/2*q.k;P=[]
        for c in txt:P.append((x,(q.h*.55+R.uniform(-.09,.09))*q.k,c));x+=e.getlength(c)*.86
        for o,w,c in((.06,.1,a),(0,.05,a),(0,0,b)):
            for X,Y,h in P:d.text((X+o*q.k,Y+o*q.k),h,font=e,fill=c,anchor='lm',stroke_width=round(w*q.k),stroke_fill=c)
        for X,Y,h in P:d.line([(X+.12*q.k,Y-.2*z*q.k),(X+.2*q.k,Y-.27*z*q.k)],fill=brillo,width=round(.03*q.k))
        q.i.alpha_composite(m.rotate(R.uniform(2,6),resample=Image.BICUBIC))
    return g
def macizo(q):# hojas de lámina lisa con una ranura de vidrio
    q.r(0,0,q.w,q.h,BL);b=q.w/3
    for i in range(3):
        x=i*b+.06;w=b-.12;q.r(x,.08,w,q.h-.16,tono(BL,1.02));marco(q,x,.08,w,q.h-.16,tono(BL,.8),.02)
        for k in(.3,.62):vidrio(q,x+w*k-.05,.3,.11,.8);marco(q,x+w*k-.05,.3,.11,.8,tono(BL,.7),.012)
        q.r(x+.05,q.h*.62,w-.1,.015,tono(BL,.7));q.r(i*b-.01,0,.02,q.h,tono(BL,.42))
    marco(q,0,0,q.w,q.h,tono(BL,.84),.045)
def letrero(txt,f,c):# banderola perpendicular, de arriba abajo
    def g(q):
        q.r(0,0,q.w,q.h,f);marco(q,0,0,q.w,q.h,tono(f,.65),.025);n=len(txt)
        for i,l in enumerate(txt):q.t(q.w/2,q.h*(i+.62)/(n+.25),l,min(.3,q.h/n*.82),c)
    return g
def aviso(txt,sub,f,c,fuente='Arial Bold.ttf'):
    def g(q):
        q.r(0,0,q.w,q.h,f);marco(q,0,0,q.w,q.h,tono(f,.7),.03);q.t(q.w/2,q.h*(.42 if sub else .5),txt,.34,c,fuente,q.w-.3)
        if sub:q.t(q.w/2,q.h*.8,sub,.12,c,'Arial Bold.ttf',q.w-.3)
    return g
MA=(112,78,54,255);AZ=(58,92,140,255);GR=(120,126,128,255)
pendientes=[]
for n,w,h,f in[
 ('p0',.95,2.15,puerta(barras)),('p1',.95,2.15,puerta(chevron)),('p2',.95,2.15,puerta(sol)),('p3',.95,2.15,puerta(forja,MA,1.0,CR)),('p4',.95,2.15,puerta(cuadros,GR,1.1)),
 ('g0',2.7,2.2,garaje(3,barras)),('g1',2.7,2.2,garaje(3,cuadros)),('g2',2.7,2.2,garaje(4,chevron,BL,.95)),('g3',2.7,2.2,garaje(2,barras,GR,1.55)),('g4',2.7,2.2,garaje(3,rombos,MA,1.0)),
 ('c0',2.7,2.3,cortina((168,172,172))),('c1',2.7,2.3,cortina((150,154,156),1)),('c2',2.7,2.3,cortina((86,110,140))),('c3',2.7,2.3,cortina((172,172,168),2)),
 ('v0',1.5,1.35,ventana((1,1,1),0,CB,barras)),('v1',1.5,1.35,ventana((1,1),0,CR,rombos)),('v2',1.5,1.35,ventana((1,1),0,CV,forja)),
 ('u0',3.3,1.55,ventana((1,1.7,.5,1),.24,CR,None,BL,.0)),('u1',3.3,1.55,ventana((1,1,1,1),.0,CB,None,BL,.3)),('u2',3.3,1.55,ventana((.7,1.6,.7),.26,(120,96,76),None,(196,198,198,255),0)),('u3',3.3,1.55,ventana((1,1,1),.2,CB,forja)),
 ('s0',1.4,1.4,ventana((1,1),.25,CR)),('s1',1.4,1.4,ventana((1,1),0,CB,None,BL,.35)),('s2',1.4,1.4,ventana((1,1),.25,CG,None,(70,62,56,255))),
 ('t0',2.7,2.3,tienda),('t1',2.7,2.3,vitrina),('m0',.52,.42,contador),('m1',.45,.45,gas),
 ('k0',.6,.45,tapa),('b0',2.6,.9,baranda(0)),('b1',2.6,.9,baranda(1)),
 ('a0',2.8,.62,aviso('TIENDA DOÑA ROSA','CERVEZA · GASEOSAS · MINUTOS',(206,42,40,255),(255,240,210,255))),('a1',2.8,.62,aviso('PANADERÍA','PAN CALIENTE A TODA HORA',(246,196,52,255),(150,32,24,255))),
 ('a2',2.8,.62,aviso('Peluquería Yuli','DAMAS · CABALLEROS · NIÑOS',(190,60,130,255),(255,250,250,255),'Georgia Bold Italic.ttf')),('a3',2.8,.62,aviso('FERRETERÍA','PINTURAS · ELÉCTRICOS · PLOMERÍA',(30,70,140,255),(255,220,60,255))),
 ('a4',2.8,.62,aviso('PAPELERÍA','FOTOCOPIAS · INTERNET · RECARGAS',(40,130,90,255),(255,255,255,255))),('g5',2.7,2.2,macizo),('p5',.95,2.15,puerta(rombos,(74,62,54,255),1.0)),('p6',.95,2.15,puerta(cuadros,(46,46,48,255),1.0)),('g6',2.7,2.2,garaje(3,cuadros,(104,90,70,255),.95)),('g7',2.7,2.2,garaje(3,rombos,(66,56,50,255),1.0)),('u4',3.3,1.55,azul(arco)),('s3',1.4,1.4,azul(arco)),('v3',1.5,1.35,azul(barras)),('bq0',3.4,1.45,grafiti('TOXIK',(70,170,196,255),(24,26,40,255),(240,250,250,255))),('bq1',3.4,1.45,grafiti('ZURDO',(228,112,60,255),(60,24,70,255),(255,236,190,255))),('bq2',3.4,1.45,grafiti('MAFE',(196,204,210,255),(30,30,34,255),(255,255,255,255))),('c4',3.6,3.4,cortina((150,156,158))),('c5',3.6,3.4,cortina((70,96,120))),
 ('a6',2.8,.62,aviso('MISCELÁNEA LUZ','DULCES · JUGUETES · PIÑATERÍA',(236,226,200,255),(170,30,90,255))),('a7',2.8,.62,aviso('MONTALLANTAS','ACEITES · FRENOS · 24 HORAS',(28,30,34,255),(250,206,40,255))),
 ('a8',2.8,.62,aviso('CARNES EL LLANERO','RES · CERDO · POLLO',(250,250,244,255),(190,24,30,255))),('a9',2.8,.62,aviso('DROGUERÍA','INYECTOLOGÍA · DOMICILIOS',(20,120,70,255),(255,255,255,255))),
 ('a10',2.8,.62,aviso('FRUVER LA COSECHA','FRUTAS Y VERDURAS FRESCAS',(120,180,50,255),(255,255,255,255))),('a11',2.8,.62,aviso('MODA JIREH','ROPA PARA TODA LA FAMILIA',(90,40,120,255),(255,220,240,255),'Georgia Bold Italic.ttf')),
 ('a12',2.8,.62,aviso('CELULARES','REPARACIÓN · ACCESORIOS',(20,60,170,255),(255,255,255,255))),('a13',2.8,.62,aviso('SE ARRIENDA','APARTAMENTO · INFORMES AQUÍ',(250,220,40,255),(20,20,20,255))),
 ('n0',.55,1.7,letrero('PAN',(246,196,52,255),(150,32,24,255))),('n1',.55,1.7,letrero('FOTO',(210,50,40,255),(255,230,90,255))),('n2',.55,1.7,letrero('HOTEL',(30,60,140,255),(255,255,255,255))),('n3',.55,1.7,letrero('POLLO',(230,110,30,255),(255,250,220,255))),
 ('a5',2.8,.62,aviso('ASADERO','POLLO · ALMUERZOS',(220,90,30,255),(255,246,200,255)))]:pendientes.append((n,w,h,f))
def hacer(fam,lista):
    """Dibuja una hoja. fam '' es la común; las demás, '-nombre', salen de familias/<nombre>_piezas.py."""
    global hoja,H,cx,cy,fila
    lista=sorted(lista,key=lambda q:-q[2]);x=y=f=0;m=8*S
    for _,w,h,_ in lista:
        a,b=round(w*K),round(h*K)
        if x+a+m>W:x=0;y+=f+m;f=0
        x+=a+m;f=max(f,b)
    H=-(-(y+f)//(256*S))*256*S;hoja=Image.new('RGBA',(W,H),(0,0,0,0));cx=cy=fila=0;antes=set(tabla)
    for q in lista:
        assert q[0] not in tabla,'Pieza repetida: '+q[0]
        pieza(*q)
    # Suciedad ligera en todo lo opaco para que no se vea de plástico.
    ruido=Image.effect_noise((W//5,H//5),18).resize((W,H),Image.BICUBIC).convert('L');px=Image.merge('RGB',[ruido]*3)
    rgb=ImageChops.multiply(hoja.convert('RGB'),px.point(lambda v:min(255,v//3+196)));a=hoja.getchannel('A')
    # Color de baranda bajo lo transparente: evita bordes negros al filtrar.
    rgb=Image.composite(rgb,Image.new('RGB',(W,H),(214,214,208)),a);rgb.putalpha(a);fin=rgb.resize((W//S,H//S),Image.LANCZOS)
    os.makedirs(raiz+'/casas',exist_ok=True);r=f'{raiz}/casas/carpinteria{fam}.webp';fin.save(r,quality=88,method=6)
    if fam:
        for n in set(tabla)-antes:tabla[n].append(fam)
    print('lámina',fam or 'común',len(lista),'piezas',fin.size,os.path.getsize(r)//1024,'KB');v=Image.new('RGB',fin.size,(90,110,130));v.paste(fin,(0,0),fin);v.save(f'/tmp/lamina{fam}.jpg',quality=86)
if __name__=='__main__':
    from PIL import ImageChops
    import glob,importlib.util,sys
    # Uso: lamina.py [familia...]: sin nombres, todas. La común siempre se recalcula para tener su tabla.
    hacer('',pendientes)
    for p in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)),'familias','*_piezas.py'))):
        n=os.path.basename(p)[:-10];e=importlib.util.spec_from_file_location(n,p);M=importlib.util.module_from_spec(e);e.loader.exec_module(M);R.seed(n);hacer('-'+n,M.piezas(sys.modules['__main__']))
    f=lambda t:'['+','.join(f"'{v}'" if isinstance(v,str) else f'{v:.5g}' for v in t)+']'
    open(raiz+'/casasPiezas.js','w').write('// Lo escribe source/casas/lamina.py: nombre -> [u0,v0,u1,v1,ancho,alto,familia].\nexport const piezas={\n'+',\n'.join(f" {n}:{f(t)}" for n,t in tabla.items())+'\n}\n')
