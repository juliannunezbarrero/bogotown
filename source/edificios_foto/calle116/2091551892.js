export const medidas = { ancho: 10, fondo: 23.8, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e4, BLANCO2 = 0xd6d7d6, LAD = 0x9a5540, TEJA = 0x8d8b86, TEJA2 = 0xa5a39c;
  const OSC = 0x24292b, VID = 0x7d8a92, MARCO = 0xe9e9e6, VERDE = 0x4fae9b, GRIS = 0x8b9196;
  const zw = 6.25, zb = 13.75, zr = 10, yE = 6.05, yR = 7.62, zE = 5.75, zF = 14.25;
  const pend = (yR - yE) / (zr - zE);

  // ---------- main two-storey volume ----------
  caja(0, 10, 0, 6.18, zw, zb, 'liso', BLANCO);
  // gable ends
  for (const x of [0.01, 9.99]) {
    cuad([x, 6.15, zw], [x, 6.15, zr], [x, 6.15, zb], [x, yR - 0.02, zr], 'liso', BLANCO2);
  }
  // corrugated gable roof
  inclinado(0, 10, yE, zE, yR, zr, 'concreto', TEJA);
  inclinado(0, 10, yR, zr, yE, zF, 'concreto', TEJA);
  for (let i = 0; i < 32; i++) {
    const x = 0.08 + i * 0.311;
    inclinado(x, x + 0.13, yE + 0.035, zE, yR + 0.035, zr, 'concreto', TEJA2);
    inclinado(x, x + 0.13, yR + 0.035, zr, yE + 0.035, zF, 'concreto', TEJA2);
  }
  // sheet overlaps
  for (let k = 1; k < 4; k++) {
    const z = zE + k * 1.06, y = yE + (z - zE) * pend + 0.045;
    inclinado(0, 10, y, z, y + 0.07 * pend, z + 0.07, 'concreto', 0x6c6a66);
  }
  caja(0, 10, yR - 0.08, yR + 0.1, zr - 0.14, zr + 0.14, 'concreto', 0x9b9992);
  // eaves: soffit and gutters
  caja(0, 10, 5.95, 6.08, zE, zw + 0.02, 'liso', 0xcfcfca);
  caja(0, 10, 5.95, 6.08, zb - 0.02, zF, 'liso', 0xcfcfca);
  caja(0, 10, 5.93, 6.1, zE - 0.02, zE + 0.06, 'metal', 0x9a9a96);

  // brick pilasters
  caja(6.38, 6.75, 0, 5.95, zw - 0.3, zw + 0.02, 'ladrillo', LAD);
  caja(9.62, 10, 0, 5.95, zw - 0.3, zw + 0.02, 'ladrillo', LAD);
  caja(3.0, 3.2, 3.2, 5.95, zw - 0.15, zw + 0.02, 'liso', BLANCO2);

  // ---------- upper floor windows ----------
  ventana('frente', 3.35, 6.25, 4.05, 5.55, zw, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 6.88, 9.5, 4.05, 5.55, zw, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 1.35, 2.75, 4.45, 5.5, zw, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(3.25, 6.38, 3.93, 4.05, zw - 0.14, zw + 0.02, 'liso', BLANCO2);
  caja(6.75, 9.62, 3.93, 4.05, zw - 0.14, zw + 0.02, 'liso', BLANCO2);

  // ---------- canopy slab over the ground floor ----------
  caja(3.0, 6.38, 3.0, 3.22, zw - 0.35, zw + 0.02, 'liso', BLANCO2);
  caja(6.75, 9.62, 2.95, 3.25, 5.68, zw + 0.02, 'liso', 0xeeeeec);

  // ---------- ground floor, left bay ----------
  ventana('frente', 3.5, 5.0, 0.95, 2.65, zw, {vidrio: 0x55636b, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 5.3, 6.2, 0.05, 2.65, zw, {vidrio: 0x55636b, marco: MARCO, nx: 1, ny: 3});
  for (let i = 0; i < 9; i++) {
    const x = 3.58 + i * 0.165;
    caja(x, x + 0.025, 0.95, 2.65, zw - 0.1, zw - 0.04, 'metal', 0xf0f0ee);
  }
  // ---------- ground floor, right bay: shopfront ----------
  pano('frente', 6.75, 9.62, 0, 2.95, zw - 0.015, 'liso', 0xd9dad8);
  ventana('frente', 6.9, 8.05, 0.75, 2.7, zw - 0.02, {vidrio: 0x5b6a70, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 8.2, 9.5, 0.04, 2.7, zw - 0.02, {vidrio: 0x3a464b, marco: 0xf1f1ef, nx: 2, ny: 1});
  caja(8.2, 9.5, 2.12, 2.2, zw - 0.1, zw, 'metal', 0xf1f1ef);
  caja(8.76, 8.79, 0.95, 1.35, zw - 0.13, zw - 0.05, 'metal', GRIS);
  caja(8.91, 8.94, 0.95, 1.35, zw - 0.13, zw - 0.05, 'metal', GRIS);
  caja(8.1, 9.6, 0, 0.04, 5.9, zw, 'concreto', 0xa09c94);
  caja(6.75, 8.1, 0, 0.3, zw - 0.05, zw, 'liso', 0xa9aaa8);

  // ---------- main sign ----------
  caja(5.2, 8.65, 5.75, 7.15, 5.62, 5.8, 'liso', OSC);
  caja(4.75, 5.6, 5.95, 7.05, 5.63, 5.78, 'liso', OSC);
  caja(6.0, 6.08, 5.9, 6.95, 5.78, 6.6, 'metal', 0x555555);
  caja(8.1, 8.18, 5.9, 6.95, 5.78, 6.6, 'metal', 0x555555);
  aviso('frente', 5.95, 8.6, 6.83, 7.1, 5.61, 'Tu Hospital Veterinario', {fondo: OSC, tinta: 0xf2f2f2});
  aviso('frente', 5.95, 8.6, 6.48, 6.8, 5.61, 'CLINICA VETERINARIA', {fondo: 0x2f8f7f, tinta: 0xf2f2f2});
  aviso('frente', 5.95, 8.6, 5.8, 6.45, 5.61, 'BOGOTA', {fondo: OSC, tinta: 0x62cbb4});
  // round logo
  const disco = (cx, cy, r, z, col) => {
    const n = 16, P = i => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], P(i), P(i + 1), P(i + 2), 'liso', col);
  };
  disco(5.18, 6.48, 0.76, 5.615, OSC);
  disco(5.18, 6.48, 0.68, 5.605, VERDE);
  // animal silhouette on the logo
  const zl = 5.595;
  pano('frente', 4.88, 5.42, 6.38, 6.64, zl, 'liso', OSC);
  pano('frente', 4.9, 5.0, 6.1, 6.4, zl, 'liso', OSC);
  pano('frente', 5.3, 5.4, 6.1, 6.4, zl, 'liso', OSC);
  pano('frente', 5.36, 5.62, 6.55, 6.8, zl, 'liso', OSC);
  cuad([4.88, 6.62, zl], [4.7, 6.35, zl], [4.75, 6.32, zl], [4.92, 6.52, zl], 'liso', OSC);

  // ---------- low front annex ----------
  const ax = 2.94, y0 = 3.25, y1 = 3.88;
  caja(0, ax, 0, y0, 0.05, zw + 0.02, 'liso', 0xebebea);
  for (const x of [0.01, ax - 0.01]) {
    cuad([x, y0 - 0.02, 0.05], [x, y0 - 0.02, zw], [x, y1, zw], [x, y0 + 0.02, 0.05], 'liso', BLANCO);
  }
  inclinado(0, 2.98, y0 + 0.03, -0.12, y1 + 0.03, zw, 'concreto', TEJA);
  for (let i = 0; i < 10; i++) {
    const x = 0.05 + i * 0.3;
    inclinado(x, x + 0.13, y0 + 0.06, -0.12, y1 + 0.06, zw, 'concreto', TEJA2);
  }
  caja(0, 2.98, y0 - 0.1, y0 + 0.04, -0.12, 0.07, 'liso', 0xd2d2ce);
  caja(0, ax, 0, 0.22, 0.02, 0.06, 'liso', 0xb9bab8);

  // white panelled door with upper light
  caja(0.32, 1.28, 0, 2.42, 0, 0.06, 'liso', 0xc9cac8);
  caja(0.39, 1.21, 0.03, 1.86, -0.03, 0.02, 'liso', 0xf1f1ef);
  ventana('frente', 0.39, 1.21, 1.9, 2.36, 0, {vidrio: 0x4d585e, marco: 0xf1f1ef, grosor: 0.05, saliente: 0.04, nx: 4, ny: 1});
  rejilla(0.45, 1.15, 0.12, 1.8, 2, 3, (a0, a1, b0, b1) => {
    pano('frente', a0, a1, b0, b1, -0.035, 'liso', 0xdededb);
  }, {margenX: 0.04, margenY: 0.05});
  caja(1.12, 1.17, 0.98, 1.08, -0.07, -0.02, 'metal', 0x77797a);

  // utility meter cabinet
  caja(2.05, 2.72, 1.6, 2.38, -0.05, 0.06, 'metal', 0x858d94);
  rejilla(2.08, 2.69, 1.63, 2.35, 2, 2, (a0, a1, b0, b1) => {
    pano('frente', a0, a1, b0, b1, -0.055, 'liso', 0x5f6870);
  }, {margenX: 0.03, margenY: 0.03});

  // pink-framed sign standing on the annex roof
  caja(0.62, 0.69, 3.2, 4.3, 0.72, 0.79, 'metal', 0x4a4a4a);
  caja(1.51, 1.58, 3.2, 4.3, 0.72, 0.79, 'metal', 0x4a4a4a);
  caja(0.35, 1.85, 4.15, 5.45, 0.7, 0.8, 'liso', 0x9c5a7c);
  pano('frente', 0.43, 1.77, 4.23, 5.37, 0.69, 'liso', 0xeeeaec);
  aviso('frente', 0.95, 1.73, 4.55, 5.05, 0.68, 'Veterinaria', {fondo: 0xeeeaec, tinta: 0x8a4468});
  disco(0.72, 4.82, 0.24, 0.68, 0xa8537d);
  disco(0.72, 4.82, 0.16, 0.67, 0xeeeaec);

  // slim antenna mast on the roof
  caja(2.6, 2.64, 6.1, 7.7, 7.0, 7.04, 'metal', 0x6a6a6a);

  // ---------- rear single-storey volumes ----------
  caja(0, 5.9, 0, 3.1, zb - 0.02, 17.6, 'liso', BLANCO2);
  caja(5.9, 10, 0, 3.1, zb - 0.02, 23.6, 'liso', BLANCO2);
  techo(0.05, 5.9, zb, 17.55, 3.12, 'concreto', TEJA);
  techo(5.95, 9.95, zb, 23.55, 3.12, 'concreto', TEJA);
  caja(0, 5.9, 3.1, 3.3, 17.45, 17.6, 'liso', BLANCO);
  caja(5.9, 10, 3.1, 3.3, 23.45, 23.6, 'liso', BLANCO);
  caja(5.9, 6.05, 3.1, 3.3, 17.45, 23.6, 'liso', BLANCO);
  caja(9.85, 10, 3.1, 3.3, zb, 23.6, 'liso', BLANCO);
  caja(0, 0.15, 3.1, 3.3, zb, 17.6, 'liso', BLANCO);

  // back windows and doors
  ventana('fondo', 0.8, 2.8, 4.1, 5.4, zb, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 3.8, 5.8, 4.1, 5.4, zb, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 7.0, 9.0, 4.1, 5.4, zb, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 0.8, 2.6, 1.0, 2.4, 17.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 3.8, 4.8, 0.04, 2.4, 17.6, {vidrio: VID, marco: MARCO, ny: 2});
  ventana('fondo', 7.0, 9.0, 1.0, 2.4, 23.6, {vidrio: VID, marco: MARCO, nx: 3});
}
