export default {
  nombre:'Avenida Calle 100 · Carrera 7–68 · Carrera 68 hasta Calle 80',
  vias:['Avenida Calle 100'],
  eje:'x',
  tramos:[
    {desde:1200,hasta:650,nombre:'Carrera 7–11 · torres y oficinas',radio:62,izq:['torre','cristal','institucional'],der:['cristal','torre','comercio'],calle:'avenida',anden:'mixto',guia:false},
    {desde:650,hasta:150,nombre:'Carrera 11–15 · oficinas y vivienda',radio:60,izq:['cristal','bandas','ladrillo'],der:['balcones','cristal','comercio'],calle:'avenida',anden:'mixto',guia:false},
    {desde:150,hasta:-420,nombre:'Carrera 15–19 · Chicó',radio:62,izq:['cristal','bandas','balcones'],der:['ladrillo','balcones','cristal'],calle:'avenida',anden:'mixto',guia:false},
    {desde:-420,hasta:-950,nombre:'Carrera 19–30 · oficinas, hoteles y vivienda',radio:62,izq:['cristal','torre','bandas'],der:['ladrillo','balcones','comercio'],calle:'avenida',anden:'mixto',guia:false},
    {desde:-950,hasta:-1150,nombre:'Carrera 30–45 · conexiones y Autopista Norte',radio:65,izq:['institucional','cristal','comercio'],der:['institucional','cristal','comercio'],calle:'viaducto',anden:'concreto',guia:false},
    {desde:-1150,hasta:-1380,nombre:'Carrera 45–50 · Av. Suba y Calle 100',radio:65,izq:['cristal','institucional','comercio'],der:['comercio','institucional','cristal'],calle:'viaducto',anden:'concreto',guia:false},
    {desde:-1380,hasta:-2050,nombre:'Carrera 50–62 · corredor occidental',radio:62,izq:['comercio','institucional','balcones'],der:['comercio','cristal','balcones'],calle:'avenida',anden:'mixto',guia:false},
    {desde:-2050,hasta:-2670,nombre:'Carrera 62–68 · borde occidental',radio:60,izq:['comercio','balcones','institucional'],der:['comercio','industrial','balcones'],calle:'avenida',anden:'mixto',guia:false},
    {desde:0,hasta:300,nombre:'Avenida Carrera 68 · Calle 100 hacia Metrópolis',vias:['Avenida Carrera 68'],eje:'z',radio:62,izq:['balcones','institucional','comercio'],der:['balcones','comercio','industrial'],calle:'avenida',anden:'mixto',guia:false},
    {desde:300,hasta:710,nombre:'Avenida Carrera 68 · entorno de Metrópolis hacia Calle 80',vias:['Avenida Carrera 68'],eje:'z',radio:62,izq:['comercio','institucional','industrial'],der:['comercio','balcones','industrial'],calle:'comercio',anden:'loseta',guia:false},
  ],
  hitos:[
    {id:496978461,nombre:'Volumen de oficinas vidriado junto a Tv. 19A',tipo:'bandas',color:0x555e60,acento:0xc1b7a5,modulo:3.1,detalle:'franjas',rasgo:'reticula'},
    {id:446002064,nombre:'Bloque de ladrillo con balcones, entorno de Tv. 19A',tipo:'balcones',color:0x995c42,acento:0x343538,modulo:2.7,detalle:'balcones',rasgo:'antepecho'},
  ]
}
