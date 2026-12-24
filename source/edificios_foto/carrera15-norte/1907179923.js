export const medidas = { ancho: 30.9, fondo: 21.2, alto: 23.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e7e0, CLARO = 0xf1efe9, CREMA = 0xd9d5ca, GRIS = 0xaaa79d;
  const OSCURO = 0x5d6264, VID = 0x5f7680, VIDOSC = 0x35434b, AZUL = 0xb9c3cd, LAMA = 0x8d99a3, ACERO = 0x9aa3a8;

  // ===== MASSING =====
  // recessed long wing
  caja(0.1, 24.2, 0, 19.5, 6.9, 20.9, 'concreto', BLANCO);
  // left projecting volume
  caja(0.05, 4.95, 0, 20, 0.1, 7, 'concreto', BLANCO);
  // right block: recessed base, overhanging upper floors, set-back top floor
  caja(24.1, 29.0, 0, 6.8, 1.9, 21, 'concreto', CREMA);
  caja(24.1, 29.9, 6.8, 18, 1.9, 21, 'concreto', BLANCO);
  caja(24.1, 28.9, 18, 21, 1.9, 20.8, 'concreto', CREMA);
  // tall blank white wall with its slightly angled right-hand strip
  caja(24.1, 28.7, 0, 21.7, 0.5, 2.2, 'liso', BLANCO);
  caja(28.7, 30.5, 0, 21.7, 1.3, 2.2, 'liso', CLARO);
  cuad([28.7, 0, 0.5], [30.5, 0, 1.3], [30.5, 21.7, 1.3], [28.7, 21.7, 0.5], 'liso', CLARO);
  cuad([28.7, 21.7, 0.5], [30.5, 21.7, 1.3], [29.6, 21.7, 1.3], [28.7, 21.7, 1.3], 'liso', CREMA);
  for (let k = 1; k < 7; k++) pano('frente', 24.1, 28.7, k * 3.1, k * 3.1 + 0.03, 0.485, 'liso', 0xcfccc4);
  pano('frente', 26.4, 26.43, 0, 21.7, 0.485, 'liso', 0xd3d0c8);

  // ===== ROOFS =====
  caja(4.95, 19.7, 19.45, 19.8, 6.2, 21, 'concreto', CREMA);
  caja(0.1, 4.95, 19.45, 19.8, 6.9, 21, 'concreto', CREMA);
  techo(0.4, 19.5, 7.2, 20.7, 19.82, 'concreto', 0x8f8d87);
  techo(0.3, 4.7, 0.4, 6.8, 20.02, 'concreto', 0x8f8d87);
  // overhanging slab above the lattice facade
  caja(24.1, 30.88, 21, 21.35, 2.2, 21, 'concreto', 0xcfc8ba);
  techo(24.4, 30.6, 2.4, 20.7, 21.37, 'concreto', 0x908d86);
  // roof plant
  caja(10, 15, 19.8, 21.3, 12, 17, 'concreto', CREMA);
  caja(25.2, 27.8, 21.35, 22.6, 13, 17, 'concreto', CREMA);

  // sloped glass crown on the white tower
  cuad([24.6, 21.95, 0.8], [30.2, 21.95, 1.5], [30.2, 23.4, 3.6], [24.6, 23.4, 3.2], 'vidrio', 0x9fb6bd);
  for (let i = 0; i <= 4; i++) {
    const x = 24.6 + i * 1.38;
    const zb = 3.2 + i * 0.1, zf = 0.8 + i * 0.175;
    caja(x, x + 0.08, 21.3, 23.45, zb, zb + 0.08, 'metal', ACERO);
    caja(x, x + 0.08, 21.65, 22.0, zf + 0.02, zf + 0.1, 'metal', ACERO);
    cuad([x, 21.98, zf], [x + 0.08, 21.98, zf], [x + 0.08, 23.44, zb], [x, 23.44, zb], 'metal', 0xd5dadb);
  }
  caja(24.6, 30.2, 23.35, 23.45, 3.2, 3.65, 'metal', ACERO);
  baranda('izq', 0.7, 3.2, 21.7, 24.2, {alto: 1, color: ACERO, vidrio: 0x9fb6bd});

  // ===== FRONT WING: glazed top floor and lattice =====
  ventana('frente', 5.05, 19.6, 17.9, 19.4, 6.9, {vidrio: VID, marco: 0xc9ccca, nx: 14, ny: 1});
  const fx0 = 5.0, fx1 = 19.7, fy0 = 6.0, fy1 = 17.7;
  pano('frente', fx0, fx1, fy0, fy1, 6.88, 'liso', 0x85867f);
  for (let f = 0; f < 4; f++) {
    const y = fy0 + f * 2.925;
    pano('frente', fx0, fx1, y + 0.75, y + 2.6, 6.86, 'vidrio', VIDOSC);
    caja(fx0, fx1, y - 0.08, y + 0.08, 6.3, 6.95, 'concreto', CREMA);
  }
  caja(fx0, fx1, fy1 - 0.05, fy1 + 0.13, 6.25, 6.95, 'concreto', CREMA);
  const nfx = 28, nfy = 12, dfx = (fx1 - fx0) / nfx, dfy = (fy1 - fy0) / nfy;
  for (let j = 0; j < nfy; j++) for (let i = 0; i < nfx; i++) {
    const par = (i + j) % 2 === 0;
    const a = fx0 + i * dfx + 0.03, b = a + dfx * 0.74;
    const za = par ? 6.88 : 6.28, zb = par ? 6.28 : 6.88;
    const y0 = fy0 + j * dfy, y1 = y0 + dfy;
    cuad([a, y0, za], [b, y0, zb], [b, y1, zb], [a, y1, za], 'liso', par ? 0xe3dfd3 : 0xbcb8ac);
  }
  // wall below the lattice, pale blue ground floor
  pano('frente', 4.95, 24.1, 0, 3.7, 6.85, 'liso', AZUL);
  caja(4.95, 24.1, 3.7, 3.9, 6.55, 6.95, 'concreto', CREMA);
  rejilla(5.6, 18.8, 1.0, 3.0, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 6.83, {vidrio: VIDOSC, marco: ACERO, nx: 3});
  }, {margenX: 0.4, margenY: 0});
  rejilla(5, 19.7, 4.3, 5.5, 7, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 6.9, {vidrio: VIDOSC, marco: 0xc9ccca, nx: 2});
  }, {margenX: 0.25, margenY: 0});

  // ===== STAIR STRIP between lattice and tower =====
  caja(19.7, 24.15, 3.9, 20.1, 6.4, 9.5, 'concreto', BLANCO);
  caja(19.6, 24.15, 20.1, 20.4, 6.2, 9.8, 'concreto', CREMA);
  ventana('frente', 19.9, 24.0, 17.7, 19.7, 6.4, {vidrio: VID, marco: 0xd5d8d5, nx: 4});
  for (let f = 0; f < 4; f++) {
    const y = 5.75 + f * 3.3;
    ventana('frente', 20.5, 23.95, y, y + 0.75, 6.4, {vidrio: VIDOSC, marco: 0xc9ccca, nx: 6});
    caja(19.7, 24.1, y - 0.2, y - 0.06, 6.22, 6.45, 'concreto', CREMA);
  }
  ventana('frente', 20.6, 22.0, 0.05, 2.5, 6.83, {vidrio: VIDOSC, marco: ACERO, nx: 2});

  // ===== LEFT PROJECTING VOLUME =====
  pano('frente', 0.05, 4.95, 0, 3.7, 0.08, 'liso', AZUL);
  ventana('frente', 0.9, 4.1, 0.8, 3.0, 0.08, {vidrio: VIDOSC, marco: ACERO, nx: 3});
  for (let f = 0; f < 5; f++) {
    const y = 5.0 + f * 3.0;
    ventana('frente', 0.9, 4.1, y, y + 1.3, 0.1, {vidrio: VID, marco: 0xc9ccca, nx: 4});
  }

  // ===== RIGHT FACADE: lattice =====
  const z0 = 3.6, z1 = 20.9, y0L = 7.0, y1L = 18.0, nc = 24, nr = 12;
  const dz = (z1 - z0) / nc, dy = (y1L - y0L) / nr;
  pano('der', z0, z1, y0L, y1L, 29.92, 'liso', 0x7d7f7b);
  for (let f = 0; f < 3; f++) {
    const y = y0L + f * 3.667;
    pano('der', z0, z1, y + 1.0, y + 3.0, 29.94, 'vidrio', VIDOSC);
  }
  caja(29.0, 30.45, 6.75, 7.0, 2.2, 21, 'concreto', CREMA);
  caja(28.9, 30.45, 18.0, 18.12, 2.2, 21, 'concreto', CREMA);
  for (let j = 0; j < nr; j++) for (let i = 0; i < nc; i++) {
    if (i >= 14 && i <= 18 && j >= 5 && j <= 8) continue;
    const par = (i + j) % 2 === 0;
    const a = z0 + i * dz, b = a + dz * 0.86;
    const xa = par ? 29.93 : 30.5, xb = par ? 30.5 : 29.93;
    const ya = y0L + j * dy, yb = ya + dy;
    cuad([xa, ya, a], [xb, ya, b], [xb, yb, b], [xa, yb, a], 'liso', par ? 0xe6e2d7 : 0xb3b0a6);
  }
  // projecting square box window
  const bz0 = z0 + 14 * dz, bz1 = z0 + 19 * dz, by0 = y0L + 5 * dy, by1 = y0L + 9 * dy;
  caja(29.85, 30.8, by0, by0 + 0.3, bz0, bz1, 'liso', CLARO);
  caja(29.85, 30.8, by1 - 0.3, by1, bz0, bz1, 'liso', CLARO);
  caja(29.85, 30.8, by0 + 0.3, by1 - 0.3, bz0, bz0 + 0.3, 'liso', CLARO);
  caja(29.85, 30.8, by0 + 0.3, by1 - 0.3, bz1 - 0.3, bz1, 'liso', CLARO);
  ventana('der', bz0 + 0.3, bz1 - 0.3, by0 + 0.3, by1 - 0.3, 29.97, {vidrio: VID, marco: OSCURO, nx: 2, ny: 2});

  // horizontal louvre strip beside the white wall
  pano('der', 2.2, 3.6, 7, 18, 29.92, 'liso', 0x596067);
  for (let k = 0; k < 36; k++) {
    const y = 7.1 + k * 0.3;
    caja(29.88, 30.25, y, y + 0.09, 2.2, 3.55, 'metal', LAMA);
  }

  // set-back glazed top floor with columns
  ventana('der', 2.4, 20.6, 18.2, 20.9, 28.9, {vidrio: VID, marco: ACERO, nx: 14, ny: 2});
  for (let k = 0; k < 5; k++) {
    const z = 3.6 + k * 4.2;
    caja(29.9, 30.2, 18.1, 21.0, z, z + 0.3, 'concreto', CREMA);
  }

  // ===== RIGHT FACADE: ground floor and mezzanine =====
  ventana('der', 2.4, 20.8, 4.7, 6.7, 29.0, {vidrio: VIDOSC, marco: OSCURO, nx: 12});
  caja(28.95, 30.88, 4.3, 4.6, 2.2, 21, 'concreto', CLARO);
  // blue-grey louvred enclosure
  caja(28.9, 30.0, 0, 4.3, 2.2, 9.4, 'liso', 0x6f7d89);
  for (let k = 0; k < 14; k++) {
    const y = 0.2 + k * 0.29;
    caja(29.95, 30.1, y, y + 0.1, 2.25, 9.35, 'metal', LAMA);
  }
  for (let k = 0; k < 4; k++) {
    const z = 2.25 + k * 2.34;
    caja(29.95, 30.14, 0, 4.3, z, z + 0.08, 'metal', ACERO);
  }
  // entrance glazing and columns
  ventana('der', 9.7, 13.2, 0.1, 4.2, 29.0, {vidrio: VIDOSC, marco: OSCURO, nx: 3, ny: 2});
  ventana('der', 13.5, 16.3, 0.1, 4.2, 29.0, {vidrio: VID, marco: ACERO, nx: 2, ny: 2});
  ventana('der', 16.6, 20.7, 0.1, 4.2, 29.0, {vidrio: VIDOSC, marco: OSCURO, nx: 4, ny: 2});
  for (const z of [6.2, 10.4, 15.0, 19.8]) {
    caja(30.02, 30.42, 0, 6.8, z, z + 0.4, 'concreto', CLARO);
  }
  // entrance platform with railing
  caja(28.95, 30.85, 0, 0.3, 16.6, 21, 'concreto', 0xb5b2aa);
  baranda('der', 16.7, 20.9, 0.3, 30.75, {alto: 0.95, color: ACERO, cada: 0.5});

  // ===== INNER SIDE OF THE FRONT COURT =====
  pano('izq', 0.5, 6.4, 0, 3.7, 24.08, 'liso', AZUL);

  // ===== LEFT SIDE =====
  for (let f = 0; f < 5; f++) {
    const y = 5.0 + f * 3.0;
    ventana('izq', 9, 11.4, y, y + 1.3, 0.1, {vidrio: VID, marco: 0xc9ccca, nx: 3});
    ventana('izq', 15, 17.4, y, y + 1.3, 0.1, {vidrio: VID, marco: 0xc9ccca, nx: 3});
  }

  // ===== BACK =====
  for (let f = 0; f < 6; f++) {
    const y = 1.2 + f * 3.15;
    for (let i = 0; i < 6; i++) {
      const x = 1.2 + i * 3.8;
      ventana('fondo', x, x + 2.8, y, y + 1.4, 20.9, {vidrio: VID, marco: 0xc9ccca, nx: 3});
    }
  }
  for (let f = 0; f < 5; f++) {
    const y = 1.2 + f * 3.4;
    ventana('fondo', 25, 28.4, y, y + 1.4, 21, {vidrio: VID, marco: 0xc9ccca, nx: 3});
  }
  ventana('fondo', 24.6, 28.5, 18.5, 20.7, 20.8, {vidrio: VID, marco: ACERO, nx: 4});
}
