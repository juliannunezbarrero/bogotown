export const medidas = { ancho: 21.9, fondo: 35.9, alto: 26.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694a, LADO = 0x96593e, NEGRO = 0x24272a, MARCO = 0x4a4d4a;
  const VID = 0x39424a, VCLARO = 0x8799a5, GRAVA = 0x8a8781, OLIVA = 0x7d6a3c, CONC = 0x9a978f;
  const XI = 3.1, XD = 17.4, ZF = 0.5, XE = 7.4, ZB = 21.6, XB = 0.9;
  const sill = (n) => 5.0 + (n - 2) * 3.1; // sill of storey n (2..7)
  const HV = 1.6;
  const soffit = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- MAIN VOLUMES ----------
  caja(XI, XD, 6.9, 19.6, ZF, ZB, 'ladrillo', LAD);        // storeys 3-6
  caja(XE, XD, 3.6, 6.9, ZF, ZB, 'ladrillo', LAD);         // storey 2, overhanging the shop
  caja(XE, XD, 0, 3.6, 2.0, ZB, 'ladrillo', LAD);          // ground floor, set back
  caja(XI, XE, 0, 6.9, 5.0, ZB, 'ladrillo', LAD);          // left flank, lower levels
  caja(XE, XD, 19.6, 22.6, ZF, ZB, 'ladrillo', LAD);       // storey 7, right part only
  caja(XI, XE, 19.6, 23.0, 13.0, 16.5, 'ladrillo', LAD);   // step beside the tower
  caja(XI, 8.5, 19.6, 25.8, 16.5, ZB, 'ladrillo', LAD);    // stair tower
  caja(XI, XD, 0, 22.6, ZB, 31.5, 'ladrillo', LAD);        // rear body
  caja(XB, 3.2, 3.6, 22.6, ZB, 35.9, 'ladrillo', LAD);     // rear left volume, projecting
  caja(2.2, 3.2, 0, 3.6, ZB, 35.9, 'ladrillo', LADO);      // its recessed ground floor
  caja(XB, 2.2, 0, 3.6, 33.8, 35.9, 'ladrillo', LAD);
  caja(17.1, XD, 0, 3.6, ZF, 2.0, 'ladrillo', LAD);        // right end wall of the shop

  // soffits
  soffit(XE, XD, ZF, 2.0, 3.59, 'liso', 0x4a4540);
  soffit(XI, XE, ZF, 2.5, 6.89, 'liso', 0x4a4540);
  soffit(XB, 2.2, ZB, 33.8, 3.59, 'liso', 0x4a4540);

  // ---------- ROOFS AND PARAPETS ----------
  techo(XE, XD, ZF, 31.5, 22.63, 'concreto', GRAVA);
  techo(XB, XE, ZB, 31.5, 22.63, 'concreto', GRAVA);
  techo(XB, 3.2, 31.5, 35.9, 22.63, 'concreto', GRAVA);
  techo(XI, XE, ZF, 13.0, 19.63, 'concreto', GRAVA);
  techo(XI + 0.2, 8.3, 16.7, ZB - 0.2, 25.83, 'concreto', GRAVA);
  const par = (x0, x1, z0, z1, y0, y1) => caja(x0, x1, y0, y1, z0, z1, 'ladrillo', LAD);
  par(XE, XD, ZF, ZF + 0.2, 22.6, 23);
  par(XD - 0.2, XD, ZF, 31.5, 22.6, 23);
  par(3.2, XD, 31.3, 31.5, 22.6, 23);
  par(XE, XE + 0.2, ZF, 13, 22.6, 23);
  par(XB, XB + 0.2, ZB, 35.9, 22.6, 23);
  par(XB, 3.2, 35.7, 35.9, 22.6, 23);
  par(3.0, 3.2, 31.5, 35.9, 22.6, 23);
  par(XB, XI, ZB, ZB + 0.2, 22.6, 23);
  par(XI, XE, ZF, ZF + 0.2, 19.6, 19.95);
  par(XI, XI + 0.2, ZF, 13, 19.6, 19.95);
  par(XI, 8.5, 16.5, 16.7, 25.8, 26.1);
  par(XI, 8.5, ZB - 0.2, ZB, 25.8, 26.1);
  par(XI, XI + 0.2, 16.5, ZB, 25.8, 26.1);
  par(8.3, 8.5, 16.5, ZB, 25.8, 26.1);
  baranda('frente', XE + 0.1, XD - 0.1, 23, ZF + 0.1, {alto: 0.8, color: 0xb9bec0, cada: 0.9});
  baranda('der', ZF + 0.1, 12, 23, XD - 0.1, {alto: 0.8, color: 0xb9bec0, cada: 1.2});
  baranda('frente', XI + 0.1, XE, 19.95, ZF + 0.1, {alto: 0.6, color: 0x4b4e50, cada: 1.1});
  baranda('izq', ZB + 0.2, 35.7, 23, XB + 0.1, {alto: 0.8, color: 0x5b5e60, cada: 1.2});
  // rooftop machine room
  caja(11, 14.5, 22.6, 24.4, 20, 25, 'concreto', CONC);

  // ---------- GLASS CROWN ABOVE THE LOUVRED BAY ----------
  const c0 = 4.5, c1 = 13.0;
  cuad([XI + 0.2, 19.6, c0], [XI + 0.2, 19.6, c1], [XI + 0.2, 22.2, c1], [XI + 0.2, 22.2, c0], 'vidrio', 0x2c343a);
  cuad([XI + 0.2, 19.6, c0], [XE, 19.6, c0], [XE, 23.0, c0], [XI + 0.2, 22.2, c0], 'vidrio', 0x2c343a);
  cuad([XI + 0.2, 22.2, c0], [XE, 23.0, c0], [XE, 23.0, c1], [XI + 0.2, 22.2, c1], 'vidrio', 0x7d958c);
  for (let i = 0; i <= 6; i++) {
    const z = c0 + i * (c1 - c0 - 0.08) / 6;
    caja(XI + 0.12, XI + 0.22, 19.6, 22.25, z, z + 0.08, 'metal', NEGRO);
    cuad([XI + 0.2, 22.24, z], [XE, 23.04, z], [XE, 23.04, z + 0.1], [XI + 0.2, 22.24, z + 0.1], 'metal', 0x9ba8a0);
  }
  caja(XI + 0.1, XI + 0.25, 22.15, 22.28, c0, c1, 'metal', 0x9ba8a0);
  caja(XI + 0.12, XI + 0.22, 20.9, 21.0, c0, c1, 'metal', NEGRO);

  // ---------- MAIN FACADE WINDOWS ----------
  for (let n = 2; n <= 7; n++) {
    for (let c = 0; c < 4; c++) {
      if (c === 0 && (n === 2 || n === 7)) continue;
      const a = 5.0 + c * 3.1, y = sill(n);
      ventana('frente', a, a + 1.6, y, y + HV, ZF, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.07});
      pano('frente', a + 0.14, a + 1.46, y + HV - 0.55, y + HV - 0.12, ZF - 0.035, 'vidrio', 0x687078);
    }
  }

  // ---------- RIGHT FACADE WINDOWS ----------
  for (let n = 2; n <= 7; n++) {
    for (let c = 0; c < 9; c++) {
      const a = 1.8 + c * 3.4, y = sill(n);
      ventana('der', a, a + 1.3, y + 0.05, y + HV, XD, {vidrio: VCLARO, marco: MARCO, grosor: 0.09});
    }
  }

  // ---------- DOUBLE-HEIGHT CORNER ENTRANCE ----------
  caja(XI + 0.08, XE, 0, 6.9, 2.5, 5.0, 'vidrio', 0x2b3338);
  ventana('frente', XI + 0.08, XE, 0.12, 6.88, 2.5, {vidrio: 0x2f383e, marco: NEGRO, grosor: 0.1, nx: 4, ny: 2});
  ventana('izq', 2.5, 5.0, 0.12, 6.88, XI + 0.08, {vidrio: 0x2f383e, marco: NEGRO, grosor: 0.1, nx: 2, ny: 2});
  aviso('frente', 3.5, 6.0, 3.05, 3.4, 2.38, 'AV. CARRERA 15', {fondo: 0x24292c, tinta: 0xe8e8e8});
  caja(XI, 17.1, 0, 0.12, ZF, 2.5, 'concreto', 0x77746f);

  // ---------- SHOPFRONT ----------
  ventana('frente', XE, 12.4, 0.12, 3.55, 2.0, {vidrio: 0x2d3539, marco: NEGRO, grosor: 0.09, nx: 4, ny: 1});
  ventana('frente', 12.4, 14.4, 0.12, 3.55, 2.0, {vidrio: 0x262d31, marco: NEGRO, grosor: 0.12, nx: 2, ny: 1});
  ventana('frente', 14.4, 17.1, 0.12, 3.55, 2.0, {vidrio: 0x2d3539, marco: NEGRO, grosor: 0.09, nx: 2, ny: 1});
  caja(12.4, 14.4, 2.5, 2.6, 1.9, 2.0, 'metal', NEGRO);
  aviso('frente', 8.2, 9.8, 2.75, 3.25, 1.88, '109-20', {fondo: 0x24292c, tinta: 0xf0f0f0});
  aviso('frente', 13.2, 13.9, 1.0, 2.2, 1.86, 'MENÚ', {fondo: 0x59625c, tinta: 0xe6e2d4});
  // glazed terrace screen with planters
  baranda('frente', 7.6, 12.2, 0.12, 0.7, {alto: 1.75, color: 0x3b4043, vidrio: 0x66777a});
  for (let i = 0; i < 3; i++)
    caja(7.8 + i * 1.5, 9.1 + i * 1.5, 0.12, 0.75, 0.85, 1.2, 'metal', 0x34383a);
  // brick pier by the ramp
  caja(14.6, 16.0, 0, 0.8, 0.55, 1.0, 'ladrillo', LAD);
  caja(14.55, 16.05, 0.8, 0.9, 0.52, 1.05, 'concreto', CONC);

  // corrugated sign panel
  caja(9.3, 16.7, 3.85, 4.75, ZF - 0.18, ZF, 'metal', 0x7f9092);
  for (let i = 0; i <= 36; i++) {
    const x = 9.32 + i * 0.2;
    if (x > 11.55 && x < 14.45) continue;
    pano('frente', x, x + 0.06, 3.87, 4.73, ZF - 0.19, 'metal', 0x64767a);
  }
  aviso('frente', 11.6, 14.4, 4.13, 4.73, ZF - 0.2, "TOSTAO'", {fondo: 0x7f9092, tinta: 0x2a2522});
  aviso('frente', 12.4, 13.6, 3.88, 4.12, ZF - 0.2, 'Café & Pan', {fondo: 0x7f9092, tinta: 0x2a2522});
  caja(11.2, 11.5, 3.62, 3.85, ZF - 0.3, ZF, 'metal', 0x2b2b2b);
  caja(14.5, 14.8, 3.62, 3.85, ZF - 0.3, ZF, 'metal', 0x2b2b2b);
  caja(16.9, 17.15, 7.2, 7.35, ZF - 0.3, ZF, 'metal', 0xd8d8d5); // camera

  // ---------- LEFT FACADE: LOUVRED BAY ----------
  const b0 = 7.0, b1 = 12.5;
  caja(2.5, XI, 3.3, 20.4, b0, b1, 'vidrio', 0x262d33);
  soffit(2.38, XI, b0 - 0.1, b1 + 0.1, 3.29, 'metal', NEGRO);
  for (let i = 0; i < 61; i++) {
    const y = 3.3 + i * 0.28;
    caja(2.38, XI, y, y + 0.09, b0 - 0.1, b1 + 0.1, 'metal', 0x2b2e31);
  }
  for (const z of [b0, (b0 + b1) / 2, b1 - 0.08])
    caja(2.42, 2.52, 3.3, 20.4, z, z + 0.08, 'metal', 0x1f2224);
  // square openings beside the bay
  for (let n = 3; n <= 7; n++) {
    const y = sill(n);
    ventana('izq', 13.3, 14.5, y, y + 1.5, XI, {vidrio: 0x2a2422, marco: 0x7a4a2c, grosor: 0.14, saliente: 0.08});
  }

  // ---------- LEFT FACADE: VERTICAL GLASS STRIP ----------
  const s0 = 18.0, s1 = 20.6;
  pano('izq', s0, s1, 0.7, 24.2, XI - 0.03, 'vidrio', 0x2b343b);
  for (const z of [s0, s0 + 1.7, s1 - 0.1])
    caja(XI - 0.09, XI, 0.7, 24.2, z, z + 0.1, 'metal', NEGRO);
  for (let n = 1; n <= 8; n++) {
    const y = n === 1 ? 0.7 : 3.4 + (n - 2) * 3.1;
    caja(XI - 0.09, XI, y, y + (n === 1 ? 0.1 : 0.35), s0, s1, 'metal', NEGRO);
  }
  caja(XI - 0.09, XI, 24.1, 24.2, s0, s1, 'metal', NEGRO);

  // low brick planter wall along the flank
  caja(2.65, XI, 0, 0.65, 5.2, 21.6, 'ladrillo', LADO);
  caja(2.6, XI, 0.65, 0.75, 5.2, 21.6, 'ladrillo', LAD);

  // ---------- REAR LEFT VOLUME ----------
  for (let n = 2; n <= 7; n++) {
    for (let c = 0; c < 4; c++) {
      const a = 23.6 + c * 3.1, y = sill(n);
      const puerta = n === 2 && c < 2;
      ventana('izq', a, a + 1.3, puerta ? 4.0 : y, y + 1.5, XB, {vidrio: 0x4a565e, marco: MARCO, grosor: 0.09});
    }
  }
  // garage doors under the volume
  pano('izq', 22.8, 33.8, 0, 3.4, 2.17, 'metal', 0x1f2123);
  for (let i = 0; i <= 5; i++) {
    const z = 22.8 + i * 2.18;
    caja(2.08, 2.2, 0, 3.5, z, z + 0.1, 'metal', 0x34373a);
  }
  // steel balcony
  caja(0.05, XB, 3.7, 3.95, 22.0, 28.4, 'metal', OLIVA);
  soffit(0.05, XB, 22.0, 28.4, 3.69, 'metal', 0x5d5030);
  baranda('izq', 22.0, 28.4, 3.95, 0.1, {alto: 0.95, color: 0x9a7f52, cada: 0.3});
  baranda('frente', 0.1, XB, 3.95, 22.05, {alto: 0.95, color: 0x9a7f52, cada: 0.3});
  baranda('fondo', 0.1, XB, 3.95, 28.35, {alto: 0.95, color: 0x9a7f52, cada: 0.3});
  for (const z of [22.0, 24.9]) {
    caja(0.07, 0.14, 3.95, 6.7, z, z + 0.07, 'metal', OLIVA);
    caja(0.07, XB, 6.63, 6.7, z, z + 0.07, 'metal', OLIVA);
  }
  caja(0.07, 0.14, 6.63, 6.7, 22.0, 24.97, 'metal', OLIVA);
  // olive post and hoist arm at the fold
  caja(1.6, 2.15, 2.9, 7.3, 21.2, ZB, 'metal', OLIVA);
  caja(0.1, 2.15, 7.05, 7.3, 21.3, ZB, 'metal', OLIVA);

  // ---------- RIGHT ANNEX WITH GARAGE ----------
  const zA = 13.2;
  caja(XD, 21.9, 0, 4.7, zA + 0.5, 35.9, 'ladrillo', LADO);
  caja(XD, 21.9, 3.9, 4.7, zA, zA + 0.5, 'ladrillo', LAD);
  soffit(XD, 21.9, zA, zA + 0.5, 3.89, 'liso', 0x5a4438);
  caja(21.45, 21.9, 0, 3.9, zA, zA + 0.5, 'ladrillo', LAD);
  caja(XD, 21.45, 1.75, 2.15, zA, zA + 0.5, 'ladrillo', LAD);
  soffit(XD, 21.45, zA, zA + 0.5, 1.74, 'liso', 0x3a332e);
  ventana('frente', XD + 0.05, 21.45, 2.15, 3.88, zA + 0.5, {vidrio: 0x2a3034, marco: NEGRO, nx: 3, ny: 1});
  baranda('frente', XD + 0.05, 21.4, 2.15, zA + 0.1, {alto: 0.4, color: 0x9a9a96, cada: 0.9});
  pano('frente', XD + 0.05, 21.45, 0, 1.75, zA + 0.47, 'metal', 0x18191a);
  for (let i = 1; i < 6; i++)
    pano('frente', XD + 0.05, 21.45, i * 0.29, i * 0.29 + 0.03, zA + 0.45, 'metal', 0x35383a);
  techo(XD, 21.9, zA, 35.9, 4.73, 'concreto', GRAVA);
  par(XD, 21.9, zA, zA + 0.2, 4.7, 5.0);
  par(21.7, 21.9, zA, 35.9, 4.7, 5.0);
  par(XD, 21.9, 35.7, 35.9, 4.7, 5.0);
  // ramp side wall
  caja(18.2, 18.4, 0, 0.9, 3.6, zA + 0.1, 'ladrillo', LAD);
  caja(18.15, 18.45, 0.9, 1.0, 3.6, zA + 0.1, 'concreto', CONC);

  // ---------- BACK FACADE (inferred) ----------
  for (let n = 2; n <= 7; n++) {
    for (let c = 0; c < 4; c++) {
      const a = 4.7 + c * 3.1, y = sill(n);
      ventana('fondo', a, a + 1.6, y, y + HV, 31.5, {vidrio: VID, marco: MARCO, grosor: 0.1});
    }
  }
  ventana('fondo', 5.0, 9.0, 1.0, 2.8, 31.5, {vidrio: VID, marco: MARCO, nx: 3});
  pano('fondo', 11.5, 13.0, 0, 2.4, 31.53, 'metal', 0x3a3d3f);
}
