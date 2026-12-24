export const medidas = { ancho: 16.6, fondo: 22.4, alto: 14.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd2c09a, CREMA2 = 0xc4b48f, BANDA = 0x8d7a62, ZOC = 0x75685a;
  const TEJA = 0x3b3a3a, MARCO = 0x3a3029, BLANCO = 0xd8d6cf, VID = 0x36424a, VIDC = 0x9aa8ae;
  const F = 0.25;   // main facade plane
  const FI = 1.15;  // recessed left bay plane
  const H = 12.2;

  // --- Massing ---
  caja(2.8, 16.55, 0, H, F, 11.55, 'liso', CREMA);
  caja(0.25, 2.8, 0, H, FI, 11.55, 'liso', CREMA);
  caja(0.25, 11.35, 0, H, 11.55, 18.65, 'liso', CREMA2);
  caja(2.95, 11.35, 0, 9.2, 18.65, 22.25, 'liso', CREMA2);

  // --- Plinth and slab bands ---
  caja(2.8, 16.55, 0, 0.6, F - 0.06, F, 'concreto', ZOC);
  caja(0.25, 2.8, 0, 0.6, FI - 0.06, FI, 'concreto', ZOC);
  const bandas = [[3.0, 3.3], [6.1, 6.35], [9.05, 9.5]];
  for (const [b0, b1] of bandas) {
    const s = b0 > 9 ? 0.16 : 0.1;
    caja(2.8, 16.55, b0, b1, F - s, F, 'concreto', BANDA);
    caja(0.25, 2.8, b0, b1, FI - s, FI, 'concreto', BANDA);
  }

  // --- Main facade windows: three bays plus the recessed glazed bay ---
  const ejes = [[3.6, 6.6], [8.0, 11.0], [12.4, 15.4]];
  const pisos = [[4.15, 5.6], [7.2, 8.65], [10.15, 11.6]];
  pisos.forEach(([y0, y1], j) => {
    ejes.forEach(([a0, a1], i) => {
      caja(a0 - 0.12, a1 + 0.12, y0 - 0.14, y0 - 0.02, F - 0.12, F, 'concreto', BANDA);
      if (j === 2) {
        // top floor: dark surround with pale sashes
        caja(a0 - 0.1, a1 + 0.1, y1 + 0.02, y1 + 0.12, F - 0.12, F, 'liso', MARCO);
        ventana('frente', a0, a1, y0, y1, F, { vidrio: VID, marco: MARCO, grosor: 0.12, saliente: 0.08 });
        ventana('frente', a0 + 0.14, a0 + 0.95, y0 + 0.14, y1 - 0.14, F - 0.03, { vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.05, ny: 2 });
        ventana('frente', a0 + 1.0, a1 - 0.14, y0 + 0.14, y1 - 0.14, F - 0.03, { vidrio: VIDC, marco: BLANCO, grosor: 0.06, saliente: 0.05 });
      } else if (j === 0 && i === 2) {
        // barred window
        ventana('frente', a0, a1, y0, y1, F, { vidrio: VID, marco: BLANCO, grosor: 0.06, nx: 8, ny: 4 });
      } else {
        ventana('frente', a0, a1, y0, y1, F, { vidrio: VID, marco: MARCO, grosor: 0.08, nx: 3 });
      }
    });
    // recessed left bay
    if (j === 2) {
      ventana('frente', 0.4, 2.7, 9.75, 11.8, FI, { vidrio: VIDC, marco: BLANCO, grosor: 0.08, nx: 2 });
    } else {
      ventana('frente', 0.5, 2.6, y0, y1, FI, { vidrio: VID, marco: MARCO, grosor: 0.08, nx: 2 });
      caja(0.4, 2.7, y0 - 0.14, y0 - 0.02, FI - 0.1, FI, 'concreto', BANDA);
    }
  });

  // --- Ground floor ---
  ventana('frente', 0.5, 2.6, 1.0, 2.5, FI, { vidrio: VID, marco: MARCO, nx: 5, ny: 3 });
  ventana('frente', 3.6, 6.6, 1.0, 2.5, F, { vidrio: VID, marco: MARCO, nx: 7, ny: 3 });
  ventana('frente', 12.4, 15.4, 1.0, 2.5, F, { vidrio: VID, marco: MARCO, nx: 7, ny: 3 });
  // entrance with side light, surround and canopy
  caja(8.0, 8.2, 0, 2.7, F - 0.15, F, 'concreto', BANDA);
  caja(10.8, 11.0, 0, 2.7, F - 0.15, F, 'concreto', BANDA);
  caja(7.8, 11.2, 2.7, 2.88, F - 0.8, F, 'concreto', BANDA);
  ventana('frente', 8.25, 9.75, 0.05, 2.6, F - 0.07, { vidrio: VID, marco: MARCO, grosor: 0.1, nx: 2 });
  ventana('frente', 9.8, 10.75, 0.05, 2.6, F - 0.07, { vidrio: VID, marco: MARCO, grosor: 0.08, ny: 3 });

  // --- Pitched dark roof with projecting eave ---
  const zE = -0.3, yE = 12.25, zR = 6.0, yR = 13.15;
  const zI = 0.9, yI = yE + (yR - yE) * (zI - zE) / (zR - zE);
  caja(2.8, 16.55, 12.02, yE, zE, F, 'liso', TEJA);
  caja(0.25, 2.8, 12.02, yI, zI, FI, 'liso', TEJA);
  inclinado(2.8, 16.55, yE, zE, yR, zR, 'concreto', TEJA);
  inclinado(0.25, 2.8, yI, zI, yR, zR, 'concreto', TEJA);
  inclinado(0.25, 16.55, yR, zR, H, 11.55, 'concreto', TEJA);
  cuad([16.55, H, zE], [16.55, yR, zR], [16.55, H, 11.55], [16.55, H, zR], 'liso', CREMA2);
  cuad([0.25, H, zI], [0.25, yI, zI], [0.25, yR, zR], [0.25, H, zR], 'liso', CREMA2);
  cuad([0.25, H, zR], [0.25, yR, zR], [0.25, H, 11.55], [0.25, H, 9], 'liso', CREMA2);
  cuad([2.8, H, zE], [2.8, yE, zE], [2.8, yI, zI], [2.8, H, zI], 'liso', TEJA);
  // tile ribs
  for (let i = 1; i < 28; i++) {
    const x = 2.8 + i * 13.75 / 28;
    cuad([x, yE - 0.02, zE], [x, yE + 0.05, zE], [x, yR + 0.05, zR], [x, yR - 0.02, zR], 'liso', 0x2f2e2e);
  }
  caja(0.25, 16.55, yR - 0.08, yR + 0.08, zR - 0.12, zR + 0.12, 'concreto', 0x484543);

  // brick chimney at the left end
  caja(0.5, 1.3, 12.1, 13.9, 2.6, 3.4, 'ladrillo', 0x9a5a42);
  caja(0.4, 1.4, 13.9, 14.02, 2.5, 3.5, 'concreto', 0x6f625a);
  caja(0.65, 1.15, 14.02, 14.2, 2.75, 3.25, 'metal', 0x4a4744);
  caja(0.45, 1.35, 14.2, 14.28, 2.55, 3.45, 'metal', 0x3c3a38);

  // --- Rear flat roofs and parapets ---
  techo(0.25, 11.35, 11.55, 18.65, H + 0.02, 'concreto', 0x85807a);
  caja(0.25, 0.43, H, 12.65, 11.55, 18.65, 'liso', CREMA2);
  caja(11.17, 11.35, H, 12.65, 11.55, 18.65, 'liso', CREMA2);
  caja(0.43, 11.17, H, 12.65, 18.47, 18.65, 'liso', CREMA2);
  caja(4.5, 7.2, H, 13.7, 13.4, 16.0, 'concreto', 0x918a80);
  techo(2.95, 11.35, 18.65, 22.25, 9.22, 'concreto', 0x85807a);
  caja(2.95, 3.1, 9.2, 9.65, 18.65, 22.25, 'liso', CREMA2);
  caja(11.2, 11.35, 9.2, 9.65, 18.65, 22.25, 'liso', CREMA2);
  caja(3.1, 11.2, 9.2, 9.65, 22.1, 22.25, 'liso', CREMA2);

  // --- Rear and courtyard windows ---
  const op = { vidrio: VID, marco: MARCO, nx: 2 };
  for (let j = 0; j < 4; j++) {
    const y0 = 1.05 + j * 3.03, y1 = y0 + 1.4;
    ventana('fondo', 12.6, 15.2, y0, y1, 11.55, op);
    ventana('der', 13.0, 15.0, y0, y1, 11.35, op);
    ventana('der', 16.0, 17.6, y0, y1, 11.35, op);
    if (j < 3) {
      ventana('der', 19.6, 21.3, y0, y1, 11.35, op);
      ventana('fondo', 3.8, 6.2, y0, y1, 22.25, op);
      ventana('fondo', 8.0, 10.4, y0, y1, 22.25, op);
    } else {
      ventana('fondo', 3.8, 6.2, y0, y1, 18.65, op);
      ventana('fondo', 8.0, 10.4, y0, y1, 18.65, op);
    }
  }
  // slab lines on the back faces
  for (const [b0] of bandas) {
    if (b0 < 9) caja(2.95, 11.35, b0, b0 + 0.2, 22.25, 22.3, 'concreto', BANDA);
    caja(11.4, 16.55, b0, b0 + 0.2, 11.55, 11.6, 'concreto', BANDA);
  }
}
