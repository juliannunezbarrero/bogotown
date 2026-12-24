export const medidas = { ancho: 17.7, fondo: 29.6, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x35383c, MORADO = 0x43358a, LILA = 0x6a5bb0, AZUL = 0x27345f;
  const ROJO = 0xa82f2c, ROSA = 0xd8428f, MAGENTA = 0xa52560, BLANCO = 0xf0f0ec;
  const NEGRO = 0x1b1c20, METAL = 0xb4b8bb, AMARILLO = 0xf2b51d;

  // extruded stroke lying on a facade (for 3D letters)
  const trazo = (xa, ya, xb, yb, w, z0, z1, col) => {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * w / 2, ny = dx / L * w / 2;
    const q = [[xa + nx, ya + ny], [xb + nx, yb + ny], [xb - nx, yb - ny], [xa - nx, ya - ny]];
    cuad([q[0][0], q[0][1], z0], [q[1][0], q[1][1], z0], [q[2][0], q[2][1], z0], [q[3][0], q[3][1], z0], 'liso', col);
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], 'liso', col);
    }
  };
  // round frustum
  const tronco = (cx, cz, r0, y0, r1, y1, col) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'metal', col);
    }
  };

  // ---------- MASSING ----------
  const X1 = 17.62, ZB = 29.5;
  caja(0, 4.0, 0, 5.5, 0.5, ZB, 'concreto', 0x8f8c86);
  caja(4.0, 8.3, 0, 5.8, 0.5, ZB, 'concreto', 0x96928c);
  caja(8.3, X1, 0, 6.1, 0.5, ZB, 'concreto', 0x9c9891);
  // parapets
  const parapeto = (x0, x1, y0, y1) => {
    caja(x0, x0 + 0.15, y0, y1, 0.5, ZB, 'concreto', 0x85827c);
    caja(x1 - 0.15, x1, y0, y1, 0.5, ZB, 'concreto', 0x85827c);
    caja(x0 + 0.15, x1 - 0.15, y0, y1, ZB - 0.15, ZB, 'concreto', 0x85827c);
  };
  parapeto(0, 4.0, 5.5, 5.9);
  parapeto(4.0, 8.3, 5.8, 6.2);
  parapeto(8.3, X1, 6.1, 6.55);
  // roof finishes, seams and skylights
  techo(0.15, 3.85, 0.5, ZB - 0.15, 5.52, 'metal', 0x7d8083);
  techo(4.15, 8.15, 0.5, ZB - 0.15, 5.82, 'metal', 0x85888a);
  techo(8.45, X1 - 0.15, 0.5, ZB - 0.15, 6.12, 'metal', 0x8b8e90);
  for (let z = 2.5; z < 29; z += 2.4) {
    caja(0.15, 3.85, 5.5, 5.57, z, z + 0.07, 'metal', 0x696c6f);
    caja(4.15, 8.15, 5.8, 5.87, z, z + 0.07, 'metal', 0x696c6f);
    caja(8.45, X1 - 0.15, 6.1, 6.17, z, z + 0.07, 'metal', 0x696c6f);
  }
  for (let i = 0; i < 4; i++) {
    const z = 5.2 + i * 6;
    caja(10, 11.6, 6.1, 6.32, z, z + 1.8, 'vidrio', 0x9fb4bd);
    caja(14, 15.6, 6.1, 6.32, z, z + 1.8, 'vidrio', 0x9fb4bd);
  }
  caja(5.2, 6.5, 5.8, 6.6, 9, 10.2, 'metal', 0xa9acad);
  caja(1.0, 2.2, 5.5, 6.3, 14, 15.2, 'metal', 0xa9acad);

  // ---------- EMPANADITAS DE PIPIAN (0 - 4.0) ----------
  caja(0, 4.0, 2.85, 5.9, 0, 0.5, 'liso', GRIS);
  caja(0, 4.0, 5.84, 5.94, -0.05, 0.5, 'metal', 0x232529);
  for (let k = 0; k < 6; k++) caja(0, 0.24, 3.0 + k * 0.48, 3.44 + k * 0.48, -0.04, 0, 'liso', 0x5a4b47);
  for (const x of [1.3, 2.35]) pano('frente', x, x + 0.025, 4.65, 5.84, -0.01, 'liso', 0x24262a);
  // yellow sign
  caja(0.28, 3.95, 3.5, 4.62, -0.16, 0, 'liso', 0x4a3a1c);
  pano('frente', 0.31, 3.92, 3.53, 4.59, -0.17, 'liso', AMARILLO);
  aviso('frente', 1.75, 3.88, 4.21, 4.54, -0.185, 'empanaditas', {fondo: AMARILLO, tinta: 0x7a1f16});
  aviso('frente', 1.75, 3.88, 3.89, 4.21, -0.185, 'de', {fondo: AMARILLO, tinta: 0x7a1f16});
  aviso('frente', 1.75, 3.88, 3.57, 3.89, -0.185, 'pipian', {fondo: AMARILLO, tinta: 0x7a1f16});
  pano('frente', 0.38, 1.7, 3.58, 4.54, -0.18, 'liso', BLANCO);
  aviso('frente', 0.42, 1.66, 4.28, 4.5, -0.19, 'empanaditas', {fondo: BLANCO, tinta: 0xb3261e});
  aviso('frente', 0.42, 1.2, 4.06, 4.28, -0.19, 'de pipian', {fondo: BLANCO, tinta: 0xb3261e});
  aviso('frente', 0.5, 1.62, 3.74, 4.0, -0.19, 'las Troncos', {fondo: BLANCO, tinta: 0xc9201c});
  aviso('frente', 0.95, 1.62, 3.61, 3.73, -0.19, 'desde 1960', {fondo: BLANCO, tinta: 0x222222});
  cuad([0.7, 4.0, -0.2], [1.55, 4.2, -0.2], [1.5, 4.25, -0.2], [0.72, 4.05, -0.2], 'liso', 0x222222);

  // kitchen exhaust duct and round cowl
  caja(3.42, 3.92, 4.62, 6.2, -0.14, 0.4, 'metal', 0x4a4e52);
  caja(3.3, 4.0, 6.2, 6.5, -0.2, 0.5, 'metal', 0x8b9092);
  tronco(3.65, 0.15, 0.32, 6.5, 0.32, 6.75, METAL);
  tronco(3.65, 0.15, 0.32, 6.75, 0.56, 6.9, 0xc4c8ca);
  tronco(3.65, 0.15, 0.56, 6.9, 0.56, 7.2, 0xa7acaf);
  tronco(3.65, 0.15, 0.6, 7.2, 0.6, 7.3, 0xd3d6d7);
  tronco(3.65, 0.15, 0.56, 7.3, 0.52, 7.55, 0xb4b8bb);
  tronco(3.65, 0.15, 0.52, 7.55, 0.12, 7.75, 0xd3d6d7);
  caja(3.53, 3.77, 7.7, 7.8, 0.03, 0.27, 'metal', 0xc4c8ca);

  // black awning
  const T0 = 0.1, T1 = 4.7;
  cuad([T0, 2.62, -1.4], [T1, 2.62, -1.4], [T1, 3.35, 0], [T0, 3.35, 0], 'liso', 0x202226);
  for (const x of [T0, T1]) cuad([x, 2.62, -1.4], [x, 3.35, 0], [x, 2.62, 0], [x, 2.61, -0.7], 'liso', 0x1a1b1f);
  caja(T0, T1, 2.55, 2.65, -1.45, -1.38, 'metal', BLANCO);
  cuad([T0, 2.32, -1.42], [T1, 2.32, -1.42], [T1, 2.55, -1.42], [T0, 2.55, -1.42], 'liso', 0x202226);
  for (const x of [T0 + 0.03, 2.4, T1 - 0.07]) caja(x, x + 0.04, 2.58, 2.62, -1.4, 0.02, 'metal', 0x77797b);
  // ground floor
  caja(0, 0.45, 0, 2.85, 0, 0.5, 'concreto', 0xd4d0c6);
  caja(3.85, 4.15, 0, 2.85, 0, 0.5, 'liso', 0x4a3b98);
  caja(0.45, 3.85, 0, 0.14, 0.05, 0.5, 'concreto', 0x7c7872);
  ventana('frente', 0.45, 1.35, 0.14, 2.8, 0.45, {vidrio: 0x3b4243, marco: 0xd8d8d4, ny: 2});
  caja(1.35, 2.5, 0.14, 2.8, 0.42, 0.5, 'liso', 0x15110f);
  caja(1.35, 1.43, 0.14, 2.8, 0.34, 0.5, 'metal', 0xe0e0dc);
  caja(2.42, 2.5, 0.14, 2.8, 0.34, 0.5, 'metal', 0xe0e0dc);
  ventana('frente', 1.45, 1.95, 0.16, 2.7, 0.42, {vidrio: 0x2c2523, marco: 0x55504a});
  caja(2.5, 3.85, 0.14, 0.75, 0.3, 0.5, 'liso', 0x3b332d);
  ventana('frente', 2.5, 3.85, 0.75, 2.8, 0.45, {vidrio: 0x4a4d45, marco: 0x2b2b2b, nx: 2});
  aviso('frente', 2.75, 3.65, 2.1, 2.42, 0.37, 'Las Troncos', {fondo: BLANCO, tinta: 0xb3261e});

  // ---------- TA-DA STORE (4.0 - 8.3) ----------
  const bx0 = 4.0, bx1 = 8.3, by0 = 3.3, by1 = 6.1;
  caja(bx0, bx1, 2.75, 6.2, 0, 0.5, 'liso', MORADO);
  caja(bx0, bx1, 6.1, 6.24, -0.06, 0.5, 'metal', 0x25284a);
  // nested chevrons, clipped to the panel
  const xm = (bx0 + bx1) / 2, W = (bx1 - bx0) / 2, s = 0.85, t = 0.24;
  const lim = v => Math.max(by0, Math.min(by1, v));
  for (let c = by0 + 0.35; c < by1 + s * W + t; c += 0.5) {
    const us = [0, W];
    for (const v of [c - by1, c - t - by1, c - by0, c - t - by0]) {
      const u = v / s;
      if (u > 0.01 && u < W - 0.01) us.push(u);
    }
    us.sort((a, b) => a - b);
    for (let i = 0; i < us.length - 1; i++) {
      const u0 = us[i], u1 = us[i + 1];
      if (u1 - u0 < 0.01) continue;
      const m = (u0 + u1) / 2;
      if (lim(c - s * m) - lim(c - t - s * m) < 0.01) continue;
      const h0 = lim(c - s * u0), h1 = lim(c - s * u1);
      const l0 = Math.min(lim(c - t - s * u0), h0 - 0.005), l1 = Math.min(lim(c - t - s * u1), h1 - 0.005);
      for (const d of [-1, 1])
        cuad([xm + d * u0, l0, -0.015], [xm + d * u1, l1, -0.015], [xm + d * u1, h1, -0.015], [xm + d * u0, h0, -0.015], 'liso', LILA);
    }
  }
  // sign box
  caja(4.25, 7.15, 4.35, 5.2, -0.16, 0, 'liso', 0x2b2160);
  aviso('frente', 4.35, 7.0, 4.56, 5.15, -0.175, 'Ta·Da', {fondo: 0x2b2160, tinta: 0xffffff});
  aviso('frente', 4.9, 6.45, 4.39, 4.55, -0.175, 'S T O R E', {fondo: 0x2b2160, tinta: 0xd9d4f0});
  // hat with golden bottles
  cuad([7.2, 4.35, -0.2], [7.85, 4.35, -0.2], [7.96, 5.0, -0.2], [7.09, 5.0, -0.2], 'liso', 0x8c4fb8);
  caja(7.2, 7.85, 4.35, 5.0, -0.19, 0, 'liso', 0x7a3fa8);
  caja(6.98, 8.07, 4.95, 5.07, -0.24, 0, 'liso', 0xa066cc);
  trazo(7.27, 5.05, 7.2, 5.45, 0.13, -0.16, 0, 0xf0b63a);
  trazo(7.45, 5.05, 7.43, 5.62, 0.13, -0.16, 0, 0xf7c95a);
  trazo(7.63, 5.05, 7.65, 5.58, 0.13, -0.16, 0, 0xf0b63a);
  trazo(7.8, 5.05, 7.87, 5.42, 0.13, -0.16, 0, 0xf7c95a);
  // thin canopy and product strip
  cuad([4.15, 3.16, -0.95], [8.75, 3.16, -0.95], [8.75, 3.34, 0], [4.15, 3.34, 0], 'metal', 0xa3a7a6);
  caja(4.15, 8.75, 3.1, 3.17, -0.98, -0.92, 'metal', 0xc2c5c4);
  for (const x of [4.2, 6.3, 8.65]) caja(x, x + 0.05, 3.1, 3.16, -0.95, 0.01, 'metal', 0x808484);
  caja(4.15, 8.3, 2.6, 3.1, -0.06, 0.5, 'liso', NEGRO);
  aviso('frente', 4.3, 5.75, 2.65, 3.05, -0.075, 'HELADAS', {fondo: 0x241a22, tinta: 0xf28a2e});
  pano('frente', 5.85, 6.55, 2.66, 3.04, -0.075, 'liso', 0xc98a35);
  pano('frente', 6.6, 7.25, 2.66, 3.04, -0.075, 'liso', 0xd8bd6a);
  aviso('frente', 7.3, 8.22, 2.66, 3.04, -0.075, 'Ta·Da', {fondo: 0x2b2160, tinta: 0xffffff});
  // roller shutter
  caja(4.15, 8.3, 0, 2.6, 0.2, 0.5, 'metal', 0xa9adb0);
  for (let y = 0.12; y < 2.55; y += 0.125) pano('frente', 4.22, 8.24, y, y + 0.03, 0.19, 'metal', 0x7f8488);
  caja(4.15, 4.23, 0, 2.6, 0.12, 0.5, 'metal', 0x6f7478);
  caja(8.22, 8.3, 0, 2.6, 0.12, 0.5, 'metal', 0x6f7478);
  caja(4.23, 8.22, 0, 0.09, 0.14, 0.5, 'metal', 0x74797c);
  aviso('frente', 6.3, 6.75, 0.14, 0.42, 0.175, 'NO PARQUEAR', {fondo: BLANCO, tinta: 0x333333});

  // ---------- GYM (8.3 - 14.0) ----------
  caja(8.3, X1, 5.45, 6.6, 0, 0.5, 'liso', AZUL);
  caja(8.3, X1, 6.56, 6.66, -0.05, 0.5, 'metal', 0x1c2443);
  caja(8.3, 8.9, 0, 5.75, -0.1, 0.5, 'liso', ROJO);
  pano('frente', 8.56, 8.59, 0, 5.75, -0.11, 'liso', 0x7c2020);
  caja(13.85, 14.0, 0, 5.45, 0, 0.5, 'metal', 0x3a3f46);
  caja(8.9, 13.85, 2.62, 2.86, 0.1, 0.5, 'metal', 0x22252b);
  ventana('frente', 8.9, 13.85, 2.86, 5.45, 0.35, {vidrio: 0x5f7a80, marco: 0x8d9498, nx: 4});
  ventana('frente', 8.9, 10.9, 0.12, 2.62, 0.35, {vidrio: 0x1d2529, marco: 0x15171a, nx: 2});
  ventana('frente', 10.9, 12.1, 0.12, 2.62, 0.35, {vidrio: 0x2a3438, marco: 0x9a9fa2, nx: 2});
  ventana('frente', 12.1, 13.85, 0.12, 2.62, 0.35, {vidrio: 0x1d2529, marco: 0x15171a, nx: 2});
  caja(8.9, 13.85, 0, 0.12, 0.1, 0.5, 'concreto', 0x55565a);
  caja(11.35, 11.39, 0.9, 1.6, 0.22, 0.35, 'metal', 0xd0d3d5);
  caja(11.6, 11.64, 0.9, 1.6, 0.22, 0.35, 'metal', 0xd0d3d5);
  aviso('frente', 9.05, 9.8, 1.5, 2.3, 0.27, 'Entrada', {fondo: 0x20262b, tinta: 0xffffff});
  // posters behind the upper glass
  const cartel = (x, texto, ropa) => {
    caja(x, x + 1.35, 2.98, 4.95, 0.24, 0.35, 'liso', 0x5da9c4);
    aviso('frente', x, x + 1.35, 4.62, 4.95, 0.225, texto, {fondo: 0x2d6f97, tinta: 0xffffff});
    const c = x + 0.72;
    pano('frente', c - 0.12, c + 0.12, 4.13, 4.45, 0.22, 'liso', 0xc98d6c);
    pano('frente', c - 0.15, c + 0.15, 4.36, 4.5, 0.21, 'liso', 0x3a2a22);
    cuad([c - 0.2, 3.35, 0.22], [c + 0.2, 3.35, 0.22], [c + 0.27, 4.08, 0.22], [c - 0.27, 4.08, 0.22], 'liso', ropa);
    cuad([c - 0.27, 4.05, 0.215], [c - 0.5, 3.65, 0.215], [c - 0.4, 3.58, 0.215], [c - 0.18, 3.92, 0.215], 'liso', 0xc98d6c);
    cuad([c + 0.27, 4.05, 0.215], [c + 0.5, 3.65, 0.215], [c + 0.4, 3.58, 0.215], [c + 0.18, 3.92, 0.215], 'liso', 0xc98d6c);
    pano('frente', c - 0.22, c + 0.22, 3.0, 3.35, 0.22, 'liso', 0x23262e);
  };
  cartel(9.1, 'TRAYECTORIA', 0xd8436a);
  cartel(10.72, 'RESULTADOS', 0x2f3b55);
  cartel(12.32, 'BIENESTAR', 0xd9dcdd);
  // big GYM letters
  const L = (a, b, c, d) => trazo(a, b, c, d, 0.24, -0.3, 0.02, 0xf4f4f2);
  L(9.12, 5.34, 9.12, 6.18);
  L(9.0, 6.24, 9.95, 6.24);
  L(9.0, 5.28, 9.95, 5.28);
  L(9.85, 5.28, 9.85, 5.8);
  L(9.5, 5.75, 9.97, 5.75);
  L(10.12, 6.34, 10.55, 5.72);
  L(10.98, 6.34, 10.55, 5.72);
  L(10.55, 5.8, 10.55, 5.17);
  L(11.24, 5.17, 11.24, 6.35);
  L(11.28, 6.28, 11.7, 5.6);
  L(12.12, 6.28, 11.7, 5.6);
  L(12.16, 5.17, 12.16, 6.35);
  // red script
  const R = (a, b, c, d) => trazo(a, b, c, d, 0.09, -0.36, 0.02, 0xd22a2a);
  R(11.75, 5.12, 12.0, 5.55); R(12.0, 5.55, 12.12, 5.12); R(12.2, 5.12, 12.35, 5.5);
  R(12.35, 5.5, 12.5, 5.15); R(12.5, 5.15, 12.75, 5.55); R(11.7, 5.05, 12.9, 5.12);
  aviso('frente', 12.5, 15.9, 5.8, 6.2, -0.02, 'by Training Sabana', {fondo: AZUL, tinta: 0x58b4e8});

  // ---------- IMUBA NAILS (14.0 - 17.62) ----------
  caja(14.0, 14.5, 0, 5.5, -0.15, 0.5, 'liso', ROSA);
  caja(17.12, X1, 0, 5.5, -0.15, 0.5, 'liso', ROSA);
  caja(14.5, 17.12, 5.2, 5.5, -0.15, 0.5, 'liso', ROSA);
  caja(14.5, 17.12, 2.95, 3.98, -0.1, 0.5, 'liso', ROSA);
  caja(14.5, 17.12, 2.9, 2.98, -0.15, 0.5, 'liso', 0xb02d70);
  ventana('frente', 14.5, 17.12, 3.98, 5.2, 0.3, {vidrio: 0xb9a9b0, marco: 0xe07aac, nx: 2});
  aviso('frente', 15.5, 16.95, 3.5, 3.88, -0.12, 'IMUBA', {fondo: ROSA, tinta: 0x1a1216});
  aviso('frente', 15.5, 16.95, 3.08, 3.48, -0.12, 'NAILS', {fondo: ROSA, tinta: 0x1a1216});
  // butterfly logo
  for (const d of [-1, 1]) {
    const c = 15.03, B = (a, b, e, f) => trazo(c + d * a, b, c + d * e, f, 0.045, -0.15, -0.09, 0x4a1530);
    B(0.04, 3.45, 0.32, 3.84); B(0.32, 3.84, 0.4, 3.6); B(0.4, 3.6, 0.04, 3.42);
    B(0.04, 3.42, 0.3, 3.36); B(0.3, 3.36, 0.24, 3.12); B(0.24, 3.12, 0.04, 3.38);
  }
  // glazed entrance with pink grille
  ventana('frente', 14.5, 17.12, 0.2, 2.9, 0.42, {vidrio: 0x6d5661, marco: 0xc23a80, nx: 3});
  caja(14.5, 17.12, 0, 0.2, -0.05, 0.5, 'liso', 0xb8347a);
  for (let i = 0; i <= 16; i++) {
    const x = 14.55 + i * 0.155;
    caja(x, x + 0.03, 0.2, 2.9, 0.08, 0.11, 'metal', 0xc9568f);
  }
  for (const y of [0.3, 1.05, 2.1, 2.8]) caja(14.5, 17.12, y, y + 0.05, 0.07, 0.12, 'metal', ROSA);
  // step and picket fence
  caja(14.0, X1, 0, 0.12, -0.8, 0, 'concreto', 0xc04a86);
  for (let i = 0; i < 7; i++) {
    const x = 14.15 + i * 0.36, h = i % 2 ? 1.12 : 0.95;
    caja(x, x + 0.2, 0.1, h, -0.75, -0.69, 'liso', 0xc93c88);
    caja(x + 0.05, x + 0.15, h, h + 0.09, -0.75, -0.69, 'liso', 0xc93c88);
  }
  caja(14.15, 16.51, 0.5, 0.6, -0.7, -0.65, 'liso', 0xa82f70);

  // ---------- RIGHT SIDE (along the entrance passage) ----------
  pano('der', 0.5, 9, 0, 5.45, X1 + 0.015, 'liso', MAGENTA);
  pano('der', 9, 15, 0, 5.45, X1 + 0.015, 'liso', 0xe3b52c);
  for (let i = 0; i < 4; i++) {
    const z = 16.2 + i * 3.3;
    ventana('der', z, z + 1.7, 3.7, 4.9, X1, {vidrio: 0x4b5a61, marco: 0x5b5e60, nx: 2});
    ventana('der', z, z + 1.7, 1.0, 2.2, X1, {vidrio: 0x4b5a61, marco: 0x5b5e60, nx: 2});
  }

  // ---------- LEFT SIDE: blank party wall ----------
  // (body wall in plain render, shared with the white neighbour)

  // ---------- BACK ----------
  rejilla(0.4, 17.2, 3.4, 5.2, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x4b5a61, marco: 0x5b5e60, nx: 2});
  }, {margenX: 0.5, margenY: 0.2});
  for (const x of [1.4, 5.6, 12.4]) {
    caja(x, x + 1.1, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x5a5f63);
    ventana('fondo', x + 1.6, x + 2.6, 1.0, 2.2, ZB, {vidrio: 0x4b5a61, marco: 0x5b5e60});
  }
}
