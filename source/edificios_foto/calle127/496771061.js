export const medidas = { ancho: 6.5, fondo: 22.9, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedad3, BLANCO2 = 0xcfcac2, MARRON = 0x4a3228, OSCURO = 0x2a211d;
  const TEJAS = [0x8a6650, 0x785443, 0x94705a, 0x6b4c3e, 0x82604c];
  const AZUL = 0x2338a8, GRIS = 0x8d9296;

  // ---------- Two-storey house, set back behind the yard ----------
  const F = 5, B = 13, R = 9, yE = 5.5, yR = 7.2, zE = 4.5, zB = 13.5;
  const yMuro = yE + (F - zE) * (yR - yE) / (R - zE);
  caja(0, 6.5, 0, yMuro, F, B, 'concreto', BLANCO);
  for (const x of [0.01, 6.49]) {
    cuad([x, yMuro, F], [x, yR, R], [x, yMuro, B], [x, yMuro, R], 'concreto', BLANCO2);
  }

  // Main clay tile roof
  inclinado(0, 6.5, yE, zE, yR, R, 'liso', 0x563e33);
  inclinado(0, 6.5, yR, R, yE, zB, 'liso', 0x6f5143);
  cuad([0, yE - 0.02, zE], [6.5, yE - 0.02, zE], [6.5, yE - 0.02, F], [0, yE - 0.02, F], 'liso', MARRON);
  caja(0, 6.5, yE - 0.1, yE + 0.01, zE, zE + 0.07, 'liso', MARRON);
  const nc = 28, nf = 9, aw = 6.5 / nc;
  for (let i = 0; i < nc; i++) {
    const xa = i * aw, xm = xa + aw / 2, xb = xa + aw;
    for (let j = 0; j < nf; j++) {
      const t0 = j / nf, t1 = (j + 1) / nf;
      const z0 = zE + (R - zE) * t0, z1 = zE + (R - zE) * t1;
      const y0 = yE + (yR - yE) * t0 + 0.035, y1 = yE + (yR - yE) * t1 + 0.005;
      const c = TEJAS[(i * 7 + j * 3 + ((i * j) % 4)) % 5];
      cuad([xa, y0, z0], [xm, y0 + 0.08, z0], [xm, y1 + 0.08, z1], [xa, y1, z1], 'liso', c);
      cuad([xm, y0 + 0.08, z0], [xb, y0, z0], [xb, y1, z1], [xm, y1 + 0.08, z1], 'liso', c);
    }
    const c = TEJAS[(i * 3) % 5];
    cuad([xa, yR, R], [xm, yR + 0.08, R], [xm, yE + 0.08, zB], [xa, yE, zB], 'liso', c);
    cuad([xm, yR + 0.08, R], [xb, yR, R], [xb, yE, zB], [xm, yE + 0.08, zB], 'liso', c);
  }
  caja(0, 6.5, yR - 0.05, yR + 0.13, R - 0.12, R + 0.12, 'liso', 0x80604e);

  // Upper floor, main window with grille and for-sale sign
  ventana('frente', 1.2, 2.95, 3.5, 5.35, F, {vidrio: 0x66747c, marco: GRIS, grosor: 0.07, nx: 4, ny: 1});
  caja(1.12, 3.03, 3.4, 3.5, F - 0.14, F, 'concreto', BLANCO2);
  baranda('frente', 1.2, 2.95, 3.5, F - 0.1, {alto: 0.7, color: 0x777b7e, cada: 0.14});
  aviso('frente', 1.6, 2.65, 4.3, 5.0, F - 0.07, 'SE VENDE', {fondo: 0xf2f0ec, tinta: 0xd0322c});
  // Small barred window
  ventana('frente', 4.6, 5.3, 4.7, 5.35, F, {vidrio: 0x3f484d, marco: 0xb9bbb9, grosor: 0.05, nx: 4, ny: 3});

  // Slab line and ground floor of the house
  caja(0, 3.35, 2.9, 3.0, F - 0.08, F, 'concreto', BLANCO2);
  ventana('frente', 0.25, 1.9, 0.45, 2.75, F, {vidrio: 0x4b5254, marco: 0xc4c4c0, grosor: 0.07, nx: 3, ny: 2});
  for (let i = 0; i <= 11; i++) {
    const x = 0.27 + i * 0.145;
    caja(x, x + 0.02, 0.45, 2.75, F - 0.08, F, 'metal', 0x33302e);
  }
  caja(2.02, 2.95, 0.12, 2.75, F - 0.05, F, 'liso', OSCURO);
  caja(2.09, 2.88, 0.12, 2.68, F - 0.08, F - 0.04, 'liso', 0x4b2d22);
  for (let k = 0; k < 3; k++) {
    caja(2.2, 2.77, 0.3 + k * 0.8, 0.95 + k * 0.8, F - 0.1, F - 0.07, 'liso', 0x5a382a);
  }

  // ---------- Front yard ----------
  caja(0.15, 3.35, 0, 0.12, 0, F, 'concreto', 0x9a5746);
  for (let k = 1; k < 12; k++) {
    caja(0.15, 3.35, 0.12, 0.125, k * 0.41, k * 0.41 + 0.02, 'liso', 0x7c4538);
  }
  caja(0, 0.15, 0, 1.8, 0.12, F, 'concreto', BLANCO);
  caja(0, 0.17, 0, 1.84, 0, 0.12, 'concreto', AZUL);
  caja(0, 0.17, 1.8, 1.86, 0.12, F, 'concreto', BLANCO2);
  // Gate: closed leaf and open leaf
  baranda('frente', 0.18, 2.5, 0.12, 0.06, {alto: 1.55, color: 0x54352b, cada: 0.12});
  caja(0.17, 2.5, 0.16, 0.22, 0.04, 0.08, 'metal', 0x54352b);
  caja(0.17, 2.5, 0.85, 0.9, 0.04, 0.08, 'metal', 0x54352b);
  caja(2.47, 2.54, 0, 1.72, 0.03, 0.1, 'metal', 0x54352b);
  baranda('izq', 0.1, 0.95, 0.12, 3.28, {alto: 1.6, color: 0x54352b, cada: 0.12});
  caja(3.26, 3.35, 0.85, 0.9, 0.1, 0.95, 'metal', 0x54352b);

  // ---------- Shop in front of the house ----------
  const sx0 = 3.35, sx1 = 6.45;
  const yt = x => 3.05 + (x - 2.3) * 0.31;
  const yu = x => yt(x) - 0.15;
  caja(sx0, sx1, 0, 3.2, 0.25, F, 'concreto', BLANCO);
  caja(sx0 - 0.03, 3.65, 0, 3.2, -0.04, 0.25, 'concreto', BLANCO);
  caja(6.3, sx1, 0, 3.2, 0, 0.25, 'concreto', BLANCO);
  caja(3.65, 6.3, 2.5, 3.2, 0, 0.25, 'concreto', BLANCO);
  caja(3.65, 6.3, 0, 0.22, 0, 0.25, 'concreto', 0xaaa59b);
  caja(3.65, 5.62, 0.22, 0.5, 0, 0.25, 'concreto', BLANCO2);
  caja(5.6, 5.72, 0.22, 2.5, 0.02, 0.25, 'liso', MARRON);
  // Gable following the sloping roof
  cuad([sx0, 3.2, 0], [sx1, 3.2, 0], [sx1, yu(sx1), 0], [sx0, yu(sx0), 0], 'concreto', BLANCO);
  pano('der', 0, F, 3.2, yu(sx1), sx1, 'concreto', BLANCO2);
  pano('izq', 0, F, 3.2, yu(sx0), sx0, 'concreto', BLANCO2);
  // Grilled shop window and dark doorway
  ventana('frente', 3.65, 5.6, 0.5, 2.5, 0.25, {vidrio: 0x7a6852, marco: 0xa08c70, grosor: 0.04, nx: 9, ny: 8});
  ventana('frente', 5.72, 6.3, 0.22, 2.5, 0.25, {vidrio: 0x1d1f1c, marco: MARRON, grosor: 0.07});
  // Small vent in the gable
  caja(5.98, 6.2, 3.42, 3.64, -0.03, 0, 'liso', BLANCO2);
  pano('frente', 6.01, 6.17, 3.45, 3.61, -0.035, 'liso', 0x1c1c1c);
  // Vent block at the foot of the pier
  caja(3.4, 3.6, 0.2, 0.85, -0.06, -0.04, 'concreto', 0xc2baa9);
  rejilla(3.41, 3.59, 0.22, 0.83, 3, 8, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.065, 'liso', 0x5a554c);
  }, {margenX: 0.012, margenY: 0.014});

  // Sign, striped top and pennants
  caja(3.66, 6.42, 2.56, 3.18, -0.07, 0, 'liso', 0xd5dac8);
  aviso('frente', 3.7, 5.88, 2.59, 3.04, -0.08, 'Tienda y Viveres donde Javi', {fondo: 0xd5dac8, tinta: 0x8fae22});
  pano('frente', 5.93, 6.36, 2.64, 3.0, -0.08, 'liso', 0x8f9a86);
  pano('frente', 5.98, 6.31, 2.69, 2.86, -0.085, 'liso', 0x4e5b48);
  for (let i = 0; i < 9; i++) {
    const a = 3.68 + i * 0.3;
    cuad([a, 3.05, -0.08], [a + 0.16, 3.05, -0.08], [a + 0.26, 3.18, -0.08], [a + 0.1, 3.18, -0.08],
      'liso', i % 2 ? 0xa3bb35 : 0xd8c23c);
  }
  for (let i = 0; i < 4; i++) {
    const a = 4.15 + i * 0.24;
    caja(a, a + 0.18, 2.4, 2.57, -0.05, -0.03, 'liso', i % 2 ? 0xe4e8e4 : 0x9cb7b4);
  }
  // Red round drink sign
  const cx = 3.5, cy = 2.68, rr = 0.17;
  for (let k = 0; k < 4; k++) {
    const p = m => {
      const t = m * Math.PI / 4;
      return [cx + rr * Math.cos(t), cy + rr * Math.sin(t), -0.055];
    };
    cuad([cx, cy, -0.055], p(k * 2), p(k * 2 + 1), p(k * 2 + 2), 'liso', 0xc92a2a);
  }
  pano('frente', 3.39, 3.61, 2.65, 2.71, -0.06, 'liso', 0xf0e8e4);

  // Shop roof, sloping sideways and covering part of the entrance
  const rx0 = 2.3, rx1 = 6.5, rz = -0.45;
  cuad([rx0, yt(rx0), rz], [rx1, yt(rx1), rz], [rx1, yt(rx1), F], [rx0, yt(rx0), F], 'liso', 0x65483a);
  cuad([rx0, yu(rx0), rz], [rx1, yu(rx1), rz], [rx1, yu(rx1), F], [rx0, yu(rx0), F], 'liso', MARRON);
  cuad([rx0, yu(rx0), rz], [rx1, yu(rx1), rz], [rx1, yt(rx1), rz], [rx0, yt(rx0), rz], 'liso', MARRON);
  pano('izq', rz, F, yu(rx0), yt(rx0), rx0, 'liso', MARRON);
  pano('der', rz, F, yu(rx1), yt(rx1), rx1, 'liso', MARRON);
  const nt = 22, dz = (F - rz) / nt;
  for (let i = 0; i < nt; i++) {
    const za = rz + i * dz, zm = za + dz / 2, zb = za + dz;
    for (let j = 0; j < 6; j++) {
      const xa = rx0 + (rx1 - rx0) * j / 6, xb = rx0 + (rx1 - rx0) * (j + 1) / 6;
      const ya = yt(xa) + 0.035, yb = yt(xb) + 0.005;
      const c = TEJAS[(i * 3 + j * 2 + (i * j) % 3) % 5];
      cuad([xa, ya, za], [xb, yb, za], [xb, yb + 0.07, zm], [xa, ya + 0.07, zm], 'liso', c);
      cuad([xa, ya + 0.07, zm], [xb, yb + 0.07, zm], [xb, yb, zb], [xa, ya, zb], 'liso', c);
    }
  }
  // Tile edge along the verge
  cuad([rx0, yt(rx0) - 0.03, rz - 0.01], [rx1, yt(rx1) - 0.03, rz - 0.01],
    [rx1, yt(rx1) + 0.04, rz - 0.01], [rx0, yt(rx0) + 0.04, rz - 0.01], 'liso', 0x8d5b45);
  // Rafters visible under the entrance overhang
  for (let k = 0; k < 7; k++) {
    const z = rz + 0.15 + k * 0.8;
    cuad([rx0, yu(rx0) - 0.09, z], [sx0, yu(sx0) - 0.09, z], [sx0, yu(sx0), z], [rx0, yu(rx0), z], 'liso', 0x38251d);
  }

  // ---------- Rear: single-storey wing and patio ----------
  caja(0.12, 3.35, 0, 2.7, B, 22.7, 'concreto', BLANCO2);
  inclinado(0.12, 3.35, 3.15, B, 2.75, 22.75, 'liso', 0x7a5a4a);
  cuad([0.12, 2.7, B], [0.12, 3.15, B], [0.12, 2.75, 22.7], [0.12, 2.7, 22.7], 'concreto', BLANCO2);
  cuad([3.35, 2.7, B], [3.35, 3.15, B], [3.35, 2.75, 22.7], [3.35, 2.7, 22.7], 'concreto', BLANCO2);
  pano('fondo', 0.12, 3.35, 2.7, 2.75, 22.7, 'concreto', BLANCO2);
  caja(3.35, 6.45, 0, 0.1, B, 19.3, 'concreto', 0x9b958b);
  caja(6.3, 6.45, 0, 2.4, B, 19.3, 'concreto', BLANCO2);
  caja(3.35, 6.3, 0, 2.4, 19.15, 19.3, 'concreto', BLANCO2);
  ventana('der', 14.2, 15.8, 1.0, 2.2, 3.35, {marco: GRIS, nx: 2});
  ventana('der', 17, 18.4, 1.0, 2.2, 3.35, {marco: GRIS, nx: 2});
  ventana('fondo', 1.0, 2.4, 1.0, 2.2, 22.7, {marco: GRIS, nx: 2});
  ventana('fondo', 0.8, 2.4, 3.8, 5.0, B, {marco: GRIS, nx: 3});
  ventana('fondo', 4.1, 5.7, 3.8, 5.0, B, {marco: GRIS, nx: 3});
  ventana('fondo', 3.8, 4.7, 0.1, 2.3, B, {marco: MARRON, nx: 1, ny: 2});
  ventana('fondo', 5.0, 6.1, 1.0, 2.3, B, {marco: GRIS, nx: 2});
}
