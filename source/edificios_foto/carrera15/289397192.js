export const medidas = { ancho: 12.1, fondo: 25.2, alto: 14.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa39a8a, CON2 = 0x8f887c, BEIGE = 0xb5a78f, BRICK = 0xa98f68, DARKB = 0x745338;
  const WHITE = 0xe2e2de, GLASS = 0x73828f, BLUEG = 0x3c5478, DARK = 0x23252a, ALU = 0xc9ccce;
  const R = 1.3; // depth of the recesses
  const W = 12.1;
  // underside of projecting or recessed slabs
  const sof = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- main volumes ----------
  caja(0, W, 0, 11.45, R, 19, 'concreto', CON);
  caja(0, W, 0, 3.2, 19, 25.2, 'concreto', CON2);
  caja(0, 6.6, 2.95, 10.75, 0, R, 'concreto', BEIGE);
  sof(0, 6.6, 0, R, 2.94, 0x77736c);
  caja(11.85, W, 0, 10.75, 0, R, 'liso', 0xcfcdc6);

  // ---------- left bay: brick spandrels ----------
  caja(0.12, 6.42, 5.62, 6.18, -0.05, 0, 'ladrillo', BRICK);
  caja(0, 6.6, 5.5, 5.62, -0.09, 0, 'concreto', CON);
  caja(0.12, 6.42, 8.27, 9.08, -0.05, 0, 'ladrillo', BRICK);
  caja(0, 6.6, 8.13, 8.27, -0.09, 0, 'concreto', CON);
  caja(0.12, 6.42, 6.18, 6.24, -0.1, 0, 'concreto', CON);
  caja(0.12, 6.42, 9.08, 9.14, -0.1, 0, 'concreto', CON);

  // second floor showcase
  ventana('frente', 0.12, 0.62, 3.43, 5.48, 0, {vidrio: 0x59626a, marco: 0x55585a, grosor: 0.05, nx: 3, ny: 8});
  ventana('frente', 0.62, 3.38, 3.43, 5.48, 0, {vidrio: 0x7d868b, marco: ALU, grosor: 0.05});
  ventana('frente', 3.38, 6.4, 3.43, 5.48, 0, {vidrio: 0x7d868b, marco: ALU, grosor: 0.05});

  // third floor: narrow + large, large + narrow
  const w3 = {vidrio: GLASS, marco: 0xd6d6d2, grosor: 0.06};
  ventana('frente', 0.15, 0.65, 6.25, 8.12, 0, w3);
  ventana('frente', 0.65, 3.2, 6.25, 8.12, 0, w3);
  ventana('frente', 3.42, 5.95, 6.25, 8.12, 0, w3);
  ventana('frente', 5.95, 6.4, 6.25, 8.12, 0, w3);
  caja(3.2, 3.42, 6.24, 8.13, -0.07, 0, 'liso', 0xa08257);

  // fourth floor: three lights per window
  const w4 = {vidrio: 0x7e92a8, marco: 0xd2d2cc, grosor: 0.055};
  const f4 = [[0.15, 0.95], [0.95, 2.4], [2.4, 3.2], [3.45, 4.35], [4.35, 5.6], [5.6, 6.4]];
  for (let i = 0; i < f4.length; i++) {
    ventana('frente', f4[i][0], f4[i][1], 9.15, 10.62, 0, w4);
    caja(f4[i][0] + 0.05, f4[i][1] - 0.05, 9.56, 9.595, -0.05, 0, 'metal', 0xd2d2cc);
  }
  caja(3.2, 3.45, 9.14, 10.75, -0.07, 0, 'concreto', BEIGE);
  // pillar between the bays
  caja(6.42, 6.6, 3.4, 10.75, -0.1, 0, 'concreto', BEIGE);

  // ---------- right bay: slabs and balconies ----------
  const slab = (y0, y1, z0, col) => {
    caja(6.6, 11.85, y0, y1, z0, R, 'concreto', col);
    sof(6.6, 11.85, z0, R, y0 - 0.005, 0xc4c2bc);
  };
  slab(2.95, 3.4, -0.12, 0x9a9084);
  slab(5.55, 5.87, -0.1, CON);
  slab(8.3, 8.65, -0.1, CON);
  // white linings
  pano('frente', 6.6, 11.85, 3.4, 5.55, R - 0.01, 'liso', WHITE);
  pano('frente', 6.6, 11.85, 5.87, 8.3, R - 0.01, 'liso', 0xd5d5d0);
  pano('frente', 6.6, 11.85, 8.65, 10.75, R - 0.01, 'liso', 0xcfcec8);
  pano('der', 0, R, 3.4, 5.55, 6.61, 'liso', WHITE);
  pano('der', 0, R, 5.87, 8.3, 6.61, 'liso', 0xd5d5d0);
  pano('der', 0, R, 8.65, 10.75, 6.61, 'liso', 0xcfcec8);

  // second floor white showroom with dark openings
  ventana('frente', 7.45, 8.12, 3.42, 5.3, R - 0.02, {vidrio: 0x30353a, marco: 0x8b8e90, grosor: 0.04});
  ventana('frente', 10.3, 11.3, 3.42, 5.3, R - 0.02, {vidrio: 0x30353a, marco: 0x8b8e90, grosor: 0.04, nx: 2});
  caja(6.6, 6.68, 3.4, 5.55, -0.06, 0.02, 'metal', 0xf0f0ee);
  caja(6.8, 6.86, 3.4, 5.55, -0.06, 0.02, 'metal', 0xf0f0ee);
  caja(6.68, 6.8, 3.4, 5.55, -0.02, 0.02, 'liso', 0x3a3d40);
  caja(11.6, 11.66, 3.4, 5.55, -0.06, 0.02, 'metal', 0xf0f0ee);
  caja(11.77, 11.85, 3.4, 5.55, -0.06, 0.02, 'metal', 0xf0f0ee);
  caja(11.66, 11.77, 3.4, 5.55, -0.02, 0.02, 'liso', 0x3a3d40);
  caja(6.86, 11.6, 3.4, 3.46, -0.05, 0.02, 'metal', 0xf0f0ee);
  caja(6.86, 11.6, 5.49, 5.55, -0.05, 0.02, 'metal', 0xf0f0ee);
  for (let i = 0; i < 9; i++) {
    const x = 7.2 + i * 0.5;
    caja(x, x + 0.09, 5.32, 5.55, 0.3, 0.42, 'liso', 0x1c1c1e);
  }

  // third floor balcony, glass balustrade
  const g3 = {vidrio: 0x5f7484, marco: 0xc2c6c8, grosor: 0.06};
  ventana('frente', 6.68, 7.4, 5.9, 8.15, R - 0.02, g3);
  ventana('frente', 7.4, 9.35, 5.9, 8.15, R - 0.02, g3);
  ventana('frente', 9.35, 11.4, 5.9, 8.15, R - 0.02, g3);
  baranda('frente', 6.62, 11.84, 5.87, -0.04, {alto: 0.98, color: 0xc8cccd, vidrio: 0xa9bcbc});
  const pots = [7.9, 8.6, 9.0, 10.3];
  for (let i = 0; i < pots.length; i++) {
    const x = pots[i];
    caja(x, x + 0.34, 5.87, 6.12, 0.15, 0.42, 'liso', 0x8a5a40);
    caja(x + 0.04, x + 0.3, 6.12, 6.42 + (i % 2) * 0.12, 0.18, 0.38, 'liso', 0x465c36);
  }

  // fourth floor balcony, white bars
  const g4 = {vidrio: 0x6d8094, marco: 0xc9c8c2, grosor: 0.06};
  ventana('frente', 6.68, 7.25, 8.68, 10.5, R - 0.02, g4);
  ventana('frente', 7.25, 8.65, 8.68, 10.5, R - 0.02, g4);
  ventana('frente', 8.65, 10.05, 8.68, 10.5, R - 0.02, g4);
  ventana('frente', 10.05, 11.45, 8.68, 10.5, R - 0.02, g4);
  baranda('frente', 6.62, 11.84, 8.65, -0.04, {alto: 0.85, color: 0xe6e6e2, cada: 0.14});
  aviso('frente', 9.15, 9.8, 9.5, 9.85, R - 0.1, 'ARRIENDO', {fondo: 0x2857b0, tinta: 0xffffff});

  // rental signs on the left windows
  aviso('frente', 1.2, 2.15, 10.2, 10.5, -0.075, '3115981932', {fondo: 0xe8ebf0, tinta: 0x24488f});
  aviso('frente', 4.6, 5.35, 10.2, 10.52, -0.075, 'ARRIENDO', {fondo: 0x2857b0, tinta: 0xffffff});

  // ---------- brown brick cornice ----------
  caja(0, W, 10.75, 11.4, -0.45, R, 'ladrillo', DARKB);
  sof(0, W, -0.45, R, 10.745, 0xaaa294);
  caja(0, W, 11.4, 11.5, -0.5, R, 'concreto', 0x8c8172);
  baranda('frente', 0.3, 11.8, 11.5, -0.35, {alto: 0.85, color: 0xc4c9cc, vidrio: 0x8fa2ae});
  baranda('izq', -0.35, 1.0, 11.5, 0.3, {alto: 0.85, color: 0xc4c9cc, vidrio: 0x8fa2ae});
  baranda('der', -0.35, 1.0, 11.5, 11.8, {alto: 0.85, color: 0xc4c9cc, vidrio: 0x8fa2ae});

  // ---------- set-back penthouse ----------
  techo(0, W, R, 19, 11.46, 'concreto', 0x85817a);
  caja(0.3, 11.8, 11.45, 13.25, 1.0, 12, 'ladrillo', 0x8d7a62);
  const wp = {vidrio: BLUEG, marco: 0x3b4048, grosor: 0.05};
  const pent = [[0.55, 3.45, 3], [3.8, 6.55, 3], [8.2, 11.6, 3]];
  for (let i = 0; i < pent.length; i++) {
    ventana('frente', pent[i][0], pent[i][1], 11.55, 13.12, 1.0,
      {vidrio: wp.vidrio, marco: wp.marco, grosor: wp.grosor, nx: pent[i][2]});
  }
  caja(6.6, 8.15, 11.5, 13.25, 0.93, 1.0, 'ladrillo', 0x858582);
  for (let i = 0; i < 6; i++) {
    caja(6.6, 8.15, 11.68 + i * 0.26, 11.72 + i * 0.26, 0.9, 0.93, 'liso', 0x6b6c6b);
  }
  // roof with thin metal edge
  caja(0.1, 12.0, 13.25, 13.36, 0.35, 12.2, 'metal', 0x4c4f52);
  sof(0.1, 12.0, 0.35, 1.0, 13.245, 0x6b6a66);
  caja(0.1, 12.0, 13.36, 13.42, 0.3, 0.5, 'metal', 0xcfd6da);
  techo(0.1, 12.0, 0.5, 12.2, 13.37, 'concreto', 0x7b7c7c);
  for (let i = 1; i < 12; i++) {
    caja(0.1 + i * 0.99, 0.14 + i * 0.99, 13.36, 13.4, 0.5, 12.2, 'metal', 0x8b8e90);
  }
  caja(0.5, 0.54, 13.36, 14.1, 0.7, 0.74, 'metal', 0x55585a);
  caja(8.4, 10.2, 13.36, 14.0, 9, 11, 'concreto', 0xa5a29a);
  ventana('fondo', 1.2, 4.6, 11.7, 12.95, 12, {vidrio: BLUEG, marco: 0x5a5e62, nx: 3});
  ventana('fondo', 7, 10.6, 11.7, 12.95, 12, {vidrio: BLUEG, marco: 0x5a5e62, nx: 3});
  // rear terrace parapets
  caja(0, 0.15, 11.45, 12.05, R, 19, 'concreto', CON2);
  caja(11.95, W, 11.45, 12.05, R, 19, 'concreto', CON2);
  caja(0.15, 11.95, 11.45, 12.05, 18.85, 19, 'concreto', CON2);

  // ---------- ground floor, left: restaurant ----------
  caja(0, 0.22, 0, 2.95, 0, R, 'ladrillo', 0x6f4a3a);
  caja(6.42, 6.6, 0, 2.95, 0, R, 'liso', 0x4a4744);
  caja(0.22, 6.42, 0, 0.08, 0, R, 'concreto', 0x6d6a66);
  pano('frente', 0.22, 6.42, 0.08, 2.95, R - 0.01, 'liso', DARK);
  ventana('frente', 0.35, 2.75, 0.1, 2.35, R - 0.02, {vidrio: 0x2b3135, marco: 0x3c3f42, nx: 2});
  pano('frente', 2.85, 3.75, 0.08, 2.3, R - 0.03, 'liso', 0xd3d5d2);
  ventana('frente', 3.85, 5.0, 0.1, 2.35, R - 0.02, {vidrio: 0x262b2f, marco: 0x3c3f42});
  caja(5.1, 6.36, 0.08, 2.05, 0.75, R, 'liso', 0x2c5a94);
  ventana('frente', 5.17, 6.29, 0.4, 1.75, 0.75, {vidrio: 0x5a7480, marco: 0xb9bfc2, grosor: 0.05, nx: 2, ny: 4});
  aviso('frente', 4.7, 6.36, 2.12, 2.65, 0.7, "CIGARRERIA ANDRU'S", {fondo: 0x1f2022, tinta: 0xd8d2bd});
  caja(4.7, 6.42, 2.1, 2.67, 0.71, R, 'liso', 0x1f2022);

  // fascia of the bridal shop
  caja(0, 6.6, 2.95, 3.4, -0.1, 0, 'liso', 0x2a2c30);
  aviso('frente', 1.6, 5.2, 3.0, 3.36, -0.115, 'ANAIS  ANAIS', {fondo: 0x2a2c30, tinta: 0xdcdcd8});

  // awning
  inclinado(0.02, 6.58, 2.55, -1.42, 2.94, 0, 'liso', 0x8b8a84);
  sof(0.02, 6.58, -1.42, -1.38, 2.54, 0x6f7072);
  caja(0.02, 6.58, 2.3, 2.56, -1.45, -1.41, 'liso', 0x4f94d2);
  cuad([0.02, 2.55, -1.42], [0.02, 2.94, 0], [0.02, 2.7, 0], [0.02, 2.32, -1.42], 'liso', 0x4584bd);
  cuad([6.58, 2.55, -1.42], [6.58, 2.94, 0], [6.58, 2.7, 0], [6.58, 2.32, -1.42], 'liso', 0x4584bd);
  aviso('frente', 1.9, 3.5, 2.32, 2.54, -1.465, 'DEL CHEFF', {fondo: 0xcfe0ee, tinta: 0x2c5f9c});
  caja(0.05, 0.11, 0, 2.5, -1.41, -1.35, 'metal', 0xbfc4c6);
  caja(6.49, 6.55, 0, 2.5, -1.41, -1.35, 'metal', 0xbfc4c6);

  // ---------- ground floor, right: entrance and mineral shop ----------
  caja(6.6, 7.5, 0, 0.12, 0, R, 'concreto', 0xa7a49d);
  pano('frente', 6.6, 7.5, 0.12, 2.95, R - 0.01, 'liso', 0x2a2725);
  ventana('frente', 6.7, 7.42, 0.12, 2.3, R - 0.02, {vidrio: 0x2d3236, marco: 0x4a4642, ny: 2});
  caja(7.5, 7.95, 0, 2.95, 0, R, 'liso', 0xd4d2cb);
  caja(7.6, 7.84, 1.55, 2.0, -0.05, 0, 'metal', 0xa9acad);
  caja(7.95, 10.95, 0, 2.95, 0.08, R, 'liso', 0x77716a);
  caja(7.95, 10.95, 0, 0.32, -0.04, 0.08, 'liso', 0x35343a);
  ventana('frente', 8.0, 8.3, 0.36, 2.22, 0.08, {vidrio: 0x8a8e8a, marco: 0x5d5a55, grosor: 0.05});
  ventana('frente', 8.3, 10.05, 0.36, 2.22, 0.08, {vidrio: 0x9a9c94, marco: 0x5d5a55, grosor: 0.06, ny: 3});
  ventana('frente', 10.05, 10.9, 0.36, 2.22, 0.08, {vidrio: 0x9a9c94, marco: 0x5d5a55, grosor: 0.06, ny: 3});
  caja(8.0, 11.84, 2.3, 2.85, -0.08, 0.08, 'liso', 0xd9d9d2);
  sof(8.0, 11.84, -0.08, 0.08, 2.295, 0x9a9a95);
  aviso('frente', 8.02, 11.82, 2.32, 2.83, -0.095, 'GEOKRISTALL', {fondo: 0xd9d9d2, tinta: 0x26242a});
  caja(10.95, 11.85, 0, 0.12, 0, R, 'concreto', 0xa7a49d);
  pano('frente', 10.95, 11.85, 0.12, 2.95, R - 0.01, 'liso', 0xc9c8c2);
  ventana('frente', 11.02, 11.78, 0.12, 2.25, R - 0.02, {vidrio: 0x4a565c, marco: 0xb9bcbc});

  // downpipes at both ends
  caja(0.01, 0.1, 3.4, 10.75, -0.18, -0.09, 'metal', 0xc6c8c8);
  caja(0.01, 0.1, 5.5, 5.6, -0.12, 0, 'metal', 0x8f9292);
  caja(11.98, 12.08, 0, 10.75, -0.1, 0, 'metal', 0xdcdedd);

  // ---------- back facade ----------
  const floors = [[4.0, 5.4], [6.6, 8.0], [9.1, 10.5]];
  for (let f = 0; f < floors.length; f++) {
    rejilla(0.6, 11.5, floors[f][0], floors[f][1], 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 19, {vidrio: GLASS, marco: 0xb9bab6, nx: 2});
    }, {margenX: 0.35, margenY: 0});
    caja(0, W, floors[f][0] - 0.75, floors[f][0] - 0.55, 19, 19.06, 'concreto', CON2);
  }
  ventana('fondo', 1.0, 4.0, 1.0, 2.4, 25.14, {vidrio: GLASS, marco: 0x8f9292, nx: 3, saliente: 0.04});
  pano('fondo', 1.0, 4.0, 1.0, 2.4, 25.2, 'vidrio', GLASS);
  pano('fondo', 5.4, 6.5, 0, 2.2, 25.2, 'metal', 0x5b5f62);
  pano('fondo', 8.0, 11.0, 1.0, 2.4, 25.2, 'vidrio', GLASS);
}
