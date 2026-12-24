export const medidas = { ancho: 36.9, fondo: 17.0, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdadbdc, W2 = 0xc9cbcc, GR = 0x6b6d6c, NEG = 0x22252b, ALU = 0x8d908f, BR = 0x6d6962;
  const V1 = 0x7f9bb8, V2 = 0x76888a, V3 = 0x5f7079, ROJO = 0xc4231f, GRAN = 0x25292b, VERDE = 0x74bd1f;
  const XL = 4.4, XR = 36.6, ZB = 12.6, ZP = -0.9;
  const Y4 = 8.25, YT = 11.5;

  // window with irregular mullions
  function V(cara, a0, a1, y0, y1, p, divs, marco, vidrio, g){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vidrio, marco: marco, grosor: g || 0.08, saliente: 0.06});
    const m = (g || 0.08) / 2;
    for (const d of divs){
      if (cara === 'frente') caja(d - m, d + m, y0, y1, p - 0.06, p, 'metal', marco);
      else if (cara === 'fondo') caja(d - m, d + m, y0, y1, p, p + 0.06, 'metal', marco);
      else if (cara === 'izq') caja(p - 0.06, p, y0, y1, d - m, d + m, 'metal', marco);
      else caja(p, p + 0.06, y0, y1, d - m, d + m, 'metal', marco);
    }
  }
  // flat disc on a front plane
  function disco(cx, cy, r, p, color, ry){
    const n = 16, q = ry || r;
    const P = i => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + q * Math.sin(i * 2 * Math.PI / n), p];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, p], P(i), P(i + 1), P(i + 2), 'liso', color);
  }

  // ---------- MASSING ----------
  caja(XL, 35.8, 0, 2.8, 0.6, ZB, 'concreto', W2);
  caja(XL, XR, 2.8, Y4, 0, ZB, 'concreto', W);
  caja(XL, XR, Y4, YT, ZP, ZB, 'concreto', W);
  caja(11.45, 34.3, 0, YT, ZB, 16.75, 'concreto', W2);
  caja(0.2, XL, 0, 5.4, 2.75, ZB, 'concreto', W);

  // roof surface and parapets
  techo(XL, XR, ZP, ZB, YT + 0.02, 'concreto', 0x8b8b87);
  techo(11.45, 34.3, ZB, 16.75, YT + 0.02, 'concreto', 0x8b8b87);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, YT, 11.72, z0, z1, 'concreto', W);
    caja(x0, x1, 11.72, 11.8, z0, z1, 'liso', GR);
  };
  par(XL, XR, ZP, ZP + 0.22);
  par(XL, XL + 0.22, ZP + 0.22, ZB);
  par(XR - 0.22, XR, ZP + 0.22, ZB);
  par(XL + 0.22, 11.45, ZB - 0.22, ZB);
  par(34.3, XR - 0.22, ZB - 0.22, ZB);
  par(11.45, 11.67, ZB, 16.75);
  par(34.08, 34.3, ZB, 16.75);
  par(11.67, 34.08, 16.53, 16.75);

  // ---------- FOURTH FLOOR (projecting) ----------
  const f4 = [
    [4.75, 8.25, [5.4, 7.45]], [8.7, 12.4, [9.4, 11.6]], [12.65, 16.0, [13.35]],
    [16.2, 20.5, [16.95, 19.45]], [20.75, 24.85, [21.45, 24.1]], [25.1, 28.25, [25.8]]
  ];
  for (const w of f4) V('frente', w[0], w[1], 9.6, 10.85, ZP, w[2], NEG, V1, 0.11);
  V('frente', 28.6, 32.4, 9.6, 10.85, ZP, [29.55, 30.5, 31.45], ALU, 0xa9b4ba, 0.05);
  V('frente', 32.6, 36.3, 9.6, 10.85, ZP, [33.5, 34.4, 35.4], ALU, V2, 0.05);
  // shadow joint between the two owners' stretches
  pano('frente', 28.4, 28.44, 8.3, 11.5, ZP - 0.01, 'liso', 0xa9abab);
  // soffit
  caja(XL, XR, Y4 - 0.05, Y4, ZP + 0.03, 0, 'liso', 0xa7a9aa);

  // ---------- THIRD FLOOR (ribbon) ----------
  V('frente', 4.45, 12.15, 6.8, 8.18, 0, [5.95, 6.6, 8.2, 9.85, 10.5], NEG, V3, 0.1);
  V('frente', 12.35, 20.3, 6.8, 8.18, 0, [13.1, 15.1, 17.0, 17.7, 19.55], NEG, V1, 0.1);
  V('frente', 20.5, 26.85, 6.8, 8.18, 0, [21.3, 22.8, 24.2, 24.9, 26.1], NEG, V3, 0.1);
  V('frente', 27.05, 28.35, 6.8, 8.18, 0, [28.0], NEG, 0x6a5a4c, 0.07);
  V('frente', 29.0, 36.5, 6.85, 8.15, 0, [29.9, 31.8, 32.75, 33.7, 35.5], ALU, V2, 0.05);
  aviso('frente', 30.05, 31.6, 7.45, 7.9, -0.03, 'SE VENDE', {fondo: 0xb9b4b4, tinta: 0xb3202a});
  aviso('frente', 30.05, 31.6, 7.05, 7.43, -0.03, '314 3639402', {fondo: 0xb9b4b4, tinta: 0xb3202a});

  // ---------- SECOND FLOOR ----------
  V('frente', 4.95, 8.05, 4.1, 5.6, 0, [6.0, 7.05], BR, V2, 0.07);
  V('frente', 8.5, 12.0, 4.1, 5.6, 0, [9.5, 10.7], BR, V2, 0.07);
  V('frente', 12.5, 20.35, 4.1, 5.55, 0, [13.6, 15.75, 16.9, 19.1], BR, V2, 0.07);
  V('frente', 20.8, 27.2, 4.1, 5.5, 0, [21.45, 23.45, 24.65, 26.65], ALU, V2, 0.06);
  V('frente', 29.4, 32.5, 4.1, 5.5, 0, [30.4, 31.4], ALU, V2, 0.06);
  // open casement
  cuad([27.18, 4.15, -0.05], [26.85, 4.15, -0.5], [26.85, 5.45, -0.5], [27.18, 5.45, -0.05], 'vidrio', V2);
  caja(26.82, 26.88, 4.12, 5.48, -0.53, -0.47, 'metal', ALU);
  caja(26.82, 27.2, 4.1, 4.15, -0.53, 0, 'metal', ALU);
  caja(26.82, 27.2, 5.45, 5.5, -0.53, 0, 'metal', ALU);
  // slim sills
  for (const s of [[4.9, 8.1], [8.45, 12.05], [12.45, 20.4], [20.75, 27.25], [29.35, 32.55]])
    caja(s[0], s[1], 4.03, 4.1, -0.09, 0, 'liso', 0xaeb0af);
  // three small vents
  for (const x of [27.5, 28.15, 28.8])
    ventana('frente', x, x + 0.28, 5.25, 5.52, 0, {vidrio: 0x2b2e30, marco: 0xb9bbbb, grosor: 0.04, saliente: 0.03});
  // square window with splayed concrete surround
  {
    const a = 33.1, b = 35.45, c = 4.0, d = 5.7, l = -0.32;
    caja(a, b, d - 0.1, d, l, 0, 'concreto', W);
    caja(a, b, c, c + 0.1, l, 0, 'concreto', W);
    caja(a, a + 0.1, c + 0.1, d - 0.1, l, 0, 'concreto', W);
    caja(b - 0.1, b, c + 0.1, d - 0.1, l, 0, 'concreto', W);
    const A = a + 0.1, B = b - 0.1, C = c + 0.1, D = d - 0.1, i0 = 33.65, i1 = 34.9, j0 = 4.35, j1 = 5.35, q = -0.02;
    cuad([A, D, l], [B, D, l], [i1, j1, q], [i0, j1, q], 'liso', 0xb4b6b7);
    cuad([A, C, l], [B, C, l], [i1, j0, q], [i0, j0, q], 'liso', 0xe6e7e7);
    cuad([A, C, l], [A, D, l], [i0, j1, q], [i0, j0, q], 'liso', 0xc4c6c7);
    cuad([B, C, l], [B, D, l], [i1, j1, q], [i1, j0, q], 'liso', 0xd0d2d3);
    ventana('frente', i0, i1, j0, j1, -0.02, {vidrio: V1, marco: ALU, grosor: 0.05, saliente: 0.03});
  }

  // ---------- GROUND FLOOR: DALMATA ----------
  caja(XL, 5.0, 0, 2.8, 0, 0.6, 'concreto', W);
  caja(9.05, 9.6, 0, 2.8, 0, 0.6, 'concreto', W);
  caja(5.0, 9.05, 2.5, 2.8, 0, 0.6, 'concreto', W);
  caja(6.95, 9.05, 0, 0.35, 0, 0.6, 'concreto', W);
  caja(6.75, 6.95, 0, 2.5, 0, 0.6, 'liso', ROJO);
  V('frente', 5.0, 6.75, 0.02, 2.5, 0.58, [5.9], 0x5a1a18, 0x3c3230, 0.06);
  caja(6.95, 9.05, 0.35, 2.5, 0.12, 0.6, 'liso', ROJO);
  ventana('frente', 6.98, 9.03, 0.38, 2.47, 0.12, {vidrio: 0x4a3a38, marco: ROJO, grosor: 0.13, saliente: 0.08});
  pano('frente', 7.2, 8.8, 0.6, 2.05, 0.09, 'liso', 0x7a1d18);
  aviso('frente', 7.4, 8.4, 1.75, 2.02, 0.07, 'PARRILLADA DALMATA', {fondo: 0x26306e, tinta: 0xffffff});
  aviso('frente', 7.3, 8.6, 1.3, 1.72, 0.07, '22.000', {fondo: 0x7a1d18, tinta: 0xf4ead8});
  disco(8.0, 0.95, 0.62, 0.07, 0xd9a25a, 0.28);
  disco(7.9, 0.97, 0.4, 0.055, 0x7c3a1c, 0.17);
  // round logo
  disco(6.6, 3.4, 0.46, -0.03, 0x17181a);
  aviso('frente', 6.24, 6.96, 3.24, 3.43, -0.045, 'DALMATA', {fondo: 0x17181a, tinta: 0xffffff});
  aviso('frente', 6.32, 6.88, 3.08, 3.22, -0.045, 'PARRILLA', {fondo: 0x17181a, tinta: 0xffffff});
  disco(6.6, 3.58, 0.17, -0.045, 0xe8e8e8, 0.1);
  // numbers
  aviso('frente', 4.45, 4.9, 2.2, 2.58, -0.02, '88', {fondo: W, tinta: 0x151515});
  aviso('frente', 4.55, 4.95, 1.82, 2.18, -0.02, '71', {fondo: W, tinta: 0x151515});
  aviso('frente', 9.65, 10.8, 3.0, 3.95, -0.02, '88', {fondo: W, tinta: 0x101010});
  aviso('frente', 10.85, 11.05, 3.75, 3.92, -0.02, '77', {fondo: W, tinta: 0x101010});

  // ---------- JEWELLERY / SANTANA ----------
  caja(9.6, 12.5, 2.63, 2.87, -0.12, 0.6, 'liso', 0x1d3f9a);
  aviso('frente', 9.6, 12.5, 2.64, 2.86, -0.13, 'ORO   RELOJES   PLATA', {fondo: 0x1d3f9a, tinta: 0xffffff});
  caja(9.6, 12.5, 2.3, 2.63, 0.1, 0.6, 'liso', 0x1c2030);
  aviso('frente', 9.65, 12.1, 2.33, 2.6, 0.08, 'COMPRA & VENTA', {fondo: 0x1c2030, tinta: 0xc9ccd6});
  V('frente', 9.65, 10.6, 0.05, 2.3, 0.58, [10.1], 0x2a2a2c, 0x566066, 0.06);
  caja(10.6, 12.2, 0, 0.45, 0.3, 0.6, 'ladrillo', 0x5a3a30);
  V('frente', 10.6, 12.2, 0.45, 2.02, 0.55, [11.1, 11.65], 0x3a3230, 0x64706c, 0.06);
  aviso('frente', 10.7, 12.1, 2.04, 2.28, 0.52, 'santana', {fondo: 0x2c3230, tinta: 0xd6dcd8});
  aviso('izq', 0.05, 0.55, 1.2, 1.5, 9.58, '88-77', {fondo: W, tinta: 0x222222});
  caja(12.2, 12.5, 0, 2.3, 0.1, 0.6, 'concreto', 0x55585a);

  // ---------- MR. OPTICA ----------
  caja(12.5, 16.6, 2.35, 2.8, 0.05, 0.6, 'liso', 0x17191d);
  caja(13.35, 15.55, 2.82, 3.45, -0.1, 0, 'liso', 0xd3d6dc);
  aviso('frente', 13.4, 14.85, 3.08, 3.4, -0.115, 'MR. ÓPTICA', {fondo: 0xd3d6dc, tinta: 0x23309a});
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++)
    disco(15.0 + i * 0.19, 3.0 + j * 0.24, 0.08, -0.115, 0x3a4696);
  V('frente', 12.55, 16.3, 0.05, 2.35, 0.58, [13.6, 14.6, 15.5], 0x2a2c2e, 0x7f9296, 0.06);
  aviso('frente', 15.6, 16.15, 0.5, 1.9, 0.5, 'ÓPTICA', {fondo: 0xd8d9d6, tinta: 0x30343c});
  caja(16.3, 16.6, 0, 2.35, 0.1, 0.6, 'concreto', 0x55585a);

  // ---------- PET GOURMET ----------
  caja(16.6, 20.0, 2.6, 3.5, -0.12, 0.6, 'liso', 0x8fb4b0);
  caja(17.95, 19.55, 2.86, 3.24, -0.2, -0.12, 'liso', 0xc98a6a);
  for (const x of [17.95, 19.55]) for (const y of [2.88, 3.23]) disco(x, y, 0.2, -0.205, 0xc98a6a);
  aviso('frente', 18.05, 19.45, 2.9, 3.2, -0.215, 'Pet Gourmet', {fondo: 0xc98a6a, tinta: 0x5a2c22});
  caja(16.6, 20.0, 2.35, 2.6, 0.1, 0.6, 'liso', 0x2a2624);
  caja(16.6, 20.0, 0, 0.3, 0.3, 0.6, 'concreto', 0x4a4d4c);
  V('frente', 16.65, 19.95, 0.3, 2.35, 0.55, [17.8, 18.9], 0x33302e, 0x5f7a80, 0.07);

  // ---------- BANCO GNB SUDAMERIS ----------
  caja(20.0, 34.1, 2.72, 3.5, -0.3, 0.6, 'liso', VERDE);
  caja(20.0, 34.1, 2.66, 2.72, -0.32, 0.6, 'metal', 0xc3c8c4);
  caja(34.1, XR, 2.72, 3.65, -0.65, 0.6, 'liso', VERDE);
  caja(34.1, XR, 2.66, 2.72, -0.67, 0.6, 'metal', 0xc3c8c4);
  aviso('frente', 34.4, 35.65, 3.2, 3.52, -0.665, 'BANCO GNB', {fondo: VERDE, tinta: 0x1c5a86});
  aviso('frente', 34.4, 35.65, 2.88, 3.17, -0.665, 'SUDAMERIS', {fondo: VERDE, tinta: 0xd6ecc0});
  pano('frente', 35.78, 36.48, 2.9, 3.48, -0.665, 'liso', 0xdfeccf);
  disco(36.13, 3.23, 0.28, -0.68, VERDE, 0.17);
  pano('frente', 36.09, 36.17, 2.93, 3.15, -0.68, 'liso', VERDE);
  disco(20.7, 3.05, 0.35, -0.315, 0xa5d56a, 0.22);
  // granite plinth
  caja(20.0, 35.9, 0, 2.66, 0.5, 0.62, 'liso', GRAN);
  for (let x = 23.2; x < 35.5; x += 1.15) pano('frente', x, x + 0.015, 0, 2.66, 0.49, 'liso', 0x3d4344);
  pano('frente', 20.0, 35.9, 1.33, 1.345, 0.49, 'liso', 0x3d4344);
  // green ATM entrance
  caja(20.2, 22.4, 0, 2.6, 0.4, 0.5, 'liso', 0x4f9418);
  V('frente', 20.7, 21.9, 0.05, 2.3, 0.4, [21.3], 0x3a6d16, 0x4c5f4c, 0.06);
  // main door with arched canopy
  ventana('frente', 25.6, 27.4, 0.05, 2.25, 0.48, {vidrio: 0x7f9a8c, marco: 0xaeb4b0, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1});
  pano('frente', 26.6, 27.3, 0.7, 2.15, 0.42, 'liso', 0x5fae22);
  disco(26.95, 1.6, 0.27, 0.41, 0xc9e2ab, 0.2);
  aviso('frente', 25.7, 26.3, 1.75, 2.1, 0.41, 'GNB', {fondo: 0x2c62a8, tinta: 0xffffff});
  {
    const n = 8, a = 25.05, b = 27.75;
    const y = t => 2.2 + 0.4 * Math.sin(Math.PI * t);
    for (let i = 0; i < n; i++){
      const t0 = i / n, t1 = (i + 1) / n, x0 = a + (b - a) * t0, x1 = a + (b - a) * t1;
      cuad([x0, y(t0), -0.35], [x1, y(t1), -0.35], [x1, y(t1), 0.5], [x0, y(t0), 0.5], 'liso', 0xe4e6e4);
      cuad([x0, y(t0) - 0.14, -0.35], [x1, y(t1) - 0.14, -0.35], [x1, y(t1), -0.35], [x0, y(t0), -0.35], 'liso', 0xf0f1ef);
    }
  }
  ventana('frente', 30.4, 32.7, 0.1, 2.25, 0.48, {vidrio: 0x82a0a2, marco: 0xc9cccb, grosor: 0.09, saliente: 0.08, nx: 2, ny: 1});
  caja(33.1, 35.1, 0.1, 2.25, 0.44, 0.5, 'liso', 0x131517);
  pano('frente', 28.6, 29.4, 1.0, 1.9, 0.48, 'liso', 0x1a1d1e);
  // right flank of the bank
  caja(35.8, 35.9, 0, 2.66, 0.62, ZB, 'liso', GRAN);
  caja(35.9, XR, 2.72, 3.5, 0.6, 5.5, 'liso', VERDE);
  aviso('der', 1.0, 4.6, 2.85, 3.38, XR + 0.02, 'BANCO GNB SUDAMERIS', {fondo: VERDE, tinta: 0xffffff});
  for (const z of [1.6, 4.6, 7.6])
    ventana('der', z, z + 2.2, 0.4, 2.25, 35.9, {vidrio: 0x82a0a2, marco: 0xc9cccb, nx: 2});

  // ---------- LEFT ANNEX ----------
  caja(0.2, XL, 5.4, 5.5, 2.75, ZB, 'liso', GR);
  caja(1.45, 3.95, 0, 2.42, 2.62, 2.75, 'liso', ROJO);
  V('frente', 1.6, 2.65, 0.15, 2.3, 2.62, [], ROJO, 0x4a2a26, 0.1);
  V('frente', 2.75, 3.8, 0.15, 2.3, 2.62, [3.02, 3.28, 3.54], 0x8e1b18, 0x4c4a44, 0.05);
  pano('frente', 1.75, 2.5, 0.3, 2.15, 2.55, 'liso', 0x3a1512);
  aviso('frente', 1.78, 2.47, 1.65, 2.05, 2.535, '25.000', {fondo: 0x3a1512, tinta: 0xf0b12c});
  disco(2.12, 1.15, 0.33, 2.535, 0xd2642a, 0.38);
  disco(2.12, 0.55, 0.16, 2.535, 0xe8e0d8);
  // billboard
  caja(1.45, 3.95, 2.55, 5.25, 2.42, 2.75, 'metal', 0xd4d5d4);
  pano('frente', 1.55, 3.85, 2.65, 5.15, 2.405, 'liso', 0x2c1a14);
  const platos = [
    [2.05, 4.75, 0.38, 0xb5562a, 0.25], [2.8, 4.65, 0.36, 0x8c3c1e, 0.24], [2.1, 4.1, 0.42, 0xd9a03a, 0.3],
    [3.0, 4.0, 0.45, 0xc97b34, 0.26], [2.2, 3.4, 0.45, 0xc7502a, 0.3], [3.3, 3.35, 0.42, 0xe0d2b0, 0.28]
  ];
  for (const q of platos){
    disco(q[0], q[1], q[2], 2.39, q[3], q[4]);
    disco(q[0] + 0.05, q[1], q[2] * 0.5, 2.375, 0xe8c25a, q[4] * 0.5);
  }
  aviso('frente', 3.15, 3.8, 4.6, 5.05, 2.375, 'DALMATA', {fondo: 0x141414, tinta: 0xffffff});
  aviso('frente', 1.6, 3.8, 2.7, 3.02, 2.375, 'ATENDEMOS TODOS LOS DÍAS', {fondo: 0x2c1a14, tinta: 0xe5322a});
  // lamps above the billboard
  for (const x of [1.9, 3.5]) caja(x, x + 0.06, 5.25, 5.4, 2.4, 2.75, 'metal', NEG);
  // louvred cabinet
  caja(0.35, 1.1, 0, 1.3, 2.4, 2.75, 'metal', 0xdcdddc);
  for (let i = 0; i < 8; i++) pano('frente', 0.43, 1.02, 0.18 + i * 0.13, 0.24 + i * 0.13, 2.39, 'liso', 0x8f9292);

  // ---------- LEFT SIDE ----------
  V('izq', 0.06, 8.2, 6.8, 8.18, XL, [0.7, 1.4, 2.9, 4.6, 6.4], NEG, V3, 0.1);
  caja(XL - 0.05, XL, 6.0, 11.7, 6.55, 6.6, 'liso', 0x3a3c3e);
  pano('izq', ZP, ZB, 10.95, 10.98, XL - 0.01, 'liso', 0xb3b5b6);

  // ---------- RIGHT SIDE (same rhythm) ----------
  for (let i = 0; i < 3; i++){
    const z = -0.5 + i * 4.3;
    V('der', z, z + 3.9, 9.6, 10.85, XR, [z + 0.95, z + 1.95, z + 2.95], ALU, V2, 0.05);
  }
  V('der', 0.06, 8.0, 6.85, 8.15, XR, [1.2, 2.8, 4.4, 6.2], ALU, V2, 0.05);
  V('der', 1.2, 4.2, 4.1, 5.5, XR, [2.2, 3.2], ALU, V2, 0.06);
  V('der', 5.6, 8.6, 4.1, 5.5, XR, [6.6, 7.6], ALU, V2, 0.06);

  // ---------- BACK ----------
  for (const y of [[4.1, 5.5], [6.85, 8.15], [9.6, 10.85]]){
    rejilla(12.0, 33.8, y[0], y[1], 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 16.75, {vidrio: V2, marco: ALU, nx: 3, ny: 1});
    }, {margenX: 0.4, margenY: 0});
    ventana('fondo', 5.6, 9.8, y[0] + 1.5, y[1] + 1.5 > 11.3 ? 11.2 : y[1] + 1.5, ZB, {vidrio: V2, marco: ALU, nx: 3, ny: 1});
  }
  caja(14, 17, 0, 2.5, 16.75, 16.82, 'metal', 0x6f7474);
  caja(24, 25.1, 0, 2.2, 16.75, 16.82, 'metal', 0x4f5454);

  // ---------- ROOF TERRACE ----------
  caja(12.3, 28.2, YT, 13.8, 1.8, 11, 'concreto', W2);
  rejilla(12.5, 28.1, 11.65, 13.45, 7, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.8, {vidrio: 0x57656c, marco: NEG, nx: 2, ny: 1});
  }, {margenX: 0.08, margenY: 0});
  caja(12.3, 28.4, 13.8, 14.02, 0.9, 11.2, 'metal', 0x34383b);
  caja(12.3, 28.4, 13.3, 13.42, 0.9, 1.0, 'metal', 0x4b5053);
  for (let i = 0; i < 7; i++){
    const x = 12.35 + i * 2.64;
    caja(x, x + 0.14, YT, 13.8, 0.9, 1.04, 'liso', 0xd0d2d2);
  }
  // white stepped/sloped wall at the left of the terrace
  caja(12.05, 12.3, YT, 14.4, 1.2, 7, 'concreto', W);
  for (const x of [12.05, 12.3])
    cuad([x, YT, -0.4], [x, YT, 1.2], [x, 14.4, 1.2], [x, 11.9, -0.4], 'concreto', W);
  cuad([12.05, 11.9, -0.4], [12.3, 11.9, -0.4], [12.3, 14.4, 1.2], [12.05, 14.4, 1.2], 'concreto', W);
  cuad([12.05, YT, -0.4], [12.3, YT, -0.4], [12.3, 11.9, -0.4], [12.05, 11.9, -0.4], 'concreto', W);
  caja(6, 12.05, YT, 13.4, 6, 12, 'concreto', W);
  techo(6, 12.05, 6, 12, 13.42, 'concreto', 0x8b8b87);
  // railing and planters
  baranda('frente', 12.4, 28.3, 11.8, -0.75, {alto: 0.75, color: 0x3a3e40, cada: 0.6});
  caja(12.4, 28.2, YT, 11.95, -0.6, -0.2, 'concreto', 0x7a5a4a);
  for (let i = 0; i < 22; i++){
    const x = 12.6 + i * 0.7, h = 0.3 + 0.28 * ((i * 7) % 5) / 4, w = 0.42 + 0.2 * ((i * 3) % 4) / 3;
    const c = i % 3 ? 0x4b5f35 : 0x5f7040;
    cuad([x, 11.93, -0.6], [x + w, 11.93, -0.2], [x + w + 0.06, 11.95 + h, -0.2], [x - 0.06, 11.95 + h * 0.8, -0.6], 'liso', c);
    cuad([x, 11.93, -0.2], [x + w, 11.93, -0.6], [x + w + 0.06, 11.95 + h * 0.85, -0.6], [x - 0.06, 11.95 + h, -0.2], 'liso', c);
    if (i % 2 === 0) caja(x + 0.12, x + 0.3, 11.9 + h * 0.6, 11.98 + h, -0.5, -0.32, 'liso', 0xa83a48);
  }
  // antennas
  caja(28.3, 28.35, YT, 15.2, 0.4, 0.45, 'metal', 0x4a4d50);
  caja(12.15, 12.19, 14.4, 15.2, 1.4, 1.44, 'metal', 0x4a4d50);
  for (const y of [14.7, 14.9, 15.1]) caja(11.95, 12.39, y, y + 0.03, 1.4, 1.44, 'metal', 0x4a4d50);
}
