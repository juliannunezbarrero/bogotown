// Avenida Calle 94, desde Autopista Norte hasta Carrera 7. El eje x aumenta
// hacia el oriente; el compilador recorta las tres esquinas solicitadas.
export default {
  vias: ['Avenida Calle 94'],
  eje: 'x',
  tramos: [
    {
      desde: -726, hasta: -520, radio: 40,
      izq: ['ladrillo', 'balcones', 'comercio'], der: ['balcones', 'ladrillo', 'comercio'],
      calle: 'avenida', nombre: 'Autopista–Cra. 17 · vivienda en ladrillo, locales y alameda central',
    },
    {
      desde: -520, hasta: -300, radio: 40,
      izq: ['cristal', 'comercio', 'ladrillo'], der: ['ladrillo', 'cristal', 'balcones'],
      calle: 'avenida', nombre: 'Cra. 17–Cra. 16 · transición de oficinas a vivienda multifamiliar',
    },
    {
      desde: -300, hasta: -100, radio: 40,
      izq: ['balcones', 'ladrillo', 'comercio'], der: ['cristal', 'ladrillo', 'balcones'],
      calle: 'avenida', nombre: 'Cra. 16–Cra. 15 · bloques residenciales y frentes comerciales',
    },
    {
      desde: -100, hasta: 200, radio: 42,
      izq: ['cristal', 'comercio', 'institucional'], der: ['ladrillo', 'balcones', 'comercio'],
      calle: 'avenida', nombre: 'Cra. 15–Cra. 14 · transición junto al cruce y espacio verde central',
    },
    {
      desde: 200, hasta: 420, radio: 40,
      izq: ['balcones', 'ladrillo', 'comercio'], der: ['ladrillo', 'cristal', 'balcones'],
      calle: 'avenida', nombre: 'Cra. 14–Cra. 13 · vivienda multifamiliar de ladrillo y locales',
    },
    {
      desde: 420, hasta: 650, radio: 42,
      izq: ['cristal', 'bandas', 'comercio'], der: ['ladrillo', 'balcones', 'comercio'],
      calle: 'avenida', nombre: 'Cra. 13–Cra. 11 · oficinas acristaladas junto a apartamentos',
    },
    {
      desde: 650, hasta: 860, radio: 42,
      izq: ['cristal', 'comercio', 'institucional'], der: ['cristal', 'balcones', 'ladrillo'],
      calle: 'avenida', nombre: 'Cra. 11–Cra. 10 · fachadas de oficina y vivienda en altura',
    },
    {
      desde: 860, hasta: 1060, radio: 42,
      izq: ['balcones', 'ladrillo', 'comercio'], der: ['ladrillo', 'balcones', 'cristal'],
      calle: 'avenida', nombre: 'Cra. 10–Cra. 9 · apartamentos medianos, árboles y comercio de esquina',
    },
    {
      desde: 1060, hasta: 1219, radio: 40,
      izq: ['institucional', 'balcones', 'ladrillo'], der: ['institucional', 'ladrillo', 'balcones'],
      calle: 'jardin', nombre: 'Cra. 9–Cra. 7 · separador arborizado y edificios residenciales',
    },
  ],
  hitos: [
    {id: 1850989635, nombre: '94 con 11A · antepechos grises y ventanal de esquina', tipo: 'ladrillo', color: 0xa06048, acento: 0x999b9c, modulo: 3.25, detalle: 'franjas'},
    {id: 919300292, nombre: '232 Cl. 94 · bloque residencial de ladrillo y comercio en primer piso', tipo: 'balcones', color: 0x99533f, acento: 0x5b5650, modulo: 3.3, detalle: 'balcones'},
    {id: 1264186278, nombre: 'Cl. 94 · torre residencial de ladrillo, 11 plantas', tipo: 'ladrillo', color: 0xa65e45, acento: 0x393b3a, modulo: 3.3, detalle: 'marcos'},
    {id: 2061812665, nombre: 'Cl. 94 · bloque de apartamentos, 7 plantas', tipo: 'balcones', color: 0x9e5843, acento: 0x51504b, modulo: 3.3, detalle: 'balcones'},
    {id: 1319150723, nombre: 'Cl. 94 · edificio residencial de ladrillo, 6 plantas', tipo: 'ladrillo', color: 0x98513d, acento: 0x4e4c49, modulo: 3.3, detalle: 'marcos'},
    {id: 759592110, nombre: 'Cl. 94 · vitrina roja y celosía de la 11A', tipo: 'comercio', color: 0xe1e0dc, acento: 0x454744, modulo: 3.1, detalle: 'vitrina'},
    {id: 1596896295, nombre: 'Cl. 94 · frente comercial bajo junto a edificios residenciales', tipo: 'comercio', color: 0xb8b3a6, acento: 0x555954, modulo: 3.1, detalle: 'vitrina'},
    {id: 1109981214, nombre: 'Cl. 94 · bloque residencial alto de ladrillo, 11 plantas', tipo: 'balcones', color: 0xa35a43, acento: 0x4a4d4d, modulo: 3.3, detalle: 'balcones'},
    {id: 853163890, nombre: 'Cl. 94 · edificio residencial de ocho plantas junto a zona verde', tipo: 'balcones', color: 0xa55d46, acento: 0x53534f, modulo: 3.3, detalle: 'balcones'},
  ],
}
