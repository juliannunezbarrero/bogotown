export const medidas = { ancho: 73.5, fondo: 32.4, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3604a, BR2 = 0x8d503d, SOF = 0x74463a, CON = 0xa19d94, GRIS = 0x85868a;
  const VID = 0x6f8597, VOSC = 0x2c363d, MAR = 0x23282c, NEG = 0x1b1c1e, ROOF = 0x8c8a85;
  const S = 3.4, G0 = 5.0, FP = 3.1, R = 18.4, T = 19.0, LOW = 9.3;

  const soffit = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- Upper volumes ----------
  caja(0.1, 41.7, S, R, 1.1, 11.5, 'ladrillo', BR);        // left wing
  caja(41.7, 45.3, S, R, 3.4, 11.5, 'ladrillo', BR2);      // entrance recess
  caja(45.3, 69.1, S, R, 0.2, 11, 'ladrillo', BR);         // right wing, front
  caja(33.6, 67.5, S, R, 11, 16.5, 'ladrillo', BR);        // core behind the side recess
  caja(67.5, 69.1, 17.2, R, 11, 16.5, 'ladrillo', BR);     // lintel over the side recess
  soffit(67.5, 69.1, 11, 16.5, 17.19, SOF);
  caja(67.5, 69.1, S, LOW, 11, 16.5, 'ladrillo', BR);      // sill of the side recess
  caja(33.6, 69.1, S, R, 16.5, 32.4, 'ladrillo', BR);      // rear block

  // ---------- Ground floor, set back under the overhang ----------
  caja(0.8, 41.7, 0, S, 2.6, 11.5, 'ladrillo', BR2);
  caja(41.7, 45.3, 0, S, 3.4, 11.5, 'ladrillo', BR2);
  caja(45.3, 69.1, 0, S, 1.8, 11.5, 'ladrillo', BR2);
  caja(33.6, 69.1, 0, S, 11.5, 32.4, 'ladrillo', BR);
  soffit(0.1, 41.7, 1.1, 2.6, S - 0.01, SOF);
  soffit(0.1, 0.8, 2.6, 11.5, S - 0.01, SOF);
  soffit(45.3, 69.1, 0.2, 1.8, S - 0.01, SOF);

  // ---------- Curtain walls: four tall rows with slim floor bands ----------
  function muro(cara, a0, a1, p, n) {
    for (let i = 0; i < 4; i++) {
      const y = G0 + i * FP;
      const top = i < 3 ? y + FP - 0.55 : y + FP;
      ventana(cara, a0, a1, y, top, p, {vidrio: VID, marco: MAR, grosor: 0.04, saliente: 0.04, nx: n, ny: 1});
      if (i < 3) ventana(cara, a0, a1, top, y + FP, p, {vidrio: 0x62788a, marco: MAR, grosor: 0.04, saliente: 0.04, nx: n, ny: 1});
    }
  }
  muro('frente', 1.9, 39.6, 1.1, 26);
  muro('frente', 47.1, 65.3, 0.2, 12);
  muro('izq', 3.5, 9.2, 0.1, 5);

  // soldier-course brick lines at the bottom of the overhang
  pano('frente', 0.1, 41.7, S, S + 0.22, 1.08, 'ladrillo', BR2);
  pano('frente', 45.3, 69.1, S, S + 0.22, 0.18, 'ladrillo', BR2);
  pano('izq', 1.1, 11.5, S, S + 0.22, 0.08, 'ladrillo', BR2);

  // ---------- Entrance recess ----------
  for (let i = 0; i < 4; i++) {
    ventana('frente', 42.3, 44.8, G0 + i * FP, G0 + (i + 1) * FP - 0.1, 3.4, {vidrio: 0x5d707c, marco: 0x8b9195, nx: 2, ny: 2});
  }
  ventana('frente', 42.0, 45.0, 0.6, 3.2, 3.4, {vidrio: VOSC, marco: MAR, nx: 3, ny: 1});
  caja(41.75, 45.25, 3.35, 3.55, 3.4 - 0.05, 3.6, 'metal', 0x4a4d50);
  caja(41.8, 45.3, 0, 0.6, 3.36, 3.6, 'concreto', CON);

  // ---------- Ground floor, left wing ----------
  caja(0.8, 41.6, 0, 0.8, 2.1, 2.6, 'concreto', CON);
  for (let k = 0; k < 5; k++) {
    const a = 1.8 + k * 7.7;
    ventana('frente', a, a + 7.3, 0.9, 3.25, 2.6, {vidrio: VOSC, marco: MAR, nx: 4, ny: 1});
  }
  for (let k = 0; k < 20; k++) {
    const a = 1.5 + k * 1.95;
    if (k % 6 === 4) {
      caja(a, a + 1.4, 0.8, 1.6, 2.15, 2.5, 'metal', 0xb9bcbc);
      for (let j = 0; j < 5; j++) pano('frente', a + 0.08, a + 1.32, 0.9 + j * 0.14, 0.95 + j * 0.14, 2.13, 'metal', 0x77797a);
    } else {
      caja(a, a + 1.6, 0.8, 1.25, 2.15, 2.5, 'concreto', 0xb5b0a4);
      techo(a + 0.08, a + 1.52, 2.2, 2.46, 1.26, 'liso', 0x4d6138);
    }
  }

  // ---------- Ground floor, right wing ----------
  caja(45.4, 62.6, 0, 0.8, 1.3, 1.8, 'concreto', CON);
  for (let k = 0; k < 3; k++) {
    const a = 45.8 + k * 5.65;
    ventana('frente', a, a + 5.4, 0.9, 3.25, 1.8, {vidrio: VOSC, marco: MAR, nx: 4, ny: 1});
  }
  for (let k = 0; k < 8; k++) {
    const a = 45.8 + k * 2.08;
    if (k === 1 || k === 5) {
      caja(a, a + 1.4, 0.8, 1.6, 1.35, 1.7, 'metal', 0xb9bcbc);
      for (let j = 0; j < 5; j++) pano('frente', a + 0.08, a + 1.32, 0.9 + j * 0.14, 0.95 + j * 0.14, 1.33, 'metal', 0x77797a);
    } else {
      caja(a, a + 1.65, 0.8, 1.25, 1.35, 1.7, 'concreto', 0xb5b0a4);
      techo(a + 0.08, a + 1.57, 1.4, 1.66, 1.26, 'liso', 0x4d6138);
    }
  }
  ventana('frente', 64.6, 66.3, 1.1, 2.9, 1.8, {vidrio: NEG, marco: MAR, nx: 2, ny: 1});
  caja(66.7, 67.8, 1.9, 3.2, 1.72, 1.8, 'metal', 0xb9b8b0);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++)
    pano('frente', 66.8 + i * 0.47, 67.2 + i * 0.47, 2.0 + j * 0.35, 2.28 + j * 0.35, 1.7, 'liso', 0x2a2b2d);

  // ---------- Low garage volume on the right ----------
  caja(69.1, 73.5, S, LOW, 2.6, 3.0, 'ladrillo', BR);
  caja(69.1, 73.5, S, LOW - 0.4, 3.0, 32.4, 'concreto', GRIS);
  caja(73.2, 73.5, LOW - 0.4, LOW, 3.0, 32.4, 'concreto', GRIS);
  caja(69.1, 73.2, LOW - 0.4, LOW, 32.1, 32.4, 'concreto', GRIS);
  techo(69.1, 73.2, 3.0, 32.1, LOW - 0.39, 'concreto', ROOF);
  pano('frente', 69.1, 73.5, S, S + 0.22, 2.58, 'ladrillo', BR2);
  pano('frente', 69.1, 73.5, LOW - 0.2, LOW, 2.58, 'ladrillo', BR2);
  caja(73.1, 73.5, 0, S, 2.6, 6.5, 'concreto', GRIS);
  caja(69.1, 73.5, 0, S, 6.5, 32.4, 'concreto', GRIS);
  soffit(69.1, 73.1, 2.6, 6.5, S - 0.01, 0x3a3938);
  pano('frente', 69.1, 73.1, 0, S, 6.47, 'metal', NEG);
  for (let j = 1; j < 8; j++) pano('frente', 69.15, 73.05, j * 0.42, j * 0.42 + 0.04, 6.45, 'metal', 0x37393b);
  pano('der', 2.6, 6.5, 0, S, 69.12, 'liso', 0x4a3029);
  // formwork joints of the blank rendered side wall
  for (let k = 1; k < 6; k++) pano('der', 3 + k * 4.9, 3.05 + k * 4.9, 0, LOW, 73.49, 'liso', 0x6d6e71);
  pano('der', 3.0, 32.4, S - 0.05, S + 0.05, 73.49, 'liso', 0x6d6e71);

  // ---------- Right side facade above the garage ----------
  for (let i = 1; i < 4; i++) {
    const y = 9.35 + (i - 1) * FP;
    const h = i === 3 ? 17.2 : y + 1.7;
    ventana('der', 2.8, 8.2, y, h, 69.1, {vidrio: VID, marco: MAR, nx: 4, ny: 1});
    ventana('der', 20.5, 29.5, y, h, 69.1, {vidrio: VID, marco: MAR, nx: 6, ny: 1});
    // louvres at the back of the deep recess
    pano('der', 12.6, 15.9, y, y + 2.0, 67.53, 'metal', NEG);
    for (let j = 0; j < 8; j++) pano('der', 12.65, 15.85, y + 0.1 + j * 0.24, y + 0.17 + j * 0.24, 67.56, 'metal', 0x55504c);
    if (i > 1) caja(67.5, 68.0, y - 0.6, y - 0.3, 11, 16.5, 'ladrillo', BR2);
  }

  // ---------- Back and courtyard facades: ribbon windows ----------
  for (let i = 0; i < 4; i++) {
    const y = G0 + i * FP + 0.3;
    for (let k = 0; k < 4; k++) {
      const a = 34.8 + k * 8.4;
      ventana('fondo', a, a + 8.2, y, y + 1.6, 32.4, {vidrio: 0x54646d, marco: MAR, nx: 6, ny: 1});
    }
    for (let k = 0; k < 2; k++) {
      const a = 15 + k * 8.4;
      ventana('izq', a, a + 8.2, y, y + 1.6, 33.6, {vidrio: 0x54646d, marco: MAR, nx: 6, ny: 1});
    }
    ventana('fondo', 2.2, 12.8, y + 1.0, y + 2.4, 11.5, {vidrio: 0x54646d, marco: MAR, nx: 7, ny: 1});
    ventana('fondo', 20.2, 32.4, y + 1.0, y + 2.4, 11.5, {vidrio: 0x54646d, marco: MAR, nx: 8, ny: 1});
  }
  for (let k = 0; k < 4; k++)
    ventana('fondo', 35.5 + k * 8.2, 41.5 + k * 8.2, 1.0, 2.8, 32.4, {vidrio: VOSC, marco: MAR, nx: 4, ny: 1});
  for (let k = 0; k < 2; k++)
    ventana('izq', 15.5 + k * 8.2, 22 + k * 8.2, 1.0, 2.8, 33.6, {vidrio: VOSC, marco: MAR, nx: 4, ny: 1});

  // ---------- Low service volume behind the left wing ----------
  caja(1.4, 33.6, 0, 6.2, 11.5, 14.0, 'ladrillo', BR);
  techo(1.5, 33.5, 11.55, 13.9, 6.22, 'concreto', ROOF);
  pano('izq', 11.5, 14.0, 6.0, 6.2, 1.38, 'metal', 0x4c3a34);
  pano('izq', 12.1, 13.4, 3.8, 5.8, 1.37, 'metal', NEG);
  for (let j = 0; j < 9; j++) pano('izq', 12.15, 13.35, 3.9 + j * 0.21, 3.96 + j * 0.21, 1.35, 'metal', 0x4a4b4d);
  pano('izq', 11.9, 13.6, 0, 2.7, 1.37, 'metal', 0x222326);
  pano('izq', 12.73, 12.77, 0, 2.7, 1.35, 'metal', 0x4a4b4d);
  for (let k = 0; k < 5; k++)
    ventana('fondo', 3 + k * 6.1, 6.6 + k * 6.1, 3.9, 5.2, 14.0, {vidrio: VOSC, marco: MAR, nx: 3, ny: 1});

  // left side ground floor
  ventana('izq', 3.6, 9.4, 0.8, 2.9, 0.8, {vidrio: VOSC, marco: MAR, nx: 4, ny: 1});
  pano('izq', 10.1, 11.1, 1.2, 2.6, 0.78, 'metal', NEG);
  for (let j = 0; j < 6; j++) pano('izq', 10.15, 11.05, 1.3 + j * 0.21, 1.36 + j * 0.21, 0.76, 'metal', 0x4a4b4d);

  // screened stair tower behind the left wing
  caja(14, 19, 6.2, 17.4, 11.5, 14.0, 'metal', 0x66736f);
  for (let j = 0; j < 14; j++) {
    const y = 6.7 + j * 0.76;
    pano('izq', 11.6, 13.9, y, y + 0.06, 13.98, 'metal', 0x424d4a);
    pano('fondo', 14.1, 18.9, y, y + 0.06, 14.0 - 0.0 + 0.02, 'metal', 0x424d4a);
  }
  caja(13.75, 14, 6.2, 17.7, 11.5, 11.8, 'metal', 0xb4b9bb);

  // ---------- Roof surfaces and parapets ----------
  techo(0.1, 41.7, 1.1, 11.5, R + 0.01, 'concreto', ROOF);
  techo(41.7, 45.3, 3.4, 11.5, R + 0.01, 'concreto', ROOF);
  techo(45.3, 69.1, 0.2, 11.5, R + 0.01, 'concreto', ROOF);
  techo(33.6, 69.1, 11.5, 32.4, R + 0.01, 'concreto', ROOF);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, R, T, z0, z1, 'ladrillo', BR);
    techo(x0, x1, z0, z1, T + 0.01, 'metal', 0x6f625c);
  };
  par(0.1, 41.7, 1.1, 1.4);
  par(0.1, 0.4, 1.4, 11.2);
  par(0.1, 33.9, 11.2, 11.5);
  par(41.4, 41.7, 1.4, 3.7);
  par(41.7, 45.3, 3.4, 3.7);
  par(45.3, 45.6, 0.5, 3.7);
  par(45.3, 69.1, 0.2, 0.5);
  par(68.8, 69.1, 0.5, 32.1);
  par(33.6, 69.1, 32.1, 32.4);
  par(33.6, 33.9, 11.5, 32.1);
  baranda('frente', 0.4, 41.4, T, 1.25, {alto: 0.7, color: 0x6c7175, cada: 1.8});
  baranda('frente', 45.5, 68.9, T, 0.35, {alto: 0.7, color: 0x6c7175, cada: 1.8});

  // ---------- Set-back glazed top floor at the rear ----------
  caja(36, 66, R, 21.3, 17, 31, 'liso', 0x62676b);
  caja(35.6, 66.4, 21.3, 21.6, 16.6, 31.4, 'metal', 0x7b8185);
  soffit(35.6, 66.4, 16.6, 31.4, 21.29, 0x5b6064);
  techo(35.8, 66.2, 16.8, 31.2, 21.62, 'concreto', ROOF);
  for (let k = 0; k < 4; k++) {
    const a = 36.4 + k * 7.35;
    ventana('fondo', a, a + 7.1, 18.9, 21.1, 31, {vidrio: 0x43525b, marco: MAR, nx: 5, ny: 1});
    ventana('frente', a, a + 7.1, 18.9, 21.1, 17, {vidrio: 0x43525b, marco: MAR, nx: 5, ny: 1});
  }
  ventana('izq', 17.5, 30.5, 18.9, 21.1, 36, {vidrio: 0x43525b, marco: MAR, nx: 9, ny: 1});
  ventana('der', 17.5, 30.5, 18.9, 21.1, 66, {vidrio: 0x43525b, marco: MAR, nx: 9, ny: 1});
  baranda('fondo', 35.8, 66.2, 21.6, 31.2, {alto: 0.9, color: 0xb0b5b8, cada: 1.6});
  baranda('izq', 16.8, 31.2, 21.6, 35.8, {alto: 0.9, color: 0xb0b5b8, cada: 1.6});
  baranda('der', 16.8, 31.2, 21.6, 66.2, {alto: 0.9, color: 0xb0b5b8, cada: 1.6});

  // rooftop equipment
  caja(50, 54, R, 19.9, 7, 10, 'metal', 0x9b9fa0);
  caja(57, 59.5, R, 19.7, 7.5, 10, 'metal', 0x8d9294);
  caja(24, 28, R, 20.0, 6.5, 9.5, 'metal', 0x9b9fa0);

  // ---------- "enel" rooftop letters, facing the left street ----------
  for (let k = 0; k < 5; k++) caja(0.6, 0.72, R, 19.6, 4.3 + k * 1.35, 4.42 + k * 1.35, 'metal', 0x767b7e);
  caja(0.5, 0.8, 19.5, 19.65, 4.1, 10.0, 'metal', 0x767b7e);
  baranda('izq', 4.1, 10.0, T, 0.25, {alto: 0.6, color: 0x767b7e, cada: 1.0});
  const Y = 19.64, st = 0.26;
  // u runs left to right as read from the street, i.e. toward decreasing z
  const trazo = (u0, u1, y0, y1, c) => caja(0.5, 0.75, Y + y0, Y + y1, 9.8 - u1, 9.8 - u0, 'liso', c);
  const letraE = (u, c, c2) => {
    trazo(u, u + st, 0, 1.35, c);
    trazo(u + st, u + 1.35, 0, st, c2);
    trazo(u + st, u + 1.35, 0.56, 0.56 + st * 0.9, c);
    trazo(u + st, u + 1.35, 1.35 - st, 1.35, c);
    trazo(u + 1.35 - st, u + 1.35, 0.79, 1.35 - st, c2);
  };
  letraE(0.1, 0xd8432f, 0xe2703a);
  trazo(1.8, 1.8 + st, 0, 1.35, 0xc64a7c);
  trazo(1.8 + st, 3.1, 1.35 - st, 1.35, 0x9a5fa8);
  trazo(3.1 - st, 3.1, 0, 1.35 - st, 0x6d6fb8);
  letraE(3.45, 0x3f86c6, 0x49a6cf);
  trazo(5.15, 5.15 + st, 0, 1.95, 0x4fae6a);
  trazo(5.15 + st, 5.65, 0, st, 0x4fae6a);
}
