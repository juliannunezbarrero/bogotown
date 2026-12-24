export const medidas = { ancho: 20.1, fondo: 38.2, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaec, LADRILLO = 0x9a5638, ALERO = 0x7c7d70, MARCO = 0x4a443f;
  const GRIS = 0x74767a, CUBIERTA = 0x77756f, CEMENTO = 0xa7a49c, OSCURO = 0x24272a;
  const VID = [0x39454d, 0x56636b, 0x8d9699, 0x2f3a42, 0x6f7a80];
  const X0 = 0.1, X1 = 20.0, YT = 14.0, YR = 14.3, F = 0.45;
  const paso = 2.7, S0 = 1.55, HV = 1.5;

  // ---------- main volumes ----------
  caja(X0, X1, 3.4, YT, 0, 12.5, 'liso', BLANCO);
  caja(X0, 6.1, 0, 3.4, 0, 2.6, 'liso', BLANCO);
  caja(12.6, X1, 0, 3.4, 0, 2.6, 'liso', BLANCO);
  caja(X0, X1, 0, 3.4, 2.6, 12.5, 'liso', BLANCO);
  caja(6.5, 13.2, 0, YT, 12.5, 18.7, 'liso', BLANCO);
  caja(X0, X1, 0, YT, 18.7, 38.0, 'liso', BLANCO);

  // ---------- roofs ----------
  caja(X0, X1, YT, YR, 0, 12.5, 'liso', ALERO);
  caja(X0 + F, X1 - F, YT, YR, -0.65, 0, 'liso', ALERO);
  cuad([X0 + F, YT, -0.65], [X1 - F, YT, -0.65], [X1 - F, YT, 0], [X0 + F, YT, 0], 'liso', 0xb9bab4);
  caja(6.5, 13.2, YT, YR, 12.5, 18.7, 'liso', ALERO);
  caja(X0, X1, YT, YR, 18.7, 38.0, 'liso', ALERO);
  const dosAguas = (z0, z1, h) => {
    const m = (z0 + z1) / 2;
    inclinado(X0, X1, YR, z0, YR + h, m, 'concreto', CUBIERTA);
    inclinado(X0, X1, YR + h, m, YR, z1, 'concreto', CUBIERTA);
    for (const x of [X0, X1])
      cuad([x, YR, z0], [x, YR + h, m], [x, YR, z1], [x, YR, m], 'liso', BLANCO);
  };
  dosAguas(0, 12.5, 1.1);
  dosAguas(18.7, 38.0, 1.4);

  // chimneys
  const chimenea = (cx, z) => {
    caja(cx - 0.42, cx + 0.42, YR, 15.9, z, z + 0.9, 'concreto', 0x96938b);
    caja(cx - 0.34, cx + 0.34, 15.9, 16.05, z + 0.08, z + 0.82, 'liso', OSCURO);
    caja(cx - 0.52, cx + 0.52, 16.05, 16.2, z - 0.1, z + 1.0, 'concreto', 0x77756e);
  };
  chimenea(5.9, 2.2);
  chimenea(12.2, 2.2);
  chimenea(5.9, 34.5);
  chimenea(13.6, 34.5);

  // ---------- projecting brick fins ----------
  caja(X0, X0 + F, 0, 14.4, -0.9, 0, 'ladrillo', LADRILLO);
  caja(X1 - F, X1, 0, 14.6, -0.9, 0, 'ladrillo', LADRILLO);
  caja(X1 - F, X1, YT, 14.6, 0, 0.5, 'ladrillo', LADRILLO);

  // ---------- main facade windows ----------
  const op = (k, nx) => ({ vidrio: VID[k % VID.length], marco: MARCO, grosor: 0.07, saliente: 0.05, nx: nx || 1, ny: 1 });
  const fondoVentana = (a, b, y) => {
    caja(a, b, y, y + HV, -0.04, 0, 'liso', MARCO);
    caja(a - 0.08, b + 0.08, y - 0.12, y, -0.14, 0, 'concreto', 0x6a675f);
  };
  const doble = (a, b, y, k) => {
    fondoVentana(a, b, y);
    const m = (a + b) / 2;
    ventana('frente', a, m - 0.09, y, y + HV, -0.04, op(k));
    ventana('frente', m + 0.09, b, y, y + HV, -0.04, op(k + 1));
  };
  const central = (a, b, y, k) => {
    fondoVentana(a, b, y);
    const m = (a + b) / 2;
    ventana('frente', a, a + 0.55, y, y + HV, -0.04, op(k + 3));
    ventana('frente', a + 0.55, m - 0.09, y, y + HV, -0.04, op(k));
    ventana('frente', m + 0.09, b - 0.55, y, y + HV, -0.04, op(k + 1));
    ventana('frente', b - 0.55, b, y, y + HV, -0.04, op(k + 3));
  };
  for (let i = 0; i < 5; i++) {
    const y = S0 + i * paso;
    doble(1.85, 4.85, y, i * 2);
    doble(14.1, 17.15, y, i * 3 + 1);
    if (i > 0) central(6.1, 12.8, y, i + (i === 4 ? 1 : 0));
  }
  // security bars, ground floor left
  for (let i = 0; i <= 14; i++) {
    const x = 1.92 + i * 0.204;
    pano('frente', x - 0.015, x + 0.015, S0, S0 + HV, -0.12, 'metal', 0xd5d5d2);
  }
  for (const y of [S0 + 0.35, S0 + 0.75, S0 + 1.15])
    pano('frente', 1.85, 4.85, y - 0.015, y + 0.015, -0.125, 'metal', 0xd5d5d2);

  // basement vents
  for (const [a, b] of [[2.4, 4.9], [16.4, 18.0]]) {
    pano('frente', a, b, 0.12, 0.5, -0.02, 'liso', OSCURO);
    for (let x = a + 0.4; x < b - 0.1; x += 0.4)
      pano('frente', x - 0.02, x + 0.02, 0.12, 0.5, -0.03, 'metal', GRIS);
  }

  // ---------- recessed ground floor: garage and entrance ----------
  cuad([6.1, 3.395, 0], [12.6, 3.395, 0], [12.6, 3.395, 2.6], [6.1, 3.395, 2.6], 'liso', 0xd6d7d6);
  caja(6.1, 8.4, 0, 3.4, 1.2, 2.6, 'liso', 0x55575a);
  pano('frente', 6.2, 8.3, 0, 3.0, 1.18, 'metal', 0x3a3d40);
  for (let i = 0; i <= 12; i++) {
    const x = 6.25 + i * 0.1667;
    pano('frente', x - 0.02, x + 0.02, 0, 3.0, 1.14, 'metal', 0x85888a);
  }
  for (const y of [0.05, 1.0, 2.0, 2.95])
    pano('frente', 6.2, 8.3, y - 0.03, y + 0.03, 1.13, 'metal', 0x85888a);

  // dividing wall and sloped parapet of the garage ramp
  caja(8.4, 8.62, 0, 3.4, 0, 2.6, 'liso', BLANCO);
  for (const x of [8.4, 8.62])
    cuad([x, 0, 0], [x, 1.9, 0], [x, 0.75, -1.45], [x, 0, -1.45], 'liso', BLANCO);
  inclinado(8.4, 8.62, 0.75, -1.45, 1.9, 0, 'liso', 0xd9dadb);
  pano('frente', 8.4, 8.62, 0, 0.75, -1.45, 'liso', 0xe0ae22);
  for (const y of [0.1, 0.35, 0.6])
    pano('frente', 8.4, 8.62, y, y + 0.11, -1.46, 'liso', 0x202020);

  // entrance landing, steps and glazed lobby
  const YL = 0.9;
  caja(8.62, 12.6, 0, YL, 0, 2.6, 'concreto', CEMENTO);
  for (let i = 0; i < 5; i++)
    caja(8.62, 11.4, i * 0.18, (i + 1) * 0.18, -1.45 + i * 0.29, 0, 'concreto', i % 2 ? 0x9c8f84 : 0xa6998d);
  ventana('frente', 8.75, 9.75, YL, 3.3, 2.6, { vidrio: 0x3b474c, marco: 0x8a8d8e });
  ventana('frente', 9.75, 11.55, YL, 3.3, 2.6, { vidrio: 0x55646a, marco: 0x8a8d8e, nx: 2 });
  ventana('frente', 11.55, 12.5, YL, 3.3, 2.6, { vidrio: 0x3b474c, marco: 0x8a8d8e });
  caja(10.55, 10.6, 1.7, 2.3, 2.48, 2.6, 'metal', 0xc8cacc);
  caja(10.7, 10.75, 1.7, 2.3, 2.48, 2.6, 'metal', 0xc8cacc);

  // accessible ramp along the facade
  caja(11.4, 12.7, 0, YL, -1.4, 0, 'concreto', CEMENTO);
  const RA = 12.7, RB = 17.2;
  cuad([RA, YL, -1.4], [RB, 0.02, -1.4], [RB, 0.02, 0], [RA, YL, 0], 'concreto', 0xb1aea6);
  cuad([RA, 0, -1.4], [RB, 0, -1.4], [RB, 0.02, -1.4], [RA, YL, -1.4], 'concreto', CEMENTO);
  baranda('frente', 11.4, RA, YL, -1.35, { alto: 0.9, color: 0xc3c6c8, cada: 0.45 });
  for (let i = 0; i <= 5; i++) {
    const x = RA + 0.03 + i * (RB - RA - 0.1) / 5;
    const y = YL - (x - RA) / (RB - RA) * (YL - 0.02);
    caja(x - 0.025, x + 0.025, Math.max(0, y - 0.05), y + 0.9, -1.375, -1.325, 'metal', 0xc3c6c8);
  }
  for (const h of [0.45, 0.88])
    cuad([RA, YL + h, -1.35], [RB, 0.02 + h, -1.35], [RB, 0.07 + h, -1.35], [RA, YL + h + 0.05, -1.35], 'metal', 0xc3c6c8);

  // sign lettering on the white wall
  aviso('frente', 7.1, 8.35, 3.58, 3.86, -0.02, 'EDIFICIO', { fondo: BLANCO, tinta: 0x2a2a2a });
  aviso('frente', 8.5, 10.0, 3.5, 3.96, -0.02, 'ALBA', { fondo: BLANCO, tinta: 0x1c1c1c });
  aviso('frente', 10.45, 11.35, 3.58, 3.86, -0.02, '50-50', { fondo: BLANCO, tinta: 0x2a2a2a });
  pano('frente', 0.75, 1.0, 3.6, 3.8, -0.02, 'liso', 0x2c4a44);
  pano('frente', 1.08, 1.55, 3.45, 3.75, -0.02, 'liso', 0x2f5a50);

  // built-in planters against the facade
  for (const [a, b] of [[0.6, 2.3], [4.95, 6.05], [17.4, 19.5]]) {
    caja(a, b, 0, 0.5, -0.85, 0, 'concreto', 0x7d7e7a);
    caja(a + 0.08, b - 0.08, 0.5, 0.78, -0.77, -0.04, 'liso', 0x7f8a35);
  }

  // ---------- side facades: grey vertical strip with windows ----------
  const franja = (cara, zc) => {
    const izq = cara === 'izq';
    const p = izq ? X0 : X1;
    pano(cara, zc - 0.65, zc + 0.65, 0, YT, izq ? p - 0.02 : p + 0.02, 'liso', GRIS);
    for (let i = 0; i < 5; i++)
      ventana(cara, zc - 0.5, zc + 0.5, S0 + i * paso, S0 + i * paso + 1.3, izq ? p - 0.02 : p + 0.02,
        { vidrio: VID[i % 5], marco: MARCO, saliente: 0.04 });
  };
  franja('izq', 6.25);
  franja('izq', 24.5);
  franja('izq', 32.5);
  // the right side is a blank party wall

  // ---------- courtyard, connector and rear facades ----------
  const simple = (cara, a, b, y, p, k) =>
    ventana(cara, a, b, y, y + HV, p, { vidrio: VID[k % 5], marco: MARCO, nx: 2 });
  for (let i = 0; i < 5; i++) {
    const y = S0 + i * paso;
    simple('fondo', 1.8, 4.8, y, 12.5, i);
    simple('fondo', 15.0, 18.0, y, 12.5, i + 1);
    simple('frente', 1.8, 4.8, y, 18.7, i + 2);
    simple('frente', 15.0, 18.0, y, 18.7, i + 3);
    simple('izq', 14.7, 16.5, y, 6.5, i + 1);
    simple('der', 14.7, 16.5, y, 13.2, i);
    simple('fondo', 1.85, 4.85, y, 38.0, i);
    simple('fondo', 6.4, 9.6, y, 38.0, i + 2);
    simple('fondo', 9.8, 13.0, y, 38.0, i + 3);
    simple('fondo', 14.9, 17.9, y, 38.0, i + 1);
  }
}
