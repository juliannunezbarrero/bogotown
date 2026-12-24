export const medidas = { ancho: 27.7, fondo: 19.6, alto: 9.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WHITE = 0xd8d9d7, BLUE = 0x3373c6, DBLUE = 0x285ca3, BLACK = 0x292a2d, FRAME = 0x34373b;
  const GLASS = 0x3c474e, GLASS2 = 0x55646c, RED = 0xc9302f, ORANGE = 0xe98a3a, PAPER = 0xf1f1ee;
  const SIGN = 0x1f6dbd, NAVY = 0x1d3f7c;
  const H = 9, BASE = 2.9, ROW = (H - BASE) / 17;
  const BAND = H - 3 * ROW, OPEN = BASE + 4 * ROW, HOOD = BASE + 10 * ROW;

  // ---- oblique wall faces: s along the wall, y up, d outward
  const cara = (ox, oz, ex, ez) => {
    const L = Math.hypot(ex - ox, ez - oz), ux = (ex - ox) / L, uz = (ez - oz) / L;
    const P = (s, y, d) => [ox + ux * s + uz * d, y, oz + uz * s - ux * d];
    const q = (a0, a1, y0, y1, d, m, c) => cuad(P(a0, y0, d), P(a1, y0, d), P(a1, y1, d), P(a0, y1, d), m, c);
    const b = (a0, a1, y0, y1, d0, d1, m, c) => {
      q(a0, a1, y0, y1, d1, m, c);
      cuad(P(a0, y0, d0), P(a0, y0, d1), P(a0, y1, d1), P(a0, y1, d0), m, c);
      cuad(P(a1, y0, d1), P(a1, y0, d0), P(a1, y1, d0), P(a1, y1, d1), m, c);
      cuad(P(a0, y1, d1), P(a1, y1, d1), P(a1, y1, d0), P(a0, y1, d0), m, c);
      cuad(P(a0, y0, d0), P(a1, y0, d0), P(a1, y0, d1), P(a0, y0, d1), m, c);
    };
    const win = (a0, a1, y0, y1, d, nx, ny, g, f) => {
      const t = 0.06;
      q(a0, a1, y0, y1, d, 'vidrio', g);
      b(a0, a1, y0, y0 + t, d, d + 0.06, 'metal', f);
      b(a0, a1, y1 - t, y1, d, d + 0.06, 'metal', f);
      for (let i = 0; i <= nx; i++) {
        const s = a0 + (a1 - a0 - t) * i / nx;
        b(s, s + t, y0 + t, y1 - t, d, d + 0.06, 'metal', f);
      }
      for (let j = 1; j < ny; j++) {
        const y = y0 + (y1 - y0) * j / ny;
        b(a0 + t, a1 - t, y - t / 2, y + t / 2, d, d + 0.05, 'metal', f);
      }
    };
    return { L, P, q, b, win };
  };
  const F = cara(0.1, 0.05, 27.4, 4.75);
  const R = cara(27.4, 4.75, 26.95, 19.5);
  const B = cara(26.95, 19.5, 0.1, 19.5);
  const I = cara(0.1, 19.5, 0.1, 0.05);

  // ---- lettering made of flat strokes (so it follows the oblique walls)
  const SEG = {
    a: [0, 4.2, 3, 5], b: [2.2, 2.1, 3, 5], c: [2.2, 0, 3, 2.9], d: [0, 0, 3, 0.8],
    e: [0, 0, 0.8, 2.9], f: [0, 2.1, 0.8, 5], g: [0, 2.1, 3, 2.9], h: [1.1, 0, 1.9, 5],
    l: [1.1, 0, 1.9, 2.9], p: [0, 0, 0.8, 0.8]
  };
  const DIAG = { k: [0.9, 2.3, 2.5, 0], m: [0.3, 5, 2.7, 0], n: [2.6, 4.4, 0.4, 0.6], v: [0.4, 5, 1.5, 2.6], w: [2.6, 5, 1.5, 2.6] };
  const GL = {
    '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abcdg', '4': 'fgbc', '5': 'afgcd', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg',
    '.': 'p', '$': 'afgcdh', A: 'abcefg', B: 'abcdefg', C: 'adef', D: 'abcdef', E: 'adefg', F: 'aefg', G: 'acdef', H: 'bcefg',
    I: 'h', L: 'def', M: 'bcefvw', N: 'bcefm', O: 'abcdef', R: 'abefgk', S: 'afgcd', T: 'ah', U: 'bcdef', Y: 'fgbl', Z: 'adn'
  };
  const texto = (W, a0, a1, y0, h, d, str, c) => {
    let n = 0;
    for (const ch of str) n += ch === '.' ? 1.5 : ch === ' ' ? 2 : 3.8;
    const kx = (a1 - a0) / (n - 0.8), ky = h / 5;
    let x = 0;
    for (const ch of str) {
      const g = GL[ch] || '';
      for (const k of g) {
        if (SEG[k]) {
          const r = SEG[k];
          W.q(a0 + (x + r[0]) * kx, a0 + (x + r[2]) * kx, y0 + r[1] * ky, y0 + r[3] * ky, d, 'liso', c);
        } else {
          const r = DIAG[k], t = 0.45;
          cuad(W.P(a0 + (x + r[0] - t) * kx, y0 + r[1] * ky, d), W.P(a0 + (x + r[0] + t) * kx, y0 + r[1] * ky, d),
            W.P(a0 + (x + r[2] + t) * kx, y0 + r[3] * ky, d), W.P(a0 + (x + r[2] - t) * kx, y0 + r[3] * ky, d), 'liso', c);
        }
      }
      x += ch === '.' ? 1.5 : ch === ' ' ? 2 : 3.8;
    }
  };
  // Fiotti logo: 14.4 units wide, 5 high; last field = 1 for the "tt"
  const LOGO = [
    [0, 0, 1, 5, 0], [1, 4.1, 3, 5, 0], [1, 2.2, 2.6, 3.1, 0],
    [3.5, 0, 4.4, 3.3, 0], [3.5, 3.9, 4.4, 4.8, 0],
    [4.9, 0, 5.8, 3.4, 0], [7, 0, 7.9, 3.4, 0], [5.8, 0, 7, 0.8, 0], [5.8, 2.6, 7, 3.4, 0],
    [8.9, 0, 9.8, 4.8, 1], [8.3, 2.6, 10.5, 3.4, 1], [9.8, 0, 10.5, 0.8, 1],
    [11.4, 0, 12.3, 4.8, 1], [10.8, 2.6, 13, 3.4, 1], [12.3, 0, 13, 0.8, 1],
    [13.5, 0, 14.4, 3.3, 0], [13.5, 3.9, 14.4, 4.8, 0]
  ];
  const logo = (W, a, y, h, d, dep, c1, c2) => {
    const k = h / 5;
    for (const r of LOGO) {
      const c = r[4] ? c2 : c1;
      if (dep > 0) W.b(a + r[0] * k, a + r[2] * k, y + r[1] * k, y + r[3] * k, d, d + dep, 'liso', c);
      else {
        const X = (u, v) => W.P(a + (u + v * 0.2) * k, y + v * k, d);
        cuad(X(r[0], r[1]), X(r[2], r[1]), X(r[2], r[3]), X(r[0], r[3]), 'liso', c);
      }
    }
  };

  // ---- inner solid mass
  for (const [x0, x1] of [[0.4, 7], [7, 14], [14, 21], [21, 25.6]])
    caja(x0, x1, 0, 8.45, 0.05 + 0.1722 * x1 + 0.9, 19.2, 'concreto', 0x8c8c89);

  // ---- main facade walls
  const T = -0.4;
  F.b(0, F.L, OPEN, H, T, 0, 'liso', WHITE);
  F.b(0, 5.4, 0, BASE, T, 0, 'liso', BLACK);
  F.b(0, 5.4, BASE, OPEN, T, 0, 'liso', WHITE);
  F.b(8.4, 8.8, 0, 2.45, T, 0, 'liso', BLACK);
  F.b(8.4, 20.3, 2.45, OPEN, T, 0, 'liso', BLACK);
  F.b(8.36, 8.52, BASE, OPEN, T, 0.05, 'liso', WHITE);
  F.b(12.4, 13.3, 0, 2.45, T, 0, 'liso', BLACK);
  F.b(16.2, 17.0, 0, 2.45, T, 0, 'liso', BLACK);
  F.b(19.7, 20.3, 0, 2.45, T, 0, 'liso', BLACK);
  F.b(23.5, F.L, 0, BASE, T, 0, 'liso', BLACK);
  F.b(23.5, F.L, BASE, OPEN, T, 0, 'liso', WHITE);

  // ---- puffed horizontal cladding
  const fila = (W, a0, a1, y, c) => {
    const ym = y + ROW * 0.5, y1 = y + ROW;
    cuad(W.P(a0, y, 0.015), W.P(a1, y, 0.015), W.P(a1, ym, 0.08), W.P(a0, ym, 0.08), 'liso', c);
    cuad(W.P(a0, ym, 0.08), W.P(a1, ym, 0.08), W.P(a1, y1, 0.015), W.P(a0, y1, 0.015), 'liso', c);
  };
  for (let k = 0; k < 17; k++) {
    const y = BASE + k * ROW;
    if (k >= 10) fila(F, 0, F.L, y, k >= 14 ? BLUE : WHITE);
    else if (k >= 4) { fila(F, 0, 8.5, y, WHITE); fila(F, 20.1, F.L, y, WHITE); }
    else { fila(F, 0, 5.4, y, WHITE); fila(F, 23.5, F.L, y, WHITE); }
  }
  for (const [s, y] of [[1.75, BASE], [5.45, OPEN], [9.15, HOOD], [12.85, HOOD], [16.55, HOOD], [20.25, OPEN], [23.95, BASE]]) {
    F.b(s - 0.014, s + 0.014, y, BAND, 0, 0.083, 'liso', 0xb0b2b3);
    F.b(s - 0.014, s + 0.014, BAND, H, 0, 0.083, 'liso', DBLUE);
  }
  F.b(0, 0.14, BASE, H, 0, 0.1, 'liso', 0xe2e3e1);
  F.b(F.L - 0.08, F.L, BASE, H, 0, 0.09, 'liso', 0xc9cbcb);
  F.b(0, 5.4, BASE - 0.05, BASE, 0, 0.08, 'metal', 0xa4a6a6);
  F.b(23.5, F.L, BASE - 0.05, BASE, 0, 0.08, 'metal', 0xa4a6a6);

  // ---- big poster on the left
  F.b(0.6, 4.95, 1.4, 4.25, 0, 0.24, 'metal', 0x202225);
  F.q(0.74, 4.81, 1.54, 4.11, 0.26, 'liso', PAPER);
  F.q(0.74, 3.05, 1.54, 4.11, 0.275, 'liso', 0x6d5946);
  F.q(0.74, 3.05, 1.54, 2.25, 0.29, 'liso', 0x2d2c2e);
  F.q(1.5, 2.9, 2.95, 3.65, 0.29, 'liso', 0xa98a62);
  for (let i = 0; i < 4; i++) F.q(1.55 + i * 0.34, 1.8 + i * 0.34, 2.85, 3.55, 0.305, 'liso', i % 2 ? 0x59493b : 0xc7ab80);
  F.q(0.95, 1.75, 2.1, 2.55, 0.305, 'liso', 0x4b4d50);
  F.q(2.0, 2.3, 2.1, 2.6, 0.305, 'liso', 0x4d8d92);
  F.q(2.45, 2.75, 2.1, 2.6, 0.305, 'liso', 0x4d8d92);
  F.q(0.85, 1.75, 3.62, 4.0, 0.305, 'liso', PAPER);
  logo(F, 0.92, 3.7, 0.24, 0.32, 0, NAVY, NAVY);
  texto(F, 0.95, 1.6, 3.4, 0.16, 0.305, 'MAX', ORANGE);
  texto(F, 3.3, 4.5, 3.32, 0.13, 0.28, 'RECLINABLES', NAVY);
  F.q(3.15, 4.65, 2.78, 3.2, 0.28, 'liso', ORANGE);
  texto(F, 3.25, 4.55, 2.87, 0.24, 0.295, '$999.000', PAPER);
  for (const [s, y] of [[4.35, 3.65], [3.2, 2.2], [3.75, 2.3], [4.35, 2.1], [3.45, 1.93]])
    F.q(s, s + 0.32, y, y + 0.25, 0.28, 'liso', ORANGE);
  F.q(2.35, 3.75, 1.58, 1.82, 0.31, 'liso', SIGN);
  F.q(3.9, 4.78, 1.57, 1.88, 0.28, 'liso', NAVY);
  logo(F, 4.0, 1.62, 0.22, 0.295, 0, PAPER, PAPER);
  F.b(0.25, 0.5, 3.1, 3.2, 0, 0.45, 'metal', 0x3a3b3d);
  F.b(5.05, 5.3, 3.35, 3.47, 0, 0.45, 'metal', 0x3a3b3d);

  // ---- tall shopfront openings either side of the bay
  const alto = (a0, a1) => {
    F.b(a0, a1, 0, 0.12, T, -0.08, 'liso', BLACK);
    F.win(a0, a1, 0.12, 2.6, -0.2, 2, 1, GLASS, FRAME);
    F.b(a0, a1, 2.6, 2.85, T, -0.1, 'metal', FRAME);
    F.win(a0, a1, 2.85, OPEN, -0.2, 2, 1, GLASS, FRAME);
  };
  alto(5.4, 8.36);
  alto(20.3, 23.5);
  F.q(5.5, 6.3, 0.22, 0.95, -0.12, 'liso', RED);
  texto(F, 5.68, 6.12, 0.4, 0.36, -0.1, '30', PAPER);
  F.q(7.05, 7.5, 1.55, 2.45, -0.12, 'liso', 0xdfe7ee);
  F.q(7.1, 7.45, 2.2, 2.38, -0.1, 'liso', SIGN);
  F.q(7.13, 7.42, 1.75, 1.95, -0.1, 'liso', 0xd97b78);
  F.q(22.15, 23.4, 2.1, 2.52, -0.12, 'liso', PAPER);
  texto(F, 22.3, 23.25, 2.2, 0.22, -0.1, 'ZABRA', NAVY);

  // ---- ground floor under the bay
  F.b(8.8, 12.4, 0, 0.05, T, -0.02, 'metal', 0x8e9091);
  F.win(8.8, 10.0, 0.05, 2.45, -0.2, 1, 1, GLASS2, 0xb4b7b8);
  F.win(10.0, 11.2, 0.05, 2.45, -0.34, 2, 1, 0x20262a, 0x6b6e70);
  F.win(11.2, 12.4, 0.05, 2.45, -0.2, 1, 1, GLASS2, 0xb4b7b8);
  F.q(9.1, 9.65, 0.35, 1.7, -0.17, 'liso', 0x9fc0dc);
  F.q(9.18, 9.57, 1.25, 1.55, -0.15, 'liso', SIGN);
  for (let i = 0; i < 3; i++) F.q(11.4 + i * 0.27, 11.6 + i * 0.27, 1.6, 1.78, -0.17, 'liso', i === 1 ? 0x7fc0b0 : 0x5fa6d8);
  for (const [a0, a1] of [[13.3, 16.2], [17.0, 19.7]]) {
    F.b(a0, a1, 0, 0.12, T, -0.08, 'liso', BLACK);
    F.win(a0, a1, 0.12, 2.45, -0.2, 2, 1, GLASS, FRAME);
    for (let i = 0; i < 7; i++) {
      const s = a0 + 0.2 + i * 0.37, y = 2.22 - 0.05 * (3 - Math.abs(i - 3));
      cuad(F.P(s, y, -0.12), F.P(s + 0.22, y, -0.12), F.P(s + 0.11, y - 0.24, -0.12), F.P(s + 0.11, y - 0.24, -0.12), 'liso', i % 2 ? 0x31588f : 0xd9703a);
    }
  }
  F.q(18.7, 19.5, 0.25, 0.95, -0.12, 'liso', RED);
  texto(F, 18.88, 19.32, 0.42, 0.36, -0.1, '30', PAPER);
  F.q(8.52, 8.7, 2.05, 2.25, 0.02, 'liso', PAPER);
  F.q(16.5, 16.7, 2.05, 2.25, 0.02, 'liso', PAPER);

  // ---- projecting display bay
  const b0 = 8.5, b1 = 20.1, D = 0.8, w3 = (b1 - b0) / 3;
  F.b(b0, b1, 2.5, 2.95, 0, D + 0.06, 'liso', 0x303236);
  F.b(b0, b1, 5.1, 6.0, 0, D, 'liso', FRAME);
  F.b(b0 - 0.1, b1 + 0.1, 5.98, HOOD, 0, D + 0.2, 'liso', 0xd2d3d1);
  F.b(b0 - 0.14, b1 + 0.14, HOOD - 0.05, HOOD + 0.02, 0, D + 0.24, 'metal', 0xb9bbbb);
  for (const s of [b0 + 0.03, b1 - 0.03]) {
    cuad(F.P(s, 2.95, 0), F.P(s, 2.95, D - 0.05), F.P(s, 5.1, D - 0.05), F.P(s, 5.1, 0), 'vidrio', GLASS);
    F.b(s - 0.03, s + 0.03, 2.95, 5.1, 0, 0.08, 'metal', FRAME);
  }
  for (let i = 0; i < 3; i++) {
    const a = b0 + i * w3;
    F.win(a, a + w3, 2.95, 5.1, D - 0.05, 1, 1, i === 1 ? 0x5d6b72 : GLASS2, FRAME);
    F.q(a + 0.07, a + w3 - 0.07, 5.22, 5.95, D + 0.025, 'liso', i === 1 ? 0xdfe6e9 : SIGN);
  }
  for (let i = 0; i <= 3; i++) {
    const s = b0 + i * w3, h0 = i === 0 ? 0 : i === 3 ? 0.14 : 0.07;
    F.b(s - h0, s - h0 + 0.14, 2.95, 6.0, D - 0.06, D + 0.05, 'metal', FRAME);
  }
  // price signs
  const precios = (a, t1, p1, t2, p2) => {
    const d = D + 0.045;
    texto(F, a + 0.2, a + 1.35, 5.72, 0.13, d, t1, PAPER);
    texto(F, a + 0.2, a + 1.38, 5.32, 0.31, d, p1, PAPER);
    texto(F, a + 2.35, a + 3.5, 5.76, 0.13, d, t2, PAPER);
    texto(F, a + 2.35, a + 3.63, 5.38, 0.31, d, p2, PAPER);
    // round badge with armchair
    const cx = a + 1.86, cy = 5.585;
    for (let k = 0; k < 6; k++) {
      const t = k * Math.PI / 6, u = t + Math.PI / 6, r = 0.35;
      cuad(F.P(cx, cy, d), F.P(cx + r * Math.cos(2 * t), cy + r * Math.sin(2 * t), d),
        F.P(cx + r * Math.cos(t + u), cy + r * Math.sin(t + u), d),
        F.P(cx + r * Math.cos(2 * u), cy + r * Math.sin(2 * u), d), 'liso', 0xbcd6ea);
    }
    F.q(cx - 0.2, cx + 0.2, cy - 0.16, cy + 0.02, d + 0.015, 'liso', PAPER);
    F.q(cx - 0.13, cx + 0.13, cy + 0.02, cy + 0.2, d + 0.015, 'liso', PAPER);
  };
  precios(b0, 'RECLINABLES', '949.900', 'SOFA CAMAS', '729.900');
  precios(b0 + 2 * w3, 'COMEDORES', '849.900', 'SOFAS', '999.900');
  logo(F, b0 + w3 + 1.17, 5.4, 0.48, D + 0.045, 0, NAVY, NAVY);
  F.q(b0 + w3 + 1.35, b0 + w3 + 2.5, 5.29, 5.32, D + 0.045, 'liso', 0x7c8fa8);
  // stickers on the bay glass
  const g = D + 0.03;
  F.q(b0 + 1.35, b0 + 3.1, 4.3, 4.62, g, 'liso', SIGN);
  texto(F, b0 + 1.45, b0 + 3.0, 4.66, 0.22, g, 'RECLINABLES', PAPER);
  texto(F, b0 + 1.45, b0 + 2.9, 4.36, 0.19, g + 0.015, 'COLOMBIA', PAPER);
  for (let k = 0; k < 6; k++) {
    const t = k * Math.PI / 3, cx = b0 + 0.98, cy = 4.55;
    for (const [r, c, e] of [[0.34, PAPER, 0], [0.27, SIGN, 0.015]])
      cuad(F.P(cx, cy, g + e), F.P(cx + r * Math.cos(t), cy + r * Math.sin(t), g + e),
        F.P(cx + r * Math.cos(t + Math.PI / 6), cy + r * Math.sin(t + Math.PI / 6), g + e),
        F.P(cx + r * Math.cos(t + Math.PI / 3), cy + r * Math.sin(t + Math.PI / 3), g + e), 'liso', c);
  }
  F.q(b0 + 0.95, b0 + 1.03, 4.37, 4.73, g + 0.03, 'liso', PAPER);
  const m = b0 + w3;
  F.q(m + 2.0, m + 3.15, 3.08, 4.8, g, 'liso', RED);
  texto(F, m + 2.28, m + 2.87, 4.46, 0.24, g + 0.015, 'HOY', PAPER);
  texto(F, m + 2.24, m + 2.91, 4.2, 0.19, g + 0.015, 'GRAN', PAPER);
  F.q(m + 2.27, m + 2.88, 3.42, 4.12, g + 0.015, 'liso', PAPER);
  texto(F, m + 2.33, m + 2.82, 3.9, 0.17, g + 0.03, 'DES', RED);
  texto(F, m + 2.33, m + 2.82, 3.69, 0.17, g + 0.03, 'CUEN', RED);
  texto(F, m + 2.33, m + 2.82, 3.48, 0.17, g + 0.03, 'TAZO', RED);
  texto(F, m + 2.2, m + 2.95, 3.17, 0.15, g + 0.015, 'EN TODA', 0xf3cf62);
  for (const [s, y] of [[2.05, 3.95], [2.92, 3.95], [2.05, 3.45], [2.92, 3.45]])
    F.q(m + s, m + s + 0.18, y, y + 0.18, g + 0.015, 'liso', ORANGE);
  F.q(m + 1.25, m + 2.4, 4.8, 5.06, g, 'liso', PAPER);
  texto(F, m + 1.33, m + 2.32, 4.86, 0.14, g + 0.015, 'AHORRANDO', SIGN);
  F.q(b1 - 1.55, b1 - 0.25, 3.05, 3.8, g, 'liso', RED);
  texto(F, b1 - 1.2, b1 - 0.6, 3.2, 0.45, g + 0.015, '30', PAPER);

  // ---- right side facade (street corner)
  const LR = R.L;
  R.b(0, LR, BASE - 0.3, H, T, 0, 'liso', BLACK);
  R.b(0, 1.0, 0, BASE - 0.3, T, 0, 'liso', BLACK);
  R.b(1.0, 4.8, 0, 0.2, T, 0, 'liso', BLACK);
  R.b(4.8, 5.6, 0, BASE - 0.3, -1.3, 0, 'liso', BLACK);
  R.b(9.8, 10.2, 0, BASE - 0.3, -1.3, 0, 'liso', BLACK);
  R.b(14.2, LR, 0, BASE - 0.3, -1.3, 0, 'liso', BLACK);
  // diagonal blue / white cladding
  const sd = y => Math.max(0, 11.35 * (BAND - y) / (BAND - BASE));
  for (let k = 0; k < 17; k++) {
    const y0 = BASE + k * ROW, ym = y0 + ROW / 2, y1 = y0 + ROW;
    for (const [ya, da, yb, db] of [[y0, 0.015, ym, 0.08], [ym, 0.08, y1, 0.015]]) {
      if (k < 14) cuad(R.P(0, ya, da), R.P(sd(ya), ya, da), R.P(sd(yb), yb, db), R.P(0, yb, db), 'liso', WHITE);
      cuad(R.P(sd(ya), ya, da), R.P(LR, ya, da), R.P(LR, yb, db), R.P(sd(yb), yb, db), 'liso', BLUE);
    }
  }
  for (const s of [3.7, 7.4, 11.1]) {
    const yd = Math.max(BASE, BAND - s * (BAND - BASE) / 11.35);
    if (yd > BASE) R.b(s - 0.014, s + 0.014, BASE, yd, 0, 0.083, 'liso', 0xb0b2b3);
    R.b(s - 0.014, s + 0.014, yd, H, 0, 0.083, 'liso', DBLUE);
  }
  R.b(0, 0.08, BASE, BAND, 0, 0.09, 'liso', 0xc9cbcb);
  R.b(0, 0.08, BAND, H, 0, 0.09, 'liso', 0x5b91d2);
  R.b(LR - 0.08, LR, BASE, H, 0, 0.09, 'liso', DBLUE);
  R.b(0, LR, BASE - 0.05, BASE, 0, 0.08, 'metal', 0xa4a6a6);
  logo(R, 0.9, 7.35, 1.0, 0.02, 0.2, 0x1c2a3c, 0x59b4e6);
  // white framed shop window
  R.win(1.0, 4.8, 0.2, 2.6, -0.15, 2, 1, GLASS2, 0xd5d7d6);
  R.b(0.88, 1.06, 0.1, 2.72, 0, 0.07, 'liso', 0xe0e1df);
  R.b(4.74, 4.92, 0.1, 2.72, 0, 0.07, 'liso', 0xe0e1df);
  R.b(1.06, 4.74, 2.56, 2.72, 0, 0.07, 'liso', 0xe0e1df);
  R.q(2.1, 3.0, 0.4, 1.2, -0.07, 'liso', RED);
  texto(R, 2.3, 2.8, 0.58, 0.42, -0.05, '30', PAPER);
  // recessed parking bays
  for (const [a0, a1] of [[5.6, 9.8], [10.2, 14.2]]) {
    R.q(a0, a1, 0, 2.62, -1.28, 'liso', 0x1f2022);
    cuad(R.P(a0, 0.02, -1.28), R.P(a1, 0.02, -1.28), R.P(a1, 0.02, 0), R.P(a0, 0.02, 0), 'concreto', 0x6d6c69);
    cuad(R.P(a0, 2.59, -1.28), R.P(a1, 2.59, -1.28), R.P(a1, 2.59, 0), R.P(a0, 2.59, 0), 'liso', 0x353638);
  }
  R.b(10.5, 11.6, 0, 2.15, -1.28, -1.2, 'metal', 0xb8b5ac);
  // floodlights
  for (const s of [1.4, 4.6, 6.4, 10.9]) {
    R.b(s + 0.12, s + 0.17, 3.1, 3.15, 0, 0.14, 'metal', 0x3a3b3d);
    R.b(s, s + 0.3, 3.1, 3.26, 0.08, 0.2, 'metal', 0x2c2d2f);
  }

  // ---- blank party wall (left) and back wall
  I.b(0, I.L, 0, H, T, 0, 'concreto', 0xbdbcb6);
  I.q(I.L - 0.5, I.L, BASE, H, 0.02, 'liso', WHITE);
  B.b(0, B.L, 0, H, T, 0, 'concreto', 0xb9b8b2);
  B.b(0, B.L, 4.3, 4.5, 0, 0.04, 'concreto', 0xa4a39d);
  for (let i = 0; i < 6; i++) ventana('fondo', 2.2 + i * 4.1, 4.4 + i * 4.1, 6.0, 7.0, 19.5, { vidrio: GLASS, marco: 0x55585b, nx: 3 });
  pano('fondo', 4, 5.1, 0, 2.2, 19.53, 'metal', 0x5d6163);
  pano('fondo', 19, 22.2, 0, 2.8, 19.53, 'metal', 0x85898b);

  // ---- roof, parapet inner faces and coping
  const RY = 8.5;
  cuad(F.P(0, RY, -0.2), F.P(F.L, RY, -0.2), B.P(0, RY, -0.2), B.P(B.L, RY, -0.2), 'metal', 0xa3a7a8);
  for (const [W, c] of [[F, 0x6fa3da], [R, 0x6fa3da], [B, 0xa9abab], [I, 0xa9abab]]) {
    W.q(0.1, W.L - 0.1, RY - 0.05, H, T, 'liso', 0xb4b5b2);
    W.b(0, W.L, H - 0.03, 9.05, T - 0.02, 0.09, 'metal', c);
  }
  for (let i = 0; i < 12; i++) {
    const x = 1.8 + i * 2.1;
    caja(x, x + 0.06, RY - 0.05, RY + 0.06, 0.05 + 0.1722 * x + 0.6, 19.1, 'metal', 0x8f9495);
  }
  for (let i = 0; i < 4; i++) {
    const x = 4.2 + i * 5.2;
    caja(x, x + 1.4, RY - 0.05, RY + 0.16, 8.5, 14.5, 'metal', 0x8f9495);
    techo(x + 0.08, x + 1.32, 8.58, 14.42, RY + 0.18, 'vidrio', 0x9fb4bd);
  }
  caja(7.0, 8.5, RY - 0.05, 8.98, 15.8, 17.0, 'metal', 0xc3c5c3);
  caja(17.4, 18.9, RY - 0.05, 8.98, 15.8, 17.0, 'metal', 0xc3c5c3);
}
