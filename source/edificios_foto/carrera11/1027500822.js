export const medidas = { ancho: 12.3, fondo: 38.4, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.3, R = 12.3;
  const NEGRO = 0x1e1d20, ROJO = 0x742831, BLANCO = 0xd3d0c8, CLARO = 0xd9d3cc, MURO = 0xa79f95;

  // ---------- main volumes ----------
  caja(L, R, 0, 3.95, 0.3, 24, 'concreto', MURO);
  caja(L, R, 3.95, 6.4, 1.5, 24, 'concreto', MURO);
  caja(8.3, R, 0, 6.2, 24, 32.9, 'concreto', 0xa1998e);
  caja(0.1, R, 0, 6.4, 32.9, 37.9, 'concreto', 0xa79f95);

  // ---------- drawing helpers on the front ----------
  const trazo = (pts, w, z, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy);
      if (l < 0.001) continue;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad([a[0] + nx, a[1] + ny, z], [b[0] + nx, b[1] + ny, z],
           [b[0] - nx, b[1] - ny, z], [a[0] - nx, a[1] - ny, z], 'liso', color);
    }
  };
  const arco = (cx, cy, rx, ry, t0, t1, n) => {
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = (t0 + (t1 - t0) * i / n) * Math.PI;
      pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return pts;
  };
  const disco = (cx, cy, rx, ry, z, color) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const ya = -0.98 + 1.96 * i / n, yb = -0.98 + 1.96 * (i + 1) / n;
      const wa = Math.sqrt(1 - ya * ya) * rx, wb = Math.sqrt(1 - yb * yb) * rx;
      cuad([cx - wa, cy + ya * ry, z], [cx + wa, cy + ya * ry, z],
           [cx + wb, cy + yb * ry, z], [cx - wb, cy + yb * ry, z], 'liso', color);
    }
  };

  // ---------- ground floor: black frame ----------
  pano('frente', L, R, 0, 3.8, 0.295, 'liso', NEGRO);
  caja(L, R, 3.2, 3.8, 0.1, 0.3, 'liso', NEGRO);
  const pilares = [[0.3, 0.42], [2.38, 2.47], [4.4, 4.75], [5.48, 5.6], [7.2, 7.3], [7.95, 8.2], [10.23, 10.32], [12.1, 12.3]];
  for (const q of pilares) caja(q[0], q[1], 0, 3.2, 0.1, 0.3, 'liso', NEGRO);
  caja(L, R, 0, 0.06, 0.08, 0.3, 'concreto', 0x7d7a75);

  // roller shutters
  const cortina = (a0, a1, y0, y1, color, raya) => {
    pano('frente', a0, a1, y0, y1, 0.285, 'metal', color);
    const n = Math.round((y1 - y0) / 0.15);
    for (let i = 1; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      pano('frente', a0, a1, y - 0.014, y + 0.014, 0.275, 'liso', raya);
    }
    caja(a0, a1, y0, y0 + 0.07, 0.24, 0.3, 'metal', 0x77756f);
  };
  cortina(0.42, 2.38, 0.06, 2.5, 0xaaa583, 0x807b5c);
  cortina(2.47, 4.4, 0.06, 3.2, 0xb4b1b2, 0x8a8789);
  cortina(4.75, 5.48, 0.82, 3.2, 0xa9a8a7, 0x7f7e7e);
  cortina(5.6, 7.2, 0.06, 3.2, 0xb0afad, 0x858483);
  cortina(7.3, 7.95, 0.82, 3.2, 0xa9a8a7, 0x7f7e7e);
  cortina(8.2, 10.23, 0.06, 3.2, 0xaeadac, 0x838281);
  cortina(10.32, 12.1, 0.06, 3.2, 0xa9a7a5, 0x7e7c7b);

  // low black panels under the narrow shutters
  caja(4.75, 5.48, 0, 0.82, 0.14, 0.3, 'liso', 0x23262b);
  caja(7.3, 7.95, 0, 0.82, 0.14, 0.3, 'liso', 0x23262b);

  // brown sign above the first shutter
  caja(0.42, 2.38, 2.5, 3.2, 0.16, 0.3, 'liso', 0x4a3024);
  aviso('frente', 1.02, 2.32, 2.62, 3.08, 0.145, 'EL TEMPLO', { fondo: 0x4a3024, tinta: 0x1d1512 });
  trazo(arco(0.73, 2.85, 0.23, 0.23, 0, 2, 14), 0.035, 0.145, 0x1d1512);
  trazo([[0.62, 2.93], [0.84, 2.93]], 0.04, 0.145, 0x1d1512);
  trazo([[0.73, 2.93], [0.73, 2.72]], 0.04, 0.145, 0x1d1512);

  // ---------- graffiti ----------
  const G = 0.262, G2 = 0.25, G3 = 0.238;
  const N = 0x222126, W = 0xdcdcdb, MOR = 0x704470;
  // 1: tree in black and white
  for (let i = 0; i < 6; i++) {
    const y = 0.75 + i * 0.26, d = i % 2 ? 0.12 : 0;
    pano('frente', 0.55 + d, 0.98 + d, y, y + 0.13, G, 'liso', 0x35352f);
    pano('frente', 1.75 - d, 2.2 - d, y, y + 0.13, G, 'liso', 0x35352f);
  }
  cuad([1.1, 0.5, G2], [1.72, 0.5, G2], [1.55, 1.75, G2], [1.25, 1.75, G2], 'liso', 0xb9bbba);
  trazo([[1.05, 0.45], [1.25, 0.9], [1.24, 1.5], [0.95, 1.95], [0.65, 2.1]], 0.06, G3, N);
  trazo([[1.78, 0.45], [1.56, 0.9], [1.58, 1.5], [1.85, 1.95], [2.15, 2.1]], 0.06, G3, N);
  trazo([[1.4, 0.5], [1.36, 1.1], [1.43, 1.6], [1.38, 2.15]], 0.05, G3, N);
  trazo([[0.6, 1.95], [0.8, 2.3], [1.0, 2.05], [1.15, 2.35], [1.35, 2.1], [1.55, 2.35], [1.75, 2.1], [2.0, 2.32], [2.2, 2.0]], 0.08, G3, W);
  for (let i = 0; i < 5; i++) trazo([[1.4 + (i - 2) * 0.12, 0.5], [1.4 + (i - 2) * 0.4, 0.13]], 0.03, G3, W);
  trazo([[0.65, 0.3], [2.15, 0.3]], 0.03, G3, W);

  // 2: white face with purple spikes
  for (let i = 0; i < 11; i++) {
    const t = Math.PI * (0.02 + i * 0.096), c = Math.cos(t), s = Math.sin(t);
    const bx = 3.43 + 0.7 * c, by = 1.3 + 0.75 * s;
    const tx = 3.43 + 0.9 * c, ty = 1.3 + 1.32 * s;
    cuad([bx - 0.13 * s, by + 0.13 * c, G], [bx + 0.13 * s, by - 0.13 * c, G],
         [tx + 0.02 * s, ty - 0.02 * c, G], [tx - 0.02 * s, ty + 0.02 * c, G], 'liso', MOR);
  }
  disco(3.43, 1.25, 0.84, 0.88, G2, MOR);
  disco(3.43, 1.2, 0.74, 0.76, 0.244, W);
  trazo(arco(3.43, 1.2, 0.74, 0.76, 0, 2, 20), 0.045, G3, N);
  trazo(arco(3.2, 1.42, 0.2, 0.17, 0, 2, 10), 0.04, G3, N);
  trazo(arco(3.68, 1.45, 0.2, 0.17, 0, 2, 10), 0.04, G3, N);
  trazo(arco(3.45, 1.15, 0.13, 0.1, 0, 2, 8), 0.04, G3, N);
  trazo(arco(3.43, 0.98, 0.45, 0.25, 1, 2, 9), 0.05, G3, N);
  trazo([[2.75, 2.6], [2.95, 2.85], [3.1, 2.55], [3.3, 2.88], [3.45, 2.55], [3.7, 2.85], [3.85, 2.55], [4.1, 2.75]], 0.05, G3, MOR);

  // 3-5: tags and outlined letters
  trazo([[4.85, 1.3], [5.0, 2.0], [5.15, 1.4], [5.35, 2.1], [5.2, 2.5], [4.95, 2.35]], 0.05, G2, N);
  trazo([[4.88, 2.7], [5.35, 2.85]], 0.05, G2, N);
  const palabra = (x, y, w, h, n, g, z, c) => {
    for (let i = 0; i < n; i++) {
      const cx = x + w * (i + 0.5) / n, r = w / n * 0.38;
      if (i % 3 === 0) trazo(arco(cx, y + h / 2, r, h / 2, 0.3, 1.7, 7), g, z, c);
      else if (i % 3 === 1) trazo([[cx - r, y], [cx, y + h], [cx + r, y], [cx - r * 0.5, y + h * 0.4]], g, z, c);
      else trazo(arco(cx, y + h / 2, r, h / 2, 0, 2, 8), g, z, c);
    }
  };
  palabra(5.8, 2.55, 1.2, 0.38, 4, 0.05, G2, N);
  cuad([5.8, 1.15, G], [6.95, 1.1, G], [7.05, 2.2, G], [5.9, 2.35, G], 'liso', 0xc9c9c8);
  trazo([[5.8, 1.15], [5.95, 2.3], [6.25, 2.4], [6.35, 1.8], [6.55, 2.35], [6.85, 2.25], [7.05, 1.7], [6.9, 1.1], [6.5, 1.3], [6.2, 1.05], [5.8, 1.15]], 0.06, G2, N);
  trazo([[6.05, 1.4], [6.15, 2.0], [6.3, 1.45], [6.6, 1.95], [6.75, 1.4]], 0.05, G2, N);
  palabra(5.85, 0.6, 1.1, 0.28, 5, 0.035, G2, N);
  palabra(6.0, 0.22, 0.9, 0.24, 4, 0.035, G2, N);
  trazo([[7.4, 1.2], [7.55, 1.9], [7.7, 1.3], [7.85, 2.0], [7.6, 2.3], [7.42, 2.1]], 0.04, G2, N);
  palabra(7.38, 1.0, 0.5, 0.2, 3, 0.03, G2, N);
  palabra(4.8, 0.22, 0.62, 0.42, 3, 0.05, 0.125, 0x86bccb);
  palabra(7.33, 0.22, 0.58, 0.4, 4, 0.045, 0.125, 0x86bccb);

  // 6: big grey lettering
  palabra(8.4, 2.62, 1.55, 0.34, 6, 0.05, G2, N);
  for (let i = 0; i < 3; i++) {
    const cx = 8.65 + i * 0.56, cy = 1.55 + (i % 2) * 0.1;
    disco(cx, cy, 0.38, 0.75, G - i * 0.003, 0x4c5059);
    trazo(arco(cx, cy, 0.37, 0.74, 0, 2, 14), 0.06, G2, N);
    trazo(arco(cx, cy + 0.27, 0.17, 0.2, 0, 2, 8), 0.07, G3, W);
    trazo(arco(cx, cy - 0.26, 0.19, 0.24, 0.8, 2.2, 8), 0.07, G3, W);
  }
  palabra(8.45, 0.25, 1.5, 0.42, 5, 0.045, G2, N);
  // 7: beige bubbles
  for (let i = 0; i < 3; i++) {
    const cx = 10.72 + i * 0.48;
    disco(cx, 1.6, 0.31, 0.55, G - i * 0.003, 0xa39482);
    trazo(arco(cx, 1.6, 0.3, 0.54, 0, 2, 12), 0.055, G2, N);
    trazo(arco(cx, 1.65, 0.12, 0.24, 0, 2, 8), 0.045, G2, N);
  }
  palabra(10.55, 2.5, 1.3, 0.3, 5, 0.045, G2, 0x3a4d86);
  palabra(10.5, 0.35, 1.4, 0.4, 5, 0.04, G2, N);

  // ---------- awning ----------
  const T0 = 0.2, zt = -1.0;
  inclinado(T0, R, 3.45, zt, 3.92, 0.1, 'liso', ROJO);
  cuad([T0, 3.43, zt], [R, 3.43, zt], [R, 3.79, 0.1], [T0, 3.79, 0.1], 'liso', 0x4d1b22);
  caja(T0, R, 3.2, 3.46, zt - 0.03, zt, 'liso', ROJO);
  pano('frente', T0, R, 3.43, 3.465, zt - 0.04, 'liso', 0xc9b8b4);
  for (const x of [T0, R])
    cuad([x, 3.2, zt], [x, 3.46, zt], [x, 3.92, 0.1], [x, 3.6, 0.1], 'liso', 0x662229);
  for (const x of [2.42, 4.55, 7.25, 8.08, 10.27])
    cuad([x, 3.3, zt], [x, 3.42, zt], [x, 3.78, 0.1], [x, 3.68, 0.1], 'metal', 0x55504e);
  aviso('frente', 5.35, 7.05, 3.23, 3.42, zt - 0.045, 'EXPRESSO 72', { fondo: ROJO, tinta: 0xe8e2de });

  // orange-brown downpipe at the left edge
  caja(0.2, 0.3, 0, 3.9, 0.3, 0.4, 'metal', 0x93543a);

  // ---------- balcony ----------
  caja(L, R, 3.8, 4.1, -0.02, 0.32, 'liso', BLANCO);
  techo(L, R, 0.32, 1.5, 3.96, 'concreto', 0x8c8179);
  caja(L, R, 4.85, 5.0, -0.02, 0.26, 'liso', BLANCO);
  const ped = [0.44, 4.5, 7.7, 12.14];
  for (const x of ped) {
    caja(x - 0.14, x + 0.14, 4.1, 4.85, 0, 0.24, 'liso', BLANCO);
    caja(x - 0.16, x + 0.16, 5.0, 5.05, -0.04, 0.28, 'liso', 0xe0ddd5);
  }
  const perfil = [[4.1, 0.06], [4.32, 0.11], [4.62, 0.05], [4.85, 0.08]];
  const balaustre = (x) => {
    for (let k = 0; k < 3; k++) {
      const a = perfil[k], b = perfil[k + 1];
      for (let i = 0; i < 6; i++) {
        const t = i * Math.PI / 3, u = (i + 1) * Math.PI / 3;
        cuad([x + a[1] * Math.cos(t), a[0], 0.12 + a[1] * Math.sin(t)],
             [x + a[1] * Math.cos(u), a[0], 0.12 + a[1] * Math.sin(u)],
             [x + b[1] * Math.cos(u), b[0], 0.12 + b[1] * Math.sin(u)],
             [x + b[1] * Math.cos(t), b[0], 0.12 + b[1] * Math.sin(t)],
             'liso', k === 1 ? 0xcfccc4 : BLANCO);
      }
    }
  };
  for (let s = 0; s < 3; s++) {
    const a = ped[s] + 0.14, b = ped[s + 1] - 0.14;
    const n = Math.round((b - a) / 0.3);
    for (let i = 0; i < n; i++) balaustre(a + (b - a) * (i + 0.5) / n);
  }

  // ---------- recessed second floor ----------
  pano('frente', L, R, 3.95, 6.4, 1.49, 'liso', 0x554f4d);
  for (let i = 0; i < 6; i++) {
    const cx = 1.05 + i * 1.22, r = 0.38, ys = 5.25, z = 1.46;
    pano('frente', cx - r, cx + r, 4.1, ys, z, 'vidrio', 0x26312f);
    for (let k = 0; k < 5; k++) {
      const h0 = 0.98 * k / 5, h1 = 0.98 * (k + 1) / 5;
      const w0 = r * Math.sqrt(1 - h0 * h0), w1 = r * Math.sqrt(1 - h1 * h1);
      cuad([cx - w0, ys + h0 * r, z], [cx + w0, ys + h0 * r, z],
           [cx + w1, ys + h1 * r, z], [cx - w1, ys + h1 * r, z], 'vidrio', 0x26312f);
    }
    trazo([[cx + r, 4.1]].concat(arco(cx, ys, r, r, 0, 1, 10), [[cx - r, 4.1]]), 0.07, 1.445, 0x2a2728);
    trazo([[cx, 4.1], [cx, ys + r]], 0.035, 1.445, 0x2a2728);
    trazo([[cx - r, ys], [cx + r, ys]], 0.035, 1.445, 0x2a2728);
  }
  caja(7.78, 7.92, 3.95, 6.2, 1.36, 1.5, 'liso', 0x2c2a2b);
  rejilla(7.95, 12.12, 3.98, 5.85, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.48, { vidrio: 0x34485a, marco: 0x232428, grosor: 0.05 });
  }, { margenX: 0.02, margenY: 0.02 });
  caja(7.92, R, 5.87, 6.2, 1.38, 1.5, 'liso', 0x242326);

  // end walls and slim posts holding the eave
  caja(L, 0.4, 3.95, 6.2, 0.3, 1.5, 'liso', 0x8b807a);
  caja(12.2, R, 3.95, 6.2, 0.3, 1.5, 'liso', 0x3a3a3f);
  for (const x of [4.5, 7.7]) caja(x - 0.04, x + 0.04, 5.0, 6.2, 0.08, 0.16, 'metal', 0x2a292b);

  // red eave and low front roof
  caja(0.2, R, 6.2, 6.42, -0.15, 1.6, 'liso', ROJO);
  pano('frente', 0.2, R, 6.2, 6.25, -0.16, 'liso', 0x4c1b22);
  inclinado(0.2, R, 6.42, -0.15, 6.9, 4, 'liso', 0x7c3238);
  for (const x of [L, R])
    cuad([x, 6.4, -0.15], [x, 6.42, -0.15], [x, 6.9, 4], [x, 6.4, 4], 'liso', ROJO);

  // ---------- white gable and main pitched roof ----------
  const C = 4.8, HC = 9.0, HL = 7.65, HR = 6.88;
  for (const z of [4, 24]) {
    const col = z === 4 ? CLARO : MURO;
    cuad([L, 6.4, z], [C, 6.4, z], [C, HC, z], [L, HL, z], 'liso', col);
    cuad([C, 6.4, z], [R, 6.4, z], [R, HR, z], [C, HC, z], 'liso', col);
  }
  cuad([L, HL - 0.1, 3.97], [C, HC - 0.1, 3.97], [C, HC + 0.03, 3.97], [L, HL + 0.03, 3.97], 'liso', 0x8d8480);
  cuad([C, HC - 0.1, 3.97], [R, HR - 0.1, 3.97], [R, HR + 0.03, 3.97], [C, HC + 0.03, 3.97], 'liso', 0x8d8480);
  pano('izq', 4, 24, 6.4, HL, L, 'concreto', MURO);
  pano('der', 4, 24, 6.4, HR, R, 'concreto', MURO);
  const TEJA = 0x87796f;
  cuad([L, HL, 3.96], [C, HC, 3.96], [C, HC, 24], [L, HL, 24], 'liso', TEJA);
  cuad([C, HC, 3.96], [R, HR, 3.96], [R, HR, 24], [C, HC, 24], 'liso', TEJA);
  caja(C - 0.12, C + 0.12, HC - 0.06, HC + 0.06, 3.96, 24, 'liso', 0x6f625a);
  const hd = (x) => HC + (HR - HC) * (x - C) / (R - C) + 0.02;
  const hi = (x) => HL + (HC - HL) * (x - L) / (C - L) + 0.02;
  for (let z = 5.5; z < 23.5; z += 1.5) {
    cuad([L, hi(L), z], [C, hi(C), z], [C, hi(C), z + 0.06], [L, hi(L), z + 0.06], 'liso', 0x6c6058);
    cuad([C, hd(C), z], [R, hd(R), z], [R, hd(R), z + 0.06], [C, hd(C), z + 0.06], 'liso', 0x6c6058);
  }
  for (const z of [8.6, 14.6, 20.6]) {
    cuad([6.6, hd(6.6), z], [9.4, hd(9.4), z], [9.4, hd(9.4), z + 0.8], [6.6, hd(6.6), z + 0.8], 'vidrio', 0x9fb0b4);
    cuad([1.6, hi(1.6), z], [3.8, hi(3.8), z], [3.8, hi(3.8), z + 0.8], [1.6, hi(1.6), z + 0.8], 'vidrio', 0x9fb0b4);
  }

  // ---------- rear wings, courtyard and back ----------
  techo(8.3, R, 24, 32.9, 6.22, 'concreto', 0x77736d);
  techo(0.1, R, 32.9, 37.9, 6.42, 'concreto', 0x77736d);
  caja(8.3, 8.45, 6.2, 6.55, 24, 32.9, 'concreto', MURO);
  caja(12.15, R, 6.2, 6.55, 24, 32.9, 'concreto', MURO);
  caja(0.1, R, 6.4, 6.8, 37.75, 37.9, 'concreto', MURO);
  caja(0.1, R, 6.4, 6.8, 32.9, 33.05, 'concreto', MURO);
  caja(0.1, 0.25, 6.4, 6.8, 33.05, 37.75, 'concreto', MURO);
  caja(12.15, R, 6.4, 6.8, 33.05, 37.75, 'concreto', MURO);
  caja(9.6, 11.2, 6.4, 7.6, 34.2, 35.8, 'concreto', 0x8f8982);

  const op = { vidrio: 0x3b4a50, marco: 0x4a4744, nx: 2 };
  for (const y of [1.0, 4.3]) {
    rejilla(0.8, 11.9, y, y + 1.4, 4, 1, (a0, a1, y0, y1) => {
      if (y > 2 || a0 > 3.5) ventana('fondo', a0, a1, y0, y1, 37.9, op);
    }, { margenX: 0.5, margenY: 0 });
    rejilla(0.8, 7.8, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 24, op);
      ventana('frente', a0, a1, y0, y1, 32.9, op);
    }, { margenX: 0.45, margenY: 0 });
    rejilla(24.4, 32.5, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('izq', a0, a1, y0, y1, 8.3, op);
    }, { margenX: 0.5, margenY: 0 });
  }
  pano('fondo', 1.2, 2.3, 0, 2.3, 37.92, 'metal', 0x4b4643);

  // party walls: subtle slab line
  pano('izq', 1.6, 24, 3.75, 3.95, 0.285, 'concreto', 0x8f877d);
}
