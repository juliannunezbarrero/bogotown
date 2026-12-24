export const medidas = { ancho: 10.8, fondo: 13.6, alto: 10.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xeeeeec, GRIS = 0xc9c9c6, CREMA = 0xe9dfae, ROJO = 0xb8453a, AZUL = 0x2b4a86;
  const MARRON = 0x6e4a3d, MARRON2 = 0x5a3a30, OSCURO = 0x2c3238, CORTINA = 0xb08560, TAN = 0xb7976c;
  const ZU = 4.4, ZP = 6.4, ZB = 13.2, H1 = 3.85, HT = 6.9;

  // ---------- helpers ----------
  function cilindro(cx, cz, r, y0, y1, color, r2) {
    const n = 10, rt = r2 === undefined ? r : r2;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + ca * r, y0, cz + sa * r], [cx + cb * r, y0, cz + sb * r],
           [cx + cb * rt, y1, cz + sb * rt], [cx + ca * rt, y1, cz + sa * rt], 'liso', color);
      if (i % 2 === 0) {
        const c = (i + 2) / n * Math.PI * 2;
        cuad([cx, y1, cz], [cx + ca * rt, y1, cz + sa * rt], [cx + cb * rt, y1, cz + sb * rt],
             [cx + Math.cos(c) * rt, y1, cz + Math.sin(c) * rt], 'liso', color);
      }
    }
  }
  function arco(x0, x1, zf, z0, z1, yb, h, n, cTecho, cBorde, cTimpano) {
    const f = t => yb + 0.03 + h * (1 - Math.pow(2 * t - 1, 2));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const a = x0 + (x1 - x0) * t0, b = x0 + (x1 - x0) * t1, ya = f(t0), yc = f(t1);
      cuad([a, ya, zf], [b, yc, zf], [b, yc, z1], [a, ya, z1], 'metal', cTecho);
      cuad([a, yb - 0.02, z0], [b, yb - 0.02, z0], [b, yc, z0], [a, ya, z0], 'liso', cTimpano);
      cuad([a, yb - 0.02, z1], [b, yb - 0.02, z1], [b, yc, z1], [a, ya, z1], 'liso', GRIS);
      cuad([a, ya - 0.1, zf], [b, yc - 0.1, zf], [b, yc + 0.03, zf], [a, ya + 0.03, zf], 'metal', cBorde);
    }
  }

  // ---------- main volumes ----------
  caja(0, 10.8, 0, H1, ZU, ZB, 'liso', BLANCO);
  caja(0, 10.8, H1, 6.4, ZU, ZB, 'liso', BLANCO);
  caja(0, 10.8, 6.4, HT, 4.1, ZB, 'liso', BLANCO);
  techo(0.02, 10.78, 4.12, ZP, HT + 0.01, 'concreto', 0xa39c92);

  // ---------- front yard wall with gate (left) ----------
  caja(0, 0.42, 0, H1, 0, 0.25, 'liso', BLANCO);
  caja(0, 0.15, 0, H1, 0.25, ZU, 'liso', BLANCO);
  caja(0.42, 5.5, 2.9, H1, 0, 0.25, 'liso', BLANCO);
  caja(0, 5.5, H1, H1 + 0.06, -0.04, 0.29, 'concreto', 0xd6d5d0);
  pano('frente', 5.12, 5.5, 2.9, H1, -0.012, 'liso', CREMA);
  aviso('frente', 2.42, 2.76, 2.98, 3.12, -0.02, '19B-37', {fondo: 0x4f9a78, tinta: 0xffffff});
  // house front seen behind the grille
  ventana('frente', 0.6, 2.3, 1.0, 2.5, ZU, {vidrio: OSCURO, marco: 0xd8d8d8, nx: 3});
  ventana('frente', 2.8, 3.8, 0.02, 2.5, ZU, {vidrio: OSCURO, marco: MARRON});

  // gate
  const hojas = [[0.42, 2.25, 1.9], [2.25, 4.1, 1.9], [4.1, 5.5, 1.15]];
  for (const [a, b, ys] of hojas) {
    caja(a, a + 0.06, 0, 2.9, 0.04, 0.14, 'metal', MARRON2);
    caja(b - 0.06, b, 0, 2.9, 0.04, 0.14, 'metal', MARRON2);
    caja(a, b, 2.83, 2.9, 0.04, 0.14, 'metal', MARRON2);
    caja(a + 0.06, b - 0.06, 0.03, ys, 0.09, 0.12, 'metal', MARRON);
    caja(a + 0.06, b - 0.06, 0.72, 0.8, 0.05, 0.1, 'metal', MARRON2);
    caja(a + 0.06, b - 0.06, 0.03, 0.1, 0.05, 0.1, 'metal', MARRON2);
    const n = Math.round((b - a) / 0.17);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.011, x + 0.011, 0.8, 2.84, 0.065, 0.092, 'metal', MARRON2);
      if (i % 2 === 0) caja(x - 0.012, x + 0.012, 0.1, 0.73, 0.07, 0.092, 'metal', MARRON2);
    }
    for (const y of [1.0, 1.15, 1.5, 1.88, 2.05, 2.4, 2.6])
      caja(a + 0.06, b - 0.06, y - 0.011, y + 0.011, 0.055, 0.092, 'metal', MARRON2);
  }
  caja(4.02, 4.18, 0, 2.9, 0.02, 0.18, 'metal', MARRON2);

  // ---------- hardware shop (right, single storey in front) ----------
  caja(5.5, 8.85, 0, H1, 0, ZU, 'liso', 0xe8e4d6);
  caja(8.85, 10.8, 0, H1, 1.3, ZU, 'liso', 0xd8d2c0);
  caja(10.66, 10.8, 0, H1, 0, 1.3, 'liso', CREMA);
  caja(8.85, 10.66, 2.8, H1, 0, 1.3, 'liso', CREMA);
  caja(5.5, 10.8, H1, H1 + 0.06, -0.04, ZU, 'concreto', 0xbdb9ae);
  pano('frente', 5.5, 8.85, 0, 0.85, -0.012, 'liso', ROJO);
  pano('frente', 5.5, 8.85, 0.85, 1.2, -0.012, 'liso', AZUL);
  pano('frente', 5.5, 5.82, 1.2, 1.9, -0.012, 'liso', AZUL);
  pano('frente', 5.5, 5.82, 1.9, 2.9, -0.012, 'liso', CREMA);
  pano('frente', 5.5, 8.85, 2.9, H1, -0.012, 'liso', CREMA);
  pano('frente', 8.62, 8.85, 1.2, 2.9, -0.012, 'liso', CREMA);

  // barred shop windows
  for (const [a, b] of [[5.9, 7.2], [7.32, 8.55]]) {
    ventana('frente', a, b, 1.25, 2.45, 0, {vidrio: 0x3a4145, marco: 0xf0eee6, nx: 3, ny: 1});
    for (let i = 1; i < 9; i++) {
      const x = a + (b - a) * i / 9;
      caja(x - 0.011, x + 0.011, 1.28, 2.42, -0.075, -0.05, 'metal', 0xf0eee6);
    }
    for (const y of [1.6, 2.1]) caja(a, b, y - 0.012, y + 0.012, -0.08, -0.05, 'metal', 0xf0eee6);
    caja(a - 0.04, b + 0.04, 1.19, 1.25, -0.09, 0, 'liso', 0xe6e2d4);
  }

  // hand-painted lettering and signs
  const TINTA = 0x33291f;
  aviso('frente', 5.95, 7.7, 3.52, 3.8, -0.025, 'SOLDADURA', {fondo: CREMA, tinta: TINTA});
  aviso('frente', 5.3, 7.7, 3.22, 3.5, -0.025, 'ELECTRICA Y GAS', {fondo: CREMA, tinta: TINTA});
  aviso('frente', 5.75, 7.6, 2.93, 3.2, -0.025, 'ELECTRICIDAD', {fondo: CREMA, tinta: TINTA});
  aviso('frente', 5.85, 8.8, 2.54, 2.86, -0.025, 'DESTAPAMOS SIN ROMPER', {fondo: 0xe8e4d6, tinta: 0x5b4a5e});
  const letras = 'PLOMERIA';
  for (let i = 0; i < 8; i++) {
    const y = 2.88 - i * 0.25;
    aviso('frente', 5.54, 5.78, y, y + 0.23, -0.025, letras[i],
      {fondo: y > 1.85 ? CREMA : AZUL, tinta: y > 1.85 ? TINTA : 0xd9cfa8});
  }
  caja(7.36, 8.12, 1.62, 2.26, -0.1, -0.05, 'liso', 0xf6f6f4);
  rejilla(7.38, 8.1, 1.64, 2.24, 1, 4, (a0, a1, y0, y1, i, j) => {
    const t = ['Y ELECTRICAS', 'MANUALES', 'HERRAMIENTAS', 'ALQUILER DE'];
    aviso('frente', a0, a1, y0, y1, -0.11, t[j], {fondo: 0xf6f6f4, tinta: 0x222222});
  }, {margenX: 0, margenY: 0});
  aviso('frente', 7.0, 7.75, 0.48, 0.95, -0.03, 'Pintuco', {fondo: 0x1d3fa0, tinta: 0xffffff});
  pano('frente', 6.0, 6.55, 0.32, 1.0, -0.025, 'liso', 0xe8cf9a);
  cuad([6.12, 0.55, -0.035], [6.43, 0.55, -0.035], [6.29, 0.86, -0.035], [6.26, 0.86, -0.035], 'liso', 0xd0693a);
  pano('frente', 6.75, 6.95, 0.82, 0.94, -0.025, 'liso', 0xe9e2cc);
  pano('frente', 6.75, 6.95, 0.48, 0.6, -0.025, 'liso', 0xe9e2cc);

  // PAVCO sign box
  caja(7.9, 10.75, 3.02, 4.25, -0.22, 0.02, 'liso', 0xf3f4f5);
  aviso('frente', 7.98, 9.75, 3.82, 4.05, -0.23, 'FERRETERIA Y CERRAJERIA', {fondo: 0xf3f4f5, tinta: 0x33477d});
  aviso('frente', 7.98, 9.65, 3.57, 3.8, -0.23, 'BARRIOS Y BARRIOS S.A.S', {fondo: 0xf3f4f5, tinta: 0x33477d});
  aviso('frente', 7.93, 9.6, 3.05, 3.21, -0.23, 'Cel. 312 604 4536', {fondo: 0x2c4c94, tinta: 0xffffff});
  aviso('frente', 9.72, 10.5, 3.65, 4.05, -0.23, 'PAVCO', {fondo: 0xf3f4f5, tinta: 0x24408c});
  aviso('frente', 9.85, 10.38, 3.4, 3.58, -0.23, 'wavin', {fondo: 0xe3e8ee, tinta: 0x7d8fb0});
  cuad([10.4, 3.04, -0.232], [10.74, 3.04, -0.232], [10.74, 3.6, -0.232], [10.62, 3.45, -0.232], 'liso', 0x24408c);
  cuad([10.55, 4.24, -0.232], [10.74, 4.24, -0.232], [10.74, 3.7, -0.232], [10.66, 3.9, -0.232], 'liso', 0x59a67c);

  // recessed shop entrance with stocked shelves
  pano('frente', 8.87, 10.64, 0, 2.8, 1.28, 'liso', 0x3b332c);
  const prod = [0xc23b32, 0x2f57a5, 0xe0b23c, 0xd8d8d4, 0x4c8a5a, 0xd9772f, 0x8a8f94];
  for (let j = 0; j < 5; j++) {
    const y = 0.25 + j * 0.5;
    caja(8.87, 10.64, y - 0.04, y, 0.98, 1.3, 'metal', 0x7c7365);
    for (let i = 0; i < 8; i++) {
      const x = 8.93 + i * 0.21, h = 0.2 + ((i * 3 + j * 5) % 4) * 0.055;
      caja(x, x + 0.16, y, y + h, 1.03, 1.25, 'liso', prod[(i * 2 + j * 3) % 7]);
    }
  }
  // folded security grille at the right of the opening
  for (let i = 0; i < 7; i++) {
    const x = 10.1 + i * 0.085;
    caja(x, x + 0.02, 0, 2.8, 0.08, 0.1, 'metal', 0x3a3a3a);
  }
  for (const y of [0.1, 1.0, 1.9, 2.7]) caja(10.1, 10.66, y, y + 0.03, 0.075, 0.105, 'metal', 0x3a3a3a);

  // razor wire on top of the front wall
  for (let i = 0; i < 32; i++) {
    const x = 0.1 + i * 0.24, y = H1 + 0.05;
    cuad([x, y, 0.1], [x + 0.02, y, 0.1], [x + 0.2, y + 0.26, 0.14], [x + 0.18, y + 0.26, 0.14], 'metal', 0x77736d);
    cuad([x + 0.18, y + 0.26, 0.14], [x + 0.2, y + 0.26, 0.14], [x + 0.26, y, 0.1], [x + 0.24, y, 0.1], 'metal', 0x77736d);
  }

  // ---------- second storey ----------
  caja(0, 10.8, 4.22, 4.46, 4.2, ZU, 'liso', 0xe4e4e1);
  for (const [a, b] of [[0, 0.2], [3.52, 3.76], [7.86, 8.1], [10.6, 10.8]])
    caja(a, b, H1, 6.4, 4.15, ZU, 'liso', 0xf2f2f0);
  const panos = [
    [0.22, 1.05, CORTINA], [1.05, 1.95, CORTINA], [1.95, 2.75, 0x4a4f50], [2.75, 3.5, 0x3d4447],
    [3.78, 4.7, 0x8d7560], [4.7, 6.75, 0x454d50], [6.75, 7.84, 0x5a514a],
    [8.12, 8.85, CORTINA], [8.85, 9.6, CORTINA], [9.6, 10.58, 0x3a3f42]
  ];
  for (const [a, b, c] of panos)
    ventana('frente', a, b, 4.48, 6.25, ZU, {vidrio: c, marco: 0xcfccc4, grosor: 0.05});
  // gathered curtains
  for (const [a, b, s] of [[2.0, 2.7, 1], [3.84, 4.6, 0], [6.85, 7.5, 1]]) {
    const m = s ? (a + b) / 2 : a + 0.12;
    cuad([a, 6.18, 4.385], [b, 6.18, 4.385], [m + 0.13, 5.2, 4.385], [m - 0.1, 5.2, 4.385], 'liso', 0xc79a72);
    cuad([m - 0.1, 5.2, 4.385], [m + 0.13, 5.2, 4.385], [m + 0.28, 4.55, 4.385], [m - 0.1, 4.55, 4.385], 'liso', 0xb98c66);
  }
  for (const [a, b] of [[0.22, 3.5], [3.78, 7.84], [8.12, 10.58]])
    baranda('frente', a, b, 4.46, 4.27, {alto: 0.85, color: 0x8d8780, cada: 0.22});
  // slab edge lines
  caja(0, 10.8, 6.78, HT, 4.03, 4.1, 'liso', 0xdededb);
  caja(0, 10.8, 6.36, 6.42, 4.07, 4.12, 'concreto', 0x9b9994);

  // ---------- terrace ----------
  caja(0, 0.14, HT, 9.2, 4.15, ZP, 'liso', BLANCO);
  baranda('frente', 0.14, 10.8, HT, 4.2, {alto: 0.85, color: 0x6a6560, cada: 0.2});
  baranda('der', 4.2, ZP, HT, 10.74, {alto: 0.85, color: 0x6a6560, cada: 0.2});
  for (const x of [2.15, 3.95, 7.75, 10.62]) caja(x, x + 0.16, HT, 7.85, 4.13, 4.29, 'liso', 0xf0f0ee);
  // black water tank and blue drums
  caja(0.25, 1.35, HT, 7.05, 4.5, 5.6, 'concreto', 0x9a958c);
  cilindro(0.8, 5.05, 0.44, 7.05, 8.0, 0x25272a, 0.52);
  cilindro(0.8, 5.05, 0.56, 8.0, 8.12, 0x1c1e20);
  cilindro(3.05, 4.75, 0.33, HT, 7.85, 0x2f68b4);
  for (const y of [7.15, 7.45, 7.75]) cilindro(3.05, 4.75, 0.35, y, y + 0.05, 0x25589d);
  // pots and plants
  const macetas = [0x6fb5a5, 0x4c7a5c, 0xb0402f, 0x8f7a66, 0xd5d5d0, 0x9a9a94, 0xc9c5bb, 0x3f6f50, 0xd1b23f, 0xe2e0d8, 0x33383a, 0xc79a35, 0xd8d6cf, 0x7a3a2c];
  const verdes = [0x5f7d35, 0x4b6a2e, 0x7c8f42, 0x3f5c2a];
  for (let i = 0; i < 14; i++) {
    const x = 4.4 + i * 0.45 + (i > 7 ? 0.05 : 0), z = 4.62, r = 0.16 + (i % 3) * 0.02;
    const alta = i === 2 || i === 4 || i === 5;
    const h = alta ? 1.55 - (i - 2) * 0.12 : 0.42 + (i * 5 % 4) * 0.12;
    cilindro(x, z, r * 0.8, HT, 7.32, macetas[i], r);
    caja(x - 0.018, x + 0.018, 7.3, 7.32 + h, z - 0.018, z + 0.018, 'liso', 0x6b5a3a);
    const m = alta ? 24 : 10;
    for (let k = 0; k < m; k++) {
      const a = k * 2.4 + i, y = 7.34 + h * (0.12 + 0.85 * k / m);
      const L = (alta ? 0.38 : 0.25) * (0.7 + (k * 7 % 5) * 0.1);
      const dx = Math.cos(a) * L, dz = Math.sin(a) * L * 0.75, px = -Math.sin(a) * 0.09, pz = Math.cos(a) * 0.09;
      cuad([x, y, z], [x + dx * 0.6 + px, y + 0.12, z + dz * 0.6 + pz], [x + dx, y + 0.16, z + dz],
           [x + dx * 0.6 - px, y + 0.03, z + dz * 0.6 - pz], 'liso', verdes[(i + k) % 4]);
    }
  }

  // ---------- set-back third level ----------
  // white room, left
  caja(0, 2.7, HT, 9.4, ZP, ZB, 'liso', BLANCO);
  caja(0, 2.75, 9.4, 9.5, ZP - 0.1, ZB, 'concreto', 0xd5d4d0);
  ventana('frente', 1.35, 2.45, 7.75, 9.0, ZP, {vidrio: 0x8b9698, marco: 0xb9b9b4, nx: 2});
  pano('frente', 1.35, 2.45, HT, 7.7, ZP - 0.02, 'liso', 0x7a5a4c);
  // central room with tan panels and arched roof
  caja(2.7, 8.1, HT, 9.4, ZP, ZB, 'liso', 0xcfc6b6);
  rejilla(2.75, 8.05, HT + 0.02, 9.35, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 1) ventana('frente', a0, a1, 7.8, y1, ZP, {vidrio: 0xb39a78, marco: 0x8a6a48, nx: 2});
    else pano('frente', a0, a1, y0, y1, ZP - 0.03, 'liso', i === 0 ? 0xc4a67a : TAN);
    if (i === 1) pano('frente', a0, a1, y0, 7.8, ZP - 0.03, 'liso', TAN);
  }, {margenX: 0.04, margenY: 0});
  for (let i = 0; i <= 4; i++) {
    const x = 2.7 + i * 1.325;
    caja(x, x + 0.08, HT, 9.4, ZP - 0.07, ZP, 'liso', 0x7d6145);
  }
  caja(2.7, 8.1, 9.33, 9.42, ZP - 0.08, ZP, 'liso', 0x7d6145);
  arco(2.7, 8.1, 6.1, ZP, ZB, 9.4, 0.85, 14, 0x8c949a, 0x27324d, 0xb9bdbc);
  // right room: glazing, blue corrugated sheet and blue arched roof
  caja(8.1, 10.8, HT, 9.3, ZP, ZB, 'liso', 0xc5c8c8);
  ventana('frente', 8.18, 9.75, 7.7, 9.25, ZP, {vidrio: 0x9fb0b8, marco: 0x5d666c, nx: 2, ny: 2});
  pano('frente', 8.18, 9.75, HT, 7.7, ZP - 0.02, 'liso', 0xa8a498);
  pano('frente', 9.8, 10.8, HT, 9.3, ZP - 0.02, 'metal', 0x2b5aa6);
  for (let i = 0; i < 8; i++) {
    const x = 9.82 + i * 0.122;
    caja(x, x + 0.05, HT, 9.3, ZP - 0.06, ZP, 'metal', 0x234c90);
  }
  arco(8.1, 10.8, 5.7, ZP, ZB, 9.3, 0.6, 10, 0x2f5fa8, 0x1d3f80, 0x7f97ab);
  for (const x of [8.12, 10.7]) caja(x, x + 0.06, HT, 9.34, 5.72, 5.78, 'metal', 0x2a4a80);

  // ---------- sides and back ----------
  pano('der', ZU, ZB, H1 + 0.06, 6.4, 10.795, 'concreto', 0xc4c3be);
  pano('izq', ZU, ZB, 0, 6.4, 0.005, 'concreto', 0xd6d5d1);
  rejilla(0.4, 10.4, 0, HT, 4, 2, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0 + 1.1, y0 + 2.5, ZB, {vidrio: OSCURO, marco: 0xcfccc4, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  for (const [a, b] of [[0.7, 2.0], [3.5, 5.0], [5.8, 7.3], [8.7, 10.2]])
    ventana('fondo', a, b, 7.8, 9.0, ZB, {vidrio: OSCURO, marco: 0xcfccc4, nx: 2});
  caja(0, 10.8, 3.75, 3.95, ZB, ZB + 0.06, 'concreto', 0xbfbdb7);
  caja(0, 10.8, 6.6, HT, ZB, ZB + 0.06, 'concreto', 0xbfbdb7);
}
