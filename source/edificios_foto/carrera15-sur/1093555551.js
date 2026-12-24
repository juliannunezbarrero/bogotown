export const medidas = { ancho: 14.0, fondo: 23.3, alto: 15.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d8d2, LADR = 0x8f4f3e, LADR2 = 0x7d4436, GRIS = 0x8e9294, OSC = 0x33373a;
  const MARCO = 0xc9cbc9, VID = 0x5b6b74, VID2 = 0x47627c, CONC = 0xa19d95;
  const X0 = 0.55, XC = 0.75, XB = 0.95, XT = 10.0, ZF = 11.5, ZB = 23.1, TOP = 12.8;
  const soffit = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- main volumes ----------
  caja(1.05, 14, 0, 3.2, 0.9, ZF, 'concreto', 0xb5b0a6);
  caja(XC, 14, 3.2, TOP, 0.2, ZF, 'liso', BLANCO);
  caja(1.3, 8.98, 0, 3.2, ZF, ZB, 'concreto', 0xb0aaa0);
  caja(XB, 8.98, 3.2, TOP, ZF, ZB, 'ladrillo', LADR);
  caja(8.98, 10.4, 0, TOP, 13.9, 20.55, 'liso', 0xc9c6bd);
  soffit(X0, 14, 0, 0.95, 3.2, 0xb9b6ae);
  soffit(X0, 1.1, 0.9, ZF, 3.2, 0xb9b6ae);
  soffit(XB, 1.35, ZF, ZB, 3.2, 0xb9b6ae);

  // ---------- projecting bands wrapping the corner ----------
  caja(X0, XT, 3.2, 4.5, 0, ZF, 'ladrillo', LADR);
  [[6.0, 7.3], [8.8, 10.1], [11.6, TOP]].forEach(([a, b]) => {
    caja(X0, XT, a, b, 0, ZF, 'liso', BLANCO);
    soffit(X0, XT, 0, 0.22, a, 0xc4c3bd);
    soffit(X0, XC + 0.02, 0.2, ZF, a, 0xc4c3bd);
    caja(X0 - 0.03, XT, b - 0.07, b, -0.04, ZF, 'liso', 0xb9b8b2);
  });

  // ---------- strip windows of the white volume ----------
  const pisos = [[4.5, 6.0], [7.3, 8.8], [10.1, 11.6]];
  pisos.forEach(([a, b], k) => {
    const v = k === 0 ? VID2 : VID;
    const mat = k === 0 ? 'ladrillo' : 'liso', col = k === 0 ? LADR2 : BLANCO;
    // front
    ventana('frente', 0.85, 1.95, a, b, 0.2, {vidrio: v, marco: MARCO, nx: 2});
    ventana('frente', 1.95, 3.65, a, b, 0.2, {vidrio: k === 0 ? 0x3d6fa5 : v, marco: MARCO, nx: k === 0 ? 1 : 2});
    ventana('frente', 3.65, 4.6, a, b, 0.2, {vidrio: v, marco: MARCO, nx: 2});
    caja(4.6, 6.2, a, b, 0.04, 0.3, mat, col);
    ventana('frente', 6.2, 7.9, a, b, 0.2, {vidrio: v, marco: MARCO, nx: 2});
    caja(7.9, 8.1, a, b, 0.08, 0.3, 'liso', BLANCO);
    ventana('frente', 8.1, 9.85, a, b, 0.2, {vidrio: v, marco: MARCO, nx: 2});
    // side street
    ventana('izq', 0.3, 6.2, a, b, XC, {vidrio: v, marco: MARCO, nx: 6});
    caja(X0 + 0.04, XC + 0.1, a, b, 6.2, 7.2, mat, col);
    ventana('izq', 7.2, 11.1, a, b, XC, {vidrio: v, marco: MARCO, nx: 4});
    caja(X0 + 0.04, XC + 0.1, a, b, 11.1, ZF, mat, col);
  });

  // poster in the second floor front window
  aviso('frente', 2.1, 3.5, 4.85, 5.65, 0.12, 'COMPUTADORES', {fondo: 0x2d5f9c, tinta: 0xe8eef5});

  // ---------- blind brick tower on the right of the front ----------
  caja(XT, 14, 3.2, TOP + 0.15, -0.1, 0.6, 'ladrillo', LADR);
  soffit(XT, 14, -0.1, 0.3, 3.2, 0x9b9890);
  caja(XT, 14, TOP + 0.15, TOP + 0.25, -0.13, 0.6, 'concreto', CONC);
  ventana('frente', 11.6, 13.8, 5.75, 6.35, -0.1, {vidrio: 0x2f383d, marco: 0x55585a, nx: 3});
  ventana('frente', 12.5, 13.8, 7.75, 8.55, -0.1, {vidrio: 0x9aa5a6, marco: MARCO, nx: 2});
  ventana('frente', 11.6, 13.8, 10.7, 11.3, -0.1, {vidrio: 0x2f383d, marco: 0x55585a, nx: 3});
  aviso('frente', 10.3, 13.3, 3.4, 4.6, -0.12, 'HUSKOS', {fondo: 0x834839, tinta: 0xd5d3d0});

  // ---------- brick volume on the side street ----------
  pisos.forEach(([a, b], k) => {
    const z0 = 12.6, z1 = k === 0 ? 22.4 : 21.9;
    ventana('izq', z0, z1, a, b, XB, {vidrio: k === 1 ? VID2 : VID, marco: 0xdcdcd8, nx: 9, grosor: 0.09});
    caja(XB - 0.06, XB + 0.1, a - 0.1, a, z0 - 0.05, z1 + 0.05, 'liso', 0xc8c5bd);
  });
  caja(XB - 0.05, XB + 0.2, TOP - 0.12, TOP, ZF, ZB, 'concreto', CONC);

  // ---------- ground floor, front: shops under the overhang ----------
  caja(1.05, 14, 2.6, 3.2, 0.4, 1.0, 'liso', 0x8c8880);
  soffit(1.05, 14, 0.4, 0.92, 2.6, 0x77746d);
  [1.05, 3.6, 6.1, 8.0, 10.0, 13.75].forEach(x =>
    caja(x, x + 0.25, 0, 2.62, 0.45, 1.0, 'liso', 0xc3bfb5));
  aviso('frente', 1.1, 3.6, 2.62, 3.16, 0.37, 'SERVICIO TECNICO', {fondo: 0x17191a, tinta: 0xe9e6d8});
  aviso('frente', 3.75, 6.1, 2.62, 3.16, 0.37, 'COMPUTADORES', {fondo: 0x22272c, tinta: 0x8fc3e0});
  aviso('frente', 7.9, 10.0, 2.62, 3.16, 0.37, 'SOFTWARE DE FACTURACION', {fondo: 0xdfe3e4, tinta: 0x26394f});
  aviso('frente', 10.05, 11.4, 2.62, 3.16, 0.37, 'DRCI', {fondo: 0xe9ebea, tinta: 0x1f3550});
  aviso('frente', 11.45, 13.95, 2.62, 3.16, 0.37, 'DISEÑAMOS APP & PAGINAS WEB', {fondo: 0xd6dadb, tinta: 0x2a3b4a});
  // Servicio Tecnico
  ventana('frente', 1.3, 2.5, 0.55, 2.6, 0.9, {vidrio: 0x39434a, marco: 0x8b8f91, nx: 2, ny: 2});
  caja(1.3, 2.5, 0, 0.55, 0.75, 1.0, 'liso', 0xb0302c);
  ventana('frente', 2.55, 3.55, 0.05, 2.6, 0.9, {vidrio: 0x1f2427, marco: 0x6d7173});
  // Computadores
  ventana('frente', 3.9, 4.8, 0.05, 2.6, 0.9, {vidrio: 0x1d2225, marco: 0x6d7173});
  ventana('frente', 4.85, 6.05, 0.6, 2.6, 0.9, {vidrio: 0x3a464e, marco: 0x9a9d9e, nx: 2, ny: 3});
  caja(4.85, 6.05, 0, 0.6, 0.75, 1.0, 'liso', 0x2d5c94);
  aviso('frente', 4.0, 4.7, 2.15, 2.45, 0.82, 'ABIERTO', {fondo: 0x14181c, tinta: 0xe0483a});
  // display cases
  ventana('frente', 6.4, 7.95, 1.35, 2.5, 0.9, {vidrio: 0x59666b, marco: 0xd2d2cc, nx: 4});
  ventana('frente', 6.4, 7.95, 0.3, 1.25, 0.9, {vidrio: 0x4f6d70, marco: 0xa9adac, nx: 2, ny: 2});
  // billing software shop
  ventana('frente', 8.3, 9.2, 0.05, 2.6, 0.9, {vidrio: 0x434c4e, marco: 0xb9bcbb});
  ventana('frente', 9.2, 9.98, 0.05, 2.6, 0.9, {vidrio: 0x5f7274, marco: 0xb9bcbb});
  aviso('frente', 8.4, 9.1, 1.2, 2.3, 0.82, 'FACTURA', {fondo: 0x56b843, tinta: 0xffffff});
  // DRCI glass shopfront
  ventana('frente', 10.3, 11.5, 0.05, 2.6, 0.9, {vidrio: 0x73868a, marco: 0xc2c6c6, ny: 2});
  ventana('frente', 11.5, 12.5, 0.05, 2.6, 0.9, {vidrio: 0x4e5d61, marco: 0xc2c6c6});
  ventana('frente', 12.5, 13.7, 0.05, 2.6, 0.9, {vidrio: 0x73868a, marco: 0xc2c6c6, ny: 2});
  caja(11.4, 13.75, 0, 0.12, 0.35, 1.0, 'ladrillo', LADR);

  // ---------- ground floor, side street ----------
  caja(0.85, 1.1, 2.55, 3.2, 0.95, 6.2, 'liso', 0xd4d6d6);
  soffit(0.85, 1.1, 0.95, 6.2, 2.55, 0x9a9a96);
  aviso('izq', 1.0, 6.1, 2.6, 3.15, 0.82, 'SERVICIO TECNICO COMPUTADORES', {fondo: 0xe3e5e6, tinta: 0x24467c});
  [[1.1, 2.7], [2.8, 4.4], [4.5, 6.1]].forEach(([a, b], i) => {
    ventana('izq', a, b, 0.7, 2.5, 1.05, {vidrio: [0x4c5f7c, 0x6b7894, 0x52668a][i], marco: 0xc9ccd2, nx: 2});
    pano('izq', a, b, 0.05, 0.7, 1.02, 'liso', 0x39568f);
  });
  // painted wall and entrance
  pano('izq', 6.35, 8.6, 0.05, 2.7, 1.02, 'liso', 0xaaa9a4);
  aviso('izq', 6.5, 8.45, 0.6, 2.1, 1.0, 'AKSO', {fondo: 0xb4b3ae, tinta: 0x34363a});
  caja(0.95, 1.1, 0, 2.6, 8.75, 8.87, 'metal', 0x5a4335);
  caja(0.95, 1.1, 0, 2.6, 10.55, 10.67, 'metal', 0x5a4335);
  pano('izq', 8.87, 10.55, 0.03, 2.35, 1.02, 'metal', 0x4d3529);
  ventana('izq', 8.9, 10.5, 2.35, 2.75, 1.05, {vidrio: 0x30383b, marco: 0x5a4335, nx: 2});
  pano('izq', 9.69, 9.73, 0.05, 2.35, 1.0, 'metal', 0x2c201a);
  // rear block: painted wall, barred garage gates, shutter
  pano('izq', 11.7, 14.2, 0.05, 2.7, 1.27, 'liso', 0xb3b1aa);
  aviso('izq', 11.9, 14.0, 0.5, 2.2, 1.25, 'RSK', {fondo: 0xbab8b2, tinta: 0x3b3d42});
  [[14.5, 17.3], [17.6, 20.4]].forEach(([a, b]) => {
    pano('izq', a, b, 0.05, 2.7, 1.27, 'liso', 0x4a4d4e);
    for (let i = 0; i <= 12; i++) {
      const z = a + (b - a - 0.05) * i / 12;
      caja(1.2, 1.32, 0, 2.7, z, z + 0.05, 'metal', 0xd2d3cf);
    }
    [0.1, 1.3, 2.62].forEach(y => caja(1.19, 1.32, y, y + 0.08, a, b, 'metal', 0xd2d3cf));
  });
  pano('izq', 20.7, 22.7, 0.05, 2.6, 1.27, 'metal', 0xb27a3f);
  for (let i = 1; i < 9; i++) caja(1.25, 1.32, i * 0.28, i * 0.28 + 0.03, 20.7, 22.7, 'metal', 0x8d5f31);

  // ---------- back and inner courtyard ----------
  pano('fondo', 1.0, 8.95, 3.2, TOP, ZB + 0.02, 'liso', 0xc4c0b6);
  pisos.forEach(([a, b]) => {
    ventana('fondo', 1.8, 4.4, a, b, ZB + 0.02, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 5.6, 8.2, a, b, ZB + 0.02, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('der', 14.8, 16.6, a, b, 10.4, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 17.8, 19.6, a, b, 10.4, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 10.7, 13.3, a, b, ZF, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.04});
  });
  ventana('fondo', 2.2, 3.2, 0.05, 2.3, ZB, {vidrio: 0x3b4447, marco: 0x777b7d});
  // right party wall
  pano('der', 0.6, ZF, 0, TOP, 13.995, 'concreto', 0xaaa59b);

  // ---------- roof terrace ----------
  techo(XC, 13.9, 0.2, ZF, TOP + 0.02, 'concreto', 0x8d8a84);
  techo(XB, 8.98, ZF, ZB, TOP + 0.02, 'concreto', 0x85827c);
  techo(8.98, 10.4, 13.9, 20.55, TOP + 0.02, 'concreto', 0x85827c);

  // metal mesh screens around the terrace
  const SY = 14.9, MALLA = 0x92979a, POSTE = 0xb9bdbe;
  const pantX = (x0, x1, z, n) => {
    caja(x0, x1, TOP, SY, z, z + 0.05, 'metal', MALLA);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.08) * i / n;
      caja(x, x + 0.08, TOP, SY + 0.05, z - 0.04, z + 0.09, 'metal', POSTE);
    }
    for (let j = 1; j < 8; j++) {
      const y = TOP + (SY - TOP) * j / 8;
      caja(x0, x1, y, y + 0.025, z - 0.02, z + 0.07, 'metal', 0x767b7e);
    }
    caja(x0, x1, SY - 0.03, SY + 0.05, z - 0.04, z + 0.09, 'metal', POSTE);
  };
  const pantZ = (z0, z1, x, n) => {
    caja(x, x + 0.05, TOP, SY, z0, z1, 'metal', MALLA);
    for (let i = 0; i <= n; i++) {
      const z = z0 + (z1 - z0 - 0.08) * i / n;
      caja(x - 0.04, x + 0.09, TOP, SY + 0.05, z, z + 0.08, 'metal', POSTE);
    }
    for (let j = 1; j < 8; j++) {
      const y = TOP + (SY - TOP) * j / 8;
      caja(x - 0.02, x + 0.07, y, y + 0.025, z0, z1, 'metal', 0x767b7e);
    }
    caja(x - 0.04, x + 0.09, SY - 0.03, SY + 0.05, z0, z1, 'metal', POSTE);
  };
  pantX(0.65, 10.0, 0.12, 5);
  pantZ(0.12, ZF, 0.65, 6);
  pantZ(ZF, 23.0, 1.02, 6);
  // darker open panel on the side street, as seen in the photos
  pano('izq', 2.15, 3.85, TOP + 0.1, SY - 0.1, 0.62, 'liso', 0x4b5450);

  // low parapets on the remaining edges
  caja(13.8, 14, TOP, TOP + 0.9, 0.6, ZF, 'concreto', CONC);
  caja(10.4, 14, TOP, TOP + 0.9, ZF - 0.2, ZF, 'concreto', CONC);
  caja(1.1, 8.98, TOP, TOP + 0.9, ZB - 0.2, ZB, 'concreto', CONC);
  caja(10.2, 10.4, TOP, TOP + 0.9, 13.9, 20.55, 'concreto', CONC);

  // stair head
  caja(6.2, 9.6, TOP, 14.95, 7.2, 11.0, 'liso', 0xc6c3ba);
  caja(6.1, 9.7, 14.95, 15.08, 7.1, 11.1, 'concreto', 0x8c8983);
  pano('frente', 6.6, 7.5, TOP + 0.03, 14.7, 7.18, 'metal', OSC);
  ventana('frente', 8.0, 9.2, 13.7, 14.5, 7.2, {vidrio: VID, marco: GRIS, nx: 2});
}
