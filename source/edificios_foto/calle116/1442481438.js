export const medidas = { ancho: 10.1, fondo: 16.0, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x858990, GRIS2 = 0x7b8087, JUNTA = 0x5b5f66, ZOC = 0x64686d;
  const MARCO = 0xd5d9dc, VID = 0x33475a, AZUL = 0x2d5880, OSC = 0x22262b;
  const ZL = 3.5, ZR = 0.12, ZB = 15.7, XC = 6.5, XR = 10.1;
  const HL = 6.3, HR = 6.75;

  // Main volumes: recessed left wing and projecting right wing
  caja(0, XC, 0, HL, ZL, ZB, 'liso', GRIS);
  caja(XC, XR, 0, HR, ZR, ZB, 'liso', GRIS);

  // Roof surfaces and parapets
  techo(0.15, XC, ZL + 0.15, ZB - 0.15, HL + 0.01, 'concreto', 0x77787a);
  techo(XC + 0.15, XR - 0.15, ZR + 0.15, ZB - 0.15, HR + 0.01, 'concreto', 0x77787a);
  caja(0, XC, HL, HL + 0.2, ZL, ZL + 0.15, 'liso', GRIS);
  caja(0, 0.15, HL, HL + 0.2, ZL + 0.15, ZB, 'liso', GRIS2);
  caja(0.15, XC, HL, HL + 0.2, ZB - 0.15, ZB, 'liso', GRIS2);
  caja(XC, XR - 0.15, HR, HR + 0.15, ZR, ZR + 0.15, 'liso', GRIS);
  caja(XC, XC + 0.15, HR, HR + 0.15, ZR + 0.15, ZB, 'liso', GRIS);
  caja(XC + 0.15, XR - 0.15, HR, HR + 0.15, ZB - 0.15, ZB, 'liso', GRIS2);
  // Pale party-wall coping on the right
  caja(XR - 0.15, XR, HR, 7.0, ZR, ZB, 'concreto', 0xb9b5a8);
  // Thin metal flashing
  caja(0, XC, HL + 0.2, HL + 0.24, ZL - 0.03, ZL + 0.17, 'metal', 0x6b7076);
  caja(XC - 0.03, XR - 0.15, HR + 0.15, HR + 0.19, ZR - 0.03, ZR + 0.17, 'metal', 0x6b7076);

  // Horizontal facade grooves, interrupted at the openings
  const junta = (cara, a0, a1, y, p) => pano(cara, a0, a1, y - 0.015, y + 0.015, p - 0.008, 'liso', JUNTA);
  for (const y of [2.6, 3.1, 5.65]) junta('frente', 0, XC, y, ZL);
  for (const y of [4.15, 4.75]) {
    junta('frente', 0, 0.8, y, ZL);
    junta('frente', 2.2, 3.05, y, ZL);
    junta('frente', 5.85, XC, y, ZL);
  }
  for (const y of [1.0, 1.75]) {
    junta('frente', 0, 0.8, y, ZL);
    junta('frente', 2.2, 3.35, y, ZL);
  }
  for (const y of [2.6, 3.1]) {
    junta('frente', XC, XR, y, ZR);
    junta('izq', ZR, ZL, y, XC);
  }
  for (const y of [5.6, 6.15]) junta('izq', ZR, ZL, y, XC);
  junta('frente', XC, XR, 5.6, ZR);
  for (const y of [4.15, 4.75]) {
    junta('izq', 1.45, ZL, y, XC);
    junta('frente', 9.65, XR, y, ZR);
  }
  for (const y of [1.0, 1.75]) {
    junta('izq', ZR, ZL, y, XC);
    junta('frente', XC, 7.15, y, ZR);
    junta('frente', 9.7, XR, y, ZR);
  }

  // Base course
  caja(0, 5.5, 0, 0.2, ZL - 0.03, ZL, 'concreto', ZOC);
  caja(XC, XR, 0, 0.2, ZR - 0.03, ZR, 'concreto', ZOC);
  caja(XC - 0.03, XC, 0, 0.2, ZR, ZL, 'concreto', ZOC);

  const op = (vidrio, nx, ny) => ({ vidrio, marco: MARCO, grosor: 0.06, saliente: 0.05, nx, ny });

  // LEFT WING, upper floor
  ventana('frente', 0.8, 2.2, 4.05, 5.25, ZL, op(VID, 2, 1));
  ventana('frente', 0.8, 2.2, 3.55, 4.05, ZL, op(VID, 2, 1));
  ventana('frente', 3.05, 3.65, 4.05, 5.25, ZL, op(AZUL, 1, 1));
  ventana('frente', 3.65, 5.85, 4.05, 5.25, ZL, op(VID, 1, 1));
  ventana('frente', 3.05, 5.85, 3.55, 4.05, ZL, op(VID, 4, 1));

  // LEFT WING, ground floor
  ventana('frente', 0.8, 2.2, 0.6, 2.35, ZL, op(VID, 2, 1));
  ventana('frente', 3.35, 5.45, 1.1, 2.35, ZL, op(VID, 2, 1));
  ventana('frente', 3.35, 5.45, 0.6, 1.1, ZL, op(VID, 3, 1));
  // Glass entrance door and step
  ventana('frente', 5.5, 6.4, 0.1, 2.4, ZL, op(AZUL, 2, 1));
  caja(5.4, 6.47, 0, 0.1, ZL - 0.4, ZL, 'concreto', 0x9a9a94);
  caja(5.91, 5.95, 0.9, 1.4, ZL - 0.1, ZL, 'metal', 0xc8ccd0);

  // RIGHT WING, corner window on the upper floor
  ventana('frente', 6.52, 7.0, 4.2, 5.35, ZR, op(AZUL, 1, 1));
  ventana('frente', 7.0, 9.6, 4.2, 5.35, ZR, op(VID, 1, 1));
  ventana('frente', 6.52, 9.6, 3.7, 4.2, ZR, op(VID, 4, 1));
  ventana('izq', ZR + 0.02, 1.4, 4.2, 5.35, XC, op(AZUL, 2, 1));
  ventana('izq', ZR + 0.02, 1.4, 3.7, 4.2, XC, op(AZUL, 2, 1));
  // Dark louvred panel below it
  caja(7.1, 8.9, 3.22, 3.55, ZR - 0.05, ZR, 'metal', OSC);
  for (let i = 0; i < 3; i++) {
    const y = 3.27 + i * 0.1;
    caja(7.12, 8.88, y, y + 0.03, ZR - 0.08, ZR - 0.05, 'metal', 0x3a3f45);
  }

  // RIGHT WING, ground floor window
  ventana('frente', 7.2, 9.65, 1.15, 2.45, ZR, op(VID, 1, 1));
  ventana('frente', 7.2, 9.65, 0.45, 1.15, ZR, op(VID, 3, 1));

  // ARRIENDO banner at the top of the right wing
  caja(6.55, 9.45, 5.7, 6.75, ZR - 0.04, ZR, 'liso', 0xe3cf3a);
  aviso('frente', 6.55, 9.45, 6.3, 6.75, ZR - 0.05, 'ARRIENDO', { fondo: 0xe3cf3a, tinta: 0x1c1a16 });
  aviso('frente', 6.55, 9.45, 6.0, 6.3, ZR - 0.05, 'IPS - OFICINAS - COMERCIO - OTROS', { fondo: 0xe3cf3a, tinta: 0x1c1a16 });
  aviso('frente', 6.55, 9.45, 5.7, 6.0, ZR - 0.05, '318 697 9034 - 318 287 9690', { fondo: 0xc93a38, tinta: 0xf4efe6 });

  // Small notice and floodlight on the left wing
  caja(5.5, 5.9, 5.3, 5.62, ZL - 0.03, ZL, 'liso', 0xe6e6dc);
  pano('frente', 5.6, 5.8, 5.38, 5.52, ZL - 0.036, 'liso', 0xd8c234);
  caja(3.55, 3.61, 6.0, 6.06, ZL - 0.3, ZL, 'metal', OSC);
  caja(3.38, 3.78, 5.98, 6.16, ZL - 0.38, ZL - 0.28, 'metal', OSC);
  // Security cameras
  caja(0.5, 0.58, 5.8, 5.88, ZL - 0.22, ZL, 'metal', OSC);
  caja(9.8, 9.88, 5.72, 5.8, ZR - 0.22, ZR, 'metal', OSC);

  // Rear facade: plain, regular windows
  for (const [y0, y1] of [[0.9, 2.3], [3.8, 5.2]]) {
    rejilla(0.6, 9.5, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, op(VID, 2, 1));
    }, { margenX: 0.35, margenY: 0 });
  }
  pano('fondo', 0, XR, 3.0, 3.04, ZB + 0.01, 'liso', JUNTA);

  // Rooftop: stair housing, skylight and water tank base
  caja(3.6, 6.3, HL, 6.95, 11.2, 14.2, 'liso', GRIS2);
  techo(3.6, 6.3, 11.2, 14.2, 6.96, 'concreto', 0x6d6f72);
  caja(1.5, 3.0, HL, HL + 0.25, 7.5, 9.5, 'metal', 0xb5babd);
  techo(1.58, 2.92, 7.58, 9.42, HL + 0.26, 'vidrio', 0x6f8796);
}
