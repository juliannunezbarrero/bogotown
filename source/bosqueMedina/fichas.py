"""Lo que se decidió mirando: tipo por lote de Catastro, kioscos de la portería y setos."""
TIPOS={
 # Carrera 5A, costado oriental, y Carrera 5, occidental: casas en terrazas de ladrillo claro, portones de madera y ventanal hundido.
 '008405007001':('terraza',dict(c='#c9aa80')),
 # Entre la Carrera 6 y la 5A: chalés de teja quemada.
 '008405008011':('chale',[dict(c='#c08a63'),dict(c='#b87f5a'),dict(c='#cfa27a')]),
 # Calle 134: casas grandes, cada una distinta (cubiertas de la aérea; fachadas supuestas).
 '008405009003':('casa',dict(c='#dcd3c2',t='#b0644a',m=1)),'008405009004':('casa',dict(c='#c9ced0',t='#c8d2d6',v=1)),
 '008405011015':('casa',dict(c='#c79468',t='#8a3f33',m=1)),'008405011016':('casa',dict(c='#e6e2d8',t='#c9c7be')),
 '008405011017':('casa',dict(c='#a9a59b',t='#8d9092',v=1)),'008405011018':('casa',dict(c='#e2dccd',t='#a9a89c',m=1)),
 '008405011019':('casa',dict(c='#c9c4b8',t='#9ea2a2',v=1)),'008405011020':('casa',dict(c='#f0ede5',t='#dfe0dc')),
 '008405011021':('casa',dict(c='#bfb9ac',t='#a3a6a4',m=1)),'008405011022':('casa',dict(c='#bd7450',t='#a8604a',m=1)),
 # Apartamentos.
 '008405013001':('apto',dict(c='#bd7552',b='l',t='#c4c2bb')),'008405014001':('apto',dict(c='#b5654a',b='l',t='#9c4034',a=1)),
 '008405015001':('apto',dict(c='#d9d5ca',h=1,t='#b9bab7')),'008405015002':('apto',dict(c='#dedad0',h=1,t='#b4b6b4')),
 '008405015003':('apto',dict(c='#e8e5dc',h=1,b='l',t='#4d5357')),
 '008405016001':('apto',dict(c='#b96d4c',b='l',t='#8f8d84')),'008405016002':('apto',dict(c='#bb7150',b='l',t='#9b9a93')),'008405016003':('apto',dict(c='#b96d4c',b='l',t='#c0beb7')),
 '008405011008':('cinta',dict(c='#e6e1d3',h=1,t='#cfcdc6')),'008405012001':('cinta',dict(c='#e6e1d3',h=1,t='#c4c3bd')),
 # Torres de la Carrera 5 (vistas desde la Universidad El Bosque).
 '008405006013':('cinta',dict(c='#dcc9ab',h=1,t='#c9c8c2',p=1)),'008405006014':('cinta',dict(c='#e9e8e2',h=1,t='#54705a')),
 '008405006015':('cinta',dict(c='#b8694a',t='#59605f',p=1)),'008405006017':('cinta',dict(c='#dcc9ab',h=1,t='#c6c0b2',p=1)),
 '008405006019':('cinta',dict(c='#b5664a',t='#a7a49c',p=1)),
 'octogono':('apto',dict(c='#bb9468',t='#d5d0c4')),
}
CASETAS={2219779586:1,2219779591:1,2219460108:0}
# Conjunto octagonal de la Carrera 7 # 130-50: tres de sus predios ya tienen modelo de fotos; éstos siguen su mismo ladrillo.
OCTOGONO=dict(predios=[2219464199,2219464200,2219464202,2219464204],fotos=[2219464201,2219464203,2219464205,2219464206,2219464207,2219464208,2219464209,2219140671])
# x, z, giro, radio, tipo: 0 oficina de ladrillo y vidrio, 1 cabina, 2 paradero abierto. Séptima con 132 (jun 2024).
KIOSCOS=[[720.6,-4461,.95,2.9,0],[726.2,-4447.65,.95,.72,1],[736.9,-4438.2,.95,2.3,2]]
# Seto recortado del conjunto octagonal sobre la Séptima (jun 2024).
SETOS=[[753.6,-4398.2,766.5,-4378,1.1,1.45],[776.5,-4362.2,790,-4340.5,1.1,1.3]]
# Brazos levantados junto a la cabina: x, z, giro, largo.
TALANQUERAS=[[727.25,-4448.4,.918,4.6],[725.1,-4446.85,-2.178,4.6]]
# Juegos junto a la reja de la Séptima (jun 2024) y en el prado entre la 134 y la Carrera 5A (aérea); bancas supuestas.
MUEBLES=[['juego',700.5,-4497,.7,0],['juego',941,-4688,.3,1],['juego',952,-4683,1.2,2],['banca',946,-4676,.2,0],['banca',934,-4683,1.6,1]]
