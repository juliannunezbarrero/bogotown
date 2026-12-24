export const medidas = { ancho: 11.3, fondo: 19.6, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TEAL = 0x1f9a9c, TEAL2 = 0x178587, SIGN = 0x2a9d8f, AZUL = 0x1c4fa8;
  const BLANCO = 0xe6e4df, VERDE = 0xbcc4a0, NEGRO = 0x1d1f22, VID = 0x2c363b;
  const L = 0.25, W = 11.3, D = 19.6, ZT = 14.5, ZR = 9.8, B = 6.0;
  const EY = 6.2, RY = 7.15;
  const ry = z => z <= ZR ? EY + (RY - EY) * z / ZR : RY - (RY - EY) * (z - ZR) / (D - ZR);

  // ---------- upper volumes
  caja(L, 4.0, 2.7, B, 0, ZT, 'liso', TEAL);
  caja(4.0, W, 2.7, B, 0, ZT, 'liso', BLANCO);
  caja(L, W, 0, B, ZT, D, 'liso', VERDE);
  // ---------- ground floor, set back under the upper floor
  caja(L, 4.0, 0, 2.7, 1.0, ZT, 'liso', TEAL);
  caja(4.0, W, 0, 2.7, 1.0, ZT, 'liso', BLANCO);
  caja(L, 1.7, 0, 2.7, 0.5, 1.0, 'liso', TEAL);
  caja(3.55, 3.95, 0, 2.7, 0.5, 1.0, 'liso', TEAL2);
  caja(3.95, 4.22, 0, 2.7, 0, 1.0, 'liso', TEAL);
  caja(4.22, 6.8, 0, 2.7, 0.5, 1.0, 'liso', BLANCO);
  caja(7.85, W, 0, 2.7, 0.5, 1.0, 'liso', BLANCO);
  caja(1.7, 3.55, 0, 0.18, 0.5, 1.0, 'concreto', 0xb5b0a6);
  caja(6.8, 7.85, 0, 0.12, 0.5, 1.0, 'concreto', 0xa8a39a);
  cuad([L, 2.69, 0], [W, 2.69, 0], [W, 2.69, 1], [L, 2.69, 1], 'liso', 0xc9c8c3);

  // ---------- gable ends
  const hastial = (x, z0, z1, c) =>
    cuad([x, B, z0], [x, B, z1], [x, ry(z1), z1], [x, ry(z0), z0], 'liso', c);
  hastial(L, 0, ZR, TEAL);
  hastial(L, ZR, ZT, TEAL);
  hastial(L, ZT, D, VERDE);
  hastial(W, 0, ZR, BLANCO);
  hastial(W, ZR, D, BLANCO);
  pano('frente', L, W, B, EY, 0, 'liso', BLANCO);
  pano('fondo', L, W, B, EY, D, 'liso', VERDE);

  // ---------- pitched roof with white verge trim
  const FZ = -0.4, FY = 6.17;
  cuad([0, FY, FZ], [W, FY, FZ], [W, RY, ZR], [0, RY, ZR], 'metal', 0xb9b8b2);
  cuad([0, RY, ZR], [W, RY, ZR], [W, EY, D], [0, EY, D], 'metal', 0xb0aea7);
  cuad([0, FY - 0.2, FZ], [0, RY - 0.2, ZR], [0, RY, ZR], [0, FY, FZ], 'liso', 0xf0efeb);
  cuad([0, RY - 0.2, ZR], [0, EY - 0.2, D], [0, EY, D], [0, RY, ZR], 'liso', 0xf0efeb);
  cuad([0, FY - 0.2, FZ], [L, FY - 0.2, FZ], [L, RY - 0.2, ZR], [0, RY - 0.2, ZR], 'liso', 0xd8d7d2);
  cuad([0, RY - 0.2, ZR], [L, RY - 0.2, ZR], [L, EY - 0.2, D], [0, EY - 0.2, D], 'liso', 0xd8d7d2);
  caja(0, W, 5.95, 6.16, FZ, 0, 'liso', 0xe9e7e1);
  cuad([0, 5.945, FZ], [W, 5.945, FZ], [W, 5.945, 0], [0, 5.945, 0], 'liso', 0xbdbbb5);
  caja(0, W, 6.12, 6.18, FZ - 0.04, FZ + 0.04, 'metal', 0x55524d);

  // ---------- main facade: pharmacy
  ventana('frente', 1.3, 3.3, 4.4, 5.65, 0, {vidrio: VID, marco: 0xe8e8e4, nx: 4, ny: 1});
  for (let i = 1; i < 16; i++) {
    const x = 1.3 + i * 0.125;
    caja(x - 0.01, x + 0.01, 4.46, 5.59, -0.05, 0, 'metal', 0xc9c9c4);
  }
  for (const y of [4.8, 5.2]) caja(1.35, 3.25, y - 0.01, y + 0.01, -0.055, 0, 'metal', 0xc9c9c4);
  caja(1.22, 3.38, 4.31, 4.4, -0.1, 0, 'liso', TEAL2);
  caja(0.4, 0.49, 4.2, 5.95, -0.1, 0, 'liso', 0x35b0b0);
  caja(L, 0.49, 4.12, 4.21, -0.1, 0, 'liso', 0x35b0b0);
  caja(0.1, 3.93, 3.02, 4.0, -0.15, 0, 'liso', SIGN);
  caja(0.1, 3.93, 2.74, 3.02, -0.17, 0, 'liso', AZUL);
  aviso('frente', 0.25, 1.15, 3.12, 3.72, -0.17, 'Cafam', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 1.25, 3.75, 3.1, 3.85, -0.17, 'Droguería', {fondo: SIGN, tinta: 0xd5eee6});
  ventana('frente', 1.7, 3.55, 0.18, 2.68, 1.0, {vidrio: 0x3a4346, marco: 0x8b9490, nx: 3, ny: 1});
  pano('frente', 0.75, 1.4, 1.0, 2.1, 0.48, 'liso', 0xe9e4e6);
  pano('frente', 0.82, 1.33, 1.1, 1.65, 0.46, 'liso', 0xd9707f);
  for (let i = 0; i < 16; i++) {
    const x = 0.12 + i * 0.237;
    cuad([x, 2.76, -0.18], [x + 0.21, 2.76, -0.18], [x + 0.115, 2.5, -0.18], [x + 0.095, 2.5, -0.18],
      'liso', i % 2 ? 0xe59a9c : 0xc62f3a);
  }

  // ---------- main facade: hairdresser
  caja(4.0, 4.2, 2.7, 5.95, -0.06, 0, 'liso', 0xefede8);
  ventana('frente', 4.3, 6.45, 3.58, 5.9, 0, {vidrio: 0x29343a, marco: 0x55585a, nx: 2, ny: 2});
  caja(4.45, 6.3, 3.68, 5.05, -0.1, 0, 'liso', 0x23307c);
  aviso('frente', 4.5, 6.25, 4.55, 5.0, -0.115, 'CEPILLADO + PLANCHADO', {fondo: 0x23307c, tinta: 0xffffff});
  aviso('frente', 4.5, 6.25, 4.15, 4.55, -0.115, 'DESDE $15.000', {fondo: 0x23307c, tinta: 0xffffff});
  aviso('frente', 4.5, 6.25, 3.75, 4.1, -0.115, '321 234 4965', {fondo: 0x23307c, tinta: 0xe8e8f4});
  caja(4.25, 6.4, 2.72, 3.4, -0.12, 0, 'liso', 0x4b2145);
  aviso('frente', 4.28, 6.37, 2.9, 3.37, -0.135, 'PELUQUERÍA', {fondo: 0x4b2145, tinta: 0xf3e9ef});
  // panelled door
  caja(4.36, 5.4, 0.1, 2.65, 0.44, 0.5, 'liso', 0x6e5154);
  rejilla(4.44, 5.32, 0.2, 2.55, 3, 4, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.41, 0.44, 'liso', 0x86666a);
  }, {margenX: 0.04, margenY: 0.05});
  // pink shop window
  ventana('frente', 5.45, 6.45, 0.25, 2.65, 0.5, {vidrio: 0x7b4a62, marco: 0xd9d6d2});
  pano('frente', 5.53, 6.37, 0.9, 2.55, 0.43, 'liso', 0xd76aa5);
  pano('frente', 5.65, 6.25, 1.35, 2.15, 0.42, 'liso', 0xe9a6c8);
  aviso('frente', 5.53, 6.37, 0.4, 0.85, 0.43, 'LOGRAR', {fondo: 0xd76aa5, tinta: 0x4b2145});

  // ---------- main facade: Electrolux
  ventana('frente', 6.8, 7.85, 0.12, 2.68, 1.0, {vidrio: 0x15181a, marco: 0x2a2c2e, nx: 2, ny: 1});
  caja(6.88, 7.78, 0.12, 1.15, 0.7, 1.0, 'metal', 0x8d9293);
  pano('frente', 6.93, 7.73, 0.45, 1.08, 0.69, 'vidrio', 0x4b5558);
  ventana('frente', 7.85, 8.24, 4.5, 5.8, 0, {vidrio: 0x48524f, marco: 0x6d6a60});
  ventana('frente', 8.24, 9.57, 4.5, 5.8, 0, {vidrio: 0x525c58, marco: 0x6d6a60, ny: 2});
  ventana('frente', 9.57, 10.1, 4.5, 5.8, 0, {vidrio: 0x48524f, marco: 0x6d6a60});
  caja(7.85, 10.1, 3.4, 4.48, -0.05, 0, 'ladrillo', 0x8d7a5e);
  for (let i = 0; i < 9; i++) {
    const y = 3.45 + i * 0.118;
    caja(7.85, 10.1, y, y + 0.055, -0.085, -0.05, 'liso', 0xa08d6e);
  }
  caja(7.9, 9.95, 2.72, 3.55, -0.18, 0, 'liso', 0x1b2746);
  aviso('frente', 8.42, 9.8, 3.0, 3.42, -0.195, 'Electrolux', {fondo: 0x1b2746, tinta: 0xffffff});
  aviso('frente', 7.98, 9.87, 2.77, 2.93, -0.195, 'CENTRO DE SERVICIO AUTORIZADO', {fondo: 0x1b2746, tinta: 0xc9d0de});
  // white logo mark
  pano('frente', 8.06, 8.37, 3.05, 3.36, -0.195, 'liso', 0xffffff);
  cuad([8.09, 3.33, -0.205], [8.22, 3.215, -0.205], [8.22, 3.195, -0.205], [8.09, 3.08, -0.205], 'liso', 0x1b2746);
  cuad([8.34, 3.33, -0.205], [8.23, 3.215, -0.205], [8.23, 3.195, -0.205], [8.34, 3.08, -0.205], 'liso', 0x1b2746);
  ventana('frente', 7.9, 9.05, 0.2, 2.68, 0.5, {vidrio: 0x232c33, marco: 0xb9bcbc});
  ventana('frente', 9.05, 10.15, 0.2, 2.68, 0.5, {vidrio: 0x232c33, marco: 0xb9bcbc});
  ventana('frente', 10.15, 10.8, 0.2, 2.68, 0.5, {vidrio: 0x1c2430, marco: 0xb9bcbc});
  caja(7.97, 8.02, 1.2, 2.5, 0.41, 0.5, 'liso', 0x2f49ff);
  caja(10.68, 10.73, 1.2, 2.5, 0.41, 0.5, 'liso', 0x2f49ff);
  // folded blue security grille
  caja(10.8, 11.28, 0.05, 2.6, 0.3, 0.5, 'metal', 0x1d2c4a);
  for (let i = 0; i < 5; i++) {
    const x = 10.82 + i * 0.105;
    caja(x, x + 0.03, 0.05, 2.62, 0.25, 0.3, 'metal', 0x2c4270);
  }
  for (let j = 0; j < 6; j++) caja(10.8, 11.28, 0.3 + j * 0.42, 0.33 + j * 0.42, 0.26, 0.3, 'metal', 0x2c4270);
  // slab line and downpipe
  caja(6.45, 7.85, 3.38, 3.44, -0.04, 0, 'liso', 0xcfcdc7);
  caja(10.1, W, 3.38, 3.44, -0.04, 0, 'liso', 0xcfcdc7);
  caja(11.12, 11.2, 2.7, 5.95, -0.09, 0, 'metal', 0xaaa8a2);

  // ---------- left side facade (side street)
  ventana('izq', 7.0, 8.0, 4.3, 6.0, L, {vidrio: VID, marco: 0xe8e8e4, nx: 2, ny: 2});
  ventana('izq', 10.9, 11.9, 4.3, 6.0, L, {vidrio: 0x7d8788, marco: 0xe8e8e4, nx: 2, ny: 2});
  caja(0.1, L, 3.02, 4.0, 0, 13.8, 'liso', SIGN);
  caja(0.08, L, 2.74, 3.02, 0, 13.8, 'liso', AZUL);
  const letrero = (z) => {
    aviso('izq', z + 3.4, z + 4.7, 3.12, 3.8, 0.08, 'Cafam', {fondo: AZUL, tinta: 0xffffff});
    aviso('izq', z, z + 3.2, 3.1, 3.88, 0.08, 'Droguería', {fondo: SIGN, tinta: 0xd5eee6});
  };
  letrero(2.0);
  letrero(8.8);
  const banderas = [0xc62f3a, 0xf0ece4, 0xe2b93b, 0xc62f3a, 0x2f8f6a];
  for (let i = 0; i < 46; i++) {
    const z = 0.05 + i * 0.298;
    cuad([0.07, 2.76, z], [0.07, 2.76, z + 0.26], [0.07, 2.47, z + 0.14], [0.07, 2.47, z + 0.12],
      'liso', banderas[i % 5]);
  }
  ventana('izq', 9.9, 12.4, 0.3, 2.65, L, {vidrio: 0x333d40, marco: 0xd5d8d6, nx: 3, ny: 1});
  pano('izq', 12.7, 13.6, 0.9, 2.1, L - 0.02, 'liso', 0xdfe8ea);
  pano('izq', 12.8, 13.5, 1.45, 2.0, L - 0.035, 'liso', 0x3a7fc0);
  pano('izq', 0.5, 9.8, 0, 0.3, L - 0.015, 'liso', TEAL2);

  // pale green rear part
  ventana('izq', 15.1, 17.4, 4.3, 5.75, L, {vidrio: VID, marco: 0xdedfd6, nx: 4, ny: 1});
  caja(0.17, L, 4.2, 4.3, 15.0, 17.5, 'liso', 0xd6d9c4);
  caja(0.19, L, 2.95, 3.08, ZT, D, 'liso', 0xa9b18e);
  caja(0.18, L, 0, 2.5, 15.2, 16.4, 'metal', 0xd8d8d0);
  for (let i = 0; i < 6; i++) caja(0.15, 0.18, 0.05, 2.45, 15.28 + i * 0.2, 15.32 + i * 0.2, 'metal', 0xb4b5ac);
  ventana('izq', 17.2, 18.6, 1.1, 2.4, L, {vidrio: VID, marco: 0xdedfd6, nx: 2, ny: 1});

  // ---------- back facade (inferred)
  rejilla(0.9, 10.7, 4.2, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: 0xd8d8d0, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0});
  ventana('fondo', 2.0, 3.8, 1.0, 2.3, D, {vidrio: VID, marco: 0xd8d8d0, nx: 2, ny: 1});
  ventana('fondo', 7.4, 9.2, 1.0, 2.3, D, {vidrio: VID, marco: 0xd8d8d0, nx: 2, ny: 1});

  // ---------- rooftop equipment
  const tanque = (cx, cz, r0, r1, y0, y1, mat, col) => {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + r0 * ca, y0, cz + r0 * sa], [cx + r0 * cb, y0, cz + r0 * sb],
           [cx + r1 * cb, y1, cz + r1 * sb], [cx + r1 * ca, y1, cz + r1 * sa], mat, col);
      cuad([cx + r1 * ca, y1, cz + r1 * sa], [cx + r1 * cb, y1, cz + r1 * sb],
           [cx + 0.05 * cb, y1 + 0.08, cz + 0.05 * sb], [cx + 0.05 * ca, y1 + 0.08, cz + 0.05 * sa], mat, col);
    }
  };
  // black plastic tank
  tanque(4.8, 2.2, 0.55, 0.66, 6.3, 7.25, 'liso', NEGRO);
  tanque(4.8, 2.2, 0.7, 0.7, 7.2, 7.32, 'liso', 0x2a2c2f);
  // metal tank on its masonry base, with small tanks beside it
  caja(9.3, 10.1, 6.2, 7.3, 2.1, 2.9, 'concreto', 0xc6c1b6);
  tanque(9.7, 2.5, 0.48, 0.48, 7.28, 8.3, 'metal', 0x77786f);
  tanque(9.7, 2.5, 0.51, 0.51, 7.75, 7.82, 'metal', 0x5e5f58);
  tanque(9.05, 2.3, 0.23, 0.23, 6.3, 7.0, 'liso', NEGRO);
  caja(10.2, 11.1, 6.2, 6.75, 2.0, 3.2, 'ladrillo', 0x9a5a46);
  // antenna
  caja(9.08, 9.12, 6.3, 8.9, 2.75, 2.79, 'metal', 0x6b6b6b);
  caja(8.7, 9.5, 8.6, 8.63, 2.755, 2.785, 'metal', 0x6b6b6b);
  for (let i = 0; i < 6; i++) caja(8.72 + i * 0.15, 8.74 + i * 0.15, 8.5, 8.74, 2.755, 2.785, 'metal', 0x6b6b6b);
  // satellite dish
  caja(7.0, 7.06, 6.2, 7.2, 1.2, 1.26, 'metal', 0x6b6b6b);
  {
    const n = 12, c = [7.03, 7.2, 1.2], r = 0.42;
    const pt = (t) => [c[0] + r * Math.cos(t), c[1] + r * 0.85 * Math.sin(t), c[2] - 0.12 + r * 0.5 * Math.sin(t)];
    for (let i = 0; i < n; i += 2) {
      const s = 2 * Math.PI / n;
      cuad(c, pt(i * s), pt((i + 1) * s), pt((i + 2) * s), 'metal', 0x4a4d50);
    }
  }
}
