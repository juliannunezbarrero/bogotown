export const medidas = { ancho: 17.4, fondo: 20.8, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eae8, W2 = 0xd9dcdc, GR = 0xb4babd, DK = 0x2b2e32, TEAL = 0x5fb3b8,
        BLUE = 0x1769ad, VID = 0x5d6f7a, ROOF = 0x9a9fa1, INK = 0x24262a;
  const F = 0.3;

  // ---------- MASSING ----------
  caja(0.1, 6.2, 0, 5.8, F, 4.05, 'liso', W2);            // parking front
  caja(3.55, 6.2, 0, 5.0, 4.05, 6.4, 'liso', W);          // link beside the side patio
  caja(0.1, 6.2, 0, 5.0, 6.4, 20.6, 'liso', W);           // left rear wing
  caja(6.2, 17.05, 0, 4.8, F, 17.0, 'liso', W);           // right shop body
  caja(9.2, 17.05, 4.8, 6.8, F, 0.75, 'liso', W);         // raised sign parapet
  caja(16.8, 17.05, 4.8, 5.9, 0.75, 17.0, 'liso', W);     // right party parapet
  caja(9.4, 16.8, 4.8, 5.3, 16.8, 17.0, 'liso', W);       // rear parapet
  // sloping braces behind the sign parapet
  for (const x of [10.2, 12.4, 14.6, 16.4]) {
    cuad([x, 4.8, 0.75], [x, 6.5, 0.75], [x, 4.8, 1.9], [x, 4.8, 1.3], 'metal', GR);
  }

  // Tall set-back volume with a single-pitch roof
  const tx0 = 1.2, tx1 = 9.4, tz0 = 6.9, tz1 = 16.6;
  caja(tx0, tx1, 4.7, 8.5, tz0, tz1, 'liso', W);
  cuad([tx0, 8.5, tz0], [tx1, 8.5, tz0], [tx1, 9.5, tz0], [tx0, 9.5, tz0], 'liso', W);
  cuad([tx0, 8.5, tz1], [tx1, 8.5, tz1], [tx1, 8.7, tz1], [tx0, 8.7, tz1], 'liso', W);
  cuad([tx0, 8.5, tz0], [tx0, 8.5, tz1], [tx0, 8.7, tz1], [tx0, 9.5, tz0], 'liso', W);
  cuad([tx1, 8.5, tz0], [tx1, 8.5, tz1], [tx1, 8.7, tz1], [tx1, 9.5, tz0], 'liso', W);
  // roof sheet, underside and fascias
  const rx0 = 0.9, rx1 = 9.7, rz0 = 6.45, rz1 = 16.9;
  inclinado(rx0, rx1, 9.68, rz0, 8.8, rz1, 'metal', ROOF);
  cuad([rx0, 9.52, rz0], [rx1, 9.52, rz0], [rx1, 8.66, rz1], [rx0, 8.66, rz1], 'metal', 0xc5c9ca);
  cuad([rx0, 9.52, rz0], [rx1, 9.52, rz0], [rx1, 9.72, rz0], [rx0, 9.72, rz0], 'metal', 0x8b9291);
  cuad([rx0, 8.66, rz1], [rx1, 8.66, rz1], [rx1, 8.82, rz1], [rx0, 8.82, rz1], 'metal', 0x8b9291);
  for (const x of [rx0, rx1]) {
    cuad([x, 9.52, rz0], [x, 8.66, rz1], [x, 8.82, rz1], [x, 9.72, rz0], 'metal', 0x8b9291);
  }
  for (let i = 1; i < 22; i++) {
    const x = rx0 + i * 0.4;
    cuad([x - 0.03, 9.71, rz0], [x + 0.03, 9.71, rz0], [x + 0.03, 8.83, rz1], [x - 0.03, 8.83, rz1], 'metal', 0x83898b);
  }

  // Low roofs
  techo(0.1, 6.2, F, 4.05, 5.82, 'metal', ROOF);
  techo(0.1, 6.2, 16.6, 20.6, 5.02, 'metal', ROOF);
  techo(9.4, 16.8, 0.75, 16.8, 4.83, 'metal', ROOF);
  techo(6.2, 9.4, F, 6.9, 4.83, 'concreto', 0xaaa9a3);
  for (let i = 0; i < 12; i++) {
    const z = 2.4 + i * 1.2;
    caja(9.4, 16.8, 4.8, 4.87, z, z + 0.05, 'metal', 0x858b8d);
  }

  // ---------- PARKING FRONT ----------
  caja(0.1, 0.5, 0, 6.15, 0.12, F, 'liso', W);
  caja(5.85, 6.2, 0, 5.95, 0.12, F, 'liso', W);
  caja(0.5, 5.85, 5.7, 5.95, 0.08, F, 'metal', 0x959c9f);
  for (let i = 0; i < 27; i++) {
    const x = 0.55 + i * 0.196;
    caja(x, x + 0.08, 5.72, 5.99, 0.04, 0.08, 'metal', 0x7f878a);
  }
  // silvery panels above a glazed strip
  rejilla(0.5, 5.85, 4.75, 5.7, 4, 1, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.03, a1 - 0.03, y0 + 0.03, y1 - 0.03, F - 0.02, 'metal', 0xc3cacd);
  });
  rejilla(0.5, 5.85, 3.75, 4.75, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.03, a1 - 0.03, y0, y1, F, {vidrio: 0x9caeb6, marco: 0xaab1b4, grosor: 0.05});
  });
  // entrance with roll-up shutter
  pano('frente', 0.5, 5.85, 0, 3.7, F - 0.02, 'liso', DK);
  caja(0.55, 4.3, 0.05, 2.75, 0.22, F, 'metal', 0x596064);
  for (let i = 0; i < 13; i++) {
    const y = 0.15 + i * 0.2;
    caja(0.55, 4.3, y, y + 0.05, 0.18, 0.22, 'metal', 0x7d8589);
  }
  caja(4.3, 4.45, 0, 2.8, 0.15, F, 'metal', GR);
  ventana('frente', 4.5, 5.8, 0.05, 2.7, F - 0.03, {vidrio: 0x33414a, marco: GR, nx: 2});
  // teal awning
  const az = -1.0;
  inclinado(0.35, 6.0, 2.75, az, 3.8, F, 'liso', TEAL);
  cuad([0.35, 2.73, az], [6.0, 2.73, az], [6.0, 3.78, F], [0.35, 3.78, F], 'liso', 0x438f95);
  cuad([0.35, 2.45, az], [6.0, 2.45, az], [6.0, 2.76, az], [0.35, 2.76, az], 'liso', 0x4fa3a9);
  for (const x of [0.35, 6.0]) {
    cuad([x, 2.45, az], [x, 2.45, F], [x, 3.8, F], [x, 2.76, az], 'liso', 0x4b9ca2);
  }
  for (let i = 1; i < 6; i++) {
    const x = 0.35 + i * 0.942;
    cuad([x - 0.02, 2.77, az], [x + 0.02, 2.77, az], [x + 0.02, 3.82, F], [x - 0.02, 3.82, F], 'liso', 0x8accd0);
  }
  aviso('frente', 1.7, 4.7, 2.48, 2.74, az - 0.02, 'PARQUEADERO', {fondo: 0x4fa3a9, tinta: 0x17282c});

  // ---------- WHITE SHOP FRONT ----------
  caja(6.2, 17.05, 0, 0.22, 0.2, F, 'concreto', 0x8d9090);
  caja(6.2, 17.05, 3.55, 3.68, 0.18, F, 'liso', W2);
  for (const x of [6.25, 10.05, 13.75, 16.8]) caja(x, x + 0.22, 0, 4.5, 0.2, F, 'liso', 0xf1f1ee);

  // framed bays with black-and-white illustrations
  const mural = (a0, a1, s) => {
    const y0 = 0.45, y1 = 2.75, w = a1 - a0, p = 0.2;
    ventana('frente', a0, a1, y0, y1, F, {vidrio: 0xaeb7bb, marco: 0x55595c, grosor: 0.06, nx: 2});
    const q = (u0, v0, u1, v1, u2, v2, u3, v3, c) => {
      const f = (u, v) => [a0 + w * (s > 0 ? u : 1 - u), y0 + (y1 - y0) * v, p];
      cuad(f(u0, v0), f(u1, v1), f(u2, v2), f(u3, v3), 'liso', c);
    };
    q(0.12, 0.06, 0.62, 0.06, 0.56, 0.50, 0.22, 0.54, INK);
    q(0.24, 0.54, 0.52, 0.52, 0.56, 0.80, 0.26, 0.82, INK);
    q(0.26, 0.80, 0.34, 0.80, 0.28, 0.95, 0.24, 0.92, INK);
    q(0.46, 0.80, 0.55, 0.80, 0.56, 0.95, 0.51, 0.92, INK);
    q(0.66, 0.06, 0.90, 0.06, 0.88, 0.42, 0.70, 0.46, 0x3c3f43);
    q(0.70, 0.46, 0.88, 0.44, 0.90, 0.63, 0.72, 0.65, 0x3c3f43);
  };
  mural(6.75, 8.2, 1);
  mural(8.4, 9.85, -1);
  mural(10.5, 11.95, 1);
  mural(12.1, 13.55, -1);
  // glazed entrance at the right
  ventana('frente', 14.2, 16.6, 0.05, 2.75, F, {vidrio: 0x3f4f59, marco: 0x7e8588, nx: 3});
  caja(15.3, 15.36, 0.95, 1.5, 0.12, F, 'metal', 0xd5d8d9);
  // slim upper lights
  for (const [a, b] of [[6.75, 9.85], [10.5, 13.55], [14.2, 16.6]]) {
    ventana('frente', a, b, 2.9, 3.45, F, {vidrio: VID, marco: 0xc6cacb, grosor: 0.05, nx: 4});
  }

  // terrace edge
  caja(6.2, 9.2, 4.8, 5.05, F, 0.5, 'liso', W);
  baranda('frente', 6.2, 9.2, 5.05, 0.4, {alto: 0.85, color: 0xb9bfc1, vidrio: 0xa9bcc4});

  // blue sign and logo panel
  caja(9.3, 13.6, 4.45, 6.7, 0.1, F, 'liso', BLUE);
  aviso('frente', 9.7, 13.2, 4.65, 5.6, 0.08, 'Dentix', {fondo: BLUE, tinta: 0xffffff});
  cuad([11.45, 5.7, 0.07], [11.95, 6.15, 0.07], [11.7, 6.42, 0.07], [11.45, 6.2, 0.07], 'liso', 0xe23a3f);
  cuad([11.45, 5.7, 0.07], [10.95, 6.15, 0.07], [11.2, 6.42, 0.07], [11.45, 6.2, 0.07], 'liso', 0xe23a3f);
  caja(13.6, 17.05, 4.45, 6.8, 0.18, F, 'liso', 0xf0f0ee);
  caja(14.9, 15.7, 5.6, 5.72, 0.14, 0.18, 'liso', 0xc9474b);
  caja(15.05, 15.55, 5.8, 6.1, 0.14, 0.18, 'liso', 0xc9474b);
  caja(9.2, 17.05, 6.8, 6.88, 0.15, 0.8, 'metal', 0xc3c7c8);

  // ---------- SET-BACK UPPER FACADE: dog poster ----------
  const P = tz0;
  caja(5.1, 8.9, 5.5, 9.0, P - 0.06, P, 'liso', 0xd5d6d6);
  const d = (pts, c, z) => cuad([pts[0], pts[1], z], [pts[2], pts[3], z], [pts[4], pts[5], z], [pts[6], pts[7], z], 'liso', c);
  const z1 = P - 0.08, z2 = P - 0.1, z3 = P - 0.12;
  d([6.3, 5.55, 8.6, 5.55, 8.1, 6.7, 6.8, 6.7], INK, z1);
  d([6.65, 6.6, 8.2, 6.6, 8.35, 7.7, 6.5, 7.7], INK, z1);
  d([6.5, 7.6, 7.1, 7.7, 6.65, 8.6, 6.4, 8.45], INK, z1);
  d([7.75, 7.7, 8.35, 7.6, 8.5, 8.45, 8.2, 8.6], INK, z1);
  d([7.15, 6.5, 7.7, 6.5, 7.55, 7.65, 7.3, 7.65], 0xf0f0ee, z2);
  d([7.05, 5.6, 7.8, 5.6, 7.7, 6.3, 7.15, 6.3], 0xe4e4e2, z2);
  d([7.28, 6.72, 7.57, 6.72, 7.62, 6.92, 7.23, 6.92], INK, z3);
  d([6.82, 7.18, 7.05, 7.18, 7.05, 7.34, 6.82, 7.34], 0xc8c8c4, z2);
  d([7.8, 7.18, 8.03, 7.18, 8.03, 7.34, 7.8, 7.34], 0xc8c8c4, z2);
  // pink lettering strips
  caja(5.3, 6.35, 8.5, 8.66, P - 0.09, P - 0.06, 'liso', 0xd45c7c);
  caja(5.3, 6.1, 8.22, 8.36, P - 0.09, P - 0.06, 'liso', 0xd45c7c);
  // terrace doors, left of the poster
  ventana('frente', 1.9, 4.6, 5.15, 7.4, P, {vidrio: VID, marco: 0x8b9194, nx: 3});

  // ---------- SIDES AND BACK ----------
  // tall volume, side windows
  for (let i = 0; i < 3; i++) {
    const z = 8.4 + i * 2.7;
    ventana('der', z, z + 1.5, 6.4, 7.6, tx1, {vidrio: VID, marco: 0x9aa0a2, nx: 2});
  }
  for (const y of [6.2, 7.5]) {
    pano('izq', tz0, tz1, y, y + 0.03, tx0 - 0.02, 'liso', 0xc9cccb);
  }
  // patio wall
  ventana('izq', 4.5, 5.9, 1.0, 2.3, 3.55, {vidrio: VID, marco: 0x9aa0a2, nx: 2});
  // rear left wing
  rejilla(0.5, 5.8, 0, 5, 3, 2, (a0, a1, y0) => {
    ventana('fondo', a0 + 0.3, a1 - 0.3, y0 + 1.0, y0 + 2.1, 20.6, {vidrio: VID, marco: 0x9aa0a2, nx: 2});
  });
  // rear of the shop
  rejilla(7.0, 16.5, 2.9, 4.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0, y1, 17.0, {vidrio: VID, marco: 0x9aa0a2, nx: 2});
  });
  caja(7.4, 8.5, 0, 2.2, 17.0, 17.05, 'metal', 0x6d7376);
  ventana('fondo', 2.5, 5.2, 6.6, 7.7, tz1, {vidrio: VID, marco: 0x9aa0a2, nx: 3});

  // rooftop equipment on the low roof
  caja(11.0, 12.2, 4.8, 5.7, 9.0, 10.0, 'metal', 0xb9bdbe);
  caja(13.6, 14.6, 4.8, 5.5, 12.0, 12.9, 'metal', 0xaeb3b5);
}
