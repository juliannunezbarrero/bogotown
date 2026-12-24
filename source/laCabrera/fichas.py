"""Ficha por predio de La Cabrera. Familias (dist/laCabrera.js):
 cintas   ventanas corridas y hundidas entre antepechos de ladrillo, con las esquinas en vidrio
 terrazas balcones corridos con antepecho macizo y matas, junto a paños de ventana
 miradores columnas de ventana en bahía, con chaflán
 vanos    ladrillo liso con ventanas sueltas
 rombos   ventanas en rombo sobre ladrillo liso (Calle 84A con 7A)
 sobrio   fachada de oficina o de piedra oscura, con marco claro
Opciones: c color del muro; b antepecho del balcón ('losa' oscura con baranda, 'concreto', 'punta'); lado de la portería (n, s, o, e);
h muro de concreto o pañete; v todo en vidrio; m marco claro; n marco claro ancho por ventana; e escalinata; pisos; retiro (m) y altos (pisos que se retiran);
ch chimeneas; p porche de piedra. Lo visto en la calle lleva su fecha; el resto se reparte por época y tamaño del predio."""
rojo='#a35640'
naranja,rosado,tierra,claro,vino='#b5694a','#b0705a','#9c5a42','#c4835f','#8e4c3b'
FICHAS={
 # Calle 86 entre 10 y 11, costado norte (calle, jun 2024): balcones corridos de ladrillo, esquina en vidrio, parqueo en adoquín.
 478220755:('terrazas',dict(c=naranja,ch=2,lado='s')),587231800:('terrazas',dict(c=naranja,ch=1,lado='s')),542775747:('cintas',dict(c=naranja)),41004757:('cintas',dict(c=rosado)),
 841739843:('sobrio',dict(c='#8b8c88',m=1)),1662556536:('cintas',dict(c=claro)),
 # Carrera 10 # 86-63 y su gemelo (jun 2024): muro de piedra, portón de listones y balcón de losa oscura con baranda.
 657588216:('terrazas',dict(c=naranja,b='losa',p=1,retiro=0,lado='e')),950016965:('terrazas',dict(c=naranja,b='losa',retiro=0)),
 # Calle 87 entre 10 y 11 (feb 2025).
 744066351:('terrazas',dict(c=claro,ch=1)),1840676066:('cintas',dict(c=claro,ch=1)),
 # Carrera 9 entre 86 y 87, costado oriental (feb 2025): miradores con chaflán, jardinera escalonada y chimeneas.
 1558261149:('miradores',dict(c=naranja,ch=2)),288197056:('cintas',dict(c=naranja,ch=2)),1171168874:('miradores',dict(c=naranja,ch=3)),
 1166985412:('miradores',dict(c=rosado,ch=2,lado='o')),851484850:('cintas',dict(c=tierra,lado='o')),
 1184312375:('cintas',dict(c=claro,ch=2)),1905703162:('terrazas',dict(c=naranja,ch=2)),276843819:('sobrio',dict(c='#d2cdc2')),1430418139:('terrazas',dict(c=rosado)),
 # Calle 86 con 8 (jun 2024): torre de ladrillo con machones; al lado, oficinas blancas.
 2134042120:('miradores',dict(c=naranja,ch=3)),8533613:('sobrio',dict(c='#d9d6cd',m=1)),
 # Carrera 8 costado oriental (feb 2025): piedra casi negra con marcos blancos; detrás, ladrillo claro.
 87606115:('sobrio',dict(c='#1f2328',m=1,n=1)),1967046907:('sobrio',dict(c='#b9b6ae',m=1)),1446087870:('cintas',dict(c=claro)),
 # Calle 86 costado sur.
 599002095:('terrazas',dict(c=naranja,ch=3,lado='e')),1868598711:('cintas',dict(c=naranja,ch=1)),2089048867:('miradores',dict(c=rosado,ch=2)),
 # Al norte de la 87.
 542975938:('vanos',dict(c=naranja,ch=2)),1862502881:('cintas',dict(c=claro)),707296291:('cintas',dict(c=naranja,lado='s')),1380971218:('sobrio',dict(c='#d2cdc2')),
 328375524:('terrazas',dict(c=rosado,ch=1)),601336457:('cintas',dict(c=rosado)),
 # Calle 85 a 84C: el fondo de las manzanas.
 803125207:('terrazas',dict(c='#dfddd6',h=1,ch=1)),1955112978:('cintas',dict(c=tierra)),1719512063:('sobrio',dict(c='#d2cdc2')),905561991:('cintas',dict(c=naranja,ch=1)),
 1234520723:('terrazas',dict(c=naranja,ch=2)),
 # Entre la 85 y la 84A (carrera 9 con 84C, feb 2025: balcones en punta con reja, escalinata y jardín).
 640049399:('cintas',dict(c=rosado)),216635523:('cintas',dict(c=claro,ch=1)),169327361:('vanos',dict(c=rojo,retiro=0,lado='o')),884475395:('cintas',dict(c=tierra)),
 1047505455:('vanos',dict(c=rojo,retiro=0,e=1,lado='n')),940356284:('cintas',dict(c=claro,ch=1)),205262273:('sobrio',dict(c='#59666c',v=1,retiro=0)),682889475:('cintas',dict(c=claro)),
 326235542:('cintas',dict(c=naranja)),117619906:('terrazas',dict(c=tierra)),889164126:('miradores',dict(c=claro,ch=1)),1674346378:('cintas',dict(c=rosado)),318279188:('cintas',dict(c=naranja)),
 928779934:('terrazas',dict(c=claro)),1195052570:('sobrio',dict(c='#d2cdc2')),1207887746:('miradores',dict(c=naranja,ch=1)),530430213:('terrazas',dict(c=naranja,ch=1)),
 1763404269:('miradores',dict(c=rosado,ch=1)),
 1470414927:('terrazas',dict(c=naranja,ch=2)),2009198005:('terrazas',dict(c=claro,b='losa',e=1,retiro=0,lado='o')),2028201627:('terrazas',dict(c=claro)),1621290864:('vanos',dict(c=naranja,retiro=0,lado='e')),
 94477189:('terrazas',dict(c='#d3b9a6',h=1,b='concreto',retiro=0,lado='e')),820176092:('terrazas',dict(c=claro,ch=1)),
 # De la 84A a la 82.
 718561850:('sobrio',dict(c='#d9d6cd',m=1)),1709768071:('terrazas',dict(c='#7c7c78',h=1,b='losa',retiro=0,lado='s')),524439941:('terrazas',dict(c=claro,b='concreto',p=1,retiro=0,lado='s')),1618466363:('terrazas',dict(c=naranja,b='losa',lado='s')),
 662295499:('vanos',dict(c=rosado,retiro=0,lado='o')),1207008063:('vanos',dict(c=naranja,retiro=0,lado='o')),1859134825:('miradores',dict(c=vino,retiro=0,lado='o')),1045100356:('terrazas',dict(c=naranja,e=1,lado='n')),
 2043701970:('terrazas',dict(c='#d8d3c7',h=1,b='concreto',lado='n')),1776400294:('terrazas',dict(c=naranja,ch=2)),1500391230:('cintas',dict(c=rosado)),
 1668895879:('terrazas',dict(c=naranja,ch=2)),1923222126:('cintas',dict(c=naranja,p=1,lado='s')),1241184106:('cintas',dict(c=claro,e=1,lado='o',ch=1)),1829400122:('sobrio',dict(c='#d8cdb8',m=1,lado='o')),1206783510:('vanos',dict(c=naranja,lado='o')),
 1703154614:('terrazas',dict(c=tierra)),622909193:('cintas',dict(c=claro)),1312973455:('cintas',dict(c=naranja)),751714407:('terrazas',dict(c=naranja,ch=1)),
}
EXTRA={
 # Carrera 9 # 84-40 (feb 2025): balcones en punta, escalinata de ladrillo y setos. Antes lo dibujaba el corredor.
 1838415297:('terrazas',dict(c=rosado,b='punta',e=1,ch=2,lado='o')),
 # Calle 84A con 7A (feb 2025): torre de ladrillo con ventanas en rombo.
 1906351008:('rombos',dict(c=naranja,retiro=0,ch=2,lado='s')),
}
# tipo, desde, hasta (puntos cerca del borde del andén), y pasos: (x, z, ancho).
MUROS=[
 ('jardin',(766,722),(876,725),(822,723,5)),       # 86 norte entre 9 y 10: muro alto de concreto con enredaderas
 ('jardin',(764,600),(764,716),(764,668,6)),       # Carrera 10 oriental, el mismo predio
 ('piedra',(766,592),(874,592),(797,592,6)),       # 87 sur entre 9 y 10
 ('ladrillo',(875,600),(878,718),(876,640,5)),     # Novena occidental: murete, reja y seto
 ('blanco',(902,728),(964,730),(940,729,6)),       # 86 norte, 8-62 a 8-98: muro blanco y reja negra
 ('piedra',(766,566),(802,566),(792,566,5)),       # 87 norte, piedra arenisca (jun 2024)
 ('ladrillo',(806,566),(876,566),(840,566,6)),
 ('oscuro',(1021,704),(1021,730)),                 # Carrera 8 oriental: granito casi negro con reja
 ('piedra',(747,646),(747,664),(747,662,4.5)),     # Carrera 10 # 86-63
 ('viejo',(722,592),(744,592),(728,592,5)),        # 87 sur junto a la 10: muro viejo cubierto de hiedra
 ('ladrillo',(803,1148),(797,1186),(801,1170,5)),   # Carrera 9 # 81-50: reja negra y arco de entrada
 ('ladrillo',(900,566),(1000,566),(934,566,8)),
]
# desde, hasta, paso, altura mínima y máxima. En el separador y la franja verde.
FILAS=[((646,579),(1106,580.3),15,13,19),((645,733.5),(879,740.3),15,13,19),((900,741.2),(1006,744.4),15,13,18),((1020,744.8),(1100,747),10,12,16),
 ((887.3,592),(889,728),11,9,14),((888.6,752),(888.3,858),11,8,13),
 ((762,569.4),(1000,569.6),11,10,16),((762,727),(876,731),12,10,15),((1016,594),(1017,728),10,12,16),
 ((761,592),(758,722),12,10,16),((900,754),(1004,757),14,8,12),((828,1080.5),(944,1120),13,13,18),((1000,1150),(1075,1177),14,12,16),((876,756),(876,850),13,8,12)]
# Copas grandes del interior de los jardines (aérea de Esri).
COPAS=[(775,700,15),(798,716,15),(825,716,15),(868,690,16),(872,705,15),(870,655,14),(832,680,14),(774,640,14),(770,622,13),
 (650,752,16),(700,758,17),(725,745,16),(745,790,14),(665,745,16),
 (905,560,14),(935,560,14),(950,560,14),(965,562,13),(985,560,12)]
