# Colegios de Chapinero y el centro (punto 22d). Lo ejecuta trazo.py, con su misma clase Campus y sus colores.
# Huellas en baseChapinero.json; lo trazado a mano, en píxeles de un cuadro de 1600 sobre la aérea de cada colegio.
# Las fachadas con detalle propio (v y extras de estos colegios) están en dist/colegiosChapinero.js.
AZULT = '#3f73bd'; ARENA = '#cbb48e'

# ---------------------------------------------------------------- Colegio Nueva Granada, Avenida Circunvalar con Calle 70
c = Campus('granada')
o = lambda k: 'o:10903291' + k
c.ed('o:368458933', 7, 2, tc=AZULT); c.ed(o('66'), 4.5, tc=AZULT); c.ed(o('62'), 6, v='alta', tc='#7f8b92')
c.ed([(985, 206), (1002, 214), (1002, 236), (985, 246), (968, 236), (968, 214)], 4.5, t='piramide', liso=1, tc='#7f9fd0'); c.ed(o('77'), 6, tc='#6f8fc4'); c.ed(o('78'), 5, tc='#2d4f9e')
c.ed(o('79'), 6, tc=AZULT); c.ed(o('80'), 6, tc='#8fb0dc'); c.ed(o('81'), 10, 3, v='cinta', tc='#b9c2cb'); c.ed(o('82'), 5, tc='#24408c')
c.ed(o('83'), 10, v='alta', tc=AZULT); c.ed(o('84'), 7, 2, tc='#7ea6dd'); c.ed(o('85'), 6, 2, tc=AZULT); c.ed(o('86'), 6, 2, tc=AZULT); c.ed(o('90'), 8, 2, tc=AZULT)
c.ed(o('70'), 7, 2, tc='#a09a8f'); c.ed(o('93'), 8, 2, v='cinta', tc='#b3aca0'); c.ed(o('72'), 4, tc=AZULT)
c.ed(o('68'), 3.2, c=BLANCO, tc='#e6e6e3', alcance=60); c.ed(o('69'), 3.2, c=BLANCO, tc='#dcdcd8', alcance=60); c.ed(o('71'), 3.4, c=BLANCO, tc='#e0dfda')
c.ed([(620, 862), (668, 834), (720, 905), (672, 936)], 6.5, v='alta', tc='#7f9b80')
c.ed('o:1090329204', 6.5, 2, tc='#e9ebea', c=BLANCO); c.ed('o:1090329206', 7, 2, tc=AZULT)
c.cancha('sintetica', 'o:762292009', 'o:1090329194'); c.cancha('azul', o('87'), o('88'), o('98'), o('99'))
c.piso('solid', o('92'), '#35563c')
for q in ('o:762292009', o('87'), o('88'), 'o:1090329194'): c.aplana(q)
c.aplana(o('92'), o('98'), o('99'))
c.piso('road', [(556, 988), (592, 922), (612, 915), (652, 962), (650, 985), (590, 1035)]); c.piso('road', [(648, 554), (672, 566), (640, 612), (612, 630)])
c.via([(385, 1228), (420, 1195), (470, 1125), (505, 1075), (528, 1040), (560, 1010)], 5); c.via([(778, 388), (838, 394), (878, 440), (918, 520), (926, 540)], 4, 'solid')
c.bus((590, 932), (566, 975), 5, (30, 40)); c.bus((640, 957), (622, 1000), 4, (-40, 26))
c.techo([(716, 575), (800, 545), (836, 535)], 2.6, 2.8, AZULT); c.techo([(612, 905), (650, 925), (690, 945), (690, 990)], 2.6, 2.8, AZULT)
c.extra('muralFotos', [(700, 490), (671, 536)]); c.extra('muralFotos', [(589, 634), (552, 692)])
for q in ([(835, 275), (850, 268), (858, 282), (842, 288)], [(925, 262), (945, 255), (948, 270), (930, 276)], [(872, 308), (900, 300), (910, 316), (884, 324)]): c.piso('solid', q, ARENA)
c.fila(19, 1, 34, (560, 700), (640, 590)); c.fila(21, 0, 40, (535, 790), (522, 840)); c.fila(17, 1, 60, (720, 465), (680, 555)); c.fila(15, 0, 40, (800, 262), (768, 360))
c.fila(24, 1, 42, (395, 1220), (468, 1120), (520, 1060)); c.fila(22, 1, 90, (365, 1290), (345, 1385)); c.fila(16, 0, 50, (1258, 470), (1190, 575), (1050, 745), (985, 832))
c.ar(16, 0, (575, 820), (620, 800), (680, 715), (770, 745), (830, 715), (900, 660), (430, 1240), (520, 1160), (540, 1100), (870, 870), (560, 760), (850, 430))
W = [(848, 222), (805, 233), (789, 270), (769, 322), (752, 356)]
c.cerca('Avenida Circunvalar norte', 'muro-ladrillo', W, color='#a9583f', alto=2.2, zocalo='#9c9a92', columnas=dict(cada=6, ancho=.4, color='#8f8d86', material='cement'))
W2 = [(727, 446), (668, 541), (653, 540), (597, 624), (544, 706), (551, 723), (512, 843)]
c.cerca('Avenida Circunvalar', 'muro-ladrillo', W2, color='#a9583f', alto=2.6, zocalo='#97948b', columnas=dict(cada=6, ancho=.45, color='#8f8d86', material='cement'))
c.cerca('Diagonal 57', 'malla-eslabonada', [(385, 1190), (375, 1238), (361, 1262), (332, 1397)], color='#a4aaa8', alto=2.5, concertina=True)
c.cerca('costado sur', 'malla-eslabonada', [(332, 1397), (388, 1443), (512, 1310), (545, 1135), (588, 1072), (687, 1016), (724, 982), (760, 987), (975, 852), (1192, 588), (1276, 470), (1258, 421), (1244, 311), (1274, 254), (1228, 172), (1220, 163), (1054, 168), (988, 202), (953, 133), (895, 162), (857, 183), (848, 222)], color='#8f9694')
c.puerta(626, 581, 7, color='#2156c4', hojas='batientes', relleno='lamina'); c.puerta(376, 1232, 7, color='#c9cdcc', hojas='batientes', relleno='malla', caseta='izquierda', colorCaseta='#9a5a41')
granada = c

