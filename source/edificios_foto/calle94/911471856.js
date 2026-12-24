export const medidas = { ancho: 19, fondo: 32.6, alto: 22.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 'ladrillo', B = 0x9c6650, B2 = 0xa56d56, BD = 0x7d4e3e, MK = 0x2a2725;
  const GRIS = 0x77736c, PALE = 0xa9b3b4, AZUL = 0x6c84a3, OSC = 0x59666b;
  const Y1 = 4.1, S0 = 5.5, H = 2.65, WH = 1.5, N = 6, YT = 21.1, YR = 20.7;
  const Z_IZ = 0.45, Z_PI = 0.15, Z_CE = 0.35, Z_DE = 0.7, ZB = 29;
  const sill = k => S0 + H * k;
  const vid = k => (k === 3 || k === 4) ? AZUL : (k === 5 ? 0x93a9b9 : PALE);
  // underside of projecting volumes
  const bajo = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], L, c || BD);

  // ---------- GROUND FLOOR ----------
  caja(3.7, 16.6, 0, Y1, 1.9, 9, L, B);
  caja(4.1, 16.6, 0, Y1, 9, ZB, L, B);
  caja(3.7, 7.0, 0, Y1, 1.2, 1.9, L, B);
  caja(7.0, 10.3, 1.9, Y1, 1.2, 1.9, L, B);
  bajo(7.0, 10.3, 1.2, 1.9, 1.9);
  caja(10.3, 16.6, 0, Y1, 1.2, 1.9, L, B);
  // brick column running down to the pavement
  caja(10.35, 11.05, 0, Y1, 0.4, 1.2, L, B2);

  // garage gate, set back in its opening
  pano('frente', 7.0, 10.3, 0, 1.9, 1.87, 'metal', 0x1b1b1d);
  for (let i = 0; i <= 16; i++) {
    const x = 7.02 + i * 0.2;
    caja(x, x + 0.05, 0, 1.9, 1.8, 1.88, 'metal', 0x2c2c2f);
  }
  for (const y of [0.08, 0.95, 1.78]) caja(7.0, 10.3, y, y + 0.07, 1.78, 1.88, 'metal', 0x2c2c2f);
  // small plaque over the gate
  pano('frente', 8.35, 8.9, 2.05, 2.27, 1.18, 'metal', 0x25211b);

  // ground floor windows
  const gy0 = 2.45, gy1 = 3.95;
  ventana('frente', 4.4, 4.75, gy0, gy1, 1.2, {vidrio: OSC, marco: MK});
  ventana('frente', 4.75, 7.3, gy0, gy1, 1.2, {vidrio: 0xa5a698, marco: MK});
  for (let i = 1; i < 9; i++) {
    const y = gy0 + i * 0.165;
    pano('frente', 4.84, 7.21, y, y + 0.03, 1.16, 'liso', 0xc9c6b5);
  }
  for (let i = 1; i < 12; i++) {
    const x = 4.8 + i * 0.205;
    pano('frente', x, x + 0.025, gy0 + 0.08, gy1 - 0.08, 1.16, 'liso', 0xc9c6b5);
  }
  ventana('frente', 7.55, 7.95, gy0, gy1, 1.2, {vidrio: OSC, marco: MK});
  ventana('frente', 7.95, 10.3, gy0, gy1, 1.2, {vidrio: 0x9aa39c, marco: MK});
  ventana('frente', 11.1, 13.5, gy0, gy1, 1.2, {vidrio: 0x8b958c, marco: MK});
  ventana('frente', 13.5, 13.9, gy0, gy1, 1.2, {vidrio: OSC, marco: MK});
  for (const r of [[8.05, 10.2], [11.2, 13.4]])
    for (let x = r[0] + 0.15; x < r[1]; x += 0.22)
      pano('frente', x, x + 0.02, gy0 + 0.08, gy1 - 0.08, 1.16, 'liso', 0xb9b8a6);
  for (const w of [[4.4, 7.3], [7.55, 10.3], [11.1, 13.9]])
    pano('frente', w[0], w[1], gy0 - 0.2, gy0, 1.185, L, BD);
  // high grated opening
  ventana('frente', 14.3, 15.8, 3.35, 3.95, 1.2, {vidrio: 0x23272a, marco: MK});
  for (let x = 14.42; x < 15.72; x += 0.13)
    pano('frente', x, x + 0.025, 3.4, 3.9, 1.13, 'metal', 0x111111);

  // address lettering
  aviso('frente', 3.72, 4.36, 3.68, 3.92, 1.17, 'CALLE', {fondo: 0x9c6650, tinta: 0x1c1715});
  aviso('frente', 3.72, 4.36, 3.42, 3.66, 1.17, '94', {fondo: 0x9c6650, tinta: 0x1c1715});
  aviso('frente', 3.72, 4.36, 3.16, 3.40, 1.17, '17-05', {fondo: 0x9c6650, tinta: 0x1c1715});

  // entrance and window on the left side
  ventana('izq', 4.6, 6.8, 0, 2.5, 3.7, {vidrio: 0x3c464a, marco: MK, nx: 2});
  ventana('izq', 2.0, 3.9, gy0, gy1, 3.7, {vidrio: 0xa5a698, marco: MK, nx: 3});
  ventana('izq', 10.2, 12.5, gy0, gy1, 4.1, {vidrio: OSC, marco: MK, nx: 2});

  // ---------- LOW WING, RIGHT ----------
  caja(16.6, 19, 0, 4.3, 1.2, 14, L, B);
  caja(16.6, 19, 4.3, 4.45, 1.2, 1.45, L, BD);
  caja(18.75, 19, 4.3, 4.45, 1.45, 14, L, BD);
  techo(16.6, 18.75, 1.45, 14, 4.32, 'concreto', GRIS);
  ventana('frente', 16.75, 18.85, gy0, gy1, 1.2, {vidrio: 0x2b3033, marco: MK});
  for (let i = 1; i < 14; i++) {
    const x = 16.8 + i * 0.143;
    pano('frente', x, x + 0.025, gy0 + 0.07, gy1 - 0.07, 1.13, 'metal', 0xcfcbbd);
  }
  for (let i = 1; i < 9; i++) {
    const y = gy0 + 0.03 + i * 0.16;
    pano('frente', 16.82, 18.78, y, y + 0.025, 1.125, 'metal', 0xcfcbbd);
  }
  pano('frente', 16.75, 18.85, gy0 - 0.2, gy0, 1.185, L, BD);

  // ---------- UPPER MASSING ----------
  caja(3.5, 16.6, Y1, YR, 2.6, 9, L, B);
  caja(4.1, 16.6, Y1, YR, 9, ZB, L, B);
  caja(0.15, 4.1, 0, YR, 17.75, ZB, L, B);
  // glazed bay cores, set behind the brick bands
  caja(3.75, 7.8, Y1, YT, 0.7, 2.6, L, BD);
  caja(13.7, 16.35, Y1, YT, 0.95, 2.6, L, BD);
  // projecting pier, centre body and wall beside the right-hand bay
  caja(7.75, 9.6, Y1, 22.2, Z_PI, 3.2, L, B2);
  caja(9.6, 13.0, Y1, 21.5, Z_CE, 3.2, L, B);
  caja(13.0, 13.75, Y1, YT, Z_DE, 2.6, L, B);
  // undersides of the overhang
  bajo(3.5, 7.75, Z_IZ, 1.25, Y1);
  bajo(7.75, 9.6, Z_PI, 1.25, Y1);
  bajo(9.6, 13.0, Z_CE, 1.25, Y1);
  bajo(13.0, 16.6, Z_DE, 1.25, Y1);
  bajo(3.5, 3.75, 1.25, 9, Y1);

  // brick bands of both corner bays
  for (let k = 0; k <= N; k++) {
    const y0 = k === 0 ? Y1 : sill(k - 1) + WH;
    const y1 = k === N ? YT : sill(k);
    caja(3.5, 7.75, y0, y1, Z_IZ, 2.6, L, B);
    caja(13.75, 16.6, y0, y1, Z_DE, 2.6, L, B);
    if (k > 0) {
      bajo(3.5, 7.75, Z_IZ, 0.72, y0);
      bajo(3.5, 3.77, 0.72, 2.6, y0);
      bajo(13.75, 16.6, Z_DE, 0.97, y0);
      bajo(16.33, 16.6, 0.97, 2.6, y0);
    }
    // darker soldier course at the top of each band
    pano('frente', 3.5, 7.75, y1 - 0.14, y1, Z_IZ - 0.012, L, BD);
    pano('frente', 13.75, 16.6, y1 - 0.14, y1, Z_DE - 0.012, L, BD);
    pano('izq', Z_IZ, 2.6, y1 - 0.14, y1, 3.488, L, BD);
  }

  // ---------- FRONT WINDOWS ----------
  for (let k = 0; k < N; k++) {
    const a = sill(k), b = a + WH, v = vid(k);
    // left bay: two large panes and a narrow casement, wrapping the corner
    ventana('frente', 3.75, 5.5, a, b, 0.7, {vidrio: v, marco: MK, grosor: 0.05});
    ventana('frente', 5.5, 7.38, a, b, 0.7, {vidrio: v, marco: MK, grosor: 0.05});
    ventana('frente', 7.38, 7.75, a, b, 0.7, {vidrio: OSC, marco: MK, grosor: 0.05});
    ventana('izq', 0.7, 2.6, a, b, 3.75, {vidrio: v, marco: MK, grosor: 0.05});
    // narrow window next to the pier
    ventana('frente', 9.65, 10.42, a, b, Z_CE, {vidrio: v, marco: MK});
    pano('frente', 9.65, 10.42, a - 0.14, a, Z_CE - 0.012, L, BD);
    // central window: casement and fixed pane
    ventana('frente', 11.1, 11.45, a, b, Z_CE, {vidrio: OSC, marco: MK, grosor: 0.05});
    ventana('frente', 11.45, 12.7, a, b, Z_CE, {vidrio: v, marco: MK});
    pano('frente', 11.1, 12.7, a - 0.14, a, Z_CE - 0.012, L, BD);
    // right bay, wrapping the corner
    if (k === 0) {
      ventana('frente', 13.75, 14.95, a, b, 0.95, {vidrio: 0x36423e, marco: MK, grosor: 0.05, nx: 2});
      ventana('frente', 14.95, 16.35, a, b, 0.95, {vidrio: 0xb4bcba, marco: MK, grosor: 0.05});
    } else {
      ventana('frente', 13.75, 14.1, a, b, 0.95, {vidrio: OSC, marco: MK, grosor: 0.05});
      ventana('frente', 14.1, 16.35, a, b, 0.95, {vidrio: v, marco: MK, grosor: 0.05});
    }
    ventana('der', 0.95, 2.6, a, b, 16.35, {vidrio: v, marco: MK, grosor: 0.05});
    // interior blinds read as fine horizontal lines on the lower floors
    if (k === 1 || k === 2)
      for (let j = 1; j < 4; j++) {
        const y = a + j * 0.37;
        pano('frente', 3.83, 7.32, y, y + 0.018, 0.655, 'liso', 0x838b8a);
      }
  }

  // ---------- LEFT SIDE ----------
  for (let k = 0; k < N; k++) {
    const a = sill(k), b = a + WH;
    ventana('izq', 10.2, 12.5, a, b, 4.1, {vidrio: k % 2 ? 0x7f8b90 : PALE, marco: MK, nx: 2});
    pano('izq', 10.2, 12.5, a - 0.14, a, 4.088, L, BD);
    ventana('izq', 22.2, 24.8, a, b, 0.15, {vidrio: PALE, marco: MK, nx: 2});
    pano('izq', 22.2, 24.8, a - 0.14, a, 0.138, L, BD);
    if (k < N - 1) ventana('izq', 19.6, 20.6, a + 0.7, b, 0.15, {vidrio: OSC, marco: MK});
    else ventana('izq', 19.6, 20.6, a, b, 0.15, {vidrio: PALE, marco: MK});
  }
  ventana('izq', 22.2, 24.8, gy0, gy1, 0.15, {vidrio: 0x9a9d90, marco: MK, nx: 3});
  ventana('izq', 19.6, 20.6, gy0 + 0.7, gy1, 0.15, {vidrio: OSC, marco: MK});

  // ---------- RIGHT SIDE (inferred) ----------
  for (let k = 0; k < N; k++) {
    const a = sill(k), b = a + WH;
    for (const w of [[7.0, 9.0], [13.0, 14.0], [18.0, 20.2], [24.0, 26.2]]) {
      ventana('der', w[0], w[1], a, b, 16.6, {vidrio: vid(k), marco: MK, nx: w[1] - w[0] > 1.5 ? 2 : 1});
      pano('der', w[0], w[1], a - 0.14, a, 16.612, L, BD);
    }
  }

  // ---------- BACK (inferred) ----------
  for (let k = -1; k < N; k++) {
    const a = k < 0 ? gy0 : sill(k), b = a + WH;
    for (const w of [[1.0, 3.6], [5.2, 7.8], [9.4, 10.4], [12.4, 15.4]]) {
      ventana('fondo', w[0], w[1], a, b, ZB, {vidrio: PALE, marco: MK, nx: w[1] - w[0] > 1.5 ? 2 : 1});
      pano('fondo', w[0], w[1], a - 0.14, a, ZB + 0.012, L, BD);
    }
  }

  // ---------- ROOF ----------
  techo(3.7, 16.4, 3.2, 17.9, YR + 0.02, 'concreto', GRIS);
  techo(0.35, 16.4, 17.9, ZB - 0.2, YR + 0.02, 'concreto', GRIS);
  // parapets
  caja(3.5, 3.72, YR, YT, 2.6, 9, L, B);
  caja(3.5, 4.32, YR, YT, 8.78, 9, L, B);
  caja(4.1, 4.32, YR, YT, 9, 17.75, L, B);
  caja(0.15, 4.32, YR, YT, 17.75, 17.97, L, B);
  caja(0.15, 0.37, YR, YT, 17.97, ZB, L, B);
  caja(0.37, 16.6, YR, YT, ZB - 0.22, ZB, L, B);
  caja(16.38, 16.6, YR, YT, 2.6, ZB - 0.22, L, B);
  // chimney on top of the pier, with vents
  caja(8.0, 9.35, 22.2, 22.75, 0.6, 2.6, L, B2);
  caja(7.9, 9.45, 22.75, 22.9, 0.5, 2.7, 'concreto', 0x8a7468);
  for (let i = 0; i < 4; i++)
    pano('izq', 0.8 + i * 0.44, 1.1 + i * 0.44, 22.3, 22.65, 7.985, 'liso', 0x2b2522);
  // lift and stair housing
  caja(8.6, 12.6, YR, 22.7, 12, 17, L, B);
  techo(8.7, 12.5, 12.1, 16.9, 22.72, 'concreto', GRIS);
  pano('frente', 9.2, 10.1, YR, 22.5, 11.985, 'metal', 0x4a4a48);
}
