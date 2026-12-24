# Lo que decide una persona en cada campus de Guaymaral. Lo lee campus.py.
# H(n) da un calco: pasa de píxeles de la hoja de ese campus (ortoimagen 2025, sólo se miró) a metros del juego.
def H(n):
    L=OSM[n];xs=[p[0] for p in L];zs=[p[1] for p in L];x0,z0=min(xs)-15,min(zs)-15;k=min(4,1150/max(max(xs)+15-x0,max(zs)+15-z0))
    return lambda *q:[[round(x0+q[i]/k,1),round(z0+q[i+1]/k,1)] for i in range(0,len(q),2)]
def ovalo(a,b,r,n=8):
    f=math.atan2(b[1]-a[1],b[0]-a[0]);return [[round(u+r*math.cos(f+math.pi*(k-.5+i/n)),1),round(v+r*math.sin(f+math.pi*(k-.5+i/n)),1)] for k,(u,v) in enumerate((b,a)) for i in range(n+1)]
LAD='#b0664a';BLANCO='#e6e3da';GRIS='#c9c8c3'
malla=lambda c='#8f9694',**k:dict(dict(tipo='malla-eslabonada',color=c,alto=2.4,amplio=2),**k)
seto=dict(alto=2.5,fondo=.9)
SITIOS={}
# ---- Los Nogales, Calle 201: malla con alambre y arboleda (fotos de calle, jul-2024).
p=H('nogales')
SITIOS['nogales']=dict(nombre='Colegio Los Nogales',fuente='Calle 201: fotos de calle de jul-2024.',muro=LAD,cerco=malla(concertina=True),lado=malla('#5f7f6c',seto=seto),
 ed={'5781':dict(h=10.5,v='alta',c='#c9c2b2'),'1394':dict(h=8,q=2,v='cinta',t='plana',tc='#8792ab'),'7307':dict(h=8.5,v='alta',t='curva',tc='#c98a4a'),'5779':dict(h=8,v='alta'),'7306':dict(h=6.5,q=2)},
 puertas=[dict(x=p(645,945)[0][0],z=p(645,945)[0][1],ancho=8,color='#33363a',hojas='batientes',caseta='izquierda',colorCaseta='#a35a40')],
 buses=[(*p(470,935,600,890),4,(-.35,-1),'#eeeeea')],arboles=24,pinos=.35)
# ---- Colegio Andino, Carrera 54 (Carrera 51 en la placa de hoy): reja café, dos portones y placa en la isla (feb-2026).
p=H('andino')
SITIOS['andino']=dict(nombre='Colegio Andino - Deutsche Schule',fuente='Portería de la Carrera 51: fotos de calle de feb-2026.',muro=LAD,pisos=2,v='cinta',
 cerco=dict(tipo='reja-zocalo',color='#4a4038',zocalo='#bdb9ae',altoZocalo=.3,alto=2.3,amplio=2),lado=malla('#5f7f6c',seto=seto),
 ed={'1681':dict(h=8,q=2,t='plana',tc='#d4d6da'),'1680':dict(h=8.5,q=2,t='plana',tc='#d4d6da'),'7605':dict(h=10,v='alta',t='plana',tc='#dcdee2'),'7635':dict(h=5,t='piramide',tc='#c9ccd2')},sin=('7603','9107','9132'),
 canchas=[('futsalVerde',p(400,452,424,445,436,490,412,497))],anillos=[(ovalo(*p(176,365,300,430) if 0 else p(232,300,262,488),44.5),6.6,'#a5483e',2)],
 puertas=[dict(x=-5424.1,z=-11866.6,ancho=5.6,color='#3a332d',hojas='batientes'),dict(x=-5422.1,z=-11858.9,ancho=5.6,color='#3a332d',hojas='batientes')],
 buses=[(*p(712,700,800,682),5,(.25,1),'#eeeeea'),(*p(735,790,885,752),7,(.25,1),'#eeeeea'),(*p(835,805,965,775),6,(.25,1),'#e9e9e4')],bahias=[p(722,250,800,228),p(735,310,812,288),p(752,370,830,348)],
 extras=[dict(t='letreroAndino',p=[[-5414.3,-11866.3],[-5412.7,-11860.6]],h=1.5)],arboles=28)
