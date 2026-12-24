export const medidas = { ancho: 25.5, fondo: 10, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLOQUE = 0x8f8474, BLOQUE2 = 0x81776a, ROJO = 0xc0302b, AZUL = 0x343c52;
  const BLANCO = 0xe6e4de, OSCURO = 0x2b2c2e, GRIS = 0x8a8d8e, BEIGE = 0xb3a78f;
  const NARANJA = 0xc9623a, AMARILLO = 0xe9b23c, VIDRIO = 0x3a4650;
  const W = 9.5, D = 10, H = 8.6;

  // ===== Main block, with the open workshop bay recessed in the ground floor =====
  caja(0, W, 3.3, 8.2, 0, D, 'ladrillo', BLOQUE);
  caja(0, W, 0, 3.3, 3, D, 'ladrillo', BLOQUE);
  caja(0, 1.2, 0, 3.3, 0, 3, 'ladrillo', BLOQUE);
  caja(7.9, W, 0, 3.3, 0, 3, 'ladrillo', BLOQUE);
  // parapet
  caja(0, W, 8.2, H, 0, 0.2, 'ladrillo', BLOQUE);
  caja(0, W, 8.2, H, D - 0.2, D, 'ladrillo', BLOQUE);
  caja(0, 0.2, 8.2, H, 0.2, D - 0.2, 'ladrillo', BLOQUE);
  caja(W - 0.2, W, 8.2, H, 0.2, D - 0.2, 'ladrillo', BLOQUE);
  techo(0.2, W - 0.2, 0.2, D - 0.2, 8.22, 'concreto', 0x77756f);
  // coping
  caja(0, W + 0.04, H, H + 0.07, -0.04, 0.24, 'concreto', 0x6f685d);
  caja(W - 0.24, W + 0.04, H, H + 0.07, 0.24, D, 'concreto', 0x6f685d);
  caja(0, 0.24, H, H + 0.07, 0.24, D, 'concreto', 0x6f685d);
  caja(0.24, W - 0.24, H, H + 0.07, D - 0.24, D, 'concreto', 0x6f685d);
  // antenna and rooftop box
  caja(3.75, 3.81, 8.2, 10.2, 1.2, 1.26, 'metal', 0x55585a);
  caja(3.55, 4.01, 9.95, 10.0, 1.2, 1.26, 'metal', 0x55585a);
  caja(5.8, 7.2, 8.2, 8.55, 6, 7.4, 'metal', 0x9a9c9b);

  // ===== Vanti sign =====
  caja(0.5, 8.4, 5.0, 7.5, -0.14, 0, 'liso', AZUL);
  aviso('frente', 2.1, 5.9, 5.95, 7.3, -0.16, 'vanti', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 4.0, 7.6, 5.25, 5.9, -0.16, 'Gas Natural', {fondo: AZUL, tinta: AMARILLO});
  cuad([6.05, 6.75, -0.16], [6.42, 6.75, -0.16], [6.72, 6.12, -0.16], [6.42, 6.12, -0.16], 'liso', AMARILLO);
  cuad([6.42, 6.12, -0.16], [6.72, 6.12, -0.16], [7.4, 7.25, -0.16], [6.98, 7.25, -0.16], 'liso', AMARILLO);

  // ===== Montallantas sign and red canopy wrapping the corner =====
  caja(1.4, 6.8, 3.75, 4.42, -0.4, 0, 'liso', ROJO);
  aviso('frente', 1.5, 6.1, 3.8, 4.37, -0.42, 'MONTALLANTAS', {fondo: ROJO, tinta: 0xffffff});
  caja(6.2, 6.65, 3.87, 4.3, -0.43, -0.4, 'liso', BLANCO);
  caja(0, W + 0.6, 3.4, 3.75, -0.8, 0, 'liso', ROJO);
  caja(W, W + 0.6, 3.4, 3.75, 0, 4, 'liso', ROJO);
  caja(0, W + 0.6, 3.34, 3.4, -0.8, 0, 'liso', BLANCO);

  // ===== Workshop bay =====
  // white and red jambs
  for (const x of [1.0, 7.9]) {
    caja(x, x + 0.25, 0, 1.2, -0.06, 0.05, 'liso', ROJO);
    caja(x, x + 0.25, 1.2, 3.34, -0.06, 0.05, 'liso', BLANCO);
  }
  caja(W, W + 0.05, 0, 1.2, 0, 0.35, 'liso', ROJO);
  caja(W, W + 0.05, 1.2, 3.4, 0, 0.35, 'liso', BLANCO);
  caja(8.3, W, 0, 1.0, -0.05, 0, 'liso', ROJO);
  // rolled-up shutter and floor
  caja(1.2, 7.9, 3.0, 3.3, 0.1, 0.45, 'metal', 0x74777a);
  caja(1.2, 7.9, 0, 0.06, 0, 3, 'concreto', 0x6d6b67);
  // lining
  pano('frente', 1.2, 7.9, 0.06, 3.3, 2.97, 'liso', 0x55565a);
  pano('der', 0.1, 2.95, 0.06, 3.0, 1.22, 'liso', 0xa9a8a3);
  pano('izq', 0.1, 2.95, 0.06, 3.0, 7.88, 'liso', 0xa9a8a3);
  // glazed partition at the back of the bay
  ventana('frente', 1.5, 4.3, 0.9, 2.85, 2.95, {vidrio: VIDRIO, marco: 0xc9c9c5, nx: 3, ny: 1});
  ventana('frente', 4.6, 5.6, 0.08, 2.6, 2.95, {vidrio: VIDRIO, marco: ROJO, nx: 1, ny: 2});
  ventana('frente', 5.9, 7.6, 0.9, 2.85, 2.95, {vidrio: VIDRIO, marco: 0xc9c9c5, nx: 2, ny: 1});
  // tyre stacks, tool cabinets, balancing machine
  for (let i = 0; i < 6; i++) {
    const y = 0.06 + i * 0.24;
    caja(1.3, 1.95, y, y + 0.21, 0.35, 1.0, 'liso', 0x1d1e20);
    caja(1.38, 1.87, y + 0.21, y + 0.24, 0.43, 0.92, 'liso', 0x101112);
  }
  for (let i = 0; i < 3; i++) {
    const y = 0.06 + i * 0.24;
    caja(2.15, 2.8, y, y + 0.21, 0.6, 1.25, 'liso', 0x232427);
    caja(2.23, 2.72, y + 0.21, y + 0.24, 0.68, 1.17, 'liso', 0x101112);
  }
  caja(4.4, 5.3, 0.06, 1.05, 1.7, 2.3, 'metal', ROJO);
  for (let i = 1; i < 4; i++) caja(4.45, 5.25, 0.06 + i * 0.24, 0.09 + i * 0.24, 1.68, 1.7, 'metal', OSCURO);
  caja(6.0, 6.6, 0.06, 0.95, 1.5, 2.1, 'metal', ROJO);
  caja(6.2, 6.4, 0.95, 1.8, 1.8, 1.95, 'metal', OSCURO);
  caja(7.35, 7.88, 0.06, 2.0, 1.2, 2.5, 'metal', 0x8d2b28);

  // ===== Right side of the block =====
  caja(W, W + 0.04, 0, 0.35, 0.35, 4, 'concreto', 0x77736b);
  ventana('der', 1.2, 3.0, 1.2, 2.6, W, {vidrio: VIDRIO, marco: 0xd5d3cc, nx: 2, ny: 1});

  // ===== Low wing, set back to the right =====
  caja(W, 19.5, 0, 3.7, 4, D, 'liso', BEIGE);
  caja(W, 19.5, 0, 0.5, 3.95, 4, 'concreto', 0x7b766c);
  inclinado(W, 19.5, 3.78, 3.6, 4.5, D, 'metal', 0x5d5b58);
  caja(W, 19.5, 3.62, 3.78, 3.6, 4, 'metal', 0x4b4a48);
  cuad([19.5, 3.7, 4], [19.5, 3.7, D], [19.5, 4.5, D], [19.5, 3.83, 4], 'liso', BEIGE);
  pano('fondo', W, 19.5, 3.7, 4.5, D, 'liso', BEIGE);
  rejilla(10.4, 16.4, 1.1, 2.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 4, {vidrio: VIDRIO, marco: 0xd0cec6, nx: 2, ny: 1});
  }, {margenX: 0.25, margenY: 0});
  caja(17.2, 18.4, 0, 2.5, 3.94, 4, 'metal', 0x5b5f63);
  caja(17.27, 18.33, 0.05, 2.42, 3.91, 3.94, 'metal', 0x6d7276);

  // ===== Grey end volume with orange edges =====
  caja(19.5, 25.5, 0, 5.4, 3.4, D, 'liso', GRIS);
  techo(19.5, 25.5, 3.4, D, 5.42, 'metal', 0x6b6c6b);
  caja(19.5, 25.5, 5.0, 5.55, 3.25, 3.4, 'liso', NARANJA);
  caja(24.9, 25.5, 0, 5.0, 3.25, 3.4, 'liso', NARANJA);
  // roller shutter
  caja(20.1, 23.0, 0, 3.0, 3.33, 3.4, 'metal', 0x9b9d9c);
  for (let i = 1; i < 12; i++) caja(20.1, 23.0, i * 0.25, i * 0.25 + 0.03, 3.31, 3.33, 'metal', 0x77797a);
  caja(20.0, 23.1, 3.0, 3.25, 3.25, 3.4, 'metal', 0x55585a);
  ventana('frente', 23.4, 24.6, 1.1, 2.8, 3.4, {vidrio: VIDRIO, marco: 0xd0cec6, nx: 1, ny: 2});
  rejilla(20.1, 24.6, 3.65, 4.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.4, {vidrio: VIDRIO, marco: 0x4a4c4e});
  }, {margenX: 0.15, margenY: 0});

  // ===== Back: plain masonry with small service openings =====
  caja(4.3, 5.3, 0, 2.2, D - 0.02, D, 'metal', 0x5b5f63);
  for (const a of [1.2, 6.8]) {
    ventana('fondo', a, a + 1.4, 2.2, 2.9, D - 0.07, {vidrio: VIDRIO, marco: 0xb5b3ac, nx: 2, ny: 1});
  }
  // left party wall: concrete beam bands
  pano('izq', 0, D, 3.3, 3.55, 0, 'concreto', BLOQUE2);
}
