export const medidas = { ancho: 141, fondo: 126.2, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d9d6, AZUL = 0x1f56a0, AZULV = 0x1d3a94, GRIS = 0x9da3a8, GRISO = 0x83898f;
  const AMAR = 0xe6c81e, AMARO = 0xc9ab12, NEGRO = 0x1d1f23, CONC = 0xa39f96, METAL = 0xa9abab;
  const VID = 0x2f4a52, MARCO = 0xb9bdbe, PIEDRA = 0x85827b, TECHO = 0x8d9092, OSC = 0x3a3d40;

  // horizontal ribs / slats fixed to a wall plane
  function lamas(cara, a0, a1, y0, y1, p, paso, alto, sal, color){
    const n = Math.floor((y1 - y0) / paso + 0.001);
    for (let i = 0; i < n; i++){
      const y = y0 + i * paso + (paso - alto) / 2;
      if (cara === 'frente') caja(a0, a1, y, y + alto, p - sal, p + 0.02, 'metal', color);
      else if (cara === 'fondo') caja(a0, a1, y, y + alto, p - 0.02, p + sal, 'metal', color);
      else if (cara === 'der') caja(p - 0.02, p + sal, y, y + alto, a0, a1, 'metal', color);
      else caja(p - sal, p + 0.02, y, y + alto, a0, a1, 'metal', color);
    }
  }
  function pretil(x0, x1, z0, z1, y0, y1, mat, color){
    const g = 0.3;
    caja(x0, x1, y0, y1, z0, z0 + g, mat, color);
    caja(x0, x1, y0, y1, z1 - g, z1, mat, color);
    caja(x0, x0 + g, y0, y1, z0 + g, z1 - g, mat, color);
    caja(x1 - g, x1, y0, y1, z0 + g, z1 - g, mat, color);
  }
  // little house logo; m(u, y, d) maps to 3D
  function casita(m, w, y0, h){
    const s = 0.35;
    const q = (pts, d, col) => cuad(
      m(pts[0][0] * w, y0 + pts[0][1] * h, d), m(pts[1][0] * w, y0 + pts[1][1] * h, d),
      m(pts[2][0] * w, y0 + pts[2][1] * h, d), m(pts[3][0] * w, y0 + pts[3][1] * h, d), 'liso', col);
    const borde = [[0, 0], [1, 0], [1, 0.53], [0.7, 0.93], [0.3, 0.93], [0, 0.53]];
    for (let i = 0; i < 6; i++){
      const a = borde[i], b = borde[(i + 1) % 6];
      cuad(m(a[0] * w, y0 + a[1] * h, 0), m(b[0] * w, y0 + b[1] * h, 0),
        m(b[0] * w, y0 + b[1] * h, s), m(a[0] * w, y0 + a[1] * h, s), 'liso', NEGRO);
    }
    q([[0, 0], [1, 0], [1, 0.53], [0, 0.53]], s, NEGRO);
    q([[0, 0.53], [1, 0.53], [0.7, 0.93], [0.3, 0.93]], s, NEGRO);
    q([[0.36, 0.9], [0.52, 0.9], [0.52, 1], [0.36, 1]], s, NEGRO);
    q([[0.07, 0.07], [0.43, 0.07], [0.43, 0.48], [0.07, 0.48]], s + 0.04, 0xc23a34);
    q([[0.5, 0.07], [0.93, 0.07], [0.93, 0.48], [0.5, 0.48]], s + 0.04, 0xe9ebec);
    q([[0.1, 0.55], [0.43, 0.55], [0.34, 0.84], [0.31, 0.84]], s + 0.04, 0xe9b92c);
    q([[0.5, 0.55], [0.9, 0.55], [0.67, 0.86], [0.4, 0.86]], s + 0.04, 0x2450b8);
  }

  // ===================== LEFT WING (grey, x 0..45) =====================
  caja(0.2, 44.2, 0, 10.3, 1.0, 62, 'concreto', CONC);
  caja(0.2, 45, 0, 9.6, 62, 100, 'liso', 0xb4b6b5);
  // corrugated crown band
  caja(0, 45, 8.6, 10.8, 0.12, 1.4, 'metal', METAL);
  lamas('frente', 0, 45, 8.6, 10.8, 0.12, 0.22, 0.11, 0.07, 0xbcbebd);
  caja(44, 44.92, 8.6, 10.8, 1.4, 3.8, 'metal', METAL);
  lamas('der', 0.12, 3.8, 8.6, 10.8, 44.92, 0.22, 0.11, 0.07, 0xbcbebd);
  caja(0.2, 0.6, 10.3, 10.8, 1.4, 62, 'metal', METAL);
  caja(0.2, 44.2, 10.3, 10.8, 61.6, 62, 'metal', METAL);
  // solid metal left end
  caja(0.1, 6, 0, 8.6, 0.4, 1.2, 'metal', METAL);
  lamas('frente', 0.1, 6, 0.2, 8.6, 0.4, 0.3, 0.14, 0.07, 0xbcbebd);
  // concrete frame and windows
  const bw = 38.2 / 4;
  for (let i = 0; i <= 4; i++){
    const c = Math.min(43.9, 6.3 + i * bw);
    caja(c - 0.35, c + 0.35, 0, 8.6, 0.5, 1.1, 'concreto', 0xb0aca2);
  }
  caja(6, 44.2, 2.9, 3.8, 0.6, 1.1, 'concreto', 0xb0aca2);
  caja(6, 44.2, 0, 0.95, 0.75, 1.1, 'ladrillo', PIEDRA);
  for (let i = 0; i < 4; i++){
    const a = 6.65 + i * bw, b = Math.min(43.55, 5.95 + (i + 1) * bw);
    ventana('frente', a, b, 0.95, 2.9, 1.0, {vidrio: VID, marco: MARCO, nx: 4, ny: 3});
    pano('frente', a, b, 3.8, 4.7, 0.98, 'metal', 0x8e9190);
    lamas('frente', a, b, 3.8, 4.7, 0.98, 0.225, 0.1, 0.05, 0xb0b2b0);
    ventana('frente', a, b, 4.75, 7.2, 1.0, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
    lamas('frente', a, b, 4.85, 7.15, 0.95, 0.33, 0.09, 0.12, 0xa8aaa7);
    ventana('frente', a, b, 7.4, 8.5, 1.0, {vidrio: 0x3b4a4e, marco: MARCO, nx: 4, ny: 1});
  }
  // return wall facing the plaza
  caja(44.1, 44.5, 2.9, 3.8, 1.0, 3.8, 'concreto', 0xb0aca2);
  caja(44.1, 44.4, 0, 0.95, 1.0, 3.8, 'ladrillo', PIEDRA);
  ventana('der', 1.25, 3.7, 0.95, 2.9, 44.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  pano('der', 1.25, 3.7, 3.8, 4.7, 44.23, 'metal', 0x8e9190);
  ventana('der', 1.25, 3.7, 4.75, 7.2, 44.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  lamas('der', 1.25, 3.7, 4.85, 7.15, 44.25, 0.33, 0.09, 0.12, 0xa8aaa7);
  ventana('der', 1.25, 3.7, 7.4, 8.5, 44.2, {vidrio: 0x3b4a4e, marco: MARCO, nx: 2});
  caja(44, 44.92, 0, 10.8, 3.8, 8.4, 'metal', METAL);
  lamas('der', 3.8, 8, 0, 10.8, 44.92, 0.3, 0.14, 0.07, 0xbcbebd);
  casita((u, y, d) => [44.95 + d, y, 4.1 + u], 3.6, 7.1, 3.9);
  // left side facade
  for (let i = 0; i < 6; i++){
    const a = 4 + i * 9.5;
    ventana('izq', a, a + 7.5, 1, 2.9, 0.2, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
    ventana('izq', a, a + 7.5, 4.75, 7.2, 0.2, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  }
  lamas('izq', 1.4, 62, 8.6, 10.7, 0.2, 0.42, 0.2, 0.07, 0xbcbebd);

  // ===================== MAIN HOMECENTER VOLUME (x 45..99) =====================
  const ZL = 8.35, ZU = 8;
  caja(45, 72.7, 0, 7, ZL, 50, 'liso', GRIS);
  caja(75.5, 99, 0, 7, ZL, 50, 'liso', GRIS);
  caja(72.7, 75.5, 2.8, 7, ZL, 50, 'liso', GRIS);
  caja(72.7, 75.5, 0, 2.8, 10.5, 50, 'liso', OSC);
  caja(45, 99, 7, 13.5, ZU, 50, 'liso', BLANCO);
  pretil(45, 99, ZU, 50, 13.5, 14, 'liso', BLANCO);
  caja(44.98, 99.05, 13.95, 14.06, ZU - 0.05, ZU + 0.35, 'metal', 0xa5a7a7);
  caja(45, 99, 0, 11.5, 50, 114, 'liso', 0xc3c5c4);
  pretil(45, 99, 50, 114, 11.5, 12, 'liso', 0xc3c5c4);
  // faint joints on the white cladding
  for (let i = 1; i < 6; i++) pano('frente', 45, 99, 7 + i * 1.17, 7.03 + i * 1.17, ZU - 0.01, 'liso', 0xc2c3c1);
  for (let i = 1; i < 9; i++) pano('frente', 45 + i * 6, 45.04 + i * 6, 7, 13.9, ZU - 0.012, 'liso', 0xc2c3c1);
  for (let i = 1; i < 6; i++) pano('der', ZU, 50, 7 + i * 1.17, 7.03 + i * 1.17, 99.01, 'liso', 0xc2c3c1);

  // blue band, left L and right panel
  const ZB = ZU - 0.15;
  caja(45, 76.4, 7, 8.4, ZB, ZU + 0.02, 'liso', AZUL);
  caja(45, 50, 8.4, 12.4, ZB, ZU + 0.02, 'liso', AZUL);
  caja(76.4, 92.2, 7, 12.5, ZB - 0.1, ZU + 0.02, 'liso', AZUL);
  for (let i = 1; i < 9; i++) pano('frente', 76.4 + i * 1.755, 76.43 + i * 1.755, 7, 12.5, ZB - 0.112, 'liso', 0x1a4a8c);
  for (let i = 1; i < 11; i++) pano('frente', 45 + i * 2.85, 45.03 + i * 2.85, 7, 8.4, ZB - 0.012, 'liso', 0x1a4a8c);

  // main logo
  casita((u, y, d) => [52.2 + u, y, ZU - d], 4.6, 8.8, 3.8);
  aviso('frente', 57.4, 73.8, 10.2, 12.1, ZU - 0.06, 'HOMECENTER', {fondo: BLANCO, tinta: 0x1d49a8});
  aviso('frente', 62.6, 68.6, 9.15, 10.1, ZU - 0.06, 'SODIMAC', {fondo: BLANCO, tinta: 0xa8322f});
  aviso('frente', 68.9, 73.8, 9.0, 10.15, ZU - 0.06, 'corona', {fondo: BLANCO, tinta: 0x1c2f66});

  // billboard
  const ZV = ZB - 0.65;
  caja(79.1, 90.2, 8.2, 11.9, ZV, ZB, 'metal', 0x4a4d50);
  pano('frente', 79.25, 90.05, 8.35, 11.75, ZV - 0.02, 'liso', 0x2b2733);
  pano('frente', 79.25, 90.05, 8.35, 9.3, ZV - 0.03, 'liso', 0x3b2c33);
  for (let i = 0; i < 4; i++){
    const x = 80.4 + i * 1.45, t = [10.5, 10.6, 10.65, 10.4][i];
    pano('frente', x - 0.68, x + 0.68, 8.35, t - 0.75, ZV - 0.05 - i * 0.004, 'liso', 0xeebd22);
    cuad([x - 0.68, t - 0.75, ZV - 0.05], [x + 0.68, t - 0.75, ZV - 0.05], [x + 0.25, t - 0.4, ZV - 0.05], [x - 0.25, t - 0.4, ZV - 0.05], 'liso', 0xeebd22);
    pano('frente', x - 0.23, x + 0.23, t - 0.45, t + 0.2, ZV - 0.07, 'liso', 0x9a6a4c);
    pano('frente', x - 0.25, x + 0.25, t + 0.12, t + 0.38, ZV - 0.08, 'liso', 0x1c1715);
  }
  aviso('frente', 86.4, 89.7, 10.45, 11.35, ZV - 0.05, 'YO PONGO', {fondo: 0x2b2733, tinta: 0xffffff});
  aviso('frente', 87, 89.3, 9.65, 10.4, ZV - 0.05, 'LA CASA', {fondo: 0x2b2733, tinta: 0xf0cc30});
  pano('frente', 88, 89.8, 8.45, 9.45, ZV - 0.05, 'liso', 0xe9e9e9);
  pano('frente', 88.2, 88.75, 8.75, 9.2, ZV - 0.07, 'liso', 0x2450b8);
  pano('frente', 89.05, 89.55, 8.75, 9.25, ZV - 0.07, 'liso', 0xc8353a);
  // lamp arms over the billboard
  for (let i = 0; i < 4; i++){
    const x = 79.6 + i * 3.6;
    caja(x, x + 0.07, 12.85, 12.92, ZU - 1.5, ZU + 0.02, 'metal', 0x6d7073);
    caja(x - 0.2, x + 0.27, 12.78, 12.92, ZU - 1.75, ZU - 1.45, 'metal', 0x55585b);
  }

  // curtain wall, 8 bays
  const gx = 23.8 / 8;
  for (let i = 0; i < 8; i++){
    const a = 45 + i * gx, b = a + gx;
    ventana('frente', a + 0.05, b - 0.05, 0.1, 3.2, ZL, {vidrio: 0x24464b, marco: MARCO, nx: 1, ny: 3});
    ventana('frente', a + 0.05, b - 0.05, 4.0, 6.1, ZL, {vidrio: 0x35565f, marco: MARCO, nx: 1, ny: 2});
    lamas('frente', a + 0.05, b - 0.05, 3.22, 3.98, ZL, 0.19, 0.09, 0.05, 0xaeb0ae);
    lamas('frente', a + 0.05, b - 0.05, 6.12, 6.98, ZL, 0.215, 0.1, 0.05, 0xaeb0ae);
    caja(a - (i ? 0.06 : 0), a + 0.06, 0, 7, ZL - 0.14, ZL + 0.02, 'metal', 0xc0c3c3);
  }
  // pet-friendly banner
  pano('frente', 63.2, 68.5, 0.15, 2.4, ZL - 0.16, 'liso', 0x2d86c4);
  caja(63.2, 68.5, 0.08, 0.15, ZL - 0.17, ZL, 'metal', MARCO);
  aviso('frente', 63.4, 65.9, 1.45, 2.3, ZL - 0.18, 'Bienvenidos', {fondo: 0x2d86c4, tinta: 0xffffff});
  pano('frente', 66.1, 67.1, 0.2, 1.7, ZL - 0.18, 'liso', 0xe8e8e6);
  pano('frente', 66.0, 66.25, 0.9, 1.65, ZL - 0.19, 'liso', 0x26262a);
  pano('frente', 66.95, 67.2, 0.9, 1.65, ZL - 0.19, 'liso', 0x26262a);
  pano('frente', 67.5, 68.3, 0.6, 0.95, ZL - 0.18, 'liso', 0xeab52c);

  // louvred entrance bay
  pano('frente', 68.8, 72.7, 0, 7, ZL - 0.02, 'metal', 0x54585b);
  pano('frente', 75.5, 77.5, 0, 7, ZL - 0.02, 'metal', 0x54585b);
  pano('frente', 72.7, 75.5, 2.8, 7, ZL - 0.02, 'metal', 0x54585b);
  lamas('frente', 68.8, 72.6, 0.05, 2.85, ZL, 0.28, 0.17, 0.16, 0xc3c6c7);
  lamas('frente', 75.6, 77.5, 0.05, 2.85, ZL, 0.28, 0.17, 0.16, 0xc3c6c7);
  lamas('frente', 68.8, 77.5, 2.85, 6.95, ZL, 0.28, 0.17, 0.16, 0xc3c6c7);
  for (const x of [68.8, 71.7, 74.4, 77.45]) caja(x - 0.05, x + 0.05, x === 74.4 ? 2.8 : 0, 7, ZL - 0.2, ZL + 0.02, 'metal', 0x9da0a2);
  caja(72.58, 72.7, 0, 2.8, ZL - 0.2, ZL + 0.1, 'metal', 0x4c5054);
  caja(75.5, 75.62, 0, 2.8, ZL - 0.2, ZL + 0.1, 'metal', 0x4c5054);
  ventana('frente', 72.75, 75.45, 0.05, 2.75, 10.5, {vidrio: 0x22282b, marco: 0x5a5e60, nx: 3, ny: 1});
  caja(71.2, 77.1, 2.8, 3.75, ZL - 0.45, ZL, 'liso', AZULV);
  aviso('frente', 71.3, 77.0, 2.86, 3.69, ZL - 0.47, 'Bienvenidos', {fondo: AZULV, tinta: 0xffffff});

  // grey panel wall
  pano('frente', 77.5, 99, 0, 2.8, ZL - 0.015, 'liso', GRISO);
  pano('frente', 77.5, 99, 2.8, 7, ZL - 0.015, 'liso', GRIS);
  for (let i = 0; i <= 18; i++){
    const x = 77.5 + i * (21.44 / 18);
    caja(x, x + 0.05, 0, 7, ZL - 0.05, ZL + 0.01, 'metal', 0x757b81);
  }
  for (let j = 1; j < 6; j++) caja(77.5, 99, j * 1.17, j * 1.17 + 0.05, ZL - 0.05, ZL + 0.01, 'metal', 0x757b81);
  caja(84.5, 85.25, 0.1, 1.9, ZL - 0.1, ZL, 'metal', AZULV);
  caja(85.6, 88.7, 0.1, 2.2, ZL - 0.1, ZL, 'metal', AZULV);
  for (let i = 1; i < 4; i++) pano('frente', 85.6 + i * 0.775, 85.63 + i * 0.775, 0.1, 2.2, ZL - 0.115, 'liso', 0x14286a);
  caja(89.3, 91.4, 0.1, 1.0, ZL - 0.1, ZL, 'metal', AZULV);
  caja(87.5, 87.8, 4.2, 4.4, ZL - 0.3, ZL, 'metal', 0x4c5054);
  caja(77.3, 77.6, 4.3, 4.5, ZL - 0.4, ZL, 'metal', 0x4c5054);

  // antennas and lightning rods
  caja(79.4, 80.8, 13.5, 14.3, 8.6, 9.4, 'metal', 0x777a7c);
  caja(80.05, 80.17, 14.2, 17.0, 8.94, 9.06, 'metal', 0x6b6e70);
  caja(79.2, 81.1, 14.9, 15.0, 8.95, 9.05, 'metal', 0x6b6e70);
  caja(79.2, 81.1, 16.3, 16.4, 8.95, 9.05, 'metal', 0x6b6e70);
  caja(79.05, 79.35, 14.8, 17.2, 8.8, 9.05, 'liso', 0xc4c6c0);
  caja(80.95, 81.3, 14.6, 17.3, 8.8, 9.05, 'liso', 0xc4c6c0);
  for (let i = 0; i < 8; i++){
    const x = 50 + i * 6.7;
    caja(x, x + 0.04, 13.9, 15.7, 8.1, 8.14, 'metal', 0x777a7c);
  }
  // string of coloured pennants along the parapet
  const banderas = [0x2450b8, 0xe0bd30, 0xc23a34, 0xe5e5e5];
  for (let i = 0; i < 44; i++){
    const x = 46 + i * 0.68;
    cuad([x, 14.02, 8.1], [x + 0.4, 14.02, 8.1], [x + 0.24, 14.4, 8.1], [x + 0.16, 14.4, 8.1], 'liso', banderas[i % 4]);
  }

  // ===================== YELLOW CONSTRUCTOR (x 99..141) =====================
  const ZY = 7.9, XS = 107.2;
  caja(99, XS, 0, 7.9, ZY, 100, 'liso', AMAR);
  caja(XS, 140.8, 0, 8.5, ZY, 100, 'liso', AMAR);
  caja(99, XS, 7.9, 8.3, ZY, ZY + 0.3, 'liso', AMAR);
  pretil(XS, 140.8, ZY, 100, 8.5, 9, 'liso', AMAR);
  caja(99, XS, 8.28, 8.38, ZY - 0.14, ZY + 0.32, 'metal', AMARO);
  caja(XS, 140.9, 8.98, 9.08, ZY - 0.14, ZY + 0.32, 'metal', AMARO);
  caja(99, 140.9, 0, 1, ZY - 0.12, ZY + 0.02, 'ladrillo', PIEDRA);
  // each opening: x0, x1, number of bays
  const vanos = [[101.9, 107.0, 1], [112.6, 121.5, 2], [126, 134.9, 2]];
  const macizos = [[99, 101.9], [107.4, 112.6], [121.5, 126], [134.9, 140.8]];
  for (const m of macizos) lamas('frente', m[0], m[1], 1.0, 4.3, ZY, 0.4125, 0.27, 0.1, 0xf0d428);
  lamas('frente', 99, 107.0, 4.3, 8.3, ZY, 0.4, 0.26, 0.1, 0xf0d428);
  lamas('frente', 107.4, 140.8, 4.3, 9.0, ZY, 0.392, 0.26, 0.1, 0xf0d428);
  caja(107.0, 107.4, 1, 9.08, ZY - 0.16, ZY + 0.02, 'metal', AMARO);
  caja(99, 99.25, 1, 8.3, ZY - 0.16, ZY + 0.02, 'metal', AMARO);
  caja(140.5, 140.9, 1, 9.0, ZY - 0.16, ZY + 0.02, 'metal', AMARO);
  for (const v of vanos){
    const w = (v[1] - v[0]) / v[2];
    for (let i = 0; i < v[2]; i++){
      const a = v[0] + i * w, b = a + w;
      pano('frente', a, b, 1, 3.55, ZY - 0.02, 'metal', NEGRO);
      for (let k = 1; k < 3; k++) pano('frente', a + k * w / 3, a + k * w / 3 + 0.03, 1, 3.55, ZY - 0.03, 'metal', 0x33363b);
      ventana('frente', a + 0.05, b - 0.05, 3.55, 4.28, ZY, {vidrio: 0x2a3034, marco: NEGRO, nx: 5, ny: 1});
      if (i > 0) caja(a - 0.15, a + 0.15, 0, 4.3, ZY - 0.15, ZY, 'metal', 0x2a2d31);
    }
    caja(v[0] - 0.12, v[0] + 0.02, 1, 4.3, ZY - 0.15, ZY, 'metal', AMARO);
    caja(v[1] - 0.02, v[1] + 0.12, 1, 4.3, ZY - 0.15, ZY, 'metal', AMARO);
    caja(v[0] - 0.12, v[1] + 0.12, 4.28, 4.38, ZY - 0.17, ZY, 'metal', AMARO);
    caja(v[0] - 0.25, v[0] + 0.15, 0, 1.05, ZY - 0.22, ZY, 'concreto', 0xa8a59c);
    caja(v[1] - 0.15, v[1] + 0.25, 0, 1.05, ZY - 0.22, ZY, 'concreto', 0xa8a59c);
  }
  // sign
  caja(114.5, 123.5, 6.1, 7.6, ZY - 0.2, ZY, 'liso', AMAR);
  aviso('frente', 114.5, 123.5, 6.2, 7.6, ZY - 0.22, 'CONSTRUCTOR', {fondo: AMAR, tinta: 0x17181a});
  caja(118, 123.5, 5.2, 6.1, ZY - 0.2, ZY, 'liso', AMAR);
  aviso('frente', 118, 120.7, 5.3, 6.05, ZY - 0.22, 'SODIMAC', {fondo: AMAR, tinta: 0xb8302c});
  aviso('frente', 120.9, 123.4, 5.3, 6.05, ZY - 0.22, 'corona', {fondo: AMAR, tinta: 0x1c2f66});
  // right side facade
  caja(140.7, 140.95, 0, 1, ZY, 100, 'ladrillo', PIEDRA);
  lamas('der', ZY, 100, 1, 9, 140.8, 0.5, 0.32, 0.1, 0xf0d428);
  for (let i = 0; i < 6; i++) ventana('der', 14 + i * 14, 21 + i * 14, 3.4, 4.3, 140.88, {vidrio: 0x2a3034, marco: NEGRO, nx: 5});

  // ===================== ROOFS =====================
  techo(0.6, 44.2, 1.4, 61.6, 10.33, 'metal', TECHO);
  techo(0.2, 45, 62, 100, 9.63, 'metal', TECHO);
  techo(45.3, 98.7, 8.3, 49.7, 13.53, 'metal', TECHO);
  techo(45.3, 98.7, 50.3, 113.7, 11.53, 'metal', TECHO);
  techo(99, XS, 8.2, 100, 7.93, 'metal', TECHO);
  techo(XS + 0.3, 140.5, 8.2, 99.7, 8.53, 'metal', TECHO);
  // skylight strips
  for (let i = 0; i < 6; i++){
    caja(50 + i * 8.2, 51.4 + i * 8.2, 11.5, 11.75, 56, 108, 'vidrio', 0xb9c7cb);
    caja(50 + i * 8.2, 51.4 + i * 8.2, 13.5, 13.72, 16, 44, 'vidrio', 0xb9c7cb);
  }
  for (let i = 0; i < 4; i++) caja(111 + i * 7.5, 112.4 + i * 7.5, 8.5, 8.75, 16, 92, 'vidrio', 0xb9c7cb);
  // rooftop equipment
  for (let i = 0; i < 4; i++){
    caja(8 + i * 9, 11.5 + i * 9, 10.3, 11.9, 24, 27, 'metal', 0xb5b8b8);
    caja(8 + i * 9, 11.5 + i * 9, 10.3, 11.7, 42, 45, 'metal', 0xb5b8b8);
  }
  // roof camera masts on the wing corner
  caja(44.3, 44.36, 10.7, 12.3, 0.6, 0.66, 'metal', 0x777a7c);
  caja(44.15, 44.5, 12.2, 12.4, 0.5, 0.75, 'metal', 0xd0d2d2);

  // ===================== BACK =====================
  for (let i = 0; i < 5; i++){
    const a = 49 + i * 10;
    caja(a, a + 4.2, 0, 4.4, 113.95, 114.12, 'metal', 0x6f757a);
    lamas('fondo', a, a + 4.2, 0.1, 4.3, 114.12, 0.6, 0.08, 0.04, 0x8d9398);
  }
  caja(47, 97, 4.8, 5.0, 113.9, 116, 'metal', 0x7d8285);
  pano('fondo', 45, 99, 10.4, 11.4, 114.03, 'liso', AZUL);
  for (let i = 0; i < 4; i++){
    ventana('fondo', 4 + i * 10.5, 10 + i * 10.5, 5.5, 7, 100, {vidrio: VID, marco: MARCO, nx: 4});
    ventana('fondo', 109.5 + i * 7.8, 114.5 + i * 7.8, 5.5, 6.6, 100, {vidrio: 0x2a3034, marco: NEGRO, nx: 4});
  }
  caja(18, 20, 0, 2.4, 99.95, 100.1, 'metal', 0x5d6266);
  caja(120, 124, 0, 4, 99.95, 100.12, 'metal', NEGRO);
}
