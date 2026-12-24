export const medidas = { ancho: 30.6, fondo: 14.0, alto: 6.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAVY = 0x232c3d, NAVY2 = 0x2c3850, WHITE = 0xe2e2dc, DARK = 0x14181e, WOOD = 0x3a3431;
  const GREY = [0x77736d, 0x6b6762, 0x7f7a73, 0x65615d];
  const RUST = [0x7c6358, 0x6f584e, 0x866d60, 0x735f56];
  const lerp = (a, b, t) => a + (b - a) * t;

  // corrugated roof slope: e0-e1 is the eave, r0-r1 the ridge
  function faldon(e0, e1, r0, r1, n, rows, pal, manchas) {
    const P = (u, v) => [0, 1, 2].map(k => lerp(lerp(e0[k], e1[k], u), lerp(r0[k], r1[k], u), v));
    for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) {
      const rusty = manchas && ((Math.floor(i / 3) * 7 + j * 5) % 11 < 2);
      const p = rusty ? RUST : pal;
      const c = p[(i % 2) + 2 * ((Math.floor(i / 4) + j) % 2)];
      cuad(P(i / n, j / rows), P((i + 1) / n, j / rows), P((i + 1) / n, (j + 1) / rows), P(i / n, (j + 1) / rows), 'liso', c);
    }
  }

  // white concrete balustrade
  function balustrada(eje, a0, a1, q) {
    const b = (s0, s1, y0, y1, g, c) => eje === 'x'
      ? caja(s0, s1, y0, y1, q - g, q + g, 'concreto', c)
      : caja(q - g, q + g, y0, y1, s0, s1, 'concreto', c);
    b(a0, a1, 0.1, 0.25, 0.1, WHITE);
    b(a0, a1, 0.93, 1.06, 0.11, WHITE);
    b(a0, a0 + 0.2, 0.1, 1.12, 0.12, WHITE);
    b(a1 - 0.2, a1, 0.1, 1.12, 0.12, WHITE);
    const n = Math.max(1, Math.round((a1 - a0 - 0.4) / 0.28));
    for (let i = 0; i < n; i++) {
      const c = a0 + 0.2 + (a1 - a0 - 0.4) * (i + 0.5) / n;
      b(c - 0.045, c + 0.045, 0.25, 0.93, 0.045, WHITE);
      b(c - 0.08, c + 0.08, 0.36, 0.62, 0.08, WHITE);
    }
  }

  // plinth joining the porch, the wings and the balustrades
  caja(3.32, 30.58, 0, 0.12, 0.12, 3.7, 'concreto', 0x77746e);

  // ---------- gabled wings ----------
  const EAVE = 3.4, PEAK = 6.05, ZF = 1.5, ZR = 3.6, ZB = 13.7;
  function ala(xl, xr, xm, wl, wc, wr, palL, palR) {
    const yAt = x => (x <= xm ? lerp(EAVE, PEAK, (x - xl) / (xm - xl)) : lerp(PEAK, EAVE, (x - xm) / (xr - xm))) - 0.04;
    caja(wl, wc, 0, EAVE, ZF, ZB, 'liso', NAVY);
    caja(wc, wr, 0, EAVE, ZR, ZB, 'liso', NAVY);
    const gable = (a, b, z) => cuad([a, EAVE, z], [b, EAVE, z], [b, yAt(b), z], [a, yAt(a), z], 'liso', NAVY);
    gable(wl, xm, ZF); gable(xm, wc, ZF); gable(wc, wr, ZR);
    gable(wl, xm, ZB); gable(xm, wr, ZB);
    cuad([wc, EAVE, ZF], [wc, EAVE, ZR], [wc, yAt(wc), ZR], [wc, yAt(wc), ZF], 'liso', NAVY);
    for (const s of [[wl, ZF], [wr, ZR]])
      cuad([s[0], EAVE, s[1]], [s[0], EAVE, ZB], [s[0], yAt(s[0]), ZB], [s[0], yAt(s[0]), s[1]], 'liso', NAVY);
    // roof
    const z0 = 0.85, z1 = 13.98;
    faldon([xl, EAVE, z0], [xl, EAVE, z1], [xm, PEAK, z0], [xm, PEAK, z1], 36, 3, palL, true);
    faldon([xr, EAVE, z0], [xr, EAVE, z1], [xm, PEAK, z0], [xm, PEAK, z1], 36, 3, palR, true);
    caja(xm - 0.12, xm + 0.12, PEAK - 0.06, PEAK + 0.06, z0, z1, 'liso', 0x5d5450);
    // barge boards
    for (const z of [z0, z1]) for (const x of [xl, xr])
      cuad([x, EAVE - 0.18, z], [xm, PEAK - 0.18, z], [xm, PEAK + 0.02, z], [x, EAVE + 0.02, z], 'liso', WOOD);
    // corner post and beam of the recessed porch
    caja(wr - 0.12, wr, 0.1, EAVE + 0.1, ZF, ZF + 0.12, 'liso', WHITE);
    caja(wc, wr, EAVE - 0.2, EAVE, ZF, ZF + 0.12, 'liso', WOOD);
    // small lamp under the peak
    caja(xm - 0.1, xm + 0.1, 5.3, 5.5, ZF - 0.12, ZF, 'metal', 0xb8b8b4);
    // white-framed recessed glazing
    ventana('frente', wc + 0.1, wr - 0.1, 0.15, 2.6, ZR, {vidrio: 0x1b2228, marco: WHITE, grosor: 0.1});
    ventana('der', ZF + 0.3, ZR - 0.3, 0.6, 2.5, wc, {vidrio: 0x1b2228, marco: WHITE, grosor: 0.09});
  }
  // left wing
  ala(3.3, 9.6, 6.4, 3.6, 8.1, 9.3, GREY, GREY);
  ventana('frente', 5.5, 7.8, 0.45, 2.6, ZF, {vidrio: 0x27323a, marco: WHITE, grosor: 0.11, nx: 2});
  // right wing
  ala(24.7, 30.6, 27.7, 25.0, 29.1, 30.3, GREY, RUST);
  ventana('frente', 26.6, 28.8, 0.45, 2.6, ZF, {vidrio: 0x27323a, marco: WHITE, grosor: 0.11, nx: 2});

  // left side of the left wing
  ventana('izq', 2.0, 3.7, 0.5, 2.5, 3.6, {vidrio: 0x1f272e, marco: WHITE, grosor: 0.1, nx: 2});
  caja(3.54, 3.62, 0, 2.7, 4.3, 5.8, 'ladrillo', 0xdcdcd6);
  ventana('izq', 6.1, 6.9, 0.15, 2.4, 3.6, {vidrio: 0x1a2026, marco: NAVY2, grosor: 0.08});
  // right side of the right wing: ribbed panel, framed window, plain wall
  for (let i = 0; i < 12; i++)
    caja(30.28, 30.35, 0.15 + i * 0.24, 0.33 + i * 0.24, 3.7, 5.7, 'liso', NAVY2);
  ventana('der', 6.1, 7.0, 0.9, 2.5, 30.3, {vidrio: 0x232c33, marco: WHITE, grosor: 0.1});
  ventana('der', 10.2, 11.2, 1.1, 2.3, 30.3, {vidrio: 0x232c33, marco: WHITE, grosor: 0.08});

  // ---------- central body ----------
  caja(9.2, 25.1, 0, 3.5, ZR, 13.4, 'liso', NAVY);
  faldon([7.1, 3.5, 3.0], [26.6, 3.5, 3.0], [7.1, 5.1, 8.2], [26.6, 5.1, 8.2], 48, 4, GREY, true);
  faldon([7.1, 3.5, 13.9], [26.6, 3.5, 13.9], [7.1, 5.1, 8.2], [26.6, 5.1, 8.2], 48, 3, GREY, true);
  caja(7.4, 26.4, 5.03, 5.14, 8.08, 8.32, 'liso', 0x6a645f);

  // porch wall openings
  ventana('frente', 9.7, 10.7, 0.9, 2.6, ZR, {vidrio: 0x161c22, marco: 0x59616c});
  ventana('frente', 11.0, 12.8, 0.12, 2.7, ZR, {vidrio: 0x12171c, marco: WHITE, nx: 2});
  for (let i = 0; i < 4; i++) {
    const a = 13.5 + i * 2.35;
    ventana('frente', a, a + 1.75, 0.8, 2.6, ZR, {vidrio: 0x161c22, marco: i % 2 ? WHITE : 0x59616c, nx: 2});
  }
  ventana('frente', 23.1, 24.6, 0.12, 2.7, ZR, {vidrio: 0x12171c, marco: WHITE, nx: 2});

  // striped sheet awning
  const A0 = 9.3, A1 = 27.0, NA = 44;
  for (let i = 0; i < NA; i++) {
    const a = lerp(A0, A1, i / NA), b = lerp(A0, A1, (i + 1) / NA);
    const c = a < 16.2 ? (i % 2 ? 0x4a6ca8 : 0xd3d7da) : (i % 2 ? 0x9b9d9c : 0xc4c5c1);
    const zb = a > 24.9 ? ZF + 0.02 : ZR;
    const yb = lerp(2.88, 3.45, (zb - 0.3) / (ZR - 0.3));
    cuad([a, 2.88, 0.3], [b, 2.88, 0.3], [b, yb, zb], [a, yb, zb], 'liso', c);
  }
  caja(A0, A1, 2.78, 2.88, 0.28, 0.36, 'metal', 0xc9cac6);
  // slim white posts and rafters
  const postes = [9.45, 12.6, 15.6, 18.6, 21.9, 24.8, 26.9];
  for (const x of postes) {
    caja(x - 0.04, x + 0.04, 0.1, 2.8, 0.29, 0.37, 'metal', WHITE);
    if (x < 24.9)
      cuad([x, 2.76, 0.33], [x, 2.86, 0.33], [x, 3.42, ZR], [x, 3.3, ZR], 'metal', 0xb5b7b5);
  }

  // sign with round green logo
  caja(20.0, 23.5, 1.86, 2.84, 0.24, 0.3, 'liso', 0x15191a);
  caja(20.0, 23.5, 1.86, 1.9, 0.22, 0.25, 'metal', 0xb9bcb8);
  caja(20.0, 23.5, 2.8, 2.84, 0.22, 0.25, 'metal', 0xb9bcb8);
  aviso('frente', 20.95, 23.4, 2.0, 2.7, 0.225, 'ciento once DESIGN', {fondo: 0x15191a, tinta: 0xf2f2ee});
  const disco = (r, z, col) => {
    const p = k => [20.5 + r * Math.cos(k * Math.PI / 6), 2.35 + r * Math.sin(k * Math.PI / 6), z];
    for (let k = 0; k < 12; k += 2) cuad([20.5, 2.35, z], p(k), p(k + 1), p(k + 2), 'liso', col);
  };
  disco(0.37, 0.23, 0x6f9a55);
  disco(0.31, 0.22, 0x1c3a24);
  caja(20.48, 20.52, 2.1, 2.6, 0.205, 0.24, 'liso', 0x7fae62);
  for (let i = 0; i < 3; i++) {
    const y = 2.17 + i * 0.12;
    for (const s of [-1, 1])
      cuad([20.5, y, 0.21], [20.5 + s * 0.17, y + 0.1, 0.21], [20.5 + s * 0.17, y + 0.14, 0.21], [20.5, y + 0.04, 0.21], 'liso', 0x7fae62);
  }

  // balustrades, with the entrance gaps
  balustrada('x', 3.45, 9.4, 0.42);
  balustrada('x', 12.9, 24.9, 0.42);
  balustrada('x', 26.9, 30.5, 0.42);
  balustrada('z', 0.55, 3.55, 30.44);
  // navy pedestals with white urns flanking the entrances
  for (const x of [9.75, 12.6, 25.2, 26.6]) {
    caja(x - 0.24, x + 0.24, 0.1, 1.05, 0.2, 0.68, 'liso', NAVY2);
    caja(x - 0.1, x + 0.1, 1.05, 1.2, 0.34, 0.54, 'concreto', 0xc9cbc8);
    caja(x - 0.2, x + 0.2, 1.2, 1.5, 0.24, 0.64, 'concreto', 0xc9cbc8);
  }

  // ---------- white annex, set back on the left ----------
  const W = 0xd6d5ce;
  caja(0.2, 3.65, 0, 2.7, 7.4, 13.7, 'liso', W);
  for (const z of [7.4, 13.7]) {
    cuad([0.2, 2.7, z], [1.8, 2.7, z], [1.8, 4.06, z], [0.2, 2.82, z], 'liso', W);
    cuad([1.8, 2.7, z], [3.4, 2.7, z], [3.4, 2.82, z], [1.8, 4.06, z], 'liso', W);
  }
  faldon([0.02, 2.7, 7.13], [0.02, 2.7, 13.95], [1.8, 4.1, 7.13], [1.8, 4.1, 13.95], 18, 2, GREY, true);
  faldon([3.58, 2.7, 7.13], [3.58, 2.7, 13.95], [1.8, 4.1, 7.13], [1.8, 4.1, 13.95], 18, 2, GREY, true);
  caja(1.7, 1.9, 4.04, 4.15, 7.13, 13.95, 'liso', 0x5d5854);
  for (const x of [0.02, 3.58])
    cuad([x, 2.56, 7.13], [1.8, 3.96, 7.13], [1.8, 4.12, 7.13], [x, 2.72, 7.13], 'liso', WOOD);
  ventana('frente', 0.6, 1.5, 1.0, 2.1, 7.4, {vidrio: 0x252d33, marco: 0x8b8d8a, nx: 2});
  caja(2.1, 3.0, 0, 2.15, 7.35, 7.42, 'liso', 0x59534d);
  ventana('izq', 9.6, 10.8, 1.0, 2.1, 0.2, {vidrio: 0x252d33, marco: 0x8b8d8a, nx: 2});

  // ---------- back ----------
  ventana('fondo', 5.4, 7.4, 1.0, 2.4, ZB, {vidrio: 0x232c33, marco: WHITE, nx: 2});
  ventana('fondo', 26.7, 28.7, 1.0, 2.4, ZB, {vidrio: 0x232c33, marco: WHITE, nx: 2});
  for (let i = 0; i < 5; i++) {
    const a = 10.4 + i * 2.9;
    if (i === 2) caja(a, a + 1.1, 0, 2.3, 13.38, 13.46, 'liso', DARK);
    else ventana('fondo', a, a + 1.5, 1.0, 2.4, 13.4, {vidrio: 0x232c33, marco: WHITE, nx: 2});
  }
}
