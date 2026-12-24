export const medidas = { ancho: 13.2, fondo: 23.5, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe8e7e3, W2 = 0xdcdbd6, G = 0xc9cac8, D = 0x25272a, M = 0x4a4d50, R = 0xa9aba9;
  const X0 = 0.12, X1 = 13.18, ZF = 2.12, ZB = 23.48;

  // main hall
  caja(X0, X1, 0, 6.4, ZF, ZB, 'liso', W);

  // front parapet, rising gently to the right
  const h0 = 6.8, h1 = 7.3, zp = ZF + 0.3;
  cuad([X0, 6.4, ZF], [X1, 6.4, ZF], [X1, h1, ZF], [X0, h0, ZF], 'liso', W);
  cuad([X0, 6.4, zp], [X1, 6.4, zp], [X1, h1, zp], [X0, h0, zp], 'liso', W2);
  cuad([X0, h0, ZF], [X1, h1, ZF], [X1, h1, zp], [X0, h0, zp], 'liso', G);
  cuad([X0, 6.4, ZF], [X0, 6.4, zp], [X0, h0, zp], [X0, h0, ZF], 'liso', W);
  cuad([X1, 6.4, ZF], [X1, 6.4, zp], [X1, h1, zp], [X1, h1, ZF], 'liso', W);

  // side and rear parapets
  caja(X0, X0 + 0.2, 6.4, 6.8, zp, ZB, 'liso', W);
  caja(X1 - 0.2, X1, 6.4, 6.8, zp, ZB, 'liso', W);
  caja(X0 + 0.2, X1 - 0.2, 6.4, 6.8, ZB - 0.2, ZB, 'liso', W);

  // low gabled metal roof behind the parapets
  const rx0 = X0 + 0.2, rx1 = X1 - 0.2, rm = 6.65, rz0 = zp + 0.3, rz1 = ZB - 0.2;
  cuad([rx0, 6.42, rz0], [rm, 7.05, rz0], [rm, 7.05, rz1], [rx0, 6.42, rz1], 'metal', R);
  cuad([rm, 7.05, rz0], [rx1, 6.42, rz0], [rx1, 6.42, rz1], [rm, 7.05, rz1], 'metal', R);
  for (const z of [rz0, rz1]) {
    cuad([rx0, 6.4, z], [rx1, 6.4, z], [rm, 7.05, z], [rm, 7.05, z], 'liso', W2);
  }
  caja(rm - 0.15, rm + 0.15, 6.95, 7.12, rz0, rz1, 'metal', 0x969997);

  // rooftop platform with black water tanks
  caja(3.2, 6.2, 6.4, 7.2, 9, 11.4, 'liso', W2);
  caja(3.4, 4.5, 7.2, 8.15, 9.5, 10.7, 'liso', D);
  caja(4.8, 5.9, 7.2, 8.15, 9.5, 10.7, 'liso', D);

  // projecting front volume: gate portal and window block
  caja(X0, 0.6, 0, 5.6, 0, ZF, 'liso', W);
  caja(0.6, 4.7, 4.4, 5.6, 0, ZF, 'liso', W);
  caja(4.7, 8.78, 0, 5.6, 0, ZF, 'liso', W);
  caja(X0, 8.78, 5.6, 5.7, -0.04, ZF, 'liso', G);

  // deep vehicle gate
  pano('frente', 0.6, 4.7, 0, 4.4, ZF - 0.03, 'liso', D);
  ventana('frente', 1.9, 4.5, 2.7, 4.1, ZF - 0.05, {vidrio: 0x39434a, marco: M, nx: 4, ny: 1});
  pano('frente', 1.9, 4.5, 0.05, 2.6, ZF - 0.05, 'liso', 0x382f2d);
  caja(0.6, 1.75, 0, 4.4, 1.75, 1.95, 'metal', 0x6f7375);
  for (let i = 1; i < 5; i++) {
    caja(0.6 + i * 0.23 - 0.02, 0.6 + i * 0.23 + 0.02, 0, 4.4, 1.71, 1.75, 'metal', M);
  }
  // gate frame
  caja(0.6, 0.7, 0, 4.4, -0.04, 0.12, 'metal', M);
  caja(4.6, 4.7, 0, 4.4, -0.04, 0.12, 'metal', M);
  caja(0.7, 4.6, 4.3, 4.4, -0.04, 0.12, 'metal', M);

  // long horizontal window
  ventana('frente', 5.2, 8.5, 1.2, 3.15, 0, {vidrio: 0x2f3a42, marco: 0x3a3d40, nx: 4, ny: 1});
  caja(5.1, 8.6, 1.08, 1.18, -0.1, 0, 'liso', G);
  // plinths
  caja(4.72, 8.78, 0, 0.25, -0.03, 0, 'concreto', 0x9c9a94);
  caja(8.95, X1, 0, 0.25, ZF - 0.04, ZF, 'concreto', 0x9c9a94);

  // recessed right bay: pale horizontal panels below the sign fascia
  pano('frente', 9.0, 13.1, 0.25, 5.2, ZF - 0.015, 'liso', 0xd3d5d4);
  for (let i = 1; i < 8; i++) {
    const y = 0.25 + i * 0.62;
    caja(9.0, 13.1, y - 0.015, y + 0.015, ZF - 0.035, ZF, 'liso', 0xb2b5b5);
  }
  caja(8.95, X1, 5.2, 5.32, ZF - 0.08, ZF, 'liso', G);

  // dealership sign
  aviso('frente', 9.05, 13.05, 6.12, 6.85, ZF - 0.03, 'MADIAUTOS', {fondo: W, tinta: 0x4b4f55});
  aviso('frente', 10.9, 13.05, 5.45, 6.08, ZF - 0.03, 'Usados', {fondo: W, tinta: 0x2450a0});

  // rear: service door and high windows; sides are blank party walls
  pano('fondo', 1.5, 4.5, 0, 3.4, ZB + 0.01, 'metal', 0x85898a);
  for (let i = 0; i < 3; i++) {
    const a = 5.6 + i * 2.4;
    pano('fondo', a, a + 1.7, 3.2, 4.5, ZB + 0.01, 'vidrio', 0x46535b);
  }
}
