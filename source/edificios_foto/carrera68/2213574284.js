export const medidas = { ancho: 50.0, fondo: 94.9, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b8c93, CLARO = 0xc9cbca, BLANCO = 0xe2e3e1, NEGRO = 0x2a2b2f;
  const VID = 0x2b3438, VIDM = 0x4a575b, MARCO = 0x8d8875, MB = 0xd6dada, ROJO = 0xc8232c;
  const TECHO = 0x9b9d9c, NAVE = 0xb9bbb9;

  // ---------- BYD showroom (right, front volume) ----------
  const bx0 = 22.6, bx1 = 40.2, bz = 7.0, bzb = 25.3;
  caja(bx0, bx1, 0, 7.1, bz, bzb, 'liso', CLARO);
  // plinth / narrow terrace
  caja(bx0, bx1, 0, 1.05, 6.3, bz, 'liso', BLANCO);
  baranda('frente', bx0 + 0.1, bx1 - 0.1, 1.05, 6.4, {alto: 0.4, color: 0xe6e7e5, cada: 1.8});
  // grey fascia, all around the volume, forming the parapet
  caja(bx0, bx1 + 0.12, 5.95, 7.5, 6.55, bz + 0.1, 'liso', GRIS);
  caja(bx1 - 0.1, bx1 + 0.12, 5.95, 7.5, bz + 0.1, 20.0, 'liso', GRIS);
  caja(bx1 - 0.1, bx1 + 0.12, 5.95, 7.5, 20.0, bzb, 'liso', CLARO);
  caja(bx0, bx0 + 0.2, 7.0, 7.5, bz + 0.1, bzb, 'liso', CLARO);
  caja(bx0, bx1, 7.0, 7.5, bzb - 0.2, bzb, 'liso', CLARO);
  // light coping
  caja(bx0, bx1 + 0.15, 7.5, 7.6, 6.5, 6.85, 'liso', 0xd3d4cf);
  caja(bx1 - 0.12, bx1 + 0.15, 7.5, 7.6, 6.85, bzb, 'liso', 0xd3d4cf);
  techo(bx0 + 0.2, bx1 - 0.1, bz + 0.1, bzb - 0.2, 7.13, 'concreto', TECHO);
  // glazing: 7 panes + pillar + 5 panes, two rows
  ventana('frente', bx0 + 0.1, 32.55, 1.05, 5.95, bz, {vidrio: VID, marco: MARCO, nx: 7, ny: 2, grosor: 0.07});
  caja(32.55, 33.4, 1.05, 5.95, 6.65, bz, 'liso', 0xbfc0bd);
  ventana('frente', 33.4, bx1 - 0.05, 1.05, 5.95, bz, {vidrio: VID, marco: MARCO, nx: 5, ny: 2, grosor: 0.07});
  // left return, in front of the Motorysa plane
  ventana('izq', bz + 0.05, 8.65, 1.05, 5.95, bx0, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
  // right side glazing with columns
  ventana('der', bz + 0.05, 13.4, 1.05, 5.95, bx1, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  caja(bx1, bx1 + 0.12, 0, 5.95, 13.4, 13.8, 'liso', BLANCO);
  ventana('der', 13.8, 19.2, 1.05, 5.95, bx1, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  caja(bx1, bx1 + 0.12, 0, 5.95, 19.2, 20.0, 'liso', BLANCO);
  // logo over the pillar
  aviso('frente', 31.2, 34.0, 6.42, 7.08, 6.52, 'BYD', {fondo: GRIS, tinta: 0xeef0f0});
  // steel posts on the parapet
  for (let i = 0; i < 13; i++) {
    const x = bx0 + 0.3 + i * 1.43;
    caja(x, x + 0.06, 7.6, 8.45, 6.62, 6.68, 'metal', 0x55585a);
    caja(x - 0.03, x + 0.09, 7.6, 7.85, 6.6, 6.78, 'metal', 0x55585a);
  }
  for (let i = 1; i < 9; i++) {
    const z = 6.65 + i * 1.9;
    caja(bx1 - 0.02, bx1 + 0.04, 7.6, 8.45, z, z + 0.06, 'metal', 0x55585a);
  }
  // roof equipment
  caja(27, 29.4, 7.1, 8.2, 17, 19, 'metal', 0xb4b8b8);
  caja(31, 33.4, 7.1, 8.2, 17, 19, 'metal', 0xb4b8b8);
  caja(35.5, 37, 7.1, 7.9, 20, 21.5, 'metal', 0xa7abab);

  // ---------- Motorysa / Mitsubishi showroom (left) ----------
  const mx0 = 8.8, mx1 = 22.6, mz = 9.0, mzb = 25.3;
  caja(mx0, mx1, 0, 7.9, mz, mzb, 'liso', 0xb4b8b9);
  // white plinths
  caja(mx0, 13.4, 0, 0.95, 8.55, mz, 'liso', BLANCO);
  caja(17.7, mx1, 0, 0.95, 7.4, mz, 'liso', BLANCO);
  // entrance landing and steps
  caja(13.4, 17.7, 0, 0.95, 7.4, mz, 'concreto', 0xd2d3d0);
  caja(13.6, 17.7, 0, 0.71, 7.08, 7.4, 'concreto', 0xd2d3d0);
  caja(13.6, 17.7, 0, 0.47, 6.76, 7.08, 'concreto', 0xc9cac7);
  caja(13.6, 17.7, 0, 0.24, 6.44, 6.76, 'concreto', 0xc2c3c0);
  // black fascia / parapet
  caja(mx0 - 0.12, mx1, 7.2, 8.6, 8.65, mz + 0.1, 'liso', NEGRO);
  caja(mx0 - 0.12, mx0 + 0.1, 7.2, 8.6, mz + 0.1, mzb, 'liso', NEGRO);
  caja(mx1 - 0.2, mx1, 7.1, 8.6, mz + 0.1, mzb, 'liso', NEGRO);
  caja(mx0, mx1, 7.8, 8.6, mzb - 0.2, mzb, 'liso', NEGRO);
  techo(mx0 + 0.1, mx1 - 0.2, mz + 0.1, mzb - 0.2, 7.93, 'concreto', TECHO);
  caja(14, 16.2, 7.9, 8.55, 17, 19, 'metal', 0xb4b8b8);
  // curtain wall
  ventana('frente', mx0 + 0.05, mx1 - 0.05, 4.5, 7.2, mz, {vidrio: VIDM, marco: MB, nx: 8, ny: 1, grosor: 0.09});
  ventana('frente', mx0 + 0.05, 13.6, 0.95, 4.5, mz, {vidrio: VIDM, marco: MB, nx: 3, ny: 1, grosor: 0.09});
  ventana('frente', 17.5, mx1 - 0.05, 0.95, 4.5, mz, {vidrio: VIDM, marco: MB, nx: 3, ny: 1, grosor: 0.09});
  // white secondary door frames beside the portal
  caja(12.1, 13.6, 3.5, 3.6, 8.9, mz, 'metal', 0xe6e8e8);
  caja(17.5, 19.1, 3.5, 3.6, 8.9, mz, 'metal', 0xe6e8e8);
  caja(18.4, 18.48, 0.95, 3.5, 8.9, mz, 'metal', 0xe6e8e8);
  // side glazing
  ventana('izq', mz + 0.1, 19.1, 0.95, 4.5, mx0, {vidrio: VIDM, marco: MB, nx: 6, ny: 1, grosor: 0.09});
  ventana('izq', mz + 0.1, 19.1, 4.5, 7.2, mx0, {vidrio: VIDM, marco: MB, nx: 6, ny: 1, grosor: 0.09});
  // entrance portal: black box with red edge
  caja(13.6, 13.9, 0.95, 4.3, 7.6, mz, 'liso', 0x1d1e20);
  caja(17.2, 17.5, 0.95, 4.3, 7.6, mz, 'liso', 0x1d1e20);
  caja(13.9, 17.2, 3.95, 4.3, 7.6, mz, 'liso', 0x1d1e20);
  caja(13.55, 13.67, 0.95, 4.36, 7.52, 7.62, 'liso', ROJO);
  caja(17.43, 17.55, 0.95, 4.36, 7.52, 7.62, 'liso', ROJO);
  caja(13.67, 17.43, 4.24, 4.36, 7.52, 7.62, 'liso', ROJO);
  ventana('frente', 13.9, 17.2, 0.95, 3.4, mz, {vidrio: 0x23292c, marco: 0xe6e8e8, nx: 4, ny: 1, grosor: 0.08});
  pano('frente', 13.9, 17.2, 3.4, 3.95, mz - 0.03, 'liso', 0xc4c8c8);
  // signs
  aviso('frente', 19.4, 22.2, 7.55, 8.2, 8.62, 'Motorysa', {fondo: NEGRO, tinta: 0xf2f2f2});
  aviso('frente', 10.15, 12.5, 7.45, 8.35, 8.62, 'MITSUBISHI MOTORS', {fondo: NEGRO, tinta: 0xf2f2f2});
  // three red diamonds
  const cx = 9.55, cy = 7.88, zd = 8.62, r = 0.42, h = 0.2;
  cuad([cx, cy, zd], [cx - h, cy + r / 2, zd], [cx, cy + r, zd], [cx + h, cy + r / 2, zd], 'liso', ROJO);
  cuad([cx, cy, zd], [cx - h, cy, zd], [cx - 2 * h, cy - r * 0.8, zd], [cx - h, cy - r * 0.8, zd], 'liso', ROJO);
  cuad([cx, cy, zd], [cx + h, cy, zd], [cx + 2 * h, cy - r * 0.8, zd], [cx + h, cy - r * 0.8, zd], 'liso', ROJO);

  // ---------- Connector behind both showrooms ----------
  caja(13.7, bx1, 0, 6.0, 25.3, 28.5, 'liso', NAVE);

  // ---------- BYD service bay (right, set back, raised) ----------
  const sx0 = bx1, sx1 = 49.9;
  caja(sx0 + 0.3, sx1, 0, 1.0, 16.0, 23.0, 'concreto', 0xa3a4a1);
  caja(sx0, sx0 + 0.3, 0, 1.0, 20.0, 23.0, 'concreto', 0xa3a4a1);
  // ramp and its side walls
  inclinado(43.4, 49.7, 0.02, 11.4, 1.0, 16.0, 'concreto', 0x9a9b98);
  cuad([43.4, 0, 11.4], [43.4, 0, 16], [43.4, 1, 16], [43.4, 0.02, 11.4], 'concreto', 0xb5b6b3);
  cuad([49.7, 0, 11.4], [49.7, 0, 16], [49.7, 1, 16], [49.7, 0.02, 11.4], 'concreto', 0xb5b6b3);
  // stairs beside the showroom
  for (let i = 0; i < 5; i++) {
    caja(40.5, 43.4, 0, 0.2 * (i + 1), 14.25 + i * 0.35, i === 4 ? 16.0 : 14.6 + i * 0.35, 'concreto', 0xb0b1ae);
  }
  baranda('der', 16.0, 20.0, 1.0, 49.8, {alto: 1.0, color: 0xc5c8c8, cada: 0.5});
  // portico
  caja(sx0, sx1, 4.2, 5.6, 20.0, 23.0, 'liso', 0xbcbebd);
  caja(49.4, sx1, 1.0, 4.2, 20.0, 23.0, 'liso', 0xbcbebd);
  caja(sx0, sx0 + 0.35, 1.0, 4.2, 20.0, 23.0, 'liso', 0xbcbebd);
  caja(sx0, sx1, 0, 5.6, 23.0, 28.5, 'liso', NAVE);
  pano('frente', sx0 + 0.35, 49.4, 1.0, 4.2, 22.96, 'liso', 0x24272a);
  ventana('frente', 41.2, 44.6, 1.0, 3.6, 22.95, {vidrio: 0x1f2528, marco: 0x5c6062, nx: 3, ny: 1});
  aviso('frente', 42.2, 47.6, 4.6, 5.2, 19.97, 'BYD SERVICIO', {fondo: 0xbcbebd, tinta: 0x55585c});
  techo(sx0, sx1, 20.0, 28.5, 5.63, 'metal', TECHO);

  // ---------- Rear workshop, full lot width ----------
  const wx0 = 0.12, wx1 = 49.88, wz0 = 28.5, wz1 = 88.5, hw = 6.0, hr = 7.4;
  caja(wx0, wx1, 0, hw, wz0, wz1, 'liso', NAVE);
  const naves = 4, dz = (wz1 - wz0) / naves;
  for (let i = 0; i < naves; i++) {
    const a = wz0 + i * dz, m = a + dz / 2, b = a + dz;
    inclinado(wx0, wx1, hw, a, hr, m, 'metal', 0xa4a8a8);
    inclinado(wx0, wx1, hr, m, hw, b, 'metal', 0x9a9e9e);
    for (const x of [wx0, wx1]) {
      cuad([x, hw, a], [x, hw, m], [x, hw, b], [x, hr, m], 'liso', NAVE);
    }
    // translucent roof strips
    for (let k = 0; k < 5; k++) {
      const x = 5 + k * 9.3;
      inclinado(x, x + 1.2, hw + 0.03, a + 0.1, hr + 0.02, m - 0.1, 'liso', 0xd5dcdc);
    }
    // high side windows
    ventana('izq', a + 2, b - 2, 4.0, 5.3, wx0, {vidrio: VIDM, marco: 0x8b8f90, nx: 8, ny: 1});
    ventana('der', a + 2, b - 2, 4.0, 5.3, wx1, {vidrio: VIDM, marco: 0x8b8f90, nx: 8, ny: 1});
  }
  // oblique rear strip following the back of the lot
  const zl = 94.65, zr = 88.6;
  cuad([wx0, 0, zl], [wx1, 0, zr], [wx1, hw, zr], [wx0, hw, zl], 'liso', NAVE);
  cuad([wx0, 0, wz1], [wx0, 0, zl], [wx0, hw, zl], [wx0, hw, wz1], 'liso', NAVE);
  cuad([wx1, 0, wz1], [wx1, 0, zr], [wx1, hw, zr], [wx1, hw, wz1], 'liso', NAVE);
  cuad([wx0, hw, wz1], [wx1, hw, wz1], [wx1, hw, zr], [wx0, hw, zl], 'metal', 0x9a9e9e);
  // workshop doors on the exposed left front
  for (let i = 0; i < 2; i++) {
    const x = 1.2 + i * 6.1;
    pano('frente', x, x + 4.8, 0, 4.2, wz0 - 0.04, 'metal', 0x85898b);
    for (let k = 1; k < 6; k++) {
      pano('frente', x, x + 4.8, k * 0.7, k * 0.7 + 0.05, wz0 - 0.06, 'metal', 0x6d7173);
    }
  }
}