# ---- San Viator, Calle 209 y Autopista: cerco de tabla verde oliva y pabellones de hexágonos con cubierta clara (feb-2026).
p=H('viator');n_=dict(h=6.6,q=2,t='plana',tc='#d9dadc')
SITIOS['viator']=dict(nombre='Colegio San Viator',fuente='Calle 209 y Autopista Norte: fotos de calle de feb-2026. El Catastro va corrido unos 20 m: huellas calcadas de la ortoimagen.',muro=LAD,solo_mano=True,
 cerco=dict(tipo='lamina-obra',color='#737a5e',colorPoste='#4d5145',alto=2.1,altoZocalo=0,amplio=2),lado=malla('#5f7f6c',seto=seto),
 mano=[dict(p=p(*q),**{**n_,**e}) for q,e in[((178,222,262,200,278,298,196,316),dict(h=9.5,q=1,v='alta',t='curva',tc='#b9bcc0')),((380,190,406,156,482,152,522,168,558,232,527,274,472,238,452,250,424,244,430,222,386,224),dict(h=8)),((508,292,540,272,535,330,512,384,458,410,460,382,494,372),{}),
  ((313,326,335,306,356,318,345,365,318,380),{}),((360,332,385,312,410,322,405,360,372,378),{}),((415,350,435,331,456,336,450,370,425,388),{}),((318,386,345,380,331,440,290,452,288,436,312,425),{}),((365,386,395,382,385,440,346,460,345,440,365,428),{}),((425,390,455,386,440,445,408,465,405,448,425,436),{}),
  ((480,420,505,425,495,540,470,540),{}),((560,406,612,362,617,398,588,428,586,478,560,480),{}),((620,402,655,430,667,545,642,536,636,470,634,428),{}),((545,528,602,542,625,566,664,548,640,590,602,604,548,598),{}),((680,236,695,236,682,384,658,386,642,400,654,350),dict(h=4,q=1)),
  ((386,602,440,596,455,706,430,716,424,636,388,620),dict(h=6,t='teja',tc='#b4573c')),((468,628,500,640,506,700,470,702),dict(tc='#8d8a84')),((515,620,531,620,541,698,521,702),dict(t='aguas',tc='#b4573c',h=4,q=1)),((336,594,365,596,370,700,338,706),dict(h=5,q=1)),((410,538,445,528,470,545,462,566,415,570),{})]],
 anillos=[(ovalo(*p(190,484,214,640),32),5.5,'#5f585b',0)],
 puertas=[dict(x=-4507,z=-11634,ancho=8,color='#33363a',hojas='batientes',caseta='derecha',colorCaseta='#a35a40')],buses=[(*p(520,130,600,205),7,(.8,-.6),'#eeeeea')],bahias=[p(604,250,592,300)],arboles=66)
# ---- Gimnasio del Norte: racimos de aulas redondas con teja.
p=H('gimnorte')
SITIOS['gimnorte']=dict(simplifica=1.7,nombre='Gimnasio del Norte',fuente='Calle 201: fotos de calle de jul-2024.',muro='#b4674b',cerco=malla(concertina=True),lado=malla('#5f7f6c',seto=seto),pisos=1,
 ed={'1232':dict(h=9,v='alta',t='curva',c=GRIS),'6176':dict(h=8,v='alta',t='curva',c=GRIS),'5778':dict(h=6,v='alta',t='aguas'),'7142':dict(h=5.5,t='teja'),**{k:dict(h=3.7,t='teja',tc='#b0705c') for k in('2080','2083','6178','6179','6188','6190')}},
 puertas=[dict(x=p(757,440)[0][0],z=p(757,440)[0][1],ancho=7,color='#5b3f30',hojas='batientes')],buses=[(*p(682,325,712,425),6,(-1,.45),'#eeeeea')],bahias=[p(752,520,800,650)],arboles=30)
