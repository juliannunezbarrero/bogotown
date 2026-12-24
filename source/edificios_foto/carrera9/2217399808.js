export const medidas = { ancho: 20.2, fondo: 17.9, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e8e4, W2 = 0xd8d7d2, TEJA = 0xa5573c, ROOF = 0x9c9184, RIB = 0x857a6e;
  const NAR = 0xdd5a2c, GRIS = 0x5b5d60, OSC = 0x35363a, GLASS = 0x46525c, TOLDO = 0x66686b;

  // ---------- helpers ----------
  const cortina = (a0, a1, y0, y1, z, col, col2) => {
    pano('frente', a0, a1, y0, y1, z, 'metal', col);
    const n = Math.round((y1 - y0) / 0.17);
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      caja(a0, a1, y0 + i * h, y0 + i * h + h * 0.55, z - 0.03, z + 0.01, 'metal', col2);
    }
  };
  const rejaF = (a0, a1, y0, y1, z, n) => {
    caja(a0, a1, y0, y0 + 0.05, z - 0.16, z + 0.01, 'metal', 0xf0f0ee);
    caja(a0, a1, y1 - 0.05, y1, z - 0.16, z + 0.01, 'metal', 0xf0f0ee);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.03) * i / n;
      caja(x, x + 0.03, y0, y1, z - 0.16, z - 0.13, 'metal', 0xf0f0ee);
    }
  };
  const rejaD = (a0, a1, y0, y1, x, n) => {
    caja(x - 0.01, x + 0.16, y0, y0 + 0.05, a0, a1, 'metal', 0xf0f0ee);
    caja(x - 0.01, x + 0.16, y1 - 0.05, y1, a0, a1, 'metal', 0xf0f0ee);
    for (let i = 0; i <= n; i++) {
      const z = a0 + (a1 - a0 - 0.03) * i / n;
      caja(x + 0.13, x + 0.16, y0, y1, z, z + 0.03, 'metal', 0xf0f0ee);
    }
  };

  // ---------- ground floor volumes ----------
  caja(0.3, 5.4, 0, 3.0, 0.3, 5.8, 'liso', W);        // bike shop
  caja(5.4, 9.6, 0, 3.1, 0.12, 6.5, 'liso', W);       // cigarreria
  caja(9.5, 20.0, 0, 3.0, 0.05, 7.0, 'liso', W);      // corner shop
  techo(0.3, 5.4, 0.3, 5.8, 3.01, 'concreto', 0x9b9993);
  techo(5.4, 9.5, 0.12, 6.5, 3.11, 'concreto', 0x9b9993);
  techo(9.5, 20.0, 0.05, 7.0, 3.01, 'concreto', 0x9b9993);

  // ---------- upper house ----------
  caja(9.5, 19.3, 2.9, 5.3, 2.0, 7.0, 'liso', W);
  caja(9.5, 16.6, 0, 5.3, 7.0, 17.4, 'liso', W);

  const yR = x => 6.9 - 1.5 * (x - 12) / 7.3;
  cuad([9.5, 5.3, 2], [12, 5.3, 2], [12, 6.3, 2], [9.5, 5.9, 2], 'liso', W);
  cuad([12, 5.3, 2], [19.3, 5.3, 2], [19.3, 5.4, 2], [12, 6.9, 2], 'liso', W);
  cuad([9.5, 5.3, 17.4], [12, 5.3, 17.4], [12, 6.3, 17.4], [9.5, 5.9, 17.4], 'liso', W);
  cuad([12, 5.3, 17.4], [16.6, 5.3, 17.4], [16.6, yR(16.6), 17.4], [12, 6.9, 17.4], 'liso', W);
  cuad([16.6, 5.3, 7], [19.3, 5.3, 7], [19.3, 5.4, 7], [16.6, yR(16.6), 7], 'liso', W);
  pano('izq', 2, 17.4, 5.3, 5.9, 9.5, 'liso', W);
  pano('izq', 2, 17.4, 6.3, 6.9, 12, 'liso', W2);
  pano('der', 7, 17.4, 5.3, yR(16.6), 16.6, 'liso', W);
  pano('der', 2, 7, 5.3, 5.4, 19.3, 'liso', W);

  // roof: slopes with a ridge running toward the back
  cuad([9.35, 5.89, 1.9], [12, 6.31, 1.9], [12, 6.31, 17.5], [9.35, 5.89, 17.5], 'liso', ROOF);
  cuad([12, 6.92, 1.9], [19.5, yR(19.5) + 0.02, 1.9], [19.5, yR(19.5) + 0.02, 7.0], [12, 6.92, 7.0], 'liso', ROOF);
  cuad([12, 6.92, 7.0], [18.6, yR(18.6) + 0.02, 7.0], [18.6, yR(18.6) + 0.02, 17.5], [12, 6.92, 17.5], 'liso', ROOF);
  for (let i = 0; i < 38; i++) {
    const z = 2.0 + i * 0.4;
    const xe = z + 0.2 < 7 ? 19.5 : 18.6;
    const yb = yR(xe) + 0.02;
    cuad([12, 6.92, z], [xe, yb, z], [xe, yb + 0.07, z + 0.1], [12, 6.99, z + 0.1], 'liso', RIB);
    cuad([12, 6.99, z + 0.1], [xe, yb + 0.07, z + 0.1], [xe, yb, z + 0.2], [12, 6.92, z + 0.2], 'liso', ROOF);
  }
  // gable edge trim and eaves
  cuad([12, 6.78, 1.9], [19.5, yR(19.5) - 0.12, 1.9], [19.5, yR(19.5) + 0.03, 1.9], [12, 6.93, 1.9], 'liso', 0x6d5548);
  cuad([9.35, 5.77, 1.9], [12, 6.19, 1.9], [12, 6.33, 1.9], [9.35, 5.91, 1.9], 'liso', 0x6d5548);
  caja(19.28, 19.5, 5.24, 5.36, 1.9, 7.0, 'liso', TEJA);
  caja(18.45, 18.6, 5.4, 5.56, 7.0, 17.5, 'liso', W2);
  cuad([16.6, yR(16.6) - 0.1, 7], [18.6, 5.42, 7], [18.6, 5.42, 17.5], [16.6, yR(16.6) - 0.1, 17.5], 'liso', W2);

  // stepped chimney blocks on the gable peak
  caja(11.0, 13.3, 5.3, 7.05, 1.95, 2.9, 'liso', W);
  caja(10.95, 12.2, 7.05, 7.8, 1.9, 3.0, 'liso', W);
  caja(10.88, 12.27, 7.76, 7.9, 1.83, 3.07, 'liso', W2);
  caja(12.27, 13.35, 7.05, 7.55, 1.9, 3.0, 'liso', W);
  caja(12.27, 13.42, 7.5, 7.63, 1.83, 3.07, 'liso', W2);

  // gable windows
  ventana('frente', 13.2, 14.0, 4.25, 4.95, 2.0, {vidrio: GLASS, marco: 0xf0f0ee, nx: 2, ny: 1});
  rejaF(13.15, 14.05, 4.2, 5.0, 2.0, 6);
  caja(13.05, 14.15, 5.0, 5.1, 1.75, 2.01, 'liso', TEJA);
  ventana('frente', 16.0, 17.9, 3.55, 5.0, 2.0, {vidrio: GLASS, marco: 0xf0f0ee, nx: 3, ny: 2});
  rejaF(15.95, 17.95, 3.5, 5.05, 2.0, 13);
  caja(15.85, 18.05, 5.05, 5.17, 1.72, 2.01, 'liso', TEJA);

  // large barred window facing the side street
  ventana('der', 2.6, 6.3, 3.6, 5.0, 19.3, {vidrio: GLASS, marco: 0xf0f0ee, nx: 5, ny: 2});
  rejaD(2.5, 6.4, 3.5, 5.08, 19.3, 22);
  caja(19.29, 19.6, 5.08, 5.2, 2.4, 6.5, 'liso', TEJA);
  caja(19.25, 19.4, 3.0, 5.3, 6.82, 7.0, 'liso', 0xf3f3f0);

  // recessed upper floor, walkway and stair
  caja(16.6, 18.1, 2.8, 3.0, 7.0, 12.0, 'concreto', W2);
  baranda('der', 7.0, 12.0, 3.0, 18.05, {alto: 0.9, color: 0xeeeeea, cada: 0.2});
  ventana('der', 7.6, 9.6, 3.9, 5.0, 16.6, {vidrio: GLASS, marco: 0xf0f0ee, nx: 4, ny: 2});
  caja(16.59, 16.66, 3.0, 5.05, 10.4, 11.3, 'liso', 0xf4f4f1);
  ventana('der', 10.55, 11.15, 3.9, 4.9, 16.66, {vidrio: 0x2b3238, marco: 0x222222, nx: 2, ny: 3});
  ventana('der', 12.6, 14.6, 3.9, 5.0, 16.6, {vidrio: GLASS, marco: 0xf0f0ee, nx: 4, ny: 2});
  ventana('der', 15.2, 16.8, 3.9, 5.0, 16.6, {vidrio: GLASS, marco: 0xf0f0ee, nx: 3, ny: 2});
  for (let i = 0; i < 14; i++) {
    caja(16.6, 17.6, 0, 2.8 - i * 0.2, 12.0 + i * 0.28, 12.28 + i * 0.28, 'concreto', 0xdedcd6);
  }
  caja(16.59, 16.65, 0, 2.1, 7.5, 8.4, 'liso', 0x6b4a36);
  ventana('der', 9.0, 11.2, 0.9, 2.2, 16.6, {vidrio: GLASS, marco: 0xf0f0ee, nx: 3, ny: 1});

  // left and rear faces
  ventana('izq', 2.6, 6.2, 4.6, 5.5, 9.5, {vidrio: 0x6b7780, marco: 0xe6e6e2, nx: 8, ny: 3});
  ventana('izq', 9.0, 10.6, 3.8, 5.0, 9.5, {vidrio: GLASS, marco: 0xe6e6e2, nx: 2, ny: 1});
  ventana('fondo', 10.8, 12.4, 3.8, 5.0, 17.4, {vidrio: GLASS, marco: 0xe6e6e2, nx: 2, ny: 1});
  ventana('fondo', 13.8, 15.4, 3.8, 5.0, 17.4, {vidrio: GLASS, marco: 0xe6e6e2, nx: 2, ny: 1});

  // ---------- side street: wall, gates, patio ----------
  caja(16.6, 20.0, 0, 0.06, 7.0, 17.6, 'concreto', 0xa77b68);
  caja(19.75, 20.0, 0, 3.0, 7.0, 7.3, 'liso', W);
  caja(19.7, 20.05, 0, 3.0, 12.0, 12.4, 'liso', W);
  caja(19.7, 20.05, 0, 3.0, 17.2, 17.6, 'liso', W);
  caja(19.75, 20.0, 2.65, 3.0, 7.0, 17.6, 'liso', W);
  caja(16.6, 20.0, 0, 3.0, 17.4, 17.6, 'liso', W);
  const porton = (z0, z1) => {
    const n = Math.round((z1 - z0) / 0.2);
    for (let i = 0; i <= n; i++) {
      const z = z0 + (z1 - z0 - 0.04) * i / n;
      caja(19.86, 19.9, 0.05, 2.66, z, z + 0.04, 'metal', 0xf0efeb);
    }
    [0.1, 0.9, 1.7, 2.1, 2.55].forEach(y => caja(19.85, 19.92, y, y + 0.06, z0, z1, 'metal', 0xf0efeb));
    const m = (z0 + z1) / 2;
    caja(19.83, 19.94, 0.05, 2.66, m - 0.05, m + 0.05, 'metal', 0xf0efeb);
  };
  porton(7.3, 12.0);
  porton(12.4, 17.2);

  // clay tile coping along the side wall and the corner front
  caja(19.6, 20.12, 3.0, 3.1, 0, 17.65, 'liso', TEJA);
  for (let i = 0; i < 58; i++) {
    caja(19.65, 20.18, 3.08, 3.16, 0.05 + i * 0.3, 0.2 + i * 0.3, 'liso', i % 3 ? 0xa9583b : 0x8d4a35);
  }
  caja(10.0, 20.12, 3.0, 3.1, -0.1, 0.4, 'liso', TEJA);
  for (let i = 0; i < 33; i++) {
    caja(10.1 + i * 0.3, 10.25 + i * 0.3, 3.08, 3.16, -0.15, 0.42, 'liso', i % 3 ? 0xa9583b : 0x8d4a35);
  }

  // graffiti, street plate, meter boxes
  aviso('der', 0.5, 4.7, 0.95, 2.35, 20.02, 'SBRSY', {fondo: 0xe3e3e0, tinta: 0x1c1c1e});
  aviso('der', 5.6, 6.5, 2.1, 2.4, 20.03, 'Calle 152', {fondo: 0x1d5a45, tinta: 0xffffff});
  caja(19.98, 20.18, 0, 1.05, 1.5, 2.6, 'concreto', 0x7d786a);
  pano('der', 1.68, 2.42, 0.4, 0.92, 20.19, 'metal', 0xb9ae72);
  caja(19.98, 20.05, 0.7, 1.1, 5.6, 6.0, 'metal', 0xd5d5d1);

  // floodlight mast on the side wall
  caja(19.7, 19.76, 3.0, 6.5, 4.5, 4.56, 'metal', 0x37383a);
  caja(19.45, 20.0, 6.45, 6.62, 4.3, 4.76, 'metal', 0x4a4b4d);

  // ---------- corner shop front ----------
  caja(10.2, 20.0, 0, 0.3, -0.15, 0.06, 'liso', 0xe4e2dc);
  cortina(10.35, 12.15, 0.3, 2.65, 0.03, 0x77797b, 0x96989a);
  aviso('frente', 10.6, 11.9, 0.9, 2.1, -0.02, 'SKR', {fondo: 0x929496, tinta: 0x242426});
  // orange surround with two shuttered openings
  caja(12.3, 18.0, 0.3, 1.15, -0.08, 0.06, 'liso', NAR);
  caja(12.3, 18.0, 2.5, 2.75, -0.08, 0.06, 'liso', NAR);
  caja(12.3, 12.6, 1.15, 2.5, -0.08, 0.06, 'liso', NAR);
  caja(14.75, 15.15, 1.15, 2.5, -0.08, 0.06, 'liso', NAR);
  caja(17.5, 18.0, 1.15, 2.5, -0.08, 0.06, 'liso', NAR);
  cortina(12.6, 14.75, 1.15, 2.5, 0.03, 0x4d5557, 0x657073);
  cortina(15.15, 17.5, 1.15, 2.5, 0.03, 0x56585b, 0x727578);
  aviso('frente', 12.9, 14.45, 1.35, 2.2, -0.02, 'SEK', {fondo: 0x5f6a6c, tinta: 0x2f8577});
  aviso('frente', 15.35, 17.3, 1.3, 2.3, -0.02, 'KADY', {fondo: 0x6d7073, tinta: 0xe8e8e8});
  cortina(18.1, 19.85, 0.3, 2.65, 0.03, 0x6f7174, 0x8c8f92);
  aviso('frente', 18.3, 19.7, 0.6, 1.8, -0.02, 'SO', {fondo: 0x888b8e, tinta: 0x1d1d1f});

  // curved grey awning
  inclinado(10.1, 20.0, 2.72, -1.05, 2.92, -0.6, 'liso', TOLDO);
  inclinado(10.1, 20.0, 2.92, -0.6, 3.02, 0.06, 'liso', 0x75777a);
  caja(10.1, 20.0, 2.6, 2.73, -1.08, -1.03, 'liso', 0x55575a);
  [10.1, 20.0].forEach(x => {
    cuad([x, 2.6, -1.05], [x, 2.6, 0.06], [x, 2.92, -0.6], [x, 2.72, -1.05], 'liso', 0xb8392b);
    cuad([x, 2.6, 0.06], [x, 3.02, 0.06], [x, 2.92, -0.6], [x, 2.6, -0.3], 'liso', 0xb8392b);
  });
  for (let i = 1; i < 10; i++) {
    const x = 10.1 + i * 0.99;
    caja(x - 0.02, x + 0.02, 2.6, 2.64, -1.05, 0.06, 'metal', 0x444548);
  }
  // pennants
  const banda = [0xe8a92f, 0x2f5fa8, 0xe9e4d2, 0xd9682b, 0x3b8a5a];
  for (let i = 0; i < 22; i++) {
    const x = 10.2 + i * 0.32;
    cuad([x, 2.62, -1.09], [x + 0.24, 2.62, -1.09], [x + 0.22, 2.32, -1.09], [x + 0.02, 2.32, -1.09], 'liso', banda[i % 5]);
  }

  // ---------- cigarreria ----------
  cortina(5.6, 7.65, 0.05, 2.55, 0.1, OSC, 0x4a4a4e);
  cortina(7.95, 10.05, 0.05, 2.55, 0.03, OSC, 0x45464a);
  caja(7.67, 7.93, 0, 2.6, -0.02, 0.15, 'liso', W);
  caja(5.4, 5.58, 0, 2.6, -0.02, 0.15, 'liso', W);
  caja(10.07, 10.3, 0, 2.6, -0.02, 0.15, 'liso', W);
  caja(5.4, 10.1, 2.55, 2.85, -0.04, 0.15, 'liso', 0x8a7461);
  inclinado(5.4, 10.1, 2.8, -0.8, 3.05, 0.12, 'metal', 0x85878a);
  caja(5.4, 10.1, 2.73, 2.81, -0.82, -0.77, 'metal', 0x6c6e70);
  caja(5.5, 9.9, 3.0, 4.15, -0.05, 0.2, 'metal', 0x23383a);
  aviso('frente', 5.55, 9.85, 3.05, 4.1, -0.07, 'CIGARRERÍA ICATÁ', {fondo: 0x1f4446, tinta: 0xf1f1ea});
  cuad([5.6, 3.1, -0.09], [6.5, 3.1, -0.09], [6.3, 4.05, -0.09], [5.6, 4.05, -0.09], 'liso', 0xa9b22e);

  // ---------- bike shop ----------
  caja(0.3, 0.6, 0, 2.6, 0.0, 0.35, 'liso', W);
  caja(3.05, 3.2, 0, 2.6, 0.0, 0.35, 'liso', W);
  caja(4.05, 5.4, 0, 2.6, 0.0, 0.35, 'liso', W);
  caja(0.3, 5.4, 2.6, 3.0, 0.0, 0.35, 'liso', W);
  ventana('frente', 0.6, 3.05, 0.05, 2.3, 0.3, {vidrio: 0x2b3440, marco: 0x9aa0a4, nx: 3, ny: 3});
  aviso('frente', 0.6, 3.05, 2.32, 2.6, 0.24, 'TALLER · REPUESTOS', {fondo: 0x1e2030, tinta: 0xcfcfd6});
  caja(0.62, 0.95, 0, 2.3, 0.1, 0.31, 'metal', 0x2f5b94);
  pano('frente', 3.2, 4.05, 0, 2.6, 0.28, 'metal', 0x2a2b2e);
  for (let i = 0; i < 6; i++) {
    caja(3.23 + i * 0.15, 3.26 + i * 0.15, 0, 2.6, 0.2, 0.29, 'metal', 0x1c1d1f);
  }
  // posters and meter on the white pier
  const af = [0x4f7d46, 0x5b3f7c, 0xd8d3bd, 0xb0683a, 0x36584a, 0xc9b23f];
  rejilla(4.15, 5.3, 1.45, 2.35, 3, 2, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, -0.02, 'liso', af[i + j * 3]);
  }, {margenX: 0.04, margenY: 0.04});
  caja(4.65, 5.0, 0.25, 0.75, -0.03, 0.02, 'metal', 0x55575a);

  // white canopy
  inclinado(0.3, 5.5, 2.72, -1.0, 3.02, 0.05, 'metal', 0xdcdedf);
  caja(0.3, 5.5, 2.48, 2.73, -1.03, -0.98, 'liso', 0xe6e6e3);
  cuad([0.3, 2.48, -1], [0.3, 2.6, 0.05], [0.3, 3.02, 0.05], [0.3, 2.72, -1], 'liso', 0xe0e0dd);
  cuad([5.5, 2.48, -1], [5.5, 2.6, 0.13], [5.5, 3.02, 0.13], [5.5, 2.72, -1], 'liso', 0xe0e0dd);

  // sign over a parapet
  caja(0.3, 5.4, 3.0, 3.95, 0.3, 0.5, 'liso', W);
  caja(0.75, 4.25, 3.0, 4.1, 0.08, 0.32, 'metal', 0x6f7a2a);
  aviso('frente', 0.78, 4.22, 3.55, 4.07, 0.06, 'BICICLETERÍA JD', {fondo: 0xb3c334, tinta: 0x23262a});
  aviso('frente', 0.78, 4.22, 3.03, 3.55, 0.06, '310 782 65 09 - AV 9na', {fondo: 0xb3c334, tinta: 0x2c3140});

  // terrace: raking side wall, column, corrugated roof
  caja(0.3, 0.5, 3.0, 4.3, 0.3, 5.8, 'liso', W);
  cuad([0.4, 4.3, 0.5], [0.4, 4.3, 5.8], [0.4, 4.72, 5.8], [0.4, 5.38, 0.5], 'liso', W);
  caja(0.3, 5.4, 3.0, 4.0, 5.6, 5.8, 'liso', W);
  caja(3.9, 4.2, 3.0, 5.3, 0.9, 1.2, 'liso', W);
  caja(3.95, 4.15, 3.0, 4.73, 5.6, 5.8, 'liso', W);
  inclinado(0.3, 4.9, 5.42, 0.3, 4.7, 6.0, 'metal', 0xa9adae);
  for (let i = 0; i < 22; i++) {
    const x = 0.32 + i * 0.208;
    cuad([x, 5.42, 0.3], [x + 0.07, 5.48, 0.3], [x + 0.07, 4.76, 6.0], [x, 4.7, 6.0], 'metal', 0x8f9496);
    cuad([x + 0.07, 5.48, 0.3], [x + 0.14, 5.42, 0.3], [x + 0.14, 4.7, 6.0], [x + 0.07, 4.76, 6.0], 'metal', 0xbcc0c1);
  }
  caja(0.3, 4.9, 5.2, 5.3, 0.95, 1.07, 'metal', 0x7d8183);
  // security wire support over the shop roofs
  baranda('frente', 4.3, 5.4, 3.95, 0.4, {alto: 0.4, color: 0x4a4b4d, cada: 0.12});
}
