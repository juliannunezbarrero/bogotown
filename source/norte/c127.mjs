// Avenida Calle 127: desde el cruce occidental con la Av. Ciudad de Cali
// hasta el sector de Usaquén al oriente. Eje y frentes derivados de atlas.bin
// y atlasNorte.bin (metros); el norte está hacia z negativo en esta proyección.
// Perfiles contrastados visualmente con fotos de calle 2025–26 y mosaicos D0–D2.
export default {
  vias: ['Avenida Calle 127'],
  eje: 'x',
  // Con x creciente hacia el oriente, izq es sur y der norte en la vista urbana.
  // Los tramos sin prefijo cubren los extremos rotulados, sin prolongar calles sobre los cortes.
  tramos: [
    {
      vias: ['Avenida Calle 127', 'Calle 127'], desde: -7908, hasta: -6900, radio: 48,
      izq: ['casa', 'ladrillo', 'comercio'], der: ['ladrillo', 'casa', 'balcones'],
      calle: 'avenida', nombre: 'Av. Cali–El Japón · borde de puente, vivienda baja y comercio local',
    },
    {
      desde: -6900, hasta: -6100, radio: 48,
      izq: ['casa', 'ladrillo', 'comercio'], der: ['ladrillo', 'balcones', 'casa'],
      calle: 'residencial', nombre: 'El Japón–Corinto · casas autoconstruidas de 2–4 pisos y andén en ladrillo',
    },
    {
      desde: -6100, hasta: -5350, radio: 50,
      izq: ['ladrillo', 'casa', 'comercio'], der: ['balcones', 'ladrillo', 'casa'],
      calle: 'residencial', nombre: 'Occidente de Suba · vivienda continua de baja altura y locales de esquina',
    },
    {
      desde: -4400, hasta: -3750, radio: 52,
      izq: ['ladrillo', 'cristal', 'comercio'], der: ['institucional', 'ladrillo', 'comercio'],
      calle: 'viaducto', nombre: 'Cruce de Boyacá · ramales elevados, barreras de concreto y edificios bajos',
    },
    {
      desde: -3750, hasta: -3150, radio: 52,
      izq: ['balcones', 'ladrillo', 'comercio'], der: ['comercio', 'ladrillo', 'cristal'],
      calle: 'jardin', nombre: 'Boulevard de Niza · parque lineal, arbolado maduro, juegos y vivienda en ladrillo',
    },
    {
      desde: -3150, hasta: -2150, radio: 52,
      izq: ['balcones', 'ladrillo', 'comercio'], der: ['cristal', 'comercio', 'ladrillo'],
      calle: 'avenida', nombre: 'Niza–Tababuyes · antejardines, separador arbolado y comercio de escala barrial',
    },
    {
      desde: -2150, hasta: -1200, radio: 52,
      izq: ['ladrillo', 'balcones', 'institucional'], der: ['cristal', 'comercio', 'balcones'],
      calle: 'avenida', nombre: 'Niza oriental · apartamentos medianos, oficinas y accesos con antejardín',
    },
    {
      desde: -1200, hasta: -500, radio: 50,
      izq: ['balcones', 'cristal', 'comercio'], der: ['institucional', 'cristal', 'ladrillo'],
      calle: 'avenida', nombre: 'Carrera 19–Autopista Norte · calzadas separadas, andenes y oficinas de 5–8 pisos',
    },
    {
      desde: -500, hasta: 160, radio: 48,
      izq: ['ladrillo', 'balcones', 'cristal'], der: ['cristal', 'balcones', 'comercio'],
      calle: 'avenida', nombre: 'Transición oriental · edificios de vivienda y servicios frente al eje arterial',
    },
    {
      desde: 160, hasta: 650, radio: 48,
      vias: ['Avenida Calle 127', 'Calle 127'],
      izq: ['balcones', 'institucional', 'ladrillo'], der: ['ladrillo', 'cristal', 'comercio'],
      calle: 'viaducto', nombre: 'Cruce oriental de quebrada · puente vial, taludes verdes y vistas a los cerros',
    },
    {
      desde: 650, hasta: 1130, radio: 48,
      izq: ['institucional', 'balcones', 'comercio'], der: ['balcones', 'ladrillo', 'cristal'],
      calle: 'residencial', nombre: 'Usaquén · calzada local, edificios con antejardín y arbolado de ladera',
    },
  ],
  hitos: [
    {id: 1155321583, nombre: '127 con 52A · balcones pareados de ladrillo arena', tipo: 'ladrillo', color: 0xb19072, acento: 0xe0d9ce, modulo: 3.15, detalle: 'balcones'},
    {
      id: 803088045, nombre: 'Torre residencial de 15 pisos junto al corredor verde de Niza',
      tipo: 'balcones', color: 0xA75F48, acento: 0x555C5B, modulo: 3.3, detalle: 'balcones',
    },
    {
      id: 586654936, nombre: 'Bloque institucional de 14 pisos en el frente oriental de Niza',
      tipo: 'institucional', color: 0xD0D0C8, acento: 0x62777D, modulo: 1.8, detalle: 'franjas',
    },
    {
      id: 1772648406, nombre: 'Edificio residencial de 8 pisos con fachada de ladrillo',
      tipo: 'balcones', color: 0xA75D44, acento: 0x555C59, modulo: 3.3, detalle: 'balcones',
    },
    {
      id: 1250285723, nombre: 'Volumen institucional de 8 pisos con frente claro y bandas horizontales',
      tipo: 'institucional', color: 0xD1D1C8, acento: 0x62747A, modulo: 1.8, detalle: 'franjas',
    },
    {
      id: 1348750895, nombre: 'Bloque residencial de 8 pisos al borde del parque lineal',
      tipo: 'balcones', color: 0xA75F48, acento: 0x555C5B, modulo: 3.3, detalle: 'balcones',
    },
    {
      id: 1485843507, nombre: 'Torre residencial de 14 pisos en el sector de Usaquén',
      tipo: 'balcones', color: 0xA85E46, acento: 0x59605E, modulo: 3.3, detalle: 'balcones',
    },
    {
      id: 96622779, nombre: 'Edificio de 12 pisos en el frente arbolado de Calle 127',
      tipo: 'institucional', color: 0xD2D2CB, acento: 0x63777C, modulo: 1.8, detalle: 'marcos',
    },
    {
      id: 600583741, nombre: 'Bloque de apartamentos de 12 pisos al sur del tramo oriental',
      tipo: 'balcones', color: 0xA75D43, acento: 0x525A58, modulo: 3.3, detalle: 'balcones',
    },
    {
      id: 477963363, nombre: 'Edificio de vivienda de 12 pisos junto a la calzada de servicio',
      tipo: 'balcones', color: 0xA85F47, acento: 0x555D5B, modulo: 3.3, detalle: 'balcones',
    },
    {
      id: 2054919476, nombre: 'Bloque residencial de 12 pisos en el corredor oriental',
      tipo: 'balcones', color: 0xA85F47, acento: 0x555D5B, modulo: 3.3, detalle: 'balcones',
    },
    {
      id: 1339471855, nombre: 'Edificio de apartamentos de 12 pisos próximo a Usaquén',
      tipo: 'balcones', color: 0xA85F47, acento: 0x555D5B, modulo: 3.3, detalle: 'balcones',
    },
  ],
}
