export const medidas = { ancho: 18.2, fondo: 124.1, alto: 10.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfc3a0, CREMA2 = 0xc4b48c, BLANCO = 0xd3d8da, LAD = 0x9a5f48, LAD2 = 0x8a5140;
  const MARRON = 0x6e4438, FASCIA = 0xb5aa8c, TEJA = 0x85857f, TEJA2 = 0x74746f, VID = 0x4a545c;
  const MB = 0xe4e2da, GRIS = 0x9a9a94;
  const X0 = 7.25, X1 = 18.1, F = 0.2, B = 15.5, R = 8.2, YP = 3.35, YE = 5.75, YR = 8.2;

  // ---------- MAIN HOUSE: volumes ----------
  caja(X0, X1, 0, YP, F, B, 'liso', CREMA);
  caja(X0, 13.8, YP, YE, 1.5, B, 'liso', CREMA);
  caja(13.8, X1, YP, YE, F, B, 'liso', CREMA);
  caja(X0, X1, YE, 5.9, F, B, 'liso', CREMA);
  // brick piers framing the recessed balconies
  caja(X0, 7.63, YP, YE, F, 1.5, 'liso', CREMA2);
  pano('frente', X0, 7.63, YP, YE, F - 0.02, 'ladrillo', LAD);
  caja(10.5, 10.92, YP, YE, F, 1.5, 'ladrillo', LAD);
  caja(13.2, 13.8, YP, YE, F - 0.03, 1.5, 'ladrillo', LAD);
  // brick lower facade and balcony slab edge
  caja(X0, 13.8, 0, YP - 0.12, F - 0.05, F, 'ladrillo', LAD);
  caja(X0, 13.8, YP - 0.12, YP + 0.03, F - 0.1, F + 0.1, 'concreto', 0xa39a8a);

  // white party wall on the right
  caja(X1, 18.15, 0, 5.9, F, B, 'liso', BLANCO);

  // gables
  for (const g of [[18.15, BLANCO], [X0, CREMA]]) {
    cuad([g[0], 5.9, F], [g[0], 5.9, B], [g[0], YR, R], [g[0], 6.5, F], 'liso', g[1]);
  }

  // ---------- ROOF ----------
  const ZF = -0.42, YF = 6.38, ZB = 15.75, YB = 5.92;
  const n = 34, xa = 7.2, xb = 18.19, w = (xb - xa) / n;
  for (let i = 0; i < n; i++) {
    const a = xa + i * w, b = a + w, c = i % 2 ? TEJA : TEJA2, h = i % 2 ? 0.04 : 0;
    cuad([a, YF + h, ZF], [b, YF + h, ZF], [b, YR + h, R], [a, YR + h, R], 'concreto', c);
    cuad([a, YR + h, R], [b, YR + h, R], [b, YB + h, ZB], [a, YB + h, ZB], 'concreto', c);
  }
  caja(xa, xb, YR - 0.05, YR + 0.09, R - 0.15, R + 0.15, 'concreto', 0x8f8f89);
  // thin edge trims along the gables
  for (const t of [[7.2, MARRON], [18.18, 0x8d9294]]) {
    cuad([t[0], YF - 0.16, ZF], [t[0], YF + 0.05, ZF], [t[0], YR + 0.05, R], [t[0], YR - 0.16, R], 'liso', t[1]);
    cuad([t[0], YR - 0.16, R], [t[0], YR + 0.05, R], [t[0], YB + 0.05, ZB], [t[0], YB - 0.16, ZB], 'liso', t[1]);
  }
  // deep concrete fascia and soffit at the front
  caja(7.2, 18.18, YE, 5.9, -0.6, F, 'concreto', FASCIA);
  caja(7.2, 18.18, 5.9, 6.48, -0.6, -0.4, 'concreto', FASCIA);
  caja(7.2, 18.18, 6.42, 6.5, -0.64, -0.38, 'concreto', 0x8f8870);
  caja(7.2, 7.4, 5.9, 6.4, -0.4, F, 'concreto', FASCIA);
  caja(17.98, 18.18, 5.9, 6.4, -0.4, F, 'concreto', FASCIA);
  caja(7.2, 7.45, 6.4, 6.8, -0.6, 0.1, 'concreto', FASCIA);
  // rain stains on the fascia
  for (let i = 0; i < 18; i++) {
    const a = 7.5 + i * 0.58, l = 0.12 + ((i * 7) % 5) * 0.06;
    pano('frente', a, a + 0.14 + (i % 3) * 0.06, 6.42 - l, 6.42, -0.61, 'concreto', 0x968c72);
  }
  // rear eave
  caja(X0, 18.15, 5.72, 5.9, B, 15.72, 'concreto', FASCIA);

  // ---------- BRICK WATER TANK AND ANTENNA ----------
  caja(10.15, 11.95, 7, 8.45, 9.1, 10.9, 'liso', 0xc9c6bb);
  caja(10, 12.1, 8.4, 9.62, 9, 11, 'ladrillo', LAD2);
  caja(9.95, 12.15, 9.62, 9.72, 8.95, 11.05, 'concreto', 0x6f5a4e);
  caja(10.08, 10.12, 9.7, 10.45, 9.3, 9.34, 'metal', GRIS);
  caja(9.75, 10.5, 10.3, 10.33, 9.3, 9.34, 'metal', GRIS);
  caja(9.88, 10.35, 10.12, 10.15, 9.3, 9.34, 'metal', GRIS);

  // ---------- MAIN FACADE, UPPER FLOOR ----------
  // balcony 1: wide window
  ventana('frente', 7.8, 10.25, 3.75, 5.6, 1.5, {vidrio: VID, marco: 0x8b7a68, nx: 4, ny: 1});
  // balcony 2: window and white door
  ventana('frente', 11.05, 12.25, 3.95, 5.6, 1.5, {vidrio: VID, marco: MB, nx: 4, ny: 3, grosor: 0.05});
  ventana('frente', 12.35, 13.1, 3.4, 5.6, 1.5, {vidrio: 0x7b858a, marco: MB, nx: 2, ny: 3});
  baranda('frente', 7.63, 10.5, YP + 0.03, F + 0.03, {alto: 0.92, color: 0xeeece4, cada: 0.13});
  baranda('frente', 10.92, 13.2, YP + 0.03, F + 0.03, {alto: 0.92, color: 0xeeece4, cada: 0.13});
  for (const b of [[7.63, 10.5], [10.92, 13.2]]) {
    caja(b[0], b[1], 3.76, 3.8, F, F + 0.05, 'metal', 0xeeece4);
  }
  // two windows sharing a brown surround and sill
  for (const v of [[14.25, 15.6], [15.98, 17.35]]) {
    caja(v[0] - 0.1, v[1] + 0.1, 4.25, 5.68, F - 0.04, F, 'liso', MARRON);
    ventana('frente', v[0], v[1], 4.33, 5.6, F - 0.04, {vidrio: VID, marco: 0xd8d4c8, nx: 3, ny: 1, grosor: 0.05});
  }
  caja(14.1, 17.5, 4.13, 4.27, F - 0.14, F, 'liso', MARRON);

  // ---------- GROUND FLOOR ----------
  ventana('frente', 7.9, 10.2, 0.9, 2.5, F - 0.05, {vidrio: VID, marco: MB, nx: 4, ny: 1});
  caja(11.05, 12.15, 0, 2.35, F - 0.09, F, 'liso', 0x5a3a2c);
  ventana('frente', 12.25, 12.8, 0.3, 2.35, F - 0.05, {vidrio: VID, marco: MB, ny: 3});
  ventana('frente', 14.3, 17.5, 0.8, 2.45, F, {vidrio: VID, marco: MB, nx: 5, ny: 1});
  // small slate canopy over the entrance
  inclinado(10.8, 13.9, 2.75, -0.95, 3.2, F, 'concreto', 0x77787a);
  caja(10.8, 13.9, 2.62, 2.76, -0.95, F, 'concreto', 0x8d8a82);
  caja(10.85, 11.05, 0, 2.65, -0.9, -0.7, 'ladrillo', LAD);
  caja(13.65, 13.85, 0, 2.65, -0.9, -0.7, 'ladrillo', LAD);
  // slanted glass roof beside it
  inclinado(14, 18.05, 2.7, -1.2, 3.12, F, 'vidrio', 0x8d999c);
  for (let i = 0; i < 5; i++) {
    const x = 14 + i * 0.995;
    cuad([x, 2.73, -1.2], [x + 0.07, 2.73, -1.2], [x + 0.07, 3.15, F], [x, 3.15, F], 'metal', MB);
  }
  caja(14, 18.05, 2.6, 2.72, -1.24, -1.16, 'metal', MB);
  caja(14, 14.08, 0, 2.62, -1.24, -1.16, 'metal', MB);
  caja(17.97, 18.05, 0, 2.62, -1.24, -1.16, 'metal', MB);

  // ---------- LEFT SIDE ----------
  for (const v of [[2.1, 3.5], [10.6, 12]]) {
    caja(X0 - 0.03, X0, 4.1, 5.55, v[0] - 0.1, v[1] + 0.1, 'liso', MARRON);
    ventana('izq', v[0], v[1], 4.2, 5.45, X0 - 0.03, {vidrio: VID, marco: MB, nx: 3, ny: 2, grosor: 0.05, saliente: 0.02});
  }
  ventana('izq', 2.1, 3.9, 0.9, 2.4, X0, {vidrio: VID, marco: MB, nx: 3, ny: 1, saliente: 0.04});
  ventana('izq', 9.8, 12, 0.9, 2.4, X0, {vidrio: VID, marco: MB, nx: 4, ny: 1, saliente: 0.04});
  caja(7.2, X0, 0, YE, 0.5, 0.56, 'metal', 0xd8d4c8);

  // ---------- REAR OF THE HOUSE ----------
  for (const v of [[11.4, 13], [14.6, 16.4]]) {
    ventana('fondo', v[0], v[1], 4.1, 5.4, B, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
    ventana('fondo', v[0], v[1], 0.9, 2.4, B, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
  }

  // ---------- BRICK REAR WING (seen past the left side) ----------
  caja(6.2, 10.5, 0, 5.6, B, 29.4, 'ladrillo', LAD);
  caja(6.15, 10.5, 5.6, 5.85, B, 29.45, 'concreto', FASCIA);
  ventana('frente', 6.35, 7.05, 3.9, 5.2, B, {vidrio: VID, marco: MB, nx: 2, ny: 1});
  for (let i = 0; i < 4; i++) {
    const z = 16.8 + i * 3.1;
    ventana('izq', z, z + 1.7, 3.9, 5.2, 6.2, {vidrio: VID, marco: MB, nx: 3, ny: 1});
    ventana('izq', z, z + 1.7, 0.9, 2.3, 6.2, {vidrio: VID, marco: MB, nx: 3, ny: 1});
  }
  caja(10.5, 12.3, 0, 5.6, 27.35, 29.1, 'liso', CREMA2);
  caja(10.5, 12.3, 5.6, 5.8, 27.35, 29.1, 'concreto', FASCIA);

  // ---------- CREAM FLAT-ROOFED BACK BLOCK ----------
  caja(12.3, 18.05, 0, 5.8, 27.4, 48, 'liso', CREMA2);
  caja(12.3, 18.12, 5.8, 6.05, 27.35, 48.05, 'concreto', FASCIA);
  caja(12.5, 18.1, 6.05, 6.6, 40, 47.9, 'liso', CREMA);
  caja(12.45, 18.14, 6.6, 6.75, 39.95, 47.95, 'concreto', FASCIA);
  caja(18.05, 18.12, 0, 5.8, 27.4, 28.3, 'ladrillo', LAD);
  for (let i = 0; i < 4; i++) {
    const z = 29.6 + i * 4.6;
    caja(18.05, 18.08, 3.8, 5.2, z - 0.1, z + 2.3, 'liso', MARRON);
    ventana('der', z, z + 2.2, 3.9, 5.1, 18.08, {vidrio: VID, marco: MB, nx: 4, ny: 1});
    ventana('der', z, z + 2.2, 1, 2.3, 18.05, {vidrio: VID, marco: MB, nx: 4, ny: 1});
  }
  for (const v of [[13, 14.8], [15.7, 17.5]]) {
    ventana('frente', v[0], v[1], 3.9, 5.1, 27.4, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
    ventana('frente', v[0], v[1], 1, 2.3, 27.4, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
    ventana('fondo', v[0], v[1], 3.9, 5.1, 48, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
  }

  // ---------- LOW WHITE REAR OUTBUILDINGS ----------
  caja(10.8, 18.05, 0, 2.9, 48, 65, 'liso', BLANCO);
  caja(10.75, 18.12, 2.9, 3.05, 48, 65, 'concreto', GRIS);
  caja(5, 18.05, 0, 2.9, 65, 85.8, 'liso', BLANCO);
  caja(4.95, 18.12, 2.9, 3.05, 65, 85.85, 'concreto', GRIS);
  for (let i = 0; i < 5; i++) {
    const x = 6.9 + i * 2.2;
    ventana('fondo', x, x + 1.4, 1, 2.2, 85.8, {vidrio: VID, marco: MB, nx: 2, ny: 1, saliente: 0.04});
  }

  // low oblique annex filling the left corner of the lot (walls follow the outline)
  cuad([10.8, 0, 53.9], [0.1, 0, 58.32], [0.1, 2.9, 58.32], [10.8, 2.9, 53.9], 'liso', BLANCO);
  cuad([0.1, 0, 58.32], [5, 0, 65], [5, 2.9, 65], [0.1, 2.9, 58.32], 'liso', BLANCO);
  cuad([10.8, 2.9, 53.9], [0.1, 2.9, 58.32], [5, 2.9, 65], [10.8, 2.9, 65], 'concreto', GRIS);

  // long narrow service wing running to the back end of the lot
  caja(4.85, 6.35, 0, 2.5, 85.8, 123.65, 'ladrillo', LAD);
  caja(4.8, 6.4, 2.5, 2.65, 85.8, 123.7, 'concreto', GRIS);
}
