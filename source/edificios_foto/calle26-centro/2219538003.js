export const medidas = { ancho: 4, fondo: 12, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AMARILLO = 0xe9a41f, VERDE = 0x11694a, BLANCO = 0xd6d5da;
  const CONC = 0x9d978b, CONC2 = 0xb5afa3, LADR = 0xa4573a, OSC = 0x25231c;
  const W = 0.06;      // painted wall plane
  const H = 3.8;       // top of the painted panel
  const LX0 = 0.5, LX1 = 3.1, LY0 = 0.75, LY1 = 3.25; // brick lattice

  // ---------- Main low volume ----------
  caja(0, 4, 0, 4.3, 0.2, 12, 'concreto', CONC);

  // Painted wall around the recessed lattice
  caja(0, LX0, 0, H, W, 0.2, 'liso', AMARILLO);
  caja(LX1, 4, 0, H, W, 0.2, 'liso', AMARILLO);
  caja(LX0, LX1, 0, LY0, W, 0.2, 'liso', AMARILLO);
  caja(LX0, LX1, LY1, H, W, 0.2, 'liso', AMARILLO);

  // Dark openings behind the lattice
  pano('frente', LX0, LX1, LY0, LY1, 0.19, 'vidrio', OSC);

  // Colour of the painted "N" at a point of the facade
  function pintura(x, y){
    if (y > 2.55) {
      const d = 1.35 + (3.8 - y) / 1.1;
      if (x > 2.33 && x < 2.49 && y > 2.6) return VERDE;
      if (x > d - 0.13 && x < d + 0.04 && x < 2.49) return VERDE;
      if (x >= d + 0.04 && x <= 2.33) return BLANCO;
    }
    if (y < 1.75) {
      const d = 1.2 + (1.55 - y) * 1.4 / 1.55;
      if (x > 1.06 && x < 1.2) return VERDE;
      if (x >= 1.2 && x > d - 0.03 && x < d + 0.16) return VERDE;
      if (x >= 1.2 && x <= d - 0.03) return BLANCO;
    }
    return AMARILLO;
  }

  // Checkerboard brick lattice
  const NX = 24, NY = 24;
  const dx = (LX1 - LX0) / NX, dy = (LY1 - LY0) / NY;
  for (let j = 0; j < NY; j++) {
    for (let i = 0; i < NX; i++) {
      if ((i + j) % 2) continue;
      const a = LX0 + i * dx, b = LY0 + j * dy;
      caja(Math.max(LX0, a - 0.008), Math.min(LX1, a + dx + 0.008),
           b, b + dy, W + 0.015, 0.2, 'liso', pintura(a + dx / 2, b + dy / 2));
    }
  }

  // Painted "N" on the solid parts of the wall
  const q = (pts, z, c) => cuad(
    [pts[0][0], pts[0][1], z], [pts[1][0], pts[1][1], z],
    [pts[2][0], pts[2][1], z], [pts[3][0], pts[3][1], z], 'liso', c);
  const Z1 = W - 0.008, Z2 = W - 0.014;
  q([[1.85, LY1], [2.35, LY1], [2.35, H], [1.35, H]], Z1, BLANCO);
  q([[1.72, LY1], [1.89, LY1], [1.39, H], [1.22, H]], Z2, VERDE);
  q([[2.34, LY1], [2.48, LY1], [2.48, H], [2.34, H]], Z2, VERDE);
  q([[1.2, 0], [2.6, 0], [1.92, LY0], [1.2, LY0]], Z1, BLANCO);
  q([[2.57, 0], [2.76, 0], [2.08, LY0], [1.89, LY0]], Z2, VERDE);
  q([[1.07, 0], [1.21, 0], [1.21, LY0], [1.07, LY0]], Z2, VERDE);

  // Green borders beside the pilasters
  pano('frente', 0.12, 0.2, 0, H, Z2, 'liso', VERDE);
  pano('frente', 3.5, 3.65, 0, H, Z2, 'liso', VERDE);

  // Weathering along the base
  pano('frente', 0.2, 1.07, 0, 0.07, Z1, 'liso', 0xa87a2c);
  pano('frente', 2.76, 3.5, 0, 0.07, Z1, 'liso', 0xa87a2c);

  // White pilasters with bare concrete heads
  caja(0, 0.12, 0, H, 0, 0.2, 'liso', BLANCO);
  caja(3.65, 4, 0, H, 0, 0.2, 'liso', BLANCO);
  caja(0, 0.12, H, 4.3, 0, 0.2, 'concreto', CONC);
  caja(3.65, 4, H, 4.3, 0, 0.2, 'concreto', CONC);

  // Concrete ring beam and projecting coping
  caja(0.12, 3.65, H, 4.3, 0.04, 0.2, 'concreto', CONC);
  caja(0, 4, 4.3, 4.42, -0.14, 0.75, 'concreto', CONC2);
  pano('frente', 0, 4, 4.3, 4.33, -0.146, 'concreto', 0x6f6a61);

  // ---------- Brick parapet behind the coping ----------
  caja(0, 1.5, 4.42, 4.82, 0.45, 0.65, 'ladrillo', LADR);
  caja(1.5, 4, 4.42, 4.98, 0.45, 0.65, 'ladrillo', LADR);
  caja(0, 1.5, 4.82, 4.86, 0.42, 0.68, 'concreto', CONC);
  caja(1.5, 4, 4.98, 5.02, 0.42, 0.68, 'concreto', CONC);

  // Barbed wire: posts, strands and coil
  const HIERRO = 0x4a4744;
  for (const x of [0.08, 1.55, 2.75, 3.92]) {
    caja(x - 0.018, x + 0.018, 4.42, 5.4, 0.41, 0.45, 'metal', HIERRO);
  }
  for (const y of [5.14, 5.25, 5.36]) {
    caja(0.08, 3.92, y, y + 0.01, 0.425, 0.435, 'metal', HIERRO);
  }
  let prev = null;
  for (let k = 0; k <= 40; k++) {
    const t = k / 10 * Math.PI * 2;
    const p = [2.85 + k * 0.024 + 0.05 * Math.cos(t), 5.2 + 0.2 * Math.sin(t), 0.43 + 0.17 * Math.cos(t)];
    if (prev) {
      cuad(prev, p, [p[0], p[1] + 0.014, p[2]], [prev[0], prev[1] + 0.014, prev[2]], 'metal', HIERRO);
    }
    prev = p;
  }

  // ---------- Set-back shed with clerestory ----------
  const S = 2.5;
  caja(0, 4, 4.3, 5.95, S, 12, 'liso', 0xc9c4b8);
  pano('frente', 0, 4, 4.3, 5.22, S - 0.01, 'ladrillo', LADR);
  caja(0, 4, 5.2, 5.27, S - 0.07, S, 'concreto', CONC2);
  caja(0.95, 1.3, 5.27, 5.75, S - 0.05, S, 'ladrillo', LADR);
  ventana('frente', 0.05, 0.92, 5.28, 5.73, S, {vidrio: 0x52616b, marco: 0xb9bab6, grosor: 0.04, nx: 3});
  ventana('frente', 1.33, 2.63, 5.28, 5.73, S, {vidrio: 0x52616b, marco: 0xb9bab6, grosor: 0.04, nx: 4});
  ventana('frente', 2.66, 3.95, 5.28, 5.73, S, {vidrio: 0x52616b, marco: 0xb9bab6, grosor: 0.04, nx: 4});

  // Pale fascia and low-pitched sheet roof
  caja(0, 4, 5.76, 6.08, S - 0.2, S, 'liso', 0xd9d4c5);
  caja(0, 4, 6.08, 6.13, S - 0.26, S, 'metal', 0x8d8c86);
  const ZR = 7.2, YB = 6.08, YR = 6.36, TEJA = 0xaaa9a2;
  caja(0, 4, 5.95, YB, S, 12, 'liso', 0xc9c4b8);
  inclinado(0, 4, YB + 0.02, S, YR, ZR, 'metal', TEJA);
  inclinado(0, 4, YR, ZR, YB + 0.02, 12, 'metal', TEJA);
  for (const x of [0, 4]) {
    cuad([x, YB, S], [x, YB, ZR], [x, YR, ZR], [x, YB + 0.02, S], 'liso', 0xc9c4b8);
    cuad([x, YB, ZR], [x, YB, 12], [x, YB + 0.02, 12], [x, YR, ZR], 'liso', 0xc9c4b8);
  }
  // Sheet roof ribs
  for (let i = 1; i < 10; i++) {
    const x = i * 0.4;
    inclinado(x - 0.02, x + 0.02, YB + 0.04, S, YR + 0.02, ZR, 'metal', 0x8f8e88);
    inclinado(x - 0.02, x + 0.02, YR + 0.02, ZR, YB + 0.04, 12, 'metal', 0x8f8e88);
  }
  caja(0, 4, YR - 0.03, YR + 0.03, ZR - 0.1, ZR + 0.1, 'metal', 0x8d8c86);

  // Low roof strip between parapet and shed
  techo(0, 4, 0.75, S, 4.31, 'concreto', 0x85817a);

  // ---------- Blank party walls ----------
  pano('izq', 0.2, 12, 0, 4.3, 0, 'ladrillo', 0x9a5a40);
  pano('der', 0.2, 12, 0, 4.3, 4, 'ladrillo', 0x9a5a40);

  // ---------- Back (inferred) ----------
  pano('fondo', 0, 4, 0, 4.1, 12, 'ladrillo', 0x9a5a40);
  pano('fondo', 0.45, 1.45, 0, 2.15, 12, 'metal', 0x5b615f);
  ventana('fondo', 2.0, 3.5, 1.1, 2.2, 11.94, {vidrio: 0x52616b, marco: 0xb9bab6, nx: 3, saliente: 0.05});
  ventana('fondo', 0.5, 3.5, 4.95, 5.5, 11.94, {vidrio: 0x52616b, marco: 0xb9bab6, nx: 5, saliente: 0.05});
}