# ---------------------------------------------------------------- Liceo Francés Louis Pasteur, Calle 87 con Carrera 8
c = Campus('frances')
o = lambda k: 'o:' + k
LF = '#b9694c'
c.ed(o('927813396'), 11.6, 3, t='teja', v='frances', c=LF, tc='#cf7049', lad=1)
c.ed([(420, 412), (640, 548), (596, 652), (455, 588), (385, 558), (360, 520)], 9.5, 3, v='cinta', c='#d9d6cc', tc='#d5d8d9')
c.ed([(676, 552), (850, 626), (930, 676), (836, 850), (700, 782), (596, 652), (640, 548)], 10, 3, v='cinta', c=LF, tc='#c5c9ca', lad=1)
c.ed(o('1162981161'), 7, 2, c=LF, tc='#5f6062', lad=1)
c.ed([(792, 1012), (918, 1075), (806, 1360), (650, 1282)], 6, v='gimnasio86', c='#8b887d', tc='#b9684a', cota=c.P(728, 1326))
c.ed(o('1162983759'), 9.4, 3, v='maternal', c='#b0603f', tc='#c9cccd', lad=1)
c.ed([(1162, 925), (1255, 966), (1232, 1046), (1132, 1010)], 4, v='ciego', c='#eceeed', tc='#f2f3f2')
c.ed([(530, 72), (578, 98), (522, 172), (486, 148)], 3, c='#e9e9e4', tc='#eeeeea', v='ciego'); c.ed([(378, 308), (432, 338), (398, 388), (352, 362)], 3.3, v='porteriaFrances', c='#e9e9e6', tc='#eff0ee')
c.cancha('azul', o('769381559'), o('769381561')); c.cancha('arcilla', o('769381560'))
c.aplana(o('769381559'), tope=1.45); c.aplana(o('769381560'), o('769381561'), tope=.95)
c.piso('solid', [(930, 700), (1010, 690), (900, 890), (850, 860)], '#b3745a'); c.piso('paving', [(300, 492), (345, 412), (395, 402), (322, 505), (345, 545), (288, 540)])
c.piso('paving', [(945, 1452), (1025, 1395), (1120, 1330), (1200, 1210), (1250, 1080), (1290, 1070), (1200, 1290), (1150, 1385), (1100, 1425), (1010, 1452)])
c.extra('porticoFrances', [(700, 168), (752, 194)], h=7.6); c.extra('pistaTecho', [(745, 1150), (795, 1260)], h=6.02, cota=c.P(728, 1326))
c.bus((1040, 1425), (1145, 1360), 3, (90, -55), '#57a04a')
c.fila(9, 0, 62, (640, 88), (980, 252)); c.fila(9, 1, 66, (1285, 660), (1292, 880)); c.fila(6, 1, 60, (452, 195), (412, 268))
c.ar(10, 0, (640, 370), (735, 400), (1010, 1100), (1040, 990), (905, 905), (840, 950), (770, 980), (930, 1390), (985, 370), (930, 480)); c.ar(8, 1, (292, 470), (320, 430), (890, 1400), (1190, 470))
N = [(524, 53), (546, 47), (735, 146), (1172, 373), (1211, 405), (1239, 440)]
E_ = [(1239, 440), (1283, 520), (1313, 604), (1325, 687), (1321, 773), (1309, 858), (1292, 943), (1268, 1026), (1302, 1042), (1322, 1053), (1202, 1328), (1157, 1412), (1106, 1441), (1030, 1462), (930, 1462)]
PIEDRA = '#9c8a66'; REJAF = '#e2e3e0'
c.cerca('Calle 87', 'reja-zocalo', N, color=REJAF, alto=3, zocalo=PIEDRA, altoZocalo=1.3)
c.cerca('Carrera 7', 'reja-zocalo', E_, color='#c9cccb', alto=2.7, zocalo='#8d8b84', altoZocalo=.7, seto=dict(alto=1.7, fondo=.7))
c.cerca('Calle 86', 'muro-concreto', [(930, 1462), (884, 1432), (822, 1388)], color='#85827a', alto=2.6)
c.cerca('Calle 86 occidente', 'reja-zocalo', [(650, 1272), (592, 1240), (462, 1172)], color=REJAF, alto=2.8, zocalo=PIEDRA, altoZocalo=1.1)
c.cerca('Carrera 8', 'reja-zocalo', [(258, 546), (345, 385), (385, 317), (423, 243), (516, 60), (524, 53)], color=REJAF, alto=2.8, zocalo=PIEDRA, altoZocalo=1)
c.cerca('linderos vecinos', 'muro-ladrillo', [(258, 546), (303, 570), (393, 620), (672, 779), (610, 897), (556, 998), (462, 1172)], color='#a9583f')
c.d['calles'].append(c.R([(560, 1290), (820, 1430)]))
c.puerta(305, 460, 7, color='#e4e6e4', hojas='batientes', relleno='lamina'); c.puerta(1040, 303, 5, color=REJAF, hojas='batientes'); c.puerta(1196, 393, 3, color=REJAF, hojas='batientes')
frances = c

