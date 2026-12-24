export const medidas = { ancho: 9.9, fondo: 18, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PINK = 0xe2bfca, PINK2 = 0xd6afbc, MINT = 0x8fc3b6, MINT2 = 0x6fa99c;
  const MAG = 0xb02a62, DARK = 0x7d1f49, WHITE = 0xf1eeee, GLASS = 0x3a3a40;
  const GREY = 0xb9b5b1, ROOF = 0x9b9c9c;
  const F = 0.1, G = 1.4, RX = 6.0;

  // ---------- volumes ----------
  // left (front) volume, with the entrance recess carved out
  caja(0, 3.8, 0, 6.8, F, 1.1, 'liso', PINK);
  caja(5.25, RX, 0, 6.8, F, 1.1, 'liso', PINK);
  caja(3.8, 5.25, 2.6, 6.8, F, 1.1, 'liso', PINK);
  caja(0, RX, 0, 6.8, 1.1, 12.7, 'liso', PINK);
  caja(0, 5.7, 0, 6.8, 12.7, 18, 'concreto', GREY);
  // right volume, set back
  caja(RX, 9.9, 0, 6.8, G, 12.7, 'liso', PINK);
  // light terrace in front of the set-back part
  caja(RX, 9.9, 0, 0.08, 0.25, G, 'liso', 0xe6e4e2);

  // ---------- roof and parapets ----------
  techo(0.15, 5.9, 0.3, 12.7, 6.82, 'metal', ROOF);
  techo(0.15, 5.6, 12.7, 17.85, 6.82, 'metal', ROOF);
  techo(6.0, 9.75, 1.6, 12.55, 6.82, 'metal', ROOF);
  for (let z = 1.9; z < 12.4; z += 0.9) caja(0.15, 9.75, 6.8, 6.86, z, z + 0.05, 'metal', 0x858787);
  for (let z = 13; z < 17.7; z += 0.9) caja(0.15, 5.55, 6.8, 6.86, z, z + 0.05, 'metal', 0x858787);
  caja(0, RX, 6.8, 7.42, F, 0.3, 'liso', PINK);
  caja(0, RX, 7.42, 7.5, F - 0.04, 0.34, 'liso', 0xc9a3ad);
  caja(RX, 9.9, 6.8, 7.2, G, G + 0.2, 'liso', PINK);
  caja(RX, 9.9, 7.2, 7.26, G - 0.02, G + 0.24, 'liso', 0xc9a3ad);
  caja(0, 0.15, 6.8, 7.15, 0.3, 18, 'concreto', GREY);
  caja(9.75, 9.9, 6.8, 7.15, G + 0.2, 12.7, 'concreto', GREY);
  caja(5.85, 6.0, 6.8, 7.35, 0.3, 1.6, 'liso', PINK2);
  caja(5.7, 9.75, 6.8, 7.15, 12.55, 12.7, 'concreto', GREY);
  caja(5.55, 5.7, 6.8, 7.15, 12.7, 18, 'concreto', GREY);
  caja(0.15, 5.55, 6.8, 7.15, 17.85, 18, 'concreto', GREY);

  // ---------- continuous sheet canopy with mint brackets ----------
  const CZ = -0.5, CY = 6.93;
  cuad([0, CY, CZ], [RX, CY, CZ], [RX, 7.1, F], [0, 7.1, F], 'metal', 0xdfe5e2);
  cuad([RX, CY, CZ], [9.9, CY, CZ], [9.9, 7.15, G], [RX, 7.15, G], 'metal', 0xdfe5e2);
  caja(0, 9.9, CY - 0.07, CY + 0.02, CZ - 0.03, CZ + 0.03, 'metal', MINT2);
  for (let i = 0; i <= 7; i++) {
    const x = 0.05 + i * 0.83;
    caja(x, x + 0.05, CY - 0.07, CY - 0.02, CZ, F, 'metal', MINT2);
    cuad([x, 6.5, F], [x + 0.05, 6.5, F], [x + 0.05, CY - 0.05, CZ], [x, CY - 0.05, CZ], 'metal', MINT2);
  }
  for (let i = 0; i <= 4; i++) {
    const x = 6.1 + i * 0.93;
    caja(x, x + 0.05, CY - 0.07, CY - 0.02, CZ, G, 'metal', MINT2);
    cuad([x, 6.3, G], [x + 0.05, 6.3, G], [x + 0.05, CY - 0.05, CZ], [x, CY - 0.05, CZ], 'metal', MINT2);
  }
  caja(RX, 9.9, CY - 0.07, CY - 0.02, 0.45, 0.5, 'metal', MINT2);

  // ---------- mint band and facade joints ----------
  caja(0, RX + 0.04, 5.55, 5.65, F - 0.05, F, 'liso', MINT);
  caja(RX, RX + 0.04, 5.55, 5.65, F, G, 'liso', MINT);
  caja(RX, 9.9, 5.55, 5.65, G - 0.05, G, 'liso', MINT);
  pano('frente', 0, RX, 6.2, 6.215, F - 0.008, 'liso', PINK2);
  pano('frente', 0, RX, 3.36, 3.375, F - 0.008, 'liso', PINK2);
  pano('frente', RX, 9.9, 3.2, 3.215, G - 0.008, 'liso', PINK2);
  pano('frente', RX, 9.9, 6.2, 6.215, G - 0.008, 'liso', PINK2);
  pano('frente', 5.25, RX, 1.45, 1.465, F - 0.008, 'liso', PINK2);

  // ---------- windows ----------
  const W = { vidrio: GLASS, marco: MINT, grosor: 0.11, saliente: 0.08 };
  ventana('frente', 0.6, 3.2, 3.45, 5.3, F, W);
  ventana('frente', 0.65, 3.1, 0.4, 2.75, F, W);
  ventana('frente', 6.3, 9.2, 3.45, 5.3, G, W);
  ventana('frente', 6.3, 9.35, 0.5, 2.85, G, W);

  // sale strips on the glass
  const RE = { fondo: MAG, tinta: 0xffffff };
  aviso('frente', 0.72, 3.08, 4.0, 4.2, F - 0.06, 'REBAJAS REBAJAS REBAJAS REBAJAS', RE);
  aviso('frente', 6.42, 9.08, 4.0, 4.2, G - 0.06, 'REBAJAS REBAJAS REBAJAS REBAJAS', RE);
  aviso('frente', 6.42, 9.23, 1.05, 1.25, G - 0.06, 'REBAJAS REBAJAS REBAJAS REBAJAS', RE);
  // small blue notice in the shop window
  pano('frente', 2.72, 2.95, 0.85, 1.15, F - 0.06, 'liso', 0x3f86c9);

  // ---------- framed beach poster ----------
  const a = 3.55, b = 5.75, c = 3.45, d = 5.3;
  caja(a, b, c, c + 0.1, F - 0.08, F, 'liso', MINT);
  caja(a, b, d - 0.1, d, F - 0.08, F, 'liso', MINT);
  caja(a, a + 0.1, c, d, F - 0.08, F, 'liso', MINT);
  caja(b - 0.1, b, c, d, F - 0.08, F, 'liso', MINT);
  pano('frente', a + 0.1, b - 0.1, 4.55, d - 0.1, F - 0.015, 'liso', 0xc9c8bf);
  pano('frente', a + 0.1, b - 0.1, 4.25, 4.55, F - 0.015, 'liso', 0x7f9fb8);
  pano('frente', a + 0.1, b - 0.1, c + 0.1, 4.25, F - 0.015, 'liso', 0xcdb68c);
  const girls = [[4.05, 4.68], [4.62, 4.72], [5.17, 4.84]];
  for (let i = 0; i < 3; i++) {
    const x = girls[i][0], y = girls[i][1], p = F - 0.025;
    pano('frente', x - 0.09, x + 0.09, y - 0.08, y + 0.2, p, 'liso', 0x4c3329);
    pano('frente', x - 0.045, x + 0.045, y, y + 0.14, p - 0.006, 'liso', 0xc99478);
    cuad([x - 0.2, y - 0.48, p - 0.004], [x + 0.22, y - 0.48, p - 0.004],
         [x + 0.11, y - 0.02, p - 0.004], [x - 0.11, y - 0.02, p - 0.004], 'liso', 0xf0ece6);
    cuad([x + 0.02, y - 0.85, p], [x + 0.1, y - 0.85, p], [x + 0.2, y - 0.46, p], [x + 0.08, y - 0.46, p], 'liso', 0xc99478);
    cuad([x - 0.16, y - 0.88, p], [x - 0.07, y - 0.88, p], [x + 0.03, y - 0.46, p], [x - 0.1, y - 0.46, p], 'liso', 0xe9e2da);
  }

  // ---------- recessed entrance ----------
  caja(3.68, 3.8, 0, 2.7, F - 0.06, F, 'liso', MINT);
  caja(5.25, 5.37, 0, 2.7, F - 0.06, F, 'liso', MINT);
  caja(3.8, 5.25, 2.6, 2.7, F - 0.06, F, 'liso', MINT);
  caja(3.8, 5.25, 0, 0.05, F, 1.1, 'liso', 0xdedbd9);
  caja(4.35, 5.25, 0.05, 2.5, 1.02, 1.1, 'metal', 0x8d7a80);
  caja(4.3, 4.36, 0.05, 2.55, 0.99, 1.1, 'metal', 0x5e5256);
  caja(4.3, 5.25, 2.49, 2.56, 0.99, 1.1, 'metal', 0x5e5256);
  caja(4.79, 4.81, 0.05, 2.5, 1.005, 1.03, 'metal', 0x5e5256);
  caja(4.7, 4.73, 0.95, 1.4, 0.97, 1.03, 'metal', 0xd5d5d5);
  caja(4.87, 4.9, 0.95, 1.4, 0.97, 1.03, 'metal', 0xd5d5d5);
  aviso('frente', 5.42, 5.88, 2.3, 2.46, F - 0.015, '82-26', { fondo: PINK, tinta: 0x77666c });

  // ---------- signs ----------
  aviso('frente', 0.7, 5.75, 2.9, 3.3, F - 0.02, 'A D R E N A L I N A', { fondo: PINK, tinta: 0xffffff });
  aviso('frente', 3.35, 5.8, 5.72, 6.42, F - 0.03, 'Pink Rose', { fondo: PINK, tinta: MAG });
  // rose logo: layered petals and leaves
  const rx = 3.0, ry = 6.1;
  const disc = (r, p, col, rot) => {
    for (let i = 0; i < 4; i++) {
      const t = rot + i * Math.PI / 2, s = Math.PI / 4;
      cuad([rx, ry, p],
        [rx + r * Math.cos(t), ry + r * Math.sin(t), p],
        [rx + r * Math.cos(t + s), ry + r * Math.sin(t + s), p],
        [rx + r * Math.cos(t + 2 * s), ry + r * Math.sin(t + 2 * s), p], 'liso', col);
    }
  };
  caja(rx - 0.18, rx + 0.18, ry - 0.18, ry + 0.18, F - 0.05, F, 'liso', DARK);
  disc(0.31, F - 0.055, MAG, 0);
  disc(0.25, F - 0.063, DARK, 0.3);
  disc(0.215, F - 0.071, 0xc43a74, 0.5);
  disc(0.15, F - 0.079, DARK, 0.1);
  disc(0.115, F - 0.087, MAG, 0.6);
  disc(0.05, F - 0.095, DARK, 0);
  cuad([2.97, 5.8, F - 0.04], [2.72, 5.72, F - 0.04], [2.62, 5.88, F - 0.04], [2.8, 5.94, F - 0.04], 'liso', MAG);
  cuad([3.03, 5.8, F - 0.04], [3.24, 5.72, F - 0.04], [3.33, 5.88, F - 0.04], [3.2, 5.94, F - 0.04], 'liso', MAG);

  // wall lamp between the upper windows
  caja(3.32, 3.44, 4.45, 4.65, F - 0.12, F, 'liso', WHITE);
  caja(3.35, 3.41, 4.35, 4.75, F - 0.09, F - 0.03, 'metal', 0xd8d8d8);

  // ---------- party walls and back ----------
  pano('izq', 1.2, 18, 0, 6.8, -0 + 0.0, 'concreto', GREY);
  pano('der', 2.4, 12.7, 0, 6.8, 9.9, 'concreto', GREY);
  const B = { vidrio: 0x46525a, marco: 0xd9d9d6, nx: 2, ny: 1 };
  ventana('fondo', 0.8, 2.4, 4.2, 5.5, 18, B);
  ventana('fondo', 3.3, 4.9, 4.2, 5.5, 18, B);
  ventana('fondo', 0.8, 2.4, 1.0, 2.3, 18, B);
  caja(3.6, 4.6, 0, 2.2, 17.95, 18, 'metal', 0x77797a);
  pano('fondo', 3.6, 4.6, 0, 2.2, 18, 'metal', 0x77797a);
  ventana('fondo', 6.8, 8.8, 4.2, 5.5, 12.7, B);
  ventana('fondo', 6.8, 8.8, 1.0, 2.3, 12.7, B);
}
