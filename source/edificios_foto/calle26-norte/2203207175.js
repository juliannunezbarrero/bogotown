export const medidas = { ancho: 20.2, fondo: 7.1, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.12, X1 = 20.08, Z1 = 6.98;
  const H = 8.4, HT = 12.3, ZG = 3.0;
  const blanco = 0xe6e7e8, junta = 0xc6c9cc, gris = 0x74787a, oscuro = 0x4b4f52;
  const metal = 0xa9afb3, verde = 0x7fa39d, azul = 0x8fa9b3, negro = 0x2f3d44;

  // Main white box
  caja(X0, X1, 0, H, 0, Z1, 'liso', blanco);

  // Concrete plinth
  caja(X0, X1, 0, 0.3, -0.05, 0.02, 'concreto', 0x8f9190);
  caja(X0, X1, 0, 0.3, Z1 - 0.02, Z1 + 0.05, 'concreto', 0x8f9190);

  // Fine panel joints, front and back
  for (let i = 1; i < 8; i++) {
    const x = X0 + (X1 - X0) * i / 8;
    pano('frente', x - 0.02, x + 0.02, 0.3, H - 0.2, -0.012, 'liso', junta);
    pano('fondo', x - 0.02, x + 0.02, 0.3, H - 0.2, Z1 + 0.012, 'liso', junta);
  }
  pano('frente', X0, X1, 4.38, 4.42, -0.014, 'liso', junta);
  pano('fondo', X0, X1, 4.38, 4.42, Z1 + 0.014, 'liso', junta);

  // Parapet around the lower roof
  caja(X0, X1, H, H + 0.3, 0, 0.2, 'liso', blanco);
  caja(X0, X0 + 0.2, H, H + 0.3, 0.2, ZG, 'liso', blanco);
  caja(X1 - 0.2, X1, H, H + 0.3, 0.2, ZG, 'liso', blanco);
  caja(X0, X1, H + 0.3, H + 0.36, -0.05, 0.25, 'metal', 0xc9cdcf);
  caja(X0 - 0.04, X0 + 0.24, H + 0.3, H + 0.36, 0.25, ZG, 'metal', 0xc9cdcf);
  caja(X1 - 0.24, X1 + 0.04, H + 0.3, H + 0.36, 0.25, ZG, 'metal', 0xc9cdcf);
  techo(X0 + 0.2, X1 - 0.2, 0.2, ZG, H + 0.02, 'concreto', 0x9a9c9b);

  // Grey double service door with louvres, near the left end
  caja(1.65, 3.15, 0, 3.6, -0.07, 0.02, 'metal', 0x9aa3aa);
  for (let d = 0; d < 2; d++) {
    const a = 1.75 + d * 0.67;
    pano('frente', a, a + 0.62, 0.08, 3.5, -0.08, 'metal', 0x7f8b95);
    for (let k = 0; k < 9; k++) {
      pano('frente', a + 0.07, a + 0.55, 1.5 + k * 0.21, 1.58 + k * 0.21, -0.09, 'metal', 0x5f6a73);
    }
  }
  caja(2.31, 2.35, 1.0, 1.3, -0.13, -0.06, 'metal', 0x30353a);

  // Red fire cabinets
  caja(0.6, 1.0, 0.9, 1.75, -0.16, 0.02, 'metal', 0xb9372c);
  caja(3.6, 3.9, 0.9, 1.6, -0.14, 0.02, 'metal', 0xb9372c);

  // Left side: dark horizontal louvres
  pano('izq', 0.05, Z1 - 0.05, 0.3, H - 0.1, X0 - 0.01, 'metal', oscuro);
  for (let k = 0; k < 27; k++) {
    const y = 0.35 + k * 0.29;
    caja(X0 - 0.07, X0 + 0.02, y, y + 0.17, 0.05, Z1 - 0.05, 'metal', gris);
  }
  for (let i = 0; i < 4; i++) {
    const z = 0.05 + i * 2.26;
    caja(X0 - 0.1, X0 + 0.02, 0, H, z, z + 0.1, 'metal', 0x5b6063);
  }

  // Right side: white panels
  for (let i = 1; i < 3; i++) {
    const z = Z1 * i / 3;
    pano('der', z - 0.02, z + 0.02, 0.3, H - 0.2, X1 + 0.012, 'liso', junta);
  }
  pano('der', 0, Z1, 4.38, 4.42, X1 + 0.014, 'liso', junta);

  // Set-back glazed upper volume
  caja(X0, X1, H, HT, ZG, Z1, 'liso', 0x78878a);
  const tono = (i, j) => (i >= 3 && i <= 5) ? (j === 1 ? negro : 0x455961) : (i < 3 ? azul : verde);
  rejilla(X0, X1, H + 0.1, HT - 0.2, 12, 3, (a0, a1, y0, y1, i, j) => {
    ventana('frente', a0, a1, y0, y1, ZG, {vidrio: tono(i, j), marco: metal, grosor: 0.05, saliente: 0.05});
  });
  rejilla(X0, X1, H + 0.1, HT - 0.2, 8, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, {vidrio: verde, marco: metal, grosor: 0.05, saliente: 0.05});
  });
  rejilla(ZG, Z1, H + 0.1, HT - 0.2, 3, 3, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, X0, {vidrio: azul, marco: metal, grosor: 0.05, saliente: 0.05});
    ventana('der', a0, a1, y0, y1, X1, {vidrio: verde, marco: metal, grosor: 0.05, saliente: 0.05});
  });
  // Projecting vertical fins on the curtain wall
  for (let i = 0; i <= 6; i++) {
    const x = X0 + (X1 - X0 - 0.08) * i / 6;
    caja(x, x + 0.08, H, HT, ZG - 0.16, ZG + 0.02, 'metal', 0xb7bdc0);
  }

  // Upper roof and metal edge
  caja(X0 - 0.06, X1 + 0.06, HT - 0.15, HT + 0.12, ZG - 0.3, Z1 + 0.08, 'metal', 0xb4babd);
  techo(X0 + 0.15, X1 - 0.15, ZG, Z1 - 0.15, HT + 0.135, 'concreto', 0x969a9a);
  caja(5, 6.6, HT + 0.1, HT + 0.3, 4.4, 5.8, 'metal', 0x9da3a6);
  caja(13, 15, HT + 0.1, HT + 0.3, 4.4, 5.8, 'metal', 0x9da3a6);

  // Back service door
  caja(9.2, 11, 0, 2.6, Z1 - 0.02, Z1 + 0.07, 'metal', 0x7f8b95);
  pano('fondo', 10.08, 10.12, 0.05, 2.5, Z1 + 0.08, 'metal', 0x4f5960);
}
