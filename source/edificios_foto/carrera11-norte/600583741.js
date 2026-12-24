export const medidas = { ancho: 29.3, fondo: 38.8, alto: 36.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd8, BLANCO2 = 0xe6e6e2, LADR = 0x7d5444, VID = 0x5a6871, VID2 = 0x3d4750;
  const MARCO = 0x34322f, GRIS = 0x8b8983, OSC = 0x4a4340;
  const PB = 3.0, FH = 2.85, N = 12;
  const H = PB + (N - 1) * FH;
  const base = i => i === 0 ? 0 : PB + (i - 1) * FH;

  // Inset of a convex polygon
  function inset(pts, d){
    const n = pts.length;
    let cx = 0, cz = 0;
    for (const p of pts){ cx += p[0] / n; cz += p[1] / n; }
    const lines = pts.map((p, i) => {
      const q = pts[(i + 1) % n];
      const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz);
      let nx = dz / l, nz = -dx / l;
      if ((cx - p[0]) * nx + (cz - p[1]) * nz < 0){ nx = -nx; nz = -nz; }
      return [p[0] + nx * d, p[1] + nz * d, dx / l, dz / l];
    });
    return pts.map((p, i) => {
      const a = lines[(i + n - 1) % n], b = lines[i];
      const det = a[2] * b[3] - a[3] * b[2];
      const t = ((b[0] - a[0]) * b[3] - (b[1] - a[1]) * b[2]) / det;
      return [a[0] + a[2] * t, a[1] + a[3] * t];
    });
  }

  // Oblique facade: u runs along the wall, d is the distance outwards
  function cara(P, Q, C){
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.hypot(dx, dz);
    const ux = dx / L, uz = dz / L;
    let nx = uz, nz = -ux;
    if ((C[0] - P[0]) * nx + (C[1] - P[1]) * nz > 0){ nx = -nx; nz = -nz; }
    const pt = (u, y, d) => [P[0] + ux * u + nx * d, y, P[1] + uz * u + nz * d];
    const quad = (a, b, y0, y1, d, m, c) =>
      cuad(pt(a, y0, d), pt(b, y0, d), pt(b, y1, d), pt(a, y1, d), m, c);
    const box = (a, b, y0, y1, d0, d1, m, c, cerrada) => {
      quad(a, b, y0, y1, d1, m, c);
      cuad(pt(a, y0, d0), pt(a, y0, d1), pt(a, y1, d1), pt(a, y1, d0), m, c);
      cuad(pt(b, y0, d0), pt(b, y0, d1), pt(b, y1, d1), pt(b, y1, d0), m, c);
      cuad(pt(a, y1, d0), pt(b, y1, d0), pt(b, y1, d1), pt(a, y1, d1), m, c);
      cuad(pt(a, y0, d0), pt(b, y0, d0), pt(b, y0, d1), pt(a, y0, d1), m, c);
      if (cerrada) quad(a, b, y0, y1, d0, m, c);
    };
    const vent = (a, b, y0, y1, d, partes, col) => {
      quad(a, b, y0, y1, d + 0.03, 'metal', MARCO);
      const g = 0.07, w = (b - a - g) / partes;
      for (let k = 0; k < partes; k++)
        quad(a + g + k * w, a + (k + 1) * w, y0 + g, y1 - g, d + 0.06, 'vidrio', col || VID);
    };
    return { L, quad, box, vent };
  }

  function volumen(pts, y, expuestas, pretil){
    const n = pts.length;
    let cx = 0, cz = 0;
    for (const p of pts){ cx += p[0] / n; cz += p[1] / n; }
    const fs = pts.map((p, i) => cara(p, pts[(i + 1) % n], [cx, cz]));
    fs.forEach((f, i) => {
      f.quad(0, f.L, 0, y, 0, 'liso', BLANCO);
      if (expuestas[i]) f.box(0, f.L, y, pretil, -0.25, 0, 'liso', BLANCO2, true);
    });
    cuad([pts[0][0], y, pts[0][1]], [pts[1][0], y, pts[1][1]],
         [pts[2][0], y, pts[2][1]], [pts[3][0], y, pts[3][1]], 'concreto', GRIS);
    return fs;
  }

  // Stack of glazed balconies with projecting white parapets
  function balcones(f, a, b, partes){
    for (let i = 1; i < N; i++){
      const y = base(i);
      f.box(a, b, y - 0.3, y + 0.8, -0.02, 0.66, 'liso', BLANCO2);
      f.box(a + 0.1, b - 0.1, y + 0.8, y + FH - 0.3, -0.02, 0.42, 'vidrio', i % 4 === 2 ? 0x74858d : VID);
      for (let k = 0; k <= partes; k++){
        const u = a + 0.13 + (b - a - 0.32) * k / partes;
        f.quad(u, u + 0.06, y + 0.8, y + FH - 0.3, 0.45, 'metal', MARCO);
      }
      f.quad(a + 0.1, b - 0.1, y + 1.08, y + 1.13, 0.46, 'metal', MARCO);
    }
    f.box(a, b, H - 0.3, H + 1.0, -0.02, 0.66, 'liso', BLANCO2);
    f.vent(a + 0.3, b - 0.3, 0.6, 2.4, 0, partes, VID2);
  }

  function columna(f, a, b, partes, d, desde, hasta){
    for (let i = desde; i < hasta; i++){
      const y = base(i);
      f.vent(a, b, y + 0.9, y + 2.3, d, partes, i % 3 === 1 ? VID2 : VID);
    }
  }

  // Brick strip with a window on every storey
  function franja(f, a, b, partes, desde, hasta){
    f.box(a, b, 0, H, -0.02, 0.06, 'ladrillo', LADR);
    columna(f, a + 0.12, b - 0.12, partes, 0.06, desde, hasta);
  }

  // ---------- FRONT WING (oblique) ----------
  const ala = inset([[0, 16.3], [18.8, 0], [24.9, 8.6], [4.9, 22.3]], 0.7);
  const A = volumen(ala, H, [1, 1, 1, 1], H + 1);

  // Long front-left facade
  const f = A[0], L = f.L;
  columna(f, L * 0.035, L * 0.105, 1, 0, 1, N);
  franja(f, L * 0.13, L * 0.18, 1, 1, N);
  balcones(f, L * 0.19, L * 0.41, 4);
  columna(f, L * 0.44, L * 0.51, 2, 0, 0, N);
  franja(f, L * 0.54, L * 0.69, 2, 1, N);
  columna(f, L * 0.72, L * 0.78, 1, 0, 1, N);
  // Entrance under the brick bay
  f.vent(L * 0.55, L * 0.68, 0.05, 2.45, 0.06, 4, VID2);
  f.box(L * 0.53, L * 0.70, 2.55, 2.8, -0.02, 0.66, 'concreto', 0xb9b6ae);

  // Front-right facade: window column, brick strip, balconies at the corner
  const g = A[1], R = g.L;
  columna(g, R * 0.14, R * 0.33, 2, 0, 0, N - 1);
  franja(g, R * 0.37, R * 0.53, 2, 0, N - 1);
  g.box(R * 0.14, R * 0.53, base(N - 1) + 0.65, H - 0.25, -0.02, 0.12, 'metal', MARCO);
  for (let k = 0; k < 4; k++){
    const w = R * 0.39 / 4, u = R * 0.14 + k * w;
    g.quad(u + 0.06, u + w - 0.06, base(N - 1) + 0.73, H - 0.33, 0.15, 'vidrio', VID2);
  }
  balcones(g, R * 0.56, R * 0.89, 3);
  g.box(R * 0.90, R * 0.985, 0, H, -0.02, 0.06, 'ladrillo', OSC);
  columna(g, R * 0.91, R * 0.975, 1, 0.06, 1, N);

  // Rear of the wing, only the stretch left free by the core
  const h = A[2];
  columna(h, h.L - 4.6, h.L - 3.2, 2, 0, 0, N);
  columna(h, h.L - 2.2, h.L - 1.2, 1, 0, 1, N);

  // Left end, stepped balconies
  const s = A[3];
  balcones(s, s.L * 0.30, s.L * 0.80, 2);

  // ---------- CENTRAL CORE ----------
  const HC = H - 0.2;
  const C1 = volumen([[10.4, 16.6], [22.7, 8.8], [21.8, 22.2], [13.9, 22.2]], HC, [0, 1, 0, 1], H + 0.6);
  const C2 = volumen([[13.9, 22.2], [21.8, 22.2], [26.3, 28.9], [13.0, 27.6]], HC, [0, 1, 0, 1], H + 0.6);
  franja(C1[1], 4.2, 6.2, 2, 0, N);
  columna(C1[1], 8.2, 10.0, 2, 0, 0, N);
  columna(C1[3], 1.4, 2.8, 2, 0, 0, N);
  columna(C2[1], 2.4, 4.0, 2, 0, 0, N);
  columna(C2[3], 2.2, 3.7, 2, 0, 0, N);

  // Lift machine room and tank
  caja(15.2, 20.8, HC, 36.7, 14.2, 20.6, 'liso', BLANCO);
  caja(15.05, 20.95, 36.65, 36.85, 14.05, 20.75, 'concreto', GRIS);
  pano('frente', 16.2, 17.2, HC, 36.3, 14.17, 'metal', OSC);
  ventana('der', 16.2, 18.4, 35.4, 36.3, 20.8, {vidrio: VID2, marco: MARCO, nx: 3});

  // ---------- REAR WING ----------
  const tras = inset([[6.1, 25.9], [29.3, 28.3], [29.3, 38.8], [4.6, 34.8]], 0.7);
  const B = volumen(tras, H, [1, 1, 1, 1], H + 1);

  // Stretch facing the inner courtyard
  columna(B[0], 1.2, 2.8, 2, 0, 0, N);
  franja(B[0], 3.6, 5.2, 1, 0, N);

  // Right end: blank white wall, as in the photos
  // Rear facade
  const t = B[2], T = t.L;
  balcones(t, T * 0.01, T * 0.17, 3);
  franja(t, T * 0.19, T * 0.27, 2, 0, N);
  columna(t, T * 0.31, T * 0.38, 2, 0, 0, N);
  balcones(t, T * 0.41, T * 0.59, 3);
  columna(t, T * 0.62, T * 0.69, 2, 0, 0, N);
  franja(t, T * 0.73, T * 0.81, 2, 0, N);
  balcones(t, T * 0.83, T * 0.99, 3);

  // Left end
  const z = B[3];
  columna(z, z.L * 0.14, z.L * 0.34, 2, 0, 0, N);
  balcones(z, z.L * 0.48, z.L * 0.88, 2);
}