# ---- Corazonista: bloques blancos de tres pisos con ventana corrida, malla verde sobre muro de piedra (ene-2015, la última toma).
p=H('corazonista')
SITIOS['corazonista']=dict(nombre='Colegio Corazonista',fuente='Calle 201: fotos de calle de ene-2015, la última toma disponible.',muro=BLANCO,v='cinta',
 cerco=malla('#2f6b45',zocalo='#8d877a',altoZocalo=.5),lado=malla('#5f7f6c',seto=seto),
 ed={'0272':dict(h=10.5,q=3,t='plana',tc='#c4c3bd'),'7025':dict(h=9.5,v='alta',t='plana',tc='#d8d9da')},sin=('1129','5584','9600'),
 anillos=[(ovalo(*p(780,412,856,296),17),3.2,'#e3e4e2',0)],
 puertas=[dict(x=-5893,z=-9822,ancho=8,color='#2c6a46',relleno='malla',hojas='batientes',caseta='izquierda',colorCaseta='#a35a40',colorPilar='#9a978a')],buses=[(*p(470,590,640,535),6,(.94,-.34),'#eef1ee')],bahias=[p(905,185,938,245)],arboles=60)
# ---- Gimnasio Los Arrayanes, Calle 219: reja de tubos grises y patio de buses blancos (feb-2026).
p=H('arrayanes')
SITIOS['arrayanes']=dict(nombre='Gimnasio Los Arrayanes',fuente='Calle 219: fotos de calle de feb-2026.',muro=BLANCO,pisos=2,
 cerco=dict(tipo='reja-zocalo',color='#6d6f72',zocalo='#a09d94',altoZocalo=.25,alto=2.5,amplio=2),lado=malla('#5f7f6c',seto=seto),
 ed={'9127':dict(h=8,v='alta'),'4726':dict(h=5,q=1,tc='#5f9a76'),'4733':dict(h=4.5,q=1,tc='#4f8a66'),'4736':dict(h=4.5,q=1,tc='#4f9a6c')},sin=('4725',),
 puertas=[dict(x=-5146,z=-12064,ancho=8,color='#d9a62a',hojas='batientes')],buses=[(*p(905,545,1095,490),10,(-.28,-1),'#f1f1ee')],arboles=45)
# ---- La Enseñanza, Calle 201: ladrillo, coliseo de tres bóvedas azules y portón azul (jul-2024).
p=H('ensenanza')
SITIOS['ensenanza']=dict(nombre='Colegio La Enseñanza',fuente='Calle 201 con Carrera 67: fotos de calle de jul-2024.',muro=LAD,pisos=2,cerco=malla(seto=seto,ligero=True),lado=malla('#5f7f6c',seto=seto),
 ed={'7298':dict(h=7.5,q=2,t='plana',tc='#aab0c4'),'7297':dict(h=5,q=1,t='plana',tc='#a9afc6'),'7296':dict(h=5,q=1,t='plana',tc='#a9afc6'),'1391':dict(h=10,v='alta',t='curva',tc='#2f55b5')},
 puertas=[dict(x=-5191,z=-10168,ancho=10,color='#2f55b5',relleno='barrotes',hojas='batientes',caseta='izquierda',colorCaseta='#e4e3dd')],buses=[(*p(492,680,548,860),5,(1,-.28),'#eeeeea')],arboles=20,patios=4)
# ---- Lote que OpenStreetMap llama Colegio Internacional de Bogotá: hoy es un patio de carros. Sin nombre.
p=H('cib')
SITIOS['cib']=dict(sin_pisos=True,nombre='Patio de carros de la Carrera 55',fuente='Carrera 55: fotos de calle de ene-2025. El colegio que marca el mapa no aparece ni en la ortoimagen ni en la calle.',muro='#b9b3a6',v='alta',cerco=malla('#6f7f72',seto=dict(alto=3.2,fondo=1.1)),lado=malla('#6f7f72'),
 ed={'0864':dict(h=8,q=1,t='plana',v='alta')},puertas=[dict(x=p(528,90)[0][0],z=p(528,90)[0][1],ancho=8,color='#4a4c4c',relleno='lamina')],sin_canchas=True,
 extras=[dict(t='patioCarros',p=p(400,600,470,600),filas=[p(*q) for q in((112,385,225,790),(150,370,195,540),(225,345,265,440),(228,480,300,560),(262,605,318,660),(330,505,372,630),(388,505,405,620),(420,395,480,540),(450,390,500,600),(505,330,580,550),(465,690,570,665),(590,290,632,430),(655,495,692,640),(285,740,380,830),(395,720,460,790))])],arboles=6)
