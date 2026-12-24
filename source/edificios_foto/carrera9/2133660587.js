export const medidas = { ancho: 13.4, fondo: 25.5, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xc3c0ba, MARCO = 0xc9cbc9, OSC = 0x343d43, SUP = 0x50534f, BEIGE = 0x9d9582;
  const TERRA = 0x8d5240, NEGRO = 0x1c1c1e, TAN = 0xa68a6c, PIEDRA = 0xb9a98d, ACERO = 0xb4b6b7;
  const CUB = 0x8b8a86, REM = 0x6c6d6b;
  const W = 13.35, FZ = 16.3, ZE = 0.8, ZB = 0.2;

  // thin bar between two points (two crossed strips)
  const tubo = (p, q, r, col) => {
    cuad([p[0], p[1] - r, p[2]], [q[0], q[1] - r, q[2]], [q[0], q[1] + r, q[2]], [p[0], p[1] + r, p[2]], 'metal', col);
    const dx = q[0] - p[0], dz = q[2] - p[2], l = Math.sqrt(dx * dx + dz * dz) || 1;
    const nx = -dz / l * r, nz = dx / l * r;
    cuad([p[0] - nx, p[1], p[2] - nz], [q[0] - nx, q[1], q[2] - nz], [q[0] + nx, q[1], q[2] + nz], [p[0] + nx, p[1], p[2] + nz], 'metal', col);
  };
  const poste = (x, z, y0, y1) => caja(x - 0.022, x + 0.022, y0, y1, z - 0.022, z + 0.022, 'metal', ACERO);

  // ---------- MASSING ----------
  caja(0, W, 0, 3.15, ZE, FZ, 'liso', MURO);
  caja(0, 3.6, 0, 3.15, ZB, ZE, 'liso', MURO);
  caja(10.2, W, 0, 3.15, ZB, ZE, 'liso', MURO);
  caja(0, W, 3.15, 6.2, 0.14, FZ, 'liso', MURO);
  // front bands, with the window strip recessed between them
  caja(0, W, 3.15, 4.02, 0, 0.14, 'liso', MURO);
  caja(0, W, 5.67, 6.7, 0, 0.14, 'liso', MURO);
  caja(0, 0.34, 4.02, 5.67, 0, 0.14, 'liso', MURO);
  caja(13.08, W, 4.02, 5.67, 0, 0.14, 'liso', MURO);
  // soffit over the recessed ground floor
  cuad([0, 3.148, 0], [W, 3.148, 0], [W, 3.148, ZE], [0, 3.148, ZE], 'liso', 0xa5a39e);
  // end piers reaching the ground
  caja(0, 0.28, 0, 3.15, 0, ZB, 'liso', MURO);
  caja(13.1, W, 0, 6.7, -0.08, ZB, 'liso', MURO);
  caja(12.94, 13.1, 0, 3.14, 0.06, ZB, 'ladrillo', 0xa06a50);

  // rear volume
  caja(3.85, 8.05, 0, 6.2, FZ, 25.4, 'liso', 0xb8b5af);

  // ---------- ROOF ----------
  techo(0.15, W - 0.15, 0.15, FZ, 6.215, 'concreto', CUB);
  techo(3.95, 7.95, FZ, 25.3, 6.215, 'concreto', CUB);
  caja(0, 0.15, 6.2, 6.7, 0.14, FZ, 'liso', MURO);
  caja(W - 0.15, W, 6.2, 6.7, 0.14, FZ, 'liso', MURO);
  caja(0.15, W - 0.15, 6.2, 6.7, FZ - 0.15, FZ, 'liso', MURO);
  caja(3.85, 4.0, 6.2, 6.5, FZ, 25.4, 'liso', MURO);
  caja(7.9, 8.05, 6.2, 6.5, FZ, 25.4, 'liso', MURO);
  caja(4.0, 7.9, 6.2, 6.5, 25.25, 25.4, 'liso', MURO);
  caja(0, W, 6.7, 6.75, -0.04, 0.2, 'metal', REM);
  caja(0, 0.18, 6.7, 6.74, 0.2, FZ, 'metal', REM);
  caja(W - 0.18, W, 6.7, 6.74, 0.2, FZ, 'metal', REM);
  caja(0.18, W - 0.18, 6.7, 6.74, FZ - 0.18, FZ, 'metal', REM);
  for (const x of [1.75, 2.42, 5.25, 5.9]) caja(x - 0.035, x + 0.035, 6.74, 6.93, 0.05, 0.12, 'metal', 0x4c4e50);
  // low skylight and equipment, hidden behind the parapet
  caja(5.6, 7.8, 6.2, 6.5, 7.5, 10, 'concreto', 0xa3a19b);
  techo(5.7, 7.7, 7.6, 9.9, 6.52, 'vidrio', 0x8fa0a6);
  caja(10.2, 11.2, 6.2, 6.68, 11.5, 12.3, 'metal', 0xa9abaa);

  // ---------- UPPER FLOOR WINDOWS ----------
  const pares = [[0.38, 3.3, SUP], [3.5, 6.28, SUP], [7.12, 9.95, SUP], [10.15, 13.04, BEIGE]];
  for (const [a, b, c] of pares) {
    ventana('frente', a, b, 4.27, 5.64, 0.14, {vidrio: c, marco: MARCO, nx: 2, ny: 1, grosor: 0.06, saliente: 0.07});
    ventana('frente', a, b, 4.05, 4.27, 0.14, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1, grosor: 0.045, saliente: 0.07});
  }
  // aluminium covers between pairs
  caja(3.32, 3.48, 4.02, 5.67, 0.05, 0.14, 'metal', 0xb3b6b3);
  caja(9.97, 10.13, 4.02, 5.67, 0.05, 0.14, 'metal', 0xb3b6b3);
  // pale frosted central panel
  ventana('frente', 6.3, 7.1, 4.24, 5.64, 0.14, {vidrio: 0xb9c6bb, marco: MARCO, grosor: 0.04, saliente: 0.05});
  ventana('frente', 6.3, 7.1, 4.05, 4.24, 0.14, {vidrio: 0xaebaaf, marco: MARCO, grosor: 0.04, saliente: 0.05});
  // sill and head trims
  caja(0.3, 13.09, 3.99, 4.05, -0.04, 0.14, 'metal', 0xa5a7a5);
  caja(0.3, 13.09, 5.64, 5.68, -0.015, 0.14, 'metal', 0x8f908d);
  // drip line under the middle band
  caja(0, 13.1, 3.13, 3.17, -0.02, 0.1, 'metal', 0x92918d);

  // ---------- GROUND FLOOR BAYS ----------
  const zocalo = (a, b) => {
    caja(a, b, 0, 0.26, 0.1, ZB, 'ladrillo', TERRA);
    caja(a, b, 0.26, 0.38, 0.09, ZB, 'liso', NEGRO);
    caja(a, b, 0.38, 0.74, 0.1, ZB, 'liso', TAN);
    caja(a, b, 0.74, 0.79, 0.07, ZB, 'metal', MARCO);
  };
  zocalo(0.28, 3.6);
  zocalo(10.2, 12.94);
  const bahias = [[0.3, 1.37], [1.37, 2.55], [2.55, 3.6], [10.2, 11.3], [11.3, 12.15], [12.15, 12.94]];
  for (const [a, b] of bahias) {
    ventana('frente', a, b, 1.76, 3.12, ZB, {vidrio: OSC, marco: MARCO, grosor: 0.045});
    ventana('frente', a, b, 1.5, 1.76, ZB, {vidrio: OSC, marco: MARCO, grosor: 0.04});
    ventana('frente', a, b, 0.79, 1.5, ZB, {vidrio: OSC, marco: MARCO, grosor: 0.04});
  }

  // oblique glazed returns toward the recessed entrance
  const oblicuo = (xa, za, xb, zb, nx, nz) => {
    const q = (y0, y1, d, m, c) => cuad(
      [xa + nx * d, y0, za + nz * d], [xb + nx * d, y0, zb + nz * d],
      [xb + nx * d, y1, zb + nz * d], [xa + nx * d, y1, za + nz * d], m, c);
    q(0, 0.26, 0.02, 'ladrillo', TERRA);
    q(0.26, 0.38, 0.03, 'liso', NEGRO);
    q(0.38, 0.75, 0.02, 'liso', TAN);
    q(0.75, 3.15, 0, 'vidrio', OSC);
    q(0.74, 0.81, 0.04, 'metal', MARCO);
    q(1.47, 1.53, 0.04, 'metal', MARCO);
    q(1.73, 1.8, 0.04, 'metal', MARCO);
    q(3.07, 3.14, 0.04, 'metal', MARCO);
  };
  oblicuo(3.6, ZB, 4.35, ZE, 0.625, -0.78);
  oblicuo(9.45, ZE, 10.2, ZB, -0.625, -0.78);
  caja(3.57, 3.63, 0.74, 3.14, 0.14, 0.22, 'metal', MARCO);
  caja(10.17, 10.23, 0.74, 3.14, 0.14, 0.22, 'metal', MARCO);

  // ---------- ENTRANCE ----------
  caja(4.33, 4.43, 0.5, 3.14, ZE - 0.08, ZE, 'metal', MARCO);
  // two frameless glass leaves
  pano('frente', 4.43, 6.6, 0.52, 3.13, ZE - 0.02, 'vidrio', 0x3a454b);
  caja(4.43, 6.6, 3.07, 3.13, ZE - 0.06, ZE, 'metal', 0x767b7e);
  caja(4.43, 6.6, 0.5, 0.55, ZE - 0.06, ZE, 'metal', 0x767b7e);
  caja(5.505, 5.525, 0.55, 3.07, ZE - 0.035, ZE, 'metal', 0x8e9497);
  caja(6.42, 6.44, 0.55, 3.07, ZE - 0.035, ZE, 'metal', 0x8e9497);
  for (const x of [5.36, 5.67]) {
    caja(x - 0.018, x + 0.018, 0.95, 2.2, ZE - 0.11, ZE - 0.075, 'metal', ACERO);
    caja(x - 0.012, x + 0.012, 1.08, 1.11, ZE - 0.08, ZE, 'metal', ACERO);
    caja(x - 0.012, x + 0.012, 2.04, 2.07, ZE - 0.08, ZE, 'metal', ACERO);
  }
  for (const y of [0.55, 1.58, 2.96]) caja(5.4, 5.63, y, y + 0.11, ZE - 0.05, ZE, 'metal', ACERO);
  // stone pier with black inlay, sticker, notice and intercom
  caja(6.6, 6.95, 0.5, 3.14, ZE - 0.1, ZE, 'liso', PIEDRA);
  caja(6.6, 6.95, 1.5, 1.65, ZE - 0.11, ZE, 'liso', NEGRO);
  caja(6.69, 6.87, 2.51, 2.69, ZE - 0.112, ZE - 0.1, 'liso', 0xd9dbe0);
  caja(6.72, 6.84, 2.54, 2.66, ZE - 0.118, ZE - 0.1, 'liso', 0x3e4a72);
  caja(6.65, 6.91, 2.32, 2.42, ZE - 0.112, ZE - 0.1, 'liso', 0xcfc6b4);
  caja(6.73, 6.84, 1.92, 2.18, ZE - 0.14, ZE - 0.1, 'metal', 0x9da0a2);
  caja(6.755, 6.815, 2.08, 2.15, ZE - 0.148, ZE - 0.13, 'liso', NEGRO);
  // large fixed pane and white jamb
  ventana('frente', 6.95, 9.15, 0.52, 3.12, ZE, {vidrio: OSC, marco: 0xa9aca9, grosor: 0.045, saliente: 0.04});
  caja(9.15, 9.47, 0.5, 3.14, ZE - 0.08, ZE, 'liso', 0xcfcdc7);

  // ---------- ENTRANCE PLATFORM ----------
  const DX = 9.6, DZ = -0.7;
  caja(4.2, DX, 0, 0.4, DZ, ZE, 'ladrillo', TERRA);
  caja(4.2, DX, 0.4, 0.5, DZ - 0.03, ZE, 'liso', NEGRO);
  techo(4.24, DX, DZ + 0.03, ZE, 0.507, 'liso', 0xaa9d89);
  cuad([DX, 0.505, DZ], [10.3, 0.505, 0], [10.3, 0.505, 0.14], [DX, 0.505, ZE], 'liso', 0xaa9d89);
  cuad([DX, 0, DZ], [10.3, 0, 0], [10.3, 0.4, 0], [DX, 0.4, DZ], 'ladrillo', TERRA);
  cuad([DX, 0.4, DZ - 0.02], [10.32, 0.4, 0], [10.32, 0.505, 0], [DX, 0.505, DZ - 0.02], 'liso', NEGRO);
  cuad([10.3, 0, 0], [10.3, 0, 0.14], [10.3, 0.505, 0.14], [10.3, 0.505, 0], 'ladrillo', TERRA);

  // slatted ramp
  const R0 = 4.55, R1 = 6.95, ZR = -1.48;
  inclinado(R0, R1, 0.04, ZR, 0.5, DZ, 'liso', 0xaaa292);
  for (const x of [R0, R1]) cuad([x, 0, ZR], [x, 0.04, ZR], [x, 0.5, DZ], [x, 0, DZ], 'liso', 0x55504a);
  cuad([R0, 0, ZR], [R1, 0, ZR], [R1, 0.04, ZR], [R0, 0.04, ZR], 'liso', 0x55504a);
  for (let i = 1; i < 8; i++) {
    const t = i / 8, z = ZR + (DZ - ZR) * t, y = 0.04 + 0.46 * t;
    inclinado(R0, R1, y + 0.006, z, y + 0.006 + 0.0118, z + 0.02, 'liso', 0x5f5a52);
  }

  // ---------- STAINLESS RAILINGS ----------
  const HR = 1.4, zf = -0.62;
  // platform, right side
  for (const x of [7.02, 8.3, 9.55]) poste(x, zf, 0.5, HR);
  poste(10.18, 0.0, 0.5, HR);
  tubo([7.02, HR, zf], [9.55, HR, zf], 0.03, ACERO);
  tubo([9.55, HR, zf], [10.18, HR, 0.0], 0.03, ACERO);
  tubo([7.02, 0.95, zf], [9.55, 0.95, zf], 0.012, ACERO);
  tubo([9.55, 0.95, zf], [10.18, 0.95, 0.0], 0.012, ACERO);
  // platform, left side
  poste(4.48, zf, 0.5, HR);
  poste(4.28, 0.1, 0.5, HR);
  tubo([4.48, HR, zf], [4.28, HR, 0.1], 0.03, ACERO);
  tubo([4.48, 0.95, zf], [4.28, 0.95, 0.1], 0.012, ACERO);
  // both sides of the ramp
  for (const x of [4.48, 7.02]) {
    poste(x, -1.05, 0, 1.17);
    poste(x, -1.44, 0, 0.95);
    tubo([x, HR, zf], [x, 0.95, -1.44], 0.03, ACERO);
    tubo([x, 0.95, zf], [x, 0.5, -1.44], 0.012, ACERO);
  }

  // ---------- CAMERAS AND FLOODLIGHT ----------
  for (const x of [0.2, 13.15]) {
    caja(x - 0.03, x + 0.03, 6.32, 6.38, -0.3, 0, 'metal', 0xd8d8d5);
    caja(x - 0.09, x + 0.09, 6.2, 6.34, -0.38, -0.2, 'liso', 0xe2e2df);
    caja(x - 0.06, x + 0.06, 6.12, 6.2, -0.35, -0.23, 'vidrio', 0x25282b);
  }
  caja(12.72, 12.9, 6.42, 6.56, -0.1, 0, 'metal', 0x2b2c2e);

  // ---------- BACK ----------
  for (const [a, b] of [[0.7, 3.2], [8.9, 12.5]]) {
    ventana('fondo', a, b, 4.15, 5.55, FZ, {vidrio: SUP, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', a, b, 1.0, 2.7, FZ, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  }
  ventana('fondo', 4.5, 7.4, 4.15, 5.55, 25.4, {vidrio: SUP, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 4.5, 5.9, 1.0, 2.7, 25.4, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  caja(6.4, 7.35, 0, 2.3, 25.4, 25.45, 'metal', 0x777b7d);
  for (const z of [18, 21.5]) {
    ventana('izq', z, z + 1.8, 4.2, 5.5, 3.85, {vidrio: SUP, marco: MARCO, nx: 2, ny: 1});
    ventana('der', z, z + 1.8, 4.2, 5.5, 8.05, {vidrio: SUP, marco: MARCO, nx: 2, ny: 1});
    ventana('izq', z, z + 1.8, 1.1, 2.6, 3.85, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
    ventana('der', z, z + 1.8, 1.1, 2.6, 8.05, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  }
}
