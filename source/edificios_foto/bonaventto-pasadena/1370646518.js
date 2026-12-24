export const medidas = { ancho: 11, fondo: 26.3, alto: 5.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x7d7e80, REJA = 0xa3a8aa, PORTON = 0xaab0b0, FASCIA = 0x62666d;
  const FILO = 0x92969a, BLANCO = 0xe4e4e1, PARED = 0x8b8e92, PIZARRA = 0x59606d;
  const VID = 0x5d6b75, MARCO = 0xc3c7c8, OSCURO = 0x3a3c40;
  const ZF = 4.5, ZB = 22.5, ZC = 10.2, XC = 7.5;

  // ---------- Ground slab of the whole lot ----------
  caja(0, 11, 0, 0.1, 0, 26.3, 'concreto', 0x9a968e);

  // ---------- House volumes, with recessed carport on the right ----------
  caja(0, XC, 0.1, 3.3, ZF, ZB, 'liso', PARED);
  caja(XC, 11, 0.1, 3.3, ZC, ZB, 'liso', BLANCO);
  caja(10.85, 11, 0.1, 3.3, ZF, ZC, 'liso', BLANCO);

  // ---------- Flat roof with deep grey fascia ----------
  caja(0, XC + 0.2, 3.3, 3.78, 3.5, ZB, 'liso', FASCIA);
  caja(XC + 0.2, 11, 3.3, 3.7, 3.7, ZB, 'liso', 0x6a6e75);
  caja(0, XC + 0.2, 3.78, 3.86, 3.42, ZB, 'metal', FILO);
  caja(XC + 0.2, 11, 3.7, 3.77, 3.62, ZB, 'metal', FILO);
  techo(0.15, XC, 3.7, ZB - 0.15, 3.875, 'concreto', 0x85868a);
  techo(XC + 0.35, 10.85, 3.9, ZB - 0.15, 3.785, 'concreto', 0x85868a);
  // roof parapets on party walls and back
  caja(0, 0.15, 3.86, 4.0, 4.2, ZB, 'concreto', 0x8c8d8f);
  caja(10.85, 11, 3.77, 4.0, 4.2, ZB, 'concreto', 0x8c8d8f);
  caja(0.15, 10.85, 3.7, 4.0, ZB - 0.15, ZB, 'concreto', 0x8c8d8f);
  // skylight
  caja(3.0, 5.4, 3.86, 4.1, 12.5, 15, 'metal', FILO);
  inclinado(3.05, 5.35, 4.12, 12.55, 4.32, 13.75, 'vidrio', 0x71828c);
  inclinado(3.05, 5.35, 4.32, 13.75, 4.12, 14.95, 'vidrio', 0x71828c);
  cuad([3.05, 4.1, 12.55], [3.05, 4.1, 14.95], [3.05, 4.32, 13.75], [3.05, 4.32, 13.75], 'metal', FILO);
  cuad([5.35, 4.1, 12.55], [5.35, 4.1, 14.95], [5.35, 4.32, 13.75], [5.35, 4.32, 13.75], 'metal', FILO);
  // black water tank
  caja(1.2, 2.1, 3.86, 4.5, 6.2, 7.1, 'liso', 0x202225);
  caja(1.1, 2.2, 4.5, 4.6, 6.1, 7.2, 'liso', 0x17191b);
  caja(1.4, 1.9, 4.6, 4.7, 6.4, 6.9, 'liso', 0x202225);
  // mast
  caja(0.72, 0.78, 3.86, 5.6, 5.4, 5.46, 'metal', 0xd8d8d6);
  caja(0.45, 1.05, 5.3, 5.34, 5.41, 5.45, 'metal', 0xd8d8d6);

  // ---------- House facade ----------
  caja(0, XC, 3.02, 3.3, ZF - 0.06, ZF, 'liso', 0x55585e);
  caja(0, 4.45, 0.1, 0.45, ZF - 0.05, ZF, 'liso', 0x6f7276);
  // tall windows with horizontal bars
  const vent = [[0.35, 1.95], [2.1, 2.95], [3.05, 4.4]];
  for (const [a, b] of vent) {
    ventana('frente', a, b, 0.5, 2.25, ZF, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', a, b, 2.3, 2.98, ZF, {vidrio: 0x8b979c, marco: MARCO, nx: 1, ny: 1});
    for (let k = 0; k < 3; k++) {
      const y = 2.45 + k * 0.17;
      caja(a, b, y, y + 0.05, ZF - 0.06, ZF, 'metal', BLANCO);
    }
  }
  caja(1.97, 2.08, 0.45, 3.02, ZF - 0.1, ZF, 'liso', PARED);
  // slate-blue panel in staggered blocks
  caja(4.5, 6.2, 0.1, 3.02, ZF - 0.08, ZF, 'liso', 0x484e59);
  const filas = 16, alt = 2.88 / filas;
  for (let j = 0; j < filas; j++) {
    const y0 = 0.12 + j * alt;
    const off = (j % 2) * 0.17;
    for (let i = 0; i < 5; i++) {
      const a = 4.52 + off + i * 0.34;
      const b = Math.min(a + 0.27, 6.18);
      if (b - a > 0.05) caja(a, b, y0, y0 + alt - 0.04, ZF - 0.14, ZF - 0.08, 'liso', (i + j) % 3 ? PIZARRA : 0x697180);
    }
  }
  // entrance door with glazing, round emblem above
  caja(6.22, 6.92, 0.1, 2.35, ZF - 0.06, ZF, 'metal', BLANCO);
  ventana('frente', 6.32, 6.82, 1.15, 2.2, ZF - 0.06, {vidrio: VID, marco: MARCO, ny: 3});
  caja(6.75, 6.8, 0.95, 1.1, ZF - 0.12, ZF - 0.06, 'metal', 0x55585c);
  caja(6.22, 6.92, 2.35, 3.02, ZF - 0.05, ZF, 'liso', 0x6d737d);
  for (let k = 0; k < 8; k++) {
    const t0 = k * Math.PI / 4, t1 = (k + 1) * Math.PI / 4, zc = ZF - 0.065;
    cuad([6.57, 2.7, zc], [6.57 + 0.18 * Math.cos(t0), 2.7 + 0.18 * Math.sin(t0), zc],
         [6.57 + 0.18 * Math.cos(t1), 2.7 + 0.18 * Math.sin(t1), zc], [6.57, 2.7, zc], 'liso', 0x27375c);
  }
  // white pillars framing the carport
  caja(6.95, 7.55, 0.1, 3.3, ZF - 0.45, ZF + 0.1, 'liso', BLANCO);
  caja(10.6, 11, 0.1, 3.3, ZF - 0.45, ZF + 0.1, 'liso', BLANCO);

  // ---------- Carport interior ----------
  pano('der', ZF + 0.1, ZC, 0.1, 3.3, XC + 0.01, 'liso', BLANCO);
  ventana('der', 5.6, 7.0, 1.0, 2.4, XC + 0.01, {vidrio: VID, marco: OSCURO, nx: 2});
  caja(7.8, 8.7, 0.1, 2.3, ZC - 0.06, ZC, 'metal', OSCURO);
  ventana('frente', 9.1, 10.5, 1.2, 2.4, ZC, {vidrio: VID, marco: OSCURO, nx: 2});
  caja(XC, 10.85, 3.1, 3.3, 7.2, 7.4, 'liso', 0xcfcfcc);

  // ---------- Front yard side walls ----------
  caja(0, 0.15, 0.1, 2.4, 0.15, ZF, 'concreto', MURO);
  caja(10.85, 11, 0.1, 2.4, 0.15, ZF, 'concreto', MURO);

  // ---------- Street wall with bar fence ----------
  const XG = 8.75;
  caja(0, XG, 0, 1.5, 0, 0.15, 'concreto', MURO);
  caja(0, 0.14, 0, 3.0, -0.04, 0.18, 'metal', PORTON);
  caja(XG - 0.12, XG, 1.5, 3.0, 0, 0.15, 'metal', REJA);
  caja(4.5, 4.62, 1.5, 3.0, 0, 0.15, 'metal', REJA);
  caja(0.14, XG, 1.5, 1.57, 0.02, 0.13, 'metal', REJA);
  caja(0.14, XG, 2.68, 2.73, 0.04, 0.11, 'metal', REJA);
  caja(0, XG, 2.9, 3.02, -0.02, 0.16, 'metal', REJA);
  for (let x = 0.25; x < XG - 0.16; x += 0.125) {
    if (x > 4.45 && x < 4.63) continue;
    caja(x, x + 0.04, 1.57, 2.9, 0.05, 0.1, 'metal', REJA);
  }

  // ---------- Sheet-metal garage gate ----------
  caja(XG, 11, 0.04, 2.9, 0.03, 0.12, 'metal', PORTON);
  caja(XG, 11, 2.88, 3.02, -0.02, 0.16, 'metal', REJA);
  caja(XG, 11, 0, 0.1, 0, 0.14, 'metal', 0x8d9394);
  for (const x of [XG, 9.84, 10.92]) caja(x, x + 0.08, 0.1, 2.88, -0.02, 0.03, 'metal', 0x989fa0);
  for (const y of [1.38, 2.75]) caja(XG, 11, y, y + 0.06, -0.01, 0.03, 'metal', 0x989fa0);
  caja(9.72, 9.8, 1.2, 1.36, -0.05, 0.03, 'metal', 0x4c5052);

  // ---------- Rear facade and patio (inferred) ----------
  ventana('fondo', 0.8, 3.0, 1.0, 2.5, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 4.0, 6.6, 0.15, 2.5, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 7.9, 10.1, 1.0, 2.5, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  caja(0, 0.15, 0.1, 2.6, ZB, 26.3, 'ladrillo', 0x9a5f48);
  caja(10.85, 11, 0.1, 2.6, ZB, 26.3, 'ladrillo', 0x9a5f48);
  caja(0.15, 10.85, 0.1, 2.6, 26.15, 26.3, 'ladrillo', 0x9a5f48);
}