# ---- Colegio Australiano Campestre, Calle 215.
p=H('australiano')
SITIOS['australiano']=dict(nombre='Colegio Australiano Campestre',fuente='Sólo ortoimagen 2025.',muro=BLANCO,cerco=malla('#5f7f6c',seto=seto),ed={'8530':dict(h=7,q=2,t='piramide',tc='#a5a7a8'),'8531':dict(h=7,q=2,t='piramide',tc='#b4b7b8')},
 puertas=[dict(x=p(530,985)[0][0],z=p(530,985)[0][1],ancho=7,color='#3d5f4c',hojas='batientes')],arboles=40,patios=5)
# ---- Colegio Nueva York, Calle 223: cubiertas azules.
p=H('nuevayork');az=dict(tc='#4f86d0',t='plana',h=6.8,q=2)
SITIOS['nuevayork']=dict(nombre='Colegio Nueva York',fuente='Sólo ortoimagen 2025.',muro=BLANCO,cerco=malla('#8f9694',seto=seto),ed={'9407':dict(az),'9408':dict(az,t='aguas')},
 mano=[dict(p=p(326,350,428,326,456,446,352,470),h=9.5,t='curva',v='alta',tc='#2f6fc4',c=BLANCO),dict(p=p(420,476,602,430,614,484,432,530),**dict(az,t='aguas'))],
 canchas=[('futbol',p(290,128,532,62,556,228,330,286)),('asfalto',p(122,306,206,286,216,328,132,350)),('azul',p(226,276,264,266,288,352,250,362)),('azul',p(454,360,490,350,504,432,468,442)),('futsalRoja',p(466,264,544,246,554,290,478,308))],
 puertas=[dict(x=p(270,1090)[0][0],z=p(270,1090)[0][1],ancho=8,color='#2f5fae',hojas='batientes')],bahias=[p(330,900,410,880),p(330,960,410,940)],arboles=40)
# ---- Buckingham, Calle 212: tejados, malla verde y seto; aviso de lámina verde en el poste (ene-2025).
p=H('buckingham')
SITIOS['buckingham']=dict(nombre='Buckingham School',fuente='Calle 212: fotos de calle de ene-2025.',muro=LAD,cerco=malla('#2f6b4c',seto=dict(alto=2,fondo=.9)),lado=malla('#2f6b4c',seto=seto),pisos=2,
 ed={'1722':dict(h=8.5,v='alta',t='plana',tc='#d9dade',c=GRIS),'6657':dict(h=9.5,q=3,v='cinta',t='plana',tc='#c4c6ca')},
 puertas=[dict(x=p(715,925)[0][0],z=p(715,925)[0][1],ancho=7,color='#2f6b4c',relleno='malla',hojas='batientes')],extras=[dict(t='avisoBuckingham',p=p(690,944,682,948),h=3.2,frente=.7)],bahias=[p(560,905,660,860)],arboles=28)
# ---- San Ángelo, New England, Clermont, Colombo Americano, La Fontana, Los Portales.
p=H('sanangelo')
SITIOS['sanangelo']=dict(nombre='Colegio San Ángelo',fuente='Sólo ortoimagen 2025.',muro=LAD,pisos=2,cerco=malla('#5f7f6c',seto=seto),sin=('9406','3516','9404','9405','9403'),
 mano=[dict(p=p(175,300,250,285,262,320,320,300,332,410,236,440,205,410),h=6.5,q=2,t='teja',tc='#b9433c'),dict(p=p(215,445,290,425,352,565,300,592),h=6,q=2,t='aguas',tc='#b9433c'),dict(p=p(505,185,565,180,572,235,508,240),h=3.6,t='aguas',tc='#c25a50')],
 pisos_mano=[['paving',p(130,500,215,470,270,590,165,655),'#cbb596']],puertas=[dict(x=p(388,170)[0][0],z=p(388,170)[0][1],ancho=7,color='#7a2f2a',hojas='batientes')],arboles=40)
