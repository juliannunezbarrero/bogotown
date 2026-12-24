export const medidas = { ancho: 12.6, fondo: 28.7, alto: 11 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb9ae97, JUNTA = 0x8d8472, LOSA = 0x5f5b51, CONC = 0x9a9588;
  const LAD = 0x8a5f4a, OSC = 0x25262a, MARCO = 0x4a4b4a, NAR = 0xe2532a, BLANCO = 0xd9dcdf;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Main volumes ----------
  caja(0.15, 9.0, 0, 3.5, 1.6, 15, 'concreto', CONC);
  caja(0.15, 9.0, 3.5, 9.25, 0.45, 15, 'concreto', CONC);
  caja(0.15, 8.85, 0, 8.4, 15, 28.5, 'ladrillo', LAD);
  caja(8.85, 12.5, 0, 3.2, 20.3, 24.7, 'ladrillo', LAD);
  caja(9.0, 12.45, 0, 6.4, 1.1, 14.85, 'concreto', 0x8b8274);

  // ---------- Upper facade: stone bands, ledge and roof slab ----------
  caja(0.02, 9.03, 4.55, 5.4, -0.15, 0.5, 'concreto', PIEDRA);
  caja(0.02, 9.03, 6.9, 8.4, -0.15, 0.5, 'concreto', PIEDRA);
  caja(0.0, 9.05, 6.52, 6.9, -0.35, 0.5, 'concreto', LOSA);
  caja(0.0, 9.05, 9.2, 9.65, -0.3, 15, 'concreto', LOSA);
  soffit(0.0, 9.05, -0.35, 0.45, 6.52, 0x55524a);
  soffit(0.0, 9.05, -0.3, 0.45, 9.2, 0x4c4942);
  for (let i = 1; i < 8; i++) {
    const x = 0.02 + i * 9.01 / 8;
    pano('frente', x - 0.012, x + 0.012, 4.55, 5.4, -0.16, 'liso', JUNTA);
    pano('frente', x - 0.012, x + 0.012, 6.9, 8.4, -0.16, 'liso', JUNTA);
  }
  pano('frente', 0.02, 9.03, 7.64, 7.66, -0.16, 'liso', JUNTA);
  // weathering on the stone
  pano('frente', 1.2, 2.2, 7.68, 8.38, -0.155, 'concreto', 0xb3a27d);
  pano('frente', 5.7, 6.7, 6.92, 7.62, -0.155, 'concreto', 0xada083);
  pano('frente', 0.05, 1.1, 4.57, 5.38, -0.155, 'concreto', 0xb7a47c);

  // Second floor ribbon window
  const v2 = [[0.2, 2.45, 0x59676b], [2.45, 4.3, 0x4b585c], [4.3, 6.6, 0xa3b0ac], [6.6, 8.95, 0xa9b5b0]];
  for (const [a, b, c] of v2)
    ventana('frente', a, b, 5.4, 6.52, 0.45, {vidrio: c, marco: 0x858a88, grosor: 0.05});
  // Third floor ribbon window with green film
  const v3 = [[0.2, 2.2, 0x4f9a55], [2.2, 6.4, 0x55a35a], [6.4, 8.95, 0x3f6f58]];
  for (const [a, b, c] of v3)
    ventana('frente', a, b, 8.4, 9.2, 0.45, {vidrio: c, marco: 0x3c4a40, grosor: 0.05});
  aviso('frente', 0.35, 2.05, 8.5, 9.1, 0.4, 'B4MLATAM', {fondo: 0x4f9a55, tinta: 0xf0f5ea});
  aviso('frente', 2.35, 5.3, 8.5, 9.1, 0.4, 'PROFESIONALES', {fondo: 0x55a35a, tinta: 0xd8ecd0});
  // QR code
  pano('frente', 5.6, 6.2, 8.5, 9.1, 0.4, 'liso', 0xe4eee0);
  rejilla(5.65, 6.15, 8.55, 9.05, 5, 5, (a, b, y0, y1, i, j) => {
    if ((i * 3 + j * 2 + i * j) % 3 !== 1) pano('frente', a, b, y0, y1, 0.39, 'liso', 0x26352a);
  }, {margenX: 0.01, margenY: 0.01});

  // ---------- Shop signs ----------
  caja(0.02, 3.8, 3.5, 4.55, -0.3, 0.5, 'liso', NAR);
  aviso('frente', 0.12, 3.7, 3.68, 4.4, -0.31, 'MIRA PANDEBONO 2', {fondo: NAR, tinta: 0xffffff});
  caja(3.8, 9.03, 3.5, 4.55, -0.25, 0.5, 'metal', BLANCO);
  for (let i = 0; i < 40; i++) {
    const x = 3.86 + i * 0.13;
    pano('frente', x, x + 0.04, 3.5, 4.55, -0.26, 'liso', 0xa9aeb4);
  }
  aviso('frente', 5.2, 8.1, 3.86, 4.45, -0.28, "TOSTAO'", {fondo: BLANCO, tinta: 0x23232a});
  aviso('frente', 6.1, 7.2, 3.62, 3.82, -0.28, 'CAFÉ Y PAN', {fondo: BLANCO, tinta: 0x3a3230});
  soffit(0.02, 9.0, -0.25, 1.6, 3.5, 0x4a4845);

  // ---------- Ground floor ----------
  caja(0.15, 0.45, 0, 3.5, 0.12, 1.6, 'ladrillo', 0x8b7565);
  caja(3.65, 4.08, 0, 3.5, 0.12, 1.6, 'concreto', 0x77736b);
  caja(8.55, 9.0, 0, 3.5, 0.12, 1.6, 'concreto', 0x91a3ab);
  // Mira Pandebono: open counter
  pano('frente', 0.45, 3.65, 0, 3.5, 1.58, 'liso', 0x2c2725);
  caja(0.45, 3.65, 2.95, 3.5, 0.15, 0.4, 'liso', 0x292728);
  inclinado(0.45, 3.65, 2.8, -0.2, 3.45, 0.16, 'liso', 0x353134);
  caja(0.45, 2.9, 0, 1.05, 0.6, 1.6, 'metal', 0xc3c5c3);
  caja(0.45, 2.95, 1.05, 1.12, 0.5, 1.6, 'metal', 0xe0e0dc);
  pano('frente', 0.5, 0.95, 0.1, 0.95, 0.59, 'liso', NAR);
  caja(1.5, 2.8, 1.12, 1.65, 0.75, 1.6, 'vidrio', 0xb5bfb8);
  pano('frente', 1.55, 2.75, 1.2, 1.32, 0.74, 'liso', 0xc98d45);
  pano('frente', 1.55, 2.75, 1.42, 1.52, 0.74, 'liso', 0xd6a45c);
  for (let i = 0; i < 4; i++) {
    const x = 0.6 + i * 0.75;
    pano('frente', x, x + 0.65, 2.1, 2.6, 1.56, 'liso', i % 2 ? 0xd9c9a8 : 0xb8573a);
  }
  // Tostao: lintel, glazed fronts and central opening
  pano('frente', 4.08, 8.55, 0, 3.5, 1.58, 'liso', 0x241f1d);
  caja(4.08, 8.55, 2.9, 3.5, 0.3, 0.6, 'metal', 0x8e8f8b);
  aviso('frente', 4.15, 5.0, 3.0, 3.35, 0.28, 'NUGZ', {fondo: 0x8e8f8b, tinta: 0x35322f});
  caja(4.08, 5.8, 0, 2.9, 0.42, 0.52, 'metal', 0x3a3d3d);
  caja(7.1, 8.55, 0, 2.9, 0.42, 0.52, 'metal', 0x3a3d3d);
  ventana('frente', 4.12, 5.78, 0.08, 2.88, 0.42, {vidrio: 0x46504f, marco: 0xbfc2c0, nx: 2});
  ventana('frente', 7.12, 8.52, 0.08, 2.88, 0.42, {vidrio: 0x46504f, marco: 0xbfc2c0, nx: 2});
  aviso('frente', 4.35, 4.85, 1.75, 2.1, 0.35, 'ABIERTO', {fondo: 0xbcd9e2, tinta: 0x2b4f63});
  pano('frente', 7.2, 7.75, 1.2, 2.6, 0.35, 'liso', 0xdfe3d6);
  pano('frente', 7.26, 7.69, 1.3, 1.8, 0.34, 'liso', 0x74985a);
  pano('frente', 7.26, 7.69, 1.95, 2.4, 0.34, 'liso', 0xb8794a);
  caja(6.0, 6.9, 0, 1.05, 1.1, 1.6, 'liso', 0x6e4c32);
  for (let i = 0; i < 3; i++)
    pano('frente', 5.95 + i * 0.37, 6.25 + i * 0.37, 2.0, 2.5, 1.56, 'liso', 0xc9ab70);
  aviso('frente', 8.62, 8.93, 1.7, 2.1, 0.11, 'T', {fondo: 0xe8ece8, tinta: 0x3e7a50});

  // ---------- Right annex: louvres, signs, entrance and mural ----------
  pano('frente', 9.03, 12.45, 4.5, 6.3, 1.08, 'liso', 0x3b2d25);
  for (let i = 0; i < 12; i++) {
    const y = 4.55 + i * 0.145;
    caja(9.03, 12.45, y, y + 0.08, 0.98, 1.1, 'metal', 0x6b5142);
  }
  for (const x of [9.03, 10.7, 12.37])
    caja(x, x + 0.08, 4.5, 6.35, 0.94, 1.1, 'metal', 0x55402f);
  caja(9.03, 12.45, 6.3, 6.5, 0.88, 1.3, 'concreto', LOSA);
  caja(9.03, 12.45, 3.88, 4.5, 0.9, 1.1, 'liso', 0xdedad6);
  pano('frente', 9.25, 9.8, 3.93, 4.45, 0.89, 'liso', 0xb8323a);
  aviso('frente', 9.95, 12.2, 3.96, 4.42, 0.88, 'MARYMAR', {fondo: 0xdedad6, tinta: 0xb8323a});
  caja(9.03, 12.45, 3.5, 3.88, 0.84, 1.1, 'liso', 0x4e9dc0);
  caja(10.2, 12.45, 2.9, 3.5, 0.84, 1.1, 'liso', 0x69b4d2);
  aviso('frente', 10.3, 12.35, 2.98, 3.42, 0.83, 'PÁSELE NO MÁS', {fondo: 0x69b4d2, tinta: 0x18222c});
  aviso('frente', 9.15, 10.1, 3.56, 3.82, 0.83, 'ENTRADA', {fondo: 0x4e9dc0, tinta: 0xf2f6f7});
  caja(9.03, 9.17, 0, 3.5, 0.9, 1.1, 'concreto', 0x7fa3b3);
  caja(10.15, 10.3, 0, 3.5, 0.9, 1.1, 'concreto', 0x5b8799);
  pano('frente', 9.17, 10.15, 0, 3.5, 1.08, 'liso', 0x20262e);
  pano('frente', 9.25, 10.07, 0.05, 2.4, 1.06, 'metal', 0x343c47);
  for (let i = 0; i < 6; i++)
    pano('frente', 9.25, 10.07, 0.3 + i * 0.36, 0.33 + i * 0.36, 1.05, 'liso', 0x171b21);
  pano('frente', 9.17, 10.15, 2.95, 3.45, 1.05, 'metal', 0x87959b);
  // Orange shutter mural
  caja(10.3, 12.45, 0, 2.9, 0.98, 1.1, 'liso', 0xd9582b);
  const mz = 0.965;
  const f = (a, b, c, d, col, dz = 0) =>
    cuad([a[0], a[1], mz - dz], [b[0], b[1], mz - dz], [c[0], c[1], mz - dz], [d[0], d[1], mz - dz], 'liso', col);
  f([10.55, 1.75], [11.1, 1.2], [12.0, 1.3], [11.6, 2.15], 0xa5a6a4);
  f([11.1, 1.9], [11.6, 1.2], [12.2, 1.7], [11.85, 2.3], 0xb3b4b1);
  f([11.05, 1.95], [11.4, 1.95], [11.3, 2.6], [11.2, 2.5], 0x969795);
  f([11.6, 2.1], [11.95, 2.1], [12.1, 2.7], [11.95, 2.65], 0x969795);
  f([10.65, 1.68], [11.05, 1.32], [11.6, 1.36], [11.5, 1.55], 0xf0eee6, 0.01);
  f([11.35, 1.85], [11.55, 1.8], [11.6, 2.0], [11.4, 2.03], 0xf3e9b0, 0.01);
  f([11.44, 1.87], [11.52, 1.86], [11.53, 1.96], [11.45, 1.97], 0x161616, 0.02);
  f([10.55, 2.45], [10.62, 2.3], [10.69, 2.45], [10.62, 2.6], 0xf4c64a);
  f([12.2, 2.3], [12.26, 2.18], [12.32, 2.3], [12.26, 2.42], 0xf4c64a);
  aviso('frente', 10.35, 12.4, 0.08, 1.08, 0.955, 'TOSTOS', {fondo: 0x28343d, tinta: 0xe6e3d2});

  // ---------- Left side ----------
  pano('izq', 1.6, 15, 0, 9.2, 0.14, 'ladrillo', 0x8a6b58);
  ventana('izq', 0.52, 1.5, 5.4, 6.5, 0.15, {vidrio: 0x59676b, marco: 0x858a88, grosor: 0.05});
  ventana('izq', 0.52, 1.5, 8.42, 9.18, 0.15, {vidrio: 0x4f9a55, marco: 0x3c4a40, grosor: 0.05});
  caja(0.02, 0.15, 4.3, 9.1, 1.7, 3.3, 'metal', OSC);
  for (const y of [3.4, 6.55]) caja(0.06, 0.15, y, y + 0.3, 3.3, 15, 'concreto', CONC);
  for (const z of [4.1, 7.7, 11.3, 14.7]) caja(0.06, 0.15, 0, 9.2, z, z + 0.25, 'concreto', CONC);
  const filas = [[1.0, 2.3], [4.5, 5.9], [7.3, 8.3]];
  for (const [y0, y1] of filas) {
    for (let i = 0; i < 3; i++) {
      const z = 4.9 + i * 3.6;
      ventana('izq', z, z + 2.2, y0, y1, 0.14, {vidrio: 0x536064, marco: MARCO, nx: 3});
    }
    for (let i = 0; i < 4; i++) {
      const z = 15.8 + i * 3.2;
      ventana('izq', z, z + 1.9, y0, Math.min(y1, 8.0), 0.15, {vidrio: 0x536064, marco: MARCO, nx: 2});
    }
  }

  // ---------- Right side (party wall) and light wells ----------
  pano('der', 0.5, 15, 6.4, 9.2, 9.01, 'concreto', 0xa39c8d);
  for (const [y0, y1] of filas) {
    const t = Math.min(y1, 8.0);
    for (const z of [15.6, 17.9]) ventana('der', z, z + 1.6, y0, t, 8.85, {vidrio: 0x536064, marco: MARCO, nx: 2});
    if (y0 > 3.5) ventana('der', 21.6, 23.4, y0, t, 8.85, {vidrio: 0x536064, marco: MARCO, nx: 2});
    ventana('der', 25.7, 27.5, y0, t, 8.85, {vidrio: 0x536064, marco: MARCO, nx: 2});
  }
  ventana('fondo', 9.8, 11.6, 4.2, 5.6, 14.85, {vidrio: 0x536064, marco: MARCO, nx: 3});
  ventana('fondo', 9.8, 11.6, 1.0, 2.4, 14.85, {vidrio: 0x536064, marco: MARCO, nx: 3});
  ventana('fondo', 9.8, 11.4, 1.0, 2.2, 24.7, {vidrio: 0x536064, marco: MARCO, nx: 2});

  // ---------- Back ----------
  for (const y of [3.4, 6.2]) caja(0.15, 8.85, y, y + 0.28, 28.45, 28.58, 'concreto', CONC);
  for (const [y0, y1] of filas)
    for (let i = 0; i < 3; i++) {
      if (y0 < 2 && i === 1) continue;
      const x = 0.9 + i * 2.7;
      ventana('fondo', x, x + 1.9, y0, Math.min(y1, 8.0), 28.5, {vidrio: 0x536064, marco: MARCO, nx: 2});
    }
  pano('fondo', 3.9, 5.1, 0, 2.3, 28.52, 'metal', 0x4c5254);

  // ---------- Roofs ----------
  const borde = (x0, x1, z0, z1, y, h, c) => {
    caja(x0, x1, y, y + h, z0, z0 + 0.18, 'concreto', c);
    caja(x0, x1, y, y + h, z1 - 0.18, z1, 'concreto', c);
    caja(x0, x0 + 0.18, y, y + h, z0 + 0.18, z1 - 0.18, 'concreto', c);
    caja(x1 - 0.18, x1, y, y + h, z0 + 0.18, z1 - 0.18, 'concreto', c);
  };
  borde(0.0, 9.05, -0.3, 15, 9.65, 0.18, LOSA);
  techo(0.18, 8.87, -0.12, 14.82, 9.67, 'concreto', 0x77736a);
  borde(0.15, 8.85, 15, 28.5, 8.4, 0.35, LOSA);
  techo(0.33, 8.67, 15.18, 28.32, 8.42, 'concreto', 0x7d786e);
  techo(9.03, 12.43, 1.3, 14.83, 6.42, 'concreto', 0x77736a);
  techo(8.87, 12.48, 20.32, 24.68, 3.22, 'concreto', 0x7d786e);
  // stair head, water tank and skylight
  caja(5.6, 8.4, 9.65, 11.0, 10.6, 14.0, 'concreto', 0x8f8a7e);
  pano('frente', 6.3, 7.2, 9.68, 10.9, 10.58, 'metal', 0x565b5c);
  caja(1.4, 3.0, 9.65, 10.7, 11.2, 12.8, 'liso', 0x33383c);
  caja(3.2, 5.4, 8.4, 8.8, 19, 22, 'vidrio', 0x8fa5a8);
}
