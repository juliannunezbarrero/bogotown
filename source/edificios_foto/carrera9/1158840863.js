export const medidas = { ancho: 12.0, fondo: 20.6, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd2c39a, CREMA2 = 0xc2b48e, CLARO = 0xe0d8c0, LADO = 0xb9ab8a;
  const TEJA = 0x9a5a41, TEJA2 = 0x834a36, ALERO = 0x5d5148, ZOC = 0x7c766a;
  const VID = 0x46525a, MARCO = 0xd9d6cb, REJA = 0xc9c6bb, OSC = 0x3b3632, MADERA = 0x5f4330;

  // ---------- Volumes ----------
  caja(5.05, 12, 0, 6.12, 0.1, 14.5, 'liso', CREMA);
  caja(0.1, 5.05, 0, 6.12, 1.3, 14.5, 'liso', CREMA);
  caja(6.5, 12, 0, 3.2, 14.5, 18.5, 'liso', LADO);
  caja(8, 12, 0, 3.2, 18.5, 20.5, 'liso', LADO);

  // ---------- Low-pitched tiled roof ----------
  const zR = 7.3, yR = 7.3, zE = -0.4, yE = 6.25;
  const m = (yR - yE) / (zR - zE);
  const yAt = z => yE + m * (z - zE);
  const mb = (yR - yE) / (14.5 - zR);
  const zL = 0.8;
  inclinado(5, 12, yE, zE, yR, zR, 'liso', TEJA);
  inclinado(0, 5, yAt(zL), zL, yR, zR, 'liso', TEJA);
  inclinado(0, 12, yR, zR, yE, 14.5, 'liso', TEJA);

  // tile courses
  for (let i = 0; i < 30; i++) {
    const a = 0.1 + i * 0.4, b = a + 0.16;
    const z0 = a < 5 ? zL : zE, e = 0.025;
    cuad([a, yAt(z0) + e, z0], [b, yAt(z0) + e, z0], [b, yR + e, zR], [a, yR + e, zR], 'liso', TEJA2);
    cuad([a, yR + e, zR], [b, yR + e, zR], [b, yE + e, 14.5], [a, yE + e, 14.5], 'liso', TEJA2);
  }
  caja(0, 12, yR - 0.08, yR + 0.09, zR - 0.13, zR + 0.13, 'liso', TEJA2);

  // gable ends
  for (const [x, zf] of [[0.1, 1.3], [12, 0.1]]) {
    cuad([x, 6.1, zf], [x, yAt(zf), zf], [x, yR, zR], [x, 6.1, 14.5], 'liso', CREMA2);
    cuad([x, 6.1, 14.5], [x, yR, zR], [x, yR - mb * 3.6, zR + 3.6], [x, yE, 14.5], 'liso', CREMA2);
  }
  // step between both roof edges
  cuad([5, 6.02, zE], [5, yE, zE], [5, yAt(1.3), 1.3], [5, 6.02, 1.3], 'liso', ALERO);

  // eaves, fascias and gutter
  caja(5, 12, 6.0, 6.12, -0.4, 0.1, 'liso', CLARO);
  caja(5, 12, 6.08, 6.27, -0.46, -0.36, 'liso', ALERO);
  caja(0, 5.05, 6.0, 6.12, 0.8, 1.3, 'liso', CLARO);
  caja(0, 5.05, 6.08, yAt(zL) + 0.02, 0.74, 0.84, 'liso', ALERO);
  caja(0.1, 12, 6.05, 6.27, 14.4, 14.55, 'liso', ALERO);

  // water tank and chimney
  caja(8.2, 9.4, 6.95, 7.5, 6.6, 7.8, 'liso', CREMA2);
  caja(8.35, 9.25, 7.5, 8.12, 6.75, 7.65, 'liso', 0x25272a);
  caja(8.6, 9.0, 8.12, 8.2, 7.0, 7.4, 'liso', 0x25272a);
  caja(2.6, 3.2, 6.6, 7.75, 8.2, 8.8, 'ladrillo', 0x935640);
  caja(2.5, 3.3, 7.75, 7.85, 8.1, 8.9, 'concreto', 0x8f8a80);

  // ---------- Main facade: bands and plinth ----------
  caja(5.05, 12, 2.95, 3.17, 0.0, 0.1, 'liso', CLARO);
  caja(0.1, 5.05, 2.95, 3.17, 1.2, 1.3, 'liso', CLARO);
  caja(5.05, 12, 0, 0.4, 0.04, 0.1, 'concreto', ZOC);
  caja(0.1, 5.05, 0, 0.4, 1.24, 1.3, 'concreto', ZOC);
  caja(11.85, 12, 0.4, 6.0, 0.02, 0.1, 'liso', CREMA2);

  // ---------- Upper windows: projecting surrounds and grilles ----------
  const saliente = (a, b, y0, y1, n) => {
    const zf = -0.3;
    caja(a - 0.14, b + 0.14, y0 - 0.16, y0, zf, 0.1, 'liso', CLARO);
    caja(a - 0.14, b + 0.14, y1, y1 + 0.13, zf, 0.1, 'liso', CLARO);
    caja(a - 0.14, a, y0, y1, zf, 0.1, 'liso', CLARO);
    caja(b, b + 0.14, y0, y1, zf, 0.1, 'liso', CLARO);
    ventana('frente', a, b, y0, y1, 0.1, { vidrio: VID, marco: MARCO, grosor: 0.07, nx: n, ny: 1 });
    // slim security grille
    const k = Math.round((b - a) / 0.2);
    for (let i = 1; i < k; i++) {
      const x = a + (b - a) * i / k;
      caja(x - 0.011, x + 0.011, y0, y1, -0.2, -0.178, 'metal', REJA);
    }
    for (const t of [0.33, 0.67]) {
      const y = y0 + (y1 - y0) * t;
      caja(a, b, y - 0.014, y + 0.014, -0.205, -0.175, 'metal', REJA);
    }
  };
  saliente(5.6, 7.6, 4.0, 5.55, 3);
  saliente(8.95, 11.45, 4.0, 5.55, 4);

  // recessed-looking spandrels under the upper windows
  pano('frente', 5.6, 7.6, 3.2, 3.82, 0.09, 'liso', CREMA2);
  pano('frente', 8.95, 11.45, 3.2, 3.82, 0.09, 'liso', CREMA2);

  // ---------- Ground floor, right body ----------
  ventana('frente', 8.95, 11.45, 0.95, 2.5, 0.1, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
  caja(8.85, 11.55, 0.83, 0.95, -0.05, 0.1, 'liso', CLARO);
  for (let i = 1; i < 13; i++) {
    const x = 8.95 + 2.5 * i / 13;
    caja(x - 0.011, x + 0.011, 0.95, 2.5, 0.0, 0.022, 'metal', REJA);
  }
  caja(8.95, 11.45, 1.7, 1.73, 0.0, 0.1, 'metal', REJA);
  // entrance
  caja(5.75, 7.75, 0, 0.15, -0.6, 0.1, 'concreto', 0x99938a);
  caja(5.95, 7.0, 0.15, 2.4, 0.03, 0.1, 'liso', MADERA);
  rejilla(6.05, 6.9, 0.25, 2.3, 2, 3, (a, b, c, d) => {
    pano('frente', a, b, c, d, 0.02, 'liso', 0x4b3425);
  }, { margenX: 0.05, margenY: 0.06 });
  caja(6.86, 6.92, 1.15, 1.3, -0.03, 0.03, 'metal', 0xb9b09a);
  ventana('frente', 7.08, 7.6, 0.4, 2.4, 0.1, { vidrio: VID, marco: MARCO, nx: 1, ny: 3 });
  caja(5.65, 7.85, 2.55, 2.68, -0.6, 0.1, 'liso', CLARO);

  // ---------- Ground floor, set-back left body ----------
  caja(0.5, 3.1, 0, 2.4, 1.22, 1.3, 'metal', 0x4c4a45);
  for (let i = 0; i <= 13; i++) {
    const x = 0.55 + i * 2.5 / 13;
    caja(x - 0.02, x + 0.02, 0.05, 2.35, 1.18, 1.22, 'metal', OSC);
  }
  caja(0.5, 3.1, 1.2, 1.26, 1.17, 1.22, 'metal', OSC);
  caja(0.35, 3.25, 2.4, 2.52, 1.12, 1.3, 'liso', CLARO);
  ventana('frente', 3.5, 4.75, 1.0, 2.4, 1.3, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  caja(3.42, 4.83, 0.88, 1.0, 1.15, 1.3, 'liso', CLARO);

  // downpipe in the facade step
  caja(4.9, 4.99, 0, 6.05, 1.2, 1.3, 'metal', 0xb5ab92);

  // ---------- Party walls ----------
  caja(0.05, 0.1, 2.95, 3.12, 1.3, 14.5, 'concreto', 0x9c927c);
  pano('izq', 1.3, 14.5, 0, 0.5, 0.08, 'concreto', ZOC);

  // ---------- Rear facade ----------
  ventana('fondo', 0.9, 2.7, 3.95, 5.4, 14.5, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 4.0, 5.6, 3.95, 5.4, 14.5, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 7.3, 8.9, 3.95, 5.4, 14.5, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 9.8, 11.3, 3.95, 5.4, 14.5, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 0.8, 3.4, 0.15, 2.4, 14.5, { vidrio: VID, marco: MARCO, nx: 4 });
  ventana('fondo', 4.3, 5.7, 1.0, 2.4, 14.5, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 9.0, 11.0, 1.0, 2.3, 20.5, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('izq', 15.5, 17.3, 1.0, 2.3, 6.5, { vidrio: VID, marco: MARCO, nx: 2 });

  // rear annex flat roof with low parapets
  techo(6.5, 12, 14.5, 18.5, 3.22, 'concreto', 0x8b867c);
  techo(8, 12, 18.5, 20.5, 3.22, 'concreto', 0x8b867c);
  caja(6.5, 6.65, 3.2, 3.5, 14.5, 18.5, 'liso', LADO);
  caja(6.5, 8.15, 3.2, 3.5, 18.35, 18.5, 'liso', LADO);
  caja(8, 8.15, 3.2, 3.5, 18.5, 20.5, 'liso', LADO);
  caja(8, 12, 3.2, 3.5, 20.35, 20.5, 'liso', LADO);
  caja(11.85, 12, 3.2, 3.5, 14.5, 20.35, 'liso', LADO);
}
