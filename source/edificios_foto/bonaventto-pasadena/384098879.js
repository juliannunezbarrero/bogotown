export const medidas = { ancho: 9.0, fondo: 23.5, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9c39a, CREMA2 = 0xcdb68c, ALERO = 0xe3d6b8, TEJA = 0xa9654a, TEJA2 = 0xbb7757;
  const VERDE = 0x2f7560, MARCO = 0x4a382c, VID = 0x59636a, REJA = 0x1f1e20, MADERA = 0x5a3a26;

  // right party line, slightly oblique
  const xr = z => 7.94 + (z - 1.9) / 11.6;

  // ---------- volumes ----------
  // left body: ground floor recessed under the projecting upper floor
  caja(0, 4.25, 0, 2.6, 0.6, 13.4, 'concreto', CREMA2);
  caja(0, 4.25, 2.55, 5.1, 0, 13.4, 'concreto', CREMA);
  // middle entrance strip
  caja(4.2, 5.45, 0, 4.73, 1.0, 13.4, 'concreto', CREMA);
  // right body
  caja(5.4, 7.94, 0, 4.73, 1.9, 13.4, 'concreto', CREMA);
  caja(5.4, 7.94, 4.7, 4.92, 1.9, 2.3, 'concreto', CREMA);
  // oblique right wall, its gable and the closing back wall
  cuad([xr(1.9), 0, 1.9], [xr(13.4), 0, 13.4], [xr(13.4), 4.76, 13.4], [xr(1.9), 4.76, 1.9], 'concreto', CREMA2);
  cuad([xr(1.9), 4.75, 1.9], [xr(13.4), 4.75, 13.4], [xr(7.3), 6.13, 7.3], [xr(1.9), 4.93, 1.9], 'concreto', CREMA2);
  pano('fondo', 7.9, xr(13.4), 0, 4.76, 13.4, 'concreto', CREMA2);
  // rear wing, single storey
  caja(0, 3.85, 0, 2.7, 13.4, 23.4, 'concreto', CREMA2);

  // ---------- tiled roofs ----------
  // one slope with raised rows of clay tiles
  function faldon(xa0, xb0, y0, z0, xa1, xb1, y1, z1) {
    cuad([xa0, y0, z0], [xb0, y0, z0], [xb1, y1, z1], [xa1, y1, z1], 'liso', TEJA);
    const n = Math.max(1, Math.round((xb0 - xa0) / 0.25));
    for (let i = 0; i < n; i++) {
      const l0 = xa0 + (xb0 - xa0) * (i + 0.15) / n, r0 = xa0 + (xb0 - xa0) * (i + 0.85) / n;
      const l1 = xa1 + (xb1 - xa1) * (i + 0.15) / n, r1 = xa1 + (xb1 - xa1) * (i + 0.85) / n;
      const m0 = (l0 + r0) / 2, m1 = (l1 + r1) / 2, h = 0.075;
      cuad([l0, y0, z0], [m0, y0 + h, z0], [m1, y1 + h, z1], [l1, y1, z1], 'liso', TEJA2);
      cuad([m0, y0 + h, z0], [r0, y0, z0], [r1, y1, z1], [m1, y1 + h, z1], 'liso', TEJA);
    }
  }
  // left roof
  faldon(0, 4.3, 5.01, -0.5, 0, 4.3, 6.6, 6.7);
  faldon(0, 4.3, 5.12, 13.4, 0, 4.3, 6.6, 6.7);
  caja(0, 4.3, 6.55, 6.72, 6.58, 6.82, 'liso', TEJA2);
  for (const x of [0.01, 4.24]) {
    cuad([x, 5.08, 0], [x, 5.08, 13.4], [x, 6.6, 6.7], [x, 5.85, 3.35], 'concreto', CREMA);
  }
  // left eave: soffit and fascia
  caja(0, 4.3, 4.9, 5.0, -0.5, 0.02, 'liso', ALERO);
  caja(0, 4.3, 4.94, 5.03, -0.54, -0.48, 'liso', TEJA);

  // right roof, lower
  faldon(4.25, 5.45, 4.66, 0.55, 4.25, 5.45, 6.13, 7.3);
  faldon(5.45, xr(1.4), 4.84, 1.4, 5.45, xr(7.3), 6.13, 7.3);
  faldon(4.25, xr(13.4), 4.79, 13.4, 4.25, xr(7.3), 6.13, 7.3);
  caja(4.25, xr(7.3), 6.08, 6.24, 7.18, 7.42, 'liso', TEJA2);
  caja(4.25, 5.45, 4.54, 4.65, 0.55, 1.02, 'liso', ALERO);
  caja(4.25, 5.45, 4.58, 4.68, 0.51, 0.57, 'liso', TEJA);
  caja(5.4, 7.88, 4.72, 4.83, 1.4, 1.92, 'liso', ALERO);
  caja(5.45, 7.88, 4.76, 4.86, 1.36, 1.42, 'liso', TEJA);
  cuad([5.45, 4.54, 0.55], [5.45, 4.54, 1.9], [5.45, 4.95, 1.9], [5.45, 4.66, 0.55], 'liso', ALERO);

  // rear wing roof: lean-to falling to the courtyard
  cuad([0, 3.3, 13.4], [0, 3.3, 23.4], [3.88, 2.72, 23.4], [3.88, 2.72, 13.4], 'liso', TEJA);
  for (let i = 0; i < 38; i++) {
    const z = 13.5 + i * 0.26;
    cuad([0, 3.3, z], [0, 3.37, z + 0.1], [3.88, 2.79, z + 0.1], [3.88, 2.72, z], 'liso', TEJA2);
    cuad([0, 3.37, z + 0.1], [0, 3.3, z + 0.2], [3.88, 2.72, z + 0.2], [3.88, 2.79, z + 0.1], 'liso', TEJA);
  }
  cuad([0, 2.68, 23.4], [3.85, 2.68, 23.4], [3.85, 2.73, 23.4], [0, 3.3, 23.4], 'concreto', CREMA2);
  pano('izq', 13.4, 23.4, 2.68, 3.3, 0, 'concreto', CREMA2);

  // ---------- main facade ----------
  function ventanaReja(a0, a1, y0, y1, p, nx) {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: VID, marco: MARCO, grosor: 0.08, nx: nx, ny: 1 });
    // projecting green sill
    caja(a0 - 0.12, a1 + 0.12, y0 - 0.14, y0, p - 0.16, p + 0.02, 'liso', VERDE);
    // dark security bars standing on the sill, tied to the wall
    const n = Math.round((a1 - a0) / 0.16);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.01, x + 0.01, y0 - 0.02, y1, p - 0.12, p - 0.1, 'metal', REJA);
    }
    for (const y of [y0 + (y1 - y0) * 0.5, y1 - 0.03]) {
      caja(a0 - 0.02, a1 + 0.02, y, y + 0.03, p - 0.12, p - 0.09, 'metal', REJA);
      caja(a0 - 0.02, a0 + 0.01, y, y + 0.03, p - 0.12, p + 0.02, 'metal', REJA);
      caja(a1 - 0.01, a1 + 0.02, y, y + 0.03, p - 0.12, p + 0.02, 'metal', REJA);
    }
  }
  ventanaReja(0.5, 3.75, 3.4, 4.7, 0, 4);
  ventanaReja(0.5, 3.75, 0.85, 2.35, 0.6, 4);
  ventanaReja(5.7, 7.05, 3.2, 4.4, 1.9, 2);
  ventanaReja(5.75, 7.35, 0.9, 2.25, 1.9, 2);

  // entrance door in the middle strip
  caja(4.42, 5.32, 0, 2.2, 0.95, 1.02, 'liso', MARCO);
  caja(4.49, 5.25, 0.04, 2.12, 0.92, 0.97, 'liso', MADERA);
  for (let j = 0; j < 3; j++) {
    caja(4.58, 5.16, 0.18 + j * 0.65, 0.68 + j * 0.65, 0.9, 0.93, 'liso', 0x6b4730);
  }
  caja(5.12, 5.17, 0.98, 1.12, 0.86, 0.93, 'metal', 0xb09a62);

  // small green address plate
  caja(7.25, 7.68, 2.75, 2.95, 1.87, 1.92, 'liso', VERDE);
  // downpipe at the right end
  caja(7.8, 7.88, 0, 4.75, 1.82, 1.91, 'metal', 0xc9b48b);

  // ---------- oblique right side ----------
  function vidrioDer(z0, z1, y0, y1) {
    const f = (a, b, c, d, o, m, col) =>
      cuad([xr(a) + o, c, a], [xr(b) + o, c, b], [xr(b) + o, d, b], [xr(a) + o, d, a], m, col);
    f(z0 - 0.07, z1 + 0.07, y0 - 0.07, y1 + 0.07, 0.015, 'liso', MARCO);
    const zm = (z0 + z1) / 2;
    f(z0, zm - 0.03, y0, y1, 0.03, 'vidrio', VID);
    f(zm + 0.03, z1, y0, y1, 0.03, 'vidrio', VID);
    f(z0 - 0.12, z1 + 0.12, y0 - 0.17, y0 - 0.06, 0.04, 'liso', VERDE);
  }
  vidrioDer(4.2, 5.5, 3.3, 4.4);
  vidrioDer(9.2, 10.5, 3.3, 4.4);

  // ---------- back ----------
  const op = { vidrio: VID, marco: MARCO, nx: 2, ny: 1 };
  ventana('fondo', 0.9, 3.2, 3.65, 4.75, 13.4, op);
  ventana('fondo', 5.3, 7.4, 3.2, 4.4, 13.4, op);
  ventana('fondo', 5.0, 7.6, 0.1, 2.25, 13.4, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('fondo', 1.2, 2.7, 1.0, 2.1, 23.4, op);
  // rear wing openings to the courtyard
  ventana('der', 14.8, 16.4, 0.9, 2.2, 3.85, op);
  ventana('der', 17.6, 18.5, 0.05, 2.2, 3.85, { vidrio: VID, marco: MARCO, nx: 1, ny: 2 });
  ventana('der', 19.8, 21.6, 0.9, 2.2, 3.85, op);
}
