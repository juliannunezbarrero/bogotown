export const medidas = { ancho: 15.5, fondo: 30, alto: 11 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OLIVA = 0x8f8660, OLIVA2 = 0x827a57, LAD = 0x9c5448, BLANCO = 0xd3d3cd, GRIS = 0x8b8d8c;
  const OSC = 0x2a2e31, CANOPY = 0x5b5148, CONC = 0x8d8872, VID = 0x46535c;

  // ---------- Low brick building (left) ----------
  caja(0.4, 5.8, 0, 3.35, 3, 14.5, 'ladrillo', LAD);
  caja(2.4, 5.8, 0, 3.35, 14.5, 20.5, 'ladrillo', LAD);
  caja(0.36, 5.84, 0, 0.25, 2.96, 14.54, 'concreto', 0x77706a);
  caja(0, 6.1, 3.35, 3.7, 4.25, 21, 'liso', BLANCO);
  caja(0, 5.85, 3.35, 3.7, 2.5, 4.25, 'liso', BLANCO);
  inclinado(0.1, 5.8, 3.72, 2.6, 3.95, 11.7, 'metal', 0xa9acab);
  inclinado(0.1, 5.8, 3.95, 11.7, 3.72, 20.9, 'metal', 0xa9acab);
  for (const x of [0.1, 5.8]) {
    cuad([x, 3.7, 2.6], [x, 3.7, 20.9], [x, 3.8, 20.9], [x, 3.95, 11.7], 'liso', BLANCO);
    cuad([x, 3.7, 2.6], [x, 3.95, 11.7], [x, 3.8, 9], [x, 3.72, 2.6], 'liso', BLANCO);
  }
  // roof sheet ribs seen on the fascia
  for (let i = 0; i < 12; i++) caja(0.2 + i * 0.48, 0.25 + i * 0.48, 3.38, 3.68, 2.47, 2.5, 'metal', 0xaaaaa5);
  // front windows
  ventana('frente', 2.2, 3.35, 2.35, 3.25, 3, {vidrio: OSC, marco: 0x3a3532, nx: 3, ny: 1});
  ventana('frente', 4.05, 5.2, 2.35, 3.25, 3, {vidrio: OSC, marco: 0x3a3532, nx: 3, ny: 1});
  // left side
  ventana('izq', 4.2, 5.9, 1.15, 3.0, 0.4, {vidrio: OSC, marco: 0x4a3a35, nx: 2, ny: 2});
  caja(0.33, 0.4, 0, 2.95, 6.5, 7.6, 'metal', 0x2f3a48);
  ventana('izq', 6.65, 7.45, 2.2, 2.8, 0.33, {vidrio: OSC, marco: 0x2f3a48});
  ventana('izq', 8.5, 9.6, 2.4, 3.2, 0.4, {vidrio: OSC, marco: 0x4a3a35, nx: 2});
  ventana('izq', 10.5, 12.0, 2.4, 3.2, 0.4, {vidrio: OSC, marco: 0x4a3a35, nx: 3});
  // rear porch
  for (const z of [16.4, 18.4, 20.3]) caja(0.4, 0.65, 0, 3.35, z, z + 0.25, 'concreto', BLANCO);
  caja(2.33, 2.4, 0, 2.4, 15.4, 16.4, 'metal', 0x2f3a48);
  ventana('izq', 17.2, 19.6, 1.1, 2.7, 2.4, {vidrio: OSC, marco: BLANCO, nx: 3});
  // right side and back
  for (const z of [5.6, 8.4, 11.2]) ventana('der', z, z + 1.5, 1.3, 2.9, 5.8, {vidrio: OSC, marco: 0x4a3a35, nx: 2});
  caja(5.8, 5.87, 0, 2.5, 13.8, 14.8, 'metal', 0x2f3a48);
  ventana('fondo', 3.1, 4.9, 1.8, 2.9, 20.5, {vidrio: OSC, marco: 0x4a3a35, nx: 3});

  // Link towards the entrance pavilion
  caja(5.8, 10.6, 0, 3.35, 17, 20.5, 'ladrillo', LAD);
  caja(6.1, 10.6, 3.35, 3.65, 16.6, 20.9, 'liso', BLANCO);
  ventana('frente', 6.6, 7.8, 1.2, 2.7, 17, {vidrio: OSC, marco: BLANCO, nx: 2});
  ventana('frente', 8.6, 9.8, 1.2, 2.7, 17, {vidrio: OSC, marco: BLANCO, nx: 2});
  ventana('fondo', 7, 9.6, 1.8, 2.8, 20.5, {vidrio: OSC, marco: BLANCO, nx: 4});

  // ---------- Entrance pavilion with flat canopy (right) ----------
  caja(10.6, 13.5, 0, 4.05, 12, 24, 'ladrillo', 0x8a4c42);
  caja(9.8, 15.5, 4.05, 4.5, 10, 25, 'concreto', CANOPY);
  caja(9.78, 15.5, 4.42, 4.55, 9.95, 25.05, 'metal', 0x77706a);
  for (let i = 0; i < 8; i++) caja(13.5, 15.3, 3.88, 4.05, 10.6 + i * 1.95, 10.75 + i * 1.95, 'metal', 0x443d37);
  for (const x of [10.6, 13.25]) {
    caja(x, x + 0.25, 0, 4.05, 10.6, 10.85, 'concreto', 0xb0afa8);
    // beam tying the front column back to the pavilion wall
    caja(x, x + 0.25, 3.8, 4.05, 10.85, 12, 'concreto', 0xb0afa8);
  }
  for (let i = 0; i < 4; i++) caja(13.5, 13.8, 0, 4.05, 12 + i * 3.9, 12.3 + i * 3.9, 'concreto', 0xb7ad98);
  ventana('frente', 10.9, 12.5, 1.0, 3.2, 12, {vidrio: VID, marco: BLANCO, nx: 2, ny: 2});
  caja(12.65, 13.35, 0, 2.5, 11.94, 12, 'metal', 0x3b4147);
  ventana('der', 12.7, 15.5, 1.0, 3.1, 13.5, {vidrio: VID, marco: 0x55504a, nx: 4});
  ventana('der', 16.7, 19.3, 0.1, 3.1, 13.5, {vidrio: OSC, marco: 0x55504a, nx: 3, ny: 2});
  ventana('der', 20.6, 23.1, 1.0, 3.1, 13.5, {vidrio: VID, marco: 0x55504a, nx: 3});
  ventana('izq', 13, 15.8, 1.2, 2.9, 10.6, {vidrio: OSC, marco: 0x55504a, nx: 3});
  ventana('fondo', 11.2, 12.9, 1.6, 2.9, 24, {vidrio: OSC, marco: 0x55504a, nx: 2});

  // ---------- Guard tower ----------
  const cx = 7.55, cz = 2.0, R = 1.65, zb = 4.2, N = 13;
  caja(6.0, 9.1, 0, 3.8, 0.8, zb, 'concreto', OLIVA2);
  for (let i = 1; i < 6; i++) caja(5.99, 9.11, i * 0.63, i * 0.63 + 0.02, 0.785, zb, 'liso', 0x716a4b);
  const pt = (i, r) => {
    const a = Math.PI * i / N;
    return [cx - r * Math.cos(a), cz - r * Math.sin(a)];
  };
  const banda = (y0, y1, r, mat, col, zf) => {
    for (let i = 0; i < N; i++) {
      const a = pt(i, r), b = pt(i + 1, r);
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    for (const x of [cx - r, cx + r])
      cuad([x, y0, cz], [x, y0, zf], [x, y1, zf], [x, y1, cz], mat, col);
  };
  const tapa = (y, r, mat, col, zf) => {
    for (let i = 0; i < 6; i++) {
      const a = pt(i, r), b = pt(i + 1, r), c = pt(N - i - 1, r), d = pt(N - i, r);
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], mat, col);
    }
    cuad([cx - r, y, cz], [cx + r, y, cz], [cx + r, y, zf], [cx - r, y, zf], mat, col);
  };
  banda(3.8, 6.45, R, 'concreto', OLIVA, zb);
  banda(6.45, 6.8, R - 0.12, 'vidrio', 0x20262a, zb);
  banda(6.8, 7.2, R, 'concreto', OLIVA, zb);
  banda(7.2, 7.9, R - 0.12, 'vidrio', 0x5f7886, zb);
  banda(7.9, 9.1, R, 'concreto', OLIVA, zb);
  tapa(3.8, R, 'concreto', OLIVA2, zb);
  tapa(6.45, R, 'concreto', OLIVA2, zb);
  tapa(6.8, R, 'concreto', OLIVA2, zb);
  tapa(7.2, R, 'concreto', OLIVA2, zb);
  tapa(7.9, R, 'concreto', OLIVA2, zb);
  tapa(9.1, R, 'concreto', 0x9a9270, zb);
  // projecting sill under the glass band
  banda(7.06, 7.18, R + 0.08, 'liso', 0xa39a74, zb);
  tapa(7.18, R + 0.08, 'liso', 0xa39a74, zb);
  tapa(7.06, R + 0.08, 'liso', OLIVA2, zb);
  // back wall and solid window corners
  pano('fondo', cx - R, cx + R, 3.8, 9.1, zb, 'concreto', OLIVA);
  for (const x of [cx - R, cx + R - 0.14]) caja(x, x + 0.14, 6.45, 7.9, 3.0, zb, 'concreto', OLIVA);
  caja(7.1, 8.0, 3.8, 5.9, zb, zb + 0.06, 'metal', 0x4d4a3a);
  // mullions
  for (let i = 0; i <= N; i += 2) {
    const p = pt(i, R - 0.09);
    caja(p[0] - 0.035, p[0] + 0.035, 7.2, 7.9, p[1] - 0.035, p[1] + 0.035, 'metal', 0xc9ccca);
  }
  for (const i of [3, 5, 8, 10]) {
    const p = pt(i, R - 0.09);
    caja(p[0] - 0.12, p[0] + 0.12, 6.45, 6.8, p[1] - 0.04, p[1] + 0.05, 'liso', 0xd6d6cf);
  }
  // conduit and floodlight
  caja(7.92, 7.98, 4.3, 6.3, 0.3, 0.5, 'metal', 0x6f6a50);
  caja(6.75, 7.98, 4.24, 4.3, 0.3, 0.75, 'metal', 0x6f6a50);
  caja(7.8, 8.1, 6.1, 6.35, 0.12, 0.5, 'metal', 0xb9bab4);

  // ---------- Oblique billboard ----------
  const A = [6.5, 4.7], B = [13.2, 15.2];
  const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
  const nx = dz / L, nz = -dx / L, Y0 = 4.85, H = 6.0;
  const P = (u, v, o) => [A[0] + dx * u + nx * o, Y0 + H * v, A[1] + dz * u + nz * o];
  const q = (a, b, c, d, o, col, mat) =>
    cuad(P(a[0], a[1], o), P(b[0], b[1], o), P(c[0], c[1], o), P(d[0], d[1], o), mat || 'liso', col);
  const rect = (u0, u1, v0, v1, o, col, mat) => q([u0, v0], [u1, v0], [u1, v1], [u0, v1], o, col, mat);
  rect(0, 1, 0, 1, 0.15, 0xa9a36f);
  rect(0, 1, 0, 1, -0.15, 0x8a8f92, 'metal');
  for (const u of [0, 1]) cuad(P(u, 0, -0.15), P(u, 0, 0.15), P(u, 1, 0.15), P(u, 1, -0.15), 'metal', GRIS);
  for (const v of [0, 1]) cuad(P(0, v, -0.15), P(1, v, -0.15), P(1, v, 0.15), P(0, v, 0.15), 'metal', GRIS);
  // artwork
  rect(0, 1, 0.62, 1, 0.165, 0xbab588);
  q([0, 0.45], [0.4, 0.6], [0.4, 0.8], [0, 0.7], 0.175, 0x959565);
  q([0.65, 0.5], [1, 0.45], [1, 0.8], [0.65, 0.85], 0.175, 0x8b8d5c);
  rect(0, 1, 0, 0.2, 0.18, 0x343d2a);
  const soldado = (u, v, s, o) => {
    const w = s * H / L;
    const f = (a, b, c, d, k, col) => q([u + a[0] * w, v + a[1] * s], [u + b[0] * w, v + b[1] * s],
      [u + c[0] * w, v + c[1] * s], [u + d[0] * w, v + d[1] * s], o + k, col);
    f([-0.62, 0], [0.62, 0], [0.45, 0.48], [-0.45, 0.48], 0, 0x3d4a30);
    f([-0.3, 0.05], [0.3, 0.05], [0.25, 0.45], [-0.25, 0.45], 0.01, 0x2b3324);
    f([-0.12, 0.42], [0.12, 0.42], [0.12, 0.55], [-0.12, 0.55], 0.015, 0x94684f);
    f([-0.11, 0.5], [0.11, 0.5], [0.19, 0.8], [-0.19, 0.8], 0.02, 0xb58667);
    f([-0.25, 0.74], [0.25, 0.74], [0.23, 0.89], [-0.23, 0.89], 0.025, 0x4a5439);
    f([-0.23, 0.89], [0.23, 0.89], [0.12, 1], [-0.12, 1], 0.025, 0x4a5439);
    f([-0.14, 0.67], [-0.03, 0.67], [-0.03, 0.7], [-0.14, 0.7], 0.03, 0x33251f);
    f([0.03, 0.67], [0.14, 0.67], [0.14, 0.7], [0.03, 0.7], 0.03, 0x33251f);
  };
  soldado(0.09, 0.1, 0.5, 0.19);
  soldado(0.2, 0.1, 0.46, 0.2);
  soldado(0.31, 0.1, 0.48, 0.21);
  soldado(0.77, 0.1, 0.5, 0.19);
  soldado(0.87, 0.1, 0.46, 0.2);
  soldado(0.95, 0.1, 0.42, 0.19);
  soldado(0.58, 0.14, 0.83, 0.23);
  rect(0.04, 0.11, 0.7, 0.86, 0.19, 0xd8d6bd);
  // lettering drawn as small blocks, 3 x 5 grid
  const F = {
    '2': ['111', '001', '111', '100', '111'], '1': ['010', '110', '010', '010', '111'],
    '5': ['111', '100', '111', '001', '111'], A: ['111', '101', '111', '101', '101'],
    N: ['111', '101', '101', '101', '101'], O: ['111', '101', '101', '101', '111'],
    S: ['111', '100', '111', '001', '111'], P: ['111', '101', '111', '100', '100'],
    T: ['111', '010', '010', '010', '010'], R: ['110', '101', '110', '101', '101'],
    I: ['111', '010', '010', '010', '111'], H: ['101', '101', '111', '101', '101'],
    L: ['100', '100', '100', '100', '111'], E: ['111', '100', '110', '100', '111'],
    D: ['110', '101', '101', '101', '110']
  };
  const texto = (t, u, v, du, dv) => {
    for (let k = 0; k < t.length; k++) {
      const g = F[t[k]];
      if (!g) continue;
      for (let r = 0; r < 5; r++) {
        let c = 0;
        while (c < 3) {
          if (g[r][c] !== '1') { c++; continue; }
          let e = c;
          while (e < 3 && g[r][e] === '1') e++;
          const u0 = u + (k * 4 + c) * du, v0 = v + (4 - r) * dv;
          rect(u0, u0 + (e - c) * du, v0, v0 + dv, 0.28, 0xf4f3ea);
          c = e;
        }
      }
    }
  };
  texto('215 ANOS', 0.45, 0.17, 0.0068, 0.023);
  rect(0.45 + 21 * 0.0068, 0.45 + 23 * 0.0068, 0.3, 0.315, 0.28, 0xf4f3ea);
  texto('PATRIA HONOR LEALTAD', 0.35, 0.045, 0.0058, 0.015);

  // rear frame: vertical and horizontal ribs
  for (let i = 0; i <= 8; i++) {
    const u = 0.01 + i * 0.12;
    rect(u, u + 0.012, 0, 1, -0.2, 0x5d6265, 'metal');
    cuad(P(u, 0, -0.15), P(u, 0, -0.2), P(u, 1, -0.2), P(u, 1, -0.15), 'metal', 0x5d6265);
  }
  for (const v of [0.02, 0.34, 0.66, 0.96]) rect(0, 1, v, v + 0.025, -0.21, 0x5d6265, 'metal');
  // lattice supports
  for (const u of [0.06, 0.36, 0.66, 0.92]) {
    const a = P(u, 0, -0.2), b = P(u + 0.065, 0, -0.2);
    for (const p of [a, b]) caja(p[0] - 0.07, p[0] + 0.07, 0, 10.4, p[2] - 0.07, p[2] + 0.07, 'metal', 0x858a8b);
    for (let k = 0; k < 6; k++) {
      const y = 0.2 + k * 0.78, s = k % 2 ? a : b, t = k % 2 ? b : a;
      cuad([s[0], y, s[2]], [t[0], y + 0.72, t[2]], [t[0], y + 0.78, t[2]], [s[0], y + 0.06, s[2]], 'metal', 0x858a8b);
      cuad([a[0], y, a[2]], [b[0], y, b[2]], [b[0], y + 0.05, b[2]], [a[0], y + 0.05, a[2]], 'metal', 0x858a8b);
    }
  }

  // ---------- Perimeter low wall with light fence ----------
  caja(0, 12.4, 0, 0.55, 0, 0.22, 'concreto', CONC);
  caja(12.18, 12.4, 0, 0.55, 0.22, 11.9, 'concreto', CONC);
  for (let i = 0; i < 6; i++) {
    const x = 0.05 + i * 2.44;
    caja(x, x + 0.07, 0.55, 2.8, 0.08, 0.15, 'metal', 0x9a9d9c);
  }
  for (let i = 1; i < 5; i++) caja(12.25, 12.32, 0.55, 2.8, i * 2.7, i * 2.7 + 0.07, 'metal', 0x9a9d9c);
  for (const y of [1.6, 2.7]) {
    caja(0.05, 12.32, y, y + 0.04, 0.09, 0.13, 'metal', 0x9a9d9c);
    caja(12.27, 12.31, y, y + 0.04, 0.13, 10.87, 'metal', 0x9a9d9c);
  }
}