p=H('newengland')
SITIOS['newengland']=dict(nombre='New England School',fuente='Calle 218: fotos de calle de feb-2026.',muro=LAD,pisos=2,cerco=dict(tipo='reja-zocalo',color='#1b1d1f',zocalo='#a8553c',altoZocalo=1.1,alto=2.3,amplio=2),lado=dict(tipo='muro-ladrillo',color='#a9583f',alto=2.4,amplio=2),
 ed={'7627':dict(h=6.6,q=2,t='plana',c2='#c9333b'),'7618':dict(h=6.6,q=2,t='plana'),'7620':dict(h=9,v='alta',t='plana',tc='#dcdde0')},puertas=[dict(x=p(555,570)[0][0],z=p(555,570)[0][1],ancho=6,color='#1b1d1f',hojas='batientes')],
 bahias=[p(520,230,560,300),p(590,205,620,285)],arboles=35)
p=H('clermont')
SITIOS['clermont']=dict(nombre='Colegio Clermont',fuente='Transversal 80: fotos de calle de ene-2025.',muro=BLANCO,pisos=2,cerco=dict(tipo='reja-zocalo',color='#23553f',zocalo='#b0573d',altoZocalo=.5,alto=2.4,amplio=2),lado=malla('#5f7f6c',seto=seto),
 ed={'3184':dict(h=6,tc='#3f86e0'),'7280':dict(h=7,v='alta',t='curva',tc='#2f7be0'),'6196':dict(h=8,v='alta',t='curva')},sin=('6193','6194','2097'),
 mano=[dict(p=p(392,168,440,160,466,210,440,250,400,252,366,212),h=4.6,t='piramide',tc='#4f78d6',liso=1,cima=3.4),dict(p=p(528,104,586,128,576,298,520,292),h=6.8,q=2,t='plana',tc='#dfe0e2'),dict(p=p(330,852,495,868,478,1012,318,1006),h=6.8,q=2,t='plana',tc='#b9c4dd'),
  *[dict(p=p(*q),h=6.4,q=2,t='plana',tc='#aab2e2') for q in((336,464,364,464,364,514,332,514),(380,468,410,468,408,520,378,520),(334,534,362,534,360,584,328,584),(378,536,406,536,404,588,376,588),(330,608,360,608,358,656,326,656),(376,610,404,610,402,660,374,660),(328,684,358,684,354,728,324,728),(374,682,402,682,402,734,372,734))]],
 techos=[[p(410,294,686,308),3.4,3,'#3f74cf'],[p(408,262,378,462,366,730),3.4,3,'#3f74cf']],
 puertas=[dict(x=p(722,320)[0][0],z=p(722,300)[0][1],ancho=8,color='#4a3228',relleno='lamina',hojas='batientes')],extras=[dict(t='porteriaClermont',p=p(711,380,716,332),h=3,frente=-.7)],bahias=[p(612,140,602,280),p(650,140,640,285)],arboles=40)
p=H('colomboam')
SITIOS['colomboam']=dict(nombre='Colegio Colombo Americano',fuente='Sólo ortoimagen 2025.',muro=BLANCO,pisos=3,cerco=malla('#8f9694',seto=seto),ed={'3187':dict(h=9,q=3,t='plana',tc='#a9b2d6',v='cinta'),'2131':dict(h=7,q=2,t='plana',tc='#8f9dcf'),'3186':dict(h=3.4,q=1),'3192':dict(h=3.2,q=1)},sin=('2129',),
 canchas=[('azul',p(584,192,718,206,706,284,572,272))],puertas=[dict(x=p(1012,252)[0][0],z=p(1012,252)[0][1],ancho=8,color='#2c4f94',hojas='batientes')],buses=[(*p(852,408,850,462),4,(1,0),'#4a7fc0')],bahias=[p(790,300,770,490)],arboles=40)
