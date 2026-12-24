export const medidas = { ancho: 10.9, fondo: 21.8, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.9, D = 21.8;
  const GRIS = 0x4b4f59, GRIS2 = 0x3c4049, NEGRO = 0x17181b, ROJO = 0xc4202b, BLANCO = 0xe9e9e7;
  const MURO = 0x8b8983, CHAPA = 0x9a9d9f;

  // ---------- Massing ----------
  caja(0, W, 0, 6.7, 0.55, D, 'concreto', MURO);
  // fascia and side pillars framing the recessed shopfront
  caja(0, W, 4.4, 7.4, 0, 0.55, 'liso', GRIS);
  caja(0, 0.4, 0, 4.4, 0, 0.55, 'liso', GRIS);
  caja(10.45, W, 0, 4.4, 0, 0.55, 'liso', GRIS);
  // painted returns of the front volume
  caja(0, W, 6.7, 7.4, 0.55, 0.8, 'liso', GRIS2);
  // parapets
  caja(0, 0.25, 6.7, 7.05, 0.8, D, 'concreto', MURO);
  caja(W - 0.25, W, 6.7, 7.05, 0.8, D, 'concreto', MURO);
  caja(0.25, W - 0.25, 6.7, 7.05, D - 0.25, D, 'concreto', MURO);
  // coping
  caja(0, W, 7.4, 7.46, -0.04, 0.8, 'metal', 0x5d616b);

  // ---------- Fascia cladding joints ----------
  for (let i = 1; i < 6; i++) {
    const y = 4.4 + i * 0.5;
    pano('frente', 0, W, y - 0.012, y + 0.012, -0.008, 'liso', 0x3b3f48);
  }
  for (let i = 1; i < 4; i++) {
    const x = i * W / 4;
    pano('frente', x - 0.01, x + 0.01, 4.4, 7.4, -0.009, 'liso', 0x3f434c);
  }
  caja(0, W, 4.36, 4.48, -0.05, 0.02, 'metal', 0x2d3037);

  // ---------- Signs ----------
  aviso('frente', 1.2, 5.45, 5.4, 6.3, -0.03, 'MOTO RACING', { fondo: GRIS, tinta: 0xd8252c });
  caja(7.4, 9.95, 5.05, 6.65, -0.12, 0.02, 'liso', BLANCO);
  aviso('frente', 7.47, 9.88, 5.55, 6.58, -0.135, 'MR', { fondo: ROJO, tinta: 0xffffff });
  aviso('frente', 7.47, 9.88, 5.12, 5.5, -0.135, 'MOTO RACING', { fondo: ROJO, tinta: 0xffffff });

  // ---------- Recessed shopfront ----------
  const P = 0.55;
  pano('frente', 0.4, 10.45, 0, 4.4, P - 0.01, 'liso', NEGRO);
  caja(0.4, 10.45, 2.2, 2.36, 0.3, P, 'metal', 0x202125);
  caja(0.4, 10.45, 0, 0.12, 0.4, P, 'concreto', 0x55555a);
  const bays = [[0.45, 3.65], [3.78, 7.18], [7.38, 10.4]];
  caja(3.65, 3.78, 0, 4.4, 0.35, P, 'metal', 0x24262b);
  caja(7.18, 7.38, 0, 4.4, 0.35, P, 'metal', 0x24262b);

  const fondos = [0xaaa9a5, 0xc6cbc9, 0x34414f];
  bays.forEach((b, k) => {
    // printed display windows
    ventana('frente', b[0], b[1], 2.4, 4.32, P - 0.02,
      { vidrio: fondos[k], marco: 0x25272c, grosor: 0.06, saliente: 0.06, nx: 1, ny: 1 });
    // glazed ground floor
    ventana('frente', b[0] + 0.03, b[1] - 0.03, 0.14, 2.17, P - 0.02,
      { vidrio: 0x1d2328, marco: 0x111214, grosor: 0.07, saliente: 0.06, nx: 3, ny: k === 1 ? 1 : 2 });
  });
  // entrance handles in the central bay
  caja(5.25, 5.29, 0.85, 1.45, 0.42, 0.54, 'metal', 0xb5b7b9);
  caja(5.66, 5.70, 0.85, 1.45, 0.42, 0.54, 'metal', 0xb5b7b9);

  // ---------- Poster artwork ----------
  const A = P - 0.05, B = P - 0.06, C = P - 0.07;
  const q = (pts, z, col) => cuad(
    [pts[0], pts[1], z], [pts[2], pts[3], z], [pts[4], pts[5], z], [pts[6], pts[7], z], 'liso', col);
  const rueda = (x, y, r, z, col, dentro) => {
    for (let s = 0; s < 2; s++) {
      const R = s ? r * 0.62 : r, zz = z - s * 0.006, c = s ? dentro : col, h = R * 0.707;
      q([x - R, y, x - h, y - h, x + h, y - h, x + R, y], zz, c);
      q([x - R, y, x - h, y + h, x + h, y + h, x + R, y], zz, c);
    }
  };
  // 1: motocross rider on a grey, dusty landscape
  q([0.52, 2.47, 3.58, 2.47, 3.58, 2.95, 0.52, 2.8], A, 0x77736c);
  q([1.9, 2.85, 3.58, 2.94, 3.58, 3.35, 2.7, 3.2], A, 0x8f8e8b);
  rueda(1.62, 2.8, 0.27, B, 0x222222, 0x77736c);
  q([1.42, 2.95, 1.82, 2.95, 1.95, 3.35, 1.35, 3.35], C, 0x4b6b35);
  q([1.3, 3.3, 1.95, 3.3, 1.82, 3.75, 1.45, 3.75], C - 0.006, 0x7a3030);
  q([1.5, 3.75, 1.8, 3.75, 1.78, 4.02, 1.52, 4.02], C, 0x2c2c2e);
  q([2.55, 3.75, 3.45, 3.75, 3.45, 3.98, 2.55, 3.98], B, ROJO);
  // 2: blue and white motorcycle
  q([3.85, 2.47, 7.11, 2.47, 7.11, 2.72, 3.85, 2.66], A, 0x9da3a2);
  rueda(4.85, 2.98, 0.36, B, 0x1f2226, 0xc6cbc9);
  rueda(6.3, 2.98, 0.36, B, 0x1f2226, 0xc6cbc9);
  q([5.15, 2.85, 5.95, 2.85, 6.05, 3.35, 5.0, 3.3], C, 0x2a3036);
  q([4.55, 3.5, 5.2, 3.3, 6.0, 3.3, 5.85, 3.65], C - 0.006, 0x2c6fa8);
  q([5.8, 3.3, 6.25, 2.98, 6.33, 3.02, 5.8, 3.95], C, 0x34516b);
  q([5.55, 3.85, 6.05, 3.85, 6.05, 3.93, 5.55, 3.93], C, 0x202226);
  // 3: dark poster with red and blue riders
  q([7.45, 2.47, 10.33, 2.47, 10.33, 2.85, 7.45, 3.0], A, 0x5b4638);
  q([7.45, 3.65, 8.8, 3.45, 10.33, 3.75, 10.33, 4.25], A, 0x54758f);
  rueda(8.35, 2.86, 0.28, B, 0x141416, 0x5b4638);
  rueda(9.5, 2.95, 0.28, B, 0x141416, 0x5b4638);
  q([8.4, 2.95, 9.4, 3.0, 9.6, 3.4, 8.25, 3.35], C, 0xb52a2a);
  q([8.7, 3.35, 9.25, 3.35, 9.35, 3.85, 8.85, 3.9], C - 0.006, 0x2f5fa0);
  q([8.95, 3.88, 9.25, 3.88, 9.25, 4.12, 8.95, 4.12], C, 0xd9d4c8);

  // ---------- Low sheet-metal gable roof behind the fascia ----------
  const x0 = 0.25, x1 = W - 0.25, xm = W / 2, yb = 6.72, yr = 7.7, z0 = 0.8, z1 = D - 0.25;
  cuad([x0, yb, z0], [xm, yr, z0], [xm, yr, z1], [x0, yb, z1], 'metal', CHAPA);
  cuad([xm, yr, z0], [x1, yb, z0], [x1, yb, z1], [xm, yr, z1], 'metal', CHAPA);
  [z0, z1].forEach(z => cuad([x0, yb, z], [x1, yb, z], [xm + 0.03, yr, z], [xm - 0.03, yr, z], 'liso', 0x85878a));
  caja(xm - 0.15, xm + 0.15, yr - 0.06, yr + 0.04, z0, z1, 'metal', 0x85888b);
  const yt = x => yb + (yr - yb) * (1 - Math.abs(x - xm) / (xm - x0));
  // sheet ribs and translucent skylights
  for (let i = 0; i < 20; i++) {
    const z = 1.4 + i * 1.02;
    cuad([x0, yb + 0.015, z], [xm, yr + 0.015, z], [xm, yr + 0.015, z + 0.05], [x0, yb + 0.015, z + 0.05], 'metal', 0x7f8285);
    cuad([xm, yr + 0.015, z], [x1, yb + 0.015, z], [x1, yb + 0.015, z + 0.05], [xm, yr + 0.015, z + 0.05], 'metal', 0x7f8285);
  }
  for (let i = 0; i < 4; i++) {
    const z = 3.55 + i * 4.08;
    [[1.4, 4.3], [6.6, 9.5]].forEach(s => cuad(
      [s[0], yt(s[0]) + 0.025, z], [s[1], yt(s[1]) + 0.025, z],
      [s[1], yt(s[1]) + 0.025, z + 0.85], [s[0], yt(s[0]) + 0.025, z + 0.85], 'liso', 0xc9d2d0));
  }
  // roof vents
  caja(3.0, 3.6, 6.7, 7.8, 13.2, 13.8, 'metal', 0x8d9093);
  caja(7.6, 8.1, 6.7, 7.75, 17.4, 17.9, 'metal', 0x8d9093);

  // ---------- Blank party walls with structural bands ----------
  [['izq', -0.0], ['der', W]].forEach(s => {
    const p = s[0] === 'izq' ? 0.0 : W;
    const a = s[0] === 'izq' ? 0 : W - 0.02;
    caja(a, a + 0.02, 3.4, 3.65, 0.8, D, 'concreto', 0x77756f);
    for (let i = 1; i < 5; i++) {
      const z = i * D / 5;
      caja(a, a + 0.02, 0, 6.7, z - 0.15, z + 0.15, 'concreto', 0x77756f);
    }
  });

  // ---------- Back facade ----------
  rejilla(0.6, W - 0.6, 4.2, 5.9, 4, 1, (a, b, c, d) => {
    ventana('fondo', a + 0.3, b - 0.3, c + 0.2, d - 0.2, D - 0.08 + 0.08,
      { vidrio: 0x5f6d74, marco: 0x3a3c40, grosor: 0.06, saliente: 0, nx: 2, ny: 1 });
  }, { margenX: 0, margenY: 0 });
  pano('fondo', 1.2, 4.4, 0, 2.9, D, 'metal', 0x5a5d62);
  pano('fondo', 7.6, 8.6, 0, 2.15, D, 'metal', 0x3e4146);
}
