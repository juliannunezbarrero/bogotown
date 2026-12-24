export const medidas = { ancho: 16.0, fondo: 18.6, alto: 15.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16, D = 18.6, H = 15, R = 13.9;
  const NEGRO = 0x373a40, HOYO = 0x15171a, JUNTA = 0x50545b, LADO = 0x3a3c41, MURO = 0x77766f;
  const GX0 = 0.75, GX1 = 5.0, GY = 12.85;           // tall glazed opening
  const VX0 = 6.6, VX1 = 13.2, VY0 = 0.5, VY1 = 2.7; // display window

  // ---------- Massing ----------
  caja(0, W, 0, R, 0.3, D, 'liso', LADO);
  // perforated metal skin, wrapped around the openings
  caja(0, GX0, 0, H, 0, 0.3, 'liso', NEGRO);
  caja(GX0, GX1, GY, H, 0, 0.3, 'liso', NEGRO);
  caja(GX1, VX0, 0, H, 0, 0.3, 'liso', NEGRO);
  caja(VX0, VX1, 0, VY0, 0, 0.3, 'liso', NEGRO);
  caja(VX0, VX1, VY1, H, 0, 0.3, 'liso', NEGRO);
  caja(VX1, W, 0, H, 0, 0.3, 'liso', NEGRO);
  caja(VX0, VX1, VY0, VY1, 0.12, 0.3, 'liso', 0x17201c);

  // ---------- Parapets and roof ----------
  caja(0, 0.2, R, H - 0.06, 0.3, D, 'liso', LADO);
  caja(W - 0.2, W, R, H - 0.06, 0.3, D, 'liso', LADO);
  caja(0.2, W - 0.2, R, H - 0.06, D - 0.2, D, 'concreto', MURO);
  techo(0.2, W - 0.2, 0.3, D - 0.2, R + 0.015, 'concreto', 0x85857f);
  caja(0, W, H - 0.1, H, -0.06, 0.34, 'metal', 0x292b30);
  caja(0, 0.24, H - 0.07, H, 0.34, D, 'metal', 0x303238);
  caja(W - 0.24, W, H - 0.07, H, 0.34, D, 'metal', 0x303238);
  caja(0.24, W - 0.24, H - 0.07, H, D - 0.24, D, 'metal', 0x303238);
  // roof plant, hidden from the street by the parapet
  caja(10.8, 14.2, R, 14.85, 12.6, 16.4, 'concreto', 0x8b8a84);
  for (let i = 0; i < 3; i++) {
    const x = 2.2 + i * 2.6;
    caja(x, x + 1.6, R, 14.75, 13.2, 14.6, 'metal', 0xa5a8a9);
    pano('frente', x + 0.15, x + 1.45, R + 0.15, 14.6, 13.18, 'liso', 0x4b4e50);
  }
  caja(3, 6, R, R + 0.3, 6, 8.4, 'metal', 0x8f9496);
  techo(3.12, 5.88, 6.12, 8.28, R + 0.32, 'vidrio', 0x7f959e);

  // ---------- Tall glazing ----------
  const filas = [2.6, 4.8, 6.8, 9.1, 11.1, GY];
  const tonos = [0x46545a, 0x748389, 0x8b9ba2, 0x9caab0, 0xa8b5ba];
  for (let j = 0; j < 5; j++) {
    ventana('frente', GX0, GX1, filas[j], filas[j + 1], 0.3,
      { vidrio: tonos[j], marco: 0x68747a, grosor: 0.035, saliente: 0.05, nx: 4, ny: 1 });
  }
  // floor slabs seen as pale bands
  const losas = [[4.8, 0.2, 0x30363a], [6.8, 0.12, 0xb9c1c3], [9.1, 0.17, 0xc3cacc], [11.1, 0.1, 0xb4bdc0]];
  for (const [y, h, c] of losas) caja(GX0, GX1, y - h / 2, y + h / 2, 0.23, 0.3, 'liso', c);
  // spider fittings
  const paso = (GX1 - GX0) / 4;
  for (let j = 0; j < 5; j++) for (let i = 1; i < 4; i++) {
    const x = GX0 + i * paso, y = filas[j];
    caja(x - 0.1, x + 0.1, y - 0.025, y + 0.025, 0.19, 0.3, 'metal', 0xd0d4d5);
    caja(x - 0.025, x + 0.025, y - 0.1, y + 0.1, 0.19, 0.3, 'metal', 0xd0d4d5);
  }

  // ---------- Entrance ----------
  const puertas = [[GX0, 1.75], [1.75, 2.8], [2.8, 3.85], [3.85, GX1]];
  for (const [a, b] of puertas) {
    ventana('frente', a, b, 0.04, 2.56, 0.3,
      { vidrio: 0x3b4242, marco: 0x8d9799, grosor: 0.04, saliente: 0.05 });
  }
  caja(GX0, GX1, 2.54, 2.64, 0.2, 0.3, 'metal', 0xb9c4c4);
  caja(GX0, GX1, 0, 0.06, 0.04, 0.3, 'metal', 0x6d7070);
  for (const x of [1.63, 2.68, 2.92, 3.97]) {
    caja(x - 0.025, x + 0.025, 0.65, 1.65, 0.17, 0.21, 'metal', 0xe4e7e7);
    for (const y of [0.75, 1.5]) caja(x - 0.02, x + 0.02, y, y + 0.05, 0.2, 0.3, 'metal', 0xe4e7e7);
  }

  // ---------- Display window ----------
  ventana('frente', VX0, VX1, VY0, VY1, 0.12,
    { vidrio: 0x2c6b48, marco: 0x141816, grosor: 0.06, saliente: 0.05 });
  const pz = 0.1;
  pano('frente', 8.5, 11.3, 0.57, 2.63, pz, 'vidrio', 0x3f9c63);
  // footballer poster: arms, striped shirt, shorts, legs
  const cp = (pts, z, c) => cuad([pts[0], pts[1], z], [pts[2], pts[3], z], [pts[4], pts[5], z], [pts[6], pts[7], z], 'liso', c);
  cp([9.4, 2.35, 9.4, 1.95, 8.95, 1.72, 8.85, 1.92], 0.088, 0x9b6a4c);
  cp([10.5, 2.35, 10.5, 1.95, 10.8, 1.62, 10.98, 1.8], 0.088, 0x9b6a4c);
  cp([9.4, 2.6, 9.4, 2.12, 9.12, 1.98, 9.08, 2.2], 0.082, 0xe6e9e2);
  cp([10.5, 2.6, 10.5, 2.12, 10.78, 1.95, 10.84, 2.18], 0.082, 0xe6e9e2);
  pano('frente', 9.4, 10.5, 1.3, 2.62, 0.08, 'liso', 0xe9ece5);
  for (let i = 0; i < 5; i++) pano('frente', 9.46 + i * 0.22, 9.57 + i * 0.22, 1.3, 2.27, 0.074, 'liso', 0x1f7a48);
  aviso('frente', 9.55, 10.35, 2.3, 2.52, 0.07, 'betsson', { fondo: 0xe9ece5, tinta: 0x1b3b2a });
  pano('frente', 9.42, 10.48, 0.98, 1.3, 0.08, 'liso', 0x15231c);
  cp([9.45, 0.98, 9.88, 0.98, 9.65, 0.57, 9.3, 0.57], 0.082, 0x1b2a22);
  cp([10.03, 0.98, 10.46, 0.98, 10.6, 0.57, 10.25, 0.57], 0.082, 0x1b2a22);
  aviso('frente', 7.0, 7.65, 1.5, 1.68, pz, 'ATLÉTICO NACIONAL', { fondo: 0x24503a, tinta: 0xffffff });
  aviso('frente', 12.05, 12.6, 1.5, 1.68, pz, 'HOME KIT 2025', { fondo: 0x24503a, tinta: 0xffffff });
  caja(VX0 - 0.05, VX1 + 0.05, VY0 - 0.06, VY0, -0.04, 0.12, 'metal', 0x4b4f54);

  // ---------- Panel joints ----------
  for (const y of [2.72, 4.8, 6.8, 9.1, 11.1, 13.1]) {
    if (y > GY) pano('frente', 0, W, y, y + 0.02, -0.01, 'liso', JUNTA);
    else {
      pano('frente', 0, GX0, y, y + 0.02, -0.01, 'liso', JUNTA);
      pano('frente', GX1, W, y, y + 0.02, -0.01, 'liso', JUNTA);
    }
  }
  for (let i = 0; i < 11; i++) {
    const x = 5.55 + i * 0.95;
    const sobreVitrina = x > VX0 && x < VX1;
    pano('frente', x, x + 0.018, sobreVitrina ? VY1 + 0.05 : 0, H - 0.1, -0.008, 'liso', 0x24262a);
  }

  // ---------- Perforations ----------
  const hoyo = (x, y, s) => pano('frente', x - s, x + s, y - s, y + s, -0.012, 'liso', HOYO);
  // vertical dotted lines over the main panel field
  for (let i = 0; i < 21; i++) {
    const x = 5.8 + i * 0.475;
    for (let k = 0; k < 47; k++) {
      const y = 0.3 + k * 0.31;
      if (x > VX0 - 0.1 && x < VX1 + 0.1 && y < VY1 + 0.12) continue;
      if (x > 14.8 && y < 2.8) continue;
      hoyo(x, y, 0.03);
    }
  }
  // denser borders around the tall glazing
  for (let k = 0; k < 66; k++) {
    const y = 0.2 + k * 0.22;
    for (let i = 0; i < 3; i++) hoyo(0.17 + i * 0.2, y, 0.034);
    for (let i = 0; i < 2; i++) hoyo(5.14 + i * 0.2, y, 0.034);
  }
  for (let i = 0; i < 20; i++) for (let j = 0; j < 2; j++) hoyo(0.85 + i * 0.215, 12.98 + j * 0.24, 0.034);
  // strip below the display window
  for (let i = 0; i < 30; i++) hoyo(6.7 + i * 0.22, 0.2, 0.034);

  // ---------- Perforated service door, right end ----------
  const mz = -0.014;
  pano('frente', 14.86, 14.89, 0, 2.7, mz, 'liso', 0x0f1012);
  pano('frente', 15.9, 15.93, 0, 2.7, mz, 'liso', 0x0f1012);
  pano('frente', 14.86, 15.93, 2.67, 2.7, mz, 'liso', 0x0f1012);
  rejilla(14.93, 15.87, 0.1, 2.0, 7, 14, (a0, a1, y0, y1) => {
    hoyo((a0 + a1) / 2, (y0 + y1) / 2, 0.036);
  }, { margenX: 0, margenY: 0 });
  caja(15.05, 15.75, 2.15, 2.5, -0.03, 0, 'metal', 0x25272b);
  for (let i = 0; i < 4; i++) pano('frente', 15.1, 15.7, 2.2 + i * 0.075, 2.23 + i * 0.075, -0.04, 'liso', 0x484c52);
  caja(14.96, 15.0, 1.0, 1.2, -0.06, 0, 'metal', 0xb8bcbe);

  // ---------- Swoosh, raised logo ----------
  const SX = 9.0, SY = 7.5, SW = 2.75, SH = 1.02, ZF = -0.13, BL = 0xe9eaea;
  const dentro = [[0.150, 0.97], [0.103, 0.75], [0.088, 0.55], [0.105, 0.42], [0.16, 0.365], [0.23, 0.36], [0.34, 0.41], [0.55, 0.57], [0.78, 0.79], [1.0, 1.0]];
  const fuera = [[0.140, 0.98], [0.065, 0.74], [0.010, 0.45], [0.0, 0.20], [0.035, 0.06], [0.10, 0.0], [0.20, 0.03], [0.42, 0.25], [0.72, 0.64], [1.0, 0.98]];
  const P = (q, z) => [SX + q[0] * SW, SY + q[1] * SH, z];
  for (let i = 0; i < dentro.length - 1; i++) {
    const a = dentro[i], b = dentro[i + 1], c = fuera[i + 1], d = fuera[i];
    cuad(P(a, ZF), P(b, ZF), P(c, ZF), P(d, ZF), 'liso', BL);
    cuad(P(a, ZF), P(b, ZF), P(b, 0), P(a, 0), 'liso', 0xa9abad);
    cuad(P(d, ZF), P(c, ZF), P(c, 0), P(d, 0), 'liso', 0xa9abad);
  }

  // ---------- Party walls: blank, panel joints only ----------
  for (const y of [2.72, 4.8, 6.8, 9.1, 11.1, 13.1]) {
    pano('izq', 0.3, D, y, y + 0.03, -0.006, 'liso', 0x2a2c30);
    pano('der', 0.3, D, y, y + 0.03, W + 0.006, 'liso', 0x2a2c30);
  }

  // ---------- Back facade (inferred) ----------
  pano('fondo', 0, W, 0, H - 0.08, D + 0.006, 'concreto', MURO);
  for (const y of [4.7, 9.0]) pano('fondo', 0, W, y, y + 0.1, D + 0.012, 'liso', 0x5f5f5a);
  rejilla(1.2, 14.8, 5.4, 13.2, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.5, y0 + 2.1, D,
      { vidrio: 0x5d6d74, marco: 0x2d3034, nx: 3, ny: 1 });
  }, { margenX: 0.6, margenY: 0.2 });
  pano('fondo', 2, 4.6, 0, 2.9, D + 0.02, 'metal', 0x54585c);
  for (let i = 1; i < 9; i++) pano('fondo', 2, 4.6, i * 0.32, i * 0.32 + 0.03, D + 0.028, 'liso', 0x3a3d40);
  pano('fondo', 11.5, 12.5, 0, 2.2, D + 0.02, 'metal', 0x43474b);
}
