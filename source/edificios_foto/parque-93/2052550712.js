export const medidas = { ancho: 18, fondo: 35, alto: 5.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1c1e, MADERA = 0xb87440, MADERA2 = 0xa66335, FONDO_M = 0x5e3519;
  const LADR = 0x8f5440, LISTON = 0x5a3d35, LISTON_F = 0x2c1f1d, ROJO = 0xd23a4c;
  const MURO = 0xc9c5bb, VID = 0x2f3437, TOLDO = 0x494546;
  const XA = 9.3; // joint between the coffee shop (left) and Archies (right)

  // ---------- MAIN VOLUMES ----------
  caja(0.1, XA, 0, 4.4, 0.1, 35, 'concreto', MURO);
  caja(XA, 17.85, 0, 4.35, 0.9, 35, 'concreto', 0xb9b4aa);
  techo(0.1, XA, 0.1, 35, 4.41, 'concreto', 0x77756f);
  techo(XA, 17.85, 0.9, 35, 4.36, 'concreto', 0x55534f);

  // ---------- LIBERTARIO: timber screen ----------
  pano('frente', 0.1, XA, 0.8, 3.55, 0.09, 'liso', FONDO_M);
  caja(0, XA, 0, 0.8, 0.02, 0.1, 'ladrillo', 0xd2cdc2);
  caja(0, XA, 0.78, 0.84, 0, 0.1, 'liso', 0xbdb7aa);
  const vx0 = 0.45, vx1 = 2.45;
  const n = 58, paso = (XA - 0.02) / n;
  for (let i = 0; i < n; i++) {
    const a = 0.01 + i * paso, b = a + paso * 0.58;
    const col = i % 3 === 0 ? MADERA2 : MADERA;
    const enVentana = b > vx0 && a < vx1;
    caja(a, b, enVentana ? 2.9 : 0.84, 3.56, 0, 0.1, 'liso', col);
  }
  // projecting upper band
  caja(0, XA, 3.55, 4.66, -0.2, 0.3, 'liso', FONDO_M);
  for (let i = 0; i < n; i++) {
    const a = 0.01 + i * paso, b = a + paso * 0.6;
    caja(a, b, 3.5, 4.72, -0.29, -0.19, 'liso', i % 4 === 1 ? MADERA2 : MADERA);
  }
  // sign lettering on the band
  aviso('frente', 1.0, 4.9, 3.88, 4.36, -0.3, 'LIBERTARIO', {fondo: 0xa96a39, tinta: 0xf3e6c4});
  aviso('frente', 4.9, 7.7, 3.92, 4.3, -0.3, 'coffee & roasters', {fondo: 0xa96a39, tinta: 0xf3e6c4});
  // street window at the left end
  ventana('frente', vx0, vx1, 0.9, 2.9, 0.07, {vidrio: 0x2b2c2e, marco: NEGRO, grosor: 0.09, saliente: 0.08, nx: 2, ny: 1});
  // basement vent
  pano('frente', 5.9, 6.45, 0.12, 0.66, 0.01, 'liso', 0x17181a);
  for (let i = 0; i <= 4; i++) {
    caja(5.9 + i * 0.13, 5.93 + i * 0.13, 0.12, 0.66, -0.01, 0.02, 'metal', 0xbab6ab);
    caja(5.9, 6.45, 0.12 + i * 0.127, 0.15 + i * 0.127, -0.01, 0.02, 'metal', 0xbab6ab);
  }

  // blue projecting disc sign, perpendicular to the facade
  const AZUL = 0x232c66;
  caja(2.6, 2.66, 2.98, 3.03, -0.95, 0.1, 'metal', NEGRO);
  {
    const cz = -0.6, cy = 2.63, r = 0.36, k = 12;
    for (const x of [2.55, 2.71]) {
      for (let i = 0; i < 5; i++) {
        const t0 = Math.PI / 2 - Math.PI / k - i * 2 * Math.PI / k;
        const t1 = t0 - 2 * Math.PI / k;
        const w0 = r * Math.cos(t0), h0 = cy + r * Math.sin(t0);
        const w1 = r * Math.cos(t1), h1 = cy + r * Math.sin(t1);
        cuad([x, h0, cz - w0], [x, h0, cz + w0], [x, h1, cz + w1], [x, h1, cz - w1], 'liso', AZUL);
      }
    }
    for (let i = 0; i < k; i++) {
      const t0 = Math.PI / k + i * 2 * Math.PI / k, t1 = t0 + 2 * Math.PI / k;
      const z0 = cz + r * Math.cos(t0), y0 = cy + r * Math.sin(t0);
      const z1 = cz + r * Math.cos(t1), y1 = cy + r * Math.sin(t1);
      cuad([2.55, y0, z0], [2.71, y0, z0], [2.71, y1, z1], [2.55, y1, z1], 'liso', 0x161b42);
    }
    aviso('izq', cz - 0.28, cz + 0.28, cy - 0.08, cy + 0.08, 2.54, 'LIBERTARIO', {fondo: AZUL, tinta: 0xe8e4d8});
    aviso('der', cz - 0.28, cz + 0.28, cy - 0.08, cy + 0.08, 2.72, 'LIBERTARIO', {fondo: AZUL, tinta: 0xe8e4d8});
  }

  // ---------- ARCHIES: brick plinth ----------
  caja(11, 18, 0, 1.0, 0, 0.92, 'ladrillo', LADR);
  caja(11, 18, 1.0, 1.1, -0.03, 0.92, 'ladrillo', 0x9c6049);
  // meter cabinet in the plinth
  caja(16.65, 17.3, 0.05, 0.7, -0.03, 0.02, 'metal', 0x1a1a1b);
  pano('frente', 16.88, 17.2, 0.15, 0.55, -0.04, 'metal', 0x4a4a48);

  // recessed entrance bay
  caja(XA, 11, 0, 0.15, 0.05, 0.92, 'concreto', 0x7c7973);
  caja(XA, 11, 0.15, 0.3, 0.45, 0.92, 'concreto', 0x86827b);
  caja(10.3, 11, 0, 1.0, 0.4, 0.92, 'ladrillo', LADR);
  ventana('frente', 9.42, 10.28, 0.3, 2.6, 0.9, {vidrio: VID, marco: NEGRO, grosor: 0.08});
  ventana('frente', 10.3, 11.0, 1.0, 2.6, 0.9, {vidrio: VID, marco: NEGRO});
  ventana('frente', 9.42, 11.0, 2.6, 4.04, 0.9, {vidrio: 0x4b4038, marco: NEGRO, nx: 2});

  // glazing behind the terrace
  const tramos = [[11.18, 14.45], [14.61, 17.82]];
  for (const [a, b] of tramos) {
    ventana('frente', a, b, 1.1, 4.04, 0.9, {vidrio: VID, marco: NEGRO, nx: 4, ny: 2});
    // roller blind
    caja(a + 0.03, b - 0.03, 2.5, 4.05, 0.1, 0.14, 'liso', TOLDO);
    caja(a + 0.03, b - 0.03, 2.46, 2.52, 0.08, 0.16, 'metal', 0x2a2829);
    // window lettering
    aviso('frente', a + 0.5, a + 1.15, 2.24, 2.44, 0.82, 'Archies', {fondo: 0x2a2928, tinta: 0xe9e6df});
    aviso('frente', b - 1.1, b - 0.45, 2.24, 2.44, 0.82, 'Archies', {fondo: 0x2a2928, tinta: 0xe9e6df});
    // planters
    const w = (b - a) / 3;
    for (let i = 0; i < 3; i++) {
      caja(a + i * w + 0.02, a + (i + 1) * w - 0.02, 1.1, 1.58, 0.14, 0.55, 'metal', 0x242325);
    }
    // hedge
    const m = 15, s = (b - a) / m;
    for (let i = 0; i < m; i++) {
      const h = 2.02 + 0.16 * Math.sin(i * 2.3 + a) + 0.07 * Math.sin(i * 5.1);
      const d = 0.04 * Math.sin(i * 3.7);
      caja(a + i * s, a + (i + 1) * s, 1.56, h, 0.19 + d, 0.52 + d, 'concreto', [0x46592c, 0x384a25, 0x566a35][i % 3]);
    }
  }
  // hedge beside the entrance
  for (let i = 0; i < 4; i++) {
    caja(10.3 + i * 0.17, 10.47 + i * 0.17, 0.98, 1.75 + 0.12 * Math.sin(i * 2.1), 0.48, 0.78, 'concreto', i % 2 ? 0x3a4c27 : 0x4a5e2f);
  }

  // black steel posts and beam
  caja(XA, 9.44, 0, 4.1, -0.02, 0.14, 'metal', NEGRO);
  caja(11.02, 11.18, 0, 4.1, -0.05, 0.12, 'metal', NEGRO);
  caja(14.45, 14.61, 1.1, 4.1, -0.03, 0.14, 'metal', NEGRO);
  caja(17.82, 18, 1.1, 4.1, -0.03, 0.14, 'metal', NEGRO);
  caja(XA, 18, 4.05, 4.33, -0.18, 0.95, 'metal', 0x232224);
  caja(XA, 18, 4.29, 4.35, -0.24, 0.1, 'metal', 0x161617);

  // parapet: plain dark panel on the left, brown slats on the right
  caja(XA, 12.2, 4.3, 4.86, 0.08, 0.26, 'liso', 0x29282b);
  caja(12.2, 17.98, 4.3, 5.1, 0.1, 0.26, 'liso', LISTON_F);
  for (let i = 0; i < 8; i++) {
    const y = 4.35 + i * 0.096;
    caja(12.2, 18, y, y + 0.07, 0.03, 0.11, 'liso', i % 2 ? LISTON : 0x634339);
  }

  // Archies logo and lettering
  caja(14.6, 15.04, 4.4, 4.64, -0.03, 0.05, 'liso', ROJO);
  caja(14.8, 15.04, 4.64, 4.94, -0.03, 0.05, 'liso', ROJO);
  for (let i = 0; i < 4; i++) {
    cuad([14.6 + i * 0.05, 4.4, -0.04], [14.625 + i * 0.05, 4.4, -0.04],
         [14.665 + i * 0.05, 4.64, -0.04], [14.64 + i * 0.05, 4.64, -0.04], 'liso', 0x6b2530);
  }
  aviso('frente', 15.08, 16.75, 4.38, 5.04, 0.02, 'Archies', {fondo: LISTON, tinta: ROJO});
  caja(16.16, 16.26, 5.0, 5.08, -0.01, 0.05, 'liso', 0x5f9a3a);

  // round red sign under the beam
  {
    const cx = 10.62, cy = 3.68, r = 0.34, k = 12, zf = -0.17, zb = 0.02;
    caja(cx - 0.03, cx + 0.03, 3.9, 4.1, -0.12, -0.04, 'metal', NEGRO);
    for (const z of [zf, zb]) {
      for (let i = 0; i < 5; i++) {
        const t0 = Math.PI / 2 - Math.PI / k - i * 2 * Math.PI / k;
        const t1 = t0 - 2 * Math.PI / k;
        const w0 = r * Math.cos(t0), h0 = cy + r * Math.sin(t0);
        const w1 = r * Math.cos(t1), h1 = cy + r * Math.sin(t1);
        cuad([cx - w0, h0, z], [cx + w0, h0, z], [cx + w1, h1, z], [cx - w1, h1, z], 'liso', z === zf ? 0xdb3a48 : NEGRO);
      }
    }
    for (let i = 0; i < k; i++) {
      const t0 = Math.PI / k + i * 2 * Math.PI / k, t1 = t0 + 2 * Math.PI / k;
      const x0 = cx + r * Math.cos(t0), y0 = cy + r * Math.sin(t0);
      const x1 = cx + r * Math.cos(t1), y1 = cy + r * Math.sin(t1);
      cuad([x0, y0, zf], [x0, y0, zb], [x1, y1, zb], [x1, y1, zf], 'liso', NEGRO);
    }
    aviso('frente', cx - 0.25, cx + 0.25, cy - 0.1, cy + 0.1, zf - 0.01, 'Archies', {fondo: 0xdb3a48, tinta: 0xffffff});
  }

  // ---------- RIGHT SIDE ----------
  const zl = 9.3;
  caja(17.84, 17.98, 0, 1.0, 0.9, zl, 'ladrillo', LADR);
  for (let i = 0; i < 3; i++) {
    const z0 = 1.0 + i * 2.75;
    ventana('der', z0 + 0.12, z0 + 2.65, 1.05, 4.0, 17.87, {vidrio: VID, marco: NEGRO, nx: 3, ny: 2});
  }
  for (let i = 0; i < 4; i++) {
    const z0 = 0.9 + i * 2.76;
    caja(17.84, 17.99, 0, 4.1, z0, z0 + 0.13, 'metal', NEGRO);
  }
  caja(17.8, 18, 4.05, 4.33, 0.9, zl, 'metal', 0x232224);
  caja(17.74, 17.92, 4.3, 5.1, 0.2, zl, 'liso', LISTON_F);
  for (let i = 0; i < 8; i++) {
    const y = 4.35 + i * 0.096;
    caja(17.9, 17.99, y, y + 0.07, 0.1, zl, 'liso', i % 2 ? LISTON : 0x634339);
  }
  caja(17.7, 17.88, 4.3, 4.65, zl, 35, 'concreto', 0xb9b4aa);

  // ---------- LEFT SIDE ----------
  pano('izq', 0.3, 5.2, 0.4, 2.5, 0.09, 'liso', FONDO_M);
  for (let i = 0; i < 16; i++) {
    const y = 0.42 + i * 0.13;
    caja(0.02, 0.1, y, y + 0.09, 0.3, 5.2, 'liso', i % 3 ? MADERA2 : MADERA);
  }
  for (let i = 0; i < 3; i++) {
    ventana('izq', 0.35 + i * 1.62, 1.9 + i * 1.62, 2.55, 3.5, 0.08, {vidrio: 0x565a59, marco: NEGRO});
  }
  caja(0.1, 0.28, 4.35, 4.66, 0.3, 35, 'concreto', MURO);

  // ---------- BACK ----------
  caja(0.1, 17.88, 4.3, 4.65, 34.8, 35, 'concreto', MURO);
  // service door and windows inset in the rear wall
  rejilla(1.2, 16.8, 1.5, 2.9, 5, 1, (a0, a1, y0, y1, i) => {
    if (i !== 2) ventana('fondo', a0, a1, y0, y1, 34.93, {vidrio: 0x4d5a60, marco: 0x6d6d6a, nx: 2, saliente: 0.07});
  }, {margenX: 0.7, margenY: 0.1});
  rejilla(1.2, 16.8, 1.5, 2.9, 5, 1, (a0, a1, y0, y1, i) => {
    if (i !== 2) pano('fondo', a0 + 0.06, a1 - 0.06, y0 + 0.06, y1 - 0.06, 35, 'vidrio', 0x4d5a60);
  }, {margenX: 0.7, margenY: 0.1});
  pano('fondo', 8.4, 9.6, 0, 2.3, 35, 'metal', 0x4b4c4d);

  // ---------- ROOF ----------
  caja(XA - 0.1, XA + 0.1, 4.3, 4.6, 0.26, 35, 'concreto', 0xa9a59c);
  // skylights over the dining room
  for (let i = 0; i < 3; i++) {
    const z0 = 2.2 + i * 3.4;
    caja(11.2, 16.2, 4.3, 4.5, z0, z0 + 1.6, 'metal', 0x3a3a3c);
    techo(11.3, 16.1, z0 + 0.1, z0 + 1.5, 4.51, 'vidrio', 0x71828a);
  }
  // roof seams
  for (let i = 0; i < 9; i++) {
    caja(XA + 0.1, 17.7, 4.33, 4.4, 13 + i * 2.4, 13.08 + i * 2.4, 'metal', 0x6b6965);
    caja(0.28, XA - 0.1, 4.38, 4.45, 3 + i * 3.4, 3.08 + i * 3.4, 'metal', 0x8b8983);
  }
  // extraction and air-conditioning units
  caja(12, 13.6, 4.3, 5.3, 20, 21.6, 'metal', 0x9a9c9c);
  caja(14.2, 15.2, 4.3, 5.1, 20.2, 21.2, 'metal', 0xa8aaa9);
  caja(12.55, 13.05, 5.25, 5.5, 20.5, 21, 'metal', 0x77797a);
  caja(3, 4.4, 4.35, 5.2, 17, 18.2, 'metal', 0xa3a5a4);
  caja(5.4, 6.4, 4.35, 5.05, 17.1, 18.1, 'metal', 0x979998);
}
