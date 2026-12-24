"""Ficha por predio de Bella Suiza (punto 46). Familias y opciones: las de source/santaBarbara/fichas.py, más
 q cierre del antejardín: 'reja' (murete de ladrillo con reja negra) 'alta' (jardinera honda de ladrillo) o 'piedra' (la misma, forrada en piedra).
; lo demás se reparte por uso, pisos y número de predio."""
naranja,rosado,tolete,beige,vino,pardo='#b06a50','#b37f6a','#c49a72','#b39a80','#8e4c3b','#a98a6c'
VISTAS={
 # Calle 129 (feb 2025 y jun 2024).
 2219144726:('suelta',dict(c=rosado,q='alta')),2219144750:('suelta',dict(c=naranja)),2219144746:('franja',dict(c='#e4e1d8',f='#33363a',h=1)),2219144718:('balcon',dict(c=beige,b='#3a3432',q='alta')),
 2219468329:('balcon',dict(c=tolete,b='#4a4038')),2219468314:('franja',dict(c=naranja,f='#33363a')),2219468313:('balcon',dict(c=tolete,b='#8f9390')),
 # Carrera 8 (feb 2025).
 2219148835:('franja',dict(c=naranja,f='#e6e3da')),2219148818:('suelta',dict(c=naranja)),2219148833:('suelta',dict(c=naranja)),2219148843:('balcon',dict(c='#d9d2c0',h=1)),2219148844:('balcon',dict(c=beige)),
 2219148867:('balcon',dict(c=pardo,b='#3a3230')),2219148840:('suelta',dict(c='#c99a52',h=1)),2219148838:('cinta',dict(c=naranja)),2219148837:('cinta',dict(c=naranja)),2219148831:('suelta',dict(c='#a85f45')),
 2219148825:('balcon',dict(c='#ddd6c6',b='#ddd6c6',h=1)),2219148824:('balcon',dict(c=pardo,b='#4a4038')),
 # Carrera 7D (feb 2025).
 2219148863:('balcon',dict(c=naranja,b='#e6e3da',q='alta')),2219148869:('balcon',dict(c=naranja,b='ladrillo',q='alta')),2219148870:('cinta',dict(c=naranja)),2219148865:('balcon',dict(c=naranja)),
 # Calle 128 y Calle 127C Bis, frente al parque (feb 2025).
 2219148871:('franja',dict(c=rosado,f='#b9b6ae')),1537155692:('franja',dict(c=naranja,f='#3d4659',q='reja')),1869937295:('franja',dict(c=naranja,f='#8d8a7c',q='reja')),1424327748:('cinta',dict(c=naranja,q='alta')),
 2219468349:('balcon',dict(c=naranja,b='#e6e3da')),
 # Calle 127A (feb 2025).
 130711554:('cinta',dict(c=naranja,q='alta')),1127255808:('cinta',dict(c='#d3cbb8',h=1)),919704433:('franja',dict(c='#e6e3dc',f='#6e564a',h=1,q='reja')),293654829:('balcon',dict(c=naranja)),141289321:('suelta',dict(c=naranja)),7127741:('franja',dict(c='#a5524a',f=rosado)),
 # Carrera 7B Bis (feb 2025).
 2219144751:('franja',dict(c=naranja,f='#8d8a7c',q='reja')),2219144754:('cinta',dict(c='#9a9384',h=1,q='reja')),2219144755:('suelta',dict(c=naranja)),
 # Carrera 7C (feb 2025).
 2219144735:('cinta',dict(c=naranja,q='alta')),2219144734:('suelta',dict(c='#b9bab8',h=1)),2219144753:('balcon',dict(c=naranja)),2219144756:('suelta',dict(c=rosado,q='alta')),
 1837959129:('suelta',dict(c=tolete)),1155306362:('balcon',dict(c=naranja)),2107058550:('balcon',dict(c=tolete,b='#33302e',v='#3f484d')),157708179:('balcon',dict(c=naranja)),
 # Carrera 7B (feb 2025).
 1460167486:('cinta',dict(c=naranja,q='reja')),255884618:('suelta',dict(c=naranja,q='reja')),235425362:('balcon',dict(c=rosado)),1868586615:('suelta',dict(c=rosado)),245667521:('franja',dict(c='#e6e3dc',f=naranja,h=1)),
 # Carrera 7D y 7B al salir de la 127, y Calle 127B (feb 2025 y jun 2024).
 1317047873:('cinta',dict(c=naranja,q='piedra')),300952137:('reticula',dict(c='#8f8678',h=1)),933581586:('balcon',dict(c=pardo,b='#3a3432')),906706457:('balcon',dict(c=naranja)),
 518649052:('balcon',dict(c=naranja,b='#a9a69c')),2131871647:('cinta',dict(c=naranja,q='reja')),123678490:('suelta',dict(c='#a5523f')),
 # Calle 129 junto al puente peatonal de la Novena, y Calle 128 (feb 2025).
 2219144729:('franja',dict(c=tolete,f='#33363a')),2219144719:('franja',dict(c='#a27a64',f='#33363a')),2219144717:('balcon',dict(c='#a27a64',b='#3a3432',q='alta')),
}
# Lo que no se vio: ladrillo naranja y rosado, y el tolete claro de los edificios nuevos.
MUROS=[naranja,naranja,naranja,'#a85f45',rosado,tolete,beige,pardo,'#b5694a']
# Los hace otra rama (Universidad El Bosque y su clínica) o quedaron fuera por foto.
FUERA={2218808842,2218808843,*range(2219140608,2219140623),2219144720,2219144721,2219144724,2219144722}
PISOS={}
# Sector catastral 008404, Bella Suiza (servicio de Catastro), en metros del juego.
SECTOR=[[914, -4089], [981, -3927], [996, -3883], [1023, -3827], [1118, -3665], [619, -3588], [542, -3760], [529, -3797], [423, -4019], [418, -4017], [388, -4080], [382, -4079], [296, -4254], [302, -4257], [274, -4316], [269, -4314], [173, -4512], [582, -4579], [672, -4477], [725, -4407], [875, -4162]]
# Al oriente de la Séptima, las calles 127A a 127C hasta la Transversal 5A. Más arriba es Las Delicias del Carmen, y al norte el Gimnasio Femenino.
LOMA=[[968,-3940],[1023,-3827],[1128,-3672],[1196,-3694],[1214,-3846],[1222,-3966],[1172,-4086],[1168,-4196],[1048,-4186],[1008,-4146],[946,-4022]]
# Un punto de cada parque con copa cerrada en la aérea: Bella Suiza, el de la 127C Bis y Ginebra Norte.
PARQUES=[(745,-4040),(760,-3945),(648,-3790),(770,-4340),(735,-4390)]
# Lo que se ve en foto y en OSM: bancas de la plazoleta, juegos, canastas, cestas y gimnasio.
MOBILIARIO=[['juego',752,-3972,.5,0],['juego',742,-3977,2.1,1],['juego',835,-4322,.4,0],['juego',738,-4311,.4,1],['juego',682,-4371,.4,2],['gym',724,-3969,.3,1],['gym',729,-3967,.3,2],
 *[['banca',x,z,.27,k%4] for k,(x,z) in enumerate([(770.4,-3987.4),(766.9,-3985.2),(745.8,-3986.1),(717.7,-3978.1),(752.1,-3985.6),(739.2,-3983.7),(709.8,-3976)])],
 *[['cesta',x,z,.2,k%2] for k,(x,z) in enumerate([(779,-3993.3),(760.2,-4047.4),(748.7,-4075.8),(734.2,-4111.8),(719.9,-3979.5)])]]
