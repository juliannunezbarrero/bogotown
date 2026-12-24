export const medidas = { ancho: 17, fondo: 23, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e6, W2 = 0xdcdcd8, GR = 0x9a9a96, DK = 0x2b2a2b, GL = 0x39444a, FR = 0xc9cccb;
  const R = 16.95, H = 5.95, T = 6.4;
  const xr = z => 16.95 - 0.055 * z; // slanted right boundary
  const zb = x => 22.95 - (x - 4.15) * 0.2542; // slanted rear boundary

  // ---------- MAIN VOLUME ----------
  caja(0, 15.85, 0, H, 0.6, 19.5, 'liso', W);
  // right wedge following the lot
  cuad([xr(0.6), 0, 0.6], [15.87, 0, 19.5], [15.87, T, 19.5], [xr(0.6), T, 0.6], 'liso', W2);
  cuad([15.85, H, 0.6], [xr(0.6), H, 0.6], [15.87, H, 19.5], [15.85, H, 19.5], 'concreto', GR);
  // slanted rear part
  const zr = zb(15.85);
  cuad([4.15, 0, 22.95], [15.85, 0, zr], [15.85, T, zr], [4.15, T, 22.95], 'liso', W2);
  cuad([4.15, 0, 19.5], [4.15, 0, 22.95], [4.15, T, 22.95], [4.15, T, 19.5], 'liso', W2);
  cuad([15.85, 0, 19.5], [15.85, 0, zr], [15.85, T, zr], [15.85, T, 19.5], 'liso', W2);
  cuad([4.15, H, 19.5], [15.85, H, 19.5], [15.85, H, zr], [4.15, H, 22.95], 'concreto', GR);
  techo(0.15, 15.85, 0.6, 19.5, H + 0.01, 'concreto', GR);
  // side and rear parapets
  caja(0, 0.18, H, T, 0.3, 19.5, 'liso', W2);
  caja(0, 4.15, H, T, 19.3, 19.5, 'liso', W2);

  // ---------- FRONT WALL WITH REAL OPENINGS ----------
  const zf = 0.62;
  caja(0, R, 2.9, H, 0, zf, 'liso', W);
  const piers = [[0, 1.9], [4.7, 5.3], [6.5, 6.9], [10.3, 10.9], [11.8, R]];
  for (const [a, b] of piers) caja(a, b, 0, 2.9, 0, zf, 'liso', W);
  caja(5.3, 6.5, 2.5, 2.9, 0, zf, 'liso', W);
  caja(6.9, 10.3, 2.6, 2.9, 0, zf, 'liso', W);
  caja(10.9, 11.8, 2.4, 2.9, 0, zf, 'liso', W);
  // parapet and cornices, right section slightly higher
  caja(0, 10.85, H, 6.28, 0, 0.3, 'liso', W);
  caja(0, 10.85, 6.16, 6.3, -0.16, 0.32, 'liso', W2);
  caja(10.85, R, H, 6.4, 0, 0.3, 'liso', W);
  caja(10.85, R, 6.24, 6.42, -0.2, 0.32, 'liso', W2);
  // pilasters
  caja(10.72, 10.96, 2.9, 6.24, -0.12, 0, 'liso', W);
  caja(6.38, 6.67, 2.9, 6.7, -0.1, 0.35, 'liso', W);
  caja(4.55, 4.75, 3.8, 6.16, -0.05, 0, 'liso', W);
  // base strip
  caja(11.85, 13.1, 0, 0.18, -0.03, 0, 'concreto', 0xa7a5a0);

  // ---------- UPPER WINDOWS ----------
  const up = [[0.35, 1.4, 1], [1.9, 4.4, 3], [4.9, 6.25, 2], [6.8, 8.2, 2], [8.65, 10.5, 2]];
  for (const [a, b, n] of up) {
    ventana('frente', a, b, 4.05, 5.5, 0, {vidrio: GL, marco: FR, grosor: 0.06, saliente: 0.05, nx: n, ny: 3});
    caja(a - 0.06, b + 0.06, 3.95, 4.04, -0.1, 0, 'liso', W2);
  }
  // long window band on the right
  const mid = 14.0;
  ventana('frente', 11.3, mid, 3.95, 5.62, 0, {vidrio: GL, marco: FR, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1});
  ventana('frente', mid, 16.7, 3.95, 5.62, 0, {vidrio: GL, marco: FR, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1});
  caja(11.3, 16.7, 4.42, 4.47, -0.06, 0, 'metal', FR);
  caja(11.3, 16.7, 4.16, 4.2, -0.06, 0, 'metal', FR);
  caja(11.2, 16.8, 3.84, 3.95, -0.12, 0, 'liso', W2);
  // rental posters
  const posters = [[1.95, 2.75, 4.12, 4.65], [6.9, 7.85, 4.35, 4.95], [9.0, 9.9, 4.4, 5.0], [11.65, 12.7, 4.6, 5.4], [15.05, 16.1, 4.6, 5.4]];
  for (const [a, b, y0, y1] of posters) {
    const m = y0 + (y1 - y0) * 0.55;
    aviso('frente', a, b, m, y1, -0.07, 'ARRIENDA', {fondo: 0xe8edf2, tinta: 0x24488f});
    aviso('frente', a, b, y0, m, -0.07, '310 477 8504', {fondo: 0xe8edf2, tinta: 0x222222});
  }

  // ---------- GROUND FLOOR, LEFT: GRILLE DOOR ----------
  pano('frente', 0.4, 1.4, 0, 2.45, -0.01, 'liso', 0x4a4d4d);
  for (let i = 0; i <= 8; i++) {
    const x = 0.4 + i * 0.12;
    caja(x, x + 0.03, 0, 2.45, -0.05, 0, 'metal', 0xd9dad6);
  }
  for (const y of [0.05, 0.85, 1.6, 2.4]) caja(0.4, 1.4, y, y + 0.05, -0.06, 0, 'metal', 0xd9dad6);

  // ---------- TCC SHOP ----------
  pano('frente', 1.9, 4.7, 0, 2.9, 0.58, 'liso', 0x6e2023);
  ventana('frente', 1.95, 3.0, 0.05, 2.75, 0.56, {vidrio: 0x42282a, marco: 0x55585a, nx: 1, ny: 1});
  ventana('frente', 3.0, 4.65, 0.05, 2.75, 0.56, {vidrio: 0x42282a, marco: 0x55585a, nx: 2, ny: 1});
  caja(1.72, 1.92, 0, 2.9, -0.06, 0.1, 'metal', 0x8b8f91);
  caja(4.68, 4.9, 0, 2.9, -0.06, 0.1, 'metal', 0x8b8f91);
  caja(1.62, 5.0, 2.85, 3.82, -0.2, 0, 'liso', 0x50565b);
  aviso('frente', 1.7, 3.6, 2.98, 3.3, -0.215, 'Logística y Servicios', {fondo: 0x50565b, tinta: 0xe6e8e8});
  // yellow oval with TCC
  aviso('frente', 3.9, 4.62, 3.12, 3.68, -0.225, 'TCC', {fondo: 0xf3b51b, tinta: 0xc4161c});
  cuad([3.9, 3.12, -0.225], [3.9, 3.68, -0.225], [3.7, 3.52, -0.225], [3.7, 3.28, -0.225], 'liso', 0xf3b51b);
  cuad([4.62, 3.12, -0.225], [4.62, 3.68, -0.225], [4.82, 3.52, -0.225], [4.82, 3.28, -0.225], 'liso', 0xf3b51b);

  // narrow glazed door beside TCC
  ventana('frente', 5.35, 6.45, 0.03, 2.46, 0.4, {vidrio: 0x53605f, marco: 0xb9bcba, nx: 2, ny: 1});
  caja(5.3, 6.5, 0, 0.04, 0.05, zf, 'concreto', GR);
  caja(5.3, 6.5, 2.4, 2.5, 0.3, zf, 'liso', W2);

  // ---------- RESTAURANT FRONT UNDER THE CANOPY ----------
  pano('frente', 6.9, 10.3, 0, 2.6, 0.58, 'liso', 0x37302c);
  for (let i = 0; i < 12; i++) {
    const y = 0.05 + i * 0.17;
    caja(6.95, 8.5, y, y + 0.13, 0.5, 0.6, 'metal', 0x8a8075);
  }
  ventana('frente', 8.6, 10.25, 0.05, 2.1, 0.54, {vidrio: 0x2c2f30, marco: 0x3a2d25, nx: 2, ny: 1});
  aviso('frente', 7.0, 10.2, 2.18, 2.56, 0.45, 'Foods & Drinks', {fondo: 0x3b332e, tinta: 0xe8dfcf});
  caja(6.9, 10.3, 2.14, 2.6, 0.46, 0.61, 'liso', 0x3b332e);

  // timber framed glass door
  ventana('frente', 10.93, 11.77, 0.03, 2.37, 0.25, {vidrio: 0x65706e, marco: 0x9b7440, grosor: 0.09, nx: 1, ny: 1});
  caja(10.9, 11.8, 0, 0.05, 0.05, zf, 'concreto', GR);
  caja(10.9, 10.95, 0, 2.4, 0.2, zf, 'liso', 0x9b7440);
  caja(11.75, 11.8, 0, 2.4, 0.2, zf, 'liso', 0x9b7440);

  // ---------- ROLLER SHUTTER AND GARAGE DOORS ----------
  caja(13.1, 16.9, 2.5, 2.62, -0.09, 0, 'liso', W2);
  caja(13.1, 13.2, 0, 2.5, -0.07, 0, 'liso', W2);
  caja(14.58, 14.7, 0, 2.5, -0.07, 0, 'liso', W2);
  caja(16.8, 16.9, 0, 2.5, -0.07, 0, 'liso', W2);
  pano('frente', 13.2, 14.58, 0, 2.5, -0.01, 'metal', 0xb9bab7);
  for (let i = 0; i < 20; i++) {
    const y = 0.03 + i * 0.124;
    caja(13.2, 14.58, y, y + 0.09, -0.045, 0, 'metal', 0xdedfdb);
  }
  rejilla(14.72, 16.78, 0.04, 2.48, 4, 1, (a, b, y0, y1) => {
    caja(a, b, y0, y1, -0.04, 0, 'liso', 0xe4e4e0);
    pano('frente', a + 0.06, b - 0.06, 1.65, 2.35, -0.045, 'liso', 0x8d908e);
    for (let k = 0; k < 4; k++) {
      const x = a + 0.08 + k * (b - a - 0.18) / 3;
      caja(x, x + 0.025, 1.6, 2.4, -0.07, -0.03, 'metal', 0xf0f0ec);
    }
    caja(a + 0.05, b - 0.05, 1.98, 2.01, -0.07, -0.03, 'metal', 0xf0f0ec);
    for (let k = 1; k < 4; k++) {
      const x = a + k * (b - a) / 4;
      caja(x, x + 0.02, 0.1, 1.55, -0.055, -0.03, 'metal', 0xcfd0cc);
    }
  }, {margenX: 0.02, margenY: 0});
  caja(14.95, 15.2, 2.72, 2.84, -0.1, 0, 'metal', 0x4b4b4b);

  // ---------- ARCHED CANOPY "DISTRITO 77" ----------
  const c0 = 5.45, c1 = 11.05, zc = -1.42, cm = (c0 + c1) / 2, hw = (c1 - c0) / 2;
  const arc = x => { const t = (x - cm) / hw; return 2.5 + 0.88 * (1 - t * t); };
  const N = 16;
  for (let i = 0; i < N; i++) {
    const a = c0 + (c1 - c0) * i / N, b = c0 + (c1 - c0) * (i + 1) / N;
    const ya = arc(a), yb = arc(b);
    cuad([a, ya, zc], [b, yb, zc], [b, yb, 0], [a, ya, 0], 'metal', 0x5a514b);
    cuad([a, ya - 0.13, zc], [b, yb - 0.13, zc], [b, yb + 0.02, zc], [a, ya + 0.02, zc], 'metal', DK);
    if (i % 4 === 0) caja(a, a + 0.05, ya - 0.08, ya + 0.02, zc, 0, 'metal', DK);
  }
  caja(c0, c1, 2.4, 2.5, zc, zc + 0.08, 'metal', DK);
  caja(c0, c0 + 0.08, 2.4, 2.5, zc, 0, 'metal', DK);
  caja(c1 - 0.08, c1, 2.4, 2.5, zc, 0, 'metal', DK);
  for (const x of [c0, 7.5, 9.25, c1 - 0.08]) caja(x, x + 0.08, 0, 2.42, zc, zc + 0.08, 'metal', DK);
  for (const x of [6.5, 7.5, 9.25, 10.0]) caja(x, x + 0.04, 2.48, arc(x) - 0.02, zc + 0.01, zc + 0.05, 'metal', DK);
  // sign with dark border and clipped ends
  caja(6.92, 9.58, 2.55, 3.17, zc - 0.03, zc + 0.03, 'liso', 0x242424);
  caja(6.78, 9.72, 2.67, 3.05, zc - 0.03, zc + 0.03, 'liso', 0x242424);
  pano('frente', 6.82, 9.68, 2.71, 3.01, zc - 0.035, 'liso', 0xf0eeea);
  aviso('frente', 6.96, 9.54, 2.77, 3.13, zc - 0.045, 'DISTRITO 77', {fondo: 0xf0eeea, tinta: 0x1c1c1c});
  aviso('frente', 6.96, 9.54, 2.59, 2.77, zc - 0.045, 'Food & Drinks', {fondo: 0xf0eeea, tinta: 0x1c1c1c});
  // slatted gate
  for (let i = 0; i < 14; i++) {
    const y = 0.08 + i * 0.168;
    caja(7.55, 9.28, y, y + 0.07, zc + 0.02, zc + 0.06, 'metal', 0x38332f);
  }
  caja(8.4, 8.46, 0, 2.42, zc + 0.01, zc + 0.07, 'metal', DK);
  // low brick walls of the terrace
  const BR = 0x8e5540;
  caja(c0, 7.5, 0, 0.62, zc + 0.02, zc + 0.2, 'ladrillo', BR);
  caja(9.33, c1, 0, 0.62, zc + 0.02, zc + 0.2, 'ladrillo', BR);
  caja(c0, c0 + 0.16, 0, 0.62, zc + 0.2, 0, 'ladrillo', BR);
  caja(c1 - 0.16, c1, 0, 0.62, zc + 0.2, 0, 'ladrillo', BR);

  // ---------- ROOFTOP ----------
  // metal kitchen exhaust above the pilaster
  caja(6.36, 6.7, 6.7, 7.25, 0, 0.34, 'metal', 0xb4b6b4);
  caja(6.24, 6.82, 7.2, 7.32, -0.1, 0.46, 'metal', 0x8f9290);
  caja(6.3, 6.76, 7.32, 7.72, -0.05, 0.41, 'metal', 0xc3c5c2);
  caja(6.22, 6.84, 7.72, 7.82, -0.12, 0.48, 'metal', 0x9a9d9a);
  // satellite dishes
  const plato = (x, y, z, r, col) => {
    caja(x - 0.025, x + 0.025, 6.2, y, z, z + 0.05, 'metal', 0x777a7a);
    const p = k => [x + r * Math.cos(k * Math.PI / 4), y + r * 0.8 * Math.sin(k * Math.PI / 4), z + r * 0.5 * Math.sin(k * Math.PI / 4)];
    for (let k = 0; k < 8; k += 2) cuad([x, y, z], p(k), p(k + 1), p(k + 2), 'metal', col);
  };
  plato(1.4, 6.75, 0.15, 0.36, 0x35505a);
  plato(11.1, 6.8, 0.15, 0.32, 0xd4d5d2);
  // plausible skylights and roof hatch
  for (const z of [5, 9, 13]) {
    caja(4, 6.2, H, 6.2, z, z + 1.4, 'liso', W2);
    pano('frente', 4.1, 6.1, 6.0, 6.17, z - 0.01, 'vidrio', 0x7f9298);
    techo(4.1, 6.1, z + 0.1, z + 1.3, 6.21, 'vidrio', 0x7f9298);
  }
  caja(11.5, 13.5, H, 6.7, 14, 16, 'liso', W2);

  // ---------- REAR ----------
  ventana('fondo', 0.7, 1.9, 4.1, 5.3, 19.5, {vidrio: GL, marco: FR, nx: 2, ny: 2});
  ventana('fondo', 2.4, 3.6, 4.1, 5.3, 19.5, {vidrio: GL, marco: FR, nx: 2, ny: 2});
  ventana('fondo', 2.4, 3.6, 1.1, 2.3, 19.5, {vidrio: GL, marco: FR, nx: 2, ny: 2});
  pano('fondo', 0.8, 1.7, 0, 2.2, 19.51, 'metal', 0x7c807f);
  for (let i = 0; i < 4; i++) {
    const a = 5.2 + i * 2.7, b = a + 1.5;
    for (const [y0, y1] of [[1.2, 2.3], [4.1, 5.3]]) {
      cuad([a, y0, zb(a) + 0.015], [b, y0, zb(b) + 0.015], [b, y1, zb(b) + 0.015], [a, y1, zb(a) + 0.015], 'vidrio', GL);
    }
  }
}
