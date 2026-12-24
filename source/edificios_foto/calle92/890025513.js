export const medidas = { ancho: 16.6, fondo: 73.8, alto: 14.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x8c4a4d, BAJO = 0x7a3b3c, MARCO = 0xe2dfd4, SOF = 0xb5aca5;
  const XL = 2.95, XR = 16.0, ZB = 73.0, ZG = 0.8;

  // ---------- Massing ----------
  // ground floor, recessed under the upper storeys on the main facade
  caja(XL, XR, 0, 3.6, ZG, 62.4, 'concreto', BAJO);
  // upper storeys
  caja(XL, XR, 3.6, 11.3, 0, 62.4, 'concreto', MURO);
  // wider rear wing
  caja(0.3, XR, 0, 11.3, 62.4, ZB, 'concreto', MURO);
  // projecting top band (front and right side)
  caja(XL, 16.5, 11.25, 12.35, -0.9, 62.4, 'concreto', MURO);
  caja(0.3, 16.5, 11.25, 12.35, 62.4, ZB, 'concreto', MURO);
  // pale soffits of the top band
  caja(XL + 0.03, 16.46, 11.2, 11.26, -0.86, 0.02, 'liso', SOF);
  caja(XR - 0.02, 16.46, 11.2, 11.26, 0.02, ZB - 0.04, 'liso', SOF);
  // soffit over the recessed ground floor
  caja(XL + 0.03, XR - 0.03, 3.55, 3.61, 0.03, ZG + 0.02, 'liso', 0x6b4a48);

  // ---------- Helpers ----------
  // box attached to a wall, projecting d metres
  function pieza(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.01, mat, col);
    else if (cara === 'der') caja(p - 0.01, p + d, y0, y1, a0, a1, mat, col);
  }
  // window with narrow side panes, wide centre and projecting sill
  function triple(cara, a0, a1, y0, y1, p, vidrio, centro){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vidrio, marco: MARCO, grosor: 0.08, saliente: 0.06});
    const w = a1 - a0, l = w * 0.2;
    pieza(cara, a0 + l - 0.05, a0 + l + 0.05, y0 + 0.04, y1 - 0.04, p, 0.07, 'liso', MARCO);
    pieza(cara, a1 - l - 0.05, a1 - l + 0.05, y0 + 0.04, y1 - 0.04, p, 0.07, 'liso', MARCO);
    if (centro) {
      const m = (a0 + a1) / 2;
      pieza(cara, m - 0.025, m + 0.025, y0 + 0.04, y1 - 0.04, p, 0.06, 'liso', MARCO);
    }
    pieza(cara, a0 - 0.06, a1 + 0.06, y0 - 0.07, y0, p, 0.12, 'liso', 0xcfcac0);
  }

  const filas = [[2.0, 3.5], [4.7, 6.2], [7.25, 8.75], [9.75, 11.15]];

  // ---------- Main facade ----------
  const cols = [[3.6, 6.3], [6.95, 9.0], [9.75, 11.85], [12.6, 15.3]];
  const vid = [
    [0x8b9287, 0x8b9287, 0x8f968a, 0x7f887e],
    [0x8d989c, 0x4b555b, 0xb9c1c4, 0x99988f],
    [0xb4bcc0, 0xc6ccce, 0xc9cfd1, 0x8b979d],
    [0xa5afb3, 0x66727a, 0xbcc4c6, 0xb3bdb9]
  ];
  for (let f = 0; f < 4; f++) {
    for (let c = 0; c < 4; c++) {
      triple('frente', cols[c][0], cols[c][1], filas[f][0], filas[f][1],
        f === 0 ? ZG : 0, vid[f][c], c === 0);
    }
  }

  // garage door with its projecting surround
  caja(7.65, 7.95, 0, 1.75, ZG - 0.15, ZG + 0.01, 'concreto', 0x6d3536);
  caja(10.45, 10.75, 0, 1.75, ZG - 0.15, ZG + 0.01, 'concreto', 0x6d3536);
  caja(7.95, 10.45, 1.52, 1.75, ZG - 0.15, ZG + 0.01, 'concreto', 0x6d3536);
  pano('frente', 7.95, 10.45, 0, 1.52, ZG - 0.02, 'metal', 0xd9dbda);
  for (let i = 0; i < 12; i++) {
    const x = 8.04 + i * 0.205;
    caja(x, x + 0.06, 0, 1.5, ZG - 0.05, ZG, 'metal', 0xe6e7e5);
  }
  caja(9.185, 9.215, 0, 1.52, ZG - 0.06, ZG, 'metal', 0x8e9190);
  pano('frente', 9.0, 9.45, 1.38, 1.54, ZG - 0.17, 'liso', 0xc9a92c);
  caja(9.0, 9.45, 1.38, 1.54, ZG - 0.165, ZG, 'liso', 0xb59826);
  // camera, meter boxes and downpipe
  caja(9.1, 9.2, 1.88, 1.98, ZG - 0.22, ZG + 0.01, 'liso', 0xd0d0cc);
  caja(10.95, 11.07, 1.75, 1.88, ZG - 0.1, ZG + 0.01, 'liso', 0xdedcd6);
  caja(4.55, 4.75, 0.7, 0.87, ZG - 0.04, ZG + 0.01, 'liso', 0xd0ccc4);
  caja(3.05, 3.13, 0, 3.58, ZG - 0.09, ZG + 0.01, 'metal', 0x5d3030);
  // street name plate at the corner
  aviso('frente', 15.15, 15.93, 3.85, 4.15, -0.03, 'Calle 92', {fondo: 0x1f4a4c, tinta: 0xffffff});
  caja(15.15, 15.93, 3.85, 4.15, -0.025, 0.01, 'liso', 0x1f4a4c);

  // ---------- Right side (long garden facade) ----------
  const tonos = [0xb4bcc0, 0x7c888e, 0xc2c9cb, 0x98a3a7, 0x5e6a71];
  for (let f = 0; f < 4; f++) {
    const y0 = filas[f][0], y1 = filas[f][1];
    // narrow window close to the corner
    ventana('der', 2.8, 3.9, y0, y1, XR, {vidrio: 0xaab4b8, marco: MARCO, grosor: 0.08, nx: 2});
    pieza('der', 2.74, 3.96, y0 - 0.07, y0, XR, 0.12, 'liso', 0xcfcac0);
    for (let k = 0; k < 17; k++) {
      if (f === 0 && k === 4) continue; // entrance bay
      const z = 7 + k * 3.9;
      triple('der', z, z + 2.7, y0, y1, XR,
        f === 0 ? 0x8b9287 : tonos[(k * 2 + f * 3) % 5], false);
    }
  }
  // pedestrian entrance
  ventana('der', 22.8, 25.1, 0.15, 2.75, XR, {vidrio: 0x2f3638, marco: 0x2b2a2a, grosor: 0.09, nx: 3});
  caja(XR - 0.01, 16.5, 0, 0.15, 22.5, 25.4, 'concreto', 0x9a948b);
  caja(XR - 0.01, 16.5, 2.85, 3.05, 22.4, 25.5, 'concreto', 0x6d3536);

  // ---------- Left side (mostly blank party wall) ----------
  for (let f = 0; f < 4; f++) {
    for (let k = 0; k < 9; k++) {
      const z = 9 + k * 5.8;
      ventana('izq', z, z + 1.8, filas[f][0], filas[f][1], XL,
        {vidrio: tonos[(k + f * 2) % 5], marco: MARCO, nx: 2});
    }
    ventana('izq', 66.4, 68.6, filas[f][0], filas[f][1], 0.3,
      {vidrio: 0x98a3a7, marco: MARCO, nx: 2});
  }

  // ---------- Back ----------
  for (let f = 0; f < 4; f++) {
    for (let c = 0; c < 4; c++) {
      const x = 1.4 + c * 3.75;
      ventana('fondo', x, x + 2.4, filas[f][0], filas[f][1], ZB,
        {vidrio: tonos[(c + f) % 5], marco: MARCO, nx: 3});
    }
  }

  // ---------- Roof ----------
  techo(XL + 0.1, 16.4, -0.8, 62.4, 12.37, 'concreto', 0x9b8f86);
  techo(0.4, 16.4, 62.4, ZB - 0.1, 12.37, 'concreto', 0x9b8f86);
  // coping
  caja(XL, 16.55, 12.32, 12.42, -0.95, -0.72, 'liso', 0x77716d);
  caja(16.32, 16.55, 12.32, 12.42, -0.72, ZB, 'liso', 0x77716d);
  caja(XL, XL + 0.2, 12.32, 12.42, -0.72, 62.4, 'liso', 0x77716d);
  caja(0.3, XL + 0.2, 12.32, 12.42, 62.4, 62.6, 'liso', 0x77716d);
  caja(0.3, 0.5, 12.32, 12.42, 62.6, ZB, 'liso', 0x77716d);
  caja(0.5, 16.32, 12.32, 12.42, ZB - 0.2, ZB, 'liso', 0x77716d);

  // glazed terrace screen with pale metal frame
  const GL = 0xcfdad8, FR = 0xd8d9d4, ZT = -0.8, XT = 16.4;
  pano('frente', XL + 0.05, XT, 12.4, 13.4, ZT, 'vidrio', GL);
  pano('der', ZT, ZB - 0.1, 12.4, 13.4, XT, 'vidrio', GL);
  pano('izq', ZT, 14, 12.4, 13.4, XL + 0.05, 'vidrio', GL);
  // top rails
  caja(XL + 0.02, XT + 0.04, 13.38, 13.46, ZT - 0.04, ZT + 0.05, 'metal', FR);
  caja(XT - 0.05, XT + 0.04, 13.38, 13.46, ZT + 0.05, ZB - 0.1, 'metal', FR);
  caja(XL + 0.02, XL + 0.1, 13.38, 13.46, ZT + 0.05, 14, 'metal', FR);
  // posts
  for (let i = 0; i <= 8; i++) {
    const x = XL + 0.03 + i * ((XT - XL - 0.06) / 8);
    caja(x, x + 0.06, 12.38, 13.4, ZT - 0.03, ZT + 0.04, 'metal', FR);
  }
  for (let i = 1; i <= 36; i++) {
    const z = ZT + i * 2.03;
    caja(XT - 0.04, XT + 0.03, 12.38, 13.4, z, z + 0.06, 'metal', FR);
  }
  for (let i = 1; i <= 7; i++) {
    const z = ZT + i * 2.08;
    caja(XL + 0.02, XL + 0.09, 12.38, 13.4, z, z + 0.06, 'metal', FR);
  }

  // set-back stair and lift housings
  caja(6.5, 11.5, 12.35, 14.3, 22, 27, 'concreto', MURO);
  caja(6.4, 11.6, 14.28, 14.4, 21.9, 27.1, 'liso', 0x8d8681);
  caja(6.5, 11.5, 12.35, 14.3, 52, 57, 'concreto', MURO);
  caja(6.4, 11.6, 14.28, 14.4, 51.9, 57.1, 'liso', 0x8d8681);
}
