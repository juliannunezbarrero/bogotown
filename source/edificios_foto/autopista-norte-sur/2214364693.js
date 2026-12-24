export const medidas = { ancho: 216.6, fondo: 59.5, alto: 22 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xad7355, BR2 = 0x9a5f45, TEJA = 0xc97363, AZUL = 0x263a80, GRIS = 0x8d8c88,
        VID = 0x39464f, MAR = 0x33302e, CREMA = 0xd8c9a4, NEG = 0x25262a, BLANCO = 0xe9e9e6;
  const vo = { vidrio: VID, marco: MAR };

  // pair of small windows, the typical motif of the complex
  const par = (cara, c, y, p, w = 0.95, h = 0.85) => {
    ventana(cara, c - w - 0.15, c - 0.15, y, y + h, p, vo);
    ventana(cara, c + 0.15, c + w + 0.15, y, y + h, p, vo);
  };

  // ---------- 1. LEFT WING: chamfered volume, tiled skirt, blue parapet ----------
  const oct = (x0, x1, z0, z1, c) => [
    [x0 + c, z0], [x1 - c, z0], [x1, z0 + c], [x1, z1 - c],
    [x1 - c, z1], [x0 + c, z1], [x0, z1 - c], [x0, z0 + c]];
  const ins = 4.5, ye = 6.6, yt = 8.8, yp = 9.8;
  const P = oct(0.3, 66, 14, 59, 14);
  const Q = oct(0.3 + ins, 66 - ins, 14 + ins, 59 - ins, 14 - 0.586 * ins);
  caja(15, 51, 0, yt, 19, 54, 'ladrillo', BR2);
  for (let i = 0; i < 8; i++) {
    const a = P[i], b = P[(i + 1) % 8], c = Q[i], d = Q[(i + 1) % 8];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], ye, b[1]], [a[0], ye, a[1]], 'ladrillo', BR2);
    cuad([a[0], ye, a[1]], [b[0], ye, b[1]], [d[0], yt, d[1]], [c[0], yt, c[1]], 'metal', TEJA);
    cuad([c[0], yt, c[1]], [d[0], yt, d[1]], [d[0], yp, d[1]], [c[0], yp, c[1]], 'liso', AZUL);
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, nx = uz, nz = -ux;
    const placa = (s0, s1, y0, y1, o, mat, col) => {
      const x0 = a[0] + ux * s0 + nx * o, z0 = a[1] + uz * s0 + nz * o;
      const x1 = a[0] + ux * s1 + nx * o, z1 = a[1] + uz * s1 + nz * o;
      cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], mat, col);
    };
    // roof ribs
    const nr = Math.round(L / 3);
    for (let k = 0; k <= nr; k++) {
      const t = k / nr;
      const bx = a[0] + (b[0] - a[0]) * t, bz = a[1] + (b[1] - a[1]) * t;
      const tx = c[0] + (d[0] - c[0]) * t, tz = c[1] + (d[1] - c[1]) * t;
      cuad([bx, ye + 0.05, bz], [bx + ux * 0.12, ye + 0.05, bz + uz * 0.12],
           [tx + ux * 0.12, yt + 0.05, tz + uz * 0.12], [tx, yt + 0.05, tz], 'metal', 0xb56052);
    }
    // windows on the oblique faces
    if (i % 2 === 1) {
      for (let k = 0; k < 4; k++) {
        const s = L * (k + 0.5) / 4;
        if (i === 1 && s > 9) continue;
        for (const y of [1.5, 4.6]) for (const q of [-1.1, 0.15]) {
          placa(s + q - 0.07, s + q + 1.02, y - 0.07, y + 0.97, 0.03, 'metal', MAR);
          placa(s + q, s + q + 0.95, y, y + 0.9, 0.06, 'vidrio', VID);
        }
      }
    }
  }
  const tapa = (R, y, m, col) => {
    for (const f of [[0, 1, 2, 3], [0, 3, 4, 7], [4, 5, 6, 7]])
      cuad(...f.map(k => [R[k][0], y, R[k][1]]), m, col);
  };
  tapa(Q, 9.6, 'concreto', GRIS);
  for (const x of [17, 42, 46.5, 50.5]) { par('frente', x, 4.7, 14); par('frente', x, 1.5, 14); }
  for (let x = 18; x < 51; x += 5.5) { par('fondo', x, 4.7, 59); par('fondo', x, 1.5, 59); }
  for (const z of [30.5, 36.5, 42.5]) { par('izq', z, 4.7, 0.3); par('izq', z, 1.5, 0.3); }
  aviso('frente', 15, 18.9, 3.4, 4.2, 13.9, 'NOTARIA 40', { fondo: 0x2a2220, tinta: 0xf0eee6 });
  pano('frente', 15, 18.9, 3.4, 4.2, 13.95, 'liso', 0x2a2220);
  aviso('izq', 34.5, 38.5, 3.4, 4.2, 0.2, 'NOTARIA 40', { fondo: 0x2a2220, tinta: 0xf0eee6 });
  for (const x of [19.6, 39.2]) {
    caja(x, x + 1, 0, 7.4, 13.1, 14.1, 'metal', NEG);
    caja(x - 0.15, x + 1.15, 7.4, 8.3, 12.95, 14.6, 'metal', 0xa3a29d);
  }

  // Steel lantern on the roof
  {
    const x0 = 29.6, x1 = 36.6, z0 = 31.5, z1 = 38.5, xm = 33.1, zm = 35, g = 0.12, y0 = 9.5, y1 = 16;
    for (const x of [x0, x1]) for (const z of [z0, z1]) {
      caja(x - g, x + g, y0, y1, z - g, z + g, 'metal', NEG);
      cuad([x - g, y1, z], [x + g, y1, z], [xm + g, 18.6, zm], [xm - g, 18.6, zm], 'metal', NEG);
      cuad([x, y1, z - g], [x, y1, z + g], [xm, 18.6, zm + g], [xm, 18.6, zm - g], 'metal', NEG);
    }
    for (const y of [12.6, 14.3, 15.9]) {
      for (const z of [z0, z1]) caja(x0, x1, y - 0.08, y + 0.08, z - 0.08, z + 0.08, 'metal', NEG);
      for (const x of [x0, x1]) caja(x - 0.08, x + 0.08, y - 0.08, y + 0.08, z0, z1, 'metal', NEG);
    }
    for (const z of [z0, z1]) {
      caja(xm - 0.07, xm + 0.07, y0, y1, z - 0.07, z + 0.07, 'metal', NEG);
      for (const [a, b] of [[x0, xm], [xm, x1]]) {
        cuad([a, y0, z], [a, y0 + 0.18, z], [b, 12.6, z], [b, 12.42, z], 'metal', NEG);
        cuad([b, y0, z], [b, y0 + 0.18, z], [a, 12.6, z], [a, 12.42, z], 'metal', NEG);
      }
    }
    for (const x of [x0, x1]) for (const [a, b] of [[z0, zm], [zm, z1]]) {
      cuad([x, y0, a], [x, y0 + 0.18, a], [x, 12.6, b], [x, 12.42, b], 'metal', NEG);
      cuad([x, y0, b], [x, y0 + 0.18, b], [x, 12.6, a], [x, 12.42, a], 'metal', NEG);
    }
    caja(xm - 0.07, xm + 0.07, 18.4, 22, zm - 0.07, zm + 0.07, 'metal', NEG);
    caja(xm - 0.5, xm + 0.5, 19.65, 20.35, zm - 0.35, zm + 0.35, 'metal', NEG);
    caja(xm - 0.35, xm + 0.35, 19.5, 20.5, zm - 0.35, zm + 0.35, 'metal', NEG);
    caja(xm - 0.35, xm + 0.35, 19.65, 20.35, zm - 0.5, zm + 0.5, 'metal', NEG);
  }

  // ---------- Brick gateway + vaulted entrance ----------
  caja(22.5, 28, 0, 5.2, 1, 5, 'ladrillo', BR2);
  for (let k = 0; k < 3; k++) caja(22.5 - 0.12 * (k + 1), 28, 3.7 + k * 0.35, 4.05 + k * 0.35, 1 - 0.12 * (k + 1), 5, 'ladrillo', 0x87503b);
  caja(22.5, 23.5, 5.2, 8.3, 1, 5, 'ladrillo', BR2);
  caja(26.8, 28, 5.2, 9, 1, 5, 'ladrillo', BR2);
  caja(28, 28.8, 0, 7.4, 1.6, 4.6, 'ladrillo', BR2);
  caja(28.8, 29.5, 0, 5.4, 2, 4.6, 'ladrillo', BR2);
  caja(22.5, 28, 7.7, 8.3, 1, 5, 'ladrillo', BR2);
  for (const z of [1, 5])
    cuad([22.5, 8.3, z], [27.4, 8.3, z], [24.95, 10.7, z], [23.725, 9.5, z], 'ladrillo', 0x93887a);
  cuad([22.4, 8.25, 0.9], [22.4, 8.25, 5.1], [24.95, 10.75, 5.1], [24.95, 10.75, 0.9], 'ladrillo', BR2);
  cuad([27.5, 8.25, 0.9], [27.5, 8.25, 5.1], [24.95, 10.75, 5.1], [24.95, 10.75, 0.9], 'ladrillo', BR2);
  caja(28, 38, 0, 2.6, 4.6, 14.1, 'ladrillo', BR2);
  for (let k = 0; k < 6; k++) caja(30.5, 36, 0, 2.2 - k * 0.38, 4 - k * 0.6, 4.6 - k * 0.6, 'concreto', 0x85837f);
  baranda('frente', 36, 38, 2.6, 4.75, { alto: 1, color: AZUL, cada: 0.3 });
  baranda('der', 4.7, 14, 2.6, 37.9, { alto: 1, color: AZUL, cada: 0.35 });
  for (const x of [28.9, 37.5]) for (const z of [5, 9.3, 13.6])
    caja(x - 0.12, x + 0.12, 2.6, 5.7, z - 0.12, z + 0.12, 'metal', AZUL);
  for (const x of [28.9, 37.5]) caja(x - 0.1, x + 0.1, 5.5, 5.7, 4.6, 14, 'metal', AZUL);
  {
    const n = 10, cx = 33.2, r = 4.6;
    for (let k = 0; k < n; k++) {
      const a = Math.PI * k / n, b = Math.PI * (k + 1) / n;
      const xa = cx - r * Math.cos(a), xb = cx - r * Math.cos(b);
      const ya = 5.6 + 1.9 * Math.sin(a), yb = 5.6 + 1.9 * Math.sin(b);
      cuad([xa, ya, 4.4], [xb, yb, 4.4], [xb, yb, 14], [xa, ya, 14], 'liso', CREMA);
      for (let j = 0; j < 6; j++) {
        const z = 4.4 + j * 1.88;
        cuad([xa, ya + 0.04, z], [xb, yb + 0.04, z], [xb, yb + 0.04, z + 0.12], [xa, ya + 0.04, z + 0.12], 'metal', 0x4a4a48);
      }
    }
  }
  ventana('frente', 29.8, 36.6, 2.6, 5.2, 14, { vidrio: VID, marco: AZUL, nx: 5, ny: 2 });

  // ---------- Generic wing with front tiled slope and blue parapet ----------
  const ala = (x0, x1, z0, zb, yb, ys, d, col) => {
    caja(x0, x1, 0, yb, z0, zb, 'ladrillo', col);
    caja(x0, x1, yb, ys, z0 + d, zb, 'ladrillo', col);
    caja(x0, x1, ys, ys + 1, z0 + d, zb, 'liso', AZUL);
    techo(x0 + 0.3, x1 - 0.3, z0 + d + 0.3, zb - 0.3, ys + 1.02, 'concreto', GRIS);
    inclinado(x0, x1, yb + 0.05, z0 - 0.25, ys, z0 + d, 'metal', TEJA);
    caja(x0, x1, yb - 0.15, yb + 0.05, z0 - 0.25, z0, 'metal', 0xb56052);
    for (const x of [x0, x1])
      cuad([x, yb, z0], [x, yb, z0 + d], [x, ys, z0 + d], [x, (yb + ys) / 2, z0 + d / 2], 'ladrillo', col);
    for (let x = x0 + 0.5; x < x1 - 0.2; x += 1.5)
      inclinado(x, x + 0.1, yb + 0.1, z0 - 0.25, ys + 0.05, z0 + d, 'metal', 0xb56052);
  };

  // ---------- 2. Second pavilion, beside the tower ----------
  ala(60, 88, 22, 46, 6.6, 8.8, 4.5, BR);
  for (let k = 0; k < 5; k++) {
    const x = 64 + k * 5;
    par('frente', x, 4.7, 22);
    if (k % 2 === 0) ventana('frente', x - 1.5, x + 1.5, 0.2, 2.8, 22, { vidrio: VID, marco: MAR, nx: 3 });
    else par('frente', x, 1.6, 22);
    if (x > 67) { par('fondo', x, 4.7, 46); par('fondo', x, 1.6, 46); }
  }
  aviso('frente', 66.4, 70.8, 3.3, 4.2, 21.9, 'LOCALES', { fondo: 0x8a8f94, tinta: 0xffffff });
  aviso('frente', 76, 81, 3.3, 4.2, 21.9, 'CENTRO COMERCIAL', { fondo: 0x2b2b2e, tinta: 0xffffff });

  // ---------- 3. Recessed link left of the tower, and body behind it ----------
  caja(88, 114, 0, 8, 24, 43, 'ladrillo', BR);
  techo(88.2, 113.8, 24.2, 42.8, 8.03, 'concreto', GRIS);
  const toldo = (x0, x1, z) => {
    inclinado(x0, x1, 3.3, z - 3, 4.8, z, 'metal', 0x2b4bad);
    caja(x0, x1, 3.05, 3.32, z - 3, z - 2.85, 'metal', 0x2b4bad);
    for (const x of [x0, x1 - 0.12]) caja(x, x + 0.12, 3.1, 3.3, z - 3, z, 'metal', 0x2b4bad);
    for (let x = x0 + 0.4; x < x1; x += 0.6) inclinado(x, x + 0.07, 3.35, z - 3, 4.85, z, 'metal', 0x1d3687);
    ventana('frente', x0 + 1, x1 - 1, 0.05, 2.9, z, { vidrio: VID, marco: MAR, nx: 5, ny: 2 });
  };
  toldo(88, 96, 24);
  par('frente', 90.3, 5.6, 24); par('frente', 93.7, 5.6, 24);
  for (let x = 91; x < 113; x += 5) { par('fondo', x, 5, 43); par('fondo', x, 1.8, 43); }

  // ---------- 4. Five-storey tower with gabled roofs ----------
  const dosAguas = (x0, x1, z0, z1, y, h, col) => {
    const m = (x0 + x1) / 2;
    for (const z of [z0, z1])
      cuad([x0, y, z], [x1, y, z], [m, y + h, z], [(x0 + m) / 2, y + h / 2, z], 'ladrillo', col);
    cuad([x0 - 0.1, y, z0 - 0.15], [x0 - 0.1, y, z1 + 0.15], [m, y + h + 0.08, z1 + 0.15], [m, y + h + 0.08, z0 - 0.15], 'metal', TEJA);
    cuad([x1 + 0.1, y, z0 - 0.15], [x1 + 0.1, y, z1 + 0.15], [m, y + h + 0.08, z1 + 0.15], [m, y + h + 0.08, z0 - 0.15], 'metal', TEJA);
  };
  caja(96, 101.5, 0, 13.6, 2, 24, 'ladrillo', BR);
  dosAguas(96, 101.5, 2, 24, 13.6, 1.7, BR);
  caja(101.5, 106, 0, 17, 3.2, 14, 'ladrillo', 0xb58569);
  dosAguas(101.5, 106, 3.2, 14, 17, 1.5, 0xb58569);
  caja(101.5, 106, 0, 14.4, 14, 24, 'ladrillo', BR);
  techo(101.5, 106, 14, 24, 14.43, 'metal', TEJA);
  caja(106, 114, 0, 14.6, 0.5, 24, 'ladrillo', BR);
  dosAguas(106, 114, 0.5, 24, 14.6, 2.9, BR);
  for (const [x, z, y] of [[103.7, 6, 18.3], [103.7, 11, 18.3]])
    caja(x - 0.04, x + 0.04, y, 21.3, z - 0.04, z + 0.04, 'metal', 0x777777);
  for (let f = 0; f < 5; f++) {
    const y = 0.9 + f * 2.85;
    if (f === 0) {
      ventana('frente', 107, 113, 0.1, 2.5, 0.5, { vidrio: VID, marco: MAR, nx: 5 });
    } else {
      ventana('frente', 107.6, 112.4, y, y + 1.5, 0.5, { vidrio: VID, marco: MAR, nx: 4 });
    }
    ventana('frente', 97.2, 100.3, y, y + 1.4, 2, { vidrio: VID, marco: MAR, nx: 2 });
    if (f > 0) ventana('frente', 103.2, 104.3, y, y + 1.3, 3.2, vo);
    for (const z of [4.5, 9, 13.5, 18]) ventana('izq', z, z + 2, y, y + 1.4, 96, { vidrio: VID, marco: MAR, nx: 2 });
    for (const z of [2, 5]) ventana('der', z, z + 1.8, y, y + 1.4, 114, { vidrio: VID, marco: MAR, nx: 2 });
    if (y > 10) for (const z of [10, 14.5, 19]) ventana('der', z, z + 2, y, y + 1.4, 114, { vidrio: VID, marco: MAR, nx: 2 });
    if (y > 8.3) for (const x of [98, 103, 109.2]) ventana('fondo', x, x + 1.8, y, y + 1.4, 24, vo);
  }
  // sloped brow over the top left window
  inclinado(96.8, 100.7, 13.0, 1.4, 13.5, 2, 'metal', 0x9a9a94);

  // ---------- 5. Block with the big Mazurén sign ----------
  caja(114, 126, 0, 9.8, 8, 43, 'ladrillo', BR);
  caja(114, 126.1, 9.8, 10, 7.9, 43, 'ladrillo', 0x8c553f);
  techo(114.2, 125.9, 8.2, 42.8, 10.03, 'concreto', GRIS);
  caja(114.4, 125.6, 5.4, 9.5, 7.7, 8, 'liso', BLANCO);
  aviso('frente', 117.6, 125.4, 6.7, 9.2, 7.66, 'Mazurén', { fondo: BLANCO, tinta: 0xe05a2b });
  aviso('frente', 118.4, 125, 5.7, 6.6, 7.66, 'CENTRO COMERCIAL', { fondo: BLANCO, tinta: 0x2c3f86 });
  { // circular logo
    const cx = 116.1, cy = 7.5, n = 16;
    for (let k = 0; k < n; k++) {
      const a = 2 * Math.PI * k / n, b = 2 * Math.PI * (k + 1) / n;
      for (const [r, s, c] of [[1.3, 0.98, 0x2c4590], [0.8, 0.5, k > 3 && k < 12 ? 0xe05a2b : 0x2c4590]])
        cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), 7.65], [cx + r * Math.cos(b), cy + r * Math.sin(b), 7.65],
             [cx + s * Math.cos(b), cy + s * Math.sin(b), 7.65], [cx + s * Math.cos(a), cy + s * Math.sin(a), 7.65], 'liso', c);
    }
  }
  for (const x of [117, 122.8]) { par('frente', x, 4.1, 8); par('frente', x, 1.4, 8); }
  for (const z of [12, 16]) par('der', z, 1.6, 126);
  par('fondo', 120, 5, 43); par('fondo', 120, 1.8, 43);

  // ---------- 6. Entrance recess with blue awning ----------
  caja(126, 136, 0, 7.6, 22, 43, 'ladrillo', BR);
  caja(126, 136, 5.9, 6.1, 21.9, 22, 'ladrillo', 0xc08a68);
  techo(126.1, 135.9, 22.1, 42.9, 7.63, 'concreto', GRIS);
  toldo(126, 136, 22);
  for (const x of [128, 131, 134]) par('frente', x, 4.95, 22, 0.8, 0.8);

  // ---------- 7. Long two-storey wall with shop signs ----------
  caja(136, 168, 0, 8.1, 20, 43, 'ladrillo', BR);
  caja(136, 168, 8.1, 8.3, 19.9, 43, 'concreto', 0xb9aa9a);
  caja(138, 167, 8.3, 9, 25, 41, 'metal', 0xa9adae);
  for (let x = 140; x < 167; x += 3) caja(x, x + 0.15, 9, 9.12, 25, 41, 'metal', 0x8d9192);
  const letrero = (x0, x1, y0, y1, t, fondo, tinta) => {
    caja(x0, x1, y0, y1, 19.8, 20, 'liso', fondo);
    aviso('frente', x0 + 0.05, x1 - 0.05, y0 + 0.05, y1 - 0.05, 19.76, t, { fondo, tinta });
  };
  letrero(136.4, 151.8, 6.5, 7.6, 'Banco de Bogotá', 0x2348a5, 0xffffff);
  letrero(151.9, 155.8, 6.5, 7.6, 'Servientrega', 0x3c9a4c, 0xffffff);
  letrero(155.9, 160, 6.6, 7.5, 'LOCALES', 0x2f3a38, 0xd9e4d8);
  letrero(136.4, 140.3, 3.7, 4.7, 'SPA', 0x4d8d9c, 0xffffff);
  letrero(140.4, 144.4, 3.7, 4.7, 'ROYAL CASINO', 0x2a1f20, 0xe0523a);
  letrero(146, 149.9, 3.7, 4.7, 'DEPORTES', 0x1f2023, 0xffffff);
  letrero(150, 154, 3.7, 4.5, 'ODONTOLOGÍA', 0xdedfdd, 0x55585c);
  letrero(156, 158.8, 3.8, 4.8, 'KUMON', 0x54acd4, 0xffffff);
  for (const x of [138.2, 142.2, 150.8, 158, 163, 166]) par('frente', x, 5.15, 20, 0.85, 0.9);
  for (const x of [140.2, 146, 150.6, 156.5]) par('frente', x, 1.7, 20, 0.85, 0.9);
  ventana('frente', 160.5, 166.5, 0.1, 2.9, 20, { vidrio: VID, marco: MAR, nx: 4 });
  for (let x = 130; x < 167; x += 6) { par('fondo', x, 5, 43); par('fondo', x, 1.8, 43); }

  // ---------- 8. Olímpica supermarket ----------
  ala(168, 216.3, 18, 43, 7.9, 9.1, 3.5, BR);
  for (let x = 168.6; x < 216; x += 1.5) caja(x, x + 0.3, 10.1, 10.28, 21.4, 21.8, 'liso', AZUL);
  caja(168, 216.3, 6.3, 6.45, 17.94, 18, 'ladrillo', 0x8c553f);
  aviso('frente', 171.3, 175.8, 6.95, 7.5, 17.92, 'SUPERTIENDA', { fondo: BR, tinta: 0x263a80 });
  aviso('frente', 171.3, 175.8, 6.45, 6.95, 17.9, 'Y DROGUERÍA', { fondo: BR, tinta: 0x263a80 });
  // glazed entrance with canopy
  ventana('frente', 171.5, 176, 0.05, 3.2, 18, { vidrio: 0x4c6470, marco: BLANCO, nx: 4, ny: 2 });
  inclinado(170.8, 176.4, 3.5, 16.6, 4.2, 18, 'vidrio', 0x8fa9b5);
  caja(170.8, 176.4, 3.4, 3.55, 16.55, 16.7, 'metal', 0xb9bdbf);
  for (const x of [170.8, 176.3]) caja(x, x + 0.1, 3.4, 3.55, 16.6, 18, 'metal', 0xb9bdbf);
  // main sign
  const ROJO = 0xb0303c;
  caja(177.2, 196.4, 4.15, 6.05, 17.7, 18, 'liso', ROJO);
  aviso('frente', 181.6, 196, 4.3, 5.9, 17.66, 'OLIMPICA', { fondo: ROJO, tinta: 0xffffff });
  cuad([177.2, 4.15, 17.66], [178.2, 4.15, 17.66], [179.6, 6.05, 17.66], [177.2, 6.05, 17.66], 'liso', 0x2b3f85);
  {
    const cx = 179.9, cy = 4.98, n = 12;
    const disco = (r, z, c) => {
      for (let k = 0; k < n; k += 2) {
        const q = j => [cx + r * Math.cos(2 * Math.PI * j / n), cy + r * Math.sin(2 * Math.PI * j / n), z];
        cuad([cx, cy, z], q(k), q(k + 1), q(k + 2), 'liso', c);
      }
    };
    disco(0.8, 17.64, 0xffffff);
    disco(0.62, 17.62, 0x2b3f85);
    cuad([cx - 0.35, cy - 0.2, 17.6], [cx, cy - 0.5, 17.6], [cx + 0.38, cy - 0.1, 17.6], [cx + 0.05, cy + 0.95, 17.6], 'liso', 0xffffff);
    cuad([cx - 0.17, cy - 0.17, 17.58], [cx, cy - 0.35, 17.58], [cx + 0.2, cy - 0.1, 17.58], [cx + 0.04, cy + 0.5, 17.58], 'liso', 0xd8343c);
  }
  // big shop windows between brick piers
  for (let k = 0; k < 6; k++) {
    const x = 177.3 + k * 6.45;
    ventana('frente', x, x + 5.4, 0.45, 3.75, 18, { vidrio: 0x566b78, marco: 0xc8cccd, nx: 4, ny: 2 });
    pano('frente', x + 0.1, x + 5.3, 2.45, 3.65, 17.9, 'vidrio', 0x9fb0ba);
    caja(x, x + 5.4, 0, 0.42, 17.85, 18, 'liso', ROJO);
    if (k < 5) caja(x + 5.62, x + 6.23, 0, 4, 17.8, 18, 'ladrillo', BR2);
  }
  for (const x of [200.5, 206.5, 212.5]) par('frente', x, 5, 18);
  for (const z of [24, 29, 34, 39]) { par('der', z, 5, 216.3); par('der', z, 1.8, 216.3); }
  for (let x = 172; x < 214; x += 6) par('fondo', x, 5, 43);
  caja(180, 184, 0, 3.6, 43, 43.12, 'metal', 0x7d8184);
  caja(196, 200, 0, 3.6, 43, 43.12, 'metal', 0x7d8184);
  // rooftop equipment
  caja(182, 186, 10.1, 11.4, 30, 33, 'metal', 0xa7aaab);
  caja(196, 199, 10.1, 11.2, 34, 37, 'metal', 0xa7aaab);
}
