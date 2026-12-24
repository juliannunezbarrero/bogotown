export const medidas = { ancho: 8.6, fondo: 23.6, alto: 9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CX = 4.15, CZ = 4.2, R = 4.2, RB = 3.75, XD = 8.35, ZF = 23.5;
  const LADR = 0xa8613f, NEGRO = 0x1c1d1f, BLANCO = 0xe6e6e2, VERDE = 0x7cc62f;
  const BANDA = 0xb9c8c0, VID = 0x7d9690, VIDCLARO = 0xa9c0b8, MARCO = 0xc3cac6;
  const NAVY = 0x262450, GRIS = 0x8d908e, VOSC = 0x35403f;
  const rad = g => g * Math.PI / 180;
  const pt = (g, r, y) => [CX + r * Math.sin(rad(g)), y, CZ - r * Math.cos(rad(g))];
  // curved wall, angle 0 = main street, 90 = side street
  const arco = (r, y0, y1, g0, g1, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = g0 + (g1 - g0) * i / n, b = g0 + (g1 - g0) * (i + 1) / n;
      cuad(pt(a, r, y0), pt(b, r, y0), pt(b, r, y1), pt(a, r, y1), mat, col);
    }
  };
  const anillo = (r0, r1, y, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = 90 * i / n, b = 90 * (i + 1) / n;
      cuad(pt(a, r0, y), pt(a, r1, y), pt(b, r1, y), pt(b, r0, y), mat, col);
    }
  };
  const N = 12;

  // ---------- MASSING ----------
  caja(0, CX, 0, 4.2, 0.45, CZ, 'liso', GRIS);
  caja(0, 7.9, 0, 4.2, CZ, 9, 'liso', GRIS);
  caja(0, XD, 0, 4.2, 9, ZF, 'ladrillo', LADR);
  caja(0, CX, 4.2, 7.9, 0, CZ, 'liso', BANDA);
  caja(0, XD, 4.2, 7.9, CZ, 9, 'liso', BANDA);
  caja(0, 7.5, 4.2, 7.0, 9, 14.5, 'liso', 0x9a9d99);
  caja(0, XD, 7.0, 7.8, 9, 14.5, 'liso', 0x3a3f3d);
  caja(0, XD, 4.2, 7.8, 14.5, ZF, 'ladrillo', LADR);

  // curved corner walls, soffit and top
  arco(RB, 0, 4.2, 0, 90, N, 'liso', GRIS);
  arco(R, 4.2, 7.9, 0, 90, N, 'liso', BANDA);
  anillo(RB - 0.05, R, 4.2, N, 'liso', 0xd4d6d2);
  anillo(3.0, R, 7.9, N, 'concreto', 0xb5b5ae);
  cuad([0, 4.19, 0], [CX, 4.19, 0], [CX, 4.19, 0.5], [0, 4.19, 0.5], 'liso', 0xd4d6d2);
  cuad([7.85, 4.19, CZ], [XD, 4.19, CZ], [XD, 4.19, 9], [7.85, 4.19, 9], 'liso', 0xd4d6d2);

  // ---------- ARCHED WHITE ROOF ----------
  const RV = 3.6, XV = CX + RV, ZV = 9, NV = 16;
  const h = x => 8.95 - 0.75 * (x / XV) * (x / XV);
  const zf = x => x <= CX ? CZ - RV : CZ - Math.sqrt(Math.max(0, RV * RV - (x - CX) * (x - CX)));
  for (let i = 0; i < NV; i++) {
    const a = XV * i / NV, b = XV * (i + 1) / NV;
    cuad([a, 7.85, zf(a)], [b, 7.85, zf(b)], [b, h(b), zf(b)], [a, h(a), zf(a)], 'liso', BLANCO);
    cuad([a, h(a), zf(a)], [b, h(b), zf(b)], [b, h(b), ZV], [a, h(a), ZV], 'metal', 0xdcdedb);
    cuad([a, 7.75, ZV], [b, 7.75, ZV], [b, h(b), ZV], [a, h(a), ZV], 'liso', BLANCO);
  }
  pano('der', CZ, ZV, 7.85, h(XV), XV, 'liso', BLANCO);
  pano('izq', CZ - RV, ZV, 7.85, h(0), 0, 'liso', BLANCO);
  aviso('frente', 0.2, 3.7, 8.2, 8.65, 0.55, '#yoentrenocontigo', {fondo: 0x1f5a3c, tinta: 0xe8f0ea});
  caja(0.2, 3.7, 8.2, 8.65, 0.56, 0.65, 'metal', 0x1f5a3c);

  // ---------- UPPER FLOOR: GLASS SKIN ----------
  // main street
  ventana('frente', 0.05, CX, 4.95, 7.15, 0, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  ventana('frente', 0.05, CX, 7.22, 8.1, 0, {vidrio: VIDCLARO, marco: MARCO, nx: 4});
  caja(0, CX, 7.85, 8.1, 0, 0.06, 'metal', MARCO);
  // corner
  arco(R + 0.02, 4.95, 7.15, 0, 90, N, 'vidrio', VID);
  arco(R + 0.02, 7.22, 8.1, 0, 90, N, 'vidrio', VIDCLARO);
  [4.9, 6.0, 7.15, 8.05].forEach(y => arco(R + 0.05, y, y + 0.07, 0, 90, N, 'metal', MARCO));
  for (let i = 0; i <= 6; i++) {
    const g = Math.min(89, i * 15);
    arco(R + 0.055, 4.9, 8.1, g, g + 1, 1, 'metal', MARCO);
  }
  // side street
  ventana('der', CZ, 9, 4.95, 7.15, XD, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  ventana('der', CZ, 9, 7.22, 8.1, XD, {vidrio: VIDCLARO, marco: MARCO, nx: 4});
  caja(XD - 0.06, XD, 7.85, 8.1, CZ, 9, 'metal', MARCO);
  // floor-edge shadow lines
  caja(0, CX, 4.2, 4.28, -0.05, 0, 'metal', 0x8b9691);
  arco(R + 0.04, 4.2, 4.28, 0, 90, N, 'metal', 0x8b9691);
  caja(XD, XD + 0.05, 4.2, 4.28, CZ, 9, 'metal', 0x8b9691);

  // ---------- BANNERS, UPPER FLOOR ----------
  caja(0.1, 3.55, 5.0, 7.12, -0.12, 0, 'liso', NEGRO);
  aviso('frente', 0.2, 3.45, 6.7, 7.05, -0.14, 'PILATES & WORKOUT', {fondo: NEGRO, tinta: VERDE});
  aviso('frente', 0.2, 3.45, 6.25, 6.7, -0.14, 'EL MEJOR MÉTODO DE', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 0.2, 3.45, 5.8, 6.25, -0.14, 'ENTRENAMIENTO EN', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 0.2, 3.45, 5.35, 5.8, -0.14, '45 MINUTOS', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 0.2, 3.45, 5.05, 5.32, -0.14, 'Agenda tu clase de prueba', {fondo: NEGRO, tinta: 0xb8bdb8});
  aviso('frente', 0.6, 3.6, 4.35, 4.85, -0.03, 'PILATES & WORKOUT', {fondo: BANDA, tinta: 0x4fa52a});

  // big banner wrapping the corner
  const B = R + 0.09;
  arco(B, 4.85, 7.15, 12, 84, 10, 'liso', NEGRO);
  // trainer figure
  arco(B + 0.02, 4.95, 6.2, 17, 25, 2, 'liso', 0xd9dad6);
  arco(B + 0.02, 6.2, 6.4, 14, 37, 4, 'liso', 0xd9dad6);
  arco(B + 0.03, 6.43, 6.85, 19, 23.5, 1, 'liso', 0xb98a6c);
  // lettering bars and green accents
  arco(B + 0.02, 6.72, 6.95, 40, 57, 3, 'liso', VERDE);
  arco(B + 0.02, 6.2, 6.3, 42, 57, 3, 'liso', 0xe4e6e2);
  arco(B + 0.02, 5.95, 6.05, 42, 57, 3, 'liso', 0xe4e6e2);
  arco(B + 0.02, 5.45, 5.7, 30, 57, 4, 'liso', 0xe4e6e2);
  for (let i = 0; i < 4; i++) {
    const g = 27 + i * 3;
    cuad(pt(g, B + 0.03, 4.95), pt(g + 1.5, B + 0.03, 4.95), pt(g + 3, B + 0.03, 5.13), pt(g + 1.5, B + 0.03, 5.13), 'liso', VERDE);
    cuad(pt(g + 1.5, B + 0.03, 5.13), pt(g + 3, B + 0.03, 5.13), pt(g + 1.5, B + 0.03, 5.31), pt(g, B + 0.03, 5.31), 'liso', VERDE);
  }
  // readable end of the banner, on the side street
  caja(7.8, 8.45, 4.85, 7.15, 2.5, 5.6, 'liso', NEGRO);
  aviso('der', 2.55, 5.55, 6.55, 7.05, 8.47, 'PILATES & WORKOUT', {fondo: NEGRO, tinta: VERDE});
  aviso('der', 2.55, 5.55, 6.1, 6.45, 8.47, 'Entrenamiento con resultados', {fondo: NEGRO, tinta: 0xffffff});
  aviso('der', 2.55, 5.55, 5.55, 5.95, 8.47, 'MÁS DE 12 AÑOS DE EXPERIENCIA', {fondo: 0xe4e6e2, tinta: NEGRO});
  aviso('der', 2.55, 5.55, 4.95, 5.4, 8.47, '#YoEntrenoContigo', {fondo: NEGRO, tinta: 0xffffff});

  // ---------- GROUND FLOOR: TA-DA ----------
  caja(0, 4.1, 0, 4.19, 0.12, 0.45, 'liso', NAVY);
  aviso('frente', 0.5, 3.5, 3.15, 4.05, 0.09, 'Ta-Da', {fondo: NAVY, tinta: 0xf2f0f4});
  caja(3.0, 3.4, 3.2, 3.95, 0.05, 0.12, 'liso', 0xe0a93a);
  aviso('frente', 0.75, 1.75, 2.72, 3.08, 0.09, 'BEBIDAS', {fondo: 0xc9772c, tinta: 0xffffff});
  ventana('frente', 1.0, 2.7, 0.05, 2.6, 0.12, {vidrio: 0x3b3428, marco: 0x15142c, nx: 2});
  caja(0.95, 2.75, 2.6, 2.7, 0.02, 0.12, 'liso', 0xe5b437);
  caja(0.15, 0.85, 0.5, 2.6, 0.08, 0.12, 'liso', 0x3b3570);
  caja(0.25, 0.75, 1.3, 2.4, 0.06, 0.08, 'liso', 0xd99a58);
  caja(2.9, 3.85, 0.5, 2.9, 0.08, 0.12, 'liso', 0x3b3570);
  caja(3.0, 3.75, 1.7, 2.7, 0.06, 0.08, 'liso', 0xd8b04a);
  caja(3.0, 3.75, 0.7, 1.55, 0.06, 0.08, 'liso', 0x8a4f9a);

  // ---------- GROUND FLOOR: TOSTAO ----------
  arco(RB + 0.02, 0.15, 3.1, 0, 90, N, 'vidrio', VOSC);
  arco(RB + 0.03, 0, 0.18, 0, 90, N, 'concreto', 0x77797a);
  arco(RB + 0.03, 3.1, 4.19, 0, 90, N, 'liso', 0xd3d8d5);
  arco(RB + 0.05, 2.45, 2.52, 0, 90, N, 'metal', MARCO);
  for (let i = 0; i <= 6; i++) {
    const g = Math.min(88.5, i * 15);
    arco(RB + 0.06, 0, 3.15, g, g + 1.5, 1, 'metal', MARCO);
  }
  // glass entrance door and posters
  arco(RB + 0.07, 0.05, 2.45, 44, 46, 1, 'metal', 0x8a8f8d);
  arco(RB + 0.07, 1.0, 1.08, 32, 58, 3, 'metal', 0x8a8f8d);
  arco(RB + 0.07, 0.5, 2.2, 19, 28, 2, 'liso', 0xe9ebe4);
  arco(RB + 0.08, 1.75, 2.1, 20, 27, 2, 'liso', 0x4fa54a);
  arco(RB + 0.08, 0.65, 1.1, 20, 27, 2, 'liso', 0xc98a4a);
  // sign boxes on both street fronts
  caja(4.2, 5.75, 3.2, 4.1, 0.38, 1.1, 'liso', 0xe2e5e1);
  aviso('frente', 4.22, 5.73, 3.35, 4.0, 0.36, "TOSTAO'", {fondo: 0xe2e5e1, tinta: 0x1a1a1a});
  caja(7.2, 7.97, 3.2, 4.1, 2.65, 4.3, 'liso', 0xe2e5e1);
  aviso('der', 2.67, 4.28, 3.35, 4.0, 7.99, "TOSTAO'", {fondo: 0xe2e5e1, tinta: 0x1a1a1a});
  // side street shop windows
  ventana('der', 4.35, 6.6, 0.15, 3.1, 7.9, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 2});
  ventana('der', 6.7, 8.9, 0.15, 3.1, 7.9, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 2});
  ventana('der', 4.35, 8.9, 3.2, 4.1, 7.9, {vidrio: VIDCLARO, marco: MARCO, nx: 4});

  // ---------- SIDE STREET: BRICK SECTION ----------
  caja(XD, XD + 0.06, 0, 4.2, 9, 9.3, 'liso', 0xd8d8d2);
  caja(XD, XD + 0.05, 0, 0.3, 9.3, 19.3, 'concreto', 0x8a8580);
  caja(XD, XD + 0.05, 4.1, 4.3, 9, ZF, 'concreto', 0xb9b6ac);
  caja(XD, XD + 0.08, 2.95, 3.95, 11.2, 17.6, 'liso', 0x5dac35);
  aviso('der', 11.3, 17.5, 3.4, 3.88, XD + 0.1, 'Entrenamiento con resultados', {fondo: 0x5dac35, tinta: 0xffffff});
  aviso('der', 11.3, 17.5, 3.02, 3.38, XD + 0.1, 'Pilates & Workout', {fondo: 0x5dac35, tinta: 0xe9f5df});

  // recessed upper terrace with banners on its front
  ventana('der', 9.15, 11.8, 4.3, 6.9, 7.5, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 11.9, 14.4, 4.3, 6.9, 7.5, {vidrio: VID, marco: MARCO, nx: 3});
  caja(8.22, XD, 4.2, 5.65, 9, 14.5, 'liso', NEGRO);
  aviso('der', 9.1, 11.7, 5.0, 5.55, XD + 0.02, 'PILATES', {fondo: NEGRO, tinta: 0xffffff});
  aviso('der', 9.1, 11.7, 4.4, 4.9, XD + 0.02, 'Agenda tu clase', {fondo: NEGRO, tinta: 0xb8bdb8});
  aviso('der', 11.8, 14.4, 5.0, 5.55, XD + 0.02, 'WORKOUT', {fondo: NEGRO, tinta: VERDE});
  aviso('der', 11.8, 14.4, 4.4, 4.9, XD + 0.02, 'Entrenamiento personal', {fondo: NEGRO, tinta: 0xb8bdb8});
  [9.0, 11.75, 14.38].forEach(z => caja(8.23, XD, 5.65, 7.0, z, z + 0.12, 'metal', 0x4a4e4d));
  caja(XD, XD + 0.08, 7.0, 7.95, 9.1, 14.4, 'liso', 0x173b2a);
  aviso('der', 9.2, 14.3, 7.42, 7.9, XD + 0.1, 'PILATES & WORKOUT', {fondo: 0x173b2a, tinta: 0x56b848});
  aviso('der', 9.2, 14.3, 7.05, 7.4, XD + 0.1, 'ENTRENAMIENTO CON RESULTADOS', {fondo: 0x173b2a, tinta: 0xffffff});
  caja(XD, XD + 0.08, 6.0, 6.5, 14.55, 16.2, 'liso', 0x240c0c);
  aviso('der', 14.6, 16.15, 6.05, 6.45, XD + 0.1, 'ABIERTO', {fondo: 0x240c0c, tinta: 0xff3a2a});

  // upper brick wall and its signs
  caja(XD, XD + 0.08, 6.95, 8.0, 15, 20.3, 'liso', 0xa6b82e);
  aviso('der', 15.1, 20.2, 7.45, 7.95, XD + 0.1, 'ACADEMIA', {fondo: 0xa6b82e, tinta: 0x1d2413});
  aviso('der', 15.1, 20.2, 7.0, 7.45, XD + 0.1, 'PROFESIONAL', {fondo: 0xa6b82e, tinta: 0x1d2413});
  caja(XD - 0.6, XD + 0.1, 6.7, 8.35, 20.6, ZF, 'liso', NEGRO);
  // square logo on the black panel
  caja(XD + 0.1, XD + 0.13, 7.0, 8.05, 21.5, 22.6, 'liso', 0xf0f0ee);
  caja(XD + 0.13, XD + 0.15, 7.18, 7.87, 21.69, 22.41, 'liso', NEGRO);
  caja(XD + 0.15, XD + 0.17, 7.4, 7.87, 22.0, 22.2, 'liso', 0xf0f0ee);
  caja(XD, XD + 0.07, 4.7, 6.4, 21.2, 23.2, 'liso', NEGRO);
  for (let i = 0; i < 5; i++)
    caja(XD + 0.07, XD + 0.09, 4.9 + i * 0.28, 5.0 + i * 0.28, 21.4, 22.9 - (i % 2) * 0.35, 'liso', 0xd8dad6);

  // black shopfront at the far end
  caja(XD, XD + 0.1, 0, 4.1, 19.3, ZF, 'liso', NEGRO);
  ventana('der', 19.6, 21.2, 0.1, 2.7, XD + 0.1, {vidrio: 0x2a2f30, marco: 0x3a3a3a, nx: 2});
  ventana('der', 21.5, 23.2, 0.7, 2.7, XD + 0.1, {vidrio: 0x2a2f30, marco: 0x3a3a3a, nx: 2});
  aviso('der', 19.8, 23.0, 3.0, 3.8, XD + 0.12, 'Duo', {fondo: NEGRO, tinta: 0xc9a24a});

  // ---------- BACK ----------
  rejilla(0.6, 7.9, 4.5, 7.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.5, y1 - 0.4, ZF, {vidrio: VID, marco: 0x55595a, nx: 2});
  }, {margenX: 0.4, margenY: 0.1});
  ventana('fondo', 1.0, 2.0, 0.05, 2.3, ZF, {vidrio: VOSC, marco: 0x55595a});
  ventana('fondo', 4.0, 6.6, 1.3, 2.5, ZF, {vidrio: VID, marco: 0x55595a, nx: 3});

  // ---------- REAR FLAT ROOF ----------
  techo(0.1, 8.2, 9.05, 23.4, 7.82, 'concreto', 0x9c9b94);
  caja(0, 0.15, 7.8, 8.1, 9, ZF, 'concreto', 0xb0aea5);
  caja(0, 7.75, 7.8, 8.1, ZF - 0.15, ZF, 'ladrillo', LADR);
  caja(XD - 0.15, XD, 7.8, 8.05, 9, 20.6, 'ladrillo', LADR);
  caja(2.0, 3.4, 7.8, 8.6, 12, 13, 'metal', 0xb4b8b8);
  caja(4.2, 5.4, 7.8, 8.5, 12, 13, 'metal', 0xb4b8b8);
  caja(1.5, 3.8, 7.8, 8.8, 18, 20.5, 'liso', 0xcfcfc8);
}
