export const medidas = { ancho: 18.6, fondo: 15.7, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0xa0b52e, VERDE2 = 0x8a9e28, VERDE3 = 0x8fa42b, AZUL = 0x2b3d47, NARANJA = 0xb4602c;
  const MORADO = 0x35214f, LIMA = 0xb9dc32, NEGRO = 0x1b1c1e, GRIS = 0xa39f94, ROJO = 0x9c5a50, OSCURO = 0x4a4a4a;

  // ---------- helpers ----------
  // oblique left part of the facade: t along it (0..4.5), o = inward offset
  const P = (t, y, o) => [0.8 * t + 0.6 * o, y, 2.7 - 0.6 * t + 0.8 * o];
  const obl = (t0, t1, y0, y1, o, mat, col) =>
    cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), mat, col);
  const disco = (cx, cy, r, z, col) => {
    const n = 16;
    const q = (k) => [cx + r * Math.cos(2 * Math.PI * k / n), cy + r * Math.sin(2 * Math.PI * k / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], q(k), q(k + 1), q(k + 2), 'liso', col);
  };
  const yr = (z) => z <= 7 ? 6.6 + 1.4 * z / 7 : 8.0 - 1.2 * (z - 7) / 7.3;
  const R = (x, z, d) => [x, yr(z) + (d || 0), z];

  // ---------- core volume ----------
  caja(11, 18.2, 0, 6.3, 0.45, 14, 'concreto', GRIS);

  // ---------- straight facade, lower wall ----------
  const zb = 0.12, zf = 0.45, yl = 4.2, yd = 3.0;
  const muro = (x0, x1) => {
    caja(x0, x1, 0, 1.2, zb, zf, 'liso', AZUL);
    caja(x0, x1, 1.2, 1.42, zb, zf, 'liso', NARANJA);
    caja(x0, x1, 1.42, yl, zb, zf, 'liso', VERDE);
    for (let y = 1.7; y < 2.95; y += 0.28) pano('frente', x0, x1, y, y + 0.03, zb - 0.01, 'liso', VERDE2);
  };
  muro(3.71, 7.4);
  muro(10.1, 14.4);
  muro(16.8, 18.45);
  caja(7.4, 10.1, yd, yl, zb, zf, 'liso', VERDE);
  caja(14.4, 16.8, yd, yl, zb, zf, 'liso', VERDE);
  for (let y = 3.1; y < 4.1; y += 0.28) pano('frente', 3.71, 18.45, y, y + 0.03, zb - 0.01, 'liso', VERDE2);

  // roll-up door with the tyre logo
  caja(7.4, 10.1, 0, yd, 0.36, 0.5, 'metal', 0x2a3138);
  for (let y = 0.15; y < 2.9; y += 0.2) pano('frente', 7.45, 10.05, y, y + 0.04, 0.35, 'metal', 0x1c2227);
  caja(7.4, 10.1, 2.78, yd, 0.26, 0.4, 'metal', 0x39424a);
  cuad([7.75, 1.0, 0.335], [8.1, 0.8, 0.335], [9.4, 1.4, 0.335], [9.0, 2.25, 0.335], 'liso', 0xc9b53a);
  cuad([7.7, 1.35, 0.33], [7.9, 1.15, 0.33], [9.2, 1.75, 0.33], [9.0, 2.0, 0.33], 'liso', LIMA);
  disco(9.2, 1.82, 0.52, 0.32, LIMA);
  disco(9.2, 1.82, 0.38, 0.31, 0x3c4a22);
  disco(9.2, 1.82, 0.22, 0.30, 0xd6e27a);

  // barred entrance on the right
  ventana('frente', 14.4, 16.8, 0.05, yd, 0.42, {vidrio: 0x20282e, marco: 0x1e262c, grosor: 0.1, saliente: 0.08, nx: 4, ny: 1});
  caja(14.4, 16.8, 0, 0.12, 0.2, 0.5, 'concreto', 0x6f6f6a);
  for (let i = 1; i < 12; i++) caja(14.4 + i * 0.2 - 0.02, 14.4 + i * 0.2 + 0.02, 0.1, yd, 0.29, 0.34, 'metal', 0x26323a);
  caja(14.4, 16.8, 2.35, 2.45, 0.28, 0.35, 'metal', 0x26323a);
  caja(14.4, 16.8, 1.1, 1.18, 0.28, 0.35, 'metal', 0x26323a);

  // painted-over opening between both doors
  pano('frente', 11.2, 12.9, 1.42, 2.75, 0.10, 'liso', VERDE3);
  pano('frente', 11.2, 12.9, 2.75, 2.82, 0.095, 'liso', 0x75872a);
  pano('frente', 11.13, 11.2, 1.42, 2.82, 0.095, 'liso', 0x75872a);
  pano('frente', 12.9, 12.97, 1.42, 2.82, 0.095, 'liso', 0x75872a);

  // small white plates above the doors
  caja(8.45, 9.05, 3.2, 3.5, 0.04, 0.14, 'liso', 0xd8d8c8);
  caja(15.3, 15.9, 3.2, 3.5, 0.04, 0.14, 'liso', 0xd8d8c8);

  // ---------- straight facade, upper ribbed band and coping ----------
  caja(3.667, 18.45, yl, 6.4, 0, zf, 'liso', VERDE);
  for (let x = 3.85; x < 18.35; x += 0.29) caja(x, x + 0.07, yl, 6.4, -0.03, 0.02, 'liso', VERDE3);
  caja(3.6, 18.45, 6.4, 6.95, -0.04, 0.3, 'liso', AZUL);
  pano('frente', 3.667, 18.45, yl, yl + 0.05, -0.035, 'liso', 0x6f8024);

  // ---------- main sign ----------
  caja(5.3, 17.0, 4.5, 5.95, -0.15, 0.02, 'liso', MORADO);
  aviso('frente', 7.4, 15.5, 5.2, 5.87, -0.16, 'MULTITUERCAS Y HERRAMIENTAS', {fondo: MORADO, tinta: LIMA});
  aviso('frente', 9.0, 14.2, 4.87, 5.17, -0.16, 'SOLUCIÓN INDUSTRIAL Y COMERCIAL', {fondo: MORADO, tinta: 0xf2f2f2});
  const marcas = [0xe8e8e8, 0xd9dde4, 0x3e7fc0, 0xe3c33a, 0xe8e8e8, 0xd98b2e, 0xd9dde4, 0xc23b3b, 0xe8e8e8, 0x4d8fca];
  for (let i = 0; i < marcas.length; i++) {
    const a = 7.5 + i * 0.8;
    pano('frente', a, a + 0.6, 4.6, 4.8, -0.16, 'liso', marcas[i]);
    pano('frente', a + 0.1, a + 0.5, 4.67, 4.73, -0.17, 'liso', 0x3a3a46);
  }
  // logo on the left end of the sign
  cuad([5.5, 4.78, -0.16], [5.75, 4.62, -0.16], [6.75, 4.95, -0.16], [6.4, 5.6, -0.16], 'liso', 0x8fb02c);
  disco(6.55, 5.28, 0.46, -0.17, LIMA);
  disco(6.55, 5.28, 0.32, -0.18, MORADO);
  disco(6.55, 5.28, 0.18, -0.19, LIMA);
  // round emblem on the right end
  disco(16.25, 5.22, 0.55, -0.16, 0xd5dde0);
  disco(16.25, 5.22, 0.45, -0.17, 0x4d86a8);
  pano('frente', 15.8, 16.7, 5.12, 5.34, -0.18, 'liso', LIMA);

  // ---------- oblique left part of the facade ----------
  const ob = 0.16, te = 4.513, d0 = 1.9, d1 = 4.25;
  const muroObl = (t0, t1) => {
    obl(t0, t1, 0, 1.2, ob, 'liso', AZUL);
    obl(t0, t1, 1.2, 1.42, ob, 'liso', NARANJA);
    obl(t0, t1, 1.42, yl, ob, 'liso', VERDE);
    for (let y = 1.7; y < 2.95; y += 0.28) obl(t0, t1, y, y + 0.03, ob - 0.01, 'liso', VERDE2);
  };
  muroObl(0.02, d0);
  muroObl(d1, te);
  obl(d0, d1, yd, yl, ob, 'liso', VERDE);
  for (let y = 3.1; y < 4.1; y += 0.28) obl(0.02, te, y, y + 0.03, ob - 0.01, 'liso', VERDE2);
  // shop opening: reveals, glass, frames, goods on display
  const og = 0.5;
  cuad(P(d0, 0, ob), P(d0, 0, og), P(d0, yd, og), P(d0, yd, ob), 'liso', AZUL);
  cuad(P(d1, 0, ob), P(d1, 0, og), P(d1, yd, og), P(d1, yd, ob), 'liso', AZUL);
  cuad(P(d0, yd, ob), P(d1, yd, ob), P(d1, yd, og), P(d0, yd, og), 'liso', AZUL);
  cuad(P(d0, 0.12, ob), P(d1, 0.12, ob), P(d1, 0.12, og), P(d0, 0.12, og), 'concreto', 0x77756e);
  obl(d0, d1, 0, 0.12, ob, 'concreto', 0x77756e);
  obl(d0, d1, 0.12, yd, og, 'vidrio', 0x2a2a28);
  obl(d0, d1, 2.6, yd, og - 0.12, 'metal', 0x353d42);
  for (let i = 0; i <= 4; i++) {
    const t = d0 + 0.03 + i * (d1 - d0 - 0.12) / 4;
    obl(t, t + 0.06, 0.12, 2.6, og - 0.03, 'metal', 0x30363a);
  }
  obl(d0, d1, 1.0, 1.06, og - 0.03, 'metal', 0x30363a);
  const cosas = [0xb9b9b2, 0x9a5a34, 0xc7c4b6, 0x6e7f86];
  for (let i = 0; i < 4; i++) {
    const t = d0 + 0.18 + i * 0.56;
    obl(t, t + 0.34, 0.35, 0.8, og - 0.02, 'liso', cosas[i]);
    obl(t, t + 0.34, 1.65, 1.95, og - 0.02, 'liso', cosas[(i + 1) % 4]);
  }
  obl(2.8, 3.3, 3.2, 3.5, ob - 0.03, 'liso', 0xd8d8c8);
  // upper band, soffit, ribs, coping
  cuad(P(0.02, yl, 0.04), P(4.553, yl, 0.04), P(te, yl, ob), P(0.1, yl, ob), 'liso', VERDE2);
  obl(0.02, 4.553, yl, 6.4, 0.04, 'liso', VERDE);
  for (let t = 0.2; t < 4.45; t += 0.29) obl(t, t + 0.07, yl, 6.4, 0.03, 'liso', VERDE3);
  obl(0, 4.5, 6.4, 6.95, 0, 'liso', AZUL);
  cuad(P(0, 6.95, 0), P(4.5, 6.95, 0), P(4.5, 6.95, 0.25), P(0.25, 6.95, 0.25), 'liso', AZUL);
  // red poster
  obl(2.3, 3.8, 4.5, 6.2, 0.02, 'liso', 0xa8322a);
  obl(2.4, 3.7, 5.88, 6.1, 0.01, 'liso', 0xe0b23a);
  obl(2.45, 3.05, 5.35, 5.78, 0.01, 'liso', 0xd9772c);
  obl(3.15, 3.65, 5.4, 5.75, 0.01, 'liso', 0xe6c84a);
  obl(2.4, 3.7, 5.15, 5.27, 0.01, 'liso', 0x3a2020);
  obl(2.5, 3.2, 4.65, 5.05, 0.01, 'liso', 0xe2a834);
  obl(3.3, 3.65, 4.62, 5.0, 0.01, 'liso', 0x7da03a);

  // ---------- left party wall (oblique) ----------
  cuad([0, 0, 2.7], [4.003, 0, 7], [4.003, 8.0, 7], [0, yr(2.7), 2.7], 'concreto', GRIS);
  cuad([4.003, 0, 7], [10.8, 0, 14.3], [10.8, yr(14.3), 14.3], [4.003, 8.0, 7], 'concreto', GRIS);

  // ---------- back wall ----------
  cuad([10.8, 0, 14.3], [18.55, 0, 15.65], [18.55, yr(15.65), 15.65], [10.8, yr(14.3), 14.3], 'ladrillo', 0x96705c);

  // ---------- right side wall ----------
  const xd = 18.45;
  cuad([xd, 0, 0.3], [xd, 0, 7], [xd, 8.0, 7], [xd, yr(0.3), 0.3], 'concreto', 0xb0aca2);
  cuad([xd, 0, 7], [18.55, 0, 15.65], [18.55, yr(15.65), 15.65], [xd, 8.0, 7], 'concreto', 0xa8a499);
  // exposed, uneven brick crown
  caja(18.2, xd, 6.5, 7.35, 0.9, 2.6, 'ladrillo', 0x8d6a50);
  caja(18.2, xd, 6.5, 7.75, 2.6, 6.0, 'ladrillo', 0x94694c);
  // black painted base with the mural
  pano('der', 0.12, 5.2, 0, 4.2, 18.46, 'liso', NEGRO);
  pano('der', 0.12, 5.2, 4.1, 4.3, 18.47, 'liso', 0x34322f);
  pano('der', 0.95, 4.75, 1.25, 3.65, 18.47, 'liso', 0xa58a55);
  pano('der', 1.07, 4.63, 1.37, 3.53, 18.478, 'liso', 0x25201c);
  aviso('der', 1.7, 4.0, 3.02, 3.42, 18.486, 'CENTRAL', {fondo: 0x25201c, tinta: 0xd8c48e});
  const M = (pts, col) => cuad(...pts.map(q => [18.486, q[1], q[0]]), 'liso', col);
  M([[1.4, 1.6], [2.3, 1.5], [2.5, 2.5], [1.7, 2.8]], 0x8c7a5c);
  M([[2.6, 1.5], [3.3, 1.5], [3.2, 2.7], [2.7, 2.8]], 0xc9b48a);
  M([[3.4, 1.7], [4.3, 1.55], [4.2, 2.5], [3.6, 2.7]], 0x7b4436);
  M([[1.3, 1.45], [4.4, 1.45], [4.2, 1.58], [1.5, 1.58]], 0xb59a62);
  // white floral specks near the street corner and along the base
  for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) {
    const z = 0.18 + j * 0.23 + (i % 2) * 0.08, y = 0.2 + i * 0.27 + (j % 2) * 0.1;
    pano('der', z, z + 0.1, y, y + 0.1, 18.475, 'liso', 0xe4e4de);
  }
  for (let i = 0; i < 16; i++) for (let j = 0; j < 3; j++) {
    const z = 1.0 + i * 0.25 + (j % 2) * 0.1, y = 0.15 + j * 0.27 + (i % 2) * 0.09;
    pano('der', z, z + 0.1, y, y + 0.1, 18.475, 'liso', 0xe4e4de);
  }

  // ---------- roof: red sheet on the left, dark sheet on the right ----------
  cuad(R(3.2, 0.3), R(10, 0.3), R(10, 2.7), R(0, 2.7), 'metal', ROJO);
  cuad(R(0, 2.7), R(10, 2.7), R(10, 7), R(4.003, 7), 'metal', ROJO);
  cuad(R(4.003, 7), R(10, 7), R(10.8, 14.3), R(7.4, 10.65), 'metal', ROJO);
  inclinado(10, xd, yr(0.3), 0.3, 8.0, 7, 'metal', OSCURO);
  cuad(R(10, 7), R(xd, 7), R(18.55, 15.65), R(10.8, 14.3), 'metal', OSCURO);
  for (let x = 4.3; x < 9.9; x += 0.5)
    cuad(R(x, 0.35, 0.02), R(x + 0.12, 0.35, 0.02), R(x + 0.12, 6.95, 0.02), R(x, 6.95, 0.02), 'metal', 0x84483f);
  for (let x = 10.4; x < 18.2; x += 0.6)
    cuad(R(x, 0.35, 0.02), R(x + 0.1, 0.35, 0.02), R(x + 0.1, 6.95, 0.02), R(x, 6.95, 0.02), 'metal', 0x3a3a3b);
  // ridge cap
  caja(4.2, 10, 7.9, 8.06, 6.88, 7.12, 'metal', 0x8a4c43);
  caja(10, 18.4, 7.9, 8.06, 6.88, 7.12, 'metal', 0x3c3c3d);
}
