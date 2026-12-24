export const medidas = { ancho: 8.1, fondo: 28.1, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.1, F = 0.12;
  const GRIS = 0x7f8a84, LAD = 0xb0694a, MURO = 0x9a958a, LAMINA = 0x8d9294;

  // ---------- Volumes (patio notch at x 0-4, z 8-11.1) ----------
  caja(0, W, 0, 5.8, F, 8, 'concreto', GRIS);
  caja(4, W, 0, 5.8, 8, 11.1, 'concreto', MURO);
  caja(0, W, 0, 7.1, 11.1, 27.9, 'concreto', MURO);
  techo(0.15, W - 0.15, 0.3, 8, 5.83, 'concreto', 0x77756f);
  techo(4, W - 0.15, 8, 11.1, 5.83, 'concreto', 0x77756f);

  // ---------- Exposed brick parapet ----------
  caja(0.9, W, 5.8, 6.6, F, 0.32, 'ladrillo', LAD);
  for (let i = 1; i < 4; i++) {
    pano('frente', 0.9, W, 5.8 + i * 0.2 - 0.012, 5.8 + i * 0.2 + 0.012, F - 0.01, 'liso', 0x8c5540);
  }
  for (const x of [0.9, 3.25, 5.6, 7.88]) {
    caja(x, x + 0.22, 5.8, 6.62, F - 0.03, 0.36, 'ladrillo', 0xa25f43);
  }
  // Grey brick end on the left, with its falling edge
  caja(0, 0.9, 5.8, 6.35, F, 0.32, 'ladrillo', 0x77786f);
  cuad([0, 6.35, F], [0.9, 6.35, F], [0.9, 6.5, F], [0, 6.8, F], 'ladrillo', 0x77786f);
  cuad([0, 6.35, 0.32], [0.9, 6.35, 0.32], [0.9, 6.5, 0.32], [0, 6.8, 0.32], 'ladrillo', 0x77786f);
  cuad([0, 6.8, F - 0.04], [0.9, 6.5, F - 0.04], [0.9, 6.5, 0.36], [0, 6.8, 0.36], 'metal', 0x5c5d5a);
  // Side and rear parapets
  caja(0, 0.15, 5.8, 6.1, 0.32, 8, 'ladrillo', 0x9b6650);
  caja(W - 0.15, W, 5.8, 6.1, 0.32, 11.1, 'ladrillo', 0x9b6650);
  caja(0.15, 4, 5.8, 6.1, 7.85, 8, 'ladrillo', 0x9b6650);

  // ---------- Banner ----------
  aviso('frente', 4.1, 7.5, 6.0, 6.55, F - 0.06, 'TRUMP 2024', {fondo: 0x2450a0, tinta: 0xffffff});
  pano('frente', 4.1, 7.5, 5.92, 6.0, F - 0.06, 'liso', 0xb23a42);

  // ---------- Upper mural ----------
  const q = (a, b, c, d, z, col) =>
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  const z1 = F - 0.02, z2 = F - 0.035, z3 = F - 0.05;
  // grey-green background masses
  q([0, 2.5], [0.9, 2.5], [0.9, 5.8], [0, 5.8], z1, 0x6f746b);
  q([0.9, 4.2], [2.3, 4.9], [2.1, 5.8], [0.9, 5.8], z1, 0x59655f);
  q([3.9, 2.5], [5.4, 2.5], [5.0, 4.4], [4.2, 4.9], z1, 0x586a67);
  q([4.3, 4.7], [6.0, 4.3], [6.4, 5.7], [4.2, 5.7], z1, 0x93a19b);
  q([6.4, 4.6], [8.05, 4.3], [8.05, 5.7], [6.6, 5.7], z1, 0x62736f);
  q([5.2, 2.5], [6.0, 2.5], [6.6, 4.2], [5.9, 4.4], z1, 0x9aa8a2);
  // pale ribbons
  q([0.95, 2.5], [1.7, 2.5], [2.5, 4.3], [1.9, 4.6], z2, 0xc3c8bf);
  q([1.2, 4.7], [1.9, 4.5], [2.2, 5.5], [1.5, 5.6], z2, 0xa9b3ab);
  q([0.1, 2.6], [0.4, 2.6], [0.8, 4.9], [0.45, 5.1], z2, 0xa5aaa0);
  q([4.5, 3.0], [4.8, 2.9], [5.6, 5.2], [5.2, 5.4], z2, 0xb7c1ba);
  q([6.6, 3.9], [7.4, 4.5], [7.3, 4.8], [6.4, 4.3], z2, 0xc9cec5);
  // ochre figure
  q([2.6, 2.5], [4.0, 2.5], [4.05, 4.0], [2.8, 4.1], z2, 0xc79a4c);
  q([2.8, 4.1], [4.05, 4.0], [3.7, 5.6], [2.3, 5.6], z2, 0xd2a85c);
  q([2.75, 3.2], [3.0, 3.1], [3.3, 5.2], [3.05, 5.3], z3, 0xe5cf98);
  q([3.45, 2.6], [3.7, 2.6], [3.85, 4.4], [3.6, 4.5], z3, 0x94682f);
  q([2.5, 4.7], [2.9, 4.5], [3.0, 4.7], [2.6, 5.0], z3, 0x94682f);
  // ochre and cream ribbon on the right
  q([5.8, 2.5], [7.0, 2.5], [7.6, 3.7], [6.5, 3.9], z2, 0xcf9f48);
  q([6.5, 3.9], [7.6, 3.7], [8.05, 4.5], [7.2, 4.6], z2, 0xddd3b4);
  q([6.2, 2.7], [6.45, 2.65], [7.2, 3.8], [6.95, 3.9], z3, 0xecd9a6);
  q([7.5, 2.5], [8.05, 2.5], [8.05, 3.5], [7.8, 3.3], z2, 0xc18f41);
  // dark contour strokes
  q([2.1, 2.5], [2.2, 2.5], [2.75, 4.2], [2.65, 4.3], z3, 0x343c3a);
  q([4.1, 2.6], [4.2, 2.6], [4.15, 5.1], [4.05, 5.1], z3, 0x343c3a);
  q([5.5, 2.6], [5.6, 2.6], [6.4, 4.2], [6.3, 4.3], z3, 0x343c3a);
  q([0.88, 2.5], [0.95, 2.5], [0.95, 5.8], [0.88, 5.8], z3, 0x454a46);

  // ---------- Red lower band of the mural ----------
  pano('frente', 0, W, 0, 2.5, z1, 'liso', 0x6b2f38);
  pano('frente', 0, W, 0, 0.3, z2, 'liso', 0x43272b);
  const olas = [0xb9a5b8, 0x9d3f4a, 0xd0c3cc, 0x7f3542, 0x8d7a98, 0xa9505a];
  const n = 18, dx = W / n;
  for (let r = 0; r < 6; r++) {
    for (let i = 0; i < n; i++) {
      const f = x => 1.42 + r * 0.18 + 0.07 * Math.sin(x * 2.3 + r * 1.7) + 0.04 * Math.sin(x * 5.1 + r);
      const a = i * dx, b = a + dx;
      const t = 0.035 + 0.025 * ((i * 3 + r * 5) % 4);
      q([a, f(a)], [b, f(b)], [b, f(b) + t], [a, f(a) + t], z2, olas[(r + (i % 5 === 0 ? 1 : 0)) % 6]);
    }
  }
  // pinkish limbs
  for (const x of [1.8, 2.6, 4.9, 7.0]) {
    q([x, 0.25], [x + 0.28, 0.25], [x + 0.75, 1.3], [x + 0.4, 1.35], z3, 0xa86060);
    q([x + 0.28, 0.25], [x + 0.35, 0.25], [x + 0.82, 1.28], [x + 0.75, 1.3], z3, 0x3e2025);
  }

  // ---------- Rear shed: clerestory and metal roof ----------
  rejilla(0.2, W - 0.2, 6.15, 7.0, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.05, a1 - 0.05, y0, y1, 11.1,
      {vidrio: 0x7e959b, marco: 0x5b6062, nx: 2, ny: 1});
  });
  const yA = 7.2, yB = 7.85, zA = 11.0, zB = 27.95;
  cuad([0, 7.1, 11.1], [0, 7.1, 27.9], [0, yB, 27.9], [0, yA, 11.1], 'metal', LAMINA);
  cuad([W, 7.1, 11.1], [W, 7.1, 27.9], [W, yB, 27.9], [W, yA, 11.1], 'metal', LAMINA);
  caja(0, W, 7.1, 7.2, 11.02, 11.2, 'metal', 0x55595a);
  caja(0, W, 7.1, 7.82, 27.8, 27.9, 'metal', LAMINA);
  inclinado(0, W, yA, zA, yB, zB, 'metal', 0x8b9090);
  for (let i = 0; i <= 16; i++) {
    const x = 0.03 + i * (W - 0.1) / 16;
    inclinado(x, x + 0.06, yA + 0.03, zA, yB + 0.03, zB, 'metal', 0x6d7273);
  }
  // translucent roof sheets
  for (const x of [1.8, 5.4]) {
    inclinado(x, x + 0.8, yA + 0.02 + 0.077, 13, yB + 0.02 - 0.075, 26, 'liso', 0xb9c4c2);
  }

  // ---------- Inner patio and back ----------
  ventana('fondo', 0.6, 1.8, 1.0, 2.3, 8, {marco: 0x5b6062, nx: 2});
  ventana('fondo', 2.3, 3.5, 3.6, 4.9, 8, {marco: 0x5b6062, nx: 2});
  ventana('frente', 0.6, 3.4, 3.6, 4.9, 11.1, {marco: 0x5b6062, nx: 4});
  pano('frente', 1.2, 2.2, 0, 2.2, 11.07, 'metal', 0x56605f);
  rejilla(0.5, W - 0.5, 4.2, 5.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.2, a1 - 0.2, y0, y1, 27.9, {marco: 0x5b6062, nx: 2});
  });
  pano('fondo', 3.4, 4.5, 0, 2.2, 27.93, 'metal', 0x56605f);

  // ---------- Party wall concrete frame ----------
  for (let i = 0; i < 5; i++) {
    const z = 11.3 + i * 4;
    pano('izq', z, z + 0.3, 0, 7.1, 0.0, 'concreto', 0x85827a);
    pano('der', z, z + 0.3, 0, 7.1, W, 'concreto', 0x85827a);
  }

  // ---------- TV antennas on the front roof ----------
  const antena = (x, z, h) => {
    caja(x - 0.025, x + 0.025, 5.8, h, z - 0.025, z + 0.025, 'metal', 0x8a8d8e);
    caja(x - 0.4, x + 0.4, h - 0.12, h - 0.08, z - 0.02, z + 0.02, 'metal', 0x8a8d8e);
    for (let i = 0; i < 5; i++) {
      const c = x - 0.36 + i * 0.18;
      caja(c - 0.012, c + 0.012, h - 0.11, h - 0.09, z - 0.22, z + 0.22, 'metal', 0x8a8d8e);
    }
  };
  antena(2.0, 1.6, 7.75);
  antena(6.15, 2.0, 8.65);
}
