export const medidas = { ancho: 8.5, fondo: 28, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.45;
  const NAR = 0xc9793a, NAR2 = 0xc4622c, CREMA = 0xe3d6b4, BLANCO = 0xe9e7e4;
  const GRIS = 0x9b8f7c, NEGRO = 0x1c1c1e, COBRE = 0x9c6b48, VID = 0x687177;
  const ZS = 2.6; // upper storey setback

  // prism from four front points [x,y], between depths z0 (front) and z1
  const prisma = (a, b, c, d, z0, z1, mat, col, atras) => {
    const P = [a, b, c, d];
    const f = P.map(p => [p[0], p[1], z0]);
    const g = P.map(p => [p[0], p[1], z1]);
    cuad(f[0], f[1], f[2], f[3], mat, col);
    if (atras) cuad(g[0], g[1], g[2], g[3], mat, col);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      if (Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]) > 0.005) cuad(f[i], f[j], g[j], g[i], mat, col);
    }
  };
  // thick stroke
  const barra = (x0, y0, x1, y1, w, z0, z1, col, mat) => {
    const L = Math.hypot(x1 - x0, y1 - y0);
    const nx = -(y1 - y0) / L * w / 2, ny = (x1 - x0) / L * w / 2;
    prisma([x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny], z0, z1, mat || 'liso', col);
  };

  // wall with arched openings
  const N = 12;
  const muroArcos = (xa, xb, yb, yt, z0, z1, col, arcos) => {
    let prev = xa;
    arcos.forEach(o => {
      caja(prev, o.a, yb, yt, z0, z1, 'liso', col);
      prev = o.b;
      if (o.y0 > yb) caja(o.a, o.b, yb, o.y0, z0, z1, 'liso', col);
      const cx = (o.a + o.b) / 2, r = (o.b - o.a) / 2, ys = o.top - r;
      const t = o.t || 0.12, zt = z0 - 0.05, zg = z1 - 0.05;
      const mat = o.puerta ? 'liso' : 'vidrio', cv = o.col || VID;
      pano('frente', o.a, o.b, o.y0, ys, zg, mat, cv);
      caja(o.a - t, o.a, o.y0, ys, zt, z0 + 0.02, 'liso', CREMA);
      caja(o.b, o.b + t, o.y0, ys, zt, z0 + 0.02, 'liso', CREMA);
      cuad([o.a, o.y0, zt], [o.a, ys, zt], [o.a, ys, zg], [o.a, o.y0, zg], 'liso', CREMA);
      cuad([o.b, o.y0, zt], [o.b, ys, zt], [o.b, ys, zg], [o.b, o.y0, zg], 'liso', CREMA);
      if (o.y0 > yb) caja(o.a - t, o.b + t, o.y0 - 0.1, o.y0, zt, zg, 'liso', CREMA);
      for (let i = 0; i < N; i++) {
        const u = Math.PI * (1 - i / N), v = Math.PI * (1 - (i + 1) / N);
        const p = [cx + r * Math.cos(u), ys + r * Math.sin(u)];
        const q = [cx + r * Math.cos(v), ys + r * Math.sin(v)];
        const P = [cx + (r + t) * Math.cos(u), ys + (r + t) * Math.sin(u)];
        const Q = [cx + (r + t) * Math.cos(v), ys + (r + t) * Math.sin(v)];
        cuad([p[0], p[1], z0], [q[0], q[1], z0], [q[0], yt, z0], [p[0], yt, z0], 'liso', col);
        cuad([p[0], ys, zg], [q[0], ys, zg], [q[0], q[1], zg], [p[0], p[1], zg], mat, cv);
        cuad([p[0], p[1], zt], [q[0], q[1], zt], [Q[0], Q[1], zt], [P[0], P[1], zt], 'liso', CREMA);
        cuad([P[0], P[1], zt], [Q[0], Q[1], zt], [Q[0], Q[1], z0], [P[0], P[1], z0], 'liso', CREMA);
        cuad([p[0], p[1], zt], [q[0], q[1], zt], [q[0], q[1], zg], [p[0], p[1], zg], 'liso', CREMA);
      }
    });
    caja(prev, xb, yb, yt, z0, z1, 'liso', col);
  };

  // agave emblem, flat on plane z
  const agave = (cx, cy, r, z, col) => {
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.06 + 0.88 * i / 6), L = r * (0.42 + 0.14 * Math.sin(a));
      const c = Math.cos(a), s = Math.sin(a), w = r * 0.07, by = cy - r * 0.2;
      cuad([cx, by, z], [cx + c * L * 0.5 - s * w, by + s * L * 0.5 + c * w, z],
        [cx + c * L, by + s * L, z], [cx + c * L * 0.5 + s * w, by + s * L * 0.5 - c * w, z], 'liso', col);
    }
    const n = 20;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n, m = (a + b) / 2;
      const pt = (ang, k) => [cx + r * k * Math.cos(ang), cy + r * k * Math.sin(ang), z];
      cuad(pt(a, 0.68), pt(b, 0.68), pt(b, 0.73), pt(a, 0.73), 'liso', col);
      cuad(pt(m, 0.75), pt(m + 0.1, 0.84), pt(m, 0.94), pt(m - 0.1, 0.84), 'liso', col);
    }
  };
  const disco = (cx, cy, r, zw) => {
    const n = 20, z = zw - 0.08;
    const pt = (i, zz) => [cx + r * Math.cos(2 * Math.PI * i / n), cy + r * Math.sin(2 * Math.PI * i / n), zz];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], pt(i, z), pt(i + 1, z), pt(i + 2, z), 'liso', BLANCO);
    for (let i = 0; i < n; i++) cuad(pt(i, z), pt(i + 1, z), pt(i + 1, zw), pt(i, zw), 'liso', 0xb5b3b2);
    agave(cx, cy, r, z - 0.012, 0x47464a);
  };

  // raised serif letters
  const trazos = {
    M: [[0.12, 0, 0.12, 1], [0.88, 0, 0.88, 1], [0.12, 0.95, 0.5, 0.2], [0.5, 0.2, 0.88, 0.95], [0, 0.04, 0.28, 0.04], [0.72, 0.04, 1, 0.04]],
    E: [[0.2, 0, 0.2, 1], [0.05, 0.06, 0.9, 0.06], [0.05, 0.94, 0.9, 0.94], [0.2, 0.5, 0.7, 0.5], [0.86, 0, 0.86, 0.25], [0.86, 0.75, 0.86, 1]],
    Z: [[0.08, 0.94, 0.92, 0.94], [0.08, 0.06, 0.92, 0.06], [0.8, 0.94, 0.2, 0.06], [0.12, 0.72, 0.12, 1], [0.88, 0, 0.88, 0.28]],
    C: [[0.14, 0.25, 0.14, 0.75], [0.14, 0.73, 0.36, 0.95], [0.34, 0.94, 0.7, 0.94], [0.68, 0.95, 0.88, 0.72], [0.14, 0.27, 0.36, 0.05], [0.34, 0.06, 0.7, 0.06], [0.68, 0.05, 0.88, 0.28]],
    A: [[0.14, 0, 0.48, 1], [0.52, 1, 0.86, 0], [0.28, 0.34, 0.72, 0.34], [0, 0.04, 0.3, 0.04], [0.7, 0.04, 1, 0.04]],
    L: [[0.25, 0, 0.25, 1], [0.05, 0.06, 0.92, 0.06], [0.08, 0.95, 0.44, 0.95], [0.88, 0, 0.88, 0.3]]
  };
  const letrero = (x0, paso, w, y0, h, zw) => {
    'MEZCAL'.split('').forEach((l, k) => {
      const x = x0 + k * paso;
      trazos[l].forEach((s, i) => barra(x + s[0] * w, y0 + s[1] * h, x + s[2] * w, y0 + s[3] * h,
        i === 0 || (l === 'M' && i === 1) || (l === 'Z' && i === 2) || (l === 'A' && i === 1) ? 0.1 : 0.065,
        zw - 0.09 - i * 0.002, zw, 0xdcdadc));
    });
  };

  // ---------- MASSING ----------
  caja(0, W, 0, 4.2, 0.35, 21.95, 'liso', NAR);
  caja(2.7, W, 4.2, 7.2, ZS + 0.35, 21.95, 'liso', NAR2);
  caja(0, 2.7, 4.2, 12.7, ZS, 14, 'concreto', GRIS);
  caja(0, 5.4, 0, 4.2, 21.95, 27.9, 'concreto', 0xa9a092);
  techo(0, 2.7, 0.35, ZS, 4.21, 'concreto', 0x8d8780);
  techo(2.7, W, ZS + 0.35, 21.95, 7.21, 'concreto', 0x85807a);
  techo(0, 2.7, 14, 21.95, 4.21, 'concreto', 0x85807a);
  techo(0, 5.4, 21.95, 27.9, 4.21, 'concreto', 0x85807a);

  // ---------- GROUND FLOOR ----------
  const bajos = [
    { a: 0.25, b: 1.15, y0: 0, top: 2.85 },
    { a: 1.52, b: 2.72, y0: 0, top: 2.98 },
    { a: 3.1, b: 4.45, y0: 0, top: 3.05, puerta: true, col: 0x2b1e19 },
    { a: 4.83, b: 6.38, y0: 0, top: 3.1 },
    { a: 6.76, b: 8.28, y0: 0, top: 3.1 }
  ];
  muroArcos(0, W, 0, 4.2, 0, 0.35, NAR, bajos);
  // cornice
  caja(0, W, 4.12, 4.2, -0.06, 0.02, 'liso', CREMA);
  caja(0, W, 4.2, 4.29, -0.12, 0.4, 'liso', 0xd5c8a8);
  caja(0, W, 4.29, 4.38, -0.19, 0.4, 'liso', CREMA);

  disco(2.08, 3.63, 0.3, 0);
  letrero(2.55, 0.68, 0.52, 3.33, 0.63, 0);
  disco(7.52, 3.67, 0.4, 0);

  // black emblems on the frosted glass
  agave(0.7, 2.3, 0.3, 0.28, NEGRO);
  agave(2.12, 2.35, 0.38, 0.28, NEGRO);
  agave(5.6, 2.4, 0.45, 0.28, NEGRO);
  agave(7.52, 2.4, 0.45, 0.28, NEGRO);

  // printed entrance door
  agave(3.775, 2.52, 0.3, 0.28, 0xc9a566);
  aviso('frente', 3.3, 4.25, 1.88, 2.14, 0.27, 'MEZCAL', { fondo: 0x2b1e19, tinta: 0xd9b56f });
  aviso('frente', 3.4, 4.15, 1.75, 1.86, 0.27, 'MEXICAN CANTINA', { fondo: 0x2b1e19, tinta: 0xc9a566 });
  pano('frente', 3.6, 3.95, 1.25, 1.6, 0.28, 'liso', 0xe8e6e0);
  rejilla(3.62, 3.93, 1.27, 1.58, 6, 6, (a, b, c, d, i, j) => {
    if ((i * 5 + j * 3 + i * j) % 3 !== 1) pano('frente', a, b, c, d, 0.27, 'liso', NEGRO);
  }, { margenX: 0.004, margenY: 0.004 });
  aviso('frente', 3.3, 4.25, 0.95, 1.14, 0.27, 'HAZ TU RESERVAS', { fondo: 0x2b1e19, tinta: 0xf0ece4 });
  aviso('frente', 3.25, 4.3, 0.4, 0.56, 0.27, 'RESERVAS MEZCAL CANTINA', { fondo: 0x2b1e19, tinta: 0xd8d2c8 });
  caja(3.765, 3.785, 0.03, 0.38, 0.27, 0.31, 'metal', 0x15100e);

  // brick planters, copper railings and planting
  [[0.25, 1.15], [1.52, 2.72], [4.83, 6.38]].forEach((m, k) => {
    const a = m[0], b = m[1];
    caja(a, b, 0, 0.6, -0.12, 0.3, 'ladrillo', 0xa8694c);
    caja(a, b, 0.6, 0.66, -0.15, 0.3, 'ladrillo', 0xb87a5b);
    baranda('frente', a, b, 0.66, 0.24, { alto: 0.8, color: COBRE, cada: 0.17 });
    const n = Math.round((b - a) / 0.09);
    for (let i = 0; i < n; i++) {
      const x = a + 0.1 + (b - a - 0.2) * i / (n - 1);
      const h = 0.3 + 0.22 * Math.abs(Math.sin(i * 2.3 + k)), dx = 0.13 * Math.sin(i * 1.7 + k);
      const xt = Math.min(b - 0.03, Math.max(a + 0.03, x + dx));
      const zt = -0.12 - 0.14 * Math.abs(Math.cos(i * 1.9));
      cuad([x, 0.65, 0.06], [x - 0.06, 0.65 + h * 0.6, 0], [xt, 0.65 + h, zt], [x + 0.06, 0.65 + h * 0.55, -0.02],
        'liso', i % 3 === 0 ? 0x5f7f3a : (i % 3 === 1 ? 0x3f6130 : 0x4d7036));
    }
  });

  // wrought-iron gate in the last arch
  {
    const a = 6.76, b = 8.28, z0 = 0.2, z1 = 0.25;
    caja(a, b, 0, 1.42, z1, 0.3, 'metal', 0x5c5a58);
    caja(a, b, 1.38, 1.45, z0 - 0.02, z1, 'metal', COBRE);
    caja(a, b, 1.18, 1.22, z0, z1, 'metal', COBRE);
    caja(a, b, 0.08, 0.14, z0, z1, 'metal', COBRE);
    [a, 7.5, b - 0.05].forEach(x => caja(x, x + 0.05, 0, 1.38, z0, z1, 'metal', COBRE));
    [7.14, 7.91].forEach(cx => {
      for (let i = 0; i < 10; i++) {
        const u = 2 * Math.PI * i / 10, v = 2 * Math.PI * (i + 1) / 10;
        barra(cx + 0.12 * Math.cos(u), 0.72 + 0.12 * Math.sin(u), cx + 0.12 * Math.cos(v), 0.72 + 0.12 * Math.sin(v), 0.025, z0, z1, COBRE, 'metal');
      }
      [-1, 1].forEach(s => {
        for (let j = 0; j < 3; j++) barra(cx + s * 0.31, 1.18, cx + s * (0.06 + j * 0.09), 0.3 + j * 0.13, 0.02, z0, z1, COBRE, 'metal');
      });
    });
    caja(a, b, 1.45, 1.49, 0.24, 0.3, 'metal', 0x3d3b3a);
  }

  // copper wall sconces
  [1.335, 2.91, 4.64, 6.57].forEach(x => {
    const y = 2.68;
    caja(x - 0.03, x + 0.03, y - 0.22, y + 0.02, -0.04, 0, 'metal', COBRE);
    caja(x - 0.02, x + 0.02, y - 0.12, y - 0.07, -0.15, 0, 'metal', COBRE);
    caja(x - 0.015, x + 0.015, y - 0.1, y + 0.02, -0.165, -0.135, 'metal', COBRE);
    const q = (r, yy) => [[x - r, yy, -0.15 - r], [x + r, yy, -0.15 - r], [x + r, yy, -0.15 + r], [x - r, yy, -0.15 + r]];
    const lo = q(0.11, y), hi = q(0.06, y + 0.24);
    for (let i = 0; i < 4; i++) cuad(lo[i], lo[(i + 1) % 4], hi[(i + 1) % 4], hi[i], 'liso', 0xa8764f);
    cuad(hi[0], hi[1], hi[2], hi[3], 'liso', 0xa8764f);
    cuad(lo[0], lo[1], lo[2], lo[3], 'liso', 0xe0b887);
  });

  // ---------- UPPER ORANGE FACADE (set back) ----------
  const altos = [
    { a: 3.0, b: 3.88, y0: 5.0, top: 6.85, t: 0.07, col: 0x59626a },
    { a: 4.14, b: 5.04, y0: 5.0, top: 6.92, t: 0.07, col: 0x59626a },
    { a: 5.3, b: 6.48, y0: 5.0, top: 7.0, t: 0.07, col: 0x4d565d },
    { a: 6.74, b: 8.3, y0: 5.0, top: 7.05, t: 0.07, col: 0x59626a }
  ];
  muroArcos(2.7, W, 4.2, 7.2, ZS, ZS + 0.35, NAR2, altos);
  altos.forEach((o, k) => {
    const z = ZS + 0.27;
    if (k > 1) caja((o.a + o.b) / 2 - 0.015, (o.a + o.b) / 2 + 0.015, 5.0, o.top - 0.02, z, z + 0.03, 'metal', 0x3a3d40);
    caja(o.a, o.b, 5.5, 5.53, z, z + 0.03, 'metal', 0x8d9092);
  });

  // stepped and curved parapet
  const z0 = ZS, z1 = ZS + 0.35;
  const HT = 8.95, HB = 8.18;
  for (let i = 0; i < 6; i++) {
    const xa = 2.7 + 0.1 * i, xb = xa + 0.1;
    const f = t => 7.7 + 0.55 * (1 - Math.sqrt(Math.max(0, 1 - t * t)));
    prisma([xa, 7.2], [xb, 7.2], [xb, f((i + 1) / 6)], [xa, f(i / 6)], z0, z1, 'liso', NAR2, true);
  }
  caja(3.3, 4.45, 7.2, 8.25, z0, z1, 'liso', NAR2);
  caja(4.45, W, 7.2, HB, z0, z1, 'liso', NAR2);
  const hc = 6.65, hr = 1.25;
  caja(4.45, hc - hr, HB, HT, z0, z1, 'liso', NAR2);
  caja(hc + hr, W, HB, HT, z0, z1, 'liso', NAR2);
  for (let i = 0; i < 14; i++) {
    const u = Math.PI * (1 - i / 14), v = Math.PI * (1 - (i + 1) / 14);
    const xa = hc + hr * Math.cos(u), xb = hc + hr * Math.cos(v);
    prisma([xa, HB + 0.44 * Math.sin(u)], [xb, HB + 0.44 * Math.sin(v)], [xb, HT], [xa, HT], z0, z1, 'liso', NAR2, true);
  }
  // free-standing crowning arch
  for (let i = 0; i < 16; i++) {
    const u = Math.PI * (1 - i / 16), v = Math.PI * (1 - (i + 1) / 16);
    const e = (a, r, h) => [hc + r * Math.cos(a), HT - 0.02 + h * Math.sin(a)];
    prisma(e(u, 0.94, 0.74), e(v, 0.94, 0.74), e(v, 1.1, 0.92), e(u, 1.1, 0.92), z0, z1, 'liso', NAR2, true);
  }
  // side parapets of the orange block
  caja(W - 0.18, W, 7.2, 7.6, z1, 21.95, 'liso', NAR2);
  caja(2.7, W, 7.2, 7.6, 21.77, 21.95, 'liso', NAR2);
  caja(2.7, 2.88, 7.2, 7.6, 14, 21.77, 'liso', NAR2);

  disco(3.68, 7.68, 0.33, ZS);
  letrero(4.2, 0.71, 0.5, 7.36, 0.65, ZS);

  // black lanterns between the upper windows
  [2.83, 4.01, 5.17, 6.61].forEach(x => {
    caja(x - 0.02, x + 0.02, 6.2, 6.45, ZS - 0.05, ZS, 'metal', NEGRO);
    caja(x - 0.055, x + 0.055, 6.2, 6.38, ZS - 0.16, ZS - 0.05, 'metal', 0x2b2725);
    caja(x - 0.07, x + 0.07, 6.38, 6.42, ZS - 0.175, ZS - 0.04, 'metal', NEGRO);
  });
  // small bell-shaped spotlights on the parapet
  [[3.5, 8.25], [4.65, HT], [5.3, HT], [8.1, HT]].forEach(p => {
    caja(p[0] - 0.02, p[0] + 0.02, p[1], p[1] + 0.2, ZS + 0.1, ZS + 0.14, 'metal', 0x4b3a30);
    caja(p[0] - 0.07, p[0] + 0.07, p[1] + 0.05, p[1] + 0.14, ZS + 0.02, ZS + 0.16, 'metal', 0x6a4a38);
  });

  // ---------- GREY BLOCK BEHIND THE LEFT BAY ----------
  caja(1.02, 1.22, 4.2, 12.7, ZS - 0.1, ZS, 'concreto', 0xb0a48f);
  caja(2.58, 2.7, 4.2, 12.7, ZS - 0.1, ZS, 'concreto', 0xb0a48f);
  for (let k = 0; k < 4; k++) {
    const y = 4.75 + k * 2.15;
    ventana('frente', 1.32, 2.5, y, y + 1.2, ZS, { vidrio: 0x7d8a92, marco: 0xd9d7cf, grosor: 0.05, nx: 2, ny: 1 });
    ventana('frente', 0.1, 0.92, y, y + 1.2, ZS, { vidrio: 0x7d8a92, marco: 0xd9d7cf, grosor: 0.05, nx: 2, ny: 1 });
    caja(1.22, 2.58, y - 0.12, y - 0.03, ZS - 0.09, ZS, 'concreto', 0x81766a);
    caja(0, 1.02, y - 0.12, y - 0.03, ZS - 0.09, ZS, 'concreto', 0x81766a);
    ventana('fondo', 0.7, 2.0, y, y + 1.2, 14, { vidrio: 0x7d8a92, marco: 0xc9c7bf, nx: 2 });
  }
  // weathered party wall and rooftop
  pano('der', 4.5, 9.5, 9.2, 12.4, 2.715, 'concreto', 0x8a8378);
  pano('der', 10.2, 13.4, 8.3, 11.6, 2.715, 'concreto', 0x91897c);
  caja(0, 2.7, 12.7, 12.95, ZS - 0.12, ZS + 0.1, 'concreto', 0x8b8172);
  caja(0, 0.15, 12.7, 12.95, ZS + 0.1, 14, 'concreto', 0x8b8172);
  caja(2.55, 2.7, 12.7, 12.95, ZS + 0.1, 14, 'concreto', 0x8b8172);
  caja(0.15, 2.55, 12.7, 12.95, 13.85, 14, 'concreto', 0x8b8172);
  techo(0.15, 2.55, ZS + 0.1, 13.85, 12.71, 'concreto', 0x7f7a73);
  caja(0.4, 2.5, 12.7, 13.2, 7, 11.8, 'concreto', 0x8f8779);
  [7.9, 9.4, 10.9].forEach(zc => {
    const n = 10, r = 0.55, cx = 1.5;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const p = (g, k, y) => [cx + r * k * Math.cos(g), y, zc + r * k * Math.sin(g)];
      cuad(p(a, 0.9, 13.2), p(b, 0.9, 13.2), p(b, 1, 13.95), p(a, 1, 13.95), 'liso', 0x3b3d40);
      cuad(p(a, 1, 13.95), p(b, 1, 13.95), p(b, 0.25, 14.15), p(a, 0.25, 14.15), 'liso', 0x4a4c4f);
    }
    techo(cx - 0.12, cx + 0.12, zc - 0.12, zc + 0.12, 14.14, 'liso', 0x4a4c4f);
  });

  // ---------- INFERRED BACK ----------
  ventana('fondo', 0.6, 2.0, 1.1, 2.4, 27.9, { vidrio: 0x6f7b82, marco: 0xd0cdc4, nx: 2, saliente: 0.05 });
  ventana('fondo', 3.6, 4.9, 1.1, 2.4, 27.9, { vidrio: 0x6f7b82, marco: 0xd0cdc4, nx: 2, saliente: 0.05 });
  caja(2.4, 3.3, 0, 2.15, 27.88, 27.95, 'metal', 0x5a5550);
  rejilla(3.1, 8.2, 4.9, 6.7, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 21.95, { vidrio: 0x6f7b82, marco: 0xd0cdc4, nx: 2, saliente: 0.04 });
  }, { margenX: 0.25, margenY: 0.2 });
  caja(0, 5.4, 4.2, 4.5, 27.75, 27.9, 'concreto', 0x9b9284);
  caja(0, 0.15, 4.2, 4.5, 14, 27.75, 'concreto', 0x9b9284);
  caja(5.25, 5.4, 4.2, 4.5, 21.95, 27.75, 'concreto', 0x9b9284);
}