p=H('fontana')
SITIOS['fontana']=dict(nombre='Colegio La Fontana',fuente='Sólo ortoimagen 2025.',muro='#c98a68',cerco=malla('#8f9694',seto=seto),sin=('5954','5955','5953'),
 mano=[dict(p=p(168,282,285,262,290,284,172,306),h=4,t='aguas',tc='#4f6f7c'),dict(p=p(320,300,494,272,498,296,324,320),h=4,t='aguas',tc='#4f6f7c'),dict(p=p(500,318,520,314,538,490,518,494),h=4,t='aguas',tc='#4f6f7c'),dict(p=p(168,462,188,458,214,690,194,695),h=4,t='aguas',tc='#4f6f7c'),dict(p=p(240,690,455,658,458,680,244,712),h=4,t='aguas',tc='#4f6f7c'),
  dict(p=p(128,345,150,342,162,440,140,444),h=4,t='aguas',tc='#d5d6d6'),dict(p=p(226,310,278,300,282,355,232,364),h=5,t='plana',tc='#c7c9cc'),*[dict(p=p(*q),h=5.5,t='piramide',tc='#b0573f') for q in((172,330,214,322,222,378,180,386),(238,372,280,364,290,430,248,438),(306,425,350,416,358,476,314,486),(372,472,418,464,426,528,380,536),(442,524,488,516,494,578,448,586))],
  dict(p=p(498,516,532,512,536,568,502,572),h=5,t='piramide',tc='#4f6f7c'),dict(p=p(405,762,425,752,450,722,476,714,510,722,530,742,554,736,574,876,428,898),h=7.5,v='alta',t='plana',tc='#aeb0b6')],
 canchas=[('azul',p(434,948,488,938,500,1034,446,1044)),('azul',p(496,938,550,930,562,1028,508,1036)),('azul',p(560,930,592,925,600,992,568,998))],puertas=[dict(x=p(88,290)[0][0],z=p(88,290)[0][1],ancho=8,color='#8a4a35',hojas='batientes')],buses=[(*p(170,212,430,178),8,(.2,1),'#eeeeea')],arboles=20)
p=H('portales')
SITIOS['portales']=dict(nombre='Gimnasio Los Portales',fuente='Sólo ortoimagen 2025. El Catastro va corrido: huellas calcadas.',muro=LAD,solo_mano=True,cerco=malla('#8f9694',seto=seto),
 mano=[dict(p=p(*q),**{**dict(h=4.4,t='aguas',tc='#5c5e68'),**e}) for q,e in[((345,285,476,234,495,268,362,328),{}),((372,376,500,322,518,352,386,412),{}),((440,508,566,452,582,480,452,538),{}),((520,560,640,500,658,530,540,590),{}),((560,180,690,116,702,140,574,206),{}),((605,280,735,222,748,246,620,306),{}),((535,206,574,192,604,296,566,304),dict(tc='#c9cad0')),((548,330,585,318,632,430,598,446),dict(tc='#c9cad0')),
  ((705,345,795,288,870,370,850,405,760,462,712,420),dict(h=7,q=2,t='plana',tc='#dcdee6')),((262,762,372,702,446,838,334,902),dict(h=9.5,t='curva',v='alta',tc='#7f8fb0')),((470,662,545,640,590,745,520,790),dict(h=6.5,q=2,t='plana',tc='#6a6a70')),((720,582,782,556,794,580,730,612),dict(h=3.4,tc='#e6e7ea')),((132,412,205,378,262,504,192,540),dict(h=8,t='curva',v='alta',tc='#d2d4d8'))]],
 puertas=[dict(x=p(945,812)[0][0],z=p(945,812)[0][1],ancho=8,color='#3d4348',hojas='batientes')],bahias=[p(800,740,960,650),p(830,790,980,710)],arboles=45)
