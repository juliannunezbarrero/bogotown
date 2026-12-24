export const medidas = { ancho: 23, fondo: 52.2, alto: 7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x24479c, AZULT = 0x3d5fb4, AZULT2 = 0x31509f, OSC = 0x3a3e46, GRIS = 0x8d9298;
  const VERDE = 0x3f9c80, ZINC = 0xa9adad, CONC = 0x9d9a92;

  // ---- floor of the lot ----
  const piso = (a, b, c, d, y, m, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], m, col);
  piso([2.4, 8.05], [2.8, 16.7], [17.9, 8.7], [13.55, 0.1], 0.04, 'concreto', CONC);
  piso([2.8, 16.7], [1.7, 19.5], [22.9, 27], [17.9, 8.7], 0.04, 'concreto', CONC);
  piso([1.7, 19.5], [0.1, 36.3], [22.95, 37], [22.9, 27], 0.04, 'concreto', CONC);
  piso([8.65, 37], [8.65, 51.5], [22.95, 52.1], [22.95, 37], 0.04, 'concreto', CONC);

  // ---- hall geometry: two roof stretches following the bend of the lot ----
  const segs = [
    { L0: [2.6, 8.2], R0: [13.4, 0.5], L1: [8.9, 30], R1: [22.7, 27], e: 5.0, r: 6.9, n: 6 },
    { L0: [8.9, 30], R0: [22.7, 27], L1: [8.9, 51.2], R1: [22.7, 51.6], e: 4.8, r: 6.65, n: 5 }
  ];
  const mix = (a, b, t) => a + (b - a) * t;
  const P = (g, u, s, dy) => {
    const lx = mix(g.L0[0], g.L1[0], u), lz = mix(g.L0[1], g.L1[1], u);
    const rx = mix(g.R0[0], g.R1[0], u), rz = mix(g.R0[1], g.R1[1], u);
    return [mix(lx, rx, s), g.e + (g.r - g.e) * (1 - Math.abs(2 * s - 1)) + (dy || 0), mix(lz, rz, s)];
  };
  // beam between two points (top at the given height)
  const viga = (p, q, w, h, m, col) => {
    const dx = q[0] - p[0], dz = q[2] - p[2], l = Math.sqrt(dx * dx + dz * dz) || 1;
    const nx = -dz / l * w / 2, nz = dx / l * w / 2;
    const a = [p[0] + nx, p[1], p[2] + nz], b = [q[0] + nx, q[1], q[2] + nz];
    const c = [q[0] - nx, q[1], q[2] - nz], d = [p[0] - nx, p[1], p[2] - nz];
    const k = v => [v[0], v[1] - h, v[2]];
    cuad(a, b, c, d, m, col);
    cuad(k(a), k(b), k(c), k(d), m, col);
    cuad(a, b, k(b), k(a), m, col);
    cuad(d, c, k(c), k(d), m, col);
  };
  const poste = (x, z, y, r, col) => caja(x - r, x + r, 0, y, z - r, z + r, 'metal', col);
  // vertical sheet between two plan points
  const lona = (a, b, y0, y1, m, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, col);
  // chain-link mesh
  const malla = (a, b, h, paso, col) => {
    const L = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1]));
    const t = 0.016;
    const pt = (s, y) => [mix(a[0], b[0], s / L), y, mix(a[1], b[1], s / L)];
    for (let s = -h + paso; s < L; s += paso) {
      const s0 = Math.max(0, s), s1 = Math.min(L, s + h);
      if (s1 - s0 < 0.1) continue;
      const y0 = s0 - s + 0.02, y1 = s1 - s;
      cuad(pt(s0, y0), pt(s1, y1), pt(s1, y1 + t * 2), pt(s0, y0 + t * 2), 'metal', GRIS);
      cuad(pt(s0, h - y0), pt(s1, h - y1), pt(s1, h - y1 + t * 2), pt(s0, h - y0 + t * 2), 'metal', col);
    }
  };

  segs.forEach((g, gi) => {
    for (let i = 0; i < g.n; i++) {
      const u0 = i / g.n, u1 = (i + 1) / g.n;
      for (let k = 0; k < 2; k++) {
        const a = k * 0.5, b = a + 0.5;
        cuad(P(g, u0, a), P(g, u1, a), P(g, u1, b), P(g, u0, b), 'metal', AZULT);
        cuad(P(g, u0, a, -0.08), P(g, u1, a, -0.08), P(g, u1, b, -0.08), P(g, u0, b, -0.08), 'liso', 0x686d73);
        // corrugation ribs
        for (let j = 0; j < 7; j++) {
          const v0 = mix(u0, u1, (j + 0.25) / 7), v1 = mix(u0, u1, (j + 0.6) / 7);
          cuad(P(g, v0, a, 0.03), P(g, v1, a, 0.03), P(g, v1, b, 0.03), P(g, v0, b, 0.03), 'metal', AZULT2);
        }
      }
    }
    // portal frames and columns
    for (let i = 0; i <= g.n; i++) {
      if (gi === 1 && i === 0) continue;
      const u = Math.min(0.99, Math.max(0.008, i / g.n));
      viga(P(g, u, 0.01, -0.08), P(g, u, 0.5, -0.08), 0.14, 0.26, 'metal', OSC);
      viga(P(g, u, 0.5, -0.08), P(g, u, 0.99, -0.08), 0.14, 0.26, 'metal', OSC);
      [0.02, 0.98].forEach(s => {
        const p = P(g, u, s, -0.1);
        poste(p[0], p[2], p[1], 0.1, AZUL);
      });
    }
    // purlins
    [0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 0.9].forEach(s =>
      viga(P(g, 0.005, s, -0.08), P(g, 0.995, s, -0.08), 0.07, 0.14, 'metal', 0x454a52));
    // eave beams, gutters and ridge cap
    [0.02, 0.98].forEach(s =>
      viga(P(g, 0, s, -0.1), P(g, 1, s, -0.1), 0.12, 0.22, 'metal', AZUL));
    viga(P(g, 0, 0.004, 0.05), P(g, 1, 0.004, 0.05), 0.16, 0.2, 'metal', 0x7f868c);
    viga(P(g, 0, 0.996, 0.05), P(g, 1, 0.996, 0.05), 0.16, 0.2, 'metal', AZUL);
    viga(P(g, 0, 0.5, 0.07), P(g, 1, 0.5, 0.07), 0.4, 0.09, 'metal', AZULT2);
  });

  // gable fascias: front, step between both roofs, back
  const A = segs[0], B = segs[1];
  [[A, 0.002, 0.36], [A, 0.998, 0.42], [B, 0.998, 0.34]].forEach(f => {
    viga(P(f[0], f[1], 0, 0.06), P(f[0], f[1], 0.5, 0.06), 0.1, f[2], 'metal', AZUL);
    viga(P(f[0], f[1], 0.5, 0.06), P(f[0], f[1], 1, 0.06), 0.1, f[2], 'metal', AZUL);
  });
  // corner bracing seen under the front gable
  viga(P(A, 0.01, 0.02, -0.2), P(A, 1 / 6, 0.48, -0.2), 0.07, 0.08, 'metal', OSC);
  viga(P(A, 0.01, 0.98, -0.2), P(A, 1 / 6, 0.52, -0.2), 0.07, 0.08, 'metal', OSC);

  // ---- artificial turf pitch ----
  const q = (g, u, s) => { const p = P(g, u, s); return [p[0], p[2]]; };
  piso(q(A, 0.2, 0.05), q(A, 1, 0.05), q(A, 1, 0.95), q(A, 0.2, 0.95), 0.08, 'liso', 0x3f7038);
  piso(q(B, 0, 0.05), q(B, 0.97, 0.05), q(B, 0.97, 0.95), q(B, 0, 0.95), 0.08, 'liso', 0x3f7038);
  const linea = (g, u0, s0, u1, s1) => {
    const a = P(g, u0, s0), b = P(g, u1, s1);
    a[1] = b[1] = 0.12;
    viga(a, b, 0.1, 0.06, 'liso', 0xe6e8e2);
  };
  [0.09, 0.91].forEach(s => { linea(A, 0.24, s, 1, s); linea(B, 0, s, 0.94, s); });
  linea(A, 0.24, 0.09, 0.24, 0.91);
  linea(A, 1, 0.09, 1, 0.91);
  linea(B, 0.94, 0.09, 0.94, 0.91);

  // ---- front enclosure: chain-link up to the eaves, blue frames ----
  const F0 = q(A, 0.008, 0.02), F1 = q(A, 0.008, 0.98);
  const f = t => [mix(F0[0], F1[0], t), mix(F0[1], F1[1], t)];
  malla(f(0), f(0.62), 4.9, 0.36, 0x9aa0a4);
  malla(f(0.62), f(1), 2.4, 0.3, 0x9aa0a4);
  const riel = (t0, t1, y, col) => {
    const a = f(t0), b = f(t1);
    viga([a[0], y, a[1]], [b[0], y, b[1]], 0.07, 0.08, 'metal', col);
  };
  riel(0, 1, 2.45, AZUL);
  riel(0, 1, 0.16, AZUL);
  riel(0, 1, 4.95, GRIS);
  [0.05, 0.19, 0.34, 0.48, 0.62, 0.74, 0.86].forEach((t, i) => {
    const p = f(t);
    poste(p[0], p[1], i === 5 ? 2.6 : 2.45, i === 5 ? 0.1 : 0.05, AZUL);
  });
  poste(f(0.62)[0], f(0.62)[1], 4.95, 0.05, GRIS);
  riel(0.05, 0.19, 1.25, AZUL);
  riel(0.62, 0.74, 1.25, AZUL);
  // low green screens with yellow tape
  lona(f(0.19), f(0.48), 0.04, 0.95, 'liso', 0x4c8f78);
  const y1 = f(0.19), y2 = f(0.48);
  viga([y1[0], 0.8, y1[1]], [y2[0], 0.8, y2[1]], 0.05, 0.12, 'liso', 0xd3bd62);

  // cenit sign on its post
  poste(5.5, 6.4, 1.8, 0.05, 0xd8d8d4);
  caja(4.9, 6.1, 1.7, 2.6, 6.36, 6.42, 'liso', 0xe4e5df);
  aviso('frente', 4.92, 6.08, 1.98, 2.58, 6.34, 'cenit', { fondo: 0xe4e5df, tinta: 0x4a5560 });
  aviso('frente', 4.92, 6.08, 1.72, 1.96, 6.34, 'PELIGRO', { fondo: 0x2f5f9e, tinta: 0xffffff });

  // ---- blue booth by the gate ----
  caja(7.7, 10.1, 0, 2.35, 4.5, 6.1, 'metal', 0x23479f);
  caja(7.6, 10.2, 2.35, 2.47, 4.4, 6.2, 'metal', 0x1c3a86);
  ventana('frente', 7.85, 9.95, 1.0, 2.1, 4.5, { vidrio: 0x4a6478, marco: 0x1c3a86, nx: 3 });
  aviso('frente', 7.9, 9.9, 0.3, 0.85, 4.47, 'CANCHA SINTETICA', { fondo: 0x1b2438, tinta: 0xe8c53a });
  ventana('izq', 4.8, 5.8, 1.0, 2.0, 7.7, { vidrio: 0x4a6478, marco: 0x1c3a86 });
  pano('der', 4.8, 5.7, 0.1, 2.1, 10.13, 'metal', 0x1c3a86);

  // ---- dark site office under the roof, left side ----
  caja(6.9, 9.4, 0, 2.5, 14.5, 20, 'metal', 0x454b52);
  ventana('frente', 7.05, 9.25, 0.4, 2.3, 14.5, { vidrio: 0x5a7080, marco: 0xc9cccc, nx: 3 });
  rejilla(14.7, 19.8, 0.9, 2.1, 3, 1, (a, b, c, d) =>
    ventana('der', a, b, c, d, 9.4, { vidrio: 0x5a7080, marco: 0xc9cccc }), { margenX: 0.25, margenY: 0.05 });

  // ---- low annex on the left: dark open stall, green tarp, metal fascia ----
  caja(3.0, 4.6, 0, 2.7, 10.4, 16.5, 'liso', 0x24272a);
  caja(4.6, 6.2, 0, 2.7, 14.6, 21.5, 'liso', 0x24272a);
  caja(3.0, 4.6, 0, 2.7, 16.5, 21.5, 'liso', 0x24272a);
  caja(2.85, 4.7, 2.68, 3.02, 10.2, 21.7, 'metal', 0x8c8b88);
  caja(4.7, 6.3, 2.68, 2.96, 14.4, 21.7, 'metal', ZINC);
  for (let i = 0; i < 14; i++) {
    const z = 10.5 + i * 0.8;
    caja(2.95, 4.65, 3.02, 3.06, z, z + 0.3, 'metal', ZINC);
  }
  pano('izq', 10.4, 21.5, 0.02, 1.85, 2.93, 'liso', VERDE);
  caja(2.93, 3.0, 1.8, 1.87, 10.4, 21.5, 'liso', 0x35886f);
  for (let i = 0; i < 12; i++) caja(2.9, 3.0, 0.02, 1.82, 10.7 + i * 0.93, 10.76 + i * 0.93, 'liso', 0x388d74);
  pano('frente', 3.0, 4.6, 0.02, 1.85, 10.36, 'liso', VERDE);
  [10.45, 14, 17.7, 21.4].forEach((z, i) =>
    caja(2.9, 3.02, 0, 2.7, z - 0.06, z + 0.06, 'metal', i ? AZUL : 0x7fb5a4));
  // crates inside the stall
  [[11.6, 0x2d6b4a], [13, 0x8a7a45], [15.4, 0x6b5a3a], [19, 0x2d6b4a]].forEach(c =>
    caja(2.95, 3.02, 1.85, 2.3, c[0], c[0] + 0.7, 'liso', c[1]));

  // ---- corrugated zinc sheds further back on the left ----
  caja(1.7, 6.4, 0, 2.5, 23.5, 28.5, 'metal', 0xb9bcb9);
  caja(1.5, 7.4, 0, 2.8, 28.5, 34.5, 'metal', 0x9c9f9d);
  caja(1.55, 6.5, 2.5, 2.6, 23.4, 28.5, 'metal', 0x8f9291);
  caja(1.35, 7.5, 2.8, 2.9, 28.4, 34.6, 'metal', 0x858988);
  for (let y = 0.25; y < 2.4; y += 0.3) {
    caja(1.66, 1.7, y, y + 0.1, 23.5, 28.5, 'metal', 0xd2d4d0);
    caja(1.46, 1.5, y, y + 0.1, 28.5, 34.5, 'metal', 0xb4b6b2);
  }
  ventana('izq', 30.2, 31.6, 1.1, 2.0, 1.46, { vidrio: 0x55656e, marco: 0x6d7274 });
  pano('izq', 25.2, 26.2, 0.05, 2.1, 1.64, 'metal', 0x6c7072);
  caja(3, 4, 2.9, 3.7, 31, 32, 'liso', 0x1f2224);

  // ---- side enclosures ----
  // right side: mesh with low green screen
  for (let i = 0; i < 2; i++) {
    const g = segs[i], a = q(g, 0.01, 0.98), b = q(g, 0.99, 0.98);
    malla(a, b, 2.6, 0.45, 0x9aa0a4);
    lona(a, b, 0.04, 1.1, 'liso', 0x4c8f78);
    viga([a[0], 2.65, a[1]], [b[0], 2.65, b[1]], 0.07, 0.08, 'metal', AZUL);
    const n = i ? 10 : 12;
    for (let k = 1; k < n; k++) {
      const p = q(g, k / n, 0.98);
      poste(p[0], p[1], 2.65, 0.04, AZUL);
    }
  }
  // left side: mesh by the front corner, blue rails, then low brick wall with rails
  const l0 = q(A, 0.01, 0.02), l1 = q(A, 0.99, 0.02);
  malla(l0, l1, 2.6, 0.45, 0x9aa0a4);
  [1.3, 2.65, 3.2].forEach(y =>
    viga([l0[0], y, l0[1]], [l1[0], y, l1[1]], 0.07, 0.08, 'metal', AZUL));
  caja(8.95, 9.13, 0, 1.7, 30.2, 51.1, 'ladrillo', 0xb2694a);
  baranda('izq', 30.2, 51.1, 1.7, 9.02, { alto: 1.1, color: AZUL, cada: 0.6 });
  // back wall
  caja(9.0, 22.5, 0, 2.4, 51.0, 51.18, 'ladrillo', 0xb2694a);
  pano('frente', 9.2, 22.4, 0.1, 2.0, 50.96, 'liso', VERDE);
  caja(8.95, 22.55, 2.4, 2.5, 50.95, 51.22, 'concreto', 0xb5b2aa);
  for (let i = 1; i < 4; i++) {
    const p = P(B, 0.985, i / 4, -0.1);
    caja(p[0] - 0.08, p[0] + 0.08, 0, p[1], 50.98, 51.14, 'metal', AZUL);
  }
  // glazed screen over the back wall: the bright band seen through the hall from the street
  rejilla(9.2, 22.4, 2.5, 4.46, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 50.98, { vidrio: 0xa9bccb, marco: AZUL, nx: 3 });
    ventana('fondo', a, b, c, d, 51.14, { vidrio: 0xa9bccb, marco: AZUL, nx: 3 });
  }, { margenX: 0, margenY: 0 });

  // ---- yellow container with tyres on the right corner ----
  caja(15.75, 17.2, 0.12, 2.2, 7.4, 9.9, 'metal', 0x2c2b28);
  caja(15.8, 17.15, 0, 0.12, 7.5, 9.8, 'metal', 0x1d1d1c);
  pano('frente', 15.83, 16.45, 0.25, 2.05, 7.37, 'metal', 0xe0ab22);
  pano('frente', 16.49, 17.12, 0.25, 2.05, 7.37, 'metal', 0xe0ab22);
  pano('frente', 16.55, 16.95, 0.6, 0.75, 7.35, 'metal', 0x2a2a28);
  caja(15.7, 17.22, 2.2, 2.28, 7.38, 9.95, 'metal', 0x6b5a45);
  for (let i = 0; i < 4; i++) {
    caja(15.8 + (i % 2) * 0.65, 16.4 + (i % 2) * 0.65, 2.28, 2.46 + (i % 3) * 0.12,
      7.6 + i * 0.5, 8.05 + i * 0.5, 'liso', 0x1c1c1d);
  }
}
