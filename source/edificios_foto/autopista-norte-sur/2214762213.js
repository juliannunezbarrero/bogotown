export const medidas = { ancho: 6.0, fondo: 14.1, alto: 7.0 };

export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xd3c9b5, ladrillo = 0x94614b, teja = 0x9a5f49, tejaOsc = 0x824b39;
  const blanco = 0xe4e2da, marron = 0x54382d, gris = 0xa19c92, vidrio = 0x35444c;

  const zPB = 0.2;    // recessed ground floor
  const zPA = -0.45;  // projecting upper floor
  const zAt = 11.2;

  // Main volumes
  caja(0, 6, 0, 2.6, zPB, 11.4, 'ladrillo', ladrillo);
  caja(0, 6, 2.6, 5.2, zPA, zAt, 'liso', crema);
  // One-storey rear wing following the stepped lot
  caja(2, 6, 0, 2.75, 11.4, 13.98, 'liso', crema);
  techo(2, 6, 11.4, 13.98, 2.76, 'concreto', gris);
  caja(2, 6, 2.75, 2.95, 13.83, 13.98, 'concreto', gris);
  caja(2, 2.15, 2.75, 2.95, 11.4, 13.83, 'concreto', gris);
  caja(5.85, 6, 2.75, 2.95, 11.4, 13.83, 'concreto', gris);

  // Slab edge, plinth and end piers
  caja(0, 6, 2.5, 2.72, zPA - 0.06, zPB, 'concreto', blanco);
  caja(0, 6, 0, 0.18, zPB - 0.08, zPB, 'concreto', gris);
  caja(0, 0.22, 0, 2.5, zPA, zPB, 'ladrillo', ladrillo);
  caja(5.78, 6, 0, 2.5, zPA, zPB, 'ladrillo', ladrillo);

  // Garage door with pale bars
  caja(0.45, 3.25, 0.05, 2.35, zPB - 0.07, zPB, 'metal', marron);
  for (let i = 0; i <= 14; i++) {
    const x = 0.47 + i * 0.193;
    caja(x, x + 0.045, 0.08, 2.32, zPB - 0.12, zPB - 0.06, 'metal', blanco);
  }
  for (const y of [0.08, 1.15, 2.27]) {
    caja(0.45, 3.25, y, y + 0.07, zPB - 0.13, zPB - 0.06, 'metal', blanco);
  }

  // Entrance door and step
  caja(3.6, 4.55, 0, 0.12, zPB - 0.35, zPB, 'concreto', gris);
  caja(3.6, 4.55, 0.12, 2.3, zPB - 0.07, zPB, 'metal', blanco);
  caja(3.68, 4.47, 0.14, 2.22, zPB - 0.1, zPB - 0.06, 'liso', marron);
  ventana('frente', 3.8, 4.35, 1.45, 2.05, zPB - 0.1, {vidrio, marco: blanco, grosor: 0.04, saliente: 0.03});
  caja(4.34, 4.4, 1.0, 1.2, zPB - 0.15, zPB - 0.09, 'metal', 0xb8b4a8);

  // Ground-floor window with security bars
  ventana('frente', 4.8, 5.65, 0.95, 2.2, zPB, {vidrio, marco: blanco, nx: 2});
  caja(4.74, 5.71, 0.84, 0.95, zPB - 0.14, zPB, 'concreto', gris);
  for (let i = 0; i < 6; i++) {
    const x = 4.84 + i * 0.15;
    caja(x, x + 0.025, 0.93, 2.22, zPB - 0.11, zPB - 0.05, 'metal', blanco);
  }

  // Upper-floor windows
  const vanos = [[0.65, 2.65], [3.35, 5.35]];
  for (const [a, b] of vanos) {
    ventana('frente', a, b, 3.45, 4.75, zPA, {vidrio, marco: blanco, nx: 3, ny: 1});
    caja(a - 0.1, b + 0.1, 3.33, 3.45, zPA - 0.12, zPA, 'concreto', blanco);
    caja(a - 0.1, b + 0.1, 4.75, 4.85, zPA - 0.08, zPA, 'concreto', blanco);
  }

  // Pitched tile roof
  const zF = -0.75, zC = 5.6, zB = 11.4, yA = 5.22, yC = 6.9;
  inclinado(0, 6, yA, zF, yC, zC, 'liso', teja);
  inclinado(0, 6, yA, zB, yC, zC, 'liso', teja);
  for (let i = 0; i < 20; i++) {
    const x = 0.08 + i * 0.3;
    inclinado(x, x + 0.13, yA + 0.035, zF, yC + 0.035, zC, 'liso', tejaOsc);
    inclinado(x, x + 0.13, yA + 0.035, zB, yC + 0.035, zC, 'liso', tejaOsc);
  }
  caja(0, 6, 6.84, 7.0, zC - 0.13, zC + 0.13, 'liso', tejaOsc);

  // Gable ends closing the roof
  for (const x of [0, 6]) {
    cuad([x, 5.18, zC], [x, 5.18, zF], [x, yC, zC], [x, 5.18, zB], 'liso', crema);
  }

  // Eaves, fascia and gutter
  caja(0, 6, 5.1, 5.2, zF, zPA, 'liso', blanco);
  caja(0, 6, 5.12, 5.25, zF - 0.07, zF, 'metal', gris);
  caja(0, 6, 5.1, 5.2, zAt, zB, 'liso', blanco);
  caja(5.86, 5.94, 2.7, 5.14, zPA - 0.08, zPA, 'metal', gris);

  // Rear elevation
  ventana('fondo', 0.4, 1.6, 3.5, 4.7, zAt, {vidrio, marco: blanco, nx: 2});
  ventana('fondo', 3.0, 5.0, 3.5, 4.7, zAt, {vidrio, marco: blanco, nx: 3});
  ventana('fondo', 0.4, 1.5, 1.0, 2.1, 11.4, {vidrio, marco: blanco, nx: 2});
  caja(2.5, 3.4, 0, 2.15, 13.98, 14.03, 'metal', marron);
  ventana('fondo', 3.9, 5.4, 1.0, 2.1, 13.98, {vidrio, marco: blanco, nx: 2, saliente: 0.04});
}
