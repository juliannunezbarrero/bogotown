export const medidas = { ancho: 9.1, fondo: 7.0, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.1, D = 7.0;
  const BL = 0xe4e4e3, BL2 = 0xd3d3d1, JUNTA = 0xb9babb, CON = 0x9a9283;
  const MARR = 0x3a2420, MARR2 = 0x4a2e28, ROJO = 0x7d3a2e, NEGRO = 0x15161a;
  const F = 0.45;    // shop floor level, on top of the plinth
  const S = 2.85;    // top of the shutters
  const L = 3.2;     // top of the shutter boxes
  const T = 6.6;     // top of the front wall

  // ---------- main volume ----------
  caja(0, W, 0, 6.05, 0.2, D, 'liso', BL2);
  caja(0, W, L, T, 0, 0.2, 'liso', BL);
  caja(0, W, 0, F, 0, 0.2, 'concreto', CON);

  // side and rear parapets
  caja(0, 0.18, 6.05, 6.5, 0.2, D, 'liso', BL2);
  caja(W - 0.18, W, 6.05, 6.5, 0.2, D, 'ladrillo', 0x8a4a3c);
  caja(0.18, W - 0.18, 6.05, 6.2, D - 0.18, D, 'liso', BL2);

  // low sheet roof hidden behind the front wall, with ribs
  inclinado(0.18, W - 0.18, 6.45, 0.2, 6.1, D - 0.18, 'metal', 0x85827c);
  for (let i = 1; i < 15; i++) {
    const x = 0.18 + i * 0.583;
    inclinado(x - 0.04, x + 0.04, 6.47, 0.2, 6.12, D - 0.18, 'metal', 0x6d6a65);
  }

  // ---------- pillars and shutters ----------
  const vanos = [[0.62, 3.35], [3.5, 5.53], [5.7, 8.43]];
  caja(0, 0.62, F, L, 0, 0.2, 'liso', BL);
  caja(3.35, 3.5, F, L, 0, 0.2, 'liso', BL);
  caja(5.53, 5.7, F, L, 0, 0.2, 'liso', BL);
  caja(8.43, W, F, L, 0, 0.2, 'liso', BL);

  vanos.forEach((v, k) => {
    const a = v[0], b = v[1];
    // Shopfront glazing assumed behind the closed shutters (not visible in the photos)
    pano('frente', a, b, F, S, 0.19, 'vidrio', 0x241a18);
    const n = 24, h = (S - F) / n;
    for (let i = 0; i < n; i++) {
      caja(a, b, F + i * h, F + (i + 1) * h - 0.012, 0.09, 0.2, 'metal', i % 2 ? MARR : MARR2);
    }
    // side guides and bottom rail
    caja(a, a + 0.05, F, S, 0.05, 0.2, 'metal', 0x2b1b18);
    caja(b - 0.05, b, F, S, 0.05, 0.2, 'metal', 0x2b1b18);
    caja(a, b, F, F + 0.07, 0.07, 0.2, 'metal', 0x2b1b18);
    // roller box: the middle one is white, the others brown
    caja(a, b, S, L, k === 1 ? -0.12 : -0.03, 0.2, 'metal', k === 1 ? 0xd9d9d6 : 0x4b2c27);
  });

  // thin projecting ledge above the shutters
  caja(0.45, 3.42, L, L + 0.07, -0.28, 0.02, 'liso', 0xcfcfcb);
  caja(3.42, 5.62, L, L + 0.07, -0.32, 0.02, 'liso', 0xe6e6e3);
  caja(5.62, 8.55, L, L + 0.07, -0.28, 0.02, 'liso', 0xcfcfcb);

  // ---------- graffiti ----------
  const linea = (pts, g, z, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const p = pts[i], q = pts[i + 1];
      const dx = q[0] - p[0], dy = q[1] - p[1];
      const l = Math.sqrt(dx * dx + dy * dy);
      if (l < 0.001) continue;
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad([p[0] + nx, p[1] + ny, z], [q[0] + nx, q[1] + ny, z],
           [q[0] - nx, q[1] - ny, z], [p[0] - nx, p[1] - ny, z], 'liso', col);
    }
  };
  const mancha = (cx, cy, rx, ry, lob, amp, relleno, borde, z) => {
    const n = 24, pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n * Math.PI * 2;
      const r = 1 + amp * Math.cos(lob * t);
      pts.push([cx + rx * r * Math.cos(t), cy + ry * r * Math.sin(t)]);
    }
    for (let i = 0; i < n; i += 2) {
      cuad([cx, cy, z], [pts[i][0], pts[i][1], z], [pts[i + 1][0], pts[i + 1][1], z],
           [pts[i + 2][0], pts[i + 2][1], z], 'liso', relleno);
    }
    linea(pts, 0.04, z - 0.006, borde);
  };
  const arco = (cx, cy, rx, ry, t0, t1, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const t = t0 + (t1 - t0) * i / n;
      r.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return r;
  };
  const Z = 0.08, ZL = 0.068, ROSA = 0xb8705c, CLARO = 0xc9c4c0, CYAN = 0xa9c9cf;

  // left shutter: black letters with salmon outline inside a pale halo
  linea(arco(1.98, 1.65, 1.2, 0.98, 0.35, 2.8, 14), 0.05, Z, CLARO);
  linea(arco(1.98, 1.55, 1.2, 0.85, 3.5, 5.9, 14), 0.05, Z, CLARO);
  mancha(1.2, 1.72, 0.4, 0.5, 4, 0.13, NEGRO, ROSA, Z);
  mancha(1.95, 1.75, 0.43, 0.52, 5, 0.12, NEGRO, ROSA, Z - 0.004);
  mancha(2.7, 1.8, 0.4, 0.5, 4, 0.14, NEGRO, ROSA, Z);
  linea([[1.0, 1.45], [1.05, 2.0], [1.2, 1.7], [1.35, 2.0], [1.42, 1.45]], 0.04, ZL - 0.01, ROSA);
  linea([[1.75, 1.4], [1.8, 2.05], [2.12, 1.95], [1.85, 1.75], [2.15, 1.4]], 0.04, ZL - 0.01, ROSA);
  linea([[2.5, 2.05], [2.88, 2.0], [2.55, 1.55], [2.95, 1.5]], 0.04, ZL - 0.01, ROSA);
  linea([[2.5, 0.85], [2.58, 1.0], [2.66, 0.85], [2.48, 0.95], [2.68, 0.95], [2.5, 0.85]], 0.025, Z, ROSA);

  // middle shutter: flower-like bubble
  mancha(4.5, 1.72, 0.76, 0.78, 7, 0.13, NEGRO, 0xc4a79f, Z);
  linea(arco(4.25, 1.95, 0.24, 0.26, 0, 6.283, 12), 0.03, ZL, ROSA);
  linea(arco(4.75, 1.98, 0.24, 0.26, 0, 6.283, 12), 0.03, ZL, ROSA);
  linea(arco(4.5, 1.5, 0.3, 0.26, 0, 6.283, 12), 0.03, ZL, ROSA);
  linea([[3.7, 2.3], [3.85, 1.95], [3.65, 1.75], [3.85, 1.4]], 0.035, Z, CLARO);
  linea([[5.35, 2.35], [5.15, 2.0], [5.4, 1.75], [5.15, 1.35]], 0.035, Z, ROSA);
  linea([[3.75, 1.35], [3.75, 0.7]], 0.04, Z, CLARO);
  linea([[5.2, 1.3], [5.2, 0.8]], 0.04, Z, CLARO);

  // right shutter: head with cap, pale blue outline and green shadow
  mancha(7.72, 1.65, 0.48, 0.78, 3, 0.08, 0x2f4a2b, 0x5f8a4a, Z);
  mancha(7.05, 1.75, 0.76, 0.76, 2, 0.05, NEGRO, CYAN, Z - 0.004);
  mancha(6.55, 1.5, 0.6, 0.27, 2, 0.08, NEGRO, CYAN, Z - 0.012);
  linea([[6.4, 1.2], [6.1, 0.82], [7.3, 0.82], [7.6, 1.2]], 0.045, ZL - 0.012, CYAN);
  linea([[6.3, 1.02], [7.42, 1.02]], 0.03, ZL - 0.012, CYAN);
  for (let i = 0; i < 6; i++) {
    linea([[6.4 + i * 0.17, 0.84], [6.44 + i * 0.17, 1.14]], 0.025, ZL - 0.012, CYAN);
  }
  linea(arco(7.05, 1.8, 0.35, 0.68, 0.1, 3.04, 10), 0.03, ZL - 0.008, CYAN);
  linea([[7.05, 2.5], [7.05, 1.85]], 0.03, ZL - 0.008, CYAN);
  linea(arco(7.45, 1.55, 0.13, 0.2, 0, 6.283, 10), 0.03, ZL - 0.008, CYAN);
  for (let i = 0; i < 5; i++) {
    linea([[8.12, 2.3 - i * 0.28], [8.24, 2.42 - i * 0.28], [8.2, 2.2 - i * 0.28], [8.34, 2.32 - i * 0.28]], 0.022, Z, 0x8a9a6a);
  }

  // black tags on the end pillars
  const zp = -0.008;
  linea([[0.12, 2.5], [0.2, 2.15], [0.31, 2.38], [0.42, 2.15], [0.52, 2.5]], 0.06, zp, NEGRO);
  linea([[0.1, 2.1], [0.24, 2.18], [0.31, 1.95], [0.4, 2.18], [0.54, 2.1]], 0.06, zp, NEGRO);
  linea([[0.2, 2.15], [0.24, 1.8], [0.31, 1.55], [0.39, 1.8], [0.42, 2.15]], 0.05, zp, NEGRO);
  linea([[8.62, 2.3], [8.7, 1.95], [8.78, 2.3], [8.86, 1.95], [8.92, 2.3]], 0.025, zp, 0x55565a);
  linea([[8.64, 1.85], [8.9, 1.85], [8.77, 1.6], [8.64, 1.85]], 0.025, zp, 0x55565a);
  linea([[8.65, 2.75], [8.76, 2.62], [8.88, 2.75]], 0.025, zp, 0x55565a);

  // ---------- painted blockwork joints on the upper wall ----------
  const hil = 9, dh = (T - 0.25 - L - 0.07) / hil;
  for (let j = 0; j < hil; j++) {
    const y = L + 0.07 + j * dh;
    if (j > 0) pano('frente', 0, W, y - 0.007, y + 0.007, -0.006, 'liso', JUNTA);
    for (let i = 0; i < 6; i++) {
      const x = 0.7 + i * 1.55 + (j % 2) * 0.75;
      if (x < W - 0.1) pano('frente', x - 0.006, x + 0.006, y, y + dh, -0.006, 'liso', JUNTA);
    }
  }
  // damp stains below the coping
  for (let i = 0; i < 9; i++) {
    const x = 0.5 + i * 0.98;
    pano('frente', x, x + 0.06, 6.0 - (i % 3) * 0.15, 6.4, -0.008, 'liso', 0xcac9c5);
  }

  // ---------- banner ----------
  caja(0.02, 7.75, 4.12, 5.12, -0.05, 0.02, 'liso', 0xdededc);
  aviso('frente', 0.05, 7.7, 4.15, 5.09, -0.06, '310 6791743 - 313 2114812', { fondo: 0xe2e2e0, tinta: 0x17171a });
  // ties to the right end of the wall
  linea([[7.75, 5.05], [9.05, 5.25]], 0.02, -0.012, 0x77777a);
  linea([[7.75, 4.2], [9.05, 3.95]], 0.02, -0.012, 0x77777a);

  // ---------- coping, brackets and tile remnants ----------
  caja(0, W, T - 0.14, T, -0.04, 0.02, 'metal', 0x55565a);
  caja(0, W, T, T + 0.08, -0.12, 0.28, 'metal', ROJO);
  for (let i = 0; i < 15; i++) {
    const x = 0.35 + i * 0.595;
    caja(x, x + 0.06, T - 0.24, T, -0.09, 0.02, 'liso', 0xe9e9e6);
  }
  const teja = (x0, x1, yA, yB) => {
    const b = T + 0.06;
    const z0 = -0.14, z1 = 0.5;
    cuad([x0, yA, z0], [x1, yB, z0], [x1, yB, z1], [x0, yA, z1], 'ladrillo', 0x8f4030);
    cuad([x0, b, z0], [x1, b, z0], [x1, yB, z0], [x0, yA, z0], 'ladrillo', 0x7a3328);
    cuad([x0, b, z1], [x1, b, z1], [x1, yB, z1], [x0, yA, z1], 'ladrillo', 0x7a3328);
    cuad([x0, b, z0], [x0, b, z1], [x0, yA, z1], [x0, yA, z0], 'ladrillo', 0x7a3328);
    cuad([x1, b, z0], [x1, b, z1], [x1, yB, z1], [x1, yB, z0], 'ladrillo', 0x7a3328);
  };
  teja(0.3, 1.5, 6.74, 6.95);
  teja(7.95, 8.85, 6.95, 6.76);

  // ---------- plinth in front of the shops ----------
  caja(0, 7.35, 0, F - 0.06, -1.4, 0, 'concreto', 0x8c8069);
  caja(0, 7.35, F - 0.06, F, -1.45, 0, 'concreto', 0xa39d8f);
  for (let i = 1; i < 4; i++) {
    pano('frente', i * 1.84 - 0.015, i * 1.84 + 0.015, 0, F - 0.06, -1.408, 'liso', 0x5d5546);
  }
  // sloping access at the right end
  inclinado(7.35, W, 0.06, -1.4, F, 0, 'concreto', 0x8f8b80);
  caja(7.35, W, 0, 0.06, -1.4, 0, 'concreto', 0x857f72);
  cuad([W, 0.06, -1.4], [W, 0.06, 0], [W, F, 0], [W, 0.06, -1.4], 'concreto', 0x857f72);
  caja(8.1, 8.2, 0, 0.25, -0.9, 0, 'concreto', 0xa39d8f);

  // ---------- party walls ----------
  for (let j = 1; j < 9; j++) {
    pano('izq', 0.2, D, j * 0.7 - 0.007, j * 0.7 + 0.007, 0, 'liso', JUNTA);
  }
  pano('der', 0.2, D, 0, 6.05, W, 'ladrillo', 0x87584b);
  pano('der', 0, 0.2, F, T, W, 'liso', 0x96705f);

  // ---------- back (inferred): plain wall, service door, small high windows ----------
  caja(1.0, 1.95, 0, 2.15, D - 0.06, D - 0.005, 'metal', 0x55504a);
  pano('fondo', 1.0, 1.95, 0, 2.15, D, 'metal', 0x55504a);
  rejilla(3.0, 8.4, 3.9, 4.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.3, a1 - 0.3, y0, y1, D - 0.07, { vidrio: 0x3c4850, marco: 0x6a6a68, nx: 2 });
  });
}
