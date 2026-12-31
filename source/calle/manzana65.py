"""Manzana de la 65. Dibujo original en píxeles, sin entradas fotográficas."""
from pathlib import Path
import math, random
from PIL import Image, ImageDraw, ImageFont

destino=Path(__file__).resolve().parents[2]/'dist/calle/manzana65.webp'
r=random.Random(65172)
blanco='#fffdf3'
oro='#ffdb48'
rojo='#d32124'
negro='#17191f'
azul='#183d77'
atlas=Image.new('RGBA',(2048,1536))
def tinta(texto,x,y,w,h,color=blanco,fuente='arialbd',borde=0):
    f=ImageFont.truetype(fuente+'.ttf',100)
    a,b,c,e=f.getbbox(texto,stroke_width=borde)
    tmp=Image.new('RGBA',(c-a,e-b))
    ImageDraw.Draw(tmp).text((-a,-b),texto,color,font=f,stroke_width=borde,stroke_fill=negro)
    tmp=tmp.resize((w,h),Image.Resampling.LANCZOS)
    im.alpha_composite(tmp,(int(x-w/2),int(y-h/2)))
def auto(x,y,c):
    d.polygon([(x,y),(x+14,y-6),(x+41,y-31),(x+91,y-33),(x+125,y-9),(x+158,y-4),(x+160,y+15),(x,y+15)],fill=c)
    d.polygon([(x+26,y-6),(x+45,y-27),(x+88,y-28),(x+115,y-7)],fill='#2a3940')
    d.line((x+72,y-31,x+71,y-5),fill=c,width=5)
    for u in (31,124):
        for rad,v in [(16,negro),(9,'#aabbc1'),(4,'#484953')]:
            d.ellipse((x+u-rad,y+15-rad,x+u+rad,y+15+rad),v)
def aro(x,y,R):
    for f,c in [(1,negro),(.88,'#828484'),(.79,'#272832'),(.49,'#586275'),(.31,'#18171e'),(.19,'#909697')]:
        a=R*f
        d.ellipse((x-a,y-a,x+a,y+a),c)
def base(c):
    global im,d
    im=Image.new('RGBA',(512,128),c)
    d=ImageDraw.Draw(im)
