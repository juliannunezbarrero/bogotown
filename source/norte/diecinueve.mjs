export default {
  vias: [
    'Avenida Carrera 19',
    'Carrera 19',
  ],
  eje: 'z',
  // Carrera 19 gira gradualmente hacia el occidente entre las calles 92 y 127.
  // Mantener el perfil de sus predios catastrales y conservar los frentes que ya
  // se ven bien en las capturas del juego; los hitos solo afinan sus fachadas.
  conservar: [335580146, 1584823231, 1511808731, 698318066, 1301366099, 1617665549, 599569879],
  tramos: [
    {
      desde: -3000, hasta: -2750, radio: 45,
      izq: ['comercio', 'ladrillo'], der: ['comercio', 'ladrillo'],
      calle: 'avenida', nombre: 'Llegada comercial a la Avenida Calle 127',
    },
    {
      desde: -2750, hasta: -2520, radio: 44,
      izq: ['ladrillo', 'comercio'], der: ['comercio', 'institucional'],
      calle: 'avenida', nombre: 'Cuadras comerciales del acceso a la 127',
    },
    {
      desde: -2520, hasta: -2290, radio: 43,
      izq: ['balcones', 'ladrillo', 'comercio'], der: ['comercio', 'ladrillo'],
      calle: 'avenida', nombre: 'Frentes mixtos hacia la Calle 120',
    },
    {
      desde: -2290, hasta: -2180, radio: 53,
      izq: ['comercio', 'institucional'], der: ['comercio', 'ladrillo'],
      calle: 'avenida', nombre: 'Aproximación al cruce de la Avenida Calle 116',
    },
    {
      desde: -2180, hasta: -2100, radio: 58,
      izq: ['comercio', 'institucional'], der: ['comercio', 'balcones'],
      calle: 'avenida', nombre: 'Intersección semaforizada con la Avenida Calle 116',
    },
    {
      desde: -2100, hasta: -1930, radio: 51,
      izq: ['comercio', 'institucional'], der: ['comercio'],
      calle: 'avenida', nombre: 'Franja verde y ciclorruta junto a la 116',
    },
    {
      desde: -1930, hasta: -1720, radio: 48,
      izq: ['balcones', 'ladrillo', 'comercio'], der: ['ladrillo'],
      calle: 'avenida', nombre: 'Corredor verde entre calles 112 y 108',
    },
    {
      desde: -1720, hasta: -1510, radio: 45,
      izq: ['balcones', 'ladrillo'], der: ['comercio', 'ladrillo', 'balcones'],
      calle: 'avenida', nombre: 'Vivienda en ladrillo y locales de barrio',
    },
    {
      desde: -1510, hasta: -1290, radio: 48,
      izq: ['comercio', 'balcones'], der: ['ladrillo', 'comercio'],
      calle: 'comercio', nombre: 'Locales de fachada continua y vivienda superior',
    },
    {
      desde: -1290, hasta: -1080, radio: 49,
      izq: ['institucional', 'comercio'], der: ['balcones', 'ladrillo'],
      calle: 'comercio', nombre: 'Esquinas comerciales y edificios de oficinas',
    },
    {
      desde: -1080, hasta: -850, radio: 50,
      izq: ['comercio', 'ladrillo'], der: ['balcones', 'ladrillo', 'comercio'],
      calle: 'avenida', nombre: 'Fachadas mixtas de la zona media',
    },
    {
      desde: -850, hasta: -650, radio: 49,
      izq: ['balcones', 'ladrillo', 'torre'], der: ['comercio', 'ladrillo'],
      calle: 'avenida', nombre: 'Bloques residenciales con primer piso activo',
    },
    {
      desde: -650, hasta: -500, radio: 48,
      izq: ['balcones', 'ladrillo'], der: ['comercio', 'ladrillo', 'casa'],
      calle: 'avenida', nombre: 'Edificios medianos en ladrillo y esquina de la 100',
    },
    {
      desde: -500, hasta: -365, radio: 53,
      vias: ['Avenida Carrera 19', 'Carrera 19', 'Diagonal 92'],
      izq: ['balcones', 'ladrillo'], der: ['comercio', 'ladrillo'],
      calle: 'avenida', nombre: 'Empalme diagonal de la Calle 92',
    },
    {
      vias:['Carrera 19','Diagonal 92'], xmin:-433, xmax:-225, desde: -365, hasta: -220, radio: 51,
      izq: ['balcones', 'ladrillo', 'torre'], der: ['balcones', 'ladrillo'],
      calle: 'residencial', nombre: 'Vivienda en ladrillo en el inicio de la 19',
    },
    {
      desde: -220, hasta: 115, radio: 50,
      izq: ['ladrillo', 'balcones', 'institucional'], der: ['balcones', 'ladrillo', 'comercio'],
      calle: 'residencial', nombre: 'Tramo de la 93 Bis hacia el comienzo de la avenida',
    },
  ],
  hitos: [
    {id:265130075,nombre:'19 con 100 · torre de esquina en ladrillo y vidrio corrido',tipo:'bandas',color:0x945d43,acento:0x9e684f,modulo:1.75,detalle:'franjas'},
    {id:652071043,nombre:'19 con 114 · oficinas, ventanas en voladizo',tipo:'cristal',color:0x777e7a,acento:0xb6b3a6,modulo:2.21,detalle:'marcos'},
    {id:449156264,nombre:'19 con 114 · pórticos blancos y comercio',tipo:'piedra',color:0xd3d5d0,acento:0x536876,modulo:2.8,detalle:'portico'},
    {
      id: 1137995980, nombre: 'Bloque de ladrillo junto a la 93 Bis',
      tipo: 'balcones', color: 0xA95B3D, acento: 0xD7C5A6,
      modulo: 4.2, detalle: 'marcos',
    },
    {
      id: 1184680686, nombre: 'Torre residencial del inicio de la 19',
      tipo: 'torre', color: 0xB96A45, acento: 0xD9D2C5,
      modulo: 4.6, detalle: 'franjas',
    },
    {
      id: 307543471, nombre: 'Edificio de esquina del empalme de la 92',
      tipo: 'balcones', color: 0x8E4D3B, acento: 0xD2C2A9,
      modulo: 4.0, detalle: 'balcones',
    },
    {
      id: 269013569, nombre: 'Bloque residencial de ladrillo con zócalo comercial',
      tipo: 'ladrillo', color: 0xA95A3C, acento: 0xD8CDB9,
      modulo: 4.2, detalle: 'marcos',
    },
    {
      id: 926308632, nombre: 'Local esquinero de dos niveles',
      tipo: 'comercio', color: 0xD7D1C4, acento: 0x425C69,
      modulo: 5.0, detalle: 'vitrina',
    },
    {
      id: 582465912, nombre: 'Volumen comercial de la franja de oficinas',
      tipo: 'comercio', color: 0xC6C8C4, acento: 0x344D5D,
      modulo: 5.2, detalle: 'franjas',
    },
    {
      id: 339080392, nombre: 'Edificio de ladrillo de seis plantas',
      tipo: 'ladrillo', color: 0xA95C3F, acento: 0xD8C9B1,
      modulo: 4.2, detalle: 'marcos',
    },
    {
      id: 1324475176, nombre: 'Esquina comercial de escala media',
      tipo: 'comercio', color: 0xB96B48, acento: 0xD9D2C5,
      modulo: 4.6, detalle: 'vitrina',
    },
    {
      id: 2024356949, nombre: 'Bloque residencial con balcones corridos',
      tipo: 'balcones', color: 0x934D39, acento: 0xD7C8B3,
      modulo: 4.0, detalle: 'balcones',
    },
    {
      id: 911606111, nombre: 'Edificio bajo de esquina en el borde verde',
      tipo: 'comercio', color: 0xC9B99D, acento: 0x476A4D,
      modulo: 5.0, detalle: 'portico',
    },
    {
      id: 1968875615, nombre: 'Local de esquina frente a la ciclorruta',
      tipo: 'comercio', color: 0xD1C8B7, acento: 0x4D6571,
      modulo: 5.0, detalle: 'vitrina',
    },
    {
      id: 183062367, nombre: 'Frente comercial junto a la Avenida Calle 116',
      tipo: 'comercio', color: 0xD5D4CD, acento: 0x435A62,
      modulo: 5.4, detalle: 'franjas',
    },
    {
      id: 1382636433, nombre: 'Local bajo en la esquina de la 116',
      tipo: 'comercio', color: 0xC8B89B, acento: 0x514B42,
      modulo: 4.8, detalle: 'vitrina',
    },
    {
      id: 1761759571, nombre: 'Comercio esquinero de dos plantas en el norte',
      tipo: 'comercio', color: 0xA95E3F, acento: 0xD5C7AF,
      modulo: 5.0, detalle: 'portico',
    },
    {
      id: 1905867578, nombre: 'Bloque residencial de ladrillo hacia la 122',
      tipo: 'balcones', color: 0x9C5138, acento: 0xD9CDB9,
      modulo: 4.1, detalle: 'balcones',
    },
    {
      id: 49795020, nombre: 'Torre residencial frente a la Avenida Calle 127',
      tipo: 'balcones', color: 0xA75C40, acento: 0xDAD0C1,
      modulo: 4.2, detalle: 'marcos',
    },
    {
      id: 570850025, nombre: 'Local de baja altura en la esquina de la 127',
      tipo: 'comercio', color: 0xD0C5B1, acento: 0x465D67,
      modulo: 5.2, detalle: 'vitrina',
    },
  ],
}
