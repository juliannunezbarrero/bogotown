export const medidas = { ancho: 7.1, fondo: 19.3, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.1;
  const blanco = 0xe6e4dc, blanco2 = 0xd3d1c8, zocalo = 0x8b8983;
  const teja = 0xa2664d, tejaOsc = 0x87503c, ladr = 0x96543f;
  const azul = 0x2b4f86, azulOsc = 0x203c68, vid = 0x35434c, marco = 0xf1f0ea, hierro = 0x2c2f31;

  // Main two-storey volume, with a recessed ground floor front
  caja(0, W, 0, 5.85, 0.4, 11, 'liso', blanco);
  caja(0, W, 2.65, 5.85, 0, 0.4, 'liso', blanco);
  caja(0, 0.3, 0, 2.65, 0, 0.4, 'liso', blanco);
  caja(2.9, 3.25, 0, 2.65, 0, 0.4, 'liso', blanco);
  caja(4.25, 4.55, 0, 2.65, 0, 0.4, 'liso', blanco);
  caja(6.8, W, 0, 2.65, 0, 0.4, 'liso', blanco);
  caja(4.55, 6.8, 0, 0.7, 0, 0.4, 'liso', blanco);

  // Plinth
  for (const [a, b] of [[0, 0.3], [2.9, 3.25], [4.25, W]]) {
    caja(a, b, 0, 0.35, -0.04, 0, 'concreto', zocalo);
  }

  // Blue garage door
  caja(0.3, 2.9, 0, 2.65, 0.3, 0.4, 'metal', azul);
  for (let i = 1; i < 8; i++) {
    const x = 0.3 + i * 2.6 / 8;
    caja(x - 0.02, x + 0.02, 0.05, 2.6, 0.27, 0.3, 'metal', azulOsc);
  }
  caja(0.3, 2.9, 2.05, 2.12, 0.26, 0.3, 'metal', azulOsc);

  // Entrance door with transom
  caja(3.25, 4.25, 0, 0.12, 0, 0.4, 'concreto', zocalo);
  caja(3.33, 4.17, 0.12, 2.15, 0.33, 0.4, 'metal', azulOsc);
  caja(4.0, 4.06, 1.0, 1.25, 0.28, 0.33, 'metal', 0xc0c0b8);
  ventana('frente', 3.3, 4.2, 2.2, 2.6, 0.4, {vidrio: vid, marco: marco});

  // Large ground-floor window
  ventana('frente', 4.55, 6.8, 0.7, 2.6, 0.3, {vidrio: vid, marco: marco, nx: 3, ny: 2});
  caja(4.55, 6.8, 0.7, 2.65, 0.3, 0.4, 'liso', blanco2);
  caja(4.45, 6.9, 0.62, 0.7, -0.08, 0, 'concreto', blanco2);

  // Band between storeys
  caja(0, W, 2.72, 2.87, -0.1, 0, 'liso', blanco2);

  // Upper-storey windows
  for (const [a, b, n] of [[0.65, 2.55, 2], [3.05, 4.15, 2], [4.75, 6.45, 2]]) {
    ventana('frente', a, b, 3.65, 5.05, 0, {vidrio: vid, marco: marco, nx: n, ny: 2});
    caja(a - 0.1, b + 0.1, 3.55, 3.65, -0.12, 0, 'concreto', blanco2);
  }

  // Clay-tile gable roof, ridge parallel to the street
  const zF = -0.5, zR = 5.5, zB = 11.5, yE = 5.72, yR = 7.52;
  caja(0, W, 5.6, 5.71, zF, 0, 'liso', blanco2);
  caja(0, W, 5.6, 5.71, 11, zB, 'liso', blanco2);
  cuad([0, yE, zF], [W, yE, zF], [W, yR, zR], [0, yR, zR], 'liso', teja);
  cuad([0, yE, zB], [W, yE, zB], [W, yR, zR], [0, yR, zR], 'liso', teja);
  for (const x of [0.01, W - 0.01]) {
    cuad([x, 5.8, 0], [x, 7.45, 5.4], [x, 7.45, 5.6], [x, 5.8, 11], 'liso', blanco);
  }
  const filas = 28;
  for (let i = 0; i < filas; i++) {
    const a = (i + 0.3) * W / filas, b = (i + 0.7) * W / filas;
    cuad([a, yE + 0.03, zF], [b, yE + 0.03, zF], [b, yR + 0.03, zR], [a, yR + 0.03, zR], 'liso', tejaOsc);
    cuad([a, yE + 0.03, zB], [b, yE + 0.03, zB], [b, yR + 0.03, zR], [a, yR + 0.03, zR], 'liso', tejaOsc);
  }
  caja(0, W, yR - 0.08, yR + 0.1, zR - 0.14, zR + 0.14, 'liso', tejaOsc);
  caja(0, W, 5.6, 5.74, zF - 0.1, zF, 'metal', 0xb9b8b1);
  caja(6.92, 7.02, 0, 5.62, -0.1, 0, 'metal', 0xc9c8c0);

  // Brick chimney
  caja(4.9, 5.75, 6.4, 8.3, 3.6, 4.3, 'ladrillo', ladr);
  caja(4.8, 5.85, 8.3, 8.42, 3.5, 4.4, 'concreto', zocalo);

  // Lower rear wing, beside a walled patio
  caja(0, 4.3, 0, 3.0, 11, 19.1, 'liso', blanco2);
  caja(0, 4.3, 3.0, 3.25, 11, 11.15, 'liso', blanco2);
  caja(0, 0.15, 3.0, 3.25, 11.15, 19.1, 'liso', blanco2);
  caja(4.15, 4.3, 3.0, 3.25, 11.15, 19.1, 'liso', blanco2);
  caja(0.15, 4.15, 3.0, 3.25, 18.95, 19.1, 'liso', blanco2);
  techo(0.15, 4.15, 11.15, 18.95, 3.02, 'concreto', 0x99968e);
  caja(6.95, W, 0, 2.5, 11, 19.1, 'liso', blanco2);
  caja(4.3, 6.95, 0, 2.5, 18.95, 19.1, 'liso', blanco2);
  techo(4.3, 6.95, 11, 18.95, 0.03, 'concreto', 0x8d8b84);

  // Rear and patio openings
  ventana('fondo', 0.7, 2.5, 3.8, 5.05, 11, {vidrio: vid, marco: marco, nx: 2});
  ventana('fondo', 4.65, 6.45, 3.7, 5.05, 11, {vidrio: vid, marco: marco, nx: 2});
  ventana('fondo', 4.75, 6.5, 0.1, 2.3, 11, {vidrio: vid, marco: marco, nx: 2});
  ventana('fondo', 1.2, 3.1, 1.0, 2.3, 19.1, {vidrio: vid, marco: marco, nx: 2});
  ventana('der', 12.2, 14.0, 1.0, 2.3, 4.3, {vidrio: vid, marco: marco, nx: 2});
  ventana('der', 15.6, 17.4, 1.0, 2.3, 4.3, {vidrio: vid, marco: marco, nx: 2});

  // Security bars on the street window
  for (let i = 0; i <= 10; i++) {
    const x = 4.62 + i * 0.211;
    caja(x - 0.012, x + 0.012, 0.7, 2.65, 0.08, 0.104, 'metal', hierro);
  }
  caja(4.55, 6.8, 1.65, 1.68, 0.08, 0.11, 'metal', hierro);
}
