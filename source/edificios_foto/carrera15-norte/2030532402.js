export const medidas = { ancho: 31.1, fondo: 16.0, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1f2023, BANDA = 0x2b2c2f, JUNTA = 0x4a4c50, MARCO = 0x17181a;
  const LAD = 0xa3614a, LAD2 = 0x96553f, BLANCO = 0xd9d8d2, ROJO = 0xa8262b;
  const VID = 0x56636a, VIDOSC = 0x2c3338, VIDBR = 0x6b625a, GRIS = 0x8b8a86;
  const X0 = 4.5, X1 = 30.9, ZF = 0.3, ZR = 1.9, ZB = 15.9;
  const RA = 7.6, RB = 28.3;            // recessed balcony strip
  const F = [3.35, 5.95, 8.55, 11.15];  // upper floor levels
  const TOP = 13.1;

  // sign with a thin solid board behind it
  function letrero(a0, a1, y0, y1, z, texto, fondo, tinta){
    caja(a0, a1, y0, y1, z, z + 0.12, 'liso', fondo);
    aviso('frente', a0, a1, y0, y1, z - 0.015, texto, {fondo: fondo, tinta: tinta});
  }
  // dress silhouette displayed against a shop window
  function vestido(x, y, h, z, color){
    cuad([x - h * 0.24, y, z], [x + h * 0.24, y, z], [x + h * 0.06, y + h * 0.62, z], [x - h * 0.06, y + h * 0.62, z], 'liso', color);
    cuad([x - h * 0.06, y + h * 0.62, z], [x + h * 0.06, y + h * 0.62, z], [x + h * 0.1, y + h, z], [x - h * 0.1, y + h, z], 'liso', color);
  }

  // ---------- MAIN MASSING ----------
  caja(X0, X1, 0, TOP, ZR, ZB, 'ladrillo', LAD2);
  caja(X0, RA, 2.65, TOP, ZF, ZR, 'liso', NEGRO);
  caja(RB, X1, 2.65, TOP, ZF, ZR, 'liso', NEGRO);
  caja(6.4, X1, 0, 2.65, 1.2, ZR, 'liso', 0x2a2827);
  pano('frente', RA, RB, 2.65, TOP, ZR - 0.01, 'liso', 0x34363a);

  // dark spandrel bands, with panel joints and white soffits
  for (let i = 0; i < 4; i++) {
    const y = F[i];
    caja(X0, X1, y - 0.7, y, 0.22, ZR, 'liso', BANDA);
    cuad([RA, y - 0.7, 0.24], [RB, y - 0.7, 0.24], [RB, y - 0.7, ZR], [RA, y - 0.7, ZR], 'liso', i === 0 ? 0x6d6a66 : BLANCO);
    for (let k = 1; k < 24; k++) {
      const x = X0 + k * (X1 - X0) / 24;
      pano('frente', x - 0.02, x + 0.02, y - 0.7, y, 0.205, 'metal', JUNTA);
    }
    pano('frente', X0, X1, y - 0.05, y, 0.2, 'metal', JUNTA);
  }
  cuad([X0, 2.65, 0.24], [RA, 2.65, 0.24], [RA, 2.65, ZR], [X0, 2.65, ZR], 'liso', 0x55524e);
  cuad([RB, 2.65, 0.24], [X1, 2.65, 0.24], [X1, 2.65, ZR], [RB, 2.65, ZR], 'liso', 0x55524e);

  // top dark band and brick attic
  caja(X0, X1, TOP, 13.55, 0.22, ZB, 'liso', BANDA);
  cuad([RA, TOP, 0.24], [RB, TOP, 0.24], [RB, TOP, ZR], [RA, TOP, ZR], 'liso', BLANCO);
  for (let k = 1; k < 24; k++) {
    const x = X0 + k * (X1 - X0) / 24;
    pano('frente', x - 0.02, x + 0.02, TOP, 13.55, 0.205, 'metal', JUNTA);
  }
  caja(X0, X1, 13.55, 14.24, ZF, ZB, 'ladrillo', LAD);
  caja(X0, X1, 14.24, 14.3, 0.25, ZB, 'liso', 0x3a3230);
  techo(X0 + 0.1, X1 - 0.1, 0.5, ZB - 0.1, 14.315, 'concreto', 0x85827c);

  // ---------- GLAZED END BAYS ----------
  for (let i = 0; i < 4; i++) {
    const y0 = F[i] + 0.03, y1 = (i < 3 ? F[i + 1] - 0.7 : TOP) - 0.03;
    ventana('frente', X0 + 0.08, RA - 0.05, y0, y1, ZF, {vidrio: i === 0 ? 0x4a5054 : VIDBR, marco: MARCO, nx: 3, ny: i === 3 ? 2 : 1});
    ventana('frente', RB + 0.05, X1 - 0.08, y0, y1, ZF, {vidrio: VIDOSC, marco: MARCO, nx: 3, ny: 1});
  }
  // vinyl posters on the end bays
  pano('frente', 4.7, 6.45, 8.75, 10.3, 0.225, 'liso', 0x94705f);
  pano('frente', 6.55, 7.45, 8.75, 9.7, 0.225, 'liso', 0x7a5148);
  aviso('frente', 28.5, 30.7, 8.75, 10.3, 0.225, 'ODONTOLOGIA', {fondo: 0x33475e, tinta: 0xd8c48a});
  pano('frente', 28.5, 30.7, 6.1, 7.7, 0.225, 'liso', 0x8e6045);
  vestido(5.9, 3.45, 1.7, 0.22, 0xe4e2dc);
  vestido(6.75, 3.45, 1.45, 0.22, 0xbdb9b2);

  // ---------- RECESSED BALCONIES ----------
  const ZP = ZR - 0.02;
  for (let i = 0; i < 4; i++) {
    const y0 = F[i], y1 = i < 3 ? F[i + 1] - 0.7 : TOP;
    rejilla(RA + 0.05, 13.05, y0 + 0.05, y1 - 0.06, 4, 1, (a0, a1, b0, b1, c) => {
      ventana('frente', a0, a1, b0, b1, ZP, {vidrio: (c + i) % 3 === 0 ? VIDOSC : VID, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.05, margenY: 0});
    ventana('frente', 13.85, 14.55, y0 + 0.05, y1 - 0.06, ZP, {vidrio: VIDOSC, marco: MARCO, nx: 1, ny: 2});
    rejilla(15.25, 26.9, y0 + 0.05, y1 - 0.06, 8, 1, (a0, a1, b0, b1, c) => {
      ventana('frente', a0, a1, b0, b1, ZP, {vidrio: (c * 2 + i) % 5 === 0 ? VIDOSC : VID, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.06, margenY: 0});
    // twin red piers
    caja(13.1, 13.8, y0, y1, ZR - 0.3, ZR, 'liso', ROJO);
    caja(14.6, 15.2, y0, y1, ZR - 0.3, ZR, 'liso', ROJO);
    // oblique glazed end on the right
    cuad([26.9, y0, ZR], [RB, y0, 0.45], [RB, y1, 0.45], [26.9, y1, ZR], 'vidrio', VIDOSC);
    for (let k = 0; k <= 2; k++) {
      const x = 26.92 + k * 0.65, z = ZR - 0.05 - k * 0.673;
      caja(x, x + 0.06, y0, y1, z - 0.05, z + 0.03, 'metal', MARCO);
    }
    // glass balustrade
    baranda('frente', RA, RB, y0, 0.32, {alto: 0.92, color: 0x33363a, vidrio: 0x7d8a90});
    for (let k = 0; k <= 18; k++) {
      const x = RA + 0.03 + k * (RB - RA - 0.06) / 18;
      caja(x - 0.02, x + 0.02, y0, y0 + 0.92, 0.29, 0.34, 'metal', 0x3a3d41);
    }
  }
  // railing in front of the first-floor end bays
  baranda('frente', X0, RA, F[0], 0.24, {alto: 0.5, color: 0x33363a, cada: 1});
  baranda('frente', RB, X1, F[0], 0.24, {alto: 0.9, color: 0x33363a, cada: 1});

  // advertising inside the balconies
  aviso('frente', 7.75, 9.5, 3.5, 5.15, 1.78, 'PAPELERIA', {fondo: 0xd2c42c, tinta: 0x2c2c2c});
  aviso('frente', 7.8, 9.0, 6.75, 7.7, 1.78, 'ROLL-UK', {fondo: 0x26292b, tinta: 0xe6e6e6});
  pano('frente', 18.4, 19.4, 6.1, 7.7, 1.78, 'liso', 0x8a5d42);
  aviso('frente', 20.0, 21.6, 6.9, 7.6, 1.78, 'PORTAL FINANZAS', {fondo: 0x39434b, tinta: 0xdfe5e8});
  pano('frente', 25.4, 26.7, 3.5, 5.1, 1.78, 'liso', 0x7e3350);

  // ---------- FACADE SIGNS ----------
  letrero(4.55, 7.6, 5.28, 5.92, 0.1, 'Paola Dimaya', 0x37322f, 0xf2f0ea);
  letrero(7.7, 10.6, 5.3, 5.9, 0.1, 'CORRESPONSAL BANCARIO', 0xe3cf2e, 0x24262a);
  aviso('frente', 12.9, 15.4, 5.35, 5.85, 0.19, 'UNI RUEDA', {fondo: BANDA, tinta: 0xe2e2df});
  aviso('frente', 15.3, 18.6, 7.95, 8.45, 0.19, 'COMERCIAL', {fondo: BANDA, tinta: 0xe2e2df});
  letrero(15.8, 18.6, 5.9, 6.88, 0.18, 'COLLAGEN PEPTIDES', 0xf1f3f0, 0x3f8a72);
  letrero(18.4, 21.8, 8.5, 9.42, 0.18, '321-3764831 7644224', 0x3d8068, 0xf0f4ee);
  pano('frente', 18.45, 19.25, 8.54, 9.38, 0.155, 'liso', 0xb9c58e);
  letrero(26.6, 29.5, 5.6, 6.55, 0.1, 'Júbilo', 0xf3f3f1, 0x1d2126);
  letrero(8.5, 10.2, 3.3, 3.78, 0.16, 'Bancolombia', 0xf0f0ee, 0x23407c);
  letrero(10.9, 13.7, 3.3, 3.95, 0.16, 'TecnoMóviles', 0xe9ecf2, 0x3b54a0);

  // ---------- GROUND FLOOR ----------
  const ZG = 1.2;
  // garage entrance, set back under the first floor
  pano('frente', X0 + 0.2, 6.4, 0, 2.6, ZR - 0.03, 'liso', 0x121314);
  for (let k = 0; k < 8; k++) {
    const x = 4.8 + k * 0.2;
    caja(x, x + 0.04, 0, 2.6, ZR - 0.1, ZR, 'metal', 0x3a3a3b);
  }
  caja(X0, X0 + 0.22, 0, 2.65, 0.4, ZR, 'liso', 0x2a2a2b);
  // piers between shops
  const pilas = [6.4, 8.6, 13.6, 15.8, 18.7, 21.2, 24.0, 27.0, 30.65];
  for (const x of pilas) caja(x, x + 0.22, 0, 2.65, ZG - 0.15, ZG, 'liso', 0x1c1c1d);
  // Sexy Shop
  ventana('frente', 6.7, 7.95, 0.15, 2.05, ZG, {vidrio: 0x4a3f3c, marco: MARCO, nx: 2, ny: 1});
  aviso('frente', 6.65, 8.55, 2.12, 2.6, ZG - 0.04, 'Sexy Shop 24h', {fondo: 0x3b2b28, tinta: 0xe5c9b2});
  aviso('frente', 8.0, 8.55, 0.2, 2.05, ZG - 0.04, '24', {fondo: 0x20272b, tinta: 0xd9574f});
  vestido(6.98, 0.35, 1.45, ZG - 0.08, 0xc99a86);
  vestido(7.6, 0.35, 1.45, ZG - 0.08, 0xb7b795);
  // bridal shop
  ventana('frente', 8.9, 13.5, 0.15, 2.05, ZG, {vidrio: 0x34383c, marco: MARCO, nx: 4, ny: 1});
  aviso('frente', 8.85, 13.55, 2.12, 2.6, ZG - 0.04, 'NOVIAS', {fondo: 0x7a655b, tinta: 0xe9ddd2});
  vestido(9.5, 0.3, 1.5, ZG - 0.08, 0x8e9499);
  vestido(10.6, 0.3, 1.5, ZG - 0.08, 0xb9b9b8);
  vestido(11.75, 0.3, 1.6, ZG - 0.08, 0xeceae5);
  vestido(12.9, 0.3, 1.5, ZG - 0.08, 0xd9d6d0);
  // golden lattice door
  pano('frente', 13.85, 15.8, 0, 2.55, ZG - 0.02, 'liso', 0x17140f);
  rejilla(13.88, 15.78, 0.05, 2.5, 4, 5, (a0, a1, b0, b1) => {
    const z = ZG - 0.05, t = 0.055, C = 0xb39a68;
    cuad([a0, b0, z], [a0 + t, b0, z], [a1, b1, z], [a1 - t, b1, z], 'metal', C);
    cuad([a1 - t, b0, z], [a1, b0, z], [a0 + t, b1, z], [a0, b1, z], 'metal', C);
  }, {margenX: 0, margenY: 0});
  // remaining shops
  ventana('frente', 16.05, 18.65, 0.1, 2.15, ZG, {vidrio: 0x5b5a57, marco: 0x4b4039, nx: 3, ny: 1});
  pano('frente', 16.05, 18.65, 2.2, 2.6, ZG - 0.03, 'liso', 0x5a4a42);
  ventana('frente', 18.98, 21.15, 0.05, 2.5, ZG, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 2});
  ventana('frente', 21.48, 22.55, 0.1, 2.5, ZG, {vidrio: VIDOSC, marco: MARCO, nx: 1, ny: 2});
  aviso('frente', 22.6, 23.95, 0.15, 2.4, ZG - 0.04, 'PROMO', {fondo: 0x2f6350, tinta: 0xe8e6d8});
  ventana('frente', 24.28, 26.95, 0.1, 2.1, ZG, {vidrio: VIDOSC, marco: MARCO, nx: 3, ny: 1});
  aviso('frente', 24.28, 26.95, 2.16, 2.6, ZG - 0.04, 'PELUQUERIA', {fondo: 0x2b2a2e, tinta: 0xd9cf6a});
  ventana('frente', 27.28, 30.6, 0.1, 2.05, ZG, {vidrio: 0x59636b, marco: MARCO, nx: 4, ny: 1});
  aviso('frente', 27.28, 30.6, 2.12, 2.6, ZG - 0.04, 'MUNDIAL', {fondo: 0x26397e, tinta: 0xf2f2f2});

  // ---------- LOW LEFT WING (NOVIOS) ----------
  const ZN = 2.2;
  caja(0, X0, 0, 6.6, ZN, ZB, 'ladrillo', LAD);
  caja(0, X0, 6.6, 6.7, ZN - 0.05, ZB, 'liso', 0x4a3a34);
  techo(0.15, X0 - 0.05, ZN + 0.15, ZB - 0.15, 6.715, 'concreto', 0x85827c);
  caja(0, X0, 2.65, 3.35, ZN - 0.08, ZN, 'liso', BANDA);
  for (let k = 1; k < 4; k++) pano('frente', k * 1.12 - 0.02, k * 1.12 + 0.02, 2.65, 3.35, ZN - 0.095, 'metal', JUNTA);
  ventana('frente', 0.08, X0 - 0.06, 3.38, 5.38, ZN, {vidrio: 0x8b9594, marco: 0xd8d8d4, nx: 4, ny: 1});
  aviso('frente', 0.02, X0 - 0.02, 5.42, 6.12, ZN - 0.06, 'NOVIOS', {fondo: 0x121316, tinta: 0xf5f5f3});
  vestido(0.65, 3.45, 1.65, ZN - 0.08, 0x24563f);
  vestido(1.75, 3.45, 1.7, ZN - 0.08, 0x2f6b4c);
  vestido(3.85, 3.45, 1.6, ZN - 0.08, 0x2a5a46);
  pano('frente', 0.25, X0, 0, 2.6, ZN - 0.02, 'liso', 0x121314);
  caja(0, 0.25, 0, 2.65, ZN - 0.08, ZN, 'liso', 0x2a2a2b);
  for (let k = 0; k < 19; k++) {
    const x = 0.4 + k * 0.21;
    caja(x, x + 0.04, 0, 2.6, ZN - 0.06, ZN, 'metal', 0x3a3a3b);
  }
  caja(0.25, X0, 1.25, 1.31, ZN - 0.07, ZN, 'metal', 0x3a3a3b);

  // ---------- ROOF ----------
  // set-back brick parapet on the left
  caja(X0, 10.5, 14.3, 14.84, 1.0, ZB, 'ladrillo', LAD);
  caja(X0, 10.5, 14.84, 14.9, 0.95, ZB, 'liso', 0x3a3230);
  techo(X0 + 0.15, 10.4, 1.2, ZB - 0.15, 14.915, 'concreto', 0x85827c);
  // white-framed sunroom with sloping top
  ventana('frente', 10.55, 13.1, 14.3, 15.45, 2.6, {vidrio: 0x87969d, marco: 0xe2e2de, nx: 3, ny: 1});
  cuad([10.5, 15.45, 2.6], [13.1, 15.45, 2.6], [13.1, 16.05, 2.6], [10.5, 15.55, 2.6], 'liso', 0xe2e2de);
  cuad([10.5, 14.3, 2.6], [10.5, 14.3, 4.6], [10.5, 15.55, 4.6], [10.5, 15.55, 2.6], 'vidrio', 0x87969d);
  cuad([10.5, 14.3, 4.6], [13.1, 14.3, 4.6], [13.1, 16.05, 4.6], [10.5, 15.55, 4.6], 'liso', 0xd2d2ce);
  cuad([10.4, 15.55, 2.45], [13.1, 16.08, 2.45], [13.1, 16.08, 4.6], [10.4, 15.55, 4.6], 'metal', 0xdcdcd8);
  caja(10.48, 10.58, 14.3, 15.55, 2.55, 2.65, 'metal', 0xe2e2de);
  // brick penthouse
  caja(13.1, 17.6, 14.3, 16.2, 2.2, 9.5, 'ladrillo', LAD);
  caja(13.05, 17.6, 16.2, 16.27, 2.15, 9.5, 'liso', 0x4a3a34);
  caja(16.9, 17.6, 16.27, 16.65, 2.2, 3.2, 'ladrillo', LAD);
  ventana('frente', 13.5, 14.95, 14.75, 15.85, 2.2, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 15.65, 17.1, 14.75, 15.85, 2.2, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
  // tower with the building's name
  caja(11.9, 15.0, 14.3, 18.35, 4.2, 9.5, 'ladrillo', LAD);
  caja(11.85, 15.05, 18.35, 18.42, 4.15, 9.55, 'liso', 0x4a3a34);
  caja(13.0, 13.7, 18.42, 18.58, 6, 6.7, 'liso', 0x33383b);
  aviso('frente', 12.4, 14.0, 17.38, 18.15, 4.17, 'UNI', {fondo: LAD, tinta: 0xe6e3dc});
  aviso('frente', 12.15, 14.85, 16.5, 17.27, 4.17, 'RUEDA', {fondo: LAD, tinta: 0xe6e3dc});
  // open dark-framed lookout beside the tower
  caja(15.0, 16.7, 16.2, 17.1, 4.6, 8.5, 'ladrillo', LAD);
  ventana('frente', 15.2, 16.5, 16.4, 16.95, 4.6, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
  caja(15.0, 15.7, 17.1, 18.05, 6.2, 8.5, 'liso', 0x3a3a3b);
  caja(16.58, 16.7, 17.1, 18.05, 4.6, 4.72, 'metal', MARCO);
  caja(16.58, 16.7, 17.1, 18.05, 8.38, 8.5, 'metal', MARCO);
  caja(15.0, 15.12, 17.1, 18.05, 4.6, 4.72, 'metal', MARCO);
  caja(15.0, 16.85, 18.05, 18.2, 4.45, 8.6, 'metal', MARCO);
  cuad([15.0, 18.05, 4.45], [16.85, 18.05, 4.45], [16.85, 18.05, 8.6], [15.0, 18.05, 8.6], 'liso', 0x3a3a3b);

  // glazed terrace with black pergola roof
  const PA = 17.6, PB = 29.8, PZ = 1.5, PZ2 = 5.0, PY = 15.3, PY2 = 15.95;
  caja(PA, PB, 14.3, PY2, PZ2, 9.5, 'ladrillo', LAD2);
  techo(PA, PB, PZ2, 9.5, PY2 + 0.015, 'concreto', 0x7d7a75);
  ventana('frente', PA, 20.4, 14.32, PY, PZ, {vidrio: 0x5a676d, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 20.4, PB, 14.32, PY, PZ, {vidrio: 0x6d797e, marco: MARCO, nx: 12, ny: 2});
  inclinado(PA, PB, PY, PZ, PY2, PZ2, 'vidrio', 0x5f6a70);
  cuad([PB, 14.3, PZ], [PB, 14.3, PZ2], [PB, PY2, PZ2], [PB, PY, PZ], 'vidrio', 0x5a676d);
  cuad([PA, 14.3, PZ], [PA, 14.3, PZ2], [PA, PY2, PZ2], [PA, PY, PZ], 'vidrio', 0x5a676d);
  caja(PA, PB, PY - 0.06, PY + 0.06, PZ - 0.08, PZ + 0.06, 'metal', MARCO);
  caja(PA, PB, PY2 - 0.06, PY2 + 0.06, PZ2 - 0.08, PZ2 + 0.06, 'metal', MARCO);
  for (let k = 0; k <= 16; k++) {
    const x = PA + k * (PB - PA - 0.08) / 16;
    cuad([x, PY + 0.04, PZ], [x + 0.08, PY + 0.04, PZ], [x + 0.08, PY2 + 0.04, PZ2], [x, PY2 + 0.04, PZ2], 'metal', MARCO);
  }
  // brick pier at the right end
  caja(29.8, X1, 14.3, 15.75, 0.6, 5.0, 'ladrillo', LAD);
  caja(29.76, X1, 15.75, 15.82, 0.55, 5.0, 'liso', 0x4a3a34);
  // rear parapet
  caja(10.5, X1, 14.3, 14.8, ZB - 0.2, ZB, 'ladrillo', LAD);

  // ---------- LEFT SIDE (above the low wing) ----------
  for (let i = 1; i < 4; i++) {
    rejilla(4.0, 14.5, F[i] + 0.85, F[i] + 1.85, 4, 1, (a0, a1, b0, b1) => {
      ventana('izq', a0, a1, b0, b1, X0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.6, margenY: 0});
    pano('izq', ZR, ZB, F[i] - 0.3, F[i], X0 - 0.015, 'concreto', GRIS);
  }

  // ---------- BACK ----------
  for (let i = 0; i < 4; i++) {
    pano('fondo', X0, X1, F[i] - 0.35, F[i], ZB + 0.015, 'concreto', GRIS);
    rejilla(X0 + 0.4, X1 - 0.4, F[i] + 0.7, F[i] + 1.9, 9, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.4, margenY: 0});
  }
  ventana('fondo', 1.0, 3.6, 4.0, 5.3, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  pano('fondo', 8.0, 9.2, 0, 2.2, ZB + 0.02, 'metal', 0x4a4d50);
  pano('fondo', 20.0, 23.0, 0, 2.4, ZB + 0.02, 'metal', 0x5a5d60);

  // ---------- RIGHT SIDE (party wall) ----------
  for (let i = 0; i < 4; i++) pano('der', ZR, ZB, F[i] - 0.3, F[i], X1 + 0.012, 'concreto', GRIS);
}
