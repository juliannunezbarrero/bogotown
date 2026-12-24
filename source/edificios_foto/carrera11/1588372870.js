export const medidas = { ancho: 34.9, fondo: 30.4, alto: 39.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.05, XA = 11.4, XB = 12.7, XC = 20.6, XD = 21.9, X1 = 33.3;
  const ZC = 1.4, ZB = 22;
  const Y0 = 4.5, FILAS = 27, H = 1.2, TOP = Y0 + FILAS * H, YR = TOP - 1.2;
  const VID = 0x2f7f7c, VID2 = 0x3a918b, VIDC = 0x79b8b0, LIN = 0x537d77;
  const NEGRO = 0x17191b, JUNTA = 0x33373a, GRIS = 0x5b626b, ACERO = 0xc3c7c9;
  const CONC = 0xa9a79f, OSC = 0x1b3838;

  // ---------- glass tower ----------
  caja(X0, XA, Y0, YR, 0, ZB, 'vidrio', VID);
  caja(XA, XD, Y0, YR, ZC, ZB, 'vidrio', VID2);
  caja(XD, X1, Y0, YR, 0, ZB, 'vidrio', VID);

  // glass parapet
  caja(X0, XA, YR, TOP, 0, 0.2, 'vidrio', VID);
  caja(XB, XC, YR, TOP, ZC, ZC + 0.2, 'vidrio', VID2);
  caja(XD, X1, YR, TOP, 0, 0.2, 'vidrio', VID);
  caja(X0, X0 + 0.2, YR, TOP, 0.2, ZB, 'vidrio', VID);
  caja(X1 - 0.2, X1, YR, TOP, 0.2, ZB, 'vidrio', VID);
  caja(X0 + 0.2, X1 - 0.2, YR, TOP, ZB - 0.2, ZB, 'concreto', CONC);

  // roof deck
  techo(X0 + 0.2, XA, 0.2, ZB - 0.2, YR + 0.03, 'concreto', 0x8b8b86);
  techo(XA, XD, ZC, ZB - 0.2, YR + 0.03, 'concreto', 0x8b8b86);
  techo(XD, X1 - 0.2, 0.2, ZB - 0.2, YR + 0.03, 'concreto', 0x8b8b86);

  // oblique glass faces joining the wings to the recessed centre
  const diagonales = [[XA, XB, 1], [XD, XC, -1]];
  for (const [xa, xb, s] of diagonales) {
    cuad([xa, Y0, 0], [xb, Y0, ZC], [xb, TOP, ZC], [xa, TOP, 0], 'vidrio', VIDC);
    const mx = (xa + xb) / 2, mz = ZC / 2;
    cuad([xa, YR + 0.03, 0], [mx, YR + 0.03, mz], [xb, YR + 0.03, ZC], [xa, YR + 0.03, ZC], 'concreto', 0x8b8b86);
    cuad([xa, 4.3, 0], [mx, 4.3, mz], [xb, 4.3, ZC], [xa, 4.3, ZC], 'liso', NEGRO);
    const ox = 0.03 * s, oz = -0.03;
    for (let j = 0; j <= FILAS; j++) {
      const y = Math.min(Y0 + j * H, TOP - 0.05);
      cuad([xa + ox, y, oz], [xb + ox, y, ZC + oz], [xb + ox, y + 0.05, ZC + oz], [xa + ox, y + 0.05, oz], 'metal', LIN);
    }
    cuad([xa, 4.3, 0], [xb, 4.3, ZC], [xb, Y0, ZC], [xa, Y0, 0], 'liso', NEGRO);
  }

  // curtain wall grid
  function malla(cara, a0, a1, p, cols) {
    for (let j = 0; j <= FILAS; j++) {
      const y = Math.min(Y0 + j * H, TOP - 0.05);
      pano(cara, a0, a1, y, y + 0.05, p, 'metal', LIN);
    }
    for (let i = 0; i <= cols; i++) {
      const c = a0 + 0.025 + (a1 - a0 - 0.05) * i / cols;
      pano(cara, c - 0.025, c + 0.025, Y0, TOP, p, 'metal', LIN);
    }
  }
  malla('frente', X0, XA, -0.03, 9);
  malla('frente', XB, XC, ZC - 0.03, 6);
  malla('frente', XD, X1, -0.03, 9);
  malla('der', 0, ZB, X1 + 0.03, 17);
  malla('izq', 0, ZB, 0.02, 17);

  // open awning windows
  function abierta(a0, a1, y0, p) {
    pano('frente', a0, a1, y0, y0 + 1.1, p - 0.04, 'liso', OSC);
    inclinado(a0, a1, y0 + 0.3, p - 0.6, y0 + 1.12, p - 0.03, 'vidrio', 0xa9cfcb);
    cuad([a0, y0 + 0.3, p - 0.6], [a1, y0 + 0.3, p - 0.6], [a1, y0 + 0.37, p - 0.6], [a0, y0 + 0.37, p - 0.6], 'metal', LIN);
  }
  const cw = (X1 - XD) / 9, cc = (XC - XB) / 6;
  abierta(XD + cw + 0.05, XD + 2 * cw - 0.05, Y0 + 10 * H + 0.06, 0);
  abierta(XB + 4 * cc + 0.05, XB + 5 * cc - 0.05, Y0 + 9 * H + 0.06, ZC);

  // ---------- dark edge and soffit ----------
  caja(X0, XA, 4.3, Y0, -0.05, ZB, 'liso', NEGRO);
  caja(XA, XD, 4.3, Y0, ZC, ZB, 'liso', NEGRO);
  caja(XD, X1, 4.3, Y0, -0.05, ZB, 'liso', NEGRO);
  cuad([X0, 4.3, -0.05], [XA, 4.3, -0.05], [XA, 4.3, ZB], [X0, 4.3, ZB], 'liso', 0x222426);
  cuad([XA, 4.3, ZC], [XD, 4.3, ZC], [XD, 4.3, 3.3], [XA, 4.3, 3.3], 'liso', 0x222426);
  cuad([XD, 4.3, -0.05], [X1, 4.3, -0.05], [X1, 4.3, ZB], [XD, 4.3, ZB], 'liso', 0x222426);

  // ---------- ground floor ----------
  caja(0.4, XA, 0, 4.3, 1.6, ZB, 'liso', NEGRO);
  caja(XA, XD, 0, 4.3, 3.2, ZB, 'liso', NEGRO);
  caja(XD, 32.95, 0, 4.3, 1.6, ZB, 'liso', NEGRO);

  // entrance platform and steps
  caja(X0, X1, 0, 0.6, 0, 3.2, 'liso', 0x80594f);
  techo(X0, 22.5, 0, 0.35, 0.615, 'concreto', 0xc9c8c3);
  for (let i = 1; i <= 3; i++) {
    const z = -1.45 + (i - 1) * 0.48;
    caja(X0, 22.5, 0, 0.15 * i, z, 0, 'liso', 0x24272a);
    techo(X0, 22.5, z, z + 0.48, 0.15 * i + 0.012, 'concreto', 0xc9c8c3);
  }
  // front planter with railing
  caja(22.5, 31, 0, 0.3, -1.45, 0, 'liso', 0x202326);
  techo(22.7, 30.8, -1.25, -0.05, 0.315, 'concreto', 0xb9b8b2);
  baranda('frente', 22.6, X1, 0.6, 0.06, {alto: 0.95, color: ACERO, cada: 1.6});
  baranda('der', -1.4, 0, 0.45, 22.45, {alto: 0.95, color: ACERO, cada: 0.7});

  // polished black piers beside the entrance
  function pilar(x0, x1, xe, xf) {
    caja(x0, x1, 0.6, 4.3, 0.6, 1.6, 'liso', 0x1d2022);
    cuad([xe, 0.6, 0.6], [xf, 0.6, 3.2], [xf, 4.3, 3.2], [xe, 4.3, 0.6], 'liso', 0x232629);
    for (let k = 1; k < 8; k++) {
      const y = 0.6 + k * 0.4625;
      pano('frente', x0, x1, y, y + 0.018, 0.585, 'liso', JUNTA);
    }
    for (let k = 1; k < 5; k++) {
      const x = x0 + (x1 - x0) * k / 5;
      pano('frente', x, x + 0.018, 0.6, 4.3, 0.585, 'liso', JUNTA);
    }
  }
  pilar(8.3, XA, XA, XB);
  pilar(XD, 25, XD, XC);

  // ground floor windows with planters
  for (const [a, b, pa, pb] of [[1.3, 7.5, 0.6, 8.3], [25.8, 32, 25, 32.8]]) {
    ventana('frente', a, b, 1.3, 3.75, 1.6, {vidrio: 0x4d5c60, marco: 0x101214, nx: 4, ny: 1});
    caja(pa, pb, 0.6, 1.05, 0.75, 1.6, 'liso', 0x1d2022);
    techo(pa + 0.1, pb - 0.1, 0.85, 1.55, 1.065, 'liso', 0x3f5a2c);
  }
  // black tile joints on the visible side
  for (let k = 1; k < 8; k++) {
    pano('der', 1.6, ZB, 0.6 + k * 0.4625, 0.62 + k * 0.4625, 32.97, 'liso', JUNTA);
  }

  // entrance glazing
  ventana('frente', 12.8, 14.9, 0.6, 3.7, 3.2, {vidrio: 0x5a6b6c, marco: 0x15181a, nx: 1, ny: 1});
  ventana('frente', 14.9, 17.1, 0.6, 3.7, 3.2, {vidrio: 0x5a6b6c, marco: 0x15181a, nx: 2, ny: 1});
  ventana('frente', 19.3, 20.5, 0.6, 3.7, 3.2, {vidrio: 0x5a6b6c, marco: 0x15181a, nx: 1, ny: 1});
  // revolving door drum
  const dn = 8, dr = 1.05, dx = 18.2;
  for (let i = 0; i < dn; i++) {
    const t0 = Math.PI * i / dn, t1 = Math.PI * (i + 1) / dn;
    const xa = dx - dr * Math.cos(t0), za = 3.2 - dr * Math.sin(t0);
    const xb = dx - dr * Math.cos(t1), zb = 3.2 - dr * Math.sin(t1);
    cuad([xa, 0.6, za], [xb, 0.6, zb], [xb, 3.3, zb], [xa, 3.3, za], 'vidrio', 0x6d8080);
    cuad([xa, 3.3, za], [xb, 3.3, zb], [xb, 3.7, zb], [xa, 3.7, za], 'metal', 0x1c1f21);
    cuad([xa, 3.7, za], [xb, 3.7, zb], [xb, 3.7, 3.2], [xa, 3.7, 3.2], 'metal', 0x1c1f21);
    if (i > 0 && i % 2 === 0) caja(xa - 0.035, xa + 0.035, 0.6, 3.3, za - 0.035, za + 0.035, 'metal', 0x1c1f21);
  }
  // brown entrance step
  caja(14, 17, 0.6, 0.75, 2.1, 3.2, 'liso', 0x8a5140);
  caja(14.3, 16.8, 0.75, 0.88, 2.5, 3.2, 'liso', 0x8a5140);

  // ---------- steel SURA sign ----------
  function trazo(pts, ox, oy, w, h, g) {
    const zf = -0.2;
    for (let i = 0; i < pts.length - 1; i++) {
      let xa = ox + pts[i][0] * w, ya = oy + pts[i][1] * h;
      let xb = ox + pts[i + 1][0] * w, yb = oy + pts[i + 1][1] * h;
      const L = Math.hypot(xb - xa, yb - ya), ux = (xb - xa) / L, uy = (yb - ya) / L;
      const e = g * 0.2;
      xa -= ux * e; ya -= uy * e; xb += ux * e; yb += uy * e;
      const nx = -uy * g / 2, ny = ux * g / 2;
      cuad([xa - nx, ya - ny, zf], [xb - nx, yb - ny, zf], [xb + nx, yb + ny, zf], [xa + nx, ya + ny, zf], 'metal', 0xd2d5d6);
      cuad([xa - nx, ya - ny, zf], [xb - nx, yb - ny, zf], [xb - nx, yb - ny, 0], [xa - nx, ya - ny, 0], 'metal', 0x85898c);
      cuad([xa + nx, ya + ny, zf], [xb + nx, yb + ny, zf], [xb + nx, yb + ny, 0], [xa + nx, ya + ny, 0], 'metal', 0x85898c);
    }
  }
  const LS = [[1, .95], [.3, .95], [.08, .82], [.08, .65], [.25, .53], [.75, .47], [.92, .35], [.92, .18], [.7, .05], [0, .05]];
  const LU = [[.05, 1], [.05, .35], [.2, .1], [.45, .03], [.75, .1], [.92, .35], [.92, 1]];
  const LR = [[.08, 0], [.08, .65], [.25, .9], [.5, .97], [1, .97]];
  const LA = [[.1, .97], [.7, .97], [.92, .8], [.92, .03], [.3, .03], [.08, .15], [.08, .4], [.3, .55], [.92, .55]];
  trazo(LS, 24.2, 5.1, 0.95, 1.35, 0.24);
  trazo(LU, 25.45, 5.1, 1.05, 1.35, 0.24);
  trazo(LR, 26.8, 5.1, 0.72, 1.35, 0.24);
  trazo(LA, 27.65, 5.1, 1.0, 1.35, 0.24);
  // wing emblem
  const plumas = [[28.85, 7.2, 6.2], [28.9, 6.82, 6.13], [28.95, 6.46, 6.06], [29.05, 6.1, 5.99], [29.4, 5.68, 5.92], [29.15, 5.27, 5.85], [28.9, 4.92, 5.78]];
  for (const [x, y, yt] of plumas) {
    const xt = 30.65 - Math.abs(yt - 6) * 0.5, yb = y - 0.22;
    cuad([x + 0.12, yb, -0.2], [xt, yt - 0.03, -0.2], [xt, yt + 0.03, -0.2], [x, y, -0.2], 'metal', 0xd2d5d6);
    cuad([x + 0.12, yb, -0.2], [xt, yt - 0.03, -0.2], [xt, yt - 0.03, 0], [x + 0.12, yb, 0], 'metal', 0x85898c);
    cuad([x, y, -0.2], [xt, yt + 0.03, -0.2], [xt, yt + 0.03, 0], [x, y, 0], 'metal', 0x85898c);
  }

  // ---------- grey cylindrical column at the right side ----------
  const n = 12, r = 0.55, kx = 34.3, kz = 2.6, ky = TOP - 1.4;
  const P = [];
  for (let i = 0; i < n; i++) {
    const t = 2 * Math.PI * i / n;
    P.push([kx + r * Math.cos(t), kz + r * Math.sin(t)]);
  }
  for (let i = 0; i < n; i++) {
    const a = P[i], b = P[(i + 1) % n];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], ky, b[1]], [a[0], ky, a[1]], 'liso', GRIS);
  }
  for (let i = 1; i < n - 1; i += 2) {
    cuad([P[0][0], ky, P[0][1]], [P[i][0], ky, P[i][1]], [P[i + 1][0], ky, P[i + 1][1]], [P[(i + 2) % n][0], ky, P[(i + 2) % n][1]], 'liso', GRIS);
  }
  for (let f = 0; f < 9; f++) {
    const y = Y0 + f * 3 * H;
    caja(X1, kx, y, y + 0.55, kz - 0.3, kz + 0.75, 'liso', 0x4c535b);
  }
  caja(X1, X1 + 0.18, Y0, ky, kz + 0.45, kz + 1.2, 'liso', 0x4c535b);

  // ---------- back ----------
  pano('fondo', X0, X1, 0, TOP, ZB + 0.02, 'concreto', CONC);
  for (let f = 0; f < 9; f++) {
    const y = Y0 + f * 3 * H;
    pano('fondo', X0, X1, y, y + 0.15, ZB + 0.04, 'concreto', 0x8f8d86);
    if (f === 0) continue;
    rejilla(1.2, 32.2, y + 1.1, y + 2.9, 7, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB + 0.02, {vidrio: 0x3d6f70, marco: 0x4a5557, nx: 3, ny: 1});
    }, {margenX: 0.6, margenY: 0});
  }
  // low rear volume
  caja(4, 29, 0, 7.9, ZB, 29.4, 'concreto', CONC);
  techo(4.1, 28.9, ZB + 0.1, 29.3, 7.92, 'concreto', 0x85847f);
  for (const y of [1.2, 5]) {
    for (let i = 0; i < 6; i++) {
      const a = 5 + i * 4;
      ventana('fondo', a, a + 2.8, y, y + 1.7, 29.4, {vidrio: 0x3d6f70, marco: 0x4a5557, nx: 3, ny: 1});
    }
  }

  // ---------- roof equipment ----------
  caja(12, 21.5, YR, 39.4, 9, 16, 'concreto', 0x9b9a94);
  caja(11.9, 21.6, 39.4, 39.6, 8.9, 16.1, 'concreto', 0x7f7e79);
  pano('frente', 13, 14, YR + 0.05, YR + 2.1, 8.97, 'metal', 0x4a5054);
  ventana('frente', 16, 20, YR + 1.6, YR + 2.7, 9, {vidrio: 0x3d6f70, marco: 0x4a5557, nx: 4, ny: 1});
  for (let i = 0; i < 3; i++) {
    caja(24 + i * 2.6, 25.8 + i * 2.6, YR, YR + 1.1, 11, 13, 'metal', 0xa4a8a8);
    caja(4 + i * 2.4, 5.6 + i * 2.4, YR, YR + 1, 13, 14.8, 'metal', 0xa4a8a8);
  }
}
