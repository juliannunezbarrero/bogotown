export const medidas = { ancho: 21.3, fondo: 7.4, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x222326, NEGRO2 = 0x2c2d31, BLANCO = 0xdcdde0, ROJO = 0xc4281f, GRIS = 0xb9bbbd;
  const AZUL = 0x1d2438, VID = 0x2b3238, MURO = 0x9b9a95;
  const XL = 3.95, XR = 21.24, W = 0.3, ZB = 7.2, ZR = 3.42;

  // ---------- main volume (ground floor with recessed entrance, upper floor) ----------
  caja(XL, 6.9, 0, 3.1, W, ZR, 'liso', NEGRO);
  caja(6.9, 8.3, 0, 3.1, 1.2, ZR, 'liso', NEGRO2);
  caja(8.3, XR, 0, 3.1, W, ZR, 'liso', NEGRO);
  caja(XL, XR, 3.1, 7.3, W, ZR, 'liso', NEGRO);
  caja(XL, 15.4, 0, 7.3, ZR, ZB, 'concreto', MURO);
  caja(15.4, 16.72, 0, 7.3, 4.15, ZB, 'concreto', MURO);

  // ---------- sloping roof hidden behind the tall front parapet ----------
  const yr = z => 8.8 - 0.2 * (z - W);
  const ROOF = 0x85888a;
  inclinado(XL, XR, yr(W), W, yr(ZR), ZR, 'metal', ROOF);
  inclinado(XL, 15.4, yr(ZR), ZR, yr(ZB), ZB, 'metal', ROOF);
  inclinado(15.4, 16.72, yr(4.15), 4.15, yr(ZB), ZB, 'metal', ROOF);
  const lado = (x, za, zb, c) => cuad([x, 7.3, za], [x, 7.3, zb], [x, yr(zb), zb], [x, yr(za), za], 'liso', c);
  lado(XL, W, ZB, NEGRO);
  lado(XR, W, ZR, NEGRO);
  lado(15.4, ZR, 4.15, MURO);
  lado(16.72, 4.15, ZB, MURO);
  pano('fondo', 15.4, XR, 7.3, yr(ZR), ZR, 'concreto', MURO);
  pano('fondo', XL, 16.72, 7.3, yr(ZB), ZB, 'concreto', MURO);
  pano('frente', 15.4, 16.72, 7.3, yr(4.15), 4.15, 'concreto', MURO);
  for (let x = XL + 1.2; x < XR - 0.3; x += 1.2) {
    const ze = x < 15.4 ? ZB : ZR;
    cuad([x, yr(W) + 0.02, W], [x + 0.06, yr(W) + 0.02, W], [x + 0.06, yr(ze) + 0.02, ze], [x, yr(ze) + 0.02, ze], 'metal', 0x6f7275);
  }

  // ---------- fascia / parapet ----------
  const F = -0.25, y0 = 7.45, y1 = 9.35;
  caja(XL, XR, 7.3, 9.35, F, W, 'liso', NEGRO);
  caja(XL, XR, 9.35, 9.4, F - 0.03, W + 0.03, 'metal', 0x3a3b3f);
  const zP = F - 0.02;
  cuad([10.5, y0, zP], [19.95, y0, zP], [19.95, y1, zP], [9.6, y1, zP], 'liso', BLANCO);
  cuad([10.36, y0, zP - 0.01], [10.52, y0, zP - 0.01], [9.62, y1, zP - 0.01], [9.46, y1, zP - 0.01], 'liso', ROJO);
  caja(10.4, 19.95, 7.3, 7.45, F - 0.06, F, 'liso', ROJO);
  for (const x of [11.7, 13.05, 14.4, 15.8, 17.2, 18.6])
    pano('frente', x, x + 0.025, y0, y1, zP - 0.008, 'liso', 0xa9abaf);

  // slanted TVS lettering made of strokes
  const letras = (X, Y, w, h, z, c) => {
    const lw = w / 3.3;
    const q = (o, a) => cuad(...a.map(([u, v]) => [X + (o + u) * lw + v * h * 0.22, Y + v * h, z]), 'liso', c);
    q(0, [[0, 0.76], [1, 0.76], [1, 1], [0, 1]]);
    q(0, [[0.34, 0], [0.66, 0], [0.66, 0.77], [0.34, 0.77]]);
    q(1.05, [[0.34, 0], [0.62, 0], [0.32, 1], [0, 1]]);
    q(1.05, [[0.36, 0], [0.66, 0], [1.02, 1], [0.72, 1]]);
    q(2.2, [[0, 0], [0.95, 0], [0.95, 0.22], [0, 0.22]]);
    q(2.2, [[0.66, 0.2], [0.95, 0.2], [0.95, 0.6], [0.66, 0.6]]);
    q(2.2, [[0, 0.39], [0.95, 0.39], [0.95, 0.61], [0, 0.61]]);
    q(2.2, [[0, 0.4], [0.3, 0.4], [0.3, 0.8], [0, 0.8]]);
    q(2.2, [[0, 0.78], [0.95, 0.78], [0.95, 1], [0, 1]]);
  };
  letras(14.04, 7.87, 2.4, 1.02, zP - 0.02, 0x8b8e96);
  letras(14.0, 7.9, 2.4, 1.02, zP - 0.05, AZUL);

  // red galloping horse
  const caballo = (X, Y, s, z) => {
    const q = a => cuad(...a.map(([u, v]) => [X + u * s, Y + v * s, z]), 'liso', ROJO);
    q([[0.45, 0.42], [1.35, 0.45], [1.45, 0.75], [0.5, 0.68]]);
    q([[1.2, 0.5], [1.48, 0.55], [1.72, 0.95], [1.42, 0.98]]);
    q([[1.45, 0.98], [1.7, 0.95], [1.98, 0.72], [1.88, 0.66]]);
    q([[0.0, 0.62], [0.05, 0.5], [0.52, 0.55], [0.5, 0.68]]);
    q([[0.45, 0.45], [0.72, 0.42], [0.4, 0.18], [0.28, 0.24]]);
    q([[0.28, 0.24], [0.4, 0.18], [0.08, 0.0], [0.0, 0.06]]);
    q([[1.2, 0.48], [1.42, 0.56], [1.85, 0.36], [1.75, 0.28]]);
    q([[1.75, 0.28], [1.85, 0.36], [2.1, 0.14], [2.0, 0.08]]);
  };
  caballo(16.95, 7.95, 0.95, zP - 0.04);

  // Auteco logo: white peaks and name
  const auteco = (cx, yb, s, z) => {
    cuad([cx - 0.75 * s, yb, z], [cx - 0.12 * s, yb, z], [cx + 0.2 * s, yb + 0.4 * s, z], [cx - 0.1 * s, yb + 0.72 * s, z], 'liso', 0xf0f0f0);
    cuad([cx + 0.1 * s, yb, z], [cx + 0.8 * s, yb, z], [cx + 0.42 * s, yb + 0.42 * s, z], [cx + 0.3 * s, yb + 0.36 * s, z], 'liso', 0xf0f0f0);
  };
  auteco(6.9, 8.4, 0.95, zP);
  aviso('frente', 5.6, 8.2, 7.6, 8.32, zP, 'auteco', {fondo: NEGRO, tinta: 0xf4f4f4});

  // ---------- structural frame of the facade ----------
  caja(XL, 4.45, 0, 7.3, 0, W, 'liso', NEGRO);
  caja(12.6, 13.3, 0, 7.3, -0.12, W, 'liso', NEGRO);
  caja(20.6, XR, 0, 7.3, -0.12, W, 'liso', NEGRO);
  caja(4.45, 12.6, 3.1, 3.85, -0.05, W, 'liso', NEGRO);
  caja(13.3, 20.6, 3.1, 3.85, -0.05, W, 'liso', NEGRO);
  caja(4.45, 12.6, 5.25, 5.45, -0.08, W, 'liso', GRIS);
  caja(13.3, 20.6, 5.25, 5.45, -0.08, W, 'liso', GRIS);
  caja(8.5, 8.75, 3.85, 7.3, 0.05, W, 'liso', GRIS);

  // ---------- upper floor, left bay: posters ----------
  caja(4.45, 8.5, 5.45, 7.3, 0.12, W, 'liso', NEGRO2);
  aviso('frente', 4.75, 8.2, 6.15, 6.6, 0.1, 'LA MARCA DE MOVILIDAD', {fondo: NEGRO2, tinta: 0xd8d8d8});
  caja(4.45, 8.5, 3.85, 5.25, 0.12, W, 'liso', 0x14363c);
  pano('frente', 4.5, 6.6, 3.9, 5.2, 0.1, 'liso', 0x1f9aa0);
  cuad([4.5, 4.75, 0.09], [6.3, 4.95, 0.09], [6.5, 5.15, 0.09], [4.5, 5.1, 0.09], 'liso', 0xd9572b);
  cuad([5.1, 4.2, 0.09], [6.3, 4.2, 0.09], [6.1, 4.55, 0.09], [5.4, 4.65, 0.09], 'liso', 0x17262b);
  aviso('frente', 6.65, 8.4, 4.6, 5.05, 0.1, 'MUÉVETE A LA NUEVA', {fondo: 0x14363c, tinta: 0xffffff});
  aviso('frente', 6.65, 8.4, 4.15, 4.58, 0.1, 'GENERACIÓN', {fondo: 0x14363c, tinta: 0xffffff});

  // ---------- upper floor, second bay: green poster above glass ----------
  caja(8.75, 12.6, 5.45, 7.3, 0.12, W, 'liso', 0x2f5a48);
  const verdes = [0x7fa893, 0x1d3a30, 0x9dbba4, 0x3f7a5d, 0x18302a, 0x86a98f];
  for (let i = 0; i < 6; i++) {
    const a = 8.85 + i * 0.58;
    cuad([a + 0.3, 5.5, 0.1], [a + 0.72, 5.5, 0.1], [a + 0.36, 7.25, 0.1], [a, 7.25, 0.1], 'liso', verdes[i]);
  }
  ventana('frente', 8.75, 12.6, 3.85, 5.25, W, {vidrio: VID, marco: 0x3a3c40, nx: 3, ny: 1});

  // ---------- upper floor, right half: large glazing ----------
  ventana('frente', 13.3, 20.6, 5.45, 7.3, W, {vidrio: 0x23282e, marco: NEGRO, nx: 6, ny: 1});
  ventana('frente', 13.3, 17.15, 3.85, 5.25, W, {vidrio: VID, marco: 0x3a3c40, nx: 3, ny: 1});
  caja(17.15, 17.55, 3.85, 5.25, 0.12, W, 'liso', 0xd4552a);
  caja(17.55, 17.75, 3.85, 5.25, 0.05, W, 'liso', BLANCO);
  ventana('frente', 17.75, 20.6, 3.85, 5.25, W, {vidrio: VID, marco: 0x3a3c40, nx: 2, ny: 1});

  // ---------- long promotional sign over the ground floor ----------
  caja(5.2, 12.2, 3.17, 3.78, -0.15, -0.05, 'liso', 0xe9e9ea);
  aviso('frente', 5.2, 6.6, 3.19, 3.76, -0.17, 'XTREME', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 6.7, 8.2, 3.24, 3.7, -0.17, 'ESTRENAR', {fondo: 0xe9e9ea, tinta: 0x303036});
  aviso('frente', 8.3, 11.0, 3.48, 3.76, -0.17, 'TU PRÓXIMA MOTO ESTÁ AQUÍ', {fondo: 0xe9e9ea, tinta: ROJO});
  aviso('frente', 8.9, 10.4, 3.19, 3.47, -0.17, '$6.999.999', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 11.05, 12.2, 3.19, 3.76, -0.17, '320 915 4377', {fondo: ROJO, tinta: 0xffffff});

  // ---------- ground floor, left bays ----------
  ventana('frente', 4.45, 6.7, 0.12, 3.1, W, {vidrio: VID, marco: 0x4a4c50, nx: 2, ny: 1});
  // round red stickers approximated by octagons
  const disco = (cx, cy, r, z, c) => {
    const p = [];
    for (let i = 0; i < 8; i++) p.push([cx + r * Math.cos((i + 0.5) * Math.PI / 4), cy + r * Math.sin((i + 0.5) * Math.PI / 4), z]);
    cuad(p[0], p[1], p[2], p[3], 'liso', c);
    cuad(p[0], p[3], p[4], p[7], 'liso', c);
    cuad(p[4], p[5], p[6], p[7], 'liso', c);
  };
  disco(4.95, 2.1, 0.38, 0.22, ROJO);
  aviso('frente', 4.62, 5.28, 1.45, 1.7, 0.21, 'CRÉDITO', {fondo: 0xf0f0f0, tinta: ROJO});
  caja(6.7, 6.9, 0, 3.1, 0, W, 'liso', BLANCO);
  aviso('frente', 6.35, 6.68, 1.3, 2.0, 0.2, 'TVS', {fondo: 0xf0f0f0, tinta: ROJO});

  // recessed entrance
  techo(6.9, 8.3, 0, 1.2, 0.06, 'concreto', 0x8f8d88);
  caja(6.9, 8.3, 0, 0.05, 0, 1.2, 'concreto', 0x8f8d88);
  ventana('frente', 6.95, 8.25, 0.06, 2.95, 1.2, {vidrio: 0x20262e, marco: 0x55585c, nx: 2, ny: 1});
  aviso('frente', 7.15, 7.85, 1.45, 2.5, 1.12, 'BIENVENIDO', {fondo: 0x1c2a4a, tinta: 0xdfe6f2});
  caja(8.3, 8.8, 0, 3.1, -0.03, W, 'liso', NEGRO);
  caja(8.62, 8.75, 0, 3.1, -0.07, -0.03, 'liso', BLANCO);
  aviso('frente', 8.34, 8.6, 1.35, 2.0, -0.05, 'TVS', {fondo: 0xeeeeee, tinta: ROJO});

  // second bay shop window
  ventana('frente', 8.8, 12.6, 0.12, 3.1, W, {vidrio: VID, marco: 0x4a4c50, nx: 3, ny: 1});
  const cinco = (a, b, z, c) => {
    aviso('frente', a, b, 2.15, 2.8, z, '5', {fondo: c, tinta: 0xffffff});
    aviso('frente', a, b, 1.6, 2.15, z, 'SIN', {fondo: c, tinta: 0xffffff});
  };
  cinco(8.88, 9.3, 0.2, 0x4a3f96);
  disco(12.2, 2.0, 0.26, 0.22, 0x3f6f62);

  // right half shop windows with white posts
  ventana('frente', 13.3, 17.4, 0.12, 3.1, W, {vidrio: 0x353d42, marco: 0x4a4c50, nx: 3, ny: 1});
  caja(17.4, 17.6, 0, 3.1, 0, W, 'liso', BLANCO);
  ventana('frente', 17.6, 18.65, 0.05, 3.1, W, {vidrio: 0x262c31, marco: 0x4a4c50, nx: 2, ny: 1});
  caja(18.65, 18.85, 0, 3.1, 0, W, 'liso', BLANCO);
  ventana('frente', 18.85, 20.6, 0.12, 3.1, W, {vidrio: 0x353d42, marco: 0x4a4c50, nx: 2, ny: 1});
  cinco(13.33, 13.75, 0.2, 0x2456a8);
  // masonry kerb under the shop windows
  caja(4.45, 6.7, 0, 0.12, 0.1, W, 'concreto', 0x4a4a4c);
  caja(8.8, 12.6, 0, 0.12, 0.1, W, 'concreto', 0x4a4a4c);
  caja(13.3, 17.4, 0, 0.12, 0.1, W, 'concreto', 0x4a4a4c);
  caja(18.85, 20.6, 0, 0.12, 0.1, W, 'concreto', 0x4a4a4c);

  // ---------- lower, set-back left wing with its own small fascia ----------
  caja(0.05, XL, 0, 5.0, 0.8, ZB, 'liso', NEGRO2);
  techo(0.05, XL, 0.8, ZB, 5.01, 'concreto', 0x77787a);
  caja(0.05, XL, 3.7, 5.15, 0.65, 0.9, 'liso', NEGRO);
  caja(0.05, 0.2, 5.0, 5.15, 0.9, ZB, 'liso', NEGRO);
  caja(0.2, XL, 5.0, 5.15, ZB - 0.15, ZB, 'liso', NEGRO);
  cuad([2.05, 3.78, 0.63], [3.9, 3.78, 0.63], [3.9, 5.08, 0.63], [1.8, 5.08, 0.63], 'liso', BLANCO);
  cuad([1.98, 3.78, 0.62], [2.06, 3.78, 0.62], [1.81, 5.08, 0.62], [1.73, 5.08, 0.62], 'liso', ROJO);
  letras(2.25, 4.15, 1.15, 0.52, 0.61, AZUL);
  auteco(0.98, 4.5, 0.5, 0.63);
  aviso('frente', 0.35, 1.65, 4.05, 4.42, 0.63, 'auteco', {fondo: NEGRO, tinta: 0xf4f4f4});
  aviso('frente', 0.4, 1.9, 2.85, 3.2, 0.78, 'LA MARCA', {fondo: NEGRO2, tinta: 0xe4e4e4});
  aviso('frente', 0.4, 1.9, 2.45, 2.8, 0.78, 'DE MOVILIDAD', {fondo: NEGRO2, tinta: 0xe4e4e4});
  pano('frente', 2.2, 3.5, 1.4, 3.45, 0.77, 'liso', 0x1c6fae);
  cuad([2.35, 1.95, 0.75], [3.3, 1.95, 0.75], [3.2, 2.5, 0.75], [2.6, 2.75, 0.75], 'liso', 0x12263f);
  disco(2.55, 1.98, 0.22, 0.74, 0x0d1522);
  disco(3.12, 1.98, 0.22, 0.74, 0x0d1522);
  aviso('frente', 2.25, 3.45, 3.05, 3.4, 0.75, 'TVS', {fondo: 0x1c6fae, tinta: 0xffffff});
  for (const x of [1.98, 3.7]) pano('frente', x, x + 0.03, 0, 3.7, 0.785, 'liso', 0x17181a);

  // ---------- right side: dark party wall with hanging poster ----------
  aviso('der', 1.3, 2.9, 6.3, 6.9, XR + 0.03, 'auteco', {fondo: 0x5f8a6c, tinta: 0xffffff});
  pano('der', 1.3, 2.9, 4.3, 6.3, XR + 0.03, 'liso', 0x8fae93);
  for (const y of [2.4, 4.0]) pano('der', W, ZR, y, y + 0.03, XR + 0.015, 'liso', 0x151618);

  // ---------- back ----------
  rejilla(4.6, 16.2, 4.4, 6.2, 5, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: 0x3a444b, marco: 0x5b5d60, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0.2});
  caja(13.4, 14.5, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x4b4e52);
  pano('fondo', XL, 16.72, 3.3, 3.5, ZB + 0.02, 'concreto', 0x7f7e7a);
  ventana('fondo', 17.8, 19.8, 4.6, 5.8, ZR, {vidrio: 0x3a444b, marco: 0x5b5d60, nx: 2, ny: 1, saliente: 0.04});
}
