export const medidas = { ancho: 9.2, fondo: 20.7, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e5e0, BL2 = 0xd3d2cc, NEG = 0x1d1c1c, LAD = 0x8f5340;
  const GR = [0x8d8d89, 0x7c7c79, 0x989892, 0x858580, 0x72726f];
  const TEJ = [0xb8765a, 0xa9674d, 0xc48468, 0x9d5f49];

  // ---------- massing ----------
  caja(0.2, 9.2, 0, 3.0, 4.6, 15, 'liso', BL);          // house body
  caja(0, 4.5, 0, 3.0, 4.5, 6.2, 'liso', BL);           // garage
  caja(0.2, 9.2, 3.0, 4.4, 14.8, 15, 'liso', BL);       // upper rear wall
  caja(0.32, 2.78, 0, 2.8, 15, 20.55, 'liso', BL2);     // rear wing
  caja(0.32, 2.78, 2.8, 2.95, 15, 20.55, 'concreto', 0x8a8a86);
  techo(0, 2.75, 4.5, 6.2, 3.02, 'concreto', 0x8a8a86);

  // gable side walls
  const rf = z => 3.0 + (z - 4.6) * 3.4 / 6.4;           // front slope height
  const rb = z => 6.4 - (z - 11) * 0.5;                  // back slope height
  cuad([9.19, 3, 4.6], [9.19, 6.4, 11], [9.19, 4.4, 15], [9.19, 3, 15], 'liso', BL2);
  cuad([0.21, 3, 4.6], [0.21, 6.4, 11], [0.21, 4.4, 15], [0.21, 3, 15], 'liso', BL2);

  // ---------- corrugated main roof ----------
  const cols = 7, filas = 5;
  for (let i = 0; i < cols; i++) for (let j = 0; j < filas; j++) {
    const xa = 2.75 + i * 6.45 / cols, xb = 2.75 + (i + 1) * 6.45 / cols;
    const za = 4.6 + j * 6.4 / filas, zb = 4.6 + (j + 1) * 6.4 / filas;
    inclinado(xa, xb, rf(za) + 0.03, za, rf(zb) + 0.03, zb, 'concreto', GR[(i * 3 + j * 2 + i * j) % 5]);
  }
  for (let x = 2.8; x < 9.1; x += 0.2)
    inclinado(x, x + 0.08, rf(4.6) + 0.06, 4.6, rf(11) + 0.06, 11, 'concreto', 0xa6a6a0);
  for (let j = 1; j < filas; j++) {
    const z = 4.6 + j * 6.4 / filas;
    inclinado(2.75, 9.2, rf(z) + 0.07, z, rf(z + 0.05) + 0.07, z + 0.05, 'concreto', 0x5f5f5c);
  }
  // rear slope
  cuad([0.2, 6.42, 11], [9.2, 6.42, 11], [9.2, 4.42, 15], [0.2, 4.42, 15], 'concreto', 0x80807c);
  for (let x = 0.3; x < 9.1; x += 0.3)
    cuad([x, 6.45, 11], [x + 0.1, 6.45, 11], [x + 0.1, rb(15) + 0.05, 15], [x, rb(15) + 0.05, 15], 'concreto', 0x9c9c97);
  caja(0.2, 9.2, 6.36, 6.5, 10.88, 11.12, 'concreto', 0x6b6b67); // ridge

  // ---------- upper left volume with windows ----------
  caja(0.15, 2.75, 3.0, 4.95, 6.2, 8.4, 'liso', BL);
  cuad([2.75, 3.85, 6.2], [2.75, 5.05, 6.2], [2.75, 6.4, 11], [2.75, 4.8, 8], 'liso', BL2);
  cuad([0.16, 3, 6.2], [0.16, 5.05, 6.2], [0.16, 6.4, 11], [0.16, 3, 11], 'liso', BL2);
  caja(0.15, 2.85, 4.88, 5.02, 5.9, 6.25, 'liso', 0xdad9d3); // eave
  inclinado(0.15, 2.85, 5.04, 5.9, 6.42, 11, 'concreto', 0x83837f);
  for (let x = 0.2; x < 2.75; x += 0.2)
    inclinado(x, x + 0.08, 5.07, 5.9, 6.45, 11, 'concreto', 0xa6a6a0);
  ventana('frente', 0.25, 1.65, 4.02, 4.72, 6.2, {vidrio: 0x4b5559, marco: 0x232323, grosor: 0.05, nx: 3});
  pano('frente', 0.95, 1.12, 4.08, 4.66, 6.13, 'liso', 0xc9c3ae);
  ventana('frente', 1.9, 2.48, 4.36, 4.72, 6.2, {vidrio: 0x3f474a, marco: 0x232323, grosor: 0.05});
  caja(0.2, 1.7, 3.94, 4.02, 6.1, 6.2, 'liso', 0xd9d8d2);
  caja(2.75, 2.95, 3.5, 4.25, 6.2, 6.9, 'ladrillo', LAD);

  // ---------- right dormer (brick) ----------
  caja(7.3, 8.9, 3.8, 5.1, 7, 8.6, 'ladrillo', LAD);
  caja(7.2, 9.0, 5.06, 5.2, 6.75, 8.9, 'liso', BL2);
  inclinado(7.2, 9.0, 5.22, 6.75, 5.85, 9.9, 'concreto', 0x8d8d89);
  ventana('frente', 7.7, 8.55, 4.45, 4.95, 7, {vidrio: 0x566065, marco: 0xe4e4e0, grosor: 0.05, nx: 2});
  caja(7.65, 8.6, 4.37, 4.45, 6.9, 7, 'liso', BL);

  // ---------- white chimney / skylight block ----------
  caja(4.8, 5.85, 3.2, 4.45, 5.5, 6.4, 'liso', 0xcfcec8);
  caja(4.72, 5.93, 4.45, 4.55, 5.42, 6.48, 'concreto', 0x9a9993);
  caja(4.62, 4.8, 3.3, 4.3, 5.6, 6.2, 'concreto', 0x55534f);

  // ---------- clay tile coping ----------
  function tejas(x0, x1, y, zf, prof, alto) {
    const n = Math.round((x1 - x0) / 0.22), w = (x1 - x0) / n, h = 0.085;
    inclinado(x0, x1, y, zf, y + alto, zf + prof, 'liso', 0x7d4a39);
    cuad([x0, y, zf + 0.05], [x1, y, zf + 0.05], [x1, y, zf + prof], [x0, y, zf + prof], 'liso', 0x8a5542);
    cuad([x0, y, zf + prof], [x1, y, zf + prof], [x1, y + alto, zf + prof], [x0, y + alto, zf + prof], 'liso', 0xa9674d);
    for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) {
      const a = x0 + i * w, c = TEJ[(i * 3 + j * 5 + ((i * i) % 7)) % 4];
      const za = zf + j * prof / 2, zb = zf + (j + 1) * prof / 2;
      const ya = y + j * alto / 2 + (j ? 0.035 : 0.01), yb = y + (j + 1) * alto / 2;
      const p = [[a + 0.01, 0], [a + w * 0.28, h], [a + w * 0.72, h], [a + w - 0.01, 0]];
      for (let k = 0; k < 3; k++)
        cuad([p[k][0], ya + p[k][1], za], [p[k + 1][0], ya + p[k + 1][1], za],
             [p[k + 1][0], yb + p[k + 1][1], zb], [p[k][0], yb + p[k][1], zb], 'liso', c);
      cuad([p[0][0], ya, za], [p[1][0], ya + h, za], [p[2][0], ya + h, za], [p[3][0], ya, za], 'liso', j ? 0x8c5341 : 0x6a4033);
    }
  }

  // ---------- garage front ----------
  caja(0, 0.45, 0, 3.0, 4.3, 4.5, 'liso', BL);
  caja(4.0, 4.5, 0, 3.0, 4.3, 4.5, 'liso', BL);
  caja(0.45, 4.0, 2.45, 3.0, 4.3, 4.5, 'liso', BL);
  caja(0, 4.5, 2.88, 3.02, 4.2, 4.5, 'liso', 0xdedcd6);
  tejas(0, 4.5, 3.02, 4.08, 0.62, 0.32);
  // bamboo gate
  const BAM = [0xb58a54, 0xa67a46, 0xc49a63, 0x96703f];
  for (let i = 0; i < 44; i++) {
    const w = 3.55 / 44;
    pano('frente', 0.45 + i * w, 0.45 + (i + 1) * w, 0.05, 2.45, 4.47, 'liso', BAM[(i * 3 + (i * i) % 5) % 4]);
  }
  pano('frente', 0.45, 4.0, 0.05, 0.35, 4.465, 'liso', 0x80694a);
  for (let i = 1; i < 30; i++) {
    const x = 0.45 + i * 3.55 / 30;
    pano('frente', x - 0.009, x + 0.009, 0.05, 2.42, 4.44, 'metal', NEG);
  }
  [0.45, 1.33, 2.24, 3.13, 3.94].forEach(x => caja(x, x + 0.06, 0, 2.45, 4.38, 4.48, 'metal', NEG));
  [0.05, 0.34, 1.27, 2.12, 2.39].forEach(y => caja(0.45, 4.0, y, y + 0.045, 4.4, 4.48, 'metal', NEG));
  [0.51, 1.39, 2.3, 3.19].forEach(x => {
    for (let k = 0; k < 3; k++) {
      const a = x + k * 0.27, b = a + 0.25;
      cuad([a, 0.38, 4.43], [a + 0.02, 0.38, 4.43], [b, 2.12, 4.43], [b - 0.02, 2.12, 4.43], 'metal', NEG);
      cuad([b - 0.02, 0.38, 4.43], [b, 0.38, 4.43], [a + 0.02, 2.12, 4.43], [a, 2.12, 4.43], 'metal', NEG);
    }
  });
  caja(3.2, 3.52, 1.03, 1.25, 4.36, 4.48, 'metal', 0x141414);   // lock box
  caja(3.78, 3.82, 1.22, 1.45, 4.35, 4.48, 'metal', 0xc8c8c4);  // handle
  caja(2.1, 2.24, 1.22, 1.33, 4.37, 4.48, 'metal', NEG);
  // signs, plate, intercom
  aviso('frente', 1.5, 1.78, 2.58, 2.69, 4.285, '103 B 70', {fondo: 0x1f4a3c, tinta: 0xf0f0ea});
  aviso('frente', 2.08, 2.46, 2.54, 2.71, 4.285, '103A46', {fondo: 0x26302c, tinta: 0xf0f0ea});
  caja(4.1, 4.36, 1.44, 1.61, 4.27, 4.3, 'metal', 0x1b1b1b);
  caja(0.13, 0.31, 1.74, 2.1, 4.23, 4.3, 'metal', 0x9a9b96);
  pano('frente', 0.17, 0.27, 1.92, 2.05, 4.22, 'liso', 0x4a4d4c);
  // service mast
  caja(0.22, 0.28, 3.0, 5.6, 4.72, 4.78, 'metal', 0x8b8d8e);
  caja(0.15, 0.35, 5.38, 5.42, 4.73, 4.77, 'metal', 0x55585a);

  // ---------- front wall, right part ----------
  const y0 = 1.05, y1 = 2.15, W = [[4.7, 6.75], [7.2, 8.8]];
  caja(4.5, 9.2, 0, y0, 0, 0.25, 'liso', BL);
  caja(4.5, 9.2, y1, 2.62, 0, 0.25, 'liso', BL);
  caja(4.5, 4.7, y0, y1, 0, 0.25, 'liso', BL);
  caja(6.75, 7.2, y0, y1, 0, 0.25, 'liso', BL);
  caja(8.8, 9.2, y0, y1, 0, 0.25, 'liso', BL);
  caja(4.5, 9.2, 2.46, 2.62, -0.1, 0.25, 'liso', 0xdedcd6);
  tejas(4.5, 9.2, 2.62, -0.22, 0.6, 0.32);
  const HO = [0x2f3320, 0x3b3426, 0x27301e, 0x463a2c];
  W.forEach((v, q) => {
    ventana('frente', v[0], v[1], y0, y1, 0.17, {vidrio: 0x2b3130, marco: NEG, grosor: 0.05});
    pano('fondo', v[0], v[1], y0, y1, 0.24, 'liso', 0x2f3320);
    // dried creeper grown through the grille
    rejilla(v[0] + 0.05, v[1] - 0.05, y0 + 0.04, y1 - 0.04, q ? 10 : 13, 7, (a, b, c, d, i, j) => {
      const k = (i * 7 + j * 5 + i * j) % 9;
      if (k > 5) return;
      caja(a, b - 0.02 * (k % 3), c + 0.015 * (k % 2), d, 0.07 + 0.01 * (k % 3), 0.17, 'liso', HO[k % 4]);
    });
    const n = q ? 11 : 14;
    for (let i = 0; i <= n; i++) {
      const x = v[0] + 0.01 + i * (v[1] - v[0] - 0.035) / n;
      caja(x, x + 0.015, y0, y1, 0.03, 0.05, 'metal', NEG);
    }
    [1.12, 1.6, 2.06].forEach(y => caja(v[0], v[1], y, y + 0.02, 0.02, 0.05, 'metal', NEG));
  });
  // gas meter / vent box
  caja(4.95, 5.32, 0.2, 0.66, -0.025, 0, 'liso', 0xc9c7bd);
  rejilla(4.98, 5.29, 0.38, 0.63, 5, 4, (a, b, c, d) =>
    pano('frente', a + 0.01, b - 0.01, c + 0.01, d - 0.01, -0.03, 'liso', 0x5b5a55));

  // ---------- front patio ----------
  caja(4.5, 4.7, 0, 2.62, 0.25, 4.6, 'liso', BL);
  caja(9.0, 9.2, 0, 2.62, 0.25, 4.6, 'liso', BL);
  caja(4.7, 9.0, 0, 0.05, 0.25, 4.6, 'concreto', 0x8d8a82);
  ventana('frente', 5.2, 6.8, 0.9, 2.3, 4.6, {vidrio: 0x56646a, marco: 0x2a2a2a, nx: 3});
  ventana('frente', 7.3, 8.6, 0.05, 2.3, 4.6, {vidrio: 0x56646a, marco: 0x2a2a2a, nx: 2});
  caja(4.7, 9.0, 2.86, 2.98, 4.45, 4.6, 'metal', 0x8a8b88); // gutter

  // ---------- back ----------
  ventana('fondo', 3.4, 5.0, 0.9, 2.2, 15, {vidrio: 0x56646a, marco: 0x333333, nx: 2});
  ventana('fondo', 5.8, 7.9, 0.05, 2.2, 15, {vidrio: 0x56646a, marco: 0x333333, nx: 3});
  ventana('fondo', 3.4, 5.0, 3.1, 4.1, 15, {vidrio: 0x56646a, marco: 0x333333, nx: 2});
  ventana('fondo', 6.2, 7.8, 3.1, 4.1, 15, {vidrio: 0x56646a, marco: 0x333333, nx: 2});
  ventana('der', 16.4, 17.8, 0.9, 2.1, 2.78, {vidrio: 0x56646a, marco: 0x333333, nx: 2});
  ventana('der', 18.7, 19.5, 0.05, 2.1, 2.78, {vidrio: 0x4d5a5f, marco: 0x333333});
}
