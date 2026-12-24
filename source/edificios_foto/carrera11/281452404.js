export const medidas = { ancho: 11.9, fondo: 20.0, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.9;
  const YEL = 0xe3b41c, YEL2 = 0xd2a218, RED = 0x7a2a22, DRED = 0x5a1a18, BASE = 0x94452c;
  const DARK = 0x1c1614, WOOD = 0x9a5a2a, GLASS = 0x2c3338;
  const TILES = [0x7d6f62, 0x8c7a69, 0x6b6058, 0x94806c, 0x756257];
  const CTILES = [0x8a4a3a, 0x9a5846, 0x7a4236, 0x8f5040];

  // roman tile rolls running up a slope
  function tejas(x0, x1, ya, za, yb, zb, paso, filas, cols, h) {
    const n = Math.max(1, Math.round((x1 - x0) / paso)), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d + d * 0.12, b = x0 + (i + 1) * d - d * 0.12, m = (a + b) / 2;
      for (let j = 0; j < filas; j++) {
        const t0 = j / filas, t1 = (j + 1) / filas;
        const y0 = ya + (yb - ya) * t0, y1 = ya + (yb - ya) * t1;
        const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
        const c = cols[(i * 7 + j * 3 + ((i * j) % 4)) % cols.length];
        cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h * 0.75, z1], [a, y1, z1], 'liso', c);
        cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h * 0.75, z1], 'liso', c);
      }
    }
  }

  // ---------- GROUND FLOOR ----------
  const AX0 = 0.9, AX1 = 3.7, AS = 1.3, AR = 1.2;
  caja(0, W, 0, 2.9, 1.0, 8, 'liso', YEL);
  caja(0, AX0, 0, 2.9, 0, 1.0, 'liso', YEL);
  caja(AX1, W, 0, 2.9, 0, 1.0, 'liso', YEL);
  caja(AX0, AX1, AS + AR, 2.9, 0, 1.0, 'liso', YEL);
  const cx = (AX0 + AX1) / 2, rx = (AX1 - AX0) / 2, N = 16;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
    const xa = cx + rx * Math.cos(t0), xb = cx + rx * Math.cos(t1);
    const ya = AS + AR * Math.sin(t0), yb = AS + AR * Math.sin(t1);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, AS + AR, 0], [xa, AS + AR, 0], 'liso', YEL);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, 1], [xa, ya, 1], 'liso', YEL2);
  }
  // recessed entrance: timber doors and red folding gate
  pano('frente', AX0, AX1, 0, 2.5, 0.98, 'liso', DARK);
  caja(1.35, 2.75, 0, 2.3, 0.9, 1.0, 'liso', WOOD);
  ventana('frente', 1.45, 2.0, 0.9, 2.15, 0.9, {vidrio: GLASS, marco: 0x7d431e, nx: 2, ny: 4, saliente: 0.03});
  ventana('frente', 2.1, 2.65, 0.9, 2.15, 0.9, {vidrio: GLASS, marco: 0x7d431e, nx: 2, ny: 4, saliente: 0.03});
  caja(0.9, 0.98, 0, 1.9, 0.25, 1.0, 'liso', WOOD);
  for (let i = 0; i < 6; i++) {
    caja(3.55, 3.7, 0, 1.75, 0.12 + i * 0.14, 0.2 + i * 0.14, 'liso', 0xa02a20);
  }
  // painted plinth
  caja(0, AX0, 0, 0.45, -0.04, 0, 'liso', BASE);
  caja(AX1, W, 0, 0.45, -0.04, 0, 'liso', BASE);

  // menu board and meter cover
  caja(4.13, 5.22, 0.8, 2.05, -0.05, 0, 'liso', 0x3a2018);
  aviso('frente', 4.17, 5.18, 1.78, 2.02, -0.06, 'El Consulado Paisa', {fondo: 0x2a2018, tinta: 0xe8c040});
  aviso('frente', 4.17, 5.18, 0.84, 1.78, -0.06, 'MENU', {fondo: 0xb52c3a, tinta: 0xf5e6d0});
  caja(4.5, 4.95, 0.2, 0.6, -0.06, 0, 'metal', 0x6a4a3a);

  // barred window
  ventana('frente', 5.7, 7.5, 1.1, 2.35, 0, {vidrio: 0x2a2426, marco: RED, grosor: 0.08, nx: 3, ny: 1});
  for (let i = 0; i <= 12; i++) {
    const x = 5.76 + i * 0.137;
    caja(x, x + 0.035, 1.1, 2.35, -0.12, -0.02, 'liso', RED);
  }
  caja(5.7, 7.5, 1.35, 1.4, -0.13, -0.02, 'liso', RED);
  caja(5.7, 7.5, 2.05, 2.1, -0.13, -0.02, 'liso', RED);

  // arched windows with diagonal lattice
  function arco(x0, x1, y0, ys, r) {
    const c = (x0 + x1) / 2, h = (x1 - x0) / 2, n = 12;
    const top = x => ys + r * Math.sqrt(Math.max(0, 1 - ((x - c) / h) * ((x - c) / h)));
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * (1 - i / n), t1 = Math.PI * (1 - (i + 1) / n);
      const xa = c + h * Math.cos(t0), xb = c + h * Math.cos(t1);
      const ya = ys + r * Math.sin(t0), yb = ys + r * Math.sin(t1);
      cuad([xa, y0, -0.02], [xb, y0, -0.02], [xb, yb, -0.02], [xa, ya, -0.02], 'vidrio', 0x33292b);
      const k = 0.86;
      const xc = c + h * k * Math.cos(t0), xd = c + h * k * Math.cos(t1);
      const yc = ys + r * k * Math.sin(t0), yd = ys + r * k * Math.sin(t1);
      cuad([xa, ya, -0.05], [xb, yb, -0.05], [xd, yd, -0.05], [xc, yc, -0.05], 'liso', RED);
      cuad([xa, ya, -0.05], [xb, yb, -0.05], [xb, yb, 0], [xa, ya, 0], 'liso', RED);
    }
    caja(x0, x0 + 0.07, y0, ys, -0.05, 0, 'liso', RED);
    caja(x1 - 0.07, x1, y0, ys, -0.05, 0, 'liso', RED);
    caja(x0, x1, y0, y0 + 0.07, -0.05, 0, 'liso', RED);
    for (let s = -1; s <= 1; s += 2) {
      for (let q = -14; q <= 14; q++) {
        const b = q * 0.19;
        let p0 = null, p1 = null;
        for (let i = 0; i <= 50; i++) {
          const x = x0 + (x1 - x0) * i / 50;
          const y = y0 + 0.6 + b + s * (x - c) * 1.25;
          if (y >= y0 && y <= top(x)) {
            if (!p0) p0 = [x, y];
            p1 = [x, y];
          }
        }
        if (p0 && p1[0] - p0[0] > 0.05) {
          const g = 0.018;
          cuad([p0[0], p0[1] - g, -0.035], [p1[0], p1[1] - g, -0.035],
               [p1[0], p1[1] + g, -0.035], [p0[0], p0[1] + g, -0.035], 'liso', RED);
        }
      }
    }
  }
  arco(9.35, 10.28, 0.95, 1.8, 0.55);
  arco(10.55, 11.48, 0.95, 1.8, 0.55);
  caja(9.0, 11.7, 0.78, 0.92, -0.12, 0, 'liso', YEL);
  caja(9.0, 9.12, 0.92, 1.8, -0.04, 0, 'liso', YEL);

  // ---------- TILED CANOPY ----------
  cuad([0.05, 2.6, -0.75], [W, 2.6, -0.75], [W, 3.0, 0], [0.05, 3.0, 0], 'liso', 0x6e392e);
  cuad([0.05, 2.54, -0.73], [W, 2.54, -0.73], [W, 2.72, 0], [0.05, 2.72, 0], 'liso', 0x6a4030);
  caja(0.05, W, 2.52, 2.61, -0.75, -0.69, 'liso', RED);
  tejas(0.05, W, 2.61, -0.78, 3.01, 0, 0.21, 2, CTILES, 0.07);
  for (const x of [0.25, 4.0, 5.35, 7.75, 9.0, 11.6]) {
    caja(x, x + 0.14, 2.42, 2.62, -0.5, 0, 'liso', YEL2);
    caja(x, x + 0.14, 2.22, 2.42, -0.25, 0, 'liso', YEL2);
  }

  // ---------- LEFT LOWER BODY ----------
  const LX = 3.2;
  caja(0, LX, 2.9, 5.0, 0, 8, 'liso', YEL);
  techo(0, LX, 0, 1.3, 5.02, 'concreto', 0x8a8078);
  cuad([0, 4.96, -0.16], [LX, 4.96, -0.16], [LX, 5.14, 0.22], [0, 5.14, 0.22], 'liso', 0x8a4a3a);
  caja(0, LX, 4.9, 4.98, -0.12, 0, 'liso', 0x8a4a3a);
  caja(0, LX, 5.0, 5.13, 0.12, 0.22, 'liso', YEL2);
  tejas(0, LX, 4.97, -0.18, 5.15, 0.22, 0.2, 1, CTILES, 0.06);
  // set-back upper part, roof falling to the left
  for (const z of [1.3, 8]) {
    cuad([0, 5.0, z], [LX, 5.0, z], [LX, 6.3, z], [0, 5.1, z], 'liso', YEL);
  }
  cuad([0, 5.0, 1.3], [0, 5.0, 8], [0, 5.1, 8], [0, 5.1, 1.3], 'liso', YEL);
  cuad([0, 5.12, 1.0], [LX, 6.32, 1.0], [LX, 6.32, 8], [0, 5.12, 8], 'liso', 0x75675b);
  cuad([0, 5.0, 1.0], [LX, 6.2, 1.0], [LX, 6.34, 1.0], [0, 5.14, 1.0], 'liso', RED);
  cuad([0, 5.02, 1.0], [LX, 6.22, 1.0], [LX, 6.22, 1.3], [0, 5.02, 1.3], 'liso', RED);
  for (let i = 0; i < 30; i++) {
    const z = 1.02 + i * 0.232, c = TILES[(i * 3) % 5];
    cuad([0, 5.12, z], [LX, 6.32, z], [LX, 6.39, z + 0.09], [0, 5.19, z + 0.09], 'liso', c);
    cuad([0, 5.19, z + 0.09], [LX, 6.39, z + 0.09], [LX, 6.32, z + 0.18], [0, 5.12, z + 0.18], 'liso', c);
  }

  // ---------- MAIN UPPER FLOOR with recessed loggia ----------
  const RX0 = 5.9, RX1 = 9.6, FY = 3.35;
  caja(LX, W, 2.9, 5.7, 1.5, 8, 'liso', YEL);
  caja(LX, RX0, 2.9, 6.0, 0, 1.5, 'liso', YEL);
  caja(RX1, W, 2.9, 6.0, 0, 1.5, 'liso', YEL);
  caja(RX0, RX1, 2.9, FY, 0, 1.5, 'liso', YEL);
  caja(RX0, RX1, 5.6, 6.0, 0, 1.5, 'liso', RED);
  // loggia door
  ventana('frente', 7.75, 9.0, FY, 5.3, 1.5, {vidrio: GLASS, marco: DRED, grosor: 0.1, nx: 2, ny: 3});
  // pierced parapet
  caja(RX0, 7.75, FY, 4.15, 0, 0.15, 'liso', YEL);
  for (let j = 0; j < 2; j++) {
    for (let i = 0; i < 6; i++) {
      const x = 6.2 + i * 0.255, y = 3.58 + j * 0.27;
      cuad([x - 0.105, y, -0.012], [x, y - 0.11, -0.012], [x + 0.105, y, -0.012], [x, y + 0.11, -0.012], 'liso', 0x4a3510);
    }
  }
  baranda('frente', RX0, 7.72, 4.15, 0.07, {alto: 0.42, vidrio: 0xa9b4b0, color: 0xb8b0a0});
  // balcony french window
  ventana('frente', 9.98, 11.12, FY + 0.03, 5.35, 0, {vidrio: 0x46525a, marco: 0x8f4522, grosor: 0.09, nx: 4, ny: 5});

  // ---------- TIMBER BALCONY ----------
  const BX0 = 7.7, BX1 = 11.3, BZ = -1.0;
  caja(BX0, BX1, 3.2, FY, BZ, 0, 'liso', RED);
  caja(BX0 - 0.03, BX1 + 0.03, 3.29, 3.38, BZ - 0.04, 0, 'liso', 0x8a3428);
  for (let i = 0; i < 10; i++) {
    const x = BX0 + 0.04 + i * 0.378;
    caja(x, x + 0.13, 3.06, 3.2, -0.92, 0, 'liso', RED);
    caja(x, x + 0.13, 2.9, 3.06, -0.62, 0, 'liso', DRED);
  }
  baranda('frente', BX0 + 0.05, BX1 - 0.05, FY, BZ + 0.06, {alto: 0.85, color: RED, cada: 0.13});
  baranda('izq', BZ + 0.06, 0, FY, BX0 + 0.06, {alto: 0.85, color: RED, cada: 0.13});
  baranda('der', BZ + 0.06, 0, FY, BX1 - 0.06, {alto: 0.85, color: RED, cada: 0.13});
  caja(BX0, BX1, 4.17, 4.24, BZ, BZ + 0.12, 'liso', 0x8a3428);
  caja(BX0, BX0 + 0.12, 4.17, 4.24, BZ, 0, 'liso', 0x8a3428);
  caja(BX1 - 0.12, BX1, 4.17, 4.24, BZ, 0, 'liso', 0x8a3428);
  for (const x of [7.78, 9.5, 11.22]) {
    const z = BZ + 0.07;
    caja(x - 0.055, x + 0.055, FY, 5.55, z - 0.055, z + 0.055, 'liso', RED);
    caja(x - 0.085, x + 0.085, FY, 4.3, z - 0.07, z + 0.085, 'liso', RED);
    caja(x - 0.08, x + 0.08, 4.5, 4.95, z - 0.07, z + 0.08, 'liso', RED);
    caja(x - 0.09, x + 0.09, 5.2, 5.27, z - 0.07, z + 0.09, 'liso', RED);
    caja(x - 0.22, x + 0.22, 5.42, 5.52, z - 0.06, z + 0.06, 'liso', RED);
  }
  caja(7.55, 11.45, 5.5, 5.64, BZ, BZ + 0.14, 'liso', RED);
  caja(7.72, 7.84, 5.5, 5.64, BZ, 0, 'liso', RED);
  caja(11.16, 11.28, 5.5, 5.64, BZ, 0, 'liso', RED);

  // ---------- MAIN ROOF ----------
  const RZ = 3.5, S = 0.35, ry = z => 5.65 + (z + 1.15) * S;
  const YR = ry(RZ), YB = 5.72, RL = 3.0, RM = 7.4, RR = 11.6;
  function faldon(x0, x1, z0) {
    const y0 = ry(z0);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, YR, RZ], [x0, YR, RZ], 'liso', 0x6d6157);
    cuad([x0, y0 - 0.07, z0], [x1, y0 - 0.07, z0], [x1, ry(0) - 0.07, 0], [x0, ry(0) - 0.07, 0], 'liso', RED);
    caja(x0, x1, y0 - 0.12, y0 + 0.01, z0, z0 + 0.05, 'liso', RED);
    tejas(x0, x1, y0 + 0.01, z0 - 0.04, YR + 0.01, RZ, 0.22, 7, TILES, 0.075);
  }
  faldon(RL, RM, -0.35);
  faldon(RM, RR, -1.15);
  // exposed side of the deeper eave and left verge
  cuad([RM, ry(-1.15) - 0.12, -1.15], [RM, ry(0) - 0.12, 0], [RM, ry(0) + 0.02, 0], [RM, ry(-1.15) + 0.02, -1.15], 'liso', RED);
  cuad([RR, ry(-1.15) - 0.12, -1.15], [RR, ry(0) - 0.12, 0], [RR, ry(0) + 0.02, 0], [RR, ry(-1.15) + 0.02, -1.15], 'liso', RED);
  cuad([RL, ry(-0.35) - 0.14, -0.35], [RL, YR - 0.14, RZ], [RL, YR + 0.02, RZ], [RL, ry(-0.35) + 0.02, -0.35], 'liso', RED);
  // rafters under the balcony eave
  for (let i = 0; i < 9; i++) {
    const x = 7.5 + i * 0.48;
    cuad([x, ry(-1.1) - 0.17, -1.1], [x, ry(0) - 0.17, 0], [x, ry(0) - 0.05, 0], [x, ry(-1.1) - 0.05, -1.1], 'liso', DRED);
  }
  // back slope
  cuad([RL, YR, RZ], [RR, YR, RZ], [RR, YB, 8.1], [RL, YB, 8.1], 'liso', 0x6d6157);
  tejas(RL, RR, YB + 0.01, 8.1, YR + 0.01, RZ, 0.25, 2, TILES, 0.07);
  caja(RL, RR, YR - 0.03, YR + 0.12, RZ - 0.1, RZ + 0.1, 'liso', 0x85705f);
  // left gable wall
  cuad([LX, 5.0, 0], [LX, 5.0, RZ], [LX, YR - 0.02, RZ], [LX, ry(0) - 0.02, 0], 'liso', YEL);
  cuad([LX, 5.0, RZ], [LX, 5.0, 8], [LX, YB, 8], [LX, YR - 0.02, RZ], 'liso', YEL);
  // right party parapet following the slope
  const P0 = 6.28, P1 = 7.5, P2 = 5.95;
  for (const x of [RR, W]) {
    cuad([x, 5.6, 0], [x, 5.6, RZ], [x, P1, RZ], [x, P0, 0], 'liso', YEL);
    cuad([x, 5.6, RZ], [x, 5.6, 8], [x, P2, 8], [x, P1, RZ], 'liso', YEL);
  }
  cuad([RR, 5.95, 0], [W, 5.95, 0], [W, P0, 0], [RR, P0, 0], 'liso', YEL);
  cuad([RR, P0, 0], [W, P0, 0], [W, P1, RZ], [RR, P1, RZ], 'liso', 0x8a6a50);
  cuad([RR, P1, RZ], [W, P1, RZ], [W, P2, 8], [RR, P2, 8], 'liso', 0x8a6a50);
  cuad([RR, 5.6, 8], [W, 5.6, 8], [W, P2, 8], [RR, P2, 8], 'liso', YEL);

  // ---------- SIGN, LAMPS ----------
  caja(0.3, 4.5, 3.28, 4.18, -0.09, 0, 'liso', 0xd8d8c8);
  aviso('frente', 0.35, 4.45, 3.74, 4.13, -0.1, 'PESCADERO BAR RESTAURANTE', {fondo: 0x1f5a3a, tinta: 0xe6e6da});
  aviso('frente', 0.35, 4.45, 3.33, 3.74, -0.1, 'El Consulado Paisa', {fondo: 0x1f5a3a, tinta: 0xe58a7a});
  for (const [x, y] of [[0.45, 4.5], [2.6, 4.65], [3.6, 5.35], [5.0, 5.35]]) {
    caja(x - 0.03, x + 0.03, y + 0.1, y + 0.16, -0.16, 0, 'metal', DARK);
    caja(x - 0.07, x + 0.07, y - 0.12, y + 0.12, -0.23, -0.09, 'metal', DARK);
  }
  // hanging balcony lantern
  caja(10.29, 10.31, 5.3, 5.85, -0.51, -0.49, 'metal', DARK);
  caja(10.21, 10.39, 5.06, 5.32, -0.59, -0.41, 'metal', DARK);

  // ---------- REAR BODY ----------
  const BK = 19.85;
  caja(0, W, 0, 4.5, 8, BK, 'liso', 0xcfa52a);
  for (const x of [0, W]) {
    cuad([x, 4.5, 8], [x, 4.5, BK], [x, 4.6, BK], [x, 5.4, 8], 'liso', 0xcfa52a);
  }
  cuad([0, 4.5, BK], [W, 4.5, BK], [W, 4.6, BK], [0, 4.6, BK], 'liso', 0xcfa52a);
  cuad([0, 5.4, 8], [W, 5.4, 8], [W, 4.6, 19.95], [0, 4.6, 19.95], 'liso', 0x6d6157);
  tejas(0, W, 4.61, 19.95, 5.41, 8, 0.28, 3, TILES, 0.07);
  caja(0, W, 4.48, 4.6, BK, 19.93, 'liso', RED);
  caja(0, W, 0, 0.45, BK, BK + 0.04, 'liso', BASE);
  rejilla(0.6, 11.3, 2.9, 4.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, BK, {vidrio: GLASS, marco: RED, nx: 3, ny: 2});
  }, {margenX: 0.6, margenY: 0.05});
  rejilla(3.3, 11.3, 1.0, 2.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, BK, {vidrio: GLASS, marco: RED, nx: 3, ny: 2});
  }, {margenX: 0.6, margenY: 0.05});
  caja(1.3, 2.4, 0, 2.2, BK, BK + 0.06, 'liso', RED);
}
