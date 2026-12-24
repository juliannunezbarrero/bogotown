"""Ficha por predio de Colina Campestre sur (punto 47a): tipo de torre, pisos corregidos y cerramiento de cada conjunto.
Los tipos (muro, ritmo de vanos, balcones, remate) están en dist/colina.js, tabla `tipos`; aquí sólo se dice cuál va en cada predio.
Lo visto en la calle lleva dirección y fecha; 'aérea' es la imagen de Esri. Pisos: Catastro, salvo donde se corrige."""
# últimos cinco números del predio -> (tipo, opciones). pisos: corrige Catastro; de: primeros números si hay duda.
TORRES={
 # Prados de la Colina I (Cra. 59A # 135-1, ene 2025): ladrillo rojo, balcones al centro, puntas en pañete ocre.
 '28257':('prados',{}),'28258':('prados',{}),'28260':('prados',{}),'28259':('salon',dict(pisos=1,teja=1)),'28256':('caseta',dict(pisos=1)),
 # Prados de la Colina II (Cl. 134 # 59A-2, mar 2024): ladrillo rosado, esquinas crema y buitrones.
 '28261':('prados2',{}),'28262':('prados2',{}),'28264':('prados2',{}),'28265':('prados2',{}),'28266':('prados2',{}),'28263':('caseta',dict(pisos=1)),
 # Cra. 59A # 134-54 (feb 2025): ladrillo escalonado con machones; arco de ladrillo en la portería.
 '28273':('machones',dict(pisos=6)),'28274':('machones',dict(pisos=7)),
 # Guadalquivir (Cl. 135, nov 2025): rosetas de ladrillo, franjas ocres con ventana en punta, teja, reja blanca.
 '28270':('guadalquivir',{}),'28271':('guadalquivir',{}),'28272':('guadalquivir',dict(pisos=2)),
 # Pinar de Gratamira (Cl. 136 con Cra. 59A, ene 2025): ladrillo naranja, vidrio corrido, balcones de baranda oscura y alero gris.
 '24166':('pinar',{}),'24167':('caseta',dict(pisos=1)),
 # Monterrey y Segovia (Cra. 59A # 136-7, ene 2025): ladrillo salmón con balcón claro; y paños gris azul con ladrillo.
 '24171':('monterrey',{}),'24168':('segovia',{}),
 # Portón de Gratamira (Cra. 59A # 136-91, al fondo, ene 2025): crema con franjas vinotinto.
 '24169':('porton',{}),'24170':('porton',{}),
 # Cra. 59A # 136-65 (ene 2025): bloque largo de ladrillo con franjas vinotinto, reja negra con seto.
 '24172':('largo',{}),'28275':('largo',{}),
 # Parques de la Colina (visto desde Cra. 58B # 136-47, ene 2025): ladrillo con ventanas corridas, muro rústico y reja.
 **{k:('corridas',{}) for k in '24160 24161 24162 24173 24174 24175 24176 24177 24178 24179 95208 95209 95210 95211 95212 95213 20064 20066 91105 99303'.split()},
 # Parques de la Colina II (visto desde Cra. 58C # 134-51, feb 2025): torres naranja con techo de teja.
 '28276':('teja12',{}),'24180':('teja12',{}),'95216':('teja12',{}),'24182':('salon',dict(pisos=2,teja=1)),'24181':('salon',dict(pisos=1)),'95215':('salon',dict(pisos=2,teja=1)),'95214':('salon',dict(pisos=1)),
 # Accanto (Cra. 58B con Cl. 137A, ene 2025): ladrillo con paños crema, balcones grises y zócalo calado.
 **{k:('accanto',{}) for k in '95217 95218 95219 95220 95221 95222 95223 91106 91107'.split()},
 # Rincón de Iberia (Cra. 58A # 135A-42, ene 2025): ladrillo amarillo con cajas de ladrillo vinotinto bajo cada ventana; seto alto.
 **{k:('iberia',{}) for k in '95201 95202 95203 95204 95205 95207'.split()},'95206':('salon',dict(pisos=3)),
 # Agrupación El Poblar (Cra. 58C # 134-51, feb 2025): concreto gris con antepechos de ladrillo.
 '99299':('poblar',{}),'99300':('poblar',{}),'99301':('poblar',{}),'99302':('poblar',{}),'99298':('caseta',dict(pisos=1)),
 # Áticos Colina Norte (Cra. 58 # 134A-50, feb 2025): ladrillo rosado, ventanas blancas anchas, reja negra.
 '58048':('aticos',{}),'58049':('aticos',{}),'54021':('aticos',{}),'54022':('aticos',{}),
 # Cra. 57 # 134-77 (feb 2025): ladrillo con miradores en chaflán, terrazas arriba y muro alto con reja.
 **{k:('miradores',{}) for k in '58054 58055 58056 58057 58058 58059'.split()},
 # Sólo aérea: torres de cubierta de teja roja junto a la 134.
 '58061':('teja12',{}),'8611':('teja12',{}),'8612':('teja12',{}),'58060':('caseta',dict(pisos=1)),
 # Cra. 55A # 134A-45 (feb 2025): bandas de ladrillo y piedra con locales; al norte, ladrillo con cajas grises arriba.
 '4524':('bandas',{}),'4526':('bandas',{}),'4517':('cajas',{}),'4518':('cajas',{}),
 # Edificio La Arboleda II (Cra. 56A # 136-60, feb 2025): ventanas de piso a techo con barandita; escalinata.
 '4519':('arboleda',{}),'4521':('arboleda',{}),'4525':('miradores',{}),
 # Beamonte (Cl. 137 # 55A-52, feb 2025): ladrillo, ventana corrida blanca y balcones grises.
 '4523':('beamonte',{}),'4520':('beamonte',{}),'4513':('beamonte',{}),'4516':('beamonte',{}),
 '4512':('aticos',{}),'4515':('aticos',{}),'416':('corridas',{}),'417':('corridas',{}),'4514':('caseta',dict(pisos=1)),
 # Sólo aérea: tres torres en cruz junto a la 134 con 55A.
 '8608':('monterrey',{}),'8609':('monterrey',{}),'8610':('monterrey',{}),
 # Arany y San Rafael (aérea): torres de 18 pisos sobre plataforma; el predio de Catastro es la plataforma.
 '4527':('accanto',dict(plataforma=1)),'424':('accanto',dict(plataforma=1)),
 # Camino de la Colina y Hacienda Reservada (Cra. 54D # 134-74, ene 2025): ladrillo jaspeado, balcones curvos de concreto.
 **{k:('curvos',{}) for k in '46889 46890 46891 46893 50977'.split()},
 # Altos de la Hacienda (Cra. 54D # 135-28, feb 2025): ladrillo con eje de balcones en concreto y corona de vidrio.
 '46892':('altos',{}),'42792':('altos',{}),'42794':('altos',{}),'42793':('caseta',dict(pisos=1)),
 # Condado de la Colina (Cra. 54D # 135-58, feb 2025): gris azulado y ladrillo, balcones de reja negra, plataforma de ladrillo.
 '46886':('condado',{}),
 # Sólo aérea.
 '46884':('segovia',{}),'46885':('segovia',{}),'46887':('aticos',{}),'46888':('aticos',{}),'50976':('corridas',{}),
 '24165':('plaza',{}),'24163':('plaza',dict(pisos=2)),'24164':('plaza',dict(pisos=2)),
 '46880':('corridas',{}),'46881':('corridas',{}),'46882':('corridas',{}),'46883':('corridas',{}),'42789':('corridas',{}),'42790':('corridas',{}),'42791':('curvos',{}),
}
# Cuerpos trazados a mano (el predio de Catastro no es la torre): predio -> [[piso inicial, piso final, contorno]].
# Arany: plataforma y tres torres de 17 m de fondo contra el costado occidental. San Rafael: tira de 17 m y torre de 20 m contra el oriental.
CUERPOS={
 '4527':[(1,18,(-3307.6,-4275.3),(-3316.6,-4382.2),2,38,17),(1,18,(-3302.9,-4275.7),(-3311.9,-4382.6),40,74,17),(1,18,(-3307.6,-4275.3),(-3316.6,-4382.2),76,111,17)],
 '424':[(1,18,(-3222.1,-4334.5),(-3217.6,-4271.3),1,63,17),(1,18,(-3199.6,-4405),(-3202.3,-4341),24,63.5,21)],
}
# Conjunto de OpenStreetMap -> cerramiento (tabla `cierres` de dist/colina.js) y si lleva portería con caseta.
CONJUNTOS={
 578682785:('seto',1),894038648:('seto',1),1022654292:('verde',1),1022654293:('negra',0),1022671672:('negra',1),1022671673:('negra',1),
 1022654294:('blanca',1),1189861289:('setonegra',1),1022671674:('rustico',1),1584259126:('rustico',0),877663580:('setonegra',0),
 1022671667:('gris',1),1022671668:('setoalto',1),1022671669:('negra',1),1022671670:('negra',1),1022671671:('verdegris',1),
 1374557199:('negra',1),1301780852:('gris',1),1527291690:('negra',1),1527291692:('negra',1),1527291693:('gris',1),1527291695:('gris',1),
 1527291696:('gris',1),1527291697:('gris',1),1527291700:('negra',1),270512231:('negra',1),693976328:('gris',1),693976329:('gris',1),
}
# Conjuntos con patio de adoquín o ladrillo entre las torres, según la aérea.
PATIOS=[578682785,894038648,1022654292,1022654293,1022671672,1022671667,1022671674,1584259126,1374557199,1022671671,1527291697,1527291696,1301780852,1527291690,1527291700]
# Torres cuyo conjunto no está en OSM: cierre según su tipo, a cuatro metros y medio de la huella.
CIERRE_TIPO=dict(miradores='alto',aticos='negra',beamonte='gris',cajas='setoalto',corridas='negra',curvos='gris',teja12='verdegris',monterrey='negra',arboleda='negra',altos='negra')
# Casas (dist/colina.js, casa()): villas blancas de los años ochenta con culata de madera y vidrio, teja y chimenea (Cra. 57A # 134A-28, mar 2024),
# y casas en hilera de ladrillo con cubierta empinada, buhardillas y reja azul (Cra. 57 # 136-1, feb 2025).
HILERAS='54038 54051 54052 4522 54111 54112 54113 54114'.split()
# Manzanas de villas entre la Cra. 58 y la 55A; los locales de la 58 y la 138 conservan su casa con comercio.
VILLAS=[(-3712,-4335),(-3700,-4060),(-3560,-4075),(-3400,-4175),(-3330,-4260),(-3340,-4400),(-3700,-4400)]
# Tramos sueltos de reja: la parroquia, con el paso libre frente a la escalinata.
LINEAS=[('negra',-4063.4,-4368.3,-4045.6,-4370.8),('negra',-4037.4,-4372,-4019.6,-4374.6)]
# Juegos y bancas [x, z, rumbo]: el de la Calle 136 está en OSM y en foto (ene 2025); los demás se ven en la aérea.
PARQUES=[(-3851,-4112,.1),(-4142,-3981,.6),(-3560,-4367,.1),(-3364,-4102,0),(-3661,-3996,.1),(-3152,-4243,0)]
ZONA=(-4260,-4500,-2990,-3880) # de la Boyacá al canal y de la Calle 134 a la 138
CELDAS=[f'{i}_{j}' for i in range(-17,-11) for j in range(-18,-13)]
# Árboles nuevos por celda: las copas mayores primero, hasta donde da el peso de lejos (source/colina/peso.mjs).
TOPE={'-16_-15':90,'-16_-16':90,'-15_-16':95,'-15_-15':38,'-14_-15':26,'-14_-16':90,'-13_-16':60,'-13_-15':4,'-12_-16':16,'-12_-15':0,'-14_-17':0,'-13_-17':0,'-17_-15':0,'-17_-16':0,'-16_-17':4,'-15_-17':6}
