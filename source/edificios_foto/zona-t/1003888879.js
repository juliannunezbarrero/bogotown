export const medidas = { ancho: 10.5, fondo: 30.4, alto: 22 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa5644c, LAD2 = 0x8f533f, CON = 0x9f978a, CON2 = 0x857e73;
  const VID = 0x5f6f78, VCL = 0xa9b3b3, MAR = 0xb9b7b0, OSC = 0x2b2a2a, BLA = 0xd6d4cd;
  const N = 6, Y0 = 3.0, H = 2.75, YT = Y0 + N * H; // 19.5
  const YB = 2.9;

  // ---------- Main volumes ----------
  caja(0, 8.2, YB, YT, 0.35, 3.6, 'ladrillo', LAD);
  caja(0, 10.0, YB, YT, 3.6, 17, 'ladrillo', LAD);
  caja(0, 4.6, 0, YB, 5.5, 17, 'liso', BLA);
  caja(4.6, 10.0, 0, YB, 3.6, 17, 'ladrillo', LAD);
  caja(0, 8.6, 0, YT, 17, 20, 'ladrillo', LAD);
  caja(0, 10.4, 0, YT, 20, 30.3, 'ladrillo', LAD);

  // Carport soffit and party wall
  cuad([0, 2.88, 0.02], [8.2, 2.88, 0.02], [8.2, 2.88, 5.5], [0, 2.88, 5.5], 'concreto', CON2);
  caja(0, 0.3, 0, YB, 0.6, 5.5, 'ladrillo', LAD);

  // ---------- Front brick piers, rising above the roof ----------
  caja(0, 0.7, 0, 20.9, 0, 0.9, 'ladrillo', LAD);
  caja(4.1, 5.4, YB, 20.9, 0, 0.9, 'ladrillo', LAD);
  caja(6.6, 8.2, YB, 20.9, 0, 0.9, 'ladrillo', LAD);
  // ground floor columns
  caja(4.35, 5.15, 0, YB, 0.05, 0.95, 'ladrillo', LAD);
  caja(7.5, 8.2, 0, YB, 0.05, 0.95, 'ladrillo', LAD);
  // brick apron carrying the sign
  caja(5.4, 6.6, YB, 4.1, 0, 0.4, 'ladrillo', LAD);
  caja(5.35, 6.65, 4.1, 4.2, -0.05, 0.4, 'ladrillo', LAD2);

  // ---------- Front windows ----------
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H;
    const b0 = k === 0 ? YB : y - 0.05;
    // wide living room bay
    caja(0.7, 4.1, b0, y + 0.65, 0.1, 0.4, 'concreto', CON);
    ventana('frente', 0.72, 4.08, y + 0.65, y + H - 0.05, 0.33,
      {vidrio: VID, marco: MAR, nx: 2, ny: 1, grosor: 0.08});
    if (k === 3 || k === 0) {
      pano('frente', 0.82, 2.33, y + (k === 0 ? 2.3 : 0.75), y + H - 0.14, 0.3, 'liso', 0xc9c8c0);
    }
    // narrow bay
    if (k > 0) caja(5.4, 6.6, y - 0.05, y + 0.65, 0.1, 0.4, 'concreto', CON);
    ventana('frente', 5.42, 6.58, k === 0 ? 4.2 : y + 0.65, y + H - 0.05, 0.33,
      {vidrio: VID, marco: MAR, grosor: 0.08});
  }
  // concrete crown between piers
  caja(0.7, 4.1, YT - 0.05, 20.15, 0.1, 0.6, 'concreto', CON);
  caja(5.4, 6.6, YT - 0.05, 20.15, 0.1, 0.6, 'concreto', CON);

  // ---------- Signs ----------
  aviso('frente', 6.75, 8.05, 3.72, 3.98, -0.02, 'EDIFICIO', {fondo: LAD, tinta: 0x2a1d18});
  aviso('frente', 6.75, 8.05, 3.44, 3.7, -0.02, 'PARQUE 81', {fondo: LAD, tinta: 0x2a1d18});
  aviso('frente', 6.75, 8.05, 3.22, 3.4, -0.02, 'CALLE 81 No 8 - 99', {fondo: LAD, tinta: 0x2a1d18});
  aviso('frente', 4.2, 4.65, 3.0, 3.24, -0.02, '81', {fondo: 0x1f7a4a, tinta: 0xffffff});

  // ---------- Ground floor ----------
  // carport back wall: brown timber gate beside the white wall
  pano('frente', 0.4, 1.7, 0, 2.5, 5.46, 'liso', 0x6e4030);
  for (let i = 0; i < 8; i++) {
    caja(0.4, 1.7, 0.15 + i * 0.3, 0.2 + i * 0.3, 5.41, 5.5, 'liso', 0x54301f);
  }
  // lobby entrance, deeply recessed
  pano('frente', 4.9, 8.0, 0, 2.75, 3.57, 'liso', OSC);
  ventana('frente', 5.0, 6.0, 0.1, 2.6, 3.54, {vidrio: 0x36403f, marco: 0x3a3029});
  ventana('frente', 6.0, 7.9, 0.1, 2.6, 3.54, {vidrio: 0x36403f, marco: 0x3a3029, nx: 2});
  caja(4.9, 8.0, 0, 0.12, 2.6, 3.6, 'concreto', CON2);
  // louvred garage gate on the right wing
  pano('frente', 8.25, 9.85, 0.05, 2.65, 3.56, 'metal', 0x77766f);
  for (let i = 0; i < 14; i++) {
    const y = 0.1 + i * 0.18;
    caja(8.25, 9.85, y, y + 0.11, 3.48, 3.6, 'metal', 0xd0cec5);
  }
  caja(8.2, 8.28, 0, 2.7, 3.45, 3.6, 'metal', 0xc4c2b9);
  caja(9.82, 9.9, 0, 2.7, 3.45, 3.6, 'metal', 0xc4c2b9);

  // low brick ramp wall and planter by the entrance
  caja(4.6, 4.85, 0, 0.75, -1.4, 0.1, 'ladrillo', LAD);
  caja(4.55, 4.9, 0.75, 0.82, -1.42, 0.1, 'ladrillo', LAD2);
  caja(5.6, 8.2, 0, 0.55, -1.2, 0.1, 'ladrillo', LAD);
  techo(5.75, 8.05, -1.05, 0.0, 0.57, 'liso', 0x4c6233);

  // ---------- Right wing: projecting corner windows ----------
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H;
    pano('frente', 8.2, 8.8, y + 0.6, y + H - 0.1, 3.57, 'concreto', CON2);
    caja(8.2, 10.15, y - 0.1, y + 0.6, 3.15, 4.7, 'concreto', CON);
    caja(8.8, 10.05, y + 0.6, y + H - 0.1, 3.3, 4.6, 'concreto', CON2);
    ventana('frente', 8.82, 10.05, y + 0.6, y + H - 0.12, 3.29,
      {vidrio: k < 2 ? VCL : VID, marco: MAR, nx: 2});
    ventana('der', 3.32, 4.58, y + 0.6, y + H - 0.12, 10.06,
      {vidrio: VID, marco: MAR});
    if (k === 0) {
      for (let i = 1; i < 8; i++) {
        const x = 8.85 + i * 0.145;
        caja(x, x + 0.025, y + 0.62, y + H - 0.14, 3.2, 3.3, 'metal', 0xe0ded6);
      }
    }
  }
  caja(8.2, 10.15, YT - 0.1, YT + 0.35, 3.15, 4.7, 'concreto', CON);

  // ---------- Right side ----------
  // continuous vertical slot
  pano('der', 7.4, 8.2, 3.2, YT - 0.3, 10.02, 'concreto', CON2);
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H;
    ventana('der', 7.48, 8.12, y + 0.7, y + 2.5, 10.03, {vidrio: 0x46545b, marco: 0x77736b});
    ventana('der', 10.8, 11.7, y + 0.9, y + 2.3, 10.01, {vidrio: VID, marco: MAR});
    ventana('der', 12.4, 13.3, y + 0.9, y + 2.3, 10.01, {vidrio: VID, marco: MAR});
    // light court and the front-facing windows of the rear block
    caja(8.6, 10.4, y - 0.1, y + 0.6, 19.7, 20.1, 'concreto', CON);
    ventana('frente', 8.75, 10.3, y + 0.6, y + 2.5, 19.98, {vidrio: VID, marco: MAR, nx: 2});
    ventana('der', 17.7, 19.2, y + 0.8, y + 2.4, 8.61, {vidrio: VID, marco: MAR, nx: 2});
    // rear block side
    ventana('der', 22, 23.6, y + 0.8, y + 2.4, 10.41, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.05});
    ventana('der', 26.4, 28, y + 0.8, y + 2.4, 10.41, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.05});
  }
  ventana('der', 11, 13, 1.2, 2.3, 10.01, {vidrio: VID, marco: MAR, nx: 2});

  // ---------- Back ----------
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H;
    pano('fondo', 0.8, 9.6, y - 0.1, y + 0.6, 30.33, 'concreto', CON);
    ventana('fondo', 0.9, 4.1, y + 0.6, y + 2.55, 30.31, {vidrio: VID, marco: MAR, nx: 2});
    ventana('fondo', 4.9, 6.1, y + 0.6, y + 2.55, 30.31, {vidrio: VID, marco: MAR});
    ventana('fondo', 6.9, 9.5, y + 0.6, y + 2.55, 30.31, {vidrio: VID, marco: MAR, nx: 2});
  }
  ventana('fondo', 1.0, 4.0, 0.1, 2.4, 30.31, {vidrio: VID, marco: MAR, nx: 3});
  ventana('fondo', 6.9, 9.5, 0.9, 2.4, 30.31, {vidrio: VID, marco: MAR, nx: 2});

  // ---------- Roof ----------
  const R = YT + 0.03, P = 20.15, t = 0.2;
  techo(0.1, 8.1, 0.5, 3.6, R, 'concreto', 0x8b8780);
  techo(0.1, 9.9, 3.6, 17, R, 'concreto', 0x8b8780);
  techo(0.1, 8.5, 17, 20, R, 'concreto', 0x8b8780);
  techo(0.1, 10.3, 20, 30.2, R, 'concreto', 0x8b8780);
  // brick parapets
  caja(0, t, YT, P, 0.9, 30.3, 'ladrillo', LAD);
  caja(8.2 - t, 8.2, YT, P, 0.9, 3.6, 'ladrillo', LAD);
  caja(8.2 - t, 10.0, YT, P, 3.6, 3.6 + t, 'ladrillo', LAD);
  caja(10.0 - t, 10.0, YT, P, 3.8, 17, 'ladrillo', LAD);
  caja(8.6, 9.8, YT, P, 17 - t, 17, 'ladrillo', LAD);
  caja(8.6 - t, 8.6, YT, P, 17 - t, 20 + t, 'ladrillo', LAD);
  caja(8.6, 10.4, YT, P, 20, 20 + t, 'ladrillo', LAD);
  caja(10.4 - t, 10.4, YT, P, 20.2, 30.3, 'ladrillo', LAD);
  caja(t, 10.2, YT, P, 30.3 - t, 30.3, 'ladrillo', LAD);

  // stair and lift housing, skylight and tank plinth
  caja(3.2, 6.6, YT, 21.85, 11, 15.5, 'ladrillo', LAD);
  caja(3.1, 6.7, 21.85, 22, 10.9, 15.6, 'concreto', CON);
  ventana('frente', 3.6, 4.5, YT + 0.1, YT + 2.1, 10.99, {vidrio: 0x4b4f50, marco: 0x77736b});
  caja(2.6, 5.2, YT, YT + 0.4, 5.5, 8, 'concreto', CON);
  techo(2.75, 5.05, 5.65, 7.85, YT + 0.42, 'vidrio', 0x7f949c);
  caja(6.2, 8.2, YT, YT + 1.1, 23, 25.5, 'concreto', CON2);
}
