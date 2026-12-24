export const medidas = { ancho: 31.1, fondo: 87.6, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa82a24, OSC = 0x86201e, VIVO = 0xbd2d24, RIB = 0x7c1c1a;
  const ZOC = 0x4b4c50, GRIS = 0xb9b6ac, BLANCO = 0xf2f0ea, TEAL = 0x58a892;
  const X0 = 1.0, XR = 31.05;

  // ---------- oblique main facade: u along it, y height, d outwards ----------
  const zAt = (x, d) => 2.1 - (x - 0.2) * 2.1 / 30.9 + 0.3 - d;
  const F = (u, y, d) => [X0 + u, y, zAt(X0 + u, d)];
  const fq = (u0, u1, y0, y1, d, mat, col) =>
    cuad(F(u0, y0, d), F(u1, y0, d), F(u1, y1, d), F(u0, y1, d), mat, col);
  const poly = (a, b, c, e, d, col) =>
    cuad(F(a[0], a[1], d), F(b[0], b[1], d), F(c[0], c[1], d), F(e[0], e[1], d), 'liso', col);

  // vertical prism over a 4-point plan [x, z]
  const prisma = (p, y0, y1, mat, col) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mat, col);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], mat, col);
  };
  const fbox = (u0, u1, y0, y1, d0, d1, mat, col) => {
    const a = X0 + u0, b = X0 + u1;
    prisma([[a, zAt(a, d1)], [b, zAt(b, d1)], [b, zAt(b, d0)], [a, zAt(a, d0)]], y0, y1, mat, col);
  };

  // raised stroke on any mapped wall
  const trazo = (M, s0, t0, s1, t1, w, d0, d1, col, ext) => {
    const L = Math.sqrt((s1 - s0) * (s1 - s0) + (t1 - t0) * (t1 - t0));
    const ux = (s1 - s0) / L, uy = (t1 - t0) / L, h = w / 2, e = ext ? h : 0;
    const A = [s0 - ux * e, t0 - uy * e], B = [s1 + ux * e, t1 + uy * e];
    const c = [
      [A[0] - uy * h, A[1] + ux * h], [B[0] - uy * h, B[1] + ux * h],
      [B[0] + uy * h, B[1] - ux * h], [A[0] + uy * h, A[1] - ux * h]
    ];
    const f = c.map(q => M(q[0], q[1], d1));
    cuad(f[0], f[1], f[2], f[3], 'liso', col);
    if (d0 !== d1) {
      const g = c.map(q => M(q[0], q[1], d0));
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        cuad(g[i], g[j], f[j], f[i], 'liso', 0xc9c6c0);
      }
    }
  };

  // ---------- massing ----------
  const zBack = x => 85.65 + (31.1 - x) * 1.8 / 24.8;
  caja(1.1, 30.95, 0, 9.3, 3.0, 77.9, 'liso', ROJO);
  prisma([[X0, zAt(X0, -0.45)], [XR, zAt(XR, -0.45)], [XR, 78], [X0, 78]], 0, 9.4, 'liso', ROJO);
  prisma([[1.4, 78], [XR, 78], [XR, 84], [1.4, 84]], 0, 9.4, 'liso', ROJO);
  prisma([[6.4, 84], [XR, 84], [XR, zBack(XR)], [6.4, zBack(6.4)]], 0, 9.4, 'liso', ROJO);

  // projecting upper cladding / parapet of the main facade
  fbox(0, 30.1, 5, 10, -0.8, 0, 'liso', OSC);
  fbox(0, 30.1, 9.96, 10.08, -0.82, 0.07, 'metal', 0x6b1b1a);
  fbox(0, 30.1, 4.93, 5.05, -0.45, 0.06, 'metal', 0x5f1716);
  fbox(0, 30.1, 0, 0.55, -0.46, -0.37, 'concreto', ZOC);

  // ---------- facade colour triangles ----------
  poly([2.0, 5.06], [10.3, 5.06], [5.7, 9.95], [5.5, 9.95], 0.012, VIVO);
  poly([0, 5.06], [2.0, 5.06], [5.5, 9.95], [0, 9.95], 0.012, 0x98251f);
  poly([10.3, 5.06], [20.8, 5.06], [20.8, 7.8], [8.35, 7.13], 0.012, VIVO);
  poly([8.35, 7.13], [20.8, 7.8], [18.9, 9.95], [10.9, 9.95], 0.012, VIVO);
  poly([27.3, 5.06], [27.5, 5.06], [30.08, 8.8], [24.3, 9.95], 0.012, ROJO);
  poly([24.3, 9.95], [30.08, 8.8], [30.09, 9.94], [30.0, 9.95], 0.012, ROJO);

  // standing ribs of the cladding
  for (let i = 0; i <= 33; i++) {
    const u = 0.04 + i * 0.908;
    const tiras = [[5.05, 9.96, 0, 0.05], [0.55, 4.93, -0.45, -0.4]];
    for (let k = 0; k < 2; k++) {
      const t = tiras[k];
      fq(u, u + 0.055, t[0], t[1], t[3], 'liso', RIB);
      cuad(F(u, t[0], t[2]), F(u, t[0], t[3]), F(u, t[1], t[3]), F(u, t[1], t[2]), 'liso', RIB);
      cuad(F(u + 0.055, t[0], t[2]), F(u + 0.055, t[0], t[3]), F(u + 0.055, t[1], t[3]), F(u + 0.055, t[1], t[2]), 'liso', RIB);
    }
  }

  // diagonal braces of the lower part, white at the foot
  [2.9, 8.5, 21.0, 27.6].forEach(u => {
    [-1, 1].forEach(s => {
      const top = Math.min(30, Math.max(0.1, u + s * 2.5));
      trazo(F, u, 0.4, top, 4.93, 0.07, -0.38, -0.38, 0x74201e, false);
      trazo(F, u, 0.3, u + (top - u) * 0.17, 1.07, 0.1, -0.45, -0.34, 0xd8d6d0, false);
    });
  });

  // ---------- lettering ----------
  const J = [[1.25, 1.6, 1.25, 0.55], [1.25, 0.55, 0.95, 0.2], [0.95, 0.2, 0.25, 0.2], [0.9, 1.6, 1.25, 1.6]];
  const A = [[0.3, 1.35, 1.0, 1.35], [1.0, 1.35, 1.25, 1.1], [1.25, 1.1, 1.25, 0.2],
    [1.2, 0.8, 0.4, 0.8], [0.2, 0.62, 0.2, 0.38], [0.4, 0.2, 1.2, 0.2]];
  const Mm = [[0.2, 0.2, 0.2, 1.35], [0.2, 1.35, 1.75, 1.35], [1.05, 0.2, 1.05, 1.35], [1.9, 0.2, 1.9, 1.2]];
  const R = [[0.2, 0.2, 0.2, 1.1], [0.2, 1.1, 0.45, 1.35], [0.45, 1.35, 1.0, 1.35]];
  const jamar = (M, s, t) => {
    const g = [[J, 1.68], [A, 1.65], [Mm, 2.3], [A, 1.65], [R, 1.2]];
    let c = s;
    g.forEach(q => {
      q[0].forEach(k => trazo(M, c + k[0], t + k[1], c + k[2], t + k[3], 0.36, 0, 0.25, BLANCO, true));
      c += q[1];
    });
    trazo(M, c + 0.1, t + 1.55, c + 0.3, t + 1.55, 0.2, 0, 0.1, BLANCO, false);
  };
  const G = {
    M: [[0, 0, 0, 1], [0, 1, 0.5, 0.4], [0.5, 0.4, 1, 1], [1, 1, 1, 0]],
    U: [[0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 1, 1]],
    E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.5, 0.85, 0.5], [0, 0, 1, 0]],
    B: [[0, 0, 0, 1], [0, 1, 0.9, 1], [0, 0.5, 0.9, 0.5], [0, 0, 0.9, 0], [1, 0.08, 1, 0.92]],
    L: [[0, 1, 0, 0], [0, 0, 1, 0]],
    S: [[1, 1, 0, 1], [0, 1, 0, 0.5], [0, 0.5, 1, 0.5], [1, 0.5, 1, 0], [1, 0, 0, 0]],
    C: [[1, 1, 0, 1], [0, 1, 0, 0], [0, 0, 1, 0]],
    O: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0]],
    H: [[0, 0, 0, 1], [1, 0, 1, 1], [0, 0.5, 1, 0.5]],
    N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
    '+': [[0.5, 0.15, 0.5, 0.85], [0.05, 0.5, 0.95, 0.5]]
  };
  const lema = (M, s, t) => {
    const txt = 'MUEBLES + COLCHONES';
    for (let i = 0; i < txt.length; i++) {
      const g = G[txt[i]];
      if (!g) continue;
      g.forEach(k => trazo(M, s + i * 0.48 + 0.06 + k[0] * 0.29, t + 0.06 + k[1] * 0.53,
        s + i * 0.48 + 0.06 + k[2] * 0.29, t + 0.06 + k[3] * 0.53, 0.11, 0, 0.12, BLANCO, true));
    }
  };
  jamar(F, 10.2, 7.1);
  lema(F, 10.2, 6.05);

  // ---------- shopfront: big credit banner with glazed picture panes ----------
  const vent = (u0, u1, y0, y1, d, n, vidrio, marco) => {
    const w = (u1 - u0) / n;
    for (let i = 0; i < n; i++) {
      const a = X0 + u0 + i * w, b = a + w;
      ventana('frente', a, b, y0, y1, zAt(b, d), { vidrio: vidrio, marco: marco, grosor: 0.05, saliente: 0.03 });
    }
  };
  const cartel = (u0, u1, y0, y1, d, texto, fondo, tinta) =>
    aviso('frente', X0 + u0, X0 + u1, y0, y1, zAt(X0 + u1, d), texto, { fondo: fondo, tinta: tinta });

  fbox(10.7, 19.2, 0.15, 4.85, -0.45, -0.35, 'liso', TEAL);
  vent(10.75, 13.1, 2.45, 4.8, -0.33, 2, 0x8f8a84, 0xd9d5cc);
  vent(13.15, 17.2, 0.2, 2.4, -0.33, 3, 0x8d9690, 0xd9d5cc);
  cartel(13.3, 17.1, 2.85, 4.5, -0.33, 'Un crédito para estrenar muebles hoy & pagar después', TEAL, 0xffffff);
  cartel(10.85, 13.0, 0.6, 1.9, -0.33, 'CREDI Jamar', 0x7cc4ae, 0xb3261f);
  fq(17.5, 18.9, 3.2, 4.1, -0.33, 'liso', 0x2c6b58);
  fq(17.6, 18.8, 3.75, 4.0, -0.32, 'liso', 0xd9e8e0);
  fq(17.25, 19.15, 0.2, 2.4, -0.335, 'liso', BLANCO);
  for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) {
    const esq = (i < 2 && j < 2) || (i < 2 && j > 4) || (i > 4 && j > 4);
    const centro = i > 1 && i < 5 && j > 1 && j < 5;
    if (esq || (!centro && (i * 3 + j * 5 + i * j) % 3 === 0)) {
      const u = 17.42 + i * 0.225, y = 0.5 + j * 0.225;
      fq(u, u + 0.2, y, y + 0.2, -0.32, 'liso', 0x1d1d1f);
    }
  }
  fq(17.98, 18.42, 1.06, 1.5, -0.32, 'liso', 0xd23a2c);

  // ---------- full-height vertical poster ----------
  fbox(20.8, 23.2, 3.1, 9.95, -0.45, 0.07, 'liso', 0xa32a27);
  fbox(20.85, 23.2, 0.2, 3.1, -0.45, 0.07, 'liso', 0x4d8f80);
  cartel(20.95, 23.1, 8.5, 9.5, 0.09, 'especial hogar', 0xa32a27, 0xffffff);
  vent(20.95, 23.1, 6.8, 8.1, 0.09, 2, 0xa39a8e, 0xd8d0c4);
  vent(20.95, 23.1, 5.35, 6.7, 0.09, 2, 0x9c9284, 0xd8d0c4);
  cartel(20.95, 23.1, 4.25, 5.0, 0.09, 'COMPRA AHORA Y COMIENZA A PAGAR', 0xa32a27, 0xffffff);
  cartel(20.95, 23.1, 3.5, 4.2, 0.09, 'EN ABRIL', 0xc4302a, 0xffffff);
  cartel(21.0, 23.1, 2.4, 2.95, 0.09, 'CREDI Jamar', 0x4d8f80, 0xffffff);
  for (let i = 0; i < 4; i++) {
    const y = 2.02 - i * 0.38;
    fq(21.2, 21.45, y, y + 0.22, 0.09, 'liso', BLANCO);
    fq(21.65, 22.75, y + 0.05, y + 0.15, 0.09, 'liso', 0xcfe3dc);
  }
  cartel(21.0, 23.1, 0.3, 0.75, 0.09, '0% interés', 0x4d8f80, 0xffffff);

  // ---------- pennant strings hung from the parapet ----------
  const cuerda = (ua, ub, comba) => {
    const pt = t => {
      const y = 9.95 + (0.1 - 9.95) * t;
      const u = ua + (ub - ua) * t + comba * 4 * t * (1 - t);
      return [Math.min(30, u), y, y > 5 ? 0.13 : 0.13 - 0.08 * (5 - y)];
    };
    const n = 6;
    for (let i = 0; i < n; i++) {
      const a = pt(i / n), b = pt((i + 1) / n);
      cuad(F(a[0], a[1], a[2]), F(b[0], b[1], b[2]), F(b[0] + 0.03, b[1], b[2]), F(a[0] + 0.03, a[1], a[2]), 'liso', 0xe6e2da);
    }
    for (let i = 0; i < 18; i++) {
      const a = pt((i + 0.2) / 18), b = pt((i + 0.75) / 18);
      cuad(F(a[0], a[1], a[2] + 0.01), F(a[0] + 0.2, a[1] - 0.1, a[2] + 0.01),
        F(a[0] + 0.19, a[1] - 0.15, a[2] + 0.01), F(b[0], b[1], b[2] + 0.01), 'liso', i % 2 ? 0xd9412f : 0xf4f2ee);
    }
  };
  [2.7, 3.4, 5.0, 7.7, 9.1, 10.5].forEach((u, i) => cuerda(u, 2.4, -0.1 - i * 0.12));
  [24.1, 25.2, 26.6, 28.6, 29.7].forEach((u, i) => cuerda(u, 29.2, -0.7 + i * 0.12));

  // ---------- left side ----------
  const LZ = (s, t, d) => [X0 - d, t, 14.2 - s];
  caja(0.92, X0, 0, 0.7, 2.9, 78, 'concreto', ZOC);
  for (let i = 0; i < 6; i++) {
    const z = 3.2 + i * 12.4;
    cuad([0.985, 0.7, z], [0.985, 0.7, z + 9.5], [0.985, 7.85, z + 5.2], [0.985, 7.85, z + 4.9], 'liso', i % 2 ? OSC : VIVO);
    cuad([0.98, 0.7, z + 8], [0.98, 0.7, z + 12], [0.98, 7.85, z + 11.9], [0.98, 7.85, z + 10.6], 'liso', i % 2 ? VIVO : OSC);
  }
  for (let i = 0; i < 83; i++) {
    const z = 3.0 + i * 0.908;
    caja(0.95, X0, 0.7, 7.9, z, z + 0.055, 'liso', RIB);
  }
  jamar(LZ, 0, 5.4);
  lema(LZ, 0, 4.4);
  caja(0.93, X0, 7.88, 8.0, 2.9, 78, 'metal', 0x6b1b1a);
  pano('izq', 2.9, 78, 8.0, 9.4, 0.99, 'metal', 0x77787a);
  for (let i = 0; i < 12; i++) {
    const z = 3.1 + i * 6.23;
    ventana('izq', z, z + 5.9, i < 3 ? 8.05 : 8.4, 9.05, 0.98, { vidrio: 0x8b9294, marco: 0x5d5f61, nx: 5, ny: 1 });
    if (i >= 3) pano('izq', z, z + 5.9, 8.0, 8.36, 0.975, 'liso', ROJO);
    caja(0.45, X0, 8.98, 9.1, z - 0.15, z - 0.03, 'metal', 0x8e8c86);
  }

  // rounded eave roll along the left side
  const yr = x => 9.5 + 0.4 * (1 - Math.pow((x - 15.65) / 15.45, 2));
  const rollo = [[1.4, yr(1.4)], [0.75, 9.6], [0.42, 9.52], [0.24, 9.36], [0.24, 9.18], [0.42, 9.03], [1.0, 9.08]];
  for (let i = 0; i < rollo.length - 1; i++) {
    const a = rollo[i], b = rollo[i + 1];
    cuad([a[0], a[1], 2.35], [b[0], b[1], 2.35], [b[0], b[1], 78], [a[0], a[1], 78], 'metal', GRIS);
  }
  [2.35, 78].forEach(z => {
    cuad([1.0, 9.08, z], [0.42, 9.03, z], [0.42, 9.52, z], [1.0, 9.58, z], 'metal', 0xa5a298);
    cuad([0.42, 9.03, z], [0.24, 9.18, z], [0.24, 9.36, z], [0.42, 9.52, z], 'metal', 0xa5a298);
  });

  // ---------- roof: shallow metal vault ----------
  const xs = [1.4, 6.4, 10.5, 14.0, 17.5, 21.0, 24.5, 28.0, 31.05];
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1];
    const za = i === 0 ? 84 : zBack(a), zb = i === 0 ? 84 : zBack(b);
    cuad([a, yr(a), zAt(a, -0.7)], [b, yr(b), zAt(b, -0.7)], [b, yr(b), zb], [a, yr(a), za], 'metal', 0xa9aaa7);
    cuad([a, 9.35, za], [b, 9.35, zb], [b, yr(b), zb], [a, yr(a), za], 'metal', 0x8b8c8a);
    // sheet joints and translucent skylights
    for (let k = 0; k < 7; k++) {
      const z = 8 + k * 11;
      cuad([a, yr(a) + 0.02, z], [b, yr(b) + 0.02, z], [b, yr(b) + 0.02, z + 0.12], [a, yr(a) + 0.02, z + 0.12], 'metal', 0x83847f);
      if (i % 2 === 1) {
        const m = a + 1.2, n = a + 2.3;
        const h = x => yr(a) + (yr(b) - yr(a)) * (x - a) / (b - a) + 0.03;
        cuad([m, h(m), z + 2], [n, h(n), z + 2], [n, h(n), z + 9], [m, h(m), z + 9], 'liso', 0xd3d8d4);
      }
    }
  }
  caja(30.85, 31.1, 9.15, 9.58, 1.6, 85.5, 'metal', GRIS);

  // ---------- right side: blank ribbed party wall ----------
  caja(XR, 31.09, 0, 0.6, 1.0, 85.5, 'concreto', ZOC);
  for (let i = 0; i < 70; i++) {
    const z = 1.4 + i * 1.2;
    caja(XR, 31.09, 0.6, 9.15, z, z + 0.06, 'liso', RIB);
  }

  // ---------- back ----------
  const B = (x, y, d) => [x, y, zBack(x) + d];
  const bq = (x0, x1, y0, y1, d, mat, col) =>
    cuad(B(x0, y0, d), B(x1, y0, d), B(x1, y1, d), B(x0, y1, d), mat, col);
  bq(6.4, XR, 0, 0.6, 0.02, 'concreto', ZOC);
  for (let i = 0; i < 27; i++) {
    const x = 6.5 + i * 0.908;
    bq(x, x + 0.07, 0.6, 9.35, 0.02, 'liso', RIB);
  }
  [10, 17].forEach(x => {
    bq(x - 0.15, x + 4.15, 0, 4.35, 0.03, 'metal', 0x55575a);
    bq(x, x + 4, 0.05, 4.2, 0.04, 'metal', 0x9b9d9e);
    for (let k = 1; k < 8; k++) bq(x, x + 4, k * 0.52, k * 0.52 + 0.04, 0.05, 'metal', 0x76787a);
  });
  bq(25, 26.1, 0, 2.2, 0.04, 'metal', 0x606265);
  pano('fondo', 1.4, 6.4, 0, 0.6, 84.02, 'concreto', ZOC);
  for (let i = 0; i < 6; i++) pano('fondo', 1.5 + i * 0.908, 1.57 + i * 0.908, 0.6, 9.35, 84.02, 'liso', RIB);
}
