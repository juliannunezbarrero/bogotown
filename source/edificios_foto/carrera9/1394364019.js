export const medidas = { ancho: 47.6, fondo: 7.0, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb98763, LAD2 = 0xa87652, SOL = 0xa06d4b, CON = 0xa09c90, NEG = 0x1c1c1e, MAR = 0x232326;
  const OSC = 0x2b2f33, CLA = 0xb4bab8, MED = 0x6f7a80;
  const P = 5.27, ZB = 6.9, XR = 42.2, XT = 47.2;
  const Y1 = 3.9, YT = 10.5, YP = 11.3;

  // horizontal face seen from below
  const bajo = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);

  // ---------- GROUND FLOOR (recessed) ----------
  const ZG = 1.2, ZH = 3.2, XG = 41.6;
  caja(0, XG, 0, Y1, ZH, ZB, 'ladrillo', LAD2);
  caja(0, XG, 3.0, Y1, ZG, ZH, 'ladrillo', LAD2);
  const huecos = [[0.9, 4.6], [5.7, 9.6], [10.8, 15.2], [16.3, 20.6], [21.6, 26.2], [27.2, 32.1]];
  let prev = 0;
  for (const h of huecos) {
    caja(prev, h[0], 0, 3.0, ZG, ZH, 'ladrillo', LAD2);
    bajo(h[0], h[1], ZG, ZH, 3.0, 'liso', 0x4a3a30);
    prev = h[1];
  }
  caja(prev, XG, 0, 3.0, ZG, ZH, 'ladrillo', LAD2);

  // barred black gates
  for (const g of [huecos[0], huecos[2]]) {
    caja(g[0], g[1], 0, 3.0, 1.5, 1.6, 'metal', 0x121214);
    const n = Math.round((g[1] - g[0]) / 0.22);
    for (let i = 0; i <= n; i++) {
      const x = g[0] + 0.03 + (g[1] - g[0] - 0.06) * i / n;
      caja(x - 0.03, x + 0.03, 0, 3.0, 1.43, 1.5, 'metal', 0x29292c);
    }
    caja(g[0], g[1], 2.88, 3.0, 1.4, 1.5, 'metal', NEG);
  }
  aviso('frente', 2.9, 3.4, 1.6, 2.1, 1.41, 'P', { fondo: 0x1a1a1a, tinta: 0xe0b030 });

  // entrance
  caja(5.7, 9.6, 0, 3.0, 1.62, 1.75, 'metal', NEG);
  ventana('frente', 5.7, 9.6, 0.08, 2.4, 1.62, { vidrio: 0x25292c, marco: NEG, nx: 4, ny: 1, grosor: 0.09 });
  ventana('frente', 5.7, 9.6, 2.4, 3.0, 1.62, { vidrio: 0x25292c, marco: NEG, nx: 4, ny: 1 });
  aviso('frente', 6.7, 8.7, 3.36, 3.72, ZG - 0.02, 'PARQUE 95', { fondo: LAD2, tinta: 0x1e1a18 });
  aviso('frente', 7.25, 8.15, 3.12, 3.32, ZG - 0.02, '94A27', { fondo: LAD2, tinta: 0x1e1a18 });
  for (const j of [[4.65, 5.85], [9.45, 10.7]]) {
    caja(j[0], j[1], 0, 0.6, 0.05, ZG, 'ladrillo', LAD);
    caja(j[0] + 0.12, j[1] - 0.12, 0.6, 0.85, 0.17, ZG, 'liso', 0x6d8250);
  }

  // open garage bays: dark depth
  for (let i = 3; i < 6; i++) {
    const h = huecos[i];
    pano('frente', h[0], h[1], 0, 3.0, ZH - 0.02, 'liso', 0x1d1b1a);
    caja(h[0] + 1.3, h[0] + 1.4, 0, 3.0, ZH - 0.14, ZH - 0.02, 'liso', 0x3a332d);
  }
  aviso('frente', 17.1, 17.5, 2.62, 2.86, ZG + 0.25, '!', { fondo: 0xe2c531, tinta: 0x222222 });
  caja(17.05, 17.55, 2.6, 3.0, ZG + 0.27, ZG + 0.32, 'metal', NEG);
  aviso('frente', 35.4, 35.85, 2.2, 2.45, ZG - 0.02, '!', { fondo: 0xe2c531, tinta: 0x222222 });

  // low brick wall with black fence
  const ZF = -1.4;
  caja(17.8, 47.6, 0, 0.95, ZF, ZF + 0.25, 'ladrillo', LAD);
  caja(17.8, XG, 0, 0.08, ZF + 0.25, ZG, 'concreto', 0x8d897f);
  cuad([15.3, 0, ZG], [17.8, 0, ZF], [17.8, 0.95, ZF], [15.3, 0.95, ZG], 'ladrillo', LAD);
  cuad([15.55, 0, ZG], [18.05, 0, ZF + 0.25], [18.05, 0.95, ZF + 0.25], [15.55, 0.95, ZG], 'ladrillo', LAD);
  cuad([15.3, 0.95, ZG], [17.8, 0.95, ZF], [18.05, 0.95, ZF + 0.25], [15.55, 0.95, ZG], 'ladrillo', LAD);
  cuad([15.42, 0.95, ZG], [17.92, 0.95, ZF + 0.12], [17.92, 2.5, ZF + 0.12], [15.42, 2.5, ZG], 'metal', 0x17171a);
  const nb = 104;
  for (let i = 0; i <= nb; i++) {
    const x = 17.86 + (47.5 - 17.86) * i / nb;
    const top = x < 32.6 ? 2.5 : 2.25;
    caja(x - 0.045, x + 0.045, 0.95, top, ZF + 0.09, ZF + 0.15, 'metal', NEG);
  }
  caja(17.8, 47.55, 1.12, 1.18, ZF + 0.15, ZF + 0.2, 'metal', NEG);
  caja(17.8, 32.6, 2.28, 2.34, ZF + 0.15, ZF + 0.2, 'metal', NEG);
  caja(32.6, 47.55, 2.05, 2.11, ZF + 0.15, ZF + 0.2, 'metal', NEG);

  // ---------- FLOORS 2 AND 3 ----------
  const ZV = 0.3;
  caja(0, XR, Y1, YT, ZV, ZB, 'ladrillo', LAD);
  caja(XR, XT, 7.3, YT, ZV, ZB, 'ladrillo', LAD);
  bajo(0, XR, 0, ZG + 0.1, Y1, 'concreto', 0x8a7768);
  bajo(XG, XR, ZG, ZB, Y1, 'concreto', 0x8a7768);
  bajo(XR, XT, 0, ZB, 7.3, 'concreto', 0xa39a8c);

  // outer brick skin with openings
  const hoja = (x0, x1, y0, y1, h0, h1, ops, m, c) => {
    if (h0 > y0) caja(x0, x1, y0, h0, 0, ZV, m, c);
    caja(x0, x1, h1, y1, 0, ZV, 'ladrillo', LAD);
    let a = x0;
    for (const o of ops) {
      caja(a, o[0], h0, h1, 0, ZV, m, c);
      bajo(o[0], o[1], 0, ZV, h1, 'ladrillo', SOL);
      pano('frente', o[0] - 0.1, o[1] + 0.1, h1, h1 + 0.23, -0.012, 'ladrillo', SOL);
      a = o[1];
    }
    if (x1 > a) caja(a, x1, h0, h1, 0, ZV, m, c);
  };

  // second floor
  const S2 = 5.35, T2 = 7.2, S3 = 8.35, T3 = 9.9, XC = 10.4;
  const izq2 = [[0.35, 4.6], [5.85, 10.0]];
  hoja(0, XC, S2, 7.7, S2, T2, izq2, 'concreto', CON);
  caja(10.0, XC, S2, T2, -0.01, ZV, 'ladrillo', LAD);
  caja(0, XC, 3.75, S2, -0.25, ZV, 'concreto', CON);
  bajo(0, XC, -0.25, ZV, 3.75, 'concreto', 0x807c72);
  pano('frente', 0, XC, 4.5, 4.53, -0.262, 'concreto', 0x858176);

  const der2 = [];
  for (let k = 2; k <= 7; k++) der2.push([k * P + 0.5, k * P + 4.65]);
  hoja(XC, XR, Y1, 7.7, S2, T2, der2, 'ladrillo', LAD);
  pano('frente', XC, XR, Y1, Y1 + 0.24, -0.012, 'ladrillo', SOL);

  const col2 = [OSC, OSC, 0x3c4244, CLA, 0x2c2624, 0x3a3f42, CLA, OSC];
  izq2.concat(der2).forEach((o, i) => {
    ventana('frente', o[0], o[1], S2, T2, ZV, { vidrio: col2[i], marco: MAR, nx: 3, ny: 1, grosor: 0.08 });
  });
  // drawn blinds in the partly covered windows
  pano('frente', der2[2][0] + 2.86, der2[2][1] - 0.1, S2 + 0.1, T2 - 0.1, ZV - 0.03, 'vidrio', 0x3a302c);
  pano('frente', der2[3][0] + 2.86, der2[3][1] - 0.1, S2 + 0.1, T2 - 0.1, ZV - 0.03, 'vidrio', CLA);
  pano('frente', der2[5][0] + 2.86, der2[5][1] - 0.1, S2 + 0.1, T2 - 0.1, ZV - 0.03, 'vidrio', 0x9fb0b4);

  // third floor
  const op3 = [];
  for (let k = 0; k <= 8; k++) {
    const c = k * P + 2.6;
    op3.push([c - 0.95, c + 0.95]);
  }
  hoja(0, XT, 7.7, YP, S3, T3, op3, 'ladrillo', LAD);
  caja(XR, XT, 7.3, 7.7, 0, ZV, 'ladrillo', LAD);
  pano('frente', XR, XT, 7.3, 7.53, -0.012, 'ladrillo', SOL);
  const col3 = [OSC, MED, CLA, 0xa9b6bc, 0x6b4a3e, MED, CLA, 0x8d9a9f, OSC];
  op3.forEach((o, i) => {
    ventana('frente', o[0], o[1], S3, T3, ZV, { vidrio: col3[i], marco: MAR, nx: 2, ny: 1, grosor: 0.08 });
  });

  // dark drain spouts under the parapet
  for (let k = 1; k <= 8; k++) {
    const x = k * P - 0.45;
    caja(x - 0.08, x + 0.08, 10.3, 10.46, -0.38, 0, 'metal', 0x2a2523);
  }

  // ---------- RIGHT CORNER: recessed terrace, planter, porch ----------
  caja(XR, XT, Y1, 4.1, 0, ZB, 'concreto', CON);
  bajo(XR, XT, 0, ZB, Y1, 'concreto', 0x8f8b80);
  caja(XR, 47.6, Y1, 4.85, -0.25, 0.35, 'concreto', CON);
  caja(XT - 0.2, 47.6, Y1, 4.85, 0.35, ZB, 'concreto', CON);
  bajo(XR, 47.6, -0.25, 0, Y1, 'concreto', 0x8f8b80);
  caja(XR + 0.1, 47.45, 4.85, 5.1, -0.12, 0.22, 'liso', 0x65774a);
  caja(XR, 45.7, 4.1, 7.3, 2.0, ZB, 'ladrillo', LAD);
  ventana('frente', 42.5, 45.5, 4.2, 6.9, 2.0, { vidrio: OSC, marco: MAR, nx: 3, ny: 1 });
  ventana('der', 2.5, 6.3, 4.2, 6.9, 45.7, { vidrio: OSC, marco: MAR, nx: 3, ny: 1 });
  caja(45.8, 46.4, 0, Y1, 0.7, 1.3, 'concreto', 0x8f8b81);
  caja(45.8, 46.4, 0, Y1, 5.6, 6.2, 'concreto', 0x8f8b81);

  // ---------- TERRACE ----------
  const ZA = 3.3, XA = 46.6;
  techo(0, XT, ZV, ZA, YT + 0.02, 'concreto', 0x9a8a7c);
  caja(0, 0.25, YT, YP, ZV, ZA, 'ladrillo', LAD);
  caja(XT - 0.25, XT, YT, YP, ZV, ZB, 'ladrillo', LAD);
  baranda('frente', 0.05, XT - 0.05, YP, 0.15, { alto: 0.2, color: NEG, cada: 2.6 });
  for (let k = 1; k <= 8; k++) {
    const x = k * P;
    caja(x - 0.12, x + 0.12, YT, 11.75, ZV, 2.95, 'ladrillo', LAD);
    // flues with caps
    const c = x - 0.4;
    const t = k === 8 ? 13.0 : 14.4;
    caja(c - 0.13, c + 0.13, YT, t, 1.2, 1.46, 'metal', 0x303236);
    caja(c - 0.25, c + 0.25, t, t + 0.13, 1.08, 1.58, 'metal', 0x26282b);
    caja(c - 0.17, c + 0.17, t - 0.28, t - 0.2, 1.16, 1.5, 'metal', 0x26282b);
  }
  caja(33.2, 41.6, YT, 11.75, ZV, 1.0, 'concreto', 0x9b9a94);
  caja(33.35, 41.45, 11.75, 12.05, 0.42, 0.9, 'liso', 0x6b7a4c);

  // ---------- FOURTH FLOOR (set back) ----------
  caja(0, XA, YT, 14.7, ZA, ZB, 'ladrillo', LAD);
  techo(0.2, XA - 0.2, ZA + 0.2, ZB - 0.2, 14.72, 'concreto', 0x8b8780);
  caja(0, XA, 14.7, 15.0, ZA, ZA + 0.2, 'ladrillo', LAD);
  caja(0, XA, 14.7, 15.0, ZB - 0.2, ZB, 'ladrillo', LAD);
  caja(0, 0.2, 14.7, 15.0, ZA + 0.2, ZB - 0.2, 'ladrillo', LAD);
  caja(XA - 0.2, XA, 14.7, 15.0, ZA + 0.2, ZB - 0.2, 'ladrillo', LAD);
  caja(0, XA, 14.25, 15.0, ZA - 0.15, ZA, 'ladrillo', LAD);
  bajo(0, XA, ZA - 0.15, ZA, 14.25, 'ladrillo', SOL);
  const ejes = [0.33];
  for (let k = 1; k <= 8; k++) ejes.push(k * P);
  ejes.push(XA - 0.33);
  ejes.forEach((x) => {
    caja(x - 0.33, x + 0.33, YT, 15.2, ZA - 0.4, ZA + 0.1, 'ladrillo', LAD);
  });
  for (let i = 0; i < ejes.length - 1; i++) {
    const a = ejes[i] + 0.33, b = ejes[i + 1] - 0.33;
    const v = [0x9fb0b6, 0xb3bfc2, 0x8d9ca2][i % 3];
    ventana('frente', a, b, 13.05, 14.25, ZA, { vidrio: v, marco: MAR, nx: 3, ny: 1 });
    caja(a, b, 12.75, 13.05, ZA - 0.1, ZA, 'metal', 0x2b2d30);
    ventana('frente', a, b, 10.55, 12.75, ZA, { vidrio: 0x77868c, marco: MAR, nx: 4, ny: 1 });
  }

  // ---------- SIDES AND BACK (inferred) ----------
  ventana('der', 1.6, 3.4, S3, T3, XT, { vidrio: OSC, marco: MAR, nx: 2, ny: 1 });
  ventana('der', 4.6, 6.2, S3, T3, XT, { vidrio: MED, marco: MAR, nx: 2, ny: 1 });
  ventana('der', 4.2, 6.0, 11.5, 13.9, XA, { vidrio: MED, marco: MAR, nx: 2, ny: 1 });
  for (let k = 0; k <= 8; k++) {
    const c = k * P + 2.6;
    if (k < 8) {
      ventana('fondo', c - 1.9, c + 1.9, S2, T2, ZB, { vidrio: OSC, marco: MAR, nx: 3, ny: 1 });
      if (k < 7) ventana('fondo', c - 0.9, c + 0.9, 1.2, 2.7, ZB, { vidrio: OSC, marco: MAR, nx: 2, ny: 1 });
    }
    ventana('fondo', c - 0.95, c + 0.95, S3, T3, ZB, { vidrio: MED, marco: MAR, nx: 2, ny: 1 });
    if (k < 8) ventana('fondo', c - 1.6, c + 1.6, 11.6, 13.8, ZB, { vidrio: MED, marco: MAR, nx: 3, ny: 1 });
  }
}