# ---------------------------------------------------------------- San Bartolomé La Merced, Carrera 5 con Calle 34
c = Campus('merced')
o = lambda k: 'o:' + k
MARFIL = '#ddd1ae'; ROJOT = '#d07a72'
c.ed(o('1443498837'), 20, 5, v='merced', c=MARFIL, tc='#eceae2', alcance=70); c.ed(o('1354307478'), 20, 5, v='merced', c=MARFIL, tc='#eceae2', alcance=70)
c.ed(o('1354307477'), 8, 2, t='aguas', tc='#3f6b52', alcance=50); c.ed([(454, 877), (383, 826), (357, 839), (292, 909), (280, 945), (278, 968), (326, 1003), (344, 1006)], 13, v='alta', c=MARFIL, tc='#f0f1ef', alcance=30)
c.ed([(939, 560), (948, 644), (811, 678), (712, 706), (690, 605), (735, 597), (832, 566)], 9, 2, v='cinta', c='#c9c2ae', tc='#b9bab6', alcance=50); c.ed([(696, 568), (727, 560), (735, 597), (702, 604)], 11, 3, c='#c9c2ae', tc='#f0f1ef')
c.ed(o('1354307476'), 10, 3, tc=ROJOT); c.ed(o('1354307475'), 9, 3, tc='#b0605a'); c.ed([(519, 729), (536, 740), (499, 798), (487, 791)], 7, 2, tc='#7d7f78'); c.ed([(496, 739), (508, 748), (471, 812), (447, 797)], 6, 2, tc='#d9453c')
c.ed(o('1360202668'), 5, tc='#9fb0ae'); c.ed(o('137335206'), 5, tc='#8a7a58'); c.ed(o('1360205606'), 3.6, tc='#8fae5a', v='ciego'); c.ed(o('1360205607'), 4, tc='#dfe3e0')
c.ed(o('137320573'), 9, v='alta', c='#c9c2ae', tc='#b3b6b6'); c.ed(o('137335202'), 3.2, v='ciego', c='#a5a193', tc='#4a4c4c'); c.ed(o('1354303157'), 3.2, v='ciego', c='#a5a193', tc='#5a5b58')
c.ed(o('1354303164'), 4.5, t='aguas', tc='#b98a55'); c.ed(o('1354303163'), 4.5, t='aguas', tc='#b98a55'); c.ed(o('137335205'), 4, t='aguas', tc='#8a8b84')
c.cancha('futbol', o('24368565')); c.anillo(o('1443500253'), 4.6, '#5f5b5a', 4)
c.cancha('azul', o('24368566'), o('1443500257')); c.cancha('sintetica', o('1359407878'), o('1443500258')); c.cancha('asfalto', o('1354307481'), [(262, 786), (304, 815), (236, 915), (194, 884)]); c.cancha('dura', o('1360205609'))
c.aplana(o('24368565'), o('1443500253'), tope=4.3); c.aplana([(262, 786), (304, 815), (236, 915), (194, 884)], tope=2)
for q in ('24368566', '1443500257', '1359407878', '1443500258', '1354307481', '1360205609'): c.aplana(o(q), tope=1)
c.via([(150, 716), (166, 668), (206, 594), (232, 572), (262, 566), (330, 588), (430, 620), (520, 630), (590, 610), (640, 585), (674, 592), (686, 640), (676, 668), (640, 674), (590, 690), (566, 715), (580, 733), (625, 728), (655, 752), (622, 850), (588, 890), (558, 896)], 4.6)
c.via([(558, 896), (480, 860), (385, 811)], 4.6); c.via([(180, 850), (212, 912), (248, 936)], 4.6)
c.piso('road', [(560, 640), (650, 604), (668, 612), (668, 658), (560, 656)]); c.piso('road', [(470, 875), (530, 900), (440, 1010), (385, 1000)]); c.piso('pavers', [(425, 700), (462, 712), (440, 790), (468, 822), (440, 835), (392, 800)], '#c9866c')
c.bus((410, 1000), (470, 930), 5, (60, 40)); c.bahia((574, 648), (650, 622))
c.extra('porticoMerced', [(180, 597), (148, 663)], h=3.7, centro=c.P(210, 650)); c.extra('torreMerced', [(243, 578), (176, 716)], h=29, cota=c.P(210, 650))
c.extra('rejaAlta', [(262, 555), (283, 560), (445, 621), (499, 623), (545, 614), (600, 590), (628, 565), (659, 547), (690, 534)], h=3.8)
c.extra('sillaresSueltos', [(192, 896), (262, 962)])
c.fila(18, 1, 60, (1140, 580), (1080, 740), (1080, 1060)); c.fila(17, 1, 60, (770, 720), (1010, 690), (1040, 600)); c.fila(17, 0, 48, (770, 870), (800, 1040), (760, 1250), (860, 1370)); c.fila(16, 1, 50, (950, 850), (960, 1050), (930, 1300))
c.ar(12, 0, (440, 1040), (420, 1020), (460, 1050), (520, 1160), (560, 1180), (620, 1230), (335, 600), (350, 612), (275, 700), (500, 930), (780, 760), (880, 900), (1160, 700), (1200, 640), (660, 1290), (900, 1220), (980, 1250), (730, 1090)); c.ar(12, 7, (296, 590), (318, 596))
N = [(190, 584), (211, 565), (234, 555), (258, 554), (283, 560), (445, 621), (499, 623), (545, 614), (600, 590), (628, 565), (659, 547), (690, 534), (716, 532), (742, 522)]
c.cerca('Carrera 5 norte', 'muro-concreto', N, color='#aeaa9a', alto=3.8)
c.cerca('Carrera 5', 'muro-concreto', [(118, 736), (148, 664), (190, 584)], color='#c2b795', alto=2.4)
c.cerca('Calle 33B', 'muro-ladrillo', [(152, 844), (190, 890), (252, 956), (346, 1024), (406, 1070), (476, 1124), (565, 1203), (725, 1361), (840, 1413), (900, 1419)], color='#a9583f', alto=4)
c.cerca('lindero sur', 'muro-ladrillo', [(118, 736), (176, 759), (194, 768), (190, 787), (177, 806), (152, 844)], color='#a9583f')
c.cerca('bosque', 'malla-eslabonada', [(742, 522), (806, 522), (937, 544), (1025, 558), (1154, 560), (1332, 584), (1492, 612), (1500, 634), (1455, 662), (1303, 729), (1192, 815), (1147, 860), (1105, 948), (1094, 1017), (1089, 1156), (1096, 1198), (1020, 1313), (946, 1374), (900, 1419)], color='#8f9694')
c.puerta(164, 632, 7, color='#2f4a3c', hojas='corrediza', pilares=False)
merced = c

