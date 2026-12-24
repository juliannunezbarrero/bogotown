export const medidas = { ancho: 16.0, fondo: 17.9, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa65f43, LAD2 = 0x8f4e38, MAD = 0x54382a, MAD2 = 0x6b4935;
  const VER = 0x587a62, VER2 = 0x4a6a54, NEG = 0x1d2021, PIE = 0x9a9080;
  const VID = 0x35424a, CON = 0xaaa396;

  // ---- roof parameters: ridge parallel to the street, gables at the sides
  const RX0 = 1.2, RX1 = 16.0, ZF = -0.9, ZB = 9.3, ZR = 4.2, YE = 3.25, YR = 5.85;
  const alt = z => z <= ZR ? YE + (YR - YE) * (z - ZF) / (ZR - ZF)
                           : YE + (YR - YE) * (ZB - z) / (ZB - ZR);

  // ---- plinth
  caja(2.2, 15.4, 0, 0.14, -0.1, 8.5, 'concreto', CON);

  // ---- brick piers
  const pilar = (x0, x1, z0, z1) => {
    caja(x0, x1, 0, 3.05, z0, z1, 'ladrillo', LAD);
    caja(x0 - 0.04, x1 + 0.04, 0.14, 0.34, z0 - 0.04, z1 + 0.04, 'ladrillo', LAD2);
  };
  pilar(2.4, 3.7, 0, 1.3);
  pilar(2.4, 3.7, 3.6, 4.8);
  pilar(2.4, 3.7, 7.1, 8.4);
  pilar(7.3, 8.3, 0, 1.0);
  pilar(14.2, 15.2, 0, 1.0);
  pilar(14.2, 15.2, 7.4, 8.4);

  // ---- guard booth
  caja(4.3, 8.3, 0, 3.05, 1.0, 8.0, 'ladrillo', LAD);
  caja(3.7, 7.3, 0, 0.95, 0.25, 1.0, 'concreto', PIE);
  caja(3.7, 7.3, 0.95, 1.03, 0.18, 1.0, 'concreto', CON);
  caja(3.7, 7.3, 2.75, 3.05, 0.25, 1.0, 'liso', MAD);
  ventana('frente', 4.4, 7.2, 1.03, 2.75, 1.0, {vidrio: VID, marco: NEG, nx: 4, ny: 2});
  // window bars in front of the glass
  for (let i = 0; i <= 12; i++) {
    const x = 3.8 + i * 0.28;
    caja(x, x + 0.03, 1.03, 2.75, 0.4, 0.43, 'metal', NEG);
  }
  caja(3.7, 7.3, 1.85, 1.89, 0.4, 0.43, 'metal', NEG);
  // left side, facing the driveway
  ventana('izq', 1.5, 3.3, 1.0, 2.6, 4.3, {vidrio: VID, marco: NEG, nx: 3, ny: 2});
  ventana('izq', 5.2, 6.2, 0.14, 2.5, 4.3, {vidrio: VID, marco: MAD, nx: 1, ny: 3});

  // ---- pedestrian entrance: recessed glazing behind an iron gate
  caja(8.3, 15.2, 0, 3.05, 2.6, 8.0, 'ladrillo', LAD);
  ventana('frente', 8.6, 10.9, 0.14, 2.6, 2.6, {vidrio: VID, marco: NEG, nx: 3, ny: 2});
  ventana('frente', 11.4, 14.0, 1.0, 2.6, 2.6, {vidrio: VID, marco: NEG, nx: 4, ny: 2});
  const reja = (x0, x1, y1, z, paso) => {
    const n = Math.round((x1 - x0) / paso);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.035) * i / n;
      caja(x, x + 0.035, 0.14, y1, z, z + 0.035, 'metal', NEG);
    }
    for (const y of [0.24, 1.2, y1 - 0.12])
      caja(x0, x1, y, y + 0.05, z, z + 0.045, 'metal', NEG);
  };
  reja(8.3, 11.0, 2.75, 0.55, 0.15);
  caja(9.6, 9.7, 0.14, 2.75, 0.5, 0.62, 'metal', NEG);
  caja(9.45, 9.6, 1.05, 1.3, 0.5, 0.62, 'metal', NEG);
  caja(11.0, 11.12, 0, 3.05, 0.5, 0.62, 'metal', NEG);
  caja(8.3, 14.2, 2.75, 3.05, 0.45, 0.7, 'liso', MAD);
  caja(11.12, 14.2, 0, 0.5, 0.4, 0.75, 'concreto', PIE);
  reja(11.12, 14.2, 2.75, 0.55, 0.17);

  // low railing by the corner pier
  baranda('frente', 3.7, 7.3, 0.14, 0.05, {alto: 1.05, color: NEG, cada: 0.15});

  // small blue sign and lanterns
  aviso('frente', 7.55, 8.05, 1.65, 1.9, -0.03, 'PORTERÍA', {fondo: 0x2c62a0, tinta: 0xffffff});
  caja(7.55, 8.05, 1.65, 1.9, -0.025, 0, 'metal', 0x2c62a0);
  const farol = x => {
    caja(x - 0.04, x + 0.04, 2.3, 2.36, -0.2, 0, 'metal', NEG);
    caja(x - 0.1, x + 0.1, 2.34, 2.66, -0.28, -0.08, 'vidrio', 0xd8d2b8);
    caja(x - 0.13, x + 0.13, 2.66, 2.73, -0.31, -0.05, 'metal', NEG);
    caja(x - 0.12, x + 0.12, 2.29, 2.35, -0.3, -0.06, 'metal', NEG);
  };
  farol(3.05); farol(7.8); farol(14.7);

  // ---- right and rear elevations
  ventana('der', 3.4, 4.8, 1.0, 2.5, 15.2, {vidrio: VID, marco: NEG, nx: 2, ny: 2});
  ventana('der', 5.6, 7.0, 1.0, 2.5, 15.2, {vidrio: VID, marco: NEG, nx: 2, ny: 2});
  ventana('fondo', 5.0, 7.4, 1.0, 2.5, 8.0, {vidrio: VID, marco: NEG, nx: 3, ny: 2});
  ventana('fondo', 8.9, 9.9, 0.14, 2.5, 8.0, {vidrio: VID, marco: MAD, nx: 1, ny: 3});
  ventana('fondo', 10.9, 13.6, 1.0, 2.5, 8.0, {vidrio: VID, marco: NEG, nx: 3, ny: 2});

  // ---- timber ring beams and ceiling
  caja(1.5, 15.7, 3.05, 3.35, 0.15, 0.45, 'liso', MAD2);
  caja(1.5, 15.7, 3.05, 3.35, 7.95, 8.25, 'liso', MAD2);
  caja(2.45, 15.15, 3.05, 3.15, 0.1, 8.3, 'liso', MAD);

  // ---- timber trusses (members in the z-y plane)
  const viga = (x0, x1, za, ya, zb, yb, g, col) => {
    const L = Math.sqrt((zb - za) * (zb - za) + (yb - ya) * (yb - ya));
    const nz = -(yb - ya) / L * g / 2, ny = (zb - za) / L * g / 2;
    const A = [za + nz, ya + ny], B = [zb + nz, yb + ny];
    const C = [zb - nz, yb - ny], D = [za - nz, ya - ny];
    const q = [A, B, C, D];
    for (const x of [x0, x1])
      cuad([x, A[1], A[0]], [x, B[1], B[0]], [x, C[1], C[0]], [x, D[1], D[0]], 'liso', col);
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([x0, a[1], a[0]], [x1, a[1], a[0]], [x1, b[1], b[0]], [x0, b[1], b[0]], 'liso', col);
    }
  };
  for (const x of [1.55, 3.0, 14.6, 15.45]) {
    const w = x + 0.18;
    caja(x, w, 3.12, 3.38, -0.4, 8.8, 'liso', MAD2);
    viga(x, w, -0.6, alt(-0.6) - 0.2, ZR, YR - 0.2, 0.2, MAD2);
    viga(x, w, 9.0, alt(9.0) - 0.2, ZR, YR - 0.2, 0.2, MAD2);
    caja(x, w, 3.3, YR - 0.15, ZR - 0.1, ZR + 0.1, 'liso', MAD2);
    viga(x, w, ZR, 3.4, 2.1, alt(2.1) - 0.2, 0.16, MAD2);
    viga(x, w, ZR, 3.4, 6.3, alt(6.3) - 0.2, 0.16, MAD2);
    caja(x, w, 3.3, alt(2.1) - 0.15, 2.02, 2.18, 'liso', MAD2);
    caja(x, w, 3.3, alt(6.3) - 0.15, 6.22, 6.38, 'liso', MAD2);
  }
  // recessed gable infill
  for (const x of [4.3, 14.3])
    cuad([x, 3.1, 0.2], [x, 3.1, 8.2], [x, YR - 0.12, ZR], [x, YR - 0.12, ZR], 'liso', MAD);

  // ---- green gable roof with thickness
  const T = 0.13;
  inclinado(RX0, RX1, YE, ZF, YR, ZR, 'liso', VER);
  inclinado(RX0, RX1, YE, ZB, YR, ZR, 'liso', VER);
  for (const z of [ZF, ZB]) {
    cuad([RX0, YE - T, z], [RX1, YE - T, z], [RX1, YR - T, ZR], [RX0, YR - T, ZR], 'liso', MAD);
    cuad([RX0, YE - T, z], [RX1, YE - T, z], [RX1, YE, z], [RX0, YE, z], 'liso', MAD2);
    for (const x of [RX0, RX1])
      cuad([x, YE - T, z], [x, YE, z], [x, YR, ZR], [x, YR - T, ZR], 'liso', MAD2);
  }
  // shingle courses
  for (let i = 1; i < 14; i++) {
    const t = i / 14, d = 0.045 / 5.1;
    const y0 = YE + (YR - YE) * t + 0.012, y1 = YE + (YR - YE) * (t + d) + 0.012;
    inclinado(RX0, RX1, y0, ZF + (ZR - ZF) * t, y1, ZF + (ZR - ZF) * (t + d), 'liso', VER2);
    inclinado(RX0, RX1, y0, ZB + (ZR - ZB) * t, y1, ZB + (ZR - ZB) * (t + d), 'liso', VER2);
  }
  caja(RX0, RX1, YR - 0.07, YR + 0.05, ZR - 0.13, ZR + 0.13, 'liso', VER2);
  // rafter tails under the eaves
  for (let i = 0; i < 18; i++) {
    const x = 1.9 + i * 0.78;
    viga(x, x + 0.09, -0.8, alt(-0.8) - 0.19, 0.4, alt(0.4) - 0.19, 0.12, MAD2);
    viga(x, x + 0.09, 9.2, alt(9.2) - 0.19, 8.0, alt(8.0) - 0.19, 0.12, MAD2);
  }

  // ---- rear garden enclosure: stone wall with iron railing
  caja(2.4, 2.7, 0, 0.9, 8.4, 16.9, 'concreto', PIE);
  caja(14.9, 15.2, 0, 0.9, 8.4, 16.9, 'concreto', PIE);
  caja(2.7, 14.9, 0, 0.9, 16.6, 16.9, 'concreto', PIE);
  baranda('izq', 8.4, 16.8, 0.9, 2.55, {alto: 1.5, color: NEG, cada: 0.2});
  baranda('der', 8.4, 16.8, 0.9, 15.05, {alto: 1.5, color: NEG, cada: 0.2});
  baranda('fondo', 2.5, 15.1, 0.9, 16.75, {alto: 1.5, color: NEG, cada: 0.2});

  // ---- tall freestanding brick slabs beside the gatehouse
  caja(13.3, 14.9, 0, 6.45, 13.2, 14.3, 'ladrillo', LAD);
  caja(13.25, 14.95, 6.45, 6.6, 13.15, 14.35, 'ladrillo', LAD2);
  caja(13.7, 14.9, 0, 5.6, 11.2, 12.1, 'ladrillo', LAD2);
  caja(13.65, 14.95, 5.6, 5.72, 11.15, 12.15, 'ladrillo', LAD);
}
