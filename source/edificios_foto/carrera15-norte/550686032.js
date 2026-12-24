export const medidas = { ancho: 51.4, fondo: 40.7, alto: 20.8 };
export default function edificio({caja, pano, techo, cuad, ventana, baranda}){
  const BL = 0xe6e7ea, BL2 = 0xd6d7da, JUNTA = 0xc3c5c9, MARCO = 0x2b2623, NEGRO = 0x17181a;
  const ACERO = 0xa9adb1, PISO = 0x9a9187, GRADA = 0xb0a695, TECHO = 0x9b9a96;
  const TONOS = [0x2d3238, 0x3a3d40, 0x565550, 0x24282d, 0x676359, 0x33383e];
  const H = 16.5, YR = 16.0, PB = 4.2, Y1 = 5.6, PASO = 2.75, HV = 1.25, REC = 1.9;

  // ---------- helpers on oblique walls: s along the wall, d outwards ----------
  const seg = (P, Q) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    return { P, L, u: [dx / L, dz / L], n: [dz / L, -dx / L] };
  };
  const pt = (S, s, d, y) => [S.P[0] + S.u[0] * s + S.n[0] * d, y, S.P[1] + S.u[1] * s + S.n[1] * d];
  const q = (S, a, b, y0, y1, d, m, c, exterior = true) =>
    cuad(pt(S, a, d, y0), pt(S, b, d, y0), pt(S, b, d, y1), pt(S, a, d, y1), m, c,
         exterior ? {normal: [S.n[0], 0, S.n[1]]} : undefined);
  const hor = (S, a, b, d0, d1, y, m, c) => cuad(pt(S, a, d0, y), pt(S, b, d0, y), pt(S, b, d1, y), pt(S, a, d1, y), m, c);
  const tra = (S, s, d0, d1, y0, y1, m, c) => cuad(pt(S, s, d0, y0), pt(S, s, d1, y0), pt(S, s, d1, y1), pt(S, s, d0, y1), m, c);
  const bloque = (S, a, b, d0, d1, y0, y1, m, c) => {
    q(S, a, b, y0, y1, d1, m, c);
    q(S, a, b, y0, y1, d0, m, c, false);
    tra(S, a, d0, d1, y0, y1, m, c);
    tra(S, b, d0, d1, y0, y1, m, c);
    hor(S, a, b, d0, d1, y1, m, c);
    hor(S, a, b, d0, d1, y0, m, c);
  };
  // glazed strip with panes of relative widths w
  const vidriera = (S, a, b, y0, y1, w, d, k, relieve) => {
    let tot = 0;
    for (const v of w) tot += v;
    let s = a;
    const g = 0.035, f = d + 0.05;
    for (let i = 0; i <= w.length; i++) {
      const m0 = i === 0 ? a : s - g, m1 = i === w.length ? b : s + g;
      const r0 = i === 0 ? a : m0, r1 = i === w.length ? b : m1;
      const x0 = i === w.length ? b - 2 * g : r0, x1 = i === 0 ? a + 2 * g : r1;
      q(S, x0, x1, y0, y1, f, 'metal', MARCO);
      if (relieve) {
        if (i > 0) tra(S, x0, d, f, y0, y1, 'metal', MARCO);
        if (i < w.length) tra(S, x1, d, f, y0, y1, 'metal', MARCO);
      }
      if (i < w.length) {
        const e = i === w.length - 1 ? b : s + (b - a) * w[i] / tot;
        q(S, s, e, y0, y1, d, 'vidrio', TONOS[(i * 7 + k * 5 + (i * k) % 3) % 6]);
        s = e;
      }
    }
    q(S, a, b, y0, y0 + 0.07, f + 0.005, 'metal', MARCO);
    q(S, a, b, y1 - 0.07, y1, f + 0.005, 'metal', MARCO);
  };
  // horizontal wall band containing recessed openings
  const banda = (S, y0, y1, vanos, d, k, relieve) => {
    let s = 0;
    vanos.forEach((v, i) => {
      q(S, s, v[0], y0, y1, 0, 'liso', BL);
      vidriera(S, v[0], v[1], y0, y1, v[2], d, k + i * 3, relieve);
      hor(S, v[0], v[1], d, 0, y0, 'liso', BL2);
      hor(S, v[0], v[1], d, 0, y1, 'liso', BL2);
      tra(S, v[0], d, 0, y0, y1, 'liso', BL2);
      tra(S, v[1], d, 0, y0, y1, 'liso', BL2);
      s = v[1];
    });
    q(S, s, S.L, y0, y1, 0, 'liso', BL);
  };
  const plantas = (S, vanos, d, k, relieve) => {
    for (let j = 0; j < 4; j++) {
      const y0 = Y1 + PASO * j, y1 = y0 + HV;
      banda(S, y0, y1, vanos, d, k + j, relieve);
      q(S, 0, S.L, y1, j === 3 ? H : y0 + PASO, 0, 'liso', BL);
    }
  };
  const lateral = (S, vanos, k, bajos) => {
    if (!vanos.length) { q(S, 0, S.L, 0, H, 0, 'liso', BL); return; }
    if (bajos) {
      q(S, 0, S.L, 0, 2, 0, 'liso', BL);
      banda(S, 2, 3.9, vanos, -0.12, k + 2, false);
      q(S, 0, S.L, 3.9, Y1, 0, 'liso', BL);
    } else q(S, 0, S.L, 0, Y1, 0, 'liso', BL);
    plantas(S, vanos, -0.12, k, false);
  };

  // ---------- outline ----------
  const A = [3.5, 9.2], B = [27.2, 5.6], C = [49.1, 0], D = [51.4, 13.4], E = [50.8, 35.3];
  const F = [50, 35.4], G = [0, 35.4], I = [0.1, 25.9], J = [9.1, 25.7], K = [9, 20.6], M = [3.5, 20.45];
  const AB = seg(A, B), BC = seg(B, C), CD = seg(C, D), DE = seg(D, E), EF = seg(E, F), FG = seg(F, G);
  const GI = seg(G, I), IJ = seg(I, J), JK = seg(J, K), KM = seg(K, M), MA = seg(M, A);

  // ---------- inner solid masses, always behind the oblique facade ----------
  caja(4.3, 27.1, 0, 15.9, 11.6, 20.2, 'liso', BL2);
  caja(27, 50, 0, 15.9, 8, 20.5, 'liso', BL2);
  caja(9.5, 50.3, 0, 15.9, 20, 35.1, 'liso', BL2);
  caja(0.4, 9.7, 0, 15.9, 26.2, 35.1, 'liso', BL2);

  // ---------- main facade: four storeys of continuous window bands ----------
  plantas(AB, [
    [0.5, 11.45, [0.9, 0.9, 1, 1, 1, 1.35, 0.35]],
    [11.75, AB.L - 0.14, [0.35, 1, 1.1, 1.1, 0.95, 0.9, 0.85, 0.95]]
  ], -0.17, 0, true);
  plantas(BC, [
    [0.14, 12.45, [1.15, 0.9, 1, 1, 1.05, 1, 0.9]],
    [12.75, BC.L - 0.25, [1.2, 1, 0.8, 1.3, 0.85]]
  ], -0.17, 2, true);
  for (const S of [AB, BC]) q(S, 0, S.L, PB, Y1, 0, 'liso', BL);
  // panel joints on the white spandrels
  for (const S of [AB, BC]) {
    for (let i = 1; i < 8; i++) {
      const s = S.L * i / 8;
      for (let j = 0; j < 5; j++) {
        const y0 = j === 0 ? PB : Y1 + PASO * (j - 1) + HV;
        const y1 = j === 4 ? H : Y1 + PASO * j;
        q(S, s - 0.012, s + 0.012, y0, y1, 0.008, 'liso', JUNTA);
      }
    }
  }
  // full-height joint between the last two bays
  q(BC, 12.57, 12.62, PB, H, 0.012, 'liso', 0xb4b6ba);

  // ---------- raised, recessed ground floor ----------
  const bajo = (S, e0, e1, fin, cols, rejas) => {
    const dS = -0.6, piso = 1.5, muro = 1.75;
    // terrace floor, soffit and shop wall
    hor(S, 0, e0, -REC, 0, piso, 'liso', PISO);
    hor(S, e1, fin, -REC, 0, piso, 'liso', PISO);
    hor(S, e0, e1, -REC, dS, piso, 'liso', PISO);
    hor(S, 0, fin, -REC, 0, PB, 'liso', BL2);
    q(S, 0, fin, 0, PB, -REC, 'liso', BL);
    // plinth with low parapet, dark base and railing
    const largo = Math.min(fin, S.L);
    for (const [a, b] of [[0, e0], [e1, S.L]]) {
      const b2 = Math.min(b, largo);
      q(S, a, b, 0, muro, 0, 'liso', BL);
      hor(S, a, b2, -0.2, 0, muro, 'liso', BL);
      q(S, a, b2, piso, muro, -0.2, 'liso', BL, false);
      q(S, a, b, 0, 0.1, 0.012, 'liso', NEGRO);
      for (const y of [1.95, 2.15]) q(S, a, b2, y, y + 0.03, -0.1, 'metal', ACERO, false);
      q(S, a, b2, 2.37, 2.43, -0.08, 'metal', ACERO, false);
      hor(S, a, b2, -0.13, -0.08, 2.43, 'metal', ACERO);
      const n = Math.max(1, Math.round((b2 - a) / 1.7));
      for (let i = 0; i <= n; i++) {
        const s = a + 0.05 + (b2 - a - 0.1) * i / n;
        q(S, s - 0.025, s + 0.025, muro, 2.4, -0.09, 'metal', ACERO, false);
      }
    }
    // black basement grilles
    for (const [a, b] of rejas) {
      q(S, a, b, 0.4, 0.85, 0.012, 'metal', NEGRO);
      const n = Math.round((b - a) / 0.6);
      for (let i = 1; i < n; i++) {
        const s = a + (b - a) * i / n;
        q(S, s - 0.015, s + 0.015, 0.4, 0.85, 0.02, 'metal', 0x3a3c3f);
      }
    }
    // white columns
    for (const c of cols) bloque(S, c - 0.2, c + 0.2, -0.45, -0.01, piso, PB, 'liso', BL);
    // steps
    const n = 9, h = piso / n;
    for (let i = 0; i < n; i++) {
      const d = 2.2 - 0.35 * i;
      q(S, e0 + 0.2, e1 - 0.2, i * h, (i + 1) * h, d, 'concreto', GRADA);
      hor(S, e0 + 0.2, e1 - 0.2, i === n - 1 ? dS - 0.05 : d - 0.35, d, (i + 1) * h, 'concreto', i % 2 ? GRADA : 0xa89e8d);
    }
    // sloping white cheek walls with handrails
    for (const a of [e0, e1 - 0.2]) {
      const b = a + 0.2, m = a + 0.1;
      for (const s of [a, b]) {
        cuad(pt(S, s, 0, 0), pt(S, s, 2.22, 0), pt(S, s, 2.22, 0.5), pt(S, s, 0, muro), 'liso', BL);
        tra(S, s, dS, 0, 0, muro, 'liso', BL);
        tra(S, s + (s === a ? -0.01 : 0.01), 0, 2.22, 0, 0.1, 'liso', NEGRO);
      }
      cuad(pt(S, a, 0, muro), pt(S, b, 0, muro), pt(S, b, 2.22, 0.5), pt(S, a, 2.22, 0.5), 'liso', BL);
      hor(S, a, b, dS, 0, muro, 'liso', BL);
      q(S, a, b, 0, 0.5, 2.22, 'liso', BL);
      const yb = d => muro - (muro - 0.5) * d / 2.22;
      for (const dy of [0.35, 0.7]) {
        cuad(pt(S, m, 0, yb(0) + dy), pt(S, m, 2.15, yb(2.15) + dy), pt(S, m, 2.15, yb(2.15) + dy + 0.05), pt(S, m, 0, yb(0) + dy + 0.05), 'metal', ACERO);
      }
      for (const d of [0.05, 1.1, 2.1]) {
        tra(S, m, d - 0.025, d + 0.025, yb(d) - 0.03, yb(d) + 0.74, 'metal', ACERO);
        q(S, m - 0.025, m + 0.025, yb(d) - 0.03, yb(d) + 0.74, d, 'metal', ACERO, false);
      }
    }
    // thick white entrance canopy
    bloque(S, e0 - 0.2, e1 + 0.4, 0, 2.1, PB, 5.15, 'liso', BL);
    q(S, e0 - 0.2, e1 + 0.4, 5.1, 5.16, 2.11, 'liso', JUNTA);
  };
  bajo(AB, 8.2, 11.8, AB.L + 0.25, [0.25, 5.5, 12.1, 18.1, AB.L - 0.1],
    [[0.6, 4.9], [5.5, 7.7], [13, 17.8], [18.6, 23.4]]);
  bajo(BC, 6.4, 10.2, BC.L - 0.2, [5.9, 11, 17, BC.L - 0.3],
    [[0.6, 5.8], [11.4, 16.6], [17.3, 21.9]]);
  tra(AB, 0, -REC, 0, 0, PB, 'liso', BL);

  // shopfronts on the recessed wall
  const dV = -REC + 0.05;
  const tienda = (S, a, b, y1, w, k) => vidriera(S, a, b, 1.6, y1, w, dV, k, true);
  tienda(AB, 0.5, 5.2, 3.75, [1, 1.2, 0.8, 1.2], 1);
  tienda(AB, 5.8, 8.0, 3.6, [1, 1], 3);
  tienda(AB, 8.4, 11.7, 3.75, [1.2, 0.9, 1.2], 0);
  tienda(AB, 12.3, 14.0, 3.75, [1, 1], 3);
  tienda(AB, 14.3, 17.9, 3.55, [1, 1, 1], 5);
  tienda(AB, 18.4, 23.6, 3.75, [1, 0.7, 1, 1], 2);
  tienda(BC, 0.4, 5.7, 3.55, [1, 1, 0.7, 1], 1);
  tienda(BC, 6.5, 10.1, 3.75, [1, 0.8, 0.8, 1], 3);
  tienda(BC, 11.2, 16.8, 3.55, [1, 1, 0.7, 1], 0);
  tienda(BC, 17.2, 22.0, 3.55, [1, 1, 1, 1], 4);

  // Los avisos del catálogo descansan en estos soportes paralelos a las vitrinas.
  // En la fachada oblicua, una caja alineada a los ejes atravesaría el vidrio.
  const cartel = (S, a, b, y0, y1, color) =>
    bloque(S, a, b, -REC, -1.71, y0, y1, 'liso', color);
  cartel(AB, 14.2, 18, 3.5, 4.15, 0x24498f);
  cartel(AB, 1.6, 2.6, 2.75, 3.6, 0xf0f0ee);
  cartel(AB, 6, 7.8, 3.6, 4.05, 0xd8d6cf);
  cartel(BC, 0.4, 5.7, 3.55, 4.15, 0x2a2a2b);
  cartel(BC, 12.85, 15.65, 3.55, 4.07, 0xe6ded4);
  cartel(BC, 19.8, 21.8, 3.55, 4, 0x2c2c2e);
  // posters in the entrance lobby
  q(AB, 8.7, 9.4, 2.5, 3.1, dV + 0.02, 'liso', 0xd9d9d4);
  q(AB, 10.6, 11.4, 2.5, 3.1, dV + 0.02, 'liso', 0xd9d9d4);

  // ---------- side, back and patio walls ----------
  const v2 = [1, 1], v3 = [1, 1.2, 1];
  lateral(CD, [[2.6, 5.0, v2], [8.2, 11.2, v3]], 1, true);
  lateral(DE, [[2, 4.4, v2], [7.2, 10.2, v3], [13, 16, v3], [18.4, 20.6, v2]], 3, true);
  lateral(EF, [], 0, false);
  const atras = [];
  for (let i = 0; i < 8; i++) atras.push([1.5 + i * 6.1, 4.9 + i * 6.1, v3]);
  lateral(FG, atras, 2, false);
  lateral(GI, [], 0, false);
  lateral(IJ, [[2.5, 6.5, v3]], 1, false);
  lateral(JK, [[1.4, 3.7, v2]], 4, false);
  lateral(KM, [[1.4, 4.0, v2]], 2, false);
  lateral(MA, [], 0, false);
  for (const S of [CD, DE]) {
    q(S, 0.8, S.L - 0.8, 0.4, 0.85, -0.001 + 0.008, 'metal', NEGRO);
  }

  // ---------- low one-storey wing on the left ----------
  const W0 = [0, 20.3], W1 = [0, 10.7], W2 = [3.5, 10];
  const WL = seg(W0, W1), WF = seg(W1, W2), HW = 5.2;
  q(WL, 0, WL.L, 0, HW, 0, 'liso', BL);
  q(WF, 0, WF.L, 0, 1.8, 0, 'liso', BL);
  q(WF, 0, WF.L, 3.8, HW, 0, 'liso', BL);
  banda(WF, 1.8, 3.8, [[0.25, 3.35, [1, 1, 1.1]]], -0.12, 1, true);
  q(WF, 0.3, 3.2, 0.4, 0.85, 0.012, 'metal', NEGRO);
  q(WF, 0, WF.L, 0, 0.1, 0.012, 'liso', NEGRO);
  // Tres paneles de la barbería, sin tapar la perfilería de la vitrina.
  for (const [a,b,c] of [[0.36,1.19,0x2f3b2c],[1.31,2.16,0xe6e4dd],[2.32,3.23,0x2f3b2c]])
    q(WF, a, b, 2.31, 3.26, -0.06, 'liso', c);
  cuad([0, 0, 20.3], [3.5, 0, 20.4], [3.5, HW, 20.4], [0, HW, 20.3], 'liso', BL);
  cuad([0, HW - 0.2, 10.7], [3.5, HW - 0.2, 10], [3.5, HW - 0.2, 20.4], [0, HW - 0.2, 20.3], 'concreto', TECHO);
  hor(WF, 0.02, WF.L, -0.18, 0, HW, 'liso', BL);
  hor(WL, 0, WL.L, -0.18, 0, HW, 'liso', BL);

  // ---------- low rear annex ----------
  caja(42.1, 50, 0, 5.2, 35.3, 40.4, 'liso', BL);
  techo(42.2, 49.9, 35.5, 40.3, 5.22, 'concreto', TECHO);
  ventana('fondo', 43.2, 45.6, 2, 3.6, 40.4, { vidrio: 0x33383e, marco: MARCO, nx: 2 });
  ventana('fondo', 46.6, 49, 2, 3.6, 40.4, { vidrio: 0x33383e, marco: MARCO, nx: 2 });

  // ---------- roof following the outline, with parapet ----------
  const T = (a, b, c, d) => cuad([a[0], YR, a[1]], [b[0], YR, b[1]], [c[0], YR, c[1]], [d[0], YR, d[1]], 'concreto', TECHO);
  const N = [27.2, 20.55];
  T(A, B, N, M);
  T(B, C, D, N);
  T(N, D, E, [27.2, 35.4]);
  T([9.05, 20.6], N, [27.2, 35.4], [9.05, 35.4]);
  T(I, [9.05, 25.7], [9.05, 35.4], G);
  for (const S of [AB, BC, CD, DE, EF, FG, GI, IJ, JK, KM, MA]) {
    hor(S, 0.05, S.L - 0.05, -0.2, 0, H, 'liso', BL);
    q(S, 0.05, S.L - 0.05, YR, H, -0.2, 'liso', BL2, false);
  }

  // ---------- rooftop volumes ----------
  // dark glazed penthouse on the left
  caja(10.4, 14.7, YR, 18.4, 10.8, 15.5, 'liso', 0x55585c);
  caja(10.2, 14.8, 18.4, 18.6, 10.5, 15.7, 'metal', 0x33363a);
  ventana('frente', 10.6, 14.5, 16.4, 18.3, 10.8, { vidrio: 0x2a3036, marco: MARCO, nx: 4 });
  ventana('izq', 11.1, 15.2, 16.4, 18.3, 10.4, { vidrio: 0x2a3036, marco: MARCO, nx: 3 });
  // tall white chimney block with vent holes
  caja(14.7, 16.5, YR, 19.8, 9.3, 12.8, 'liso', BL);
  for (let i = 0; i < 4; i++) pano('der', 9.9 + i * 0.65, 10.25 + i * 0.65, 19.1, 19.4, 16.52, 'liso', 0x3a3c3f);
  caja(16.5, 18.0, YR, 18.5, 11, 13.2, 'liso', BL2);
  // lift / tank room with antenna
  caja(19, 21.8, YR, 19.3, 10.8, 14.2, 'liso', BL);
  caja(18.9, 21.9, 19.3, 19.45, 10.7, 14.3, 'liso', BL2);
  caja(21.3, 21.36, 19.4, 20.8, 12, 12.06, 'metal', 0x6d7073);
  // low roof level behind the parapet, small right chimney, rear stair core
  caja(21.8, 26.4, YR, 17.1, 11, 17, 'liso', BL2);
  caja(38, 39.1, YR, 18.2, 5.4, 6.6, 'liso', BL);
  caja(37.9, 39.2, 18.2, 18.3, 5.3, 6.7, 'liso', BL2);
  caja(34, 39, YR, 18.4, 20, 25, 'liso', BL2);
  // terrace balustrade on the left end
  baranda('frente', 4.2, 10.4, YR, 10.2, { alto: 1.15, color: ACERO, vidrio: 0x9fb0b8 });
}
