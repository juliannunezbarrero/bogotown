export const medidas = { ancho: 13.8, fondo: 28.5, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.8, D = 28.5, H = 9.6;
  const PIEDRA = 0xa8a49b, BLANCO = 0xeeeff0, JUNTA = 0xbfc3c7, NARANJA = 0xee6a35, JNAR = 0xc9542a;
  const AZUL = 0x1b2672, MARCO = 0xd9dcde, VID = 0x3d4850, VIDC = 0x56636a, OSC = 0x2b3237, GRIS = 0x8d9092;
  const YB = 5.65, YT = 9.4, S3 = 7.0, C3 = 8.12, S2 = 4.25, C2 = 5.38;

  // ---------- Main volumes ----------
  caja(0, 12.4, 0, 8.9, 0.4, D, 'concreto', PIEDRA);
  techo(0.2, 12.4, 0.4, D - 0.2, 8.92, 'concreto', 0x85868a);
  // stone piers
  caja(0, 1.45, 0, H, 0, 2.2, 'concreto', PIEDRA);
  caja(11.3, W, 0, H, 0, 4, 'concreto', PIEDRA);
  caja(10.6, W, 0, H, 24.5, D, 'concreto', PIEDRA);
  // party wall and rear parapets
  caja(0, 0.2, 8.8, H, 2.2, D, 'concreto', PIEDRA);
  caja(0.2, 10.6, 8.8, 9.4, D - 0.2, D, 'concreto', PIEDRA);
  // metal copings
  caja(0, 1.45, H - 0.06, H, -0.03, 2.2, 'metal', 0x77736c);
  caja(11.3, W + 0.03, H - 0.06, H, -0.03, 4, 'metal', 0x77736c);

  // recessed white walls above the shopfront
  caja(1.45, 11.3, 2.3, YB, 0.08, 0.42, 'liso', BLANCO);
  caja(12.38, 12.72, 2.3, YB, 4, 24.5, 'liso', BLANCO);
  cuad([1.45, 2.3, 0.08], [11.3, 2.3, 0.08], [11.3, 2.3, 0.4], [1.45, 2.3, 0.4], 'liso', 0xc9cbcc);
  cuad([12.4, 2.3, 4], [12.72, 2.3, 4], [12.72, 2.3, 24.5], [12.4, 2.3, 24.5], 'liso', 0xc9cbcc);

  // projecting white boxes (third storey)
  const BX0 = 1.3, BX1 = 11.45, BZ = -1.0;
  caja(BX0, BX1, YB, YT, BZ, 0.45, 'liso', BLANCO);
  cuad([BX0, YB, BZ], [BX1, YB, BZ], [BX1, YB, 0.4], [BX0, YB, 0.4], 'liso', 0xd2d4d5);
  const QX = 13.72, QZ0 = 4, QZ1 = 24.5;
  caja(12.35, QX, YB, YT, QZ0, QZ1, 'liso', BLANCO);
  cuad([12.4, YB, QZ0], [QX, YB, QZ0], [QX, YB, QZ1], [12.4, YB, QZ1], 'liso', 0xd2d4d5);

  // soffit downlights
  for (let i = 0; i < 7; i++) {
    const x = 2.3 + i * 1.36;
    cuad([x, YB - 0.012, -0.6], [x + 0.14, YB - 0.012, -0.6], [x + 0.14, YB - 0.012, -0.46], [x, YB - 0.012, -0.46], 'metal', 0x55585a);
  }
  for (let i = 0; i < 9; i++) {
    const z = 5.2 + i * 2.25;
    cuad([13.2, YB - 0.012, z], [13.34, YB - 0.012, z], [13.34, YB - 0.012, z + 0.14], [13.2, YB - 0.012, z + 0.14], 'metal', 0x55585a);
  }

  const vj = (c, a, y0, y1, p, col) => pano(c, a - 0.012, a + 0.012, y0, y1, p, 'liso', col);
  const hj = (c, a0, a1, y, p, col) => pano(c, a0, a1, y - 0.012, y + 0.012, p, 'liso', col);

  // ---------- Main facade: windows and panel joints ----------
  const WX = 2.65, PASO = 2.15, AN = 1.08;
  for (let k = 0; k < 8; k++) {
    const x = WX + k * PASO / 2;
    vj('frente', x, YB, YT, BZ - 0.008, JUNTA);
    vj('frente', x, 3.6, YB, 0.072, JUNTA);
  }
  hj('frente', BX0, BX1, C3, BZ - 0.008, JUNTA);
  hj('frente', BX0, BX1, S3, BZ - 0.008, JUNTA);
  hj('frente', 1.45, 11.3, S2, 0.072, JUNTA);
  hj('izq', BZ, 0, C3, BX0 - 0.008, JUNTA);
  hj('izq', BZ, 0, S3, BX0 - 0.008, JUNTA);
  hj('der', BZ, 0, C3, BX1 + 0.008, JUNTA);
  hj('der', BZ, 0, S3, BX1 + 0.008, JUNTA);

  const ventFrente = (x, y0, y1, p, vid, abierta, persiana) => {
    ventana('frente', x, x + AN, y0, y1, p, { vidrio: vid, marco: MARCO, grosor: 0.045, saliente: 0.05 });
    // narrow casement on the left
    caja(x + 0.24, x + 0.29, y0, y1, p - 0.06, p + 0.02, 'metal', MARCO);
    if (persiana > 0) pano('frente', x + 0.3, x + AN - 0.05, y1 - 0.05 - persiana, y1 - 0.05, p - 0.03, 'liso', 0xc3c8c8);
    if (abierta) {
      cuad([x + 0.02, y0 + 0.03, p - 0.04], [x - 0.05, y0 + 0.03, p - 0.27], [x - 0.05, y1 - 0.03, p - 0.27], [x + 0.02, y1 - 0.03, p - 0.04], 'vidrio', 0x8b989e);
      caja(x - 0.07, x - 0.03, y0 + 0.02, y1 - 0.02, p - 0.29, p - 0.25, 'metal', MARCO);
      caja(x - 0.05, x + 0.02, y0 + 0.01, y0 + 0.05, p - 0.27, p, 'metal', MARCO);
      caja(x - 0.05, x + 0.02, y1 - 0.05, y1 - 0.01, p - 0.27, p, 'metal', MARCO);
    }
  };
  const per3 = [0, 0.12, 0.3, 0.98], per2 = [0, 0.1, 0.16, 0.5];
  for (let i = 0; i < 4; i++) {
    const x = WX + i * PASO;
    ventFrente(x, S3, C3, BZ, i === 3 ? 0x8a9599 : VID, i === 0, per3[i]);
    ventFrente(x, S2, C2, 0.08, VID, i >= 2, per2[i]);
  }

  // ---------- Main facade: sign band ----------
  const SX0 = 1.68, SXM = 4.88, SX1 = 11.2, SY0 = 2.62, SY1 = 3.6, SZ = -0.08;
  caja(SX0, SXM, SY0, SY1, SZ, 0.1, 'liso', 0xe9ebec);
  caja(SXM, SX1, SY0, SY1, SZ, 0.1, 'liso', NARANJA);
  cuad([SX0, SY0, SZ], [SX1, SY0, SZ], [SX1, SY0, 0.08], [SX0, SY0, 0.08], 'liso', 0xb9bbbc);
  hj('frente', SX0, SXM, 3.11, SZ - 0.008, JUNTA);
  hj('frente', SXM, SX1, 3.11, SZ - 0.008, JNAR);
  for (let i = 1; i < 5; i++) vj('frente', SX0 + i * 0.64, SY0, SY1, SZ - 0.008, JUNTA);
  for (let i = 1; i < 10; i++) vj('frente', SXM + i * 0.632, SY0, SY1, SZ - 0.008, JNAR);
  // ledge above the shopfront
  caja(1.45, 11.3, 2.3, 2.5, -0.04, 0.1, 'liso', 0xf4f5f5);
  // projecting logo
  caja(6.98, 7.7, 2.7, 3.47, -0.2, SZ + 0.01, 'liso', AZUL);
  aviso('frente', 7.0, 7.68, 2.73, 3.44, -0.212, 'Itaú', { fondo: AZUL, tinta: 0xffe98a });

  // ---------- Main facade: recessed shopfront ----------
  const GP = 0.38;
  caja(1.45, 11.3, 0, 0.14, 0.12, 0.42, 'concreto', 0xd4d5d3);
  ventana('frente', 1.45, 4.25, 0.14, 2.3, GP, { vidrio: OSC, marco: 0x9aa1a4, grosor: 0.035, saliente: 0.04, nx: 3, ny: 1 });
  ventana('frente', 4.62, 10.5, 0.14, 2.3, GP, { vidrio: VIDC, marco: 0x9aa1a4, grosor: 0.035, saliente: 0.04, nx: 6, ny: 1 });
  ventana('frente', 10.5, 11.3, 0.14, 2.3, GP, { vidrio: 0x20262a, marco: 0xb9bfc1, grosor: 0.07, saliente: 0.06 });
  caja(10.62, 10.66, 0.9, 1.4, 0.27, 0.36, 'metal', 0xd0d4d6);
  caja(4.25, 4.62, 0, 2.3, 0.1, 0.42, 'liso', BLANCO);
  // safety dots on the glass
  for (let i = 0; i < 40; i++) {
    const x = 1.65 + i * 0.22;
    if (x > 4.1 && x < 4.75) continue;
    pano('frente', x, x + 0.08, 1.36, 1.44, 0.325, 'liso', 0xd5dadc);
  }
  // street name plate on the corner pier
  caja(11.85, 12.55, 3.12, 3.36, -0.03, 0.01, 'metal', 0x1f5a48);
  aviso('frente', 11.86, 12.54, 3.13, 3.35, -0.04, 'Carrera 15', { fondo: 0x1f5a48, tinta: 0xffffff });

  // ---------- Right side facade (side street) ----------
  const ZW = 5.65, ZP = 3.1, ZA = 1.7;
  hj('der', QZ0, QZ1, C3, QX + 0.008, JUNTA);
  hj('der', QZ0, QZ1, S3, QX + 0.008, JUNTA);
  hj('der', QZ0, QZ1, S2, 12.728, JUNTA);
  hj('frente', W, QX, C3, QZ0 - 0.008, JUNTA);
  hj('frente', W, QX, S3, QZ0 - 0.008, JUNTA);
  for (let i = 0; i < 6; i++) {
    const z = ZW + i * ZP;
    for (const s of [z, z + ZA]) {
      vj('der', s, YB, YT, QX + 0.008, JUNTA);
      vj('der', s, 3.6, YB, 12.728, JUNTA);
    }
    ventana('der', z, z + ZA, S3, C3, QX, { vidrio: VID, marco: MARCO, grosor: 0.045, saliente: 0.05 });
    caja(QX - 0.02, QX + 0.06, S3, C3, z + 0.4, z + 0.45, 'metal', MARCO);
    ventana('der', z, z + ZA, S2, C2, 12.72, { vidrio: VID, marco: MARCO, grosor: 0.045, saliente: 0.05 });
    caja(12.7, 12.78, S2, C2, z + 0.4, z + 0.45, 'metal', MARCO);
    const b = [0.15, 0.95, 0.3, 0.12, 0.2, 0.5][i];
    pano('der', z + 0.47, z + ZA - 0.05, C2 - 0.05 - b, C2 - 0.05, 12.755, 'liso', 0xb9bebd);
    if (i % 2 === 0) pano('der', z + 0.47, z + ZA - 0.05, C3 - 0.25, C3 - 0.05, QX + 0.035, 'liso', 0xb9bebd);
  }

  // side sign band: orange towards the corner, white towards the back
  const LX = 12.88, ZM = 15.2;
  caja(12.7, LX, SY0, SY1, 4.1, ZM, 'liso', NARANJA);
  caja(12.7, LX, SY0, SY1, ZM, 24.3, 'liso', 0xe9ebec);
  cuad([12.7, SY0, 4.1], [LX, SY0, 4.1], [LX, SY0, 24.3], [12.7, SY0, 24.3], 'liso', 0xb9bbbc);
  hj('der', 4.1, ZM, 3.11, LX + 0.008, JNAR);
  hj('der', ZM, 24.3, 3.11, LX + 0.008, JUNTA);
  for (let i = 1; i < 12; i++) vj('der', 4.1 + i * 0.925, SY0, SY1, LX + 0.008, JNAR);
  for (let i = 1; i < 10; i++) vj('der', ZM + i * 0.91, SY0, SY1, LX + 0.008, JUNTA);
  caja(12.7, 12.84, 2.3, 2.5, 4, 24.5, 'liso', 0xf4f5f5);
  caja(LX - 0.01, 13.0, 2.7, 3.47, 11.8, 12.6, 'liso', AZUL);
  aviso('der', 11.83, 12.57, 2.73, 3.44, 13.012, 'Itaú', { fondo: AZUL, tinta: 0xffe98a });

  // side shopfront
  caja(12.38, 12.7, 0, 0.14, 4, 24.5, 'concreto', 0xd4d5d3);
  ventana('der', 4, 14.9, 0.14, 2.3, 12.42, { vidrio: OSC, marco: 0x9aa1a4, grosor: 0.04, saliente: 0.04, nx: 9, ny: 1 });
  caja(12.38, 12.84, 0, SY0, 14.9, 15.4, 'liso', NARANJA);
  ventana('der', 15.4, 17.4, 0.14, 2.3, 12.42, { vidrio: 0x20262a, marco: 0xb9bfc1, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1 });
  ventana('der', 17.4, 24.5, 0.14, 2.3, 12.42, { vidrio: VIDC, marco: 0x9aa1a4, grosor: 0.04, saliente: 0.04, nx: 6, ny: 1 });
  for (let i = 0; i < 48; i++) {
    const z = 4.2 + i * 0.42;
    if (z > 14.7 && z < 15.5) continue;
    pano('der', z, z + 0.1, 1.36, 1.44, 12.475, 'liso', 0xd5dadc);
  }

  // ---------- Back (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y = 1.1 + f * 3.05;
    for (let i = 0; i < 3; i++) {
      if (f === 0 && i === 0) continue;
      const x = 1.6 + i * 3;
      ventana('fondo', x, x + 1.5, y, y + 1.15, D - 0.07, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.06, nx: 2, ny: 1 });
      pano('fondo', x, x + 1.5, y, y + 1.15, D + 0 - 0.001, 'vidrio', VID);
    }
  }
  pano('fondo', 1.7, 2.7, 0, 2.2, D - 0.001, 'metal', 0x6d7275);

  // ---------- Roof equipment, hidden below the parapet ----------
  caja(4.2, 5.4, 8.88, 9.45, 12, 13, 'metal', 0xb8bcbd);
  caja(6.2, 7.4, 8.88, 9.45, 12, 13, 'metal', 0xb8bcbd);
  caja(3.2, 5.2, 8.88, 9.3, 18, 20.5, 'liso', GRIS);
  techo(3.35, 5.05, 18.15, 20.35, 9.31, 'vidrio', 0x7f9099);
}
