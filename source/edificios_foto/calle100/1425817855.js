export const medidas = { ancho: 34.8, fondo: 35.1, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e5e0, AZUL = 0x27408f, NEGRO = 0x1d1c1e, VID = 0x46525e, GRIS = 0x9b9a95;

  // Convex plan inside the lot, front-left -> right -> back -> left
  const V = [[1.5,10.6],[9,2.3],[17.5,0],[23.9,0.9],[33.7,6],[34.8,20.5],[31.6,27],[27,30.9],[19.3,33.1],[13.3,32],[2,23.9],[0.5,17.4]];
  const P = [];
  for (let i = 0; i < V.length; i++) {
    const a = V[i], b = V[(i + 1) % V.length];
    for (const t of [0.25, 0.75]) P.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  }
  const N = P.length;
  const normal = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz);
    return [-dz / l, dx / l];
  };

  // Ring parallel to the plan, inset d metres
  function anillo(d) {
    const pts = [];
    for (let i = 0; i < N; i++) {
      const n1 = normal(P[(i + N - 1) % N], P[i]), n2 = normal(P[i], P[(i + 1) % N]);
      const k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
      pts.push([P[i][0] + (n1[0] + n2[0]) * k, P[i][1] + (n1[1] + n2[1]) * k]);
    }
    const S = [0], nor = [];
    for (let i = 0; i < N; i++) {
      const a = pts[i], b = pts[(i + 1) % N];
      S.push(S[i] + Math.hypot(b[0] - a[0], b[1] - a[1]));
      nor.push(normal(a, b));
    }
    return { pts, S, nor, F: S[7], T: S[N] };
  }
  function punto(R, i, s, y, o) {
    const a = R.pts[i], b = R.pts[(i + 1) % N], t = (s - R.S[i]) / (R.S[i + 1] - R.S[i]);
    return [a[0] + (b[0] - a[0]) * t - R.nor[i][0] * o, y, a[1] + (b[1] - a[1]) * t - R.nor[i][1] * o];
  }
  // Vertical strip that follows the curved wall
  function panel(R, s0, s1, y0, y1, o, mat, col) {
    for (let i = 0; i < N; i++) {
      const a = Math.max(s0, R.S[i]), b = Math.min(s1, R.S[i + 1]);
      if (b - a > 0.004) cuad(punto(R, i, a, y0, o), punto(R, i, b, y0, o), punto(R, i, b, y1, o), punto(R, i, a, y1, o), mat, col);
    }
  }
  function tapa(R, y, mat, col) {
    const q = i => [R.pts[i][0], y, R.pts[i][1]];
    for (let i = 1; i <= N - 3; i += 2) cuad(q(0), q(i), q(i + 1), q(i + 2), mat, col);
  }
  function vent(R, s0, s1, y0, y1, nx, corte) {
    const g = 0.08;
    panel(R, s0, s1, y0, y1, 0.03, 'vidrio', VID);
    panel(R, s0, s1, y1 - g, y1, 0.07, 'liso', AZUL);
    panel(R, s0, s1, y0, y0 + g, 0.07, 'liso', AZUL);
    for (let k = 0; k <= nx; k++) {
      const s = s0 + (s1 - s0 - g) * k / nx;
      panel(R, s, s + g, y0, y1, 0.07, 'liso', AZUL);
    }
    if (corte) panel(R, s0, s1, corte, corte + 0.06, 0.07, 'liso', AZUL);
  }

  const G = anillo(1.9), U = anillo(1.1), C = anillo(0.2), B = anillo(0.6), E = anillo(0.35);

  // Core and walls
  caja(10, 28, 0, 6.95, 7, 26, 'liso', BLANCO);
  panel(G, 0, G.T, 0, 3.1, 0, 'liso', BLANCO);
  panel(G, 0, G.T, 0, 0.3, 0.03, 'liso', AZUL);
  panel(U, 0, U.T, 3.4, 6.75, 0, 'liso', BLANCO);

  // Continuous canopy between storeys
  tapa(C, 3.1, 'liso', BLANCO);
  tapa(C, 3.4, 'concreto', GRIS);
  panel(C, 0, C.T, 3.1, 3.4, 0, 'liso', AZUL);

  // Low parapet: dark lattice alternating with white blocks
  panel(B, 0, B.T, 3.4, 3.88, 0, 'liso', 0x24262d);
  panel(B, 0, B.T, 3.88, 3.98, 0.03, 'liso', AZUL);
  const tramos = Math.round(B.T / 5.2), paso = B.T / tramos;
  for (let k = 0; k < tramos; k++) {
    const s = k * paso;
    panel(B, s + 0.4, s + 2.5, 3.4, 3.8, 0.06, 'liso', BLANCO);
    for (let j = 0; j < 6; j++) panel(B, s + 2.75 + j * 0.42, s + 2.81 + j * 0.42, 3.4, 3.88, 0.03, 'liso', 0x4c5265);
  }

  // Thin projecting flat roof with a blue edge
  tapa(E, 6.75, 'liso', BLANCO);
  tapa(E, 7.0, 'concreto', GRIS);
  panel(E, 0, E.T, 6.75, 7.0, 0, 'liso', AZUL);
  caja(15, 18, 7.0, 7.3, 16, 19, 'concreto', 0xb5b3ac);

  // Upper storey, front
  const u = U.F / 35;
  vent(U, 1.4 * u, 3.6 * u, 4.4, 6.35, 1);
  vent(U, 4.0 * u, 6.5 * u, 4.4, 6.35, 1);
  vent(U, 7.0 * u, 9.9 * u, 4.4, 6.35, 2);
  vent(U, 12.4 * u, 15.0 * u, 5.35, 6.35, 2);
  vent(U, 17.2 * u, 19.7 * u, 4.4, 6.5, 2, 5.0);
  vent(U, 20.0 * u, 23.6 * u, 4.4, 6.5, 3, 5.0);
  vent(U, 23.9 * u, 26.2 * u, 4.4, 6.5, 1, 5.0);
  vent(U, 29.5 * u, 30.9 * u, 5.5, 6.25, 1);
  vent(U, 31.4 * u, 32.7 * u, 4.1, 6.4, 1, 5.1);
  vent(U, 33.0 * u, 34.3 * u, 4.5, 6.4, 1);

  // Lettering applied directly on the oblique wall
  const trazos = {
    F: 'afeg', U: 'bcdef', N: 'bcefn', D: 'xefr', A: 'abcefg', C: 'adef',
    I: 'm', O: 'abcdef', G: 'acdefh', L: 'def', W: 'bcdefm'
  };
  function letra(ch, s, y, w, h) {
    const t = 0.055, m = y + h / 2;
    const r = (a, b, c, d) => panel(U, s + a, s + b, c, d, 0.04, 'liso', 0x15171c);
    for (const k of trazos[ch]) {
      if (k === 'a') r(0, w, y + h - t, y + h);
      if (k === 'd') r(0, w, y, y + t);
      if (k === 'g') r(0, w * 0.9, m - t / 2, m + t / 2);
      if (k === 'h') r(w / 2, w, m - t / 2, m + t / 2);
      if (k === 'b') r(w - t, w, m, y + h);
      if (k === 'c') r(w - t, w, y, m);
      if (k === 'e') r(0, t, y, m);
      if (k === 'f') r(0, t, m, y + h);
      if (k === 'm') r(w / 2 - t / 2, w / 2 + t / 2, y, y + h);
      if (k === 'r') r(w - t, w, y + t, y + h - t);
      if (k === 'x') { r(0, w - t, y, y + t); r(0, w - t, y + h - t, y + h); }
      if (k === 'n') for (let j = 0; j < 4; j++) r(t + (w - 2 * t) * j / 4, t + (w - 2 * t) * (j + 1) / 4, y + h * (3 - j) / 4, y + h * (4 - j) / 4);
    }
  }
  const pasoL = 0.275, sL = 26.6 * u;
  'FUNDACION'.split('').forEach((c, i) => letra(c, sL + i * pasoL, 6.0, 0.2, 0.42));
  'GILLOW'.split('').forEach((c, i) => letra(c, sL + (i + 1.3) * pasoL, 5.4, 0.2, 0.42));

  // Ground floor, front: windows and entrance
  const g = G.F / 35;
  vent(G, 2 * g, 5 * g, 0.9, 2.7, 2);
  vent(G, 6.5 * g, 10 * g, 0.9, 2.7, 3);
  vent(G, 13 * g, 15.6 * g, 0.7, 2.8, 2, 2.1);
  vent(G, 16 * g, 19.2 * g, 0.7, 2.8, 3, 2.1);
  panel(G, 19.8 * g, 21.4 * g, 0, 2.7, 0.05, 'liso', AZUL);
  panel(G, 19.95 * g, 21.25 * g, 0.15, 2.55, 0.08, 'vidrio', 0x2e3740);
  vent(G, 23 * g, 26.5 * g, 0.9, 2.7, 3);
  vent(G, 28 * g, 32 * g, 0.9, 2.7, 3);

  // Large black louvred gates with white frames, below the canopy
  function porton(f0, f1, hojas) {
    const a = C.F * f0, b = C.F * f1, o = -0.1;
    panel(C, a, b, 0, 3.1, o, 'liso', NEGRO);
    for (let y = 0.25; y < 2.9; y += 0.24) panel(C, a, b, y, y + 0.07, o + 0.03, 'metal', 0x39373a);
    for (let k = 1; k < hojas; k++) {
      const s = a + (b - a) * k / hojas;
      panel(C, s - 0.04, s + 0.04, 0, 3.1, o + 0.05, 'metal', 0x0f0f11);
    }
    panel(C, a - 0.14, a, 0, 3.1, o + 0.06, 'liso', BLANCO);
    panel(C, b, b + 0.14, 0, 3.1, o + 0.06, 'liso', BLANCO);
    panel(C, a, b, 2.98, 3.1, o + 0.06, 'liso', BLANCO);
  }
  porton(0.05, 0.34, 4);
  porton(0.62, 0.97, 5);

  // Sides and back: inferred, same blue-framed rhythm
  function resto(R, y0, y1, corte) {
    const ini = R.F + 2, fin = R.T - 1.5, n = Math.floor((fin - ini) / 4.2), p = (fin - ini) / n;
    for (let k = 0; k < n; k++) {
      const s = ini + k * p + (p - 2.4) / 2;
      vent(R, s, s + 2.4, y0, y1, 2, corte);
    }
  }
  resto(U, 4.5, 6.35, 5.0);
  resto(G, 0.9, 2.7, 0);
}
