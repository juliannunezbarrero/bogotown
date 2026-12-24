export const medidas = { ancho: 9.7, fondo: 18.3, alto: 5.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1d20, NARANJA = 0xd8952f, MADERA = 0x6b4f38, OXIDO = 0x7a4a36;

  // wall with thickness towards the inside of the lot
  const muro = (xa, za, xb, zb, y0, y1, t, mat, col, tapa) => {
    const L = Math.hypot(xb - xa, zb - za);
    const nx = -(zb - za) / L * t, nz = (xb - xa) / L * t;
    const xc = xb + nx, zc = zb + nz, xd = xa + nx, zd = za + nz;
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
    cuad([xc, y0, zc], [xd, y0, zd], [xd, y1, zd], [xc, y1, zc], mat, col);
    cuad([xb, y0, zb], [xc, y0, zc], [xc, y1, zc], [xb, y1, zb], mat, col);
    cuad([xd, y0, zd], [xa, y0, za], [xa, y1, za], [xd, y1, zd], mat, col);
    cuad([xa, y1, za], [xb, y1, zb], [xc, y1, zc], [xd, y1, zd], mat, tapa || col);
  };

  // ---------- yard floor ----------
  cuad([0.5, 0.04, 0.85], [8.7, 0.04, 0.05], [9.68, 0.04, 0.52], [9.68, 0.04, 17.15], 'concreto', 0x8d857a);
  cuad([0.5, 0.04, 0.85], [9.68, 0.04, 17.15], [4.4, 0.04, 18.25], [0.03, 0.04, 18.25], 'concreto', 0x8d857a);

  // ---------- perimeter walls ----------
  const H = 2.7;
  muro(0.5, 0.86, 3.35, 0.58, 0, H, 0.2, 'ladrillo', 0xb8a59b, 0x8b7a70);
  muro(9.68, 0.95, 9.68, 17.18, 0, 2.6, 0.16, 'ladrillo', 0xa58d80);
  muro(9.68, 17.18, 4.4, 18.27, 0, 2.6, 0.16, 'ladrillo', 0x9c7f70);
  muro(4.4, 18.27, 0.03, 18.27, 0, 2.6, 0.16, 'ladrillo', 0x9c7f70);
  muro(0.03, 18.27, 0.52, 0.9, 0, 2.6, 0.16, 'ladrillo', 0xa58d80);

  // ---------- graffiti on the front wall ----------
  const zw = x => 0.86 - (x - 0.5) * (0.28 / 2.85);
  const P = (x, y, o) => [x, y, zw(x) - o];
  const mancha = (a, b, c, d, col, o) =>
    cuad(P(a[0], a[1], o), P(b[0], b[1], o), P(c[0], c[1], o), P(d[0], d[1], o), 'liso', col);
  const trazo = (pts, w, col, o) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const ux = -(b[1] - a[1]) / l * w / 2, uy = (b[0] - a[0]) / l * w / 2;
      mancha([a[0] - ux, a[1] - uy], [b[0] - ux, b[1] - uy], [b[0] + ux, b[1] + uy], [a[0] + ux, a[1] + uy], col, o);
    }
  };
  mancha([0.52, 0], [3.33, 0], [3.33, 0.38], [0.52, 0.45], 0x6e6058, 0.012);
  mancha([0.52, 2.2], [1.25, 2.12], [1.4, 2.68], [0.52, 2.68], 0xb9707a, 0.012);
  mancha([1.3, 2.2], [2.45, 2.1], [2.6, 2.5], [1.4, 2.62], 0x5b6f8e, 0.014);
  mancha([2.5, 2.25], [3.3, 2.3], [3.3, 2.62], [2.6, 2.66], 0xb8857f, 0.012);
  mancha([0.55, 0.75], [1.2, 0.55], [1.3, 1.95], [0.55, 1.85], 0xc5c1ca, 0.016);
  mancha([1.25, 0.65], [2.0, 0.6], [2.1, 1.9], [1.2, 2.0], 0xcfcbd0, 0.016);
  mancha([2.05, 0.7], [2.65, 0.8], [2.6, 1.9], [2.1, 1.85], 0xbfbcc6, 0.016);
  mancha([0.6, 0.5], [0.95, 0.5], [0.9, 0.72], [0.62, 0.75], 0xa9623f, 0.02);
  mancha([1.7, 0.45], [2.0, 0.42], [2.0, 0.6], [1.72, 0.64], 0xa9623f, 0.02);
  trazo([[0.55, 1.7], [0.8, 1.95], [0.95, 1.55], [1.2, 2.05], [1.3, 1.6], [1.55, 1.95], [1.75, 1.7], [2.0, 2.0], [2.2, 1.65], [2.6, 1.95]], 0.06, NEGRO, 0.026);
  trazo([[0.56, 0.75], [0.8, 0.95], [1.0, 0.58], [1.25, 0.9], [1.4, 0.6], [1.7, 0.85], [1.95, 0.58], [2.2, 0.9], [2.6, 0.75]], 0.06, NEGRO, 0.026);
  trazo([[0.75, 1.5], [0.7, 1.05], [1.05, 1.25], [0.75, 1.5]], 0.07, NEGRO, 0.03);
  trazo([[1.2, 0.95], [1.35, 1.6], [1.55, 0.95]], 0.07, NEGRO, 0.03);
  trazo([[1.75, 1.65], [1.75, 0.9]], 0.07, NEGRO, 0.03);
  trazo([[2.05, 1.6], [1.78, 1.25], [2.1, 0.9]], 0.07, NEGRO, 0.03);
  trazo([[2.5, 1.65], [2.25, 1.55], [2.45, 1.25], [2.25, 0.95]], 0.07, NEGRO, 0.03);
  // small face character
  const cara = [];
  for (let i = 0; i <= 10; i++) {
    const a = i / 10 * Math.PI * 2;
    cara.push([2.97 + 0.23 * Math.cos(a), 1.45 + 0.36 * Math.sin(a)]);
  }
  trazo(cara, 0.035, NEGRO, 0.028);
  trazo([[2.84, 1.32], [2.97, 1.24], [3.1, 1.34]], 0.03, NEGRO, 0.028);
  mancha([2.86, 1.5], [2.93, 1.5], [2.93, 1.6], [2.86, 1.6], NEGRO, 0.028);
  mancha([3.02, 1.5], [3.09, 1.5], [3.09, 1.6], [3.02, 1.6], NEGRO, 0.028);

  // ---------- gate piers with vertical lettering ----------
  caja(3.33, 3.68, 0, 2.5, 0.55, 0.85, 'concreto', 0xcac7c1);
  caja(3.68, 4.05, 0, 2.6, 0.55, 0.85, 'liso', NARANJA);
  caja(8.75, 9.55, 0, 2.65, 0.5, 0.95, 'liso', NARANJA);
  const vertical = (txt, a0, a1, yt, yb, p) => {
    const h = (yt - yb) / txt.length;
    for (let i = 0; i < txt.length; i++)
      aviso('frente', a0, a1, yt - (i + 1) * h, yt - i * h, p, txt[i], { fondo: NARANJA, tinta: 0x7c2f1d });
  };
  vertical('MATERIAL', 3.72, 4.01, 2.35, 0.45, 0.535);
  vertical('MATERIAL', 8.79, 9.12, 2.45, 0.4, 0.485);
  vertical('DEMOLICIONES', 9.17, 9.51, 2.55, 0.25, 0.485);

  // ---------- open steel gate leaves ----------
  const hoja = (xa, za, xb, zb) => {
    const L = Math.hypot(xb - xa, zb - za);
    const q = (s, y) => [xa + (xb - xa) * s / L, y, za + (zb - za) * s / L];
    const rect = (s0, s1, y0, y1, c) => cuad(q(s0, y0), q(s1, y0), q(s1, y1), q(s0, y1), 'metal', c);
    const y0 = 0.04, y1 = 2.4;
    rect(0, 0.07, y0, y1, NEGRO);
    rect(L - 0.07, L, y0, y1, NEGRO);
    [y0, 0.75, 1.5, y1 - 0.07].forEach(y => rect(0, L, y, y + 0.07, NEGRO));
    const n = Math.round(L / 0.11);
    for (let i = 1; i < n; i++) rect(i * L / n - 0.012, i * L / n + 0.012, y0, y1, 0x2a2a2d);
    for (let y = 0.2; y < 2.3; y += 0.16) rect(0, L, y, y + 0.015, 0x2a2a2d);
    cuad(q(0, 0.1), q(0.08, 0.1), q(L, 2.35), q(L - 0.08, 2.35), 'metal', NEGRO);
    cuad(q(L - 0.08, 0.1), q(L, 0.1), q(0.08, 2.35), q(0, 2.35), 'metal', NEGRO);
    // coiled wire on top
    const m = 12;
    for (let i = 0; i < m; i++) {
      const a = i * L / m, b = (i + 1) * L / m, c = (a + b) / 2;
      cuad(q(a, y1 - 0.02), q(a + 0.02, y1 - 0.02), q(c + 0.02, y1 + 0.2), q(c, y1 + 0.2), 'metal', 0x55555a);
      cuad(q(c, y1 + 0.2), q(c + 0.02, y1 + 0.2), q(b, y1 - 0.02), q(b - 0.02, y1 - 0.02), 'metal', 0x55555a);
    }
  };
  hoja(4.05, 0.7, 5.75, 2.1);
  hoja(8.75, 0.7, 7.6, 2.7);

  // ---------- main shed: low gable, blue sheeting on the left slope ----------
  const Z0 = 2.3, Z1 = 11, XL = 0.5, XR = 7.0, XC = 4.3, YL = 3.1, YC = 3.95, YR = 3.3;
  const N = 16;
  for (let i = 0; i < N; i++) {
    const a = Z0 + (Z1 - Z0) * i / N, b = Z0 + (Z1 - Z0) * (i + 1) / N;
    cuad([XL, YL, a], [XC, YC, a], [XC, YC, b], [XL, YL, b], 'metal', i % 2 ? 0x2f55a0 : 0x3c66b4);
    cuad([XC, YC, a], [XR, YR, a], [XR, YR, b], [XC, YC, b], 'metal', i % 2 ? 0x8a8b8b : 0x9b9c9a);
  }
  // trusses, fascia and posts
  [Z0, 5.2, 8.1, Z1 - 0.06].forEach(z => {
    cuad([XL, YL - 0.15, z], [XC, YC - 0.15, z], [XC, YC, z], [XL, YL, z], 'liso', 0x8c7358);
    cuad([XC, YC - 0.15, z], [XR, YR - 0.15, z], [XR, YR, z], [XC, YC, z], 'liso', 0x8c7358);
    caja(0.62, 0.76, 0, 3.08, z, z + 0.12, 'liso', MADERA);
    caja(4.23, 4.37, 0, 3.88, z, z + 0.12, 'liso', MADERA);
    caja(6.72, 6.86, 0, 3.3, z, z + 0.12, 'liso', MADERA);
    caja(0.62, 6.86, 2.85, 2.97, z + 0.01, z + 0.1, 'liso', MADERA);
    caja(2.4, 2.5, 2.9, 3.5, z + 0.01, z + 0.1, 'liso', MADERA);
    caja(5.6, 5.7, 2.9, 3.58, z + 0.01, z + 0.1, 'liso', MADERA);
  });
  // purlins
  [1.4, 2.4, 3.4].forEach(x => {
    const y = YL + (x - XL) * (YC - YL) / (XC - XL);
    caja(x - 0.04, x + 0.04, y - 0.1, y - 0.02, Z0, Z1, 'liso', MADERA);
  });
  [5.2, 6.1].forEach(x => {
    const y = YC - (x - XC) * (YC - YR) / (XR - XC);
    caja(x - 0.04, x + 0.04, y - 0.1, y - 0.02, Z0, Z1, 'liso', MADERA);
  });
  // loose items lying on the roof
  caja(3.5, 4.0, 3.7, 4.12, 3.1, 3.25, 'liso', OXIDO);
  cuad([4.6, 3.8, 6.5], [5.5, 3.6, 6.7], [5.3, 4.45, 7.1], [4.5, 4.6, 6.9], 'metal', 0x9aa0a3);
  caja(5.75, 5.9, 3.4, 4.2, 7.0, 7.1, 'metal', 0xb5b8b8);
  caja(6.1, 6.22, 3.35, 4.1, 7.0, 7.1, 'metal', 0x85898b);

  // ---------- second shed on the right: grey corrugated roof ----------
  const M = 14;
  for (let i = 0; i < M; i++) {
    const a = 6.6 + 3.0 * i / M, b = 6.6 + 3.0 * (i + 1) / M;
    inclinado(a, b, 3.42, 4.5, 4.05, 12, 'metal', i % 2 ? 0xa3a9aa : 0xbcc1c1);
    cuad([a, 3.42, 4.5], [b, 3.42, 4.5], [b, 4.05, 12], [a, 4.05, 12], 'metal', i % 2 ? 0xa3a9aa : 0xbcc1c1);
  }
  caja(6.6, 9.6, 3.28, 3.42, 4.5, 4.6, 'liso', MADERA);
  caja(9.36, 9.5, 0, 3.4, 4.5, 4.64, 'liso', MADERA);
  caja(9.36, 9.5, 0, 3.75, 8.2, 8.34, 'liso', MADERA);
  caja(6.72, 6.86, 0, 3.4, 4.5, 4.64, 'liso', MADERA);
  caja(8.0, 8.12, 0, 3.9, 10.8, 10.95, 'liso', MADERA);
  // tall posts by the right pier
  caja(8.85, 9.0, 0, 3.7, 1.3, 1.45, 'liso', 0x2c2825);
  caja(9.38, 9.48, 0, 3.9, 2.4, 2.5, 'liso', 0x3b3029);

  // ---------- enclosed back part of the sheds ----------
  caja(0.4, 6.7, 0, 3.0, 11, 12, 'metal', 0x6b615a);
  caja(6.7, 9.5, 0, 3.9, 11, 12, 'metal', 0x77706a);
  techo(0.4, 6.7, 11, 12, 3.01, 'metal', 0x85807a);
  ventana('frente', 4.7, 6.3, 1.0, 2.2, 11, { vidrio: 0x3a464c, marco: 0xd5d2c8, nx: 3, ny: 1 });
  ventana('frente', 7.2, 8.8, 1.0, 2.2, 11, { vidrio: 0x3a464c, marco: 0x8c4a38, nx: 2, ny: 2 });
  pano('frente', 3.1, 4.0, 0.04, 2.1, 10.97, 'liso', 0x5d3b2c);

  // ---------- two-storey shack at the back, patchwork of recovered windows ----------
  caja(0.8, 4.0, 0, 5.3, 12, 16, 'liso', OXIDO);
  caja(0.65, 4.15, 5.3, 5.42, 11.85, 16.15, 'metal', 0x6d4539);
  rejilla(1.0, 3.8, 3.2, 5.15, 4, 2, (a0, a1, y0, y1, i, j) => {
    if ((i + j) % 3 === 0) pano('frente', a0, a1, y0, y1, 11.97, 'liso', 0xd2d3cf);
    else ventana('frente', a0, a1, y0, y1, 12, { vidrio: 0x34414a, marco: 0x8a4334, grosor: 0.06 });
  }, { margenX: 0.04, margenY: 0.04 });
  ventana('izq', 13, 14.4, 3.6, 4.8, 0.8, { vidrio: 0x34414a, marco: 0x8a4334, nx: 2 });
  ventana('der', 13, 14.4, 3.6, 4.8, 4.0, { vidrio: 0x34414a, marco: 0x8a4334, nx: 2 });
  ventana('fondo', 1.6, 3.2, 3.6, 4.8, 16, { vidrio: 0x34414a, marco: 0x8a4334, nx: 2 });

  // rear store clad in upright metal sheets
  caja(5.2, 9.4, 0, 4.7, 14, 16.6, 'metal', 0x7d7f7c);
  for (let i = 0; i < 8; i++) {
    const a = 5.2 + i * 0.525;
    pano('frente', a + 0.02, a + 0.5, 0.1, 4.68, 13.98, 'metal', [0x8f9490, 0x6f625a, 0xa2a5a1, 0x7c817f][i % 4]);
  }
  caja(5.1, 9.5, 4.7, 4.78, 13.9, 16.7, 'metal', 0x8a8d8b);

  // ---------- salvaged material stacked in the yard ----------
  for (let i = 0; i < 9; i++)
    caja(4.5 + (i % 2) * 0.06, 6.0 - (i % 3) * 0.08, i * 0.2, i * 0.2 + 0.2, 4.0, 5.8, 'liso', [0x7a5238, 0x60412e, 0x8d6748][i % 3]);
  for (let i = 0; i < 6; i++)
    caja(0.9, 3.4 - (i % 2) * 0.15, i * 0.3, i * 0.3 + 0.3, 3.2, 6.5, 'liso', i % 2 ? 0x6a4d39 : 0x84654c);
  for (let i = 0; i < 5; i++) {
    const z = 3.2 + i * 0.35;
    cuad([8.3, 0.04, z], [9.2, 0.04, z + 0.1], [9.35, 2.2, z + 0.3], [8.45, 2.2, z + 0.2],
      'liso', [0xa9aaa5, 0x5f4636, 0x7e8a8d, 0x8c6a4c, 0xc1beb4][i]);
  }
  caja(6.9, 7.8, 0, 1.0, 5.4, 6.4, 'liso', 0x9a9c9b);
  cuad([6.9, 0.04, 5.0], [7.7, 0.04, 4.9], [7.7, 1.25, 5.4], [6.9, 1.25, 5.4], 'liso', 0x2b2c2e);
}
