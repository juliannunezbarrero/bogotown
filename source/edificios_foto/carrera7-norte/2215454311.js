export const medidas = { ancho: 7.0, fondo: 21.1, alto: 10.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZ = 0x4f9fc6, AZ2 = 0x62acd0, ROSA = 0xd99a84, BL = 0xe4e4e2, VI = 0x6f7678, COR = 0xb9bcba;
  const GRIS = 0x99968f, LAM = 0x5a5550, ROJO = 0x9c3038, OSC = 0x3c4246;
  const F1 = 1.6, F2 = 1.25, F3 = 3.6, F4 = 3.45;

  // ---------- main volumes ----------
  caja(0.03, 5.05, 0, 4.0, F1, 15.45, 'concreto', AZ);
  caja(0.03, 3.9, 3.3, 4.0, F2, F1, 'concreto', AZ);
  caja(0.03, 5.05, 4.0, 6.0, F2, 15.45, 'concreto', AZ2);
  caja(0.03, 5.1, 6.0, 8.2, F3, 15.45, 'concreto', AZ);
  caja(0.03, 5.1, 8.2, 10.0, F4, 15.45, 'concreto', AZ);
  // low side strip and rear volume
  caja(5.05, 6.9, 0, 3.5, F1, 15.45, 'concreto', GRIS);
  caja(0.95, 6.88, 0, 3.3, 15.45, 20.4, 'concreto', GRIS);
  techo(0.95, 6.88, 15.46, 20.4, 3.32, 'concreto', 0x85827c);
  // unpainted party wall on the left
  pano('izq', F1 + 0.05, 15.4, 0.02, 5.95, 0.01, 'concreto', 0x96938c);
  pano('izq', F3 + 1.2, 15.4, 6.0, 9.95, 0.01, 'concreto', 0x9d9a93);

  // ---------- ground floor ----------
  // garage door
  caja(0.05, 1.04, 0.22, 3.0, F1 - 0.05, F1, 'metal', BL);
  ventana('frente', 0.08, 0.98, 2.0, 2.93, F1 - 0.05, {vidrio: VI, marco: BL, grosor: 0.05, saliente: 0.03, nx: 6, ny: 3});
  for (let i = 0; i < 8; i++) caja(0.11 + i * 0.115, 0.14 + i * 0.115, 0.5, 1.9, F1 - 0.07, F1 - 0.05, 'metal', 0xc9cac9);
  // pink pilasters
  caja(1.05, 1.13, 0, 3.3, F1 - 0.08, F1, 'concreto', ROSA);
  caja(1.38, 1.47, 0, 3.3, F1 - 0.08, F1, 'concreto', ROSA);
  caja(2.58, 2.71, 0, 3.3, F1 - 0.08, F1, 'concreto', ROSA);
  // entrance door
  caja(1.47, 2.58, 0, 0.22, F1 - 0.2, F1, 'concreto', AZ);
  caja(1.5, 2.55, 0.22, 3.12, F1 - 0.05, F1, 'metal', BL);
  ventana('frente', 1.58, 2.47, 1.66, 3.06, F1 - 0.05, {vidrio: VI, marco: BL, grosor: 0.05, saliente: 0.03, nx: 5, ny: 4});
  for (let i = 0; i < 8; i++) caja(1.62 + i * 0.11, 1.65 + i * 0.11, 0.4, 1.52, F1 - 0.07, F1 - 0.05, 'metal', 0xc9cac9);
  caja(2.42, 2.49, 0.95, 1.1, F1 - 0.1, F1 - 0.05, 'metal', 0x4a4038);
  caja(1.35, 2.75, 3.16, 3.21, F1 - 0.35, F1, 'metal', 0xa9a7a2);
  // window with pink surround
  caja(2.71, 4.16, 1.88, 1.97, F1 - 0.08, F1, 'concreto', ROSA);
  caja(4.08, 4.16, 1.97, 3.24, F1 - 0.08, F1, 'concreto', ROSA);
  caja(2.71, 4.16, 3.17, 3.25, F1 - 0.08, F1, 'concreto', ROSA);
  ventana('frente', 2.71, 4.08, 1.97, 3.17, F1, {vidrio: COR, marco: BL, grosor: 0.06, nx: 6, ny: 4});
  cuad([2.95, 1.99, F1 - 0.075], [2.98, 1.99, F1 - 0.075], [3.42, 3.15, F1 - 0.075], [3.39, 3.15, F1 - 0.075], 'metal', BL);
  cuad([3.82, 1.99, F1 - 0.075], [3.85, 1.99, F1 - 0.075], [3.41, 3.15, F1 - 0.075], [3.38, 3.15, F1 - 0.075], 'metal', BL);
  // pink skirting and damp stains
  caja(2.71, 3.75, 0, 0.25, F1 - 0.05, F1, 'concreto', ROSA);
  cuad([2.8, 0.26, F1 - 0.012], [3.85, 0.26, F1 - 0.012], [4.0, 0.95, F1 - 0.012], [3.1, 0.7, F1 - 0.012], 'concreto', 0x5d7f86);

  // ---------- stepped pink moulding, first floor ----------
  caja(0.03, 3.95, 3.28, 3.41, F2 - 0.07, F2, 'concreto', ROSA);
  caja(3.83, 3.95, 3.41, 4.15, F2 - 0.07, F2, 'concreto', ROSA);
  caja(3.95, 5.08, 4.02, 4.15, F2 - 0.07, F2, 'concreto', ROSA);
  caja(4.93, 5.08, 4.15, 4.52, F2 - 0.05, F2, 'concreto', ROSA);
  pano('frente', 0.36, 0.62, 3.44, 3.54, F2 - 0.012, 'liso', 0xc9dbe2);

  // ---------- first floor glazed gallery ----------
  pano('frente', 0.04, 5.04, 4.5, 5.98, F2 - 0.01, 'liso', OSC);
  caja(0.03, 4.85, 4.47, 4.54, F2 - 0.08, F2, 'concreto', 0xb5b1a8);
  ventana('frente', 0.06, 1.24, 4.55, 5.78, F2 - 0.01, {vidrio: VI, marco: BL, nx: 5, ny: 4});
  ventana('frente', 1.24, 1.5, 4.55, 5.78, F2 - 0.01, {vidrio: VI, marco: BL, grosor: 0.05});
  ventana('frente', 1.67, 2.98, 4.55, 5.78, F2 - 0.01, {vidrio: VI, marco: BL, nx: 6, ny: 4});
  ventana('frente', 2.98, 3.2, 4.55, 5.78, F2 - 0.01, {vidrio: VI, marco: BL, grosor: 0.05});
  ventana('frente', 3.2, 4.58, 4.55, 5.78, F2 - 0.01, {vidrio: VI, marco: BL, nx: 6, ny: 4});
  ventana('frente', 4.58, 4.8, 4.55, 5.78, F2 - 0.01, {vidrio: VI, marco: BL, grosor: 0.05});
  pano('der', F2 + 0.05, 3.4, 4.5, 5.95, 5.065, 'liso', 0x8c705c);

  // corrugated roof, extended to the right as a canopy
  cuad([0.03, 6.02, 0.75], [6.4, 6.02, 0.75], [6.0, 6.32, F3], [0.03, 6.32, F3], 'metal', LAM);
  caja(0.03, 6.38, 5.97, 6.02, 0.76, 0.82, 'metal', 0x4b4642);
  for (let i = 0; i < 42; i++) {
    const x = 0.06 + i * 0.15;
    inclinado(x, x + 0.06, 6.045, 0.75, 6.34, F3 - 0.02, 'metal', 0x77716a);
  }
  caja(0.03, 5.05, 5.94, 6.03, 0.82, F2, 'metal', 0x4b4642);
  for (let i = 0; i < 3; i++) caja(5.05, 6.1, 6.0 + i * 0.09, 6.05 + i * 0.09, 1.1 + i * 0.85, 1.16 + i * 0.85, 'metal', 0x5e4a40);

  // ---------- second floor (set back) ----------
  function marcoRosa(a, b, y0, y1) {
    caja(a - 0.08, a, y0 - 0.08, y1 + 0.08, F3 - 0.06, F3, 'concreto', ROSA);
    caja(b, b + 0.08, y0 - 0.08, y1 + 0.08, F3 - 0.06, F3, 'concreto', ROSA);
    caja(a, b, y1, y1 + 0.08, F3 - 0.06, F3, 'concreto', ROSA);
    caja(a, b, y0 - 0.08, y0, F3 - 0.06, F3, 'concreto', ROSA);
  }
  marcoRosa(0.12, 0.42, 6.5, 7.55);
  ventana('frente', 0.12, 0.42, 6.5, 7.55, F3, {vidrio: COR, marco: BL, grosor: 0.05, nx: 2, ny: 5});
  marcoRosa(1.15, 1.77, 6.5, 7.55);
  ventana('frente', 1.15, 1.77, 6.5, 7.55, F3, {vidrio: VI, marco: BL, grosor: 0.05, nx: 4, ny: 5});
  marcoRosa(2.25, 4.78, 6.5, 7.55);
  ventana('frente', 2.25, 4.78, 6.5, 7.55, F3, {vidrio: COR, marco: BL, grosor: 0.06, nx: 7, ny: 4});
  caja(5.0, 5.13, 6.3, 8.2, F3 - 0.05, F3 + 0.1, 'concreto', ROSA);

  // ---------- top floor ----------
  caja(0.03, 5.14, 8.14, 8.24, F4 - 0.07, F3, 'concreto', 0xc9a592);
  caja(0.03, 5.12, 9.02, 9.1, F4 - 0.06, F4, 'concreto', ROSA);
  caja(5.02, 5.13, 8.24, 10.0, F4 - 0.05, F4 + 0.08, 'concreto', ROSA);
  ventana('frente', 0.05, 1.33, 9.1, 9.92, F4, {vidrio: COR, marco: BL, grosor: 0.05, nx: 3});
  caja(1.33, 1.44, 9.1, 10.0, F4 - 0.05, F4, 'metal', 0x55585a);
  ventana('frente', 1.44, 5.0, 9.1, 9.92, F4, {vidrio: COR, marco: BL, grosor: 0.05, nx: 7});

  // red low-pitched metal roof
  cuad([0.03, 10.0, F4], [0.03, 10.0, 15.45], [0.03, 10.6, 15.45], [0.03, 10.16, F4], 'concreto', GRIS);
  cuad([5.1, 10.0, F4], [5.1, 10.0, 15.45], [5.1, 10.6, 15.45], [5.1, 10.16, F4], 'concreto', AZ);
  pano('fondo', 0.03, 5.1, 10.0, 10.6, 15.45, 'concreto', GRIS);
  cuad([0.02, 10.17, 3.05], [5.22, 10.17, 3.05], [5.22, 10.64, 15.48], [0.02, 10.64, 15.48], 'metal', ROJO);
  caja(0.02, 5.22, 10.0, 10.17, 3.03, 3.1, 'metal', ROJO);
  caja(0.02, 5.2, 9.98, 10.02, 3.1, F4, 'liso', 0x7a4a45);
  caja(0.02, 5.2, 9.95, 10.03, 2.95, 3.04, 'metal', 0xb5555a);
  for (let i = 0; i < 13; i++) inclinado(0.1 + i * 0.41, 0.14 + i * 0.41, 10.19, 3.05, 10.66, 15.48, 'metal', 0x84262e);

  // ---------- projecting stair enclosure ----------
  caja(5.5, 6.9, 0, 3.4, 0.25, F1, 'concreto', AZ);
  caja(4.9, 5.5, 0, 3.4, 0.25, 0.45, 'concreto', AZ);
  caja(4.9, 6.9, 3.4, 3.62, 0.23, 0.45, 'concreto', ROSA);
  caja(5.5, 6.9, 3.4, 3.62, 0.45, F1, 'concreto', AZ);
  caja(4.7, 6.93, 3.62, 3.67, 0.18, F1, 'metal', LAM);
  // rounded shoulder and sloping parapet
  caja(4.6, 4.9, 0, 1.95, 0.25, 0.45, 'concreto', AZ);
  function rampa(x0, y0, x1, y1, b) {
    cuad([x0, b, 0.25], [x1, b, 0.25], [x1, y1, 0.25], [x0, y0, 0.25], 'concreto', AZ);
    cuad([x0, b, 0.45], [x1, b, 0.45], [x1, y1, 0.45], [x0, y0, 0.45], 'concreto', AZ);
    cuad([x0, y0, 0.25], [x1, y1, 0.25], [x1, y1, 0.45], [x0, y0, 0.45], 'concreto', AZ2);
  }
  rampa(4.6, 1.95, 4.72, 2.13, 1.95);
  rampa(4.72, 2.13, 4.9, 2.27, 1.95);
  rampa(3.9, 0.2, 4.6, 0.75, 0);
  caja(3.88, 6.9, 0, 0.15, 0.22, 0.25, 'concreto', ROSA);
  // steps climbing to the right
  for (let i = 0; i < 6; i++) {
    const x = 3.75 + i * 0.25;
    caja(x, 5.5, i * 0.2, (i + 1) * 0.2, 0.45, F1, 'concreto', i % 2 ? 0x9a6a5c : 0xa5705f);
    caja(x - 0.08, x + 0.17, i * 0.2, (i + 1) * 0.2 + 0.14, F1 - 0.08, F1, 'concreto', ROSA);
  }
  // door at the top of the stairs, facing left
  caja(5.45, 5.5, 1.2, 3.38, 0.55, 1.5, 'metal', 0xb9bcbc);
  ventana('izq', 0.63, 1.42, 2.35, 3.3, 5.45, {vidrio: VI, marco: BL, grosor: 0.05, saliente: 0.03, nx: 4, ny: 3});
  // peeled plaster on the street wall
  const P = 0.238, YE = 0xb8aa98, YE2 = 0xa98f72;
  cuad([5.95, 0.85, P], [6.6, 0.95, P], [6.45, 1.2, P], [6.0, 1.3, P], 'concreto', YE);
  cuad([5.98, 1.2, P], [6.35, 1.15, P], [6.2, 1.62, P], [6.05, 1.66, P], 'concreto', YE);
  cuad([5.35, 0.85, P], [6.0, 0.9, P], [5.95, 1.2, P], [5.45, 1.15, P], 'concreto', YE2);
  cuad([5.02, 0.82, P], [5.2, 0.76, P], [5.42, 1.12, P], [5.08, 1.08, P], 'concreto', YE2);
  cuad([5.45, 0.68, P], [5.65, 0.6, P], [5.7, 0.88, P], [5.4, 0.9, P], 'concreto', YE);
  cuad([6.3, 0.42, P], [6.4, 0.4, P], [6.42, 0.52, P], [6.32, 0.55, P], 'concreto', YE2);

  // unfinished stepped block wall over the low strip
  caja(5.07, 5.45, 3.5, 4.65, 2.3, 2.45, 'concreto', 0x9b9c9a);
  caja(5.45, 5.7, 3.5, 4.3, 2.3, 2.45, 'concreto', 0x9b9c9a);
  caja(5.7, 5.95, 3.5, 3.95, 2.3, 2.45, 'concreto', 0x9b9c9a);
  techo(5.05, 6.9, F1, 15.45, 3.52, 'concreto', 0x85827c);

  // ---------- right side and rear (inferred) ----------
  for (let f = 0; f < 2; f++) {
    const y = f ? 8.95 : 6.8;
    ventana('der', 7.2, 8.4, y, y + 0.85, 5.1, {vidrio: VI, marco: BL, nx: 2});
    ventana('der', 11.2, 12.4, y, y + 0.85, 5.1, {vidrio: VI, marco: BL, nx: 2});
  }
  for (let f = 0; f < 3; f++) {
    const y = [4.5, 6.8, 8.85][f];
    ventana('fondo', 0.6, 2.0, y, y + 1.0, 15.45, {vidrio: VI, marco: BL, nx: 3});
    ventana('fondo', 3.0, 4.4, y, y + 1.0, 15.45, {vidrio: VI, marco: BL, nx: 3});
  }
  caja(1.6, 2.5, 0, 2.1, 20.4, 20.45, 'metal', 0xb9bcbc);
  ventana('fondo', 3.6, 5.2, 1.1, 2.2, 20.4, {vidrio: VI, marco: BL, nx: 3});
}
