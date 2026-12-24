export const medidas = { ancho: 14.4, fondo: 26.0, alto: 22.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5c46, LAD2 = 0x8a4e3b, CON = 0x9b968b, CON2 = 0x86827a;
  const VID = 0x52636e, VOSC = 0x20272b, MAR = 0x1d1c1c, VERDE = 0x4c6b34, VERDE2 = 0x64803f;
  const X0 = 0.8, X1 = 13.2, ZB = 25.9, YB = 2.9, H = 2.75, N = 6, YT = 19.8, YP = 20.3, YD = 21.2;

  // horizontal quad (undersides)
  const plano = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);

  // ---------- main volumes ----------
  caja(X0, 9.5, YB, YT, 0.35, ZB, 'ladrillo', LAD);
  caja(9.5, X1, YB, YD, 1.5, 13, 'ladrillo', LAD);
  caja(9.5, X1, YB, YT, 13, ZB, 'ladrillo', LAD);
  plano(X0, 9.5, 0, ZB, YB, 'concreto', CON2);
  plano(9.5, X1, 1.5, ZB, YB, 'concreto', CON2);

  // ---------- ground floor: recessed, on brick columns ----------
  caja(1.6, 12.5, 0, YB, 3.2, 7, 'ladrillo', LAD2);
  caja(X0, X1, 0, YB, 7, ZB, 'ladrillo', LAD);
  caja(X0, 1.9, 0, YB, 0.5, 1.6, 'ladrillo', LAD);
  caja(3.2, 4.4, 0, YB, 0.3, 1.5, 'ladrillo', LAD);
  caja(5.9, 6.5, 0, YB, 1.9, 3.2, 'ladrillo', LAD2);
  caja(8.4, 9.5, 0, YB, 0.2, 1.6, 'ladrillo', LAD);
  caja(12.1, X1, 0, YB, 1.5, 4.2, 'ladrillo', LAD);
  ventana('frente', 1.9, 5.7, 0.35, 2.6, 3.2, {vidrio: VOSC, marco: MAR, nx: 4});
  ventana('frente', 6.7, 8.5, 0.05, 2.6, 3.2, {vidrio: VOSC, marco: MAR, nx: 2});
  ventana('frente', 8.8, 12.0, 0.35, 2.6, 3.2, {vidrio: VOSC, marco: MAR, nx: 3});
  ventana('izq', 3.7, 6.5, 0.4, 2.5, 1.6, {vidrio: VOSC, marco: MAR, nx: 3});
  ventana('der', 4.5, 6.6, 0.4, 2.5, 12.5, {vidrio: VOSC, marco: MAR, nx: 2});

  // ---------- front brick piers ----------
  caja(3.0, 4.5, YB, YP + 0.15, 0, 0.5, 'ladrillo', LAD);
  caja(8.2, 9.5, YB, 22.2, 0, 3.6, 'ladrillo', LAD);
  caja(8.15, 9.55, 22.2, 22.4, 0, 3.65, 'ladrillo', LAD2);

  // ---------- spandrels of the two window bays ----------
  const bahias = [[X0, 3.0], [4.5, 8.2]];
  for (let i = 0; i <= N; i++) {
    const y0 = i === 0 ? YB : 5.55 + (i - 1) * H;
    const y1 = i === N ? YP : 3.9 + i * H;
    bahias.forEach(([a, b]) => {
      caja(a, b, y0, y1, 0.1, 0.36, 'ladrillo', LAD);
      plano(a, b, 0.1, 0.36, y0, 'ladrillo', LAD2);
      if (i < N) caja(a, b, y1, y1 + 0.06, 0.06, 0.36, 'ladrillo', LAD2);
    });
  }
  // soldier course along the base
  pano('frente', X0, 3.0, YB, YB + 0.28, 0.085, 'ladrillo', LAD2);
  pano('frente', 3.0, 4.5, YB, YB + 0.28, -0.015, 'ladrillo', LAD2);
  pano('frente', 4.5, 8.2, YB, YB + 0.28, 0.085, 'ladrillo', LAD2);
  pano('frente', 8.2, 9.5, YB, YB + 0.28, -0.015, 'ladrillo', LAD2);

  // ---------- front windows and balconies ----------
  for (let i = 0; i < N; i++) {
    const s = 3.96 + i * H, t = 5.55 + i * H;
    const op = {vidrio: VID, marco: MAR, grosor: 0.06};
    // left bay, glazed around the corner
    ventana('frente', X0, 3.0, s, t, 0.35, {vidrio: VID, marco: MAR, grosor: 0.06, nx: 2});
    ventana('izq', 0.4, 1.6, s, t, X0, op);
    // wide bay: narrow casement, two large panes, narrow casement
    ventana('frente', 4.5, 4.95, s, t, 0.35, op);
    pano('frente', 4.54, 4.91, s + 0.48, s + 0.54, 0.28, 'metal', MAR);
    ventana('frente', 4.95, 7.75, s, t, 0.35, {vidrio: VID, marco: MAR, grosor: 0.06, nx: 2});
    ventana('frente', 7.75, 8.2, s, t, 0.35, op);
    pano('frente', 7.79, 8.16, s + 0.48, s + 0.54, 0.28, 'metal', MAR);

    // balcony: concrete box with chamfered right corner
    const b = 2.98 + i * H, c = b + 0.95;
    caja(9.5, 12.25, b, c, -0.4, 1.5, 'concreto', CON);
    caja(12.25, 12.85, b, c, 0.3, 1.5, 'concreto', CON);
    cuad([12.25, b, -0.4], [12.85, b, 0.3], [12.85, c, 0.3], [12.25, c, -0.4], 'concreto', CON);
    [b, c].forEach(y =>
      cuad([12.25, y, -0.4], [12.85, y, 0.3], [12.85, y, 0.32], [12.25, y, 0.32], 'concreto', CON));
    plano(9.5, 12.25, -0.4, 1.5, b, 'concreto', CON2);
    plano(12.25, 12.85, 0.3, 1.5, b, 'concreto', CON2);
    // sliding door behind
    ventana('frente', 9.7, 12.3, c, 5.6 + i * H, 1.5, {vidrio: VID, marco: MAR, nx: 3});
    // railing following the outline
    baranda('frente', 9.55, 12.22, c, -0.33, {alto: 0.5, color: MAR, cada: 0.16});
    baranda('der', 0.32, 1.48, c, 12.78, {alto: 0.5, color: MAR, cada: 0.16});
    [0.24, 0.46].forEach(h =>
      cuad([12.22, c + h, -0.33], [12.78, c + h, 0.32], [12.78, c + h + 0.04, 0.32], [12.22, c + h + 0.04, -0.33], 'metal', MAR));
    for (let k = 1; k < 5; k++) {
      const u = k / 5, px = 12.22 + 0.56 * u, pz = -0.33 + 0.65 * u;
      caja(px - 0.012, px + 0.012, c, c + 0.48, pz - 0.012, pz + 0.012, 'metal', MAR);
    }
    // planting
    const largo = [0.9, 0.5, 2.3, 1.9, 1.2, 2.4][i];
    const alto = [0.5, 0.45, 0.2, 0.55, 0.15, 0.3][i];
    caja(12.1 - largo, 12.1, c, c + alto * 0.6, -0.22, 0.1, 'liso', VERDE);
    caja(11.5, 12.0, c, c + alto, -0.2, 0.15, 'liso', VERDE2);
    if (i % 2 === 0) caja(11.0, 11.4, c, c + 0.17, -0.27, -0.05, 'liso', i === 0 ? 0xa8437c : 0xb5503c);
  }

  // ---------- sides: chamfered brick bodies with window strips between ----------
  const cuerpos = [[3.5, 5, 7], [10.5, 12, 14], [17.5, 19, 21]];
  const tiras = [[7.2, 10.3], [14.2, 17.3], [21.3, 25.2]];
  [['izq', X0, 0.1], ['der', X1, 14.3]].forEach(([cara, xi, xo]) => {
    const a = Math.min(xi, xo), b = Math.max(xi, xo);
    const sg = cara === 'izq' ? -1 : 1;
    cuerpos.forEach(([zA, zM, zC], k) => {
      const yt = (cara === 'der' ? 20.9 : 20.4) - k * 0.25;
      caja(a, b, YB, yt, zM, zC, 'ladrillo', LAD);
      cuad([xi, YB, zA], [xo, YB, zM], [xo, yt, zM], [xi, yt, zA], 'ladrillo', LAD);
      [YB, yt].forEach(y =>
        cuad([xi, y, zA], [xo, y, zM], [xo, y, zM + 0.02], [xi, y, zM + 0.02], 'ladrillo', LAD2));
      plano(a, b, zM, zC, YB, 'concreto', CON2);
      // inner face where the body rises above the roof
      pano(cara === 'izq' ? 'der' : 'izq', zA, zC, YT, yt, xi, 'ladrillo', LAD);
    });
    tiras.forEach(([z0, z1]) => {
      const m0 = z0 + (z1 - z0) * 0.38, m1 = z0 + (z1 - z0) * 0.6;
      for (let i = 0; i < N; i++) {
        const s = 3.95 + i * H, t = 5.5 + i * H;
        ventana(cara, z0, m0, s, t, xi, {vidrio: VID, marco: MAR});
        pano(cara, m0, m1, s, t, xi + sg * 0.03, 'concreto', CON);
        ventana(cara, m1, z1, s, t, xi, {vidrio: VID, marco: MAR});
        pano(cara, z0, z1, s - 0.12, s, xi + sg * 0.03, 'concreto', CON);
      }
      ventana(cara, z0 + 0.4, z1 - 0.4, 1.5, 2.4, xi, {vidrio: VOSC, marco: MAR, nx: 3});
    });
  });

  // ---------- back ----------
  for (let i = 0; i < N; i++) {
    const s = 3.95 + i * H, t = 5.5 + i * H;
    ventana('fondo', 1.5, 4.3, s, t, ZB, {vidrio: VID, marco: MAR, nx: 2});
    ventana('fondo', 5.8, 8.2, s, t, ZB, {vidrio: VID, marco: MAR, nx: 2});
    ventana('fondo', 9.7, 12.5, s, t, ZB, {vidrio: VID, marco: MAR, nx: 2});
  }
  ventana('fondo', 6.2, 7.8, 0.05, 2.4, ZB, {vidrio: VOSC, marco: MAR, nx: 2});

  // ---------- roof ----------
  techo(X0, 9.5, 0.36, ZB, YT + 0.02, 'concreto', 0x8b8780);
  techo(9.5, X1, 13, ZB, YT + 0.02, 'concreto', 0x8b8780);
  techo(9.5, X1, 1.5, 13, YD + 0.02, 'concreto', 0x8b8780);
  caja(X0, X0 + 0.2, YT, YP, 0.3, ZB, 'ladrillo', LAD);
  caja(X1 - 0.2, X1, YT, YP, 13, ZB, 'ladrillo', LAD);
  caja(X0, X1, YT, YP, ZB - 0.2, ZB, 'ladrillo', LAD);
  caja(9.5, X1, YD, YD + 0.15, 1.45, 1.75, 'ladrillo', LAD2);
  caja(X1 - 0.25, X1 + 0.03, YD, YD + 0.15, 1.45, 13, 'ladrillo', LAD2);
  // planted edge of the roof terrace
  caja(1.1, 2.9, YT, YP + 0.12, 0.4, 0.8, 'liso', VERDE);
  caja(4.7, 8.0, YT, YP + 0.2, 0.4, 0.85, 'liso', VERDE);
  caja(5.6, 6.4, YT, YP + 0.38, 0.45, 0.8, 'liso', VERDE2);
  // stair and lift housing
  caja(5.2, 9.5, YT, 22.0, 9, 14, 'ladrillo', LAD);
  caja(5.1, 9.6, 22.0, 22.15, 8.9, 14.1, 'concreto', CON2);
  ventana('frente', 6.2, 8.4, 20.5, 21.6, 9, {vidrio: VID, marco: MAR, nx: 2});
}
