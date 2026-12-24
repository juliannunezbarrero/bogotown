export const medidas = { ancho: 48.9, fondo: 65.6, alto: 26.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1c1f, GRIS = 0xa9adb1, CLARO = 0xc4ced1, OSC = 0x555a66, JUNTA = 0x656b72;
  const VID = 0x2c343b, MET = 0xb4b8bb, ORO = 0xc9a94e;
  const HB = 40, XA = 24.5, XB = 44.2, YT = 22.2, YP = 24.2, YR = 23.4;

  // ---------- main volumes ----------
  caja(0, XA, 0, YR, 0.3, HB, 'liso', JUNTA);
  caja(XA, XB, 0, YR, 0.35, HB, 'liso', 0x3b4145);
  techo(0.3, XB - 0.3, 0.8, HB - 0.3, YR + 0.02, 'concreto', 0x8b8c8a);
  // roof band and parapets
  caja(0, 48.4, YT, YP, -0.3, 0.8, 'metal', GRIS);
  cuad([0, YT, -0.3], [48.4, YT, -0.3], [48.4, YT, 0.35], [0, YT, 0.35], 'liso', 0x7d8286);
  caja(XB - 0.3, 48.4, YT, YP, 0.8, 5.6, 'metal', GRIS);
  cuad([XB, YT, 0.3], [48.4, YT, 0.3], [48.4, YT, 5.6], [XB, YT, 5.6], 'liso', 0x7d8286);
  caja(0, 0.3, YR, YP, 0.8, HB, 'liso', GRIS);
  caja(XB - 0.3, XB, YR, YP, 5.6, HB, 'liso', GRIS);
  caja(0.3, XB - 0.3, YR, YP, HB - 0.3, HB, 'liso', GRIS);
  for (let i = 1; i < 26; i++) {
    const x = i * 1.86;
    pano('frente', x, x + 0.03, YT, YP, -0.31, 'liso', 0x7c8186);
  }
  pano('frente', 0, 48.4, YT + 0.42, YT + 0.46, -0.31, 'liso', 0x858a8e);

  // ---------- hotel: tiled edge strips ----------
  for (let j = 0; j < 15; j++) {
    const y = 5.6 + j * (16.6 / 15), y1 = y + 16.6 / 15 - 0.03;
    caja(0, 1.58, y, y1, 0, 0.32, 'liso', j % 3 === 1 ? 0xa3a8ac : 0xadb2b5);
    caja(22.92, XA, y, y1, 0, 0.32, 'liso', j % 3 === 2 ? 0xa3a8ac : 0xadb2b5);
  }

  // ---------- hotel: chequered cladding with recessed windows ----------
  const tonos = [CLARO, 0xbcc8cc, 0xcbd3d5, 0xc0cbce];
  const fila = (y0, y1, wins, darks, s) => {
    const seg = wins.map(w => [w[0], w[1], 1]).concat(darks.map(d => [d[0], d[1], 0]));
    seg.sort((a, b) => a[0] - b[0]);
    let cur = 1.6, k = s;
    const claro = (a, b) => {
      const w = b - a;
      if (w < 0.05) return;
      const n = Math.max(1, Math.round(w / 1.35));
      for (let i = 0; i < n; i++) {
        caja(a + w * i / n + 0.015, a + w * (i + 1) / n - 0.015, y0 + 0.015, y1 - 0.015, 0, 0.32, 'liso', tonos[k++ % 4]);
      }
    };
    for (const g of seg) {
      claro(cur, g[0]);
      if (g[2]) {
        ventana('frente', g[0], g[1], y0, y1, 0.3, {vidrio: VID, marco: 0x33383d, grosor: 0.06, saliente: 0.08});
        pano('frente', g[0] + 0.98, g[0] + 1.03, y0, y1, 0.2, 'liso', 0x33383d);
      } else {
        caja(g[0] + 0.015, g[1] - 0.015, y0 + 0.015, y1 - 0.015, 0, 0.32, 'liso', k % 2 ? OSC : 0x626772);
      }
      cur = Math.max(cur, g[1]);
    }
    claro(cur, 22.9);
  };
  fila(19.7, YT, [[1.7, 3.0], [5.1, 6.45], [11.5, 12.8], [15.5, 16.8], [17.1, 18.4], [21.5, 22.85]], [], 0);
  fila(18.8, 19.7, [], [[1.6, 3.0], [4.9, 6.2], [10.2, 11.2], [12.9, 15.0], [18.5, 19.2], [21.5, 22.9]], 1);
  fila(16.4, 18.8, [[3.4, 4.75], [5.15, 6.45], [9.2, 10.5], [13.2, 14.5], [19.2, 20.55], [21.5, 22.85]], [[15.4, 16.9]], 2);
  fila(15.5, 16.4, [], [[1.6, 2.95], [5.1, 6.45], [9.0, 11.3], [13.0, 14.5], [18.5, 19.1], [21.5, 22.9]], 3);
  fila(13.1, 15.5, [[1.62, 2.95], [6.5, 7.85], [9.1, 10.45], [15.4, 16.75], [17.05, 18.4], [21.5, 22.85]], [[3.3, 5.0], [11.3, 12.95]], 1);
  fila(12.3, 13.1, [], [[1.6, 3.0], [5.0, 6.4], [7.9, 9.0], [13.0, 15.3], [18.5, 19.1], [21.5, 22.9]], 0);
  fila(9.2, 10.2, [], [[1.6, 3.0], [4.9, 6.4], [7.9, 8.9], [11.3, 15.3], [18.5, 19.05], [21.4, 22.9]], 2);

  // third floor ribbon glazing
  const cinta = [1.6, 3.2, 4.95, 6.7, 8.1, 9.05, 10.5, 11.55, 13.1, 14.5, 15.4, 17.0, 19.0, 21.3, 22.9];
  for (let i = 0; i < cinta.length - 1; i++) {
    ventana('frente', cinta[i], cinta[i + 1], 10.2, 12.3, 0.22, {vidrio: 0x66757d, marco: 0x8d9499, grosor: 0.04, saliente: 0.06});
  }
  caja(1.6, 22.9, 10.16, 10.24, 0.02, 0.32, 'metal', MET);
  caja(13.1, 21.3, 12.12, 12.3, -0.05, 0.32, 'metal', 0x4a4f55);

  // second floor glazing with lower translucent strip
  const seg2 = [6.3, 8.75, 11.2, 12.95, 14.9, 16.8, 19.05, 20.95, 22.9];
  for (let i = 0; i < seg2.length - 1; i++) {
    ventana('frente', seg2[i], seg2[i + 1], 6.75, 9.15, 0.2, {vidrio: 0x9aa7a8, marco: 0xc2c7c9, grosor: 0.08, saliente: 0.08});
    ventana('frente', seg2[i], seg2[i + 1], 5.65, 6.7, 0.2, {vidrio: 0x8b9ca0, marco: 0xaab1b4, grosor: 0.04, saliente: 0.05});
  }
  caja(6.3, 22.9, 9.12, 9.22, -0.08, 0.32, 'metal', MET);
  caja(6.3, 22.9, 6.67, 6.77, -0.02, 0.32, 'metal', MET);

  // restaurant billboard
  caja(1.0, 6.25, 5.65, 9.3, -0.2, 0.32, 'metal', 0xc8cbcd);
  pano('frente', 1.15, 6.1, 5.8, 9.15, -0.215, 'liso', 0x17202e);
  aviso('frente', 1.9, 4.6, 8.45, 9.0, -0.23, 'AQUÍ SOMOS', {fondo: 0x17202e, tinta: 0x7fb0e0});
  aviso('frente', 1.4, 4.8, 7.85, 8.4, -0.23, '#MEATLOVERS', {fondo: 0x17202e, tinta: 0xe0703a});
  aviso('frente', 1.4, 4.6, 6.8, 7.4, -0.23, 'PORTERHOUSE', {fondo: 0x17202e, tinta: 0xf2efe8});
  aviso('frente', 1.4, 5.8, 5.95, 6.3, -0.23, 'www.porterhouse.com.co', {fondo: 0x17202e, tinta: 0xd8d8d8});
  cuad([4.8, 7.9, -0.23], [5.9, 7.6, -0.23], [5.95, 8.2, -0.23], [5.1, 8.5, -0.23], 'liso', 0x8a4a28);
  cuad([4.75, 6.5, -0.23], [5.7, 6.6, -0.23], [5.95, 7.3, -0.23], [5.0, 7.4, -0.23], 'liso', 0xb9793f);

  // Sonesta logo: plate with interlaced S
  caja(6.75, 10.15, 19.25, 22.1, -0.14, 0.32, 'liso', 0xb9bdbd);
  caja(6.95, 9.95, 19.43, 21.93, -0.2, 0, 'liso', 0xc9cdcc);
  const esePts = [];
  for (let i = 0; i <= 8; i++) {
    const t = (20 + 250 * i / 8) * Math.PI / 180;
    esePts.push([Math.cos(t), Math.sin(t), 0.52]);
  }
  for (let i = 1; i <= 8; i++) {
    const t = (90 - 250 * i / 8) * Math.PI / 180;
    esePts.push([Math.cos(t), Math.sin(t), -0.52]);
  }
  for (let c = 0; c < 3; c++) {
    const cx = 8.45 + (c - 1) * 0.42, z = -0.22 - c * 0.012;
    for (let i = 0; i < esePts.length - 1; i++) {
      const a = esePts[i], b = esePts[i + 1];
      const f = (p, r) => [cx + p[0] * r * 1.1, 20.68 + p[2] + p[1] * r, z];
      const inv = i >= 8;
      const ra = inv && i > 8 ? 0.46 : 0.58, rb = inv ? 0.46 : 0.58;
      cuad(f(a, ra), f(b, rb), f(b, 1.04 - rb), f(a, 1.04 - ra), 'metal', 0x686d72);
    }
  }
  aviso('frente', 3.5, 21.8, 22.68, 24.12, -0.33, 'SONESTA HOTEL', {fondo: GRIS, tinta: 0x565b62});
  aviso('frente', 34.2, 43.9, 22.68, 24.12, -0.33, 'METRO 127', {fondo: GRIS, tinta: 0x33373c});

  // ---------- ground floor restaurant ----------
  caja(0, XA, 4.6, 5.62, -0.25, 0.32, 'liso', NEGRO);
  cuad([0, 4.6, -0.25], [XA, 4.6, -0.25], [XA, 4.6, 0.32], [0, 4.6, 0.32], 'liso', NEGRO);
  caja(0, 0.75, 0, 4.6, -0.1, 0.32, 'liso', NEGRO);
  caja(23.95, XA, 0, 4.6, -0.1, 0.32, 'liso', 0x3a3d41);
  aviso('frente', 6.3, 8.5, 4.7, 5.52, -0.27, "Cook's", {fondo: NEGRO, tinta: 0xf0f0ee});
  aviso('frente', 8.75, 9.4, 4.85, 5.35, -0.27, '★', {fondo: NEGRO, tinta: 0xf0f0ee});
  aviso('frente', 9.6, 17.2, 4.68, 5.54, -0.27, 'PORTERHOUSE', {fondo: NEGRO, tinta: 0xf5f5f2});
  aviso('frente', 17.5, 18.15, 4.85, 5.35, -0.27, '★', {fondo: NEGRO, tinta: 0xf0f0ee});
  for (let i = 0; i < 12; i++) {
    const w = 20.85 / 12, a = 0.75 + i * w;
    ventana('frente', a, a + w, 0.4, 3.5, 0.3, {vidrio: 0x2b2a29, marco: 0x9a9d9e, grosor: 0.04});
    ventana('frente', a, a + w, 3.5, 4.6, 0.3, {vidrio: 0x4b4335, marco: 0x9a9d9e, grosor: 0.04});
  }
  caja(0.75, 21.6, 0, 0.42, 0.1, 0.32, 'liso', NEGRO);
  for (let i = 0; i < 12; i++) {
    const a = 0.95 + i * 1.69;
    caja(a, a + 1.64, 0, 0.55, -0.65, 0.12, 'liso', 0x25272a);
  }
  caja(1.0, 21.15, 0.55, 1.45, -0.55, 0.12, 'concreto', 0x34402a);
  aviso('frente', 19.0, 21.4, 2.9, 3.4, 0.2, 'RESTAURANTE', {fondo: 0x2a2a2a, tinta: 0xd8d4c8});
  aviso('frente', 19.0, 21.4, 1.9, 2.75, 0.2, 'CARNES & PARRILLA', {fondo: 0x2a2a2a, tinta: 0xc8a676});
  // timber door
  caja(21.6, 23.95, 0, 3.5, 0.15, 0.32, 'liso', 0x9a6336);
  ventana('frente', 22.0, 22.95, 0.35, 2.9, 0.15, {vidrio: 0x1d1a18, marco: 0x6f4425, grosor: 0.08});
  pano('frente', 23.2, 23.24, 0.1, 3.4, 0.14, 'liso', 0x5b3519);
  ventana('frente', 21.6, 23.95, 3.5, 4.6, 0.3, {vidrio: 0x3a352d, marco: 0x9a9d9e, grosor: 0.05, nx: 2});

  // ---------- glass atrium ----------
  const Y0 = 6.6, NH = 10, NV = 7, dy = (YT - Y0) / NH, dx = (XB - XA) / NV;
  rejilla(XA, XB, Y0, YT, NV, NH, (a0, a1, y0, y1, i, j) => {
    const c = j === NH - 1 ? 0x6f8c80 : (j < 2 ? 0x6d6967 : ((i + j) % 3 === 0 ? 0x59676b : 0x515e63));
    pano('frente', a0, a1, y0, y1, 0.2, 'vidrio', c);
  }, {margenX: 0, margenY: 0});
  for (let i = 0; i <= NV; i++) {
    const x = Math.min(XB - 0.1, XA + i * dx);
    caja(x, x + 0.1, Y0, YT, 0.05, 0.37, 'metal', 0xaeb4b6);
  }
  for (let j = 0; j <= NH; j++) {
    const y = Y0 + j * dy;
    caja(XA, XB, y - 0.03, y + 0.03, 0.08, 0.37, 'metal', 0x9aa1a4);
  }
  // steel pergola lattice under the roof band
  for (let i = 0; i < 14; i++) {
    const a = XA + i * dx / 2, b = a + dx / 2, s = i % 2;
    const ya = s ? YT : YT - dy, yb = s ? YT - dy : YT;
    cuad([a, ya - 0.05, 0.13], [b, yb - 0.05, 0.13], [b, yb + 0.02, 0.13], [a, ya + 0.02, 0.13], 'metal', 0xb8c6bd);
  }

  // Longines banner
  caja(27.0, 38.4, 10.0, 20.7, -0.08, 0.3, 'liso', 0xd3d8d9);
  pano('frente', 27.4, 38.0, 10.4, 20.35, -0.095, 'liso', 0x6c817f);
  cuad([27.4, 10.4, -0.1], [38.0, 10.4, -0.1], [38.0, 14.5, -0.1], [27.4, 17.5, -0.1], 'liso', 0x758b88);
  aviso('frente', 30.3, 34.9, 18.7, 19.5, -0.12, 'LONGINES', {fondo: 0x6c817f, tinta: 0x26333c});
  aviso('frente', 30.9, 34.3, 17.65, 18.1, -0.12, 'CONQUEST', {fondo: 0x6c817f, tinta: 0x2b3840});
  const disco = (cx, cy, r, z, col, mat) => {
    const n = 16, p = t => [cx + r * Math.cos(t * Math.PI * 2 / n), cy + r * Math.sin(t * Math.PI * 2 / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), mat || 'liso', col);
  };
  for (let k = 0; k < 5; k++) {
    const w = 1.0 - k * 0.07;
    for (const s of [1, -1]) {
      const y = 14.6 + s * (1.5 + k * 0.33);
      pano('frente', 32.6 - w, 32.6 + w, y - 0.14, y + 0.14, -0.115, 'liso', 0xc5cccd);
      pano('frente', 32.6 - w * 0.4, 32.6 + w * 0.4, y - 0.14, y + 0.14, -0.125, 'liso', 0x98a2a5);
    }
  }
  pano('frente', 34.0, 34.5, 14.4, 14.8, -0.115, 'liso', 0xb9c0c2);
  pano('frente', 33.8, 34.25, 15.2, 15.5, -0.115, 'liso', 0xb9c0c2);
  pano('frente', 33.8, 34.25, 13.7, 14.0, -0.115, 'liso', 0xb9c0c2);
  disco(32.6, 14.6, 1.65, -0.13, 0xd0d5d6);
  disco(32.6, 14.6, 1.48, -0.14, 0x272f35);
  disco(32.6, 14.6, 1.2, -0.15, 0xbfc8c9);
  disco(32.05, 14.6, 0.36, -0.16, 0x2b343a);
  disco(33.15, 14.6, 0.36, -0.16, 0x2b343a);
  disco(32.6, 14.02, 0.36, -0.16, 0x2b343a);
  cuad([32.56, 14.6, -0.17], [32.64, 14.6, -0.17], [33.15, 15.45, -0.17], [33.05, 15.5, -0.17], 'liso', 0x20272c);
  cuad([32.56, 14.6, -0.17], [32.64, 14.6, -0.17], [32.05, 15.3, -0.17], [31.98, 15.22, -0.17], 'liso', 0x20272c);

  // floodlights on arms
  for (const f of [[29.6, 8.7], [33.3, 8.7], [37.1, 8.7], [40.6, 8.7], [25.6, 13.0], [25.6, 17.6], [40.6, 13.0], [40.6, 17.6]]) {
    caja(f[0] - 0.03, f[0] + 0.03, f[1], f[1] + 0.06, -0.9, 0.3, 'metal', 0x2a2c2e);
    caja(f[0] - 0.2, f[0] + 0.2, f[1] - 0.05, f[1] + 0.25, -1.1, -0.88, 'metal', 0x202224);
  }

  // ---------- casino ground floor ----------
  caja(XA, XB, 0, Y0, 0, 0.36, 'liso', NEGRO);
  for (let i = 1; i < 7; i++) pano('frente', XA + i * dx, XA + i * dx + 0.04, 4.0, Y0, -0.012, 'liso', 0x3a3d42);
  pano('frente', XA, XB, 5.3, 5.34, -0.012, 'liso', 0x3a3d42);
  // enclosed terrace on the left with sloped awning
  caja(25.1, 32.6, 0, 2.75, -1.4, 0, 'liso', 0x1d1c1e);
  inclinado(25.0, 32.7, 2.7, -1.5, 4.2, 0, 'liso', 0x26272a);
  for (const x of [25.1, 32.6]) cuad([x, 2.7, -1.45], [x, 2.7, 0], [x, 4.15, 0], [x, 2.75, -1.45], 'liso', 0x202124);
  caja(25.0, 32.7, 2.55, 2.75, -1.48, -1.38, 'liso', 0x101113);
  caja(25.0, 32.7, 4.1, 4.22, -0.3, 0, 'metal', 0x54585c);
  for (let i = 1; i < 4; i++) pano('frente', 25.1 + i * 1.875, 25.15 + i * 1.875, 0, 2.6, -1.415, 'liso', 0x3a3835);
  // golden waves
  const onda = (x0, x1, yb, amp, z, fase) => {
    const n = 18;
    for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++) {
      const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n;
      const f = x => yb + k * 0.13 + amp * (1 - k * 0.18) * Math.sin((x - x0) * 1.15 + fase + k * 0.25);
      const g = k === 1 ? 0.09 : 0.045;
      cuad([a, f(a), z], [b, f(b), z], [b, f(b) + g, z], [a, f(a) + g, z], 'liso', k === 1 ? 0xe0c06a : 0xa98638);
    }
  };
  onda(25.2, 32.5, 1.0, 0.35, -1.425, 0.4);
  onda(37.6, 44.1, 1.3, 0.45, -0.03, 2.6);
  // deterministic glitter
  for (let i = 0; i < 90; i++) {
    const u = (i * 0.6180339) % 1, v = (i * 0.7548777) % 1, s = 0.03 + (i % 3) * 0.012;
    if (i % 2) pano('frente', 25.3 + u * 7, 25.3 + u * 7 + s, 1.5 + v * 0.95, 1.5 + v * 0.95 + s, -1.42, 'liso', ORO);
    else pano('frente', 37.8 + u * 6.2, 37.8 + u * 6.2 + s, 1.9 + v * 1.7, 1.9 + v * 1.7 + s, -0.025, 'liso', ORO);
  }
  // hearts and clubs
  const corazon = (x, y, r, z, c) => {
    cuad([x, y - r, z], [x + r, y + 0.2 * r, z], [x + 0.55 * r, y + 0.75 * r, z], [x, y + 0.35 * r, z], 'liso', c);
    cuad([x, y - r, z], [x - r, y + 0.2 * r, z], [x - 0.55 * r, y + 0.75 * r, z], [x, y + 0.35 * r, z], 'liso', c);
  };
  corazon(42.6, 2.9, 0.35, -0.04, 0xc8432f);
  corazon(40.0, 1.6, 0.26, -0.04, 0xc8432f);
  corazon(38.4, 2.4, 0.24, -0.04, 0xc8432f);
  corazon(41.2, 3.0, 0.18, -0.04, 0xc8c8c8);
  corazon(43.6, 3.3, 0.18, -0.04, 0xc8432f);
  for (const o of [[-0.17, 0], [0.17, 0], [0, 0.27]]) disco(38.3 + o[0], 1.05 + o[1], 0.18, -0.045, 0xd2d2d0);
  pano('frente', 38.26, 38.34, 0.7, 1.05, -0.045, 'liso', 0xd2d2d0);
  // entrance and arched canopy
  ventana('frente', 33.6, 37.0, 0, 2.8, 0, {vidrio: 0x18191b, marco: 0x4a4438, grosor: 0.1, nx: 4});
  const arco = t => [35.3 + 2.4 * Math.cos(t), 2.85 + 0.95 * Math.sin(t)];
  for (let i = 0; i < 10; i++) {
    const a = arco(Math.PI * i / 10), b = arco(Math.PI * (i + 1) / 10);
    cuad([a[0], a[1], -1.45], [b[0], b[1], -1.45], [b[0], b[1], 0], [a[0], a[1], 0], 'liso', 0x17181a);
    cuad([a[0], 2.85, -1.45], [b[0], 2.85, -1.45], [b[0], b[1], -1.45], [a[0], a[1], -1.45], 'liso', 0x1f2023);
  }
  caja(32.9, 37.7, 2.62, 2.87, -1.47, -1.4, 'liso', 0x141517);
  caja(32.95, 33.03, 0, 2.85, -1.45, -1.37, 'metal', 0x2a2c2f);
  caja(37.57, 37.65, 0, 2.85, -1.45, -1.37, 'metal', 0x2a2c2f);

  // Millionaires sign: cloud outline with scrolls
  const cont = [[1, 0], [0.98, 0.35], [0.82, 0.55], [0.6, 0.5], [0.42, 0.62], [0.3, 0.92], [0, 1.08],
    [-0.3, 0.92], [-0.42, 0.62], [-0.6, 0.5], [-0.82, 0.55], [-0.98, 0.35], [-1, 0], [-0.88, -0.4], [-0.65, -0.5],
    [-0.45, -0.72], [-0.25, -0.75], [0, -1.05], [0.25, -0.75], [0.45, -0.72], [0.65, -0.5], [0.88, -0.4]];
  const nube = (sx, sy, z, col) => {
    const q = i => { const c = cont[i % cont.length]; return [34.5 + c[0] * sx, 5.4 + c[1] * sy, z]; };
    for (let i = 0; i < cont.length; i += 2) cuad([34.5, 5.4, z], q(i), q(i + 1), q(i + 2), 'liso', col);
  };
  caja(31.6, 37.4, 4.95, 5.95, -0.3, 0, 'liso', 0x2a2a2a);
  nube(4.15, 1.42, -0.32, 0xcfc089);
  nube(3.95, 1.26, -0.34, 0x26282b);
  aviso('frente', 31.2, 37.8, 5.2, 5.9, -0.36, 'MILLIONAIRES', {fondo: 0x26282b, tinta: 0xe3e5e6});
  aviso('frente', 33.2, 35.8, 4.8, 5.18, -0.36, 'CASINO', {fondo: 0x26282b, tinta: 0xd5d8da});
  for (const y of [6.25, 4.5]) for (const o of [-0.35, 0, 0.35]) {
    disco(34.5 + o, y, 0.2, -0.355, 0xd5d8da);
    disco(34.5 + o, y, 0.12, -0.365, 0x26282b);
  }
  for (const s of [-1, 1]) {
    const e = [[4.0, 0.05], [4.4, 0.3], [4.85, 0.1], [5.25, 0.15], [5.5, 0]];
    for (let i = 0; i < 4; i++) {
      const a = e[i], b = e[i + 1];
      cuad([34.5 + s * a[0], 5.3 + a[1], -0.32], [34.5 + s * b[0], 5.3 + b[1], -0.32],
        [34.5 + s * b[0], 5.48 + b[1], -0.32], [34.5 + s * a[0], 5.55 + a[1], -0.32], 'liso', ORO);
    }
    disco(34.5 + s * 4.9, 5.6, 0.22, -0.325, ORO);
    disco(34.5 + s * 4.9, 5.6, 0.11, -0.335, NEGRO);
    caja(34.5 + s * 4.7 - 0.1, 34.5 + s * 4.7 + 0.1, 5.4, 5.55, -0.32, 0, 'liso', NEGRO);
  }

  // ---------- cylindrical corner tower ----------
  const CX = 46.2, CZ = 2.55, NS = 16;
  const pc = (r, i, y) => {
    const t = i * Math.PI * 2 / NS;
    return [CX + r * Math.cos(t), y, CZ + r * Math.sin(t)];
  };
  const anillo = (r0, r1, y0, y1, mat, col) => {
    for (let i = 0; i < NS; i++) cuad(pc(r0, i, y0), pc(r0, i + 1, y0), pc(r1, i + 1, y1), pc(r1, i, y1), mat, col);
  };
  caja(XB, 48.9, 0, 4.2, 0.3, 5.0, 'liso', NEGRO);
  anillo(2.2, 2.2, 4.2, 5.5, 'liso', NEGRO);
  aviso('frente', 45.8, 46.6, 4.5, 5.2, 0.32, 'U', {fondo: NEGRO, tinta: 0xe8e8e8});
  anillo(2.05, 2.05, 5.5, 20.9, 'vidrio', 0x77858a);
  anillo(2.05, 2.05, 20.9, YT, 'vidrio', 0x3a444a);
  for (let k = 0; k < 5; k++) anillo(2.1, 2.1, 8.4 + k * 3.1, 8.8 + k * 3.1, 'liso', 0x70736f);
  for (let k = 0; k < 36; k++) anillo(2.22, 2.17, 5.6 + k * 0.425, 5.7 + k * 0.425, 'metal', 0xa3a59f);
  for (let i = 0; i < NS; i += 2) {
    const p = pc(2.12, i, 0);
    caja(p[0] - 0.04, p[0] + 0.04, 5.4, YT, p[2] - 0.04, p[2] + 0.04, 'metal', 0x8c918f);
  }

  // rooftop lantern with curved canopy
  const LX = 44.6, LZ = 3.3;
  const pl = (rx, rz, i, y) => [LX + rx * Math.cos(i * Math.PI / 8), y, LZ + rz * Math.sin(i * Math.PI / 8)];
  for (let i = 0; i < 16; i++) {
    cuad(pl(2.3, 2.0, i, 23.4), pl(2.3, 2.0, i + 1, 23.4), pl(2.3, 2.0, i + 1, 25.8), pl(2.3, 2.0, i, 25.8), 'vidrio', 0x56656a);
    cuad(pl(2.9, 2.5, i, 25.7), pl(2.9, 2.5, i + 1, 25.7), pl(2.9, 2.5, i + 1, 26.1), pl(2.9, 2.5, i, 26.1), 'metal', 0xb9bfbd);
    cuad(pl(2.9, 2.5, i, 26.1), pl(2.9, 2.5, i + 1, 26.1), [LX, 26.7, LZ], [LX, 26.7, LZ], 'metal', 0xa9b1ae);
    cuad(pl(2.9, 2.5, i, 25.7), pl(2.9, 2.5, i + 1, 25.7), pl(2.2, 1.9, i + 1, 25.7), pl(2.2, 1.9, i, 25.7), 'metal', 0x8d9492);
    const p = pl(2.32, 2.02, i, 0);
    caja(p[0] - 0.04, p[0] + 0.04, 23.4, 25.8, p[2] - 0.04, p[2] + 0.04, 'metal', 0xaab0ae);
  }
  // sloping tail of the lantern roof
  cuad([40.6, 24.3, 1.5], [42.4, 25.95, 1.5], [42.4, 25.95, 5.1], [40.6, 24.3, 5.1], 'metal', 0xa9b1ae);
  for (const z of [1.5, 5.1]) cuad([40.6, 23.4, z], [42.9, 23.4, z], [42.4, 25.95, z], [40.6, 24.3, z], 'liso', 0x8c9492);
  pano('izq', 1.5, 5.1, 23.4, 24.3, 40.6, 'liso', 0x8c9492);

  // ---------- low corner pavilion ----------
  caja(XB + 0.1, 48.8, 0, 2.8, -1.3, 9.5, 'liso', 0x222427);
  inclinado(XB, 48.9, 2.75, -1.5, 4.2, 0.3, 'liso', 0x2b2d31);
  for (const x of [XB + 0.1, 48.8]) cuad([x, 2.75, -1.4], [x, 2.75, 0.3], [x, 4.2, 0.3], [x, 2.8, -1.4], 'liso', 0x222427);
  caja(XB, 48.9, 2.6, 2.78, -1.5, -1.3, 'liso', 0xb8babb);
  for (let i = 0; i < 3; i++) ventana('frente', 44.4 + i * 1.45, 45.8 + i * 1.45, 0.5, 2.5, -1.3, {vidrio: 0x39423f, marco: 0x17181a});
  for (let i = 0; i < 5; i++) ventana('der', -1.1 + i * 2.1, 0.9 + i * 2.1, 0.5, 2.5, 48.8, {vidrio: 0x39423f, marco: 0x17181a});
  techo(XB, 48.8, 5.0, 9.5, 2.82, 'liso', 0x2b2d31);

  // ---------- right side ----------
  pano('der', 0.35, 40, 0, 4.4, XB + 0.02, 'liso', 0x2a2c30);
  pano('der', 5.6, 40, 4.4, YT, XB + 0.02, 'liso', 0xb3babd);
  pano('der', 0.35, 5.6, 5.5, YT, XB + 0.02, 'vidrio', 0x55636a);
  rejilla(6.2, 39.6, 5.2, 22.0, 10, 5, (a0, a1, y0, y1, i, j) => {
    ventana('der', a0, a1, y0, y1, XB + 0.02, {vidrio: 0x3f4b52, marco: 0x9da4a7, nx: 2});
    if ((i + j) % 3 === 0) pano('der', a0, a1, y1 + 0.1, y1 + 0.7, XB + 0.04, 'liso', OSC);
  }, {margenX: 0.5, margenY: 0.45});
  rejilla(10.2, 39.6, 0.3, 4.1, 6, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, XB + 0.02, {vidrio: 0x2f373b, marco: 0x6d7376, nx: 2});
  }, {margenX: 0.4, margenY: 0.3});

  // ---------- left side: party wall with a few rear windows ----------
  pano('izq', 0.32, 40, 0, YR, -0.0 + 0.0, 'liso', 0xa7abad);
  for (let j = 1; j < 7; j++) pano('izq', 0.4, 40, j * 3.35, j * 3.35 + 0.04, 0, 'liso', 0x868b8e);
  rejilla(22, 39, 9.4, 22, 5, 4, (a0, a1, y0, y1) => {
    caja(0, 0.1, y0 - 0.1, y0, a0, a1, 'liso', 0x7d8286);
    pano('izq', a0, a1, y0, y1, 0, 'vidrio', VID);
  }, {margenX: 0.9, margenY: 0.6});

  // ---------- back of the tower ----------
  pano('fondo', 0, XB, 8, YR, HB + 0.02, 'liso', 0xb0b6b8);
  rejilla(0.8, XB - 0.8, 9, 22.8, 14, 4, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0, y1, HB + 0.02, {vidrio: VID, marco: 0x6f767b});
    if ((i * 2 + j) % 5 === 0) pano('fondo', a1 + 0.1, a1 + 1.1, y0, y1, HB + 0.04, 'liso', OSC);
  }, {margenX: 0.75, margenY: 0.55});

  // ---------- low rear volume ----------
  caja(3, 44, 0, 8, HB, 65.4, 'concreto', 0xa4a7a6);
  techo(3.3, 43.7, HB + 0.1, 65.1, 8.02, 'concreto', 0x84857f);
  caja(3, 3.3, 8, 8.8, HB, 65.4, 'liso', GRIS);
  caja(43.7, 44, 8, 8.8, HB, 65.4, 'liso', GRIS);
  caja(3.3, 43.7, 8, 8.8, 65.1, 65.4, 'liso', GRIS);
  rejilla(3.6, 43.4, 0.6, 7.8, 10, 2, (a0, a1, y0, y1, i, j) => {
    if (j === 0 && (i === 4 || i === 5)) pano('fondo', a0, a1, 0, y1, 65.42, 'metal', 0x6d7276);
    else ventana('fondo', a0, a1, y0, y1, 65.4, {vidrio: 0x3b454b, marco: 0x7d8387, nx: 2});
  }, {margenX: 0.7, margenY: 0.7});
  rejilla(41, 64.8, 0.6, 7.8, 6, 2, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 44, {vidrio: 0x3b454b, marco: 0x7d8387, nx: 2});
  }, {margenX: 0.7, margenY: 0.7});
  caja(17, 30, 8, 9, 47, 58, 'metal', 0x9ba1a3);
  rejilla(17, 30, 47, 58, 5, 4, (a0, a1, z0, z1) => {
    techo(a0, a1, z0, z1, 9.03, 'vidrio', 0x71858b);
  }, {margenX: 0.12, margenY: 0.12});

  // ---------- main roof: skylight, cores and plant ----------
  caja(25.5, 39.8, YR, YR + 0.35, 1.4, 10.5, 'metal', 0xaab2ae);
  rejilla(25.5, 39.8, 1.4, 10.5, 7, 4, (a0, a1, z0, z1) => {
    techo(a0, a1, z0, z1, YR + 0.38, 'vidrio', 0x7f9a8f);
  }, {margenX: 0.1, margenY: 0.1});
  caja(18, 25, YR, 26.0, 19, 26, 'concreto', 0x9c9f9f);
  techo(17.9, 25.1, 18.9, 26.1, 26.02, 'liso', 0x85898b);
  pano('frente', 19, 20, YR, 25.5, 18.98, 'metal', 0x5d6367);
  for (let i = 0; i < 4; i++) {
    caja(5 + i * 2.8, 7 + i * 2.8, YR, 24.7, 28, 30.2, 'metal', 0xb2b6b7);
    techo(5.4 + i * 2.8, 6.6 + i * 2.8, 28.4, 29.8, 24.72, 'liso', 0x3a3e41);
  }
  for (let i = 0; i < 3; i++) caja(29 + i * 4, 31.6 + i * 4, YR, 24.9, 30, 33, 'metal', 0xa7acad);
}
