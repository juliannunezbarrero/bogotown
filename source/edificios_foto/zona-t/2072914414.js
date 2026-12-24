export const medidas = { ancho: 12.9, fondo: 12.2, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x45464a, NEGRO = 0x1d1c20, MARCO = 0x18181a, CHAPA = 0x242529, ROJO = 0xc23a40,
        BLANCO = 0xe4e2dc, ORO = 0xd9a63a, VID = 0x5d686e, CLARO = 0x98a3a8, GRIS = 0x55565a;

  // ---------- helpers ----------
  const P = (cara, u, y, p) => (cara === 'izq' || cara === 'der') ? [p, y, u] : [u, y, p];
  const sg = (cara) => (cara === 'frente' || cara === 'izq') ? -1 : 1;
  const poli = (cara, p, a, b, c, d, col) =>
    cuad(P(cara, a[0], a[1], p), P(cara, b[0], b[1], p), P(cara, c[0], c[1], p), P(cara, d[0], d[1], p), 'liso', col);
  const disco = (cara, u, y, r, p, col, n = 16) => {
    const q = (i) => [u + r * Math.cos(i * 2 * Math.PI / n), y + r * Math.sin(i * 2 * Math.PI / n)];
    for (let i = 0; i < n; i += 2) poli(cara, p, [u, y], q(i), q(i + 1), q(i + 2), col);
  };
  const anillo = (cara, u, y, r0, r1, p, col, n = 18) => {
    const q = (i, r) => [u + r * Math.cos(i * 2 * Math.PI / n), y + r * Math.sin(i * 2 * Math.PI / n)];
    for (let i = 0; i < n; i++) poli(cara, p, q(i, r0), q(i, r1), q(i + 1, r1), q(i + 1, r0), col);
  };
  const sello = (cara, u, y, r, p) => {
    const s = sg(cara);
    disco(cara, u, y, r, p + s * 0.03, BLANCO, 20);
    anillo(cara, u, y, r * 0.68, r * 0.9, p + s * 0.045, 0xb5484b, 20);
    anillo(cara, u, y, r * 0.52, r * 0.58, p + s * 0.045, 0x333336, 20);
    aviso(cara, u - r * 1.1, u + r * 1.1, y - r * 0.23, y + r * 0.23, p + s * 0.07, 'LICOEXPRESS', {fondo: 0xe4e2dc, tinta: 0x222226});
  };
  const vinilo = (cara, u, y, r, p) => {
    anillo(cara, u, y, r * 0.88, r, p, 0xd5dadb);
    anillo(cara, u, y, r * 0.6, r * 0.68, p, 0xd5dadb);
    aviso(cara, u - r * 1.1, u + r * 1.1, y - r * 0.22, y + r * 0.22, p + sg(cara) * 0.015, 'LICOEXPRESS', {fondo: 0x4b555a, tinta: 0xf0f0f0});
  };
  const persiana = (cara, a0, a1, y0, y1, p) => {
    const s = sg(cara);
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'metal', 0x202024);
    const n = Math.floor((y1 - y0) / 0.17);
    for (let i = 0; i < n; i++) {
      const y = y0 + 0.05 + i * 0.17;
      pano(cara, a0 + 0.05, a1 - 0.05, y, y + 0.06, p + s * 0.035, 'metal', 0x36363b);
    }
  };
  // sloped slab; heights at (x0,z0),(x1,z0),(x0,z1),(x1,z1)
  const losa = (x0, x1, z0, z1, a, b, c, d, t, mat, col) => {
    const A = [x0, a, z0], B = [x1, b, z0], C = [x0, c, z1], D = [x1, d, z1];
    const k = (v) => [v[0], v[1] - t, v[2]];
    cuad(A, C, D, B, mat, col);
    cuad(k(A), k(B), k(D), k(C), mat, col);
    cuad(A, B, k(B), k(A), mat, col);
    cuad(C, D, k(D), k(C), mat, col);
    cuad(A, C, k(C), k(A), mat, col);
    cuad(B, D, k(D), k(B), mat, col);
  };

  // ---------- main volumes ----------
  caja(0.9, 12.9, 0, 4.25, 0, 11.8, 'liso', NEGRO);
  caja(1.3, 9.5, 4.25, 7.0, 0, 11.8, 'ladrillo', LAD);
  caja(9.5, 12.9, 4.25, 6.9, 0.25, 11.8, 'liso', 0x3a3b3f);
  // brick skin on the left street, leaving a real recess for the window
  caja(0.9, 1.3, 4.25, 7.0, 0, 3.1, 'ladrillo', LAD);
  caja(0.9, 1.3, 4.25, 4.95, 3.1, 5.9, 'ladrillo', LAD);
  caja(0.9, 1.3, 6.65, 7.0, 3.1, 5.9, 'ladrillo', LAD);
  caja(0.9, 1.3, 4.25, 7.0, 5.9, 6.2, 'ladrillo', LAD);
  // sheet-metal clad box
  caja(0.6, 1.3, 4.25, 7.0, 6.2, 11.8, 'metal', CHAPA);
  caja(0.6, 0.8, 7.0, 7.5, 6.2, 11.8, 'metal', CHAPA);
  // cornices
  caja(0.82, 9.5, 6.88, 7.06, -0.08, 0.1, 'ladrillo', 0x505155);
  caja(0.82, 1.0, 6.88, 7.06, 0.1, 6.2, 'ladrillo', 0x505155);
  techo(1.3, 12.9, 0.3, 11.8, 7.02, 'concreto', 0x4c4c4e);
  caja(9.5, 12.9, 6.8, 7.05, 0.25, 0.4, 'liso', 0x2a2a2d);

  // ---------- third level ----------
  caja(1.1, 8.65, 7.0, 7.6, 0.3, 6.2, 'liso', 0x48494c);
  caja(1.2, 8.5, 7.6, 9.0, 0.4, 6.5, 'liso', 0x34363a);
  caja(2.2, 8.5, 7.0, 9.1, 6.5, 8.6, 'liso', 0x26272a);
  caja(0.75, 8.5, 7.0, 9.15, 8.6, 11.8, 'metal', CHAPA);
  caja(8.5, 11.7, 6.9, 9.15, 3.5, 8.0, 'liso', 0x232326);
  const tx = [1.25, 2.35, 3.56, 4.76, 5.97, 7.19, 8.45];
  for (let i = 0; i < 6; i++) {
    ventana('frente', tx[i], tx[i + 1], 7.6, 8.95, 0.4, {vidrio: i < 4 ? CLARO : 0x7a868b, marco: MARCO, grosor: 0.05});
    if (i % 2 === 0) vinilo('frente', (tx[i] + tx[i + 1]) / 2, 8.3, 0.4, 0.32);
    else if (i < 5) pano('frente', tx[i] + 0.12, tx[i + 1] - 0.12, 8.0, 8.55, 0.33, 'liso', 0x6b7478);
  }
  rejilla(0.5, 6.1, 7.6, 8.95, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('izq', a0, a1, y0, y1, 1.2, {vidrio: CLARO, marco: MARCO, grosor: 0.05});
    if (i % 2 === 0) vinilo('izq', (a0 + a1) / 2, 8.3, 0.4, 1.12);
  }, {margenX: 0, margenY: 0});
  ventana('izq', 8.7, 11.7, 7.5, 8.95, 0.75, {vidrio: 0x74818a, marco: MARCO, nx: 2, ny: 1});
  vinilo('izq', 10.9, 8.2, 0.42, 0.67);
  ventana('izq', 6.6, 8.5, 7.3, 8.9, 2.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  // open terrace on the right
  ventana('frente', 8.8, 11.4, 7.1, 8.9, 3.5, {vidrio: 0x3c464b, marco: MARCO, nx: 3, ny: 1});
  baranda('frente', 8.65, 11.6, 7.02, 0.4, {alto: 0.85, color: MARCO, vidrio: 0x87959b});
  caja(11.52, 11.6, 6.9, 9.32, 0.35, 0.43, 'metal', MARCO);
  caja(9.9, 9.97, 6.9, 9.32, 0.35, 0.43, 'metal', MARCO);
  cuad([12.62, 6.9, 0.4], [12.74, 6.9, 0.4], [11.95, 9.4, 0.0], [11.83, 9.4, 0.0], 'metal', MARCO);

  // glazed roof, rising towards the street
  const zy = (z) => 9.7 - (z + 0.4) * 0.6 / 7.3;
  cuad([0.5, 9.7, -0.4], [7.6, 9.7, -0.4], [7.6, 9.1, 6.9], [0.5, 9.1, 6.9], 'vidrio', 0xb4bcbf);
  for (let i = 0; i < 8; i++) {
    const x = 0.5 + i * 7.02 / 7;
    losa(x, x + 0.08, -0.4, 6.9, 9.72, 9.72, 9.12, 9.12, 0.12, 'metal', MARCO);
  }
  for (const z of [2.0, 4.4]) caja(0.5, 7.6, zy(z) - 0.09, zy(z) + 0.02, z, z + 0.08, 'metal', MARCO);
  caja(0.5, 7.6, 9.56, 9.76, -0.45, -0.35, 'metal', MARCO);
  caja(0.5, 7.6, 8.95, 9.15, 6.75, 6.9, 'metal', MARCO);
  for (let i = 0; i < 6; i++) caja(tx[i], tx[i] + 0.07, 8.95, 9.62, 0.4, 0.47, 'metal', MARCO);
  cuad([1.22, 9.0, 0.4], [1.22, 9.0, 6.5], [1.22, zy(6.5), 6.5], [1.22, zy(0.4), 0.4], 'vidrio', CLARO);
  cuad([1.25, 9.0, 0.42], [7.5, 9.0, 0.42], [7.5, zy(0.42), 0.42], [1.25, zy(0.42), 0.42], 'vidrio', CLARO);

  // dark sheet roofs
  losa(7.3, 12.0, -0.5, 8.2, 9.48, 9.42, 9.24, 9.2, 0.14, 'metal', 0x222225);
  losa(0.1, 8.8, 7.0, 12.2, 9.42, 9.2, 9.42, 9.2, 0.16, 'metal', 0x222225);
  for (let i = 0; i < 9; i++) losa(7.5 + i * 0.52, 7.54 + i * 0.52, -0.48, 8.18, 9.51, 9.51, 9.27, 9.27, 0.1, 'metal', 0x303034);
  // satellite dish
  caja(11.4, 11.44, 9.3, 9.6, 0.3, 0.34, 'metal', 0x8a8a8a);
  disco('frente', 11.42, 9.55, 0.22, 0.29, 0x77777a, 12);

  // ---------- main facade, second floor ----------
  ventana('frente', 1.05, 3.45, 5.0, 6.45, 0, {vidrio: VID, marco: MARCO, grosor: 0.09});
  vinilo('frente', 2.25, 5.75, 0.48, -0.08);
  // arched Smirnoff sign
  const arco = (a0, a1, y0, y1, p, col) => {
    const n = 8, m = (a0 + a1) / 2, h = (a1 - a0) / 2;
    const f = (x) => -0.16 * Math.pow((x - m) / h, 2);
    for (let i = 0; i < n; i++) {
      const u = a0 + (a1 - a0) * i / n, v = a0 + (a1 - a0) * (i + 1) / n;
      poli('frente', p, [u, y0 + f(u)], [v, y0 + f(v)], [v, y1 + f(v)], [u, y1 + f(u)], col);
    }
  };
  caja(4.4, 6.4, 5.55, 6.0, -0.07, 0, 'liso', 0x8f2a30);
  arco(4.2, 6.6, 5.43, 6.24, -0.08, 0xcfc9bd);
  arco(4.26, 6.54, 5.49, 6.18, -0.1, 0xc93d40);
  aviso('frente', 4.5, 6.3, 5.52, 6.0, -0.115, 'SMIRNOFF', {fondo: 0xc93d40, tinta: 0xf2f0ec});
  pano('frente', 6.86, 7.2, 4.65, 6.5, -0.015, 'liso', 0x0c0c0e);
  caja(6.8, 6.86, 4.6, 6.55, -0.05, 0, 'liso', 0x37383b);
  ventana('frente', 7.27, 8.24, 4.42, 6.5, 0, {vidrio: 0x55666a, marco: MARCO});
  ventana('frente', 8.24, 9.42, 4.42, 6.5, 0, {vidrio: 0x55666a, marco: MARCO});
  for (let i = 0; i < 9; i++) pano('frente', 7.45 + i * 0.22, 7.47 + i * 0.22, 4.55, 5.35, -0.07, 'liso', 0xa9b0b0);
  pano('frente', 7.4, 9.3, 5.33, 5.37, -0.072, 'liso', 0xa9b0b0);
  vinilo('frente', 8.24, 5.75, 0.44, -0.085);
  caja(9.5, 9.58, 4.25, 6.9, -0.06, 0.26, 'metal', 0x3b3c40);
  // right bay with small awning
  ventana('frente', 9.7, 11.07, 4.95, 6.3, 0.25, {vidrio: 0x4a565c, marco: MARCO});
  ventana('frente', 11.07, 12.8, 4.95, 6.3, 0.25, {vidrio: 0x4a565c, marco: MARCO});
  vinilo('frente', 10.4, 5.65, 0.42, 0.17);
  losa(9.6, 12.88, -0.45, 0.27, 6.42, 6.42, 6.72, 6.72, 0.07, 'metal', 0x1b1b1e);

  // ---------- continuous canopy ----------
  caja(0, 12.9, 4.17, 4.29, -0.9, 0.02, 'metal', 0x2b2c30);
  caja(0, 0.92, 4.17, 4.29, 0, 10.6, 'metal', 0x2b2c30);
  caja(0, 12.9, 4.12, 4.32, -0.95, -0.88, 'metal', 0x3a3b40);
  caja(0, 0.06, 4.12, 4.32, -0.9, 10.6, 'metal', 0x3a3b40);
  for (const [xa, xb] of [[2.3, 1.95], [5.15, 5.75], [7.4, 8.6], [9.8, 11.2]])
    cuad([xa, 4.85, 0], [xa, 4.92, 0], [xb, 4.32, -0.88], [xb, 4.25, -0.88], 'metal', 0x6a6b70);
  for (let i = 0; i < 22; i++) {
    const x = 0.4 + i * 0.57;
    caja(x, x + 0.06, 4.02, 4.18, -0.8, -0.74, 'liso', 0xe8dfc4);
  }
  for (let i = 0; i < 12; i++) {
    const z = 0.4 + i * 0.85;
    caja(0.14, 0.2, 4.02, 4.18, z, z + 0.06, 'liso', 0xf3dc9a);
  }

  // ---------- main facade, ground floor ----------
  persiana('frente', 1.0, 3.4, 0.8, 3.65, 0);
  const M = -0.02;
  poli('frente', M, [3.6, 1.3], [3.75, 1.3], [4.5, 3.2], [4.35, 3.3], 0x9b6286);
  poli('frente', M, [3.5, 2.75], [3.6, 2.65], [4.5, 3.2], [4.35, 3.3], 0x9b6286);
  poli('frente', M, [4.3, 2.35], [4.4, 2.25], [5.6, 2.5], [5.6, 2.6], 0x7a3e63);
  poli('frente', M, [6.9, 2.0], [7.1, 2.0], [7.65, 3.4], [7.5, 3.5], 0x6a3556);
  poli('frente', M, [4.2, 0.9], [6.9, 0.9], [6.5, 1.4], [4.7, 1.5], 0x5c2440);
  aviso('frente', 4.8, 7.3, 2.4, 3.1, -0.03, 'Libera', {fondo: 0x1d1c20, tinta: 0x2f8f83});
  aviso('frente', 4.6, 7.2, 1.7, 2.3, -0.03, 'LO QUE ERES', {fondo: 0x1d1c20, tinta: 0x8a3a72});
  sello('frente', 5.35, 3.5, 0.5, -0.02);
  for (let i = 0; i < 5; i++) {
    const t = Math.PI * (0.75 + i * 0.125), c = Math.cos(t), s = Math.sin(t);
    poli('frente', -0.03, [5.35 + 0.6 * c, 3.5 + 0.6 * s], [5.35 + 0.8 * c - 0.03 * s, 3.5 + 0.8 * s + 0.03 * c],
      [5.35 + 0.8 * c + 0.03 * s, 3.5 + 0.8 * s - 0.03 * c], [5.35 + 0.6 * c, 3.5 + 0.6 * s], 0xd8b765);
  }
  pano('frente', 7.45, 7.72, 3.2, 3.36, -0.035, 'liso', 0xd8d4d0);
  persiana('frente', 7.85, 9.0, 0.8, 3.6, 0);
  caja(7.76, 7.84, 0.4, 4.2, -0.06, 0, 'liso', 0x2c2b2f);
  caja(9.02, 9.1, 0.4, 4.2, -0.06, 0, 'liso', 0x2c2b2f);
  // taqueria
  aviso('frente', 9.2, 10.3, 3.35, 3.65, -0.03, 'TAQUERIA', {fondo: 0x1d1c20, tinta: 0xe0b84a});
  caja(9.35, 10.15, 2.4, 3.3, -0.05, 0, 'liso', 0x2a2023);
  disco('frente', 9.75, 2.92, 0.27, -0.06, 0xb5533f, 12);
  pano('frente', 9.62, 9.88, 2.55, 2.75, -0.065, 'liso', 0xd49a6a);
  disco('frente', 9.65, 2.93, 0.065, -0.07, 0x1a1214, 8);
  disco('frente', 9.85, 2.93, 0.065, -0.07, 0x1a1214, 8);
  aviso('frente', 9.2, 10.3, 2.08, 2.33, -0.03, 'CUERNAVACA', {fondo: 0x1d1c20, tinta: 0xd8574a});
  aviso('frente', 9.15, 10.35, 1.85, 2.05, -0.03, 'TACOS CERVEZA LICORES', {fondo: 0x1d1c20, tinta: 0xe0b84a});
  // rose and catrina mural
  pano('frente', 10.42, 12.85, 0.45, 4.0, -0.015, 'liso', 0x211a26);
  for (let i = 0; i < 6; i++)
    poli('frente', -0.025, [10.6 + i * 0.2, 0.5], [10.72 + i * 0.2, 0.5], [11.1 + i * 0.08, 2.2], [11.0 + i * 0.08, 2.2], i % 2 ? 0x2f6f78 : 0x3b4a72);
  disco('frente', 12.15, 2.4, 0.68, -0.03, 0xb79a78, 18);
  poli('frente', -0.03, [11.75, 1.95], [12.55, 1.95], [12.35, 1.35], [11.95, 1.35], 0xb79a78);
  for (const e of [11.9, 12.42]) {
    disco('frente', e, 2.5, 0.2, -0.04, 0x2d6f7b, 12);
    disco('frente', e, 2.5, 0.12, -0.05, 0x15121a, 10);
  }
  poli('frente', -0.04, [12.1, 2.2], [12.22, 2.2], [12.16, 2.36], [12.16, 2.36], 0x1a1214);
  pano('frente', 11.98, 12.34, 1.72, 1.82, -0.04, 'liso', 0xa52e35);
  disco('frente', 11.0, 2.55, 0.52, -0.05, 0x9e2d2c, 14);
  disco('frente', 10.95, 2.62, 0.38, -0.06, 0xd0503f, 10);
  disco('frente', 11.02, 2.6, 0.24, -0.07, 0x9e2d2c, 8);
  disco('frente', 11.0, 2.63, 0.12, -0.08, 0xd86a50, 6);
  disco('frente', 12.6, 3.15, 0.22, -0.05, 0xa3302f, 10);
  disco('frente', 11.7, 3.3, 0.18, -0.05, 0xc2473c, 10);
  disco('frente', 10.8, 3.6, 0.12, -0.05, 0xc2473c, 8);

  // ---------- raised platform, planters and railings ----------
  caja(0, 9.2, 0, 0.8, -1.5, 0, 'concreto', 0x4b4b4d);
  caja(0, 0.9, 0, 0.8, 0, 5.6, 'concreto', 0x4b4b4d);
  caja(9.2, 12.9, 0, 0.22, -1.5, 0, 'concreto', 0x5b5a58);
  caja(9.2, 12.9, 0.22, 0.45, -1.05, 0, 'concreto', 0x504f4e);
  const hojas = (x0, x1, z0, z1, y, n, k) => {
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, w = ((i * 7 + k * 3) % 10) / 10;
      const x = x0 + 0.06 + (x1 - x0 - 0.12) * u, z = z0 + 0.06 + (z1 - z0 - 0.12) * w;
      const h = 0.5 + 0.35 * (((i * 5 + k * 2) % 7) / 6), d = (((i * 3 + k) % 5) - 2) * 0.03;
      const c = i % 3 === 0 ? 0x9a9c5a : (i % 3 === 1 ? 0x5f7544 : 0x7c8a4e);
      cuad([x - 0.035, y, z], [x + 0.035, y, z], [x + d + 0.02, y + h, z + 0.02], [x + d, y + h + 0.05, z + 0.02], 'liso', c);
      cuad([x, y, z - 0.035], [x, y, z + 0.035], [x - d, y + h * 0.8, z + 0.02], [x - d, y + h * 0.85, z], 'liso', c);
    }
  };
  for (let i = 0; i < 5; i++) {
    const x = 0.95 + i * 1.35;
    caja(x, x + 1.31, 0.8, 1.34, -1.32, -0.85, 'liso', 0x35363a);
    aviso('frente', x + 0.12, x + 1.19, 0.92, 1.22, -1.335, 'LICOEXPRESS', {fondo: 0x35363a, tinta: 0x15151a});
    hojas(x, x + 1.31, -1.32, -0.85, 1.33, 20, i);
  }
  for (const z of [0.5, 2.6]) {
    caja(0.15, 0.55, 0.8, 1.3, z, z + 1.2, 'liso', 0x2c2d31);
    aviso('izq', z + 0.1, z + 1.1, 0.92, 1.2, 0.135, 'LICOEXPRESS', {fondo: 0x2c2d31, tinta: 0x85868a});
    for (let i = 0; i < 4; i++) hojas(0.15, 0.55, z + i * 0.3, z + i * 0.3 + 0.3, 1.29, 5, i + 2);
  }
  caja(0.03, 9.15, 1.76, 1.82, -1.46, -1.4, 'metal', 0x2a2b2f);
  for (let i = 0; i < 6; i++) {
    const x = 0.03 + i * 1.812;
    caja(x, x + 0.05, 0.8, 1.78, -1.455, -1.405, 'metal', 0x2a2b2f);
  }
  caja(9.1, 9.15, 1.76, 1.82, -1.4, 0, 'metal', 0x2a2b2f);
  for (const y of [1.3, 1.76]) caja(0.03, 0.08, y, y + 0.05, -1.4, 5.55, 'metal', 0x2a2b2f);
  for (let i = 0; i < 4; i++) caja(0.03, 0.08, 0.8, 1.78, 0.4 + i * 1.7, 0.45 + i * 1.7, 'metal', 0x2a2b2f);

  // ---------- left street facade ----------
  // tiled steps and entrance shutters
  caja(0, 0.9, 0, 0.2, 5.6, 10.6, 'concreto', 0x8b9096);
  caja(0.4, 0.9, 0.2, 0.4, 5.6, 10.6, 'concreto', 0x959aa0);
  persiana('izq', 8.45, 10.5, 0.4, 3.5, 0.9);
  persiana('izq', 6.1, 8.25, 0.4, 3.5, 0.9);
  caja(0.8, 0.9, 0.4, 4.2, 8.28, 8.42, 'liso', 0x2c2c30);
  caja(0.72, 0.9, 0.4, 4.2, 5.75, 6.05, 'liso', 0x26262a);
  persiana('izq', 3.4, 5.6, 0.8, 3.6, 0.9);
  caja(0.82, 0.9, 0.8, 4.2, 3.15, 3.3, 'liso', 0x2c2c30);
  // colour mural near the corner
  pano('izq', 0.08, 3.05, 0.85, 4.0, 0.88, 'liso', 0x2e4a5c);
  poli('izq', 0.87, [3.05, 0.9], [2.2, 0.9], [1.6, 2.6], [2.9, 3.9], 0xb8557a);
  poli('izq', 0.865, [2.7, 0.9], [1.5, 0.9], [0.9, 2.2], [2.2, 2.9], 0xd9a24a);
  poli('izq', 0.86, [1.4, 0.9], [0.1, 0.9], [0.1, 2.7], [0.8, 3.3], 0x3f8585);
  disco('izq', 1.45, 2.7, 0.55, 0.85, 0xd8a183, 14);
  disco('izq', 1.62, 2.8, 0.09, 0.84, 0x201a22, 8);
  disco('izq', 1.25, 2.8, 0.09, 0.84, 0x201a22, 8);
  pano('izq', 1.3, 1.6, 2.4, 2.48, 0.84, 'liso', 0xb03a48);
  poli('izq', 0.845, [2.1, 2.9], [0.9, 3.1], [1.0, 3.6], [1.8, 3.7], 0x2a2438);
  // recessed window with poster
  ventana('izq', 3.15, 5.85, 4.98, 6.62, 1.3, {vidrio: 0x46525a, marco: MARCO, grosor: 0.1});
  aviso('izq', 3.65, 5.6, 5.4, 6.35, 1.21, 'ILUMA', {fondo: 0x8fc3dc, tinta: 0xf0ead0});
  sello('izq', 1.55, 5.75, 0.72, 0.9);
  // cladding ribs and painted stripes
  for (let i = 0; i < 15; i++) {
    const z = 6.2 + i * 0.396;
    caja(0.55, 0.6, 4.3, 7.5, z, z + 0.05, 'metal', 0x34353a);
  }
  caja(0.54, 0.82, 7.46, 7.54, 6.2, 11.8, 'metal', 0x2c2d31);
  poli('izq', 0.535, [10.1, 7.5], [9.2, 7.5], [11.0, 4.6], [11.78, 4.6], ROJO);
  poli('izq', 0.53, [9.65, 6.6], [8.1, 5.05], [8.85, 5.05], [10.0, 6.05], 0xc9c9cb);
  poli('izq', 0.525, [7.1, 7.5], [6.22, 7.5], [7.35, 5.05], [8.2, 5.05], ROJO);
  poli('izq', 0.53, [7.1, 5.6], [6.55, 5.05], [7.35, 5.05], [7.35, 5.05], 0xc9c9cb);
  // shop sign over the canopy
  caja(0.35, 0.92, 4.28, 5.08, 4.6, 10.3, 'liso', 0x27272b);
  poli('izq', 0.335, [9.2, 5.08], [4.6, 5.08], [4.6, 4.3], [8.75, 4.3], ROJO);
  aviso('izq', 4.9, 8.5, 4.42, 4.96, 0.32, 'TIENDA DE LICORES', {fondo: ROJO, tinta: 0xf2f0ec});
  sello('izq', 9.7, 4.75, 0.46, 0.33);
  caja(0.5, 0.56, 3.66, 4.18, 5.9, 9.6, 'liso', 0x8e2b32);
  aviso('izq', 6.1, 9.1, 3.72, 4.08, 0.485, 'TIENDA DE LICORES', {fondo: 0x8e2b32, tinta: 0xc9c2c0});
  // brick pier at the car-park end
  caja(0.05, 0.9, 0, 4.9, 10.6, 11.15, 'ladrillo', 0x3b3b3f);
  caja(0.02, 0.9, 4.9, 4.98, 10.57, 11.18, 'concreto', 0x55555a);

  // ---------- rear facade (car park) ----------
  pano('fondo', 0.95, 7.9, 0, 3.3, 11.82, 'ladrillo', 0xd09a2c);
  caja(2.0, 3.2, 0, 2.4, 11.8, 11.86, 'liso', 0x232327);
  ventana('fondo', 3.6, 5.4, 1.0, 2.4, 11.82, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  persiana('fondo', 5.8, 7.6, 0, 2.7, 11.84);
  aviso('fondo', 3.6, 5.4, 2.6, 3.1, 11.85, 'PARKING', {fondo: 0x232327, tinta: 0xe0b03a});
  caja(0.95, 8.2, 3.4, 3.52, 11.78, 12.18, 'metal', 0x4a4b4f);
  for (let i = 0; i < 20; i++) {
    const x = 0.62 + i * 0.41;
    caja(x, x + 0.04, 4.27, 9.05, 11.8, 11.83, 'metal', 0x303136);
  }
  ventana('fondo', 0.9, 4.75, 7.75, 8.95, 11.82, {vidrio: 0x6d7a82, marco: MARCO, nx: 4, ny: 1});
  vinilo('fondo', 2.3, 8.35, 0.4, 11.91);
  aviso('fondo', 0.95, 4.7, 7.0, 7.62, 11.86, 'LICOEXPRESS', {fondo: 0x242529, tinta: 0xeeece6});
  sello('fondo', 6.75, 7.9, 0.85, 11.83);
  aviso('fondo', 4.8, 7.4, 5.75, 6.4, 11.86, 'PARKING', {fondo: 0x242529, tinta: ORO});
  aviso('fondo', 4.8, 7.4, 5.05, 5.7, 11.86, 'COUNTRY', {fondo: 0x242529, tinta: ORO});
  for (let i = 0; i < 3; i++) {
    const x = 8.2 - i * 0.22;
    poli('fondo', 11.86, [x, 6.35], [x - 0.12, 6.35], [x - 0.36, 5.72], [x - 0.24, 5.72], ORO);
    poli('fondo', 11.86, [x, 5.1], [x - 0.12, 5.1], [x - 0.36, 5.72], [x - 0.24, 5.72], ORO);
  }
  ventana('fondo', 9.6, 11.6, 5.0, 6.2, 11.8, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  // rooftop extraction duct
  caja(9.2, 9.65, 7.0, 8.0, 10.6, 11.05, 'metal', 0x9a9c9e);
  caja(9.1, 9.75, 8.0, 8.12, 10.5, 11.15, 'metal', 0x85878a);
  // parapets of the lower rear roof
  caja(8.5, 12.9, 6.9, 7.3, 11.65, 11.8, 'liso', GRIS);
  caja(12.75, 12.9, 6.9, 7.3, 0.4, 11.65, 'liso', GRIS);
}
