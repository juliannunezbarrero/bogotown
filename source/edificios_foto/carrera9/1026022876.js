export const medidas = { ancho: 9.8, fondo: 20.8, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e3, W2 = 0xd8d8d4, K = 0x1b1c20, F = 0x141518;
  const G = 0x4d585b, GD = 0x2b3236, GR = 0x8b8a85, DARK = 0x2a2422;
  const XL = 0.12, XR = 9.8, ZM = 11, ZB = 20.7;

  // ---------- FRONT BODY: ground floor ----------
  caja(XL, XR, 0, 2.9, 1.0, ZM, 'liso', W);
  caja(XL, 1.0, 0, 2.9, 0, 1.0, 'liso', W);        // left pier
  caja(3.1, 4.35, 0, 2.9, 0, 1.0, 'liso', W);      // wall with banner
  caja(5.85, XR, 0, 2.9, 0, 1.0, 'liso', W);       // right wall
  caja(1.0, 3.1, 2.55, 2.9, 0, 1.0, 'liso', W);    // lintels
  caja(4.35, 5.85, 2.55, 2.9, 0, 1.0, 'liso', W);
  caja(1.0, 6.6, 0, 0.16, -0.7, 0, 'concreto', 0x77736c); // step
  caja(1.0, 3.1, 0, 0.16, 0, 1.0, 'concreto', 0x77736c);
  caja(4.35, 5.85, 0, 0.16, 0, 1.0, 'concreto', 0x6b4a42);

  // open cafe front, recessed
  pano('frente', 1.0, 3.1, 0.16, 2.55, 0.97, 'liso', DARK);
  caja(1.15, 2.95, 0.16, 1.1, 0.75, 0.97, 'liso', 0x4a4643);
  ventana('frente', 1.2, 2.9, 1.35, 2.4, 0.96, {vidrio: GD, marco: 0x3a3634, nx: 3});
  caja(1.0, 3.1, 2.42, 2.55, 0.05, 0.25, 'metal', 0x8d8f90);

  // entrance door, recessed
  pano('frente', 4.35, 5.85, 0.16, 2.55, 0.97, 'liso', DARK);
  ventana('frente', 4.45, 5.75, 0.16, 2.45, 0.96, {vidrio: GD, marco: 0x4a2723, nx: 2});
  caja(4.35, 5.85, 2.42, 2.55, 0.05, 0.25, 'metal', 0x8d8f90);

  // right shop window
  ventana('frente', 6.15, 7.35, 0.6, 2.4, 0, {vidrio: G, marco: F});
  ventana('frente', 7.35, 8.55, 0.6, 2.4, 0, {vidrio: G, marco: F});
  ventana('frente', 6.15, 8.55, 2.4, 2.82, 0, {vidrio: GD, marco: F, nx: 2});
  caja(6.1, 8.6, 0.52, 0.6, -0.08, 0, 'liso', W2);

  // red menu banner
  caja(3.22, 4.24, 0.8, 2.3, -0.04, 0, 'liso', 0xb5231f);
  caja(3.17, 4.29, 2.3, 2.34, -0.05, 0, 'liso', 0x2b2320);
  aviso('frente', 3.28, 4.18, 1.86, 2.08, -0.055, 'DESAYUNOS', {fondo: 0xb5231f, tinta: 0xf5d34a});
  aviso('frente', 3.28, 4.18, 1.36, 1.58, -0.055, 'ALMUERZOS', {fondo: 0xb5231f, tinta: 0xf5d34a});
  aviso('frente', 3.28, 4.18, 1.02, 1.18, -0.055, 'DOMICILIOS', {fondo: 0xb5231f, tinta: 0xf5d34a});
  aviso('frente', 3.28, 4.18, 0.84, 1.0, -0.055, '350-534-19-44', {fondo: 0xb5231f, tinta: 0xffffff});
  for (let i = 0; i < 3; i++) {
    pano('frente', 3.36, 3.95, 1.78 - i * 0.07, 1.81 - i * 0.07, -0.055, 'liso', 0xecd9cf);
    pano('frente', 3.55, 4.1, 1.29 - i * 0.045, 1.31 - i * 0.045, -0.055, 'liso', 0xecd9cf);
  }
  caja(3.55, 3.85, 2.12, 2.24, -0.055, -0.04, 'liso', 0xf0e8df);

  // meter box and small green plate on the left pier
  caja(0.3, 0.68, 1.35, 2.1, -0.03, 0, 'liso', W2);
  caja(0.28, 0.82, 2.5, 2.74, -0.04, 0, 'liso', 0x23382c);

  // ---------- FRONT BODY: upper floor ----------
  caja(XL, XR, 2.9, 5.5, 0, ZM, 'liso', W);
  caja(XL, 7.9, 2.9, 5.5, -0.9, 0, 'liso', W);     // projecting box
  // glazing with its uneven rhythm
  const m = [0.24, 1.1, 1.42, 2.34, 3.33, 4.28, 5.3, 6.32, 6.5, 7.78];
  for (let i = 0; i < m.length - 1; i++) {
    const narrow = i === 2 - 1 || i === 7;
    ventana('frente', m[i], m[i + 1], 3.5, 5.48, -0.9,
      {vidrio: narrow ? 0x9aa5a5 : (i === 0 ? GD : G), marco: F, grosor: narrow ? 0.035 : 0.05});
  }
  // vinyl lettering on first pane
  const vin = {fondo: 0x30383b, tinta: 0xf2f2f2};
  aviso('frente', 0.31, 1.03, 5.1, 5.36, -0.965, 'SER PILAATES', vin);
  aviso('frente', 0.31, 1.03, 4.86, 5.02, -0.965, 'INSCRIPCIONES', vin);
  pano('frente', 0.59, 0.75, 4.62, 4.78, -0.965, 'liso', 0x35b765);
  aviso('frente', 0.31, 1.03, 4.4, 4.56, -0.965, '311 414 6587', vin);
  aviso('frente', 0.31, 1.03, 4.18, 4.34, -0.965, 'Ser.Pilaates', vin);
  aviso('frente', 0.31, 1.03, 3.97, 4.13, -0.965, 'ser.pilaates', vin);
  // small window in the set-back strip
  ventana('frente', 8.05, 9.1, 4.85, 5.42, 0, {vidrio: G, marco: 0x55585a, grosor: 0.05, nx: 2});

  // ---------- BLACK FASCIA ----------
  caja(0, XR, 5.5, 6.6, -0.9, ZM, 'liso', K);
  caja(0, XR, 6.6, 7.1, -0.9, -0.7, 'liso', K);
  caja(0, 0.2, 6.6, 7.1, -0.7, 10.6, 'liso', K);
  caja(9.6, XR, 6.6, 7.1, -0.7, 10.6, 'liso', K);
  caja(0, XR, 7.1, 7.15, -0.93, -0.68, 'liso', 0xd9dadb);
  caja(0, 0.22, 7.1, 7.14, -0.68, 10.6, 'liso', 0x3a3b3e);
  aviso('frente', 0.3, 7.3, 5.72, 6.72, -0.93, 'SER PILAATES', {fondo: K, tinta: 0xf1f1f6});
  caja(0.95, 1.2, 6.78, 6.98, -0.92, -0.9, 'metal', 0x303236);

  // corner and mid downpipes
  caja(0.02, XL, 0, 5.5, 0.02, 0.14, 'metal', F);
  caja(0.02, XL, 0, 5.5, 10.86, 10.98, 'metal', F);

  // ---------- LEFT SIDE, front body ----------
  ventana('izq', 7.3, 8.4, 3.6, 5.45, XL, {vidrio: G, marco: F});
  ventana('izq', 8.4, 10.7, 3.6, 5.45, XL, {vidrio: G, marco: F, nx: 2});
  ventana('izq', 1.2, 5.6, 0.5, 2.6, XL, {vidrio: GD, marco: F, nx: 4});
  caja(0.01, XL, 2.66, 2.84, 1.3, 3.6, 'liso', W2);
  ventana('izq', 6.2, 8.4, 0.4, 2.6, XL, {vidrio: GD, marco: W2, nx: 3});
  ventana('izq', 8.6, 10.6, 0.05, 2.6, XL, {vidrio: GD, marco: W2, nx: 4});

  // ---------- FRONT ROOF ----------
  techo(0.2, 9.6, -0.7, 10.6, 6.62, 'concreto', GR);
  // corrugated lean-to against the rear storey
  inclinado(3.2, 8.2, 6.85, 7.8, 8.5, 10.6, 'metal', 0xb4b8b8);
  for (const x of [3.2, 8.2])
    cuad([x, 6.6, 7.8], [x, 6.85, 7.8], [x, 8.5, 10.6], [x, 6.6, 10.6], 'liso', W2);
  caja(3.2, 8.2, 6.6, 6.85, 7.8, 7.88, 'liso', W2);
  for (let i = 0; i <= 10; i++) {
    const x = 3.2 + i * 0.49;
    inclinado(x, x + 0.06, 6.88, 7.8, 8.53, 10.6, 'metal', 0x8b9090);
  }
  // slender roof posts
  caja(7.4, 7.46, 6.6, 8.2, 1.0, 1.06, 'metal', 0xd9c49a);
  caja(8.3, 8.36, 6.6, 8.5, 1.4, 1.46, 'metal', 0xd9c49a);

  // ---------- REAR BODY ----------
  caja(0.7, XR, 0, 2.9, ZM, ZB, 'liso', W);
  caja(XL, 0.7, 0, 2.9, ZM, 11.3, 'liso', W);
  caja(XL, 0.7, 0, 2.9, 15.5, 15.75, 'liso', W);
  caja(XL, 0.7, 0, 2.9, 18.5, 18.75, 'liso', W);
  caja(XL, 0.7, 0, 2.9, 20.45, ZB, 'liso', W);
  caja(XL, XR, 2.9, 5.6, ZM, ZB, 'liso', W);
  caja(0, XR, 5.6, 6.4, ZM, ZB, 'liso', W);
  caja(0, 0.2, 6.4, 6.9, ZM, ZB, 'liso', W);
  caja(0.2, 1.7, 6.4, 6.9, 20.5, ZB, 'liso', W);
  techo(0.2, 1.7, ZM, 20.5, 6.42, 'concreto', GR);

  // ground floor: shopfront behind white security grilles, blue awning
  ventana('izq', 11.4, 13.4, 0.5, 2.5, 0.7, {vidrio: GD, marco: W2, nx: 2});
  ventana('izq', 13.5, 15.4, 0.5, 2.5, 0.7, {vidrio: GD, marco: W2, nx: 2});
  ventana('izq', 15.9, 17.0, 0.05, 2.5, 0.7, {vidrio: GD, marco: 0x6b4a35});
  ventana('izq', 17.1, 18.4, 0.5, 2.5, 0.7, {vidrio: GD, marco: W2, nx: 2});
  ventana('izq', 18.9, 20.3, 0.5, 2.5, 0.7, {vidrio: GD, marco: W2, nx: 2});
  const bays = [[11.3, 15.5], [15.75, 18.5], [18.75, 20.45]];
  for (const [a, b] of bays) {
    caja(XL, 0.7, 0, 0.12, a, b, 'concreto', 0x8a857c);
    baranda('izq', a, b, 0.12, 0.2, {alto: 2.2, color: 0xe4e4e0, cada: 0.17});
    cuad([0.02, 2.45, a], [0.02, 2.45, b], [0.7, 2.88, b], [0.7, 2.88, a], 'liso', 0x35496b);
    pano('izq', a, b, 2.32, 2.45, 0.02, 'liso', 0x2c3c59);
    caja(0.02, 0.2, 2.42, 2.45, a, b, 'metal', 0x2c3c59);
  }

  // upper windows
  ventana('izq', 11.25, 15.4, 3.5, 5.5, XL, {vidrio: G, marco: F, nx: 4});
  pano('izq', 11.3, 15.35, 4.02, 4.07, 0.05, 'metal', F);
  ventana('izq', 15.8, 18.4, 3.6, 5.5, XL, {vidrio: G, marco: F, nx: 3});
  ventana('izq', 18.75, 20.45, 3.6, 5.5, XL, {vidrio: G, marco: F, nx: 2});

  // ---------- SET-BACK THIRD STOREY ----------
  caja(1.7, XR, 6.4, 8.8, ZM, ZB, 'liso', W);
  caja(1.4, XR, 6.6, 9.4, 10.6, ZM, 'liso', W);
  caja(1.4, XR, 8.8, 9.15, ZM, ZB, 'liso', W);
  techo(1.6, 9.7, 11.05, 20.6, 9.17, 'concreto', GR);
  rejilla(11.2, 20.5, 7.1, 8.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.7, {vidrio: GD, marco: F, nx: 2});
  }, {margenX: 0.06, margenY: 0});

  // ---------- BACK ----------
  rejilla(0.8, 9.2, 3.7, 5.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: G, marco: F, nx: 2});
  }, {margenX: 0.35, margenY: 0});
  rejilla(2.2, 9.2, 7.2, 8.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: G, marco: F, nx: 2});
  }, {margenX: 0.4, margenY: 0});
  ventana('fondo', 1.5, 2.5, 0.05, 2.3, ZB, {vidrio: GD, marco: 0x55585a});
  ventana('fondo', 5.5, 7.5, 1.2, 2.3, ZB, {vidrio: GD, marco: F, nx: 2});
}
