export const medidas = { ancho: 5.1, fondo: 6.9, alto: 4.32 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1c20, NEGRO2 = 0x252428, PORTON = 0x19191d, GRIS = 0x3b3d42;
  const K = 0.18; // oblique street line: z = K * x

  // Prism parallel to the oblique facade; d0/d1 are depths behind the lot line
  function prisma(x0, x1, y0, y1, d0, d1, mat, col) {
    const p = (x, y, d) => [x, y, K * x + d];
    cuad(p(x0, y0, d0), p(x1, y0, d0), p(x1, y1, d0), p(x0, y1, d0), mat, col);
    cuad(p(x1, y0, d1), p(x0, y0, d1), p(x0, y1, d1), p(x1, y1, d1), mat, col);
    cuad(p(x0, y0, d1), p(x0, y0, d0), p(x0, y1, d0), p(x0, y1, d1), mat, col);
    cuad(p(x1, y0, d0), p(x1, y0, d1), p(x1, y1, d1), p(x1, y1, d0), mat, col);
    cuad(p(x0, y1, d0), p(x1, y1, d0), p(x1, y1, d1), p(x0, y1, d1), mat, col);
    cuad(p(x0, y0, d0), p(x0, y0, d1), p(x1, y0, d1), p(x1, y0, d0), mat, col);
  }

  // Main volume and perimeter parapets
  prisma(0.02, 4.98, 0, 3.0, 0.45, 5.94, 'concreto', NEGRO2);
  prisma(0.02, 0.17, 3.0, 3.2, 0.45, 5.94, 'concreto', NEGRO);
  prisma(4.83, 4.98, 3.0, 3.2, 0.45, 5.94, 'concreto', NEGRO);
  prisma(0.17, 4.83, 3.0, 3.2, 5.8, 5.94, 'concreto', NEGRO);

  // Left masonry wall with its thicker lower half and ledge
  prisma(0.02, 2.1, 0, 3.3, 0.09, 0.6, 'concreto', NEGRO);
  prisma(0.14, 1.9, 0, 1.42, 0.04, 0.1, 'concreto', NEGRO2);
  prisma(0.12, 1.92, 1.42, 1.5, 0.01, 0.1, 'concreto', 0x302f33);
  prisma(0.02, 2.1, 3.3, 3.34, 0.07, 0.62, 'concreto', 0x303034);

  // Recessed steel gate
  const g0 = 2.1, g1 = 4.98;
  prisma(g0, g1, 0, 2.38, 0.24, 0.46, 'metal', PORTON);
  prisma(g0, g0 + 0.1, 0, 2.86, 0.15, 0.46, 'metal', NEGRO2);
  prisma(g1 - 0.1, g1, 0, 2.86, 0.15, 0.46, 'metal', NEGRO2);
  prisma(g0 + 0.1, g1 - 0.1, 2.3, 2.4, 0.16, 0.26, 'metal', NEGRO2);
  prisma(g0 + 0.1, g1 - 0.1, 1.94, 2.0, 0.19, 0.26, 'metal', NEGRO2);
  prisma(g0 + 0.1, g1 - 0.1, 0.05, 0.15, 0.19, 0.26, 'metal', NEGRO2);
  for (let i = 0; i < 19; i++) {
    const x = g0 + 0.18 + i * 0.137;
    prisma(x, x + 0.04, 0.15, 1.94, 0.2, 0.25, 'metal', 0x222226);
  }
  // Leaf joint, handle and lock
  prisma(3.5, 3.57, 0.1, 2.35, 0.17, 0.25, 'metal', 0x2b2b30);
  prisma(3.65, 3.92, 1.16, 1.21, 0.15, 0.21, 'metal', 0x9a9a98);
  prisma(3.63, 3.7, 1.02, 1.12, 0.17, 0.21, 'metal', 0x55555a);

  // Barred transom, with warm-toned panes behind the bars
  const n = 5, w = (g1 - g0 - 0.2) / n;
  for (let i = 0; i < n; i++) {
    const a = g0 + 0.1 + i * w;
    ventana('frente', a, a + w, 2.39, 2.87, K * a + 0.38,
      { vidrio: 0x8f7a58, marco: 0x2a2a2d, grosor: 0.03, saliente: 0.03 });
  }
  for (let i = 0; i < 23; i++) {
    const x = g0 + 0.15 + i * 0.115;
    prisma(x, x + 0.025, 2.38, 2.88, 0.17, 0.2, 'metal', 0x202024);
  }
  // Grey steel lintel
  prisma(g0, g1, 2.86, 3.12, 0.12, 0.5, 'metal', GRIS);
  prisma(g0, g1, 3.12, 3.16, 0.1, 0.52, 'metal', 0x4b4d52);

  // Coiled barbed wire standing on the lintel
  for (let i = 0; i < 9; i++) {
    const cx = g0 + 0.3 + i * 0.3, r = 0.13, t = 0.012, m = 8;
    for (let j = 0; j < m; j++) {
      const a = j * 2 * Math.PI / m, b = (j + 1) * 2 * Math.PI / m;
      const q = (ang, rr) => [cx + rr * Math.cos(ang), 3.28 + rr * Math.sin(ang), K * cx + 0.3 + 0.08 * Math.cos(ang)];
      cuad(q(a, r - t), q(b, r - t), q(b, r + t), q(a, r + t), 'metal', 0x8b8c8c);
    }
  }

  // Quilted translucent barrel vault behind the gate
  const CX = 2.5, R = 2.2, H = 1.25, Y = 3.0, Z0 = 2.3, Z1 = 5.9;
  const S = 14, B = 6, L = (Z1 - Z0) / B;
  const arco = (j, s, z) => {
    const a = Math.PI * (1 - j / S);
    return [CX + R * s * Math.cos(a), Y + H * s * Math.sin(a), z];
  };
  for (let b = 0; b < B; b++) {
    const za = Z0 + b * L, zm = za + L / 2, zb = za + L;
    for (let j = 0; j < S; j++) {
      const col = (j + b) % 2 ? 0xb4b6b2 : 0xc3c5c0;
      cuad(arco(j, 1, za), arco(j + 1, 1, za), arco(j + 1, 1.035, zm), arco(j, 1.035, zm), 'liso', col);
      cuad(arco(j, 1.035, zm), arco(j + 1, 1.035, zm), arco(j + 1, 1, zb), arco(j, 1, zb), 'liso', col);
    }
  }
  // Steel ribs between the panels
  for (let b = 0; b <= B; b++) {
    const z = Z0 + b * L;
    const za = Math.max(Z0, z - 0.03), zb = Math.min(Z1, z + 0.03);
    for (let j = 0; j < S; j++) {
      cuad(arco(j, 1.015, za), arco(j + 1, 1.015, za), arco(j + 1, 1.015, zb), arco(j, 1.015, zb), 'metal', 0x65676a);
    }
  }
  // Glazed front gable and closed rear gable
  for (let j = 0; j < S; j++) {
    const p = arco(j, 1, Z0 + 0.02), q = arco(j + 1, 1, Z0 + 0.02);
    cuad([p[0], Y, p[2]], [q[0], Y, q[2]], q, p, 'vidrio', 0x77756a);
    const u = arco(j, 1, Z1), v = arco(j + 1, 1, Z1);
    cuad([v[0], Y, Z1], [u[0], Y, Z1], u, v, 'liso', 0x8d8f8c);
    // Arched edge frame
    cuad(arco(j, 0.94, Z0), arco(j + 1, 0.94, Z0), arco(j + 1, 1.015, Z0), arco(j, 1.015, Z0), 'metal', 0x4a4a4a);
  }
  ventana('frente', 1.6, 3.4, 3.02, 4.0, Z0,
    { vidrio: 0x77756a, marco: 0x4a4a4a, grosor: 0.05, saliente: 0.04, nx: 3, ny: 2 });
  // Radial lattice of the gable
  for (let j = 2; j < S - 1; j += 2) {
    const e = arco(j, 0.97, Z0 - 0.01), a = Math.PI * (1 - j / S);
    const dx = 0.02 * Math.sin(a), dy = 0.02 * Math.abs(Math.cos(a));
    const s = Math.cos(a) >= 0 ? -1 : 1;
    cuad([CX - dx, Y + 0.02 - s * dy, Z0 - 0.01], [CX + dx, Y + 0.02 + s * dy, Z0 - 0.01],
      [e[0] + dx, e[1] + s * dy, e[2]], [e[0] - dx, e[1] - s * dy, e[2]], 'metal', 0x4a4a4a);
  }
  // Base beams carrying the vault
  caja(0.24, 0.36, 2.98, 3.1, Z0, Z1, 'metal', 0x4a4a4a);
  caja(4.64, 4.76, 2.98, 3.1, Z0, Z1, 'metal', 0x4a4a4a);
  caja(0.3, 4.7, 2.98, 3.06, Z0 - 0.03, Z0 + 0.05, 'metal', 0x4a4a4a);
}
