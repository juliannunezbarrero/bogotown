export const medidas = { ancho: 8.6, fondo: 22.2, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdad8d4, SOMBRA = 0xc6c3be, PARTY = 0xbdb9b1, ZOCALO = 0x9b9892;
  const NEGRO = 0x25272a, VIDRIO = 0x4b545b, TEJA = 0x5b534d, BORDE = 0x3d3a38;
  const PERSIANA = 0xa39b90, RANURA = 0x7c756c;
  const YP = 2.6, YT = 5.9, ZR = 7.5, YR = 6.6, ZF = 11.4;

  // Stepped facade: three bays, each set further back along the oblique lot line
  const bays = [
    { x0: 0.0, x1: 2.7, f: 1.22, top: 6.12 },
    { x0: 2.7, x1: 4.8, f: 2.1, top: 6.12 },
    { x0: 4.8, x1: 8.5, f: 3.62, top: 6.3 }
  ];
  const REC = 0.35;

  for (const b of bays) {
    const g = b.f + REC;
    // ground floor (recessed) and projecting upper floor
    caja(b.x0, b.x1, 0, YP, g, ZF, 'liso', BLANCO);
    caja(b.x0, b.x1, YP, YT, b.f, ZF, 'liso', BLANCO);
    // front parapet with dark coping
    caja(b.x0, b.x1, YT, b.top, b.f, b.f + 0.16, 'liso', BLANCO);
    caja(b.x0, b.x1, b.top, b.top + 0.06, b.f - 0.03, b.f + 0.2, 'liso', BORDE);
    // drip line below the overhang
    caja(b.x0, b.x1, YP, YP + 0.06, b.f - 0.02, b.f + 0.05, 'liso', SOMBRA);
    // two-slope tiled roof
    inclinado(b.x0, b.x1, YT + 0.02, b.f + 0.16, YR, ZR, 'liso', TEJA);
    inclinado(b.x0, b.x1, YR, ZR, YT + 0.02, ZF, 'liso', TEJA);
    // roof ribs
    const n = Math.round((b.x1 - b.x0) / 0.45);
    for (let i = 1; i < n; i++) {
      const x = b.x0 + (b.x1 - b.x0) * i / n;
      inclinado(x - 0.04, x + 0.04, YT + 0.045, b.f + 0.18, YR + 0.025, ZR, 'liso', BORDE);
      inclinado(x - 0.04, x + 0.04, YR + 0.025, ZR, YT + 0.045, ZF, 'liso', BORDE);
    }
  }
  // ridge cap
  caja(0, 8.5, YR - 0.08, YR + 0.05, ZR - 0.12, ZR + 0.12, 'liso', BORDE);

  // gable infill at roof ends and at the bay steps
  const gable = (x, f, col) =>
    cuad([x, YT, f + 0.16], [x, YR, ZR], [x, YT, ZF], [x, YT - 0.3, ZR], 'liso', col);
  gable(0.01, bays[0].f, PARTY);
  gable(2.7, bays[0].f, SOMBRA);
  gable(4.8, bays[1].f, SOMBRA);
  gable(8.49, bays[2].f, PARTY);

  // weathered blank party walls
  pano('izq', bays[0].f + REC + 0.1, ZF, 0, YT, -0.0, 'concreto', PARTY);
  pano('der', bays[2].f + REC + 0.1, ZF, 0, YT, 8.51, 'concreto', PARTY);

  // Upper windows with security grilles
  const vent = (x0, x1, f, nx) => {
    ventana('frente', x0, x1, 3.65, 5.25, f, { vidrio: VIDRIO, marco: NEGRO, grosor: 0.08, saliente: 0.06, nx: 2, ny: 1 });
    for (let i = 1; i < nx; i++) {
      const x = x0 + (x1 - x0) * i / nx;
      caja(x - 0.012, x + 0.012, 3.68, 5.22, f - 0.07, f, 'metal', 0x8b8d8d);
    }
    for (let j = 1; j < 6; j++) {
      const y = 3.65 + 1.6 * j / 6;
      caja(x0 + 0.04, x1 - 0.04, y - 0.012, y + 0.012, f - 0.07, f, 'metal', 0x8b8d8d);
    }
    caja(x0 - 0.05, x1 + 0.05, 3.57, 3.65, f - 0.07, f, 'liso', SOMBRA);
  };
  vent(0.6, 2.05, bays[0].f, 7);
  vent(3.13, 4.38, bays[1].f, 6);
  vent(5.9, 7.25, bays[2].f, 6);

  // small window on the return that faces right
  ventana('der', 1.4, 1.92, 4.4, 5.2, 2.7, { vidrio: VIDRIO, marco: NEGRO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 2 });

  // Roller shutters
  const persiana = (x0, x1, g) => {
    const h = 2.28;
    pano('frente', x0, x1, 0, h, g - 0.02, 'metal', PERSIANA);
    for (let i = 1; i < 19; i++) {
      const y = h * i / 19;
      caja(x0, x1, y - 0.015, y + 0.015, g - 0.045, g, 'metal', RANURA);
    }
    caja(x0 - 0.07, x0, 0, h + 0.07, g - 0.07, g, 'metal', 0x6f6962);
    caja(x1, x1 + 0.07, 0, h + 0.07, g - 0.07, g, 'metal', 0x6f6962);
    caja(x0, x1, h, h + 0.07, g - 0.07, g, 'metal', 0x6f6962);
    caja((x0 + x1) / 2 - 0.08, (x0 + x1) / 2 + 0.08, 0.1, 0.17, g - 0.07, g, 'metal', NEGRO);
  };
  const g0 = bays[0].f + REC, g1 = bays[1].f + REC, g2 = bays[2].f + REC;
  persiana(0.5, 2.5, g0);
  persiana(6.13, 8.35, g2);

  // Central entrance: dark opening behind vertical pale bars
  pano('frente', 2.98, 4.7, 0, 2.35, g1 - 0.015, 'liso', 0x3a332e);
  for (let i = 0; i <= 11; i++) {
    const x = 3.0 + 1.68 * i / 11;
    caja(x - 0.03, x + 0.03, 0, 2.35, g1 - 0.1, g1, 'metal', 0xb5afa5);
  }
  for (const y of [0.05, 1.1, 2.3]) {
    caja(2.97, 4.71, y, y + 0.07, g1 - 0.11, g1, 'metal', 0xa39d93);
  }
  caja(3.83, 3.93, 1.0, 1.25, g1 - 0.13, g1, 'metal', NEGRO);

  // Plinths on plain wall pieces
  caja(0, 0.42, 0, 0.28, g0 - 0.03, g0, 'concreto', ZOCALO);
  caja(4.8, 6.05, 0, 0.28, g2 - 0.03, g2, 'concreto', ZOCALO);

  // Graffiti tags and small utility box next to the right shutter
  aviso('frente', 4.88, 5.4, 0.95, 1.3, g2 - 0.015, 'PMU', { fondo: BLANCO, tinta: 0x85858a });
  aviso('frente', 5.46, 6.03, 0.5, 1.45, g2 - 0.015, 'RSK', { fondo: BLANCO, tinta: 0x7a3b3b });
  caja(5.0, 5.28, 1.6, 1.95, g2 - 0.06, g2, 'metal', 0xb9b7b2);

  // House number
  aviso('frente', 4.45, 4.75, 2.72, 2.86, bays[1].f - 0.015, '26-40', { fondo: BLANCO, tinta: 0x333333 });

  // Connector between the two patios
  caja(3.42, 4.88, 0, 5.3, ZF, 14.2, 'liso', SOMBRA);
  techo(3.42, 4.88, ZF, 14.2, 5.32, 'liso', TEJA);
  ventana('izq', 12.2, 13.4, 3.5, 4.7, 3.42, { vidrio: VIDRIO, marco: NEGRO, nx: 2 });
  ventana('der', 12.2, 13.4, 3.5, 4.7, 4.88, { vidrio: VIDRIO, marco: NEGRO, nx: 2 });

  // Patio windows on the rear of the front block
  for (const [a, b] of [[0.8, 2.4], [5.7, 7.5]]) {
    ventana('fondo', a, b, 0.9, 2.2, ZF, { vidrio: VIDRIO, marco: NEGRO, nx: 2 });
    ventana('fondo', a, b, 3.6, 5.0, ZF, { vidrio: VIDRIO, marco: NEGRO, nx: 2 });
    ventana('frente', a, b, 0.9, 2.2, 14.2, { vidrio: VIDRIO, marco: NEGRO, nx: 2 });
    ventana('frente', a, b, 3.6, 4.9, 14.2, { vidrio: VIDRIO, marco: NEGRO, nx: 2 });
  }

  // Rear block
  caja(0.02, 8.48, 0, 5.5, 14.2, 19.08, 'liso', PARTY);
  inclinado(0.02, 8.48, 5.52, 14.2, 6.1, 16.6, 'liso', TEJA);
  inclinado(0.02, 8.48, 6.1, 16.6, 5.52, 19.08, 'liso', TEJA);
  for (const x of [0.03, 8.47]) {
    cuad([x, 5.5, 14.2], [x, 6.1, 16.6], [x, 5.5, 19.08], [x, 5.2, 16.6], 'liso', PARTY);
  }
  ventana('fondo', 1.2, 3.0, 3.5, 4.8, 19.08, { vidrio: VIDRIO, marco: NEGRO, nx: 2 });
  ventana('fondo', 1.2, 3.0, 0.9, 2.2, 19.08, { vidrio: VIDRIO, marco: NEGRO, nx: 2 });

  // Single-storey rear annex
  caja(4.52, 8.46, 0, 2.9, 19.08, 22.05, 'concreto', PARTY);
  techo(4.52, 8.46, 19.08, 22.05, 2.92, 'liso', 0x77726b);
  ventana('izq', 19.9, 21.2, 0.95, 2.2, 4.52, { vidrio: VIDRIO, marco: NEGRO, nx: 2 });
  ventana('fondo', 5.4, 7.5, 3.6, 4.8, 19.08, { vidrio: VIDRIO, marco: NEGRO, nx: 3 });
}
