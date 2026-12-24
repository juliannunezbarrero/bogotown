export const medidas = { ancho: 31.6, fondo: 40.9, alto: 25.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 31.6, C = 15.8, Z1 = 26, B0 = 7.6, H = 2.9, TOP = 22.1;
  const BR = 0xa8765a, ST = 0xd8d0c0, ST2 = 0xc6bca8, GL = 0x7d95a8, WH = 0xe9e6de,
        BK = 0x17191b, WD = 0x6e3d22, DK = 0x1d1c1b, GOLD = 0xc9a550, PL = 0x7a4630, GR = 0x34502c;

  // ---------- volumes ----------
  caja(0.1, 25.9, 0, 6, 3.5, Z1, 'ladrillo', BR);
  caja(25.9, W - 0.1, 3.3, 6, 3.5, Z1, 'ladrillo', BR);
  caja(25.9, W - 0.1, 0, 3.3, 8, Z1, 'ladrillo', BR);
  caja(W - 0.6, W - 0.1, 0, 6, 0, 8, 'ladrillo', BR);
  caja(0.1, 0.6, 0, 6, 0, 3.5, 'ladrillo', BR);
  caja(0.1, W - 0.1, 6, TOP, 0, Z1, 'ladrillo', BR);
  caja(0.1, W - 0.1, 0, 7.5, Z1, 40.9, 'ladrillo', BR);
  techo(0.4, W - 0.4, Z1 + 0.1, 40.6, 7.53, 'concreto', 0x8d8a84);
  // soffits
  cuad([0.1, 5.98, -0.1], [W - 0.1, 5.98, -0.1], [W - 0.1, 5.98, 3.5], [0.1, 5.98, 3.5], 'liso', ST);
  cuad([25.9, 3.28, 3.5], [W - 0.6, 3.28, 3.5], [W - 0.6, 3.28, 8], [25.9, 3.28, 8], 'liso', 0x55504a);

  // ---------- stone band with central projecting sign section ----------
  caja(0, W, 6, 7.4, -0.12, 0.3, 'concreto', ST);
  caja(0, W, 7.4, 7.58, -0.26, 0.3, 'concreto', ST);
  caja(10.3, 21.3, 6.3, 7.4, -0.5, 0, 'concreto', ST);
  caja(10.1, 21.5, 7.4, 7.62, -0.68, 0, 'concreto', ST);
  cuad([10.3, 6.29, -0.5], [21.3, 6.29, -0.5], [21.3, 6.29, 0], [10.3, 6.29, 0], 'liso', ST2);
  cuad([10.1, 7.39, -0.68], [21.5, 7.39, -0.68], [21.5, 7.39, 0], [10.1, 7.39, 0], 'liso', ST2);
  aviso('frente', 12.2, 19.4, 6.45, 7.3, -0.52, 'Hotel Dann Carlton', {fondo: ST, tinta: 0x74866a});

  // ---------- quoins ----------
  for (let i = 0; i < 36; i++) {
    const y = 7.6 + i * 0.4, w = i % 2 ? 0.28 : 0.5;
    caja(0, w, y, y + 0.36, -0.05, w, 'concreto', ST);
    caja(W - w, W, y, y + 0.36, -0.05, w, 'concreto', ST);
  }
  for (let i = 0; i < 14; i++) {
    const y = i * 0.42, w = i % 2 ? 0.25 : 0.4;
    caja(0, w, y, y + 0.38, -0.05, w, 'concreto', ST);
    caja(W - w, W, y, y + 0.38, -0.05, w, 'concreto', ST);
  }

  // ---------- helpers ----------
  // arched opening on a front plane p; wall is the plane the rim returns to
  const arco = (cx, rx, ry, y0, ys, g, p, wall, col, n, rect) => {
    const zf = p - 0.08, zg = p - 0.03;
    if (rect) {
      pano('frente', cx - rx, cx + rx, y0, ys, zg, 'vidrio', GL);
      caja(cx - rx - g, cx - rx, y0, ys, zf, wall, 'concreto', col);
      caja(cx + rx, cx + rx + g, y0, ys, zf, wall, 'concreto', col);
    }
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      const ax = cx + rx * ca, ay = ys + ry * sa, bx = cx + rx * cb, by = ys + ry * sb;
      const Ax = cx + (rx + g) * ca, Ay = ys + (ry + g) * sa;
      const Bx = cx + (rx + g) * cb, By = ys + (ry + g) * sb;
      cuad([ax, ys, zg], [ax, ay, zg], [bx, by, zg], [bx, ys, zg], 'vidrio', GL);
      cuad([ax, ay, zf], [Ax, Ay, zf], [Bx, By, zf], [bx, by, zf], 'concreto', col);
      cuad([Ax, Ay, zf], [Ax, Ay, wall], [Bx, By, wall], [Bx, By, zf], 'concreto', col);
    }
  };
  const win = (cx, b) => {
    caja(cx - 0.68, cx + 0.68, b + 0.62, b + 2.2, -0.07, 0, 'concreto', ST);
    pano('frente', cx - 0.4, cx + 0.4, b + 2.15, b + 2.3, -0.075, 'concreto', ST);
    caja(cx - 0.72, cx + 0.72, b + 0.55, b + 0.65, -0.13, 0, 'concreto', ST);
    ventana('frente', cx - 0.52, cx + 0.52, b + 0.72, b + 2.06, -0.07, {vidrio: GL, marco: WH, grosor: 0.06, saliente: 0.04});
  };
  const winArco = (cx, b) => {
    arco(cx, 0.46, 0.46, b + 0.75, b + 1.5, 0.18, 0, 0, ST, 8, true);
    caja(cx - 0.7, cx + 0.7, b + 0.63, b + 0.76, -0.12, 0, 'concreto', ST);
    pano('frente', cx - 0.025, cx + 0.025, b + 0.76, b + 1.95, -0.05, 'liso', WH);
    pano('frente', cx - 0.46, cx + 0.46, b + 1.47, b + 1.52, -0.05, 'liso', WH);
    pano('frente', cx - 0.08, cx + 0.08, b + 1.95, b + 2.24, -0.1, 'concreto', ST);
  };
  const bloque = (c, b) => pano('frente', c - 0.2, c + 0.2, b + 0.12, b + 0.42, -0.03, 'concreto', ST);

  // ---------- three pairs of windows on each side ----------
  const pares = [6.65, 10.15, 13.7];
  for (const s of [-1, 1]) {
    for (const d of pares) {
      const c = C + s * d;
      for (let k = 0; k < 4; k++) {
        const b = B0 + k * H;
        win(c - 0.76, b); win(c + 0.76, b);
        bloque(c, b);
      }
      const b = B0 + 4 * H;
      winArco(c - 0.72, b); winArco(c + 0.72, b);
      bloque(c, b);
    }
    // arched pair above each lateral balcony bay
    const c = C + s * 3.35;
    winArco(c - 0.72, B0 + 4 * H + 0.05); winArco(c + 0.72, B0 + 4 * H + 0.05);
  }

  // ---------- three balcony bays ----------
  const bahia = (cx, rx, kArco) => {
    const g = 0.27, bA = B0 + kArco * H, ys = bA + 1.4;
    caja(cx - rx - g, cx + rx + g, 7.5, ys, -0.08, 0, 'concreto', ST);
    for (let k = 0; k <= kArco; k++) {
      const b = B0 + k * H, yt = k === kArco ? ys : b + 2.2;
      ventana('frente', cx - rx, cx + rx, b + 0.12, yt, -0.08, {vidrio: GL, marco: WH, grosor: 0.07, saliente: 0.05, nx: 4, ny: k === kArco ? 1 : 2});
      if (k < kArco) caja(cx - rx - g, cx + rx + g, b + 2.32, b + 2.44, -0.14, 0, 'concreto', ST);
      // shallow balcony
      const x0 = cx - rx - 0.08, x1 = cx + rx + 0.08;
      caja(x0, x1, b + 0.02, b + 0.12, -0.5, 0, 'metal', BK);
      baranda('frente', x0, x1, b + 0.12, -0.47, {alto: 0.8, color: BK, cada: 0.18});
      baranda('izq', -0.47, -0.08, b + 0.12, x0 + 0.02, {alto: 0.8, color: BK, cada: 0.2});
      baranda('der', -0.47, -0.08, b + 0.12, x1 - 0.02, {alto: 0.8, color: BK, cada: 0.2});
      for (const s of [-1, 1]) {
        const m = cx + s * rx * 0.5, w = rx * 0.43;
        caja(m - w, m + w, b + 0.12, b + 0.36, -0.42, -0.18, 'liso', PL);
        if (k === 1) {
          caja(m - 0.24, m + 0.24, b + 0.36, b + 0.85, -0.44, -0.16, 'liso', GR);
          caja(m - 0.14, m + 0.14, b + 0.85, b + 1.12, -0.38, -0.2, 'liso', GR);
        } else {
          caja(m - w * 0.85, m + w * 0.85, b + 0.36, b + 0.46, -0.38, -0.2, 'liso', GR);
        }
      }
    }
    arco(cx, rx, 0.85, 0, ys, g, -0.08, 0, ST, 14, false);
    for (const t of [-0.5, 0, 0.5])
      caja(cx + t * rx - 0.03, cx + t * rx + 0.03, ys, ys + 0.85 * Math.sqrt(1 - t * t), -0.14, 0, 'liso', WH);
    caja(cx - 0.14, cx + 0.14, ys + 0.83, ys + 1.24, -0.22, 0, 'concreto', ST);
  };
  bahia(C - 3.35, 1.15, 3);
  bahia(C, 0.95, 4);
  bahia(C + 3.35, 1.15, 3);

  // ---------- ground floor: recessed stone wall ----------
  caja(0.6, 25.9, 0, 3.3, 3.4, 3.5, 'concreto', ST);
  caja(0.6, W - 0.6, 3.3, 3.48, 3.3, 3.5, 'concreto', ST2);
  for (let i = 1; i < 7; i++) pano('frente', 0.6, 25.9, i * 0.46, i * 0.46 + 0.03, 3.385, 'liso', 0xa89f8d);
  // mezzanine windows
  for (const d of [4.6, 5.95, 7.9, 9.3, 11.1, 12.5, 13.9, 1.6]) for (const s of [-1, 1]) {
    const c = C + s * d;
    caja(c - 0.6, c + 0.6, 3.8, 5.5, 3.43, 3.5, 'concreto', ST2);
    ventana('frente', c - 0.48, c + 0.48, 3.92, 5.38, 3.43, {vidrio: 0x5d6c74, marco: WH, grosor: 0.06, saliente: 0.04});
  }
  // arched timber shopfronts
  const local = (cx, rx) => {
    arco(cx, rx, 0.6, 0, 2.1, 0.14, 3.4, 3.4, WD, 12, true);
    const n = Math.round(rx * 2 / 0.6);
    for (let i = 1; i < n; i++) {
      const t = -1 + 2 * i / n, x = cx + t * rx;
      caja(x - 0.05, x + 0.05, 0, 2.1 + 0.6 * Math.sqrt(1 - t * t), 3.31, 3.4, 'liso', WD);
    }
    for (const y of [0, 0.75, 1.4, 2.06]) caja(cx - rx, cx + rx, y, y + (y ? 0.07 : 0.3), 3.32, 3.4, 'liso', WD);
  };
  local(3.6, 1.35);
  local(8.4, 1.9);
  local(23.3, 1.9);
  aviso('frente', 2.5, 4.7, 2.85, 3.28, 3.28, 'HARU', {fondo: 0x47443f, tinta: 0xd8d2c4});
  aviso('frente', 7.5, 9.3, 2.85, 3.42, 3.27, 'BOUTIQUE', {fondo: 0xb39a55, tinta: 0x3c3420});
  aviso('frente', 19.2, 21.1, 2.2, 3.1, 3.37, 'MAYFAIR RESTAURANTE', {fondo: ST, tinta: 0x6f6440});
  // hotel entrance
  caja(13.7, 17.9, 0, 2.95, 3.25, 3.4, 'liso', WD);
  ventana('frente', 13.9, 17.7, 0.05, 2.8, 3.25, {vidrio: 0x66757c, marco: WD, grosor: 0.1, saliente: 0.05, nx: 4, ny: 2});
  // garage entrance
  pano('frente', 25.9, W - 0.6, 0, 3.3, 7.97, 'liso', DK);
  for (let i = 1; i < 8; i++) pano('frente', 25.9, W - 0.6, i * 0.4, i * 0.4 + 0.04, 7.95, 'metal', 0x3a3a3a);
  caja(25.9, W - 0.6, 3.0, 3.3, 3.38, 3.5, 'concreto', ST2);

  // ---------- round columns ----------
  const columna = (cx) => {
    const cz = 0.75, n = 12, r0 = 0.55, r1 = 0.46;
    caja(cx - 0.68, cx + 0.68, 0, 0.22, cz - 0.68, cz + 0.68, 'concreto', ST2);
    caja(cx - 0.6, cx + 0.6, 0.22, 0.36, cz - 0.6, cz + 0.6, 'concreto', ST);
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const q = (t, r, y) => [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
      cuad(q(a, r0, 0.3), q(b, r0, 0.3), q(b, r1, 5.5), q(a, r1, 5.5), 'concreto', ST);
      cuad(q(a, r1, 5.4), q(b, r1, 5.4), q(b, 0.66, 5.75), q(a, 0.66, 5.75), 'concreto', ST);
    }
    caja(cx - 0.7, cx + 0.7, 5.72, 6, cz - 0.7, cz + 0.7, 'concreto', ST);
  };
  for (const d of [-8.6, -1.45, 1.45, 8.6]) columna(C + d);
  // wall lanterns on outer columns
  for (const d of [-8.6, 8.6]) {
    const c = C + d;
    caja(c - 0.06, c + 0.06, 3.0, 4.7, 0.05, 0.4, 'metal', BK);
    caja(c - 0.18, c + 0.18, 3.3, 4.4, -0.12, 0.2, 'metal', BK);
    pano('frente', c - 0.12, c + 0.12, 3.42, 4.28, -0.135, 'vidrio', 0xb8b09a);
  }
  // hanging lanterns under the soffit
  for (const c of [4.2, 10.0, 21.6, 28.3]) {
    caja(c - 0.02, c + 0.02, 4.5, 6, 1.98, 2.02, 'metal', BK);
    caja(c - 0.17, c + 0.17, 3.8, 4.5, 1.83, 2.17, 'metal', BK);
  }

  // ---------- entrance canopy ----------
  const m0 = 10.7, m1 = 20.9;
  caja(m0, m1, 4.15, 4.85, -1.35, 3.5, 'metal', BK);
  caja(m0 - 0.08, m1 + 0.08, 4.85, 4.97, -1.45, 3.5, 'metal', BK);
  caja(m0 - 0.05, m1 + 0.05, 4.1, 4.2, -1.41, 3.5, 'metal', BK);
  cuad([m0, 4.09, -1.4], [m1, 4.09, -1.4], [m1, 4.09, 3.5], [m0, 4.09, 3.5], 'metal', 0x2a2c2e);
  for (let x = m0 + 0.6; x < m1; x += 0.9) caja(x - 0.03, x + 0.03, 4.0, 4.12, -1.35, 3.4, 'metal', BK);
  for (let x = m0 + 0.15; x < m1; x += 0.45) caja(x - 0.07, x + 0.07, 4.97, 5.07, -1.44, -1.36, 'metal', BK);
  aviso('frente', 13.4, 18.2, 4.27, 4.77, -1.38, 'Av. 15 Nº 103-60', {fondo: BK, tinta: GOLD});
  aviso('der', -0.6, 2.8, 4.27, 4.77, m1 + 0.03, 'Hotel Dann Carlton', {fondo: BK, tinta: GOLD});
  aviso('izq', -0.6, 2.8, 4.27, 4.77, m0 - 0.03, 'Hotel Dann Carlton', {fondo: BK, tinta: GOLD});
  for (const x of [11.1, 12.7, 18.9, 20.5]) caja(x - 0.1, x + 0.1, 4.42, 4.62, -1.42, -1.35, 'metal', GOLD);

  // ---------- flagpoles ----------
  const banderas = [[7.35, 0x2f6b45], [10.75, 0xb8362c], [14.25, 0xe6e8ee], [17.35, 0xe0b62c], [20.95, 0x25294a], [24.3, 0xb23a40]];
  for (const [x, col] of banderas) {
    caja(x - 0.09, x + 0.09, 7.75, 8.3, -0.2, 0, 'metal', BK);
    const y0 = 7.9, y1 = 11.3, z0 = -0.15, z1 = -1.3;
    cuad([x - 0.035, y0, z0], [x + 0.035, y0, z0], [x + 0.035, y1, z1], [x - 0.035, y1, z1], 'metal', BK);
    cuad([x, y0, z0 - 0.04], [x, y0, z0 + 0.04], [x, y1, z1 + 0.04], [x, y1, z1 - 0.04], 'metal', BK);
    const f = (t, dx) => [x + dx, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t];
    const a = f(0.95, 0), b = f(0.55, 0);
    if (col === 0xe0b62c) {
      const tira = (u, v, c) => cuad([x + u, a[1] - u, a[2]], [x + v, a[1] - v, a[2]], [x + v, 9.0 - v * 0.4, b[2]], [x + u, 9.0 - u * 0.4, b[2]], 'liso', c);
      tira(0, 0.2, 0xe0b62c); tira(0.2, 0.32, 0x2b4a94); tira(0.32, 0.44, 0xb8302c);
    } else {
      cuad(a, [x + 0.42, a[1] - 0.45, a[2]], [x + 0.36, 8.9, b[2]], [x, 9.1, b[2]], 'liso', col);
      if (col === 0xb23a40) for (const u of [0.1, 0.24])
        cuad([x + u, a[1] - u - 0.05, a[2] - 0.02], [x + u + 0.06, a[1] - u - 0.11, a[2] - 0.02], [x + u + 0.06, 9.05, b[2] - 0.02], [x + u, 9.05, b[2] - 0.02], 'liso', 0xeeeae4);
    }
  }

  // ---------- cornice, roof terrace and pergola ----------
  caja(0, W, TOP - 0.1, TOP + 0.18, -0.22, 0.4, 'concreto', ST);
  caja(0.6, W - 0.6, TOP + 0.18, TOP + 0.75, 0, 0.3, 'concreto', ST);
  caja(0.1, 0.4, TOP, TOP + 0.9, 7, Z1, 'ladrillo', BR);
  caja(W - 0.4, W - 0.1, TOP, TOP + 0.9, 7, Z1, 'ladrillo', BR);
  caja(0.4, W - 0.4, TOP, TOP + 0.9, Z1 - 0.3, Z1, 'ladrillo', BR);
  techo(0.4, W - 0.4, 0.3, Z1 - 0.3, TOP + 0.03, 'concreto', 0x99938a);
  // raised brick ends
  caja(0.1, 0.7, TOP, 24.95, 0, 7, 'ladrillo', BR);
  caja(W - 0.7, W - 0.1, TOP, 24.95, 0, 7, 'ladrillo', BR);
  caja(0, 0.8, 24.95, 25.15, -0.1, 7.1, 'concreto', ST);
  caja(W - 0.8, W, 24.95, 25.15, -0.1, 7.1, 'concreto', ST);
  // front beam and pillars
  caja(0.7, W - 0.7, 24.3, 24.75, 0, 0.45, 'concreto', ST);
  caja(0.7, W - 0.7, 24.75, 24.9, -0.12, 0.57, 'concreto', ST);
  cuad([0.7, 24.29, 0], [W - 0.7, 24.29, 0], [W - 0.7, 24.29, 0.45], [0.7, 24.29, 0.45], 'liso', ST2);
  for (const x of [7.2, 13.9, 17.7, 24.4]) {
    caja(x - 0.32, x + 0.32, TOP + 0.1, 25.1, -0.08, 0.5, 'concreto', ST);
    caja(x - 0.4, x + 0.4, 25.1, 25.28, -0.16, 0.58, 'concreto', ST);
    caja(x - 0.12, x + 0.12, 24.4, 24.75, 0.45, 4.5, 'concreto', ST);
  }
  // planting along the parapet
  for (let i = 0; i < 26; i++) {
    const x = 1.5 + i * 1.144, h = 0.22 + (i * 7 % 5) * 0.07;
    caja(x - 0.2, x + 0.2, TOP + 0.7, TOP + 0.75 + h, 0.06, 0.28, 'liso', GR);
  }
  // set-back glazed terrace room and service core
  caja(1.6, W - 1.6, TOP, 24.8, 4.5, 17, 'concreto', ST2);
  techo(1.7, W - 1.7, 4.6, 16.9, 24.83, 'concreto', 0x8b8781);
  rejilla(2, W - 2, TOP + 0.3, 24.5, 10, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 4.5, {vidrio: 0x6f828c, marco: BK, nx: 2}), {margenX: 0.1, margenY: 0});
  caja(12, 19.5, TOP, 25.2, 17, 22.5, 'ladrillo', BR);

  // ---------- side facades: sparse flat windows (not seen from the street) ----------
  for (let k = 0; k < 5; k++) {
    const b = B0 + k * H;
    for (const z of [9, 13, 17, 21]) {
      pano('izq', z - 0.6, z + 0.6, b + 0.65, b + 2.15, 0.08, 'concreto', ST);
      pano('izq', z - 0.48, z + 0.48, b + 0.77, b + 2.03, 0.06, 'vidrio', GL);
      pano('der', z - 0.6, z + 0.6, b + 0.65, b + 2.15, W - 0.08, 'concreto', ST);
      pano('der', z - 0.48, z + 0.48, b + 0.77, b + 2.03, W - 0.06, 'vidrio', GL);
    }
  }

  // ---------- back facade: flat windows ----------
  for (let k = 0; k < 5; k++) {
    const b = B0 + k * H;
    for (let i = 0; i < 8; i++) {
      const c = 2.4 + i * 3.829;
      for (const s of [-0.76, 0.76]) {
        pano('fondo', c + s - 0.62, c + s + 0.62, b + 0.65, b + 2.15, Z1 + 0.02, 'concreto', ST);
        pano('fondo', c + s - 0.5, c + s + 0.5, b + 0.77, b + 2.03, Z1 + 0.04, 'vidrio', GL);
      }
    }
    if (k) pano('fondo', 0.1, W - 0.1, b - 0.06, b + 0.08, Z1 + 0.02, 'concreto', ST2);
  }
  // rear podium
  caja(0.1, W - 0.1, 7.3, 7.5, 40.6, 40.9, 'concreto', ST2);
  for (let i = 0; i < 7; i++) {
    const c = 3.2 + i * 4.2;
    pano('fondo', c - 0.8, c + 0.8, 4.3, 5.7, 40.9, 'vidrio', 0x66757c);
  }
  caja(0.1, 0.4, 7.5, 8.2, Z1, 40.9, 'concreto', ST2);
  caja(W - 0.4, W - 0.1, 7.5, 8.2, Z1, 40.9, 'concreto', ST2);
  caja(0.4, W - 0.4, 7.5, 8.2, 40.6, 40.9, 'concreto', ST2);
}
