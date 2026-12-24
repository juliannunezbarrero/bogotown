export const medidas = { ancho: 12.0, fondo: 36.6, alto: 22.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8714f, LAD2 = 0x98644a, CREMA = 0xe3dcbd, CREMA2 = 0xd6cda9;
  const REM = 0x77736a, MARCO = 0x23302d, GRIS = 0x6d6b68, NEGRO = 0x1c1e1f;
  const VID = 0x8fa3a8, VOSC = 0x35464f, VCLARO = 0xb4bfbf;
  const F0 = 3.0, H = 2.75, TOP = 19.5, PAR = 20.4;
  const XT = 3.4, XM = 7.0, XD = 11.2;
  const f = i => F0 + H * i;
  // underside of overhangs
  const bajo = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- TOWER: MASSING ----------
  caja(XT, XD, 0, F0, 2.5, 13, 'ladrillo', LAD);
  caja(XT, XM, F0, TOP, 0.7, 13, 'liso', CREMA);
  caja(XM, XD, F0, TOP, 0, 13, 'ladrillo', LAD);
  // cream rear section, stepping out to the right
  caja(XT, 11.55, 0, TOP + 0.6, 13, 18, 'liso', CREMA);
  caja(XT, 11.9, 0, TOP + 0.6, 18, 24, 'liso', CREMA);
  // rear brick body and low garage
  caja(XT, XD, 0, TOP, 24, 30, 'ladrillo', LAD);
  caja(0, 11.9, 0, 3.2, 30, 36.5, 'ladrillo', LAD2);
  techo(0.1, 11.8, 30.1, 36.4, 3.22, 'concreto', GRIS);

  // ---------- FIRST UPPER FLOOR: full-width dark window ----------
  caja(XT, XM, F0, f(1), 0, 0.7, 'ladrillo', LAD);
  caja(XT, XD + 0.15, F0, F0 + 0.68, -0.2, 1.5, 'ladrillo', LAD);
  bajo(XT, XD + 0.15, -0.2, 2.5, F0 - 0.01, 'liso', 0xcfc8b2);
  ventana('frente', 3.85, 7.45, 3.75, 5.6, 0, {vidrio: VOSC, marco: MARCO, grosor: 0.1, nx: 2});
  ventana('frente', 7.45, 11.17, 3.75, 5.6, 0, {vidrio: VOSC, marco: MARCO, grosor: 0.1, nx: 2});
  caja(3.9, 11.15, 4.2, 4.28, -0.05, 0, 'metal', MARCO);
  ventana('der', 0.05, 1.45, 3.75, 5.6, XD, {vidrio: VOSC, marco: MARCO, grosor: 0.1});

  // ---------- TYPICAL FLOORS ----------
  for (let i = 1; i <= 5; i++) {
    const y = f(i);
    // cream balcony parapet with dark coping, window set back behind it
    caja(XT - 0.08, XM, y, y + 1.15, -0.15, 0.7, 'liso', CREMA);
    bajo(XT - 0.08, XM, -0.15, 0.7, y - 0.005, 'liso', CREMA2);
    caja(XT - 0.12, XM + 0.03, y + 1.15, y + 1.23, -0.2, 0.7, 'concreto', REM);
    ventana('frente', 3.75, 6.75, y + 1.25, y + 2.3, 0.7, {vidrio: i === 1 ? VCLARO : VID, marco: MARCO, nx: 4});
    // brick spandrel wrapping the corner
    caja(XM, XD + 0.15, y - 0.1, y + 0.65, -0.2, 1.5, 'ladrillo', LAD);
    bajo(XM, XD + 0.15, -0.2, 1.5, y - 0.105, 'ladrillo', LAD2);
    caja(XM + 0.4, XD + 0.17, y + 0.65, y + 0.71, -0.22, 1.5, 'ladrillo', LAD2);
    // wide corner window
    const g = i === 1 ? VCLARO : (i === 5 ? 0x64747a : 0x9fb0b2);
    ventana('frente', 7.5, 9.95, y + 0.73, y + 2.6, 0, {vidrio: g, marco: MARCO, grosor: 0.08});
    ventana('frente', 9.95, 11.17, y + 0.73, y + 2.6, 0, {vidrio: VCLARO, marco: MARCO, grosor: 0.05});
    caja(7.55, 11.15, y + 1.1, y + 1.17, -0.05, 0, 'metal', MARCO);
    caja(7.75, 7.81, y + 0.78, y + 2.55, -0.05, 0, 'metal', MARCO);
    ventana('der', 0.05, 1.45, y + 0.73, y + 2.6, XD, {vidrio: g, marco: MARCO, grosor: 0.08, nx: 2});
    caja(XD, XD + 0.05, y + 1.1, y + 1.17, 0.1, 1.4, 'metal', MARCO);
  }

  // ---------- TOP: brick crown, parapets, roof ----------
  caja(XT - 0.08, XD + 0.15, f(5) + 2.62, PAR, -0.2, 0.12, 'ladrillo', LAD);
  caja(XT, XM, f(5) + 2.62, TOP, 0.1, 0.72, 'ladrillo', LAD);
  bajo(XT - 0.08, XD + 0.15, -0.2, 0.7, f(5) + 2.615, 'liso', CREMA2);
  caja(XD - 0.1, XD + 0.15, f(5) + 2.62, PAR, 0.12, 1.5, 'ladrillo', LAD);
  caja(XD - 0.25, XD, TOP, PAR, 1.5, 13, 'ladrillo', LAD);
  caja(XT, XT + 0.25, TOP, PAR, 0.12, 13, 'ladrillo', LAD);
  caja(XT - 0.1, XD + 0.18, PAR, PAR + 0.07, -0.23, 0.15, 'concreto', REM);
  caja(XD - 0.28, XD + 0.04, PAR, PAR + 0.07, 0.15, 13, 'concreto', REM);
  caja(XT - 0.03, XT + 0.28, PAR, PAR + 0.07, 0.15, 13, 'concreto', REM);
  techo(XT + 0.2, XD - 0.2, 0.1, 13, TOP + 0.02, 'concreto', GRIS);
  techo(XT + 0.05, 11.5, 13.05, 23.95, TOP + 0.62, 'concreto', GRIS);
  caja(11.35, 11.6, TOP + 0.6, PAR + 0.25, 13, 18, 'liso', CREMA);
  caja(11.65, 11.93, TOP + 0.6, PAR + 0.25, 18, 24, 'liso', CREMA);
  caja(XD - 0.25, 11.6, TOP + 0.6, PAR + 0.25, 12.95, 13.2, 'liso', CREMA);
  techo(XT + 0.1, XD - 0.1, 24.1, 29.9, TOP + 0.02, 'concreto', GRIS);
  caja(XT, XD, TOP, PAR, 29.75, 30, 'ladrillo', LAD);
  caja(XT, XT + 0.25, TOP, PAR, 24, 29.75, 'ladrillo', LAD);
  caja(XD - 0.25, XD, TOP, PAR, 24, 29.75, 'ladrillo', LAD);
  // stair and lift core
  caja(7.2, 10.9, TOP + 0.5, 22.0, 20, 25, 'ladrillo', LAD2);
  techo(7.25, 10.85, 20.05, 24.95, 22.02, 'concreto', GRIS);

  // ---------- CHIMNEY next to the corner window ----------
  caja(10.2, XD + 0.18, F0, 21.9, 1.5, 3.1, 'ladrillo', LAD);
  bajo(XD, XD + 0.18, 1.5, 3.1, F0 - 0.005, 'ladrillo', LAD2);
  caja(10.12, XD + 0.26, 21.45, 21.6, 1.42, 3.18, 'ladrillo', LAD2);
  caja(10.15, XD + 0.23, 21.9, 22.05, 1.45, 3.15, 'concreto', 0x6a5247);

  // ---------- RIGHT SIDE ----------
  for (let i = 0; i <= 5; i++) {
    const y = f(i);
    ventana('der', 6.6, 7.6, y + 0.75, y + 2.15, XD, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 9.6, 10.6, y + 0.65, y + 2.15, XD, {vidrio: VID, marco: MARCO, nx: 2});
    caja(XD, XD + 0.1, y + 0.65, y + 0.74, 6.5, 7.7, 'ladrillo', LAD2);
    caja(XD, XD + 0.1, y + 0.55, y + 0.64, 9.5, 10.7, 'ladrillo', LAD2);
    // glazed corner bays of the cream section
    caja(XD, 11.75, y + 0.9, y + 0.98, 12.85, 15.3, 'concreto', REM);
    ventana('frente', XD + 0.02, 11.54, y + 1.0, y + 2.3, 13, {vidrio: VOSC, marco: MARCO, grosor: 0.05});
    ventana('der', 13.03, 15.2, y + 1.0, y + 2.3, 11.55, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 11.57, 11.89, y + 1.0, y + 2.3, 18, {vidrio: VOSC, marco: MARCO, grosor: 0.05});
    ventana('der', 18.03, 20.4, y + 1.0, y + 2.3, 11.9, {vidrio: VCLARO, marco: MARCO, nx: 3});
    ventana('der', 21.6, 23.0, y + 1.0, y + 2.3, 11.9, {vidrio: VID, marco: MARCO, nx: 2});
    pano('der', 13.0, 18, y - 0.03, y + 0.03, 11.56, 'liso', 0xb9b08f);
    pano('der', 18.0, 24, y - 0.03, y + 0.03, 11.91, 'liso', 0xb9b08f);
    ventana('der', 26, 27.4, y + 0.9, y + 2.2, XD, {vidrio: VID, marco: MARCO, nx: 2});
  }
  // ground level: corner pier, openings and stepped base with louvres
  caja(10.8, XD, 0, F0, 0, 2.5, 'ladrillo', LAD);
  pano('der', 0.9, 1.7, 2.0, 2.75, XD + 0.015, 'liso', NEGRO);
  pano('der', 4.2, 6.6, 2.15, 2.85, XD + 0.015, 'liso', NEGRO);
  caja(XD, 11.9, 0, 1.45, 0.4, 9.5, 'ladrillo', LAD);
  caja(XD, 11.94, 1.45, 1.53, 0.36, 9.54, 'ladrillo', LAD2);
  caja(XD, 11.55, 1.53, 2.05, 2.2, 9.5, 'ladrillo', LAD);
  caja(XD, 11.58, 2.05, 2.12, 2.17, 9.53, 'ladrillo', LAD2);
  const lou = [[2.4, 5.6], [6.1, 8.7]];
  for (const [a, b] of lou) {
    pano('der', a, b, 0.2, 1.25, 11.91, 'metal', NEGRO);
    for (let k = 0; k < 7; k++)
      caja(11.9, 11.95, 0.24 + k * 0.15, 0.29 + k * 0.15, a, b, 'metal', 0x303234);
  }

  // ---------- RECESSED GROUND FLOOR AND ENTRANCE ----------
  pano('frente', XT, 10.8, 0, F0, 2.48, 'liso', CREMA2);
  caja(XT, 4.0, 0, F0, -0.15, 0.55, 'ladrillo', LAD);
  caja(4.0, 7.9, 0, 0.5, -0.05, 0.2, 'ladrillo', LAD);
  caja(4.0, 7.9, 0.5, 0.56, -0.08, 0.23, 'ladrillo', LAD2);
  caja(4.0, 7.65, 0, 0.35, 0.2, 2.48, 'liso', 0x4b3d2e);
  caja(7.65, 7.9, 0, 0.9, 0.2, 2.48, 'ladrillo', LAD);
  ventana('frente', 4.6, 6.6, 1.55, 2.45, 2.48, {vidrio: VOSC, marco: MARCO, nx: 2});
  for (let k = 1; k < 13; k++) {
    const x = 4.6 + k * 2.0 / 13;
    caja(x - 0.012, x + 0.012, 1.55, 2.45, 2.4, 2.48, 'metal', NEGRO);
  }
  // steps and landing
  caja(7.9, 10.8, 0, 0.15, 0.3, 2.48, 'concreto', 0x4c4e50);
  caja(7.9, 10.8, 0.15, 0.3, 0.65, 2.48, 'concreto', 0x55575a);
  caja(7.9, 10.8, 0.3, 0.45, 1.0, 2.48, 'concreto', 0x5e6062);
  ventana('frente', 7.95, 9.3, 0.45, 2.75, 2.48, {vidrio: VOSC, marco: MARCO});
  ventana('frente', 9.3, 10.35, 0.45, 2.75, 2.48, {vidrio: 0x4b4a42, marco: 0x4a3426, grosor: 0.09, nx: 2});
  caja(9.78, 9.82, 1.2, 1.8, 2.36, 2.48, 'metal', 0xb09a62);
  caja(10.35, 10.8, 0.45, F0, 2.2, 2.5, 'ladrillo', LAD);
  aviso('frente', 8.15, 9.1, 1.95, 2.25, 2.38, 'EDIFICIO', {fondo: 0x2b3233, tinta: 0xe8e4d6});
  caja(8.15, 9.1, 1.95, 2.25, 2.39, 2.48, 'metal', 0x2b3233);

  // ---------- LEFT TWO-STOREY ANNEX ----------
  caja(0.1, XT, 0, F0, 1.7, 13, 'ladrillo', LAD);
  caja(0.1, XT, F0, 6.1, 0.55, 13, 'liso', CREMA);
  caja(0.1, 0.4, 0, F0, 0.2, 1.7, 'ladrillo', LAD2);
  bajo(0, XT, -0.35, 1.7, F0 - 0.01, 'liso', CREMA2);
  pano('frente', 0.4, XT, 0, F0, 1.68, 'liso', CREMA2);
  caja(0, XT, F0, 4.3, -0.35, 0.55, 'liso', CREMA);
  caja(0, XT, 4.3, 4.38, -0.4, 0.55, 'concreto', REM);
  caja(0.1, 0.4, 4.38, 6.1, -0.05, 0.55, 'liso', CREMA);
  caja(3.1, XT, 4.38, 6.1, -0.05, 0.55, 'liso', CREMA);
  caja(0.4, 3.1, 5.55, 6.1, -0.05, 0.55, 'liso', CREMA);
  bajo(0.4, 3.1, -0.05, 0.55, 5.545, 'liso', CREMA2);
  caja(0.05, XT, 6.1, 6.2, -0.1, 13, 'concreto', REM);
  techo(0.2, XT, 0.1, 12.9, 6.22, 'concreto', GRIS);
  ventana('frente', 0.45, 3.05, 4.4, 5.53, 0.55, {vidrio: VOSC, marco: MARCO, nx: 4});
  // diamond security grille
  for (let k = 0; k < 6; k++) {
    const x = 0.55 + k * 0.4;
    cuad([x, 4.45, 0.47], [x + 0.02, 4.45, 0.47], [x + 0.42, 5.5, 0.47], [x + 0.4, 5.5, 0.47], 'metal', 0x8b8d88);
    cuad([x + 0.4, 4.45, 0.47], [x + 0.42, 4.45, 0.47], [x + 0.02, 5.5, 0.47], [x, 5.5, 0.47], 'metal', 0x8b8d88);
  }
  ventana('frente', 0.95, 3.3, 0.4, 2.6, 1.68, {vidrio: VOSC, marco: MARCO, nx: 4});
  for (let k = 1; k < 15; k++) {
    const x = 0.95 + k * 2.35 / 15;
    caja(x - 0.012, x + 0.012, 0.4, 2.6, 1.6, 1.68, 'metal', NEGRO);
  }
  caja(0.4, XT, 0, 0.45, 0, 0.22, 'ladrillo', LAD);
  caja(0.4, XT, 0, 0.3, 0.22, 1.68, 'liso', 0x4b3d2e);

  // ---------- LEFT SIDE AND BACK (inferred) ----------
  for (let i = 0; i <= 5; i++) {
    const y = f(i);
    if (i >= 2) ventana('izq', 6.5, 7.6, y + 1.0, y + 2.2, XT, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 15, 17, y + 1.0, y + 2.3, XT, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 20, 22, y + 1.0, y + 2.3, XT, {vidrio: VID, marco: MARCO, nx: 2});
    pano('izq', 13, 24, y - 0.03, y + 0.03, XT - 0.01, 'liso', 0xb9b08f);
    ventana('fondo', 4.1, 6.7, y + 0.8, y + 2.3, 30, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 7.9, 10.5, y + 0.8, y + 2.3, 30, {vidrio: VID, marco: MARCO, nx: 3});
  }
  ventana('fondo', 2, 4.5, 1.2, 2.4, 36.5, {vidrio: VOSC, marco: MARCO, nx: 3});
  ventana('fondo', 7.5, 10, 1.2, 2.4, 36.5, {vidrio: VOSC, marco: MARCO, nx: 3});
}
