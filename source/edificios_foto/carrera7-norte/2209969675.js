export const medidas = { ancho: 11, fondo: 13, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe9e4d8, OCRE = 0xcfa650, ROJO = 0x7d2f2b, BLANCO = 0xf1eee6;
  const OSCURO = 0x2a2523, VID = 0x2c3336, LAMINA = 0xd3d9dc, NERV = 0xb4bcc1;
  const C = 6.2;   // axis of the chapel front
  const F = 0.6;   // main wall plane, behind the portico

  // Helpers for curved outlines
  function espejo(m, cx) {
    const r = [];
    for (let i = m.length - 1; i > 0; i--) r.push([cx - m[i][0], m[i][1]]);
    for (let i = 0; i < m.length; i++) r.push([cx + m[i][0], m[i][1]]);
    return r;
  }
  function muro(pts, y0, z0, z1, col) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      cuad([a[0], y0, z0], [b[0], y0, z0], [b[0], b[1], z0], [a[0], a[1], z0], 'liso', col);
      cuad([a[0], y0, z1], [b[0], y0, z1], [b[0], b[1], z1], [a[0], a[1], z1], 'liso', col);
    }
    for (const e of [pts[0], pts[pts.length - 1]])
      cuad([e[0], y0, z0], [e[0], y0, z1], [e[0], e[1], z1], [e[0], e[1], z0], 'liso', col);
  }
  function franja(pts, g, z0, z1, col) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      for (const z of [z0, z1])
        cuad([a[0], a[1] - g, z], [b[0], b[1] - g, z], [b[0], b[1], z], [a[0], a[1], z], 'liso', col);
      cuad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], 'liso', col);
      cuad([a[0], a[1] - g, z0], [b[0], b[1] - g, z0], [b[0], b[1] - g, z1], [a[0], a[1] - g, z1], 'liso', col);
    }
    for (const e of [pts[0], pts[pts.length - 1]])
      cuad([e[0], e[1] - g, z0], [e[0], e[1] - g, z1], [e[0], e[1], z1], [e[0], e[1], z0], 'liso', col);
  }
  function arco(cx, cy, r0, r1, z0, z1, col, n) {
    for (let i = 0; i < n; i++) {
      const t = Math.PI * i / n, u = Math.PI * (i + 1) / n;
      const p = (r, w, z) => [cx + r * Math.cos(w), cy + r * Math.sin(w), z];
      cuad(p(r0, t, z0), p(r1, t, z0), p(r1, u, z0), p(r0, u, z0), 'liso', col);
      cuad(p(r0, t, z1), p(r1, t, z1), p(r1, u, z1), p(r0, u, z1), 'liso', col);
      cuad(p(r1, t, z0), p(r1, t, z1), p(r1, u, z1), p(r1, u, z0), 'liso', col);
      cuad(p(r0, t, z0), p(r0, t, z1), p(r0, u, z1), p(r0, u, z0), 'liso', col);
    }
  }
  function medioDisco(cx, cy, r, z, mat, col, n) {
    for (let i = 0; i < n; i++) {
      const x0 = cx - r * Math.cos(Math.PI * i / n), x1 = cx - r * Math.cos(Math.PI * (i + 1) / n);
      const y0 = cy + r * Math.sin(Math.PI * i / n), y1 = cy + r * Math.sin(Math.PI * (i + 1) / n);
      cuad([x0, cy, z], [x1, cy, z], [x1, y1, z], [x0, y0, z], mat, col);
    }
  }

  // Nave, with recessed entrance
  const D = 1.05, HP = 2.45;
  caja(1.85, C - D, 0, HP, F, 12.8, 'liso', CREMA);
  caja(C + D, 10.95, 0, HP, F, 12.8, 'liso', CREMA);
  caja(C - D, C + D, 0, HP, 1.6, 12.8, 'liso', CREMA);
  caja(1.85, 10.95, HP, 4.0, F, 12.8, 'liso', CREMA);

  // Slanted left buttress in front of the tower
  cuad([1.0, 0, F], [1.85, 0, F], [1.85, 4.0, F], [1.8, 4.0, F], 'liso', CREMA);
  cuad([1.0, 0, 1.0], [1.85, 0, 1.0], [1.85, 4.0, 1.0], [1.8, 4.0, 1.0], 'liso', CREMA);
  cuad([1.0, 0, F], [1.0, 0, 1.0], [1.8, 4.0, 1.0], [1.8, 4.0, F], 'liso', CREMA);

  // Stepped and curved parapet
  const paso = [[0, 5.1], [1.2, 5.1], [1.3, 4.95], [1.45, 4.84], [1.65, 4.8], [2.3, 4.8],
    [2.4, 4.64], [2.55, 4.53], [2.75, 4.49], [3.4, 4.49], [3.5, 4.34], [3.65, 4.23], [3.85, 4.18], [4.35, 4.18]];
  const perfil = espejo(paso, C);
  perfil.push([10.97, 4.18]);
  muro(perfil, 3.99, F, 0.9, CREMA);
  franja(perfil, 0.17, F - 0.1, 0.98, OCRE);

  // Bell arch crowning the front
  for (const s of [-1, 1]) {
    const a = C + s * 0.4, b = C + s * 0.68, c = C + s * 0.82;
    caja(Math.min(a, b), Math.max(a, b), 5.08, 5.28, F, 0.9, 'liso', BLANCO);
    caja(Math.min(b, c), Math.max(b, c), 5.08, 5.28, F - 0.07, 0.96, 'liso', OCRE);
  }
  arco(C, 5.28, 0.4, 0.68, F, 0.9, BLANCO, 14);
  arco(C, 5.28, 0.68, 0.82, F - 0.07, 0.96, OCRE, 14);

  // Projecting portico
  caja(C - 2.7, C - D, 0, HP, 0, F, 'liso', CREMA);
  caja(C + D, C + 2.7, 0, HP, 0, F, 'liso', CREMA);
  caja(C - 2.7, C + 2.7, HP, 2.65, 0, F, 'liso', CREMA);
  const port = espejo([[0, 3.95], [0.35, 3.92], [0.7, 3.82], [1.0, 3.65], [1.2, 3.46], [1.35, 3.32],
    [1.5, 3.27], [1.95, 3.25], [2.05, 3.08], [2.2, 2.95], [2.38, 2.9], [2.75, 2.9]], C);
  muro(port, 2.64, 0, F, CREMA);
  franja(port, 0.17, -0.14, F, OCRE);
  medioDisco(C, 2.5, 0.9, -0.02, 'liso', 0xd9cfb8, 14);
  arco(C, 2.5, 0.88, 1.0, -0.07, 0.02, OCRE, 14);
  caja(C - 1.0, C + 1.0, 2.43, 2.53, -0.06, 0.02, 'liso', BLANCO);

  // Red pilasters
  for (const d of [-2.3, -1.28, 1.28, 2.3]) {
    caja(C + d - 0.18, C + d + 0.18, 0, 2.35, -0.09, 0.02, 'liso', ROJO);
    caja(C + d - 0.23, C + d + 0.23, 2.35, 2.46, -0.12, 0.02, 'liso', BLANCO);
    caja(C + d - 0.22, C + d + 0.22, 0, 0.14, -0.12, 0.02, 'liso', BLANCO);
  }

  // Entrance: dark glazed doorway and open timber leaves
  ventana('frente', C - D, C + D, 0.03, HP - 0.02, 1.6, { vidrio: 0x171a1c, marco: 0x4b2520, nx: 2, ny: 1 });
  caja(C + D - 0.08, C + D, 0, HP - 0.05, 0.65, 1.55, 'liso', 0x673029);
  caja(C - D, C - D + 0.08, 0, HP - 0.05, 0.65, 1.55, 'liso', 0x673029);
  caja(C - 1.5, C + 1.5, 0, 0.07, -0.35, 0.05, 'concreto', 0xa79f93);

  // Arched windows either side of the portico
  for (const cx of [C - 3.45, C + 3.45]) {
    const r = 0.4;
    ventana('frente', cx - r, cx + r, 0.55, 1.75, F, { vidrio: VID, marco: 0x4a3a32, nx: 2, ny: 2 });
    medioDisco(cx, 1.75, r, F - 0.025, 'vidrio', VID, 10);
    arco(cx, 1.75, r - 0.03, r + 0.07, F - 0.07, F + 0.01, 0x4a3a32, 10);
    caja(cx - 0.02, cx + 0.02, 1.75, 2.14, F - 0.05, F + 0.01, 'liso', 0x4a3a32);
    caja(cx - 0.52, cx + 0.52, 0.43, 0.54, F - 0.1, F + 0.01, 'liso', BLANCO);
  }
  // Wall lanterns
  for (const x of [C - 2.92, C + 4.25]) {
    caja(x - 0.06, x + 0.06, 2.3, 2.58, F - 0.16, F + 0.01, 'metal', OSCURO);
  }

  // Bell tower
  const T0 = 0.14, T1 = 1.86, Z0 = 1.0, Z1 = 2.7, tc = 1.0, tr = 0.37, YS = 6.3, YT = 6.9;
  caja(T0, T1, 0, 4.95, Z0, Z1, 'liso', ROJO);
  caja(T0, tc - tr, 4.95, YT, Z0, Z1, 'liso', ROJO);
  caja(tc + tr, T1, 4.95, YT, Z0, Z1, 'liso', ROJO);
  const na = 12;
  for (let i = 0; i < na; i++) {
    const t = Math.PI * i / na, u = Math.PI * (i + 1) / na;
    const xa = tc - tr * Math.cos(t), xb = tc - tr * Math.cos(u);
    const ya = YS + tr * Math.sin(t), yb = YS + tr * Math.sin(u);
    for (const z of [Z0, Z1])
      cuad([xa, ya, z], [xb, yb, z], [xb, YT, z], [xa, YT, z], 'liso', ROJO);
    cuad([xa, ya, Z0], [xb, yb, Z0], [xb, yb, Z1], [xa, ya, Z1], 'liso', BLANCO);
  }
  for (const z of [Z0, Z1]) {
    arco(tc, YS, tr - 0.01, tr + 0.08, z - 0.03, z + 0.03, BLANCO, 12);
    caja(tc - tr - 0.08, tc - tr + 0.01, 4.95, YS, z - 0.03, z + 0.03, 'liso', BLANCO);
    caja(tc + tr - 0.01, tc + tr + 0.08, 4.95, YS, z - 0.03, z + 0.03, 'liso', BLANCO);
    caja(tc - tr - 0.12, tc + tr + 0.12, 4.86, 4.96, z - 0.05, z + 0.05, 'liso', BLANCO);
  }
  // Tower cap: cornice and curved pediment
  caja(0.05, 1.95, YT, 7.03, Z0 - 0.09, Z1 + 0.09, 'liso', BLANCO);
  caja(0, 2.0, 7.03, 7.15, Z0 - 0.14, Z1 + 0.14, 'liso', OCRE);
  const gorro = espejo([[0, 7.75], [0.22, 7.73], [0.42, 7.66], [0.57, 7.55], [0.66, 7.43], [0.76, 7.35], [0.95, 7.32]], tc);
  muro(gorro, 7.14, Z0 - 0.04, Z1 + 0.04, BLANCO);
  franja(gorro, 0.13, Z0 - 0.12, Z1 + 0.12, OCRE);

  // Pale metal roof, ridge parallel to the front
  const zr = 6.9, yr = 5.55, ye = 4.03;
  inclinado(1.87, 11, ye, 0.9, yr, zr, 'metal', LAMINA);
  cuad([1.87, yr, zr], [11, yr, zr], [11, ye, 13], [1.87, ye, 13], 'metal', LAMINA);
  for (let i = 0; i <= 22; i++) {
    const x = 1.9 + i * 0.41;
    cuad([x, ye + 0.02, 0.9], [x + 0.05, ye + 0.02, 0.9], [x + 0.05, yr + 0.02, zr], [x, yr + 0.02, zr], 'metal', NERV);
    cuad([x, yr + 0.02, zr], [x + 0.05, yr + 0.02, zr], [x + 0.05, ye + 0.02, 13], [x, ye + 0.02, 13], 'metal', NERV);
  }
  caja(1.87, 11, yr - 0.06, yr + 0.05, zr - 0.14, zr + 0.14, 'metal', NERV);
  for (const x of [1.88, 10.95])
    cuad([x, 3.99, zr], [x, 3.99, 0.9], [x, yr, zr], [x, 3.99, 12.85], 'liso', CREMA);
  caja(1.87, 11, 3.9, 4.03, 12.78, 13, 'metal', NERV);

  // Inferred side and rear openings
  for (let i = 0; i < 3; i++) {
    const z = 3.6 + i * 3.1;
    ventana('der', z, z + 1.0, 1.0, 2.5, 10.95, { vidrio: VID, marco: 0x4a3a32, nx: 2, ny: 2, saliente: 0.04 });
    ventana('izq', z, z + 1.0, 1.0, 2.5, 1.85, { vidrio: VID, marco: 0x4a3a32, nx: 2, ny: 2 });
  }
  ventana('fondo', 3.2, 4.4, 1.0, 2.4, 12.8, { vidrio: VID, marco: 0x4a3a32, nx: 2 });
  ventana('fondo', 8.4, 9.6, 1.0, 2.4, 12.8, { vidrio: VID, marco: 0x4a3a32, nx: 2 });
  caja(5.9, 6.9, 0, 2.2, 12.78, 12.86, 'liso', 0x673029);
}
