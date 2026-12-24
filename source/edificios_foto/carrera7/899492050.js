export const medidas = { ancho: 20.1, fondo: 32.3, alto: 10 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xeeeeea, BL2 = 0xf7f7f3, OC = 0xb9903f, VE = 0x1f3a30, NE = 0x22252a;
  const VI = 0x3c474e, PI = 0x8d877d, TEJ = [0x9a7862, 0x86654f, 0xa98a73], TB = 0x6f5242;

  // box attached to a wall face, from offset d0 to d1 outwards
  const pieza = (c, a0, a1, y0, y1, p, d0, d1, m, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - d1, p - d0, m, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p + d0, p + d1, m, col);
    else if (c === 'izq') caja(p - d1, p - d0, y0, y1, a0, a1, m, col);
    else caja(p + d0, p + d1, y0, y1, a0, a1, m, col);
  };
  const postigo = (c, a0, a1, y0, y1, p) => {
    pieza(c, a0, a1, y0, y1, p, 0, 0.05, 'liso', VE);
    for (let i = 0; i < 6; i++) {
      const y = y0 + 0.1 + i * (y1 - y0 - 0.2) / 6;
      pieza(c, a0 + 0.06, a1 - 0.06, y, y + 0.08, p, 0.05, 0.075, 'liso', 0x2c4c40);
    }
  };
  const vent = (c, a0, a1, y0, y1, p, nx, ny) => {
    ventana(c, a0, a1, y0, y1, p, { vidrio: VI, marco: BL2, grosor: 0.08, saliente: 0.06, nx, ny });
    pieza(c, a0 - 0.06, a1 + 0.06, y0 - 0.09, y0, p, 0, 0.12, 'liso', BL2);
  };
  const reja = (c, a0, a1, y0, y1, p) => {
    for (const y of [y0, y0 + (y1 - y0) * 0.5, y1 - 0.03]) pieza(c, a0, a1, y, y + 0.03, p, 0, 0.17, 'metal', NE);
    const n = Math.max(3, Math.round((a1 - a0) / 0.19));
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0 - 0.025) * i / n;
      const k = 1 - Math.abs(2 * i / n - 1);
      pieza(c, a, a + 0.025, y0 - 0.05, y1 + 0.08 + 0.25 * k, p, 0.14, 0.17, 'metal', NE);
    }
  };

  // hipped tile roof with eave slab, rafter tails and tile ribs
  const tejado = (x0, x1, z0, z1, y, s) => {
    caja(x0, x1, y - 0.12, y, z0, z1, 'liso', 0xe4e4df);
    const W = x1 - x0, D = z1 - z0, H = Math.min(W, D) / 2;
    const lados = [
      [W, (t, r, e) => [x0 + t, y + s * r + e, z0 + r]],
      [W, (t, r, e) => [x0 + t, y + s * r + e, z1 - r]],
      [D, (t, r, e) => [x0 + r, y + s * r + e, z0 + t]],
      [D, (t, r, e) => [x1 - r, y + s * r + e, z0 + t]]
    ];
    for (const [L, P] of lados) {
      if (L - 2 * H < 0.05) cuad(P(0, 0, 0), P(L / 2, 0, 0), P(L, 0, 0), P(L / 2, H, 0), 'liso', TB);
      else cuad(P(0, 0, 0), P(L, 0, 0), P(L - H, H, 0), P(H, H, 0), 'liso', TB);
      const n = Math.floor(L / 0.36), q = L / n;
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) * q, r = Math.min(t, L - t, H) - 0.02;
        if (r < 0.12) continue;
        const col = TEJ[(i * 7 + (i >> 2)) % 3];
        cuad(P(t - 0.12, 0, 0), P(t, 0, 0.09), P(t, r, 0.09), P(t - 0.12, r, 0), 'liso', col);
        cuad(P(t, 0, 0.09), P(t + 0.12, 0, 0), P(t + 0.12, r, 0), P(t, r, 0.09), 'liso', col);
      }
    }
    const yr = y + s * H;
    if (W > D) caja(x0 + H, x1 - H, yr - 0.1, yr + 0.12, z0 + H - 0.12, z0 + H + 0.12, 'liso', TEJ[0]);
    else caja(x0 + H - 0.12, x0 + H + 0.12, yr - 0.1, yr + 0.12, z0 + H, z1 - H, 'liso', TEJ[0]);
  };
  const canes = (c, a0, a1, y, p, v) => {
    const n = Math.round((a1 - a0) / 0.6);
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0 - 0.1) * i / n;
      pieza(c, a, a + 0.1, y - 0.26, y - 0.12, p, 0, v, 'liso', 0xd2d1ca);
    }
  };

  // ---------- volumes ----------
  caja(0.6, 6.4, 0, 6.0, 0.9, 14.5, 'liso', BL);     // left wing
  caja(6.4, 13, 0, 6.45, 0, 9.2, 'liso', BL);        // main front body
  caja(6.4, 16, 0, 6.15, 9, 14.5, 'liso', BL);       // projecting middle body
  caja(5, 15.2, 0, 5.95, 14.5, 22, 'liso', BL);      // rear wing
  // stone plinth
  pieza('frente', 0.6, 6.4, 0, 0.35, 0.9, 0, 0.05, 'concreto', PI);
  pieza('frente', 6.4, 13.05, 0, 0.35, 0, 0, 0.05, 'concreto', PI);
  pieza('der', 0, 9, 0, 0.35, 13, 0, 0.05, 'concreto', PI);
  pieza('frente', 13, 16.05, 0, 0.35, 9, 0, 0.05, 'concreto', PI);
  pieza('der', 9, 14.5, 0, 0.35, 16, 0, 0.05, 'concreto', PI);
  pieza('der', 14.5, 22, 0, 0.35, 15.2, 0, 0.05, 'concreto', PI);
  // ochre string course
  const yb = 4.2;
  pieza('frente', 0.6, 6.4, yb - 0.1, yb, 0.9, 0, 0.06, 'liso', OC);
  pieza('frente', 6.4, 13.06, yb, yb + 0.1, 0, 0, 0.06, 'liso', OC);
  pieza('der', 0, 9, yb, yb + 0.1, 13, 0, 0.06, 'liso', OC);
  pieza('izq', 0.9, 14.5, yb - 0.1, yb, 0.6, 0, 0.06, 'liso', OC);

  // ---------- roofs ----------
  tejado(0, 7.4, 0.3, 15, 6.12, 0.36);
  tejado(5.8, 13.6, -1.0, 9.9, 6.57, 0.36);
  tejado(6, 16.6, 8.4, 15.1, 6.27, 0.36);
  tejado(4.4, 15.8, 13.9, 22.6, 6.07, 0.34);
  canes('frente', 0.7, 6.3, 6.12, 0.9, 0.5);
  canes('frente', 6.5, 12.9, 6.57, 0, 0.9);
  canes('der', 0.1, 8.9, 6.57, 13, 0.5);
  canes('frente', 13.6, 15.9, 6.27, 9, 0.5);
  canes('der', 9.1, 14.4, 6.27, 16, 0.5);
  canes('der', 14.7, 21.9, 6.07, 15.2, 0.5);

  // ---------- bay window ----------
  const b0 = 7.3, b1 = 11.6, bz = -0.8;
  caja(b0, b1, 3.3, 6.45, bz, 0, 'liso', BL2);
  caja(b0 - 0.06, b1 + 0.06, 3.22, 3.32, bz - 0.06, 0, 'liso', BL2);
  caja(b0 - 0.06, b1 + 0.06, 4.3, 4.42, bz - 0.07, 0, 'liso', OC);
  caja(b0 - 0.05, b1 + 0.05, 6.25, 6.45, bz - 0.06, 0, 'liso', BL2);
  for (let i = 0; i < 4; i++) {
    const x = b0 + 0.08 + i * (b1 - b0 - 0.56) / 3;
    caja(x, x + 0.4, 3.08, 3.22, bz + 0.05, 0, 'liso', OC);
    caja(x, x + 0.4, 2.93, 3.08, bz + 0.38, 0, 'liso', OC);
  }
  const cuadro = (c, a0, a1, y0, y1, p) => {
    const g = 0.055;
    pieza(c, a0, a1, y0, y0 + g, p, 0, 0.03, 'liso', OC);
    pieza(c, a0, a1, y1 - g, y1, p, 0, 0.03, 'liso', OC);
    pieza(c, a0, a0 + g, y0 + g, y1 - g, p, 0, 0.03, 'liso', OC);
    pieza(c, a1 - g, a1, y0 + g, y1 - g, p, 0, 0.03, 'liso', OC);
  };
  rejilla(b0 + 0.08, b1 - 0.08, 3.45, 4.2, 3, 1, (a0, a1, y0, y1) => {
    cuadro('frente', a0 + 0.1, a1 - 0.1, y0, y1, bz);
  }, { margenX: 0, margenY: 0 });
  rejilla(b0 + 0.08, b1 - 0.08, 4.55, 6.18, 3, 1, (a0, a1, y0, y1) => {
    vent('frente', a0 + 0.12, a1 - 0.12, y0, y1, bz, 3, 4);
  }, { margenX: 0, margenY: 0 });
  for (const [c, p] of [['izq', b0], ['der', b1]]) {
    cuadro(c, bz + 0.12, -0.12, 3.45, 4.2, p);
    ventana(c, bz + 0.15, -0.15, 4.55, 6.18, p, { vidrio: VI, marco: BL2, nx: 1, ny: 4 });
  }
  // wrought-iron emblem on the central panel
  const ex = (b0 + b1) / 2;
  caja(ex - 0.02, ex + 0.02, 3.55, 4.1, bz - 0.06, bz, 'metal', NE);
  caja(ex - 0.24, ex + 0.24, 3.8, 3.84, bz - 0.06, bz, 'metal', NE);
  for (const d of [-0.24, -0.13, 0.1, 0.21]) caja(ex + d, ex + d + 0.03, 3.66, 3.98, bz - 0.06, bz, 'metal', NE);
  caja(ex - 0.13, ex + 0.13, 3.64, 3.67, bz - 0.06, bz, 'metal', NE);

  // ---------- twin arched windows ----------
  const arco = (a0, a1, y0, ys) => {
    const c = (a0 + a1) / 2, r = (a1 - a0) / 2, n = 12;
    ventana('frente', a0, a1, y0, ys, 0, { vidrio: VI, marco: BL2, grosor: 0.08, saliente: 0.06, nx: 4, ny: 4 });
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
      const P = (t, q, z) => [c + q * Math.cos(t), ys + q * Math.sin(t), z];
      cuad([c + r * Math.cos(t0), ys, -0.025], P(t0, r, -0.025), P(t1, r, -0.025), [c + r * Math.cos(t1), ys, -0.025], 'vidrio', VI);
      cuad(P(t0, r - 0.08, -0.06), P(t0, r + 0.03, -0.06), P(t1, r + 0.03, -0.06), P(t1, r - 0.08, -0.06), 'liso', BL2);
      cuad(P(t0, r + 0.03, -0.06), P(t0, r + 0.03, 0), P(t1, r + 0.03, 0), P(t1, r + 0.03, -0.06), 'liso', BL2);
      cuad(P(t0, r * 0.52, -0.14), P(t0, r * 0.57, -0.14), P(t1, r * 0.57, -0.14), P(t1, r * 0.52, -0.14), 'metal', NE);
    }
    caja(c - 0.04, c + 0.04, ys, ys + r - 0.03, -0.06, 0, 'liso', BL2);
    for (let i = 0; i <= 8; i++) {
      const x = a0 + 0.03 + (a1 - a0 - 0.06) * i / 8;
      const h = Math.sqrt(Math.max(0, r * r - (x - c) * (x - c)));
      caja(x - 0.013, x + 0.013, y0, ys + h, -0.15, -0.12, 'metal', NE);
    }
    for (const y of [y0 + 0.05, y0 + 0.55, y0 + 1.05, ys]) caja(a0, a1, y, y + 0.03, -0.15, 0, 'metal', NE);
    for (let i = 0; i < 4; i++) {
      const x = a0 + (a1 - a0) * (i + 0.5) / 4;
      for (const y of [y0 + 0.3, y0 + 0.8, y0 + 1.27]) caja(x - 0.1, x + 0.1, y - 0.06, y + 0.06, -0.15, -0.12, 'metal', NE);
    }
  };
  arco(7.5, 9.15, 0.62, 2.08);
  arco(9.6, 11.25, 0.62, 2.08);
  caja(9.23, 9.52, 0.62, 2.1, -0.12, 0, 'liso', OC);
  caja(9.17, 9.58, 2.1, 2.25, -0.17, 0, 'liso', OC);
  caja(9.17, 9.58, 0.62, 0.76, -0.17, 0, 'liso', OC);
  caja(7.3, 11.45, 0.5, 0.62, -0.2, 0, 'liso', OC);

  // ---------- left wing, front ----------
  vent('frente', 4.3, 5.9, 4.45, 5.72, 0.9, 4, 3);
  postigo('frente', 3.15, 4.22, 4.4, 5.76, 0.9);
  vent('frente', 3.6, 5.3, 0.95, 2.5, 0.9, 4, 3);
  reja('frente', 3.5, 5.4, 0.9, 2.55, 0.9);

  // downpipes
  caja(0.72, 0.82, 0, 6, 0.79, 0.9, 'metal', 0xdededa);
  caja(11.95, 12.05, 0, 6.45, -0.11, 0, 'metal', 0xdededa);
  caja(15.2, 15.31, 0, 5.95, 14.62, 14.72, 'metal', 0xdededa);

  // ---------- right side of the main body ----------
  vent('der', 1.8, 3.2, 4.55, 5.95, 13, 3, 3);
  postigo('der', 1.15, 1.74, 4.5, 6.0, 13);
  postigo('der', 3.26, 3.85, 4.5, 6.0, 13);
  vent('der', 1.7, 3.2, 0.95, 2.65, 13, 3, 4);
  reja('der', 1.6, 3.3, 0.9, 2.7, 13);
  vent('der', 6.75, 7.75, 4.55, 5.95, 13, 2, 3);
  postigo('der', 7.81, 8.4, 4.5, 6.0, 13);
  vent('der', 6.75, 7.85, 0.95, 2.65, 13, 3, 4);
  reja('der', 6.65, 7.95, 0.9, 2.7, 13);

  // ---------- chimney ----------
  caja(12.75, 13.8, 0, 7.35, 4.6, 6.0, 'liso', BL2);
  caja(12.68, 13.87, 7.35, 7.48, 4.53, 6.07, 'liso', OC);
  caja(12.75, 13.8, 7.48, 8.15, 4.6, 6.0, 'liso', BL2);
  caja(12.85, 13.7, 8.15, 8.35, 4.75, 5.85, 'liso', BL2);
  caja(13.02, 13.53, 8.35, 8.48, 4.98, 5.62, 'liso', BL2);
  const hueco = (c, m, p) => {
    pieza(c, m - 0.2, m + 0.2, 7.58, 7.84, p, 0, 0.012, 'liso', NE);
    pieza(c, m - 0.15, m + 0.15, 7.84, 7.95, p, 0, 0.012, 'liso', NE);
    pieza(c, m - 0.08, m + 0.08, 7.95, 8.03, p, 0, 0.012, 'liso', NE);
  };
  hueco('frente', 13.27, 4.6);
  hueco('fondo', 13.27, 6.0);
  for (const z of [4.95, 5.65]) { hueco('der', z, 13.8); hueco('izq', z, 12.75); }
  caja(13.26, 13.29, 8.4, 9.95, 5.28, 5.31, 'metal', NE); // antenna

  // ---------- middle body ----------
  vent('frente', 14.1, 15.0, 4.4, 5.7, 9, 2, 3);
  postigo('frente', 13.45, 14.04, 4.35, 5.75, 9);
  postigo('frente', 15.06, 15.65, 4.35, 5.75, 9);
  ventana('der', 11, 12.6, 1.7, 5.3, 16, { vidrio: 0x2b3236, marco: 0x3a332e, grosor: 0.09, saliente: 0.07, nx: 4, ny: 8 });
  caja(16, 16.45, 1.45, 1.62, 10.8, 12.8, 'liso', OC);
  baranda('der', 10.85, 12.75, 1.62, 16.4, { alto: 0.45, color: NE, cada: 0.16 });
  for (let i = 0; i < 6; i++) {
    const z = 10.95 + i * 0.29;
    caja(16.1, 16.34, 1.62, 1.86 + (i % 3) * 0.06, z, z + 0.24, 'liso', i % 2 ? 0x8c3040 : 0x45603a);
  }

  // ---------- rear wing, right side ----------
  for (const z of [16.4, 19.6]) {
    vent('der', z, z + 1.1, 4.35, 5.6, 15.2, 2, 3);
    postigo('der', z - 0.6, z - 0.06, 4.3, 5.65, 15.2);
    postigo('der', z + 1.16, z + 1.7, 4.3, 5.65, 15.2);
  }
  pieza('der', 15.7, 17.1, 0, 2.65, 15.2, 0, 0.09, 'liso', BL2);
  pieza('der', 15.88, 16.92, 0.3, 2.45, 15.2, 0.09, 0.12, 'liso', 0x3c2a20);
  for (const y of [0.5, 1.2, 1.85]) for (const z of [16.0, 16.48]) pieza('der', z, z + 0.32, y, y + 0.48, 15.2, 0.12, 0.14, 'liso', 0x50392b);
  caja(15.2, 15.8, 0, 0.3, 15.6, 17.2, 'concreto', PI);
  caja(15.8, 16.1, 0, 0.15, 15.6, 17.2, 'concreto', PI);
  vent('der', 18.9, 20.6, 1.0, 2.5, 15.2, 4, 3);
  reja('der', 18.8, 20.7, 0.95, 2.55, 15.2);

  // ---------- back ----------
  for (const x of [6.3, 9.4, 12.5]) {
    vent('fondo', x, x + 1.3, 4.35, 5.6, 22, 3, 3);
    postigo('fondo', x - 0.6, x - 0.06, 4.3, 5.65, 22);
    postigo('fondo', x + 1.36, x + 1.9, 4.3, 5.65, 22);
    if (x !== 9.4) vent('fondo', x, x + 1.3, 1.0, 2.5, 22, 3, 3);
  }
  pieza('fondo', 9.45, 10.65, 0, 2.45, 22, 0, 0.07, 'liso', 0x3c2a20);
  vent('fondo', 2.4, 3.8, 4.35, 5.6, 14.5, 3, 3);

  // ---------- left side ----------
  for (const z of [3, 7, 11]) {
    vent('izq', z, z + 1.2, 4.4, 5.65, 0.6, 3, 3);
    postigo('izq', z - 0.6, z - 0.06, 4.35, 5.7, 0.6);
    postigo('izq', z + 1.26, z + 1.8, 4.35, 5.7, 0.6);
    vent('izq', z, z + 1.2, 1.0, 2.5, 0.6, 3, 3);
  }
  vent('izq', 17.5, 18.8, 4.35, 5.6, 5, 3, 3);
  vent('izq', 17.5, 18.8, 1.0, 2.5, 5, 3, 3);
}