def fin(i):
    # Margen de seguridad para el filtrado de mipmaps.
    atlas.paste(im.resize((502,118),Image.Resampling.LANCZOS),(i%4*512+5,i//4*128+5))
def rotulo(i,c,t,s='',fg=blanco,fg2=oro,fuente='arialbd'):
    base(c)
    if s:
        tinta(t,256,44,466,52,fg,fuente)
        tinta(s,256,94,424,23,fg2)
    else:tinta(t,256,64,448,74,fg,fuente)
    fin(i)
rotulo(0,negro,'INTER RAPIDÍSIMO',fuente='arialbi')
base('#0a5935')
d.ellipse((9,6,123,120),outline='#d1eb97',width=5)
tinta('S',66,63,73,78,blanco,'arialbi')
tinta('Servientrega',315,62,365,67)
fin(1)
base('#2c2d2b')
d.polygon([(32,127),(235,0),(512,0),(512,128)],'#c5b365')
tinta('SERVICIO AUTOMOTRIZ',280,21,277,14)
tinta('MANRIQUE',255,62,419,50,blanco,'arialbi',4)
tinta('MECÁNICA  •  INYECCIÓN  •  FRENOS',255,105,425,15,negro)
fin(2)
rotulo(3,'#961729','AUTOTURBO','MECÁNICA  AUTOMOTRIZ',fuente='arialbi')
base('#19181e')
d.line((82,98,423,37),rojo,10)
tinta('SP Tuning',256,63,402,95,blanco,'segoesc')
fin(4)
rotulo(5,'#211f21','Tapicería','Y DISEÑO',blanco,'#f98679','segoesc')
rotulo(6,'#2e3e79','LABORATORIO DIÉSEL ÁVILA','BOMBAS  •  INYECTORES  •  TURBOS',oro)
rotulo(7,'#a79d74','MECÁNICA  EXPRESS','Alineación   •   Cambio de aceite',blanco,blanco)
base('#e1e1d9')
aro(56,56,40);aro(455,56,40)
tinta('M Y M',255,27,178,32,negro)
tinta('COMPRESORES',255,61,274,25,negro)
tinta('VENTA  •  MANTENIMIENTO  •  REPARACIÓN',256,93,445,16,negro)
d.rectangle((0,108,512,128),negro);tinta('EQUIPOS   Y   HERRAMIENTAS',254,118,351,12)
fin(8)
base('#303434');auto(9,59,'#f5f2dc')
tinta('LUBRICANTES',334,27,283,32)
tinta('& LAVADERO',334,65,264,32)
tinta('Auto lavado   •   Polichado   •   Moto lavado',250,108,463,15,oro)
fin(9)
rotulo(10,'#387eb0','LUBRICENTRO UNIVERSAL','CAMBIO DE ACEITE',blanco,oro)
rotulo(11,'#2169c2','Cambio de aceite y filtros','Diésel, gas y gasolina',blanco,blanco)
rotulo(12,'#c0ce61','Fusión','CAFÉ',negro,'#414f32','segoesc')
base('#302421')
for k in range(4):d.rectangle((9,32*k,25,32*k+32),[rojo,oro][k%2])
tinta('Panadería  •  Pastelería',216,18,314,19)
tinta('PANES & SABORES',221,62,341,44)
tinta('Cafetería  •  Restaurante',225,105,281,20)
for x,y in [(420,43),(456,24),(485,40)]:d.ellipse((x-17,y-17,x+17,y+17),blanco)
d.rectangle((424,44,479,70),blanco)
d.ellipse((427,69,476,116),'#e3a47d')
fin(13)
rotulo(14,'#41191e','Panes & Sabores','GRAN  REINAUGURACIÓN',blanco,blanco,'segoesc')
rotulo(15,'#69594c','MOTO  LAVADO',fuente='arialbi')
base('#23262b')
tinta('speed',243,43,418,68,'#dedcce','arialbi')
tinta('HELMETS',310,98,265,32,'#f93938','arialbi')
fin(16)
rotulo(17,'#bd343d','ACERO  PRINOX','Barandales   •   Estructuras   •   Divisiones',blanco,blanco)
base('#f7f3ee');d.line([(74,43),(158,40),(207,15),(310,15),(356,36),(443,40)],rojo,3)
tinta('MECANIC AL',256,68,320,40,'#b4171e','arialbi')
tinta('TALLER AUTOMOTRIZ   •   CENTRO TÉCNICO',256,107,410,16,negro)
fin(18)
base((0,0,0,0))
tinta('Dollarcity',260,72,472,88,'#4b3c08','arialbd',4)
tinta('Dollarcity',253,62,472,88,'#ffcf34','arialbd')
fin(19)
rotulo(20,'#eeeae6','INMOBILIARE','VENDE',azul,'#582e9a')
base('#191924');aro(57,70,45);aro(144,70,33)
d.polygon([(130,42),(455,15),(362,82)],'#766535')
tinta('VAT',333,48,210,59,'#f9da83','arialbi',4)
tinta('tuning accessories',335,93,262,20)
tinta('CAR AUDIO  •  AUTOS Y MOTOS',276,115,373,12,oro)
fin(21)
rotulo(22,'#dfd9ca','IGLESIA CRISTIANA','APOSENTO ALTO',negro,'#67222b')
base('#213330');auto(196,79,'#eeedd6')
tinta('LUCES LED',112,29,186,29);tinta('RADIOS',406,29,148,29)
tinta('GPS',89,82,101,30,oro)
fin(23)
for i,t in enumerate(['CL 72   65 - 53','CARRERA 65 B','CALLE 68','CARRERA 65','CALLE 72','CALLE 70']):
    base('#0a533f');d.rectangle((6,5,506,123),outline='#dbebe2',width=5);tinta(t,256,64,415,67);fin(i+24)
rotulo(30,'#1a1c1e','POLARIZADOS','LUCES LED    •    PPF')
rotulo(31,'#f5d035','L A V A D E R O',fg=negro)
# Frentes de vitrinas, repuestos y afiches dibujados.
for k in range(3):
    base(['#76c5b2','#c5dcdc','#f7d4a6'][k])
    for j in range(12):
        x=r.randrange(500);y=r.randrange(128)
        d.ellipse((x,y,x+42,y+42),'#efe8cc')
    d.polygon([(120,128),(145,84),(246,72),(315,105),(352,135)],['#324d78','#cc6337','#ece7d2'][k])
    d.ellipse((68,13,294,84),'#432e25')
    d.ellipse((137,30,285,81),'#d7946c')
    d.line((218,61,255,58),'#843625',3)
    d.ellipse((224,44,237,48),negro)
    d.rectangle((320,87,460,123),'#e4973f')
    d.rounded_rectangle((345,56,431,107),9,'#f5f3ec')
    fin(32+k)
for k in range(3):
    base('#17292f')
    # Formato de vitrina casi cuadrado. Compensar la proporción 4:1 del atlas.
    for i,x in enumerate((185,315)):
        for f,c in [(1,'#101719'),(.9,'#abb1b7'),(.82,'#202530'),(.57,'#47586b'),(.29,'#172125')]:
            y=32+6*i
            d.ellipse((x-95*f,y-25*f,x+95*f,y+25*f),c)
    tinta(['VAT','LUCES LED','AQUÍ'][k],256,80,274 if k!=1 else 406,23,oro,'arialbi')
    tinta(['CAR AUDIO','MOTO','INSTALACIONES'][k],256,107,396 if k!=1 else 193,13)
    fin(35+k)
base(negro)
for k in range(6):
    x=9+k*83
    d.rounded_rectangle((x,26,x+77,100),30,['#eebc17','#f05532','#1b5eb6'][k%3])
    d.rectangle((x+27,54,x+77,78),'#243244')
    d.line((x+30,27,x+58,46),blanco,5)
fin(38)
rotulo(39,'#586856','CAMBIO DE ACEITE',fg=blanco)
# Placas viales cuadradas centradas en cada celda.
for k in range(4):
    base((0,0,0,0))
    if k==0:
        pts=[(256+62*math.cos((i+.5)*math.pi/4),64+62*math.sin((i+.5)*math.pi/4)) for i in range(8)]
        d.polygon(pts,rojo,outline=blanco,width=4);tinta('PARE',256,64,99,36)
    else:
        d.ellipse((195,3,317,125),blanco,outline=rojo,width=9)
        if k==1:
            for x,s in [(238,-1),(273,1)]:
                d.line((x,28,x,100),negro,8)
                d.polygon([(x,64+42*s),(x-14,64+16*s),(x+14,64+16*s)],negro)
        if k==2:
            tinta('P',255,62,45,68,negro)
            d.line((217,26,295,103),rojo,10)
        if k==3:tinta('30',256,64,73,52,negro)
    fin(40+k)
rotulo(44,'#242629','RESTAURANTE')
rotulo(45,'#eeecd9','AREPAS',fg='#a6251f')
rotulo(46,'#aaa393','APLICACIONES',fg=negro)
base('#5e6767')
for i,t in enumerate('BOGOTA'):
    x=16+79*i
    tinta(t,x+41,64+9*math.sin(i),88,76,'#c1af90','arialbi',10)
fin(47)
# Los 48 rótulos ocupan las doce filas superiores. Los herrajes, dos filas de ocho.
rotulos=atlas.resize((1536,1152),Image.Resampling.LANCZOS)
atlas=Image.new('RGBA',(1536,1536))
atlas.paste(rotulos)
for k in range(16):

    im=Image.new('RGB',(256,256),'#25292c');d=ImageDraw.Draw(im)
    if k in [0,1,2,3,4,5]:
        for x in range(256):
            v=108+round(19*math.cos(x*.22))
            d.line((x,0,x,255),(v+6,v+1,v-6))
        for y in range(0,256,24):d.line((0,y,255,y),'#988e80',2)
        if k==5:
            for x in range(0,256,6):d.line((x,0,x,255),'#77695a',2)
        if k==4:
            for y in range(0,256,8):d.rectangle((0,y,255,y+4),'#374047')
        if k==3:
            for x in range(0,256,16):d.line((x,0,x,255),'#717983',9)
        for x in range(0,256,64):
            d.line((x,0,x,255),'#262628',5)
        if k in (0,1):
            for x in range(0,256,16):
                d.line((x,0,x,255),'#272728',5)
                d.line((x,0,x,255),'#c3c2bd' if k==0 else '#474541',3)
            for y in range(0,256,48):d.line((0,y,255,y),'#41403c',4)
    elif k in (6,7,8,9):
        d.rectangle((0,0,255,255),'#ececeb')
        for j in range(0,256,[16,6,32,8][k-6]):
            u,v=(j,0) if k in (6,8) else (0,j);x,y=(j,255) if u or k in (6,8) else (255,j)
            d.line((u,v,x,y),'#898989',3)
            d.line((u+1,v+1,x+1,y+1),'#afafaf',1)
        if k==8:
            for j in range(8):d.rectangle((32*j+4,4,32*j+27,53),'#484c50')
        if k==9:
            for x in range(-64,257,22):
                for y in range(0,256,48):
                    d.line((x,y,x+22,y+24,x,y+48),'#797777',7)
                    d.line((x,y,x+22,y+24,x,y+48),'#ffffff',4)
        d.rectangle((205,116,213,139),'#414242')
    else:
        if k==15:
            d.rectangle((0,0,256,256),'#41484b')
            for y in range(0,256,7):d.line((0,y,256,y),'#bfc2c1',4)
        else:
            for y in range(30,224,42):
                for x in range(4,253,13):
                    a=r.randrange(12,30)
                    d.rectangle((x,y+30-a,x+10,y+30),r.choice(['#efa11e','#785549','#be3137','#2b776d','#4c7789','#bda782','#dad9b4']))
                    d.rectangle((x+1,y+16,x+9,y+21),'#f6eed7')
                d.rectangle((0,y+30,256,y+34),'#656969')
            if k==11:
                d.rectangle((0,0,256,256),'#222322')
                for y in [56,159]:
                    for x in [39,129,216]:aro(x,y,39)
            if k==12:
                for x in range(0,255,64):d.rectangle((x,0,x+4,255),'#222425')
                d.rectangle((0,172,255,255),'#444c52')
            if k==13:
                d.rectangle((0,0,256,256),'#3a4042')
                auto(45,157,'#a6acb8')
            if k==14:
                for j in range(0,256,39):d.rectangle((0,j,256,j+9),'#a39070')
    atlas.paste(im.resize((188,188),Image.Resampling.LANCZOS),(192*(k%8)+2,1152+192*(k//8)+2))
atlas.save(destino,quality=89,method=6)
