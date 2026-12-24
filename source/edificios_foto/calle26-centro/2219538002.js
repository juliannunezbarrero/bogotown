export const medidas = { ancho: 5.4, fondo: 5.0, alto: 4.92 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x1f3d2c, VERDE_OSC = 0x14271f, LIMA = 0x8fae2c, HOJA = 0x4d7a2b;
  const MORADO = 0x4b3488, VIOLETA = 0x7154b4, LILA = 0x9a7fd0, NOCHE = 0x231a45;
  const LADRILLO = 0x9a5a40, NEGRO = 0x1b1c1e, ORO = 0xd9b545, GRIS = 0x8b8a84, ALAMBRE = 0x9b9d9e;
  const H = 3.5, HL = 3.0;

  // ---------- volumes ----------
  caja(0.1, 5.4, 0, HL, 0.1, 5.0, 'concreto', GRIS);
  caja(0, 5.4, 0, H, 0, 0.2, 'liso', VERDE);          // tall mural wall
  caja(0.04, 0.2, 0, HL, 0.2, 5.0, 'liso', VERDE);    // left mural wall
  caja(0.04, 0.2, HL, H, 0.2, 0.42, 'liso', VERDE);   // corner return
  caja(0.08, 3.9, 2.9, 4.68, 0.35, 4.97, 'ladrillo', LADRILLO); // brick room

  // ---------- mural drawing helpers ----------
  const frente = (u, y, d) => [u, y, -d];
  const izq = (u, y, d) => [0.04 - d, y, u];
  const q = (f, a, b, c, e, d, col) =>
    cuad(f(a[0], a[1], d), f(b[0], b[1], d), f(c[0], c[1], d), f(e[0], e[1], d), 'liso', col);
  const trazo = (f, u0, y0, u1, y1, w, d, col) => {
    const dx = u1 - u0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    q(f, [u0 + nx, y0 + ny], [u1 + nx, y1 + ny], [u1 - nx, y1 - ny], [u0 - nx, y0 - ny], d, col);
  };
  const curva = (f, cx, cy, rx, ry, a0, a1, n, w, d, col) => {
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
      trazo(f, cx + rx * Math.cos(a), cy + ry * Math.sin(a), cx + rx * Math.cos(b), cy + ry * Math.sin(b), w, d, col);
    }
  };
  const elipse = (f, cx, cy, rx, ry, d, col) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = -1.45 + 2.9 * i / n, b = -1.45 + 2.9 * (i + 1) / n;
      const ra = rx * Math.cos(a), rb = rx * Math.cos(b);
      const ya = cy + ry * Math.sin(a), yb = cy + ry * Math.sin(b);
      q(f, [cx - ra, ya], [cx + ra, ya], [cx + rb, yb], [cx - rb, yb], d, col);
    }
  };
  const rombo = (f, cx, cy, rx, ry, d, col) =>
    q(f, [cx - rx, cy], [cx, cy - ry], [cx + rx, cy], [cx, cy + ry], d, col);
  const destello = (f, cx, cy, r) => {
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 6 + 0.2, l = r * (k % 2 ? 0.72 : 1), w = r * 0.17;
      const c = Math.cos(a), s = Math.sin(a);
      q(f, [cx - l * c, cy - l * s], [cx + w * s, cy - w * c], [cx + l * c, cy + l * s], [cx - w * s, cy + w * c],
        0.006 + k * 0.0006, k % 2 ? LIMA : HOJA);
    }
    rombo(f, cx, cy, r * 0.3, r * 0.26, 0.011, LIMA);
  };

  // ---------- front mural ----------
  pano('frente', 0, 5.4, 0, 0.16, -0.004, 'liso', VERDE_OSC);
  for (let i = 1; i < 6; i++) pano('frente', 0, 5.4, i * 0.58, i * 0.58 + 0.012, -0.003, 'liso', 0x1a3325);
  [[0.75, 3.24, 0.26], [1.75, 3.2, 0.25], [2.45, 2.95, 0.27], [3.75, 3.23, 0.24], [4.6, 3.2, 0.25],
   [0.22, 2.55, 0.22], [0.2, 1.6, 0.24], [0.22, 0.7, 0.22], [2.4, 2.05, 0.24], [1.8, 1.05, 0.32],
   [2.35, 0.45, 0.2], [1.2, 0.29, 0.18], [4.45, 2.55, 0.28], [4.55, 1.75, 0.3], [4.65, 0.85, 0.28],
   [3.55, 0.45, 0.24], [4.15, 0.3, 0.17], [3.45, 1.65, 0.2], [5.2, 3.25, 0.19]
  ].forEach(s => destello(frente, s[0], s[1], s[2]));

  // Wall piers
  caja(0.45, 0.88, 0, 2.5, -0.1, 0, 'liso', MORADO);
  caja(0.45, 0.88, 0, 0.42, -0.104, 0, 'liso', VERDE_OSC);
  caja(2.93, 3.2, 0, 1.75, -0.08, 0, 'liso', 0x3a3069);
  caja(2.93, 3.2, 0, 0.45, -0.084, 0, 'liso', VERDE_OSC);
  caja(4.88, 5.06, 0, 2.55, -0.1, 0, 'liso', 0x211d38);

  // Letter P, woven pattern
  pano('frente', 0.45, 1.34, 0.45, 3.02, -0.014, 'liso', NOCHE);
  pano('frente', 1.34, 1.72, 1.4, 3.02, -0.014, 'liso', NOCHE);
  elipse(frente, 1.7, 2.21, 0.55, 0.81, 0.015, NOCHE);
  for (let i = 0; i < 13; i++) {
    const y = 0.57 + i * 0.195, col = i % 2 ? VIOLETA : MORADO;
    rombo(frente, 1.0, y, 0.17, 0.085, 0.018, col);
    rombo(frente, 1.24, y, 0.14, 0.085, 0.018, col);
    if (y > 2.52) {
      rombo(frente, 0.6, y, 0.15, 0.085, 0.018, col);
      rombo(frente, 0.82, y, 0.13, 0.085, 0.018, col);
    }
    if (y > 2.55 || (y > 1.42 && y < 1.8)) {
      rombo(frente, 1.5, y, 0.17, 0.085, 0.018, col);
      rombo(frente, 1.78, y, 0.15, 0.085, 0.018, col);
    }
  }
  for (let i = 0; i < 10; i++) {
    const y = 0.53 + i * 0.205;
    q(frente, [0.46, y - 0.06], [0.87, y - 0.03], [0.87, y + 0.06], [0.46, y + 0.03], 0.112, i % 2 ? VIOLETA : LILA);
  }
  pano('frente', 0.45, 0.88, 2.46, 2.5, -0.115, 'liso', LILA);
  elipse(frente, 1.52, 2.18, 0.17, 0.32, 0.02, VERDE);
  for (let i = 0; i < 5; i++)
    curva(frente, 1.68, 2.2, 0.28 + i * 0.055, 0.42 + i * 0.075, -1.2, 1.3, 8, 0.022, 0.021, i % 2 ? LILA : MORADO);
  curva(frente, 1.72, 2.05, 0.36, 0.3, 0.4, 2.9, 8, 0.018, 0.024, 0xc4b6df);
  curva(frente, 1.8, 2.5, 0.3, 0.28, 3.3, 5.6, 7, 0.015, 0.024, 0xc4b6df);

  // Letter A, formed by two embracing women
  q(frente, [2.62, 0.55], [3.02, 0.55], [3.42, 2.6], [3.12, 2.9], 0.014, MORADO);
  q(frente, [3.95, 0.55], [4.5, 0.55], [3.88, 2.65], [3.42, 2.9], 0.014, MORADO);
  q(frente, [2.8, 1.0], [4.3, 0.95], [4.12, 1.55], [2.95, 1.55], 0.015, 0x5a4099);
  elipse(frente, 3.42, 2.62, 0.42, 0.45, 0.016, NOCHE);
  q(frente, [3.55, 2.75], [3.86, 2.6], [4.12, 1.75], [3.85, 1.7], 0.0165, NOCHE);
  elipse(frente, 3.4, 2.43, 0.22, 0.32, 0.019, VIOLETA);
  elipse(frente, 3.34, 2.42, 0.11, 0.23, 0.021, LILA);
  elipse(frente, 3.83, 1.97, 0.27, 0.31, 0.02, NOCHE);
  elipse(frente, 3.76, 1.88, 0.19, 0.25, 0.022, VIOLETA);
  elipse(frente, 3.71, 1.87, 0.09, 0.18, 0.024, LILA);
  trazo(frente, 3.27, 2.48, 3.36, 2.46, 0.022, 0.025, NOCHE);
  trazo(frente, 3.45, 2.46, 3.54, 2.48, 0.022, 0.025, NOCHE);
  trazo(frente, 3.35, 2.26, 3.46, 2.27, 0.028, 0.025, 0x5a3078);
  trazo(frente, 3.63, 1.92, 3.71, 1.9, 0.02, 0.026, NOCHE);
  trazo(frente, 3.79, 1.9, 3.87, 1.92, 0.02, 0.026, NOCHE);
  trazo(frente, 3.7, 1.74, 3.79, 1.75, 0.024, 0.026, 0x5a3078);
  trazo(frente, 2.8, 1.15, 3.98, 1.12, 0.2, 0.085, VIOLETA);
  trazo(frente, 4.3, 0.95, 3.72, 1.28, 0.17, 0.086, LILA);
  for (let i = 0; i < 4; i++) trazo(frente, 3.72 + i * 0.05, 1.22 - i * 0.055, 3.52 + i * 0.04, 1.15 - i * 0.045, 0.03, 0.088, LILA);
  trazo(frente, 2.72, 0.72, 3.05, 2.05, 0.09, 0.017, VIOLETA);
  trazo(frente, 4.33, 0.68, 3.98, 1.65, 0.12, 0.018, VIOLETA);
  curva(frente, 3.52, 2.63, 0.4, 0.38, 0.1, 2.5, 9, 0.016, 0.027, 0xb8a0b8);
  curva(frente, 3.95, 2.1, 0.22, 0.5, -0.9, 1.4, 8, 0.014, 0.027, 0xb8a0b8);
  curva(frente, 2.78, 0.62, 0.17, 0.13, 0, 5, 8, 0.014, 0.019, 0xb9c4b0);

  // Start of letter R at the right end
  pano('frente', 5.06, 5.4, 0.5, 3.0, -0.014, 'liso', NOCHE);
  for (let i = 0; i < 5; i++) trazo(frente, 5.09 + i * 0.065, 2.35, 5.1 + i * 0.065, 2.98, 0.025, 0.017, i % 2 ? 0x4b52a4 : MORADO);
  q(frente, [5.08, 0.6], [5.27, 0.6], [5.38, 2.0], [5.2, 2.15], 0.018, VIOLETA);
  q(frente, [5.12, 1.9], [5.38, 2.05], [5.38, 2.45], [5.2, 2.4], 0.019, LILA);
  curva(frente, 5.24, 1.35, 0.13, 0.3, 0.4, 5.2, 8, 0.02, 0.022, LILA);
  curva(frente, 5.23, 2.55, 0.14, 0.15, 0.2, 3.0, 7, 0.025, 0.022, 0x73b5d0);

  // ---------- left side mural ----------
  pano('izq', 0.2, 5, 0, 0.16, 0.036, 'liso', VERDE_OSC);
  [[0.55, 2.55, 0.28], [0.5, 1.5, 0.28], [0.6, 0.55, 0.26], [2.45, 2.65, 0.24], [2.5, 1.55, 0.26],
   [2.4, 0.5, 0.26], [4.7, 2.5, 0.25], [4.7, 1.3, 0.25], [3.6, 0.35, 0.2], [1.5, 2.8, 0.18], [3.6, 2.78, 0.18]
  ].forEach(s => destello(izq, s[0], s[1], s[2]));
  // Letter E, its stem toward the back
  q(izq, [1.75, 0.45], [2.1, 0.45], [2.1, 2.6], [1.75, 2.6], 0.014, MORADO);
  for (let k = 0; k < 3; k++) {
    const y = 0.45 + k * 0.89;
    q(izq, [0.95, y], [1.76, y], [1.76, y + 0.37], [0.95, y + 0.37], 0.014, MORADO);
    for (let i = 0; i < 4; i++) rombo(izq, 1.07 + i * 0.23, y + 0.185, 0.11, 0.15, 0.018, i % 2 ? LILA : VIOLETA);
  }
  for (let i = 0; i < 8; i++) rombo(izq, 1.93, 0.62 + i * 0.25, 0.15, 0.1, 0.019, i % 2 ? VIOLETA : LILA);
  // Violet figure
  q(izq, [2.95, 0.45], [3.35, 0.45], [3.55, 2.2], [3.1, 2.4], 0.014, MORADO);
  q(izq, [3.85, 0.45], [4.3, 0.45], [4.15, 2.4], [3.65, 2.2], 0.014, MORADO);
  elipse(izq, 3.62, 2.1, 0.45, 0.5, 0.016, NOCHE);
  elipse(izq, 3.62, 2.05, 0.24, 0.36, 0.02, VIOLETA);
  trazo(izq, 3.0, 1.05, 4.2, 1.2, 0.22, 0.018, VIOLETA);
  curva(izq, 3.62, 2.05, 0.38, 0.45, 0, 3.1, 9, 0.025, 0.022, LILA);

  // ---------- black sign on the brick side ----------
  caja(0.05, 0.1, HL, 4.64, 0.42, 4.95, 'liso', NEGRO);
  aviso('izq', 2.75, 4.75, 3.92, 4.52, 0.04, '1456', {fondo: NEGRO, tinta: ORO});
  aviso('izq', 2.75, 4.75, 3.5, 3.82, 0.04, 'Líderes', {fondo: NEGRO, tinta: ORO});
  aviso('izq', 0.65, 2.55, 4.18, 4.48, 0.04, 'Pérdidas', {fondo: NEGRO, tinta: ORO});
  aviso('izq', 0.65, 2.55, 3.87, 4.15, 0.04, 'invaluables', {fondo: NEGRO, tinta: ORO});
  aviso('izq', 0.65, 2.55, 3.56, 3.84, 0.04, 'para la comunidad', {fondo: NEGRO, tinta: ORO});

  // ---------- upper brick window ----------
  ventana('frente', 1.42, 2.72, 3.4, 4.38, 0.35, {vidrio: 0x2b3030, marco: 0x3b2b24, grosor: 0.06, saliente: 0.04, nx: 2, ny: 1});
  caja(1.32, 2.82, 4.38, 4.48, 0.31, 0.36, 'concreto', 0x765143);
  for (let i = 0; i < 8; i++) {
    const x = 1.52 + i * 0.156;
    caja(x, x + 0.018, 3.4, 4.38, 0.3, 0.35, 'metal', 0x403a35);
  }
  // Weathered brick courses
  for (let i = 0; i < 4; i++) {
    const y = 3.62 + i * 0.25;
    pano('frente', 0.12, 1.3, y, y + 0.018, 0.345, 'ladrillo', 0x71402f);
    pano('frente', 2.84, 3.86, y, y + 0.018, 0.345, 'ladrillo', 0x71402f);
  }

  // ---------- corrugated roof, falling gently to the back ----------
  caja(0.08, 3.9, 4.66, 4.83, 0.35, 0.43, 'ladrillo', 0x7c4a37);
  cuad([0.08, 4.66, 0.35], [0.08, 4.66, 4.97], [0.08, 4.72, 4.97], [0.08, 4.85, 0.35], 'ladrillo', LADRILLO);
  cuad([3.9, 4.66, 0.35], [3.9, 4.66, 4.97], [3.9, 4.72, 4.97], [3.9, 4.85, 0.35], 'ladrillo', LADRILLO);
  const ondas = 48, paso = 4.0 / ondas;
  for (let i = 0; i < ondas; i++) {
    const a = i * paso, b = a + paso;
    const ha = i % 2 ? 0.055 : 0, hb = i % 2 ? 0 : 0.055;
    cuad([a, 4.83 + ha, 0.2], [b, 4.83 + hb, 0.2], [b, 4.69 + hb, 5.0], [a, 4.69 + ha, 5.0],
      'metal', i % 2 ? 0x77776c : 0x64675e);
  }

  // ---------- low rear roof and wall coping ----------
  techo(3.9, 5.4, 0.2, 5.0, HL + 0.008, 'concreto', 0x77766f);
  caja(0, 5.4, H, H + 0.03, 0, 0.2, 'concreto', 0x5c6556);

  // ---------- barbed-wire coils ----------
  const alambre = (n, lado, x0, x1, r, yb, zc) => {
    let ant = null;
    for (let i = 0; i <= n * lado; i++) {
      const a = i * 2 * Math.PI / lado - Math.PI / 2;
      const p = [x0 + (x1 - x0) * i / (n * lado), yb + r + r * Math.sin(a), zc + r * Math.cos(a)];
      if (ant) cuad(ant, p, [p[0] + 0.012, p[1] + 0.008, p[2]], [ant[0] + 0.012, ant[1] + 0.008, ant[2]], 'metal', ALAMBRE);
      ant = p;
    }
  };
  alambre(6, 10, 0.03, 0.75, 0.17, H + 0.02, 0.18);
  alambre(26, 8, 0.75, 5.36, 0.085, H + 0.02, 0.1);
}
