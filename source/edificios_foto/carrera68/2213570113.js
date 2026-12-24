export const medidas = { ancho: 37.2, fondo: 85.3, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0xb4b7ba, PANEL2 = 0xa3a8ae, JUNTA = 0x85898d, PLATA = 0xc3c7ca;
  const VID = 0x28323a, MARCO = 0xb9bec1, AZUL = 0x14285a, NAVE = 0xa9adad, OSCURO = 0x24272a;
  const TECHO = 0x8d9193;

  // ---------- Showroom: main body ----------
  const X0 = 11.5, X1 = 31.3, ZG = 0.25, HB = 7.7;
  caja(X0, X1, 0, HB, ZG, 30, 'liso', PANEL2);
  techo(X0 + 0.1, X1 - 0.1, 0.95, 29.9, HB + 0.02, 'concreto', TECHO);

  // Tall facade screen: left pier and continuous upper band
  caja(11.45, 14.0, 0, 6.1, 0, 0.9, 'liso', PANEL);
  caja(11.45, 31.35, 6.1, 8.8, 0, 0.9, 'liso', PANEL);
  caja(11.45, 31.35, 8.8, 8.87, 0, 0.95, 'metal', 0x6f7376);

  // Panel joints on the screen
  for (const y of [1.25, 2.5, 3.75, 5.0]) pano('frente', 11.45, 14.0, y, y + 0.025, -0.012, 'liso', JUNTA);
  pano('frente', 11.45, 31.35, 6.2, 6.225, -0.012, 'liso', JUNTA);
  pano('frente', 11.45, 31.35, 7.45, 7.475, -0.012, 'liso', JUNTA);
  pano('frente', 12.7, 12.725, 0, 8.8, -0.012, 'liso', JUNTA);
  for (let x = 14.0; x < 31; x += 1.93) pano('frente', x, x + 0.025, 6.1, 8.8, -0.012, 'liso', JUNTA);

  // ---------- Curtain wall ----------
  ventana('frente', 14.0, 19.2, 0.25, 6.1, ZG, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.08, nx: 4, ny: 5});
  ventana('frente', 23.7, 25.4, 0.25, 6.1, ZG, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.08, nx: 1, ny: 5});
  ventana('frente', 25.4, 31.25, 0.25, 6.1, ZG, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.08, nx: 4, ny: 5});
  // Light steel columns
  caja(18.55, 18.85, 0, 6.1, 0.04, ZG, 'metal', PLATA);
  caja(25.25, 25.6, 0, 6.1, 0.04, ZG, 'metal', PLATA);
  caja(31.08, 31.34, 0, 6.1, 0.04, ZG + 0.05, 'metal', PLATA);
  // Base sill
  caja(14.0, 19.2, 0, 0.25, 0.1, ZG, 'concreto', 0x8c8e8e);
  caja(23.7, 31.1, 0, 0.25, 0.1, ZG, 'concreto', 0x8c8e8e);

  // ---------- Entrance portal, leaning back ----------
  const PA = 19.2, PB = 23.7, PH = 7.2, DA = 20.3, DB = 22.6, DH = 2.7;
  const zf = y => -1.4 + 1.1 * y / PH;
  const sl = (a0, a1, y0, y1, o, c) => cuad(
    [a0, y0, zf(y0) - o], [a1, y0, zf(y0) - o], [a1, y1, zf(y1) - o], [a0, y1, zf(y1) - o], 'liso', c);
  sl(PA, DA, 0, PH, 0, 0xc0c3c5);
  sl(DB, PB, 0, PH, 0, 0xc0c3c5);
  sl(DA, DB, DH, PH, 0, 0xc0c3c5);
  for (const x of [PA, PB]) cuad([x, 0, zf(0)], [x, 0, ZG], [x, PH, ZG], [x, PH, zf(PH)], 'liso', 0xa9adb0);
  cuad([PA, PH, zf(PH)], [PB, PH, zf(PH)], [PB, PH, ZG], [PA, PH, ZG], 'liso', PANEL);
  // Door reveals and soffit
  for (const x of [DA, DB]) cuad([x, 0, zf(0)], [x, 0, ZG], [x, DH, ZG], [x, DH, zf(DH)], 'liso', 0x8b9094);
  cuad([DA, DH, zf(DH)], [DB, DH, zf(DH)], [DB, DH, ZG], [DA, DH, ZG], 'liso', 0x777c80);
  ventana('frente', DA, DB, 0.02, DH, ZG, {vidrio: 0x1d2429, marco: 0x8f9599, grosor: 0.08, saliente: 0.06, nx: 4, ny: 1});
  // Portal joints and central vertical grooves
  sl(PA, PB, 3.2, 3.23, 0.012, JUNTA);
  sl(PA, PB, 5.2, 5.23, 0.012, JUNTA);
  for (const x of [21.0, 21.3, 21.6, 21.9]) sl(x, x + 0.025, DH, 5.7, 0.014, JUNTA);
  sl(DA - 0.01, DA + 0.015, DH, 5.2, 0.014, JUNTA);
  sl(DB - 0.015, DB + 0.01, DH, 5.2, 0.014, JUNTA);

  // ---------- Ford ovals ----------
  const elipse = (cx, cy, rx, ry, z, mat, c) => {
    const n = 24, P = i => {
      const t = i * 2 * Math.PI / n;
      return [cx + rx * Math.cos(t), cy + ry * Math.sin(t), z];
    };
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], P(i), P(i + 1), P(i + 2), mat, c);
  };
  const ford = (cx, cy, rx, ry, z, zPared) => {
    caja(cx - rx * 0.68, cx + rx * 0.68, cy - ry * 0.68, cy + ry * 0.68, z, zPared, 'metal', 0x9a9ea2);
    elipse(cx, cy, rx, ry, z - 0.01, 'metal', 0xd5d8da);
    elipse(cx, cy, rx * 0.94, ry * 0.89, z - 0.025, 'liso', AZUL);
    elipse(cx, cy, rx * 0.89, ry * 0.8, z - 0.035, 'liso', 0xd5d8da);
    elipse(cx, cy, rx * 0.865, ry * 0.755, z - 0.045, 'liso', AZUL);
    aviso('frente', cx - rx * 0.6, cx + rx * 0.6, cy - ry * 0.5, cy + ry * 0.5, z - 0.055, 'Ford', {fondo: AZUL, tinta: 0xffffff});
  };
  ford(13.1, 7.75, 1.2, 0.58, -0.08, 0.05);
  ford(21.45, 6.25, 1.05, 0.5, zf(5.75) - 0.03, zf(6.7) + 0.05);

  // ---------- Left side wall: large grey panels ----------
  for (let y = 1.25; y < HB; y += 1.25) pano('izq', 0.9, 25.2, y, y + 0.025, X0 - 0.015, 'liso', JUNTA);
  for (let z = 4; z < 25; z += 4) pano('izq', z, z + 0.025, 0, HB, X0 - 0.015, 'liso', JUNTA);
  caja(X0 - 0.03, X0 + 0.2, HB, HB + 0.08, 0.95, 30, 'metal', 0x7d8184);

  // ---------- Right side: curtain wall turning the corner ----------
  ventana('der', 0.35, 6.4, 0.25, 6.1, X1, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.05, nx: 4, ny: 5});
  ventana('der', 6.4, 12.4, 0.25, 6.1, X1, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.05, nx: 4, ny: 5});
  for (let y = 1.25; y < HB; y += 1.25) pano('der', 12.5, 25, y, y + 0.025, X1 + 0.015, 'liso', JUNTA);
  for (let z = 12.5; z < 25; z += 3.1) pano('der', z, z + 0.025, 0, HB, X1 + 0.015, 'liso', JUNTA);
  pano('der', 0.95, 12.5, 6.9, 6.925, X1 + 0.015, 'liso', JUNTA);
  caja(X1 - 0.2, X1 + 0.03, HB, HB + 0.08, 0.95, 30, 'metal', 0x7d8184);

  // Rooftop equipment
  caja(15, 17.2, HB, HB + 0.95, 12, 14, 'metal', 0x9da1a3);
  caja(24, 26.2, HB, HB + 0.95, 16, 18, 'metal', 0x9da1a3);
  caja(19.5, 20.7, HB, HB + 0.7, 20, 21.2, 'metal', 0x8f9496);

  // ---------- Workshop hall behind, low gable roof ----------
  const NX0 = 5.85, NX1 = 37.08, NZ0 = 30, NZ1 = 76.2, HE = 7.6, HR = 9.2, XM = (NX0 + NX1) / 2;
  const yt = x => HR - (HR - HE) * Math.abs(x - XM) / (XM - NX0);
  caja(NX0, NX1, 0, HE, NZ0, NZ1, 'liso', NAVE);
  for (const z of [NZ0, NZ1]) cuad([NX0, HE, z], [XM, HE, z], [NX1, HE, z], [XM, HR, z], 'liso', NAVE);
  cuad([NX0, HE, NZ0], [XM, HR, NZ0], [XM, HR, NZ1], [NX0, HE, NZ1], 'metal', TECHO);
  cuad([XM, HR, NZ0], [NX1, HE, NZ0], [NX1, HE, NZ1], [XM, HR, NZ1], 'metal', TECHO);
  // Translucent roof strips
  for (let z = 35; z < 74; z += 6.5) {
    for (const [a, b] of [[8.5, 18.5], [24.5, 34.5]]) {
      cuad([a, yt(a) + 0.02, z], [b, yt(b) + 0.02, z], [b, yt(b) + 0.02, z + 1], [a, yt(a) + 0.02, z + 1], 'liso', 0xcfd6d6);
    }
  }
  // Vertical ribbed cladding
  for (let z = NZ0 + 0.3; z < NZ1; z += 0.7) {
    if (z < 67.6) caja(NX0 - 0.05, NX0, 0, HE, z, z + 0.08, 'liso', 0x999d9d);
    caja(NX1, NX1 + 0.05, 0, HE, z, z + 0.08, 'liso', 0x999d9d);
  }
  for (let x = NX0 + 0.05; x < NX1 - 0.1; x += 0.55) {
    const y0 = x < 11.4 ? 4.7 : HB;
    const y1 = Math.min(yt(x), yt(x + 0.07));
    if (y1 > y0 + 0.05) caja(x, x + 0.07, y0, y1, NZ0 - 0.05, NZ0, 'liso', 0x94999a);
  }
  // Eaves gutters
  caja(NX0 - 0.08, NX0 + 0.05, HE - 0.15, HE + 0.03, NZ0, 67.6, 'metal', 0x7c8183);
  caja(NX1 - 0.05, NX1 + 0.07, HE - 0.15, HE + 0.03, NZ0, NZ1, 'metal', 0x7c8183);

  // ---------- BYD Servicio portico, left and set back ----------
  caja(5.7, 11.5, 3.4, 4.7, 25.2, 30, 'liso', 0xa7a9aa);
  caja(5.7, 5.95, 0, 3.4, 25.3, 30, 'liso', 0x8f9293);
  caja(11.2, 11.5, 0, 3.4, 25.3, 25.7, 'liso', 0x9a9d9e);
  pano('frente', 5.95, 11.5, 0, 3.4, 29.97, 'liso', OSCURO);
  pano('der', 25.7, 29.97, 0, 3.4, 5.97, 'liso', 0x303336);
  pano('izq', 25.7, 29.97, 0, 3.4, 11.48, 'liso', 0x303336);
  ventana('frente', 6.4, 11.0, 0.05, 2.9, 29.95, {vidrio: 0x1b2024, marco: 0x4b5054, nx: 4, ny: 2});
  aviso('frente', 6.7, 9.2, 3.75, 4.4, 25.18, 'BYD', {fondo: 0xa7a9aa, tinta: 0xe3e5e6});
  aviso('frente', 9.25, 11.1, 3.8, 4.3, 25.18, 'SERVICIO', {fondo: 0xa7a9aa, tinta: 0xf4f4f4});

  // ---------- Casatoro service gate, right and set back ----------
  caja(31.3, 37.1, 6.1, 8.8, 25, 30, 'liso', PANEL);
  caja(36.2, 37.1, 0, 6.1, 25, 30, 'liso', PANEL);
  caja(31.3, 37.1, 8.8, 8.87, 25, 30, 'metal', 0x6f7376);
  caja(31.3, 36.2, 4.4, 6.1, 25.12, 25.35, 'metal', 0x6d757d);
  for (let y = 4.45; y < 6.05; y += 0.2) caja(31.3, 36.2, y, y + 0.06, 25.06, 25.12, 'metal', 0x89919a);
  for (const x of [32.9, 34.8]) pano('frente', x, x + 0.025, 6.1, 8.8, 24.985, 'liso', JUNTA);
  for (const y of [1.25, 2.5, 3.75, 5.0]) pano('frente', 36.2, 37.1, y, y + 0.025, 24.985, 'liso', JUNTA);
  aviso('frente', 31.65, 36.85, 7.0, 8.05, 24.97, 'CASATORO', {fondo: PANEL, tinta: 0x203a7c});
  aviso('frente', 32.4, 35.4, 4.85, 5.5, 25.04, 'SERVICIO', {fondo: 0x77808a, tinta: 0x203a7c});
  pano('frente', 31.3, 36.2, 0, 6.1, 29.93, 'liso', 0x8f9599);
  ventana('frente', 31.8, 33.4, 0.9, 2.6, 29.92, {vidrio: 0x26415f, marco: PLATA, nx: 2, ny: 1});
  pano('frente', 33.8, 35.9, 0, 3.1, 29.91, 'liso', 0x3b4044);
  for (let y = 0.4; y < 3; y += 0.4) pano('frente', 33.8, 35.9, y, y + 0.03, 29.895, 'liso', 0x596065);

  // ---------- Rear annex with oblique back wall ----------
  const AX0 = 0.15, AX1 = 11.9, HA = 5.2, ZR = 83.8, ZL = 85.1, COL = 0xa8a59e;
  caja(AX0, AX1, 0, HA, 68, ZR, 'concreto', COL);
  cuad([AX0, 0, ZL], [AX1, 0, ZR], [AX1, HA, ZR], [AX0, HA, ZL], 'concreto', COL);
  cuad([AX0, 0, ZR], [AX0, 0, ZL], [AX0, HA, ZL], [AX0, HA, ZR], 'concreto', COL);
  cuad([AX0, HA, ZR], [AX1, HA, ZR], [AX1, HA, ZR], [AX0, HA, ZL], 'concreto', TECHO);
  techo(AX0 + 0.1, NX0 - 0.1, 68.1, ZR, HA + 0.02, 'concreto', TECHO);
  techo(NX0, AX1 - 0.1, NZ1 + 0.05, ZR, HA + 0.02, 'concreto', TECHO);
  for (let i = 0; i < 4; i++) {
    const z = 69.5 + i * 3.6;
    ventana('izq', z, z + 2, 2.6, 3.9, AX0, {vidrio: VID, marco: 0x8a8f92, nx: 2, ny: 1});
  }
  ventana('der', 78.2, 81.4, 2.2, 3.7, AX1, {vidrio: VID, marco: 0x8a8f92, nx: 3, ny: 1});

  // ---------- Back of the hall ----------
  rejilla(13.5, 36, 5.0, 6.4, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, NZ1, {vidrio: VID, marco: 0x8a8f92, nx: 3, ny: 1});
  }, {margenX: 0.5, margenY: 0.05});
  caja(22, 26.5, 0, 4.2, NZ1, NZ1 + 0.05, 'metal', 0x70777c);
  for (let y = 0.4; y < 4.1; y += 0.4) pano('fondo', 22, 26.5, y, y + 0.04, NZ1 + 0.065, 'metal', 0x92999e);
  caja(30, 31, 0, 2.2, NZ1, NZ1 + 0.05, 'metal', 0x565c60);
}
