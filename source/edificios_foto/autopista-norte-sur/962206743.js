export const medidas = { ancho: 10.2, fondo: 18.0, alto: 7.8 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x363a42, MURO2 = 0x30333a, JUNTA = 0x1d1f24, NEGRO = 0x17191c;
  const VID = 0x2a3138, VIDC = 0x56626a, VIDB = 0x4b5656, ORO = 0xd79a2b;
  const TRAS = 0x484c52, CUB = 0x55575a;
  const X0 = 0.2, X1 = 10.15, F = 0.2, M = 10.5, H = 7.8;

  // ---------- main volume with parapet ----------
  caja(X0, X1, 0, 7.4, F, M, 'liso', MURO);
  caja(X0, X1, 7.4, H, F, F + 0.22, 'liso', MURO);
  caja(X0, X1, 7.4, H, M - 0.22, M, 'liso', MURO);
  caja(X0, X0 + 0.22, 7.4, H, F + 0.22, M - 0.22, 'liso', MURO);
  caja(X1 - 0.22, X1, 7.4, H, F + 0.22, M - 0.22, 'liso', MURO);
  techo(X0 + 0.22, X1 - 0.22, F + 0.22, M - 0.22, 7.42, 'concreto', CUB);

  // ---------- lower rear volume, following the notch of the lot ----------
  const HB = 5.1, HP = 5.4;
  caja(X0, X1, 0, HB, M, 16.4, 'liso', TRAS);
  caja(X0, 3.65, 0, HB, 16.4, 17.7, 'liso', TRAS);
  caja(7.15, X1, 0, HB, 16.4, 17.7, 'liso', TRAS);
  caja(X0, X0 + 0.18, HB, HP, M, 17.7, 'liso', TRAS);
  caja(X1 - 0.18, X1, HB, HP, M, 17.7, 'liso', TRAS);
  caja(X0 + 0.18, 3.65, HB, HP, 17.52, 17.7, 'liso', TRAS);
  caja(7.15, X1 - 0.18, HB, HP, 17.52, 17.7, 'liso', TRAS);
  caja(3.47, 3.65, HB, HP, 16.4, 17.52, 'liso', TRAS);
  caja(7.15, 7.33, HB, HP, 16.4, 17.52, 'liso', TRAS);
  caja(3.47, 7.33, HB, HP, 16.22, 16.4, 'liso', TRAS);
  techo(X0 + 0.18, X1 - 0.18, M, 16.22, HB + 0.02, 'concreto', CUB);

  // ---------- main facade: panel joints ----------
  const jf = F - 0.012;
  const jh = (a0, a1, y) => pano('frente', a0, a1, y - 0.012, y + 0.012, jf, 'liso', JUNTA);
  const jv = (x, y0, y1) => pano('frente', x - 0.012, x + 0.012, y0, y1, jf, 'liso', JUNTA);
  jh(X0, X1, 7.12);
  jh(X0, X1, 5.86);
  [4.75, 3.75, 2.7, 1.5].forEach(y => jh(X0, 1.12, y));
  [2.05, 4.0, 5.95, 7.9, 9.6].forEach(x => jv(x, 7.12, H));
  [1.05, 3.05, 5.0, 6.95, 8.9].forEach(x => jv(x, 5.86, 7.12));
  jh(1.2, 5.1, 2.98);
  [2.3, 3.55, 4.7].forEach(x => jv(x, 2.45, 2.98));

  // ---------- main facade: upper windows ----------
  const V = { vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.06 };
  ventana('frente', 1.2, 2.25, 3.08, 5.62, F, V);
  ventana('frente', 2.25, 3.42, 3.92, 5.62, F, V);
  ventana('frente', 2.25, 3.42, 3.08, 3.92, F, V);
  ventana('frente', 3.42, 4.55, 3.08, 5.62, F, V);
  // cardboard panel and coloured poster set against the glass
  pano('frente', 2.55, 3.17, 3.2, 3.74, F - 0.045, 'liso', 0xa98c70);
  pano('frente', 4.2, 4.46, 4.15, 4.55, F - 0.045, 'liso', 0x55307a);
  // clerestory strip running above the entrance portal
  const C = { vidrio: VIDC, marco: NEGRO, grosor: 0.06, saliente: 0.06 };
  ventana('frente', 4.55, 5.75, 4.8, 5.62, F, C);
  ventana('frente', 5.75, 6.95, 4.8, 5.62, F, C);
  ventana('frente', 6.95, 8.15, 4.8, 5.62, F, C);
  ventana('frente', 8.15, 9.0, 4.8, 5.62, F, C);
  ventana('frente', 9.0, 9.95, 4.8, 5.62, F, C);
  ventana('frente', 4.55, 5.2, 3.08, 4.8, F, V);
  pano('frente', 4.62, 4.88, 4.15, 4.6, F - 0.045, 'liso', 0xb5343c);
  ventana('frente', 9.0, 9.95, 3.08, 4.8, F, V);

  // ---------- main facade: ground floor shopfront ----------
  const S = { vidrio: VIDB, marco: NEGRO, grosor: 0.06, saliente: 0.06 };
  ventana('frente', 1.2, 2.75, 0.08, 2.4, F, S);
  ventana('frente', 2.75, 3.55, 0.08, 2.4, F, S);
  ventana('frente', 3.55, 4.55, 0.08, 2.4, F, S);
  ventana('frente', 4.55, 5.2, 0.08, 2.4, F, V);
  ventana('frente', 9.0, 9.95, 0.08, 2.4, F, S);
  // vertical slats behind the shopfront glass
  for (let x = 1.36; x < 4.45; x += 0.16) {
    if (Math.abs(x - 2.75) < 0.07 || Math.abs(x - 3.55) < 0.07) continue;
    pano('frente', x - 0.01, x + 0.01, 0.15, 2.33, F - 0.04, 'liso', 0x39413f);
  }
  // door pull
  caja(2.84, 2.88, 0.75, 1.35, F - 0.12, F, 'metal', 0x15171a);
  caja(2.62, 2.66, 0.75, 1.35, F - 0.12, F, 'metal', 0x15171a);
  // dark plinth
  caja(X0, 5.2, 0, 0.08, F - 0.04, F, 'liso', NEGRO);

  // ---------- projecting entrance portal ----------
  const P = -0.65;
  caja(5.2, 6.05, 0, 4.72, P, F, 'liso', MURO);
  caja(8.35, 9.0, 0, 4.72, P, F, 'liso', MURO);
  caja(6.05, 8.35, 3.08, 4.72, P, F, 'liso', MURO);
  caja(5.17, 9.03, 4.72, 4.78, P - 0.03, F, 'liso', JUNTA);
  const pj = P - 0.012;
  pano('frente', 5.2, 9.0, 3.67, 3.695, pj, 'liso', JUNTA);
  pano('frente', 7.35, 7.375, 3.695, 4.72, pj, 'liso', JUNTA);
  pano('frente', 6.04, 6.065, 3.08, 3.67, pj, 'liso', JUNTA);
  pano('frente', 5.2, 6.05, 1.85, 1.875, pj, 'liso', JUNTA);
  pano('frente', 8.35, 9.0, 1.85, 1.875, pj, 'liso', JUNTA);
  pano('izq', P, F, 3.67, 3.695, 5.188, 'liso', JUNTA);
  pano('izq', P, F, 1.85, 1.875, 5.188, 'liso', JUNTA);
  // recessed glazed entrance
  const E = { vidrio: 0x30383d, marco: NEGRO, grosor: 0.06, saliente: 0.06 };
  ventana('frente', 6.05, 8.35, 2.5, 3.08, F, E);
  ventana('frente', 6.05, 6.65, 0.04, 2.42, F, E);
  ventana('frente', 6.65, 7.2, 0.04, 2.42, F, E);
  ventana('frente', 7.2, 7.75, 0.04, 2.42, F, E);
  ventana('frente', 7.75, 8.35, 0.04, 2.42, F, E);
  caja(6.05, 8.35, 2.42, 2.5, F - 0.12, F, 'metal', NEGRO);
  caja(7.1, 7.13, 0.8, 1.5, F - 0.13, F, 'metal', 0xa8adb0);
  caja(7.27, 7.3, 0.8, 1.5, F - 0.13, F, 'metal', 0xa8adb0);
  aviso('frente', 6.75, 7.65, 2.6, 2.98, F - 0.075, '127-77', { fondo: 0x30383d, tinta: 0xf0f0ea });

  // ---------- brand signs ----------
  aviso('frente', 2.75, 6.3, 6.42, 7.08, F - 0.05, 'SEA-DOO', { fondo: MURO, tinta: ORO });
  aviso('frente', 6.65, 9.4, 6.42, 7.08, F - 0.05, 'can-am', { fondo: MURO, tinta: ORO });

  // round BRP badge
  const LX = 2.0, LY = 6.75;
  caja(LX - 0.24, LX + 0.24, LY - 0.24, LY + 0.24, F - 0.06, F, 'metal', 0x8b8f93);
  const disco = (r, z, color, n) => {
    const q = i => {
      const t = i * Math.PI * 2 / n;
      return [LX + r * Math.cos(t), LY + r * Math.sin(t), z];
    };
    for (let i = 0; i < n; i += 2) cuad([LX, LY, z], q(i), q(i + 1), q(i + 2), 'liso', color);
  };
  disco(0.39, F - 0.065, 0xc3c6c8, 24);
  disco(0.345, F - 0.075, 0x33363b, 24);
  // gear teeth on the upper half
  for (let k = 0; k < 7; k++) {
    const t = Math.PI * (0.02 + k * 0.17), d = 0.15;
    const pt = (r, a) => [LX + r * Math.cos(a), LY + r * Math.sin(a), F - 0.085];
    cuad(pt(0.17, t - d), pt(0.32, t - d), pt(0.32, t + d), pt(0.17, t + d), 'liso', 0xd2d4d5);
  }
  aviso('frente', LX - 0.17, LX + 0.29, LY - 0.17, LY + 0.04, F - 0.095, 'BRP', { fondo: 0x33363b, tinta: 0xf2f2f2 });

  // ---------- left side, main volume ----------
  const ji = X0 - 0.012;
  const lh = (z0, z1, y) => pano('izq', z0, z1, y - 0.012, y + 0.012, ji, 'liso', JUNTA);
  const lv = (z, y0, y1) => pano('izq', z - 0.012, z + 0.012, y0, y1, ji, 'liso', JUNTA);
  lh(F, M, 7.12);
  lh(F, M, 6.45);
  lh(F, M, 5.86);
  lh(F, M, 2.98);
  [2.2, 4.3, 6.4, 8.5].forEach(z => lv(z, 5.86, H));
  [4.75, 3.75, 1.5].forEach(y => { lh(F, 1.1, y); lh(7.1, M, y); });
  lv(8.8, 0, 5.86);
  rejilla(1.1, 7.1, 3.08, 5.62, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y0 + 0.85, X0, V);
    ventana('izq', a0, a1, y0 + 0.85, y1, X0, V);
  }, { margenX: 0, margenY: 0 });
  rejilla(1.1, 7.1, 0.1, 2.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, X0, V);
  }, { margenX: 0, margenY: 0 });

  // ---------- left side, rear volume: shutter, downpipe, small window ----------
  caja(X0 - 0.05, X0, 0, 2.2, 11.1, 13.1, 'metal', 0x2a2c30);
  pano('izq', 11.2, 13.0, 0.05, 2.1, X0 - 0.06, 'metal', 0x6d7276);
  for (let y = 0.2; y < 2.05; y += 0.16) {
    pano('izq', 11.2, 13.0, y, y + 0.025, X0 - 0.068, 'metal', 0x4b4f53);
  }
  caja(X0 - 0.07, X0, 0, HP, 14.2, 14.28, 'metal', 0xc9ccce);
  ventana('izq', 14.5, 15.4, 3.55, 4.5, X0, { vidrio: VID, marco: NEGRO, nx: 2 });
  pano('izq', M, 17.7, 2.74, 2.765, ji, 'liso', 0x34373c);

  // ---------- right side: blank party wall with joints ----------
  const jd = X1 + 0.012;
  [2.98, 5.86, 7.12].forEach(y => pano('der', F, M, y - 0.012, y + 0.012, jd, 'liso', JUNTA));
  [2.8, 5.4, 8.0].forEach(z => pano('der', z - 0.012, z + 0.012, 0, H, jd, 'liso', JUNTA));

  // ---------- back ----------
  const B = { vidrio: VID, marco: NEGRO, nx: 2 };
  ventana('fondo', 1.1, 2.7, 3.2, 4.4, 17.7, B);
  ventana('fondo', 7.9, 9.4, 3.2, 4.4, 17.7, B);
  ventana('fondo', 4.5, 6.3, 3.2, 4.4, 16.4, B);
  ventana('fondo', 7.9, 9.4, 1.0, 2.1, 17.7, B);
  caja(4.9, 5.9, 0, 2.15, 16.4, 16.45, 'metal', 0x5e6367);
  caja(5.72, 5.77, 1.0, 1.12, 16.45, 16.49, 'metal', 0xb0b4b6);
  pano('fondo', X0, X1, 6.4, 6.425, M + 0.012, 'liso', JUNTA);

  // ---------- roof equipment (low, hidden behind the parapets) ----------
  caja(6.6, 7.9, 7.4, 7.75, 6.6, 7.5, 'metal', 0x9a9d9f);
  caja(2.2, 3.2, 7.4, 7.7, 7.2, 8.2, 'metal', 0x85898c);
  caja(6.8, 8.0, HB, 5.85, 12.4, 13.3, 'metal', 0x9a9d9f);
  caja(3.0, 4.1, HB, 5.35, 13.0, 14.6, 'vidrio', 0x7f9096);
}
