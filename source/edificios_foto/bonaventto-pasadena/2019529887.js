export const medidas = { ancho: 9.3, fondo: 15.8, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdfe0e0, W2 = 0xd0d2d3, RUST = 0x8a5141, DARK = 0x51433c, GRIME = 0x8d857b;
  const FR = 0xe6e8e8, GL = 0x4b5558, BAR = 0xd9dcdc, ROOF = 0x858078;
  const zl = 0.12, zr = 1.5;

  // ---- Massing: projecting left bay, main body, deeper rear-right wing
  caja(0.2, 6.4, 0, 5.7, zr, 13.3, 'liso', W);
  caja(6.4, 9.28, 0, 5.7, zr, 15.78, 'liso', W);
  caja(0.1, 3.93, 0, 5.95, zl, 4.5, 'liso', W);

  // ---- Low pitched roof
  inclinado(0.2, 9.28, 5.71, zr, 6.3, 7.3, 'concreto', ROOF);
  techo(0.2, 9.28, 7.3, 7.5, 6.3, 'concreto', RUST);
  inclinado(0.2, 9.28, 6.3, 7.5, 5.71, 13.3, 'concreto', ROOF);
  for (const x of [0.2, 9.28])
    cuad([x, 5.7, zr], [x, 6.3, 7.3], [x, 6.3, 7.5], [x, 5.7, 13.3], 'liso', W2);
  techo(6.4, 9.28, 13.3, 15.78, 5.72, 'concreto', ROOF);
  techo(0.1, 3.93, zl, 4.5, 5.97, 'concreto', ROOF);

  // ---- Weathered reddish eaves with an uneven tile edge
  function alero(x0, x1, y, z) {
    caja(x0, x1, y - 0.16, y, z - 0.35, z + 0.15, 'liso', RUST);
    caja(x0, x1, y, y + 0.1, z - 0.26, z + 0.25, 'concreto', DARK);
    const n = Math.round((x1 - x0) / 0.24), s = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const c = i % 5 === 2 ? GRIME : (i % 3 === 0 ? 0x6b4439 : 0x7b5547);
      caja(x0 + i * s + 0.02, x0 + (i + 1) * s - 0.02, y - 0.01, y + 0.14 + (i % 4) * 0.012,
        z - 0.32, z + 0.1, 'concreto', c);
    }
  }
  alero(0.02, 3.98, 5.95, zl);
  alero(3.98, 9.28, 5.7, zr);
  // Eave return on the exposed side of the left bay
  caja(3.9, 4.06, 5.79, 6.05, zl, 4.5, 'concreto', RUST);

  // ---- Barred windows with a transom row
  function ventanal(a0, a1, y0, y1, p, n) {
    const yt = y1 - 0.4;
    ventana('frente', a0, a1, y0, yt, p, {vidrio: GL, marco: FR, nx: n, ny: 1, grosor: 0.07});
    ventana('frente', a0, a1, yt, y1, p, {vidrio: GL, marco: FR, nx: n, ny: 1, grosor: 0.06});
    const k = Math.round((a1 - a0) / 0.16);
    for (let i = 1; i < k; i++) {
      const x = a0 + (a1 - a0) * i / k;
      caja(x - 0.01, x + 0.01, y0, y1, p - 0.065, p, 'metal', BAR);
    }
    caja(a0, a1, y0 + 0.45, y0 + 0.475, p - 0.07, p, 'metal', BAR);
    // Projecting reddish sill
    caja(a0 - 0.12, a1 + 0.12, y0 - 0.15, y0, p - 0.24, p + 0.02, 'concreto', RUST);
    caja(a0 - 0.12, a1 + 0.12, y0 - 0.2, y0 - 0.15, p - 0.16, p + 0.02, 'liso', W2);
  }
  function cartel(a0, a1, y0, y1, p, t) {
    caja(a0, a1, y0, y1, p - 0.085, p, 'liso', 0xf0f0ec);
    aviso('frente', a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.02, p - 0.092, t,
      {fondo: 0xf0f0ec, tinta: 0xb8322f});
  }

  // Upper floor
  ventanal(0.35, 3.7, 3.75, 5.45, zl, 4);
  ventanal(4.35, 8.6, 3.65, 5.25, zr, 4);
  cartel(0.6, 1.2, 4.3, 4.75, zl, 'SE VENDE');
  cartel(1.75, 2.75, 4.05, 4.75, zl, 'SE VENDE');
  cartel(5.6, 6.25, 4.2, 4.6, zr, 'VENDE');
  cartel(6.75, 7.65, 4.0, 4.65, zr, 'SE VENDE');

  // Ground floor, left bay: tall white barred garage gate
  pano('frente', 0.35, 3.7, 0.05, 2.75, zl - 0.01, 'liso', 0xaeb3b5);
  ventana('frente', 0.35, 3.7, 2.1, 2.75, zl - 0.01, {vidrio: GL, marco: FR, nx: 4, ny: 1});
  for (let i = 0; i <= 26; i++) {
    const x = 0.37 + i * (3.31 / 26);
    caja(x - 0.022, x + 0.022, 0.05, 2.75, zl - 0.09, zl, 'metal', 0xeeefef);
  }
  for (const y of [0.05, 0.95, 2.05, 2.7])
    caja(0.33, 3.72, y, y + 0.08, zl - 0.1, zl, 'metal', FR);
  for (const x of [0.32, 1.42, 2.55, 3.66])
    caja(x, x + 0.08, 0, 2.78, zl - 0.11, zl, 'metal', FR);
  // Lamp and small house-number plate
  caja(1.95, 2.13, 3.02, 3.2, zl - 0.16, zl, 'metal', 0x4a4a48);
  caja(2.6, 2.9, 3.0, 3.16, zl - 0.03, zl, 'liso', 0x3f7159);

  // Ground floor, recessed right part: window and entrance
  ventanal(4.4, 7.2, 1.15, 2.6, zr, 4);
  caja(7.62, 8.68, 0, 2.5, zr - 0.05, zr, 'liso', FR);
  pano('frente', 7.72, 8.58, 0.08, 2.05, zr - 0.06, 'metal', 0xc5c9ca);
  ventana('frente', 7.72, 8.58, 2.08, 2.42, zr - 0.05, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  for (let i = 1; i < 6; i++) {
    const x = 7.72 + i * 0.143;
    caja(x - 0.012, x + 0.012, 0.1, 2.05, zr - 0.09, zr, 'metal', FR);
  }
  caja(8.44, 8.5, 0.95, 1.15, zr - 0.12, zr, 'metal', 0x4a4a48);
  caja(7.5, 8.8, 0, 0.12, zr - 0.4, zr, 'concreto', 0x9b9992);

  // Damp-stained plinths
  caja(3.95, 7.5, 0, 0.3, zr - 0.03, zr, 'concreto', 0xb4b4b0);
  caja(8.8, 9.28, 0, 0.3, zr - 0.03, zr, 'concreto', 0xb4b4b0);

  // ---- Party walls: blank, with a weathered coping
  caja(0.2, 0.34, 5.6, 5.85, 4.5, 13.3, 'concreto', GRIME);
  caja(9.14, 9.28, 5.6, 5.85, 1.75, 15.78, 'concreto', GRIME);

  // ---- Back: white render with horizontal joints and high windows
  for (const y of [1.0, 2.0, 3.0, 4.0]) {
    pano('fondo', 0.2, 6.4, y, y + 0.04, 13.31, 'liso', 0x777b80);
    pano('fondo', 6.4, 9.28, y, y + 0.04, 15.79, 'liso', 0x777b80);
  }
  ventana('fondo', 0.9, 5.7, 4.4, 5.15, 13.3, {vidrio: GL, marco: FR, nx: 5, ny: 1});
  ventana('fondo', 6.9, 8.8, 4.4, 5.15, 15.78, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  ventana('fondo', 3.4, 5.6, 1.2, 2.4, 13.3, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  caja(1.2, 2.15, 0, 2.15, 13.3, 13.34, 'metal', 0xc3c7c8);
  caja(0.2, 6.4, 5.6, 5.85, 13.15, 13.3, 'concreto', RUST);
  caja(6.4, 9.28, 5.6, 5.85, 15.63, 15.78, 'concreto', RUST);
  caja(6.4, 6.54, 5.6, 5.85, 13.3, 15.78, 'concreto', GRIME);

  // ---- Dark rooftop elements visible above the right eave
  caja(4.5, 5.5, 5.7, 6.4, 3.2, 4.1, 'concreto', 0x514d49);
  caja(4.4, 5.6, 6.4, 6.48, 3.1, 4.2, 'concreto', 0x3e3b39);
  caja(6.7, 7.7, 5.9, 6.85, 8.2, 9.2, 'liso', 0x2c2e30);
  caja(6.95, 7.45, 6.85, 6.93, 8.45, 8.95, 'liso', 0x232527);
}
