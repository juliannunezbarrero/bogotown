export const medidas = { ancho: 24.2, fondo: 8.8, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e8ea, VE = 0x4f8a68, VO = 0x3a6b50, VB = 0x2f7a50;
  const VI = 0x4a555c, MB = 0xe2e4e2, GR = 0x9a9a94, TE = 0xa4553a, TO = 0x8a4530;
  const Y1 = 2.5, Y2 = 2.85, Y3 = 5.2, Y4 = 5.8;

  // vertical prism on a 4-point plan
  const prisma = (pts, y0, y1, mat, col, colTop, colBot) => {
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    if (n === 4) {
      cuad(...pts.map(p => [p[0], y1, p[1]]), mat, colTop);
      cuad(...pts.map(p => [p[0], y0, p[1]]), mat, colBot);
    }
  };

  // oblique wall: s along the wall, o = outward offset
  const muro = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az);
    const ux = (bx - ax) / L, uz = (bz - az) / L;
    const P = (s, y, o) => [ax + ux * s + uz * o, y, az + uz * s - ux * o];
    const q = (s0, s1, y0, y1, o, mat, col) =>
      cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), mat, col);
    const b = (s0, s1, y0, y1, o, mat, col) => {
      q(s0, s1, y0, y1, o, mat, col);
      cuad(P(s0, y0, 0), P(s0, y0, o), P(s0, y1, o), P(s0, y1, 0), mat, col);
      cuad(P(s1, y0, 0), P(s1, y0, o), P(s1, y1, o), P(s1, y1, 0), mat, col);
      cuad(P(s0, y1, 0), P(s1, y1, 0), P(s1, y1, o), P(s0, y1, o), mat, col);
      cuad(P(s0, y0, 0), P(s1, y0, 0), P(s1, y0, o), P(s0, y0, o), mat, col);
    };
    const win = (s0, s1, y0, y1, nx, ny) => {
      const g = 0.11;
      q(s0, s1, y0, y1, 0.02, 'vidrio', VI);
      b(s0 - g, s0, y0 - g, y1 + g, 0.1, 'liso', VE);
      b(s1, s1 + g, y0 - g, y1 + g, 0.1, 'liso', VE);
      b(s0, s1, y0 - g, y0, 0.1, 'liso', VE);
      b(s0, s1, y1, y1 + g, 0.1, 'liso', VE);
      for (let i = 0; i <= nx; i++) {
        const c = s0 + 0.03 + (s1 - s0 - 0.06) * i / nx;
        q(c - 0.03, c + 0.03, y0, y1, 0.05, 'liso', MB);
      }
      for (let j = 0; j <= ny; j++) {
        const c = y0 + 0.03 + (y1 - y0 - 0.06) * j / ny;
        q(s0, s1, c - 0.025, c + 0.025, 0.055, 'liso', MB);
      }
    };
    return { L, P, q, b, win };
  };

  // ---------- Two-storey corner volume ----------
  caja(1.0, 14.6, 0, Y1, 0, 8.8, 'concreto', BL);
  caja(0.45, 14.6, Y1, Y2, -0.05, 8.8, 'liso', VE);
  const R0 = 5.2, R1 = 8.9, RZ = 0.4;
  caja(0.5, 14.6, Y2, Y3, RZ, 8.8, 'concreto', BL);
  caja(0.5, R0, Y2, Y3, 0, RZ, 'concreto', BL);
  caja(R1, 14.6, Y2, Y3, 0, RZ, 'concreto', BL);
  caja(R0, R1, Y2, 3.4, 0, RZ, 'concreto', BL);
  caja(R0, R1, 5.0, Y3, 0, RZ, 'concreto', BL);
  // oblique right-hand part of the upper floor
  prisma([[14.6, 0], [17.8, 8.8], [14.6, 8.8], [14.6, 4]], Y2, Y3, 'concreto', BL, BL, BL);

  // overhanging flat roof with deep green fascia
  prisma([[0, -0.6], [15.25, -0.6], [18.45, 8.8], [0, 8.8]], Y3, Y4, 'liso', VE, GR, VO);
  caja(0, 15.25, Y4, Y4 + 0.05, -0.6, -0.45, 'liso', 0x6aa384);
  caja(0, 0.15, Y4, Y4 + 0.05, -0.45, 8.8, 'liso', 0x6aa384);

  // ---------- Main facade, ground floor ----------
  // large barred window
  caja(2.12, 2.3, 0.5, Y1, -0.09, 0, 'liso', VE);
  caja(4.5, 4.72, 0.5, Y1, -0.09, 0, 'liso', VE);
  caja(2.3, 4.5, 0.5, 0.65, -0.12, 0, 'liso', VE);
  ventana('frente', 2.3, 4.5, 0.65, 2.48, 0, { vidrio: VI, marco: MB, grosor: 0.08, saliente: 0.06 });
  for (let i = 1; i < 10; i++) {
    const x = 2.3 + 2.2 * i / 10;
    pano('frente', x - 0.012, x + 0.012, 0.7, 2.42, -0.045, 'metal', 0xc9ccc8);
  }
  for (let i = 0; i < 10; i++) {
    for (let j = 1; j < 5; j++) {
      const y = 0.65 + 0.36 * j + (i % 2 ? 0.1 : -0.08);
      const x = 2.3 + 0.22 * i;
      pano('frente', x, x + 0.22, y - 0.012, y + 0.012, -0.045, 'metal', 0xc9ccc8);
    }
  }
  // small high window
  ventana('frente', 4.98, 5.75, 1.6, 2.45, 0, { vidrio: VI, marco: VE, grosor: 0.12, saliente: 0.1, nx: 2 });
  // white lattice door
  pano('frente', 6.1, 7.4, 0, 2.4, -0.01, 'liso', 0x70777a);
  caja(6.02, 6.12, 0, 2.48, -0.06, 0, 'liso', MB);
  caja(7.38, 7.48, 0, 2.48, -0.06, 0, 'liso', MB);
  caja(6.12, 7.38, 2.38, 2.48, -0.06, 0, 'liso', MB);
  caja(6.12, 7.38, 0, 0.5, -0.04, 0, 'liso', 0xd5d8d8);
  for (let i = 1; i < 9; i++) {
    const x = 6.12 + 1.26 * i / 9;
    pano('frente', x - 0.03, x + 0.03, 0.5, 2.38, -0.04, 'liso', MB);
  }
  for (let j = 1; j < 6; j++) {
    const y = 0.5 + 1.88 * j / 6;
    pano('frente', 6.12, 7.38, y - 0.02, y + 0.02, -0.045, 'liso', MB);
  }
  // wide window
  ventana('frente', 9.1, 12.8, 1.5, 2.48, 0, { vidrio: VI, marco: VE, grosor: 0.14, saliente: 0.1 });
  for (let i = 0; i <= 5; i++) {
    const x = 9.27 + 3.36 * i / 5;
    pano('frente', x - 0.03, x + 0.03, 1.64, 2.34, -0.05, 'liso', MB);
  }

  // ---------- Main facade, upper floor ----------
  ventana('frente', R0 + 0.05, R1 - 0.05, 3.42, 4.98, RZ, { vidrio: VI, marco: MB, grosor: 0.08, saliente: 0.08, nx: 4 });
  caja(R0, R1, 3.36, 3.42, -0.05, RZ, 'liso', VE);
  caja(R0 + 0.6, R1 + 0.1, Y2, 3.08, -0.42, 0, 'liso', BL);
  aviso('frente', 0.75, 1.25, 3.05, 3.32, -0.02, 'CALLE 105 CARRERA 45A', { fondo: 0x1f4a3a, tinta: 0xffffff });

  // ---------- Left facade ----------
  const rejas = [[0.2, 3.2], [5.7, 8.5]];
  for (const [a, b] of rejas) {
    ventana('izq', a, b, 0.4, 2.48, 1.0, { vidrio: 0x3a4548, marco: VB, grosor: 0.12, saliente: 0.1, nx: 4, ny: 4 });
    caja(0.7, 1.0, 0.32, 0.42, a, b, 'liso', VB);
    caja(0.7, 1.0, 2.4, Y1, a, b, 'liso', VB);
    const n = 9;
    for (let i = 0; i <= n; i++) {
      const z = a + 0.04 + (b - a - 0.08) * i / n;
      caja(0.72, 0.95, 0.42, 2.4, z - 0.035, z + 0.035, 'liso', VB);
    }
  }
  const altas = [[0.45, 3.25], [5.6, 8.2]];
  for (const [a, b] of altas) {
    ventana('izq', a, b, 3.72, 5.05, 0.5, { vidrio: VI, marco: VE, grosor: 0.1, saliente: 0.12 });
    caja(0.3, 0.5, 3.64, 3.73, a - 0.06, b + 0.06, 'liso', VE);
    for (let i = 0; i <= 3; i++) {
      const z = a + 0.13 + (b - a - 0.26) * i / 3;
      pano('izq', z - 0.035, z + 0.035, 3.82, 4.95, 0.44, 'liso', MB);
    }
    for (let i = 1; i < 12; i++) {
      const z = a + 0.1 + (b - a - 0.2) * i / 12;
      pano('izq', z - 0.01, z + 0.01, 3.82, 4.95, 0.46, 'metal', 0xb9bdba);
    }
    for (let j = 1; j < 4; j++) {
      const y = 3.82 + 1.13 * j / 4;
      pano('izq', a + 0.1, b - 0.1, y - 0.01, y + 0.01, 0.46, 'metal', 0xb9bdba);
    }
  }
  // opened casements of the corner window
  for (const z of [0.42, 3.28]) {
    cuad([0.5, 3.78, z], [0.12, 3.78, z], [0.12, 5.0, z], [0.5, 5.0, z], 'vidrio', 0x9fb0b4);
    caja(0.09, 0.14, 3.75, 5.03, z - 0.025, z + 0.025, 'liso', MB);
    caja(0.14, 0.5, 3.75, 3.8, z - 0.025, z + 0.025, 'liso', MB);
    caja(0.14, 0.5, 4.98, 5.03, z - 0.025, z + 0.025, 'liso', MB);
  }

  // ---------- Upper right face (oblique, above the low wing) ----------
  const D = muro(14.6, 0, 17.8, 8.8);
  D.win(0.65, 3.3, 3.85, 5.0, 4, 3);
  D.win(5.9, 8.3, 3.85, 5.0, 4, 3);

  // ---------- Single-storey wing, oblique front ----------
  const G = muro(14.6, 0.1, 24.2, 2.9);
  const YP = 3.3;
  G.q(0, G.L, 0, YP, 0, 'concreto', BL);
  G.q(0, G.L, 3.0, YP, -0.25, 'concreto', BL);
  pano('der', 2.9, 8.8, 0, YP, 24.2, 'concreto', BL);
  pano('fondo', 14.6, 24.2, 0, YP, 8.8, 'concreto', BL);
  cuad([14.6, 3.0, 0.1], [24.2, 3.0, 2.9], [24.2, 3.0, 8.8], [14.6, 3.0, 8.8], 'concreto', GR);
  G.b(0, G.L - 0.05, Y1, Y2, 0.05, 'liso', VE);

  // garage door: four leaves of white slats
  const g0 = 1.9, g1 = 5.4;
  G.q(g0, g1, 0, 2.48, 0.01, 'liso', 0x4b5154);
  G.b(g0 - 0.08, g0, 0, Y1, 0.08, 'liso', MB);
  G.b(g1, g1 + 0.08, 0, Y1, 0.08, 'liso', MB);
  G.b(g0, g1, 2.38, Y1, 0.08, 'liso', MB);
  const hoja = (g1 - g0) / 4;
  for (let k = 0; k < 4; k++) {
    const s = g0 + hoja * k;
    G.b(s + 0.015, s + hoja - 0.015, 0.04, 0.5, 0.05, 'liso', MB);
    G.q(s + 0.015, s + hoja - 0.015, 2.2, 2.38, 0.05, 'liso', MB);
    for (let i = 0; i < 5; i++) {
      const c = s + 0.07 + (hoja - 0.14) * i / 4;
      G.q(c - 0.055, c + 0.055, 0.5, 2.2, 0.05, 'liso', MB);
    }
  }
  G.b(g0 + hoja * 2 - 0.02, g0 + hoja * 2 + 0.02, 0.04, 2.38, 0.075, 'liso', 0xc8cccc);

  // window beside the garage
  G.win(6.35, 7.75, 1.6, 2.38, 4, 1);

  // clay tile coping
  const s1 = G.L - 0.15;
  const c0 = 0.02, n = 40, w = (s1 - c0) / n;
  cuad(G.P(c0, 3.24, 0.28), G.P(s1, 3.24, 0.28), G.P(s1, 3.48, -0.3), G.P(c0, 3.48, -0.3), 'liso', TO);
  cuad(G.P(c0, 3.24, 0.28), G.P(s1, 3.24, 0.28), G.P(s1, 3.24, 0), G.P(c0, 3.24, 0), 'liso', TO);
  G.q(c0, s1, 3.24, 3.48, -0.3, 'liso', TO);
  for (let i = 0; i < n; i++) {
    const a = c0 + w * i, m = a + w / 2, b = a + w;
    const col = i % 3 === 0 ? 0xb5654a : TE;
    cuad(G.P(a, 3.25, 0.28), G.P(m, 3.34, 0.28), G.P(m, 3.58, -0.3), G.P(a, 3.49, -0.3), 'liso', col);
    cuad(G.P(m, 3.34, 0.28), G.P(b, 3.25, 0.28), G.P(b, 3.49, -0.3), G.P(m, 3.58, -0.3), 'liso', col);
  }

  // ---------- Roof equipment ----------
  const tanque = (cx, cz, r, h, col, tapa) => {
    const y = Y4 + 0.12;
    caja(cx - r, cx + r, Y4, y, cz - r, cz + r, 'concreto', GR);
    const N = 10;
    for (let i = 0; i < N; i++) {
      const a = Math.PI * 2 * i / N, b = Math.PI * 2 * (i + 1) / N;
      const p = (t, k, yy) => [cx + Math.cos(t) * r * k, yy, cz + Math.sin(t) * r * k];
      cuad(p(a, 0.85, y), p(b, 0.85, y), p(b, 1, y + h), p(a, 1, y + h), 'liso', col);
      cuad(p(a, 1, y + h), p(b, 1, y + h), p(b, 0.35, y + h + 0.14), p(a, 0.35, y + h + 0.14), 'liso', tapa);
    }
    caja(cx - r * 0.35, cx + r * 0.35, y + h, y + h + 0.17, cz - r * 0.35, cz + r * 0.35, 'liso', tapa);
  };
  tanque(12.2, 2.6, 0.55, 0.65, 0x2b2d2f, 0x3a3c3e);
  tanque(13.6, 6.2, 0.52, 0.65, 0x1f5fb8, 0x2f74cf);
  // TV antenna
  caja(8.98, 9.02, Y4, 7.6, 2.18, 2.22, 'metal', 0x6b6e70);
  caja(8.5, 9.5, 7.3, 7.33, 2.185, 2.215, 'metal', 0x6b6e70);
  for (let i = 0; i < 5; i++) {
    const x = 8.55 + i * 0.22, l = 0.2 + i * 0.05;
    caja(x - 0.01, x + 0.01, 7.3, 7.33, 2.2 - l, 2.2 + l, 'metal', 0x6b6e70);
  }
}
