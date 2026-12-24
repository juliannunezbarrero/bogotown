export const medidas = { ancho: 28.9, fondo: 52.6, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Oblique local frame: u = along the facade (left to right), d = depth inwards
  const P = (u, y, d) => [7.2 + u * 0.7169 + d * 0.6971, y, 21.1 - u * 0.6971 + d * 0.7169];
  const q = (u0, u1, y0, y1, d, m, c) => cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, c);
  const muro = (u0, d0, u1, d1, b, t0, t1, m, c) =>
    cuad(P(u0, b, d0), P(u1, b, d1), P(u1, t1, d1), P(u0, t0, d0), m, c);
  const bx = (u0, u1, y0, y1, d0, d1, m, c) => {
    q(u0, u1, y0, y1, d0, m, c);
    muro(u0, d0, u0, d1, y0, y1, y1, m, c);
    muro(u1, d0, u1, d1, y0, y1, y1, m, c);
    cuad(P(u0, y1, d0), P(u1, y1, d0), P(u1, y1, d1), P(u0, y1, d1), m, c);
    cuad(P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), m, c);
  };
  const win = (u0, u1, y0, y1, nx, ny, d, marco, vid) => {
    const g = 0.06;
    q(u0, u1, y0, y1, d - 0.02, 'vidrio', vid);
    bx(u0 - g, u0, y0 - g, y1 + g, d - 0.08, d, 'metal', marco);
    bx(u1, u1 + g, y0 - g, y1 + g, d - 0.08, d, 'metal', marco);
    bx(u0, u1, y0 - g, y0, d - 0.08, d, 'metal', marco);
    bx(u0, u1, y1, y1 + g, d - 0.08, d, 'metal', marco);
    for (let i = 1; i < nx; i++) {
      const a = u0 + (u1 - u0) * i / nx;
      q(a - 0.015, a + 0.015, y0, y1, d - 0.045, 'metal', marco);
    }
    for (let j = 1; j < ny; j++) {
      const b = y0 + (y1 - y0) * j / ny;
      q(u0, u1, b - 0.015, b + 0.015, d - 0.05, 'metal', marco);
    }
  };
  const F = {
    A: '010/101/111/101/101', C: '111/100/100/100/111', D: '110/101/101/101/110',
    E: '111/100/110/100/111', F: '111/100/110/100/100', I: '1/1/1/1/1',
    J: '011/001/001/101/111', L: '100/100/100/100/111', M: '10001/11011/10101/10001/10001',
    N: '1001/1101/1011/1001/1001', O: '111/101/101/101/111', R: '110/101/110/101/101',
    S: '111/100/111/001/111', T: '111/010/010/010/010', V: '101/101/101/101/010',
    Z: '111/001/010/100/111', '0': '111/101/101/101/111', '1': '1/1/1/1/1',
    '3': '111/001/011/001/111', '4': '101/101/111/001/001', '5': '111/100/111/001/111',
    '6': '111/100/111/101/111', '8': '111/101/111/101/111',
    ' ': '00/00/00/00/00'
  };
  const texto = (s, u0, u1, y0, y1, d, c) => {
    const L = s.split('').map(k => (F[k] || F[' ']).split('/'));
    let n = -1;
    L.forEach(l => { n += l[0].length + 1; });
    const w = (u1 - u0) / n, h = (y1 - y0) / 5;
    let o = 0;
    L.forEach(l => {
      l.forEach((r, j) => {
        let i = 0;
        while (i < r.length) {
          if (r[i] === '1') {
            let e = i;
            while (e < r.length && r[e] === '1') e++;
            q(u0 + (o + i) * w, u0 + (o + e) * w, y1 - (j + 1) * h, y1 - j * h, d, 'liso', c);
            i = e;
          } else i++;
        }
      });
      o += l[0].length + 1;
    });
  };

  // Colours
  const AMA = 0xe0cc35, VER = 0x86bd2c, OCRE = 0xd9a21e, AMBAR = 0xd59c2b, BLA = 0xc9c9c4;
  const TEJA = 0x8a867c, TEJA2 = 0x7b776e, OSC = 0x4d4943, CREMA = 0xbfb49c, NEG = 0x24262a;
  const D = 0.3, W = 11, AP = 5.8, DA = -4.0;

  // Lot limits in the oblique frame
  const ul = d => 0.08 + (d <= 13.35 ? -5.86 - 0.4827 * (d + 4.3)
    : d <= 27.3 ? -14.38 - 0.1935 * (d - 13.35) : -17.08 + 1.364 * (d - 27.3));
  const ur = d => 30.27 - d / 1.0284 - 0.1;
  const db = u => 1.0284 * (30.27 - u) - 0.1;
  const yL = u => 5 + 0.126 * u;
  const yG = u => u <= AP ? 5 + 2 * u / AP : 7 - 2 * (u - AP) / (W - AP);

  // ---------- PERIMETER WALLS ----------
  muro(ul(D), D, ul(13.35), 13.35, 0, yL(ul(D)), yL(ul(13.35)), 'concreto', 0xb8b2a4);
  muro(ul(13.35), 13.35, ul(27.3), 27.3, 0, yL(ul(13.35)), yL(ul(27.3)), 'concreto', 0xb8b2a4);
  muro(ul(27.3), 27.3, ul(36), 36, 0, yL(ul(27.3)), yL(ul(36)), 'ladrillo', 0xa8745a);
  muro(ul(36), 36, ur(36), 36, 0, yL(ul(36)), yL(ur(36)), 'ladrillo', 0xa8745a);
  muro(ur(36), 36, 0, db(0), 0, yL(ur(36)), 5, 'ladrillo', 0xa8745a);
  muro(0, db(0), AP, db(AP), 0, 5, 7, 'concreto', CREMA);
  muro(AP, db(AP), W, db(W), 0, 7, 5, 'concreto', CREMA);
  muro(W, D, W, db(W), 0, 5, 5, 'concreto', CREMA);
  muro(W, db(W), ur(D), D, 0, 3.4, 2.78, 'concreto', 0xc2b48f);
  muro(0, D, 0, db(0), 0, 5, 5, 'concreto', CREMA);

  // ---------- GABLED STORE (COORATIENDAS) ----------
  cuad(P(0, 2.65, D), P(AP, 2.65, D), P(AP, 7, D), P(0, 5, D), 'liso', AMA);
  cuad(P(AP, 2.65, D), P(W, 2.65, D), P(W, 5, D), P(AP, 7, D), 'liso', AMA);
  q(0, 0.2, 0, 2.65, D, 'liso', VER);
  q(0.2, 2.7, 2.4, 2.65, D, 'liso', VER);
  q(2.7, W, 0, 2.65, D, 'liso', VER);
  bx(0, W, 2.55, 2.67, D - 0.05, D, 'liso', 0x78ad28);
  // framed blind panel
  bx(3.0, 3.12, 0, 2.42, D - 0.05, D, 'liso', 0x78ad28);
  bx(6.8, 6.95, 0, 2.55, D - 0.05, D, 'liso', 0x78ad28);
  bx(3.12, 6.8, 2.3, 2.42, D - 0.05, D, 'liso', 0x78ad28);
  bx(7.2, 7.32, 0, 2.55, D - 0.03, D, 'liso', 0x78ad28);
  // recessed glazed entrance
  const DE = 0.65;
  muro(0.2, D, 0.2, DE, 0, 2.4, 2.4, 'liso', VER);
  muro(2.7, D, 2.7, DE, 0, 2.4, 2.4, 'liso', VER);
  cuad(P(0.2, 2.4, D), P(2.7, 2.4, D), P(2.7, 2.4, DE), P(0.2, 2.4, DE), 'liso', 0x5d7f28);
  q(0.2, 2.7, 0, 2.4, DE, 'liso', 0x1c1d1c);
  win(0.27, 1.05, 0.1, 2.3, 1, 1, DE - 0.02, 0xc4c8c8, 0x6f8a86);
  win(1.93, 2.62, 0.1, 2.3, 1, 1, DE - 0.02, 0xc4c8c8, 0x5d7476);
  q(0.4, 0.95, 0.15, 0.95, DE - 0.07, 'liso', 0x2f8a63);
  q(0.45, 0.9, 1.35, 2.1, DE - 0.07, 'liso', 0x8fc7ae);
  bx(1.2, 1.8, 0, 0.9, DE - 0.05, DE, 'liso', 0x4a3a2c);
  // steel windows
  win(1.45, 2.87, 3.02, 4.52, 6, 5, D, 0x4a4c4a, 0x5f6a70);
  win(7.98, 9.25, 3.02, 4.5, 6, 5, D, 0x4a4c4a, 0x5f6a70);
  win(8.1, 9.95, 1.15, 2.45, 7, 4, D, 0x4a4c4a, 0x59645f);
  win(4.8, 6.06, 3.02, 3.38, 3, 1, D, 0x4a4c4a, 0x4a5458);
  // main sign
  bx(3.15, 7.8, 3.46, 4.5, 0.07, D, 'metal', 0x8d8a5c);
  q(3.21, 7.74, 3.52, 4.44, 0.055, 'liso', 0xe6de94);
  q(3.7, 6.65, 3.7, 4.25, 0.045, 'liso', 0x3fa564);
  texto('COORATIENDAS', 3.8, 5.95, 3.83, 4.12, 0.032, 0xf4f4e6);
  [6.13, 6.38].forEach(a => {
    cuad(P(a - 0.11, 3.85, 0.032), P(a + 0.11, 3.85, 0.032), P(a + 0.015, 4.18, 0.032), P(a - 0.015, 4.18, 0.032), 'liso', 0xf4f4e6);
    q(a - 0.02, a + 0.02, 3.76, 3.85, 0.032, 'liso', 0xf4f4e6);
  });
  // small signs, meter, floodlight
  bx(3.25, 3.62, 1.98, 2.2, D - 0.09, D - 0.02, 'liso', 0xe8e8e2);
  q(3.29, 3.58, 2.03, 2.15, D - 0.1, 'liso', 0x3a3d42);
  bx(2.82, 2.94, 1.8, 2.25, D - 0.1, D, 'liso', 0x6a4030);
  q(2.85, 3.1, 2.42, 2.52, D - 0.06, 'liso', 0x3b6f86);
  bx(5.55, 5.8, 4.7, 4.82, 0.08, D, 'metal', 0x6d6a4a);
  // graffiti scribbles
  [[3.6, 1.2, 4.0, 1.75], [4.0, 1.7, 4.3, 1.1], [4.3, 1.1, 4.7, 1.6], [4.7, 1.55, 5.3, 1.2], [4.6, 1.9, 5.9, 1.75]].forEach(s =>
    cuad(P(s[0], s[1], D - 0.015), P(s[2], s[3], D - 0.015), P(s[2], s[3] + 0.04, D - 0.015), P(s[0], s[1] + 0.04, D - 0.015), 'liso', 0xb9c9a0));
  // service conduits on the left edge
  [[0.06, 5.75], [0.24, 6.1], [0.36, 6.3]].forEach(c =>
    bx(c[0], c[0] + 0.07, 2.7, c[1], 0.12, D, 'metal', 0x9a9d9c));
  // downpipe on the right corner
  bx(W - 0.12, W, 0, 4.95, D - 0.12, D, 'metal', 0xbcb8a8);

  // ---------- LEFT BODY ABOVE THE ANNEX ----------
  muro(ul(D), D, 0, D, 0, yL(ul(D)), 5, 'liso', AMBAR);
  for (let i = 0; i < 4; i++) q(-2.6, -0.1, 3.08 + i * 0.12, 3.12 + i * 0.12, D - 0.015, 'liso', 0xb98524);
  win(-2.6, -1.95, 3.5, 3.82, 2, 1, D, 0x5b4a38, 0x3a4044);
  bx(-2.55, -1.75, 3.4, 3.46, D - 0.2, D, 'metal', 0x9d9a90);
  bx(-7.1, -2.75, 3.04, 3.98, 0.14, D, 'metal', 0x8c2b25);
  q(-7.08, -2.77, 3.06, 3.96, 0.125, 'liso', 0xc9372e);
  q(-7.05, -6.6, 3.45, 3.9, 0.115, 'liso', 0xd98a5c);
  texto('FERRE FLEJES', -6.5, -3.3, 3.46, 3.88, 0.11, 0xf5f2ea);
  bx(-3.2, -2.87, 3.4, 3.88, 0.1, 0.13, 'metal', 0x8b9791);
  q(-3.12, -2.95, 3.47, 3.81, 0.09, 'liso', 0xc9372e);
  texto('3013638816', -4.6, -2.9, 3.24, 3.36, 0.11, 0xf5f2ea);
  texto('3105546486', -4.6, -2.9, 3.08, 3.2, 0.11, 0xf5f2ea);
  q(-6.8, -4.85, 3.26, 3.32, 0.11, 'liso', 0xe9cf4c);
  q(-6.8, -4.85, 3.11, 3.17, 0.11, 'liso', 0xe9cf4c);

  // ---------- GREY FRONT ANNEX ----------
  const aL = ul(DA), fa = px => aL + (px - 200) / 645 * (-0.06 - aL);
  q(aL, -0.06, 0, 2.7, DA, 'liso', BLA);
  muro(aL, DA, ul(D), D, 0, 2.7, 2.98, 'concreto', 0xbdbbb4);
  muro(-0.06, DA, -0.06, D, 0, 2.7, 2.98, 'liso', BLA);
  // worn plinth
  [[215, 270, 0.3], [285, 345, 0.22], [350, 440, 0.28], [725, 780, 0.15], [790, 840, 0.35]].forEach(s =>
    q(fa(s[0]), fa(s[1]), 0, s[2], DA - 0.012, 'concreto', 0x9c9a96));
  // corrugated shutters
  const chapa = (a, b, y0, y1, c, c2, n) => {
    bx(a, b, y0, y1, DA - 0.04, DA, 'metal', c);
    for (let i = 1; i < n; i++) {
      const s = a + (b - a) * i / n;
      q(s - 0.012, s + 0.012, y0, y1, DA - 0.052, 'metal', c2);
    }
  };
  chapa(fa(270), fa(372), 1.3, 2.35, 0xb9b8b0, 0x8d8b84, 12);
  chapa(fa(538), fa(675), 1.38, 2.48, 0xb9b8b0, 0x8d8b84, 15);
  chapa(fa(443), fa(503), 0.05, 2.35, 0xb1b1ad, 0x8b8b88, 6);
  bx(fa(536), fa(678), 1.3, 1.38, DA - 0.09, DA, 'concreto', 0xa9a69d);
  bx(fa(503), fa(718), 0.05, 1.2, DA - 0.07, DA, 'metal', 0xa63a2a);
  for (let i = 1; i < 4; i++) q(fa(503), fa(718), 0.05 + i * 0.29, 0.07 + i * 0.29, DA - 0.082, 'metal', 0x7f2b20);
  win(fa(228), fa(254), 1.83, 2.17, 3, 3, DA, 0xd5d5d0, 0x4b5256);
  // PVC fittings display board
  bx(fa(397), fa(438), 0.5, 2.05, DA - 0.05, DA, 'liso', 0xcf8a2c);
  for (let i = 0; i < 6; i++) {
    const a = fa(402 + (i % 2) * 17);
    bx(a, a + 0.11, 0.98 + i * 0.17, 1.06 + i * 0.17, DA - 0.11, DA - 0.05, 'liso', i % 3 ? 0xe8e2cf : 0x7d3b2a);
  }
  bx(fa(404), fa(410), 0.55, 0.9, DA - 0.12, DA - 0.05, 'liso', 0xe9dcae);
  // posters
  q(fa(679), fa(694), 1.7, 2.2, DA - 0.015, 'liso', 0x7fb2cc);
  q(fa(799), fa(823), 2.0, 2.32, DA - 0.015, 'liso', 0x7fb2cc);
  // yellow downpipe and eave beam
  bx(aL + 0.01, aL + 0.1, 0, 2.6, DA - 0.1, DA, 'liso', 0xc99b3c);
  bx(aL, -0.04, 2.6, 2.69, DA - 0.14, DA, 'liso', 0xb98d33);
  for (let i = 0; i < 6; i++) {
    const a = aL + 0.4 + i * 0.95;
    bx(a, a + 0.05, 2.45, 2.6, DA - 0.12, DA, 'metal', OSC);
  }
  // corrugated annex roof
  {
    const u0 = ul(D), n = 56, st = (-0.02 - u0) / n;
    const df = u => Math.min(D, Math.max(-4.26, -4.26 + (ul(-4.26) - u) / 0.4827));
    const y = (d, i) => 2.76 + 0.06 * (d + 4.26) + (i % 2 ? 0.035 : -0.035);
    for (let i = 0; i < n; i++) {
      const a = u0 + i * st, b = a + st, da = df(a), dd = df(b);
      cuad(P(a, y(Math.min(da, D - 0.01), i), Math.min(da, D - 0.01)), P(b, y(dd, i + 1), dd), P(b, y(D, i + 1), D), P(a, y(D, i), D), 'concreto', i % 2 ? TEJA : TEJA2);
      if (dd <= -4.2 && da <= -4.2)
        cuad(P(a, y(da, i) - 0.05, da), P(b, y(dd, i + 1) - 0.05, dd), P(b, y(dd, i + 1), dd), P(a, y(da, i), da), 'concreto', OSC);
    }
  }

  // ---------- LOW YELLOW WING ----------
  const E = ur(D);
  q(W, 17, 0, 2.78, D, 'liso', OCRE);
  q(17, 19.1, 2.0, 2.78, D, 'liso', OCRE);
  q(19.1, E, 0, 2.78, D, 'liso', OCRE);
  // roller shutters
  [[11.15, 13.1], [14.4, 15.9]].forEach(g => {
    bx(g[0], g[1], 0.03, 2.3, D - 0.05, D, 'metal', 0xdcdad2);
    for (let i = 1; i < 16; i++) q(g[0], g[1], 0.03 + i * 0.142, 0.05 + i * 0.142, D - 0.062, 'metal', 0xb2b0a8);
    bx(g[0], g[1], 2.3, 2.38, D - 0.1, D, 'metal', 0xb8b4a8);
  });
  // painted bottle mural
  const m = D - 0.015, m2 = D - 0.026;
  q(13.45, 14.05, 0.2, 1.4, m, 'liso', 0x7a3d1c);
  cuad(P(13.45, 1.4, m), P(14.05, 1.4, m), P(13.88, 1.8, m), P(13.62, 1.8, m), 'liso', 0x7a3d1c);
  q(13.64, 13.86, 1.8, 2.25, m, 'liso', 0x8a4a20);
  q(13.61, 13.89, 2.25, 2.36, m, 'liso', 0xd8c06a);
  q(13.45, 14.05, 0.55, 1.2, m2, 'liso', 0x35356f);
  q(13.52, 13.98, 0.75, 1.02, D - 0.036, 'liso', 0xe8dfd0);
  q(13.64, 13.86, 1.85, 2.0, m2, 'liso', 0xd9b53c);
  // orange lettering and dark swoosh
  for (let i = 0; i < 5; i++) q(16.12, 16.8 - (i % 2) * 0.14, 1.2 + i * 0.13, 1.27 + i * 0.13, m, 'liso', 0xc65a22);
  q(16.25, 16.6, 0.45, 0.8, m, 'liso', 0xc8421f);
  cuad(P(15.95, 2.5, m), P(16.15, 2.55, m), P(16.4, 2.2, m), P(16.3, 2.05, m), 'liso', 0x3a3140);
  cuad(P(16.3, 2.05, m), P(16.4, 2.2, m), P(16.85, 2.25, m), P(16.85, 2.05, m), 'liso', 0x3a3140);
  // open shop, recessed
  const DS = 1.2;
  muro(17, D, 17, DS, 0, 2, 2, 'liso', 0xa08a58);
  muro(19.1, D, 19.1, DS, 0, 2, 2, 'liso', 0xa08a58);
  cuad(P(17, 2, D), P(19.1, 2, D), P(19.1, 2, DS), P(17, 2, DS), 'liso', 0x55503f);
  cuad(P(17, 0.02, D), P(19.1, 0.02, D), P(19.1, 0.02, DS), P(17, 0.02, DS), 'concreto', 0x807b70);
  q(17, 19.1, 0, 2, DS, 'liso', 0x2b2a28);
  bx(17.1, 17.9, 0.02, 0.95, DS - 0.3, DS, 'metal', 0x8e9698);
  win(18.15, 19.0, 0.6, 1.8, 2, 1, DS - 0.02, 0x7c8284, 0x5b6a72);
  bx(16.98, 19.12, 2.04, 2.66, D - 0.1, D, 'metal', 0x67747a);
  q(17.03, 19.07, 2.08, 2.62, D - 0.115, 'liso', 0x7d95a0);
  for (let i = 0; i < 3; i++) q(17.3, 18.8 - i * 0.2, 2.18 + i * 0.14, 2.23 + i * 0.14, D - 0.13, 'liso', 0xd8dfe0);
  // MARVEL / 31 / CALZADO
  q(19.28, 20.42, 1.65, 2.05, m, 'liso', 0xa5312a);
  texto('MARVEL', 19.36, 20.34, 1.74, 1.96, m2, 0xf2ece0);
  q(19.62, 20.08, 0.95, 1.52, m, 'liso', 0xeeeae0);
  q(19.53, 20.17, 1.06, 1.41, m, 'liso', 0xeeeae0);
  texto('31', 19.67, 20.03, 1.08, 1.4, m2, 0x25222a);
  q(19.28, 20.42, 0.42, 0.78, m, 'liso', 0xb8482c);
  texto('CALZADO', 19.34, 20.36, 0.49, 0.71, m2, 0xf2ece0);
  // gated glazed shopfront
  win(20.65, 22.2, 0.08, 2.2, 8, 3, D, 0x3c3d3a, 0x5c6460);
  bx(20.6, 22.25, 1.86, 2.2, D - 0.11, D, 'metal', 0x5e5d55);
  // yellow bar fence
  for (let i = 0; i < 9; i++) bx(22.35 + i * 0.12, 22.38 + i * 0.12, 0, 1.7, D - 0.1, D, 'metal', 0xc99a22);
  bx(22.35, 23.34, 1.66, 1.72, D - 0.11, D, 'metal', 0xc99a22);
  // mailbox
  bx(23.15, 23.45, 1.35, 1.62, D - 0.2, D, 'metal', 0xb98a1c);
  // black door
  bx(23.58, 24.52, 0, 2.24, D - 0.06, D, 'metal', 0x1b1c1e);
  q(23.66, 24.44, 0.04, 2.0, D - 0.072, 'metal', 0x34363a);
  q(23.66, 24.44, 2.04, 2.19, D - 0.072, 'vidrio', 0x3c4448);
  bx(24.32, 24.38, 0.95, 1.1, D - 0.11, D - 0.06, 'metal', 0xa8a8a0);
  q(23.9, 24.18, 2.32, 2.42, m, 'liso', 0x2f5a4c);
  // barred window
  win(26.3, 28.1, 1.15, 2.3, 3, 1, D, NEG, 0xa39a94);
  for (let i = 1; i < 15; i++) {
    const a = 26.3 + i * 0.12;
    q(a - 0.01, a + 0.01, 1.15, 2.3, D - 0.09, 'metal', NEG);
  }
  [1.45, 2.0].forEach(b => q(26.3, 28.1, b - 0.012, b + 0.012, D - 0.095, 'metal', NEG));
  [26.88, 27.5].forEach(a => bx(a - 0.03, a + 0.03, 1.15, 2.3, D - 0.09, D, 'metal', NEG));

  // corrugated roof of the low wing, with wavy eave
  {
    const n = 104, u0 = W, u1 = 30.08, st = (u1 - u0) / n;
    const y = (d, i) => 2.83 + 0.03 * d + (i % 2 ? 0.045 : -0.045);
    for (let i = 0; i < n; i++) {
      const a = u0 + i * st, b = a + st, da = db(a), dd = db(b);
      cuad(P(a, y(0.02, i), 0.02), P(b, y(0.02, i + 1), 0.02), P(b, y(dd, i + 1), dd), P(a, y(da, i), da), 'concreto', i % 2 ? TEJA : TEJA2);
      cuad(P(a, y(0.02, i) - 0.07, 0.02), P(b, y(0.02, i + 1) - 0.07, 0.02), P(b, y(0.02, i + 1), 0.02), P(a, y(0.02, i), 0.02), 'concreto', OSC);
    }
    bx(W, 29.9, 2.67, 2.77, 0.16, D, 'liso', 0x6b5a34);
  }
  // LA TIA board standing on the low roof
  bx(11.7, 11.78, 2.7, 3.2, 0.9, 1.0, 'metal', OSC);
  bx(13.6, 13.68, 2.7, 3.2, 0.9, 1.0, 'metal', OSC);
  bx(11.5, 13.9, 3.0, 3.85, 0.8, 0.9, 'liso', 0xd9b93c);
  texto('LA TIA', 12.1, 13.3, 3.2, 3.5, 0.78, 0xa5382a);
  q(12.0, 13.4, 3.6, 3.75, 0.78, 'liso', 0x7a4a86);
  q(11.55, 11.95, 3.1, 3.7, 0.78, 'liso', 0xe8dcb8);
  q(13.45, 13.85, 3.1, 3.7, 0.78, 'liso', 0xc76a35);

  // ---------- MAIN FIBRE-CEMENT ROOFS ----------
  {
    const cuts = [0.02];
    for (let i = 1; i < 72; i++) cuts.push(0.02 + i * 0.5);
    cuts.push(36);
    const faja = (lo, hi, fy, dmax) => {
      for (let i = 0; i < cuts.length - 1; i++) {
        const a = cuts[i], b = Math.min(cuts[i + 1], dmax);
        if (a >= dmax - 0.02) break;
        const ya = 0.06 + (i % 2 ? 0.03 : -0.03), yb = 0.06 + (i % 2 ? -0.03 : 0.03);
        const la = lo(a), lb = lo(b), ha = Math.max(la + 0.02, hi(a)), hb = Math.max(lb + 0.02, hi(b));
        cuad(P(la, fy(la) + ya, a), P(ha, fy(ha) + ya, a), P(hb, fy(hb) + yb, b), P(lb, fy(lb) + yb, b),
          'concreto', i % 2 ? TEJA : TEJA2);
      }
    };
    const yR = u => 7 - 2 * (u - AP) / (W - AP);
    faja(ul, d => Math.min(0, ur(d)), yL, 36);
    faja(() => 0, d => Math.min(AP, ur(d)), yG, db(0) - 0.05);
    faja(() => AP, d => Math.min(W + 0.25, ur(d)), yR, db(AP) - 0.05);
    // ridge cap
    const dr = db(AP + 0.25);
    cuad(P(AP - 0.25, 7.0, 0.02), P(AP, 7.13, 0.02), P(AP, 7.13, dr), P(AP - 0.25, 7.0, dr), 'concreto', 0x6f6b63);
    cuad(P(AP + 0.25, 7.0, 0.02), P(AP, 7.13, 0.02), P(AP, 7.13, dr), P(AP + 0.25, 7.0, dr), 'concreto', 0x6f6b63);
    // front verge edges
    const borde = (a, ya, b, yb) =>
      cuad(P(a, ya - 0.07, 0.02), P(b, yb - 0.07, 0.02), P(b, yb + 0.06, 0.02), P(a, ya + 0.06, 0.02), 'concreto', 0x5e5a52);
    borde(ul(0.02), yL(ul(0.02)), 0, 5);
    borde(0, 5, AP, 7);
    borde(AP, 7, W + 0.25, yR(W + 0.25));
    // exposed purlin ends under the verge
    [0.7, 1.9, 3.1, 4.3, 5.6, 6.9, 8.0, 9.1, 10.2, 10.85].forEach(a => {
      const t = Math.min(yG(a - 0.09), yG(a + 0.09));
      bx(a - 0.09, a + 0.09, t - 0.16, t + 0.01, 0.03, D, 'liso', 0x3f3a33);
    });
  }
}
