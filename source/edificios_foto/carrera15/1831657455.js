export const medidas = { ancho: 5.8, fondo: 24.8, alto: 4.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 5.8, D = 24.8;
  const AZUL = 0x2f62a3, AZUL_CL = 0x5b8fcb, NEGRO = 0x1d1c1d, NEGRO2 = 0x2b292a, NEGRO3 = 0x3a3837;
  const BLANCO = 0xe4e5e4, AMARILLO = 0xc9a94a, GRIS = 0x55585a;
  const yb = 2.9, yt = 4.3;

  // Parking floor
  caja(0, W, 0, 0.05, 0, D, 'concreto', 0x6d6c69);

  // Sheet roof, sunk behind the slatted fascia
  caja(0.1, W - 0.1, 3.55, 3.65, 0.1, D - 0.1, 'metal', GRIS);
  for (let i = 1; i < 25; i++) {
    const z = i * (D / 25);
    caja(0.14, W - 0.14, 3.65, 3.7, z - 0.03, z + 0.03, 'metal', 0x676a6c);
  }

  // Dark backing of the perimeter fascia
  caja(0.06, W - 0.06, yb + 0.05, yt - 0.05, 0.02, 0.1, 'liso', 0x121213);
  caja(W - 0.14, W - 0.06, yb + 0.05, yt - 0.05, 0.02, D - 0.02, 'liso', 0x121213);
  caja(0.06, 0.14, yb + 0.05, yt - 0.05, 0.02, D - 0.02, 'liso', 0x121213);
  caja(0.06, W - 0.06, yb + 0.05, yt - 0.05, D - 0.1, D - 0.02, 'liso', 0x121213);

  // Weathered vertical slats
  const tono = i => (i * 7) % 11 === 0 ? NEGRO3 : ((i * 5) % 3 === 0 ? NEGRO2 : NEGRO);
  const alt = i => ((i * 3) % 5) * 0.02;
  const nF = 32, pF = W / nF;
  for (let i = 0; i < nF; i++) {
    const a = i * pF + 0.02, b = (i + 1) * pF - 0.02;
    caja(a, b, yb - alt(i), yt + alt(i + 2), -0.05, 0.03, 'liso', tono(i));
    caja(a, b, yb, yt, D - 0.03, D, 'liso', tono(i + 3));
  }
  const nL = 130, pL = D / nL;
  for (let i = 0; i < nL; i++) {
    const a = i * pL + 0.02, b = (i + 1) * pL - 0.02;
    caja(W - 0.07, W, yb - alt(i), yt + alt(i + 1), a, b, 'liso', tono(i));
    caja(0, 0.07, yb, yt, a, b, 'liso', tono(i + 4));
  }

  // Columns and cross beams
  const nC = 8;
  for (let i = 0; i <= nC; i++) {
    const z = 0.14 + i * (D - 0.44) / nC;
    const c = (i === 0 || i === nC) ? AZUL : AMARILLO;
    caja(W - 0.3, W - 0.14, 0, 3.56, z, z + 0.16, 'metal', c);
    caja(0.14, 0.3, 0, 3.56, z, z + 0.16, 'metal', c);
    caja(0.14, W - 0.14, 3.3, 3.56, z + 0.03, z + 0.13, 'metal', 0x2c2e31);
  }

  // Main front: vehicle entrance and fixed fence at the right
  caja(4.1, 4.38, 0, 3, 0.02, 0.26, 'metal', AZUL);
  caja(0, 0.16, 0, 3, 0.02, 0.2, 'metal', AZUL);
  caja(4.38, W, 0, 0.35, 0.02, 0.2, 'concreto', AZUL_CL);
  baranda('frente', 4.4, W - 0.06, 0.35, 0.1, {alto: 2.15, color: AZUL, cada: 0.14});
  caja(4.38, W - 0.02, 1.35, 1.41, 0.07, 0.13, 'metal', AZUL);
  caja(W - 0.12, W - 0.02, 0, 3, 0.04, 0.14, 'metal', AZUL);

  // City Parking sign
  caja(0.1, 4.75, 3.12, 4.08, -0.12, -0.04, 'metal', 0xb9c0c6);
  aviso('frente', 0.85, 4.05, 3.17, 4.03, -0.13, 'CITY PARKING', {fondo: 0x2c78c4, tinta: 0xffffff});
  pano('frente', 0.14, 0.85, 3.17, 4.03, -0.13, 'liso', 0x2c78c4);
  pano('frente', 0.2, 0.8, 3.27, 3.93, -0.135, 'liso', 0xffffff);
  aviso('frente', 0.25, 0.75, 3.32, 3.88, -0.14, 'P', {fondo: 0x2c78c4, tinta: 0xffffff});
  pano('frente', 4.05, 4.71, 3.17, 4.03, -0.13, 'liso', 0x2c78c4);
  for (let i = 0; i < 2; i++) {
    const x = 4.06 + i * 0.27;
    cuad([x, 3.18, -0.137], [x + 0.13, 3.18, -0.137], [x + 0.36, 3.75, -0.137], [x + 0.23, 3.75, -0.137], 'liso', 0xe7c53a);
  }

  // Attendant's booth behind the front fence
  caja(4.42, 5.48, 0, 2.7, 0.4, 2.1, 'liso', 0xd5d8da);
  caja(4.36, 5.54, 2.7, 2.8, 0.34, 2.16, 'metal', AZUL);
  ventana('frente', 4.47, 5.43, 0.55, 2.6, 0.4, {vidrio: 0x46545e, marco: AZUL, nx: 2, ny: 2});
  ventana('izq', 0.55, 1.95, 1.0, 2.5, 4.42, {vidrio: 0x46545e, marco: AZUL, nx: 2});
  ventana('der', 0.55, 1.95, 1.0, 2.5, 5.48, {vidrio: 0x46545e, marco: AZUL, nx: 2});

  // Side-street fence on a painted low wall
  caja(W - 0.2, W, 0, 0.45, 0.02, D, 'concreto', AZUL_CL);
  caja(W - 0.22, W, 0.45, 0.5, 0.02, D, 'concreto', 0x7aa6d6);
  baranda('der', 0.14, D - 0.1, 0.5, W - 0.1, {alto: 2.0, color: AZUL_CL, cada: 0.17});
  caja(W - 0.13, W - 0.07, 1.45, 1.51, 0.1, D - 0.1, 'metal', AZUL_CL);
  for (let i = 1; i < 10; i++) {
    const z = i * D / 10;
    caja(W - 0.14, W - 0.06, 0.45, 3, z - 0.04, z + 0.04, 'metal', AZUL);
  }

  // Left side: blue railing
  caja(0, 0.16, 0, 0.2, 0.02, D, 'concreto', AZUL_CL);
  baranda('izq', 0.2, D - 0.1, 0.2, 0.08, {alto: 2.3, color: AZUL, cada: 0.25});
  for (let i = 1; i < 8; i++) {
    const z = i * D / 8;
    caja(0.04, 0.12, 0, 3, z - 0.04, z + 0.04, 'metal', AZUL);
  }

  // White rear wall with a blue base
  caja(0, W, 0, 3, D - 0.18, D - 0.01, 'liso', BLANCO);
  pano('frente', 0.3, W - 0.3, 0.05, 0.6, D - 0.19, 'liso', AZUL_CL);
  pano('fondo', 0, W, 0, 0.5, D, 'liso', 0xa9aaa8);
}
