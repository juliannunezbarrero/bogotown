export const medidas = { ancho: 4.6, fondo: 23.3, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc3262f, ROJO_OSC = 0x9c1f28, BLANCO = 0xd9dad8, GRIS = 0xa9aaa8;
  const MURO = 0xb9b5ac, OSCURO = 0x3a3e42, VID = 0x46535b, METAL = 0x8d9294;
  const W = 4.6, ZF = 0.6, ZB = 21.7, ZE = 23.3, H = 4.6;

  // Main volume and chamfered rear end
  caja(0, W, 0, H, ZF, ZB, 'concreto', MURO);
  caja(0, 3.2, 0, H, ZB, ZE, 'concreto', MURO);
  cuad([3.2, 0, ZE], [W, 0, ZB], [W, H, ZB], [3.2, H, ZE], 'concreto', MURO);
  cuad([3.2, H, ZB], [3.2, H, ZE], [3.9, H, 22.5], [W, H, ZB], 'metal', METAL);

  // Tall red fascia over the shopfront
  caja(0, W, 3.05, 5.7, 0, ZF, 'liso', ROJO);
  caja(0, W, 5.7, 5.8, 0, ZF, 'metal', ROJO_OSC);
  caja(0, W, 2.95, 3.05, -0.05, ZF, 'liso', BLANCO);
  // Cladding panel joints
  for (const x of [1.15, 2.3, 3.45]) {
    pano('frente', x - 0.01, x + 0.01, 3.05, 5.7, -0.01, 'liso', ROJO_OSC);
  }
  pano('frente', 0, W, 4.0, 4.02, -0.01, 'liso', ROJO_OSC);
  // Sign
  aviso('frente', 0.75, 4.1, 4.15, 5.05, -0.03, 'CARS NIZZA', {fondo: ROJO, tinta: 0xffffff});
  caja(1.3, 3.9, 3.88, 3.95, -0.04, 0, 'liso', 0xf2f2f2);

  // White portal: piers beside two recessed bays
  caja(0, 0.28, 0, 2.95, 0, ZF, 'liso', BLANCO);
  caja(1.6, 1.82, 0, 2.95, 0, ZF, 'liso', BLANCO);
  caja(4.32, W, 0, 2.95, 0, ZF, 'liso', BLANCO);
  for (const b of [[0, 0.28], [1.6, 1.82], [4.32, W]]) {
    caja(b[0], b[1], 0, 0.25, -0.03, 0, 'liso', GRIS);
  }
  caja(0.28, 1.6, 0, 0.08, 0.1, ZF, 'concreto', GRIS);
  caja(1.82, 4.32, 0, 0.08, 0.1, ZF, 'concreto', GRIS);

  // Raised roller shutters and boxes
  for (const b of [[0.28, 1.6], [1.82, 4.32]]) {
    caja(b[0], b[1], 2.5, 2.95, 0.22, ZF, 'metal', GRIS);
    for (let i = 0; i < 4; i++) {
      pano('frente', b[0], b[1], 2.56 + i * 0.1, 2.58 + i * 0.1, 0.21, 'metal', 0x777b7d);
    }
    caja(b[0], b[0] + 0.06, 0.08, 2.5, 0.25, ZF, 'metal', METAL);
    caja(b[1] - 0.06, b[1], 0.08, 2.5, 0.25, ZF, 'metal', METAL);
  }

  // Glass entrance on the left, wide showroom window on the right
  ventana('frente', 0.36, 1.52, 0.1, 2.48, ZF, {vidrio: VID, marco: 0xd0d3d3, nx: 2, ny: 1});
  caja(0.86, 0.89, 0.95, 1.4, 0.48, ZF, 'metal', 0xe0e0e0);
  caja(0.99, 1.02, 0.95, 1.4, 0.48, ZF, 'metal', 0xe0e0e0);
  ventana('frente', 1.9, 4.24, 0.1, 2.48, ZF, {vidrio: VID, marco: 0xd0d3d3, nx: 3, ny: 2});
  // Posters on the glass
  pano('frente', 2.02, 2.52, 1.45, 2.1, 0.52, 'liso', 0xe9e9e6);
  pano('frente', 2.06, 2.48, 1.85, 2.04, 0.51, 'liso', ROJO);

  // Metal roof falling toward the back, hidden by the fascia
  const y0 = 5.3, y1 = 4.72;
  inclinado(0, W, y0, ZF, y1, ZB, 'metal', METAL);
  cuad([0, H, ZF], [0, H, ZB], [0, y1, ZB], [0, y0, ZF], 'concreto', MURO);
  cuad([W, H, ZF], [W, H, ZB], [W, y1, ZB], [W, y0, ZF], 'concreto', MURO);
  cuad([0, H, ZB], [W, H, ZB], [W, y1, ZB], [0, y1, ZB], 'metal', METAL);
  // Standing seams
  for (let i = 0; i <= 10; i++) {
    const x = 0.04 + i * 0.452;
    cuad([x, y0 - 0.02, ZF], [x, y1 - 0.02, ZB], [x, y1 + 0.05, ZB], [x, y0 + 0.05, ZF], 'metal', 0x747a7d);
  }
  // Translucent skylight sheets following the slope
  const yr = z => y0 + (y1 - y0) * (z - ZF) / (ZB - ZF) + 0.02;
  for (const z of [5, 10.5, 16]) {
    inclinado(1.42, 1.82, yr(z), z, yr(z + 2.2), z + 2.2, 'liso', 0xc9d2d0);
    inclinado(2.78, 3.18, yr(z), z, yr(z + 2.2), z + 2.2, 'liso', 0xc9d2d0);
  }

  // Low coping around the rear roof
  caja(0, 3.2, H, H + 0.12, ZE - 0.15, ZE, 'concreto', GRIS);
  caja(0, 0.15, H, H + 0.12, ZB, ZE, 'concreto', GRIS);

  // Party walls: plain, with slim structural joints
  for (let i = 0; i < 5; i++) {
    const z = 2 + i * 4.4;
    pano('izq', z, z + 0.25, 0, H, 0, 'concreto', GRIS);
    pano('der', z, z + 0.25, 0, H, W, 'concreto', GRIS);
  }

  // Rear service door and high window
  caja(0.4, 1.35, 0, 2.15, ZE - 0.05, ZE, 'metal', OSCURO);
  pano('fondo', 0.4, 1.35, 0, 2.15, ZE, 'metal', OSCURO);
  ventana('fondo', 1.75, 2.85, 1.5, 2.6, ZE - 0.06, {vidrio: VID, marco: GRIS, nx: 2, saliente: 0.06});
  pano('fondo', 1.82, 2.78, 1.57, 2.53, ZE, 'vidrio', VID);
}