# ---------------------------------------------------------------- Colegio del Rosario de Santo Domingo, Calle 68 con Circunvalar
c = Campus('rosario')
CREMAR = '#d6d1b6'
c.ed(o('86502474'), 14, 4, v='rosario', c=CREMAR, tc='#8f8d88', alcance=95); c.ed([(716, 834), (752, 843), (746, 862), (711, 853)], 13.4, 4, v='marcoAzul', c='#2c4f9c', tc='#2c4f9c', alcance=95)
c.ed(o('542597714'), 10, v='alta', c='#b9b3a2', tc='#2d59aa'); c.ed([(806, 972), (980, 1015), (928, 1233), (762, 1196)], 10, 3, v='cinta', c='#cfc8b8', tc='#dad4c8', alcance=95); c.ed([(733, 962), (768, 970), (740, 1070), (706, 1062)], 5, tc='#4a7cc4')
c.cancha('colegio', o('1089572789')); c.cancha('sintetica', o('1089572793')); c.aplana(o('1089572789')); c.aplana(o('1089572793'), tope=1.6)
c.piso('road', [(1056, 172), (1098, 184), (1078, 232), (1050, 320), (1006, 352), (968, 400), (928, 386)]); c.piso('road', [(560, 478), (586, 458), (640, 444), (704, 462), (738, 500), (716, 560), (700, 640), (694, 830), (668, 830), (664, 660), (600, 588)])
c.piso('solid', [(575, 970), (650, 1000), (700, 1225), (740, 1360), (550, 1360), (585, 1230)], '#b79d7c')
c.via([(1136, 216), (1100, 300), (1062, 382), (1030, 408), (990, 418), (900, 402), (830, 392), (768, 404), (720, 446)], 5)
c.bus((590, 505), (648, 568), 4, (45, 45)); c.bus((676, 640), (684, 740), 3, (6, 40)); c.bahia((1040, 215), (945, 370)); c.bahia((655, 470), (700, 560))
c.extra('portalRosario', [(1118, 202), (1148, 215)], h=5.2); c.extra('muroRosario', [(1156, 198), (1186, 219)], h=2.6)
c.fila(17, 7, 40, (1218, 330), (1200, 500), (1120, 610), (1076, 730)); c.fila(15, 0, 110, (1010, 900), (960, 1100)); c.fila(14, 7, 90, (948, 1230), (912, 1320), (830, 1450)); c.fila(9, 1, 40, (568, 620), (612, 680), (596, 800), (560, 940)); c.fila(11, 1, 38, (900, 210), (820, 300), (770, 350))
c.ar(13, 0, (1150, 280), (1180, 320), (1130, 340), (1160, 400), (1110, 420), (1180, 460), (1140, 500), (1100, 380), (620, 460), (610, 520), (1020, 360), (960, 900), (980, 930))
c.cerca('Calle 68', 'muro-ladrillo', [(1016, 118), (1036, 114), (1110, 172), (1106, 200), (1118, 202), (1148, 215), (1156, 200), (1262, 280)], color='#a9583f', alto=2.8, columnas=dict(cada=9, ancho=.4, color='#8f8d86', material='cement'))
c.cerca('Avenida Circunvalar', 'muro-ladrillo', [(1262, 280), (1248, 312), (1234, 403), (1214, 498), (1184, 548), (1128, 624), (1083, 733), (1069, 804), (1014, 996), (982, 1112), (965, 1216), (933, 1321), (814, 1494), (781, 1536)], color='#a9583f', alto=2.6, grafiti=True, concertina=True, columnas=dict(cada=5, ancho=.4, color='#8f8d86', material='cement'))
c.cerca('Carrera 1', 'muro-ladrillo', [(446, 1422), (468, 1330), (490, 1302), (550, 1230), (556, 1190), (536, 1143), (548, 945), (560, 893), (590, 830), (600, 775), (612, 700), (613, 662), (576, 594), (543, 530), (566, 480), (590, 440), (727, 400), (776, 373), (810, 338), (887, 243), (950, 173), (1016, 118)], color='#a9583f', alto=2.9, grafiti=True, columnas=dict(cada=6, ancho=.4, color='#6f6d68', material='cement'))
c.cerca('costado sur', 'malla-eslabonada', [(781, 1536), (446, 1422)], color='#8f9694')
c.puerta(1133, 208.5, 6.2, color='#1d2021', hojas='batientes', pilares=False)
rosario = c

