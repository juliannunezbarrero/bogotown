export const medidas = { ancho: 44.2, fondo: 35.9, alto: 28 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694a, BR2 = 0xb27454, BRD = 0x87503a, SOF = 0x5b4438;
  const DK = 0x2b2d2f, GL = 0x8fa3ad, GLD = 0x4c5a63, GR = 0x85878a, SOIL = 0x5a5f3c;

  // ---------- STREET PODIUM (long brick wall) ----------
  const H = 7.6, W = 39, DC = 12.8, R = 1.1, SP = 2.9;
  caja(0, W, 0, 7, 0.3, 12, 'ladrillo', BR);
  caja(4, 30, 0, 7, 12, 29, 'ladrillo', BR);
  // front skin, with a real arched recess for the door
  caja(0, DC - R, 0, H, 0, 0.3, 'ladrillo', BR);
  caja(DC + R, W, 0, H, 0, 0.3, 'ladrillo', BR);
  caja(DC - R, DC + R, SP + R, H, 0, 0.3, 'ladrillo', BR);
  const N = 14;
  for (let i = 0; i < N; i++) {
    const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
    const xa = DC - R * Math.cos(a), ya = SP + R * Math.sin(a);
    const xb = DC - R * Math.cos(b), yb = SP + R * Math.sin(b);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, SP + R + 0.01, 0], [xa, SP + R + 0.01, 0], 'ladrillo', BR);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, 0.3], [xa, ya, 0.3], 'metal', GR);
    // brick voussoirs
    const q = R + 0.24;
    cuad([xa, ya, -0.02], [xb, yb, -0.02],
      [DC - q * Math.cos(b), SP + q * Math.sin(b), -0.02],
      [DC - q * Math.cos(a), SP + q * Math.sin(a), -0.02], 'ladrillo', i % 2 ? BRD : BR2);
    // metal rim
    const r2 = R - 0.08;
    cuad([xa, ya, 0.05], [xb, yb, 0.05],
      [DC - r2 * Math.cos(b), SP + r2 * Math.sin(b), 0.05],
      [DC - r2 * Math.cos(a), SP + r2 * Math.sin(a), 0.05], 'metal', 0x9a9c9e);
  }
  // door
  pano('frente', DC - R, DC + R, 0, SP + R, 0.27, 'metal', 0x6d6b69);
  caja(DC - R, DC + R, 2.5, 2.62, 0.08, 0.3, 'metal', 0x9a9c9e);
  caja(DC - R, DC - R + 0.09, 0, SP, 0.05, 0.3, 'metal', GR);
  caja(DC + R - 0.09, DC + R, 0, SP, 0.05, 0.3, 'metal', GR);
  caja(DC - 0.07, DC + 0.07, 0, 2.5, 0.1, 0.3, 'metal', 0x9a9c9e);
  for (let s = 0; s < 2; s++) for (let i = 0; i < 6; i++) {
    const x = DC - R + 0.16 + s * 1.08 + i * 0.145;
    caja(x, x + 0.075, 0.08, 2.45, 0.15, 0.29, 'metal', 0x96989a);
  }
  caja(DC + 0.1, DC + 0.22, 1.12, 1.2, 0.04, 0.29, 'metal', 0xc8c8c8);

  // parapet returns, coping, garden level
  caja(W - 0.3, W, 7, H, 0.3, 12, 'ladrillo', BR);
  caja(0, 0.3, 7, H, 0.3, 12, 'ladrillo', BR);
  caja(0.3, W - 0.3, 7, H, 11.7, 12, 'ladrillo', BR);
  techo(0.3, W - 0.3, 0.3, 11.7, 7.03, 'liso', SOIL);
  techo(4, 30, 12, 29, 7.03, 'concreto', 0x8b8579);
  caja(0, W, H - 0.13, H + 0.02, -0.03, 0.32, 'ladrillo', BRD);
  caja(W - 0.32, W + 0.03, H - 0.13, H + 0.02, 0.32, 12, 'ladrillo', BRD);
  // construction joint and brick pier
  pano('frente', 23.98, 24.03, 0, H - 0.13, -0.012, 'liso', 0x8a6a56);
  caja(23.8, 24.2, 7, 9.1, 0, 0.7, 'ladrillo', BR);
  caja(23.8, 24.2, 7, 8.6, 0.7, 7, 'ladrillo', BR);
  // toothed brick corner
  for (let i = 0; i < 24; i++)
    caja(W - 0.14, W + 0.05, 0.1 + i * 0.31, 0.25 + i * 0.31, -0.05, 0.14, 'ladrillo', BRD);
  // lower garden wall on the right
  caja(W, 44.2, 0, 4.6, 7, 7.3, 'ladrillo', BR);
  caja(43.9, 44.2, 0, 4.6, 7.3, 12, 'ladrillo', BR);
  caja(W, 44.2, 0, 0.35, 6.7, 7, 'ladrillo', BRD);

  // louvred vents
  function vent(a0, a1, y0, y1) {
    caja(a0, a1, y0, y1, -0.03, 0.05, 'metal', 0x1c1d1f);
    const g = 0.05;
    caja(a0, a1, y1 - g, y1, -0.07, 0, 'metal', DK);
    caja(a0, a1, y0, y0 + g, -0.07, 0, 'metal', DK);
    caja(a0, a0 + g, y0, y1, -0.07, 0, 'metal', DK);
    caja(a1 - g, a1, y0, y1, -0.07, 0, 'metal', DK);
    const n = Math.max(2, Math.round((y1 - y0) / 0.09));
    for (let i = 1; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      inclinado(a0 + g, a1 - g, y - 0.02, -0.06, y + 0.025, -0.03, 'metal', 0x46494c);
    }
  }
  vent(0.9, 2.5, 5.1, 5.5);
  vent(3.3, 3.8, 5.92, 6.05);
  vent(3.88, 4.2, 5.74, 5.92);
  vent(5.8, 6.95, 2.05, 2.7);
  vent(17.6, 18.3, 5.98, 6.3);
  vent(22.8, 23.6, 5.3, 5.85);
  vent(22.5, 23.5, 3.65, 4.55);
  vent(28.2, 28.9, 6.45, 6.75);
  vent(28.65, 29.7, 5.8, 6.3);
  caja(27.95, 28.45, 5.88, 6.28, -0.18, 0.05, 'metal', 0x3b3632);
  vent(25.5, 29.1, 2.55, 3.2);
  vent(27.4, 28, 0.95, 1.7);

  // small square windows
  [6.4, 9.1, 12.1, 15.1, 18.2].forEach(x =>
    ventana('frente', x - 0.2, x + 0.2, 5.4, 5.84, 0, {vidrio: 0x6f8580, marco: 0x3a4044, grosor: 0.08}));
  [9.5, 16.3, 18.8].forEach(x =>
    ventana('frente', x - 0.25, x + 0.25, 2.1, 2.62, 0, {vidrio: 0x6a6f70, marco: DK, grosor: 0.05}));
  ventana('frente', 20.72, 21.08, 3.95, 5.9, 0, {vidrio: 0x4f7268, marco: 0x353b3d, grosor: 0.07});
  // white service panel at the left end
  caja(1.1, 2.9, 0.4, 2.65, -0.04, 0.05, 'metal', 0x8b9088);
  pano('frente', 1.2, 2.8, 0.5, 2.55, -0.05, 'liso', 0xcfd3d0);
  // plates beside the door
  pano('frente', 10.75, 11.1, 3.32, 3.48, -0.02, 'liso', 0xdedcd6);
  pano('frente', 11.08, 11.35, 3.06, 3.17, -0.02, 'liso', 0x3f6f64);

  // ---------- TOWER, rotated 15 degrees to the street ----------
  const T = 15 * Math.PI / 180, C = Math.cos(T), S = Math.sin(T);
  // u: along the tower front (left to right), v: depth
  const P = (u, v, y) => [3.6 + u * C + v * S, y, 11.4 - u * S + v * C];
  const qF = (u0, u1, y0, y1, v, m, c) => cuad(P(u0, v, y0), P(u1, v, y0), P(u1, v, y1), P(u0, v, y1), m, c);
  const qS = (v0, v1, y0, y1, u, m, c) => cuad(P(u, v0, y0), P(u, v1, y0), P(u, v1, y1), P(u, v0, y1), m, c);
  const qH = (u0, u1, v0, v1, y, m, c) => cuad(P(u0, v0, y), P(u1, v0, y), P(u1, v1, y), P(u0, v1, y), m, c);
  function box(u0, u1, y0, y1, v0, v1, m, c) {
    qF(u0, u1, y0, y1, v0, m, c); qF(u0, u1, y0, y1, v1, m, c);
    qS(v0, v1, y0, y1, u0, m, c); qS(v0, v1, y0, y1, u1, m, c);
    qH(u0, u1, v0, v1, y0, m, c); qH(u0, u1, v0, v1, y1, m, c);
  }
  // window on a u-plane (side faces); d = outward direction
  function winS(v0, v1, y0, y1, u, d, gl, fr) {
    const a = Math.min(u - d * 0.05, u + d * 0.07), b = Math.max(u - d * 0.05, u + d * 0.07), g = 0.08;
    qS(v0, v1, y0, y1, u + d * 0.025, 'vidrio', gl);
    box(a, b, y0 - 0.04, y0 + g, v0, v1, 'metal', fr);
    box(a, b, y1 - g, y1, v0, v1, 'metal', DK);
    box(a, b, y0, y1, v0, v0 + g, 'metal', DK);
    box(a, b, y0, y1, v1 - g, v1, 'metal', DK);
  }
  // window on a v-plane (front / back faces)
  function winF(u0, u1, y0, y1, v, d, gl) {
    const a = Math.min(v - d * 0.05, v + d * 0.07), b = Math.max(v - d * 0.05, v + d * 0.07), g = 0.08;
    qF(u0, u1, y0, y1, v + d * 0.025, 'vidrio', gl);
    box(u0, u1, y0 - 0.04, y0 + g, a, b, 'metal', DK);
    box(u0, u1, y1 - g, y1, a, b, 'metal', DK);
    box(u0, u0 + g, y0, y1, a, b, 'metal', DK);
    box(u1 - g, u1, y0, y1, a, b, 'metal', DK);
  }

  const TU = 17, TV = 23, TOP = 27, LOW = 24.6, LU = 4.5;
  caja(10, 19.5, 0, 26, 12, 28, 'ladrillo', BR); // inner core
  // shell
  qS(0, TV, 0, TOP, TU, 'ladrillo', BR2);
  qS(0, TV, 0, LOW, 0, 'ladrillo', BR);
  qF(0, LU, 0, LOW, TV, 'ladrillo', BR);
  qF(LU, TU, 0, TOP, TV, 'ladrillo', BR);
  qF(0, LU, 0, LOW, 0, 'ladrillo', BR);
  qS(0, TV, LOW - 0.6, TOP, LU, 'ladrillo', BR);
  qH(LU, TU, 0, TV, TOP - 0.7, 'concreto', 0x88847c);
  qH(0, LU, 0, TV, LOW - 0.5, 'concreto', 0x88847c);
  // parapet copings
  box(LU, TU + 0.04, TOP - 0.12, TOP, -0.04, 0.3, 'ladrillo', BRD);
  box(LU, TU, TOP - 0.12, TOP, TV - 0.3, TV + 0.04, 'ladrillo', BRD);
  box(TU - 0.3, TU + 0.04, TOP - 0.12, TOP, 0.3, TV - 0.3, 'ladrillo', BRD);
  box(LU, LU + 0.3, TOP - 0.12, TOP, 0.3, TV - 0.3, 'ladrillo', BRD);
  box(-0.04, 0.3, LOW - 0.12, LOW, 0, TV, 'ladrillo', BRD);

  // front wall with ribbon openings: recessed terrace on the left, glass on the right
  const OU0 = 5, OU1 = 16, GU = 8.4;
  const bands = [[8, 9], [10.2, 11.7], [13.1, 14.6], [16, 17.5], [18.8, 20.3], [21.7, 23.9]];
  qF(LU, OU0, 0, TOP, 0, 'ladrillo', BR);
  qF(OU1, TU, 0, TOP, 0, 'ladrillo', BR);
  let prev = 0;
  bands.forEach(([y0, y1]) => {
    qF(OU0, OU1, prev, y0, 0, 'ladrillo', BR);
    prev = y1;
    // reveals
    qH(OU0, OU1, 0, 1.4, y0, 'concreto', 0x7d6a5c);
    qH(OU0, OU1, 0, 1.4, y1, 'liso', SOF);
    qS(0, 1.4, y0, y1, OU0, 'ladrillo', BRD);
    qS(0, 1.4, y0, y1, OU1, 'ladrillo', BRD);
    // back of the terrace, slanting out to the ribbon glass
    cuad(P(OU0, 1.4, y0), P(GU - 1, 1.4, y0), P(GU - 1, 1.4, y1), P(OU0, 1.4, y1), 'vidrio', GLD);
    cuad(P(GU - 1, 1.4, y0), P(GU, 0.15, y0), P(GU, 0.15, y1), P(GU - 1, 1.4, y1), 'ladrillo', BRD);
    // ribbon glass
    qF(GU, OU1, y0, y1, 0.15, 'vidrio', GL);
    for (let i = 0; i <= 4; i++) {
      const u = GU + (OU1 - GU - 0.07) * i / 4;
      box(u, u + 0.07, y0, y1, 0.07, 0.17, 'metal', DK);
    }
    // dark perimeter frame
    box(OU0, OU1, y1 - 0.09, y1 + 0.03, -0.06, 0.15, 'metal', 0x3a3532);
    box(OU0, OU1, y0 - 0.05, y0 + 0.06, -0.06, 0.15, 'metal', 0x4a4440);
    box(OU1 - 0.09, OU1 + 0.03, y0, y1, -0.06, 0.15, 'metal', 0x3a3532);
    box(OU0 - 0.03, OU0 + 0.06, y0, y1, -0.06, 0.15, 'metal', 0x3a3532);
  });
  qF(OU0, OU1, prev, TOP, 0, 'ladrillo', BR);
  box(LU, OU1, 25.1, 25.22, -0.05, 0.05, 'metal', 0x3a3532);

  // projecting upper-left bay with sloped underside
  box(0, LU, 18.7, 23.6, -1.3, 0.2, 'ladrillo', BR2);
  cuad(P(0, -1.3, 18.7), P(LU, -1.3, 18.7), P(LU, 0, 17.3), P(0, 0, 17.3), 'liso', SOF);
  [0, LU].forEach(u =>
    cuad(P(u, -1.3, 18.7), P(u, 0, 18.7), P(u, 0, 17.3), P(u, -1.25, 18.65), 'ladrillo', BR));
  winF(0.6, 3.9, 19.9, 21.7, -1.3, -1, GL);

  // right side: small windows by the corner
  [10.9, 13.8, 16.7, 19.6].forEach(y => winS(1.4, 2.6, y - 0.65, y + 0.65, TU, 1, GLD, DK));
  // rounded opening near the top
  const ov0 = 2.6, ov1 = 5.6, oy = 24.2, or = 0.8, M = 8;
  qS(ov0, ov1, oy - or, oy + or, TU + 0.03, 'vidrio', 0x9db8d4);
  box(TU - 0.05, TU + 0.08, oy + or, oy + or + 0.09, ov0, ov1, 'metal', DK);
  box(TU - 0.05, TU + 0.08, oy - or - 0.09, oy - or, ov0, ov1, 'metal', DK);
  for (let s = 0; s < 2; s++) for (let i = 0; i < M; i++) {
    const d = s ? 1 : -1, c = s ? ov1 : ov0;
    const a = -Math.PI / 2 + Math.PI * i / M, b = -Math.PI / 2 + Math.PI * (i + 1) / M;
    const pt = (r, t, u) => P(u, c + d * r * Math.cos(t), oy + r * Math.sin(t));
    const u = TU + 0.03;
    cuad(P(u, c, oy + or * Math.sin(a)), pt(or, a, u), pt(or, b, u), P(u, c, oy + or * Math.sin(b)), 'vidrio', 0x9db8d4);
    cuad(pt(or, a, TU + 0.05), pt(or, b, TU + 0.05), pt(or + 0.09, b, TU + 0.05), pt(or + 0.09, a, TU + 0.05), 'metal', DK);
  }
  // right side: rear grid of windows
  [8.2, 10.9, 13.8, 16.7].forEach(y =>
    [12.2, 16.2, 19.8].forEach(v => winS(v, v + 1.9, y - 0.5, y + 0.55, TU, 1, GL, 0xc9c2b6)));
  winS(16.4, 17.9, 18.9, 20.3, TU, 1, GLD, DK);

  // stepped lower volumes at the back
  box(8, 15.5, 0, 22, TV - 0.1, 25, 'ladrillo', BR);
  box(8, 14, 0, 20.8, 24.9, 27, 'ladrillo', BR2);
  qH(8.2, 15.3, TV, 24.9, 22.02, 'concreto', 0x88847c);
  qH(8.2, 13.8, 25.1, 26.8, 20.82, 'concreto', 0x88847c);
  [8.2, 10.9, 13.8, 16.7, 19.4].forEach(y => {
    winS(23.3, 24.7, y - 0.5, y + 0.55, 15.5, 1, GL, 0xc9c2b6);
    winS(25.3, 26.7, y - 0.5, y + 0.55, 14, 1, GL, 0xc9c2b6);
    winF(8.7, 10.6, y - 0.5, y + 0.55, 27, 1, GL);
    winF(11.4, 13.3, y - 0.5, y + 0.55, 27, 1, GL);
    // inferred rear and left faces
    winF(1.2, 3.2, y - 0.5, y + 0.55, TV, 1, GL);
    winF(4.8, 6.8, y - 0.5, y + 0.55, TV, 1, GL);
    [3, 8, 13, 18].forEach(v => winS(v, v + 2, y - 0.5, y + 0.55, 0, -1, GL, 0xc9c2b6));
  });

  // roof: chimneys and plant room
  box(0.6, 1.8, LOW - 0.6, 26.6, 2, 3.4, 'ladrillo', BR);
  box(7, 11, TOP - 0.8, 27.5, 10, 15, 'ladrillo', BR);
  box(14.8, 15.6, TOP - 0.8, 28, 8.5, 9.3, 'ladrillo', BRD);
  box(14.8, 15.6, TOP - 0.8, 27.8, 11.5, 12.3, 'ladrillo', BRD);
}
