// Carrera 11: Calle 69 a Calle 119. Coordenadas de eje y perfiles tomados
// del atlas y de la secuencia de capturas A000–A071 del simulador.
export default {
  vias: ['Avenida Carrera 11', 'Carrera 11'],
  eje: 'z',
  // Los intervalos siguen el avance hacia el norte: z baja al acercarse a 119.
  // izq corresponde al oeste; der, al este.
  tramos: [
    {
      desde: 2685, hasta: 1900, radio: 38,
      izq: ['comercio', 'ladrillo', 'balcones'], der: ['ladrillo', 'comercio', 'piedra'],
      calle: 'comercio', nombre: 'Cl. 69–75 · comercio de barrio y vivienda baja',
    },
    {
      desde: 1900, hasta: 1120, radio: 38,
      izq: ['cristal', 'comercio', 'ladrillo'], der: ['balcones', 'ladrillo', 'cristal'],
      calle: 'comercio', nombre: 'Cl. 75–82 · transición a oficinas y edificios medianos',
    },
    {
      desde: 1120, hasta: 580, radio: 38,
      izq: ['comercio', 'ladrillo', 'balcones'], der: ['balcones', 'cristal', 'piedra'],
      calle: 'avenida', nombre: 'Cl. 82–87 · locales en primer piso y vivienda en altura',
    },
    {
      desde: 580, hasta: 70, radio: 38,
      izq: ['cristal', 'ladrillo', 'balcones'], der: ['cristal', 'piedra', 'comercio'],
      calle: 'avenida', nombre: 'Cl. 87–92 · frentes de oficina y vivienda multifamiliar',
    },
    {
      desde: 70, hasta: -470, radio: 38,
      izq: ['cristal', 'institucional', 'ladrillo'], der: ['balcones', 'cristal', 'comercio'],
      calle: 'avenida', nombre: 'Cl. 92–96 · cruce de Cl. 94 y frente de oficinas',
    },
    {
      desde: -470, hasta: -960, radio: 38,
      izq: ['balcones', 'ladrillo', 'cristal'], der: ['cristal', 'ladrillo', 'comercio'],
      calle: 'avenida', nombre: 'Cl. 96–100 · apartamentos y oficinas de mediana altura',
    },
    {
      desde: -960, hasta: -1260, radio: 38,
      izq: ['institucional', 'cristal', 'comercio'], der: ['ladrillo', 'balcones', 'comercio'],
      calle: 'avenida', nombre: 'Cl. 100–103 · cruce ancho y transición de manzanas',
    },
    {
      desde: -1260, hasta: -1700, radio: 38,
      izq: ['institucional', 'cristal'], der: ['comercio', 'ladrillo'],
      calle: 'jardin', nombre: 'Cl. 103–107 · explanada abierta observada en A047–A060',
    },
    {
      desde: -1700, hasta: -2150, radio: 38,
      izq: ['balcones', 'ladrillo', 'cristal'], der: ['ladrillo', 'balcones', 'piedra'],
      calle: 'residencial', nombre: 'Cl. 107–112 · vivienda y bloques de apartamentos',
    },
    {
      desde: -2150, hasta: -2520, radio: 38,
      izq: ['ladrillo', 'balcones'], der: ['balcones', 'ladrillo', 'comercio'],
      calle: 'residencial', nombre: 'Cl. 112–115 · conjuntos residenciales de ladrillo',
    },
    {
      desde: -2520, hasta: -2893, radio: 38,
      izq: ['balcones', 'ladrillo', 'comercio'], der: ['ladrillo', 'balcones', 'piedra'],
      calle: 'residencial', nombre: 'Cl. 115–119 · vivienda en ladrillo y cruce de Cl. 116',
    },
  ],
  conservar:[290958839,1021602355,152246391,1146844601],
  hitos: [
    {id:1388254033,nombre:'11 con 81 · estructura diagonal de concreto y vidrio',tipo:'cristal',color:0x54616c,acento:0xc3baa7,modulo:1.66,detalle:'portico'},
    {id:115338984,nombre:'11 con 77A · paño de vidrio y pilastras claras',tipo:'cristal',color:0x667881,acento:0xdedcd7,modulo:1.62,detalle:'aletas'},
    {id:1141023855,nombre:'11 con 70A · arquería de dos plantas',tipo:'casa',color:0x955e44,acento:0xeee8d9,modulo:3.3,detalle:'cornisa'},
    {id:1659801747,nombre:'11 con 70A · local gris de esquina',tipo:'comercio',color:0x716e6d,acento:0x282526,modulo:3.94,detalle:'vitrina'},
    {id:1332542490,nombre:'11 con 71 · bandas continuas de ladrillo',tipo:'bandas',color:0x995c46,acento:0xb1735b,modulo:1.45,detalle:'franjas'},
    {id:1769028831,nombre:'11 con 93 · enchape de piedra clara',tipo:'piedra',color:0xc1af9f,acento:0x645951,modulo:3.2,detalle:'celosia'},
    {id:474640427,nombre:'11 con 116 · local claro de friso verde',tipo:'comercio',color:0xd4d3ca,acento:0x79a843,modulo:3.1,detalle:'vitrina'},
    {id:708248903,nombre:'11 con 116 · vivienda ocre con balcones claros',tipo:'piedra',color:0xb69a6d,acento:0xe7e4d4,modulo:3.1,detalle:'balcones'},
    {
      id: 1569323623, nombre: 'Frente bajo del extremo de Calle 69 · 2 plantas',
      tipo: 'comercio', color: 0xC8C5BA, acento: 0x525C5D, modulo: 3.3, detalle: 'vitrina',
    },
    {
      id: 1484423186, nombre: 'Esquina comercial baja · 2 plantas',
      tipo: 'ladrillo', color: 0xA95E43, acento: 0xD0C4AE, modulo: 3.3, detalle: 'marcos',
    },
    {
      id: 1190828030, nombre: 'Frente alto al cruce de Calle 94 · 10 plantas',
      tipo: 'cristal', color: 0x647982, acento: 0x37464B, modulo: 1.8, detalle: 'marcos',
    },
    {
      id: 1262457440, nombre: '11 con 89 · balcones anchos de antepecho blanco',
      tipo: 'piedra', color: 0xA19F92, acento: 0xEBE8E1, modulo: 3.3, detalle: 'balcones',
    },
    {
      id: 543831962, nombre: 'Edificio de oficinas y vivienda · 8 plantas',
      tipo: 'bandas', color: 0xAFAE9D, acento: 0xBAB8AD, modulo: 1.8, detalle: 'franjas',
    },
    {
      id: 1886200301, nombre: 'Bloque residencial junto al cruce de Calle 100 · 7 plantas',
      tipo: 'balcones', color: 0x9E553F, acento: 0x505859, modulo: 3.3, detalle: 'balcones',
    },
    {
      id: 826166248, nombre: 'Volumen bajo en el borde de la explanada · 3 plantas',
      tipo: 'comercio', color: 0xB8B4A8, acento: 0x666D68, modulo: 3.5, detalle: 'vitrina',
    },
    {
      id: 500632761, nombre: 'Bloque residencial de ladrillo · 5 plantas',
      tipo: 'balcones', color: 0xA45C44, acento: 0x4C5555, modulo: 3.3, detalle: 'balcones',
    },
    {
      id: 1894452223, nombre: 'Bloque de apartamentos al norte · 6 plantas',
      tipo: 'balcones', color: 0xA45A42, acento: 0x4E5556, modulo: 3.3, detalle: 'balcones',
    },
    {
      id: 1340998062, nombre: 'Bloque residencial próximo a Calle 116 · 6 plantas',
      tipo: 'balcones', color: 0xA45A42, acento: 0x4E5556, modulo: 3.3, detalle: 'balcones',
    },
  ],
}
