export const medidas = { ancho: 165.8, fondo: 59.2, alto: 66.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 3.5, Y1 = 6.6, YS = 5.5, YH = Y1 + 16 * F, YL = Y1 + 15 * F, YC = 66.1, ZB = 58.5;
  const BLANCO = 0xc3cad0, ACERO = 0xa3abb3, OSCURO = 0x23282f;
  const AZUL = 0x6584a8, NEGRO = 0x1d2632, FRANJA = 0x2b3d5a, LOSA = 0x8c8c88;

  // ---- helpers for oblique walls ----
  const linea = (P, Q) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], len = Math.sqrt(dx * dx + dz * dz);
    return { P: P, dx: dx / len, dz: dz / len, len: len };
  };
  const pt = (L, s, o) => [L.P[0] + L.dx * s + L.dz * o, L.P[1] + L.dz * s - L.dx * o];
  const v = (p, y) => [p[0], y, p[1]];
  const q = (L, s0, s1, y0, y1, o, m, c) => {
    const a = pt(L, s0, o), b = pt(L, s1, o);
    cuad(v(a, y0), v(b, y0), v(b, y1), v(a, y1), m, c);
  };
  const h = (L, s0, s1, o0, o1, y, m, c) =>
    cuad(v(pt(L, s0, o0), y), v(pt(L, s1, o0), y), v(pt(L, s1, o1), y), v(pt(L, s0, o1), y), m, c);
  const perp = (L, s, o0, o1, y0, y1, m, c) => {
    const a = pt(L, s, o0), b = pt(L, s, o1);
    cuad(v(a, y0), v(b, y0), v(b, y1), v(a, y1), m, c);
  };
  const barra = (L, s0, s1, y0, y1, o0, o1, m, c) => {
    q(L, s0, s1, y0, y1, o1, m, c);
    h(L, s0, s1, o0, o1, y1, m, c);
    h(L, s0, s1, o0, o1, y0, m, c);
    perp(L, s0, o0, o1, y0, y1, m, c);
    perp(L, s1, o0, o1, y0, y1, m, c);
  };
  const poste = (L, s, w, y0, y1, o0, o1, m, c) => {
    q(L, s - w / 2, s + w / 2, y0, y1, o1, m, c);
    perp(L, s - w / 2, o0, o1, y0, y1, m, c);
    perp(L, s + w / 2, o0, o1, y0, y1, m, c);
  };
  const cortina = (P, Q, filas, vid, banda, paso) => {
    const L = linea(P, Q), top = Y1 + filas * F;
    q(L, 0, L.len, YS, top, 0, 'vidrio', vid);
    for (let i = 0; i <= filas; i++) {
      const y = Y1 + i * F;
      q(L, 0, L.len, y - 0.25, i === filas ? y : y + 0.2, 0.05, 'metal', banda);
    }
    const n = Math.max(1, Math.round(L.len / paso));
    for (let k = 0; k <= n; k++) {
      const s = Math.min(L.len - 0.05, Math.max(0.05, k * L.len / n));
      q(L, s - 0.05, s + 0.05, YS, top, 0.04, 'metal', 0x66727f);
    }
  };

  const tonos = [0x777e87, 0x7f858c, 0x717983, 0x868b90, 0x7a8089];

  // ---- one tower of the echelon ----
  const torre = (t) => {
    const L = linea(t.A, t.B), len = L.len, u = len / t.unidades;
    const posts = t.posts.map(k => k * u);
    const n = posts.length, sS = posts[n - 1], sH = posts[t.alta];
    const a = pt(L, 0, -0.9), b = pt(L, sH, -0.9), e = pt(L, sS, -0.9);
    const f = pt(L, sS, -0.25), g = pt(L, len, -0.25), C = t.C;

    // glass body behind the screen
    q(L, 0, sH, Y1, YH, -0.9, 'vidrio', FRANJA);
    if (sS > sH + 0.1) q(L, sH, sS, Y1, YL, -0.9, 'vidrio', FRANJA);
    q(L, 0, sS, YS, Y1, -0.88, 'liso', 0x474a4e);
    perp(L, sS, -0.9, -0.25, YS, YL, 'metal', ACERO);
    perp(L, 0.02, -0.9, 0, Y1, YH, 'vidrio', 0x7f97ad);
    h(L, 0, len, -3.3, -0.25, YS, 'liso', 0x6b6e70);

    // sides
    cortina([t.xl, t.zl], a, 16, NEGRO, BLANCO, 1.6);
    if (t.zl < ZB - 1) pano('izq', t.zl, ZB, YL - 4, YH, t.xl, 'concreto', LOSA);
    cortina(g, C, 15, AZUL, 0x9fb1c3, 1.6);
    if (t.finDer) cortina(C, [C[0], ZB], 15, AZUL, 0x9fb1c3, 2.4);

    // roofs
    cuad(v(a, YH), v(b, YH), [b[0], YH, ZB], [t.xl, YH, ZB], 'concreto', LOSA);
    cuad([b[0], YL, b[1]], [b[0], YL, ZB], [b[0], YH, ZB], [b[0], YH, b[1]], 'liso', 0x8f979e);
    pano('fondo', t.xl, b[0], YL, YH, ZB, 'liso', 0x8f979e);
    if (sS > sH + 0.1) cuad(v(b, YL), v(e, YL), [e[0], YL, ZB], [b[0], YL, ZB], 'concreto', LOSA);
    cuad(v(f, YL), v(g, YL), v(C, YL), [e[0], YL, ZB], 'concreto', LOSA);
    cuad(v(C, YL), [C[0], YL, ZB], [(C[0] + e[0]) / 2, YL, ZB], [e[0], YL, ZB], 'concreto', LOSA);
    const m = t.maq;
    caja(m[0], m[1], YH, YH + 2.6, m[2], m[3], 'liso', 0x9a9fa3);
    q(L, 0, sH, YH, YH + 1, -0.9, 'vidrio', 0xa9bbc8);
    q(L, sH, len, YL, YL + 1, -0.3, 'vidrio', 0xa9c4cc);

    // louvred glass screen: bays x floors, with the dark vertical slots left open
    for (let i = 0; i < 16; i++) {
      const y = Y1 + i * F, fin = i < 15 ? sS : sH;
      for (let k = 0; k < n - 1; k++) {
        const s0 = posts[k], s1 = posts[k + 1], w = s1 - s0;
        if (s0 > fin - 0.1) continue;
        const c1 = tonos[(i * 3 + k * 2) % 5], c2 = tonos[(i * 2 + k * 3 + 1) % 5];
        q(L, s0 + 0.5, s0 + w * 0.48, y + 0.15, y + F - 0.15, 0, 'vidrio', c1);
        q(L, s0 + w * 0.48 + 1.05, s1, y + 0.15, y + F - 0.15, 0, 'vidrio', c2);
      }
      q(L, 0, fin, y - 0.15, y + 0.15, 0.03, 'metal', ACERO);
      h(L, 0, fin, -0.9, 0.03, y + 0.15, 'metal', 0x8b939b);
      q(L, 0, fin, y + 1.1, y + 1.16, 0.02, 'metal', 0x969da4);
      q(L, 0, fin, y + 2.6, y + 2.72, 0.02, 'metal', 0x969da4);
      for (let k = 0; k < n; k++) {
        if (posts[k] > fin + 0.1) continue;
        const l = k === 0 ? 0 : 0.6, r = k === n - 1 ? 0 : 0.35;
        q(L, posts[k] - l, posts[k] + r, y - 0.32, y + 0.2, 0.07, 'metal', BLANCO);
        if (i % 2 === 0 && i > 0) {
          const p0 = pt(L, posts[k], 0), p1 = pt(L, posts[k], 0.6);
          cuad(v(p0, y - 0.1), v(p1, y + 0.14), v(p1, y + 0.22), v(p0, y + 0.14), 'metal', OSCURO);
        }
      }
    }
    // screen posts, running down to the lower tube
    for (let k = 0; k < n; k++) {
      const s = Math.min(sS - 0.1, Math.max(0.1, posts[k]));
      poste(L, s, 0.2, 4.2, YC, -0.1, 0.12, 'metal', BLANCO);
      const p0 = pt(L, s, 0), p1 = pt(L, s, -0.9);
      cuad(v(p0, 4.25), v(p0, 4.5), v(p1, YS + 0.3), v(p1, YS), 'metal', BLANCO);
      const base = posts[k] > sH + 0.1 ? YL : YH, r1 = pt(L, s, -3.2);
      cuad(v(p0, YC - 0.3), v(p0, YC - 0.1), v(r1, base + 0.2), v(r1, base), 'metal', BLANCO);
    }
    // horizontal steel tubes
    const ini = t.escalera ? -4.2 : 0;
    barra(L, ini, sS, 4.1, 4.42, -0.05, 0.28, 'metal', 0xb3bcc5);
    barra(L, ini, sS, Y1 + 5 * F - 0.18, Y1 + 5 * F + 0.18, 0, 0.32, 'metal', BLANCO);
    barra(L, ini, sS, Y1 + 11 * F - 0.18, Y1 + 11 * F + 0.18, 0, 0.32, 'metal', BLANCO);

    // glass crown with white stripes
    q(L, ini, sH, YH, YC, 0, 'vidrio', 0xb9cad6);
    if (sS > sH + 0.1) q(L, sH, sS, YL, YC, 0, 'vidrio', 0xb9cad6);
    for (let k = 0; k < n - 1; k++) {
      const w = posts[k + 1] - posts[k], yb = posts[k] > sH - 0.1 ? YL : YH;
      q(L, posts[k] + w * 0.48, posts[k] + w * 0.48 + 0.9, yb, YC - 0.1, 0.03, 'liso', 0xe9eef2);
      q(L, posts[k] + w - 1.0, posts[k] + w - 0.15, yb, YC - 0.1, 0.03, 'liso', 0xe9eef2);
    }
    barra(L, ini, sS, YC - 0.16, YC, -0.1, 0.1, 'metal', ACERO);

    // plain blue curtain wall at the right end
    q(L, sS, len, YS, YL, -0.25, 'vidrio', AZUL);
    q(L, sS, len, YS, Y1, -0.21, 'liso', 0x55595e);
    for (let i = 0; i <= 15; i++) {
      const y = Y1 + i * F;
      q(L, sS, len, y - 0.2, i === 15 ? y : y + 0.18, -0.18, 'metal', 0xa9bacb);
      if (i < 15) q(L, sS, len, y + 0.95, y + 1.02, -0.2, 'metal', 0x8ba0b6);
    }
    const nm = Math.round((len - sS) / 1.2), pm = (len - sS) / nm;
    for (let k = 0; k <= nm; k++) {
      const s = Math.min(len - 0.04, sS + k * pm);
      q(L, s - 0.04, s + 0.04, Y1, YL, -0.19, 'metal', 0x8ba0b6);
    }
    for (let i = 1; i < 15; i++) {
      const k = (i * 5 + 2) % nm;
      if (i % 3 === 1 && nm < 8) continue;
      const s0 = sS + k * pm + 0.06, s1 = s0 + pm - 0.12, y = Y1 + i * F;
      const p0 = pt(L, s0, -0.22), p1 = pt(L, s1, -0.22), p2 = pt(L, s1, 0.15), p3 = pt(L, s0, 0.15);
      cuad(v(p0, y + 2.3), v(p1, y + 2.3), v(p2, y + 1.2), v(p3, y + 1.2), 'vidrio', 0x2a3c55);
    }

    // recessed ground floor
    const gl = len - 1, G0 = pt(L, 0, -3), G1 = pt(L, gl, -3);
    q(L, 0, gl, 0, YS, -3, 'vidrio', t.lobby);
    q(L, 0, gl, 0, 0.25, -2.95, 'concreto', 0x6d6d6a);
    q(L, 0, gl, 3.7, 3.95, -2.94, 'metal', 0x7f8890);
    const ng = Math.round(gl / 1.8);
    for (let k = 0; k <= ng; k++) {
      const s = Math.min(gl - 0.05, Math.max(0.05, k * gl / ng));
      q(L, s - 0.05, s + 0.05, 0, YS, -2.93, 'metal', 0x7c858d);
    }
    cuad([t.xl, 0, t.zl], v(G0, 0), v(G0, YS), [t.xl, YS, t.zl], 'concreto', 0x6f6b5e);
    cuad(v(G1, 0), v(C, 0), v(C, YS), v(G1, YS), 'liso', 0x6e88a6);
    if (t.finDer) pano('der', C[1], ZB, 0, YS, C[0], 'liso', 0x7b8894);
    // blue-grey clad columns
    for (let k = 1; k < n; k++) barra(L, posts[k] - 0.7, posts[k] + 0.7, 0, YS, -3, -1.7, 'liso', 0x6c809a);
    barra(L, len - 2.4, len - 1, 0, YS, -3, -1.5, 'liso', 0x7893b4);
    return { L: L, posts: posts, len: len };
  };

  // ---- the four stepped towers ----
  const T1 = torre({ A: [4.57, 51.63], B: [64.4, 32.4], C: [70.7, 42.4], xl: 4.62, zl: ZB,
    unidades: 8.72, posts: [0, 0.72, 1.72, 2.72, 3.72, 4.72, 5.72, 6.72], alta: 6,
    maq: [20, 38, 49, 57], lobby: 0x8fa3a6, escalera: true });
  const T2 = torre({ A: [70.9, 30.4], B: [99.9, 21.1], C: [102.8, 35.9], xl: 70.8, zl: 42.4,
    unidades: 3.8, posts: [0, 1, 2, 3], alta: 3, maq: [76, 91, 36, 55], lobby: 0x4d5c68 });
  const T3 = torre({ A: [106.1, 19.1], B: [135.1, 9.8], C: [140.9, 31.7], xl: 106.1, zl: 35.9,
    unidades: 3.8, posts: [0, 1, 2, 3], alta: 3, maq: [111, 126, 25, 50], lobby: 0x3d4a56 });
  torre({ A: [141.2, 7.8], B: [165.4, 0.13], C: [165.4, 30], xl: 141.1, zl: 31.7,
    unidades: 3.8, posts: [0, 1, 2, 3], alta: 3, maq: [146, 158, 15, 45], lobby: 0x4d5c68, finDer: true });

  // recessed link between towers 2 and 3
  caja(102.7, 106.2, 0, YL - 0.5, 36, ZB, 'liso', 0x3a424c);
  for (let i = 0; i < 14; i++) pano('frente', 102.9, 106, Y1 + i * F + 0.5, Y1 + i * F + 3, 35.95, 'vidrio', NEGRO);

  // back elevation, continuous
  cortina([165.4, ZB], [4.62, ZB], 15, 0x587089, 0xa5adb4, 3.2);
  pano('fondo', 4.62, 165.4, 0, YS, ZB, 'concreto', 0x85837d);
  for (let k = 0; k < 20; k++) {
    const x = 8 + k * 8;
    pano('fondo', x, x + 4.5, 0.4, 3.6, ZB + 0.05, 'vidrio', 0x33414e);
  }

  // ---- marble corners of towers 2 and 3 ----
  barra(T2.L, 0.3, 2.5, 0, YS, -3.1, -1.1, 'concreto', 0x7a7565);
  barra(T3.L, 0.3, 2.5, 0, YS, -3.1, -1.1, 'concreto', 0x7a7565);

  // frosted panels and dark spandrels in the tower 1 lobby
  for (let k = 0; k < 6; k++) {
    const s = T1.posts[k] + 1.0;
    q(T1.L, s, s + 1.7, 0.25, YS, -2.9, 'liso', k % 2 ? 0x8b9aa8 : 0xb4bfc3);
  }

  // ---- shops in tower 3 ----
  const S = T3.L;
  q(S, 2.8, 6.2, 3.0, 4.2, -2.88, 'liso', 0x20242a);
  q(S, 2.8, 4.0, 0, 3.0, -2.88, 'liso', 0x2a2f36);
  const d0 = pt(S, 3.1, -2.7), d1 = pt(S, 5.7, -2.7);
  caja(d0[0], d1[0], 3.15, 4.05, d1[1] - 0.05, d0[1] + 0.3, 'liso', 0x15191e);
  aviso('frente', d0[0], d1[0], 3.15, 4.05, d1[1] - 0.08, 'DocSalud', { fondo: 0x15191e, tinta: 0xffffff });
  barra(S, 8.8, 15.2, 3.1, 4.0, -3, -2.5, 'liso', 0xc3201f);
  barra(S, 16.8, 21.5, 3.1, 4.0, -3, -2.5, 'liso', 0xc3201f);
  q(S, 8.8, 15.2, 2.95, 3.1, -2.6, 'liso', 0xe8a13a);
  q(S, 8.8, 15.2, 0.3, 2.95, -2.9, 'vidrio', 0x8a6a4a);
  for (let k = 0; k <= 4; k++) q(S, 8.8 + k * 1.55, 8.9 + k * 1.55, 0, 3, -2.86, 'metal', 0xb02020);
  const o0 = pt(S, 12.4, -2.5), o1 = pt(S, 14.4, -2.5);
  caja(o0[0], o1[0], 3.12, 3.98, o1[1] - 0.05, o0[1] + 0.3, 'liso', 0xc3201f);
  aviso('frente', o0[0], o1[0], 3.12, 3.98, o1[1] - 0.08, 'OXO', { fondo: 0xc3201f, tinta: 0xffffff });

  // ---- exterior steel stair at the left end of tower 1 ----
  const GR = 0x8d969e, PELD = 0x4a5058;
  caja(0.35, 0.6, 0, YC - 0.2, 53.2, 53.45, 'metal', BLANCO);
  caja(0.35, 0.6, 0, YC - 0.2, 57.4, 57.65, 'metal', BLANCO);
  caja(3.95, 4.15, 0, YC - 0.2, 52.1, 52.3, 'metal', BLANCO);
  caja(3.95, 4.15, 0, YH, 57.4, 57.65, 'metal', BLANCO);
  for (let i = 0; i <= 16; i++) {
    const y0 = i === 0 ? 0 : Y1 + (i - 1) * F, y2 = Y1 + i * F, ym = (y0 + y2) / 2;
    caja(3.5, 4.9, y2 - 0.15, y2, 53.4, 57.6, 'metal', PELD);
    caja(0.35, 1.2, ym - 0.15, ym, 53.3, 57.6, 'metal', PELD);
    // flight up to the half landing, and back
    cuad([3.5, y0, 53.7], [1.2, ym, 53.7], [1.2, ym, 55.3], [3.5, y0, 55.3], 'metal', PELD);
    cuad([3.5, y0 - 0.02, 53.7], [1.2, ym - 0.2, 53.7], [1.2, ym + 0.12, 53.7], [3.5, y0 + 0.3, 53.7], 'metal', GR);
    cuad([1.2, ym, 55.6], [3.5, y2, 55.6], [3.5, y2, 57.3], [1.2, ym, 57.3], 'metal', PELD);
    cuad([1.2, ym - 0.2, 55.6], [3.5, y2 - 0.2, 55.6], [3.5, y2 + 0.12, 55.6], [1.2, ym + 0.12, 55.6], 'metal', GR);
    // handrails
    cuad([3.5, y0 + 1, 53.7], [1.2, ym + 1, 53.7], [1.2, ym + 1.07, 53.7], [3.5, y0 + 1.07, 53.7], 'metal', GR);
    pano('izq', 53.3, 57.6, ym + 0.95, ym + 1.03, 0.4, 'metal', GR);
    // frame beams and bracing
    cuad([0.4, y2 - 0.2, 53.25], [4.1, y2 - 0.2, 52.15], [4.1, y2, 52.15], [0.4, y2, 53.25], 'metal', GR);
    if (i % 2 === 0) cuad([0.4, y0, 53.3], [0.4, y0 + 0.2, 53.3], [0.4, y2, 57.5], [0.4, y2 - 0.2, 57.5], 'metal', BLANCO);
    else cuad([0.4, y0, 57.5], [0.4, y0 + 0.2, 57.5], [0.4, y2, 53.3], [0.4, y2 - 0.2, 53.3], 'metal', BLANCO);
  }
}
