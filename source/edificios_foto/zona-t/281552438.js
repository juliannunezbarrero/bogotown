export const medidas = { ancho: 10.8, fondo: 10.8, alto: 11 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24262a, ACERO = 0x34383d, LAD = 0xa58a68, GRANATE = 0x64202b,
        ROJO = 0xc23a36, BLANCO = 0xe6e1da, VID = 0x7d8c90, VOSC = 0x2b3336,
        VERDE = 0x4b5e34, SIGNO = 0xa83a2e, MADERA = 0x5d4033;
  const W = 9.6;

  // ---------- Volumes ----------
  caja(0, 10.2, 0, 3.2, -0.6, 10.8, 'liso', NEGRO);
  caja(0, W, 3.2, 3.5, 0, 10.8, 'liso', NEGRO);
  // second floor, with recessed corner terrace and side balcony
  caja(0, 6.3, 3.5, 6.2, 0, 10.8, 'liso', 0x2c3034);
  caja(6.3, 8.3, 3.5, 6.2, 1.8, 7, 'liso', 0x25262a);
  caja(8.3, W, 3.5, 6.2, 3.5, 4.1, 'liso', NEGRO);
  caja(6.3, W, 3.5, 6.2, 7, 10.8, 'ladrillo', LAD);
  // brick band
  caja(0, W, 6.2, 7, 0, 10.8, 'ladrillo', LAD);
  cuad([6.3, 6.19, 0], [W, 6.19, 0], [W, 6.19, 7], [6.3, 6.19, 7], 'liso', 0x2a2828);
  // third floor
  caja(1.6, 7.2, 7, 9.4, 0.04, 10.8, 'liso', ACERO);
  caja(0, 1.6, 7, 9.2, 1.8, 10.8, 'liso', NEGRO);
  caja(7.2, 8.8, 7, 9.4, 3.8, 7, 'liso', ACERO);
  caja(7.2, W, 7, 10.1, 7, 10.8, 'ladrillo', LAD);
  caja(7.15, W + 0.06, 10.1, 10.22, 6.95, 10.8, 'metal', NEGRO);
  techo(1.65, 7.15, 0.1, 10.75, 9.42, 'concreto', 0x77766f);
  techo(0.05, 1.55, 1.85, 10.75, 9.22, 'concreto', 0x77766f);

  // ---------- Ground floor: front ----------
  const pf = -0.6, pd = 10.2;
  // entrance
  ventana('frente', 0.55, 1.95, 0.05, 2.6, pf, {vidrio: VOSC, marco: 0x3a2a24, nx: 2, ny: 1});
  // dark panel with door and vents
  ventana('frente', 2.15, 3.05, 0.1, 2.6, pf, {vidrio: VOSC, marco: ACERO, nx: 1, ny: 2});
  for (let i = 0; i < 6; i++) caja(3.15, 3.85, 0.3 + i * 0.13, 0.37 + i * 0.13, pf - 0.04, pf, 'metal', 0x4a4e52);
  ventana('frente', 3.15, 3.85, 1.25, 2.6, pf, {vidrio: VOSC, marco: ACERO});
  for (let i = 0; i < 2; i++)
    ventana('frente', 3.95 + i * 1.1, 5.0 + i * 1.1, 0.08, 2.75, pf, {vidrio: VOSC, marco: ACERO, grosor: 0.05});
  // red Japanese panels, hedge and glass
  const jf = ['お箸', 'ビュ', 'ッフェ'];
  for (let i = 0; i < 3; i++) {
    const a = 6.2 + i * 1.333, b = a + 1.3;
    caja(a, b, 0.05, 0.8, pf - 0.05, pf, 'liso', SIGNO);
    aviso('frente', a + 0.05, b - 0.05, 0.12, 0.75, pf - 0.06, jf[i], {fondo: SIGNO, tinta: 0xf0ece4});
    pano('frente', a, b, 0.8, 1.6, pf - 0.02, 'liso', VERDE);
    ventana('frente', a, b, 1.6, 2.8, pf, {vidrio: VOSC, marco: NEGRO, grosor: 0.04});
  }
  // ---------- Ground floor: right side ----------
  const js = ['食べ', '美味', 'しい', 'すし', '食い', '倒れ', 'わび', 'ボゴ', 'タの'];
  const sw = 11.3 / 9;
  for (let i = 0; i < 9; i++) {
    const a = -0.55 + i * sw, b = a + sw - 0.04;
    caja(pd, pd + 0.05, 0.05, 0.8, a, b, 'liso', SIGNO);
    aviso('der', a + 0.05, b - 0.05, 0.12, 0.75, pd + 0.06, js[i], {fondo: SIGNO, tinta: 0xf0ece4});
    pano('der', a, b, 0.8, 1.65, pd + 0.02, 'liso', i % 2 ? VERDE : 0x43552f);
    ventana('der', a, b, 1.65, 2.8, pd, {vidrio: VOSC, marco: NEGRO, grosor: 0.04});
  }

  // ---------- Striped awning, wrapping the corner ----------
  const yt = 3.72, yb = 2.85, zo = -1.45, xo = 10.78, yv = 2.55;
  const topF = x => {
    const t = Math.max(0, Math.min(0.98, (x - W) / (xo - W)));
    return [x, yt + (yb - yt) * t, zo * t];
  };
  const topS = z => {
    const t = Math.max(0, Math.min(0.98, z / zo));
    return [W + (xo - W) * t, yt + (yb - yt) * t, z];
  };
  for (let i = 0; i < 36; i++) {
    const a = i * 0.3, b = Math.min(xo, a + 0.3), c = i % 2 ? BLANCO : ROJO;
    cuad([a, yb, zo], [b, yb, zo], topF(b), topF(a), 'liso', c);
    cuad([a, yv, zo], [b, yv, zo], [b, yb, zo], [a, yb, zo], 'liso', c);
  }
  for (let i = 0; i < 42; i++) {
    const a = zo + i * 0.29, b = i === 41 ? 10.78 : a + 0.29, c = i % 2 ? BLANCO : ROJO;
    cuad([xo, yb, a], [xo, yb, b], topS(b), topS(a), 'liso', c);
    cuad([xo, yv, a], [xo, yv, b], [xo, yb, b], [xo, yb, a], 'liso', c);
  }
  caja(0, xo, yb - 0.03, yb + 0.02, zo, zo + 0.05, 'metal', 0xd2d0ca);
  caja(xo - 0.05, xo, yb - 0.03, yb + 0.02, zo, 10.78, 'metal', 0xd2d0ca);
  for (const x of [3.4, 5.6, 8, 10.7]) caja(x, x + 0.05, 0, yb, zo + 0.02, zo + 0.07, 'metal', 0xdcdad5);
  for (const z of [2.6, 6.4, 10.4]) caja(xo - 0.08, xo - 0.03, 0, yb, z, z + 0.05, 'metal', 0xdcdad5);
  // dark flashing above the awning
  caja(0, W + 0.08, 3.68, 3.78, -0.08, 0, 'metal', NEGRO);
  caja(W, W + 0.08, 3.68, 3.78, 0, 10.8, 'metal', NEGRO);

  // ---------- Red torii at the entrance ----------
  for (const x of [0.4, 1.95]) {
    caja(x, x + 0.16, 0.6, 3.25, -1.49, -1.33, 'liso', 0xa8402f);
    caja(x - 0.05, x + 0.21, 0, 0.6, -1.5, -1.26, 'liso', 0x1d1d1f);
  }
  caja(0.2, 2.3, 2.93, 3.05, -1.48, -1.34, 'liso', 0xa8402f);
  caja(0.05, 2.45, 3.25, 3.42, -1.49, -1.28, 'liso', 0x3a2b2a);
  caja(0.9, 1.6, 2.62, 3.24, -1.49, -1.36, 'liso', 0xb52f2d);
  aviso('frente', 0.93, 1.57, 2.66, 3.2, -1.497, 'CHIBCHA', {fondo: 0xb52f2d, tinta: 0xf4efe6});

  // ---------- Second floor: front ----------
  ventana('frente', 0.1, 0.6, 3.85, 6.05, 0, {vidrio: VOSC, marco: NEGRO});
  ventana('frente', 0.7, 1.65, 3.85, 6.05, 0, {vidrio: 0x353b3c, marco: ACERO, ny: 9});
  for (let i = 0; i < 7; i++) caja(1.78 + i * 0.16, 1.86 + i * 0.16, 3.8, 6.1, -0.05, 0, 'metal', 0x3a3f45);
  for (const [a, b] of [[3.0, 4.55], [4.75, 6.2]]) {
    ventana('frente', a, b, 3.85, 6.1, 0, {vidrio: 0x37322e, marco: ACERO});
    const n = 7;
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.03, x + 0.03, 3.92, 6.03, -0.04, 0, 'liso', MADERA);
    }
  }
  caja(0, W, 6.12, 6.22, -0.06, 0, 'metal', ACERO);
  // beer mug sign
  caja(5.3, 5.7, 4.45, 5.2, -0.16, 0, 'liso', 0xb9302c);
  caja(5.24, 5.74, 5.2, 5.4, -0.18, 0, 'liso', 0xe8e4dc);
  caja(5.3, 5.55, 5.4, 5.62, -0.16, 0, 'liso', 0x5c9fc4);
  caja(5.7, 5.86, 5.02, 5.1, -0.12, 0, 'liso', 0xb9302c);
  caja(5.7, 5.86, 4.6, 4.68, -0.12, 0, 'liso', 0xb9302c);
  caja(5.8, 5.87, 4.6, 5.1, -0.12, 0, 'liso', 0xb9302c);
  for (let i = 0; i < 3; i++) caja(5.36 + i * 0.12, 5.4 + i * 0.12, 4.55, 5.1, -0.18, -0.15, 'liso', 0xe07a62);

  // ---------- Plants ----------
  const planta = (x, y, z, r, h, c) => {
    for (let k = 0; k < 5; k++) {
      const g = k * Math.PI / 5, dx = Math.cos(g) * r, dz = Math.sin(g) * r;
      cuad([x - dx * 0.4, y, z - dz * 0.4], [x + dx * 0.4, y, z + dz * 0.4],
           [x + dx, y + h * (0.75 + 0.06 * k), z + dz], [x - dx * 0.8, y + h * (1 - 0.06 * k), z - dz * 0.8],
           'liso', k % 2 ? c : c + 0x0a0c06);
    }
  };
  const maceta = (x, y, z, s, h, c) => {
    caja(x - s * 0.8, x + s * 0.8, y, y + h * 0.5, z - s * 0.8, z + s * 0.8, 'liso', c);
    caja(x - s, x + s, y + h * 0.5, y + h, z - s, z + s, 'liso', c);
  };
  caja(0.5, 3, 3.72, 3.8, -0.62, 0, 'metal', NEGRO);
  for (const x of [1.1, 2.35]) {
    maceta(x, 3.8, -0.31, 0.29, 0.55, 0x1f2023);
    planta(x, 4.33, -0.31, 0.45, 1.0, 0x5a6b38);
  }

  // ---------- Second floor corner terrace ----------
  ventana('frente', 6.5, 8.2, 3.6, 5.9, 1.8, {vidrio: VOSC, marco: NEGRO, nx: 3});
  caja(W - 0.12, W, 3.5, 6.2, 0, 0.12, 'metal', NEGRO);
  baranda('frente', 6.35, W - 0.05, 3.5, 0.06, {alto: 1.15, color: ACERO, vidrio: 0x8b9a9b});
  baranda('der', 0.1, 3.5, 3.5, W - 0.06, {alto: 1.15, color: ACERO, vidrio: 0x8b9a9b});
  for (const [x, z] of [[6.9, 0.5], [8.0, 0.5], [9.1, 0.5], [9.1, 1.7], [9.1, 2.8]]) {
    maceta(x, 3.5, z, 0.22, 0.65, 0xcfcac0);
    planta(x, 4.13, z, 0.5, 0.95, 0x6b6a40);
  }
  // maroon awning wrapping the corner
  const ma = 6.24, mb = 5.8, mv = 5.62, mz = -0.85, mx = 10.35;
  cuad([6.2, mb, mz], [mx, mb, mz], [W, ma, 0], [6.2, ma, 0], 'liso', GRANATE);
  cuad([mx, mb, mz], [mx, mb, 3.6], [W, ma, 3.6], [W, ma, 0], 'liso', GRANATE);
  cuad([6.2, mv, mz], [mx, mv, mz], [mx, mb, mz], [6.2, mb, mz], 'liso', 0x7a2a36);
  cuad([mx, mv, mz], [mx, mv, 3.6], [mx, mb, 3.6], [mx, mb, mz], 'liso', 0x7a2a36);
  cuad([6.2, mv, mz], [6.2, mb, mz], [6.2, ma, 0], [6.2, mv, 0], 'liso', GRANATE);

  // ---------- Right side: pipes, balcony, brick wall ----------
  caja(W, W + 0.22, 3.6, 10.3, 3.62, 3.84, 'metal', 0x202226);
  caja(W - 0.04, W + 0.27, 10.3, 10.5, 3.57, 3.89, 'metal', 0x2c2e32);
  caja(W, W + 0.13, 3.6, 7, 3.92, 4.05, 'metal', 0x2a2c30);
  ventana('der', 4.25, 6.85, 3.6, 5.95, 8.3, {vidrio: VOSC, marco: NEGRO, nx: 3});
  baranda('der', 4.12, 6.98, 3.5, W - 0.05, {alto: 1.3, color: ACERO, vidrio: 0x93a19f});
  caja(W - 0.1, W + 0.03, 3.5, 6.2, 6.92, 7.04, 'metal', NEGRO);
  maceta(9.1, 3.5, 5.7, 0.28, 0.75, 0xd2cdc4);
  planta(9.1, 4.23, 5.7, 0.45, 1.25, 0x3f5a2e);
  cuad([mx, mb, 4.0], [mx, mb, 7.15], [W, ma, 7.15], [W, ma, 4.0], 'liso', GRANATE);
  cuad([mx, mv, 4.0], [mx, mv, 7.15], [mx, mb, 7.15], [mx, mb, 4.0], 'liso', 0x7a2a36);
  for (const z of [4.0, 7.15]) cuad([W, mv, z], [mx, mv, z], [mx, mb, z], [W, ma, z], 'liso', GRANATE);
  // brick parapet and set-back top window
  caja(W - 0.2, W + 0.05, 6.3, 7.5, 4.1, 7.0, 'ladrillo', 0xae9370);
  caja(W - 0.23, W + 0.08, 7.5, 7.56, 4.08, 7.0, 'metal', NEGRO);
  ventana('der', 4.0, 6.9, 7.3, 9.2, 8.8, {vidrio: 0x9aa5a6, marco: NEGRO, nx: 3});
  caja(7.2, W + 0.35, 9.4, 9.55, 3.7, 7, 'metal', 0x2a2628);
  cuad([8.8, 9.39, 3.7], [W + 0.35, 9.39, 3.7], [W + 0.35, 9.39, 7], [8.8, 9.39, 7], 'liso', 0x2a2628);
  cuad([W + 0.35, 9.42, 4.6], [W + 0.35, 9.42, 7], [W + 0.6, 9.15, 7], [W + 0.6, 9.15, 4.6], 'liso', GRANATE);
  caja(W, W + 0.12, 3.78, 10.1, 10.55, 10.67, 'metal', 0x2a2c30);

  // ---------- Third floor: glazed front ----------
  rejilla(1.6, 7.2, 7.02, 9.35, 7, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 0.04, {vidrio: VID, marco: ACERO, grosor: 0.06, saliente: 0.08});
    pano('frente', a + 0.1, b - 0.1, 7.1, 7.38, 0.0, 'liso', 0x3d4b30);
  });
  caja(1.55, 7.25, 9.35, 9.48, -0.06, 0.2, 'metal', ACERO);
  // left terrace with steel frame
  baranda('frente', 0.05, 1.55, 7, 0.06, {alto: 1.0, color: ACERO, vidrio: 0x8b9a9b});
  for (const x of [0.02, 1.46]) caja(x, x + 0.13, 7, 9.7, 0.02, 0.15, 'metal', ACERO);
  caja(0.02, 1.59, 9.55, 9.7, 0.02, 0.16, 'metal', ACERO);
  for (const x of [0.02, 0.74, 1.46]) caja(x, x + 0.12, 9.55, 9.7, 0.16, 2.6, 'metal', ACERO);
  caja(0.02, 1.59, 9.2, 9.7, 2.5, 2.62, 'metal', ACERO);
  ventana('frente', 0.15, 1.45, 7.1, 9.05, 1.8, {vidrio: VOSC, marco: NEGRO, nx: 2});

  // third-floor corner terrace with pergola
  baranda('frente', 7.25, W - 0.05, 7, 0.06, {alto: 0.95, color: NEGRO, cada: 0.16});
  baranda('der', 0.1, 3.55, 7, W - 0.06, {alto: 0.95, color: NEGRO, vidrio: 0x7e8b8c});
  ventana('der', 0.4, 3.6, 7.1, 9.2, 7.2, {vidrio: VOSC, marco: ACERO, nx: 3});
  ventana('frente', 7.35, 8.7, 7.05, 9.2, 3.8, {vidrio: VOSC, marco: NEGRO, nx: 2});
  caja(W - 0.35, W - 0.24, 7, 9.25, 0.5, 0.61, 'metal', NEGRO);
  caja(7.2, W + 0.1, 9.25, 9.36, 0.45, 3.7, 'metal', 0x2d2b2d);
  cuad([7.2, 9.24, 0.45], [W + 0.1, 9.24, 0.45], [W + 0.1, 9.24, 3.7], [7.2, 9.24, 3.7], 'liso', 0x3a3130);
  for (let i = 0; i < 11; i++) caja(7.2, W + 0.16, 9.36, 9.42, 0.5 + i * 0.29, 0.6 + i * 0.29, 'metal', 0x3b3a3c);
  cuad([7.2, 8.85, -0.2], [W + 0.1, 8.85, -0.2], [W + 0.1, 9.32, 0.45], [7.2, 9.32, 0.45], 'liso', GRANATE);

  // cantilevered pot shelves
  const repisa = (a, b) => {
    caja(a, b, 6.82, 6.89, -0.68, 0, 'metal', NEGRO);
    const n = Math.round((b - a) / 0.18);
    for (let i = 0; i < n; i++) {
      const x = a + i * (b - a) / n;
      caja(x, x + 0.07, 6.7, 6.82, -0.75, 0, 'metal', 0x1e1f22);
    }
  };
  repisa(0.2, 1.4);
  repisa(7.1, 8.1);
  repisa(8.4, 9.5);
  for (const [x, c] of [[0.8, 0x6a7040], [7.6, 0x6d6242], [8.95, 0x5a6638]]) {
    maceta(x, 6.89, -0.36, 0.31, 0.65, 0x232428);
    planta(x, 7.52, -0.36, 0.5, 1.2, c);
  }
  // same shelves on the side of the terrace
  caja(W, W + 0.7, 6.82, 6.89, 0.3, 3.4, 'metal', NEGRO);
  for (let i = 0; i < 16; i++) caja(W, W + 0.76, 6.7, 6.82, 0.32 + i * 0.19, 0.39 + i * 0.19, 'metal', 0x1e1f22);
  for (const z of [0.8, 1.85, 2.9]) {
    maceta(W + 0.36, 6.89, z, 0.3, 0.65, 0x232428);
    planta(W + 0.36, 7.52, z, 0.5, 1.0, 0x4d5f36);
  }

  // ---------- Round sign on the corner (diagonal) ----------
  const cx = 10.15, cy = 6.6, cz = -0.68, q = Math.SQRT1_2;
  const P = (r, g, o) => [cx + (r * Math.cos(g) + o) * q, cy + r * Math.sin(g), cz + (r * Math.cos(g) - o) * q];
  const disco = (r, o, c, n) => {
    for (let i = 0; i < n; i += 2) {
      const s = 2 * Math.PI / n;
      cuad(P(0, 0, o), P(r, i * s, o), P(r, (i + 1) * s, o), P(r, (i + 2) * s, o), 'liso', c);
    }
  };
  disco(0.62, 0, 0x1c1d20, 20);
  disco(0.36, 0.02, 0x3a3c40, 16);
  disco(0.23, 0.035, 0xd9a637, 12);
  for (let i = 0; i < 18; i++) {
    const g = i * Math.PI / 9;
    cuad(P(0.43, g - 0.09, 0.02), P(0.54, g - 0.08, 0.02), P(0.54, g + 0.08, 0.02), P(0.43, g + 0.09, 0.02), 'liso', 0xd8d2c2);
  }
  cuad(P(0.24, 0.5, 0.05), P(0.33, 1.2, 0.05), P(0.33, 1.94, 0.05), P(0.24, 2.64, 0.05), 'liso', 0x5c9fc4);
  for (const y of [6.35, 6.8])
    cuad([W - 0.1, y, 0.1], [cx, y, cz], [cx, y + 0.06, cz], [W - 0.1, y + 0.06, 0.1], 'metal', NEGRO);

  // ---------- Roof: louvred steel structure ----------
  for (const x of [1.8, 3.5, 5.2]) {
    caja(x, x + 0.1, 9.4, 10.95, 3.4, 3.5, 'metal', ACERO);
    caja(x, x + 0.1, 9.4, 10.95, 6.4, 6.5, 'metal', ACERO);
    caja(x, x + 0.1, 10.85, 10.95, 3.5, 6.4, 'metal', ACERO);
  }
  for (let i = 0; i < 7; i++) {
    const y = 9.65 + i * 0.19;
    caja(1.75, 5.35, y, y + 0.07, 3.33, 3.4, 'metal', 0x4a4f54);
    caja(5.3, 5.37, y, y + 0.07, 3.4, 6.5, 'metal', 0x4a4f54);
    caja(1.73, 1.8, y, y + 0.07, 3.4, 6.5, 'metal', 0x4a4f54);
  }
  caja(2.6, 4.2, 9.4, 10.1, 8, 9.4, 'concreto', 0x8c8a84);
  caja(6, 6.7, 9.4, 9.95, 5, 5.8, 'metal', 0x9a9c9c);

  // ---------- Back and left party wall ----------
  rejilla(0.6, 9.0, 3.9, 5.9, 4, 1, (a, b, c, d) =>
    ventana('fondo', a + 0.3, b - 0.3, c + 0.3, d, 10.8, {vidrio: VOSC, marco: ACERO, nx: 2}));
  rejilla(1.7, 7.1, 7.3, 9.1, 3, 1, (a, b, c, d) =>
    ventana('fondo', a + 0.3, b - 0.3, c, d, 10.8, {vidrio: VOSC, marco: ACERO, nx: 2}));
  caja(4.2, 5.3, 0, 2.3, 10.74, 10.8, 'metal', 0x4a4e52);
  pano('izq', 0.02, 10.78, 0, 3.2, 0, 'concreto', 0x6f6c66);
}
