export const medidas = { ancho: 6.7, fondo: 26, alto: 4.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.7, D = 26, R = 3.2;
  const BLANCO = 0xc9cac8, GRIS = 0x9a9c9b, NEGRO = 0x23262a, HIERRO = 0x30343a;
  const VERDE = 0x4c6b45, LAMINA = 0x6b6c69, LAMINA2 = 0x5a5b59, PISO = 0x7d4a3c;
  const OSCURO = 0x1b2126;

  // ---- Volumes: long low shed with an open entrance passage ----
  caja(0, W, 0, 3.5, R, D, 'concreto', GRIS);
  caja(0, 0.35, 0, 3.5, 0, R, 'ladrillo', BLANCO);
  caja(W - 0.35, W, 0, 3.5, 0, R, 'liso', 0xb4b9bd);
  caja(0.35, W - 0.35, 3.38, 3.5, 0, R, 'metal', NEGRO);
  caja(0.35, W - 0.35, 0, 0.05, 0, R, 'liso', PISO);
  // lintel above the entrance
  caja(0, W, 2.8, 3.61, -0.02, 0.14, 'metal', NEGRO);

  // painted brick courses on the left pillar
  for (let i = 0; i < 13; i++) {
    const y = 0.2 + i * 0.2;
    caja(0, 0.35, y, y + 0.015, -0.008, 0, 'liso', 0x9b9d9c);
  }
  // grey base on both pillars
  caja(0, 0.35, 0, 0.18, -0.02, 0, 'concreto', 0x77787a);
  caja(W - 0.35, W, 0, 0.18, -0.02, 0, 'concreto', 0x77787a);

  // ---- Back of the passage: dark stall fronts ----
  pano('frente', 0.35, W - 0.35, 0.05, 3.38, R - 0.01, 'liso', 0x2a2b2b);
  rejilla(0.45, W - 0.45, 0.6, 2.95, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, R - 0.02,
      {vidrio: OSCURO, marco: 0x3a3d3f, nx: 1, ny: 2});
  }, {margenX: 0.06, margenY: 0.04});
  // ceiling beams
  for (let i = 1; i < 4; i++) {
    caja(0.35, W - 0.35, 3.24, 3.4, i * 0.8, i * 0.8 + 0.08, 'metal', 0x3a3a38);
  }

  // ---- Wrought iron gates ----
  function reja(a0, a1) {
    const z0 = 0.03, z1 = 0.08;
    pano('frente', a0, a1, 0.8, 2.8, 0.13, 'vidrio', OSCURO);
    pano('frente', a0, a1, 0.05, 0.8, 0.13, 'liso', 0x35383a);
    caja(a0, a0 + 0.07, 0, 2.82, 0.01, 0.14, 'metal', HIERRO);
    caja(a1 - 0.07, a1, 0, 2.82, 0.01, 0.14, 'metal', HIERRO);
    for (const y of [0.05, 0.8, 1.35, 2.15, 2.74]) {
      caja(a0, a1, y, y + 0.05, z0 - 0.01, 0.13, 'metal', HIERRO);
    }
    const n = Math.round((a1 - a0) / 0.13);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.011, x + 0.011, 0.05, 2.78, z0, z1, 'metal', HIERRO);
    }
    // central round ornament
    const cx = (a0 + a1) / 2, cy = 1.775, N = 14;
    const r1 = Math.min(0.39, (a1 - a0) / 2 - 0.06), r0 = r1 - 0.04;
    for (let i = 0; i < N; i++) {
      const t = i * 2 * Math.PI / N, u = (i + 1) * 2 * Math.PI / N;
      cuad([cx + r0 * Math.cos(t), cy + r0 * Math.sin(t), 0.025],
           [cx + r1 * Math.cos(t), cy + r1 * Math.sin(t), 0.025],
           [cx + r1 * Math.cos(u), cy + r1 * Math.sin(u), 0.025],
           [cx + r0 * Math.cos(u), cy + r0 * Math.sin(u), 0.025], 'metal', 0x454a50);
    }
  }
  reja(0.35, 1.6);
  reja(5.1, W - 0.35);

  // leaves folded open into the passage
  function hoja(x) {
    const z0 = 0.14, z1 = 1.55;
    for (const y of [0.05, 0.8, 1.35, 2.15, 2.75]) {
      caja(x, x + 0.05, y, y + 0.05, z0, z1, 'metal', HIERRO);
    }
    for (let i = 0; i <= 10; i++) {
      const z = z0 + (z1 - z0 - 0.03) * i / 10;
      caja(x + 0.01, x + 0.04, 0.04, 2.8, z, z + 0.03, 'metal', HIERRO);
    }
  }
  hoja(1.54);
  hoja(5.11);

  // white ventilation grating at the foot of the left gate
  caja(0.5, 1.4, 0.08, 0.82, -0.04, 0.04, 'metal', 0xb9bab4);
  rejilla(0.56, 1.34, 0.14, 0.76, 6, 5, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.045, 'liso', 0x6d706d);
  }, {margenX: 0.018, margenY: 0.018});

  // meter boxes on the left pillar
  caja(0.04, 0.32, 1.95, 2.42, -0.16, 0, 'metal', 0xa9adad);
  pano('frente', 0.09, 0.27, 2.1, 2.34, -0.165, 'liso', 0x5d6466);
  caja(0.05, 0.31, 0.2, 0.85, -0.12, 0, 'liso', 0xc4bb99);
  pano('frente', 0.1, 0.26, 0.55, 0.77, -0.125, 'liso', 0x6a675b);
  caja(0.16, 0.2, 0.85, 1.95, -0.05, 0, 'metal', 0x8b8d8c);

  // ---- PLAZA 124 sign ----
  caja(1.75, 4.95, 2.72, 3.46, -0.12, 0, 'metal', 0x3c5638);
  aviso('frente', 1.79, 4.91, 2.76, 3.42, -0.13, 'PLAZA 124', {fondo: VERDE, tinta: 0xd3d65a});
  // small emblem and card at the ends of the sign
  pano('frente', 1.9, 2.17, 3.02, 3.26, -0.137, 'liso', 0xb9c58a);
  pano('frente', 1.96, 2.11, 2.9, 2.98, -0.137, 'liso', 0xb9c58a);
  pano('frente', 4.42, 4.8, 2.86, 3.02, -0.137, 'liso', 0xd8dcc4);
  // house number
  pano('frente', 5.35, 5.7, 2.9, 3.02, -0.026, 'liso', 0xd0d0c8);

  // ---- Corrugated metal roof: low gable along the depth ----
  const yF = 3.6, yC = 4.15, zF = -0.5, zC = 13;
  const n = 28, w = W / n;
  for (let i = 0; i < n; i++) {
    const h = i % 2 ? 0.04 : 0;
    const x0 = i * w, x1 = x0 + w;
    const luz = i % 8 === 5;
    const c = luz ? 0xa9b0a8 : (i % 2 ? LAMINA : LAMINA2);
    inclinado(x0, x1, yF + h, zF, yC + h, zC, 'metal', c);
    inclinado(x0, x1, yC + h, zC, yF + h, D, 'metal', c);
    // corrugated front edge
    caja(x0, x1, yF - 0.05, yF + h, zF, zF + 0.04, 'metal', i % 2 ? 0x55575a : 0x3b3d3f);
  }
  caja(0, W, yC - 0.02, 4.2, zC - 0.12, zC + 0.12, 'metal', 0x747572);
  // underside and brackets of the eave
  caja(0, W, 3.52, 3.57, -0.47, 0, 'metal', 0x35373a);
  for (const x of [0.03, 1.65, 3.32, 4.98, W - 0.08]) {
    caja(x, x + 0.05, 3.42, 3.53, -0.45, 0, 'metal', HIERRO);
  }

  // side gables closing the gap between walls and roof
  const y0 = yF + (yC - yF) * 0.5 / 13.5;
  for (const x of [0, W]) {
    cuad([x, 3.5, 0], [x, y0, 0], [x, yC, zC], [x, 3.5, zC], 'concreto', GRIS);
    cuad([x, 3.5, zC], [x, yC, zC], [x, yF, D], [x, 3.5, D], 'concreto', GRIS);
  }
  pano('fondo', 0, W, 3.5, 3.64, D, 'concreto', GRIS);

  // ---- Blank party walls with shallow concrete ribs hidden inside the lot ----
  for (let i = 1; i < 6; i++) {
    const z = R + i * 3.8;
    pano('izq', z, z + 0.25, 0, 3.5, -0.004, 'concreto', 0x8a8c8b);
    pano('der', z, z + 0.25, 0, 3.5, W + 0.004, 'concreto', 0x8a8c8b);
  }

  // ---- Back facade ----
  pano('fondo', 0.7, 1.7, 0, 2.2, D + 0.004, 'metal', 0x4a4e50);
  ventana('fondo', 2.4, 3.9, 1.2, 2.4, D, {vidrio: 0x44525a, marco: 0x55585a, saliente: 0.03, nx: 2});
  ventana('fondo', 4.5, 6.0, 1.2, 2.4, D, {vidrio: 0x44525a, marco: 0x55585a, saliente: 0.03, nx: 2});
}
