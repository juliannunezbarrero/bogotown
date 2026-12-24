export const medidas = { ancho: 12.9, fondo: 22, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5a44, BR2 = 0x8a4d3a, CON = 0x98948b, CONC = 0xb0aca3, BL = 0xcfcdc6,
        VID = 0x4a3d36, MAR = 0x3a2c25, OSC = 0x2a2624, TEJ = 0x7d7870, REV = 0xb9b2a4;
  const L = 0.1, R = 12.88, ZG = 1.3, ZU = 0.9, ZC = 0.1, ZB = 17;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', c);

  // ---------- Main volumes ----------
  caja(L, R, 0, 4.95, 1.8, ZB, 'ladrillo', BR);
  caja(L, 6.5, 0, 4.95, ZG, 1.8, 'ladrillo', BR);
  caja(7.75, R, 0, 4.95, ZG, 1.8, 'ladrillo', BR);
  caja(6.5, 7.75, 0, 2.65, ZG, 1.8, 'concreto', CONC);
  // upper floor, overhanging, with projecting central bay
  caja(L, R, 4.95, 7.55, ZU, ZB, 'ladrillo', BR);
  caja(3.6, 10.1, 4.95, 7.55, ZC, ZU, 'ladrillo', BR);
  soffit(L, 3.6, ZU, ZG, 4.95, CON);
  soffit(3.6, 10.1, ZC, 1.8, 4.95, CON);
  soffit(10.1, R, ZU, ZG, 4.95, CON);
  // concrete returns of the central bay
  pano('izq', ZC, ZU, 4.95, 7.55, 3.585, 'concreto', CON);
  pano('der', ZC, ZU, 4.95, 7.55, 10.115, 'concreto', CON);
  // lower rear volume
  caja(L, 12.85, 0, 4.9, ZB, 21.9, 'liso', REV);
  caja(L, 12.85, 4.9, 5.05, ZB, 21.9, 'concreto', CON);

  // ---------- Eaves and roof ----------
  caja(L, R, 7.55, 7.98, 0.5, ZB, 'concreto', CON);
  caja(3.3, 10.4, 7.55, 7.98, -0.3, 0.5, 'concreto', CON);
  soffit(L, 3.6, 0.5, ZU, 7.55, CON);
  soffit(10.1, R, 0.5, ZU, 7.55, CON);
  soffit(3.3, 10.4, -0.3, 0.5, 7.55, CON);
  caja(L, 3.24, 7.9, 8.02, 0.42, 0.6, 'concreto', 0x7f7b73);
  caja(10.46, R, 7.9, 8.02, 0.42, 0.6, 'concreto', 0x7f7b73);
  caja(3.24, 10.46, 7.9, 8.02, -0.38, 0.6, 'concreto', 0x7f7b73);
  const zr0 = 8.6, zr1 = 9.2, yr = 8.5;
  inclinado(L, R, 7.98, 0.6, yr, zr0, 'concreto', TEJ);
  techo(L, R, zr0, zr1, yr, 'concreto', TEJ);
  inclinado(L, R, yr, zr1, 7.98, ZB, 'concreto', TEJ);
  for (const x of [L, R])
    cuad([x, 7.98, 0.6], [x, yr, zr0], [x, yr, zr1], [x, 7.98, ZB], 'ladrillo', BR2);

  // ---------- Upper floor windows ----------
  const vent = (a0, a1, y0, y1, p, nx) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: MAR, grosor: 0.06, nx: nx, ny: 1});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, p - 0.12, p, 'concreto', BL);
  };
  vent(0.7, 3.3, 6.15, 7.5, ZU, 3);
  vent(3.85, 6.8, 6.15, 7.5, ZC, 3);
  vent(7.15, 9.85, 6.15, 7.5, ZC, 3);
  vent(10.25, 11.65, 6.15, 7.5, ZU, 2);
  caja(6.85, 7.1, 6.05, 7.55, ZC - 0.05, ZC, 'concreto', CON);
  caja(3.6, 3.78, 4.95, 7.55, ZC - 0.03, ZC, 'concreto', CON);

  // signs
  aviso('frente', 6.45, 8.2, 5.6, 5.92, ZC - 0.02, 'Edificio Santa Fe', {fondo: BR, tinta: 0x1e1a1c});
  aviso('frente', 6.45, 8.2, 5.3, 5.5, ZC - 0.02, 'AVENIDA 9 N. 118-68', {fondo: BR, tinta: 0x1e1a1c});
  aviso('frente', 7.9, 9.0, 6.78, 7.08, ZC - 0.07, 'VENDE', {fondo: 0x6a4a40, tinta: 0xe0573a});
  aviso('frente', 7.9, 9.0, 6.5, 6.78, ZC - 0.07, '3102145400', {fondo: 0xc9b9a4, tinta: 0x2a2422});

  // ---------- Ground (raised) floor ----------
  vent(0.95, 3.12, 3.35, 4.85, ZG, 2);
  vent(3.48, 6.3, 3.35, 4.85, ZG, 3);
  vent(8.2, 12.0, 3.35, 4.85, ZG, 3);
  baranda('frente', 0.98, 3.09, 3.35, ZG - 0.09, {alto: 1.45, color: OSC, cada: 0.2});
  baranda('frente', 3.51, 6.27, 3.35, ZG - 0.09, {alto: 1.45, color: OSC, cada: 0.2});
  baranda('frente', 8.23, 11.97, 3.35, ZG - 0.09, {alto: 1.45, color: OSC, cada: 0.2});
  caja(3.17, 3.43, 3.25, 4.95, ZG - 0.08, ZG, 'concreto', CONC);
  caja(6.35, 6.5, 2.65, 4.95, ZG - 0.06, ZG, 'concreto', CONC);

  // recessed entrance with white grille door
  ventana('frente', 6.55, 7.7, 2.65, 4.85, 1.8, {vidrio: 0x35302d, marco: 0xdad8d2, grosor: 0.08, nx: 2, ny: 1});
  for (let i = 1; i < 8; i++) {
    const x = 6.55 + i * 1.15 / 8;
    caja(x - 0.012, x + 0.012, 2.65, 4.85, 1.72, 1.8, 'metal', 0xdad8d2);
  }
  caja(6.55, 7.7, 3.65, 3.71, 1.71, 1.8, 'metal', 0xdad8d2);

  // ---------- Semi-basement: garage ----------
  caja(L, 4.0, 2.55, 2.68, ZG - 0.14, ZG, 'concreto', CON);
  caja(0.62, 0.72, 0, 2.15, ZG - 0.08, ZG, 'concreto', CONC);
  caja(3.18, 3.3, 0, 2.15, ZG - 0.08, ZG, 'concreto', CONC);
  caja(0.62, 3.3, 2.1, 2.2, ZG - 0.08, ZG, 'concreto', CONC);
  pano('frente', 0.72, 3.18, 0, 2.1, ZG - 0.02, 'metal', 0xb9b6ad);
  for (let i = 0; i < 15; i++) {
    const x = 0.76 + i * 0.163;
    caja(x, x + 0.08, 0.03, 2.08, ZG - 0.05, ZG - 0.01, 'metal', 0xc8c5bc);
  }
  // dark service door and its little canopy
  pano('frente', 3.36, 3.95, 0, 2.1, ZG - 0.02, 'metal', OSC);
  for (let i = 0; i < 5; i++) {
    const x = 3.38 + i * 0.135;
    caja(x, x + 0.025, 0, 2.1, ZG - 0.05, ZG, 'metal', 0x4a4440);
  }
  caja(3.32, 4.15, 2.2, 2.36, 0.7, ZG, 'concreto', CONC);
  soffit(3.32, 4.15, 0.7, ZG, 2.2, CON);

  // louvre under the right window
  pano('frente', 10.7, 12.2, 0.8, 2.0, ZG - 0.02, 'metal', OSC);
  for (let i = 0; i < 8; i++)
    caja(10.7, 12.2, 0.84 + i * 0.145, 0.89 + i * 0.145, ZG - 0.06, ZG, 'metal', 0x55453c);
  caja(10.4, R, 2.55, 2.68, ZG - 0.1, ZG, 'concreto', CON);

  // ---------- Front planters and entrance stair ----------
  const ZF = -1.48;
  // sloped brick wall with white coping
  const muro = (x0, x1, yf, yb) => {
    for (const x of [x0, x1]) {
      cuad([x, 0, ZF], [x, yf, ZF], [x, yb, ZG], [x, 0, ZG], 'ladrillo', BR);
      const e = x === x0 ? -0.015 : 0.015;
      cuad([x + e, yf - 0.12, ZF], [x + e, yf + 0.02, ZF], [x + e, yb + 0.02, ZG], [x + e, yb - 0.12, ZG], 'concreto', BL);
    }
    pano('frente', x0, x1, 0, yf, ZF, 'concreto', BL);
    inclinado(x0 - 0.015, x1 + 0.015, yf + 0.02, ZF, yb + 0.02, ZG, 'concreto', BL);
  };
  const jardin = (x0, x1, yf, yb) => {
    caja(x0, x1, 0, yf, ZF, ZF + 0.16, 'concreto', BL);
    caja(x0, x1, yf - 0.1, yf + 0.03, ZF - 0.02, ZF + 0.18, 'concreto', 0xdedcd5);
    inclinado(x0, x1, yf - 0.08, ZF + 0.16, yb - 0.1, ZG, 'liso', 0x33452a);
    const nx = 8, nz = 7, w = (x1 - x0) / nx, z0 = ZF + 0.2, d = (ZG - z0) / nz;
    const verdes = [0x3d5a2c, 0x4a6a33, 0x2f4a26, 0x587a3c];
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const y = yf - 0.08 + (yb - yf) * (j / nz);
      const h = 0.14 + ((i * 7 + j * 5) % 6) * 0.03;
      caja(x0 + i * w, x0 + (i + 0.93) * w, y - 0.1, y + h, z0 + j * d, z0 + (j + 0.95) * d,
        'liso', verdes[(i * 3 + j * 5 + (i * j) % 3) % 4]);
    }
  };
  // left planter
  muro(4.0, 4.16, 1.1, 2.45);
  jardin(4.16, 6.4, 1.1, 2.45);
  muro(6.4, 6.55, 1.15, 2.85);
  // right planter
  muro(7.75, 7.92, 1.15, 2.95);
  jardin(7.92, 10.25, 1.0, 2.4);
  muro(10.25, 10.4, 1.0, 2.4);
  // ventilation grille on the white planter wall
  pano('frente', 4.4, 4.9, 0.25, 0.75, ZF - 0.01, 'metal', 0x3a3a38);
  for (let i = 0; i < 5; i++) {
    caja(4.4 + i * 0.118, 4.428 + i * 0.118, 0.25, 0.75, -1.5, ZF, 'metal', 0xd4d2cb);
    caja(4.4, 4.9, 0.25 + i * 0.118, 0.278 + i * 0.118, -1.5, ZF, 'metal', 0xd4d2cb);
  }
  // steps
  const N = 13;
  for (let i = 0; i < N; i++) {
    const z = ZF + i * (ZG - ZF) / N;
    caja(6.55, 7.75, 0, (i + 1) * 2.65 / N, z, z + (ZG - ZF) / N, 'concreto', i % 2 ? 0xa29b90 : 0x958e84);
  }

  // ---------- Rear facade ----------
  rejilla(0.8, 12.1, 5.75, 7.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0.05});
  rejilla(0.8, 12.1, 2.9, 4.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 21.9, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0.05});
  pano('fondo', 5.9, 6.9, 0, 2.1, 21.92, 'metal', 0x5a5048);

  // slab lines on the blank party walls
  pano('izq', ZG, ZB, 4.85, 5.05, L - 0.01, 'concreto', CON);
  pano('der', ZG, ZB, 4.85, 5.05, R + 0.01, 'concreto', CON);
}
