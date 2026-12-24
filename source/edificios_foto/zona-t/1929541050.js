export const medidas = { ancho: 10, fondo: 16.3, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WHITE = 0xdcdad5, DARK = 0x3b3b3e, BLACK = 0x1f2022, GLASS = 0x3a3634;
  const FRAME = 0x26272a, TILE = 0xa4604a, ROOF = 0x77756f, PARTY = 0xc9c6be;
  const XR = 9.92, XS = 3.4;

  // Oblique facade line of the centre and right bays
  const zf = (x) => 0.9 - (x - 3.4) * 0.9 / 6.6;

  // Prism following the oblique facade; d = depth behind the facade line
  function prisma(x0, x1, y0, y1, d0, d1, mat, col) {
    const a = zf(x0), b = zf(x1);
    const A = [x0, y0, a + d0], B = [x1, y0, b + d0], C = [x1, y1, b + d0], D = [x0, y1, a + d0];
    const E = [x0, y0, a + d1], F = [x1, y0, b + d1], G = [x1, y1, b + d1], H = [x0, y1, a + d1];
    cuad(A, B, C, D, mat, col);
    cuad(E, A, D, H, mat, col);
    cuad(B, F, G, C, mat, col);
    cuad(D, C, G, H, mat, col);
    cuad(E, F, B, A, mat, col);
  }
  // Glazing on the oblique facade, with mullions and transoms
  function vidriera(x0, x1, y0, y1, d, verticals, horizontals, col) {
    const g = 0.06;
    cuad([x0, y0, zf(x0) + d], [x1, y0, zf(x1) + d], [x1, y1, zf(x1) + d], [x0, y1, zf(x0) + d], 'vidrio', col);
    prisma(x0, x1, y0, y0 + g, d - 0.06, d + 0.02, 'metal', FRAME);
    prisma(x0, x1, y1 - g, y1, d - 0.06, d + 0.02, 'metal', FRAME);
    prisma(x0, x0 + g, y0, y1, d - 0.06, d + 0.02, 'metal', FRAME);
    prisma(x1 - g, x1, y0, y1, d - 0.06, d + 0.02, 'metal', FRAME);
    for (const v of verticals) prisma(v - g / 2, v + g / 2, y0, y1, d - 0.05, d + 0.02, 'metal', FRAME);
    for (const h of horizontals) prisma(x0, x1, h - g / 2, h + g / 2, d - 0.05, d + 0.02, 'metal', FRAME);
  }

  // ---------- Massing ----------
  caja(0, XR, 0, 5.6, 1.3, 16, 'liso', PARTY);
  caja(0, XS, 0, 5.6, 0.35, 1.3, 'liso', WHITE);
  prisma(XS, XR, 0, 5.6, 0.35, 1.3, 'liso', WHITE);

  // ---------- Entrance steps ----------
  caja(0.02, 9.9, 0, 0.15, -0.7, 1.32, 'concreto', 0x34322f);
  techo(0.02, 9.9, -0.7, 1.3, 0.158, 'ladrillo', TILE);
  caja(1.9, 7.7, 0.15, 0.3, -0.35, 1.31, 'concreto', 0x34322f);
  techo(1.9, 7.7, -0.35, 1.3, 0.308, 'ladrillo', TILE);

  // ---------- Left bay, ground floor (dark paint) ----------
  caja(0, 0.6, 0, 4.0, 0, 0.4, 'liso', DARK);
  caja(0.6, 3.2, 2.8, 4.0, 0, 0.4, 'liso', DARK);
  caja(3.2, XS, 0, 4.0, 0, 0.4, 'liso', DARK);
  caja(0.6, 3.2, 2.7, 2.82, -0.03, 0.38, 'liso', WHITE);
  caja(2.98, 3.22, 0.15, 2.72, -0.03, 0.38, 'liso', WHITE);
  caja(0.6, 1.98, 0.15, 1.3, 0.15, 0.38, 'liso', 0x444548);
  ventana('frente', 0.62, 1.96, 1.3, 2.7, 0.24, {vidrio: 0x282a2c, marco: BLACK, grosor: 0.08});
  caja(0.62, 1.96, 1.3, 2.7, 0.25, 0.38, 'liso', BLACK);
  ventana('frente', 2.0, 2.98, 0.3, 2.7, 0.24, {vidrio: 0x3b3029, marco: BLACK, grosor: 0.11, ny: 2});
  caja(2.0, 2.98, 0.3, 2.7, 0.25, 0.38, 'liso', BLACK);
  pano('frente', 1.0, 1.42, 1.65, 1.98, 0.17, 'liso', 0xc79b83);
  pano('frente', 2.6, 2.82, 2.38, 2.52, 0.12, 'liso', 0xb8453e);
  caja(2.12, 2.16, 1.2, 1.65, 0.12, 0.25, 'metal', 0x9a9a98);
  aviso('frente', 2.3, 2.62, 2.85, 2.99, -0.02, '78-33', {fondo: 0x1c1c1d, tinta: 0xd8c9a0});

  // ---------- Left bay, upper floor ----------
  caja(0, 0.3, 4.0, 5.8, 0, 0.4, 'liso', WHITE);
  caja(2.9, XS, 4.0, 5.8, 0, 0.4, 'liso', WHITE);
  caja(0.3, 2.9, 5.32, 5.8, 0, 0.4, 'liso', WHITE);
  ventana('frente', 0.3, 2.9, 4.08, 5.32, 0.14, {vidrio: 0x4a423c, marco: FRAME, grosor: 0.06});
  caja(0.3, 2.9, 4.0, 5.32, 0.15, 0.38, 'liso', BLACK);
  caja(1.23, 1.28, 4.1, 5.3, 0.08, 0.2, 'metal', FRAME);
  caja(0.2, XS, 3.98, 4.1, -0.14, 0.2, 'liso', BLACK);

  // ---------- Centre and right bays, ground floor ----------
  prisma(XS, 4.05, 0, 4.0, 0, 0.4, 'liso', DARK);
  prisma(4.05, 4.4, 0, 3.1, 0.04, 0.4, 'liso', WHITE);
  prisma(4.4, 6.4, 2.72, 3.1, 0.06, 0.4, 'liso', WHITE);
  prisma(6.4, 7.15, 0, 3.1, 0.04, 0.4, 'liso', WHITE);
  prisma(7.15, 9.55, 2.72, 3.1, 0.06, 0.4, 'liso', WHITE);
  prisma(9.55, XR, 0, 3.1, 0.06, 0.4, 'liso', WHITE);
  // Terracotta skirting
  prisma(4.05, 4.4, 0.15, 0.4, 0.015, 0.1, 'ladrillo', 0x8e4f3c);
  prisma(6.4, 7.15, 0.15, 0.4, 0.015, 0.1, 'ladrillo', 0x8e4f3c);
  prisma(9.55, XR, 0.1, 0.26, 0.03, 0.1, 'ladrillo', 0x8e4f3c);

  // Central double glass door
  vidriera(4.4, 6.4, 0.3, 2.72, 0.3, [4.68, 5.36, 5.46, 6.3], [0.42], 0x43332b);
  prisma(5.27, 5.3, 1.15, 1.7, 0.2, 0.3, 'metal', 0xa8a8a4);
  prisma(5.53, 5.56, 1.15, 1.7, 0.2, 0.3, 'metal', 0xa8a8a4);
  aviso('frente', 5.2, 5.6, 2.78, 2.93, 0.62, '78 35', {fondo: 0xd5d2cb, tinta: 0x4a3d30});

  // Right shopfront behind a barred gate
  vidriera(7.15, 9.55, 0.17, 2.72, 0.32, [7.95, 8.75], [], 0x35383a);
  for (let i = 0; i <= 16; i++) {
    const x = 7.18 + i * 0.145;
    prisma(x - 0.011, x + 0.011, 0.2, 2.7, 0.12, 0.145, 'metal', BLACK);
  }
  for (const y of [0.2, 0.95, 1.75, 2.66]) prisma(7.15, 9.55, y, y + 0.045, 0.11, 0.155, 'metal', BLACK);
  prisma(7.88, 7.98, 0.17, 2.72, 0.1, 0.3, 'metal', BLACK);
  prisma(7.72, 7.88, 1.25, 1.5, 0.1, 0.2, 'metal', 0x2c2d30);
  prisma(8.32, 8.52, 1.8, 2.05, 0.26, 0.31, 'liso', 0xd9d9d4);
  aviso('frente', 7.22, 7.46, 2.8, 2.93, zf(7.46) + 0.04, '78-37', {fondo: 0x1c1c1d, tinta: 0xd8c9a0});

  // Slim dark canopy above the central entrance
  prisma(4.0, 7.3, 2.98, 3.12, -0.45, 0.2, 'metal', 0x2a2b2d);

  // ---------- Centre and right bays, upper floor ----------
  prisma(4.05, XR, 3.1, 4.0, 0, 0.4, 'liso', WHITE);
  prisma(XS, 3.5, 4.0, 5.8, 0, 0.4, 'liso', WHITE);
  prisma(6.4, 6.8, 4.0, 5.8, 0, 0.4, 'liso', WHITE);
  prisma(9.68, XR, 4.0, 5.8, 0, 0.4, 'liso', WHITE);
  prisma(3.5, 6.4, 5.32, 5.8, 0, 0.4, 'liso', WHITE);
  prisma(6.8, 9.68, 5.32, 5.8, 0, 0.4, 'liso', WHITE);
  vidriera(3.5, 6.4, 4.08, 5.32, 0.14, [4.2, 5.75], [], GLASS);
  vidriera(6.8, 9.68, 4.08, 5.32, 0.14, [7.5, 8.95], [], GLASS);
  prisma(XS, 9.85, 3.98, 4.1, -0.14, 0.2, 'liso', BLACK);

  // ---------- Facade pipes, lamps and cameras ----------
  caja(3.12, 3.18, 3.45, 5.7, -0.07, 0.01, 'metal', 0xb9b7b1);
  caja(3.12, 3.38, 3.4, 3.46, -0.07, 0.01, 'metal', 0x55565a);
  caja(3.05, 3.25, 5.42, 5.56, -0.16, 0.01, 'metal', 0x4a4b4e);
  caja(0.1, 0.24, 5.4, 5.55, -0.16, 0.01, 'metal', 0x303133);
  prisma(9.74, 9.88, 5.4, 5.54, -0.16, 0.01, 'metal', 0x303133);

  // ---------- Roof, parapets and dark coping ----------
  techo(0.1, 9.82, 1.2, 15.9, 5.62, 'concreto', ROOF);
  caja(0, 0.16, 5.55, 5.85, 0.4, 16, 'liso', PARTY);
  caja(XR - 0.16, XR, 5.55, 5.85, 0.4, 16, 'liso', WHITE);
  caja(0, XR, 5.55, 5.85, 15.84, 16, 'liso', PARTY);
  caja(0, XS + 0.02, 5.8, 5.94, -0.18, 0.42, 'liso', 0x2b2b2c);
  prisma(XS, 9.97, 5.8, 5.94, -0.18, 0.42, 'liso', 0x2b2b2c);
  caja(0, 0.2, 5.84, 5.9, 0.4, 16, 'liso', 0x4a4947);
  caja(XR - 0.2, 9.96, 5.84, 5.9, 0.4, 16, 'liso', 0x4a4947);
  caja(0, XR, 5.84, 5.9, 15.8, 16, 'liso', 0x4a4947);
  // Roof sheet joints
  for (let i = 1; i < 8; i++) caja(0.16, XR - 0.16, 5.6, 5.65, 1.4 + i * 1.8, 1.46 + i * 1.8, 'concreto', 0x66645f);

  // Black water tanks on a low plinth
  caja(7.1, 9.7, 5.6, 6.1, 5.0, 6.6, 'concreto', 0x9b9281);
  function tanque(cx, cz, r, y0, y1, col) {
    const n = 12, b = [], t = [];
    for (let i = 0; i < n; i++) {
      const a = i * Math.PI * 2 / n, c = Math.cos(a), s = Math.sin(a);
      b.push([cx + c * r * 0.9, y0, cz + s * r * 0.9]);
      t.push([cx + c * r, y1, cz + s * r]);
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      cuad(b[i], b[j], t[j], t[i], 'liso', col);
    }
    for (let i = 0; i < 5; i++) cuad(t[i], t[i + 1], t[10 - i], t[11 - i], 'liso', 0x2c2d30);
  }
  tanque(7.75, 5.8, 0.55, 6.08, 6.95, 0x202123);
  tanque(9.03, 5.8, 0.6, 6.08, 7.15, 0x202123);
  tanque(9.03, 5.8, 0.3, 7.12, 7.25, 0x1b1c1e);

  // ---------- Right side: blank wall with downpipes ----------
  caja(XR - 0.01, 9.99, 0, 5.7, 1.5, 1.6, 'metal', BLACK);
  caja(XR - 0.01, 9.98, 0.2, 5.75, 0.75, 0.81, 'metal', 0xc5c3bd);
  caja(XR - 0.01, 9.97, 3.0, 3.1, 0.5, 15.9, 'liso', 0xbcb9b1);

  // ---------- Rear facade (inferred) ----------
  rejilla(0.5, 9.4, 3.7, 5.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16, {vidrio: 0x4b4f50, marco: FRAME, nx: 3});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, 15.95, 16.08, 'concreto', 0xa7a49c);
  }, {margenX: 0.35, margenY: 0.1});
  ventana('fondo', 0.9, 3.1, 1.0, 2.5, 16, {vidrio: 0x4b4f50, marco: FRAME, nx: 2});
  ventana('fondo', 4.2, 5.3, 0.05, 2.5, 16, {vidrio: 0x3a3c3d, marco: BLACK, grosor: 0.1, ny: 2});
  ventana('fondo', 6.6, 8.9, 1.0, 2.5, 16, {vidrio: 0x4b4f50, marco: FRAME, nx: 2});
}
