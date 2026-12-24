export const medidas = { ancho: 97.2, fondo: 126.1, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb58259, BR2 = 0x8c6248, BW = 0xad7448, MOL = 0x75614f, OSC = 0x574a41,
        TEJA = 0xab5b42, MAD = 0x6b432c, VID = 0x3a4348, PIE = 0x8d7c6b, BLANCO = 0xd9d8d2;

  // ---------- helpers ----------
  const pt = (c, a, y, p, o) => c === 'frente' ? [a, y, p - o] : c === 'fondo' ? [a, y, p + o]
    : c === 'izq' ? [p - o, y, a] : [p + o, y, a];
  const rect = (c, a0, a1, y0, y1, p, o, m, col) =>
    cuad(pt(c, a0, y0, p, o), pt(c, a1, y0, p, o), pt(c, a1, y1, p, o), pt(c, a0, y1, p, o), m, col);
  const tri = (a, b, c, m, col) =>
    cuad(a, b, c, [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2], m, col);

  // round-arched stained glass window
  function arco(c, ce, y0, ys, w, p) {
    const r = w / 2, n = 6, R = r + 0.17;
    rect(c, ce - r, ce + r, y0, ys, p, 0.05, 'vidrio', 0x4d5c38);
    rect(c, ce - r * 0.5, ce + r * 0.5, y0 + 0.08, ys + r * 0.6, p, 0.07, 'vidrio', 0x2d3160);
    for (let i = 0; i < n; i += 2) {
      const q = k => pt(c, ce + r * Math.cos(Math.PI * k / n), ys + r * Math.sin(Math.PI * k / n), p, 0.05);
      cuad(pt(c, ce, ys, p, 0.05), q(i), q(i + 1), q(i + 2), 'vidrio', 0x4d5c38);
    }
    for (let i = 0; i < n; i++) {
      const q = (k, s) => pt(c, ce + s * Math.cos(Math.PI * k / n), ys + s * Math.sin(Math.PI * k / n), p, 0.1);
      cuad(q(i, r), q(i, R), q(i + 1, R), q(i + 1, r), 'liso', MOL);
    }
    rect(c, ce - R, ce + R, y0 - 0.16, y0, p, 0.1, 'concreto', PIE);
  }
  const par = (c, ce, y0, ys, w, p) => { arco(c, ce - 0.52, y0, ys, w, p); arco(c, ce + 0.52, y0, ys, w, p); };

  // dark brick courses
  function franjas(c, a0, a1, y0, y1, p) {
    for (let y = y0; y + 0.22 <= y1; y += 0.75) rect(c, a0, a1, y, y + 0.22, p, 0.02, 'ladrillo', BR2);
  }

  // roof with ridge along x or z; h0/h1 = hip lengths (0 = gable)
  function tejado(x0, x1, z0, z1, y, yr, eje, h0, h1) {
    if (eje === 'x') {
      const zm = (z0 + z1) / 2, A = [x0 + h0, yr, zm], B = [x1 - h1, yr, zm];
      cuad([x0, y, z0], [x1, y, z0], B, A, 'ladrillo', TEJA);
      cuad([x0, y, z1], [x1, y, z1], B, A, 'ladrillo', TEJA);
      tri([x0, y, z0], A, [x0, y, z1], 'ladrillo', h0 ? TEJA : BW);
      tri([x1, y, z0], B, [x1, y, z1], 'ladrillo', h1 ? TEJA : BW);
    } else {
      const xm = (x0 + x1) / 2, A = [xm, yr, z0 + h0], B = [xm, yr, z1 - h1];
      cuad([x0, y, z0], [x0, y, z1], B, A, 'ladrillo', TEJA);
      cuad([x1, y, z0], [x1, y, z1], B, A, 'ladrillo', TEJA);
      tri([x0, y, z0], A, [x1, y, z0], 'ladrillo', h0 ? TEJA : BW);
      tri([x0, y, z1], B, [x1, y, z1], 'ladrillo', h1 ? TEJA : BW);
    }
  }
  const vent = (c, a, y0, y1, p, w) =>
    ventana(c, a - w / 2, a + w / 2, y0, y1, p, { vidrio: VID, marco: MAD, grosor: 0.12, saliente: 0.08, nx: 2, ny: 3 });

  // ================= CHURCH =================
  // nave
  caja(1.2, 29.5, 0, 8, 63.2, 73.8, 'ladrillo', BR);
  franjas('frente', 1.2, 29.5, 0.6, 7.3, 63.2);
  franjas('fondo', 1.2, 29.5, 0.6, 7.3, 73.8);
  franjas('izq', 63.2, 73.8, 0.6, 7.3, 1.2);
  franjas('der', 63.2, 73.8, 6.6, 7.3, 29.5);
  caja(1.0, 29.7, 7.35, 7.65, 63.0, 74.0, 'concreto', MOL);
  caja(0.9, 29.8, 7.65, 8.0, 62.85, 74.05, 'concreto', MOL);
  caja(1.5, 29.8, 8.0, 8.1, 62.8, 74.08, 'liso', 0xa65f42);
  tejado(1.5, 29.85, 62.75, 74.08, 8.1, 10.4, 'x', 0.05, 5);

  // raised gable at the left end
  {
    const f = [[63.1, 8.0], [63.1, 8.6], [68.5, 11.3], [73.9, 8.6], [73.9, 8.0]];
    for (const x of [0.95, 1.55]) {
      cuad([x, 8, 63.1], [x, 8.6, 63.1], [x, 11.3, 68.5], [x, 8, 68.5], 'ladrillo', BR);
      cuad([x, 8, 73.9], [x, 8.6, 73.9], [x, 11.3, 68.5], [x, 8, 68.5], 'ladrillo', BR);
    }
    for (let i = 0; i < 4; i++)
      cuad([0.95, f[i][1], f[i][0]], [1.55, f[i][1], f[i][0]], [1.55, f[i + 1][1], f[i + 1][0]], [0.95, f[i + 1][1], f[i + 1][0]], 'concreto', MOL);
    caja(1.0, 1.5, 11.2, 12.0, 68.4, 68.6, 'concreto', PIE);
    caja(1.15, 1.35, 11.6, 11.75, 68.1, 68.9, 'concreto', PIE);
  }
  // portal on the left end
  rect('izq', 68.0, 70.6, 0, 3.3, 1.2, 0.06, 'concreto', PIE);
  rect('izq', 68.35, 70.25, 0, 2.95, 1.2, 0.1, 'liso', MAD);
  par('izq', 69.3, 4.3, 5.9, 0.75, 1.2);

  // five nave bays with buttresses
  const paso = 3.5;
  for (let i = 0; i < 5; i++) {
    par('frente', 6 + paso * (i + 0.5), 3.4, 5.15, 0.76, 63.2);
    par('fondo', 6 + paso * (i + 0.5), 3.4, 5.15, 0.76, 73.8);
  }
  for (let i = 0; i <= 5; i++) {
    const x = Math.min(6.35 + paso * i, 23.15);
    caja(x - 0.33, x + 0.33, 0, 5.75, 62.75, 63.25, 'ladrillo', BR);
    for (let y = 0.6; y < 5.4; y += 0.75) rect('frente', x - 0.33, x + 0.33, y, y + 0.22, 62.75, 0.02, 'ladrillo', BR2);
    caja(x - 0.38, x + 0.38, 5.75, 5.95, 62.68, 63.25, 'concreto', PIE);
    inclinado(x - 0.38, x + 0.38, 5.95, 62.68, 6.5, 63.18, 'concreto', PIE);
    caja(x - 0.42, x + 0.42, 2.5, 2.8, 62.6, 63.2, 'concreto', PIE);
  }

  // left low block
  caja(0.45, 6, 0, 5.9, 61.05, 66, 'ladrillo', BR);
  franjas('frente', 0.45, 6, 0.6, 5.2, 61.05);
  franjas('izq', 61.05, 66, 0.6, 5.2, 0.45);
  franjas('der', 61.05, 63.2, 0.6, 5.2, 6);
  caja(0.3, 6.15, 5.3, 5.55, 60.9, 66.1, 'concreto', MOL);
  caja(0.18, 6.27, 5.55, 5.95, 60.78, 66.2, 'concreto', MOL);
  par('frente', 3.4, 2.8, 4.15, 0.8, 61.05);
  par('izq', 63.6, 2.8, 4.15, 0.8, 0.45);
  arco('der', 61.85, 2.9, 4.1, 0.5, 6);
  arco('der', 62.6, 2.9, 4.1, 0.5, 6);

  // right low block
  caja(23.5, 32.4, 0, 5.9, 61.05, 73.8, 'ladrillo', BR);
  franjas('frente', 23.5, 32.4, 0.6, 5.2, 61.05);
  franjas('izq', 61.05, 63.2, 0.6, 5.2, 23.5);
  franjas('fondo', 29.5, 32.4, 0.6, 5.2, 73.8);
  caja(23.35, 32.5, 5.3, 5.55, 60.9, 73.9, 'concreto', MOL);
  caja(23.23, 32.55, 5.55, 5.9, 60.78, 74.0, 'concreto', MOL);
  caja(23.5, 32.4, 5.9, 6.45, 61.05, 61.35, 'ladrillo', BR);
  caja(23.5, 23.8, 5.9, 6.45, 61.35, 63.2, 'ladrillo', BR);
  caja(32.1, 32.4, 5.9, 6.45, 61.35, 73.8, 'ladrillo', BR);
  caja(23.42, 32.48, 6.45, 6.6, 60.98, 61.42, 'concreto', MOL);
  caja(23.42, 23.88, 6.45, 6.6, 61.42, 63.2, 'concreto', MOL);
  caja(32.02, 32.48, 6.45, 6.6, 61.42, 73.85, 'concreto', MOL);
  for (const x of [23.75, 28.2, 32.1]) {
    caja(x - 0.3, x + 0.3, 5.9, 6.75, 60.95, 61.5, 'ladrillo', BR2);
    caja(x - 0.36, x + 0.36, 6.75, 6.92, 60.89, 61.56, 'concreto', MOL);
  }
  par('frente', 26.0, 2.8, 4.15, 0.8, 61.05);
  par('frente', 30.2, 2.8, 4.15, 0.8, 61.05);
  arco('izq', 61.8, 2.8, 4.1, 0.55, 23.5);
  arco('izq', 62.6, 2.8, 4.1, 0.55, 23.5);

  // bell tower with statue
  {
    const x0 = 26, x1 = 29, z0 = 69.6, z1 = 72.6, xm = 27.5, zm = 71.1;
    caja(x0, x1, 5.9, 12.7, z0, z1, 'ladrillo', BR);
    const caras = [['frente', z0, xm], ['fondo', z1, xm], ['izq', x0, zm], ['der', x1, zm]];
    for (const [c, p, m] of caras) {
      franjas(c, m - 1.5, m + 1.5, 8.1, 12.5, p);
      arco(c, m - 0.42, 9.9, 11.2, 0.55, p);
      arco(c, m + 0.42, 9.9, 11.2, 0.55, p);
      rect(c, m - 0.22, m + 0.22, 11.85, 12.25, p, 0.06, 'vidrio', VID);
    }
    caja(x0 - 0.15, x1 + 0.15, 9.45, 9.65, z0 - 0.15, z1 + 0.15, 'concreto', MOL);
    caja(x0 - 0.2, x1 + 0.2, 12.5, 12.75, z0 - 0.2, z1 + 0.2, 'concreto', MOL);
    caja(x0 - 0.45, x1 + 0.45, 12.75, 13.05, z0 - 0.45, z1 + 0.45, 'concreto', OSC);
    caja(x0 + 0.05, x1 - 0.05, 13.05, 13.6, z0 + 0.05, z1 - 0.05, 'ladrillo', BR2);
    for (const x of [x0 + 0.35, x1 - 0.35]) for (const z of [z0 + 0.35, z1 - 0.35])
      caja(x - 0.35, x + 0.35, 13.05, 13.85, z - 0.35, z + 0.35, 'concreto', MOL);
    caja(xm - 0.7, xm + 0.7, 13.6, 14.5, zm - 0.7, zm + 0.7, 'ladrillo', BR2);
    caja(xm - 0.82, xm + 0.82, 14.5, 14.7, zm - 0.82, zm + 0.82, 'concreto', MOL);
    caja(xm - 0.36, xm + 0.36, 14.7, 15.6, zm - 0.3, zm + 0.3, 'liso', BLANCO);
    caja(xm - 0.3, xm + 0.3, 15.6, 16.35, zm - 0.24, zm + 0.24, 'liso', BLANCO);
    caja(xm - 0.75, xm - 0.28, 15.75, 15.9, zm - 0.12, zm + 0.12, 'liso', BLANCO);
    caja(xm - 0.15, xm + 0.15, 16.35, 16.8, zm - 0.15, zm + 0.15, 'liso', BLANCO);
    caja(xm + 0.58, xm + 0.63, 14.7, 18.4, zm - 0.03, zm + 0.03, 'metal', 0x777777);
  }

  // ================= LINK between church and wing =================
  caja(32.4, 42, 0, 6.8, 62.3, 73.7, 'ladrillo', BW);
  caja(32.4, 42, 6.5, 6.8, 62.1, 73.9, 'concreto', MOL);
  tejado(32.4, 42.5, 62.0, 74.0, 6.8, 9.0, 'x', 3, 0);
  caja(32.6, 37.2, 0, 6.9, 61.5, 68, 'ladrillo', BW);
  caja(32.5, 37.35, 6.6, 6.95, 61.3, 68, 'concreto', MOL);
  tejado(32.45, 37.45, 61.2, 68.2, 6.95, 9.4, 'z', 3.4, 3.4);
  for (const [x, z] of [[33.3, 61.5], [36.6, 61.5], [40.2, 62.3]]) {
    caja(x - 0.35, x + 0.35, 0, 4.6, z - 0.45, z, 'ladrillo', BW);
    inclinado(x - 0.4, x + 0.4, 4.6, z - 0.5, 5.4, z - 0.01, 'concreto', PIE);
  }
  vent('frente', 34.95, 1.0, 3.0, 61.5, 1.4);
  vent('frente', 38.6, 1.0, 3.0, 62.3, 1.4);
  for (const x of [34.5, 37.2]) vent('fondo', x, 1.0, 3.0, 73.7, 1.4);

  // ================= LONG TWO-STOREY WING (slightly oblique sides) =================
  const ZF = 1.15, ZB = 61.4;
  const lx = (s, z, o) => s === 0 ? 43.75 - 0.0313 * z - o : 60.03 - 0.0482 * z + o;
  const wq = (s, z0, z1, y0, y1, o, m, col) =>
    cuad([lx(s, z0, o), y0, z0], [lx(s, z1, o), y0, z1], [lx(s, z1, o), y1, z1], [lx(s, z0, o), y1, z0], m, col);
  caja(44, 57, 0, 7.9, 1.3, 61.4, 'ladrillo', BW);
  const xa = lx(0, ZF, 0), xb = lx(1, ZF, 0);
  pano('frente', xa, xb, 0, 8, ZF, 'ladrillo', BW);
  const sv = [6.4, 11.1, 13.5, 18.3, 23.3, 25.9, 31.5, 36.4, 41.5, 46.6, 51.8, 57];
  for (let s = 0; s < 2; s++) {
    wq(s, ZF, ZB, 0, 8, 0, 'ladrillo', BW);
    wq(s, ZF, ZB, 0, 0.6, 0.06, 'concreto', OSC);
    wq(s, ZF, ZB, 3.55, 3.75, 0.06, 'concreto', OSC);
    wq(s, ZF, ZB, 6.7, 8, 0.05, 'liso', OSC);
    wq(s, ZF, ZB, 7.75, 8, 0.2, 'liso', 0x40362f);
    for (const d of sv) {
      const z = ZF + d;
      for (const [y0, y1] of [[1.0, 3.1], [4.3, 6.5]]) {
        const w = 0.92;
        wq(s, z - w, z + w, y0, y1, 0.05, 'liso', MAD);
        wq(s, z - w + 0.13, z + w - 0.13, y0 + 0.12, y1 - 0.12, 0.08, 'vidrio', VID);
        wq(s, z - 0.07, z + 0.07, y0, y1, 0.1, 'liso', MAD);
        for (const zz of [z - 0.42, z + 0.42]) wq(s, zz - 0.025, zz + 0.025, y0, y1, 0.1, 'liso', MAD);
        for (const f of [0.36, 0.68]) wq(s, z - w, z + w, y0 + (y1 - y0) * f - 0.03, y0 + (y1 - y0) * f + 0.03, 0.1, 'liso', MAD);
        wq(s, z - w - 0.12, z + w + 0.12, y0 - 0.17, y0, 0.12, 'concreto', OSC);
      }
    }
    for (const d of [9, 21, 28.8, 39, 49.2]) wq(s, ZF + d - 0.07, ZF + d + 0.07, 0, 7.9, 0.12, 'metal', 0x5e5148);
    // corner quoins
    for (let i = 0; i < 11; i++) {
      const l = i % 2 ? 0.55 : 0.95, y = 0.62 + i * 0.56;
      wq(s, ZF, ZF + l, y, y + 0.5, 0.07, 'liso', OSC);
      if (s === 0) rect('frente', xa - 0.06, xa + l, y, y + 0.5, ZF, 0.07, 'liso', OSC);
      else rect('frente', xb - l, xb + 0.06, y, y + 0.5, ZF, 0.07, 'liso', OSC);
    }
  }
  // end facade
  rect('frente', xa, xb, 0, 0.6, ZF, 0.06, 'concreto', OSC);
  rect('frente', xa, xb, 3.55, 3.75, ZF, 0.06, 'concreto', OSC);
  rect('frente', xa, xb, 6.7, 8, ZF, 0.05, 'liso', OSC);
  rect('frente', xa - 0.15, xb + 0.15, 7.75, 8, ZF, 0.2, 'liso', 0x40362f);
  for (const x of [46.7, 51.9, 57.1]) {
    vent('frente', x, 4.3, 6.5, ZF, 2.0);
    rect('frente', x - 1.12, x + 1.12, 4.12, 4.3, ZF, 0.12, 'concreto', OSC);
    if (x !== 51.9) vent('frente', x, 1.0, 3.1, ZF, 2.0);
  }
  rect('frente', 50.7, 53.1, 0, 3.2, ZF, 0.09, 'concreto', OSC);
  rect('frente', 50.95, 52.85, 0, 2.4, ZF, 0.12, 'liso', MAD);
  rect('frente', 50.95, 52.85, 2.5, 3.05, ZF, 0.12, 'vidrio', VID);
  for (const x of [49.3, 54.5]) rect('frente', x - 0.12, x + 0.12, 0.6, 6.7, ZF, 0.07, 'liso', OSC);
  caja(49.75, 49.87, 0.6, 7.8, ZF - 0.16, ZF, 'metal', 0xb9b6b0);

  // wing roof: hipped at the street end, runs into the cross bar
  {
    const zf = 0.92, yr = 10.9, y = 8;
    const L0 = [lx(0, zf, 0.28), y, zf], R0 = [lx(1, zf, 0.28), y, zf];
    const L1 = [lx(0, ZB, 0.28), y, ZB], R1 = [lx(1, ZB, 0.28), y, ZB];
    const A = [(L0[0] + R0[0]) / 2, yr, 8.6], B = [(L1[0] + R1[0]) / 2, yr, 67.55];
    cuad(L0, L1, B, A, 'ladrillo', TEJA);
    cuad(R0, R1, B, A, 'ladrillo', TEJA);
    tri(L0, A, R0, 'ladrillo', TEJA);
    caja(44.2, 47.4, 8, 9.9, 54.5, 58.5, 'liso', OSC);
    tejado(44, 47.6, 54.3, 58.7, 9.9, 10.6, 'z', 1.5, 1.5);
  }

  // ================= CROSS BAR =================
  caja(41.9, 75.4, 0, 8, 61.3, 73.8, 'ladrillo', BW);
  pano('frente', 57.4, 75.4, 6.7, 8, 61.25, 'liso', OSC);
  pano('fondo', 41.9, 75.4, 6.7, 8, 73.85, 'liso', OSC);
  pano('der', 61.3, 73.8, 6.7, 8, 75.45, 'liso', OSC);
  pano('izq', 61.3, 73.8, 6.7, 8, 41.85, 'liso', OSC);
  tejado(41.65, 75.6, 61.05, 74.05, 8, 10.9, 'x', 6, 6);
  for (let i = 0; i < 4; i++) for (const [y0, y1] of [[1.0, 3.1], [4.3, 6.5]])
    vent('frente', 60.2 + i * 4.3, y0, y1, 61.3, 1.84);
  for (let i = 0; i < 4; i++) for (const [y0, y1] of [[1.0, 3.1], [4.3, 6.5]])
    vent('fondo', 51.6 + i * 5, y0, y1, 73.8, 1.84);
  for (const z of [64.4, 67.5, 70.6]) vent('der', z, 4.6, 6.5, 75.4, 1.6);

  // low wedge-shaped annex on the right
  {
    const h = 4.2, a = [75.4, 61.3], b = [95.4, 61.3], c = [75.4, 73.7];
    const w = (p, q, y0, y1, m, col) => cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], m, col);
    w(a, b, 0, h, 'ladrillo', BW);
    w(b, c, 0, h, 'ladrillo', BW);
    tri([a[0], h - 0.15, a[1]], [b[0], h - 0.15, b[1]], [c[0], h - 0.15, c[1]], 'concreto', 0x8b8178);
    pano('frente', 75.4, 95.3, h - 0.4, h, 61.24, 'concreto', OSC);
    for (let i = 0; i < 4; i++) vent('frente', 78 + i * 4.2, 1.0, 3.1, 61.3, 1.84);
  }

  // ================= REAR WINGS =================
  caja(39.1, 48.9, 0, 8, 73.8, 120.3, 'ladrillo', BW);
  pano('izq', 74.1, 120.3, 6.7, 8, 39.05, 'liso', OSC);
  pano('der', 74.1, 120.3, 6.7, 8, 48.95, 'liso', OSC);
  pano('fondo', 39.1, 48.9, 6.7, 8, 120.35, 'liso', OSC);
  tejado(38.87, 49.13, 67.5, 120.55, 8, 10.4, 'z', 0.05, 5);
  for (let i = 0; i < 9; i++) for (const [y0, y1] of [[1.0, 3.1], [4.3, 6.5]]) {
    vent('izq', 77 + i * 5, y0, y1, 39.1, 1.84);
    vent('der', 77 + i * 5, y0, y1, 48.9, 1.84);
  }
  for (const x of [41.6, 46.4]) for (const [y0, y1] of [[1.0, 3.1], [4.3, 6.5]]) vent('fondo', x, y0, y1, 120.3, 1.84);

  caja(71.6, 75.3, 0, 6.4, 73.8, 89.6, 'ladrillo', BW);
  pano('der', 74.1, 89.6, 5.6, 6.4, 75.35, 'liso', OSC);
  tejado(71.45, 75.5, 73.8, 89.8, 6.4, 7.6, 'z', 0, 2);
  for (let i = 0; i < 3; i++) {
    vent('der', 77 + i * 4.8, 1.2, 3.2, 75.3, 1.7);
    vent('izq', 77 + i * 4.8, 1.2, 3.2, 71.6, 1.7);
  }
  caja(73.5, 75.3, 0, 3.4, 89.6, 104, 'ladrillo', BW);
  caja(73.42, 75.4, 3.4, 3.6, 89.6, 104.1, 'concreto', OSC);
}
