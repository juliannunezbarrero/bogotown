export const medidas = { ancho: 31.4, fondo: 55.0, alto: 46.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xb9bbbe, GRIS = 0x8b8f92, PARDO = 0x5a544d, OSCURO = 0x3a3836, NEGRO = 0x232425;
  const VERDE = 0x5f9a2c, METAL = 0xb4b9bd, VID = 0x46525d, VIDOSC = 0x272d33, LAMA = 0x77766f;
  const TOP = 44.1, ROOF = 43.4, H = 3.3;
  const Y = k => 4.2 + (k - 2) * H; // floor level of storey k (2..13)
  // box projecting d outwards from wall plane p
  const B = (c, a0, a1, y0, y1, p, d, m, k) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - d, p, m, k);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p, p + d, m, k);
    else if (c === 'izq') caja(p - d, p, y0, y1, a0, a1, m, k);
    else caja(p, p + d, y0, y1, a0, a1, m, k);
  };
  const soffit = (x0, x1, z0, z1, y, k) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', k);
  // light window: frame panel with the glass panel just in front (4 triangles)
  const ligera = (c, a0, a1, y0, y1, p, g, vidrio, marco) => {
    const s = (c === 'frente' || c === 'izq') ? -1 : 1;
    pano(c, a0, a1, y0, y1, p + s * 0.01, 'metal', marco);
    pano(c, a0 + g, a1 - g, y0 + g, y1 - g, p + s * 0.02, 'vidrio', vidrio);
  };

  // ---------- TOWER MASSING ----------
  caja(2.3, 22.8, 4.0, ROOF, 0.4, 19.4, 'liso', PARDO);
  caja(2.3, 22.8, 0, 4.0, 0.4, 6, 'liso', PARDO);
  caja(2.3, 18.5, 0, 4.0, 6, 15.4, 'liso', OSCURO);
  caja(2.3, 22.8, 0, 4.0, 15.4, 19.4, 'liso', GRIS);
  soffit(18.5, 22.8, 6, 15.4, 3.99, 0x4a4a48);
  caja(0.35, 2.3, 0, ROOF, 4.2, 19.4, 'liso', PARDO);
  caja(0.35, 21.7, 0, ROOF, 19.4, 28, 'liso', PARDO);
  techo(2.3, 22.6, 0.6, 19.4, ROOF + 0.02, 'concreto', 0x77787a);
  techo(0.55, 21.5, 19.4, 27.8, ROOF + 0.02, 'concreto', 0x77787a);
  // parapets
  caja(22.6, 22.8, ROOF, TOP, 0.4, 19.4, 'liso', GRIS);
  caja(21.7, 22.6, ROOF, TOP, 19.2, 19.4, 'liso', GRIS);
  caja(21.5, 21.7, ROOF, TOP, 19.4, 28, 'liso', GRIS);
  caja(0.35, 21.5, ROOF, TOP, 27.8, 28, 'liso', GRIS);
  caja(0.35, 0.55, ROOF, TOP, 4.2, 27.8, 'liso', OSCURO);
  caja(0.55, 2.5, ROOF, TOP, 4.2, 4.4, 'liso', OSCURO);
  caja(2.3, 2.5, ROOF, TOP, 0.4, 4.2, 'liso', PARDO);
  // lift machine room
  caja(7.5, 14.5, ROOF, 46.4, 11, 18, 'liso', GRIS);
  techo(7.4, 14.6, 10.9, 18.1, 46.45, 'concreto', 0x6e6f70);
  ventana('frente', 9.5, 12.5, 44.5, 45.6, 11, {vidrio: NEGRO, marco: GRIS, nx: 3});
  caja(16.5, 18.5, ROOF, 44.8, 13, 15, 'metal', 0x9a9da0);
  baranda('frente', 2.5, 12.2, TOP, 0.25, {alto: 0.6, color: 0x55585a, cada: 1.6});
  baranda('der', 6, 19.2, TOP, 22.7, {alto: 0.7, color: 0x55585a, cada: 1.6});

  // ---------- CURTAIN WALLS (storeys 3 to 13) ----------
  const y0c = Y(3) - 0.6;
  const cortina = (c, a0, a1, p, n, abatibles) => {
    const w = (a1 - a0) / n;
    const q = (c === 'frente' || c === 'izq') ? p - 0.02 : p + 0.02;
    for (let k = 3; k <= 13; k++) {
      const b = Y(k) - 0.6;
      pano(c, a0, a1, b, b + 0.65, q, 'vidrio', VIDOSC);
      pano(c, a0, a1, b + 0.65, b + 1.7, q, 'vidrio', 0x3b454e);
      pano(c, a0, a1, b + 1.7, b + 3.3, q, 'vidrio', k % 3 === 0 ? 0x4e5a65 : VID);
      for (const h of [0, 0.65, 1.15, 1.7])
        B(c, a0, a1, b + h - 0.03, b + h + 0.03, p, 0.09, 'metal', METAL);
      if (abatibles) for (let i = 0; i < n; i++) {
        const m = a0 + w * (i + 0.5);
        ligera(c, m - 0.55, m + 0.55, b + 1.2, b + 1.65, q, 0.05,
          (k === 10 && i === 1) ? 0x14171a : 0x3f4a54, 0x858b90);
      }
    }
    pano(c, a0, a1, 43.2, TOP, q, 'vidrio', 0x59626a);
    B(c, a0, a1, 43.17, 43.23, p, 0.09, 'metal', METAL);
    B(c, a0, a1, TOP - 0.08, TOP, p, 0.09, 'metal', METAL);
    for (let i = 1; i < n; i++)
      B(c, a0 + w * i - 0.025, a0 + w * i + 0.025, y0c, TOP, p, 0.05, 'metal', 0x4a4f54);
  };
  // front: the curtain wall overhangs the two lower storeys
  caja(2.3, 12.3, y0c, TOP, 0.05, 0.4, 'liso', NEGRO);
  soffit(2.3, 12.3, 0.05, 0.4, y0c - 0.01, 0x55585a);
  cortina('frente', 2.35, 12.3, 0.05, 4, true);
  B('frente', 2.3, 2.38, y0c, TOP, 0.05, 0.1, 'metal', METAL);
  // left side
  cortina('izq', 4.2, 14, 0.35, 5, false);

  // ribbed strip between curtain wall and pilaster
  caja(12.3, 12.7, 0, TOP, 0.1, 0.4, 'metal', 0x7d8184);
  for (let i = 0; i < 3; i++)
    pano('frente', 12.34 + i * 0.13, 12.39 + i * 0.13, y0c, TOP, 0.085, 'metal', 0x55595c);

  // ---------- FRONT, RIGHT HALF ----------
  caja(12.7, 13.6, 0, 45.9, -0.2, 0.6, 'liso', BLANCO);
  caja(21.9, 22.8, 0, 45.9, 0, 0.9, 'liso', BLANCO);
  for (let y = 1.65; y < 45.5; y += 1.65) {
    pano('frente', 12.7, 13.6, y, y + 0.03, -0.21, 'liso', 0x85888b);
    pano('frente', 21.9, 22.8, y, y + 0.03, -0.01, 'liso', 0x85888b);
  }
  const R0 = 13.6, R1 = 21.9, wR = (R1 - R0) / 5;
  for (let k = 2; k <= 13; k++) {
    const y = Y(k);
    caja(R0, R1, y - 0.6, y + 0.3, 0.02, 0.4, 'liso', BLANCO);
    soffit(R0, R1, 0.02, 0.4, y - 0.61, GRIS);
    for (let i = 1; i < 5; i++)
      pano('frente', R0 + wR * i - 0.012, R0 + wR * i + 0.012, y - 0.6, y + 0.3, 0.01, 'liso', 0x8a8d90);
    ventana('frente', R0, R1, y + 0.3, y + 2.7, 0.38, {vidrio: k % 4 === 1 ? 0x55626c : VID, marco: 0x4a4f54, nx: 5});
    caja(R0, R1, y + 0.72, y + 0.78, 0.2, 0.4, 'metal', METAL);
    caja(R0, R1, y + 1.22, y + 1.28, 0.2, 0.4, 'metal', METAL);
    for (let i = 0; i < 5; i++) {
      const m = R0 + wR * (i + 0.5);
      ligera('frente', m - 0.42, m + 0.42, y + 0.8, y + 1.2, 0.35, 0.05, 0x39434c, 0x9a9fa3);
    }
  }
  caja(R0, R1, 43.2, TOP, 0.02, 0.4, 'liso', BLANCO);
  // green vertical fin, storeys 3 to 11
  caja(20.12, 20.42, Y(3) - 0.5, Y(11) + 2.9, -0.4, 0.05, 'metal', VERDE);
  // for-sale banners
  aviso('frente', 15.5, 17.1, Y(4) + 0.32, Y(4) + 0.7, 0.18, 'SE VENDE', {fondo: 0xd9dde0, tinta: 0xc0392b});
  aviso('frente', 18.5, 20.0, Y(4) + 0.32, Y(4) + 0.7, 0.18, 'SE VENDE', {fondo: 0xd9dde0, tinta: 0xc0392b});
  aviso('frente', 4.4, 5.8, Y(3) + 1.2, Y(3) + 1.7, -0.06, 'ARRIENDO', {fondo: 0xd9dde0, tinta: 0xc0392b});

  // ---------- FRONT, LOWER STOREYS ----------
  caja(3.2, 12.3, 3.5, 4.8, 0.15, 0.4, 'liso', BLANCO);
  soffit(3.2, 12.3, 0.15, 0.4, 3.49, GRIS);
  ventana('frente', 3.2, 12.3, 4.8, 6.85, 0.39, {vidrio: VIDOSC, marco: 0x3a3e42, nx: 4});
  ventana('frente', 3.2, 5.4, 0.15, 3.45, 0.39, {vidrio: 0x46525a, marco: METAL});
  ventana('frente', 5.4, 8.0, 0.05, 2.8, 0.39, {vidrio: 0x3c464d, marco: 0xd0d3d5, grosor: 0.1, nx: 2});
  ventana('frente', 5.4, 8.0, 2.8, 3.45, 0.39, {vidrio: VIDOSC, marco: 0xd0d3d5, nx: 2});
  ventana('frente', 8.0, 12.3, 0.15, 3.45, 0.39, {vidrio: VIDOSC, marco: 0x4a4f54, nx: 3});
  ventana('frente', R0, R1, 0.15, 3.55, 0.39, {vidrio: VIDOSC, marco: 0x4a4f54, nx: 5});
  caja(3.2, 5.4, 0, 0.15, 0.25, 0.4, 'liso', GRIS);
  caja(8.0, 12.3, 0, 0.15, 0.25, 0.4, 'liso', GRIS);
  caja(R0, R1, 0, 0.15, 0.25, 0.4, 'liso', GRIS);
  pano('frente', 3.3, 5.3, 1.7, 1.78, 0.31, 'liso', 0xc8ccd0);
  pano('frente', 8.1, 12.2, 1.7, 1.76, 0.31, 'liso', 0x9a9fa3);
  aviso('frente', 5.8, 6.4, 2.1, 2.5, 0.3, 'ABIERTO', {fondo: 0xe0702a, tinta: 0xffffff});
  caja(6.55, 6.6, 0.9, 1.5, 0.24, 0.38, 'metal', 0xd8dadc);

  // ---------- OPEN CORNER WITH BALCONIES ----------
  pano('izq', 0.45, 1.3, y0c, TOP, 2.28, 'vidrio', VIDOSC);
  for (let k = 3; k <= 13; k++) {
    const y = Y(k);
    B('izq', 0.4, 1.3, y - 0.62, y - 0.52, 2.3, 0.08, 'metal', 0x8d9296);
    B('izq', 0.4, 1.3, y + 0.55, y + 0.61, 2.3, 0.08, 'metal', 0x8d9296);
    caja(0.6, 2.3, y - 0.35, y, 2.7, 4.2, 'metal', NEGRO);
    soffit(0.6, 2.3, 2.7, 4.2, y - 0.36, 0x1c1d1e);
    baranda('frente', 0.6, 2.3, y, 2.75, {alto: 1.0, color: NEGRO, cada: 0.35});
    baranda('izq', 2.7, 4.2, y, 0.65, {alto: 1.0, color: NEGRO, cada: 0.35});
    ventana('frente', 0.75, 1.95, y + 0.05, y + 2.4, 4.19, {vidrio: 0x4b5761, marco: 0xa9adb0});
    if (k === 7 || k === 9 || k === 10)
      caja(1.3, 2.1, y, y + 0.75, 3.0, 3.5, 'metal', 0xb0b3b3);
  }
  caja(0.35, 0.5, 0, TOP, 4.04, 4.2, 'metal', 0xc3c6c8);
  ventana('frente', 0.6, 2.2, 0.15, 3.4, 4.19, {vidrio: VIDOSC, marco: METAL});
  caja(0.5, 2.3, 3.5, 4.8, 4.05, 4.2, 'liso', BLANCO);
  ventana('frente', 0.6, 2.2, 4.85, 6.4, 4.19, {vidrio: VID, marco: METAL});

  // ---------- LEFT SIDE OF THE TOWER ----------
  B('izq', 4.2, 14, 3.5, 4.8, 0.35, 0.05, 'liso', BLANCO);
  ventana('izq', 4.3, 14, 4.8, 6.85, 0.34, {vidrio: VIDOSC, marco: 0x4a4f54, nx: 5});
  ventana('izq', 4.3, 14, 0.15, 3.45, 0.34, {vidrio: VIDOSC, marco: 0x4a4f54, nx: 5});
  B('izq', 14, 14.2, 0, TOP, 0.35, 0.17, 'metal', VERDE);
  pano('izq', 14.2, 16.5, 0, TOP, 0.33, 'liso', OSCURO);
  for (let y = 0.8; y < 43.8; y += 0.825)
    pano('izq', 14.2, 16.5, y, y + 0.05, 0.32, 'liso', 0x2a2928);
  B('izq', 16.5, 17.3, 0, TOP + 0.5, 0.35, 0.15, 'liso', GRIS);
  B('izq', 27.3, 28, 0, TOP, 0.35, 0.15, 'liso', GRIS);
  for (let k = 2; k <= 13; k++) {
    const y = Y(k);
    ventana('izq', 17.3, 20, y + 0.3, y + 2.7, 0.34, {vidrio: VIDOSC, marco: 0x7f8488, nx: 2, ny: 2});
    B('izq', 17.3, 20, y - 0.6, y + 0.3, 0.35, 0.05, 'liso', GRIS);
    ventana('izq', 22.4, 24.6, y + 1.3, y + 2.0, 0.34, {vidrio: NEGRO, marco: 0x3a3a3a, nx: 2, saliente: 0.12});
  }
  // side entrance
  ventana('izq', 17.3, 20, 0.05, 3.4, 0.34, {vidrio: VIDOSC, marco: METAL, nx: 2});
  ventana('izq', 20.8, 26.4, 0.05, 3.4, 0.34, {vidrio: VIDOSC, marco: METAL, nx: 4});

  // ---------- RIGHT SIDE OF THE TOWER ----------
  pano('der', 0.9, 6, 0, TOP, 22.815, 'liso', BLANCO);
  pano('der', 15.4, 19.4, 0, TOP, 22.815, 'liso', 0x9a9ea1);
  for (let y = 1.1; y < 44; y += 1.1) {
    pano('der', 0, 6, y, y + 0.03, 22.83, 'liso', 0x85888b);
    pano('der', 15.4, 19.4, y, y + 0.03, 22.83, 'liso', 0x74787b);
  }
  for (const z of [2.2, 4.4]) pano('der', z, z + 0.03, 0, TOP, 22.83, 'liso', 0x85888b);
  for (const z of [16.7, 18.05]) pano('der', z, z + 0.03, 0, TOP, 22.83, 'liso', 0x74787b);
  // louvred screen
  pano('der', 6, 15.4, 4.0, TOP, 22.815, 'liso', 0x474641);
  for (let k = 2; k <= 13; k++) {
    const b = Y(k) - 0.2;
    for (let s = 0; s < 9; s++)
      B('der', 6, 15.4, b + 0.36 + s * 0.325, b + 0.55 + s * 0.325, 22.8, 0.13, 'metal', LAMA);
    B('der', 6, 10.2, b, b + 0.16, 22.8, 0.24, 'metal', NEGRO);
    B('der', 10.2, 15.4, b, b + 0.3, 22.8, 0.2, 'liso', BLANCO);
    B('der', 4.7, 6.2, b, b + 0.2, 22.8, 0.48, 'metal', NEGRO);
  }
  B('der', 10.15, 10.25, 4, TOP, 22.8, 0.17, 'metal', 0x5e5d58);
  B('der', 15.3, 15.45, 4, TOP, 22.8, 0.2, 'metal', GRIS);
  // green logo near the top
  for (const [z, y] of [[16.4, 41.9], [17.6, 41.9], [16.4, 40.7], [17.6, 40.7]]) {
    B('der', z, z + 1.05, y, y + 1.05, 22.8, 0.14, 'liso', 0x3f7d3a);
    pano('der', z + 0.3, z + 0.75, y + 0.3, y + 0.75, 22.95, 'liso', 0x9a9ea1);
  }
  aviso('der', 15.8, 19.2, 39.5, 40.4, 22.85, 'Colmex', {fondo: 0x9a9ea1, tinta: 0x2f5e33});
  // parking bay under the screen
  pano('der', 6, 15.4, 0, 3.95, 18.52, 'liso', 0x2b2b2a);
  caja(22.1, 22.7, 0, 4.0, 10.4, 11.0, 'concreto', 0x6d6d6a);
  for (let i = 0; i < 4; i++)
    caja(22.07, 22.73, 0.3 + i * 0.3, 0.6 + i * 0.3, 10.37, 11.03, 'liso', i % 2 ? 0x222222 : 0xd9a520);
  B('der', 2.6, 4.6, 0.6, 2.8, 22.8, 0.15, 'liso', 0xc1272d);

  // rear part of the right side, inside the light well
  for (let k = 2; k <= 13; k++) {
    const y = Y(k);
    ventana('der', 20.5, 23.2, y + 0.5, y + 2.6, 21.71, {vidrio: VIDOSC, marco: GRIS, nx: 2});
    ventana('der', 24.2, 26.9, y + 0.5, y + 2.6, 21.71, {vidrio: VIDOSC, marco: GRIS, nx: 2});
    B('der', 19.4, 28, y - 0.4, y + 0.1, 21.7, 0.06, 'liso', GRIS);
  }

  // ---------- REAR VOLUMES ----------
  const HM = 31, HL = 25;
  caja(0.2, 21.7, 0, HM, 28, 38, 'liso', GRIS);
  caja(21.7, 22.6, 0, HM, 30.6, 38, 'liso', GRIS);
  caja(22.6, 26.5, 0, HM, 29.2, 38, 'liso', GRIS);
  caja(26.5, 31.4, 0, HM, 32, 38, 'liso', GRIS);
  // oblique front corner
  cuad([26.5, 0, 28], [31.4, 0, 32], [31.4, HM, 32], [26.5, HM, 28], 'liso', GRIS);
  cuad([26.5, 0, 28], [26.5, 0, 32], [26.5, HM, 32], [26.5, HM, 28], 'liso', GRIS);
  cuad([26.5, HM, 28], [31.4, HM, 32], [28.95, HM, 32], [26.5, HM, 32], 'concreto', 0x77787a);
  techo(0.4, 31.2, 32, 37.8, HM + 0.02, 'concreto', 0x77787a);
  caja(0.2, 0.4, HM, HM + 0.7, 28, 38, 'liso', BLANCO);
  caja(0.4, 31.4, HM, HM + 0.7, 37.8, 38, 'liso', GRIS);
  caja(31.2, 31.4, HM, HM + 0.7, 32, 37.8, 'liso', GRIS);
  caja(22.6, 26.5, HM, HM + 0.7, 29.2, 29.4, 'liso', GRIS);

  caja(0.2, 31.4, 0, HL, 38, 54, 'liso', PARDO);
  caja(1.6, 31.4, 0, HL, 54, 54.9, 'liso', GRIS);
  techo(0.4, 31.2, 38, 54.8, HL + 0.02, 'concreto', 0x77787a);
  caja(0.2, 0.4, HL, HL + 0.7, 38, 54, 'liso', GRIS);
  caja(1.6, 31.4, HL, HL + 0.7, 54.8, 55, 'liso', GRIS);
  caja(31.2, 31.4, HL, HL + 0.7, 38, 54.8, 'liso', GRIS);
  // roof-terrace pergola
  for (let i = 0; i < 5; i++) {
    const z = 39 + i * 3.6;
    caja(0.5, 0.65, HL, 27.5, z, z + 0.15, 'metal', 0x5a5d60);
    caja(3.4, 3.55, HL, 27.5, z, z + 0.15, 'metal', 0x5a5d60);
    caja(0.3, 3.8, 27.4, 27.6, z, z + 0.15, 'metal', 0x5a5d60);
  }
  for (let i = 0; i < 7; i++)
    caja(0.35 + i * 0.55, 0.45 + i * 0.55, 27.6, 27.72, 38.6, 53.8, 'metal', 0x6d7073);

  // left face of the rear volumes
  for (const [z0, z1, h] of [[28, 28.6, HM], [32.6, 33.3, HM], [37.4, 38.1, HM], [43, 43.7, HL]])
    B('izq', z0, z1, 0, h + 0.7, 0.2, 0.18, 'liso', BLANCO);
  for (let k = 2; k <= 9; k++) {
    const y = Y(k);
    for (const [z0, z1] of [[28.6, 32.6], [33.3, 37.4]]) {
      ventana('izq', z0, z1, y + 0.3, y + 2.7, 0.19, {vidrio: VID, marco: 0x8d9296, nx: 3, ny: 2});
      B('izq', z0, z1, y - 0.6, y + 0.3, 0.2, 0.06, 'liso', GRIS);
    }
  }
  ventana('izq', 28.7, 32.5, 0.1, 3.4, 0.19, {vidrio: VIDOSC, marco: 0x55595c, nx: 3});
  ventana('izq', 33.4, 37.3, 0.1, 3.4, 0.19, {vidrio: VIDOSC, marco: 0x55595c, nx: 3});
  for (const [z0, z1, n] of [[38.1, 43, 4], [43.7, 53, 7]]) {
    ventana('izq', z0, z1, 0.1, 3.4, 0.19, {vidrio: VIDOSC, marco: 0x55595c, nx: n});
    B('izq', z0, z1, 3.5, 4.4, 0.2, 0.1, 'liso', BLANCO);
    ventana('izq', z0, z1, 4.4, 10.2, 0.19, {vidrio: VIDOSC, marco: 0x55595c, nx: n, ny: 2});
    for (let k = 4; k <= 7; k++) {
      const y = Y(k);
      ventana('izq', z0, z1, y + 0.2, y + 2.8, 0.19, {vidrio: 0x5b6770, marco: 0x9a9fa3, nx: n});
      B('izq', z0, z1, y - 0.5, y + 0.2, 0.2, 0.12, 'liso', GRIS);
      B('izq', z0, z1, y + 0.95, y + 1.01, 0.2, 0.1, 'metal', METAL);
    }
    B('izq', z0, z1, 23.5, HL, 0.2, 0.12, 'liso', GRIS);
  }

  // set-back wing seen through the gap on the right: balconies and green fin
  for (let k = 2; k <= 8; k++) {
    const y = Y(k);
    ventana('frente', 22.65, 23.6, y + 0.2, y + 2.6, 29.19, {vidrio: VIDOSC, marco: 0x55595c});
    ventana('frente', 23.9, 25.8, y + 0.05, y + 2.4, 29.19, {vidrio: 0x3f4a54, marco: 0xc8cbcd, nx: 2});
    caja(23.7, 26.0, y - 0.2, y, 28.15, 29.2, 'liso', GRIS);
    soffit(23.7, 26.0, 28.15, 29.2, y - 0.21, 0x5e6163);
    caja(23.7, 26.0, y, y + 1.0, 28.15, 28.3, 'liso', 0x6f706e);
    B('frente', 22.6, 23.7, y - 0.5, y + 0.1, 29.2, 0.08, 'liso', BLANCO);
  }
  caja(26.0, 26.25, Y(2) - 0.3, Y(9) + 0.6, 28.1, 29.2, 'metal', VERDE);
  ventana('frente', 22.8, 25.8, 0.1, 3.2, 29.19, {vidrio: VIDOSC, marco: 0x55595c, nx: 3});

  // ---------- BACK (not visible from the street: light windows) ----------
  for (let k = 2; k <= 7; k++) {
    const y = Y(k);
    rejilla(2.2, 30.8, y + 0.5, y + 2.6, 5, 1, (a0, a1, b0, b1) =>
      ligera('fondo', a0, a1, b0, b1, 54.91, 0.08, VID, 0x8d9296),
      {margenX: 0.35, margenY: 0});
    pano('fondo', 1.6, 31.4, y - 0.3, y - 0.1, 54.92, 'liso', 0x74787b);
  }
  pano('fondo', 13, 18, 0, 3.2, 54.92, 'metal', 0x55595c);
  for (let k = 8; k <= 9; k++)
    rejilla(1.5, 30.5, Y(k) + 0.9, Y(k) + 2.6, 5, 1, (a0, a1, b0, b1) =>
      ventana('fondo', a0, a1, b0, b1, 38.01, {vidrio: VID, marco: 0x8d9296, nx: 3}),
      {margenX: 0.4, margenY: 0});
  for (let k = 10; k <= 13; k++)
    rejilla(1.5, 21, Y(k) + 0.8, Y(k) + 2.6, 4, 1, (a0, a1, b0, b1) =>
      ventana('fondo', a0, a1, b0, b1, 28.01, {vidrio: VID, marco: 0x8d9296, nx: 2}),
      {margenX: 0.5, margenY: 0});
}
