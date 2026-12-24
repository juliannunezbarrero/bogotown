export const medidas = { ancho: 12, fondo: 25.7, alto: 10.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a6248, CONC = 0xaaa59b, WHITE = 0xdedcd5, DARK = 0x34363a;
  const BLUE = 0x1f5fc0, GLASS = 0x3d4a52, FRAME = 0xe4e4e0, ROOF = 0x77756f, STEEL = 0x46484c;
  const F = 0.2;

  // ---------- main massing ----------
  caja(0.1, 12, 0, 3.2, 1.2, 14, 'concreto', 0xb3aca0);
  caja(0.1, 12, 3.2, 6.2, 0.5, 14, 'concreto', 0xb3aca0);
  caja(7.05, 12, 0, 5.9, 14, 25.65, 'concreto', 0xaca598);
  // ground floor front, with the recessed pharmacy entrance at x 7.2-9.1
  caja(0.1, 7.2, 0, 3.2, F, 1.2, 'liso', 0xcfccc4);
  caja(9.1, 12, 0, 3.2, F, 1.2, 'liso', WHITE);
  // brick upper facade
  caja(0.1, 12, 3.2, 6.2, F, 0.5, 'ladrillo', BRICK);

  // ---------- parapet, cornice, roofs ----------
  caja(0.1, 12, 6.2, 6.65, -0.12, 0.5, 'concreto', 0xc3beb3);
  caja(0.1, 12, 6.12, 6.2, -0.05, F, 'concreto', 0x8f8a80);
  caja(0.1, 0.3, 6.2, 6.6, 0.5, 14, 'concreto', CONC);
  caja(11.8, 12, 6.2, 6.6, 0.5, 14, 'concreto', CONC);
  caja(0.3, 11.8, 6.2, 6.6, 13.8, 14, 'concreto', CONC);
  techo(0.3, 11.8, 0.5, 13.8, 6.23, 'concreto', ROOF);
  // low corrugated roof behind the ducts
  inclinado(0.3, 11.8, 6.3, 4, 6.58, 8.8, 'metal', 0x85847f);
  inclinado(0.3, 11.8, 6.58, 8.8, 6.3, 13.8, 'metal', 0x7b7a75);
  // rear wing roof and parapets
  techo(7.25, 11.8, 14, 25.45, 5.93, 'concreto', ROOF);
  caja(7.05, 7.25, 5.9, 6.25, 14, 25.65, 'concreto', CONC);
  caja(11.8, 12, 5.9, 6.25, 14, 25.65, 'concreto', CONC);
  caja(7.25, 11.8, 5.9, 6.25, 25.45, 25.65, 'concreto', CONC);

  // ---------- extraction duct and big dark chimney ----------
  caja(0.3, 9.4, 6.45, 7.1, 1.7, 2.4, 'metal', STEEL);
  for (let i = 0; i < 7; i++) {
    const x = 0.6 + i * 1.35;
    caja(x, x + 0.07, 6.2, 7.15, 1.65, 2.45, 'metal', 0x2d2f32);
  }
  caja(9.3, 10.5, 6.2, 6.75, 1.5, 2.7, 'metal', 0x55585b);
  caja(9.45, 10.35, 6.75, 8.6, 1.6, 2.55, 'metal', DARK);
  caja(9.45, 10.35, 7.6, 7.66, 1.57, 2.58, 'metal', 0x26282b);
  caja(9.35, 10.45, 8.5, 9.65, 1.45, 2.7, 'metal', 0x3a3c41);
  // slanted top of the chimney
  cuad([9.35, 10.0, 1.45], [10.45, 9.65, 1.45], [10.45, 9.65, 2.7], [9.35, 10.0, 2.7], 'metal', 0x303236);
  cuad([9.35, 9.65, 1.45], [10.45, 9.65, 1.45], [10.45, 9.65, 1.45], [9.35, 10.0, 1.45], 'metal', 0x3a3c41);
  cuad([9.35, 9.65, 2.7], [10.45, 9.65, 2.7], [10.45, 9.65, 2.7], [9.35, 10.0, 2.7], 'metal', 0x3a3c41);
  cuad([9.35, 9.65, 1.45], [9.35, 9.65, 2.7], [9.35, 10.0, 2.7], [9.35, 10.0, 1.45], 'metal', 0x34363a);
  // galvanised fan box beside it
  caja(10.6, 11.6, 6.2, 7.2, 1.5, 2.5, 'metal', 0x81888a);
  for (let i = 0; i < 4; i++) {
    pano('frente', 10.7, 11.5, 6.4 + i * 0.19, 6.48 + i * 0.19, 1.48, 'metal', 0x515759);
  }

  // ---------- upper windows ----------
  ventana('frente', 3.0, 4.5, 4.7, 6.02, F, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  caja(2.9, 4.6, 4.6, 4.7, 0.08, F, 'concreto', 0xb8b2a6);

  caja(6.4, 9.35, 4.58, 4.7, 0.05, F, 'concreto', 0xc5c0b5);
  ventana('frente', 6.45, 7.05, 4.7, 6.08, F, {vidrio: 0x5c6d75, marco: FRAME});
  ventana('frente', 7.05, 8.45, 4.7, 6.08, F, {vidrio: 0x36434c, marco: FRAME, nx: 2});
  ventana('frente', 8.45, 8.93, 4.7, 6.08, F, {vidrio: 0x5c6d75, marco: FRAME});
  ventana('frente', 8.93, 9.32, 4.7, 6.08, F, {vidrio: 0x5c6d75, marco: FRAME});
  // posters stuck to the panes
  const q = 0.12;
  pano('frente', 7.15, 7.65, 5.42, 5.9, q, 'liso', 0xd4dce0);
  pano('frente', 7.82, 8.34, 5.42, 5.95, q, 'liso', 0x3b3f86);
  pano('frente', 7.15, 7.65, 4.82, 5.3, q, 'liso', 0x34478f);
  pano('frente', 7.82, 8.34, 4.82, 5.3, q, 'liso', 0x29336b);
  pano('frente', 7.93, 8.22, 4.93, 5.18, q - 0.01, 'liso', 0xd8dde0);
  for (let i = 0; i < 3; i++) {
    const y = 4.86 + i * 0.4;
    pano('frente', 6.58, 6.92, y, y + 0.25, q, 'liso', 0xc9d6d6);
    pano('frente', 8.57, 8.81, y, y + 0.25, q, 'liso', 0xc9d6d6);
    pano('frente', 9.03, 9.22, y, y + 0.25, q, 'liso', 0xa9bcc0);
  }

  // ---------- tall white advertising panel ----------
  caja(9.42, 11.12, 3.95, 6.1, 0.0, F, 'metal', 0xa5a59c);
  pano('frente', 9.49, 11.05, 4.02, 6.03, -0.015, 'liso', 0xdde2d9);
  aviso('frente', 9.65, 10.9, 5.35, 5.65, -0.03, 'SERVICIOS', {fondo: 0xdde2d9, tinta: 0x5d8a78});
  pano('frente', 9.7, 10.25, 4.85, 5.2, -0.03, 'liso', 0x9cb9a7);
  pano('frente', 10.35, 10.85, 4.75, 5.1, -0.03, 'liso', 0x7fa596);
  pano('frente', 9.7, 10.15, 4.4, 4.7, -0.03, 'liso', 0xb0c4b6);
  pano('frente', 9.7, 10.8, 4.14, 4.24, -0.03, 'liso', 0x7b9a89);
  // downpipe and cable conduit on the right brick pier
  caja(11.68, 11.76, 3.2, 6.12, 0.1, F, 'metal', 0x4c4742);
  caja(11.35, 11.4, 3.2, 6.12, 0.14, F, 'metal', 0x37332f);

  // ---------- fascia signs ----------
  caja(1.1, 4.9, 3.4, 4.35, 0.0, F, 'metal', 0x1c4a9c);
  aviso('frente', 1.15, 4.85, 3.45, 4.3, -0.02, 'TECNOLOGIA', {fondo: 0x2459ad, tinta: 0xf0f3f7});
  caja(5.05, 9.35, 3.35, 4.42, -0.06, F, 'metal', 0x184fa8);
  pano('frente', 5.09, 9.31, 3.39, 4.38, -0.075, 'liso', BLUE);
  aviso('frente', 6.05, 7.9, 4.02, 4.32, -0.09, 'DROGUERÍAS', {fondo: BLUE, tinta: 0xffffff});
  aviso('frente', 6.0, 9.2, 3.45, 4.02, -0.09, 'Farmacenter', {fondo: BLUE, tinta: 0xffffff});
  // orange and white cross logo
  pano('frente', 5.42, 5.68, 3.5, 4.27, -0.09, 'liso', 0xf07a35);
  pano('frente', 5.17, 5.93, 3.76, 4.01, -0.1, 'liso', 0xf07a35);
  pano('frente', 5.47, 5.63, 3.81, 3.96, -0.11, 'liso', 0xffffff);
  // discount band over the pharmacy
  caja(5.05, 9.35, 2.78, 3.35, 0.08, F, 'liso', 0x25302b);
  aviso('frente', 5.15, 9.25, 2.84, 3.28, 0.06, 'DESCUENTOS', {fondo: 0x25302b, tinta: 0xa9c4a4});

  // ---------- ground floor: left end ----------
  caja(0.1, 0.95, 0, 3.2, 0.12, F, 'ladrillo', 0x80503d);
  caja(0.95, 1.12, 0, 3.4, 0.08, F, 'liso', WHITE);

  // ---------- ground floor: blue shop ----------
  caja(1.12, 4.88, 2.85, 3.4, 0.08, F, 'metal', 0x565b60);
  for (let i = 0; i < 5; i++) {
    pano('frente', 1.15, 4.85, 2.9 + i * 0.1, 2.93 + i * 0.1, 0.07, 'metal', 0x3c4145);
  }
  ventana('frente', 1.15, 2.2, 0.35, 2.8, F, {vidrio: 0x2a3440, marco: 0xc9ccce, ny: 2});
  ventana('frente', 2.25, 3.25, 0.03, 2.8, F, {vidrio: 0x1c2228, marco: 0xaeb2b5});
  ventana('frente', 3.3, 4.85, 0.35, 2.8, F, {vidrio: 0x2a3440, marco: 0xc9ccce, nx: 2, ny: 4});
  pano('frente', 1.3, 2.05, 1.72, 2.6, q, 'liso', 0x2c62b8);
  rejilla(3.4, 4.75, 0.45, 2.7, 4, 5, (a, b, c, d, i, j) => {
    pano('frente', a, b, c, d, q, 'liso', [0xc9cdd0, 0x3b63a8, 0x8f979e][(i + j * 2) % 3]);
  }, {margenX: 0.06, margenY: 0.1});
  caja(1.12, 2.22, 0, 0.35, 0.12, F, 'liso', 0x6d7073);
  caja(3.28, 4.88, 0, 0.35, 0.12, F, 'liso', 0x6d7073);
  caja(4.88, 5.08, 0, 3.4, 0.06, F, 'liso', WHITE);

  // ---------- ground floor: pharmacy ----------
  ventana('frente', 5.15, 7.12, 0.4, 2.74, F, {vidrio: 0x3a4a52, marco: 0xd5d8d8, nx: 2, ny: 3});
  caja(5.08, 7.2, 0, 0.4, 0.12, F, 'liso', 0xb9bcbc);
  rejilla(5.2, 7.07, 0.5, 2.65, 6, 3, (a, b, c, d, i, j) => {
    pano('frente', a, b, c, c + (d - c) * 0.65, q, 'liso', [0xd9d6c8, 0xb8483f, 0x5d8fb5, 0xd8b855][(i * 3 + j) % 4]);
  }, {margenX: 0.05, margenY: 0.08});
  // recessed glazed entrance
  ventana('frente', 7.3, 8.2, 0.03, 2.7, 1.2, {vidrio: 0x26323a, marco: 0xc9ccce});
  ventana('frente', 8.2, 9.02, 0.03, 2.7, 1.2, {vidrio: 0x26323a, marco: 0xc9ccce});
  // blue offer posters on the pier right of the entrance
  pano('frente', 9.15, 9.95, 0.35, 2.7, F - 0.02, 'liso', 0x2458b5);
  aviso('frente', 9.2, 9.9, 2.2, 2.6, F - 0.035, 'OFERTAS', {fondo: 0x2458b5, tinta: 0xffffff});
  for (let i = 0; i < 4; i++) {
    pano('frente', 9.25, 9.85, 0.5 + i * 0.4, 0.78 + i * 0.4, F - 0.035, 'liso', i % 2 ? 0x82a9e2 : 0xe0e7ee);
  }

  // ---------- ground floor: white door to the upper floor ----------
  caja(10.2, 11.3, 0, 2.5, 0.12, F, 'metal', 0xc3c4c0);
  pano('frente', 10.28, 11.22, 0.04, 2.42, 0.105, 'metal', 0xe3e2dc);
  for (let i = 0; i < 4; i++) {
    pano('frente', 10.4, 11.1, 0.2 + i * 0.55, 0.62 + i * 0.55, 0.09, 'metal', 0xcfcfc9);
  }
  caja(11.05, 11.1, 1.05, 1.2, 0.04, 0.12, 'metal', 0x55575a);
  caja(9.35, 12, 3.1, 3.25, 0.08, F, 'concreto', CONC);

  // ---------- rear facades (inferred) ----------
  for (let i = 0; i < 3; i++) {
    const x = 0.9 + i * 2.05;
    ventana('fondo', x, x + 1.3, 4.3, 5.5, 14, {vidrio: GLASS, marco: 0xc4c4be, nx: 2});
  }
  ventana('fondo', 0.9, 2.2, 1.1, 2.3, 14, {vidrio: GLASS, marco: 0xc4c4be, nx: 2});
  caja(3.4, 4.4, 0, 2.2, 14, 14.05, 'metal', 0x6d6f70);
  ventana('fondo', 5.0, 6.3, 1.1, 2.3, 14, {vidrio: GLASS, marco: 0xc4c4be, nx: 2});
  for (let i = 0; i < 2; i++) {
    const x = 7.8 + i * 2.1;
    ventana('fondo', x, x + 1.3, 4.0, 5.2, 25.65, {vidrio: GLASS, marco: 0xc4c4be, nx: 2});
    ventana('fondo', x, x + 1.3, 1.1, 2.3, 25.65, {vidrio: GLASS, marco: 0xc4c4be, nx: 2});
  }
  // rear wing windows over the back patio
  for (let i = 0; i < 3; i++) {
    const z = 15.6 + i * 3.3;
    ventana('izq', z, z + 1.4, 4.0, 5.2, 7.05, {vidrio: GLASS, marco: 0xc4c4be, nx: 2});
    ventana('izq', z, z + 1.4, 1.1, 2.3, 7.05, {vidrio: GLASS, marco: 0xc4c4be, nx: 2});
  }
}
