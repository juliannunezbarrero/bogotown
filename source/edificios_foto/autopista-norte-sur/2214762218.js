export const medidas = { ancho: 6.0, fondo: 14.2, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const muro = 0xd8d3c6, blanco = 0xe9e7e0, teja = 0xa8674a, tejaOsc = 0x87503a;
  const zocalo = 0x8b8479, reja = 0xe4e4df, vid = 0x3c4850, ladr = 0x9c6248;
  const F = 0.2, B = 11.0, R = 5.6, yE = 5.3, yR = 7.2;
  const m = (yR - yE) / (R - F);
  const zA = -0.4, yA = yR - m * (R - zA);

  // Main two-storey volume and single-storey rear wing
  caja(0, 6, 0, yE, F, B, 'liso', muro);
  caja(2.8, 6, 0, 2.8, B, 14.0, 'liso', muro);
  caja(2.8, 6, 2.8, 2.95, B, 14.0, 'concreto', 0x9a958b);

  // Gable end walls
  for (const x of [0.02, 5.98]) {
    cuad([x, yE, F], [x, yR, R], [x, yE, B], [x, yE, R], 'ladrillo', ladr);
  }

  // Clay tile roof, ridge parallel to the street
  inclinado(0, 6, yA + 0.03, zA, yR + 0.03, R, 'liso', teja);
  inclinado(0, 6, yR + 0.03, R, yE + 0.03, B, 'liso', teja);
  for (let i = 0; i < 20; i++) {
    const x0 = 0.05 + i * 0.3, x1 = x0 + 0.11;
    cuad([x0, yA + 0.06, zA], [x1, yA + 0.06, zA], [x1, yR + 0.06, R], [x0, yR + 0.06, R], 'liso', tejaOsc);
    cuad([x0, yR + 0.06, R], [x1, yR + 0.06, R], [x1, yE + 0.06, B], [x0, yE + 0.06, B], 'liso', tejaOsc);
  }
  caja(0, 6, yR - 0.06, yR + 0.1, R - 0.13, R + 0.13, 'liso', tejaOsc);

  // Front eave: soffit, fascia and gutter
  cuad([0, yA - 0.08, zA], [6, yA - 0.08, zA], [6, yA - 0.08, F], [0, yA - 0.08, F], 'liso', blanco);
  caja(0, 6, yA - 0.1, yA + 0.04, zA, zA + 0.1, 'liso', blanco);
  for (const x of [0, 6]) {
    cuad([x, yA - 0.08, zA], [x, yA + 0.03, zA], [x, yE + 0.03, F], [x, yA - 0.08, F], 'liso', blanco);
  }

  // Plinth, floor band and side pilasters
  caja(0, 6, 0, 0.4, F - 0.05, F, 'concreto', zocalo);
  caja(0, 6, 2.6, 2.8, F - 0.12, F, 'liso', blanco);
  caja(0, 0.16, 0.4, yA - 0.08, F - 0.06, F, 'liso', blanco);
  caja(5.84, 6, 0.4, yA - 0.08, F - 0.06, F, 'liso', blanco);

  // Ground floor: garage gate with white metalwork
  pano('frente', 0.35, 2.95, 0, 2.4, F - 0.07, 'metal', reja);
  for (let i = 0; i <= 10; i++) {
    const x = 0.35 + i * 0.255;
    caja(x, x + 0.05, 0, 2.4, F - 0.11, F, 'metal', 0xcfcfc9);
  }
  for (const y of [0.05, 0.8, 1.6, 2.35]) {
    caja(0.35, 2.95, y, y + 0.06, F - 0.12, F, 'metal', 0xcfcfc9);
  }
  rejilla(0.4, 2.9, 1.7, 2.32, 5, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, F - 0.08, 'vidrio', vid);
  }, { margenX: 0.03, margenY: 0.02 });

  // Entrance door
  caja(3.2, 4.15, 0, 2.35, F - 0.08, F, 'liso', blanco);
  pano('frente', 3.28, 4.07, 0.08, 2.05, F - 0.09, 'liso', 0x5b3f30);
  pano('frente', 3.28, 4.07, 2.1, 2.29, F - 0.09, 'vidrio', vid);
  caja(3.93, 3.98, 0.95, 1.15, F - 0.14, F - 0.08, 'metal', 0xb8b4a8);
  caja(3.1, 4.25, 0, 0.08, F - 0.3, F, 'concreto', zocalo);

  // Barred ground-floor window
  ventana('frente', 4.4, 5.7, 0.95, 2.25, F, { vidrio: vid, marco: blanco, nx: 2, ny: 1 });
  caja(4.32, 5.78, 0.85, 0.95, F - 0.15, F, 'liso', blanco);
  caja(4.32, 5.78, 2.25, 2.31, F - 0.15, F, 'liso', blanco);
  for (let i = 0; i <= 8; i++) {
    const x = 4.4 + i * 0.158;
    caja(x, x + 0.025, 0.95, 2.25, F - 0.14, F - 0.11, 'metal', reja);
  }

  // Upper floor windows
  for (const a of [0.55, 3.45]) {
    ventana('frente', a, a + 2.0, 3.45, 4.75, F, { vidrio: vid, marco: blanco, nx: 3, ny: 1 });
    caja(a - 0.1, a + 2.1, 3.33, 3.45, F - 0.16, F, 'liso', blanco);
  }

  // Rear elevation
  ventana('fondo', 0.6, 2.2, 3.5, 4.7, B, { vidrio: vid, marco: blanco, nx: 2 });
  ventana('fondo', 3.6, 5.2, 3.5, 4.7, B, { vidrio: vid, marco: blanco, nx: 2 });
  pano('fondo', 0.4, 1.25, 0, 2.1, B + 0.02, 'metal', 0xb9b8b0);
  ventana('fondo', 1.5, 2.5, 1.0, 2.1, B, { vidrio: vid, marco: blanco, nx: 2 });
  ventana('fondo', 3.6, 5.2, 1.0, 2.1, 14.0, { vidrio: vid, marco: blanco, nx: 2 });
}
