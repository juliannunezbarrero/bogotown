"""Ficha por predio de Multicentro. Tipos (dist/multicentro.js):
 bloque  seis pisos: cinta de ventanas en las caras largas, culatas casi ciegas, ático retirado con terraza y chimenea
 patio   cinco pisos de ladrillo alrededor de un parqueadero, con ventanas sueltas y miradores de vidrio
 torre   diez a trece pisos, ventanas en pares por piso; con `r` alterna franjas blancas y de ladrillo oscuro
 casas   hileras de casas de ladrillo quemado con techos de teja a dos aguas
 porteria caseta de un piso con alero
 foto    lo dibuja su modelo de fotos (source/edificios_foto/calle127)
Opciones: c muro; b antepecho de la cinta (otro color); h pañete en vez de ladrillo; t cubierta. Lo visto en la calle lleva su fecha."""
naranja,rosado,tierra='#b5694a','#b0705a','#a4583f'
CREMA=dict(c='#d6cfbd',b='#c6a676',h=1)
NEGRA='#4c4f54'
T={}
def poner(tipo,ids,**o):
    for i in ids.split():T[int(i)]=(tipo,dict(o))
# Al norte de la 124, entre las carreras 12 y 11D (jun 2024 y feb 2025): culata de pañete crema, antepechos de ladrillo amarillo y vidrio oscuro.
poner('bloque','1618308820 1017831037 738993840 1621698119 1122164160 86732481 1570939318 866385764 1142074563',**CREMA)
# Carrera 11D # 122-91 (feb 2025): los mismos, con cubierta negra.
poner('bloque','1375015770 1728516272 325385031 423010747 1766694121 452524241 451477453 1116281989',**CREMA,t=NEGRA)
# Norte de la 125A, a los dos lados de la 12 (jun 2024): ladrillo anaranjado.
poner('bloque','1991278209 1957534835 761353923 2067807313',c=naranja)
poner('bloque','1723506465 940746079 178855811 1993053713',c=naranja)
# Sobre la 127 ya hay modelo hecho desde fotos y se parece: se conserva. Aquí sólo cuentan para el contorno, la reja y los senderos.
poner('foto','1006673800 1686858081 1485561246 1143858937 1207206345 2011705702')
# Al sur de la 124 (feb 2025).
poner('bloque','1928496401 1600879263 978504756 138441360 733063721 464324987 943914810',c=rosado)
poner('bloque','874675243 1157530050 82611934 199284538 1799246736 1084516631 674420995 1367991568',c=rosado)
poner('bloque','1505704033 1601243457 969542486 1723774168',c=naranja,t=NEGRA)
poner('bloque','1868071191 817662585 1354384989 536988653',c=naranja)
# Alrededor del parque.
poner('bloque','628985950 349093230 1956792971 306483461 1799268153 1926243601',c=naranja)
poner('bloque','391310624 238218002 2219152935',c=naranja);poner('bloque','471498452',c=naranja,t=NEGRA)
# Calle 122 (feb 2025): ladrillo con cinta y primer piso en vidrio (11B-66), y al frente los blancos con escalinata.
poner('bloque','1660918531 181748354 1389560606',c=naranja,s=1);poner('bloque','2219152896 2219152897 2219152898',c=tierra,s=1)
poner('bloque','2141154771 1178811853',c='#dedacd',b='#dedacd',h=1,s=1);poner('bloque','2219152936 2219152937',c=tierra,s=1)
# Los dos patios de la 122 (feb 2025): ladrillo, ventanas sueltas y miradores.
poner('patio','271076517 1029078569 640936187',c=tierra,t='#8f9a80');poner('patio','1265923104 1832701339 767023942',c=tierra,t='#a5413a')
# Torres junto al parque (feb 2025).
poner('torre','2219152929 2219152930 2219152931 2219152932',c='#e2dfd8',r='#6d4a48',h=1)
poner('torre','2219152933 2219152934 224666965 1843826187',c=naranja);poner('torre','1406684540 1430830150 1091194286',c='#dcd8cf',r='#7b5148',h=1)
poner('casas','1152021398 174798177 911896767 1024370691 616379310 274212529',c='#93604a')
crema='1609604295 1107835648 1604722170 264472934 1488564940'
poner('porteria',crema,c='#d6cfbd',h=1)
poner('porteria','2080869076 1835708359 892870052 729433292 377199461 1827637755 324631934 1633677413 1513782635 153225567 1033314825 621157911 809099755 361760060',c=naranja)
# Parqueaderos en batería junto a la calle, vistos en la aérea y en la calle: [x, z, X, Z] del borde de la calzada.
BAHIAS=[[141,-3389,167,-3340],[171,-3270,182,-3248],[207,-3208,220,-3182],[243,-3158,226,-3170],[236,-3114,250,-3087],[276,-3160,289,-3136],[223,-3046,240,-3054],[65,-3318,73,-3303]]
# Parqueadero del patio de los edificios rojos: dos filas [x, z, X, Z] y hacia dónde miran.
PATIOS=[[270,-3042,303,-3059],[275,-3032,308,-3049]]
# Parque Multicentro (feb 2025, jun 2023): gimnasio, juegos, bancas y faroles alrededor de las canchas.
PARQUE=[['gym',343,-3266,.3,0],['gym',341,-3270,.3,1],['gym',340,-3274,.3,2],['juego',341,-3248,.4,0],['juego',407,-3291,-1.2,1],['mesa',338,-3256,.3,1],['mesa',402,-3284,.2,2]]
ROTONDA=[287.7,-3255.4]
# Garita de ladrillo del parque, junto a la glorieta.
GARITA=[299.5,-3236,.32]
