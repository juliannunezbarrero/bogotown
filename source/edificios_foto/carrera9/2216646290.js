export const medidas = { ancho: 11.0, fondo: 17.6, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const G = 0x66cf7f, G2 = 0x59bd72, GD = 0x35955a, Y = 0xdba93a, W = 0xe6e8e2;
  const BE = 0xa3957c, BED = 0x7f735e, DK = 0x2b2d2c, VID = 0x39444a, MAR = 0x6d6459;
  const L = 0.1, R = 10.7, ZM = 11.5, ZB = 17.6;

  // ---------- helpers ----------
  const sg = c => (c === 'frente' || c === 'izq') ? -1 : 1;
  const pt = (c, a, y, p) => (c === 'frente' || c === 'fondo') ? [a, y, p] : [p, y, a];
  const bx = (c, a0, a1, y0, y1, p, d, m, col) => {
    const q = p + sg(c) * d, lo = Math.min(p, q), hi = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, col);
    else caja(lo, hi, y0, y1, a0, a1, m, col);
  };
  const disco = (c, a, y, ra, ry, p, col, m) => {
    const n = 12, P = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n * Math.PI * 2;
      P.push(pt(c, a + Math.cos(t) * ra, y + Math.sin(t) * ry, p));
    }
    for (let i = 0; i < n; i += 2) cuad(pt(c, a, y, p), P[i], P[i + 1], P[i + 2], m || 'liso', col);
  };
  const trazo = (c, pts, w, p, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = pts[i], [d, e] = pts[i + 1];
      const l = Math.hypot(d - a, e - b), nx = -(e - b) / l * w / 2, ny = (d - a) / l * w / 2;
      cuad(pt(c, a + nx, b + ny, p), pt(c, d + nx, e + ny, p), pt(c, d - nx, e - ny, p), pt(c, a - nx, b - ny, p), 'liso', col);
    }
  };
  const sof = (x0, x1, z0, z1, y, col) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);
  const persiana = (c, a0, a1, y0, y1, p) => {
    const s = sg(c);
    pano(c, a0, a1, y0, y1, p + s * 0.012, 'metal', BE);
    const n = 15, h = (y1 - y0) / n;
    for (let i = 1; i < n; i++) pano(c, a0, a1, y0 + i * h - 0.012, y0 + i * h + 0.012, p + s * 0.02, 'liso', BED);
    bx(c, a0 - 0.06, a0, y0, y1, p, 0.05, 'metal', BED);
    bx(c, a1, a1 + 0.06, y0, y1, p, 0.05, 'metal', BED);
    bx(c, a0 - 0.06, a1 + 0.06, y1, y1 + 0.07, p, 0.06, 'metal', BED);
    bx(c, a0 - 0.06, a1 + 0.06, y0 - 0.07, y0, p, 0.06, 'liso', G2);
  };
  const ninos = (c, a, y, e, p) => {
    const ropa = [0xd23b3b, 0x2f4fa8, 0xe58a2c, 0x7a3b9a];
    [[0, 0.32], [-0.38, 0], [0, -0.08], [0.38, 0]].forEach(([da, dy], i) => {
      disco(c, a + da * e, y + (dy - 0.16) * e, 0.13 * e, 0.15 * e, p, ropa[i]);
      disco(c, a + da * e, y + (dy + 0.07) * e, 0.13 * e, 0.12 * e, p + sg(c) * 0.004, 0x3a2418);
      disco(c, a + da * e, y + (dy + 0.04) * e, 0.09 * e, 0.08 * e, p + sg(c) * 0.008, 0xe8b48c);
    });
  };

  // ---------- main volumes ----------
  caja(L, 4.85, 0, 6.2, 0, ZM, 'liso', G);
  caja(4.85, R, 0, 3.2, 0.45, ZM, 'liso', G);
  caja(4.85, 8.5, 3.0, 6.2, 0, ZM, 'liso', G);
  sof(4.85, 8.5, 0, 0.45, 3.0, G2);
  caja(8.5, R, 3.2, 6.2, 1.1, 7.3, 'liso', G);
  caja(8.5, 9.5, 3.2, 6.2, 7.3, 11.2, 'liso', G2);
  caja(8.5, R, 3.2, 6.2, 11.2, ZM, 'liso', G);
  // front balcony
  caja(10.5, R, 3.2, 6.2, 0, 1.1, 'liso', G);
  caja(8.5, R, 5.6, 6.2, 0, 1.1, 'liso', G);
  sof(8.5, 10.5, 0, 1.1, 5.6, G2);
  caja(8.5, 10.85, 3.0, 3.4, -0.55, 1.1, 'liso', G);
  sof(8.5, 10.85, -0.55, 0.45, 3.0, G2);
  // recess on the right side
  caja(10.55, R, 3.2, 3.8, 7.3, 11.2, 'liso', G);
  caja(9.5, R, 5.6, 6.2, 7.3, 11.2, 'liso', G);
  sof(9.5, R, 7.3, 11.2, 5.6, G2);
  // rear annex and tall mural wall
  caja(L, R, 0, 3.0, ZM, ZB, 'liso', G);
  caja(10.5, R, 0, 5.9, ZM, ZB, 'liso', G);
  caja(0, 10.5, 3.0, 3.1, ZM, ZB, 'metal', 0x6d7070);
  for (let i = 0; i < 20; i++) caja(0.3 + i * 0.52, 0.36 + i * 0.52, 3.1, 3.14, ZM, ZB, 'metal', 0x7d8080);

  // ---------- roof ----------
  caja(0, 11, 5.8, 6.25, -0.1, ZM, 'liso', G);
  sof(0, 11, -0.1, 0, 5.8, G2);
  sof(0, L, 0, ZM, 5.8, G2);
  sof(R, 11, 0, ZM, 5.8, G2);
  techo(0.2, 10.8, 0.1, 11.4, 6.265, 'metal', 0x8b8e8b);
  for (let i = 0; i < 21; i++) caja(0.3 + i * 0.5, 0.36 + i * 0.5, 6.25, 6.31, 0.1, 11.4, 'metal', 0x9a9d9a);
  caja(10.88, 11, 6.25, 6.32, -0.1, ZM, 'metal', 0x5d5a50);
  // roof skylight
  caja(3.2, 6.4, 6.25, 6.8, 6.5, 10.6, 'vidrio', 0x8c989c);
  caja(3.1, 6.5, 6.8, 6.87, 6.4, 10.7, 'metal', 0x85898a);
  for (let i = 0; i < 7; i++) caja(6.4, 6.45, 6.25, 6.8, 6.5 + i * 0.67, 6.56 + i * 0.67, 'metal', 0x74787a);
  // black water tank
  {
    const cx = 8.9, cz = 9.0, n = 12;
    const anillo = (r0, y0, r1, y1, col) => {
      for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
        cuad([cx + Math.cos(a) * r0, y0, cz + Math.sin(a) * r0], [cx + Math.cos(b) * r0, y0, cz + Math.sin(b) * r0],
             [cx + Math.cos(b) * r1, y1, cz + Math.sin(b) * r1], [cx + Math.cos(a) * r1, y1, cz + Math.sin(a) * r1], 'liso', col);
      }
    };
    anillo(0.52, 6.25, 0.6, 7.1, 0x1f2122);
    anillo(0.66, 7.1, 0.66, 7.2, 0x2c2f30);
    anillo(0.66, 7.2, 0.15, 7.38, 0x26292a);
    techo(cx - 0.11, cx + 0.11, cz - 0.11, cz + 0.11, 7.38, 'liso', 0x26292a);
  }

  // ---------- front: left block ----------
  bx('frente', 1.05, 3.85, 4.12, 5.78, 0, 0.05, 'liso', W);
  ventana('frente', 1.17, 3.73, 4.24, 5.68, -0.05, {vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.04, nx: 8, ny: 3});
  pano('frente', 1.6, 2.35, 4.32, 4.8, -0.1, 'liso', 0xcfc9b8);
  pano('frente', 2.6, 3.4, 4.32, 4.78, -0.1, 'liso', 0xc9a06a);
  disco('frente', 2.0, 5.1, 0.16, 0.24, -0.1, 0xe8e8e8);
  // yellow banner
  bx('frente', 0.8, 3.45, 2.97, 4.17, 0, 0.07, 'liso', 0xf0cf4e);
  aviso('frente', 1.85, 3.4, 3.6, 4.12, -0.08, 'LICEO INFANTIL LOONEY TUNES', {fondo: 0xf0cf4e, tinta: 0x2a4fa0});
  aviso('frente', 1.85, 3.4, 3.3, 3.58, -0.08, 'MATRICULAS ABIERTAS', {fondo: 0xf0cf4e, tinta: 0xc8322b});
  aviso('frente', 1.85, 3.4, 3.02, 3.28, -0.08, 'CONSTRUCTORES DEL FUTURO', {fondo: 0xf0cf4e, tinta: 0x333333});
  disco('frente', 1.05, 3.95, 0.17, 0.16, -0.085, 0xd9482e);
  ninos('frente', 1.33, 3.45, 0.95, -0.085);
  // roller shutter with graffiti
  persiana('frente', 1.05, 3.6, 0.88, 2.85, 0);
  trazo('frente', [[1.4, 2.35], [2.1, 2.45], [1.95, 1.5], [1.6, 1.25], [1.4, 1.5], [1.65, 1.75]], 0.06, -0.03, 0x1b1b1b);
  trazo('frente', [[2.65, 2.25], [2.3, 2.3], [2.15, 1.8], [2.3, 1.35], [2.65, 1.45]], 0.06, -0.03, 0x1b1b1b);
  trazo('frente', [[2.75, 1.4], [2.8, 2.25], [3.15, 2.2], [3.1, 1.85], [2.8, 1.8], [3.45, 1.4]], 0.06, -0.03, 0x1b1b1b);
  aviso('frente', 0.25, 0.7, 3.0, 3.25, -0.02, 'CALLE', {fondo: 0x24523c, tinta: 0xffffff});

  // ---------- front: yellow frame ----------
  caja(4.85, 5.55, 3.0, 6.33, -0.35, 0, 'liso', Y);
  caja(7.75, 8.5, 3.0, 6.33, -0.35, 0, 'liso', Y);
  caja(5.55, 7.75, 6.0, 6.33, -0.35, 0, 'liso', Y);
  sof(4.85, 5.55, -0.35, 0, 3.0, Y);
  sof(7.75, 8.5, -0.35, 0, 3.0, Y);
  sof(5.55, 7.75, -0.35, 0, 6.0, Y);
  bx('frente', 5.7, 7.6, 4.02, 5.78, 0, 0.12, 'liso', W);
  ventana('frente', 5.9, 7.4, 4.22, 5.6, -0.12, {vidrio: VID, marco: MAR, grosor: 0.05, saliente: 0.04, nx: 5, ny: 3});
  // round logo
  disco('frente', 6.7, 4.9, 0.58, 0.56, -0.175, 0x2f6fb8);
  disco('frente', 6.7, 4.92, 0.5, 0.48, -0.18, 0x62b4e6);
  disco('frente', 6.45, 5.0, 0.15, 0.18, -0.185, 0x8a8f96);
  disco('frente', 6.7, 5.12, 0.15, 0.17, -0.185, 0xf2d23c);
  disco('frente', 6.95, 4.98, 0.15, 0.18, -0.185, 0x2a2a2a);
  disco('frente', 6.7, 4.85, 0.15, 0.15, -0.187, 0xc98552);
  aviso('frente', 6.32, 7.08, 4.5, 4.68, -0.19, 'LOONEY TUNES', {fondo: 0x2f6fb8, tinta: 0xf4d640});
  // community board sign
  caja(5.6, 8.3, 3.05, 3.82, -0.42, 0, 'liso', 0xdfe6df);
  sof(5.6, 8.3, -0.42, 0, 3.05, 0xb9c0b9);
  aviso('frente', 6.2, 8.25, 3.45, 3.78, -0.43, 'JUNTA DE ACCION COMUNAL', {fondo: 0xdfe6df, tinta: 0x3f7f63});
  aviso('frente', 6.2, 8.25, 3.09, 3.44, -0.43, 'BARRIO AINZUCA', {fondo: 0xdfe6df, tinta: 0x3f7f63});
  disco('frente', 5.9, 3.44, 0.23, 0.3, -0.43, 0x2f7d55);
  disco('frente', 5.9, 3.46, 0.14, 0.18, -0.435, 0xe8ece4);

  // ---------- front: balcony ----------
  ventana('frente', 8.65, 10.4, 3.42, 5.5, 1.1, {vidrio: VID, marco: MAR, grosor: 0.07, saliente: 0.05, nx: 4, ny: 2});
  baranda('frente', 8.52, 10.8, 3.4, -0.5, {alto: 0.95, color: 0x7a6450, cada: 0.12});
  baranda('der', -0.5, 0, 3.4, 10.78, {alto: 0.95, color: 0x7a6450, cada: 0.12});
  baranda('izq', -0.5, -0.3, 3.4, 8.54, {alto: 0.95, color: 0x7a6450, cada: 0.12});
  caja(8.5, 9.95, 3.25, 4.35, -0.6, -0.53, 'liso', 0x55b3dc);
  aviso('frente', 9.0, 9.92, 3.75, 4.3, -0.61, 'LICEO INFANTIL LOONEY TUNES', {fondo: 0x55b3dc, tinta: 0x1f3570});
  aviso('frente', 9.0, 9.92, 3.3, 3.72, -0.61, 'MATRICULAS ABIERTAS', {fondo: 0x55b3dc, tinta: 0xf2f2f2});
  ninos('frente', 8.76, 3.75, 0.5, -0.61);

  // ---------- front: recessed ground floor ----------
  const ZF = 0.45;
  caja(4.85, R, 0, 0.15, -0.15, ZF, 'concreto', 0x9b9a92);
  // barred double door
  pano('frente', 4.98, 6.82, 0.15, 2.9, ZF - 0.012, 'liso', 0x3a332b);
  for (let i = 0; i <= 14; i++) {
    const x = 4.98 + i * 0.128, g = (i === 0 || i === 7 || i === 14) ? 0.07 : 0.03;
    caja(x, x + g, 0.15, 2.9, ZF - 0.07, ZF, 'metal', BE);
  }
  [0.15, 0.85, 1.5, 2.35, 2.82].forEach(y => caja(4.98, 6.84, y, y + 0.07, ZF - 0.08, ZF, 'metal', BE));
  caja(5.0, 6.82, 0.2, 0.85, ZF - 0.05, ZF, 'metal', BED);
  // notice board
  bx('frente', 6.98, 7.95, 1.5, 2.45, ZF, 0.06, 'metal', 0x8a7f6c);
  pano('frente', 7.05, 7.88, 1.57, 2.38, ZF - 0.065, 'liso', 0xa79e8c);
  // glazed double door
  ventana('frente', 8.1, 9.05, 0.15, 2.6, ZF, {vidrio: VID, marco: BE, grosor: 0.09, saliente: 0.06, nx: 3, ny: 6});
  ventana('frente', 9.05, 10.0, 0.15, 2.6, ZF, {vidrio: VID, marco: BE, grosor: 0.09, saliente: 0.06, nx: 3, ny: 6});
  bx('frente', 8.45, 9.65, 2.63, 2.93, ZF, 0.06, 'liso', 0xe0a630);
  aviso('frente', 8.48, 9.62, 2.65, 2.91, ZF - 0.07, 'LICEO INFANTIL', {fondo: 0xe0a630, tinta: 0x7a2a1c});
  // meters
  bx('frente', 10.15, 10.58, 1.65, 2.3, ZF, 0.06, 'metal', 0x4a3c35);
  pano('frente', 10.22, 10.51, 1.75, 2.2, ZF - 0.065, 'liso', 0x8b7a70);
  bx('frente', 10.2, 10.55, 0.35, 0.75, ZF, 0.05, 'metal', DK);

  // ---------- left side ----------
  const vIzq = (a0, a1, nx) => {
    bx('izq', a0 - 0.08, a1 + 0.08, 4.12, 5.76, L, 0.03, 'liso', W);
    ventana('izq', a0, a1, 4.2, 5.68, L - 0.03, {vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.03, nx: nx, ny: 2});
  };
  vIzq(1.0, 3.5, 4);
  vIzq(7.3, 9.6, 4);
  persiana('izq', 1.6, 4.0, 0.88, 2.85, L);
  persiana('izq', 8.0, 10.4, 0.88, 2.85, L);
  bx('izq', 4.7, 7.4, 2.4, 4.35, L, 0.05, 'liso', 0xf0cf4e);
  aviso('izq', 4.8, 7.3, 3.75, 4.28, L - 0.06, 'LICEO INFANTIL LOONEY TUNES', {fondo: 0xf0cf4e, tinta: 0x2a4fa0});
  aviso('izq', 4.8, 7.3, 2.45, 2.8, L - 0.06, 'MATRICULAS ABIERTAS', {fondo: 0xf0cf4e, tinta: 0xc8322b});
  ninos('izq', 6.05, 3.25, 1.0, L - 0.06);
  ventana('izq', 13.0, 14.4, 1.1, 2.3, L, {vidrio: VID, marco: MAR, saliente: 0.05, nx: 2});
  bx('izq', 15.4, 16.4, 0, 2.2, L, 0.05, 'metal', BED);

  // ---------- right side (playground) ----------
  const banda = (z0, z1, y0, y1) => caja(R, 10.82, y0, y1, z0, z1, 'liso', G);
  banda(0, 0.95, 3.45, 5.8);
  banda(4.5, 4.8, 3.45, 5.8);
  banda(6.85, 7.3, 3.45, 5.8);
  banda(0, 7.3, 3.4, 3.55);
  banda(0.95, 6.85, 5.6, 5.8);
  banda(11.2, 11.5, 3.6, 5.8);
  sof(R, 10.82, 0, 7.3, 3.4, G2);
  caja(10.82, 10.87, 3.4, 5.8, 0.98, 1.03, 'metal', 0xc9d2cc);
  // large blue banner
  bx('der', 1.08, 4.15, 3.62, 5.45, R, 0.08, 'liso', 0x58b4e4);
  aviso('der', 2.45, 4.1, 4.98, 5.4, 10.79, 'LICEO INFANTIL LOONEY TUNES', {fondo: 0x58b4e4, tinta: 0x1f3570});
  aviso('der', 2.45, 4.1, 4.62, 4.95, 10.79, 'MATRICULAS ABIERTAS', {fondo: 0x58b4e4, tinta: 0x2f8a35});
  aviso('der', 2.45, 4.1, 4.28, 4.6, 10.79, 'CONSTRUCTORES DEL FUTURO', {fondo: 0x58b4e4, tinta: 0x1c2440});
  aviso('der', 2.45, 4.1, 3.95, 4.26, 10.79, 'ETICA, ESTETICA, CORPORAL', {fondo: 0x58b4e4, tinta: 0x1c2440});
  aviso('der', 1.2, 4.1, 3.66, 3.88, 10.79, 'liceoinfantillooneytunes', {fondo: 0x58b4e4, tinta: 0xf5e25a});
  disco('der', 1.4, 5.15, 0.23, 0.22, 10.79, 0xd9482e);
  disco('der', 1.4, 5.15, 0.14, 0.14, 10.795, 0x2a2a2a);
  disco('der', 2.2, 5.15, 0.2, 0.2, 10.79, 0xf0dca0);
  ninos('der', 1.8, 4.4, 1.1, 10.79);
  // vents and patched panel
  pano('der', 5.4, 5.75, 3.72, 4.0, R + 0.015, 'liso', 0x1d2a22);
  pano('der', 5.2, 5.95, 2.62, 2.95, R + 0.012, 'liso', 0x26302a);
  for (let i = 0; i < 6; i++) bx('der', 5.24 + i * 0.13, 5.27 + i * 0.13, 2.62, 2.95, R, 0.03, 'metal', 0x9aa39c);
  bx('der', 1.45, 2.3, 1.65, 2.32, R, 0.03, 'liso', 0x8fc79d);
  // recessed balcony
  ventana('der', 7.45, 9.35, 3.75, 5.5, 9.5, {vidrio: 0x2c3538, marco: 0x4d5148, grosor: 0.07, saliente: 0.05, nx: 5, ny: 2});
  ventana('der', 9.9, 11.1, 3.75, 5.5, 9.5, {vidrio: 0x2c3538, marco: 0x4d5148, grosor: 0.07, saliente: 0.05, nx: 4, ny: 2});
  disco('der', 10.5, 4.75, 0.17, 0.24, 9.57, 0xd8c23e);
  // little tiled eave
  for (let i = 0; i < 14; i++) {
    const z = 7.2 + i * 0.3;
    cuad([R - 0.02, 3.84, z], [R - 0.02, 3.84, z + 0.3], [10.99, 3.62, z + 0.3], [10.99, 3.62, z], 'liso', i % 2 ? 0xb08a68 : 0xc4a98a);
    cuad([10.99, 3.62, z], [10.99, 3.62, z + 0.3], [10.99, 3.55, z + 0.24], [10.99, 3.55, z + 0.06], 'liso', 0x8a6a50);
  }
  sof(R, 10.99, 7.2, 11.4, 3.6, 0x7d6552);
  // darker paint patches covering graffiti
  [[1.0, 2.1, .35, .16], [1.35, 1.15, .75, .4], [0.95, .95, .4, .25], [1.8, 1.3, .35, .45],
   [5.45, 1.95, .22, .4], [6.2, 1.8, .5, .62], [6.75, 1.5, .4, .55], [5.95, 1.25, .4, .4],
   [8.2, 1.7, .32, .7], [8.55, 1.3, .4, .4], [9.8, 1.8, .3, .6], [10.3, 1.3, .45, .35], [11.1, 1.5, .3, .4]
  ].forEach(([a, y, ra, ry], i) => disco('der', a, y, ra, ry, R + 0.012 + i * 0.001, GD));
  disco('der', 6.5, 0.55, 0.25, 0.12, R + 0.012, 0xb8694a);

  // mural on the tall wall
  const M = R + 0.015;
  const pico = [[12.2, 2.2], [12.6, 3.3], [13.3, 2.6], [14.2, 2.95], [15.0, 2.45], [15.9, 3.1], [16.6, 2.8], [17.4, 3.5]];
  for (let i = 0; i < pico.length - 1; i++) {
    const [a, b] = pico[i], [c, d] = pico[i + 1];
    cuad([M, 0.5, a], [M, 0.5, c], [M, d, c], [M, b, a], 'liso', 0xb9b58c);
    trazo('der', [[a, b], [c, d]], 0.09, M + 0.005, 0xd9a05a);
  }
  const cols = [0x4d6b4a, 0xd8d3bd, 0x7a4a3a, 0x3c4a52, 0xc78f4a, 0x86a77a];
  for (let i = 0; i < 18; i++)
    disco('der', 12.6 + (i % 9) * 0.55, 0.85 + ((i * 7) % 5) * 0.24, 0.2 + (i % 3) * 0.05, 0.2 + (i % 4) * 0.05, M + 0.008 + i * 0.001, cols[i % 6]);
  for (let i = 0; i < 8; i++)
    trazo('der', [[12.5 + i * 0.6, 0.65], [12.7 + i * 0.6, 1.4], [12.95 + i * 0.6, 0.8]], 0.06, M + 0.03, 0x2a2e2c);
  disco('der', 12.8, 2.35, 0.25, 0.32, M + 0.03, 0x5a3b2c);
  disco('der', 12.9, 1.45, 0.34, 0.4, M + 0.035, 0xd6b45c);
  disco('der', 14.0, 3.45, 0.38, 0.4, M + 0.02, 0x7f8886);
  disco('der', 13.93, 3.53, 0.24, 0.25, M + 0.025, 0xb9c2c0);

  // ---------- back ----------
  rejilla(0.8, 9.8, 4.2, 5.5, 3, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, ZM, {vidrio: VID, marco: MAR, nx: 3}), {margenX: 0.6, margenY: 0});
}
