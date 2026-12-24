export const medidas = { ancho: 27.2, fondo: 22.8, alto: 32.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9654b, BASE = 0xa8624a, TRIM = 0x8f4a37, DARKBR = 0x8a4c39, LINT = 0x9a563f;
  const MARCO = 0x35363a, ROOF = 0x7d7a75, NEGRO = 0x222326;
  const VID = [0xa9b7bd, 0x8fa1aa, 0xb9c2c4, 0x74868f];
  const PB = 3.0, H = 2.7, C1 = 8.4, C2 = 24.6, TOP = 30.5, LOW = 27.9;

  // ---------- helpers ----------
  const off = (c, p, d) => (c === 'frente' || c === 'izq') ? p - d : p + d;
  const pt = (c, a, y, p, d) => {
    const q = off(c, p, d);
    return (c === 'frente' || c === 'fondo') ? [a, y, q] : [q, y, a];
  };
  const bx = (c, a0, a1, y0, y1, p, d, mat, col) => {
    const q = off(c, p, d), r = off(c, p, -0.05);
    const m = Math.min(q, r), n = Math.max(q, r);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, m, n, mat, col);
    else caja(m, n, y0, y1, a0, a1, mat, col);
  };
  const vid = (k) => VID[((k * 7 + (k >> 2) * 3) % 4 + 4) % 4];
  // full window with sill and lintel
  const win = (c, a0, a1, y0, y1, p, k) => {
    const ancha = a1 - a0 > 0.9;
    ventana(c, a0, a1, y0, y1, p, { vidrio: vid(k), marco: MARCO, nx: ancha ? 2 : 1, ny: 1 });
    pano(c, a0 - 0.1, a1 + 0.1, y1, y1 + 0.2, off(c, p, 0.02), 'ladrillo', LINT);
    if (ancha) pano(c, a0 + 0.06, a1 - 0.06, y0 + 0.32, y0 + 0.37, off(c, p, 0.055), 'metal', MARCO);
  };
  // light window for secondary faces
  const winL = (c, a0, a1, y0, y1, p, k) => {
    pano(c, a0, a1, y0, y1, off(c, p, 0.02), 'metal', MARCO);
    const m = (a0 + a1) / 2;
    if (a1 - a0 > 0.8) {
      pano(c, a0 + 0.07, m - 0.03, y0 + 0.07, y1 - 0.07, off(c, p, 0.045), 'vidrio', vid(k));
      pano(c, m + 0.03, a1 - 0.07, y0 + 0.07, y1 - 0.07, off(c, p, 0.045), 'vidrio', vid(k));
    } else pano(c, a0 + 0.06, a1 - 0.06, y0 + 0.07, y1 - 0.07, off(c, p, 0.045), 'vidrio', vid(k));
  };
  // arched head: glass plus brick archivolt
  const arco = (c, a0, a1, ys, yt, p, mat, col) => {
    const N = 6, m = (a0 + a1) / 2, r = (a1 - a0) / 2, w = 0.2;
    for (let i = 0; i < N; i++) {
      const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
      const u0 = m + r * Math.cos(t0), u1 = m + r * Math.cos(t1);
      const v0 = ys + (yt - ys) * Math.sin(t0), v1 = ys + (yt - ys) * Math.sin(t1);
      const U0 = m + (r + w) * Math.cos(t0), U1 = m + (r + w) * Math.cos(t1);
      const V0 = ys + (yt - ys + w) * Math.sin(t0), V1 = ys + (yt - ys + w) * Math.sin(t1);
      cuad(pt(c, u0, ys, p, 0.045), pt(c, u1, ys, p, 0.045), pt(c, u1, v1, p, 0.045), pt(c, u0, v0, p, 0.045), mat, col);
      cuad(pt(c, u0, v0, p, 0.14), pt(c, u1, v1, p, 0.14), pt(c, U1, V1, p, 0.14), pt(c, U0, V0, p, 0.14), 'ladrillo', TRIM);
      cuad(pt(c, u0, v0, p, 0), pt(c, u1, v1, p, 0), pt(c, u1, v1, p, 0.14), pt(c, u0, v0, p, 0.14), 'ladrillo', TRIM);
    }
  };
  // two-storey arched window of the crown
  const arcoAlto = (c, a0, a1, p, k) => {
    winL(c, a0, a1, 25.15, 26.75, p, k);
    pano(c, a0, a1, 26.75, 27.5, off(c, p, 0.03), 'liso', 0x5a3329);
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = a0 + 0.08 + (a1 - a0 - 0.2) * i / (n - 1);
      pano(c, a, a + 0.04, 26.75, 27.5, off(c, p, 0.07), 'metal', NEGRO);
    }
    pano(c, a0, a1, 27.45, 27.52, off(c, p, 0.08), 'metal', NEGRO);
    winL(c, a0, a1, 27.5, 28.9, p, k + 1);
    arco(c, a0, a1, 28.9, 29.4, p, 'vidrio', vid(k + 1));
    bx(c, a0 - 0.2, a0, 25.0, 28.9, p, 0.14, 'ladrillo', TRIM);
    bx(c, a1, a1 + 0.2, 25.0, 28.9, p, 0.14, 'ladrillo', TRIM);
  };
  const cuadro = (c, a0, a1, y0, y1, p) => {
    bx(c, a0, a1, y0, y1, p, 0.09, 'ladrillo', TRIM);
    pano(c, a0 + 0.13, a1 - 0.13, y0 + 0.13, y1 - 0.13, off(c, p, 0.1), 'ladrillo', BR);
  };
  const anillo = (x0, x1, z0, z1, y0, y1, d, col) =>
    caja(x0 - d, x1 + d, y0, y1, z0 - d, z1 + d, 'ladrillo', col);

  // ---------- volumes ----------
  caja(4.3, 22.7, 0, 29.6, 4.4, 21.4, 'ladrillo', DARKBR);
  techo(4.3, 22.7, 4.4, 21.4, 29.62, 'concreto', ROOF);
  caja(10.6, 16.8, 29.6, 32.0, 9.2, 13.6, 'ladrillo', BR);
  caja(10.45, 16.95, 32.0, 32.2, 9.05, 13.75, 'concreto', 0x99938a);

  // x0, x1, z0, z1 of tower; m0, m1 full height part; s0, s1 low terrace strip
  const torres = [
    [0.4, 12.9, 0.3, 10.2, 0.3, 8.7, 8.7, 10.2, 'izq'],
    [15.0, 26.8, 0.3, 10.2, 0.3, 8.7, 8.7, 10.2, 'der'],
    [0.4, 12.9, 12.4, 22.4, 13.9, 22.4, 12.4, 13.9, 'izq'],
    [15.0, 26.8, 12.4, 22.4, 13.9, 22.4, 12.4, 13.9, 'der']
  ];
  for (const [x0, x1, z0, z1, m0, m1, s0, s1, lado] of torres) {
    caja(x0, x1, 0, TOP, m0, m1, 'ladrillo', BR);
    caja(x0, x1, 0, LOW, s0, s1, 'ladrillo', BR);
    // two-storey base and its cornice
    anillo(x0, x1, z0, z1, 0, C1 - 0.35, 0.1, BASE);
    anillo(x0, x1, z0, z1, 2.86, 3.02, 0.16, TRIM);
    anillo(x0, x1, z0, z1, C1 - 0.35, C1 - 0.2, 0.2, TRIM);
    anillo(x0, x1, z0, z1, C1 - 0.2, C1 - 0.05, 0.28, BASE);
    anillo(x0, x1, z0, z1, C1 - 0.05, C1 + 0.1, 0.37, TRIM);
    // upper cornice
    anillo(x0, x1, z0, z1, C2 - 0.12, C2 + 0.02, 0.14, TRIM);
    anillo(x0, x1, z0, z1, C2 + 0.02, C2 + 0.16, 0.24, BR);
    anillo(x0, x1, z0, z1, C2 + 0.16, C2 + 0.3, 0.34, TRIM);
    // terrace strip coping
    anillo(x0, x1, s0, s1, LOW - 0.2, LOW, 0.2, TRIM);
    techo(x0, x1, s0, s1, LOW + 0.02, 'concreto', ROOF);
    baranda(lado, s0 + 0.05, s1 - 0.05, LOW, lado === 'izq' ? x0 + 0.1 : x1 - 0.1, { alto: 0.8, color: 0xd8d6d0, cada: 0.3 });
    // crown
    anillo(x0, x1, m0, m1, 29.68, 29.8, 0.1, TRIM);
    anillo(x0, x1, m0, m1, 30.35, 30.5, 0.14, TRIM);
    anillo(x0, x1, m0, m1, 30.5, 30.68, 0.25, BR);
    anillo(x0, x1, m0, m1, 30.68, 30.86, 0.37, TRIM);
    techo(x0, x1, m0, m1, 30.88, 'concreto', ROOF);
    caja(x0, x1, 30.86, 31.2, m0, m0 + 0.2, 'ladrillo', BR);
    caja(x0, x1, 30.86, 31.2, m1 - 0.2, m1, 'ladrillo', BR);
    caja(x0, x0 + 0.2, 30.86, 31.2, m0 + 0.2, m1 - 0.2, 'ladrillo', BR);
    caja(x1 - 0.2, x1, 30.86, 31.2, m0 + 0.2, m1 - 0.2, 'ladrillo', BR);
    // frieze medallions
    const cz = m0 < 5 ? 'frente' : 'fondo', pz = m0 < 5 ? m0 : m1;
    for (let i = 0; i < 8; i++) {
      const a = x0 + 0.8 + (x1 - x0 - 1.6) * i / 7;
      bx(cz, a - 0.17, a + 0.17, 29.93, 30.22, pz, 0.08, 'ladrillo', TRIM);
    }
    for (let i = 0; i < 5; i++) {
      const a = m0 + 0.9 + (m1 - m0 - 1.8) * i / 4;
      bx(lado, a - 0.17, a + 0.17, 29.93, 30.22, lado === 'izq' ? x0 : x1, 0.08, 'ladrillo', TRIM);
    }
  }

  // ---------- main facade ----------
  const frentes = [
    { w: [[1.2, 3.4], [6.1, 8.4], [9.9, 11.7]], s: [4.3, 5.0], pil: [0.65, 3.85, 5.55, 9.15, 12.4] },
    { w: [[16.2, 18.0], [19.4, 21.7], [24.2, 26.2]], s: [22.7, 23.4], pil: [15.5, 18.7, 22.2, 23.8, 26.55] }
  ];
  const zf = 0.3, zb = 0.2;
  frentes.forEach((f, t) => {
    for (let n = 0; n < 8; n++) {
      const y = PB + n * H, p = n < 2 ? zb : zf;
      f.w.forEach((w, i) => {
        win('frente', w[0], w[1], y + 0.55, y + 2.3, p, n * 5 + i * 3 + t);
        if (n < 2) {
          bx('frente', w[0] - 0.12, w[1] + 0.12, y + 0.43, y + 0.55, p, 0.18, 'ladrillo', TRIM);
          baranda('frente', w[0], w[1], y + 0.55, p - 0.13, { alto: 0.45, color: NEGRO, cada: 0.28 });
        }
      });
      win('frente', f.s[0], f.s[1], y + 1.3, y + 2.1, p, n + 3);
      if (n < 2) bx('frente', f.s[0] - 0.1, f.s[1] + 0.1, y + 1.16, y + 1.3, p, 0.12, 'ladrillo', TRIM);
    }
    for (const a of f.pil) {
      bx('frente', a - 0.22, a + 0.22, 3.02, C1 - 0.35, zb, 0.12, 'ladrillo', BASE);
      bx('frente', a - 0.26, a + 0.26, C1 - 0.6, C1 - 0.42, zb, 0.17, 'ladrillo', TRIM);
    }
    // crown
    f.w.forEach((w, i) => arcoAlto('frente', w[0] + 0.1, w[1] - 0.1, zf, i * 3 + t));
    cuadro('frente', f.s[0] - 0.1, f.s[1] + 0.1, 26.5, 27.8, zf);
    // ground floor arches
    f.w.forEach((w, i) => {
      winL('frente', w[0], w[1], 0.5, 2.05, zb, i + 3);
      arco('frente', w[0], w[1], 2.05, 2.55, zb, 'vidrio', 0x4f5a60);
      bx('frente', w[0] - 0.2, w[0], 0, 2.05, zb, 0.14, 'ladrillo', TRIM);
      bx('frente', w[1], w[1] + 0.2, 0, 2.05, zb, 0.14, 'ladrillo', TRIM);
      bx('frente', w[0], w[1], 0.38, 0.5, zb, 0.12, 'ladrillo', TRIM);
    });
  });

  // central recess
  for (let n = 0; n < 9; n++) {
    const y = PB + n * H;
    winL('frente', 13.15, 13.65, y + 0.95, y + 2.2, 4.4, n);
    winL('frente', 13.85, 14.75, y + 0.95, y + 2.2, 4.4, n + 2);
    pano('frente', 14.2, 14.42, y + 0.4, y + 0.6, 4.37, 'metal', 0x5b3a30);
  }
  // entrance at the foot of the recess
  pano('frente', 13.1, 14.8, 0, 2.5, 4.37, 'metal', NEGRO);
  pano('frente', 13.2, 13.91, 0.1, 2.35, 4.34, 'vidrio', 0x55646b);
  pano('frente', 13.99, 14.7, 0.1, 2.35, 4.34, 'vidrio', 0x55646b);
  caja(12.95, 14.95, 2.6, 2.8, 3.3, 4.45, 'ladrillo', TRIM);

  // ---------- side facades ----------
  for (const lado of ['izq', 'der']) {
    const pw = lado === 'izq' ? 0.4 : 26.8, pb = off(lado, pw, 0.1);
    const s = lado === 'izq' ? 0 : 2;
    for (let n = 0; n < 8; n++) {
      const y = PB + n * H, p = n < 2 ? pb : pw;
      // front towers: blank brick, then two columns next to the notch
      win(lado, 5.9, 7.3, y + 0.55, y + 2.3, p, n * 3 + s);
      win(lado, 8.3, 9.6, y + 0.55, y + 2.3, p, n * 5 + 1 + s);
      // back towers
      win(lado, 12.8, 13.8, y + 0.55, y + 2.3, p, n * 3 + 2 + s);
      win(lado, 15.0, 16.6, y + 0.55, y + 2.3, p, n * 5 + s);
      win(lado, 17.7, 18.3, y + 1.3, y + 2.1, p, n + s);
      win(lado, 19.5, 21.4, y + 0.55, y + 2.3, p, n * 7 + 1 + s);
      // notch
      winL(lado, 10.8, 11.8, y + 0.8, y + 2.2, lado === 'izq' ? 4.3 : 22.7, n + s);
    }
    // crown
    arcoAlto(lado, 4.1, 5.6, pw, 1 + s);
    winL(lado, 6.8, 7.4, 25.5, 26.3, pw, 1);
    winL(lado, 6.8, 7.4, 28.0, 28.8, pw, 2);
    winL(lado, 9.1, 9.7, 25.5, 26.3, pw, 3);
    winL(lado, 12.75, 13.65, 25.2, 26.6, pw, s);
    arco(lado, 12.75, 13.65, 26.6, 27.05, pw, 'vidrio', vid(s));
    arcoAlto(lado, 15.05, 16.55, pw, 2 + s);
    cuadro(lado, 17.5, 18.4, 26.5, 27.8, pw);
    arcoAlto(lado, 19.6, 21.3, pw, 3 + s);
    // base pilasters
    for (const a of [0.55, 5.4, 7.8, 9.95, 12.55, 14.4, 17.2, 18.9, 22.0]) {
      bx(lado, a - 0.2, a + 0.2, 3.02, C1 - 0.35, pb, 0.12, 'ladrillo', BASE);
    }
    // framed blank panel of the base
    bx(lado, 1.3, 4.8, 7.2, 7.35, pb, 0.1, 'ladrillo', TRIM);
    bx(lado, 1.3, 4.8, 3.5, 3.65, pb, 0.1, 'ladrillo', TRIM);
    bx(lado, 1.3, 1.45, 3.65, 7.2, pb, 0.1, 'ladrillo', TRIM);
    bx(lado, 4.65, 4.8, 3.65, 7.2, pb, 0.1, 'ladrillo', TRIM);
    // ground floor
    for (const [a0, a1] of [[5.9, 7.3], [8.3, 9.6], [15.0, 16.6], [19.5, 21.4]]) {
      winL(lado, a0, a1, 0.6, 2.05, pb, 3);
      arco(lado, a0, a1, 2.05, 2.5, pb, 'vidrio', 0x4f5a60);
    }
  }

  // "Torre Real" sign on the right side
  const ps = 26.9;
  bx('der', 2.2, 3.9, 4.5, 6.8, ps, 0.06, 'ladrillo', TRIM);
  pano('der', 2.55, 3.55, 5.95, 6.6, ps + 0.08, 'metal', NEGRO);
  for (let i = 0; i < 3; i++) {
    pano('der', 2.68 + i * 0.28, 2.84 + i * 0.28, 6.05, 6.4, ps + 0.1, 'ladrillo', BR);
  }
  aviso('der', 2.3, 3.8, 5.25, 5.85, ps + 0.08, 'TORRE', { fondo: 0xa8624a, tinta: 0x241815 });
  aviso('der', 2.3, 3.8, 4.6, 5.2, ps + 0.08, 'REAL', { fondo: 0xa8624a, tinta: 0x241815 });

  // ---------- back facade ----------
  frentes.forEach((f, t) => {
    for (let n = 0; n < 8; n++) {
      const y = PB + n * H, p = n < 2 ? 22.5 : 22.4;
      f.w.forEach((w, i) => winL('fondo', w[0], w[1], y + 0.55, y + 2.3, p, n * 5 + i + t));
      winL('fondo', f.s[0], f.s[1], y + 1.3, y + 2.1, p, n + 1);
    }
    f.w.forEach((w, i) => {
      arcoAlto('fondo', w[0] + 0.1, w[1] - 0.1, 22.4, i + t);
      winL('fondo', w[0], w[1], 0.6, 2.3, 22.5, i);
    });
    cuadro('fondo', f.s[0] - 0.1, f.s[1] + 0.1, 26.5, 27.8, 22.4);
  });
  for (let n = 0; n < 9; n++) {
    const y = PB + n * H;
    winL('fondo', 13.4, 14.5, y + 0.8, y + 2.2, 21.4, n);
  }
}
