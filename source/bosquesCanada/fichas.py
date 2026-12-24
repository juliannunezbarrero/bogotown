"""Lo que se decidió mirando: tipo de cada edificio, cómo se escalona y qué cierra el borde.
Adentro no hay foto de calle: la aérea, que va inclinada, y lo que asoma desde la Séptima."""
import math
L=lambda c,t,b=0:dict(c=c,t=t,**({'b':'l'} if b else {}))
CANADA,RINCON_O,RINCON_E,RINCON_A,RESERVA='008536090009','008536090002','008536090011','008536090003','008536012001'
# Bosques de la Cañada: bloques iguales de seis pisos; en la aérea cambian el gris de la cubierta y el remate de tableta, naranja o roja.
BLOQUES=[L('#c27850','#a9aba8',1),L('#bd704a','#b2b1ab',1),L('#c98459','#a3a5a4',1)]
ROJOS={12,11,13}
# Edificios bajos: pisos reales y color de cubierta de la aérea.
BAJOS={14:('casa',dict(c='#c98459',t='#b5644a',m=1)),15:('caseta',dict(c='#c98459',t='#b9b4a8')),23:('casa',dict(c='#d6cfc0',t='#f0f1ee',v=1)),24:('caseta',dict(c='#c98a60',t='#a29a86')),25:('caseta',dict(c='#c98a60',t='#8e8a7c')),26:('casa',dict(c='#c98a60',t='#3b4a68',v=1))}
# Rincón de la Cañada, dos edificios de la misma planta: se escalonan hacia el norte y suben al centro (Séptima, feb 2025).
# Marco: esquina suroccidental y giro. Cortes en metros del marco: [s0, s1, d0, d1, pisos]; manda el primero que toque.
ESCALONES={16:((391,-5364),math.atan2(18,30)),17:((452,-5395),math.atan2(13,31))}
CORTES=[(24,56,8,24,7),(-3,38,15,60,5),(34,80,32,60,5),(-9,90,-9,90,6)]
TONOS={16:L('#bd6846','#b9bab4'),17:L('#bd6846','#4c525c'),18:L('#c98459','#e4e4df',1),19:L('#c98459','#e4e4df',1)}
# La torre occidental de La Reserva ya tiene modelo de fotos; las otras dos son iguales en planta.
TORRE=dict(c='#c98a60',t='#c3c5c3');CON_FOTO={20}
# Predios cuyo modelo de fotos se cambia por éste: el Rincón salía sin escalones, y el club, en el sitio de la portería.
# Porterías: x, z, giro, frente, fondo.
PORTERIA_142=(382.6,-5323,-.72,5.6,3.6)
PORTERIA_RESERVA=(385.4,-5459.6,-.82,4,3.2)
TALANQUERAS=[(379.9,-5311.2,1.5,2.9),(377.2,-5331.6,2.4,2.9),(390.6,-5463.6,.15,2.9)]
PIEDRA='#bda67f'
# Jardín: centro, (radio, alto) de cada seto, y ángulos del arco en grados, medidos desde +x hacia +z.
JARDIN=(609.5,-5461.5,[(8,.9),(10.6,.8),(13.2,.7)],15,165)
# Giros cerrados de bordillo donde se rellena el andén: x, z, radio.
GIROS=[(700,-5414.2,7.5),(652.7,-5459,4),(664.8,-5408.8,3.5),(386,-5498,3),(378.5,-5311.5,3)]
