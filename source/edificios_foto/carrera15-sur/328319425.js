export const medidas = { ancho: 9.6, fondo: 23.6, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.6, ZB = 23.4;
  const BEIGE = 0xa99d8c, BEIGE2 = 0xa3988a, NEGRO = 0x1d1e21, GRIS = 0x55575a;
  const PARED = 0xbdbab2, VID = 0x5d6b70, MET = 0x8d9294, BLANCO = 0xe4e5e2;
  const XA = 3.7, XB = 5.6, XC = 9.25;

  // Main two-storey body
  caja(0, W, 0, 5.8, 1.6, ZB, 'concreto', PARED);

  // Roof and parapets
  techo(0.15, W - 0.15, 1.7, ZB - 0.15, 5.82, 'concreto', 0x85857f);
  caja(0, 0.15, 5.8, 6.1, 1.7, ZB, 'concreto', PARED);
  caja(W - 0.15, W, 5.8, 6.1, 1.7, ZB, 'concreto', PARED);
  caja(0.15, W - 0.15, 5.8, 6.1, ZB - 0.15, ZB, 'concreto', PARED);
  for (let i = 0; i < 3; i++) {
    const z = 6 + i * 5;
    caja(3.4, 6.2, 5.8, 6.0, z, z + 1.8, 'metal', MET);
    techo(3.5, 6.1, z + 0.1, z + 1.7, 6.02, 'vidrio', 0x7d8c92);
  }
  caja(7.3, 8.3, 5.8, 6.25, 9, 9.9, 'metal', 0xb4b7b6);
  caja(1.2, 2.0, 5.8, 6.2, 13, 13.8, 'metal', 0xa4a7a6);

  // Left blank wall with dark plinth and shadow gap at the top
  caja(0, XA, 0, 0.4, 0.47, 1.6, 'liso', 0x3b3a39);
  caja(0, XA, 0.4, 4.98, 0.5, 1.6, 'liso', BEIGE);
  caja(0, XA, 4.98, 5.2, 0.7, 1.6, 'liso', 0x77736c);
  pano('frente', 1.84, 1.855, 0.4, 4.98, 0.492, 'liso', 0x958a7b);
  pano('frente', 0, XA, 2.68, 2.695, 0.492, 'liso', 0x958a7b);
  // Wall light
  caja(1.5, 1.95, 4.34, 4.5, 0.3, 0.5, 'metal', 0x2b2b2c);
  caja(1.56, 1.89, 4.31, 4.34, 0.33, 0.48, 'liso', 0xd8d6cc);

  // Full-height central glazing
  caja(XA, XB, 0, 0.2, 0.55, 1.6, 'concreto', 0x9a9994);
  caja(XA, XB, 0.2, 5.2, 0.6, 1.6, 'vidrio', VID);
  for (const x of [XA, 4.32, 4.95, XB - 0.04]) {
    caja(x, x + 0.04, 0.2, 5.2, 0.56, 0.6, 'metal', MET);
  }
  caja(XA, XB, 2.5, 3.08, 0.57, 0.6, 'liso', 0xb9c0c1);
  caja(XA, XB, 2.46, 2.5, 0.55, 0.6, 'metal', MET);
  caja(XA, XB, 3.08, 3.12, 0.55, 0.6, 'metal', MET);
  caja(XA, XB, 5.12, 5.2, 0.55, 0.6, 'metal', GRIS);
  // Entrance door handles
  caja(4.86, 4.89, 0.9, 1.7, 0.5, 0.56, 'metal', 0xd0d3d3);
  caja(5.03, 5.06, 0.9, 1.7, 0.5, 0.56, 'metal', 0xd0d3d3);

  // Right side: projecting band between recessed glazing
  caja(XB, XC, 2.55, 4.0, 0.35, 1.6, 'liso', BEIGE2);
  caja(XB, XC, 4.0, 4.04, 0.32, 1.6, 'liso', 0x8b8379);
  pano('frente', XB, XC, 2.55, 2.61, 0.342, 'liso', 0x7c746a);
  // Upper windows
  caja(XB, XC, 4.04, 5.2, 1.15, 1.6, 'liso', 0x6d6e6d);
  ventana('frente', XB + 0.05, 6.7, 4.08, 5.15, 1.15, {vidrio: 0x66757a, marco: 0xb5b8b7, grosor: 0.05});
  caja(6.7, 6.9, 4.04, 5.2, 1.05, 1.15, 'liso', 0xd2d2cd);
  ventana('frente', 6.9, XC - 0.03, 4.08, 5.15, 1.15, {vidrio: 0x76848a, marco: 0xb5b8b7, grosor: 0.05, nx: 3});
  // Ground-floor shopfront
  caja(XB, XC, 0, 0.2, 1.05, 1.6, 'concreto', 0x8b8984);
  caja(XB, XC, 0.2, 2.55, 1.25, 1.6, 'liso', 0x4b4d4f);
  ventana('frente', XB + 0.03, XC - 0.03, 0.22, 2.52, 1.25, {vidrio: 0x4d5a60, marco: 0x9a9e9f, grosor: 0.05, nx: 4});
  pano('frente', XB + 0.1, XC - 0.1, 1.02, 1.2, 1.175, 'liso', 0xaeb6b7);

  // Right pier with hazard stripes on its inner side
  caja(XC, W, 0, 5.2, 0.4, 1.6, 'liso', 0x343537);
  for (let i = 0; i < 6; i++) {
    const y = 0.2 + i * 0.36;
    cuad([XC - 0.01, y, 0.42], [XC - 0.01, y + 0.25, 1.0],
         [XC - 0.01, y + 0.43, 1.0], [XC - 0.01, y + 0.18, 0.42], 'liso', 0xd0a32c);
  }

  // Black fabric fascia
  caja(0, W, 5.2, 6.24, 0.05, 1.7, 'liso', NEGRO);
  caja(0, W, 6.24, 6.3, 0.02, 1.7, 'metal', 0x303236);
  // Draped fabric with uneven lower edge and shallow folds
  const N = 32;
  const borde = i => 5.12 + 0.045 * Math.sin(i * 0.8) + 0.03 * Math.sin(i * 1.9);
  const pliegue = i => (i % 2 === 0 ? 0.0 : 0.035);
  for (let i = 0; i < N; i++) {
    const a = W * i / N, b = W * (i + 1) / N;
    cuad([a, borde(i), pliegue(i)], [b, borde(i + 1), pliegue(i + 1)],
         [b, 6.24, 0.03], [a, 6.24, 0.03], 'liso', i % 2 ? 0x222327 : 0x1a1b1e);
  }

  // Access ramp and white railings
  const R0 = 4.0, R1 = 5.9, RZ = -0.85;
  inclinado(R0, R1, 0.01, RZ, 0.2, 0.55, 'concreto', 0xa5a39d);
  for (const x of [R0, R1]) {
    cuad([x, 0, RZ], [x, 0, 0.55], [x, 0.2, 0.55], [x, 0.01, RZ], 'concreto', 0x98968f);
  }
  caja(XB, R1, 0, 0.2, 0.55, 1.05, 'concreto', 0xa5a39d);
  for (const x of [R0, R1 - 0.06]) {
    for (const z of [RZ, -0.18, 0.48]) {
      caja(x, x + 0.06, 0, 1.05, z, z + 0.06, 'metal', BLANCO);
    }
    caja(x, x + 0.06, 1.0, 1.07, RZ, 0.54, 'metal', BLANCO);
    caja(x + 0.01, x + 0.05, 0.6, 0.66, RZ, 0.54, 'metal', BLANCO);
  }

  // Rear facade: plausible service windows and door
  rejilla(0.6, 9.0, 3.4, 4.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x65747a, marco: 0x8f9394, nx: 2});
  }, {margenX: 0.4, margenY: 0.1});
  ventana('fondo', 1.0, 3.0, 1.0, 2.4, ZB, {vidrio: 0x65747a, marco: 0x8f9394, nx: 2});
  ventana('fondo', 6.4, 8.6, 1.0, 2.4, ZB, {vidrio: 0x65747a, marco: 0x8f9394, nx: 2});
  caja(4.2, 5.2, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x5b5e60);
  caja(0, W, 2.8, 2.95, ZB, ZB + 0.04, 'concreto', 0xa5a29a);
}
