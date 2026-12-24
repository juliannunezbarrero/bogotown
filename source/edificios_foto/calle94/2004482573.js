export const medidas = { ancho: 18, fondo: 31.9, alto: 22.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb8956f, BR2 = 0xa9845f, CO = 0xb3ada0, COC = 0xc9c5ba, NEG = 0x24262a;
  const MET = 0xa9adae, VID = 0x9fb0b6, VCOR = 0x8c6c50, OSC = 0x3a3431;
  const P = 2.8, B0 = 3.75, HV = 1.75, N = 6;
  const YT = B0 + (N - 1) * P + HV; // top of last window
  const YP = YT + 1.0;              // parapet
  const F = 4, ZC = 6.6, ZB = 14, ZF = 29;

  // horizontal prism with a 4 point outline [x,z]
  function prisma(q, y0, y1, mat, col, colBajo){
    for (let k = 0; k < 3; k++){
      const a = q[k], b = q[k + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], 'concreto', CO);
    cuad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0, q[2][1]], [q[3][0], y0, q[3][1]], 'concreto', colBajo);
  }

  // ---------- ground plate ----------
  caja(0, 18, 0, 0.05, 0, 30, 'ladrillo', 0xa58670);

  // ---------- main volumes ----------
  caja(4, 16.6, 3.3, YT + 0.3, ZC, ZB, 'ladrillo', BR);
  caja(4, 16.6, 0, 3.3, 13, ZB, 'ladrillo', BR2);
  caja(2.9, 17.1, 0, YT + 0.3, ZB, 21, 'ladrillo', BR);
  caja(3.6, 16.6, 0, YT + 0.3, 21, ZF, 'ladrillo', BR);
  // front left: solid bay and oblique brick wall
  caja(6.8, 11.7, B0, YP, F, ZC, 'ladrillo', BR);
  cuad([4, B0, ZC], [6.8, B0, F], [6.8, YP, F], [4, YP, ZC], 'ladrillo', BR);
  cuad([4, YP, ZC], [6.8, YP, F], [6.8, YP, ZC], [4, YP, ZC], 'concreto', CO);

  // ---------- concrete slab over the open ground floor ----------
  prisma([[3.7, ZC], [6.65, 3.65], [14.55, 3.65], [16.95, ZC]], 3.3, B0, 'concreto', CO, 0x99948a);
  caja(3.7, 16.95, 3.3, B0, ZC, ZB, 'concreto', CO);
  cuad([3.7, 3.3, ZC], [16.95, 3.3, ZC], [16.95, 3.3, ZB], [3.7, 3.3, ZB], 'concreto', 0x99948a);

  // ---------- balcony brick bands ----------
  const banda = [[11.7, ZC], [11.7, F], [14.4, F], [16.6, ZC]];
  for (let i = 0; i < N; i++){
    const y0 = B0 + i * P + HV;
    const y1 = i === N - 1 ? YP : y0 + P - HV;
    prisma(banda, y0, y1, 'ladrillo', BR, 0x9a8f80);
  }

  // ---------- front storeys ----------
  const ex = 15.5, ez = F + (ex - 14.4) / 2.2 * 2.6; // start of glazed corner
  for (let i = 0; i < N; i++){
    const y = B0 + i * P, yt = y + HV;
    // large window
    ventana('frente', 6.95, 11.6, y + 0.03, yt, F, {vidrio: i === 0 ? VCOR : VID, marco: MET, nx: 4, ny: 1});
    caja(6.95, 11.6, y + 0.6, y + 0.65, F - 0.07, F, 'metal', MET);
    if (i === 0){
      pano('frente', 8.95, 9.55, y + 0.1, yt - 0.08, F - 0.03, 'vidrio', 0x4c5654);
    }
    // recessed balcony back wall: doors
    ventana('frente', 12.0, 13.9, y + 0.03, yt - 0.05, ZC, {vidrio: 0x59605f, marco: 0x6b5d50, nx: 2, ny: 1});
    ventana('frente', 14.3, 15.4, y + 0.3, yt - 0.05, ZC, {vidrio: 0x6d7878, marco: MET, nx: 1, ny: 1});
    // glazed oblique corner closing the balcony
    cuad([ex, y, ez], [16.6, y, ZC], [16.6, yt, ZC], [ex, yt, ez], 'vidrio', VID);
    cuad([ex, y, ez], [ex, y, ZC], [ex, yt, ZC], [ex, yt, ez], 'vidrio', VID);
    caja(ex - 0.04, ex + 0.04, y, yt, ez - 0.04, ez + 0.04, 'metal', MET);
    caja(16.54, 16.63, y, yt, ZC - 0.06, ZC + 0.03, 'metal', MET);
    for (const h of [0.03, 0.6, HV - 0.05]){
      cuad([ex, y + h - 0.03, ez - 0.03], [16.6, y + h - 0.03, ZC - 0.03],
           [16.6, y + h + 0.03, ZC - 0.03], [ex, y + h + 0.03, ez - 0.03], 'metal', MET);
    }
    // horizontal-bar railing, straight run and oblique run
    for (let k = 0; k < 4; k++){
      const h = y + 0.2 + k * 0.2, g = k === 3 ? 0.06 : 0.03;
      caja(11.7, 14.4, h, h + g, F + 0.04, F + 0.08, 'metal', MET);
      cuad([14.4, h, F + 0.06], [ex, h, ez + 0.02], [ex, h + g, ez + 0.02], [14.4, h + g, F + 0.06], 'metal', MET);
    }
    for (const px of [11.74, 12.6, 13.5, 14.36]){
      caja(px - 0.025, px + 0.025, y, y + 0.85, F + 0.03, F + 0.09, 'metal', MET);
    }

    // ---------- left side ----------
    ventana('izq', 7.1, 9.1, y + 0.05, yt, 4, {vidrio: VID, marco: MET, nx: 2, ny: 1});
    ventana('izq', 10.7, 12.1, y + 0.4, yt, 4, {vidrio: VID, marco: MET, nx: 2, ny: 1});
    ventana('izq', 15.2, 16.8, y + 0.4, yt, 2.9, {vidrio: VID, marco: MET, nx: 2, ny: 1});
    ventana('izq', 18.3, 19.7, y + 0.4, yt, 2.9, {vidrio: VID, marco: MET, nx: 2, ny: 1});
    ventana('izq', 22.3, 23.9, y + 0.4, yt, 3.6, {vidrio: VID, marco: MET, nx: 2, ny: 1});
    ventana('izq', 25.7, 27.3, y + 0.4, yt, 3.6, {vidrio: VID, marco: MET, nx: 2, ny: 1});
    // ---------- right side ----------
    ventana('der', 7.9, 9.5, y + 0.4, yt, 16.6, {vidrio: VID, marco: MET, nx: 2, ny: 1});
    ventana('der', 11.2, 12.6, y + 0.4, yt, 16.6, {vidrio: VID, marco: MET, nx: 2, ny: 1});
    ventana('der', 15.2, 16.8, y + 0.4, yt, 17.1, {vidrio: VID, marco: MET, nx: 2, ny: 1});
    ventana('der', 18.3, 19.7, y + 0.4, yt, 17.1, {vidrio: VID, marco: MET, nx: 2, ny: 1});
    ventana('der', 22.3, 23.9, y + 0.4, yt, 16.6, {vidrio: VID, marco: MET, nx: 2, ny: 1});
    ventana('der', 25.7, 27.3, y + 0.4, yt, 16.6, {vidrio: VID, marco: MET, nx: 2, ny: 1});
    // ---------- back ----------
    ventana('fondo', 4.5, 7.7, y + 0.2, yt, ZF, {vidrio: VID, marco: MET, nx: 3, ny: 1});
    ventana('fondo', 9.2, 11.0, y + 0.5, yt, ZF, {vidrio: VID, marco: MET, nx: 2, ny: 1});
    ventana('fondo', 12.5, 15.7, y + 0.2, yt, ZF, {vidrio: VID, marco: MET, nx: 3, ny: 1});
  }

  // ---------- roof: parapets, dark copings, stair core ----------
  const YR = YT + 0.3, T = 0.2;
  function murete(x0, x1, z0, z1){
    caja(x0, x1, YR, YP, z0, z1, 'ladrillo', BR);
    caja(x0, x1, YP, YP + 0.07, z0, z1, 'metal', 0x4a4a4b);
  }
  murete(4, 4 + T, ZC, ZB);
  murete(16.6 - T, 16.6, ZC, ZB);
  murete(2.9, 4.2, ZB, ZB + T);
  murete(16.4, 17.1, ZB, ZB + T);
  murete(2.9, 2.9 + T, ZB + T, 21);
  murete(17.1 - T, 17.1, ZB + T, 21);
  murete(2.9 + T, 3.8, 21 - T, 21);
  murete(16.4, 17.1 - T, 21 - T, 21);
  murete(3.6, 3.6 + T, 21, ZF);
  murete(16.6 - T, 16.6, 21, ZF);
  murete(3.6 + T, 16.6 - T, ZF - T, ZF);
  techo(4.2, 16.4, ZC, ZF - T, YR + 0.02, 'concreto', 0x8d8a83);
  baranda('frente', 7, 14.3, YP, F + 0.15, {alto: 0.5, color: MET, cada: 0.6});
  caja(8, 12.6, YR, 22.3, 12, 17, 'ladrillo', BR2);
  caja(7.9, 12.7, 22.3, 22.45, 11.9, 17.1, 'concreto', CO);
  ventana('frente', 9.4, 11.2, YR + 0.9, YR + 1.9, 12, {vidrio: VID, marco: MET, nx: 2, ny: 1});

  // ---------- open ground floor ----------
  caja(5.4, 6.8, 0, 3.3, 5.4, 6.7, 'concreto', COC);
  aviso('frente', 5.45, 6.75, 2.82, 3.12, 5.38, 'CALLE 94', {fondo: COC, tinta: 0x25282a});
  aviso('frente', 5.45, 6.75, 2.48, 2.78, 5.38, 'Nº 9-25', {fondo: COC, tinta: 0x25282a});
  caja(13.5, 14.9, 0, 3.3, 5.1, 6.4, 'concreto', COC);
  caja(4.2, 4.8, 0, 3.3, 10, 11.2, 'ladrillo', BR2);
  caja(10.6, 11.6, 0, 3.3, 10, 10.6, 'ladrillo', BR2);
  caja(15.9, 16.5, 0, 3.3, 10, 11.2, 'ladrillo', BR2);
  // back wall of the parking area: entrance and dark garage bays
  pano('frente', 11.8, 15.6, 0.05, 2.7, 12.97, 'liso', OSC);
  pano('frente', 7.9, 10.4, 0.05, 2.7, 12.97, 'liso', OSC);
  ventana('frente', 4.9, 7.4, 0.05, 2.6, 13, {vidrio: 0x5b6464, marco: 0x4a3f36, nx: 3, ny: 1});
  caja(4, 16.6, 2.75, 3.0, 12.9, 13, 'concreto', CO);
  // low brick planters beside the driveway
  caja(7.6, 7.8, 0, 0.6, 0.4, 5.6, 'ladrillo', BR2);
  caja(0.4, 7.6, 0, 0.15, 0.5, 5.2, 'concreto', 0xa3a19b);
  caja(15.2, 15.4, 0, 0.7, 2, 9, 'ladrillo', BR2);
  caja(15.4, 17.5, 0, 0.2, 2, 9, 'concreto', 0xa3a19b);

  // ---------- left patio wall with white roller shutter ----------
  caja(0.1, 2.9, 0, 4.0, 14.2, 14.5, 'ladrillo', BR2);
  caja(0.1, 2.9, 2.6, 2.9, 14.1, 14.2, 'concreto', CO);
  pano('frente', 0.4, 2.6, 0.05, 2.3, 14.17, 'metal', 0xd2d2cd);
  for (let k = 1; k < 9; k++){
    caja(0.4, 2.6, k * 0.25, k * 0.25 + 0.03, 14.14, 14.2, 'metal', 0xaaaaa6);
  }
  baranda('frente', 0.1, 2.9, 4.0, 14.3, {alto: 0.8, color: MET, cada: 0.3});

  // ---------- right boundary wall ----------
  caja(17.6, 17.9, 0, 3.1, 7, 28, 'ladrillo', BR2);
  caja(17.6, 17.9, 2.1, 2.35, 6.95, 7, 'concreto', CO);
  baranda('der', 7, 28, 3.1, 17.75, {alto: 0.9, color: NEG, cada: 0.5});
  caja(17.45, 17.9, 0, 3.0, 0.05, 0.5, 'ladrillo', BR);

  // ---------- street fence and gates ----------
  caja(0.1, 7.9, 0, 0.35, 0.08, 0.32, 'ladrillo', BR2);
  for (const px of [0.15, 7.95, 12.7, 17.35]){
    caja(px - 0.07, px + 0.07, 0, 2.25, 0.12, 0.26, 'metal', NEG);
  }
  function reja(x0, x1, y0){
    caja(x0, x1, y0, y0 + 0.07, 0.16, 0.22, 'metal', NEG);
    caja(x0, x1, 2.03, 2.11, 0.16, 0.22, 'metal', NEG);
    const n = Math.round((x1 - x0) / 0.2);
    for (let k = 1; k < n; k++){
      const x = x0 + (x1 - x0) * k / n;
      caja(x - 0.025, x + 0.025, y0, 2.11, 0.165, 0.215, 'metal', NEG);
    }
  }
  reja(0.2, 7.9, 0.35);
  reja(8.0, 12.65, 0.1);
  reja(12.75, 17.3, 0.1);
  aviso('frente', 12.05, 12.5, 1.72, 2.02, 0.14, 'NO PARQUEAR', {fondo: 0xf0efea, tinta: 0xb02a24});
  aviso('frente', 12.95, 13.4, 1.72, 2.02, 0.14, 'GARAJE', {fondo: 0xf0efea, tinta: 0xb02a24});
}
