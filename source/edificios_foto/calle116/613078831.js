export const medidas = { ancho: 33.0, fondo: 33.6, alto: 18.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xc07253, JUNTA = 0x9c5a42, LAD = 0x94604a, MARCO = 0x8b8c88, OSC = 0x465057,
        CORT = 0xb4b3ab, VERDE = 0x2f5a3a, TEJA = 0x8a4a3c, GRIS = 0x77746f, NEGRO = 0x1d1e20, BLANCO = 0xe9e8e2;
  const YS = 3.5, YT = 15.4, PISO = 2.7, YV = 4.6, HV = 1.6;

  // ---------- footprint ----------
  const V = [[8.5,0],[30.2,17.45],[31.4,20.3],[30.1,33.6],[1.1,33.6],[0,20.9],[1.1,21.1],[1.8,8.7],[3.2,7.2],[2.4,6.1]];
  const N = V.length;
  const inset = (d) => {
    const ln = V.map((a, i) => {
      const b = V[(i + 1) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l;
      return { x: a[0] - uz * d[i], z: a[1] + ux * d[i], ux, uz };
    });
    return ln.map((b, i) => {
      const a = ln[(i + N - 1) % N];
      const den = a.ux * b.uz - a.uz * b.ux;
      const t = ((b.x - a.x) * b.uz - (b.z - a.z) * b.ux) / den;
      return [a.x + a.ux * t, a.z + a.uz * t];
    });
  };
  const cara = (P, i) => {
    const a = P[i], b = P[(i + 1) % N], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L;
    return { L, p: (s, y, o) => [a[0] + ux * s + uz * o, y, a[1] + uz * s - ux * o] };
  };
  const q = (F, s0, s1, y0, y1, o, m, c) =>
    cuad(F.p(s0, y0, o), F.p(s1, y0, o), F.p(s1, y1, o), F.p(s0, y1, o), m, c);
  const bloque = (F, s0, s1, y0, y1, o0, o1, m, c) => {
    q(F, s0, s1, y0, y1, o1, m, c);
    cuad(F.p(s0, y0, o0), F.p(s0, y0, o1), F.p(s0, y1, o1), F.p(s0, y1, o0), m, c);
    cuad(F.p(s1, y0, o0), F.p(s1, y0, o1), F.p(s1, y1, o1), F.p(s1, y1, o0), m, c);
    cuad(F.p(s0, y1, o0), F.p(s1, y1, o0), F.p(s1, y1, o1), F.p(s0, y1, o1), m, c);
    cuad(F.p(s0, y0, o0), F.p(s1, y0, o0), F.p(s1, y0, o1), F.p(s0, y0, o1), m, c);
  };
  const muros = (P, y0, y1, m, c) => {
    for (let i = 0; i < N; i++) { const F = cara(P, i); q(F, 0, F.L, y0, y1, 0, m, c); }
  };
  const losa = (P, y, m, c) => {
    const w = (k) => [P[k % N][0], y, P[k % N][1]];
    for (let i = 0; i < N; i += 2) cuad([18, y, 25], w(i), w(i + 1), w(i + 2), m, c);
  };

  // window on any oblique wall; k varies the curtains
  const vent = (F, s0, s1, y0, y1, o, nx, k, simple) => {
    const g = 0.06, w = s1 - s0;
    q(F, s0, s1, y0, y1, o + 0.05, 'vidrio', k % 3 === 0 ? CORT : OSC);
    if (k % 3 === 1) q(F, s0 + g, s0 + w * 0.36, y0 + g, y1 - g, o + 0.07, 'vidrio', CORT);
    if (k % 3 === 2 && !simple) q(F, s1 - w * 0.3, s1 - g, y0 + g, y1 - g, o + 0.07, 'vidrio', CORT);
    const f = o + 0.1;
    q(F, s0, s1, y0, y0 + g, f, 'metal', MARCO);
    q(F, s0, s1, y1 - g, y1, f, 'metal', MARCO);
    q(F, s0, s0 + g, y0, y1, f, 'metal', MARCO);
    q(F, s1 - g, s1, y0, y1, f, 'metal', MARCO);
    for (let i = 1; i < nx; i++) {
      const s = s0 + w * i / nx;
      q(F, s - 0.025, s + 0.025, y0, y1, f, 'metal', MARCO);
    }
    if (!simple) {
      q(F, s0, s1, y0 + 0.4, y0 + 0.44, f, 'metal', MARCO);
      cuad(F.p(s0, y0, o), F.p(s1, y0, o), F.p(s1, y0, f), F.p(s0, y0, f), 'metal', MARCO);
      cuad(F.p(s0, y1, o), F.p(s1, y1, o), F.p(s1, y1, f), F.p(s0, y1, f), 'metal', MARCO);
    }
  };

  // stroke lettering for the oblique signs (4 x 6 grid)
  const LET = {
    A: [[0,0,2,6,4,0],[1,2,3,2]], B: [[0,0,0,6,3,6,4,5,3,3,4,1,3,0,0,0],[0,3,3,3]],
    C: [[4,6,0,6,0,0,4,0]], E: [[4,6,0,6,0,0,4,0],[0,3,3,3]], F: [[4,6,0,6,0,0],[0,3,3,3]],
    G: [[4,6,0,6,0,0,4,0,4,3,2,3]], H: [[0,0,0,6],[4,0,4,6],[0,3,4,3]], I: [[2,0,2,6]],
    J: [[4,6,4,0,0,0,0,2]], L: [[0,6,0,0,4,0]], M: [[0,0,0,6,2,3,4,6,4,0]], N: [[0,0,0,6,4,0,4,6]],
    O: [[0,0,0,6,4,6,4,0,0,0]], P: [[0,0,0,6,4,6,4,3,0,3]], R: [[0,0,0,6,4,6,4,3,0,3],[2,3,4,0]],
    S: [[4,6,0,6,0,3,4,3,4,0,0,0]], T: [[0,6,4,6],[2,6,2,0]], U: [[0,6,0,0,4,0,4,6]],
    X: [[0,0,4,6],[0,6,4,0]], Y: [[0,6,2,3,4,6],[2,3,2,0]]
  };
  const texto = (F, s0, s1, y0, y1, o, t, c) => {
    const e = (s1 - s0) / (t.length * 5.4 - 1.4), h = (y1 - y0) / 6, g = Math.min(e, h) * 0.45;
    for (let i = 0; i < t.length; i++) {
      const tr = LET[t[i]];
      if (!tr) continue;
      const b = s0 + i * 5.4 * e;
      for (const l of tr) for (let j = 0; j + 3 < l.length; j += 2) {
        let ax = b + l[j] * e, ay = y0 + l[j + 1] * h, bx = b + l[j + 2] * e, by = y0 + l[j + 3] * h;
        const d = Math.hypot(bx - ax, by - ay), dx = (bx - ax) / d * g, dy = (by - ay) / d * g;
        ax -= dx; ay -= dy; bx += dx; by += dy;
        cuad(F.p(ax + dy, ay - dx, o), F.p(bx + dy, by - dx, o), F.p(bx - dy, by + dx, o), F.p(ax - dy, ay + dx, o), 'liso', c);
      }
    }
  };

  // ---------- massing ----------
  const r = 0.35;
  const PU = inset([r, r, r, r, r, r, r, r, r, r]);
  const PG = inset([0.9, 1.6, 2.2, r, r, r, r, r, r, r]);
  caja(4, 28, 0, 15.1, 20, 32.8, 'concreto', GRIS);
  caja(4, 15, 0, 15.1, 9, 20, 'concreto', GRIS);
  muros(PG, 0, YS, 'ladrillo', LAD);
  muros(PU, YS, YT, 'liso', NAR);
  losa(PU, YS, 'concreto', 0xa08a7c);
  losa(PU, 15.2, 'concreto', GRIS);

  const FR = cara(PU, 0), CH = cara(PU, 1), DE = cara(PU, 2);

  // floor joints and coping
  for (const F of [FR, CH, DE]) {
    for (let j = 0; j < 4; j++) q(F, 0, F.L, 3.98 + j * PISO, 4.02 + j * PISO, 0.02, 'liso', JUNTA);
    bloque(F, 0, F.L, YT, YT + 0.08, -0.2, 0.06, 'liso', 0xa9634a);
  }

  // ---------- main facade ----------
  const E = FR.L, SAL = 0.24;
  const bahia = (F, a, b) => {
    bloque(F, a, b, YS, YT, 0, SAL, 'liso', NAR);
    for (let j = 0; j < 4; j++) q(F, a, b, 3.98 + j * PISO, 4.02 + j * PISO, SAL + 0.02, 'liso', JUNTA);
  };
  bahia(FR, 5.15, 10.7);
  bahia(FR, 21.05, 23.82);
  const vf = [[0.15,2.5,0,3],[2.8,4.7,0,2],[5.25,7.82,SAL,3],[8.02,10.6,SAL,3],[11.15,13.1,0,2],[13.3,15.2,0,2],
              [16.5,18.35,0,2],[18.55,20.45,0,2],[21.15,23.72,SAL,3],[24.5,26.32,0,2]];
  vf.forEach((w, i) => {
    for (let j = 0; j < 4; j++) {
      const y = YV + j * PISO;
      vent(FR, w[0], w[1], y, y + HV, w[2], w[3], i * 2 + j * 4 + (i * j) % 2, false);
    }
    const m = (w[0] + w[1]) / 2;
    q(FR, m - 0.015, m + 0.015, YS, YT, w[2] + 0.02, 'liso', JUNTA);
  });
  // brick pilasters running down to the pavement
  [[4.75,5.15,0.12],[10.7,11.1,0.12],[15.25,16.45,0.3],[20.5,21.05,0.2],[23.82,24.42,0.28],[26.4,E,0.15]]
    .forEach(p => bloque(FR, p[0], p[1], 0, YT + 0.02, -0.6, p[2], 'ladrillo', LAD));
  bloque(FR, 0, 0.18, 0, YS, -0.6, 0, 'ladrillo', LAD);

  // ---------- corner chamfer ----------
  for (let j = 0; j < 4; j++) {
    const y = YV + j * PISO;
    vent(CH, 0.3, 1.85, y, y + HV, 0, 2, j + 1, false);
  }
  bloque(CH, 2.05, CH.L, 0, YT + 0.02, -0.55, 0.12, 'ladrillo', LAD);

  // ---------- right facade ----------
  bahia(DE, 0.1, 6.8);
  [[0.25,3.35,SAL,3],[3.6,6.7,SAL,3],[7.35,9.65,0,2],[9.9,12.1,0,2]].forEach((w, i) => {
    for (let j = 0; j < 4; j++) {
      const y = YV + j * PISO;
      vent(DE, w[0], w[1], y, y + HV, w[2], w[3], i + j * 2, false);
    }
  });
  bloque(DE, 6.8, 7.15, YS, YT + 0.02, 0, 0.12, 'ladrillo', LAD);
  bloque(DE, 12.25, DE.L, 0, YT + 0.02, -0.6, 0.12, 'ladrillo', LAD);
  bloque(DE, 0.1, 0.7, 0, YS, -0.6, 0, 'ladrillo', LAD);
  bloque(DE, 6.6, 7.2, 0, YS, -0.6, 0, 'ladrillo', LAD);

  // ---------- shopfronts ----------
  const OG = -0.55;
  const local = (F, a, b, o, fondo, tinta, txt, reja, puerta) => {
    q(F, a, b, 0.35, 2.65, o + 0.04, 'vidrio', 0x2f383c);
    const f = o + 0.1;
    q(F, a, b, 0.3, 0.38, f, 'metal', MARCO);
    q(F, a, b, 2.58, 2.68, f, 'metal', MARCO);
    q(F, a, a + 0.07, 0.3, 2.65, f, 'metal', MARCO);
    q(F, b - 0.07, b, 0.3, 2.65, f, 'metal', MARCO);
    if (puerta) {
      const d = a + (b - a) * 0.55;
      q(F, d, d + 0.95, 0.02, 2.4, o + 0.07, 'vidrio', 0x20272a);
      q(F, d - 0.05, d, 0.02, 2.4, f, 'metal', MARCO);
      q(F, d + 0.95, d + 1, 0.02, 2.4, f, 'metal', MARCO);
      q(F, d - 0.05, d + 1, 2.4, 2.46, f, 'metal', MARCO);
    }
    if (reja) {
      const n = Math.round((b - a) / 0.2);
      for (let i = 1; i < n; i++) {
        const s = a + (b - a) * i / n;
        q(F, s - 0.015, s + 0.015, 0.3, 2.6, o + 0.13, 'metal', 0xc9cac6);
      }
      for (const y of [0.95, 1.5, 2.05]) q(F, a, b, y, y + 0.03, o + 0.14, 'metal', 0xc9cac6);
    }
    bloque(F, a, b, 2.72, 3.42, o, o + 0.25, 'liso', fondo);
    if (txt) {
      const w = Math.min((b - a) * 0.84, txt.length * 0.36), c = (a + b) / 2;
      texto(F, c - w / 2, c + w / 2, 2.9, 3.24, o + 0.28, txt, tinta);
    }
  };
  local(FR, 0.25, 2.3, OG, 0x20304f, BLANCO, '', false, true);
  q(FR, 0.35, 2.2, 2.82, 2.98, OG + 0.27, 'liso', 0xe0b62c);
  q(FR, 0.35, 1.1, 0.5, 2.4, OG + 0.08, 'liso', 0x2f62a8);
  local(FR, 2.45, 4.7, OG, BLANCO, 0xb02a2a, '', false, true);
  q(FR, 2.6, 4.55, 2.98, 3.16, OG + 0.27, 'liso', 0xb83434);
  local(FR, 5.2, 7.9, OG, 0x2f7a3f, BLANCO, '', true, false);
  q(FR, 5.7, 7.4, 3.0, 3.16, OG + 0.27, 'liso', BLANCO);
  local(FR, 8.05, 10.65, OG, NEGRO, BLANCO, 'ELECTROLUX', false, true);
  local(FR, 11.15, 13.2, OG, 0xcfc8b4, NEGRO, '', false, true);
  local(FR, 13.3, 15.2, OG, NEGRO, BLANCO, '', true, false);
  texto(FR, 13.5, 15.0, 3.24, 3.36, OG + 0.28, 'BANG OLUFSEN', BLANCO);
  texto(FR, 13.55, 14.95, 2.82, 3.13, OG + 0.28, 'BOSE', BLANCO);
  local(FR, 16.5, 18.45, OG, 0xd9d5de, 0x6d4a9a, 'YAMAHA', true, false);
  local(FR, 18.6, 20.45, OG, 0xc4282f, BLANCO, 'MAPFRE', false, true);
  local(FR, 21.1, 23.8, OG, 0x24418c, BLANCO, 'RELOJERIA', true, false);
  q(FR, 21.4, 23.4, 1.95, 2.5, OG + 0.17, 'liso', NEGRO);
  texto(FR, 21.7, 23.1, 2.05, 2.4, OG + 0.2, 'PILAS', BLANCO);
  local(FR, 24.45, 26.35, OG, 0x24418c, BLANCO, '', false, false);

  local(CH, -0.3, 1.1, -1.25, 0x2b4a48, BLANCO, 'CAFE', false, false);
  local(DE, 0.2, 3.1, -1.85, 0x2a2624, 0xe4d9b8, 'PILAS', false, true);
  local(DE, 3.4, 6.4, -1.85, 0x3a2b26, BLANCO, '', false, true);
  local(DE, 7.2, 9.6, -1.85, 0x2a2624, BLANCO, '', true, false);
  local(DE, 9.8, 12.0, -1.85, 0x3a2b26, BLANCO, '', false, true);

  // ---------- blank left end wall: orange with brick stripes ----------
  const IZ = cara(PU, 9);
  [[0.7,1.4],[2.9,3.8],[5.5,6.3]].forEach(b =>
    bloque(IZ, b[0], Math.min(b[1], IZ.L), 0, YT, -0.02, 0.08, 'ladrillo', LAD));
  [0.35, 2.15, 4.65, 6.9].forEach(s => q(IZ, s, s + 0.03, YS, YT, 0.02, 'liso', JUNTA));

  // ---------- rear-left sides and back ----------
  const serie = (F, n, m) => {
    const w = (F.L - m * 2) / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) {
      const y = YV + j * PISO;
      vent(F, m + i * w + 0.35, m + (i + 1) * w - 0.35, y, y + HV, 0, 2, i + j * 2, true);
    }
    for (let i = 0; i <= n; i += 2) {
      const s = m + i * w;
      bloque(F, s - 0.22, s + 0.22, 0, YT, -0.02, 0.1, 'ladrillo', LAD);
    }
  };
  serie(cara(PU, 6), 4, 0.5);
  serie(cara(PU, 4), 4, 0.5);
  const FO = cara(PU, 3);
  serie(FO, 10, 0.6);
  for (let i = 0; i < 5; i++) vent(FO, 2 + i * 5.6, 3.8 + i * 5.6, 1.2, 2.6, 0, 2, i, true);

  // ---------- set-back top level with green eaves ----------
  const PR = inset([1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7, 1.7]);
  const PF = inset([1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1]);
  muros(PR, 15.2, 16.15, 'liso', 0xa9634a);
  losa(PF, 16.12, 'liso', 0x4a3a34);
  muros(PF, 16.12, 16.38, 'metal', VERDE);
  losa(PF, 16.38, 'liso', TEJA);
  const AT = cara(PR, 0);
  for (let i = 0; i < 10; i++) {
    const w = (AT.L - 1) / 10, s = 0.5 + i * w;
    q(AT, s + 0.15, s + w - 0.15, 15.5, 16.05, 0.04, 'vidrio', OSC);
  }
  const AD = cara(PR, 2);
  for (let i = 0; i < 4; i++) {
    const w = (AD.L - 1) / 4, s = 0.5 + i * w;
    q(AD, s + 0.15, s + w - 0.15, 15.5, 16.05, 0.04, 'vidrio', OSC);
  }

  // roof-top attic: hipped tile roof and dormer over the right side
  const hx0 = 18.5, hx1 = 28.2, hz0 = 20.5, hz1 = 29.5, hy = 16.8, ht = 18.3;
  caja(hx0 + 0.2, hx1 - 0.2, 16.3, hy, hz0 + 0.2, hz1 - 0.2, 'liso', NAR);
  const A = [hx0, hy, hz0], B = [hx1, hy, hz0], C = [hx1, hy, hz1], D = [hx0, hy, hz1];
  const a = [22, ht, 24], b = [24.7, ht, 24], c = [24.7, ht, 26], d = [22, ht, 26];
  cuad(A, B, b, a, 'liso', TEJA);
  cuad(B, C, c, b, 'liso', TEJA);
  cuad(C, D, d, c, 'liso', TEJA);
  cuad(D, A, a, d, 'liso', TEJA);
  cuad(a, b, c, d, 'liso', TEJA);
  cuad(A, B, C, D, 'liso', 0x5a3a30);
  caja(25, 27.8, 16.7, 17.75, 23.6, 26.4, 'liso', TEJA);
  caja(24.8, 28, 17.75, 17.87, 23.4, 26.6, 'metal', VERDE);
  ventana('der', 23.8, 26.2, 17.0, 17.65, 27.8, { vidrio: OSC, marco: BLANCO, nx: 3 });

  // flue and antennas seen from the street
  const ch = FR.p(15.6, 0, -1.5);
  caja(ch[0] - 0.3, ch[0] + 0.3, 16.3, 16.75, ch[2] - 0.3, ch[2] + 0.3, 'ladrillo', LAD);
  caja(ch[0] - 0.13, ch[0] + 0.13, 16.7, 17.35, ch[2] - 0.13, ch[2] + 0.13, 'metal', NEGRO);
  caja(ch[0] - 0.22, ch[0] + 0.22, 17.33, 17.45, ch[2] - 0.22, ch[2] + 0.22, 'metal', NEGRO);
  for (const s of [12, 22.2]) {
    const t = FR.p(s, 0, -2);
    caja(t[0] - 0.03, t[0] + 0.03, 16.3, 17.9, t[2] - 0.03, t[2] + 0.03, 'metal', 0x6a6c6c);
  }
  // light railing on the corner parapet
  for (const F of [CH, DE]) {
    q(F, 0, F.L, 15.88, 15.92, -0.08, 'metal', MARCO);
    const n = Math.round(F.L / 1.2);
    for (let i = 0; i <= n; i++) {
      const s = 0.03 + (F.L - 0.06) * i / n;
      q(F, s - 0.02, s + 0.02, YT, 15.9, -0.08, 'metal', MARCO);
    }
  }
}
