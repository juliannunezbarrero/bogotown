export const medidas = { ancho: 20.1, fondo: 28.1, alto: 29.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BANDA = 0x8b887b, MURO = 0x8d908d, PIER = 0x868b8b, OSC = 0x1d1a1a, LAM = 0x393231, LAM2 = 0x4a413c;
  const MARCO = 0xc6c7c4, MOSC = 0x35312f, TECHO = 0x77756f, PISO = 0x55535a;
  const Y0 = 5.2, H = 2.75, N = 8, VH = 1.72, TOP = Y0 + N * H, LOSA = TOP - 0.65;

  // ---------- horizontal slats ----------
  const lamas = (a0, a1, y0, y1, z, color) => {
    const n = Math.max(1, Math.round((y1 - y0) / 0.2)), s = (y1 - y0) / n;
    for (let i = 0; i < n; i++) caja(a0, a1, y0 + i * s + 0.03, y0 + (i + 1) * s - 0.03, z - 0.07, z, 'liso', color);
  };
  const paso = (a0, a1, y0, y1, z, cortes, vidrio) => {
    for (let i = 0; i < cortes.length - 1; i++) {
      const w = a1 - a0;
      ventana('frente', a0 + w * cortes[i], a0 + w * cortes[i + 1], y0, y1, z, { vidrio: vidrio, marco: MARCO, grosor: 0.05, saliente: 0.05 });
    }
  };

  // ---------- podium: left wing ----------
  caja(0.15, 4.95, 0, 5.0, 1.6, 10.9, 'liso', OSC);
  techo(0.15, 4.95, 1.6, 10.9, 5.01, 'concreto', TECHO);
  lamas(0.15, 4.85, 0, 2.6, 1.6, LAM);
  lamas(0.15, 4.85, 4.3, 5.0, 1.6, LAM);
  lamas(0.15, 0.95, 2.6, 4.3, 1.6, LAM);
  ventana('frente', 1.0, 1.75, 2.65, 4.25, 1.6, { vidrio: 0x9aa9a6, marco: MARCO });
  ventana('frente', 1.75, 4.75, 2.65, 4.25, 1.6, { vidrio: 0x9aa9a6, marco: MARCO });

  // ---------- podium: projecting centre over the garage ----------
  caja(4.95, 10.65, 0, 5.2, 0.95, 11, 'liso', OSC);
  caja(4.95, 10.65, 1.95, 5.2, 0.27, 0.95, 'liso', OSC);
  caja(4.95, 6.7, 0, 1.95, 0.45, 0.95, 'liso', OSC);
  caja(9.9, 10.65, 0, 1.95, 0.45, 0.95, 'liso', OSC);
  lamas(4.97, 6.7, 0, 1.95, 0.45, LAM);
  lamas(9.9, 10.63, 0, 1.95, 0.45, LAM);
  techo(4.95, 10.65, 0.27, 3.0, 5.21, 'concreto', TECHO);
  lamas(4.95, 10.65, 4.42, 5.2, 0.27, LAM);
  lamas(4.95, 6.4, 1.95, 4.42, 0.27, LAM2);
  lamas(6.4, 10.1, 1.95, 2.75, 0.27, LAM2);
  lamas(9.65, 10.65, 2.75, 4.42, 0.27, LAM);
  lamas(10.1, 10.65, 1.95, 2.75, 0.27, LAM);
  [[6.45, 7.15], [7.15, 7.6], [7.6, 8.75], [8.75, 9.15], [9.15, 9.6]].forEach(c =>
    ventana('frente', c[0], c[1], 2.8, 4.38, 0.27, { vidrio: 0x9c9084, marco: MARCO, grosor: 0.05 }));
  // garage gate
  lamas(6.75, 8.27, 0.05, 1.9, 0.95, 0x2b2727);
  lamas(8.33, 9.85, 0.05, 1.9, 0.95, 0x2b2727);
  caja(8.26, 8.34, 0, 1.95, 0.85, 0.95, 'metal', 0x151414);

  // ---------- podium: right part ----------
  caja(10.65, 14.0, 0, 5.2, 2.4, 11, 'liso', OSC);
  lamas(10.7, 14.0, 0, 2.75, 2.4, LAM);
  lamas(13.85, 14.0, 2.75, 4.42, 2.4, LAM);
  [[10.8, 11.95], [11.95, 12.35], [12.35, 12.8], [12.8, 13.8]].forEach(c =>
    ventana('frente', c[0], c[1], 2.8, 4.38, 2.4, { vidrio: 0x9c9084, marco: MARCO, grosor: 0.05 }));
  // canopy band
  caja(14.0, 17.5, 4.4, 5.2, 2.4, 5.7, 'liso', OSC);
  caja(17.5, 19.95, 4.4, 5.2, 2.4, 3.2, 'liso', OSC);
  lamas(10.7, 19.95, 4.42, 5.2, 2.4, LAM);
  // right wing
  caja(14.0, 17.5, 0, 5.2, 5.7, 11, 'liso', 0x8b857a);
  caja(17.5, 19.95, 0, 5.2, 3.2, 11, 'liso', OSC);
  caja(17.5, 17.95, 0, 4.4, 2.4, 3.2, 'liso', OSC);
  lamas(17.5, 17.95, 0, 4.4, 2.4, LAM);
  lamas(17.95, 19.95, 0, 2.35, 3.2, LAM);
  ventana('frente', 18.0, 18.95, 2.4, 4.35, 3.2, { vidrio: 0xa3b0ae, marco: MARCO });
  ventana('frente', 18.95, 19.9, 2.4, 4.35, 3.2, { vidrio: 0xa3b0ae, marco: MARCO });
  for (let i = 0; i < 24; i++) caja(19.95, 20.02, 0.05 + i * 0.215, 0.2 + i * 0.215, 3.2, 11, 'liso', LAM);
  techo(10.65, 19.95, 2.4, 11, 5.21, 'concreto', TECHO);
  // rust-coloured plaque
  caja(19.2, 19.95, 0, 2.2, 2.9, 3.15, 'liso', 0x6b3425);

  // entrance: stairs, landing and glass doors
  const NS = 9, HS = 1.5 / NS, FS = 0.27;
  for (let i = 0; i < NS; i++) {
    const z = 2.3 + i * FS;
    caja(14.0, 17.5, i * HS, (i + 1) * HS, z, 5.7, 'concreto', i % 2 ? PISO : 0x5d5b61);
  }
  ventana('frente', 14.1, 16.2, 1.5, 4.3, 5.7, { vidrio: 0x77807d, marco: MARCO, nx: 3 });
  pano('frente', 16.3, 17.0, 1.5, 4.3, 5.68, 'liso', 0x4b2f24);
  pano('der', 2.45, 5.7, 1.5, 4.4, 14.01, 'liso', 0x6d675e);
  pano('izq', 2.45, 5.7, 1.5, 4.4, 17.49, 'liso', 0x9a9488);
  [14.15, 17.3].forEach(x => {
    [0, 4, 8].forEach(i => {
      const z = 2.38 + i * FS;
      caja(x, x + 0.05, (i + 1) * HS - 0.02, (i + 1) * HS + 0.95, z, z + 0.05, 'metal', 0xb4b6b6);
    });
    [0.5, 0.9].forEach(h =>
      cuad([x + 0.025, HS + h, 2.38], [x + 0.025, 9 * HS + h, 2.43 + 8 * FS], [x + 0.025, 9 * HS + h + 0.06, 2.43 + 8 * FS], [x + 0.025, HS + h + 0.06, 2.38], 'metal', 0xb4b6b6));
  });

  // rear podium
  caja(5.1, 19.9, 0, 5.2, 11, 27.85, 'concreto', MURO);
  techo(5.1, 19.9, 11, 27.85, 5.21, 'concreto', TECHO);

  // ---------- tower cores ----------
  caja(5.5, 16.5, Y0, LOSA, 3.0, 14, 'concreto', MURO);
  caja(5.5, 18.0, Y0, LOSA, 14, 20.5, 'concreto', MURO);
  caja(5.5, 19.3, Y0, LOSA, 20.5, 27.8, 'concreto', MURO);
  techo(5.5, 16.5, 3.0, 14, LOSA + 0.01, 'concreto', TECHO);
  techo(5.5, 18.0, 14, 20.5, LOSA + 0.01, 'concreto', TECHO);
  techo(5.5, 19.3, 20.5, 27.8, LOSA + 0.01, 'concreto', TECHO);

  // vertical pier between the two window blocks
  caja(9.9, 10.7, Y0, TOP, 2.8, 3.05, 'liso', PIER);
  // blank side walls, flush with the ends of the bands
  caja(16.45, 17.0, Y0, TOP, 4.3, 9.5, 'concreto', MURO);
  caja(16.45, 16.8, Y0, TOP, 9.5, 14, 'concreto', MURO);
  caja(5.1, 5.55, Y0, TOP, 5.2, 11, 'concreto', MURO);
  // roof parapets
  caja(5.5, 5.7, LOSA, TOP, 11, 27.8, 'concreto', BANDA);
  caja(5.5, 19.3, LOSA, TOP, 27.6, 27.8, 'concreto', BANDA);

  // ---------- typical floors ----------
  const vIzq = [0x59615f, 0x958f82, 0x4c5a55, 0x838783, 0x829490, 0x5b646c, 0x969b9b, 0x8b9294];
  const vDer1 = [0x8a8a83, 0x999991, 0x75818a, 0x7e8385, 0x8b9995, 0x6b767d, 0x8c9293, 0x8c9496];
  const vDer2 = [0x4d5554, 0x47463f, 0x4a5b50, 0x858988, 0x4a5a64, 0x7e888c, 0x858d8f, 0x8c9496];
  const ritmo = [0, 0.25, 0.35, 0.62, 0.72, 1];
  const ritmo3 = [0, 0.37, 0.56, 1];
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H, yv = y + VH, yt = y + H;
    // front windows
    paso(5.55, 9.88, y + 0.02, yv, 3.0, ritmo, vIzq[k]);
    paso(10.72, 13.5, y + 0.02, yv, 3.0, ritmo3, vDer1[k]);
    paso(13.66, 16.45, y + 0.02, yv, 3.0, ritmo3, vDer2[k]);
    // projecting concrete bands
    caja(5.1, 9.9, yv, yt, 2.45, 3.05, 'concreto', BANDA);
    caja(10.7, 17.0, yv, yt, 2.45, 3.05, 'concreto', BANDA);
    // corner returns
    caja(5.1, 5.55, yv, yt, 3.05, 5.2, 'concreto', BANDA);
    caja(16.45, 17.0, yv, yt, 3.05, 4.3, 'concreto', BANDA);
    ventana('izq', 3.05, 5.15, y + 0.02, yv, 5.5, { vidrio: vIzq[k], marco: MARCO, nx: 2 });
    ventana('der', 3.05, 4.25, y + 0.02, yv, 16.5, { vidrio: vDer2[k], marco: MARCO });

    // right side: window bays
    caja(16.75, 17.45, yv, yt, 9.5, 14.0, 'concreto', BANDA);
    ventana('der', 9.8, 13.7, y + 0.35, yv, 16.8, { vidrio: 0x66727a, marco: MARCO, nx: 4 });
    // second stepped volume
    caja(16.8, 18.55, yv, yt, 13.6, 14.05, 'concreto', BANDA);
    caja(17.95, 18.55, yv, yt, 14.05, 18.0, 'concreto', BANDA);
    ventana('frente', 16.95, 17.95, y + 0.3, yv, 14.0, { vidrio: 0x66727a, marco: MARCO });
    ventana('der', 14.1, 17.8, y + 0.3, yv, 18.0, { vidrio: 0x66727a, marco: MARCO, nx: 4 });
    // third stepped volume
    caja(18.0, 19.85, yv, yt, 20.1, 20.55, 'concreto', BANDA);
    caja(19.25, 19.85, yv, yt, 20.55, 24.5, 'concreto', BANDA);
    ventana('frente', 18.1, 19.25, y + 0.3, yv, 20.5, { vidrio: 0x66727a, marco: MARCO });
    ventana('der', 20.6, 24.3, y + 0.3, yv, 19.3, { vidrio: 0x66727a, marco: MARCO, nx: 4 });

    // left side: modest windows towards the back
    [[12.2, 13.8], [16.5, 18.7], [22.0, 24.2]].forEach(c =>
      ventana('izq', c[0], c[1], y + 0.55, yv + 0.1, 5.5, { vidrio: 0x66727a, marco: MARCO, nx: 2 }));
    // back facade
    [[6.2, 9.6], [10.6, 14.0], [15.2, 18.6]].forEach(c =>
      ventana('fondo', c[0], c[1], y + 0.4, yv + 0.1, 27.8, { vidrio: 0x707b80, marco: MARCO, nx: 3 }));
  }
  // solid upper side walls and remaining parapets
  caja(17.95, 18.2, Y0, TOP, 18.0, 20.5, 'concreto', MURO);
  caja(19.25, 19.5, Y0, TOP, 24.5, 27.8, 'concreto', MURO);

  // ---------- roof ----------
  caja(5.9, 10.4, LOSA, TOP + 1.2, 4.6, 12, 'concreto', BANDA);
  techo(5.9, 10.4, 4.6, 12, TOP + 1.21, 'concreto', TECHO);
  ventana('frente', 6.1, 10.2, LOSA + 0.7, TOP + 0.8, 4.6, { vidrio: 0x7d898e, marco: MARCO, nx: 4 });
  baranda('frente', 5.15, 9.85, TOP, 2.6, { alto: 0.7, color: 0x9a9c9a, vidrio: 0x93a3a6 });
  caja(10.4, 14.2, LOSA, 29.45, 11, 17, 'concreto', MURO);
  techo(10.4, 14.2, 11, 17, 29.46, 'concreto', TECHO);
  ventana('der', 12.5, 13.5, LOSA + 0.1, LOSA + 2.1, 14.2, { vidrio: 0x59636a, marco: MOSC });
  caja(8.0, 10.0, LOSA, LOSA + 1.3, 20, 22.5, 'concreto', 0x7f7d76);
}
