export const medidas = { ancho: 42.1, fondo: 57.3, alto: 19.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 42.1, D = 57.3, DF = 25, WR = 18;
  const BL = 0xd9d8d2, BL2 = 0xcac9c3, GR = 0x92928f, GR2 = 0x7b7c7b;
  const OSC = 0x35373a, VID = 0x5d6d78, VOS = 0x2b343b, CUB = 0x85878a;
  const H0 = 3.6, HT = 7.9, HP = 8.5;

  // ---------- Ground floor, set back behind an arcade on the front and right ----------
  caja(0, 39.9, 0, H0, 2.4, DF, 'liso', 0x77736d);
  caja(0, WR, 0, H0, DF, D, 'liso', BL2);
  // ---------- First floor: white volume, L-shaped ----------
  caja(0, W, H0, HT, 0, DF, 'liso', BL);
  caja(0, WR, H0, HT, DF, D, 'liso', BL);
  // arcade soffits
  cuad([0, 3.58, 0], [W, 3.58, 0], [W, 3.58, 2.4], [0, 3.58, 2.4], 'liso', 0x8d8b86);
  cuad([39.9, 3.58, 2.4], [W, 3.58, 2.4], [W, 3.58, DF], [39.9, 3.58, DF], 'liso', 0x8d8b86);

  // ---------- Parapets ----------
  const t = 0.25;
  caja(0, W, HT, HP, 0, t, 'liso', BL);
  caja(W - t, W, HT, HP, t, DF, 'liso', BL);
  caja(WR, W - t, HT, HP, DF - t, DF, 'liso', BL);
  caja(0, t, HT, HP, t, D, 'liso', BL);
  caja(WR - t, WR, HT, HP, DF, D, 'liso', BL);
  caja(t, WR - t, HT, HP, D - t, D, 'liso', BL);
  // metal copings
  caja(0, W, HP, HP + 0.08, -0.06, t + 0.05, 'metal', 0xa9aaa7);
  caja(W - t, W, HP, HP + 0.08, t + 0.05, DF, 'metal', 0xa9aaa7);
  caja(0, t, HP, HP + 0.08, t + 0.05, D, 'metal', 0xa9aaa7);
  // roof finishes
  techo(t, W - t, t, DF - t, HT + 0.02, 'concreto', 0x8f8d87);
  techo(t, WR - t, DF - t, D - t, HT + 0.02, 'concreto', 0x8f8d87);

  // ---------- Facade joints ----------
  caja(0, W, H0, H0 + 0.22, -0.05, 0, 'liso', 0xb5b4ae);
  pano('frente', 0, W, 7.72, 7.77, -0.012, 'liso', 0xb0afa9);
  pano('der', 0, DF, H0, H0 + 0.22, W - 0.0 , 'liso', 0xb5b4ae);

  // ---------- Front: regular row of ten windows ----------
  const n = 10, paso = W / n;
  for (let i = 0; i < n; i++) {
    const c = (i + 0.5) * paso;
    const w = i === 1 ? 1.45 : 1.15;
    const oscuro = i === 9 || i === 6;
    ventana('frente', c - w, c + w, 4.75, 7.0, 0,
      {vidrio: oscuro ? VOS : VID, marco: OSC, grosor: 0.09, saliente: 0.07, nx: i === 1 ? 3 : 2, ny: 1});
    caja(c - w - 0.1, c + w + 0.1, 4.62, 4.74, -0.12, 0, 'liso', 0xb9b8b2);
    if (i > 0) pano('frente', i * paso - 0.02, i * paso + 0.02, H0 + 0.22, 7.72, -0.012, 'liso', 0xbfbeb8);
  }
  // ---------- Right side ----------
  for (let i = 0; i < 6; i++) {
    const c = 2.4 + i * 4.04;
    ventana('der', c - 1.05, c + 1.05, 4.75, 7.0, W - 0.08,
      {vidrio: VOS, marco: OSC, grosor: 0.09, saliente: 0.07, nx: 2, ny: 1});
    // shallow glass layer kept inside the lot line
    pano('der', c - 0.95, c + 0.95, 4.85, 6.9, W - 0.0, 'vidrio', VOS);
    pano('der', c - 1.05, c + 1.05, 4.75, 4.85, W, 'liso', OSC);
    pano('der', c - 1.05, c + 1.05, 6.9, 7.0, W, 'liso', OSC);
    pano('der', c - 1.05, c - 0.95, 4.85, 6.9, W, 'liso', OSC);
    pano('der', c + 0.95, c + 1.05, 4.85, 6.9, W, 'liso', OSC);
  }
  // ---------- Left side ----------
  for (let i = 0; i < 13; i++) {
    const c = 3.4 + i * 4.2;
    if (i === 5) continue;
    pano('izq', c - 1.15, c + 1.15, 4.75, 7.0, 0, 'liso', OSC);
    pano('izq', c - 1.05, c - 0.04, 4.85, 6.9, 0, 'vidrio', VID);
    pano('izq', c + 0.04, c + 1.05, 4.85, 6.9, 0, 'vidrio', VID);
    if (i % 3 !== 2) {
      pano('izq', c - 1.4, c + 1.4, 0.5, 2.8, 0, 'vidrio', VOS);
      pano('izq', c - 1.4, c + 1.4, 2.8, 3.1, 0, 'liso', OSC);
    } else {
      pano('izq', c - 0.7, c + 0.7, 0, 2.5, 0, 'metal', 0x55585a);
    }
  }
  // ---------- Rear faces ----------
  for (let i = 0; i < 4; i++) {
    const c = 2.6 + i * 4.25;
    pano('fondo', c - 1.1, c + 1.1, 4.8, 6.9, D, 'vidrio', VID);
    pano('fondo', c - 1.1, c + 1.1, 6.9, 7.0, D, 'liso', OSC);
  }
  pano('fondo', 7, 10, 0, 2.9, D, 'metal', 0x6b6e70);
  for (let i = 0; i < 5; i++) {
    const c = 21 + i * 4.4;
    ventana('fondo', c - 1.05, c + 1.05, 4.75, 6.95, DF, {vidrio: VID, marco: OSC, nx: 2});
    if (i < 4) pano('fondo', c - 0.6, c + 0.6, 0, 2.4, DF + 0.02, 'metal', 0x55585a);
  }
  for (let i = 0; i < 7; i++) {
    const c = 28 + i * 4.25;
    ventana('der', c - 1.05, c + 1.05, 4.75, 6.95, WR, {vidrio: VID, marco: OSC, nx: 2});
    ventana('der', c - 1.0, c + 1.0, 1.0, 2.8, WR, {vidrio: VOS, marco: OSC, nx: 2});
  }

  // ---------- Arcade columns ----------
  for (let i = 0; i <= n; i++) {
    const x = Math.min(W - 0.55, Math.max(0, i * paso - 0.275));
    caja(x, x + 0.55, 0, H0, 0.1, 0.65, 'concreto', 0x55565a);
  }
  for (let i = 1; i <= 6; i++) {
    const z = i * 4.04;
    caja(W - 0.6, W - 0.05, 0, H0, z, z + 0.55, 'concreto', 0x55565a);
  }

  // ---------- Shopfronts under the arcade ----------
  const letreros = [0x3b4147, 0xc9c5b8, 0x4a4038, 0xb23a2c, 0xd9a62e, 0x7c2a24, 0xd08a2c, 0xa92f27, 0xd6b03a];
  for (let i = 0; i < 9; i++) {
    const a = 0.35 + i * 4.38, b = a + 4.0;
    ventana('frente', a, b, 0.12, 2.6, 2.4, {vidrio: VOS, marco: 0x2b2b2c, grosor: 0.08, nx: 4, ny: 1});
    caja(a, b, 2.72, 3.4, 2.2, 2.4, 'liso', letreros[i]);
    pano('frente', a + 0.5, b - 0.5, 2.95, 3.17, 2.18, 'liso', i % 2 ? 0xf0e6c8 : 0x8d2f25);
    // door leaf frame
    caja(a + 1.95, a + 2.05, 0.1, 2.55, 2.28, 2.4, 'metal', 0x8b8d8e);
  }
  for (let i = 0; i < 5; i++) {
    const a = 3.2 + i * 4.25, b = a + 3.7;
    ventana('der', a, b, 0.12, 2.6, 39.9, {vidrio: VOS, marco: 0x2b2b2c, grosor: 0.08, nx: 3, ny: 1});
    caja(39.9, 40.08, 2.72, 3.35, a, b, 'liso', letreros[(i * 2 + 3) % 9]);
  }

  // ---------- Set-back top floor: long glazed band on the left ----------
  const Z3 = 2.6;
  caja(1.2, 23.5, HT, 10.75, Z3, 19, 'liso', BL2);
  caja(0.8, 23.5, 10.75, 11.0, Z3 - 0.5, 19.3, 'metal', 0xa3a6a7);
  techo(1.0, 23.4, Z3 - 0.3, 19.1, 11.02, 'metal', CUB);
  ventana('frente', 1.4, 8.2, 8.55, 10.6, Z3, {vidrio: 0x54636b, marco: OSC, grosor: 0.09, nx: 4});
  ventana('frente', 8.4, 17.6, 8.55, 10.7, Z3, {vidrio: VOS, marco: 0x4a4d50, grosor: 0.1, nx: 7});
  ventana('frente', 17.8, 23.2, 8.55, 10.7, Z3, {vidrio: 0x20282e, marco: OSC, grosor: 0.1, nx: 3});
  for (let i = 0; i < 4; i++) {
    const a = 3.2 + i * 4;
    ventana('izq', a, a + 3.2, 8.6, 10.6, 1.2, {vidrio: 0x54636b, marco: OSC, nx: 3});
    ventana('fondo', 2.5 + i * 5.2, 5 + i * 5.2, 8.8, 10.4, 19, {vidrio: VID, marco: OSC, nx: 2});
  }
  baranda('frente', 1.2, 23.5, HP + 0.08, 0.12, {alto: 0.45, color: 0x8b8e8f, cada: 1.5});

  // ---------- Stepped white volumes at the centre-right ----------
  caja(23.5, 30.2, HT, 11.5, 1.9, 19, 'liso', BL);
  caja(23.4, 30.3, 11.5, 11.62, 1.8, 19.1, 'liso', 0xb5b6b3);
  caja(30.2, 35.2, HT, 10.7, 2.7, 19, 'liso', BL);
  caja(30.2, 35.3, 10.7, 10.82, 2.6, 19.1, 'liso', 0xb5b6b3);
  ventana('frente', 31.6, 32.6, 9.0, 10.1, 2.7, {vidrio: VOS, marco: OSC});
  ventana('fondo', 25, 28.5, 8.8, 10.5, 19, {vidrio: VID, marco: OSC, nx: 3});
  // low grey sloping roof at the right end
  caja(35.2, 41, HT, 8.7, 3.4, 18, 'liso', BL2);
  cuad([35.2, 10.3, 3.2], [41.2, 8.7, 3.2], [41.2, 8.7, 18.2], [35.2, 10.3, 18.2], 'metal', CUB);
  cuad([35.2, 8.7, 3.4], [41, 8.7, 3.4], [41, 8.75, 3.4], [35.2, 10.3, 3.4], 'liso', GR);
  cuad([35.2, 8.7, 18], [41, 8.7, 18], [41, 8.75, 18], [35.2, 10.3, 18], 'liso', GR);

  // ---------- Stair / lift tower ----------
  caja(22.2, 26.9, 10.9, 14.6, 7, 12, 'concreto', GR);
  caja(26.9, 29.2, 11.5, 13.7, 7.4, 12, 'concreto', GR2);
  caja(22.05, 27.05, 14.6, 14.75, 6.85, 12.15, 'concreto', 0x7f807e);
  pano('frente', 24.5, 24.56, 11.0, 14.6, 6.98, 'liso', GR2);
  pano('izq', 9, 10, 11.02, 13.1, 22.18, 'metal', 0x606365);

  // ---------- Antennas ----------
  caja(23.9, 23.98, 14.75, 19.4, 8, 8.08, 'metal', 0x74777a);
  caja(22.5, 22.6, 14.75, 16.7, 7.4, 7.5, 'metal', 0x74777a);
  caja(22.1, 23.1, 16.2, 16.27, 7.41, 7.48, 'metal', 0x74777a);
  caja(22.3, 22.8, 15.7, 15.76, 7.41, 7.48, 'metal', 0x74777a);
  for (let i = 0; i < 2; i++) {
    const x = 25.4 + i * 1.1;
    caja(x, x + 0.1, 14.75, 17.0, 7.5, 7.6, 'metal', 0x6d7073);
    caja(x - 0.12, x + 0.22, 15.4, 16.9, 7.28, 7.5, 'liso', 0xc3c5c4);
    caja(x + 0.1, x + 0.35, 15.5, 16.1, 7.45, 7.65, 'liso', 0xa9acad);
  }
  caja(25.4, 26.6, 15.1, 15.17, 7.52, 7.58, 'metal', 0x6d7073);

  // ---------- Small rooftop equipment ----------
  caja(19.6, 20.5, 11.0, 12.7, 6, 6.9, 'liso', 0xb7b9b8);
  caja(10.2, 11.4, 11.0, 11.7, 6, 7.2, 'metal', 0xa5a8a9);
  caja(14.5, 15.3, 11.0, 11.6, 8, 9, 'metal', 0xa5a8a9);
  caja(33.4, 33.48, 10.82, 11.7, 4, 4.08, 'metal', 0x74777a);
  caja(33.1, 33.8, 11.3, 11.8, 3.9, 4.0, 'liso', 0xc8cac9);
  caja(6, 8, HT, 9.1, 32, 34, 'metal', 0x9da0a1);
  caja(10, 12.5, HT, 9.3, 42, 44, 'metal', 0x9da0a1);
}
