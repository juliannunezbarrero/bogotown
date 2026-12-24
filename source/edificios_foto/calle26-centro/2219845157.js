export const medidas = { ancho: 13, fondo: 14, alto: 11.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x9a9080, BLANCO = 0xd6d3cb, BEIGE = 0xb9b2a2, NEGRO = 0x17161a;
  const MZ = 0.5, XT = 3.74, XM = 11;

  // ---------- massing ----------
  caja(0, 13, 0, 3.8, 0.34, 3.4, 'concreto', CON);
  caja(0, XT, 3.8, 11, MZ, 3.4, 'concreto', BEIGE);
  caja(XT, XM, 3.8, 9.1, MZ, 3.4, 'concreto', BEIGE);
  caja(XT, 6.75, 9.1, 9.5, MZ, 0.7, 'concreto', 0x6d6790);
  caja(6.75, XM, 9.1, 9.6, MZ, 0.7, 'concreto', 0x6d6790);
  // side parapet falling towards the back
  cuad([XM, 9.1, 0.7], [XM, 9.6, 0.7], [XM, 9.15, 3.4], [XM, 9.1, 3.4], 'concreto', BEIGE);
  cuad([XM - 0.18, 9.1, 0.7], [XM - 0.18, 9.6, 0.7], [XM - 0.18, 9.15, 3.4], [XM - 0.18, 9.1, 3.4], 'concreto', BEIGE);
  cuad([XM - 0.18, 9.6, 0.7], [XM, 9.6, 0.7], [XM, 9.15, 3.4], [XM - 0.18, 9.15, 3.4], 'concreto', CON);
  caja(3.2, 9.8, 0, 9, 3.4, 8, 'concreto', BLANCO);
  caja(0.1, 13, 0, 9.3, 8, 14, 'concreto', BLANCO);
  techo(XT, XM - 0.2, 0.7, 3.4, 9.12, 'concreto', 0x77736c);
  techo(3.2, 9.8, 3.4, 8, 9.02, 'concreto', 0x77736c);
  techo(0.3, 12.8, 8.2, 13.8, 9.32, 'concreto', 0x77736c);
  // back block parapet
  caja(0.1, 13, 9.3, 9.6, 8, 8.18, 'concreto', BLANCO);
  caja(0.1, 13, 9.3, 9.6, 13.82, 14, 'concreto', BLANCO);
  caja(0.1, 0.28, 9.3, 9.6, 8.18, 13.82, 'concreto', BLANCO);
  caja(12.82, 13, 9.3, 9.6, 8.18, 13.82, 'concreto', BLANCO);

  // ---------- windows of the rear parts ----------
  const V = { vidrio: 0x39444a, marco: 0x55585a, nx: 3, ny: 2 };
  for (let s = 0; s < 3; s++) {
    const y = 1.1 + s * 3;
    ventana('frente', 10.3, 12.4, y, y + 1.5, 8, V);
    ventana('frente', 0.6, 2.7, y, y + 1.5, 8, V);
    ventana('der', 4.6, 6.8, y, y + 1.5, 9.8, V);
    ventana('izq', 4.6, 6.8, y, y + 1.5, 3.2, V);
    for (let i = 0; i < 4; i++) ventana('fondo', 0.9 + i * 3.1, 2.9 + i * 3.1, y, y + 1.5, 14, V);
  }
  ventana('der', 1.6, 2.8, 9.7, 10.5, XT, { vidrio: 0x22262a, marco: 0x6d675c, nx: 2 });

  // ---------- tower crown ----------
  caja(0, XT, 10.12, 10.24, 0.36, MZ, 'concreto', 0x77728a);
  caja(0, 0.16, 10.24, 11, 0.4, MZ, 'concreto', 0x8a8578);
  caja(XT - 0.18, XT, 10.24, 11, 0.4, MZ, 'concreto', 0x8a8578);
  pano('frente', 0.16, XT - 0.18, 10.24, 11, 0.485, 'liso', 0x77738a);
  aviso('frente', 0.75, 3.1, 10.32, 10.92, 0.47, 'YONDEZ', { fondo: 0x7d7b80, tinta: 0x57438c });
  caja(0, XT, 11, 11.1, 0.34, 3.4, 'concreto', 0x6a6470);
  for (let i = 0; i < 14; i++)
    caja(0.04 + i * 0.264, 0.2 + i * 0.264, 11.1, 11.2, 0.34, 3.38, 'concreto', 0x625b66);
  caja(XT, 6.75, 9.5, 9.56, 0.42, 0.72, 'concreto', 0x5b5768);
  caja(6.75, XM, 9.6, 9.66, 0.42, 0.72, 'concreto', 0x4d6a6c);

  // ---------- mural background ----------
  const mix = (a, b, t) => {
    t = Math.max(0, Math.min(1, t));
    const f = s => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t);
    return (f(16) << 16) | (f(8) << 8) | f(0);
  };
  const blob = (x, y, cx, cy, rx, ry) => Math.exp(-((x - cx) * (x - cx) / (rx * rx) + (y - cy) * (y - cy) / (ry * ry)));
  const fondoMural = (x, y) => {
    let c = mix(0x43397c, 0x574a91, 0.5 + 0.5 * Math.sin(x * 0.9 + y * 0.7));
    c = mix(c, 0x2b7683, 0.95 * blob(x, y, 8.4, 8.3, 2, 1.1));
    c = mix(c, 0x2a6a88, 0.8 * blob(x, y, 0.7, 8.6, 1.5, 0.8));
    c = mix(c, 0x2a5a80, 0.6 * blob(x, y, 2.8, 9.8, 1.4, 0.7));
    c = mix(c, 0x30618a, 0.6 * blob(x, y, 10.5, 9.2, 1, 1.2));
    return mix(c, 0x2e2a66, 0.5 * blob(x, y, 8, 4, 4, 0.7));
  };
  const zona = (x0, x1, y0, y1, nx, ny) => {
    const dx = (x1 - x0) / nx, dy = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++)
      pano('frente', x0 + i * dx, x0 + (i + 1) * dx, y0 + j * dy, y0 + (j + 1) * dy, 0.49, 'liso',
        fondoMural(x0 + (i + 0.5) * dx, y0 + (j + 0.5) * dy));
  };
  zona(0, XM, 3.9, 9.5, 32, 16);
  zona(0, XT, 9.5, 10.12, 11, 2);
  pano('frente', 6.73, 6.78, 3.9, 9.5, 0.483, 'liso', 0x2f2b57);

  // ---------- mural figures, in photo pixels ----------
  const P = (px, py, n) => [
    Math.max(0, Math.min(XM, (px - 135) * 0.01497)),
    Math.max(3.92, 3.9 + (540 - py) / 61.4),
    0.485 - 0.008 * n
  ];
  const Q = (a, b, c, d, col, n) => cuad(P(a[0], a[1], n), P(b[0], b[1], n), P(c[0], c[1], n), P(d[0], d[1], n), 'liso', col);
  const elipse = (cx, cy, rx, ry, col, n, N) => {
    N = N || 6;
    const w = t => rx * Math.max(0.12, Math.sin(t));
    for (let i = 0; i < N; i++) {
      const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
      const y0 = cy - ry * Math.cos(t0), y1 = cy - ry * Math.cos(t1);
      Q([cx - w(t0), y0], [cx + w(t0), y0], [cx + w(t1), y1], [cx - w(t1), y1], col, n);
    }
  };
  const pluma = (bx, by, tx, ty, h, col, claro, n) => {
    const dx = tx - bx, dy = ty - by, L = Math.sqrt(dx * dx + dy * dy);
    const ux = dx / L, uy = dy / L, N = 12;
    const w = t => h * (0.08 + Math.pow(Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.86)), 0.7));
    const pt = (t, s) => [bx + dx * t - uy * s, by + dy * t + ux * s];
    for (let i = 0; i < N; i++) {
      const a = i / N, b = (i + 1) / N;
      Q(pt(a, -w(a)), pt(a, w(a)), pt(b, w(b)), pt(b, -w(b)), i % 2 ? col : mix(col, claro, 0.2), n);
      if (i < N - 1) for (const s of [-1, 1])
        Q(pt(a, 0), pt(a + 0.012, 0), pt(b + 0.03, s * w(b) * 0.9), pt(b + 0.015, s * w(b) * 0.9), claro, n + 1);
    }
    Q(pt(0, -1.6), pt(0, 1.6), pt(0.97, 0.6), pt(0.97, -0.6), claro, n + 2);
  };
  pluma(325, 338, 140, 300, 20, 0x1c4f6c, 0x3a8297, 0);
  pluma(352, 325, 150, 176, 38, 0x382c48, 0x7a6286, 1);
  pluma(245, 420, 138, 400, 17, 0x3a2647, 0x6d4d78, 1);

  const volantes = (x0, x1, y0, y1, nx, ny, n) => {
    const cs = [0xc2ad4c, 0x2c6f9c, 0x8c2f35];
    const dx = (x1 - x0) / nx, dy = (y1 - y0) / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const c = cs[(j + (i % 4 === 3 ? 1 : 0)) % 3];
      const cx = x0 + (i + 0.5) * dx + (j % 2 ? 4 : -4), cy = y0 + (j + 0.5) * dy + (i % 2 ? 3 : -3);
      elipse(cx, cy, dx * 0.68, dy * 0.7, mix(c, 0x141420, 0.4), n + (i % 2), 4);
      elipse(cx - 2, cy - 2, dx * 0.45, dy * 0.42, c, n + 2, 4);
    }
  };
  volantes(320, 384, 165, 250, 4, 5, 2);
  volantes(508, 576, 207, 275, 4, 4, 1);

  // woman portrait
  elipse(447, 268, 72, 58, 0x7d3a30, 1, 8);
  elipse(448, 268, 63, 56, 0x15131a, 3, 8);
  Q([392, 270], [410, 270], [412, 335], [396, 325], 0x15131a, 3);
  Q([424, 345], [482, 345], [488, 385], [426, 385], 0x35231f, 3);
  Q([426, 383], [488, 383], [522, 430], [408, 430], 0x4a322b, 3);
  elipse(450, 308, 50, 63, 0x4b342e, 4, 10);
  elipse(462, 308, 32, 50, 0x6a4b40, 5, 8);
  Q([402, 282], [412, 240], [452, 232], [430, 258], 0x15131a, 6);
  Q([446, 232], [490, 240], [500, 285], [478, 256], 0x15131a, 6);
  for (const ex of [428, 471]) {
    Q([ex - 13, 281], [ex + 12, 279], [ex + 12, 283], [ex - 13, 285], 0x171216, 6);
    elipse(ex, 294, 11, 5, 0xd2c5b8, 6, 4);
    elipse(ex, 294, 5, 5, 0x120f12, 7, 4);
  }
  Q([447, 292], [454, 292], [461, 318], [439, 318], 0x86604f, 6);
  Q([438, 317], [462, 317], [458, 322], [442, 322], 0x2a1a18, 7);
  elipse(454, 340, 22, 11, 0x7a3b38, 6, 5);
  elipse(454, 339, 16, 6, 0xe2dad0, 7, 4);
  Q([440, 342], [468, 342], [461, 348], [447, 348], 0x2a1416, 8);
  volantes(290, 436, 335, 428, 7, 5, 4);
  volantes(512, 640, 360, 424, 7, 4, 4);

  // small characters and loudspeaker
  for (const hx of [695, 852]) {
    elipse(hx, 442, 33, 29, 0x9ac3a4, 1, 7);
    elipse(hx, 444, 27, 25, 0x6d6992, 2, 7);
    Q([hx - 7, 425], [hx - 3, 425], [hx - 3, 450], [hx - 7, 450], 0xa7b5bd, 3);
    Q([hx + 7, 425], [hx + 11, 425], [hx + 11, 450], [hx + 7, 450], 0xa7b5bd, 3);
  }
  Q([743, 412], [798, 407], [820, 428], [818, 489], NEGRO, 3);
  Q([743, 412], [818, 425], [818, 489], [750, 487], NEGRO, 3);
  Q([747, 416], [795, 412], [799, 484], [754, 483], 0x7f9dbb, 4);
  Q([799, 414], [816, 430], [814, 485], [802, 484], 0x617da3, 4);
  elipse(764, 430, 14, 15, NEGRO, 5, 6);
  elipse(769, 427, 5, 5, 0xb9cad6, 6, 4);
  elipse(781, 465, 14, 14, NEGRO, 5, 6);
  elipse(781, 465, 11, 11, 0x8eabc4, 6, 6);

  // dark painted base and the big silver tags
  Q([137, 512], [385, 512], [385, 539], [137, 539], 0x25405a, 1);
  Q([385, 505], [610, 505], [610, 539], [385, 539], 0x5c4648, 1);
  const letras = (x0, x1, yt, yb, N, fase) => {
    const d = (x1 - x0) / N;
    for (let i = 0; i < N; i++) {
      const a = x0 + i * d, b = a + d;
      const up = ((i * 7 + fase) % 5) * 5, dn = ((i * 5 + fase) % 4) * 6;
      Q([a - 5, yt - up - 6], [b + 3, yt + 4 - up / 2], [b + 6, yb + dn / 2], [a, yb + dn + 6], 0xe6e6e8, 8);
      Q([a - 2, yt - up], [b, yt + 8 - up / 2], [b + 3, yb - 4 + dn / 2], [a + 2, yb + dn], NEGRO, 9);
    }
    for (let i = 0; i < N; i++) {
      const a = x0 + i * d, m = (yt + yb) / 2;
      const up = ((i * 7 + fase) % 5) * 5, dn = ((i * 5 + fase) % 4) * 6, g = i % 2 ? 0xd3d3d7 : 0xbfc0c6;
      Q([a + 1, yt - up + 5], [a + d * 0.55, yt + 8], [a + d * 0.62, yb - 8], [a + d * 0.2, yb + dn - 5], g, 10);
      const s = i % 2 ? 14 : -14;
      Q([a + d * 0.3, m - s - 7], [a + d * 0.98, m + s - 7], [a + d * 0.98, m + s + 7], [a + d * 0.3, m - s + 7], g, 11);
    }
  };
  letras(142, 380, 440, 505, 11, 1);
  letras(390, 722, 437, 495, 13, 3);

  // ---------- satellite dish ----------
  caja(10.68, 10.94, 9.6, 10.15, 0.5, 0.75, 'concreto', 0x5d8482);
  caja(10.4, 10.72, 9.98, 10.05, 0.48, 0.56, 'metal', 0x8b8d8e);
  for (let i = 0; i < 6; i++) {
    const t0 = Math.PI * i / 6, t1 = Math.PI * (i + 1) / 6;
    const w0 = 0.29 * Math.max(0.1, Math.sin(t0)), w1 = 0.29 * Math.max(0.1, Math.sin(t1));
    const y0 = 10.12 - 0.34 * Math.cos(t0), y1 = 10.12 - 0.34 * Math.cos(t1);
    cuad([10.45 - w0, y0, 0.47], [10.45 + w0, y0, 0.47], [10.45 + w1, y1, 0.47], [10.45 - w1, y1, 0.47], 'metal', 0xa9acad);
  }

  // ---------- street wall: bays with recessed block lattices ----------
  const F = 0.2;
  const LADR = 0xd2d0ca, AMAR = 0xc9b43c;
  const bahia = (a0, a1, l0, l1, col, nx, tono) => {
    const y0 = 0.75, y1 = 2.85, ny = 20;
    if (l0 > a0) caja(a0, l0, 0, 3.32, F, 0.36, 'ladrillo', col);
    if (a1 > l1) caja(l1, a1, 0, 3.32, F, 0.36, 'ladrillo', col);
    caja(l0, l1, 0, y0, F, 0.36, 'ladrillo', col);
    caja(l0, l1, y1, 3.32, F, 0.36, 'ladrillo', col);
    pano('frente', l0, l1, y0, y1, 0.33, 'vidrio', 0x1b1c1f);
    const dx = (l1 - l0) / nx, dy = (y1 - y0) / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      if ((i + j) % 2) continue;
      caja(l0 + i * dx, l0 + (i + 1) * dx, y0 + j * dy, y0 + (j + 1) * dy, 0.25, 0.335, 'liso',
        tono((i + 0.5) / nx, 1 - (j + 0.5) / ny));
    }
  };
  bahia(0, 0.85, 0, 0.28, LADR, 2, () => 0xcfcac0);
  bahia(1.5, 5.1, 2.05, 4.6, LADR, 18, (u, v) => {
    const d = Math.abs(u - 0.5);
    if (v < 0.55 && Math.abs(d - (0.42 - 0.85 * v)) < 0.11) return 0x8d4540;
    if (v >= 0.45 && d < 0.12) return 0x8b8784;
    return 0xd0ccc2;
  });
  bahia(5.5, 9.6, 6.1, 8.9, LADR, 20, () => 0xd0ccc2);
  bahia(10.1, 12.85, 10.7, 12.5, AMAR, 14, () => 0x6f6c66);

  // beam, coping, columns
  caja(0, 13, 3.32, 3.8, 0.16, 0.36, 'concreto', 0xa1957f);
  caja(0, 13, 3.8, 3.92, 0.11, 0.52, 'concreto', 0x6f685c);
  caja(0.85, 1.14, 0, 4.08, 0.04, 0.5, 'concreto', 0x9b8f7a);
  caja(1.21, 1.5, 0, 4.08, 0.04, 0.5, 'concreto', 0xa3977f);
  caja(1.14, 1.21, 0, 3.8, 0.18, 0.36, 'concreto', 0x5c5548);
  caja(5.1, 5.5, 0, 4.1, 0.05, 0.5, 'concreto', 0x81786a);
  caja(9.6, 10.1, 0, 3.95, 0.11, 0.5, 'concreto', 0x8f8573);
  caja(12.85, 13, 0, 4.05, 0.11, 0.5, 'concreto', 0x8f8573);
  baranda('frente', 11.05, 12.85, 3.92, 0.4, { alto: 0.4, color: 0x77797a, cada: 0.15 });
  techo(XM, 13, 0.52, 3.4, 3.82, 'concreto', 0x77736c);

  // lettering over the lattices
  aviso('frente', 0.02, 0.8, 2.9, 3.28, 0.185, 'SO4', { fondo: LADR, tinta: 0x3f7fa8 });
  aviso('frente', 1.65, 4.95, 2.88, 3.3, 0.185, 'BTA SO4', { fondo: LADR, tinta: 0x55b59b });
  aviso('frente', 5.65, 9.1, 2.88, 3.3, 0.185, 'BTA SO4', { fondo: LADR, tinta: 0x55b59b });

  // painted tags along the base
  const G = (x0, y0, x1, y1, x2, y2, x3, y3, c, z) =>
    cuad([x0, y0, z], [x1, y1, z], [x2, y2, z], [x3, y3, z], 'liso', c);
  G(1.52, 0.05, 5.08, 0.05, 5.05, 0.6, 1.6, 0.7, 0x6b568f, 0.188);
  G(2.1, 0.05, 4, 0.05, 3.95, 0.66, 2.2, 0.68, 0x3f7546, 0.178);
  G(6.3, 0.06, 8.3, 0.06, 8.25, 0.68, 6.4, 0.7, 0x6d879c, 0.188);
  G(8.2, 0.05, 9.58, 0.05, 9.58, 0.8, 8.25, 0.7, 0x94625c, 0.186);
  G(10.12, 0.05, 12.83, 0.05, 12.83, 0.72, 10.15, 0.74, 0xb0785f, 0.188);
  const trazos = (x0, x1, n, c) => {
    const d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, s = i % 2 ? 0.1 : -0.1;
      G(a, 0.15, a + 0.06, 0.15, a + 0.16 + s, 0.6, a + 0.1 + s, 0.6, c, 0.168);
      const y = i % 3 ? 0.55 : 0.32;
      G(a, y, a + d * 0.75, y, a + d * 0.75, y + 0.05, a, y + 0.05, c, 0.166);
    }
  };
  trazos(2.3, 3.8, 5, 0x24492c);
  trazos(4.15, 4.95, 3, 0x33244f);
  trazos(6.5, 8, 5, 0xb35b63);
  trazos(8.35, 9.4, 4, 0x2a1a1c);
  trazos(10.3, 12.6, 8, 0x4a2a2a);

  // black line characters over the lattices
  const aro = (cx, cy, rx, ry, g, c, z) => {
    for (let i = 0; i < 14; i++) {
      const a = 2 * Math.PI * i / 14, b = 2 * Math.PI * (i + 1) / 14;
      cuad([cx + rx * Math.cos(a), cy + ry * Math.sin(a), z], [cx + rx * Math.cos(b), cy + ry * Math.sin(b), z],
        [cx + (rx - g) * Math.cos(b), cy + (ry - g) * Math.sin(b), z],
        [cx + (rx - g) * Math.cos(a), cy + (ry - g) * Math.sin(a), z], 'liso', c);
    }
  };
  aro(2.65, 1.4, 0.55, 0.42, 0.04, NEGRO, 0.24);
  aro(3.95, 1.4, 0.55, 0.42, 0.04, NEGRO, 0.24);
  aro(6.85, 1.4, 0.65, 0.5, 0.05, NEGRO, 0.24);
  aro(8.1, 1.4, 0.72, 0.52, 0.05, NEGRO, 0.24);
  aro(7.95, 1.5, 0.34, 0.24, 0.23, NEGRO, 0.238);

  // angry face beside the third bay
  G(5.56, 0.95, 5.98, 0.95, 6.05, 1.75, 5.55, 1.75, 0xe4e2de, 0.186);
  G(5.53, 1.68, 6.07, 1.68, 6, 1.98, 5.58, 1.94, NEGRO, 0.18);
  G(5.6, 1.56, 5.78, 1.46, 5.78, 1.51, 5.6, 1.62, NEGRO, 0.178);
  G(5.84, 1.46, 6.02, 1.56, 6.02, 1.62, 5.84, 1.51, NEGRO, 0.178);
  G(5.66, 1.12, 5.94, 1.12, 5.9, 1.24, 5.7, 1.24, NEGRO, 0.178);
  aviso('frente', 5.58, 6.05, 0.2, 0.8, 0.185, 'COPS', { fondo: LADR, tinta: NEGRO });
  aviso('frente', 9, 9.55, 1.15, 1.65, 0.185, 'OSA', { fondo: LADR, tinta: 0xb8434f });
  aviso('frente', 9.63, 10.07, 1.3, 1.6, 0.095, 'ERA', { fondo: 0x8f8573, tinta: NEGRO });
}
