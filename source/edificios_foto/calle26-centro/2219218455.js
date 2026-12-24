export const medidas = { ancho: 10.2, fondo: 31.5, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2, D = 31.5, H = 5.8;
  const navy = 0x292a68, gris = 0x85827b, oscuro = 0x4b4843;

  // ---------- Volumes ----------
  caja(0, W, 0, H, 0, 0.25, 'liso', navy);               // tall blind mural wall
  caja(0, W, 0, 5.2, 0.25, D, 'concreto', gris);         // warehouse body
  caja(0, W, H, H + 0.06, 0, 0.27, 'concreto', 0x66676f); // coping
  caja(0.15, 6.75, 5.2, 5.9, 3, D - 0.2, 'concreto', 0x77716a); // raised shed
  caja(9.98, W, 5.2, 5.6, 0.25, D, 'concreto', gris);
  caja(6.75, 9.98, 5.2, 5.6, D - 0.2, D, 'concreto', gris);
  caja(0, 0.15, 5.2, 5.6, 0.25, D, 'concreto', gris);

  // ---------- Gable roof, ridge running front to back ----------
  const xi = 0.02, xd = 6.88, xc = 3.45, ye = 5.87, yr = 7.15, z0 = 2.6, z1 = D - 0.05;
  cuad([xi, ye, z0], [xc, yr, z0], [xc, yr, z1], [xi, ye, z1], 'metal', 0x6d6a65);
  cuad([xc, yr, z0], [xd, ye, z0], [xd, ye, z1], [xc, yr, z1], 'metal', 0x6d6a65);
  for (const z of [3, D - 0.2]) {
    cuad([0.15, 5.9, z], [6.75, 5.9, z], [xc, 7.12, z], [1.8, 6.51, z], 'concreto', 0x6b655e);
  }
  for (const z of [z0, z1]) {
    cuad([xi, ye - 0.16, z], [xc, yr - 0.16, z], [xc, yr, z], [xi, ye, z], 'metal', oscuro);
    cuad([xc, yr - 0.16, z], [xd, ye - 0.16, z], [xd, ye, z], [xc, yr, z], 'metal', oscuro);
  }
  caja(xc - 0.12, xc + 0.12, yr - 0.06, yr + 0.1, z0, z1, 'metal', 0x59564f);
  // sheet joints
  for (let i = 1; i < 14; i++) {
    const z = z0 + i * (z1 - z0) / 14;
    cuad([xi, ye + 0.02, z], [xc, yr + 0.02, z], [xc, yr + 0.02, z + 0.08], [xi, ye + 0.02, z + 0.08], 'metal', 0x514e49);
    cuad([xc, yr + 0.02, z], [xd, ye + 0.02, z], [xd, ye + 0.02, z + 0.08], [xc, yr + 0.02, z + 0.08], 'metal', 0x514e49);
  }
  // dark clerestory under the gable, set back behind the wall
  ventana('frente', 0.7, 6.2, 5.3, 5.8, 3, {vidrio: 0x30383d, marco: 0x4b4843, nx: 6, ny: 1});

  // low side roof with skylights
  techo(6.75, 9.98, 0.27, D - 0.2, 5.22, 'concreto', 0x74716b);
  for (let i = 0; i < 5; i++) {
    const z = 4 + i * 5.3;
    caja(7.7, 9.1, 5.2, 5.36, z, z + 2, 'metal', 0x8f9292);
    techo(7.8, 9.0, z + 0.1, z + 1.9, 5.38, 'vidrio', 0x7f979c);
  }

  // ---------- Mural ----------
  const poly = (pts, capa, color) => {
    const q = pts.map(p => [Math.min(W, Math.max(0, p[0])), Math.min(H, Math.max(0, p[1])), -0.008 * capa]);
    for (let i = 1; i < q.length - 1; i++) {
      const a = q[0], b = q[i], c = q[i + 1];
      const m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, a[2]];
      cuad(a, b, c, m, 'liso', color);
    }
  };
  const elipse = (cx, cy, rx, ry, capa, color) => {
    const pts = [];
    for (let i = 0; i < 16; i++) {
      const t = i * Math.PI / 8;
      pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    poly(pts, capa, color);
  };

  // Face: its centre is near the left end of the lot
  poly([[0, 0], [2.7, 0], [3.0, 2.2], [3.0, 4.6], [2.6, 5.8], [0, 5.8]], 1, 0x284f98);
  poly([[0, 0], [2.3, 0], [2.75, 2], [2.4, 2.6], [0, 2.6]], 2, 0x202653);
  poly([[0, 0.7], [1.6, 0.75], [2.3, 1.7], [2.6, 3.0], [2.45, 4.5], [1.9, 5.35], [0.9, 5.7], [0, 5.65]], 3, 0x3a5da5);
  poly([[0, 0.9], [1.4, 0.95], [2.05, 1.8], [2.3, 3.0], [2.1, 4.3], [1.5, 5.2], [0.7, 5.5], [0, 5.4]], 4, 0x8c3150);
  poly([[0, 4.3], [1.4, 4.2], [1.3, 5.0], [0.7, 5.4], [0, 5.3]], 5, 0x9c4560);
  poly([[1.0, 1.3], [1.5, 1.4], [2.1, 2.4], [1.7, 2.8], [1.1, 2.5]], 5, 0xb23d50);
  poly([[2.72, 2.1], [2.98, 2.5], [3.05, 3.6], [2.85, 3.8], [2.7, 3.3]], 3, 0x3f6db4); // ear
  // brow and eye
  poly([[0.9, 3.85], [1.5, 4.15], [2.1, 4.05], [2.5, 3.8], [2.1, 4.2], [1.5, 4.32], [0.95, 4.05]], 6, 0x1d1b38);
  elipse(1.65, 3.35, 0.72, 0.38, 6, 0x6b2749);
  poly([[0.95, 3.1], [1.6, 2.92], [2.35, 3.15], [1.65, 3.2]], 7, 0x17162d);
  poly([[1.5, 3.3], [1.68, 3.3], [1.72, 4.0], [1.56, 4.0]], 7, 0xd9a9bd);
  poly([[0, 3.12], [0.25, 3.14], [0.25, 3.24], [0, 3.25]], 7, 0x17162d);
  poly([[0, 3.9], [0.32, 3.8], [0.3, 4.02], [0, 4.15]], 6, 0x1d1b38);
  // nose
  poly([[0.45, 3.4], [0.8, 3.4], [0.98, 2.3], [0.3, 2.3]], 6, 0x5b4a8c);
  poly([[0, 1.75], [0.4, 1.6], [0.9, 1.6], [1.4, 1.75], [1.3, 2.05], [0.85, 2.4], [0.35, 2.4], [0, 2.1]], 7, 0x2c56a3);
  poly([[0.05, 1.68], [0.6, 1.55], [1.2, 1.68], [0.6, 1.78]], 8, 0x1a2149);
  // lips
  poly([[0, 0.85], [1.0, 0.85], [1.4, 1.1], [0.85, 1.28], [0.6, 1.22], [0.35, 1.28], [0, 1.2]], 7, 0x7c2338);
  poly([[0, 1.04], [1.35, 1.07], [1.35, 1.12], [0, 1.1]], 8, 0x2a1228);
  poly([[1.75, 1.15], [1.9, 1.15], [2.35, 1.9], [2.2, 1.95]], 6, 0xe0a7b5);
  // red phone
  poly([[0, 0.05], [2.75, 0.05], [2.85, 0.65], [2.65, 0.85], [0, 0.85]], 9, 0xb9303c);
  poly([[0, 0.12], [0.35, 0.12], [0.45, 0.6], [0, 0.62]], 10, 0x23202e);

  // Dark band, pale edge and light blue panel
  poly([[2.6, 5.8], [3.3, 5.8], [4.0, 0], [2.85, 0], [3.0, 2.2]], 2, 0x191a3c);
  poly([[3.3, 5.8], [7.0, 5.8], [6.55, 3.1], [6.5, 0], [4.0, 0]], 1, 0x5f87b8);
  poly([[3.7, 5.8], [6.9, 5.8], [6.6, 4.2], [3.9, 4.2]], 2, 0x7898bd);
  poly([[3.24, 5.8], [3.38, 5.8], [4.08, 0], [3.94, 0]], 3, 0xcfdceb);
  poly([[3.6, 0], [4.3, 0], [4.25, 1.4], [3.55, 1.4]], 4, 0x20244f);

  // Hand
  poly([[4.1, 2.0], [4.6, 2.3], [5.3, 0.05], [4.1, 0.05]], 5, 0xa9c64a);
  poly([[4.5, 2.9], [6.5, 3.1], [8.5, 3.1], [8.8, 2.3], [8.3, 0.1], [5.1, 0.05], [4.4, 1.5]], 6, 0x68a9c1);
  poly([[4.7, 2.75], [6.3, 2.9], [6.5, 1.6], [5.4, 0.7], [4.75, 1.6]], 7, 0x8fc4cb);
  poly([[6.6, 3.0], [8.4, 3.0], [8.4, 2.3], [7.0, 2.1]], 7, 0x8d9fc9);
  poly([[7.9, 2.0], [8.7, 2.2], [8.3, 0.1], [7.95, 0.1]], 7, 0x4a63ae);
  // thumb
  poly([[4.2, 4.7], [4.55, 5.1], [5.1, 5.05], [5.8, 4.5], [6.5, 3.1], [5.0, 2.9], [4.4, 4.0]], 7, 0xc9566a);
  poly([[4.28, 4.68], [4.6, 5.0], [5.05, 4.95], [5.5, 4.5], [5.4, 4.0], [4.6, 4.0]], 8, 0xe3b0bd);
  poly([[5.3, 3.9], [5.85, 4.3], [6.35, 3.3], [5.4, 3.15]], 8, 0xa93350);
  // curled fingers, continuing on the neighbouring wall
  poly([[8.1, 2.4], [8.5, 3.3], [9.3, 3.65], [10.2, 3.7], [10.2, 2.7], [9.3, 2.2], [8.4, 2.1]], 8, 0xb63a50);
  poly([[8.4, 2.5], [8.9, 3.1], [10.2, 3.2], [10.2, 2.9], [9.1, 2.4]], 9, 0xd88a9b);
  poly([[8.9, 1.5], [9.3, 1.95], [10.2, 2.05], [10.2, 0.15], [9.6, 0.4], [9.1, 0.95]], 8, 0xa53d62);
  poly([[9.3, 1.4], [9.6, 1.75], [10.2, 1.75], [10.2, 0.7], [9.7, 0.75]], 9, 0xcf9ab8);

  // Narrow dark blue door; glazed in dark glass, as the wall has no windows
  caja(7.32, 7.4, 0, 2.02, -0.1, 0, 'metal', 0x1f2d58);
  caja(7.92, 8.0, 0, 2.02, -0.1, 0, 'metal', 0x1f2d58);
  caja(7.32, 8.0, 1.94, 2.02, -0.1, 0, 'metal', 0x1f2d58);
  pano('frente', 7.4, 7.92, 0, 1.94, -0.085, 'vidrio', 0x1b2a52);

  // Horizontal ledge crossing the whole mural
  caja(0, W, 3.08, 3.17, -0.13, 0, 'concreto', 0x25243f);

  // Lettering
  const letras = [
    ['C', 2.8, 0x20254f], ['O', 3.65, 0x5f87b8], ['N', 4.5, 0x68a9c1], ['7', 5.4, 0x8fc4cb],
    ['R', 6.3, 0x8fc4cb], ['O', 7.25, 0x8d9fc9], ['L', 8.15, 0x8d9fc9], ['4', 9.15, 0xb63a50]
  ];
  for (const [t, x, f] of letras) {
    aviso('frente', x - 0.15, x + 0.15, 2.5, 2.84, -0.09, t, {fondo: f, tinta: 0xe6dfb0});
  }
  aviso('frente', 4.8, 5.5, 1.35, 2.0, -0.075, '23', {fondo: 0x8fc4cb, tinta: 0x2f7d58});
  aviso('frente', 8.75, 10.1, 4.25, 4.75, -0.02, 'SEK', {fondo: navy, tinta: 0xe4e4ee});
  aviso('frente', 8.95, 10.1, 3.82, 4.22, -0.02, 'BTADS', {fondo: navy, tinta: 0xe4e4ee});
  aviso('frente', 5.5, 6.5, 4.75, 5.05, -0.03, 'epa', {fondo: 0x7898bd, tinta: 0xa9bfd8});

  // ---------- Party walls: blank, with structural joints ----------
  for (let i = 1; i < 7; i++) {
    const z = i * 4.5;
    pano('izq', z, z + 0.2, 0, 5.2, -0.01, 'concreto', 0x706d67);
    pano('der', z, z + 0.2, 0, 5.2, W + 0.01 - 0.01 + 0.005, 'concreto', 0x706d67);
  }

  // ---------- Back (inferred) ----------
  ventana('fondo', 1.0, 3.0, 2.8, 4.0, D - 0.0, {vidrio: 0x46545a, marco: 0x55524d, nx: 3, ny: 2, saliente: 0.03});
  ventana('fondo', 6.6, 8.6, 2.8, 4.0, D - 0.0, {vidrio: 0x46545a, marco: 0x55524d, nx: 3, ny: 2, saliente: 0.03});
  pano('fondo', 4.2, 5.3, 0, 2.2, D + 0.01, 'metal', 0x4c5054);
}
