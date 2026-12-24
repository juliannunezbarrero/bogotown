export const medidas = { ancho: 13.0, fondo: 26.9, alto: 9.65 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x74787b, GRIS_OSC = 0x5c6063, BLANCO = 0xd6d4cc, BLANCO_S = 0xc2bfb6;
  const NEGRO = 0x15161a, REJA = 0xa9aba6, VID = 0x39434a, MARCO = 0x8b8e8c;
  const TEJA_G = 0x77726b, TEJA_G2 = 0x58544f, TEJA_R = 0x94694f, TEJA_R2 = 0x6b4b3b;
  const ORO = 0xb8995a, METAL_N = 0x202124;

  // ===== RIGHT VOLUME: grey three-storey building =====
  const X0 = 6.55, X1 = 12.9, ZB = 26.8;
  // upper floors, over the recessed ground floor
  caja(X0, X1, 2.6, 9.3, 0, ZB, 'concreto', GRIS);
  caja(X0, X1, 0, 2.6, 1.5, ZB, 'concreto', GRIS_OSC);
  // ground floor piers on either side of the entrance
  caja(X0, 8.0, 0, 2.6, 0, 1.5, 'liso', 0x25272a);
  caja(12.35, X1, 0, 2.6, 0, 1.5, 'concreto', GRIS);

  // white party walls
  pano('izq', 0.12, ZB, 0, 9.3, X0 - 0.02, 'concreto', BLANCO);
  pano('der', 0.12, ZB, 0, 9.3, X1 + 0.02, 'concreto', BLANCO);

  // parapet and roof
  caja(X0, X1, 9.3, 9.6, 0, 0.18, 'concreto', GRIS);
  caja(X0, X1, 9.3, 9.6, ZB - 0.18, ZB, 'concreto', BLANCO_S);
  caja(X0, X0 + 0.18, 9.3, 9.6, 0.18, ZB - 0.18, 'concreto', BLANCO);
  caja(X1 - 0.18, X1, 9.3, 9.6, 0.18, ZB - 0.18, 'concreto', BLANCO);
  caja(X0 - 0.02, X1 + 0.02, 9.58, 9.65, -0.04, 0.2, 'concreto', GRIS_OSC);
  techo(X0 + 0.18, X1 - 0.18, 0.18, ZB - 0.18, 9.32, 'concreto', 0x85847f);
  caja(9.2, 11.6, 9.3, 9.6, 15, 17.5, 'concreto', BLANCO_S);

  // barred windows of the two upper floors
  function ventanaReja(a0, a1, y0, y1){
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.06, nx: 4, ny: 1});
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.08, y0, -0.1, 0.02, 'concreto', GRIS_OSC);
    const n = 15, paso = (a1 - a0) / n, h = y1 - y0;
    for (let i = 0; i <= n; i++){
      const x = a0 + i * paso;
      caja(x - 0.012, x + 0.012, y0, y1, -0.1, -0.05, 'metal', REJA);
    }
    for (let i = 0; i < n; i++){
      const alturas = i % 2 ? [0.2, 0.62] : [0.38, 0.8];
      for (const f of alturas){
        const y = y0 + h * f;
        pano('frente', a0 + i * paso, a0 + (i + 1) * paso, y - 0.013, y + 0.013, -0.095, 'metal', REJA);
      }
    }
    caja(a0, a1, y0, y0 + 0.03, -0.1, -0.04, 'metal', REJA);
    caja(a0, a1, y1 - 0.03, y1, -0.1, -0.04, 'metal', REJA);
  }
  ventanaReja(6.9, 9.6, 4.36, 5.9);
  ventanaReja(9.9, 12.5, 4.36, 5.9);
  ventanaReja(6.9, 9.6, 7.15, 8.6);
  ventanaReja(9.9, 12.5, 7.15, 8.6);

  // black shop sign with logo and gold line
  caja(6.6, 12.4, 2.55, 4.24, -0.16, 0.02, 'liso', NEGRO);
  aviso('frente', 8.95, 10.05, 3.4, 4.16, -0.18, 'ЯR', {fondo: NEGRO, tinta: 0xf2f2f2});
  caja(7.0, 8.9, 3.53, 3.57, -0.185, -0.15, 'metal', ORO);
  caja(10.1, 12.0, 3.53, 3.57, -0.185, -0.15, 'metal', ORO);
  aviso('frente', 6.8, 12.2, 2.72, 3.34, -0.18, 'AUTOS ROBERTO RUBIO', {fondo: NEGRO, tinta: 0xf2f2f2});

  // recessed shopfront
  pano('frente', 8.0, 12.35, 0, 2.6, 1.48, 'liso', 0x1c1d20);
  ventana('frente', 8.1, 9.5, 0.12, 2.4, 1.47, {vidrio: 0x20282d, marco: METAL_N, nx: 2, ny: 1});
  ventana('frente', 9.6, 10.8, 0.05, 2.4, 1.47, {vidrio: 0x2b343a, marco: METAL_N, nx: 2, ny: 1});
  ventana('frente', 10.9, 12.25, 0.12, 2.4, 1.47, {vidrio: 0x20282d, marco: METAL_N, nx: 2, ny: 1});

  // folded pale palisade gate on the right of the opening
  for (let i = 0; i <= 13; i++){
    const x = 10.6 + i * 0.13;
    caja(x - 0.03, x + 0.03, 0, 2.4, 0.1, 0.14, 'metal', 0xb9b9b5);
  }
  for (const y of [0.2, 1.2, 2.15]) caja(10.55, 12.36, y, y + 0.06, 0.13, 0.18, 'metal', 0xa5a5a1);

  // small blade sign at the right corner
  caja(12.6, 12.88, 4.95, 5.55, -0.5, 0.02, 'liso', 0xe6e8e4);
  pano('frente', 12.66, 12.82, 5.1, 5.4, -0.51, 'liso', 0x2f6b46);

  // large sign on the right side wall
  caja(X1, 12.96, 7.5, 9.1, 0.7, 5.0, 'liso', 0x2a2c31);
  aviso('der', 0.9, 4.8, 8.3, 9.0, 12.975, 'ЯR', {fondo: 0x2a2c31, tinta: 0xd8d8d8});
  aviso('der', 0.9, 4.8, 7.6, 8.25, 12.975, 'AUTOS ROBERTO RUBIO', {fondo: 0x2a2c31, tinta: 0xd8d8d8});

  // rear facade
  for (const y of [1.0, 4.3, 7.1]){
    ventana('fondo', 7.2, 9.3, y, y + 1.4, ZB, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 10.1, 12.2, y, y + 1.4, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  }

  // ===== LEFT VOLUME: white two-storey house with tiled roofs =====
  const H0 = 0.1, H1 = 6.53, ZF = 6.5, ZE = 6.2, ZR = 11, ZT = 16;
  const YE = 5.2, YR = 6.9, XM = 3.2;
  caja(H0, H1, 0, YE, ZF, 23.8, 'concreto', BLANCO);

  // front gable under the roof that rises to the right
  cuad([XM, YE, ZF], [H1, YE, ZF], [H1, YR, ZF], [(XM + H1) / 2, (YE + YR) / 2, ZF], 'concreto', BLANCO);
  // left gable
  cuad([H0, YE, ZE], [H0, YE, ZT], [H0, YR, ZR], [H0, (YE + YR) / 2, (ZE + ZR) / 2], 'concreto', BLANCO);

  // main roof, cross roof meeting it in a valley, and rear slope
  cuad([H0, YE, ZE], [XM, YE, ZE], [H1, YR, ZR], [H0, YR, ZR], 'concreto', TEJA_G);
  cuad([XM, YE, ZE], [H1, YR, ZE], [H1, YR, ZR], [(XM + H1) / 2, (YE + YR) / 2, (ZE + ZR) / 2], 'concreto', TEJA_G);
  cuad([H0, YR, ZR], [H1, YR, ZR], [H1, YE, ZT], [H0, YE, ZT], 'concreto', TEJA_G);

  // tile courses
  for (let i = 0; i < 24; i++){
    const x = H0 + 0.1 + i * 0.265;
    const t = x > XM ? (x - XM) / (H1 - XM) : 0;
    const ya = YE + t * (YR - YE) + 0.02, za = ZE + t * (ZR - ZE);
    cuad([x, ya, za], [x + 0.07, ya, za], [x + 0.07, YR + 0.02, ZR], [x, YR + 0.02, ZR], 'concreto', TEJA_G2);
  }
  for (let i = 0; i < 16; i++){
    const z = ZE + 0.1 + i * 0.29;
    const t = (z - ZE) / (ZR - ZE);
    const x = XM + t * (H1 - XM), y = YE + t * (YR - YE) + 0.02;
    cuad([x, y, z], [x, y, z + 0.07], [H1, YR + 0.02, z + 0.07], [H1, YR + 0.02, z], 'concreto', TEJA_G2);
  }
  // dark eaves and sloping verge
  caja(H0, XM, YE - 0.13, YE + 0.02, ZE, ZF, 'liso', 0x3b3835);
  cuad([XM, YE - 0.13, ZE], [H1, YR - 0.13, ZE], [H1, YR + 0.03, ZE], [XM, YE + 0.03, ZE], 'liso', 0x3b3835);
  cuad([XM, YE - 0.13, ZE], [H1, YR - 0.13, ZE], [H1, YR - 0.13, ZF], [XM, YE - 0.13, ZF], 'liso', 0x4a4642);
  caja(H0, H1, YR - 0.05, YR + 0.07, ZR - 0.1, ZR + 0.1, 'concreto', TEJA_G2);

  // upper-floor windows
  ventana('frente', 0.45, 2.9, 3.85, 4.95, ZF, {vidrio: 0x2c3033, marco: 0x292827, nx: 4, ny: 1});
  ventana('frente', 3.6, 6.05, 3.85, 4.95, ZF, {vidrio: 0x2c3033, marco: 0x292827, nx: 4, ny: 1});
  for (const a of [0.45, 3.6]){
    for (let i = 1; i < 12; i++){
      const x = a + i * 2.45 / 12;
      pano('frente', x - 0.01, x + 0.01, 3.85, 4.95, ZF - 0.07, 'metal', 0x4a4a48);
    }
  }

  // flat rear part and masonry tank enclosure
  techo(H0, H1, ZT, 23.8, YE + 0.02, 'concreto', 0x8b8983);
  caja(0.5, 2.6, YE, 7.3, 16.2, 18.8, 'concreto', BLANCO_S);
  caja(0.4, 2.7, 7.3, 7.42, 16.1, 18.9, 'concreto', 0x96938c);
  for (const y of [1.0, 3.6]){
    ventana('fondo', 0.8, 2.6, y, y + 1.2, 23.8, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 3.9, 5.7, y, y + 1.2, 23.8, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // low front volume with weathered terracotta roof
  const ZC = 1.6, YC0 = 2.62, YC1 = 3.5;
  caja(H0, H1, 0, 2.55, 2.0, ZF, 'concreto', 0x6d6862);
  inclinado(H0, H1, YC0, ZC, YC1, ZF, 'concreto', TEJA_R);
  cuad([H0, 2.5, ZC], [H0, 2.5, ZF], [H0, YC1, ZF], [H0, YC0, ZC], 'concreto', BLANCO_S);
  for (let i = 0; i < 25; i++){
    const x = H0 + 0.06 + i * 0.255;
    const c = i % 4 === 1 ? 0x857d70 : TEJA_R2;
    cuad([x, YC0 + 0.02, ZC], [x + 0.08, YC0 + 0.02, ZC], [x + 0.08, YC1 + 0.02, ZF], [x, YC1 + 0.02, ZF], 'concreto', c);
  }
  caja(H0, H1, 2.45, 2.62, ZC, 2.02, 'concreto', BLANCO);

  // white entrance portal
  caja(H0, 0.45, 0, 2.5, 1.55, 2.02, 'concreto', BLANCO);
  caja(1.5, 1.95, 0, 2.5, 1.55, 2.02, 'concreto', BLANCO);
  caja(H0, 2.05, 2.4, 2.72, 1.52, 2.02, 'concreto', BLANCO_S);
  caja(6.1, H1, 0, 2.5, 1.55, 2.02, 'concreto', BLANCO_S);
  caja(H0, 0.46, 0, 0.12, 1.53, 2.02, 'liso', METAL_N);
  caja(1.49, 1.96, 0, 0.12, 1.53, 2.02, 'liso', METAL_N);

  // black horizontal-slat pedestrian door and garage gates
  for (let j = 0; j < 17; j++){
    const y = 0.12 + j * 0.125;
    caja(0.45, 1.5, y, y + 0.065, 1.72, 1.76, 'metal', METAL_N);
    caja(1.95, 6.1, y, y + 0.065, 1.72, 1.76, 'metal', METAL_N);
  }
  for (const x of [0.45, 1.43, 1.95, 3.95, 4.08, 6.03])
    caja(x, x + 0.07, 0, 2.22, 1.69, 1.78, 'metal', METAL_N);
  pano('frente', 0.82, 1.08, 1.45, 1.71, 1.71, 'liso', 0xb5b04a);
}
