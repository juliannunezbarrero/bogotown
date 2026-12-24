export const medidas = { ancho: 12, fondo: 31.4, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12, F = 31.4, H = 6.3, AX = 6.15, AY = 8.0;
  const BL = 0xe6e5e3, BL2 = 0xd5d4d2, NEG = 0x1b1b1e, NEG2 = 0x2b2b2f, GL = 0x3b464b, PLATA = 0xb9b9b4;

  // ---------- volumes ----------
  caja(0, W, 0, 2.8, 0.6, F, 'liso', BL2);
  caja(0, W, 2.8, H, 0.15, F, 'liso', BL);
  caja(0, W, 0, 0.12, 0, 0.6, 'concreto', 0x9a958c);
  caja(0, 0.3, 0.12, 2.8, 0, 0.6, 'liso', NEG);
  caja(11.6, W, 0.12, 2.8, 0, 0.6, 'liso', NEG2);

  // ---------- upper facade wall with three recessed panel groups ----------
  const vanos = [[1.2, 3.6], [5.0, 7.15], [8.6, 10.75]];
  const v0 = 4.15, v1 = 5.65;
  caja(0, W, 2.8, v0, 0, 0.15, 'liso', BL);
  caja(0, W, v1, H, 0, 0.15, 'liso', BL);
  let ant = 0;
  for (const [a, b] of vanos) {
    caja(ant, a, v0, v1, 0, 0.15, 'liso', BL);
    ant = b;
    pano('frente', a, b, v0, v1, 0.14, 'liso', 0xdededc);
    const w = b - a;
    for (const f of [0.2, 0.8]) {
      caja(a + w * f - 0.03, a + w * f + 0.03, v0, v1, 0.07, 0.15, 'metal', NEG);
    }
    caja(a, a + 0.04, v0, v1, 0.07, 0.15, 'metal', NEG);
    caja(b - 0.04, b, v0, v1, 0.07, 0.15, 'metal', NEG);
    caja(a, b, v1 - 0.05, v1, 0.07, 0.15, 'metal', NEG);
    caja(a, b, v0, v0 + 0.04, 0.07, 0.15, 'metal', NEG);
  }
  caja(ant, W, v0, v1, 0, 0.15, 'liso', BL);

  // classical end pilasters with fluting and capitals
  for (const x of [0.2, 11.3]) {
    caja(x, x + 0.5, v0, 5.6, -0.1, 0, 'liso', BL);
    for (let i = 0; i < 4; i++) {
      caja(x + 0.06 + i * 0.11, x + 0.11 + i * 0.11, v0 + 0.05, 5.5, -0.13, -0.1, 'liso', 0xf0efed);
    }
    caja(x - 0.06, x + 0.56, 5.55, 5.7, -0.17, 0, 'liso', BL2);
    caja(x - 0.12, x + 0.62, 5.7, 5.95, -0.22, 0, 'liso', BL);
  }

  // cornice
  caja(0, W, 5.92, 6.05, -0.14, 0, 'liso', BL2);
  caja(0, W, 6.05, 6.22, -0.24, 0, 'liso', BL);
  caja(0, W, 6.22, H, -0.3, 0, 'liso', 0x55555a);

  // ---------- gable and pitched roof ----------
  cuad([AX, H, 0], [W, H, 0], [AX, AY, 0], [0, H, 0], 'liso', BL);
  cuad([AX, H, F], [W, H, F], [AX, AY, F], [0, H, F], 'liso', BL2);
  const zr = -0.22;
  cuad([0, H, zr], [AX, AY, zr], [AX, AY, F], [0, H, F], 'metal', 0x85888a);
  cuad([AX, AY, zr], [W, H, zr], [W, H, F], [AX, AY, F], 'metal', 0x7f8284);
  // dark verge, with white raking moulding below it
  cuad([0, H, zr], [AX, AY, zr], [AX, AY - 0.13, zr], [0.47, H, zr], 'metal', NEG2);
  cuad([W, H, zr], [AX, AY, zr], [AX, AY - 0.13, zr], [11.55, H, zr], 'metal', NEG2);
  cuad([0.47, H, -0.08], [AX, AY - 0.13, -0.08], [AX, AY - 0.33, -0.08], [1.19, H, -0.08], 'liso', BL2);
  cuad([11.55, H, -0.08], [AX, AY - 0.13, -0.08], [AX, AY - 0.33, -0.08], [10.86, H, -0.08], 'liso', BL2);
  // sheet seams and ridge cap
  for (let z = 1; z < F - 0.2; z += 1.2) {
    cuad([0, H + 0.02, z], [AX, AY + 0.02, z], [AX, AY + 0.02, z + 0.08], [0, H + 0.02, z + 0.08], 'metal', 0x686b6d);
    cuad([AX, AY + 0.02, z], [W, H + 0.02, z], [W, H + 0.02, z + 0.08], [AX, AY + 0.02, z + 0.08], 'metal', 0x686b6d);
  }
  caja(AX - 0.14, AX + 0.14, AY - 0.08, AY + 0.1, zr, F, 'metal', 0x5d6062);

  // ---------- shop 1: Divino Place ----------
  const R = 0.6;
  pano('frente', 0.3, 1.0, 0.12, 2.8, R - 0.02, 'liso', 0x3a2028);
  aviso('frente', 0.33, 0.97, 0.5, 0.95, R - 0.04, 'SOY COMO TU', {fondo: 0x3a2028, tinta: 0xf0e6e6});
  ventana('frente', 1.0, 2.3, 0.3, 2.75, R, {vidrio: GL, marco: NEG, nx: 2, ny: 1});
  caja(1.0, 2.3, 0.12, 0.3, 0.5, R, 'liso', NEG);
  caja(2.3, 2.45, 0.12, 2.8, 0.05, R, 'liso', NEG);
  // projecting silver sign box
  caja(0.05, 2.38, 2.95, 4.0, -0.5, 0, 'liso', NEG2);
  pano('frente', 0.1, 2.33, 3.05, 3.95, -0.51, 'metal', PLATA);
  aviso('frente', 0.15, 2.28, 3.1, 3.52, -0.53, 'DIVINO PLACE', {fondo: 0x77756f, tinta: 0xf4f4f0});
  // linked rings logo
  for (const cx of [1.1, 1.34]) {
    for (let k = 0; k < 12; k++) {
      const a = k * Math.PI / 6, b = (k + 1) * Math.PI / 6;
      const q = (r, t) => [cx + r * Math.cos(t), 3.73 + r * Math.sin(t), -0.53];
      cuad(q(0.17, a), q(0.17, b), q(0.11, b), q(0.11, a), 'liso', 0xf6f6f2);
    }
  }

  // ---------- shop 2: Nazarena, black awning ----------
  ventana('frente', 2.45, 3.3, 0.14, 2.75, R, {vidrio: 0x6d7b7e, marco: 0x9a9c9c});
  caja(3.14, 3.18, 1.0, 1.6, 0.48, R, 'metal', 0xc8c8c8);
  ventana('frente', 3.3, 5.2, 0.3, 2.75, R, {vidrio: GL, marco: 0x9a9c9c, nx: 2});
  caja(3.3, 5.2, 0.12, 0.3, 0.5, R, 'liso', BL2);
  inclinado(2.42, 5.3, 3.4, -0.95, 4.12, 0, 'liso', NEG2);
  cuad([2.42, 3.38, -0.94], [5.3, 3.38, -0.94], [5.3, 4.08, 0], [2.42, 4.08, 0], 'liso', NEG);
  for (const x of [2.42, 5.3]) {
    cuad([x, 2.95, -0.95], [x, 3.4, -0.95], [x, 4.12, 0], [x, 2.95, 0], 'liso', NEG);
  }
  pano('frente', 2.42, 5.3, 2.95, 3.4, -0.95, 'liso', NEG2);
  aviso('frente', 2.75, 5.0, 2.97, 3.38, -0.97, 'NAZARENA', {fondo: NEG2, tinta: 0xd8d8d8});

  // ---------- folded grille and central black door ----------
  pano('frente', 5.2, 6.1, 0.12, 2.8, R - 0.02, 'liso', 0x47474a);
  for (let i = 0; i < 8; i++) {
    const x = 5.24 + i * 0.11;
    caja(x, x + 0.035, 0.12, 2.8, 0.1, 0.16, 'metal', NEG);
  }
  for (const y of [0.2, 1.4, 2.7]) caja(5.2, 6.1, y, y + 0.05, 0.1, 0.16, 'metal', NEG);
  caja(6.1, 7.95, 0.12, 2.8, 0.42, R, 'metal', NEG);
  for (let i = 0; i < 4; i++) {
    const x = 6.16 + i * 0.445;
    caja(x, x + 0.4, 0.25, 1.35, 0.38, 0.42, 'metal', NEG2);
    caja(x, x + 0.4, 1.45, 2.7, 0.38, 0.42, 'metal', NEG2);
  }
  // small plaque and lamp above the door
  caja(7.2, 7.62, 3.55, 3.9, -0.06, 0, 'metal', 0x3a352c);

  // white column
  caja(7.95, 8.35, 0.12, 2.8, 0.02, R, 'liso', BL);
  caja(7.9, 8.4, 0.12, 0.38, -0.04, R, 'liso', BL2);
  for (let i = 0; i < 3; i++) {
    caja(8.01 + i * 0.12, 8.06 + i * 0.12, 0.4, 2.7, -0.01, 0.02, 'liso', 0xf2f1ef);
  }

  // ---------- shop 3: Bendito sexstore ----------
  ventana('frente', 8.35, 10.3, 0.4, 2.75, R, {vidrio: GL, marco: 0x8d8f90, nx: 2});
  caja(8.35, 10.3, 0.12, 0.4, 0.5, R, 'liso', BL2);
  ventana('frente', 10.3, 11.6, 0.14, 2.75, R, {vidrio: 0x2c3437, marco: NEG, nx: 2});
  caja(7.7, 11.75, 2.8, 4.12, -0.2, 0, 'metal', NEG);
  for (let i = 0; i < 11; i++) {
    const y = 2.84 + i * 0.117;
    caja(7.7, 11.75, y, y + 0.05, -0.24, -0.2, 'metal', NEG2);
  }
  aviso('frente', 7.8, 9.95, 3.4, 4.06, -0.26, 'Bendit', {fondo: NEG, tinta: 0xe5a03a});
  aviso('frente', 8.4, 10.9, 2.86, 3.36, -0.27, 'sexstore', {fondo: NEG, tinta: 0xf5f5f5});
  // large orange O of the logo
  for (let k = 0; k < 16; k++) {
    const a = k * Math.PI / 8, b = (k + 1) * Math.PI / 8;
    const q = (r, t) => [10.25 + r * Math.cos(t), 3.7 + r * Math.sin(t), -0.28];
    cuad(q(0.33, a), q(0.33, b), q(0.24, b), q(0.24, a), 'liso', 0xe5a03a);
  }
  cuad([10.35, 3.9, -0.28], [10.42, 3.85, -0.28], [10.65, 4.05, -0.28], [10.58, 4.1, -0.28], 'liso', 0xe5a03a);

  // ---------- small facade details ----------
  caja(0.04, 0.14, 0, 5.92, -0.1, 0, 'liso', BL2); // downpipe
  for (const x of [0.85, 11.0]) { // security cameras
    caja(x, x + 0.05, 5.72, 5.77, -0.3, 0, 'metal', NEG2);
    caja(x - 0.06, x + 0.11, 5.64, 5.76, -0.5, -0.25, 'metal', NEG2);
  }

  // ---------- party walls and inferred back ----------
  pano('izq', 0.6, F, 0, 2.8, 0, 'concreto', 0xb9b6b0);
  pano('der', 0.6, F, 0, 2.8, W, 'concreto', 0xb9b6b0);
  for (const [a, b] of vanos) {
    ventana('fondo', a, b, 4.1, 5.4, F, {vidrio: GL, marco: 0x8d8f90, nx: 3, saliente: 0});
  }
  ventana('fondo', 1.2, 3.6, 1.0, 2.3, F, {vidrio: GL, marco: 0x8d8f90, nx: 3, saliente: 0});
  ventana('fondo', 8.6, 10.75, 1.0, 2.3, F, {vidrio: GL, marco: 0x8d8f90, nx: 3, saliente: 0});
  pano('fondo', 5.5, 6.6, 0, 2.3, F, 'metal', 0x4a4b4d);
}
