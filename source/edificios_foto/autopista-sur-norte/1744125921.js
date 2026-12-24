export const medidas = { ancho: 21, fondo: 28.6, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8f4e38, BR2 = 0x7d4331, GR = 0xb3ada1, GR2 = 0xbcb6aa;
  const VID = 0x8db3aa, MAR = 0x3e443b, OSC = 0x24332f, NEG = 0x1c1c1c;
  const X0 = 3.7, X1 = 17.5, ZB = 22.5, R = 0.2;
  const HV = 1.95;
  const filas = [6.1, 9.25, 12.4, 15.55, 18.8];

  // ---------- Tower: pale recessed core + projecting brick bands ----------
  caja(X0 + R, X1 - R, 5.8, 21.0, R, ZB - R, 'concreto', GR);
  caja(X0, X1, 4.4, 5.92, 0, ZB, 'ladrillo', BR);
  caja(X0, X1, 17.7, 18.6, 0, ZB, 'ladrillo', BR);
  caja(X0, X1, 20.93, 21.6, 0, ZB, 'ladrillo', BR);
  techo(X0 + 0.25, X1 - 0.25, 0.25, ZB - 0.25, 21.62, 'concreto', 0x85817a);
  // parapet
  caja(X0, X1, 21.6, 22.35, 0, 0.25, 'ladrillo', BR);
  caja(X0, X1, 21.6, 22.35, ZB - 0.25, ZB, 'ladrillo', BR);
  caja(X0, X0 + 0.25, 21.6, 22.35, 0.25, ZB - 0.25, 'ladrillo', BR);
  caja(X1 - 0.25, X1, 21.6, 22.35, 0.25, ZB - 0.25, 'ladrillo', BR);

  // brick pilasters
  const tramos = [[5.92, 17.7], [18.6, 20.93]];
  const pilF = [[1.5, 2.1], [3.85, 4.45], [6.2, 7.6], [9.35, 9.95], [11.7, 12.3]];
  const pilI = [];
  for (let i = 0; i < 8; i++) pilI.push([1.5 + 2.35 * i, 2.1 + 2.35 * i]);
  pilI.push([20.3, 21.0]);
  const pilD = [[1.5, 2.1], [3.85, 4.45], [6.2, 6.8], [8.55, 9.3], [18.4, 18.55], [20.3, 21.0]];
  for (const [y0, y1] of tramos) {
    for (const [a, b] of pilF) {
      caja(X0 + a, X0 + b, y0, y1, 0, R + 0.05, 'ladrillo', BR);
      caja(X0 + a, X0 + b, y0, y1, ZB - R - 0.05, ZB, 'ladrillo', BR);
    }
    for (const [a, b] of pilI) caja(X0, X0 + R + 0.05, y0, y1, a, b, 'ladrillo', BR);
    for (const [a, b] of pilD) caja(X1 - R - 0.05, X1, y0, y1, a, b, 'ladrillo', BR);
  }

  // window with top transom and low rail
  const vent = (cara, a0, a1, y, p, barras) => {
    ventana(cara, a0, a1, y, y + HV, p, { vidrio: VID, marco: MAR, grosor: 0.07, saliente: 0.06 });
    if (!barras) return;
    for (const h of [0.27, HV - 0.36]) {
      const b0 = y + h, b1 = y + h + 0.06;
      if (cara === 'frente') caja(a0, a1, b0, b1, p - 0.05, p + 0.02, 'metal', MAR);
      else if (cara === 'izq') caja(p - 0.05, p + 0.02, b0, b1, a0, a1, 'metal', MAR);
      else if (cara === 'der') caja(p - 0.02, p + 0.05, b0, b1, a0, a1, 'metal', MAR);
    }
  };
  const vanF = [[0.24, 1.3], [2.35, 3.6], [4.7, 5.95], [7.85, 9.1], [10.2, 11.45], [12.5, 13.56]];
  for (const y of filas) {
    for (const [a, b] of vanF) {
      vent('frente', X0 + a, X0 + b, y, R, true);
      vent('fondo', X0 + a, X0 + b, y, ZB - R, false);
    }
    // left side
    vent('izq', 0.24, 1.3, y, X0 + R, true);
    for (let i = 0; i < 8; i++) vent('izq', 2.35 + 2.35 * i, 3.6 + 2.35 * i, y, X0 + R, true);
    vent('izq', 21.2, 22.26, y, X0 + R, true);
    // right side
    vent('der', 0.24, 1.3, y, X1 - R, true);
    for (const i of [0, 1, 2, 7]) vent('der', 2.35 + 2.35 * i, 3.6 + 2.35 * i, y, X1 - R, true);
    vent('der', 21.2, 22.26, y, X1 - R, true);
  }
  // corner stone spandrels, slightly proud of the wrapped corner windows
  for (let j = 0; j < 3; j++) {
    const y0 = filas[j] + HV + 0.04, y1 = filas[j + 1] - 0.04;
    caja(X0 + 0.08, X0 + 1.5, y0, y1, 0.08, 1.5, 'concreto', GR2);
    caja(X1 - 1.5, X1 - 0.08, y0, y1, 0.08, 1.5, 'concreto', GR2);
  }
  // yellowed stone slabs on the front spandrels
  const manchas = [
    [7.75, 8.35, 8.2, 8.95], [8.7, 9.1, 8.45, 9.1], [10.15, 10.75, 8.1, 8.6], [10.6, 11.3, 8.5, 9.1],
    [11.0, 11.5, 8.1, 8.5], [5.2, 5.75, 8.15, 8.6],
    [4.75, 5.2, 11.4, 11.95], [5.4, 5.8, 11.4, 12.1], [2.4, 2.75, 11.4, 12.0],
    [8.1, 8.75, 11.5, 12.15], [11.1, 11.5, 11.6, 12.25], [10.0, 10.3, 11.3, 11.8]
  ];
  for (const [a, b, c, d] of manchas) pano('frente', X0 + a, X0 + b, c, d, R - 0.012, 'concreto', 0xbd9f68);

  // ---------- Signs ----------
  aviso('frente', 8.2, 12.9, 21.25, 22.15, -0.03, 'SONDA.', { fondo: BR, tinta: 0x2438b8 });
  aviso('frente', 10.3, 12.8, 4.72, 5.02, -0.02, 'AV. CARRERA 45 No. 118-66', { fondo: BR, tinta: 0x1d1512 });

  // ---------- Stair / lift brick block on the right ----------
  caja(17.2, 20.9, 5.7, 24.6, 9.3, 18.4, 'ladrillo', BR);
  caja(14.0, 17.2, 21.5, 24.0, 9.9, 18.4, 'ladrillo', BR2);
  techo(17.4, 20.7, 9.5, 18.2, 24.62, 'concreto', 0x85817a);
  for (let i = 0; i < 6; i++) {
    const y = 6.7 + 3.15 * i;
    ventana('frente', 19.9, 20.6, y, y + 0.8, 9.3, { vidrio: 0x6f8a86, marco: MAR });
    if (i < 5) ventana('der', 16.9, 17.7, y + 1.4, y + 2.2, 20.9, { vidrio: 0x6f8a86, marco: MAR });
  }

  // ---------- Set-back penthouse and antennas ----------
  const PV = 0x626a5c;
  caja(5.2, 13.2, 21.55, 23.6, 4.5, 17, 'liso', PV);
  caja(5.0, 13.4, 23.6, 23.85, 4.3, 17.2, 'liso', 0x555d50);
  ventana('frente', 5.6, 12.8, 22.1, 23.4, 4.5, { vidrio: 0x5d7470, marco: MAR, nx: 6 });
  ventana('izq', 5.0, 16.5, 22.1, 23.4, 5.2, { vidrio: 0x5d7470, marco: MAR, nx: 8 });
  ventana('der', 5.0, 9.4, 22.1, 23.4, 13.2, { vidrio: 0x5d7470, marco: MAR, nx: 3 });
  for (const [x, z, h, g] of [[10.6, 5, 25.3, 0.05], [11.1, 5.1, 25.6, 0.12], [11.6, 5.4, 25.2, 0.12], [9.9, 6.2, 25.0, 0.04], [6.2, 9, 25.1, 0.1], [6.2, 10, 25.4, 0.1]])
    caja(x - g, x + g, 23.8, h, z - g, z + g, 'metal', 0xb4b6b5);
  caja(7.5, 9.0, 23.8, 24.6, 11, 12.5, 'metal', 0x9a9c99);

  // ---------- Ground floor and podium ----------
  const G = 2.2, FB = 28.4, P = 1.5;
  caja(2.4, 10.5, 0, 4.42, G, FB, 'ladrillo', BR);
  caja(10.5, 13.2, 0, 4.42, 3.7, FB, 'ladrillo', BR2);
  caja(13.2, 21, 0, 4.42, G, FB, 'ladrillo', BR);
  caja(10.5, 13.2, 0, P, G, 3.7, 'concreto', 0x99958c);
  // side wings and low rear volume
  caja(17.5, 21, 4.4, 5.8, G, FB, 'ladrillo', BR);
  caja(0, 3.7, 4.4, 5.4, 2.0, FB, 'ladrillo', BR);
  caja(3.7, 17.5, 4.4, 5.6, ZB, FB, 'ladrillo', BR);
  techo(17.7, 20.8, G + 0.2, 9.3, 5.82, 'concreto', 0x85817a);
  techo(0.2, 3.65, G + 0.1, FB - 0.2, 5.42, 'concreto', 0x85817a);
  techo(3.8, 17.4, ZB + 0.05, FB - 0.2, 5.62, 'concreto', 0x85817a);
  caja(17.5, 21, 5.8, 5.9, G - 0.06, G + 0.2, 'ladrillo', BR2);
  caja(0, 3.7, 5.4, 5.5, 1.94, 2.2, 'ladrillo', BR2);
  // garage entrance at the left
  caja(0, 0.45, 0, 4.4, 2.0, FB, 'ladrillo', BR);
  caja(0.45, 2.4, 0, 4.4, 8, FB, 'ladrillo', BR2);
  pano('frente', 0.45, 2.4, 0, 4.4, 7.97, 'liso', NEG);
  caja(0.45, 2.4, 3.7, 4.4, 2.3, 2.6, 'ladrillo', BR2);
  // soffit under the overhang
  caja(X0 + 0.3, X1 - 0.3, 4.3, 4.4, 0.35, G, 'liso', 0x6b5a4e);

  // dark shopfront glazing
  const panel = (a, b) => ventana('frente', a, b, 1.85, 4.2, G, { vidrio: OSC, marco: 0x4a4a3e, grosor: 0.05, saliente: 0.05 });
  const izqG = [2.6, 4.4, 6.3, 8.6, 10.1], derG = [13.35, 14.8, 16.2, 18.4, 19.0, 20.6];
  for (let i = 0; i < izqG.length - 1; i++) panel(izqG[i], izqG[i + 1]);
  for (const [a, b] of [[13.35, 14.8], [14.8, 16.2], [16.2, 18.0], [18.0, 19.3], [19.3, derG[5]]]) panel(a, b);
  // recessed entrance
  ventana('frente', 10.6, 13.1, P, 4.2, 3.7, { vidrio: 0x1b2524, marco: NEG, nx: 4 });
  pano('der', 2.35, 3.6, P + 0.1, 4.2, 10.52, 'vidrio', OSC);
  pano('izq', 2.35, 3.6, P + 0.1, 4.2, 13.18, 'vidrio', OSC);
  caja(10.5, 13.2, 4.2, 4.4, G, 3.7, 'liso', NEG);

  // ---------- Entrance stairs ----------
  const SA = 6.2, SB = 18.2, N = 9, H = P / N;
  for (let i = 0; i < N; i++) {
    const z = -1.5 + 0.3 * i;
    caja(SA, SB, i * H, (i + 1) * H, z, G, 'concreto', i % 2 ? 0xaaa69d : 0xb5b1a8);
    pano('frente', SA, SB, i * H, i * H + 0.035, z - 0.004 < -1.5 ? -1.5 : z - 0.004, 'concreto', 0x68655f);
  }

  // ---------- Stepped planters ----------
  const jardinera = (a, b, xr) => {
    caja(a, b, 0, 0.55, -1.45, G, 'ladrillo', BR);
    caja(a, b, 0.55, 1.0, -0.65, G, 'ladrillo', BR);
    caja(a, b, 1.0, P, 0.15, G, 'ladrillo', BR);
    caja(a + 0.25, b - 0.25, 0.55, 0.8, -1.3, -0.75, 'liso', 0x8c8f35);
    caja(a + 0.25, b - 0.25, 1.0, 1.25, -0.5, 0.05, 'liso', 0x848a34);
    caja(a + 0.35, b - 0.35, 1.0, 1.36, -0.15, 0.1, 'liso', 0x7a2f3a);
    caja(a + 0.25, b - 0.25, P, 1.75, 0.35, 0.85, 'liso', 0x7c8432);
    // sloping cheek walls with stone coping
    for (const x of [a, b - 0.2]) {
      for (const q of [x, x + 0.2])
        cuad([q, 0, -1.5], [q, 0.72, -1.5], [q, 1.72, 0.9], [q, 0, 0.9], 'ladrillo', BR);
      pano('frente', x, x + 0.2, 0, 0.72, -1.5, 'ladrillo', BR);
      inclinado(x, x + 0.2, 0.72, -1.5, 1.72, 0.9, 'concreto', 0xb39a86);
      pano('fondo', x, x + 0.2, P, 1.72, 0.9, 'ladrillo', BR);
    }
    // wrought-iron stair handrail
    for (let k = 0; k < 5; k++) {
      const z = -1.35 + 0.53 * k, y = 0.72 + (z + 1.5) / 2.4;
      caja(xr - 0.025, xr + 0.025, y - 0.1, y + 0.8, z - 0.025, z + 0.025, 'metal', NEG);
    }
    for (const h of [0.35, 0.76]) {
      const y0 = 0.72 + 0.15 / 2.4 + h, y1 = 0.72 + 2.27 / 2.4 + h;
      cuad([xr, y0, -1.35], [xr, y0 + 0.07, -1.35], [xr, y1 + 0.07, 0.77], [xr, y1, 0.77], 'metal', NEG);
      cuad([xr - 0.035, y0 + 0.07, -1.35], [xr + 0.035, y0 + 0.07, -1.35], [xr + 0.035, y1 + 0.07, 0.77], [xr - 0.035, y1 + 0.07, 0.77], 'metal', NEG);
    }
    baranda('frente', a + 0.1, b - 0.1, P, 1.1, { alto: 0.75, color: NEG, cada: 0.25 });
  };
  jardinera(3.4, SA, SA - 0.1);
  jardinera(SB, 21, SB + 0.1);

  // ---------- Rear of the low volume ----------
  rejilla(3, 18, 1.4, 3.8, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, FB, { vidrio: 0x5d7470, marco: MAR, nx: 2 });
  }, { margenX: 0.6, margenY: 0.2 });
}
