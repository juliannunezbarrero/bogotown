"""Ficha por predio de Santa Ana Oriental. La cubierta de cada uno (cubiertas.json) se leyó de la aérea; pisos y huella, de Catastro.
Familias de casa (dist/santaAna.js):
 teja     casa de teja de barro a dos o cuatro aguas, muro blanco, crema o de ladrillo, balcón de madera y chimenea
 moderna  cubierta plana con antepecho, machones, ventanal hundido y losa volada
 hilera   casas de ladrillo en serie, con vitral en culata, garaje y chimenea al frente (Carrera 5A # 108A-55)
 conjunto casas de ladrillo a dos aguas, casi sin ventanas a la calle, con portería (Calle 110A # 5-2)
Las demás son edificios de apartamentos con las familias de laCabrera.js (cintas, terrazas, miradores, vanos, sobrio).
Cierre del lote (z): muro, mixto (murete de piedra o ladrillo con seto alto encima), teja (muro con caballete de teja), reja (muro con reja negra encima), seto, piedra, listones, abierto.
Opciones: c color del muro; m material (panete, ladrillo, arena, piedra); g portón; p pisos. Lo visto en la calle lleva dirección y fecha."""
blanco,crema,beige,gris,oscuro='#ece9e0','#e8dfca','#cdb48c','#a9abab','#55585a'
naranja,claro,rosado,tierra='#b5694a','#c4835f','#b0705a','#9c5a42'
CASAS={
 # Carrera 5A # 108A-55 (feb 2025): hilera de ladrillo con vitrales en culata, chimeneas y escalera de piedra.
 '45453':('hilera',dict(m='ladrillo',z='adoquin')),'70409':('hilera',dict(m='ladrillo',z='seto')),'16536':('hilera',dict(m='ladrillo',z='muro')),
 # Calle 110A # 5-2 (jun 2023): conjunto de ladrillo a dos aguas, portería y parqueo con rayas.
 '52373':('conjunto',dict(m='ladrillo',z='abierto',po=1)),
 # Calle 109 # 4-90 (oct 2023): blanca, machones y ventanales; al lado, ladrillo con jardineras de concreto.
 '73111':('moderna',dict(m='panete',c='#f1f1ee',z='seto',g='me_g1')),'34942':('moderna',dict(m='panete',c='#c9cccc',z='reja',g='me_g6')),
 # Carrera 5 # 108A-67 (feb 2025): ladrillo arena, balcón blanco y portón negro de listones; al lado, teja y ladrillo.
 '8945':('moderna',dict(m='arena',z='listones',g='negro')),'1690':('teja',dict(m='panete',c=blanco,z='muro',mz='ladrillo',g='me_g2')),
 # Calle 111 # 3A-98 (feb 2025): muro beige con reja negra encima y portón café.
 '79527':('moderna',dict(m='panete',c=blanco,z='reja',cz=beige,g='me_g2')),
 # Calle 111 # 3-2 (feb 2025): casa de concreto en obra detrás de un muro blanco rústico.
 '72508':('moderna',dict(m='cemento',c='#a7a59e',z='muro',cz='#ecebe6',g='negro')),
 # Calle 112 # 5A-50 (feb 2025): crema, caballete de teja en el muro, balcón de madera; al lado, ladrillo.
 '2871':('teja',dict(m='panete',c='#e6dcc0',z='teja',g='me_g1',b=1)),'86990':('teja',dict(m='ladrillo',z='reja',g='bme_q0')),
 # Calle 110A # 4-48 (jun 2023): ladrillo con seto y tejadillo sobre la puerta; al lado, crema de un piso.
 '94557':('teja',dict(m='ladrillo',z='seto',g='bme_q0')),'14177':('moderna',dict(m='panete',c='#d8c6a0',z='muro')),
 # Calle 108A # 4-30 (feb 2025): ladrillo con cubierta de pizarra, setos bajos y parqueo de adoquín.
 '14285':('teja',dict(m='ladrillo',t='#4a5053',z='abierto')),'60914':('teja',dict(m='ladrillo',t='#4a5053',z='abierto')),
 # Carrera 2 # 109-98 (feb 2025): ladrillo claro, columna de piedra, pérgola y cierre de listones oscuros.
 '98108':('moderna',dict(m='arena',z='listones',g='listones',q=1)),
 # Carrera 1 # 108A-56 (feb 2025): blanco y madera detrás de un seto alto y corrido.
 '12623':('moderna',dict(m='panete',c=blanco,z='seto',q=1)),'95177':('teja',dict(m='panete',c=blanco,z='seto')),
 # Carrera 1 Este # 110A-81 (feb 2025): murete de piedra con seto muy alto y corrido.
 '35298':('moderna',dict(m='panete',c=blanco,z='mixto',mz='piedra')),
}
EDIFICIOS={
 # Carrera 1 # 110-12 (feb 2025): terrazas de ladrillo claro, chimeneas y muro de piedra con reja.
 '59543':('terrazas',dict(c=claro,ch=3,lado='o',z='piedra',g='bme_q0',po=1)),'51443':('terrazas',dict(c=claro,ch=3,lado='o',z='piedra',g='bme_q0')),
 # Calle 108A # 4-46 (feb 2025): ventanas corridas de lado a lado entre antepechos de ladrillo.
 '51845':('cintas',dict(c=naranja,lado='n',retiro=0,z='abierto')),'32878':('miradores',dict(c=naranja,ch=1,lado='n',retiro=0,z='abierto')),
 # Calle 109 con Carrera 2 Este (feb 2025): torres de ladrillo pegadas al cerro, escalonadas; garaje con reja.
 '27357':('vanos',dict(c=naranja,pisos=5,retiro=0,ch=1,z='abierto')),'75710':('miradores',dict(c=naranja,pisos=7,retiro=3,altos=3,ch=2,z='abierto')),'38811':('terrazas',dict(c=naranja,pisos=6,ch=1,z='abierto')),
 '38869':('terrazas',dict(c=naranja,ch=2,z='abierto')),
 # Carrera 5A # 108A-55, costado occidental (feb 2025): ladrillo con ventanas corridas y esquinas en vidrio, reja negra con hiedra.
 '40238':('cintas',dict(c=naranja,z='reja',mz='ladrillo')),'88785':('cintas',dict(c=naranja,z='reja',mz='ladrillo',po=1)),
 # Calle 111 # 3-10 (feb 2025): conjunto de ladrillo tras murete, reja y árboles; garaje en rampa.
 '36881':('terrazas',dict(c=naranja,ch=3,z='reja',mz='ladrillo',g='me_g2')),
 # Calle 109B (oct 2023): conjuntos de ladrillo escalonados contra el cerro, detrás de un muro de piedra.
 '89441':('terrazas',dict(c=naranja,pisos=5,retiro=3,altos=2,ch=3,z='piedra')),'26019':('terrazas',dict(c=naranja,pisos=5,retiro=3,altos=2,ch=2,z='piedra')),'17158':('miradores',dict(c=naranja,pisos=5,retiro=3,altos=2,ch=2,z='piedra')),
 # Vistos sólo desde el aire: ladrillo por sombra y terrazas.
 '13845':('cintas',dict(c=tierra,retiro=0,ch=2,z='seto')),
 '283':('cintas',dict(c=claro,ch=1,z='seto')),'54139':('terrazas',dict(c=naranja,retiro=0,ch=1,z='seto')),
 '92479':('cintas',dict(c=claro,z='seto')),'8815':('terrazas',dict(c=naranja,b='concreto',retiro=0,ch=2,z='seto')),'97590':('vanos',dict(c=naranja,retiro=0,ch=1,z='muro')),
 '5140':('terrazas',dict(c=naranja,retiro=0,z='seto')),'74795':('terrazas',dict(c=naranja,retiro=0,ch=1,z='seto')),
}
# Puntos del borde sin casa detrás que en la calle tienen cierre propio: tipo, desde, hasta.
MUROS=[]
