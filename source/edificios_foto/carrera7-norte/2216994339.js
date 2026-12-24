export const medidas = { ancho: 56.1, fondo: 53.3, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe8eaee, BL2 = 0xdcdfe5, LIN = 0xc3c8d1, ZOC = 0x9ba5b4, NEG = 0x24262b;
  const VID = 0x52606e, MAR = 0x25272b, TEJA = 0x8d8f90, AZUL = 0x27356f, AMA = 0xd9cf3c;
  const X0 = 8.5, XF = 54.2, N = 12, P = (XF - X0) / N;
  const L = x => x * 1.8 / 54.3 + 0.01; // slightly oblique front line of the lot

  // Vertical prism over a four-point plan
  const prisma = (q, y0, y1, mat, col, top) => {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], mat, top);
    if (y0 > 0) cuad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0, q[2][1]], [q[3][0], y0, q[3][1]], mat, col);
  };
  // Slab following the oblique front line
  const franja = (xa, xb, y0, y1, d0, d1, mat, col, top) =>
    prisma([[xa, L(xa) + d0], [xb, L(xb) + d0], [xb, L(xb) + d1], [xa, L(xa) + d1]], y0, y1, mat, col, top);

  // ---------- FRONT WING: 12 bays ----------
  for (let i = 0; i < N; i++) {
    const a = X0 + i * P, b = a + P, z = L(b) + 0.35;
    caja(a, b, 0, 8.0, z, 12.1, 'liso', BL);
    pano('frente', a, b, 0, 0.9, z - 0.012, 'liso', ZOC);
    pano('frente', a, b, 3.92, 3.97, z - 0.012, 'liso', LIN);
    pano('frente', a, b, 5.25, 5.3, z - 0.012, 'liso', LIN);
    const w0 = a + 0.66, w1 = b - 0.6;
    ventana('frente', w0, w1, 5.95, 7.4, z, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    caja(w0, w1, 7.05, 7.11, z - 0.06, z, 'metal', MAR);
    if (i !== 6) {
      ventana('frente', w0 - 0.05, w1 + 0.05, 1.6, 3.65, z, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    }
  }

  // Fins supporting the parapet: tapered brackets, full height beside the entrance
  for (let i = 1; i < N; i++) {
    const x = X0 + i * P, a = x - 0.14, b = x + 0.14, f = L(x) + 0.03, w = L(x) + 0.5;
    if (i === 6 || i === 7) {
      caja(a, b, 0, 7.62, f, w, 'liso', BL);
    } else {
      const m = L(x) + 0.29, yb = 5.1;
      cuad([a, yb, m], [b, yb, m], [b, 7.62, f], [a, 7.62, f], 'liso', BL);
      cuad([a, yb, w], [a, yb, m], [a, 7.62, f], [a, 7.62, w], 'liso', BL2);
      cuad([b, yb, w], [b, yb, m], [b, 7.62, f], [b, 7.62, w], 'liso', BL2);
      cuad([a, yb, m], [b, yb, m], [b, yb, w], [a, yb, w], 'liso', BL2);
    }
  }
  caja(53.8, XF, 0, 7.62, L(XF) + 0.02, 2.5, 'liso', BL);

  // Projecting parapet band and dark coping
  franja(X0, XF, 7.6, 8.95, 0, 0.6, 'liso', BL, BL2);
  franja(X0, XF, 8.95, 9.03, -0.04, 0.64, 'metal', NEG, NEG);

  // Roof behind the parapet
  cuad([X0, 8.6, L(X0) + 0.55], [XF, 8.6, L(XF) + 0.55], [XF, 8.02, 12.1], [X0, 8.02, 12.1], 'metal', TEJA);
  for (let i = 1; i < 12; i++) {
    const x = X0 + i * P;
    cuad([x, 8.63, L(x) + 0.55], [x + 0.12, 8.63, L(x) + 0.55], [x + 0.12, 8.05, 12.1], [x, 8.05, 12.1], 'metal', 0xa5a7a8);
  }

  // Right side: stepped parapet, windows and downpipe
  caja(53.95, XF, 7.95, 8.95, 2.3, 7.2, 'liso', BL);
  caja(53.93, XF + 0.03, 8.95, 9.03, 2.3, 7.2, 'metal', NEG);
  caja(53.95, XF, 7.95, 8.5, 7.2, 12.1, 'liso', BL);
  caja(53.93, XF + 0.03, 8.5, 8.57, 7.2, 12.1, 'metal', LIN);
  ventana('der', 4.6, 7.0, 5.95, 7.4, XF, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  ventana('der', 8.0, 10.2, 5.95, 7.4, XF, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  pano('der', 2.6, 12.0, 5.25, 5.3, XF + 0.012, 'liso', LIN);
  pano('der', 2.6, 12.0, 0, 0.9, XF + 0.012, 'liso', ZOC);
  caja(XF, XF + 0.14, 0, 8.4, 11.2, 11.4, 'liso', BL2);

  // ---------- SIGN LETTERING ----------
  const bx = t => X0 + t * P;
  const palabra = (t0, t1, y0, y1, txt, tinta) => {
    const a = bx(t0), b = bx(t1), p = L(a) - 0.05;
    caja(a, b, y0, y1, p + 0.012, L(b) + 0.1, 'liso', BL);
    aviso('frente', a, b, y0, y1, p, txt, {fondo: BL, tinta: tinta});
  };
  palabra(1.45, 3.48, 7.93, 8.87, 'GIMNASIO', 0x3b3e4a);
  palabra(3.74, 4.56, 7.93, 8.87, 'JOSÉ', 0x3b3e4a);
  palabra(4.76, 6.34, 7.93, 8.87, 'JOAQUÍN', 0x3b3e4a);
  palabra(6.52, 7.72, 7.95, 8.87, 'CASAS', 0x3b3e4a);
  palabra(6.54, 7.72, 7.66, 7.91, 'INTERNATIONAL EDUCATION', 0x4a4d58);

  // Navy banner at the right end
  franja(42.9, 54.0, 7.52, 9.0, -0.16, 0.05, 'liso', AZUL, AZUL);
  franja(42.55, 43.25, 7.52, 9.0, -0.19, 0.05, 'liso', AMA, AMA);
  aviso('frente', 46.1, 51.2, 7.95, 8.8, L(46.1) - 0.19, 'JOSÉ JOACO', {fondo: AZUL, tinta: 0xf2f3f7});
  aviso('frente', 50.2, 53.4, 7.58, 7.88, L(50.2) - 0.2, '#BilingualSchool', {fondo: AZUL, tinta: AMA});
  {
    // Simplified lion crest
    const e = (x, y) => [x, y, L(x) - 0.18];
    cuad(e(44.3, 8.35), e(44.75, 8.05), e(44.85, 8.75), e(44.5, 8.85), 'liso', AMA);
    cuad(e(44.75, 8.75), e(44.85, 8.6), e(45.35, 8.55), e(45.15, 8.82), 'liso', AMA);
    cuad(e(44.85, 8.45), e(45.4, 8.4), e(45.25, 8.25), e(44.9, 8.3), 'liso', AMA);
    cuad(e(44.65, 8.05), e(44.95, 7.7), e(45.15, 8.0), e(44.9, 8.2), 'liso', AMA);
  }

  // ---------- ENTRANCE ----------
  {
    const a = bx(6), b = bx(7), z = L(b) + 0.35, d0 = a + 0.68, d1 = b - 0.68, h = 1.4;
    ventana('frente', d0, d1, h, 3.7, z, {vidrio: 0x46525d, marco: 0x3a2b26, grosor: 0.1, nx: 2, ny: 1});
    caja(d0 + 0.1, d0 + 0.95, h, 3.6, z - 0.09, z, 'liso', 0x49342c);
    const s0 = d0 - 0.2, s1 = d1 + 0.2, n = 8, t = 0.27, zl = z - 0.7;
    caja(s0, s1, 0, h, zl, z, 'concreto', 0x9a8c86);
    for (let k = 1; k < n; k++) {
      caja(s0, s1, 0, h - k * h / n, zl - k * t, zl - (k - 1) * t, 'liso', k % 2 ? 0x874840 : 0x7c4039);
    }
    const zf = zl - 7 * t + 0.1;
    for (const x of [s0 + 0.03, s1 - 0.08]) {
      caja(x, x + 0.05, h, h + 0.95, zl + 0.02, zl + 0.07, 'metal', NEG);
      caja(x, x + 0.05, 0, 1.12, zf, zf + 0.05, 'metal', NEG);
      caja(x, x + 0.05, h + 0.9, h + 0.95, zl + 0.02, z, 'metal', NEG);
      cuad([x + 0.025, 1.05, zf], [x + 0.025, h + 0.88, zl + 0.05], [x + 0.025, h + 0.95, zl + 0.05], [x + 0.025, 1.12, zf], 'metal', NEG);
    }
    // Plaques to the right of the door
    const z7 = L(bx(8)) + 0.35;
    caja(b + 0.18, b + 0.55, 2.75, 3.15, z7 - 0.04, z7, 'liso', 0x7a3038);
    caja(b + 0.2, b + 0.53, 2.05, 2.5, z7 - 0.04, z7, 'liso', 0xf4f4f4);
  }

  // ---------- TALLER LEFT BLOCK WITH BILLBOARD ----------
  const zb = L(X0);
  caja(0, X0, 0, 9.7, zb, 12.1, 'liso', BL);
  caja(0, X0 + 0.04, 9.7, 9.78, zb - 0.04, zb + 0.3, 'metal', LIN);
  caja(0, 0.25, 9.7, 9.78, zb + 0.3, 12.1, 'metal', LIN);
  caja(X0 - 0.25, X0 + 0.04, 9.7, 9.78, zb + 0.3, 12.1, 'metal', LIN);
  techo(0.25, X0 - 0.25, zb + 0.3, 12.1, 9.72, 'concreto', 0x9b9b98);
  pano('frente', 0, X0, 0, 0.9, zb - 0.012, 'liso', ZOC);
  pano('frente', 0, X0, 3.92, 3.97, zb - 0.012, 'liso', LIN);
  caja(0.1, 7.9, 4.92, 5.08, zb - 0.14, zb, 'liso', BL2);
  ventana('frente', 1.1, 3.4, 1.6, 3.65, zb, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  ventana('frente', 4.8, 7.3, 1.6, 3.65, zb, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  {
    const p = zb - 0.06, q = p - 0.012, G = 0x666a74, F = 0xc9ccd3;
    caja(1.5, 7.7, 5.65, 9.05, p, zb, 'liso', F);
    const top = [6.5, 6.35, 6.4, 6.7, 7.1, 7.3, 7.35];
    for (let i = 0; i < 6; i++) {
      const a = 1.5 + i * 6.2 / 6, b = a + 6.2 / 6;
      cuad([a, 5.65, q], [b, 5.65, q], [b, top[i + 1], q], [a, top[i], q], 'liso', G);
    }
    // Student silhouette
    const r = q - 0.01;
    cuad([1.7, 6.1, r], [3.0, 6.1, r], [2.75, 7.45, r], [1.95, 7.45, r], 'liso', 0x4d515b);
    cuad([2.05, 7.4, r], [2.65, 7.4, r], [2.6, 8.2, r], [2.1, 8.2, r], 'liso', 0x85878e);
    cuad([1.95, 7.9, r - 0.005], [2.7, 7.95, r - 0.005], [2.6, 8.4, r - 0.005], [2.1, 8.4, r - 0.005], 'liso', 0x3b3e46);
    aviso('frente', 4.0, 7.4, 7.85, 8.2, r, 'ADMISIONES', {fondo: F, tinta: 0xa8404d});
    aviso('frente', 4.0, 6.7, 7.45, 7.8, r, 'ABIERTAS', {fondo: F, tinta: 0xa8404d});
    aviso('frente', 3.6, 7.4, 8.4, 8.85, r, 'INTERNATIONAL EDUCATION', {fondo: F, tinta: 0x555964});
    aviso('frente', 3.5, 7.4, 5.8, 6.15, r, 'Preescolar · Primaria · Bachillerato', {fondo: G, tinta: 0xf0f0f0});
  }

  // ---------- LEFT WING ----------
  const zi = 12.1, zfin = 42.1, xw = 16.8, hw = 7.6;
  caja(0, xw, 0, hw, zi, zfin, 'liso', BL);
  cuad([0, hw, zi], [0, hw, zfin], [8.4, 8.6, zfin], [8.4, 8.6, zi], 'metal', TEJA);
  cuad([xw, hw, zi], [xw, hw, zfin], [8.4, 8.6, zfin], [8.4, 8.6, zi], 'metal', TEJA);
  for (const z of [zi + 0.01, zfin]) {
    cuad([0, hw, z], [8.4, hw, z], [xw, hw, z], [8.4, 8.6, z], 'liso', BL);
  }
  rejilla(12.9, 41.5, 1.6, 7.3, 7, 1, (a, b) => {
    ventana('der', a, b, 5.8, 7.2, xw, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('der', a, b, 1.5, 3.6, xw, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('izq', a + 0.4, b - 0.4, 5.9, 7.1, 0.07, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }, {margenX: 0.75, margenY: 0});

  // Courtyard side of the front wing
  rejilla(17.2, 53.9, 1.5, 7.4, 10, 1, (a, b) => {
    ventana('fondo', a, b, 5.95, 7.4, 12.1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('fondo', a, b, 1.5, 3.6, 12.1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }, {margenX: 0.65, margenY: 0});

  // ---------- OBLIQUE REAR WING ----------
  const RT = 0x9a9b99, hr = 7.4;
  prisma([[0.1, 42.05], [6.6, 46.2], [9.95, 43.6], [10.1, 42.05]], 0, hr, 'liso', BL, RT);
  prisma([[9.9, 42.05], [10.0, 43.8], [18.1, 53.1], [16.8, 42.05]], 0, hr, 'liso', BL, RT);
  prisma([[16.9, 43.4], [18.1, 53.1], [47.1, 51.1], [46.8, 41.7]], 0, hr, 'liso', BL, RT);
  prisma([[46.85, 38.15], [47.1, 51.1], [55.9, 49.65], [54.85, 35.65]], 0, hr, 'liso', BL, RT);

  // Windows for oblique walls; s chooses the outward side
  const oblicua = (A, B, n, s) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], len = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / len, uz = dz / len, nx = -uz * s, nz = ux * s, paso = len / n;
    const placa = (u0, u1, y0, y1, d, mat, col) => {
      const f = (u, y) => [A[0] + ux * u + nx * d, y, A[1] + uz * u + nz * d];
      cuad(f(u0, y0), f(u1, y0), f(u1, y1), f(u0, y1), mat, col);
    };
    for (let i = 0; i < n; i++) {
      const u0 = i * paso + paso * 0.18, u1 = (i + 1) * paso - paso * 0.18, um = (u0 + u1) / 2;
      for (const h of [[1.5, 3.6], [5.6, 7.0]]) {
        placa(u0, u1, h[0], h[1], 0.02, 'metal', MAR);
        placa(u0 + 0.07, um - 0.03, h[0] + 0.07, h[1] - 0.07, 0.04, 'vidrio', VID);
        placa(um + 0.03, u1 - 0.07, h[0] + 0.07, h[1] - 0.07, 0.04, 'vidrio', VID);
      }
    }
  };
  oblicua([16.9, 43.4], [46.8, 41.7], 8, -1);
  oblicua([18.1, 53.1], [47.1, 51.1], 8, 1);
  oblicua([47.1, 51.1], [55.9, 49.65], 2, 1);
  oblicua([46.85, 38.15], [54.85, 35.65], 2, -1);
  oblicua([54.85, 35.65], [55.9, 49.65], 4, -1);

  // ---------- ROOFTOP WATER TANK ----------
  {
    const cx = 47.2, cz = 9.2, r = 0.95, y0 = 8.0, y1 = 10.7, k = 12;
    for (let i = 0; i < k; i++) {
      const a = i * 2 * Math.PI / k, b = (i + 1) * 2 * Math.PI / k, m = (a + b) / 2;
      const A = [cx + r * Math.cos(a), cz + r * Math.sin(a)], B = [cx + r * Math.cos(b), cz + r * Math.sin(b)];
      const M = [cx + r * Math.cos(m) * 0.966, cz + r * Math.sin(m) * 0.966];
      cuad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], 'liso', 0xe4e6e8);
      cuad([cx, y1 + 0.15, cz], [A[0], y1, A[1]], [M[0], y1, M[1]], [B[0], y1, B[1]], 'liso', 0xd3d6d9);
    }
    caja(cx - 0.3, cx + 0.3, 9.6, 10.2, cz - r - 0.03, cz - r + 0.12, 'liso', AMA);
  }
}
