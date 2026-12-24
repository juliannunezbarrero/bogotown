export const medidas = { ancho: 12.4, fondo: 25.3, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Walled lot: graffiti street wall, slanted wire fence, large billboard.
  // The orange party wall and the brick blocks behind belong to neighbours.
  // The low rear shed and its windows are inferred (barely visible in the photos).
  const W = 12.4, D = 25.3, H = 2.6;
  const NEGRO = 0x1d1b1c, ACERO = 0x25282c;

  // ---------- helpers ----------
  const az = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7 + 4.3) * 43758.5453; return s - Math.floor(s); };
  const q = (z, a, b, c, d, col) =>
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  const elipse = (z, cx, cy, rx, ry, col, n = 12) => {
    const p = k => [cx + rx * Math.cos(k * 2 * Math.PI / n), cy + ry * Math.sin(k * 2 * Math.PI / n)];
    for (let k = 0; k < n; k += 2) q(z, [cx, cy], p(k), p(k + 1), p(k + 2), col);
  };
  const trazo = (z, ox, oy, sx, sy, pts, w, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const x0 = ox + pts[i][0] * sx, y0 = oy + pts[i][1] * sy;
      const x1 = ox + pts[i + 1][0] * sx, y1 = oy + pts[i + 1][1] * sy;
      const L = Math.hypot(x1 - x0, y1 - y0) || 1;
      const ux = (x1 - x0) / L * w / 2, uy = (y1 - y0) / L * w / 2;
      q(z, [x0 - ux - uy, y0 - uy + ux], [x1 + ux - uy, y1 + uy + ux],
           [x1 + ux + uy, y1 + uy - ux], [x0 - ux + uy, y0 - uy - ux], col);
    }
  };
  // inclined square bar lying in a y-z plane
  const barra = (x, y0, z0, y1, z1, w, col) => {
    const L = Math.hypot(y1 - y0, z1 - z0), h = w / 2;
    const ny = -(z1 - z0) / L * h, nz = (y1 - y0) / L * h;
    for (const s of [-1, 1]) {
      cuad([x - h, y0 + s * ny, z0 + s * nz], [x + h, y0 + s * ny, z0 + s * nz],
           [x + h, y1 + s * ny, z1 + s * nz], [x - h, y1 + s * ny, z1 + s * nz], 'metal', col);
      cuad([x + s * h, y0 - ny, z0 - nz], [x + s * h, y0 + ny, z0 + nz],
           [x + s * h, y1 + ny, z1 + nz], [x + s * h, y1 - ny, z1 - nz], 'metal', col);
    }
  };

  // ---------- lot floor and perimeter walls ----------
  caja(0, W, 0, 0.08, 0, D, 'concreto', 0x8b867b);
  caja(0, 11.2, 0, H, 0, 0.2, 'concreto', 0x4a3026);
  caja(12.25, W, 0, H, 0, 0.2, 'concreto', 0x8a7a68);
  caja(11.2, 12.25, 2.08, H, 0, 0.2, 'concreto', 0x4a3026);
  caja(0, 0.18, 0, H, 0.2, D, 'concreto', 0xa39c90);
  caja(W - 0.18, W, 0, H, 0.2, D, 'concreto', 0xb5ada0);
  caja(0.18, W - 0.18, 0, 3.3, D - 0.2, D, 'ladrillo', 0xa8917f);
  // concrete joints / buttresses inside
  for (let i = 0; i < 5; i++) caja(0.2 + i * 2.7, 0.45 + i * 2.7, 0, H, 0.2, 0.4, 'concreto', 0x918b80);

  // ---------- mural background: stained-glass patchwork ----------
  const pal = [0xb5532c, 0xd08a3c, 0x8e2f28, 0xd9b36a, 0x6f4a2c, 0xc46f35, 0xa83a2c, 0xc9a05a, 0x7d7434, 0xdcc48c];
  const nx = 26, ny = 6;
  const vert = (i, j) => [
    (i === 0 || i === nx) ? i * 11.2 / nx : (i + (az(i, j) - 0.5) * 0.85) * 11.2 / nx,
    (j === 0 || j === ny) ? 0.03 + j * (H - 0.06) / ny : 0.03 + (j + (az(j + 40, i) - 0.5) * 0.8) * (H - 0.06) / ny
  ];
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const v = [vert(i, j), vert(i + 1, j), vert(i + 1, j + 1), vert(i, j + 1)];
    const cx = (v[0][0] + v[1][0] + v[2][0] + v[3][0]) / 4;
    const cy = (v[0][1] + v[1][1] + v[2][1] + v[3][1]) / 4;
    const e = v.map(p => [cx + (p[0] - cx) * 0.88, cy + (p[1] - cy) * 0.88]);
    let c = pal[Math.floor(az(i + 9, j + 17) * pal.length)];
    if (i > 13 && i < 19 && j > 3 && az(i, j + 70) > 0.5) c = 0x7fa83a;
    q(-0.012, e[0], e[1], e[2], e[3], c);
  }
  for (let i = 0; i < 4; i++)
    pano('frente', 11.23 + i * 0.29, 11.47 + i * 0.29, 2.13, 2.56, -0.012, 'liso', pal[(i * 3 + 1) % pal.length]);

  // ---------- graffiti lettering ----------
  const L = {
    E: [[1, 1], [0, 0.95], [0, 0.5], [0.8, 0.5], [0, 0.5], [0, 0], [1, 0.05]],
    R: [[0, 0], [0, 1], [0.9, 0.85], [0.8, 0.5], [0.1, 0.45], [1, 0]],
    S: [[1, 0.9], [0.2, 1], [0, 0.65], [0.9, 0.4], [0.8, 0], [0, 0.08]],
    T: [[0, 0.95], [1, 1], [0.5, 0.97], [0.5, 0]],
    A: [[0, 0], [0.5, 1], [1, 0], [0.75, 0.4], [0.25, 0.4]],
    I: [[0.5, 0], [0.5, 1]],
    Z: [[0, 0.95], [1, 1], [0.05, 0.05], [1, 0]],
    C: [[1, 0.9], [0.3, 1], [0, 0.5], [0.3, 0], [1, 0.1]]
  };
  const tag = (txt, x0, x1, y0, y1, w, borde, relleno, tilt) => {
    const n = txt.length, p = (x1 - x0) / n;
    for (let i = 0; i < n; i++)
      trazo(-0.024, x0 + i * p + p * 0.16, y0 + tilt * (i % 2), p * 0.68, y1 - y0, L[txt[i]], w + 0.1, borde);
    for (let i = 0; i < n; i++)
      trazo(-0.036, x0 + i * p + p * 0.16, y0 + tilt * (i % 2), p * 0.68, y1 - y0, L[txt[i]], w, relleno);
  };
  tag('ERSTA', 0.25, 2.05, 0.8, 1.95, 0.11, NEGRO, 0xe6e4df, 0.08);
  tag('SCSE', 2.25, 3.85, 0.65, 1.75, 0.17, 0x7b4c62, 0xcdb2c4, 0.12);
  // silver-blue piece
  q(-0.018, [4.0, 0.45], [6.65, 0.4], [6.6, 2.1], [4.05, 2.15], 0x6d7ea6);
  tag('SIZE', 4.1, 6.6, 0.6, 1.9, 0.26, 0x2c3560, 0xb3bdcc, 0.06);
  // triangular one-eyed character
  q(-0.02, [6.75, 0.65], [8.1, 0.65], [7.5, 2.4], [7.36, 2.4], 0x1f2a2c);
  q(-0.03, [6.95, 0.77], [7.9, 0.77], [7.47, 2.2], [7.39, 2.2], 0x8fa7a5);
  elipse(-0.026, 7.43, 2.3, 0.55, 0.1, 0x86b3b6);
  elipse(-0.038, 7.43, 1.45, 0.18, 0.14, 0xeeeeea);
  elipse(-0.046, 7.43, 1.45, 0.07, 0.09, NEGRO, 8);
  trazo(-0.04, 7.18, 0.9, 0.5, 0.25, [[0, 0.8], [0.3, 0], [0.7, 0], [1, 0.8]], 0.05, NEGRO);
  // purple piece
  q(-0.018, [8.2, 0.95], [10.85, 0.75], [10.75, 1.7], [8.45, 1.9], 0x4b3b78);
  elipse(-0.02, 9.6, 1.45, 1.15, 0.85, 0x4b3b78);
  tag('SICES', 8.3, 10.85, 0.85, 1.95, 0.24, 0x3d2d68, 0xb7a5cf, 0.12);
  elipse(-0.03, 8.95, 2.3, 0.13, 0.12, 0xb7a5cf, 8);

  // meter hatch low in the wall
  caja(7.68, 8.34, 0.24, 0.82, -0.05, 0, 'concreto', 0x77736c);
  ventana('frente', 7.75, 8.27, 0.31, 0.75, -0.05, {vidrio: 0x3b4246, marco: 0x55575a, grosor: 0.04, saliente: 0.02, nx: 4, ny: 3});

  // ---------- recessed street door with gorilla mural ----------
  caja(11.2, 12.25, 0, 2.08, 0.1, 0.18, 'metal', 0x8d8778);
  caja(11.2, 11.27, 0, 2.08, -0.02, 0.1, 'concreto', 0x9b8f7c);
  caja(12.18, 12.25, 0, 2.08, -0.02, 0.1, 'concreto', 0x9b8f7c);
  pano('frente', 11.42, 12.04, 1.4, 1.98, 0.09, 'liso', 0x9ca09c);
  trazo(0.08, 11.5, 1.5, 0.45, 0.35, [[0, 0], [0.2, 1], [0.45, 0.2], [0.7, 1], [1, 0.1]], 0.03, 0x34383a);
  elipse(0.085, 11.73, 0.75, 0.41, 0.58, NEGRO);
  elipse(0.075, 11.73, 0.95, 0.31, 0.24, 0x9a9080);
  elipse(0.075, 11.73, 0.52, 0.34, 0.27, 0x9a9080);
  for (const s of [-1, 1]) {
    elipse(0.065, 11.73 + s * 0.13, 0.95, 0.07, 0.05, 0xf0ede2, 8);
    trazo(0.06, 11.73, 0.98, s, 1, [[0.04, 0.02], [0.24, 0.11]], 0.05, NEGRO);
    elipse(0.065, 11.73 + s * 0.06, 0.75, 0.04, 0.035, NEGRO, 8);
  }
  pano('frente', 11.51, 11.95, 0.4, 0.58, 0.065, 'liso', NEGRO);
  for (let i = 0; i < 5; i++) pano('frente', 11.53 + i * 0.083, 11.595 + i * 0.083, 0.42, 0.56, 0.055, 'liso', 0xe9e4d4);
  caja(12.08, 12.12, 0.95, 1.12, 0.05, 0.1, 'metal', 0x3a3a3a);

  // ---------- slanted security fence over the wall ----------
  for (let i = 0; i < 6; i++) {
    const x = 0.2 + i * 2.4;
    caja(x - 0.04, x + 0.04, H - 0.05, 3.32, 0.06, 0.14, 'metal', ACERO);
    barra(x, 3.27, 0.12, 4.45, -1.05, 0.08, ACERO);
  }
  for (let k = 0; k < 7; k++) {
    const t = k / 6, y = 3.3 + t * 1.1, z = 0.09 - t * 1.09, g = k % 3 === 0 ? 0.018 : 0.009;
    caja(0.16, 12.24, y - g, y + g, z - g, z + g, 'metal', 0x3a3d40);
  }
  caja(0.16, 12.24, 2.93, 2.96, 0.085, 0.115, 'metal', 0x3a3d40);
  for (let i = 0; i < 40; i++) {
    const x = 0.35 + i * 0.3;
    cuad([x, 3.3, 0.09], [x + 0.012, 3.3, 0.09], [x + 0.012, 4.4, -1.0], [x, 4.4, -1.0], 'metal', 0x4a4d50);
  }

  // ---------- billboard ----------
  const X0 = 1, X1 = 11, Y0 = 3.7, Y1 = 7.5, Z = 1.6;
  caja(X0, X1, Y0, Y1, Z, Z + 0.14, 'liso', 0x1d4a9e);
  caja(X0, X1, Y1, Y1 + 0.05, Z - 0.02, Z + 0.18, 'metal', 0x2b3038);
  caja(X0, X1, Y0 - 0.05, Y0, Z - 0.02, Z + 0.18, 'metal', 0x2b3038);
  for (const x of [1.5, 4.6, 7.7, 10.7]) {
    caja(x - 0.09, x + 0.09, 0, Y1 - 0.1, Z + 0.14, Z + 0.32, 'metal', 0x3d4146);
    barra(x, 0.05, Z + 2.3, 5.6, Z + 0.25, 0.09, 0x3d4146);
    caja(x - 0.25, x + 0.25, 0, 0.3, Z + 2.05, Z + 2.5, 'concreto', 0x8f8a80);
  }
  caja(8.95, 9.2, 0, Y0, Z + 0.02, Z + 0.24, 'concreto', 0x9c9588);
  for (let k = 0; k < 4; k++)
    caja(X0 + 0.05, X1 - 0.05, 3.95 + k * 1.05, 4.02 + k * 1.05, Z + 0.14, Z + 0.21, 'metal', 0x565b60);
  // lighter blue sweeps
  q(Z - 0.01, [3.6, Y0], [7.2, Y0], [9.2, Y1], [5.6, Y1], 0x2458b4);
  q(Z - 0.01, [8.6, Y0], [X1, Y0], [X1, 6.3], [9.6, 5.6], 0x173c86);
  // lettering
  aviso('frente', 1.75, 3.35, 6.3, 6.8, Z - 0.02, '50 AÑOS', {fondo: 0x1d4a9e, tinta: 0xd9bd72});
  aviso('frente', 1.2, 3.85, 5.15, 6.2, Z - 0.02, 'CORPAS', {fondo: 0x1d4a9e, tinta: 0xf4f4f0});
  aviso('frente', 1.9, 3.8, 4.65, 5.08, Z - 0.02, 'futuro', {fondo: 0x1d4a9e, tinta: 0xc9d8ee});
  aviso('frente', 1.2, 3.8, 3.95, 4.25, Z - 0.02, 'www.juanncorpas.edu.co', {fondo: 0x1d4a9e, tinta: 0xffffff});

  // people on the billboard
  const persona = (x, y, ropa, pelo, largo, dz) => {
    const z = Z - 0.02 - dz;
    if (largo) q(z, [x - 0.36, y - 0.85], [x + 0.36, y - 0.85], [x + 0.27, y + 0.2], [x - 0.27, y + 0.2], pelo);
    q(z - 0.006, [x - 0.62, Y0 + 0.02], [x + 0.6, Y0 + 0.02], [x + 0.56, y - 0.75], [x - 0.56, y - 0.75], ropa);
    q(z - 0.006, [x - 0.56, y - 0.75], [x + 0.56, y - 0.75], [x + 0.16, y - 0.42], [x - 0.16, y - 0.42], ropa);
    q(z - 0.012, [x - 0.12, y - 0.62], [x + 0.12, y - 0.62], [x + 0.11, y - 0.2], [x - 0.11, y - 0.2], 0xc98f70);
    elipse(z - 0.012, x, y + 0.08, 0.29, 0.36, pelo);
    elipse(z - 0.018, x, y - 0.03, 0.21, 0.3, 0xdba98a);
    trazo(z - 0.024, x - 0.09, y - 0.17, 0.18, 0.04, [[0, 1], [0.5, 0], [1, 1]], 0.03, 0xf5efe8);
    for (const s of [-1, 1]) elipse(z - 0.024, x + s * 0.08, y + 0.03, 0.03, 0.02, 0x2a1c18, 6);
  };
  persona(6.75, 6.6, 0x4d4a5c, 0x2a1d18, false, 0);
  persona(4.5, 6.4, 0xe8ecf0, 0x2b1a16, true, 0.03);
  persona(5.6, 6.4, 0x2a62b8, 0x35211a, false, 0.06);
  persona(7.9, 6.45, 0x17161a, 0x2e1b16, true, 0.06);
  // lapels, nurse cap, tie
  trazo(Z - 0.07, 4.25, 4.4, 0.5, 1.4, [[0, 1], [0.5, 0], [1, 1]], 0.04, 0x9aa7b5);
  q(Z - 0.11, [5.38, 6.7], [5.84, 6.7], [5.9, 6.93], [5.34, 6.93], 0xf2f4f6);
  q(Z - 0.045, [6.69, 4.9], [6.81, 4.9], [6.79, 6.05], [6.71, 6.05], 0x23222c);
  // violinist arms, violin and bow
  trazo(Z - 0.115, 0, 0, 1, 1, [[8.4, 5.4], [9.0, 5.15], [9.15, 6.1]], 0.2, 0xd6a184);
  trazo(Z - 0.115, 0, 0, 1, 1, [[7.35, 5.2], [6.85, 5.0], [7.55, 5.55]], 0.18, 0xd6a184);
  elipse(Z - 0.122, 8.0, 5.72, 0.42, 0.21, 0x8d2f1c);
  elipse(Z - 0.122, 8.45, 5.9, 0.33, 0.18, 0xa33a20);
  trazo(Z - 0.128, 0, 0, 1, 1, [[8.1, 5.78], [9.5, 6.22]], 0.08, 0x3a1a12);
  elipse(Z - 0.122, 9.5, 6.22, 0.14, 0.1, 0x8d2f1c, 8);
  trazo(Z - 0.134, 0, 0, 1, 1, [[7.35, 5.3], [9.15, 7.15]], 0.035, 0x2c1d17);
  // gold seal
  const mx = 9.98, my = 4.78;
  q(Z - 0.03, [mx - 0.98, my - 0.65], [mx + 0.98, my - 0.65], [mx + 0.1, my + 1.15], [mx - 0.1, my + 1.15], 0xcbb27a);
  elipse(Z - 0.04, mx, my, 0.94, 0.94, 0xb8975a, 24);
  elipse(Z - 0.05, mx, my, 0.87, 0.87, 0xf0ead8, 24);
  elipse(Z - 0.06, mx, my, 0.67, 0.67, 0xc2a467, 24);
  aviso('frente', mx - 0.55, mx + 0.55, my - 0.02, my + 0.26, Z - 0.07, 'ACREDITADA', {fondo: 0xc2a467, tinta: 0xffffff});
  aviso('frente', mx - 0.36, mx + 0.36, my - 0.36, my - 0.08, Z - 0.07, 'AÑOS', {fondo: 0xc2a467, tinta: 0xffffff});

  // ---------- low rear shed (inferred) ----------
  const S = 19.6;
  caja(0.18, W - 0.18, 0, 2.9, S, D - 0.2, 'concreto', 0xc4bcae);
  caja(0.18, W - 0.18, 0, 0.45, S - 0.04, S, 'concreto', 0x7e786e);
  for (let i = 0; i < 5; i++) {
    const a = 0.6 + i * 2.3;
    if (i === 2) {
      caja(a, a + 1.0, 0.08, 2.3, S - 0.06, S, 'metal', 0x4c5358);
      ventana('frente', a + 1.1, a + 2.0, 0.9, 2.3, S, {vidrio: 0x6f8791, marco: 0x4c5358, ny: 2});
    } else {
      ventana('frente', a, a + 1.95, 0.8, 2.3, S, {vidrio: 0x6f8791, marco: 0x4c5358, nx: 3, ny: 2});
      caja(a - 0.05, a + 2.0, 0.7, 0.78, S - 0.1, S, 'concreto', 0x9b9488);
    }
  }
  // corrugated lean-to roof
  inclinado(0.18, W - 0.18, 2.9, S - 0.5, 3.35, D - 0.2, 'metal', 0x8d9294);
  caja(0.18, W - 0.18, 2.82, 2.9, S - 0.5, S, 'metal', 0x6d7275);
  for (const s of [0.18, W - 0.18])
    cuad([s, 2.88, S - 0.5], [s, 2.88, D - 0.2], [s, 3.35, D - 0.2], [s, 2.9, S - 0.5], 'metal', 0x777c7f);
  for (let i = 0; i < 24; i++) {
    const x = 0.3 + i * 0.5;
    inclinado(x, x + 0.14, 2.925, S - 0.5, 3.375, D - 0.2, 'metal', 0xa4a9aa);
  }
}
