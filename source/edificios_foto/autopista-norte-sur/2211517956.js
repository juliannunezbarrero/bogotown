export const medidas = { ancho: 10.0, fondo: 7.4, alto: 4.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e3dc, BLANCO2 = 0xd6d3cb, ZOCALO = 0xaaa59b;
  const TEJA = 0xa5684c, TEJA2 = 0xbd8162, TEJA3 = 0x8a523c;
  const VERDE = 0x5f8d8b, VERDE2 = 0x79a5a1, OSC = 0x2b2a28, VID = 0x27302f;
  const H = 2.95, E = 3.07, R = 4.7;

  // ---------- main volumes ----------
  caja(0.6, 10, 0, H, 1.1, 2.95, 'liso', BLANCO);
  caja(0.6, 2.9, 0, H, 2.95, 5.0, 'liso', BLANCO);
  caja(2.9, 7.85, 0, H, 2.95, 5.0, 'liso', BLANCO);
  caja(4.15, 5.35, 0, E, 5.0, 7.3, 'liso', BLANCO2);
  // oblique rear walls
  cuad([9.9, 0, 3.0], [5.35, 0, 7.3], [5.35, E, 7.3], [9.9, E, 3.0], 'liso', BLANCO2);
  cuad([2.9, 0, 5.0], [4.15, 0, 7.3], [4.15, E, 7.3], [2.9, E, 5.0], 'liso', BLANCO2);

  // ---------- main front: flower shop opening ----------
  caja(0.25, 0.7, 0, H, 0, 1.1, 'liso', BLANCO);
  caja(0.7, 3.5, 2.3, H, 0, 1.1, 'liso', BLANCO);
  caja(3.5, 10, 0, H, 0, 1.1, 'liso', BLANCO);
  caja(3.5, 3.78, 0, H, -0.05, 0, 'liso', 0xf0ede6);
  caja(0.25, 0.7, 0, H, -0.05, 0, 'liso', 0xf0ede6);
  caja(0.7, 3.5, 2.3, 2.46, -0.06, 0, 'metal', 0xc9c8c2);
  caja(0.7, 0.76, 0, 2.3, 0.02, 0.1, 'metal', 0x96958f);
  caja(3.44, 3.5, 0, 2.3, 0.02, 0.1, 'metal', 0x96958f);
  caja(3.78, 10, 0, 0.22, -0.02, 0, 'liso', ZOCALO);
  for (const x of [5.85, 7.92]) caja(x, x + 0.04, 0.22, H, -0.012, 0, 'liso', BLANCO2);
  caja(9.8, 10, 0, H, -0.05, 0, 'liso', 0xf0ede6);
  pano('izq', 0.02, 1.1, 0, 2.3, 3.495, 'liso', 0x77736b);
  pano('der', 0.02, 1.1, 0, 2.3, 0.705, 'liso', 0x77736b);
  techo(0.7, 3.5, 0, 1.1, 0.02, 'concreto', 0x858078);
  ventana('frente', 0.76, 3.44, 0.1, 2.28, 1.1, {vidrio: VID, marco: 0x4a4844, nx: 3, ny: 1});

  // stepped flower display
  caja(0.8, 3.4, 0, 0.8, 0.5, 0.8, 'liso', OSC);
  caja(0.8, 3.4, 0, 1.25, 0.8, 1.04, 'liso', OSC);
  const flores = [
    [0xe8cf4a, 0xf0e3a0, 0xe6c832, 0xf2ecd0, 0xe3c545, 0xefe2a6, 0xe9d25c],
    [0xd9b83c, 0xc9586a, 0xe9dfc9, 0xd98a3c, 0xb8404c, 0xe2c94e, 0xd77f92],
    [0x9c4a5e, 0xe5dccb, 0xc84a3e, 0xd9b94a, 0xcf8fa0, 0x8f5a86, 0xc23f44]
  ];
  const nivel = [0.36, 0.8, 1.25], fz = [[0.12, 0.48], [0.5, 0.79], [0.8, 1.02]];
  for (let t = 0; t < 3; t++) {
    for (let i = 0; i < 7; i++) {
      const a = 0.82 + i * 0.365, dy = 0.05 * ((i * 3 + t) % 4);
      const y = nivel[t], z0 = fz[t][0], z1 = fz[t][1];
      if (t === 0) caja(a + 0.05, a + 0.3, 0, y, z0 + 0.05, z1 - 0.05, 'liso', i % 3 === 1 ? 0x5b6663 : 0xc4c5c0);
      caja(a + 0.03, a + 0.32, y, y + 0.14, z0 + 0.03, z1 - 0.02, 'liso', 0x4c6a38);
      caja(a, a + 0.35, y + 0.14, y + 0.27 + dy, z0, z1, 'liso', flores[t][i]);
      caja(a + 0.07, a + 0.27, y + 0.27 + dy, y + 0.34 + dy, z0 + 0.05, z1 - 0.05, 'liso', flores[t][(i + 2) % 7]);
    }
  }

  // ---------- left side: roller shutter and three glazed bays ----------
  caja(0.25, 0.6, 2.4, H, 1.1, 5.0, 'liso', BLANCO);
  caja(0.25, 0.6, 0, 2.4, 1.6, 1.8, 'liso', BLANCO);
  caja(0.25, 0.6, 0, 2.4, 2.65, 2.82, 'liso', BLANCO);
  caja(0.25, 0.6, 0, 2.4, 3.65, 3.82, 'liso', BLANCO);
  caja(0.25, 0.6, 0, 2.4, 4.52, 5.0, 'liso', BLANCO);
  caja(0.32, 0.6, 0, 2.4, 1.1, 1.6, 'liso', BLANCO2);
  caja(0.2, 0.25, 2.4, 2.5, 0, 5.0, 'liso', 0xf0ede6);
  // shutter slats
  pano('izq', 0.35, 1.6, 0.05, 2.4, 0.24, 'metal', 0xcfcdc6);
  for (let i = 0; i < 16; i++) {
    const y = 0.08 + i * 0.145;
    caja(0.215, 0.25, y, y + 0.1, 0.35, 1.6, 'metal', 0xdedcd5);
  }
  caja(0.19, 0.25, 0, 2.4, 0.28, 0.35, 'liso', 0xf0ede6);
  caja(0.19, 0.25, 0, 2.4, 1.6, 1.67, 'liso', 0xf0ede6);
  const puertas = [[1.8, 2.65], [2.82, 3.65], [3.82, 4.52]];
  for (const [a, b] of puertas) {
    ventana('izq', a, b, 0.1, 2.38, 0.6, {vidrio: VID, marco: 0x55524c, nx: 1, ny: 1});
    caja(0.3, 0.6, 0, 0.1, a, b, 'concreto', ZOCALO);
  }
  // goods hanging in the last bay
  caja(0.48, 0.6, 1.0, 1.9, 3.94, 4.1, 'liso', 0xb9566a);
  caja(0.48, 0.6, 0.9, 1.8, 4.14, 4.28, 'liso', 0x7d95ab);
  caja(0.48, 0.6, 1.1, 1.95, 4.31, 4.43, 'liso', 0xd8cbb8);

  // ---------- back ----------
  ventana('fondo', 4.4, 5.1, 1.3, 2.2, 7.3, {vidrio: 0x3a4648, marco: 0xd8d5cd, nx: 2, saliente: 0.05});
  pano('der', 0, 2.95, 0, 0.22, 10, 'liso', ZOCALO);

  // ---------- teal sheet roof ----------
  caja(0, 10, H, E, -0.3, 2.95, 'metal', VERDE);
  caja(0, 2.9, H, E, 2.95, 5.0, 'metal', VERDE);
  for (let x = 0.05; x < 9.95; x += 0.33) caja(x, x + 0.08, E, E + 0.045, -0.3, 2.0, 'metal', VERDE2);
  for (let z = 2.15; z < 4.95; z += 0.33) caja(0, 1.0, E, E + 0.045, z, z + 0.08, 'metal', VERDE2);

  // ---------- clay tile hipped roof ----------
  const R1 = [3.6, R, 3.8], R2 = [6.0, R, 3.8];
  const tri = (a, b, c, col) => cuad(a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], b, c, 'liso', col);
  const A = [1, E, 2], B = [9.9, E, 2], C = [9.9, E, 3.0], D = [5.35, E, 7.3];
  const F = [4.15, E, 7.3], G = [2.9, E, 5.0], K = [1, E, 5.0];
  cuad(A, B, R2, R1, 'liso', TEJA);
  tri(A, K, R1, TEJA);
  tri(K, G, R1, TEJA);
  tri(G, F, R1, TEJA);
  cuad(F, D, R2, R1, 'liso', TEJA);
  tri(D, C, R2, TEJA);
  tri(C, B, R2, TEJA);

  // raised tile rows, front slope
  const dh = R - E;
  let n = 0;
  for (let x = 1.2; x < 9.75; x += 0.2) {
    const t = Math.min(1, (x - 1) / 2.6, (9.9 - x) / 3.9) * 0.98;
    const y1 = E + dh * t, z1 = 2 + 1.8 * t, w = 0.065, h = 0.055;
    const col = n % 5 === 2 ? TEJA3 : TEJA2;
    cuad([x - w, E, 2], [x, E + h, 2], [x, y1 + h, z1], [x - w, y1, z1], 'liso', col);
    cuad([x, E + h, 2], [x + w, E, 2], [x + w, y1, z1], [x, y1 + h, z1], 'liso', col);
    n++;
  }
  // raised tile rows, left slope
  for (let z = 2.2; z < 4.9; z += 0.2) {
    const t = Math.min(1, (z - 2) / 1.8, (5.0 - z) / 1.2) * 0.98;
    const y1 = E + dh * t, x1 = 1 + 2.6 * t, w = 0.065, h = 0.055;
    const col = n % 5 === 2 ? TEJA3 : TEJA2;
    cuad([1, E, z - w], [1, E + h, z], [x1, y1 + h, z], [x1, y1, z - w], 'liso', col);
    cuad([1, E + h, z], [1, E, z + w], [x1, y1, z + w], [x1, y1 + h, z], 'liso', col);
    n++;
  }
  // hip and ridge caps
  const lomo = (p, q) => {
    const dx = q[0] - p[0], dz = q[2] - p[2], L = Math.sqrt(dx * dx + dz * dz);
    const ox = -dz / L * 0.1, oz = dx / L * 0.1, h = 0.08;
    const s = 0.12 / L; // start slightly inside the eave
    const a = [p[0] + dx * s, p[1] + (q[1] - p[1]) * s, p[2] + dz * s];
    for (const k of [1, -1]) {
      cuad([a[0] + ox * k, a[1], a[2] + oz * k], [a[0], a[1] + h, a[2]],
           [q[0], q[1] + h, q[2]], [q[0] + ox * k, q[1], q[2] + oz * k], 'liso', TEJA2);
    }
  };
  lomo(A, R1);
  lomo(K, R1);
  lomo(F, R1);
  lomo(B, R2);
  lomo(C, R2);
  lomo(D, R2);
  caja(3.55, 6.05, R - 0.08, R + 0.08, 3.72, 3.88, 'liso', TEJA2);
}
