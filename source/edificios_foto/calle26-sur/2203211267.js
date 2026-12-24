export const medidas = { ancho: 8.5, fondo: 3.6, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa7adb4, GRIS_OSC = 0x8b929a, JUNTA = 0x858c94;
  const PORTAL = 0xc2c1bc, PORTAL_S = 0xb0afaa, BLANCO = 0xe4e6e6;
  const VID = 0x3d5560, VID_CLARO = 0x7f9ba3, VID_OSC = 0x20282e, MARCO = 0xc9ced1;
  const AZUL = 0x1f2a55, ROJO = 0xc3262e, ZOCALO = 0x77797a;

  const L = 0.06, R = 8.44, B = 3.5; // body limits
  const XP = 2.75;                   // right edge of entrance portal
  const F = 0.35;                    // wing facade plane
  const H = 8.6;                     // wing parapet top

  // ---------- Main volumes ----------
  caja(XP, R, 0, 8.2, F, B, 'liso', GRIS);
  caja(L, XP, 0, 8.2, 1.0, B, 'liso', GRIS);

  // Wing parapets
  caja(XP, R, 8.2, H, F, F + 0.18, 'liso', GRIS);
  caja(R - 0.18, R, 8.2, H, F + 0.18, B, 'liso', GRIS);
  caja(L, R - 0.18, 8.2, H, B - 0.18, B, 'liso', GRIS);
  caja(L, L + 0.18, 8.2, H, 1.0, B - 0.18, 'liso', GRIS);
  // Metal copings
  caja(XP, R + 0.04, H, H + 0.07, F - 0.05, F + 0.22, 'metal', 0xd3d6d8);
  caja(R - 0.22, R + 0.04, H, H + 0.07, F + 0.22, B + 0.04, 'metal', 0xd3d6d8);
  caja(L, R - 0.22, H, H + 0.07, B - 0.22, B + 0.04, 'metal', 0xd3d6d8);

  // Low-pitched metal roof behind the parapet
  inclinado(L + 0.18, R - 0.18, 8.48, 1.35, 8.24, B - 0.18, 'metal', 0x9da2a5);
  inclinado(XP, R - 0.18, 8.24, F + 0.18, 8.48, 1.35, 'metal', 0x9da2a5);
  for (let i = 0; i < 9; i++) {
    const x = 3.1 + i * 0.6;
    cuad([x, 8.24, F + 0.18], [x, 8.24, 1.35], [x, 8.52, 1.35], [x, 8.28, F + 0.18], 'metal', 0x858b8e);
    cuad([x, 8.2, 1.35], [x, 8.2, B - 0.18], [x, 8.28, B - 0.18], [x, 8.52, 1.35], 'metal', 0x858b8e);
  }

  // ---------- Entrance portal (OFICINAS) ----------
  caja(0, 0.95, 0, 9.0, 0, 1.3, 'concreto', PORTAL);
  caja(2.3, XP, 0, 9.0, 0, 1.3, 'concreto', PORTAL);
  caja(0.95, 2.3, 6.75, 9.0, 0.12, 1.3, 'concreto', PORTAL_S);
  caja(0, XP, 9.0, 9.08, 0, 1.3, 'liso', 0xd0cfca);
  // Fine joints on the pillars
  for (let i = 1; i < 6; i++) {
    const y = i * 1.5;
    pano('frente', 0, 0.95, y, y + 0.03, -0.012, 'liso', 0xa5a49f);
    pano('frente', 2.3, XP, y, y + 0.03, -0.012, 'liso', 0xa5a49f);
  }
  aviso('frente', 0.99, 2.26, 7.38, 7.86, 0.09, 'OFICINAS', { fondo: 0xc6c6c2, tinta: 0x34383c });
  aviso('frente', 1.05, 2.2, 6.98, 7.3, 0.09, 'BOG - 100', { fondo: 0xc6c6c2, tinta: 0x34383c });

  // Recessed dark glazing and entrance
  ventana('frente', 0.97, 2.28, 4.85, 6.72, 1.0, { vidrio: VID_OSC, marco: 0x555c61, nx: 3, ny: 2 });
  ventana('frente', 0.97, 2.28, 2.75, 4.5, 1.0, { vidrio: VID_OSC, marco: 0x555c61, nx: 3, ny: 1 });
  caja(0.95, 2.3, 4.5, 4.85, 0.7, 1.0, 'liso', 0x6b7176);
  caja(0.95, 2.3, 2.5, 2.68, 0.3, 1.0, 'metal', 0xbfc4c6);
  ventana('frente', 1.0, 2.25, 0.1, 2.45, 1.0, { vidrio: 0x2b383f, marco: 0x9ba1a5, nx: 2 });
  caja(0.95, 2.3, 0, 0.09, 0.1, 1.0, 'concreto', 0x8f8f8b);
  caja(1.57, 1.6, 0.9, 1.5, 0.88, 0.96, 'metal', 0xd5d8da);
  caja(1.65, 1.68, 0.9, 1.5, 0.88, 0.96, 'metal', 0xd5d8da);

  // ---------- Right wing: TAESCOL ----------
  // Panel joints
  for (let i = 1; i < 4; i++) {
    const x = XP + i * (R - XP) / 4;
    pano('frente', x - 0.012, x + 0.012, 7.15, H, F - 0.012, 'liso', JUNTA);
    pano('frente', x - 0.012, x + 0.012, 5.35, 5.9, F - 0.012, 'liso', JUNTA);
  }
  pano('frente', XP, R, 7.13, 7.16, F - 0.014, 'liso', JUNTA);

  // Sign and red swoosh
  aviso('frente', 4.15, 6.65, 7.62, 8.2, F - 0.03, 'TAESCOL', { fondo: GRIS, tinta: AZUL });
  cuad([6.3, 7.72, F - 0.05], [6.42, 7.72, F - 0.05], [6.98, 8.36, F - 0.05], [6.84, 8.34, F - 0.05], 'liso', ROJO);
  cuad([6.42, 7.92, F - 0.055], [6.52, 7.86, F - 0.055], [6.86, 7.68, F - 0.055], [6.68, 7.68, F - 0.055], 'liso', ROJO);
  aviso('frente', 5.45, 6.75, 7.4, 7.6, F - 0.03, 'CARGO', { fondo: GRIS, tinta: ROJO });

  // Upper ribbon windows: pale group and longer dark group
  pano('frente', XP, R, 5.93, 7.08, F - 0.01, 'liso', GRIS_OSC);
  rejilla(2.85, 4.75, 5.98, 7.03, 3, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, F - 0.02, { vidrio: i === 1 ? VID : VID_CLARO, marco: MARCO, grosor: 0.05 });
  }, { margenX: 0.03, margenY: 0 });
  rejilla(4.95, 8.34, 5.98, 7.03, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, F - 0.02, { vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2 });
  }, { margenX: 0.025, margenY: 0 });
  caja(XP, R, 5.84, 5.93, F - 0.1, F, 'liso', 0xc4c9cc);

  // Projecting white canopy over the loading level
  inclinado(XP, R, 4.92, -0.75, 5.3, F, 'metal', BLANCO);
  caja(XP, R, 4.5, 4.92, -0.8, -0.72, 'metal', BLANCO);
  caja(XP, R, 4.5, 4.56, -0.72, F, 'metal', 0xc8cccd);
  caja(XP, XP + 0.05, 4.56, 4.92, -0.72, F, 'metal', BLANCO);
  caja(R - 0.05, R, 4.56, 4.92, -0.72, F, 'metal', BLANCO);
  for (let i = 1; i < 8; i++) {
    const x = XP + i * (R - XP) / 8;
    pano('frente', x - 0.012, x + 0.012, 4.5, 4.92, -0.815, 'liso', 0xbfc4c6);
  }

  // Ground floor: roller doors and a glazed office bay
  caja(XP, R, 0, 0.35, F - 0.04, F, 'concreto', ZOCALO);
  const puertas = [[2.98, 4.72], [4.98, 6.72]];
  for (const [a, b] of puertas) {
    caja(a - 0.08, b + 0.08, 0, 3.98, F - 0.07, F, 'metal', 0x737b82);
    pano('frente', a, b, 0.03, 3.9, F - 0.085, 'metal', 0xcfd3d5);
    for (let k = 1; k < 13; k++) {
      pano('frente', a, b, k * 0.3, k * 0.3 + 0.025, F - 0.095, 'liso', 0xa4aaae);
    }
    caja(a - 0.08, a + 0.04, 0, 1, F - 0.15, F, 'liso', 0xd7b02c);
    caja(b - 0.04, b + 0.08, 0, 1, F - 0.15, F, 'liso', 0xd7b02c);
  }
  ventana('frente', 7.0, 8.28, 2.8, 3.95, F, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 7.65, 8.28, 1.0, 2.5, F, { vidrio: VID, marco: MARCO });
  ventana('frente', 7.0, 7.52, 0.06, 2.5, F - 0.04, { vidrio: VID_OSC, marco: 0x9ba1a5 });

  // ---------- Right side ----------
  pano('der', F, B, 0, 0.35, R + 0.012, 'concreto', ZOCALO);
  pano('der', F, B, 4.7, 4.74, R + 0.012, 'liso', JUNTA);
  pano('der', F, B, 7.13, 7.16, R + 0.012, 'liso', JUNTA);
  pano('der', 1.9, 1.925, 0.35, H, R + 0.012, 'liso', JUNTA);

  // ---------- Left side: blank party wall ----------
  pano('izq', 1.3, B, 0, 0.35, L - 0.012, 'concreto', ZOCALO);
  pano('izq', 1.3, B, 4.7, 4.74, L - 0.012, 'liso', JUNTA);
  pano('izq', 1.3, B, 7.13, 7.16, L - 0.012, 'liso', JUNTA);

  // ---------- Back ----------
  pano('fondo', L, R, 0, 0.35, B + 0.012, 'concreto', ZOCALO);
  pano('fondo', L, R, 4.7, 4.74, B + 0.012, 'liso', JUNTA);
  rejilla(0.4, 8.1, 5.98, 7.03, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, { vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2 });
  }, { margenX: 0.08, margenY: 0 });
  for (const a of [0.7, 4.7]) {
    pano('fondo', a, a + 2.8, 0.02, 3.9, B + 0.025, 'metal', 0xc5cacc);
    for (let k = 1; k < 10; k++) {
      pano('fondo', a, a + 2.8, k * 0.39, k * 0.39 + 0.025, B + 0.035, 'liso', 0x9fa5a9);
    }
  }
  // Downpipes
  caja(0.2, 0.3, 0, 8.3, B, B + 0.08, 'metal', 0x969da2);
  caja(8.2, 8.3, 0, 8.3, B, B + 0.08, 'metal', 0x969da2);
}
