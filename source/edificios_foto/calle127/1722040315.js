export const medidas = { ancho: 14.0, fondo: 27.3, alto: 24.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The street front is oblique to the lot: s = along the facade, d = depth behind the front line
  const ux = 0.9651, uz = -0.2620, nx = 0.2620, nz = 0.9651;
  const P = (s, d, y) => [s * ux + d * nx, y, 3.8 + s * uz + d * nz];
  const WHITE = 0xe4e5e5, SILVER = 0xd3d7da, FIN = 0x85857f, MULL = 0x9aa1a5;
  const DARK = 0x35373a, JOINT = 0x777b7e, SIDE = 0xc6c7c4, BLUE = 0x1557ad;
  const GL = [0x59666f, 0x53606a, 0x606d75, 0x56636c];

  // quad parallel to the front / parallel to the left side
  const F = (s0, s1, y0, y1, d, m, c) =>
    cuad(P(s0, d, y0), P(s1, d, y0), P(s1, d, y1), P(s0, d, y1), m, c);
  const L = (d0, d1, y0, y1, s, m, c) =>
    cuad(P(s, d1, y0), P(s, d0, y0), P(s, d0, y1), P(s, d1, y1), m, c);
  // vertical prism on 4 plan points [x, z]
  const prism = (q, y0, y1, m, c) => {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], m, c);
    cuad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0, q[2][1]], [q[3][0], y0, q[3][1]], m, c);
  };
  const XZ = (s, d) => { const p = P(s, d, 0); return [p[0], p[2]]; };
  const bar = (s0, s1, y0, y1, d0, d1, m, c) =>
    prism([XZ(s0, d0), XZ(s1, d0), XZ(s1, d1), XZ(s0, d1)], y0, y1, m, c);

  const Y1 = 3.94, B0 = 4.0, H = 3.5, N = 5, ROOF = 21.5;
  const E = [13.98, 20];

  // ---------- MASSING ----------
  prism([XZ(0.8, 1.6), XZ(14.05, 1.6), E, [5.23, 20]], 0, Y1, 'liso', WHITE);
  bar(0.3, 10.9, Y1, ROOF, 0.3, 1.6, 'liso', 0x6d757a);
  prism([XZ(0.3, 1.6), XZ(14.05, 1.6), E, [4.71, 20]], Y1, ROOF, 'liso', SIDE);
  // white panelled blade on the right, set back from the glass box
  prism([XZ(10.9, 0.8), XZ(14.26, 0.8), XZ(14.05, 1.65), XZ(10.9, 1.65)], 0, 24.2, 'liso', WHITE);
  // low rear volume
  caja(5.3, 13.98, 0, 7.4, 19.9, 27.05, 'concreto', 0xb9b8b2);
  // party wall
  pano('der', 1.8, 20, 0, ROOF, 13.99, 'concreto', 0xa9a8a2);

  // ---------- WHITE BLADE JOINTS ----------
  for (const s of [11.95, 13.1]) F(s - 0.015, s + 0.015, 0.3, 24.2, 0.785, 'liso', JOINT);
  for (let y = 1.35; y < 24; y += 2.45) F(10.9, 14.25, y - 0.015, y + 0.015, 0.783, 'liso', JOINT);
  F(10.9, 14.25, 0, 0.3, 0.78, 'liso', DARK);

  // ---------- UPPER FLOORS: CURTAIN WALL ----------
  const nc = 9, s0 = 0.27, s1 = 10.9, w = (s1 - s0) / nc;
  const nl = 7, dl0 = 0.25, dl1 = 8.65, wl = (dl1 - dl0) / nl;
  for (let f = 0; f < N; f++) {
    const b = B0 + f * H;
    const v0 = b + 0.92, v1 = b + H - 0.06;
    // front glass: narrow spandrel strip + tall vision panes
    for (let i = 0; i < nc; i++) {
      const a0 = s0 + i * w, a1 = a0 + w;
      const poster = f === 0 && (i >= 2 && i <= 5 || i === 7);
      F(a0, a1, b + 0.05, b + 0.72, 0.25, 'vidrio', f === 0 ? 0x2d363d : GL[(i + f) % 4]);
      F(a0, a1, v0, v1, 0.25, 'vidrio', GL[(i * 3 + f) % 4]);
      if (poster) {
        F(a0 + 0.04, a1 - 0.04, b + 0.24, b + 0.7, 0.235, 'liso', BLUE);
        F(a0 + 0.14, a0 + 0.62, b + 0.36, b + 0.48, 0.225, 'liso', 0xdfe8f0);
        F(a0 + 0.3, a0 + 0.74, b + 0.48, b + 0.58, 0.225, 'liso', 0xc4d6e8);
        F(a0 + 0.8, a1 - 0.12, b + 0.52, b + 0.57, 0.225, 'liso', 0xffffff);
      }
    }
    for (let i = 0; i <= nc; i++) {
      const s = s0 + i * w;
      bar(s - 0.025, s + 0.025, b + 0.05, v1, 0.17, 0.27, 'metal', MULL);
    }
    // left return glass
    for (let i = 0; i < nl; i++) {
      const a0 = dl0 + i * wl, a1 = a0 + wl;
      L(a0, a1, b + 0.05, b + 0.72, 0.27, 'vidrio', GL[(i + f + 1) % 4]);
      L(a0, a1, v0, v1, 0.27, 'vidrio', GL[(i * 3 + f + 2) % 4]);
      bar(0.2, 0.29, b + 0.05, v1, a1 - 0.025, a1 + 0.025, 'metal', MULL);
    }
    // twin silver lines and the deep sill fin, wrapping the corner
    bar(0.1, 11.0, b - 0.06, b + 0.08, 0.08, 0.31, 'metal', SILVER);
    bar(0.14, 10.95, b + 0.15, b + 0.21, 0.13, 0.31, 'metal', SILVER);
    bar(0.03, 11.12, b + 0.72, b + 0.81, 0.02, 0.31, 'metal', FIN);
    bar(0.1, 11.0, b + 0.81, b + 0.92, 0.1, 0.31, 'metal', 0x6c6d69);
    bar(0.1, 0.31, b - 0.06, b + 0.08, 0.31, dl1, 'metal', SILVER);
    bar(0.14, 0.31, b + 0.15, b + 0.21, 0.31, dl1, 'metal', SILVER);
    bar(0.03, 0.31, b + 0.72, b + 0.81, 0.31, dl1, 'metal', FIN);
    bar(0.1, 0.31, b + 0.81, b + 0.92, 0.31, dl1, 'metal', 0x6c6d69);
    // rear part of the left side: panelled wall with punched windows
    L(dl1, 16.85, b - 0.02, b + 0.02, 0.288, 'liso', JOINT);
    for (let i = 0; i < 3; i++) {
      const c = 10.2 + i * 2.5;
      L(c - 0.87, c + 0.87, b + 0.93, b + 2.77, 0.285, 'metal', MULL);
      L(c - 0.8, c - 0.03, b + 1.0, b + 2.7, 0.27, 'vidrio', GL[(i + f) % 4]);
      L(c + 0.03, c + 0.8, b + 1.0, b + 2.7, 0.27, 'vidrio', GL[(i + f + 1) % 4]);
    }
    // back
    if (b + 1 > 7.4) {
      rejilla(5.4, 13.4, b + 1.0, b + 2.8, 4, 1, (a0, a1, y0, y1) =>
        ventana('fondo', a0, a1, y0, y1, 20, { vidrio: 0x55626b, marco: MULL, nx: 2, ny: 1 }),
        { margenX: 0.25, margenY: 0 });
    }
  }
  // tall blue poster on the first upper floor
  F(s0 + 2 * w + 0.5, s0 + 3 * w - 0.04, 4.98, 7.3, 0.235, 'liso', BLUE);
  F(s0 + 2 * w + 0.62, s0 + 3 * w - 0.2, 5.5, 5.75, 0.225, 'liso', 0xd6e4f2);
  F(s0 + 2 * w + 0.7, s0 + 3 * w - 0.3, 6.3, 6.4, 0.225, 'liso', 0xffffff);

  // ---------- GROUND FLOOR ----------
  // white canopy / soffit under the projecting glass box
  bar(0.06, 11.05, 3.7, 3.95, 0.06, 1.62, 'liso', WHITE);
  bar(0.06, 0.82, 3.7, 3.95, 1.62, 8.65, 'liso', WHITE);
  // dark plinth, planter fronts and entrance steps
  bar(0.5, 10.9, 0, 0.45, 0.9, 1.6, 'liso', DARK);
  bar(0.3, 3.4, 0, 0.5, 0.3, 0.9, 'liso', DARK);
  bar(7.5, 10.9, 0, 0.5, 0.3, 0.9, 'liso', DARK);
  bar(3.4, 7.5, 0, 0.3, 0.6, 0.9, 'liso', 0x45474a);
  bar(3.4, 7.5, 0, 0.15, 0.3, 0.6, 'liso', 0x505255);
  // recessed shopfront
  const g = [0.8, 2.2, 3.6, 4.7, 5.65, 6.6, 8.0, 9.45, 10.9];
  for (let i = 0; i < 8; i++) {
    const door = i === 3 || i === 4;
    F(g[i], g[i + 1], 0.45, 3.7, 1.56, 'vidrio', door ? 0x2b3237 : (i > 4 ? 0x67736f : 0x47524f));
    F(g[i] + 0.03, g[i + 1] - 0.03, 1.35, 1.52, 1.545, 'liso', 0xc3cbca);
  }
  for (const s of g) bar(s - 0.02, s + 0.02, 0.45, 3.7, 1.5, 1.6, 'metal', MULL);
  bar(4.7, 6.6, 2.75, 2.83, 1.48, 1.6, 'metal', SILVER);
  for (const s of [5.52, 5.74]) bar(s, s + 0.04, 1.0, 2.1, 1.44, 1.56, 'metal', SILVER);
  // slim white posts at the entrance
  for (const s of [4.0, 6.45]) bar(s, s + 0.14, 0.45, 3.72, 0.95, 1.09, 'liso', 0xf0f0ee);
  // left side, ground
  for (let i = 0; i < 3; i++) {
    const a = 1.6 + i * 1.3;
    L(a, a + 1.3, 0.45, 3.7, 0.77, 'vidrio', 0x5d6a69);
    bar(0.72, 0.81, 0.45, 3.7, a + 1.28, a + 1.32, 'metal', MULL);
  }
  L(1.6, 16.9, 0, 0.45, 0.76, 'liso', DARK);
  for (let i = 0; i < 4; i++) {
    const a = 6.6 + i * 2.5;
    L(a - 0.06, a + 1.46, 1.94, 3.16, 0.785, 'metal', MULL);
    L(a, a + 1.4, 2.0, 3.1, 0.77, 'vidrio', 0x55626b);
  }

  // ---------- REAR LOW VOLUME ----------
  rejilla(5.6, 13.7, 0.8, 7.2, 4, 2, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 27.05, { vidrio: 0x55626b, marco: MULL, nx: 2, ny: 1 }),
    { margenX: 0.25, margenY: 0.6 });
  rejilla(20.6, 26.6, 0.8, 7.2, 2, 2, (a0, a1, y0, y1) =>
    ventana('izq', a0, a1, y0, y1, 5.3, { vidrio: 0x55626b, marco: MULL, nx: 2, ny: 1 }),
    { margenX: 0.5, margenY: 0.7 });
  techo(5.4, 13.9, 20.05, 26.95, 7.42, 'concreto', 0x8f8e89);

  // ---------- TOP: TERRACE, GLASS BALUSTRADE, ARCHED PENTHOUSE ----------
  bar(0.05, 11.05, ROOF - 0.08, ROOF + 0.1, 0.05, 0.4, 'metal', SILVER);
  bar(0.05, 0.4, ROOF - 0.08, ROOF + 0.1, 0.4, 16.85, 'metal', SILVER);
  for (let i = 0; i < nc; i++) {
    F(s0 + i * w + 0.02, s0 + (i + 1) * w - 0.02, ROOF + 0.1, 22.85, 0.22, 'vidrio', 0x9fb0b6);
    bar(s0 + i * w - 0.02, s0 + i * w + 0.02, ROOF + 0.1, 22.85, 0.2, 0.26, 'metal', SILVER);
  }
  for (let i = 0; i < 12; i++) {
    const a = 0.25 + i * 1.38;
    L(a + 0.02, a + 1.36, ROOF + 0.1, 22.85, 0.22, 'vidrio', 0x9fb0b6);
    bar(0.2, 0.26, ROOF + 0.1, 22.85, a + 1.36, a + 1.4, 'metal', SILVER);
  }
  bar(0.18, 10.92, 22.83, 22.89, 0.19, 0.27, 'metal', SILVER);
  bar(0.18, 0.27, 22.83, 22.89, 0.27, 16.83, 'metal', SILVER);
  caja(13.75, 13.98, ROOF - 0.05, 22.7, 1.9, 20, 'concreto', 0xb5b4ae);
  caja(4.75, 13.98, ROOF - 0.05, 22.7, 19.8, 20, 'concreto', 0xb5b4ae);

  const arc = s => { const t = (s - 6.2) / 4.7; return 24.7 - 1.65 * t * t; };
  const n = 12, r0 = 1.5, r1 = 10.9, TAN = 0xb6a78b;
  for (let i = 0; i < n; i++) {
    const a = r0 + (r1 - r0) * i / n, b = r0 + (r1 - r0) * (i + 1) / n;
    const ya = arc(a), yb = arc(b), t = 0.2;
    cuad(P(a, 2.1, ya), P(b, 2.1, yb), P(b, 11.2, yb), P(a, 11.2, ya), 'metal', TAN);
    cuad(P(a, 2.1, ya - t), P(b, 2.1, yb - t), P(b, 11.2, yb - t), P(a, 11.2, ya - t), 'liso', 0xcfc6b4);
    for (const d of [2.1, 11.2])
      cuad(P(a, d, ya - t), P(b, d, yb - t), P(b, d, yb), P(a, d, ya), 'metal', TAN);
    // penthouse walls below the arch
    const c0 = Math.max(a, 1.9), c1 = Math.min(b, 10.5);
    if (c1 > c0) {
      cuad(P(c0, 2.9, ROOF), P(c1, 2.9, ROOF), P(c1, 2.9, arc(c1) - t), P(c0, 2.9, arc(c0) - t), 'vidrio', GL[i % 4]);
      cuad(P(c0, 10.8, ROOF), P(c1, 10.8, ROOF), P(c1, 10.8, arc(c1) - t), P(c0, 10.8, arc(c0) - t), 'liso', SIDE);
      bar(c0 - 0.025, c0 + 0.025, ROOF, arc(c0) - t, 2.84, 2.92, 'metal', MULL);
    }
  }
  for (const s of [r0, r1]) L(2.1, 11.2, arc(s) - 0.2, arc(s), s, 'metal', TAN);
  L(2.9, 10.8, ROOF, arc(1.9) - 0.2, 1.9, 'vidrio', 0x59666f);
  L(2.9, 10.8, ROOF, arc(10.5) - 0.2, 10.5, 'liso', SIDE);

  // lift / stair box and roof plant at the rear
  caja(10.2, 13.2, ROOF - 0.05, 23.9, 15.2, 18.4, 'concreto', 0xb9b8b2);
  caja(6.2, 7.8, ROOF - 0.05, 22.5, 16.2, 17.4, 'metal', 0x9fa3a5);
}
