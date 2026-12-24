export const medidas = { ancho: 6.1, fondo: 16.2, alto: 10.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.1, D = 16.2, H = 10.4;
  const brick = 0x9a5b45, brickD = 0x7f4a39, conc = 0xb9b2a6, green = 0x4f7a45;
  const frame = 0x59675a, glass = 0x52636a, dark = 0x24272a, yellow = 0xe9ac1f;
  const y1 = 3.2, fh = 2.4;

  // Main volumes: recessed ground floor, brick upper floors
  caja(0, W, 0, y1, 0.5, D, 'concreto', 0x9b948a);
  caja(0, W, y1, H - 0.2, 0, D, 'ladrillo', brick);

  // Ground floor side piers
  caja(0, 0.28, 0, y1, 0, 0.5, 'ladrillo', brickD);
  caja(W - 0.28, W, 0, y1, 0, 0.5, 'ladrillo', brickD);

  // Pale slab edge above the shop
  caja(0, W, y1 - 0.12, y1 + 0.12, -0.3, 0.5, 'concreto', 0xd2cdc2);

  // Upper floors: wide ribbon windows between brick bands
  for (let f = 0; f < 3; f++) {
    const b = y1 + f * fh;
    const w0 = b + 0.8, w1 = b + 2.08;
    ventana('frente', 0.4, W - 0.4, w0, w1, 0,
      { vidrio: glass, marco: frame, grosor: 0.08, saliente: 0.07, nx: 6, ny: 1 });
    // transom line
    caja(0.45, W - 0.45, w1 - 0.4, w1 - 0.34, -0.06, 0.02, 'metal', frame);
    // sill and lintel
    caja(0.3, W - 0.3, w0 - 0.12, w0, -0.12, 0.02, 'concreto', conc);
    caja(0.3, W - 0.3, w1, w1 + 0.1, -0.05, 0.02, 'concreto', 0xa39b8f);
    // slab line between floors
    if (f > 0) caja(0, W, b - 0.07, b + 0.07, -0.04, 0.02, 'concreto', 0xa58d7e);
  }

  // Shopfront: dark opening with glazing and roll-up shutter housing
  pano('frente', 0.28, W - 0.28, 0, y1 - 0.12, 0.49, 'liso', dark);
  caja(0.28, W - 0.28, 2.2, 2.4, 0.2, 0.5, 'metal', 0x777b7d);
  ventana('frente', 0.4, 1.7, 0.95, 2.2, 0.48,
    { vidrio: 0x2e3a3e, marco: 0x3b3f41, nx: 2, ny: 1 });
  ventana('frente', 2.8, 4.65, 0.95, 2.2, 0.48,
    { vidrio: 0x2e3a3e, marco: 0x3b3f41, nx: 3, ny: 1 });
  // glazed entrance
  ventana('frente', 1.8, 2.7, 0.03, 2.2, 0.48,
    { vidrio: 0x20292d, marco: 0x33373a, nx: 1, ny: 1 });
  // low counter panels
  caja(0.38, 1.72, 0, 0.95, 0.36, 0.5, 'liso', 0x53585b);
  caja(2.78, 4.67, 0, 0.95, 0.36, 0.5, 'liso', 0x7c8182);
  for (let i = 1; i < 4; i++) {
    const x = 2.78 + i * 0.4725;
    caja(x - 0.015, x + 0.015, 0, 0.95, 0.34, 0.37, 'metal', 0x4d5254);
  }
  // blue and yellow poster on the counter
  pano('frente', 2.95, 3.75, 0.05, 0.92, 0.335, 'liso', yellow);
  pano('frente', 3.02, 3.68, 0.12, 0.85, 0.325, 'liso', 0x244f9b);
  aviso('frente', 3.06, 3.64, 0.55, 0.78, 0.315, 'PINTURAS', { fondo: 0x244f9b, tinta: 0xffffff });

  // Main sign: LA BAIA, white with yellow and orange artwork
  caja(0.3, 4.7, 2.4, 3.08, -0.08, 0.5, 'liso', 0xe9e6dc);
  aviso('frente', 1.75, 3.45, 2.46, 3.02, -0.095, 'LA BAIA', { fondo: 0xf3efe2, tinta: 0xc8402d });
  pano('frente', 0.36, 1.65, 2.46, 3.02, -0.095, 'liso', yellow);
  pano('frente', 0.55, 0.95, 2.56, 2.92, -0.105, 'liso', 0x6d4b8c);
  pano('frente', 1.05, 1.45, 2.56, 2.92, -0.105, 'liso', 0xf4f0e4);
  pano('frente', 3.55, 4.64, 2.46, 3.02, -0.095, 'liso', 0xe58a25);
  cuad([3.7, 2.54, -0.105], [4.3, 2.54, -0.105], [4.45, 2.9, -0.105], [3.85, 2.9, -0.105], 'liso', 0xc63a2b);

  // Tall white and yellow panel at the right
  caja(4.75, W - 0.28, 0, 3.08, 0.02, 0.5, 'liso', 0xe8e5d8);
  pano('frente', 4.82, 5.75, 0.08, 0.75, 0.005, 'liso', yellow);
  cuad([4.82, 0.75, 0.005], [5.75, 0.75, 0.005], [5.75, 1.35, 0.005], [4.82, 1.0, 0.005], 'liso', 0xd3cf45);
  aviso('frente', 4.82, 5.75, 2.55, 2.95, 0.005, 'FERRETERIA', { fondo: 0xf0ede2, tinta: 0x262626 });
  pano('frente', 4.95, 5.6, 1.55, 2.4, 0.005, 'liso', 0x3f4b45);
  pano('frente', 5.03, 5.52, 1.65, 2.3, -0.005, 'liso', 0xe2b63a);

  // Roof, parapet and green metal edge
  techo(0.15, W - 0.15, 0.15, D - 0.15, H - 0.18, 'concreto', 0x8d8b85);
  caja(0, W, H - 0.2, H + 0.12, 0, 0.18, 'ladrillo', brick);
  caja(0, W, H - 0.2, H + 0.12, D - 0.18, D, 'ladrillo', brickD);
  caja(0, 0.18, H - 0.2, H + 0.12, 0.18, D - 0.18, 'ladrillo', brickD);
  caja(W - 0.18, W, H - 0.2, H + 0.12, 0.18, D - 0.18, 'ladrillo', brickD);
  caja(0, W, H + 0.12, H + 0.3, -0.25, 0.3, 'metal', green);
  caja(0, W, H + 0.02, H + 0.12, -0.18, 0.02, 'concreto', conc);
  // low skylight on the roof
  caja(2.1, 4, H - 0.2, H + 0.1, 7, 9.4, 'concreto', conc);
  techo(2.2, 3.9, 7.1, 9.3, H + 0.11, 'vidrio', 0x71858a);

  // Party walls: blank brick with faint slab lines
  for (let f = 0; f < 3; f++) {
    const y = y1 + f * fh;
    pano('izq', 0, D, y - 0.08, y + 0.08, -0.005 + 0.005, 'concreto', 0x9c8b7f);
    pano('der', 0, D, y - 0.08, y + 0.08, W, 'concreto', 0x9c8b7f);
  }

  // Back facade
  for (let f = 0; f < 3; f++) {
    const b = y1 + f * fh;
    rejilla(0.5, W - 0.5, b + 0.85, b + 2.0, 2, 1, (a0, a1, c0, c1) => {
      ventana('fondo', a0, a1, c0, c1, D - 0.07,
        { vidrio: glass, marco: frame, saliente: 0.07, nx: 2, ny: 1 });
      pano('fondo', a0 + 0.07, a1 - 0.07, c0 + 0.07, c1 - 0.07, D, 'vidrio', glass);
    }, { margenX: 0.3, margenY: 0 });
  }
  pano('fondo', 0.8, 1.8, 0, 2.2, D, 'metal', 0x555b5d);
  pano('fondo', 3, 5.2, 1, 2.2, D, 'vidrio', glass);
}
