export const medidas = { ancho: 34, fondo: 13.5, alto: 21.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb06a48, LAD2 = 0x96553a, GRIS = 0x85888a, GOSC = 0x3c4043, ALU = 0xa9afb3;
  const VID = 0x33424a, MAR = 0x2c3236, VERDE = 0x1f4b3d, ROJO = 0xb5141f, VINO = 0x6a0f1a, FROST = 0x8fa5a6;
  const Y0 = 7.8, H = 3.25, YT = Y0 + 3 * H;
  const XB = 13, XR = 33.5, XL = 33.2, ZF = -0.8, ZB = -1.0, ZK = 13.3;

  // point on a facade: a along it, y up, d outwards from plane p
  const P = (c, a, y, p, d) => c === 'frente' ? [a, y, p - d] : [p + d, y, a];

  const disco = (c, ca, cy, ra, ry, p, d, mat, col, n) => {
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
      const u0 = ca - ra * Math.cos(t0), u1 = ca - ra * Math.cos(t1);
      const h0 = ry * Math.sin(t0), h1 = ry * Math.sin(t1);
      cuad(P(c, u0, cy - h0, p, d), P(c, u1, cy - h1, p, d), P(c, u1, cy + h1, p, d), P(c, u0, cy + h0, p, d), mat, col);
    }
  };
  const columna = (cx, cz, r, y0, y1) => {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a), xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'concreto', GRIS);
    }
  };
  // box standing out from a facade
  const saliente = (c, a0, a1, y0, y1, p, d, mat, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, col);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, mat, col);
  };
  const anillo = (c, ca, cy, r0, r1, p, d, mat, col) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      const ca0 = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad(P(c, ca + r0 * ca0, cy + r0 * sa, p, d), P(c, ca + r1 * ca0, cy + r1 * sa, p, d),
           P(c, ca + r1 * cb, cy + r1 * sb, p, d), P(c, ca + r0 * cb, cy + r0 * sb, p, d), mat, col);
      cuad(P(c, ca + r1 * ca0, cy + r1 * sa, p, 0), P(c, ca + r1 * ca0, cy + r1 * sa, p, d),
           P(c, ca + r1 * cb, cy + r1 * sb, p, d), P(c, ca + r1 * cb, cy + r1 * sb, p, 0), mat, col);
    }
  };
  const arco = (c, ca, y, p) => {
    const r = 0.8, ys = y + 1.35;
    ventana(c, ca - r, ca + r, y, ys, p, {vidrio: VID, marco: MAR, nx: 3, ny: 2, grosor: 0.06});
    disco(c, ca, ys, r, r, p, 0.03, 'vidrio', VID, 10);
    anillo(c, ca, ys, r - 0.07, r, p, 0.06, 'metal', MAR);
    for (const s of [-0.27, 0.27]) saliente(c, ca + s - 0.025, ca + s + 0.025, ys, ys + 0.73, p, 0.06, 'metal', MAR);
    // brick surround
    anillo(c, ca, ys, r, r + 0.25, p, 0.1, 'ladrillo', LAD2);
    saliente(c, ca - r - 0.25, ca - r, y, ys, p, 0.1, 'ladrillo', LAD2);
    saliente(c, ca + r, ca + r + 0.25, y, ys, p, 0.1, 'ladrillo', LAD2);
    saliente(c, ca - r - 0.5, ca - r - 0.15, ys - 0.1, ys + 0.25, p, 0.17, 'ladrillo', LAD2);
    saliente(c, ca + r + 0.15, ca + r + 0.5, ys - 0.1, ys + 0.25, p, 0.17, 'ladrillo', LAD2);
    // sill and corbels
    saliente(c, ca - r - 0.5, ca + r + 0.5, y - 0.2, y, p, 0.25, 'ladrillo', LAD2);
    for (const s of [-0.95, 0, 0.95]) saliente(c, ca + s - 0.22, ca + s + 0.22, y - 0.4, y - 0.2, p, 0.18, 'ladrillo', LAD2);
  };

  // ===== MASSING =====
  caja(0, 29.5, 0, Y0, 0.4, ZK, 'concreto', 0x77797a);
  caja(29.5, 33, 0, Y0, 0.4, 6, 'concreto', 0x77797a);
  caja(XB - 0.5, XL, Y0, YT, -0.5, ZK, 'ladrillo', LAD);
  caja(0, XB, Y0, YT + 0.6, ZB, ZK, 'ladrillo', LAD);
  // soffits
  cuad([0, Y0 - 0.01, ZB], [XB, Y0 - 0.01, ZB], [XB, Y0 - 0.01, 0.4], [0, Y0 - 0.01, 0.4], 'concreto', 0x6d6f70);
  cuad([XB, Y0 - 0.01, ZF], [XR, Y0 - 0.01, ZF], [XR, Y0 - 0.01, 0.5], [XB, Y0 - 0.01, 0.5], 'concreto', 0x6d6f70);
  cuad([29.5, Y0 - 0.01, 0.4], [XL, Y0 - 0.01, 0.4], [XL, Y0 - 0.01, ZK], [29.5, Y0 - 0.01, ZK], 'concreto', 0x6d6f70);
  // edge beam
  caja(0, 33, 7.5, Y0, -0.35, 0.42, 'concreto', 0x74777a);

  // ===== COLUMNS =====
  caja(0, 0.75, 0, Y0, -0.4, 0.5, 'concreto', GRIS);
  columna(8.6, 0, 0.45, 0, Y0);
  caja(16.6, 17.35, 0, Y0, -0.4, 0.5, 'concreto', GRIS);
  caja(24.95, 25.7, 0, Y0, -0.4, 0.5, 'concreto', GRIS);
  columna(33, 0, 0.48, 0, Y0);
  columna(33, 6.3, 0.45, 0, Y0);
  columna(33, 9.8, 0.45, 0, Y0);
  columna(32.95, 12.8, 0.45, 0, Y0);

  const ZS = 0.4;
  const cercha = (x0, x1, y0, y1) => {
    caja(x0, x1, y0, y1, 0.12, ZS + 0.02, 'metal', 0x25282a);
    const n = Math.round((x1 - x0) / 0.36);
    rejilla(x0 + 0.05, x1 - 0.05, y0 + 0.08, y1 - 0.08, n, 1, (a, b, c, d) => pano('frente', a, b, c, d, 0.1, 'liso', 0x6b7073), {margenX: 0.09, margenY: 0});
  };

  // ===== CARULLA (bays 1 and 2) =====
  const carulla = (x0, x1, cx, puerta) => {
    const w = (x1 - x0) / 4;
    for (let i = 0; i < 4; i++)
      ventana('frente', x0 + i * w, x0 + (i + 1) * w, 0.12, 3.05, ZS, {vidrio: 0x3a474a, marco: 0x9a9fa1, nx: i === puerta ? 2 : 1, grosor: 0.06});
    caja(x0, x1, 0, 0.12, 0.3, ZS + 0.02, 'metal', 0x5c6062);
    caja(x0, x1, 2.62, 2.7, 0.28, ZS + 0.02, 'metal', 0x9a9fa1);
    caja(x0, x1, 3.05, 4.35, 0.05, ZS + 0.02, 'liso', VERDE);
    disco('frente', cx, 3.72, 0.9, 0.5, 0.05, 0.03, 'liso', 0x7db83a, 14);
    aviso('frente', cx - 0.62, cx + 0.62, 3.5, 3.94, 0.005, 'Carulla', {fondo: 0x7db83a, tinta: 0xffffff});
    aviso('frente', cx + 0.98, cx + 2.4, 3.38, 3.88, 0.03, 'express', {fondo: VERDE, tinta: 0xf2f2ee});
    cercha(x0, x1, 4.4, 4.8);
    for (let i = 0; i < 4; i++)
      ventana('frente', x0 + i * w, x0 + (i + 1) * w, 4.85, 6.65, ZS, {vidrio: 0x48555a, marco: 0x55595b, ny: 2, grosor: 0.05});
    pano('frente', x0, x1, 6.65, 7.5, 0.38, 'liso', 0x2e3133);
    for (let i = 0; i < 6; i++) caja(x0, x1, 6.7 + i * 0.13, 6.76 + i * 0.13, 0.26, ZS, 'metal', 0x5a5e60);
  };
  carulla(0.75, 8.2, 3.3, 2);
  carulla(9.0, 16.6, 12.1, 1);
  pano('frente', 9.15, 9.95, 1.9, 2.6, 0.3, 'liso', 0x2c6a94);

  // ===== OXXO (bays 3 and 4) =====
  const puntos = (c, p, lista) => { for (const q of lista) disco(c, q[0], q[1], q[2], q[2], p, 0.03, 'liso', 0xe4cfcf, 10); };
  // bay 3
  caja(17.35, 24.95, 5.75, 7.5, 0.22, ZS + 0.02, 'liso', VINO);
  for (const x of [19.75, 22.3]) caja(x - 0.03, x + 0.03, 5.75, 7.5, 0.19, 0.25, 'metal', ROJO);
  caja(17.35, 24.95, 6.62, 6.66, 0.18, 0.25, 'metal', 0x9d5a60);
  puntos('frente', 0.22, [[17.95, 6.25, 0.2], [17.8, 7.05, 0.09], [19.45, 7.25, 0.1], [21.1, 7.12, 0.22], [21.55, 7.32, 0.1], [24.35, 7.18, 0.14]]);
  caja(17.35, 24.95, 4.65, 5.75, 0.05, ZS + 0.02, 'liso', ROJO);
  cercha(17.35, 24.95, 4.22, 4.65);
  caja(17.35, 20.05, 0, 4.22, 0.3, ZS + 0.02, 'liso', 0xa5121c);
  for (let i = 0; i < 9; i++) caja(17.45, 19.95, 3.05 + i * 0.125, 3.11 + i * 0.125, 0.2, 0.32, 'metal', 0xc4323a);
  caja(17.35, 20.05, 2.88, 2.96, 0.24, 0.32, 'metal', 0x7d0d15);
  for (const x of [18.25, 19.3]) caja(x - 0.02, x + 0.02, 0.1, 2.88, 0.27, 0.32, 'metal', 0x7d0d15);
  for (let i = 0; i < 2; i++) {
    const a = 20.05 + i * 2.45;
    ventana('frente', a, a + 2.45, 0.1, 3.0, ZS, {vidrio: 0x55605f, marco: 0xc3c7c8, grosor: 0.07});
    ventana('frente', a, a + 2.45, 3.0, 4.22, ZS, {vidrio: 0x5d6a6c, marco: 0xc3c7c8, grosor: 0.07});
  }
  pano('frente', 21.45, 22.2, 1.85, 2.75, 0.32, 'liso', 0xe9e6df);
  aviso('frente', 21.5, 22.15, 2.3, 2.7, 0.3, '20%', {fondo: 0xe9e6df, tinta: 0x222222});
  // bay 4
  caja(25.7, 32.6, 5.75, 7.5, 0.22, ZS + 0.02, 'liso', 0x8c121d);
  for (const x of [28, 30.3]) caja(x - 0.03, x + 0.03, 5.75, 7.5, 0.19, 0.25, 'metal', ROJO);
  caja(25.7, 32.6, 6.62, 6.66, 0.18, 0.25, 'metal', 0x9d5a60);
  puntos('frente', 0.22, [[30.05, 6.15, 0.26], [31.0, 6.95, 0.2], [31.25, 7.27, 0.13], [31.95, 6.15, 0.16], [32.3, 6.05, 0.2], [32.25, 6.4, 0.12]]);
  caja(25.7, 32.6, 4.65, 5.75, 0.05, ZS + 0.02, 'liso', ROJO);
  caja(28.4, 30.5, 4.68, 5.72, -0.1, 0.06, 'liso', 0xe9a92c);
  aviso('frente', 28.47, 30.43, 4.82, 5.58, -0.12, 'OXXO', {fondo: 0xcf1420, tinta: 0xffffff});
  aviso('frente', 31.5, 32.5, 5.12, 5.68, 0.03, '24', {fondo: ROJO, tinta: 0xf3dede});
  aviso('frente', 31.5, 32.5, 4.78, 5.08, 0.03, 'HORAS', {fondo: ROJO, tinta: 0xf3dede});
  cercha(25.7, 32.6, 4.22, 4.65);
  for (let i = 0; i < 4; i++) {
    const w = 6.9 / 4, a = 25.7 + i * w;
    ventana('frente', a, a + w, 0.08, 2.9, ZS, {vidrio: 0x55605f, marco: 0xc3c7c8, nx: i === 1 ? 2 : 1, grosor: 0.07});
    ventana('frente', a, a + w, 2.9, 4.22, ZS, {vidrio: 0x66767a, marco: 0xc3c7c8, grosor: 0.07});
  }
  pano('frente', 26.2, 26.85, 1.75, 2.6, 0.32, 'liso', 0xe9e6df);
  pano('frente', 31.1, 32.4, 0.2, 1.0, 0.32, 'liso', 0x23508c);

  // ===== RIGHT SIDE, GROUND FLOOR =====
  const GX = 33;
  caja(GX - 0.05, GX + 0.12, 5.45, 7.78, 0.45, 5.9, 'liso', VINO);
  for (const z of [2.2, 4.0]) caja(GX + 0.1, GX + 0.16, 5.45, 7.78, z - 0.03, z + 0.03, 'metal', ROJO);
  caja(GX + 0.1, GX + 0.16, 6.6, 6.64, 0.45, 5.9, 'metal', 0x9d5a60);
  puntos('der', GX + 0.12, [[1.3, 6.1, 0.2], [1.75, 7.1, 0.12], [3.3, 7.0, 0.22], [3.7, 7.3, 0.1], [4.9, 6.1, 0.18], [5.3, 6.9, 0.12]]);
  caja(GX - 0.05, GX + 0.25, 4.35, 5.45, 0.45, 5.9, 'liso', ROJO);
  caja(GX + 0.2, GX + 0.38, 4.38, 5.42, 2.6, 4.9, 'liso', 0xe9a92c);
  aviso('der', 2.67, 4.83, 4.52, 5.28, GX + 0.4, 'OXXO', {fondo: 0xcf1420, tinta: 0xffffff});
  for (let i = 0; i < 4; i++) {
    const z = 0.5 + i * 1.33;
    ventana('der', z, z + 1.33, 2.95, 4.35, GX, {vidrio: 0x66767a, marco: 0xb9bdbe});
    ventana('der', z, z + 1.33, 0.1, 2.95, GX, {vidrio: 0x5a1a22, marco: 0xb9bdbe});
    disco('der', z + 0.66, 1.0 + (i % 2) * 1.05, 0.3, 0.3, GX, 0.04, 'liso', 0xe6e0de, 10);
    disco('der', z + 0.4 + (i % 2) * 0.45, 2.2 - (i % 2) * 1.35, 0.15, 0.15, GX, 0.04, 'liso', 0xe6e0de, 10);
  }
  // recessed lobby entrance
  ventana('der', 6.6, 9.4, 0.1, 3.2, 29.5, {vidrio: 0x2a3338, marco: MAR, nx: 4});
  ventana('der', 6.6, 9.4, 3.5, 7.0, 29.5, {vidrio: 0x2a3338, marco: MAR, nx: 4, ny: 2});
  ventana('der', 10, 12.8, 0.9, 3.2, 29.5, {vidrio: 0x2a3338, marco: MAR, nx: 3});
  caja(32.8, 33.1, 4.3, 4.75, 6.3, 12.8, 'metal', 0xb8bcbd);
  baranda('der', 10.2, 12.5, 0, 33, {alto: 2.2, color: 0x2a2d2f, cada: 0.25});

  // ===== BRICK FRONT (left) =====
  for (let f = 0; f < 3; f++) for (const x of [2.2, 6.45, 10.7]) arco('frente', x, Y0 + f * H + 1.35, ZB);
  caja(0, XB, YT + 0.45, YT + 0.65, ZB - 0.1, ZB + 0.3, 'ladrillo', LAD2);
  caja(0, XB, Y0, Y0 + 0.15, ZB - 0.05, ZB + 0.1, 'ladrillo', LAD2);

  // ===== CURTAIN WALL (right), wrapping the corner deeper on each floor =====
  const N = 8, W = (XR - XB) / N;
  const fondoVid = [2.6, 6.2, 9.7];
  const modulo = (c, a0, a1, y, p, f) => {
    // spandrel, low operable lights, main pane, frosted top strip
    pano(c, a0, a1, y + 0.3, y + 0.95, c === 'frente' ? p - 0.02 : p + 0.02, f === 0 ? 'vidrio' : 'metal', f === 0 ? FROST : 0xb9bfc4);
    ventana(c, a0, a1, y + 0.95, y + 1.35, p, {vidrio: VID, marco: MAR, nx: 2, grosor: 0.05});
    ventana(c, a0, a1, y + 1.35, y + 2.8, p, {vidrio: f === 0 ? 0x2f3f43 : 0x4b5d68, marco: MAR, grosor: 0.05});
    ventana(c, a0, a1, y + 2.8, y + 3.12, p, {vidrio: FROST, marco: 0x5f676b, nx: 4, grosor: 0.035});
  };
  for (let f = 0; f < 3; f++) {
    const y = Y0 + f * H, zf = fondoVid[f];
    caja(XB, XR, y, y + H, ZF, zf, 'liso', 0x70777b);
    for (let i = 0; i < N; i++) modulo('frente', XB + i * W, XB + (i + 1) * W, y, ZF, f);
    const m = f + 2, wz = (zf - ZF) / m;
    for (let i = 0; i < m; i++) modulo('der', ZF + i * wz, ZF + (i + 1) * wz, y, XR, f);
    // whitish piers at the structural lines
    for (const x of [16.95, 25.3]) caja(x - 0.2, x + 0.2, y + 0.95, y + 2.8, ZF - 0.09, ZF + 0.05, 'metal', 0xb4babd);
    caja(XB, XR + 0.1, y, y + 0.25, ZF - 0.12, ZF + 0.1, 'metal', 0x6e767b);
    caja(XR - 0.1, XR + 0.1, y, y + 0.25, ZF, zf, 'metal', 0x6e767b);
  }
  // horizontal sun-louvres at each floor line and at the top
  for (let f = 0; f < 4; f++) {
    const y = Y0 + f * H - 0.02, zf = f === 0 ? 2.6 : fondoVid[f - 1];
    for (let i = 0; i <= N; i++) {
      const x = Math.min(XB + i * W, XR + 0.05);
      caja(x, x + 0.06, y + 0.02, y + 0.42, -1.45, ZF + 0.02, 'metal', 0x585f64);
    }
    for (let k = 0; k < 5; k++)
      caja(XB, XR + 0.48, y + 0.06 + k * 0.075, y + 0.1 + k * 0.075, -1.45 + k * 0.12, -1.35 + k * 0.12, 'metal', ALU);
    const m = Math.max(2, Math.round((zf - ZF) / 1.75));
    for (let i = 0; i <= m; i++) {
      const z = ZF + (zf - ZF - 0.06) * i / m;
      caja(XR - 0.02, XR + 0.48, y + 0.02, y + 0.42, z, z + 0.06, 'metal', 0x585f64);
    }
    for (let k = 0; k < 4; k++)
      caja(XR + 0.38 - k * 0.1, XR + 0.46 - k * 0.1, y + 0.06 + k * 0.09, y + 0.1 + k * 0.09, -1.4, zf, 'metal', ALU);
  }

  // ===== RIGHT SIDE BRICK, arched windows =====
  for (const z of [5.4, 9.9]) arco('der', z, Y0 + 1.35, XL);
  arco('der', 9.9, Y0 + H + 1.35, XL);

  // ===== TOP: set-back brick attic, curved balcony, vaulted metal roof =====
  techo(XB, XR, ZF, ZK, YT + 0.02, 'concreto', 0x8a8a86);
  techo(0.3, XB - 0.3, ZB + 0.3, ZK - 0.3, YT + 0.62, 'concreto', 0x8a8a86);
  caja(XB, XL, YT, YT + 0.95, -0.35, -0.1, 'ladrillo', LAD);
  caja(XB, XL, YT + 0.95, YT + 1.05, -0.42, -0.03, 'ladrillo', LAD2);
  caja(XL - 0.25, XL, YT, YT + 0.95, -0.35, 3.2, 'ladrillo', LAD);
  caja(XB, XL, YT, YT + 0.95, ZK - 0.25, ZK, 'ladrillo', LAD);
  // left roof parapets
  caja(0, XB, YT + 0.6, YT + 1.1, ZB, ZB + 0.25, 'ladrillo', LAD);
  caja(0, 0.25, YT + 0.6, YT + 1.1, ZB, ZK, 'ladrillo', LAD);
  caja(0, XB, YT + 0.6, YT + 1.1, ZK - 0.25, ZK, 'ladrillo', LAD);
  caja(XB - 0.25, XB, YT + 0.6, YT + 1.1, ZB, ZK, 'ladrillo', LAD);
  // attic volume
  const AX0 = 18, AX1 = 32.6, AZ0 = 1.8, AZ1 = 12.9, AY = 19.9;
  caja(AX0, AX1, YT, AY, AZ0, AZ1, 'ladrillo', LAD);
  rejilla(AX0 + 0.3, AX1 - 0.3, YT + 0.75, AY - 0.2, 6, 1, (a, b, c, d) => ventana('frente', a, b, c, d, AZ0, {vidrio: VID, marco: MAR, nx: 2}), {margenX: 0.2, margenY: 0});
  rejilla(7.6, AZ1 - 0.2, YT + 0.6, AY - 0.1, 3, 1, (a, b, c, d) => ventana('der', a, b, c, d, AX1, {vidrio: VID, marco: MAR, nx: 2}), {margenX: 0.06, margenY: 0});
  ventana('der', 3.4, 6.8, YT + 0.1, AY - 0.3, AX1, {vidrio: VID, marco: MAR, nx: 4});
  rejilla(AX0 + 0.3, AX1 - 0.3, YT + 1.1, AY - 0.3, 6, 1, (a, b, c, d) => ventana('fondo', a, b, c, d, AZ1, {vidrio: VID, marco: MAR, nx: 2}), {margenX: 0.45, margenY: 0});
  // curved brick balcony over the side street
  {
    const n = 12, z0 = 3.1, z1 = 8.3, bx = 33.1, r = 0.85;
    const q = i => { const t = Math.PI * i / n; return [bx + r * Math.sin(t), (z0 + z1) / 2 - (z1 - z0) / 2 * Math.cos(t)]; };
    for (let i = 0; i < n; i++) {
      const a = q(i), b = q(i + 1), yb = YT + 0.03, yt = YT + 1.1;
      cuad([a[0], yb, a[1]], [b[0], yb, b[1]], [b[0], yt, b[1]], [a[0], yt, a[1]], 'ladrillo', LAD);
      cuad([bx, yb, a[1]], [a[0], yb, a[1]], [b[0], yb, b[1]], [bx, yb, b[1]], 'concreto', 0x9a9a95);
      // coping
      const s = 0.8;
      cuad([bx + (a[0] - bx) * s, yt, a[1]], [a[0], yt, a[1]], [b[0], yt, b[1]], [bx + (b[0] - bx) * s, yt, b[1]], 'concreto', 0xa8a29a);
    }
  }
  caja(XL - 0.25, XL, YT, YT + 0.95, 8.2, ZK, 'ladrillo', LAD);
  // vaulted metal roof with glazed ends
  {
    const n = 14, z0 = 1.2, z1 = 13.4, rx0 = AX0 - 0.4, rx1 = 33.6;
    const zz = i => z0 + (z1 - z0) * i / n;
    const yy = i => AY - 0.05 + 1.3 * Math.sin(Math.PI * i / n);
    for (let i = 0; i < n; i++) {
      const za = zz(i), zb = zz(i + 1), ya = yy(i), yb = yy(i + 1);
      cuad([rx0, ya + 0.12, za], [rx1, ya + 0.12, za], [rx1, yb + 0.12, zb], [rx0, yb + 0.12, zb], 'metal', 0x8d9498);
      cuad([rx0, ya, za], [rx1, ya, za], [rx1, yb, zb], [rx0, yb, zb], 'metal', 0x5d6468);
      for (const x of [rx0, rx1]) cuad([x, ya, za], [x, yb, zb], [x, yb + 0.12, zb], [x, ya + 0.12, za], 'metal', 0x6f777b);
      const ca = Math.max(AZ0, Math.min(AZ1, za)), cb = Math.max(AZ0, Math.min(AZ1, zb));
      if (cb > ca) for (const x of [AX0, AX1])
        cuad([x, AY - 0.1, ca], [x, AY - 0.1, cb], [x, yb, cb], [x, ya, ca], 'vidrio', VID);
      if (i % 2 === 0) caja(AX1 - 0.05, rx1 - 0.02, ya - 0.1, ya + 0.05, za, za + 0.08, 'metal', 0x4d5458);
    }
    cuad([rx0, AY - 0.05, z0], [rx1, AY - 0.05, z0], [rx1, AY + 0.07, z0], [rx0, AY + 0.07, z0], 'metal', 0x6f777b);
    cuad([rx0, AY - 0.05, z1], [rx1, AY - 0.05, z1], [rx1, AY + 0.07, z1], [rx0, AY + 0.07, z1], 'metal', 0x6f777b);
  }
  // stair / lift head and equipment on the left roof
  caja(8.5, 12.3, YT + 0.6, YT + 3, 6, 10.5, 'ladrillo', LAD);
  techo(8.5, 12.3, 6, 10.5, YT + 3.02, 'concreto', 0x8a8a86);
  caja(3, 5, YT + 0.6, YT + 1.7, 6, 7.6, 'metal', 0x9ba0a2);

  // ===== BACK =====
  for (let f = 0; f < 3; f++) {
    const y = Y0 + f * H;
    rejilla(0.8, 32.6, y + 1.0, y + 2.6, 9, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, ZK, {vidrio: VID, marco: MAR, nx: 2});
      caja(a - 0.1, b + 0.1, c - 0.12, c, ZK - 0.02, ZK + 0.12, 'ladrillo', LAD2);
    }, {margenX: 0.8, margenY: 0});
  }
  for (const x of [4, 12, 20]) pano('fondo', x, x + 2.4, 0, 2.6, ZK + 0.02, 'metal', 0x55595b);
  rejilla(1, 28.5, 5, 6.4, 7, 1, (a, b, c, d) => ventana('fondo', a, b, c, d, ZK, {vidrio: VID, marco: GOSC, nx: 3}), {margenX: 0.6, margenY: 0});
}
