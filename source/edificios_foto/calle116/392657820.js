export const medidas = { ancho: 8.5, fondo: 15.3, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x96604a, LAD2 = 0x7d4c3b, TEJA = 0xa0583f, TEJA2 = 0x84452f;
  const BLANCO = 0xd9d7d0, GRIS = 0x8f8f8c, VERDE = 0x1f7d63, VERDE2 = 0x145443;
  const NEGRO = 0x1d2023, MARCO = 0xe2e0d8, VID = 0x41525c;

  // Patio slab linking the street enclosure with the house
  caja(0.05, 3.15, 0, 0.12, 0.1, 3.25, 'concreto', 0x85827b);
  caja(3.1, 8.2, 0, 0.12, 2.1, 3.25, 'concreto', 0x85827b);

  // ---------- Street enclosure, left: painted plinth + green sheeting ----------
  caja(0.05, 3.0, 0, 1.0, 0.12, 0.32, 'liso', NEGRO);
  caja(0.05, 3.0, 1.0, 3.1, 0.17, 0.25, 'liso', VERDE);
  for (let i = 0; i <= 4; i++) {
    const x = 0.05 + i * 0.7225;
    caja(x, x + 0.06, 1.0, 3.15, 0.13, 0.19, 'metal', VERDE2);
  }
  caja(0.05, 3.0, 3.08, 3.15, 0.13, 0.27, 'metal', VERDE2);
  caja(0.05, 3.0, 2.0, 2.05, 0.14, 0.19, 'metal', VERDE2);
  caja(0.05, 3.0, 1.0, 1.06, 0.12, 0.3, 'concreto', 0x9b6b58);

  // Brick pier and return wall
  caja(2.95, 3.2, 0, 2.7, 0.12, 0.5, 'ladrillo', LAD);
  caja(2.92, 3.22, 2.7, 2.8, 0.12, 0.53, 'concreto', 0x9a8f84);
  caja(3.0, 3.2, 0, 2.3, 0.5, 2.3, 'ladrillo', LAD);

  // ---------- Street enclosure, right: graffiti wall + iron railing ----------
  caja(3.2, 8.2, 0, 2.1, 2.08, 2.28, 'concreto', GRIS);
  caja(3.2, 8.2, 2.1, 2.2, 2.05, 2.31, 'ladrillo', LAD2);
  baranda('frente', 3.25, 8.15, 2.2, 2.18, {alto: 1.0, color: 0xa39c90, cada: 0.16});
  for (let i = 0; i <= 3; i++) {
    const x = 3.22 + i * 1.62;
    caja(x, x + 0.08, 2.2, 3.25, 2.14, 2.22, 'metal', 0x8d867b);
  }

  // Side walls of the front patio
  caja(0.05, 0.22, 0, 2.6, 0.3, 3.25, 'ladrillo', LAD);
  caja(8.02, 8.2, 0, 2.2, 2.28, 3.25, 'ladrillo', LAD);

  // ---------- Graffiti ----------
  const trazo = (xa, ya, xb, yb, w, z, c) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z],
         [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', c);
  };
  // pale lettering on the black plinth
  for (let i = 0; i < 6; i++) {
    const x = 0.2 + i * 0.45, s = i % 2 ? 1 : -1;
    const c = i % 3 === 2 ? 0xb5615a : 0xc9d2cf;
    trazo(x, 0.5 - s * 0.27, x + 0.24, 0.5 + s * 0.27, 0.07, 0.108, c);
    trazo(x + 0.24, 0.5 + s * 0.27, x + 0.38, 0.5 - s * 0.12, 0.06, 0.107, c);
    trazo(x + 0.03, 0.5, x + 0.36, 0.56, 0.05, 0.106, 0x7fa9a0);
  }
  // large silver letters, outlined in black
  for (let i = 0; i < 5; i++) {
    const x = 3.4 + i * 0.6, s = i % 2 ? 1 : -1;
    const seg = [
      [x + 0.05, 1.0 - s * 0.65, x + 0.25, 1.0 + s * 0.65],
      [x + 0.25, 1.0 + s * 0.65, x + 0.5, 1.0 - s * 0.45],
      [x + 0.08, 0.92, x + 0.48, 1.08]
    ];
    for (const q of seg) trazo(q[0], q[1], q[2], q[3], 0.25, 2.066, NEGRO);
    for (const q of seg) trazo(q[0], q[1], q[2], q[3], 0.14, 2.058, 0xc6c8c8);
  }
  // dark lettering at the right
  pano('frente', 6.45, 8.1, 0.45, 1.8, 2.068, 'liso', 0x33363a);
  for (let i = 0; i < 5; i++) {
    const x = 6.55 + i * 0.3, s = i % 2 ? 1 : -1;
    trazo(x, 1.12 - s * 0.45, x + 0.22, 1.12 + s * 0.45, 0.07, 2.06, 0xa4a8aa);
    trazo(x + 0.02, 1.12 + s * 0.3, x + 0.25, 1.12 + s * 0.12, 0.05, 2.056, 0x83888b);
  }

  // ---------- House: front volume ----------
  const X0 = 0.1, X1 = 8.15, Z0 = 3.2, Z1 = 7.75, ZR = 5.45, YE = 4.8, YR = 6.2;
  caja(X0, 6.5, 0, YE, Z0, Z1, 'ladrillo', LAD);
  caja(6.5, X1, 0, YE, Z0, Z1, 'liso', BLANCO);
  // gable ends
  for (const x of [X0, X1]) {
    cuad([x, YE, Z0], [x, YE, Z1], [x, YR, ZR + 0.04], [x, YR, ZR - 0.04], 'ladrillo', LAD);
  }
  // clay tile roof
  inclinado(0.05, 8.2, YE - 0.08, 2.95, YR + 0.05, ZR, 'ladrillo', TEJA);
  inclinado(0.05, 8.2, YR + 0.05, ZR, YE - 0.02, 7.83, 'ladrillo', TEJA);
  caja(0.05, 8.2, YE - 0.2, YE - 0.08, 2.95, 3.22, 'liso', 0x6d4636);
  caja(0.05, 8.2, YR - 0.02, YR + 0.12, ZR - 0.1, ZR + 0.1, 'ladrillo', TEJA2);
  // tile ribs on the street slope
  for (let i = 0; i <= 26; i++) {
    const x = 0.08 + i * 0.309;
    cuad([x, YE - 0.05, 2.95], [x + 0.06, YE - 0.05, 2.95],
         [x + 0.06, YR + 0.08, ZR], [x, YR + 0.08, ZR], 'liso', TEJA2);
  }
  // raised brick parapet at the right end of the roof
  caja(7.95, 8.2, YE - 0.1, 5.35, 3.2, 4.1, 'ladrillo', LAD);
  caja(7.95, 8.2, YE - 0.1, 5.9, 4.1, 4.8, 'ladrillo', LAD);
  caja(7.95, 8.2, YE - 0.1, 6.4, 4.8, 6.1, 'ladrillo', LAD);
  caja(7.95, 8.2, YE - 0.1, 5.75, 6.1, 6.9, 'ladrillo', LAD);

  // chimney
  caja(6.7, 7.35, 5.0, 7.0, 4.95, 5.6, 'ladrillo', 0xa35a40);
  caja(6.63, 7.42, 7.0, 7.12, 4.88, 5.67, 'concreto', 0x8d7768);
  caja(6.85, 7.2, 7.12, 7.2, 5.1, 5.45, 'liso', 0x3a3431);

  // floor band and front openings
  caja(X0, X1, 2.5, 2.65, 3.14, 3.22, 'concreto', 0xb3a99c);
  const op = {vidrio: VID, marco: MARCO, nx: 2, ny: 1};
  ventana('frente', 0.5, 2.1, 3.1, 4.4, Z0, op);
  ventana('frente', 2.7, 4.3, 3.1, 4.4, Z0, op);
  ventana('frente', 4.9, 6.2, 3.1, 4.4, Z0, op);
  ventana('frente', 6.9, 7.8, 3.1, 4.4, Z0, op);
  ventana('frente', 0.5, 2.1, 0.95, 2.2, Z0, op);
  ventana('frente', 4.9, 6.2, 0.95, 2.2, Z0, op);
  ventana('frente', 6.9, 7.8, 0.95, 2.2, Z0, op);
  for (const w of [[0.5, 2.1], [2.7, 4.3], [4.9, 6.2], [6.9, 7.8]]) {
    caja(w[0] - 0.08, w[1] + 0.08, 2.98, 3.06, 3.1, 3.22, 'concreto', 0xb3a99c);
  }
  // house door, behind the enclosure
  caja(2.95, 4.05, 0.12, 2.3, 3.14, 3.22, 'liso', MARCO);
  caja(3.03, 3.97, 0.12, 2.22, 3.11, 3.2, 'liso', 0x5a3a28);

  // ---------- House: rear wing ----------
  const W0 = 0.1, W1 = 5.85, ZB = 14.95, YW = 4.2, YT = 5.4, XM = 2.975;
  caja(W0, W1, 0, YW, 7.7, ZB, 'ladrillo', LAD);
  cuad([W0, YW, ZB], [W1, YW, ZB], [XM + 0.04, YT, ZB], [XM - 0.04, YT, ZB], 'ladrillo', LAD);
  cuad([W0, YW, 7.74], [W1, YW, 7.74], [XM + 0.04, YT, 7.74], [XM - 0.04, YT, 7.74], 'ladrillo', LAD);
  cuad([0.03, YW, 7.7], [0.03, YW, 15.0], [XM, YT + 0.04, 15.0], [XM, YT + 0.04, 6.8], 'ladrillo', TEJA);
  cuad([5.92, YW, 7.7], [5.92, YW, 15.0], [XM, YT + 0.04, 15.0], [XM, YT + 0.04, 6.8], 'ladrillo', TEJA);
  caja(XM - 0.1, XM + 0.1, YT - 0.03, YT + 0.1, 6.8, 15.0, 'ladrillo', TEJA2);

  // rear and courtyard windows; the left side stays a blank party wall
  const op2 = {vidrio: VID, marco: MARCO, nx: 2};
  for (const y of [0.95, 2.85]) {
    ventana('fondo', 0.7, 2.3, y, y + 1.15, ZB, op2);
    ventana('fondo', 3.6, 5.2, y, y + 1.15, ZB, op2);
    ventana('der', 8.8, 10.2, y, y + 1.15, W1, op2);
    ventana('der', 11.0, 12.4, y, y + 1.15, W1, op2);
    ventana('der', 13.1, 14.3, y, y + 1.15, W1, op2);
    ventana('fondo', 6.4, 7.6, y, y + 1.15, Z1, op2);
  }
}
