export const medidas = { ancho: 17.6, fondo: 10.1, alto: 18.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694f, BR2 = 0x8f5642, CON = 0xb9b0a2, DARK = 0x1d1c1d, FR = 0x3a3432;
  const GL = 0x4a5254, CUR = 0x8a8172, BLUE = 0x1f2f52;
  const X0 = 0.2, X1 = 17.4, A = 6.1, B = 11.5;
  const ZW = 1.3, ZC = 0.6, ZB = 9.95;
  const YG = 2.75, YR = 15.6, P = 2.6, S0 = 3.35, WH = 1.38;

  // upper volumes: two side wings and a projecting centre
  caja(X0, A, YG, YR, ZW, ZB, 'ladrillo', BR);
  caja(B, X1, YG, YR, ZW, ZB, 'ladrillo', BR);
  caja(A, B, 0, YR + 0.3, ZC, ZB, 'ladrillo', BR);

  // ground floor of the wings, with recessed garages
  caja(X0, A, 0, YG, 2.0, ZB, 'ladrillo', BR2);
  caja(B, X1, 0, YG, 2.0, ZB, 'ladrillo', BR2);
  const garage = (g0, g1, w0, w1) => {
    caja(w0, g0, 0, YG, ZW, 2.0, 'ladrillo', BR);
    caja(g1, w1, 0, YG, ZW, 2.0, 'ladrillo', BR);
    caja(g0, g1, 2.4, YG, ZW, 2.0, 'ladrillo', BR);
    pano('frente', g0, g1, 0, 2.4, 1.98, 'liso', DARK);
    const n = 26, d = (g1 - g0) / n;
    for (let i = 0; i <= n; i++) {
      const x = Math.min(g1 - 0.04, g0 + i * d);
      caja(x, x + 0.04, 0, 2.4, 1.45, 1.5, 'metal', 0x2b2724);
    }
    for (const y of [0.05, 1.05, 1.9, 2.32]) {
      caja(g0, g1, y, y + 0.07, 1.43, 1.51, 'metal', 0x2b2724);
    }
    const m = (g0 + g1) / 2;
    caja(m - 0.06, m + 0.06, 0, 2.4, 1.41, 1.52, 'metal', 0x2b2724);
    // small pale plates over the gate
    caja(m - 0.9, m + 0.9, 2.02, 2.2, 1.41, 1.46, 'liso', 0xb8b09c);
  };
  garage(0.5, 5.5, X0, A);
  garage(12.1, 17.1, B, X1);

  // central entrance
  ventana('frente', 7.9, 9.7, 0.05, 2.35, ZC, {vidrio: 0x2c3436, marco: FR, nx: 2, ny: 1, grosor: 0.09});
  ventana('frente', 6.6, 7.5, 1.0, 2.35, ZC, {vidrio: GL, marco: FR, nx: 1});
  ventana('frente', 10.1, 11.0, 1.0, 2.35, ZC, {vidrio: GL, marco: FR, nx: 1});
  caja(7.5, 10.1, 2.5, 2.65, -0.2, ZC, 'concreto', CON);

  // five residential floors
  for (let f = 0; f < 5; f++) {
    const y = S0 + f * P;
    const left = f === 0 ? BLUE : (f % 2 ? CUR : GL);
    const win = (a0, a1, z, col, nx) => {
      ventana('frente', a0, a1, y, y + WH, z, {vidrio: col, marco: FR, nx: nx, ny: 1});
      caja(a0 - 0.08, a1 + 0.08, y - 0.1, y, z - 0.1, z, 'ladrillo', BR2);
      caja(a0 - 0.08, a1 + 0.08, y + WH, y + WH + 0.13, z - 0.04, z, 'ladrillo', BR2);
    };
    win(0.85, 5.5, ZW, left, 4);
    win(6.9, 10.7, ZC, f % 2 ? GL : CUR, 4);
    win(12.1, 16.75, ZW, f % 2 ? CUR : GL, 4);

    // slab course lines
    const s = y - 0.55;
    caja(X0, A, s, s + 0.09, ZW - 0.03, ZW, 'ladrillo', BR2);
    caja(B, X1, s, s + 0.09, ZW - 0.03, ZW, 'ladrillo', BR2);
    caja(A, B, s, s + 0.09, ZC - 0.03, ZC, 'ladrillo', BR2);

    // back facade
    for (const c of [1.3, 4.0, 7.0, 9.2, 12.0, 14.7]) {
      ventana('fondo', c, c + 1.6, y, y + WH, ZB, {vidrio: GL, marco: FR, nx: 2});
    }
    // small service windows on the sides, above the neighbours
    if (f > 1) {
      ventana('izq', 4.8, 6.0, y + 0.2, y + WH, X0, {vidrio: GL, marco: FR, nx: 2});
      ventana('der', 4.8, 6.0, y + 0.2, y + WH, X1, {vidrio: GL, marco: FR, nx: 2});
    }
  }
  // back ground floor
  ventana('fondo', 7.8, 9.8, 0.05, 2.3, ZB, {vidrio: GL, marco: FR, nx: 2});
  ventana('fondo', 2.0, 4.4, 1.0, 2.3, ZB, {vidrio: GL, marco: FR, nx: 3});
  ventana('fondo', 13.2, 15.6, 1.0, 2.3, ZB, {vidrio: GL, marco: FR, nx: 3});

  // roof surfaces and parapets
  techo(X0, A, ZW, ZB, YR + 0.02, 'concreto', 0x8c8880);
  techo(B, X1, ZW, ZB, YR + 0.02, 'concreto', 0x8c8880);
  techo(A, B, ZC, ZB, YR + 0.32, 'concreto', 0x8c8880);
  const T = 16.2, TC = 16.5, t = 0.2;
  const par = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.04, x1 + 0.04, y1, y1 + 0.09, z0 - 0.04, z1 + 0.04, 'concreto', CON);
  };
  par(X0, A, ZW, ZW + t, YR, T);
  par(B, X1, ZW, ZW + t, YR, T);
  par(X0, X0 + t, ZW + t, ZB - t, YR, T);
  par(X1 - t, X1, ZW + t, ZB - t, YR, T);
  par(X0, A, ZB - t, ZB, YR, T);
  par(B, X1, ZB - t, ZB, YR, T);
  par(A, B, ZC, ZC + t, YR + 0.3, TC);
  par(A, B, ZB - t, ZB, YR + 0.3, TC);
  par(A, A + t, ZC + t, ZB - t, YR + 0.3, TC);
  par(B - t, B, ZC + t, ZB - t, YR + 0.3, TC);

  // roof railing over the front parapets
  baranda('frente', X0 + 0.1, A - 0.1, T + 0.09, ZW + 0.1, {alto: 0.5, color: 0x4a4744, cada: 0.6});
  baranda('frente', A + 0.1, B - 0.1, TC + 0.09, ZC + 0.1, {alto: 0.5, color: 0x4a4744, cada: 0.6});
  baranda('frente', B + 0.1, X1 - 0.1, T + 0.09, ZW + 0.1, {alto: 0.5, color: 0x4a4744, cada: 0.6});

  // stair and lift housing, set back
  caja(7.1, 10.5, YR + 0.3, 17.9, 5.2, 8.6, 'ladrillo', BR2);
  caja(7.0, 10.6, 17.9, 18.05, 5.1, 8.7, 'concreto', CON);
  ventana('frente', 8.2, 9.4, 16.8, 17.5, 5.2, {vidrio: GL, marco: FR, nx: 2});
}
