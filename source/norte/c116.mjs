// Avenida Calle 116 · desde el tramo occidental de Suba, pasando
// Autopista Norte, hasta el tramo oriental de Usaquén.
// La cobertura se ciñe al eje real de atlas.bin (x creciente hacia el oriente).
// Sur queda a la izquierda y norte a la derecha, según el convenio del compilador.
// Los radios excluyen las esquinas de las carreras 7, 9, 11, 15, 19 y Autonorte.
//
// Referencias visuales del simulador: work/antes-E0.jpg a antes-E4.jpg,
// poses E019A–E051B. fotos de calle visual en el oeste (oct 2025): calzada
// dividida con separador verde bajo, árboles jóvenes, vitrina oscura de autos
// y casas/locales de una o dos plantas. E020–E023: bloques de ladrillo y arbolado junto a la
// autopista; E024–E036: transición a comercio de primer piso, oficinas y
// conjuntos residenciales; E037–E046: apartamentos de ladrillo y balcones
// blancos; E047–E049: puente peatonal, arbolado y oficinas vidriadas;
// E050–E051: bloque de oficinas/comercio en ladrillo y vidrio.
// fotos de calle visible en Ac 116 al occidente: calzada ancha agrietada,
// franja verde arbolada y edificios residenciales de ladrillo de 5–7 pisos.
//
// Hitos catastrales: IDs y rasgos asociados a las fachadas visibles en los
// mosaicos. Para viviendas se usa módulo de 3.3 m; para oficina vidriada, 1.8 m.
// El separador, puente peatonal, árboles y frentes fuera de las huellas son
// aproximados por los perfiles del tramo; las esquinas las recorta el motor.
export default {
  vias: ['Avenida Calle 116', 'Calle 116'],
  eje: 'x',
  tramos: [
    {
      vias: ['Calle 116'], desde: 1294, hasta: 1672, radio: 38,
      izq: ['ladrillo','casa'], der: ['ladrillo','balcones'],
      calle: 'residencial', nombre: 'Tramo oriental de la 116 · Usaquén',
    },
    {
      desde: -4202, hasta: -3000, radio: 46,
      izq: ['comercio', 'casa', 'ladrillo'],
      der: ['casa', 'comercio', 'ladrillo'],
      calle: 'avenida',
      nombre: 'Extremo occidental · locales bajos, talleres y vivienda de 1–2 plantas',
    },
    {
      desde: -3000, hasta: -2600, radio: 46,
      izq: ['cristal', 'institucional', 'comercio'],
      der: ['balcones', 'comercio', 'cristal'],
      calle: 'avenida',
      nombre: 'Paseo arbolado · plaza peatonal abierta y volúmenes modernos en los bordes',
    },
    {
      desde: -2600, hasta: -2150, radio: 46,
      izq: ['balcones', 'ladrillo', 'cristal'],
      der: ['ladrillo', 'balcones', 'piedra'],
      calle: 'avenida',
      nombre: 'Borde del parque · apartamentos de ladrillo y bloques claros de 5–6 plantas',
    },
    {
      desde: -2150, hasta: -1415, radio: 46,
      izq: ['ladrillo', 'balcones', 'comercio'],
      der: ['balcones', 'ladrillo', 'cristal'],
      calle: 'avenida',
      nombre: 'Autonorte al oriente · bloques residenciales de ladrillo, árboles y locales',
    },
    {
      desde: -1280, hasta: -863, radio: 44,
      izq: ['balcones', 'ladrillo', 'comercio'],
      der: ['balcones', 'ladrillo', 'cristal'],
      calle: 'avenida',
      nombre: 'Autonorte–19 · apartamentos de ladrillo, comercio bajo y franja arbolada',
    },
    {
      desde: -769, hasta: -77, radio: 44,
      izq: ['comercio', 'ladrillo', 'balcones'],
      der: ['cristal', 'comercio', 'ladrillo'],
      calle: 'avenida',
      nombre: '19–15 · transición de locales, oficinas y vivienda multifamiliar',
    },
    {
      desde: 12, hasta: 597, radio: 44,
      izq: ['balcones', 'ladrillo', 'piedra'],
      der: ['ladrillo', 'balcones', 'comercio'],
      calle: 'avenida',
      nombre: '15–11 · conjuntos de 5–7 pisos, ladrillo rojizo y antepechos claros',
    },
    {
      desde: 684, hasta: 880, radio: 44,
      izq: ['cristal', 'balcones', 'ladrillo'],
      der: ['cristal', 'comercio', 'institucional'],
      calle: 'avenida',
      nombre: '11–9 · puente peatonal, oficinas vidriadas y árboles de andén',
    },
    {
      desde: 977, hasta: 1039, radio: 44,
      izq: ['ladrillo', 'cristal', 'comercio'],
      der: ['cristal', 'ladrillo', 'balcones'],
      calle: 'avenida',
      nombre: '9–7 · puente peatonal, bloque de oficinas en ladrillo y comercio bajo',
    },
  ],
  conservar: [],
  hitos: [
    {id: 1479618813, nombre: '116 · vivienda de ladrillo y garaje', tipo: 'ladrillo', color: 0xad6f59, acento: 0x835243, modulo: 3.3, detalle: 'franjas'},
    {id: 1698208490, nombre: '116 · frente marfil con machón salmón', tipo: 'piedra', color: 0xe0c9ac, acento: 0xdabf99, modulo: 3.34, detalle: 'marcos'},
    {
      id: 320530971, nombre: 'Extremo occidental · vitrina de concesionario de dos plantas',
      tipo: 'comercio', color: 0x34383a, acento: 0xc8c6bd,
      modulo: 3.3, detalle: 'vitrina',
    },
    {
      id: 1864922755, nombre: 'Extremo occidental · casa/local de dos plantas y cubierta inclinada',
      tipo: 'casa', color: 0x9b6a4e, acento: 0xddd0b8,
      modulo: 3.3, detalle: 'cornisa',
    },
    {
      id: 572603276, nombre: 'Borde del parque · bloque de ladrillo de seis plantas',
      tipo: 'balcones', color: 0xa65d45, acento: 0xe5e1d8,
      modulo: 3.3, detalle: 'balcones',
    },
    {
      id: 474325433, nombre: 'Borde del parque · bloque claro de seis plantas y balcones',
      tipo: 'balcones', color: 0xd1d3ce, acento: 0x8f9ba0,
      modulo: 3.3, detalle: 'balcones',
    },
    {
      id: 711364118, nombre: 'Ac 116 occidental · torre mixta de ladrillo y paños vidriados, ocho plantas',
      tipo: 'cristal', color: 0x6a7c81, acento: 0x363e42,
      modulo: 1.8, detalle: 'aletas',
    },
    {
      id: 1228433544, nombre: 'Frente comercial bajo · bloque de tres plantas',
      tipo: 'comercio', color: 0xd0cbc0, acento: 0x686d68,
      modulo: 3.3, detalle: 'vitrina',
    },
    {
      id: 33108106, nombre: 'Sector residencial de la 116 · bloque de seis plantas con balcones',
      tipo: 'balcones', color: 0xa35b43, acento: 0xe1ddd4,
      modulo: 3.3, detalle: 'balcones',
    },
    {
      id: 1669336885, nombre: 'Avenida 116 junto al puente · bloque residencial de seis plantas',
      tipo: 'balcones', color: 0xa95e45, acento: 0xe2ded4,
      modulo: 3.3, detalle: 'balcones',
    },
  ],
}
