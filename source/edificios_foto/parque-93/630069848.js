export const medidas = { ancho: 40, fondo: 28, alto: 24.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0684c, LAD2 = 0x98543c, CON = 0x9c988c, CON2 = 0x85827a;
  const VID = 0x6f8290, OSC = 0x2c3438, CLA = 0xb4bab8, MAR = 0xa9adad, MET = 0x8b9092;
  const F = 1.2, G = 2.1, PB = 3.0;      // facade plane, recessed glass plane, ground floor glass plane
  const X0 = 5, X1 = 35, ZR = 22.8;

  // horizontal face seen from below
  const sof = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- main volumes ----------
  caja(X0, X1, 0, 3.5, PB, ZR, 'ladrillo', LAD);
  caja(X0, X1, 3.5, 22, G, ZR, 'ladrillo', LAD);
  caja(5.6, 34.4, 0, 22, ZR, 27.7, 'ladrillo', LAD);

  // ground floor corner piers
  caja(5, 5.9, 0, 3.5, F + 0.15, PB, 'ladrillo', LAD);
  caja(5.9, 7, 0, 3.5, F, PB, 'ladrillo', LAD);
  caja(33, 34.1, 0, 3.5, F, PB, 'ladrillo', LAD);
  caja(34.1, 35, 0, 3.5, F + 0.15, PB, 'ladrillo', LAD);
  // slightly set back corner strips, full height
  caja(5, 5.9, 3.5, 22.6, F + 0.15, G, 'ladrillo', LAD);
  caja(34.1, 35, 3.5, 22.6, F + 0.15, G, 'ladrillo', LAD);

  // ---------- front brick layer with openings ----------
  const FX0 = 5.9, FX1 = 34.1;
  const fila = (y0, y1, ops) => {
    let x = FX0;
    for (const o of ops) {
      caja(x, o[0], y0, y1, F, G, 'ladrillo', LAD);
      sof(o[0], o[1], F, G, y1 - 0.01, 'concreto', CON2);
      x = o[1];
    }
    caja(x, FX1, y0, y1, F, G, 'ladrillo', LAD);
  };
  const p2 = [[6.35, 9.5], [10, 12.1], [13.4, 16.6], [17.6, 19.6], [20.4, 22.4], [23.4, 26.6], [27.9, 30], [30.5, 33.65]];
  const bajas = [[6.35, 11.15], [13.7, 16.2], [18.75, 21.25], [23.8, 26.3], [28.85, 33.65]];
  const altas = [[6.35, 11.15], [13.85, 18.65], [21.35, 26.15], [28.85, 33.65]];

  caja(FX0, FX1, 3.5, 4.4, F, G, 'ladrillo', LAD);
  pano('frente', FX0, FX1, 3.5, 3.76, F - 0.012, 'ladrillo', LAD2);
  sof(7, 33, F, PB, 3.49, 'concreto', CON);
  fila(4.4, 6.7, p2);
  caja(FX0, FX1, 6.7, 7.2, F, G, 'ladrillo', LAD);

  // projecting concrete slabs over the second floor
  for (const s of [[6.15, 9.6], [13.2, 26.8], [30.4, 33.85]]) {
    caja(s[0], s[1], 6.65, 7.2, 0.72, F + 0.05, 'concreto', CON2);
    sof(s[0], s[1], 0.72, F + 0.05, 6.65, 'concreto', CON2);
  }

  // ---------- second floor windows ----------
  p2.forEach((o, i) => {
    if (i === 1 || i === 6) {
      caja(o[0], o[1], 4.4, 6.7, F + 0.3, G, 'ladrillo', LAD);
      ventana('frente', o[0] + 0.02, o[1] - 0.02, 4.42, 6.66, F + 0.3, {vidrio: CLA, marco: MAR, nx: 2});
    } else {
      ventana('frente', o[0] + 0.02, o[1] - 0.02, 4.42, 6.66, G, {vidrio: i % 2 ? VID : CLA, marco: MAR, nx: 2});
      baranda('frente', o[0], o[1], 4.4, F + 0.06, {alto: 0.95, color: MET, cada: 0.8});
      caja(o[0], o[1], 4.85, 4.89, F + 0.04, F + 0.08, 'metal', MET);
    }
  });

  // ---------- double-height bays ----------
  const vano = (a, b, y, k, i) => {
    const w = b - a, t = y + 2.15, top = y + 4.18;
    const cl = (i + k) % 3 !== 1;
    if (w > 4) {
      const m = a + w * 0.6;
      ventana('frente', a + 0.02, m - 0.1, t + 0.2, top, G, {vidrio: cl ? CLA : VID, marco: MAR, nx: 2});
      ventana('frente', m + 0.1, b - 0.02, t + 0.2, top, G, {vidrio: cl ? CLA : VID, marco: MAR});
      caja(m - 0.1, m + 0.1, t + 0.2, top, G - 0.22, G, 'concreto', CON);
      // concrete frame around the sliding door
      caja(a, b, t, t + 0.2, G - 0.45, G, 'concreto', CON);
      sof(a, b, G - 0.45, G, t - 0.005, 'concreto', CON2);
      const d0 = a + 0.85, d1 = b - 0.95;
      caja(d0 - 0.18, d0, y, t, G - 0.45, G, 'concreto', CON);
      caja(d1, d1 + 0.18, y, t, G - 0.45, G, 'concreto', CON);
      ventana('frente', a + 0.02, d0 - 0.2, y + 0.02, t - 0.02, G, {vidrio: CLA, marco: MAR});
      ventana('frente', d0 + 0.02, d1 - 0.02, y + 0.02, t - 0.02, G, {vidrio: VID, marco: MAR, nx: 2});
      ventana('frente', d1 + 0.2, b - 0.02, y + 0.02, t - 0.02, G, {vidrio: VID, marco: MAR});
    } else {
      const m = b - 0.6;
      ventana('frente', a + 0.02, m, t + 0.2, top, G, {vidrio: cl ? CLA : VID, marco: MAR, ny: k === 0 ? 2 : 1});
      ventana('frente', m + 0.02, b - 0.02, t + 0.2, top, G, {vidrio: VID, marco: MAR});
      caja(a, m + 0.1, t, t + 0.2, G - 0.45, G, 'concreto', CON);
      sof(a, m + 0.1, G - 0.45, G, t - 0.005, 'concreto', CON2);
      caja(m - 0.08, m + 0.1, y, t, G - 0.45, G, 'concreto', CON);
      ventana('frente', a + 0.02, m - 0.1, y + 0.02, t - 0.02, G, {vidrio: VID, marco: MAR, nx: 2});
      ventana('frente', m + 0.12, b - 0.02, y + 0.02, t + 0.18, G, {vidrio: VID, marco: MAR});
    }
    // balcony railing with horizontal bars
    baranda('frente', a, b, y, F + 0.06, {alto: 0.95, color: MET, cada: 1.2});
    for (const h of [0.25, 0.48, 0.71])
      caja(a, b, y + h, y + h + 0.03, F + 0.045, F + 0.075, 'metal', MET);
  };
  for (let k = 0; k < 3; k++) {
    const y = 7.2 + 5.2 * k;
    const ops = k === 2 ? altas : bajas;
    fila(y, y + 4.2, ops);
    ops.forEach((o, i) => {
      vano(o[0], o[1], y, k, i);
      pano('frente', o[0], o[1], y + 4.2, y + 4.42, F - 0.012, 'ladrillo', LAD2);
    });
    caja(FX0, FX1, y + 4.2, k === 2 ? 22.85 : y + 5.2, F, G, 'ladrillo', LAD);
  }
  // coping of the front parapet
  caja(FX0, FX1, 22.85, 23, F - 0.06, G + 0.03, 'ladrillo', LAD2);

  // ---------- ground floor ----------
  caja(7, 33, 0, 0.6, F, PB, 'concreto', CON);
  for (let s = 0; s < 3; s++)
    caja(17.8, 22.2, 0, 0.15 * (s + 1), 0.36 + 0.28 * s, F, 'concreto', 0xb5b1a6);
  for (const c of [12.8, 17.6, 22.4, 27.2])
    caja(c - 0.2, c + 0.2, 0.6, 3.5, F + 0.2, PB, 'concreto', 0xaaa69a);
  const vb = {vidrio: OSC, marco: 0x8d9191, ny: 4};
  ventana('frente', 10.3, 12.58, 0.62, 3.45, PB, {...vb, nx: 2});
  ventana('frente', 13.02, 17.38, 0.62, 3.45, PB, {...vb, nx: 2});
  ventana('frente', 17.82, 19.25, 0.62, 3.45, PB, vb);
  ventana('frente', 19.27, 20.65, 0.62, 3.45, PB, {vidrio: OSC, marco: 0xb4b8b8, nx: 2, grosor: 0.09, saliente: 0.1});
  ventana('frente', 20.67, 22.18, 0.62, 3.45, PB, vb);
  ventana('frente', 22.62, 26.98, 0.62, 3.45, PB, {...vb, nx: 3});
  ventana('frente', 27.42, 32, 0.62, 3.45, PB, {...vb, nx: 3});
  // vertical metal ornament on the brick wall by the left end
  caja(8.75, 8.83, 1.2, 3, PB - 0.08, PB, 'metal', 0x6f6a62);
  caja(8.6, 8.98, 2.15, 2.5, PB - 0.12, PB, 'metal', 0x7b766d);
  // utility cabinet on the corner pier
  caja(6, 6.85, 0.1, 1.05, F - 0.05, F, 'metal', 0x747b7d);
  // name sign
  caja(23.2, 24.8, 0.6, 1.15, F + 0.05, F + 0.2, 'concreto', 0x9ea19f);
  aviso('frente', 23.25, 24.75, 0.63, 1.12, F + 0.03, '2 PARK', {fondo: 0x9ea19f, tinta: 0x26292b});

  // ---------- side facades ----------
  const lado = (cara, p) => {
    const Y = j => 7.2 + 2.6 * j;
    const v = (z0, z1, j, h, op) =>
      ventana(cara, z0, z1, Y(j) + 0.75, Y(j) + 0.75 + h, p, {marco: MAR, vidrio: VID, ...op});
    v(5.2, 6.8, -1, 1.3, {vidrio: CLA});
    v(5.0, 6.7, 0, 1.55, {vidrio: OSC, nx: 2});
    v(5.2, 6.9, 2, 1.4, {vidrio: CLA});
    v(5.4, 8.1, 5, 1.4, {vidrio: CLA, nx: 2});
    v(5.2, 9.0, 4, 1.3, {nx: 3});
    v(5.9, 8.2, 3, 0.95, {vidrio: OSC});
    v(6.1, 8.0, 1, 0.95, {vidrio: OSC});
    for (const j of [0, 2, 3, 5]) v(9.7, 10.2, j, 1.35, {});
    for (let j = -1; j < 6; j++) {
      v(12.9, 14.9, j, 1.4, {nx: 2, vidrio: j % 2 ? CLA : VID});
      if (j % 2 === 0) v(11.3, 12.2, j, 1.3, {});
      v(16.6, 17.4, j, 1.2, {});
      v(18.8, 21.2, j, 1.4, {nx: 2, vidrio: j % 3 ? VID : CLA});
    }
  };
  lado('izq', X0);
  lado('der', X1);
  for (let j = 0; j < 7; j++) {
    ventana('izq', 24.3, 26.2, 4.6 + 2.6 * j, 6 + 2.6 * j, 5.6, {vidrio: VID, marco: MAR, nx: 2});
    ventana('der', 24.3, 26.2, 4.6 + 2.6 * j, 6 + 2.6 * j, 34.4, {vidrio: VID, marco: MAR, nx: 2});
  }

  // ---------- back facade ----------
  rejilla(6.6, 33.4, 3.9, 22, 6, 7, (a0, a1, y0, y1, i, j) => {
    const chica = i === 2 || i === 3;
    const m = (a0 + a1) / 2, h = chica ? 0.7 : 1.45;
    ventana('fondo', m - h, m + h, y0 + 0.6, y0 + 2.05, 27.7, {vidrio: (i + j) % 3 ? VID : CLA, marco: MAR, nx: chica ? 1 : 2});
  }, {margenX: 0, margenY: 0});
  ventana('fondo', 9, 13, 0.6, 2.6, 27.7, {vidrio: OSC, marco: MAR, nx: 3});
  ventana('fondo', 18.5, 21.5, 0.05, 2.6, 27.7, {vidrio: OSC, marco: MAR, nx: 2});
  ventana('fondo', 27, 31, 0.6, 2.6, 27.7, {vidrio: OSC, marco: MAR, nx: 3});

  // ---------- roof ----------
  techo(5.25, 34.75, G, ZR, 22.03, 'concreto', 0x8f8b82);
  techo(5.85, 34.15, ZR, 27.45, 22.03, 'concreto', 0x8f8b82);
  caja(X0, X0 + 0.25, 22, 22.6, G, ZR, 'ladrillo', LAD);
  caja(X1 - 0.25, X1, 22, 22.6, G, ZR, 'ladrillo', LAD);
  caja(X0, 5.85, 22, 22.6, ZR - 0.25, ZR, 'ladrillo', LAD);
  caja(34.15, X1, 22, 22.6, ZR - 0.25, ZR, 'ladrillo', LAD);
  caja(5.6, 5.85, 22, 22.6, ZR, 27.7, 'ladrillo', LAD);
  caja(34.15, 34.4, 22, 22.6, ZR, 27.7, 'ladrillo', LAD);
  caja(5.6, 34.4, 22, 22.6, 27.45, 27.7, 'ladrillo', LAD);
  // stair and lift housings
  for (const x of [10.5, 25.5]) {
    caja(x, x + 4, 22, 24.1, 12.5, 17, 'ladrillo', LAD);
    caja(x - 0.08, x + 4.08, 24.1, 24.2, 12.42, 17.08, 'concreto', CON);
  }
  caja(18.6, 21.4, 22, 23.1, 13, 15.5, 'metal', 0x9b9f9f);

  // ---------- side driveways: gates and boundary walls ----------
  const porton = (x0, x1, muro0, muro1) => {
    caja(muro0, muro1, 0, 3.1, 2.4, 22.8, 'ladrillo', LAD);
    caja(x0, x1, 3.1, 3.5, 2.45, 3.05, 'concreto', CON2);
    sof(x0, x1, 2.45, 3.05, 3.1, 'concreto', CON2);
    caja(x0, x0 + 0.1, 0, 3.1, 2.65, 2.8, 'metal', MET);
    caja(x1 - 0.1, x1, 0, 3.1, 2.65, 2.8, 'metal', MET);
    caja((x0 + x1) / 2 - 0.05, (x0 + x1) / 2 + 0.05, 0, 3.1, 2.74, 2.82, 'metal', MET);
    for (let i = 0; i < 11; i++)
      caja(x0, x1, 0.06 + i * 0.275, 0.25 + i * 0.275, 2.68, 2.75, 'metal', 0xa3a5a8);
  };
  porton(0.3, 5, 0, 0.3);
  porton(35, 39.7, 39.7, 40);
}
