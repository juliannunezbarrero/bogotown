export const medidas = { ancho: 39.5, fondo: 17.2, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc6b8a3, CLARO = 0xd0c4b0, VERDE = 0x6fa56b, OSC = 0x2b2826;
  const REMATE = 0x5f5b55, TECHO = 0x8d8a84, VID = 0x55616a, TUBO = 0xbfb29d;
  const YB = 1.7, PISO = 2.55, ZB = 10.4;
  const H = z => z <= ZB ? 10.2 : 10.2 - (z - ZB) * 0.12;
  const cx = v => Math.min(39.5, Math.max(0, v));
  const cz = v => Math.min(17.2, Math.max(0, v));

  // local frame of an oblique wall A->B, with its outward normal
  function marcoDe(A, B){
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz);
    const ux = dx / L, uz = dz / L;
    return { A, B, L, p: (s, o, y) => [cx(A[0] + ux * s + uz * o), y, cz(A[1] + uz * s - ux * o)] };
  }
  // box attached to an oblique wall
  function barra(w, s0, s1, y0, y1, o, mat, col){
    const p = w.p;
    cuad(p(s0, o, y0), p(s1, o, y0), p(s1, o, y1), p(s0, o, y1), mat, col);
    cuad(p(s0, 0, y0), p(s0, o, y0), p(s0, o, y1), p(s0, 0, y1), mat, col);
    cuad(p(s1, 0, y0), p(s1, o, y0), p(s1, o, y1), p(s1, 0, y1), mat, col);
    cuad(p(s0, 0, y1), p(s1, 0, y1), p(s1, o, y1), p(s0, o, y1), mat, col);
    cuad(p(s0, 0, y0), p(s1, 0, y0), p(s1, o, y0), p(s0, o, y0), mat, col);
  }
  // window on an oblique wall; m = relative mullion position (0 = none)
  function vent(w, s0, s1, y0, y1, m, vid){
    const g = 0.07, o = 0.07, p = w.p;
    cuad(p(s0, 0.025, y0), p(s1, 0.025, y0), p(s1, 0.025, y1), p(s0, 0.025, y1), 'vidrio', vid || VID);
    barra(w, s0, s1, y0, y0 + g, o, 'metal', OSC);
    barra(w, s0, s1, y1 - g, y1, o, 'metal', OSC);
    barra(w, s0, s0 + g, y0 + g, y1 - g, o, 'metal', OSC);
    barra(w, s1 - g, s1, y0 + g, y1 - g, o, 'metal', OSC);
    if (m) {
      const c = s0 + (s1 - s0) * m;
      barra(w, c - 0.04, c + 0.04, y0 + g, y1 - g, o, 'metal', OSC);
    }
  }
  // wall reaching the parapet, with coping
  function muro(A, B, y0, col){
    const w = marcoDe(A, B), p = w.p, L = w.L, ha = H(A[1]), hb = H(B[1]);
    cuad(p(0, 0, y0), p(L, 0, y0), p(L, 0, hb), p(0, 0, ha), 'concreto', col);
    cuad(p(0, 0.05, ha - 0.1), p(L, 0.05, hb - 0.1), p(L, 0.05, hb + 0.03), p(0, 0.05, ha + 0.03), 'liso', REMATE);
    cuad(p(0, 0.05, ha + 0.03), p(L, 0.05, hb + 0.03), p(L, -0.15, hb + 0.03), p(0, -0.15, ha + 0.03), 'liso', REMATE);
    return w;
  }
  // street face: upper body overhanging a recessed semi-basement
  function cara(A, B, col){
    const w = muro(A, B, YB, col), p = w.p, L = w.L, r = -0.5;
    cuad(p(0, 0, YB), p(L, 0, YB), p(L, r, YB), p(0, r, YB), 'concreto', 0x8f8474);
    cuad(p(0, r, 0), p(L, r, 0), p(L, r, YB), p(0, r, YB), 'concreto', 0x9c907f);
    if (L > 1.6) {
      cuad(p(0.35, r + 0.03, 0.85), p(L - 0.35, r + 0.03, 0.85), p(L - 0.35, r + 0.03, 1.55), p(0.35, r + 0.03, 1.55), 'vidrio', 0x24272a);
    }
    return w;
  }
  function bajante(w, s, yTop){
    barra(w, s, s + 0.1, 0, yTop, 0.09, 'liso', TUBO);
    barra(w, s, Math.min(w.L - 0.1, s + 1.3), yTop, yTop + 0.1, 0.09, 'liso', TUBO);
  }

  // ---- solid core ----
  caja(3, 39.4, 0, 10.0, 6.9, 10.4, 'concreto', BEIGE);

  // ---- street front, left to right ----
  const P10 = [2.8, 4.6], G1 = [8.6, 5.2385], G2 = [8.55, 5.69], R1 = [13.335, 6.217];
  const F0 = [16.6, 2.5], F1 = [19.25, 3.41], F2 = [20.07, 2.65], F3 = [22.9, 3.615], F4 = [22.74, 4.09], R2 = [24.485, 4.687];
  const Q0 = [28.7, 0.748], Q1 = [32.5, 1.698], Q2 = [33.3, 0.95], Q3 = [37.3, 1.95], Q4 = [37.18, 2.39], Q5 = [39.5, 2.97];

  const verde1 = cara(P10, G1, VERDE);
  muro(G1, G2, 0, VERDE);
  const fondo1 = cara(G2, R1, BEIGE);
  const obl1 = muro(R1, F0, 0, CLARO);
  const beige2 = cara(F0, F1, BEIGE);
  const paso2 = muro(F1, F2, 0, CLARO);
  const verde2 = cara(F2, F3, VERDE);
  muro(F3, F4, 0, VERDE);
  const fondo2 = cara(F4, R2, BEIGE);
  const obl2 = muro(R2, Q0, 0, CLARO);
  const beige3 = cara(Q0, Q1, BEIGE);
  const paso3 = muro(Q1, Q2, 0, CLARO);
  const verde3 = cara(Q2, Q3, VERDE);
  muro(Q3, Q4, 0, VERDE);
  const fondo3 = cara(Q4, Q5, BEIGE);

  for (let i = 0; i < 3; i++) {
    const y0 = YB + 1.35 + i * PISO, y1 = y0 + 1.4;
    const n0 = y0 - 0.55, n1 = n0 + 1.2;
    vent(verde1, 3.1, 5.45, y0, y1, 0.64, i === 1 ? 0x7a3f45 : VID);
    vent(fondo1, 0.06, 2.45, y0, y1, 0.34);
    vent(fondo1, 4.0, 4.42, n0, n1, 0, 0x30363a);
    vent(beige2, 1.4, 2.74, y0, y1, 0.6);
    vent(verde2, 1.42, 2.88, y0, y1, 0.7);
    vent(fondo2, 0.06, 0.98, y0, y1, 0, i === 1 ? 0x8b918f : VID);
    vent(fondo2, 1.36, 1.7, n0, n1, 0, 0x30363a);
    vent(beige3, 2.0, 3.75, y0, y1, 0.55);
    vent(verde3, 2.1, 3.85, y0, y1, 0.6);
    vent(fondo3, 0.1, 1.2, y0, y1, 0);
  }

  // downpipes on the blank oblique walls
  bajante(obl1, 2.6, 9.3);
  bajante(obl2, 2.9, 9.3);
  barra(obl1, 0.12, 0.22, 0, 10.0, 0.09, 'liso', TUBO);
  barra(paso2, 0.1, 0.2, 0, 9.9, 0.09, 'liso', TUBO);
  barra(paso3, 0.1, 0.2, 0, 9.9, 0.09, 'liso', TUBO);

  // ---- left end wall: beige rear part and green front part ----
  const P11 = [0, 15.3], LM = [1.281, ZB];
  const izqB = muro(P11, LM, 0, BEIGE);
  const izqV = muro(LM, P10, 0, VERDE);
  for (let i = 0; i < 3; i++) {
    const b = YB + i * PISO;
    vent(izqB, 2.6, 4.3, b + 1.5, b + 2.0, 0.5, 0x3a4145);
    vent(izqV, 0.5, 1.0, b + 1.0, b + 2.25, 0, 0x4a5357);
  }
  barra(izqB, 1.0, 1.24, 2.4, 10.5, 0.2, 'metal', 0xc9c9c4);
  barra(izqB, 0.96, 1.28, 10.5, 10.6, 0.22, 'metal', 0x8c8c88);
  barra(izqB, 1.75, 1.83, 4.6, 8.9, 0.07, 'liso', TUBO);

  // ---- right end wall ----
  const RM = [39.5, ZB], P4 = [39.5, 13.7];
  muro(Q5, RM, 0, BEIGE);
  muro(RM, P4, 0, BEIGE);

  // ---- back ----
  const P3 = [29.9, 11.1], P2 = [28.8, 15.0], P1 = [18.3, 12.3], P0 = [17.2, 16.2], P13 = [7.4, 13.8], P12 = [6.6, 17.2];
  const at1 = muro(P4, P3, 0, BEIGE);
  muro(P3, P2, 0, VERDE);
  const at2 = muro(P2, P1, 0, BEIGE);
  muro(P1, P0, 0, VERDE);
  const at3 = muro(P0, P13, 0, BEIGE);
  muro(P13, P12, 0, VERDE);
  const at4 = muro(P12, P11, 0, BEIGE);
  for (const w of [at1, at2, at3, at4]) {
    const n = w === at4 ? 2 : 3, paso = w.L / n;
    for (let j = 0; j < n; j++) {
      const c = paso * (j + 0.5);
      for (let i = 0; i < 3; i++) {
        const y0 = YB + 1.2 + i * PISO;
        vent(w, c - 0.85, c + 0.85, y0, y0 + 1.35, 0.6);
      }
    }
    if (n === 3) {
      const c = w.L / 2;
      vent(w, c - 0.8, c + 0.8, 0.02, 2.2, 0.5, 0x3b4448);
      barra(w, c - 1.1, c + 1.1, 2.3, 2.42, 0.6, 'concreto', 0x9c907f);
    }
  }

  // ---- roof, slightly below the parapet ----
  const T = (x, z) => [x, H(z) - 0.15, z];
  const frente = [LM, P10, G1, G2, R1, F0, F1, F2, F3, F4, R2, Q0, Q1, Q2, Q3, Q4, Q5];
  for (let i = 0; i < frente.length - 1; i++) {
    const a = frente[i], b = frente[i + 1];
    if (b[0] <= a[0]) continue;
    if (i === 0) {
      cuad(T(a[0], a[1]), T(b[0], b[1]), T(b[0], ZB), T((a[0] + b[0]) / 2, ZB), 'concreto', TECHO);
    } else {
      cuad(T(a[0], a[1]), T(b[0], b[1]), T(b[0], ZB), T(a[0], ZB), 'concreto', TECHO);
    }
  }
  const atras = [P11, P12, P13, P0, P1, P2, P3, P4];
  for (let i = 0; i < atras.length - 1; i++) {
    const a = atras[i], b = atras[i + 1];
    const xa = i === 0 ? LM[0] : a[0];
    cuad(T(xa, ZB), T(b[0], ZB), T(b[0], b[1]), T(a[0], a[1]), 'concreto', TECHO);
  }
}
