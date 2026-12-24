export const medidas = { ancho: 28.5, fondo: 25.6, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x927866, BR2 = 0x9c8371, ROSA = 0xa88d80, ROJO = 0x87513f, MAD = 0x8c5743;
  const OSC = 0x3b2723, GRIS = 0x55525a, CON = 0x9b948a, CLARO = 0xd3d1cb;
  const VID = 0x9fb0b8, VOSC = 0x4d5a60, ALU = 0xc9cccd, NEG = 0x34363a;
  const N = 5, P = 2.9, S0 = 4.3, HV = 2.0;
  const nivel = i => S0 + P * i;

  // box with a visible underside
  function losa(x0, x1, y0, y1, z0, z1, mat, col, bajo){
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 'liso', bajo === undefined ? col : bajo);
  }

  // ---------- MAIN VOLUMES ----------
  caja(0.1, 18.1, 0, 3.4, 1.6, 20.7, 'liso', MAD);
  caja(0.1, 18.1, 3.4, 18.3, 2.5, 20.7, 'ladrillo', BR);
  caja(18.1, 27.4, 0, 3.4, 0.9, 25.2, 'ladrillo', ROJO);
  losa(18.1, 27.5, 3.4, 13.0, 0.15, 25.2, 'ladrillo', BR2, CLARO);
  caja(18.1, 27.5, 13.0, 18.3, 2.2, 25.2, 'ladrillo', BR2);

  // ---------- LEFT SECTION: FIN, BANDS, GLAZING ----------
  losa(0.05, 0.6, 3.4, 19.3, 0.45, 4.0, 'ladrillo', BR2);
  for (let k = 0; k <= N; k++) {
    const y = 3.4 + P * k;
    losa(0.6, 18.1, y, y + 0.9, 0.5, 2.5, 'ladrillo', BR, CLARO);
    pano('frente', 0.6, 18.1, y, y + 0.1, 0.485, 'ladrillo', 0x6f594c);
  }
  for (let i = 0; i < N; i++) {
    const y = nivel(i), t = y + HV;
    // projecting glazed living rooms
    caja(4.4, 14.4, y, t, 0.75, 2.5, 'liso', 0x8c8982);
    ventana('frente', 4.4, 9.5, y, t, 0.75, {vidrio: VID, marco: ALU, grosor: 0.06, saliente: 0.05, nx: 5});
    ventana('frente', 9.5, 9.98, y, t, 0.75, {vidrio: VID, marco: 0xe2e4e4, grosor: 0.08, saliente: 0.12});
    ventana('frente', 9.98, 10.46, y, t, 0.75, {vidrio: VID, marco: 0xe2e4e4, grosor: 0.08, saliente: 0.12});
    ventana('frente', 10.46, 14.4, y, t, 0.75, {vidrio: VID, marco: ALU, grosor: 0.06, saliente: 0.05, nx: 4});
    // some drawn blinds, varied by floor
    const b = i % 3;
    pano('frente', 5.5 + b, 6.4 + b, y + 0.08, t - 0.08, 0.725, 'liso', 0xb9bfbe);
    if (i % 2 === 0) pano('frente', 11.5, 12.4, y + 0.08, t - 0.08, 0.725, 'liso', 0xb3babb);
    // recessed balconies at both ends
    ventana('frente', 0.75, 4.25, y, t - 0.1, 2.5, {vidrio: VOSC, marco: ALU, nx: 3});
    ventana('frente', 14.55, 17.95, y, t - 0.1, 2.5, {vidrio: VOSC, marco: ALU, nx: 3});
    baranda('frente', 0.62, 4.38, y, 0.7, {alto: 0.9, color: ALU, vidrio: 0xb9c8cb});
    baranda('frente', 14.42, 18.08, y, 0.7, {alto: 0.9, color: ALU, vidrio: 0xb9c8cb});
  }

  // ---------- LEFT GROUND FLOOR ----------
  for (let j = 1; j < 8; j++) {
    pano('frente', 0.1, 7.2, j * 0.42, j * 0.42 + 0.025, 1.585, 'liso', 0x5a352a);
  }
  ventana('frente', 7.25, 10.2, 0.75, 3.3, 1.6, {vidrio: VOSC, marco: 0x5c5a57, nx: 2});
  pano('frente', 7.32, 10.13, 1.65, 1.85, 1.57, 'liso', 0xb4c4c5);
  caja(10.2, 10.8, 0, 3.4, 1.15, 1.6, 'liso', MAD);
  ventana('frente', 10.8, 14.7, 0.75, 3.3, 1.6, {vidrio: VOSC, marco: NEG, nx: 4});
  ventana('frente', 14.7, 17.6, 0, 3.0, 1.6, {vidrio: VOSC, marco: NEG, nx: 3});
  for (let j = 0; j < 5; j++) {
    const x = 10.95 + j * 1.45;
    caja(x, x + 0.6, 0, 3.4, 1.3, 1.6, 'liso', OSC);
  }
  caja(7.2, 14.4, 0, 0.8, 0.65, 1.6, 'liso', 0xcbc6bb);
  baranda('frente', 10.9, 14.4, 0.8, 0.72, {alto: 0.7, color: 0x6a4a3c, cada: 0.7});

  // ---------- RIGHT BAY, FRONT ----------
  pano('frente', 19.4, 27.45, 4.3, 12.9, 0.13, 'liso', ROSA);
  pano('frente', 18.1, 27.5, 3.4, 3.5, 0.13, 'ladrillo', 0x6f594c);
  for (let i = 0; i < 3; i++) {
    const y = nivel(i);
    ventana('frente', 19.6, 23.6, y, y + HV, 0.13, {vidrio: VID, marco: ALU, nx: 3});
    if (i > 0) pano('frente', 19.4, 27.45, y - 0.12, y - 0.08, 0.115, 'liso', 0x8c7469);
  }
  // framed upper two floors
  caja(18.1, 19.4, 13.0, 18.8, 0.15, 2.2, 'ladrillo', BR2);
  caja(26.9, 27.5, 13.0, 18.8, 0.15, 2.2, 'ladrillo', BR2);
  for (let k = 4; k <= 5; k++) {
    const y = 3.4 + P * k;
    losa(19.4, 26.9, y, y + 0.9, 0.15, 2.2, 'liso', ROSA, CLARO);
  }
  for (let i = 3; i < 5; i++) {
    const y = nivel(i), t = y + HV;
    caja(19.4, 23.9, y, t, 0.5, 2.2, 'liso', 0x8c8982);
    ventana('frente', 19.4, 23.9, y, t, 0.5, {vidrio: VID, marco: ALU, nx: 3});
    ventana('frente', 24.0, 26.8, y, t - 0.1, 2.2, {vidrio: VOSC, marco: ALU, nx: 2});
    baranda('frente', 23.9, 26.9, y, 0.4, {alto: 0.9, color: ALU, vidrio: 0xb9c8cb});
  }
  // right ground floor front
  ventana('frente', 19.2, 22.2, 0.8, 3.0, 0.9, {vidrio: VOSC, marco: NEG, nx: 3});
  for (let j = 1; j < 8; j++) {
    pano('frente', 22.6, 27.4, j * 0.42, j * 0.42 + 0.025, 0.885, 'liso', 0x5a352a);
  }

  // ---------- RIGHT SIDE ----------
  for (let i = 0; i < N; i++) {
    const y = nivel(i);
    const muro = i < 2 ? ROJO : ROSA;
    // brick corner strip: windows below, projecting balconies on the top two floors
    if (i < 3) {
      ventana('der', 2.2, 4.8, y, y + 1.9, 27.5, {vidrio: VID, marco: 0xe2e4e4, nx: 2});
    } else {
      ventana('der', 2.4, 4.7, y, y + 2.0, 27.5, {vidrio: VOSC, marco: ALU, nx: 2});
      losa(27.5, 28.28, y - 0.5, y + 0.12, 2.0, 5.1, 'concreto', 0x8c7466);
      baranda('der', 2.05, 5.05, y + 0.12, 28.22, {alto: 0.85, color: ALU, vidrio: 0xb9c8cb});
      baranda('frente', 27.52, 28.22, y + 0.12, 2.06, {alto: 0.85, color: ALU, vidrio: 0xb9c8cb});
      baranda('fondo', 27.52, 28.22, y + 0.12, 5.04, {alto: 0.85, color: ALU, vidrio: 0xb9c8cb});
    }
    // panelled strip with projecting frames
    pano('der', 6.5, 24.8, y - 0.3, y + 2.3, 27.52, i < 2 ? 'ladrillo' : 'liso', muro);
    losa(27.5, 27.9, y - 0.42, y - 0.12, 6.5, 24.8, 'concreto', 0x81766a);
    losa(27.5, 27.72, y + 2.12, y + 2.3, 6.5, 24.8, 'concreto', 0x81766a);
    caja(27.5, 27.8, y - 0.12, y + 2.12, 6.5, 6.75, 'concreto', 0x81766a);
    ventana('der', 6.9, 8.6, y, y + 1.95, 27.52, {vidrio: VID, marco: 0xe2e4e4});
    ventana('der', 8.6, 11.4, y, y + 1.95, 27.52, {vidrio: i === 1 ? VOSC : VID, marco: 0xe2e4e4, nx: 2});
    ventana('der', 13.0, 14.4, y, y + 1.95, 27.52, {vidrio: VID, marco: 0xe2e4e4, nx: 2});
    ventana('der', 16.0, 19.6, y, y + 1.95, 27.52, {vidrio: VID, marco: 0xe2e4e4, nx: 3});
    ventana('der', 21.4, 23.2, y, y + 1.95, 27.52, {vidrio: VID, marco: 0xe2e4e4, nx: 2});
  }
  for (let j = 0; j < 6; j++) {
    const z = 6.8 + j * 3.0;
    ventana('der', z, z + 1.1, 0.7, 3.0, 27.4, {vidrio: VOSC, marco: NEG});
  }

  // ---------- LEFT PARTY WALL ----------
  pano('izq', 4.0, 20.7, 3.4, 18.3, 0.08, 'liso', GRIS);
  for (let k = 1; k < 5; k++) {
    pano('izq', 4.0, 20.7, 3.4 + P * k, 3.45 + P * k, 0.065, 'liso', 0x424047);
  }

  // ---------- BACK ----------
  for (let i = 0; i < N; i++) {
    const y = nivel(i);
    rejilla(0.8, 17.4, y, y + 1.7, 5, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 20.7, {vidrio: VID, marco: ALU, nx: 2});
    }, {margenX: 0.5, margenY: 0});
    rejilla(18.8, 27.0, y, y + 1.7, 3, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 25.2, {vidrio: VID, marco: ALU, nx: 2});
    }, {margenX: 0.4, margenY: 0});
    pano('fondo', 0.1, 18.1, y - 0.6, y - 0.4, 20.72, 'concreto', CON);
    pano('fondo', 18.1, 27.5, y - 0.6, y - 0.4, 25.22, 'concreto', CON);
  }
  ventana('fondo', 3, 6, 0.1, 2.6, 20.7, {vidrio: VOSC, marco: NEG, nx: 3});
  ventana('fondo', 10, 13, 0.1, 2.6, 20.7, {vidrio: VOSC, marco: NEG, nx: 3});
  ventana('fondo', 21, 24.5, 0.1, 2.6, 25.2, {vidrio: VOSC, marco: NEG, nx: 3});

  // ---------- ROOF ----------
  techo(0.35, 17.95, 2.5, 20.45, 18.32, 'concreto', 0x8b8780);
  techo(18.35, 27.25, 2.2, 24.95, 18.32, 'concreto', 0x8b8780);
  caja(0.1, 0.35, 18.3, 18.8, 4.0, 20.7, 'ladrillo', BR);
  caja(0.35, 18.1, 18.3, 18.8, 20.45, 20.7, 'ladrillo', BR);
  caja(18.1, 18.35, 18.3, 18.8, 20.7, 25.2, 'ladrillo', BR2);
  caja(18.35, 27.25, 18.3, 18.8, 24.95, 25.2, 'ladrillo', BR2);
  caja(27.25, 27.5, 18.3, 18.8, 2.2, 25.2, 'ladrillo', BR2);
  // stair and lift housing, set back out of sight from the street
  caja(13.0, 17.5, 18.3, 20.3, 11.0, 16.0, 'liso', ROSA);
  caja(12.9, 17.6, 20.3, 20.4, 10.9, 16.1, 'concreto', CON);
  pano('frente', 14.6, 15.5, 18.34, 20.1, 10.98, 'metal', 0x6d7072);
  caja(5.0, 6.6, 18.3, 19.2, 12.0, 13.6, 'metal', 0x9a9d9e);
  caja(21.5, 23.1, 18.3, 19.2, 14.0, 15.6, 'metal', 0x9a9d9e);
}
