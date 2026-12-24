export const medidas = { ancho: 8.9, fondo: 24.0, alto: 7.95 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.9;
  const blanco = 0xe6e8ec, blancoLiso = 0xf0f1f3, cornisa = 0xc9cbce;
  const madera = 0x5e2c1c, maderaOsc = 0x3c1c14;
  const H1 = 2.6, H2 = 5.45, ZB = 14, ZR = 7, YR = 6.85;

  // ---------- Main massing ----------
  caja(0, W, 0, H1, 0.7, ZB, 'concreto', blanco);
  caja(0, W, H1, H2, 0.35, ZB, 'concreto', blanco);

  // Front skin of the upper floor, leaving a recess for the large window
  const vx0 = 0.4, vx1 = 3.95, vy0 = 3.42, vy1 = 4.95;
  caja(0, vx0, H1, H2, 0, 0.35, 'concreto', blanco);
  caja(vx1, W, H1, H2, 0, 0.35, 'concreto', blanco);
  caja(vx0, vx1, H1, vy0, 0, 0.35, 'concreto', blanco);
  caja(vx0, vx1, vy1, H2, 0, 0.35, 'concreto', blanco);

  // Smooth trim around the recess
  caja(vx0 - 0.08, vx1 + 0.1, vy0 - 0.09, vy0, -0.05, 0.3, 'liso', blancoLiso);
  caja(vx1, vx1 + 0.1, vy0, vy1, -0.03, 0.02, 'liso', blancoLiso);
  caja(vx0 - 0.08, vx1 + 0.1, vy1, vy1 + 0.08, -0.03, 0.02, 'liso', blancoLiso);
  caja(vx0 - 0.08, vx0, vy0, vy1, -0.03, 0.02, 'liso', blancoLiso);

  // Large curtained window with an off-centre white post
  const post = 3.3;
  ventana('frente', vx0, post, vy0, vy1, 0.35, {vidrio: 0x8f9693, marco: 0xe2e4e4, grosor: 0.05});
  ventana('frente', post, vx1, vy0, vy1, 0.35, {vidrio: 0x7d8583, marco: 0xe2e4e4, grosor: 0.05});
  caja(post - 0.035, post + 0.035, vy0, vy1, 0.24, 0.35, 'metal', 0xeceeee);

  // Projecting cornice and drip line
  caja(0, W, 5.2, 5.36, -0.2, 0, 'liso', blancoLiso);
  caja(0, W, 5.36, 5.5, -0.3, 0.12, 'liso', cornisa);
  caja(0, W, H1, H1 + 0.06, -0.03, 0, 'liso', 0xd5d7da);

  // Small wall details
  aviso('frente', 0.06, 0.8, 2.86, 3.08, -0.02, 'CARRERA 47', {fondo: 0x2f6650, tinta: 0xe8efe9});
  caja(0.06, 0.8, 2.86, 3.08, -0.015, 0, 'metal', 0x2f6650);
  caja(4.85, 5.08, 3.2, 3.44, -0.015, 0, 'liso', 0xd3d5d8);
  caja(5.0, 5.12, 5.02, 5.12, -0.08, 0, 'metal', 0x3a3a3c);

  // ---------- Recessed ground floor: pillars and garage ----------
  const gx0 = 0.42, gx1 = 8.45;
  caja(0, gx0, 0, H1, 0.42, 0.7, 'concreto', blanco);
  caja(gx1, W, 0, H1, 0.42, 0.7, 'concreto', blanco);
  caja(gx0, gx1, 0, 2.5, 0.58, 0.7, 'liso', madera);
  caja(gx0, gx1, 2.5, H1, 0.5, 0.7, 'liso', maderaOsc);
  caja(gx0, gx0 + 0.1, 0, 2.5, 0.51, 0.58, 'liso', maderaOsc);
  caja(gx1 - 0.1, gx1, 0, 2.5, 0.51, 0.58, 'liso', maderaOsc);
  caja(gx0 + 0.1, gx1 - 0.1, 0, 0.07, 0.55, 0.58, 'liso', 0x766458);

  const px0 = gx0 + 0.14, px1 = gx1 - 0.14, cols = 22;
  const paso = (px1 - px0) / cols;
  // Weathered timber: darker at the top, sunburnt low down, greyish at the base
  const tonos = [0x82695a, 0x8b5535, 0x8a4a29, 0x71351f, 0x743820, 0x653020, 0x5a291c, 0x54261b];
  const rows = 8, py0 = 0.1, py1 = 2.18, dy = (py1 - py0) / rows;
  for (let i = 0; i < cols; i++) {
    const a = px0 + i * paso;
    for (let j = 0; j < rows; j++) {
      const y = py0 + j * dy;
      const k = (i * 7 + j * 3) % 5 === 0 ? Math.min(rows - 1, j + 1) : j;
      // dark groove behind, raised panel in front
      pano('frente', a + 0.045, a + paso - 0.045, y + 0.03, y + dy - 0.03, 0.572, 'liso', 0x2f1610);
      caja(a + 0.07, a + paso - 0.07, y + 0.05, y + dy - 0.05, 0.545, 0.58, 'liso', tonos[k]);
    }
    // Row of small glass lights at the top
    caja(a + 0.075, a + paso - 0.075, 2.24, 2.41, 0.56, 0.58, 'vidrio', i < 12 ? 0x87938f : 0x3b4544);
  }
  // Joints between leaves
  const medio = px0 + 11 * paso;
  caja(medio - 0.02, medio + 0.02, 0.05, 2.5, 0.535, 0.58, 'liso', 0x2a130e);
  for (const n of [5, 17]) {
    const x = px0 + n * paso;
    caja(x - 0.01, x + 0.01, 0.05, 2.5, 0.555, 0.58, 'liso', 0x35180f);
  }
  // Lock, handle and doorbell
  caja(8.2, 8.27, 1.05, 1.27, 0.51, 0.56, 'metal', 0xb5b5b0);
  caja(8.21, 8.25, 0.88, 1.05, 0.49, 0.56, 'metal', 0x8d8d89);
  caja(8.62, 8.72, 1.25, 1.39, 0.39, 0.42, 'liso', 0xd8cfae);

  // ---------- Clay tile gabled roof ----------
  const nT = 30, dt = W / nT, ola = 0.07;
  for (let i = 0; i < nT; i++) {
    const a = i * dt, m = a + dt / 2, b = a + dt;
    const c1 = i % 3 === 0 ? 0x94705c : 0xa27b64;
    const c2 = i % 4 === 0 ? 0x755648 : 0x806050;
    cuad([a, H2, 0], [m, H2 + ola, 0], [m, YR + ola, ZR], [a, YR, ZR], 'liso', c1);
    cuad([m, H2 + ola, 0], [b, H2, 0], [b, YR, ZR], [m, YR + ola, ZR], 'liso', c2);
    cuad([a, H2, ZB], [m, H2 + ola, ZB], [m, YR + ola, ZR], [a, YR, ZR], 'liso', c1);
    cuad([m, H2 + ola, ZB], [b, H2, ZB], [b, YR, ZR], [m, YR + ola, ZR], 'liso', c2);
  }
  caja(0, W, YR - 0.05, YR + 0.12, ZR - 0.13, ZR + 0.13, 'liso', 0x8d6753);
  // Gable walls
  for (const x of [0, W]) {
    cuad([x, H2, 0], [x, H2, ZB], [x, YR, ZR], [x, (H2 + YR) / 2, ZR / 2], 'concreto', blanco);
  }
  // White verge along both gables
  for (const x of [0, W - 0.14]) {
    inclinado(x, x + 0.14, H2 + 0.09, 0, YR + 0.09, ZR, 'liso', blancoLiso);
    inclinado(x, x + 0.14, YR + 0.09, ZR, H2 + 0.09, ZB, 'liso', blancoLiso);
  }

  // Water tanks on a white plinth just behind the ridge
  caja(4.9, 7.5, 6.2, 6.98, 7.15, 8.6, 'concreto', blanco);
  const tanque = (cx, cz, r, y0, y1) => {
    const n = 12, ym = y1 - 0.14, r2 = r * 0.45;
    for (let i = 0; i < n; i++) {
      const t0 = i / n * Math.PI * 2, t1 = (i + 1) / n * Math.PI * 2;
      const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
      cuad([cx + r * c0, y0, cz + r * s0], [cx + r * c1, y0, cz + r * s1],
           [cx + r * c1, ym, cz + r * s1], [cx + r * c0, ym, cz + r * s0], 'liso', 0x202327);
      cuad([cx + r * c0, ym, cz + r * s0], [cx + r * c1, ym, cz + r * s1],
           [cx + r2 * c1, y1, cz + r2 * s1], [cx + r2 * c0, y1, cz + r2 * s0], 'liso', 0x2b2f34);
    }
    caja(cx - r2 * 0.9, cx + r2 * 0.9, y1 - 0.08, y1, cz - r2 * 0.9, cz + r2 * 0.9, 'liso', 0x2b2f34);
  };
  tanque(5.6, 7.85, 0.58, 6.98, 7.92);
  tanque(6.85, 7.85, 0.5, 6.98, 7.72);

  // ---------- Left side (inferred openings) ----------
  ventana('izq', 5.2, 6.4, 3.6, 4.8, 0, {vidrio: 0x78827f, marco: 0xe2e4e4, nx: 2, saliente: 0});
  ventana('izq', 9.6, 10.8, 3.6, 4.8, 0, {vidrio: 0x78827f, marco: 0xe2e4e4, nx: 2, saliente: 0});

  // ---------- Rear: main volume, service wing and walled patio ----------
  caja(0, W, 5.3, H2, ZB, ZB + 0.18, 'liso', cornisa);
  ventana('fondo', 0.8, 3.4, 3.5, 4.9, ZB, {vidrio: 0x7b8785, marco: 0xe2e4e4, nx: 3});
  ventana('fondo', 5.2, 8.0, 3.5, 4.9, ZB, {vidrio: 0x7b8785, marco: 0xe2e4e4, nx: 3});
  ventana('fondo', 4.9, 8.2, 0.08, 2.25, ZB, {vidrio: 0x6f7b7a, marco: 0xe2e4e4, nx: 4});

  caja(0, 4.3, 0, 2.7, ZB, 19.5, 'concreto', blanco);
  caja(0, 4.42, 2.7, 2.84, ZB, 19.62, 'liso', cornisa);
  ventana('fondo', 1.2, 3.1, 1.0, 2.2, 19.5, {vidrio: 0x7b8785, marco: 0xe2e4e4, nx: 2});
  ventana('der', 15.2, 17.0, 1.0, 2.2, 4.3, {vidrio: 0x7b8785, marco: 0xe2e4e4, nx: 2});
  caja(4.3, 4.36, 0, 2.1, 17.8, 18.7, 'liso', madera);

  caja(0, W, 0, 0.06, ZB, 24, 'concreto', 0xa58a7a);
  caja(0, 0.18, 0, 2.5, 19.5, 24, 'concreto', blanco);
  caja(W - 0.18, W, 0, 2.5, ZB, 24, 'concreto', blanco);
  caja(0.18, W - 0.18, 0, 2.5, 23.82, 24, 'concreto', blanco);
}
