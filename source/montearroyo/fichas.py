"""Lo que se decidió mirando: tipo por lote de Catastro, portería y canchas.
Del interior del barrio no hay foto de calle: la aérea, que va inclinada, muestra ladrillo naranja en hileras de vanos y cubierta plana clara."""
L=lambda c,t,b=1:dict(c=c,t=t,**({'b':'l'} if b else {}))
TIPOS={
 # Torres bajas y alargadas del costado sur de la 140, ocho pisos.
 '008536064004':('apto',[L('#c07a52','#dcdad3'),L('#b96f4a','#e3e1da'),L('#c4825a','#cfcdc6')]),'008536064009':('apto',[L('#c98a60','#dedcd5'),L('#c4825a','#d2d6d6')]),
 # Torres de nueve y diez pisos del costado norte.
 '008536064010':('apto',[L('#bd744d','#b9b9b4',0),L('#c17c55','#c6c6c1',0)]),'008536064011':('apto',[L('#c98a60','#dcdad3'),L('#c4825a','#d2d0c9')]),
 '008536064012':('apto',[L('#c17c55','#dedcd5',0),L('#c98a60','#d8d6cf',0),L('#bd744d','#dedcd5',0)]),'008536064013':('apto',[L('#c4825a','#dcdad3'),L('#bb6f49','#c9c7c0'),L('#c98a60','#e0ded7')]),
 '008536064003':('apto',[L('#cb8d64','#dedcd5'),L('#c4825a','#e3e1da')]),
 # Torres 3 a 15, arriba.
 '008536064020':('cinta',[dict(c='#c98a60',t='#dedcd5',p=1),dict(c='#c4825a',t='#e0ded7',p=1)]),
 '008536064021':('apto',[L('#c4825a','#dcdad3'),L('#cb8d64','#8f9698'),L('#bd744d','#5f7a62'),L('#c17c55','#5f7a62'),L('#c98a60','#dcdad3')]),
 '008536064023':('apto',L('#c98a60','#e3e1da')),'008536064022':('apto',[L('#c4825a','#dcdad3',0),L('#c98a60','#dedcd5',0),L('#cb8d64','#d2a184',0)]),
 '008536064028':('cinta',[dict(c='#c98a60',t='#e3e1da',p=1),dict(c='#c4825a',t='#b9a98f',p=1)]),
 # Casas grandes de un piso, arriba del todo: sólo volumen y color de cubierta.
 '108103000045':('casa',dict(c='#d9d2c3',t='#d6d6d1',v=1)),'108103000046':('casa',dict(c='#c08a63',t='#a2503f',m=1)),
}
# Las torres 14 y 15 son dos sobre una misma base; Catastro trae un solo contorno. Se parte por el pasadizo que se ve en la aérea.
PARTIR={'008536064028':[(960,-5046.5),(1020,-5046.5),(1020,-5053.5),(960,-5053.5)]}
# Portería de la Calle 140 (Séptima, feb 2025): bóveda de madera sobre pilares de ladrillo, a través de la vía, con la cabina a un lado.
# x, z del centro sobre la vía; giro de la cumbrera; largo; ancho.
PORTERIA=dict(eje=(393.4,-5114.5),largo=19.5,ancho=5.4)
# Pérgola de cuatro pilares al oriente de la entrada (la misma foto).
PERGOLA=(411.2,-5096.5,.5)
# Canchas de tenis en polvo de ladrillo: x, z, giro, ancho, largo, tipo 0. El sitio, por la mesa del relieve; el uso, por la aérea.
CANCHAS=[[1026.5,-5143,2.67,13,27,0],[1039,-5111.5,2.75,13,27,0]]
# La múltiple de abajo ya la dibuja el mapa, de OSM: sólo se le aplana el suelo.
MESAS=[[444.1,-5206.4,-0.212,14.3,24.6,1]]
# Las tres canchas de tenis de Sierras del Moral (30d), a la cota de su mesa en IDECA de 2 m (sobre 2.550). Las azules van 4 y 6 m más adentro del
# cerro que en la realidad: allá las separa de la vuelta un muro de 6 m que en muestras de 8 m no cabe. La roja va en su mesa, no donde la pone OSM.
MESAS_COTA=[[742.0,-5645.9,-.385,11.5,23.8,119.2],[769.0,-5609.4,-.81,11.5,23.8,119.15],[453.2,-5693.5,-.02,11.5,23.8,36.3]]
MUEBLES=[['banca',1014,-5128,2.7,0]]
# Edificios junto a esas canchas: centro, medio lado y cota; sin cota, su suelo no se mueve. La caseta de la roja está en la misma mesa que ella.
FIJOS=[(474,-5690,4,None),(454,-5678,2,36.3),(725,-5670,4,None),(700,-5640,4,None),(697,-5626,4,None),(736,-5600,4,None),(727,-5590,4,None),(766,-5571,4,None),(772,-5564,3,None)]
