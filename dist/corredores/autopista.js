export default {
 nombre:'Autopista Norte · Calle 127–92 · Ak. 20–Héroes · Caracas–69',
 vias:['Avenida Carrera 45','Avenida Carrera 20','Avenida Caracas'],
 eje:'z',
 tramos:[
  // Autopista Norte entre la Calle 127 y el empalme de la 92.
  {desde:-3015,hasta:-2700,nombre:'Calle 127–120',radio:62,izq:['comercio','industrial'],der:['comercio','casa'],calle:'avenida',anden:'mixto',guia:false},
  {desde:-2700,hasta:-2350,nombre:'Calle 120–116',radio:62,izq:['casa','balcones'],der:['casa','comercio'],calle:'avenida',anden:'concreto',guia:false},
  {desde:-2350,hasta:-2100,nombre:'Puente de la Calle 116',radio:62,izq:['institucional','balcones'],der:['institucional','comercio'],calle:'viaducto',anden:'concreto',guia:false},
  {desde:-2100,hasta:-1300,nombre:'Calle 116–104',radio:62,izq:['balcones','casa'],der:['comercio','casa'],calle:'avenida',anden:'mixto',guia:false},
  {desde:-1300,hasta:-850,nombre:'Calle 104–100',radio:62,izq:['comercio','balcones'],der:['institucional','comercio'],calle:'avenida',anden:'loseta',guia:false},
  {desde:-850,hasta:-400,nombre:'Calle 100–96',radio:62,izq:['comercio','casa'],der:['comercio','balcones'],calle:'avenida',anden:'loseta',guia:false},
  {desde:-400,hasta:80,nombre:'Aproximación al puente de la Calle 92',radio:62,izq:['institucional','comercio'],der:['comercio','balcones'],calle:'avenida',anden:'concreto',guia:false},
  {desde:80,hasta:180,nombre:'Intercambio Calle 92 · Autopista/NQS',radio:65,izq:['institucional','comercio'],der:['institucional','comercio'],calle:'viaducto',anden:'concreto',guia:false},

  // Autopista urbana y transición hacia Héroes.
  {desde:180,hasta:289,nombre:'Calle 92–90',radio:58,izq:['comercio','institucional'],der:['comercio','balcones'],calle:'avenida',anden:'loseta',guia:false},
  {desde:289,hasta:520,nombre:'Calle 90–88',radio:58,izq:['cristal','comercio'],der:['ladrillo','comercio'],calle:'comercio',anden:'mixto',guia:false},
  {desde:520,hasta:835,nombre:'Calle 88–85',radio:58,izq:['comercio','balcones'],der:['balcones','casa'],calle:'avenida',anden:'mixto',guia:false},
  {desde:835,hasta:1180,nombre:'Calle 85–82',radio:60,izq:['institucional','balcones'],der:['casa','comercio'],calle:'viaducto',anden:'mixto',guia:false},
  {desde:1180,hasta:1358,nombre:'Calle 82–Héroes',radio:60,izq:['comercio','institucional'],der:['comercio','balcones'],calle:'avenida',anden:'arcilla',guia:false},

  // Avenida Caracas desde Héroes hacia la Calle 69; el trazado lo aporta ejeMetro.
  {desde:1358,hasta:1640,nombre:'Héroes–Calle 76',radio:58,izq:['comercio','balcones'],der:['institucional','comercio'],calle:'avenida',anden:'arcilla',guia:false},
  {desde:1640,hasta:2020,nombre:'Calle 76–72',radio:58,izq:['comercio','institucional'],der:['comercio','casa'],calle:'avenida',anden:'mixto',guia:false},
  {desde:2020,hasta:2400,nombre:'Calle 72–69',radio:58,izq:['comercio','balcones'],der:['comercio','institucional'],calle:'avenida',anden:'loseta',guia:false},
  {desde:2400,hasta:2785,nombre:'Cierre al norte de la Calle 69',radio:58,izq:['comercio','casa'],der:['comercio','institucional'],calle:'avenida',anden:'arcilla',guia:false}
 ],
 hitos:[
  {id:558671987,nombre:'Edificio de oficinas con vidrio azul · Carrera 20 y Calle 90',tipo:'cristal',color:0x42687a,acento:0xb9d7df,modulo:4.2,detalle:'franjas',rasgo:'reticula'},
  {id:1488252832,nombre:'Bloque residencial de balcones · entorno de Calle 85',tipo:'balcones',color:0xc0a88d,acento:0x865744,modulo:2.8,detalle:'balcones',rasgo:'antepecho'}
 ]
}
