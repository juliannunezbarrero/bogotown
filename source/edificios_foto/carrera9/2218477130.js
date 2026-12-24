export const medidas = { ancho: 54.6, fondo: 47.5, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MARRON = 0x523a31, MARRON2 = 0x412d26, BEIGE = 0xb5a68e, BLANCO = 0xbdbdbb, GRIS = 0xa9a8a4;
  const NEGRO = 0x232327, VID = 0x26323a, VERDE = 0x6cbd45, TURQ = 0x3f8f83, CLARO = 0xd9dad6, LETRA = 0xf6f8f4;

  // ---------- helpers for oblique walls (s along the wall, y up, o outwards) ----------
  const muro = (p, q) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz);
    const ux = dx / L, uz = dz / L;
    return { L, at: (s, y, o) => [p[0] + ux * s + uz * o, y, p[1] + uz * s - ux * o] };
  };
  const plano = (W, s0, s1, y0, y1, o, mat, col) =>
    cuad(W.at(s0, y0, o), W.at(s1, y0, o), W.at(s1, y1, o), W.at(s0, y1, o), mat, col);
  const bloque = (W, s0, s1, y0, y1, o0, o1, mat, col) => {
    plano(W, s0, s1, y0, y1, o1, mat, col);
    cuad(W.at(s0, y1, o1), W.at(s1, y1, o1), W.at(s1, y1, o0), W.at(s0, y1, o0), mat, col);
    cuad(W.at(s0, y0, o0), W.at(s1, y0, o0), W.at(s1, y0, o1), W.at(s0, y0, o1), mat, col);
    cuad(W.at(s0, y0, o0), W.at(s0, y0, o1), W.at(s0, y1, o1), W.at(s0, y1, o0), mat, col);
    cuad(W.at(s1, y0, o1), W.at(s1, y0, o0), W.at(s1, y1, o0), W.at(s1, y1, o1), mat, col);
  };
  const disco = (W, sc, yc, r, o0, o1, mat, col, N) => {
    const P = (i, o) => {
      const a = i / N * Math.PI * 2;
      return W.at(sc + Math.cos(a) * r, yc + Math.sin(a) * r, o);
    };
    for (let i = 0; i < N; i += 2) cuad(W.at(sc, yc, o1), P(i, o1), P(i + 1, o1), P(i + 2, o1), mat, col);
    for (let i = 0; i < N; i++) cuad(P(i, o0), P(i + 1, o0), P(i + 1, o1), P(i, o1), mat, col);
  };
  const anillo = (W, sc, yc, r0, r1, o, col, N) => {
    const P = (i, r) => {
      const a = i / N * Math.PI * 2;
      return W.at(sc + Math.cos(a) * r, yc + Math.sin(a) * r, o);
    };
    for (let i = 0; i < N; i++) cuad(P(i, r0), P(i, r1), P(i + 1, r1), P(i + 1, r0), 'liso', col);
  };
  const LET = {
    A: '002440 1232', B: '000434433202 32413000', C: '4334140301103041', D: '00043443413000',
    E: '40000444 0232', G: '43341403011030414222', I: '2024', J: '4441301001', L: '040040',
    M: '0004224440', N: '00044044', O: '140301103041433414', Q: '140301103041433414 2240',
    R: '000434433202 2240', S: '43341403123241301001', T: '0444 2024', U: '040110304144', Y: '042244 2220'
  };
  // text drawn with strokes, centred at sc, baseline y0
  const texto = (W, str, sc, y0, h, w, t, o, col) => {
    const paso = w * 1.35;
    let s0 = sc - (str.length * paso - (paso - w)) / 2;
    for (const ch of str) {
      const trazos = LET[ch] ? LET[ch].split(' ') : [];
      for (const tr of trazos) {
        for (let k = 0; k + 3 < tr.length; k += 2) {
          const ax = s0 + (+tr[k]) / 4 * w, ay = y0 + (+tr[k + 1]) / 4 * h;
          const bx = s0 + (+tr[k + 2]) / 4 * w, by = y0 + (+tr[k + 3]) / 4 * h;
          const l = Math.hypot(bx - ax, by - ay);
          const ex = (bx - ax) / l * t / 2, ey = (by - ay) / l * t / 2;
          cuad(W.at(ax - ex + ey, ay - ey - ex, o), W.at(bx + ex + ey, by + ey - ex, o),
               W.at(bx + ex - ey, by + ey + ex, o), W.at(ax - ex - ey, ay - ey + ex, o), 'liso', col);
        }
      }
      s0 += paso;
    }
  };
  const sello = (W, sc, yc, r, o, col) => {
    anillo(W, sc, yc, r * 0.93, r, o, col, 28);
    anillo(W, sc, yc, r * 0.82, r * 0.86, o, col, 28);
    texto(W, 'JUMBO', sc, yc + r * 0.38, r * 0.24, r * 0.17, r * 0.05, o, col);
    plano(W, sc - r * 1.08, sc + r * 1.08, yc - r * 0.2, yc + r * 0.2, o + 0.01, 'liso', col);
    texto(W, 'ALTOS DEL COUNTRY', sc, yc - r * 0.1, r * 0.2, r * 0.085, r * 0.028, o + 0.025, 0xc9bda8);
    for (let i = 0; i < 3; i++) {
      const m = r * (0.6 - i * 0.12);
      plano(W, sc - m, sc + m, yc - r * (0.36 + i * 0.13), yc - r * (0.31 + i * 0.13), o, 'liso', col);
    }
  };
  const v3 = (p, y) => [p[0], y, p[1]];
  const medio = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const losa = (a, b, c, d, y, mat, col) => cuad(v3(a, y), v3(b, y), v3(c, y), v3(d, y), mat, col);
  const tri = (a, b, c, y, mat, col) => losa(a, b, c, medio(c, a), y, mat, col);

  // ---------- plan ----------
  const A = [4.4, 0], B = [46.9, 5.2], C = [50.5, 5.2], D = [53.4, 8.2], E = [53.4, 11.9];
  const F = [54.1, 38.4], G = [42.1, 40], H = [43.2, 44.4], I = [14.7, 47.5], J = [7.7, 46.9], K = [5.2, 40.8];
  const c5 = [0.3, 4.2], c4 = [0.15, 2.9], c3 = [0.75, 1.85], c2 = [1.7, 1.0], c1 = [2.9, 0.42];
  const yB = 7.0, yT = 7.8, yR = 7.4;

  // solid core and main roof
  caja(6, 46, 0, 7.3, 6, 39, 'liso', MARRON);
  const RT = 0x8d8b86;
  losa(A, B, E, F, yR, 'concreto', RT);
  losa(A, F, G, K, yR, 'concreto', RT);
  losa(K, G, H, I, yR, 'concreto', RT);
  tri(K, I, J, yR, 'concreto', RT);
  tri(K, A, c1, yR, 'concreto', RT);
  tri(K, c1, c2, yR, 'concreto', RT);
  tri(K, c2, c3, yR, 'concreto', RT);
  tri(K, c3, c4, yR, 'concreto', RT);
  tri(K, c4, c5, yR, 'concreto', RT);

  // beige crown band all around
  const banda = (W) => bloque(W, 0, W.L, yB, yT, -0.25, 0.07, 'liso', BEIGE);

  // ---------- strip of glazing with louvre visor above ----------
  const vitrina = (W, s0, s1, n, bajo) => {
    const r = -0.35;
    plano(W, s0, s1, 0, 1.15, r, 'liso', bajo);
    plano(W, s0, s1, 4.4, 6.0, r, 'liso', NEGRO);
    for (const s of [s0, s1])
      cuad(W.at(s, 0, r), W.at(s, 0, 0), W.at(s, 6, 0), W.at(s, 6, r), 'liso', MARRON2);
    cuad(W.at(s0, 6, r), W.at(s1, 6, r), W.at(s1, 6, 0), W.at(s0, 6, 0), 'liso', MARRON2);
    const d = (s1 - s0) / n;
    for (let i = 0; i < n; i++) {
      const a = s0 + i * d;
      plano(W, a, a + d, 1.15, 4.4, r, 'vidrio', VID);
      plano(W, a + d / 2 - 0.03, a + d / 2 + 0.03, 1.15, 4.4, r + 0.04, 'metal', NEGRO);
    }
    for (let i = 0; i <= n; i++) {
      const a = Math.min(Math.max(s0 + i * d, s0 + 0.07), s1 - 0.07);
      bloque(W, a - 0.07, a + 0.07, 0, 4.4, r, r + 0.14, 'metal', NEGRO);
      bloque(W, a - 0.04, a + 0.04, 4.4, 6.0, r, 0.2, 'metal', NEGRO);
    }
    bloque(W, s0, s1, 1.1, 1.22, r, r + 0.1, 'metal', NEGRO);
    bloque(W, s0, s1, 3.3, 3.4, r, r + 0.1, 'metal', NEGRO);
    for (let k = 0; k < 9; k++) {
      const y = 4.4 + k * 0.185;
      bloque(W, s0, s1, y, y + 0.08, r, 0.32, 'metal', 0x34343a);
    }
  };

  // ---------- main facade (oblique) ----------
  const WF = muro(A, B), g0 = 14.2, g1 = 39.8;
  plano(WF, 0, g0, 0, yB, 0, 'liso', MARRON);
  plano(WF, g1, WF.L, 0, yB, 0, 'liso', MARRON);
  plano(WF, g0, g1, 6.0, yB, 0, 'liso', MARRON);
  banda(WF);
  vitrina(WF, g0, g1, 10, CLARO);
  for (const s of [2.4, 4.8, 7.2, 9.6, 12]) plano(WF, s - 0.02, s + 0.02, 0, yB, 0.015, 'liso', MARRON2);
  bloque(WF, 0, g0, 0, 0.18, 0, 0.04, 'concreto', 0x6d6259);
  bloque(WF, g1, WF.L, 0, 0.18, 0, 0.04, 'concreto', 0x6d6259);

  // LED screen
  bloque(WF, 3.7, 13.0, 3.1, 6.3, 0, 0.35, 'metal', 0x1f2321);
  plano(WF, 3.8, 13.0 - 0.1, 3.2, 6.2, 0.37, 'liso', 0x3a423d);
  plano(WF, 10.4, 12.9, 3.2, 6.2, 0.385, 'liso', 0xc9bfd2);
  plano(WF, 8.3, 10.4, 3.2, 6.2, 0.385, 'liso', 0x59625c);
  plano(WF, 8.6, 10.2, 3.2, 5.0, 0.4, 'liso', 0x9c4f3c);
  plano(WF, 9.15, 9.65, 3.2, 5.0, 0.415, 'liso', 0xe3d9d0);
  disco(WF, 9.4, 5.4, 0.4, 0.385, 0.42, 'liso', 0xb98468, 12);
  disco(WF, 12.3, 3.75, 0.42, 0.385, 0.42, 'liso', 0x62d84a, 14);
  texto(WF, 'TRANQUI', 6.1, 5.3, 0.45, 0.36, 0.09, 0.39, LETRA);
  texto(WF, 'NO MAS', 6.1, 4.5, 0.5, 0.42, 0.11, 0.39, 0x7cf04a);
  texto(WF, 'CARGAS', 6.1, 3.7, 0.5, 0.42, 0.11, 0.39, 0x7cf04a);

  // ---------- curved beige corner and left side ----------
  const curva = [K, c5, c4, c3, c2, c1, A];
  for (let i = 0; i + 1 < curva.length; i++) {
    const W = muro(curva[i], curva[i + 1]);
    plano(W, 0, W.L, 0, yB, 0, 'liso', BEIGE);
    banda(W);
    bloque(W, 0, W.L, 0, 0.18, 0, 0.03, 'concreto', 0x8a7f70);
  }
  const WL = muro(K, c5);
  sello(WL, WL.L - 4.6, 4.7, 2.1, 0.03, 0x54443a);
  for (let s = 4; s < WL.L - 8; s += 4) plano(WL, s - 0.02, s + 0.02, 0.18, yB, 0.015, 'liso', 0x9c8e78);
  bloque(WL, 5, 8.2, 0, 3.6, 0, 0.06, 'metal', 0x77787a);
  for (let k = 1; k < 9; k++) plano(WL, 5.1, 8.1, k * 0.4, k * 0.4 + 0.04, 0.075, 'metal', 0x5a5b5d);
  bloque(WL, 10, 11.1, 0, 2.2, 0, 0.06, 'metal', 0x5b4a40);

  // ---------- right side ----------
  const WR = muro(E, F);
  plano(WR, 0, 0.8, 0, yB, 0, 'liso', MARRON);
  plano(WR, 15.2, WR.L, 0, yB, 0, 'liso', MARRON);
  plano(WR, 0.8, 15.2, 6.0, yB, 0, 'liso', MARRON);
  banda(WR);
  vitrina(WR, 0.8, 15.2, 6, TURQ);
  for (const s of [18, 21, 24]) plano(WR, s - 0.02, s + 0.02, 0, yB, 0.015, 'liso', MARRON2);
  bloque(WR, 16.2, 19.4, 4.2, 5.4, 0, 0.12, 'liso', 0x2f9e44);
  texto(WR, 'JUMBO', 17.8, 4.55, 0.5, 0.4, 0.1, 0.14, LETRA);
  bloque(WR, 16.6, 19.0, 0, 2.7, 0, 0.06, 'metal', NEGRO);
  plano(WR, 16.7, 17.77, 0.1, 2.6, 0.08, 'vidrio', VID);
  plano(WR, 17.83, 18.9, 0.1, 2.6, 0.08, 'vidrio', VID);

  // ---------- back ----------
  for (const [p, q] of [[F, G], [G, H], [H, I], [I, J], [J, K]]) {
    const W = muro(p, q);
    plano(W, 0, W.L, 0, yB, 0, 'liso', MARRON);
    banda(W);
    for (let s = 4; s < W.L - 1; s += 4) plano(W, s - 0.02, s + 0.02, 0, yB, 0.015, 'liso', MARRON2);
  }
  const WB = muro(H, I);
  for (const s of [4.6, 8.6, 12.6]) {
    bloque(WB, s, s + 2.9, 0, 3.8, 0, 0.06, 'metal', 0x808284);
    for (let k = 1; k < 9; k++) plano(WB, s + 0.1, s + 2.8, k * 0.42, k * 0.42 + 0.04, 0.075, 'metal', 0x5e6062);
  }
  bloque(WB, 4.2, 15.9, 4.1, 4.25, 0, 0.7, 'metal', 0x4b4c4e);
  bloque(WB, 20.6, 21.7, 0, 2.2, 0, 0.06, 'metal', 0x5e6062);

  // ---------- entrance volume: white overhanging box ----------
  const y0 = 3.9, y1 = 9.2;
  const V = [[46.9, 3.3], [51.1, 3.3], [54.6, 7.0], [54.6, 12.3], [53.4, 11.9], [46.9, 11.9]];
  for (let i = 0; i < V.length; i++) {
    const W = muro(V[i], V[(i + 1) % V.length]);
    plano(W, 0, W.L, y0, y1, 0, 'liso', BLANCO);
    bloque(W, 0, W.L, y1, y1 + 0.08, -0.22, 0, 'metal', 0x8f9092);
    plano(W, 0, W.L, 8.8, y1, -0.22, 'liso', GRIS);
  }
  for (let i = 1; i + 1 < V.length; i++) {
    tri(V[0], V[i], V[i + 1], 8.95, 'concreto', 0x9b9a96);
    tri(V[0], V[i], V[i + 1], y0, 'liso', 0x8b8a87);
  }
  const V1 = muro(V[0], V[1]), V2 = muro(V[1], V[2]), V3 = muro(V[2], V[3]);
  for (const W of [V1, V2, V3]) {
    for (const y of [5.2, 6.5, 7.8]) plano(W, 0, W.L, y, y + 0.02, 0.012, 'liso', 0xadadab);
    plano(W, 0, W.L, y0, y0 + 0.08, 0.015, 'metal', 0x4a4a4c);
  }

  // round JUMBO sign
  const sc = 2.75, yc = 6.45;
  disco(V2, sc, yc, 1.9, 0, 0.24, 'liso', 0xe4e6e3, 36);
  disco(V2, sc, yc, 1.7, 0.24, 0.27, 'liso', VERDE, 36);
  disco(V2, sc + 1.15, yc + 1.32, 0.38, 0, 0.3, 'liso', 0xe4e6e3, 18);
  disco(V2, sc + 1.15, yc + 1.32, 0.27, 0.3, 0.32, 'liso', VERDE, 18);
  texto(V2, 'JUMBO', sc, yc - 0.18, 0.72, 0.46, 0.17, 0.29, LETRA);
  texto(V2, 'CENCOSUD', sc, yc - 0.98, 0.27, 0.17, 0.055, 0.29, LETRA);

  // recessed ground floor below the box
  pano('frente', 46.9, 49, 0, y0, 5.2, 'liso', GRIS);
  pano('frente', 49, 50.5, 0, y0, 5.2, 'liso', NEGRO);
  ventana('frente', 49.08, 50.42, 0.45, 3.7, 5.2, { vidrio: VID, marco: NEGRO, nx: 1, ny: 2 });
  const S1 = muro(B, C);
  sello(S1, 1.02, 2.25, 0.84, 0.03, 0x35302d);

  const S2 = muro(C, D);
  plano(S2, 0, S2.L, 0, y0, 0, 'liso', NEGRO);
  bloque(S2, 0.15, 2.45, 3.0, 3.75, 0, 0.1, 'liso', 0x2c8a3f);
  plano(S2, 0.35, 0.8, 3.12, 3.62, 0.115, 'liso', 0x8fd06a);
  plano(S2, 1.0, 2.25, 3.32, 3.42, 0.115, 'liso', LETRA);
  for (let i = 0; i < 2; i++) plano(S2, 0.2 + i * 1.13, 1.27 + i * 1.13, 0.45, 2.95, 0.03, 'vidrio', VID);
  for (const s of [0.15, 1.3, 2.45]) bloque(S2, s - 0.04, s + 0.04, 0.4, 3.0, 0, 0.08, 'metal', 0x9a9c9e);
  plano(S2, 2.55, S2.L - 0.08, 0.45, 3.7, 0.03, 'vidrio', VID);
  plano(S2, 2.6, S2.L - 0.1, 0.75, 1.6, 0.05, 'liso', TURQ);
  pano('der', 8.2, 11.9, 0, y0, 53.4, 'liso', NEGRO);
  ventana('der', 8.3, 11.8, 0.45, 3.7, 53.4, { vidrio: VID, marco: NEGRO, nx: 3, ny: 1 });
  aviso('der', 8.9, 11.2, 1.3, 1.8, 53.48, 'FLORES', { fondo: TURQ, tinta: 0xf2f4f0 });

  // entrance platform, steps, railings and columns
  const p0 = [48.6, 3.5], p1 = [51, 3.5], p2 = [54.4, 7.1], p3 = [54.4, 11.9], ph = 0.42;
  losa(p0, p1, C, [48.6, 5.2], ph, 'concreto', 0x9a9893);
  losa(p1, p2, D, C, ph, 'concreto', 0x9a9893);
  losa(p2, p3, E, D, ph, 'concreto', 0x9a9893);
  pano('izq', 3.5, 5.2, 0, ph, 48.6, 'liso', MARRON2);
  pano('fondo', 53.4, 54.4, 0, ph, 11.9, 'liso', MARRON2);
  caja(48.2, 48.6, 0, 0.28, 3.5, 5.2, 'concreto', 0xa3a19b);
  caja(47.8, 48.2, 0, 0.14, 3.5, 5.2, 'concreto', 0xa3a19b);
  for (const [p, q] of [[p0, p1], [p1, p2], [p2, p3]]) {
    const W = muro(p, q);
    plano(W, 0, W.L, 0, ph, 0, 'liso', MARRON2);
    const n = Math.max(2, Math.round(W.L / 1.2));
    for (let i = 0; i <= n; i++) {
      const s = 0.03 + (W.L - 0.06) * i / n;
      bloque(W, s - 0.025, s + 0.025, ph, ph + 0.95, -0.08, -0.03, 'metal', 0xb9bbbd);
    }
    for (const h of [0.35, 0.63, 0.92])
      bloque(W, 0, W.L, ph + h, ph + h + 0.045, -0.08, -0.03, 'metal', 0xc4c6c8);
  }
  caja(50.75, 50.97, 0, y0, 3.75, 3.97, 'metal', NEGRO);
  caja(54.05, 54.27, 0, y0, 7.25, 7.47, 'metal', NEGRO);
  caja(54.05, 54.27, 0, y0, 11.5, 11.72, 'metal', NEGRO);

  // ---------- roof equipment ----------
  for (let i = 0; i < 4; i++) {
    const x = 14 + i * 7;
    caja(x, x + 2.4, 7.3, 8.6, 29, 31, 'metal', 0xa4a7a8);
    caja(x + 0.5, x + 1.9, 8.6, 8.75, 29.3, 30.7, 'metal', 0x55585a);
  }
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) {
    const x = 11 + i * 7, z = 14 + j * 7;
    caja(x, x + 3, 7.3, 7.62, z, z + 1.5, 'metal', 0xb7b9b8);
    techo(x + 0.12, x + 2.88, z + 0.12, z + 1.38, 7.64, 'vidrio', 0x8fa6b0);
  }
  caja(12, 42, 7.3, 7.75, 33, 33.5, 'metal', 0x9a9d9e);
}
