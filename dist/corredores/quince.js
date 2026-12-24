export default {
  nombre:'Avenida Carrera 15 · Calle 72–119',
  vias:['Avenida Carrera 15'],
  eje:'z',
  tramos:[
    {desde:2250,hasta:1650,nombre:'Calle 72–78 · Av. Chile',radio:52,izq:['comercio','institucional','bandas'],der:['comercio','cristal','casa'],calle:'comercio',anden:'mixto',guia:false},
    {desde:1650,hasta:1120,nombre:'Calle 78–83 · Unilago',radio:50,izq:['comercio','cristal','ladrillo'],der:['comercio','casa','ladrillo'],calle:'comercio',anden:'mixto',guia:false},
    {desde:1120,hasta:500,nombre:'Calle 83–89 · corredor mixto',radio:52,izq:['cristal','bandas','comercio'],der:['torre','cristal','ladrillo'],calle:'avenida',anden:'loseta',guia:false},
    {desde:500,hasta:100,nombre:'Calle 89–92 · Chicó',radio:52,izq:['cristal','bandas','comercio'],der:['ladrillo','comercio','torre'],calle:'avenida',anden:'loseta',guia:false},
    {desde:100,hasta:-420,nombre:'Calle 92–96 · comercio y oficinas',radio:55,izq:['comercio','bandas','cristal'],der:['cristal','ladrillo','comercio'],calle:'avenida',anden:'granito',guia:false},
    {desde:-420,hasta:-840,nombre:'Calle 96–99 · oficinas',radio:56,izq:['cristal','torre','comercio'],der:['cristal','bandas','ladrillo'],calle:'avenida',anden:'loseta',guia:false},
    {desde:-840,hasta:-1100,nombre:'Calle 99–101 · puente de la 100',radio:65,izq:['cristal','institucional'],der:['cristal','comercio','torre'],calle:'viaducto',anden:'concreto',guia:false},
    {desde:-1100,hasta:-1700,nombre:'Calle 101–106 · Chicó Norte',radio:58,izq:['cristal','bandas','ladrillo'],der:['torre','cristal','comercio'],calle:'avenida',anden:'loseta',guia:false},
    {desde:-1700,hasta:-2150,nombre:'Calle 106–112 · San Patricio',radio:58,izq:['ladrillo','balcones','torre'],der:['cristal','comercio','ladrillo'],calle:'avenida',anden:'mixto',guia:false},
    {desde:-2150,hasta:-2400,nombre:'Calle 112–116 · San Patricio',radio:58,izq:['ladrillo','comercio','balcones'],der:['comercio','ladrillo','cristal'],calle:'avenida',anden:'loseta',guia:false},
    {desde:-2400,hasta:-2630,nombre:'Calle 116–119 · Usaquén',radio:55,izq:['comercio','ladrillo','cristal'],der:['comercio','ladrillo','torre'],calle:'avenida',anden:'loseta',guia:false},
  ],
  hitos:[
    {id:1334472761,nombre:'Panamericana · Calle 72',tipo:'comercio',color:0xaaa39a,acento:0x24465b,modulo:4.4,detalle:'vitrina'},
    {id:633211797,nombre:'Edificio de oficinas · 8821 Ak 15',tipo:'bandas',color:0x808681,acento:0xc1b49f,modulo:2.5,detalle:'franjas',rasgo:'zócalo'},
    {id:846407502,nombre:'Edificio de oficinas · 8821 Ak 15',tipo:'cristal',color:0x627983,acento:0xd1d3cb,modulo:2.1,detalle:'aletas',rasgo:'lamas'},
  ]
}
