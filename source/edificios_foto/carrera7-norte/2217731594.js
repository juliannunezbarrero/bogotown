export const medidas = { ancho: 27.4, fondo: 11.6, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9c5f49, ROOF = 0xd9d0c9, GREEN = 0x3f7d5c, SLAB = 0xb9b2a6,
        FRAME = 0xe4e2dc, GLASS = 0x4c5f6b, COL = 0xc9c3b8, RAIL = 0xdcdcd6, DOOR = 0x35694f;
  const EAVE = 5.9, RIDGE = 7.25, F2 = 3.15;

  // Each wing: front-left, front-right, back-right, back-left corners (x, z)
  const L  = [[1.1, 1.1], [9.2, 2.3], [7.3, 8.9], [0.0, 6.8]];
  const M1 = [[8.95, 3.17], [12.9, 3.7], [13.6, 11.6], [7.0, 9.9]];
  const M2 = [[12.9, 3.7], [19.6, 0.0], [21.2, 7.0], [13.6, 11.6]];
  const R  = [[19.6, 0.0], [27.4, 1.1], [26.3, 7.4], [21.2, 7.0]];

  // Point in a wing: u along the facade, v in depth, y height
  const P = (w, u, v, y) => {
    const f = k => (1 - v) * ((1 - u) * w[0][k] + u * w[1][k]) + v * ((1 - u) * w[3][k] + u * w[2][k]);
    return [f(0), y, f(1)];
  };
  const bx = (w, u0, u1, v0, v1, y0, y1, m, c) => {
    const a = P(w, u0, v0, y0), b = P(w, u1, v0, y0), d = P(w, u1, v1, y0), e = P(w, u0, v1, y0);
    const A = P(w, u0, v0, y1), B = P(w, u1, v0, y1), D = P(w, u1, v1, y1), E = P(w, u0, v1, y1);
    cuad(a, b, B, A, m, c);
    cuad(b, d, D, B, m, c);
    cuad(d, e, E, D, m, c);
    cuad(e, a, A, E, m, c);
    cuad(A, B, D, E, m, c);
    cuad(a, e, d, b, m, c);
  };
  // Window on a front (s = -1) or back (s = 1) wall
  const win = (w, u0, u1, y0, y1, v, s, nx) => {
    const lo = Math.min(v, v + s * 0.01), hi = Math.max(v, v + s * 0.01);
    bx(w, u0, u1, lo, hi, y0, y1, 'metal', FRAME);
    const du = (u1 - u0) / nx, g = 0.006;
    for (let i = 0; i < nx; i++) {
      const a = u0 + i * du + g, b = u0 + (i + 1) * du - g, q = v + s * 0.013;
      cuad(P(w, a, q, y0 + 0.07), P(w, b, q, y0 + 0.07), P(w, b, q, y1 - 0.07), P(w, a, q, y1 - 0.07), 'vidrio', GLASS);
    }
  };
  // Window on a side wall: s = -1 left, s = 1 right
  const winSide = (w, v0, v1, y0, y1, u, s) => {
    const lo = Math.min(u, u + s * 0.007), hi = Math.max(u, u + s * 0.007);
    bx(w, lo, hi, v0, v1, y0, y1, 'metal', FRAME);
    const q = u + s * 0.01, m = (v0 + v1) / 2;
    for (const [a, b] of [[v0 + 0.01, m - 0.005], [m + 0.005, v1 - 0.01]]) {
      cuad(P(w, q, a, y0 + 0.07), P(w, q, b, y0 + 0.07), P(w, q, b, y1 - 0.07), P(w, q, a, y1 - 0.07), 'vidrio', GLASS);
    }
  };

  // Wings with an open upper gallery, long roof parallel to the facade
  const galleryWing = (w, ua, ub, bays) => {
    const V = 0.2, B = 0.965;
    bx(w, ua, ub, V, B, 0, EAVE - 0.15, 'ladrillo', BRICK);
    bx(w, ua, ub, 0.015, V, 0, 0.12, 'concreto', SLAB);
    bx(w, ua, ub, 0.01, V, F2 - 0.28, F2, 'concreto', SLAB);
    bx(w, ua, ub, V, B + 0.01, F2 - 0.22, F2, 'concreto', SLAB);
    bx(w, 0, 1, 0.01, 0.99, EAVE - 0.17, EAVE, 'liso', 0xcfc6bb);
    bx(w, 0, 1, 0, 0.012, EAVE - 0.24, EAVE + 0.04, 'metal', GREEN);
    bx(w, 0, 1, 0.988, 1, EAVE - 0.24, EAVE + 0.04, 'metal', GREEN);

    const du = (ub - ua) / bays, cw = 0.018;
    for (let i = 0; i <= bays; i++) {
      const c = Math.min(ub - cw, Math.max(ua + cw, ua + i * du));
      bx(w, c - cw, c + cw, 0.02, 0.055, 0, EAVE - 0.17, 'concreto', COL);
    }
    for (let i = 0; i < bays; i++) {
      const a = ua + i * du;
      if (i % 2 === 0) {
        // Classroom door and window
        for (const y of [0.12, F2]) {
          bx(w, a + du * 0.1, a + du * 0.38, V - 0.008, V, y, y + 2.15, 'metal', DOOR);
          win(w, a + du * 0.46, a + du * 0.92, y + 0.95, y + 2.2, V, -1, 2);
        }
      } else {
        for (const y of [0.12, F2]) win(w, a + du * 0.1, a + du * 0.9, y + 0.95, y + 2.2, V, -1, 3);
      }
      win(w, a + du * 0.14, a + du * 0.86, 1.05, 2.35, B, 1, 3);
      win(w, a + du * 0.14, a + du * 0.86, F2 + 0.9, F2 + 2.15, B, 1, 3);
    }
    // Gallery railing
    bx(w, ua, ub, 0.025, 0.038, F2 + 1.0, F2 + 1.07, 'metal', RAIL);
    bx(w, ua, ub, 0.027, 0.036, F2 + 0.1, F2 + 0.15, 'metal', RAIL);
    const n = bays * 9;
    for (let i = 1; i < n; i++) {
      const u = ua + (ub - ua) * i / n;
      cuad(P(w, u - 0.0025, 0.031, F2), P(w, u + 0.0025, 0.031, F2),
           P(w, u + 0.0025, 0.031, F2 + 1.02), P(w, u - 0.0025, 0.031, F2 + 1.02), 'metal', RAIL);
    }
    // Pitched roof
    cuad(P(w, 0, 0, EAVE + 0.03), P(w, 1, 0, EAVE + 0.03), P(w, 1, 0.5, RIDGE), P(w, 0, 0.5, RIDGE), 'metal', ROOF);
    cuad(P(w, 0, 0.5, RIDGE), P(w, 1, 0.5, RIDGE), P(w, 1, 1, EAVE + 0.03), P(w, 0, 1, EAVE + 0.03), 'metal', ROOF);
    bx(w, 0, 1, 0.475, 0.525, RIDGE - 0.12, RIDGE + 0.06, 'metal', 0xc4bbb4);
    // Gable ends
    for (const u of [0.004, 0.996]) {
      cuad(P(w, u, 0.01, EAVE - 0.02), P(w, u, 0.99, EAVE - 0.02), P(w, u, 0.5, RIDGE - 0.02),
           P(w, u, 0.255, (EAVE + RIDGE) / 2 - 0.02), 'ladrillo', BRICK);
    }
  };

  galleryWing(L, 0.015, 1, 3);
  galleryWing(M1, 0, 1, 2);
  galleryWing(M2, 0, 1, 3);

  // Brick walls closing the ends of the left gallery
  bx(L, 0.97, 1, 0.02, 0.2, 0, EAVE - 0.17, 'ladrillo', BRICK);
  bx(L, 0.015, 0.04, 0.06, 0.2, 0, EAVE - 0.17, 'ladrillo', BRICK);
  for (const y of [1.05, F2 + 0.9]) {
    winSide(L, 0.32, 0.52, y, y + 1.25, 0.015, -1);
    winSide(L, 0.66, 0.86, y, y + 1.25, 0.015, -1);
  }

  // Right wing: brick volume with its gable facing the street
  const F = 0.035, K = 0.965, S = 0.985;
  bx(R, 0, S, F, K, 0, EAVE, 'ladrillo', BRICK);
  bx(R, 0, S + 0.004, F - 0.01, K + 0.01, F2 - 0.25, F2, 'concreto', SLAB);
  bx(R, 0, S + 0.004, F - 0.008, K + 0.008, 0, 0.3, 'concreto', 0x9b958a);
  for (const v of [F, K]) {
    cuad(P(R, 0, v, EAVE), P(R, 1, v, EAVE), P(R, 0.5, v, RIDGE - 0.02),
         P(R, 0.25, v, (EAVE + RIDGE) / 2 - 0.02), 'ladrillo', 0x8f5341);
  }
  cuad(P(R, 0, 0, EAVE), P(R, 0.5, 0, RIDGE), P(R, 0.5, 1, RIDGE), P(R, 0, 1, EAVE), 'metal', ROOF);
  cuad(P(R, 0.5, 0, RIDGE), P(R, 1, 0, EAVE), P(R, 1, 1, EAVE), P(R, 0.5, 1, RIDGE), 'metal', ROOF);
  bx(R, 0.475, 0.525, 0, 1, RIDGE - 0.1, RIDGE + 0.06, 'metal', 0xc4bbb4);
  // Green bargeboards and side fascia
  for (const v of [0.002, 0.998]) {
    cuad(P(R, 0, v, EAVE - 0.24), P(R, 0.5, v, RIDGE - 0.24), P(R, 0.5, v, RIDGE), P(R, 0, v, EAVE), 'metal', GREEN);
    cuad(P(R, 0.5, v, RIDGE - 0.24), P(R, 1, v, EAVE - 0.24), P(R, 1, v, EAVE), P(R, 0.5, v, RIDGE), 'metal', GREEN);
  }
  bx(R, S, 1, 0, 1, EAVE - 0.24, EAVE - 0.01, 'metal', GREEN);

  for (let i = 0; i < 3; i++) {
    const a = 0.06 + i * 0.305, b = a + 0.25;
    win(R, a, b, F2 + 0.9, F2 + 2.2, F, -1, 3);
    win(R, a, b, F2 + 0.9, F2 + 2.2, K, 1, 3);
    win(R, a, b, 1.05, 2.4, K, 1, 3);
    if (i === 1) {
      bx(R, a + 0.02, b - 0.02, F - 0.012, F, 0, 2.4, 'metal', DOOR);
      const m = (a + b) / 2;
      cuad(P(R, m - 0.003, F - 0.015, 0.05), P(R, m + 0.003, F - 0.015, 0.05),
           P(R, m + 0.003, F - 0.015, 2.35), P(R, m - 0.003, F - 0.015, 2.35), 'metal', 0x234a37);
    } else {
      win(R, a, b, 1.05, 2.4, F, -1, 3);
    }
  }
  for (const y of [1.05, F2 + 0.9]) {
    winSide(R, 0.16, 0.42, y, y + 1.3, S, 1);
    winSide(R, 0.58, 0.84, y, y + 1.3, S, 1);
  }
}
