export const medidas = { ancho: 19, fondo: 33.7, alto: 32.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 5.9;            // main facade plane (the terrace occupies z 0.2..5.9)
  const L = 0.1, R = 18.9;  // side walls
  const Y0 = 6.9, H = 2.8, N = 8;
  const YT = Y0 + H * N;    // 29.3
  const TOP = 30;
  const ZT = 17.5;          // back of the front tower
  const CON = 0xb7b4ab, CONL = 0xc4c0b4, BRICK = 0xa9714c, DARK = 0x2b2d30;
  const GLASS = 0x36424a, BLIND = 0xc3ccd0, WOOD = 0xb48c6c, RED = 0xb3262e;
  const hash = (n) => { const s = Math.sin(n * 12.9898 + 4.137) * 43758.5453; return s - Math.floor(s); };
  const GREENS = [0x5e6f33, 0x6f7d3a, 0x4c5c2c, 0x7d8446, 0x56682f];
  const BROWNS = [0x6b5a3a, 0x7a6844, 0x5f5236, 0x75683f];

  // ---------- MASSING ----------
  caja(L, R, 0, Y0, 7.9, 33.2, 'concreto', 0xa9a69c);
  caja(L, R, Y0, YT, F, ZT, 'concreto', CON);
  caja(L, 15.5, Y0, YT, ZT, 27, 'ladrillo', 0x9c6a50);

  // ---------- PODIUM ----------
  caja(0, 19, 5.9, Y0, 5.4, 8, 'concreto', CONL);
  caja(0, 19, 6.82, 6.96, 5.34, 5.9, 'concreto', 0xa7a398);
  caja(0.05, 0.9, 0, 5.9, F, 7.9, 'concreto', CONL);
  // Brick body, with real recesses for the red bay and the entrance
  caja(5, R, 3.5, 5.9, F, 7.9, 'ladrillo', BRICK);
  caja(5, 5.6, 0, 3.5, F, 7.9, 'ladrillo', BRICK);
  caja(8.1, 10.1, 0, 3.5, F, 7.9, 'ladrillo', BRICK);
  caja(12.3, R, 0, 3.5, F, 7.9, 'ladrillo', BRICK);

  // Parking entrance
  caja(0.9, 5, 3.5, 5.9, 6.9, 7.9, 'liso', 0x85888a);
  aviso('frente', 1.05, 2.1, 3.85, 5.5, 6.86, 'P', {fondo: RED, tinta: 0xffffff});
  aviso('frente', 2.15, 4.9, 3.85, 5.5, 6.86, 'B3 VIRREY', {fondo: 0xe9e8e4, tinta: RED});
  pano('frente', 0.9, 5, 0, 3.5, 7.86, 'metal', 0x6d7174);
  pano('frente', 1.6, 4.1, 0, 3.1, 7.82, 'liso', 0x17181a);
  for (let i = 0; i < 6; i++) caja(4.12, 4.98, 0.25 + i * 0.52, 0.29 + i * 0.52, 7.78, 7.87, 'metal', 0x54585b);
  caja(1.5, 4.2, 3.1, 3.22, 7.7, 7.88, 'metal', 0x4d5154);

  // Red bay with wooden window
  caja(5.6, 8.1, 0, 3.5, 6.5, 7.9, 'liso', 0x7c2a27);
  ventana('frente', 6.35, 7.65, 1.25, 2.6, 6.5, {vidrio: GLASS, marco: WOOD, grosor: 0.14, saliente: 0.08});
  caja(5.2, 10.1, 3.15, 3.5, 5.15, F + 0.05, 'concreto', 0xd2cfc6);
  ventana('frente', 5.6, 8.1, 3.75, 5.7, F, {vidrio: GLASS, marco: DARK, nx: 4, ny: 2});

  // Hotel entrance
  pano('frente', 10.1, 12.3, 0, 3.5, 7.8, 'liso', 0x222426);
  ventana('frente', 10.15, 12.25, 0.05, 3.4, 6.9, {vidrio: 0x2b3439, marco: DARK, nx: 2});
  caja(10.1, 12.3, 3.38, 3.5, 6.8, 7.9, 'liso', DARK);
  caja(10.1, 12.3, 0, 0.06, 6.8, 7.9, 'liso', DARK);
  aviso('frente', 10.35, 11.05, 2.1, 2.8, 6.8, 'B3', {fondo: 0x2b3439, tinta: 0xf2f2f2});
  aviso('frente', 11.35, 12.05, 2.1, 2.8, 6.8, 'B3', {fondo: 0x2b3439, tinta: 0xf2f2f2});
  caja(9.9, 12.5, 3.5, 3.85, 4.7, F, 'metal', 0xc9c9c5);
  for (let i = 0; i < 9; i++) caja(10 + i * 0.28, 10.05 + i * 0.28, 3.53, 3.82, 4.66, 4.72, 'metal', 0x85888a);
  caja(10.4, 11.75, 4.2, 5.6, F - 0.12, F, 'liso', 0xf0efec);
  aviso('frente', 10.45, 11.7, 4.65, 5.55, F - 0.15, 'B3', {fondo: 0xf0efec, tinta: RED});
  aviso('frente', 10.6, 11.55, 4.27, 4.62, F - 0.15, 'VIRREY', {fondo: 0xf0efec, tinta: 0x55565a});

  // Mezzanine glazing on the right
  ventana('frente', 13.9, 18.6, 4.3, 5.8, F, {vidrio: GLASS, marco: DARK, nx: 4, ny: 2});
  // Restaurant glazing behind the terrace
  ventana('frente', 12.7, 18.6, 0.15, 3.1, F, {vidrio: 0x2d363b, marco: DARK, nx: 6});

  // Low planters in front of the left bay
  for (let i = 0; i < 4; i++) {
    const a = 5.1 + i * 1.22;
    caja(a, a + 1.14, 0, 0.7, 5.4, 5.85, 'liso', 0x34373a);
    caja(a + 0.08, a + 1.06, 0.7, 0.92 + 0.15 * hash(i + 3), 5.46, 5.8, 'liso', GREENS[i % 5]);
  }

  // ---------- RESTAURANT TERRACE ----------
  caja(12.3, 18.95, 0, 0.12, 0.25, F, 'liso', 0x5a5550);
  const aw = 0x29292b;
  cuad([12.1, 2.85, 0.25], [18.95, 2.85, 0.25], [18.95, 4.15, F], [12.1, 4.15, F], 'liso', aw);
  caja(12.1, 18.95, 2.6, 2.87, 0.22, 0.28, 'liso', 0x222224);
  cuad([18.93, 2.6, 0.27], [18.93, 2.6, F], [18.93, 4.13, F], [18.93, 2.86, 0.27], 'liso', aw);
  cuad([12.12, 2.6, 0.27], [12.12, 2.6, F], [12.12, 4.13, F], [12.12, 2.86, 0.27], 'liso', aw);
  for (const x of [12.35, 14.05, 16, 17, 18.82]) caja(x, x + 0.08, 0.1, 2.7, 0.32, 0.4, 'metal', DARK);
  for (const x of [12.35, 18.82]) caja(x, x + 0.08, 0.1, 3.45, 2.9, 2.98, 'metal', DARK);
  const cajones = [[12.4, 14.0], [14.1, 16.0], [17.05, 18.88]];
  for (let k = 0; k < 3; k++) {
    const a = cajones[k][0], b = cajones[k][1];
    caja(a, b, 0, 0.9, 0.28, 0.72, 'liso', 0x3b3e41);
    pano('frente', a + 0.1, b - 0.1, 0.12, 0.78, 0.26, 'liso', 0x4a4e51);
    ventana('frente', a, b, 0.9, 2.0, 0.5, {vidrio: 0x59666b, marco: DARK, grosor: 0.05, nx: 2});
    for (let i = 0; i < 4; i++) {
      const w = (b - a) / 4;
      caja(a + i * w + 0.04, a + (i + 1) * w - 0.04, 0.88, 1.02 + 0.28 * hash(k * 9 + i), 0.3, 0.45, 'liso', GREENS[(i + k) % 5]);
    }
  }
  // Terrace side screens
  for (let i = 0; i < 2; i++) {
    const a = 0.75 + i * 2.55;
    ventana('der', a, a + 2.4, 0.9, 2.55, 18.86, {vidrio: 0x59666b, marco: DARK, grosor: 0.05, nx: 2});
    caja(18.6, 18.9, 0.1, 0.9, a, a + 2.4, 'liso', 0x3b3e41);
    ventana('izq', a, a + 2.4, 0.9, 2.55, 12.4, {vidrio: 0x59666b, marco: DARK, grosor: 0.05, nx: 2});
    caja(12.36, 12.65, 0.1, 0.9, a, a + 2.4, 'liso', 0x3b3e41);
  }

  // ---------- GREEN WALL AND WINDOWS ----------
  caja(0.05, 0.38, Y0, TOP, F - 0.32, F + 0.1, 'concreto', CONL);
  caja(18.62, 18.95, Y0, TOP, F - 0.32, F + 0.1, 'concreto', CONL);
  pano('frente', 0.38, 18.62, Y0, TOP, F - 0.03, 'liso', 0x4f5a2e);

  // [start, end, subdivisions, is window]
  const seg = [
    [0.38, 0.6, 1, 0], [0.6, 3.0, 3, 1], [3.0, 5.5, 3, 0], [5.5, 6.85, 2, 1],
    [6.85, 9.0, 3, 0], [9.0, 10.35, 2, 1], [10.35, 11.95, 2, 0], [11.95, 13.3, 2, 1],
    [13.3, 15.6, 3, 0], [15.6, 18.35, 3, 1], [18.35, 18.62, 1, 0]
  ];
  const filas = [0, 0.7, 1.5, 2.35, 2.8];
  const planta = (a, b, y0, y1, n, extra) => {
    const xm = (a + b) / 2, ym = (y0 + y1) / 2;
    const seco = 0.25 + 0.025 * xm + 0.22 * Math.sin(xm * 0.7 + ym * 0.33) + 0.12 * Math.sin(ym * 0.8 - xm * 0.4);
    const pal = hash(n) < seco ? BROWNS : GREENS;
    const col = pal[Math.floor(hash(n + 511) * pal.length)];
    caja(a, b, y0, y1, F - 0.07 - 0.15 * hash(n + 97) - extra, F, 'liso', col);
  };
  let n = 1;
  for (let j = 0; j < N; j++) {
    const y = Y0 + j * H;
    for (const s of seg) {
      const w = (s[1] - s[0]) / s[2];
      for (let r = 0; r < 4; r++) {
        if (s[3] && (r === 1 || r === 2)) continue;
        for (let i = 0; i < s[2]; i++) {
          n++;
          planta(s[0] + i * w, s[0] + (i + 1) * w, y + filas[r], y + filas[r + 1], n, s[3] && r === 0 ? 0.08 : 0);
        }
      }
      if (s[3]) {
        ventana('frente', s[0] + 0.03, s[1] - 0.03, y + 0.72, y + 2.33, F - 0.04,
          {vidrio: hash(j * 7 + s[0]) < 0.75 ? BLIND : 0x82929a, marco: WOOD, grosor: 0.1, saliente: 0.24});
        const m = s[1] - (s[2] === 3 ? 0.42 : 0.36);
        caja(m, m + 0.05, y + 0.8, y + 2.25, F - 0.11, F, 'metal', 0xe3e3df);
      }
    }
  }
  // Planted parapet strip
  for (const s of seg) {
    const w = (s[1] - s[0]) / s[2];
    for (let i = 0; i < s[2]; i++) {
      n++;
      planta(s[0] + i * w, s[0] + (i + 1) * w, YT, TOP - 0.12 + 0.24 * hash(n + 33), n, 0);
    }
  }
  // Planting on top of the podium cornice
  for (let i = 0; i < 20; i++) {
    const a = 0.45 + i * 0.905;
    caja(a, a + 0.86, Y0, Y0 + 0.28 + 0.4 * hash(i + 700) + (i > 14 ? 0.15 : 0), 5.48, F, 'liso', GREENS[Math.floor(hash(i + 60) * 5)]);
  }

  // ---------- SIDE WALLS ----------
  for (let j = 1; j <= N; j++) {
    const y = Y0 + j * H;
    pano('der', F + 0.1, ZT, y - 0.025, y + 0.025, R + 0.015, 'concreto', 0x9d9a92);
    pano('izq', F + 0.1, ZT, y - 0.025, y + 0.025, L - 0.015, 'concreto', 0x9d9a92);
  }
  aviso('der', 6.3, 9.5, 27.0, 29.6, R + 0.04, 'B3', {fondo: CON, tinta: 0xc0272f});
  aviso('der', 6.4, 9.4, 26.1, 26.9, R + 0.04, 'VIRREY', {fondo: CON, tinta: 0x4a4b4f});

  // Rear block: recessed right side behind an open concrete frame
  for (let j = 0; j < N; j++) {
    const y = Y0 + j * H;
    for (let k = 0; k < 3; k++) {
      const a = 18.4 + k * 2.9;
      ventana('der', a, a + 1.8, y + 0.85, y + 2.3, 15.5, {vidrio: 0x5f7078, marco: 0xd0cdc4});
    }
    for (let k = 0; k < 4; k++) {
      const a = 1.4 + k * 3.6;
      ventana('fondo', a, a + 2.2, y + 0.85, y + 2.3, 27, {vidrio: 0x5f7078, marco: 0xd0cdc4});
    }
    pano('fondo', L, 15.5, y - 0.1, y + 0.1, 27.02, 'concreto', CON);
    pano('der', ZT, 27, y - 0.1, y + 0.1, 15.52, 'concreto', CON);
  }
  caja(18.55, R, Y0, YT, 25.6, 25.95, 'concreto', CON);
  for (let j = 2; j <= N; j += 2) {
    const y = Y0 + j * H;
    caja(18.55, R, y - 0.35, y, ZT, 25.95, 'concreto', CON);
    caja(15.5, R, y - 0.35, y, 25.6, 25.95, 'concreto', CON);
  }

  // Low back volume
  for (let k = 0; k < 4; k++) {
    const a = 1.6 + k * 4.4;
    ventana('fondo', a, a + 2.6, 4.2, 5.8, 33.2, {vidrio: GLASS, marco: 0x8b8d8e, nx: 2});
    ventana('fondo', a, a + 2.6, 1, 2.7, 33.2, {vidrio: GLASS, marco: 0x8b8d8e, nx: 2});
  }
  caja(L, 0.3, Y0, Y0 + 0.9, 27, 33.2, 'concreto', CON);
  caja(R - 0.2, R, Y0, Y0 + 0.9, ZT, 33.2, 'concreto', CON);
  caja(0.3, R - 0.2, Y0, Y0 + 0.9, 33, 33.2, 'concreto', CON);
  techo(0.3, R - 0.2, 27, 33, Y0 + 0.03, 'concreto', 0x8a8780);

  // ---------- ROOF ----------
  techo(L, R, F, ZT, YT + 0.03, 'concreto', 0x8a8780);
  techo(L, 15.5, ZT, 27, YT + 0.03, 'concreto', 0x858279);
  caja(0.38, 18.62, YT, TOP - 0.1, F, F + 0.2, 'concreto', CON);
  caja(L, L + 0.2, YT, TOP, F + 0.1, 27, 'concreto', CON);
  caja(R - 0.2, R, YT, TOP, F + 0.1, ZT, 'concreto', CON);
  caja(15.5, R - 0.2, YT, TOP, ZT - 0.2, ZT, 'concreto', CON);
  caja(15.3, 15.5, YT, TOP, ZT, 27, 'concreto', CON);
  caja(0.3, 15.3, YT, TOP, 26.8, 27, 'concreto', CON);
  // Brick chimney near the right edge, and lift core
  caja(17.4, 18.65, YT, 31.7, 15.4, 17.1, 'ladrillo', 0x96604a);
  caja(17.3, 18.7, 31.7, 31.85, 15.3, 17.2, 'concreto', 0x9d9a92);
  caja(6.5, 11.5, YT, 32, 15.5, 21, 'concreto', 0xaaa79e);
  caja(6.4, 11.6, 32, 32.15, 15.4, 21.1, 'concreto', 0x94918a);
  pano('frente', 7.2, 8.1, YT + 0.05, 31.4, 15.47, 'metal', 0x6d7174);
  // Rooftop equipment
  caja(2.2, 3.8, YT, 30.4, 11, 12.4, 'metal', 0xb4b6b6);
  caja(4.4, 6, YT, 30.4, 11, 12.4, 'metal', 0xb4b6b6);
  caja(3, 5, YT, 30.6, 22, 24, 'metal', 0xa9abab);
}
