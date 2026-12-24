"""Lámina de la cabina: tablero fijo, telas, tapete, forro de puerta y rótulos. python cabina.py salida.png"""
import json, sys, random, math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
S=3;random.seed(7)
R=json.loads((Path(__file__).parent/'atlas.json').read_text())
hoja=Image.new('RGB',(1024,1024),(128,128,128))
def letra(t,n=True):
    for f in (['/System/Library/Fonts/Supplemental/Arial Bold.ttf'] if n else ['/System/Library/Fonts/Supplemental/Arial.ttf']):
        try:return ImageFont.truetype(f,round(t*S))
        except OSError:pass
    return ImageFont.load_default(round(t*S))
class Zona:
    def __init__(z,n,fondo):
        z.n=n;z.x,z.y,z.w,z.h=R[n];z.i=Image.new('RGB',(z.w*S,z.h*S),fondo);z.d=ImageDraw.Draw(z.i)
    def caja(z,x,y,w,h,c,r=0,b=None,g=1):z.d.rounded_rectangle([x*S,y*S,(x+w)*S,(y+h)*S],r*S,c,b,round(g*S))
    def linea(z,p,c,g=1):z.d.line([(x*S,y*S) for x,y in p],c,round(g*S),joint='curve')
    def disco(z,x,y,r,c=None,b=None,g=1):z.d.ellipse([(x-r)*S,(y-r)*S,(x+r)*S,(y+r)*S],c,b,round(g*S))
    def texto(z,x,y,t,s=8,c=(222,226,226),a='mm',n=True):z.d.text((x*S,y*S),t,c,letra(s,n),a)
    def grano(z,k,desenfoque=0):
        r=Image.effect_noise(z.i.size,k*2.2).convert('L')
        if desenfoque:r=r.filter(ImageFilter.GaussianBlur(desenfoque*S))
        z.i=ImageChops.add(z.i,Image.merge('RGB',(r,r,r)),1,-128);z.d=ImageDraw.Draw(z.i)
    def fin(z,borde=4):
        i=z.i.resize((z.w,z.h),Image.LANCZOS)
        # Repetir el borde alrededor: los mipmaps no mezclan zonas vecinas.
        for k in range(3,0,-1):hoja.paste(i.resize((z.w+2*k,z.h+2*k)),(z.x-k,z.y-k))
        hoja.paste(i,(z.x,z.y))
def tornillo(z,x,y,r=3):
    z.disco(x,y,r,(58,61,63),(24,25,26),.7);a=random.random()*3;z.linea([(x-r*.7*math.cos(a),y-r*.7*math.sin(a)),(x+r*.7*math.cos(a),y+r*.7*math.sin(a))],(18,18,19),.8)
def reloj(z,x,y,r,titulo,marcas,arcos=(),aguja=None,desde=-135,hasta=135,sub=''):
    z.disco(x,y,r,(9,10,12),(70,74,77),2)
    for a,b,c in arcos:z.d.arc([(x-r+5)*S,(y-r+5)*S,(x+r-5)*S,(y+r-5)*S],a-90,b-90,c,round(3.2*S))
    for i,m in enumerate(marcas):
        t=math.radians(desde+(hasta-desde)*i/max(1,len(marcas)-1));s,c=math.sin(t),-math.cos(t)
        z.linea([(x+s*(r-4),y+c*(r-4)),(x+s*(r-10),y+c*(r-10))],(230,233,233),1.3)
        if m:z.texto(x+s*(r-17),y+c*(r-17),m,r*.21)
    z.texto(x,y+r*.36,titulo,r*.20,(176,184,186))
    if sub:z.texto(x,y+r*.60,sub,r*.15,(140,148,150))
    if aguja is not None:
        t=math.radians(aguja);s,c=math.sin(t),-math.cos(t);z.linea([(x-s*r*.18,y-c*r*.18),(x+s*r*.70,y+c*r*.70)],(245,245,242),2.4);z.disco(x,y,r*.10,(40,42,44))
