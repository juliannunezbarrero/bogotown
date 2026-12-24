export const medidas = { ancho: 9.1, fondo: 28.0, alto: 9.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x74483b, OSC = 0x2b2226, BL = 0xd9d8d2, BL2 = 0xc4c3bc, TEJA = 0xa9573f, TEJA2 = 0x874230;
  const VID = 0x39434a, NEG = 0x17181a, GRIS = 0x77756f, PARED = 0xb9b2a4;
  const X0 = 0.02, X1 = 9.08, GL = 2.5, GR = 7.1, C = 4.8;
  const ZG = 0.25, ZW = 1.2, ZB = 8.25;
  const YE = 6.4, YR = 9.7, ZE = 0.95, ZR = 4.6;
  const pend = (YR - YE) / (ZR - ZE);

  // ---------- volumes ----------
  caja(X0, X1, 0, YE, ZW, ZB, 'ladrillo', LAD);
  caja(GL, GR, 0, 6.7, ZG, ZW + 0.1, 'ladrillo', LAD);
  caja(2.95, 9.05, 0, 6.1, ZB, 13.25, 'ladrillo', LAD);
  caja(0.3, 9.05, 0, 3.3, 13.25, 23.4, 'concreto', PARED);
  caja(0.3, 7.1, 0, 3.0, 23.4, 27.9, 'concreto', PARED);
  caja(2.95, 9.05, 6.1, 6.3, 13.05, 13.25, 'concreto', BL2);
  caja(2.95, 3.15, 6.1, 6.3, ZB, 13.05, 'concreto', BL2);
  caja(8.85, 9.05, 6.1, 6.3, ZB, 13.05, 'concreto', BL2);
  techo(3.15, 8.85, ZB, 13.05, 6.12, 'concreto', GRIS);
  techo(0.3, 9.05, 13.25, 23.4, 3.32, 'concreto', GRIS);
  techo(0.3, 7.1, 23.4, 27.9, 3.02, 'concreto', GRIS);

  // ---------- main tiled roof ----------
  cuad([X0, YE, ZE], [X1, YE, ZE], [X1, YR, ZR], [X0, YR, ZR], 'ladrillo', TEJA);
  cuad([X0, YE, ZB], [X1, YE, ZB], [X1, YR, ZR], [X0, YR, ZR], 'ladrillo', TEJA);
  for (let i = 0; i < 36; i++) {
    const x = 0.1 + i * 0.25;
    cuad([x, YE + 0.03, ZE], [x + 0.08, YE + 0.03, ZE], [x + 0.08, YR + 0.03, ZR], [x, YR + 0.03, ZR], 'liso', TEJA2);
    cuad([x, YE + 0.03, ZB], [x + 0.08, YE + 0.03, ZB], [x + 0.08, YR + 0.03, ZR], [x, YR + 0.03, ZR], 'liso', TEJA2);
  }
  caja(X0, X1, YR - 0.08, YR + 0.1, ZR - 0.12, ZR + 0.12, 'liso', TEJA2);
  for (const x of [X0, X1]) {
    cuad([x, YE, ZW], [x, YE, ZB], [x, YR, ZR], [x, YE + pend * (ZW - ZE), ZW], 'ladrillo', LAD);
  }
  // eaves and gutters of the two wings
  for (const [a, b] of [[X0, GL], [GR, X1]]) {
    caja(a, b, 6.22, 6.4, 0.93, ZW, 'liso', 0x4a3a35);
    caja(a, b, 6.08, 6.22, 1.08, ZW, 'liso', BL2);
  }

  // ---------- front gable ----------
  const YS = 6.7, YA = 8.9, m = (YA - YS) / (C - GL);
  const sup = x => YA - m * Math.abs(x - C);
  for (const s of [-1, 1]) {
    const e = C + s * 2.3, h = C + s * 1.15;
    cuad([e, YS, ZG], [C, YS, ZG], [C, YA, ZG], [h, sup(h), ZG], 'ladrillo', LAD);
    // cross roof running back into the main one
    cuad([e, YS - 0.03, ZG], [C, YA - 0.03, ZG], [C, YA - 0.03, 3.72], [e, YS - 0.03, 1.26], 'ladrillo', TEJA);
    // white band with a stepped lower edge
    const n = 7, w = 2.3 / n;
    for (let i = 0; i < n; i++) {
      const a = e - s * i * w, b = e - s * (i + 1) * w;
      const yb = sup(a) - 0.22;
      cuad([a, yb, ZG - 0.05], [b, yb, ZG - 0.05], [b, sup(b), ZG - 0.05], [a, sup(a), ZG - 0.05], 'liso', BL);
      cuad([a, yb, ZG - 0.05], [b, yb, ZG - 0.05], [b, yb, ZG], [a, yb, ZG], 'liso', BL2);
    }
    // coping
    const o = C + s * 2.42, yo = YS - 0.11;
    cuad([o, yo, 0.12], [C, YA, 0.12], [C, YA + 0.12, 0.12], [o, yo + 0.12, 0.12], 'liso', GRIS);
    cuad([o, yo + 0.12, 0.12], [C, YA + 0.12, 0.12], [C, YA + 0.12, 0.5], [o, yo + 0.12, 0.5], 'liso', GRIS);
    cuad([o, yo, 0.12], [C, YA, 0.12], [C, YA, 0.5], [o, yo, 0.5], 'liso', BL2);
    const k0 = s < 0 ? GL - 0.12 : GR - 0.3;
    caja(k0, k0 + 0.42, 6.48, 6.72, 0.13, 0.6, 'liso', BL);
  }
  caja(C - 0.1, C + 0.1, YA - 0.08, YA + 0.2, 0.1, 0.45, 'liso', GRIS);

  // black painted base
  const YB = 4.05;
  pano('frente', GL, GR, 0, YB, ZG - 0.012, 'ladrillo', OSC);
  pano('frente', GR, X1, 0, YB, ZW - 0.012, 'ladrillo', OSC);
  pano('der', ZG, ZW, 0, YB, GR + 0.012, 'ladrillo', OSC);

  // toothed white quoins
  for (let i = 0; i < 16; i++) {
    const y0 = i * 0.405, y1 = y0 + 0.405, w = i % 2 ? 0.2 : 0.36;
    caja(GL - 0.03, GL + w, y0, y1, ZG - 0.05, ZG + (i % 2 ? 0.36 : 0.2), 'liso', BL);
    caja(GR - w, GR + 0.03, y0, y1, ZG - 0.05, ZG + (i % 2 ? 0.36 : 0.2), 'liso', BL);
  }

  // small pointed window in the gable
  cuad([4.47, 7.0, 0.2], [5.13, 7.0, 0.2], [5.13, 7.62, 0.2], [4.47, 7.62, 0.2], 'liso', BL);
  cuad([4.47, 7.62, 0.2], [C, 7.62, 0.2], [C, 8.12, 0.2], [4.635, 7.87, 0.2], 'liso', BL);
  cuad([5.13, 7.62, 0.2], [C, 7.62, 0.2], [C, 8.12, 0.2], [4.965, 7.87, 0.2], 'liso', BL);
  ventana('frente', 4.59, 5.01, 7.1, 7.6, 0.19, {vidrio: VID, marco: BL, grosor: 0.04, saliente: 0.04, nx: 2, ny: 1});
  cuad([4.61, 7.62, 0.18], [C, 7.62, 0.18], [C, 7.93, 0.18], [4.705, 7.775, 0.18], 'vidrio', VID);
  cuad([4.99, 7.62, 0.18], [C, 7.62, 0.18], [C, 7.93, 0.18], [4.895, 7.775, 0.18], 'vidrio', VID);
  caja(4.4, 5.2, 6.92, 7.02, 0.12, ZG, 'liso', BL);

  // ---------- bay window ----------
  const B = [[3.85, ZG], [4.25, -0.4], [5.35, -0.4], [5.75, ZG]];
  const BB = [[4.4, ZG], [4.6, 0.02], [5.0, 0.02], [5.2, ZG]];
  const BT = [[4.3, ZG], [4.6, 0.05], [5.0, 0.05], [5.3, ZG]];
  const BO = [[3.76, ZG], [4.2, -0.48], [5.4, -0.48], [5.84, ZG]];
  const y0b = 3.95, y1b = 6.25;
  const anillo = (P, ya, Q, yb, mat, col) => {
    for (let i = 0; i < 3; i++)
      cuad([P[i][0], ya, P[i][1]], [P[i + 1][0], ya, P[i + 1][1]], [Q[i + 1][0], yb, Q[i + 1][1]], [Q[i][0], yb, Q[i][1]], mat, col);
  };
  const tapa = (P, y, col) => cuad([P[0][0], y, P[0][1]], [P[1][0], y, P[1][1]], [P[2][0], y, P[2][1]], [P[3][0], y, P[3][1]], 'liso', col);
  anillo(BB, 3.52, B, 3.82, 'liso', BL2);
  tapa(BB, 3.52, BL2);
  anillo(BO, 3.82, BO, y0b, 'liso', BL);
  tapa(BO, 3.82, BL2);
  tapa(BO, y0b, BL);
  anillo(B, y0b, B, y1b, 'liso', BL);
  anillo(BO, y1b, BO, 6.4, 'liso', BL);
  tapa(BO, y1b, BL2);
  anillo(BO, 6.4, BT, 6.66, 'liso', GRIS);
  tapa(BT, 6.66, GRIS);
  for (let i = 0; i < 3; i++) {
    const P = B[i], Q = B[i + 1];
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L, nz = -dx / L;
    const q = (t0, t1, ya, yb, o, mat, col) => {
      const f = (t, y) => [P[0] + dx * t + nx * o, y, P[1] + dz * t + nz * o];
      cuad(f(t0, ya), f(t1, ya), f(t1, yb), f(t0, yb), mat, col);
    };
    const g = 0.1 / L, a = g, b = 1 - g, ya = 4.2, yb = 6.12;
    q(a, b, ya, yb, 0.015, 'vidrio', VID);
    const cols = i === 1 ? 6 : 4, t = 0.014 / L;
    for (let c = 1; c < cols; c++) {
      const u = a + (b - a) * c / cols, k = c === cols / 2 ? 2.4 : 1;
      q(u - t * k, u + t * k, ya, yb, 0.03, 'liso', BL);
    }
    for (let r = 1; r < 6; r++) {
      const y = ya + (yb - ya) * r / 6;
      q(a, b, y - 0.013, y + 0.013, 0.032, 'liso', BL);
    }
  }

  // ---------- gable ground floor: portal, black door, signs ----------
  caja(3.0, 3.2, 0, 2.8, 0.13, ZG, 'liso', BL);
  caja(6.1, 6.3, 0, 2.8, 0.13, ZG, 'liso', BL);
  caja(3.0, 6.3, 2.62, 2.84, 0.11, ZG, 'liso', BL);
  pano('frente', 3.2, 6.1, 0, 2.62, 0.225, 'metal', NEG);
  for (let i = 1; i < 13; i++) caja(3.2, 5.3, i * 0.2, i * 0.2 + 0.025, 0.2, ZG, 'metal', 0x2c2e30);
  caja(5.3, 5.38, 0, 2.62, 0.17, ZG, 'metal', 0x2c2e30);
  ventana('frente', 5.4, 6.08, 0.05, 2.58, 0.22, {vidrio: 0x23292c, marco: NEG, nx: 2, ny: 4});
  // green line drawing on the door
  const arco = (cx, cy, rx, ry, t0, t1, n) => {
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n, k = 0.93;
      const f = (t, r) => [cx + Math.cos(t) * rx * r, cy + Math.sin(t) * ry * r, 0.19];
      cuad(f(a, 1), f(b, 1), f(b, k), f(a, k), 'liso', 0x4f9a45);
    }
  };
  arco(3.85, 1.35, 0.5, 0.95, 0.4, 5.2, 12);
  arco(4.65, 1.45, 0.45, 0.85, -2.2, 2.7, 12);
  arco(4.25, 1.9, 0.28, 0.4, 0, 6.283, 10);

  caja(3.65, 5.75, 2.9, 3.48, 0.14, ZG, 'liso', NEG);
  aviso('frente', 3.7, 5.7, 2.93, 3.45, 0.13, 'Arpana', {fondo: 0x141416, tinta: 0xf2f2f2});
  for (const x of [4.3, 5.1]) caja(x - 0.05, x + 0.05, 3.48, 3.6, -0.02, ZG, 'metal', NEG);

  // round logo sign
  const RX = 6.3, RY = 4.45, RR = 0.38;
  caja(RX - 0.2, RX + 0.2, RY - 0.2, RY + 0.2, 0.1, ZG, 'metal', NEG);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = a + Math.PI / 8, c = a + Math.PI / 4;
    const f = (t, z) => [RX + Math.cos(t) * RR, RY + Math.sin(t) * RR, z];
    cuad([RX, RY, 0.09], f(a, 0.09), f(b, 0.09), f(c, 0.09), 'liso', NEG);
    cuad(f(a, 0.09), f(c, 0.09), f(c, ZG), f(a, ZG), 'liso', NEG);
    const g = (t, r) => [RX + Math.cos(t) * r, RY + 0.13 + Math.sin(t) * r, 0.075];
    cuad(g(a, 0.11), g(a + 0.4, 0.11), g(a + 0.4, 0.04), g(a, 0.04), 'liso', 0xf2f2f2);
  }
  aviso('frente', RX - 0.31, RX + 0.31, RY - 0.18, RY + 0.0, 0.08, 'Arpana', {fondo: 0x17181a, tinta: 0xf2f2f2});

  // ---------- windows with white surrounds ----------
  const enmarcada = (a, b, y0, y1, p, n, ny) => {
    caja(a - 0.14, b + 0.14, y0 - 0.14, y1 + 0.14, p - 0.05, p, 'liso', BL);
    caja(a - 0.2, b + 0.2, y0 - 0.22, y0 - 0.1, p - 0.14, p, 'liso', BL);
    for (const s of [0, 1, 2]) {
      const y = y0 + (y1 - y0) * (s + 0.25) / 3;
      caja(a - 0.24, a - 0.14, y, y + 0.22, p - 0.05, p, 'liso', BL);
      caja(b + 0.14, b + 0.24, y, y + 0.22, p - 0.05, p, 'liso', BL);
    }
    const w = (b - a) / n;
    for (let i = 0; i < n; i++)
      ventana('frente', a + i * w + 0.02, a + (i + 1) * w - 0.02, y0, y1, p - 0.05, {vidrio: VID, marco: BL, grosor: 0.06, saliente: 0.05, nx: 3, ny});
  };
  enmarcada(0.32, 2.18, 4.05, 5.4, ZW, 3, 4);
  enmarcada(7.6, 8.5, 4.2, 5.6, ZW, 1, 4);

  // right wing entrance
  caja(7.35, 7.52, 0, 2.7, ZW - 0.1, ZW, 'liso', BL);
  caja(8.6, 8.77, 0, 2.7, ZW - 0.1, ZW, 'liso', BL);
  caja(7.35, 8.77, 2.52, 2.72, ZW - 0.12, ZW, 'liso', BL);
  ventana('frente', 7.52, 8.6, 0.05, 2.52, ZW - 0.02, {vidrio: 0x2b3336, marco: NEG, nx: 4, ny: 4});

  // ---------- left garage porch with tiled lean-to roof ----------
  const ZP = -0.3;
  caja(X0, GL - 0.04, 0, 2.62, ZP, ZW, 'liso', BL);
  caja(X0, GL - 0.04, 2.5, 2.64, ZP - 0.12, ZP, 'liso', BL2);
  cuad([X0, 2.62, -0.5], [GL - 0.04, 2.62, -0.5], [GL - 0.04, 3.65, ZW], [X0, 3.65, ZW], 'ladrillo', 0x96513d);
  cuad([X0, 2.55, -0.5], [GL - 0.04, 2.55, -0.5], [GL - 0.04, 2.62, ZP], [X0, 2.62, ZP], 'liso', 0x4a3a35);
  caja(X0, GL - 0.04, 2.53, 2.63, -0.5, -0.42, 'liso', TEJA2);
  for (let i = 0; i < 11; i++) {
    const x = 0.06 + i * 0.225;
    cuad([x, 2.65, -0.5], [x + 0.08, 2.65, -0.5], [x + 0.08, 3.68, ZW], [x, 3.68, ZW], 'liso', TEJA2);
  }
  for (const x of [X0, GL - 0.04])
    cuad([x, 2.62, ZP], [x, 2.62, ZW], [x, 3.65, ZW], [x, 2.74, ZP], 'liso', BL2);
  // arched opening with bars
  const A0 = 0.28, A1 = 2.2, N = 12;
  const arc = x => { const u = (x - (A0 + A1) / 2) / ((A1 - A0) / 2); return 1.8 + 0.5 * Math.sqrt(Math.max(0, 1 - u * u)); };
  for (let i = 0; i < N; i++) {
    const a = A0 + (A1 - A0) * i / N, b = A0 + (A1 - A0) * (i + 1) / N;
    cuad([a, 0.05, ZP - 0.02], [b, 0.05, ZP - 0.02], [b, arc(b), ZP - 0.02], [a, arc(a), ZP - 0.02], 'vidrio', 0x262d31);
    cuad([a, arc(a), ZP - 0.06], [b, arc(b), ZP - 0.06], [b, arc(b) + 0.09, ZP - 0.06], [a, arc(a) + 0.09, ZP - 0.06], 'liso', BL2);
    if (i > 0) caja(a - 0.012, a + 0.012, 0, arc(a), ZP - 0.05, ZP, 'metal', NEG);
  }
  for (const y of [0.05, 0.95, 1.8]) caja(A0, A1, y, y + 0.05, ZP - 0.055, ZP, 'metal', NEG);

  // ---------- dormer behind the gable ----------
  caja(2.5, 3.5, 7.0, 8.55, 2.0, 3.45, 'liso', BL);
  cuad([2.38, 8.5, 1.85], [3.62, 8.5, 1.85], [3.62, 8.78, 3.7], [2.38, 8.78, 3.7], 'ladrillo', TEJA);
  caja(2.4, 3.6, 8.42, 8.52, 1.87, 2.0, 'liso', BL2);
  ventana('frente', 2.62, 3.38, 7.68, 8.36, 2.0, {vidrio: VID, marco: BL, nx: 2, ny: 2});

  // ---------- rear and patio ----------
  rejilla(3.3, 8.7, 3.7, 5.7, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 13.25, {vidrio: VID, marco: BL, nx: 2, ny: 2});
  }, {margenX: 0.3, margenY: 0.2});
  for (const y of [0.9, 3.9]) {
    ventana('izq', 9.0, 10.4, y, y + 1.4, 2.95, {vidrio: VID, marco: BL, nx: 2, ny: 2});
    ventana('izq', 11.1, 12.5, y, y + 1.4, 2.95, {vidrio: VID, marco: BL, nx: 2, ny: 2});
    ventana('fondo', 0.7, 2.2, y, y + 1.4, ZB, {vidrio: VID, marco: BL, nx: 2, ny: 2});
  }
  ventana('fondo', 0.9, 2.9, 0.9, 2.3, 27.9, {vidrio: VID, marco: BL, nx: 3, ny: 1});
  ventana('fondo', 4.2, 6.4, 0.05, 2.3, 27.9, {vidrio: VID, marco: BL, nx: 3, ny: 1});
  ventana('fondo', 7.5, 8.7, 0.9, 2.3, 23.4, {vidrio: VID, marco: BL, nx: 2, ny: 1});
}
