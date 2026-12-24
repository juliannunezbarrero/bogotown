export const medidas = { ancho: 10, fondo: 17.7, alto: 7.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x94604a, BRICK2 = 0x85543f, WHITE = 0xdedfdd, CREAM = 0xcfc4ab;
  const ROOF = 0x99938a, ROOF2 = 0x7f7a72, GLASS = 0x39444a, FRAME = 0xd8d8d4, DARK = 0x4a4541;
  const XR = 9.9;

  // ---------- Main two-storey volume ----------
  // recessed ground floor
  caja(0.3, 9.6, 0, 2.6, 7.0, 16.0, 'ladrillo', BRICK);
  // upper floor, projecting over the ground floor
  caja(0.3, 9.6, 2.5, 5.4, 6.4, 16.0, 'liso', WHITE);
  // brick party walls
  caja(0, 0.32, 0, 5.4, 5.98, 16.05, 'ladrillo', BRICK);
  caja(9.58, XR, 0, 5.4, 5.98, 16.05, 'ladrillo', BRICK);
  // brick piers framing the facade
  caja(0.3, 1.2, 0, 5.3, 6.1, 7.1, 'ladrillo', BRICK);
  caja(8.8, 9.6, 0, 5.3, 6.1, 7.1, 'ladrillo', BRICK);

  // white spandrel and lintel bands
  caja(1.2, 8.8, 2.45, 3.65, 6.2, 6.45, 'liso', 0xe6e6e3);
  caja(1.2, 8.8, 4.95, 5.35, 6.2, 6.45, 'liso', 0xe6e6e3);
  caja(1.2, 8.8, 3.62, 3.7, 6.14, 6.45, 'concreto', 0xc4c3be);

  // long upper window strip
  rejilla(1.25, 8.75, 3.72, 4.93, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 6.4, {vidrio: GLASS, marco: FRAME, grosor: 0.06, nx: 2, ny: 1});
  }, {margenX: 0.04, margenY: 0});

  // ground floor openings
  ventana('frente', 1.5, 4.3, 0.8, 2.3, 7.0, {vidrio: GLASS, marco: FRAME, nx: 4, ny: 1});
  caja(1.4, 4.4, 0.68, 0.8, 6.9, 7.05, 'concreto', 0xc4c3be);
  caja(4.8, 5.8, 0, 2.2, 6.94, 7.05, 'liso', 0x5b3d2b);
  caja(5.64, 5.7, 0.95, 1.15, 6.88, 6.96, 'metal', 0xb5b2a8);
  ventana('frente', 5.88, 6.35, 0, 2.2, 7.0, {vidrio: GLASS, marco: FRAME, nx: 1, ny: 3});
  caja(4.6, 6.5, 0, 0.12, 6.4, 7.05, 'concreto', 0xa5a29a);

  // ---------- Gabled corrugated roof ----------
  const zF = 5.95, zR = 11, zB = 16.07, yE = 5.45, yR = 7.3;
  inclinado(0, XR, yE, zF, yR, zR, 'concreto', ROOF);
  inclinado(0, XR, yE, zB, yR, zR, 'concreto', ROOF);
  // raised tile ribs
  const n = 33, w = XR / n;
  for (let i = 0; i < n; i++) {
    const x = i * w + w * 0.3;
    const c = i % 4 === 0 ? ROOF2 : 0xaaa398;
    inclinado(x, x + w * 0.4, yE + 0.035, zF, yR + 0.035, zR, 'concreto', c);
    inclinado(x, x + w * 0.4, yE + 0.035, zB, yR + 0.035, zR, 'concreto', c);
  }
  // overlap lines between tile rows
  for (let k = 1; k < 4; k++) {
    const t = k / 4, d = 0.012;
    const y = yE + (yR - yE) * t + 0.045, z = zF + (zR - zF) * t;
    inclinado(0, XR, y, z, y + d, z + 0.05, 'concreto', ROOF2);
  }
  caja(0, XR, yR - 0.08, yR + 0.1, zR - 0.14, zR + 0.14, 'concreto', ROOF2);
  // gable ends
  for (const x of [0.01, XR - 0.01]) {
    cuad([x, yR, zR], [x, yE - 0.07, zB], [x, yE - 0.07, zR], [x, yE - 0.07, zF], 'ladrillo', BRICK2);
  }
  // eaves, fascia and gutters
  caja(0, XR, 5.3, 5.46, 5.95, 6.45, 'liso', 0xd2d0ca);
  caja(0, XR, 5.3, 5.46, 15.95, 16.07, 'liso', 0xd2d0ca);
  // downpipe
  caja(8.68, 8.78, 2.7, 5.32, 6.1, 6.22, 'metal', 0xcfcfca);

  // ---------- Low front wing ----------
  caja(7.35, 9.85, 0, 2.55, 0.4, 6.2, 'ladrillo', BRICK);
  caja(7.32, 9.87, 2.4, 2.75, 0.25, 6.2, 'liso', WHITE);
  techo(7.4, 9.8, 0.35, 6.1, 2.76, 'concreto', 0x9b9890);
  // garage recess panel and white barred gate
  pano('frente', 7.65, 9.55, 0, 2.2, 0.39, 'liso', DARK);
  caja(7.6, 9.6, 2.12, 2.22, 0.3, 0.42, 'metal', 0xf0f0ee);
  caja(7.6, 9.6, 1.1, 1.18, 0.3, 0.42, 'metal', 0xf0f0ee);
  caja(7.6, 9.6, 0.08, 0.18, 0.3, 0.42, 'metal', 0xf0f0ee);
  for (let i = 0; i <= 13; i++) {
    const x = 7.6 + i * (1.93 / 13);
    caja(x, x + 0.07, 0, 2.22, 0.27, 0.41, 'metal', 0xf0f0ee);
  }
  // window facing the front garden
  ventana('izq', 2.6, 4.4, 0.9, 2.1, 7.35, {vidrio: GLASS, marco: FRAME, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});

  // ---------- Rear annex ----------
  caja(3.55, XR, 0, 2.7, 15.9, 17.6, 'liso', CREAM);
  caja(3.52, XR, 2.65, 2.85, 15.95, 17.65, 'concreto', 0xaaa79f);
  ventana('fondo', 4.2, 6.2, 0.9, 2.2, 17.6, {vidrio: GLASS, marco: FRAME, saliente: 0.05, nx: 3, ny: 1});
  pano('fondo', 7.0, 7.95, 0, 2.15, 17.62, 'metal', 0x77736b);
  ventana('fondo', 8.4, 9.4, 1.1, 2.2, 17.6, {vidrio: GLASS, marco: FRAME, saliente: 0.05, nx: 2, ny: 1});

  // ---------- Rear facade ----------
  rejilla(0.7, 9.2, 3.55, 4.85, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.0, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 0.8, 2.8, 0.9, 2.2, 16.0, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
}
