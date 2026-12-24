export const medidas = { ancho: 9.1, fondo: 23.7, alto: 6.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.1, F = 1.2, B = F + 0.35;
  const LILA = 0xcdc4dd, LILA2 = 0xc2b9d2, MORADO = 0x61579f, BLANCO = 0xe8e5e2;
  const CREMA = 0xe2dccf, VID = 0x59646c, CORT = 0x8d8578, TERRA = 0xa8604a, BEIGE = 0xb7a28c;

  // ---------- Main volumes ----------
  caja(0, W, 0, 5.7, B, 13.4, 'concreto', LILA);
  caja(5.2, W, 0, 3.1, 13.4, 18.4, 'concreto', LILA2);
  caja(0, W, 0, 3.1, 18.4, 23.6, 'concreto', LILA2);

  // Front wall layer, leaving door and garage recessed
  caja(0, W, 2.95, 5.7, F, B, 'concreto', LILA);
  caja(0, 4.0, 0, 2.95, F, B, 'concreto', LILA);
  caja(5.65, 6.05, 0, 2.95, F, B, 'concreto', LILA);
  caja(8.8, W, 0, 2.95, F, B, 'concreto', LILA);

  // ---------- Roof ----------
  caja(0, W, 5.66, 6.08, F - 0.6, F + 0.3, 'liso', MORADO);
  caja(0, W, 6.08, 6.14, F - 0.62, F + 0.35, 'liso', 0x8d88b5);
  caja(0, W, 5.7, 5.95, F + 0.3, 13.4, 'concreto', 0xa39d9a);
  techo(0.15, W - 0.15, F + 0.4, 13.25, 5.96, 'concreto', 0x8c8783);
  for (const [a, b] of [[1.6, 2.85], [3.5, 4.6], [5.0, 6.2], [6.85, 8.15]]) {
    caja(a, b, 5.9, 6.42, F + 0.5, F + 1.7, 'concreto', BEIGE);
  }
  caja(5.2, W, 3.1, 3.25, 13.4, 18.4, 'concreto', 0x97918d);
  caja(0, W, 3.1, 3.25, 18.4, 23.6, 'concreto', 0x97918d);

  // Security bars placed over the glass
  function rejas(a0, a1, y0, y1, p, n, m, color) {
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.009, x + 0.009, y0, y1, p - 0.05, p, 'metal', color);
    }
    for (let j = 1; j < m; j++) {
      const y = y0 + (y1 - y0) * j / m;
      caja(a0, a1, y - 0.009, y + 0.009, p - 0.045, p, 'metal', color);
    }
  }

  // ---------- Upper floor windows ----------
  const op = { vidrio: VID, marco: CREMA, grosor: 0.055, saliente: 0.07 };
  for (const [a, b, n] of [[1.0, 1.55, 3], [1.55, 3.45, 8], [3.45, 3.95, 3]]) {
    ventana('frente', a, b, 4.08, 5.42, F, op);
    rejas(a + 0.05, b - 0.05, 4.13, 5.37, F, n, 5, 0x9b9c9b);
  }
  caja(0.93, 4.02, 3.99, 4.08, F - 0.14, F, 'liso', MORADO);

  for (const [a, b, n] of [[6.05, 6.55, 4], [6.55, 7.95, 10], [7.95, 8.5, 4]]) {
    ventana('frente', a, b, 4.08, 5.42, F, op);
    // staggered rectangular grille
    const w = (b - a - 0.1) / n;
    for (let i = 1; i < n; i++) {
      const x = a + 0.05 + w * i;
      caja(x - 0.011, x + 0.011, 4.13, 5.37, F - 0.05, F, 'metal', 0xcfcac2);
    }
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < 3; j++) {
        const y = 4.35 + j * 0.4 + (i % 2) * 0.18;
        if (y < 5.35) caja(a + 0.05 + w * i, a + 0.05 + w * (i + 1), y - 0.011, y + 0.011, F - 0.05, F, 'metal', 0xcfcac2);
      }
    }
  }
  caja(5.98, 8.57, 3.99, 4.08, F - 0.14, F, 'liso', MORADO);

  // Projecting textured band and ledge above the living-room window
  caja(0.5, 4.1, 3.38, 3.9, F - 0.3, F, 'concreto', LILA);
  caja(0.55, 4.12, 3.28, 3.38, F - 0.42, F, 'liso', MORADO);

  // Canopy above door and garage
  caja(3.95, W, 2.97, 3.09, F - 0.5, F, 'liso', MORADO);
  caja(7.35, 7.62, 2.99, 3.12, F - 0.53, F - 0.49, 'liso', 0x3f7f68);

  // ---------- Ground floor window ----------
  const ob = { vidrio: CORT, marco: BLANCO, grosor: 0.055, saliente: 0.07 };
  ventana('frente', 0.65, 1.35, 2.5, 2.85, F, ob);
  ventana('frente', 0.65, 1.35, 0.88, 2.5, F, ob);
  ventana('frente', 1.35, 2.85, 0.88, 2.85, F, { vidrio: CORT, marco: BLANCO, grosor: 0.055, saliente: 0.07, nx: 2 });
  ventana('frente', 2.85, 3.6, 2.5, 2.85, F, ob);
  ventana('frente', 2.85, 3.6, 0.88, 2.5, F, ob);
  caja(0.58, 3.67, 0.8, 0.88, F - 0.1, F, 'liso', BLANCO);

  // ---------- Entrance: recessed door behind a white grille ----------
  ventana('frente', 4.05, 4.6, 0.15, 2.4, B, { vidrio: 0x3f454b, marco: BLANCO, ny: 3 });
  caja(4.6, 5.6, 0.1, 2.4, B - 0.07, B, 'liso', 0xd8d3d6);
  caja(4.7, 5.5, 0.2, 2.3, B - 0.09, B - 0.06, 'liso', 0xe6e2e4);
  caja(4.76, 4.81, 1.05, 1.25, B - 0.14, B - 0.08, 'metal', 0x8b8272);
  ventana('frente', 4.05, 5.6, 2.42, 2.9, B, { vidrio: 0x353b40, marco: BLANCO, nx: 3 });
  caja(4.0, 5.65, 0, 0.16, F, B, 'liso', TERRA);
  for (let i = 0; i <= 12; i++) {
    const x = 4.02 + i * 1.61 / 12, g = (i === 0 || i === 5 || i === 12) ? 0.025 : 0.01;
    caja(x - (i ? g : 0.02), x + (i === 12 ? 0.02 : g), 0.12, 2.95, F + 0.02, F + 0.05, 'metal', BLANCO);
  }
  for (let j = 0; j <= 9; j++) {
    const y = 0.2 + j * 0.298;
    caja(4.0, 5.65, y - 0.011, y + 0.011, F + 0.015, F + 0.05, 'metal', BLANCO);
  }

  // ---------- Garage ----------
  const G = F + 0.14;
  caja(6.05, 8.8, 0, 2.95, G, B, 'liso', BLANCO);
  for (let i = 0; i < 3; i++) {
    const a = 6.07 + i * 0.904;
    ventana('frente', a, a + 0.9, 2.47, 2.9, G, { vidrio: 0x2d3236, marco: BLANCO, grosor: 0.05 });
    rejas(a + 0.05, a + 0.85, 2.52, 2.85, G, 7, 2, 0xaaa7a2);
  }
  for (let i = 0; i < 20; i++) {
    const a = 6.09 + i * 0.1345;
    caja(a, a + 0.105, 0.14, 1.98, G - 0.025, G, 'liso', 0xeeebe8);
  }
  caja(6.05, 8.8, 2.02, 2.42, G - 0.03, G, 'liso', 0xdfdadd);
  for (const x of [7.0, 7.9]) caja(x - 0.01, x + 0.01, 0.12, 2.0, G - 0.03, G, 'liso', 0x98939a);
  caja(7.62, 7.86, 1.2, 1.27, G - 0.045, G, 'metal', 0x35343a);
  caja(7.08, 7.13, 1.05, 1.25, G - 0.06, G, 'metal', 0x55525a);

  // ---------- Tiled forecourt ----------
  const Z = -1.35;
  caja(0, W, 0, 0.1, Z - 0.1, B, 'liso', TERRA);
  for (let i = 1; i < 9; i++) {
    const z = Z + i * 0.28;
    pano('frente', 0, W, 0, 0.1, Z - 0.105, 'concreto', 0x9b9087);
    techo(0.15, 8.92, z, z + 0.018, 0.106, 'liso', 0x874936);
  }
  for (let i = 1; i < 30; i++) techo(i * 0.3, i * 0.3 + 0.015, Z + 0.1, F, 0.107, 'liso', 0x8e4e3a);

  // Side boundary walls
  caja(8.94, W, 0, 2.4, -0.45, F, 'concreto', LILA2);
  caja(8.94, W, 0, 0.6, Z, -0.45, 'concreto', LILA2);
  caja(0, 0.14, 0, 0.6, Z, F, 'concreto', BLANCO);
  caja(0.04, 0.1, 2.0, 2.06, Z, F, 'metal', BLANCO);
  for (let i = 1; i < 18; i++) {
    const z = Z + i * (F - Z) / 18;
    caja(0.06, 0.08, 0.6, 2.2, z - 0.01, z + 0.01, 'metal', BLANCO);
  }
  for (let i = 1; i < 7; i++) {
    const z = Z + i * 0.13;
    caja(9.0, 9.02, 0.6, 2.25, z - 0.01, z + 0.01, 'metal', BLANCO);
  }
  caja(8.99, 9.05, 2.2, 2.27, Z, -0.45, 'metal', BLANCO);

  // ---------- White street fence ----------
  for (const [a, b] of [[0, 0.09], [4.33, 4.45], [8.05, 8.14], [8.98, 9.1]]) {
    caja(a, b, 0, 2.36, Z - 0.05, Z + 0.05, 'metal', BLANCO);
  }
  caja(0, W, 2.24, 2.33, Z - 0.035, Z + 0.035, 'metal', BLANCO);
  caja(0, W, 0.16, 0.22, Z - 0.025, Z + 0.025, 'metal', BLANCO);
  const N = 68, paso = W / N;
  for (let i = 1; i < N; i++) {
    const x = i * paso;
    caja(x - 0.009, x + 0.009, 0.1, 2.26, Z - 0.009, Z + 0.009, 'metal', BLANCO);
    // spear tips
    cuad([x - 0.022, 2.32, Z], [x + 0.022, 2.32, Z], [x + 0.004, 2.52, Z], [x - 0.004, 2.52, Z], 'metal', BLANCO);
    if (i % 2 === 0) {
      cuad([x - 0.075, 2.43, Z], [x - 0.065, 2.45, Z], [x, 2.36, Z], [x, 2.33, Z], 'metal', BLANCO);
      cuad([x + 0.075, 2.43, Z], [x + 0.065, 2.45, Z], [x, 2.36, Z], [x, 2.33, Z], 'metal', BLANCO);
    }
  }
  // rings between bars
  const R = paso / 2, r = R - 0.014;
  for (let j = 0; j < 4; j++) {
    for (let i = 1; i < N - 1; i += 2) {
      const cx = (i + 0.5 + (j % 2)) * paso, cy = 0.5 + j * 0.48;
      if (cx + R > W) continue;
      for (let k = 0; k < 6; k++) {
        const t = k * Math.PI / 3, u = (k + 1) * Math.PI / 3, z = Z - 0.012;
        cuad([cx + R * Math.cos(t), cy + R * Math.sin(t), z],
             [cx + R * Math.cos(u), cy + R * Math.sin(u), z],
             [cx + r * Math.cos(u), cy + r * Math.sin(u), z],
             [cx + r * Math.cos(t), cy + r * Math.sin(t), z], 'metal', BLANCO);
      }
    }
  }
  // letter box and gate lock
  caja(4.6, 4.88, 1.05, 1.36, Z - 0.02, Z + 0.14, 'metal', 0xdedbd5);
  caja(4.65, 4.83, 1.27, 1.295, Z - 0.03, Z - 0.015, 'metal', 0x55534f);
  caja(8.0, 8.16, 1.05, 1.2, Z - 0.06, Z + 0.06, 'metal', 0xc9c6c0);

  // ---------- Inferred rear and patio faces ----------
  const oi = { vidrio: VID, marco: CREMA, nx: 3 };
  ventana('fondo', 0.9, 3.3, 4.05, 5.35, 13.4, oi);
  ventana('fondo', 5.9, 8.3, 4.05, 5.35, 13.4, oi);
  ventana('fondo', 0.8, 3.0, 0.95, 2.5, 13.4, oi);
  caja(3.6, 4.5, 0, 2.15, 13.4, 13.46, 'liso', BLANCO);
  ventana('izq', 14.2, 17.4, 0.95, 2.5, 5.2, { vidrio: VID, marco: CREMA, nx: 4 });
  ventana('frente', 1.0, 3.2, 0.95, 2.5, 18.4, oi);
  caja(3.8, 4.7, 0, 2.15, 18.34, 18.4, 'liso', BLANCO);
  ventana('fondo', 1.2, 3.4, 1.0, 2.4, 23.6, oi);
  ventana('fondo', 5.7, 7.9, 1.0, 2.4, 23.6, oi);
}
