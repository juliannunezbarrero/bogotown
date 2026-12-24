export const medidas = { ancho: 27.9, fondo: 27.6, alto: 8.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9694a, LAD2 = 0x96593f, TEJA = 0x8e9294, JUNTA = 0x74787a;
  const BORDE = 0x5f6060, CONC = 0xa39c90, VID = 0x35434c, MARCO = 0x3b3a38;
  const S = 0.5; // the left roof is one step higher than the right one
  // roof height: rises from the street to a ridge at z = 20, then falls to the back
  const h = (z, o) => (z <= 20 ? 3.6 + 0.2 * z : 7.6 - 0.25 * (z - 20)) + o;

  // wall following the roof slope, with plinth and metal roof edge
  const muro = (ax, az, bx, bz, o, col = LAD) => {
    const ha = h(az, o), hb = h(bz, o), f = 0.2, b = 0.35;
    cuad([ax, 0, az], [bx, 0, bz], [bx, b, bz], [ax, b, az], 'concreto', CONC);
    cuad([ax, b, az], [bx, b, bz], [bx, hb - f, bz], [ax, ha - f, az], 'ladrillo', col);
    cuad([ax, ha - f, az], [bx, hb - f, bz], [bx, hb, bz], [ax, ha, az], 'metal', BORDE);
  };
  const cubierta = (o, a, b, c, d) => {
    const p = q => [q[0], h(q[1], o), q[1]];
    cuad(p(a), p(b), p(c), p(d), 'metal', TEJA);
  };

  // inner solid cores
  caja(7.4, 14.3, 0, 3.9, 2.4, 20, 'ladrillo', LAD);
  caja(0.3, 14.5, 0, 5.9, 11.7, 27, 'ladrillo', LAD);
  caja(14.6, 24.4, 0, 3.5, 3.0, 19.7, 'ladrillo', LAD);

  // ---- street side walls ----
  muro(0.1, 11.4, 6.7, 11.1, S);
  muro(6.7, 11.1, 7.2, 1.6, S);
  muro(7.2, 1.6, 14.4, 2.2, S);
  muro(14.4, 2.2, 14.3, 0, 0);
  muro(14.3, 0, 17.8, 0.2, 0, LAD2);
  muro(17.8, 0.2, 19.4, 2.8, 0);
  muro(19.4, 2.8, 24.7, 2.1, 0);
  muro(24.7, 2.1, 27.9, 11.8, 0);

  // ---- right side, with the tall recessed window slot near the high end ----
  const r0 = 17.4, r1 = 19.2, rt = 6.6, rx = 27.5;
  muro(27.9, 11.8, 27.9, r0, 0);
  muro(27.9, r1, 27.9, 19.9, 0);
  cuad([27.9, rt, r0], [27.9, rt, r1], [27.9, h(r1, 0) - 0.2, r1], [27.9, h(r0, 0) - 0.2, r0], 'ladrillo', LAD);
  cuad([27.9, h(r0, 0) - 0.2, r0], [27.9, h(r1, 0) - 0.2, r1], [27.9, h(r1, 0), r1], [27.9, h(r0, 0), r0], 'metal', BORDE);
  pano('der', r0, r1, 0, rt, rx, 'ladrillo', LAD2);
  cuad([rx, 0, r0], [27.9, 0, r0], [27.9, rt, r0], [rx, rt, r0], 'ladrillo', LAD2);
  cuad([rx, 0, r1], [27.9, 0, r1], [27.9, rt, r1], [rx, rt, r1], 'ladrillo', LAD2);
  cuad([rx, rt, r0], [27.9, rt, r0], [27.9, rt, r1], [rx, rt, r1], 'concreto', CONC);
  ventana('der', r0 + 0.15, r1 - 0.15, 4.7, 6.4, rx, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('der', r0 + 0.15, r1 - 0.15, 2.4, 4.1, rx, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('der', r0 + 0.15, r1 - 0.15, 0.4, 1.9, rx, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---- back walls ----
  muro(27.9, 19.9, 17.5, 20, 0);
  muro(17.5, 20, 15, 21.3, 0);
  muro(15, 21.3, 14.8, 27.2, S);
  muro(14.8, 27.2, 0, 27.6, S);
  // left gable: peak at the ridge
  muro(0, 27.6, 0.05, 20, S);
  muro(0.05, 20, 0.1, 11.4, S);

  // ---- roof, lower right plane ----
  cubierta(0, [14.3, 0], [17.8, 0.2], [19.4, 2.8], [14.4, 2.2]);
  cubierta(0, [14.4, 2.2], [19.4, 2.8], [17.5, 20], [14.96, 20]);
  cubierta(0, [19.4, 2.8], [27.9, 11.8], [27.9, 19.9], [17.5, 20]);
  cubierta(0, [19.4, 2.8], [24.7, 2.1], [26.3, 6.95], [27.9, 11.8]);
  cubierta(0, [14.96, 20], [17.5, 20], [16.25, 20.65], [15, 21.3]);
  // ---- roof, upper left planes ----
  cubierta(S, [7.2, 1.6], [14.4, 2.2], [14.68, 11.1], [6.7, 11.1]);
  cubierta(S, [0.1, 11.4], [6.7, 11.1], [14.96, 20], [0.05, 20]);
  cubierta(S, [6.7, 11.1], [14.68, 11.1], [14.82, 15.55], [14.96, 20]);
  cubierta(S, [0.05, 20], [14.96, 20], [14.8, 27.2], [0, 27.6]);
  cubierta(S, [14.96, 20], [15, 21.3], [14.9, 24.25], [14.8, 27.2]);

  // brick step between both roofs
  const paso = (ax, az, bx, bz) => {
    cuad([ax, h(az, 0), az], [bx, h(bz, 0), bz], [bx, h(bz, S) - 0.12, bz], [ax, h(az, S) - 0.12, az], 'ladrillo', LAD);
    cuad([ax, h(az, S) - 0.12, az], [bx, h(bz, S) - 0.12, bz], [bx, h(bz, S), bz], [ax, h(az, S), az], 'metal', BORDE);
  };
  paso(14.4, 2.2, 14.96, 20);
  paso(14.96, 20, 15, 21.3);

  // standing seams of the metal sheets
  const e = 0.025;
  for (let x = 0.8; x < 14.3; x += 0.9) {
    const z0 = x < 7.3 ? 11.5 : 2.3;
    inclinado(x, x + 0.06, h(z0, S) + e, z0, h(20, S) + e, 20, 'metal', JUNTA);
    inclinado(x, x + 0.06, h(20, S) + e, 20, h(27.1, S) + e, 27.1, 'metal', JUNTA);
  }
  for (let x = 15.3; x < 27.7; x += 0.9) {
    const z0 = x < 24.6 ? 2.9 : 2.5 + (x - 24.6) * 3.04;
    inclinado(x, x + 0.06, h(z0, 0) + e, z0, h(19.85, 0) + e, 19.85, 'metal', JUNTA);
  }

  // ---- street windows, in shallow concrete surrounds set into the oblique walls ----
  const vf = (a0, a1, y0, y1, p, nx, ny) => {
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.1, y1 + 0.1, p, p + 0.3, 'concreto', CONC);
    ventana('frente', a0, a1, y0, y1, p, { vidrio: VID, marco: MARCO, nx, ny });
  };
  for (let i = 0; i < 4; i++) {
    const a = 7.75 + i * 1.65;
    vf(a, a + 1.15, 1.0, 2.9, 1.6 + (a - 7.2) * 0.0833, 2, 2);
  }
  for (let i = 0; i < 3; i++) {
    const a = 19.95 + i * 1.6;
    vf(a, a + 1.1, 1.0, 2.7, 2.8 - (a + 1.1 - 19.4) * 0.132, 2, 2);
  }
  for (let i = 0; i < 3; i++) {
    const a = 0.8 + i * 2.0;
    vf(a, a + 1.3, 3.6, 5.0, 11.4 - (a + 1.3 - 0.1) * 0.0455, 2, 1);
  }
  // entrance in the front projection
  vf(14.95, 17.15, 0.12, 2.5, 0.04, 4, 1);
  caja(14.6, 17.5, 2.75, 2.9, -0.6, 0.3, 'concreto', CONC);

  // ---- back windows ----
  for (let i = 0; i < 4; i++) {
    const a = 2.6 + i * 2.9, p = 27.6 - a * 0.027;
    caja(a - 0.1, a + 1.6, 2.9, 4.6, p - 0.3, p, 'concreto', CONC);
    ventana('fondo', a, a + 1.5, 3.0, 4.5, p, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  for (let i = 0; i < 3; i++) {
    const a = 18.8 + i * 2.9;
    ventana('fondo', a, a + 1.5, 3.4, 4.9, 20, { vidrio: VID, marco: MARCO, nx: 2 });
    caja(a - 0.1, a + 1.6, 3.3, 5.0, 19.7, 20, 'concreto', CONC);
  }
}
