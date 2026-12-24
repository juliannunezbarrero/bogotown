export const medidas = { ancho: 56, fondo: 43.9, alto: 58 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe8eae9, JUNTA = 0xbfc2c1, PIEDRA = 0xb9b7b0, PIEDRA2 = 0xcfcfca;
  const JP = 0x96958f, VID = 0x2b3743, MARCO = 0x22262a, SOF = 0x2b2d2f, OSC = 0x1c2126;
  const XI = 0.12, XB = 2.9, XS = 5.3, XD = 55.65, ZF = 17.9;
  const SOFY = 12.2, Y0 = 13.2, V0 = 14.6, HV = 1.75, P = 3.75, N = 9, YT = 48;

  // ---------- Tower: dark core, white bands, ribbon windows ----------
  caja(XS, XD - 0.2, Y0, YT - 0.2, 0.25, ZF - 0.25, 'liso', OSC);
  caja(XS, XD, Y0, V0, 0, ZF, 'liso', BLANCO);
  for (let i = 0; i < N; i++) {
    const a = V0 + i * P + HV;
    const b = i === N - 1 ? YT : V0 + (i + 1) * P;
    caja(XS, XD, a, b, 0, ZF, 'liso', BLANCO);
    // underside of each band
    cuad([XS, a, 0], [XD, a, 0], [XD, a, 0.26], [XS, a, 0.26], 'liso', 0xa9adae);
    cuad([XD - 0.21, a, 0], [XD, a, 0], [XD, a, ZF], [XD - 0.21, a, ZF], 'liso', 0xa9adae);
  }
  const NF = 33, NL = 12;
  const mf = (XD - 0.15 - XS) / NF, ml = (ZF - 0.4) / NL;
  for (let i = 0; i < N; i++) {
    const y0 = V0 + i * P, y1 = y0 + HV;
    pano('frente', XS, XD - 0.15, y0, y1, 0.2, 'vidrio', VID);
    pano('der', 0.2, ZF - 0.2, y0, y1, XD - 0.15, 'vidrio', VID);
    pano('fondo', XS, XD - 0.15, y0, y1, ZF - 0.2, 'vidrio', VID);
    for (let k = 0; k <= NF; k++) {
      const x = XS + k * mf;
      const xa = Math.max(XS, x - 0.035);
      caja(xa, xa + 0.07, y0, y1, 0.11, 0.22, 'metal', MARCO);
      pano('fondo', xa, xa + 0.07, y0, y1, ZF - 0.17, 'metal', MARCO);
    }
    for (let k = 0; k <= NL; k++) {
      const z = 0.2 + k * ml;
      caja(XD - 0.17, XD - 0.07, y0, y1, z - 0.035, z + 0.035, 'metal', MARCO);
    }
  }
  // panel joints on the white bands
  for (let i = 0; i <= N; i++) {
    const a = i === 0 ? Y0 : V0 + (i - 1) * P + HV;
    const b = i === N ? YT : V0 + i * P;
    for (let k = 2; k < NF; k += 2) {
      const x = XS + k * mf;
      if (i === N && x < 11.2) continue;
      pano('frente', x - 0.015, x + 0.015, a, b, -0.012, 'liso', JUNTA);
    }
    for (let k = 2; k < NL; k += 2) {
      const z = 0.2 + k * ml;
      pano('der', z - 0.015, z + 0.015, a, b, XD + 0.012, 'liso', JUNTA);
    }
  }

  // ---------- Bevelled lower edge and soffit ----------
  const C = 0.9, BIS = 0xc9cac6;
  cuad([XS, Y0, 0], [XD, Y0, 0], [XD - C, SOFY, C], [XS, SOFY, C], 'liso', BIS);
  cuad([XD, Y0, 0], [XD, Y0, ZF], [XD - C, SOFY, ZF - C], [XD - C, SOFY, C], 'liso', BIS);
  cuad([XS, Y0, ZF], [XD, Y0, ZF], [XD - C, SOFY, ZF - C], [XS, SOFY, ZF - C], 'liso', BIS);
  cuad([XS, Y0, 0], [XS, SOFY, C], [XS, Y0, C], [XS, Y0, C / 2], 'liso', BIS);
  cuad([XS, SOFY, C], [XD - C, SOFY, C], [XD - C, SOFY, ZF - C], [XS, SOFY, ZF - C], 'metal', SOF);
  for (let k = 1; k < 17; k++) {
    const x = XS + k * 2 * mf, t = k / 16.5;
    const xb = XS + t * (XD - C - XS);
    cuad([x - 0.015, Y0, -0.01], [x + 0.015, Y0, -0.01], [xb + 0.015, SOFY, C - 0.01], [xb - 0.015, SOFY, C - 0.01], 'liso', 0x9fa19e);
  }
  // recessed ceiling lights
  for (let k = 0; k < 12; k++) {
    const x = 8 + k * 3.88;
    for (let j = 0; j < 4; j++) {
      const z = 3.1 + j * 3.7;
      if (x < 37 && j > 0) continue;
      cuad([x, SOFY - 0.02, z], [x + 1.1, SOFY - 0.02, z], [x + 1.1, SOFY - 0.02, z + 0.3], [x, SOFY - 0.02, z + 0.3], 'liso', 0xf3f1e4);
    }
  }

  // ---------- Left stone blade, vertical glass strip, raised header ----------
  caja(XI, XB, 0, 50, 0, ZF, 'concreto', PIEDRA2);
  caja(XB, XS, 0, 46.45, 1.05, ZF, 'liso', OSC);
  pano('frente', XB, XS, 0, 46.4, 1.0, 'vidrio', VID);
  pano('fondo', XB, XS, 7.5, 46.4, ZF + 0.02, 'vidrio', VID);
  for (let y = 1.87; y < 46; y += 1.875) {
    caja(XB, XS, y - 0.035, y + 0.035, 0.92, 1.06, 'metal', MARCO);
    if (y > 8) pano('fondo', XB, XS, y - 0.035, y + 0.035, ZF + 0.04, 'metal', MARCO);
  }
  caja(4.06, 4.14, 0, 46.4, 0.92, 1.06, 'metal', MARCO);
  caja(XB, 11.2, 46.4, 50, -0.05, 10, 'liso', 0xe0e2df);
  caja(XI, XB, 46.4, 50, -0.05, 0.05, 'liso', 0xe0e2df);
  cuad([XB, 46.4, -0.05], [XS, 46.4, -0.05], [XS, 46.4, 1.1], [XB, 46.4, 1.1], 'liso', 0xa9adae);
  for (let y = 1.55; y < 46.3; y += 1.55) {
    pano('frente', XI, XB, y - 0.015, y + 0.015, -0.012, 'liso', JP);
    pano('izq', 0, ZF, y - 0.015, y + 0.015, XI - 0.012, 'liso', JP);
  }
  for (let k = 1; k < 3; k++) {
    const x = XI + k * (XB - XI) / 3;
    pano('frente', x - 0.015, x + 0.015, 0, 46.4, -0.013, 'liso', JP);
  }
  for (let k = 1; k < 10; k++) {
    pano('izq', k * 1.79 - 0.015, k * 1.79 + 0.015, 0, 50, XI - 0.013, 'liso', JP);
  }
  aviso('frente', 1.2, 9.8, 46.95, 49.4, -0.12, 'BBVA', {fondo: 0xe0e2df, tinta: 0x39445a});

  // ---------- Ground level: glazed lobby, stone core, open porch ----------
  const ZL = 4, XL = 30;
  caja(XS, XL, 0, SOFY, ZL + 0.05, ZF - C, 'liso', OSC);
  pano('frente', XS, XL, 0.35, SOFY, ZL, 'vidrio', 0x202a33);
  caja(XS, XL, 0, 0.35, ZL - 0.08, ZL + 0.06, 'concreto', 0x77756f);
  for (let k = 0; k <= 16; k++) {
    const x = XS + 0.04 + k * (XL - XS - 0.08) / 16;
    caja(x - 0.04, x + 0.04, 0.3, SOFY, ZL - 0.12, ZL + 0.06, 'metal', MARCO);
  }
  for (let j = 1; j < 8; j++) {
    const y = 0.35 + j * 1.48;
    caja(XS, XL, y - 0.03, y + 0.03, ZL - 0.09, ZL + 0.06, 'metal', MARCO);
  }
  // main entrance doors
  caja(23.6, 27.4, 2.7, 2.95, ZL - 0.9, ZL + 0.05, 'metal', 0x4a4e52);
  ventana('frente', 23.7, 25.5, 0, 2.7, ZL - 0.13, {vidrio: 0x34424d, marco: 0x6b7075, nx: 2, ny: 1});
  ventana('frente', 25.5, 27.3, 0, 2.7, ZL - 0.13, {vidrio: 0x34424d, marco: 0x6b7075, nx: 2, ny: 1});

  // stone core
  const CX0 = XL + 0.3, CX1 = 36.6, CZ = 4.6;
  caja(XL, CX0, 0, SOFY, CZ + 0.6, ZF - C, 'liso', OSC);
  caja(CX0, CX1, 0, SOFY, CZ, ZF - C, 'concreto', 0xaaa79f);
  for (let j = 1; j < 9; j++) {
    const y = j * 1.36;
    pano('frente', CX0, CX1, y - 0.012, y + 0.012, CZ - 0.012, 'liso', 0x8b8982);
    pano('der', CZ, ZF - C, y - 0.012, y + 0.012, CX1 + 0.012, 'liso', 0x8b8982);
  }
  for (let k = 1; k < 5; k++) {
    const x = CX0 + k * (CX1 - CX0) / 5;
    pano('frente', x - 0.012, x + 0.012, 0, SOFY, CZ - 0.013, 'liso', 0x8b8982);
  }
  for (let k = 1; k < 8; k++) {
    const z = CZ + k * (ZF - C - CZ) / 8;
    pano('der', z - 0.012, z + 0.012, 0, SOFY, CX1 + 0.013, 'liso', 0x8b8982);
  }

  // marble columns with bevelled corners
  const columna = (cx, cz) => {
    const a = 0.65, b = 0.8, c = 0.24;
    const q = [[-a + c, -b], [a - c, -b], [a, -b + c], [a, b - c], [a - c, b], [-a + c, b], [-a, b - c], [-a, -b + c]];
    for (let i = 0; i < 8; i++) {
      const m = q[i], n = q[(i + 1) % 8];
      cuad([cx + m[0], 0, cz + m[1]], [cx + n[0], 0, cz + n[1]], [cx + n[0], SOFY, cz + n[1]], [cx + m[0], SOFY, cz + m[1]],
        'concreto', i % 2 ? 0xaeaca5 : PIEDRA);
    }
    for (let j = 1; j < 6; j++) {
      const y = j * 2.03;
      pano('frente', cx - a + c, cx + a - c, y - 0.012, y + 0.012, cz - b - 0.012, 'liso', JP);
      pano('der', cz - b + c, cz + b - c, y - 0.012, y + 0.012, cx + a + 0.012, 'liso', JP);
    }
  };
  for (let k = 0; k < 7; k++) columna(6.05 + k * 7.74, 1.85);
  columna(6.05 + 5 * 7.74, 15.4);
  columna(6.05 + 6 * 7.74, 15.4);

  // ---------- Low rear wing ----------
  const AX0 = 4.6, AX1 = 38.8, AZ0 = ZF - C, AZ1 = 43.6, AH = 7.6;
  caja(XS, AX1, 0, AH, AZ0, ZF + 0.1, 'concreto', 0xc4c3bd);
  caja(AX0, AX1, 0, AH, ZF, AZ1, 'concreto', 0xc4c3bd);
  techo(AX0 + 0.3, AX1 - 0.3, ZF + 0.3, AZ1 - 0.3, AH + 0.03, 'concreto', 0x85847f);
  caja(AX0, AX0 + 0.25, AH, AH + 0.7, ZF, AZ1, 'liso', 0xd5d6d2);
  caja(AX1 - 0.25, AX1, AH, AH + 0.7, ZF, AZ1, 'liso', 0xd5d6d2);
  caja(AX0, AX1, AH, AH + 0.7, AZ1 - 0.25, AZ1, 'liso', 0xd5d6d2);
  for (let f = 0; f < 2; f++) {
    const y0 = 0.8 + f * 3.6, y1 = y0 + 2.2;
    for (let k = 0; k < 5; k++) {
      const z = 18.8 + k * 4.9;
      ventana('der', z, z + 4.3, y0, y1, AX1, {vidrio: 0x4d6468, marco: 0x3a3f42, nx: 3, ny: 1});
    }
    for (let k = 0; k < 6; k++) {
      const x = 5.6 + k * 5.5;
      ventana('fondo', x, x + 4.7, y0, y1, AZ1, {vidrio: 0x3b4a52, marco: 0x3a3f42, nx: 3, ny: 1});
    }
  }
  caja(13, 30, AH, AH + 1.1, 26, 36, 'metal', 0x8e9496);
  techo(13.3, 29.7, 26.3, 35.7, AH + 1.13, 'vidrio', 0x5a6c74);

  // ---------- Roof ----------
  techo(11.4, XD - 0.4, 0.4, ZF - 0.4, YT + 0.03, 'concreto', 0x85868a);
  // slanted dark screen along the front and right edges
  const S0 = 11.2, S1 = XD - 0.3, SH = YT + 1.25, OS = 0x4c5357;
  cuad([S0, YT, 1.7], [46, YT, 1.7], [46, SH, 0.35], [S0, SH, 0.35], 'metal', OS);
  for (let k = 0; k <= 8; k++) {
    const x = 46 + k * (S1 - 46 - 0.06) / 8;
    cuad([x, YT, 1.7], [x + 0.06, YT, 1.7], [x + 0.06, SH, 0.35], [x, SH, 0.35], 'metal', OS);
    caja(x, x + 0.06, YT, SH, 0.35, 0.41, 'metal', OS);
  }
  caja(S0, S1, SH - 0.08, SH, 0.3, 0.42, 'metal', OS);
  caja(46, S1, YT + 0.6, YT + 0.66, 0.33, 0.41, 'metal', OS);
  baranda('der', 0.35, ZF - 0.3, YT, S1 - 0.05, {alto: 1.25, color: OS, cada: 1.5});
  baranda('fondo', S0, S1, YT, ZF - 0.3, {alto: 1.1, color: OS, cada: 2});
  // machine rooms, set back
  caja(16, 38, YT, YT + 2.9, 7, 14.5, 'concreto', 0xb4b4af);
  caja(15.8, 38.2, YT + 2.9, YT + 3.1, 6.8, 14.7, 'concreto', 0x9b9c99);
  for (let k = 0; k < 4; k++) {
    ventana('fondo', 17.5 + k * 5, 20.5 + k * 5, YT + 0.9, YT + 2.2, 14.5, {vidrio: 0x36424b, marco: 0x5a5f62, nx: 3, ny: 1});
  }
  caja(41, 44, YT, YT + 1.5, 8, 11, 'metal', 0x9da2a4);
  caja(45.5, 48.5, YT, YT + 1.5, 8, 11, 'metal', 0x9da2a4);

  // red and white lattice mast
  const mx = 8.2, mz = 5, mw = 0.55, t = 0.08;
  for (let s = 0; s < 8; s++) {
    const y0 = 50 + s, y1 = y0 + 1, col = s % 2 ? 0xe3e0dc : 0xb8483a;
    for (const dx of [-mw, mw - t]) {
      for (const dz of [-mw, mw - t]) {
        caja(mx + dx, mx + dx + t, y0, y1, mz + dz, mz + dz + t, 'metal', col);
      }
    }
    for (const z of [mz - mw, mz + mw]) {
      cuad([mx - mw, y1 - 0.07, z], [mx + mw, y1 - 0.07, z], [mx + mw, y1, z], [mx - mw, y1, z], 'metal', col);
      cuad([mx - mw, y0, z], [mx - mw, y0 + 0.08, z], [mx + mw, y1, z], [mx + mw, y1 - 0.08, z], 'metal', col);
    }
    for (const x of [mx - mw, mx + mw]) {
      cuad([x, y1 - 0.07, mz - mw], [x, y1 - 0.07, mz + mw], [x, y1, mz + mw], [x, y1, mz - mw], 'metal', col);
      cuad([x, y0, mz - mw], [x, y0 + 0.08, mz - mw], [x, y1, mz + mw], [x, y1 - 0.08, mz + mw], 'metal', col);
    }
  }
}
