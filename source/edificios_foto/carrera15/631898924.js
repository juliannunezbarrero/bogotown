export const medidas = { ancho: 11.9, fondo: 24.9, alto: 9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.9, D = 24.9;
  const NEGRO = 0x2a2e37, NEGRO2 = 0x23262e, JUNTA = 0x1a1c22, GRIS = 0x8f8d86;
  const BLANCO = 0xe9ebec, AZUL = 0x3f7fd6, VID = 0x39444c, ALU = 0xa9adb0;

  // --- drawing helpers on the front plane ---
  const disco = (cx, cy, r, z, col, n = 16) => {
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', col);
    }
  };
  const aro = (cx, cy, r0, r1, z, col, n = 16) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', col);
    }
  };
  const linea = (x0, y0, x1, y1, g, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };

  // --- massing ---
  caja(0, W, 0, 7.2, 1.8, D, 'concreto', GRIS);
  caja(0, 4.95, 0, 3.1, 0.3, 1.8, 'liso', NEGRO2);
  caja(7.55, W, 0, 3.1, 0.3, 1.8, 'liso', NEGRO2);
  caja(0, W, 3.1, 7.2, 0.2, 1.8, 'liso', NEGRO2);
  // tall blind panelled front
  caja(0, W, 5.6, 9, -0.15, 0.6, 'liso', NEGRO);
  caja(0, W, 8.94, 9, -0.19, 0.64, 'metal', 0x3a3f49);
  caja(0, W, 5.5, 5.62, -0.25, 0.2, 'liso', JUNTA);

  // --- structural frame of the two lower storeys ---
  const pil = [[0, 0.35], [4.5, 4.95], [7.55, 8.0], [11.55, W]];
  for (const [a, b] of pil) caja(a, b, 0, 5.5, 0, 0.3, 'liso', NEGRO);
  caja(0, W, 2.65, 3.12, -0.04, 0.3, 'liso', NEGRO);
  caja(0, W, 3.08, 3.16, -0.1, 0.2, 'liso', 0x3a3e47);
  caja(0, W, 5.3, 5.5, -0.02, 0.2, 'liso', NEGRO);
  caja(0, 4.95, 0, 0.12, 0.02, 0.3, 'concreto', 0x6d6a66);
  caja(7.55, W, 0, 0.12, 0.02, 0.3, 'concreto', 0x6d6a66);

  // panel joints
  for (const y of [6.75, 7.95]) pano('frente', 0, W, y, y + 0.03, -0.158, 'liso', JUNTA);
  for (const x of [2.4, 4.8, 7.2, 9.6]) {
    pano('frente', x, x + 0.02, 5.62, 6.75, -0.158, 'liso', JUNTA);
    pano('frente', x, x + 0.02, 7.98, 8.94, -0.158, 'liso', JUNTA);
  }

  // --- auteco electric logo ---
  aviso('frente', 4.72, 7.18, 7.0, 7.62, -0.19, 'auteco', { fondo: NEGRO, tinta: BLANCO });
  aviso('frente', 5.85, 7.15, 6.68, 7.0, -0.195, 'electric', { fondo: NEGRO, tinta: AZUL });
  cuad([4.95, 7.62, -0.2], [5.95, 8.15, -0.2], [6.2, 8.15, -0.2], [5.75, 7.62, -0.2], 'liso', BLANCO);
  cuad([5.75, 7.62, -0.2], [6.2, 8.15, -0.2], [7.1, 7.66, -0.2], [6.9, 7.62, -0.2], 'liso', BLANCO);
  disco(6.22, 7.8, 0.25, -0.21, NEGRO);
  disco(6.22, 7.8, 0.17, -0.22, BLANCO);

  // --- second storey: three big display windows ---
  const vitr = (a, b, col) => {
    ventana('frente', a, b, 3.18, 5.28, 0.18, { vidrio: col, marco: 0xb9bcbc, grosor: 0.06, saliente: 0.06 });
    pano('frente', a + 0.06, b - 0.06, 3.24, 5.22, 0.15, 'liso', col);
  };
  // left: VOLTA
  const VERDE = 0x8dbb4a;
  vitr(0.37, 4.48, VERDE);
  aviso('frente', 0.75, 3.05, 4.4, 4.95, 0.13, 'VOLTA 350w', { fondo: VERDE, tinta: 0x1d2420 });
  aviso('frente', 0.75, 2.4, 3.95, 4.2, 0.13, 'precio increíble', { fondo: VERDE, tinta: 0x1d2420 });
  aviso('frente', 0.65, 2.25, 3.42, 3.85, 0.13, '$1.999.000', { fondo: VERDE, tinta: 0xf4f7ec });
  linea(2.6, 3.55, 3.75, 3.55, 0.09, 0.12, 0x1c1f20);
  linea(3.85, 3.55, 3.62, 4.95, 0.07, 0.12, 0x1c1f20);
  linea(3.42, 4.93, 3.8, 4.98, 0.05, 0.12, 0x1c1f20);
  linea(2.5, 3.68, 2.85, 3.62, 0.05, 0.12, 0x1c1f20);
  for (const x of [2.58, 3.86]) { disco(x, 3.52, 0.17, 0.11, 0x1c1f20); disco(x, 3.52, 0.07, 0.1, 0x9aa09a, 8); }

  // middle: Navidad
  const NOCHE = 0x24242b;
  vitr(4.97, 7.53, NOCHE);
  const nav = [['ESTA', 0xffffff, 0.5], ['NAVIDAD', 0xffffff, 0.8], ['REGALA', 0xe8c93a, 0.75], ['DIVERSIÓN', 0xe8c93a, 1.0], ['DESDE', 0xffffff, 0.65], ['$1.999.000', 0xffffff, 1.1]];
  nav.forEach((t, i) => aviso('frente', 5.12, 5.12 + t[2], 4.8 - i * 0.18, 4.97 - i * 0.18, 0.13, t[0], { fondo: NOCHE, tinta: t[1] }));
  aviso('frente', 6.45, 7.25, 4.8, 5.05, 0.13, 'A LO GRANDE', { fondo: NOCHE, tinta: 0xd04fc0 });
  const moto = (x, y, s, c) => {
    aro(x, y, 0.13 * s, 0.2 * s, 0.12, 0x8c8a86, 10);
    aro(x + 0.75 * s, y, 0.13 * s, 0.2 * s, 0.12, 0x8c8a86, 10);
    linea(x, y, x + 0.4 * s, y + 0.25 * s, 0.1 * s, 0.11, c);
    linea(x + 0.2 * s, y + 0.38 * s, x + 0.62 * s, y + 0.32 * s, 0.13 * s, 0.11, c);
    linea(x + 0.75 * s, y, x + 0.55 * s, y + 0.55 * s, 0.05 * s, 0.11, 0xb0b0b0);
  };
  moto(5.75, 3.75, 0.9, 0xa8803c);
  moto(6.4, 3.5, 1, 0xc4472f);
  const luces = [0xd84a3a, 0x4fc26a, 0x4a7de0, 0xe6c43c];
  for (let i = 0; i < 9; i++) {
    const x = 5.15 + i * 0.27, y = 5.12 - 0.05 * (i % 2);
    pano('frente', x, x + 0.05, y, y + 0.05, 0.12, 'liso', luces[i % 4]);
  }
  for (let i = 0; i < 6; i++) pano('frente', 7.37, 7.42, 3.45 + i * 0.27, 3.5 + i * 0.27, 0.12, 'liso', luces[(i + 1) % 4]);

  // right: praia bicycle
  const CIELO = 0xa5c9c0;
  vitr(8.02, 11.53, CIELO);
  pano('frente', 8.08, 11.47, 3.24, 3.5, 0.14, 'liso', 0x6fa9c4);
  for (let i = 0; i < 24; i++) {
    const x = 8.08 + i * 0.14125;
    pano('frente', x, x + 0.14125, 3.5, 3.68 + 0.05 * ((i * 7) % 5), 0.135, 'liso', 0x27404d);
  }
  aviso('frente', 9.75, 10.6, 4.88, 5.08, 0.13, 'NUEVA', { fondo: CIELO, tinta: 0xf2f7f4 });
  aviso('frente', 9.7, 11.2, 4.4, 4.88, 0.13, 'praia', { fondo: CIELO, tinta: 0xf2f7f4 });
  aviso('frente', 9.8, 10.75, 4.1, 4.32, 0.12, '$5.999.000', { fondo: 0x3b78a8, tinta: 0xffffff });
  const B = 0x1d2326;
  for (const x of [8.5, 9.4]) { aro(x, 3.72, 0.17, 0.26, 0.12, B, 14); disco(x, 3.72, 0.05, 0.12, B, 8); }
  linea(8.5, 3.72, 8.95, 3.75, 0.06, 0.11, B);
  linea(8.95, 3.75, 9.25, 4.25, 0.09, 0.11, 0xe8ecec);
  linea(8.7, 4.12, 9.25, 4.2, 0.07, 0.11, 0xe8ecec);
  linea(8.95, 3.75, 8.68, 4.5, 0.05, 0.11, B);
  linea(8.5, 4.5, 8.85, 4.54, 0.08, 0.11, B);
  linea(9.4, 3.72, 9.16, 4.82, 0.06, 0.11, B);
  linea(8.98, 4.8, 9.32, 4.86, 0.05, 0.11, B);

  // --- ground floor ---
  // left shopfront
  ventana('frente', 0.37, 4.48, 0.12, 2.62, 0.28, { vidrio: VID, marco: 0x3a3e44, grosor: 0.06, nx: 3 });
  aviso('frente', 0.5, 2.1, 1.75, 2.5, 0.19, 'ELECTRIC SALE', { fondo: 0x3d2543, tinta: 0xffffff });
  pano('frente', 0.45, 2.9, 0.2, 0.25, 0.2, 'liso', 0x3f62d0);

  // central recessed entrance with folded glass doors
  techo(4.95, 7.55, 0, 1.8, 0.03, 'concreto', 0x77736d);
  ventana('frente', 5.0, 7.5, 0.05, 2.62, 1.78, { vidrio: 0x20262b, marco: 0x4a4e54, nx: 3 });
  ventana('der', 0.35, 1.6, 0.06, 2.55, 4.97, { vidrio: 0x56636a, marco: ALU, nx: 2 });
  ventana('izq', 0.35, 1.6, 0.06, 2.55, 7.53, { vidrio: 0x56636a, marco: ALU, nx: 2 });
  aviso('frente', 6.08, 6.42, 2.75, 3.02, -0.06, '101', { fondo: 0x5c7892, tinta: 0xffffff });
  for (const x of [5.15, 7.3]) disco(x, 2.86, 0.07, -0.06, 0xe4e4da, 8);
  // intercom / meter boxes on the piers
  caja(7.64, 7.9, 1.35, 2.05, -0.06, 0, 'metal', 0x17191d);
  caja(4.62, 4.82, 1.65, 1.95, -0.05, 0, 'metal', 0x17191d);

  // right shopfront with glass door
  ventana('frente', 8.02, 9.55, 0.12, 2.62, 0.28, { vidrio: VID, marco: ALU, grosor: 0.05, nx: 2 });
  ventana('frente', 9.55, 11.53, 0.12, 2.62, 0.28, { vidrio: 0x4a565d, marco: ALU, grosor: 0.05, nx: 2 });
  caja(9.44, 9.48, 0.9, 1.6, 0.14, 0.28, 'metal', 0xd0d3d4);
  disco(10.25, 1.75, 0.46, 0.2, 0x252b33, 20);
  aro(10.25, 1.75, 0.42, 0.46, 0.19, 0xe6eaec, 20);
  aro(10.25, 1.75, 0.29, 0.32, 0.19, 0xe6eaec, 20);
  linea(10.06, 1.56, 10.44, 1.94, 0.07, 0.185, 0xe6eaec);
  linea(10.36, 1.98, 10.17, 1.74, 0.09, 0.18, 0x4c9fe0);
  linea(10.15, 1.77, 10.35, 1.75, 0.08, 0.18, 0x4c9fe0);
  linea(10.33, 1.77, 10.13, 1.52, 0.09, 0.18, 0x4c9fe0);
  aviso('frente', 8.25, 9.1, 0.6, 0.85, 0.19, 'SERVICIO', { fondo: 0x3f6fae, tinta: 0xffffff });

  // --- roof: low metal gable behind side parapets ---
  caja(0, 0.2, 7.2, 7.8, 0.6, D, 'concreto', GRIS);
  caja(W - 0.2, W, 7.2, 7.8, 0.6, D, 'concreto', GRIS);
  caja(0.2, W - 0.2, 7.2, 7.8, D - 0.2, D, 'concreto', GRIS);
  techo(0.2, W - 0.2, 0.6, D - 0.2, 7.21, 'concreto', 0x74736f);
  const zm = 12.7;
  inclinado(0.2, W - 0.2, 7.25, 0.6, 7.75, zm, 'metal', 0x8b9093);
  inclinado(0.2, W - 0.2, 7.25, D - 0.2, 7.75, zm, 'metal', 0x8b9093);
  caja(0.2, W - 0.2, 7.68, 7.8, zm - 0.15, zm + 0.15, 'metal', 0x7b8083);
  for (const x of [2.6, 5.6, 8.6]) {
    inclinado(x, x + 0.8, 7.36, 2.6, 7.7, 10.8, 'liso', 0xc3cbc9);
    inclinado(x, x + 0.8, 7.36, 22.6, 7.7, 14.4, 'liso', 0xc3cbc9);
  }

  // --- back facade ---
  rejilla(0.6, W - 0.6, 3.9, 5.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, { vidrio: 0x55626a, marco: 0x4a4d50, nx: 3 });
  }, { margenX: 0.5, margenY: 0.1 });
  ventana('fondo', 1.2, 4.2, 1.1, 2.5, D, { vidrio: 0x55626a, marco: 0x4a4d50, nx: 3 });
  pano('fondo', 7.6, 10.2, 0, 2.7, D + -0.0 , 'metal', 0x5d6165);
}