# ---------------------------------------------------------------- Jordán de Sajonia, Calle 70 con Carrera 1
c = Campus('jordan')
o = lambda k: 'o:' + k
LJ = '#ad6048'; TEJAJ = '#b1573a'; VERDEJ = '#aebf92'
c.ed([(728, 418), (770, 440), (672, 622), (628, 598)], 16, 5, v='jordan', c=LJ, tc='#8f8d88', lad=1, alcance=95); c.ed([(750, 370), (855, 432), (836, 466), (731, 404)], 14, 4, v='jordan', c=LJ, tc='#c98f72', lad=1, alcance=70)
c.ed([(796, 452), (1014, 541), (984, 592), (772, 498)], 13, 4, t='aguas', v='jordan', c=LJ, tc=TEJAJ, lad=1, alcance=95); c.ed([(984, 592), (912, 712), (858, 678), (930, 572)], 13, 4, t='aguas', c=LJ, tc=TEJAJ, lad=1)
c.ed([(912, 712), (1048, 782), (1012, 840), (872, 760)], 10, 3, t='aguas', c=LJ, tc=TEJAJ, lad=1); c.ed([(690, 622), (858, 712), (842, 740), (672, 648)], 9, 2, t='aguas', c=LJ, tc=TEJAJ, lad=1)
c.ed([(622, 640), (808, 742), (752, 830), (566, 728)], .7, t='ogiva', v='ciego', c=LJ, tc='#7f878a', lad=1, frente=c.P(560, 660), alto=19.5); c.ed([(812, 746), (868, 778), (832, 870), (762, 832)], 8, v='ciego', c='#d8d3c6', tc='#eceeec')
c.ed([(590, 758), (640, 786), (530, 946), (655, 1026), (635, 1064), (468, 966)], 10.5, 3, v='cinta', c='#e2decf', tc=VERDEJ, alcance=95)
c.ed([(545, 1056), (692, 1150), (628, 1252), (480, 1158)], 9, t='curva', v='alta', c=LJ, tc='#74c4b9', lad=1, alcance=60)
c.ed(o('610331734'), 10.5, 3, v='jordanRojo', c='#e3ddd0', tc=VERDEJ, alcance=95); c.ed(o('610331733'), 5.5, 2, c='#d9c9a5', tc='#b5a996', alcance=50)
c.ed([(1372, 468), (1420, 496), (1318, 780), (1258, 752)], 5, tc='#54585a', c='#a9a498'); c.ed([(1134, 702), (1284, 796), (1166, 972), (1030, 884)], 10, t='curva', v='alta', c='#c9c4b6', tc='#eef0ef')
c.ed(o('1089577184'), 6, t='plana', tc='#c98a63', c=LJ, lad=1)
c.cancha('azul', [(640, 806), (704, 838), (630, 962), (566, 926)]); c.cancha('futsalRoja', [(724, 850), (786, 880), (712, 1004), (650, 972)]); c.cancha('sintetica', [(800, 888), (930, 964), (836, 1118), (706, 1040)], [(1106, 560), (1186, 602), (1158, 650), (1100, 622)])
c.aplana([(640, 806), (704, 838), (630, 962), (566, 926)], [(724, 850), (786, 880), (712, 1004), (650, 972)], [(800, 888), (930, 964), (836, 1118), (706, 1040)], tope=.6)
c.anillo([(round(598 + 78 * math.cos(math.pi * i / 6)), round(440 + 74 * math.sin(math.pi * i / 6))) for i in range(12)], 5.2, '#8d8c88'); c.piso('grass', circulo(598, 440, 34, 8))
c.via([(1086, 262), (1060, 420), (1030, 474), (990, 482), (880, 420), (762, 350), (700, 372), (664, 400)], 4.6); c.via([(556, 502), (520, 570), (490, 660), (440, 780), (400, 880)], 5); c.piso('pavers', [(520, 580), (580, 610), (546, 720), (500, 690)], '#b9654f')
c.bahia((436, 700), (396, 770)); c.bus((345, 850), (385, 870), 2, (-20, 40))
c.fila(15, 0, 52, (610, 150), (560, 270), (440, 480)); c.fila(18, 1, 56, (740, 130), (1040, 290)); c.fila(17, 7, 40, (1420, 540), (1360, 750)); c.fila(16, 0, 56, (190, 1010), (290, 760), (330, 660)); c.fila(16, 1, 56, (250, 1080), (420, 1200)); c.fila(14, 0, 60, (760, 1190), (1010, 1050))
c.ar(17, 7, (820, 260), (900, 330), (950, 290), (870, 210)); c.ar(12, 0, (980, 400), (760, 250), (840, 330), (350, 960), (430, 1050), (300, 940), (970, 640), (1010, 690), (930, 950), (480, 420), (455, 560))
c.cerca('Calle 70', 'muro-ladrillo', [(688, 86), (1138, 334), (1444, 508)], color='#b8674c', alto=2.7)
c.cerca('Carrera 1', 'reja-zocalo', [(180, 1026), (292, 722), (393, 540), (416, 498), (580, 235), (645, 102), (688, 86)], color='#1d2022', alto=2.6, zocalo='#a9583f', altoZocalo=1, columnas=dict(cada=6, ancho=.7, color='#a9583f', material='brick'))
c.cerca('Avenida Circunvalar', 'muro-ladrillo', [(1444, 508), (1412, 582), (1354, 768), (1290, 893)], color='#a9583f', alto=2.6, grafiti=True, columnas=dict(cada=6, ancho=.4, color='#8f8d86', material='cement'))
c.cerca('Calle 68', 'muro-ladrillo', [(1290, 893), (566, 1318), (322, 1142), (180, 1026)], color='#a9583f', alto=2.4)
c.puerta(1083, 303, 5.5, color='#1d2022', hojas='batientes', colorPilar='#b8674c')
jordan = c

