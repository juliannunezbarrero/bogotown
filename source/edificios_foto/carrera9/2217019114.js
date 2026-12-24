export const medidas = { ancho: 27.0, fondo: 27.8, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xa8957f, BEIGE2 = 0x97856f, MARCO = 0xb3a18a;
  const VERDE = 0x23503c, VERDE2 = 0x173a2b, GRIS = 0x9b9fa0, GLASS = 0x2b3537;
  const AMAR = 0xf0cb32, AMAR2 = 0xc79f1f;
  const H = 5.8, B = 3.85;

  // Reference frame on an oblique wall: s along it, y up, d outwards
  const plano = (ox, oz, ux, uz, nx, nz, lo, hi) => {
    const P = (s, y, d) => [Math.min(hi, Math.max(lo, ox + ux * s + nx * d)), y, oz + uz * s + nz * d];
    const q = (s0, s1, y0, y1, d, m, c) => cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
    const box = (s0, s1, y0, y1, d0, d1, m, c) => {
      q(s0, s1, y0, y1, d1, m, c);
      q(s0, s1, y0, y1, d0, m, c);
      cuad(P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), m, c);
      cuad(P(s1, y0, d0), P(s1, y0, d1), P(s1, y1, d1), P(s1, y1, d0), m, c);
      cuad(P(s0, y1, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y1, d1), m, c);
      cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), m, c);
    };
    const ell = (s, y, rs, ry, d, c) => {
      const k = 5;
      for (let i = 0; i < k; i++) {
        const a = 0.25 + (Math.PI - 0.5) * i / k, b = 0.25 + (Math.PI - 0.5) * (i + 1) / k;
        const sa = s - rs * Math.cos(a), sb = s - rs * Math.cos(b);
        const ya = ry * Math.sin(a), yb = ry * Math.sin(b);
        cuad(P(sa, y - ya, d), P(sb, y - yb, d), P(sb, y + yb, d), P(sa, y + ya, d), 'liso', c);
      }
    };
    // graffiti: row of bubble letters
    const graf = (s0, s1, y0, y1, n, d, borde, relleno) => {
      const w = (s1 - s0) / n, cy = (y0 + y1) / 2, r = (y1 - y0) / 2;
      for (let i = 0; i < n; i++) {
        const c = s0 + w * (i + 0.5), yy = cy + (i % 2 ? 0.05 : -0.05);
        ell(c, yy, w * 0.6, r, d, borde);
        ell(c, yy, w * 0.46, r * 0.84, d + 0.012, relleno);
        q(c - w * 0.07, c + w * 0.07, yy - r * 0.35, yy + r * 0.3, d + 0.024, 'liso', borde);
      }
    };
    return { P, q, box, ell, graf };
  };

  const L = Math.hypot(26.5, 5.3), ux = 26.5 / L, uz = 5.3 / L;
  const f = plano(0, 0, ux, uz, uz, -ux, 0, 26.5);
  const { P, q, box, ell, graf } = f;

  // ---------- Main volume (left part of the lot) ----------
  const XR = 17.8;
  caja(0.3, XR - 0.1, 0, 4.5, 4.0, 24.1, 'concreto', BEIGE);
  cuad([XR, 0, 3.8], [XR, 0, 26.2], [XR, 4.7, 26.2], [XR, 4.7, 3.8], 'concreto', BEIGE);
  caja(0, 0.25, 0, 5.3, 0.3, 24.25, 'concreto', BEIGE2);
  const bk = plano(XR, 26.2, -0.9939, -0.11, -0.11, 0.9939, 0, 27);
  bk.box(0, 17.9, 0, 5.3, -0.25, 0, 'concreto', BEIGE2);
  for (let i = 0; i < 5; i++) {
    const a = 1.6 + i * 3.3;
    bk.box(a - 0.07, a + 1.67, 3.03, 3.87, -0.02, 0.02, 'metal', 0x6d706e);
    bk.q(a, a + 1.6, 3.1, 3.8, 0.035, 'vidrio', GLASS);
  }
  // low-pitched metal roof hidden behind the parapets
  const xm = 8.9;
  cuad([0.2, 4.7, 0.5], [xm, 5.25, 2.2], [xm, 5.25, 25.1], [0.2, 4.7, 24.2], 'metal', 0x999d9b);
  cuad([xm, 5.25, 2.2], [XR, 4.7, 4.0], [XR, 4.7, 26.1], [xm, 5.25, 25.1], 'metal', 0x8f9391);
  for (let i = 0; i < 4; i++) {
    const z = 6 + i * 4.6;
    cuad([2, 4.84, z], [7.5, 5.19, z], [7.5, 5.19, z + 0.9], [2, 4.84, z + 0.9], 'liso', 0xc9d0cc);
    cuad([10.3, 5.19, z], [15.8, 4.85, z], [15.8, 4.85, z + 0.9], [10.3, 5.19, z + 0.9], 'liso', 0xc9d0cc);
  }

  // ---------- Oblique street wall ----------
  box(0, 15.1, 0, B, -0.4, 0, 'concreto', BEIGE);
  box(15.1, 17.5, 2.75, B, -0.4, 0, 'concreto', BEIGE);
  box(17.5, 18.5, 0, B, -0.4, 0, 'concreto', BEIGE);
  box(18.5, 19.2, 2.55, B, -0.4, 0, 'concreto', BEIGE);
  box(19.2, 22.1, 0, B, -0.4, 0, 'concreto', BEIGE);
  box(22.1, 22.4, 0, B, -0.7, 0, 'concreto', BEIGE);
  box(22.4, 26.45, 3.5, B, -0.7, 0, 'concreto', BEIGE);
  box(26.45, 27, 0, B, -0.7, 0, 'concreto', BEIGE);
  box(0, 15.05, 0, 0.2, 0, 0.05, 'concreto', BEIGE2);
  box(17.6, 18.45, 0, 0.2, 0, 0.05, 'concreto', BEIGE2);
  box(19.25, 22.38, 0, 0.2, 0, 0.05, 'concreto', BEIGE2);
  box(0, 7.6, 2.86, 2.92, 0, 0.12, 'concreto', BEIGE2);

  // ---------- Green standing-seam fascia ----------
  box(0, 27, B, H, -0.7, 0.12, 'liso', VERDE);
  for (let i = 0; i <= 58; i++) {
    const s = 0.03 + i * 0.4635;
    box(s, s + 0.035, B, H, 0.12, 0.155, 'liso', VERDE2);
  }
  box(0, 27, H - 0.03, H + 0.04, -0.72, 0.17, 'metal', 0x2f5a47);
  box(0, 27, B - 0.04, B + 0.03, 0, 0.17, 'metal', 0xa39a8c);
  for (let i = 0; i < 2; i++) {
    const p = P(27, B, -0.22 - i * 0.24), t = P(27, H, -0.22 - i * 0.24);
    caja(p[0] - 0.02, p[0] + 0.03, B, H, t[2] - 0.015, t[2] + 0.015, 'liso', VERDE2);
  }

  // floodlights along the top
  for (const s of [1.0, 5.0, 8.8, 12.8, 16.9, 19.8, 22.3, 25.3]) {
    box(s - 0.03, s + 0.03, H, 6.02, -0.12, -0.06, 'metal', 0x55564f);
    box(s - 0.15, s + 0.15, 6.0, 6.24, -0.16, 0.02, 'metal', 0x5c5b50);
    q(s - 0.12, s + 0.12, 6.03, 6.21, 0.03, 'liso', 0xc4c0a4);
  }

  // ---------- 3D "Dollarcity" letters ----------
  const logo = (s0, yb, k) => {
    const D0 = 0.12, D1 = 0.38;
    const T = (p, d) => P(s0 + p[0] * k, yb + p[1] * k, d);
    const lado = (a, b) => cuad(T(a, D0), T(b, D0), T(b, D1), T(a, D1), 'liso', AMAR2);
    const tira = (A, C) => {
      const n = A.length - 1;
      for (let i = 0; i < n; i++) {
        cuad(T(A[i], D1), T(A[i + 1], D1), T(C[i + 1], D1), T(C[i], D1), 'liso', AMAR);
        lado(A[i], A[i + 1]);
        lado(C[i], C[i + 1]);
      }
      lado(A[0], C[0]);
      lado(A[n], C[n]);
    };
    const r = (x0, x1, y0, y1) => tira([[x0, y0], [x0, y1]], [[x1, y0], [x1, y1]]);
    const arco = (cx, cy, rx, ry, ix, iy, g0, g1, n) => {
      const A = [], C = [];
      for (let i = 0; i <= n; i++) {
        const a = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
        A.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
        C.push([cx + ix * Math.cos(a), cy + iy * Math.sin(a)]);
      }
      tira(A, C);
    };
    r(0, 0.36, 0, 1.4);                                   // D
    arco(0.34, 0.7, 0.76, 0.7, 0.34, 0.32, -90, 90, 9);
    arco(1.65, 0.5, 0.52, 0.53, 0.17, 0.2, 0, 360, 14);   // o
    r(2.2, 2.55, 0, 1.47);                                // l
    r(2.61, 2.96, 0, 1.47);                               // l
    arco(3.5, 0.5, 0.49, 0.53, 0.16, 0.19, 0, 360, 14);   // a
    r(3.68, 4.02, 0, 1.0);
    r(4.08, 4.43, 0, 1.0);                                // r
    tira([[4.43, 0.5], [4.55, 0.64], [4.78, 0.67]], [[4.43, 0.9], [4.58, 1.0], [4.8, 1.03]]);
    arco(5.36, 0.5, 0.53, 0.53, 0.19, 0.2, 48, 312, 11);  // c
    r(5.86, 6.21, 0, 1.0);                                // i
    arco(6.04, 1.3, 0.21, 0.19, 0.02, 0.02, 0, 360, 8);
    r(6.4, 6.75, 0.1, 1.36);                              // t
    r(6.26, 7.0, 0.72, 1.0);
    tira([[6.4, 0.12], [6.55, 0], [7.0, 0]], [[6.72, 0.34], [6.8, 0.28], [7.0, 0.28]]);
    r(7.08, 7.43, 0.35, 1.0);                             // y
    tira([[7.08, 0.36], [7.2, 0.1], [7.45, 0.02], [7.8, 0.06]], [[7.43, 0.42], [7.47, 0.34], [7.58, 0.31], [7.8, 0.36]]);
    r(7.76, 8.11, 0, 1.0);
    tira([[8.11, 0], [8.0, -0.28], [7.72, -0.42], [7.2, -0.42]], [[7.76, 0], [7.72, -0.08], [7.6, -0.13], [7.2, -0.13]]);
  };
  logo(3.3, 4.46, 0.645);
  logo(19.75, 4.46, 0.645);

  // ---------- Long steel canopy ----------
  const c0 = 6.7, c1 = 19.5;
  box(c0, c1, 3.7, 3.74, 0, 1.0, 'metal', 0x4b5f55);
  box(c0, c1, 3.55, 3.7, 0.92, 1.0, 'metal', VERDE2);
  box(c0, c1, 3.55, 3.7, 0, 0.07, 'metal', VERDE2);
  for (let i = 0; i <= 13; i++) {
    const s = c0 + (c1 - c0 - 0.07) * i / 13;
    box(s, s + 0.07, 3.56, 3.7, 0.07, 0.92, 'metal', VERDE2);
  }
  for (let i = 0; i < 6; i++) {
    const s = c0 + 0.9 + i * 2.2;
    cuad(P(s, 4.15, 0.12), P(s + 0.025, 4.15, 0.12), P(s + 0.025, 3.73, 0.92), P(s, 3.73, 0.92), 'metal', 0x6b746e);
  }

  // ---------- Framed posters ----------
  const Y0 = 0.36, Y1 = 2.68;
  const cartel = (a, b, fondo, mat) => {
    const g = 0.1;
    box(a - g, b + g, Y1, Y1 + g, 0, 0.1, 'concreto', MARCO);
    box(a - g, b + g, Y0 - g, Y0, 0, 0.1, 'concreto', MARCO);
    box(a - g, a, Y0, Y1, 0, 0.1, 'concreto', MARCO);
    box(b, b + g, Y0, Y1, 0, 0.1, 'concreto', MARCO);
    q(a, b, Y0, Y1, 0.02, mat || 'liso', fondo);
    // r: fractional rectangle, e: fractional ellipse; n = layer
    const w = b - a, h = Y1 - Y0;
    return {
      r: (u0, u1, v0, v1, n, c, m) => q(a + u0 * w, a + u1 * w, Y0 + v0 * h, Y0 + v1 * h, 0.02 + n * 0.012, m || 'liso', c),
      e: (u, v, ru, rv, n, c) => ell(a + u * w, Y0 + v * h, ru * w, rv * h, 0.02 + n * 0.012, c)
    };
  };
  // 1: couple cooking
  let c = cartel(0.32, 2.85, 0xd9d3c4);
  c.r(0, 0.35, 0.35, 1, 1, 0xc3cfc6, 'vidrio');
  c.r(0.75, 1, 0.45, 1, 1, 0xe9e5da);
  c.r(0, 1, 0, 0.18, 1, 0xb08a5c);
  c.e(0.37, 0.7, 0.09, 0.17, 2, 0x2f211c);
  c.e(0.39, 0.7, 0.055, 0.09, 3, 0xd3a483);
  c.e(0.38, 0.38, 0.13, 0.24, 2, 0xb9c4c9);
  c.e(0.78, 0.86, 0.075, 0.11, 2, 0x5a3d2a);
  c.e(0.78, 0.82, 0.062, 0.09, 3, 0xd6a684);
  c.e(0.78, 0.48, 0.16, 0.28, 2, 0xf0efec);
  graf(0.55, 2.4, 0.85, 1.6, 5, 0.075, 0x27383a, 0xc58f8d);
  // 2: workshop
  c = cartel(3.12, 5.92, 0xa67d55);
  c.r(0, 0.28, 0.3, 1, 1, 0x7a5636);
  c.r(0.33, 0.62, 0.55, 0.95, 1, 0xc9a678);
  c.r(0.66, 1, 0.6, 1, 1, 0x8d6744);
  c.r(0, 1, 0, 0.22, 1, 0xd6c2a4);
  c.r(0.36, 1, 0.02, 0.35, 2, 0xe6e2da);
  c.e(0.92, 0.7, 0.07, 0.13, 2, 0x33251f);
  graf(3.65, 4.25, 0.6, 1.75, 1, 0.075, 0x5a4a8c, 0xb9b1cc);
  graf(4.3, 5.85, 0.65, 1.6, 4, 0.075, 0x1d1d22, 0x8f9294);
  // 3: woman, bright window and plants
  c = cartel(6.2, 9.1, 0xd9d3bd);
  c.r(0, 0.17, 0.3, 1, 1, 0x5d3522);
  c.r(0.45, 0.98, 0.34, 0.98, 1, 0xdfe3cf, 'vidrio');
  c.r(0.7, 0.72, 0.34, 0.98, 2, 0xf4f2e6);
  c.r(0, 1, 0, 0.2, 1, 0xa7774e);
  c.e(0.33, 0.77, 0.085, 0.19, 2, 0x5b3a28);
  c.e(0.36, 0.76, 0.055, 0.11, 3, 0xdba98a);
  c.e(0.33, 0.42, 0.13, 0.22, 2, 0xc78d86);
  c.e(0.08, 0.55, 0.08, 0.12, 2, 0xc2496a);
  c.e(0.94, 0.25, 0.06, 0.22, 2, 0x5d8a3a);
  ell(6.6, 1.2, 0.36, 0.45, 0.075, 0x8e3232);
  ell(6.62, 0.85, 0.27, 0.45, 0.087, 0xe6e6e2);
  q(6.45, 6.85, 1.08, 1.22, 0.099, 'liso', 0x2f6a5c);
  graf(7.0, 8.3, 0.75, 1.8, 4, 0.075, 0x37306f, 0xaeb0b4);
  ell(8.7, 1.2, 0.36, 0.5, 0.075, 0x4a3a78);
  ell(8.7, 1.2, 0.29, 0.41, 0.087, 0xa58bc2);
  ell(8.7, 1.27, 0.11, 0.18, 0.099, 0x2a2438);
  // 4: man at breakfast
  c = cartel(9.4, 12.4, 0xb79a78);
  c.r(0, 0.24, 0.35, 1, 1, 0xe2d5bf);
  c.r(0.55, 1, 0.65, 1, 1, 0xcbb492);
  c.r(0.65, 0.82, 0.7, 0.8, 2, 0x50443a);
  c.r(0, 1, 0, 0.28, 1, 0xc58b57);
  c.e(0.34, 0.87, 0.085, 0.12, 2, 0x2a201b);
  c.e(0.35, 0.8, 0.07, 0.12, 3, 0xc99373);
  c.e(0.31, 0.48, 0.17, 0.26, 2, 0x25304c);
  c.e(0.38, 0.05, 0.1, 0.04, 2, 0xf0ece2);
  c.r(0.75, 0.82, 0.04, 0.16, 2, 0xe39a2e);
  graf(9.55, 12.15, 0.6, 1.9, 6, 0.075, 0x1f2026, 0xb2b4b5);
  // utility box
  box(12.62, 13.06, 1.2, 1.78, 0, 0.09, 'metal', 0x9aa39c);
  q(12.66, 12.8, 1.5, 1.73, 0.1, 'liso', 0x4c5350);
  q(12.86, 13.02, 1.5, 1.73, 0.1, 'liso', 0x6f7873);
  // 5: woman with apron and dog
  c = cartel(13.32, 14.88, 0xd7d6d6);
  c.r(0.5, 0.98, 0.72, 0.74, 1, 0x9d9fa2);
  c.r(0.5, 0.98, 0.5, 0.52, 1, 0x9d9fa2);
  c.r(0.25, 0.45, 0.84, 0.92, 1, 0x9fb83c);
  c.r(0, 1, 0, 0.13, 1, 0xc99a7a);
  c.e(0.42, 0.66, 0.14, 0.23, 2, 0x17151a);
  c.e(0.37, 0.74, 0.08, 0.09, 3, 0xd8a88b);
  c.e(0.28, 0.5, 0.15, 0.2, 3, 0xe9e5e4);
  c.e(0.29, 0.43, 0.13, 0.17, 4, 0xc94a3f);
  c.e(0.26, 0.23, 0.2, 0.1, 3, 0x2a3f73);
  c.e(0.45, 0.1, 0.17, 0.06, 4, 0x2c2f86);
  c.e(0.78, 0.37, 0.15, 0.16, 2, 0x1d1d1f);
  c.e(0.64, 0.45, 0.09, 0.08, 3, 0x37373a);
  c.e(0.81, 0.19, 0.18, 0.05, 3, 0x7a6b45);
  box(14.0, 14.2, 2.8, 2.87, 0, 0.11, 'liso', 0x1f5a40);

  // ---------- Glazed entrance ----------
  q(15.1, 17.5, 0, 2.75, -0.2, 'vidrio', GLASS);
  box(15.1, 15.18, 0, 2.75, -0.25, 0.04, 'metal', GRIS);
  box(17.42, 17.5, 0, 2.75, -0.25, 0.04, 'metal', GRIS);
  for (let i = 0; i < 4; i++) box(15.18, 17.42, 2.47 + i * 0.07, 2.53 + i * 0.07, -0.2, -0.04, 'metal', 0xb4b4b0);
  box(15.18, 17.42, 2.16, 2.22, -0.2, -0.12, 'metal', 0xb9bcbb);
  box(15.18, 17.42, 0, 0.07, -0.2, -0.1, 'metal', 0xb9bcbb);
  for (const s of [15.8, 16.84]) box(s, s + 0.06, 0, 2.47, -0.2, -0.11, 'metal', 0xc3c6c5);
  box(16.33, 16.36, 0.07, 2.16, -0.2, -0.15, 'metal', 0x7d8180);
  for (const s of [16.24, 16.43]) box(s, s + 0.025, 0.85, 1.35, -0.2, -0.1, 'metal', 0xd2d4d3);
  for (const [a, b] of [[15.22, 15.76], [15.9, 16.2], [16.94, 17.38]]) q(a, b, 1.38, 1.47, -0.185, 'liso', 0x2f8a3c);
  q(15.2, 15.42, 0.85, 1.3, -0.185, 'liso', 0x1f6b46);
  q(16.95, 17.12, 0.3, 0.75, -0.185, 'liso', 0x2f8a3c);

  // blue doodle beside the entrance
  q(17.78, 18.14, 0.75, 1.35, 0.012, 'liso', 0x2f4fa8);
  q(17.82, 18.1, 0.8, 1.3, 0.024, 'liso', BEIGE);
  ell(18.14, 1.3, 0.1, 0.2, 0.036, 0x2f4fa8);
  ell(18.14, 1.3, 0.05, 0.12, 0.048, BEIGE);

  // pedestrian doorway through to the car park
  box(18.5, 18.56, 0, 2.55, -0.3, 0.02, 'metal', 0x858a8b);
  box(19.14, 19.2, 0, 2.55, -0.3, 0.02, 'metal', 0x858a8b);
  box(18.56, 19.14, 2.42, 2.55, -0.3, 0.02, 'metal', 0xa3a6a4);

  // graffiti on the plain wall
  graf(19.35, 20.65, 0.45, 1.75, 4, 0.02, 0x25262b, 0xa9acad);
  ell(21.12, 1.1, 0.42, 0.75, 0.016, 0xb5402f);
  graf(20.8, 21.44, 0.5, 1.72, 2, 0.028, 0x2f2a20, 0x8d8250);
  for (let i = 0; i < 3; i++) ell(21.7, 0.65 + i * 0.4, 0.12, 0.17, 0.016, 0x5a5138);
  box(21.88, 22.22, 1.15, 1.65, 0, 0.09, 'metal', 0x8c918c);
  q(21.92, 22.03, 1.4, 1.6, 0.1, 'liso', 0x4a4f4c);
  q(22.07, 22.18, 1.4, 1.6, 0.1, 'liso', 0x4a4f4c);

  // vehicle gate: steel guide and folded leaf
  box(22.4, 22.48, 0, 3.5, -0.45, -0.3, 'metal', 0x6f7475);
  box(22.48, 22.56, 0, 3.0, -0.7, -0.45, 'metal', 0xa7abab);
  box(22.4, 26.45, 0, 0.04, -0.6, -0.1, 'concreto', 0x7f7a72);

  // ---------- Car park and courtyard facade ----------
  cuad([XR, 0.03, 3.9], [26.3, 0.03, 5.7], [26.8, 0.03, 27.5], [XR, 0.03, 26.1], 'concreto', 0x74736f);
  caja(XR - 0.25, XR + 0.15, 3.5, 5.4, 4.3, 26.1, 'liso', VERDE);
  for (let i = 0; i < 36; i++) {
    const z = 4.5 + i * 0.6;
    caja(XR + 0.15, XR + 0.18, 3.5, 5.4, z, z + 0.04, 'liso', VERDE2);
  }
  caja(XR, XR + 0.6, 3.36, 3.48, 5.0, 26.0, 'metal', VERDE2);
  for (let i = 0; i < 5; i++) {
    const z = 5.4 + i * 4.6;
    caja(XR, XR + 0.12, 0, 3.4, z, z + 0.35, 'concreto', BEIGE2);
  }
  const cartelPatio = (z0, z1, col, piel, ropa) => {
    caja(XR, XR + 0.06, 0.8, 3.0, z0 - 0.08, z1 + 0.08, 'concreto', MARCO);
    pano('der', z0, z1, 0.88, 2.92, XR + 0.075, 'liso', col);
    const n = z1 - z0 > 3 ? 2 : 1, w = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const m = z0 + w * (i + 0.5);
      pano('der', m - 0.42, m + 0.42, 1.5, 2.6, XR + 0.09, 'liso', 0x33211b);
      pano('der', m - 0.26, m + 0.26, 1.75, 2.4, XR + 0.105, 'liso', piel);
      pano('der', m - 0.6, m + 0.6, 0.88, 1.6, XR + 0.105, 'liso', ropa);
    }
  };
  cartelPatio(6.4, 8.6, 0xd8d2c6, 0xb98463, 0xb8433a);
  cartelPatio(10.8, 14.2, 0x8fae3e, 0xc79070, 0xd9d4cc);
  cartelPatio(15.4, 18.4, 0xcfc6b4, 0xc79070, 0x4c6b95);
  for (let i = 0; i < 5; i++) {
    const z = 6.6 + i * 2.7;
    caja(18.9, 19.1, 0, 0.16, z, z + 1.7, 'concreto', 0xd9a932);
    caja(19.1, 23.2, 0, 0.045, z - 0.5, z - 0.4, 'liso', 0xd8d3b8);
  }

  // ---------- Right-hand boundary wall ----------
  const m = Math.hypot(0.45, 22.2), sx = 0.45 / m, sz = 22.2 / m;
  const w = plano(26.4, 5.45, sx, sz, sz, -sx, 0, 26.98);
  w.box(0, 22.15, 0, 3.4, -0.25, 0, 'concreto', BEIGE);
  w.box(0, 22.15, 3.4, 3.46, -0.28, 0.03, 'concreto', BEIGE2);
  for (let i = 1; i < 5; i++) w.box(i * 4.5, i * 4.5 + 0.2, 0, 3.4, 0, 0.03, 'concreto', BEIGE2);
  w.graf(0.4, 4.2, 1.9, 3.1, 5, 0.015, 0x1f2025, 0xc9c8c4);
  w.graf(4.9, 7.6, 1.9, 3.1, 4, 0.015, 0x1c2a3c, 0x4b86a5);
  w.graf(0.3, 1.2, 0.4, 1.6, 1, 0.015, 0x1f2025, 0xd6d5d0);
  w.graf(1.6, 2.9, 0.4, 1.7, 2, 0.015, 0x6da0c8, 0x9fc3dc);
  w.graf(3.3, 8.6, 0.3, 1.7, 5, 0.015, 0x24302a, 0x6fa648);
  w.graf(9.4, 13.2, 1.8, 3.1, 5, 0.015, 0x3a2c33, 0xc7c3c0);
  w.graf(9.4, 13.2, 0.3, 1.6, 4, 0.015, 0x20302f, 0x4c8078);
  w.graf(14.0, 17.6, 0.6, 2.6, 4, 0.015, 0x2a2320, 0xa08c4e);

  // ---------- Rear boundary of the car park ----------
  caja(17.6, 19.05, 0, 3.4, 25.95, 26.18, 'concreto', BEIGE2);
  caja(19.02, 19.25, 0, 3.4, 25.95, 27.65, 'concreto', BEIGE2);
  caja(19.02, 26.9, 0, 3.4, 27.42, 27.67, 'concreto', BEIGE2);
  caja(21.5, 24.5, 0, 2.7, 27.36, 27.42, 'metal', 0x9da1a2);
  for (let i = 0; i < 8; i++) caja(21.5, 24.5, 0.3 + i * 0.3, 0.33 + i * 0.3, 27.33, 27.36, 'metal', 0x7f8485);
}
