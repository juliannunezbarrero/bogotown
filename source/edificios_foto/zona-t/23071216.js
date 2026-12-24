export const medidas = { ancho: 14.4, fondo: 14.3, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Note: no unbalanced token was found by reading the previous version, so the less common
  // syntax was rewritten in plain form. This version has not been executed.
  // D is 14.2 so that the rear window frames stay inside the 14.3 m lot.
  const BLANCO = 0xd9d9d6, NEGRO = 0x1d1e20, PALIDO = 0xbfcac1, OSCURO = 0x26313a, GRIS = 0x8d8f8e;
  const W = 13.3, D = 14.2;

  // ---------- helpers ----------
  function P(cara, a, y, p) {
    if (cara === 'frente') { return [a, y, p]; }
    return [p, y, a];
  }
  function disco(cara, p, ca, cy, ra, ry, color, nn, d0, d1) {
    const n = nn === undefined ? 6 : nn;
    const desde = d0 === undefined ? -78 : d0;
    const hasta = d1 === undefined ? 78 : d1;
    const g = Math.PI / 180;
    for (let k = 0; k < n; k++) {
      const t0 = (desde + (hasta - desde) * k / n) * g;
      const t1 = (desde + (hasta - desde) * (k + 1) / n) * g;
      const c0 = Math.cos(t0) * ra;
      const c1 = Math.cos(t1) * ra;
      const y0 = cy + Math.sin(t0) * ry;
      const y1 = cy + Math.sin(t1) * ry;
      cuad(P(cara, ca - c0, y0, p), P(cara, ca + c0, y0, p), P(cara, ca + c1, y1, p), P(cara, ca - c1, y1, p), 'liso', color);
    }
  }
  function anillo(cara, p, ca, cy, r, ri, color) {
    const n = 10;
    for (let k = 0; k < n; k++) {
      const t0 = 2 * Math.PI * k / n;
      const t1 = 2 * Math.PI * (k + 1) / n;
      const q0 = P(cara, ca + Math.cos(t0) * r, cy + Math.sin(t0) * r, p);
      const q1 = P(cara, ca + Math.cos(t1) * r, cy + Math.sin(t1) * r, p);
      const q2 = P(cara, ca + Math.cos(t1) * ri, cy + Math.sin(t1) * ri, p);
      const q3 = P(cara, ca + Math.cos(t0) * ri, cy + Math.sin(t0) * ri, p);
      cuad(q0, q1, q2, q3, 'liso', color);
    }
  }
  // printed circles on the glass: [u, v, radius, colour]
  function circulos(cara, a0, a1, y0, y1, p, lista) {
    for (let i = 0; i < lista.length; i++) {
      const u = lista[i][0], v = lista[i][1], r = lista[i][2], c = lista[i][3];
      const ca = Math.min(a1 - r - 0.06, Math.max(a0 + r + 0.06, a0 + u * (a1 - a0)));
      const cy = Math.min(y1 - r - 0.06, Math.max(y0 + r + 0.06, y0 + v * (y1 - y0)));
      anillo(cara, p, ca, cy, r, r * 0.62, c);
      if (r > 0.12) { disco(cara, p, ca, cy, r * 0.34, r * 0.34, c, 3, -65, 65); }
    }
  }
  const N = 0x25282b, G = 0x87908c, M = 0x7a5a48;

  // ---------- main volumes ----------
  caja(0, W, 0, 3.4, 1.2, D, 'liso', 0xcfcfcb);
  caja(0, W, 3.4, 9.0, 0, D, 'liso', BLANCO);

  // roof
  techo(0.2, W - 0.2, 0.2, D - 0.2, 9.02, 'concreto', 0x85857f);
  caja(0, 8.5, 8.95, 9.12, -0.15, 0.2, 'concreto', 0xb9b9b4);
  caja(0, 0.2, 9.0, 9.2, 0.2, D, 'concreto', 0xb0b0aa);
  caja(0.2, W, 9.0, 9.2, D - 0.2, D, 'concreto', 0xb0b0aa);
  caja(8.5, 13.85, 8.9, 9.1, -0.65, 1.0, 'concreto', 0xc4c4bf);
  caja(13.0, 13.7, 8.9, 9.1, 1.0, D, 'concreto', 0xc4c4bf);
  caja(2.0, 5.2, 9.0, 10.3, 9.6, 12.8, 'liso', 0xc6c5bf);
  caja(1.9, 5.3, 10.3, 10.4, 9.5, 12.9, 'concreto', 0x8a8a85);
  ventana('frente', 3.0, 4.2, 9.35, 10.05, 9.6, {vidrio: OSCURO, marco: NEGRO, nx: 2});
  caja(8.2, 9.6, 9.0, 9.35, 7.5, 9.0, 'metal', 0x9fa3a5);

  // ---------- front, left block ----------
  ventana('frente', 0.45, 2.85, 7.68, 8.68, 0, {vidrio: PALIDO, marco: NEGRO, nx: 2});
  ventana('frente', 3.2, 5.8, 7.68, 8.68, 0, {vidrio: PALIDO, marco: NEGRO, nx: 2});
  pano('frente', 0.5, 0.66, 7.72, 8.64, -0.05, 'liso', NEGRO);
  pano('frente', 2.62, 2.8, 7.72, 8.64, -0.05, 'liso', NEGRO);
  pano('frente', 3.25, 3.42, 7.72, 8.64, -0.05, 'liso', NEGRO);
  pano('frente', 5.6, 5.76, 7.72, 8.64, -0.05, 'liso', NEGRO);
  circulos('frente', 0.66, 2.62, 7.72, 8.64, -0.055, [
    [0.08, 0.15, 0.16, N], [0.33, 0.68, 0.14, M], [0.58, 0.3, 0.13, G], [0.85, 0.15, 0.15, M],
    [0.93, 0.85, 0.12, N], [0.55, 0.85, 0.11, N], [0.12, 0.7, 0.1, G], [0.75, 0.6, 0.11, M], [0.36, 0.2, 0.09, N]
  ]);
  circulos('frente', 3.42, 5.6, 7.72, 8.64, -0.055, [
    [0.34, 0.25, 0.25, N], [0.62, 0.18, 0.15, M], [0.12, 0.72, 0.13, N], [0.42, 0.85, 0.11, G],
    [0.77, 0.45, 0.12, N], [0.92, 0.75, 0.14, G], [0.08, 0.2, 0.1, M], [0.63, 0.75, 0.13, G], [0.92, 0.2, 0.1, N]
  ]);

  caja(0.1, 5.95, 6.88, 7.62, -0.12, 0, 'liso', 0x24252d);
  aviso('frente', 1.9, 4.2, 7.1, 7.55, -0.14, 'MOTEO', {fondo: 0x24252d, tinta: 0xd23a36});
  aviso('frente', 2.9, 4.1, 6.92, 7.1, -0.14, 'BIKERS JEANS', {fondo: 0x24252d, tinta: 0xd23a36});

  ventana('frente', 0.25, 2.9, 5.3, 6.45, 0, {vidrio: OSCURO, marco: NEGRO, nx: 3});
  ventana('frente', 3.15, 5.9, 5.3, 6.45, 0, {vidrio: OSCURO, marco: NEGRO, nx: 3});
  pano('frente', 1.4, 1.95, 5.65, 6.25, -0.055, 'liso', 0xe6dfdc);
  disco('frente', -0.065, 1.67, 5.97, 0.22, 0.22, 0xc9656a);
  caja(0.15, 5.95, 5.2, 5.3, -0.1, 0, 'liso', 0xc8c8c4);
  caja(2.95, 5.15, 4.3, 5.18, -0.1, 0, 'liso', 0xb9bf55);
  aviso('frente', 3.0, 5.1, 4.55, 5.14, -0.12, 'Lago WINGS', {fondo: 0xb9bf55, tinta: 0x2c3022});

  // ---------- front, stair bay ----------
  caja(6.0, 8.3, 4.65, 8.95, -0.18, 0, 'liso', 0xd3d3d1);
  ventana('frente', 6.2, 8.2, 6.3, 8.7, -0.18, {vidrio: 0x93a29f, marco: NEGRO, ny: 3});
  aviso('frente', 6.75, 7.75, 7.3, 7.62, -0.235, '79-71', {fondo: 0x93a29f, tinta: 0x24282a});
  circulos('frente', 6.2, 8.2, 6.35, 7.05, -0.235, [
    [0.2, 0.5, 0.22, 0x77858a], [0.75, 0.5, 0.17, 0x7d8b8d]
  ]);
  caja(5.9, 8.75, 4.55, 4.67, -0.4, 0, 'metal', 0x9a9fa1);
  caja(7.3, 7.42, 5.1, 5.25, -0.2, -0.18, 'metal', 0x8a8a8a);
  caja(7.3, 7.5, 8.82, 8.94, -0.4, -0.18, 'metal', 0x3a3a3a);

  // extraction duct and its cap
  caja(8.3, 8.66, 4.65, 9.5, -0.68, -0.18, 'metal', 0xa9b0b3);
  for (let i = 0; i < 4; i++) {
    caja(8.28, 8.68, 5.6 + i, 5.65 + i, -0.7, -0.18, 'metal', 0x8b9295);
  }
  caja(8.2, 8.76, 9.5, 9.8, -0.78, -0.08, 'metal', 0xb4babc);
  caja(8.1, 8.86, 9.8, 10.3, -0.88, 0.02, 'metal', 0x6d716e);
  caja(8.06, 8.9, 10.3, 10.36, -0.92, 0.06, 'metal', 0x555855);

  // ---------- front, right block (projecting third floor) ----------
  caja(8.66, 13.6, 6.35, 8.9, -0.35, 0.8, 'liso', BLANCO);
  caja(8.66, 13.75, 6.35, 6.72, -0.5, 0.8, 'liso', 0xcdcdca);
  ventana('frente', 8.75, 13.52, 6.75, 8.52, -0.35, {vidrio: PALIDO, marco: NEGRO, nx: 4});
  circulos('frente', 8.75, 13.52, 6.75, 8.52, -0.405, [
    [0.155, 0.7, 0.22, N], [0.465, 0.65, 0.36, N], [0.285, 0.41, 0.14, N], [0.63, 0.8, 0.18, G],
    [0.845, 0.72, 0.27, G], [0.85, 0.35, 0.21, G], [0.035, 0.85, 0.1, N], [0.1, 0.41, 0.12, M],
    [0.27, 0.83, 0.08, G], [0.39, 0.28, 0.13, G], [0.785, 0.22, 0.12, N], [0.61, 0.4, 0.17, M],
    [0.67, 0.25, 0.12, M], [0.06, 0.15, 0.12, G]
  ]);
  ventana('der', -0.27, 0.74, 6.75, 8.52, 13.6, {vidrio: PALIDO, marco: NEGRO});
  circulos('der', -0.27, 0.74, 6.75, 8.52, 13.655, [
    [0.7, 0.75, 0.2, G], [0.75, 0.35, 0.24, N], [0.25, 0.5, 0.1, G]
  ]);

  ventana('frente', 8.75, 11.1, 4.85, 6.33, 0, {vidrio: OSCURO, marco: NEGRO, nx: 2});
  ventana('frente', 11.25, 13.22, 4.85, 6.33, 0, {vidrio: OSCURO, marco: NEGRO, nx: 2});
  ventana('der', 0.06, 0.78, 4.85, 6.33, W, {vidrio: OSCURO, marco: NEGRO});
  caja(8.7, 13.4, 4.7, 4.84, -0.15, 0, 'liso', 0x4a4c4d);

  // ---------- ground floor, front ----------
  // Lago Wings shop: recessed dark front with display on the left
  pano('frente', 0, 9.3, 0, 3.4, 1.18, 'liso', 0x25231f);
  caja(0, 0.15, 0, 3.4, 0, 1.2, 'liso', 0x3b2a22);
  caja(0.15, 1.75, 0, 0.6, 0.05, 1.2, 'liso', 0x3b2a22);
  caja(0.15, 1.75, 0.6, 3.4, 0.15, 1.2, 'liso', 0x33251f);
  ventana('frente', 0.17, 1.73, 0.62, 3.0, 0.15, {vidrio: 0x39332f, marco: 0x4a3024, nx: 4, ny: 4});
  aviso('frente', 0.35, 1.5, 2.05, 2.5, 0.06, 'WINGS', {fondo: 0xd8cf9a, tinta: 0xb8352c});
  pano('frente', 0.35, 1.5, 0.95, 2.05, 0.06, 'liso', 0xa99b58);
  ventana('frente', 1.85, 4.1, 0.1, 2.9, 1.18, {vidrio: 0x2a2f31, marco: NEGRO, nx: 3});
  caja(4.15, 4.3, 0, 3.4, 0, 1.2, 'liso', NEGRO);
  // slatted black wall with poster, teal panel
  caja(4.3, 5.35, 0, 3.4, 0.1, 1.2, 'liso', 0x202123);
  for (let i = 0; i < 13; i++) {
    caja(4.3, 5.35, 0.12 + i * 0.25, 0.22 + i * 0.25, 0.04, 0.1, 'metal', 0x303235);
  }
  caja(4.32, 5.0, 0.95, 2.6, -0.02, 0.05, 'liso', 0xcfc6a4);
  aviso('frente', 4.35, 4.97, 2.2, 2.55, -0.035, 'WINGS', {fondo: 0xcfc6a4, tinta: 0xb8352c});
  pano('frente', 4.42, 4.9, 1.75, 2.1, -0.035, 'liso', 0xb8572b);
  pano('frente', 4.42, 4.9, 1.3, 1.65, -0.035, 'liso', 0x7d4a26);
  caja(5.35, 5.95, 0, 3.4, 0.4, 1.2, 'liso', 0x3d7f74);
  // stair entrance
  for (let i = 0; i < 5; i++) {
    caja(5.95, 6.6, 0, 0.18 * (i + 1), 0.2 + i * 0.2, 1.2, 'concreto', 0x55534f);
  }
  caja(6.6, 6.75, 0, 3.4, 0, 1.2, 'metal', NEGRO);
  ventana('frente', 6.8, 8.1, 0.05, 2.75, 1.18, {vidrio: 0x2b2a29, marco: NEGRO, nx: 2});
  caja(6.75, 9.3, 2.85, 2.95, 0.05, 0.15, 'metal', NEGRO);
  caja(8.2, 9.3, 0, 3.4, 0.5, 1.2, 'liso', 0xc9c9c7);

  // La Cima enclosed terrace, wrapping the corner
  caja(9.3, 14.0, 0, 3.35, -0.9, 1.2, 'liso', NEGRO);
  caja(W, 14.0, 0, 3.35, 1.2, 4.1, 'liso', NEGRO);
  caja(9.3, 14.1, 0, 0.15, -1.02, 1.2, 'liso', 0x2a2a2a);
  caja(W, 14.12, 0, 0.15, 1.2, 4.1, 'liso', 0x2a2a2a);
  ventana('frente', 9.5, 13.9, 0.2, 2.8, -0.9, {vidrio: 0x4a5355, marco: 0xa9a698, nx: 3});
  baranda('frente', 9.5, 13.9, 0.15, -0.99, {alto: 1.1, color: 0xa08f63, cada: 0.16});
  caja(14.0, 14.06, 0.3, 2.75, -0.8, 0.35, 'liso', 0xa8773c);
  pano('der', -0.72, 0.27, 0.4, 2.66, 14.075, 'liso', 0x232625);
  aviso('der', -0.65, 0.2, 2.2, 2.5, 14.09, 'LA CIMA', {fondo: 0x232625, tinta: 0xb9d5cf});
  for (let i = 0; i < 6; i++) {
    pano('der', -0.6, 0.02 + (i % 3) * 0.06, 1.9 - i * 0.2, 1.93 - i * 0.2, 14.09, 'liso', 0x9fb5b0);
  }
  ventana('der', 0.45, 4.0, 0.2, 2.8, 14.0, {vidrio: 0x596366, marco: 0xa9a698, nx: 3});
  baranda('der', 0.45, 4.0, 0.15, 14.09, {alto: 1.15, color: 0x1b1b1b, cada: 0.16});

  // ---------- awnings, front ----------
  cuad([0, 4.3, 0], [5.2, 4.3, 0], [5.2, 3.2, -1.4], [0, 3.2, -1.4], 'liso', 0x4d6660);
  cuad([0, 4.5, 0], [1.6, 4.5, 0], [1.3, 3.75, -0.95], [0, 3.75, -0.95], 'liso', 0x77736d);
  caja(0, 5.2, 3.1, 3.22, -1.43, -1.37, 'metal', 0x3c5049);
  cuad([5.1, 4.6, -0.02], [9.35, 4.6, -0.02], [9.35, 3.3, -1.44], [5.1, 3.3, -1.44], 'liso', 0x8b847b);
  caja(5.1, 9.35, 3.2, 3.32, -1.47, -1.4, 'metal', 0x4e4a45);
  caja(5.1, 5.16, 3.2, 3.28, -1.42, 0.1, 'metal', NEGRO);
  caja(5.25, 6.15, 2.85, 3.21, -1.45, -1.41, 'liso', 0xd8d0bd);
  aviso('frente', 5.27, 6.13, 2.88, 3.18, -1.465, 'MOTEO', {fondo: 0xd8d0bd, tinta: 0x7c6440});
  cuad([9.35, 4.72, 0], [W, 4.72, 0], [14.36, 3.2, -1.44], [9.35, 3.2, -1.44], 'liso', 0x2b2c2f);
  cuad([W, 4.72, 0], [14.36, 3.2, -1.44], [14.36, 3.2, 4.2], [W, 4.72, 4.2], 'liso', 0x2b2c2f);
  caja(9.35, 14.38, 3.1, 3.22, -1.48, -1.4, 'metal', 0xd5d5d0);
  caja(14.3, 14.38, 3.1, 3.22, -1.4, 4.2, 'metal', 0xd5d5d0);
  caja(13.95, 14.32, 3.12, 3.2, 4.08, 4.18, 'metal', NEGRO);
  const brazos = [0.05, 2.6, 5.0, 9.3];
  for (let i = 0; i < brazos.length; i++) {
    caja(brazos[i], brazos[i] + 0.06, 3.12, 3.2, -1.4, 0.2, 'metal', NEGRO);
  }

  // ---------- right side: mural ----------
  const mx = 13.62;
  caja(W, mx, 4.7, 8.9, 0.8, 5.5, 'liso', 0x1d3533);
  // jungle leaves
  const hojas = [
    [1.1, 5.9, 1.9, 7.2], [1.0, 7.0, 2.2, 7.9], [1.1, 8.0, 2.1, 8.7], [2.3, 7.7, 1.3, 8.6],
    [2.5, 6.2, 1.2, 6.7], [5.3, 7.0, 4.7, 8.5], [5.35, 6.3, 4.6, 7.2], [5.2, 8.7, 4.5, 7.9],
    [5.3, 5.0, 4.5, 6.2], [2.3, 8.7, 2.8, 7.9], [1.0, 6.2, 1.5, 8.4], [5.35, 5.5, 4.4, 5.9]
  ];
  const verdes = [0x35625a, 0x477468, 0x2b5450];
  for (let i = 0; i < hojas.length; i++) {
    const z0 = hojas[i][0], y0 = hojas[i][1], z1 = hojas[i][2], y1 = hojas[i][3];
    const dz = z1 - z0;
    const dy = y1 - y0;
    const l = Math.sqrt(dz * dz + dy * dy);
    const nz = -0.15 * dy / l;
    const ny = 0.15 * dz / l;
    const mz = (z0 + z1) * 0.5;
    const my = (y0 + y1) * 0.5;
    const q = mx + 0.012;
    cuad([q, y0, z0], [q, my + ny, mz + nz], [q, y1, z1], [q, my - ny, mz - nz], 'liso', verdes[i % 3]);
  }
  // shoulders, neck, face, turban, bowl
  cuad([mx + 0.02, 4.75, 2.9], [mx + 0.02, 4.75, 5.1], [mx + 0.02, 5.6, 4.7], [mx + 0.02, 6.1, 3.5], 'liso', 0x4b3d3b);
  cuad([mx + 0.024, 5.2, 3.2], [mx + 0.024, 5.2, 4.2], [mx + 0.024, 6.6, 4.15], [mx + 0.024, 6.3, 3.3], 'liso', 0x54423e);
  disco('der', mx + 0.032, 3.45, 6.55, 0.72, 0.95, 0x6d5147, 8);
  disco('der', mx + 0.036, 3.25, 6.5, 0.42, 0.7, 0x80604f, 6);
  disco('der', mx + 0.03, 3.95, 8.25, 1.05, 0.42, 0x2f3438, 6);
  cuad([mx + 0.034, 8.4, 2.95], [mx + 0.034, 8.4, 4.95], [mx + 0.034, 8.5, 4.95], [mx + 0.034, 8.5, 2.95], 'liso', 0x59605f);
  cuad([mx + 0.026, 8.5, 3.2], [mx + 0.026, 8.5, 4.7], [mx + 0.026, 8.85, 4.5], [mx + 0.026, 8.85, 3.4], 'liso', 0x8a5a44);
  disco('der', mx + 0.042, 3.65, 7.5, 1.05, 0.6, 0x7c3f58, 8);
  const telas = [0xc9b04a, 0x4f7d5a, 0xb6536a, 0x584a80];
  for (let i = 0; i < 8; i++) {
    const z = 2.85 + i * 0.22;
    const h = 0.2 + 0.28 * Math.sin((i + 0.5) * Math.PI / 8);
    cuad([mx + 0.05, 7.5 - h, z], [mx + 0.05, 7.5 - h, z + 0.12], [mx + 0.05, 7.5 + h, z + 0.2], [mx + 0.05, 7.5 + h, z + 0.08], 'liso', telas[i % 4]);
  }
  // features
  for (let i = 0; i < 2; i++) {
    const z = 3.0 + i * 0.6;
    disco('der', mx + 0.046, z, 6.72, 0.16, 0.065, 0xd8d0c6, 3, -60, 60);
    disco('der', mx + 0.054, z, 6.72, 0.06, 0.06, 0x17120f, 3, -60, 60);
    pano('der', z - 0.2, z + 0.2, 6.87, 6.92, mx + 0.046, 'liso', 0x2b1d18);
  }
  pano('der', 3.17, 3.36, 6.3, 6.37, mx + 0.046, 'liso', 0x4b322b);
  disco('der', mx + 0.046, 3.28, 6.03, 0.24, 0.09, 0x743c3d, 4, -65, 65);
  // paint strokes
  function trazo(z0, y0, z1, y1, w, c) {
    const q = mx + 0.06;
    cuad([q, y0, z0], [q, y1, z1], [q, y1 + w, z1], [q, y0 + w, z0], 'liso', c);
  }
  trazo(3.75, 6.5, 4.25, 6.62, 0.17, 0xc3cf6a);
  trazo(4.2, 6.0, 5.0, 6.5, 0.16, 0xb9b53c);
  trazo(4.3, 5.7, 5.0, 6.35, 0.13, 0xb9b53c);
  trazo(4.3, 5.6, 5.2, 5.85, 0.13, 0xb9b53c);
  trazo(4.5, 5.0, 5.3, 5.6, 0.12, 0x8a6d8f);
  trazo(3.0, 4.8, 3.7, 5.2, 0.13, 0xb9b53c);
  // lettering
  pano('der', 0.82, 3.1, 5.18, 5.86, mx + 0.03, 'liso', 0x8fc46a);
  aviso('der', 0.88, 3.04, 5.24, 5.8, mx + 0.045, 'LA CIMA', {fondo: 0x101a16, tinta: 0xf2f5e6});
  aviso('der', 1.2, 2.8, 4.92, 5.14, mx + 0.045, 'RESTAURANTE-BAR', {fondo: 0x1d3533, tinta: 0xe8ecdc});

  // ---------- right side: windows and balconies ----------
  const circA = [
    [0.13, 0.65, 0.17, N], [0.39, 0.65, 0.29, N], [0.37, 0.23, 0.2, N], [0.61, 0.87, 0.13, G],
    [0.83, 0.55, 0.17, G], [0.82, 0.17, 0.2, N], [0.58, 0.23, 0.14, G]
  ];
  const circB = [
    [0.05, 0.25, 0.25, N], [0.14, 0.8, 0.15, G], [0.31, 0.6, 0.2, G], [0.32, 0.22, 0.15, N],
    [0.51, 0.8, 0.17, N], [0.58, 0.25, 0.2, G], [0.74, 0.6, 0.22, G], [0.88, 0.85, 0.2, N],
    [0.86, 0.5, 0.2, G], [0.79, 0.17, 0.14, N]
  ];
  const plantas = [0x3f6a35, 0x55803f, 0x2f5530];
  function tramo(z0, z1, n, lista) {
    ventana('der', z0, z1, 6.88, 8.6, W, {vidrio: PALIDO, marco: NEGRO, nx: n});
    circulos('der', z0, z1, 6.88, 8.6, W + 0.055, lista);
    // balcony
    caja(W, 14.1, 6.68, 6.78, z0 - 0.12, z1 + 0.12, 'metal', 0x2b2c2e);
    baranda('der', z0 - 0.1, z1 + 0.1, 6.78, 14.06, {alto: 1.0, color: NEGRO, cada: 0.6});
    const lados = [z0 - 0.1, z1 + 0.06];
    for (let i = 0; i < 2; i++) {
      caja(W, 14.08, 7.73, 7.78, lados[i], lados[i] + 0.04, 'metal', NEGRO);
      caja(W, 14.08, 7.25, 7.28, lados[i], lados[i] + 0.04, 'metal', NEGRO);
    }
    for (let i = 0; i < 4; i++) {
      const z = z0 + (z1 - z0) * i / 3 - 0.03;
      cuad([W, 6.1, z], [W, 6.2, z], [14.0, 6.7, z], [13.86, 6.7, z], 'metal', NEGRO);
    }
    // second floor window and planter
    ventana('der', z0, z1, 4.95, 6.4, W, {vidrio: OSCURO, marco: 0x2e2a28, nx: 3});
    caja(W, 13.62, 4.72, 4.98, z0, z1, 'liso', 0x3a3330);
    const k = Math.round((z1 - z0) / 0.36);
    for (let i = 0; i < k; i++) {
      const z = z0 + 0.05 + i * (z1 - z0 - 0.1) / k;
      const h = 0.2 + ((i * 7) % 5) * 0.09;
      cuad([13.45, 4.95, z + 0.05], [13.45, 4.95, z + 0.3], [13.6, 4.98 + h, z + 0.42], [13.6, 4.98 + h, z - 0.04], 'liso', plantas[i % 3]);
      cuad([13.36, 4.95, z + 0.12], [13.58, 4.95, z + 0.2], [13.62, 5.1 + h, z + 0.28], [13.4, 5.1 + h, z + 0.05], 'liso', 0x4a7539);
    }
  }
  tramo(5.75, 8.6, 4, circA);
  tramo(9.35, 13.95, 5, circB);
  caja(W, 13.42, 4.66, 8.9, 8.85, 9.1, 'liso', 0xe0e0dd);

  // ---------- right side: Trenddy boutique ----------
  caja(W, 13.75, 0, 3.4, 4.1, 4.3, 'liso', 0xb9b5a8);
  caja(W, 13.75, 0, 3.4, 9.6, 9.85, 'liso', 0xb9b5a8);
  pano('der', 4.3, 9.6, 0, 3.5, W + 0.01, 'liso', 0x2b2624);
  ventana('der', 5.7, 8.3, 0.05, 2.9, W + 0.01, {vidrio: 0x33302f, marco: 0x9a9a96, nx: 2});
  function vitrina(a, b) {
    caja(W, 13.6, 0, 0.25, a, b, 'liso', 0x4a4440);
    ventana('der', a, b, 0.25, 2.45, W + 0.01, {vidrio: 0x5a5a58, marco: 0xb5b2a8});
    caja(W, 13.65, 2.5, 2.95, a, b, 'liso', 0xd9b440);
    pano('der', a, b, 2.62, 2.74, 13.665, 'liso', 0x2f4a8c);
    pano('der', a, b, 2.5, 2.62, 13.665, 'liso', 0xb23a3a);
  }
  vitrina(4.3, 5.6);
  vitrina(8.4, 9.6);
  cuad([W, 4.6, 4.25], [W, 4.6, 9.8], [14.3, 3.95, 9.8], [14.3, 3.95, 4.25], 'liso', 0x8a4a6a);
  caja(14.27, 14.33, 3.5, 3.97, 4.25, 9.8, 'liso', 0x9a5277);
  aviso('der', 5.4, 8.8, 3.55, 3.93, 14.345, 'Trenddy Boutique', {fondo: 0x9a5277, tinta: 0xe6cfdb});
  caja(W, 14.3, 3.5, 3.56, 4.27, 4.33, 'metal', 0x777777);
  caja(W, 14.3, 3.5, 3.56, 9.7, 9.76, 'metal', 0x777777);
  // hanging bags
  caja(14.0, 14.04, 3.4, 3.45, 4.3, 9.75, 'metal', 0x888888);
  caja(W, 14.02, 3.4, 3.45, 4.3, 4.34, 'metal', 0x888888);
  caja(W, 14.02, 3.4, 3.45, 9.71, 9.75, 'metal', 0x888888);
  const bolsos = [0x3f62a8, 0xd9cfb8, 0x8a3f35, 0x6d4a3a, 0xd9cfb8];
  for (let i = 0; i < bolsos.length; i++) {
    caja(13.92, 14.12, 2.98, 3.41, 4.6 + i * 0.5, 4.92 + i * 0.5, 'liso', bolsos[i]);
  }

  // ---------- right side: perfume shop ----------
  caja(W, 13.75, 0, 4.4, 9.85, D, 'liso', 0x1f2022);
  cuad([W, 4.68, 9.85], [W, 4.68, D], [14.0, 4.4, D], [14.0, 4.4, 9.85], 'liso', 0x66706c);
  caja(13.75, 14.0, 3.5, 4.4, 9.85, D, 'liso', 0x232427);
  aviso('der', 12.2, 14.1, 3.9, 4.32, 14.015, 'Alfas', {fondo: 0x232427, tinta: 0xf0f0ee});
  aviso('der', 12.4, 13.9, 3.65, 3.85, 14.015, 'PERFUMES', {fondo: 0x232427, tinta: 0xd8d8d6});
  ventana('der', 10.0, 14.15, 0.45, 3.4, 13.75, {vidrio: 0x4b5250, marco: NEGRO, nx: 2});
  for (let i = 0; i < 24; i++) {
    caja(13.75, 13.8, 0.5, 1.35, 10.1 + i * 0.167, 10.18 + i * 0.167, 'liso', 0x8a6242);
  }

  // ---------- MTO rooftop sign ----------
  caja(12.75, 13.6, 9.0, 9.5, 3.4, 6.2, 'concreto', 0xcfcfca);
  caja(13.2, 13.3, 9.5, 10.35, 3.75, 5.85, 'liso', 0x17181a);
  disco('der', 13.32, 4.8, 9.5, 1.3, 1.3, 0x17181a, 8, 0, 82);
  disco('der', 13.18, 4.8, 9.5, 1.3, 1.3, 0x2a2b2d, 8, 0, 82);
  for (let i = 0; i < 14; i++) {
    const t0 = Math.PI * i / 14;
    const t1 = Math.PI * (i + 1) / 14;
    const ya = 9.5 + Math.sin(t0) * 1.35;
    const za = 4.8 + Math.cos(t0) * 1.35;
    const yb = 9.5 + Math.sin(t1) * 1.35;
    const zb = 4.8 + Math.cos(t1) * 1.35;
    cuad([13.12, ya, za], [13.38, ya, za], [13.38, yb, zb], [13.12, yb, zb], 'metal', NEGRO);
  }
  aviso('der', 4.05, 5.55, 9.97, 10.5, 13.335, 'MTO', {fondo: 0x17181a, tinta: 0xe9e9e9});
  aviso('der', 3.95, 5.65, 9.8, 9.95, 13.335, 'POWER FRICTION JEANS', {fondo: 0x17181a, tinta: 0xd0b53a});
  aviso('der', 3.7, 5.9, 9.62, 9.76, 13.335, 'www.moteobikerjeans.com', {fondo: 0x17181a, tinta: 0xd0d0d0});

  // ---------- steel pergola on the roof ----------
  const px0 = 1.6, px1 = 6.9, pz0 = 0.15, pz1 = 3.4, py = 10.15;
  const pxs = [px0, px1 - 0.1];
  const pzs = [pz0, pz1 - 0.1];
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 2; j++) {
      caja(pxs[i], pxs[i] + 0.1, 9.0, py, pzs[j], pzs[j] + 0.1, 'metal', NEGRO);
    }
    caja(px0, px1, py, py + 0.14, pzs[i], pzs[i] + 0.1, 'metal', NEGRO);
    caja(pxs[i], pxs[i] + 0.1, py, py + 0.14, pz0, pz1, 'metal', NEGRO);
  }
  caja(px0, px1, py + 0.02, py + 0.1, 1.72, 1.8, 'metal', NEGRO);
  function barra(x0, z0, x1, z1) {
    const dx = x1 - x0;
    const dz = z1 - z0;
    const l = Math.sqrt(dx * dx + dz * dz);
    const nx = -0.04 * dz / l;
    const nz = 0.04 * dx / l;
    const y = py + 0.06;
    cuad([x0 + nx, y, z0 + nz], [x1 + nx, y, z1 + nz], [x1 - nx, y, z1 - nz], [x0 - nx, y, z0 - nz], 'metal', NEGRO);
    cuad([x0, y - 0.05, z0], [x1, y - 0.05, z1], [x1, y + 0.05, z1], [x0, y + 0.05, z0], 'metal', NEGRO);
  }
  for (let i = 0; i < 6; i++) {
    const a = px0 + 0.1 + i * 0.85;
    const b = a + 0.85;
    if (i % 2 === 1) {
      barra(a, 0.2, b, 1.76);
      barra(a, 3.3, b, 1.76);
    } else {
      barra(a, 1.76, b, 0.2);
      barra(a, 1.76, b, 3.3);
    }
    if (i > 0) { barra(a, 0.2, a, 3.3); }
  }

  // ---------- back (inferred) and left party wall ----------
  function ventanaFondo(a0, a1, b0, b1) {
    ventana('fondo', a0, a1, b0, b1, D, {vidrio: OSCURO, marco: NEGRO, nx: 2});
  }
  rejilla(0.8, 12.6, 5.0, 6.3, 4, 1, ventanaFondo, {margenX: 0.6, margenY: 0.05});
  rejilla(0.8, 12.6, 7.1, 8.4, 4, 1, ventanaFondo, {margenX: 0.6, margenY: 0.05});
  pano('fondo', 5.8, 6.9, 0, 2.3, D + 0.02, 'metal', 0x4a4d4f);
  pano('izq', 1.2, D, 0, 0.5, 0, 'concreto', GRIS);
}