# ---------------------------------------------------------------- Colegio Champagnat, Carrera 17 con Calle 39B
c = Campus('champagnat')
c.lindero([(434, 1198), (446, 985), (500, 690), (533, 516), (772, 216), (790, 196), (1092, 474), (1036, 742), (950, 1276)])
LCH = '#b56a4f'; CALIZA = '#d3c7a8'
c.ed([(611, 682), (1001, 735), (928, 1252), (440, 1184), (458, 1056), (548, 1068), (542, 1114), (853, 1158), (902, 805), (600, 764)], 15.2, 4, v='champagnat', c=LCH, tc='#eef0ef', lad=1)
c.ed([(952, 722), (1024, 732), (1010, 830), (938, 820)], 19.2, 5, v='torreChampagnat', c=LCH, tc='#a9503a', lad=1)
c.ed([(539, 518), (621, 584), (858, 291), (776, 224)], 13, 4, v='champagnatNorte', c='#d6cbb0', tc='#eef0ef')
c.ed([(508, 700), (592, 772), (556, 1000), (454, 985)], 7.2, 2, v='champagnatPatio', c='#dcd9cf', tc='#8f8f8a')
c.cancha('azul', [(612, 800), (726, 816), (684, 1100), (570, 1084)]); c.cancha('asfalto', [(745, 820), (845, 834), (806, 1112), (704, 1098)], [(784, 401), (883, 412), (862, 598), (763, 586)], [(910, 406), (1008, 416), (988, 601), (889, 591)])
c.piso('road', [(640, 610), (780, 402), (900, 330), (1050, 460), (1020, 700), (940, 712), (640, 672)])
c.ar(11, 0, (1040, 620), (1010, 440), (960, 372))
d = [(434, 1198), (950, 1276), (1036, 742)]
c.cerca('Calle 39B y Carrera 17', 'reja-zocalo', [(446, 985)] + d + [(1050, 676)], color='#1d2022', alto=2.6, zocalo='#9a5340', altoZocalo=.45, columnas=dict(cada=5, ancho=.5, color='#bdb6a4', material='cement'))
c.cerca('Carrera 17 norte', 'muro-concreto', [(1050, 676), (1092, 474), (790, 196), (772, 216)], color='#c9c3b2', alto=3)
c.cerca('Carrera 18', 'lamina-obra', [(533, 516), (500, 690)], color='#2f7a55', alto=2.8)
c.puerta(1072, 570, 4, color='#2f7a55', hojas='batientes', relleno='lamina'); c.puerta(1016, 862, 3, paso=False, abierta=False, color='#1d2022', hojas='batientes', pilares=False)
c.extra('puertaChampagnat', [(1001, 735), (928, 1252)], h=15, cota=c.P(764, 967))
c.d['calles'].append(c.R([(395, 1060), (470, 690), (505, 480), (740, 200)]))
champagnat = c

