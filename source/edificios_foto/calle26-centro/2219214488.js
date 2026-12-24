export const medidas = { ancho: 14.7, fondo: 33.9, alto: 7.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e4dc, GRIS = 0x8f8b84, OSCURO = 0x2b2a30, TEJA = 0x9a9c9b;
  const AZUL = 0x5f86b5, VID = 0x4a5a66, H = 4.3;

  // ---------- Street wall and low front building ----------
  caja(0.5, 13.5, 0, H, 0, 0.3, 'ladrillo', 0x3a3535);
  caja(0.5, 13.5, 0, 3.5, 0.3, 4.9, 'ladrillo', 0x8a6a58);
  caja(0.5, 13.5, H, H + 0.08, 0, 0.34, 'concreto', 0x77736d);
  caja(0.5, 13.5, 0, 0.22, -0.05, 0, 'concreto', 0xa39c90);
  inclinado(0.5, 13.5, 4.0, 0.3, 3.55, 4.9, 'metal', TEJA);
  cuad([0.5, 3.5, 0.3], [0.5, 4.0, 0.3], [0.5, 3.55, 4.9], [0.5, 3.5, 4.9], 'ladrillo', 0x8a6a58);
  cuad([13.5, 3.5, 0.3], [13.5, 4.0, 0.3], [13.5, 3.55, 4.9], [13.5, 3.5, 4.9], 'ladrillo', 0x8a6a58);
  for (let x = 1.3; x < 13.4; x += 1.2) {
    cuad([x, 4.03, 0.3], [x + 0.06, 4.03, 0.3], [x + 0.06, 3.58, 4.9], [x, 3.58, 4.9], 'metal', 0x7f8282);
  }

  // ---------- Mural ----------
  const q = (n, c, a, b, d, e) => {
    const z = -0.008 * n - 0.004;
    cuad([a[0], a[1], z], [b[0], b[1], z], [d[0], d[1], z], [e[0], e[1], z], 'liso', c);
  };
  const disco = (n, c, cx, cy, rx, ry) => {
    const p = [];
    for (let i = 0; i < 12; i++) {
      const t = i * Math.PI / 6;
      p.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    for (let i = 1; i < 11; i += 2) q(n, c, p[0], p[i], p[i + 1], p[(i + 2) % 12]);
  };
  const trazo = (n, c, pts, w) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const ux = -dy / l * w / 2, uy = dx / l * w / 2;
      q(n, c, [a[0] + ux, a[1] + uy], [b[0] + ux, b[1] + uy], [b[0] - ux, b[1] - uy], [a[0] - ux, a[1] - uy]);
    }
  };
  q(0, OSCURO, [0.5, 0.22], [12.3, 0.22], [12.3, 4.2], [0.5, 4.2]);
  // left: blue and teal section
  q(1, 0x2f4668, [0.5, 0.25], [4.4, 0.25], [3.6, 2.7], [0.5, 3.1]);
  q(1, 0x3c7f7c, [0.5, 3.1], [2.8, 2.8], [2.4, 4.1], [0.5, 4.1]);
  disco(2, 0xcdbf9f, 1.35, 2.05, 0.62, 0.8);
  disco(3, 0x27242b, 1.1, 2.2, 0.17, 0.2);
  disco(3, 0x27242b, 1.62, 2.2, 0.17, 0.2);
  trazo(3, 0x4b3e3c, [[1.05, 1.6], [1.35, 1.5], [1.65, 1.6]], 0.1);
  for (let i = 0; i < 6; i++) {
    const x = 0.7 + i * 0.6;
    trazo(3, i % 2 ? 0x7fa6cf : 0xb9cfe0, [[x, 0.45], [x + 0.35, 0.8], [x + 0.2, 1.15], [x + 0.75, 1.4]], 0.11);
  }
  trazo(3, 0x6fb0b4, [[2.2, 1.7], [2.7, 2.4], [3.3, 2.3], [3.7, 2.9]], 0.18);
  // centre: pink, white and grey lettering
  q(1, 0x4d3a4c, [3.9, 0.6], [11.3, 0.55], [10.2, 2.4], [5.0, 3.2]);
  q(2, 0xd9c3c8, [4.0, 1.0], [5.0, 0.8], [6.1, 3.0], [5.3, 3.3]);
  q(2, 0xb98797, [5.2, 0.9], [6.4, 1.1], [7.4, 2.6], [6.1, 3.0]);
  q(3, 0xe9e2df, [5.4, 2.7], [7.6, 2.0], [8.3, 1.4], [6.0, 3.3]);
  q(2, 0x7d4f58, [6.7, 0.8], [7.8, 0.9], [7.7, 2.0], [7.0, 2.3]);
  q(3, 0xd8b5c4, [7.8, 0.8], [8.6, 0.8], [9.4, 2.3], [8.9, 2.5]);
  q(3, 0xa987ad, [8.8, 1.4], [10.2, 0.9], [11.7, 1.8], [10.1, 1.7]);
  q(2, 0xe3d8dc, [9.7, 0.7], [10.3, 0.6], [10.8, 2.0], [10.3, 2.1]);
  q(2, 0x87a36a, [10.9, 0.6], [11.9, 0.8], [12.1, 1.5], [11.2, 1.2]);
  trazo(4, 0xf4f0ec, [[3.6, 1.1], [4.5, 1.5], [5.3, 2.6], [6.4, 2.9], [7.3, 2.0], [8.5, 1.6], [9.4, 2.3]], 0.09);
  trazo(4, 0xf4f0ec, [[4.8, 0.7], [6.0, 0.95], [6.7, 1.7], [7.6, 1.0], [8.9, 1.1], [10.3, 1.7], [11.6, 1.3]], 0.08);
  trazo(4, 0x232028, [[5.0, 1.0], [5.8, 2.3], [6.8, 2.2], [7.5, 1.4]], 0.08);
  // small tags
  for (let i = 0; i < 5; i++) {
    const x = 7.1 + i * 0.38;
    trazo(5, 0x6759b8, [[x, 0.4], [x + 0.1, 0.8], [x + 0.22, 0.45], [x + 0.36, 0.78]], 0.09);
    const u = 5.7 + i * 0.3;
    trazo(5, 0xc6a184, [[u, 3.4], [u + 0.08, 3.75], [u + 0.18, 3.45], [u + 0.28, 3.72]], 0.07);
  }
  for (let i = 0; i < 4; i++) {
    const x = 8.0 + i * 0.25;
    trazo(5, 0xe8e6ea, [[x, 2.85], [x + 0.1, 3.1], [x + 0.2, 2.85]], 0.05);
  }
  q(2, 0xd9dbd8, [4.25, 3.15], [4.75, 3.25], [4.95, 4.05], [4.4, 3.95]);
  trazo(3, 0x55585c, [[4.45, 3.4], [4.75, 3.6], [4.55, 3.8]], 0.06);
  // right: green reptile
  q(2, 0x4f8a35, [7.9, 3.75], [9.4, 3.2], [9.7, 4.15], [8.0, 4.15]);
  q(2, 0x5c9a3b, [9.4, 3.2], [11.2, 2.1], [12.2, 3.3], [9.7, 4.15]);
  q(2, 0x4f8a35, [11.2, 2.1], [12.25, 1.8], [12.25, 4.1], [11.0, 3.8]);
  q(3, 0xcfa79a, [9.7, 3.6], [11.0, 3.2], [11.7, 3.55], [10.3, 3.95]);
  for (let i = 0; i < 9; i++) {
    const x = 8.05 + i * 0.44, y = 3.78 - i * 0.2;
    disco(3, i % 2 ? 0x82bd4c : 0x6cab42, x, y, 0.24, 0.2);
    q(4, 0xdfe6c8, [x - 0.1, y - 0.12], [x + 0.08, y - 0.14], [x - 0.02, y - 0.42], [x - 0.04, y - 0.42]);
  }
  for (let i = 0; i < 5; i++) disco(3, 0x79b648, 11.95, 2.2 + i * 0.4, 0.2, 0.17);
  // far right: pale blue painted pier
  caja(12.3, 13.5, 0, 4.2, -0.08, 0, 'liso', 0xa9c3c4);
  const pier = 11;
  disco(pier, 0xc99a9d, 12.9, 2.9, 0.4, 0.5);
  disco(pier + 1, 0xe5dcd2, 12.9, 2.95, 0.22, 0.28);
  q(pier, 0xb8848c, [12.5, 1.0], [13.3, 1.0], [13.15, 2.2], [12.6, 2.2]);
  trazo(pier + 1, 0x5e8795, [[12.4, 0.5], [12.7, 1.5], [13.0, 0.8], [13.35, 1.9]], 0.07);
  trazo(pier + 1, 0xe9ecea, [[12.45, 3.6], [12.8, 3.85], [13.3, 3.6]], 0.07);

  // ---------- Razor wire on the wall ----------
  for (let i = 0; i <= 10; i++) {
    const x = 0.55 + i * 1.285;
    caja(x - 0.025, x + 0.025, H, 4.88, 0.14, 0.19, 'metal', 0x77797a);
  }
  const N = 320, pt = i => {
    const t = i * Math.PI / 4;
    return [0.75 + 12.5 * i / N + 0.17 * Math.cos(t), 4.61 + 0.24 * Math.sin(t), 0.16];
  };
  for (let i = 0; i < N; i++) {
    const a = pt(i), b = pt(i + 1);
    cuad(a, b, [b[0] + 0.018, b[1] + 0.018, 0.16], [a[0] + 0.018, a[1] + 0.018, 0.16], 'metal', 0xa5a8a8);
  }
  caja(0.55, 13.4, 4.6, 4.62, 0.155, 0.175, 'metal', 0x8b8e8e);

  // ---------- Wings around the courtyard ----------
  caja(0.45, 4.8, 0, 3.5, 4.9, 17.8, 'ladrillo', 0x8a6a58);
  inclinado(0.45, 4.8, 3.52, 4.9, 3.75, 17.8, 'metal', TEJA);
  cuad([0.45, 3.5, 4.9], [0.45, 3.52, 4.9], [0.45, 3.75, 17.8], [0.45, 3.5, 17.8], 'liso', GRIS);
  cuad([4.8, 3.5, 4.9], [4.8, 3.52, 4.9], [4.8, 3.75, 17.8], [4.8, 3.5, 17.8], 'liso', GRIS);
  caja(6.65, 13.6, 0, 3.6, 9.45, 17.8, 'concreto', 0xc9c5bb);
  techo(6.65, 13.6, 9.45, 17.8, 3.62, 'concreto', GRIS);
  caja(6.65, 13.6, 3.6, 3.95, 9.45, 9.6, 'liso', BLANCO);
  for (let i = 0; i < 3; i++) {
    ventana('frente', 7.2 + i * 2.15, 8.8 + i * 2.15, 1.1, 2.6, 9.45, {vidrio: VID, marco: BLANCO, nx: 2});
  }
  for (let i = 0; i < 3; i++) {
    ventana('der', 6.8 + i * 3.6, 8.4 + i * 3.6, 1.2, 2.5, 4.8, {vidrio: VID, marco: BLANCO, nx: 2});
  }

  // ---------- Rear building ----------
  caja(0.4, 13.9, 0, 3.8, 17.8, 33.0, 'concreto', 0xc9c5bb);
  techo(0.4, 13.9, 17.8, 33.0, 3.82, 'concreto', GRIS);
  caja(0.4, 13.9, 3.8, 4.15, 17.8, 17.95, 'liso', BLANCO);
  caja(0.4, 0.55, 3.8, 4.15, 17.95, 33.0, 'liso', BLANCO);
  caja(13.75, 13.9, 3.8, 4.15, 17.95, 33.0, 'liso', BLANCO);
  caja(0.55, 13.75, 3.8, 4.15, 32.85, 33.0, 'liso', BLANCO);

  // upper storey: shaded recess, white sill, ribbon glazing, flat roof
  const X0 = 3.6, X1 = 13.5, Z0 = 19.2, Z1 = 30.5;
  caja(X0, X1, 3.8, 7.3, Z0, Z1, 'liso', BLANCO);
  pano('frente', X0 + 0.2, X1 - 0.2, 3.85, 5.1, Z0 - 0.01, 'liso', 0x55534f);
  for (let i = 0; i < 4; i++) {
    ventana('frente', X0 + 0.6 + i * 2.35, X0 + 2.3 + i * 2.35, 4.15, 5.0, Z0 - 0.01, {vidrio: 0x36424a, marco: 0x8a8883, nx: 2});
  }
  caja(X0, X1, 5.15, 5.75, Z0 - 0.6, Z0, 'liso', BLANCO);
  for (let i = 0; i <= 4; i++) {
    const x = X0 + i * (X1 - X0 - 0.16) / 4;
    caja(x, x + 0.16, 3.8, 5.15, Z0 - 0.55, Z0 - 0.4, 'liso', 0xd2cfc6);
  }
  baranda('frente', X0, X1, 3.82, Z0 - 0.5, {alto: 0.95, color: 0x6d6f70, cada: 0.35});
  rejilla(X0 + 0.1, X1 - 0.1, 5.85, 7.05, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z0, {vidrio: VID, marco: 0xf0eee8, nx: 3});
  }, {margenX: 0.1, margenY: 0});
  caja(X0 - 0.2, X1 + 0.2, 7.3, 7.65, Z0 - 0.7, Z1 + 0.15, 'liso', 0xf0eee8);
  techo(X0 - 0.15, X1 + 0.15, Z0 - 0.65, Z1 + 0.1, 7.67, 'concreto', GRIS);
  caja(8.2, 9.2, 7.65, 7.85, 24, 25, 'metal', 0x9da0a0);

  // sides: blue gable on the left, plain wall on the right
  pano('izq', Z0, Z1, 3.85, 7.28, X0 - 0.01, 'liso', AZUL);
  ventana('izq', 21, 22.6, 5.85, 6.95, X0 - 0.01, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('izq', 26, 27.6, 5.85, 6.95, X0 - 0.01, {vidrio: VID, marco: BLANCO, nx: 2});
  pano('der', Z0, Z1, 3.85, 7.28, X1 + 0.01, 'concreto', 0xbdb8ad);

  // back
  rejilla(X0, X1, 5.5, 6.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, {vidrio: VID, marco: BLANCO, nx: 2});
  }, {margenX: 0.35, margenY: 0});
  rejilla(0.8, 13.5, 1.2, 2.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 33.0, {vidrio: VID, marco: BLANCO, nx: 2});
  }, {margenX: 0.45, margenY: 0});
}