# Caseta de la asociación de vecinos, Carrera 7B con 127C Bis.
CASETA=[779.2,-3988,1.17]
# Edificios que se ven en la foto y en la aérea y no están en el mapa de predios: Valbella (huella de OSM 660514229) y su vecino de la
# Carrera 7B, trazado sobre la aérea; y los dos de siete pisos de la Carrera 6 # 127B-18, igual. El predio 2219468343 es un retazo que queda dentro de Valbella: no se dibuja.
NUEVOS={660514229:('franja',dict(c='#a98a6c',f='#8d8a7c'),5,[(807.5,-4107.9),(790.6,-4101.4),(813.8,-4040.3),(830.7,-4046.7)]),
 46000001:('balcon',dict(c=naranja,b='#e6e3da'),7,[(766.7,-4069.4),(785.9,-4075.9),(800,-4045),(809,-4039),(810,-4024.4),(785,-4016)]),
 46000002:('suelta',dict(c=naranja,q='alta'),7,[(1139.1, -4044.5), (1146.1, -4047.8), (1146.2, -4042.4), (1156.0, -4019.9), (1151.1, -4017.3)]),46000003:('suelta',dict(c=naranja),7,[(1137.3, -4079.2), (1145.3, -4085.3), (1157.5, -4078.8), (1155.6, -4060.9), (1148.6, -4057.7)])}
TAPADOS=[2219468343]
# Lotes y esquinas con arboleda cerrada que el mapa no trae como parque.
BOSQUETES=[[(782,-4008),(812,-4021),(832,-4036),(838,-4030),(800,-3992),(786,-3990)],[(1010,-3945),(1060,-3965),(1070,-3930),(1020,-3910)],[(1068,-3962),(1118,-3985),(1128,-3968),(1085,-3943)]]
# Cercos a lo largo de una calle: tipo, nombre de la vía, desde y hasta (se proyectan sobre el eje) y lado (1 a la derecha del trazo).
#  verde  murete de concreto con reja verde, Calle 127B # 6A-1     blanco  tapia blanca con remate de teja, Calle 127C # 6-20
CERCOS=[('verde','Calle 127B',(1054,-3969),(1121,-3998),1),('blanco','Calle 127C',(1028,-4046),(1066,-4062),-1)]
