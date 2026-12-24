export const medidas = { ancho: 9.6, fondo: 22.8, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.6, D = 22.8;
  const BLANCO = 0xdedbd2, SUCIO = 0xc6c2b8, NARANJA = 0xcf4a2b, ROJO = 0xa8432f;
  const VERDE = 0x2f4a3c, TEAL = 0x3f9a9c, OSCURO = 0x24262a, GRIS = 0x8b8d8e;
  const VID = 0x3d5650;

  // ---------- Main volumes ----------
  caja(0, W, 0, 2.75, 0.6, D, 'liso', SUCIO);          // ground floor, recessed front
  caja(0, W, 2.75, 5.85, 0, 19, 'liso', BLANCO);       // second floor
  techo(0, W, 0, 19, 5.87, 'concreto', 0x9a968d);      // terrace
  techo(0, W, 19, D, 2.77, 'concreto', 0x8f8b83);      // rear patio roof
  // rear patio parapets
  caja(0, 0.15, 2.75, 3.6, 19, D, 'liso', SUCIO);
  caja(W - 0.15, W, 2.75, 3.6, 19, D, 'liso', SUCIO);
  caja(0.15, W - 0.15, 2.75, 3.6, D - 0.15, D, 'liso', SUCIO);

  // ---------- Projecting parapet with red line ----------
  caja(0, W, 5.68, 5.86, -0.55, 0.1, 'liso', ROJO);
  caja(0, W, 5.86, 6.9, -0.5, -0.3, 'liso', BLANCO);
  caja(0, W, 6.9, 6.97, -0.53, -0.27, 'concreto', 0xb9b5ab);
  baranda('frente', 0.1, W - 0.1, 6.97, -0.4, {alto: 0.5, color: 0x55595a, cada: 0.2});
  // side parapets of terrace and roof
  caja(0, 0.15, 5.85, 6.9, -0.3, 19, 'liso', SUCIO);
  caja(W - 0.15, W, 5.85, 6.9, -0.3, 19, 'liso', SUCIO);
  caja(0.15, W - 0.15, 5.85, 6.7, 18.85, 19, 'liso', SUCIO);

  // ---------- Set-back third level ----------
  const T0 = 3.2, T1 = 13;
  caja(0.15, W - 0.15, 5.85, 8.3, T0, T1, 'liso', BLANCO);
  rejilla(0.5, W - 0.5, 6.15, 7.85, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, T0, {vidrio: 0x4b7f80, marco: 0xd5d5cf, nx: 2, ny: 1});
  }, {margenX: 0.08, margenY: 0});
  caja(0.1, W - 0.1, 8.3, 8.45, T0 - 0.15, T1 + 0.1, 'concreto', 0xcfcac0);
  // teal translucent canopy over the terrace
  inclinado(0.4, W - 0.4, 7.55, 1.1, 8.25, T0, 'liso', TEAL);
  cuad([0.4, 7.53, 1.1], [W - 0.4, 7.53, 1.1], [W - 0.4, 8.23, T0], [0.4, 8.23, T0], 'liso', 0x2f7f83);
  caja(0.4, W - 0.4, 7.45, 7.56, 1.06, 1.14, 'metal', 0xd2d6d4);
  for (let i = 0; i < 5; i++) {
    const x = 0.45 + i * (W - 0.98) / 4;
    caja(x, x + 0.08, 5.85, 7.5, 1.06, 1.14, 'metal', 0xc9cccb);
  }
  for (let i = 0; i <= 10; i++) {
    const x = 0.4 + i * (W - 0.86) / 10;
    cuad([x, 7.58, 1.1], [x + 0.06, 7.58, 1.1], [x + 0.06, 8.28, T0], [x, 8.28, T0], 'metal', 0xb9d2d0);
  }
  // stair / tank block
  caja(3.5, 6.0, 8.4, 9.2, 5, 8.2, 'liso', 0xd3cabb);
  caja(3.4, 6.1, 9.2, 9.3, 4.9, 8.3, 'concreto', 0xb3aca0);
  ventana('fondo', 1.2, 3.8, 6.6, 7.8, T1, {vidrio: VID, marco: GRIS, nx: 3});
  ventana('fondo', 5.8, 8.4, 6.6, 7.8, T1, {vidrio: VID, marco: GRIS, nx: 3});

  // ---------- Second floor windows ----------
  const win = (a, b) => {
    ventana('frente', a, b, 3.92, 5.28, 0, {vidrio: VID, marco: VERDE, grosor: 0.07, nx: 4, ny: 1});
    caja(a - 0.08, b + 0.08, 3.84, 3.92, -0.1, 0.02, 'concreto', 0xb5b1a7);
    // vertical blinds seen as pale slats on the pane edges
    for (let i = 1; i < 12; i++) {
      const x = a + (b - a) * i / 12;
      pano('frente', x - 0.012, x + 0.012, 4.0, 5.2, -0.035, 'liso', 0x6f8580);
    }
  };
  win(2.2, 5.3);
  win(5.85, 8.9);
  aviso('frente', 2.75, 4.2, 3.98, 4.5, -0.08, 'ARRIENDO LOCALES', {fondo: 0x4c7566, tinta: 0xf2f4ee});
  aviso('frente', 4.4, 5.2, 4.02, 4.5, -0.08, 'PRIMER PISO', {fondo: 0xe6e4de, tinta: 0xb83a34});

  // ---------- Orange band and row of signs ----------
  caja(0, W, 2.7, 3.08, -0.3, 0.1, 'liso', NARANJA);
  caja(0, W, 2.62, 2.7, -0.28, 0.7, 'liso', 0x4a3a34);
  const letrero = (a, b, y0, y1, t, fondo, tinta) => {
    caja(a, b, y0, y1, -0.2, 0.02, 'metal', 0x4b4d4c);
    aviso('frente', a + 0.03, b - 0.03, y0 + 0.03, y1 - 0.03, -0.215, t, {fondo, tinta});
  };
  letrero(0.05, 1.6, 3.08, 3.82, 'Billar Bola 15', 0x35603a, 0xe9eedc);
  letrero(1.7, 3.85, 3.08, 3.6, 'Cerrajería & Ferretería', 0xe0b53a, 0x2b2a2a);
  letrero(3.92, 5.2, 3.08, 3.6, 'LA 15', 0xd8d5c4, 0x2f5a8c);
  letrero(5.3, 6.05, 3.08, 3.6, 'FOTO', 0x2d6f86, 0xffffff);
  letrero(6.1, 7.95, 3.08, 3.62, 'SNACK PLUS+', 0xe9ebe2, 0xc23c50);
  letrero(8.0, 9.4, 3.08, 3.62, 'Productos Naturales', 0x3c8a4c, 0xffffff);

  // ---------- Ground floor ----------
  const P = 0.6;
  // piers up to the band
  const pilar = (a, b, c) => caja(a, b, 0, 2.7, 0.05, 0.7, 'liso', c);
  pilar(0, 0.12, BLANCO);
  pilar(1.25, 1.42, 0xb9b5aa);
  pilar(4.05, 4.25, 0x6d5a50);
  pilar(5.2, 5.4, 0xb9b5aa);
  pilar(7.65, 7.82, 0x77716a);
  pilar(9.42, W, BLANCO);
  // billiards door: white metal with graffiti
  caja(0.12, 1.25, 0, 2.62, 0.3, 0.65, 'metal', 0xcfcfca);
  for (let i = 1; i < 6; i++) {
    const x = 0.12 + i * 1.13 / 6;
    pano('frente', x - 0.01, x + 0.01, 0.05, 2.55, 0.29, 'liso', 0x9b9b97);
  }
  const trazo = (x0, y0, x1, y1, g) => cuad([x0, y0, 0.28], [x0 + g, y0, 0.28], [x1 + g, y1, 0.28], [x1, y1, 0.28], 'liso', 0x1d1d20);
  trazo(0.42, 1.35, 0.62, 2.05, 0.07);
  trazo(0.86, 1.35, 0.66, 2.05, 0.07);
  pano('frente', 0.5, 0.88, 1.55, 1.62, 0.28, 'liso', 0x1d1d20);
  trazo(0.62, 0.6, 0.62, 1.25, 0.07);
  trazo(0.92, 0.85, 0.66, 1.2, 0.07);
  trazo(0.66, 0.9, 0.95, 0.55, 0.07);
  trazo(0.25, 0.7, 0.3, 1.9, 0.04);

  // locksmith shop
  ventana('frente', 1.42, 4.05, 0.05, 2.3, P, {vidrio: OSCURO, marco: 0x5a5148, nx: 3, ny: 1});
  caja(1.42, 4.05, 2.27, 2.64, 0.1, 0.62, 'liso', 0x7c2a20);
  aviso('frente', 1.45, 2.85, 2.3, 2.61, 0.085, 'CERRAJERIA', {fondo: 0x8a2c1e, tinta: 0xf0b53c});
  aviso('frente', 2.9, 4.0, 2.3, 2.61, 0.085, 'LLAVES', {fondo: 0x15201a, tinta: 0x53e07a});
  // merchandise displays by the entrance
  const cols = [0x3b6d9a, 0xc79a35, 0x9a3a30, 0x4c7a55, 0xd0cdc2];
  for (let j = 0; j < 5; j++) {
    caja(1.44, 2.05, 0.02 + j * 0.34, 0.32 + j * 0.34, 0.3, 0.62, 'liso', cols[j]);
    caja(3.62, 4.04, 0.02 + j * 0.34, 0.32 + j * 0.34, 0.34, 0.62, 'liso', cols[(j + 2) % 5]);
  }
  caja(2.05, 3.0, 0, 0.95, 0.4, 0.62, 'liso', 0x77695a);

  // narrow middle entrance
  ventana('frente', 4.25, 5.2, 0.03, 2.55, P, {vidrio: 0x1d1f22, marco: 0x3a3b3d, nx: 2, ny: 3});

  // stationery / snack shop
  ventana('frente', 5.4, 7.65, 0.03, 2.3, P, {vidrio: OSCURO, marco: 0x4a4a4a, nx: 3, ny: 1});
  caja(5.4, 7.65, 2.3, 2.64, 0.15, 0.62, 'metal', 0x4a4644);
  for (let i = 0; i < 9; i++) {
    const x = 5.45 + i * 0.12;
    caja(x, x + 0.025, 0, 2.3, 0.42, 0.445, 'metal', 0x303236);
  }
  for (let j = 0; j < 4; j++) {
    caja(5.42, 6.45, 0.3 + j * 0.55, 0.34 + j * 0.55, 0.4, 0.62, 'metal', 0x303236);
    pano('frente', 5.55, 6.3, 0.38 + j * 0.55, 0.72 + j * 0.5, 0.5, 'liso', cols[j]);
  }

  // right shop: dark upper opening with pale metal counter
  ventana('frente', 7.82, 9.42, 1.6, 2.3, P, {vidrio: OSCURO, marco: 0x55534f, nx: 2});
  caja(7.82, 9.42, 2.3, 2.64, 0.15, 0.62, 'metal', 0x4a4644);
  caja(7.82, 9.42, 0, 1.6, 0.25, 0.65, 'metal', 0xc9c9c4);
  for (let j = 1; j < 10; j++) {
    pano('frente', 7.84, 9.4, j * 0.16 - 0.012, j * 0.16 + 0.012, 0.24, 'liso', 0x969791);
  }

  // orange downpipe at right edge
  caja(9.48, 9.57, 3.08, 5.7, -0.09, 0.02, 'metal', NARANJA);

  // ---------- Back facade ----------
  rejilla(0.7, W - 0.7, 3.95, 5.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19, {vidrio: VID, marco: GRIS, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  // D is the lot limit: flat door and glass set just on the wall
  caja(4.2, 5.2, 2.77, 4.9, 18.95, 19.05, 'metal', 0x6d6f6e);

  // ---------- Roof details ----------
  caja(1.2, 2.6, 5.85, 6.9, 14.8, 16.2, 'concreto', 0xa7a39a);
  caja(6.6, 7.6, 5.85, 6.6, 15, 16, 'metal', 0xa9adad);
}
