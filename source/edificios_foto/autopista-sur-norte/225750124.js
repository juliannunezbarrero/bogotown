export const medidas = { ancho: 23.7, fondo: 19.8, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e3, W2 = 0xd6d6d2, K = 0x26272a, K2 = 0x34353a, G = 0x7d7a74, RD = 0x55514c;
  const GL = 0x8fa3a6, GD = 0x3c474b, FR = 0xf0f0ec, BR = 0x9a5a42, TC = 0x8a5a45;

  // side wall quad between two depths, following a sloping top
  const lado = (x, z0, y0, z1, y1, yb, c) =>
    cuad([x, yb, z0], [x, y0, z0], [x, y1, z1], [x, yb, z1], 'liso', c);
  // sloping parapet
  const aleta = (x0, x1, z0, y0, z1, y1, yb, c) => {
    lado(x0, z0, y0, z1, y1, yb, c);
    lado(x1, z0, y0, z1, y1, yb, c);
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', c);
    pano('frente', x0, x1, yb, y0, z0, 'liso', c);
    pano('fondo', x0, x1, yb, y1, z1, 'liso', c);
  };

  // ================= HOUSE 1 (left, set back, grey roof) =================
  const r1 = z => 6.2 + (z - 4.7) * 0.31;
  const zr1 = 10.5, yr1 = r1(10.5);
  caja(0.4, 3.7, 0, 6.1, 4.85, 15.8, 'liso', W);
  caja(3.7, 8.8, 0, 6.1, 6.6, 15.8, 'liso', W);
  caja(0.4, 5.6, 0, 5.6, 15.8, 19.7, 'liso', W);
  caja(0.4, 5.6, 5.6, 5.75, 15.8, 19.7, 'concreto', G);
  // terrace with white parapet and planter
  caja(3.7, 8.8, 0, 3.5, 4.8, 6.6, 'liso', W);
  caja(3.7, 8.8, 3.5, 4.4, 4.8, 5.0, 'liso', W);
  caja(3.7, 8.8, 4.4, 4.65, 4.78, 5.15, 'ladrillo', TC);
  rejilla(3.9, 8.7, 4.6, 4.9, 8, 1, (a0, a1, y0, y1, i) => {
    caja(a0 + 0.08, a1 - 0.08, y0, y1 + (i % 3) * 0.12, 4.85, 5.1, 'liso', i % 2 ? 0x5f7040 : 0x76804e);
  });
  // recessed black wall of the terrace
  caja(3.7, 8.8, 3.5, r1(6.45) - 0.03, 6.45, 6.65, 'liso', K);
  ventana('frente', 4.1, 5.7, 3.6, 5.8, 6.45, {vidrio: GD, marco: FR, nx: 2});
  ventana('frente', 6.6, 8.2, 4.4, 5.8, 6.45, {vidrio: GD, marco: K2, nx: 2});
  // roof
  inclinado(0.4, 3.7, 6.2, 4.7, yr1, zr1, 'concreto', G);
  inclinado(3.7, 8.8, r1(6.35), 6.35, yr1, zr1, 'concreto', G);
  inclinado(0.4, 8.8, yr1, zr1, 6.15, 15.8, 'concreto', G);
  caja(0.4, 3.75, 6.02, 6.2, 4.7, 4.9, 'liso', K2);
  caja(3.7, 8.8, r1(6.35) - 0.16, r1(6.35), 6.35, 6.5, 'liso', K2);
  caja(0.4, 8.8, yr1 - 0.08, yr1 + 0.06, 10.38, 10.62, 'concreto', 0x68655f);
  lado(3.7, 4.85, r1(4.85), 6.6, r1(6.6), 6.05, K);
  for (const x of [0.4, 8.8]) {
    const a = x < 1 ? 4.85 : 6.6;
    lado(x, a, r1(a), zr1, yr1, 6.05, W);
    lado(x, zr1, yr1, 15.8, 6.15, 6.05, W);
  }
  // black roof strip beside the middle house
  cuad([7.5, r1(6.4) + 0.04, 6.4], [8.8, r1(6.4) + 0.04, 6.4], [8.8, yr1 + 0.04, zr1], [6.7, yr1 + 0.04, zr1], 'liso', K2);
  // skylight, vents and dish
  caja(5.2, 6.5, 6.9, 7.3, 7.0, 8.0, 'metal', 0x55585a);
  inclinado(5.28, 6.42, 7.31, 7.05, 7.33, 7.95, 'vidrio', GL);
  caja(3.45, 3.65, 7.2, 8.15, 9.0, 9.2, 'metal', K);
  caja(3.36, 3.74, 8.15, 8.25, 8.9, 9.3, 'metal', K);
  caja(4.2, 4.4, 7.2, 8.1, 9.0, 9.2, 'metal', K);
  caja(3.95, 4.7, 7.4, 7.75, 9.2, 9.7, 'metal', K2);
  caja(6.9, 6.96, 7.2, 8.05, 8.7, 8.76, 'metal', 0x8a8a88);
  cuad([6.6, 7.9, 8.6], [7.1, 7.75, 8.7], [7.25, 8.2, 8.85], [6.75, 8.35, 8.75], 'metal', 0xc4c5c3);
  // left party wall and tall chimney
  aleta(0.4, 0.62, 4.75, 6.45, 10.5, yr1 + 0.25, 5.9, W);
  caja(0.4, 0.95, 6, 8.8, 5.5, 6.5, 'liso', W);
  // front bay
  ventana('frente', 0.75, 2.7, 4.75, 5.95, 4.85, {vidrio: GL, marco: FR, nx: 3, grosor: 0.09});
  ventana('frente', 2.9, 3.6, 3.95, 5.95, 4.85, {vidrio: GL, marco: FR, ny: 3});
  caja(0.62, 2.8, 3.5, 4.68, 4.76, 4.9, 'liso', K);
  // ground floor
  ventana('frente', 0.9, 3.1, 0.9, 2.5, 4.85, {vidrio: GD, marco: FR, nx: 3});
  caja(4.1, 5.1, 0, 2.3, 4.75, 4.85, 'liso', 0x4a3428);
  ventana('frente', 5.8, 8.2, 0.9, 2.4, 4.8, {vidrio: GD, marco: FR, nx: 3});

  // ================= HOUSE 2 (middle, tall and black) =================
  caja(8.8, 16.4, 0, 6.6, 4.1, 13.1, 'liso', W);
  caja(8.8, 12.3, 0, 5.8, 13.1, 15.9, 'liso', W);
  caja(8.8, 12.3, 5.8, 5.95, 13.1, 15.9, 'concreto', RD);
  // attic: white gabled side walls, black front
  const zr2 = 6.0, yr2 = 9.7, yf2 = 9.35, yb2 = 6.8;
  for (const x of [8.8, 16.4]) {
    lado(x, 4.0, yf2, zr2, yr2, 6.5, W);
    lado(x, zr2, yr2, 13.1, yb2, 6.5, W);
  }
  caja(8.98, 16.22, 4.2, yf2, 3.95, 4.2, 'liso', K);
  caja(8.8, 8.98, 0, yf2, 3.85, 4.2, 'liso', W);
  caja(16.22, 16.4, 0, yf2, 3.85, 4.2, 'liso', W);
  inclinado(8.8, 16.4, yf2 + 0.06, 3.8, yr2 + 0.04, zr2, 'concreto', K2);
  inclinado(8.8, 16.4, yr2 + 0.04, zr2, yb2 + 0.02, 13.1, 'concreto', RD);
  pano('fondo', 8.8, 16.4, 6.5, yb2, 13.1, 'liso', W);
  caja(8.8, 16.4, yf2 - 0.1, yf2 + 0.07, 3.8, 4.0, 'liso', K2);
  // shingle courses on the black front
  for (let y = 7.6; y < 9.2; y += 0.3) caja(9.2, 9.95, y, y + 0.03, 3.93, 3.96, 'liso', K2);
  caja(9.2, 9.27, 7.3, 9.3, 3.88, 3.96, 'metal', K2);
  // attic windows
  ventana('frente', 10.1, 12.15, 8.0, 8.95, 3.95, {vidrio: GL, marco: FR, nx: 3, grosor: 0.08});
  ventana('frente', 13.2, 15.3, 7.6, 9.0, 3.95, {vidrio: 0xa9b3b1, marco: FR, nx: 3, grosor: 0.09});
  // first floor bay
  caja(9.0, 13.1, 0, 6.7, 2.1, 4.1, 'liso', W);
  caja(8.8, 9.0, 0, 6.7, 2.9, 4.1, 'liso', W);
  caja(8.9, 13.2, 6.65, 6.82, 1.93, 2.15, 'liso', K2);
  inclinado(8.8, 13.2, 6.82, 1.93, 7.4, 3.95, 'concreto', K2);
  lado(8.8, 1.95, 6.82, 3.95, 7.4, 6.65, W);
  lado(13.2, 1.95, 6.82, 3.95, 7.4, 6.65, K);
  caja(12.0, 12.9, 7.0, 7.3, 2.8, 3.5, 'metal', 0x4a4c4e);
  inclinado(12.05, 12.85, 7.31, 2.85, 7.33, 3.45, 'vidrio', GL);
  ventana('frente', 9.15, 11.75, 5.1, 6.55, 2.1, {vidrio: 0xa9b3b1, marco: FR, nx: 3, grosor: 0.1});
  ventana('frente', 12.0, 12.95, 4.5, 6.55, 2.1, {vidrio: GL, marco: FR, nx: 2, ny: 4, grosor: 0.09});
  ventana('izq', 2.2, 2.8, 5.1, 6.55, 9.0, {vidrio: GL, marco: FR});
  caja(9.0, 11.88, 3.8, 5.02, 1.98, 2.15, 'liso', K);
  caja(11.88, 13.1, 3.8, 4.42, 1.98, 2.15, 'liso', K);
  // right half: terrace and steep black roof
  caja(13.1, 16.4, 0, 4.2, 2.1, 4.1, 'liso', W);
  caja(13.1, 16.4, 4.1, 4.3, 2.0, 2.2, 'liso', W2);
  baranda('frente', 13.15, 16.35, 4.3, 2.1, {alto: 0.95, color: 0xb9bdbd, vidrio: 0x9fb0b0});
  caja(13.1, 15.9, 4.2, 5.5, 3.0, 4.0, 'liso', K);
  inclinado(13.1, 15.9, 5.45, 2.88, 7.35, 3.95, 'concreto', K);
  lado(15.9, 2.95, 5.52, 3.95, 7.35, 5.4, K);
  lado(13.1, 2.95, 5.52, 3.95, 7.35, 5.4, K);
  cuad([13.6, 6.2, 3.24], [14.8, 6.2, 3.24], [14.8, 6.95, 3.66], [13.6, 6.95, 3.66], 'vidrio', GL);
  ventana('frente', 13.4, 15.6, 4.25, 5.35, 3.0, {vidrio: GD, marco: FR, nx: 3});
  // ground floor: garage opening, brick panel, door
  pano('frente', 9.5, 12.0, 0, 2.7, 2.08, 'liso', 0x1d1d1f);
  rejilla(9.5, 12.0, 0.05, 2.65, 5, 1, (a0, a1, y0, y1) => {
    caja(a0 + 0.04, a1 - 0.04, y0, y1, 2.02, 2.1, 'metal', 0x3a3b3d);
  });
  caja(12.3, 14.3, 0, 3.0, 2.0, 2.12, 'ladrillo', BR);
  caja(14.6, 15.6, 0, 2.3, 2.02, 2.12, 'liso', 0x4a3428);
  ventana('frente', 12.6, 14.0, 1.0, 2.4, 2.0, {vidrio: GD, marco: FR, nx: 2});
  // chimneys and dark rooftop tank
  caja(8.8, 9.35, 6.5, 9.95, 4.9, 5.8, 'liso', W);
  caja(9.4, 9.95, 9.4, 10.15, 5.0, 5.55, 'metal', 0x2b3338);
  caja(9.48, 9.87, 10.15, 10.27, 5.08, 5.47, 'metal', 0x2b3338);
  caja(15.6, 16.35, 9.0, 10.2, 5.8, 6.6, 'liso', W2);

  // ================= HOUSE 3 (right, white, dark roof) =================
  const r3 = z => 6.1 + z * 0.3;
  const zr3 = 6.0, yr3 = r3(6);
  caja(16.4, 23.5, 0, 6.05, 1.7, 10.0, 'liso', W);
  caja(16.4, 18.8, 0, 5.7, 10.0, 13.1, 'liso', W);
  caja(16.4, 18.8, 5.7, 5.85, 10.0, 13.1, 'concreto', RD);
  caja(16.4, 19.6, 0, 6.05, 0.15, 1.7, 'liso', W);
  caja(21.4, 23.5, 0, 6.05, 0.15, 1.7, 'liso', W);
  caja(19.6, 21.4, 0, 3.5, 0.15, 1.7, 'liso', W);
  caja(19.6, 21.4, 5.85, 6.05, 0.15, 1.7, 'liso', W2);
  // roof
  inclinado(16.4, 23.5, 6.12, 0.02, yr3, zr3, 'concreto', RD);
  inclinado(16.4, 23.5, yr3, zr3, 6.25, 10.0, 'concreto', RD);
  caja(16.4, 23.5, 5.97, 6.12, 0.02, 0.2, 'liso', K2);
  pano('fondo', 16.4, 23.5, 6.0, 6.25, 10.0, 'liso', W);
  for (const x of [16.4, 23.5]) {
    lado(x, 0.15, r3(0.15), zr3, yr3, 6.0, W);
    lado(x, zr3, yr3, 10.0, 6.25, 6.0, W);
  }
  // dark coping on the left party wall, raised parapet on the right
  aleta(16.4, 16.56, 0.05, 6.2, zr3, yr3 + 0.08, 6.0, K2);
  aleta(23.25, 23.5, 0.05, 6.65, zr3, yr3 + 0.4, 5.9, W);
  // black roof lights
  caja(17.5, 19.1, 7.1, 7.95, 4.2, 5.3, 'metal', K);
  caja(20.3, 22.0, 7.1, 7.95, 4.2, 5.3, 'metal', K);
  pano('frente', 17.6, 19.0, 7.5, 7.88, 4.18, 'vidrio', GD);
  pano('frente', 20.4, 21.9, 7.5, 7.88, 4.18, 'vidrio', GD);
  // first floor
  ventana('frente', 16.75, 19.3, 4.6, 5.8, 0.15, {vidrio: GL, marco: FR, nx: 4, grosor: 0.09});
  caja(16.65, 19.4, 3.5, 4.52, 0.06, 0.2, 'liso', K);
  ventana('frente', 19.8, 21.2, 3.55, 5.7, 1.7, {vidrio: GL, marco: FR, nx: 2, ny: 2});
  baranda('frente', 19.62, 21.38, 3.5, 0.25, {alto: 0.95, color: 0x3a3b3d, cada: 0.15});
  ventana('frente', 21.75, 23.1, 4.3, 5.7, 0.15, {vidrio: GD, marco: FR, nx: 5, ny: 5, grosor: 0.05});
  // ground floor
  ventana('frente', 16.9, 19.1, 0.9, 2.5, 0.15, {vidrio: GD, marco: FR, nx: 3});
  caja(19.95, 21.05, 0, 2.3, 0.06, 0.18, 'liso', 0x4a3428);
  ventana('frente', 21.75, 23.1, 0.9, 2.4, 0.15, {vidrio: GD, marco: FR, nx: 2});

  // ================= REAR FACADES =================
  for (const y of [0.9, 3.7]) {
    ventana('fondo', 1.0, 2.7, y, y + 1.4, 19.7, {vidrio: GD, marco: FR, nx: 2});
    ventana('fondo', 3.4, 5.0, y, y + 1.4, 19.7, {vidrio: GD, marco: FR, nx: 2});
    ventana('fondo', 6.2, 8.2, y, y + 1.4, 15.8, {vidrio: GD, marco: FR, nx: 3});
    ventana('fondo', 9.4, 11.6, y, y + 1.4, 15.9, {vidrio: GD, marco: FR, nx: 3});
    ventana('fondo', 13.0, 15.6, y, y + 1.4, 13.1, {vidrio: GD, marco: FR, nx: 3});
    ventana('fondo', 16.8, 18.4, y, y + 1.4, 13.1, {vidrio: GD, marco: FR, nx: 2});
    ventana('fondo', 19.4, 21.0, y, y + 1.4, 10.0, {vidrio: GD, marco: FR, nx: 2});
    ventana('fondo', 21.6, 23.0, y, y + 1.4, 10.0, {vidrio: GD, marco: FR, nx: 2});
  }
}
