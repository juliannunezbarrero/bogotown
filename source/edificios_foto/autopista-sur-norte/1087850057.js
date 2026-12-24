export const medidas = { ancho: 20.1, fondo: 23.4, alto: 7.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e7e6, W2 = 0xd6d8d8, TRIM = 0xf0f0ee, GREY = 0xa3a5a4;
  const GLASS = 0x2b343a, FR = 0xdcdedc, DARK = 0x2c2624, BASE = 0x8d8e8b;
  const LX = 8.4;    // right wall of the projecting left wing
  const RZ = 5.95;   // front wall of the set-back right wing
  const SX = 17.3;   // end of the right wing upper floor
  const BZ = 16;     // back of the two-storey volume
  const F = 3.9;     // parapet / upper sill level
  const R0 = 5.85, R1 = 6.15;

  // ---------- LEFT WING: ground floor, set back under the upper floor ----------
  caja(0.1, 6.0, 0, 2.7, 0.9, 2.4, 'liso', W);
  caja(7.9, LX, 0, 2.7, 0.9, 2.4, 'liso', W);
  caja(0.1, LX, 0, 2.7, 2.4, RZ, 'liso', W);
  // upper floor band and room
  caja(0.1, LX, 2.7, F, 0, RZ, 'liso', W);
  caja(2.2, LX, F, R0, 0, RZ, 'liso', W);

  // ---------- MAIN BODY / RIGHT WING ----------
  caja(0.1, 20.05, 0, F, RZ, BZ, 'liso', W);
  caja(2.2, SX, F, R0, RZ, BZ, 'liso', W);
  // low rear volume
  caja(0.1, 20.05, 0, 3.1, BZ, 23.15, 'liso', W2);
  techo(0.1, 20.05, BZ, 23.15, 3.12, 'concreto', GREY);
  caja(0.1, 20.05, 3.1, 3.4, 22.95, 23.15, 'liso', W);
  caja(0.1, 0.3, 3.1, 3.4, BZ, 22.95, 'liso', W);
  caja(19.85, 20.05, 3.1, 3.4, BZ, 22.95, 'liso', W);

  // ---------- ROOF SLABS ----------
  caja(1.45, 8.8, R0, R1, -0.5, RZ - 0.45, 'liso', TRIM);
  caja(1.45, SX + 0.55, R0, R1, RZ - 0.45, BZ + 0.3, 'liso', TRIM);
  techo(1.6, 8.65, -0.35, RZ - 0.3, R1 + 0.015, 'concreto', GREY);
  techo(1.6, SX + 0.4, RZ - 0.3, BZ + 0.15, R1 + 0.015, 'concreto', GREY);
  // thin metal drip line on the fascia
  caja(1.42, 8.8, R1 - 0.05, R1 + 0.03, -0.54, -0.5, 'metal', 0xb9bcbc);
  caja(8.8, SX + 0.55, R1 - 0.05, R1 + 0.03, RZ - 0.49, RZ - 0.45, 'metal', 0xb9bcbc);
  // post holding the roof corner over the left terrace
  caja(1.55, 1.75, F, R0, 0.05, 0.25, 'liso', TRIM);

  // terrace floors
  techo(0.1, 2.2, 0, BZ, F + 0.01, 'concreto', GREY);
  techo(SX, 20.05, RZ, BZ, F + 0.01, 'concreto', GREY);

  // ---------- LEFT WING: garage door with horizontal slats ----------
  pano('frente', 0.35, 5.6, 0.1, 2.6, 0.88, 'liso', 0xa9adae);
  for (let i = 0; i < 13; i++) {
    const y = 0.12 + i * 0.19;
    caja(0.35, 5.6, y, y + 0.155, 0.82, 0.9, 'liso', 0xeceeee);
  }
  caja(0.25, 0.35, 0, 2.7, 0.8, 0.9, 'liso', W2);
  caja(5.6, 5.7, 0, 2.7, 0.8, 0.9, 'liso', W2);

  // ---------- Recessed entrance ----------
  caja(6.0, 7.9, 0, 0.12, 0.95, 2.4, 'concreto', BASE);
  caja(6.45, 7.75, 0.12, 2.5, 2.32, 2.4, 'liso', DARK);
  caja(6.55, 7.1, 0.16, 2.42, 2.28, 2.32, 'liso', 0x43352e);
  caja(7.14, 7.65, 0.16, 2.42, 2.28, 2.32, 'liso', 0x3a2f2a);
  caja(7.0, 7.04, 1.0, 1.4, 2.23, 2.28, 'metal', 0xb0b0ac);
  pano('frente', 7.27, 7.48, 1.5, 1.78, 2.27, 'liso', 0xe4e4de);

  // ---------- LEFT WING: upper ribbon window, turning the corner ----------
  ventana('frente', 2.3, 8.3, 4.05, 5.7, 0, {vidrio: GLASS, marco: FR, nx: 3, ny: 2, grosor: 0.08});
  ventana('der', 0.25, 4.1, 4.05, 5.7, LX, {vidrio: GLASS, marco: FR, nx: 2, ny: 3, grosor: 0.08});
  ventana('izq', 0.3, 5.2, 4.05, 5.7, 2.2, {vidrio: GLASS, marco: FR, nx: 3, ny: 2});
  ventana('izq', 7.0, 9.0, 4.5, 5.6, 2.2, {vidrio: GLASS, marco: FR, nx: 2, ny: 2});
  ventana('izq', 11.5, 13.5, 4.5, 5.6, 2.2, {vidrio: GLASS, marco: FR, nx: 2, ny: 2});
  // bottom edge of the projecting band
  caja(0.1, LX, 2.66, 2.74, -0.03, 0, 'liso', W2);
  // ground floor side window, next to the inner corner
  ventana('der', 3.3, 5.75, 0.2, 2.65, LX, {vidrio: GLASS, marco: FR, nx: 1, ny: 4, grosor: 0.08});

  // ---------- RIGHT WING: front ----------
  ventana('frente', 8.75, 15.1, 0.2, 2.7, RZ, {vidrio: GLASS, marco: FR, nx: 3, ny: 3, grosor: 0.09});
  ventana('frente', 17.4, 19.65, 0.2, 2.7, RZ, {vidrio: GLASS, marco: FR, nx: 2, ny: 3, grosor: 0.09});
  caja(8.65, 15.2, 0.1, 0.2, RZ - 0.12, RZ, 'liso', TRIM);
  caja(17.3, 19.75, 0.1, 0.2, RZ - 0.12, RZ, 'liso', TRIM);

  // upper punched windows with thick white surrounds
  const sup = [[9.9, 12.55], [13.9, 16.6]];
  for (const [a, b] of sup) {
    const y0 = 4.0, y1 = 5.6, t = 0.14, z = RZ - 0.1;
    caja(a, b, y0, y0 + t, z, RZ, 'liso', TRIM);
    caja(a, b, y1 - t, y1, z, RZ, 'liso', TRIM);
    caja(a, a + t, y0 + t, y1 - t, z, RZ, 'liso', TRIM);
    caja(b - t, b, y0 + t, y1 - t, z, RZ, 'liso', TRIM);
    ventana('frente', a + t, b - t, y0 + t, y1 - t, RZ, {vidrio: GLASS, marco: FR, nx: 2, ny: 3, grosor: 0.05, saliente: 0.04});
  }

  // fine panel joints of the white cladding
  const J = 0xc3c6c6;
  pano('frente', LX, 20.05, 3.2, 3.225, RZ - 0.01, 'liso', J);
  pano('frente', 0.1, LX, 3.4, 3.42, -0.01, 'liso', J);
  for (const x of [13.2, 17.2]) pano('frente', x, x + 0.02, 2.8, F, RZ - 0.01, 'liso', J);
  for (const x of [15.9, 16.7]) pano('frente', x, x + 0.02, 0.1, 2.8, RZ - 0.01, 'liso', J);
  pano('der', 1.9, 1.92, 0.1, 2.7, LX + 0.01, 'liso', J);
  pano('der', 0, 5.9, 3.4, 3.42, LX + 0.01, 'liso', J);

  // floodlights
  for (const x of [13.1, 17.0]) {
    caja(x, x + 0.06, 3.6, 3.7, RZ - 0.15, RZ, 'metal', 0x3a3a3a);
    caja(x - 0.12, x + 0.18, 3.48, 3.66, RZ - 0.28, RZ - 0.14, 'metal', 0x2d2d2d);
  }
  // soffit lights under the left wing roof
  for (const x of [3.6, 6.9]) caja(x, x + 0.4, R0 - 0.06, R0, -0.35, -0.15, 'metal', 0x55585a);

  // plinths
  caja(5.7, 6.0, 0, 0.12, 0.86, 0.9, 'concreto', BASE);
  caja(7.9, LX, 0, 0.12, 0.86, 0.9, 'concreto', BASE);
  caja(LX, 20.05, 0, 0.1, RZ - 0.05, RZ, 'concreto', BASE);

  // ---------- White security bars with tips bent outwards ----------
  const BAR = 0xe9e9e4, s = 0.045, H = 5.5;
  function rejaX(x0, x1, z, n) {            // facing the street
    caja(x0, x1, F + 0.12, F + 0.17, z, z + s, 'metal', BAR);
    caja(x0, x1, 5.2, 5.25, z, z + s, 'metal', BAR);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - s) * i / n;
      caja(x, x + s, F, H, z, z + s, 'metal', BAR);
      cuad([x, H, z], [x + s, H, z], [x + s, H + 0.28, z - 0.16], [x, H + 0.28, z - 0.16], 'metal', BAR);
    }
  }
  function rejaZ(z0, z1, x, n, d) {         // along the sides
    caja(x, x + s, F + 0.12, F + 0.17, z0, z1, 'metal', BAR);
    caja(x, x + s, 5.2, 5.25, z0, z1, 'metal', BAR);
    for (let i = 0; i <= n; i++) {
      const z = z0 + (z1 - z0 - s) * i / n;
      caja(x, x + s, F, H, z, z + s, 'metal', BAR);
      cuad([x, H, z], [x, H, z + s], [x + d, H + 0.28, z + s], [x + d, H + 0.28, z], 'metal', BAR);
    }
  }
  rejaX(0.2, 2.2, 0.06, 9);
  rejaZ(0.06, BZ - 0.05, 0.2, 60, -0.14);
  rejaX(SX, 19.95, RZ + 0.06, 13);
  rejaZ(RZ + 0.06, BZ - 0.05, 19.9, 38, 0.14);

  // upper floor side towards the right terrace
  ventana('der', 7.6, 9.6, 3.95, 5.6, SX, {vidrio: GLASS, marco: FR, nx: 2, ny: 3});
  ventana('der', 11.5, 13.5, 4.5, 5.6, SX, {vidrio: GLASS, marco: FR, nx: 2, ny: 2});

  // ---------- BACK ----------
  for (const x of [3.2, 6.8, 10.4, 14.0]) {
    ventana('fondo', x, x + 2.3, 4.2, 5.55, BZ, {vidrio: GLASS, marco: FR, nx: 2, ny: 2});
  }
  for (const x of [1.5, 5.5, 13.0, 16.5]) {
    ventana('fondo', x, x + 2.3, 0.9, 2.5, 23.15, {vidrio: GLASS, marco: FR, nx: 2, ny: 2});
  }
  caja(9.6, 10.7, 0, 2.3, 23.15, 23.2, 'metal', 0x6d7072);

  // ---------- Water tanks ----------
  function tanque(cx, cz, y, r, h, col) {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const k = 0.85;
      const ax = Math.cos(a) * r, az = Math.sin(a) * r, bx = Math.cos(b) * r, bz = Math.sin(b) * r;
      cuad([cx + ax * k, y, cz + az * k], [cx + bx * k, y, cz + bz * k],
           [cx + bx, y + h, cz + bz], [cx + ax, y + h, cz + az], 'liso', col);
      cuad([cx + ax, y + h, cz + az], [cx + bx, y + h, cz + bz],
           [cx + bx * 0.3, y + h + 0.15, cz + bz * 0.3], [cx + ax * 0.3, y + h + 0.15, cz + az * 0.3], 'liso', col);
    }
    caja(cx - r * 0.3, cx + r * 0.3, y, y + h + 0.17, cz - r * 0.3, cz + r * 0.3, 'liso', col);
  }
  tanque(11.8, 12.5, R1, 0.65, 1.0, 0x5b5e60);
  tanque(1.2, 12.5, F, 0.6, 1.3, 0x2f3336);
}
