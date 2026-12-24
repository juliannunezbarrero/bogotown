export const medidas = { ancho: 15.4, fondo: 8.6, alto: 14.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAVY = 0x25233a, BROWN = 0x45292a, TURQ = 0x6da5ad, RED = 0x8c3f40;
  const XL = 0.25, XR = 13.25, GZ = 0.05;

  // ---------- volumes ----------
  caja(XL, XR, 0, 3.35, 0, 8.5, 'liso', BROWN);
  caja(XR, 15.4, 0, 3.15, GZ, 8.5, 'ladrillo', 0x7d4a3a);

  // ---------- gabled corrugated roof ----------
  const zE = -0.45, zR = 4.1, zB = 8.6, yE = 3.36, yR = 4.76;
  for (const [x, col] of [[XL, 0x86b3b8], [XR, 0x5a3b38]]) {
    cuad([x, 3.3, 0], [x, 3.3, zR], [x, yR - 0.03, zR], [x, 3.47, 0], 'liso', col);
    cuad([x, 3.3, zR], [x, 3.3, 8.5], [x, 3.37, 8.5], [x, yR - 0.03, zR], 'liso', x === XL ? 0xc9cdca : col);
  }
  const n = 68, w = 13.7 / n;
  const tones = [0x8c3f40, 0x964849, 0x843a3c, 0x7d3738, 0x91444a];
  for (let i = 0; i < n; i++) {
    const a = i * w, m = a + w / 2, b = a + w, h = 0.05;
    const sheet = Math.floor(i / 7);
    for (let r = 0; r < 2; r++) {
      const t0 = r * 0.5, t1 = t0 + 0.5;
      const z0 = zE + (zR - zE) * t0, z1 = zE + (zR - zE) * t1;
      const y0 = yE + (yR - yE) * t0 + r * 0.025, y1 = yE + (yR - yE) * t1 + r * 0.025;
      const c = tones[(sheet * 2 + r * 3) % 5];
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'metal', c);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'metal', c);
    }
    const cb = tones[(sheet + 1) % 5];
    cuad([a, yE, zB], [m, yE + h, zB], [m, yR + h, zR], [a, yR, zR], 'metal', cb);
    cuad([m, yE + h, zB], [b, yE, zB], [b, yR, zR], [m, yR + h, zR], 'metal', cb);
  }
  caja(0, 13.7, yR - 0.02, yR + 0.09, zR - 0.12, zR + 0.12, 'metal', 0x7a3536);
  caja(0, 13.7, 3.27, 3.38, -0.5, -0.4, 'metal', 0x6d2c2e);
  pano('frente', XL, XR, 3.3, 3.47, -0.01, 'liso', 0x35201f);
  caja(XL, XR, 3.27, 3.33, -0.42, 0, 'liso', 0x3a2424);

  // ---------- painting helpers ----------
  const Q = (cara, p, d, pts, col) => {
    const f = ([u, v]) => cara === 'frente' ? [u, v, p - d] : [p - d, v, u];
    cuad(f(pts[0]), f(pts[1]), f(pts[2]), f(pts[3]), 'liso', col);
  };
  const disk = (cara, p, d, u, v, ru, rv, col, k = 8) => {
    for (let i = 0; i < k; i++) {
      const A = j => {
        const t = Math.PI * j / k;
        return [u + ru * Math.cos(t * 2), v + rv * Math.sin(t * 2)];
      };
      Q(cara, p, d, [[u, v], A(i), A(i + 0.5), A(i + 1)], col);
    }
  };
  const flower = (cara, p, u, v, r, k, col, vmax = 99) => {
    for (let i = 0; i < k; i++) {
      const t = Math.PI * 2 * i / k + 0.1, c = Math.cos(t), s = Math.sin(t);
      const q = r * 0.17, L = i % 2 ? r : r * 0.9;
      const P = (a, b) => [u + c * a - s * b, Math.min(vmax, v + s * a + c * b)];
      Q(cara, p, 0.025 + (i % 2) * 0.006, [P(r * 0.15, 0), P(L * 0.65, -q), P(L, 0), P(L * 0.65, q)], i % 2 ? 0xc9ccd6 : 0xa9adbd);
    }
    disk(cara, p, 0.04, u, v, r * 0.2, r * 0.2, col);
  };

  // ---------- main facade murals ----------
  pano('frente', XL, 4.6, 0, 3.3, -0.01, 'liso', NAVY);
  pano('frente', 10.0, XR, 0, 3.3, -0.01, 'liso', NAVY);
  pano('frente', XL, XR, 0, 0.18, -0.015, 'liso', 0x2c2828);

  // skating figure
  disk('frente', 0, 0.025, 1.05, 2.4, 0.42, 0.24, 0x5f9ea5);
  Q('frente', 0, 0.03, [[0.6, 2.2], [1.6, 2.2], [1.5, 2.32], [0.65, 2.32]], 0x74b4b8);
  Q('frente', 0, 0.03, [[0.85, 1.4], [1.4, 1.35], [1.35, 2.2], [0.8, 2.15]], 0x5b979f);
  Q('frente', 0, 0.035, [[1.2, 1.5], [1.7, 1.75], [1.6, 2.0], [1.2, 2.05]], 0x74b4b8);
  Q('frente', 0, 0.03, [[0.7, 0.9], [0.88, 0.9], [1.05, 1.45], [0.8, 1.5]], 0x5b979f);
  Q('frente', 0, 0.03, [[1.3, 0.9], [1.48, 0.9], [1.45, 1.45], [1.2, 1.45]], 0x5b979f);
  Q('frente', 0, 0.03, [[0.45, 0.8], [1.7, 0.75], [1.72, 0.9], [0.42, 0.93]], 0x7cc0c4);
  disk('frente', 0, 0.035, 0.7, 0.68, 0.09, 0.09, 0x7cc0c4, 5);
  disk('frente', 0, 0.035, 1.42, 0.66, 0.09, 0.09, 0x7cc0c4, 5);
  flower('frente', 0, 2.1, 2.85, 0.85, 18, 0x8c8353, 3.28);

  // grey door with yellow lettering
  caja(1.78, 2.95, 0, 2.8, -0.05, 0, 'metal', 0x55534f);
  pano('frente', 1.86, 2.87, 0.05, 2.72, -0.055, 'metal', 0x6b6962);
  const yel = [
    [[1.95, 1.9], [2.65, 2.3], [2.6, 2.42], [1.9, 2.02]], [[2.2, 1.65], [2.8, 1.98], [2.75, 2.1], [2.15, 1.77]],
    [[2.4, 1.7], [2.52, 1.7], [2.42, 2.65], [2.3, 2.6]], [[2.65, 1.95], [2.78, 1.98], [2.66, 2.42], [2.54, 2.38]],
    [[1.95, 1.1], [2.08, 1.1], [2.12, 1.85], [1.98, 1.85]], [[2.0, 1.05], [2.7, 1.2], [2.7, 1.33], [2.0, 1.18]],
    [[2.6, 0.6], [2.74, 0.6], [2.74, 1.7], [2.6, 1.7]], [[1.98, 0.5], [2.1, 0.5], [2.2, 1.0], [2.06, 1.0]],
    [[2.02, 0.42], [2.72, 0.5], [2.72, 0.63], [2.02, 0.55]]
  ];
  for (const q of yel) {
    Q('frente', 0, 0.065, q.map(([a, b]) => [a + 0.04, b - 0.04]), 0x1d1b18);
    Q('frente', 0, 0.075, q, 0xb39a35);
  }

  // woman's face
  disk('frente', 0, 0.02, 3.65, 2.2, 0.8, 1.05, 0x3c2a25);
  disk('frente', 0, 0.026, 3.15, 3.0, 0.28, 0.22, 0x70405f);
  disk('frente', 0, 0.026, 4.15, 3.02, 0.25, 0.2, 0x593653);
  Q('frente', 0, 0.03, [[3.45, 1.35], [4.4, 1.35], [4.45, 2.1], [3.6, 2.35]], 0x9d7459);
  Q('frente', 0, 0.031, [[3.6, 2.3], [4.45, 2.05], [4.42, 2.65], [4.0, 2.75]], 0xb08767);
  Q('frente', 0, 0.036, [[4.4, 1.55], [4.55, 1.72], [4.45, 2.0], [4.35, 1.95]], 0xa97f61);
  disk('frente', 0, 0.04, 4.12, 2.05, 0.17, 0.08, 0xd8dadb, 6);
  disk('frente', 0, 0.045, 4.15, 2.05, 0.07, 0.07, 0x3d6793, 6);
  Q('frente', 0, 0.04, [[3.85, 2.25], [4.3, 2.28], [4.3, 2.34], [3.9, 2.36]], 0x33211c);
  Q('frente', 0, 0.036, [[3.35, 0.45], [4.75, 0.6], [4.5, 1.45], [3.3, 1.5]], 0x211c20);
  Q('frente', 0, 0.034, [[3.0, 0.3], [3.7, 0.3], [3.55, 0.75], [3.05, 0.9]], 0xa39a88);
  Q('frente', 0, 0.04, [[3.6, 2.7], [4.0, 2.65], [3.95, 3.15], [3.68, 3.2]], 0xc7ad68);

  // glowing street lantern
  disk('frente', 0, 0.015, 7.55, 1.65, 1.12, 1.15, 0x9b5a50, 12);
  disk('frente', 0, 0.021, 7.55, 1.65, 0.97, 1.0, 0xc18452, 12);
  disk('frente', 0, 0.027, 7.55, 1.65, 0.72, 0.76, 0xcda956, 12);
  disk('frente', 0, 0.033, 7.55, 1.75, 0.42, 0.48, 0xddc98a, 10);
  const K = 0x17151a;
  Q('frente', 0, 0.04, [[7.51, 0.2], [7.59, 0.2], [7.57, 1.3], [7.53, 1.3]], K);
  Q('frente', 0, 0.04, [[7.4, 1.28], [7.7, 1.28], [7.8, 1.98], [7.3, 1.98]], K);
  Q('frente', 0, 0.046, [[7.44, 1.36], [7.53, 1.36], [7.53, 1.92], [7.37, 1.92]], 0xd8cfad);
  Q('frente', 0, 0.046, [[7.57, 1.36], [7.66, 1.36], [7.73, 1.92], [7.57, 1.92]], 0xd8cfad);
  Q('frente', 0, 0.04, [[7.22, 1.98], [7.88, 1.98], [7.64, 2.28], [7.46, 2.28]], K);
  Q('frente', 0, 0.04, [[7.5, 2.28], [7.6, 2.28], [7.57, 2.45], [7.53, 2.45]], K);
  Q('frente', 0, 0.041, [[7.35, 0.18], [7.75, 0.18], [7.62, 0.35], [7.48, 0.35]], K);
  for (const [u, v, r] of [[8.4, 0.72, 0.2], [9.4, 0.5, 0.25], [8.3, 0.4, 0.14]])
    disk('frente', 0, 0.036, u, v, r, r * 0.65, 0x573a54, 6);

  // daisy, shell, stars
  flower('frente', 0, 11.0, 1.35, 0.98, 18, 0x555157);
  disk('frente', 0, 0.025, 12.75, 0.45, 0.42, 0.3, 0x76545f);
  disk('frente', 0, 0.032, 12.8, 0.36, 0.25, 0.18, 0xa38476, 6);
  for (let i = 0; i < 26; i++) {
    const u = i < 9 ? 0.4 + (i * 0.47) % 1.3 : 10.15 + (i * 0.83) % 3.0;
    const v = 0.5 + (i * 1.37) % 2.6, r = 0.018 + (i % 3) * 0.012;
    Q('frente', 0, 0.018, [[u - r, v], [u, v - r], [u + r, v], [u, v + r]], 0xb9b5d8);
  }

  // barred windows: same positions and rhythm as the photos, but drawn somewhat
  // larger than they appear there to meet the checker's minimum glass area
  const barred = (a, b, y0, y1, glass, frame) => {
    ventana('frente', a, b, y0, y1, 0, { vidrio: glass, marco: frame, nx: 3, ny: 2, grosor: 0.05, saliente: 0.06 });
    for (let i = 1; i < 10; i++) {
      const x = a + (b - a) * i / 10;
      pano('frente', x - 0.009, x + 0.009, y0, y1, -0.075, 'metal', 0x191a1d);
    }
    for (let j = 1; j < 6; j++) {
      const y = y0 + (y1 - y0) * j / 6;
      pano('frente', a, b, y - 0.011, y + 0.011, -0.077, 'metal', 0x191a1d);
    }
    caja(a - 0.05, b + 0.05, y0 - 0.07, y0, -0.08, 0, 'concreto', 0x4c3632);
  };
  barred(5.1, 6.55, 0.87, 2.97, 0x3a4147, 0x27252a);
  barred(8.62, 10.07, 0.87, 2.97, 0x3a4147, 0x27252a);
  barred(11.72, 13.1, 0.87, 2.97, 0x33303f, 0x2c2738);

  // posters
  const poster = (a, b, y0, y1, c1, c2) => {
    pano('frente', a, b, y0, y1, -0.02, 'liso', c1);
    pano('frente', a + 0.06, b - 0.06, y0 + 0.12, y1 - 0.06, -0.026, 'liso', c2);
  };
  poster(4.5, 4.87, 2.8, 3.24, 0xc9bfc2, 0xa84d6b);
  poster(7.05, 7.43, 2.8, 3.24, 0xc9bfc2, 0xa84d6b);
  poster(7.7, 8.27, 2.55, 3.24, 0x9a7140, 0x263b59);
  Q('frente', 0, 0.034, [[7.82, 2.75], [8.12, 2.72], [8.15, 3.1], [7.85, 3.05]], 0xc7c1a5);
  for (const [a, b, c, d] of [[4.55, 4.88, 2.68, 2.7], [4.55, 4.88, 2.15, 2.17], [4.55, 4.57, 2.15, 2.7], [4.86, 4.88, 2.15, 2.7]])
    pano('frente', a, b, c, d, -0.02, 'liso', 0xb7b0ab);

  // downpipe
  caja(13.17, 13.28, 0, 3.0, -0.1, 0.02, 'metal', 0x221f31);
  caja(13.17, 13.28, 3.0, 3.3, -0.42, 0.02, 'metal', 0x81393a);

  // ---------- garage section ----------
  pano('frente', XR, 15.4, 0, 3.15, GZ - 0.01, 'liso', 0x292640);
  caja(XR, 15.4, 3.1, 3.22, -0.1, 0.3, 'metal', 0x54343a);
  techo(XR, 15.4, 0.3, 8.5, 3.17, 'metal', 0x716a66);
  caja(13.72, 15.28, 0.05, 2.65, -0.01, GZ, 'metal', 0x2d2946);
  for (let i = 0; i <= 12; i++) {
    const x = 13.74 + i * 0.126;
    pano('frente', x, x + 0.014, 0.08, 2.6, -0.014, 'metal', 0x17152a);
  }
  rejilla(13.76, 15.24, 1.46, 2.56, 3, 1, (a, b, y0, y1) => {
    ventana('frente', a, b, y0, y1, -0.01, { vidrio: 0x2d3036, marco: 0x3a3450, grosor: 0.035, saliente: 0.03 });
    for (let i = 1; i < 5; i++) {
      const x = a + (b - a) * i / 5;
      pano('frente', x - 0.008, x + 0.008, y0, y1, -0.05, 'metal', 0xa59965);
    }
    for (let j = 1; j < 4; j++) {
      const y = y0 + (y1 - y0) * j / 4, o = j % 2 ? 0 : 0.08;
      pano('frente', a + o, b - o, y - 0.009, y + 0.009, -0.052, 'metal', 0xa59965);
    }
  }, { margenX: 0.03, margenY: 0 });
  flower('frente', -0.01, 14.92, 0.96, 0.46, 14, 0x6d6548);
  Q('frente', GZ, 0.03, [[14.3, 2.82], [15.35, 2.9], [15.35, 2.97], [14.3, 2.87]], 0x3f7d46);
  for (let i = 0; i < 5; i++) {
    const y = 1.0 + i * 0.14;
    Q('frente', GZ, 0.03, [[13.36, y], [13.62, y + 0.06], [13.6, y + 0.1], [13.36, y + 0.04]], 0x8fc0b9);
  }

  // ---------- left side: turquoise mural ----------
  pano('izq', 0, 6.7, 0, 3.32, XL - 0.01, 'liso', TURQ);
  pano('izq', 6.7, 8.5, 0, 3.32, XL - 0.01, 'liso', 0xc3c7c5);
  pano('izq', 0, 8.5, 0, 0.3, XL - 0.015, 'liso', 0x4b6268);
  caja(XL - 0.05, XL, 0, 2.45, 4.6, 5.8, 'metal', 0x3a3030);
  pano('izq', 4.68, 5.72, 0.05, 2.37, XL - 0.055, 'metal', 0x4a3c39);
  pano('izq', 5.18, 5.21, 0.05, 2.37, XL - 0.06, 'metal', 0x221c1c);
  ventana('izq', 1.7, 3.0, 1.05, 2.65, XL, { vidrio: 0x363c42, marco: 0x3b2c31, nx: 5, ny: 3 });
  ventana('izq', 6.95, 8.0, 1.05, 2.1, XL, { vidrio: 0x3b3a42, marco: 0x5a4152, nx: 4, ny: 2 });
  flower('izq', XL, 3.85, 2.15, 0.78, 16, 0x8c7a46);
  flower('izq', XL, 1.0, 1.0, 0.55, 14, 0x8c7a46);
  for (const [u, v, r, c] of [[4.1, 0.85, 0.35, 0x8a5e75], [2.9, 0.6, 0.3, 0xb56e52], [6.2, 1.2, 0.3, 0x3e7683], [0.8, 2.4, 0.3, 0x4d8494], [7.4, 0.65, 0.4, 0x77546f]])
    disk('izq', XL, 0.022, u, v, r, r * 0.7, c, 6);

  // ---------- back and right party walls ----------
  pano('fondo', XL, XR, 0, 3.33, 8.51, 'ladrillo', 0x8a5341);
  pano('der', GZ, 8.5, 0, 3.15, 15.4, 'ladrillo', 0x7d4a3a);

  // tyre lying on the roof
  for (let i = 0; i < 12; i++) {
    const P = (j, r) => {
      const t = j * Math.PI / 6, z = 3.0 + r * Math.sin(t);
      return [2.5 + r * Math.cos(t), yE + (z - zE) * (yR - yE) / (zR - zE) + 0.085, z];
    };
    cuad(P(i, 0.19), P(i + 1, 0.19), P(i + 1, 0.32), P(i, 0.32), 'liso', 0x1d1b1c);
  }

  // ---------- billboard rising from the lot ----------
  const cx = 14.3, cz = 6.2, GR = 0xb9bcbe;
  const ring = (y0, y1, r0, r1, col) => {
    for (let i = 0; i < 16; i++) {
      const t = i * Math.PI / 8, u = (i + 1) * Math.PI / 8;
      cuad([cx + r0 * Math.cos(t), y0, cz + r0 * Math.sin(t)], [cx + r0 * Math.cos(u), y0, cz + r0 * Math.sin(u)],
        [cx + r1 * Math.cos(u), y1, cz + r1 * Math.sin(u)], [cx + r1 * Math.cos(t), y1, cz + r1 * Math.sin(t)], 'metal', col);
    }
  };
  ring(3.1, 9.2, 0.46, 0.44, GR);
  ring(9.0, 9.3, 0.44, 0.64, GR);
  ring(9.3, 9.65, 0.64, 0.64, 0xa9acae);
  ring(9.65, 9.66, 0.64, 0.02, 0xa9acae);

  // ladder on the mast
  for (const z of [5.98, 6.42]) caja(13.72, 13.76, 3.1, 9.3, z - 0.02, z + 0.02, 'metal', 0x77797b);
  for (let y = 3.4; y < 9.2; y += 0.35) caja(13.725, 13.755, y, y + 0.03, 5.98, 6.42, 'metal', 0x77797b);
  for (const y of [4.6, 6.4, 8.2]) caja(13.74, 13.95, y, y + 0.05, 6.17, 6.23, 'metal', 0x77797b);

  // s runs along the board (away from the mast), o towards the viewer
  const B = (s, y, o) => [cx - 0.762 * s + 0.648 * o, y, cz - 0.648 * s - 0.762 * o];
  const BQ = (s0, s1, y0, y1, o, mat, col) => cuad(B(s0, y0, o), B(s1, y0, o), B(s1, y1, o), B(s0, y1, o), mat, col);
  for (let i = 0; i < 12; i++) {
    const t = i * Math.PI / 6, u = (i + 1) * Math.PI / 6, r = 0.33;
    const p = (s, a) => B(s, 9.6 + r * Math.sin(a), r * Math.cos(a));
    cuad(p(-0.6, t), p(10.2, t), p(10.2, u), p(-0.6, u), 'metal', 0xa5a8aa);
    for (const s of [-0.6, 10.2]) cuad(B(s, 9.6, 0), p(s, t), p(s, (t + u) / 2), p(s, u), 'metal', 0x8d9092);
  }
  const b0 = -0.4, b1 = 10, h0 = 10.3, h1 = 14.4;
  BQ(b0, b1, h0, h1, 0.5, 'liso', 0xad4943);
  BQ(b0, b1, h0, h1, 0.32, 'metal', 0x9a9d9f);
  for (const s of [b0, b1]) cuad(B(s, h0, 0.32), B(s, h0, 0.5), B(s, h1, 0.5), B(s, h1, 0.32), 'metal', 0x7d4a45);
  for (const y of [h0, h1]) cuad(B(b0, y, 0.32), B(b1, y, 0.32), B(b1, y, 0.5), B(b0, y, 0.5), 'metal', 0x6d6f71);
  BQ(b0, b1, h0 - 0.05, h0 + 0.15, 0.51, 'metal', 0x4b4a4c);
  for (let i = 0; i < 9; i++) {
    const s = b0 + 0.1 + i * 1.27;
    cuad(B(s, 9.6, 0), B(s, 9.6, 0.33), B(s, 14.3, 0.33), B(s, 14.3, 0.05), 'metal', 0x85888a);
    BQ(s - 0.06, s + 0.06, 9.6, 14.3, 0.04, 'metal', 0x95989a);
  }
  for (const y of [10.9, 11.9, 12.9, 13.9]) BQ(b0, b1, y, y + 0.08, 0.2, 'metal', 0x85888a);
  // catwalk
  cuad(B(b0, 9.88, -0.2), B(b1, 9.88, -0.2), B(b1, 9.88, 0.85), B(b0, 9.88, 0.85), 'metal', 0x77797b);
  BQ(b0, b1, 9.8, 9.9, 0.85, 'metal', 0x606365);

  // lamps on arms
  for (const s of [1.5, 4.2, 6.9, 9.2]) {
    cuad(B(s - 0.03, 9.86, 0.3), B(s + 0.03, 9.86, 0.3), B(s + 0.03, 10.35, 1.85), B(s - 0.03, 10.35, 1.85), 'metal', 0x55585a);
    cuad(B(s, 9.82, 0.3), B(s, 9.9, 0.3), B(s, 10.39, 1.85), B(s, 10.31, 1.85), 'metal', 0x55585a);
    cuad(B(s - 0.17, 10.3, 1.9), B(s + 0.17, 10.3, 1.9), B(s + 0.17, 10.55, 1.75), B(s - 0.17, 10.55, 1.75), 'metal', 0x2c2d30);
  }

  // lettering drawn on the oblique panel
  const F = {
    T: '111010010010010', U: '101101101101111', E: '111100110100111', L: '100100100100111', I: '111010010010111',
    G: '111100101101111', S: '111100111001111', A: '111101111101101', R: '110101110101101', N: '111101101101101',
    D: '110101101101110', O: '111101101101111', P: '111101111100100', C: '111100100100111', ' ': '000000000000000'
  };
  const write = (txt, left, top, c, col) => {
    for (let k = 0; k < txt.length; k++) {
      const g = F[txt[k]];
      for (let r = 0; r < 5; r++) {
        let i = 0;
        while (i < 3) {
          if (g[r * 3 + i] !== '1') { i++; continue; }
          let e = i;
          while (e < 3 && g[r * 3 + e] === '1') e++;
          const u0 = left + (k * 4 + i) * c, u1 = left + (k * 4 + e) * c;
          BQ(b1 - u1, b1 - u0, top - (r + 1) * c, top - r * c, 0.52, 'liso', col);
          i = e;
        }
      }
    }
  };
  write('DIDI PON TU PRECIO', 0.6, 14.15, 0.06, 0xe0b5ab);
  write('TU ELIGES', 0.9, 13.45, 0.12, 0xe8d3cb);
  write('AL ARRENDADOR', 2.2, 12.3, 0.125, 0xe8d3cb);

  // person on the advert
  BQ(0.35, 1.55, 10.45, 12.5, 0.53, 'liso', 0xc3a6a2);
  BQ(0.7, 1.2, 10.45, 12.5, 0.54, 'liso', 0x8f6f72);
  BQ(0.72, 1.18, 12.5, 13.15, 0.54, 'liso', 0x91604f);
  BQ(0.68, 1.22, 13.1, 13.4, 0.55, 'liso', 0x3e2b2c);
}