# ---------------------------------------------------------------- Instituto San Bernardo de La Salle, Calle 2 con Carrera 12
c = Campus('lasalle')
o = lambda k: 'o:' + k
c.lindero([(828, 170), (757, 284), (686, 400), (656, 446), (628, 512), (592, 568), (552, 634), (440, 815), (420, 862), (332, 1008), (352, 1030), (324, 1080), (314, 1110), (350, 1142), (735, 1396), (806, 1290), (880, 1170), (946, 1096), (1010, 1010), (1198, 737), (1262, 640), (1336, 528), (1352, 516), (1236, 454), (1142, 388), (1120, 396), (1074, 366), (1032, 338), (1030, 300)],
          quita=[2219894348, 2219894349, 2219894350, 2219894351, 2219894352, 2219894353, 2219894354, 2219894355, 2219894356, 2219894369, 2219890384])
NARANJA = '#c4562f'
c.ed(o('908077286'), 10.4, 3, v='salle', c=NARANJA, tc='#5d5d5a', lad=1, alcance=30); c.ed([(560, 1262), (604, 1290), (620, 1266), (576, 1238)], 12.6, 4, v='ciego', c=NARANJA, tc='#8a8780', lad=1)
c.ed(o('908077287'), 10, 3, c=NARANJA, tc='#6b6c69', lad=1); c.ed(o('908077288'), 5, t='aguas', c=NARANJA, tc='#b1553a', lad=1); c.ed(o('908077289'), 5, t='aguas', c=NARANJA, tc='#b1553a', lad=1)
c.ed([(1292, 506), (1330, 532), (942, 1086), (898, 1056)], 5, t='aguas', c=NARANJA, tc='#6d6d69', lad=1); c.ed([(762, 292), (926, 408), (852, 512), (694, 400)], 9, t='aguas', v='alta', c='#ddd8ca', tc='#f0f1ef')
c.ed([(429, 872), (505, 922), (392, 1088), (338, 1054)], 8, v='alta', c='#cfcabd', tc='#cdd0d0'); c.ed([(1112, 396), (1100, 412), (1022, 360), (1034, 344)], 3.4, v='porteria', c=NARANJA, tc='#8a8780', lad=1)
c.cancha('sintetica', o('908077291')); c.cancha('futsalRoja', o('1055584509')); c.cancha('futsalVerde', [(752, 1068), (640, 996), (672, 930), (790, 1010)]); c.cancha('azul', [(576, 974), (534, 946), (593, 866), (636, 894)])
c.piso('paving', [(826, 200), (1010, 318), (1090, 440), (960, 412), (880, 340), (780, 280)]); c.piso('paving', [(1232, 470), (1130, 640), (1108, 520), (1170, 440)]); c.piso('paving', [(700, 440), (840, 535), (780, 610), (672, 540)]); c.piso('solid', circulo(765, 770, 24, 8), '#3f6fb5')
c.fila(9, 8, 90, (870, 250), (1140, 432)); c.ar(12, 0, (720, 760), (800, 700), (840, 830), (760, 840), (700, 850), (880, 720), (850, 1090), (800, 1130), (860, 1040), (500, 860), (480, 1130))
c.cerca('Calle 2', 'muro-ladrillo', [(1352, 516), (1236, 454), (1142, 388), (1120, 396), (1074, 366), (1032, 338), (1030, 300), (828, 170)], color='#b8562f', alto=2.5, columnas=dict(cada=6, ancho=.36, color='#27457f', material='cement'))
c.cerca('linderos vecinos', 'muro-ladrillo', [(650, 455), (640, 520), (612, 536), (560, 636), (448, 816), (430, 866)], color='#a9583f', alto=2.8)
c.extra('rejaAlta', [(1236, 454), (1210, 436)], h=2.5, c='#2c4a92'); c.extra('rejaAlta', [(1160, 401), (1142, 388)], h=2.5, c='#2c4a92'); c.extra('rejaAlta', [(1026, 296), (828, 170)], h=2.5, c='#2c4a92')
c.puerta(1186, 419, 5, color='#27457f', hojas='batientes', relleno='lamina')
c.d['calles'].append(c.R([(330, 1160), (735, 1430)]))
lasalle = c

