export const medidas = { ancho: 28, fondo: 27, alto: 10.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 8, L = Math.sqrt(27.8 * 27.8 + 8.3 * 8.3);
  const dx = 27.8 / L, dz = 8.3 / L;
  // Point on the oblique facade: u along the wall, y height, o outward offset
  const P = (u, y, o) => [u * dx + o * dz, y, u * dz - o * dx];

  // ---------- Volumes (warehouse following the oblique lot) ----------
  const cConc = 0x8d857c, cPink = 0xd2a0a1, cPinkD = 0xb58588, cCap = 0x5c4c4a;
  caja(0.2, 13.5, 0, 7.1, 4.3, 23.1, 'concreto', cConc);
  caja(13.5, 27.7, 0, 7.1, 8.5, 23.1, 'concreto', cConc);
  caja(13.7, 27.7, 0, 7.1, 23.1, 26.9, 'concreto', cConc);

  const muro = (a, b, y0, y1, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  muro([0, 0], [27.8, 8.3], 0, H, 'liso', cPink);
  muro([27.8, 8.3], [28, 27], 0, H, 'concreto', cConc);
  muro([28, 27], [13.6, 27], 0, H, 'concreto', 0x968c80);
  muro([13.6, 27], [13.5, 23.2], 0, H, 'concreto', cConc);
  muro([13.5, 23.2], [0.1, 23.3], 0, H, 'concreto', 0x968c80);
  muro([0.1, 23.3], [0, 0], 0, H, 'concreto', 0xa07c72);

  // Parapets and copings
  cuad(P(0, 8.05, 0), P(L, 8.05, 0), P(L - 0.08, 8.05, -0.25), P(0.08, 8.05, -0.25), 'concreto', cCap);
  cuad(P(0, 7.93, 0.03), P(L, 7.93, 0.03), P(L, 8.05, 0.03), P(0, 8.05, 0.03), 'concreto', cCap);
  cuad(P(0.08, 7, -0.25), P(L - 0.08, 7, -0.25), P(L - 0.08, 8.05, -0.25), P(0.08, 8.05, -0.25), 'concreto', cConc);
  caja(0.1, 0.35, 7, 8.05, 0.35, 23.2, 'concreto', cCap);
  caja(27.55, 27.8, 7, 8.05, 8.35, 27, 'concreto', cCap);
  caja(0.1, 13.5, 7, 8.05, 23, 23.2, 'concreto', cCap);
  caja(13.6, 27.9, 7, 8.05, 26.8, 27, 'concreto', cCap);
  caja(13.6, 13.8, 7, 8.05, 23.2, 27, 'concreto', cCap);

  // Low gabled sheet roof, hidden behind the parapets
  const ry = z => 7.9 - 0.05 * Math.abs(z - 15);
  const fz = x => x * 8.3 / 27.8;
  const falda = (xa, xb, za0, zb0, z1, mat, col, e) =>
    cuad([xa, ry(za0) + e, za0], [xb, ry(zb0) + e, zb0], [xb, ry(z1) + e, z1], [xa, ry(z1) + e, z1], mat, col);
  falda(0.1, 27.8, fz(0.1), fz(27.8), 15, 'metal', 0x8b8d8a, 0);
  falda(0.1, 13.6, 23.2, 23.2, 15, 'metal', 0x81837f, 0);
  falda(13.6, 27.8, 27, 27, 15, 'metal', 0x81837f, 0);
  for (let x = 1.2; x < 27.4; x += 1.2) {
    falda(x, x + 0.07, fz(x) + 0.3, fz(x) + 0.3, 15, 'metal', 0x6f716e, 0.03);
    const zb = x < 13.5 ? 23 : 26.8;
    falda(x, x + 0.07, zb, zb, 15, 'metal', 0x6f716e, 0.03);
  }
  for (let i = 0; i < 5; i++) {
    const x = 2.6 + i * 5.2;
    falda(x, x + 0.9, 18.5, 18.5, 22, 'vidrio', 0x9fb0b0, 0.04);
  }
  caja(0.35, 27.55, 7.8, 7.96, 14.85, 15.15, 'metal', 0x6f716e);

  // ---------- Facade helpers ----------
  const T = (l0, r0, y0, l1, r1, y1, o, mat, col) =>
    cuad(P(l0, y0, o), P(r0, y0, o), P(r1, y1, o), P(l1, y1, o), mat, col);
  const R = (u0, u1, y0, y1, o, col, mat) => {
    const a = Math.max(y0, 0.02), b = Math.min(y1, 7.92);
    if (b - a > 0.02) T(u0, u1, a, u0, u1, b, o, mat || 'liso', col);
  };
  // Outline given as [distance below top, left, right], clipped to the wall
  const forma = (u, top, pr, o, col, mat) => {
    for (let i = 0; i < pr.length - 1; i++) {
      const A = pr[i], B = pr[i + 1];
      const ya = top - A[0], yb = top - B[0];
      const y1 = Math.min(ya, 7.92), y0 = Math.max(yb, 0.02);
      if (y1 - y0 < 0.015) continue;
      const f1 = (ya - y1) / (ya - yb), f0 = (ya - y0) / (ya - yb);
      const m = (k, f) => u + A[k] + (B[k] - A[k]) * f;
      T(m(1, f0), m(2, f0), y0, m(1, f1), m(2, f1), y1, o, mat || 'liso', col);
    }
  };

  // Wall joints, soot and base
  R(0, L, 4.08, 4.17, 0.015, cPinkD);
  for (let i = 1; i < 6; i++) R(i * L / 6 - 0.02, i * L / 6 + 0.02, 0, 7.9, 0.012, 0xc39294);
  R(19.2, L - 0.1, 0, 4.08, 0.01, 0xbb8b8e);
  R(20, L - 0.3, 0, 2.3, 0.018, 0x98737a);
  R(0, L, 0, 0.22, 0.024, 0x6b5b59);

  // Large pink gate between the first two heads
  R(4.6, 7.6, 0.05, 4.05, 0.018, 0xc99598);
  R(4.55, 4.64, 0, 4.1, 0.028, 0x9a6a70);
  R(7.56, 7.65, 0, 4.1, 0.028, 0x9a6a70);
  R(4.55, 7.65, 4.0, 4.1, 0.028, 0x9a6a70);
  for (let i = 1; i < 6; i++) R(4.6 + i * 0.5, 4.63 + i * 0.5, 0.1, 4, 0.024, 0xb27f84);

  // ---------- Mural: six heads sinking towards the right ----------
  const pelo = [[0, -0.35, 0.35], [0.12, -0.75, 0.7], [0.4, -1.1, 0.98], [0.9, -1.42, 1.25],
    [1.6, -1.68, 1.42], [2.5, -1.88, 1.52], [3.5, -2.08, 1.62], [4.6, -2.3, 1.75], [6, -2.55, 1.9]];
  const brillo = [[0.25, -0.65, -0.3], [0.7, -1.05, -0.55], [1.5, -1.4, -0.95], [2.6, -1.5, -1.12], [4.2, -1.65, -1.4]];
  const cara = [[0.15, 0, 0.14], [0.35, -0.22, 0.5], [0.7, -0.5, 0.88], [1.2, -0.68, 1.08], [1.8, -0.72, 1.16],
    [2.4, -0.68, 1.12], [2.9, -0.52, 1.0], [3.3, -0.28, 0.82], [3.6, 0, 0.6], [3.75, 0.15, 0.42]];
  const sombra = [[0.35, -0.22, -0.05], [0.7, -0.5, -0.18], [1.2, -0.68, -0.32], [1.8, -0.72, -0.36],
    [2.4, -0.68, -0.25], [2.9, -0.52, -0.02], [3.3, -0.28, 0.2], [3.6, 0, 0.35]];
  const cuello = [[3.1, -0.5, 0.62], [4.2, -0.55, 0.62], [4.9, -0.8, 0.85], [6, -1.15, 1.2]];
  const taza = [[0, -0.95, 0.95], [0.25, -0.93, 0.93], [0.8, -0.83, 0.83], [1.2, -0.68, 0.68], [1.45, -0.46, 0.46], [1.58, -0.52, 0.52]];
  const luz = [[0.2, -0.72, -0.42], [0.8, -0.62, -0.36], [1.2, -0.48, -0.28]];
  // The real wall has no windows. To meet the facade glass requirement without
  // inventing openings, the painted cups are glazed: whole body plus shaded side.
  const reflejo = [[0.2, -0.05, 0.86], [0.8, -0.05, 0.76], [1.2, -0.05, 0.6], [1.42, -0.05, 0.42]];
  const plato = [[0, -1.2, 1.2], [0.07, -1.38, 1.38], [0.14, -1.2, 1.2], [0.26, -0.6, 0.6]];

  const cabezas = [[3.2, 5.9], [8.0, 5.1], [12.6, 4.75], [17.2, 3.9], [22.0, 2.95], [26.45, 1.55]];
  cabezas.forEach(([u, top], i) => {
    const osc = i > 3;
    forma(u, top, pelo, 0.035, osc ? 0x4a2523 : 0x54231f);
    forma(u, top, brillo, 0.048, osc ? 0x6d3328 : 0x833826);
    forma(u, top, cuello, 0.048, 0xb5642c);
    forma(u, top, cara, 0.062, osc ? 0xc07a35 : 0xdb9438);
    forma(u, top, sombra, 0.076, osc ? 0x94502a : 0xb3602c);
    const F = (a, b, t0, t1, col, o) => {
      if (top - t1 > 0.1) R(u + a, u + b, top - t1, top - t0, o || 0.09, col);
    };
    F(-0.35, 0.12, 1.5, 1.58, 0x4a2018);
    F(0.45, 0.95, 1.5, 1.58, 0x4a2018);
    F(-0.3, 0.1, 1.73, 1.87, 0x3a1a16);
    F(0.5, 0.9, 1.73, 1.87, 0x3a1a16);
    F(-0.16, -0.06, 1.75, 1.83, 0xe9c78a, 0.102);
    F(0.64, 0.74, 1.75, 1.83, 0xe9c78a, 0.102);
    F(0.24, 0.32, 1.7, 2.35, 0xa9592a);
    F(0.33, 0.45, 1.6, 2.3, 0xf0bd58);
    F(0.18, 0.56, 2.35, 2.46, 0x8c4424);
    F(0.08, 0.68, 2.78, 2.88, 0x9c3a2a);
    F(0.15, 0.6, 2.88, 3.0, 0xbd5236);
    F(0.6, 0.95, 2.05, 2.4, 0xeab04c);
    F(0.1, 0.6, 0.85, 1.25, 0xe8a945);

    // Stacked cups up to the top of the wall
    for (let s = top - 0.08; s < 7.6; s += 1.95) {
      forma(u, s + 0.28, plato, 0.062, 0x46616d);
      R(u - 1.15, u + 1.15, s + 0.2, s + 0.25, 0.076, 0xa8bcc0);
      const t = s + 1.86;
      forma(u, t, taza, 0.076, 0x6f8d98, 'vidrio');
      forma(u, t, luz, 0.09, 0xb4c6ca);
      forma(u, t, reflejo, 0.09, 0x3b5866, 'vidrio');
      R(u - 0.95, u + 0.95, t - 0.09, t, 0.102, 0x2f4550);
      R(u - 0.88, u + 0.88, t - 0.15, t - 0.09, 0.102, 0xa8bcc0);
      // handle, on the left
      R(u - 1.32, u - 0.86, t - 0.42, t - 0.29, 0.076, 0x3c5663);
      R(u - 1.38, u - 1.24, t - 0.9, t - 0.33, 0.076, 0x3c5663);
      T(u - 0.88, u - 0.66, Math.min(t - 1.12, 7.7), u - 1.38, u - 1.2, Math.min(t - 0.88, 7.85), 0.076, 'liso', 0x3c5663);
    }
  });

  // Small dark red door within the gate, painted over by the second head
  R(5.85, 6.95, 0.05, 2.7, 0.062, 0x3d1a1c);
  R(5.92, 6.88, 0.08, 2.63, 0.076, 0x6c2a2d);
  for (let i = 1; i < 5; i++) R(5.92 + i * 0.19, 5.94 + i * 0.19, 0.1, 2.6, 0.09, 0x4d1f22);

  // Red signature at the upper left
  const rojo = 0xb8413f;
  R(0.55, 0.61, 7.1, 7.5, 0.03, rojo); R(0.55, 0.8, 7.1, 7.16, 0.03, rojo);
  R(0.95, 1.01, 7.1, 7.5, 0.03, rojo);
  for (let i = 0; i < 3; i++) R(0.95, 1.2, 7.1 + i * 0.17, 7.16 + i * 0.17, 0.03, rojo);
  R(1.35, 1.41, 7.1, 7.5, 0.03, rojo); R(1.56, 1.62, 7.1, 7.5, 0.03, rojo);
  R(1.35, 1.62, 7.1, 7.16, 0.03, rojo); R(1.35, 1.62, 7.44, 7.5, 0.03, rojo);

  // "23" graffiti
  const tinta = 0x33282b, g = 19.55;
  for (let k = 0; k < 2; k++) {
    const a = g + k * 0.42;
    for (let j = 0; j < 3; j++) R(a, a + 0.3, 1.5 + j * 0.26, 1.56 + j * 0.26, 0.05, tinta);
    R(a + 0.24, a + 0.3, 1.78, 2.06, 0.05, tinta);
    if (k === 0) R(a, a + 0.06, 1.52, 1.8, 0.05, tinta);
    else R(a + 0.24, a + 0.3, 1.52, 1.8, 0.05, tinta);
  }

  // ---------- Round VW sign, perpendicular to the facade, on top of the wall ----------
  const su = 11.6, cy = 9.1, rad = 1.05, N = 28;
  const D = (w, h, s) => P(su + s, cy + h, -0.95 + w);
  const ang = i => i * 2 * Math.PI / N;
  for (let i = 0; i < N; i++) {
    const c0 = Math.cos(ang(i)), s0 = Math.sin(ang(i)), c1 = Math.cos(ang(i + 1)), s1 = Math.sin(ang(i + 1));
    cuad(D(rad * c0, rad * s0, -0.2), D(rad * c1, rad * s1, -0.2), D(rad * c1, rad * s1, 0.2), D(rad * c0, rad * s0, 0.2), 'metal', 0x4b5a64);
    for (const s of [-0.22, 0.22]) {
      const q = 0.96, r = 0.84;
      cuad(D(q * c0, q * s0, s), D(q * c1, q * s1, s), D(r * c1, r * s1, s), D(r * c0, r * s0, s), 'liso', 0xe4e8e8);
    }
  }
  const M = 14;
  for (let i = 0; i < M; i++) {
    const a = -Math.PI / 2 + i * Math.PI / M, b = a + Math.PI / M;
    const wa = Math.max(0.01, rad * Math.cos(a)), wb = Math.max(0.01, rad * Math.cos(b));
    const ha = rad * Math.sin(a), hb = rad * Math.sin(b);
    for (const s of [-0.2, 0.2])
      cuad(D(-wa, ha, s), D(wa, ha, s), D(wb, hb, s), D(-wb, hb, s), 'liso', 0x2d4d68);
  }
  const trazos = [
    [-0.32, 0.76, 0, 0.1], [0, 0.1, 0.32, 0.76],
    [-0.7, 0.44, -0.34, -0.72], [-0.34, -0.72, 0, 0.0], [0, 0.0, 0.34, -0.72], [0.34, -0.72, 0.7, 0.44]
  ];
  for (const [a, h0, b, h1] of trazos)
    for (const s of [-0.225, 0.225])
      cuad(D(a - 0.08, h0, s), D(a + 0.08, h0, s), D(b + 0.08, h1, s), D(b - 0.08, h1, s), 'liso', 0xe4e8e8);
  // Sign support, rising from the roof
  const b0 = P(su, 0, -0.95);
  caja(b0[0] - 0.1, b0[0] + 0.1, 7.1, 8.3, b0[2] - 0.1, b0[2] + 0.1, 'metal', 0x4b4f52);
  caja(b0[0] - 0.12, b0[0] + 0.12, 7.95, 8.1, b0[2] - 0.95, b0[2] + 0.5, 'metal', 0x4b4f52);
}
