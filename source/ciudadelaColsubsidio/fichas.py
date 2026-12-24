"""Fichas de la Ciudadela Colsubsidio (punto 50). Agrupación (nombre en OSM) -> familia y color.
Familias (dist/ciudadelaColsubsidio.js):
 punta     multifamiliar de cinco pisos: crujías en punta con ventana de cinco lados, punto fijo hundido con franja de lámina
 puntaRecta  igual, con la ventana alta rectangular (Calle 81)
 arco      bloque de seis pisos: torres de balcón enmarcadas en concreto que rematan en arco
 pilastra  bloque de cinco pisos sin puntas, con pilastras pintadas a los lados de las ventanas
 puntaCrema, puntaVerde: con paneles claros bajo cada ventana, o con toda la franja de ventanas pintada
 pilastra, terraza y quiebre: bloques de cinco a siete pisos con pilastras azules, con balcones corridos y con techo claro
 hilera    casas de tres pisos en fila, con patio atrás que los dueños ya techaron
f: color de la franja del punto fijo o de la pilastra. «visto» lleva la fecha de la vista de calle; lo demás es supuesto."""
VERDE,ROJO,AMARILLO,AZUL='#3f6446','#8e2f2b','#c59a3f','#5b7fc0'
AGRUPACIONES={
 'Bocore':('punta',dict(f=VERDE,visto='ene 2025')),'Tucurinca':('punta',dict(f='#a83229',visto='ene 2025')),
 'Pacabuy':('punta',dict(f=ROJO,visto='oct 2025')),'Haycatá':('punta',dict(f=AMARILLO,visto='oct 2025')),
 'Siete Cueros':('punta',dict(f=VERDE,visto='ene 2025')),'Los Sauces':('punta',dict(f=VERDE,visto='ene 2025')),
 'Yarumos':('punta',dict(f=VERDE)),'Ocobos':('punta',dict(f=VERDE)),'Tamarindos':('punta',dict(f=VERDE)),
 'Cipreses':('punta',dict(f=VERDE)),'Arrayanes':('punta',dict(f=VERDE)),
 'Los Cedros':('puntaRecta',dict(f='#b39a6c')),'Los Gualandayes':('puntaRecta',dict(f='#b39a6c',visto='ene 2025')),
 'Urapanes':('puntaRecta',dict(f='#7a332f',visto='ene 2025')),'Los Mirtos':('puntaRecta',dict(f='#7a332f')),
 # Sector 2: hacia Unicentro de Occidente, el colegio y la iglesia.
 'Los Naranjos':('pilastra',dict(f='#4f74bd',visto='ene 2025')),'Arces Azules':('arco',dict(f='#4a5a66',visto='ene 2025')),
 'Los Arces Amarillos 1':('terraza',dict(f='#c08a34',visto='ene 2025')),'Los Arces Amarillos 2':('terraza',dict(f='#c08a34',visto='ene 2025')),
 'Los Alisos':('quiebre',dict(f='#8d8d86',visto='ene 2025')),'Frailejones':('punta',dict(f=VERDE)),
 'Los Limoneros':('punta',dict(f=VERDE,visto='ene 2025')),'Las Ceibas':('punta',dict(f=VERDE)),
 # Sector 3: los dos círculos del norte.
 **{n:('puntaCrema',dict(f='#c08a55',visto='ene 2025')) for n in('Los Abedules','Los Chicala','Palmacera','Pimientos')},
 **{n:('puntaVerde',dict(f='#4f8f6a',visto='ene 2025')) for n in('Tibares','Higuerillos','Los Raques','Los Saucos')},
 'Los Pinos':('punta',dict(f=VERDE)),'Los Cambulos':('punta',dict(f=VERDE)),'Los Robles':('punta',dict(f=VERDE)),
 'Los Agapantos 1':('quiebre',dict(f='#a89f8c')),'Los Agapantos 2':('quiebre',dict(f='#a89f8c')),'Los Tulipanes':('quiebre',dict(f='#a89f8c')),
 'Colegio':('aula',dict(f='#1557c0',visto='ene 2025',cerca=1)),
}
# Colegio Ciudadela y centro médico, predio por predio. aula: cuatro techos de teja en punta alrededor de una cruz clara; nave: dos aguas de teja;
# patio: techo plano de teja; coliseo: cubierta blanca; acceso: edificio de la entrada por la Calle 83; bajo: un piso con techo gris.
EQUIPOS={**{i:('aula',2) for i in(2204829224,2204829226,2204829231,2204829233,2204825088,2204825089,2204825094)},
 **{i:('nave',2) for i in(2204829225,2204829232,2204825092,2204825093,2204829227,2204825090,2204825091,2204829229)},
 2204829228:('nave',1),2204829234:('patio',2),2204829235:('coliseo',3),2204829230:('acceso',2),
 **{i:('bajo',1) for i in(2204497428,2204829222,*range(2204829211,2204829222),2204829223)}}
# Iglesia: círculo, torre y casa cural. Se dibuja aparte.
IGLESIA=2204497423
# Predios que el catastro trae como edificio de cinco pisos y en la aérea son parqueadero a cielo abierto.
PARQUEADEROS={2204165660:'asfalto',2204165655:'concreto',2204165647:'concreto',2204165644:'concreto'}
# Un piso: el supermercado de la Rotonda.
SUPER={2204165651}
# Copas sueltas de la plaza central, vistas en la aérea (x, z, alto).
COPAS=[(-8616.6,-978.2,6),(-8609.7,-947,7),(-8597.5,-966,5.5),(-8606,-1026,5)]
# Templete en el centro de la Rotonda.
TEMPLETE={2204165663}
ROTONDA=(-8666.6,-861.3)
# Galería de locales: radio de las columnas, radio del muro, y ángulos (grados) de cada ala.
GALERIA=(38.2,41.8,[(38,111),(130,188)])
# Filas de casas: el catastro les pone los cinco pisos de la agrupación; en la aérea son casas con patio y sombra corta.
HILERAS={2204501518,2204501521,2204501524,2204501526,2204501527,2204505657,2204505659,2204161537,2204161538,2204165636,2204165637,2204165638,
 2203821617,2203825751,2203825753,2203825755,2203825756,2203825749}
# Plazoleta redonda en el centro del círculo del noroccidente (sep 2021): materas con árboles, pérgola y locales. Punto cercano al centro.
PLAZOLETA=(-8774,-1879)
# Agrupaciones con la reja verde; en las otras que se vieron es negra.
REJA_VERDE={'Bocore','Pacabuy','Siete Cueros','Los Sauces','Los Limoneros'}
