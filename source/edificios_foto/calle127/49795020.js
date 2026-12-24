export const medidas = { ancho: 30.9, fondo: 19.6, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xbab4a8, BASE = 0xa7a5a1, MARCO = 0x858178, ALFEIZAR = 0x77736b;
  const VID = 0x4b5a66, VID2 = 0x64747f, CORT = 0xb4b8b6, OSC = 0x25272a, METAL = 0x9a9c9c;
  const XL = 0.12, XB = 0.7, XF = 27.6, XR = 30.6, ZF = -0.9, ZN = 5.2, ZB = 18.9;
  const Y1 = 5.6, YT = 14.2;
  const tono = (i, j) => [VID, CORT, VID2, VID, VID2, CORT, VID][(i * 3 + j * 2) % 7];

  // ---------- Volumes ----------
  caja(XB + 1, XF, 0, Y1, 1.2, ZB, 'liso', BASE);
  // front ground-floor skin, with real shop openings
  caja(XB, 21.4, 0, 2.9, 0, 1.2, 'liso', BASE);
  caja(24.45, 24.75, 0, 2.9, 0, 1.2, 'liso', BASE);
  caja(27.4, XF, 0, 2.9, 0, 1.2, 'liso', BASE);
  caja(XB, XF, 2.9, Y1, 0, 1.2, 'liso', BASE);
  // left skin
  for (const [a, b] of [[1.2, 7], [9.6, 10.2], [13.4, 13.8], [17, ZB]])
    caja(XB, XB + 1, 0, 2.9, a, b, 'liso', BASE);
  caja(XB, XB + 1, 2.9, Y1, 1.2, ZB, 'liso', BASE);
  // cantilevered upper floors
  caja(XL, XF, Y1, YT, ZF, ZB, 'concreto', MURO);
  // rear right wing
  caja(XF, XR, 0, YT, ZN, ZB, 'concreto', MURO);
  // soffits
  cuad([XL, 5.59, ZF], [XF, 5.59, ZF], [XF, 5.59, 0], [XL, 5.59, 0], 'liso', 0x8f8b83);
  cuad([XL, 5.59, 0], [XB, 5.59, 0], [XB, 5.59, ZB], [XL, 5.59, ZB], 'liso', 0x8f8b83);
  cuad([21.4, 2.89, 0], [27.4, 2.89, 0], [27.4, 2.89, 1.2], [21.4, 2.89, 1.2], 'liso', 0x6d6a65);
  cuad([XB, 2.89, 7], [XB + 1, 2.89, 7], [XB + 1, 2.89, 17], [XB, 2.89, 17], 'liso', 0x6d6a65);
  // ledge between ground and second floor, reddish plinth
  caja(XB, XF, 4.2, 4.3, -0.08, 0, 'liso', 0xc0bdb7);
  caja(XB - 0.08, XB, 4.2, 4.3, -0.08, ZB, 'liso', 0xc0bdb7);
  caja(XB, 21.4, 0, 0.14, -0.04, 0, 'liso', 0x7c3f35);

  // ---------- Upper floors ----------
  const filas = [6.95, 9.55, 12.15], H = 1.27;
  const ejes = [XL, 4.05, 7.65, 11.25, 14.9, 18.5, 22.05, 25.55, XF];
  filas.forEach((y, j) => {
    for (let i = 0; i < 8; i++) {
      const a = ejes[i] + (i === 0 ? 0.03 : 0.12), b = ejes[i + 1] - (i === 7 ? 0.03 : 0.12);
      ventana('frente', a, b, y, y + H, ZF, { vidrio: tono(i, j), marco: MARCO, nx: i === 7 ? 2 : 3, ny: 1 });
      caja(a, b, y - 0.08, y, ZF - 0.1, ZF, 'liso', ALFEIZAR);
    }
    // glazed returns at both corners
    ventana('izq', ZF + 0.03, 0.15, y, y + H, XL, { vidrio: VID2, marco: MARCO });
    ventana('der', ZF + 0.03, 0.15, y, y + H, XF, { vidrio: CORT, marco: MARCO });
    // left facade: one separate window, then the long strip
    ventana('izq', 1.9, 5.0, y, y + H, XL, { vidrio: tono(j, 1), marco: MARCO, nx: 2, ny: 1 });
    caja(XL - 0.08, XL, y - 0.08, y, 1.9, 5.0, 'liso', ALFEIZAR);
    for (let i = 0; i < 4; i++) {
      const a = 6.7 + i * 2.95;
      ventana('izq', a, a + 2.83, y, y + H, XL, { vidrio: tono(i + 1, j + 1), marco: MARCO, nx: 2, ny: 1 });
    }
    caja(XL - 0.08, XL, y - 0.08, y, 6.7, 18.4, 'liso', ALFEIZAR);
  });

  // ---------- Right side of the rear wing, and back ----------
  [4.35, 6.95, 9.55, 12.15].forEach((y, j) => {
    [[6.6, 8.3], [10.0, 12.0], [12.3, 13.7], [15.2, 16.7], [16.9, 18.2]].forEach(([a, b], i) => {
      ventana('der', a, b, y, y + H, XR, { vidrio: tono(i, j), marco: MARCO, nx: i === 1 ? 2 : 1, ny: 1 });
      caja(XR, XR + 0.08, y - 0.08, y, a, b, 'liso', ALFEIZAR);
    });
    rejilla(1.2, 29.8, y, y + H, 8, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: tono(i, j + 2), marco: MARCO, nx: 2, ny: 1 });
    }, { margenX: 0.55, margenY: 0 });
  });
  rejilla(1.2, 29.8, 1.1, 2.7, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }, { margenX: 1, margenY: 0 });
  // duct and pipe bundle on the blank recessed wall
  for (let k = 0; k < 5; k++)
    caja(28.9 + k * 0.28, 29.05 + k * 0.28, 0, 15.2, ZN - 0.09, ZN + 0.02, 'metal', k % 2 ? 0x77756f : 0x9b978e);
  for (let y = 1; y < 14; y += 1.1)
    caja(28.8, 30.25, y, y + 0.06, ZN - 0.1, ZN, 'metal', 0x6d6b66);
  caja(XF, XF + 0.09, 0, YT, 2.9, 3.0, 'metal', 0xa5a097);

  // ---------- Second floor (recessed under the overhang) ----------
  [[1.0, 4.0, 2, VID2], [4.2, 5.8, 2, CORT], [7.65, 11.3, 3, CORT], [11.45, 14.0, 2, CORT],
   [14.4, 17.4, 3, VID], [17.5, 20.5, 3, VID2], [21.2, 24.4, 3, 0x9a5b40], [24.7, 26.75, 2, 0x8c6455]]
    .forEach(([a, b, n, c]) => ventana('frente', a, b, 4.38, 5.5, 0, { vidrio: c, marco: MARCO, nx: n, ny: 1 }));
  ventana('frente', 6.05, 7.4, 4.9, 5.5, 0, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  [[0.3, 2.6], [4.6, 7.2], [7.5, 10.1], [10.6, 13.4], [13.7, 16], [16.2, 18.4]].forEach(([a, b], i) =>
    ventana('izq', a, b, 4.38, 5.5, XB, { vidrio: tono(i, 1), marco: MARCO, nx: 2, ny: 1 }));
  // small units by the right corner
  for (const x of [26.85, 27.22]) {
    caja(x, x + 0.33, 5.0, 5.45, -0.3, 0, 'metal', 0xc3c3bf);
    pano('frente', x + 0.04, x + 0.29, 5.05, 5.4, -0.31, 'liso', 0x3a3d40);
  }

  // ---------- Main street ground floor ----------
  const AZUL = 0x1f3f93;
  caja(0.95, 6.25, 0.7, 2.9, -0.05, 0, 'liso', AZUL);
  aviso('frente', 2.6, 6.1, 2.15, 2.8, -0.07, 'ARRIENDO', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 1.1, 2.6, 0.85, 1.9, -0.07, 'AZ', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 2.8, 6.1, 1.45, 2.05, -0.07, '311-2286913', { fondo: 0xe8edf2, tinta: AZUL });
  aviso('frente', 2.8, 6.1, 0.85, 1.42, -0.07, '601-2329255', { fondo: 0xe8edf2, tinta: AZUL });
  ventana('frente', 7.0, 12.0, 0.65, 2.88, 0, { vidrio: 0x3c4a4c, marco: 0x6c6d6b, nx: 3, ny: 1 });
  ventana('frente', 12.05, 13.4, 1.5, 2.88, 0, { vidrio: 0x5c696c, marco: 0x6c6d6b });
  // barred cigarreria
  ventana('frente', 14.4, 16.2, 0.55, 2.85, 0, { vidrio: OSC, marco: 0xd5d5d0, nx: 2, ny: 1 });
  ventana('frente', 16.3, 18.0, 0.1, 2.85, 0, { vidrio: 0x30383a, marco: 0xd5d5d0 });
  ventana('frente', 18.1, 20.6, 0.55, 2.85, 0, { vidrio: OSC, marco: 0xd5d5d0, nx: 2, ny: 1 });
  for (let x = 14.5; x < 20.6; x += 0.2)
    if (x < 16.25 || x > 18.05) caja(x, x + 0.03, 0.55, 2.85, -0.11, 0, 'metal', 0xdcdcd8);
  for (const y of [0.6, 1.35, 2.1, 2.78]) {
    caja(14.4, 16.2, y, y + 0.04, -0.12, 0, 'metal', 0xdcdcd8);
    caja(18.1, 20.6, y, y + 0.04, -0.12, 0, 'metal', 0xdcdcd8);
  }
  caja(15.0, 19.0, 3.12, 3.98, -0.18, 0, 'metal', 0x6d4a55);
  aviso('frente', 15.05, 17.9, 3.52, 3.93, -0.2, 'Cigarreria', { fondo: 0xb77f9b, tinta: 0xffffff });
  aviso('frente', 15.05, 17.9, 3.17, 3.52, -0.2, 'Santa Barbara', { fondo: 0xb77f9b, tinta: 0xf4e04a });
  pano('frente', 17.9, 18.95, 3.17, 3.93, -0.2, 'liso', 0xb5304f);
  // Electro Cerraduras
  pano('frente', 21.4, 24.45, 0, 2.9, 1.17, 'liso', 0x2c2620);
  caja(21.4, 24.45, 2.45, 2.9, 0.02, 0.25, 'metal', 0xd99a25);
  caja(21.4, 21.52, 0, 2.5, 0.02, 0.2, 'metal', 0xd99a25);
  caja(24.33, 24.45, 0, 2.5, 0.02, 0.2, 'metal', 0xd99a25);
  ventana('frente', 22.0, 23.2, 0.05, 1.5, 0.85, { vidrio: 0x9aa7a8, marco: 0xdedede, nx: 2, ny: 3 });
  caja(22.0, 23.2, 0, 1.5, 0.85, 1.2, 'liso', 0xd4d4cf);
  for (let k = 0; k < 3; k++)
    caja(21.6, 24.25, 1.65 + k * 0.28, 1.7 + k * 0.28, 0.95, 1.2, 'liso', [0xb58c3a, 0x8a3b2c, 0x6d7a80][k]);
  caja(20.8, 24.4, 2.95, 3.72, -0.16, 0, 'metal', 0x2b2c22);
  aviso('frente', 20.85, 24.35, 3.35, 3.68, -0.18, 'ELECTRO CERRADURAS AV. 19', { fondo: 0x23261f, tinta: 0xf5f0c8 });
  aviso('frente', 20.85, 24.35, 2.99, 3.35, -0.18, 'CERRAJERIA', { fondo: 0xc9bc3c, tinta: 0x23261f });
  // Delicias de la 127
  pano('frente', 24.75, 27.4, 0, 2.9, 1.17, 'liso', 0x3a332d);
  caja(24.75, 27.4, 2.5, 2.9, 0.02, 0.3, 'metal', 0x55483a);
  for (let k = 0; k < 4; k++) caja(24.75, 27.4, 2.53 + k * 0.09, 2.56 + k * 0.09, 0, 0.03, 'metal', 0x8b7a63);
  caja(24.85, 26.1, 0, 1.0, 0.2, 0.8, 'liso', 0xdfddd7);
  ventana('frente', 24.85, 25.7, 1.0, 1.6, 0.3, { vidrio: 0xa9b6b8, marco: 0xe2e2e2 });
  caja(24.85, 25.7, 1.0, 1.6, 0.3, 0.8, 'liso', 0xd9d9d5);
  caja(24.5, 27.55, 3.0, 3.88, -0.14, 0, 'metal', 0x7d8138);
  aviso('frente', 24.55, 27.5, 3.42, 3.84, -0.16, 'DELICIAS DE LA 127', { fondo: 0xcfd07a, tinta: 0x2f5a2c });
  aviso('frente', 24.55, 27.5, 3.04, 3.42, -0.16, 'ALMUERZOS', { fondo: 0xdbd34c, tinta: 0x3a4a22 });

  // ---------- Left street ground floor ----------
  aviso('izq', 0.3, 1.3, 2.75, 3.05, XB - 0.02, 'Av. 19', { fondo: 0x2f4b3d, tinta: 0xffffff });
  ventana('izq', 1.7, 4.0, 0.3, 2.85, XB, { vidrio: 0x3a4f80, marco: 0xc4c6c6 });
  aviso('izq', 1.8, 3.9, 2.05, 2.7, XB - 0.08, 'ARRIENDO', { fondo: AZUL, tinta: 0xffffff });
  aviso('izq', 1.8, 3.9, 0.6, 2.05, XB - 0.08, 'AZ', { fondo: AZUL, tinta: 0xffffff });
  ventana('izq', 4.1, 6.4, 0.08, 2.85, XB, { vidrio: VID2, marco: 0xc4c6c6, nx: 3, ny: 1 });
  // residential entrance
  ventana('izq', 7.1, 9.5, 0.05, 2.75, XB + 1, { vidrio: 0x2d3439, marco: 0x4a4540, nx: 4, ny: 1 });
  aviso('izq', 7.0, 9.6, 3.2, 3.65, XB - 0.02, 'Edificio Av. 19', { fondo: BASE, tinta: 0x3a3835 });
  // shops
  ventana('izq', 10.25, 13.35, 0.05, 2.8, XB + 0.6, { vidrio: 0x59666a, marco: 0xd0d0cc, nx: 3, ny: 1 });
  caja(XB + 0.6, XB + 1, 0, 2.9, 10.2, 13.4, 'liso', 0x5b5552);
  ventana('izq', 13.85, 16.95, 0.05, 2.8, XB + 0.6, { vidrio: 0x4d5648, marco: 0xc2a03a, nx: 3, ny: 1 });
  caja(XB + 0.6, XB + 1, 0, 2.9, 13.8, 17, 'liso', 0x5b5552);
  caja(XB - 0.14, XB, 2.95, 3.85, 10.2, 13.4, 'metal', 0x9c2f6d);
  aviso('izq', 10.25, 13.35, 3.0, 3.8, XB - 0.16, '$13.000', { fondo: 0xc04a90, tinta: 0xffffff });
  caja(XB - 0.14, XB, 2.95, 3.75, 13.8, 17, 'metal', 0x8a7a1e);
  aviso('izq', 13.85, 16.95, 3.0, 3.7, XB - 0.16, 'CERRAJERIA', { fondo: 0xd8c02c, tinta: 0x25251e });

  // ---------- Glazed top floor ----------
  const PL = 0.4, PF = 27.3, PZ = -0.6, PR = 30.3, PB = 18.6, YP = 16.0;
  caja(PL, PF, YT, YP, PZ, PB, 'liso', 0x9b968c);
  caja(PF, PR, YT, YP, ZN + 0.3, PB, 'liso', 0x9b968c);
  // parapet lip
  caja(XL - 0.05, XF, YT, YT + 0.1, ZF - 0.05, PZ, 'liso', 0xc8c3b8);
  caja(XL - 0.05, PL, YT, YT + 0.1, PZ, ZB, 'liso', 0xc8c3b8);
  const VT = [0x8b9aa0, 0x6f7f87, 0xa7b0b0];
  for (let i = 0; i < 9; i++) {
    const w = (PF - PL) / 9, a = PL + i * w;
    ventana('frente', a, a + w, YT + 0.12, YP - 0.05, PZ, { vidrio: VT[i % 3], marco: 0xb5b2aa, grosor: 0.05, nx: 3, ny: 1 });
  }
  for (let i = 0; i < 6; i++) {
    const w = (PB - PZ) / 6, a = PZ + i * w;
    ventana('izq', a, a + w, YT + 0.12, YP - 0.05, PL, { vidrio: VT[(i + 1) % 3], marco: 0xb5b2aa, grosor: 0.05, nx: 3, ny: 1 });
  }
  for (let i = 0; i < 5; i++) {
    const w = (PB - ZN - 0.3) / 5, a = ZN + 0.3 + i * w;
    ventana('der', a, a + w, YT + 0.12, YP - 0.05, PR, { vidrio: VT[i % 3], marco: 0xb5b2aa, grosor: 0.05, nx: 3, ny: 1 });
  }
  ventana('der', PZ + 0.1, ZN, YT + 0.12, YP - 0.05, PF, { vidrio: VT[1], marco: 0xb5b2aa, nx: 5, ny: 1 });
  for (let i = 0; i < 6; i++)
    ventana('fondo', 1.2 + i * 4.8, 4.8 + i * 4.8, 14.6, 15.8, PB, { vidrio: VT[i % 3], marco: MARCO, nx: 3, ny: 1 });
  // eaves
  caja(PL - 0.2, PF + 0.2, YP, YP + 0.14, PZ - 0.2, PB + 0.15, 'liso', 0xa9a298);
  caja(PF + 0.2, PR + 0.2, YP, YP + 0.14, ZN + 0.15, PB + 0.15, 'liso', 0xa9a298);

  // ---------- Hipped roof, rooftop block and antenna ----------
  const T = 0x80483b, y0 = YP + 0.14, y1 = 17.3;
  const A = [PL, y0, PZ], B = [PF, y0, PZ], C = [PF, y0, PB], D = [PL, y0, PB];
  const a = [5, y1, 4.5], b = [22.5, y1, 4.5], c = [22.5, y1, 14], d = [5, y1, 14];
  cuad(A, B, b, a, 'liso', T);
  cuad(B, C, c, b, 'liso', 0x77463a);
  cuad(C, D, d, c, 'liso', T);
  cuad(D, A, a, d, 'liso', 0x884d3e);
  techo(5, 22.5, 4.5, 14, y1, 'liso', 0x77736c);
  caja(6.5, 14.5, YP, 18.3, 6, 12.5, 'concreto', 0x5a5855);
  caja(6.35, 14.65, 18.3, 18.42, 5.85, 12.65, 'liso', 0x73706b);
  ventana('frente', 7.2, 9.6, 17.45, 18.15, 6, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  caja(17, 19.5, YP, 18.1, 7, 10, 'concreto', 0x8c8880);

  const mx = 9.2, mz = 8.4, L = 1.1, ym = 18.4, yt = 24.6;
  for (const x of [mx, mx + L]) for (const z of [mz, mz + L])
    caja(x - 0.05, x + 0.05, ym, yt, z - 0.05, z + 0.05, 'metal', METAL);
  for (let k = 0; k < 6; k++) {
    const u = ym + k * 1.03, v = u + 1.03, s = k % 2 ? L : 0, e = L - s, g = 0.05;
    for (const z of [mz, mz + L]) {
      caja(mx, mx + L, v - 0.05, v, z - 0.03, z + 0.03, 'metal', METAL);
      cuad([mx + s, u, z], [mx + s, u + g, z], [mx + e, v, z], [mx + e, v - g, z], 'metal', METAL);
    }
    for (const x of [mx, mx + L]) {
      caja(x - 0.03, x + 0.03, v - 0.05, v, mz, mz + L, 'metal', METAL);
      cuad([x, u, mz + s], [x, u + g, mz + s], [x, v, mz + e], [x, v - g, mz + e], 'metal', METAL);
    }
  }
  // antenna panels on crossarms attached to the tower legs
  for (const y of [21.2, 23.1]) {
    caja(mx - 0.8, mx + L + 0.8, y + 0.5, y + 0.58, mz - 0.05, mz + 0.03, 'metal', METAL);
    caja(mx - 0.05, mx + 0.03, y + 0.5, y + 0.58, mz - 0.8, mz + L + 0.8, 'metal', METAL);
    for (const x of [mx - 0.9, mx + L + 0.65])
      caja(x, x + 0.25, y - 0.2, y + 1.3, mz - 0.12, mz + 0.08, 'liso', 0xd2d3d1);
    for (const z of [mz - 0.9, mz + L + 0.65])
      caja(mx - 0.12, mx + 0.08, y - 0.2, y + 1.3, z, z + 0.25, 'liso', 0xd2d3d1);
  }
  caja(mx - 0.03, mx + 0.03, yt - 0.1, 25.6, mz - 0.03, mz + 0.03, 'metal', METAL);
}
