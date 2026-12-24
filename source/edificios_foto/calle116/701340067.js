export const medidas = { ancho: 34.2, fondo: 35.0, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e7e6, LAD = 0xb99a5f, AM = 0xdcc07c, NG = 0x2b2a31, NG2 = 0x1f1e25;
  const FE = 0x1b1b1e, VI = 0x46555c, GR = 0x8b8b88, LIN = 0x8d8d92;
  const Y = [4.3, 6.95, 9.6, 12.25];
  const B0 = 4.1, T = 15.0, TP = 15.4, TL = 15.7;
  const W = { vidrio: VI, marco: FE };

  // ---------- helpers ----------
  const vol = (x0, x1, z0, z1, col = BL) => {
    caja(x0, x1, B0, T, z0, z1, 'liso', col);
    techo(x0, x1, z0, z1, T + 0.03, 'concreto', GR);
  };
  // box relative to a face: p0..p1 are plane coordinates
  const cc = (cara, a0, a1, y0, y1, p0, p1, m, c) => {
    const a = Math.min(p0, p1), b = Math.max(p0, p1);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, a, b, m, c);
    else caja(a, b, y0, y1, a0, a1, m, c);
  };
  const reja = (cara, a0, a1, y, p) => {
    for (let i = 0; i < 4; i++) cc(cara, a0, a1, y + 0.16 + i * 0.2, y + 0.195 + i * 0.2, p - 0.02, p + 0.02, 'metal', FE);
    const n = Math.max(1, Math.round((a1 - a0) / 1.1));
    for (let i = 0; i <= n; i++) {
      const a = a0 + 0.02 + (a1 - a0 - 0.04) * i / n;
      cc(cara, a - 0.02, a + 0.02, y - 0.02, y + 0.8, p - 0.02, p + 0.02, 'metal', FE);
    }
  };
  // oblique frames
  const marcoO = (x0, z0, x1, z1) => {
    const L = Math.sqrt((x1 - x0) * (x1 - x0) + (z1 - z0) * (z1 - z0));
    return { x: x0, z: z0, ux: (x1 - x0) / L, uz: (z1 - z0) / L, L: L };
  };
  const P = (F, s, y, d) => [F.x + F.ux * s - F.uz * d, y, F.z + F.uz * s + F.ux * d];
  const panoO = (F, s0, s1, y0, y1, d, m, c) =>
    cuad(P(F, s0, y0, d), P(F, s1, y0, d), P(F, s1, y1, d), P(F, s0, y1, d), m, c);
  const cajaO = (F, s0, s1, y0, y1, d0, d1, m, c) => {
    panoO(F, s0, s1, y0, y1, d0, m, c);
    panoO(F, s0, s1, y0, y1, d1, m, c);
    cuad(P(F, s0, y0, d0), P(F, s0, y0, d1), P(F, s0, y1, d1), P(F, s0, y1, d0), m, c);
    cuad(P(F, s1, y0, d0), P(F, s1, y0, d1), P(F, s1, y1, d1), P(F, s1, y1, d0), m, c);
    cuad(P(F, s0, y1, d0), P(F, s1, y1, d0), P(F, s1, y1, d1), P(F, s0, y1, d1), m, c);
    cuad(P(F, s0, y0, d0), P(F, s1, y0, d0), P(F, s1, y0, d1), P(F, s0, y0, d1), m, c);
  };
  const ventO = (F, s0, s1, y0, y1, d, nx, ny, col, vid) => {
    panoO(F, s0, s1, y0, y1, d, 'vidrio', vid);
    for (let i = 0; i <= nx; i++) {
      const s = s0 + (s1 - s0) * i / nx;
      panoO(F, s - 0.035, s + 0.035, y0, y1, d - 0.03, 'metal', col);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      panoO(F, s0, s1, y - 0.03, y + 0.03, d - 0.03, 'metal', col);
    }
  };
  const rejaO = (F, s0, s1, y, d) => {
    for (let i = 0; i < 4; i++) panoO(F, s0, s1, y + 0.16 + i * 0.2, y + 0.2 + i * 0.2, d, 'metal', FE);
    const n = Math.round((s1 - s0) / 0.9);
    for (let i = 0; i <= n; i++) {
      const s = s0 + (s1 - s0) * i / n;
      panoO(F, s - 0.02, s + 0.02, y - 0.02, y + 0.8, d, 'metal', FE);
    }
  };
  const disco = (F, s, y, r, d, c) => {
    const q = [];
    for (let i = 0; i < 8; i++) {
      const a = Math.PI * (i + 0.5) / 4;
      q.push(P(F, s + r * Math.cos(a), y + r * Math.sin(a), d));
    }
    cuad(q[0], q[1], q[2], q[3], 'liso', c);
    cuad(q[0], q[3], q[4], q[7], 'liso', c);
    cuad(q[4], q[5], q[6], q[7], 'liso', c);
  };
  // stroke lettering for the oblique shop fascia: [width, polylines...]
  const LET = {
    'L': [0.7, [0, 1, 0, 0, 0.7, 0]],
    'H': [0.8, [0, 0, 0, 1], [0.8, 0, 0.8, 1], [0, 0.5, 0.8, 0.5]],
    'R': [0.8, [0, 0, 0, 1, 0.65, 1, 0.75, 0.75, 0.6, 0.5, 0, 0.5], [0.35, 0.5, 0.8, 0]],
    'a': [0.55, [0.05, 0.62, 0.55, 0.62, 0.55, 0, 0, 0, 0, 0.34, 0.55, 0.34]],
    'e': [0.55, [0, 0.33, 0.55, 0.33, 0.55, 0.62, 0, 0.62, 0, 0, 0.55, 0]],
    'l': [0.05, [0, 0, 0, 1]],
    'd': [0.55, [0.55, 1, 0.55, 0, 0, 0, 0, 0.62, 0.55, 0.62]],
    'r': [0.35, [0, 0, 0, 0.62, 0.35, 0.62]],
    'i': [0.05, [0, 0, 0, 0.62], [0, 0.76, 0.1, 0.96]],
    'f': [0.4, [0.45, 1, 0.15, 1, 0.15, 0], [0, 0.62, 0.4, 0.62]],
    'o': [0.55, [0, 0, 0.55, 0, 0.55, 0.62, 0, 0.62, 0, 0]],
    's': [0.5, [0.5, 0.62, 0, 0.62, 0, 0.33, 0.5, 0.33, 0.5, 0, 0, 0]],
    '\'': [0.05, [0, 1, 0, 0.75]],
    'P': [0.7, [0, 0, 0, 1, 0.7, 1, 0.7, 0.5, 0, 0.5]],
    'I': [0.05, [0, 0, 0, 1]],
    'Z': [0.7, [0, 1, 0.7, 1, 0, 0, 0.7, 0]],
    'A': [0.7, [0, 0, 0.35, 1, 0.7, 0], [0.15, 0.35, 0.55, 0.35]],
    ' ': [0.2]
  };
  const texto = (F, txt, s0, s1, y, h, d, g, c) => {
    let tot = 0;
    for (const ch of txt) tot += LET[ch][0] + 0.25;
    const k = (s1 - s0) / (tot - 0.25);
    let u = s0;
    for (const ch of txt) {
      const l = LET[ch];
      for (let j = 1; j < l.length; j++) {
        const q = l[j];
        for (let i = 0; i + 3 < q.length; i += 2) {
          const a = u + q[i] * k, b = y + q[i + 1] * h, e = u + q[i + 2] * k, f = y + q[i + 3] * h;
          const m = Math.sqrt((e - a) * (e - a) + (f - b) * (f - b));
          const tx = (e - a) / m * g, ty = (f - b) / m * g;
          cuad(P(F, a - tx - ty, b - ty + tx, d), P(F, e + tx - ty, f + ty + tx, d),
               P(F, e + tx + ty, f + ty - tx, d), P(F, a - tx + ty, b - ty - tx, d), 'liso', c);
        }
      }
      u += (l[0] + 0.25) * k;
    }
  };

  const S = marcoO(11.2, 11.935, 20.5, 4.1);   // long oblique shopfront
  const K = marcoO(20.5, 4.1, 23.25, 0.6);     // oblique balcony corner

  // ---------- ground floor volumes ----------
  caja(5.0, 11.9, 0, B0, 15.4, 21, 'liso', NG);
  caja(11.2, 20.5, 0, B0, 15.4, 21, 'liso', NG);
  caja(3.4, 32.95, 0, B0, 21, 31.8, 'liso', NG);
  caja(11.9, 32.95, 0, B0, 31.8, 32.8, 'liso', NG);
  caja(23, 32.95, 0, B0, 32.8, 33.8, 'liso', NG);
  caja(20.5, 32, 0, B0, 8, 21, 'liso', NG);
  caja(29, 32.95, 0, B0, 17.15, 21, 'liso', NG);
  caja(23.25, 29.9, 0, B0, 0.6, 8, 'liso', NG);
  caja(11.2, 11.45, 0, 4.6, 12.15, 15.4, 'liso', NG);
  cuad([11.2, 4.25, 11.95], [20.5, 4.25, 4.12], [20.5, 4.25, 16], [11.2, 4.25, 16], 'concreto', 0x77777a);
  for (const y of [1.1, 2.1, 3.1]) {
    pano('izq', 12.2, 15.4, y, y + 0.03, 11.18, 'liso', LIN);
    pano('izq', 15.45, 21, y, y + 0.03, 4.98, 'liso', LIN);
  }
  // service gates below the left front block
  for (const g of [[5.7, 7.9], [8.5, 10.8]]) {
    pano('frente', g[0], g[1], 0.05, 2.9, 15.37, 'metal', NG2);
    pano('frente', (g[0] + g[1]) / 2 - 0.02, (g[0] + g[1]) / 2 + 0.02, 0.05, 2.9, 15.35, 'metal', 0x4a4954);
    for (let i = 0; i < 9; i++) pano('frente', g[0], g[1], 0.3 + i * 0.3, 0.33 + i * 0.3, 15.355, 'metal', 0x3b3a45);
    pano('frente', g[1] - 0.8, g[1] - 0.6, 2.2, 2.4, 15.34, 'liso', 0xe0b62c);
  }

  // ---------- shopfront ----------
  cajaO(S, 0, S.L, 0, 3.25, 0.16, 0.4, 'liso', NG);
  cajaO(S, 0, S.L, 3.2, 4.6, 0.03, 0.4, 'liso', NG);
  cajaO(S, 6.6, S.L, 4.6, 5.0, 0.03, 0.3, 'liso', NG);
  rejaO(S, 7.6, 12.0, 5.0, 0.12);
  cajaO(K, 0, K.L, 0, 3.25, 0.16, 0.4, 'liso', NG);
  cajaO(K, 0, K.L, 3.2, 4.3, 0.03, 0.4, 'liso', NG);
  // ice-cream poster
  panoO(S, 0.3, 1.1, 0.35, 3.1, 0.12, 'liso', 0xe9d9dc);
  disco(S, 0.7, 2.3, 0.28, 0.1, 0xe58fa5);
  disco(S, 0.7, 1.85, 0.26, 0.09, 0x8fd0c4);
  panoO(S, 0.56, 0.84, 0.7, 1.65, 0.1, 'liso', 0xc98d4a);
  ventO(S, 1.2, 2.3, 0.1, 3.1, 0.12, 1, 4, 0xe4e4e4, 0x5a6a70);
  ventO(S, 2.4, 5.3, 0.25, 3.1, 0.12, 2, 1, 0xd8d8d8, 0x5a6a70);
  panoO(S, 4.0, 4.8, 1.1, 2.3, 0.08, 'liso', 0xc8372f);
  disco(S, 4.4, 1.7, 0.26, 0.07, 0xf1e6df);
  // pizza mural
  panoO(S, 5.45, 12.0, 0.3, 3.1, 0.12, 'liso', 0x7a4a2c);
  const piz = [[7.1, 1.65, 1.25], [10.1, 1.75, 1.28]];
  for (const p of piz) {
    disco(S, p[0], p[1], p[2], 0.11, 0xc98a45);
    disco(S, p[0], p[1], p[2] * 0.86, 0.1, 0xd9783a);
    for (let i = 0; i < 6; i++) {
      const a = i * 1.047 + 0.4;
      disco(S, p[0] + 0.68 * Math.cos(a), p[1] + 0.68 * Math.sin(a), 0.2, 0.09, i % 2 ? 0xa52c20 : 0xedc777);
    }
    disco(S, p[0], p[1], 0.22, 0.09, 0xb23424);
  }
  panoO(S, 11.3, 12.0, 0.3, 1.3, 0.085, 'liso', 0xcf9a78);
  for (const y of [1.2, 2.15]) panoO(S, 5.45, 12.0, y, y + 0.03, 0.07, 'metal', 0xc9c9c9);
  for (const s of [5.4, 8.7, 12.05]) panoO(S, s - 0.03, s + 0.03, 0.2, 3.15, 0.065, 'metal', 0xc9c9c9);
  // Rafaello's windows and poster
  ventO(K, 0.12, 3.15, 0.25, 3.1, 0.12, 3, 3, 0xbdbdbd, 0x39444a);
  panoO(K, 3.3, 4.35, 0.25, 3.1, 0.12, 'liso', 0x33251f);
  disco(K, 3.8, 2.3, 0.45, 0.1, 0xd07a3c);
  disco(K, 3.85, 2.3, 0.26, 0.09, 0xb23a26);
  panoO(K, 3.6, 4.2, 0.7, 1.4, 0.1, 'liso', 0xc99676);
  // signs
  texto(S, 'La Heladeria', 1.1, 5.4, 3.5, 0.78, 0.0, 0.045, 0xd2302f);
  texto(S, 'Rafaello\'s', 8.4, 11.9, 3.55, 0.8, 0.0, 0.05, 0xf4f4f4);
  panoO(S, 10.2, 11.95, 3.36, 3.42, 0.0, 'liso', 0xd2302f);
  texto(K, 'PIZZA', 0.15, 1.2, 3.42, 0.22, 0.0, 0.022, 0xd2302f);
  cuad(P(K, 0.15, 3.75, 0), P(K, 1.2, 3.75, 0), P(K, 0.95, 4.15, 0), P(K, 0.4, 4.15, 0), 'liso', 0xf0f0f0);
  disco(K, 0.55, 3.88, 0.07, -0.01, 0xd2302f);
  disco(K, 0.82, 3.95, 0.07, -0.01, 0xd2302f);
  // front (short) face and right side of the shop
  pano('frente', 25.5, 27.7, 0.35, 3.25, 0.57, 'metal', 0xbdbdbd);
  pano('frente', 25.6, 27.6, 0.45, 3.15, 0.55, 'liso', 0xc9a648);
  pano('frente', 25.8, 27.4, 1.3, 2.2, 0.53, 'liso', 0x5b3320);
  pano('frente', 25.9, 27.3, 2.0, 2.35, 0.515, 'liso', 0xd98b3c);
  for (const y of [1.1, 2.1, 3.3]) {
    pano('frente', 23.3, 25.45, y, y + 0.03, 0.58, 'liso', LIN);
    pano('frente', 27.75, 29.9, y, y + 0.03, 0.58, 'liso', LIN);
  }
  ventana('der', 1.0, 3.2, 0.1, 3.1, 29.9, { vidrio: VI, marco: 0xcfcfcf, nx: 2, ny: 3 });
  ventana('der', 3.6, 6.8, 0.3, 3.1, 29.9, { vidrio: VI, marco: 0xcfcfcf, nx: 3, ny: 2 });
  ventana('der', 9.0, 12.0, 0.3, 3.1, 32, { vidrio: VI, marco: 0xcfcfcf, nx: 3, ny: 2 });
  ventana('der', 13.0, 16.0, 0.3, 3.1, 32, { vidrio: VI, marco: 0xcfcfcf, nx: 3, ny: 2 });
  pano('der', 20, 23, 0.05, 2.8, 32.97, 'metal', 0x4a4a50);

  // ---------- upper volumes ----------
  vol(5.0, 8.9, 15.4, 21);
  vol(8.9, 11.9, 16.2, 21);
  vol(2.2, 11.9, 21, 31.8);
  vol(11.9, 23, 19.5, 23.5);
  vol(11.9, 23, 28, 32.8);
  vol(11.9, 14.5, 23.5, 28);
  vol(20.5, 23, 23.5, 28);
  techo(14.5, 20.5, 23.5, 28, 4.14, 'concreto', GR);
  vol(17.5, 20.5, 8.3, 19.5);
  vol(16.3, 17.5, 17.5, 19.5);
  vol(20.5, 23.25, 6.3, 19.5);
  vol(23.25, 29.9, 0.6, 8);
  vol(23, 32, 8, 19.5);
  vol(23, 32.95, 19.5, 33.8);
  vol(29, 32.95, 17.15, 19.5);
  caja(18, 22, T, 16.9, 19.8, 23.2, 'liso', BL);
  techo(17.98, 22.02, 19.8, 23.2, 16.9, 'concreto', GR);

  // parapets
  const pr = (a, b, c, d) => caja(a, b, T - 0.05, TP, c, d, 'liso', BL);
  pr(5.0, 8.9, 15.4, 15.6); pr(5.0, 5.2, 15.4, 21); pr(11.7, 11.9, 16.2, 19.5);
  pr(11.9, 16.3, 19.5, 19.7); pr(18.7, 20.5, 8.3, 8.5);
  pr(23.25, 29.9, 0.6, 0.8); pr(29.7, 29.9, 0.6, 8); pr(31.8, 32, 8, 17.15);
  pr(32.75, 32.95, 17.15, 33.8); pr(23, 32.95, 33.6, 33.8);
  pr(11.9, 23, 32.6, 32.8); pr(1.1, 11.9, 31.6, 31.8);

  // ---------- left wing: side facade over the portico ----------
  caja(1.1, 2.2, B0, T, 29.5, 31.8, 'liso', BL);
  caja(1.1, 2.2, B0, T, 24.3, 27.6, 'liso', BL);
  caja(1.1, 2.3, 14.5, TP, 21, 31.8, 'liso', BL);
  caja(2.2, 3.5, 4.0, 4.2, 21, 31.8, 'liso', BL);
  caja(1.02, 1.9, 0, TP + 0.1, 26.6, 27.5, 'liso', AM);
  caja(0.3, 1.6, 0, TL, 31.2, 31.8, 'ladrillo', LAD);
  caja(0.2, 1.5, 0, TL, 20.75, 21.3, 'ladrillo', LAD);
  caja(1.5, 5.0, 14.5, TL, 20.75, 21.1, 'ladrillo', LAD);
  caja(2.05, 5.0, B0 - 0.1, 14.5, 20.85, 21.1, 'liso', BL);
  caja(1.1, 2.2, 4.0, 4.2, 21, 31.8, 'liso', BL);
  caja(1.5, 2.3, B0, T, 21.0, 21.2, 'liso', BL);
  caja(1.3, 3.5, 0, 0.3, 21.3, 31.2, 'concreto', 0x6d6b68);
  caja(1.5, 3.5, 0, 0.15, 20.8, 21.3, 'concreto', 0x7d7b78);
  for (const y of [1.2, 2.3]) pano('izq', 21.1, 31.2, y, y + 0.03, 3.38, 'liso', LIN);
  ventana('izq', 28, 30.2, 0.3, 2.7, 3.4, { vidrio: 0x2f383d, marco: FE, nx: 2 });

  for (let k = 0; k < 4; k++) {
    const y = Y[k], a = y + 0.2, b = y + 2.2;
    // side facade
    ventana('izq', 29.65, 31.05, a, b, 1.1, { vidrio: VI, marco: FE, nx: 2 });
    reja('izq', 29.65, 31.05, a, 1.02);
    ventana('izq', 24.45, 26.5, a, b, 1.1, { vidrio: VI, marco: FE, nx: 2 });
    reja('izq', 24.45, 26.5, a, 1.02);
    for (const z of [[27.6, 29.5], [21.2, 24.3]]) {
      caja(1.1, 2.25, Math.max(y - 0.45, 4.0), a, z[0], z[1], 'liso', BL);
      ventana('izq', z[0] + 0.15, z[1] - 0.15, a, b, 2.2, { vidrio: VI, marco: FE, nx: 2 });
      reja('izq', z[0], z[1], a, 1.15);
    }
    ventana('frente', 1.53, 2.02, a + 0.3, b, 21.0, W);
    // return wall
    ventana('izq', 17.5, 18.6, a, b, 5.0, { vidrio: VI, marco: FE, ny: 2 });
    ventana('izq', 19.3, 20.1, y + 1.25, y + 1.75, 5.0, { vidrio: VI, marco: FE, nx: 2 });

    // left front block
    ventana('frente', 6.05, 8.05, a, b, 15.4, { vidrio: VI, marco: FE, nx: 3 });
    reja('frente', 6.05, 8.05, a, 15.3);
    if (k > 0) caja(8.9, 11.9, y - 0.45, a, 14.6, 16.25, 'liso', BL);
    ventana('frente', 9.0, 11.75, a, b, 16.2, { vidrio: VI, marco: FE, nx: 4 });
    reja('frente', 8.9, 11.9, a, 14.65);
    reja('der', 14.65, 16.2, a, 11.85);
    ventana('der', 16.8, 18.2, a, b, 11.9, { vidrio: VI, marco: FE, nx: 2 });

    // courtyard back
    caja(11.9, 16.3, Math.max(y - 0.45, 4.1), a, 18.5, 19.55, 'liso', BL);
    ventana('frente', 12.1, 14.0, a, b, 19.5, { vidrio: VI, marco: FE, nx: 2 });
    ventana('frente', 14.5, 16.1, a, b, 19.5, { vidrio: VI, marco: FE, nx: 2 });
    reja('frente', 11.9, 16.3, a, 18.55);

    // central block, balconies facing the courtyard
    for (const z of [[8.3, 12.6], [13.5, 17.5]]) {
      caja(16.3, 17.55, Math.max(y - 0.45, 4.1), a, z[0], z[1], 'liso', BL);
      ventana('izq', z[0] + 0.15, z[0] + 1.6, a, b, 17.5, { vidrio: VI, marco: FE, nx: 2 });
      ventana('izq', z[0] + 2.0, z[1] - 0.15, a, b, 17.5, { vidrio: VI, marco: FE, nx: 2 });
      reja('izq', z[0], z[1], a, 16.35);
    }
    ventana('frente', 18.85, 20.35, a, b, 8.3, { vidrio: VI, marco: FE, ny: 2 });

    // oblique corner balconies
    const yb = Math.max(y - 0.45, 4.1);
    cajaO(K, 0, 2.9, yb, a, 0.12, 0.3, 'liso', BL);
    for (const h of [yb, a - 0.03])
      cuad([20.55, h, 4.25], [23.25, h, 0.8], [23.25, h, 6.3], [20.55, h, 6.3], 'liso', BL);
    panoO(K, -1.05, 3.1, yb, y + 2.65, 1.12, 'liso', BL);
    ventO(K, -0.75, 2.95, a, b, 1.07, 4, 1, FE, VI);
    rejaO(K, 0.05, 2.9, a, 0.2);

    // narrow front face
    ventana('frente', 25.4, 26.7, a, b, 0.6, { vidrio: VI, marco: FE, ny: 2 });
    ventana('frente', 28.6, 29.75, a, b, 0.6, { vidrio: VI, marco: FE, ny: 2 });

    // right side
    ventana('der', 1.6, 3.4, a, b, 29.9, { vidrio: VI, marco: FE, nx: 2 });
    ventana('der', 4.6, 6.4, a, b, 29.9, { vidrio: VI, marco: FE, nx: 2 });
    ventana('der', 9.0, 10.8, a, b, 32, { vidrio: VI, marco: FE, nx: 2 });
    caja(31.9, 32.8, Math.max(y - 0.45, 4.1), a, 12, 15.6, 'liso', BL);
    ventana('der', 12.2, 15.4, a, b, 32, { vidrio: VI, marco: FE, nx: 4 });
    reja('der', 12, 15.6, a, 32.75);
    for (const z of [18.2, 21.6, 25.0, 28.4, 31.2])
      ventana('der', z, z + 1.8, a, b, 32.95, { vidrio: VI, marco: FE, nx: 2 });

    // back
    for (const x of [2.8, 5.9, 9.0]) ventana('fondo', x, x + 1.8, a + 0.4, b, 31.8, { vidrio: VI, marco: FE, nx: 2 });
    for (const x of [12.8, 16.4, 20.0]) ventana('fondo', x, x + 1.8, a + 0.4, b, 32.8, { vidrio: VI, marco: FE, nx: 2 });
    for (const x of [24.0, 27.2, 30.4]) ventana('fondo', x, x + 1.8, a + 0.4, b, 33.8, { vidrio: VI, marco: FE, nx: 2 });
  }

  // ---------- brick and ochre accents ----------
  caja(4.9, 6.0, B0, TL, 15.1, 17.4, 'ladrillo', LAD);
  caja(8.1, 8.9, 4.0, TP + 0.15, 14.7, 16.3, 'liso', AM);
  caja(8.9, 11.9, 4.0, 4.5, 14.6, 16.3, 'liso', AM);
  caja(8.9, 11.9, 14.5, TP + 0.1, 14.6, 16.3, 'liso', AM);
  caja(9.6, 9.7, TP, 16.3, 15.4, 15.5, 'metal', FE);

  caja(16.3, 18.7, B0, TL, 7.72, 8.35, 'ladrillo', LAD);
  caja(16.3, 17.6, B0, TP + 0.1, 12.6, 13.5, 'liso', AM);
  caja(16.3, 17.6, 14.5, TP, 8.3, 12.6, 'liso', BL);
  caja(16.3, 17.6, 14.5, TP, 13.5, 19.5, 'liso', BL);

  // oblique corner: white flank wall, roof edge, brick pier
  caja(20.52, 20.72, B0, TP, 4.15, 8.3, 'liso', BL);
  cajaO(K, 0, 2.9, 14.5, TP, 0.12, 0.3, 'liso', BL);
  cuad([20.55, 14.52, 4.25], [23.25, 14.52, 0.8], [23.25, 14.52, 6.3], [20.55, 14.52, 6.3], 'liso', BL);
  cuad([20.55, T + 0.02, 4.25], [23.25, T + 0.02, 0.8], [23.25, T + 0.02, 6.3], [20.55, T + 0.02, 6.3], 'concreto', GR);
  cajaO(K, 2.85, K.L, B0, TL, 0.02, 1.15, 'ladrillo', LAD);

  // ochre strip between the front windows, and right-hand brick wall
  caja(26.75, 28.55, 4.95, 14.75, 0.48, 0.7, 'liso', AM);
  caja(29.9, 32.05, B0, TL, 8.02, 8.5, 'ladrillo', LAD);
  caja(31.9, 32.06, B0, TL, 8.02, 8.8, 'ladrillo', LAD);
  caja(32.0, 32.95, B0, TL, 17.12, 17.5, 'ladrillo', LAD);
}
