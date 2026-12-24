export const medidas = { ancho: 32.7, fondo: 51.7, alto: 13.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d2027, OSC = 0x262a33, NAVY = 0x202b44, GRIS = 0x777d84;
  const X0 = 0.1, X1 = 32.6, R = 0.4, TOP = 10.2;
  const q = (pts, z, col) => cuad(
    [pts[0][0], pts[0][1], z], [pts[1][0], pts[1][1], z],
    [pts[2][0], pts[2][1], z], [pts[3][0], pts[3][1], z], 'liso', col);
  const linea = (xa, ya, xb, yb, w, z, col) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    q([[xa + nx, ya + ny], [xb + nx, yb + ny], [xb - nx, yb - ny], [xa - nx, ya - ny]], z, col);
  };
  const disco = (cx, cy, rx, ry, z, col) => {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + rx * Math.cos(k * 2 * Math.PI / n), cy + ry * Math.sin(k * 2 * Math.PI / n)];
      q([[cx, cy], p(i), p(i + 1), p(i + 2)], z, col);
    }
  };

  // ---------- MASSING ----------
  caja(X0, X1, 0, 9.75, R, 30, 'liso', NEGRO);
  caja(X0, 18, 0, 8.8, 30, 51.6, 'concreto', 0x4a4d53);
  techo(X0 + 0.25, X1 - 0.25, R + 0.2, 29.75, 9.77, 'concreto', 0x6a6b6b);
  techo(X0 + 0.25, 17.75, 30.1, 51.35, 8.82, 'concreto', 0x737371);

  // projecting upper fascia, and flush right-hand block
  caja(X0, 24.1, 7.3, TOP, 0.05, R, 'liso', NAVY);
  caja(24.1, X1, 4.3, TOP, 0.05, R, 'liso', OSC);
  // parapets
  caja(X0, X1, 9.7, TOP, R, R + 0.2, 'liso', NEGRO);
  caja(X0, X0 + 0.25, 9.7, TOP, R, 30, 'liso', NEGRO);
  caja(X1 - 0.25, X1, 9.7, TOP, R, 30, 'liso', NEGRO);
  caja(X0, X1, 9.7, TOP, 29.75, 30, 'liso', NEGRO);
  caja(X0, X0 + 0.25, 8.75, 9.2, 30, 51.6, 'concreto', 0x4a4d53);
  caja(17.75, 18, 8.75, 9.2, 30, 51.6, 'concreto', 0x4a4d53);
  caja(X0, 18, 8.75, 9.2, 51.35, 51.6, 'concreto', 0x4a4d53);

  // rooftop volumes
  caja(24, 27.6, 9.7, 13.3, 5, 10, 'liso', 0x2a2d35);
  caja(23.9, 27.7, 13.2, 13.4, 4.9, 10.1, 'liso', 0x1f2228);
  caja(10.5, 15.5, 9.7, 11.6, 9, 14, 'concreto', 0x85898c);
  rejilla(10.8, 15.2, 10.3, 11.2, 3, 1, (a, b, c, d) =>
    pano('frente', a + 0.1, b - 0.1, c, d, 8.97, 'metal', 0x4c5156));
  caja(14.6, 14.8, 9.7, 12, 3, 3.2, 'metal', 0x71767b);
  for (let i = 0; i < 3; i++) {
    caja(5 + i * 5, 7 + i * 5, 9.7, 10.8, 19, 21, 'metal', 0x9a9d9e);
    caja(4 + i * 4.5, 5.8 + i * 4.5, 8.75, 9.8, 38, 39.8, 'metal', 0x8e9294);
  }

  // ---------- FASCIA MURAL ----------
  let z = 0.03;
  const tonos = [0x20293f, 0x202d48, 0x1d3052, 0x1a3660, 0x153f72, 0x174a80, 0x163f70, 0x15345f, 0x17345c, 0x1b3d69];
  for (let i = 0; i < 10; i++) {
    const a = X0 + i * 2.4;
    pano('frente', a, a + 2.4, 7.3, TOP, z, 'liso', tonos[i]);
    pano('frente', a, a + 2.4, 7.3, 7.75 + 0.1 * (i % 3), z - 0.01, 'liso', i < 4 ? 0x1a2030 : 0x123154);
  }
  // clouds, moon and lightning
  disco(3.2, 9.2, 1.7, 0.3, 0.01, 0x2a3c60);
  disco(6.5, 8.8, 1.9, 0.25, 0.01, 0x263a60);
  disco(13.3, 8.5, 1.8, 0.85, 0.01, 0x1f629b);
  disco(13.3, 8.4, 0.9, 0.5, 0.0, 0x3b8fc4);
  disco(13.3, 8.4, 0.24, 0.24, -0.01, 0xe2f4f8);
  disco(12.3, 7.95, 1.1, 0.13, -0.01, 0x173a63);
  disco(14.6, 7.85, 1.0, 0.12, -0.01, 0x173a63);
  const ray = [[8.2, 8.3], [9.2, 9.0], [9.9, 9.1], [10.6, 9.7], [11.4, 10.0]];
  for (let i = 0; i < 4; i++) linea(ray[i][0], ray[i][1], ray[i + 1][0], ray[i + 1][1], 0.04, 0, 0x6d9fc8);

  // ---------- RECESSED MIDDLE BAND ----------
  z = R - 0.02;
  pano('frente', X0, 7.8, 4.45, 7.3, z, 'liso', 0x272a35);
  pano('frente', 2.2, 5.7, 4.75, 7.0, z - 0.02, 'liso', 0x1b2529);
  for (const x of [2.2, 5.7]) caja(x - 0.03, x + 0.03, 4.75, 7.0, R - 0.08, R, 'liso', 0x11151a);
  caja(2.2, 5.7, 6.97, 7.03, R - 0.08, R, 'liso', 0x11151a);
  for (const x of [1.0, 6.7, 7.8, 11.75, 24.0]) caja(x - 0.05, x + 0.05, 4.4, 7.3, R - 0.13, R, 'liso', 0x14161c);
  // character poster
  pano('frente', 7.85, 11.7, 4.45, 7.3, z, 'liso', 0x24262f);
  disco(9.95, 5.9, 1.35, 1.25, 0.36, 0x1c5fa0);
  disco(9.95, 5.9, 1.15, 1.08, 0.345, 0x6db9dc);
  disco(9.95, 5.9, 0.85, 0.85, 0.33, 0x2b5f8e);
  q([[9.7, 6.45], [10.2, 6.45], [10.15, 5.65], [9.75, 5.65]], 0.315, 0x40242a);
  q([[9.72, 5.7], [9.95, 5.7], [9.8, 4.65], [9.6, 4.65]], 0.315, 0x17151d);
  q([[9.95, 5.7], [10.18, 5.7], [10.35, 4.65], [10.15, 4.65]], 0.315, 0x17151d);
  q([[9.7, 6.4], [9.7, 5.8], [8.75, 5.45], [9.0, 5.95]], 0.315, 0x4a2527);
  q([[10.2, 6.4], [10.45, 5.9], [10.4, 5.3], [10.15, 5.8]], 0.315, 0x7c3f2b);
  disco(9.95, 6.62, 0.16, 0.18, 0.31, 0xb98264);
  q([[9.5, 6.72], [10.4, 6.78], [10.15, 6.98], [9.8, 6.96]], 0.3, 0x6b2f28);

  // seascape
  const mar = [0x103050, 0x12507d, 0x176795, 0x135680, 0x123d66];
  for (let j = 0; j < 5; j++)
    pano('frente', 11.8, 23.95, 4.45 + j * 0.57, 4.45 + (j + 1) * 0.57, z, 'liso', mar[j]);
  disco(13.4, 6.1, 1.4, 0.5, 0.36, 0x248bb2);
  for (let j = 0; j < 6; j++) disco(13.4, 6.5 - j * 0.24, 0.8 - j * 0.09, 0.05, 0.345, 0x74c5d6);
  for (let j = 1; j < 4; j++) pano('frente', 11.8, 23.95, 4.45 + j * 0.72, 4.47 + j * 0.72, 0.335, 'liso', 0x0f2a45);

  // helmet painted across fascia and band
  const casco = [[16.2, 7.35], [16.0, 8.7], [16.7, 9.6], [18.2, 10.05], [20.0, 9.9], [21.1, 9.0], [21.4, 7.35]];
  for (let i = 0; i < 6; i++)
    q([[18.7, 7.35], casco[i], casco[i + 1], [18.7, 7.35]], 0.005, i % 2 ? 0x18283f : 0x1d3452);
  for (let i = 0; i < 6; i++)
    linea(casco[i][0], casco[i][1], casco[i + 1][0], casco[i + 1][1], 0.08, -0.01, 0x3d86bd);
  q([[16.15, 8.25], [18.3, 8.75], [18.6, 8.15], [16.3, 7.7]], -0.01, 0x2c79b0);
  linea(16.3, 8.05, 18.35, 8.5, 0.07, -0.02, 0x8bd5ec);
  linea(16.9, 9.2, 18.6, 9.45, 0.07, -0.02, 0x55a7d4);
  linea(18.6, 9.45, 19.2, 8.3, 0.07, -0.02, 0x55a7d4);
  disco(19.8, 8.4, 0.5, 0.55, -0.01, 0x336b98);
  disco(19.8, 8.4, 0.3, 0.33, -0.02, 0x14243b);
  q([[16.5, 7.3], [21.2, 7.3], [20.3, 6.2], [17.5, 6.2]], 0.34, 0x1b3551);
  linea(16.6, 7.1, 17.6, 6.4, 0.07, 0.325, 0x4b91be);
  linea(17.6, 6.4, 20.3, 6.4, 0.07, 0.325, 0x376f9b);
  // blue flames on the right of the mural
  for (let i = 0; i < 6; i++) {
    const x = 21.6 + i * 0.42, h = 9.0 + 0.35 * (i % 3);
    linea(x, 7.35, x + (i % 2 ? 0.35 : -0.15), h, 0.08, 0, i % 2 ? 0x4d93bd : 0x2b6c9d);
    linea(x, 7.25, x + 0.15, 5.9 + 0.2 * (i % 2), 0.07, 0.33, 0x2b6c9d);
  }
  // red graffiti lettering
  q([[16.6, 4.5], [16.85, 6.35], [22.2, 6.15], [22.35, 4.5]], 0.31, 0xa94743);
  aviso('frente', 16.8, 22.15, 4.55, 6.1, 0.29, 'REVLE', {fondo: 0xc9aaa5, tinta: 0xa62f30});
  aviso('frente', 22.5, 23.75, 5.2, 5.85, 0.31, 'DBH', {fondo: 0x15395f, tinta: 0xd5e0e6});

  // ---------- RIGHT BLOCK ----------
  pano('frente', 24.1, 25.4, 4.45, TOP, 0.03, 'liso', 0x1c355b);
  pano('frente', 25.4, 27, 7.3, TOP, 0.03, 'liso', 0x212e47);
  for (let i = 0; i < 4; i++) linea(24.4 + i * 0.5, 7.2, 24.6 + i * 0.42, 9.7 - i * 0.3, 0.06, 0.01, 0x3d7ba8);
  aviso('frente', 27.0, 31.1, 4.75, 6.8, 0.02, 'DBK', {fondo: 0x292c34, tinta: 0xe9ebe8});
  aviso('frente', 26.4, 27.1, 6.4, 6.8, 0.01, 'JFK', {fondo: 0x292c34, tinta: 0xc9ccce});
  for (let i = 0; i < 3; i++)
    aviso('frente', 31.15, 32.15, 5.4 + i * 0.45, 5.8 + i * 0.45, 0.02, ['SMK', 'STUPO', 'REVLO'][i], {fondo: 0x292c34, tinta: 0xd4d7d8});
  // horizontal panel joints
  pano('frente', X0, X1, 8.72, 8.75, -0.025, 'liso', 0x192335);
  pano('frente', 24.1, X1, 7.28, 7.32, 0.0, 'liso', 0x171a21);
  // coping
  caja(X0, X1, TOP - 0.07, TOP + 0.03, 0, R + 0.22, 'metal', 0x343a45);

  // ---------- CANOPY ----------
  caja(0, 32.7, 4.2, 4.42, -1.45, R, 'metal', GRIS);
  caja(0, 32.7, 4.15, 4.45, -1.5, -1.42, 'metal', 0x929ca5);
  for (let i = 0; i < 9; i++) caja(0.4 + i * 3.95, 0.55 + i * 3.95, 4.0, 4.22, -1.3, R, 'metal', 0x3a3e45);

  // ---------- GROUND FLOOR ----------
  caja(X0, X1, 0, 0.18, 0.1, R, 'concreto', 0x3a3c40);
  caja(X0, 0.75, 0, 4.2, 0.05, R, 'liso', NEGRO);
  caja(7.15, 8.0, 0, 4.2, 0.05, R, 'liso', NEGRO);
  // storefront 1: side panes and automatic doors
  const V = {vidrio: 0x17263a, marco: 0x59616a, grosor: 0.06};
  ventana('frente', 0.75, 3.2, 0.18, 3.85, R, {...V, nx: 2});
  ventana('frente', 3.2, 6.3, 0.18, 3.1, R, {...V, nx: 4});
  ventana('frente', 3.2, 6.3, 3.1, 3.85, R, {...V, nx: 2});
  ventana('frente', 6.3, 7.15, 0.18, 3.85, R, V);
  ventana('frente', 8.0, 11.5, 0.18, 3.85, R, {...V, nx: 4});
  caja(3.2, 6.3, 3.05, 3.2, 0.25, R, 'metal', 0x858d94);
  caja(X0, 11.5, 3.85, 4.2, 0.2, R, 'liso', 0x15171c);
  // illuminated blue chevrons
  const chev = (a, b) => {
    const ys = [0.3, 1.2, 2.1, 3.0, 3.8];
    const n = Math.floor((b - a - 0.55) / 0.33);
    for (let i = 0; i <= n; i++) {
      const x = a + 0.05 + i * 0.33;
      for (let j = 0; j < 4; j++) {
        const d0 = j % 2 ? 0.45 : 0, d1 = j % 2 ? 0 : 0.45;
        linea(x + d0, ys[j], x + d1, ys[j + 1], 0.035, 0.32, i % 3 ? 0x2b75b5 : 0x55a9df);
      }
    }
  };
  chev(0.8, 3.15); chev(3.25, 6.25); chev(6.32, 7.12); chev(8.05, 11.45);
  aviso('frente', 3.4, 4.6, 0.95, 1.15, 0.3, 'PUERTA', {fondo: 0x20252c, tinta: 0xe8e8e8});
  aviso('frente', 4.75, 6.1, 0.95, 1.15, 0.3, 'AUTOMATICA', {fondo: 0x20252c, tinta: 0xe8e8e8});
  for (const x of [1.7, 4.65, 5.95]) {
    pano('frente', x, x + 0.5, 1.45, 2.2, 0.3, 'liso', 0x6fa9d8);
    pano('frente', x + 0.08, x + 0.42, 1.85, 2.1, 0.285, 'liso', 0xd5e6f0);
  }
  pano('frente', 2.8, 3.3, 0.2, 0.95, 0.3, 'liso', 0xb9c4c6);
  aviso('frente', 5.8, 6.75, 0.2, 0.95, 0.29, 'ETB', {fondo: 0x2362a5, tinta: 0xffffff});

  // aurora mural
  caja(11.5, 24.1, 0, 4.2, 0.15, R, 'liso', 0x123049);
  const au = [0x0c1a27, 0x0f2c3d, 0x104257, 0x125064, 0x103e5a, 0x112c48];
  for (let j = 0; j < 6; j++)
    pano('frente', 11.5, 24.1, 0.2 + j * 0.66, 0.2 + (j + 1) * 0.66, 0.13, 'liso', au[j]);
  for (let i = 0; i < 7; i++) {
    const x = 11.7 + i * 0.85;
    q([[x, 2.4], [x + 0.55, 2.3], [x + 0.95, 3.7 - 0.12 * (i % 3)], [x + 0.35, 3.9]], 0.115, i % 2 ? 0x1b7774 : 0x17638a);
  }
  for (let i = 0; i < 8; i++) {
    const x = 11.5 + i * 1.55, h = 1.8 + 0.4 * (i % 3);
    q([[x, 1.1], [x + 1.6, 1.1], [x + 0.95, h], [x + 0.55, h - 0.1]], 0.1, i % 2 ? 0x0d2435 : 0x143a4e);
  }
  for (let i = 0; i < 6; i++) {
    const x = 18.7 + i * 0.85;
    q([[x, 4.1], [x + 0.4, 4.1], [x + 0.2, 2.9 - 0.2 * (i % 2)], [x + 0.15, 2.9]], 0.1, 0x0d2940);
    linea(x + 0.1, 1.2, x + 0.75, 2.4 + 0.3 * (i % 2), 0.05, 0.085, 0x3fa3ae);
  }
  disco(20.3, 1.0, 2.6, 0.22, 0.085, 0x2f99a2);
  disco(20.3, 1.0, 1.6, 0.1, 0.07, 0x7cc9c6);
  disco(14.2, 0.9, 1.8, 0.15, 0.085, 0x1c6076);
  pano('frente', 23.3, 23.8, 3.1, 3.6, 0.08, 'liso', 0x1f7864);

  // right-hand service entrances
  caja(24.1, 25.45, 0, 4.2, 0.05, R, 'liso', NEGRO);
  for (let i = 0; i < 6; i++)
    aviso('frente', 24.3, 24.75, 0.35 + i * 0.4, 0.7 + i * 0.4, 0.03, 'OXVASG'.charAt(i), {fondo: NEGRO, tinta: 0x9fbcd0});
  caja(27.55, 30.2, 0, 3.4, 0.1, R, 'liso', 0x20222a);
  caja(32.0, X1, 0, 4.2, 0.1, R, 'liso', 0x20222a);
  caja(27.55, 32.0, 3.4, 4.2, 0.15, R, 'metal', 0x77705f);
  caja(30.2, 32.0, 2.75, 3.4, 0.1, R, 'liso', 0x20222a);
  for (let i = 0; i < 14; i++) pano('frente', 27.65 + i * 0.31, 27.7 + i * 0.31, 3.45, 4.15, 0.13, 'metal', 0x4d493f);
  const puerta = (a, b, h) => {
    pano('frente', a, b, 0.05, h, R - 0.02, 'metal', 0x9a9c9b);
    const m = (a + b) / 2;
    for (const x of [a + 0.04, m, b - 0.04]) caja(x - 0.04, x + 0.04, 0, h, R - 0.1, R, 'metal', 0x7d8080);
    for (let k = 0; k * 0.14 + 0.25 < h - 0.1; k++) {
      const y = 0.2 + k * 0.14;
      pano('frente', a + 0.12, m - 0.08, y, y + 0.045, R - 0.04, 'metal', 0x676b6c);
      pano('frente', m + 0.08, b - 0.12, y, y + 0.045, R - 0.04, 'metal', 0x676b6c);
    }
  };
  puerta(25.45, 27.55, 2.7);
  puerta(30.2, 32.0, 2.75);
  caja(25.45, 27.55, 2.7, 2.82, 0.2, R, 'metal', 0x55595b);
  pano('frente', 25.45, 27.55, 2.82, 3.7, R - 0.02, 'metal', 0x6e685a);
  for (let i = 0; i < 10; i++) pano('frente', 25.55 + i * 0.2, 25.62 + i * 0.2, 2.85, 3.68, R - 0.04, 'metal', 0x454239);
  caja(25.45, 27.55, 3.7, 4.2, 0.15, R, 'liso', NEGRO);
  caja(25.7, 26.7, 3.6, 3.7, 0.12, R, 'liso', 0xfff4d2);
  aviso('frente', 28.3, 29.9, 2.2, 2.75, 0.08, 'BESK', {fondo: 0x20222a, tinta: 0xd8dadd});
  aviso('frente', 27.75, 29.4, 1.35, 1.95, 0.08, 'SURK', {fondo: 0x20222a, tinta: 0x9a5fa0});
  aviso('frente', 28.1, 29.8, 0.6, 1.15, 0.08, 'UTILY', {fondo: 0x20222a, tinta: 0x4f9a92});
  aviso('frente', 32.05, 32.5, 1.0, 2.6, 0.08, 'K', {fondo: 0x20222a, tinta: 0xd8dadd});
  // white downpipe at the right corner
  caja(32.2, 32.42, 4.4, 9.4, -0.17, 0.06, 'metal', 0xc9c8c1);
  caja(32.3, 32.5, 0, 4.2, -0.08, 0.11, 'metal', 0xb9b5aa);

  // ---------- LEFT SIDE ----------
  pano('izq', 0.1, 30, 7.3, 9.7, X0 - 0.02, 'liso', NAVY);
  caja(0, X0, 4.2, 4.42, R, 30, 'metal', GRIS);
  for (let i = 0; i < 6; i++) {
    const a = 1.2 + i * 4.75;
    if (i < 3) ventana('izq', a, a + 3.8, 0.25, 3.85, X0, {...V, nx: 3});
    else pano('izq', a, a + 3.8, 0.25, 3.85, X0 - 0.02, 'liso', 0x292d36);
    pano('izq', a, a + 3.8, 4.75, 7.0, X0 - 0.02, 'liso', 0x1b2529);
  }
  for (let i = 0; i < 4; i++) {
    const a = 32 + i * 4.8;
    ventana('izq', a, a + 2.6, 5.6, 7.2, X0, {vidrio: 0x2c3a46, marco: 0x62676b, nx: 3});
  }

  // ---------- RIGHT SIDE (party wall) ----------
  for (let i = 1; i < 6; i++) pano('der', i * 5 - 0.03, i * 5 + 0.03, 0, 9.7, X1 + 0.02, 'liso', 0x14161b);
  pano('der', R, 30, 7.28, 7.34, X1 + 0.02, 'liso', 0x14161b);
  for (let i = 0; i < 4; i++) {
    const a = 32 + i * 4.8;
    ventana('der', a, a + 2.6, 5.6, 7.2, 18, {vidrio: 0x2c3a46, marco: 0x62676b, nx: 3});
  }

  // ---------- BACK ----------
  rejilla(1.5, 16.8, 5.3, 7.2, 4, 1, (a, b, c, d) =>
    ventana('fondo', a + 0.5, b - 0.5, c, d, 51.6, {vidrio: 0x2c3a46, marco: 0x62676b, nx: 3}));
  pano('fondo', 3, 6.5, 0, 3.6, 51.63, 'metal', 0x808486);
  for (let i = 1; i < 9; i++) pano('fondo', 3, 6.5, i * 0.4, i * 0.4 + 0.05, 51.65, 'metal', 0x5e6264);
  pano('fondo', 12, 13.2, 0, 2.3, 51.63, 'metal', 0x4d5257);
  rejilla(19, 31.8, 5.5, 7.2, 3, 1, (a, b, c, d) =>
    ventana('fondo', a + 0.6, b - 0.6, c, d, 30, {vidrio: 0x2c3a46, marco: 0x62676b, nx: 3}));
  pano('fondo', 24, 26, 0, 2.6, 30.03, 'metal', 0x6d7274);
}
