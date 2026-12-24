"""Lo que se decidió mirando: tipo y color por lote de Catastro, portería y cierres.
Adentro no hay foto de calle; desde la Séptima se ven las casas y las torres altas, y la aérea, que va inclinada, muestra el resto."""
LAD=['#b4603f','#bb6845','#ad5a3b']
L=lambda i,t,**k:dict(c=LAD[i%3],t=t,s=1,**k)
# Lotes del barrio: todo lo que lleva placa CL 146, más la vía. Los de CL 142 y AK 7 # 144-02 son de Bosques de la Cañada (30b).
LOTES=['008536059001','008536059003','008536001001','008536001002','008536001003','008536001004','008536001005','008536001006','008536001007','008536001099','008536062001','008536062002','008536062003','008536062004','008536060001','008536060002','008536060004','008536060005','008536060006','008536060008']
CASAS='008536059001'
# Torres de Catastro dibujadas como rectángulo: la aérea muestra dos alas corridas y dentadas alrededor de una escalera redonda.
TORRES={(652,-5599):L(0,'#dcdad3',b='l'),(645,-5651):L(1,'#d8d6cf',b='l'),(693,-5634):L(2,'#5f686c',b='l'),(723,-5593):L(0,'#e0ded7',b='l'),(761,-5560):L(1,'#c4c3bd',b='l')}
# Media planta de una torre de 38 x 20: (a lo largo, a lo ancho). La otra media es su espejo.
ALA=[(2.6,-7.2),(5.4,-7.2),(5.4,-10),(12.6,-10),(12.6,-7.6),(16,-7.6),(16,-4.4),(19,-4.4),(19,4),(16.4,4),(16.4,7.2),(13,7.2),(13,10),(6,10),(6,7.4),(2.6,7.4)]
# Torres 1 y 2: Catastro las trae en pedazos; se unen. Torres 6 a 9: contorno de Catastro.
UNIR={'008536062001':8}
DETALLE={(809,-5494):L(2,'#dcdad3'),(797,-5442):L(0,'#e0ded7'),(848,-5452):L(1,'#dcdad3'),(765,-5513):L(0,'#dedcd5')}
# Bloques en gradas de cuatro pisos: ladrillo, teja y terrazas blancas.
GRADAS='008536001001'
# Construcciones sueltas de un piso: (x, z) -> familia, opciones, pisos
SUELTAS={(428,-5576):('casa',L(1,'#b9603f',a=1),2),(679,-5575):('casa',L(1,'#3f594a',a=1,v=1),1),(572,-5598):('caseta',dict(c='#8d5a43',t='#3b4247'),1),(583,-5592):('caseta',L(0,'#b9aea0'),1),
 (453,-5676):('caseta',L(2,'#b9603f',a=1),1),(482,-5637):('caseta',L(0,'#b9603f',a=1),1),(474,-5690):('caseta',L(1,'#c1704c',a=1),1),(725,-5670):('caseta',L(2,'#8f8578',a=1),1)}
# Portería: cubierta oscura a través de la vía, a este tanto del arranque de la Calle 146, y cabina clara al norte. La de arriba sólo es cabina.
PORTERIA=dict(s=19,largo=6.5);CABINA_ALTA=(731,-5534.5)
PIEDRA='#b49c72'
# Tenis: x, z, giro, ancho, largo, color del piso y color del borde. Iguales a MESAS_COTA de source/montearroyo/fichas.py.
CANCHAS=[[742,-5645.9,-.385,11.5,23.8,'#2f62b5','#5f8a5c'],[769,-5609.4,-.81,11.5,23.8,'#2f62b5','#5f8a5c'],[453.2,-5693.5,-.02,11.5,23.8,'#a8503f','#5c7f63']]
