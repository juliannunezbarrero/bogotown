export const medidas = { ancho: 7.9, fondo: 28.8, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.9, ZF = 3, ZC = 6, ZB = 13;
  const CREMA = 0xb5aa8c, CREMA2 = 0xa39878, MANCHA = 0x8b8169, LAD = 0x8f5e45, LAD2 = 0x7d523e;
  const TEJA = 0x85867f, TEJA2 = 0x6c6d68, AZUL = 0x7299aa, VINO = 0x5c2029, MARCO = 0x8d8a7e, OSC = 0x343a3c;

  // ---------- Main volume ----------
  caja(0, W, 0, 7, ZF + 0.25, ZB, 'ladrillo', LAD);
  caja(0, W, 0, 8.65, ZF, ZF + 0.25, 'concreto', CREMA);
  // gable side walls
  for (const x of [0.01, W - 0.01]) {
    cuad([x, 7, ZF + 0.2], [x, 8.72, ZF + 0.2], [x, 9.55, ZC], [x, 7, ZB], 'ladrillo', LAD);
  }
  // concrete ties on the brick side
  pano('izq', ZF + 0.25, ZB, 5.45, 5.7, 0.0, 'concreto', 0x94856f);
  pano('izq', 7.6, 7.85, 0, 7, 0.0, 'concreto', 0x94856f);

  // ---------- Oblique right part of the facade, coming forward ----------
  const XA = 5.9, ZA = 3, XB = 7.9, ZO = 1.6;
  const L = Math.sqrt((XB - XA) * (XB - XA) + (ZO - ZA) * (ZO - ZA));
  const dx = (XB - XA) / L, dz = (ZO - ZA) / L;
  const P = (s, y, o) => [XA + dx * s + dz * o, y, ZA + dz * s - dx * o];
  const obl = (s0, s1, y0, y1, o, mat, col) =>
    cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), mat, col);
  obl(0, L, 0, 8.65, 0, 'concreto', CREMA);
  pano('der', ZO, ZF, 0, 8.65, W, 'concreto', CREMA2);

  // projecting slab band between floors and beam under the eaves
  caja(0, XA, 5.45, 5.65, ZF - 0.12, ZF, 'concreto', CREMA2);
  obl(0, L - 0.1, 5.45, 5.65, 0.12, 'concreto', CREMA2);
  cuad(P(0, 5.65, 0), P(L - 0.1, 5.65, 0), P(L - 0.1, 5.65, 0.12), P(0, 5.65, 0.12), 'concreto', CREMA2);
  cuad(P(0, 5.45, 0), P(L - 0.1, 5.45, 0), P(L - 0.1, 5.45, 0.12), P(0, 5.45, 0.12), 'concreto', MANCHA);
  caja(0, XA, 8.3, 8.65, ZF - 0.08, ZF, 'concreto', CREMA2);
  obl(0, L - 0.1, 8.3, 8.65, 0.08, 'concreto', CREMA2);
  // left corner column
  caja(0, 0.35, 0, 8.3, ZF - 0.12, ZF, 'concreto', CREMA2);
  // weathering under sills
  pano('frente', 1.4, 5.75, 6.12, 6.3, ZF - 0.01, 'concreto', MANCHA);
  pano('frente', 0.35, 5.8, 5.65, 5.78, ZF - 0.01, 'concreto', MANCHA);

  // ---------- Windows: flat part ----------
  // top floor
  ventana('frente', 1.4, 3.8, 6.4, 8.0, ZF, { vidrio: 0x92979a, marco: MARCO, nx: 4, ny: 1 });
  ventana('frente', 4.4, 5.72, 6.4, 8.0, ZF, { vidrio: 0x7d1824, marco: MARCO, nx: 3, ny: 1 });
  caja(1.3, 3.9, 6.28, 6.4, ZF - 0.14, ZF, 'concreto', CREMA2);
  caja(4.3, 5.8, 6.28, 6.4, ZF - 0.14, ZF, 'concreto', CREMA2);
  // middle floor, with security grilles
  const rejas = (a0, a1) => {
    ventana('frente', a0, a1, 3.45, 5.05, ZF, { vidrio: OSC, marco: MARCO, nx: 3, ny: 1 });
    caja(a0 - 0.08, a1 + 0.08, 3.33, 3.45, ZF - 0.14, ZF, 'concreto', CREMA2);
    const n = Math.round((a1 - a0) / 0.19);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.015, x + 0.015, 3.45, 5.05, ZF - 0.1, 'metal', 0xb9b6a8);
    }
    for (const y of [3.47, 4.25, 5.0]) caja(a0, a1, y, y + 0.04, ZF - 0.1, ZF, 'metal', 0xb9b6a8);
  };
  rejas(1.4, 3.7);
  rejas(4.4, 5.7);
  // ground floor, hidden behind the boundary wall
  ventana('frente', 1.4, 3.7, 1.0, 2.3, ZF, { vidrio: OSC, marco: MARCO, nx: 3 });
  caja(4.5, 5.5, 0, 2.2, ZF - 0.05, ZF, 'metal', 0x5b5148);

  // ---------- Windows: oblique part ----------
  const ventObl = (y0, y1, vid, barras) => {
    const s0 = 0.35, s1 = L - 0.4, g = 0.07;
    obl(s0, s1, y0, y1, 0.03, 'vidrio', vid);
    obl(s0, s1, y0, y0 + g, 0.07, 'metal', MARCO);
    obl(s0, s1, y1 - g, y1, 0.07, 'metal', MARCO);
    for (let i = 0; i <= 3; i++) {
      const s = s0 + (s1 - s0 - g) * i / 3;
      obl(s, s + g, y0, y1, 0.07, 'metal', MARCO);
    }
    obl(s0 - 0.08, s1 + 0.08, y0 - 0.12, y0, 0.12, 'concreto', CREMA2);
    cuad(P(s0 - 0.08, y0, 0), P(s1 + 0.08, y0, 0), P(s1 + 0.08, y0, 0.12), P(s0 - 0.08, y0, 0.12), 'concreto', CREMA2);
    if (barras) {
      for (let i = 0; i <= 9; i++) {
        const s = s0 + (s1 - s0 - 0.03) * i / 9;
        obl(s, s + 0.03, y0, y1, 0.1, 'metal', 0xb9b6a8);
      }
      obl(s0, s1, 4.25, 4.29, 0.1, 'metal', 0xb9b6a8);
    }
  };
  ventObl(6.4, 8.0, 0x8b9294, false);
  ventObl(3.45, 5.05, OSC, true);

  // satellite dish
  const ds = 1.35, dy = 4.25, R = 0.42;
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3, b = a + Math.PI / 6, c = a + Math.PI / 3;
    cuad(P(ds, dy, 0.28),
      P(ds + R * Math.cos(a), dy + R * Math.sin(a), 0.38),
      P(ds + R * Math.cos(b), dy + R * Math.sin(b), 0.38),
      P(ds + R * Math.cos(c), dy + R * Math.sin(c), 0.38), 'liso', 0xa9bfd0);
  }
  cuad(P(ds - 0.03, dy, 0), P(ds + 0.03, dy, 0), P(ds + 0.03, dy, 0.3), P(ds - 0.03, dy, 0.3), 'metal', 0x777777);
  cuad(P(ds, dy - 0.03, 0), P(ds, dy + 0.03, 0), P(ds, dy + 0.03, 0.3), P(ds, dy - 0.03, 0.3), 'metal', 0x777777);

  // ---------- Fibre-cement pitched roof ----------
  const ZE = 2.65, YE = 8.68, YC = 9.6, ZT = 13.2, YT = 7.0;
  cuad([0, YE, ZE], [W, YE, ZE], [W, YC, ZC], [0, YC, ZC], 'concreto', TEJA);
  cuad([0, YC, ZC], [W, YC, ZC], [W, YT, ZT], [0, YT, ZT], 'concreto', TEJA);
  // corrugation ribs
  for (let i = 0; i <= 22; i++) {
    const x = 0.05 + i * 0.35;
    cuad([x, YE + 0.03, ZE], [x + 0.09, YE + 0.03, ZE], [x + 0.09, YC + 0.03, ZC], [x, YC + 0.03, ZC], 'concreto', TEJA2);
    cuad([x, YC + 0.03, ZC], [x + 0.09, YC + 0.03, ZC], [x + 0.09, YT + 0.03, ZT], [x, YT + 0.03, ZT], 'concreto', TEJA2);
  }
  // ridge pieces, slightly uneven
  for (let i = 0; i < 8; i++) {
    const x = i * W / 8;
    caja(x, x + W / 8 - 0.04, YC - 0.06, YC + 0.07 + (i % 2) * 0.04, ZC - 0.16, ZC + 0.16, 'concreto', i % 3 ? TEJA : 0x9a9a92);
  }
  // front eave: fascia and soffit
  caja(0, 5.65, 8.58, 8.7, ZE, ZF, 'concreto', TEJA2);
  // eave over the oblique part
  cuad([5.4, 8.7, ZE], [W, 8.7, 1.22], [W, 8.8, 3.1], [5.4, 8.8, 3.1], 'concreto', TEJA);
  cuad([5.4, 8.58, ZE], [W, 8.58, 1.22], [W, 8.58, 3.1], [5.4, 8.58, 3.1], 'concreto', TEJA2);
  cuad([5.4, 8.58, ZE], [W, 8.58, 1.22], [W, 8.72, 1.22], [5.4, 8.72, ZE], 'concreto', TEJA2);
  pano('der', 1.22, 3.1, 8.58, 8.75, W, 'concreto', TEJA2);
  // brick verge along the left gable
  cuad([0, YE + 0.05, ZE + 0.3], [0.2, YE + 0.05, ZE + 0.3], [0.2, YC + 0.06, ZC], [0, YC + 0.06, ZC], 'ladrillo', LAD2);
  caja(0, 0.45, 9.3, 9.8, ZC - 0.3, ZC + 0.3, 'ladrillo', LAD2);

  // ---------- TV antennas ----------
  caja(6.78, 6.83, 8.8, 11.4, 4.2, 4.25, 'metal', 0x55585a);
  caja(6.0, 7.6, 11.2, 11.24, 4.2, 4.24, 'metal', 0x55585a);
  for (let i = 0; i < 6; i++) {
    const x = 6.03 + i * 0.3;
    caja(x, x + 0.03, 11.2, 11.23, 3.95, 4.5, 'metal', 0x55585a);
  }
  caja(1.3, 1.34, 8.8, 10.5, 4.4, 4.44, 'metal', 0x777a7c);
  caja(0.9, 1.75, 10.3, 10.34, 4.4, 4.44, 'metal', 0x777a7c);
  caja(1.05, 1.6, 10.0, 10.04, 4.4, 4.44, 'metal', 0x777a7c);

  // ---------- Lower rear volume ----------
  caja(0, W, 0, 5.6, ZB, 28.8, 'ladrillo', LAD2);
  techo(0.15, W - 0.15, ZB, 28.65, 5.62, 'metal', 0x858783);
  caja(0, 0.15, 5.6, 5.9, ZB, 28.8, 'concreto', MANCHA);
  caja(W - 0.15, W, 5.6, 5.9, ZB, 28.8, 'concreto', MANCHA);
  caja(0.15, W - 0.15, 5.6, 5.9, 28.65, 28.8, 'concreto', MANCHA);
  for (const y of [1.0, 3.7]) {
    ventana('fondo', 1.0, 2.8, y, y + 1.3, 28.8, { vidrio: OSC, marco: MARCO, nx: 2, saliente: 0 });
    ventana('fondo', 4.9, 6.7, y, y + 1.3, 28.8, { vidrio: OSC, marco: MARCO, nx: 2, saliente: 0 });
  }

  // ---------- Boundary walls with the mural ----------
  caja(0, W, 0, 2.6, 0, 0.2, 'liso', VINO);
  caja(0, 0.15, 0, 2.6, 0.2, ZF, 'concreto', MANCHA);
  caja(W - 0.15, W, 0, 2.6, 0.2, ZF, 'concreto', MANCHA);
  caja(0, W, 0, 3.3, 0.9, 1.1, 'liso', AZUL);
  aviso('frente', 2.5, 7.2, 2.82, 3.24, 0.87, 'JAIME GARZON (1960-1999)', { fondo: AZUL, tinta: 0x1d2b38 });
  // dark lower band and red figures
  pano('frente', 0, W, 0, 0.3, -0.01, 'liso', 0x3c1a20);
  const figs = [0.5, 2.0, 3.7, 5.2, 6.7];
  for (let i = 0; i < figs.length; i++) {
    const x = figs[i], c = i % 2 ? 0x9c4038 : 0xa9523f;
    cuad([x, 0.15, -0.02], [x + 0.35, 0.15, -0.02], [x + 0.6, 1.4, -0.02], [x + 0.2, 1.4, -0.02], 'liso', c);
    cuad([x + 0.2, 1.1, -0.025], [x + 0.6, 1.4, -0.025], [x + 0.95, 1.35, -0.025], [x + 0.85, 1.0, -0.025], 'liso', c);
  }
  // white and red waves on the upper half
  for (let r = 0; r < 5; r++) {
    const col = r % 2 ? 0x94323a : 0xc9bcbc, n = 22;
    for (let i = 0; i < n; i++) {
      const x0 = i * W / n, x1 = (i + 1) * W / n;
      const f = x => 1.55 + r * 0.21 + 0.09 * Math.sin(x * 3.1 + r * 1.7) + 0.04 * Math.sin(x * 7.3 + r);
      const h = 0.035 + 0.03 * ((i + r) % 3);
      cuad([x0, f(x0), -0.03], [x1, f(x1), -0.03], [x1, f(x1) + 0.04, -0.03], [x0, f(x0) + h, -0.03], 'liso', col);
    }
  }
}
