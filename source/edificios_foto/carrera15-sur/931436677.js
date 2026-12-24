export const medidas = { ancho: 13.6, fondo: 22.7, alto: 15.15 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xecebe7, W2 = 0xdedcd6, W3 = 0xf5f4f0, G = 0x77807f, FR = 0xf0f0ec;
  const DARK = 0x2a2523, SIDE = 0xd3d0c8, ROOF = 0x9b9993;
  const T = 12.8; // main roof level

  // ---------- main volumes (lot with a rear patio) ----------
  caja(0, 13.6, 0, 3.2, 1.3, 15.5, 'liso', SIDE);
  caja(0, 13.6, 3.2, T, 0.2, 15.5, 'liso', W);
  caja(0, 7.65, 0, T, 15.5, 22.35, 'liso', SIDE);
  caja(10.45, 13.6, 0, T, 15.5, 22.3, 'liso', SIDE);
  techo(0, 13.6, 0.2, 15.5, T + 0.01, 'concreto', ROOF);
  techo(0, 7.65, 15.5, 22.35, T + 0.01, 'concreto', ROOF);
  techo(10.45, 13.6, 15.5, 22.3, T + 0.01, 'concreto', ROOF);

  // roof parapets
  caja(0, 0.15, T, 13.1, 0.2, 22.35, 'liso', W2);
  caja(13.45, 13.6, T, 13.1, 0.2, 22.3, 'liso', W2);
  caja(0.15, 7.65, T, 13.1, 22.2, 22.35, 'liso', W2);
  caja(10.45, 13.45, T, 13.1, 22.15, 22.3, 'liso', W2);
  caja(7.5, 7.65, T, 13.1, 15.5, 22.2, 'liso', W2);
  caja(10.45, 10.6, T, 13.1, 15.5, 22.15, 'liso', W2);
  caja(7.65, 10.45, T, 13.1, 15.35, 15.5, 'liso', W2);

  // ---------- upper facade ----------
  const floors = [[4.4, 6.0], [7.3, 8.85], [10.15, 11.6]];
  const bands = [[3.2, 4.4], [6.0, 7.3], [8.85, 10.15], [11.6, 11.95]];
  for (const [b0, b1] of bands) {
    caja(4.1, 13.6, b0, b1, -0.1, 0.2, 'liso', W);
    caja(0, 4.1, b0, b1, 0.05, 0.2, 'liso', W);
  }
  for (const [y0, y1] of floors) {
    caja(4.1, 4.75, y0, y1, -0.1, 0.2, 'liso', W);
    caja(12.9, 13.6, y0, y1, -0.1, 0.2, 'liso', W);
    caja(0, 0.75, y0, y1, 0.05, 0.2, 'liso', W);
    caja(3.6, 4.1, y0, y1, 0.05, 0.2, 'liso', W);
    // projecting sills and slab lines
    caja(4.65, 13.0, y0 - 0.07, y0, -0.17, 0.2, 'liso', W3);
    caja(4.1, 13.6, y1 + 0.27, y1 + 0.33, -0.14, -0.1, 'liso', W2);
  }

  const pane = (a0, a1, y0, y1, narrow, col) => {
    if (narrow) {
      const m = y0 + (y1 - y0) * 0.73;
      ventana('frente', a0, a1, y0, m, 0.2, {vidrio: col, marco: FR, grosor: 0.06});
      ventana('frente', a0, a1, m, y1, 0.2, {vidrio: col, marco: FR, grosor: 0.06});
    } else {
      ventana('frente', a0, a1, y0, y1, 0.2, {vidrio: col, marco: FR, grosor: 0.05});
    }
  };
  const right = [4.75, 5.28, 7.2, 7.76, 9.73, 10.29, 12.32, 12.9];
  const left = [0.75, 1.22, 3.08, 3.6];
  floors.forEach(([y0, y1], f) => {
    for (let i = 0; i < 7; i++) {
      const pale = f === 2 && (i === 2 || i === 3);
      pane(right[i], right[i + 1], y0, y1, i % 2 === 0, pale ? 0xa4aaa6 : G);
    }
    for (let i = 0; i < 3; i++) pane(left[i], left[i + 1], y0, y1, i !== 1, 0x6d7674);
    // projecting louvred boxes beneath the left-hand windows
    const t = y0 - 0.18, b = y0 - 0.85;
    caja(0.45, 3.95, b, t, -0.28, 0.05, 'liso', W2);
    caja(0.38, 4.02, t, t + 0.08, -0.36, 0.05, 'liso', W3);
    for (let k = 0; k < 4; k++)
      caja(0.55, 3.85, b + 0.07 + k * 0.15, b + 0.13 + k * 0.15, -0.32, -0.28, 'liso', 0xc3c1ba);
  });
  // small grille in the second-floor narrow light
  for (let k = 0; k < 4; k++)
    caja(9.82 + k * 0.11, 9.85 + k * 0.11, 4.4, 5.6, 0.08, 0.12, 'metal', 0xe4e4e0);

  // phone banner, third floor
  caja(7.8, 12.05, 7.2, 8.45, -0.19, -0.09, 'liso', 0x4d6a48);
  aviso('frente', 7.88, 11.97, 7.29, 8.37, -0.2, '315-382 42 75 / 673 37 78', {fondo: 0xe9ecd2, tinta: 0x234a2c});

  // deep top fascia
  caja(0, 13.6, 11.95, 13.1, -0.4, 0.2, 'liso', W3);
  caja(0, 13.6, 13.1, 13.16, -0.44, 0.24, 'liso', W2);

  // ---------- glazed penthouse ----------
  const px0 = 0.25, px1 = 13.25, pz0 = 0.35, pz1 = 6.8;
  caja(px0, px1, T, 14.95, pz0, pz1, 'liso', 0xd5dbd9);
  const GL = 0xb4c4c4;
  const xs = [0.25, 2.2, 4.15, 6.1, 8.05, 10.0, 12.35, 13.25];
  for (let i = 0; i < xs.length - 1; i++) {
    ventana('frente', xs[i], xs[i + 1], 13.1, 13.7, pz0, {vidrio: GL, marco: FR, grosor: 0.05});
    ventana('frente', xs[i], xs[i + 1], 13.7, 14.93, pz0, {vidrio: GL, marco: FR, grosor: 0.05});
  }
  rejilla(pz0, pz1, 13.1, 14.93, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, px1, {vidrio: GL, marco: FR, grosor: 0.05, ny: 2});
    ventana('izq', a0, a1, y0, y1, px0, {vidrio: GL, marco: FR, grosor: 0.05, ny: 2});
  });
  rejilla(px0, px1, 13.1, 14.93, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, pz1, {vidrio: GL, marco: FR, grosor: 0.05});
  });
  caja(0.1, 13.4, 14.95, 15.07, 0.15, 7.0, 'metal', 0xc9ccca);
  for (let i = 0; i < 6; i++)
    techo(0.9 + i * 2.1, 1.6 + i * 2.1, 0.5, 6.7, 15.09, 'liso', 0xe9e4cc);
  for (let i = 0; i <= 12; i++) {
    const x = 0.2 + i * 1.08;
    caja(x, x + 0.05, 15.07, 15.12, 0.15, 7.0, 'metal', 0xb5b8b6);
  }
  // rear stair head
  caja(1.0, 4.2, T, 14.9, 10.5, 14.2, 'liso', W2);
  caja(0.9, 4.3, 14.9, 15.02, 10.4, 14.3, 'concreto', ROOF);
  pano('frente', 2.0, 2.9, T, 14.75, 10.48, 'metal', 0x7b7f80);

  // ---------- ground floor ----------
  // piers
  const piers = [[0, 0.25], [3.2, 3.45], [6.6, 6.85], [9.75, 9.95], [13.35, 13.6]];
  for (const [a, b] of piers) caja(a, b, 0, 3.2, 0, 1.3, 'liso', W);

  // 1: restaurant, open dark front
  pano('frente', 0.25, 3.2, 0, 3.2, 1.28, 'liso', DARK);
  ventana('frente', 0.35, 1.75, 0.9, 2.5, 1.27, {vidrio: 0x332d2a, marco: 0x4a3429, nx: 2});
  pano('frente', 1.95, 3.05, 0, 2.4, 1.26, 'vidrio', 0x211d1c);
  caja(0.25, 1.75, 0, 0.9, 1.1, 1.3, 'liso', 0x5b3526);
  caja(0.15, 3.35, 2.65, 3.3, -0.2, 0.3, 'liso', 0xd9781f);
  aviso('frente', 0.15, 3.35, 2.65, 3.3, -0.21, 'El Empanizao', {fondo: 0xe8842a, tinta: 0x2c3a16});
  caja(0.02, 0.24, 0.9, 2.4, -0.06, 0, 'liso', 0xd2b23c);

  // 2: white panelled garage door
  caja(3.45, 6.6, 0, 3.2, 0.2, 1.3, 'liso', W2);
  caja(3.45, 6.6, 2.75, 3.2, 0.08, 0.2, 'liso', W);
  for (let i = 0; i <= 12; i++) {
    const x = 3.5 + i * 0.253;
    caja(x, x + 0.04, 0.05, 2.75, 0.15, 0.2, 'metal', 0xf2f1ed);
  }
  for (const y of [0.05, 0.95, 1.85, 2.67])
    caja(3.45, 6.6, y, y + 0.07, 0.13, 0.2, 'metal', 0xf2f1ed);

  // 3: Meren Gurt
  caja(6.85, 9.75, 0, 3.2, 0.8, 1.3, 'liso', 0xb51f4c);
  ventana('frente', 6.95, 8.55, 0.75, 2.55, 0.8, {vidrio: 0x8b4a5c, marco: FR, nx: 2});
  ventana('frente', 8.65, 9.65, 0, 2.55, 0.8, {vidrio: 0x5c4148, marco: FR});
  caja(6.85, 8.55, 0, 0.5, 0.35, 0.8, 'liso', 0xd6255c);
  caja(6.8, 9.8, 2.7, 3.4, -0.2, 0.8, 'liso', W3);
  aviso('frente', 6.85, 8.4, 2.77, 3.33, -0.21, 'MEREN', {fondo: 0xf5f4f0, tinta: 0xe0286a});
  aviso('frente', 8.4, 9.75, 2.77, 3.33, -0.21, 'GURT', {fondo: 0xf5f4f0, tinta: 0x55c5bd});

  // 4: computer shop
  caja(9.95, 13.35, 0, 3.2, 0.7, 1.3, 'liso', 0x39403f);
  ventana('frente', 9.95, 10.95, 0.1, 2.6, 0.3, {vidrio: 0x6f8b85, marco: 0xc9cecb});
  ventana('frente', 12.2, 13.35, 0.1, 2.6, 0.3, {vidrio: 0x6f8b85, marco: 0xc9cecb, ny: 4});
  caja(9.95, 10.95, 0, 2.65, 0.32, 0.7, 'liso', 0x65736f);
  caja(12.2, 13.35, 0, 2.65, 0.32, 0.7, 'liso', 0x65736f);
  pano('frente', 10.95, 12.2, 0, 2.6, 0.68, 'vidrio', 0x25302f);
  caja(9.95, 13.35, 2.6, 3.2, 0.25, 0.7, 'liso', 0x2f3534);
  aviso('frente', 11.0, 12.4, 2.62, 2.88, 0.24, 'PCs al mejor precio', {fondo: 0x101512, tinta: 0x4dff67});
  aviso('frente', 10.15, 10.7, 1.1, 1.8, 0.2, 'PC', {fondo: 0xf0efeb, tinta: 0xc62d2d});
  // folded yellow gate on the left of the shop
  caja(9.72, 9.98, 0, 2.7, -0.08, 0, 'metal', 0xc99a24);
  for (let i = 0; i < 4; i++)
    caja(9.73 + i * 0.066, 9.76 + i * 0.066, 0, 2.7, -0.13, -0.08, 'metal', 0xe8bd3c);
  // faded cream sign board over the shop
  caja(9.85, 13.55, 2.92, 3.65, -0.3, 0.25, 'liso', 0xe9e3bd);
  aviso('frente', 9.85, 13.55, 2.92, 3.65, -0.31, 'VENTA DE COMPUTADORES', {fondo: 0xece7c6, tinta: 0xd0c48c});
  // small poster on the right pier
  caja(13.36, 13.59, 1.2, 2.5, -0.05, 0, 'liso', 0x2f6fae);

  // ---------- rear and patio ----------
  const rear = [[0.9, 2.5], [4.0, 5.6]];
  const levels = [[1.0, 2.4], [4.4, 5.9], [7.3, 8.7], [10.15, 11.5]];
  for (const [y0, y1] of levels) {
    for (const [a0, a1] of rear)
      ventana('fondo', a0, a1, y0, y1, 22.35, {vidrio: G, marco: FR, nx: 2});
    ventana('fondo', 11.1, 12.9, y0, y1, 22.3, {vidrio: G, marco: FR, nx: 2});
    ventana('fondo', 8.2, 9.9, y0, y1, 15.5, {vidrio: G, marco: FR, nx: 2});
    ventana('der', 17.5, 19.5, y0, y1, 7.65, {vidrio: G, marco: FR, nx: 2});
    ventana('izq', 17.5, 19.5, y0, y1, 10.45, {vidrio: G, marco: FR, nx: 2});
  }
  pano('fondo', 6.2, 7.1, 0, 2.2, 22.37, 'metal', 0x70757a);
}
