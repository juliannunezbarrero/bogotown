export const medidas = { ancho: 86.2, fondo: 61.9, alto: 26.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CLARO = 0xa39b94, JUNTA = 0x7f7873, OSC = 0x5d5558, BASE = 0x4a4042, JBASE = 0x342d2f;
  const MARCO = 0x8f8175, CAJON = 0x94887f, VID = 0x93a6b6, VBAJO = 0x2f3841, SOF = 0xb9b3aa, NEGRO = 0x17181b;
  const Y0 = 7.2, YR = 8.5, PISO = 3.65, H = 24.2, RY = 23.5, COL = 1.3;

  // Local frame of a wall A->B, left to right as seen from outside
  function muro(A, B) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L;
    const P = (u, y, d) => [A[0] + dx * u + dz * d, y, A[1] + dz * u - dx * d];
    const W = { L, P };
    W.q = (u0, u1, y0, y1, d, m, c) => cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, c);
    W.h = (u0, u1, d0, d1, y, m, c) => cuad(P(u0, y, d0), P(u1, y, d0), P(u1, y, d1), P(u0, y, d1), m, c);
    W.v = (u, d0, d1, y0, y1, m, c) => cuad(P(u, y0, d0), P(u, y0, d1), P(u, y1, d1), P(u, y1, d0), m, c);
    W.trazo = (x0, y0, x1, y1, t, d, m, c) => {
      const l = Math.hypot(x1 - x0, y1 - y0), a = -(y1 - y0) / l * t / 2, b = (x1 - x0) / l * t / 2;
      cuad(P(x0 - a, y0 - b, d), P(x1 - a, y1 - b, d), P(x1 + a, y1 + b, d), P(x0 + a, y0 + b, d), m, c);
    };
    W.prisma = (u0, u1, y0, y1, d0, d1, m, c) => {
      W.q(u0, u1, y0, y1, d1, m, c);
      W.v(u0, d0, d1, y0, y1, m, c); W.v(u1, d0, d1, y0, y1, m, c);
      W.h(u0, u1, d0, d1, y0, m, c); W.h(u0, u1, d0, d1, y1, m, c);
    };
    // Hollow projecting frame with recessed glass
    W.marco = (u0, u1, y0, y1, d0, d1, dg, t, ty, col, vid) => {
      W.q(u0 + t, u1 - t, y0 + ty, y1 - t, dg, 'vidrio', vid);
      W.q(u0, u0 + t, y0, y1, d1, 'liso', col);
      W.q(u1 - t, u1, y0, y1, d1, 'liso', col);
      W.q(u0 + t, u1 - t, y1 - t, y1, d1, 'liso', col);
      W.q(u0 + t, u1 - t, y0, y0 + ty, d1, 'liso', col);
      W.v(u0, d0, d1, y0, y1, 'liso', col); W.v(u1, d0, d1, y0, y1, 'liso', col);
      W.h(u0, u1, d0, d1, y0, 'liso', col); W.h(u0, u1, d0, d1, y1, 'liso', col);
      W.v(u0 + t, dg, d1, y0 + ty, y1 - t, 'liso', col); W.v(u1 - t, dg, d1, y0 + ty, y1 - t, 'liso', col);
      W.h(u0 + t, u1 - t, dg, d1, y0 + ty, 'liso', col); W.h(u0 + t, u1 - t, dg, d1, y1 - t, 'liso', col);
    };
    return W;
  }

  // Upper facade: light bands, recessed dark strips, windows and projecting boxes
  function fachada(A, B, grupos) {
    const W = muro(A, B), YT = YR + 4 * PISO, R = -0.18, G = -0.5;
    const banda = (a, b) => {
      if (b - a < 0.02) return;
      W.q(a, b, YR, YT, 0, 'liso', CLARO);
      for (let k = 1; k < 16; k++) {
        const y = YR + k * PISO / 4;
        W.q(a, b, y - 0.015, y + 0.015, 0.012, 'liso', JUNTA);
      }
    };
    W.q(0, W.L, Y0, YR, 0, 'liso', CLARO);
    W.q(0, W.L, YT, H, 0, 'liso', CLARO);
    W.q(0, W.L, Y0, Y0 + 0.14, 0.015, 'liso', 0x2b2728);
    W.q(0, W.L, YR - 0.6, YR - 0.57, 0.012, 'liso', JUNTA);
    W.h(0, W.L, -0.3, 0, H, 'liso', CLARO);
    let prev = 0;
    for (const [u0, cols, filas] of grupos) {
      const u1 = u0 + cols * COL;
      banda(prev, u0); prev = u1;
      W.v(u0, R, 0, YR, YT, 'liso', CLARO); W.v(u1, R, 0, YR, YT, 'liso', CLARO);
      W.h(u0, u1, R, 0, YR, 'liso', CLARO); W.h(u0, u1, R, 0, YT, 'liso', CLARO);
      for (let r = 0; r < 4; r++) {
        const y = YT - (r + 1) * PISO, a = y + 0.5, b = y + 3.15;
        W.q(u0, u1, y, a, R, 'liso', OSC);
        W.q(u0, u1, b, y + PISO, R, 'liso', OSC);
        let c = 0;
        for (const t of filas[r]) {
          const x = u0 + c * COL;
          if (t === 'B') {
            W.marco(x - 0.04, x + 2 * COL + 0.04, y + 0.15, y + 3.5, R, 0.8, 0.3, 0.2, 0.2, CAJON, VID);
            c += 2;
          } else {
            const p = x + 0.19, s = x + COL - 0.19;
            W.q(x, p, a, b, R, 'liso', OSC); W.q(s, x + COL, a, b, R, 'liso', OSC);
            W.q(p, s, a, b, G, 'vidrio', VID);
            W.v(p, G, R, a, b, 'liso', 0x3d383a); W.v(s, G, R, a, b, 'liso', 0x3d383a);
            W.h(p, s, G, R, a, 'liso', 0x3d383a); W.h(p, s, G, R, b, 'liso', 0x3d383a);
            c += 1;
          }
        }
      }
    }
    banda(prev, W.L);
    return W;
  }

  // Plan points
  const A = [7.3, 1.48], B = [0.95, 31.6], P = [43.6, 0.8], P2 = [43.6, 3.41], Q = [54, 0.61], Q2 = [54, 3.2];
  const C = [85.3, 0.02], D = [85.3, 14.1], E = [82.7, 14.1], F = [82.7, 24.1], G = [69, 23.5], HH = [68.4, 32.9];
  const I = [63.2, 61.6], J = [33.7, 59.2], K = [0.4, 56.7], L = [4.8, 32.9];
  const A2 = [9.4, 4.1], B2 = [3.5, 32.1], C2 = [82.7, 2.62];

  // Upper facades
  fachada(A, P, [
    [2.8, 3, ['Bw', 'www', 'wB', 'Bw']],
    [8.2, 4, ['wwww', 'wBw', 'wwww', 'wwB']],
    [14.9, 4, ['Bww', 'wwB', 'Bww', 'wwww']],
    [21.6, 4, ['Bww', 'wwww', 'Bww', 'wwB']],
    [28.3, 3, ['Bw', 'wB', 'Bw', 'www']]
  ]);
  fachada(P, P2, [[0.65, 1, ['w', 'w', 'w', 'w']]]);
  fachada(Q2, Q, [[0.65, 1, ['w', 'w', 'w', 'w']]]);
  fachada(Q, C, [
    [3.0, 4, ['wwB', 'Bww', 'wwww', 'Bww']],
    [9.7, 4, ['Bww', 'wwww', 'wwB', 'Bww']],
    [16.4, 4, ['wwB', 'Bww', 'wwB', 'wwww']],
    [23.1, 3, ['www', 'Bw', 'wB', 'Bw']]
  ]);
  fachada(C, D, [
    [3.0, 3, ['www', 'wB', 'Bw', 'wB']],
    [8.4, 3, ['Bw', 'www', 'wB', 'www']]
  ]);
  const izq = fachada(B, A, [
    [0.6, 4, ['Bww', 'wwB', 'Bww', 'wwww']],
    [7.2, 4, ['wwB', 'wwww', 'wwB', 'Bww']],
    [13.9, 4, ['wwww', 'Bww', 'wwB', 'Bww']],
    [20.6, 3, ['Bw', 'www', 'www', 'wB']]
  ]);
  muro(D, E).q(0, 2.6, Y0, H, 0, 'liso', CLARO);
  const LB = muro(L, B); LB.q(0, LB.L, Y0, H, 0, 'liso', CLARO);

  // Soffits of the overhang
  const plano = (y, c, m, ...p) => cuad(...p.map(a => [a[0], y, a[1]]), m, c);
  plano(Y0, SOF, 'liso', A, P, P2, A2);
  plano(Y0, SOF, 'liso', B, A, A2, B2);
  plano(Y0, SOF, 'liso', Q, C, C2, Q2);
  plano(Y0, SOF, 'liso', C, D, E, C2);
  plano(Y0, SOF, 'liso', B, B2, L, [(B[0] + L[0]) / 2, (B[1] + L[1]) / 2]);

  // Roof
  const RC = 0x8b8984;
  const roof = (...p) => plano(RY, RC, 'concreto', ...p);
  roof(B, A, P, [43.6, 32.9]);
  roof(B, L, [24, 32.9], [43.6, 32.9]);
  roof(P2, Q2, [54, 32.9], [43.6, 32.9]);
  roof(Q, C, D, [54, 14.1]);
  roof([54, 14.1], E, F, G);
  roof([54, 14.1], G, HH, [54, 32.9]);
  roof(L, [33.7, 32.9], J, K);
  roof([33.7, 32.9], HH, I, J);
  caja(46, 52, 0, RY + 0.05, 8, 22, 'concreto', OSC);
  caja(44, 54, RY, 26.6, 12, 20, 'liso', 0x8f8983);
  caja(18, 27, RY, 26.2, 16, 22, 'liso', 0x8f8983);
  caja(62, 67, RY, 26.2, 15, 21, 'liso', 0x8f8983);
  caja(28, 46, RY, 24.3, 36, 48, 'metal', 0x8a8f93);
  techo(28.4, 45.6, 36.4, 47.6, 24.33, 'vidrio', 0x7d95a3);
  for (let i = 0; i < 5; i++) {
    caja(12 + i * 5, 14.6 + i * 5, RY, 25, 50, 52.2, 'metal', 0xa7aaab);
    caja(69 + i * 2.6, 70.8 + i * 2.6, RY, 24.9, 17, 19, 'metal', 0xa7aaab);
  }

  // Rear and hidden side walls: same storey rhythm, simplified
  for (const [a, b] of [[E, F], [F, G], [G, HH], [HH, I], [I, J], [J, K], [K, L]]) {
    const W = muro(a, b);
    W.q(0, W.L, 0, Y0, 0, 'liso', BASE);
    W.q(0, W.L, Y0, H, 0, 'liso', CLARO);
    W.h(0, W.L, -0.3, 0, H, 'liso', CLARO);
    const n = Math.floor((W.L - 1.5) / 3.6), s = W.L / n;
    for (let r = 0; r < 4; r++) for (let i = 0; i < n; i++) {
      const u = (i + 0.5) * s, y = YR + r * PISO;
      W.q(u - 0.95, u + 0.95, y + 0.5, y + 3.1, 0.03, 'vidrio', VID);
    }
    for (let i = 1; i < n; i += 2) W.q((i + 0.5) * s - 1.2, (i + 0.5) * s + 1.2, 3.8, 6, 0.03, 'vidrio', VBAJO);
  }
  const LB2 = muro(L, B2); LB2.q(0, LB2.L, 0, Y0, 0, 'liso', BASE);

  // Ground floors, double height
  const juntas = (W, a, b) => { for (let k = 1; k < 9; k++) W.q(a, b, k * 0.8 - 0.015, k * 0.8 + 0.015, 0.012, 'liso', JBASE); };
  const vitrina = (W, u, w, vid) => {
    W.marco(u, u + w, 0, 6.6, 0, 0.28, 0.06, 0.28, 0.12, MARCO, vid);
    W.q(u + 0.28, u + w - 0.28, 3.55, 3.65, 0.1, 'metal', 0x24262a);
    W.q(u + w / 2 - 0.03, u + w / 2 + 0.03, 0.12, 6.32, 0.09, 'metal', 0x24262a);
  };
  const FB = muro(A2, C2), uP = 34.2, uQ = 44.6;
  FB.q(0, uP, 0, Y0, 0, 'liso', BASE); juntas(FB, 0, uP);
  FB.q(uQ, FB.L, 0, Y0, 0, 'liso', BASE); juntas(FB, uQ, FB.L);
  for (let i = 0; i < 6; i++) vitrina(FB, 0.9 + i * 5.5, 4.4, VBAJO);
  for (let i = 0; i < 5; i++) vitrina(FB, uQ + 1.6 + i * 5.5, 4.4, i === 4 ? NEGRO : VBAJO);
  const zb = x => 4.1 - (x - 9.4) * 1.48 / 73.3;

  // Mercedes door by the left corner
  FB.q(1.7, 4.6, 0.12, 3.5, 0.12, 'vidrio', 0x1f262d);
  FB.q(1.3, 5.0, 3.7, 4.5, 0.12, 'liso', 0x20262c);
  aviso('frente', 10.9, 14.2, 3.8, 4.4, zb(10.9) - 0.2, 'Mercedes-Benz', { fondo: 0x20262c, tinta: 0xe6e8ea });

  // Subaru band over the two bays next to the entrance
  FB.prisma(22.7, 33.1, 3.75, 4.75, 0, 0.42, 'metal', 0x9a9fa3);
  for (let k = 1; k < 6; k++) FB.q(22.7, 33.1, 3.75 + k * 0.166, 3.78 + k * 0.166, 0.43, 'metal', 0x73787c);
  aviso('frente', 35.2, 39.0, 3.9, 4.6, zb(37) - 0.5, 'SUBARU', { fondo: 0x9a9fa3, tinta: 0x1b2a5c });

  // Light band on the first two shops of the right wing
  FB.prisma(uQ + 1.4, uQ + 11.7, 3.9, 4.8, 0, 0.4, 'metal', 0xb4b7b8);
  // Mac Center and iPhone panel
  aviso('frente', 72.0, 75.6, 3.9, 4.8, zb(72) - 0.18, 'Mac Center', { fondo: 0x2f3841, tinta: 0xd6f2dc });
  FB.q(uQ + 23.88, uQ + 27.72, 0.12, 6.32, 0.14, 'liso', NEGRO);
  aviso('frente', 77.9, 81.5, 5.5, 6.1, zb(77.9) - 0.19, 'iPhone 16 Pro', { fondo: NEGRO, tinta: 0xf2f2f2 });
  aviso('frente', 78.1, 81.3, 2.0, 3.6, zb(78.1) - 0.19, 'PRO', { fondo: NEGRO, tinta: 0xffc9a0 });
  FB.prisma(uQ + 23.88 + 1.75, uQ + 23.88 + 2.1, 0.6, 5.2, 0.14, 0.24, 'metal', 0xa08d7c);

  // Central recess: dark wall, big windows and green wall
  FB.q(uP, uQ, Y0, H, 0, 'liso', OSC);
  FB.h(uP, uQ, -0.3, 0, H, 'liso', OSC);
  FB.q(uP, uP + 1.4, 0, Y0, 0, 'liso', BASE);
  FB.q(uQ - 1, uQ, 0, Y0, 0, 'liso', BASE);
  FB.q(uP + 1.4, uQ - 1, 3.7, Y0, 0, 'liso', BASE);
  FB.q(uP + 1.2, uQ - 0.9, 5.05, 6.9, 0.04, 'liso', 0x242326);
  for (let r = 0; r < 4; r++) {
    const y = YR + r * PISO;
    ventana('frente', 43.85, 46.5, y + 0.3, y + 3.1, 3.33, { vidrio: VID, marco: 0x3a3436, nx: 2 });
    ventana('frente', 51.3, 53.8, y + 0.3, y + 3.1, 3.19, { vidrio: VID, marco: 0x3a3436, nx: 2 });
  }
  const verdes = [0x3f6b2c, 0x2f5524, 0x4f7a35, 0x3a5f2f, 0x5b8440];
  caja(46.7, 51.1, 8.3, 8.5, 2.85, 3.35, 'metal', 0x262426);
  rejilla(46.8, 51.0, 8.5, 23.3, 5, 12, (a0, a1, y0, y1, i, j) => {
    const k = (i * 7 + j * 5 + i * j) % 5;
    caja(a0, a1, y0, y1, 3.02 - k * 0.06, 3.35, 'concreto', verdes[k]);
  }, { margenX: 0, margenY: 0 });

  // Main entrance and canopy
  caja(42.3, 54.8, 3.7, 5.05, 0.5, 6.6, 'liso', 0x5a4f51);
  pano('frente', 42.7, 54.4, 3.68, 3.76, 0.48, 'liso', 0x2f2a2b);
  aviso('frente', 44.2, 52.4, 3.95, 4.85, 0.46, 'USAQUEN PLAZA', { fondo: 0x5a4f51, tinta: 0xd4d2ce });
  pano('der', 3.3, 6.5, 0, 3.7, 45, 'liso', BASE);
  pano('izq', 3.1, 6.5, 0, 3.7, 53, 'liso', BASE);
  pano('frente', 45, 53, 0, 3.7, 6.5, 'liso', 0x2b2627);
  ventana('frente', 45.3, 52.7, 0.05, 3.3, 6.48, { vidrio: 0x3a4146, marco: 0x2a2728, nx: 6 });
  aviso('frente', 43.8, 44.8, 2.4, 2.8, zb(43.8) - 0.04, '120-20', { fondo: BASE, tinta: 0xc9c5c0 });

  // Right side ground floor
  const RB = muro(C2, E);
  RB.q(0, RB.L, 0, Y0, 0, 'liso', BASE); juntas(RB, 0, RB.L);
  vitrina(RB, 0.9, 4.4, VBAJO); vitrina(RB, 6.3, 4.4, VBAJO);
  aviso('der', 4.0, 7.4, 3.9, 4.8, 82.88, 'Mac Center', { fondo: 0x2f3841, tinta: 0xe8f4ea });

  // Left side ground floor, secondary entrance
  const SB = muro(B2, A2);
  SB.q(0, SB.L, 0, Y0, 0, 'liso', BASE); juntas(SB, 0, SB.L);
  vitrina(SB, 0.6, 4.2, VBAJO); vitrina(SB, 14.5, 4.4, VBAJO); vitrina(SB, 19.8, 4.4, VBAJO);
  SB.prisma(5.3, 13.7, 3.5, 4.9, 0, 2.2, 'liso', 0x5a4f51);
  SB.q(5.8, 13.2, 5.0, 6.8, 0.04, 'liso', 0x242326);
  SB.q(6.2, 12.8, 0.05, 3.2, 0.05, 'vidrio', VBAJO);
  for (let i = 0; i <= 5; i++) SB.q(6.17 + i * 1.32, 6.23 + i * 1.32, 0.05, 3.2, 0.08, 'metal', 0x24262a);

  // Mercedes totem with three-pointed star
  SB.prisma(25.0, 27.8, 1.9, 6.4, 0, 0.3, 'liso', NEGRO);
  const mu = 26.4, my = 5.0, mr = 0.75;
  for (let i = 0; i < 20; i++) {
    const a = i * Math.PI / 10, b = (i + 1) * Math.PI / 10;
    SB.trazo(mu + mr * Math.cos(a), my + mr * Math.sin(a), mu + mr * Math.cos(b), my + mr * Math.sin(b), 0.08, 0.33, 'metal', 0xe3e6e8);
  }
  for (let i = 0; i < 3; i++) {
    const a = Math.PI / 2 + i * Math.PI * 2 / 3, n = a + Math.PI / 2;
    cuad(SB.P(mu + mr * Math.cos(a), my + mr * Math.sin(a), 0.33),
      SB.P(mu + 0.12 * Math.cos(n), my + 0.12 * Math.sin(n), 0.33),
      SB.P(mu - 0.1 * Math.cos(a), my - 0.1 * Math.sin(a), 0.33),
      SB.P(mu - 0.12 * Math.cos(n), my - 0.12 * Math.sin(n), 0.33), 'metal', 0xe3e6e8);
  }

  // Billboards on the left facade
  const b0 = 24.75, b1 = 28.5;
  izq.prisma(b0, b1, 15.9, 23.7, 0, 0.16, 'liso', 0x1c1f24);
  const cielo = [0x26333d, 0x2c3f4c, 0x35505f, 0x4d5a62, 0xc9805c, 0x8a8f90, 0x7f9296, 0x8b9d9f, 0x93a3a4];
  for (let i = 0; i < 9; i++) izq.q(b0 + 0.12, b1 - 0.12, 16.05 + i * 0.835, 16.05 + (i + 1) * 0.835, 0.18, 'liso', cielo[i]);
  izq.prisma(b0, b1, 8.6, 15.75, 0, 0.12, 'liso', 0xcfdccb);
  const letras = {
    C: [[1, .8, .7, 1, .3, 1, 0, .7, 0, .3, .3, 0, .7, 0, 1, .2]],
    A: [[0, 0, .5, 1, 1, 0], [.2, .35, .8, .35]],
    M: [[0, 0, .1, 1, .5, .2, .9, 1, 1, 0]],
    P: [[0, 0, 0, 1, .8, 1, 1, .75, .8, .5, 0, .5]],
    O: [[.3, 0, 0, .3, 0, .7, .3, 1, .7, 1, 1, .7, 1, .3, .7, 0, .3, 0]],
    F: [[0, 0, 0, 1, 1, 1], [0, .5, .8, .5]],
    I: [[.5, 0, .5, 1]],
    R: [[0, 0, 0, 1, .8, 1, 1, .75, .8, .5, 0, .5], [.45, .5, 1, 0]]
  };
  const ROJO = 0xb5523c;
  const texto = (s, u, y, w, h, paso) => {
    for (let i = 0; i < s.length; i++) for (const l of letras[s[i]])
      for (let k = 0; k + 3 < l.length; k += 2)
        izq.trazo(u + i * paso + l[k] * w, y + l[k + 1] * h, u + i * paso + l[k + 2] * w, y + l[k + 3] * h, 0.08, 0.14, 'liso', ROJO);
  };
  texto('CAMPO', b0 + 0.4, 11.1, 0.44, 0.7, 0.62);
  texto('FIORI', b0 + 0.75, 10.1, 0.4, 0.7, 0.55);
  izq.q(b0 + 1.1, b1 - 1.1, 9.5, 9.62, 0.14, 'liso', ROJO);
  // Outline of the hand drawing
  const mano = [0.7, 12.5, 1.5, 12.9, 2.1, 13.6, 2.2, 14.5, 1.95, 15.1, 1.7, 14.7, 1.55, 15.0, 1.4, 14.2, 1.6, 13.7, 1.1, 13.2, 0.5, 13.0];
  for (let k = 0; k + 3 < mano.length; k += 2)
    izq.trazo(b0 + 0.4 + mano[k], mano[k + 1], b0 + 0.4 + mano[k + 2], mano[k + 3], 0.05, 0.14, 'liso', 0xc98873);

  // LATAM sign crowning the right end of the main facade
  caja(77.3, 85.2, 23.12, 24.2, -0.12, 0.25, 'liso', 0xb9b5b0);
  aviso('frente', 77.6, 85.0, 23.18, 24.14, -0.15, 'LATAM', { fondo: 0xb9b5b0, tinta: 0x2b3f8f });
}
