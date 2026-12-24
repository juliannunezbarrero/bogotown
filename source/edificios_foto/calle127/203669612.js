export const medidas = { ancho: 13.2, fondo: 18.2, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25272a, NEGRO2 = 0x17191b, BLANCO = 0xd4d3cc, CREMA = 0xded9c8;
  const GRIS = 0x55595b, VID = 0x35434a, METAL = 0x3a3d40;
  const W = 13.2, D = 18.2, F = 0.3;

  // ---------- Main volumes ----------
  caja(0, W, 0, 5.2, F, D, 'liso', BLANCO);
  caja(0, 0.2, 5.2, 6.0, F, D, 'concreto', 0xb9b7af);
  caja(W - 0.2, W, 5.2, 6.0, F, D, 'liso', BLANCO);
  caja(0, 0.22, 5.98, 6.05, 0.5, D, 'metal', 0x85888a);
  caja(W - 0.22, W, 5.98, 6.05, 0.5, D, 'metal', 0x85888a);

  // Low gabled metal roof between the party walls
  inclinado(0.2, W - 0.2, 5.22, 0.5, 5.9, 9.3, 'metal', 0x8b8e8d);
  inclinado(0.2, W - 0.2, 5.9, 9.3, 5.22, D, 'metal', 0x7f8382);
  caja(0.2, W - 0.2, 5.84, 5.96, 9.15, 9.45, 'metal', 0x9a9d9c);
  for (let i = 1; i < 16; i++) {
    const x = 0.2 + i * 0.8;
    inclinado(x - 0.03, x + 0.03, 5.25, 0.5, 5.93, 9.3, 'metal', 0x6c7070);
    inclinado(x - 0.03, x + 0.03, 5.93, 9.3, 5.25, D, 'metal', 0x656969);
  }

  // ---------- Dark street front ----------
  pano('frente', 0, W, 0, 5.2, F - 0.01, 'liso', NEGRO);
  caja(0, W, 5.15, 6.6, -0.25, 0.5, 'liso', NEGRO);
  caja(0, W, 6.54, 6.6, -0.29, -0.25, 'metal', 0x46494c);
  caja(0, W, 5.15, 5.22, -0.29, -0.25, 'metal', 0x46494c);
  for (let i = 1; i < 7; i++) {
    const y = 5.22 + i * 0.19;
    pano('frente', 0, W, y, y + 0.015, -0.256, 'liso', 0x33363a);
  }
  // Columns and floor band
  const cols = [[0, 0.18], [3.72, 3.95], [6.95, 7.15], [9.42, 9.68], [12.95, W]];
  for (const c of cols) caja(c[0], c[1], 0, 5.15, 0, F, 'liso', NEGRO2);
  caja(0.18, 12.95, 2.75, 3.12, 0.02, F, 'liso', NEGRO);
  caja(0.18, 12.95, 4.98, 5.15, 0.05, F, 'liso', NEGRO2);

  // ---------- Leaf emblem ----------
  function hoja(cx, cy, s, p, color) {
    const L = [[0, 1], [0.6, 0.88], [-0.6, 0.88], [1.15, 0.68], [-1.15, 0.68], [1.75, 0.42], [-1.75, 0.42]];
    for (const l of L) {
      const dx = Math.sin(l[0]), dy = Math.cos(l[0]);
      const r = l[1] * s, w = 0.11 * s, m = r * 0.5;
      cuad([cx, cy, p],
        [cx + dx * m - dy * w, cy + dy * m + dx * w, p],
        [cx + dx * r, cy + dy * r, p],
        [cx + dx * m + dy * w, cy + dy * m - dx * w, p], 'liso', color);
    }
    cuad([cx - 0.025 * s, cy, p], [cx + 0.025 * s, cy, p],
      [cx + 0.025 * s, cy - 0.42 * s, p], [cx - 0.025 * s, cy - 0.42 * s, p], 'liso', color);
  }

  // ---------- FOUR20 STORE sign ----------
  aviso('frente', 1.8, 5.62, 5.4, 6.38, -0.275, 'FOUR2', {fondo: NEGRO, tinta: CREMA});
  aviso('frente', 6.8, 10.95, 5.4, 6.38, -0.275, 'STORE', {fondo: NEGRO, tinta: CREMA});
  hoja(0.95, 5.76, 0.68, -0.28, CREMA);
  hoja(12.05, 5.76, 0.68, -0.28, CREMA);
  // Round emblem standing in for the zero
  const ex = 6.2, ey = 5.88, N = 20;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const P = (r, t, z) => [ex + r * Math.cos(t), ey + r * Math.sin(t), z];
    cuad(P(0.47, a, -0.285), P(0.56, a, -0.285), P(0.56, b, -0.285), P(0.47, b, -0.285), 'liso', 0x9db5a2);
    cuad(P(0.05, a, -0.28), P(0.47, a, -0.28), P(0.47, b, -0.28), P(0.05, b, -0.28), 'liso', 0x28483a);
  }
  const tri = [[ex, ey + 0.4], [ex - 0.36, ey - 0.24], [ex + 0.36, ey - 0.24]];
  const tr2 = [[ex, ey + 0.24], [ex - 0.22, ey - 0.16], [ex + 0.22, ey - 0.16]];
  for (let i = 0; i < 3; i++) {
    const j = (i + 1) % 3;
    cuad([tri[i][0], tri[i][1], -0.29], [tri[j][0], tri[j][1], -0.29],
      [tr2[j][0], tr2[j][1], -0.29], [tr2[i][0], tr2[i][1], -0.29], 'liso', CREMA);
  }

  // ---------- Upper storey ----------
  // Left bay, behind the restaurant sign
  ventana('frente', 0.3, 3.62, 3.2, 4.92, F - 0.02, {vidrio: 0x2b3437, marco: NEGRO2, nx: 4, ny: 2});
  // Planted bay
  ventana('frente', 4.02, 6.88, 3.16, 4.95, F - 0.02, {vidrio: 0x33493f, marco: NEGRO2, nx: 4, ny: 2});
  const verdes = [0x2f5a35, 0x3d6e3e, 0x264a2f, 0x4b7c48];
  for (let i = 0; i < 24; i++) {
    const x = 4.12 + i * 0.113;
    const h = 0.3 + 0.55 * Math.abs(Math.sin(i * 2.37));
    const w = 0.09 + 0.05 * Math.abs(Math.cos(i * 1.7));
    const z = 0.12 + (i % 3) * 0.02;
    cuad([x - w, 4.98, z], [x + w, 4.98, z],
      [x + w * 0.6, 4.98 - h, z], [x - w * 0.3, 4.98 - h * 0.85, z], 'liso', verdes[i % 4]);
    if (i % 2 === 0) {
      const g = h * 0.7;
      cuad([x - w, 3.12, z], [x + w, 3.12, z],
        [x + w * 0.4, 3.12 + g, z], [x - w * 0.7, 3.12 + g * 0.8, z], 'liso', verdes[(i + 1) % 4]);
    }
  }
  // Grey emblem panel
  caja(7.25, 9.32, 3.18, 4.95, 0.12, F, 'liso', 0x657176);
  hoja(8.28, 4.13, 0.6, 0.1, 0x1c2222);
  aviso('frente', 7.6, 8.96, 3.38, 3.66, 0.1, 'FOUR20', {fondo: 0x657176, tinta: 0x1c2222});
  // Large right window
  ventana('frente', 9.78, 12.86, 3.75, 4.92, F - 0.02, {vidrio: 0x4b5a60, marco: NEGRO2, nx: 3});
  caja(9.68, 12.95, 3.12, 3.68, 0.14, F, 'liso', GRIS);
  caja(9.68, 12.95, 3.66, 3.73, 0.08, F, 'metal', NEGRO2);

  // ---------- Ground floor: restaurant ----------
  ventana('frente', 0.28, 2.3, 0.45, 2.65, F - 0.02, {vidrio: 0x2a2f30, marco: 0x3a2a22, nx: 3});
  ventana('frente', 2.42, 3.62, 0.05, 2.65, F - 0.02, {vidrio: 0x23292b, marco: 0x3a2a22, nx: 2});
  caja(0.2, 2.35, 0, 0.42, 0.12, F, 'liso', 0x3b2a22);
  // Projecting terrace canopy
  inclinado(0.05, 3.85, 2.52, -1.45, 2.95, 0.02, 'metal', 0x43322d);
  caja(0.05, 3.85, 2.36, 2.54, -1.48, -1.4, 'metal', NEGRO2);
  caja(0.05, 0.13, 2.4, 2.52, -1.4, 0.05, 'metal', NEGRO2);
  caja(3.77, 3.85, 2.4, 2.52, -1.4, 0.05, 'metal', NEGRO2);
  for (const x of [0.05, 1.95, 3.77]) caja(x, x + 0.08, 0, 2.4, -1.46, -1.38, 'metal', NEGRO2);
  baranda('frente', 0.1, 1.98, 0, -1.4, {alto: 0.9, color: NEGRO2, cada: 0.2});
  baranda('izq', -1.4, 0, 0, 0.09, {alto: 0.9, color: NEGRO2, cada: 0.25});
  // Sign box, tied back to the facade by its side brackets
  caja(0.35, 3.8, 2.98, 4.45, -0.62, -0.45, 'liso', 0x1b1816);
  caja(0.45, 0.53, 2.75, 3.1, -0.6, 0.1, 'metal', NEGRO2);
  caja(3.62, 3.7, 2.75, 3.1, -0.6, 0.1, 'metal', NEGRO2);
  aviso('frente', 0.5, 3.65, 3.62, 4.02, -0.64, 'Parrilla Santandereana', {fondo: 0x1b1816, tinta: 0xd9a441});
  aviso('frente', 1.45, 2.7, 3.27, 3.6, -0.64, '127', {fondo: 0x1b1816, tinta: 0xe0b050});
  aviso('frente', 0.5, 3.65, 3.03, 3.24, -0.64, 'RESTAURANTE BAR - EVENTOS', {fondo: 0x1b1816, tinta: 0xd8c8a0});
  cuad([1.75, 4.08, -0.64], [2.4, 4.08, -0.64], [2.28, 4.34, -0.64], [1.87, 4.34, -0.64], 'liso', 0xa63c22);

  // ---------- Ground floor: shop window with white lattice ----------
  ventana('frente', 4.05, 6.85, 0.35, 2.2, F - 0.02, {vidrio: VID, marco: BLANCO, nx: 4});
  for (let i = 0; i < 7; i++) {
    const x = 4.12 + i * 0.38;
    cuad([x, 0.42, 0.2], [x + 0.03, 0.42, 0.2], [x + 0.41, 2.13, 0.2], [x + 0.38, 2.13, 0.2], 'metal', 0xc9cbc8);
    cuad([x + 0.38, 0.42, 0.19], [x + 0.41, 0.42, 0.19], [x + 0.03, 2.13, 0.19], [x, 2.13, 0.19], 'metal', 0xc9cbc8);
  }
  caja(3.95, 6.95, 0, 0.33, 0.1, F, 'liso', NEGRO2);
  caja(4.0, 6.3, 2.28, 2.78, -0.05, F, 'liso', 0x54337a);
  aviso('frente', 4.05, 6.25, 2.32, 2.74, -0.07, 'FOUR20 SHOP', {fondo: 0x54337a, tinta: 0xf0dd70});

  // ---------- White entrance doors ----------
  caja(7.15, 9.42, 2.5, 2.75, 0.08, F, 'liso', BLANCO);
  for (let i = 0; i < 2; i++) {
    const a = 7.2 + i * 1.1;
    ventana('frente', a, a + 1.06, 0.04, 2.48, F - 0.02, {vidrio: 0x4a5659, marco: 0xe4e4df, grosor: 0.13, nx: 2, ny: 2});
    caja(a + (i ? 0.17 : 0.84), a + (i ? 0.22 : 0.89), 0.95, 1.45, 0.14, F, 'metal', 0x777b7d);
  }
  caja(7.15, 9.42, 0, 0.06, 0, F, 'concreto', 0x8b8983);

  // ---------- Right-hand shop ----------
  caja(9.68, 12.95, 2.2, 2.85, -0.1, F, 'liso', 0xe0e3d8);
  aviso('frente', 10.35, 12.85, 2.25, 2.8, -0.12, 'Dobre', {fondo: 0xe0e3d8, tinta: 0x67a22e});
  pano('frente', 9.68, 10.3, 2.2, 2.85, -0.115, 'liso', 0x76ae38);
  ventana('frente', 9.76, 11.05, 0.05, 2.12, F - 0.02, {vidrio: 0x39464a, marco: 0x2b2d2f, nx: 2});
  ventana('frente', 11.12, 12.88, 0.5, 2.12, F - 0.02, {vidrio: 0x46565b, marco: 0x2b2d2f, nx: 2});
  caja(11.08, 12.95, 0, 0.47, 0.1, F, 'liso', GRIS);
  pano('frente', 11.3, 12.7, 0.68, 1.65, 0.19, 'liso', 0x58afc0);
  cuad([11.3, 0.68, 0.18], [12.35, 0.68, 0.18], [11.8, 1.2, 0.18], [11.3, 1.4, 0.18], 'liso', 0xd45f8c);

  // ---------- Side party walls ----------
  for (let i = 1; i < 4; i++) {
    const z = i * 4.55;
    pano('der', z - 0.02, z + 0.02, 0, 5.95, W - 0.001 + 0.001, 'liso', 0xb8b7b0);
  }
  pano('der', F, D, 0, 0.45, W, 'concreto', 0x918f88);

  // ---------- Back ----------
  rejilla(0.8, 12.4, 3.2, 4.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: VID, marco: 0x77797a, nx: 3});
  }, {margenX: 0.5, margenY: 0.05});
  ventana('fondo', 1.3, 3.2, 1.1, 2.3, D - 0.07, {vidrio: VID, marco: 0x77797a, nx: 2});
  ventana('fondo', 9.7, 11.6, 1.1, 2.3, D - 0.07, {vidrio: VID, marco: 0x77797a, nx: 2});
  pano('fondo', 5.9, 7.0, 0, 2.2, D, 'metal', 0x5d6264);

  // ---------- Tall steel posts on the right ----------
  caja(12.8, 13.02, 5.1, 9.0, 1.9, 2.12, 'metal', METAL);
  caja(12.8, 13.02, 5.1, 8.8, 4.3, 4.52, 'metal', METAL);
  caja(12.86, 12.96, 7.45, 7.6, 2.1, 4.32, 'metal', METAL);
  caja(12.86, 12.96, 6.35, 6.47, 2.1, 4.32, 'metal', METAL);

  // ---------- Rooftop frame and equipment ----------
  for (const x of [3.0, 5.12]) for (const z of [6.2, 7.6]) {
    caja(x, x + 0.08, 5.2, 8.15, z, z + 0.08, 'metal', METAL);
  }
  for (const y of [7.0, 8.07]) {
    caja(3.0, 5.2, y, y + 0.08, 6.2, 6.28, 'metal', METAL);
    caja(3.0, 5.2, y, y + 0.08, 7.6, 7.68, 'metal', METAL);
    caja(3.0, 3.08, y, y + 0.08, 6.2, 7.68, 'metal', METAL);
    caja(5.12, 5.2, y, y + 0.08, 6.2, 7.68, 'metal', METAL);
  }
  caja(3.05, 5.15, 6.95, 7.03, 6.25, 7.63, 'metal', 0x4b4e50);
  caja(3.7, 4.75, 7.03, 7.8, 6.5, 7.4, 'liso', 0x1d2022);
}
