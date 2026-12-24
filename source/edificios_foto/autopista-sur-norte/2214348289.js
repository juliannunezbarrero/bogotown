export const medidas = { ancho: 19, fondo: 43.5, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 19, D = 43.5, H = 8.2, L = 4.1, HB = 6.4;
  const GRIS = 0x8b919c, AZUL = 0x4d6596, AZULOSC = 0x3a4c74, BLANCO = 0xdcdcd8;
  const JUNTA = 0x6d7482, OSCURO = 0x3b3f4a, MALLA = 0x5673a0;

  // ---------- main body, party walls and roof ----------
  caja(0.3, 18.75, 0, 6.0, 0.3, 43.2, 'liso', 0x3a4358);
  caja(18.75, W, 0, HB, 0.3, 43.42, 'liso', BLANCO);
  caja(0.06, 18.75, 0, HB, 43.2, 43.42, 'concreto', 0xc4c3bd);
  const zm = 21.8;
  inclinado(0.3, 18.75, 6.03, 0.3, 6.34, zm, 'metal', 0x9a9d9e);
  inclinado(0.3, 18.75, 6.34, zm, 6.03, 43.2, 'metal', 0x929597);
  for (let i = 1; i < 18; i++) {
    const x = 0.3 + i * 1.025;
    inclinado(x - 0.04, x + 0.04, 6.06, 0.3, 6.37, zm, 'metal', 0x7d8183);
    inclinado(x - 0.04, x + 0.04, 6.37, zm, 6.06, 43.2, 'metal', 0x7d8183);
  }
  for (let i = 0; i < 4; i++) {
    const x = 2.55 + i * 4.1;
    inclinado(x, x + 0.6, 6.12, 5, 6.30, 17, 'liso', 0xc9d2d0);
    inclinado(x, x + 0.6, 6.30, 27, 6.12, 39, 'liso', 0xc9d2d0);
  }

  // ---------- tall front wall ----------
  caja(0.3, W, L, H, 0, 0.3, 'concreto', GRIS);
  cuad([0.03, L, 0], [W, L, 0], [W, L, 0.3], [0.03, L, 0.3], 'concreto', AZULOSC);
  for (const x of [4.6, 9.2, 14, 18.7]) caja(x, x + 0.3, 5.9, 7.9, 0.3, 0.75, 'concreto', 0x7d828c);

  // ---------- stepped blue wall on the left side ----------
  const paso = 0.85, zVent = 1 + 5 * paso;
  for (let k = 0; k <= 14; k++) {
    const z0 = k === 0 ? 0 : 1 + (k - 1) * paso;
    const z1 = 1 + k * paso;
    const top = H - 0.5 * k;
    const base = k <= 5 ? L : 0;
    caja(0.03, 0.3, base, top, z0, z1, 'concreto', k % 3 === 1 ? 0x506a9d : AZUL);
    if (top < HB) caja(0.06, 0.3, top, HB, z0, z1, 'liso', BLANCO);
    for (let y = base + 0.4; y < top - 0.05; y += 0.4)
      pano('izq', z0, z1, y - 0.01, y + 0.01, 0.018, 'liso', AZULOSC);
    for (const z of [z0 + 0.01, (z0 + z1) / 2])
      pano('izq', z, z + 0.02, base, top, 0.016, 'liso', AZULOSC);
  }
  const zEsc = 1 + 14 * paso;
  caja(0.06, 0.3, 0, HB, zEsc, 43.2, 'liso', BLANCO);
  pano('izq', zEsc, 43.2, 0, 0.35, 0.045, 'liso', 0xa9aaa8);
  pano('izq', zEsc, 43.2, HB - 0.12, HB, 0.045, 'liso', 0xb9bab7);
  for (const z of [16, 25, 34]) caja(0, 0.08, 5.2, 5.4, z, z + 0.4, 'metal', 0x55585a);
  cuad([0.03, L, 0], [0.3, L, 0], [0.3, L, zVent], [0.03, L, zVent], 'concreto', AZULOSC);

  // ---------- pillars, sills ----------
  caja(0.03, 0.4, 0, L, 0, 0.4, 'concreto', AZUL);
  const pilares = [[4.45, 4.9], [9.13, 9.48], [13.9, 14.25], [18.6, 19]];
  for (const [a, b] of pilares) {
    caja(a, b, 0, L, 0, 0.3, 'concreto', 0x5b71a0);
    pano('frente', a + 0.06, b - 0.06, 2.4, L - 0.1, -0.01, 'liso', 0x8c9ab4);
  }
  const vanos = [[0.4, 4.45], [4.9, 9.13], [9.48, 13.9], [14.25, 18.6]];

  // ---------- drawing helpers ----------
  const trazo = (x0, y0, x1, y1, w, z, color) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const ux = dx / l * w / 2, uy = dy / l * w / 2;
    const ax = x0 - ux, ay = y0 - uy, bx = x1 + ux, by = y1 + uy;
    cuad([ax - uy, ay + ux, z], [bx - uy, by + ux, z], [bx + uy, by - ux, z], [ax + uy, ay - ux, z], 'liso', color);
  };
  const G = {
    K: [[0, 0, 0, 1], [0, 0.45, 1, 1], [0.2, 0.55, 1, 0]],
    R: [[0, 0, 0, 1], [0, 1, 0.9, 0.95], [0.9, 0.95, 0.9, 0.5], [0.9, 0.5, 0, 0.45], [0.35, 0.45, 1, 0]],
    O: [[0.2, 0, 0, 0.5], [0, 0.5, 0.2, 1], [0.2, 1, 0.8, 1], [0.8, 1, 1, 0.5], [1, 0.5, 0.8, 0], [0.8, 0, 0.2, 0]],
    M: [[0, 0, 0.1, 1], [0.1, 1, 0.5, 0.4], [0.5, 0.4, 0.9, 1], [0.9, 1, 1, 0]],
    S: [[1, 0.9, 0.2, 1], [0.2, 1, 0, 0.65], [0, 0.65, 1, 0.4], [1, 0.4, 0.8, 0], [0.8, 0, 0, 0.05]],
    C: [[1, 0.9, 0.3, 1], [0.3, 1, 0, 0.5], [0, 0.5, 0.3, 0], [0.3, 0, 1, 0.1]],
    H: [[0, 0, 0, 1], [1, 0, 1, 1], [0, 0.5, 1, 0.5]],
    E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.5, 0.8, 0.5], [0, 0, 1, 0]],
    T: [[0, 1, 1, 1], [0.5, 1, 0.5, 0]],
    B: [[0, 0, 0, 1], [0, 1, 0.8, 0.8], [0.8, 0.8, 0, 0.5], [0, 0.5, 1, 0.25], [1, 0.25, 0, 0]],
    I: [[0.5, 0, 0.5, 1]],
    V: [[0, 1, 0.5, 0], [0.5, 0, 1, 1]],
    A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.25, 0.4, 0.75, 0.4]],
    L: [[0, 1, 0, 0], [0, 0, 1, 0]]
  };
  const pinta = (texto, x0, x1, y0, y1, w, borde, z, tinta, contorno) => {
    const n = texto.length, c = (x1 - x0) / n, m = (w + borde * 2) / 2;
    for (let i = 0; i < n; i++) {
      const g = G[texto[i]];
      if (!g) continue;
      const gx = x0 + i * c + m, gw = c - 2 * m;
      const gy = y0 + m, gh = y1 - y0 - 2 * m;
      for (const s of g) {
        const a = gx + s[0] * gw, b = gy + s[1] * gh, d = gx + s[2] * gw, e = gy + s[3] * gh;
        if (borde > 0) trazo(a, b, d, e, w + borde * 2, z, contorno);
        trazo(a, b, d, e, w, z - 0.008, tinta);
      }
    }
  };

  // ---------- weathered paint on the upper wall ----------
  const X = px => Math.max(0.03, Math.min(W, (px + 95) / 48.4));
  const Y = py => Math.max(L, Math.min(H, (800 - py) / 48.2));
  const mancha = (a, b, t, s, color, capa) =>
    pano('frente', X(a), X(b), Y(s), Y(t), -0.006 - 0.003 * (capa || 0), 'liso', color);
  pano('frente', 0.03, 0.31, L, H, -0.006, 'liso', GRIS);
  mancha(-90, 830, 403, 414, 0x4a5a80, 0);
  mancha(-60, 60, 420, 455, 0x7d889f, 0);
  mancha(130, 300, 414, 455, 0x747f98, 0);
  mancha(330, 440, 414, 540, 0x9b9698, 0);
  mancha(455, 580, 420, 540, 0x999ca3, 0);
  mancha(600, 735, 420, 450, 0x7a859d, 0);
  mancha(600, 750, 500, 540, 0x9a9da4, 0);
  mancha(735, 770, 414, 600, 0x5a698a, 0);
  mancha(770, 830, 414, 600, 0x364668, 0);
  mancha(-95, 830, 592, 602, 0x46597f, 0);
  const oscuras = [
    [585, 597, 403, 600], [312, 324, 430, 545], [322, 331, 430, 490], [443, 452, 425, 550],
    [176, 183, 490, 598], [375, 392, 417, 452], [278, 315, 462, 495], [493, 522, 452, 492],
    [210, 238, 462, 495], [0, 28, 462, 480], [598, 712, 493, 500], [685, 712, 500, 528],
    [675, 752, 455, 468], [752, 761, 440, 530], [118, 134, 465, 510], [20, 80, 494, 501],
    [66, 74, 501, 570], [0, 32, 540, 570], [-62, -28, 540, 572], [-60, -36, 448, 470],
    [-50, -8, 500, 507], [-15, -8, 507, 560]
  ];
  for (const o of oscuras) mancha(o[0], o[1], o[2], o[3], OSCURO, 1);
  mancha(345, 356, 455, 520, 0x9c7074, 1);
  mancha(408, 420, 450, 515, 0x9c7074, 1);
  mancha(358, 366, 425, 470, 0xa58185, 1);
  mancha(655, 672, 455, 471, 0xc9cbcc, 1);
  mancha(0, 85, 572, 600, 0xb09fa2, 1);
  // block joints
  for (let i = 1; i <= 10; i++) {
    const y = L + i * 0.4;
    pano('frente', 0.03, W, y - 0.009, y + 0.009, -0.013, 'liso', JUNTA);
  }
  for (let i = 1; i < 48; i++) {
    const x = i * 0.396;
    pano('frente', x - 0.008, x + 0.008, L, H, -0.013, 'liso', JUNTA);
  }

  // ---------- graffiti on the upper wall ----------
  pinta('CBIV', 3.75, 5.45, 4.15, 4.72, 0.1, 0.025, -0.018, 0x62a9c4, 0x35607a);
  pinta('KROMOS', 5.62, 11.4, 4.13, 5.3, 0.25, 0.07, -0.018, 0xd6922e, 0x17150f);
  pinta('CHOK', 11.65, 15.2, 4.15, 5.25, 0.23, 0.05, -0.018, 0xc6c8ca, 0x34363c);
  pinta('METS', 15.2, 18.95, 4.15, 5.45, 0.25, 0.05, -0.018, 0xc6c8ca, 0x34363c);
  pinta('OS', 2.1, 3.6, 4.15, 4.75, 0.1, 0.025, -0.018, 0xc2b4b6, 0x7f7a80);

  // ---------- ground floor glazing ----------
  const vidrios = [0x66777f, 0x343c44, 0x2c333b, 0x39434c];
  vanos.forEach(([a, b], i) => {
    caja(a, b, 0, 0.3, 0.05, 0.3, 'concreto', AZULOSC);
    ventana('frente', a, b, 2.3, L, 0.3, { vidrio: vidrios[i], marco: 0x3f5682, grosor: 0.09, saliente: 0.08, nx: i === 3 ? 3 : 2, ny: 1 });
    ventana('frente', a, b, 0.3, 2.2, 0.3, { vidrio: 0x2e3845, marco: 0x3f5682, grosor: 0.09, saliente: 0.08, nx: 3, ny: 1 });
    caja(a, b, 2.17, 2.33, 0.08, 0.3, 'metal', 0x44598a);
  });
  pano('frente', 15.72, 17.12, 2.4, 4.0, 0.2, 'liso', 0x55788d);

  // side corner bay
  caja(0.05, 0.3, 0, 0.3, 0.4, zVent, 'concreto', AZULOSC);
  ventana('izq', 0.4, zVent, 0.3, L, 0.3, { vidrio: 0x3b464e, marco: 0x3f5682, grosor: 0.09, saliente: 0.08, nx: 3, ny: 2 });

  // graffiti on the glazing
  const zg = 0.17;
  pinta('SMC', 9.6, 13.8, 2.42, 3.98, 0.3, 0.06, zg, 0xb9bcbe, 0x101114);
  pinta('AVISA', 5.3, 8.95, 2.45, 3.85, 0.13, 0.03, zg, 0xa9ae86, 0x3d453f);
  pinta('OA', 5.2, 8.6, 0.5, 2.1, 0.14, 0.03, zg, 0x9fb0c4, 0x26304a);
  pinta('VLS', 9.8, 13.6, 0.5, 2.1, 0.15, 0.03, zg, 0x8fa3bf, 0x26304a);
  pinta('ORS', 14.5, 18.3, 0.5, 2.1, 0.22, 0.04, zg, 0x9aa9bd, 0x1c2438);
  pinta('MVERSOS', 0.7, 4.2, 2.42, 2.85, 0.06, 0, zg, 0xc3c7c8, 0);
  const cara = (cx, cy, r) => {
    for (let k = 0; k < 8; k++) {
      const t = k * Math.PI / 4, u = t + Math.PI / 4;
      cuad([cx, cy, zg], [cx + r * Math.cos(t), cy + r * Math.sin(t), zg],
        [cx + r * Math.cos((t + u) / 2), cy + r * Math.sin((t + u) / 2), zg],
        [cx + r * Math.cos(u), cy + r * Math.sin(u), zg], 'liso', 0xb4b7b8);
    }
    trazo(cx - r * 0.4, cy + r * 0.25, cx - r * 0.2, cy + r * 0.25, r * 0.25, zg - 0.01, 0x17181b);
    trazo(cx + r * 0.2, cy + r * 0.25, cx + r * 0.4, cy + r * 0.25, r * 0.25, zg - 0.01, 0x17181b);
    trazo(cx - r * 0.4, cy - r * 0.35, cx + r * 0.4, cy - r * 0.35, r * 0.15, zg - 0.01, 0x17181b);
  };
  cara(1.3, 3.4, 0.42);
  cara(15.0, 3.3, 0.55);
  cara(17.85, 3.25, 0.5);

  // vertical lettering on the right pillar
  'ALARMA'.split('').forEach((l, i) =>
    pinta(l, 18.65, 18.95, 3.6 - i * 0.42, 3.95 - i * 0.42, 0.05, 0, -0.012, 0xd5d9de, 0));

  // ---------- diamond security mesh ----------
  const malla = (a0, a1, y0, y1, punto) => {
    const h = y1 - y0, s = 0.36, w = 0.014;
    for (let c = a0 - h + s / 2; c < a1; c += s) {
      const u0 = Math.max(a0, c), u1 = Math.min(a1, c + h);
      if (u1 - u0 < 0.05) continue;
      const v0 = y0 + (u0 - c), v1 = y0 + (u1 - c);
      cuad(punto(u0, v0 - w), punto(u1, v1 - w), punto(u1, v1 + w), punto(u0, v0 + w), 'liso', MALLA);
      const q0 = y0 + y1 - v0, q1 = y0 + y1 - v1;
      cuad(punto(u0, q0 - w), punto(u1, q1 - w), punto(u1, q1 + w), punto(u0, q0 + w), 'liso', MALLA);
    }
  };
  for (const [a, b] of vanos) {
    malla(a, b, 0.32, L - 0.02, (u, v) => [u, v, 0.1]);
    const m = (a + b) / 2;
    caja(m - 0.03, m + 0.03, 0.3, L, 0.08, 0.14, 'metal', 0x44598a);
  }
  malla(0.4, zVent, 0.32, L - 0.02, (u, v) => [0.1, v, u]);
  for (const z of [2.0, 3.6]) caja(0.08, 0.14, 0.3, L, z, z + 0.06, 'metal', 0x44598a);

  // ---------- top of the wall: coping, rebar stubs, small steel truss ----------
  caja(0.03, W, H, H + 0.05, 0, 0.3, 'concreto', 0x59647c);
  for (let i = 0; i < 20; i++) {
    const x = 0.5 + i * 0.95;
    caja(x - 0.015, x + 0.015, H, H + 0.24, 0.13, 0.16, 'metal', 0x4a4d52);
  }
  const barra = (x0, y0, x1, y1) => trazo(x0, y0, x1, y1, 0.05, 0.8, 0x34373b);
  for (const x of [9.7, 10.8]) caja(x - 0.03, x + 0.03, 5.95, 8.45, 0.77, 0.83, 'metal', 0x34373b);
  barra(9.6, 8.42, 10.9, 8.42);
  barra(9.6, 8.42, 10.25, 8.68);
  barra(10.25, 8.68, 10.9, 8.42);
  barra(10.25, 8.42, 10.25, 8.68);
  barra(9.95, 8.42, 10.25, 8.68);
  barra(10.55, 8.42, 10.25, 8.68);

  // ---------- back wall ----------
  pano('fondo', 7.8, 11.2, 0, 3.2, 43.44, 'metal', 0x6f777d);
  for (let i = 1; i < 8; i++)
    pano('fondo', 7.8, 11.2, i * 0.4 - 0.015, i * 0.4 + 0.015, 43.455, 'liso', 0x555c61);
  for (const x of [2, 4.7, 12.8, 15.5])
    ventana('fondo', x, x + 1.6, 4.2, 5.1, 43.42, { vidrio: 0x45525a, marco: 0x6a6f73, nx: 2, ny: 1 });
}
