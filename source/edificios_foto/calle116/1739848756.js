export const medidas = { ancho: 10.1, fondo: 31.3, alto: 7.1 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, F = 31.3, R = 7, M = W / 2;
  const BLANCO = 0xd9d8d2, MURO = 0xb9b6ad, AMAR = 0xe3a11f, OSC = 0x2b2d30;
  const TECHO = 0x74797c, GRIS = 0x8b8d8c, NARANJA = 0xdf8a25;
  const EAVE = 6.35, RIDGE = 7.02;

  // ---------- Massing ----------
  caja(0, W, 0, 6.2, R, F, 'concreto', MURO);            // rear workshop hall
  caja(0, 0.45, 0, 3.6, 0, R, 'liso', BLANCO);           // left pillar and wall
  caja(9.55, W, 0, 3.6, 0, R, 'liso', BLANCO);           // right pillar and wall
  caja(0, W, 3.6, 6.2, 0, R, 'liso', BLANCO);            // upper front volume

  // ---------- Open service bay ----------
  cuad([0.45, 3.58, 0], [9.55, 3.58, 0], [9.55, 3.58, R], [0.45, 3.58, R], 'liso', 0x77797a);
  techo(0.45, 9.55, 0, R, 0.03, 'concreto', 0x77756f);
  pano('frente', 0.45, 9.55, 0.03, 3.58, R - 0.02, 'liso', 0xa9aaa6);
  pano('frente', 0.45, 9.55, 2.75, 3.15, R - 0.04, 'liso', NARANJA);
  for (let i = 1; i < 4; i++) {
    caja(0.45, 9.55, 3.4, 3.6, i * 1.75 - 0.06, i * 1.75 + 0.06, 'metal', 0x5b5e60);
  }
  // red tool cabinets and counter against the back wall
  caja(3.3, 6.0, 0, 1.15, R - 0.7, R, 'metal', 0xa8402a);
  caja(3.3, 6.0, 1.15, 1.22, R - 0.75, R, 'metal', 0x3a3a3a);
  for (let i = 1; i < 5; i++) {
    pano('frente', 3.3 + i * 0.54 - 0.02, 3.3 + i * 0.54 + 0.02, 0.1, 1.1, R - 0.72, 'liso', 0x5c2218);
  }
  // tyre racks
  caja(6.5, 9.3, 0, 1.9, R - 0.6, R, 'metal', 0x4a4c4e);
  rejilla(6.55, 9.25, 0.1, 1.85, 7, 3, (a0, a1, y0, y1) => {
    caja(a0 + 0.04, a1 - 0.04, y0 + 0.04, y1 - 0.06, R - 0.75, R - 0.6, 'liso', 0x17181a);
  });
  // back office door and window
  caja(1.0, 2.0, 0, 2.1, R - 0.08, R, 'liso', 0x4d5356);
  ventana('frente', 2.2, 3.1, 1.1, 2.2, R - 0.04, {vidrio: 0x3a464d, marco: 0xd0d0cc});

  // yellow advertising banners at the left of the entrance
  caja(0.45, 1.3, 0, 2.75, 0.35, 0.43, 'liso', 0xe8c71f);
  pano('frente', 0.53, 1.22, 2.15, 2.6, 0.335, 'liso', 0x24344f);
  pano('frente', 0.53, 1.22, 1.75, 1.95, 0.335, 'liso', 0x2b2d30);
  pano('frente', 0.6, 1.15, 0.95, 1.55, 0.335, 'liso', 0xf0eee2);
  pano('frente', 0.53, 1.22, 0.4, 0.65, 0.335, 'liso', 0x24344f);
  caja(1.45, 2.15, 0, 2.3, 0.9, 0.97, 'liso', 0xe8c71f);
  pano('frente', 1.52, 2.08, 1.75, 2.15, 0.885, 'liso', 0x2b2d30);
  pano('frente', 1.52, 2.08, 0.8, 1.45, 0.885, 'liso', 0x24344f);

  // pillar bands
  for (const [a, b] of [[0, 0.45], [9.55, W]]) {
    pano('frente', a, b, 0, 0.9, -0.012, 'liso', 0x9d9d99);
    pano('frente', a, b, 1.2, 1.6, -0.012, 'liso', NARANJA);
  }
  pano('der', 0, R, 1.2, 1.6, 0.462, 'liso', NARANJA);
  pano('izq', 0, R, 1.2, 1.6, 9.538, 'liso', NARANJA);

  // ---------- White lintel ----------
  caja(0, W, 3.55, 4.12, -0.08, 0, 'liso', 0xe0dfda);
  caja(0.45, 9.55, 3.48, 3.55, -0.06, 0.1, 'metal', 0x55585a);
  caja(4.85, 5.3, 3.72, 3.9, -0.11, -0.08, 'liso', 0x3f7a55);

  // ---------- Ribbon of eight windows ----------
  pano('frente', 0.22, 9.88, 4.12, 5.5, -0.01, 'liso', 0x3b3e40);
  rejilla(0.27, 9.83, 4.16, 5.48, 8, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, -0.02, {vidrio: 0x46525a, marco: 0x34373a, grosor: 0.05, saliente: 0.05});
  });

  // ---------- Fascia sign ----------
  caja(0, W, 5.48, 6.55, -0.28, 0, 'liso', AMAR);
  pano('frente', 0, W, 5.48, 5.54, -0.29, 'liso', 0xb57d18);
  aviso('frente', 2.5, 7.55, 5.58, 6.36, -0.295, 'ENERGITECA', {fondo: AMAR, tinta: 0x20242c});
  // blue swoosh with red dot above the lettering
  const n = 10, xa = 3.65, xb = 6.0;
  const arco = t => 6.17 + 0.27 * Math.sin(Math.PI * (0.05 + 0.72 * t));
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    const x0 = xa + (xb - xa) * t0, x1 = xa + (xb - xa) * t1;
    const g0 = 0.015 + 0.05 * t0, g1 = 0.015 + 0.05 * t1;
    cuad([x0, arco(t0) - g0, -0.305], [x1, arco(t1) - g1, -0.305],
         [x1, arco(t1), -0.305], [x0, arco(t0), -0.305], 'liso', 0x2c5794);
  }
  cuad([5.41, 6.41, -0.31], [5.5, 6.32, -0.31], [5.59, 6.41, -0.31], [5.5, 6.5, -0.31], 'liso', 0xc43127);
  // metal cap on the sign
  caja(0, W, 6.55, 6.59, -0.3, 0.05, 'metal', 0x4a4a46);

  // ---------- Low gabled metal roof ----------
  cuad([0, EAVE, 0], [M, RIDGE, 0], [M, RIDGE, F], [0, EAVE, F], 'metal', TECHO);
  cuad([M, RIDGE, 0], [W, EAVE, 0], [W, EAVE, F], [M, RIDGE, F], 'metal', TECHO);
  for (const z of [0, F]) {
    const c = z === 0 ? OSC : MURO;
    cuad([0, 6.15, z], [M, 6.15, z], [M, RIDGE, z], [0, EAVE, z], 'liso', c);
    cuad([M, 6.15, z], [W, 6.15, z], [W, EAVE, z], [M, RIDGE, z], 'liso', c);
  }
  caja(0, 0.15, 6.15, 6.45, 0, F, 'concreto', GRIS);
  caja(W - 0.15, W, 6.15, 6.45, 0, F, 'concreto', GRIS);
  caja(M - 0.15, M + 0.15, 6.96, 7.08, 0, F, 'metal', 0x5f6466);
  // roof seams and translucent sheets
  const yT = x => EAVE + (RIDGE - EAVE) * (x <= M ? x / M : (W - x) / M);
  const franja = (x0, x1, z0, z1, d, mat, col) =>
    cuad([x0, yT(x0) + d, z0], [x1, yT(x1) + d, z0], [x1, yT(x1) + d, z1], [x0, yT(x0) + d, z1], mat, col);
  for (let z = 1; z < F - 0.5; z += 1) {
    franja(0.15, M - 0.15, z, z + 0.06, 0.015, 'metal', 0x5d6264);
    franja(M + 0.15, W - 0.15, z, z + 0.06, 0.015, 'metal', 0x5d6264);
  }
  for (let i = 0; i < 5; i++) {
    const z = 4.1 + i * 5.5;
    franja(1.0, 4.3, z, z + 0.85, 0.025, 'liso', 0xc3cccb);
    franja(5.8, 9.1, z, z + 0.85, 0.025, 'liso', 0xc3cccb);
  }

  // ---------- Back facade ----------
  rejilla(0.8, 9.3, 4.2, 5.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.2, a1 - 0.2, y0, y1, F - 0.07, {vidrio: 0x46525a, marco: 0x4a4d4f, nx: 2});
    pano('fondo', a0 + 0.2, a1 - 0.2, y0, y1, F - 0.005, 'vidrio', 0x46525a);
  });
  pano('fondo', 4.4, 5.5, 0, 2.2, F, 'metal', 0x55595b);
}
