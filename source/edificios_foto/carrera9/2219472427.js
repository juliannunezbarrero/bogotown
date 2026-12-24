export const medidas = { ancho: 16.1, fondo: 22.6, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5638, BR2 = 0x874a31, CON = 0xa99f90, VID = 0x2b3338, MAR = 0xd0cbc0, OSC = 0x3a2f2a, TEJA = 0x8f4a35;
  const X0 = 0.12, X1 = 15.9, ZF = 0.35, ZG = 1.25, ZB = 21.9, ZB2 = 22.35, XB = 3.75;
  const PB = 2.75, H = 2.7, N = 3, TOP = PB + N * H;

  // Main volumes: recessed ground floor, overhanging upper floors
  caja(X0, X1, 0, PB, ZG, ZB, 'ladrillo', BR);
  caja(X0, X1, PB, TOP, ZF, ZB, 'ladrillo', BR);
  caja(XB, X1, 0, TOP, ZB, ZB2, 'ladrillo', BR);

  // Plinth, overhang edge and brick piers
  caja(X0, X1, 0, 0.25, ZG - 0.06, ZG, 'concreto', 0x7d766c);
  caja(X0, X1, PB - 0.12, PB + 0.14, ZF - 0.08, ZG, 'concreto', CON);
  const ejes = [X0, 4.0, 7.85, 11.7, X1 - 0.4];
  for (const x of ejes) caja(x, x + 0.4, 0, PB - 0.12, ZF, ZG, 'ladrillo', BR2);

  // Ground floor: windows and entrance
  const bajos = [[0.85, 2.15], [2.55, 3.75], [4.75, 6.05], [6.4, 7.6], [12.4, 13.6], [13.95, 15.2]];
  for (const [a, b] of bajos) {
    ventana('frente', a, b, 0.75, 2.35, ZG, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    caja(a - 0.08, b + 0.08, 0.63, 0.75, ZG - 0.12, ZG, 'concreto', CON);
  }
  ventana('frente', 8.7, 11.1, 0.05, 2.4, ZG, {vidrio: VID, marco: OSC, grosor: 0.1, nx: 3, ny: 1});
  caja(8.4, 11.4, 0, 0.1, ZF, ZG, 'concreto', CON);

  // Upper facade: wide living-room windows, bedroom windows, brick balconies
  for (let f = 0; f < N; f++) {
    const y = PB + f * H;
    if (f > 0) caja(X0, X1, y - 0.08, y + 0.1, ZF - 0.05, ZF, 'concreto', CON);
    for (const [a, b] of [[0.75, 3.75], [12.25, 15.25]]) {
      ventana('frente', a, b, y + 0.95, y + 2.3, ZF, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
      caja(a - 0.1, b + 0.1, y + 0.83, y + 0.95, ZF - 0.12, ZF, 'concreto', CON);
    }
    for (const [a, b] of [[4.4, 7.4], [8.6, 11.6]]) {
      ventana('frente', a + 0.2, b - 0.2, y + 0.16, y + 2.3, ZF, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
      caja(a, b, y - 0.08, y + 0.12, ZF - 0.85, ZF, 'concreto', CON);
      caja(a, b, y + 0.12, y + 0.85, ZF - 0.85, ZF - 0.7, 'ladrillo', BR2);
      caja(a, a + 0.14, y + 0.12, y + 0.85, ZF - 0.7, ZF, 'ladrillo', BR2);
      caja(b - 0.14, b, y + 0.12, y + 0.85, ZF - 0.7, ZF, 'ladrillo', BR2);
      caja(a, b, y + 0.85, y + 0.92, ZF - 0.85, ZF - 0.7, 'concreto', CON);
    }
    ventana('frente', 7.7, 8.3, y + 1.3, y + 2.2, ZF, {vidrio: VID, marco: MAR});
  }

  // Side facades
  for (let f = 0; f <= N; f++) {
    const y = f === 0 ? 0 : PB + (f - 1) * H;
    const zs = [[3.0, 4.8], [7.2, 8.2], [10.4, 11.6], [14.0, 15.0], [17.6, 19.4]];
    for (const [a, b] of zs) {
      const chica = b - a < 1.1;
      const yb = y + (chica ? 1.35 : 0.95);
      ventana('der', a, b, yb, y + 2.3, X1, {vidrio: VID, marco: MAR, nx: chica ? 1 : 2, ny: 1});
      ventana('izq', a, b, yb, y + 2.3, X0, {vidrio: VID, marco: MAR, nx: chica ? 1 : 2, ny: 1});
    }
    if (f > 0) {
      caja(X1, X1 + 0.04, y - 0.08, y + 0.1, ZF, ZB2, 'concreto', CON);
      caja(X0 - 0.05, X0, y - 0.08, y + 0.1, ZF, ZB, 'concreto', CON);
    }
    // Back
    ventana('fondo', 1.2, 2.7, y + 0.95, y + 2.3, ZB, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    for (const [a, b] of [[4.6, 6.6], [7.8, 8.7], [10.4, 11.3], [12.8, 14.8]]) {
      const chica = b - a < 1.1;
      ventana('fondo', a, b, y + (chica ? 1.35 : 0.95), y + 2.3, ZB2, {vidrio: VID, marco: MAR, nx: chica ? 1 : 2, ny: 1});
    }
  }

  // Eaves and pitched clay-tile roof
  const E = TOP + 0.18, R = 12.95, ZR = 11.2, ZE = -0.2;
  caja(X0, X1, TOP, E, ZE, ZB, 'concreto', CON);
  caja(XB, X1, TOP, E, ZB, ZB2, 'concreto', CON);
  cuad([X0, E, ZE], [X1, E, ZE], [X1, R, ZR], [X0, R, ZR], 'ladrillo', TEJA);
  cuad([X0, E, ZB], [X1, E, ZB], [X1, R, ZR], [X0, R, ZR], 'ladrillo', TEJA);
  techo(XB, X1, ZB, ZB2, E + 0.01, 'ladrillo', TEJA);
  for (const x of [X0, X1]) {
    cuad([x, E, ZE], [x, R, ZR], [x, E, ZB], [x, E, ZR], 'ladrillo', BR);
  }
  caja(X0, X1, R - 0.08, R + 0.07, ZR - 0.15, ZR + 0.15, 'liso', 0x7a3d2c);
  // Brick chimneys
  for (const x of [4.0, 11.4]) {
    caja(x, x + 0.8, E, 13.1, 13.2, 14.0, 'ladrillo', BR2);
    caja(x - 0.08, x + 0.88, 13.1, 13.2, 13.12, 14.08, 'concreto', CON);
  }
}
