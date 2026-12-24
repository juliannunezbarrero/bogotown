export const medidas = { ancho: 42.5, fondo: 26.9, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const S = 4.6 / 42.5;
  const Z = (x, d) => S * x + d;
  const H = 8.6;
  const YEL = 0xe0a02c, CON = 0xb8ad98, BRI = 0x8f5440, WHI = 0xe4e3e0, GRY = 0x8c8580;
  const RED = 0xcf2f35, PUR = 0x43288a, GLA = 0x2c3836, DARK = 0x1d1f20, STEEL = 0x8f918e;

  // flat rectangle parallel to the oblique facade
  const pl = (x0, x1, y0, y1, d, m, c) =>
    cuad([x0, y0, Z(x0, d)], [x1, y0, Z(x1, d)], [x1, y1, Z(x1, d)], [x0, y1, Z(x0, d)], m, c);
  // box parallel to the oblique facade
  const ob = (x0, x1, y0, y1, d0, d1, m, c) => {
    pl(x0, x1, y0, y1, d0, m, c);
    cuad([x0, y1, Z(x0, d0)], [x1, y1, Z(x1, d0)], [x1, y1, Z(x1, d1)], [x0, y1, Z(x0, d1)], m, c);
    cuad([x0, y0, Z(x0, d1)], [x1, y0, Z(x1, d1)], [x1, y0, Z(x1, d0)], [x0, y0, Z(x0, d0)], m, c);
    cuad([x0, y0, Z(x0, d1)], [x0, y0, Z(x0, d0)], [x0, y1, Z(x0, d0)], [x0, y1, Z(x0, d1)], m, c);
    cuad([x1, y0, Z(x1, d0)], [x1, y0, Z(x1, d1)], [x1, y1, Z(x1, d1)], [x1, y1, Z(x1, d0)], m, c);
  };
  // stroke for hand-drawn logos on the facade plane
  const st = (xa, ya, xb, yb, w, d, c) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    const P = (x, y) => [x, y, Z(x, d)];
    cuad(P(xa - nx, ya - ny), P(xb - nx, yb - ny), P(xb + nx, yb + ny), P(xa + nx, ya + ny), 'liso', c);
  };
  const ring = (cx, cy, rx, ry, w, d, c) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1.08) / n * Math.PI * 2;
      st(cx + rx * Math.cos(a), cy + ry * Math.sin(a), cx + rx * Math.cos(b), cy + ry * Math.sin(b), w, d, c);
    }
  };
  // lettering panel, wedge-closed against the oblique plane
  const tx = (x0, x1, y0, y1, d, t, f, k) => {
    const p = Z(x0, d) - 0.015;
    aviso('frente', x0, x1, y0, y1, p, t, { fondo: f, tinta: k });
    cuad([x1, y0, p], [x1, y0, Z(x1, d)], [x1, y1, Z(x1, d)], [x1, y1, p], 'liso', f);
    cuad([x0, y1, p], [x1, y1, p], [x1, y1, Z(x1, d)], [x0, y1, Z(x0, d)], 'liso', f);
    cuad([x0, y0, p], [x1, y0, p], [x1, y0, Z(x1, d)], [x0, y0, Z(x0, d)], 'liso', f);
  };
  const glass = (x0, x1, y0, y1, nx, ny, fc) => {
    pl(x0, x1, y0, y1, 0.48, 'liso', DARK);
    pl(x0, x1, y0, y1, 0.36, 'vidrio', GLA);
    for (let i = 0; i <= nx; i++) {
      const c = Math.min(x1 - 0.03, Math.max(x0 + 0.03, x0 + (x1 - x0) * i / nx));
      ob(c - 0.03, c + 0.03, y0, y1, 0.3, 0.37, 'metal', fc);
    }
    for (let j = 0; j <= ny; j++) {
      const c = Math.min(y1 - 0.03, Math.max(y0 + 0.03, y0 + (y1 - y0) * j / ny));
      ob(x0, x1, c - 0.03, c + 0.03, 0.3, 0.37, 'metal', fc);
    }
  };
  const louver = (x0, x1, y0, y1) => {
    ob(x0, x1, y0, y1, 0.2, 0.5, 'metal', STEEL);
    const n = 8;
    for (let i = 0; i < n; i++) {
      const y = y0 + (y1 - y0) * (i + 0.3) / n;
      pl(x0, x1, y, y + 0.04, 0.185, 'liso', 0x55585a);
    }
    for (let x = x0 + 1; x < x1 - 0.3; x += 1) pl(x, x + 0.035, y0, y1, 0.175, 'metal', 0xa5a7a4);
  };

  const B = [0, 7, 13.8, 20.6, 27.8, 42.5];

  // ---------- massing ----------
  for (let i = 0; i < 5; i++) {
    const x0 = i === 0 ? 0.4 : B[i], x1 = i === 4 ? 42.3 : B[i + 1];
    caja(x0, x1, 0, 8, Z(B[i + 1], 0.55), 26.6, 'concreto', 0x9b9488);
  }
  cuad([0, 8.05, 0.3], [42.5, 8.05, 4.9], [42.4, 8.05, 26.7], [0.3, 8.05, 26.7], 'concreto', 0x85827b);
  // left party wall (salmon) and its parapet
  cuad([0, 0, 0], [0.3, 0, 26.7], [0.3, H, 26.7], [0, H, 0], 'liso', 0xb5655c);
  cuad([0.3, 8, 0.2], [0.6, 8, 26.7], [0.6, H, 26.7], [0.3, H, 0.2], 'liso', 0xb5655c);
  cuad([0, H, 0], [0.3, H, 0.03], [0.6, H, 26.7], [0.3, H, 26.7], 'concreto', 0x8f887b);
  cuad([0.0, 6.1, 0.0], [0.3, 6.1, 26.7], [0.3, 6.3, 26.7], [0.0, 6.3, 0.0], 'liso', 0x8f443f);
  // right side wall
  cuad([42.5, 0, 4.6], [42.4, 0, 26.7], [42.4, 6.5, 26.7], [42.5, 6.5, 4.6], 'ladrillo', BRI);
  cuad([42.5, 6.5, 4.6], [42.4, 6.5, 26.7], [42.4, H, 26.7], [42.5, H, 4.6], 'concreto', CON);
  cuad([42.2, 8, 4.7], [42.1, 8, 26.7], [42.1, H, 26.7], [42.2, H, 4.7], 'concreto', CON);
  cuad([42.5, H, 4.6], [42.4, H, 26.7], [42.1, H, 26.7], [42.2, H, 4.6], 'concreto', 0x9d9482);
  // back wall
  caja(0.3, 42.4, 0, H, 26.4, 26.7, 'concreto', 0xa59d8e);
  for (let i = 0; i < 5; i++) {
    const a = Math.max(0.3, B[i]), n = i === 4 ? 4 : 2, w = (B[i + 1] - a) / n;
    for (let k = 0; k < n; k++) {
      ventana('fondo', a + k * w + 0.7, a + (k + 1) * w - 0.7, 4.7, 6.1, 26.7, { nx: 2, vidrio: 0x3a4648, marco: 0x55585a });
    }
    caja(a + 1, a + 2.2, 0, 2.3, 26.68, 26.75, 'metal', 0x5d6062);
    ventana('fondo', a + 3, a + 5.6, 1.2, 2.5, 26.7, { nx: 3, vidrio: 0x3a4648, marco: 0x55585a });
  }

  // ---------- upper wall and coping per bay ----------
  const topC = [CON, 0xb0a48e, WHI, GRY, CON];
  for (let i = 0; i < 5; i++) {
    ob(B[i], B[i + 1], 6.45, 8.4, 0, 0.5, i === 2 || i === 3 ? 'liso' : 'concreto', topC[i]);
    ob(B[i], B[i + 1], 8.38, H, -0.1, 0.4, 'concreto', i === 2 ? 0xd9d8d4 : i === 3 ? 0x99928a : 0xa39a87);
    ob(B[i], B[i + 1], 8.2, 8.3, -0.04, 0.1, 'concreto', topC[i]);
    if (i > 0) caja(B[i] - 0.1, B[i] + 0.1, 8, 8.35, Z(B[i], 0.35), 26.5, 'concreto', 0x9b9488);
  }

  // ---------- bay 1: Sopas y Postres ----------
  ob(0, 0.6, 0, 6.45, 0, 0.55, 'ladrillo', YEL);
  ob(6.35, 7, 0, 6.45, 0, 0.55, 'ladrillo', YEL);
  ob(0.6, 6.35, 5.65, 6.45, 0, 0.55, 'liso', YEL);
  ob(0, 7, 6.38, 6.5, -0.06, 0.1, 'liso', 0xc98a22);
  ob(0.6, 6.35, 2.5, 3.65, 0, 0.55, 'liso', YEL);
  ob(0.6, 4.6, 0, 0.35, 0, 0.55, 'liso', YEL);
  ob(4.6, 5.15, 0, 2.5, 0, 0.55, 'liso', YEL);
  glass(0.6, 6.35, 3.65, 5.65, 4, 1, 0x3a2c1c);
  glass(0.6, 4.6, 0.35, 2.5, 3, 1, 0x6a4a1c);
  glass(5.15, 6.35, 0, 2.5, 1, 1, 0x4b2e1a);
  ventana('frente', 5.35, 6.15, 0.1, 2.05, Z(5.35, 0.3), { vidrio: 0x26302f, marco: 0x4b2e1a, nx: 1, ny: 2 });
  const sopas = (a, b, y0, y1) => {
    const BL = 0x2443a8, h = y1 - y0, w = b - a;
    ob(a, b, y0, y1, -0.16, 0.02, 'liso', 0x7c2430);
    pl(a + 0.12, b - 0.12, y0 + 0.1, y1 - 0.1, -0.175, 'liso', BL);
    const u = a + 1.05, L = w - 2.1;
    tx(u, u + L * 0.37, y0 + 0.2, y1 - 0.18, -0.18, 'Sopas', BL, 0xf0cf4a);
    tx(u + L * 0.4, u + L * 0.49, y0 + 0.2, y1 - 0.25, -0.18, 'y', BL, 0xf0cf4a);
    tx(u + L * 0.51, u + L, y0 + 0.2, y1 - 0.18, -0.18, 'Postres', BL, 0xf0cf4a);
    for (const c of [a + 0.6, b - 0.55]) {
      pl(c - 0.27, c + 0.27, y0 + 0.2, y0 + h * 0.6, -0.19, 'liso', 0xf0ede6);
      pl(c - 0.12, c + 0.12, y0 + h * 0.58, y0 + h * 0.74, -0.195, 'liso', 0xd99b78);
      pl(c - 0.17, c + 0.17, y0 + h * 0.73, y0 + h * 0.9, -0.2, 'liso', 0xffffff);
      pl(c - 0.25, c + 0.2, y0 + 0.12, y0 + h * 0.36, -0.205, 'liso', 0xe2b030);
    }
  };
  sopas(0.55, 6.75, 6.6, 7.75);
  sopas(0.35, 6.4, 2.55, 3.65);
  ob(6.5, 6.85, 1.0, 1.75, -0.04, 0.02, 'liso', 0xc9c3dc);

  // ---------- bay 2: Da Quei Matti ----------
  ob(7, 7.35, 0, 6.45, 0, 0.55, 'ladrillo', BRI);
  ob(13.1, 13.8, 0, 6.45, 0, 0.55, 'ladrillo', BRI);
  ob(7.35, 13.1, 5.6, 6.45, 0, 0.55, 'ladrillo', BRI);
  ob(7.35, 13.1, 5.6, 5.8, -0.05, 0.1, 'ladrillo', 0xa0583f);
  ob(7.35, 11.6, 0, 0.3, 0.05, 0.55, 'ladrillo', BRI);
  glass(7.35, 13.1, 0.3, 5.6, 5, 3, 0x2a2523);
  // brick entrance with arched pediment
  ob(11.5, 11.95, 0, 2.9, -0.35, 0.5, 'ladrillo', 0x9a5a43);
  ob(13.2, 13.65, 0, 2.9, -0.35, 0.5, 'ladrillo', 0x9a5a43);
  ob(11.4, 13.75, 2.45, 2.95, -0.4, 0.5, 'ladrillo', 0x9a5a43);
  for (let i = 0; i < 5; i++) {
    const w = 1.0 * Math.sqrt(1 - i * i / 27);
    ob(12.58 - w, 12.58 + w, 2.95 + i * 0.1, 3.05 + i * 0.1, -0.35, 0.4, 'ladrillo', 0x6d3b2d);
  }
  tx(11.95, 13.2, 2.55, 2.85, -0.42, 'Da Quei Matti', 0x3a2218, 0xe6c988);
  ob(11.95, 13.2, 0, 2.45, 0.1, 0.4, 'liso', 0x2d1d16);
  ventana('frente', 12.05, 13.1, 0.1, 2.3, Z(12.05, 0.0), { vidrio: 0x26302f, marco: 0x3b2419, nx: 2, ny: 3 });
  const YS = 0xd9cf62;
  ob(7.25, 13.6, 6.3, 7.8, -0.18, 0.02, 'liso', 0x3a3528);
  pl(7.33, 13.52, 6.38, 7.72, -0.195, 'liso', YS);
  ring(7.95, 7.05, 0.48, 0.55, 0.1, -0.205, 0x5d6a22);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 4;
    st(7.95 - 0.43 * Math.cos(a), 7.05 - 0.5 * Math.sin(a), 7.95 + 0.43 * Math.cos(a), 7.05 + 0.5 * Math.sin(a), 0.05, -0.21, 0x5d6a22);
  }
  tx(8.7, 11.2, 7.08, 7.62, -0.2, 'Da Quei Matti', YS, 0x5a3f20);
  tx(9.0, 11.0, 6.82, 7.06, -0.2, 'FORNO A LEGNA', YS, 0x2a2a20);
  tx(8.7, 11.2, 6.44, 6.76, -0.2, 'PIZZERIA - RESTAURANTE', YS, 0x2a2a20);
  pl(11.45, 11.85, 6.65, 7.15, -0.21, 'liso', 0x3c78b8);
  pl(11.45, 11.85, 7.15, 7.27, -0.21, 'liso', 0xf4f2e2);
  tx(12.05, 13.4, 6.75, 7.08, -0.2, '6002277', YS, 0x2a2a20);
  ring(12.5, 7.24, 0.1, 0.1, 0.05, -0.21, 0x6b6a28);
  ring(13.0, 7.24, 0.1, 0.1, 0.05, -0.21, 0x6b6a28);
  st(12.45, 7.32, 13.0, 7.35, 0.12, -0.215, 0x6b6a28);
  st(12.95, 7.3, 12.85, 7.6, 0.06, -0.215, 0x6b6a28);

  // ---------- bay 3: Dr. Tobias Gutierrez ----------
  ob(13.8, 14.4, 0, 6.45, 0, 0.55, 'liso', WHI);
  ob(20.05, 20.6, 0, 6.45, 0, 0.55, 'liso', WHI);
  ob(14.4, 20.05, 5.75, 6.45, 0, 0.55, 'liso', WHI);
  louver(14.4, 20.05, 5.0, 5.75);
  ob(14.4, 18.1, 0, 0.4, 0.05, 0.55, 'liso', WHI);
  glass(14.4, 20.05, 0.4, 5.0, 4, 2, 0x6d7070);
  const SG = 0xc9c9c8;
  ob(13.95, 20.2, 6.4, 8.12, -0.2, 0.02, 'liso', 0x77787a);
  pl(14.02, 20.13, 6.47, 8.05, -0.215, 'liso', SG);
  // TG logo
  st(14.3, 7.8, 15.0, 7.8, 0.18, -0.225, 0x33363a);
  st(14.68, 7.85, 14.68, 7.1, 0.2, -0.228, 0x33363a);
  st(15.45, 7.8, 15.0, 7.8, 0.17, -0.23, 0x33363a);
  st(15.02, 7.88, 15.02, 7.1, 0.17, -0.232, 0x33363a);
  st(14.95, 7.17, 15.47, 7.17, 0.16, -0.234, 0x33363a);
  st(15.4, 7.1, 15.4, 7.5, 0.15, -0.236, 0x33363a);
  st(15.2, 7.47, 15.47, 7.47, 0.12, -0.238, 0x33363a);
  tx(15.6, 16.1, 7.68, 7.95, -0.22, 'Dr.', SG, 0x33363a);
  tx(15.6, 17.0, 7.35, 7.65, -0.22, 'Tobias', SG, 0x33363a);
  tx(17.05, 18.65, 7.35, 7.65, -0.22, 'Gutierrez', SG, 0x33363a);
  tx(16.9, 18.6, 7.17, 7.32, -0.22, 'Medicina Estetica & Laser', SG, 0x44474a);
  tx(14.2, 16.4, 6.9, 7.06, -0.22, 'Lipolisis laser - Camaras de bronceo', SG, 0x33363a);
  tx(16.45, 18.6, 6.9, 7.06, -0.22, 'Masajes - Rejuvenecimiento facial', SG, 0x33363a);
  tx(14.7, 16.4, 6.73, 6.87, -0.22, '695 9807 - 300 843 3140', SG, 0x55585a);
  tx(16.7, 17.9, 6.73, 6.87, -0.22, '314 851 3553', SG, 0x55585a);
  pl(15.1, 15.28, 6.52, 6.7, -0.225, 'liso', 0x2b56a5);
  pl(15.38, 15.56, 6.52, 6.7, -0.225, 'liso', 0xc23d86);
  pl(15.66, 15.84, 6.52, 6.7, -0.225, 'liso', 0xd02c2c);
  tx(15.95, 17.6, 6.51, 6.7, -0.22, 'DrTobiasGutierrez', SG, 0x26282a);
  // torso illustration
  const q = (a, b, c, d, y0, y1, k, col) =>
    cuad([a, y0, Z(a, k)], [b, y0, Z(b, k)], [d, y1, Z(d, k)], [c, y1, Z(c, k)], 'liso', col);
  q(18.95, 19.85, 18.95, 19.75, 7.65, 8.04, -0.225, 0xc99a86);
  q(18.72, 20.05, 18.95, 19.85, 7.2, 7.65, -0.225, 0xc99a86);
  q(18.8, 19.36, 18.72, 19.38, 6.48, 7.2, -0.225, 0xbd8b77);
  q(19.42, 20.0, 19.4, 20.05, 6.48, 7.2, -0.225, 0xbd8b77);
  q(19.25, 19.53, 18.75, 20.03, 7.08, 7.36, -0.235, 0xf4f4f4);

  // portals of bays 3 and 4
  const portal = (a, b, col, t1, t2) => {
    ob(a, a + 0.42, 0, 3.4, -0.4, 0.5, 'liso', col);
    ob(b - 0.2, b, 0, 3.4, -0.4, 0.5, 'liso', col);
    ob(a, b, 2.75, 3.42, -0.42, 0.5, 'liso', col);
    ob(a + 0.42, b - 0.2, 2.3, 2.75, -0.15, 0.5, 'liso', col);
    ob(a + 0.4, b - 0.08, 2.38, 2.72, -0.58, -0.1, 'liso', col);
    ob(a + 0.42, b - 0.2, 0, 2.3, 0.2, 0.45, 'liso', DARK);
    ventana('frente', a + 0.45, b - 0.23, 0.04, 2.26, Z(a + 0.45, 0.02), { vidrio: 0x3b4545, marco: 0x9a9c9c, nx: 2 });
    tx(a + 0.6, b - 0.4, 2.98, 3.2, -0.42, t1, col, 0x1c1c1c);
    tx(a + 0.85, b - 0.6, 2.44, 2.66, -0.58, t2, col, 0x1c1c1c);
  };
  portal(18.15, 20.15, 0xdedddb, '124-93', 'L 3');

  // ---------- bay 4: OXXO ----------
  const OY = 0xf2a81e;
  ob(20.6, 21.1, 0, 6.45, 0, 0.55, 'liso', OY);
  ob(27.2, 27.8, 0, 6.45, 0, 0.55, 'liso', OY);
  ob(21.1, 27.2, 5.8, 6.45, 0, 0.55, 'liso', OY);
  louver(21.1, 27.2, 5.0, 5.8);
  ob(21.1, 25.6, 0, 0.5, 0.05, 0.55, 'liso', 0xa89c90);
  glass(21.1, 27.2, 0.5, 5.0, 4, 2, 0x4a4f50);
  portal(25.45, 27.45, 0xb5a79b, '124-93', 'L 4');
  pl(20.62, 27.78, 6.5, 7.5, -0.02, 'liso', 0xb83a3c);
  ob(20.98, 24.05, 6.5, 7.58, -0.2, 0.02, 'liso', RED);
  tx(21.2, 22.4, 6.95, 7.5, -0.21, '24', RED, 0xffffff);
  tx(21.2, 22.4, 6.6, 6.9, -0.21, 'HORAS', RED, 0xffffff);
  ob(24.15, 27.0, 6.52, 7.72, -0.32, 0.02, 'liso', 0xf3a71c);
  pl(24.17, 26.98, 6.69, 7.55, -0.33, 'liso', 0xffffff);
  pl(24.17, 26.98, 6.74, 7.5, -0.34, 'liso', 0xd8292f);
  ring(24.62, 7.12, 0.27, 0.24, 0.11, -0.352, 0xffffff);
  ring(26.53, 7.12, 0.27, 0.24, 0.11, -0.352, 0xffffff);
  st(24.97, 6.86, 25.52, 7.38, 0.11, -0.354, 0xffffff);
  st(24.97, 7.38, 25.52, 6.86, 0.11, -0.358, 0xffffff);
  st(25.6, 6.86, 26.17, 7.38, 0.11, -0.354, 0xffffff);
  st(25.6, 7.38, 26.17, 6.86, 0.11, -0.358, 0xffffff);
  ob(27.08, 27.42, 6.5, 7.68, -0.2, 0.02, 'liso', RED);

  // ---------- bay 5: LAIKA ----------
  ob(27.8, 28.4, 0, 6.45, 0, 0.55, 'ladrillo', BRI);
  ob(41.8, 42.5, 0, 6.45, 0, 0.55, 'ladrillo', BRI);
  ob(28.4, 41.8, 5.9, 6.45, 0, 0.55, 'ladrillo', BRI);
  ob(28.4, 41.8, 5.9, 6.1, -0.05, 0.1, 'ladrillo', 0xa35c42);
  louver(28.4, 41.8, 5.0, 5.9);
  ob(28.4, 41.8, 2.5, 5.0, 0.1, 0.5, 'liso', PUR);
  ob(32.7, 33.3, 0, 2.6, 0, 0.5, 'ladrillo', BRI);
  ob(36.4, 37.0, 0, 2.5, 0.05, 0.5, 'ladrillo', BRI);
  ob(28.4, 32.7, 0, 0.4, 0.05, 0.5, 'concreto', 0xa89a86);
  ob(37.0, 41.8, 0, 0.5, 0.05, 0.5, 'concreto', 0xa89a86);
  glass(28.4, 32.7, 0.4, 2.5, 3, 1, 0x55595a);
  glass(33.3, 36.4, 0, 2.5, 3, 1, 0x2b2d2f);
  glass(37.0, 41.8, 0.5, 2.5, 4, 1, 0xa9acad);
  ventana('frente', 34.3, 35.7, 0.05, 2.2, Z(34.3, 0.25), { vidrio: 0x2a3234, marco: 0x2b2d2f, nx: 2 });
  pl(30.6, 31.5, 1.6, 2.3, 0.28, 'liso', 0x3a2a78);
  pl(38.7, 40.8, 1.0, 1.9, 0.28, 'liso', 0xb9c9d3);
  // black shutter rail
  ob(27.9, 33.2, 3.0, 3.14, -0.25, 0.12, 'metal', 0x1f1f22);
  // awning
  const aw = [33.2, 37.6], AC = 0x46309a;
  const A = (x, y, d) => [x, y, Z(x, d)];
  cuad(A(aw[0], 2.95, 0.1), A(aw[1], 2.95, 0.1), A(aw[1], 2.5, -1.2), A(aw[0], 2.5, -1.2), 'liso', AC);
  cuad(A(aw[0], 2.3, -1.2), A(aw[1], 2.3, -1.2), A(aw[1], 2.5, -1.2), A(aw[0], 2.5, -1.2), 'liso', 0x372580);
  for (const x of aw) cuad(A(x, 2.3, 0.1), A(x, 2.3, -1.2), A(x, 2.5, -1.2), A(x, 2.95, 0.1), 'liso', 0x372580);
  // members sign
  ob(37.8, 41.5, 2.55, 3.1, 0.02, 0.12, 'liso', 0xd9cdea);
  pl(37.85, 41.45, 2.6, 3.05, 0.01, 'liso', 0x5a3aa8);
  tx(39.3, 41.2, 2.65, 3.0, 0.005, 'Member.', 0x5a3aa8, 0xffffff);
  // banner lettering
  tx(33.0, 35.3, 4.0, 4.45, 0.09, 'LA COMUNIDAD', PUR, 0xffffff);
  tx(35.4, 36.6, 4.0, 4.45, 0.09, 'MAS', PUR, 0xffffff);
  tx(36.8, 39.4, 4.0, 4.6, 0.09, 'grande', PUR, 0xffffff);
  tx(34.6, 35.4, 3.42, 3.9, 0.09, 'DE', PUR, 0xffffff);
  tx(35.5, 38.2, 3.42, 3.9, 0.09, 'PETLOVERS', PUR, 0xf0c04a);
  // dog and cat with crowns
  const pet = (c, y, r, face, ear, crown) => {
    q(c - r * 1.0, c + r * 1.0, c - r * 0.6, c + r * 0.6, 2.52, y, 0.085, face);
    q(c - r * 0.45, c + r * 0.45, c - r * 0.7, c + r * 0.7, y - r * 0.4, y + r * 0.4, 0.075, face);
    q(c - r * 0.7, c + r * 0.7, c - r * 0.45, c + r * 0.45, y + r * 0.4, y + r * 0.95, 0.075, face);
    if (ear) {
      q(c - r * 1.25, c - r * 0.65, c - r * 0.8, c - r * 0.45, y - r * 0.9, y + r * 0.75, 0.065, ear);
      q(c + r * 0.65, c + r * 1.25, c + r * 0.45, c + r * 0.8, y - r * 0.9, y + r * 0.75, 0.065, ear);
      q(c - r * 0.28, c + r * 0.28, c - r * 0.2, c + r * 0.2, y - r * 0.55, y + r * 0.15, 0.06, 0xa8622f);
    }
    pl(c - r * 0.12, c + r * 0.12, y - r * 0.3, y - r * 0.12, 0.055, 'liso', 0x181414);
    for (const s of [-1, 1]) pl(c + s * r * 0.33 - 0.045, c + s * r * 0.33 + 0.045, y + r * 0.2, y + r * 0.2 + 0.09, 0.055, 'liso', ear ? 0x120d0b : 0xe0a030);
    const cy = y + r * 0.85;
    pl(c - r * 0.6, c + r * 0.6, cy, cy + r * 0.2, 0.055, 'liso', crown);
    for (let i = -2; i <= 2; i++) st(c + i * r * 0.28, cy + r * 0.15, c + i * r * 0.36, cy + r * 0.65, r * 0.12, 0.05, crown);
  };
  pet(29.85, 3.85, 0.68, 0x3a251d, 0x211512, 0xe0b040);
  pet(31.5, 3.15, 0.46, 0x9a7d68, 0, 0xe0b040);

  // upper signs
  ob(28.05, 31.8, 6.52, 7.85, -0.06, 0.02, 'liso', 0x4b2c94);
  ob(31.85, 38.5, 6.5, 7.9, -0.25, 0.02, 'liso', 0x2a2a2e);
  pl(31.92, 38.43, 6.56, 7.84, -0.265, 'liso', 0xf1f1f3);
  const K = 0x17171a, kd = -0.29;
  const LA = (x) => {
    st(x, 6.82, x + 0.38, 7.5, 0.17, kd, K);
    st(x + 0.76, 6.82, x + 0.38, 7.5, 0.17, kd - 0.004, K);
    st(x + 0.18, 7.0, x + 0.58, 7.0, 0.12, kd - 0.008, K);
  };
  st(34.45, 6.76, 34.45, 7.55, 0.18, kd, K);
  st(34.37, 6.84, 34.95, 6.84, 0.16, kd - 0.004, K);
  LA(35.1);
  st(36.12, 6.76, 36.12, 7.55, 0.18, kd, K);
  st(36.45, 6.76, 36.45, 7.55, 0.18, kd, K);
  st(36.48, 7.1, 36.98, 7.52, 0.17, kd - 0.004, K);
  st(36.58, 7.18, 37.02, 6.79, 0.17, kd - 0.008, K);
  LA(37.2);
  // balloon-dog logo
  const V = 0x4a2fa8;
  st(32.85, 7.15, 33.6, 7.25, 0.24, kd, V);
  st(32.9, 7.15, 32.75, 6.75, 0.18, kd - 0.004, V);
  st(33.05, 7.15, 33.15, 6.75, 0.18, kd - 0.006, V);
  st(33.45, 7.2, 33.4, 6.75, 0.18, kd - 0.004, V);
  st(33.6, 7.2, 33.78, 6.78, 0.18, kd - 0.006, V);
  st(33.55, 7.2, 33.45, 7.6, 0.18, kd - 0.008, V);
  st(33.4, 7.55, 33.85, 7.5, 0.18, kd - 0.01, V);
  st(33.45, 7.55, 33.3, 7.75, 0.13, kd - 0.012, V);
  st(32.85, 7.2, 32.65, 7.55, 0.13, kd - 0.008, V);
  // vet sign
  const VS = 0xe6e4ee;
  ob(38.6, 42.2, 6.5, 7.85, -0.12, 0.02, 'liso', VS);
  tx(38.75, 40.4, 7.25, 7.6, -0.125, 'Clinica Veterinaria', VS, 0x5a4a9a);
  tx(38.75, 40.4, 6.75, 7.2, -0.125, 'VETAS', VS, 0x2f6fc0);
  tx(40.7, 42.0, 7.5, 7.72, -0.125, 'URGENCIAS', VS, PUR);
  tx(40.8, 41.9, 6.95, 7.47, -0.125, '24', VS, PUR);
  tx(40.7, 42.0, 6.65, 6.9, -0.125, 'HORAS', VS, PUR);

  // ---------- roof ----------
  // floodlights on the parapet
  for (const x of [0.4, 9.3, 20.9, 27.3, 29.4, 38.6]) {
    ob(x - 0.03, x + 0.03, 8.55, 9.1, -0.02, 0.05, 'metal', 0x4a4c4e);
    ob(x - 0.03, x + 0.03, 9.04, 9.1, -0.5, 0.05, 'metal', 0x4a4c4e);
    ob(x - 0.17, x + 0.17, 9.0, 9.16, -0.7, -0.45, 'metal', 0x5b5d5f);
  }
  // skylights, equipment and water tanks
  for (let i = 0; i < 5; i++) {
    const c = (B[i] + B[i + 1]) / 2;
    caja(c - 1.4, c + 1.4, 8, 8.35, 11, 14, 'concreto', 0x8f8a80);
    techo(c - 1.25, c + 1.25, 11.15, 13.85, 8.37, 'vidrio', 0x7f9498);
    caja(c - 1.9, c - 0.7, 8, 8.85, 19, 20, 'metal', 0xb4b6b5);
    caja(c + 0.7, c + 1.9, 8, 9.1, 22, 23.2, 'liso', i % 2 ? 0x34373a : 0x8a8d8e);
  }
}
