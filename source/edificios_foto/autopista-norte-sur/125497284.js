export const medidas = { ancho: 13.9, fondo: 25, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.85, FB = 24.8;
  const NEGRO = 0x212328, JUNTA_N = 0x4b4e54;
  const PANEL = 0xb9bcbf, JUNTA = 0x6f7376, HORMIGON = 0xa8a395;
  const BLANCO = 0xd9dcdd, MARCO = 0xd2d6d8, VID = 0x5f7078, SOMBRA = 0x55585a;

  // ---------- main volumes ----------
  caja(0, 4.6, 0, 15.0, 1.4, FB, 'concreto', 0xb0ada4);
  caja(4.6, W, 0, 15.0, 1.3, FB, 'concreto', HORMIGON);

  // ---------- black framed tower ----------
  const xa = 0.8, xb = 3.85;
  caja(0, xa, 0, 15.4, 0, 1.4, 'metal', NEGRO);
  caja(xb, 4.6, 0, 15.4, 0, 1.4, 'metal', NEGRO);
  caja(0, 4.65, 15.4, 16.4, -0.25, 1.7, 'metal', NEGRO);
  caja(xa, xb, 0, 15.4, 0.5, 1.4, 'liso', BLANCO);
  for (let k = 1; k <= 10; k++) {
    const y = k * 1.42;
    pano('frente', 0, xa, y, y + 0.025, -0.01, 'liso', JUNTA_N);
    pano('frente', xb, 4.6, y, y + 0.025, -0.01, 'liso', JUNTA_N);
    pano('der', 0, 1.3, y, y + 0.025, 4.61, 'liso', JUNTA_N);
  }
  pano('frente', 2.3, 2.325, 15.4, 16.4, -0.26, 'liso', JUNTA_N);

  // tower glazing: four upper storeys of horizontal lights
  const pisos = [[4.0, 6.85, 5], [7.5, 9.6, 4], [10.3, 12.4, 4], [13.1, 15.3, 4]];
  for (const [y0, y1, ny] of pisos) {
    ventana('frente', xa + 0.03, xb - 0.03, y0, y1, 0.5,
      { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.07, nx: 2, ny: ny });
    pano('frente', 2.315, 2.335, y0 - 0.6, y0, 0.49, 'liso', 0x9a9ea0);
  }

  // rental signs in the windows
  aviso('frente', 1.0, 3.65, 14.0, 14.75, 0.41, 'ARRIENDA', { fondo: 0xdfe6ec, tinta: 0xc8322b });
  aviso('frente', 1.0, 2.15, 4.75, 5.3, 0.41, 'ARRIENDA', { fondo: 0x2f7fc4, tinta: 0xffffff });
  aviso('frente', 2.5, 3.65, 4.75, 5.3, 0.41, 'ARRIENDA', { fondo: 0x2f7fc4, tinta: 0xffffff });

  // slatted garage gate
  pano('frente', xa, xb, 0, 3.35, 0.48, 'liso', 0x1b1d20);
  caja(1.05, 1.15, 0, 3.3, 0.38, 0.5, 'metal', BLANCO);
  caja(2.42, 2.54, 0, 3.3, 0.38, 0.5, 'metal', BLANCO);
  caja(3.75, 3.85, 0, 3.3, 0.38, 0.5, 'metal', BLANCO);
  caja(1.05, 3.85, 3.2, 3.32, 0.38, 0.5, 'metal', BLANCO);
  for (let k = 0; k < 14; k++) {
    const y = 0.08 + k * 0.225;
    caja(1.15, 2.42, y, y + 0.12, 0.42, 0.5, 'metal', BLANCO);
    caja(2.54, 3.75, y, y + 0.12, 0.42, 0.5, 'metal', BLANCO);
  }

  // meter box on the left pier
  caja(0.06, 0.74, 1.1, 1.95, -0.08, 0, 'metal', 0x2b2d31);
  pano('frente', 0.12, 0.68, 1.18, 1.87, -0.09, 'liso', 0xe2e4e4);
  for (let k = 1; k < 5; k++) pano('frente', 0.12 + k * 0.112, 0.135 + k * 0.112, 1.18, 1.87, -0.1, 'liso', 0x44474a);
  for (let k = 1; k < 4; k++) pano('frente', 0.12, 0.68, 1.18 + k * 0.172, 1.195 + k * 0.172, -0.1, 'liso', 0x44474a);

  // ---------- folded metal skin with the slanted opening ----------
  const S = 0.5, R = 1.3;          // skin face, recessed wall
  const xi = 5.15, yi = 11.3;      // low left end of the hood
  const xp = 9.5, yp = 12.4;       // peak of the opening
  const xbase = 12.95;
  const m = (xbase - xp) / yp;
  const sx = y => xbase - m * y;   // slanted right edge
  const mh = (yp - yi) / (xp - xi);
  const hy = x => yi + mh * (x - xi);

  caja(xi, W, 12.6, 15.5, S, R, 'liso', PANEL);
  cuad([xi, yi, S], [xp, yp, S], [xp, 12.6, S], [xi, 12.6, S], 'liso', PANEL);
  cuad([xbase, 0, S], [W, 0, S], [W, yp, S], [xp, yp, S], 'liso', PANEL);
  pano('frente', xp, W, yp, 12.6, S, 'liso', PANEL);
  pano('der', S, R, 0, 12.6, W, 'liso', PANEL);
  cuad([xi, yi, S], [xi, yi, R], [xi, 12.6, R], [xi, 12.6, S], 'liso', PANEL);
  // hood soffit and slanted reveal
  cuad([xi, yi, S], [xp, yp, S], [xp, yp, R], [xi, yi, R], 'liso', 0x77797a);
  cuad([xbase, 0, S], [xp, yp, S], [xp, yp, R], [xbase, 0, R], 'liso', 0x8b8e90);

  // panel joints
  for (let k = 1; k <= 10; k++) {
    const y = k * 1.4;
    const x0 = y > yp ? xi : sx(y);
    pano('frente', x0, W, y, y + 0.03, S - 0.01, 'liso', JUNTA);
    pano('der', S, FB, y, y + 0.03, W + 0.01, 'liso', JUNTA);
  }
  pano('frente', 8.1, 8.115, 12.63, 14.0, S - 0.01, 'liso', 0x94989a);
  pano('frente', 11.2, 11.215, 14.03, 15.5, S - 0.01, 'liso', 0x94989a);
  pano('frente', 11.9, 11.915, 9.83, 12.6, S - 0.01, 'liso', 0x94989a);
  pano('frente', 12.7, 12.715, 5.63, 8.4, S - 0.01, 'liso', 0x94989a);

  // faded lettering near the top (illegible in the photos)
  for (let k = 0; k < 14; k++) {
    if (k === 5 || k === 9) continue;
    pano('frente', 8.6 + k * 0.3, 8.78 + k * 0.3, 14.55, 14.8, S - 0.015, 'liso', 0x989c9f);
  }

  // ---------- slanted glazing in the recess ----------
  const gx = 6.7;
  const franja = (y0, y1, z, mat, col) =>
    cuad([gx, y0, z], [sx(y0), y0, z], [sx(y1), y1, z], [gx, y1, z], mat, col);
  franja(4.0, 6.9, 1.24, 'vidrio', VID);
  franja(6.9, 7.65, 1.22, 'liso', BLANCO);
  franja(7.65, 9.65, 1.24, 'vidrio', VID);
  franja(9.65, 10.3, 1.22, 'liso', BLANCO);
  cuad([gx, 10.3, 1.24], [sx(10.3), 10.3, 1.24], [xp, yp, 1.24], [gx, hy(gx), 1.24], 'vidrio', 0x46525c);

  // horizontal frame members
  for (const y of [6.87, 7.62, 9.62, 10.27, 11.05]) {
    caja(gx, sx(y + 0.07), y, y + 0.07, 1.14, R, 'metal', MARCO);
  }
  // left jamb
  caja(gx - 0.05, gx + 0.05, 3.5, hy(gx) - 0.02, 1.12, R, 'metal', MARCO);
  // inclined mullions running through every storey
  const zM = 1.13, g = 0.075;
  for (const b of [7.45, 8.55, 9.65, 10.75, sx(4) - 0.08]) {
    const yIzq = 4 + (b - gx) / m;
    const yCap = (yi + mh * (b + 4 * m - xi)) / (1 + mh * m);
    const y1 = Math.min(yIzq, yCap);
    const x1 = b - m * (y1 - 4);
    cuad([b, 4, zM], [b + g, 4, zM], [x1 + g, y1, zM], [x1, y1, zM], 'metal', MARCO);
    cuad([b, 4, zM], [x1, y1, zM], [x1, y1, 1.24], [b, 4, 1.24], 'metal', 0xaeb3b6);
    cuad([b + g, 4, zM], [x1 + g, y1, zM], [x1 + g, y1, 1.24], [b + g, 4, 1.24], 'metal', 0xaeb3b6);
  }

  // projecting sill above the ground floor
  caja(gx - 0.05, sx(4), 3.5, 4.0, 0.92, R, 'liso', 0xcfd2d3);
  pano('frente', gx, sx(3.5), 3.44, 3.5, 1.2, 'liso', SOMBRA);

  // ---------- ground floor shopfront with pale shutters ----------
  franja(0, 3.44, 1.24, 'metal', 0xb7c5c2);
  for (let k = 1; k < 21; k++) {
    const y = k * 0.155;
    pano('frente', gx, sx(y) - 0.02, y, y + 0.025, 1.225, 'liso', 0x8c9c9a);
  }
  caja(gx, sx(3.4), 3.22, 3.4, 1.12, R, 'metal', MARCO);
  caja(gx, sx(0.1), 0, 0.09, 1.12, R, 'metal', MARCO);
  caja(gx, gx + 0.2, 0, 3.3, 1.12, R, 'metal', MARCO);
  for (const x of [8.0, 9.25, 10.6]) caja(x, x + 0.05, 0.05, 3.3, 1.15, R, 'metal', 0xa3afae);

  // concrete wall: formwork joints and street number plate
  for (const y of [2.4, 4.8, 7.2, 9.6]) pano('frente', 4.6, gx - 0.05, y, y + 0.02, 1.29, 'liso', 0x918c80);
  pano('frente', 6.12, 6.4, 3.13, 3.27, 1.28, 'liso', 0x5d8f7c);

  // ---------- roof ----------
  techo(0.2, W - 0.2, 1.7, FB - 0.2, 15.02, 'concreto', 0x85837d);
  caja(4.6, W, 15.0, 15.5, R, 1.5, 'liso', PANEL);
  caja(0, 0.2, 15.0, 15.5, 1.7, FB, 'concreto', 0xb0ada4);
  caja(W - 0.2, W, 15.0, 15.5, 1.5, FB, 'concreto', HORMIGON);
  caja(0.2, W - 0.2, 15.0, 15.5, FB - 0.2, FB, 'concreto', 0xb0ada4);
  caja(1.0, 4.4, 15.0, 16.35, 9, 13.5, 'concreto', 0xa5a29a);
  pano('der', 10.2, 11.1, 15.03, 16.25, 4.41, 'metal', 0x5b6063);
  caja(8.2, 10.2, 15.0, 15.9, 14, 15.6, 'metal', 0x9da2a5);
  caja(10.9, 12.3, 15.0, 15.8, 14, 15.4, 'metal', 0x9da2a5);

  // ---------- rear facade (inferred) ----------
  for (const [y0, y1] of [[4.6, 6.4], [7.7, 9.4], [10.5, 12.2], [13.0, 14.5]]) {
    rejilla(0.8, W - 0.8, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, FB, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    }, { margenX: 0.4, margenY: 0 });
    pano('fondo', 0, W, y0 - 0.65, y0 - 0.61, FB + 0.01, 'liso', 0x8d8a82);
  }
  pano('fondo', 1.4, 2.5, 0, 2.3, FB + 0.02, 'metal', 0x5b6063);
  ventana('fondo', 4.5, 7.5, 1.1, 2.6, FB, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('fondo', 9.0, 12.0, 1.1, 2.6, FB, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
}
