export const medidas = { ancho: 144.5, fondo: 25.2, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8704f, CO = 0x8b8678, TE = 0xb0623f, MA = 0x2b2725, VI = 0x6f7f88, VC = 0xb4bcbe, NE = 0x1f1f20;
  const LOTE = [[138.5,25.2],[144.5,3.4],[130.1,0.9],[129.2,11.9],[110.0,11.2],[109.6,2.2],[95.7,3.5],[84.9,12.9],[76.3,2.4],[65.3,9.7],[16.7,5.1],[0.0,18.2],[64.2,23.8],[94.1,20.9]];
  const N = LOTE.length, INS = 0.45;
  const largo = (P, Q) => Math.hypot(Q[0] - P[0], Q[1] - P[1]);
  const lerp = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
  const enX = (P, Q, x) => lerp(P, Q, (x - P[0]) / (Q[0] - P[0]));
  const hacia = (P, Q, m) => lerp(P, Q, m / largo(P, Q));
  // lot outline, slightly inset so that projections stay inside
  const V = LOTE.map((p, i) => {
    const a = LOTE[(i + N - 1) % N], b = LOTE[(i + 1) % N];
    const l1 = largo(a, p), l2 = largo(p, b);
    const n1 = [(p[1] - a[1]) / l1, -(p[0] - a[0]) / l1];
    const n2 = [(b[1] - p[1]) / l2, -(b[0] - p[0]) / l2];
    const k = INS / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
    return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k];
  });
  // point at s metres along P->Q, displaced o metres outwards
  const pt = (P, Q, s, o) => {
    const l = largo(P, Q), dx = (Q[0] - P[0]) / l, dz = (Q[1] - P[1]) / l;
    return [P[0] + dx * s + dz * o, P[1] + dz * s - dx * o];
  };
  const q = (P, Q, s0, s1, y0, y1, o, mat, col) => {
    const a = pt(P, Q, s0, o), b = pt(P, Q, s1, o);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  };
  const plano = (a, b, c, d, y, mat, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], mat, col);
  const bx = (P, Q, s0, s1, y0, y1, o0, o1, mat, col) => {
    const a = pt(P, Q, s0, o1), b = pt(P, Q, s1, o1), c = pt(P, Q, s1, o0), d = pt(P, Q, s0, o0);
    const L = [a, b, c, d];
    for (let i = 0; i < 4; i++) {
      const m = L[i], n = L[(i + 1) % 4];
      cuad([m[0], y0, m[1]], [n[0], y0, n[1]], [n[0], y1, n[1]], [m[0], y1, m[1]], mat, col);
    }
    plano(a, b, c, d, y1, mat, col);
    plano(a, b, c, d, y0, mat, col);
  };
  const win = (P, Q, s0, s1, y0, y1, nx, col) => {
    q(P, Q, s0, s1, y0, y1, 0.03, 'metal', MA);
    const g = 0.07, w = (s1 - s0 - g) / nx;
    for (let i = 0; i < nx; i++) q(P, Q, s0 + g + i * w, s0 + (i + 1) * w, y0 + g, y1 - g, 0.06, 'vidrio', col);
  };
  const reja = (P, Q, s0, s1, y, h, o, n) => {
    q(P, Q, s0, s1, y + h - 0.06, y + h, o, 'metal', NE);
    q(P, Q, s0, s1, y + h * 0.45, y + h * 0.45 + 0.04, o, 'metal', NE);
    for (let i = 0; i <= n; i++) {
      const s = s0 + (s1 - s0 - 0.04) * i / n;
      q(P, Q, s, s + 0.04, y, y + h, o, 'metal', NE);
    }
  };

  const PISO = [0, 2.7, 5.45, 8.2], TOPE = 10.95;

  const fachada = (P, Q) => {
    const L = largo(P, Q), n = Math.max(1, Math.round((L - 0.8) / 4.6)), w = (L - 0.8) / n;
    for (let f = 1; f < 4; f++) bx(P, Q, 0.5, L - 0.5, PISO[f] - 0.3, PISO[f], -0.1, 0.28, 'concreto', CO);
    for (let i = 0; i < n; i++) {
      const m = 0.4 + w * (i + 0.5), h = w * 0.36;
      win(P, Q, m - 1, m + 1, 0.95, 2.2, 2, VI);
      for (let f = 1; f < 4; f++) {
        win(P, Q, m - h, m + h, PISO[f] + 0.1, PISO[f] + 2.25, 3, VC);
        reja(P, Q, m - h - 0.1, m + h + 0.1, PISO[f], 0.95, 0.24, 4);
      }
    }
  };
  const trasera = (P, Q) => {
    const L = largo(P, Q), n = Math.max(1, Math.round(L / 5)), w = L / n;
    for (let i = 0; i < n; i++) {
      const m = w * (i + 0.5);
      for (let f = 0; f < 4; f++) win(P, Q, m - 0.8, m + 0.8, PISO[f] + 0.9, PISO[f] + 2.2, 2, VI);
    }
  };
  // stepped brick end wall rising above the terrace
  const hastial = (P, Q) => {
    const L = largo(P, Q);
    bx(P, Q, 0, L * 0.09, TOPE - 0.05, 12.2, -0.4, 0, 'ladrillo', BR);
    bx(P, Q, L * 0.09, L * 0.9, TOPE - 0.05, 13.4, -0.4, 0, 'ladrillo', BR);
    bx(P, Q, L * 0.9, L, TOPE - 0.05, 12.0, -0.4, 0, 'ladrillo', BR);
  };
  const cuerpo = (a, b, c, d) => {
    const E = [a, b, c, d];
    for (let i = 0; i < 4; i++) q(E[i], E[(i + 1) % 4], 0, largo(E[i], E[(i + 1) % 4]), 0, TOPE, 0, 'ladrillo', BR);
    plano(a, b, c, d, TOPE, 'concreto', 0x8f8a80);
    const L = largo(a, b);
    bx(a, b, 0, L, TOPE - 0.05, 11.35, -0.25, 0, 'ladrillo', BR);
    reja(a, b, 0.3, L - 0.3, 11.35, 0.6, -0.12, Math.max(2, Math.round(L / 1.5)));
    bx(c, d, 0, largo(c, d), TOPE - 0.05, 11.45, -0.25, 0, 'ladrillo', BR);
    fachada(a, b);
    trasera(c, d);
  };
  const atico = (a, b, c, d) => {
    const a1 = hacia(a, b, 0.2), b1 = hacia(b, a, 0.2), c1 = hacia(c, d, 0.2), d1 = hacia(d, c, 0.2);
    const A = hacia(a1, d1, 2), B = hacia(b1, c1, 2), C = hacia(c1, b1, 1.2), D = hacia(d1, a1, 1.2);
    const E = [A, B, C, D];
    for (let i = 0; i < 4; i++) q(E[i], E[(i + 1) % 4], 0, largo(E[i], E[(i + 1) % 4]), TOPE, 13.4, 0, 'ladrillo', BR);
    const L = largo(A, B), LB = largo(C, D);
    win(A, B, 0.5, L - 0.5, TOPE + 0.1, 12.9, Math.max(3, Math.round(L / 1.4)), VC);
    win(C, D, LB * 0.3, LB * 0.7, TOPE + 0.8, 12.6, 4, VI);
    bx(A, B, 0.2, L - 0.2, 12.9, 13.4, -0.1, 0.3, 'concreto', CO);
    bx(C, D, 0.2, LB - 0.2, 12.9, 13.4, -0.1, 0.3, 'concreto', CO);
    // hipped clay tile roof
    const m1 = lerp(A, D, 0.5), m2 = lerp(B, C, 0.5);
    const r1 = lerp(m1, m2, 0.27), r2 = lerp(m1, m2, 0.73), y = 13.4, h = 14.85;
    const p = (P, yy) => [P[0], yy, P[1]];
    cuad(p(A, y), p(B, y), p(r2, h), p(r1, h), 'ladrillo', TE);
    cuad(p(C, y), p(D, y), p(r1, h), p(r2, h), 'ladrillo', TE);
    cuad(p(D, y), p(m1, y), p(A, y), p(r1, h), 'ladrillo', TE);
    cuad(p(B, y), p(m2, y), p(C, y), p(r2, h), 'ladrillo', TE);
  };
  const chimenea = (P, Q, s) => {
    bx(P, Q, s, s + 2.4, 13.3, 13.95, -1.2, -0.03, 'ladrillo', BR);
    bx(P, Q, s + 0.6, s + 2.4, 13.9, 14.6, -1.2, -0.03, 'ladrillo', BR);
    for (let i = 0; i < 3; i++) q(P, Q, s + 0.82 + i * 0.52, s + 1.08 + i * 0.52, 13.85, 14.5, 0, 'liso', 0x4a332a);
  };

  const K1 = enX(V[13], V[0], 128.3), K2 = enX(V[13], V[0], 109.9);
  const K3 = enX(V[12], V[13], 85), M = enX(V[12], V[13], 75), K4 = enX(V[11], V[12], 16);

  const bloques = [
    [V[2], V[1], V[0], K1],
    [V[6], V[5], K2, V[13]],
    [V[7], V[6], V[13], K3],
    [V[8], V[7], K3, M],
    [V[9], V[8], M, V[12]]
  ];
  for (let i = 0; i < 3; i++) {
    bloques.push([
      lerp(V[10], V[9], i / 3), lerp(V[10], V[9], (i + 1) / 3),
      lerp(K4, V[12], (i + 1) / 3), lerp(K4, V[12], i / 3)
    ]);
  }
  for (const [a, b, c, d] of bloques) {
    cuerpo(a, b, c, d);
    atico(a, b, c, d);
    hastial(b, c);
    hastial(d, a);
  }

  // recessed central block behind the entrance court
  const Ba = lerp(V[4], K2, 0.17), Bb = lerp(V[3], K1, 0.17);
  cuerpo(Ba, Bb, K1, K2);
  atico(Ba, Bb, K1, K2);

  // wedge-shaped left end, flat roof
  cuerpo(V[11], V[10], K4, lerp(V[11], K4, 0.12));

  // right end wall: exact small window pattern seen in the photos
  const P = V[1], Q = V[0], L = largo(P, Q);
  for (let f = 0; f < 3; f++) {
    const y = 3.4 + f * 2.8;
    win(P, Q, L * 0.263 - 0.38, L * 0.263 + 0.38, y, y + 1.25, 1, VC);
    win(P, Q, L * 0.45 - 0.36, L * 0.45 + 0.36, y + 0.3, y + 0.95, 1, VI);
    win(P, Q, L * 0.525 - 0.36, L * 0.525 + 0.36, y + 0.3, y + 0.95, 1, VI);
    win(P, Q, L * 0.706 - 0.38, L * 0.706 + 0.38, y, y + 1.25, 1, VI);
  }
  win(P, Q, L * 0.43 - 0.36, L * 0.43 + 0.36, 11.95, 12.6, 1, VI);
  win(P, Q, L * 0.505 - 0.36, L * 0.505 + 0.36, 11.95, 12.6, 1, VI);
  chimenea(P, Q, L * 0.345);

  // side walls facing the entrance court
  const LA = largo(K1, V[2]);
  for (let f = 0; f < 3; f++) {
    const y = 3.4 + f * 2.8;
    win(K1, V[2], LA - 7.5, LA - 6.8, y + 0.3, y + 0.95, 1, VI);
    win(K1, V[2], LA - 4.0, LA - 3.25, y, y + 1.25, 1, VI);
    win(V[5], K2, 3.25, 4.0, y, y + 1.25, 1, VI);
    win(V[5], K2, 6.8, 7.5, y + 0.3, y + 0.95, 1, VI);
  }
  chimenea(V[5], K2, 7);
  chimenea(V[8], V[7], 0.01 + 6 - 6 + 5) ;

  // entrance porch with maroon awning
  caja(116.5, 122.5, 0, 3.4, 13.0, 14.6, 'ladrillo', BR);
  caja(116.5, 117.0, 0, 3.4, 11.95, 13.05, 'ladrillo', BR);
  caja(122.0, 122.5, 0, 3.4, 11.95, 13.05, 'ladrillo', BR);
  ventana('frente', 118.2, 119.4, 0.05, 2.35, 13.0, { vidrio: VI, marco: 0xe6e4de, nx: 1, ny: 2 });
  ventana('frente', 119.5, 120.8, 0.05, 2.35, 13.0, { vidrio: VI, marco: 0xe6e4de, nx: 2, ny: 1 });
  inclinado(117.0, 122.0, 2.5, 11.9, 3.2, 13.0, 'liso', 0x7d2234);
  pano('frente', 117.0, 122.0, 2.25, 2.5, 11.9, 'liso', 0x7d2234);
}
