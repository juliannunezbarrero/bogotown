export const medidas = { ancho: 24.1, fondo: 22.6, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x7d5443, LAD2 = 0x8a5644, LADOSC = 0x5e4035, BLANCO = 0xcfcbc2, ROJO = 0x7c2c25;
  const MARCO = 0x1f1d1e, CLARO = 0xc3c6c8, MEDIO = 0x8f9aa3, OSC = 0x46525e, GRIS = 0x77756f;
  const X0 = 0.1, X1 = 23.95, F = 0.12, S = 0.4, YB = 2.5, YT = 14.2, YP = 14.6;

  // ---------- main volumes ----------
  caja(X0, X1, YB, YT, 1.5, 10.45, 'ladrillo', LAD);
  caja(4.3, 19.8, 0, YT, 10.45, 14.65, 'ladrillo', LAD);
  caja(X0, X1, 0, YT, 14.65, 22.5, 'ladrillo', LAD);

  // front layer: brick bays and recessed white strips
  caja(X0, 8.2, YB, YT, F, 1.5, 'ladrillo', LAD);
  caja(10.4, 13.7, YB, YT, F, 1.5, 'ladrillo', LAD);
  caja(8.2, 10.4, YB, YT, S, 1.5, 'liso', BLANCO);
  caja(13.7, 15.9, YB, YT, S, 1.5, 'liso', BLANCO);
  caja(15.9, 17.0, YB, YT, F, 1.5, 'ladrillo', LAD);
  caja(17.0, 19.2, YB, 8.1, F, 1.5, 'ladrillo', LAD);
  caja(17.0, 19.2, 10.5, YT, F, 1.5, 'ladrillo', LAD);
  caja(19.2, X1, YB, YT, F, 1.5, 'ladrillo', LAD);

  // ---------- roof and parapets ----------
  techo(X0, X1, 0.5, 10.45, YT + 0.02, 'concreto', 0x8b8780);
  techo(4.3, 19.8, 10.45, 14.65, YT + 0.02, 'concreto', 0x8b8780);
  techo(X0, X1, 14.65, 22.5, YT + 0.02, 'concreto', 0x8b8780);
  [[X0, 8.2], [10.4, 13.7], [15.9, X1]].forEach(([a, b]) => {
    caja(a, b, YT, YP, F, 0.4, 'ladrillo', LAD);
    caja(a, b, YP, YP + 0.05, F - 0.03, 0.42, 'concreto', LADOSC);
    // soldier course above the ground floor
    caja(a, b, YB, 2.82, F - 0.04, F, 'ladrillo', LAD2);
  });
  [[8.2, 10.4], [13.7, 15.9]].forEach(([a, b]) => {
    caja(a, b, YT, YP, S, 0.65, 'liso', BLANCO);
    caja(a, b, YP, YP + 0.05, S - 0.03, 0.67, 'concreto', 0x8f8a82);
  });
  [[0.4, 10.45], [14.65, 22.5]].forEach(([a, b]) => {
    caja(X0, X0 + 0.25, YT, YP, a, b, 'ladrillo', LAD);
    caja(X1 - 0.25, X1, YT, YP, a, b, 'ladrillo', LAD);
  });
  caja(X0, X1, YT, YP, 22.25, 22.5, 'ladrillo', LAD);
  caja(X0, 4.3, YT, YP, 10.2, 10.45, 'ladrillo', LAD);
  caja(19.8, X1, YT, YP, 10.2, 10.45, 'ladrillo', LAD);
  caja(X0, 4.3, YT, YP, 14.65, 14.9, 'ladrillo', LAD);
  caja(19.8, X1, YT, YP, 14.65, 14.9, 'ladrillo', LAD);
  caja(4.3, 4.55, YT, YP, 10.45, 14.65, 'ladrillo', LAD);
  caja(19.55, 19.8, YT, YP, 10.45, 14.65, 'ladrillo', LAD);
  // stair / lift head and secondary chimneys
  caja(9.8, 14.3, YT, 16.25, 10.8, 14.3, 'ladrillo', LAD);
  caja(9.7, 14.4, 16.25, 16.4, 10.7, 14.4, 'concreto', GRIS);
  caja(2.4, 3.6, YT, 15.3, 3.0, 3.9, 'ladrillo', LADOSC);
  caja(20.5, 21.7, YT, 15.3, 3.0, 3.9, 'ladrillo', LADOSC);

  // ---------- projecting chimneys ----------
  [7.1, 15.9].forEach(a => {
    caja(a, a + 1.1, YB, 15.8, -0.35, 0.6, 'ladrillo', LAD);
    caja(a - 0.03, a + 1.13, 15.8, 15.95, -0.38, 0.63, 'concreto', LADOSC);
    caja(a, a + 1.1, YB, 2.82, -0.39, -0.35, 'ladrillo', LAD2);
  });

  // ---------- window helpers ----------
  const barra = (a, b, c, d, p) => caja(a, b, c, d, p - 0.055, p, 'metal', MARCO);
  function vent(a0, a1, y0, y1, p, vidrio, bajo, dintel) {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vidrio, marco: MARCO, grosor: 0.06, saliente: 0.06});
    const w = a1 - a0, yb = bajo ? y0 + (y1 - y0) * 0.3 : y0;
    const m = w * 0.16;
    barra(a0 + m - 0.025, a0 + m + 0.025, yb, y1, p);
    barra(a1 - m - 0.025, a1 - m + 0.025, yb, y1, p);
    if (bajo) {
      barra(a0, a1, yb - 0.03, yb + 0.03, p);
      barra((a0 + a1) / 2 - 0.025, (a0 + a1) / 2 + 0.025, y0, yb, p);
    }
    if (dintel) {
      caja(a0 - 0.05, a1 + 0.05, y1, y1 + 0.07, p - 0.03, p, 'liso', ROJO);
      caja(a0 - 0.05, a1 + 0.05, y0 - 0.12, y0, p - 0.05, p, 'ladrillo', LADOSC);
    }
  }
  function arco(a0, a1, y, alto, p) {
    const c = (a0 + a1) / 2, r = (a1 - a0) / 2, n = 12;
    const pt = (t, k, z) => [c - (r + k) * Math.cos(t), y + (alto + k) * Math.sin(t), z];
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
      const A = pt(t0, 0, p - 0.02), B = pt(t1, 0, p - 0.02);
      cuad([A[0], y, p - 0.02], [B[0], y, p - 0.02], B, A, 'vidrio', OSC);
      cuad(pt(t0, -0.06, p - 0.05), pt(t1, -0.06, p - 0.05), pt(t1, 0.02, p - 0.05), pt(t0, 0.02, p - 0.05), 'metal', MARCO);
      cuad(pt(t0, 0.02, p - 0.03), pt(t1, 0.02, p - 0.03), pt(t1, 0.22, p - 0.03), pt(t0, 0.22, p - 0.03), 'ladrillo', LADOSC);
    }
    [Math.PI * 0.3, Math.PI * 0.7].forEach(t => {
      const e = pt(t, 0, p - 0.05);
      cuad([c - 0.03, y, p - 0.05], [c + 0.03, y, p - 0.05], [e[0] + 0.03, e[1], p - 0.05], [e[0] - 0.03, e[1], p - 0.05], 'metal', MARCO);
    });
  }
  function redonda(c, y, r, p) {
    const n = 16;
    const pt = (i, q, z) => [c + q * Math.cos(2 * Math.PI * i / n), y + q * Math.sin(2 * Math.PI * i / n), z];
    for (let i = 0; i < n; i += 2)
      cuad([c, y, p - 0.02], pt(i, r, p - 0.02), pt(i + 1, r, p - 0.02), pt(i + 2, r, p - 0.02), 'vidrio', MEDIO);
    for (let i = 0; i < n; i++)
      cuad(pt(i, r - 0.05, p - 0.04), pt(i + 1, r - 0.05, p - 0.04), pt(i + 1, r + 0.05, p - 0.04), pt(i, r + 0.05, p - 0.04), 'metal', 0x4a4642);
  }

  // ---------- main facade windows ----------
  const B = [3.2, 5.85, 8.5, 11.15];
  // large living-room windows
  vent(4.4, 7.05, B[0], B[0] + 2, F, CLARO, true, true);
  vent(4.4, 7.05, B[1], B[1] + 2, F, CLARO, true, true);
  vent(4.4, 7.05, B[2], B[2] + 2, F, MEDIO, true, true);
  vent(17.05, 19.7, B[0], B[0] + 2, F, CLARO, true, true);
  vent(17.05, 19.7, B[1], B[1] + 2, F, CLARO, true, true);
  // arched top-floor windows
  [[4.4, 7.05, 0.92, 0xb59a94], [11.1, 13.0, 0.8, CLARO], [17.05, 19.7, 0.92, CLARO]].forEach(([a, b, h, g]) => {
    vent(a, b, B[3], 12.8, F, g, true, false);
    arco(a, b, 12.8, h, F);
  });
  // outer bedroom windows
  [[1.1, 3.3], [20.8, 23.0]].forEach(([a, b], k) => {
    vent(a, b, 3.85, 5.2, F, CLARO, false, true);
    vent(a, b, 6.5, 7.85, F, CLARO, false, true);
    vent(a, b, 9.15, 10.5, F, MEDIO, false, true);
    vent(a, b, 11.65, 12.8, F, k ? OSC : MEDIO, false, true);
  });
  // open casement on the top right window
  caja(22.93, 22.98, 11.68, 12.78, -0.33, F, 'metal', 0x9a9da0);
  // central bay
  vent(11.0, 13.1, 3.85, 5.2, F, CLARO, false, true);
  vent(11.0, 13.1, 6.5, 7.85, F, OSC, false, true);
  vent(11.1, 13.0, 8.5, 10.5, F, CLARO, true, true);
  // white strips
  [[8.2, 10.4], [13.7, 15.9]].forEach(([a, b], k) => {
    const g = [CLARO, OSC, k ? CLARO : MEDIO, CLARO];
    for (let j = 0; j < 4; j++)
      vent(a + 0.04, b - 0.04, B[j], j === 3 ? 12.75 : B[j] + 2, S, g[j], true, false);
    redonda((a + b) / 2, 13.55, 0.46, S);
  });

  // ---------- fourth-floor loggia, right side ----------
  pano('frente', 17.0, 19.2, 8.1, 10.5, 1.48, 'liso', 0x6b2a22);
  for (let i = 1; i < 8; i++)
    caja(17.0 + i * 0.275 - 0.012, 17.0 + i * 0.275 + 0.012, 8.1, 10.5, 1.45, 1.48, 'liso', 0x4c1d18);
  ventana('frente', 17.2, 18.4, 8.15, 10.2, 1.45, {vidrio: 0x353c42, marco: 0x4c1d18, nx: 2});
  caja(17.0, 19.6, 8.1, 9.1, -0.4, F, 'ladrillo', LAD);
  caja(17.0, 19.6, 8.0, 8.1, -0.34, F, 'ladrillo', LADOSC);
  caja(17.0, 19.6, 9.1, 9.16, -0.43, F, 'ladrillo', LADOSC);
  for (let i = 0; i < 8; i++) {
    const a = 17.15 + i * 0.29, h = 0.16 + 0.07 * ((i * 3) % 4);
    caja(a, a + 0.3, 9.16, 9.16 + h, -0.33, 0.02, 'liso', i % 3 === 1 ? 0x8c3a4c : 0x3c5130);
  }
  ventana('frente', 19.85, 20.5, 10.15, 10.5, F, {vidrio: OSC, marco: MARCO, grosor: 0.05});

  // ---------- signs ----------
  aviso('frente', 10.85, 13.15, 3.0, 3.5, F - 0.02, 'Monterrey', {fondo: 0x7d5443, tinta: 0x1c1614});
  aviso('frente', 8.85, 9.75, 2.68, 2.93, S - 0.02, '106-46', {fondo: BLANCO, tinta: 0x2a2624});
  aviso('frente', 14.35, 15.25, 2.68, 2.93, S - 0.02, '106-36', {fondo: BLANCO, tinta: 0x2a2624});

  // ---------- open ground floor ----------
  caja(X0, X1, 0, YB, 5.2, 10.45, 'ladrillo', 0x74503f);
  caja(4.2, 15.2, 0, YB, 3.4, 5.2, 'ladrillo', 0x74503f);
  caja(X0, 0.4, 0, YB, F, 5.2, 'ladrillo', LAD);
  caja(23.65, X1, 0, YB, F, 5.2, 'ladrillo', LAD);
  caja(0.4, 23.65, 2.4, YB, 0.16, 5.2, 'liso', ROJO);
  // red pillars
  [[4.0, 4.4], [7.5, 7.9], [10.55, 11.0], [16.5, 16.85], [23.1, 23.65]].forEach(([a, b]) => {
    caja(a, b, 0, 2.4, 0.2, 0.75, 'liso', 0x8a332a);
  });
  // rolling shutters
  function persiana(a, b, p) {
    pano('frente', a, b, 0.05, 2.25, p - 0.02, 'metal', 0x77726b);
    for (let i = 0; i < 11; i++)
      caja(a, b, 0.1 + i * 0.2, 0.13 + i * 0.2, p - 0.04, p, 'metal', 0x514d48);
  }
  persiana(1.1, 3.7, 5.2);
  persiana(4.7, 7.4, 3.4);
  persiana(11.05, 11.75, 3.4);
  // reception glazing and main entrance
  ventana('frente', 8.0, 10.4, 0.05, 2.3, 3.4, {vidrio: 0x3b4347, marco: 0x4a241e, nx: 3, ny: 2});
  ventana('frente', 11.95, 13.5, 0.05, 2.3, 3.4, {vidrio: 0x262b2f, marco: MARCO, nx: 2});
  ventana('frente', 13.55, 15.05, 0.05, 2.3, 3.4, {vidrio: 0x262b2f, marco: MARCO, nx: 3, ny: 2});
  caja(11.95, 15.05, 0, 0.1, 3.0, 3.4, 'concreto', 0x6d625b);
  // metal meter cabinets at the right end of the car port
  caja(22.2, 23.65, 0, 2.1, 4.9, 5.2, 'metal', 0x2b2827);
  for (let i = 1; i < 4; i++)
    caja(22.2 + i * 0.36, 22.23 + i * 0.36, 0.05, 2.05, 4.87, 4.9, 'metal', 0x56504b);
  // brick planter with hedge under the overhang
  caja(4.4, 7.5, 0, 0.55, 0.3, 1.5, 'ladrillo', LAD);
  caja(4.5, 7.4, 0.55, 0.85, 0.4, 1.4, 'liso', 0x77853c);
  caja(7.9, 10.55, 0, 0.55, 0.3, 1.5, 'ladrillo', LAD);
  caja(8.0, 10.45, 0.55, 0.85, 0.4, 1.4, 'liso', 0x6c7b38);

  // ---------- rear facade (inferred) ----------
  const cols = [[1.2, 3.4], [4.8, 7.4], [8.6, 10.4], [13.7, 15.5], [16.7, 19.3], [20.7, 22.9]];
  for (let j = 0; j < 4; j++) {
    cols.forEach(([a, b], i) => {
      const grande = i === 1 || i === 4;
      ventana('fondo', a, b, B[j] + (grande ? 0 : 0.55), B[j] + 1.9, 22.5,
        {vidrio: (i + j) % 3 ? CLARO : MEDIO, marco: MARCO, nx: grande ? 3 : 2});
    });
    ventana('fondo', 11.5, 12.6, B[j] + 0.6, B[j] + 1.7, 22.5, {vidrio: OSC, marco: MARCO});
  }
  cols.forEach(([a, b], i) => {
    const puerta = i === 1 || i === 4;
    ventana('fondo', a, b, puerta ? 0.05 : 0.9, 2.2, 22.5, {vidrio: OSC, marco: MARCO, nx: 2});
  });
  caja(X0, X1, YB, 2.75, 22.5, 22.54, 'ladrillo', LAD2);

  // ---------- side light wells (inferred); outer side walls are blank brick ----------
  for (let j = 0; j < 4; j++) {
    ventana('izq', 11.4, 13.6, B[j] + 0.5, B[j] + 1.9, 4.3, {vidrio: MEDIO, marco: MARCO, nx: 2});
    ventana('der', 11.4, 13.6, B[j] + 0.5, B[j] + 1.9, 19.8, {vidrio: MEDIO, marco: MARCO, nx: 2});
  }
}
