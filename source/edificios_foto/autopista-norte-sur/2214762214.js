export const medidas = { ancho: 6.0, fondo: 14.1, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8a5140, LADOSC = 0x70402f, CONC = 0xa8a196, CREMA = 0xc9c0ae;
  const NEGRO = 0x24211f, REJA = 0x302c2a, VID = 0x2f3a40, MARCO = 0xd6d2c8;
  const TEJA1 = 0x96553f, TEJA2 = 0x854a37;

  // --- Main volumes ---
  caja(0, 6, 0, 2.6, 0.4, 10, 'ladrillo', LAD);
  caja(0, 6, 2.6, 5.3, 0, 10, 'ladrillo', LAD);
  // Low rear volume
  caja(0, 6, 0, 2.75, 10, 13.9, 'ladrillo', LAD);
  caja(0, 6, 2.75, 2.9, 10, 14.0, 'concreto', CONC);
  caja(0, 0.15, 2.9, 3.2, 10, 14.0, 'ladrillo', LADOSC);
  caja(5.85, 6, 2.9, 3.2, 10, 14.0, 'ladrillo', LADOSC);
  caja(0.15, 5.85, 2.9, 3.2, 13.85, 14.0, 'ladrillo', LADOSC);

  // --- Ground floor piers framing the recesses ---
  caja(0, 0.35, 0, 2.6, 0, 0.4, 'ladrillo', LAD);
  caja(3.1, 3.45, 0, 2.6, 0, 0.4, 'ladrillo', LAD);
  caja(5.7, 6, 0, 2.6, 0, 0.4, 'ladrillo', LAD);
  caja(4.5, 5.7, 0, 0.85, 0, 0.4, 'ladrillo', LAD);
  caja(4.5, 4.65, 0.85, 2.6, 0, 0.4, 'ladrillo', LAD);
  caja(4.62, 5.73, 0.85, 0.93, -0.06, 0.4, 'concreto', CONC);
  caja(3.45, 4.5, 0, 0.12, 0, 0.4, 'concreto', CONC);

  // Floor slab band
  caja(0, 6, 2.55, 2.8, -0.12, 0.02, 'concreto', CREMA);

  // --- Garage gate: dark metal with glazed upper strip and bars ---
  caja(0.35, 3.1, 0, 2.5, 0.3, 0.4, 'metal', NEGRO);
  rejilla(0.4, 3.05, 1.75, 2.42, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.3, { vidrio: VID, marco: REJA, grosor: 0.05, saliente: 0.04 });
  }, { margenX: 0.04, margenY: 0.02 });
  for (let i = 0; i <= 16; i++) {
    const x = 0.42 + i * 0.1625;
    caja(x - 0.015, x + 0.015, 0.08, 1.72, 0.26, 0.3, 'metal', 0x4a4441);
  }
  caja(0.35, 3.1, 0.85, 0.93, 0.25, 0.3, 'metal', 0x4a4441);

  // --- Entrance door ---
  caja(3.5, 4.45, 0.12, 2.2, 0.32, 0.4, 'metal', 0x4b3026);
  ventana('frente', 3.5, 4.45, 2.2, 2.55, 0.4, { vidrio: VID, marco: REJA, grosor: 0.05 });
  ventana('frente', 3.65, 3.9, 0.95, 2.0, 0.32, { vidrio: VID, marco: REJA, grosor: 0.04, saliente: 0.03 });
  caja(4.28, 4.33, 1.0, 1.3, 0.27, 0.32, 'metal', 0xb0a898);

  // --- Ground floor window with security bars ---
  ventana('frente', 4.65, 5.7, 0.93, 2.5, 0.4, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  for (let i = 0; i <= 8; i++) {
    const x = 4.7 + i * 0.119;
    caja(x - 0.012, x + 0.012, 0.93, 2.55, 0.06, 0.09, 'metal', REJA);
  }
  caja(4.65, 5.7, 1.68, 1.72, 0.05, 0.09, 'metal', REJA);

  // --- Upper floor windows ---
  const altas = [[0.55, 2.75, 3], [3.55, 5.45, 3]];
  for (const [a, b, n] of altas) {
    caja(a - 0.1, b + 0.1, 3.3, 3.42, -0.12, 0.02, 'concreto', CREMA);
    caja(a - 0.1, b + 0.1, 4.8, 4.94, -0.1, 0.02, 'concreto', CREMA);
    ventana('frente', a, b, 3.42, 4.8, 0, { vidrio: VID, marco: MARCO, nx: n, ny: 1 });
  }

  // --- Gable ends in brick ---
  for (const x of [0.01, 5.99]) {
    cuad([x, 5.3, 0], [x, 5.3, 10], [x, 6.97, 5.05], [x, 6.97, 4.95], 'ladrillo', LAD);
  }

  // --- Clay tile gable roof, ridge parallel to the street ---
  const N = 20;
  for (let i = 0; i < N; i++) {
    const x0 = i * 6 / N, x1 = (i + 1) * 6 / N;
    const c = i % 2 ? TEJA1 : TEJA2;
    cuad([x0, 5.15, -0.45], [x1, 5.15, -0.45], [x1, 7.0, 5], [x0, 7.0, 5], 'liso', c);
    cuad([x0, 5.15, 10.45], [x1, 5.15, 10.45], [x1, 7.0, 5], [x0, 7.0, 5], 'liso', c);
  }
  caja(0, 6, 6.93, 7.07, 4.88, 5.12, 'liso', TEJA2);
  // Eaves: fascia, gutter and soffit
  caja(0, 6, 5.03, 5.17, -0.52, -0.4, 'metal', 0x5a4a42);
  caja(0, 6, 5.05, 5.12, -0.42, 0.02, 'liso', CREMA);
  caja(0, 6, 5.03, 5.17, 10.4, 10.52, 'metal', 0x5a4a42);
  caja(0, 6, 5.05, 5.12, 9.98, 10.42, 'liso', CREMA);
  // Downpipe
  caja(5.86, 5.94, 0, 5.1, -0.2, -0.12, 'metal', 0x6a5a50);
  caja(5.86, 5.94, 4.98, 5.06, -0.42, -0.12, 'metal', 0x6a5a50);

  // Chimney
  caja(4.6, 5.15, 5.3, 7.28, 6.5, 7.05, 'ladrillo', LADOSC);
  caja(4.53, 5.22, 7.28, 7.4, 6.43, 7.12, 'concreto', CONC);

  // --- Back facade ---
  ventana('fondo', 0.7, 2.5, 3.5, 4.75, 10, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 3.6, 5.3, 3.5, 4.75, 10, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 0.7, 2.7, 1.0, 2.3, 13.9, { vidrio: VID, marco: MARCO, nx: 3 });
  caja(3.7, 4.6, 0, 2.15, 13.9, 13.96, 'metal', 0x4b3026);
}
