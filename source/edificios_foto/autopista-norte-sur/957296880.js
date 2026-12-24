export const medidas = { ancho: 9.9, fondo: 25.0, alto: 8.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeceded, W2 = 0xdfe1e2, SIDE = 0xd6d7d6, ROOF = 0x9a9b98;
  const FR = 0xc3c7c8, GL = 0x8d9ca3, DK = 0x2b2d30, NAVY = 0x2b3a80;
  const X0 = 0.1, XM = 5.6, X1 = 9.88;
  const ZF = 0.22, ZC = 0.48;   // main volume: wall face / bottom of recesses
  const ZW = 0.8, ZWC = 1.08;   // right wing, set back

  // ---------- MAIN VOLUME (left, taller) ----------
  caja(X0, XM, 0, 6.3, ZC, 18.8, 'liso', SIDE);
  caja(X0, XM, 6.3, 7.3, ZC, 5.5, 'liso', W);
  techo(X0, XM, ZC, 5.5, 7.31, 'concreto', ROOF);
  techo(X0, XM, 5.5, 18.8, 6.31, 'concreto', ROOF);
  // front wall skin around the openings
  const s = (a, b, c, d) => caja(a, b, c, d, ZF, ZC, 'liso', W);
  s(X0, 0.9, 0, 2.9);
  s(2.9, XM, 0, 2.9);
  s(X0, XM, 2.9, 3.8);
  s(X0, 0.6, 3.8, 5.5);
  s(3.2, 4.2, 3.8, 5.5);
  s(4.2, 4.85, 3.8, 4.8);
  s(4.2, 4.85, 5.45, 5.5);
  s(4.85, XM, 3.8, 5.5);
  s(X0, XM, 5.5, 6.5);
  // projecting sign parapet
  caja(X0, XM + 0.06, 6.5, 7.8, 0.05, 0.5, 'liso', W);
  caja(X0, XM + 0.06, 7.8, 7.84, 0.03, 0.52, 'liso', W2);
  // side and rear parapets
  caja(X0, X0 + 0.15, 7.3, 7.8, 0.5, 5.5, 'liso', W);
  caja(XM - 0.15, XM, 7.3, 7.8, 0.5, 5.5, 'liso', W);
  caja(X0 + 0.15, XM - 0.15, 7.3, 7.8, 5.35, 5.5, 'liso', W);
  caja(X0, X0 + 0.15, 6.3, 6.6, 5.5, 18.8, 'liso', SIDE);
  caja(X0 + 0.15, XM, 6.3, 6.6, 18.65, 18.8, 'liso', SIDE);

  // main windows
  ventana('frente', 0.6, 3.2, 3.8, 5.5, ZC, {vidrio: GL, marco: FR, nx: 4, ny: 3, grosor: 0.06});
  caja(0.55, 3.25, 3.74, 3.8, ZF - 0.05, ZC, 'liso', W2);
  ventana('frente', 4.2, 4.85, 4.8, 5.45, ZC, {vidrio: 0x5d686d, marco: FR, nx: 1, ny: 2, grosor: 0.05});
  caja(4.16, 4.89, 4.75, 4.8, ZF - 0.04, ZC, 'liso', W2);

  // entrance
  ventana('frente', 0.9, 1.4, 0, 2.9, ZC, {vidrio: 0x55636a, marco: 0x4a4d50, nx: 1, ny: 3});
  ventana('frente', 1.4, 2.9, 0, 2.35, ZC, {vidrio: 0x252b30, marco: 0x3a3d40, nx: 2, ny: 1});
  ventana('frente', 1.4, 2.9, 2.35, 2.9, ZC, {vidrio: 0x3c464c, marco: 0x3a3d40, nx: 2, ny: 1});
  aviso('frente', 1.75, 2.15, 2.98, 3.15, ZF - 0.02, '67-23', {fondo: 0x30343a, tinta: 0xffffff});

  // Oncolife sign
  aviso('frente', 1.05, 5.55, 6.68, 7.65, 0.03, 'Oncolife IPS', {fondo: W, tinta: NAVY});
  // round logo
  const disc = (cx, cy, r, z, col) => {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', col);
    }
  };
  disc(0.61, 7.17, 0.43, 0.04, 0x8d98ae);
  disc(0.61, 7.17, 0.39, 0.03, 0xe3e6ea);
  disc(0.61, 7.36, 0.065, 0.02, NAVY);
  cuad([0.57, 7.02, 0.02], [0.65, 7.02, 0.02], [0.67, 7.28, 0.02], [0.55, 7.28, 0.02], 'liso', NAVY);
  cuad([0.57, 7.22, 0.02], [0.57, 7.28, 0.02], [0.38, 7.38, 0.02], [0.38, 7.33, 0.02], 'liso', NAVY);
  cuad([0.65, 7.22, 0.02], [0.65, 7.28, 0.02], [0.84, 7.38, 0.02], [0.84, 7.33, 0.02], 'liso', NAVY);
  pano('frente', 0.36, 0.86, 6.95, 7.0, 0.02, 'liso', NAVY);

  // ---------- RIGHT WING (lower, set back) ----------
  caja(XM, X1, 0, 6.0, ZWC, 24.75, 'liso', SIDE);
  techo(XM, X1, ZWC, 24.75, 6.01, 'concreto', ROOF);
  const w = (a, b, c, d) => caja(a, b, c, d, ZW, ZWC, 'liso', W);
  const wins = [[5.8, 6.7], [7.05, 7.95], [8.3, 9.2]];
  w(XM, X1, 5.55, 6.4);
  w(XM, X1, 3.0, 4.3);
  w(XM, 5.8, 4.3, 5.55);
  w(6.7, 7.05, 4.3, 5.55);
  w(7.95, 8.3, 4.3, 5.55);
  w(9.2, X1, 4.3, 5.55);
  for (const [a, b] of wins) {
    ventana('frente', a, b, 4.3, 5.55, ZWC, {vidrio: 0x98a3a5, marco: FR, nx: 1, ny: 1, grosor: 0.05});
    pano('frente', a + 0.06, b - 0.06, 5.22, 5.27, ZWC - 0.05, 'metal', FR);
    caja(a, b, 4.26, 4.31, ZW - 0.03, ZWC, 'liso', W2);
  }
  caja(XM, X1, 6.4, 6.44, ZW - 0.02, ZWC + 0.02, 'liso', W2);
  // wing parapets
  caja(X1 - 0.15, X1, 6.0, 6.4, ZWC, 24.75, 'liso', W2);
  caja(XM, X1 - 0.15, 6.0, 6.4, 24.6, 24.75, 'liso', W2);
  caja(XM, XM + 0.15, 6.0, 6.4, 18.8, 24.6, 'liso', W2);
  // black downpipe
  caja(8.08, 8.15, 3.3, 6.44, ZW - 0.07, ZW, 'metal', 0x2f3235);
  // wing ground floor
  w(XM, 5.85, 0, 3.0);
  w(9.65, X1, 0, 3.0);
  caja(5.85, 9.65, 0, 0.45, ZW + 0.05, ZWC, 'liso', 0xc9c5bb);
  rejilla(5.85, 9.65, 0.45, 3.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZWC, {vidrio: 0x5a6469, marco: 0x55585a, nx: 2, ny: 3});
    pano('frente', a0 + 0.1, a1 - 0.1, 0.55, 1.2, ZWC - 0.08, 'liso', 0xb98a4a);
  }, {margenX: 0, margenY: 0});
  // light canopy in front of the wing
  inclinado(XM, X1, 3.05, -0.45, 3.4, ZW, 'metal', 0xc4c8c8);
  caja(XM, X1, 2.97, 3.06, -0.48, -0.42, 'metal', 0x4a4d50);
  for (const x of [XM, 7.7, X1 - 0.06]) caja(x, x + 0.06, 2.97, 3.05, -0.45, ZW, 'metal', 0x4a4d50);

  // ---------- BLUE WATER TANK ----------
  const tx = 7.8, tz = 2.6, N = 14;
  caja(tx - 0.72, tx + 0.72, 6.0, 6.75, tz - 0.6, tz + 0.6, 'concreto', 0x8f8c84);
  const ring = (r0, y0, r1, y1, col) => {
    for (let i = 0; i < N; i++) {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      cuad([tx + r0 * Math.cos(a), y0, tz + r0 * Math.sin(a)],
           [tx + r0 * Math.cos(b), y0, tz + r0 * Math.sin(b)],
           [tx + r1 * Math.cos(b), y1, tz + r1 * Math.sin(b)],
           [tx + r1 * Math.cos(a), y1, tz + r1 * Math.sin(a)], 'liso', col);
    }
  };
  const B = 0x2467c4, B2 = 0x1b539f;
  ring(0.55, 6.75, 0.57, 7.15, B);
  ring(0.57, 7.15, 0.57, 7.22, B2);
  ring(0.57, 7.22, 0.57, 7.6, B);
  ring(0.57, 7.6, 0.57, 7.67, B2);
  ring(0.57, 7.67, 0.57, 8.0, B);
  ring(0.57, 8.0, 0.25, 8.2, B);
  ring(0.25, 8.2, 0.25, 8.32, B2);
  ring(0.25, 8.32, 0.02, 8.34, B);

  // ---------- REAR FACADES ----------
  for (const y of [1.0, 4.1]) {
    ventana('fondo', 0.8, 2.3, y, y + 1.4, 18.8, {vidrio: GL, marco: FR, nx: 2, ny: 1});
    ventana('fondo', 3.2, 4.7, y, y + 1.4, 18.8, {vidrio: GL, marco: FR, nx: 2, ny: 1});
    ventana('fondo', 6.2, 7.4, y, y + 1.4, 24.75, {vidrio: GL, marco: FR, nx: 2, ny: 1});
    ventana('fondo', 8.1, 9.3, y, y + 1.4, 24.75, {vidrio: GL, marco: FR, nx: 2, ny: 1});
    ventana('izq', 20.6, 22.6, y, y + 1.4, XM, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  }

  // ---------- BLACK STREET FENCE ----------
  const F0 = -1.2, F1 = -1.15, FH = 3.05, G0 = 1.0, G1 = 2.55;
  const posts = [X0, G0 - 0.08, G1, 4.3, 6.05, 7.8, X1 - 0.08];
  for (const x of posts) caja(x, x + 0.08, 0, FH + 0.05, F0 - 0.03, F1 + 0.03, 'metal', DK);
  caja(X0, X1, FH - 0.06, FH, F0, F1, 'metal', DK);
  const spans = [[X0, G0], [G1, X1]];
  for (const [a, b] of spans) {
    caja(a, b, 0, 1.15, F0, F1, 'metal', 0x36383b);
    for (let i = 0; i < 9; i++) {
      const y = 1.3 + i * 0.19;
      caja(a, b, y, y + 0.07, F0, F1, 'metal', DK);
    }
  }
  // gate leaf standing open
  caja(G0 - 0.05, G0, 0, 1.15, F1, 0.1, 'metal', 0x36383b);
  caja(G0 - 0.05, G0, 1.15, FH - 0.1, 0.04, 0.1, 'metal', DK);
  // side returns tying the fence to the building
  const ends = [[X0, X0 + 0.05, ZF], [X1 - 0.05, X1, ZW]];
  for (const [a, b, z] of ends) {
    caja(a, b, 0, 1.15, F1, z, 'metal', 0x36383b);
    caja(a, b, FH - 0.06, FH, F1, z, 'metal', DK);
  }
  for (let i = 0; i < 9; i++) {
    const y = 1.3 + i * 0.19;
    caja(G0 - 0.05, G0, y, y + 0.07, F1, 0.1, 'metal', DK);
    for (const [a, b, z] of ends) caja(a, b, y, y + 0.07, F1, z, 'metal', DK);
  }
}
