export const medidas = { ancho: 26.1, fondo: 15.6, alto: 17 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0704c, OR = 0xb4603e, OR2 = 0x9c4c30, CO = 0xc9c0aa, DK = 0x57494a;
  const NG = 0x1d1f23, GL = 0x5f707e, GD = 0x3b4750, MR = 0x24272b;
  const F = 0.9, R = 2.4, L = 0.15, D = 26.0, H = 2.65, T = 13.6, P = 14.5;
  const Y = [3, 3 + H, 3 + 2 * H, 3 + 3 * H];

  // ---------- Main volumes ----------
  caja(1.6, 18.85, 0, T, R, 13.5, 'ladrillo', BR);
  caja(2.75, 18.85, 0, T, 13.4, 15.5, 'ladrillo', BR);
  caja(18.8, D, 0, T, R, 11.6, 'ladrillo', BR);
  caja(L, 1.7, 0, T, R, 12, 'ladrillo', OR);
  // blank brick corner volume, one storey lower than the rest
  caja(0.35, 4.9, 0, Y[3] + 0.12, 0.75, R + 0.05, 'ladrillo', BR);

  // front layer (between the recessed balconies)
  caja(7.5, 10.6, 3, T, F, R + 0.05, 'ladrillo', BR);
  caja(14, 14.6, 3, T, F, R + 0.05, 'ladrillo', BR);
  caja(18, 23, 3, T, F, R + 0.05, 'ladrillo', BR);
  caja(10.55, 18.05, Y[3], T, F + 0.01, R + 0.05, 'liso', OR);
  caja(25.6, D, 0, 14.9, F - 0.1, R + 0.05, 'ladrillo', OR);
  caja(25.75, D, T - 0.1, 14.9, R, 11.6, 'ladrillo', OR2);

  // continuous slab bands
  for (let i = 0; i < 4; i++) {
    const c = i === 0 ? 0x55352d : OR;
    caja(4.88, 25.62, Y[i] - 0.4, Y[i], F - 0.08, R + 0.03, 'liso', c);
    cuad([4.9, Y[i] - 0.405, F - 0.08], [25.6, Y[i] - 0.405, F - 0.08], [25.6, Y[i] - 0.405, R], [4.9, Y[i] - 0.405, R], 'liso', OR2);
  }
  caja(7.5, 25.62, T - 0.35, T, F - 0.08, R + 0.03, 'liso', OR);
  cuad([22.9, T - 0.355, F - 0.08], [25.6, T - 0.355, F - 0.08], [25.6, T - 0.355, R], [22.9, T - 0.355, R], 'liso', OR2);

  // window with an off-centre mullion and a low transom
  function vent(cara, a0, a1, y0, y1, p, inv) {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: GL, marco: MR });
    const m = inv ? a0 + (a1 - a0) * 0.18 : a1 - (a1 - a0) * 0.18;
    const t = y0 + (y1 - y0) * 0.24;
    if (cara === 'frente') {
      caja(m - 0.03, m + 0.03, y0, y1, p - 0.05, p, 'metal', MR);
      caja(a0, a1, t - 0.025, t + 0.025, p - 0.05, p, 'metal', MR);
    } else if (cara === 'izq') {
      caja(p - 0.05, p, y0, y1, m - 0.03, m + 0.03, 'metal', MR);
      caja(p - 0.05, p, t - 0.025, t + 0.025, a0, a1, 'metal', MR);
    }
  }

  // ---------- Main facade: balconies ----------
  function balcon(a0, a1, i, der) {
    const y0 = Y[i], y1 = Y[i] + H - (i === 3 ? 0.35 : 0.4);
    const k0 = 0.65, k1 = der ? 0.45 : 0.05;
    cuad([a0, y0, F], [a0 + k0, y0, R], [a0 + k0, y1, R], [a0, y1, F], der ? 'ladrillo' : 'liso', der ? BR : OR);
    cuad([a1, y0, F], [a1 - k1, y0, R], [a1 - k1, y1, R], [a1, y1, F], 'liso', OR);
    ventana('frente', a0 + k0 + 0.05, a1 - k1 - 0.08, y0 + 0.02, y1 - 0.12, R, { vidrio: GD, marco: MR, nx: 2 });
    baranda('frente', a0 + 0.02, a1 - 0.02, y0, F, { alto: 0.95, color: NG, cada: 0.4 });
    for (let r = 1; r < 5; r++)
      caja(a0, a1, y0 + r * 0.18, y0 + r * 0.18 + 0.025, F - 0.01, F + 0.015, 'metal', NG);
  }
  for (let i = 0; i < 4; i++) {
    if (i < 3) {
      balcon(4.9, 7.5, i, false);
      balcon(10.6, 14, i, false);
      balcon(14.6, 18, i, false);
    }
    balcon(23, 25.6, i, true);

    // window columns
    vent('frente', 7.95, 9.8, Y[i] + 0.5, Y[i] + 2.1, F);
    vent('frente', 18.95, 21.35, Y[i] + 0.5, Y[i] + 2.15, F);
    caja(18.9, 21.4, Y[i] + 0.4, Y[i] + 0.49, F - 0.05, F, 'ladrillo', OR2);
    caja(7.9, 9.85, Y[i] + 0.4, Y[i] + 0.49, F - 0.05, F, 'ladrillo', OR2);
    ventana('frente', 21.95, 22.55, Y[i] + 1.2, Y[i] + 2.1, F, { vidrio: GD, marco: MR, grosor: 0.09 });

    // concrete vertical strips
    const yt = Y[i] + H - (i === 3 ? 0.35 : 0.4);
    caja(10.02, 10.6, Y[i], yt, F - 0.04, F, 'concreto', CO);
    caja(18, 18.58, Y[i], yt, F - 0.04, F, 'concreto', CO);
    if (i < 3) caja(14, 14.6, Y[i], yt, F - 0.04, F, 'concreto', CO);
  }
  // top floor: wide windows above the central balconies
  vent('frente', 10.8, 14.2, Y[3] + 0.5, Y[3] + 2.15, F);
  vent('frente', 14.4, 17.8, Y[3] + 0.5, Y[3] + 2.15, F);

  // top floor: set-back corner terrace
  ventana('frente', 0.6, 2.6, Y[3] + 0.14, Y[3] + 2.15, R, { vidrio: GL, marco: MR, nx: 2 });
  ventana('frente', 2.9, 4.8, Y[3] + 0.14, Y[3] + 2.15, R, { vidrio: GL, marco: MR, nx: 2 });
  ventana('frente', 5.2, 7.2, Y[3] + 0.14, Y[3] + 2.15, R, { vidrio: GL, marco: MR, nx: 2 });
  baranda('frente', 0.38, 4.9, Y[3] + 0.12, 0.8, { alto: 0.95, color: NG, cada: 0.18 });
  baranda('frente', 4.9, 7.5, Y[3], F, { alto: 1.07, color: NG, cada: 0.18 });
  baranda('izq', 0.8, R, Y[3] + 0.12, 0.4, { alto: 0.95, color: NG, cada: 0.18 });
  // planter along the terrace edge
  caja(0.6, 4.8, Y[3] + 0.1, Y[3] + 0.5, 0.95, 1.2, 'liso', 0x3f5a30);

  // ---------- Ground floor: garages ----------
  for (const [a, b] of [[5.2, 10], [10.6, 14], [14.6, 18], [18.6, 22.4], [22.8, 25.5]]) {
    pano('frente', a, b, 0, 2.5, R - 0.02, 'metal', 0x25272b);
    for (let y = 0.2; y < 2.45; y += 0.25)
      caja(a, b, y, y + 0.05, R - 0.06, R - 0.01, 'metal', 0x121316);
  }
  for (const x of [10.05, 14.05, 18.05, 22.4])
    caja(x, x + 0.45, 0, 2.65, F + 0.1, R + 0.02, 'ladrillo', BR);

  // black slatted fence in front of the garages
  const Z = 0.15;
  for (let x = 0.4; x < 25.9; x += 0.21)
    caja(x, x + 0.07, 0, 2.75, Z, Z + 0.09, 'metal', NG);
  for (const x of [0.35, 4.8, 9.2, 13.4, 17.6, 21.8, 25.86])
    caja(x, x + 0.13, 0, 2.85, Z - 0.02, Z + 0.13, 'metal', NG);
  caja(0.35, D - 0.01, 0.2, 0.3, Z + 0.07, Z + 0.13, 'metal', NG);
  caja(0.35, D - 0.01, 2.3, 2.4, Z + 0.07, Z + 0.13, 'metal', NG);
  caja(0.36, 0.42, 0, 2.7, Z, 0.8, 'metal', NG);
  caja(25.9, 25.98, 0, 2.7, Z, F, 'metal', NG);

  // ---------- Left side facade (side street) ----------
  for (let i = 0; i < 4; i++) {
    const y = Y[i], yt = y + H - 0.35;
    caja(0.1, L, y - 0.35, y, R, 12, 'liso', OR);
    vent('izq', 2.9, 5.65, y + 0.5, y + 2.15, L, true);
    caja(0.09, L, y, yt, 5.7, 7.5, 'concreto', CO);
    vent('izq', 7.55, i === 3 ? 8.9 : 9.3, y + 0.5, y + 2.15, L, true);
    if (i === 3) ventana('izq', 9.45, 10.05, y + 1.35, y + 1.95, L, { vidrio: GD, marco: MR });
    ventana('izq', 10.35, 10.75, y + 0.7, y + 2.1, L, { vidrio: GD, marco: MR });
    // rear corner balcony
    caja(L, 1.65, y - 0.4, y, 11.95, 13.5, 'liso', OR);
    cuad([L, y - 0.405, 12], [1.6, y - 0.405, 12], [1.6, y - 0.405, 13.5], [L, y - 0.405, 13.5], 'liso', OR2);
    ventana('izq', 12.15, 13.2, y + 0.02, y + 2.1, 1.6, { vidrio: GD, marco: MR, nx: 2 });
    baranda('izq', 12, 13.3, y, 0.22, { alto: 0.95, color: NG, cada: 0.15 });
  }
  caja(L, 1.65, T - 0.35, T, 11.95, 13.5, 'liso', OR);
  cuad([L, T - 0.355, 12], [1.6, T - 0.355, 12], [1.6, T - 0.355, 13.5], [L, T - 0.355, 13.5], 'liso', OR2);
  caja(L, 1.65, 0, 2.65, 11.95, 13.5, 'ladrillo', BR);
  caja(L, 0.45, 2.6, T, 13.25, 13.5, 'ladrillo', OR);
  ventana('izq', 3, 5.5, 0.9, 2.3, L, { vidrio: GD, marco: MR, nx: 3 });
  ventana('izq', 7.6, 9.6, 0.9, 2.3, L, { vidrio: GD, marco: MR, nx: 2 });

  // brick pilaster rising as a chimney
  caja(0.1, 0.6, 0, T, 11, 11.95, 'ladrillo', BR);
  caja(0.1, 1.2, T - 0.05, 16, 11, 11.95, 'ladrillo', BR);
  caja(0.1, 1.28, 16, 16.12, 10.93, 12.02, 'metal', DK);
  for (let k = 0; k < 3; k++)
    pano('frente', 0.3, 1.0, 15.35 + k * 0.2, 15.47 + k * 0.2, 10.98, 'metal', NG);

  // ---------- Dark parapet ----------
  caja(L, 7.6, T - 0.02, P, R - 0.04, R + 0.16, 'concreto', DK);
  caja(7.5, 25.75, T, P, F - 0.05, F + 0.15, 'concreto', DK);
  caja(7.5, 7.7, T, P, F, R + 0.1, 'concreto', DK);
  caja(0.12, 0.35, T - 0.02, P, R - 0.04, 13.5, 'concreto', DK);
  caja(L, 2.95, T - 0.02, P, 13.3, 13.5, 'concreto', DK);
  caja(2.75, 2.95, T - 0.02, P, 13.3, 15.5, 'concreto', DK);
  caja(2.75, 18.85, T - 0.02, P, 15.3, 15.5, 'concreto', DK);
  caja(18.65, 18.85, T - 0.02, P, 11.4, 15.5, 'concreto', DK);
  caja(18.65, D, T - 0.02, P, 11.4, 11.6, 'concreto', DK);

  // ---------- Roof ----------
  techo(0.35, 18.65, R + 0.16, 13.3, T + 0.03, 'concreto', 0x85807a);
  techo(2.95, 18.65, 13.3, 15.3, T + 0.03, 'concreto', 0x85807a);
  techo(18.65, 25.75, R + 0.16, 11.4, T + 0.03, 'concreto', 0x85807a);
  techo(7.7, 25.75, F + 0.15, R + 0.16, T + 0.03, 'concreto', 0x85807a);

  // large concrete chimney on the side facade
  caja(0.4, 1.7, T - 0.05, 16.7, 5.8, 7.4, 'concreto', CO);
  caja(0.28, 1.82, 16.7, 16.84, 5.68, 7.52, 'metal', DK);
  // brick chimney near the main facade
  caja(7.9, 9.2, T - 0.05, 16.8, 3.2, 4.3, 'ladrillo', BR);
  caja(7.8, 9.3, 16.8, 16.95, 3.1, 4.4, 'metal', DK);
  for (let k = 0; k < 3; k++) {
    const y = 16 + k * 0.22;
    pano('frente', 0.6, 1.5, y, y + 0.13, 5.78, 'metal', NG);
    pano('frente', 8.1, 9.0, y, y + 0.13, 3.18, 'metal', NG);
    pano('izq', 3.4, 4.1, y, y + 0.13, 7.88, 'metal', NG);
  }

  // glazed barrel vault between the side chimneys
  const N = 10, zc = 9.2, rz = 1.75, x0 = 1.4, x1 = 6.2, yb = T + 0.5;
  caja(x0, x1, T - 0.02, yb, zc - rz, zc + rz, 'liso', OR);
  for (let k = 0; k < N; k++) {
    const a = Math.PI * k / N, b = Math.PI * (k + 1) / N;
    const za = zc - rz * Math.cos(a), zb = zc - rz * Math.cos(b);
    const ya = yb + 1.6 * Math.sin(a), y2 = yb + 1.6 * Math.sin(b);
    cuad([x0, ya, za], [x1, ya, za], [x1, y2, zb], [x0, y2, zb], 'vidrio', 0x8b9a9c);
    for (const x of [x0, x1]) {
      cuad([x, yb, za], [x, yb, zb], [x, y2, zb], [x, ya, za], 'vidrio', GL);
      const o = x === x0 ? -0.02 : 0.02;
      cuad([x + o, ya, za], [x + o, y2, zb], [x + o, Math.max(yb, y2 - 0.12), zb], [x + o, Math.max(yb, ya - 0.12), za], 'metal', DK);
    }
  }
  for (const z of [8.1, 9.2, 10.3])
    caja(x0 - 0.04, x0, yb, yb + 1.6 * Math.sqrt(1 - Math.pow((z - zc) / rz, 2)) - 0.03, z - 0.03, z + 0.03, 'metal', DK);

  // ---------- Rear facade (inferred) ----------
  for (let i = 0; i < 4; i++) {
    const y = Y[i];
    caja(2.75, 18.85, y - 0.3, y, 15.5, 15.56, 'liso', OR);
    caja(18.9, D, y - 0.3, y, 11.6, 11.66, 'liso', OR);
    for (const [a, b] of [[3.6, 5.8], [7, 9.2], [12.4, 14.6], [15.8, 18]])
      ventana('fondo', a, b, y + 0.6, y + 2.1, 15.5, { vidrio: GL, marco: MR, nx: 2 });
    ventana('fondo', 10.4, 11.1, y + 1.1, y + 2.1, 15.5, { vidrio: GD, marco: MR });
    ventana('fondo', 19.8, 21.9, y + 0.6, y + 2.1, 11.6, { vidrio: GL, marco: MR, nx: 2 });
    ventana('fondo', 23.2, 25.2, y + 0.6, y + 2.1, 11.6, { vidrio: GL, marco: MR, nx: 2 });
  }
  pano('fondo', 9.8, 11.8, 0, 2.3, 15.52, 'metal', MR);
}
