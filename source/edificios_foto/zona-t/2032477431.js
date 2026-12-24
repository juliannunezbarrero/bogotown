export const medidas = { ancho: 15.0, fondo: 13.8, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xcfc3a6, CREMA = 0xd9d1bd, ZOCALO = 0xcabfa9, SOMBRA = 0xb5a98d;
  const NEGRO = 0x25262a, FONDO = 0x15171a, MADERA = 0x7a4a2e, PUERTA = 0xb58a50, PUERTA2 = 0xc99e62;
  const VID = 0x8fa5b0, VOSC = 0x3c4a4c, ACERO = 0x34373c;
  const XL = 1.7, XR = 14.95, ZF = 2.5, ZB = 13.7, H = 7.6, XC = 11.8;

  // ---------- main volume, set back above the ground floor ----------
  caja(XL, XR, 0, H, ZF, ZB, 'concreto', BEIGE);
  // projecting upper band and ledge of the front
  caja(XL, XR, 6.9, H, ZF - 0.12, ZF, 'liso', BEIGE);
  caja(XL, XR, 6.82, 6.9, ZF - 0.16, ZF, 'liso', SOMBRA);
  // rough, lighter plaster panel on the left
  caja(XL, 6.9, 3.3, 6.82, ZF - 0.05, ZF, 'concreto', CREMA);
  // small box projecting above the door
  caja(6.9, 8.6, 3.3, 4.5, ZF - 0.45, ZF, 'liso', SOMBRA);
  caja(6.9, 8.6, 4.5, 5.6, ZF - 0.4, ZF, 'liso', CREMA);

  // tall slatted window of the front
  pano('frente', 8.7, 12.8, 3.35, 6.8, ZF - 0.02, 'vidrio', VOSC);
  for (let i = 0; i < 15; i++) {
    const x = 8.7 + i * 0.282;
    caja(x, x + 0.15, 3.3, 6.82, ZF - 0.16, ZF, 'metal', NEGRO);
  }
  caja(8.7, 12.8, 4.95, 5.03, ZF - 0.08, ZF, 'metal', NEGRO);

  // ---------- full-height pier / core on the right ----------
  caja(XC, XR, H, 9.55, ZF - 0.12, 8.2, 'concreto', BEIGE);
  caja(XC, XR, 9.55, 9.63, ZF - 0.14, 8.2, 'liso', SOMBRA);
  caja(XC, XR, H, 8.2, ZB - 0.18, ZB, 'liso', BEIGE);
  caja(XR - 0.18, XR, H, 8.2, 8.2, ZB - 0.18, 'liso', BEIGE);
  techo(XC, XR - 0.18, 8.2, ZB - 0.18, H + 0.02, 'concreto', 0x99958b);
  ventana('fondo', 12.6, 13.5, H + 0.05, 9.4, 8.2, {vidrio: VOSC, marco: ACERO});

  // ---------- glazed crown ----------
  caja(XL + 0.06, XC, H, 9.45, ZF + 0.06, ZB - 0.06, 'vidrio', VID);
  // raised parapet toward the back of the side street
  caja(XL, XL + 0.2, H, 8.2, 9.4, ZB, 'concreto', BEIGE);
  caja(XL, XC, H, 8.2, ZB - 0.2, ZB, 'concreto', BEIGE);
  // sill and heavy top beam
  caja(XL, XC, H, H + 0.08, ZF - 0.03, ZF + 0.1, 'metal', ACERO);
  caja(XL, XL + 0.1, H, H + 0.08, ZF, 9.4, 'metal', ACERO);
  caja(XL - 0.05, XC, 9.4, 9.68, ZF - 0.08, ZF + 0.2, 'metal', ACERO);
  caja(XL - 0.05, XC, 9.4, 9.68, ZB - 0.2, ZB, 'metal', ACERO);
  caja(XL - 0.05, XL + 0.2, 9.4, 9.68, ZF + 0.2, ZB - 0.2, 'metal', ACERO);
  caja(XC - 0.2, XC, 9.4, 9.68, ZF + 0.2, ZB - 0.2, 'metal', ACERO);
  // front mullions
  for (let i = 0; i <= 12; i++) {
    const x = XL + i * (XC - XL - 0.08) / 12;
    const g = i % 4 === 0 ? 0.11 : 0.05;
    caja(x, Math.min(x + g, XC), H, 9.45, ZF - 0.01, ZF + 0.1, 'metal', ACERO);
    caja(x, Math.min(x + g, XC), 8.2, 9.45, ZB - 0.1, ZB, 'metal', ACERO);
  }
  caja(XL, XC, 8.72, 8.77, ZF, ZF + 0.1, 'metal', ACERO);
  // side mullions
  for (let i = 0; i <= 13; i++) {
    const z = ZF + i * (ZB - ZF - 0.1) / 13;
    const g = i % 4 === 0 ? 0.11 : 0.05;
    caja(XL, XL + 0.1, H, 9.45, z, Math.min(z + g, ZB), 'metal', ACERO);
  }
  caja(XL, XL + 0.1, 8.72, 8.77, ZF, ZB, 'metal', ACERO);
  // beams of the glass roof
  for (let i = 1; i < 6; i++) {
    const z = ZF + i * (ZB - ZF) / 6;
    caja(XL + 0.2, XC - 0.2, 9.42, 9.6, z - 0.07, z + 0.07, 'metal', ACERO);
  }
  for (let i = 1; i < 8; i++) {
    const x = XL + i * (XC - XL) / 8;
    caja(x - 0.025, x + 0.025, 9.42, 9.52, ZF + 0.2, ZB - 0.2, 'metal', ACERO);
  }

  // ---------- projecting ground floor on the main street ----------
  caja(4.9, XR, 0, 3.3, 0.25, ZF, 'concreto', ZOCALO);
  caja(4.9, 6.6, 0, 3.3, 0, 0.25, 'liso', CREMA);
  caja(6.6, 8.4, 2.75, 3.3, 0, 0.25, 'liso', CREMA);
  caja(8.4, 9.6, 0, 3.3, 0, 0.25, 'liso', CREMA);
  caja(4.9, XR, 3.3, 3.38, -0.03, 0.2, 'liso', SOMBRA);
  techo(4.9, XR, 0.2, ZF - 0.16, 3.32, 'concreto', 0xa39c8e);

  // carved timber double door, recessed
  caja(6.6, 8.4, 0, 2.75, 0.17, 0.25, 'liso', PUERTA);
  rejilla(6.68, 8.32, 0.1, 2.66, 6, 9, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.13, 0.17, 'liso', PUERTA2);
    pano('frente', a0 + 0.07, a1 - 0.07, y0 + 0.08, y1 - 0.08, 0.125, 'liso', 0x8c6538);
  }, {margenX: 0.05, margenY: 0.05});
  caja(7.485, 7.515, 0, 2.75, 0.12, 0.17, 'liso', 0x5c3f22);
  caja(7.57, 7.61, 1.0, 1.4, 0.07, 0.14, 'metal', NEGRO);

  // menu case and house number
  caja(8.72, 9.28, 1.25, 2.1, -0.06, 0, 'liso', 0x5b2f28);
  pano('frente', 8.79, 9.21, 1.32, 2.03, -0.065, 'vidrio', 0x8d5a52);
  for (let i = 0; i < 5; i++) {
    caja(8.76 + i * 0.1, 8.81 + i * 0.1, 2.24, 2.36, -0.02, 0, 'metal', NEGRO);
  }

  // plinth, glazing and black slats
  caja(9.6, XR, 0, 0.75, 0, 0.25, 'concreto', ZOCALO);
  caja(9.6, XR, 3.12, 3.3, 0, 0.25, 'metal', NEGRO);
  pano('frente', 9.6, 13.7, 0.75, 3.12, 0.23, 'vidrio', 0x38453a);
  for (let i = 0; i < 16; i++) {
    const x = 9.62 + i * 0.257;
    caja(x, x + 0.165, 0.68, 3.3, -0.09, 0.03, 'metal', NEGRO);
  }
  caja(9.6, 13.7, 1.85, 1.92, 0.03, 0.12, 'metal', NEGRO);
  // timber-framed window at the right end
  pano('frente', 13.72, XR, 0.75, 3.12, 0.2, 'vidrio', VOSC);
  for (const x of [13.72, 14.32, 14.83]) caja(x, x + 0.12, 0.75, 3.12, 0, 0.22, 'liso', MADERA);
  caja(13.72, XR, 2.95, 3.14, -0.03, 0.22, 'liso', MADERA);
  caja(13.72, XR, 2.62, 2.7, 0.02, 0.22, 'liso', MADERA);

  // ---------- glazed timber veranda wrapping the corner ----------
  const ZP = 7.5;
  caja(0.1, 4.9, 0, 0.8, 0.04, ZF, 'concreto', ZOCALO);
  caja(0.1, XL, 0, 0.8, ZF, ZP, 'concreto', ZOCALO);
  caja(0.2, 4.9, 0.8, 2.85, 0.16, ZF, 'vidrio', 0x65766f);
  caja(0.2, XL, 0.8, 2.85, ZF, ZP, 'vidrio', 0x65766f);
  // eaves beams
  caja(0.06, 4.92, 2.8, 3.02, 0.02, 0.24, 'liso', MADERA);
  caja(0.06, 0.28, 2.8, 3.02, 0.24, ZP, 'liso', MADERA);
  caja(0.1, 4.9, 0.8, 0.86, 0.04, 0.2, 'liso', MADERA);
  caja(0.1, 0.24, 0.8, 0.86, 0.2, ZP, 'liso', MADERA);
  // posts
  for (let i = 0; i < 5; i++) {
    const x = 0.08 + i * 1.17;
    caja(x, x + 0.14, 0.8, 2.85, 0.04, 0.2, 'liso', MADERA);
    if (i < 4) caja(x + 0.64, x + 0.67, 0.86, 2.8, 0.12, 0.17, 'metal', 0x9aa3a4);
  }
  for (let i = 1; i <= 6; i++) {
    const z = 0.04 + i * 1.215;
    caja(0.08, 0.24, 0.8, 2.85, z, z + 0.14, 'liso', MADERA);
    caja(0.15, 0.21, 0.86, 2.8, z - 0.55, z - 0.52, 'metal', 0x9aa3a4);
  }
  // roof: thin slab, with lean-to slopes rising to the walls
  caja(0, 4.98, 3.02, 3.1, -0.22, ZF, 'metal', 0x6b4034);
  caja(0, XL, 3.02, 3.1, ZF, ZP, 'metal', 0x6b4034);
  cuad([0, 3.11, -0.22], [4.98, 3.11, -0.22], [4.98, 3.4, ZF - 0.05], [XL, 3.4, ZF - 0.05], 'metal', 0x80574a);
  cuad([0, 3.11, -0.22], [XL, 3.4, ZF - 0.05], [XL, 3.4, ZP], [0, 3.11, ZP], 'metal', 0x80574a);
  cuad([4.98, 3.1, -0.22], [4.98, 3.4, ZF - 0.05], [4.98, 3.1, ZF - 0.05], [4.98, 3.1, -0.22], 'metal', 0x6b4034);

  // ---------- two-storey black slatted volume on the side street ----------
  caja(0.14, XL, 0, 5.75, ZP, ZB, 'concreto', BEIGE);
  pano('izq', ZP + 0.05, ZB - 0.05, 0.1, 5.7, 0.13, 'liso', FONDO);
  for (let i = 0; i < 24; i++) {
    const z = ZP + i * 0.2585;
    caja(0.01, 0.14, 0.04, 5.75, z, z + 0.165, 'metal', NEGRO);
  }
  caja(0, XL, 5.75, 5.85, ZP - 0.03, ZB, 'metal', NEGRO);
  caja(0.06, 0.14, 2.86, 2.94, ZP, ZB, 'metal', 0x4a4c50);
  caja(0.03, 0.14, 0, 0.1, ZP, ZB, 'metal', NEGRO);

  // slatted window above it
  pano('izq', 10.1, 13.1, 5.85, 7.7, XL - 0.02, 'vidrio', VOSC);
  for (let i = 0; i < 11; i++) {
    const z = 10.1 + i * 0.28;
    caja(XL - 0.12, XL, 5.85, 7.75, z, z + 0.17, 'metal', NEGRO);
  }
  caja(XL - 0.12, XL, 7.7, 7.78, 10.1, 13.07, 'metal', NEGRO);

  // broken-edged openwork block lattice, near the corner
  const ini = [2, 1, 1, 0, 0, 1, 0, 0, 1, 2, 3];
  const fin = [8, 9, 10, 10, 9, 10, 11, 11, 10, 10, 8];
  const c = 0.235;
  for (let j = 0; j < 11; j++) {
    if (j === 4) continue; // plaster strip between both openings
    const y = 3.75 + j * c, z0 = 3.5 + ini[j] * c, z1 = 3.5 + fin[j] * c;
    caja(XL - 0.04, XL, y, y + c, z0, z1, 'liso', 0xa58f6d);
    for (let i = ini[j]; i < fin[j]; i++) {
      const z = 3.5 + i * c;
      pano('izq', z + 0.05, z + c - 0.05, y + 0.05, y + c - 0.05, XL - 0.05, 'liso', 0x3a3026);
    }
  }

  // ---------- back: plain wall with a few service windows ----------
  for (let p = 0; p < 2; p++) {
    const y = p === 0 ? 1.2 : 4.4;
    for (let i = 0; i < 4; i++) {
      const x = 3.0 + i * 3.0;
      ventana('fondo', x, x + 1.5, y, y + 1.3, ZB, {vidrio: VOSC, marco: ACERO, nx: 2, ny: 1});
    }
  }
  caja(XL, XR, 3.3, 3.4, ZB, ZB + 0.05, 'liso', SOMBRA);
  // right side stays as a blank party wall, with only a slab line
  caja(XR, XR + 0.03, 3.3, 3.4, ZF, ZB, 'liso', SOMBRA);
  caja(XR, XR + 0.03, 6.82, 6.92, ZF, ZB, 'liso', SOMBRA);
}
