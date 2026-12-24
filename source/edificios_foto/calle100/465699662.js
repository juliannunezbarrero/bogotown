export const medidas = { ancho: 22.1, fondo: 34.2, alto: 29.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa5a198, CON2 = 0x96928a, JUNTA = 0x6f6c66;
  const LAD = 0xa9653f, LAD2 = 0x9c5b39;
  const NEG = 0x222428, VID = 0x5f6b74, VOSC = 0x343c43;
  const MOR = 0x47246f, AMA = 0xf0c437;
  const L = 4.6, R = 18.9, ZF = 1.5, ZB = 24.5;
  const Y0 = 3.9, H = 2.9, N = 8, WB = 0.55, WH = 2.1;
  const YL = 27.4, YC = 27.6, YP = 7;
  const tri = (a, b, c, m, col) =>
    cuad(a, b, c, [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2], m, col);

  // ---------- Brick tower: core ----------
  caja(L + 0.3, R - 0.3, Y0, 27.0, ZF, ZB, 'ladrillo', LAD);
  techo(L + 0.3, R - 0.3, ZF, ZB, 27.03, 'concreto', 0x77756f);
  caja(L + 0.3, R - 0.3, 27.0, YL, ZF, ZF + 0.25, 'ladrillo', LAD);
  caja(L + 0.3, R - 0.3, 27.0, YL, ZB - 0.25, ZB, 'ladrillo', LAD);

  // ---------- Side walls, with the windows really recessed ----------
  const lado = (cara, x0, x1, p, cols, zBajo, col) => {
    caja(x0, x1, Y0, Y0 + WB, ZF, ZB, 'ladrillo', col);
    for (let j = 0; j < N; j++) {
      const a = Y0 + j * H + WB, b = a + WH;
      const top = j === N - 1 ? YL : b + H - WH;
      caja(x0, x1, b, top, ZF, ZB, 'ladrillo', col);
      let z = ZF;
      for (const c of cols) {
        caja(x0, x1, a, b, z, c[0], 'ladrillo', col);
        z = c[1];
        if (a < YP && c[1] > zBajo) continue;
        ventana(cara, c[0], c[1], a, b, p, {vidrio: VOSC, marco: NEG, nx: c[1] - c[0] > 1.3 ? 2 : 1, ny: 1});
      }
      caja(x0, x1, a, b, z, ZB, 'ladrillo', col);
    }
    caja(x0 - 0.02, x1 + 0.02, YL, YL + 0.06, ZF, ZB, 'concreto', CON2);
  };
  lado('der', R - 0.3, R, R - 0.28,
    [[4.2, 5.7], [7.8, 10.2], [13, 15.2], [17.4, 19.2], [21.2, 22.8]], 11.5, LAD);
  lado('izq', L, L + 0.3, L + 0.28,
    [[3.4, 4.5], [6.1, 7.4], [9, 10.3], [11.8, 13.1], [15, 16.3], [18, 19.3], [21, 22.3]], 13.5, LAD2);

  // ---------- Back of the tower ----------
  rejilla(L + 0.6, R - 0.6, Y0 + H, Y0 + N * H, 5, N - 1, (a0, a1, y0) => {
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0 + WB + 0.1, y0 + WB + WH - 0.1, ZB, {vidrio: VOSC, marco: NEG, nx: 2, ny: 1});
  });

  // ---------- Projecting concrete front ----------
  const X0 = 5.9, X1 = 16.9, B0 = 5.3, B1 = 17.5, PW = 0.5, PASO = (X1 - X0 - PW) / 4;
  caja(X0, X1, Y0, YC, 0.35, ZF, 'concreto', CON);
  // spandrels
  for (let j = 0; j <= N; j++) {
    const a = j === 0 ? Y0 : Y0 + (j - 1) * H + WB + WH;
    const b = j === N ? YC : Y0 + j * H + WB;
    caja(X0, X1, a, b, 0.15, 0.35, 'concreto', CON);
    cuad([X0, a, 0.15], [X1, a, 0.15], [X1, a, 0.35], [X0, a, 0.35], 'concreto', CON2);
  }
  // soffit
  cuad([X0, Y0, 0.15], [X1, Y0, 0.15], [B1, Y0, ZF], [B0, Y0, ZF], 'concreto', CON2);
  // piers
  for (let i = 0; i < 5; i++) {
    const a = X0 + i * PASO, b = a + PW, medio = i > 0 && i < 4;
    const yb = medio ? Y0 - 0.25 : Y0;
    caja(a, b, yb, YC, 0.02, 0.35, 'concreto', CON);
    for (let j = 0; j < N; j++) {
      const y = Y0 + j * H + WB - 0.12;
      pano('frente', a, b, y, y + 0.03, 0.012, 'liso', JUNTA);
    }
    if (medio) {
      cuad([a, yb, 0.02], [b, yb, 0.02], [b, Y0, 1.2], [a, Y0, 1.2], 'concreto', CON2);
      tri([a, yb, 0.02], [a, Y0, 0.02], [a, Y0, 1.2], 'concreto', CON2);
      tri([b, yb, 0.02], [b, Y0, 0.02], [b, Y0, 1.2], 'concreto', CON2);
    }
  }
  // splayed sides and the large end brackets
  for (const s of [[X0, B0, X0 + PW, -1], [X1, B1, X1 - PW, 1]]) {
    const f = s[0], b = s[1], n = s[2], d = s[3] * 0.012;
    cuad([f, Y0, 0.02], [b, Y0, ZF], [b, YC, ZF], [f, YC, 0.02], 'concreto', CON);
    tri([f, YC, 0.02], [b, YC, ZF], [f, YC, ZF], 'concreto', CON2);
    for (let j = 0; j < N; j++) {
      const y = Y0 + j * H + WB - 0.12;
      cuad([f + d, y, 0.02], [b + d, y, ZF], [b + d, y + 0.03, ZF], [f + d, y + 0.03, 0.02], 'liso', JUNTA);
    }
    cuad([f, Y0, 0.02], [n, Y0, 0.02], [n, 2.2, ZF], [b, 2.2, ZF], 'concreto', 0x858179);
    tri([f, Y0, 0.02], [b, Y0, ZF], [b, 2.2, ZF], 'concreto', CON);
    tri([n, Y0, 0.02], [n, Y0, ZF], [n, 2.2, ZF], 'concreto', CON2);
  }
  // dark coping
  caja(X0, X1, YC, YC + 0.1, 0.0, 0.4, 'metal', 0x35363a);

  // front windows: large pane above, low divided strip below
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < 4; i++) {
      const a = X0 + i * PASO + PW, b = a + PASO - PW, y = Y0 + j * H + WB;
      ventana('frente', a, b, y + 0.38, y + WH, 0.34, {vidrio: VID, marco: NEG, nx: 1, ny: 1});
      ventana('frente', a, b, y, y + 0.38, 0.34, {vidrio: 0x525d66, marco: NEG, nx: 2, ny: 1});
    }
  }
  // open awning vents
  for (const v of [[1, 2], [2, 2], [0, 3], [2, 4], [2, 5], [3, 5]]) {
    const a = X0 + v[0] * PASO + PW, y = Y0 + v[1] * H + WB;
    const m = v[0] === 2 && v[1] === 2 ? a + 0.05 : a + 1.05;
    cuad([m, y + 0.38, 0.29], [m + 1.02, y + 0.38, 0.29], [m + 1.02, y + 0.14, -0.06], [m, y + 0.14, -0.06], 'metal', 0x2b2e33);
  }

  // ---------- Ground floor ----------
  const S0 = 6.75, S1 = 15.2;
  caja(L, R, 0, Y0, 2.3, ZB, 'ladrillo', LAD);
  caja(L, S0, 0, Y0, ZF, 2.3, 'ladrillo', LAD);
  caja(S1, R, 0, Y0, ZF, 2.3, 'ladrillo', LAD);
  caja(S0, S1, 2.6, Y0, ZF, 2.3, 'ladrillo', LAD);
  cuad([S0, 2.6, ZF], [S1, 2.6, ZF], [S1, 2.6, 2.3], [S0, 2.6, 2.3], 'liso', 0x3a3a3c);
  // black frame to the left of the shop
  caja(S0, S0 + 0.25, 0, 3.6, 1.42, 2.3, 'metal', NEG);
  caja(6.2, S0, 3.48, 3.6, 1.42, ZF, 'metal', NEG);
  // glazing
  caja(7.0, 10.4, 0, 2.6, 2.0, 2.3, 'liso', 0x2a2b2e);
  caja(12.9, S1, 0, 2.6, 2.0, 2.3, 'liso', 0x2a2b2e);
  ventana('frente', 7.0, 10.4, 0.12, 2.6, 1.99, {vidrio: 0x46525a, marco: NEG, nx: 3, ny: 1});
  ventana('frente', 12.9, S1, 0.12, 2.6, 1.99, {vidrio: 0x46525a, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 10.4, 12.9, 0.02, 2.2, 2.28, {vidrio: 0x3b464e, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 10.4, 12.9, 2.2, 2.6, 2.28, {vidrio: 0x3b464e, marco: NEG, nx: 1, ny: 1});
  aviso('frente', 11.1, 12.2, 2.3, 2.48, 2.2, 'Calle 100 No. 19A-50', {fondo: 0x2c3f86, tinta: 0xffffff});
  // posters
  for (const q of [[8.35, 9.35], [13.5, 14.5]]) {
    pano('frente', q[0], q[1], 0.95, 2.3, 1.91, 'liso', 0xf1eff2);
    aviso('frente', q[0] + 0.12, q[1] - 0.12, 1.4, 2.05, 1.9, '10%', {fondo: 0xb79acb, tinta: 0xffffff});
    pano('frente', q[0] + 0.15, q[1] - 0.15, 1.08, 1.2, 1.9, 'liso', MOR);
  }
  pano('frente', 10.55, 10.95, 0.1, 1.75, 2.19, 'liso', 0x3f9ed0);
  // shop sign
  caja(7.0, S1, 2.6, 3.3, 1.42, ZF, 'liso', MOR);
  cuad([7.0, 2.6, 1.42], [S1, 2.6, 1.42], [S1, 2.6, ZF], [7.0, 2.6, ZF], 'liso', MOR);
  cuad([7.0, 2.6, 1.405], [8.75, 2.6, 1.405], [9.1, 3.3, 1.405], [7.0, 3.3, 1.405], 'liso', AMA);
  tri([14.45, 3.3, 1.405], [S1, 3.3, 1.405], [S1, 2.6, 1.405], 'liso', AMA);
  cuad([10.15, 2.95, 1.405], [10.38, 2.95, 1.405], [10.65, 3.2, 1.405], [10.42, 3.2, 1.405], 'liso', AMA);
  cuad([10.15, 2.95, 1.405], [10.42, 2.7, 1.405], [10.65, 2.7, 1.405], [10.38, 2.95, 1.405], 'liso', AMA);
  aviso('frente', 10.75, 14.2, 2.66, 3.24, 1.405, 'Droguería Colsubsidio', {fondo: MOR, tinta: 0xffffff});
  aviso('frente', 10.6, 12.6, 3.42, 3.64, 1.49, 'CALLE 100 Nº 19A-50', {fondo: LAD, tinta: 0x2a211c});
  // display case and small plates
  caja(5.65, 6.5, 0.9, 2.05, 1.4, ZF, 'metal', 0x9a9c9b);
  ventana('frente', 5.75, 6.4, 1.15, 1.95, 1.4, {vidrio: 0x4d5a58, marco: 0x7d807f, nx: 2, ny: 2});
  caja(6.56, 6.7, 1.45, 1.85, 1.44, ZF, 'liso', 0xd8d8d4);
  caja(15.75, 15.95, 2.0, 2.3, 1.45, ZF, 'liso', 0xd9cfa8);

  // entrance beam with the tower name, turning the right corner
  caja(17.55, R, 3.15, 3.65, 1.42, ZF, 'concreto', 0xb4b1a9);
  caja(R, 18.98, 3.15, 3.65, 1.42, 11.5, 'concreto', 0xb4b1a9);
  aviso('frente', 17.6, 18.85, 3.25, 3.55, 1.41, 'INTERNATIONAL TOWER', {fondo: 0xb4b1a9, tinta: 0x55534f});
  aviso('der', 2.0, 5.6, 3.22, 3.58, 18.99, 'INTERNATIONAL TOWER', {fondo: 0xb4b1a9, tinta: 0x55534f});
  // right side: stone plinth, entrance and window
  caja(R, 18.96, 0, 0.6, ZF, 7.6, 'liso', 0x35363a);
  ventana('der', 8.0, 10.4, 0.05, 2.6, R, {vidrio: 0x2f373d, marco: NEG, nx: 2, ny: 1});
  ventana('der', 4.6, 6.0, 1.1, 2.6, R, {vidrio: VOSC, marco: NEG, nx: 1, ny: 1});
  // left side: large printed panel
  caja(L - 0.06, L, 0.3, 2.7, 4.6, 9.4, 'metal', 0x4a4a4c);
  pano('izq', 4.7, 9.3, 0.4, 2.6, L - 0.07, 'liso', 0xd6d0cb);
  pano('izq', 5.6, 6.7, 0.4, 2.2, L - 0.08, 'liso', 0xb58f7d);
  pano('izq', 7.4, 8.3, 0.4, 2.0, L - 0.08, 'liso', 0x9b8f8c);

  // ---------- Low left wing over the garage passage ----------
  const G = 13.5;
  caja(0, L, 3.3, YP, G, ZB, 'ladrillo', LAD2);
  caja(0, 0.45, 0, 3.3, G, ZB, 'ladrillo', LAD2);
  caja(0.45, L, 0, 3.3, 18, ZB, 'liso', 0x1d1d1f);
  cuad([0.45, 3.3, G], [L, 3.3, G], [L, 3.3, 18], [0.45, 3.3, 18], 'concreto', 0x55524d);
  caja(0.45, L, 2.5, 3.3, G + 0.6, G + 0.85, 'ladrillo', 0x7c482e);
  for (let i = 0; i < 3; i++) {
    const a = 0.75 + i * 1.2;
    ventana('frente', a, a + 0.85, 4.0, 5.9, G, {vidrio: VID, marco: NEG, nx: 1, ny: 1});
    ventana('frente', a, a + 0.85, 2.65, 3.15, G + 0.6, {vidrio: VOSC, marco: NEG, nx: 1, ny: 1});
  }
  techo(0, L, G, ZB, YP + 0.02, 'concreto', 0x86837c);
  baranda('frente', 0.1, 4.5, YP, G + 0.1, {alto: 1.2, color: 0x1e1f22, cada: 0.22});
  baranda('izq', G + 0.1, ZB, YP, 0.1, {alto: 1.2, color: 0x1e1f22, cada: 0.4});

  // ---------- Low right wing and rear podium ----------
  caja(R, 21.95, 0, YP, 11.6, ZB, 'ladrillo', LAD);
  techo(R, 21.95, 11.6, ZB, YP + 0.02, 'concreto', 0x86837c);
  ventana('frente', 19.5, 21.4, 4.3, 6.2, 11.6, {vidrio: VOSC, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 19.6, 21.3, 0.05, 2.6, 11.6, {vidrio: 0x2f373d, marco: NEG, nx: 2, ny: 1});
  caja(0, 21.95, 0, YP, ZB, 34.15, 'ladrillo', LAD2);
  techo(0, 21.95, ZB, 34.15, YP + 0.02, 'concreto', 0x86837c);
  caja(0, 21.95, YP, YP + 0.5, 33.9, 34.15, 'ladrillo', LAD2);
  caja(21.7, 21.95, YP, YP + 0.5, 11.6, 33.9, 'ladrillo', LAD);
  for (let i = 0; i < 6; i++) {
    const a = 1.2 + i * 3.5;
    ventana('fondo', a, a + 1.9, 4.2, 6.0, 34.15 - 0.02, {vidrio: VOSC, marco: NEG, nx: 2, ny: 1, saliente: 0.05});
  }
  for (let i = 0; i < 4; i++) {
    const z = 15 + i * 4.6;
    ventana('der', z, z + 2, 4.3, 6.1, 21.95, {vidrio: VOSC, marco: NEG, nx: 2, ny: 1});
  }

  // ---------- Roof: lift and stair housing, equipment ----------
  caja(8.6, 14.6, 27.0, 29.7, 12, 18, 'ladrillo', LAD2);
  caja(8.5, 14.7, 29.7, 29.8, 11.9, 18.1, 'concreto', CON2);
  pano('frente', 11.0, 11.9, 27.05, 29.1, 11.98, 'metal', 0x4b4e52);
  caja(6.5, 8.0, 27.0, 28.0, 19.5, 21.5, 'metal', 0x8f9496);
  caja(15.2, 16.8, 27.0, 27.9, 20, 22, 'metal', 0x8f9496);
}