# ---- Escuela Colombiana de Ingeniería, Autopista Norte: bloques de ladrillo con cubierta inclinada (feb-2026).
p=H('escuela');l_=dict(h=9.6,q=3,t='aguas',tc='#8f9296')
SITIOS['escuela']=dict(nombre='Escuela Colombiana de Ingeniería Julio Garavito',fuente='Autopista Norte: fotos de calle de feb-2026. Huellas calcadas de la ortoimagen donde el Catastro va corrido.',muro='#b5603f',solo_mano=True,cerco=malla('#8f9694',concertina=True),lado=malla('#5f7f6c',seto=seto),
 mano=[dict(p=p(*q),**{**l_,**e}) for q,e in[((548,208,668,172,680,212,560,250),dict(tc='#c3c6c9')),((692,170,780,180,782,206,690,196),{}),((714,300,805,218,824,236,734,316),{}),((752,328,842,248,862,268,772,348),{}),((576,284,596,272,618,292,658,294,660,318,610,320,590,304),{}),((872,292,918,294,945,318,942,350,902,348,872,318),{}),((808,350,858,330,915,340,912,372,816,374),{}),((868,372,902,370,896,416,876,412),{}),((908,364,948,360,950,384,914,388),{}),
  ((650,362,676,362,672,400,690,440,740,456,730,480,674,494,652,440),dict(t='plana',v='cinta')),((342,300,415,276,420,300,346,322),dict(h=6.4,q=2)),((415,308,540,272,546,290,420,332),dict(h=6.4,q=2,tc='#c9cbce')),((345,334,415,314,420,332,350,354),dict(h=6.4,q=2)),((470,345,515,315,550,322,548,360,500,350),dict(h=4,q=1,t='plana')),((128,500,184,484,216,588,140,602),dict(h=10,q=1,v='alta',t='curva',tc='#c4c6c8')),
  ((468,646,550,634,570,680,500,708,482,700),dict(h=9,t='plana',tc='#7b879c')),((550,590,650,566,668,632,575,664),dict(h=10,t='plana',tc='#b7bcc4',v='cinta')),((236,282,258,276,262,325,244,330),dict(h=4,q=1)),((422,362,440,358,448,410,428,410),dict(h=4,q=1)),((555,358,578,356,580,394,560,390),dict(h=4,q=1))]],
 canchas=[('azul',p(60,372,84,348,114,384,90,408)),('arcilla',p(74,440,104,418,138,464,110,486)),('dura',p(110,412,134,396,168,440,144,458))],
 puertas=[dict(x=p(985,385)[0][0],z=p(985,385)[0][1],ancho=9,color='#3f4448',tipo='talanquera',caseta='derecha',colorCaseta='#e4e3dd'),dict(x=p(168,725)[0][0],z=p(168,725)[0][1],ancho=7,color='#3f4448',hojas='batientes')],
 bahias=[p(790,130,870,190),p(840,190,905,235),p(150,650,230,680)],arboles=170,patios=9)
# ---- UniCervantina: dos claustros octogonales unidos por la rotonda.
p=H('cervantina')
SITIOS['cervantina']=dict(simplifica=3,sin_pisos=True,nombre='UniCervantina',fuente='Sólo ortoimagen 2025.',muro=LAD,pisos=3,cerco=malla('#8f9694'),ed={'6032':dict(h=3.6,q=1)},mano=[dict(p=p(78,430,140,376,200,440,142,492),h=9.6,q=3,t='plana',tc='#a5a3a0'),dict(p=p(70,640,126,584,188,642,130,704),h=9.6,q=3,t='plana',tc='#a5a3a0')],
 canchas=[('futsalRoja',p(105,205,125,188,150,215,130,234)),('arcilla',p(72,822,118,778,160,826,114,870))],
sin=('6033','0129','2016','0215','0216','6113','6114','0214'),puertas=[dict(x=p(215,38)[0][0],z=p(215,38)[0][1],ancho=8,color='#8a4a35',hojas='batientes')],arboles=3)
# ---- UDCA, Calle 222: campus al sur de la vía; las canchas de enfrente son suyas.
q_=H('udca')
SITIOS['udca']=dict(nombre='Universidad de Ciencias Aplicadas y Ambientales, UDCA',fuente='Sólo ortoimagen 2025. Lindero calcado: el mapa trae sólo su caja.',lindero=q_(345,640,570,612,722,562,740,640,820,900,812,955,398,1018,372,840,345,790),muro=LAD,pisos=2,cerco=malla('#8f9694',seto=seto),
 ed={'0176':dict(h=8,q=2,t='plana',tc='#d5d6da'),'0182':dict(h=6.6,q=2,t='plana',tc='#8d8a86')},puertas=[dict(x=q_(560,612)[0][0],z=q_(560,612)[0][1],ancho=8,color='#33363a',hojas='batientes')],bahias=[q_(540,640,556,690)],arboles=70)
