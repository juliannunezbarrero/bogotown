export const medidas = { ancho: 4, fondo: 20, alto: 3.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x4f7f4b, VERDE_OSC = 0x3b6540, JUNTA = 0x416d40;
  const AZUL = 0x4c6f9c, AMAR = 0xd3a448, BLANCO = 0xdfe3d8, NEGRO = 0x26302c, CREMA = 0xd9d2a4;

  // --- Street wall, painted green, with its coping ---
  caja(0, 4, 0, 2.5, 0, 0.25, 'ladrillo', VERDE);
  caja(0, 4, 2.5, 2.65, -0.06, 0.3, 'concreto', VERDE_OSC);
  caja(0, 4, 0, 0.12, -0.03, 0.02, 'concreto', 0x5c6a55);

  // Block courses and staggered joints
  for (let r = 1; r < 12; r++) {
    const y = 0.12 + r * 0.2;
    pano('frente', 0, 4, y - 0.007, y + 0.007, -0.005, 'liso', JUNTA);
  }
  for (let r = 0; r < 12; r++) {
    const y = 0.12 + r * 0.2;
    for (let i = 0; i < 10; i++) {
      const x = 0.1 + i * 0.4 + (r % 2) * 0.2;
      if (x < 3.95) pano('frente', x - 0.006, x + 0.006, y, Math.min(y + 0.2, 2.5), -0.005, 'liso', JUNTA);
    }
  }

  // --- Mural ---
  const trazo = (x0, y0, x1, y1, w, col, z) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  const forma = (a, b, c, d, col, z) =>
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);

  // Blue fills in the upper part of the letters
  forma([0.12, 2.3], [0.72, 2.35], [0.62, 1.55], [0.2, 1.4], AZUL, -0.012);
  forma([0.85, 2.2], [1.4, 2.38], [1.42, 1.65], [0.9, 1.5], AZUL, -0.012);
  forma([1.5, 2.3], [2.05, 2.38], [1.95, 1.75], [1.55, 1.45], AZUL, -0.012);
  forma([2.2, 2.2], [2.65, 2.0], [2.6, 1.6], [2.25, 1.55], 0x5b9172, -0.012);

  const letras = [
    [0.15, 2.3, 0.3, 1.35], [0.3, 1.35, 0.68, 1.6], [0.7, 2.3, 0.55, 0.95],
    [0.55, 0.95, 0.2, 0.7], [0.88, 2.15, 1.35, 2.35], [0.88, 2.15, 0.95, 1.5],
    [0.95, 1.5, 1.4, 1.7], [1.4, 2.3, 1.38, 1.05], [1.38, 1.05, 0.85, 0.75],
    [1.55, 2.32, 2.05, 2.3], [2.05, 2.3, 1.65, 1.55], [1.65, 1.55, 2.2, 1.35],
    [2.2, 1.35, 1.9, 0.85], [1.9, 0.85, 2.15, 0.5], [2.2, 2.25, 2.25, 1.5],
    [2.2, 2.2, 2.65, 1.98], [2.65, 1.98, 2.3, 1.8], [2.3, 1.75, 2.75, 1.45],
    [2.75, 1.45, 2.45, 1.05], [0.85, 0.75, 1.25, 0.35], [0.2, 0.7, 0.5, 0.3]
  ];
  for (const s of letras) {
    trazo(s[0], s[1], s[2], s[3], 0.15, NEGRO, -0.018);
    trazo(s[0], s[1], s[2], s[3], 0.12, BLANCO, -0.023);
    trazo(s[0] + 0.012, s[1], s[2] + 0.012, s[3], 0.075, AMAR, -0.028);
  }
  // Pale blue drops and small dark tags
  const gotas = [[0.4, 1.95], [0.5, 1.72], [1.12, 1.95], [1.2, 1.78], [1.75, 2.08], [2.4, 1.95]];
  for (const g of gotas)
    forma([g[0], g[1] + 0.07], [g[0] + 0.04, g[1]], [g[0], g[1] - 0.05], [g[0] - 0.04, g[1]], 0x9cc5d6, -0.032);
  pano('frente', 1.08, 1.24, 2.05, 2.22, -0.034, 'liso', 0x24424a);
  pano('frente', 2.42, 2.56, 1.2, 1.36, -0.034, 'liso', 0x24424a);

  // Cream animal character at the right, with speech bubble
  const figura = (e, col, z) => {
    forma([3.16 - e, 1.65], [3.42 + e, 1.65], [3.52 + e, 0.85], [3.1 - e, 0.85], col, z);
    forma([3.1 - e, 0.9], [3.3 + e, 0.9], [3.28 + e, 0.35 - e], [3.08 - e, 0.35 - e], col, z);
    forma([3.32 - e, 0.9], [3.52 + e, 0.9], [3.58 + e, 0.38 - e], [3.34 - e, 0.38 - e], col, z);
    forma([3.17 - e, 2.02 + e], [3.4 + e, 2.02 + e], [3.4 + e, 1.6], [3.19 - e, 1.6], col, z);
    forma([3.36, 1.94 + e], [3.62 + e, 1.86 + e], [3.62 + e, 1.76 - e], [3.36, 1.73 - e], col, z);
    forma([3.17 - e, 2.0], [3.19 - e, 2.18 + e], [3.24 + e, 2.18 + e], [3.27 + e, 2.0], col, z);
    forma([3.3 - e, 2.0], [3.34 - e, 2.18 + e], [3.38 + e, 2.18 + e], [3.4 + e, 2.0], col, z);
    trazo(3.18, 1.55, 3.04, 1.12, 0.11 + 2 * e, col, z);
  };
  figura(0.02, NEGRO, -0.014);
  figura(0, CREMA, -0.02);
  pano('frente', 3.31, 3.35, 1.88, 1.92, -0.026, 'liso', NEGRO);
  pano('frente', 3.58, 3.63, 1.81, 1.86, -0.026, 'liso', NEGRO);
  pano('frente', 2.97, 3.1, 0.98, 1.16, -0.026, 'liso', 0x7a4035);
  forma([3.62, 2.2], [3.72, 2.36], [3.92, 2.3], [3.9, 2.08], BLANCO, -0.02);
  forma([3.62, 2.2], [3.9, 2.08], [3.74, 2.06], [3.6, 1.98], BLANCO, -0.021);
  trazo(3.71, 2.23, 3.86, 2.2, 0.025, NEGRO, -0.026);
  trazo(3.71, 2.17, 3.83, 2.15, 0.025, NEGRO, -0.026);
  // Small pasted posters and dark tags
  pano('frente', 3.72, 3.88, 0.9, 1.25, -0.014, 'liso', 0xb9c3ae);
  pano('frente', 3.75, 3.85, 1.0, 1.15, -0.02, 'liso', 0x59705c);
  pano('frente', 3.7, 3.86, 1.45, 1.7, -0.014, 'liso', 0x365442);

  // --- Low shed behind the wall ---
  const MURO = 0xb5b3a8;
  caja(0, 4, 0, 2.9, 0.25, 20, 'concreto', MURO);
  pano('frente', 0, 4, 2.9, 3.17, 0.25, 'concreto', MURO);
  // Clerestory between the coping and the eave
  for (let i = 0; i < 3; i++) {
    const a = 0.12 + i * 1.27;
    ventana('frente', a, a + 1.2, 2.68, 3.11, 0.25,
      {vidrio: 0x59666b, marco: 0xc9cac4, grosor: 0.05, saliente: 0.04, nx: 3, ny: 1});
  }
  // Side gables follow the roof
  for (const x of [0, 4])
    cuad([x, 2.9, 0.25], [x, 3.15, 0.25], [x, 3.68, 8], [x, 2.9, 20], 'concreto', MURO);

  // Corrugated roof in weathered sheets
  const alturaT = z => z <= 8 ? 3.15 + (z - 0.25) * 0.53 / 7.75 : 3.68 - (z - 8) * 0.78 / 12;
  const cortes = [0.1, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20];
  const grises = [0x9b9b95, 0x8b8c88, 0xa5a49c, 0x92908a, 0x85857f];
  for (let k = 0; k < cortes.length - 1; k++) {
    const z0 = cortes[k], z1 = cortes[k + 1], y0 = alturaT(z0), y1 = alturaT(z1);
    for (let i = 0; i < 32; i++) {
      const x0 = i * 0.125, x1 = x0 + 0.125;
      const h0 = i % 2 ? 0.07 : 0.01, h1 = i % 2 ? 0.01 : 0.07;
      const hoja = Math.floor(i / 8);
      const col = (hoja * 3 + k * 2) % 11 === 5 ? 0x8a6f5b : grises[(hoja * 2 + k * 3) % 5];
      cuad([x0, y0 + h0, z0], [x1, y0 + h1, z0], [x1, y1 + h1, z1], [x0, y1 + h0, z1], 'metal', col);
    }
  }
  // Ridge cap
  inclinado(0, 4, 3.735, 7.8, 3.765, 8, 'metal', 0x777873);
  inclinado(0, 4, 3.765, 8, 3.735, 8.2, 'metal', 0x777873);
  // Loose bricks holding down the sheets
  const pesos = [[0.7, 3], [2.3, 3.4], [3.3, 5], [1.4, 11], [2.9, 13]];
  for (const q of pesos) {
    const y = alturaT(q[1]);
    caja(q[0], q[0] + 0.24, y - 0.04, y + 0.13, q[1], q[1] + 0.13, 'ladrillo', 0x9a6048);
  }

  // --- Rear facade ---
  // Kept flush with the lot limit: slim door leaf and window glass
  const zf = 20;
  pano('fondo', 0.5, 1.4, 0, 2.1, zf, 'metal', 0x59645f);
  pano('fondo', 2.1, 3.4, 1.0, 2.1, zf, 'vidrio', 0x59666b);
}
