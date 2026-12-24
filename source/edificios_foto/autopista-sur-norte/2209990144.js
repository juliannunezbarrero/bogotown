export const medidas = { ancho: 57.9, fondo: 57.0, alto: 14.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e9e6, BL2 = 0xd9dad8, ZOC = 0x8d8f90, GRIS = 0xa9adb0, OSC = 0x2a2e33, VID = 0x33424c;
  const H1 = 8.2, H2 = 6.8;

  // ---- local frames for oblique walls ----
  const seg = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    return { x: a[0], z: a[1], dx: dx / L, dz: dz / L, L: L };
  };
  const P = (s, u, y, o) => [s.x + s.dx * u + s.dz * o, y, s.z + s.dz * u - s.dx * o];
  const quad = (s, u0, u1, y0, y1, o, m, c) =>
    cuad(P(s, u0, y0, o), P(s, u1, y0, o), P(s, u1, y1, o), P(s, u0, y1, o), m, c);
  const obox = (s, u0, u1, y0, y1, o0, o1, m, c) => {
    quad(s, u0, u1, y0, y1, o1, m, c);
    cuad(P(s, u0, y0, o0), P(s, u0, y0, o1), P(s, u0, y1, o1), P(s, u0, y1, o0), m, c);
    cuad(P(s, u1, y0, o0), P(s, u1, y0, o1), P(s, u1, y1, o1), P(s, u1, y1, o0), m, c);
    cuad(P(s, u0, y1, o0), P(s, u1, y1, o0), P(s, u1, y1, o1), P(s, u0, y1, o1), m, c);
    cuad(P(s, u0, y0, o0), P(s, u1, y0, o0), P(s, u1, y0, o1), P(s, u0, y0, o1), m, c);
  };
  const muro = (s, h) => {
    quad(s, 0, s.L, 0, h, 0, 'liso', BL);
    quad(s, 0, s.L, h - 0.6, h, -0.25, 'liso', BL2);
    cuad(P(s, 0, h, 0), P(s, s.L, h, 0), P(s, s.L, h, -0.25), P(s, 0, h, -0.25), 'liso', BL2);
  };
  const vitrina = (s, u0, u1, y0, y1, n, marco) => {
    quad(s, u0, u1, y0, y1, 0.04, 'vidrio', VID);
    obox(s, u0, u1, y1 - 0.1, y1, 0, 0.1, 'metal', marco);
    obox(s, u0, u1, y0, y0 + 0.12, 0, 0.1, 'metal', marco);
    for (let i = 0; i <= n; i++) {
      const u = u0 + (u1 - u0 - 0.08) * i / n;
      obox(s, u, u + 0.08, y0, y1, 0, 0.1, 'metal', marco);
    }
  };
  // lettering that follows an oblique wall, one small panel per letter
  const letras = (s, u0, u1, y0, y1, o, t, fondo, tinta) => {
    const d = (u1 - u0) / t.length;
    for (let i = 0; i < t.length; i++) {
      if (t[i] === ' ') continue;
      const a = P(s, u0 + d * i, 0, o), b = P(s, u0 + d * (i + 1), 0, o);
      aviso('frente', a[0], b[0], y0, y1, Math.min(a[2], b[2]) - 0.01, t[i], { fondo: fondo, tinta: tinta });
    }
  };
  const vertical = (x0, x1, y0, y1, p, t, fondo, tinta) => {
    const d = (y1 - y0) / t.length;
    for (let i = 0; i < t.length; i++)
      aviso('frente', x0, x1, y1 - d * (i + 1), y1 - d * i, p, t[i], { fondo: fondo, tinta: tinta });
  };
  const disco = (cx, cy, r, p, m, c) => {
    const q = (k) => [cx + r * Math.cos(k * Math.PI / 6), cy + r * Math.sin(k * Math.PI / 6), p];
    for (let k = 0; k < 12; k += 2) cuad([cx, cy, p], q(k), q(k + 1), q(k + 2), m, c);
  };

  // ---- outline walls ----
  const sA = seg([0, 0.4], [5.8, 5.8]);
  const sF = seg([14.3, 11], [22.7, 16.2]);
  const sC = seg([22.7, 16.2], [39.7, 20.7]);
  const sR = seg([39.7, 26.6], [50.2, 23.8]);
  const sD = seg([50.2, 23.8], [57.9, 55.2]);
  const sB1 = seg([57.9, 55.2], [33.8, 57.0]);
  const sB2 = seg([33.8, 57.0], [33.8, 51.1]);
  const sB3 = seg([33.8, 51.1], [16.9, 46.6]);
  const sB4 = seg([16.9, 46.6], [14.3, 43.195]);
  const sB5 = seg([14.3, 43.195], [8.5, 35.6]);
  const sB6 = seg([8.5, 35.6], [0, 36.2]);
  const sI = seg([0, 36.2], [0, 0.4]);
  const sM = seg([5.8, 5.8], [14.3, 5.8]);
  const sL1 = seg([14.3, 5.8], [14.3, 11]);
  const sL2 = seg([39.7, 20.7], [39.7, 26.6]);
  [sA, sM, sL1, sB5, sB6, sI].forEach(s => muro(s, H1));
  [sF, sC, sL2, sR, sD, sB1, sB2, sB3, sB4].forEach(s => muro(s, H2));
  // step between the tall left block and the lower wing
  pano('der', 11, 43.19, 6.2, H1, 14.3, 'liso', BL);
  pano('izq', 11, 43.19, H1 - 0.6, H1, 14.05, 'liso', BL2);
  techo(14.05, 14.3, 11, 43.1, H1, 'liso', BL2);

  // ---- roofs, in strips following the outline ----
  const tiras = [
    [0, 5.8, 0.4, 5.8, 36.2, 35.79], [5.8, 8.5, 5.8, 5.8, 35.79, 35.6],
    [8.5, 14.3, 5.8, 5.8, 35.6, 43.195], [14.3, 16.9, 11, 12.61, 43.195, 46.6],
    [16.9, 22.7, 12.61, 16.2, 46.6, 48.144], [22.7, 33.8, 16.2, 19.138, 48.144, 51.1],
    [33.8, 39.7, 19.138, 20.7, 57.0, 56.559], [39.7, 50.2, 26.6, 23.8, 56.559, 55.775],
    [50.2, 57.8, 23.8, 54.79, 55.775, 55.207]
  ];
  tiras.forEach(t => {
    const y = t[0] < 14 ? H1 - 0.6 : H2 - 0.6;
    cuad([t[0], y, t[2]], [t[1], y, t[3]], [t[1], y, t[5]], [t[0], y, t[4]], 'metal', GRIS);
  });
  // skylights, roof ribs and equipment
  for (let i = 0; i < 4; i++) {
    const x = 18.5 + i * 5.6;
    caja(x, x + 1.3, 6.15, 6.45, 26, 41, 'metal', 0xc4c8ca);
    techo(x + 0.12, x + 1.18, 26.2, 40.8, 6.47, 'vidrio', 0x8fa5b0);
  }
  for (let i = 0; i < 6; i++) caja(1, 13.4, 7.55, 7.68, 9 + i * 4.4, 9.15 + i * 4.4, 'metal', 0x969a9d);
  caja(4, 6, 7.55, 8.6, 25, 27, 'metal', 0xb4b8ba);
  caja(8, 9.6, 7.55, 8.5, 25, 27, 'metal', 0xb4b8ba);
  caja(36, 38, 6.15, 7.3, 46, 48, 'metal', 0xb4b8ba);
  caja(41, 43, 6.15, 7.3, 46, 48, 'metal', 0xb4b8ba);

  // ---- plinth on the street side ----
  [sA, sM, sF, sC, sR, sL1, sL2].forEach(s => obox(s, 0, s.L, 0, 0.3, 0, 0.05, 'concreto', ZOC));

  // ---- left block: pink shop and purple OUTLET pylon ----
  ventana('frente', 6.7, 9.0, 0.3, 3.2, 5.76, { vidrio: 0x20262b, marco: OSC, nx: 2 });
  caja(6.5, 9.2, 3.5, 5.0, 5.62, 5.8, 'liso', 0xc72a78);
  aviso('frente', 6.5, 9.2, 3.5, 5.0, 5.6, 'LiliPink', { fondo: 0xc72a78, tinta: 0xffffff });
  caja(10.7, 13.4, 0, 9.1, 5.45, 6.7, 'liso', BL);
  caja(10.6, 13.5, 9.1, 9.2, 5.38, 6.76, 'liso', BL2);
  ventana('frente', 11.0, 13.1, 0.05, 3.0, 5.44, { vidrio: 0x20262b, marco: OSC, nx: 2 });
  caja(11.0, 13.1, 3.4, 8.5, 5.36, 5.45, 'liso', 0x9c2f82);
  vertical(11.25, 12.85, 3.6, 8.3, 5.34, 'OUTLET', 0x9c2f82, 0xffffff);
  obox(sA, 0, sA.L, 7.55, 7.65, 0, 0.05, 'liso', BL2);
  caja(5.8, 10.7, 7.55, 7.65, 5.74, 5.8, 'liso', BL2);

  // ---- FHS wing ----
  vitrina(sF, 0.7, 9.0, 0.15, 2.7, 6, 0xdadcdc);
  obox(sF, 0.5, 9.2, 2.75, 3.65, 0, 0.4, 'liso', 0xc23a2c);
  quad(sF, 0.7, 9.0, 2.92, 3.48, 0.42, 'liso', 0xf0dfbd);
  for (let i = 0; i < 9; i++) quad(sF, 2.6 + i * 0.5, 2.95 + i * 0.5, 3.02, 3.36, 0.44, 'liso', i % 4 === 3 ? 0xd8792d : 0x4a2422);
  // pale blue peaked awning above the shop sign
  cuad(P(sF, 1.0, 3.65, 0.38), P(sF, 4.85, 3.65, 0.38), P(sF, 4.85, 4.9, 0.03), P(sF, 4.6, 4.9, 0.03), 'liso', 0xa9c3d3);
  cuad(P(sF, 4.85, 3.65, 0.38), P(sF, 8.7, 3.65, 0.38), P(sF, 5.1, 4.9, 0.03), P(sF, 4.85, 4.9, 0.03), 'liso', 0x9db9ca);
  obox(sF, 3.3, 6.1, 5.15, 6.4, 0, 0.12, 'liso', 0xb3202c);
  letras(sF, 3.7, 5.7, 5.35, 6.2, 0.14, 'FHS', 0xb3202c, 0xffffff);
  obox(sF, 0, 0.35, 0, H2, 0, 0.1, 'liso', BL2);
  obox(sF, 0, sF.L, 6.55, 6.7, 0, 0.08, 'liso', BL2);

  // ---- gabled sign towers ----
  const torre = (s, u0, w, fondo, tinta) => {
    const a = P(s, u0, 0, 0), b = P(s, u0 + w, 0, 0);
    const x0 = a[0], x1 = b[0], c = (x0 + x1) / 2;
    const z0 = Math.min(a[2], b[2]) - 0.3, z1 = z0 + 1.8, e = 7.1, t = 8.1;
    caja(x0, x1, 0, e, z0, z1, 'liso', BL);
    cuad([x0, e, z0], [c, e, z0], [x1, e, z0], [c, t, z0], 'liso', BL);
    cuad([x0, e, z1], [c, e, z1], [x1, e, z1], [c, t, z1], 'liso', BL);
    const f = z0 - 0.12, g = z1 + 0.05;
    [[x0 - 0.12, 1], [x1 + 0.12, -1]].forEach(q => {
      const xe = q[0];
      cuad([xe, e - 0.03, f], [c, t + 0.06, f], [c, t + 0.06, g], [xe, e - 0.03, g], 'metal', 0x9fa4a7);
      cuad([xe, e - 0.03, f], [c, t + 0.06, f], [c, t - 0.08, f], [xe, e - 0.17, f], 'liso', 0x777c80);
    });
    disco(c, 7.05, 0.42, z0 - 0.02, 'liso', 0x8a8f93);
    disco(c, 7.05, 0.31, z0 - 0.04, 'vidrio', OSC);
    caja(x0 + 0.25, x1 - 0.25, 3.0, 6.45, z0 - 0.08, z0, 'liso', fondo);
    vertical(x0 + 0.45, x1 - 0.45, 3.1, 6.35, z0 - 0.1, 'OUTLET', fondo, tinta);
    ventana('frente', x0 + 0.35, x1 - 0.35, 0.05, 2.6, z0 - 0.01, { vidrio: 0x262d32, marco: OSC, nx: 2 });
  };
  torre(sC, 0.05, 2.4, 0xa3bd2c, 0x5a2a6a);
  torre(sC, 8.7, 2.2, 0x1f4fa8, 0xffffff);
  torre(sC, 15.3, 2.2, 0xb52a30, 0xffffff);
  torre(sR, 6.8, 2.2, 0x9c2530, 0xffffff);

  // ---- Croydon shop ----
  const AZ = 0x1d55b0;
  vitrina(sC, 2.7, 8.5, 0.15, 2.5, 5, 0xdadcdc);
  obox(sC, 3.2, 8.4, 4.75, 6.5, 0, 0.12, 'liso', AZ);
  letras(sC, 3.9, 7.7, 5.5, 6.35, 0.14, 'croydon', AZ, 0xffffff);
  letras(sC, 5.4, 7.7, 4.88, 5.42, 0.14, 'OUTLET', AZ, 0xf0c52e);
  obox(sC, 5.2, 8.5, 2.6, 3.65, 0, 0.15, 'liso', AZ);
  letras(sC, 5.4, 8.3, 2.72, 3.52, 0.17, 'croydon', AZ, 0xffffff);
  obox(sC, 2.7, 5.1, 2.6, 2.85, 0, 0.3, 'liso', BL2);

  // ---- shop between the blue and red towers ----
  vitrina(sC, 11.2, 15.0, 0.15, 2.7, 4, OSC);
  obox(sC, 11.0, 15.2, 2.8, 3.0, 0, 0.35, 'liso', BL2);
  obox(sC, 2.5, 8.7, 6.55, 6.7, 0, 0.08, 'liso', BL2);
  obox(sC, 10.9, 15.3, 6.55, 6.7, 0, 0.08, 'liso', BL2);

  // ---- right wing ----
  vitrina(sR, 0.8, 6.3, 0.15, 2.7, 5, 0xdadcdc);
  obox(sR, 0.6, 6.5, 2.8, 3.0, 0, 0.35, 'liso', BL2);
  vitrina(sR, 9.3, 10.6, 0.15, 2.5, 1, OSC);
  obox(sR, 0, 6.7, 6.55, 6.7, 0, 0.08, 'liso', BL2);

  // ---- secondary faces: pilasters, high windows, service doors ----
  for (let i = 0; i < 5; i++) {
    const u = 3 + i * 5.8;
    vitrina(sD, u, u + 2.4, 4.3, 5.3, 2, 0x8b9094);
    obox(sD, u - 1.4, u - 1.1, 0, H2 - 0.1, 0, 0.08, 'liso', BL2);
  }
  for (let i = 0; i < 3; i++) {
    const u = 3 + i * 6.5;
    vitrina(sB1, u, u + 2.4, 4.3, 5.3, 2, 0x8b9094);
    quad(sB1, u + 3.2, u + 5.4, 0, 2.8, 0.03, 'metal', 0x7f868b);
  }
  for (let i = 0; i < 3; i++) {
    const u = 1.8 + i * 5.3;
    vitrina(sB3, u, u + 2.4, 4.3, 5.3, 2, 0x8b9094);
  }
  quad(sB3, 5, 6.2, 0, 2.3, 0.03, 'metal', 0x7f868b);
  quad(sB6, 3, 5.6, 0, 2.8, 0.03, 'metal', 0x7f868b);

  // ---- white lattice tower on the roof ----
  const cx = 49.3, cz = 36, r = 2.0, yb = 7.6, ym = 10.3, ye = 12.9, yt = 14.6, W = 0xf0f0ed;
  const viga = (p, q, w) => {
    const dx = q[0] - p[0], dz = q[2] - p[2], l = Math.sqrt(dx * dx + dz * dz);
    const nx = -dz / l * w, nz = dx / l * w;
    const c = (v, i, j) => [v[0] + nx * i, v[1] + w * j, v[2] + nz * i];
    [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]].forEach(k =>
      cuad(c(p, k[0], k[1]), c(q, k[0], k[1]), c(q, k[2], k[3]), c(p, k[2], k[3]), 'liso', W));
  };
  const R = 2.9, esq = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  caja(cx - R, cx + R, 6.1, 6.9, cz - R, cz + R, 'liso', BL);
  for (let k = 0; k < 4; k++) {
    const a = esq[k], b = esq[(k + 1) % 4];
    const A = (q, s, y) => [cx + q[0] * s, y, cz + q[1] * s];
    // flared base
    cuad(A(a, R, 6.9), A(b, R, 6.9), A(b, r, yb), A(a, r, yb), 'liso', BL2);
    // corner and intermediate posts
    const px = cx + a[0] * r, pz = cz + a[1] * r;
    caja(px - 0.16, px + 0.16, yb - 0.1, ye, pz - 0.16, pz + 0.16, 'liso', W);
    const mx = cx + (a[0] + b[0]) / 2 * r, mz = cz + (a[1] + b[1]) / 2 * r;
    caja(mx - 0.11, mx + 0.11, yb - 0.1, ye, mz - 0.11, mz + 0.11, 'liso', W);
    // rings
    [yb + 0.1, ym, ye].forEach(y => viga(A(a, r, y), A(b, r, y), 0.14));
    // upper bracing
    viga(A(a, r, ym), [mx, ye, mz], 0.07);
    viga(A(b, r, ym), [mx, ye, mz], 0.07);
    // open pyramid
    viga(A(a, r, ye), [cx, yt - 0.15, cz], 0.12);
    viga([mx, ye, mz], [cx, yt - 0.15, cz], 0.07);
  }
  techo(cx - r, cx + r, cz - r, cz + r, yb, 'liso', BL2);
}
