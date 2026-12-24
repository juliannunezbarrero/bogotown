export const medidas = { ancho: 30.7, fondo: 32.7, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e5e6, W2 = 0xd6d8da, TAN = 0x8f8574, GL = 0x2c3236, GL2 = 0x3a4348;
  const FR = 0x1b2024, BR = 0x96543f, RO = 0x8b8b88, GREEN = 0x4c6b34;
  const PISO = 2.8, WY = 5.0, WH = 1.6;
  const win = (cara, a0, a1, y0, y1, p, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: GL, marco: FR, grosor: 0.08, saliente: 0.06, nx: nx || 1, ny: ny || 1 });

  // ---------- Ground floor, slightly recessed under the upper floors ----------
  caja(4.8, 29.5, 0, 3.8, 3.0, 32.5, 'liso', W);
  caja(4.8, 17.6, 0, 3.8, 1.35, 3.0, 'liso', W);
  caja(21.2, 29.5, 0, 3.8, 1.35, 3.0, 'liso', W);
  caja(29.5, 30.15, 0, 3.8, 1.35, 8.3, 'liso', W);

  // ---------- Low left wing with terrace ----------
  caja(0.02, 4.8, 0, 4.7, 1.12, 32.55, 'liso', W2);
  caja(0.02, 4.8, 4.7, 7.7, 5.0, 32.55, 'liso', W);
  techo(0.05, 4.75, 1.2, 5.0, 4.72, 'concreto', RO);
  techo(0.05, 4.75, 5.05, 32.5, 7.72, 'concreto', RO);
  baranda('frente', 0.1, 4.7, 4.7, 1.25, { alto: 1.0, color: 0xe8e8e6, cada: 0.18 });
  baranda('izq', 1.25, 5.0, 4.7, 0.12, { alto: 1.0, color: 0xe8e8e6, cada: 0.25 });
  win('frente', 0.2, 1.7, 2.1, 3.65, 1.12, 2);
  win('frente', 2.1, 4.6, 2.1, 3.65, 1.12, 3);
  win('frente', 0.5, 4.4, 5.1, 6.8, 5.0, 4);

  // ---------- Upper volumes ----------
  caja(4.8, 25.5, 3.8, 15.3, 1.0, 32.5, 'liso', W);
  caja(25.5, 29.7, 3.8, 15.3, 8.3, 32.5, 'liso', W);
  caja(25.5, 28.0, 3.8, 16.4, 0.72, 8.3, 'liso', W);
  caja(28.0, 29.67, 3.8, 16.4, 1.05, 8.3, 'liso', W);
  caja(29.67, 30.47, 3.8, 16.4, 1.85, 5.0, 'liso', W);
  caja(29.67, 30.2, 3.8, 16.1, 5.0, 8.3, 'liso', W2);
  caja(29.5, 30.35, 0, 15.9, 18.5, 32.5, 'liso', W);

  // roof surfaces and parapets
  techo(5.0, 29.5, 8.5, 32.3, 15.32, 'concreto', RO);
  techo(5.0, 25.4, 1.2, 8.5, 15.32, 'concreto', RO);
  techo(25.7, 29.6, 1.25, 8.1, 16.42, 'concreto', RO);
  caja(4.8, 25.5, 15.3, 15.9, 1.0, 1.25, 'liso', W);
  caja(4.8, 5.05, 15.3, 15.9, 1.25, 32.5, 'liso', W);
  caja(5.05, 29.5, 15.3, 15.9, 32.25, 32.5, 'liso', W);
  caja(29.45, 29.7, 15.3, 15.9, 8.3, 18.5, 'liso', W);

  // slanted glass crown over the middle section
  caja(14.4, 20.9, 15.3, 17.0, 2.7, 6.0, 'liso', W2);
  inclinado(14.4, 20.9, 15.85, 1.25, 17.0, 2.7, 'vidrio', 0x9aa6a8);
  for (const x of [14.4, 20.9])
    cuad([x, 15.3, 1.25], [x, 15.85, 1.25], [x, 17.0, 2.7], [x, 15.3, 2.7], 'liso', W2);
  for (let i = 0; i <= 6; i++) {
    const x = 14.4 + i * 6.42 / 6;
    inclinado(x, x + 0.08, 15.89, 1.25, 17.04, 2.7, 'metal', 0x50565a);
  }
  // roof machine rooms
  caja(12.5, 18.0, 15.3, 17.6, 13.0, 18.5, 'liso', W2);
  caja(23.0, 26.0, 15.3, 16.9, 14.0, 17.0, 'concreto', 0xb9b9b6);
  win('frente', 13.2, 14.4, 15.9, 17.1, 13.0, 2);

  // ---------- Upper windows ----------
  for (let k = 0; k < 4; k++) {
    const a = WY + k * PISO, b = a + WH;
    // main facade
    win('frente', 5.2, 9.55, a, b, 1.0, 4);
    win('frente', 14.3, 20.9, a, b, 1.0, 6);
    win('frente', 25.65, 27.97, a, b, 0.72, 3);
    pano('der', 0.74, 1.05, a, b, 28.02, 'vidrio', GL);
    win('frente', 28.05, 29.67, a, b, 1.05, 1);
    // right side
    win('der', 1.87, 4.0, a, b, 30.47, 1);
    win('der', 5.3, 7.6, a, b, 30.2, 2);
    win('der', 8.8, 11.6, a, b, 29.7, 3);
    win('der', 12.6, 17.4, a, b, 29.7, 4);
    win('der', 19.6, 24.2, a, b, 30.35, 4);
    win('der', 26.0, 30.8, a, b, 30.35, 4);
    // back
    win('fondo', 6.0, 11.5, a, b, 32.5, 4);
    win('fondo', 13.0, 19.0, a, b, 32.5, 4);
    win('fondo', 20.8, 28.6, a, b, 32.5, 5);
    // left side, above the low wing
    if (k > 0) {
      win('izq', 4.0, 8.5, a, b, 4.8, 3);
      win('izq', 12.0, 16.5, a, b, 4.8, 3);
      win('izq', 21.0, 25.5, a, b, 4.8, 3);
    }
  }

  // ---------- Tapered glazed corner ----------
  const X = 30.47, Z = 1.05, XI = 29.67, ZI = 1.85, YB = 3.8, YT = 16.4;
  const c = y => 0.14 + 0.66 * (y - YB) / (YT - YB);
  const pt = (y, s, o) => [X - c(y) * (1 - s) + o, y, Z + c(y) * s - o];
  const chaf = (ya, yb, s0, s1, o, m, col) =>
    cuad(pt(ya, s0, o), pt(ya, s1, o), pt(yb, s1, o), pt(yb, s0, o), m, col);
  const tramo = (ya, yb, glass) => {
    const m = glass ? 'vidrio' : 'liso', col = glass ? GL : W;
    cuad([XI, ya, Z], [X - c(ya), ya, Z], [X - c(yb), yb, Z], [XI, yb, Z], m, col);
    cuad([X, ya, Z + c(ya)], [X, ya, ZI], [X, yb, ZI], [X, yb, Z + c(yb)], m, col);
    chaf(ya, yb, 0, 1, 0, m, glass ? GL2 : TAN);
    chaf(ya, ya + 0.08, 0, 1, 0.012, 'metal', FR);
    chaf(yb - 0.08, yb, 0, 1, 0.012, 'metal', FR);
  };
  let y = YB;
  for (let k = 0; k < 4; k++) {
    const a = WY + k * PISO;
    tramo(y, a, false);
    tramo(a, a + WH, true);
    y = a + WH;
  }
  tramo(y, YT, false);
  chaf(YB, YT - 0.1, 0, 0.12, 0.02, 'metal', FR);
  chaf(YB, YT - 0.1, 0.88, 1, 0.02, 'metal', FR);
  cuad([XI, YT, Z], [30.07, YT, 1.45], [X, YT, ZI], [XI, YT, ZI], 'liso', W);
  cuad([XI, YB, Z], [X - 0.14, YB, Z], [X, YB, Z + 0.14], [XI, YB, ZI], 'liso', W2);
  cuad([XI, YB, ZI], [X, YB, Z + 0.14], [X, YB, 1.6], [X, YB, ZI], 'liso', W2);

  // ---------- Projecting glazed bays ----------
  const bahia = (x0, x1) => {
    const d = 0.65, zf = 0.06, zb = 1.0, y0 = 3.85, yTop = 14.95, yCap = 16.2;
    const xa = x0 + d, xb = x1 - d, w = xb - xa;
    const lados = (ya, yb, m, col) => {
      cuad([x0, ya, zb], [xa, ya, zf], [xa, yb, zf], [x0, yb, zb], m, col);
      cuad([xb, ya, zf], [x1, ya, zb], [x1, yb, zb], [xb, yb, zf], m, col);
    };
    const cara = (ya, yb, m, col) => {
      pano('frente', xa, xb, ya, yb, zf, m, col);
      lados(ya, yb, m, col);
    };
    for (let k = 0; k < 4; k++) {
      const a = y0 + k * PISO, g = a + 0.95, t = k === 3 ? yTop : a + PISO;
      cara(a, g, 'liso', TAN);
      cara(g, t, 'vidrio', GL);
      for (const h of [a, g, g + 0.95])
        caja(xa, xb, h, h + 0.07, zf - 0.05, zf + 0.02, 'metal', FR);
      for (const h of [a, g]) {
        cuad([x0 - 0.02, h, zb - 0.02], [xa - 0.02, h, zf - 0.02], [xa - 0.02, h + 0.07, zf - 0.02], [x0 - 0.02, h + 0.07, zb - 0.02], 'metal', FR);
        cuad([xb + 0.02, h, zf - 0.02], [x1 + 0.02, h, zb - 0.02], [x1 + 0.02, h + 0.07, zb - 0.02], [xb + 0.02, h + 0.07, zf - 0.02], 'metal', FR);
      }
    }
    // paired central mullions and edge mullions
    for (const s of [0, 0.41, 0.59, 1]) {
      const x = xa + s * w;
      caja(x - 0.06, x + 0.06, y0, yTop, zf - 0.12, zf + 0.04, 'metal', FR);
    }
    caja(x0 - 0.05, x0 + 0.05, y0, yTop, zb - 0.1, zb + 0.05, 'metal', FR);
    caja(x1 - 0.05, x1 + 0.05, y0, yTop, zb - 0.1, zb + 0.05, 'metal', FR);
    // soffit
    cuad([x0, y0, zb], [xa, y0, zf], [xb, y0, zf], [x1, y0, zb], 'liso', FR);
    // white cap following the bay
    const e = 0.1, zc = zf - 0.08;
    cuad([x0 - e, yTop, zb], [xa - e, yTop, zc], [xa - e, yCap, zc], [x0 - e, yCap, zb], 'liso', W);
    pano('frente', xa - e, xb + e, yTop, yCap, zc, 'liso', W);
    cuad([xb + e, yTop, zc], [x1 + e, yTop, zb], [x1 + e, yCap, zb], [xb + e, yCap, zc], 'liso', W);
    for (const h of [yTop, yCap])
      cuad([x0 - e, h, zb], [xa - e, h, zc], [xb + e, h, zc], [x1 + e, h, zb], 'liso', W2);
    caja(x0 - e, x1 + e, 15.2, yCap, zb, 2.2, 'liso', W);
  };
  bahia(9.7, 14.05);
  bahia(21.15, 25.45);

  // ---------- Ground floor openings: main facade ----------
  win('frente', 5.1, 9.2, 2.1, 3.65, 1.35, 4);
  win('frente', 9.45, 13.0, 2.1, 3.65, 1.35, 3);
  pano('frente', 13.05, 13.55, 1.2, 3.75, 1.33, 'liso', 0x9c9c86);
  win('frente', 13.6, 17.3, 2.1, 3.65, 1.35, 4);
  win('frente', 21.75, 25.4, 2.1, 3.65, 1.35, 4);
  win('frente', 25.55, 29.3, 2.1, 3.65, 1.35, 4);

  // ---------- Entrance: recessed porch, steps, canopy ----------
  caja(17.6, 21.2, 0, 1.2, 1.0, 3.0, 'concreto', 0xa9a59c);
  win('frente', 17.75, 19.7, 1.2, 3.6, 3.0, 3);
  pano('frente', 19.85, 20.7, 1.2, 3.4, 2.98, 'liso', 0x2a2422);
  for (let i = 0; i < 6; i++)
    caja(18.0, 20.8, 0.2 * i, 0.2 * (i + 1), -1.4 + 0.4 * i, 1.0, 'concreto', 0xb4b0a6);
  caja(15.6, 20.9, 3.8, 4.55, -1.38, 1.0, 'liso', W);
  caja(15.9, 20.6, 3.62, 3.8, -1.05, 1.36, 'liso', W2);
  aviso('frente', 17.2, 19.4, 3.95, 4.4, -1.4, 'ALFIZ 4', { fondo: W, tinta: 0x33383c });

  // ---------- Brick planters forming the base ----------
  const jardinera = (x0, x1) => {
    caja(x0, x1, 0, 1.05, -1.2, 1.35, 'ladrillo', BR);
    techo(x0 + 0.2, x1 - 0.2, -1.0, 1.3, 1.08, 'liso', GREEN);
    const n = Math.floor((x1 - x0) / 3);
    rejilla(x0, x1, 0.3, 0.75, n, 1, (a0, a1, b0, b1) => {
      const m = (a0 + a1) / 2;
      ventana('frente', m - 0.55, m + 0.55, 0.3, 0.75, -1.2, { vidrio: 0x1a1d1f, marco: FR, grosor: 0.05, saliente: 0.03, nx: 5 });
    }, { margenX: 0, margenY: 0 });
  };
  jardinera(4.8, 18.0);
  jardinera(20.8, 29.6);

  // ---------- Ground floor openings: right side ----------
  pano('der', 1.35, 8.3, 0, 1.05, 30.18, 'ladrillo', BR);
  pano('der', 8.3, 18.5, 0, 1.05, 29.53, 'ladrillo', BR);
  pano('der', 18.5, 32.5, 0, 1.05, 30.38, 'ladrillo', BR);
  win('der', 1.6, 4.9, 2.1, 3.65, 30.15, 3);
  win('der', 5.2, 5.9, 2.1, 3.65, 30.15, 1);
  win('der', 6.1, 8.15, 2.1, 3.65, 30.15, 2);
  win('der', 8.8, 12.4, 2.1, 3.65, 29.5, 3);
  win('der', 13.2, 17.6, 2.1, 3.65, 29.5, 4);
  win('der', 19.6, 24.2, 2.1, 3.65, 30.35, 4);
  win('der', 26.0, 30.8, 2.1, 3.65, 30.35, 4);

  // ---------- Ground floor openings: back ----------
  win('fondo', 6.0, 11.5, 2.1, 3.65, 32.5, 4);
  win('fondo', 13.0, 19.0, 2.1, 3.65, 32.5, 4);
  win('fondo', 24.0, 28.6, 2.1, 3.65, 32.5, 3);
  pano('fondo', 21.0, 22.2, 0, 2.3, 32.53, 'metal', 0x3a3f42);
  win('fondo', 0.8, 4.0, 5.1, 6.7, 32.55, 3);
}
