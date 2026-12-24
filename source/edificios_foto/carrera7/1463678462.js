export const medidas = { ancho: 19.8, fondo: 23.6, alto: 27.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc6b28b, BEIGE2 = 0xb7a27c, LADR = 0x8a6656, ANEXO = 0x9a6349;
  const MAD = 0x7d4e30, MADOSC = 0x38251b, ACERO = 0x63402f, PLATA = 0xb4b6b6;
  const NEGRO = 0x1b1b1d, SOF = 0xcfc4ae, AMAR = 0xf0a823, OSC = 0x20242b;
  const VID = [0x222a36, 0x2a2631, 0x1f2631, 0x2c3543];

  // Main levels
  const HB = 4.5, Y0 = 5.6, PISO = 3.05, HV = 2.0, YC = 22.85, YCV = 23.85, YP = 25.45, YT = 27.2;
  // Main planes
  const ZF = 0.35, XD = 18.75, XI = 3.7, ZT = 16.9, ZB = 23.0;
  const BF = -1.0, BX = 17.2, SX = 19.66, SZ = 2.6;
  const CX = 17.6, CZ = 1.6; // chamfered corner

  // ---------- Volumes ----------
  caja(XI, CX, 0, YC, ZF, ZT, 'ladrillo', LADR);
  caja(CX, XD, 0, YC, CZ, ZT, 'ladrillo', LADR);
  cuad([CX, 0, ZF], [XD, 0, CZ], [XD, YC, CZ], [CX, YC, ZF], 'ladrillo', LADR);

  // Low brick volumes: left and rear
  const HA = 11.75, HAP = 12.2;
  caja(0.02, XI, 0, HA, ZF, ZB, 'ladrillo', ANEXO);
  caja(XI, 19.0, 0, HA, ZT, ZB, 'ladrillo', ANEXO);
  caja(0.02, XI, HA, HAP, ZF, ZF + 0.2, 'ladrillo', ANEXO);
  caja(0.02, 0.22, HA, HAP, ZF, ZB, 'ladrillo', ANEXO);
  caja(0.02, 19.0, HA, HAP, ZB - 0.2, ZB, 'ladrillo', ANEXO);
  caja(18.8, 19.0, HA, HAP, ZT, ZB, 'ladrillo', ANEXO);
  techo(0.22, XI, ZF + 0.2, ZB - 0.2, HA + 0.02, 'concreto', 0x8c8881);
  techo(XI, 18.8, ZT, ZB - 0.2, HA + 0.02, 'concreto', 0x8c8881);

  // Projecting bays: dark core, set behind the brick bands
  caja(XI + 0.12, BX - 0.12, HB, YC, BF + 0.12, ZF, 'liso', OSC);
  caja(XD, SX - 0.12, HB, YC, SZ + 0.12, ZT - 0.12, 'liso', OSC);
  for (let i = 0; i <= 5; i++) {
    const b0 = i === 0 ? HB : Y0 + PISO * (i - 1) + HV;
    const b1 = Y0 + PISO * i;
    caja(XI, BX, b0, b1, BF, ZF, 'ladrillo', BEIGE);
    caja(XD, SX, b0, b1, SZ, ZT, 'ladrillo', BEIGE);
  }
  // Soffits
  cuad([XI, HB, BF], [BX, HB, BF], [BX, HB, ZF], [XI, HB, ZF], 'liso', SOF);
  cuad([XD, HB, SZ], [SX, HB, SZ], [SX, HB, ZT], [XD, HB, ZT], 'liso', SOF);

  // ---------- Top floor, covering the corner ----------
  caja(XI, SX, YC, YCV, BF, ZT, 'ladrillo', BEIGE);
  cuad([BX, YC, BF], [SX, YC, BF], [SX, YC, SZ], [BX, YC, SZ], 'liso', BEIGE2);
  caja(XI + 0.12, SX - 0.12, YCV, YP, BF + 0.12, ZT - 0.12, 'liso', OSC);
  caja(XI, SX, YP, YP + 0.25, BF, ZT, 'ladrillo', BEIGE);
  caja(XI, SX, YP + 0.25, YT, BF, BF + 0.25, 'ladrillo', BEIGE);
  caja(XI, SX, YP + 0.25, YT, ZT - 0.25, ZT, 'ladrillo', BEIGE);
  caja(XI, XI + 0.25, YP + 0.25, YT, BF + 0.25, ZT - 0.25, 'ladrillo', BEIGE);
  caja(SX - 0.25, SX, YP + 0.25, YT, BF + 0.25, ZT - 0.25, 'ladrillo', BEIGE);
  techo(XI + 0.25, SX - 0.25, BF + 0.25, ZT - 0.25, YP + 0.27, 'concreto', 0x918d85);
  // Rooftop equipment, hidden by the parapet
  caja(8, 12.5, YP + 0.25, YT - 0.1, 7, 11.5, 'concreto', 0xa7a196);
  caja(14, 15.6, YP + 0.25, YP + 1.25, 8, 9.6, 'metal', 0x9da0a1);
  caja(14, 15.6, YP + 0.25, YP + 1.25, 10.4, 12, 'metal', 0x9da0a1);

  // ---------- Bay windows: half, full, full, full, half ----------
  const ejF = [3.7, 5.4, 8.77, 12.13, 15.5, 17.2];
  const ejD = [2.6, 4.4, 7.97, 11.53, 15.1, 16.9];
  const vano = (cara, ejes, p, y0, y1, i) => {
    for (let k = 0; k < 5; k++) {
      const a0 = ejes[k] + (k === 0 ? 0.12 : 0.07);
      const a1 = ejes[k + 1] - (k === 4 ? 0.12 : 0.07);
      ventana(cara, a0, a1, y0, y1, p, {
        vidrio: VID[(i * 3 + k * 2 + (i * k) % 3) % 4], marco: PLATA,
        grosor: 0.05, saliente: 0.05, nx: (k === 0 || k === 4) ? 1 : 2, ny: 1
      });
    }
  };
  for (let i = 0; i < 6; i++) {
    const y0 = Y0 + PISO * i, y1 = y0 + HV;
    vano('frente', ejF, BF + 0.12, y0, y1, i);
    vano('der', ejD, SX - 0.12, y0, y1, i + 1);
    // Continuous lower rail
    caja(XI + 0.12, BX - 0.12, y0 + 0.36, y0 + 0.42, BF + 0.05, BF + 0.12, 'metal', PLATA);
    caja(SX - 0.12, SX - 0.05, y0 + 0.36, y0 + 0.42, SZ + 0.12, ZT - 0.12, 'metal', PLATA);
    // Glazed returns of the bays
    const o = { vidrio: VID[(i + 1) % 4], marco: PLATA, grosor: 0.05, saliente: 0.05, nx: 1, ny: 1 };
    ventana('der', BF + 0.12, ZF, y0, y1, BX - 0.12, o);
    ventana('izq', BF + 0.12, ZF, y0, y1, XI + 0.12, o);
    ventana('frente', XD, SX - 0.12, y0, y1, SZ + 0.12, o);
    caja(BX - 0.12, BX - 0.05, y0 + 0.36, y0 + 0.42, BF + 0.12, ZF, 'metal', PLATA);
    caja(XD, SX - 0.12, y0 + 0.36, y0 + 0.42, SZ + 0.05, SZ + 0.12, 'metal', PLATA);
  }
  // Rust-brown steel verticals over bands and glass
  for (let k = 1; k < 5; k++) {
    caja(ejF[k] - 0.07, ejF[k] + 0.07, Y0 - 0.15, YCV, BF - 0.11, BF + 0.12, 'metal', ACERO);
    caja(SX - 0.12, SX + 0.11, Y0 - 0.15, YCV, ejD[k] - 0.07, ejD[k] + 0.07, 'metal', ACERO);
  }

  // Continuous glass strip on the top floor
  const oc = (nx) => ({ vidrio: 0x46576a, marco: PLATA, grosor: 0.05, saliente: 0.05, nx: nx, ny: 1 });
  ventana('frente', XI + 0.12, SX - 0.12, YCV, YP, BF + 0.12, oc(10));
  ventana('der', BF + 0.12, ZT - 0.12, YCV, YP, SX - 0.12, oc(11));
  ventana('izq', BF + 0.12, 3.5, YCV, YP, XI + 0.12, oc(3));
  caja(XI, XI + 0.12, YCV, YP, 3.5, ZT, 'ladrillo', BEIGE);
  ventana('fondo', XI + 0.12, SX - 0.12, YCV, YP, ZT - 0.12, oc(10));

  // Parapet signs and slots
  aviso('der', 2.2, 11.6, 25.75, 26.6, SX + 0.02, 'Berkley Colombia Seguros', { fondo: BEIGE, tinta: 0x2c5a4c });
  aviso('frente', 9.6, 18.4, 25.75, 26.6, BF - 0.02, 'Berkley Colombia Seguros', { fondo: BEIGE, tinta: 0x2c5a4c });
  for (let k = 0; k < 4; k++) {
    pano('der', 0.8 + k * 4.1, 3.2 + k * 4.1, 26.85, 26.97, SX + 0.015, 'liso', 0x6d604b);
    pano('frente', 4.7 + k * 3.9, 7 + k * 3.9, 26.85, 26.97, BF - 0.015, 'liso', 0x6d604b);
  }

  // ---------- Timber-clad ground floor ----------
  const PF = 0.2, PD = 18.9;
  const listones = (cara, a0, a1, y0, y1) => {
    const n = Math.max(1, Math.round((a1 - a0) / 0.2));
    const s = (a1 - a0) / n;
    for (let k = 0; k < n; k++) {
      const c = a0 + s * (k + 0.5);
      if (cara === 'frente') caja(c - 0.055, c + 0.055, y0, y1, PF - 0.07, PF, 'liso', MAD);
      else caja(PD, PD + 0.07, y0, y1, c - 0.055, c + 0.055, 'liso', MAD);
    }
  };
  const muroF = (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, PF, ZF, 'liso', MADOSC);
    listones('frente', a0, a1, y0, y1);
  };
  const muroD = (z0, z1, y0, y1) => {
    caja(XD, PD, y0, y1, z0, z1, 'liso', MADOSC);
    listones('der', z0, z1, y0, y1);
  };

  // Front
  muroF(0.02, 0.35, 0, 3.3);
  muroF(3.3, 4.3, 0, 3.5);
  muroF(9.7, 11.0, 0, 3.5);
  muroF(17.0, CX, 0, 3.5);
  muroF(0.02, 3.3, 3.3, HB);
  muroF(3.3, CX, 3.5, HB);
  caja(0.02, XI, HB, HB + 0.12, PF - 0.08, ZF, 'metal', 0x3a3431);
  // Slatted gate of the left annex
  pano('frente', 0.35, 3.3, 0, 3.3, ZF - 0.02, 'liso', 0x4a3527);
  for (let k = 0; k < 16; k++) {
    const c = 0.45 + k * 0.183;
    caja(c - 0.04, c + 0.04, 0.05, 3.2, ZF - 0.07, ZF, 'liso', 0x8c6a4c);
  }
  caja(0.35, 3.3, 3.2, 3.3, ZF - 0.1, ZF, 'metal', NEGRO);

  // Entrance shopfront
  ventana('frente', 4.3, 9.7, 0.08, 2.5, ZF, { vidrio: 0x2f3233, marco: NEGRO, grosor: 0.08, saliente: 0.07, nx: 4, ny: 1 });
  ventana('frente', 4.3, 9.7, 2.5, 3.5, ZF, { vidrio: 0x23282b, marco: NEGRO, grosor: 0.08, saliente: 0.07, nx: 2, ny: 1 });
  for (let k = 0; k < 3; k++)
    caja(4.38, 9.62, 1.0 + k * 0.14, 1.03 + k * 0.14, ZF - 0.03, ZF, 'metal', 0xa9adae);
  caja(6.93, 6.97, 0.8, 1.7, ZF - 0.12, ZF, 'metal', PLATA);
  caja(7.07, 7.11, 0.8, 1.7, ZF - 0.12, ZF, 'metal', PLATA);
  caja(4.3, 9.7, 0, 0.08, ZF - 0.08, ZF, 'metal', NEGRO);
  // Coworking shopfront
  ventana('frente', 11.0, 17.0, 0.12, 3.5, ZF, { vidrio: 0x242b2d, marco: NEGRO, grosor: 0.1, saliente: 0.08, nx: 5, ny: 1 });
  caja(11.0, 17.0, 0, 0.12, ZF - 0.1, ZF, 'metal', NEGRO);

  // Front signs
  const ZS = PF - 0.1;
  caja(4.5, 9.5, 3.66, 4.26, ZS, PF, 'liso', MADOSC);
  caja(10.95, 14.75, 3.7, 4.2, ZS, PF, 'liso', MADOSC);
  aviso('frente', 5.15, 7.2, 3.7, 4.22, ZS - 0.015, 'Colsubsidio', { fondo: MADOSC, tinta: 0xe9e6df });
  aviso('frente', 7.3, 9.45, 3.7, 4.22, ZS - 0.015, 'TÁCTICA', { fondo: MADOSC, tinta: 0xf0e4cc });
  aviso('frente', 11.0, 14.7, 3.73, 4.17, ZS - 0.015, 'RED DE COWORKING', { fondo: MADOSC, tinta: 0xe9e6df });
  // Yellow arrow logo
  const logo = (P, a, y, h) => {
    const m = y + h / 2, w = h * 0.5;
    cuad(P(a, m), P(a + w, y + h), P(a + w * 1.9, y + h), P(a + w * 0.9, m), 'liso', AMAR);
    cuad(P(a, m), P(a + w * 0.9, m), P(a + w * 1.9, y), P(a + w, y), 'liso', 0xd98f1c);
  };
  logo((a, y) => [a, y, ZS - 0.02], 4.58, 3.72, 0.48);

  // Chamfered corner in timber
  const nx = 0.735, nz = -0.677, d = 0.1;
  cuad([CX + nx * d, 0, ZF + nz * d], [XD + nx * d, 0, CZ + nz * d],
       [XD + nx * d, HB, CZ + nz * d], [CX + nx * d, HB, ZF + nz * d], 'liso', MADOSC);
  for (let k = 0; k <= 9; k++) {
    const t = k / 9;
    const x = CX + (XD - CX) * t + nx * d, z = ZF + (CZ - ZF) * t + nz * d;
    caja(x - 0.05, x + 0.05, 0, HB, z - 0.05, z + 0.05, 'liso', MAD);
  }
  // Dark flashing between timber and brick
  cuad([CX + nx * 0.03, HB, ZF + nz * 0.03], [XD + nx * 0.03, HB, CZ + nz * 0.03],
       [XD + nx * 0.03, HB + 0.22, CZ + nz * 0.03], [CX + nx * 0.03, HB + 0.22, ZF + nz * 0.03], 'metal', 0x35343a);
  caja(XD, XD + 0.04, HB, HB + 0.22, CZ, SZ, 'metal', 0x35343a);
  caja(BX, CX, HB, HB + 0.22, ZF - 0.04, ZF, 'metal', 0x35343a);

  // Right side, ground floor
  muroD(CZ, 3.4, 0, 3.5);
  muroD(3.4, 8.4, 0, 0.7);
  muroD(8.4, 8.7, 0, 3.5);
  muroD(CZ, 8.7, 3.5, HB);
  ventana('der', 3.4, 8.4, 0.7, 3.5, XD, { vidrio: 0x343a37, marco: NEGRO, grosor: 0.12, saliente: 0.12, nx: 1, ny: 1 });
  caja(PD, PD + 0.1, 3.62, 4.36, 3.7, 7.9, 'liso', MADOSC);
  aviso('der', 4.55, 7.8, 3.66, 4.32, PD + 0.115, 'Colsubsidio', { fondo: MADOSC, tinta: 0xf0eee8 });
  logo((a, y) => [PD + 0.12, y, a], 3.82, 3.67, 0.62);
  // Light brick panel with building name and address
  caja(XD, PD, 0, HB, 8.7, 11.8, 'ladrillo', 0xcdb48a);
  aviso('der', 9.2, 11.3, 2.35, 2.8, PD + 0.015, 'DIFRANSA', { fondo: 0xcdb48a, tinta: 0x5a4636 });
  aviso('der', 9.2, 11.3, 1.75, 2.2, PD + 0.015, 'CL 75 5 88', { fondo: 0xcdb48a, tinta: 0x5a4636 });
  // Glazed lobby
  caja(XD, PD, 3.4, HB, 11.8, ZT, 'ladrillo', 0xcdb48a);
  caja(XD, PD, 0, 3.4, 15.8, ZT, 'ladrillo', ANEXO);
  ventana('der', 11.8, 15.8, 0.05, 3.4, XD, { vidrio: 0x3a4850, marco: 0x55585a, grosor: 0.07, saliente: 0.07, nx: 4, ny: 1 });
  caja(XD, XD + 0.09, 2.4, 2.47, 11.8, 15.8, 'metal', 0x77797a);
  caja(XD, XD + 0.12, 0.9, 1.6, 13.72, 13.76, 'metal', PLATA);

  // Rear volume on the side street: garage and windows
  caja(19.0, 19.06, 0, 2.9, 18.9, 22.3, 'metal', 0x3b3e40);
  for (let k = 0; k < 9; k++)
    caja(19.06, 19.1, 0.2 + k * 0.29, 0.28 + k * 0.29, 18.95, 22.25, 'metal', 0x5d6162);
  for (let i = 0; i < 2; i++) {
    const y = 5.4 + i * 3.3;
    ventana('der', 18.2, 21.6, y, y + 1.7, 19.0, { vidrio: 0x342c3c, marco: NEGRO, grosor: 0.06, nx: 2, ny: 1 });
    ventana('frente', 1.05, 3.3, y, y + 1.7, ZF, { vidrio: i ? 0x2b3a45 : 0x342c3c, marco: NEGRO, grosor: 0.06, nx: 2, ny: 1 });
  }
  caja(2.4, 3.3, 4.7, 5.15, ZF - 0.04, ZF, 'liso', 0xb59a86);

  // ---------- Rear, inferred ----------
  for (let i = 0; i < 2; i++) {
    rejilla(1.0, 18.4, 5.4 + i * 3.3, 7.1 + i * 3.3, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: 0x2a313a, marco: 0x4a4a4a, nx: 2, ny: 1 });
    }, { margenX: 0.6, margenY: 0 });
  }
  ventana('fondo', 8.5, 10.3, 0.05, 2.4, ZB, { vidrio: 0x2a313a, marco: 0x4a4a4a, nx: 2, ny: 1 });
  for (let i = 3; i < 6; i++) {
    const y0 = Y0 + PISO * i;
    caja(XI, XD, y0 - 1.05, y0, ZT, ZT + 0.08, 'ladrillo', BEIGE);
    for (let k = 0; k < 4; k++)
      ventana('fondo', 4.3 + k * 3.6, 7.3 + k * 3.6, y0, y0 + HV, ZT, { vidrio: VID[(i + k) % 4], marco: PLATA, grosor: 0.05, nx: 2, ny: 1 });
    // Small windows on the left party wall
    ventana('izq', 7.5, 8.7, y0 + 0.5, y0 + 1.6, XI, { vidrio: 0x2a313a, marco: 0x4a4a4a, nx: 1, ny: 1 });
    ventana('izq', 11.5, 12.7, y0 + 0.5, y0 + 1.6, XI, { vidrio: 0x2a313a, marco: 0x4a4a4a, nx: 1, ny: 1 });
  }
}
