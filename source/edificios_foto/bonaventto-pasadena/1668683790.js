export const medidas = { ancho: 12.7, fondo: 19.5, alto: 6.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5b40, BR2 = 0x87503a, CREMA = 0xd2c9b4, MARCO = 0x55301f;
  const VID = 0xa9b0ae, OCRE = 0xa5653f, PUERTA = 0x34211b, GAR = 0x5f4037, GAR2 = 0x6d4b40;
  const ZL = 1.9, ZR = 0.15, ZG = 0.6, ZB = 11.1;

  // ---- Ground floor ----
  caja(0, 5.4, 0, 2.85, ZL, ZB, 'ladrillo', BR);
  caja(5.4, 6.6, 0, 2.85, 2.1, ZB, 'ladrillo', BR2);
  caja(6.6, 7.0, 0, 2.72, ZG - 0.05, ZB, 'ladrillo', BR);
  caja(7.0, 12.35, 0, 2.72, ZG + 0.2, ZB, 'ladrillo', BR2);
  caja(12.35, 12.7, 0, 2.72, ZG - 0.05, ZB, 'ladrillo', BR);

  // ---- Upper floor ----
  caja(0, 5.3, 2.85, 5.32, ZL, ZB, 'ladrillo', BR);
  caja(5.3, 12.7, 2.84, 5.32, ZR, ZB, 'ladrillo', BR);
  // left side wall that carries the eave
  caja(0, 0.25, 0, 5.32, 1.15, ZL, 'ladrillo', BR);

  // pale slab edge and soffit under the projecting upper floor
  caja(5.3, 12.7, 2.7, 2.84, 0.1, 2.1, 'concreto', CREMA);

  // ---- Flat roof with deep cream fascia ----
  caja(0, 5.3, 5.3, 5.8, 1.1, 11.2, 'concreto', CREMA);
  caja(5.3, 12.7, 5.3, 5.8, 0.03, 11.2, 'concreto', CREMA);
  techo(0.15, 5.3, 1.25, 11.05, 5.815, 'concreto', 0x77736b);
  techo(5.3, 12.55, 0.18, 11.05, 5.815, 'concreto', 0x77736b);
  // thin dark flashing on the roof edge
  caja(0, 5.3, 5.8, 5.85, 1.1, 1.2, 'metal', 0x6a625a);
  caja(5.3, 12.7, 5.8, 5.85, 0.03, 0.13, 'metal', 0x6a625a);
  caja(5.25, 5.35, 5.8, 5.85, 0.03, 1.2, 'metal', 0x6a625a);
  caja(0, 0.1, 5.8, 5.85, 1.1, 11.2, 'metal', 0x6a625a);
  caja(12.6, 12.7, 5.8, 5.85, 0.03, 11.2, 'metal', 0x6a625a);
  caja(0, 12.7, 5.8, 5.85, 11.1, 11.2, 'metal', 0x6a625a);
  // small dark dome / tank lid on the roof
  caja(10.6, 11.3, 5.8, 6.03, 1.2, 1.9, 'liso', 0x2b2d2e);
  caja(10.72, 11.18, 6.03, 6.13, 1.32, 1.78, 'liso', 0x2b2d2e);

  // Window with narrow side lights and a wide central pane
  function triple(a0, a1, y0, y1, p, lado){
    ventana('frente', a0, a0 + lado, y0, y1, p, {vidrio: VID, marco: MARCO});
    ventana('frente', a0 + lado, a1 - lado, y0, y1, p, {vidrio: 0xbcc0bb, marco: MARCO});
    ventana('frente', a1 - lado, a1, y0, y1, p, {vidrio: VID, marco: MARCO});
  }

  // ---- Upper right: two windows joined by an ochre panel ----
  triple(6.2, 8.3, 4.08, 5.15, ZR, 0.38);
  triple(9.65, 11.8, 4.08, 5.15, ZR, 0.36);
  pano('frente', 8.3, 9.65, 4.08, 5.15, ZR - 0.015, 'liso', OCRE);
  caja(6.13, 11.87, 3.98, 4.08, ZR - 0.12, ZR, 'liso', MARCO);
  pano('frente', 6.2, 11.8, 5.15, 5.3, ZR - 0.015, 'liso', 0x6b3f2c);

  // ---- Left recessed wall ----
  triple(0.75, 2.95, 3.98, 5.08, ZL, 0.36);
  caja(0.68, 3.02, 3.88, 3.98, ZL - 0.11, ZL, 'liso', MARCO);
  ventana('frente', 0.8, 2.65, 1.1, 2.6, ZL, {vidrio: VID, marco: MARCO, nx: 3});
  caja(0.74, 2.71, 1.0, 1.1, ZL - 0.12, ZL, 'ladrillo', BR2);
  // white security bars
  for (let i = 0; i < 14; i++) {
    const x = 0.9 + i * 0.126;
    caja(x, x + 0.018, 1.1, 2.6, ZL - 0.09, ZL - 0.06, 'metal', 0xcfcdc4);
  }
  for (let j = 0; j < 5; j++) {
    const y = 1.2 + j * 0.31;
    caja(0.82, 2.63, y, y + 0.018, ZL - 0.09, ZL - 0.06, 'metal', 0xcfcdc4);
  }
  // wall lamp
  caja(4.05, 4.2, 2.85, 3.08, ZL - 0.16, ZL, 'metal', 0x2a2523);

  // ---- Entrance ----
  caja(5.4, 6.6, 0, 0.12, 1.0, 2.1, 'ladrillo', 0x8a5444);
  pano('frente', 5.42, 6.6, 0.12, 2.7, 2.085, 'liso', PUERTA);
  ventana('frente', 5.45, 5.72, 0.25, 2.55, 2.08, {vidrio: 0x8f9896, marco: PUERTA});
  caja(5.78, 6.55, 0.12, 2.35, 2.02, 2.1, 'liso', 0x432a21);
  rejilla(5.83, 6.5, 0.22, 2.27, 2, 3, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 1.995, 2.02, 'liso', 0x4d3126);
  }, {margenX: 0.05, margenY: 0.06});
  caja(5.83, 5.87, 1.0, 1.25, 1.95, 2.02, 'metal', 0xb09a62);
  // house number plate
  pano('frente', 5.95, 6.2, 2.88, 2.99, ZR - 0.012, 'liso', 0x3e6b62);

  // ---- Wide garage door with vertical slats ----
  caja(7.0, 12.35, 0.04, 2.62, ZG + 0.08, ZG + 0.2, 'metal', 0x35231e);
  caja(7.0, 12.35, 2.6, 2.7, ZG, ZG + 0.2, 'metal', GAR);
  caja(7.0, 12.35, 0, 0.08, ZG + 0.03, ZG + 0.2, 'metal', GAR);
  const n = 28, paso = 5.35 / n;
  for (let i = 0; i < n; i++) {
    const x = 7.0 + i * paso;
    caja(x + 0.018, x + paso - 0.018, 0.08, 2.6, ZG + 0.03, ZG + 0.08, 'metal', i % 2 ? GAR : GAR2);
  }
  caja(9.72, 9.95, 1.2, 1.26, ZG - 0.01, ZG + 0.03, 'metal', 0x2b1d19);

  // ---- Rear service wing along the right boundary (inferred) ----
  caja(9.45, 12.7, 0, 2.75, ZB, 19.4, 'ladrillo', BR2);
  caja(9.42, 12.7, 2.75, 3.0, 11.2, 19.5, 'concreto', CREMA);
  techo(9.55, 12.6, 11.25, 19.4, 3.015, 'concreto', 0x77736b);
  for (let i = 0; i < 3; i++) {
    const z = 12.2 + i * 2.4;
    ventana('izq', z, z + 1.4, 1.0, 2.3, 9.45, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 10.3, 11.8, 1.0, 2.3, 19.4, {vidrio: VID, marco: MARCO, nx: 2});

  // ---- Back facade (inferred) ----
  ventana('fondo', 0.9, 2.9, 3.9, 5.1, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 4.0, 5.4, 4.1, 5.1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 6.6, 8.6, 3.9, 5.1, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 10.0, 12.0, 3.9, 5.1, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 0.9, 4.3, 0.1, 2.4, ZB, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('fondo', 6.9, 8.6, 1.0, 2.4, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  caja(5.2, 6.1, 0, 2.2, ZB, ZB + 0.05, 'liso', PUERTA);
  caja(0, 9.42, 2.75, 2.87, ZB, ZB + 0.08, 'concreto', CREMA);
}
