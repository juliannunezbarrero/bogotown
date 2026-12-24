export const medidas = { ancho: 11.2, fondo: 31.8, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2725, HIERRO = 0x3a3431, VID = 0x46555a, VIDOSC = 0x2c3638;
  const CREMA = 0xd3c8ac, CREMA2 = 0xc2b799, GRIS = 0x8f8a80, BLANCO = 0xd9d8d2;
  const XL = 0.65, XR = 11.05, ZF = 0.5, ZB = 6.0;

  // ---------- Rear cream building (3 storeys) ----------
  const H = 8.0, zc = 24.9;
  caja(XL, 11.1, 0, H, ZB, zc, 'concreto', CREMA);
  // oblique back end following the lot
  const zBack = x => 25.2 + (x - XL) * (6.4 / 10.45);
  cuad([XL, 0, 25.2], [11.1, 0, 31.6], [11.1, H, 31.6], [XL, H, 25.2], 'concreto', CREMA2);
  cuad([11.1, 0, zc], [11.1, 0, 31.6], [11.1, H, 31.6], [11.1, H, zc], 'concreto', CREMA2);
  cuad([XL, 0, zc], [XL, 0, 25.2], [XL, H, 25.2], [XL, H, zc], 'concreto', CREMA2);
  cuad([XL, H, zc], [11.1, H, zc], [11.1, H, 31.6], [XL, H, 25.2], 'concreto', 0x77746e);
  techo(XL + 0.2, 10.9, ZB + 0.2, zc, H + 0.02, 'concreto', 0x77746e);
  // parapets
  caja(XL, 11.1, H, 8.25, ZB, ZB + 0.2, 'concreto', CREMA);
  caja(XL, XL + 0.2, H, 8.25, ZB + 0.2, zc, 'concreto', CREMA);
  caja(10.9, 11.1, H, 8.25, ZB + 0.2, zc, 'concreto', CREMA);
  cuad([10.95, H, zc], [10.95, H, 31.5], [10.95, 8.25, 31.5], [10.95, 8.25, zc], 'concreto', CREMA);
  cuad([XL, H, 25.18], [11.1, H, 31.58], [11.1, 8.25, 31.58], [XL, 8.25, 25.18], 'concreto', CREMA);
  caja(XL, 11.12, 8.25, 8.31, ZB - 0.07, ZB + 0.24, 'concreto', 0xaaa189);
  // upper front windows: curtains, clear, louvres
  const wy0 = 6.5, wy1 = 7.62;
  ventana('frente', 1.0, 3.95, wy0, wy1, ZB, {vidrio: 0x9aa4a6, marco: 0x4d4a45, nx: 4});
  ventana('frente', 4.4, 7.3, wy0, wy1, ZB, {vidrio: 0x55636a, marco: 0x4d4a45, nx: 3});
  ventana('frente', 7.75, 10.65, wy0, wy1, ZB, {vidrio: 0x7d8784, marco: 0x4d4a45, nx: 2});
  for (let i = 1; i < 8; i++) {
    const y = wy0 + 0.05 + i * 0.128;
    caja(7.82, 10.58, y, y + 0.035, ZB - 0.05, ZB, 'metal', 0xb4b7b0);
  }
  for (const a of [1.0, 4.4, 7.75])
    caja(a - 0.05, a + 2.97, wy0 - 0.08, wy0, ZB - 0.1, ZB, 'concreto', 0xb0a68c);
  // back windows on the oblique wall
  for (let f = 0; f < 3; f++) for (let i = 0; i < 3; i++) {
    const a = 1.5 + i * 3.3, b = a + 2.2, y0 = 1.0 + f * 2.65, y1 = y0 + 1.25;
    const q = (x0, x1, ya, yb, d, m, c) => cuad(
      [x0, ya, zBack(x0) + d], [x1, ya, zBack(x1) + d],
      [x1, yb, zBack(x1) + d], [x0, yb, zBack(x0) + d], m, c);
    q(a - 0.07, b + 0.07, y0 - 0.07, y1 + 0.07, 0.02, 'metal', 0x4d4a45);
    q(a, a + 1.07, y0, y1, 0.04, 'vidrio', 0x5d6b70);
    q(a + 1.13, b, y0, y1, 0.04, 'vidrio', 0x5d6b70);
  }
  // roof skylights
  for (const z of [10, 15, 20]) {
    caja(4.2, 7.4, H, 8.4, z, z + 1.8, 'metal', 0x8a8d8c);
    techo(4.3, 7.3, z + 0.1, z + 1.7, 8.42, 'vidrio', 0x8fa0a5);
  }

  // ---------- Front glass box (2 storeys) ----------
  caja(XL, XR, 2.4, 5.95, ZF, ZB, 'liso', NEGRO);
  caja(XL, XR, 0, 2.4, 1.7, ZB, 'liso', NEGRO);
  caja(3.5, 8.15, 0, 2.4, ZF, 1.7, 'liso', NEGRO);
  caja(XL, XR, 0, 0.1, ZF - 0.05, 1.7, 'ladrillo', 0x9a5a48);
  // roof and dark fascia
  caja(XL, 11.12, 5.9, 6.05, ZF - 0.12, ZB, 'metal', HIERRO);
  techo(XL + 0.1, XR - 0.05, ZF, ZB, 6.07, 'metal', 0x5b5a57);
  // left party wall and concrete pilaster
  caja(0.62, 0.7, 0, 5.9, 0.7, ZB, 'concreto', GRIS);
  caja(0.61, 0.95, 0, 5.9, 0.41, 0.75, 'concreto', 0xa09888);

  // Upper storey: ten bays with a high transom
  const n = 10, x0 = 0.98, bw = (XR - 0.03 - x0) / n;
  for (let i = 0; i < n; i++) {
    const a = x0 + i * bw + 0.03, b = a + bw - 0.06;
    ventana('frente', a, b, 3.2, 5.18, ZF, {vidrio: VID, marco: HIERRO, grosor: 0.05});
    ventana('frente', a, b, 5.24, 5.86, ZF, {vidrio: 0x6b7a7e, marco: HIERRO, grosor: 0.05});
  }
  for (let i = 0; i <= n; i++) {
    const x = Math.min(x0 + i * bw, XR - 0.03);
    caja(x - 0.035, x + 0.035, 2.4, 5.92, ZF - 0.1, ZF, 'metal', HIERRO);
  }
  caja(0.95, XR, 5.17, 5.25, ZF - 0.09, ZF, 'metal', HIERRO);
  caja(0.95, XR, 2.36, 2.46, ZF - 0.1, ZF + 0.05, 'metal', HIERRO);

  // Notices behind the bicycle shop glass
  aviso('frente', 2.1, 2.9, 3.4, 4.3, ZF - 0.04, 'TALLER ESPECIALIZADO', {fondo: 0x6d6860, tinta: 0xd8d2c4});
  const pc = [0xb5402f, 0xd0a83a, 0x7a8f4a, 0xc8c2b0];
  rejilla(1.12, 1.85, 3.5, 5.05, 2, 4, (a, b, c, d, i, j) => {
    pano('frente', a, b, c, d, ZF - 0.03, 'liso', pc[(i * 3 + j) % 4]);
  }, {margenX: 0.04, margenY: 0.05});
  aviso('frente', 3.15, 3.8, 4.5, 4.85, ZF - 0.04, 'ABIERTO', {fondo: 0x2f6b40, tinta: 0xd8e8d0});

  // Ground floor, left: recessed bicycle shop
  for (let i = 0; i < 3; i++)
    ventana('frente', 1.0 + i * 0.83, 1.79 + i * 0.83, 0.12, 2.33, 1.7, {vidrio: VIDOSC, marco: HIERRO, ny: 2});
  for (const x of [1.8, 2.65])
    caja(x - 0.035, x + 0.035, 0, 2.42, ZF, ZF + 0.07, 'metal', HIERRO);
  // Centre: supermarket glazing, yellow rail and offer posters
  const m = 5, sw = 4.55 / m;
  for (let i = 0; i < m; i++) {
    const a = 3.55 + i * sw;
    ventana('frente', a + 0.02, a + sw - 0.02, 0.12, 2.33, ZF, {vidrio: VIDOSC, marco: HIERRO, grosor: 0.05});
    const t = i % 2 ? 0xb8322c : 0x2f7a45;
    aviso('frente', a + 0.14, a + sw - 0.14, 0.4, 1.27, ZF - 0.05, 'OFERTA', {fondo: 0xe4e6de, tinta: t});
    aviso('frente', a + 0.14, a + sw - 0.14, 1.5, 2.27, ZF - 0.05, 'PRECIO BAJO', {fondo: 0xe4e6de, tinta: i % 2 ? 0x2f7a45 : 0xb8322c});
  }
  caja(3.5, 8.15, 1.34, 1.43, ZF - 0.09, ZF, 'metal', 0xc9ac35);
  // Right: recessed stationery entrance behind bars
  ventana('frente', 8.3, 9.55, 0.12, 2.33, 1.7, {vidrio: VIDOSC, marco: HIERRO, nx: 2});
  ventana('frente', 9.65, 10.95, 0.12, 2.33, 1.7, {vidrio: VIDOSC, marco: HIERRO, nx: 2});
  baranda('frente', 8.2, 9.6, 0.1, ZF + 0.06, {alto: 2.3, color: HIERRO, cada: 0.15});
  baranda('der', 0.65, 1.7, 0.1, XR - 0.06, {alto: 2.3, color: HIERRO, cada: 0.15});
  caja(9.6, 9.67, 0, 2.42, ZF, ZF + 0.07, 'metal', HIERRO);
  caja(10.92, XR, 0, 5.95, ZF - 0.08, ZF + 0.12, 'metal', NEGRO);

  // Shop signs
  caja(0.75, 3.45, 2.38, 3.18, 0.28, ZF, 'metal', 0x26397f);
  aviso('frente', 0.75, 3.45, 2.76, 3.18, 0.26, 'BICICLETAS CASTILLA', {fondo: 0x2445a0, tinta: 0xf0d443});
  aviso('frente', 0.75, 3.45, 2.38, 2.76, 0.26, 'MANTENIMIENTO & ACCESORIOS', {fondo: 0x2445a0, tinta: 0xf0f0ea});
  caja(3.65, 7.95, 2.4, 3.18, 0.3, ZF, 'metal', 0xa9a86a);
  aviso('frente', 3.65, 7.35, 2.4, 3.18, 0.28, 'cooratiendas', {fondo: 0xb9bd62, tinta: 0xf3f1cf});
  pano('frente', 7.35, 7.95, 2.4, 3.18, 0.28, 'liso', 0xc79a86);
  caja(8.2, 10.95, 2.4, 3.08, 0.26, ZF, 'metal', 0x25233f);
  aviso('frente', 8.2, 10.95, 2.4, 3.08, 0.24, 'PAPELERIA FOTOCOPIAS', {fondo: 0x2b2950, tinta: 0xf2f2f2});
  caja(8.85, 10.8, 3.1, 3.88, 0.3, ZF, 'metal', 0x8a8a5a);
  aviso('frente', 8.85, 10.8, 3.1, 3.88, 0.28, 'COMIDAS RAPIDAS', {fondo: 0xe3dc9a, tinta: 0xb23a2a});

  // ---------- Right side of the glass box ----------
  const k = 5, s0 = 0.65, dw = (ZB - 0.05 - s0) / k;
  for (let i = 0; i < k; i++) {
    const a = s0 + i * dw + 0.03, b = a + dw - 0.06;
    ventana('der', a, b, 3.2, 5.18, XR, {vidrio: VID, marco: HIERRO, grosor: 0.05});
    ventana('der', a, b, 5.24, 5.86, XR, {vidrio: 0x6b7a7e, marco: HIERRO, grosor: 0.05});
    if (i > 0) {
      const base = i === 1 ? 0.12 : 1.35;
      ventana('der', Math.max(a, 1.75), b, base, 2.35, XR, {vidrio: VIDOSC, marco: HIERRO, grosor: 0.05, nx: 2});
      ventana('der', a, b, 2.45, 3.12, XR, {vidrio: VID, marco: HIERRO, grosor: 0.05});
    }
  }
  for (let i = 1; i <= k; i++) {
    const z = s0 + i * dw;
    caja(XR, XR + 0.08, i < 2 ? 0 : 1.2, 5.92, z - 0.035, z + 0.035, 'metal', HIERRO);
  }
  // white masonry base wall
  caja(XR - 0.02, 11.13, 0, 1.3, s0 + 2 * dw, ZB, 'concreto', BLANCO);
  // side sign and posters
  caja(XR, 11.12, 2.4, 3.08, 0.6, 1.68, 'metal', 0x5b4a78);
  aviso('der', 0.6, 1.68, 2.4, 3.08, 11.135, 'FOTOCOPIAS', {fondo: 0x8f7fa8, tinta: 0xf0eef2});
  aviso('der', 0.8, 1.6, 4.0, 4.9, 11.12, 'IMPRESIONES', {fondo: 0x4b4a5c, tinta: 0xc9c8cf});
  aviso('der', 1.85, 2.7, 4.45, 4.95, 11.12, 'PAPELERIA', {fondo: 0x20211f, tinta: 0xe0d65a});
  aviso('der', 1.85, 2.7, 3.3, 4.45, 11.12, 'FOTOCOPIAS', {fondo: 0x20211f, tinta: 0xe8e8e0});
  aviso('der', 2.9, 3.75, 4.15, 4.95, 11.12, 'COMIDAS', {fondo: 0xb8362a, tinta: 0xf2d84e});
  aviso('der', 2.9, 3.75, 3.3, 4.15, 11.12, 'MENU', {fondo: 0xd8b84a, tinta: 0xa02a20});
}
