export const medidas = { ancho: 23.5, fondo: 16.6, alto: 18 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb07a59, BR2 = 0x9a6549, OSC = 0x34363a, VID = 0x4a565e, MAR = 0x2e2c2a, CON = 0xa79c8c;
  const H = 15.4;               // brick eaves
  const XR = 23.1, ZF = 3.75, ZB = 16.5, XL = 0.45;
  const rows = [[5.2, 6.75], [7.9, 9.45], [10.6, 12.15], [13.2, 14.75]];
  const op = { vidrio: VID, marco: MAR, grosor: 0.07, saliente: 0.05 };
  const op2 = { vidrio: VID, marco: MAR, grosor: 0.07, saliente: 0.05, nx: 2 };
  const op3 = { vidrio: VID, marco: MAR, grosor: 0.08, saliente: 0.05, nx: 3 };

  // ---- Massing: two wings around a front light well, joined at the back
  caja(XL, 14.05, 0, H, 0, 3.4, 'ladrillo', BR);
  caja(XL, 12.8, 0, H, 3.4, ZB, 'ladrillo', BR);
  caja(12.8, 17.05, 0, H, 7.95, ZB, 'ladrillo', BR);
  caja(17.05, XR, 0, H, ZF, ZB, 'ladrillo', BR);

  // ---- Right wing: raked top, high on the left and low at the corner
  const T = 16.8, x0 = 17.05;
  cuad([x0, H, ZF], [XR, H, ZF], [XR, H + 0.05, ZF], [x0, T, ZF], 'ladrillo', BR);
  cuad([x0, H, ZB], [XR, H, ZB], [XR, H + 0.05, ZB], [x0, T, ZB], 'ladrillo', BR);
  cuad([x0, H, ZF], [x0, H, ZB], [x0, T, ZB], [x0, T, ZF], 'ladrillo', BR);
  cuad([x0, T, ZF], [XR, H + 0.05, ZF], [XR, H + 0.05, ZB], [x0, T, ZB], 'concreto', 0x4b4845);
  // dark flashing along the rake
  cuad([x0, T - 0.16, ZF - 0.03], [XR, H - 0.11, ZF - 0.03], [XR, H + 0.07, ZF - 0.03], [x0, T + 0.02, ZF - 0.03], 'metal', OSC);
  cuad([x0, T + 0.02, ZF - 0.03], [XR, H + 0.07, ZF - 0.03], [XR, H + 0.07, ZF + 0.15], [x0, T + 0.02, ZF + 0.15], 'metal', OSC);
  // eaves on the side street
  caja(XR - 0.1, XR + 0.08, H - 0.12, H + 0.08, ZF, ZB, 'metal', OSC);

  // ---- Dark set-back attic
  caja(17.6, 22.3, H, 17.35, 5.4, 15.7, 'liso', 0x424347);
  caja(17.4, 22.55, 17.35, 17.5, 5.2, 15.9, 'metal', OSC);
  for (let i = 0; i < 5; i++) {
    const a = 5.8 + i * 1.95;
    ventana('der', a, a + 1.65, 16.05, 17.15, 22.3, op2);
  }
  ventana('frente', 19.2, 21.8, 16.7, 17.2, 5.4, op2);

  // ---- Flat roof of the left and middle volumes
  techo(XL + 0.2, 13.85, 0.2, 3.4, H + 0.02, 'concreto', 0x6f6a64);
  techo(XL + 0.2, 12.6, 3.4, ZB - 0.2, H + 0.02, 'concreto', 0x6f6a64);
  techo(12.6, 17.05, 8.15, ZB - 0.2, H + 0.02, 'concreto', 0x6f6a64);
  const P = H + 0.65;
  caja(XL, 14.05, H, P, 0, 0.2, 'ladrillo', BR);
  caja(XL, XL + 0.2, H, P, 0.2, ZB, 'ladrillo', BR);
  caja(XL, 17.05, H, P, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(13.85, 14.05, H, P, 0.2, 3.4, 'ladrillo', BR);
  caja(12.6, 14.05, H, P, 3.2, 3.4, 'ladrillo', BR);
  caja(12.6, 12.8, H, P, 3.4, 8.15, 'ladrillo', BR);
  caja(12.8, 17.05, H, P, 7.95, 8.15, 'ladrillo', BR);
  caja(XL, 14.09, P, P + 0.08, -0.04, 0.24, 'concreto', CON);
  // stair and lift core, tank, chimney
  caja(8.2, 11.8, H, 17.75, 9.5, 13.5, 'ladrillo', BR2);
  caja(8.05, 11.95, 17.75, 17.9, 9.35, 13.65, 'concreto', 0x77716a);
  pano('frente', 9.4, 10.3, H + 0.02, 17.45, 9.47, 'metal', 0x55585a);
  caja(3.0, 3.8, H, 17.1, 11.5, 12.3, 'ladrillo', BR2);
  caja(2.9, 3.9, 17.1, 17.22, 11.4, 12.4, 'concreto', CON);

  // ---- Front, right wing: mostly blank brick with a close pair of windows
  for (const [a, b] of rows) {
    ventana('frente', 18.85, 19.8, a, b, ZF, op);
    ventana('frente', 20.1, 21.15, a, b, ZF, op);
    caja(18.75, 21.25, a - 0.12, a, ZF - 0.08, ZF, 'ladrillo', BR2);
  }
  ventana('frente', 18.4, 21.7, 1.0, 3.3, ZF, op3);

  // ---- Front, left wing
  for (const [a, b] of rows) {
    ventana('frente', 1.5, 4.5, a, b, 0, op3);
    ventana('frente', 5.7, 6.8, a, b, 0, op);
    ventana('frente', 7.8, 8.9, a, b, 0, op);
    ventana('frente', 10.1, 13.1, a, b, 0, op3);
    caja(1.4, 4.6, a - 0.12, a, -0.08, 0, 'ladrillo', BR2);
    caja(5.6, 9.0, a - 0.12, a, -0.08, 0, 'ladrillo', BR2);
    caja(10.0, 13.2, a - 0.12, a, -0.08, 0, 'ladrillo', BR2);
  }
  ventana('frente', 1.5, 4.8, 1.0, 3.2, 0, op3);
  ventana('frente', 9.9, 13.1, 1.0, 3.2, 0, op3);
  ventana('frente', 6.2, 8.4, 0.1, 2.8, 0, { vidrio: 0x39434a, marco: MAR, grosor: 0.1, nx: 2 });
  caja(5.8, 8.8, 3.05, 3.25, -0.9, 0, 'concreto', CON);
  caja(XL, 14.05, 0, 0.45, -0.05, 0, 'concreto', 0x7d756b);

  // ---- Light well
  for (const [a, b] of rows) {
    ventana('frente', 13.6, 16.2, a, b, 7.95, op2);
    ventana('der', 4.8, 6.2, a, b, 12.8, op);
    ventana('izq', 5.0, 6.4, a, b, 17.05, op);
  }
  ventana('frente', 14.2, 15.8, 0.1, 2.6, 7.95, op2);

  // ---- Right side (side street): narrow window + wide window on four floors
  for (const [a, b] of rows) {
    ventana('der', 5.1, 6.5, a, b, XR, op);
    caja(XR, XR + 0.07, a - 0.12, a, 5.0, 6.6, 'ladrillo', BR2);
    ventana('der', 8.6, 12.7, a - 0.1, b, XR, op3);
    caja(XR, XR + 0.08, a - 0.24, a - 0.1, 8.45, 12.85, 'ladrillo', BR2);
    caja(XR, XR + 0.08, b, b + 0.14, 8.45, 12.85, 'concreto', 0x8a7667);
    ventana('der', 14.3, 15.3, a, b, XR, op);
  }
  // shopfronts on the ground floor
  pano('der', 4.2, 16.1, 0.1, 3.85, XR + 0.015, 'liso', 0x3a3330);
  for (let i = 0; i < 5; i++) {
    const a = 4.4 + i * 2.35;
    ventana('der', a, a + 2.1, i === 2 ? 0.12 : 0.55, 3.0, XR + 0.02,
      { vidrio: i % 2 ? 0x7d7a55 : 0x5d6458, marco: 0x26221f, grosor: 0.08, saliente: 0.05, nx: 2 });
  }
  pano('der', 4.4, 15.9, 3.2, 3.75, XR + 0.04, 'liso', 0x5a4636);
  caja(XR, XR + 0.1, 3.85, 4.05, ZF, ZB, 'concreto', CON);
  caja(XR, XR + 0.06, 0, 0.3, ZF, 4.2, 'concreto', 0x7d756b);

  // ---- Back
  for (const [a, b] of rows) {
    rejilla(1.2, 22.4, a, b, 7, 1, (u0, u1, v0, v1, i) => {
      ventana('fondo', u0, u1, v0, v1, ZB, i % 2 ? op : op2);
    }, { margenX: 0.65, margenY: 0 });
  }
  ventana('fondo', 3, 5, 1.2, 2.8, ZB, op2);
  ventana('fondo', 17.5, 20, 1.2, 2.8, ZB, op2);
  pano('fondo', 10.8, 12, 0.02, 2.4, ZB + 0.02, 'metal', 0x4d4f50);
  // The left side stays as a blank brick party wall.
}
