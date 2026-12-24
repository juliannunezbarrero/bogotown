"""Ficha por predio de Colina Campestre norte y occidente (punto 47c): de la Calle 147 a la 153, entre la Carrera 74 y la 54, y el
lado occidental de la Boyacá. Los tipos que empiezan por n_ están en dist/colinaNorte.js; los demás, en dist/colina.js.
Lo visto en la calle lleva dirección y fecha; 'aérea' es la imagen de Esri. Lo escribe a dist/colinaNorteDatos.js: source/colina/datos.py colinaNorte"""
ZONA=(-5130,-5910,-3150,-5010)
CELDAS=[f'{i}_{j}' for i in range(-21,-11) for j in range(-24,-18)]
from pesos import TOPE
def g(tipo,ids,**op):return {k:(tipo,dict(op)) for k in ids.split()}
TORRES={
 # --- Entre la Boyacá y la 58 ---
 # Colinas de Cantabria I a IV (Cra. 58C # 152B-79 y 152B-22, ene 2025): seis pisos de ladrillo con paños gris verdoso, reja negra y seto.
 **g('n_cantabria','3978 3979 3980 3981 3982 3983 3984 3977 8070 8071 8072 99593 99594 99596 99597 99598 99599 99587 99588 99590 99591 3680 3681'),
 **g('salon','99595 99589',pisos=1),
 # Versalles (Cra. 58C, por la 152, nov 2025): casas de tres pisos de ladrillo con paños grises entre ventanas.
 **g('n_versalles','3688 3689 3690 3691 3692 3693 3694 3695 3696 3697 3698 3699 3700 3701 3702 3703 3704 3705'),
 # Miró (Cl. 152B # 58C-64, ene 2025): doce pisos, esquinas en concreto gris y balcones de losa.
 **g('n_miro','8075 8076 3684'),'8074':('salon',dict(pisos=2)),
 # Mondrian (Cl. 152 # 58C-50, ene 2025): diecisiete pisos de ladrillo, terrazas largas de vidrio y salón bajo a la entrada.
 **g('n_mondrian','12160 3683 7776'),**g('salon','8073 7777',pisos=2),
 # Torres de la Colina I (Cra. 58C # 152-28, ene 2025; casi todo tapado por los árboles).
 **g('n_miro','3685 3686 3687'),'7778':('salon',dict(pisos=1)),
 # Torres de la Colina II (Cra. 58C # 147-99, ene 2025): balcones macizos, remates grises, teja roja, machones con seto.
 **g('n_torrescol','7793 7794 7795'),
 # Rossetti (enfrente, misma foto): ladrillo naranja con franja gris y balcones cortos.
 **g('n_rossetti','7780 7781'),'7779':('salon',dict(pisos=1)),
 # Luar (Cra. 58 # 151-13, ene 2025): enchape gris arena, eje de balcones oscuros y ventanas pareadas en la esquina.
 **g('n_luar','7790 7791 7792 78826 78827'),
 # Sólo aérea: Carrá y Colina Club.
 '7786':('n_luar',{}),**g('n_rossetti','3971 3972 3973'),
 # Casas sobre la Boyacá (Cra. 72 # 152B-42, ene 2025): ladrillo naranja, teja y seto alto.
 **g('n_sirena','8065 8066 8067 8069 8080 8081 8082 8083'),
 # Oficinas de la Boyacá con 152 (Cra. 72 # 152-51, may 2026): vidrio gris con marcos claros.
 '12171':('n_oficina',{}),
 # --- De la 58 a la 54 ---
 # Klimt, Picabia y Cassat (Cl. 152B # 56-56, may 2023): torres de ladrillo tostado con balcones de concreto; machones, reja y seto.
 **g('n_klimt','70640 70641 70639 99584 70634 70635 70636 70638'),'70637':('salon',dict(pisos=2)),
 # Versalles Real I a III (misma foto): casas de tres pisos de ladrillo rosado con antepechos crema.
 **g('n_real','74737 74738 74739 74740 74741 74742 74743 74744 74745 74746 74747 70631 70632 70633 74748 74749 74750 74751 74752 74753 74754 70624 70625 70626 70627 70628 70629 70630 74721 74722 29376 29377 29378 29379 29380 29381'),
 # Mazurén XVIII (Cra. 56 # 152-30, ene 2025): cinco pisos de ladrillo ocre, eje de balcones hundidos, murete con reja negra.
 **g('n_mazuren','74730 74731 74732 74733 74734 74735 74736 78822 78823 78824 78825 78816 78817 37588 37589 33487 37584 37585 37586 29393 29394 29395 29396 33480 79958 84054 84052 84053 84041 84043 84044'),
 '37587':('caseta',dict(pisos=1)),
 # Mazurén XXII (aérea): la misma torre con cubierta gris a dos aguas.
 **g('n_mazurenGris','78818 78819 78820 78821',techos=3),
 # Mazurén XVII y XVI (Cra. 56 # 152-90, ene 2025): trece pisos, aletas de ladrillo, franjas claras y balcones oscuros.
 **g('n_aletas','74720 33472 33474 33475'),**g('salon','33473',pisos=1),
 # Mazurén II, agrupaciones 3, 4, 5 y 7 (Cra. 55 # 152-98, ene 2025): tres pisos de ladrillo con culata lisa y teja verde.
 **g('n_verde','29400 29401 29402 29403 29404 79959 79960 79961 29388 29389 29390 29391 29392 79949 79950 79951 79952 79953 75847 79940 79941 79942 79943 79944 79945 79946 79947 79948 79954 79955 79962 79963 79964 79965 79966 79967 79968 79969 79970 79971 79956 79957',techos=2,pisos=3),
 # Montecarlo I a III (Cra. 56 # 147-1, ene 2025): ladrillo rojo con culatas crema de ventana en arco, chimeneas y seto.
 **g('n_montecarlo','37568 37569 37570 37571 37572 37573 37574 37575 37576 37577 37578 88157 88158 37579 37580 37581 88159 88160 88161 88162 88163 88164 88165 88166'),
 # Reserva de la Colina (Cl. 151 # 56A-48, nov 2025): ladrillo rosado con ventanas salidas; Alcázar, al lado, con paños grises y balcones.
 '78833':('n_reserva',{}),'78834':('n_alcazar',{}),'37594':('n_alcazar',{}),**g('n_real','78830 78831',pisos=2),
 # Pinar de la Colina (Cra. 55 # 149-47, ene 2025): ladrillo con balcones claros de losa y muro calado con reja.
 **g('n_pinar','88154 88153 88155 88150 88151 88152'),
 # Sólo aérea.
 **g('n_alcazar','37590 37591 37592 37593 78828 78829'),**g('n_reserva','82912 82913 41665'),
 **g('n_alcazar','33485 33486 37582 33482 33483 33484 84047 84050 84051 84033 84034 30558'),**g('salon','37583 33481',pisos=1),
 **g('n_sevilla','33476 33477'),'29387':('caseta',dict(pisos=1)),
 **g('n_aletas','74724 74726 74727 74729'),'74728':('caseta',dict(pisos=1)),
 **g('n_blanca','70642 70643 70644 29383 29384 29386 84035 84036 84037 84038 84039'),**g('salon','29385 84040',pisos=2),
 '29397':('n_blanca',dict(sinbase=0)),
 '88141':('n_reserva',{}),**g('n_mazuren','88136 88138 88139 92225 41664 88156 92229'),
 # --- Al occidente de la Boyacá ---
 # Urapanes y Guayacanes (Cl. 152 con Cra. 73, ene 2025): 21 y 22 pisos de ladrillo, terrazas largas de losa crema con vidrio.
 **g('n_guayacan','450 451 4544 4546 452 453 4548 4550 4551'),**g('salon','4545 4547 4549',pisos=2),
 # Montanar Palos Verdes y Alcaparros (Cl. 152, ene 2025): ladrillo con paños grises entre ventanas y balcones en marco de concreto.
 '4552':('n_montanar',dict(sinbase=1)),'12517':('n_montanar',dict(sinbase=1)),
 # Ébano (Cra. 73, ene 2025): dieciséis pisos de ladrillo café con balcones gris oscuro. Al lado, torres de 18 en franjas grises y arena.
 **g('n_ebano','96367 471'),'470':('salon',dict(pisos=1)),
 **g('n_arenas','96366 467 468 469 459 460 461 463 464 465 466'),'462':('caseta',dict(pisos=1)),
 # Teca y Veramonte (Cra. 73 # 152B, ene 2025): siete pisos de ladrillo café, cuerpos salidos y balcones hundidos entre ellos.
 **g('n_veramonte','96360 96361 96362 455 457 454 8374'),**g('salon','8373',pisos=2),
 # Macana (aérea): escuadra de diecinueve pisos en franjas claras.
 '8375':('n_arenas',dict(sinbase=1)),
 # Álamo (Catastro, catorce pisos; en la aérea todavía era obra).
 **g('n_ebano','96363 96364 96365 4257'),
 # Torres de Sevilla (Cra. 72 Bis # 152B-174, ene 2025): ocho pisos, terrazas anchas, columnas de vidrio y aletas que rematan arriba.
 **g('n_sevilla','4258 4259 4260 4261 8376 8377 8378 8379 8382 8383 8384 8385 8386 8387 8388'),
 # Montreal (al fondo, misma foto): beige con balcones.
 '8389':('n_granada',{}),
 # Cl. 152B # 72-165 (ene 2025): ocho pisos de ladrillo con balcones curvos de baranda clara, reja con seto.
 **g('n_curva','8352 8353 8354 8355 8356 8357 8358 8359 8360'),
 # Gratamira Campestre (aérea y fondo de la foto de Cra. 72 # 152-19, may 2026).
 **g('n_sevilla','448 8361 8362 8363 8365 8366'),**g('salon','449 8364 8077',pisos=1),
 **g('n_real','8367 8368 8369 8370 8371 8372 12516 4264 4265 4266 4267 4268 4269 4270 4271 4272'),
 '4262':('n_ebano',{}),'4263':('n_ebano',{}),
 # Torres de Granada y El Limonar (Cra. 73B, ene 2025): ocho pisos crema con ladrillo y balcones; seis pisos de ladrillo liso escalonado.
 **g('n_granada','4579 4580 4581 4582 4583 4584'),'4585':('salon',dict(pisos=1)),
 **g('n_limonar','4553 4554 4555 4556 4557 4558 4559 4560 4561 4562 4563 4566 4567 4568 4569 4570 4571 4572 4573 4574 4575 4576'),**g('salon','4564 4577',pisos=1),
 # Nogales (aérea): tres torres en cruz de cinco pisos al pie del cerro.
 **g('n_limonar','736 740 741'),**g('salon','737 739 96640',pisos=1),
 # Centro comercial de la esquina (Cra. 72 # 152-19, may 2026): tres pisos de vidrio y enchape gris. El aviso no se dibuja.
 '12161':('n_mall',{}),
}
# Torres que no son el predio entero: [piso inicial, final, a, b, desde, hasta, fondo] a lo largo de la línea a-b.
CUERPOS={
 '4552':[(0,17,(-4797.6,-5347),(-4804.6,-5300.3),0,47,18),(0,17,(-4770,-5282.6),(-4777,-5332),.5,50,16.5),(0,17,(-4760,-5347.4),(-4740,-5344.7),1.5,20,17),(0,17,(-4737.5,-5341.7),(-4691.8,-5336),.5,45.5,17)],
 '12517':[(0,13,(-4661,-5322),(-4565,-5310),0,92,15),(0,13,(-4675,-5268.3),(-4607,-5259.9),1,68,16)],
 '8375':[(0,19,(-4745.8,-5660.8),(-4740,-5558.4),1,102,17),(0,19,(-4739.8,-5558.3),(-4647,-5564),17.3,77,17)],
 '29397':[(1,15,(-3609.6,-5893.8),(-3566.5,-5904.4),.5,43,16),(1,15,(-3603.4,-5879.5),(-3596,-5859),2.5,21,16)],
}
# Conjunto -> cerramiento (tablas de dist/colina.js y dist/colinaNorte.js) y si lleva portería con caseta.
CONJUNTOS={
 1023396244:('setonegra',1),1023396246:('setonegra',1),1023396247:('setonegra',1),1023396248:('setonegra',1),1023396249:('setonegra',1),
 1023396250:('alto',1),875932356:('negra',1),1023409016:('n_machones',1),316747961:('n_machones',1),671119989:('negra',1),402776425:('n_arena',1),1409556823:('n_arena',1),
 204059564:('negra',1),1:('setoalto',0),2:('setoalto',0),
 693972026:('n_machones',1),1023409011:('n_machones',1),693972025:('n_machones',1),693972022:('n_machones',1),693972023:('n_machones',1),1286398911:('n_machones',1),
 1409556827:('n_murete',1),1409567667:('n_murete',1),1409567666:('n_murete',1),402775219:('n_murete',1),1023396251:('n_murete',1),1023396252:('n_murete',1),402775217:('n_murete',1),
 1286398909:('setonegra',1),1286398908:('setonegra',1),1286398907:('setonegra',1),1286398910:('n_machones',1),1046244756:('n_machones',1),
 1286398897:('n_verja',1),1286398900:('n_verja',1),1286398898:('n_verja',1),1286398899:('n_verja',1),1286398901:('n_verja',1),1286398905:('n_verja',1),1286398906:('n_verja',1),
 1023409028:('n_murete',1),402775215:('n_murete',1),402775218:('n_murete',1),402775216:('n_murete',1),
 1023396260:('setoalto',1),1023396261:('setoalto',1),1445295372:('setoalto',1),1445295371:('n_murete',1),
 1023396253:('n_murete',0),1023396254:('n_murete',0),1023396255:('n_murete',1),1023396256:('n_murete',0),1023396257:('n_murete',0),1023396258:('n_murete',0),1023396259:('n_murete',1),
 529526602:('n_calado',1),529526603:('n_calado',1),1527307872:('n_calado',0),693976264:('n_calado',1),693976263:('n_calado',1),693976267:('n_calado',1),693971989:('n_machones',1),1023396262:('n_murete',0),693976275:('n_murete',1),
 666133722:('setonegra',1),993531269:('setonegra',1),1023396204:('n_machones',1),1023396206:('n_machones',1),1023396239:('n_plinto',1),1023396211:('n_plinto',1),1023396209:('n_plinto',1),1023396210:('n_plinto',1),1155683714:('n_plinto',1),
 3:('n_plinto',1),4:('n_plinto',1),700926991:('n_plinto',1),700926992:('negra',0),700926993:('setonegra',1),1023396208:('setonegra',1),700926994:('setonegra',1),1023396207:('setonegra',0),700926990:('setonegra',1),1023396214:('negra',1),
 1023396203:('negra',1),612042975:('setonegra',1),1023396205:('verdegris',1),
 # En obra en la foto más reciente: tapias de lámina, sin portería.
 1023396241:('n_obra',0),
}
# Patios de adoquín o ladrillo entre las torres, según la aérea.
PATIOS=[1023396244,1023396246,1023396247,1023396248,1023396249,1023396250,693972025,1409556827,1409567667,1409567666,402775219,1023396251,1023396252,1286398910,1046244756,1286398897,1286398900,1286398898,1286398899,1286398901,1286398905,1286398906,402775218,402775216,1023396260,1023396261,1445295372,1445295371,700926991,1,2,3,1023396211,1023396209,1023396239,1023396203]
CIERRE_TIPO={};HILERAS=[];VILLAS=[(0,0),(1,0),(0,1)];LINEAS=[]
# Juegos y bancas [x, z, rumbo]: los de la 152 y la 72 Bis se ven en la calle (ene 2025); los demás, en OSM y la aérea.
PARQUES=[(-3769,-5372,.35),(-4331,-5574,0),(-4316,-5473,0),(-4654,-5674,.25),(-3500,-5462,.4),(-3632,-5500,.35),(-4640,-5420,0)]
