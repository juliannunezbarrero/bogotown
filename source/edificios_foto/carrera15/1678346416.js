export const medidas = { ancho: 20, fondo: 27.2, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 27.2, W = 20;
  const BLANCO = 0xe6e6e4, MARMOL = 0xe4e1da, VETA = 0xb3aea6, CREMA = 0xe9dfc6;
  const CELESTE = 0xa9cde4, ROSA = 0xb56a9c, VERDE = 0x17683f, ORO = 0xa58a52;
  const VID = 0x2c3539, NEGRO = 0x1d2022, LILA = 0xc7a3cf, GRIS = 0x8d9092;

  // ---------- drawing helpers (front plane) ----------
  const disco = (cx, cy, rx, ry, z, color, n = 8) => {
    const e = 0.12, t0 = -Math.PI / 2 + e, dt = (Math.PI - 2 * e) / n;
    for (let i = 0; i < n; i++) {
      const a = t0 + i * dt, b = a + dt;
      const xa = Math.cos(a) * rx, ya = cy + Math.sin(a) * ry;
      const xb = Math.cos(b) * rx, yb = cy + Math.sin(b) * ry;
      cuad([cx - xa, ya, z], [cx + xa, ya, z], [cx + xb, yb, z], [cx - xb, yb, z], 'liso', color);
    }
  };
  const linea = (x1, y1, x2, y2, w, z, color, mat = 'liso') => {
    const dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x1 - nx, y1 - ny, z], [x2 - nx, y2 - ny, z], [x2 + nx, y2 + ny, z], [x1 + nx, y1 + ny, z], mat, color);
  };
  const trazo = (pts, w, z, color, mat) => {
    for (let i = 0; i < pts.length - 1; i++) linea(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, z, color, mat);
  };
  const bola = (cx, cy, r, z, color, luz) => {
    const n = 8, r2 = r * 0.6, z2 = z - r * 0.7;
    for (let i = 0; i < n; i++) {
      const a = i * Math.PI * 2 / n, b = (i + 1) * Math.PI * 2 / n;
      cuad([cx + Math.cos(a) * r, cy + Math.sin(a) * r, z], [cx + Math.cos(b) * r, cy + Math.sin(b) * r, z],
        [cx + Math.cos(b) * r2, cy + Math.sin(b) * r2, z2], [cx + Math.cos(a) * r2, cy + Math.sin(a) * r2, z2], 'liso', color);
    }
    disco(cx, cy, r2, r2, z2, luz, 4);
  };

  // ---------- main mass ----------
  caja(0, W, 0, 5.5, 0.5, F, 'liso', 0xd9d8d4);
  // parapets
  caja(0, 0.2, 5.5, 5.9, 0.5, F, 'liso', 0xd9d8d4);
  caja(W - 0.2, W, 5.5, 5.9, 0.5, F, 'liso', 0xd9d8d4);
  caja(0.2, W - 0.2, 5.5, 5.9, F - 0.2, F, 'liso', 0xd9d8d4);
  caja(16.1, 16.3, 5.5, 5.88, 0.5, F - 0.2, 'liso', 0xd0cfcb);
  // low metal roofs behind the parapets
  const cubierta = (x0, x1) => {
    inclinado(x0, x1, 5.54, 0.5, 5.82, 13.8, 'metal', 0x9a9d9e);
    inclinado(x0, x1, 5.82, 13.8, 5.54, F - 0.2, 'metal', 0x9a9d9e);
    caja(x0, x1, 5.79, 5.86, 13.65, 13.95, 'metal', 0x83878a);
  };
  cubierta(0.2, 16.1);
  cubierta(16.3, W - 0.2);
  const yT = z => z < 13.8 ? 5.54 + 0.28 * (z - 0.5) / 13.3 : 5.82 - 0.28 * (z - 13.8) / 13.2;
  for (let i = 0; i < 4; i++) {
    const x = 2 + i * 3.8;
    inclinado(x, x + 0.9, yT(5) + 0.025, 5, yT(11) + 0.025, 11, 'vidrio', 0xb4c3c8);
    inclinado(x, x + 0.9, yT(17) + 0.025, 17, yT(23) + 0.025, 23, 'vidrio', 0xb4c3c8);
  }

  // ---------- front layer: walls and lintels ----------
  caja(0, 0.65, 0, 4.4, 0, 0.5, 'liso', BLANCO);
  caja(0.65, 7, 3.0, 4.4, 0, 0.5, 'liso', BLANCO);
  caja(7, 9.8, 0, 4.4, -0.03, 0.5, 'liso', MARMOL);
  caja(9.8, 13.2, 2.65, 4.4, 0, 0.5, 'liso', MARMOL);
  caja(13.2, 16.3, 0, 6.1, -0.05, 0.5, 'liso', CREMA);
  // long upper band, slightly projecting
  caja(0, 7, 4.42, 5.85, -0.12, 0.5, 'liso', BLANCO);
  caja(7, 13.2, 4.42, 5.85, -0.12, 0.5, 'liso', MARMOL);
  caja(0, 13.2, 5.85, 5.92, -0.16, 0.5, 'metal', 0xb4b6b7);
  pano('frente', 0, 13.2, 4.37, 4.42, -0.035, 'liso', 0x77777a);
  pano('frente', 6.98, 7.01, 4.42, 5.85, -0.13, 'liso', 0xa9a9a6);

  // marble veins
  [[[7.1, 4.6], [7.8, 5.1], [8.3, 5.25], [9.1, 5.8]],
   [[8.3, 5.25], [9.0, 4.95], [9.6, 4.5]],
   [[9.5, 5.8], [10.2, 5.2], [10.9, 5.05], [11.5, 4.5]],
   [[10.9, 5.05], [11.8, 5.45], [12.3, 5.8]],
   [[11.9, 4.5], [12.5, 4.95], [13.15, 5.2]]].forEach(v => trazo(v, 0.022, -0.135, VETA));
  [[[7.05, 2.3], [7.6, 1.8], [8.0, 1.75], [8.7, 0.9], [9.0, 0.1]],
   [[8.0, 1.75], [8.5, 2.2], [9.2, 2.35], [9.75, 2.9]],
   [[7.1, 0.5], [7.7, 0.9], [8.2, 1.45]],
   [[8.7, 0.9], [9.3, 1.2], [9.75, 1.15]],
   [[7.05, 3.5], [7.35, 3.9], [7.45, 4.35]],
   [[9.3, 4.35], [9.5, 3.8], [9.78, 3.5]]].forEach(v => trazo(v, 0.022, -0.045, VETA));
  aviso('frente', 10.75, 12.05, 4.68, 4.86, -0.14, 'Cra 18 No 84', { fondo: MARMOL, tinta: 0x3a3733 });

  // ---------- CRUZ VERDE ----------
  caja(0.65, 7, 3.02, 4.22, -0.14, 0, 'liso', 0xf0f1ee);
  pano('frente', 0.67, 4.15, 3.04, 4.2, -0.15, 'liso', VERDE);
  cuad([4.15, 3.04, -0.15], [4.15, 4.2, -0.15], [4.98, 4.2, -0.15], [4.02, 3.04, -0.15], 'liso', VERDE);
  cuad([4.0, 3.04, -0.16], [4.72, 3.04, -0.16], [5.52, 4.2, -0.16], [4.86, 4.2, -0.16], 'liso', 0xe8cf3e);
  pano('frente', 5.3, 6.55, 3.43, 3.82, -0.165, 'liso', VERDE);
  pano('frente', 5.73, 6.12, 3.07, 4.18, -0.17, 'liso', VERDE);
  aviso('frente', 0.95, 4.05, 3.18, 3.82, -0.165, 'Cruz Verde.', { fondo: VERDE, tinta: 0xffffff });
  aviso('frente', 1.3, 2.35, 3.84, 4.04, -0.165, 'DROGUERÍAS', { fondo: VERDE, tinta: 0xffffff });
  // recessed shopfront
  ventana('frente', 0.65, 3.05, 0.08, 3.0, 0.3, { vidrio: VID, marco: 0x5c6164, grosor: 0.05, nx: 2, ny: 1 });
  ventana('frente', 3.05, 4.9, 0.05, 2.5, 0.36, { vidrio: 0x23292c, marco: 0x5c6164, grosor: 0.07, nx: 2, ny: 1 });
  ventana('frente', 3.05, 4.9, 2.5, 3.0, 0.3, { vidrio: VID, marco: 0x5c6164, grosor: 0.05 });
  ventana('frente', 4.9, 7.0, 0.08, 3.0, 0.3, { vidrio: 0x44545b, marco: 0x5c6164, grosor: 0.05, nx: 2, ny: 1 });
  caja(0.65, 3.05, 0, 0.09, 0.2, 0.5, 'metal', GRIS);
  caja(4.9, 7.0, 0, 0.09, 0.2, 0.5, 'metal', GRIS);
  caja(3.0, 3.1, 0, 3.0, 0.2, 0.5, 'metal', 0x6b7073);
  caja(4.85, 4.95, 0, 3.0, 0.2, 0.5, 'metal', 0x6b7073);
  // posters on the glass
  pano('frente', 0.98, 1.66, 1.02, 2.12, 0.27, 'liso', 0x5fb8a5);
  aviso('frente', 1.03, 1.61, 1.35, 1.75, 0.255, '20%', { fondo: 0x5fb8a5, tinta: 0xffffff });
  pano('frente', 1.08, 1.56, 1.86, 2.02, 0.255, 'liso', 0xe9efe9);
  pano('frente', 2.12, 2.84, 1.08, 2.12, 0.27, 'liso', 0x1c2a22);
  aviso('frente', 2.18, 2.78, 1.4, 1.78, 0.255, '50%', { fondo: 0x1c2a22, tinta: 0xd8e04a });
  pano('frente', 2.2, 2.76, 1.88, 2.04, 0.255, 'liso', 0x4d9b45);

  // ---------- KUMPET ----------
  aviso('frente', 7.45, 9.5, 2.75, 3.25, -0.05, 'Kumpet', { fondo: MARMOL, tinta: ORO });
  const zk = -0.075;
  // cat and dog line logo
  trazo([[7.85, 3.38], [7.85, 4.22], [8.02, 4.05], [8.2, 4.05], [8.36, 4.24], [8.36, 3.86], [8.55, 3.72],
    [8.72, 3.76], [8.7, 4.08], [8.84, 3.98], [9.0, 4.0], [9.12, 3.88], [9.02, 3.78], [9.02, 3.62], [9.2, 3.4]], 0.05, zk, ORO, 'metal');
  trazo([[7.85, 3.38], [8.05, 3.38], [8.12, 3.6], [8.2, 3.38], [8.38, 3.38], [8.44, 3.58], [8.56, 3.58],
    [8.6, 3.38], [8.76, 3.38], [8.84, 3.56], [8.92, 3.38], [9.2, 3.4]], 0.05, zk, ORO, 'metal');
  trazo([[7.85, 3.7], [7.7, 3.85], [7.72, 4.05]], 0.045, zk, ORO, 'metal');

  // husky mural
  caja(9.85, 13.15, 2.7, 4.36, -0.08, 0, 'liso', 0x6fb0dc);
  let z = -0.09;
  [[10.2, 4.05, 0.28, 0.1], [10.45, 4.12, 0.22, 0.12], [12.65, 4.08, 0.3, 0.11], [12.9, 4.0, 0.2, 0.09],
   [10.15, 2.95, 0.26, 0.14], [12.8, 2.92, 0.3, 0.14], [10.75, 3.75, 0.2, 0.08], [12.3, 3.8, 0.18, 0.07]]
    .forEach(c => disco(c[0], c[1], c[2], c[3], z, 0xe3eff6, 6));
  // curled pale shapes at both sides of the head
  [-1, 1].forEach(s => {
    const p = [[0.45, 2.95], [0.8, 2.9], [1.08, 3.08], [1.24, 3.38], [1.3, 3.68]].map(q => [11.5 + s * q[0], q[1]]);
    trazo(p, 0.24, -0.1, 0x7f8ba0);
    trazo(p, 0.15, -0.108, 0xd5dbe4);
  });
  // ears
  [-1, 1].forEach(s => {
    const X = d => 11.5 + s * d;
    cuad([X(0.16), 3.72, -0.115], [X(0.58), 3.55, -0.115], [X(0.6), 4.2, -0.115], [X(0.5), 4.24, -0.115], 'liso', 0x23252b);
    cuad([X(0.3), 3.74, -0.122], [X(0.5), 3.65, -0.122], [X(0.54), 4.06, -0.122], [X(0.5), 4.08, -0.122], 'liso', 0x9b7f80);
    // antlers of the headband
    trazo([[X(0.15), 3.95], [X(0.24), 4.14], [X(0.22), 4.32]], 0.06, -0.128, 0x7a4a2c);
    linea(X(0.23), 4.12, X(0.38), 4.25, 0.05, -0.128, 0x7a4a2c);
  });
  disco(11.5, 3.35, 0.64, 0.6, -0.125, 0x25272d, 12);
  disco(11.5, 3.1, 0.5, 0.38, -0.132, 0xeeeeec, 10);
  [-1, 1].forEach(s => {
    disco(11.5 + s * 0.27, 3.45, 0.19, 0.16, -0.139, 0xe9e9e8, 6);
    disco(11.5 + s * 0.23, 3.4, 0.08, 0.06, -0.146, 0x17191d, 5);
    disco(11.5 + s * 0.23, 3.4, 0.045, 0.045, -0.152, 0x69b4e2, 4);
  });
  cuad([11.44, 3.3, -0.146], [11.56, 3.3, -0.146], [11.53, 3.78, -0.146], [11.47, 3.78, -0.146], 'liso', 0xf1f1ef);
  disco(11.5, 3.1, 0.15, 0.1, -0.15, 0x141518, 6);
  linea(11.5, 3.02, 11.5, 2.9, 0.03, -0.15, 0x141518);
  linea(11.5, 2.9, 11.32, 2.84, 0.03, -0.15, 0x141518);
  linea(11.5, 2.9, 11.68, 2.84, 0.03, -0.15, 0x141518);
  trazo([[11.12, 3.82], [11.32, 3.93], [11.5, 3.96], [11.68, 3.93], [11.88, 3.82]], 0.13, -0.155, 0xb5302f);
  disco(11.3, 3.96, 0.09, 0.09, -0.162, 0x3f8b4a, 5);
  disco(11.5, 4.0, 0.1, 0.1, -0.162, 0xd4483f, 5);
  disco(11.7, 3.96, 0.09, 0.09, -0.162, 0x3f8b4a, 5);

  // Kumpet recessed entrance
  const MK = 0x26332d;
  ventana('frente', 9.8, 11.1, 0.05, 2.65, 0.32, { vidrio: 0x2a3330, marco: MK, grosor: 0.07, nx: 1, ny: 1 });
  ventana('frente', 11.1, 12.3, 0.05, 2.2, 0.38, { vidrio: 0x20272a, marco: MK, grosor: 0.07, nx: 2, ny: 1 });
  ventana('frente', 11.1, 12.3, 2.2, 2.65, 0.32, { vidrio: 0x2a3330, marco: MK, grosor: 0.06 });
  ventana('frente', 12.3, 13.2, 0.05, 2.65, 0.32, { vidrio: 0x2a3330, marco: MK, grosor: 0.07 });
  caja(9.8, 13.2, 0, 0.06, 0.2, 0.5, 'metal', 0x555a58);
  disco(10.75, 1.72, 0.2, 0.2, 0.25, 0xd9d4c4, 6);
  disco(10.75, 1.72, 0.15, 0.15, 0.242, 0x25312b, 6);

  // ---------- LEKRÉ ----------
  // light blue icing: slab plus drips
  caja(13.2, 16.3, 4.25, 6.15, -0.16, 0.5, 'liso', CELESTE);
  [[13.2, 13.46, 3.85], [13.46, 13.74, 3.3], [13.74, 13.96, 3.65], [13.96, 14.28, 2.65], [14.28, 14.52, 3.45],
   [14.52, 14.82, 3.1], [14.82, 15.12, 3.75], [15.12, 15.42, 3.5], [15.42, 15.66, 3.95],
   [15.66, 15.92, 3.4], [15.92, 16.1, 3.85], [16.1, 16.3, 3.55]].forEach(d => {
    const r = (d[1] - d[0]) / 2;
    caja(d[0], d[1], d[2], 4.25, -0.16, -0.05, 'liso', CELESTE);
    disco((d[0] + d[1]) / 2, d[2], r, r, -0.158, CELESTE, 8);
    disco((d[0] + d[1]) / 2, d[2], r, r, -0.07, 0x86abc4, 6);
  });
  aviso('frente', 14.45, 16.1, 5.2, 5.72, -0.18, 'Lekré', { fondo: CELESTE, tinta: 0x8a7440 });
  aviso('frente', 14.85, 16.1, 4.94, 5.17, -0.18, 'ice cream', { fondo: CELESTE, tinta: 0xf7f5ee });

  // shop window
  ventana('frente', 13.3, 14.82, 0.92, 2.28, -0.055, { vidrio: 0x39434a, marco: 0x4c4a48, grosor: 0.06, nx: 3, ny: 1 });
  // chocolate and berry scoops under the window
  for (let j = 0; j < 4; j++) {
    const n = j % 2 ? 6 : 7;
    for (let i = 0; i < n; i++) {
      const cx = 13.38 + (j % 2 ? 0.115 : 0) + i * 0.225;
      const k = (i * 2 + j * 3) % 5;
      const m = k < 2 ? [0x5a3a30, 0x75503f] : k < 4 ? [0x8a5a78, 0xa8759a] : [0x6d4550, 0x8c606c];
      bola(cx, 0.14 + j * 0.205, 0.14, -0.052, m[0], m[1]);
    }
  }
  // little ice cream cones on the wall
  const cono = (x, y, c, s) => {
    cuad([x - 0.055, y, -0.07], [x + 0.055, y, -0.07], [x + 0.01 + s, y - 0.17, -0.07], [x - 0.01 + s, y - 0.17, -0.07], 'liso', 0xb98448);
    disco(x, y + 0.03, 0.068, 0.065, -0.08, c, 5);
  };
  const sab = [0x8f4a5c, 0x6b4434, 0xd98fa8, 0x7fae8c, 0xf4efe2];
  for (let j = 0; j < 8; j++) {
    for (let i = 0; i < 2; i++) {
      cono(15.58 + i * 0.4 + (j % 2) * 0.17, 0.32 + j * 0.37, sab[(i * 3 + j) % 5], j % 2 ? 0.04 : -0.04);
    }
  }
  [[13.36, 2.95], [13.6, 2.6], [13.82, 3.0], [14.46, 2.75], [14.78, 2.55]].forEach((c, i) => cono(c[0], c[1], sab[i % 5], 0.03));

  // pink straw: arch from the left edge down to the ground
  const eje = [[13.2, 4.72, 0, 1], [13.85, 4.72, 0, 1]];
  for (let i = 1; i <= 10; i++) {
    const a = Math.PI / 2 * (1 - i / 10);
    eje.push([13.85 + 1.3 * Math.cos(a), 3.5 + 1.22 * Math.sin(a), Math.cos(a), Math.sin(a)]);
  }
  eje.push([15.15, 0, 1, 0]);
  const perfil = [[-0.19, -0.05], [-0.18, -0.27], [-0.09, -0.4], [0.09, -0.4], [0.18, -0.27], [0.19, -0.05]];
  const tono = [0x96527f, 0xa65e8e, ROSA, 0xc07aaa, 0xa65e8e];
  for (let i = 0; i < eje.length - 1; i++) {
    const A = eje[i], B = eje[i + 1];
    for (let k = 0; k < 5; k++) {
      const p = perfil[k], q = perfil[k + 1];
      cuad([A[0] + A[2] * p[0], A[1] + A[3] * p[0], p[1]], [B[0] + B[2] * p[0], B[1] + B[3] * p[0], p[1]],
        [B[0] + B[2] * q[0], B[1] + B[3] * q[0], q[1]], [A[0] + A[2] * q[0], A[1] + A[3] * q[0], q[1]], 'liso', tono[k]);
    }
  }
  caja(13.19, 13.22, 4.54, 4.9, -0.36, -0.05, 'liso', 0x7d3f69);

  // ---------- OUTLET SACOS ----------
  caja(16.3, 16.6, 0, 5.0, 0, 0.5, 'liso', 0xe0dfda);
  caja(19.8, 20, 0, 5.0, 0, 0.5, 'liso', 0xe0dfda);
  caja(16.6, 19.8, 2.45, 3.65, 0, 0.5, 'liso', 0xe0dfda);
  caja(16.6, 17.25, 3.65, 5.0, 0, 0.5, 'liso', 0xe0dfda);
  // projecting concrete eave / parapet
  caja(16.3, 20, 5.0, 5.78, -0.4, 0.5, 'liso', 0xdddcd8);
  caja(16.3, 20, 5.78, 5.86, -0.45, 0.5, 'liso', 0xc3c3c0);
  // dark upper window
  ventana('frente', 17.25, 19.8, 3.65, 5.0, 0.22, { vidrio: 0x24292c, marco: 0x34383a, grosor: 0.06, nx: 3, ny: 1 });
  // sign
  caja(16.36, 19.97, 2.5, 3.66, -0.2, 0, 'liso', LILA);
  aviso('frente', 16.5, 19.85, 3.08, 3.58, -0.215, 'OUTLET SACOS', { fondo: LILA, tinta: 0xf6f2e4 });
  aviso('frente', 17.1, 19.3, 2.58, 3.02, -0.215, 'Generación 44', { fondo: LILA, tinta: 0x2b3a86 });
  caja(16.36, 19.97, 2.4, 2.5, -0.22, 0.1, 'liso', 0xeeeeec);
  // shopfront
  ventana('frente', 16.6, 18.5, 0.3, 2.45, 0.28, { vidrio: 0x3a3f43, marco: 0xb9bcbd, grosor: 0.06, nx: 2, ny: 1 });
  caja(16.6, 18.5, 0, 0.3, 0.15, 0.5, 'liso', 0xcfcdc7);
  ventana('frente', 18.5, 19.8, 0.03, 2.45, 0.36, { vidrio: 0x262b2e, marco: 0xb9bcbd, grosor: 0.07, nx: 2, ny: 1 });
  aviso('frente', 16.85, 18.2, 2.02, 2.3, 0.2, 'SALE', { fondo: 0xc42f45, tinta: 0xffffff });

  // ---------- sides: blank party walls with joints ----------
  for (let i = 1; i < 6; i++) {
    const zz = i * F / 6;
    pano('izq', zz - 0.02, zz + 0.02, 0, 5.9, 0, 'liso', 0xb5b4b0);
    pano('der', zz - 0.02, zz + 0.02, 0, 5.9, W, 'liso', 0xb5b4b0);
  }

  // ---------- back ----------
  rejilla(0.6, 15.8, 3.2, 4.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F - 0.07, { vidrio: 0x3b474d, marco: 0x73787a, saliente: 0.05, nx: 3 });
    pano('fondo', a0, a1, y0, y1, F, 'vidrio', 0x3b474d);
  }, { margenX: 0.5, margenY: 0.1 });
  pano('fondo', 7.4, 8.6, 0, 2.3, F, 'metal', 0x6e7375);
  pano('fondo', 16.9, 19.3, 0, 2.6, F, 'metal', 0x8b8f91);
  pano('fondo', 17.2, 19.0, 3.4, 4.5, F, 'vidrio', 0x3b474d);
}
