export const medidas = { ancho: 10.4, fondo: 7.9, alto: 3.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // House almost fully hidden by vegetation: low rural volume inferred from the L-shaped lot
  const muro = 0xe4e2da, zocalo = 0x8d8880, teja = 0x96563f, tejaOsc = 0x7c4634;
  const madera = 0x5b4030, marco = 0xf0efea, vidrio = 0x35434a, gris = 0xb5b1a8;

  // Volumes
  caja(0.2, 10.2, 0, 2.77, 0.1, 4.15, 'liso', muro);
  caja(0.35, 6.45, 0, 2.74, 4.15, 7.2, 'liso', muro);

  // Base course
  caja(0.17, 10.23, 0, 0.35, 0.06, 4.18, 'concreto', zocalo);
  caja(0.32, 6.48, 0, 0.35, 4.1, 7.23, 'concreto', zocalo);

  // Main gable walls
  for (const x of [0.2, 10.2]) {
    cuad([x, 2.76, 0.1], [x, 3.8, 2.1], [x, 2.76, 4.15], [x, 2.76, 2.1], 'liso', muro);
  }
  // Rear wing gable
  cuad([0.35, 2.73, 7.2], [3.4, 3.7, 7.2], [6.45, 2.73, 7.2], [3.4, 2.73, 7.2], 'liso', muro);

  // Main roof, ridge parallel to the street
  const r0 = 0.05, r1 = 10.3;
  cuad([r0, 2.6, -0.3], [r1, 2.6, -0.3], [r1, 3.8, 2.1], [r0, 3.8, 2.1], 'ladrillo', teja);
  cuad([r0 + 0.1, 2.7, 4.3], [r1, 2.7, 4.3], [r1, 3.8, 2.1], [r0 + 0.1, 3.8, 2.1], 'ladrillo', teja);
  caja(r0 + 0.05, r1, 3.74, 3.88, 2.0, 2.2, 'liso', tejaOsc);

  // Rear wing roof, meeting the main slope in valleys
  cuad([0.2, 2.7, 7.4], [3.4, 3.7, 7.4], [3.4, 3.7, 2.3], [0.2, 2.7, 4.3], 'ladrillo', teja);
  cuad([6.6, 2.7, 7.4], [3.4, 3.7, 7.4], [3.4, 3.7, 2.3], [6.6, 2.7, 4.3], 'ladrillo', teja);
  caja(3.3, 3.5, 3.64, 3.77, 2.3, 7.4, 'liso', tejaOsc);

  // Tile ribs on the street slope
  for (let i = 0; i <= 25; i++) {
    const x = r0 + 0.04 + i * 0.404;
    cuad([x, 2.63, -0.3], [x + 0.09, 2.63, -0.3], [x + 0.09, 3.83, 2.1], [x, 3.83, 2.1], 'liso', tejaOsc);
  }

  // Eaves: fascia and soffit
  caja(r0, r1, 2.48, 2.62, -0.3, -0.24, 'liso', madera);
  caja(r0, r1, 2.46, 2.5, -0.28, 0.12, 'liso', madera);
  caja(6.6, r1, 2.58, 2.7, 4.12, 4.28, 'liso', madera);
  caja(0.22, 0.37, 2.58, 2.7, 4.2, 7.35, 'liso', madera);
  caja(6.43, 6.58, 2.58, 2.7, 4.2, 7.35, 'liso', madera);

  // Main facade
  const ventanas = [[0.9, 2.5], [3.1, 4.7], [7.4, 9.4]];
  for (const [a, b] of ventanas) {
    ventana('frente', a, b, 0.95, 2.15, 0.1, { vidrio, marco, nx: 3, ny: 1 });
    caja(a - 0.1, b + 0.1, 0.85, 0.94, -0.02, 0.12, 'concreto', gris);
  }
  // Entrance door
  caja(5.4, 6.5, 0, 2.2, 0.03, 0.12, 'liso', marco);
  caja(5.48, 6.42, 0.1, 2.12, 0.0, 0.1, 'liso', madera);
  pano('frente', 5.75, 6.15, 1.45, 1.95, -0.01, 'vidrio', vidrio);
  caja(6.28, 6.33, 1.0, 1.16, -0.05, 0.02, 'metal', 0xb8b8b4);
  caja(5.2, 6.7, 0, 0.1, -0.35, 0.1, 'concreto', gris);

  // Sides
  ventana('izq', 1.4, 2.7, 1.0, 2.1, 0.2, { vidrio, marco, nx: 2 });
  ventana('izq', 5.1, 6.3, 1.0, 2.1, 0.35, { vidrio, marco, nx: 2 });
  ventana('der', 1.5, 2.7, 1.0, 2.1, 10.2, { vidrio, marco, nx: 2 });
  ventana('der', 5.2, 6.2, 1.2, 2.1, 6.45, { vidrio, marco, nx: 2 });

  // Back
  ventana('fondo', 1.0, 2.4, 1.0, 2.1, 7.2, { vidrio, marco, nx: 2 });
  ventana('fondo', 4.6, 5.7, 1.0, 2.1, 7.2, { vidrio, marco, nx: 2 });
  caja(3.0, 3.9, 0, 2.1, 7.18, 7.25, 'metal', gris);
  ventana('fondo', 7.6, 9.2, 1.0, 2.1, 4.15, { vidrio, marco, nx: 2 });
}
