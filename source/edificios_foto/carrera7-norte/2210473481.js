export const medidas = { ancho: 30.2, fondo: 23.9, alto: 12.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xece4cf, AMAR = 0xe8d9b0, PIEDRA = 0xc4ab82, PIEDRA2 = 0xb0976f;
  const AZUL = 0x455a64, VID = 0x33424b, VERDE = 0x2f3d3b, MADERA = 0x4b3a2d;
  const BLANCO = 0xeee6d2, TEJA = 0x7d6654, TEJA2 = 0x65513f, SOF = 0xd9c79b;

  // ---------- helpers ----------
  // Tiled slope: eave A-B, T = vector up the slope, l/r = inset at the ridge,
  // fm = fraction of the slope height already reached at the ends
  const falda = (A, B, T, l, r, fm = 0) => {
    const dx = B[0] - A[0], dz = B[2] - A[2];
    const L = Math.sqrt(dx * dx + dz * dz);
    const n = Math.max(2, Math.round(L / 0.3));
    const us = [];
    for (let i = 0; i <= n; i++) us.push(L * i / n);
    if (l > 0) us.push(l);
    if (r > 0) us.push(L - r);
    us.sort((a, b) => a - b);
    const f = u => {
      let v = 1;
      if (l > 0) v = Math.min(v, fm + (1 - fm) * u / l);
      if (r > 0) v = Math.min(v, fm + (1 - fm) * (L - u) / r);
      return Math.max(0.01, v);
    };
    const P = (u, k) => [A[0] + dx * u / L + T[0] * k, A[1] + T[1] * k, A[2] + dz * u / L + T[2] * k];
    let c = 0;
    for (let i = 0; i < us.length - 1; i++) {
      const a = us[i], b = us[i + 1];
      if (b - a < 0.02) continue;
      cuad(P(a, 0), P(b, 0), P(b, f(b)), P(a, f(a)), 'concreto', c % 2 ? TEJA2 : TEJA);
      c++;
    }
  };
  // ridge along x
  const hipX = (x0, x1, z0, z1, y, h, li, ld) => {
    const m = (z1 - z0) / 2;
    falda([x0, y, z0], [x1, y, z0], [0, h, m], li, ld);
    falda([x0, y, z1], [x1, y, z1], [0, h, -m], li, ld);
    if (li > 0) falda([x0, y, z0], [x0, y, z1], [li, h, 0], m, m);
    if (ld > 0) falda([x1, y, z0], [x1, y, z1], [-ld, h, 0], m, m);
    if (x1 - ld - x0 - li > 0.1) caja(x0 + li, x1 - ld, y + h - 0.1, y + h + 0.07, z0 + m - 0.12, z0 + m + 0.12, 'concreto', TEJA2);
  };
  // stone balustrades
  const balX = (x0, x1, y, z) => {
    caja(x0, x1, y, y + 0.12, z - 0.1, z + 0.1, 'liso', BLANCO);
    caja(x0, x1, y + 0.75, y + 0.9, z - 0.12, z + 0.12, 'liso', BLANCO);
    const n = Math.max(1, Math.round((x1 - x0) / 0.27));
    for (let i = 0; i < n; i++) {
      const c = x0 + (i + 0.5) * (x1 - x0) / n;
      caja(c - 0.06, c + 0.06, y + 0.12, y + 0.75, z - 0.06, z + 0.06, 'liso', BLANCO);
    }
  };
  const balZ = (z0, z1, y, x) => {
    caja(x - 0.1, x + 0.1, y, y + 0.12, z0, z1, 'liso', BLANCO);
    caja(x - 0.12, x + 0.12, y + 0.75, y + 0.9, z0, z1, 'liso', BLANCO);
    const n = Math.max(1, Math.round((z1 - z0) / 0.27));
    for (let i = 0; i < n; i++) {
      const c = z0 + (i + 0.5) * (z1 - z0) / n;
      caja(x - 0.06, x + 0.06, y + 0.12, y + 0.75, c - 0.06, c + 0.06, 'liso', BLANCO);
    }
  };
  const pilar = (x, z, y0, y1) => {
    caja(x - 0.17, x + 0.17, y0, y1, z - 0.17, z + 0.17, 'liso', BLANCO);
    caja(x - 0.22, x + 0.22, y1, y1 + 0.12, z - 0.22, z + 0.22, 'liso', BLANCO);
  };
  const V = (cara, a0, a1, y0, y1, p, nx = 2, ny = 4) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: AZUL, grosor: 0.08, saliente: 0.06, nx, ny });
  };
  const alfeizar = (a0, a1, y, p) => caja(a0 - 0.1, a1 + 0.1, y - 0.12, y, p - 0.12, p + 0.02, 'liso', BLANCO);
  const arco = (a0, a1, y0, y1, p) => {
    const w = a1 - a0, q = p - 0.03;
    V('frente', a0, a1, y0, y1, p, 3, 2);
    cuad([a0, y1, q], [a1, y1, q], [a1 - w * 0.22, y1 + 0.22, q], [a0 + w * 0.22, y1 + 0.22, q], 'liso', AZUL);
  };
  // diagonal wooden bracket in the z-y plane
  const puntalZ = (x, y0, z0, y1, z1) => {
    cuad([x - 0.07, y0, z0], [x + 0.07, y0, z0], [x + 0.07, y1, z1], [x - 0.07, y1, z1], 'liso', MADERA);
    for (const s of [-0.07, 0.07])
      cuad([x + s, y0, z0], [x + s, y0 + 0.18, z0], [x + s, y1 + 0.18, z1], [x + s, y1, z1], 'liso', MADERA);
  };

  // ---------- left wing ----------
  caja(1.6, 10.2, 0, 1.5, 3.74, 10.16, 'concreto', PIEDRA);
  caja(1.66, 10.2, 1.5, 5.15, 3.8, 10.1, 'liso', CREMA);
  caja(1.6, 10.2, 1.5, 1.62, 3.72, 10.16, 'liso', BLANCO);
  caja(1.6, 10.2, 4.85, 5.1, 3.7, 10.16, 'liso', BLANCO);
  caja(1.15, 10.2, 5.1, 5.25, 3.1, 10.6, 'liso', VERDE);
  hipX(1.15, 10.2, 3.1, 10.6, 5.25, 1.7, 3.6, 0);
  for (const c of [2.7, 5.5, 8.6]) {
    V('frente', c - 0.5, c + 0.5, 2.35, 4.5, 3.8, 3, 5);
    alfeizar(c - 0.5, c + 0.5, 2.35, 3.8);
    V('fondo', c - 0.5, c + 0.5, 2.35, 4.5, 10.1, 3, 5);
  }
  arco(8.2, 9.2, 0.35, 0.85, 3.74);
  arco(5.0, 6.0, 0.35, 0.85, 3.74);
  for (const c of [5.6, 8.3]) V('izq', c - 0.5, c + 0.5, 2.35, 4.5, 1.66, 3, 5);

  // ---------- tower ----------
  const tz = 2.5, tb = 13.6;
  caja(10.14, 16.26, 0, 1.7, tz - 0.06, tb + 0.06, 'concreto', PIEDRA);
  caja(10.2, 16.2, 1.7, 8.95, tz, tb, 'liso', CREMA);
  pano('frente', 10.2, 16.2, 6.0, 8.95, tz - 0.015, 'liso', AMAR);
  caja(10.1, 16.3, 5.65, 5.85, tz - 0.1, tb + 0.08, 'liso', BLANCO);
  caja(10.12, 16.28, 1.7, 1.84, tz - 0.08, tb + 0.08, 'liso', BLANCO);
  for (const z of [tz - 0.015, tb + 0.015])
    cuad([10.2, 8.93, z], [16.2, 8.93, z], [15, 9.55, z], [11.4, 9.55, z], 'liso', AMAR);
  // clipped gable roof
  const ex0 = 9.6, ex1 = 16.8, ez0 = 1.6, ez1 = 14.4, ey = 8.7;
  falda([ex0, ey, ez0], [ex0, ey, ez1], [3.6, 1.8, 0], 1.8, 1.8, 0.5);
  falda([ex1, ey, ez0], [ex1, ey, ez1], [-3.6, 1.8, 0], 1.8, 1.8, 0.5);
  falda([11.4, 9.6, ez0], [15, 9.6, ez0], [0, 0.9, 1.8], 1.8, 1.8);
  falda([11.4, 9.6, ez1], [15, 9.6, ez1], [0, 0.9, -1.8], 1.8, 1.8);
  caja(13.08, 13.32, 10.38, 10.58, 3.4, 12.6, 'concreto', TEJA2);
  // soffits
  cuad([ex0, ey - 0.1, ez0], [ex0, ey - 0.1, ez1], [11.4, 9.5, ez1], [11.4, 9.5, ez0], 'liso', SOF);
  cuad([ex1, ey - 0.1, ez0], [ex1, ey - 0.1, ez1], [15, 9.5, ez1], [15, 9.5, ez0], 'liso', SOF);
  cuad([11.4, 9.5, ez0], [15, 9.5, ez0], [15, 9.5, tz + 0.1], [11.4, 9.5, tz + 0.1], 'liso', SOF);
  cuad([11.4, 9.5, ez1], [15, 9.5, ez1], [15, 9.5, tb - 0.1], [11.4, 9.5, tb - 0.1], 'liso', SOF);
  // dark fascias
  for (const z of [ez0 - 0.02, ez1 + 0.02]) {
    cuad([ex0, ey - 0.16, z], [11.4, 9.44, z], [11.4, 9.65, z], [ex0, ey + 0.05, z], 'liso', VERDE);
    cuad([11.4, 9.44, z], [15, 9.44, z], [15, 9.65, z], [11.4, 9.65, z], 'liso', VERDE);
    cuad([15, 9.44, z], [ex1, ey - 0.16, z], [ex1, ey + 0.05, z], [15, 9.65, z], 'liso', VERDE);
  }
  for (const x of [ex0, ex1])
    cuad([x, ey - 0.16, ez0], [x, ey - 0.16, ez1], [x, ey + 0.05, ez1], [x, ey + 0.05, ez0], 'liso', VERDE);
  for (const x of [11.45, 14.95]) puntalZ(x, 8.55, tz, 9.32, ez0 + 0.05);
  // upper floor windows
  V('frente', 12.55, 13.85, 5.9, 8.2, tz, 4, 5);
  V('frente', 10.8, 11.35, 6.6, 8.2, tz, 2, 5);
  V('frente', 15.05, 15.6, 6.6, 8.2, tz, 2, 5);
  alfeizar(10.8, 11.35, 6.6, tz);
  alfeizar(15.05, 15.6, 6.6, tz);
  // glazed bay on stone base, balcony on top
  const bx0 = 11.2, bx1 = 15.2, bz = 1.25;
  caja(bx0, bx1, 0, 1.7, bz, tz, 'concreto', PIEDRA);
  arco(12.5, 13.9, 0.2, 1.1, bz);
  caja(bx0 - 0.06, bx1 + 0.06, 1.7, 1.9, bz - 0.06, tz, 'liso', AZUL);
  caja(bx0, bx1, 1.9, 5.3, bz, tz, 'liso', AZUL);
  const LUZ = 0x71858a;
  const bv = (cara, a0, a1, y0, y1, p, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: LUZ, marco: AZUL, grosor: 0.07, saliente: 0.05, nx, ny });
  bv('frente', 11.35, 12.3, 2.65, 4.35, bz, 2, 3);
  bv('frente', 12.4, 14.0, 2.65, 4.35, bz, 3, 3);
  bv('frente', 14.1, 15.05, 2.65, 4.35, bz, 2, 3);
  bv('frente', 11.35, 12.3, 4.45, 5.1, bz, 2, 1);
  bv('frente', 12.4, 14.0, 4.45, 5.1, bz, 3, 1);
  bv('frente', 14.1, 15.05, 4.45, 5.1, bz, 2, 1);
  for (const s of [['izq', bx0], ['der', bx1]]) {
    bv(s[0], bz + 0.12, tz - 0.12, 2.65, 4.35, s[1], 3, 3);
    bv(s[0], bz + 0.12, tz - 0.12, 4.45, 5.1, s[1], 3, 1);
  }
  for (const a of [[11.4, 12.25], [12.45, 13.95], [14.15, 15.0]])
    caja(a[0], a[1], 2.0, 2.5, bz - 0.03, bz + 0.02, 'liso', 0x566d77);
  caja(bx0 - 0.12, bx1 + 0.12, 5.3, 5.5, bz - 0.12, tz, 'liso', BLANCO);
  balX(bx0 + 0.15, bx1 - 0.15, 5.5, bz + 0.08);
  balZ(bz + 0.2, tz, 5.5, bx0 + 0.08);
  balZ(bz + 0.2, tz, 5.5, bx1 - 0.08);
  for (const x of [bx0 + 0.1, bx1 - 0.1]) caja(x - 0.15, x + 0.15, 5.5, 6.5, bz - 0.06, bz + 0.24, 'liso', BLANCO);
  // back and exposed left side of the tower
  for (const x of [11.7, 14.7]) {
    V('fondo', x - 0.5, x + 0.5, 2.5, 4.6, tb, 3, 5);
    V('fondo', x - 0.5, x + 0.5, 6.5, 8.2, tb, 3, 4);
  }
  V('izq', 11.4, 12.4, 2.5, 4.6, 10.2, 3, 5);
  // chimney
  caja(10.9, 11.55, 8.9, 12.2, 8.6, 9.25, 'liso', BLANCO);
  caja(10.82, 11.63, 12.2, 12.4, 8.52, 9.33, 'concreto', 0xb9a78c);

  // ---------- main body with porch ----------
  const pz = 4.0, pw = 6.6, fl = 1.7;
  caja(16.2, 28.5, 0, 5.15, pw, 16.8, 'liso', AMAR);
  caja(16.2, 24.9, 0, fl, pz, pw, 'concreto', PIEDRA);
  caja(16.2, 24.9, fl - 0.12, fl + 0.02, pz - 0.08, pw, 'liso', 0xb8a58a);
  caja(24.9, 28.5, 0, 5.15, pz, pw, 'liso', CREMA);
  pano('der', pw, 16.8, 1.5, 5.1, 28.515, 'liso', CREMA);
  caja(24.85, 28.56, 0, 1.5, pz - 0.06, 16.86, 'concreto', PIEDRA);
  caja(16.25, 22.8, 0, 1.5, 16.7, 16.86, 'concreto', PIEDRA);
  // quoins on the right block
  for (let i = 0; i < 9; i++) {
    const w = i % 2 ? 0.32 : 0.5, y = 1.55 + i * 0.39;
    caja(24.88, 24.88 + w, y, y + 0.34, pz - 0.05, pz + 0.05, 'liso', BLANCO);
    caja(28.54 - w, 28.54, y, y + 0.34, pz - 0.05, pz + 0.05, 'liso', BLANCO);
    caja(28.45, 28.55, y, y + 0.34, pz, pz + w, 'liso', BLANCO);
  }
  V('frente', 26.35, 27.05, 2.7, 4.4, pz, 2, 4);
  alfeizar(26.35, 27.05, 2.7, pz);
  // porch openings
  V('frente', 16.8, 18.4, 2.4, 4.4, pw, 4, 4);
  V('frente', 19.4, 20.9, fl + 0.02, 4.4, pw, 4, 5);
  V('frente', 21.6, 23.2, 2.4, 4.4, pw, 4, 4);
  V('frente', 23.8, 24.5, 2.4, 4.4, pw, 2, 4);
  // posts, beam, brackets
  caja(16.2, 24.9, 4.85, 5.12, pz + 0.05, pz + 0.27, 'liso', MADERA);
  for (const x of [16.4, 19.2, 22.1, 24.7]) {
    pilar(x, pz + 0.16, fl, 4.73);
    for (const s of [-1, 1]) {
      if ((x < 17 && s < 0) || (x > 24 && s > 0)) continue;
      const z = pz + 0.16;
      cuad([x + s * 0.17, 4.0, z], [x + s * 0.17, 4.2, z], [x + s * 0.85, 4.88, z], [x + s * 0.68, 4.88, z], 'liso', MADERA);
    }
    puntalZ(x, 4.3, pz, 4.95, 3.35);
  }
  balX(16.57, 19.03, fl, pz + 0.16);
  balX(21.0, 21.93, fl, pz + 0.16);
  balX(22.27, 24.53, fl, pz + 0.16);
  // staircase: landing and flight descending to the right
  const sz0 = 2.1, sz1 = 3.7;
  caja(19.3, 21.0, 0, fl, sz0, pz, 'concreto', PIEDRA);
  balX(19.5, 21.0, fl, sz0 + 0.12);
  balZ(sz0 + 0.25, pz, fl, 19.42);
  const ns = 9, dp = 0.36;
  for (let i = 0; i < ns; i++) {
    const h = fl * (ns - i) / (ns + 1), x = 21.0 + i * dp;
    caja(x, x + dp, 0, h, sz0, sz1, 'concreto', 0xcfc0a2);
    for (const z of [sz0 + 0.12, sz1 - 0.12])
      caja(x + 0.12, x + 0.24, h, h + 0.8, z - 0.06, z + 0.06, 'liso', BLANCO);
  }
  const xe = 21.0 + ns * dp;
  for (const z of [sz0 + 0.12, sz1 - 0.12]) {
    const ya = fl + 0.78, yb = 0.88;
    for (const q of [z - 0.11, z + 0.11])
      cuad([21, ya - 0.14, q], [xe, yb - 0.14, q], [xe, yb + 0.04, q], [21, ya + 0.04, q], 'liso', BLANCO);
    cuad([21, ya + 0.04, z - 0.11], [xe, yb + 0.04, z - 0.11], [xe, yb + 0.04, z + 0.11], [21, ya + 0.04, z + 0.11], 'liso', BLANCO);
    caja(xe - 0.05, xe + 0.3, 0, 1.15, z - 0.17, z + 0.17, 'liso', BLANCO);
    caja(xe - 0.1, xe + 0.35, 1.15, 1.27, z - 0.22, z + 0.22, 'liso', BLANCO);
    caja(20.85, 21.15, fl, fl + 1.0, z - 0.15, z + 0.15, 'liso', BLANCO);
  }
  // main roof
  const ry = 5.25, rh = 3.35;
  caja(16.2, 29.0, 5.1, ry, 3.2, 17.2, 'liso', VERDE);
  hipX(16.2, 29.0, 3.2, 17.2, ry, rh, 0, 6.6);
  cuad([16.3, ry, 3.3], [16.3, ry, 17.1], [16.3, ry + rh - 0.05, 10.25], [16.3, ry + rh - 0.05, 10.15], 'liso', CREMA);
  // three dormers
  for (const c of [18.2, 20.4, 22.6]) {
    caja(c - 0.62, c + 0.62, 6.4, 7.55, 6.4, 8.5, 'liso', 0xb7a583);
    ventana('frente', c - 0.5, c + 0.5, 6.93, 7.45, 6.4, { vidrio: VID, marco: VERDE, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1 });
    caja(c - 0.88, c + 0.88, 7.5, 7.6, 6.05, 8.4, 'liso', VERDE);
    const y = 7.6, h = 0.5;
    falda([c - 0.88, y, 6.05], [c + 0.88, y, 6.05], [0, h, 0.88], 0.88, 0.88);
    falda([c - 0.88, y, 6.05], [c - 0.88, y, 9.2], [0.88, h, 0], 0.88, 0);
    falda([c + 0.88, y, 6.05], [c + 0.88, y, 9.2], [-0.88, h, 0], 0.88, 0);
  }
  // right side and back windows
  for (const z of [5.6, 8.6, 11.6, 14.6]) V('der', z - 0.5, z + 0.5, 2.4, 4.4, 28.515, 3, 4);
  for (const x of [17.7, 21.2]) V('fondo', x - 0.5, x + 0.5, 2.4, 4.4, 16.8, 3, 4);
  V('fondo', 19.0, 19.95, 1.5, 4.0, 16.86, 2, 4);
  caja(18.8, 20.15, 0, 1.5, 16.8, 17.25, 'concreto', PIEDRA2);

  // ---------- rear right extension ----------
  caja(22.8, 28.2, 0, 5.15, 16.7, 23.3, 'liso', CREMA);
  caja(22.74, 28.26, 0, 1.5, 16.7, 23.36, 'concreto', PIEDRA);
  caja(22.45, 28.55, 5.1, ry, 17.1, 23.75, 'liso', VERDE);
  falda([22.45, ry, 14.2], [22.45, ry, 23.75], [3.05, 1.45, 0], 0, 3.05);
  falda([28.55, ry, 14.2], [28.55, ry, 23.75], [-3.05, 1.45, 0], 0, 3.05);
  falda([22.45, ry, 23.75], [28.55, ry, 23.75], [0, 1.45, -3.05], 3.05, 3.05);
  for (const x of [24.2, 26.8]) V('fondo', x - 0.5, x + 0.5, 2.4, 4.4, 23.3, 3, 4);
  for (const z of [18.7, 21.5]) {
    V('der', z - 0.5, z + 0.5, 2.4, 4.4, 28.2, 3, 4);
    V('izq', z - 0.5, z + 0.5, 2.4, 4.4, 22.8, 3, 4);
  }
}
