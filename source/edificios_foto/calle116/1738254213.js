export const medidas = { ancho: 9.8, fondo: 24.1, alto: 13.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x98593f, CON = 0xa59d8e, MAR = 0x8d8c86, VID = 0x66747a;
  const TEJA = 0x74452f, TEJA2 = 0x5c3527, BLANCO = 0xc9cac6, MAD = 0x8a5637, MAD2 = 0x6b4029;
  const L = 0.2, R = 9.7;

  // ---------- Front volume ----------
  caja(L, R, 0, 4.2, 0.9, 7.4, 'ladrillo', BR);        // recessed ground level
  caja(L, R, 4.2, 10, 0.3, 7.4, 'ladrillo', BR);       // upper body
  caja(L, R, 4.2, 5.4, 0, 0.3, 'ladrillo', BR);        // brick band
  caja(L, 1.7, 5.4, 10, 0, 0.3, 'ladrillo', BR);       // piers
  caja(5.4, 6.8, 5.4, 10, 0, 0.3, 'ladrillo', BR);
  caja(9.2, R, 5.4, 10, 0, 0.3, 'ladrillo', BR);
  caja(L, R, 4.08, 4.2, 0.02, 0.9, 'concreto', 0xb39a63); // soffit edge

  // Upper windows, two bays
  const bays = [[1.7, 5.4, 4], [6.8, 9.2, 3]];
  for (const [a, b, n] of bays) {
    caja(a, b, 8.95, 9.8, 0.1, 0.3, 'concreto', CON);
    caja(a, b, 9.8, 10, 0, 0.3, 'liso', BLANCO);
    caja(a, b, 6.75, 7.1, 0.14, 0.3, 'concreto', 0x8f897d);
    caja(a, b, 5.4, 5.48, 0.02, 0.3, 'concreto', CON);
    ventana('frente', a, b, 7.5, 8.95, 0.3, {vidrio: 0x8b9596, marco: MAR, nx: n, ny: 1});
    ventana('frente', a, b, 7.1, 7.5, 0.3, {vidrio: VID, marco: MAR, nx: n, ny: 1});
    ventana('frente', a, b, 5.48, 6.75, 0.3, {vidrio: VID, marco: MAR, nx: n, ny: 1});
  }

  // Ground level: raised windows, timber garage door, entrance
  ventana('frente', 1.6, 5.2, 2.6, 4.0, 0.9, {vidrio: VID, marco: MAR, nx: 4});
  ventana('frente', 6.7, 9.2, 2.6, 4.0, 0.9, {vidrio: VID, marco: MAR, nx: 3});
  caja(1.1, 5.2, 0, 2.15, 0.82, 0.9, 'liso', MAD);
  for (let i = 0; i <= 16; i++) {
    const x = 1.1 + i * 0.25;
    pano('frente', x, x + 0.04, 0.05, 2.1, 0.81, 'liso', MAD2);
  }
  caja(1.0, 5.3, 2.15, 2.3, 0.78, 0.9, 'concreto', CON);
  caja(6.7, 7.9, 0, 2.2, 0.82, 0.9, 'liso', MAD2);
  ventana('frente', 8.1, 9.2, 0.5, 2.2, 0.9, {vidrio: VID, marco: MAR, nx: 2});
  caja(6.6, 9.3, 2.2, 2.32, 0.76, 0.9, 'concreto', CON);
  aviso('frente', 0.3, 1.0, 2.3, 2.6, 0.87, '105-53', {fondo: BR2, tinta: 0x2b2522});

  // ---------- Pitched roof between brick gables ----------
  const Z = 6.6;
  caja(L, R, 10, 13.75, Z, 7.4, 'ladrillo', BR);
  inclinado(L, R, 10, 0, 13.5, Z, 'liso', TEJA);
  const ry = z => 10 + 3.5 * z / Z;
  for (let i = 0; i < 44; i++) {
    const x = 0.5 + i * 0.2;
    inclinado(x, x + 0.08, ry(0) + 0.04, 0, ry(Z) + 0.04, Z, 'liso', i % 3 ? TEJA2 : 0x85503a);
  }
  for (const z of [1.65, 3.3, 4.95])
    inclinado(0.45, 9.45, ry(z) + 0.06, z, ry(z + 0.07) + 0.06, z + 0.07, 'liso', 0x4b2d23);
  for (const [xo, xi] of [[L, L + 0.25], [R, R - 0.25]]) {
    cuad([xo, 10, 0], [xo, 10.25, 0], [xo, 13.75, Z], [xo, 10, Z], 'ladrillo', BR);
    cuad([xi, 10, 0], [xi, 10.25, 0], [xi, 13.75, Z], [xi, 13.5, Z], 'ladrillo', BR2);
    cuad([xo, 10.25, 0], [xi, 10.25, 0], [xi, 13.75, Z], [xo, 13.75, Z], 'liso', BLANCO);
    pano('frente', Math.min(xo, xi), Math.max(xo, xi), 10, 10.25, 0, 'liso', BLANCO);
  }
  techo(L, R, Z, 7.4, 13.77, 'concreto', CON);
  // Glazed strip along the eave and flue pipe
  inclinado(1.7, 5.4, 10.09, 0.02, ry(0.5) + 0.08, 0.5, 'vidrio', 0xa9b6bb);
  caja(1.0, 1.15, 10.2, 11.5, 0.9, 1.05, 'metal', 0x4d4a47);

  // Small windows on the left brick wall
  for (const y of [10.3, 7.8, 5.3]) {
    ventana('izq', 5.3, 6.6, y, y + 0.75, L, {vidrio: VID, marco: 0x5d5a55, nx: 2});
    pano('izq', 5.2, 6.7, y - 0.14, y - 0.02, L - 0.02, 'concreto', CON);
  }
  pano('izq', 0.3, 7.4, 4.05, 4.25, L - 0.02, 'concreto', CON);

  // ---------- Middle volume with glazed angled left face ----------
  const H = 13.3;
  caja(1.3, 5.3, 0, H, 7.4, 10.1, 'ladrillo', BR);
  caja(1.3, 7.9, 0, H, 10.1, 14.1, 'ladrillo', BR);
  const dx = z => 1.3 - (z - 7.5) / 6.6;
  const diag = (z0, z1, y0, y1, o, m, c) => cuad(
    [dx(z0) - o, y0, z0], [dx(z1) - o, y0, z1],
    [dx(z1) - o, y1, z1], [dx(z0) - o, y1, z0], m, c);
  diag(7.5, 14.1, 0, H, 0, 'ladrillo', BR);
  cuad([1.3, H, 7.5], [0.3, H, 14.1], [1.3, H, 14.1], [1.3, H, 10.8], 'concreto', CON);
  pano('fondo', 0.3, 1.3, 0, H, 14.1, 'ladrillo', BR);
  diag(7.5, 14.1, H - 0.35, H, 0.03, 'concreto', CON);
  for (let i = 0; i < 5; i++) {
    const y0 = 0.7 + i * 2.6, y1 = y0 + (i === 4 ? 1.85 : 1.6);
    const a = 8.1, b = 13.7;
    diag(a - 0.1, b + 0.1, y0 - 0.1, y1 + 0.1, 0.02, 'metal', MAR);
    const n = 4, w = (b - a) / n;
    for (let k = 0; k < n; k++) {
      const s = a + k * w + 0.04, e = a + (k + 1) * w - 0.04;
      diag(s, e, y0, y0 + 0.5, 0.04, 'vidrio', VID);
      diag(s, e, y0 + 0.57, y1, 0.04, 'vidrio', i % 2 ? 0x87918f : VID);
    }
    diag(7.7, 14.05, y0 - 0.4, y0 - 0.15, 0.04, 'concreto', CON);
    if (i === 3) for (const h of [0.3, 0.6, 0.9])
      diag(a, b, y0 + h, y0 + h + 0.04, 0.07, 'metal', 0xb8b8b2);
  }

  // Right side of the middle volume, facing the light well
  for (let i = 0; i < 5; i++) {
    const y = 0.9 + i * 2.6;
    ventana('der', 7.9, 9.7, y, y + 1.3, 5.3, {vidrio: VID, marco: MAR, nx: 2});
    ventana('der', 11, 13, y, y + 1.3, 7.9, {vidrio: VID, marco: MAR, nx: 2});
  }

  // ---------- Lower rear volumes ----------
  const HB = 10.6;
  caja(1.2, 7.9, 0, HB, 14.1, 20.1, 'ladrillo', BR);
  caja(0.2, 7.9, 0, HB, 20.1, 24, 'ladrillo', BR);
  for (let i = 0; i < 4; i++) {
    const y = 0.9 + i * 2.6;
    ventana('fondo', 0.9, 3.7, y, y + 1.4, 24, {vidrio: VID, marco: MAR, nx: 3, saliente: 0.05});
    ventana('fondo', 4.5, 7.3, y, y + 1.4, 24, {vidrio: VID, marco: MAR, nx: 3, saliente: 0.05});
    ventana('izq', 15.2, 18.8, y, y + 1.4, 1.2, {vidrio: VID, marco: MAR, nx: 4});
    ventana('der', 15.5, 17.5, y, y + 1.3, 7.9, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.04});
    pano('fondo', 0.2, 7.9, y - 0.4, y - 0.18, 24.02, 'concreto', CON);
  }
  // Rear windows above the lower roof
  ventana('fondo', 2, 4.2, 11.2, 12.5, 14.1, {vidrio: VID, marco: MAR, nx: 2});
  ventana('fondo', 5, 7.2, 11.2, 12.5, 14.1, {vidrio: VID, marco: MAR, nx: 2});

  // Parapets of the rear flat roof
  caja(1.2, 1.4, HB, HB + 0.3, 14.1, 20.1, 'concreto', CON);
  caja(7.7, 7.9, HB, HB + 0.3, 14.1, 24, 'concreto', CON);
  caja(0.2, 7.7, HB, HB + 0.3, 23.8, 24, 'concreto', CON);
  caja(0.2, 0.4, HB, HB + 0.3, 20.1, 23.8, 'concreto', CON);
  caja(0.4, 1.4, HB, HB + 0.3, 20.1, 20.3, 'concreto', CON);
}