PANEL=(46,49,52)
# Tablero derecho: 0,32 × 0,235 m a 1500 px/m. Reloj de temperatura, horas, guantera y advertencias.
z=Zona('derecha',PANEL);z.grano(5,.6)
reloj(z,82,70,46,'EGT',['','','','',''],[(30,80,(60,170,80))],38,sub='25°F/DIV')
reloj(z,196,70,46,'VACÍO',['3','4','5','6','7'],[(-34,34,(60,170,80))],4,sub='IN HG')
reloj(z,82,176,46,'RELOJ',['12','','','3','','','6','','','9','',''],[],62,0,330)
z.caja(150,132,92,62,(14,15,17),4,(66,70,72),1.4);z.texto(196,146,'HORÓMETRO',8,(170,176,178))
for k,c in enumerate('41873'):z.caja(160+k*15,158,13,20,(235,235,228) if k==4 else (6,6,7),1);z.texto(166.5+k*15,168,c,14,(20,20,20) if k==4 else (238,238,232))
z.caja(262,22,204,176,(40,43,46),6,(18,19,20),1.6);z.caja(268,28,192,164,(50,53,56),5,(30,32,34),1);z.caja(344,36,40,12,(18,19,20),3);z.disco(364,42,3,(150,152,152))
z.caja(288,96,152,58,(222,220,208),3);
for k,(t,s) in enumerate([('MANIOBRAS PERMITIDAS',9),('CATEGORÍA NORMAL · SIN ACROBACIAS',6.4),('BARRENAS PROHIBIDAS',7.6),('MASA MÁXIMA 1.111 KG',7.6)]):z.texto(364,106+k*13,t,s,(28,28,30))
z.caja(20,238,222,100,(38,41,43),4,(22,23,24),1.2);z.texto(131,250,'LISTA ANTES DE DESPEGAR',9.5,(236,214,120))
for k,t in enumerate(['CONTROLES .......... LIBRES','COMBUSTIBLE .......... AMBOS','MEZCLA .......... RICA','COMPENSADOR .......... DESPEGUE','FLAPS .......... 0° A 10°','PUERTAS .......... CERRADAS']):z.texto(30,265+k*12,t,8.2,(214,218,218),'lm',False)
z.caja(262,210,204,128,(30,32,34),4,(66,70,72),1.4)
z.texto(364,224,'HK-5180-G',15,(236,238,236));z.texto(364,244,'VELOCIDADES · NUDOS',8,(236,214,120))
for k,(a,b) in enumerate([('Vr','55'),('Vy','74'),('Va','99'),('Vno','129'),('Vne','163'),('Vfe','85')]):z.texto(286+(k%3)*66,268+(k//3)*32,a,9,(150,158,160),'lm');z.texto(312+(k%3)*66,268+(k//3)*32,b,13,(238,240,238),'lm')
for x,y in [(10,10),(470,10),(10,342),(470,342),(250,10),(250,342)]:tornillo(z,x,y,4)
z.fin()
# Tablero bajo: 0,98 m de ancho, y de 1,165 a 1,352. Interruptores, mandos y fusibles.
z=Zona('bajo',PANEL);z.grano(5,.6);K=1020/.98
X=lambda x:(x+.49)*K
Y=lambda y:(1.352-y)*K
z.linea([(0,Y(1.262)),(1020,Y(1.262))],(26,28,29),1.6)
def rot(x,y,t,s=7.5,c=(226,230,230)):z.texto(X(x),Y(y),t,s,c)
z.disco(X(-.462),Y(1.215),17,(24,25,27),(90,94,96),1.6)
for k,t in enumerate(['OFF','R','L','BOTH','START']):
    a=math.radians(-70+k*42);z.texto(X(-.462)+27*math.sin(a),Y(1.215)-26*math.cos(a),t,6.2)
rot(-.402,1.250,'MASTER',7);rot(-.402,1.178,'ALT  BAT',6)
for k,t in enumerate(['BOMBA','FARO','ATERR.','RODAJE','NAV','ESTROB','PITOT']):rot(-.350+k*.030,1.250,t,5.6);z.caja(X(-.350+k*.030)-9,Y(1.215)-19,18,38,(14,15,16),2)
z.caja(X(-.402)-20,Y(1.215)-19,40,38,(14,15,16),2)
rot(-.062,1.250,'AIRE CARB.',6);rot(.020,1.253,'GAS',9);rot(.105,1.253,'MEZCLA',9);rot(.020,1.180,'EMPUJE: ABRIR',5.4);rot(.105,1.180,'HALE: CORTAR',5.4,(240,150,140))
z.caja(X(.186)-8,Y(1.245),16,72,(12,13,14),4);rot(.186,1.256,'FLAPS',8)
for k,t in enumerate(['0°','10°','20°','30°']):z.texto(X(.186)+26,Y(1.238)+k*18,t,7.5);z.linea([(X(.186)+10,Y(1.238)+k*18),(X(.186)+16,Y(1.238)+k*18)],(226,230,230),1.2)
z.caja(X(.240),Y(1.256),X(.482)-X(.240),Y(1.172)-Y(1.256),(34,36,38),3,(20,21,22),1.2)
for f in range(2):
    for k,t in enumerate([['ALT','AVN1','AVN2','LUZ','NAV','FLAP','INST','BOMBA'],['PITOT','RODAJE','ATERR','ESTR','RADIO1','RADIO2','XPDR','GPS']][f]):rot(.259+k*.0292,1.249-f*.042,t,5)
for x,t in [(-.41,''),(-.30,''),(.30,''),(.41,'')]:z.caja(X(x)-30,Y(1.306)-4,60,8,(30,32,33),3)
for y in (1.338,1.176):
    for x in (-.482,-.13,.150,.482):tornillo(z,X(x),Y(y),4)
z.texto(X(.32),Y(1.318),'TOMA 12 V',6);z.disco(X(.32),Y(1.290),12,(12,12,13),(96,100,102),2);z.disco(X(.40),Y(1.290),8,(12,12,13),(96,100,102),2);z.disco(X(.425),Y(1.290),8,(12,12,13),(96,100,102),2);z.texto(X(.412),Y(1.318),'AUDÍFONOS',6)
# Desgaste junto a los mandos.
v=Image.new('L',z.i.size,0);dv=ImageDraw.Draw(v)
for _ in range(260):
    x=X(random.choice([-.40,-.30,.02,.10,.186])+random.gauss(0,.03))*S;y=Y(1.215+random.gauss(0,.022))*S;dv.line([x,y,x+random.gauss(0,16),y+random.gauss(0,6)],random.randint(20,70),1)
z.i.paste((120,124,126),(0,0),v);z.d=ImageDraw.Draw(z.i)
z.fin()
# Tela de las sillas con canales cosidos.
z=Zona('tela',(118,112,102));z.grano(16,.25);z.grano(10,1.6)
for x in (40,83,126,169,212):
    for k in range(-7,8):z.linea([(x+k*.8,0),(x+k*.8,252)],tuple(int(v*(.60+.40*abs(k)/7)) for v in (118,112,102)),1) if abs(k)<4 else None
    for y in range(2,252,7):z.linea([(x-2.4,y),(x-2.4,y+4)],(176,168,152),1)
z.caja(0,0,252,14,(70,64,58));z.caja(0,238,252,14,(70,64,58));z.linea([(0,16),(252,16)],(176,168,152),1);z.linea([(0,236),(252,236)],(176,168,152),1)
z.fin()
z=Zona('vinilo',(150,150,150));z.grano(14,.5);z.grano(12,.2);z.fin()
z=Zona('goma',(128,128,128));z.grano(8,.3)
for x in range(6,126,12):z.linea([(x,0),(x,120)],(70,70,70),4)
z.fin()
z=Zona('tapete',(120,120,120));z.grano(46,.35);z.grano(20,2);z.fin()
z=Zona('techo',(206,203,196));z.grano(9,.35);z.grano(6,1.4);z.fin()
# Forro de la puerta: z de -0,86 a 0,17 (izquierda a derecha), y de 0,74 a 1,44.
z=Zona('puerta',(134,128,118));z.grano(7,.5)
z.caja(8,8,350,236,(134,128,118),12,(94,89,82),1.6);z.caja(20,20,326,92,(92,88,82),10,(70,66,61),1.4)
for x in range(24,344,6):z.linea([(x,18),(x+3.4,18)],(178,170,156),.9);z.linea([(x,115),(x+3.4,115)],(178,170,156),.9)
z.caja(30,150,190,78,(110,105,97),8,(72,68,63),2);z.linea([(30,158),(220,158)],(66,62,57),3)
z.caja(262,172,72,54,(38,38,39),6,(70,68,64),1.4)
for y in range(180,222,6):
    for x in range(270,330,6):z.disco(x,y,1.3,(10,10,11))
z.fin()
# Rosa de la brújula, de 0 a 360 hacia la izquierda.
z=Zona('brujula',(12,13,14))
for g in range(0,360,5):
    x=1020*(1-g/360);z.linea([(x,42),(x,28 if g%10==0 else 34)],(236,238,234),1.6)
    if g%30==0:
        t={0:'N',90:'E',180:'S',270:'W'}.get(g,str(g//10))
        for q in (x,x-1020,x+1020):z.texto(q,14,t,22,(250,206,96) if len(t)==1 and t in 'NESW' else (240,242,238))
z.fin()
z=Zona('cinturon',(44,46,50));
for y in range(0,120,3):z.linea([(0,y),(60,y+8)],(60,62,67),1)
z.linea([(8,0),(8,120)],(74,76,82),1.4);z.linea([(52,0),(52,120)],(74,76,82),1.4);z.fin()
z=Zona('caja',(30,31,33));z.grano(8,.4);z.fin()
z=Zona('rotulos',(28,30,32))
z.caja(4,4,160,52,(206,24,24),3);z.texto(84,20,'SALIDA',20,(255,255,255));z.texto(84,42,'EMPUJE Y ABRA',11,(255,255,255))
z.caja(172,4,172,52,(226,224,212),3);z.texto(258,18,'NO FUMAR',15,(30,30,32));z.texto(258,40,'ABROCHE EL CINTURÓN',11,(30,30,32))
z.caja(4,64,160,52,(18,19,20),3);z.texto(84,78,'COMBUSTIBLE',12);z.texto(84,98,'IZQ · AMBOS · DER',12,(236,214,120))
z.caja(172,64,172,52,(18,19,20),3);z.texto(258,78,'COMPENSADOR',12);z.texto(258,98,'NARIZ ABAJO / ARRIBA',10,(236,214,120));z.fin()
z=Zona('sello',(24,25,27));z.caja(10,14,90,82,(38,40,42),8,(80,84,86),1.4);z.texto(55,40,'SABANA',17,(222,226,226));z.texto(55,66,'180',24,(236,190,60));z.fin()
z=Zona('extintor',(186,22,24));z.caja(8,30,44,50,(236,234,226),2);z.texto(30,46,'EXTINTOR',8,(186,22,24));z.texto(30,62,'ABC',12,(30,30,32));z.fin()
z=Zona('lona',(96,92,84));z.grano(10,.5);z.fin()
z=Zona('blanco',(255,255,255));z.fin()
z=Zona('pantalon',(150,150,150));z.grano(12,.3)
for k in range(-120,240,5):z.linea([(k,0),(k+120,120)],(134,134,134),1.2)
z.fin()
z=Zona('camisa',(240,241,242));z.grano(3,1.2);z.fin()
z=Zona('parasol',(74,74,72));z.grano(9,.4);z.caja(6,6,228,108,(74,74,72),8,(52,52,50),2);z.caja(60,34,120,52,(222,220,208),2)
for k,t in enumerate(['EMERGENCIA','FALLA DE MOTOR: 65 KT','CAMPO · COMBUSTIBLE · MEZCLA','RADIO 121.5']):z.texto(120,43+k*11.5,t,(7.6 if k!=2 else 6.4) if k else 9.5,(170,22,22) if not k else (28,28,30))
z.fin()
hoja.save(sys.argv[1])
