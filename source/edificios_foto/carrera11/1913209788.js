export const medidas = { ancho: 17.8, fondo: 85.2, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb7babb, GRIS2 = 0xa6a8a5, AZUL = 0x9cc3d6, JUNTA = 0x8b9092;
  const BANDA = 0xa8a59b, OSC = 0x2a2d30, VID = 0x36434a, VERDE = 0x1f8f74;
  const W = 17.65, ZB = 79.3, EAVE = 10.2, RID = 12.2, XM = 8.85;
  const XA = 7.3, XB = 9.9; // recessed central strip of the main facade

  // ---------- massing ----------
  caja(0.5, W, 0, EAVE, 0.7, ZB, 'concreto', GRIS2);
  caja(0, XA, 0, 6.2, 0, 0.7, 'liso', AZUL);
  caja(0, XA, 6.2, EAVE, 0, 0.7, 'liso', GRIS);
  caja(XB, W, 0, EAVE, 0, 0.7, 'concreto', GRIS2);
  caja(XA, XB, 9.0, EAVE, 0, 0.7, 'liso', GRIS);
  caja(0.15, 15.4, 0, 9.8, ZB, 82.7, 'concreto', GRIS2);
  caja(0.15, 3.3, 0, 9.8, 82.7, 85.0, 'concreto', GRIS2);
  techo(0.15, 15.4, ZB, 82.7, 9.82, 'concreto', 0x7d7f7d);
  techo(0.15, 3.3, 82.7, 85.0, 9.82, 'concreto', 0x7d7f7d);

  // ---------- gables and pitched roof ----------
  for (const z of [0, ZB]) {
    cuad([0, EAVE, z], [XM, EAVE, z], [XM, RID, z], [0, EAVE + 0.05, z], 'liso', GRIS);
    cuad([XM, EAVE, z], [W, EAVE, z], [W, EAVE + 0.05, z], [XM, RID, z], 'liso', GRIS);
  }
  cuad([0, EAVE + 0.05, 0], [XM, RID, 0], [XM, RID, ZB], [0, EAVE + 0.05, ZB], 'metal', 0x8d9496);
  cuad([XM, RID, 0], [W, EAVE + 0.05, 0], [W, EAVE + 0.05, ZB], [XM, RID, ZB], 'metal', 0x8d9496);
  caja(XM - 0.2, XM + 0.2, RID - 0.1, RID + 0.08, 0, ZB, 'metal', 0x7c8385);
  // dark flashing along the gable
  cuad([0, EAVE - 0.05, -0.03], [XM, RID - 0.1, -0.03], [XM, RID + 0.04, -0.03], [0, EAVE + 0.09, -0.03], 'metal', 0x5d6467);
  cuad([XM, RID - 0.1, -0.03], [W, EAVE - 0.05, -0.03], [W, EAVE + 0.09, -0.03], [XM, RID + 0.04, -0.03], 'metal', 0x5d6467);

  // ---------- main facade: panel joints ----------
  for (let y = 1.25; y < 10.3; y += 1.24) {
    const c = y < 6.1 ? 0x82adc2 : JUNTA;
    pano('frente', 0, XA, y, y + 0.03, -0.01, 'liso', c);
    pano('frente', XB, W, y, y + 0.03, -0.01, 'liso', JUNTA);
  }
  for (const x of [2.4, 4.85]) {
    pano('frente', x, x + 0.03, 0, 6.2, -0.01, 'liso', 0x82adc2);
    pano('frente', x, x + 0.03, 6.2, EAVE, -0.01, 'liso', JUNTA);
  }
  for (const x of [12.4, 14.95]) pano('frente', x, x + 0.03, 0, EAVE, -0.01, 'liso', JUNTA);
  pano('frente', 4.2, 13.4, 11.1, 11.13, -0.01, 'liso', JUNTA);
  // small louvre below the ridge
  pano('frente', 8.4, 9.2, 11.4, 11.65, -0.02, 'metal', 0x6d7375);

  // painted message on the blue wall
  const T = { fondo: AZUL, tinta: 0x2f78b0 };
  aviso('frente', 1.2, 6.7, 4.55, 5.35, -0.03, 'NO HABRA', T);
  aviso('frente', 1.4, 6.3, 3.65, 4.45, -0.03, 'PINTURA', T);
  aviso('frente', 1.7, 6.7, 2.7, 3.5, -0.03, 'QUE BORRE', T);
  aviso('frente', 1.0, 7.0, 1.65, 2.5, -0.03, 'SANGRE DE TU', T);
  aviso('frente', 1.0, 7.1, 0.35, 1.5, -0.03, 'MEMORIA', T);
  // street name plates
  caja(0.5, 1.5, 3.55, 3.8, -0.04, 0, 'metal', 0x25282b);
  caja(0.5, 1.5, 3.2, 3.45, -0.04, 0, 'metal', 0x3a3d40);

  // ---------- main facade: recessed central strip ----------
  ventana('frente', XA + 0.1, XB - 0.1, 0.4, 3.2, 0.7, { vidrio: VID, marco: OSC, nx: 3, ny: 2 });
  caja(XA, XB, 3.3, 4.95, 0.15, 0.7, 'liso', 0xd2cdc3);
  aviso('frente', XA + 0.1, XB - 0.1, 3.6, 4.8, 0.13, 'DEXTER', { fondo: 0xd2cdc3, tinta: 0xc23a30 });
  ventana('frente', XA + 0.1, XB - 0.1, 5.0, 6.0, 0.7, { vidrio: VID, marco: OSC, nx: 4 });
  caja(XA, XB, 6.0, 6.2, 0.25, 0.7, 'concreto', 0x77766f);
  ventana('frente', XA + 0.1, 8.65, 6.25, 7.2, 0.7, { vidrio: VID, marco: 0x55585a, nx: 2 });
  caja(8.7, XB, 6.2, 7.25, 0.4, 0.7, 'liso', 0xc3c7c8);
  caja(XA, XB, 7.25, 7.65, -0.15, 0.7, 'liso', 0x3c9a80);
  caja(XA, XB, 7.65, 8.8, 0.3, 0.7, 'liso', 0xd0d0cc);
  pano('frente', 7.5, 8.35, 7.8, 8.7, 0.28, 'liso', 0xb5483f);
  pano('frente', 7.7, 8.15, 7.95, 8.55, 0.26, 'liso', 0xe2ddd3);
  pano('frente', 8.8, 9.7, 8.65, 8.75, 0.28, 'liso', 0xb5483f);
  caja(XB - 0.12, XB, 5.0, 7.25, -0.05, 0.1, 'metal', 0x3c9a80);

  // ---------- main facade: mural on the right ----------
  pano('frente', XB + 0.1, W, 0, 3.6, -0.02, 'liso', 0x25434c);
  const disco = (cx, cy, r, p, col) => {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const q = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), p];
      cuad([cx, cy, p], q(i), q(i + 1), q(i + 2), 'liso', col);
    }
  };
  disco(12.9, 3.6, 1.3, -0.04, 0x1d2022);
  cuad([11.7, 3.5, -0.05], [12.6, 3.2, -0.05], [12.6, 3.7, -0.05], [11.8, 4.0, -0.05], 'liso', 0xb5372f);
  cuad([13.2, 3.2, -0.05], [14.1, 3.5, -0.05], [14.0, 4.0, -0.05], [13.2, 3.7, -0.05], 'liso', 0xb5372f);
  disco(12.9, 3.65, 0.48, -0.06, 0xc9c6bd);
  pano('frente', 12.5, 13.3, 3.95, 4.2, -0.07, 'liso', 0x1d2022);
  pano('frente', 12.65, 13.15, 3.3, 3.42, -0.07, 'liso', 0x1d2022);
  aviso('frente', 11.9, 17.3, 1.95, 2.75, -0.08, 'UNIVERSIDAD', { fondo: 0x25434c, tinta: 0xc9a43c });

  // ---------- forecourt wall and fence ----------
  const ZF = -1.4;
  caja(XA, W, 0, 1.15, ZF, ZF + 0.2, 'concreto', 0xc9cbc6);
  caja(XA, XA + 0.2, 0, 1.15, ZF + 0.2, 0, 'concreto', 0xc9cbc6);
  caja(W - 0.2, W, 0, 1.15, ZF + 0.2, 0, 'concreto', 0xc9cbc6);
  aviso('frente', 7.5, 9.2, 0.12, 1.05, ZF - 0.02, 'DZSY', { fondo: 0xb9c2b8, tinta: 0x24282a });
  aviso('frente', 9.3, 11.7, 0.1, 1.08, ZF - 0.02, 'LOCO', { fondo: 0x9cc7a6, tinta: 0x2f5d49 });
  aviso('frente', 11.8, 14.0, 0.1, 1.08, ZF - 0.02, 'LTA', { fondo: 0x8fbd9f, tinta: 0x2f5d49 });
  aviso('frente', 15.4, 17.4, 0.3, 0.85, ZF - 0.02, 'EXCUSAS', { fondo: 0xc9cbc6, tinta: 0x2b2b2b });
  caja(14.4, 15.1, 0, 1.95, ZF - 0.05, ZF + 0.4, 'concreto', 0xd2d3cf);
  caja(14.3, 15.2, 1.95, 2.1, ZF - 0.09, ZF + 0.45, 'concreto', 0xd2d3cf);
  aviso('frente', 14.45, 15.05, 1.45, 1.85, ZF - 0.07, 'SGK', { fondo: 0xd2d3cf, tinta: 0xc2342c });
  // green tarpaulin fixed behind the bars
  cuad([XA + 0.1, 1.1, ZF + 0.15], [12, 1.1, ZF + 0.15], [12, 2.2, ZF + 0.15], [XA + 0.1, 2.9, ZF + 0.15], 'liso', VERDE);
  cuad([12, 1.1, ZF + 0.15], [W - 0.1, 1.1, ZF + 0.15], [W - 0.1, 1.7, ZF + 0.15], [12, 2.2, ZF + 0.15], 'liso', VERDE);
  cuad([XA + 0.13, 1.1, ZF + 0.1], [XA + 0.13, 1.1, 0], [XA + 0.13, 2.9, 0], [XA + 0.13, 2.9, ZF + 0.1], 'liso', VERDE);
  for (let i = 0; i <= 7; i++) {
    const x = XA + 0.05 + i * (W - XA - 0.15) / 7;
    caja(x, x + 0.06, 1.1, 3.7, ZF + 0.05, ZF + 0.11, 'metal', OSC);
  }
  for (const y of [2.4, 3.65]) {
    caja(XA + 0.05, W - 0.04, y, y + 0.05, ZF + 0.05, ZF + 0.11, 'metal', OSC);
    caja(XA + 0.05, XA + 0.11, y, y + 0.05, ZF + 0.11, 0, 'metal', OSC);
    caja(W - 0.1, W - 0.04, y, y + 0.05, ZF + 0.11, 0, 'metal', OSC);
  }
  baranda('frente', XA + 0.1, W - 0.1, 1.15, ZF + 0.08, { alto: 1.0, color: OSC, cada: 0.3 });

  // ---------- long left facade: 3 storeys of strip windows ----------
  const N = 22, Z0 = 0.7, B = (ZB - Z0) / N, PUERTA = 8;
  caja(0.1, 0.5, 3.3, 4.55, Z0, ZB, 'concreto', BANDA);
  caja(0.1, 0.5, 6.4, 7.6, Z0, ZB, 'concreto', BANDA);
  caja(0, 0.5, 9.45, EAVE, Z0, ZB, 'concreto', 0xb3b1a8);
  caja(0.02, 0.1, 3.3, 3.42, Z0, ZB, 'concreto', 0x8b887f);
  caja(0.02, 0.1, 6.4, 6.52, Z0, ZB, 'concreto', 0x8b887f);
  const zp = Z0 + PUERTA * B;
  caja(0.25, 0.5, 0, 1.3, Z0, zp, 'concreto', 0x8f8a8c);
  caja(0.25, 0.5, 0, 1.3, zp + B, ZB, 'concreto', 0x8f8a8c);
  const GRAF = [0x75608f, 0xb9b4b8, 0x5d7391, 0xa5718c, 0x86907e];
  for (let i = 0; i < N; i++) {
    const a = Z0 + i * B, b = a + B;
    caja(0.18, 0.5, 0, 9.45, a, a + 0.28, 'concreto', 0x9b988f);
    if (i !== PUERTA) {
      ventana('izq', a + 0.33, b - 0.05, 1.33, 3.25, 0.5, { vidrio: 0x232b30, marco: OSC, nx: 2 });
      pano('izq', a + 0.35, b - 0.1, 0.15, 1.15, 0.235, 'liso', GRAF[(i * 3) % 5]);
      pano('izq', a + 0.7, b - 0.9, 0.35, 0.95, 0.22, 'liso', GRAF[(i * 3 + 2) % 5]);
    }
    ventana('izq', a + 0.33, b - 0.05, 4.6, 6.35, 0.5, { vidrio: VID, marco: OSC, nx: 3, ny: 2 });
    ventana('izq', a + 0.33, b - 0.05, 7.65, 9.4, 0.5, { vidrio: VID, marco: OSC, nx: 3, ny: 2 });
  }
  // entrance
  ventana('izq', zp + 0.35, zp + B - 0.1, 0.05, 2.75, 0.5, { vidrio: 0x232b30, marco: 0x17191b, nx: 4 });
  caja(0.05, 0.5, 2.8, 3.3, zp, zp + B + 0.28, 'liso', 0x17191b);
  caja(0.08, 0.5, 0, 2.8, zp, zp + 0.3, 'liso', 0x17191b);
  caja(0.08, 0.5, 0, 2.8, zp + B, zp + B + 0.3, 'liso', 0x17191b);
  // downpipe beside the end wall
  caja(0.02, 0.12, 0, 9.45, 0.7, 0.82, 'metal', 0x6f7476);

  // ---------- right side (inferred): party wall with high windows ----------
  for (let i = 0; i < 11; i++) {
    const a = 4 + i * 6.8;
    for (const y of [4.7, 7.8])
      ventana('der', a, a + 3.2, y, y + 1.4, W, { vidrio: VID, marco: OSC, nx: 3, saliente: 0.05 });
  }
  for (const y of [3.3, 6.4])
    pano('der', 0, ZB, y, y + 0.15, W + 0.01, 'concreto', 0x8f918e);

  // ---------- back (inferred) ----------
  rejilla(3.9, 15.0, 0.8, 9.6, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.3, 82.7, { vidrio: VID, marco: OSC, nx: 3 });
  }, { margenX: 0.3, margenY: 0.2 });
  for (const y of [1.4, 4.7, 7.8])
    ventana('fondo', 0.9, 2.6, y, y + 1.3, 85.0, { vidrio: VID, marco: OSC, nx: 2 });
}
