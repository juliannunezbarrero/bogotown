export const medidas = { ancho: 14.0, fondo: 21.8, alto: 12.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x96543a, BR2 = 0x8a4a33, BR3 = 0x7d422e;
  const BL = 0xd9d8d0, MARCO = 0x3f3a2a, VID = 0x8d9da6;
  const MAD = 0x5a3524, MAD2 = 0x6d432d, OSC = 0x1d1d20;
  const W = 14, ZF = 0.25, ZB = 17, ZR = 1.4, Y1 = 2.5, YR = 10.7, YP = 11.3;

  // --- main volumes ---
  caja(0, W, Y1, YR, ZF, ZB, 'ladrillo', BR);
  caja(0, W, 0, Y1, ZR, ZB, 'ladrillo', BR2);
  caja(0.3, W - 0.3, 0, 2.8, ZB, 21.8, 'concreto', 0xb9b0a0);
  techo(0.3, W - 0.3, ZB, 21.8, 2.82, 'concreto', 0x8f8a80);
  // soffit over the recessed ground floor
  cuad([0, Y1 - 0.01, 0], [W, Y1 - 0.01, 0], [W, Y1 - 0.01, ZR], [0, Y1 - 0.01, ZR], 'liso', 0x8d877c);

  // --- facade rhythm ---
  const bahias = [[0.83, 3.03], [4.65, 6.85], [7.15, 9.35], [10.97, 13.17]];
  const pilares = [[3.03, 4.65], [9.35, 10.97]];

  // flat brick piers: both edges and the thin central one
  caja(0, 0.83, Y1, 10.45, 0, ZF, 'ladrillo', BR);
  caja(13.17, W, Y1, 10.45, 0, ZF, 'ladrillo', BR);
  caja(6.85, 7.15, Y1, 10.45, 0, ZF, 'ladrillo', BR);

  // stepped buttresses rising above the roof
  for (const [a, b] of pilares) {
    caja(a, b, Y1, 12.15, -0.12, ZF, 'ladrillo', BR);
    caja(a + 0.36, b - 0.36, Y1, 12.3, -0.38, -0.12, 'ladrillo', BR2);
    caja(a, b, YR, 12.15, ZF, 1.3, 'ladrillo', BR);
    caja(a + 0.36, b - 0.36, 12.15, 12.3, -0.12, 1.3, 'ladrillo', BR2);
    cuad([a, Y1 - 0.005, -0.12], [b, Y1 - 0.005, -0.12], [b, Y1 - 0.005, 0], [a, Y1 - 0.005, 0], 'liso', BR3);
    cuad([a + 0.36, Y1 - 0.005, -0.38], [b - 0.36, Y1 - 0.005, -0.38], [b - 0.36, Y1 - 0.005, -0.12], [a + 0.36, Y1 - 0.005, -0.12], 'liso', BR3);
  }

  // --- window bays: three storeys over the ground floor ---
  const pisos = [3.5, 6.1, 8.7];
  for (const [a, b] of bahias) {
    for (let i = 0; i < 3; i++) {
      const y = pisos[i];
      const base = i === 0 ? Y1 : pisos[i - 1] + 1.6;
      caja(a, b, base, y - 0.05, 0.08, ZF, 'concreto', BL);
      caja(a, b, y - 0.05, y, 0.04, ZF, 'liso', 0xa9a79d);
      ventana('frente', a + 0.02, b - 0.02, y, y + 0.43, ZF, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
      ventana('frente', a + 0.02, b - 0.02, y + 0.43, y + 1.6, ZF, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
    }
    caja(a, b, 10.3, 10.45, 0.08, ZF, 'concreto', BL);
  }

  // --- parapets and roof ---
  const tramos = [[0, 3.03], [4.65, 9.35], [10.97, W]];
  for (const [a, b] of tramos) {
    caja(a, b, 10.45, YP, 0, ZF, 'ladrillo', BR2);
    caja(a, b, YP, YP + 0.05, -0.03, ZF + 0.03, 'ladrillo', BR3);
  }
  caja(0, 0.2, YR, YP, ZF, ZB, 'ladrillo', BR2);
  caja(W - 0.2, W, YR, YP, ZF, ZB, 'ladrillo', BR2);
  caja(0.2, W - 0.2, YR, YP, ZB - 0.2, ZB, 'ladrillo', BR2);
  techo(0.2, W - 0.2, ZF, ZB - 0.2, YR + 0.02, 'concreto', 0x85817a);
  // stair head and skylight
  caja(5.4, 8.6, YR, 12.2, 9, 12.6, 'ladrillo', BR2);
  techo(5.4, 8.6, 9, 12.6, 12.22, 'concreto', 0x85817a);
  pano('frente', 6.5, 7.4, YR + 0.03, 12.0, 8.98, 'metal', 0x55565a);
  caja(2, 4, YR, YR + 0.3, 6, 8, 'concreto', 0x9a958b);
  techo(2.08, 3.92, 6.08, 7.92, YR + 0.32, 'vidrio', 0x9fb0b8);
  // aerial on the left buttress
  caja(3.8, 3.85, 12.15, 12.35, 0.9, 0.95, 'metal', 0x444444);

  // --- ground floor: side walls and columns under the overhang ---
  caja(0, 0.3, 0, Y1, 0.15, ZR, 'ladrillo', BR2);
  caja(W - 0.4, W, 0, Y1, 0.15, ZR, 'ladrillo', BR2);
  for (const [a, b] of pilares) caja(a + 0.36, b - 0.36, 0, Y1, 0.15, ZR, 'ladrillo', BR2);
  caja(6.85, 7.15, 0, Y1, 0.5, ZR, 'ladrillo', BR2);

  // timber garage doors, two left bays
  const puertas = [[0.4, 3.2], [4.45, 6.75]];
  for (const [a, b] of puertas) {
    caja(a, b, 0, 2.35, ZR - 0.08, ZR, 'liso', MAD);
    const n = 14, s = (b - a) / n;
    for (let i = 0; i < n; i++) {
      caja(a + i * s + 0.03, a + (i + 1) * s - 0.03, 0.12, 2.2, ZR - 0.12, ZR - 0.08, 'liso', MAD2);
    }
    const m = (a + b) / 2;
    caja(m - 0.04, m + 0.04, 0, 2.35, ZR - 0.15, ZR - 0.08, 'liso', 0x3b2318);
  }

  // glazed entrance, third bay
  pano('frente', 7.2, 9.65, 0, 2.4, ZR - 0.01, 'liso', OSC);
  ventana('frente', 7.25, 8.3, 0.1, 2.35, ZR - 0.02, {vidrio: 0x4d5a60, marco: MARCO, nx: 1, ny: 2});
  ventana('frente', 8.3, 9.6, 0.02, 2.35, ZR - 0.02, {vidrio: 0x4d5a60, marco: MARCO, nx: 2, ny: 1});
  caja(8.86, 8.9, 0.9, 1.4, ZR - 0.14, ZR - 0.02, 'metal', 0xb5b5b0);

  // dark metal gate, right bay
  pano('frente', 10.65, 13.6, 0, 2.45, ZR - 0.01, 'liso', OSC);
  for (let i = 0; i < 20; i++) {
    const x = 10.7 + i * 0.148;
    caja(x, x + 0.04, 0, 1.75, ZR - 0.09, ZR - 0.01, 'metal', 0x2b2d38);
  }
  caja(10.65, 13.6, 1.7, 1.78, ZR - 0.11, ZR - 0.01, 'metal', 0x2b2d38);
  ventana('frente', 10.75, 13.5, 1.82, 2.4, ZR - 0.02, {vidrio: 0x46525a, marco: MARCO, nx: 3, ny: 1});

  // building name on the white band
  aviso('frente', 7.45, 9.05, 2.85, 3.2, 0.06, 'EDIFICIO', {fondo: BL, tinta: 0x2a2a2a});

  // low brick planters and entrance wall
  caja(3.2, 4.5, 0, 0.7, -1.2, 0.15, 'ladrillo', BR);
  caja(3.3, 4.4, 0.7, 0.95, -1.1, 0.05, 'liso', 0x5f7a3a);
  caja(9.5, 10.8, 0, 0.7, -1.2, 0.15, 'ladrillo', BR);
  caja(9.6, 10.7, 0.7, 0.95, -1.1, 0.05, 'liso', 0x5f7a3a);
  caja(13.6, W, 0, 0.95, -1.2, 0.15, 'ladrillo', BR);
  caja(13.57, W, 0.95, 1.02, -1.23, 0.15, 'ladrillo', 0xa9664c);

  // camera on the right edge pier
  caja(13.55, 13.59, 2.8, 4.0, -0.05, 0, 'metal', 0xd8d8d5);
  caja(13.35, 13.6, 3.95, 4.05, -0.18, 0, 'metal', 0xe4e4e0);

  // --- back facade (inferred) ---
  for (let i = 0; i < 3; i++) {
    const y = pisos[i];
    pano('fondo', 0.4, W - 0.4, y - 0.65, y - 0.1, ZB + 0.015, 'concreto', 0xcac7bc);
    rejilla(0.7, W - 0.7, y, y + 1.5, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.45, margenY: 0});
  }
  ventana('fondo', 2, 5, 0.9, 2.2, 21.8 - 0.07, {vidrio: VID, marco: MARCO, nx: 3, ny: 1, saliente: 0.06});
}
