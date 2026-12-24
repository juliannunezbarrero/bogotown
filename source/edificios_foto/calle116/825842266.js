export const medidas = { ancho: 17, fondo: 33.2, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdedfde, SP = 0xd2d1cb, SILL = 0x55534f, BLK = 0x232529, FR = 0x26282b;
  const DK = 0x2f373d, BL = 0xc3c6c3, MID = 0x7d8587, FIN = 0xb4b9b1, LOU = 0x7f8781, ROOF = 0x85837e;
  const N = 5, H = 1.55, TOP = 14.4, DECK = 13.8;
  const s = i => 1.45 + 2.6 * i;
  const L = 0.2, R = 17;

  // ---------- main volumes ----------
  caja(L, R, 0, DECK, 1.1, 13, 'liso', W);
  caja(2.3, 13.8, 0, DECK, 13, 21, 'liso', W);
  caja(L, 15.6, 0, DECK, 21, 32.6, 'liso', W);
  techo(L, R, 1.1, 13, DECK + 0.02, 'concreto', ROOF);
  techo(2.3, 13.8, 13, 21, DECK + 0.02, 'concreto', ROOF);
  techo(L, 15.6, 21, 32.6, DECK + 0.02, 'concreto', ROOF);

  // parapets
  const par = (a, b, c, d) => caja(a, b, DECK, TOP, c, d, 'liso', W);
  par(L, L + 0.2, 1.1, 13);
  par(R - 0.2, R, 1.1, 13);
  par(L, 2.5, 12.8, 13);
  par(13.6, R, 12.8, 13);
  par(2.3, 2.5, 13, 21);
  par(13.6, 13.8, 13, 21);
  par(L, 2.5, 21, 21.2);
  par(13.6, 15.6, 21, 21.2);
  par(L, L + 0.2, 21.2, 32.6);
  par(15.4, 15.6, 21.2, 32.6);
  par(L, 15.6, 32.4, 32.6);

  // ---------- main facade: white piers ----------
  caja(1.8, 2.9, 0, TOP, 0, 1.1, 'liso', W);
  caja(7.4, 9.5, 0, TOP, 0, 1.1, 'liso', W);
  caja(15.4, R, 0, TOP, 0, 1.1, 'liso', W);

  // spandrel bands of a window column; first = lowest projecting band
  function bandas(x0, x1, zf, zb) {
    for (let i = 1; i <= N; i++) {
      const y0 = s(i - 1) + H, y1 = i < N ? s(i) : TOP;
      caja(x0, x1, y0, y1, zf, zb, 'liso', SP);
      if (i < N) caja(x0, x1, y1 - 0.06, y1 + 0.02, zf - 0.04, zb, 'concreto', SILL);
      else caja(x0, x1, y1, y1 + 0.04, zf - 0.03, zb, 'concreto', 0x9b9a96);
    }
  }

  // left column: glass slightly recessed
  caja(L, 1.8, 0, TOP, 0.3, 1.1, 'liso', W);
  caja(L, 1.8, 0, s(0), 0, 0.3, 'liso', W);
  bandas(L, 1.8, 0, 0.3);
  const gl0 = [MID, MID, DK, DK, BL];
  for (let i = 0; i < N; i++) ventana('frente', L + 0.05, 1.75, s(i) + 0.02, s(i) + H, 0.3, { vidrio: gl0[i], marco: FR, nx: 2 });

  // projecting bays
  function bahia(x0, x1, pr, cols, nx, ladoI, ladoD) {
    caja(x0, x1, 0, TOP, 0, 1.1, 'liso', W);
    ventana('frente', x0 + 0.05, x1 - 0.05, s(0), s(0) + H, 0, { vidrio: cols[0], marco: FR, nx: nx });
    baranda('frente', x0 + 0.08, x1 - 0.08, s(0), -0.05, { alto: H - 0.05, color: 0xc9cbc6, cada: 0.17 });
    bandas(x0, x1, -pr, 0);
    const g = pr - 0.14;
    for (let i = 1; i < N; i++) {
      const y0 = s(i), y1 = s(i) + H;
      caja(x0 + 0.12, x1 - 0.12, y0, y1, -g, 0, 'liso', FR);
      ventana('frente', x0 + 0.12, x1 - 0.12, y0 + 0.02, y1, -g, { vidrio: cols[i], marco: FR, nx: nx });
      if (ladoI) pano('izq', -g + 0.06, -0.04, y0 + 0.08, y1 - 0.08, x0 + 0.1, 'vidrio', DK);
      if (ladoD) pano('der', -g + 0.06, -0.04, y0 + 0.08, y1 - 0.08, x1 - 0.1, 'vidrio', DK);
    }
  }
  bahia(5.3, 7.4, 0.55, [MID, DK, DK, DK, DK], 2, true, true);
  bahia(9.5, 11.3, 0.75, [MID, MID, BL, DK, BL], 2, true, true);
  bahia(13.1, 15.4, 0.75, [0xb58f98, BL, DK, DK, BL], 2, true, true);

  // middle part between the two bays, set back
  caja(11.3, 13.1, 0, TOP, 0.2, 1.1, 'liso', W);
  caja(11.3, 13.1, 0, s(0), 0, 0.2, 'liso', W);
  bandas(11.3, 13.1, -0.05, 0.2);
  const glM = [BL, BL, BL, DK, BL];
  for (let i = 0; i < N; i++) {
    ventana('frente', 11.32, 13.08, s(i) + 0.02, s(i) + H, 0.2, { vidrio: glM[i], marco: FR, nx: i === 3 ? 2 : 1 });
  }
  baranda('frente', 11.4, 13.0, s(0), 0.15, { alto: H - 0.05, color: 0xc9cbc6, cada: 0.17 });
  baranda('frente', 11.4, 13.0, s(1), 0.15, { alto: 0.5, color: FR, cada: 0.15 });
  baranda('frente', 13.3, 15.2, s(1), -0.66, { alto: 0.5, color: FR, cada: 0.15 });

  // ---------- dark stair recess with vertical louvres ----------
  caja(2.9, 5.3, 0, TOP, 0.85, 1.1, 'liso', BLK);
  for (let i = 0; i < N; i++) {
    const y0 = s(i) + 0.05, y1 = y0 + 1.35;
    caja(2.9, 5.3, y0 + 0.2, y0 + 0.28, 0.42, 0.85, 'metal', 0x3a3d40);
    caja(2.9, 5.3, y1 - 0.28, y1 - 0.2, 0.42, 0.85, 'metal', 0x3a3d40);
    for (let k = 0; k < 15; k++) {
      const x = 2.98 + k * 0.157;
      caja(x, x + 0.06, y0, y1, 0.3, 0.44, 'metal', FIN);
    }
    if (i < N - 1) pano('frente', 3.0, 5.2, y1 + 0.3, y1 + 0.95, 0.84, 'liso', 0x2d3034);
  }

  // black plinth along the front
  caja(L, 2.9, 0, 1.25, -0.06, 0, 'liso', BLK);
  caja(2.9, 5.3, 0, 1.25, 0.1, 0.85, 'liso', BLK);
  caja(5.3, R, 0, 1.25, -0.06, 0, 'liso', BLK);
  // street plaque and small wall lamps
  pano('frente', 0.35, 0.8, 3.2, 3.42, -0.01, 'liso', 0x2f4a44);
  caja(1.95, 2.1, 13.9, 14.05, -0.15, 0, 'metal', 0x8c8e8e);
  caja(8.3, 8.45, 13.9, 14.05, -0.15, 0, 'metal', 0x8c8e8e);
  caja(16.1, 16.25, 4.0, 4.15, -0.3, 0, 'metal', 0xe4e4e0);
  // vertical joint in the right pier
  pano('frente', 16.28, 16.31, 1.25, TOP, -0.01, 'liso', 0xb2b3b1);

  // ---------- left side facade ----------
  caja(0.14, L, 0, 1.25, 0, 13, 'liso', BLK);
  caja(0.14, L, 0, 1.25, 21, 32.6, 'liso', BLK);
  function lamas(z0, z1) {
    caja(0.12, L, 1.25, 13.1, z0 - 0.3, z1, 'liso', BLK);
    const n = Math.round((z1 - z0) / 0.2);
    for (let k = 0; k < n; k++) {
      const z = z0 + k * 0.2;
      caja(0.03, 0.12, 1.9, 13.0, z, z + 0.11, 'metal', LOU);
    }
  }
  lamas(5.2, 9.4);
  lamas(27.2, 30.6);
  for (let i = 0; i < N; i++) {
    const y0 = s(i), y1 = y0 + H, c = i % 2 ? DK : MID;
    ventana('izq', 2.0, 3.6, y0, y1, L, { vidrio: DK, marco: FR, nx: 2 });
    ventana('izq', 22.2, 25.6, y0, y1, L, { vidrio: c, marco: FR, nx: 3 });
    // set-back middle section
    if (i > 0) {
      ventana('izq', 13.6, 16.2, y0, y1, 2.3, { vidrio: c, marco: FR, nx: 3 });
      caja(1.75, 2.3, y0 - 1.05, y0, 17.2, 20.4, 'liso', SP);
      caja(1.71, 2.3, y0 - 0.05, y0 + 0.02, 17.2, 20.4, 'concreto', SILL);
    } else {
      ventana('izq', 14.2, 16.0, 0.05, 2.5, 2.3, { vidrio: DK, marco: FR, nx: 2 });
      caja(1.3, 2.3, 2.7, 2.85, 13.9, 16.3, 'concreto', BLK);
    }
    ventana('izq', 17.4, 20.2, y0 + 0.03, y1, 2.3, { vidrio: DK, marco: FR, nx: 3 });
  }

  // ---------- right side: party wall, windows only in the light well ----------
  for (let i = 0; i < N; i++) {
    ventana('der', 14.0, 16.2, s(i), s(i) + H, 13.8, { vidrio: DK, marco: FR, nx: 2 });
    ventana('der', 17.8, 20.0, s(i), s(i) + H, 13.8, { vidrio: MID, marco: FR, nx: 2 });
  }

  // ---------- back facade ----------
  caja(L, 15.6, 0, 1.25, 32.6, 32.66, 'liso', BLK);
  for (let i = 0; i < N; i++) {
    const y0 = s(i), y1 = y0 + H;
    ventana('fondo', 1.0, 3.8, y0, y1, 32.6, { vidrio: DK, marco: FR, nx: 3 });
    ventana('fondo', 5.0, 6.6, y0, y1, 32.6, { vidrio: MID, marco: FR, nx: 2 });
    ventana('fondo', 9.0, 10.6, y0, y1, 32.6, { vidrio: MID, marco: FR, nx: 2 });
    ventana('fondo', 11.8, 14.6, y0, y1, 32.6, { vidrio: i % 2 ? BL : DK, marco: FR, nx: 3 });
    if (i > 0) {
      caja(0.9, 3.9, y0 - 1.0, y0 - 0.02, 32.6, 32.95, 'liso', SP);
      caja(11.7, 14.7, y0 - 1.0, y0 - 0.02, 32.6, 32.95, 'liso', SP);
    }
  }

  // ---------- rooftop: bronze glazed stair head with curved roof ----------
  const bz = 0x8a7560, px0 = 2.9, px1 = 5.7, pz0 = 0.9, pz1 = 4.6;
  caja(px0, px1, DECK, 14.5, pz0, pz1, 'liso', BLK);
  caja(px0, 4.6, 14.5, 15.5, pz0, pz1, 'vidrio', bz);
  const perfil = [[4.6, 15.5], [5.0, 15.42], [5.35, 15.2], [5.58, 14.88], [5.7, 14.5]];
  for (let k = 0; k < 4; k++) {
    const a = perfil[k], b = perfil[k + 1];
    cuad([a[0], a[1], pz0], [b[0], b[1], pz0], [b[0], b[1], pz1], [a[0], a[1], pz1], 'metal', 0x4c4d49);
    for (const z of [pz0, pz1])
      cuad([a[0], 14.5, z], [b[0], 14.5, z], [b[0], b[1], z], [a[0], a[1], z], 'vidrio', bz);
    cuad([a[0], a[1] - 0.12, pz0 - 0.03], [b[0], b[1] - 0.12, pz0 - 0.03], [b[0], b[1], pz0 - 0.03], [a[0], a[1], pz0 - 0.03], 'metal', 0x3b3d3b);
  }
  caja(px0 - 0.08, 4.62, 15.48, 15.62, pz0 - 0.08, pz1 + 0.08, 'metal', 0x3f423f);
  for (const x of [2.9, 3.45, 4.0, 4.55, 5.1])
    caja(x, x + 0.06, 14.5, x > 5 ? 15.35 : 15.5, pz0 - 0.04, pz0 + 0.02, 'metal', 0x4a443c);

  // dark chimneys / tanks
  caja(7.1, 8.3, DECK, 15.6, 3.0, 4.3, 'liso', 0x35383c);
  caja(7.05, 8.35, 15.6, 15.68, 2.95, 4.35, 'liso', 0x2a2c2f);
  caja(9.6, 10.5, DECK, 15.6, 3.0, 4.1, 'liso', 0x35383c);
  caja(9.55, 10.55, 15.6, 15.68, 2.95, 4.15, 'liso', 0x2a2c2f);

  // TV antenna on the second chimney
  caja(9.8, 9.84, 15.6, 16.9, 3.3, 3.34, 'metal', 0x6a6c6e);
  caja(9.45, 10.2, 16.65, 16.68, 3.3, 3.34, 'metal', 0x6a6c6e);
  caja(9.55, 10.1, 16.35, 16.38, 3.3, 3.34, 'metal', 0x6a6c6e);
  caja(9.6, 10.05, 16.1, 16.13, 3.3, 3.34, 'metal', 0x6a6c6e);

  // white pergola with translucent roof
  const PW = 0xe6e8e6, gx0 = 11.2, gx1 = 14.2, gz0 = 1.4, gz1 = 4.8;
  for (const x of [gx0, 12.67, gx1 - 0.07]) {
    caja(x, x + 0.07, DECK, 15.2, gz0, gz0 + 0.07, 'metal', PW);
    caja(x, x + 0.07, DECK, 15.75, gz1 - 0.07, gz1, 'metal', PW);
  }
  caja(gx0, gx1, 15.13, 15.23, gz0, gz0 + 0.07, 'metal', PW);
  caja(gx0, gx1, 15.68, 15.78, gz1 - 0.07, gz1, 'metal', PW);
  caja(gx0, gx1, 14.55, 14.61, gz0, gz0 + 0.06, 'metal', PW);
  inclinado(gx0, gx1, 15.21, gz0, 15.76, gz1, 'vidrio', 0xb9c6c8);
  for (let k = 0; k < 7; k++) {
    const x = gx0 + k * (gx1 - gx0 - 0.07) / 6;
    inclinado(x, x + 0.07, 15.25, gz0, 15.8, gz1, 'metal', PW);
    cuad([x, 15.1, gz0], [x, 15.25, gz0], [x, 15.8, gz1], [x, 15.65, gz1], 'metal', PW);
  }
  for (let k = 1; k < 4; k++) {
    const z = gz0 + k * (gz1 - gz0) / 4, y = 15.21 + k * 0.55 / 4;
    caja(gx0, gx1, y - 0.05, y + 0.04, z, z + 0.06, 'metal', PW);
  }

  // rear rooftop service volume
  caja(6.0, 10.0, DECK, 15.4, 15.5, 19.5, 'liso', W);
  techo(5.95, 10.05, 15.45, 19.55, 15.42, 'concreto', ROOF);
  pano('frente', 7.4, 8.3, DECK + 0.05, 15.2, 15.48, 'metal', 0x4a4d50);
}
