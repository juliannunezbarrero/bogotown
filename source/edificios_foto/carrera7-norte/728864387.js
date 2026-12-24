export const medidas = { ancho: 66.1, fondo: 19.0, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e0, MOLD = 0xd6d6d1, PIEDRA = 0xa8906f, PIEDRA2 = 0x8f7959;
  const TEJA = 0xb8746c, TEJA2 = 0x9c5d56, MADERA = 0x3b3028, NEGRO = 0x1d1d20, VID = 0x2b333a;
  const YA = 5.1, K = 0.27, ZF = 1.9, ZW = 0.15, ZB = 16.4;
  const EF = 1.2, EW = -0.5, EB = 17.0;

  // ---------- helpers ----------
  const pt = (cara, a, y, p, o) =>
    cara === 'frente' ? [a, y, p - o] :
    cara === 'fondo' ? [a, y, p + o] :
    cara === 'izq' ? [p - o, y, a] : [p + o, y, a];
  const bx = (cara, a0, a1, y0, y1, p, o, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - o, p + 0.05, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.05, p + o, mat, col);
    else if (cara === 'izq') caja(p - o, p + 0.05, y0, y1, a0, a1, mat, col);
    else caja(p - 0.05, p + o, y0, y1, a0, a1, mat, col);
  };
  const tri = (a, b, c, mat, col) =>
    cuad(a, b, [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2, (b[2] + c[2]) / 2], c, mat, col);

  // raised plaster surround
  const recuadro = (cara, c, p, y0) => {
    bx(cara, c - 1.0, c - 0.9, y0, 4.5, p, 0.05, 'liso', MOLD);
    bx(cara, c + 0.9, c + 1.0, y0, 4.5, p, 0.05, 'liso', MOLD);
    bx(cara, c - 1.0, c + 1.0, 4.5, 4.6, p, 0.05, 'liso', MOLD);
  };
  // window with segmental arched head
  const arco = (cara, c, p) => {
    const w = 0.63, yb = 3.52, n = 8;
    ventana(cara, c - w, c + w, 1.62, yb + 0.03, p, {vidrio: VID, marco: NEGRO, nx: 4, ny: 4, grosor: 0.07});
    const fan = (hw, extra, o, mat, col) => {
      const f = u => yb + 0.09 + 0.36 * (1 - u * u) + extra;
      for (let i = 0; i < n; i++) {
        const u0 = -1 + 2 * i / n, u1 = -1 + 2 * (i + 1) / n;
        cuad(pt(cara, c + u0 * hw, yb, p, o), pt(cara, c + u1 * hw, yb, p, o),
             pt(cara, c + u1 * hw, f(u1), p, o), pt(cara, c + u0 * hw, f(u0), p, o), mat, col);
      }
    };
    fan(w, 0, 0.04, 'liso', NEGRO);
    fan(w - 0.07, -0.07, 0.06, 'vidrio', VID);
    bx(cara, c - 0.75, c + 0.75, 1.5, 1.61, p, 0.12, 'concreto', 0xc9c4b8);
    recuadro(cara, c, p, 1.61);
  };
  const puerta = (cara, c, p) => {
    ventana(cara, c - 0.6, c + 0.6, 0.12, 3.4, p, {vidrio: 0x20262b, marco: NEGRO, nx: 2, ny: 4, grosor: 0.08});
    bx(cara, c - 0.7, c + 0.7, 0, 0.12, p, 0.3, 'concreto', 0x9a958b);
    recuadro(cara, c, p, 1.5);
  };
  // stone plinth, interrupted at doors
  const zocalo = (cara, a0, a1, p, puertas) => {
    let a = a0;
    const tramo = (s, e) => {
      if (e - s < 0.05) return;
      bx(cara, s, e, 0, 1.42, p, 0.06, 'concreto', PIEDRA);
      bx(cara, s, e, 1.42, 1.5, p, 0.09, 'concreto', PIEDRA2);
    };
    for (const d of puertas) { tramo(a, d - 0.68); a = d + 0.68; }
    tramo(a, a1);
  };

  // ---------- volumes ----------
  caja(0.6, 65.4, 0, YA, ZF, ZB, 'liso', BLANCO);
  caja(0.6, 8.7, 0, YA, ZW, ZF + 0.1, 'liso', BLANCO);
  caja(57.3, 65.4, 0, YA, ZW, ZF + 0.1, 'liso', BLANCO);
  caja(27.5, 38.5, 0, YA, ZB - 0.1, 18.0, 'liso', BLANCO);

  // ---------- main facade ----------
  zocalo('frente', 0.54, 8.76, ZW, []);
  zocalo('frente', 57.24, 65.46, ZW, []);
  for (const x of [2.7, 6.3, 59.7, 63.3]) arco('frente', x, ZW);
  const dI = [10.4, 16.8, 23.2], dD = [42.8, 49.2, 55.6];
  zocalo('frente', 8.7, 27.9, ZF, dI);
  zocalo('frente', 38.1, 57.3, ZF, dD);
  for (const x of dI.concat(dD)) puerta('frente', x, ZF);
  for (const x of [13.6, 20.0, 26.4, 39.6, 46.0, 52.4]) arco('frente', x, ZF);
  zocalo('der', ZW, ZF, 8.7, []);
  zocalo('izq', ZW, ZF, 57.3, []);

  // ---------- sides ----------
  zocalo('izq', ZW, ZB, 0.6, [4.4]);
  zocalo('der', ZW, ZB, 65.4, [4.4]);
  puerta('izq', 4.4, 0.6);
  puerta('der', 4.4, 65.4);
  for (const z of [9.0, 13.4]) { arco('izq', z, 0.6); arco('der', z, 65.4); }

  // ---------- back ----------
  zocalo('fondo', 0.54, 27.5, ZB, [10.4, 20.0]);
  zocalo('fondo', 38.5, 65.46, ZB, [46.0, 55.6]);
  for (const x of [10.4, 20.0, 46.0, 55.6]) puerta('fondo', x, ZB);
  for (const x of [3.4, 7.0, 13.6, 16.8, 23.2, 42.8, 49.2, 52.4, 59.0, 62.6]) arco('fondo', x, ZB);
  zocalo('fondo', 27.44, 38.56, 18.0, [33]);
  puerta('fondo', 33, 18.0);
  arco('fondo', 29.8, 18.0);
  arco('fondo', 36.2, 18.0);
  zocalo('izq', ZB, 18.0, 27.5, []);
  zocalo('der', ZB, 18.0, 38.5, []);

  // ---------- central entrance body: oblique front, curved pediment ----------
  const X0 = 27.9, X1 = 38.1, CREMA = 0xd9d4c7;
  const zo = x => 1.7 - (x - X0) * 1.35 / (X1 - X0);
  const alt = x => { const u = (x - 33) / 5.1; return 5.3 + 1.25 * (1 - u * u); };
  const zr = h => EF + (h - YA) / K;
  const ob = (a, b, y0, y1, o, mat, col) =>
    cuad([a, y0, zo(a) - o], [b, y0, zo(b) - o], [b, y1, zo(b) - o], [a, y1, zo(a) - o], mat, col);
  const N = 16;
  for (let i = 0; i < N; i++) {
    const a = X0 + (X1 - X0) * i / N, b = X0 + (X1 - X0) * (i + 1) / N;
    const ha = alt(a), hb = alt(b), za = zo(a), zb = zo(b);
    cuad([a, 0, za], [b, 0, zb], [b, hb, zb], [a, ha, za], 'liso', CREMA);
    // curved cornice
    cuad([a, ha - 0.22, za - 0.1], [b, hb - 0.22, zb - 0.1], [b, hb + 0.04, zb - 0.1], [a, ha + 0.04, za - 0.1], 'concreto', 0xa39d91);
    cuad([a, ha - 0.22, za - 0.1], [b, hb - 0.22, zb - 0.1], [b, hb - 0.22, zb], [a, ha - 0.22, za], 'concreto', 0x8e887d);
    // roof running back into the main slope
    cuad([a, ha + 0.04, za - 0.1], [b, hb + 0.04, zb - 0.1], [b, hb + 0.04, zr(hb) + 0.2], [a, ha + 0.04, zr(ha) + 0.2], 'metal', TEJA);
  }
  cuad([X0, 0, zo(X0)], [X0, 0, 2], [X0, 5.34, 2.1], [X0, 5.34, zo(X0)], 'liso', CREMA);
  cuad([X1, 0, zo(X1)], [X1, 0, 2], [X1, 5.34, 2.1], [X1, 5.34, zo(X1)], 'liso', CREMA);
  ob(X0, 31.6, 0, 1.45, 0.05, 'concreto', PIEDRA);
  ob(34.4, X1, 0, 1.45, 0.05, 'concreto', PIEDRA);
  ob(X0, X1, 4.55, 4.7, 0.05, 'liso', 0xb9b3a6);
  // double entrance door
  ob(31.6, 34.4, 0, 3.75, 0.04, 'liso', 0xb9b3a6);
  ob(31.8, 34.2, 0.12, 3.55, 0.06, 'liso', NEGRO);
  for (let i = 0; i < 4; i++) {
    const a = 31.88 + i * 0.57;
    ob(a, a + 0.5, 0.25, 2.55, 0.08, 'vidrio', VID);
    ob(a, a + 0.5, 2.65, 3.47, 0.08, 'vidrio', VID);
  }
  caja(31.6, 34.4, 0, 0.12, 0.8, 1.95, 'concreto', 0x9a958b);
  // arched windows on the oblique wall
  for (const c of [29.8, 36.2]) {
    const fan = (hw, y0, ex, o, mat, col) => {
      for (let i = 0; i < 8; i++) {
        const u0 = -1 + i / 4, u1 = -1 + (i + 1) / 4;
        const a = c + u0 * hw, b = c + u1 * hw;
        cuad([a, y0, zo(a) - o], [b, y0, zo(b) - o],
             [b, 3.61 + 0.36 * (1 - u1 * u1) - ex, zo(b) - o],
             [a, 3.61 + 0.36 * (1 - u0 * u0) - ex, zo(a) - o], mat, col);
      }
    };
    fan(0.63, 1.6, 0, 0.04, 'liso', NEGRO);
    fan(0.56, 1.67, 0.07, 0.06, 'vidrio', VID);
    for (let i = 1; i < 4; i++) ob(c - 0.56 + i * 0.28 - 0.02, c - 0.56 + i * 0.28 + 0.02, 1.62, 3.6, 0.08, 'liso', NEGRO);
    for (let i = 1; i < 4; i++) ob(c - 0.6, c + 0.6, 1.62 + i * 0.48, 1.66 + i * 0.48, 0.08, 'liso', NEGRO);
    ob(c - 0.75, c + 0.75, 1.48, 1.6, 0.09, 'concreto', 0xc9c4b8);
  }

  // ---------- eaves: dark timber soffit and rafter ends ----------
  const S0 = 5.0, S1 = 5.09, R0 = 4.86;
  const sof = (x0, x1, z0, z1) => caja(x0, x1, S0, S1, z0, z1, 'liso', MADERA);
  const vigasX = (x0, x1, z0, z1, paso) => {
    const n = Math.round((x1 - x0) / paso);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      caja(x - 0.06, x + 0.06, R0, S0 + 0.02, z0, z1, 'liso', 0x2e2520);
    }
  };
  const vigasZ = (z0, z1, x0, x1, paso) => {
    const n = Math.round((z1 - z0) / paso);
    for (let i = 0; i <= n; i++) {
      const z = z0 + (z1 - z0) * i / n;
      caja(x0, x1, R0, S0 + 0.02, z - 0.06, z + 0.06, 'liso', 0x2e2520);
    }
  };
  sof(9.3, 27.9, EF, ZF + 0.05);
  sof(38.1, 56.7, EF, ZF + 0.05);
  vigasX(9.6, 27.6, EF + 0.08, ZF + 0.05, 0.8);
  vigasX(38.4, 56.4, EF + 0.08, ZF + 0.05, 0.8);
  sof(0.05, 9.3, EW, ZW + 0.05);
  sof(56.7, 65.95, EW, ZW + 0.05);
  vigasX(0.7, 8.6, EW + 0.08, ZW + 0.05, 0.8);
  vigasX(57.4, 65.3, EW + 0.08, ZW + 0.05, 0.8);
  sof(8.65, 9.3, ZW, ZF + 0.05);
  sof(56.7, 57.35, ZW, ZF + 0.05);
  sof(0.05, 0.65, ZW, EB);
  sof(65.35, 65.95, ZW, EB);
  vigasZ(0.4, 16.2, 0.13, 0.65, 0.9);
  vigasZ(0.4, 16.2, 65.35, 65.87, 0.9);
  sof(0.05, 27.5, ZB - 0.05, EB);
  sof(38.5, 65.95, ZB - 0.05, EB);
  vigasX(0.8, 26.6, ZB - 0.05, EB - 0.08, 1.2);
  vigasX(39.4, 65.2, ZB - 0.05, EB - 0.08, 1.2);
  sof(26.95, 39.05, 17.95, 18.6);
  sof(26.95, 27.55, ZB, 18.0);
  sof(38.45, 39.05, ZB, 18.0);
  vigasX(27.6, 38.4, 17.95, 18.52, 1.2);

  // ---------- hipped corrugated roof ----------
  const D = (EB - EF) / 2, ZC = EF + D, YC = YA + K * D;
  const H = 4.625, YH = YA + K * H;
  const M = 'metal';
  // main front slope
  cuad([9.3, YA, EF], [56.7, YA, EF], [61.325, YH, EF + H], [4.675, YH, EF + H], M, TEJA);
  cuad([4.675, YH, EF + H], [61.325, YH, EF + H], [66 - 0.05 - D, YC, ZC], [0.05 + D, YC, ZC], M, TEJA);
  // main back slope
  cuad([0.05, YA, EB], [65.95, YA, EB], [65.95 - D, YC, ZC], [0.05 + D, YC, ZC], M, TEJA);
  // ends and front wings (mirrored)
  for (const s of [0, 1]) {
    const m = (x, y, z) => [s ? 66 - x : x, y, z];
    const A = m(0.05, YA, EW), B = m(4.675, YH, EW + H), C = m(4.675, YH, EF + H);
    const E = m(0.05 + D, YC, ZC), F = m(0.05, YA, EB);
    const G = m(9.3, YA, EW), J = m(9.3, YA, EF);
    tri(A, B, C, M, TEJA);
    tri(A, C, F, M, TEJA);
    tri(C, E, F, M, TEJA);
    tri(A, G, B, M, TEJA);
    cuad(G, J, C, B, M, TEJA);
  }
  // rear projection
  const h = 6.05, yh = YA + K * h;
  const P = [33, yh, 18.6 - h], Q = [33, yh, EB - h];
  tri([26.95, YA, 18.6], [39.05, YA, 18.6], P, M, TEJA);
  cuad([26.95, YA, 18.6], [26.95, YA, EB], Q, P, M, TEJA);
  cuad([39.05, YA, 18.6], [39.05, YA, EB], Q, P, M, TEJA);
  // ridge cap and sheet overlaps
  caja(0.05 + D, 65.95 - D, YC - 0.08, YC + 0.06, ZC - 0.14, ZC + 0.14, M, TEJA2);
  for (const d of [2.0, 4.0, 6.0]) {
    const xa = d < H ? 9.5 - d : 0.3 + d;
    inclinado(xa, 66 - xa, YA + K * d + 0.025, EF + d, YA + K * (d + 0.07) + 0.025, EF + d + 0.07, M, TEJA2);
  }
}
