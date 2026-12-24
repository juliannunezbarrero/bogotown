export const medidas = { ancho: 9.4, fondo: 21.8, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1c2f8c, MARINO = 0x1b2a68, NEGRO = 0x2a2a30, AMAR = 0xe3c324;
  const TEJA = 0xa8694a, TEJA2 = 0xbd8260, ROJO = 0xd02a36, BLANCO = 0xf0f0ee;
  const XL = 0.12, XR = 6.85, XB = 9.12;

  // flat disc on a vertical wall plane
  const disco = (cara, ca, cy, r, p, color) => {
    const n = 12;
    const pt = (i) => {
      const t = i / n * Math.PI * 2;
      const a = ca + Math.cos(t) * r, y = cy + Math.sin(t) * r;
      return (cara === 'frente' || cara === 'fondo') ? [a, y, p] : [p, y, a];
    };
    const c = (cara === 'frente' || cara === 'fondo') ? [ca, cy, p] : [p, cy, ca];
    for (let i = 0; i < n; i += 2) cuad(c, pt(i), pt(i + 1), pt(i + 2), 'liso', color);
  };

  // tiled slope with raised ribs and edge boards
  const faldon = (x0, x1, y0, z0, y1, z1, borde) => {
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', TEJA);
    const n = Math.round((x1 - x0) / 0.3), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + w * 0.15, b = a + w * 0.7, m = (a + b) / 2, h = 0.07;
      const c1 = i % 3 === 0 ? 0xb37453 : TEJA2, c2 = i % 4 === 1 ? 0x935a40 : 0xa5664a;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', c1);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', c2);
    }
    for (const x of [x0, x1]) {
      cuad([x, y0, z0], [x, y0 - 0.2, z0], [x, y1 - 0.2, z1], [x, y1, z1], 'liso', borde);
    }
    cuad([x0, y0 - 0.2, z0], [x1, y0 - 0.2, z0], [x1, y1 - 0.2, z1], [x0, y1 - 0.2, z1], 'liso', 0x3a3230);
  };

  // ---------- main gabled volume ----------
  caja(XL, XR, 0, 4.1, 2.8, 9.8, 'liso', AZUL);
  pano('frente', XL, XR, 4.1, 5.0, 2.8, 'liso', AZUL);
  cuad([XL, 4.1, 2.8], [XL, 4.98, 2.8], [XL, 6.75, 5.6], [XL, 4.1, 9.72], 'liso', NEGRO);
  cuad([XR, 4.1, 2.8], [XR, 4.98, 2.8], [XR, 6.75, 5.6], [XR, 4.1, 9.72], 'liso', AZUL);
  faldon(0, 7, 4.92, 2.65, 6.8, 5.6, 0x24242c);
  faldon(0, 7, 4.12, 9.8, 6.8, 5.6, 0x24242c);
  caja(0, 7, 6.74, 6.9, 5.48, 5.72, 'liso', 0xb0714f);

  // ---------- storefront volume and sign box ----------
  caja(XL, XR, 0, 3.8, 0, 2.8, 'liso', AZUL);
  caja(0, 7, 3.75, 5.15, -0.5, 3.1, 'liso', MARINO);
  caja(0, 7, 3.68, 3.76, -0.5, 3.1, 'liso', 0x121c4a);

  // left party wall: black, yellow band, grey strip
  pano('izq', 0, 9.8, 0, 3.75, XL - 0.015, 'liso', NEGRO);
  pano('izq', 3.1, 9.72, 3.75, 4.1, XL - 0.015, 'liso', NEGRO);
  pano('izq', 0.3, 9.8, 2.7, 3.5, XL - 0.03, 'liso', AMAR);
  pano('izq', 0.3, 9.8, 2.15, 2.7, XL - 0.03, 'liso', 0x5a5b60);
  // car-wash hoses hanging on the wall
  for (let k = 0; k < 4; k++) {
    const zc = 3 + k * 1.8, n = 10, p = XL - 0.035;
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2, u = (i + 1) / n * Math.PI * 2;
      const q = (s, f) => [p, 1.45 + Math.sin(s) * 0.48 * f, zc + Math.cos(s) * 0.2 * f];
      cuad(q(t, 1), q(u, 1), q(u, 0.78), q(t, 0.78), 'liso', 0xc9c4b4);
    }
  }

  // ---------- main facade ----------
  pano('frente', XL, XR, 0, 0.3, -0.015, 'liso', 0x20222c);
  ventana('frente', 0.35, 1.75, 0.35, 3.55, 0, {vidrio: 0x27323c, marco: 0x1a2350, nx: 1, ny: 2});
  ventana('frente', 1.9, 3.3, 0.35, 3.55, 0, {vidrio: 0x27323c, marco: 0x1a2350, nx: 1, ny: 2});
  ventana('frente', 3.45, 4.5, 0.05, 3.55, 0, {vidrio: 0x2b3640, marco: 0x23252c, nx: 2, ny: 1});
  // door handles
  caja(3.86, 3.9, 0.9, 1.5, -0.1, 0, 'metal', 0xc4c7ca);
  caja(4.05, 4.09, 0.9, 1.5, -0.1, 0, 'metal', 0xc4c7ca);
  // posters
  caja(0.45, 1.65, 2.08, 3.42, -0.08, 0, 'liso', 0x1d1d22);
  aviso('frente', 0.48, 1.62, 2.95, 3.39, -0.095, 'PIZZAS', {fondo: 0xb8242e, tinta: 0xffffff});
  aviso('frente', 0.48, 1.62, 2.56, 2.95, -0.095, 'MEDIANAS', {fondo: 0xb8242e, tinta: 0xffffff});
  aviso('frente', 0.48, 1.62, 2.11, 2.56, -0.095, '$19.900', {fondo: 0x1d3f96, tinta: 0xffffff});
  caja(2.0, 3.2, 2.08, 3.42, -0.08, 0, 'liso', 0x8e2a20);
  disco('frente', 2.6, 2.75, 0.56, -0.09, 0xd99a45);
  disco('frente', 2.6, 2.75, 0.47, -0.1, 0xc9552c);
  for (const [dx, dy] of [[-0.2, 0.15], [0.18, 0.2], [0, -0.05], [-0.18, -0.24], [0.23, -0.18]]) {
    disco('frente', 2.6 + dx, 2.75 + dy, 0.09, -0.11, 0x8f2118);
  }
  // red domino panel
  caja(4.65, 6.85, 0.15, 3.68, -0.12, 0, 'liso', ROJO);
  disco('frente', 5.75, 2.75, 0.42, -0.135, BLANCO);
  disco('frente', 5.75, 1.05, 0.42, -0.135, BLANCO);
  pano('frente', 4.8, 6.7, 1.84, 1.96, -0.135, 'liso', BLANCO);

  // front sign with tilted domino logo
  aviso('frente', 1.75, 6.8, 3.9, 5.02, -0.52, "Domino's", {fondo: MARINO, tinta: 0xffffff});
  {
    const cx = 0.95, cy = 4.45, z = -0.52, c = Math.SQRT1_2;
    const P = (u, v, d) => [cx + (u - v) * c, cy + (u + v) * c, z - d];
    const R = (u0, u1, v0, v1, d, col) =>
      cuad(P(u0, v0, d), P(u1, v0, d), P(u1, v1, d), P(u0, v1, d), 'liso', col);
    R(-0.44, 0.44, -0.44, 0.44, 0, BLANCO);
    R(-0.4, 0.4, 0.02, 0.4, 0.012, ROJO);
    R(-0.4, 0.4, -0.4, -0.02, 0.012, 0x1f6fb5);
    for (const [u, v] of [[0, 0.21], [-0.22, -0.21], [0.22, -0.21]]) {
      const q = P(u, v, 0.024);
      disco('frente', q[0], q[1], 0.09, q[2], BLANCO);
    }
  }

  // ---------- right side (blue) ----------
  aviso('der', -0.4, 3.0, 3.9, 5.02, 7.015, "Domino's", {fondo: MARINO, tinta: 0xffffff});
  ventana('der', 0.35, 2.75, 0.2, 3.6, XR, {vidrio: 0x1f272e, marco: 0x20232b, nx: 2, ny: 2});
  rejilla(0.5, 2.6, 0.45, 1.75, 4, 2, (a0, a1, y0, y1, i, j) => {
    pano('der', a0, a1, y0, y1, XR + 0.07, 'liso', (i + j) % 2 ? 0xb9b6b0 : 0xa9a5a2);
    pano('der', a0 + 0.08, a1 - 0.08, y0 + 0.12, y1 - 0.2, XR + 0.08, 'liso', (i + j) % 2 ? 0x9a6f66 : 0xd4d2cc);
  }, {margenX: 0.04, margenY: 0.04});
  // notice panel
  pano('der', 3.15, 3.65, 1.2, 2.1, XR + 0.02, 'liso', 0xdfe6ee);
  pano('der', 3.2, 3.6, 1.65, 2.05, XR + 0.03, 'liso', 0x2f6fb4);
  pano('der', 3.2, 3.6, 1.28, 1.4, XR + 0.03, 'liso', 0x2f6fb4);
  // upper window and rear door under the thin canopy
  ventana('der', 7.2, 8.9, 2.65, 3.65, XR, {vidrio: 0x2a3036, marco: 0x15193a, nx: 5, ny: 2});
  caja(XR, 7, 2.3, 2.45, 6.9, 9.8, 'liso', 0x4a3a3a);
  pano('der', 7.6, 8.6, 0, 2.15, XR + 0.02, 'liso', 0x171b30);
  pano('der', 2.8, 7.6, 0, 0.25, XR + 0.012, 'liso', 0x17225c);

  // ---------- rear lower volume ----------
  const yr = (z) => z <= 15.8 ? 3.5 + (z - 9.8) * 1.7 / 6 : 5.2 - (z - 15.8) * 1.7 / 6;
  caja(XL, XR, 0, 3.45, 9.8, 21.62, 'liso', AZUL);
  caja(XR, XB, 0, 3.45, 12.5, 21.62, 'liso', AZUL);
  pano('frente', XR, XB, 3.45, yr(12.5) - 0.03, 12.5, 'liso', AZUL);
  cuad([XL, 3.45, 9.8], [XL, 5.15, 15.8], [XL, 3.45, 21.62], [XL, 3.45, 15.8], 'liso', NEGRO);
  cuad([XB, 3.45, 12.5], [XB, yr(12.5) - 0.03, 12.5], [XB, 5.15, 15.8], [XB, 3.45, 21.62], 'liso', AZUL);
  cuad([XR, 3.45, 9.8], [XR, yr(12.5) - 0.03, 12.5], [XR, 3.45, 12.5], [XR, 3.45, 11], 'liso', AZUL);
  pano('izq', 9.8, 21.62, 0, 3.45, XL - 0.015, 'liso', NEGRO);
  faldon(0, 7, 3.5, 9.8, 5.2, 15.8, 0x24242c);
  faldon(7, 9.27, yr(12.4), 12.4, 5.2, 15.8, 0x24242c);
  faldon(0, 9.27, 3.5, 21.78, 5.2, 15.8, 0x24242c);
  caja(0, 9.27, 5.14, 5.3, 15.7, 15.9, 'liso', 0xb0714f);

  // recessed rear entrance porch
  caja(XR, 9.27, 2.3, 2.5, 9.85, 12.5, 'liso', 0x4a3a3a);
  inclinado(XR, 9.27, 2.52, 9.85, 2.75, 12.5, 'liso', TEJA);
  caja(9.02, 9.2, 0, 2.3, 9.95, 10.13, 'liso', MARINO);
  pano('frente', 7.3, 8.3, 0, 2.1, 12.48, 'liso', 0x171b30);
  ventana('der', 10.4, 11.8, 0.9, 2.1, XR, {vidrio: 0x2a3036, marco: 0x15193a, nx: 3, ny: 1});

  // rear block windows, right side
  for (const z of [13.2, 15.3, 18.2]) {
    ventana('der', z, z + 1.5, 0.95, 2.35, XB, {vidrio: 0x262d33, marco: 0x14182e, nx: 3, ny: 2});
    caja(XB, XB + 0.1, 0.85, 0.94, z - 0.05, z + 1.55, 'concreto', 0x8a8c98);
  }
  // back wall
  for (const x of [1.0, 3.6, 6.8]) {
    ventana('fondo', x, x + 1.4, 1.0, 2.3, 21.62, {vidrio: 0x2a3238, marco: 0x1a1d2c, nx: 2, ny: 1});
  }
  pano('fondo', 5.45, 6.35, 0, 2.1, 21.64, 'liso', 0x20242f);

  // ---------- chimney with tiled cap and satellite dish ----------
  caja(0.5, 1.3, 5.4, 7.15, 4.0, 4.75, 'concreto', 0x8b8a86);
  pano('izq', 4.15, 4.6, 6.8, 7.05, 0.485, 'liso', 0x25252a);
  pano('der', 4.15, 4.6, 6.8, 7.05, 1.315, 'liso', 0x25252a);
  pano('frente', 0.65, 1.15, 6.8, 7.05, 3.985, 'liso', 0x25252a);
  caja(0.32, 1.48, 7.13, 7.21, 3.82, 4.93, 'liso', 0x8a5137);
  inclinado(0.32, 1.48, 7.21, 3.82, 7.45, 4.375, 'liso', TEJA2);
  cuad([0.32, 7.21, 4.93], [1.48, 7.21, 4.93], [1.48, 7.45, 4.375], [0.32, 7.45, 4.375], 'liso', TEJA);
  for (const x of [0.32, 1.48]) {
    cuad([x, 7.21, 3.82], [x, 7.45, 4.375], [x, 7.21, 4.93], [x, 7.21, 4.375], 'liso', 0x8a5137);
  }
  caja(1.08, 1.13, 7.2, 7.68, 4.35, 4.4, 'metal', 0x55565a);
  disco('frente', 1.105, 7.65, 0.32, 4.345, 0x4b4c50);
  disco('frente', 1.105, 7.65, 0.25, 4.335, 0x66676b);
  caja(1.09, 1.12, 7.63, 7.66, 4.1, 4.35, 'metal', 0x3a3a3e);
}
