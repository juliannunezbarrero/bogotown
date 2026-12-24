export const medidas = { ancho: 8.2, fondo: 36.6, alto: 26.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAB = [0xb0977f, 0xa98f77, 0xb59d86, 0xa48a72, 0xad937b, 0xb29a80, 0xa78d76];
  const JUNTA = 0x6b5a4b, NEGRO = 0x17191c, VID = 0x1f2935, VIDT = 0x55626f;
  const OSC = 0x4b4843, REMATE = 0x3a3835, BAR = 0xb4c6c8;

  // Oblique wall from P to Q; d > 0 is outward
  const pared = (P, Q) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L, p: (u, y, d) => [P[0] + ux * u + uz * d, y, P[1] + uz * u - ux * d] };
  };
  const plano = (w, u0, u1, y00, y01, y10, y11, d, m, c) =>
    cuad(w.p(u0, y00, d), w.p(u1, y01, d), w.p(u1, y11, d), w.p(u0, y10, d), m, c);
  const rect = (w, u0, u1, y0, y1, d, m, c) => plano(w, u0, u1, y0, y0, y1, y1, d, m, c);
  const barra = (w, u0, u1, y0, y1, d0, d1, m, c) => {
    rect(w, u0, u1, y0, y1, d1, m, c);
    cuad(w.p(u0, y0, d0), w.p(u0, y0, d1), w.p(u0, y1, d1), w.p(u0, y1, d0), m, c);
    cuad(w.p(u1, y0, d0), w.p(u1, y0, d1), w.p(u1, y1, d1), w.p(u1, y1, d0), m, c);
    cuad(w.p(u0, y0, d0), w.p(u1, y0, d0), w.p(u1, y0, d1), w.p(u0, y0, d1), m, c);
    cuad(w.p(u0, y1, d0), w.p(u1, y1, d0), w.p(u1, y1, d1), w.p(u0, y1, d1), m, c);
  };
  // Board-formed concrete wall, one strip per group of boards
  const tablas = (w, base, tope, n, s) => {
    for (let i = 0; i < n; i++) {
      const a = w.L * i / n, b = w.L * (i + 1) / n;
      plano(w, a, b, base(a), base(b), tope(a), tope(b), 0, 'concreto', TAB[(i * i * 3 + i * 5 + s) % 7]);
    }
  };
  const vent = (w, u0, u1, y0, y1, nx, ny, vid) => {
    const g = 0.09;
    rect(w, u0, u1, y0, y1, 0.02, 'vidrio', vid);
    barra(w, u0, u1, y0, y0 + g, 0, 0.06, 'metal', NEGRO);
    barra(w, u0, u1, y1 - g, y1, 0, 0.06, 'metal', NEGRO);
    barra(w, u0, u0 + g, y0, y1, 0, 0.06, 'metal', NEGRO);
    barra(w, u1 - g, u1, y0, y1, 0, 0.06, 'metal', NEGRO);
    for (let i = 1; i < nx; i++) {
      const u = u0 + (u1 - u0) * i / nx;
      barra(w, u - 0.025, u + 0.025, y0, y1, 0, 0.045, 'metal', NEGRO);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      barra(w, u0, u1, y - 0.025, y + 0.025, 0, 0.045, 'metal', NEGRO);
    }
  };
  const persiana = (w, u0, u1, y0, y1) => {
    rect(w, u0, u1, y0, y1, 0.03, 'metal', 0x25272a);
    for (let y = y0 + 0.12; y < y1 - 0.08; y += 0.2) rect(w, u0 + 0.04, u1 - 0.04, y, y + 0.07, 0.055, 'metal', 0x5d5d5b);
  };
  const cte = v => () => v;

  // ---------- LOWER VOLUME ----------
  const P0 = [0.02, 2.2], P1 = [8.18, 0.12], P2 = [8.18, 36.0], P3 = [6.42, 36.45], P4 = [4.72, 13.4], P5 = [0.22, 15.2];
  const yR = 10.6;
  const F = pared(P0, P1), L = F.L;
  const base = u => u < 5 ? 3.7 - 0.4 * Math.max(0, u) / 5 : 3.3;
  const tope = u => u < 2.3 ? 11.6 - 0.7 * u / 2.3 : 10.9 + 0.4 * (u - 2.3) / (L - 2.3);

  caja(0.5, 8.1, 0, 10.5, 3.5, 13.2, 'concreto', 0x55504a);
  tablas(F, base, tope, 42, 1);

  // Formwork joints and tie holes
  rect(F, 0, L, 7.16, 7.2, 0.012, 'liso', JUNTA);
  rect(F, 0, L, 4.78, 4.81, 0.012, 'liso', JUNTA);
  plano(F, 2.27, 2.3, base(2.27), base(2.3), 7.2, 7.2, 0.012, 'liso', JUNTA);
  plano(F, 8.0, 8.03, 3.3, 3.3, tope(8), tope(8.03), 0.012, 'liso', JUNTA);
  plano(F, 5.1, 5.12, 3.3, 3.3, 7.2, 7.2, 0.012, 'liso', 0x8a7461);
  for (let i = 0; i < 14; i++) {
    const u = 0.3 + i * 0.6;
    for (const y of [4.25, 5.4, 6.6]) rect(F, u, u + 0.035, y, y + 0.035, 0.014, 'liso', 0x5a4b3f);
    if (u < 2.1) for (const y of [8, 9.2, 10.3]) rect(F, u, u + 0.035, y, y + 0.035, 0.014, 'liso', 0x5a4b3f);
  }
  // Water stains below the big window
  rect(F, 5.2, 5.28, 5.6, 7.15, 0.01, 'concreto', 0x7d6856);
  rect(F, 5.75, 5.81, 6.2, 7.15, 0.01, 'concreto', 0x7d6856);

  // Large dark window reaching the roof edge
  const wa = 2.3, wb = 8.0, wy = 7.2;
  plano(F, wa, wb, wy, wy, tope(wa), tope(wb), 0.02, 'vidrio', VID);
  barra(F, wa, wb, wy, wy + 0.1, 0, 0.07, 'metal', NEGRO);
  barra(F, wa, wa + 0.09, wy, tope(wa), 0, 0.07, 'metal', NEGRO);
  barra(F, wb - 0.09, wb, wy, tope(wb) - 0.01, 0, 0.07, 'metal', NEGRO);
  plano(F, wa, wb, tope(wa) - 0.12, tope(wb) - 0.12, tope(wa), tope(wb), 0.07, 'metal', NEGRO);
  for (let i = 1; i < 5; i++) {
    const u = wa + (wb - wa) * i / 5;
    barra(F, u - 0.03, u + 0.03, wy, tope(u) - 0.03, 0, 0.055, 'metal', NEGRO);
  }
  barra(F, wa, wb, 8.33, 8.39, 0, 0.055, 'metal', NEGRO);
  plano(F, wa, wb, 10.02, 10.32, 10.08, 10.38, 0.055, 'metal', NEGRO);

  // Recessed glazed ground floor
  const ga = -0.24, gb = L - 0.27, gd = -1;
  for (const [a, b] of [[ga, 5], [5, gb]]) {
    plano(F, a, b, 0, 0, base(a), base(b), gd, 'vidrio', 0x2b3537);
    const oa = Math.max(0, a), ob = b === gb ? L : b;
    cuad(F.p(oa, base(oa), 0), F.p(ob, base(ob), 0), F.p(b, base(b), gd), F.p(a, base(a), gd), 'liso', 0x34322f);
  }
  barra(F, ga, gb, 0, 0.18, gd, gd + 0.08, 'concreto', 0x4a4a48);
  barra(F, ga, gb, 2.5, 2.56, gd, gd + 0.05, 'metal', 0x22262a);
  for (let i = 0; i <= 7; i++) {
    const u = ga + 0.03 + (gb - ga - 0.06) * i / 7;
    barra(F, u - 0.025, u + 0.025, 0, base(u), gd, gd + 0.05, 'metal', 0x22262a);
  }
  // Glass entrance door
  barra(F, 2.15, 2.23, 0, 2.5, gd, gd + 0.1, 'metal', NEGRO);
  barra(F, 4.13, 4.21, 0, 2.5, gd, gd + 0.1, 'metal', NEGRO);
  barra(F, 3.0, 3.04, 0.9, 1.7, gd, gd + 0.12, 'metal', 0xb8bcbc);
  barra(F, 3.32, 3.36, 0.9, 1.7, gd, gd + 0.12, 'metal', 0xb8bcbc);
  // Pale column under the overhang
  const co = F.p(1.1, 0, -0.65);
  caja(co[0] - 0.16, co[0] + 0.16, 0, 3.66, co[2] - 0.16, co[2] + 0.16, 'concreto', 0xa9aaa2);

  // Left side
  const I = pared(P5, P0);
  tablas(I, cte(3.7), u => 11.2 + 0.4 * u / I.L, 26, 3);
  rect(I, 0, I.L - 1.02, 0, 3.7, 0, 'concreto', 0x77695c);
  rect(I, 0, I.L, 7.16, 7.2, 0.012, 'liso', JUNTA);
  rect(I, 0, I.L, 4.78, 4.81, 0.012, 'liso', JUNTA);
  // Rear of the wide part and the narrow rear wing
  const R1 = pared(P4, P5), R2 = pared(P3, P4), R3 = pared(P2, P3);
  tablas(R1, cte(0), cte(11.2), 10, 2);
  tablas(R2, cte(0), cte(11.2), 36, 4);
  tablas(R3, cte(0), cte(11.2), 6, 5);
  for (const w of [R1, R2, R3]) {
    rect(w, 0, w.L, 7.16, 7.2, 0.012, 'liso', JUNTA);
    rect(w, 0, w.L, 3.68, 3.72, 0.012, 'liso', JUNTA);
  }
  vent(R1, 1.2, 3.7, 7.8, 10.2, 3, 1, VID);
  vent(R1, 1.2, 3.7, 4.3, 6.7, 3, 1, VID);
  vent(R3, 0.3, 1.5, 7.8, 10.2, 2, 1, VID);
  vent(R3, 0.3, 1.5, 4.3, 6.7, 2, 1, VID);
  rect(R3, 0.35, 1.35, 0, 2.3, 0.03, 'metal', 0x303234);
  // Right side, party wall
  const D = pared(P1, P2);
  tablas(D, cte(3.3), u => 11.3 - 0.1 * u / D.L, 48, 0);
  rect(D, 1.03, D.L, 0, 3.3, 0, 'concreto', 0x77695c);
  rect(D, 0, D.L, 7.16, 7.2, 0.012, 'liso', JUNTA);

  // Terrace
  const cR = 0x8f8a80;
  cuad([P0[0], yR, P0[1]], [P1[0], yR, P1[1]], [8.18, yR, 13.4], [P4[0], yR, P4[1]], 'concreto', cR);
  cuad([P0[0], yR, P0[1]], [P4[0], yR, P4[1]], [P5[0], yR, P5[1]], [0.12, yR, 8.7], 'concreto', cR);
  cuad([P4[0], yR, P4[1]], [8.18, yR, 13.4], [P2[0], yR, P2[1]], [P3[0], yR, P3[1]], 'concreto', cR);
  caja(0.6, 2.6, yR, 11.2, 8.5, 12.5, 'concreto', 0x8d8071);
  techo(0.7, 2.5, 8.6, 12.4, 11.22, 'liso', 0x55683f);

  // Coping and glass balustrade following the folded roofline
  const borde = (w, a, b, ya, yb) => {
    cuad(w.p(a, ya, 0.03), w.p(b, yb, 0.03), w.p(b, yb, -0.22), w.p(a, ya, -0.22), 'metal', REMATE);
    plano(w, a, b, ya - 0.07, yb - 0.07, ya, yb, 0.03, 'metal', REMATE);
    plano(w, a, b, ya - 0.1, yb - 0.1, ya + 1, yb + 1, -0.1, 'vidrio', BAR);
    plano(w, a, b, ya + 0.96, yb + 0.96, ya + 1.01, yb + 1.01, -0.08, 'metal', 0x4d5356);
    const n = Math.max(1, Math.round((b - a) / 1.15));
    for (let i = 1; i < n; i++) {
      const t = i / n, u = a + (b - a) * t, y = ya + (yb - ya) * t;
      rect(w, u - 0.012, u + 0.012, y - 0.05, y + 0.97, -0.085, 'metal', 0x7f8c90);
    }
  };
  borde(F, 0.03, 2.3, tope(0.03), tope(2.3));
  borde(F, 2.3, L - 0.04, tope(2.3), tope(L - 0.04));
  borde(I, 0.1, I.L - 0.1, 11.2, 11.6);
  borde(R1, 0.1, R1.L - 0.1, 11.2, 11.2);

  // ---------- UPPER VOLUME, SET BACK ----------
  const T0 = [4.1, 3.7], T1 = [8.18, 2.65], T2 = [8.18, 36.0], T3 = [6.5, 36.4];
  const N0 = [4.9, 5.0], N1 = [8.18, 4.16];
  const yB = 12.2, yT = 24, yA = 23.7;
  // Recessed neck beneath the overhang
  const NF = pared(N0, N1), NI = pared(T3, N0);
  rect(NF, 0, NF.L, yR, yB, 0, 'vidrio', 0x2a3338);
  rect(NI, 0, NI.L, yR, yB, 0, 'vidrio', 0x2a3338);
  for (let i = 0; i <= 3; i++) {
    const u = 0.03 + (NF.L - 0.06) * i / 3;
    barra(NF, u - 0.025, u + 0.025, yR, yB, 0, 0.04, 'metal', NEGRO);
  }
  for (let i = 1; i <= 20; i++) {
    const u = NI.L * i / 20 - 0.04;
    rect(NI, u - 0.025, u + 0.025, yR, yB, 0.03, 'metal', NEGRO);
  }
  const en = (P, y) => [P[0], y, P[1]];
  cuad(en(T0, yB), en(T1, yB), en(N1, yB), en(N0, yB), 'liso', 0x4a3a30);
  cuad(en(T0, yB), en(N0, yB), en(T3, yB), [(T0[0] + T3[0]) / 2, yB, (T0[1] + T3[1]) / 2], 'liso', 0x4a3a30);

  const TF = pared(T0, T1), TI = pared(T3, T0), TB = pared(T2, T3), TD = pared(T1, T2);
  tablas(TF, cte(yB), cte(yT), 18, 2);
  tablas(TI, cte(yB), cte(yT), 80, 5);
  tablas(TB, cte(yB), cte(yT), 6, 1);
  tablas(TD, cte(yB), cte(yT), 48, 3);
  rect(TB, 0, TB.L, yR, yB, 0, 'concreto', TAB[1]);
  rect(TD, 1.5, TD.L, yR, yB, 0, 'concreto', TAB[1]);
  for (const w of [TF, TI, TB, TD]) {
    rect(w, 0, w.L, 16.88, 16.92, 0.012, 'liso', JUNTA);
    rect(w, 0, w.L, 20.18, 20.22, 0.012, 'liso', JUNTA);
    rect(w, 0, w.L, yT - 0.09, yT, 0.03, 'metal', REMATE);
    cuad(w.p(0, yT, 0.03), w.p(w.L, yT, 0.03), w.p(w.L, yT, -0.2), w.p(0, yT, -0.2), 'metal', REMATE);
  }

  // Staggered front windows with louvres
  const fl = TF.L;
  persiana(TF, 1.2, 1.5, 20.9, 23.7);
  vent(TF, 1.5, fl - 0.1, 20.9, 23.7, 3, 1, VIDT);
  vent(TF, 0, 2.7, 17.3, 19.9, 3, 1, VIDT);
  persiana(TF, 2.7, 3.15, 17.3, 19.9);
  persiana(TF, 1.75, 2.05, 13.0, 16.5);
  vent(TF, 2.05, fl - 0.1, 13.0, 16.5, 3, 1, VIDT);

  // Left side: s is the distance from the front corner
  const lat = (s0, s1, y0, y1, nx) => vent(TI, TI.L - s1, TI.L - s0, y0, y1, nx, 1, 0x36424e);
  lat(2.2, 6.4, 20.6, 23.5, 4);
  lat(0, 3.9, 17.3, 19.9, 4);
  lat(6.0, 10.4, 13.0, 16.6, 4);
  lat(10.2, 14.2, 17.3, 19.9, 4);
  lat(13.0, 17.4, 20.6, 23.5, 4);
  lat(15.8, 20.0, 13.0, 16.6, 4);
  lat(20.6, 24.6, 17.3, 19.9, 4);
  lat(24.4, 28.6, 20.6, 23.5, 4);
  lat(26.2, 30.2, 13.0, 16.6, 4);
  // Rear
  vent(TB, 0.25, 1.45, 13.2, 16.2, 2, 1, VIDT);
  vent(TB, 0.25, 1.45, 17.3, 19.9, 2, 1, VIDT);
  vent(TB, 0.25, 1.45, 20.8, 23.4, 2, 1, VIDT);

  // Main roof
  cuad(en(T0, yA), en(T1, yA), en(T2, yA), en(T3, yA), 'concreto', 0x85827b);

  // ---------- DARK ROOFTOP VOLUME ----------
  const C0 = [5.5, 8.4], C1 = [8.12, 7.75], C2 = [8.12, 27], C3 = [6.5, 27.4];
  const yC = 26.6;
  const techoC = [[C0, C1], [C1, C2], [C2, C3], [C3, C0]];
  for (let k = 0; k < 4; k++) {
    const w = pared(techoC[k][0], techoC[k][1]);
    const n = Math.max(4, Math.round(w.L / 0.55));
    for (let i = 0; i < n; i++) {
      const c = [OSC, 0x524f49, 0x45423e, 0x57534c][(i * 3 + i * i + k) % 4];
      rect(w, w.L * i / n, w.L * (i + 1) / n, yA, yC, 0, 'concreto', c);
    }
    rect(w, 0, w.L, yC - 0.1, yC, 0.03, 'metal', 0x2c2b29);
  }
  cuad(en(C0, yC - 0.02), en(C1, yC - 0.02), en(C2, yC - 0.02), en(C3, yC - 0.02), 'concreto', 0x6d6a64);
  // Rooftop equipment behind the dark volume
  caja(6.9, 7.9, yA, 24.8, 29.5, 31.3, 'metal', 0x9a9c9b);
  caja(6.9, 7.9, yA, 24.6, 32.2, 33.6, 'metal', 0x8b8e8e);
}