# Todos los cercos se aligeran a media distancia: son largos y varias de estas celdas, livianas.
for c in (granada, frances, merced, rosario, jordan, champagnat, lasalle):
    for t in c.tramos: t['ligero'] = True
CHAPINERO = [granada, frances, merced, rosario, jordan, champagnat, lasalle]
TODOS += CHAPINERO
NOMBRES.update(granada='Colegio Nueva Granada', frances='Liceo Francés Louis Pasteur', merced='Colegio San Bartolomé La Merced', rosario='Colegio del Rosario de Santo Domingo',
 jordan='Colegio Jordán de Sajonia', champagnat='Colegio Champagnat', lasalle='Instituto San Bernardo de La Salle')
FUENTES.update(granada='Avenida Circunvalar: fotos de calle de feb-2025; Diagonal 57: ene-2026.', frances='Calles 86 y 87, Carreras 7 y 8: fotos de calle de feb-2025.',
 merced='Carrera 5 y Calle 33B: fotos de calle de abr-2025.', rosario='Calle 68, Circunvalar y Carrera 1: fotos de calle de feb-2025.',
 jordan='Calle 70 y Carrera 1: fotos de calle de feb-2025; Circunvalar: feb-2019.', champagnat='Carreras 17 y 18: fotos de calle de feb-2025; esquina de la Calle 39B: mar-2020.', lasalle='Calles 1B y 2: fotos de calle de sep-2024.')
