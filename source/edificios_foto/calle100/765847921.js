export const medidas = { ancho: 19.8, fondo: 32.9, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x96593f, DK = 0x25272a, GL = 0x98a2a5, GW = 0xc3c8c7, GR = 0x8d8b86;
  const L = 3.6, M = 7.3, N = 13.1, R = 16.4, B = 0.85, T = 24.85;
  const ZL = 0.6, ZC = -0.4, ZR = 0.5;
  const op = { vidrio: GL, marco: DK, grosor: 0.08 };

  // ---------- Main tower volumes ----------
  caja(L, R, 0, 2.6, 1.5, T, 'ladrillo', BR);
  caja(L, R, 2.6, 14.3, B, T, 'ladrillo', BR);
  caja(L, M, 5.5, 13.6, ZL, B, 'ladrillo', BR);
  caja(M, N, 5.5, 13.6, ZC, B, 'ladrillo', BR);
  caja(N, R, 5.5, 16.4, ZR, B, 'ladrillo', BR);
  // top floor: windows on the left, recessed terrace, flush right corner
  caja(L, M, 14.3, 16.4, 1.0, T, 'ladrillo', BR);
  caja(M, N, 14.3, 16.4, 2.2, T, 'ladrillo', BR);
  caja(N, R, 14.3, 16.4, B, T, 'ladrillo', BR);
  // crown, roof and parapets
  caja(L, R, 16.4, 16.9, ZR, T, 'ladrillo', BR);
  techo(L + 0.2, R - 0.2, ZR + 0.2, T - 0.2, 16.92, 'concreto', GR);
  caja(L, R, 16.9, 17.5, ZR, ZR + 0.22, 'ladrillo', BR);
  caja(L, R, 16.9, 17.5, T - 0.22, T, 'ladrillo', BR);
  caja(L, L + 0.22, 16.9, 17.5, ZR + 0.22, T - 0.22, 'ladrillo', BR);
  caja(R - 0.22, R, 16.9, 17.5, ZR + 0.22, T - 0.22, 'ladrillo', BR);
  caja(L, R, 17.5, 17.56, ZR, ZR + 0.24, 'ladrillo', BR2);
  caja(R - 0.24, R, 17.5, 17.56, ZR + 0.24, T, 'ladrillo', BR2);
  caja(L, L + 0.24, 17.5, 17.56, ZR + 0.24, T, 'ladrillo', BR2);
  caja(8.5, 12, 16.9, 18.2, 13, 17, 'ladrillo', BR2);

  // ---------- Projecting terrace ----------
  caja(L - 0.1, N + 0.05, 13.6, 15.0, -0.5, -0.25, 'ladrillo', BR);
  caja(L - 0.1, L + 0.15, 13.6, 15.0, -0.25, 1.0, 'ladrillo', BR);
  caja(N - 0.2, N + 0.05, 13.6, 15.0, -0.25, ZR, 'ladrillo', BR);
  caja(L + 0.15, N - 0.2, 13.6, 14.3, -0.25, B, 'concreto', 0xa09f9b);
  caja(L - 0.13, N + 0.08, 13.55, 13.67, -0.53, -0.25, 'metal', DK);
  caja(L - 0.13, L + 0.15, 13.55, 13.67, -0.25, ZL, 'metal', DK);
  caja(L - 0.12, N + 0.07, 15.0, 15.06, -0.52, -0.23, 'ladrillo', BR2);

  // ---------- Window helper: large pane plus low transom strip ----------
  const win = (cara, a0, a1, y0, y1, p, n) => {
    const m = y0 + (y1 - y0) * 0.31;
    ventana(cara, a0, a1, m, y1, p, op);
    ventana(cara, a0, a1, y0, m, p, { vidrio: GL, marco: DK, grosor: 0.06, nx: n });
  };
  const trim = (x0, x1, y, p) => caja(x0, x1, y, y + 0.12, p - 0.09, p + 0.05, 'metal', DK);

  // ---------- Three stepped bay-window floors ----------
  for (let k = 0; k < 3; k++) {
    const y0 = 6.2 + 2.75 * k, y1 = y0 + 1.85;
    win('frente', L + 0.03, M, y0, y1, ZL, 2);
    win('izq', ZL, ZL + 0.45, y0, y1, L, 1);
    const c = (M + N) / 2;
    win('frente', M + 0.02, c - 0.07, y0, y1, ZC, 2);
    win('frente', c + 0.07, N - 0.02, y0, y1, ZC, 2);
    caja(c - 0.08, c + 0.08, y0, y1, ZC - 0.08, ZC + 0.05, 'metal', DK);
    win('izq', ZC, ZL - 0.02, y0, y1, M, 1);
    win('der', ZC, ZR - 0.02, y0, y1, N, 1);
    ventana('frente', N, R - 0.02, y0, y1, ZR, op);
    ventana('der', ZR, ZR + 1.05, y0, y1, R, op);
    for (const y of [y0 - 0.1, y1]) {
      trim(L, M, y, ZL);
      trim(M - 0.07, N + 0.07, y, ZC);
      trim(N, R, y, ZR);
      caja(M - 0.08, M + 0.05, y, y + 0.12, ZC, ZL, 'metal', DK);
      caja(N - 0.05, N + 0.08, y, y + 0.12, ZC, ZR, 'metal', DK);
      caja(R - 0.05, R + 0.08, y, y + 0.12, ZR - 0.09, ZR + 1.05, 'metal', DK);
    }
  }
  // letting notices on the fifth floor
  aviso('frente', 11.0, 12.0, 12.5, 13.25, ZC - 0.07, 'ARRIENDO', { fondo: 0xe6e6e2, tinta: 0x333333 });
  aviso('frente', 14.3, 15.3, 12.5, 13.2, ZR - 0.07, 'ARRIENDO', { fondo: 0xe6e6e2, tinta: 0x333333 });

  // ---------- Top floor ----------
  ventana('frente', L + 0.05, M - 0.05, 14.4, 16.35, 1.0, { vidrio: GL, marco: DK, nx: 3 });
  ventana('izq', 1.0, 1.8, 14.7, 16.35, L, op);
  ventana('frente', M + 0.1, N - 0.1, 14.35, 16.3, 2.2, { vidrio: 0x6f7a80, marco: DK, nx: 4 });
  ventana('frente', N + 0.02, R - 0.02, 14.45, 16.3, ZR, { vidrio: GL, marco: DK, grosor: 0.08, nx: 2 });
  ventana('der', ZR, ZR + 1.05, 14.45, 16.3, R, op);
  trim(L, R, 16.33, ZR);
  trim(N, R, 14.34, ZR);
  caja(R - 0.05, R + 0.08, 16.33, 16.45, ZR - 0.09, ZR + 1.05, 'metal', DK);

  // ---------- Second floor ----------
  pano('frente', L, R, 3.42, 5.42, B - 0.015, 'metal', DK);
  ventana('frente', 3.7, 6.75, 3.5, 5.3, B - 0.02, { vidrio: GW, marco: DK });
  ventana('frente', 6.8, 7.15, 3.5, 5.3, B - 0.02, { vidrio: GW, marco: DK });
  ventana('frente', 7.4, 9.9, 3.5, 5.3, B - 0.02, { vidrio: GW, marco: DK });
  ventana('frente', 9.95, 10.25, 3.5, 5.3, B - 0.02, { vidrio: GW, marco: DK });
  ventana('frente', 10.5, 12.9, 3.5, 5.3, B - 0.02, { vidrio: 0xb0b5b3, marco: DK, grosor: 0.05, nx: 8, ny: 7 });
  ventana('frente', 13.2, 16.25, 3.5, 5.3, B - 0.02, { vidrio: 0xb0b5b3, marco: DK, grosor: 0.05, nx: 10, ny: 7 });
  trim(L, R, 3.36, B);
  trim(L, R, 5.38, B);

  // ---------- Shop signs ----------
  aviso('frente', 4.5, 6.95, 2.55, 3.3, B - 0.03, 'sarihouse', { fondo: 0xf2f0ea, tinta: 0x7a3f98 });
  caja(7.7, 10.3, 2.5, 3.33, B - 0.12, B, 'metal', 0x2b2c40);
  aviso('frente', 7.76, 10.24, 2.78, 3.29, B - 0.14, 'FERREMAX', { fondo: 0xe8c21c, tinta: 0xa3201c });
  aviso('frente', 7.76, 10.24, 2.54, 2.78, B - 0.14, 'CERRAJERIA - PLOMERIA - ELECTRICIDAD', { fondo: 0xe8d23a, tinta: 0x1c2a5a });
  caja(11.5, 13.2, 2.55, 3.32, B - 0.05, B, 'liso', 0xe6dcdf);
  aviso('frente', 11.55, 12.7, 2.6, 3.27, B - 0.07, 'Belleza', { fondo: 0xeee4e6, tinta: 0xc4517f });
  pano('frente', 12.7, 13.15, 2.6, 3.27, B - 0.07, 'liso', 0xd9789d);
  pano('frente', 14.4, 14.75, 2.75, 3.05, B - 0.02, 'liso', 0xe8e8e4);

  // ---------- Recessed ground-floor shops ----------
  pano('frente', L, 15.0, 0, 2.6, 1.485, 'liso', 0x2c2a29);
  caja(L, R, 2.42, 2.6, B, 1.5, 'metal', DK);
  caja(L, 3.95, 0, 2.42, B, 1.5, 'ladrillo', BR);
  caja(15.0, R, 0, 2.42, B, 1.5, 'ladrillo', BR);
  for (const x of [6.4, 7.45, 10.05, 11.0, 14.2]) caja(x, x + 0.13, 0, 2.42, 1.1, 1.5, 'metal', DK);
  const WH = 0xdcdcd6;
  ventana('frente', 4.0, 6.4, 0.45, 2.3, 1.45, { vidrio: 0x4a4f52, marco: WH, grosor: 0.04, nx: 12, ny: 2 });
  pano('frente', 4.0, 6.4, 0, 0.45, 1.45, 'liso', 0xb8b4aa);
  ventana('frente', 6.6, 7.4, 0.02, 2.3, 1.45, { vidrio: 0x24282b, marco: DK });
  ventana('frente', 7.65, 10.0, 0.1, 2.3, 1.45, { vidrio: 0x4a5256, marco: 0xa9abaa, grosor: 0.04, nx: 9, ny: 8 });
  ventana('frente', 10.22, 10.95, 0.02, 2.3, 1.45, { vidrio: 0x6a7174, marco: WH, nx: 2, ny: 3 });
  ventana('frente', 11.18, 14.15, 0.45, 2.3, 1.45, { vidrio: 0x4a4f52, marco: WH, grosor: 0.04, nx: 14, ny: 3 });
  pano('frente', 11.18, 14.15, 0, 0.45, 1.45, 'liso', 0xc8c5bc);
  caja(14.4, 14.95, 0, 2.42, 1.2, 1.5, 'liso', 0x2456a5);

  // ---------- Low two-storey annex on the left ----------
  caja(0.1, L, 0, 6.4, 1.02, 15.6, 'ladrillo', BR2);
  techo(0.3, L, 1.2, 15.4, 6.42, 'concreto', GR);
  caja(0.1, L, 6.4, 6.75, 1.02, 1.24, 'ladrillo', BR2);
  caja(0.1, 0.32, 6.4, 6.75, 1.24, 15.6, 'ladrillo', BR2);
  caja(0.32, L, 6.4, 6.75, 15.38, 15.6, 'ladrillo', BR2);
  ventana('frente', 0.35, 3.45, 3.45, 5.3, 1.02, { vidrio: 0x3c4245, marco: DK, grosor: 0.09, nx: 10, ny: 3 });
  aviso('frente', 0.75, 2.7, 4.05, 5.1, 0.94, 'SE ARRIENDA', { fondo: 0xeeeeea, tinta: 0xc0392f });
  pano('frente', 0.75, 2.7, 3.55, 4.05, 0.94, 'liso', 0xc23a30);
  aviso('frente', 2.72, 3.35, 4.1, 4.75, 0.94, 'ARRIENDA', { fondo: 0xd8453a, tinta: 0xffffff });
  // blue awning
  inclinado(0.15, 3.75, 2.6, 0.15, 3.2, 1.02, 'liso', 0x4b7fae);
  pano('frente', 0.15, 3.75, 2.42, 2.6, 0.15, 'liso', 0x3b6c9c);
  for (const x of [0.15, 3.75]) cuad([x, 2.42, 0.15], [x, 2.6, 0.15], [x, 3.2, 1.02], [x, 2.42, 1.02], 'liso', 0x3b6c9c);
  aviso('frente', 1.1, 2.7, 2.25, 2.6, 0.99, 'DESAYUNOS - ALMUERZOS', { fondo: 0x8e2b22, tinta: 0xf0d9a0 });
  // cafe entrance
  pano('frente', 0.4, 1.25, 0, 2.15, 0.99, 'liso', 0x191817);
  caja(0.32, 0.4, 0, 2.2, 0.95, 1.02, 'metal', DK);
  caja(1.25, 1.33, 0, 2.2, 0.95, 1.02, 'metal', DK);
  aviso('frente', 1.35, 3.5, 0.05, 1.85, 0.98, 'Sari Café', { fondo: 0xe9dc4e, tinta: 0x2a2620 });
  ventana('frente', 1.35, 3.5, 1.88, 2.2, 1.01, { vidrio: 0x555a5c, marco: 0xb5b5b0, grosor: 0.03, nx: 12 });

  // ---------- Left side of the tower ----------
  // projecting upper volume, open underneath
  caja(2.4, L, 8.9, 16.7, 10, 15.6, 'ladrillo', BR);
  techo(2.4, L, 10, 15.6, 16.72, 'concreto', GR);
  for (const y of [9.7, 12.45, 15.0]) {
    ventana('izq', 10.7, 12.6, y, y + 1.15, 2.4, { vidrio: GL, marco: DK, nx: 2 });
    ventana('izq', 13.1, 15.0, y, y + 1.15, 2.4, { vidrio: GL, marco: DK, nx: 2 });
  }
  for (const y of [9.75, 12.5]) ventana('izq', 4.0, 7.0, y, y + 0.75, L, { vidrio: 0x7d888c, marco: DK, nx: 4 });
  ventana('izq', 4.0, 4.7, 7.0, 7.7, L, op);
  ventana('izq', 5.0, 6.6, 15.2, 15.9, L, { vidrio: 0x7d888c, marco: DK, nx: 2 });
  for (let k = 0; k < 5; k++) {
    const y = 4.0 + 2.75 * k;
    ventana('izq', 17.0, 20.6, y, y + 1.3, L, { vidrio: GL, marco: DK, nx: 3 });
  }

  // ---------- Right side of the tower ----------
  for (let k = 0; k < 4; k++) {
    const y = 6.9 + 2.75 * k, top = k === 3;
    ventana('der', 6.0, top ? 8.6 : 7.8, top ? 14.5 : y, top ? 15.8 : y + 0.7, R, { vidrio: top ? GW : 0x5d686d, marco: DK, nx: top ? 3 : 2 });
    ventana('der', 12.0, 13.8, y, y + 0.7, R, { vidrio: 0x5d686d, marco: DK, nx: 2 });
    ventana('der', 18.5, 21.5, y - 0.4, y + 0.9, R, { vidrio: GL, marco: DK, nx: 3 });
  }

  // ---------- Rear wing ----------
  const H = 11.8;
  caja(0.2, 19.55, 0, H, T, 32.75, 'ladrillo', BR2);
  caja(0.2, L, 0, H, 21.95, T, 'ladrillo', BR2);
  techo(0.4, 19.35, T, 32.55, H + 0.02, 'concreto', GR);
  techo(0.4, L, 22.15, T, H + 0.02, 'concreto', GR);
  caja(0.2, 19.55, H, H + 0.6, 32.53, 32.75, 'ladrillo', BR2);
  caja(0.2, 0.42, H, H + 0.6, 21.95, 32.53, 'ladrillo', BR2);
  caja(0.42, L, H, H + 0.6, 21.95, 22.17, 'ladrillo', BR2);
  caja(19.33, 19.55, H, H + 0.6, T, 32.53, 'ladrillo', BR2);
  caja(R, 19.33, H, H + 0.6, T, T + 0.22, 'ladrillo', BR2);
  rejilla(0.8, 19.0, 0.6, 11.6, 5, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.5, y0 + 2.0, 32.75, { vidrio: GL, marco: DK, nx: 3 });
  }, { margenX: 0.5, margenY: 0 });
  for (let k = 0; k < 4; k++) {
    const y = 1.1 + 2.75 * k;
    ventana('frente', 0.8, 3.0, y, y + 1.4, 21.95, { vidrio: GL, marco: DK, nx: 2 });
    ventana('izq', 25.5, 27.5, y, y + 1.4, 0.2, { vidrio: GL, marco: DK, nx: 2 });
    ventana('der', 27.5, 30, y, y + 1.4, 19.55, { vidrio: GL, marco: DK, nx: 2 });
  }
  // upper floors of the tower seen from the back
  for (const y of [12.8, 14.9]) for (let i = 0; i < 3; i++) {
    const x = 4.4 + i * 4.1;
    ventana('fondo', x, x + 3.0, y, y + 1.3, T, { vidrio: GL, marco: DK, nx: 3 });
  }
}
