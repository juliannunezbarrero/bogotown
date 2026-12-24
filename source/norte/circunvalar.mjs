// Perfil visual de la Avenida Circunvalar dentro del mapa inicial.
// El eje OSM cambia de nombre siguiendo la ladera; el tramo exterior sur
// queda fuera de esta ficha y se incorpora desde la extensión del mapa.
export default {
  vias: [
    'Avenida Carrera 6',
    'Avenida Carrera 5',
    'Avenida Carrera 1',
    'Diagonal 72',
    'Carrera 2 Este',
  ],
  eje: 'z',
  tramos: [
    {
      desde: 110, hasta: 520, radio: 42,
      xmin: 1180, xmax: 1400,
      izq: ['ladrillo', 'balcones', 'piedra'], der: ['casa', 'institucional'],
      calle: 'avenida', nombre: 'Circunvalar · Calle 92–88',
    },
    {
      desde: 520, hasta: 930, radio: 45,
      xmin: 1190, xmax: 1410,
      izq: ['ladrillo', 'balcones', 'piedra'], der: ['casa', 'institucional'],
      calle: 'avenida', nombre: 'Circunvalar · Calle 88–84',
    },
    {
      desde: 930, hasta: 1500, radio: 48,
      xmin: 1190, xmax: 1510,
      izq: ['ladrillo', 'balcones', 'piedra'], der: ['casa', 'institucional'],
      calle: 'avenida', nombre: 'Circunvalar · Calle 84–78',
    },
    {
      desde: 1500, hasta: 2218, radio: 50,
      xmin: 1280, xmax: 1530,
      izq: ['ladrillo', 'balcones', 'piedra', 'cristal'], der: ['casa', 'institucional'],
      calle: 'avenida', nombre: 'Circunvalar · Calle 78–72',
    },
    {
      eje: 'x', desde: 1350, hasta: 1775, radio: 55,
      vias: ['Diagonal 72'],
      xmin: 1320, xmax: 1800,
      izq: ['ladrillo', 'balcones'], der: ['casa', 'institucional'],
      calle: 'avenida', nombre: 'Circunvalar · Diagonal 72',
    },
    {
      desde: 2414, hasta: 2785, radio: 45,
      xmin: 1510, xmax: 1800,
      izq: ['ladrillo', 'balcones'], der: ['casa', 'institucional'],
      calle: 'avenida', nombre: 'Circunvalar · Calle 70–68',
    },
  ],
  hitos: [
    {
      id: 462712695, nombre: 'Torre de ladrillo en Circunvalar 84',
      tipo: 'ladrillo', color: 0x98563f, acento: 0xd4c6ad, modulo: 3.4,
      detalle: 'marcos',
    },
    {
      id: 407785327, nombre: 'Bloque residencial de ladrillo en Circunvalar 78',
      tipo: 'balcones', color: 0x9c5941, acento: 0xd8cfbf, modulo: 3.5,
      detalle: 'balcones',
    },
    {
      id: 2011895194, nombre: 'Edificio de piedra y balcones en Circunvalar 78',
      tipo: 'piedra', color: 0xb8a98d, acento: 0x966a4c, modulo: 3.2,
      detalle: 'balcones',
    },
    {
      id: 17002796, nombre: 'Torre residencial de ladrillo en Circunvalar 78',
      tipo: 'ladrillo', color: 0x9b5944, acento: 0xcbb99e, modulo: 3.3,
      detalle: 'marcos',
    },
    {
      id: 1335109620, nombre: 'Bloque residencial de ladrillo junto a Diagonal 76',
      tipo: 'ladrillo', color: 0xa65f45, acento: 0xd8c6ae, modulo: 3.3,
      detalle: 'marcos',
    },
    {
      id: 1627779077, nombre: 'Edificio residencial de fachada clara junto a Diagonal 76',
      tipo: 'cristal', color: 0x89979a, acento: 0xd4d0c6, modulo: 3.3,
      detalle: 'franjas',
    },
  ],
}
