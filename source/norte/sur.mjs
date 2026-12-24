// Continuación de la Circunvalar fuera del recorte original. Los nombres
// cambian sobre la misma vía en OSM. Los perfiles sin hito son aproximados.
const zona=(vias,desde,hasta,nombre,izq,der,calle='jardin')=>
 ({vias,desde,hasta,nombre,izq,der,calle,radio:54})
export default {eje:'z',tramos:[
 zona(['Carrera 2 Este','Transversal 4 Este'],2785,3550,'Rosales y Chapinero Alto',['balcones','ladrillo'],'ladrillo'),
 zona(['Calle 60 Bis','Avenida Carrera 3'],3500,4455,'Chapinero alto',['ladrillo','comercio'],['balcones','ladrillo'],'residencial'),
 zona(['Avenida Carrera 1'],4440,5445,'Universidades','institucional',['institucional','ladrillo']),
 zona(['Diagonal 38','Avenida Carrera 1','Avenida Carrera 2 Este'],5410,6806,'Parque Nacional',['institucional','ladrillo'],'piedra'),
 zona(['Avenida Carrera 3','Avenida Carrera 1 Este'],6806,7815,'La Macarena y Universidad de los Andes',['ladrillo','institucional'],['piedra','institucional']),
 zona(['Avenida Carrera 5 Este'],7700,9023,'Egipto',['casa','ladrillo'],['casa','institucional'],'residencial')
],hitos:[]}
