export const medidas = { ancho: 17.3, fondo: 10.7, alto: 7.5 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x272a30, MARCO = 0x2c2f36, ALERO = 0x1a1b1f, CANAL = 0x34373d;
  const ROJO = 0x7a2a20, VID = 0x3a3432, NEGRO = 0x131417, TEJA = 0x54413a;

  // ---------- Main volumes ----------
  caja(1.0, 5.2, 0, 5.95, 0.8, 10.6, 'concreto', MURO);      // left wing
  caja(0.2, 1.0, 0, 5.95, 3.3, 8.55, 'liso', MARCO);         // projecting bay on the left side
  caja(5.2, 13.8, 0, 6.25, 0.6, 6.55, 'liso', MURO);         // central body
  caja(5.2, 12.15, 0, 5.95, 6.55, 10.6, 'concreto', MURO);   // rear body
  caja(13.8, 17.2, 0, 5.95, 0.9, 6.6, 'concreto', MURO);     // right wing

  // ---------- Central frame, projecting in front of the glass ----------
  const zf = 0.3, zv = 0.6;
  const vanos = [[5.6, 8.0], [8.35, 10.3], [10.65, 13.3]];
  const pilares = [[5.2, 5.6], [8.0, 8.35], [10.3, 10.65], [13.3, 13.8]];
  for (const [a, b] of pilares) caja(a, b, 0, 6.25, zf, zv, 'liso', MARCO);
  vanos.forEach(([a, b], i) => {
    caja(a, b, 2.85, 3.6, zf, zv, 'liso', MARCO);
    caja(a, b, 5.7, 6.25, zf, zv, 'liso', MARCO);
    caja(a, b, 0, i === 1 ? 0.04 : 0.12, zf, zv, 'liso', MARCO);

    // upper display window, with the red side wall at its right
    ventana('frente', a, b - 0.3, 3.6, 5.7, zv, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.05});
    caja(b - 0.3, b, 3.6, 5.7, 0.5, zv, 'liso', ROJO);
    pano('der', zf + 0.03, zv, 3.6, 5.7, a + 0.01, 'liso', ROJO);
    pano('izq', zf + 0.03, zv, 3.6, 5.7, b - 0.01, 'liso', ROJO);

    // ground floor
    if (i !== 1) {
      ventana('frente', a, b - 0.28, 0.12, 2.85, zv, {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.06});
      caja(b - 0.28, b, 0.12, 2.85, 0.5, zv, 'liso', ROJO);
      pano('der', zf + 0.03, zv, 0.12, 2.85, a + 0.01, 'liso', ROJO);
      pano('izq', zf + 0.03, zv, 0.12, 2.85, b - 0.01, 'liso', NEGRO);
    } else {
      // entrance: double glass door with a transom
      caja(a, a + 0.1, 0.04, 2.85, 0.45, zv, 'metal', NEGRO);
      caja(b - 0.22, b, 0.04, 2.85, 0.45, zv, 'liso', ROJO);
      ventana('frente', a + 0.1, b - 0.22, 0.04, 2.4, zv, {vidrio: 0x3b2622, marco: NEGRO, grosor: 0.07, saliente: 0.07, nx: 2});
      ventana('frente', a + 0.1, b - 0.22, 2.4, 2.85, zv, {vidrio: 0x5a2a22, marco: NEGRO, grosor: 0.05, saliente: 0.07});
      const m = (a + 0.1 + b - 0.22) / 2;
      caja(m - 0.13, m - 0.09, 0.85, 1.55, 0.48, zv, 'metal', 0x9a9c9e);
      caja(m + 0.09, m + 0.13, 0.85, 1.55, 0.48, zv, 'metal', 0x9a9c9e);
    }
  });

  // ---------- Sign on the left wing ----------
  aviso('frente', 1.45, 3.7, 3.2, 3.62, 0.77, 'SUITSUPPLY', {fondo: MURO, tinta: 0xf4f4f2});

  // ---------- Left side bay: two stacked openings ----------
  ventana('izq', 3.65, 5.85, 3.45, 5.55, 0.2, {vidrio: 0x4a3a34, marco: ROJO, grosor: 0.09, saliente: 0.06});
  ventana('izq', 3.65, 5.85, 0.2, 2.7, 0.2, {vidrio: 0x33231f, marco: 0x3a211b, grosor: 0.09, saliente: 0.06, nx: 3, ny: 2});
  caja(0.12, 0.2, 2.8, 3.35, 3.3, 8.55, 'liso', MARCO);

  // ---------- Back (not visible, inferred) ----------
  for (const x of [2.0, 5.4, 8.8]) {
    ventana('fondo', x, x + 1.8, 3.8, 5.2, 10.6, {vidrio: 0x3c444b, marco: NEGRO, nx: 2});
  }
  ventana('fondo', 2.0, 3.8, 1.0, 2.4, 10.6, {vidrio: 0x3c444b, marco: NEGRO, nx: 2});
  ventana('fondo', 8.8, 10.6, 1.0, 2.4, 10.6, {vidrio: 0x3c444b, marco: NEGRO, nx: 2});
  caja(6.0, 7.0, 0, 2.2, 10.55, 10.66, 'metal', 0x3a3c40);

  // ---------- Eaves ----------
  caja(0.08, 12.2, 5.93, 6.1, 0.15, 10.68, 'liso', ALERO);    // left wing and rear
  caja(4.7, 14.15, 6.22, 6.45, -0.4, 6.6, 'liso', ALERO);     // centre: higher and further forward
  caja(13.8, 17.22, 5.93, 6.1, 0.2, 6.65, 'liso', ALERO);     // right wing
  // gutters along the front edges
  caja(0.08, 4.7, 6.02, 6.13, 0.06, 0.16, 'metal', CANAL);
  caja(4.7, 14.15, 6.38, 6.5, -0.5, -0.39, 'metal', CANAL);
  caja(14.15, 17.22, 6.02, 6.13, 0.1, 0.21, 'metal', CANAL);

  // ---------- Low-pitched tiled roofs ----------
  const cubierta = (x0, x1, z0, z1, y0, y1, r0, r1) => {
    const zm = (z0 + z1) / 2;
    cuad([x0, y0, z0], [x1, y0, z0], [r1, y1, zm], [r0, y1, zm], 'ladrillo', TEJA);
    cuad([x1, y0, z1], [x0, y0, z1], [r0, y1, zm], [r1, y1, zm], 'ladrillo', TEJA);
    cuad([x0, y0, zm], [x0, y0, z0], [r0, y1, zm], [x0, y0, z1], 'ladrillo', TEJA);
    cuad([x1, y0, zm], [x1, y0, z1], [r1, y1, zm], [x1, y0, z0], 'ladrillo', TEJA);
    caja(r0, r1, y1 - 0.08, y1 + 0.06, zm - 0.1, zm + 0.1, 'liso', 0x463630);
  };
  cubierta(0.1, 12.18, 0.17, 10.66, 6.1, 7.1, 4.3, 8.6);
  cubierta(4.72, 14.13, -0.38, 6.58, 6.45, 7.4, 7.6, 11.2);
  // right wing: two slopes ending in a gable on the party wall
  inclinado(13.8, 17.2, 6.1, 0.22, 6.8, 3.4, 'ladrillo', TEJA);
  inclinado(13.8, 17.2, 6.1, 6.63, 6.8, 3.4, 'ladrillo', TEJA);
  cuad([17.2, 6.1, 3.4], [17.2, 6.1, 6.63], [17.2, 6.8, 3.4], [17.2, 6.1, 0.22], 'liso', MURO);
  caja(13.8, 17.2, 6.72, 6.86, 3.3, 3.5, 'liso', 0x463630);
}
