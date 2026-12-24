"""Lo que se decidió mirando: volúmenes por tipo de edificio, en metros sobre su frente.
Cada bloque: s0, s1, d0, d1, alto, techo[, lado alto]. `s` corre a lo ancho y `d` hacia atrás, desde la calle.
Techos: 0 terraza de tableta, 1 placa blanca, 2 faldón de teja verde (con el lado que sube), 3 placa oscura, 4 placa gris, 5 grama."""
P=2.85
# Casas del norte, de a dos: placa blanca al centro y cuerpos con faldón verde en las esquinas (aérea).
PAR=[(0,24,1.2,12.5,2*P,1),(0,18.6,12.5,17.2,2*P,1),(18.6,24,12.5,17.2,P,0),(0,5.6,.6,6.2,2*P+.35,2,'d'),(7,15,0,6,2*P+.6,2,'d'),(17.5,24,.6,6.2,2*P+.35,2,'d'),(.4,6.6,11.5,18,2*P+.35,2,'a'),(12,18,11.5,18,2*P+.35,2,'a')]
UNA=[(0,15,1.2,17.2,2*P,1),(0,5.6,.6,6.2,2*P+.35,2,'d'),(7,15,0,6,2*P+.6,2,'d'),(.4,6.6,11.5,18,2*P+.35,2,'a'),(9,15,11.5,18,2*P+.35,2,'a')]
# Casas del sur: placa blanca, cuerpo oscuro más alto, garajes bajos hacia la calle y un caracol en la esquina.
SUR=[(0,16,6.2,17,2*P,1),(0,5.6,0,6.2,P,3),(10.4,16,.6,6.2,P,3),(5.6,10.4,3.4,6.2,2*P,1),(5,11.4,12.4,16.6,2*P+1,3),('o',-.2,11,1.6,2*P+1,1)]
SURN=[(0,16,4,16,2*P,1),(5.4,11.8,.4,5.2,2*P+1,3),(11.8,16,.8,4,P,0),('o',-.1,8.5,1.6,2*P+1,1)]
# Bloques escalonados de la 138 Bis: cinco pisos sobre la calle y terrazas que bajan hacia el sur.
def gradas(n):
    r=[]
    for k in range(n):
        o=16.4*k
        r+=[(o+.2,o+12.6,0,10.5,5*P,1),(o+12.6,o+16.4,1.5,9,4*P,0),(o,o+7,10.5,15,4*P,0),(o+7,o+12.6,10.5,14,4*P+.3,2,'a'),(o+12.6,o+16.4,9,14,3*P,0),(o,o+6,15,19.5,3*P,0),(o+6,o+13,14,20,3*P,0),(o+13,o+16.4,14,18,2*P,0),(o+.5,o+7.5,19.5,24,2*P,0),(o+7.5,o+14,20,23,2*P,5),(o+1.5,o+8.5,24,27.5,P,0)]
    return r
# Torres del Marqués: dos placas oscuras atrás, ocho pisos sobre el frente, y terrazas de tableta que bajan hasta el jardín.
TORRE=[(4,20,18,27,8*P,3),(33,48,18,27,8*P,3),(20,33,16,24,6*P,4),(8,19,12,18,6*P,5),(0,4,16,24,6*P,5),(4,8,12,18,5*P,0),(35,44,12,18,6*P,5),(44,52,14,23,5*P,0),(48,52,23,26,6*P,5),(29,35,11,16,5*P,0),(19,29,9.5,16,5*P,0),
 (5,13,6,12,4*P,0),(13,19,7,12,3*P,0),(29,36,5.5,11,3*P,0),(36,45,6,12,4*P,0),(45,51,7,14,3*P,0),(7,12,1.5,6,2*P,0),(12,18,2.6,7,2*P,0),(34,40,1,5.5,2*P,0),(40,47,2,6,3*P,0),(47,51.5,3.5,7,P,0),(18,22,5.5,9.5,P,0),('o',25.6,6,3.3,4*P,0)]
LADRILLO=['#b8694a','#b36546','#bd7152']
VERDE=['#3f5d4a','#587a4c','#35503f','#6b8850','#2f4a40']
# predio(s) -> plantilla, vía del frente. El rectángulo sale de su huella de Catastro.
CASAS=[
 (2219132428,UNA,'alta'),(2219132429,PAR,'alta'),(2219132430,PAR,'alta'),(2219132435,PAR,'alta'),(2219132431,UNA,'baja'),(2219132432,PAR,'baja'),(2219132433,PAR,'baja'),(2219132434,PAR,'baja'),(2219132437,PAR,'baja'),(2219132436,PAR,'baja'),(2219456002,UNA,'baja'),(2219451919,PAR,'baja'),
 (2219132418,SUR,'sur'),(2219132419,SUR,'sur'),(2219132420,SUR,'sur'),(2219132421,SUR,'sur'),(2219132422,SURN,'sur'),(2219132423,SURN,'sur')]
GRADAS=[(2219132426,gradas(2)),(2219132427,gradas(1))]
# Las dos torres van donde las muestran la aérea y el relieve: la huella de Catastro está corrida unos 10 m al oriente y pisa la vía.
# predio, origen (frente, esquina occidental), dirección del frente en grados, punto que da la cota.
TORRES=[(2219128327,(581.5,-5109.9),-18,(606,-5112)),(2219451918,(651.4,-5129.9),-38,(672,-5139))]
# Edificios de arriba: contorno de Catastro; cuatro o siete pisos sobre la plazoleta, el último retirado hacia el valle.
ARRIBA=[(2219451904,7,3,(842,-5190)),(2219451905,4,4,(826,-5150)),(2219451906,7,1,(870,-5140)),(2219451908,4,1,(818,-5122)),(2219451907,4,4,(836,-5140)),(2219456001,4,4,(840,-5104))]
# Caracoles redondos entre los bloques de la 138 Bis, con su puente a la calle.
CARACOLES=[(484.5,-5045,3.1),(527.2,-5031.2,3.1),(572.4,-5024.2,3.3)]
# De lejos cada edificio va en una a cinco cajas.
def lejos(tipo,pl,n=1):
    if tipo=='casa':
        q=[b for b in pl if b[0]!='o'];return [(0,max(b[1] for b in q),min(b[2] for b in q if b[4]>P),max(b[3] for b in q),2*P+.2,1)]
    if tipo=='grada':w=16.4*n;return [(.2,w,0,10.5,5*P,1),(0,w,10.5,19.7,3.3*P,0),(.5,w-1.5,19.7,26,2*P,0)]
    return [(4,20,18,27,8*P,3),(33,48,18,27,8*P,3),(0,52,12,18,5.6*P,0),(5,51,6,12,3.7*P,0),(7,47,1.6,6,2.3*P,0)]
