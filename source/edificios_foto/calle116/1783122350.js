export const medidas = { ancho: 13.5, fondo: 31.9, alto: 21.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0704f, LAD2 = 0x9c6044, CON = 0xaaa498, CON2 = 0xc2bdb1;
  const MAR = 0x3a3632, VID = 0x5d6b74, OSC = 0x2b2826, MAD = 0x8a4426, TEC = 0x8d8880;
  const W = 9.6, ZF = 1.0, ZB = 31.8, ZP = 2.0;
  const vent = (c, a0, a1, y0, y1, p, nx = 1, ny = 1) =>
    ventana(c, a0, a1, y0, y1, p, { vidrio: VID, marco: MAR, nx, ny });

  // ---------- Main volumes ----------
  caja(0, W, 0, 3.6, 3.2, ZB, 'ladrillo', LAD2);
  caja(0, W, 3.6, 15.7, ZF, ZB, 'ladrillo', LAD);
  caja(0, W, 15.7, 20.2, ZP, 19, 'ladrillo', LAD);
  caja(0, W, 15.7, 18.9, 19, ZB, 'ladrillo', LAD);

  // Rear volume that widens to the right
  caja(W, 13.4, 0, 18.4, 27.95, 31.75, 'ladrillo', LAD);
  caja(W, 13.4, 18.4, 18.55, 27.95, 31.75, 'concreto', CON);

  // ---------- Roof ----------
  techo(0.2, W - 0.2, ZP + 0.2, 18.8, 20.22, 'concreto', TEC);
  caja(0, W, 20.2, 20.4, ZP - 0.08, ZP + 0.2, 'concreto', CON2);
  caja(0, 0.2, 20.2, 20.4, ZP + 0.2, 19, 'concreto', CON);
  caja(W - 0.2, W, 20.2, 20.4, ZP + 0.2, 19, 'concreto', CON);
  caja(0.2, W - 0.2, 20.2, 20.4, 18.8, 19, 'concreto', CON);
  techo(0.2, W - 0.2, 19.2, ZB - 0.2, 18.92, 'concreto', TEC);
  caja(0, 0.2, 18.9, 19.2, 19, ZB, 'concreto', CON);
  caja(W - 0.2, W, 18.9, 19.2, 19, ZB, 'concreto', CON);
  caja(0.2, W - 0.2, 18.9, 19.2, ZB - 0.2, ZB, 'concreto', CON);
  // Lift and stair cores
  caja(6.4, W - 0.02, 20.2, 21.8, 12.6, 15.6, 'concreto', CON);
  caja(6.3, W, 21.8, 21.9, 12.5, 15.7, 'concreto', CON2);
  pano('frente', 7.2, 8.1, 20.25, 21.6, 12.58, 'metal', 0x5c5a56);
  caja(6.8, W - 0.02, 18.9, 20.8, 23.5, 26, 'concreto', CON);
  caja(2.2, 2.8, 20.2, 21.1, 9, 9.6, 'ladrillo', LAD2);

  // ---------- Front facade: continuous first band ----------
  caja(0, W, 3.6, 5.2, 0, ZF, 'ladrillo', LAD);
  pano('frente', 0, W, 3.6, 3.72, -0.01, 'ladrillo', LAD2);

  // ---------- Projecting bays, four floors ----------
  const L0 = 0.3, L1 = 3.3, R0 = 6.4, R1 = W;
  for (let i = 0; i < 4; i++) {
    const y0 = 5.2 + i * 2.8, y1 = y0 + 1.6;
    // Left bay
    caja(L0 + 0.1, L1 - 0.1, y0, y1, 0.14, ZF, 'liso', OSC);
    vent('frente', L0 + 0.1, L1 - 0.1, y0, y1, 0.14, 2);
    vent('izq', 0.16, ZF, y0, y1, L0 + 0.1);
    vent('der', 0.16, ZF, y0, y1, L1 - 0.1);
    // Right bay with the glazed corner
    caja(R0 + 0.1, R1 - 0.12, y0, y1, 0.14, ZF, 'liso', OSC);
    vent('frente', R0 + 0.1, R1 - 0.12, y0, y1, 0.14, i === 0 ? 3 : 2);
    vent('izq', 0.16, ZF, y0, y1, R0 + 0.1);
    vent('der', 0.16, ZF, y0, y1, R1 - 0.12);
    // Pale vertical strip where the corner window meets the side wall
    pano('der', ZF, ZF + 0.35, y0, y1, W + 0.02, 'concreto', CON2);
    // Brick bands above each window
    if (i < 3) {
      caja(L0, L1, y1, y1 + 1.2, 0, ZF, 'ladrillo', LAD);
      caja(R0, R1, y1, y1 + 1.2, 0, ZF, 'ladrillo', LAD);
    }
    // Centre window on the set-back wall
    vent('frente', 4.0, 5.8, y0 + 0.05, y1, ZF, 2);
    pano('frente', 3.95, 5.85, y0 - 0.08, y0 + 0.04, ZF - 0.02, 'ladrillo', LAD2);
  }

  // ---------- Top band and terrace ----------
  caja(0, W, 15.2, 15.7, 0, ZF, 'ladrillo', LAD);
  techo(0.2, W - 0.2, 0.2, ZP, 15.72, 'concreto', TEC);
  caja(0, 5.6, 15.7, 16.3, 0, 0.22, 'ladrillo', LAD);
  caja(5.6, W, 15.7, 16.8, 0, 0.22, 'ladrillo', LAD);
  caja(0, 0.22, 15.7, 16.3, 0.22, ZP, 'ladrillo', LAD);
  caja(W - 0.22, W, 15.7, 16.8, 0.22, ZP, 'ladrillo', LAD);
  baranda('frente', 0.05, 5.6, 16.3, 0.1, { alto: 0.55, color: 0xb8b8b4, vidrio: 0xaebbc0 });
  baranda('izq', 0.1, ZP, 16.3, 0.1, { alto: 0.55, color: 0xb8b8b4, vidrio: 0xaebbc0 });

  // ---------- Two-level penthouse ----------
  const pent = [[0.9, 3.1], [4.0, 5.9], [6.8, 9.0]];
  for (const [a, b] of pent) {
    vent('frente', a, b, 15.85, 17.3, ZP, 2);
    pano('frente', a, b, 17.33, 18.27, ZP - 0.03, 'concreto', CON2);
    vent('frente', a, b, 18.3, 19.75, ZP, 2);
    // Geometric relief on the pale panels
    const n = 2;
    for (let k = 0; k < n; k++) {
      const c = a + (b - a) * (k + 0.5) / n, y = 17.8, r = 0.3, z = ZP - 0.05;
      cuad([c - r, y, z], [c, y - r, z], [c + r, y, z], [c, y + r, z], 'concreto', 0x969084);
      const q = 0.17, z2 = ZP - 0.07;
      cuad([c - q, y, z2], [c, y - q, z2], [c + q, y, z2], [c, y + q, z2], 'concreto', CON2);
    }
  }
  pano('der', ZP + 0.1, ZP + 0.45, 17.0, 19.8, W + 0.02, 'concreto', CON2);

  // ---------- Recessed ground floor ----------
  pano('frente', 0.4, W, 0, 3.6, 3.18, 'ladrillo', LAD2);
  caja(0, 0.4, 0, 3.6, 0.3, 3.2, 'ladrillo', LAD);
  caja(9.0, W, 0, 3.6, 0.3, 1.2, 'concreto', CON);
  caja(5.5, 5.85, 0, 3.6, 2.3, 3.2, 'concreto', CON);
  // Lobby glazing with its grille
  ventana('frente', 0.6, 4.0, 0.7, 3.2, 3.16, { vidrio: 0x39444a, marco: 0x2b2a28, nx: 8, ny: 4 });
  // Entrance door
  ventana('frente', 4.25, 5.35, 0.1, 2.9, 3.16, { vidrio: 0x39444a, marco: 0x2b2a28, nx: 2 });
  caja(4.1, 5.5, 0, 0.12, 2.3, 3.2, 'ladrillo', LAD2);
  // Garage gate made of horizontal timber slats
  caja(5.85, W, 0, 3.5, 2.9, 3.2, 'liso', 0x35180f);
  for (let i = 0; i < 12; i++) {
    const y = 0.12 + i * 0.28;
    caja(5.88, W - 0.03, y, y + 0.19, 2.8, 2.9, 'liso', MAD);
  }
  pano('frente', 7.68, 7.78, 0.1, 3.5, 2.78, 'liso', 0x4a2417);
  // Planter in front of the lobby
  caja(0.4, 3.9, 0, 0.55, 0.5, 0.7, 'ladrillo', LAD);
  caja(3.7, 3.9, 0, 0.55, 0.7, 3.2, 'ladrillo', LAD);
  techo(0.4, 3.7, 0.7, 3.18, 0.45, 'liso', 0x5f7a3a);
  // Brick wall beside the garage ramp, rising toward the column
  caja(9.2, 9.4, 0, 1.15, -1.0, 0.3, 'ladrillo', LAD);
  caja(6.2, 9.2, 0, 0.65, -1.0, -0.8, 'ladrillo', LAD);
  cuad([6.2, 0.65, -0.99], [9.2, 0.65, -0.99], [9.2, 1.15, -0.99], [6.2, 0.66, -0.99], 'ladrillo', LAD);

  // ---------- Low wing on the right ----------
  const X1 = 13.35, ZW = 0.85, ZW1 = 4.5;
  caja(W, X1, 3.4, 7.7, ZW, ZW1, 'ladrillo', LAD);
  caja(W, X1, 0, 3.4, 3.3, ZW1, 'ladrillo', LAD2);
  caja(X1 - 0.35, X1, 0, 3.4, ZW, 3.3, 'ladrillo', LAD);
  // Terrace parapet
  techo(W, X1 - 0.2, ZW + 0.2, ZW1 - 0.2, 7.72, 'concreto', TEC);
  caja(W, X1, 7.7, 8.25, ZW, ZW + 0.2, 'ladrillo', LAD);
  caja(X1 - 0.2, X1, 7.7, 8.25, ZW + 0.2, ZW1, 'ladrillo', LAD);
  caja(W, X1 - 0.2, 7.7, 8.25, ZW1 - 0.2, ZW1, 'ladrillo', LAD);
  // Wing window and small light fitting
  vent('frente', 10.5, 12.75, 5.0, 6.5, ZW, 2);
  pano('frente', 11.4, 11.75, 4.15, 4.45, ZW - 0.02, 'liso', 0xd2c8b5);
  // Dark garage opening, with a small window at the back
  pano('frente', W, X1 - 0.35, 0, 2.0, 3.28, 'metal', 0x37322e);
  pano('frente', W, X1 - 0.35, 2.0, 3.4, 3.28, 'ladrillo', 0x74442f);
  vent('frente', 11.5, 12.6, 2.15, 3.15, 3.27, 2);
  // Timber pergola on the terrace
  caja(W, 11.3, 9.75, 9.87, 2.2, 2.32, 'liso', MAD);
  caja(W, 11.3, 9.75, 9.87, 3.9, 4.02, 'liso', MAD);
  caja(11.18, 11.3, 7.7, 9.75, 2.2, 2.32, 'liso', MAD);
  caja(11.18, 11.3, 7.7, 9.75, 3.9, 4.02, 'liso', MAD);
  for (let i = 0; i < 6; i++) {
    const x = W + 0.05 + i * 0.3;
    caja(x, x + 0.08, 9.87, 9.97, 2.0, 4.2, 'liso', MAD);
  }
  ventana('der', 2.3, 4.0, 7.8, 9.7, W, { vidrio: VID, marco: MAR, nx: 2 });

  // ---------- Right side facade ----------
  const pisos = [5.2, 8.0, 10.8, 13.6, 16.0, 18.2];
  for (let i = 0; i < pisos.length; i++) {
    const y = pisos[i];
    if (i > 1) vent('der', 4.3, 5.5, y, y + 1.5, W);
    if (i === 0) vent('der', 5.0, 6.0, y, y + 1.4, W);
    vent('der', 7.6, 9.2, y + 0.4, y + 1.35, W, 2);
    vent('der', 12.0, 12.8, y + 0.5, y + 1.35, W);
    vent('der', 15.6, 16.9, y + 0.2, y + 1.4, W, 2);
    if (i < 5) {
      vent('der', 20.0, 21.4, y + 0.2, y + 1.4, W, 2);
      vent('der', 24.3, 25.2, y + 0.4, y + 1.35, W);
      // Rear volume: windows facing the street, and on its right side
      vent('frente', 10.6, 13.0, y, y + 1.5, 27.95, 2);
      vent('der', 28.4, 29.9, y, y + 1.5, 13.4, 2);
      pano('frente', W, 13.4, y - 0.35, y - 0.2, 27.93, 'concreto', CON);
    }
  }

  // ---------- Left side: party wall with a few small windows ----------
  for (let i = 1; i < 5; i++) {
    const y = pisos[i];
    vent('izq', 9.0, 10.0, y + 0.4, y + 1.4, 0);
    vent('izq', 17.0, 18.0, y + 0.4, y + 1.4, 0);
    vent('izq', 25.0, 26.2, y + 0.4, y + 1.4, 0);
  }

  // ---------- Back facade ----------
  for (let i = 0; i < 5; i++) {
    const y = pisos[i];
    vent('fondo', 0.9, 3.1, y, y + 1.5, ZB, 2);
    vent('fondo', 4.1, 5.7, y, y + 1.5, ZB, 2);
    vent('fondo', 6.7, 8.9, y, y + 1.5, ZB, 2);
    vent('fondo', 10.4, 12.6, y, y + 1.5, 31.75, 2);
  }
  vent('fondo', 1.0, 3.6, 0.8, 2.8, ZB, 3);
  vent('fondo', 6.4, 8.8, 0.8, 2.8, ZB, 3);
  pano('fondo', 4.5, 5.5, 0, 2.3, ZB + 0.02, 'metal', 0x4a4641);
}
