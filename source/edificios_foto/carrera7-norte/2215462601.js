export const medidas = { ancho: 6.1, fondo: 23.6, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb58562, BR2 = 0xa67352, CON = 0xa29b90, ZINC = 0x8d9296, ZINC2 = 0x74797d;
  const VID = 0x46525a, MAR = 0xd6d6d2, OSC = 0x4a4d50;
  const X0 = 0.1, X1 = 6.0, H1 = 2.75, H2 = 5.4, ZM = 17, ZB = 23.45;

  // Main two-storey volume and single-storey rear volume
  caja(X0, X1, 0, H2, 0, ZM, 'ladrillo', BR);
  caja(X0, X1, 0, 2.9, ZM, ZB, 'ladrillo', BR2);

  // Exposed concrete frame: slab edges
  caja(X0 - 0.04, X1 + 0.04, H1 - 0.14, H1 + 0.14, -0.05, ZM + 0.04, 'concreto', CON);
  caja(X0 - 0.04, X1 + 0.04, H2 - 0.2, H2, -0.05, ZM + 0.04, 'concreto', CON);
  caja(X0 - 0.04, X1 + 0.04, 0, 0.25, -0.04, ZB + 0.04, 'concreto', 0x8b857b);
  // Columns on the side walls
  for (const z of [0, 4.15, 8.4, 12.6, 16.75]) {
    caja(X0 - 0.03, X0 + 0.1, 0, H2, z, z + 0.28, 'concreto', CON);
    caja(X1 - 0.1, X1 + 0.03, 0, H2, z, z + 0.28, 'concreto', CON);
  }
  // Columns on front and back
  for (const x of [X0, 2.95, X1 - 0.25]) {
    caja(x, x + 0.25, 0, H2, -0.04, 0.1, 'concreto', CON);
    caja(x, x + 0.25, 2.9, H2, ZM - 0.1, ZM + 0.03, 'concreto', CON);
  }

  // Ground floor: metal garage shutter, door and window
  pano('frente', 0.5, 2.8, 0.05, 2.4, -0.05, 'metal', 0x7b8084);
  for (let i = 0; i < 11; i++) {
    const y = 0.15 + i * 0.2;
    caja(0.5, 2.8, y, y + 0.03, -0.08, 0, 'metal', 0x63686c);
  }
  caja(0.42, 2.88, 2.4, 2.5, -0.1, 0, 'concreto', CON);
  caja(3.4, 4.3, 0.05, 2.15, -0.06, 0, 'metal', 0x5b3b30);
  caja(3.5, 4.2, 1.15, 1.2, -0.09, 0, 'metal', 0x3d2a24);
  ventana('frente', 3.4, 4.3, 2.18, 2.5, 0, {vidrio: VID, marco: OSC, grosor: 0.05});
  ventana('frente', 4.6, 5.6, 1.0, 2.3, 0, {vidrio: VID, marco: MAR, nx: 2});
  for (let i = 0; i < 6; i++) {
    const x = 4.67 + i * 0.17;
    caja(x, x + 0.025, 1.0, 2.3, -0.1, 0, 'metal', OSC);
  }

  // Upper front windows with concrete sills and lintels
  for (const [a, b] of [[0.75, 2.55], [3.6, 5.4]]) {
    ventana('frente', a, b, 3.65, 4.9, 0, {vidrio: VID, marco: MAR, nx: 3});
    caja(a - 0.1, b + 0.1, 3.53, 3.65, -0.13, 0, 'concreto', CON);
    caja(a - 0.1, b + 0.1, 4.9, 5.02, -0.06, 0, 'concreto', CON);
  }

  // Mostly blank side party walls with a few small openings
  for (const z of [6.0, 10.2, 14.2]) {
    ventana('izq', z, z + 0.9, 3.85, 4.75, X0, {vidrio: VID, marco: OSC, nx: 2});
  }
  ventana('der', 10.2, 11.0, 3.95, 4.7, X1, {vidrio: VID, marco: OSC});

  // Back
  ventana('fondo', 0.8, 2.3, 3.7, 4.85, ZM, {vidrio: VID, marco: MAR, nx: 2});
  ventana('fondo', 3.7, 5.2, 3.7, 4.85, ZM, {vidrio: VID, marco: MAR, nx: 2});
  caja(0.9, 1.8, 0.05, 2.1, ZB, ZB + 0.05, 'metal', 0x5d6468);
  ventana('fondo', 3.3, 4.8, 1.1, 2.2, ZB, {vidrio: VID, marco: MAR, nx: 2});

  // Brick parapets around the roof
  const HP = 6.0;
  caja(X0, X1, H2, HP, 0, 0.15, 'ladrillo', BR2);
  caja(X0, X0 + 0.15, H2, HP, 0.15, ZM, 'ladrillo', BR);
  caja(X1 - 0.15, X1, H2, HP, 0.15, ZM, 'ladrillo', BR);
  caja(X0, X1, H2, HP, ZM - 0.15, ZM, 'ladrillo', BR2);
  caja(X0 - 0.02, X1 + 0.02, HP, HP + 0.06, -0.03, 0.18, 'concreto', CON);
  techo(X0 + 0.15, X1 - 0.15, 0.15, 4, H2 + 0.02, 'concreto', 0x8f8a82);

  // Improvised rooftop room
  const SA = 0.25, SB = 4.6, ZA = 4, ZC = 9.5;
  caja(SA, SB, H2, 7.2, ZA, ZC, 'ladrillo', BR2);
  for (const x of [SA, SB]) {
    cuad([x, 7.2, ZA], [x, 7.2, ZC], [x, 7.66, ZC], [x, 7.24, ZA], 'ladrillo', BR2);
  }
  pano('fondo', SA, SB, 7.2, 7.66, ZC, 'ladrillo', BR2);
  pano('frente', SA, SB, 7.2, 7.24, ZA, 'ladrillo', BR2);
  inclinado(SA - 0.12, SB + 0.2, 7.215, ZA - 0.35, 7.69, ZC + 0.25, 'metal', ZINC2);
  for (let i = 0; i <= 15; i++) {
    const x = SA - 0.1 + i * 0.3;
    cuad([x, 7.225, ZA - 0.35], [x + 0.08, 7.225, ZA - 0.35],
         [x + 0.08, 7.71, ZC + 0.25], [x, 7.71, ZC + 0.25], 'metal', OSC);
  }
  ventana('frente', 0.7, 2.3, 6.1, 6.95, ZA, {vidrio: VID, marco: MAR, nx: 2});
  caja(3.0, 3.85, H2 + 0.02, 7.0, ZA - 0.05, ZA, 'metal', 0x6d5546);
  ventana('izq', 6.2, 7.3, 6.15, 6.9, SA, {vidrio: VID, marco: OSC, nx: 2});

  // Corrugated roof behind the rooftop room
  const RA = X0 + 0.15, RB = X1 - 0.15;
  inclinado(RA, RB, 5.92, ZC, 5.5, ZM - 0.15, 'metal', ZINC);
  for (let i = 0; i < 18; i++) {
    const x = RA + 0.1 + i * 0.31;
    cuad([x, 5.94, ZC], [x + 0.08, 5.94, ZC],
         [x + 0.08, 5.52, ZM - 0.15], [x, 5.52, ZM - 0.15], 'metal', ZINC2);
  }
  techo(SB, RB, 4, ZC, H2 + 0.02, 'concreto', 0x8f8a82);
  caja(SB, RB, H2, 5.92, ZC - 0.1, ZC, 'ladrillo', BR2);

  // Water tank on a brick base
  caja(4.75, 5.7, H2, 5.95, 7.6, 8.6, 'ladrillo', BR);
  caja(4.8, 5.65, 5.95, 6.85, 7.7, 8.5, 'liso', 0x2e3436);
  caja(5.0, 5.45, 6.85, 6.93, 7.9, 8.3, 'liso', 0x22282a);

  // Rear single-storey roof
  caja(X0, X0 + 0.15, 2.9, 3.4, ZM, ZB, 'ladrillo', BR2);
  caja(X1 - 0.15, X1, 2.9, 3.4, ZM, ZB, 'ladrillo', BR2);
  inclinado(RA, RB, 3.3, ZM, 2.94, ZB + 0.1, 'metal', ZINC);
  for (let i = 0; i < 18; i++) {
    const x = RA + 0.1 + i * 0.31;
    cuad([x, 3.32, ZM], [x + 0.08, 3.32, ZM],
         [x + 0.08, 2.96, ZB + 0.1], [x, 2.96, ZB + 0.1], 'metal', ZINC2);
  }

  // Vent pipe reaching the declared total height
  caja(4.2, 4.3, 7.2, 7.8, 8.8, 8.9, 'metal', ZINC);
}
