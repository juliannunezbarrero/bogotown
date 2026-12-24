"""Ficha por predio de Santa Bárbara Occidental (punto 53). Familias (dist/santaBarbara.js):
 balcon   ventanas y balcones de losa clara con baranda
 cinta    fajas de vidrio corridas entre antepechos
 franja   machones de ladrillo con franjas verticales de otro color y ventanal ancho
 suelta   ladrillo liso con ventanas sueltas de marco oscuro y esquinas en vidrio
 vidrio   oficina de vidrio de piso a piso con marco de concreto
 reticula torre de concreto con un ventanal por módulo
 local    comercio de uno a tres pisos: vitrina, faja de color y remate
Opciones: c muro; f franja; b baranda ('vidrio', 'ladrillo' o color de la losa); h pañete, piedra o panel en vez de ladrillo; v tono del vidrio;
z zócalo comercial; e esquinas en vidrio; r baranda delante de la faja; k cubo de color en la cubierta; a color de la faja del local; d dibujo (yei, kanu, arco).
; lo demás se reparte por uso, pisos y tamaño."""
naranja,rosado,tierra,claro,vino,pardo='#b5694a','#b0705a','#9c5a42','#c4835f','#8e4c3b','#8f6a50'
VISTAS={
 # Carrera 17 (feb 2025).
 1617561153:('balcon',dict(c=rosado)),1405940556:('suelta',dict(c='#a87156',e=1)),1518160323:('balcon',dict(c=naranja)),2012952615:('balcon',dict(c=naranja)),
 205367139:('vidrio',dict(c='#3a3e42',v='#3f484d',h=1)),1494276620:('local',dict(c='#e8e6df',a='#c0343a')),1583845418:('cinta',dict(c='#d8d4ca',h=1,z=1)),1503055419:('balcon',dict(c=naranja)),
 # Carrera 17A (ene y feb 2025).
 186137764:('franja',dict(c='#b9603f',f='#b98a72')),461632400:('balcon',dict(c=pardo,b='#4a4038')),1741541307:('balcon',dict(c='#ddd9ce',h=1)),
 178424365:('suelta',dict(c=naranja)),2141302962:('franja',dict(c=naranja,f='#3b3e43')),1295039881:('balcon',dict(c=pardo)),
 # Carrera 18C con 121 (mar 2024) y Carrera 18 (feb 2025).
 1677633590:('suelta',dict(c=tierra)),899538496:('franja',dict(c=naranja,f='#8f9296')),108797846:('franja',dict(c=naranja,f='#8f9296')),834044281:('balcon',dict(c=naranja)),
 1158640299:('cinta',dict(c=claro)),336459446:('local',dict(c='#34373b',a='#34373b',k='#b9343a')),
 # Carrera 15A al norte de la 122 (ene 2025) y Calle 118 (feb 2025).
 605509859:('balcon',dict(c=pardo,b='vidrio')),832558391:('reticula',dict(c='#a7a49b',h=1)),51354491:('cinta',dict(c=naranja)),991350284:('cinta',dict(c='#c29a6c')),
 # Carrera 22 (ene 2025).
 159101262:('vidrio',dict(c=tierra,v='#6a5344')),98296382:('balcon',dict(c=naranja,b='ladrillo')),922471550:('balcon',dict(c=naranja)),987907939:('cinta',dict(c=naranja,v='#aeb8ba')),424654490:('balcon',dict(c=claro)),
 # Carrera 19A (ene 2025).
 759995072:('cinta',dict(c=naranja)),1806796648:('balcon',dict(c=naranja,b='ladrillo')),1563782696:('suelta',dict(c='#b7b9bb',h=1)),1875553464:('cinta',dict(c='#c9a07c',r=1)),
 16562097:('balcon',dict(c=naranja)),1698252195:('suelta',dict(c=tierra)),
 # Carrera 21 (ene 2025).
 1487172125:('suelta',dict(c=naranja)),1603635202:('franja',dict(c=naranja,f='#33363a')),599860982:('franja',dict(c=naranja,f='#9a9da1')),1324283443:('balcon',dict(c=naranja)),
 # Carrera 19 (feb 2025): oficinas de vidrio azul con zócalo comercial, y torre de fajas negras sobre base clara.
 1905867578:('vidrio',dict(c='#c9c5ba',v='#3f6f8c',h=1,z=1)),599569879:('cinta',dict(c='#3a3c41',h=1,z=1)),
 679682692:('local',dict(c='#3c3f42',a='#6f5a45')),1620033191:('local',dict(c='#e8e6df',a='#c0343a')),434468993:('local',dict(c='#3c3f42',a='#59636a')),509503767:('local',dict(c='#34373b',a='#b08a4e')),
 # Calle 122 con 20 (ene 2025).
 1152598007:('cinta',dict(c='#b99a80',r=1)),1369282233:('suelta',dict(c=vino)),1319227082:('balcon',dict(c=naranja)),
 # Calle 118 con 18B (oct 2025).
 1509916094:('balcon',dict(c=pardo,b='vidrio',v='#40698c')),2041421901:('balcon',dict(c=naranja)),1972907503:('cinta',dict(c=naranja)),
 # Carrera 23 (ene 2025).
 784262870:('balcon',dict(c=naranja)),281953803:('suelta',dict(c=tierra)),601118614:('balcon',dict(c=claro)),
 # Calle 122 (ene y feb 2025).
 1137373102:('cinta',dict(c='#d2d2cf',h=1)),14884053:('local',dict(c='#7fa866',a='#d9d5c9')),252739864:('local',dict(c='#2f3235',a='#2f3235')),318468570:('local',dict(c='#8f9192',a='#b5524e')),929173146:('local',dict(c='#c3c1ba',a='#c3c1ba')),
 899963485:('local',dict(c='#2c2f33',a='#2c2f33',d='yei')),1429839992:('local',dict(c='#d9622f',a='#d9622f',d='kanu')),1312034513:('local',dict(c='#d98fa8',a='#d98fa8',d='arco')),41071369:('local',dict(c='#dedcd6',a='#b9bab6')),
 704228739:('local',dict(c='#34373b',a='#a3352f')),984822073:('local',dict(c='#ebe9e3',a='#c0343a')),
}
# Lo que no se vio: colores repetidos en las fotos del barrio.
MUROS=[naranja,naranja,naranja,rosado,tierra,claro,pardo,'#b9603f','#c29a6c']
TIENDAS=[('#e4e1d9','#b4b2ab'),('#34373b','#59636a'),('#d9d5c9','#8a5a44'),('#b9b6ae','#4c5a66'),('#ece9e2','#a3352f'),('#8f6a50','#2f3235'),('#c9c4b6','#3f6455')]
# Otro agente u otro módulo los dibuja, o en la foto hay obra.
FUERA={2039527009,
 728672221,310755768,1707724268,1775601636} # locales de la 15 que ya dibuja dist/unicentro.js con su aviso
# Pisos contados en la foto donde el Catastro trae otra cosa.
PISOS={1429839992:2}
# Los cuatro parques lineales arbolados (un punto de cada uno) y los juegos que se ven en la aérea.
PARQUES=[(-365,-2595),(-704,-2505),(-797,-2784),(-467,-2882)]
JUEGOS=[['juego',-431,-2664,.4,0],['gym',-421,-2655,.4,1],['gym',-424,-2650,.4,2]]
# Árboles nuevos por celda, donde el peso ya está en el tope.
TOPE={'-2_-9':2,'-3_-9':6,'-1_-9':4,'-4_-8':2,'-3_-8':2,'-5_-11':2,'-4_-11':6}
