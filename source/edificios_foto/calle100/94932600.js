export const medidas = { ancho: 11.5, fondo: 2.4, alto: 4.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.5, D = 2.4;
  const MURO = 0x8b877c, JUNTA = 0x706d64, BLANCO = 0xd9d8d2, SUCIO = 0xb4b1a7;
  const ZINC = 0xb9bdbd, ZINC2 = 0x969b9c, OSCURO = 0x2b2e30, BASE = 0x8d8a82;

  // ---------- low shed behind the hoarding ----------
  const zs = 0.4;
  caja(0.05, W - 0.05, 0, 3.9, zs, D - 0.03, 'liso', MURO);
  // roof: single slope rising to the back
  const y0 = 3.95, z0 = 0.15, y1 = 4.35, z1 = D;
  const yR = z => y0 + (y1 - y0) * (z - z0) / (z1 - z0);
  cuad([0, y0, z0], [W, y0, z0], [W, y1, z1], [0, y1, z1], 'metal', ZINC);
  const nr = 46;
  for (let i = 0; i < nr; i++) {
    const a = 0.03 + i * (W - 0.06) / nr, m = a + 0.06, b = a + 0.12, h = 0.035;
    cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'metal', ZINC);
    cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'metal', ZINC2);
  }
  caja(0, W, 3.86, 3.95, z0, zs + 0.02, 'metal', 0xc9cbc8);
  // gable ends and back upper strip
  for (const x of [0.05, W - 0.05]) {
    cuad([x, 3.88, zs], [x, 3.88, D - 0.03], [x, yR(D - 0.03), D - 0.03], [x, yR(zs), zs], 'liso', MURO);
  }
  pano('fondo', 0.05, W - 0.05, 3.88, 4.34, D - 0.03, 'liso', MURO);

  // wall joints on the shed front
  for (let i = 1; i < 10; i++) {
    const x = i * W / 10;
    pano('frente', x - 0.015, x + 0.015, 2.2, 3.86, zs - 0.008, 'liso', JUNTA);
  }
  // three barred windows showing above the hoarding
  const vx = [[0.75, 2.3], [2.65, 4.2], [4.6, 6.4]];
  for (let k = 0; k < 3; k++) {
    const [a, b] = vx[k];
    ventana('frente', a, b, 2.2, 3.76, zs, { vidrio: k === 2 ? 0x4a4030 : 0x252d35, marco: 0x5b5a54, grosor: 0.06, saliente: 0.05 });
    const n = 7;
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.01, x + 0.01, 2.2, 3.76, zs - 0.06, zs, 'metal', 0x1e2022);
    }
    for (const y of [2.6, 3.0, 3.25, 3.5]) {
      caja(a, b, y - 0.01, y + 0.01, zs - 0.06, zs, 'metal', 0x1e2022);
    }
  }
  // blank back and sides: panel joints and small high windows
  for (let i = 1; i < 6; i++) {
    const x = i * W / 6;
    pano('fondo', x - 0.02, x + 0.02, 0, 3.88, D - 0.02, 'liso', JUNTA);
  }
  for (const x of [1.0, 4.85, 8.7]) {
    ventana('fondo', x, x + 1.4, 2.5, 3.4, D - 0.06, { vidrio: 0x2b343b, marco: 0x5b5a54, nx: 3 });
  }

  // ---------- hoarding with the botanical panels ----------
  caja(0, W, 0, 0.2, 0, 0.16, 'concreto', BASE);
  caja(0, W, 0.18, 3.0, 0.02, 0.12, 'liso', SUCIO);
  caja(0, 0.06, 0, 2.95, 0.1, zs + 0.03, 'liso', SUCIO);
  caja(W - 0.06, W, 0, 2.95, 0.1, zs + 0.03, 'liso', SUCIO);

  const T = Math.PI * 2;
  // pointed petal/leaf lying on the panel
  const petalo = (x, y, ang, l, w, color, z) => {
    const c = Math.cos(ang), s = Math.sin(ang), mx = x + c * l * 0.55, my = y + s * l * 0.55;
    cuad([x, y, z], [mx - s * w / 2, my + c * w / 2, z], [x + c * l, y + s * l, z], [mx + s * w / 2, my - c * w / 2, z], 'liso', color);
  };
  const disco = (x, y, r, color, z) => {
    for (let i = 0; i < 4; i++) {
      const p = j => [x + r * Math.cos(j * T / 8), y + r * Math.sin(j * T / 8), z];
      cuad([x, y, z], p(i * 2), p(i * 2 + 1), p(i * 2 + 2), 'liso', color);
    }
  };
  const flor = (x, y, r, n, w, petal, centro, rc) => {
    for (let i = 0; i < n; i++) petalo(x, y, i * T / n + 0.2, r, w, petal, -0.018);
    if (rc) disco(x, y, rc, centro, -0.022);
  };
  const tallo = (xa, ya, xb, yb, w, color) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([xa + nx, ya + ny, -0.012], [xb + nx, yb + ny, -0.012], [xb - nx, yb - ny, -0.012], [xa - nx, ya - ny, -0.012], 'liso', color);
  };

  const N = 4, pw = W / N, pb = 0.36, pt = 2.92;
  const fondos = [0x4b5250, 0x34363a, 0x5c675b, 0x3d4a2b];
  const hojas = [0x7d8983, 0x4a4a48, 0x3f5a48, 0x5f7a3a];
  for (let k = 0; k < N; k++) {
    const a = k * pw, b = a + pw, ia = a + 0.12, ib = b - 0.12;
    pano('frente', ia, ib, pb, pt, 0.005, 'liso', fondos[k]);
    // white frame, proud of the picture
    caja(a + 0.015, ia, 0.2, 3.05, -0.045, 0.04, 'liso', BLANCO);
    caja(ib, b - 0.015, 0.2, 3.05, -0.045, 0.04, 'liso', BLANCO);
    caja(ia, ib, pt, 3.05, -0.045, 0.04, 'liso', BLANCO);
    caja(ia, ib, 0.2, pb, -0.045, 0.04, 'liso', BLANCO);
    // peeling paint
    pano('frente', a + 0.4, a + 0.95, 2.97, 3.03, -0.05, 'liso', 0x8f8c84);
    pano('frente', a + 1.5, a + 2.2, 0.23, 0.29, -0.05, 'liso', 0x9a978e);
    // background foliage, fixed pattern
    for (let i = 0; i < 26; i++) {
      const u = (i * 0.618) % 1, v = (i * 0.381 + 0.13) % 1;
      petalo(ia + 0.4 + u * (ib - ia - 0.8), pb + 0.4 + v * (pt - pb - 0.8), i * 2.4, 0.36, 0.1, hojas[k], -0.004);
    }
    // horizontal sheet joint
    pano('frente', ia, ib, 1.655, 1.668, -0.026, 'liso', 0x8c8c86);
  }

  // panel 1: purple lupin
  {
    const cx = 1.42;
    tallo(cx, 0.45, cx - 0.12, 2.8, 0.05, 0x6d7a68);
    for (let r = 0; r < 13; r++) {
      const y = 0.85 + r * 0.15, w = 0.34 - r * 0.018, x = cx - 0.02 - r * 0.008;
      const c = r > 9 ? 0xb3abc6 : (r % 2 ? 0x8478b8 : 0x6a5ca3);
      petalo(x, y, 0.35, w, 0.16, c, -0.018);
      petalo(x, y, Math.PI - 0.35, w, 0.16, c, -0.018);
      petalo(x, y - 0.03, 1.57, 0.18, 0.15, 0x9d92cc, -0.022);
    }
    for (let r = 0; r < 6; r++) petalo(0.45, 0.8 + r * 0.14, r % 2 ? 0.5 : 2.6, 0.2, 0.12, 0x8a80b5, -0.018);
  }
  // panel 2: Espeletia, cream daisies
  {
    const o = pw;
    const f = [[1.12, 1.12, 0.42], [0.55, 0.98, 0.38], [1.88, 1.62, 0.38], [0.88, 1.6, 0.28], [1.72, 2.2, 0.32], [1.1, 2.02, 0.25], [1.08, 2.45, 0.25], [2.35, 1.5, 0.2]];
    for (const [x, y] of f) tallo(o + 1.5, 0.42, o + x, y, 0.12, 0x8d8468);
    for (let i = 0; i < f.length; i++) {
      const [x, y, r] = f[i];
      flor(o + x, y, r, 14, r * 0.3, i === 2 ? 0xe2d98f : 0xd8d2b4, i === 2 ? 0xa88f3c : 0x6b5a45, r * 0.42);
    }
    // torn patches
    pano('frente', o + 0.5, o + 0.64, 2.44, 2.55, -0.024, 'liso', 0xe4e3de);
    pano('frente', o + 2.3, o + 2.56, 1.3, 1.42, -0.024, 'liso', 0xe4e3de);
  }
  // panel 3: pink passion flower
  {
    const o = pw * 2;
    petalo(o + 0.25, 0.75, 0.55, 1.9, 1.0, 0x6d7f70, -0.008);
    petalo(o + 0.7, 2.75, -0.3, 1.2, 0.5, 0x48634c, -0.008);
    tallo(o + 0.9, 2.85, o + 1.75, 1.7, 0.05, 0x7a4a55);
    tallo(o + 1.75, 1.7, o + 1.45, 0.75, 0.13, 0xb5527f);
    flor(o + 1.75, 1.72, 0.78, 9, 0.2, 0xd77fae, 0xe9d3dc, 0.14);
  }
  // panel 4: red berry cluster
  {
    const cx = pw * 3 + 1.42, cy = 1.72;
    for (let i = 0; i < 7; i++) petalo(cx, cy, i * T / 7 + 0.3, 1.02, 0.3, 0x71944a, -0.008);
    disco(cx, cy, 0.72, 0x6e2a1e, -0.012);
    for (let i = 0; i < 24; i++) {
      const r = 0.72 * Math.sqrt((i + 0.5) / 24), t = i * 2.39996;
      disco(cx + r * Math.cos(t), cy + r * Math.sin(t), 0.135, i % 3 ? 0xb8452f : 0xd0644a, -0.018);
      disco(cx + r * Math.cos(t), cy + r * Math.sin(t), 0.035, 0x4a2018, -0.022);
    }
  }
  // captions, lower right of each panel
  const nombres = [
    ['Espinus santanderensis', 'FABACEAE'],
    ['Espeletia grandiflora', 'ASTERACEAE'],
    ['Passiflora azeroana', 'PASSIFLORACEAE'],
    null
  ];
  for (let k = 0; k < N; k++) {
    if (!nombres[k]) continue;
    const b = (k + 1) * pw - 0.17;
    aviso('frente', b - 1.15, b, 0.53, 0.66, -0.028, nombres[k][0], { fondo: fondos[k], tinta: 0xf2f2ee });
    aviso('frente', b - 0.8, b, 0.4, 0.52, -0.028, nombres[k][1], { fondo: fondos[k], tinta: 0xf2f2ee });
  }

  // ---------- electric-fence posts and wires on top ----------
  for (const x of [0.12, 5.75, W - 0.12]) {
    caja(x - 0.02, x + 0.02, 2.8, 4.8, 0.06, 0.1, 'metal', OSCURO);
    for (const y of [4.2, 4.45, 4.7]) caja(x - 0.04, x + 0.04, y - 0.025, y + 0.025, 0.04, 0.12, 'liso', OSCURO);
  }
  for (const y of [4.2, 4.45, 4.7]) caja(0.12, W - 0.12, y - 0.004, y + 0.004, 0.076, 0.084, 'metal', 0x6f7375);
}
