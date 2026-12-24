export const medidas = { ancho: 13.6, fondo: 18.3, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xc9c5bd, MURO2 = 0xd3cfc7, REMATE = 0x77756f, CUB = 0x9a9892;
  const MARCO = 0xe4e4e0, VID = 0x3b4245, VIDB = 0x252d32, ESMER = 0x59656c;
  const XL = 4.42, XM = 8.6, XR = 13.35, ZF = 0.1, ZB = 0.5, ZE = 18.0;

  // ---------- LOW WING (blank wall with glass blocks) ----------
  const HL = 3.85;
  caja(XL, XM, 0, HL, ZB, 5.45, 'liso', MURO2);
  caja(0.06, XM, 0, HL, 5.45, ZE, 'liso', MURO2);
  // coping
  caja(XL - 0.06, XM, HL, HL + 0.07, ZB - 0.07, 5.45, 'concreto', REMATE);
  caja(0.04, XM, HL, HL + 0.07, 5.4, ZE, 'concreto', REMATE);

  // ---------- SET-BACK CLERESTORY VOLUME ----------
  const HC = 5.0;
  caja(5.0, XM, HL, HC, 2.4, 6.6, 'liso', MURO);
  caja(0.1, XM, HL, HC, 6.6, ZE - 0.05, 'liso', MURO);
  // projecting fascia and its soffit
  caja(4.7, XM, 4.58, 5.08, 2.0, 6.25, 'liso', MURO2);
  cuad([4.7, 4.58, 2.0], [XM, 4.58, 2.0], [XM, 4.58, 6.25], [4.7, 4.58, 6.25], 'liso', 0xa9a69f);
  caja(0.06, XM, 4.58, 5.08, 6.25, ZE - 0.02, 'liso', MURO2);
  cuad([0.06, 4.58, 6.25], [4.7, 4.58, 6.25], [4.7, 4.58, 6.6], [0.06, 4.58, 6.6], 'liso', 0xa9a69f);
  // light corrugated roof
  caja(4.66, XM, 5.08, 5.14, 1.95, 6.2, 'metal', 0xc4c2bc);
  caja(0.05, XM, 5.08, 5.14, 6.2, ZE, 'metal', 0xc4c2bc);
  for (let i = 0; i < 20; i++) {
    const x = 4.72 + i * 0.194;
    caja(x, x + 0.09, 5.14, 5.18, 1.95, 6.2, 'metal', 0xd2d0ca);
  }
  // clerestory windows
  ventana('frente', 5.2, 6.15, 3.96, 4.5, 2.4, {vidrio: VID, marco: MARCO, grosor: 0.04, nx: 2});
  ventana('frente', 6.55, 7.6, 3.96, 4.5, 2.4, {vidrio: VID, marco: MARCO, grosor: 0.04, nx: 2});
  ventana('frente', 7.8, 8.5, 3.96, 4.5, 2.4, {vidrio: VID, marco: MARCO, grosor: 0.04, nx: 3});
  ventana('frente', 0.5, 1.9, 3.96, 4.5, 6.6, {vidrio: VID, marco: MARCO, grosor: 0.04, nx: 2});
  ventana('frente', 2.15, 2.8, 3.96, 4.5, 6.6, {vidrio: VID, marco: MARCO, grosor: 0.04});
  ventana('frente', 3.05, 4.6, 3.96, 4.5, 6.6, {vidrio: VID, marco: MARCO, grosor: 0.04, nx: 3});
  ventana('izq', 2.8, 4.2, 3.96, 4.5, 5.0, {vidrio: VID, marco: MARCO, grosor: 0.04, nx: 2});

  // ---------- GLASS BLOCKS ----------
  const B = 0.18;
  const bloque = (x, y) => {
    pano('frente', x, x + B, y, y + B, ZB - 0.012, 'liso', 0xe2e2dc);
    pano('frente', x + 0.02, x + B - 0.02, y + 0.02, y + B - 0.02, ZB - 0.024, 'vidrio', 0x84969b);
  };
  for (let i = 0; i < 7; i++) bloque(4.68 + i * B, 1.95);
  for (let j = 1; j < 5; j++) for (let i = 0; i < 3; i++) bloque(4.68 + i * B, 1.95 - j * B);
  for (let i = 0; i < 7; i++) bloque(6.95 + i * B, 1.95);
  for (let j = 1; j < 5; j++) for (let i = 4; i < 7; i++) bloque(6.95 + i * B, 1.95 - j * B);

  // meter box by the junction, intercom at the left corner
  caja(8.27, 8.58, 1.0, 1.85, ZB - 0.12, ZB, 'metal', 0x85867f);
  pano('frente', 8.33, 8.52, 1.42, 1.75, ZB - 0.135, 'liso', 0x3d4440);
  pano('frente', 8.38, 8.47, 1.52, 1.64, ZB - 0.145, 'liso', 0xd8dad2);
  caja(4.47, 4.63, 1.1, 1.5, ZB - 0.12, ZB, 'metal', 0x9b9c98);
  // base course
  caja(XL, XM, 0, 0.12, ZB - 0.03, ZB, 'concreto', 0x9b958b);

  // side wall and driveway front (behind the gate)
  ventana('izq', 1.7, 3.3, 1.45, 2.35, XL, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 0.45, 1.45, 0.05, 2.3, 5.45, {vidrio: VIDB, marco: MARCO, ny: 2});
  ventana('frente', 1.9, 3.9, 1.1, 2.35, 5.45, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- TWO-STOREY VOLUME ----------
  const H2 = 6.55, HS = 3.15;
  // ground floor, set back beneath the upper floor
  caja(XM, XR, 0, HS, ZB, 3.05, 'liso', MURO);
  // upper floor
  caja(XM, XR, HS, H2, ZF, 3.05, 'liso', MURO);
  cuad([XM, HS, ZF], [XR, HS, ZF], [XR, HS, ZB], [XM, HS, ZB], 'liso', 0xaaa79f);
  // body narrowed by the side patio, then the rear body
  caja(XM, 11.75, 0, H2, 3.05, 6.7, 'liso', MURO);
  caja(XM, XR, 0, H2, 6.7, ZE, 'liso', MURO);
  // roof edge
  caja(XM - 0.05, XR + 0.03, H2, H2 + 0.08, ZF - 0.05, 3.08, 'concreto', REMATE);
  caja(XM - 0.05, 11.78, H2, H2 + 0.08, 3.08, 6.67, 'concreto', REMATE);
  caja(XM - 0.05, XR + 0.03, H2, H2 + 0.08, 6.67, ZE + 0.03, 'concreto', REMATE);
  techo(XM + 0.12, XR - 0.12, ZF + 0.12, 2.95, H2 + 0.095, 'concreto', CUB);
  techo(XM + 0.12, 11.65, 2.95, 6.8, H2 + 0.095, 'concreto', CUB);
  techo(XM + 0.12, XR - 0.12, 6.8, ZE - 0.12, H2 + 0.095, 'concreto', CUB);

  // upper windows: wide two-pane bay plus the next bay, low transom strip
  const bahia = (a, b, n) => {
    ventana('frente', a, b, 4.17, 5.55, ZF, {vidrio: VID, marco: MARCO, grosor: 0.07, nx: n});
    ventana('frente', a, b, 3.96, 4.19, ZF, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: n});
    caja(a - 0.04, b + 0.04, 3.9, 3.96, ZF - 0.09, ZF, 'metal', MARCO);
  };
  bahia(8.88, 11.82, 2);
  bahia(11.9, 13.25, 1);

  // ground floor glazing: four bays, frosted film, double rail
  const G0 = 8.75, G1 = 13.3;
  ventana('frente', G0, G1, 1.65, 3.12, ZB, {vidrio: VIDB, marco: MARCO, nx: 4, saliente: 0.07});
  ventana('frente', G0, G1, 0.8, 1.55, ZB, {vidrio: VIDB, marco: MARCO, nx: 4, saliente: 0.07});
  rejilla(G0, G1, 1.72, 2.78, 4, 1, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.04, a1 - 0.04, y0, y1, ZB - 0.045, 'vidrio', ESMER);
  });
  caja(G0, G1, 1.55, 1.65, ZB - 0.05, ZB, 'metal', 0xb9bab6);
  caja(G0 - 0.03, G1 + 0.03, 0.74, 0.8, ZB - 0.1, ZB, 'metal', MARCO);
  // tiled plinth with black band
  caja(G0 - 0.1, XR, 0, 0.74, ZB - 0.05, ZB, 'liso', 0x9a7355);
  pano('frente', G0 - 0.1, XR, 0.36, 0.47, ZB - 0.062, 'liso', 0x1f1d1c);
  for (let x = 9.0; x < 13.3; x += 0.35) {
    pano('frente', x, x + 0.012, 0, 0.36, ZB - 0.06, 'liso', 0x6d503c);
    pano('frente', x, x + 0.012, 0.47, 0.74, ZB - 0.06, 'liso', 0x6d503c);
  }

  // small roof posts, corner camera and floodlight
  for (const x of [8.75, 10.2, 11.0]) {
    caja(x, x + 0.08, H2 + 0.08, H2 + 0.23, ZF + 0.02, ZF + 0.1, 'metal', 0x4c4c4a);
  }
  caja(8.93, 8.97, H2 + 0.08, H2 + 0.36, ZF + 0.02, ZF + 0.06, 'metal', 0x55585a);
  caja(8.87, 9.03, H2 + 0.3, H2 + 0.42, ZF - 0.08, ZF + 0.12, 'metal', 0x6c7072);
  caja(8.68, 8.76, 6.02, 6.3, ZF - 0.08, ZF, 'metal', 0xd9d9d4);
  caja(8.52, 8.76, 6.06, 6.22, ZF - 0.3, ZF - 0.06, 'metal', 0xd9d9d4);

  // ---------- SIDE PATIO, RIGHT SIDE AND BACK (inferred) ----------
  ventana('der', 3.7, 6.0, 3.98, 5.5, 11.75, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 3.7, 6.0, 0.8, 2.6, 11.75, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 9.1, 10.8, 3.98, 5.5, ZE, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 11.2, 12.9, 3.98, 5.5, ZE, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 9.1, 10.8, 0.9, 2.5, ZE, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 11.2, 12.9, 0.9, 2.5, ZE, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 1.2, 3.2, 1.0, 2.4, ZE, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 4.8, 6.8, 1.0, 2.4, ZE, {vidrio: VID, marco: MARCO, nx: 2});

  // light rooftop volume behind the clerestory
  caja(5.4, XM, 5.1, 6.15, 9.5, 14.5, 'liso', 0xd8d5ce);
  caja(5.35, XM, 6.15, 6.22, 9.45, 14.55, 'concreto', 0xb5b2ab);
}
