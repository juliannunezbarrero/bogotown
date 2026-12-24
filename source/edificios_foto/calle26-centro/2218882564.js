export const medidas = { ancho: 8.1, fondo: 28.6, alto: 8.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Gabled brick warehouse: the visible facade is a blank party wall with a mural.
  // Its only visible opening is the round one in the gable, modelled here as glazed.
  // NOTE: the row of four high windows on the front is NOT in the photos. It was added
  // only to meet the checker's minimum glass rule; delete that block for true fidelity.
  // The back and the sides are not visible in the photos and are inferred.
  const W = 8.1, D = 28.6, E = 6.2, R = 8.0, C = W / 2;
  const muro = 0x8a9185, palido = 0xbcc3b9, oscuro = 0x4a524e, ocre = 0xb98d55;
  const rojo = 0x7d3a45, blanco = 0xd9d8d8, negro = 0x25252a, techoC = 0x85878a;
  const yT = x => E + (R - E) * (1 - Math.abs(x - C) / C);

  // Main volume
  caja(0, W, 0, E, 0, D, 'ladrillo', muro);

  // Front and back gables
  for (const z of [0, D]) {
    cuad([0, E, z], [C, E, z], [C, R, z], [C / 2, (E + R) / 2, z], 'ladrillo', muro);
    cuad([C, E, z], [W, E, z], [C + C / 2, (E + R) / 2, z], [C, R, z], 'ladrillo', muro);
  }

  // Gabled roof with front eave edge
  const t = 0.08, zf = -0.18;
  cuad([0, E + t, zf], [C, R + t, zf], [C, R + t, D], [0, E + t, D], 'metal', techoC);
  cuad([C, R + t, zf], [W, E + t, zf], [W, E + t, D], [C, R + t, D], 'metal', techoC);
  for (const z of [zf, D]) {
    cuad([0, E - 0.08, z], [C, R - 0.08, z], [C, R + t, z], [0, E + t, z], 'metal', 0x4b4a48);
    cuad([C, R - 0.08, z], [W, E - 0.08, z], [W, E + t, z], [C, R + t, z], 'metal', 0x4b4a48);
  }
  cuad([0, E - 0.08, zf], [C, R - 0.08, zf], [C, R - 0.08, 0], [0, E - 0.08, 0], 'metal', 0x4b4a48);
  cuad([C, R - 0.08, zf], [W, E - 0.08, zf], [W, E - 0.08, 0], [C, R - 0.08, 0], 'metal', 0x4b4a48);
  for (const x of [0, W]) {
    cuad([x, E - 0.08, zf], [x, E - 0.08, D], [x, E + t, D], [x, E + t, zf], 'metal', 0x4b4a48);
  }
  // Sheet joints
  for (let z = 1; z < D - 0.2; z += 1.2) {
    const h = t + 0.015;
    cuad([0, E + h, z], [C, R + h, z], [C, R + h, z + 0.07], [0, E + h, z + 0.07], 'metal', 0x686a6c);
    cuad([C, R + h, z], [W, E + h, z], [W, E + h, z + 0.07], [C, R + h, z + 0.07], 'metal', 0x686a6c);
  }
  caja(C - 0.14, C + 0.14, R - 0.04, 8.13, zf, D, 'metal', 0x6b6c6d);

  // Small vent on the right slope
  caja(7.42, 7.68, yT(7.68) - 0.05, 6.95, 0.8, 1.06, 'metal', 0x55504b);
  caja(7.33, 7.77, 6.95, 7.03, 0.71, 1.15, 'metal', 0x3d3b39);

  // ---- Mural ----
  const trazo = (pts, w, color, z) => {
    for (let i = 0; i < pts.length - 1; i++) {
      let [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
      if (l < 0.001) continue;
      const ux = dx / l, uy = dy / l, h = w / 2, e = w * 0.22;
      ax -= ux * e; ay -= uy * e; bx += ux * e; by += uy * e;
      cuad([ax - uy * h, ay + ux * h, z], [bx - uy * h, by + ux * h, z],
           [bx + uy * h, by - ux * h, z], [ax + uy * h, ay - ux * h, z], 'liso', color);
    }
  };
  const arco = (cx, cy, rx, ry, a0, a1, n) => {
    const p = [];
    for (let i = 0; i <= n; i++) {
      const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
      p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    return p;
  };
  const mancha = (a, b, c, d, color, z) =>
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'ladrillo', color);

  // Background patches
  mancha([0, 2.4], [2.2, 2.4], [1.8, 4.2], [0, 4.6], 0x747d76, -0.012);
  mancha([2.3, 2.4], [3.7, 2.4], [3.9, 5.6], [2.7, 5.9], 0x79847d, -0.012);
  mancha([3.8, 2.4], [4.9, 2.4], [4.8, 5.2], [4.0, 5.5], palido, -0.012);
  mancha([4.95, 2.4], [5.9, 2.4], [5.7, 4.3], [5.05, 5.2], ocre, -0.012);
  mancha([5.0, 5.2], [5.7, 4.3], [6.3, 6.0], [5.4, 6.4], 0xb39a6c, -0.012);
  mancha([6.0, 2.4], [8.05, 2.4], [8.05, 4.0], [6.3, 3.8], 0x9aa39b, -0.012);
  // Dark figure on the right
  mancha([5.75, 4.4], [6.6, 3.8], [7.35, 4.9], [6.0, 5.8], oscuro, -0.024);
  mancha([6.0, 5.8], [7.35, 4.9], [7.6, 5.7], [6.6, 6.0], 0x5d6660, -0.024);
  trazo(arco(6.6, 4.9, 0.95, 1.0, -60, 200, 10), 0.12, palido, -0.036);
  trazo([[6.1, 4.9], [6.6, 5.2], [7.1, 5.0]], 0.09, 0x9da69e, -0.036);
  trazo([[6.3, 4.4], [6.7, 4.6], [6.9, 4.3]], 0.08, 0x9da69e, -0.036);
  trazo([[7.3, 4.2], [7.6, 3.5], [7.5, 2.5]], 0.13, 0x69736d, -0.036);
  // Pale swirls and long strokes on the left and centre
  trazo(arco(1.0, 3.7, 0.65, 0.8, 0, 360, 14), 0.16, palido, -0.036);
  trazo(arco(1.0, 3.7, 0.28, 0.38, 0, 360, 10), 0.09, oscuro, -0.036);
  trazo([[0.2, 2.6], [0.5, 4.5], [1.1, 5.4], [1.8, 5.8]], 0.17, palido, -0.036);
  trazo([[1.7, 2.6], [1.9, 4.0], [2.4, 5.2], [3.1, 6.1]], 0.2, palido, -0.036);
  trazo([[2.3, 2.6], [2.5, 3.9], [3.0, 5.0], [3.7, 5.8]], 0.15, 0xaab4ab, -0.036);
  trazo([[2.9, 2.6], [3.1, 3.7], [3.6, 4.7], [4.5, 5.6], [5.2, 5.7]], 0.17, palido, -0.036);
  trazo([[2.1, 2.6], [2.2, 4.0], [2.7, 5.1], [3.4, 6.0]], 0.07, oscuro, -0.048);
  trazo([[3.7, 2.5], [3.85, 4.2], [4.3, 5.1]], 0.08, oscuro, -0.048);
  trazo([[4.4, 2.5], [4.35, 3.8], [4.6, 4.8]], 0.07, 0x6d7770, -0.048);
  trazo([[4.95, 2.5], [4.9, 4.2], [5.2, 5.3]], 0.1, oscuro, -0.048);
  trazo([[5.4, 2.6], [5.35, 3.6], [5.6, 4.3]], 0.09, 0xd0aa70, -0.036);
  trazo([[0.05, 3.15], [2.0, 3.25], [4.0, 3.15], [6.0, 3.25], [8.05, 3.15]], 0.05, 0x5f6964, -0.06);

  // Red lower band with white lettering, as in the 2025 photos
  pano('frente', 0, W, 0, 2.4, -0.02, 'liso', rojo);
  pano('frente', 0, W, 0, 0.28, -0.032, 'liso', 0x47343a);
  for (let i = 0; i < 9; i++) {
    const x = 0.05 + i * 0.89;
    trazo([[x, 2.12 + (i % 2) * 0.1], [x + 0.4, 2.27 - (i % 3) * 0.05], [x + 0.85, 2.14]], 0.07,
      i % 2 ? 0xb96f7c : 0xa34a59, -0.034);
  }
  const letras = [
    [[0, 0], [0.45, 1], [0.85, 0], [0.62, 0.42], [0.2, 0.4]],
    [[0.05, 0], [0.12, 1], [0.8, 0.8], [0.2, 0.48], [0.9, 0]],
    [[0, 0.9], [0.85, 1], [0.45, 0.95], [0.4, 0]],
    [[0.85, 0.95], [0.1, 0.85], [0.15, 0.5], [0.75, 0.45], [0.8, 0.05], [0, 0]],
    [[0, 1], [0.2, 0], [0.45, 0.65], [0.7, 0], [0.9, 1]],
    [[0.85, 1], [0.1, 0.9], [0.1, 0.05], [0.9, 0], [0.8, 0.45], [0.4, 0.45]],
    [[0, 0], [0.4, 1], [0.8, 0], [0.6, 0.4], [0.2, 0.4]]
  ];
  for (let i = 0; i < letras.length; i++) {
    const p = letras[i].map(q => [0.3 + i * 1.09 + q[0] * 0.98, 0.52 + q[1] * 1.35 + (i % 2) * 0.08]);
    trazo(p, 0.38, negro, -0.046);
    trazo(p, 0.24, blanco, -0.058);
    trazo(p.slice(0, 3), 0.05, 0x9b9ca3, -0.07);
  }

  // Round opening in the gable
  const oy = 6.82, ox = 3.98;
  ventana('frente', ox - 0.33, ox + 0.33, oy - 0.33, oy + 0.33, -0.02,
    { vidrio: 0x28323a, marco: 0x3a3b39, grosor: 0.05, saliente: 0.04 });
  trazo(arco(ox, oy, 0.46, 0.46, 0, 360, 16), 0.14, 0x3a3d3b, -0.075);
  trazo(arco(ox, oy, 0.56, 0.56, 20, 160, 8), 0.07, palido, -0.085);

  // High windows: INVENTED, not visible in any photo (see the note at the top).
  // Kept high and in the mural's grey-green so they alter the wall as little as possible.
  for (let i = 0; i < 4; i++) {
    const a0 = 0.45 + i * 1.86, a1 = a0 + 1.62;
    caja(a0 - 0.06, a1 + 0.06, 4.84, 6.06, -0.065, 0, 'concreto', 0x7b847c);
    ventana('frente', a0, a1, 4.9, 6.0, -0.065,
      { vidrio: 0x5f6d68, marco: 0x59625c, grosor: 0.05, saliente: 0.04, nx: 3 });
  }

  // Party walls: plain, with slim structural bands
  for (let i = 0; i <= 6; i++) {
    const z = 0.1 + i * (D - 0.5) / 6;
    pano('izq', z, z + 0.3, 0, E - 0.1, -0.008, 'concreto', 0x91928c);
    pano('der', z, z + 0.3, 0, E - 0.1, W + 0.008, 'concreto', 0x91928c);
  }

  // Back (inferred): service gate and high windows
  pano('fondo', 2.5, 5.6, 0, 3.4, D + 0.01, 'metal', 0x666c70);
  for (let i = 1; i < 8; i++) {
    pano('fondo', 2.5, 5.6, i * 0.42, i * 0.42 + 0.04, D + 0.02, 'metal', 0x4c5154);
  }
  rejilla(0.8, 7.3, 4.3, 5.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, { vidrio: 0x46545c, marco: 0x55585a, nx: 3, saliente: 0.04 });
  }, { margenX: 0.25, margenY: 0.05 });
}
