export const medidas = { ancho: 12.0, fondo: 15.4, alto: 14.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12, D = 15.4;
  const BLANCO = 0xd6d6d2, BLANCO2 = 0xe4e4e1, GRIS = 0xa9a8a3, NEGRO = 0x1b1c1f;
  const LADRILLO = 0xa9673f, BEIGE = 0xaaa593, ALU = 0xb9bcbd, VID = 0x7d8a90, OSC = 0x2c3338;
  const soffit = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- MASSING ----------
  caja(0, W, 0, 3.0, 1.3, D, 'concreto', 0x8f8e8a);
  caja(0, 7.45, 3.0, 11.2, 0, D, 'concreto', BLANCO);
  caja(7.45, W, 3.0, 11.2, 0.4, D, 'concreto', BLANCO);
  soffit(0, 7.45, 0, 1.3, 2.99, 'liso', 0x2a2b2d);
  soffit(7.45, W, 0.4, 1.3, 2.99, 'liso', 0x2a2b2d);
  // white columns framing the right bay
  caja(7.45, 7.95, 3.0, 11.2, -0.05, 0.4, 'concreto', BLANCO2);
  caja(11.65, W, 3.0, 11.2, -0.05, 0.4, 'concreto', BLANCO2);
  // brick bay
  caja(0, 3.6, 4.05, 11.2, -0.08, 0, 'ladrillo', LADRILLO);
  // top slab / white parapet band
  caja(0, W, 11.2, 11.9, -0.45, D, 'concreto', BLANCO2);
  soffit(0, W, -0.45, 0.4, 11.19, 'concreto', 0xb9b9b5);
  caja(0, W, 11.82, 11.94, -0.5, -0.38, 'liso', 0xc4c4c0);
  for (let i = 1; i < 4; i++) caja(0, W, 11.2 + i * 0.16, 11.215 + i * 0.16, -0.458, -0.45, 'liso', 0xbdbdb9);
  techo(0.05, W - 0.05, -0.36, D - 0.05, 11.915, 'concreto', 0x8b8a86);

  // ---------- BRICK BAY: small windows ----------
  [[4.65, 5.4], [7.6, 8.3], [10.25, 10.95]].forEach(([y0, y1]) => {
    caja(0.75, 2.9, y0 - 0.1, y0, -0.2, -0.08, 'concreto', 0x9c9484);
    caja(0.75, 2.9, y1, y1 + 0.1, -0.2, -0.08, 'concreto', 0x9c9484);
    caja(0.75, 0.85, y0, y1, -0.2, -0.08, 'concreto', 0x9c9484);
    caja(2.8, 2.9, y0, y1, -0.2, -0.08, 'concreto', 0x9c9484);
    ventana('frente', 0.85, 2.8, y0, y1, -0.08, {vidrio: 0x4a5355, marco: 0x8d8f8c, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  });

  // ---------- CENTRAL BAY: three-part windows ----------
  const triple = (x0, x1, y0, y1, p, cLado, cCentro) => {
    const w = x1 - x0, a = x0 + w * 0.2, b = x0 + w * 0.79, yt = y1 - 0.36;
    ventana('frente', x0, a, y0, yt, p, {vidrio: cLado, marco: ALU, grosor: 0.05});
    ventana('frente', x0, a, yt, y1, p, {vidrio: VID, marco: ALU, grosor: 0.05});
    ventana('frente', a, b, y0, y1, p, {vidrio: cCentro, marco: ALU, grosor: 0.05});
    ventana('frente', b, x1, y0, yt, p, {vidrio: cLado, marco: ALU, grosor: 0.05});
    ventana('frente', b, x1, yt, y1, p, {vidrio: VID, marco: ALU, grosor: 0.05});
  };
  triple(3.68, 7.4, 4.25, 5.7, 0, 0xc9cccb, 0x4b4852);
  triple(3.68, 7.4, 6.85, 8.4, 0, 0x99a2a4, 0xa3abac);
  triple(3.68, 7.4, 9.45, 10.97, 0, 0x828d91, 0x4f5b61);
  [6.85, 9.45].forEach(y => {
    caja(3.6, 7.45, y - 0.12, y - 0.02, -0.1, 0, 'concreto', GRIS);
    caja(3.6, 7.45, y - 0.86, y - 0.8, -0.05, 0, 'concreto', GRIS);
  });

  // ---------- RIGHT BAY: recessed windows and ribbed planters ----------
  const bayo = (y0, y1, cols) => {
    const xs = [7.95, 8.55, 9.7, 10.85, 11.65];
    for (let i = 0; i < 4; i++)
      ventana('frente', xs[i], xs[i + 1], y0, y1, 0.4, {vidrio: cols[i], marco: ALU, grosor: 0.05});
    caja(7.95, 8.55, y1 - 0.4, y1 - 0.35, 0.33, 0.4, 'metal', ALU);
    caja(10.85, 11.65, y1 - 0.4, y1 - 0.35, 0.33, 0.4, 'metal', ALU);
  };
  bayo(6.95, 8.42, [0x8d979a, 0xb9bbb6, 0xb3b6b2, 0x8a9497]);
  bayo(9.6, 10.97, [0x8f999c, 0x3a4247, 0x3a4247, 0x929b9d]);
  [6.2, 8.85].forEach(y => {
    caja(7.65, 11.95, y, y + 0.72, -0.42, 0.4, 'liso', BEIGE);
    soffit(7.65, 11.95, -0.42, 0.4, y - 0.005, 'concreto', 0x8c897e);
    caja(7.6, 12, y + 0.7, y + 0.78, -0.47, 0.4, 'concreto', 0xbdb9aa);
    for (let i = 0; i < 26; i++) {
      const x = 7.74 + i * 0.165;
      caja(x, x + 0.03, y + 0.03, y + 0.69, -0.44, -0.42, 'liso', 0x8f8b7c);
    }
  });
  // for-sale sign on the top floor
  caja(8.5, 10.82, 9.68, 10.9, 0.28, 0.4, 'liso', 0x30363c);
  aviso('frente', 8.55, 10.77, 10.28, 10.86, 0.27, 'SE VENDE', {fondo: 0x30363c, tinta: 0xf2f2f2});
  aviso('frente', 8.55, 10.77, 9.73, 10.26, 0.27, '302 394 5790', {fondo: 0x30363c, tinta: 0xf2f2f2});

  // second floor: Creatik
  ventana('frente', 7.95, 8.5, 4.15, 5.75, 0.4, {vidrio: 0x59636a, marco: 0xd8d8d6, grosor: 0.05});
  for (let i = 1; i < 5; i++) caja(7.95 + i * 0.11, 7.97 + i * 0.11, 4.15, 5.7, 0.28, 0.4, 'metal', 0xd8d8d6);
  caja(8.5, 10.85, 4.1, 5.8, 0.25, 0.4, 'liso', 0x25282b);
  aviso('frente', 8.6, 10.75, 4.35, 5.6, 0.24, 'Creatik', {fondo: 0x25282b, tinta: 0xffffff});
  ventana('frente', 10.85, 11.65, 5.38, 5.8, 0.4, {vidrio: 0x6b767b, marco: ALU, grosor: 0.05});
  caja(10.85, 11.65, 4.1, 5.36, 0.27, 0.4, 'liso', 0x25282b);
  cuad([11.0, 4.85, 0.26], [11.25, 5.05, 0.26], [11.5, 4.85, 0.26], [11.25, 4.65, 0.26], 'liso', 0xe8e8e8);
  cuad([11.12, 4.85, 0.25], [11.25, 4.95, 0.25], [11.38, 4.85, 0.25], [11.25, 4.75, 0.25], 'liso', 0x25282b);

  // ---------- SHOP SIGNS ----------
  // KM Systems fascia
  caja(0, 7.7, 2.8, 4.1, -0.4, 0, 'liso', NEGRO);
  soffit(0, 7.7, -0.4, 0, 2.795, 'liso', 0x111214);
  caja(0, 7.7, 2.82, 3.2, -0.45, -0.4, 'liso', 0x55575a);
  caja(2.6, 3.45, 3.5, 4.08, -0.46, -0.4, 'liso', 0xf0f0ee);
  aviso('frente', 2.63, 3.42, 3.53, 4.05, -0.47, 'KM', {fondo: 0xf0f0ee, tinta: 0x17181a});
  aviso('frente', 3.5, 5.0, 3.55, 4.03, -0.41, 'Systems', {fondo: NEGRO, tinta: 0xe6e6e6});
  caja(1.7, 6.9, 3.33, 3.38, -0.43, -0.4, 'liso', 0xd59a35);
  aviso('frente', 0.05, 2.5, 2.88, 3.15, -0.46, 'LABORATORIO ELECTRÓNICO', {fondo: 0x55575a, tinta: 0xffffff});
  aviso('frente', 5.2, 7.65, 2.88, 3.15, -0.46, 'VENTA / ALQUILER TECNOLOGÍA', {fondo: 0x55575a, tinta: 0xffffff});
  // Buyxion fascia: purple to blue
  caja(7.9, 12, 2.8, 4.08, -0.45, 0.4, 'liso', 0x6a62b4);
  soffit(7.9, 12, -0.45, 0.4, 2.795, 'liso', 0x2a2a33);
  const deg = [0x7d50a8, 0x7759b0, 0x6e65b9, 0x6574c0, 0x5c86c8, 0x5796cf];
  for (let i = 0; i < 6; i++) {
    const a = 7.9 + i * 4.1 / 6;
    pano('frente', a, a + 4.1 / 6, 2.8, 4.08, -0.46, 'liso', deg[i]);
  }
  aviso('frente', 9.3, 11.25, 3.42, 4.0, -0.475, 'Buyxion', {fondo: 0x6570be, tinta: 0xffffff});
  aviso('frente', 8.95, 11.3, 3.1, 3.36, -0.475, 'PORTÁTILES · ALL IN ONE', {fondo: 0x6570be, tinta: 0xffffff});
  cuad([8.1, 3.4, -0.47], [8.35, 3.85, -0.47], [8.7, 3.5, -0.47], [8.4, 3.0, -0.47], 'liso', 0x33265e);
  cuad([11.4, 3.45, -0.47], [11.62, 3.9, -0.47], [11.9, 3.5, -0.47], [11.65, 3.05, -0.47], 'liso', 0x284a78);

  // ---------- GROUND FLOOR ----------
  caja(0, W, 0, 0.12, -0.1, 1.3, 'concreto', 0x85837d);
  caja(0, 0.45, 0, 3.0, 0, 1.3, 'liso', 0x232427);
  caja(7.45, 7.95, 0, 3.0, -0.05, 1.3, 'liso', 0x292c31);
  caja(11.6, 12, 0, 3.0, 0, 1.3, 'liso', 0x2b2527);
  caja(11.72, 11.88, 0.12, 2.8, -0.04, 0, 'liso', 0xa32a2a);
  // graphics on the pillar
  cuad([7.5, 0.3, -0.06], [7.9, 0.5, -0.06], [7.9, 1.2, -0.06], [7.5, 0.95, -0.06], 'liso', 0x3c6fa8);
  cuad([7.5, 1.3, -0.06], [7.9, 1.55, -0.06], [7.9, 2.0, -0.06], [7.5, 1.7, -0.06], 'liso', 0x8fa9bd);
  // left shop: bright room and door
  pano('frente', 0.45, 3.3, 0.12, 2.98, 1.28, 'liso', 0xc3c7c8);
  ventana('frente', 0.5, 1.6, 0.15, 2.75, 1.0, {vidrio: 0x7f8b90, marco: 0x2b2c2e, nx: 1, ny: 4});
  caja(0.45, 1.65, 0.12, 2.98, 1.05, 1.3, 'liso', 0x3a3c3e);
  ventana('frente', 1.7, 2.65, 0.15, 2.4, 1.26, {vidrio: 0xaab4b6, marco: 0xe2e2e0});
  aviso('frente', 1.7, 2.9, 2.45, 2.85, 1.26, 'Ikea', {fondo: 0x25282c, tinta: 0xdfe6ea});
  caja(2.75, 3.25, 0.12, 2.2, 0.8, 1.3, 'liso', 0xdadcdb);
  for (let i = 0; i < 4; i++) pano('frente', 2.8, 3.2, 0.25 + i * 0.48, 0.6 + i * 0.48, 0.79, 'liso', 0x50575b);
  // colourful banner pier
  caja(3.3, 3.85, 0, 3.0, 0.15, 1.3, 'liso', 0x26282a);
  pano('frente', 3.36, 3.8, 0.25, 2.65, 0.14, 'liso', 0xc3c936);
  cuad([3.36, 0.4, 0.13], [3.8, 0.8, 0.13], [3.8, 1.35, 0.13], [3.36, 0.95, 0.13], 'liso', 0x2f8f62);
  cuad([3.36, 1.45, 0.13], [3.8, 1.75, 0.13], [3.8, 2.3, 0.13], [3.36, 1.95, 0.13], 'liso', 0x2d6c9f);
  // main shop: dark glazing, counter
  pano('frente', 3.85, 7.45, 0.12, 2.98, 1.28, 'liso', 0x202224);
  ventana('frente', 3.9, 4.9, 0.15, 2.8, 1.27, {vidrio: 0x2a3034, marco: 0x17181a});
  ventana('frente', 4.9, 7.42, 1.2, 2.8, 1.27, {vidrio: 0x353c40, marco: 0x17181a, nx: 3, ny: 1});
  caja(5.0, 7.4, 0.12, 1.15, 0.55, 1.3, 'liso', 0x33302e);
  ventana('frente', 5.05, 7.35, 0.5, 1.1, 0.55, {vidrio: 0x87959a, marco: 0x8b8d8e, grosor: 0.04, saliente: 0.03, nx: 3, ny: 2});
  caja(4.95, 7.42, 1.15, 1.2, 0.5, 1.3, 'liso', 0x77604a);
  // Buyxion shop
  pano('frente', 7.95, 11.6, 0.12, 2.98, 1.28, 'liso', 0x1b1b1f);
  caja(8.1, 8.75, 0.12, 1.95, 0.25, 0.35, 'liso', 0x17191c);
  aviso('frente', 8.13, 8.72, 1.45, 1.85, 0.24, 'GAMES', {fondo: 0x17191c, tinta: 0xe5edf2});
  cuad([8.25, 0.75, 0.24], [8.42, 1.35, 0.24], [8.65, 1.05, 0.24], [8.48, 0.35, 0.24], 'liso', 0x7ba6bd);
  ventana('frente', 8.9, 10.2, 0.15, 2.75, 1.27, {vidrio: 0x2d3138, marco: 0x3a3b3e, nx: 2, ny: 1});
  ventana('frente', 10.25, 11.55, 0.15, 2.75, 1.0, {vidrio: 0x3a3f49, marco: 0x4b4c50, nx: 2, ny: 3});
  caja(10.2, 11.6, 0.12, 2.98, 1.05, 1.3, 'liso', 0x242428);

  // ---------- TERRACE RAILING ----------
  const RAIL = 0x74797c;
  for (let i = 0; i < 5; i++) {
    const y = 12.08 + i * 0.19, g = i === 4 ? 0.06 : 0.035;
    caja(0.05, 11.95, y, y + g, -0.34, -0.29, 'metal', RAIL);
    caja(0.05, 0.1, y, y + g, -0.29, 2.3, 'metal', RAIL);
    caja(11.9, 11.95, y, y + g, -0.29, 2.3, 'metal', RAIL);
  }
  for (let i = 0; i <= 8; i++) {
    const x = 0.05 + i * 11.85 / 8;
    caja(x, x + 0.05, 11.9, 12.88, -0.35, -0.28, 'metal', RAIL);
  }
  [0.05, 11.9].forEach(x => caja(x, x + 0.05, 11.9, 12.88, 0.95, 1.0, 'metal', RAIL));

  // ---------- SET-BACK TOP FLOOR ----------
  caja(0.05, 11.95, 11.9, 13.85, 2.3, 11.5, 'concreto', BLANCO2);
  pano('frente', 0.1, 11.9, 11.92, 13.7, 2.28, 'liso', 0x25282b);
  ventana('frente', 0.9, 3.4, 12.0, 13.3, 2.27, {vidrio: OSC, marco: 0x55595c, nx: 3, ny: 1});
  ventana('frente', 4.6, 5.8, 11.95, 13.25, 2.27, {vidrio: 0x4c4748, marco: 0xa03a3c, nx: 2, ny: 1});
  ventana('frente', 6.2, 7.6, 11.95, 13.3, 2.27, {vidrio: OSC, marco: 0x55595c, nx: 2, ny: 1});
  ventana('frente', 8.3, 10.3, 11.95, 13.25, 2.27, {vidrio: 0x5d686c, marco: 0xc8caca, nx: 3, ny: 1});
  // roof
  caja(0, W, 13.85, 14.02, 2.2, 11.6, 'liso', 0xd9dad8);
  techo(0.1, 11.9, 2.3, 11.5, 14.03, 'metal', 0x9a9d9d);
  // translucent canopy, white edge beam, ribs and posts
  caja(0, W, 13.9, 14.25, 0.3, 0.42, 'liso', 0xe3e5e4);
  cuad([0, 14.1, 0.42], [W, 14.1, 0.42], [W, 13.98, 2.25], [0, 13.98, 2.25], 'liso', 0xd3dad9);
  for (let i = 0; i <= 12; i++) {
    const x = i * 11.94 / 12;
    caja(x, x + 0.06, 13.87, 13.97, 0.4, 2.3, 'metal', 0x85898a);
  }
  [0.1, 3.0, 5.95, 8.9, 11.82].forEach(x => caja(x, x + 0.07, 11.9, 13.95, 0.33, 0.4, 'metal', 0x8c9092));

  // ---------- SIDES: blank party walls with slab lines ----------
  // slab lines are flush with the lot limits
  [5.95, 8.6].forEach(y => {
    pano('izq', 0.05, D - 0.05, y, y + 0.18, 0, 'concreto', 0xb5b4ae);
    pano('der', 0.45, D - 0.05, y, y + 0.18, 12, 'concreto', 0xb5b4ae);
  });
  ventana('izq', 5, 6.6, 12.5, 13.4, 0.07, {vidrio: VID, marco: ALU, saliente: 0.04, nx: 2, ny: 1});
  ventana('der', 5, 6.6, 12.5, 13.4, 11.93, {vidrio: VID, marco: ALU, saliente: 0.04, nx: 2, ny: 1});

  // ---------- BACK ----------
  // the frames would exceed the lot, so projection is kept minimal
  const atras = (a0, a1, y0, y1, nx) => {
    pano('fondo', a0, a1, y0, y1, D - 0.001 + 0.001, 'vidrio', 0x66747a);
    ventana('fondo', a0, a1, y0, y1, D - 0.02, {vidrio: 0x66747a, marco: ALU, grosor: 0.06, saliente: 0.02, nx: nx, ny: 1});
  };
  [4.4, 7.0, 9.6].forEach(y => {
    atras(0.8, 3.4, y, y + 1.35, 2);
    atras(4.6, 7.4, y, y + 1.35, 3);
    atras(8.6, 11.2, y, y + 1.35, 2);
  });
  atras(1.2, 3.2, 1.1, 2.5, 2);
  atras(8.8, 10.8, 1.1, 2.5, 2);
  pano('fondo', 5.3, 6.4, 0, 2.3, D, 'metal', 0x55595b);

  // rear roof terrace
  ventana('fondo', 2, 5, 12.1, 13.4, 11.5, {vidrio: VID, marco: ALU, nx: 3, ny: 1});
  ventana('fondo', 7.5, 8.5, 11.95, 13.5, 11.5, {vidrio: OSC, marco: ALU});
  caja(0, W, 11.9, 12.8, D - 0.15, D, 'concreto', BLANCO);
  caja(0, 0.15, 11.9, 12.8, 11.5, D - 0.15, 'concreto', BLANCO);
  caja(W - 0.15, W, 11.9, 12.8, 11.5, D - 0.15, 'concreto', BLANCO);
  // small service box on the rear terrace
  caja(9.6, 11.2, 11.9, 13.2, 12.6, 14.2, 'concreto', 0xb0afa9);
}
