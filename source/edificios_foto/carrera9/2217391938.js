export const medidas = { ancho: 12.1, fondo: 12.0, alto: 10.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xdcd6ca, ZOCALO = 0x9a948a, VERDE = 0x6f8a5e, TEJA = 0xa39d94;
  const BLANCO = 0xeeebe4, VID = 0x7f929b, JUNTA = 0xc9c2b5;
  const X0 = 0.1, X1 = 9.2, Z0 = 0.1, Z1 = 11.95;
  const E = 8.3, R = 9.85, XC = 4.65, H = 2.75;
  // roof height at a given x
  const ry = x => E + (R - E) * (1 - Math.abs(x - XC) / XC);

  // main volumes, with the side recess on the left
  caja(X0, X1, 0, E, Z0, 7.3, 'liso', MURO);
  caja(2.5, X1, 0, E, 7.3, 8.8, 'liso', MURO);
  caja(X0, X1, 0, E, 8.8, Z1, 'liso', MURO);
  // right wing
  caja(X1, 12.05, 0, 7.5, 2.85, 9.3, 'liso', MURO);

  // front and back gables
  for (const z of [Z0, Z1]) {
    cuad([X0, E, z], [XC, E, z], [XC, R, z], [X0, ry(X0), z], 'liso', MURO);
    cuad([XC, E, z], [X1, E, z], [X1, ry(X1), z], [XC, R, z], 'liso', MURO);
  }
  // upper walls around the recess
  for (const z of [7.3, 8.8]) {
    cuad([X0, E, z], [2.5, E, z], [2.5, ry(2.5), z], [X0, ry(X0), z], 'liso', MURO);
  }
  cuad([2.5, E, 7.3], [2.5, E, 8.8], [2.5, ry(2.5), 8.8], [2.5, ry(2.5), 7.3], 'liso', MURO);

  // low-pitched gable roof
  const ZF = -0.1, ZB = 12.0;
  const falda = (xa, xb, za, zb) => cuad(
    [xa, ry(xa) + 0.03, za], [xb, ry(xb) + 0.03, za],
    [xb, ry(xb) + 0.03, zb], [xa, ry(xa) + 0.03, zb], 'liso', TEJA);
  falda(0.02, XC, ZF, 7.3);
  falda(2.5, XC, 7.3, 8.8);
  falda(0.02, XC, 8.8, ZB);
  falda(XC, 9.28, ZF, ZB);
  // pale verge boards
  for (const z of [ZF, ZB]) {
    for (const [a, b] of [[0.02, XC], [XC, 9.28]]) {
      cuad([a, ry(a) - 0.17, z], [b, ry(b) - 0.17, z],
        [b, ry(b) + 0.04, z], [a, ry(a) + 0.04, z], 'liso', BLANCO);
    }
  }
  // soffit of the front verge
  cuad([0.02, ry(0.02) - 0.15, ZF], [XC, R - 0.15, ZF], [XC, R - 0.15, Z0], [0.02, ry(0.02) - 0.15, Z0], 'liso', BLANCO);
  cuad([XC, R - 0.15, ZF], [9.28, ry(9.28) - 0.15, ZF], [9.28, ry(9.28) - 0.15, Z0], [XC, R - 0.15, Z0], 'liso', BLANCO);
  // ridge cap
  caja(XC - 0.12, XC + 0.12, R - 0.05, R + 0.09, ZF, ZB, 'liso', 0x8f8a82);

  // lean-to roof of the wing
  cuad([9.2, 8.1, 2.8], [12.08, 7.52, 2.8], [12.08, 7.52, 9.3], [9.2, 8.1, 9.3], 'liso', TEJA);
  for (const z of [2.85, 9.3]) {
    cuad([9.2, 7.5, z], [12.05, 7.5, z], [12.05, 7.53, z], [9.2, 8.1, z], 'liso', MURO);
  }

  // plinth and subtle floor lines on the front
  pano('frente', X0, X1, 0, 0.4, Z0 - 0.015, 'concreto', ZOCALO);
  pano('frente', X1, 12.05, 0, 0.4, 2.835, 'concreto', ZOCALO);
  pano('izq', Z0, 7.3, 0, 0.4, X0 - 0.015, 'concreto', ZOCALO);
  pano('izq', 8.8, Z1, 0, 0.4, X0 - 0.015, 'concreto', ZOCALO);
  pano('der', 2.85, 9.3, 0, 0.4, 12.065, 'concreto', ZOCALO);
  for (let f = 1; f < 3; f++) {
    pano('frente', X0, X1, f * H - 0.03, f * H + 0.03, Z0 - 0.012, 'liso', JUNTA);
  }

  // main gable: green vertical strip with stacked white windows
  const G0 = 3.95, G1 = 5.15;
  caja(G0, G1, 0.4, 9.4, Z0 - 0.05, Z0, 'liso', VERDE);
  for (let f = 0; f < 3; f++) {
    const y = f * H + 0.95;
    ventana('frente', G0, G1, y, y + 1.4, Z0 - 0.05, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1 });
    caja(G0 - 0.05, G1 + 0.05, y - 0.1, y, Z0 - 0.14, Z0, 'liso', BLANCO);
  }
  // side windows on the two lower floors
  for (let f = 0; f < 2; f++) {
    const y = f * H + 0.95;
    for (const [a, b] of [[1.1, 2.8], [6.4, 8.1]]) {
      ventana('frente', a, b, y, y + 1.4, Z0, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1 });
      caja(a - 0.05, b + 0.05, y - 0.1, y, Z0 - 0.08, Z0, 'liso', BLANCO);
    }
  }

  // wing: entrance and stair windows
  caja(9.95, 11.05, 0, 2.15, 2.79, 2.85, 'metal', 0x59645a);
  ventana('frente', 10.15, 10.85, 1.15, 1.95, 2.79, { vidrio: VID, marco: BLANCO, saliente: 0.03 });
  caja(9.6, 11.4, 2.3, 2.42, 2.1, 2.85, 'concreto', 0xb8b2a7);
  for (let f = 1; f < 3; f++) {
    ventana('frente', 9.95, 11.25, f * H + 0.75, f * H + 1.75, 2.85, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1 });
  }

  // side and rear windows
  for (let f = 0; f < 3; f++) {
    const y = f * H + 0.95, o = { vidrio: VID, marco: BLANCO, nx: 2, ny: 1 };
    ventana('izq', 1.2, 2.8, y, y + 1.3, X0, o);
    ventana('izq', 4.6, 6.2, y, y + 1.3, X0, o);
    ventana('izq', 9.6, 11.1, y, y + 1.3, X0, o);
    ventana('izq', 7.7, 8.4, y + 0.4, y + 1.2, 2.5, { vidrio: VID, marco: BLANCO });
    ventana('der', 0.8, 2.1, y, y + 1.3, X1, o);
    ventana('der', 10.0, 11.3, y, y + 1.3, X1, o);
    ventana('der', 3.6, 5.0, y, y + 1.3, 12.05, o);
    ventana('der', 6.9, 8.3, y, y + 1.3, 12.05, o);
    ventana('fondo', 1.1, 2.7, y, y + 1.3, Z1, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1, saliente: 0.04 });
    ventana('fondo', 6.4, 8.0, y, y + 1.3, Z1, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1, saliente: 0.04 });
  }
}
