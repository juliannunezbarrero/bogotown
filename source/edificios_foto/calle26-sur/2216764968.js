export const medidas = { ancho: 28.4, fondo: 14.5, alto: 34.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5a3e, LADC = 0xa8674a, LADO = 0x70483a, ROJO = 0x7b2933, ROJO2 = 0x5f1d27;
  const MARCO = 0x3b302a, PIEDRA = 0xb8ae9b, CONC = 0x55504a, OSC = 0x2a2725;
  const VID = [0x46545f, 0xb4b8bb, 0x5a6871, 0xc6c7c4, 0x3a4650, 0x98a0a5, 0x6b7880];
  const vid = (i, k) => VID[(i * 5 + k * 3 + ((i * k) % 4)) % VID.length];
  const G = 2.9, H = 2.5, N = 11, T = G + H * N;
  const F = i => G + H * i;
  const W0 = 0.95, W1 = 2.3;

  // Window on any vertical wall from P to Q (left to right seen from outside)
  const vob = (P, Q, y0, y1, cortes, color) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.hypot(dx, dz);
    const nx = dz / L, nz = -dx / L;
    const pt = (s, o, y) => [P[0] + dx * s / L + nx * o, y, P[1] + dz * s / L + nz * o];
    const q = (s0, s1, a, b, o, m, c) =>
      cuad(pt(s0, o, a), pt(s1, o, a), pt(s1, o, b), pt(s0, o, b), m, c);
    q(0, L, y0, y1, 0.025, 'metal', MARCO);
    for (let k = 0; k < cortes.length - 1; k++) {
      q(cortes[k] * L + 0.035, cortes[k + 1] * L - 0.035, y0 + 0.06, y1 - 0.06, 0.05, 'vidrio', color);
    }
  };
  const lerp = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
  // Extruded open four-point plan
  const prisma = (P, y0, y1, m, c, tapas) => {
    for (let k = 0; k < 3; k++) {
      const a = P[k], b = P[k + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
    if (tapas) for (const y of [y0, y1]) {
      cuad([P[0][0], y, P[0][1]], [P[1][0], y, P[1][1]], [P[2][0], y, P[2][1]], [P[3][0], y, P[3][1]], 'liso', MARCO);
    }
  };

  // ---------- MAIN VOLUMES ----------
  caja(0.6, 11.2, 0, T, 4.4, 14.0, 'ladrillo', LADO);
  caja(19.2, 27.7, 0, T, 4.4, 14.0, 'ladrillo', LADO);
  caja(11.0, 19.4, 0, T, 2.2, 12.9, 'ladrillo', LAD);
  caja(1.6, 11.0, G, T, 1.0, 4.5, 'ladrillo', LAD);
  caja(19.4, 27.0, G, T, 1.0, 4.5, 'ladrillo', LAD);
  // brick piers
  caja(4.3, 6.0, G, T + 0.3, 0.7, 1.0, 'ladrillo', LADC);
  caja(23.2, 24.3, G, T + 0.3, 0.7, 1.0, 'ladrillo', LADC);

  // ---------- CENTRAL RECESS WITH OBLIQUE WALLS ----------
  const A = [11.0, 0.7], B = [13.0, 2.2], C = [15.0, 2.2], D = [15.6, 1.5], E = [17.0, 1.5], K = [19.4, 0.7];
  const muro = (P, Q, y0, y1, c) =>
    cuad([P[0], y0, P[1]], [Q[0], y0, Q[1]], [Q[0], y1, Q[1]], [P[0], y1, P[1]], 'ladrillo', c);
  muro(A, B, G, T, LAD);
  muro(C, D, G, T, LADO);
  muro(D, E, G, T, LADC);
  muro(E, K, G, T, LAD);
  for (const y of [G, T]) {
    cuad([11, y, 0.7], [12, y, 1.45], [13, y, 2.2], [11, y, 2.2], 'concreto', CONC);
    cuad([15, y, 2.2], [15.6, y, 1.5], [17, y, 1.5], [17, y, 2.2], 'concreto', CONC);
    cuad([17, y, 1.5], [19.4, y, 0.7], [19.4, y, 2.2], [17, y, 2.2], 'concreto', CONC);
  }
  // downpipe beside the right red bay
  caja(19.24, 19.36, 0, T, 0.6, 0.78, 'metal', OSC);

  // ---------- CORNER BAYS ----------
  const ext = [[1.6, 1.0], [2.0, 0.38], [4.2, 0.38], [4.3, 0.7]];
  const int = [[1.7, 1.02], [2.1, 0.48], [4.12, 0.48], [4.3, 0.76]];
  const esp = P => P.map(p => [28.6 - p[0], p[1]]).reverse();
  const esquinas = [[ext, int, false], [esp(ext), esp(int), true]];
  esquinas.forEach(([X, I, der], e) => {
    prisma(I, G, T, 'ladrillo', LAD, false);
    for (let i = 0; i <= N; i++) {
      const y0 = i === 0 ? G : F(i - 1) + W1;
      const y1 = i === N ? T + 0.3 : F(i) + W0;
      prisma(X, y0, y1, 'ladrillo', i % 2 ? LAD : LADC, true);
      if (i < N) {
        const c = vid(i, e + 1);
        const a = F(i) + W0, b = F(i) + W1;
        vob(I[0], I[1], a, b, [0, 1], der ? c : 0xaab2b6);
        vob(I[1], I[2], a, b, der ? [0, 0.14, 0.28, 1] : [0, 0.72, 0.86, 1], c);
        vob(I[2], I[3], a, b, [0, 1], der ? 0xaab2b6 : c);
      }
    }
  });
  aviso('frente', 2.75, 3.55, F(3) + 1.2, F(3) + 1.85, 0.4, 'SE VENDE', {fondo: 0xf2f2f0, tinta: 0xc02030});

  // ---------- RED METAL BAYS ----------
  [[7.2, 11.0], [19.4, 22.2]].forEach(([x0, x1], e) => {
    caja(x0 + 0.07, x1 - 0.07, G, T, 0.22, 1.0, 'liso', MARCO);
    for (let i = 0; i <= N; i++) {
      const y0 = i === 0 ? G - 0.1 : F(i - 1) + W1;
      const y1 = i === N ? T + 0.1 : F(i) + W0;
      caja(x0, x1, y0, y1, 0.1, 1.05, 'liso', ROJO);
      const n = e ? 11 : 15;
      for (let k = 1; k < n; k++) {
        const x = x0 + (x1 - x0) * k / n;
        pano('frente', x - 0.018, x + 0.018, y0 + 0.03, y1 - 0.05, 0.085, 'liso', ROJO2);
      }
      pano('frente', x0, x1, y1 - 0.05, y1, 0.08, 'metal', MARCO);
      if (i < N) {
        const c = vid(i, e + 3), a = F(i) + W0, b = F(i) + W1;
        vob([x0 + 0.07, 0.22], [x1 - 0.07, 0.22], a, b, [0, 0.13, 0.23, 0.77, 0.87, 1], c);
        vob([x0 + 0.07, 0.98], [x0 + 0.07, 0.22], a, b, [0, 1], c);
        vob([x1 - 0.07, 0.22], [x1 - 0.07, 0.98], a, b, [0, 1], c);
      }
    }
    caja(x0 - 0.05, x1 + 0.05, T + 0.1, T + 0.55, 0.08, 1.2, 'concreto', CONC);
    baranda('frente', x0 + 0.1, x1 - 0.1, T + 0.55, 0.6, {alto: 0.8, color: 0x8b8d8e, cada: 0.4});
  });
  aviso('frente', 8.85, 9.65, F(3) + 1.2, F(3) + 1.85, 0.14, 'SE VENDE', {fondo: 0xf2f2f0, tinta: 0xc02030});

  // ---------- SMALL WINDOWS, RECESS, SIDES AND BACK ----------
  for (let i = 0; i < N; i++) {
    const y = F(i);
    ventana('frente', 6.12, 7.1, y + 1.5, y + 2.2, 1.0, {vidrio: 0x46535c, marco: MARCO});
    ventana('frente', 22.3, 23.1, y + 1.5, y + 2.2, 1.0, {vidrio: 0x46535c, marco: MARCO});
    // central recess
    vob(lerp(A, B, 0.22), lerp(A, B, 0.62), y + 1.5, y + 2.15, [0, 0.5, 1], 0x59656c);
    ventana('frente', 13.15, 14.35, y + 0.7, y + 2.25, 2.2, {vidrio: vid(i, 2), marco: MARCO, nx: 2});
    vob(lerp(C, D, 0.15), D, y + 1.55, y + 2.2, [0, 1], 0x515d65);
    vob(D, lerp(D, E, 0.88), y + 1.55, y + 2.2, [0, 0.5, 1], vid(i, 5));
    vob(lerp(E, K, 0.42), lerp(E, K, 0.72), y + 1.5, y + 2.15, [0, 1], 0x4b575f);
    // slab lines
    if (i > 0) {
      const l = 0.035;
      cuad([11, y - l, 0.67], [13, y - l, 2.17], [13, y + l, 2.17], [11, y + l, 0.67], 'liso', 0x55362b);
      pano('frente', 13, 15, y - l, y + l, 2.17, 'liso', 0x55362b);
      pano('frente', 15.6, 17, y - l, y + l, 1.47, 'liso', 0x55362b);
      cuad([17, y - l, 1.47], [19.4, y - l, 0.67], [19.4, y + l, 0.67], [17, y + l, 1.47], 'liso', 0x55362b);
    }
    // toothed brick corner
    for (let k = 0; k < 4; k++) {
      caja(15.55, 15.72, y + 0.12 + k * 0.34, y + 0.28 + k * 0.34, 1.45, 1.6, 'ladrillo', 0x7d4632);
    }
    // front-facing windows in the set-back side wings
    ventana('frente', 0.72, 1.52, y + 0.75, y + W1, 4.4, {vidrio: vid(i, 4), marco: MARCO});
    ventana('frente', 27.06, 27.62, y + 0.75, y + W1, 4.4, {vidrio: vid(i, 6), marco: MARCO});
    // side bay windows
    ventana('izq', 10.1, 12.3, y + W0, y + W1, 0.22, {vidrio: vid(i, 1), marco: MARCO, nx: 2});
    ventana('der', 8.1, 10.3, y + W0, y + W1, 28.08, {vidrio: vid(i, 3), marco: MARCO, nx: 2});
    // back
    [[1.6, 3.8], [5.0, 6.0], [7.4, 9.9], [20.3, 22.6], [23.7, 24.5], [25.3, 27.1]].forEach(([a, b], k) =>
      ventana('fondo', a, b, y + (b - a < 1.2 ? 1.4 : W0), y + W1, 14.0,
        {vidrio: vid(i, k + 1), marco: MARCO, nx: b - a < 1.2 ? 1 : 3}));
    ventana('fondo', 12.4, 13.6, y + 1.3, y + W1, 12.9, {vidrio: 0x515d65, marco: MARCO});
    ventana('fondo', 16.8, 18.0, y + 1.3, y + W1, 12.9, {vidrio: 0x515d65, marco: MARCO});
  }
  caja(0.22, 0.65, G, T, 10.0, 12.4, 'ladrillo', LADO);
  caja(27.65, 28.08, G, T, 8.0, 10.4, 'ladrillo', LADO);
  for (let i = 0; i <= N; i++) {
    const y0 = i === 0 ? G : F(i - 1) + W1, y1 = i === N ? T + 0.2 : F(i) + W0;
    caja(0.1, 0.65, y0, y1, 9.95, 12.45, 'ladrillo', LAD);
    caja(27.65, 28.2, y0, y1, 7.95, 10.45, 'ladrillo', LAD);
  }
  caja(0.5, 0.62, 0, T, 4.6, 4.72, 'metal', OSC);

  // ---------- GROUND FLOOR ----------
  caja(1.9, 11.0, 0, G, 1.1, 4.5, 'liso', PIEDRA);
  caja(19.4, 26.8, 0, G, 1.1, 4.5, 'liso', PIEDRA);
  caja(11.0, 19.4, 0, G, 1.7, 2.3, 'liso', PIEDRA);
  // dark red band below the brickwork
  caja(1.55, 7.2, G - 0.2, G + 0.12, 0.62, 1.2, 'liso', ROJO2);
  caja(22.2, 27.05, G - 0.2, G + 0.12, 0.62, 1.2, 'liso', ROJO2);
  caja(1.55, 1.9, G - 0.2, G + 0.12, 1.2, 4.45, 'liso', ROJO2);
  caja(26.7, 27.05, G - 0.2, G + 0.12, 1.2, 4.45, 'liso', ROJO2);
  // roller shutter
  caja(2.45, 4.0, 0, 2.5, 1.04, 1.12, 'metal', 0x4a3a32);
  for (let k = 1; k < 13; k++) pano('frente', 2.5, 3.95, k * 0.19, k * 0.19 + 0.035, 1.025, 'metal', 0x2f2521);
  // pizza poster
  caja(4.15, 5.65, 0.65, 2.65, 1.02, 1.12, 'liso', 0x5a2018);
  aviso('frente', 4.2, 5.6, 2.2, 2.6, 1.0, 'Domicilios Gratis', {fondo: 0xa92a1c, tinta: 0xf5d04a});
  aviso('frente', 4.2, 5.6, 1.35, 2.2, 1.0, 'PIZZA', {fondo: 0x231613, tinta: 0xf0b040});
  aviso('frente', 4.2, 5.6, 0.7, 1.35, 1.0, 'A DOMICILIO', {fondo: 0xb7371f, tinta: 0xffffff});
  pano('frente', 4.7, 5.05, 0.12, 0.5, 1.08, 'liso', 0xe4e4e0);
  // large shop window
  ventana('frente', 5.95, 9.6, 0.7, 2.7, 1.1, {vidrio: 0x39434a, marco: 0x4b4238, nx: 2});
  pano('frente', 9.05, 9.4, 0.15, 0.55, 1.08, 'metal', 0x8d9294);
  // small shop
  caja(9.95, 10.9, 0, 2.6, 1.05, 1.12, 'liso', OSC);
  ventana('frente', 10.0, 10.85, 0.05, 2.55, 1.05, {vidrio: 0x4b3a35, marco: OSC, nx: 2});
  pano('frente', 10.05, 10.4, 0.2, 1.3, 0.98, 'liso', 0xa93a36);
  // barred shop entrance
  const reja = (x0, x1, y1, n) => {
    pano('frente', x0, x1, 0, y1, 1.67, 'vidrio', 0x3a3530);
    for (let k = 0; k <= n; k++) {
      const x = x0 + 0.03 + (x1 - x0 - 0.06) * k / n;
      caja(x - 0.02, x + 0.02, 0, y1, 1.61, 1.7, 'metal', OSC);
    }
    for (const y of [0.05, y1 / 2, y1 - 0.05]) caja(x0, x1, y - 0.03, y + 0.03, 1.6, 1.7, 'metal', OSC);
  };
  reja(11.15, 13.0, 2.25, 13);
  aviso('frente', 11.15, 13.0, 2.3, 2.7, 1.64, 'TIENDA', {fondo: 0xe6e3cf, tinta: 0x3f7a35});
  aviso('frente', 13.05, 13.35, 0.7, 2.1, 1.64, 'MINUTOS', {fondo: 0xe8dfdc, tinta: 0xb03038});
  ventana('frente', 13.45, 15.0, 0.8, 2.65, 1.7, {vidrio: 0x3b454b, marco: MARCO});
  aviso('frente', 13.5, 14.95, 1.15, 2.3, 1.6, 'SE VENDE', {fondo: 0xf4f4f2, tinta: 0xd0202c});
  caja(15.2, 16.5, 0, 2.65, 1.63, 1.72, 'metal', 0x6b6863);
  for (let k = 1; k < 9; k++) pano('frente', 15.2 + k * 0.144, 15.23 + k * 0.144, 0.05, 2.6, 1.61, 'metal', 0x46433f);
  ventana('frente', 16.9, 19.1, 0.75, 2.65, 1.7, {vidrio: 0x434d52, marco: 0x4b4238, nx: 2});
  // weathered concrete planters above the entrances
  caja(11.05, 13.3, G - 0.1, G + 0.5, 1.15, 2.25, 'concreto', CONC);
  caja(15.0, 19.2, G - 0.1, G + 0.5, 1.15, 2.25, 'concreto', CONC);
  caja(11.0, 19.4, G - 0.12, G, 1.3, 2.25, 'concreto', 0x6a645b);
  // right-hand door and pharmacy
  ventana('frente', 19.7, 20.8, 0.05, 2.5, 1.1, {vidrio: 0x89968f, marco: 0x9a9a94, nx: 2});
  aviso('frente', 19.8, 20.2, 1.3, 1.8, 1.0, 'ABIERTO', {fondo: 0x2f7d4d, tinta: 0xffffff});
  aviso('frente', 21.6, 26.0, 2.2, 2.68, 1.02, 'Cruz Verde +', {fondo: 0x1f4b37, tinta: 0xffffff});
  ventana('frente', 21.7, 24.2, 0.55, 2.15, 1.1, {vidrio: 0x59686a, marco: 0x8a8d8a, nx: 2});
  ventana('frente', 24.4, 25.9, 0.05, 2.15, 1.1, {vidrio: 0x65757a, marco: 0x8a8d8a, nx: 2});
  // side and rear ground openings
  ventana('izq', 1.7, 4.0, 0.5, 2.5, 1.9, {vidrio: 0x353d41, marco: MARCO, nx: 2});
  ventana('der', 1.7, 4.0, 0.5, 2.5, 26.8, {vidrio: 0x353d41, marco: MARCO, nx: 2});
  ventana('frente', 0.7, 1.8, 0.2, 2.5, 4.4, {vidrio: 0x353d41, marco: MARCO});
  ventana('izq', 6.0, 8.0, 0.9, 2.4, 0.6, {vidrio: 0x454f54, marco: MARCO, nx: 2});
  ventana('fondo', 2.0, 4.0, 0.9, 2.4, 14.0, {vidrio: 0x454f54, marco: MARCO, nx: 2});
  ventana('fondo', 23.0, 25.0, 0.9, 2.4, 14.0, {vidrio: 0x454f54, marco: MARCO, nx: 2});
  caja(14.6, 15.7, 0, 2.2, 12.85, 12.97, 'metal', 0x4a4540);

  // ---------- ROOF ----------
  techo(0.6, 11.2, 4.4, 14.0, T + 0.02, 'concreto', 0x77736c);
  techo(19.2, 27.7, 4.4, 14.0, T + 0.02, 'concreto', 0x77736c);
  techo(11.0, 19.4, 2.2, 12.9, T + 0.02, 'concreto', 0x77736c);
  const PY = T + 0.55;
  const pret = (x0, x1, z0, z1) => caja(x0, x1, T, PY, z0, z1, 'ladrillo', LAD);
  pret(0.6, 0.8, 4.4, 14.0);
  pret(27.5, 27.7, 4.4, 14.0);
  pret(0.8, 11.2, 13.8, 14.0);
  pret(19.2, 27.5, 13.8, 14.0);
  pret(11.0, 19.4, 12.7, 12.9);
  pret(0.8, 1.8, 4.4, 4.6);
  pret(26.8, 27.5, 4.4, 4.6);
  pret(13.0, 15.0, 2.2, 2.4);
  pret(15.6, 17.0, 1.5, 1.7);
  pret(6.0, 7.2, 1.0, 1.2);
  pret(22.2, 23.2, 1.0, 1.2);
  // glazed penthouses with dark overhanging roofs
  const atico = (x0, x1, z0, z1, h) => {
    caja(x0, x1, T, T + h, z0, z1, 'liso', 0x4a423c);
    const a = T + 0.4, b = T + h - 0.1;
    vob([x0, z0], [x1, z0], a, b, [0, 0.2, 0.4, 0.6, 0.8, 1], 0x8c9ba3);
    vob([x0, z1], [x0, z0], a, b, [0, 0.33, 0.67, 1], 0x7f9098);
    vob([x1, z0], [x1, z1], a, b, [0, 0.33, 0.67, 1], 0x7f9098);
    caja(x0 - 0.25, x1 + 0.25, T + h, T + h + 0.18, z0 - 0.35, z1 + 0.2, 'metal', 0x393633);
  };
  atico(1.9, 6.1, 1.05, 5.4, 2.3);
  atico(23.0, 26.7, 1.05, 5.4, 2.3);
  atico(16.2, 21.6, 2.6, 6.0, 2.1);
  // set-back top floor, stair and tank block
  caja(4.0, 24.4, T, T + 2.3, 6.0, 11.6, 'ladrillo', LAD);
  caja(3.8, 24.6, T + 2.3, T + 2.45, 5.8, 11.8, 'concreto', CONC);
  rejilla(4.6, 23.8, T + 0.8, T + 2.0, 6, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 11.6, {vidrio: 0x66747c, marco: MARCO, nx: 2}), {margenX: 0.6, margenY: 0});
  ventana('frente', 7.4, 10.6, T + 0.4, T + 2.0, 6.0, {vidrio: 0x66747c, marco: MARCO, nx: 3});
  caja(12.6, 16.8, T + 2.4, 34.5, 7.4, 10.8, 'ladrillo', LADO);
  caja(12.5, 16.9, 34.4, 34.6, 7.3, 10.9, 'concreto', CONC);
  // solar panel
  caja(8.2, 10.6, T + 2.4, T + 3.1, 8.1, 8.2, 'metal', 0x8b8d8e);
  inclinado(8.0, 10.8, T + 2.45, 6.6, T + 3.1, 8.15, 'metal', 0x8d93a3);
}