SITIOS['udcaCampo']=dict(nombre='Campos deportivos de la UDCA',fuente='Sólo ortoimagen 2025.',lindero=q_(330,270,545,215,662,518,345,590),cerco=malla('#8f9694'),lado=malla('#5f7f6c',seto=seto),puertas=[dict(x=q_(480,560)[0][0],z=q_(480,560)[0][1],ancho=6,color='#33363a')],sin_pisos=True,arboles=30)
# ---- Clubes, campos deportivos y colegios vecinos: sólo ortoimagen 2025. Van con lo que se lee desde el aire, sin letrero.
_orto='Sólo ortoimagen 2025; portería supuesta.'
for n_,nom,k_ in(('santotomas','Campus deportivo de la Universidad Santo Tomás',dict(muro=GRIS,anillos=[],arboles=34)),('morena','Campos deportivos La Morena',dict(muro=GRIS,arboles=16,lado=malla('#5f7f6c'))),('grada','Grada Norte',dict(muro=GRIS,arboles=12,lado=malla('#5f7f6c'))),
  ('champagnat','Colegio Champagnat, sede deportiva',dict(muro=LAD,arboles=16)),('hoyo','Hoyo en Uno',dict(muro=GRIS,arboles=20)),
  ('montana','Gimnasio La Montaña',dict(muro=LAD)),('victoria','The Victoria School',dict(muro=LAD)),('bretana','Colegio Gran Bretaña',dict(muro=LAD)),('sanmateo','Colegio San Mateo',dict(muro=LAD)),
  ('camino','El Camino Academy',dict(muro=LAD)),('liceocat','Liceo Católico Campestre',dict(muro=LAD)),('salette','Gimnasio Campestre La Salette',dict(muro=LAD)),('losandes','Gimnasio Los Andes',dict(muro=LAD,arboles=4,patios=2))):
    if n_ in OSM:SITIOS[n_]=dict(dict(nombre=nom,fuente=_orto,cerco=malla('#8f9694',seto=seto),lado=malla('#5f7f6c',seto=seto),pisos=2,arboles=22,patios=5,puerta_auto=True),**k_)
# ---- Cementerios: prado, árboles, vías internas y lápidas a ras, sin nombres. Las vías y los árboles son los de las celdas.
# f: rumbo de las hileras. paso: separación entre filas y entre lápidas. placa: medio largo y medio ancho.
CEMENTERIOS=dict(
 recuerdo=dict(nombre='Jardines del Recuerdo',f=-.27,paso=[3.1,2.3],placa=[.42,.3],muro='#e4e2da',ed={'7952':dict(h=5.2,q=1,t='plana',v='alta',tc='#eceae4'),'7955':dict(h=4,q=1,tc='#eceae4'),'7953':dict(h=3.4,q=1),'7954':dict(h=3.4,q=1),'7956':dict(h=3.4,q=1),'7957':dict(h=3.4,q=1),'4000':dict(h=4.4,q=1,t='plana',v='portico',tc='#dfe0e4'),'8576':dict(h=4,q=1)},puertas=[dict(x=-4318,z=-11138,ancho=10,color='#2f4a3c',hojas='batientes',caseta='izquierda',colorCaseta='#e4e2da'),dict(x=-4778,z=-11338,ancho=6,color='#2f4a3c',paso=False)]),
 inmaculada=dict(nombre='Jardines de la Inmaculada',f=-.42,paso=[3.4,2.5],placa=[.42,.3],muro='#dcd8cc',ed={'3888':dict(h=3.6,q=1),'3889':dict(h=3.6,q=1)},puertas=[dict(x=-5815,z=-10936,ancho=9,color='#2f4a3c',hojas='batientes',caseta='derecha',colorCaseta='#dcd8cc')]),
 judio=dict(nombre='Cementerio Judío de Bogotá',f=.94,paso=[3.2,1.7],placa=[.95,.42],muro='#d8d2c2',ed={'4914':dict(h=4.2,q=1,t='plana',v='portico')},puertas=[dict(x=-4838,z=-10802,ancho=6,color='#33363a',hojas='batientes')]))
