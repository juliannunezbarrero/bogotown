export const medidas = { ancho: 22.5, fondo: 20, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xd3d8dc, W2 = 0xdce0e3, J = 0xc3c9ce, DK = 0x5b6064, ROOF = 0x9a9c9b;
  const GL = 0x6f8797, FR = 0xe4e7e9, ME = 0x8b9196;
  // Right edge of the windowed wing. Slightly wider than in the photos (about 1.5 m)
  // so that the street facade carries enough glass; the party wall itself is blank.
  const XW = 2.5;

  // ---------- Main volumes (stepped skyline, light well on the left) ----------
  caja(4.6, 17.2, 0, 21, 0, 20, 'liso', W);
  caja(XW, 4.6, 0, 18, 0, 7.55, 'liso', W);
  caja(4.05, 4.6, 0, 18, 7.55, 12.7, 'liso', W);
  caja(0.15, 4.6, 0, 15.8, 12.7, 19.95, 'liso', W);
  caja(17.2, 21.7, 0, 19, 0, 20, 'liso', W);
  // recessed windowed wing at the left
  caja(0.05, XW, 0, 15.8, 1, 7.55, 'liso', W2);

  // roof surfaces
  techo(4.8, 17, 0.2, 19.8, 21.02, 'concreto', ROOF);
  techo(XW + 0.2, 4.6, 0.2, 7.4, 18.02, 'concreto', ROOF);
  techo(17.2, 21.5, 0.2, 19.8, 19.02, 'concreto', ROOF);
  techo(0.3, 4.6, 12.9, 19.8, 15.82, 'concreto', ROOF);
  techo(0.15, XW, 1.15, 7.4, 15.82, 'concreto', ROOF);

  // ---------- Wing windows: three stacked storeys ----------
  for (let i = 0; i < 3; i++) {
    const y = 5.9 + i * 3;
    ventana('frente', 0.2, XW - 0.12, y, y + 2.3, 1, {vidrio: GL, marco: FR, nx: 2, ny: 1});
    pano('frente', 0.2, XW - 0.12, y + 0.72, y + 0.78, 0.93, 'metal', FR);
    caja(0.05, XW, y - 0.2, y - 0.06, 0.9, 1, 'liso', W2);
  }
  caja(0.05, XW, 15.6, 15.8, 0.88, 1, 'liso', W2);
  baranda('frente', 0.1, XW - 0.05, 15.8, 1.08, {alto: 0.9, color: ME, cada: 0.7});

  // ---------- Blank party wall: faint construction joints ----------
  const joints = [11.2, 14.4, 17.3];
  for (let i = 0; i < joints.length; i++) {
    pano('frente', XW, 21.7, joints[i], joints[i] + 0.035, -0.012, 'liso', J);
  }
  pano('frente', 7.9, 7.93, 8, 21, -0.012, 'liso', J);
  pano('frente', 14.6, 14.63, 9, 21, -0.012, 'liso', J);
  // copings
  caja(4.6, 17.2, 20.9, 21.06, -0.05, 0.15, 'liso', W2);
  caja(XW, 4.6, 17.9, 18.06, -0.05, 0.15, 'liso', W2);
  caja(17.2, 21.7, 18.9, 19.06, -0.05, 0.15, 'liso', W2);

  // ---------- Imprint of the demolished house on the wall ----------
  const zp = -0.04;
  cuad([8.3, 0, zp], [13.4, 0, zp], [13.4, 8.6, zp], [8.3, 7.1, zp], 'liso', W2);
  cuad([13.4, 0, zp], [17.6, 0, zp], [17.6, 8.7, zp], [13.4, 8.6, zp], 'liso', W2);
  cuad([17.6, 0, zp], [21.7, 0, zp], [21.7, 7.5, zp], [17.6, 8.3, zp], 'liso', W2);
  function flashing(x0, y0, x1, y1) {
    const t = 0.09, z = -0.16;
    cuad([x0, y0, z], [x1, y1, z], [x1, y1 + t, z], [x0, y0 + t, z], 'liso', DK);
    cuad([x0, y0 + t, 0], [x1, y1 + t, 0], [x1, y1 + t, z], [x0, y0 + t, z], 'liso', 0xa9aeb1);
    cuad([x0, y0, 0], [x1, y1, 0], [x1, y1, z], [x0, y0, z], 'liso', DK);
  }
  flashing(8.1, 7.05, 13.4, 8.6);
  flashing(13.4, 8.6, 17.6, 8.7);
  flashing(17.6, 8.25, 21.7, 7.45);
  // lower left plinth, its dark ledge, and the vertical pipe
  caja(1.8, 8.1, 0, 5.55, -0.08, 1, 'liso', W2);
  caja(1.7, 8.1, 5.55, 5.65, -0.2, 1, 'liso', DK);
  caja(8.08, 8.2, 0, 7.1, -0.16, 0, 'metal', 0x777d80);
  caja(8.28, 8.36, 0, 7.1, -0.12, 0, 'liso', 0xb4babd);
  caja(8, 8.36, 5.75, 6.2, -0.24, 0, 'metal', DK);
  // thin conduit line on the right
  caja(13.4, 21.3, 5.1, 5.15, -0.09, 0, 'liso', 0x9ca2a5);
  caja(13.4, 13.45, 4.2, 5.1, -0.09, 0, 'liso', 0x9ca2a5);
  caja(21.25, 21.3, 5.1, 7.5, -0.09, 0, 'liso', 0x9ca2a5);

  // ---------- Right side: glazed storeys behind a perforated metal screen ----------
  for (let f = 0; f < 5; f++) {
    const y = 4.3 + f * 3;
    rejilla(0.8, 19.2, y, y + 2, 6, 1, (a0, a1, y0, y1) => {
      ventana('der', a0, a1, y0, y1, 21.7, {vidrio: GL, marco: DK, nx: 2});
    }, {margenX: 0.25, margenY: 0});
  }
  // ground floor
  ventana('der', 0.8, 7.4, 0.4, 3.1, 21.7, {vidrio: 0x52646f, marco: DK, nx: 5});
  ventana('der', 8.4, 11.6, 0.05, 3.1, 21.7, {vidrio: 0x52646f, marco: DK, nx: 4});
  ventana('der', 12.6, 19.2, 0.4, 3.1, 21.7, {vidrio: 0x52646f, marco: DK, nx: 5});
  caja(21.7, 22.25, 3.3, 3.5, 8, 12, 'metal', DK);
  // screen brackets at each slab
  for (let f = 0; f < 6; f++) {
    const y = 3.75 + f * 2.95;
    caja(21.7, 22.22, y, y + 0.12, 0.05, 19.95, 'metal', ME);
  }
  // screen lattice
  const nz = 14, ny = 12, y0 = 3.8, y1 = 18.6, dz = 19.9 / nz, dy = (y1 - y0) / ny, t = 0.13;
  for (let i = 0; i <= nz; i++) {
    const z = 0.05 + i * dz;
    const za = Math.min(z, 19.87);
    caja(22.14, 22.22, y0, y1, za, za + 0.08, 'metal', ME);
  }
  for (let i = 0; i < nz; i++) {
    for (let j = 0; j < ny; j++) {
      const za = 0.05 + i * dz, zb = za + dz, ya = y0 + j * dy, yb = ya + dy;
      cuad([22.2, ya, za], [22.2, ya + t, za], [22.2, yb, zb], [22.2, yb - t, zb], 'metal', 0xa4aaae);
      cuad([22.2, yb - t, za], [22.2, yb, za], [22.2, ya + t, zb], [22.2, ya, zb], 'metal', 0xa4aaae);
    }
  }
  // edge of the screen as seen from the main street
  for (let j = 0; j < ny; j++) {
    const ya = y0 + j * dy;
    cuad([21.7, ya, 0.06], [21.7, ya + 0.1, 0.06], [22.2, ya + dy, 0.06], [22.2, ya + dy - 0.1, 0.06], 'metal', ME);
    cuad([22.2, ya, 0.06], [22.2, ya + 0.1, 0.06], [21.7, ya + dy, 0.06], [21.7, ya + dy - 0.1, 0.06], 'metal', ME);
  }

  // ---------- Left side: light well and rear wing ----------
  for (let f = 0; f < 5; f++) {
    const y = 1.2 + f * 3;
    ventana('izq', 8.3, 9.9, y, y + 1.7, 4.05, {vidrio: GL, marco: FR, nx: 2});
    ventana('izq', 10.4, 12, y, y + 1.7, 4.05, {vidrio: GL, marco: FR, nx: 2});
    // rear wing windows looking into the light well (inferred, not visible in the photos)
    ventana('frente', 0.5, 3.7, y, y + 1.9, 12.7, {vidrio: GL, marco: FR, nx: 3});
  }

  // ---------- Back facade ----------
  for (let f = 0; f < 6; f++) {
    const y = 1.2 + f * 3;
    rejilla(5, 21.3, y, y + 1.8, 6, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 20, {vidrio: GL, marco: FR, nx: 2});
    }, {margenX: 0.45, margenY: 0});
    if (f < 5) ventana('fondo', 1, 3.8, y, y + 1.8, 19.95, {vidrio: GL, marco: FR, nx: 2});
  }

  // ---------- Rooftop ----------
  baranda('frente', 4.7, 17.1, 21.04, 0.12, {alto: 0.9, color: ME, cada: 1.2});
  baranda('izq', 0.12, 19.8, 21, 4.7, {alto: 0.9, color: ME, cada: 1.2});
  baranda('der', 0.12, 19.8, 21, 17.1, {alto: 0.9, color: ME, cada: 1.2});
  baranda('fondo', 4.7, 17.1, 21, 19.9, {alto: 0.9, color: ME, cada: 1.2});
  baranda('frente', XW + 0.1, 4.6, 18.04, 0.12, {alto: 0.8, color: ME, cada: 1});
  baranda('izq', 0.12, 7.4, 18, XW + 0.1, {alto: 0.8, color: ME, cada: 1});
  baranda('frente', 17.3, 21.6, 19.04, 0.12, {alto: 0.8, color: ME, cada: 1.4});
  baranda('der', 0.12, 19.8, 19, 21.6, {alto: 0.8, color: ME, cada: 1.4});

  // dark flared rooftop unit with a sloped cap
  caja(6.4, 8, 21, 22.3, 0.7, 2.6, 'metal', 0x34383b);
  caja(6.2, 8.2, 22.3, 22.5, 0.5, 2.8, 'metal', 0x3d4543);
  inclinado(6.1, 8.3, 22.5, 0.4, 22.95, 2.9, 'metal', 0x4a5550);
  cuad([6.1, 22.5, 0.4], [6.1, 22.5, 2.9], [6.1, 22.95, 2.9], [6.1, 22.5, 0.4], 'metal', 0x34383b);
  cuad([8.3, 22.5, 0.4], [8.3, 22.5, 2.9], [8.3, 22.95, 2.9], [8.3, 22.5, 0.4], 'metal', 0x34383b);
  cuad([6.1, 22.5, 2.9], [8.3, 22.5, 2.9], [8.3, 22.95, 2.9], [6.1, 22.95, 2.9], 'metal', 0x34383b);
  cuad([8, 21, 0.8], [8.15, 21, 0.8], [8.3, 22.4, 0.8], [8, 22.4, 0.8], 'metal', DK);
  // ventilation units
  caja(10.8, 11.7, 21, 21.85, 0.7, 1.7, 'metal', 0x858b8e);
  caja(12.1, 13.2, 21, 22.1, 0.7, 1.9, 'metal', 0x777d81);
  caja(12, 13.3, 22.1, 22.2, 0.6, 2, 'metal', 0x9ba0a3);
  // stair and lift housing toward the back
  caja(9, 13.5, 21, 23.2, 10, 14.5, 'liso', W);
  techo(9.1, 13.4, 10.1, 14.4, 23.22, 'concreto', ROOF);
  pano('frente', 10.2, 11.1, 21.05, 23, 9.98, 'metal', DK);

  // mast and yellowish service frame at the right step
  caja(16.95, 17.02, 21, 23.6, 0.2, 0.27, 'metal', DK);
  const Y = 0xb9a55f;
  caja(17.5, 17.56, 19, 21.3, 0.4, 0.46, 'metal', Y);
  caja(18.2, 18.26, 19, 21.3, 0.4, 0.46, 'metal', Y);
  for (let i = 0; i < 4; i++) {
    caja(17.2, 18.4, 19.5 + i * 0.5, 19.55 + i * 0.5, 0.4, 0.46, 'metal', Y);
  }
  // matching frame at the left step
  caja(4.1, 4.16, 18, 20, 0.4, 0.46, 'metal', Y);
  caja(4.05, 4.6, 19.2, 19.25, 0.4, 0.46, 'metal', Y);
  caja(4.05, 4.6, 19.9, 19.95, 0.4, 0.46, 'metal', Y);
  // thin aerials on the right roof
  caja(19.3, 19.34, 19, 20.6, 0.3, 0.34, 'metal', ME);
  caja(21.4, 21.44, 19, 20.7, 0.3, 0.34, 'metal', ME);
}
