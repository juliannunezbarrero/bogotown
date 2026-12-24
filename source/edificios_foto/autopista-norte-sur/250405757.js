export const medidas = { ancho: 13.2, fondo: 27.8, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694a, BR2 = 0x96593e, OSC = 0x4a3830, BL = 0xe6e3da, VE = 0x1f3f30, VI = 0x7d8a8c;
  const TEJA = 0x8d6a5c, TEJ2 = 0x77564b, GR = 0x8b8d88, GR2 = 0x73766f, CON = 0x9a978f, REJ = 0xd5d8d0;

  // ---------- helpers ----------
  // diagonal white security lattice, clipped to the window
  function celosia(cara, a0, a1, y0, y1, p, paso) {
    const k = 1.6, H = y1 - y0, w = 0.022, W = a1 - a0;
    const q = p - 0.05;
    const P = (a, y) => cara === 'frente' ? [a, y, q] : [q, y, a];
    for (let c = -H / k + paso / 2; c < W - 0.05; c += paso) {
      const s = Math.max(0, c), e = Math.min(W - w, c + H / k);
      if (e - s < 0.05) continue;
      const ya = y0 + k * (s - c), yb = y0 + k * (e - c);
      cuad(P(a0 + s, ya), P(a0 + s + w, ya), P(a0 + e + w, yb), P(a0 + e, yb), 'liso', REJ);
      cuad(P(a1 - s, ya), P(a1 - s - w, ya), P(a1 - e - w, yb), P(a1 - e, yb), 'liso', REJ);
    }
  }
  // green window: off-centre mullion, low transom, lattice
  function vent(cara, a0, a1, y0, y1, p, paso) {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VI, marco: VE, grosor: 0.08, saliente: 0.07 });
    const m = a0 + (a1 - a0) * 0.32, t = y0 + (y1 - y0) * 0.24;
    if (cara === 'frente') {
      caja(m - 0.03, m + 0.03, y0, y1, p - 0.065, p, 'metal', VE);
      caja(a0, a1, t - 0.025, t + 0.025, p - 0.065, p, 'metal', VE);
    } else {
      caja(p - 0.065, p, y0, y1, m - 0.03, m + 0.03, 'metal', VE);
      caja(p - 0.065, p, t - 0.025, t + 0.025, a0, a1, 'metal', VE);
    }
    if (paso) celosia(cara, a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, p, paso);
  }
  // tiled slope with ribs
  function tejas(x0, x1, y0, z0, y1, z1, c1, c2) {
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', c1);
    const n = Math.max(2, Math.round((x1 - x0) / 0.24)), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++)
      inclinado(x0 + i * d, x0 + (i + 0.45) * d, y0 + 0.03, z0, y1 + 0.03, z1, 'liso', c2);
  }

  // ---------- main volumes ----------
  caja(0.05, 3.5, 0, 6.0, 0.35, 2.2, 'ladrillo', BR);
  caja(0.3, 6.1, 0, 6.0, 2.2, 20.0, 'ladrillo', BR);
  caja(0.75, 6.2, 0, 6.0, 20.0, 23.55, 'ladrillo', BR);
  caja(0.85, 3.55, 0, 6.0, 23.55, 27.6, 'ladrillo', BR);
  caja(3.5, 8.5, 0, 6.6, 0.45, 7.7, 'ladrillo', BR);
  caja(8.5, 10.2, 0, 1.5, 0.6, 7.7, 'ladrillo', BR2);
  caja(8.5, 10.2, 1.5, 3.75, 1.6, 7.7, 'ladrillo', BR2);
  caja(8.5, 10.2, 3.75, 6.6, 0.45, 7.7, 'ladrillo', BR);
  caja(10.2, 13.0, 0, 7.4, 0.95, 7.7, 'ladrillo', BR);

  // ---------- front, left window column ----------
  caja(0.17, 1.75, 0, 0.45, 0.3, 0.36, 'liso', BL);
  caja(0.17, 1.75, 0.45, 0.8, 0.31, 0.36, 'liso', BL);
  celosia('frente', 0.2, 1.72, 0.45, 0.8, 0.33, 0.2);
  vent('frente', 0.17, 1.75, 0.8, 2.25, 0.35, 0.2);
  caja(0.17, 1.75, 2.25, 3.1, 0.3, 0.36, 'liso', BL);
  vent('frente', 0.17, 1.75, 3.1, 4.75, 0.35, 0.2);
  caja(0.17, 1.75, 4.75, 6.0, 0.3, 0.36, 'liso', BL);
  // brick strip beside it, slightly forward
  caja(1.75, 3.5, 0, 6.0, 0.1, 0.36, 'ladrillo', BR);
  caja(3.36, 3.5, 0, 6.6, 0.0, 0.46, 'ladrillo', BR2);
  aviso('frente', 2.15, 2.8, 3.2, 3.46, 0.08, 'CARRERA', { fondo: 0x2f6b55, tinta: 0xffffff });

  // ---------- front, second window column ----------
  caja(3.5, 5.35, 0, 2.05, 0.39, 0.46, 'liso', BL);
  vent('frente', 3.5, 5.35, 2.05, 3.7, 0.45, 0.2);
  caja(3.5, 5.35, 3.7, 4.65, 0.39, 0.46, 'liso', BL);
  vent('frente', 3.5, 5.35, 4.65, 6.35, 0.45, 0.2);
  caja(3.5, 5.35, 6.35, 6.65, 0.35, 0.46, 'liso', BL);
  tejas(3.5, 5.35, 6.65, 0.2, 7.0, 1.7, 0xa5604f, 0x8c4e40);
  pano('fondo', 3.5, 5.35, 6.6, 7.0, 1.7, 'liso', BL);
  caja(4.32, 4.5, 4.5, 4.62, 0.25, 0.4, 'metal', 0x222222);

  // ---------- projecting blind brick block with corbels ----------
  caja(5.35, 8.5, 3.75, 6.95, -0.25, 1.1, 'ladrillo', BR);
  caja(5.3, 8.5, 6.95, 7.02, -0.28, 1.1, 'ladrillo', BR2);
  caja(8.3, 8.5, 3.75, 7.0, -0.31, 0.0, 'ladrillo', BR2);
  for (let i = 0; i < 6; i++) {
    const y = 3.0 + i * 0.125, z = 0.17 - i * 0.075;
    caja(5.35, 8.5, y, y + 0.09, z, 0.46, 'ladrillo', i % 2 ? 0x574239 : OSC);
    caja(5.35, 8.5, y + 0.09, y + 0.125, z + 0.06, 0.46, 'liso', 0x2c221e);
  }
  caja(5.35, 8.5, 0, 3.0, 0.24, 0.46, 'ladrillo', BR);
  for (const x of [5.35, 6.5, 7.6]) caja(x, x + 0.16, 0, 3.0, 0.12, 0.3, 'ladrillo', BR2);

  // ---------- entrance ----------
  ventana('frente', 8.55, 10.15, 1.5, 3.72, 1.6, { vidrio: 0x26302e, marco: VE, grosor: 0.09, nx: 2, ny: 1 });
  for (let i = 1; i < 12; i++) {
    const x = 8.55 + i * 1.6 / 12;
    caja(x - 0.012, x + 0.012, 1.5, 3.72, 1.53, 1.6, 'metal', VE);
  }
  caja(8.55, 10.15, 2.45, 2.52, 1.52, 1.6, 'metal', VE);
  pano('frente', 8.65, 9.05, 2.6, 3.0, 1.51, 'liso', 0x4d8f80);
  pano('der', 0.46, 1.6, 1.5, 3.75, 8.51, 'ladrillo', BR2);
  // stairs
  for (let i = 0; i < 8; i++) {
    const z = -1.3 + i * 0.2375, h = (i + 1) * 0.1875;
    caja(8.7, 10.2, 0, h, z, 0.65, 'ladrillo', i % 2 ? 0x9a5a45 : 0x8b4f3d);
  }
  // sloped brick parapets
  for (const [x0, x1] of [[8.5, 8.7], [10.2, 10.42]]) {
    const za = -1.35, zb = 0.6, ya = 0.8, yb = 2.35;
    for (const x of [x0, x1])
      cuad([x, 0, za], [x, 0, zb], [x, yb, zb], [x, ya, za], 'ladrillo', BR);
    pano('frente', x0, x1, 0, ya, za, 'ladrillo', BR);
    pano('fondo', x0, x1, 0, yb, zb, 'ladrillo', BR);
    inclinado(x0 - 0.02, x1 + 0.02, ya, za, yb, zb, 'ladrillo', BR2);
  }
  // window above the entrance
  caja(8.5, 10.2, 3.75, 4.65, 0.36, 0.46, 'liso', BL);
  vent('frente', 8.5, 10.2, 4.65, 6.35, 0.45, 0.2);
  caja(8.5, 10.2, 6.35, 6.6, 0.33, 0.46, 'liso', BL);
  tejas(8.5, 10.2, 6.6, 0.1, 7.4, 2.8, GR, 0x9b7e6c);
  caja(9.3, 9.48, 4.5, 4.62, 0.22, 0.37, 'metal', 0x222222);
  for (let i = 0; i < 4; i++)
    caja(10.2 - 0.07 * (i + 1), 10.2, 3.2 + i * 0.14, 3.34 + i * 0.14, 0.3, 1.6, 'ladrillo', OSC);

  // ---------- brick tower ----------
  caja(10.2, 11.6, 0, 9.2, 0.0, 1.9, 'ladrillo', BR);
  caja(10.17, 11.63, 9.2, 9.3, -0.03, 1.93, 'ladrillo', BR2);
  pano('frente', 10.78, 11.06, 8.75, 8.92, -0.01, 'liso', 0x1c1614);

  // ---------- right window column and garage ----------
  pano('frente', 11.6, 12.85, 0, 1.5, 0.93, 'liso', 0x14211b);
  for (let i = 0; i <= 10; i++) {
    const x = 11.62 + i * 0.12;
    caja(x - 0.02, x + 0.02, 0, 1.5, 0.87, 0.95, 'metal', VE);
  }
  caja(11.6, 12.85, 0.95, 1.02, 0.86, 0.95, 'metal', VE);
  caja(11.6, 12.85, 1.5, 2.2, 0.85, 0.96, 'liso', BL);
  vent('frente', 11.6, 12.85, 2.2, 3.9, 0.95, 0.2);
  caja(11.6, 12.85, 3.9, 4.75, 0.85, 0.96, 'liso', BL);
  vent('frente', 11.6, 12.85, 4.75, 6.35, 0.95, 0.2);
  caja(11.6, 12.85, 6.35, 7.4, 0.85, 0.96, 'liso', BL);
  caja(12.85, 13.0, 0, 7.4, 0.8, 0.96, 'ladrillo', BR2);

  // glazed terrace on top
  caja(11.6, 12.95, 7.4, 8.65, 1.0, 1.9, 'vidrio', 0xa9b0ae);
  caja(10.25, 12.95, 7.4, 8.65, 1.9, 4.2, 'vidrio', 0xa9b0ae);
  ventana('frente', 11.6, 12.95, 7.4, 8.65, 1.0, { vidrio: 0xa9b0ae, marco: 0x6a5f55, grosor: 0.05, nx: 2 });
  ventana('der', 1.0, 4.2, 7.4, 8.65, 12.95, { vidrio: 0xa9b0ae, marco: 0x6a5f55, grosor: 0.05, saliente: 0.04, nx: 4 });
  ventana('izq', 1.95, 4.2, 7.4, 8.65, 10.25, { vidrio: 0xa9b0ae, marco: 0x6a5f55, grosor: 0.05, nx: 3 });
  caja(11.6, 13.0, 8.65, 8.72, 0.95, 1.9, 'metal', 0xb9b8b0);
  caja(10.2, 13.0, 8.65, 8.72, 1.9, 4.25, 'metal', 0xb9b8b0);
  techo(10.2, 13.0, 4.25, 7.7, 7.41, 'concreto', CON);

  // ---------- set-back upper brick volume ----------
  caja(6.9, 10.2, 6.6, 8.2, 2.8, 7.2, 'ladrillo', BR);
  for (const x of [6.9, 10.2])
    cuad([x, 8.2, 2.8], [x, 8.2, 7.2], [x, 8.95, 7.2], [x, 8.25, 2.8], 'liso', BL);
  pano('fondo', 6.9, 10.2, 8.2, 8.95, 7.2, 'ladrillo', BR);
  caja(6.8, 10.2, 8.12, 8.25, 2.6, 2.82, 'liso', 0xc9c6bc);
  tejas(6.8, 10.25, 8.25, 2.6, 9.0, 7.3, GR, GR2);
  ventana('izq', 4.0, 6.0, 7.1, 8.0, 6.9, { vidrio: VI, marco: VE, nx: 2 });
  caja(6.98, 7.08, 6.6, 8.15, 2.7, 2.8, 'metal', 0xc0bcb0);
  techo(3.5, 6.9, 1.7, 7.7, 6.61, 'concreto', CON);

  // ---------- left glazed penthouse with sloped roof ----------
  caja(0.12, 3.4, 6.0, 7.2, 0.45, 6.0, 'liso', BL);
  ventana('frente', 0.12, 3.18, 6.03, 7.2, 0.45, { vidrio: 0x8f9694, marco: 0x5f5e58, grosor: 0.06, nx: 4 });
  ventana('izq', 0.5, 5.9, 6.03, 7.2, 0.12, { vidrio: 0x8f9694, marco: 0x5f5e58, grosor: 0.06, nx: 6 });
  caja(3.2, 3.48, 6.0, 7.9, 0.3, 0.5, 'liso', BL);
  for (const z of [0.44, 6.0])
    cuad([0.12, 7.2, z], [3.4, 7.2, z], [3.4, 7.9, z], [0.12, 7.27, z], 'liso', BL);
  pano('der', 0.45, 6.0, 7.2, 7.9, 3.4, 'liso', BL);
  cuad([0.02, 7.27, 0.1], [3.52, 7.93, 0.1], [3.52, 7.93, 6.2], [0.02, 7.27, 6.2], 'metal', 0xa8a79f);
  cuad([0.02, 7.18, 0.1], [3.52, 7.84, 0.1], [3.52, 7.94, 0.1], [0.02, 7.28, 0.1], 'liso', 0xd2cfc4);
  cuad([0.02, 7.18, 0.1], [0.02, 7.18, 6.2], [0.02, 7.28, 6.2], [0.02, 7.28, 0.1], 'liso', 0xd2cfc4);

  // red block, water tank and roof railing
  caja(3.48, 4.5, 6.6, 7.55, 1.8, 3.2, 'liso', 0x8a3a30);
  const cx = 3.98, cz = 2.5, r = 0.48, N = 12, T = [];
  for (let i = 0; i <= N; i++) {
    const a = i * 2 * Math.PI / N;
    T.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]);
  }
  for (let i = 0; i < N; i++) {
    const A = T[i], B = T[i + 1];
    cuad([A[0], 7.55, A[1]], [B[0], 7.55, B[1]], [B[0], 8.5, B[1]], [A[0], 8.5, A[1]], 'liso', 0x2b2c2d);
  }
  for (let i = 0; i < N; i += 2) {
    const A = T[i], B = T[i + 1], C = T[i + 2];
    cuad([cx, 8.58, cz], [A[0], 8.5, A[1]], [B[0], 8.5, B[1]], [C[0], 8.5, C[1]], 'liso', 0x38393a);
  }
  baranda('frente', 4.5, 6.8, 6.6, 1.85, { alto: 0.9, color: 0x77777a, cada: 0.6 });

  // ---------- long left side: brick piers and window bays ----------
  const paso = 17.8 / 5;
  for (let i = 0; i < 5; i++) {
    const z = 2.2 + i * paso, a = z + 0.05, b = z + 2.2;
    caja(0.05, 0.31, 0, 6.0, b, z + paso, 'ladrillo', i % 2 ? BR2 : BR);
    caja(0.22, 0.31, 0, 0.7, z, b, 'liso', BL);
    vent('izq', a, b - 0.05, 0.7, 2.3, 0.3, 0.27);
    caja(0.16, 0.31, 2.3, 3.2, z, b, 'liso', BL);
    vent('izq', a, b - 0.05, 3.2, 4.8, 0.3, 0.27);
    caja(0.16, 0.31, 4.8, 6.0, z, b, 'liso', BL);
  }
  vent('izq', 20.9, 22.7, 0.8, 2.3, 0.75, 0);
  vent('izq', 20.9, 22.7, 3.3, 4.8, 0.75, 0);
  vent('izq', 24.6, 26.4, 0.8, 2.3, 0.85, 0);
  vent('izq', 24.6, 26.4, 3.3, 4.8, 0.85, 0);

  // ---------- rear wing roof: tiled shed rising to the right ----------
  function ala(x0, x1, z0, z1, y0, y1) {
    cuad([x0, y0, z0], [x1, y1, z0], [x1, y1, z1], [x0, y0, z1], 'liso', TEJA);
    const n = Math.round((z1 - z0) / 0.4), d = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + i * d, b = a + d * 0.45;
      cuad([x0, y0 + 0.03, a], [x1, y1 + 0.03, a], [x1, y1 + 0.03, b], [x0, y0 + 0.03, b], 'liso', TEJ2);
    }
    for (const z of [z0, z1])
      cuad([x0, 5.98, z], [x1, 5.98, z], [x1, y1, z], [x0, y0, z], 'ladrillo', BR2);
    pano('der', z0, z1, 5.98, y1, x1, 'ladrillo', BR2);
    pano('izq', z0, z1, 5.98, y0, x0, 'liso', 0xc9c6bc);
  }
  ala(0.04, 6.1, 6.2, 20.0, 6.12, 6.95);
  ala(0.75, 6.2, 20.0, 23.55, 6.12, 6.95);
  ala(0.85, 3.55, 23.55, 27.6, 6.08, 6.5);

  // ---------- rear and courtyard faces ----------
  const op = { vidrio: VI, marco: VE, nx: 2 };
  for (const y of [0.9, 3.4]) {
    for (let i = 0; i < 4; i++)
      ventana('der', 9.0 + i * 3.2, 10.7 + i * 3.2, y, y + 1.4, 6.1 + (i === 3 && 9 + i * 3.2 > 20 ? 0.1 : 0), op);
    ventana('fondo', 1.3, 3.1, y, y + 1.4, 27.6, op);
    ventana('fondo', 4.1, 5.7, y, y + 1.4, 23.55, op);
    ventana('fondo', 6.9, 8.6, y + 0.6, y + 2.0, 7.7, op);
    ventana('fondo', 10.4, 12.3, y + 0.6, y + 2.0, 7.7, op);
  }
  pano('der', 0.96, 7.7, 7.2, 7.4, 13.01, 'concreto', CON);
}
