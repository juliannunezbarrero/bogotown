export const medidas = { ancho: 17.7, fondo: 25.2, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e7e1, PIEDRA = 0xd0c5ac, PIEDRA2 = 0xc3b79c, COL = 0xd8cfbd;
  const NEGRO = 0x26262a, CANAL = 0x2b2528, TEJA = 0xb4654a, TEJA2 = 0x9c5440;
  const VID = 0x39434a, VID2 = 0x242b30, LAD = 0xa98862, MORT = 0xb3a890;

  // ---------- helpers ----------
  const marco = (px, pz, ux, uz, nx, nz) => (a, y, d) => [px + ux * a + nx * d, y, pz + uz * a + nz * d];
  const rect = (pt, a0, a1, y0, y1, d, m, c) =>
    cuad(pt(a0, y0, d), pt(a1, y0, d), pt(a1, y1, d), pt(a0, y1, d), m, c);
  const reja = (pt, a0, a1, y0, y1, nx, ny, d) => {
    const w = 0.013;
    for (let i = 0; i <= nx; i++) {
      const a = a0 + (a1 - a0) * i / nx;
      rect(pt, a - w, a + w, y0, y1, d, 'metal', NEGRO);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      rect(pt, a0, a1, y - w, y + w, d, 'metal', NEGRO);
    }
  };
  // wall panel with a recessed arched opening
  const muroArco = (pt, a0, a1, c, r, y0, ys, y1, prof, color, moldura, nx, ny) => {
    const n = 12;
    const P = [];
    for (let i = 0; i <= n; i++) {
      const t = Math.PI * (1 - i / n);
      P.push([Math.cos(t), Math.sin(t)]);
    }
    if (c - r - a0 > 0.01) rect(pt, a0, c - r, y0, y1, 0, 'liso', color);
    if (a1 - c - r > 0.01) rect(pt, c + r, a1, y0, y1, 0, 'liso', color);
    const g = -prof + 0.02;
    if (ys - y0 > 0.05) {
      cuad(pt(c - r, y0, 0), pt(c - r, y0, -prof), pt(c - r, ys, -prof), pt(c - r, ys, 0), 'liso', color);
      cuad(pt(c + r, y0, 0), pt(c + r, y0, -prof), pt(c + r, ys, -prof), pt(c + r, ys, 0), 'liso', color);
      rect(pt, c - r, c + r, y0, ys - 0.03, g, 'vidrio', VID2);
      reja(pt, c - r, c + r, y0, ys, nx, ny, g + 0.07);
    }
    for (let i = 0; i < n; i++) {
      const A = P[i], B = P[i + 1];
      const ax = c + r * A[0], ay = ys + r * A[1], bx = c + r * B[0], by = ys + r * B[1];
      cuad(pt(ax, ay, 0), pt(bx, by, 0), pt(bx, y1, 0), pt(ax, y1, 0), 'liso', color);
      cuad(pt(ax, ay, 0), pt(bx, by, 0), pt(bx, by, -prof), pt(ax, ay, -prof), 'liso', color);
      cuad(pt(ax, ys - 0.03, g), pt(bx, ys - 0.03, g), pt(bx, by, g), pt(ax, ay, g), 'vidrio', VID2);
      if (moldura > 0) {
        const R = r + moldura;
        const cx = c + R * A[0], cy = ys + R * A[1], dx = c + R * B[0], dy = ys + R * B[1];
        cuad(pt(ax, ay, 0.05), pt(bx, by, 0.05), pt(dx, dy, 0.05), pt(cx, cy, 0.05), 'liso', COL);
        cuad(pt(cx, cy, 0.05), pt(dx, dy, 0.05), pt(dx, dy, 0), pt(cx, cy, 0), 'liso', COL);
        cuad(pt(ax, ay, 0.05), pt(bx, by, 0.05), pt(bx, by, 0), pt(ax, ay, 0), 'liso', COL);
      }
    }
    // fan ironwork
    const w = 0.014, d = g + 0.07;
    for (let i = 1; i < 8; i++) {
      const t = Math.PI * i / 8, co = Math.cos(t), si = Math.sin(t);
      cuad(pt(c - si * w, ys + co * w, d), pt(c + si * w, ys - co * w, d),
        pt(c + r * co + si * w, ys + r * si - co * w, d), pt(c + r * co - si * w, ys + r * si + co * w, d), 'metal', NEGRO);
    }
    for (let i = 0; i < n; i++) {
      const A = P[i], B = P[i + 1], q = r * 0.55, s = q + 0.03;
      cuad(pt(c + q * A[0], ys + q * A[1], d), pt(c + q * B[0], ys + q * B[1], d),
        pt(c + s * B[0], ys + s * B[1], d), pt(c + s * A[0], ys + s * A[1], d), 'metal', NEGRO);
    }
  };
  const columna = (cx, cz, r, y0, y1, hc) => {
    const n = 12, b = r * 1.35;
    caja(cx - b, cx + b, y0, y0 + 0.1, cz - b, cz + b, 'liso', COL);
    caja(cx - r * 1.15, cx + r * 1.15, y0 + 0.1, y0 + 0.17, cz - r * 1.15, cz + r * 1.15, 'liso', COL);
    const ya = y0 + 0.15, yb = y1 - hc, rt = r * 0.86;
    for (let i = 0; i < n; i++) {
      const t = 2 * Math.PI * i / n, u = 2 * Math.PI * (i + 1) / n;
      const c0 = Math.cos(t), s0 = Math.sin(t), c1 = Math.cos(u), s1 = Math.sin(u);
      cuad([cx + r * c0, ya, cz + r * s0], [cx + r * c1, ya, cz + r * s1],
        [cx + rt * c1, yb, cz + rt * s1], [cx + rt * c0, yb, cz + rt * s0], 'liso', COL);
      const e = r * 1.28;
      cuad([cx + rt * c0, yb, cz + rt * s0], [cx + rt * c1, yb, cz + rt * s1],
        [cx + e * c1, y1 - 0.05, cz + e * s1], [cx + e * c0, y1 - 0.05, cz + e * s0], 'liso', i % 2 ? COL : PIEDRA2);
    }
    caja(cx - r, cx + r, yb - 0.03, yb + 0.02, cz - r, cz + r, 'liso', PIEDRA2);
    caja(cx - b, cx + b, y1 - 0.06, y1, cz - b, cz + b, 'liso', COL);
  };
  // raised tile row; (wx, wz) is the half width vector
  const teja = (A, B, wx, wz) => {
    const h = 0.075;
    const At = [A[0], A[1] + h, A[2]], Bt = [B[0], B[1] + h, B[2]];
    cuad([A[0] - wx, A[1], A[2] - wz], At, Bt, [B[0] - wx, B[1], B[2] - wz], 'liso', TEJA);
    cuad([A[0] + wx, A[1], A[2] + wz], At, Bt, [B[0] + wx, B[1], B[2] + wz], 'liso', TEJA2);
  };

  // ---------- main volumes ----------
  caja(0.1, 9.1, 0, 4.9, 0.3, 13, 'liso', PIEDRA);
  caja(0.1, 9.1, 4.9, 6.7, 0.3, 13, 'liso', BLANCO);
  caja(9.1, 17.65, 0, 6.7, 5.9, 13, 'liso', BLANCO);

  // ---------- main facade skin ----------
  caja(0.1, 9.1, 3.6, 4.9, 0, 0.3, 'liso', PIEDRA);
  caja(0.1, 9.1, 4.9, 6.7, 0, 0.3, 'liso', BLANCO);
  caja(0.1, 9.14, 4.84, 4.92, -0.08, 0, 'liso', PIEDRA2);
  caja(0.1, 9.18, 4.92, 5.0, -0.14, 0, 'liso', COL);
  caja(9.1, 9.18, 4.84, 5.0, 0, 2.1, 'liso', COL);

  // arcade
  caja(0.1, 4.85, 0, 0.62, -0.06, 0.3, 'concreto', PIEDRA2);
  caja(0.1, 4.88, 0.62, 0.7, -0.2, 0.3, 'liso', PIEDRA2);
  const F = marco(0, 0, 1, 0, 0, -1);
  const arcos = [[0.1, 1.55, 0.8], [1.55, 3.15, 2.35], [3.15, 4.85, 3.95]];
  for (const [a0, a1, c] of arcos) {
    muroArco(F, a0, a1, c, 0.6, 0.7, 2.65, 3.6, 0.28, PIEDRA, 0.09, 7, 9);
    caja(c - 0.07, c + 0.07, 3.27, 3.46, -0.09, 0, 'liso', PIEDRA2);
  }
  for (const x of [1.57, 3.15, 4.69]) columna(x, -0.02, 0.13, 0.7, 2.65, 0.2);

  // entrance
  caja(4.85, 5.8, 0, 3.6, 0, 0.3, 'liso', PIEDRA);
  caja(8.0, 9.1, 0, 3.6, 0, 0.3, 'liso', PIEDRA);
  muroArco(F, 5.8, 8.0, 6.9, 0.55, 2.65, 2.65, 3.6, 0.28, PIEDRA, 0.12, 4, 4);
  caja(5.5, 6.35, 2.62, 2.7, -0.1, 0.3, 'liso', COL);
  caja(5.45, 6.35, 2.7, 2.77, -0.16, 0.02, 'liso', COL);
  caja(7.45, 8.3, 2.62, 2.7, -0.1, 0.3, 'liso', COL);
  caja(7.45, 8.35, 2.7, 2.77, -0.16, 0.02, 'liso', COL);
  for (const x of [5.6, 8.08]) {
    caja(x, x + 0.14, 2.38, 2.62, -0.12, 0, 'liso', COL);
    caja(x + 0.02, x + 0.12, 2.12, 2.38, -0.07, 0, 'liso', COL);
  }
  pano('frente', 5.8, 8.0, 0.25, 2.65, 0.27, 'vidrio', VID2);
  for (const x of [5.8, 6.33, 7.42, 7.94]) caja(x, x + 0.06, 0.25, 2.65, 0.17, 0.3, 'metal', NEGRO);
  caja(5.8, 8.0, 0.25, 0.42, 0.18, 0.3, 'metal', NEGRO);
  caja(5.8, 8.0, 2.58, 2.66, 0.17, 0.3, 'metal', NEGRO);
  reja(F, 5.86, 6.33, 0.42, 2.58, 3, 9, -0.2);
  reja(F, 6.39, 7.42, 0.42, 2.58, 6, 9, -0.2);
  reja(F, 7.48, 7.94, 0.42, 2.58, 3, 9, -0.2);
  caja(6.7, 7.1, 2.68, 2.86, 0.15, 0.3, 'metal', NEGRO);
  aviso('frente', 6.71, 7.09, 2.69, 2.85, 0.14, '80-28', {fondo: 0x20242c, tinta: 0xffffff});
  caja(5.5, 5.7, 1.65, 2.0, -0.02, 0, 'liso', 0xeef0f2);
  pano('frente', 5.52, 5.68, 1.87, 1.98, -0.03, 'liso', 0x5d7fa8);
  caja(5.55, 5.63, 2.05, 2.17, -0.03, 0, 'liso', 0xf2f2ee);

  // portico
  caja(4.9, 9.1, 0, 0.25, -1.0, 0.3, 'concreto', 0xb9b1a1);
  caja(4.85, 5.55, 0, 0.3, -1.2, -0.45, 'concreto', 0xc4bba9);
  caja(8.45, 9.15, 0, 0.3, -1.2, -0.45, 'concreto', 0xc4bba9);
  caja(5.55, 8.45, 0, 0.13, -1.3, -1.0, 'concreto', 0xb0a898);
  caja(4.9, 5.35, 0.25, 3.4, -0.14, 0, 'liso', PIEDRA);
  caja(8.6, 9.1, 0.25, 3.4, -0.14, 0, 'liso', PIEDRA);
  columna(5.2, -0.8, 0.18, 0.3, 3.4, 0.3);
  columna(8.8, -0.8, 0.18, 0.3, 3.4, 0.3);
  caja(4.92, 9.08, 3.4, 3.63, -1.03, 0, 'liso', COL);
  caja(4.86, 9.14, 3.63, 3.7, -1.1, 0, 'liso', PIEDRA2);
  caja(4.8, 9.2, 3.7, 3.78, -1.18, 0, 'liso', COL);

  // upper windows
  const V = {vidrio: VID, marco: NEGRO, grosor: 0.05};
  ventana('frente', 0.35, 1.55, 5.03, 6.15, 0, {...V, nx: 2, ny: 1});
  ventana('frente', 1.55, 3.55, 5.03, 6.15, 0, {...V, nx: 1, ny: 1});
  ventana('frente', 3.55, 4.7, 5.03, 6.15, 0, {...V, nx: 2, ny: 1});
  ventana('frente', 5.8, 6.85, 5.03, 6.15, 0, {...V, nx: 2, ny: 1});
  ventana('frente', 7.0, 8.1, 5.03, 6.15, 0, {...V, nx: 2, ny: 1});
  for (const [a, b] of [[0.35, 1.55], [3.55, 4.7], [5.8, 6.32], [7.55, 8.1]])
    caja(a, b, 5.86, 5.91, -0.06, 0, 'metal', NEGRO);
  caja(0.25, 4.8, 6.16, 6.21, -0.05, 0, 'liso', 0xdedbd3);
  caja(5.7, 8.2, 6.16, 6.21, -0.05, 0, 'liso', 0xdedbd3);

  // ---------- curved corner bay ----------
  const B = [[9.1, 2.1], [9.85, 3.2], [10.15, 4.5], [10.3, 5.9]];
  const S = [];
  for (let i = 0; i < 3; i++) {
    const dx = B[i + 1][0] - B[i][0], dz = B[i + 1][1] - B[i][1], L = Math.sqrt(dx * dx + dz * dz);
    S.push([dx / L, dz / L, L]);
  }
  const Q = (i, d) => {
    const a = S[Math.max(0, i - 1)], b = S[Math.min(2, i)];
    let nx = a[1] + b[1], nz = -(a[0] + b[0]);
    const l = Math.sqrt(nx * nx + nz * nz);
    return [B[i][0] + nx / l * d, B[i][1] + nz / l * d];
  };
  const p3 = (q, y) => [q[0], y, q[1]];
  for (let i = 0; i < 3; i++) {
    const [ux, uz, L] = S[i];
    const pt = marco(B[i][0], B[i][1], ux, uz, uz, -ux);
    muroArco(pt, 0, L, L / 2, 0.48, 0.5, 5.25, 6.7, 0.18, BLANCO, 0.06, 5, 18);
    const a = Q(i, 0.3), b = Q(i + 1, 0.3), a0 = Q(i, -0.2), b0 = Q(i + 1, -0.2);
    cuad(p3(a, 0), p3(b, 0), p3(b, 0.5), p3(a, 0.5), 'concreto', PIEDRA2);
    cuad(p3(a, 0.5), p3(b, 0.5), p3(b0, 0.5), p3(a0, 0.5), 'liso', COL);
    // cove, gutter and roof
    const e = Q(i, 0.35), f = Q(i + 1, 0.35);
    cuad(p3(B[i], 6.25), p3(B[i + 1], 6.25), p3(f, 6.54), p3(e, 6.54), 'liso', BLANCO);
    cuad(p3(e, 6.5), p3(f, 6.5), p3(f, 6.73), p3(e, 6.73), 'metal', CANAL);
    const za = 3.5 + 0.8 * i, zb = za + 0.8;
    cuad(p3(e, 6.72), p3(f, 6.72), [7.9, 7.24, zb], [7.9, 7.24, za], 'liso', TEJA);
    for (let k = 0; k < 5; k++) {
      const t = (k + 0.5) / 5;
      teja([e[0] + (f[0] - e[0]) * t, 6.72, e[1] + (f[1] - e[1]) * t], [7.9, 7.24, za + 0.8 * t], ux * 0.08, uz * 0.08);
    }
  }
  const qa = Q(0, 0.3);
  cuad([9.1, 0, 2.1], p3(qa, 0), p3(qa, 0.5), [9.1, 0.5, 2.1], 'concreto', PIEDRA2);
  for (let i = 0; i < 4; i++) {
    const c = Q(i, 0.12);
    columna(c[0], Math.min(c[1], 5.72), 0.12, 0.5, 5.4, 0.28);
  }

  // ---------- garage wing ----------
  ventana('frente', 11.0, 15.2, 4.8, 6.05, 5.9, {...V, nx: 4, ny: 1});
  caja(11.0, 15.2, 5.72, 5.77, 5.84, 5.9, 'metal', NEGRO);
  caja(10.9, 15.3, 4.7, 4.78, 5.82, 5.9, 'liso', COL);
  caja(10.45, 17.4, 0, 2.95, 5.85, 5.9, 'metal', 0x303136);
  caja(10.45, 17.4, 2.85, 2.97, 5.79, 5.86, 'metal', NEGRO);
  const W = marco(0, 5.85, 1, 0, 0, -1);
  for (let i = 0; i < 5; i++) {
    const a = 10.45 + i * 1.39, b = a + 1.39;
    caja(a, a + 0.1, 0, 2.85, 5.79, 5.86, 'metal', NEGRO);
    caja(b - 0.1, b, 0, 2.85, 5.79, 5.86, 'metal', NEGRO);
    caja(a + 0.1, b - 0.1, 0, 0.2, 5.79, 5.86, 'metal', NEGRO);
    pano('frente', a + 0.1, b - 0.1, 0.2, 2.85, 5.84, 'metal', 0x4a4b4e);
    reja(W, a + 0.1, b - 0.1, 0.2, 2.85, 6, 8, 0.04);
  }
  // front gutter and soffit
  cuad([10.3, 6.35, 5.9], [17.65, 6.35, 5.9], [17.65, 6.54, 5.62], [10.3, 6.54, 5.62], 'liso', BLANCO);
  caja(10.6, 17.65, 6.52, 6.72, 5.6, 5.7, 'metal', CANAL);
  caja(10.6, 17.65, 6.6, 6.7, 5.65, 5.95, 'liso', BLANCO);
  caja(17.4, 17.7, 0, 6.7, 5.8, 5.95, 'liso', 0xd8d3c8);
  caja(17.3, 17.38, 2.9, 6.55, 5.82, 5.9, 'metal', 0x77736c);

  // exposed brick party wall with gable
  pano('der', 5.95, 13, 0, 6.7, 17.69, 'ladrillo', LAD);
  caja(17.6, 17.68, 0, 6.7, 5.95, 13, 'ladrillo', LAD);
  const gable = [[5.8, 6.88, 9.45, 8.38], [9.45, 8.38, 13, 6.92]];
  for (const [z0, y0, z1, y1] of gable) {
    for (const x of [17.4, 17.69])
      cuad([x, 6.6, z0], [x, 6.6, z1], [x, y1, z1], [x, y0, z0], 'ladrillo', LAD);
    cuad([17.38, y0, z0], [17.7, y0, z0], [17.7, y1, z1], [17.38, y1, z1], 'concreto', MORT);
  }
  cuad([17.4, 6.6, 5.8], [17.69, 6.6, 5.8], [17.69, 6.88, 5.8], [17.4, 6.88, 5.8], 'concreto', MORT);
  cuad([17.4, 6.6, 13], [17.69, 6.6, 13], [17.69, 6.92, 13], [17.4, 6.92, 13], 'concreto', MORT);
  caja(17.66, 17.7, 4.0, 4.16, 5.95, 13, 'concreto', MORT);
  caja(17.66, 17.7, 0, 6.6, 5.95, 6.35, 'concreto', 0xc2b8a2);
  caja(16.85, 17.65, 7.6, 8.88, 9.3, 10.15, 'concreto', 0xcfc5b0);
  caja(16.8, 17.7, 8.88, 9.0, 9.25, 10.2, 'concreto', MORT);

  // ---------- main eaves ----------
  cuad([0.1, 6.27, 0], [9.1, 6.27, 0], [9.42, 6.54, -0.66], [0.1, 6.54, -0.66], 'liso', BLANCO);
  cuad([9.1, 6.27, 0], [9.1, 6.27, 2.1], [9.42, 6.54, 2.1], [9.42, 6.54, -0.66], 'liso', BLANCO);
  caja(0.1, 9.45, 6.52, 6.73, -0.72, -0.6, 'metal', CANAL);
  caja(9.35, 9.45, 6.52, 6.73, -0.6, 2.1, 'metal', CANAL);
  caja(0.1, 9.1, 6.6, 6.7, -0.6, 0, 'liso', BLANCO);
  caja(9.1, 9.35, 6.6, 6.7, -0.6, 2.1, 'liso', BLANCO);
  cuad([0.1, 6.27, 0], [0.1, 6.54, -0.66], [0.1, 6.7, -0.66], [0.1, 6.7, 0], 'liso', BLANCO);
  // downpipe
  cuad([8.93, 6.55, -0.62], [9.05, 6.55, -0.62], [9.05, 6.1, -0.1], [8.93, 6.1, -0.1], 'metal', CANAL);
  caja(8.93, 9.05, 3.78, 6.15, -0.17, 0, 'metal', CANAL);
  caja(9.1, 9.19, 0, 3.75, 0.02, 0.12, 'metal', CANAL);

  // ---------- roofs ----------
  const E = 6.72, H = 8.2, xm = 4.775, zA = 4.0, zB = 9.0, zF = -0.7, zT = 13.3;
  cuad([0.1, E, zF], [9.45, E, zF], [xm + 0.01, H, zA], [xm - 0.01, H, zA], 'liso', TEJA2);
  cuad([9.45, E, zF], [9.45, E, zT], [xm, H, zB], [xm, H, zA], 'liso', TEJA2);
  cuad([0.1, E, zF], [0.1, E, zT], [xm, H, zB], [xm, H, zA], 'liso', TEJA2);
  cuad([0.1, E, zT], [9.45, E, zT], [xm + 0.01, H, zB], [xm - 0.01, H, zB], 'liso', TEJA2);
  inclinado(xm, 17.45, E, 5.6, H, 9.45, 'liso', TEJA2);
  inclinado(xm, 17.45, E, zT, H, 9.45, 'liso', TEJA2);
  caja(0.1, 9.1, 6.6, 6.72, 12.95, 13.3, 'liso', BLANCO);
  caja(9.1, 17.45, 6.6, 6.72, 12.95, 13.3, 'liso', BLANCO);

  for (let i = 0; i < 35; i++) {
    const x = 0.24 + i * 0.265;
    if (x > 9.35) break;
    const t = Math.min(x - 0.1, 9.45 - x) / 4.675;
    teja([x, E, zF], [x, E + (H - E) * t, zF + (zA - zF) * t], 0.1, 0);
    caja(x - 0.085, x + 0.085, E - 0.01, E + 0.1, zF - 0.03, zF + 0.12, 'liso', TEJA2);
  }
  for (let i = 0; i < 24; i++) {
    const z = -0.55 + i * 0.265;
    const t = Math.min(1, (z - zF) / (zA - zF));
    teja([9.45, E, z], [9.45 - 4.675 * t, E + (H - E) * t, z], 0, 0.1);
    teja([0.1, E, z], [0.1 + 4.675 * t, E + (H - E) * t, z], 0, 0.1);
  }
  for (let i = 0; i < 26; i++) {
    const x = 10.72 + i * 0.265;
    if (x > 17.35) break;
    teja([x, E, 5.6], [x, H, 9.45], 0.1, 0);
    teja([x, E, zT], [x, H, 9.45], 0.1, 0);
    caja(x - 0.085, x + 0.085, E - 0.01, E + 0.1, 5.58, 5.72, 'liso', TEJA2);
  }
  // ridge and hip tiles
  caja(xm - 0.1, xm + 0.1, H - 0.08, H + 0.09, zA, 9.55, 'liso', TEJA);
  caja(xm, 17.4, H - 0.08, H + 0.09, 9.35, 9.55, 'liso', TEJA);
  teja([9.45, E + 0.03, zF], [xm, H + 0.03, zA], 0.09, 0.09);
  teja([0.1, E + 0.03, zF], [xm, H + 0.03, zA], 0.09, -0.09);

  // ---------- low rear body ----------
  caja(0.15, 9.1, 0, 3.4, 13, 19.6, 'liso', BLANCO);
  inclinado(0.15, 9.1, 3.42, 19.6, 4.4, 13, 'liso', TEJA);
  for (const x of [0.15, 9.1])
    cuad([x, 3.38, 13], [x, 3.38, 19.6], [x, 3.42, 19.6], [x, 4.4, 13], 'liso', BLANCO);
  caja(9.1, 17.6, 0, 3.4, 13, 18, 'liso', BLANCO);
  inclinado(9.1, 17.6, 3.42, 18, 4.4, 13, 'liso', TEJA);
  cuad([17.6, 3.38, 13], [17.6, 3.38, 18], [17.6, 3.42, 18], [17.6, 4.4, 13], 'liso', BLANCO);

  // white rear volume
  caja(9.4, 17.6, 0, 5.5, 18, 25, 'liso', BLANCO);
  techo(9.4, 17.6, 18, 25, 5.52, 'concreto', 0x9a968d);
  caja(9.4, 17.6, 5.5, 5.75, 18, 18.15, 'liso', BLANCO);
  caja(9.4, 17.6, 5.5, 5.75, 24.85, 25, 'liso', BLANCO);
  caja(9.4, 9.55, 5.5, 5.75, 18.15, 24.85, 'liso', BLANCO);
  caja(17.45, 17.6, 5.5, 5.75, 18.15, 24.85, 'liso', 0xd9d6ce);
  ventana('frente', 15.4, 16.5, 4.3, 5.1, 18, {...V, nx: 2, ny: 1});
  for (const x of [10.2, 12.8, 15.4]) {
    ventana('fondo', x, x + 1.5, 3.6, 4.9, 25, {...V, nx: 2, ny: 1});
    ventana('fondo', x, x + 1.5, 0.9, 2.3, 25, {...V, nx: 2, ny: 1});
  }

  // back windows of the front blocks and the low body
  for (const x of [1.0, 3.8, 6.6, 10.2, 12.8, 15.2])
    ventana('fondo', x, x + 1.5, 5.0, 6.1, 13, {...V, nx: 2, ny: 1});
  for (const x of [1.0, 3.6]) ventana('fondo', x, x + 1.6, 0.9, 2.4, 19.6, {...V, nx: 2, ny: 1});
  caja(6.8, 7.8, 0, 2.2, 19.6, 19.65, 'metal', NEGRO);
}
