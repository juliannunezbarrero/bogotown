export const medidas = { ancho: 13.4, fondo: 13.0, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x7c8850, OSCURO = 0x3f6539, GRIS = 0xc3c4c0, NEGRO = 0x1d1e23;
  const VID = 0x2c3136, MARCO = 0x34332f, REJA = 0x25272a, BLANCO = 0xd2d4d2, REMATE = 0x55594a;

  // ---------- main volumes ----------
  caja(0.2, 7.85, 0, 8.6, 0.7, 13.0, 'concreto', GRIS);
  caja(7.85, 12.6, 0, 8.75, 0.2, 8.3, 'concreto', GRIS);
  caja(7.85, 13.3, 0, 8.6, 8.3, 13.0, 'concreto', GRIS);

  // ---------- left facade section (set back, lower) ----------
  caja(0.2, 7.85, 0, 4.2, 0.5, 0.7, 'concreto', OSCURO);
  caja(0.2, 7.85, 5.75, 7.0, 0.5, 0.7, 'concreto', VERDE);
  caja(0.2, 7.85, 8.2, 9.1, 0.5, 0.7, 'concreto', VERDE);
  for (const [y0, y1] of [[4.2, 5.75], [7.0, 8.2]]) {
    caja(0.2, 2.4, y0, y1, 0.5, 0.7, 'concreto', VERDE);
    if (y0 < 5) {
      caja(4.85, 5.55, 4.2, 5.0, 0.5, 0.7, 'concreto', OSCURO);
      caja(4.85, 5.55, 5.0, 5.75, 0.5, 0.7, 'concreto', VERDE);
    } else {
      caja(4.85, 5.55, y0, y1, 0.5, 0.7, 'concreto', VERDE);
    }
    caja(7.7, 7.85, y0, y1, 0.5, 0.7, 'concreto', VERDE);
  }

  // ---------- right facade section (forward, taller) ----------
  caja(7.85, 12.6, 0, 0.6, 0, 0.2, 'concreto', OSCURO);
  caja(7.85, 12.6, 2.75, 4.2, 0, 0.2, 'concreto', OSCURO);
  caja(7.85, 12.6, 5.75, 7.05, 0, 0.2, 'concreto', VERDE);
  caja(7.85, 12.6, 8.35, 9.5, 0, 0.2, 'concreto', VERDE);
  for (const [y0, y1, c] of [[0.6, 2.75, OSCURO], [4.2, 5.75, VERDE], [7.05, 8.35, VERDE]]) {
    caja(7.85, 8.05, y0, y1, 0, 0.2, 'concreto', c);
    caja(12.4, 12.6, y0, y1, 0, 0.2, 'concreto', c);
  }
  // green return where the right section steps forward
  caja(7.8, 7.87, 0, 4.2, 0.02, 0.52, 'concreto', OSCURO);
  caja(7.8, 7.87, 4.2, 9.5, 0.02, 0.52, 'concreto', VERDE);

  // ---------- upper windows, recessed, with security bars ----------
  function hueco(a0, a1, y0, y1, p, nx, paso) {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1 });
    const n = Math.round((a1 - a0) / paso);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.011, x + 0.011, y0, y1, p - 0.12, p - 0.098, 'metal', REJA);
    }
    caja(a0, a1, y0 + 0.3, y0 + 0.33, p - 0.125, p - 0.095, 'metal', REJA);
    caja(a0, a1, y1 - 0.3, y1 - 0.27, p - 0.125, p - 0.095, 'metal', REJA);
  }
  hueco(2.4, 4.85, 4.2, 5.75, 0.7, 3, 0.17);
  hueco(5.55, 7.7, 4.2, 5.75, 0.7, 3, 0.17);
  hueco(8.05, 12.4, 4.2, 5.75, 0.2, 5, 0.2);
  hueco(2.4, 4.85, 7.0, 8.2, 0.7, 3, 0.2);
  hueco(5.55, 7.7, 7.0, 8.2, 0.7, 3, 0.2);
  hueco(8.05, 12.4, 7.05, 8.35, 0.2, 5, 0.2);

  // sills
  caja(2.35, 4.9, 4.14, 4.2, 0.44, 0.6, 'concreto', 0x68744a);
  caja(5.5, 7.75, 4.14, 4.2, 0.44, 0.6, 'concreto', 0x68744a);
  caja(2.35, 4.9, 6.94, 7.0, 0.44, 0.6, 'concreto', 0x8d9668);
  caja(5.5, 7.75, 6.94, 7.0, 0.44, 0.6, 'concreto', 0x8d9668);
  caja(8.0, 12.45, 6.99, 7.05, -0.06, 0.1, 'concreto', 0x8d9668);

  // "for rent" sign on the second-floor window bars
  caja(9.0, 10.1, 4.6, 5.42, 0.03, 0.11, 'liso', 0xe9e9e6);
  aviso('frente', 9.03, 10.07, 4.88, 5.17, 0.02, 'ARRIENDA', { fondo: 0xc8473c, tinta: 0xffffff });
  aviso('frente', 9.03, 10.07, 4.62, 4.86, 0.02, '333 033 4242', { fondo: 0xe9e9e6, tinta: 0x222222 });

  // ---------- ground floor, right: restaurant ----------
  hueco(8.05, 12.4, 0.6, 2.75, 0.2, 5, 0.16);
  // awning head box
  caja(7.85, 12.6, 3.55, 4.1, -0.25, 0, 'liso', NEGRO);
  // sloping canvas
  cuad([7.1, 2.8, -1.4], [12.6, 2.8, -1.4], [12.6, 3.65, 0], [7.1, 3.65, 0], 'liso', 0x25262c);
  cuad([7.1, 3.65, 0], [7.85, 3.65, 0], [7.85, 3.92, 0.5], [7.1, 3.92, 0.5], 'liso', 0x25262c);
  for (const x of [7.1, 12.6]) {
    cuad([x, 2.8, -1.4], [x, 3.65, 0], [x, 3.4, 0], [x, 2.45, -1.4], 'liso', NEGRO);
  }
  for (let i = 1; i < 5; i++) {
    const x = 7.1 + 5.5 * i / 5;
    cuad([x - 0.02, 2.81, -1.4], [x + 0.02, 2.81, -1.4], [x + 0.02, 3.665, 0], [x - 0.02, 3.665, 0], 'liso', 0x3b3c43);
  }
  caja(7.1, 12.6, 2.45, 2.8, -1.42, -1.38, 'liso', NEGRO);
  caja(7.05, 12.6, 2.77, 2.84, -1.46, -1.37, 'metal', BLANCO);
  aviso('frente', 8.1, 11.7, 2.47, 2.76, -1.435, 'Restaurante Perencejo', { fondo: NEGRO, tinta: 0xf2f2f2 });

  // low terracotta planter along the restaurant front
  caja(7.4, 11.7, 0, 0.28, -1.3, -0.75, 'ladrillo', 0x8a4f3c);
  caja(7.4, 7.8, 0, 0.28, -0.75, 0.5, 'ladrillo', 0x8a4f3c);

  // white metal gate at the right end
  caja(12.52, 12.58, 0, 2.6, -1.4, -1.34, 'metal', BLANCO);
  caja(12.52, 12.58, 0, 2.75, -0.7, -0.64, 'metal', BLANCO);
  for (const y of [0.1, 1.3, 2.5]) caja(12.52, 12.58, y, y + 0.05, -1.4, 0, 'metal', BLANCO);
  for (let i = 1; i < 10; i++) {
    const z = -1.38 + i * 0.138;
    caja(12.54, 12.56, 0.1, 2.5, z - 0.008, z + 0.008, 'metal', 0x9ca19f);
  }

  // ---------- ground floor, centre: door and notice board ----------
  caja(5.15, 6.15, 0.7, 2.25, 0.44, 0.5, 'liso', 0xdcdcd8);
  rejilla(5.2, 6.1, 0.75, 2.2, 4, 4, (a0, a1, y0, y1, i, j) => {
    const centro = (i === 1 || i === 2) && (j === 1 || j === 2);
    pano('frente', a0, a1, y0, y1, 0.43, 'liso', centro ? 0x51405c : ((i + j) % 2 ? 0xa9aba9 : 0xc9cac6));
  }, { margenX: 0.04, margenY: 0.05 });
  caja(6.4, 7.3, 0, 2.2, 0.45, 0.5, 'metal', 0x31502f);
  caja(7.12, 7.18, 1.0, 1.15, 0.41, 0.46, 'metal', 0xb0b0aa);
  caja(6.42, 6.56, 2.3, 2.5, 0.42, 0.5, 'liso', 0xc9cbbd);

  // ---------- ground floor, left: covered terrace ----------
  ventana('frente', 0.5, 3.1, 0.5, 2.6, 0.5, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('frente', 3.3, 4.35, 0.02, 2.6, 0.5, { vidrio: 0x24282b, marco: MARCO, nx: 2, ny: 1 });
  caja(0.2, 4.75, 3.42, 3.62, 0.3, 0.5, 'liso', NEGRO);
  cuad([0.2, 2.8, -1.4], [4.75, 2.8, -1.4], [4.75, 3.55, 0.5], [0.2, 3.55, 0.5], 'liso', 0x25262c);
  for (const x of [0.2, 4.75]) {
    cuad([x, 2.8, -1.4], [x, 3.55, 0.5], [x, 3.4, 0.5], [x, 2.6, -1.4], 'liso', NEGRO);
  }
  caja(0.2, 4.75, 2.45, 2.8, -1.42, -1.36, 'liso', NEGRO);
  caja(0.2, 4.75, 2.79, 2.84, -1.45, -1.36, 'metal', BLANCO);
  aviso('frente', 0.4, 1.6, 2.48, 2.76, -1.435, 'Coca-Cola', { fondo: NEGRO, tinta: 0xf0f0f0 });
  aviso('frente', 1.8, 3.0, 2.48, 2.76, -1.435, 'Coca-Cola', { fondo: NEGRO, tinta: 0xf0f0f0 });
  // side screen
  for (const z of [-1.4, -0.45, 0.44]) caja(4.6, 4.66, 0, z > 0 ? 3.4 : (z < -1 ? 2.8 : 3.1), z, z + 0.06, 'metal', BLANCO);
  for (const y of [0.05, 1.35, 2.5]) caja(4.6, 4.66, y, y + 0.05, -1.4, 0.5, 'metal', BLANCO);
  for (let i = 1; i < 19; i++) {
    const z = -1.4 + i * 0.1;
    caja(4.625, 4.637, 0.05, 2.5, z - 0.006, z + 0.006, 'metal', 0x4a4d50);
  }
  // front screen, with an access gap
  for (const x of [0.22, 1.65, 3.1, 4.6]) caja(x, x + 0.06, 0, 2.5, -1.4, -1.34, 'metal', BLANCO);
  for (const [a, b] of [[0.22, 1.71], [3.1, 4.66]]) {
    for (const y of [0.05, 1.35]) caja(a, b, y, y + 0.05, -1.4, -1.35, 'metal', BLANCO);
    const n = 14;
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.006, x + 0.006, 0.05, 2.5, -1.38, -1.368, 'metal', 0x4a4d50);
    }
  }

  // small street plate and wall lamps
  caja(0.4, 0.8, 4.35, 4.6, 0.47, 0.5, 'liso', 0x2c7048);
  caja(5.05, 5.2, 4.95, 5.1, 0.25, 0.5, 'metal', 0x3a3d3c);
  caja(12.42, 12.56, 4.4, 4.55, -0.2, 0, 'metal', 0xd6d6d2);
  caja(11.85, 12.15, 8.42, 8.56, -0.2, 0, 'metal', 0xb9a565);

  // ---------- roof and parapets ----------
  caja(0.2, 0.4, 8.6, 9.1, 0.7, 13.0, 'concreto', GRIS);
  caja(0.4, 13.1, 8.6, 9.0, 12.8, 13.0, 'concreto', GRIS);
  caja(13.1, 13.3, 8.6, 9.0, 8.3, 13.0, 'concreto', GRIS);
  caja(12.6, 13.1, 8.6, 9.0, 8.3, 8.5, 'concreto', GRIS);
  caja(12.4, 12.6, 8.75, 9.5, 0.2, 4.2, 'concreto', GRIS);
  caja(12.4, 12.6, 8.75, 9.2, 4.2, 8.3, 'concreto', GRIS);
  caja(7.85, 8.05, 8.6, 9.5, 0.2, 4.2, 'concreto', VERDE);
  caja(7.85, 8.05, 8.6, 9.2, 4.2, 8.3, 'concreto', GRIS);
  caja(8.05, 12.4, 8.6, 9.2, 8.1, 8.3, 'concreto', GRIS);

  // metal copings
  caja(0.2, 7.85, 9.1, 9.15, 0.45, 0.74, 'metal', REMATE);
  caja(7.8, 12.6, 9.5, 9.55, -0.05, 0.24, 'metal', REMATE);
  caja(12.38, 12.6, 9.5, 9.54, 0.24, 4.2, 'metal', REMATE);

  // fibre-cement sheets, shallow pitch behind the parapets
  inclinado(0.4, 7.85, 8.64, 0.7, 8.95, 6.7, 'concreto', 0x92938e);
  inclinado(0.4, 7.85, 8.95, 6.7, 8.64, 12.8, 'concreto', 0x92938e);
  inclinado(8.05, 12.4, 9.05, 0.2, 8.79, 8.1, 'concreto', 0x92938e);
  techo(7.85, 13.1, 8.5, 12.8, 8.63, 'concreto', 0x858680);
  for (let i = 1; i < 12; i++) {
    const x = 0.4 + 7.45 * i / 12;
    inclinado(x - 0.03, x + 0.03, 8.66, 0.7, 8.97, 6.7, 'concreto', 0x787974);
    inclinado(x - 0.03, x + 0.03, 8.97, 6.7, 8.66, 12.8, 'concreto', 0x787974);
  }

  // electric-fence posts on the right party wall
  for (const [z, h] of [[0.12, 10.4], [2.1, 10.2], [4.1, 10.2]]) {
    caja(12.48, 12.52, 9.5, h, z, z + 0.04, 'metal', 0x55585a);
    for (let k = 0; k < 3; k++) {
      caja(12.42, 12.58, 9.7 + k * 0.2, 9.73 + k * 0.2, z, z + 0.04, 'metal', 0x3c3f41);
    }
  }
  for (let k = 0; k < 3; k++) {
    caja(12.494, 12.506, 9.71 + k * 0.2, 9.722 + k * 0.2, 0.12, 4.14, 'metal', 0x66696b);
  }

  // ---------- back facade (inferred) ----------
  for (const [y0, y1] of [[4.3, 5.7], [7.0, 8.2]]) {
    for (const [a0, a1] of [[1.4, 3.6], [5.2, 7.4], [9.2, 11.8]]) {
      ventana('fondo', a0, a1, y0, y1, 13.0, { vidrio: VID, marco: MARCO, saliente: 0, nx: 3, ny: 1 });
    }
  }
  ventana('fondo', 1.4, 3.6, 1.2, 2.5, 13.0, { vidrio: VID, marco: MARCO, saliente: 0, nx: 3, ny: 1 });
  ventana('fondo', 9.2, 11.8, 1.2, 2.5, 13.0, { vidrio: VID, marco: MARCO, saliente: 0, nx: 3, ny: 1 });
}
