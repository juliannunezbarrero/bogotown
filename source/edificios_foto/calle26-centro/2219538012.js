export const medidas = { ancho: 12.5, fondo: 15.5, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd7, GRIS = 0x77787b, ROJO = 0xb4302f, AZUL = 0x5f7283;
  const OSCURO = 0x17191c, CLARO = 0xd8d6cd, MURO = 0x8d8a83, CUBIERTA = 0xaaa69b;
  const L = Math.sqrt(10.3 * 10.3 + 1.6 * 1.6);
  const dx = 10.3 / L, dz = 1.6 / L;
  const H = 4.3;

  // Point on the oblique facade: s = distance along it, o = outward offset
  const P = (s, y, o) => [s * dx + o * dz, y, s * dz - o * dx];
  const F = (s0, s1, y0, y1, o, m, c) =>
    cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), m, c);
  // Box aligned with the oblique facade
  const B = (s0, s1, y0, y1, o0, o1, m, c) => {
    F(s0, s1, y0, y1, o1, m, c);
    cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), m, c);
    cuad(P(s1, y0, o0), P(s1, y0, o1), P(s1, y1, o1), P(s1, y1, o0), m, c);
    cuad(P(s0, y1, o0), P(s1, y1, o0), P(s1, y1, o1), P(s0, y1, o1), m, c);
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), m, c);
  };
  // Vertical prism over a four-point plan
  const prisma = (q, y0, y1, m, c, bajo) => {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], m, c);
    if (bajo) cuad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0, q[2][1]], [q[3][0], y0, q[3][1]], m, c);
  };

  // ---------- Main ground volume ----------
  cuad([0, 0, 0], [0, 0, 15], [0, H, 15], [0, H, 0], 'concreto', 0xb9b6ae);
  cuad([0, 0, 15], [12.5, 0, 15.5], [12.5, H, 15.5], [0, H, 15], 'ladrillo', 0x9a6a50);
  cuad([10.3, 0, 1.6], [12.5, 0, 15.5], [12.5, H, 15.5], [10.3, H, 1.6], 'concreto', 0xb9b6ae);
  cuad([0, H, 0], [10.3, H, 1.6], [12.5, H, 15.5], [0, H, 15], 'concreto', 0x918e87);

  // Front wall around the gate: grey base, red stripe, white top
  const g0 = 0.3, g1 = 3.4, gh = 3.2;
  const tramos = [[0, g0], [g1, L]];
  for (const t of tramos) {
    F(t[0], t[1], 0, 2.3, 0, 'liso', GRIS);
    F(t[0], t[1], 2.3, 2.5, 0, 'liso', ROJO);
    F(t[0], t[1], 2.5, H, 0, 'liso', BLANCO);
  }
  F(g0, g1, gh, H, 0, 'liso', BLANCO);

  // ---------- Recessed blue metal gate ----------
  const r = -0.15;
  F(g0, g1, 0, gh, r, 'metal', AZUL);
  cuad(P(g0, 0, 0), P(g0, 0, r), P(g0, gh, r), P(g0, gh, 0), 'liso', 0x55636f);
  cuad(P(g1, 0, 0), P(g1, 0, r), P(g1, gh, r), P(g1, gh, 0), 'liso', 0x55636f);
  cuad(P(g0, gh, 0), P(g1, gh, 0), P(g1, gh, r), P(g0, gh, r), 'liso', 0x55636f);
  const p0 = 1.95, p1 = 2.52, ph = 1.85;
  for (let i = 1; i < 20; i++) {
    const s = g0 + (g1 - g0) * i / 20;
    const base = (s > p0 - 0.05 && s < p1 + 0.05) ? ph + 0.04 : 0.03;
    B(s - 0.025, s + 0.025, base, gh - 0.05, r, r + 0.035, 'metal', 0x6b7f90);
  }
  F(p0, p1, 0.04, ph, r + 0.015, 'liso', 0x0d0e10);
  B(p0 - 0.05, p0, 0, ph + 0.05, r, r + 0.05, 'metal', 0x4a5a68);
  B(p1, p1 + 0.05, 0, ph + 0.05, r, r + 0.05, 'metal', 0x4a5a68);
  B(p0, p1, ph, ph + 0.05, r, r + 0.05, 'metal', 0x4a5a68);
  B(g0, g1, gh - 0.07, gh, r, r + 0.06, 'metal', 0x4a5a68);
  B(1.83, 1.88, 0.03, gh - 0.05, r, r + 0.05, 'metal', 0x4a5a68);
  // Lamp above the gate
  B(1.68, 1.82, 3.42, 3.56, 0, 0.22, 'metal', 0x3a3b3d);

  // ---------- Small grey door on the right ----------
  F(8.9, 9.72, 0.03, 1.92, 0.012, 'metal', 0x5c5e63);
  B(8.84, 8.9, 0, 1.98, 0, 0.04, 'metal', 0x4b4d51);
  B(9.72, 9.78, 0, 1.98, 0, 0.04, 'metal', 0x4b4d51);
  B(8.9, 9.72, 1.92, 1.98, 0, 0.04, 'metal', 0x4b4d51);
  B(9.58, 9.64, 0.95, 1.05, 0, 0.06, 'metal', 0xa5a5a5);

  // ---------- High window ----------
  const w0 = 9.08, w1 = 10.13, v0 = 3.12, v1 = 3.97;
  F(w0, w1, v0, v1, 0.015, 'vidrio', 0x65757a);
  B(w0 - 0.05, w1 + 0.05, v0 - 0.06, v0, 0, 0.07, 'liso', 0xc5c5bd);
  B(w0 - 0.05, w1 + 0.05, v1, v1 + 0.05, 0, 0.06, 'liso', 0xc5c5bd);
  for (let i = 0; i <= 3; i++) {
    const s = w0 + (w1 - w0) * i / 3;
    B(s - 0.025, s + 0.025, v0, v1, 0, 0.05, 'metal', 0xc5c5bd);
  }
  F(w0, w1, 3.68, 3.71, 0.04, 'metal', 0xc5c5bd);

  // Graffiti strokes on the grey base
  const trazo = (s, y, w, h, n, c) => {
    for (let i = 0; i < n; i++) {
      const a = s + w * i / n, b = s + w * (i + 1) / n;
      const ya = y + (i % 2 ? h : 0), yb = y + (i % 2 ? 0 : h);
      cuad(P(a, ya, 0.012), P(a + 0.035, ya, 0.012), P(b + 0.035, yb, 0.012), P(b, yb, 0.012), 'liso', c);
    }
  };
  trazo(4.6, 1.05, 0.9, 0.35, 7, 0xa4a5a8);
  trazo(6.1, 0.8, 1.3, 0.6, 8, 0x9b9ca0);

  // Coping of the front wall
  B(0.03, L - 0.03, H, H + 0.06, -0.15, 0, 'concreto', 0xc3c1ba);

  // ---------- Red volume set back on the left, with barbed wire ----------
  caja(0.02, 2.8, H - 0.05, 5.5, 3.5, 14.9, 'liso', 0x9c2c2d);
  caja(0.02, 2.8, 5.5, 5.58, 3.42, 14.9, 'concreto', 0x77736d);
  for (let i = 0; i <= 3; i++) {
    const s = 0.15 + i * 0.85;
    B(s - 0.015, s + 0.015, H, 4.88, -0.1, -0.07, 'metal', 0x77706a);
  }
  for (let k = 0; k < 2; k++) {
    B(0.15, 2.7, 4.55 + k * 0.25, 4.565 + k * 0.25, -0.095, -0.08, 'metal', 0x817a74);
  }
  for (let i = 0; i < 18; i++) {
    const a = 0.15 + i * 0.14, b = a + 0.14;
    const ya = i % 2 ? 4.84 : 4.4, yb = i % 2 ? 4.4 : 4.84;
    cuad(P(a, ya, -0.085), P(a + 0.018, ya, -0.085), P(b + 0.018, yb, -0.085), P(b, yb, -0.085), 'metal', 0x817a74);
  }

  // ---------- Covered upper gallery ----------
  prisma([[2.8, 4.2], [10.5, 4.2], [12.2, 14.9], [2.8, 14.9]], H - 0.05, 5.42, 'concreto', MURO, false);
  for (let i = 0; i < 6; i++) {
    const x = 3.05 + i * 1.23;
    ventana('frente', x, x + 1.05, 4.55, 5.3, 4.2, { vidrio: 0x3c474b, marco: 0xb9b7ae, nx: 2, ny: 1 });
  }
  // Posts, rails and mesh along the front edge
  const c0 = 2.92, c1 = 10.05, nC = 8;
  for (let i = 0; i <= nC; i++) {
    const s = c0 + (c1 - c0) * i / nC;
    B(s - 0.045, s + 0.045, H, 5.42, -0.68, -0.59, 'liso', CLARO);
  }
  B(c0, c1, 5.28, 5.42, -0.67, -0.6, 'metal', 0x8b8880);
  B(c0, c1, 4.82, 4.86, -0.655, -0.615, 'metal', CLARO);
  B(c0, c1, H, 4.4, -0.67, -0.6, 'concreto', 0xa9a69e);
  for (let i = 1; i < 56; i++) {
    const s = c0 + (c1 - c0) * i / 56;
    F(s - 0.008, s + 0.008, 4.38, 4.84, -0.635, 'metal', 0x8f8e88);
  }
  // Right side of the gallery: middle post and rail
  const e0 = P(c1, 0, -0.635), e1 = [10.45, 0, 4.2];
  cuad([e0[0], 4.82, e0[2]], [e1[0], 4.82, e1[2]], [e1[0], 4.87, e1[2]], [e0[0], 4.87, e0[2]], 'metal', CLARO);
  cuad([e0[0], H, e0[2]], [e1[0], H, e1[2]], [e1[0], 4.45, e1[2]], [e0[0], 4.45, e0[2]], 'concreto', 0xa9a69e);

  // Corrugated roof with a pale, overhanging front edge
  const a = P(2.75, 0, -0.42), b = P(10.18, 0, -0.42);
  const c = [12.3, 0, 15.0], d = [2.75, 0, 14.95];
  prisma([[a[0], a[2]], [b[0], b[2]], [c[0], c[2]], [d[0], d[2]]], 5.42, 5.52, 'metal', CUBIERTA, true);
  const nR = 30;
  for (let i = 0; i < nR; i++) {
    const t0 = (i + 0.25) / nR, t1 = (i + 0.7) / nR;
    const m = (u, v, t) => [u[0] + (v[0] - u[0]) * t, u[2] + (v[2] - u[2]) * t];
    prisma([m(a, b, t0), m(a, b, t1), m(d, c, t1), m(d, c, t0)], 5.5, 5.56, 'metal', i % 7 === 3 ? 0x98887a : 0xc6c3b8, false);
  }

  // ---------- Round concrete water tank at the rear ----------
  const cx = 4.3, cz = 12, R = 0.85, n = 14;
  const anillo = (rad, y0, y1, col) => {
    for (let i = 0; i < n; i++) {
      const u = 2 * Math.PI * i / n, v = 2 * Math.PI * (i + 1) / n;
      const x0 = cx + rad * Math.cos(u), z0 = cz + rad * Math.sin(u);
      const x1 = cx + rad * Math.cos(v), z1 = cz + rad * Math.sin(v);
      cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], 'concreto', col);
      cuad([cx, y1, cz], [x0, y1, z0], [x1, y1, z1], [cx, y1, cz + 0.001], 'concreto', col);
    }
  };
  anillo(R, 5.48, 6.5, 0x96958c);
  anillo(R + 0.06, 6.46, 6.6, 0xa9a89f);
}
