export const medidas = { ancho: 27.1, fondo: 39.1, alto: 27.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9694c, LAD2 = 0x94583f, CREMA = 0xcdbb9d, CREMA2 = 0xb9a688;
  const MARCO = 0x2b2928, VID = 0x3d484f, GRIS = 0x85817b, ROJO = 0x7c1e2c, OSC = 0x34353a;
  const XL = 0.1, XR = 26.95, H = 20.5, XT = 19.2, PB = 4.6;
  const opt = { vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.05, nx: 2, ny: 2 };

  // window columns (three pairs) and rows
  const cols = [[2.1, 4.0], [5.3, 7.2], [10.7, 12.6], [14.5, 16.4], [19.9, 21.8], [23.1, 25.0]];
  const filas = [[5.9, 8.05], [9.6, 11.8], [13.3, 15.5], [16.8, 19.05]];

  // ---------- FRONT BLOCK ----------
  caja(XL, XR, 0, PB, 1.5, 8.5, 'concreto', CREMA2);
  caja(XL, XR, PB, 16.8, 0.3, 8.5, 'ladrillo', LAD);
  caja(XL, XT, 16.8, H, 0.3, 8.5, 'ladrillo', LAD);
  caja(XT, XR, 16.8, H, 4, 8.5, 'ladrillo', LAD);
  // soffit over the recessed ground floor
  cuad([XL, PB, 0], [XR, PB, 0], [XR, PB, 1.5], [XL, PB, 1.5], 'concreto', CREMA2);

  // facade skin, leaving real window recesses
  const machones = (y0, y1, xs, fin, mat, col) => {
    let x = XL;
    for (const c of xs) { caja(x, c[0], y0, y1, 0, 0.3, mat, col); x = c[1]; }
    caja(x, fin, y0, y1, 0, 0.3, mat, col);
  };
  caja(XL, XR, PB, 5.9, 0, 0.3, 'concreto', CREMA);
  machones(5.9, 6.4, cols, XR, 'concreto', CREMA);
  machones(6.4, 8.05, cols, XR, 'ladrillo', LAD);
  caja(XL, XR, 8.05, 9.6, 0, 0.3, 'ladrillo', LAD);
  machones(9.6, 11.8, cols, XR, 'ladrillo', LAD);
  caja(XL, XR, 11.8, 13.3, 0, 0.3, 'ladrillo', LAD);
  machones(13.3, 15.5, cols, XR, 'ladrillo', LAD);
  caja(XL, XR, 15.5, 16.8, 0, 0.3, 'ladrillo', LAD);
  machones(16.8, 19.05, cols.slice(0, 4), XT, 'ladrillo', LAD);
  caja(XL, XT, 19.05, H, 0, 0.3, 'ladrillo', LAD);
  // mouldings
  caja(XL, XR, 12.3, 12.8, -0.07, 0.1, 'concreto', 0xb99a78);
  caja(XL, XR, PB, 4.85, -0.08, 0.1, 'concreto', CREMA);
  caja(XL, XT, 19.75, 19.9, -0.06, 0.1, 'ladrillo', LAD2);
  caja(XL, XT, H, 20.65, -0.1, 0.35, 'ladrillo', LAD2);

  filas.forEach((f, j) => cols.forEach((c, i) => {
    if (j === 3 && i > 3) return;
    ventana('frente', c[0], c[1], f[0], f[1], 0.3, opt);
    caja(c[0], c[1], f[0], f[0] + 0.06, -0.04, 0.3, 'concreto', 0x8d5a45);
  }));

  // ---------- GROUND FLOOR ----------
  const pil = [[XL, 0.8], [3.7, 5.0], [8.25, 9.6], [12.85, 14.2], [17.5, 18.8], [22.1, 23.4], [26.25, XR]];
  for (const p of pil) {
    caja(p[0], p[1], 0, PB, 0, 1.5, 'concreto', CREMA);
    caja(p[0], p[1], 0, 0.5, -0.05, 0.2, 'concreto', CREMA2);
  }
  for (let i = 0; i < 6; i++) {
    const a = pil[i][1], b = pil[i + 1][0];
    const azul = i === 1 || i === 2;
    pano('frente', a, b, 3.5, PB, 1.47, 'liso', azul ? 0x28365a : OSC);
    ventana('frente', a + 0.05, b - 0.05, 0.25, 3.45, 1.5,
      { vidrio: 0x303a42, marco: azul ? 0x28365a : MARCO, grosor: 0.1, nx: 3, ny: 1 });
    pano('frente', a, b, 0, 0.25, 1.46, 'concreto', 0x6f675e);
    if (i === 3) {
      // main entrance
      pano('frente', a + 0.95, b - 0.95, 0.05, 2.5, 1.42, 'vidrio', 0x20282e);
      caja(a + 0.85, b - 0.85, 2.5, 2.65, 1.2, 1.5, 'metal', 0x4a4a4a);
    }
  }
  // the shop name is not legible in the photos: generic lettering
  aviso('frente', 23.8, 25.9, 3.7, 4.3, 1.44, 'BANCO', { fondo: 0x25262c, tinta: 0xf2f2f2 });
  aviso('frente', 9.9, 12.5, 3.7, 4.3, 1.44, 'BANCO', { fondo: 0x28365a, tinta: 0xf2f2f2 });

  // ---------- CORNER TERRACE WITH RED AWNING ----------
  techo(XT, XR, 0.3, 4, 16.83, 'concreto', 0x94694f);
  caja(XT, XR, 16.8, 17.6, 0, 0.3, 'ladrillo', LAD);
  caja(XR - 0.3, XR, 16.8, 17.6, 0.3, 4, 'ladrillo', LAD);
  caja(XT, XR, 17.6, 17.72, -0.06, 0.34, 'ladrillo', LAD2);
  ventana('frente', 20.0, 26.2, 16.9, 19.4, 4, { vidrio: VID, marco: MARCO, nx: 5, ny: 1 });
  cuad([19.4, 18.7, 0.4], [26.8, 18.7, 0.4], [26.8, 20.1, 4], [19.4, 20.1, 4], 'liso', ROJO);
  cuad([19.4, 18.4, 0.4], [26.8, 18.4, 0.4], [26.8, 18.7, 0.4], [19.4, 18.7, 0.4], 'liso', 0x68182a);
  for (let i = 0; i < 4; i++) {
    const x = 19.4 + i * 2.44;
    caja(x, x + 0.08, 16.8, 18.72, 0.4, 0.48, 'metal', 0x4b2a2c);
  }

  // ---------- REAR BLOCKS (following the lot, with light wells) ----------
  caja(XL, 24.3, 0, H, 8.5, 16.7, 'ladrillo', LAD);
  caja(4.9, 19.7, 0, H, 16.7, 22.4, 'ladrillo', LAD);
  caja(XL + 0.05, 24.3, 0, H, 22.4, 30.6, 'ladrillo', LAD);
  caja(XL + 0.05, 26.85, 0, H, 30.6, 38.9, 'ladrillo', LAD);
  // oblique light-well walls and their roof wedges
  const cuna = (A, B, C) => {
    cuad([A[0], 0, A[1]], [B[0], 0, B[1]], [B[0], H, B[1]], [A[0], H, A[1]], 'ladrillo', LAD);
    const M = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
    cuad([A[0], H, A[1]], [B[0], H, B[1]], [C[0], H, C[1]], [M[0], H, M[1]], 'concreto', GRIS);
  };
  cuna([0.15, 16.7], [4.9, 17.9], [4.9, 16.7]);
  cuna([24.3, 16.7], [19.7, 17.7], [19.7, 16.7]);
  cuna([0.15, 22.4], [4.9, 17.9], [4.9, 22.4]);
  cuna([24.3, 22.4], [19.7, 17.8], [19.7, 22.4]);

  // ---------- ROOFS AND PARAPETS ----------
  techo(XL, XR, 0.35, 8.5, H + 0.02 - 0.0, 'concreto', GRIS) === undefined;
  techo(XL, 24.3, 8.5, 16.7, H + 0.02, 'concreto', GRIS);
  techo(4.9, 19.7, 16.7, 22.4, H + 0.02, 'concreto', GRIS);
  techo(0.15, 24.3, 22.4, 30.6, H + 0.02, 'concreto', GRIS);
  techo(0.15, 26.85, 30.6, 38.9, H + 0.02, 'concreto', GRIS);
  const pret = (x0, x1, z0, z1) => caja(x0, x1, H, H + 0.5, z0, z1, 'ladrillo', LAD2);
  pret(XL, 0.35, 0.35, 16.7);
  pret(24.05, 24.3, 8.5, 16.7);
  pret(0.15, 0.4, 22.4, 38.9);
  pret(24.05, 24.3, 22.4, 30.6);
  pret(26.6, 26.85, 30.6, 38.9);
  pret(24.3, 26.6, 30.6, 30.85);
  pret(0.4, 26.6, 38.65, 38.9);

  // stepped upper volumes behind the facade
  caja(9.5, 16.6, H, 22.3, 4, 15, 'ladrillo', LAD);
  techo(9.5, 16.6, 4, 15, 22.32, 'concreto', GRIS);
  caja(9.4, 16.6, 22.15, 22.4, 3.9, 4.15, 'ladrillo', LAD2);
  caja(16.6, 23.7, H, 24.4, 5, 15.5, 'ladrillo', LAD);
  techo(16.6, 23.7, 5, 15.5, 24.42, 'concreto', GRIS);
  caja(16.5, 23.7, 24.2, 24.5, 4.9, 5.15, 'ladrillo', LAD2);
  caja(16.55, 23.7, 23.1, 23.25, 4.94, 5.1, 'ladrillo', LAD2);
  caja(23.7, XR, H, 25.3, 4.6, 8.5, 'ladrillo', LAD);
  techo(23.7, XR, 4.6, 8.5, 25.32, 'concreto', GRIS);
  caja(23.6, XR, 25.15, 25.4, 4.5, 4.75, 'ladrillo', LAD2);
  ventana('frente', 24.6, 26.0, 21.1, 22.3, 4.6, { vidrio: VID, marco: MARCO, nx: 2 });
  rejilla(17.2, 23.2, 21.1, 22.6, 3, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 5, { vidrio: VID, marco: MARCO, nx: 2 }), { margenX: 0.4, margenY: 0 });
  // rear lift housing and roof equipment
  caja(9, 15, H, 23, 25, 30, 'ladrillo', LAD);
  techo(9, 15, 25, 30, 23.02, 'concreto', GRIS);
  caja(18, 20.4, H, 21.8, 26, 28.2, 'metal', 0xa5a7a8);
  caja(17.4, 19.6, 24.4, 25.1, 7, 9, 'metal', 0x8d8f90);
  // antennas
  const antenas = [[11, 22.3, 26.2, 5], [12.6, 22.3, 25.7, 6], [15.2, 22.3, 26.6, 5.5], [17, 24.4, 27, 6], [18.3, 24.4, 27.4, 6]];
  for (const a of antenas) caja(a[0], a[0] + 0.07, a[1], a[2], a[3], a[3] + 0.07, 'metal', 0x55585b);

  // ---------- RIGHT SIDE ----------
  pano('der', 0, 8.5, PB, 6.4, XR + 0.02, 'concreto', CREMA);
  pano('der', 0, 8.5, 12.3, 12.8, XR + 0.03, 'concreto', 0xb99a78);
  filas.forEach((f, j) => {
    const zs = j === 3 ? [[5.6, 7.3]] : [[1.5, 3.2], [5.2, 6.9]];
    for (const z of zs) ventana('der', z[0], z[1], f[0] + (j ? 0 : 0.6), f[1], XR + 0.02, opt);
  });
  ventana('der', 2.4, 4.6, 0.5, 3.4, XR, { vidrio: 0x303a42, marco: MARCO, nx: 2 });
  ventana('der', 5.4, 7.6, 0.5, 3.4, XR, { vidrio: 0x303a42, marco: MARCO, nx: 2 });
  const lat = { vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.05, nx: 2 };
  for (const f of filas) {
    for (const z of [10, 13.4, 24, 27.4]) ventana('der', z, z + 1.8, f[0], f[1], 24.3, lat);
    for (const z of [32.4, 35.6]) ventana('der', z, z + 1.8, f[0], f[1], 26.85, lat);
  }
  pano('der', 8.5, 16.7, 0, PB, 24.32, 'concreto', CREMA2);
  pano('der', 22.4, 30.6, 0, PB, 24.32, 'concreto', CREMA2);
  pano('der', 30.6, 38.9, 0, PB, 26.87, 'concreto', CREMA2);

  // ---------- LEFT SIDE (mostly blank brick) ----------
  pano('izq', 0, 8.5, PB, 6.4, XL - 0.02, 'concreto', CREMA);
  pano('izq', 0, 16.7, 12.3, 12.8, XL - 0.03, 'concreto', 0xb99a78);
  pano('izq', 8.5, 16.7, 0, PB, XL - 0.02, 'concreto', CREMA2);
  pano('izq', 22.4, 38.9, 0, PB, 0.13, 'concreto', CREMA2);
  for (const f of filas) {
    for (const z of [10.4, 13.6]) ventana('izq', z, z + 1.6, f[0], f[1], XL, lat);
    for (const z of [25, 29, 33]) ventana('izq', z, z + 1.6, f[0], f[1], 0.15, lat);
  }

  // ---------- BACK ----------
  pano('fondo', 0.15, 26.85, 0, PB, 38.92, 'concreto', CREMA2);
  pano('fondo', 0.15, 26.85, 12.3, 12.8, 38.93, 'concreto', 0xb99a78);
  for (const f of filas) for (const c of cols) ventana('fondo', c[0], c[1], f[0], f[1], 38.9, opt);
  for (const x of [3, 11.8, 20.6]) ventana('fondo', x, x + 3, 0.4, 3.2, 38.93, { vidrio: 0x303a42, marco: MARCO, nx: 3 });
}
