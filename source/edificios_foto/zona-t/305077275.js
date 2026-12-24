export const medidas = { ancho: 10.2, fondo: 16.1, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 0.4, G = 0.6, D = 1.5;      // facade plane, glass plane, recessed entrance plane
  const W = 10.1, H = 5.8, R = 5.5;
  const NEGRO = 0x2c2c30, JUNTA = 0x3d3d42, MARCO = 0x17171a, AZUL = 0x6f90c8;
  const CORTINA = 0x5c4b42, CORT2 = 0x66564a, LADO = 0x8e8a82, BLANCO = 0xd9d5ca;

  // ---------- main two-storey mass ----------
  caja(0, 3.65, 0, 2.8, G, 11.3, 'concreto', LADO);
  caja(5.85, W, 0, 2.8, G, 11.3, 'concreto', LADO);
  caja(3.65, 5.85, 0, 2.8, D, 11.3, 'concreto', LADO);
  caja(0, W, 2.8, R, G, 11.3, 'concreto', LADO);
  caja(0, 5.6, 0, R, 11.3, 15.9, 'concreto', LADO);
  techo(0, W, G, 11.3, R + 0.01, 'concreto', 0x77756f);
  techo(0, 5.6, 11.3, 15.9, R + 0.01, 'concreto', 0x77756f);

  // ---------- black tiled front skin ----------
  const piel = (a, b, c, d) => caja(a, b, c, d, F, G, 'liso', NEGRO);
  piel(0, 0.3, 0, 2.75);
  piel(1.45, 3.35, 0, 0.8);
  piel(3.35, 3.65, 0, 2.75);
  piel(5.85, 6.05, 0, 2.75);
  piel(6.05, 9.85, 0, 0.8);
  piel(9.85, W, 0, 2.75);
  piel(0, W, 2.75, 3.95);
  piel(0, 0.35, 3.95, 5.4);
  piel(3.4, 3.6, 3.95, 5.4);
  piel(5.73, 5.95, 3.95, 5.4);
  piel(9.85, W, 3.95, 5.4);
  caja(0, W, 5.4, H, F, G + 0.05, 'liso', NEGRO);
  caja(0, W, H, H + 0.04, F - 0.03, G + 0.08, 'liso', 0x3a3a3e);
  // side and rear parapets
  caja(0, 0.15, R, H, G + 0.05, 15.9, 'concreto', LADO);
  caja(W - 0.15, W, R, H, G + 0.05, 11.3, 'concreto', LADO);
  caja(0.15, 5.6, R, H, 15.75, 15.9, 'concreto', LADO);
  caja(5.6, W - 0.15, R, H, 11.15, 11.3, 'concreto', LADO);
  // dark return on both corners
  pano('izq', F, 1.0, 0, H, -0.0, 'liso', NEGRO);
  pano('der', F, 1.0, 0, H, W + 0.01, 'liso', NEGRO);

  // tile joints
  const jz = F - 0.008;
  for (const y of [3.05, 3.35, 3.65]) pano('frente', 0, W, y - 0.006, y + 0.006, jz, 'liso', JUNTA);
  pano('frente', 0, W, 5.594, 5.606, jz, 'liso', JUNTA);
  for (let i = 1; i < 17; i++) {
    const x = i * 0.6;
    if (x < W - 0.05) {
      pano('frente', x - 0.006, x + 0.006, 2.75, 3.95, jz, 'liso', JUNTA);
      pano('frente', x - 0.006, x + 0.006, 5.4, H, jz, 'liso', JUNTA);
      if ((x > 1.5 && x < 3.3) || (x > 6.1 && x < 9.8)) pano('frente', x - 0.006, x + 0.006, 0, 0.8, jz, 'liso', JUNTA);
    }
  }
  pano('frente', 1.45, 3.65, 0.394, 0.406, jz, 'liso', JUNTA);
  pano('frente', 5.85, W, 0.394, 0.406, jz, 'liso', JUNTA);
  for (let y = 0.4; y < 2.7; y += 0.4) {
    pano('frente', 0, 0.3, y - 0.006, y + 0.006, jz, 'liso', JUNTA);
    pano('frente', 3.35, 3.65, y - 0.006, y + 0.006, jz, 'liso', JUNTA);
    pano('frente', 5.85, 6.05, y - 0.006, y + 0.006, jz, 'liso', JUNTA);
    pano('frente', 9.85, W, y - 0.006, y + 0.006, jz, 'liso', JUNTA);
  }

  // ---------- upper windows, blue frames ----------
  const bV = (x, y0, y1) => caja(x - 0.025, x + 0.025, y0, y1, G - 0.09, G, 'metal', AZUL);
  const bH = (a, b, y) => caja(a, b, y - 0.025, y + 0.025, G - 0.09, G, 'metal', AZUL);
  const alta = (a, b, arriba, abajo, hojas) => {
    ventana('frente', a, b, 3.95, 5.4, G, {vidrio: CORTINA, marco: AZUL, grosor: 0.05, saliente: 0.08});
    bH(a, b, 5.06);
    bH(a, b, 4.18);
    for (const x of arriba) bV(x, 5.06, 5.4);
    for (const x of abajo) bV(x, 4.18, 5.06);
    for (const [p, q] of hojas) // sliding / opening sashes with a heavier frame
      ventana('frente', p, q, 4.2, 5.04, G - 0.05, {vidrio: CORT2, marco: 0x86a5da, grosor: 0.05, saliente: 0.06});
  };
  alta(0.35, 3.4, [1.55, 2.48], [1.2, 2.02, 2.66], [[0.42, 1.2], [2.66, 3.34]]);
  alta(3.6, 5.73, [4.7], [4.32, 5.03], []);
  alta(5.95, 9.85, [7.35, 8.32], [6.7, 7.47, 8.25, 9.05], [[6.7, 7.47], [8.25, 9.05]]);

  // ---------- ground floor windows ----------
  ventana('frente', 1.45, 3.35, 0.8, 2.75, G, {vidrio: CORT2, marco: MARCO, grosor: 0.06, saliente: 0.08, nx: 2, ny: 2});
  ventana('frente', 6.05, 9.85, 0.8, 2.75, G, {vidrio: CORT2, marco: MARCO, grosor: 0.06, saliente: 0.08, nx: 4, ny: 2});

  // service door at the left with glazed transom
  caja(0.3, 1.45, 0, 2.38, G - 0.08, G, 'metal', 0x222126);
  for (let i = 1; i < 6; i++) pano('frente', 0.3 + i * 0.19, 0.315 + i * 0.19, 0.05, 2.33, G - 0.09, 'metal', 0x37363c);
  ventana('frente', 0.3, 1.45, 2.38, 2.75, G, {vidrio: CORTINA, marco: MARCO, grosor: 0.05, saliente: 0.08, nx: 2});
  // white-framed meter box
  caja(0.06, 0.29, 1.55, 2.2, F - 0.03, F, 'metal', 0xc9c9c6);
  pano('frente', 0.09, 0.26, 1.59, 2.16, F - 0.04, 'liso', 0x3b3b40);

  // ---------- recessed entrance ----------
  caja(3.65, 5.85, 2.35, 2.8, F + 0.08, D, 'liso', 0x202024);
  caja(3.65, 5.85, 0, 0.08, F, D, 'liso', 0xd2d3d2);
  cuad([3.65, 0, G], [4.05, 0, D], [4.05, 2.35, D], [3.65, 2.35, G], 'liso', 0x242428);
  cuad([5.85, 0, G], [5.5, 0, D], [5.5, 2.35, D], [5.85, 2.35, G], 'liso', 0x242428);
  ventana('frente', 4.05, 5.5, 0.08, 2.35, D, {vidrio: 0x34403f, marco: MARCO, grosor: 0.07, saliente: 0.07});
  for (const x of [4.42, 4.78, 5.14]) caja(x - 0.025, x + 0.025, 0.08, 2.35, D - 0.07, D, 'metal', MARCO);
  caja(4.69, 4.72, 0.85, 1.45, D - 0.12, D, 'metal', 0xa9a294);
  caja(4.84, 4.87, 0.85, 1.45, D - 0.12, D, 'metal', 0xa9a294);
  // notices on the door
  caja(4.17, 4.34, 1.45, 1.72, D - 0.04, D, 'liso', 0xd8c878);
  caja(4.93, 5.09, 1.45, 1.7, D - 0.04, D, 'liso', 0xdfe6ee);
  caja(5.19, 5.36, 1.45, 1.7, D - 0.04, D, 'liso', 0xdfe6ee);
  pano('frente', 4.95, 5.07, 1.55, 1.66, D - 0.05, 'liso', 0x4a7fc0);
  pano('frente', 5.21, 5.34, 1.55, 1.66, D - 0.05, 'liso', 0x4a7fc0);
  // small purple plates on both piers
  caja(3.44, 3.55, 2.12, 2.22, F - 0.015, F, 'liso', 0x8a4a9c);
  caja(5.9, 6.0, 2.12, 2.22, F - 0.015, F, 'liso', 0x8a4a9c);

  // ---------- COIB logo ----------
  const LZ = F - 0.02, CEL = 0x3f86d8;
  const arco = (cx, cy, rx, ry, g, t0, t1, n) => {
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      const q = (t, k) => [cx + (rx - k) * Math.cos(t), cy + (ry - k) * Math.sin(t), LZ];
      cuad(q(a, 0), q(b, 0), q(b, g), q(a, g), 'liso', CEL);
    }
  };
  const PI = Math.PI;
  arco(3.66, 3.56, 0.25, 0.22, 0.075, PI * 0.22, PI * 1.78, 14);
  arco(4.10, 3.56, 0.25, 0.22, 0.075, 0, PI * 2, 18);
  caja(4.39, 4.47, 3.34, 3.66, LZ, F, 'liso', CEL);
  caja(4.39, 4.47, 3.71, 3.79, LZ, F, 'liso', CEL);
  caja(4.54, 4.62, 3.34, 3.8, LZ, F, 'liso', CEL);
  arco(4.66, 3.68, 0.17, 0.12, 0.065, -PI / 2, PI / 2, 8);
  arco(4.66, 3.46, 0.2, 0.125, 0.065, -PI / 2, PI / 2, 8);
  caja(4.93, 4.955, 3.3, 3.84, LZ, F, 'liso', CEL);
  // three teeth
  const diente = (x, c) => {
    caja(x, x + 0.27, 3.52, 3.76, LZ, F, 'liso', c);
    caja(x + 0.03, x + 0.12, 3.76, 3.8, LZ, F, 'liso', c);
    caja(x + 0.15, x + 0.24, 3.76, 3.8, LZ, F, 'liso', c);
    cuad([x, 3.52, LZ], [x + 0.11, 3.52, LZ], [x + 0.08, 3.36, LZ], [x + 0.02, 3.36, LZ], 'liso', c);
    cuad([x + 0.16, 3.52, LZ], [x + 0.27, 3.52, LZ], [x + 0.25, 3.36, LZ], [x + 0.19, 3.36, LZ], 'liso', c);
  };
  diente(5.04, 0xe0567a);
  diente(5.33, 0x3fa878);
  diente(5.62, 0x4a90dc);
  pano('frente', 5.1, 5.13, 3.67, 3.7, LZ - 0.008, 'liso', 0xffffff);
  pano('frente', 5.2, 5.23, 3.67, 3.7, LZ - 0.008, 'liso', 0xffffff);
  pano('frente', 5.11, 5.22, 3.58, 3.6, LZ - 0.008, 'liso', 0xffffff);
  pano('frente', 5.33, 5.6, 3.63, 3.645, LZ - 0.008, 'liso', 0xe8e8e8);
  pano('frente', 5.43, 5.5, 3.605, 3.67, LZ - 0.008, 'liso', 0xffffff);
  aviso('frente', 3.4, 5.0, 3.16, 3.28, LZ, 'CLINICAS ODONTOLOGICAS', {fondo: NEGRO, tinta: 0xe6e6e6});
  aviso('frente', 3.4, 5.0, 3.02, 3.14, LZ, 'INTEGRADAS DE BOGOTA', {fondo: NEGRO, tinta: 0xe6e6e6});

  // ---------- floodlights on the parapet corners ----------
  for (const x of [0.2, 9.75]) {
    caja(x, x + 0.04, H, H + 0.2, F + 0.08, F + 0.12, 'metal', 0x55555a);
    caja(x - 0.1, x + 0.14, H + 0.16, H + 0.28, F - 0.06, F + 0.14, 'metal', 0x3c3c40);
  }

  // ---------- set-back third level ----------
  const X0 = 2.2, X1 = 9.8, Z0 = 3.4, Z1 = 11.1, T = 7.45, ZM = 7.25, C = 8.05;
  caja(X0, X1, R, T, Z0, Z1, 'liso', BLANCO);
  for (const [a, b, n] of [[2.6, 5.15, 3], [5.4, 6.3, 1], [6.5, 7.95, 2], [8.2, 9.6, 2]])
    ventana('frente', a, b, 6.2, 7.2, Z0, {vidrio: 0x3a4146, marco: 0x26262a, grosor: 0.05, saliente: 0.05, nx: n});
  // corrugated pitched roof with grey eaves
  const E0 = Z0 - 0.35, E1 = 11.25, TEJA = 0x777a74;
  inclinado(X0 - 0.1, X1 + 0.1, T + 0.08, E0, C, ZM, 'metal', TEJA);
  inclinado(X0 - 0.1, X1 + 0.1, C, ZM, T + 0.08, E1, 'metal', TEJA);
  caja(X0 - 0.1, X1 + 0.1, T - 0.08, T + 0.08, E0, E1, 'concreto', 0x6b6c69);
  for (const x of [X0, X1])
    cuad([x, T, E0 + 0.1], [x, T, E1 - 0.1], [x, C - 0.01, ZM], [x, C - 0.01, ZM], 'liso', BLANCO);
  for (let i = 0; i <= 38; i++) {
    const x = X0 - 0.08 + i * 0.2;
    cuad([x, T + 0.1, E0], [x + 0.07, T + 0.1, E0], [x + 0.07, C + 0.02, ZM], [x, C + 0.02, ZM], 'metal', 0x8d908a);
  }
  // TV antenna
  caja(5.6, 5.63, C - 0.15, 8.7, ZM, ZM + 0.03, 'metal', 0x8a8a8a);
  caja(5.3, 5.95, 8.55, 8.58, ZM, ZM + 0.03, 'metal', 0x8a8a8a);
  for (const x of [5.32, 5.48, 5.76, 5.9]) caja(x, x + 0.02, 8.46, 8.67, ZM, ZM + 0.03, 'metal', 0x8a8a8a);

  // ---------- rear facades (inferred) ----------
  const tras = {vidrio: 0x4a5558, marco: 0xb9b9b5, grosor: 0.06, saliente: 0.05, nx: 2};
  ventana('fondo', 0.7, 2.3, 3.8, 5.1, 15.9, tras);
  ventana('fondo', 3.2, 4.8, 3.8, 5.1, 15.9, tras);
  ventana('fondo', 0.7, 2.3, 1.0, 2.4, 15.9, tras);
  caja(3.5, 4.5, 0, 2.2, 15.9, 15.95, 'metal', 0x55585a);
  ventana('fondo', 6.3, 7.7, 3.8, 5.1, 11.3, tras);
  ventana('fondo', 8.3, 9.6, 3.8, 5.1, 11.3, tras);
  ventana('fondo', 6.3, 7.7, 1.0, 2.4, 11.3, tras);
  caja(8.4, 9.4, 0, 2.2, 11.27, 11.3, 'metal', 0x55585a);
  pano('fondo', 8.4, 9.4, 0, 2.2, 11.32, 'metal', 0x55585a);
  ventana('der', 12.4, 14.4, 3.8, 5.1, 5.6, tras);
  ventana('der', 12.4, 14.4, 1.0, 2.4, 5.6, tras);
  for (const a of [2.8, 5.3, 7.8]) ventana('fondo', a, a + 1.5, 6.2, 7.2, Z1, tras);
}
