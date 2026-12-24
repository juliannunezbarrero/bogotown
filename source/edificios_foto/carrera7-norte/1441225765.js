export const medidas = { ancho: 24.2, fondo: 12.8, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xa39580, MURO2 = 0x978b79, BAJO = 0x887a67, GRIS = 0x8f8c85;
  const NEGRO = 0x1e2023, FAJA = 0x2b3039, REPISA = 0xaaa7a0, CLARO = 0xb8ad9a;
  const VID = 0x66737b, VIDC = 0x9b9f9d, BLANCO = 0xe4e4df;
  const W = 1.2, C = 2.1;            // upper wall plane / recessed plane
  const S = 2.7, T = 11.1, H = 12.5; // soffit, underside of fascia, top of fascia
  const pisos = [0, 1, 2];

  const soffit = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- Main massing ----------
  caja(2.7, 22.35, 0, T, C, 9.5, 'concreto', MURO);
  // oblique left and back walls, following the lot
  const A = [0.55, C], B = [2.7, 12.5], D = [22.35, 9.5];
  cuad([A[0], 0, A[1]], [B[0], 0, B[1]], [B[0], T, B[1]], [A[0], T, A[1]], 'concreto', MURO);
  cuad([B[0], 0, B[1]], [D[0], 0, D[1]], [D[0], T, D[1]], [B[0], T, B[1]], 'concreto', MURO);
  pano('frente', 0.55, 2.7, 0, T, C, 'concreto', MURO);
  // right wing: recessed ground floor and projecting upper floors
  caja(22.35, 23.4, 0, S, C, 6.5, 'concreto', BAJO);
  caja(19.6, 23.8, S, T, W, 6.5, 'concreto', MURO);
  soffit(23.4, 23.8, W, 6.5, S - 0.01, MURO2);
  // projecting front blocks
  caja(0.55, 4.3, S, T, W, C, 'concreto', MURO);
  caja(7.3, 10.6, S, T, W, C, 'concreto', MURO);
  caja(13.4, 16.6, S, T, W, C, 'concreto', MURO);
  soffit(0.55, 4.3, W, C, S - 0.01, MURO2);
  soffit(19.6, 23.4, W, C, S - 0.01, MURO2);
  // ground floor front cladding
  pano('frente', 0.55, 23.4, 0.25, S, C - 0.015, 'concreto', BAJO);
  pano('frente', 0.55, 23.4, 0, 0.25, C - 0.02, 'liso', 0x4b4640);
  pano('der', C, 6.5, 0, 0.25, 23.42, 'liso', 0x4b4640);
  // grey stair recess
  pano('frente', 10.6, 13.4, S, T, C - 0.02, 'concreto', GRIS);

  // ---------- Window helpers ----------
  function vf(a0, a1, y0, y1, p, col, lados) {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: col, marco: NEGRO, grosor: 0.08});
    if (lados) {
      const d = (a1 - a0) * 0.16;
      for (const m of [a0 + d, a1 - d]) caja(m - 0.035, m + 0.035, y0, y1, p - 0.06, p, 'liso', NEGRO);
    }
    caja(a0 - 0.12, a1 + 0.12, y0 - 0.12, y0, p - 0.17, p + 0.02, 'liso', REPISA);
  }
  function vd(a0, a1, y0, y1, p, col) {
    ventana('der', a0, a1, y0, y1, p, {vidrio: col, marco: NEGRO, grosor: 0.08});
    const m = a1 - (a1 - a0) * 0.22;
    caja(p, p + 0.06, y0, y1, m - 0.035, m + 0.035, 'liso', NEGRO);
    caja(p - 0.02, p + 0.15, y0 - 0.12, y0, a0 - 0.1, a1 + 0.1, 'liso', REPISA);
  }

  // ---------- Upper floors ----------
  for (const i of pisos) {
    const dy = i * 2.7;
    const s = 3.95 + dy, t = 5.45 + dy;   // end windows
    const b = 3.6 + dy;                   // wide windows and balcony cap
    const col = i === 0 ? VIDC : VID;

    vf(1.2, 3.75, s, t, W, col, true);
    vf(20.4, 22.9, s, t, W, col, true);
    vf(7.65, 10.4, b, t, W, col, true);
    vf(13.65, 16.35, b, t, W, VID, true);

    // stair windows with small panes
    ventana('frente', 11.0, 13.1, b, b + 1.05, C - 0.02, {vidrio: VID, marco: NEGRO, nx: 4, ny: 2});
    caja(10.9, 13.2, b - 0.1, b, C - 0.15, C, 'liso', REPISA);

    // right side
    vd(2.2, 3.9, s, t, 23.8, col);
    vd(4.45, 6.0, s, t, 23.8, col);
    vd(7.3, 8.5, s, t, 22.35, VID);

    // balconies: recessed loggia plus projecting tray
    for (const [x0, x1, r0, r1] of [[4.1, 7.5, 4.3, 7.3], [16.4, 19.8, 16.6, 19.6]]) {
      const y0 = i === 0 ? S : b - 1.0;
      const zf = 0.6;
      caja(r0, r1, y0, y0 + 0.22, W, C, 'concreto', MURO);
      caja(x0, x1, y0, y0 + 0.22, zf, W, 'concreto', MURO);
      caja(x0, x1, y0, b - 0.08, zf, zf + 0.15, 'concreto', MURO);
      caja(x0, x0 + 0.15, y0, b - 0.08, zf + 0.15, W, 'concreto', MURO);
      caja(x1 - 0.15, x1, y0, b - 0.08, zf + 0.15, W, 'concreto', MURO);
      soffit(x0, x1, zf, W, y0 - 0.005, CLARO);
      soffit(r0, r1, W, C, y0 - 0.005, CLARO);
      // light coping
      caja(x0 - 0.03, x1 + 0.03, b - 0.08, b, zf - 0.04, zf + 0.19, 'liso', REPISA);
      caja(x0 - 0.03, x0 + 0.18, b - 0.08, b, zf + 0.19, W, 'liso', REPISA);
      caja(x1 - 0.18, x1 + 0.03, b - 0.08, b, zf + 0.19, W, 'liso', REPISA);
      // low dark rail on short posts
      caja(x0 + 0.02, x1 - 0.02, b + 0.22, b + 0.32, zf + 0.03, zf + 0.12, 'liso', NEGRO);
      for (let k = 0; k < 4; k++) {
        const px = x0 + 0.06 + k * (x1 - x0 - 0.2) / 3;
        caja(px, px + 0.08, b, b + 0.22, zf + 0.04, zf + 0.11, 'liso', NEGRO);
      }
      for (const px of [x0 + 0.02, x1 - 0.1])
        caja(px, px + 0.08, b + 0.22, b + 0.32, zf + 0.12, W, 'liso', NEGRO);
      // sliding doors at the back of the loggia
      ventana('frente', r0 + 0.5, r1 - 0.08, y0 + 0.24, t, C, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
    }
  }

  // ---------- Oblique side and back windows ----------
  function oblicua(P, Q, n, t0, t1, y0, y1) {
    const pt = (t, y, o) => [P[0] + (Q[0] - P[0]) * t + n[0] * o, y, P[1] + (Q[1] - P[1]) * t + n[1] * o];
    const quad = (u0, u1, v0, v1, o, m, c) =>
      cuad(pt(u0, v0, o), pt(u1, v0, o), pt(u1, v1, o), pt(u0, v1, o), m, c);
    const g = 0.08 / Math.hypot(Q[0] - P[0], Q[1] - P[1]);
    quad(t0, t1, y0, y1, 0.02, 'liso', NEGRO);
    const m = t0 + (t1 - t0) * 0.5;
    quad(t0 + g, m - g / 2, y0 + 0.08, y1 - 0.08, 0.045, 'vidrio', VID);
    quad(m + g / 2, t1 - g, y0 + 0.08, y1 - 0.08, 0.045, 'vidrio', VID);
    quad(t0 - g, t1 + g, y0 - 0.12, y0, 0.03, 'liso', REPISA);
  }
  const nl = [-0.979, 0.202], nb = [0.151, 0.988];
  for (const i of pisos) {
    const y0 = 3.95 + i * 2.7, y1 = y0 + 1.5;
    for (const t of [0.12, 0.43, 0.74]) oblicua(A, B, nl, t, t + 0.16, y0, y1);
    for (let k = 0; k < 6; k++) {
      const t = 0.05 + k * 0.158;
      oblicua(B, D, nb, t, t + 0.105, y0, y1);
    }
  }
  for (const t of [0.12, 0.43, 0.74]) oblicua(A, B, nl, t, t + 0.16, 1.0, 2.2);
  for (const t of [0.1, 0.42, 0.74]) oblicua(B, D, nb, t, t + 0.12, 1.0, 2.2);

  // ---------- Ground floor ----------
  const zg = C - 0.02;
  ventana('frente', 1.2, 4.4, 0.3, 2.5, zg, {vidrio: VID, marco: NEGRO, nx: 4, ny: 1});
  ventana('frente', 4.9, 8.3, 0.3, 2.5, zg, {vidrio: VIDC, marco: NEGRO, nx: 3, ny: 1});
  // entrance: glazed door behind white bars, sidelight, steps
  caja(9.5, 12.1, 0, 0.12, 1.3, C, 'concreto', 0xa9a59b);
  caja(9.7, 11.9, 0.12, 0.24, 1.65, C, 'concreto', 0xb3afa5);
  ventana('frente', 10.0, 11.6, 0.24, 2.45, zg, {vidrio: 0x3c4346, marco: NEGRO, nx: 2, ny: 1});
  for (let k = 0; k < 9; k++) {
    const x = 10.14 + k * 0.16;
    caja(x, x + 0.045, 0.3, 2.38, zg - 0.08, zg, 'liso', BLANCO);
  }
  caja(12.1, 12.45, 1.2, 1.6, zg - 0.05, zg, 'metal', 0x6d6e6c); // intercom

  // garage gates: black frames with white vertical slats
  for (const [g0, g1] of [[15.0, 18.9], [19.3, 23.0]]) {
    caja(g0, g1, 0, 2.5, zg - 0.08, zg, 'liso', NEGRO);
    const med = (g0 + g1) / 2;
    for (const [h0, h1] of [[g0 + 0.12, med - 0.07], [med + 0.07, g1 - 0.12]]) {
      const n = 10, paso = (h1 - h0) / n;
      for (let k = 0; k < n; k++) {
        const x = h0 + paso * (k + 0.25);
        caja(x, x + paso * 0.5, 0.14, 2.36, zg - 0.12, zg - 0.08, 'liso', BLANCO);
      }
    }
    caja(med - 0.05, med + 0.05, 0, 2.5, zg - 0.14, zg - 0.08, 'liso', NEGRO);
    pano('frente', g0 + 0.75, g0 + 1.2, 1.75, 2.0, zg - 0.135, 'liso', 0xf0f0ea);
  }

  // dark beam with the building name
  caja(7.5, 16.4, 2.5, 3.05, 1.0, C, 'liso', FAJA);
  soffit(7.5, 16.4, 1.0, C, 2.495, FAJA);
  aviso('frente', 10.0, 13.6, 2.58, 2.97, 0.98, 'EDIFICIO FONTANA', {fondo: FAJA, tinta: 0xb5aa8c});

  // street plate at the corner
  pano('frente', 22.95, 23.65, 2.9, 3.15, W - 0.02, 'liso', 0x1f6650);
  // floodlights at the corner
  caja(23.1, 23.35, 3.62, 3.72, W - 0.3, W, 'liso', BLANCO);
  caja(23.8, 24.05, 3.62, 3.72, 3.0, 3.2, 'liso', BLANCO);

  // ---------- Dark overhanging fascia ----------
  const Q = [[0.2, 0.7], [24.15, 0.7], [24.15, 6.55], [22.6, 6.55], [22.6, 9.65], [2.4, 12.72]];
  for (let k = 0; k < Q.length; k++) {
    const p = Q[k], q = Q[(k + 1) % Q.length];
    cuad([p[0], T, p[1]], [q[0], T, q[1]], [q[0], H, q[1]], [p[0], H, p[1]], 'concreto', FAJA);
  }
  const xl = 1.271, R = 12.3;
  for (const [y, c] of [[T, CLARO], [R, 0x77756f]]) {
    cuad([0.2, y, 0.7], [24.15, y, 0.7], [24.15, y, 6.55], [xl, y, 6.55], 'concreto', c);
    cuad([xl, y, 6.55], [22.6, y, 6.55], [22.6, y, 9.65], [2.4, y, 12.72], 'concreto', c);
  }
  // thin metal coping
  caja(0.25, 24.15, H - 0.02, H + 0.05, 0.7, 0.88, 'liso', 0x555b63);
  caja(23.97, 24.15, H - 0.02, H + 0.05, 0.88, 6.55, 'liso', 0x555b63);
  caja(22.42, 22.6, H - 0.02, H + 0.05, 6.55, 9.6, 'liso', 0x555b63);

  // ---------- Rooftop volume with a gabled roof ----------
  const x0 = 8, x1 = 17, z0 = 4.5, zm = 6.6, z1 = 9.3, e = 13.9, c = 15.0;
  pano('frente', x0, x1, R, e, z0, 'concreto', CLARO);
  pano('fondo', x0, x1, R, e, z1, 'concreto', CLARO);
  for (const x of [x0, x1]) {
    cuad([x, R, z0], [x, R, zm], [x, c, zm], [x, e, z0], 'concreto', CLARO);
    cuad([x, R, zm], [x, R, z1], [x, e, z1], [x, c, zm], 'concreto', CLARO);
  }
  const r0 = x0 - 0.3, r1 = x1 + 0.3, za = z0 - 0.3, zb = z1 + 0.3;
  const ya = e - 0.1, yb = e - 0.07, yc = c + 0.06;
  inclinado(r0, r1, ya, za, yc, zm, 'concreto', 0x7d7b75);
  inclinado(r0, r1, yc, zm, yb, zb, 'concreto', 0x7d7b75);
  for (const x of [r0, r1]) {
    cuad([x, ya - 0.2, za], [x, yc - 0.2, zm], [x, yc, zm], [x, ya, za], 'liso', 0xc9c8c1);
    cuad([x, yc - 0.2, zm], [x, yb - 0.2, zb], [x, yb, zb], [x, yc, zm], 'liso', 0xc9c8c1);
  }
  pano('frente', r0, r1, ya - 0.2, ya, za, 'liso', 0xc9c8c1);
  pano('fondo', r0, r1, yb - 0.2, yb, zb, 'liso', 0xc9c8c1);
  ventana('der', 6.9, 8.6, 12.8, 13.6, x1, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  rejilla(x0 + 0.5, x1 - 0.5, 12.8, 13.6, 3, 1, (a, b, y0, y1) =>
    ventana('frente', a, b, y0, y1, z0, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1}),
    {margenX: 0.4, margenY: 0.02});
  // small dark roof box near the corner
  caja(18.6, 21.4, R, 12.95, 3.2, 5.2, 'concreto', 0x3a3e45);
}
