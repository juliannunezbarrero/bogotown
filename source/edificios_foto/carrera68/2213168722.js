export const medidas = { ancho: 10, fondo: 22.3, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.9;
  const blanco = 0xdedfdb, verde = 0x1f6a55, verdeOsc = 0x143f36;
  const gris = 0x8d8d88, vid = 0x3a4448, marcoG = 0x8f9594, marcoB = 0xe8e9e6;
  const zl = 1.5;   // wall plane of the two lower floors
  const zu = 0.7;   // overhanging third floor

  // ---------- Volumes ----------
  caja(0, W, 0, 5.8, 2.3, 22.2, 'concreto', 0xb9b8b2);
  // front layer, with the entrance recess
  caja(0, 5.6, 0, 5.8, zl, 2.3, 'liso', blanco);
  caja(8.5, W, 0, 5.8, zl, 2.3, 'liso', blanco);
  caja(5.6, 8.5, 2.7, 5.8, zl, 2.3, 'liso', blanco);
  // third floor
  caja(0, W, 5.75, 7.3, zu, 10.5, 'concreto', 0xa3a29d);
  caja(0, W, 5.75, 8.55, zu, 1.0, 'liso', blanco);

  // ---------- Roof: gentle rise, then slope to the back ----------
  inclinado(0, W, 8.55, zu, 8.92, 5, 'metal', 0x85867f);
  inclinado(0, W, 8.92, 5, 7.3, 10.5, 'metal', 0x7c7d77);
  for (const x of [0, W]) {
    cuad([x, 7.3, zu], [x, 8.55, zu], [x, 8.92, 5], [x, 7.3, 10.5], 'concreto', gris);
  }
  // exposed party walls
  pano('der', zu + 0.3, 10.5, 5.8, 7.3, W + 0.01, 'concreto', gris);
  // capping along the gables
  for (const x of [0, W - 0.14]) {
    cuad([x, 8.6, zu], [x + 0.14, 8.6, zu], [x + 0.14, 8.97, 5], [x, 8.97, 5], 'concreto', 0x74746f);
    cuad([x, 8.97, 5], [x + 0.14, 8.97, 5], [x + 0.14, 7.35, 10.5], [x, 7.35, 10.5], 'concreto', 0x74746f);
  }
  // green eave
  caja(0, W, 8.48, 8.8, 0.32, 0.95, 'liso', verde);
  caja(0, W, 8.4, 8.48, 0.45, 0.75, 'liso', 0xc9cbc6);

  // rear lower roof with parapet
  techo(0.15, W - 0.15, 10.5, 22.05, 5.82, 'concreto', 0x77776f);
  caja(0, 0.15, 5.8, 6.1, 10.5, 22.2, 'concreto', 0xa3a29d);
  caja(W - 0.15, W, 5.8, 6.1, 10.5, 22.2, 'concreto', 0xa3a29d);
  caja(0.15, W - 0.15, 5.8, 6.1, 22.05, 22.2, 'concreto', 0xa3a29d);
  caja(3.6, 5.6, 5.8, 6.15, 14, 16.5, 'metal', 0x9aa3a4);

  // ---------- Third floor front ----------
  ventana('frente', 0.4, 3.7, 6.85, 8.38, zu, {vidrio: 0x59636a, marco: marcoG, nx: 4});
  ventana('frente', 4.1, 6.8, 6.85, 8.38, zu, {vidrio: vid, marco: marcoG, nx: 3});
  ventana('frente', 7.08, 9.45, 6.85, 8.38, zu, {vidrio: vid, marco: marcoG, nx: 3});
  // pale curtains at the sides of the left window
  pano('frente', 0.5, 0.95, 6.93, 8.3, zu - 0.045, 'liso', 0xc9ccca);
  pano('frente', 2.2, 2.75, 6.93, 8.3, zu - 0.045, 'liso', 0xc9ccca);
  // pilasters and sill
  for (const [a, b] of [[0, 0.22], [3.8, 4.0], [6.86, 7.02], [9.68, W]]) {
    caja(a, b, 6.8, 8.4, zu - 0.08, zu, 'liso', 0xd0d2ce);
  }
  caja(0, W, 6.72, 6.8, zu - 0.1, zu, 'liso', 0xc6c8c4);
  // green band under the third floor
  caja(0, W, 5.72, 6.0, zu - 0.14, zu + 0.05, 'liso', verde);

  // ---------- Second floor front ----------
  const reja = (a, b, y, h) => {
    baranda('frente', a, b, y, zl - 0.09, {alto: h, color: marcoB, cada: 0.17});
    caja(a, b, y + h * 0.5 - 0.02, y + h * 0.5 + 0.02, zl - 0.11, zl, 'metal', marcoB);
  };
  ventana('frente', 0.4, 2.65, 4.4, 5.6, zl, {vidrio: vid, marco: marcoB, nx: 3, saliente: 0.08});
  reja(0.4, 2.65, 4.4, 1.2);
  ventana('frente', 3.6, 4.35, 4.75, 5.6, zl, {vidrio: vid, marco: marcoG, ny: 2});
  ventana('frente', 4.95, 9.35, 4.5, 5.6, zl, {vidrio: vid, marco: marcoB, nx: 5, saliente: 0.08});
  reja(4.95, 9.35, 4.5, 1.1);

  // green band on the left, sign on the right
  caja(0, 4.9, 3.08, 3.4, zl - 0.14, zl, 'liso', verde);
  caja(4.9, W, 3.1, 4.38, zl - 0.2, zl, 'liso', verdeOsc);
  aviso('frente', 6.2, 9.75, 3.55, 4.25, zl - 0.22, 'EXÁMENES MÉDICOS', {fondo: verdeOsc, tinta: 0xf2f5f2});
  aviso('frente', 6.2, 9.75, 3.18, 3.5, zl - 0.22, 'SALUD OCUPACIONAL', {fondo: verdeOsc, tinta: 0xc9d8d0});
  // round logo, approximated by stacked strips
  const cx = 5.55, cy = 3.74, r = 0.48, n = 10;
  for (let i = 0; i < n; i++) {
    const y0 = cy - r + (2 * r * i) / n, y1 = y0 + (2 * r) / n;
    const m = (y0 + y1) / 2 - cy;
    const h = Math.sqrt(r * r - m * m);
    pano('frente', cx - h, cx + h, y0, y1, zl - 0.215, 'liso', 0xeef1ee);
  }
  aviso('frente', cx - 0.24, cx + 0.24, cy - 0.24, cy + 0.24, zl - 0.23, '+', {fondo: 0xeef1ee, tinta: verde});

  // ---------- Ground floor ----------
  // left bay: window and door behind the white gate
  ventana('frente', 0.5, 2.1, 0.95, 2.6, zl, {vidrio: vid, marco: marcoB, nx: 2});
  ventana('frente', 2.5, 3.5, 0.05, 2.6, zl, {vidrio: 0x2f383b, marco: marcoB, ny: 2});
  // white column between gate and entrance
  caja(3.95, 4.95, 0, 3.1, zl - 0.12, zl, 'liso', 0xe6e7e4);
  // recessed glass entrance
  pano('izq', zl, 2.3, 0, 2.7, 8.49, 'liso', 0xcfd1cd);
  pano('der', zl, 2.3, 0, 2.7, 5.61, 'liso', 0xcfd1cd);
  ventana('frente', 5.68, 6.45, 0.05, 2.62, 2.3, {vidrio: vid, marco: marcoG});
  ventana('frente', 6.45, 7.75, 0.05, 2.62, 2.3, {vidrio: 0x46545a, marco: marcoG, nx: 2});
  ventana('frente', 7.75, 8.43, 0.05, 2.62, 2.3, {vidrio: vid, marco: marcoG});
  caja(7.02, 7.06, 0.95, 1.4, 2.18, 2.3, 'metal', 0xc8cccc);
  caja(7.14, 7.18, 0.95, 1.4, 2.18, 2.3, 'metal', 0xc8cccc);
  caja(5.6, 8.5, 0, 0.08, zl - 0.15, 2.3, 'concreto', 0x9b9a94);
  // narrow side window and plinth
  ventana('frente', 8.85, 9.5, 0.9, 2.6, zl, {vidrio: vid, marco: marcoG, ny: 2});
  caja(8.5, W, 0, 0.3, zl - 0.04, zl, 'liso', 0x8f9490);

  // white gate enclosing the left bay
  const zg = 0.75;
  for (const x of [0.02, 1.95, 3.87]) {
    caja(x, x + 0.08, 0, 2.3, zg - 0.04, zg + 0.04, 'metal', marcoB);
  }
  baranda('frente', 0.06, 3.91, 0, zg, {alto: 2.25, color: marcoB, cada: 0.16});
  baranda('izq', zg, zl, 0, 0.06, {alto: 2.25, color: marcoB, cada: 0.16});
  baranda('der', zg, zl, 0, 3.91, {alto: 2.25, color: marcoB, cada: 0.16});
  caja(0.02, 3.95, 1.1, 1.16, zg - 0.03, zg + 0.03, 'metal', marcoB);

  // ---------- Back ----------
  rejilla(0.6, 9.3, 3.3, 5.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.7, y1, 22.2, {vidrio: vid, marco: marcoG, nx: 2});
  }, {margenX: 0.5, margenY: 0.05});
  ventana('fondo', 1.2, 3.2, 1.0, 2.4, 22.2, {vidrio: vid, marco: marcoG, nx: 2});
  ventana('fondo', 6.6, 8.6, 1.0, 2.4, 22.2, {vidrio: vid, marco: marcoG, nx: 2});
  pano('fondo', 4.4, 5.4, 0, 2.2, 22.22, 'metal', 0x6d7472);
  rejilla(0.6, 9.3, 6.2, 7.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 10.5, {vidrio: vid, marco: marcoG, nx: 2});
  }, {margenX: 0.5, margenY: 0.05});
}
