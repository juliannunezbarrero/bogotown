export const medidas = { ancho: 11.3, fondo: 20.0, alto: 7.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const blanco = 0xe4e2dc, crema = 0xd3d0c8, zocalo = 0x8b8984;
  const teja = 0xa4593f, tejaOsc = 0x87452f, vid = 0x2c3339, marco = 0xf1f0ec;
  const gris = 0x9a9a96, oscuro = 0x3b3633;

  // ---- Volumes ----
  caja(3.85, 11.25, 0, 5.6, 0, 6.55, 'liso', blanco);        // front house
  caja(0.12, 9.28, 0, 5.4, 3.92, 15.45, 'liso', blanco);     // middle body and left wing
  caja(6.52, 9.28, 0, 3.0, 15.45, 19.9, 'liso', crema);      // rear annex
  caja(0.12, 4.08, 0, 3.0, 15.45, 17.05, 'liso', crema);     // rear left annex

  // ---- Front gable roof, clay tile ----
  inclinado(3.85, 11.25, 5.5, -0.4, 6.9, 3.3, 'liso', teja);
  inclinado(3.85, 11.25, 6.9, 3.3, 5.6, 6.55, 'liso', teja);
  for (let i = 0; i < 24; i++) {
    const x = 3.9 + i * 0.31;
    inclinado(x, x + 0.1, 5.525, -0.4, 6.925, 3.3, 'liso', tejaOsc);
    inclinado(x, x + 0.1, 6.925, 3.3, 5.625, 6.55, 'liso', tejaOsc);
  }
  caja(3.85, 11.25, 6.85, 7.0, 3.2, 3.4, 'liso', tejaOsc);
  for (const x of [3.86, 11.24]) {
    cuad([x, 5.6, 0], [x, 5.6, 3.3], [x, 5.6, 6.55], [x, 6.88, 3.3], 'liso', blanco);
  }
  // eave and gutter
  caja(3.85, 11.25, 5.38, 5.5, -0.4, 0, 'liso', marco);
  caja(3.85, 11.25, 5.4, 5.52, -0.48, -0.4, 'metal', gris);

  // ---- Left wing roof, set back ----
  inclinado(0.12, 3.85, 5.4, 3.92, 6.2, 6.55, 'liso', teja);
  for (let i = 0; i < 12; i++) {
    const x = 0.16 + i * 0.31;
    inclinado(x, x + 0.1, 5.425, 3.92, 6.225, 6.55, 'liso', tejaOsc);
  }
  cuad([0.13, 5.4, 3.92], [0.13, 5.4, 5.2], [0.13, 5.4, 6.55], [0.13, 6.2, 6.55], 'liso', blanco);
  caja(0.12, 3.85, 5.4, 6.2, 6.5, 6.6, 'liso', blanco);

  // ---- Rear flat roof with parapets ----
  techo(0.12, 9.28, 6.6, 15.45, 5.42, 'concreto', gris);
  caja(0.12, 0.27, 5.4, 5.8, 6.6, 15.45, 'liso', blanco);
  caja(9.13, 9.28, 5.4, 5.8, 6.55, 15.45, 'liso', blanco);
  caja(0.27, 9.13, 5.4, 5.8, 15.3, 15.45, 'liso', blanco);
  caja(6.2, 7.6, 5.4, 6.6, 11.5, 12.9, 'liso', 0x4a5054);    // water tank
  caja(1.6, 3.2, 5.4, 5.65, 9.5, 11.5, 'metal', gris);       // skylight
  techo(1.7, 3.1, 9.6, 11.4, 5.67, 'vidrio', 0x6f8088);
  techo(6.52, 9.28, 15.45, 19.9, 3.02, 'concreto', gris);
  techo(0.12, 4.08, 15.45, 17.05, 3.02, 'concreto', gris);

  // ---- Main facade ----
  caja(3.85, 11.25, 0, 0.4, -0.04, 0, 'concreto', zocalo);
  caja(3.85, 11.25, 2.72, 2.88, -0.08, 0, 'liso', crema);
  // upper windows
  for (const [a, b] of [[4.35, 6.05], [6.75, 8.35], [9.05, 10.75]]) {
    ventana('frente', a, b, 3.6, 4.95, 0, {vidrio: vid, marco: marco, nx: 3, ny: 1});
    caja(a - 0.1, b + 0.1, 3.48, 3.58, -0.14, 0, 'liso', crema);
  }
  // garage door
  caja(4.2, 7.0, 0, 2.45, -0.07, 0, 'metal', 0xcfcfcb);
  for (let i = 1; i < 8; i++) {
    const x = 4.2 + i * 0.35;
    caja(x - 0.02, x + 0.02, 0.08, 2.38, -0.1, -0.07, 'metal', gris);
  }
  caja(4.1, 7.1, 2.45, 2.55, -0.12, 0, 'liso', crema);
  // entrance door with side light and canopy
  caja(7.45, 8.4, 0, 2.2, -0.07, 0, 'liso', oscuro);
  caja(8.22, 8.27, 0.9, 1.2, -0.12, -0.07, 'metal', 0xc0c0bc);
  ventana('frente', 8.45, 8.8, 0.45, 2.2, 0, {vidrio: vid, marco: marco});
  caja(7.3, 8.95, 2.35, 2.47, -0.7, 0, 'liso', crema);
  caja(7.35, 8.9, 0, 0.1, -0.35, 0, 'concreto', gris);
  // ground floor window with security bars
  ventana('frente', 9.2, 10.85, 0.95, 2.25, 0, {vidrio: vid, marco: marco, nx: 3});
  caja(9.1, 10.95, 0.83, 0.93, -0.16, 0, 'liso', crema);
  caja(9.2, 10.85, 2.2, 2.25, -0.13, 0, 'metal', marco);
  for (let i = 0; i <= 10; i++) {
    const x = 9.22 + i * 0.159;
    caja(x, x + 0.025, 0.93, 2.22, -0.13, -0.1, 'metal', marco);
  }
  // downpipe
  caja(11.08, 11.17, 0, 5.4, -0.1, 0, 'metal', gris);

  // ---- Left wing front ----
  caja(0.12, 3.85, 0, 0.4, 3.9, 3.92, 'concreto', zocalo);
  ventana('frente', 0.9, 3.0, 3.5, 4.85, 3.98, {vidrio: vid, marco: marco, nx: 3, saliente: 0.05});
  ventana('frente', 0.9, 2.3, 0.95, 2.25, 3.98, {vidrio: vid, marco: marco, nx: 2, saliente: 0.05});
  caja(2.7, 3.55, 0, 2.15, 3.9, 3.95, 'liso', oscuro);

  // ---- Sides ----
  ventana('izq', 1.2, 2.5, 3.6, 4.9, 3.85, {vidrio: vid, marco: marco, nx: 2, saliente: 0.04});
  for (const z of [7.6, 11.6]) {
    ventana('der', z, z + 1.4, 3.6, 4.8, 9.28, {vidrio: vid, marco: marco, nx: 2, saliente: 0.03});
    ventana('der', z, z + 1.4, 1.0, 2.2, 9.28, {vidrio: vid, marco: marco, nx: 2, saliente: 0.03});
  }

  // ---- Back ----
  for (const [a, b] of [[0.9, 2.5], [4.4, 6.0], [7.0, 8.6]]) {
    ventana('fondo', a, b, 3.6, 4.8, 15.45, {vidrio: vid, marco: marco, nx: 2, saliente: 0.04});
  }
  caja(4.7, 5.7, 0, 2.15, 15.45, 15.49, 'liso', oscuro);
  ventana('fondo', 1.2, 2.8, 1.0, 2.2, 17.05, {vidrio: vid, marco: marco, nx: 2, saliente: 0.04});
  ventana('fondo', 7.2, 8.6, 1.0, 2.2, 19.9, {vidrio: vid, marco: marco, nx: 2, saliente: 0.04});
}
