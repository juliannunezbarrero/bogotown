export const medidas = { ancho: 17.0, fondo: 27.8, alto: 18.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe3e5ea, W2 = 0xd8dae0, SOF = 0xb4b6bc, MARCO = 0x25221f, VID = 0x4b525b;
  const LAD = 0xa4573f, CON = 0xa8a294, NEG = 0x1b1a1a, GRIS = 0x8b8c8d;
  const Y0 = 4.0, YT = 15.55, H = 2.5, S0 = 5.55, HV = 1.4;
  const FZ = 0.3;                       // upper front wall plane
  const op = {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.06};

  // ---------- massing: upper floors ----------
  caja(0.2, 15.9, Y0, YT, FZ, 8.95, 'liso', W);
  caja(2.8, 15.9, Y0, YT, 8.95, 11.4, 'liso', W);
  caja(2.8, 15.7, Y0, YT, 11.4, 12.0, 'liso', W);
  caja(0.3, 15.7, Y0, YT, 12.0, 23.2, 'liso', W);
  caja(0.3, 12.2, 0, YT, 23.2, 27.6, 'liso', W);

  // ---------- massing: recessed ground floor ----------
  caja(0.2, 15.3, 0, Y0, 0.7, 8.95, 'liso', W);
  caja(2.8, 15.3, 0, Y0, 8.95, 12.2, 'liso', W);
  caja(0.3, 14.3, 0, Y0, 12.2, 16.0, 'liso', W);
  caja(0.3, 15.2, 0, Y0, 16.0, 23.2, 'liso', W);
  // soffits of the overhang
  cuad([0.2, Y0, FZ], [15.9, Y0, FZ], [15.9, Y0, 0.72], [0.2, Y0, 0.72], 'liso', SOF);
  cuad([15.2, Y0, 0.7], [15.9, Y0, 0.7], [15.9, Y0, 11.4], [15.2, Y0, 11.4], 'liso', SOF);
  cuad([14.2, Y0, 11.4], [15.7, Y0, 11.4], [15.7, Y0, 16.0], [14.2, Y0, 16.0], 'liso', SOF);
  cuad([15.1, Y0, 16.0], [15.7, Y0, 16.0], [15.7, Y0, 23.2], [15.1, Y0, 23.2], 'liso', SOF);

  // flared bracket at the street corner
  cuad([14.6, 3.0, 0.7], [15.3, 3.0, 0.7], [16.2, Y0, 0.05], [14.6, Y0, 0.05], 'liso', W);
  cuad([15.3, 3.0, 0.7], [15.3, 3.0, 1.2], [16.2, Y0, 1.2], [16.2, Y0, 0.05], 'liso', W);
  cuad([14.6, 3.0, 0.7], [14.6, Y0, 0.05], [14.6, Y0, 0.7], [14.6, 3.5, 0.7], 'liso', W2);
  cuad([15.3, 3.0, 1.2], [16.2, Y0, 1.2], [15.3, Y0, 1.2], [15.3, 3.5, 1.2], 'liso', W2);

  // ---------- projecting spandrels ----------
  // y ranges: below the 1st window row, between rows, and up to the parapet
  const tramos = [[Y0, S0]];
  for (let j = 0; j < 3; j++) tramos.push([S0 + HV + j * H, S0 + (j + 1) * H]);
  tramos.push([S0 + HV + 3 * H, YT + 0.05]);
  const antep = (x0, x1, z0, z1) => {
    for (const [a, b] of tramos) {
      caja(x0, x1, a, b, z0, z1, 'liso', W);
      cuad([x0, a, z0], [x1, a, z0], [x1, a, z1], [x0, a, z1], 'liso', SOF);
    }
  };
  // vertical mullion on a window
  const mont = (cara, a, y0, y1, p) => {
    if (cara === 'frente') caja(a - 0.04, a + 0.04, y0, y1, p - 0.05, p + 0.02, 'metal', MARCO);
    else caja(p - 0.02, p + 0.05, y0, y1, a - 0.04, a + 0.04, 'metal', MARCO);
  };

  // ---------- main facade ----------
  const colF = [
    [0.7, 2.9, [0.76]],
    [4.4, 8.4, [0.13, 0.86]],
    [9.8, 13.4, [0.13, 0.88]]
  ];
  for (const [a, b, ms] of colF) {
    antep(a - 0.2, b + 0.2, 0.04, FZ + 0.02);
    for (let j = 0; j < 4; j++) {
      const y = S0 + j * H;
      ventana('frente', a, b, y, y + HV, FZ, op);
      for (const m of ms) mont('frente', a + (b - a) * m, y, y + HV, FZ);
    }
  }
  // corner windows wrapping onto the side street
  antep(14.5, 16.2, 0.04, 1.6);
  for (let j = 0; j < 4; j++) {
    const y = S0 + j * H;
    ventana('frente', 14.7, 15.9, y, y + HV, FZ, op);
    mont('frente', 15.0, y, y + HV, FZ);
    ventana('der', FZ, 1.4, y, y + HV, 15.9, op);
    caja(15.86, 15.97, y, y + HV, 0.23, 0.34, 'metal', MARCO);
  }
  // ventilation grilles and downpipes
  for (let j = 0; j < 4; j++) pano('frente', 9.85, 10.05, S0 - 0.5 + j * H, S0 - 0.28 + j * H, 0.03, 'metal', 0x8d8c88);
  for (const x of [3.35, 4.05, 9.2]) caja(x, x + 0.06, Y0, YT, FZ - 0.06, FZ + 0.02, 'metal', 0xc9cbd0);
  // street name plate
  caja(15.0, 15.6, 4.55, 4.8, 0.0, 0.06, 'metal', 0x1f5a48);

  // ground floor windows, main facade
  const opB = {vidrio: 0x57524a, marco: MARCO, grosor: 0.08, saliente: 0.06};
  ventana('frente', 0.7, 2.9, 2.5, 3.85, 0.7, opB);
  mont('frente', 2.35, 2.5, 3.85, 0.7);
  ventana('frente', 4.4, 8.4, 2.5, 3.85, 0.7, opB);
  mont('frente', 4.95, 2.5, 3.85, 0.7);
  mont('frente', 7.8, 2.5, 3.85, 0.7);
  ventana('frente', 9.7, 14.3, 2.5, 3.85, 0.7, opB);
  mont('frente', 12.5, 2.5, 3.85, 0.7);
  mont('frente', 13.5, 2.5, 3.85, 0.7);
  // security bars
  for (let i = 1; i < 8; i++) {
    pano('frente', 0.7 + i * 0.275, 0.715 + i * 0.275, 2.55, 3.8, 0.67, 'metal', 0x8a7f6c);
    pano('frente', 4.4 + i * 0.5, 4.415 + i * 0.5, 2.55, 3.8, 0.67, 'metal', 0x8a7f6c);
    pano('frente', 9.7 + i * 0.575, 9.715 + i * 0.575, 2.55, 3.8, 0.67, 'metal', 0x8a7f6c);
  }
  pano('frente', 8.85, 9.15, 3.2, 3.55, 0.69, 'liso', 0xd9b53a);
  // dark waterproofing strip
  pano('frente', 0.2, 15.3, 1.6, 1.78, 0.68, 'liso', NEG);

  // ---------- right side (side street, entrance) ----------
  const colD = [
    [1.9, 4.0, 15.9, 16.2, [0.2]],
    [6.0, 10.2, 15.9, 16.1, [0.13, 0.72]],
    [12.7, 16.7, 15.7, 15.98, [0.14, 0.86]],
    [19.2, 23.2, 15.7, 15.88, [0.2, 0.75]]
  ];
  colD.forEach(([a, b, p, q, ms], k) => {
    if (k === 3) antep(p - 0.02, q, a - 0.2, 23.4);
    else antep(p - 0.02, q, a - 0.2, b + 0.2);
    for (let j = 0; j < 4; j++) {
      const y = S0 + j * H;
      ventana('der', a, b, y, y + HV, p, op);
      for (const m of ms) mont('der', a + (b - a) * m, y, y + HV, p);
    }
  });
  // ground floor windows, side street
  ventana('der', 1.4, 3.6, 2.5, 3.85, 15.3, opB);
  mont('der', 3.1, 2.5, 3.85, 15.3);
  ventana('der', 5.5, 10.7, 2.5, 3.85, 15.3, opB);
  for (const z of [6.3, 8.6, 9.9]) mont('der', z, 2.5, 3.85, 15.3);
  ventana('der', 17.3, 20.6, 2.4, 3.85, 15.2, opB);
  mont('der', 18.0, 2.4, 3.85, 15.2);
  mont('der', 19.9, 2.4, 3.85, 15.2);
  ventana('der', 21.6, 22.8, 2.4, 3.85, 15.2, opB);
  pano('der', 0.7, 12.2, 1.6, 1.78, 15.32, 'liso', NEG);
  pano('der', 16.0, 23.2, 1.6, 1.78, 15.22, 'liso', NEG);

  // entrance: steps, dark glazed doors, canopy
  for (let i = 0; i < 6; i++) caja(14.2, 16.0 - i * 0.24, i * 0.2, (i + 1) * 0.2, 12.2, 16.0, 'ladrillo', 0x94503c);
  ventana('der', 12.5, 15.7, 1.2, 3.6, 14.3, {vidrio: 0x37302b, marco: 0x2a1d17, grosor: 0.1, saliente: 0.06, nx: 4, ny: 1});
  caja(14.36, 14.42, 2.1, 2.6, 14.05, 14.09, 'metal', 0xb9a36a);
  caja(14.2, 15.98, 3.65, 4.02, 12.0, 16.4, 'concreto', 0x8c8778);
  cuad([14.2, 3.65, 12.0], [15.98, 3.65, 12.0], [15.98, 3.65, 16.4], [14.2, 3.65, 16.4], 'concreto', 0x79756a);
  baranda('der', 16.1, 19.0, 1.6, 15.8, {alto: 0.8, color: 0xb8bcc0, cada: 0.35});

  // ---------- brick semi-basement plinth ----------
  caja(0.05, 16.2, 0, 1.6, -1.3, 0.75, 'ladrillo', LAD);
  caja(15.2, 16.15, 0, 1.6, 0.75, 11.0, 'ladrillo', LAD);
  caja(15.2, 16.0, 0, 1.6, 11.0, 12.2, 'ladrillo', LAD);
  caja(15.1, 15.9, 0, 1.6, 16.0, 23.2, 'ladrillo', LAD);
  techo(0.1, 16.1, -1.15, 0.7, 1.615, 'concreto', 0x9a8b75);
  techo(15.3, 16.05, 0.7, 11.0, 1.615, 'concreto', 0x9a8b75);
  techo(15.2, 15.85, 16.0, 23.2, 1.615, 'concreto', 0x9a8b75);
  // concrete band
  caja(0.05, 16.24, 0.95, 1.1, -1.37, -1.28, 'concreto', CON);
  caja(16.1, 16.22, 0.95, 1.1, -1.3, 11.0, 'concreto', CON);
  // ventilation slots
  for (let i = 0; i < 5; i++) {
    const a = 0.5 + i * 3.15;
    pano('frente', a, a + 2.6, 0.7, 0.88, -1.31, 'liso', NEG);
    pano('frente', a, a + 2.6, 0.36, 0.52, -1.31, 'liso', NEG);
  }
  for (let i = 0; i < 4; i++) {
    const a = -0.9 + i * 3.0;
    pano('der', a, a + 2.4, 0.7, 0.88, i ? 16.16 : 16.21, 'liso', NEG);
    pano('der', a, a + 2.4, 0.36, 0.52, i ? 16.16 : 16.21, 'liso', NEG);
  }
  for (let i = 0; i < 2; i++) pano('der', 16.6 + i * 3.3, 19.2 + i * 3.3, 0.7, 0.88, 15.91, 'liso', NEG);

  // ---------- rear corner and back ----------
  antep(14.0, 15.88, 23.18, 23.4);
  for (let j = 0; j < 4; j++) {
    const y = S0 + j * H;
    ventana('fondo', 14.2, 15.7, y, y + HV, 23.2, op);
    ventana('der', 24.4, 26.6, y, y + HV, 12.2, op);
    ventana('fondo', 1.4, 4.4, y, y + HV, 27.6, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 5.6, 7.0, y, y + HV, 27.6, op);
    ventana('fondo', 8.2, 11.2, y, y + HV, 27.6, {vidrio: VID, marco: MARCO, nx: 3});
    // light well on the left party wall
    ventana('izq', 9.6, 11.3, y, y + HV, 2.8, op);
  }
  ventana('fondo', 1.4, 4.4, 1.9, 3.4, 27.6, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 8.2, 11.2, 1.9, 3.4, 27.6, {vidrio: VID, marco: MARCO, nx: 3});
  caja(5.75, 6.85, 0, 2.3, 27.55, 27.66, 'metal', 0x4a4643);

  // ---------- roof ----------
  techo(0.25, 15.85, 0.35, 8.95, YT + 0.01, 'concreto', GRIS);
  techo(2.85, 15.65, 8.95, 12.0, YT + 0.01, 'concreto', GRIS);
  techo(0.35, 15.65, 12.0, 23.15, YT + 0.01, 'concreto', GRIS);
  techo(0.35, 12.15, 23.15, 27.55, YT + 0.01, 'concreto', GRIS);

  // glazed crown around the street corner
  const G = 0x8f9aa3, FR = 0x4b4640, C1 = 16.75;
  caja(9.2, 15.75, YT, C1, 0.45, 4.6, 'vidrio', G);
  caja(11.6, 15.75, YT, C1, 4.6, 14.2, 'vidrio', G);
  caja(9.05, 15.95, C1, C1 + 0.12, 0.3, 4.75, 'metal', FR);
  caja(11.45, 15.95, C1, C1 + 0.12, 4.75, 11.3, 'metal', FR);
  caja(11.45, 15.85, C1, C1 + 0.12, 11.3, 14.35, 'metal', FR);
  caja(9.2, 15.8, YT, YT + 0.1, 0.39, 0.46, 'metal', FR);
  caja(9.2, 15.8, 16.3, 16.36, 0.39, 0.46, 'metal', FR);
  caja(15.74, 15.81, YT, YT + 0.1, 0.4, 14.2, 'metal', FR);
  caja(15.74, 15.81, 16.3, 16.36, 0.4, 14.2, 'metal', FR);
  for (let i = 0; i <= 8; i++) {
    const x = 9.2 + i * 0.8125;
    caja(x - 0.03, x + 0.03, YT, C1, 0.38, 0.47, 'metal', FR);
  }
  for (let i = 0; i <= 16; i++) {
    const z = 0.45 + i * 0.856;
    caja(15.73, 15.82, YT, C1, z - 0.03, z + 0.03, 'metal', FR);
  }
  // raking struts seen through the glazing
  for (let i = 0; i < 8; i++) {
    const x = 9.25 + i * 0.8125;
    cuad([x, 16.3, 0.43], [x + 0.05, 16.3, 0.43], [x + 0.72, C1, 0.43], [x + 0.67, C1, 0.43], 'metal', FR);
  }

  // slanted glass pergola over the central bay
  caja(4.0, 9.2, YT, 16.7, 1.9, 4.6, 'liso', 0x9a8478);
  inclinado(4.0, 9.1, YT + 0.1, 0.45, 16.75, 1.95, 'vidrio', 0xa9b4bb);
  for (let i = 0; i <= 8; i++) {
    const x = 4.0 + i * 0.63;
    cuad([x, YT + 0.12, 0.42], [x + 0.06, YT + 0.12, 0.42], [x + 0.06, 16.78, 1.93], [x, 16.78, 1.93], 'metal', FR);
  }
  for (let i = 0; i < 4; i++) ventana('frente', 4.3 + i * 1.2, 5.2 + i * 1.2, 15.75, 16.45, 1.9, op);
  caja(3.9, 9.2, 16.7, 16.8, 1.85, 4.7, 'metal', FR);

  // dark-roofed attic at the left end
  caja(0.35, 4.0, YT, 16.6, 0.7, 4.6, 'liso', 0x8b8580);
  ventana('frente', 0.6, 3.8, 15.7, 16.4, 0.7, {vidrio: 0x7d8288, marco: MARCO, nx: 4});
  caja(0.22, 4.05, 16.6, 16.78, 0.4, 4.7, 'metal', 0x2c2c31);

  // plain white attic toward the rear of the side street
  caja(11.6, 15.7, YT, 16.6, 14.2, 18.9, 'liso', W);
  ventana('der', 15.0, 17.6, 15.75, 16.4, 15.7, {vidrio: 0x7f8a92, marco: FR, nx: 3});

  // small glazed penthouse at the far corner
  caja(12.7, 15.4, YT, 16.95, 19.4, 22.8, 'vidrio', G);
  for (let i = 0; i <= 4; i++) {
    const z = 19.4 + i * 0.85;
    caja(15.37, 15.46, YT, 16.95, z - 0.035, z + 0.035, 'metal', 0x2f2a28);
  }
  for (let i = 0; i <= 3; i++) {
    const x = 12.7 + i * 0.9;
    caja(x - 0.035, x + 0.035, YT, 16.95, 22.77, 22.86, 'metal', 0x2f2a28);
    caja(x - 0.035, x + 0.035, YT, 16.95, 19.34, 19.43, 'metal', 0x2f2a28);
  }
  caja(15.38, 15.46, 16.4, 16.46, 19.4, 22.8, 'metal', 0x2f2a28);
  caja(12.5, 15.65, 16.95, 17.08, 19.2, 23.0, 'metal', 0x3a302b);

  // stair and lift core
  caja(5.2, 9.0, YT, 17.8, 11.5, 16.5, 'liso', W2);
  caja(5.1, 9.1, 17.8, 17.95, 11.4, 16.6, 'concreto', GRIS);
  caja(8.98, 9.05, YT, 17.5, 13.2, 14.1, 'metal', 0x5a5a5c);

  // rear and party-wall parapets
  caja(0.3, 12.2, YT, 16.1, 27.42, 27.6, 'liso', W);
  caja(0.3, 0.48, YT, 16.1, 12.0, 27.6, 'liso', W);
  caja(12.02, 12.2, YT, 16.1, 23.2, 27.6, 'liso', W);
  caja(0.2, 0.38, YT, 16.1, 4.6, 8.95, 'liso', W);
}
