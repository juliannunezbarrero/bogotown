export const medidas = { ancho: 18.8, fondo: 17.3, alto: 3.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Local frames for each wall: origin, direction u, outward normal n, length
  const FR = { x: 1.5, z: 0.22, ux: 0.91834, uz: 0.3958, nx: 0.3958, nz: -0.91834, L: 18.62 };
  const SD = { x: 18.6, z: 7.59, ux: 0, uz: 1, nx: 1, nz: 0, L: 9.56 };
  const BK = { x: 18.6, z: 17.15, ux: -1, uz: 0, nx: 0, nz: 1, L: 18.43 };
  const LF = { x: 0.17, z: 17.15, ux: 0.0783, uz: -0.9969, nx: -0.9969, nz: -0.0783, L: 16.98 };
  const P = (F, t, y, d) => [F.x + F.ux * t + F.nx * d, y, F.z + F.uz * t + F.nz * d];
  const rect = (F, t0, t1, y0, y1, d, m, c) =>
    cuad(P(F, t0, y0, d), P(F, t1, y0, d), P(F, t1, y1, d), P(F, t0, y1, d), m, c);
  const quad = (F, a, b, c, e, d, col) =>
    cuad(P(F, a[0], a[1], d), P(F, b[0], b[1], d), P(F, c[0], c[1], d), P(F, e[0], e[1], d), 'liso', col);
  const bloque = (F, t0, t1, y0, y1, d0, d1, m, c) => {
    rect(F, t0, t1, y0, y1, d1, m, c);
    rect(F, t0, t1, y0, y1, d0, m, c);
    cuad(P(F, t0, y0, d0), P(F, t0, y0, d1), P(F, t0, y1, d1), P(F, t0, y1, d0), m, c);
    cuad(P(F, t1, y0, d0), P(F, t1, y0, d1), P(F, t1, y1, d1), P(F, t1, y1, d0), m, c);
    cuad(P(F, t0, y1, d0), P(F, t1, y1, d0), P(F, t1, y1, d1), P(F, t0, y1, d1), m, c);
    if (y0 > 0.01) cuad(P(F, t0, y0, d0), P(F, t1, y0, d0), P(F, t1, y0, d1), P(F, t0, y0, d1), m, c);
  };
  // Painted ellipse made of horizontal trapezoids
  const mancha = (F, tc, yc, rt, ry, d, col, skew) => {
    const s = skew || 0, n = 6;
    for (let i = 0; i < n; i++) {
      const a = -1.45 + 2.9 * i / n, b = -1.45 + 2.9 * (i + 1) / n;
      const ya = Math.sin(a) * ry, yb = Math.sin(b) * ry;
      const wa = Math.cos(a) * rt, wb = Math.cos(b) * rt;
      quad(F, [tc - wa + s * ya, yc + ya], [tc + wa + s * ya, yc + ya],
        [tc + wb + s * yb, yc + yb], [tc - wb + s * yb, yc + yb], d, col);
    }
  };
  const trazo = (F, t0, y0, t1, y1, w, d, col) => {
    const l = Math.sqrt((t1 - t0) * (t1 - t0) + (y1 - y0) * (y1 - y0));
    const a = -(y1 - y0) / l * w / 2, b = (t1 - t0) / l * w / 2;
    quad(F, [t0 - a, y0 - b], [t1 - a, y1 - b], [t1 + a, y1 + b], [t0 + a, y0 + b], d, col);
  };
  // Small painted block alphabet (the main facade is oblique)
  const G = {
    E: '111100110100111', L: '100100100100111', C: '111100100100111', T: '111010010010010',
    R: '110101110101101', I: '111010010010111', O: '111101101101111', S: '111100111001111',
    A: '010101111101101', V: '101101101101010', D: '110101101101110', M: '101111111101101',
    F: '111100110100100', Q: '111101101111001', U: '101101101101111',
    '3': '111001111001111', '1': '010110010010111', '4': '101101111001001',
    '2': '111001111100111', '6': '111100111101111', '0': '111101101101111'
  };
  const letra = (F, ch, t, y, w, h, d, col) => {
    const g = G[ch];
    if (!g) return;
    for (let r = 0; r < 5; r++) {
      let k = 0;
      while (k < 3) {
        if (g[r * 3 + k] === '1') {
          let e = k;
          while (e < 3 && g[r * 3 + e] === '1') e++;
          rect(F, t + k * w / 3, t + e * w / 3, y + h - (r + 1) * h / 5, y + h - r * h / 5, d, 'liso', col);
          k = e;
        } else k++;
      }
    }
  };
  const texto = (F, s, t0, t1, y, h, d, col) => {
    const p = (t1 - t0) / s.length;
    for (let i = 0; i < s.length; i++) letra(F, s[i], t0 + i * p + p * 0.12, y, p * 0.74, h, d, col);
  };
  // Clay tile coping
  const tejas = (F, t0, t1, H) => {
    const cols = [0x9a4a38, 0xa85643, 0x8b4333, 0xa14f3b];
    const n = Math.round((t1 - t0) / 0.32), p = (t1 - t0) / n;
    for (let i = 0; i < n; i++) {
      const a = t0 + i * p, b = a + p, m = a + p * 0.5, c = cols[(i * 7 + (i >> 2)) % 4];
      cuad(P(F, a, H - 0.03, 0.14), P(F, m, H + 0.05, 0.14), P(F, m, H + 0.2, -0.24), P(F, a, H + 0.12, -0.24), 'liso', c);
      cuad(P(F, m, H + 0.05, 0.14), P(F, b, H - 0.03, 0.14), P(F, b, H + 0.12, -0.24), P(F, m, H + 0.2, -0.24), 'liso', c);
    }
    rect(F, t0, t1, H - 0.02, H + 0.12, -0.22, 'liso', 0x7d3c2e);
    cuad(P(F, t0, H - 0.03, 0.14), P(F, t1, H - 0.03, 0.14), P(F, t1, H - 0.03, -0.2), P(F, t0, H - 0.03, -0.2), 'liso', 0x5e3027);
  };

  const AZUL = 0x2852a0, OSCURO = 0x30384a, PETROLEO = 0x2c4354, NEGRO = 0x151719;
  const BLANCO = 0xdadbd8, AMARILLO = 0xd3a544, GRIS = 0x8b8c88;
  const zl = x => 0.22 + (x - 1.5) * 0.431;

  // ---- Solid core and roof ----
  for (let i = 0; i < 9; i++) {
    const a = 1.6 + i * 1.87, b = a + 1.87;
    caja(a, Math.min(b, 18.35), 0, 3.0, zl(b) + 0.35, 16.95, 'concreto', 0x77777a);
  }
  cuad([1.5, 3.1, 0.22], [18.6, 3.1, 7.59], [18.6, 3.1, 17.15], [0.17, 3.1, 17.15], 'metal', 0x8d9294);
  for (let x = 2; x < 18.3; x += 0.9) caja(x, x + 0.06, 3.05, 3.15, zl(x) + 0.35, 16.95, 'metal', 0x7c8183);
  // Low roof lantern, hidden behind the parapet from the street
  caja(5, 17, 2.95, 3.5, 9.5, 12.5, 'metal', 0x9ba0a1);
  ventana('frente', 5.1, 16.9, 3.14, 3.47, 9.5, { vidrio: 0x5d7484, marco: 0x55595b, grosor: 0.04, saliente: 0.04, nx: 10, ny: 1 });

  // ---- Blind party walls ----
  bloque(LF, 0, LF.L, 0, 3.4, -0.2, 0, 'ladrillo', 0x96604b);
  bloque(BK, 0, BK.L, 0, 3.4, -0.2, 0, 'ladrillo', 0x96604b);
  bloque(LF, 0, LF.L, 3.4, 3.46, -0.22, 0.03, 'concreto', 0x8c8780);
  bloque(BK, 0, BK.L, 3.4, 3.46, -0.22, 0.03, 'concreto', 0x8c8780);

  // ---- Main facade: blue bay with roller shutter ----
  bloque(FR, 0, 2.0, 0, 3.5, -0.2, 0, 'liso', AZUL);
  bloque(FR, 2.0, 4.95, 2.35, 3.5, -0.2, 0, 'liso', AZUL);
  bloque(FR, 4.95, 5.1, 0, 3.5, -0.2, 0, 'liso', AZUL);
  rect(FR, 2.0, 4.95, 0, 2.36, -0.13, 'metal', 0xa9ada9);
  for (let y = 0.1; y < 2.3; y += 0.11) rect(FR, 2.0, 4.95, y, y + 0.025, -0.122, 'metal', 0x6d7270);
  const burb = [[2.6, 1.75, 0.5, 0.45], [3.45, 1.8, 0.45, 0.42], [4.35, 1.8, 0.5, 0.42],
    [2.65, 0.8, 0.52, 0.5], [3.55, 0.75, 0.48, 0.52], [4.35, 0.8, 0.48, 0.5]];
  burb.forEach((b, i) => {
    mancha(FR, b[0], b[1], b[2], b[3], -0.112, 0xc9cecb);
    mancha(FR, b[0], b[1], b[2] - 0.05, b[3] - 0.05, -0.102, 0x2c3032);
    mancha(FR, b[0] + 0.05, b[1] + 0.02, b[2] * 0.62, b[3] * 0.58, -0.092, i === 2 ? 0x86b8c4 : 0x82898a);
    trazo(FR, b[0] - 0.14, b[1] - 0.04, b[0] + 0.18, b[1] + 0.06, 0.05, -0.082, 0x1d2021);
  });
  bloque(FR, 2.0, 4.97, 2.35, 2.8, 0, 0.05, 'liso', 0xc9cac6);
  mancha(FR, 2.3, 2.58, 0.15, 0.17, 0.062, 0x3d3a2c);
  mancha(FR, 2.3, 2.58, 0.08, 0.09, 0.07, 0xc3a552);
  rect(FR, 2.03, 2.11, 2.43, 2.73, 0.062, 'liso', NEGRO);
  texto(FR, 'OMICILIOS', 2.47, 3.55, 2.44, 0.28, 0.062, NEGRO);
  texto(FR, '314 2606616', 3.66, 4.93, 2.44, 0.28, 0.062, NEGRO);
  // Metal downpipe / channel
  bloque(FR, 1.12, 1.22, 2.65, 3.45, 0, 0.08, 'metal', 0xc9d0cf);
  // Blue creature mural
  mancha(FR, 0.95, 0.75, 0.88, 0.8, 0.01, 0xe2e6e8);
  quad(FR, [0.3, 1.2], [1.65, 1.2], [1.5, 2.52], [0.5, 2.42], 0.01, 0xe2e6e8);
  mancha(FR, 0.95, 0.75, 0.8, 0.72, 0.02, 0x17202c);
  quad(FR, [0.38, 1.2], [1.57, 1.2], [1.43, 2.44], [0.57, 2.34], 0.02, 0x17202c);
  mancha(FR, 0.93, 0.76, 0.7, 0.62, 0.03, 0x5b9cc9);
  quad(FR, [0.48, 1.45], [1.45, 1.55], [1.35, 2.34], [0.65, 2.25], 0.03, 0x8fbad8);
  quad(FR, [1.0, 1.55], [1.46, 1.56], [1.35, 2.32], [1.05, 2.29], 0.038, 0xc7a9bd);
  trazo(FR, 0.42, 1.38, 1.58, 1.52, 0.12, 0.045, 0x17202c);
  mancha(FR, 1.33, 1.3, 0.17, 0.1, 0.045, 0xe8e8e4);
  mancha(FR, 1.36, 1.3, 0.05, 0.06, 0.053, 0x111111);
  mancha(FR, 1.15, 0.78, 0.42, 0.33, 0.04, 0x1b1c2b);
  for (let i = 0; i < 4; i++) {
    trazo(FR, 0.86 + i * 0.16, 0.98, 0.94 + i * 0.16, 0.66, 0.05, 0.05, i % 2 ? 0x9a80b8 : 0xc58799);
  }
  trazo(FR, 0.78, 1.85, 0.84, 2.1, 0.04, 0.045, 0x17202c);
  trazo(FR, 0.84, 2.1, 0.92, 1.87, 0.04, 0.045, 0x17202c);
  trazo(FR, 0.92, 1.87, 0.99, 2.12, 0.04, 0.045, 0x17202c);

  // ---- Main facade: long dark wall ----
  bloque(FR, 5.1, 13.1, 0, 3.32, -0.2, 0, 'liso', OSCURO);
  bloque(FR, 5.9, 10.4, 3.32, 3.37, -0.22, 0.02, 'concreto', 0x4a4d55);
  rect(FR, 5.24, 5.48, 2.42, 2.65, 0.015, 'liso', 0xc3c1b8);
  // White round tag
  mancha(FR, 6.35, 0.72, 0.68, 0.72, 0.01, BLANCO);
  mancha(FR, 6.35, 0.7, 0.58, 0.62, 0.02, OSCURO);
  trazo(FR, 6.1, 0.35, 6.1, 0.85, 0.07, 0.03, BLANCO);
  trazo(FR, 6.35, 0.95, 6.3, 0.6, 0.07, 0.03, BLANCO);
  trazo(FR, 6.3, 0.6, 6.68, 0.6, 0.07, 0.03, BLANCO);
  trazo(FR, 6.58, 0.95, 6.58, 0.3, 0.07, 0.03, BLANCO);
  for (let i = 0; i < 4; i++) {
    trazo(FR, 5.4 + i * 0.16, 1.45, 5.5 + i * 0.16, 1.8, 0.025, 0.012, BLANCO);
    trazo(FR, 5.5 + i * 0.16, 1.8, 5.56 + i * 0.16, 1.45, 0.025, 0.02, BLANCO);
  }
  // Silver scribble
  for (let i = 0; i < 6; i++) {
    const a = 6.4 + i * 0.32;
    trazo(FR, a, 1.85, a + 0.18, 2.45, 0.07, 0.012, 0xb2b5ba);
    trazo(FR, a + 0.18, 2.45, a + 0.3, 1.95, 0.07, 0.02, 0xb2b5ba);
  }
  // Large lime green lettering: halo, violet outline, black outline, fill
  const L1 = [[8.8, 1.35, 0.55, 0.95], [9.6, 1.5, 0.52, 1.0], [10.4, 1.55, 0.52, 1.05],
    [11.2, 1.5, 0.52, 1.05], [12.0, 1.4, 0.5, 0.95], [12.55, 1.25, 0.38, 0.7]];
  L1.forEach(b => mancha(FR, b[0], b[1], b[2] + 0.13, b[3] + 0.18, 0.01, 0xa7a9ad, 0.1));
  L1.forEach(b => mancha(FR, b[0], b[1], b[2], b[3], 0.02, 0x7e6da6, 0.1));
  L1.forEach(b => mancha(FR, b[0], b[1], b[2] - 0.06, b[3] - 0.07, 0.03, 0xb9cc79, 0.1));
  quad(FR, [8.75, 0.2], [8.95, 0.2], [9.35, 1.3], [7.9, 1.6], 0.034, 0xb9cc79);
  L1.forEach((b, i) => {
    trazo(FR, b[0] - 0.1, b[1] - b[3] * 0.55, b[0] + 0.08, b[1] + b[3] * 0.5, 0.06, 0.044, 0x55614b);
    trazo(FR, b[0] - 0.05, b[1] + (i % 2 ? 0.2 : -0.1), b[0] + 0.28, b[1] + (i % 2 ? 0.28 : 0.05), 0.05, 0.052, 0x55614b);
  });

  // ---- Main facade: hardware shop end ----
  bloque(FR, 13.1, 13.3, 0, 3.4, -0.2, 0, 'liso', PETROLEO);
  bloque(FR, 13.3, 14.15, 2.35, 3.4, -0.2, 0, 'liso', PETROLEO);
  bloque(FR, 14.15, 16.7, 0, 3.4, -0.2, 0, 'liso', PETROLEO);
  bloque(FR, 16.7, 18.1, 2.35, 3.4, -0.2, 0, 'liso', AZUL);
  bloque(FR, 18.1, 18.62, 0, 3.4, -0.2, 0, 'liso', PETROLEO);
  // Dark recessed entrance
  rect(FR, 13.3, 14.15, 0, 2.36, -0.15, 'metal', 0x20272c);
  rect(FR, 13.38, 14.07, 0.15, 2.27, -0.135, 'vidrio', 0x27343c);
  bloque(FR, 13.7, 13.75, 0.1, 2.3, -0.14, -0.1, 'metal', 0x1c2226);
  // Painted teal panel with yellow line drawing
  rect(FR, 14.25, 16.1, 0.1, 2.2, 0.01, 'liso', 0x4b7078);
  const dib = [[14.5, 1.2, 14.8, 1.8], [14.8, 1.8, 15.15, 1.5], [15.15, 1.5, 15.5, 1.9], [15.5, 1.9, 15.85, 1.4],
    [15.85, 1.4, 15.5, 0.9], [15.5, 0.9, 15.0, 1.1], [15.0, 1.1, 14.7, 0.6], [14.7, 0.6, 15.5, 0.4]];
  dib.forEach(q => trazo(FR, q[0], q[1], q[2], q[3], 0.035, 0.02, 0xc0a548));
  // Painted shop name
  rect(FR, 13.2, 16.65, 2.38, 3.32, 0.01, 'liso', 0x2d4f9b);
  texto(FR, 'ELECTRICOSAVO', 13.3, 15.98, 2.94, 0.3, 0.02, BLANCO);
  texto(FR, 'ALQUILER DE', 14.1, 15.6, 2.71, 0.15, 0.02, AMARILLO);
  texto(FR, 'ESCALERAS', 13.75, 15.8, 2.45, 0.17, 0.02, BLANCO);
  // White corrugated door
  rect(FR, 16.7, 18.1, 0, 2.36, -0.13, 'metal', 0xc6bdb7);
  for (let i = 0; i < 10; i++) {
    rect(FR, 16.74 + i * 0.137, 16.79 + i * 0.137, 0.05, 2.32, -0.118, 'metal', i % 3 ? 0x9b7674 : 0xb35f60);
  }
  rect(FR, 16.75, 17.1, 0.25, 0.9, -0.108, 'liso', 0x7797ad);
  // Faded yellow lettering on the corner pier
  for (let i = 0; i < 8; i++) letra(FR, 'FERRETER'[i], 18.24, 2.05 - i * 0.24, 0.2, 0.18, 0.012, 0xb89750);
  // White sign box
  bloque(FR, 16.1, 17.85, 2.42, 3.36, 0, 0.13, 'liso', 0xdcdcda);
  rect(FR, 16.15, 17.8, 2.47, 3.31, 0.137, 'liso', 0xe6e6e4);
  for (let i = 0; i < 5; i++) {
    rect(FR, 16.3 + (i % 2) * 0.12, 17.6 - (i % 3) * 0.15, 3.15 - i * 0.14, 3.19 - i * 0.14, 0.145, 'liso', 0xa7a8a9);
  }

  // ---- Side street facade ----
  bloque(SD, 0, 6.9, 0, 3.4, -0.2, 0, 'liso', PETROLEO);
  bloque(SD, 6.9, 9.2, 2.5, 3.4, -0.2, 0, 'liso', OSCURO);
  bloque(SD, 9.2, 9.56, 0, 3.4, -0.2, 0, 'liso', 0x8f939b);
  rect(SD, 0, 3.7, 2.42, 3.33, 0.01, 'liso', 0x2b4b94);
  rect(SD, 0.02, 0.6, 0.55, 2.42, 0.01, 'liso', 0x2a3e58);
  rect(SD, 3.7, 6.9, 0, 3.33, 0.008, 'liso', 0x262f3b);
  texto(SD, 'FERRETERIA', 0.1, 3.6, 2.5, 0.42, 0.022, AMARILLO);
  for (let i = 1; i < 10; i++) letra(SD, 'FERRETERIA'[i], 0.17, 2.46 - i * 0.215, 0.25, 0.17, 0.022, AMARILLO);
  aviso('der', 8.0, 8.75, 3.0, 3.29, 18.63, 'CALLE 142', { fondo: 0x2f5a4b, tinta: 0xe3e6df });
  // Faint tags and worn white paint
  for (let i = 0; i < 5; i++) {
    trazo(SD, 0.9 + i * 0.35, 1.3, 1.1 + i * 0.35, 2.0, 0.03, 0.014, 0x56697a);
    trazo(SD, 1.1 + i * 0.35, 2.0, 1.25 + i * 0.35, 1.45, 0.03, 0.02, 0x56697a);
  }
  [[6.15, 2.85, 0.28, 0.25], [6.45, 2.45, 0.3, 0.28], [6.2, 2.05, 0.18, 0.22], [6.65, 2.9, 0.18, 0.2]]
    .forEach((b, i) => mancha(SD, b[0], b[1], b[2], b[3], 0.016 + i * 0.005, 0xa9afb3, 0.2));
  mancha(SD, 5.2, 1.5, 0.55, 0.6, 0.016, 0x3f4650);
  mancha(SD, 5.2, 1.5, 0.45, 0.5, 0.024, 0x262f3b);

  // Double painted gate
  rect(SD, 6.9, 9.2, 0, 2.52, -0.14, 'metal', 0x6f6257);
  const mont = [[7.0, 7.95, 7.4, 7.55, 1.9, 0x5f91aa], [7.5, 8.0, 7.75, 7.85, 1.45, 0xb39b60],
    [8.1, 9.1, 8.5, 8.7, 2.0, 0x5f91aa], [8.2, 8.8, 8.4, 8.5, 1.5, 0xb39b60]];
  mont.forEach((m, i) => {
    const d = -0.128 + (i % 2) * 0.022;
    quad(SD, [m[0], 0.35], [m[1], 0.35], [m[3], m[4]], [m[2], m[4]], d, 0x1d2228);
    quad(SD, [m[0] + 0.09, 0.42], [m[1] - 0.09, 0.42], [m[3] - 0.02, m[4] - 0.14], [m[2] + 0.02, m[4] - 0.14], d + 0.01, m[5]);
  });
  for (let i = 0; i < 4; i++) {
    const a = i < 2 ? 7.1 + i * 0.4 : 7.45 + i * 0.4;
    trazo(SD, a, 0.5, a + 0.3, 1.15, 0.08, -0.09, i % 2 ? 0xd3cfb9 : 0x7c9466);
  }
  for (let i = 1; i < 12; i++) rect(SD, 6.9 + i * 0.19, 6.915 + i * 0.19, 0.05, 2.48, -0.08, 'metal', 0x463e39);
  bloque(SD, 8.02, 8.08, 0, 2.5, -0.14, -0.06, 'metal', 0x2a2726);
  bloque(SD, 6.9, 9.2, 2.46, 2.54, -0.14, 0.03, 'metal', 0x544a44);
  // Notice and black and white scroll lettering
  aviso('der', 6.95, 7.92, 2.62, 3.27, 18.64, 'FERRETERIA', { fondo: 0xd5d8d8, tinta: 0x73787b });
  rect(SD, 7.98, 9.54, 2.57, 2.97, 0.01, 'liso', 0xc5c3c2);
  for (let i = 0; i < 7; i++) {
    const a = 8.05 + i * 0.2;
    trazo(SD, a, 2.62, a + 0.12, 2.92, 0.045, 0.02, 0x222126);
    trazo(SD, a + 0.12, 2.92, a + 0.2, 2.68, 0.045, 0.028, 0x222126);
  }
  for (let i = 0; i < 7; i++) {
    mancha(SD, 9.38, 0.3 + i * 0.33, 0.11, 0.12, 0.012, i % 3 === 0 ? 0x55617c : (i % 3 === 1 ? 0xc6c8ca : 0x7d6f86));
  }

  // ---- Weathered base strips ----
  bloque(FR, 5.1, 13.1, 0, 0.12, 0, 0.03, 'concreto', 0x5a5c60);
  bloque(SD, 0, 6.9, 0, 0.12, 0, 0.03, 'concreto', 0x55585b);

  // ---- Terracotta copings (interrupted over the middle of the dark wall) ----
  tejas(FR, 0, 5.1, 3.5);
  tejas(FR, 5.1, 5.9, 3.32);
  tejas(FR, 10.4, 13.1, 3.32);
  tejas(FR, 13.1, 18.6, 3.4);
  tejas(SD, 0, 9.56, 3.4);
}
