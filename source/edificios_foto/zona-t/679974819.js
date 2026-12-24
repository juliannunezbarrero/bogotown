export const medidas = { ancho: 20.5, fondo: 34.9, alto: 25.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694c, BR2 = 0x94604c, CON = 0x8b8078, DK = 0x2c2a2a, MET = 0x3b3836;
  const GL = 0xa9b3b5, GL2 = 0xc3c5bf, GD = 0x3a4245, ROOF = 0x8a7f76, GREEN = 0x3f5a34;
  const P = 2.75, Y0 = 3.0, SP = 1.15;
  const yf = i => Y0 + P * i;

  // ---------- MAIN MASSING ----------
  // set-back strip on the left
  caja(0.15, 4, 0, 22.9, 1.3, 10, 'ladrillo', BR);
  // front bar, cantilevered above the ground floor
  caja(4, 14.6, 2.9, 19.5, 0.5, 2.8, 'ladrillo', BR);
  caja(4, 14.8, 2.9, 19.5, 2.8, 8, 'ladrillo', BR);
  // rear body
  caja(0.5, 14.8, 0, 22.4, 8, 34.6, 'ladrillo', BR);
  // side body behind the bay windows
  caja(14.8, 17.6, 3, 22.9, 7.9, 34.6, 'ladrillo', BR2);
  // rear right wing
  caja(17.6, 20.4, 0, 21.8, 17, 34.6, 'ladrillo', BR);

  // ---------- GROUND FLOOR ----------
  caja(8.5, 14.8, 0, 2.9, 1.7, 8, 'ladrillo', BR);
  cuad([4, 2.89, 0.3], [14.8, 2.89, 0.3], [14.8, 2.89, 8], [4, 2.89, 8], 'concreto', 0x77706a);
  // deep vehicle and pedestrian entrance on the left
  caja(4, 8.5, 0, 2.9, 5.2, 8, 'ladrillo', 0x70483a);
  pano('frente', 4.3, 6.6, 0, 2.4, 5.17, 'metal', DK);
  ventana('frente', 6.9, 8.2, 0.05, 2.4, 5.2, {vidrio: GD, marco: DK, nx: 2});
  // planter
  caja(8.6, 14.75, 0, 0.5, 0.6, 1.72, 'concreto', 0x55504c);
  caja(8.6, 14.75, 0, 0.14, 0.45, 0.6, 'ladrillo', BR);
  for (let k = 0; k < 12; k++) {
    const x = 8.7 + k * 0.5, h = 0.85 + ((k * 7) % 5) * 0.11;
    caja(x, x + 0.48, 0.45, h, 0.68 + (k % 3) * 0.08, 1.6, 'liso', k % 2 ? GREEN : 0x4c6a3d);
  }
  // garage block below the terrace
  caja(14.8, 20.4, 0, 3.1, 2, 17, 'ladrillo', BR);
  caja(14.8, 15.2, 0, 3.4, 1.5, 2, 'ladrillo', BR);
  caja(19.7, 20.4, 0, 3.4, 1.5, 2, 'ladrillo', BR);
  caja(15.2, 19.7, 2.6, 3.4, 1.5, 2, 'ladrillo', BR);
  pano('frente', 15.2, 19.7, 0, 2.6, 1.97, 'metal', 0x4b443d);
  for (let k = 1; k < 18; k++) {
    const x = 15.2 + k * 0.25;
    caja(x - 0.015, x + 0.015, 0, 2.6, 1.93, 1.98, 'metal', 0x35302b);
  }
  caja(20.15, 20.4, 3.1, 3.4, 2, 17, 'ladrillo', BR);
  caja(14.8, 20.4, 3.4, 3.47, 1.5, 1.75, 'concreto', CON);
  techo(14.8, 20.15, 2, 17, 3.12, 'ladrillo', 0x966049);
  baranda('frente', 14.85, 20.3, 3.45, 1.62, {alto: 1.6, color: 0x1d1d1f, cada: 0.17});
  baranda('der', 1.65, 16.9, 3.4, 20.28, {alto: 1.6, color: 0x1d1d1f, cada: 0.25});
  for (const x of [14.9, 16.7, 18.5, 20.25]) caja(x - 0.04, x + 0.04, 3.4, 5.2, 1.58, 1.66, 'metal', 0x1d1d1f);

  // ---------- FRONT BANDS ----------
  for (let i = 0; i <= 6; i++) {
    const y = i === 0 ? 2.9 : yf(i), t = yf(i) + SP;
    caja(4, 14.8, y + 0.12, t, 0.3, 2.8, 'ladrillo', BR);
    caja(3.98, 14.82, y, y + 0.12, 0.27, 2.8, 'concreto', 0x6f655d);
    caja(3.98, 14.82, t - 0.02, t + 0.04, 0.28, 0.5, 'concreto', CON);
  }
  for (let i = 0; i <= 5; i++) {
    const a = yf(i) + SP + 0.03, b = yf(i + 1);
    const dark = i === 0, mc = dark ? 0x25211f : 0x4d4843;
    for (let k = 0; k < 3; k++) {
      const x = 4.08 + k * 1.4;
      ventana('frente', x, x + 1.4, a, b, 0.5, {vidrio: dark ? 0x59615f : ((k + i) % 3 ? GL : GL2), marco: mc, grosor: 0.05});
    }
    // dark double upright between the two window groups
    caja(8.28, 8.8, a, b, 0.4, 0.55, 'metal', mc);
    pano('frente', 8.38, 8.7, a + 0.06, b - 0.06, 0.39, 'vidrio', GD);
    for (let k = 0; k < 4; k++) {
      const x = 8.8 + k * 1.45;
      ventana('frente', x, x + 1.45, a, b, 0.5, {vidrio: dark ? GD : ((k * 2 + i) % 4 === 1 ? 0x87959a : (k % 2 ? GL2 : GL)), marco: mc, grosor: 0.05});
    }
    // glass turning the right corner
    ventana('der', 0.5, 2.75, a, b, 14.6, {vidrio: dark ? GD : GL, marco: mc, grosor: 0.05, nx: 2});
  }
  aviso('frente', 5.6, 8.2, 3.3, 3.65, 0.28, 'DONATO', {fondo: BR, tinta: 0xc9c2b8});

  // ---------- LEFT SET-BACK STRIP ----------
  for (let i = 0; i <= 6; i++) {
    ventana('frente', 1.3, 3.3, yf(i) + 1.0, yf(i) + 2.35, 1.3, {vidrio: 0x7d8a8e, marco: 0x3e3a37, nx: 2});
    caja(1.2, 3.4, yf(i) + 0.9, yf(i) + 1.0, 1.24, 1.32, 'concreto', CON);
  }
  pano('frente', 1.5, 2.7, 0, 2.3, 1.28, 'metal', DK);
  caja(0.15, 4, 22.9, 23.05, 1.3, 10, 'concreto', CON);

  // ---------- PENTHOUSE AND TERRACES ----------
  caja(4, 8.6, 19.5, 22.25, 0.5, 8, 'ladrillo', BR);
  for (let k = 0; k < 3; k++) {
    const x = 4.08 + k * 1.48;
    ventana('frente', x, x + 1.48, 20.7, 22.25, 0.5, {vidrio: k === 1 ? GL2 : GL, marco: 0x4d4843, grosor: 0.05});
  }
  caja(4, 8.7, 22.25, 23.1, 0.3, 8, 'ladrillo', BR);
  caja(3.98, 8.72, 22.25, 22.35, 0.27, 8, 'concreto', 0x6f655d);
  techo(4.05, 8.65, 0.35, 8, 23.12, 'concreto', ROOF);
  baranda('frente', 4.1, 8.6, 23.1, 0.45, {alto: 1.0, color: 0xb8c4c6, vidrio: 0xbfd2d4});
  baranda('izq', 0.45, 7.9, 23.1, 4.1, {alto: 1.0, color: 0xb8c4c6, vidrio: 0xbfd2d4});
  // set-back right part
  caja(8.6, 14.0, 19.5, 22.7, 4.2, 8, 'ladrillo', BR);
  caja(8.6, 14.1, 22.7, 22.95, 4.1, 8, 'concreto', CON);
  ventana('frente', 10.2, 13.7, 20.65, 22.4, 4.2, {vidrio: GL, marco: 0x4d4843, nx: 3});
  techo(8.7, 14.7, 0.5, 4.2, 20.67, 'ladrillo', 0x966049);
  caja(14.55, 14.8, 19.5, 20.65, 2.8, 8, 'ladrillo', BR);
  baranda('frente', 8.75, 14.7, 20.65, 0.42, {alto: 0.55, color: 0x2a2a2a, cada: 0.3});
  baranda('der', 0.42, 7.8, 20.65, 14.7, {alto: 0.55, color: 0x2a2a2a, cada: 0.3});
  for (let k = 0; k < 9; k++) {
    const x = 10.1 + k * 0.5;
    caja(x, x + 0.48, 20.6, 21.0 + ((k * 5) % 4) * 0.12, 0.55, 1.1, 'liso', k % 2 ? GREEN : 0x55703f);
  }
  // chimney with its dark flue opening
  caja(8.75, 9.95, 19.5, 25.2, 1.9, 3.2, 'ladrillo', BR);
  caja(8.7, 10.0, 25.12, 25.3, 1.85, 3.25, 'concreto', CON);
  pano('frente', 8.95, 9.75, 24.4, 25.0, 1.88, 'liso', 0x1c1a19);
  pano('der', 2.1, 3.0, 24.4, 25.0, 9.97, 'liso', 0x1c1a19);

  // ---------- STACK OF PROJECTING BAY WINDOWS ----------
  caja(14.8, 17.85, 3.1, 22.25, 5.7, 7.95, 'metal', MET);
  for (let i = 0; i <= 6; i++) {
    const y = i === 0 ? 3.1 : yf(i) - 0.1, t = yf(i) + 0.85;
    caja(14.8, 18.02, y, t, 5.52, 8.1, 'metal', 0x4a4542);
    caja(14.8, 18.1, t - 0.08, t, 5.45, 8.15, 'metal', DK);
    caja(14.8, 18.1, y, y + 0.08, 5.45, 8.15, 'metal', DK);
    for (let k = 0; k < 11; k++) {
      const x = 14.95 + k * 0.29;
      caja(x, x + 0.06, y + 0.08, t - 0.08, 5.48, 5.53, 'metal', 0x353130);
    }
    for (let k = 0; k < 8; k++) {
      const z = 5.65 + k * 0.31;
      caja(18.01, 18.06, y + 0.08, t - 0.08, z, z + 0.06, 'metal', 0x353130);
    }
    const b = yf(i + 1) - 0.1;
    ventana('frente', 14.85, 17.85, t, b, 5.7, {vidrio: i % 2 ? GL2 : 0x8f9b9c, marco: DK, nx: 3});
    ventana('der', 5.7, 7.95, t, b, 17.85, {vidrio: 0xc6d0d3, marco: DK, nx: 2});
    if (i < 6) baranda('der', 5.7, 8.0, t, 18.0, {alto: 0.4, color: DK, cada: 0.6});
  }
  caja(14.8, 18.0, 22.15, 23.1, 5.5, 8.1, 'ladrillo', BR);
  caja(14.8, 18.05, 23.1, 23.2, 5.45, 8.15, 'concreto', CON);
  baranda('frente', 14.9, 17.9, 23.2, 5.6, {alto: 0.6, color: 0x2a2a2a, cada: 0.3});
  baranda('der', 5.6, 8.0, 23.2, 17.9, {alto: 0.6, color: 0x2a2a2a, cada: 0.3});

  // ---------- RIGHT SIDE ----------
  for (let i = 0; i <= 6; i++) {
    const a = yf(i) + 1.0, b = yf(i) + 2.3;
    for (const z of [10.0, 13.8]) {
      ventana('der', z, z + 1.8, a, b, 17.6, {vidrio: 0x8e999b, marco: 0x2f2c2a, nx: 2});
      caja(17.58, 17.68, a - 0.1, a, z - 0.08, z + 1.88, 'concreto', CON);
    }
    if (i < 6) for (const z of [18.6, 23.2, 27.8, 31.4]) {
      ventana('der', z, z + 1.7, a, b, 20.4 - 0.02, {vidrio: 0x7f8b8e, marco: 0x2f2c2a, nx: 2, saliente: 0.05});
    }
  }

  // ---------- LEFT SIDE: party wall with a few service windows ----------
  for (let i = 0; i <= 6; i++) for (const z of [15, 24]) {
    ventana('izq', z, z + 1.4, yf(i) + 1.1, yf(i) + 2.2, 0.5, {vidrio: 0x7f8b8e, marco: 0x3e3a37, nx: 2});
  }

  // ---------- BACK ----------
  for (let i = 0; i <= 6; i++) {
    const a = yf(i) + 1.05, b = yf(i) + 2.5;
    for (const x of [1.4, 5.0, 8.6, 12.2]) {
      ventana('fondo', x, x + 2.6, a, b, 34.6, {vidrio: GL, marco: 0x4d4843, nx: 3});
    }
    if (i < 6) ventana('fondo', 16.6, 19.2, a, b, 34.6, {vidrio: GL, marco: 0x4d4843, nx: 3});
    caja(0.5, 17.6, yf(i) - 0.06, yf(i) + 0.06, 34.55, 34.66, 'concreto', CON);
  }
  pano('fondo', 7.2, 8.4, 0, 2.3, 34.63, 'metal', DK);

  // ---------- ROOFS ----------
  techo(0.6, 14.8, 10, 34.5, 22.43, 'concreto', ROOF);
  techo(14.8, 17.5, 8.2, 34.5, 22.93, 'concreto', ROOF);
  techo(17.7, 20.3, 17.1, 34.5, 21.83, 'concreto', ROOF);
  caja(0.5, 0.7, 22.4, 23.0, 10, 34.6, 'ladrillo', BR);
  caja(0.7, 14.8, 22.4, 23.0, 34.4, 34.6, 'ladrillo', BR);
  caja(14.8, 17.6, 22.9, 23.3, 34.4, 34.6, 'ladrillo', BR2);
  caja(17.4, 17.6, 22.9, 23.3, 8.1, 34.4, 'ladrillo', BR2);
  caja(20.2, 20.4, 21.8, 22.3, 17, 34.6, 'ladrillo', BR);
  caja(17.6, 20.2, 21.8, 22.3, 17, 17.2, 'ladrillo', BR);
  caja(17.6, 20.2, 21.8, 22.3, 34.4, 34.6, 'ladrillo', BR);
  // lift and stair overruns, rear chimney
  caja(9.2, 13.2, 22.4, 24.7, 13, 17.5, 'ladrillo', BR);
  caja(9.1, 13.3, 24.7, 24.85, 12.9, 17.6, 'concreto', CON);
  pano('izq', 14.5, 15.5, 22.45, 24.4, 9.17, 'metal', MET);
  caja(15.2, 17.4, 22.9, 24.3, 11.5, 14.5, 'ladrillo', BR2);
  caja(15.1, 17.5, 24.3, 24.42, 11.4, 14.6, 'concreto', CON);
  caja(4.2, 5.4, 22.4, 24.4, 20, 21.2, 'ladrillo', BR);
  pano('frente', 4.4, 5.2, 23.8, 24.25, 19.98, 'liso', 0x1c1a19);
}
