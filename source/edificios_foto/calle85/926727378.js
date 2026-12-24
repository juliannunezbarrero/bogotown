export const medidas = { ancho: 14.3, fondo: 16.2, alto: 26.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c8a74, LAD2 = 0x94826d, CON = 0xaaa69d, CON2 = 0x8f8b82, CLARO = 0xbdbab2;
  const NEGRO = 0x1b1d20, MARCO = 0x24282c, ESM = 0xa9b6ba, OSC = 0x36434b, VERDE = 0x7fa09c;
  const X0 = 4.2, X1 = 12.0, G0 = 5.0, G1 = 11.2;
  const YB = 5.0, HP = 3.4, N = 6, YT = YB + HP * N; // 25.4
  const ZF = 0.3, ZM = 8.0, ZB = 14.8, YR = 22.0;

  // ---------- Ground floor under the tower ----------
  caja(X0, 10.8, 0, YB, 0.6, ZM, 'concreto', CON);
  caja(10.8, 14.1, 0, 4.9, 3.2, ZB, 'concreto', CON);
  caja(X0, 10.8, 0, 4.9, ZM, ZB, 'concreto', CON2);
  // board-marked concrete joints
  for (let i = 1; i < 8; i++) {
    const y = i * 0.6;
    pano('frente', X0, 7.95, y, y + 0.02, 0.59, 'liso', 0x96928a);
  }
  // coping of the low right wing
  caja(12.0, 14.1, 4.9, 5.2, 3.2, 3.45, 'concreto', CON2);
  caja(13.85, 14.1, 4.9, 5.2, 3.45, ZB, 'concreto', CON2);

  // ---------- Tower ----------
  caja(X0, X1, 4.9, YT, ZF, ZM, 'ladrillo', LAD);
  caja(4.6, X1, 4.9, YR, ZM, ZB, 'ladrillo', LAD2);
  // soffits of the overhangs
  cuad([X0, 4.9, ZF], [X1, 4.9, ZF], [X1, 4.9, 0.6], [X0, 4.9, 0.6], 'concreto', CON2);
  cuad([10.8, 4.89, ZF], [X1, 4.89, ZF], [X1, 4.89, 3.2], [10.8, 4.89, 3.2], 'concreto', CON2);

  // brick piers framing the glass, rising above the roof
  caja(X0, G0, 4.4, 26.3, -0.15, 0.6, 'ladrillo', LAD);
  caja(G1, X1, 4.4, 26.3, -0.15, 0.6, 'ladrillo', LAD);
  cuad([X0, 4.4, -0.15], [G0, 4.4, -0.15], [G0, 4.4, 0.6], [X0, 4.4, 0.6], 'concreto', CON2);
  cuad([G1, 4.4, -0.15], [X1, 4.4, -0.15], [X1, 4.4, 0.6], [G1, 4.4, 0.6], 'concreto', CON2);

  // curtain wall: 6 storeys x 4 bays x 3 rows
  for (let f = 0; f < N; f++) {
    const y = YB + f * HP;
    caja(G0, G1, y - 0.1, y + 0.1, -0.08, ZF, 'concreto', CON2);
    cuad([G0, y - 0.1, -0.08], [G1, y - 0.1, -0.08], [G1, y - 0.1, ZF], [G0, y - 0.1, ZF], 'concreto', CON2);
    const filas = [[y + 0.1, y + 1.05], [y + 1.05, y + 2.72], [y + 2.72, y + HP - 0.1]];
    for (let b = 0; b < 4; b++) {
      const w = (G1 - G0) / 4, a = G0 + b * w;
      for (let r = 0; r < 3; r++) {
        const col = r === 1 ? (f < 2 ? OSC : 0x93a3aa) : ESM;
        ventana('frente', a, a + w, filas[r][0], filas[r][1], ZF - 0.02,
          { vidrio: col, marco: MARCO, grosor: 0.06, saliente: 0.07 });
      }
    }
  }
  // top beam
  caja(G0, G1, YT - 0.1, YT + 0.2, -0.08, 0.5, 'metal', 0x3a3e41);

  // ---------- Roof ----------
  techo(X0, X1, ZF, ZM, YT + 0.02, 'concreto', 0x85827b);
  caja(X0, X0 + 0.25, YT, 26.3, 0.6, ZM, 'ladrillo', LAD);
  caja(X1 - 0.25, X1, YT, 26.3, 0.6, ZM, 'ladrillo', LAD);
  caja(X0 + 0.25, X1 - 0.25, YT, 26.0, ZM - 0.25, ZM, 'ladrillo', LAD);
  caja(X0 - 0.03, X0 + 0.28, 26.3, 26.38, -0.15, ZM, 'concreto', CON);
  caja(X1 - 0.28, X1 + 0.03, 26.3, 26.38, -0.15, ZM, 'concreto', CON);
  techo(4.6, X1, ZM, ZB, YR + 0.02, 'concreto', 0x85827b);
  caja(4.6, 4.8, YR, YR + 0.6, 11.8, ZB, 'ladrillo', LAD2);
  caja(X1 - 0.2, X1, YR, YR + 0.6, ZM, ZB, 'ladrillo', LAD2);
  caja(4.8, X1 - 0.2, YR, YR + 0.6, ZB - 0.2, ZB, 'ladrillo', LAD2);
  caja(8.4, 10.4, YT, 26.6, 5.0, 7.0, 'liso', 0xc4c3be);

  // ---------- Concrete core and glazed shaft on the left side ----------
  caja(3.95, 7.0, 0, 26.8, ZM, 9.8, 'concreto', CLARO);
  caja(3.9, 7.05, 26.8, 26.9, ZM - 0.05, 9.85, 'concreto', CON);
  caja(3.6, 6.0, 0, 24.2, 9.8, 11.8, 'vidrio', VERDE);
  for (let f = 0; f < 6; f++) {
    const y0 = 4.7 + f * 3.25;
    ventana('izq', 9.8, 11.8, y0, y0 + 3.25, 3.58, { vidrio: VERDE, marco: 0x35423f, grosor: 0.07, nx: 2, ny: 2 });
  }
  for (let f = 0; f < 6; f++) {
    const y0 = 4.7 + f * 3.25;
    ventana('fondo', 3.6, 4.6, y0, y0 + 3.25, 11.82, { vidrio: VERDE, marco: 0x35423f, grosor: 0.06 });
  }
  // slanted glass crown
  inclinado(3.6, 6.0, 26.0, 9.8, 24.2, 11.8, 'vidrio', VERDE);
  cuad([3.6, 24.2, 9.8], [3.6, 24.2, 11.8], [3.6, 24.22, 11.8], [3.6, 26.0, 9.8], 'vidrio', VERDE);
  cuad([6.0, 24.2, 9.8], [6.0, 24.2, 11.8], [6.0, 24.22, 11.8], [6.0, 26.0, 9.8], 'vidrio', VERDE);
  cuad([3.6, 24.2, 9.8], [3.95, 24.2, 9.8], [3.95, 26.0, 9.8], [3.6, 26.0, 9.8], 'vidrio', VERDE);

  // ---------- Rear block windows ----------
  for (let f = 0; f < 5; f++) {
    const y = YB + f * HP + 1.0;
    ventana('izq', 12.5, 13.9, y, y + 1.6, 4.58, { vidrio: 0x7f929b, marco: MARCO, nx: 2 });
    ventana('der', 10.0, 11.4, y, y + 1.5, X1 + 0.02, { vidrio: 0x6f828b, marco: MARCO, nx: 2 });
    for (let b = 0; b < 3; b++) {
      const a = 5.2 + b * 2.25;
      ventana('fondo', a, a + 1.8, y - 0.1, y + 1.7, ZB + 0.02, { vidrio: 0x7f929b, marco: MARCO, nx: 2 });
    }
    pano('fondo', 4.6, X1, y - 1.1, y - 0.9, ZB + 0.02, 'concreto', CON2);
  }
  ventana('fondo', 5.4, 7.6, 1.0, 3.2, ZB + 0.02, { vidrio: OSC, marco: MARCO, nx: 2 });
  pano('fondo', 9.0, 10.1, 0, 2.3, ZB + 0.02, 'metal', 0x3c4043);

  // ---------- Garage portal on the left ----------
  caja(0, 0.85, 0, 3.6, 0.5, 4.5, 'concreto', CON);
  caja(0, X0, 3.6, 6.0, 0.5, 0.8, 'concreto', CLARO);
  caja(0, X0, 3.6, 4.6, 0.8, 4.5, 'concreto', CON2);
  caja(0, X0, 0, 4.6, 4.5, ZB, 'concreto', CON2);
  cuad([0.85, 3.59, 0.5], [X0, 3.59, 0.5], [X0, 3.59, 4.5], [0.85, 3.59, 4.5], 'concreto', 0x4a4845);
  pano('frente', 0.85, X0, 0, 3.6, 4.47, 'liso', 0x1d1c1b);
  pano('der', 0.8, 4.47, 0, 3.6, 0.87, 'liso', 0x35322f);
  pano('izq', 0.8, 4.47, 0, 3.6, X0 - 0.02, 'liso', 0x3f3a35);
  caja(0.85, 0.95, 0, 3.6, 0.47, 0.6, 'metal', NEGRO);
  caja(0.85, X0, 3.5, 3.6, 0.47, 0.6, 'metal', NEGRO);
  for (let i = 0; i < 6; i++)
    caja(0.95, 1.07, i * 0.25, (i + 1) * 0.25, 0.47, 0.59, 'liso', i % 2 ? 0x1e1e1e : 0xd9a21b);
  for (let i = 1; i < 4; i++)
    pano('frente', 0, X0, 3.6 + i * 0.6, 3.62 + i * 0.6, 0.49, 'liso', 0xa5a199);

  // barrel-vault canopy behind the portal
  const cx = 2.3, rx = 1.65, yv = 6.0, ry = 1.15, zv0 = 3.2, zv1 = 7.6, S = 10;
  caja(cx - rx, cx - rx + 0.1, 4.6, yv, zv0, zv1, 'metal', 0x4b4d4a);
  caja(cx + rx - 0.1, cx + rx, 4.6, yv, zv0, zv1, 'metal', 0x4b4d4a);
  ventana('frente', cx - rx, cx + rx, 4.6, yv, zv0, { vidrio: 0x5c6a69, marco: 0x33352f, nx: 4 });
  for (let i = 0; i < S; i++) {
    const t0 = Math.PI * i / S, t1 = Math.PI * (i + 1) / S;
    const xa = cx - rx * Math.cos(t0), xb = cx - rx * Math.cos(t1);
    const ya = yv + ry * Math.sin(t0), yb = yv + ry * Math.sin(t1);
    cuad([xa, ya, zv0 - 0.15], [xb, yb, zv0 - 0.15], [xb, yb, zv1], [xa, ya, zv1], 'metal', 0x77786f);
    cuad([xa, yv, zv0], [xb, yv, zv0], [xb, yb, zv0], [xa, ya, zv0], 'vidrio', 0x8b9995);
    cuad([xa, yv, zv1], [xb, yv, zv1], [xb, yb, zv1], [xa, ya, zv1], 'vidrio', 0x8b9995);
    const k = 0.92;
    cuad([xa, ya, zv0 - 0.15], [xb, yb, zv0 - 0.15],
      [cx + (xb - cx) * k, yv + (yb - yv) * k, zv0 - 0.15],
      [cx + (xa - cx) * k, yv + (ya - yv) * k, zv0 - 0.15], 'metal', 0x3b3c37);
  }

  // ---------- Entrance and signs ----------
  caja(7.95, 10.75, 3.3, 3.42, 0.48, 0.6, 'metal', NEGRO);
  ventana('frente', 8.0, 9.35, 0.05, 2.65, 0.57, { vidrio: 0x20282c, marco: NEGRO, grosor: 0.1 });
  ventana('frente', 9.35, 10.7, 0.05, 2.65, 0.57, { vidrio: 0x20282c, marco: NEGRO, grosor: 0.1 });
  ventana('frente', 8.0, 10.7, 2.65, 3.3, 0.57, { vidrio: 0x2a3338, marco: NEGRO, grosor: 0.08, nx: 2 });
  caja(9.2, 9.25, 0.9, 1.9, 0.46, 0.6, 'metal', 0x8d9092);
  caja(9.45, 9.5, 0.9, 1.9, 0.46, 0.6, 'metal', 0x8d9092);
  pano('frente', 8.2, 8.5, 2.85, 3.15, 0.48, 'liso', 0xd8b52a);
  aviso('frente', 7.8, 10.7, 3.65, 4.6, 0.57, 'Machos', { fondo: CON, tinta: 0x111111 });
  aviso('frente', 4.7, 6.0, 2.98, 3.28, 0.57, 'EDIFICIO', { fondo: CON, tinta: 0x1c1c1c });
  aviso('frente', 4.7, 6.9, 2.52, 2.96, 0.57, 'MACHOS', { fondo: CON, tinta: 0x1c1c1c });
  aviso('frente', 4.7, 7.7, 2.18, 2.5, 0.57, 'CALLE 85 Nº 10-25', { fondo: CON, tinta: 0x1c1c1c });
  caja(4.8, 5.3, 0.75, 1.1, 0.54, 0.6, 'metal', 0x8a7347);
  caja(4.9, 5.1, 4.0, 4.15, 0.4, 0.6, 'metal', 0xd0d0cc);

  // recessed right-hand wing window
  ventana('frente', 12.2, 13.6, 0.9, 3.4, 3.18, { vidrio: 0x2a3338, marco: NEGRO, grosor: 0.09 });
}
