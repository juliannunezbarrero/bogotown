export const medidas = { ancho: 17.3, fondo: 22.3, alto: 18 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3614a, BR2 = 0x8a4d3a, CR = 0xcbbfa3, DK = 0x25211f, TE = 0xa9583c, TE2 = 0x7f3f2c, GR = 0x8f8778;
  const H = 14.2, XR = 16.4, ZB = 21.6;
  // --- oblique main facade: s along it, d outwards from the wall ---
  const ux = 0.92175, uz = 0.38777;
  const P = (s, d, y) => [2 + ux * s + uz * (d - 0.5), y, uz * s - ux * (d - 0.5)];
  const SC = (XR - 2 + uz * 0.5) / ux;
  const A = P(0, 0, 0), C = P(SC, 0, 0);
  const ow = (s0, s1, y0, y1, d, m, c) =>
    cuad(P(s0, d, y0), P(s1, d, y0), P(s1, d, y1), P(s0, d, y1), m, c);
  const side = (s, d0, d1, y0, y1, m, c) =>
    cuad(P(s, d0, y0), P(s, d1, y0), P(s, d1, y1), P(s, d0, y1), m, c);
  const flat = (s0, s1, d0, d1, y, m, c) =>
    cuad(P(s0, d0, y), P(s1, d0, y), P(s1, d1, y), P(s0, d1, y), m, c);
  const obox = (s0, s1, d0, d1, y0, y1, m, c) => {
    ow(s0, s1, y0, y1, d1, m, c);
    side(s0, d0, d1, y0, y1, m, c);
    side(s1, d0, d1, y0, y1, m, c);
    flat(s0, s1, d0, d1, y0, m, c);
    flat(s0, s1, d0, d1, y1, m, c);
  };
  const sill = k => 0.6 + 2.7 * k; // window sill of storey k (0..4)
  const WH = 1.85;

  // --- main massing ---
  caja(0, XR, 0, H, C[2], ZB, 'ladrillo', BR);
  pano('izq', A[2], C[2], 0, H, 0, 'ladrillo', BR);
  pano('frente', 0, A[0], 0, H, A[2], 'ladrillo', BR);
  cuad([0, H, A[2]], [A[0], H, A[2]], [C[0], H, C[2]], [0, H, C[2]], 'concreto', GR);

  // oblique wall with real recesses for the small windows
  const q0 = 8.8, q1 = 9.45;
  ow(0, q0, 0, H, 0, 'ladrillo', BR);
  ow(q1, SC, 0, H, 0, 'ladrillo', BR);
  let yPrev = 0;
  for (let k = 0; k < 5; k++) {
    const a = sill(k) + 0.55, b = a + 0.75;
    ow(q0, q1, yPrev, a, 0, 'ladrillo', BR);
    side(q0, -0.3, 0, a, b, 'ladrillo', BR2);
    side(q1, -0.3, 0, a, b, 'ladrillo', BR2);
    flat(q0, q1, -0.3, 0, a, 'ladrillo', BR);
    flat(q0, q1, -0.3, 0, b, 'ladrillo', BR2);
    ow(q0, q1, a, b, -0.3, 'metal', DK);
    ow(q0 + 0.06, q1 - 0.06, a + 0.06, b - 0.06, -0.28, 'vidrio', 0x59626a);
    ow((q0 + q1) / 2 - 0.02, (q0 + q1) / 2 + 0.02, a, b, -0.26, 'metal', DK);
    ow(q0 - 0.08, q1 + 0.08, b, b + 0.2, 0.02, 'ladrillo', BR2);
    yPrev = b;
  }
  ow(q0, q1, yPrev, H, 0, 'ladrillo', BR);
  // light coping
  obox(0, SC, 0, 0.06, H - 0.14, H, 'concreto', CR);
  caja(0, A[0], H - 0.14, H, A[2] - 0.06, A[2], 'concreto', CR);

  // --- wrapped bay window with wrought-iron railing ---
  const win = (s0, s1, y0, b, col) => {
    const y1 = y0 + WH, g = b + 0.015;
    ow(s0, s1, y0, y1, g, 'vidrio', col);
    side(s0 - 0.015, 0, g, y0, y1, 'vidrio', col);
    side(s1 + 0.015, 0, g, y0, y1, 'vidrio', col);
    obox(s0 - 0.03, s1 + 0.03, 0, b + 0.05, y0 - 0.03, y0 + 0.05, 'metal', DK);
    obox(s0 - 0.03, s1 + 0.03, 0, b + 0.05, y1 - 0.07, y1, 'metal', DK);
    const m = s0 + (s1 - s0) * 0.48;
    for (const s of [s0, m, s1]) obox(s - 0.035, s + 0.035, b - 0.03, b + 0.045, y0, y1, 'metal', DK);
    // railing
    const r0 = s0 - 0.1, r1 = s1 + 0.1, rd = b + 0.1;
    for (const y of [y0 + 0.04, y0 + 0.5]) {
      obox(r0, r1, rd - 0.03, rd, y, y + 0.035, 'metal', DK);
      obox(r0, r0 + 0.03, 0, rd, y, y + 0.035, 'metal', DK);
      obox(r1 - 0.03, r1, 0, rd, y, y + 0.035, 'metal', DK);
    }
    const n = 8, w = (r1 - r0) / n;
    for (let i = 0; i <= n; i++) {
      const s = r0 + w * i;
      if (i % 2 === 0) ow(Math.max(r0, s - 0.012), Math.min(r1, s + 0.012), y0 + 0.04, y0 + 0.53, rd - 0.01, 'metal', DK);
      if (i < n) {
        const ya = y0 + (i % 2 ? 0.44 : 0.1), yb = y0 + (i % 2 ? 0.1 : 0.44);
        cuad(P(s, rd - 0.01, ya), P(s + w, rd - 0.01, yb), P(s + w, rd - 0.01, yb + 0.03), P(s, rd - 0.01, ya + 0.03), 'metal', DK);
      }
    }
  };
  const bays = [
    [2.2, 4.5, [0xaab3b2, 0xb9ad8c, 0xb4bcbc, 0x58626a, 0xbcc4c5]],
    [5.2, 7.6, [0xaab3b2, 0x4a2826, 0x5e4a36, 0x3f474d, 0xaeb7b8]],
    [10.1, 12.6, [0xb0b8b6, 0x44211f, 0x574433, 0x667078, 0xb8c0c2]],
    [13.1, 15.6, [0, 0x47242a, 0x3c4246, 0x6b757c, 0xb8c0c2]]
  ];
  const BD = 0.36;
  bays.forEach(([s0, s1, cols], i) => {
    obox(s0, s1, 0, BD, 2.72, 13.72, 'ladrillo', BR);
    // corbelled base of the bay
    obox(s0 - 0.03, s1 + 0.03, 0, BD + 0.03, 2.66, 2.9, 'ladrillo', BR2);
    for (let k = 1; k < 5; k++) {
      win(s0, s1, sill(k), BD, cols[k]);
      ow(s0, s1, sill(k) + WH, sill(k) + WH + 0.22, BD + 0.015, 'ladrillo', BR2);
      ow(s0, s1, sill(k) - 0.24, sill(k) - 0.03, BD + 0.015, 'ladrillo', BR2);
    }
    if (i < 3) {
      obox(s0, s1, 0, 0.1, sill(0) - 0.12, sill(0), 'ladrillo', BR2);
      win(s0, s1, sill(0), 0.1, cols[0]);
    }
  });
  // for-sale posters on the glass
  ow(10.75, 12.0, 1.35, 2.05, 0.155, 'liso', 0xeeeeea);
  ow(10.75, 12.0, 2.05, 2.35, 0.155, 'liso', 0xb8322c);
  ow(11.2, 12.25, 4.2, 4.95, BD + 0.055, 'liso', 0xe6e2d6);
  ow(2.85, 3.65, 1.4, 2.2, 0.155, 'liso', 0x3d5f94);
  ow(2.85, 3.65, 2.0, 2.2, 0.16, 'liso', 0xc23a34);

  // --- left facet: single-window column ---
  for (let k = 0; k < 5; k++) {
    const y = sill(k);
    ventana('frente', 0.3, 1.55, y, y + WH, A[2], {vidrio: k === 3 ? 0x59656b : 0x8c9a9b, marco: DK, nx: 2, ny: 1});
    caja(0.22, 1.63, y - 0.07, y, A[2] - 0.16, A[2], 'metal', DK);
    baranda('frente', 0.25, 1.6, y, A[2] - 0.12, {alto: 0.5, color: DK, cada: 0.16});
    if (k === 2 || k === 3) pano('frente', 0.3, 1.55, y - 0.85, y - 0.07, A[2] - 0.02, 'liso', 0xc9c8c0);
  }

  // --- right side (entrance front) ---
  const XP = 17.2, Z0 = 8.45, Z1 = 16.65;
  caja(XR, XP, 2.55, 3.15, Z0, Z1, 'ladrillo', BR);     // 2nd floor terrace base
  caja(XR, XP, 5.4, 8.5, Z0, Z1, 'ladrillo', BR);       // 3rd floor volume
  caja(XR, XP, 10.8, 13.9, Z0, Z1, 'ladrillo', BR);     // 5th floor volume
  for (const y of [2.55, 5.4, 10.8]) pano('der', Z0, Z1, y, y + 0.2, XP + 0.012, 'ladrillo', BR2);
  const wd = {vidrio: 0x7d898e, marco: DK, nx: 2, ny: 1};
  for (const k of [2, 4]) {
    const y = sill(k);
    for (const [a, b] of [[9.0, 10.35], [11.0, 12.35], [14.5, 15.8]]) {
      ventana('der', a, b, y, y + 1.75, XP, wd);
      caja(XP, XP + 0.08, y - 0.06, y, a - 0.06, b + 0.06, 'metal', DK);
      baranda('der', a - 0.05, b + 0.05, y, XP + 0.05, {alto: 0.45, color: DK, cada: 0.18});
    }
    ventana('der', 13.1, 13.7, y + 0.6, y + 1.3, XP, {vidrio: 0x4d565b, marco: DK});
  }
  for (const [y, top, big] of [[3.15, 5.4, 0x65737a], [8.5, 10.8, 0xc3c9c6]]) {
    ventana('der', 8.65, 9.2, y + 0.95, y + 1.65, XR, {vidrio: 0x596268, marco: DK});
    ventana('der', 9.6, 12.4, y + 0.1, y + 2.0, XR, {vidrio: big, marco: DK, nx: 3, ny: 1});
    ventana('der', 12.8, 14.1, y + 0.1, y + 2.0, XR, {vidrio: 0x6f7c82, marco: DK, nx: 2, ny: 1});
    caja(XR, 17.0, y, top, 14.7, Z1, 'liso', CR);
    ventana('der', 15.2, 16.3, y + 0.7, y + 1.75, 17.0, {vidrio: 0x59646a, marco: DK, nx: 2, ny: 1});
    baranda('der', Z0 + 0.05, Z1 - 0.05, y, 17.12, {alto: 0.6, color: DK, cada: 0.2});
    baranda('frente', XR, 17.12, y, Z0 + 0.06, {alto: 0.6, color: DK, cada: 0.2});
  }
  // recessed slot between the two volumes
  for (let k = 1; k < 5; k++)
    ventana('der', 17.05, 17.7, sill(k) + 0.4, sill(k) + 1.5, XR, {vidrio: 0x4d565b, marco: DK});
  // rear volume
  caja(XR, 17.12, 2.6, 13.9, 18.1, 21.9, 'ladrillo', BR);
  for (let k = 0; k < 5; k++) {
    const y = sill(k), p = k ? 17.12 : XR;
    ventana('der', 18.9, 21.0, y, y + 1.75, p, {vidrio: 0x7d898e, marco: DK, nx: 3, ny: 1});
    caja(p, p + 0.1, y - 0.06, y, 18.8, 21.1, 'metal', DK);
    baranda('der', 18.85, 21.05, y, p + 0.06, {alto: 0.45, color: DK, cada: 0.2});
    if (k) pano('der', 18.1, 21.9, y - 0.65, y - 0.45, p + 0.012, 'ladrillo', BR2);
  }
  // ground floor of the side: vents, name, entrance
  for (const z of [7.1, 8.15, 9.25, 10.35])
    ventana('der', z, z + 0.5, 1.75, 2.25, XR, {vidrio: 0x24282a, marco: BR2, grosor: 0.05});
  aviso('der', 11.6, 13.2, 1.95, 2.3, XR + 0.03, 'EPOCA', {fondo: BR, tinta: 0x2a211d});
  caja(XR, 17.2, 0, 0.17, 13.5, 16.1, 'ladrillo', BR2);
  caja(XR, 16.98, 0.17, 0.34, 13.5, 16.1, 'ladrillo', BR2);
  caja(XR, 16.76, 0.34, 0.5, 13.5, 16.1, 'ladrillo', BR2);
  ventana('der', 13.9, 15.6, 0.5, 2.5, XR, {vidrio: 0x75848b, marco: 0x4a4d4e, nx: 3, ny: 1});
  baranda('frente', XR, 16.95, 0.34, 16.02, {alto: 0.9, color: DK, cada: 0.25});
  // eaves band
  caja(XR, XR + 0.08, H - 0.14, H, C[2], ZB, 'concreto', CR);

  // --- back (inferred) ---
  for (let k = 0; k < 5; k++) {
    const y = sill(k);
    for (const x of [1.3, 5.2, 9.1, 13.0]) {
      ventana('fondo', x, x + 2.1, y, y + 1.75, ZB, {vidrio: 0x7d898e, marco: DK, nx: 2, ny: 1});
      if (k) {
        caja(x - 0.15, x + 2.25, y - 0.25, y - 0.05, ZB, 21.98, 'concreto', CR);
        baranda('fondo', x - 0.1, x + 2.2, y - 0.05, 21.92, {alto: 0.8, color: DK, cada: 0.25});
      }
    }
  }
  // --- left side (inferred, mostly blank) ---
  for (let k = 0; k < 5; k++)
    for (const z of [6.5, 13.5])
      ventana('izq', z, z + 0.8, sill(k) + 0.5, sill(k) + 1.4, 0, {vidrio: 0x59626a, marco: DK});

  // --- hipped tile roof ---
  const HT = 16.4, xe = 16.1, xt = 12.9, xl = 3.4, zt = 18.4, ze = 21.4;
  const sAt = (x, d) => (x - 2 - uz * (d - 0.5)) / ux;
  const e0 = P(0.1, -0.4, H), e1 = P(sAt(xe, -0.4), -0.4, H);
  const t0 = P(sAt(xl, -3.6), -3.6, HT), t1 = P(sAt(xt, -3.6), -3.6, HT);
  const el = [0.4, H, e0[2]], b1 = [xe, H, ze], b0 = [0.4, H, ze];
  const u1 = [xt, HT, zt], u0 = [xl, HT, zt];
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  cuad(e0, e1, t1, t0, 'liso', TE);
  cuad(el, e0, mix(e0, t0, 0.5), t0, 'liso', TE);
  cuad(e1, b1, u1, t1, 'liso', TE);
  cuad(b1, b0, u0, u1, 'liso', TE);
  cuad(b0, el, t0, u0, 'liso', TE);
  cuad(t0, t1, u1, u0, 'liso', TE2);
  const ribs = (a, b, c, d, n) => {
    const up = p => [p[0], p[1] + 0.035, p[2]];
    for (let i = 0; i < n; i++) {
      const t = (i + 0.3) / n, v = (i + 0.62) / n;
      cuad(up(mix(a, b, t)), up(mix(a, b, v)), up(mix(d, c, v)), up(mix(d, c, t)), 'liso', TE2);
    }
  };
  ribs(e0, e1, t1, t0, 44);
  ribs(e1, b1, u1, t1, 44);
  ribs(b1, b0, u0, u1, 36);

  // dormers over the main facade
  for (const s of [2.1, 5.2, 8.7]) {
    obox(s, s + 1.15, -2.2, -0.5, H, 15.3, 'concreto', GR);
    obox(s - 0.08, s + 1.23, -2.2, -0.4, 15.22, 15.36, 'concreto', 0x777063);
    ow(s + 0.14, s + 1.01, H + 0.2, 15.14, -0.48, 'metal', DK);
    ow(s + 0.2, s + 0.95, H + 0.26, 15.08, -0.46, 'vidrio', 0x9aa6ab);
  }

  // brick chimneys
  for (const [x, z, w] of [[11.7, 9.9, 1.0], [11.7, 12.7, 0.75], [11.7, 17.2, 1.0]]) {
    caja(x, x + 0.9, 16.2, 17.75, z, z + w, 'ladrillo', BR);
    caja(x - 0.07, x + 0.97, 17.75, 17.92, z - 0.07, z + w + 0.07, 'ladrillo', BR2);
    for (const f of [0.14, 0.56]) {
      pano('der', z + w * f, z + w * (f + 0.3), 17.4, 17.66, x + 0.915, 'liso', 0x1e1a18);
      pano('frente', x + 0.9 * f, x + 0.9 * (f + 0.3), 17.4, 17.66, z - 0.015, 'liso', 0x1e1a18);
    }
  }
}
