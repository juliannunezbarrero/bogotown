export const medidas = { ancho: 17.7, fondo: 7.9, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdedfde, BL2 = 0xcfd0cf, AZ = 0x263f86, AM = 0xe6d655, NAVY = 0x25285c;
  const MARCO = 0x4a4744, OSC = 0x2b3033, CORT = 0x5b5048, VID = 0x3a4147, BLANCO = 0xf0f0ee;
  const XR = 16.5, ZB = 7.8;
  // Oblique main facade: z of the wall at x; d > 0 projects to the street
  const zf = x => x * 0.6 / 16.7;
  const P = (x, y, d) => [x, y, zf(x) - d];
  const q = (a, b, y0, y1, d, mat, col) => cuad(P(a, y0, d), P(b, y0, d), P(b, y1, d), P(a, y1, d), mat, col);

  // ---------- Massing ----------
  caja(0.8, 16.3, 0, 3.0, 1.0, ZB, 'liso', BL2);
  caja(0.8, XR, 3.0, 11.9, 1.0, ZB, 'liso', BL);
  // oblique left party wall
  cuad([0, 0, 0], [0.79, 0, ZB], [0.79, 12.6, ZB], [0, 12.6, 0], 'concreto', 0xc9c8c4);
  // right corner closures
  pano('der', zf(16.3) + 0.15, 1.0, 0, 3.0, 16.3, 'liso', BL2);
  pano('der', zf(XR), 1.0, 3.0, 12.6, XR, 'liso', BL);
  // terrace deck
  cuad([0, 11.92, 0], [XR, 11.92, zf(XR)], [XR, 11.92, ZB], [0.8, 11.92, ZB], 'concreto', 0x9a9893);

  // ---------- Front wall with real openings ----------
  function muro(x0, x1, yb, yt, d, cols, rec, col) {
    let x = x0;
    for (const [a, b, hs] of cols) {
      if (a > x) q(x, a, yb, yt, d, 'liso', col);
      let y = yb;
      for (const [h0, h1] of hs) {
        if (h0 > y) q(a, b, y, h0, d, 'liso', col);
        const e = d - rec;
        cuad(P(a, h0, d), P(a, h1, d), P(a, h1, e), P(a, h0, e), 'liso', BL2);
        cuad(P(b, h0, d), P(b, h1, d), P(b, h1, e), P(b, h0, e), 'liso', BL2);
        cuad(P(a, h0, d), P(b, h0, d), P(b, h0, e), P(a, h0, e), 'liso', BL2);
        cuad(P(a, h1, d), P(b, h1, d), P(b, h1, e), P(a, h1, e), 'liso', BL2);
        y = h1;
      }
      if (y < yt) q(a, b, y, yt, d, 'liso', col);
      x = b;
    }
    if (x < x1) q(x, x1, yb, yt, d, 'liso', col);
  }
  // glass with frame and mullions following the oblique plane
  function vent(a, b, y0, y1, d, xs, ys, vid, mar, g) {
    q(a, b, y0, y1, d, 'vidrio', vid);
    const f = d + 0.04;
    q(a, b, y0, y0 + g, f, 'metal', mar);
    q(a, b, y1 - g, y1, f, 'metal', mar);
    q(a, a + g, y0, y1, f, 'metal', mar);
    q(b - g, b, y0, y1, f, 'metal', mar);
    for (const x of xs) q(x - g / 2, x + g / 2, y0, y1, f, 'metal', mar);
    for (const y of ys) q(a, b, y - g / 2, y + g / 2, f, 'metal', mar);
  }

  const pisos = [0, 2.7, 5.4];
  const filas = (y0, y1) => pisos.map(k => [y0 + k, y1 + k]);
  muro(0, XR, 3.0, 12.6, 0, [
    [0.15, 1.1, filas(4.75, 6.2)],
    [2.5, 4.9, filas(4.6, 6.25)],
    [6.0, 6.42, filas(4.85, 6.25)],
    [8.0, 11.3, [[4.5, 11.5]]],
    [12.4, 12.85, filas(4.85, 6.25)],
    [15.35, 16.4, filas(4.8, 6.25)]
  ], 0.15, BL);
  // soffit of the overhanging upper floors
  cuad(P(0, 3, 0), P(XR, 3, 0), P(XR, 3, -0.45), P(0, 3, -0.45), 'liso', BL2);
  for (const k of pisos) {
    vent(0.15, 1.1, 4.75 + k, 6.2 + k, -0.15, [0.62], [], VID, MARCO, 0.05);
    vent(2.5, 4.9, 4.6 + k, 6.25 + k, -0.15, [2.95, 4.55], [], k === 0 ? 0x514740 : 0x474a4c, MARCO, 0.06);
    q(2.5, 2.95, 5.7 + k, 5.75 + k, -0.105, 'metal', MARCO);
    q(4.55, 4.9, 5.7 + k, 5.75 + k, -0.105, 'metal', MARCO);
    vent(6.0, 6.42, 4.85 + k, 6.25 + k, -0.15, [], [], VID, MARCO, 0.05);
    vent(12.4, 12.85, 4.85 + k, 6.25 + k, -0.15, [], [], k === 0 ? VID : CORT, MARCO, 0.05);
    vent(15.35, 16.4, 4.8 + k, 6.25 + k, -0.15, [], [], CORT, MARCO, 0.06);
    // thin projecting sills / lintel at the corner windows
    caja(15.3, XR, 4.72 + k, 4.79 + k, 0.47, 0.75, 'liso', 0xb9b8b4);
    caja(15.3, XR, 6.26 + k, 6.33 + k, 0.47, 0.75, 'liso', 0x8f8c87);
    caja(12.35, 12.9, 4.79 + k, 4.84 + k, 0.38, 0.6, 'liso', 0xa9a7a2);
    caja(5.95, 6.47, 4.79 + k, 4.84 + k, 0.15, 0.35, 'liso', 0xa9a7a2);
  }

  // ---------- Large curtain window ----------
  const cx = [8.0, 8.8, 10.3, 11.3];
  const cy = [4.5, 5.7, 6.3, 7.3, 8.5, 9.0, 9.8, 10.9, 11.5];
  const tonos = [
    [0x34363a, 0x453f3b, 0x596168], [0x4a4a4a, 0x453f3b, 0x3b3633], [0x2e3135, 0x33363a, 0x33353a],
    [CORT, 0x6b5f56, CORT], [CORT, 0x6b5f56, CORT], [0x2d3440, 0x62584f, 0x54493f],
    [0x5f7d92, 0x2d343f, 0x2b3038], [0x34404d, 0x5b7690, 0x3a4450]
  ];
  for (let j = 0; j < 8; j++) for (let i = 0; i < 3; i++)
    q(cx[i], cx[i + 1], cy[j], cy[j + 1], -0.15, 'vidrio', tonos[j][i]);
  for (const x of cx) {
    const a = Math.max(8, x - 0.04), b = Math.min(11.3, x + 0.04);
    q(a, b, 4.5, 11.5, -0.09, 'metal', MARCO);
  }
  for (const y of cy) q(8, 11.3, Math.max(4.5, y - 0.035), Math.min(11.5, y + 0.035), -0.1, 'metal', MARCO);
  q(9.55, 9.59, 4.5, 5.7, -0.1, 'metal', MARCO);
  // white aluminium window at lower right, pale frame at upper left
  vent(10.34, 11.27, 4.52, 5.72, -0.11, [10.46], [], 0x6b747b, BLANCO, 0.06);
  vent(8.03, 8.78, 9.84, 11.47, -0.12, [], [10.9], 0x5f7d92, 0xc9cccd, 0.045);
  caja(7.95, 11.35, 4.42, 4.49, 0.22, 0.45, 'liso', 0x9b9994);

  // ---------- Ground floor, main street ----------
  const G = -0.15, GV = -0.35;
  muro(0, 16.3, 0, 3.0, G, [
    [0.3, 1.8, [[0, 2.6]]],
    [2.9, 6.6, [[0, 2.8]]],
    [7.4, 8.9, [[0, 2.85]]],
    [9.2, 12.2, [[0.08, 2.65]]],
    [12.7, 15.85, [[0.15, 2.65]]]
  ], 0.2, BL2);
  function reja(a, b, y0, y1, n, col, fondo) {
    q(a, b, y0, y1, GV, 'metal', fondo);
    const w = (b - a) / n;
    for (let i = 0; i <= n; i++) {
      const x = Math.min(b - 0.045, a + i * w);
      q(x, x + 0.045, y0, y1, GV + 0.05, 'metal', col);
    }
    for (const t of [0, 0.35, 0.68, 0.97]) {
      const y = y0 + (y1 - y0) * t;
      q(a, b, y, y + 0.07, GV + 0.06, 'metal', col);
    }
  }
  reja(0.3, 1.8, 0, 2.6, 10, 0xc2c5c5, 0x6d7274);
  reja(7.4, 8.15, 0, 2.85, 6, 0xe4e4e1, 0x4a4b4b);
  reja(8.15, 8.9, 0, 2.85, 6, 0xe4e4e1, 0x5a5b5b);
  q(7.4, 8.15, 0, 0.75, GV + 0.07, 'metal', 0xd9d9d6);
  q(8.15, 8.9, 0, 0.75, GV + 0.07, 'metal', 0xd9d9d6);
  // La Cava del Libro: dark shutters with advertising boards
  reja(2.9, 6.6, 0, 2.8, 22, 0x34302f, 0x1d1b1c);
  const colP = [0x3c7fa8, 0xb9a26a, 0xd8d6cf, 0xa3473c, 0x5c7f9c, 0xc9c3b4];
  for (const a of [2.95, 5.45]) {
    q(a, a + 1.1, 0.1, 2.7, GV + 0.08, 'liso', 0x171516);
    rejilla(a + 0.08, a + 1.02, 0.2, 1.95, 3, 5, (u0, u1, v0, v1, i, j) =>
      q(u0, u1, v0, v1, GV + 0.1, 'liso', colP[(i * 2 + j) % 6]), {margenX: 0.04, margenY: 0.05});
    aviso('frente', a + 0.05, a + 1.05, 2.1, 2.6, zf(a) - GV - 0.12, 'La Cava del Libro', {fondo: 0x171516, tinta: 0xf2f2f2});
  }
  // Entrance: glass front plus the white panel listing the courses
  vent(9.2, 12.2, 0.08, 2.65, GV, [9.95, 10.85, 11.5], [], OSC, 0xc9cccc, 0.06);
  q(9.25, 9.9, 0.1, 2.6, GV + 0.07, 'liso', 0xe6e6e4);
  const cursos = ['Pre-ICFES Saber 11', 'Pre-Universitario', 'Pre-Posgrado', 'Pre-Médico', 'Pre-Ingeniería'];
  cursos.forEach((t, i) => aviso('frente', 9.3, 9.86, 2.02 - i * 0.3, 2.2 - i * 0.3, zf(9.3) - GV - 0.1, t, {fondo: 0xd2d3d4, tinta: NAVY}));
  aviso('frente', 10.05, 12.1, 2.0, 2.45, zf(10.05) - GV - 0.06, 'Pre-Universitario', {fondo: OSC, tinta: 0xe8e8e8});
  for (const x of [10.35, 11.05, 11.75]) q(x, x + 0.17, 1.45, 1.75, GV + 0.06, 'liso', 0xdfe6ee);
  q(11.36, 11.4, 1.0, 1.5, GV + 0.08, 'metal', 0xd5d7d8);
  // Right shop window
  vent(12.7, 15.85, 0.15, 2.65, GV, [14.25], [], OSC, 0xd6d8d8, 0.06);
  q(12.7, 15.85, 2.45, 2.65, GV + 0.12, 'metal', 0xc4c6c6);
  aviso('frente', 13.3, 15.4, 1.98, 2.36, zf(13.3) - GV - 0.06, 'Pre-Universitario', {fondo: OSC, tinta: 0xf4f4f4});
  aviso('frente', 13.1, 15.5, 1.3, 1.78, zf(13.1) - GV - 0.06, 'Llámanos. (601) 323 10 10', {fondo: OSC, tinta: 0xf4f4f4});
  aviso('frente', 12.8, 15.75, 0.76, 1.14, zf(12.8) - GV - 0.06, 'MATRÍCULAS EN LÍNEA', {fondo: OSC, tinta: 0xffffff});
  aviso('frente', 13.15, 15.6, 0.28, 0.7, zf(13.15) - GV - 0.06, '350 28 80000', {fondo: OSC, tinta: 0xffffff});
  q(12.82, 13.1, 0.34, 0.64, GV + 0.07, 'liso', 0x3fa535);
  // small green plate above the entrance
  q(10.6, 10.9, 2.74, 2.86, G + 0.02, 'liso', 0x2d6a48);

  // ---------- Generic helpers for logos, on 'frente' or 'der' ----------
  const punto = (cara, p) => cara === 'frente' ? (u, v, d) => [u, v, p - d] : (u, v, d) => [p + d, v, u];
  function logoU(pt, u, v, r, g, col) {
    const n = 10, ri = r - g;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (1 + i / n), b = Math.PI * (1 + (i + 1) / n);
      cuad(pt(u + r * Math.cos(a), v + r * Math.sin(a), 0.02), pt(u + r * Math.cos(b), v + r * Math.sin(b), 0.02),
        pt(u + ri * Math.cos(b), v + ri * Math.sin(b), 0.02), pt(u + ri * Math.cos(a), v + ri * Math.sin(a), 0.02), 'liso', col);
    }
    cuad(pt(u - r, v, 0.02), pt(u - ri, v, 0.02), pt(u - ri, v + r * 0.75, 0.02), pt(u - r, v + r * 0.75, 0.02), 'liso', col);
    cuad(pt(u + ri, v, 0.02), pt(u + r, v, 0.02), pt(u + r, v + r * 0.3, 0.02), pt(u + ri, v + r * 0.3, 0.02), 'liso', col);
    cuad(pt(u + ri, v + r * 0.5, 0.02), pt(u + r, v + r * 0.5, 0.02), pt(u + r, v + r * 0.78, 0.02), pt(u + ri, v + r * 0.78, 0.02), 'liso', col);
  }
  function banner(cara, a, b, y0, y1, medico) {
    let p;
    if (cara === 'frente') {
      p = zf(a) - 0.05;
      caja(a, b, y0, y1, p, zf(b) + 0.03, 'liso', AZ);
    } else {
      p = XR + 0.05;
      caja(XR - 0.02, p, y0, y1, a, b, 'liso', AZ);
    }
    const pt = punto(cara, p), w = b - a, m = (a + b) / 2, s = cara === 'frente' ? -1 : 1;
    // yellow base ending in a point
    cuad(pt(a, y0, 0.01), pt(b, y0, 0.01), pt(b, y0 + w * 0.6, 0.01), pt(a, y0 + w * 0.6, 0.01), 'liso', AM);
    cuad(pt(a, y0 + w * 0.6, 0.01), pt(b, y0 + w * 0.6, 0.01), pt(m + w * 0.1, y0 + w * 1.02, 0.01), pt(m - w * 0.1, y0 + w * 1.02, 0.01), 'liso', AM);
    // QR code
    const qy = y0 + w * 0.69, R = w * 0.27;
    cuad(pt(m - R, qy, 0.02), pt(m, qy - R, 0.02), pt(m + R, qy, 0.02), pt(m, qy + R, 0.02), 'liso', 0xe2e2de);
    const c = R * 0.21;
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
      if ((i * i + 2 * j * j + i * j) % 3 === 1) continue;
      const u = m + (i - j) * c * 0.8, v = qy + (i + j) * c * 0.8, e = c * 0.7;
      cuad(pt(u - e, v, 0.03), pt(u, v - e, 0.03), pt(u + e, v, 0.03), pt(u, v + e, 0.03), 'liso', 0x55575a);
    }
    const pa = p + s * 0.025;
    aviso(cara, a + w * 0.12, b - w * 0.06, y0 + w * 0.24, y0 + w * 0.37, pa, '350 28 80000', {fondo: AM, tinta: NAVY});
    aviso(cara, a + w * 0.12, b - w * 0.06, y0 + w * 0.07, y0 + w * 0.2, pa, '(601) 323 10 10', {fondo: AM, tinta: NAVY});
    aviso(cara, a + w * 0.06, b - w * 0.06, y0 + w * 1.28, y0 + w * 1.5, pa, 'UNIVÉRSATE', {fondo: AZ, tinta: 0xffffff});
    aviso(cara, a + w * 0.2, b - w * 0.2, y0 + w * 1.1, y0 + w * 1.2, pa, 'UNIVERSATE.CO', {fondo: AZ, tinta: AM});
    logoU(pt, m, y0 + w * 1.82, w * 0.2, w * 0.075, 0xffffff);
    aviso(cara, a + w * 0.15, b - w * 0.15, y0 + w * 2.14, y0 + w * 2.32, pa, '¡MATRÍCULAS ABIERTAS!', {fondo: AZ, tinta: AM});
    if (medico) {
      aviso(cara, a + w * 0.08, b - w * 0.08, y0 + w * 2.7, y0 + w * 2.95, pa, 'Pre-Médico', {fondo: AZ, tinta: 0xffffff});
      const t = y0 + w * 3.7;
      cuad(pt(a, t, 0.01), pt(b, t, 0.01), pt(b, y1, 0.01), pt(a, y1, 0.01), 'liso', 0x8fbccb);
      cuad(pt(m - w * 0.08, t - w * 0.4, 0.01), pt(m + w * 0.08, t - w * 0.4, 0.01), pt(b, t, 0.01), pt(a, t, 0.01), 'liso', 0x76a9bf);
    } else {
      const ts = ['Pre-Ingeniería', 'Pre-Médico', 'Pre-ICFES Saber 11', 'Pre-Universitario'];
      const h = (y1 - y0 - w * 2.4) / 4;
      ts.forEach((t, i) => aviso(cara, a + w * 0.08, b - w * 0.08, y0 + w * 2.4 + h * (i + 0.25), y0 + w * 2.4 + h * (i + 0.75), pa, t, {fondo: AZ, tinta: 0xffffff}));
    }
  }
  banner('frente', 6.65, 7.7, 6.6, 12.0, true);
  banner('frente', 13.3, 14.95, 6.65, 12.1, false);
  banner('der', 3.25, 4.75, 6.6, 11.7, false);

  // ---------- Sign band, main street ----------
  function letrero(a, b, y0, y1, t, fondo, tinta) {
    const p = zf(a) - 0.02;
    caja(a, b, y0, y1, p, zf(b) + 0.03, 'liso', fondo);
    aviso('frente', a, b, y0, y1, p - 0.01, t, {fondo, tinta});
  }
  letrero(1.3, 5.0, 3.05, 4.25, 'La Cava del Libro', 0x232122, 0xf2f2f2);
  logoU(punto('frente', zf(7.3) - 0.01), 7.6, 3.65, 0.3, 0.12, NAVY);
  letrero(8.0, 9.55, 3.6, 4.02, 'UNIVÉRSATE', BL, NAVY);
  letrero(8.0, 9.55, 3.38, 3.52, 'NUESTRO MEJOR RESULTADO ERES TÚ', BL, NAVY);
  q(9.67, 9.7, 3.3, 4.2, 0.02, 'liso', NAVY);
  letrero(9.8, 11.25, 3.55, 4.1, '38 AÑOS', BL, NAVY);
  q(9.8, 11.2, 3.47, 3.5, 0.02, 'liso', 0xd0a145);
  letrero(10.3, 11.25, 3.25, 3.42, 'DESDE 1984', BL, NAVY);
  letrero(11.5, 12.45, 3.75, 3.95, '¡LLAMA YA!', BL, 0xd99a2b);
  letrero(11.45, 13.35, 3.3, 3.68, '(601) 323 10 10', BL, NAVY);
  // round seal "El Original"
  function disco(u, v, r, d, col) {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = -1.5 + 3 * i / n, b = -1.5 + 3 * (i + 1) / n;
      cuad(P(u - r * Math.cos(a), v + r * Math.sin(a), d), P(u + r * Math.cos(a), v + r * Math.sin(a), d),
        P(u + r * Math.cos(b), v + r * Math.sin(b), d), P(u - r * Math.cos(b), v + r * Math.sin(b), d), 'liso', col);
    }
  }
  disco(14.3, 3.68, 0.56, 0.02, 0x3a3340);
  disco(14.3, 3.68, 0.53, 0.03, 0xe0a850);
  disco(14.3, 3.68, 0.38, 0.04, 0xeab965);
  letrero(13.66, 14.94, 3.53, 3.83, 'EL ORIGINAL', NAVY, 0xf4e6c0);

  // ---------- Right side facade ----------
  for (const k of pisos) {
    const v = k === 2.7 ? CORT : 0x555b5f;
    ventana('der', 0.95, 3.05, 4.8 + k, 6.1 + k, XR, {vidrio: v, marco: 0x77736e, nx: 3, ny: 1, grosor: 0.05});
    ventana('der', 4.95, 7.0, 4.8 + k, 6.1 + k, XR, {vidrio: k === 5.4 ? 0x555b5f : CORT, marco: 0x77736e, nx: 3, ny: 1, grosor: 0.05});
    caja(XR - 0.02, XR + 0.08, 4.72 + k, 4.79 + k, 0.9, 3.1, 'liso', 0xb9b8b4);
    caja(XR - 0.02, XR + 0.08, 4.72 + k, 4.79 + k, 4.9, 7.05, 'liso', 0xb9b8b4);
  }
  logoU(punto('der', XR), 4.0, 5.35, 0.5, 0.2, NAVY);
  const sd = (a, b, y0, y1, t) => aviso('der', a, b, y0, y1, XR + 0.02, t, {fondo: BL, tinta: NAVY});
  sd(2.9, 5.1, 3.9, 4.35, 'UNIVÉRSATE');
  sd(3.2, 4.8, 3.2, 3.7, '38 AÑOS');
  sd(0.9, 2.5, 4.0, 4.25, 'Pre-Universitario');
  sd(0.9, 2.5, 3.3, 3.55, 'Pre-ICFES Saber 11');
  sd(5.7, 7.2, 4.0, 4.25, 'Pre-Médico');
  sd(5.7, 7.2, 3.3, 3.55, 'Pre-Ingeniería');
  // ground floor of the side
  ventana('der', 1.05, 3.2, 0.25, 2.65, 16.3, {vidrio: OSC, marco: 0xd0d2d2, nx: 2, ny: 1});
  aviso('der', 1.2, 3.05, 2.05, 2.45, 16.38, 'Pre-Universitario', {fondo: OSC, tinta: 0xf4f4f4});
  aviso('der', 1.2, 3.05, 1.1, 1.45, 16.38, '(601) 323 10 10', {fondo: OSC, tinta: 0xf4f4f4});
  ventana('der', 4.2, 6.5, 0.05, 2.65, 16.3, {vidrio: 0x25282a, marco: 0xb5b7b7, nx: 2, ny: 1});
  pano('der', 3.4, 4.1, 0.05, 2.5, 16.32, 'metal', 0x9a9d9d);
  for (let i = 0; i <= 6; i++) caja(16.3, 16.37, 0, 2.5, 3.4 + i * 0.11, 3.44 + i * 0.11, 'metal', 0xeeeeec);
  // small lamp over the sign
  caja(XR - 0.02, 16.68, 6.35, 6.43, 3.93, 4.07, 'metal', 0x3b3b3b);
  // low fenced strip beside the building
  caja(16.25, 17.7, 0, 0.08, 4.4, ZB, 'concreto', 0xa3a19b);
  cuad([16.3, 0, 7.7], [17.65, 0, 7.7], [17.65, 1.3, 7.7], [16.3, 3.0, 7.7], 'liso', BL);
  baranda('frente', 16.35, 17.65, 0.08, 4.5, {alto: 2.1, color: 0xeeeeec, cada: 0.14});
  baranda('der', 4.5, 7.7, 0.08, 17.62, {alto: 2.1, color: 0xeeeeec, cada: 0.16});

  // ---------- Terrace, top floor and roof ----------
  // front parapet thickness
  cuad(P(0, 12.6, 0), P(XR, 12.6, 0), P(XR, 12.6, -0.18), P(0, 12.6, -0.18), 'liso', 0xc4c4c1);
  q(0.02, XR, 11.92, 12.6, -0.18, 'liso', BL2);
  caja(XR - 0.18, XR, 11.9, 12.6, 0.9, 3.6, 'liso', BL);
  // enclosed rear top floor
  caja(0.8, XR, 11.9, 14.15, 3.6, ZB, 'liso', BL);
  techo(0.95, XR - 0.15, 3.75, ZB - 0.15, 14.17, 'concreto', 0x8f8d88);
  ventana('der', 5.1, 7.1, 12.45, 13.7, XR, {vidrio: 0x555b5f, marco: 0x77736e, nx: 3, ny: 1, grosor: 0.05});
  for (let i = 0; i < 5; i++)
    ventana('frente', 1.6 + i * 3, 3.8 + i * 3, 12.1, 13.6, 3.6, {vidrio: VID, marco: 0x8a8782, nx: 3, ny: 1});
  // light canopy over the terrace
  const zc = x => zf(x) - 0.25;
  cuad([0.05, 13.5, zc(0)], [XR, 13.5, zc(XR)], [XR, 14.1, 3.65], [0.42, 14.1, 3.65], 'metal', 0xcfccc2);
  cuad([0.05, 13.35, zc(0)], [XR, 13.35, zc(XR)], [XR, 13.55, zc(XR)], [0.05, 13.55, zc(0)], 'liso', 0xe4e3df);
  for (let i = 0; i <= 8; i++) {
    const x = 0.1 + i * 2.02, z = zf(x) + 0.05;
    caja(x, x + 0.08, 12.55, 13.56, z, z + 0.08, 'metal', 0xd8d8d5);
    // rafters
    cuad([x, 13.4, zc(x)], [x + 0.35 * (1 - i / 8), 14.0, 3.6], [x + 0.35 * (1 - i / 8), 14.1, 3.6], [x, 13.5, zc(x)], 'metal', 0x8d8a83);
  }
  // white fascia over the corner terrace opening
  caja(XR - 0.15, XR, 13.6, 14.15, 0.62, 3.6, 'liso', BL);
  caja(XR - 0.12, XR - 0.02, 12.55, 13.65, 0.68, 0.78, 'metal', 0xe0e0dd);
  // rooftop billboard facing the side street
  caja(16.05, 16.4, 14.1, 15.55, 0.75, 6.0, 'liso', 0xd9d7cd);
  aviso('der', 0.8, 5.95, 14.75, 15.5, 16.42, 'Pre-Universitario', {fondo: AM, tinta: 0x2f5f78});
  aviso('der', 0.8, 5.95, 14.17, 14.75, 16.42, 'UNIVERSATE.CO', {fondo: AM, tinta: NAVY});
  pano('frente', 16.06, 16.39, 14.15, 15.5, 0.74, 'liso', AM);
  // service box on the roof
  caja(3.0, 5.4, 14.1, 15.0, 5.2, 7.3, 'concreto', 0xb5b3ad);

  // ---------- Back facade ----------
  for (const k of pisos) for (const x of [2.6, 6.6, 10.6, 14.0])
    ventana('fondo', x, x + 1.4, 4.9 + k, 6.1 + k, ZB, {vidrio: VID, marco: 0x8a8782, nx: 2, ny: 1});
}
