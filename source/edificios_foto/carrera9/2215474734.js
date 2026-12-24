export const medidas = { ancho: 4.0, fondo: 10.4, alto: 2.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2b4f9c, BLANCO = 0xc6c8cd, PUERTA = 0xa4aeb4, PUERTA_OSC = 0x8a959c;
  const REJA = 0xe2e3e2, LADR = 0xa9705a, CEM = 0x9a9287;

  // Vertical prism from four plan points [x, z]
  const prisma = (q, y0, y1, mat, col) => {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], mat, col);
    cuad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0, q[2][1]], [q[3][0], y0, q[3][1]], mat, col);
  };
  // Oblique facade line, from (1, 0.4) to (4, 0)
  const zf = x => 0.4 - 0.4 * (x - 1) / 3;
  const fr = (x0, x1, y0, y1, d0, d1, mat, col) =>
    prisma([[x0, zf(x0) + d0], [x1, zf(x1) + d0], [x1, zf(x1) + d1], [x0, zf(x0) + d1]], y0, y1, mat, col);

  // Yard floor
  prisma([[1, 0.4], [4, 0], [4, 4.4], [1, 4.4]], 0, 0.06, 'concreto', CEM);
  prisma([[0.1, 4.5], [4, 4.4], [4, 10.1], [0, 10.4]], 0, 0.06, 'concreto', CEM);

  // Front wall: rendered panel, lintel and right post
  fr(1.0, 2.75, 0, 2.88, 0, 0.18, 'liso', BLANCO);
  fr(2.75, 3.9, 2.66, 2.88, 0, 0.18, 'liso', AZUL);
  fr(3.9, 4.0, 0, 2.88, 0, 0.18, 'liso', AZUL);

  // Blue painted frame
  fr(1.0, 1.13, 0, 2.7, -0.025, 0.01, 'liso', AZUL);
  fr(2.55, 2.75, 0, 2.7, -0.025, 0.01, 'liso', AZUL);
  fr(3.9, 4.0, 0, 2.7, -0.025, 0.01, 'liso', AZUL);
  fr(1.0, 4.0, 2.68, 2.9, -0.035, 0.19, 'liso', AZUL);
  // Worn cement at the base
  fr(1.13, 2.55, 0, 0.09, -0.015, 0.01, 'concreto', 0xa7a39b);

  // Narrow barred window
  const wx0 = 2.17, wx1 = 2.47, wy0 = 0.36, wy1 = 1.72;
  fr(wx0 - 0.02, wx1 + 0.02, wy0 - 0.02, wy1 + 0.02, -0.04, 0.02, 'liso', 0xd4d5d6);
  ventana('frente', wx0, wx1, wy0, wy1, zf(wx1) - 0.03,
    {vidrio: 0x59656e, marco: REJA, grosor: 0.035, saliente: 0.03, nx: 2, ny: 4});
  for (let i = 0; i < 5; i++) {
    const x = wx0 + 0.005 + i * (wx1 - wx0 - 0.025) / 4;
    fr(x, x + 0.015, wy0, wy1, -0.115, -0.1, 'metal', REJA);
  }
  for (let j = 0; j < 8; j++) {
    const y = wy0 + j * (wy1 - wy0 - 0.02) / 7;
    fr(wx0, wx1, y, y + 0.018, -0.112, -0.098, 'metal', REJA);
  }
  for (const y of [wy0, wy1 - 0.025]) {
    fr(wx0, wx0 + 0.02, y, y + 0.025, -0.11, 0.01, 'metal', REJA);
    fr(wx1 - 0.02, wx1, y, y + 0.025, -0.11, 0.01, 'metal', REJA);
  }
  // Small canopy and sill
  fr(wx0 - 0.05, wx1 + 0.05, 1.75, 1.8, -0.2, 0.01, 'liso', 0x7185ae);
  fr(wx0 - 0.03, wx1 + 0.03, 0.3, 0.35, -0.12, 0.01, 'concreto', 0xb8b7b3);

  // Double metal gate, recessed within the frame
  fr(2.75, 3.9, 0, 0.1, -0.03, 0.18, 'concreto', 0x99958d);
  fr(2.75, 3.9, 0.1, 2.66, 0.08, 0.14, 'metal', PUERTA);
  fr(2.75, 2.785, 0.1, 2.66, 0.03, 0.09, 'metal', PUERTA);
  fr(3.865, 3.9, 0.1, 2.66, 0.03, 0.09, 'metal', PUERTA);
  fr(3.3, 3.35, 0.1, 2.66, 0.04, 0.09, 'metal', PUERTA);
  fr(2.75, 3.9, 2.18, 2.24, 0.04, 0.09, 'metal', PUERTA);
  fr(2.75, 3.9, 2.62, 2.66, 0.03, 0.09, 'metal', PUERTA);

  for (const [a, b] of [[2.79, 3.3], [3.35, 3.86]]) {
    const m = (a + b) / 2;
    // Glazed transom
    ventana('frente', a, b, 2.24, 2.62, zf(m) + 0.045,
      {vidrio: 0x4c5a58, marco: PUERTA, grosor: 0.03, saliente: 0.02});
    // Wrought scrollwork: a central half ring and two side curves
    const arco = (cx, cy, r, t0, t1) => {
      const n = 8, g = 0.016;
      for (let k = 0; k < n; k++) {
        const u = t0 + (t1 - t0) * k / n, v = t0 + (t1 - t0) * (k + 1) / n;
        const P = (t, q) => {
          const x = cx + q * Math.cos(t);
          return [x, cy + q * Math.sin(t), zf(x) + 0.02];
        };
        cuad(P(u, r), P(v, r), P(v, r - g), P(u, r - g), 'metal', REJA);
      }
    };
    arco(m, 2.6, 0.16, Math.PI, 2 * Math.PI);
    arco(a + 0.02, 2.26, 0.17, 0, Math.PI / 2);
    arco(b - 0.02, 2.26, 0.17, Math.PI / 2, Math.PI);
    fr(m - 0.008, m + 0.008, 2.24, 2.62, 0.01, 0.05, 'metal', REJA);

    // Raised panels: two columns by three rows
    const w = b - a;
    for (let c = 0; c < 2; c++) {
      const x0 = a + 0.06 + c * (w / 2 - 0.01), x1 = x0 + w / 2 - 0.11;
      for (const [y0, y1] of [[0.25, 0.86], [1.0, 1.24], [1.38, 2.04]]) {
        fr(x0, x1, y0, y1, 0.065, 0.085, 'metal', PUERTA_OSC);
        fr(x0 + 0.025, x1 - 0.025, y0 + 0.03, y1 - 0.03, 0.05, 0.07, 'metal', 0xb0b9be);
      }
    }
  }
  // Handle and lock
  fr(3.21, 3.29, 1.1, 1.13, 0.02, 0.085, 'metal', 0x55595c);
  fr(3.24, 3.285, 1.28, 1.34, 0.05, 0.085, 'metal', 0x55595c);

  // Perimeter party walls following the lot outline
  const H = 2.6;
  prisma([[1.0, 0.58], [1.15, 0.56], [1.15, 4.55], [1.0, 4.4]], 0, H, 'ladrillo', LADR);
  prisma([[0.1, 4.5], [1.0, 4.4], [1.15, 4.55], [0.1, 4.65]], 0, H, 'ladrillo', LADR);
  prisma([[0.1, 4.5], [0.25, 4.5], [0.15, 10.38], [0.0, 10.4]], 0, H, 'ladrillo', LADR);
  prisma([[3.85, 0.2], [4.0, 0.18], [4.0, 10.1], [3.85, 10.1]], 0, H, 'ladrillo', LADR);
  prisma([[0.0, 10.25], [4.0, 9.95], [4.0, 10.1], [0.0, 10.4]], 0, H, 'ladrillo', LADR);
  // Concrete tie columns on the visible sides
  prisma([[0.99, 2.3], [1.17, 2.3], [1.17, 2.5], [0.99, 2.5]], 0, H + 0.02, 'concreto', CEM);
  prisma([[3.83, 5.0], [4.0, 5.0], [4.0, 5.2], [3.83, 5.2]], 0, H + 0.02, 'concreto', CEM);

  // Low rear shed (inferred), hidden behind the front wall
  caja(0.2, 3.87, 0, 2.32, 7.4, 9.98, 'ladrillo', 0xa67360);
  pano('frente', 0.2, 3.87, 2.32, 2.53, 7.4, 'ladrillo', 0xa67360);
  inclinado(0.17, 3.87, 2.55, 7.15, 2.33, 10.0, 'metal', 0x9b9d9b);
  for (let i = 0; i < 13; i++) {
    const x = 0.25 + i * 0.285;
    inclinado(x, x + 0.07, 2.575, 7.15, 2.355, 10.0, 'metal', 0x858885);
  }
  caja(0.7, 1.55, 0.05, 2.1, 7.36, 7.42, 'metal', 0x77827f);
  ventana('frente', 2.2, 3.3, 1.0, 2.0, 7.4, {vidrio: 0x53616a, marco: 0xd0d0cc, nx: 2, ny: 1});
}
