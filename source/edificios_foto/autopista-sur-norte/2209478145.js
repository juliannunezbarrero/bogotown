export const medidas = { ancho: 47.5, fondo: 48.7, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe8e8e4, W2 = 0xd6d6d1, TILE = 0x8b867b, TILED = 0x6d695f, RED = 0xb4574b, REDD = 0x96443a;
  const GL = 0x2c3338, FR = 0xf0f0ec, DK = 0x3a3d40, SKY = 0xdfe3e2;
  const op = (nx, ny) => ({ vidrio: GL, marco: FR, nx: nx, ny: ny });

  // ---------- LONG FRONT WING ----------
  const F = 3.7;
  caja(0.35, 35.1, 0, 6.2, F, 13.9, 'liso', W);
  caja(0.1, 34.9, 6.2, 6.35, 3.2, 14.2, 'liso', W2);
  const RZ = 8.7, RY = 8.3, EY = 6.35, k = (RY - EY) / (RZ - 3.2);
  const ry = z => EY + (z - 3.2) * k;
  inclinado(0.1, 34.9, EY, 3.2, RY, RZ, 'concreto', TILE);
  inclinado(0.1, 34.9, EY, 14.2, RY, RZ, 'concreto', TILE);
  for (const x of [0.2, 34.85]) {
    cuad([x, EY, 3.3], [x, RY - 0.03, RZ], [x, EY, 14.1], [x, EY - 0.1, RZ], 'liso', W);
  }
  // tile courses
  for (let i = 0; i < 43; i++) {
    const x = 0.5 + i * 0.8;
    inclinado(x, x + 0.16, EY + 0.03, 3.2, RY + 0.03, RZ, 'concreto', TILED);
  }
  caja(0.1, 34.9, RY - 0.12, RY + 0.08, RZ - 0.15, RZ + 0.15, 'concreto', TILED);
  // pale skylight sheets near the ridge
  for (const s of [[0.8, 3.2], [6.5, 11], [16.7, 18.8], [22, 26.4]]) {
    inclinado(s[0], s[1], ry(7.0) + 0.06, 7.0, ry(8.5) + 0.06, 8.5, 'liso', SKY);
  }
  // roof lantern and chimney
  caja(26.8, 30.4, 7.4, 8.65, 7.5, 9.9, 'liso', W);
  caja(26.6, 30.6, 8.65, 8.75, 7.3, 10.1, 'liso', W2);
  inclinado(26.6, 30.6, 8.75, 7.3, 9.05, 8.7, 'concreto', 0xb9b8b1);
  inclinado(26.6, 30.6, 8.75, 10.1, 9.05, 8.7, 'concreto', 0xb9b8b1);
  for (const x of [26.65, 30.55]) {
    cuad([x, 8.75, 7.35], [x, 9.03, 8.7], [x, 8.75, 10.05], [x, 8.66, 8.7], 'liso', W);
  }
  caja(30.9, 32, 6.6, 9.1, 6.2, 7.2, 'liso', W);
  caja(30.8, 32.1, 9.1, 9.25, 6.1, 7.3, 'liso', 0x9a8c80);

  // upper floor windows, irregular rhythm
  const up = [[0.7, 1.7, 2], [2.9, 4.8, 3], [5.6, 6.8, 2], [21.2, 22, 1], [22.6, 23.7, 2],
    [25, 26.1, 2], [26.9, 27.9, 2], [28.2, 29.2, 2], [29.9, 31.1, 2], [32.4, 33.8, 2]];
  for (const w of up) {
    ventana('frente', w[0], w[1], 4.65, 5.8, F, op(w[2], 1));
    caja(w[0] - 0.08, w[1] + 0.08, 4.53, 4.63, F - 0.12, F, 'liso', W2);
  }
  // pilasters and floor band
  for (const x of [0.35, 5.1, 14.9, 24.3, 26.4, 29.45, 31.7, 34.4]) {
    caja(x, x + 0.22, 0, 6.2, F - 0.12, F, 'liso', W);
  }
  caja(0.35, 35.1, 3.1, 3.25, F - 0.08, F, 'liso', W2);
  caja(0.35, 35.1, 0, 0.45, F - 0.05, F, 'liso', 0x8f9496);

  // sign panels
  caja(7.1, 14.6, 3.4, 5.75, F - 0.12, F, 'liso', 0xbfd8cc);
  aviso('frente', 7.1, 14.6, 3.4, 5.75, F - 0.14, 'DONGFENG', { fondo: 0xbfd8cc, tinta: 0x33584c });
  caja(15.7, 21, 3.4, 5.75, F - 0.12, F, 'liso', 0xd2cf32);
  aviso('frente', 15.7, 21, 3.4, 5.75, F - 0.14, 'BOX', { fondo: 0xd2cf32, tinta: 0x25282a });

  // ground floor
  for (const w of [[0.8, 2.4, 2], [2.9, 4.8, 3], [5.6, 6.9, 2], [22.2, 24, 2], [26.9, 29.2, 3], [32.2, 34, 2]]) {
    ventana('frente', w[0], w[1], 1.0, 2.5, F, op(w[2], 1));
  }
  ventana('frente', 7.6, 14.4, 0.45, 2.8, F, { vidrio: GL, marco: DK, nx: 5, ny: 1 });
  ventana('frente', 15.8, 20.8, 0.45, 2.8, F, { vidrio: GL, marco: DK, nx: 4, ny: 1 });
  ventana('frente', 25, 26.1, 0.05, 2.5, F, { vidrio: GL, marco: DK, nx: 1, ny: 2 });
  ventana('frente', 29.9, 31.2, 0.05, 2.5, F, { vidrio: GL, marco: DK, nx: 2, ny: 1 });

  // left end and exposed back
  for (const z of [5, 8.1, 11.2]) {
    ventana('izq', z, z + 1.4, 4.65, 5.8, 0.35, op(2, 1));
    ventana('izq', z, z + 1.4, 1.0, 2.5, 0.35, op(2, 1));
  }
  for (const x of [1.4, 4.8]) {
    ventana('fondo', x, x + 1.6, 4.65, 5.8, 13.9, op(2, 1));
    ventana('fondo', x, x + 1.6, 1.0, 2.5, 13.9, op(2, 1));
  }

  // ---------- RED HIPPED PAVILION ----------
  const P = 0.6, x0 = 34.9, x1 = 47.3, ze = 11.6, E = 6.4, T = 8.6, zm = 5.8, r0 = 39.8, r1 = 42.4;
  caja(35.1, 46.8, 0, 6.2, P, 11.3, 'liso', W);
  caja(x0, x1, 6.2, E, 0, ze, 'liso', W2);
  cuad([x0, E, 0], [x1, E, 0], [r1, T, zm], [r0, T, zm], 'concreto', RED);
  cuad([x0, E, ze], [x1, E, ze], [r1, T, zm], [r0, T, zm], 'concreto', RED);
  cuad([x0, E, 0], [x0, E, zm], [x0, E, ze], [r0, T, zm], 'concreto', RED);
  cuad([x1, E, 0], [x1, E, zm], [x1, E, ze], [r1, T, zm], 'concreto', RED);
  // tile ribs on the front slope, clipped by the hips
  for (let i = 0; i < 20; i++) {
    const x = 35.3 + i * 0.6;
    let t = 1;
    if (x < r0) t = (x - x0) / (r0 - x0);
    if (x > r1) t = (x1 - x) / (x1 - r1);
    if (t > 0.08) inclinado(x, x + 0.1, E + 0.03, 0, E + 0.03 + (T - E) * t, zm * t, 'concreto', REDD);
  }
  caja(r0, r1, T - 0.1, T + 0.08, zm - 0.12, zm + 0.12, 'concreto', REDD);
  // wide dark strip window, pilaster, second window
  ventana('frente', 35.4, 40.6, 4.3, 5.85, P, { vidrio: 0x23282b, marco: 0x55585a, nx: 6, ny: 2 });
  ventana('frente', 42, 45.2, 4.6, 5.8, P, { vidrio: GL, marco: 0x6a6d6f, nx: 4, ny: 1 });
  caja(35.3, 40.7, 4.15, 4.28, P - 0.15, P, 'liso', W2);
  caja(41.9, 45.3, 4.45, 4.57, P - 0.15, P, 'liso', W2);
  for (const x of [35.1, 40.95, 46.5]) caja(x, x + 0.3, 0, 6.2, P - 0.18, P, 'liso', W);
  caja(35.1, 46.8, 3.1, 3.3, P - 0.1, P, 'liso', W2);
  caja(35.1, 46.8, 0, 0.45, P - 0.05, P, 'liso', 0x8f9496);
  ventana('frente', 35.7, 38.2, 0.9, 2.6, P, op(3, 1));
  ventana('frente', 38.7, 40.5, 0.05, 2.6, P, { vidrio: GL, marco: DK, nx: 2, ny: 1 });
  ventana('frente', 42, 45.2, 0.9, 2.6, P, op(4, 1));
  for (const z of [1.8, 5, 8.2]) {
    ventana('der', z, z + 2, 4.5, 5.8, 46.8, op(3, 1));
    ventana('der', z, z + 2, 0.9, 2.5, 46.8, op(3, 1));
  }
  ventana('izq', 1.3, 3, 4.6, 5.8, 35.1, op(2, 1));

  // ---------- REAR BAR ----------
  const E2 = 5.6, R2 = 7.3;
  caja(35.1, 43.4, 0, 5.45, 11.3, 14.2, 'liso', W);
  techo(35.1, 43.4, 11.3, 14.2, 5.46, 'concreto', 0x9a9890);
  caja(8.6, 43.4, 0, 5.45, 13.9, 22.7, 'liso', W);
  caja(8.4, 43.6, 5.45, E2, 14.2, 23, 'liso', W2);
  inclinado(8.4, 43.6, E2, 14.2, R2, 18.6, 'concreto', TILE);
  inclinado(8.4, 43.6, E2, 23, R2, 18.6, 'concreto', TILE);
  caja(8.4, 43.6, R2 - 0.12, R2 + 0.07, 18.45, 18.75, 'concreto', TILED);
  for (const x of [8.5, 43.5]) {
    cuad([x, E2, 14.3], [x, R2 - 0.03, 18.6], [x, E2, 22.9], [x, E2 - 0.1, 18.6], 'liso', W);
  }
  for (let i = 0; i < 7; i++) {
    const x = 10 + i * 3.4;
    ventana('fondo', x, x + 1.6, 3.9, 5.0, 22.7, op(2, 1));
    ventana('fondo', x, x + 1.6, 1.0, 2.4, 22.7, op(2, 1));
  }
  for (const z of [15.6, 19.4]) {
    ventana('izq', z, z + 1.6, 3.9, 5.0, 8.6, op(2, 1));
    ventana('izq', z, z + 1.6, 1.0, 2.4, 8.6, op(2, 1));
    ventana('der', z, z + 1.6, 3.9, 5.0, 43.4, op(2, 1));
  }

  // ---------- REAR WING ----------
  const a = 33.6, b = 43.6, m = 38.6, z0 = 23, z1 = 48.6;
  caja(33.9, 43.4, 0, 5.45, 22.7, 48.3, 'liso', W);
  caja(a, b, 5.45, E2, z0, z1, 'liso', W2);
  cuad([a, E2, z0], [a, E2, z1], [m, R2, z1], [m, R2, z0], 'concreto', TILE);
  cuad([b, E2, z0], [b, E2, z1], [m, R2, z1], [m, R2, z0], 'concreto', TILE);
  for (const z of [z0 + 0.05, z1 - 0.1]) {
    cuad([a + 0.1, E2, z], [m, R2 - 0.03, z], [b - 0.1, E2, z], [m, E2 - 0.1, z], 'liso', W);
  }
  caja(m - 0.15, m + 0.15, R2 - 0.12, R2 + 0.07, z0, z1, 'concreto', TILED);
  for (let i = 0; i < 7; i++) {
    const z = 24.4 + i * 3.4;
    ventana('izq', z, z + 1.6, 3.9, 5.0, 33.9, op(2, 1));
    ventana('izq', z, z + 1.6, 1.0, 2.4, 33.9, op(2, 1));
    ventana('der', z, z + 1.6, 3.9, 5.0, 43.4, op(2, 1));
  }
  for (const x of [35.2, 40.4]) {
    ventana('fondo', x, x + 1.8, 3.9, 5.0, 48.3, op(2, 1));
    ventana('fondo', x, x + 1.8, 1.0, 2.4, 48.3, op(2, 1));
  }
}
