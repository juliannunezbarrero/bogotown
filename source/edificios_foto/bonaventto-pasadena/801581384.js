export const medidas = { ancho: 9.0, fondo: 23.0, alto: 9.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e3, W2 = 0xd3d5d5, STEEL = 0xe9ebe8, DARK = 0x24262a, GLASS = 0x33424c;
  const WOOD = [0x68402f, 0x573428, 0x764a35, 0x4b2f27, 0x6d4634, 0x5e392b];
  const L = 0.1, R = 8.92;

  // ---------- Main volumes ----------
  caja(L, R, 0, 3.2, 2.4, 14.65, 'concreto', W);
  caja(L, R, 3.2, 6.4, 0.3, 14.65, 'concreto', W);
  techo(L, R, 0.3, 9, 6.42, 'concreto', 0xa9a59c);
  // rear wing
  caja(4.75, 8.87, 0, 6.2, 14.65, 22.85, 'concreto', W);
  techo(4.95, 8.67, 14.65, 22.65, 6.23, 'concreto', 0x99968f);
  caja(4.75, 4.95, 6.2, 6.6, 14.65, 22.85, 'concreto', W);
  caja(8.67, 8.87, 6.2, 6.6, 14.65, 22.85, 'concreto', W);
  caja(4.95, 8.67, 6.2, 6.6, 22.65, 22.85, 'concreto', W);

  // ---------- Recessed ground floor ----------
  caja(L, 0.4, 0, 3.2, 0.5, 2.4, 'concreto', W);
  caja(4.2, 5.5, 0, 3.2, 0.5, 2.4, 'concreto', W);
  caja(8.55, R, 0, 3.2, 0.5, 2.4, 'concreto', W);
  ventana('frente', 0.6, 2.3, 0.5, 2.8, 2.4, {vidrio: GLASS, marco: DARK, nx: 2});
  caja(2.6, 3.9, 0, 2.7, 2.32, 2.4, 'metal', DARK);
  ventana('frente', 2.7, 3.8, 0.1, 2.6, 2.32, {vidrio: 0x1d262c, marco: DARK, nx: 2});
  caja(5.6, 8.45, 0, 2.8, 2.3, 2.4, 'metal', 0x36383b);
  for (let i = 0; i < 9; i++) {
    caja(5.6, 8.45, 0.2 + i * 0.29, 0.23 + i * 0.29, 2.27, 2.3, 'metal', 0x55585b);
  }
  // low entrance wall with the sign
  caja(0.4, 2.5, 0, 0.7, 0.55, 0.85, 'liso', DARK);
  caja(0.4, 2.3, 0.7, 1.6, 0.6, 0.8, 'liso', 0x4a2c26);
  aviso('frente', 0.5, 2.2, 0.8, 1.5, 0.58, 'LENOX', {fondo: 0x4a2c26, tinta: 0xf0e8e2});

  // ---------- Projecting first floor facade ----------
  caja(L, R, 3.15, 4.4, 0.03, 0.3, 'liso', 0x573428);
  caja(L, R, 6.2, 7.65, 0.03, 0.3, 'liso', 0x573428);
  const n = 34, dw = (R - L) / n;
  for (let i = 0; i < n; i++) {
    const a = L + i * dw, b = a + dw - 0.018;
    pano('frente', a, b, 3.17, 4.38, 0.01, 'liso', WOOD[(i * 5 + (i >> 2)) % 6]);
    pano('frente', a, b, 6.22, 7.63, 0.01, 'liso', WOOD[(i * 7 + (i >> 1) + 2) % 6]);
  }
  caja(L, R, 7.65, 7.71, 0.02, 0.34, 'metal', 0x5a514c);
  caja(L, R, 3.09, 3.15, 0.03, 0.5, 'liso', W2);
  // white end strips and window band
  caja(L, 0.7, 4.4, 6.2, 0.08, 0.3, 'concreto', W);
  caja(8.75, R, 4.4, 6.2, 0.08, 0.3, 'concreto', W);
  const wx = (8.75 - 0.7) / 7;
  for (let i = 0; i < 7; i++) {
    ventana('frente', 0.7 + i * wx, 0.7 + (i + 1) * wx, 4.42, 6.18, 0.24,
      {vidrio: i % 3 === 1 ? 0x52616a : GLASS, marco: 0x1c1d20, grosor: 0.05, saliente: 0.08});
  }

  // ---------- Terrace side parapets, falling towards the back ----------
  const prof = [[0.3, 7.65], [1.2, 7.55], [5.0, 6.95], [9.0, 6.9]];
  for (let i = 0; i < 3; i++) {
    const [z0, h0] = prof[i], [z1, h1] = prof[i + 1];
    for (const [a, b] of [[L, L + 0.2], [R - 0.2, R]]) {
      cuad([a, 6.38, z0], [a, 6.38, z1], [a, h1, z1], [a, h0, z0], 'concreto', W);
      cuad([b, 6.38, z0], [b, 6.38, z1], [b, h1, z1], [b, h0, z0], 'concreto', W);
      cuad([a, h0, z0], [b, h0, z0], [b, h1, z1], [a, h1, z1], 'concreto', W2);
    }
  }
  // steel handrail on the lower part of the left parapet
  baranda('izq', 5.0, 9.0, 6.9, L + 0.1, {alto: 0.7, color: STEEL, cada: 1.0});

  // ---------- Rear attic with dark sloping roof ----------
  const zA = 9, zB = 14.65, hA = 8.65, hB = 6.75;
  cuad([L, 6.38, zA], [R, 6.38, zA], [R, hA, zA], [L, hA, zA], 'concreto', W);
  cuad([L, 6.38, zB], [R, 6.38, zB], [R, hB, zB], [L, hB, zB], 'concreto', W);
  for (const x of [L, R]) {
    cuad([x, 6.38, zA], [x, 6.38, zB], [x, hB, zB], [x, hA, zA], 'concreto', W);
  }
  cuad([0.02, hA + 0.12, zA - 0.3], [R, hA + 0.12, zA - 0.3], [R, hB + 0.03, zB + 0.03], [0.02, hB + 0.03, zB + 0.03], 'metal', 0x5d646a);
  for (const x of [0.02, R]) {
    cuad([x, hA - 0.06, zA - 0.3], [x, hB - 0.13, zB + 0.03], [x, hB + 0.03, zB + 0.03], [x, hA + 0.12, zA - 0.3], 'metal', 0x454b50);
  }
  cuad([0.02, hA - 0.06, zA - 0.3], [R, hA - 0.06, zA - 0.3], [R, hA + 0.12, zA - 0.3], [0.02, hA + 0.12, zA - 0.3], 'metal', 0x454b50);
  for (let i = 1; i < 16; i++) {
    const x = i * 0.55;
    cuad([x, hA + 0.14, zA - 0.3], [x + 0.05, hA + 0.14, zA - 0.3], [x + 0.05, hB + 0.05, zB + 0.03], [x, hB + 0.05, zB + 0.03], 'metal', 0x767e84);
  }
  ventana('frente', 1.0, 4.4, 6.5, 8.3, zA, {vidrio: GLASS, marco: DARK, nx: 4});
  caja(4.9, 7.9, 6.42, 8.3, 8.94, 9, 'liso', 0x9b6b45);
  // dark flue
  caja(0.4, 0.65, 6.4, 9.2, 8.35, 8.6, 'metal', 0x252b36);
  caja(0.34, 0.71, 9.2, 9.28, 8.29, 8.66, 'metal', 0x252b36);

  // ---------- White steel pergola with translucent roof ----------
  const yP = z => 9.25 - (z - 0.3) * 0.055;
  const px = [0.14, 3.0, 5.85, 8.62];
  for (const x of px) {
    caja(x, x + 0.26, 6.4, 9.2, 0.32, 0.58, 'metal', STEEL);
    caja(x, x + 0.12, 6.4, yP(4.7) - 0.05, 4.6, 4.72, 'metal', STEEL);
    caja(x, x + 0.12, 6.4, yP(8.2) - 0.05, 8.1, 8.22, 'metal', STEEL);
    // sloping rafters
    for (const xx of [x, x + 0.12]) {
      cuad([xx, yP(0.3) - 0.2, 0.3], [xx, yP(9) - 0.2, 9], [xx, yP(9), 9], [xx, yP(0.3), 0.3], 'metal', STEEL);
    }
    cuad([x, yP(0.3) - 0.2, 0.3], [x + 0.12, yP(0.3) - 0.2, 0.3], [x + 0.12, yP(9) - 0.2, 9], [x, yP(9) - 0.2, 9], 'metal', STEEL);
  }
  cuad([0.05, yP(0.3) + 0.02, 0.3], [R, yP(0.3) + 0.02, 0.3], [R, yP(9) + 0.02, 9], [0.05, yP(9) + 0.02, 9], 'liso', 0xc6d3c9);
  for (let i = 0; i < 8; i++) {
    const z = 1.2 + i * 1.0;
    caja(0.1, R, yP(z) - 0.09, yP(z), z, z + 0.06, 'metal', STEEL);
  }
  for (let i = 1; i < 12; i++) {
    const x = i * 0.74;
    cuad([x, yP(0.3) + 0.035, 0.3], [x + 0.04, yP(0.3) + 0.035, 0.3], [x + 0.04, yP(9) + 0.035, 9], [x, yP(9) + 0.035, 9], 'metal', 0xe3e8e2);
  }
  // front gutter and fascia
  caja(0.03, R, 9.13, 9.38, 0.08, 0.34, 'metal', 0xdadddd);
  caja(0.03, R, 9.38, 9.43, 0.04, 0.38, 'metal', 0xf0f1ef);
  for (let i = 1; i < 6; i++) caja(i * 1.5, i * 1.5 + 0.04, 9.13, 9.38, 0.06, 0.08, 'metal', 0xb9bdbd);
  // diagonal side brace at the left edge
  cuad([0.16, 7.6, 4.7], [0.16, 7.7, 4.7], [0.16, 8.75, 8.1], [0.16, 8.65, 8.1], 'metal', STEEL);

  // ---------- Left party wall: downpipe, ledge and weathering ----------
  caja(0.01, 0.1, 3.2, 7.6, 0.75, 0.85, 'metal', 0xf0f0ed);
  caja(0.01, 0.1, 0, 3.2, 2.5, 2.6, 'metal', 0xf0f0ed);
  caja(0.01, 0.1, 3.2, 3.3, 0.75, 2.6, 'metal', 0xf0f0ed);
  for (const y of [4.1, 5.4, 6.7]) caja(0, 0.1, y, y + 0.08, 0.71, 0.89, 'metal', 0xc9cbca);
  for (let i = 0; i < 18; i++) {
    const z = 1.5 + i * 0.7 + (i % 3) * 0.12;
    const len = 0.5 + ((i * 7) % 5) * 0.28;
    pano('izq', z, z + 0.05 + (i % 4) * 0.03, 6.3 - len, 6.3, 0.09, 'concreto', i % 2 ? 0xc3c5c4 : 0xb2b5b5);
  }
  caja(0.05, 0.1, 6.3, 6.36, 1.2, 14.65, 'concreto', 0xbfc1c0);

  // ---------- Back and courtyard windows ----------
  for (const y of [0.9, 4.0]) {
    ventana('fondo', 5.3, 6.6, y, y + 1.5, 22.85, {vidrio: GLASS, marco: DARK, nx: 2});
    ventana('fondo', 7.0, 8.3, y, y + 1.5, 22.85, {vidrio: GLASS, marco: DARK, nx: 2});
    ventana('fondo', 0.8, 2.2, y, y + 1.5, 14.65, {vidrio: GLASS, marco: DARK, nx: 2});
    ventana('fondo', 2.7, 4.1, y, y + 1.5, 14.65, {vidrio: GLASS, marco: DARK, nx: 2});
    for (let i = 0; i < 3; i++) {
      ventana('izq', 15.5 + i * 2.4, 17.1 + i * 2.4, y, y + 1.5, 4.75, {vidrio: GLASS, marco: DARK, nx: 2});
    }
  }
}
