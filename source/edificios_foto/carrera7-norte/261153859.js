export const medidas = { ancho: 31.1, fondo: 7.6, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc8202a, ROJO2 = 0x9e1b24, NEGRO = 0x1d1d20, BLANCO = 0xe9e9e6, GRIS = 0x8d8f8e,
        PIEDRA = 0x9fa3a0, AZUL = 0x1f3488, AMAR = 0xf2d21f, VID = 0x2c363c, OSC = 0x24262a,
        PLAF = 0xd9d6cc, MARCO = 0xb9bbba, CONC = 0x8b8983;

  // ---------- helpers ----------
  const columna = (cx, cz, r, y0, y1, mat, col) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
    }
  };
  const punto = (cara, u, y, p) => (cara === 'frente' || cara === 'fondo') ? [u, y, p] : [p, y, u];
  const disco = (cara, u, y, p, r, col) => {
    const n = 12;
    for (let i = 0; i < n; i += 2) {
      const q = k => punto(cara, u + r * Math.cos(k / n * Math.PI * 2), y + r * Math.sin(k / n * Math.PI * 2), p);
      cuad(punto(cara, u, y, p), q(i), q(i + 1), q(i + 2), 'liso', col);
    }
  };
  const estrella = (cara, u, y, p, r, col) => {
    for (let i = 0; i < 5; i++) {
      const t = Math.PI / 2 + i * Math.PI * 2 / 5, d = Math.PI / 5, s = r * 0.4;
      const q = (a, l) => punto(cara, u + l * Math.cos(a), y + l * Math.sin(a), p);
      cuad(punto(cara, u, y, p), q(t - d, s), q(t, r), q(t + d, s), 'liso', col);
    }
  };
  const logo = (cara, u, y, p, r) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    disco(cara, u, y, p, r, 0xf4f4f2);
    disco(cara, u, y, p + s * 0.008, r * 0.86, ROJO);
    estrella(cara, u, y, p + s * 0.016, r * 0.8, 0xf4f4f2);
  };
  const pretil = (x0, x1, y0, y1, z0, z1, g, col) => {
    caja(x0, x1, y0, y1, z0, z0 + g, 'liso', col);
    caja(x0, x1, y0, y1, z1 - g, z1, 'liso', col);
    caja(x0, x0 + g, y0, y1, z0 + g, z1 - g, 'liso', col);
    caja(x1 - g, x1, y0, y1, z0 + g, z1 - g, 'liso', col);
  };

  // ================= CANOPY =================
  const cx0 = 0.3, cx1 = 30.0, cz0 = 0.15, cz1 = 4.3, cy0 = 4.6, cy1 = 5.72;
  caja(cx0, cx1, cy0, cy1 - 0.17, cz0, cz1, 'liso', ROJO);
  caja(cx0 - 0.05, cx1 + 0.05, cy1 - 0.17, cy1, cz0 - 0.05, cz1 + 0.05, 'liso', NEGRO);
  techo(cx0 + 0.15, cx1 - 0.15, cz0 + 0.15, cz1 - 0.15, cy1 + 0.01, 'metal', 0x77797a);
  // end faces: black with a red strip at the bottom
  caja(cx1, cx1 + 0.05, cy0 + 0.28, cy1 - 0.17, cz0 - 0.05, cz1, 'liso', NEGRO);
  caja(cx0 - 0.05, cx0, cy0 + 0.28, cy1 - 0.17, cz0 - 0.05, cz1, 'liso', NEGRO);
  // fascia panel joints
  for (let i = 1; i < 10; i++) {
    const x = cx0 + i * (cx1 - cx0) / 10;
    if (x < 23.4) pano('frente', x - 0.012, x + 0.012, cy0, cy1 - 0.17, cz0 - 0.01, 'liso', ROJO2);
  }
  // soffit
  const sof = (x0, x1, z0, z1, y, col) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);
  sof(cx0, cx1, cz0, cz1, cy0 - 0.005, PLAF);
  for (let i = 1; i < 30; i++) {
    const x = cx0 + i * (cx1 - cx0) / 30;
    sof(x - 0.015, x + 0.015, cz0 + 0.05, cz1 - 0.05, cy0 - 0.015, 0xb3b0a7);
  }
  for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) {
    const x = 2.3 + i * 3.6, z = 1.0 + j * 2.2;
    sof(x - 0.3, x + 0.3, z - 0.22, z + 0.22, cy0 - 0.025, 0xa9a9a4);
    sof(x - 0.23, x + 0.23, z - 0.16, z + 0.16, cy0 - 0.035, 0xf7f6ee);
  }

  // raised TEXACO letters
  const LZ = 0.03, LB = cz0, LY = 4.78, LH = 0.6, LW = 0.74, G = 0.17, LC = 0xf3f3f1;
  const barra = (x0, x1, y0, y1) => caja(x0, x1, y0, y1, LZ, LB, 'liso', LC);
  const diag = (xa, ya, xb, yb, w) => {
    const h = w / 2;
    cuad([xa - h, ya, LZ], [xa + h, ya, LZ], [xb + h, yb, LZ], [xb - h, yb, LZ], 'liso', LC);
    cuad([xa - h, ya, LZ], [xb - h, yb, LZ], [xb - h, yb, LB], [xa - h, ya, LB], 'liso', 0xb9b9b6);
    cuad([xa + h, ya, LZ], [xb + h, yb, LZ], [xb + h, yb, LB], [xa + h, ya, LB], 'liso', 0xb9b9b6);
  };
  const arco = (x0, g0, g1) => {
    const n = 14, mx = x0 + LW / 2, my = LY + LH / 2, ra = LW / 2, rb = LH / 2;
    for (let i = 0; i < n; i++) {
      const a = (g0 + (g1 - g0) * i / n) * Math.PI / 180, b = (g0 + (g1 - g0) * (i + 1) / n) * Math.PI / 180;
      const o = (t, z) => [mx + ra * Math.cos(t), my + rb * Math.sin(t), z];
      const q = (t, z) => [mx + (ra - G) * Math.cos(t), my + (rb - G * 0.9) * Math.sin(t), z];
      cuad(o(a, LZ), o(b, LZ), q(b, LZ), q(a, LZ), 'liso', LC);
      cuad(o(a, LZ), o(b, LZ), o(b, LB), o(a, LB), 'liso', 0xb9b9b6);
      cuad(q(a, LZ), q(b, LZ), q(b, LB), q(a, LB), 'liso', 0xb9b9b6);
    }
  };
  let L = 24.0; const paso = 0.92;
  barra(L, L + LW, LY + LH - G, LY + LH); barra(L + LW / 2 - G / 2, L + LW / 2 + G / 2, LY, LY + LH - G); L += paso;
  barra(L, L + G, LY, LY + LH);
  barra(L + G, L + LW - 0.05, LY, LY + 0.14);
  barra(L + G, L + LW - 0.12, LY + 0.23, LY + 0.37);
  barra(L + G, L + LW - 0.05, LY + LH - 0.14, LY + LH); L += paso;
  diag(L + 0.1, LY, L + LW - 0.1, LY + LH, 0.2); diag(L + LW - 0.1, LY, L + 0.1, LY + LH, 0.2); L += paso;
  diag(L + 0.09, LY, L + LW / 2, LY + LH, 0.18); diag(L + LW - 0.09, LY, L + LW / 2, LY + LH, 0.18);
  barra(L + 0.2, L + LW - 0.2, LY + 0.12, LY + 0.24); L += paso;
  arco(L, 42, 318); L += paso;
  arco(L, 0, 360);

  // hanging anniversary banner
  aviso('frente', 17.2, 21.4, 3.82, 4.6, 0.75, '120 DEJANDO HUELLA', {fondo: 0xe6e3de, tinta: ROJO});
  pano('fondo', 17.2, 21.4, 3.82, 4.6, 0.77, 'liso', 0xe6e3de);

  // ================= COLUMNS AND PUMP ISLANDS =================
  const islas = [[6.2, '6', '5'], [15.0, '4', '3'], [23.8, '2', '1']];
  for (const [x, n1, n2] of islas) {
    caja(x - 0.75, x + 0.75, 0, 0.17, 0.45, 4.1, 'concreto', 0x4b5153);
    columna(x, 3.1, 0.24, 0.1, cy0, 'metal', 0xa3a5a3);
    // round lane numbers on the column
    caja(x - 0.62, x + 0.62, 3.42, 3.48, 3.07, 3.13, 'metal', OSC);
    for (const s of [-1, 1]) {
      caja(x + s * 0.45 - 0.17, x + s * 0.45 + 0.17, 3.28, 3.62, 2.98, 3.07, 'liso', ROJO2);
      aviso('frente', x + s * 0.45 - 0.13, x + s * 0.45 + 0.13, 3.32, 3.58, 2.965, s < 0 ? n1 : n2, {fondo: ROJO2, tinta: 0xffffff});
    }
    // cabinet around the column foot
    caja(x - 0.42, x + 0.42, 0.17, 1.35, 2.75, 3.6, 'liso', 0xd8d8d5);
    pano('izq', 2.8, 3.55, 0.25, 0.6, x - 0.43, 'liso', ROJO);
    pano('der', 2.8, 3.55, 0.25, 0.6, x + 0.43, 'liso', ROJO);
    // dispenser
    caja(x - 0.36, x + 0.36, 0.17, 0.75, 1.55, 2.6, 'liso', ROJO);
    caja(x - 0.33, x + 0.33, 0.75, 2.1, 1.55, 2.6, 'liso', 0x33373a);
    for (const s of [-1, 1]) {
      const c = s < 0 ? 'izq' : 'der', p = x + s * 0.34;
      pano(c, 1.75, 2.4, 1.55, 1.95, p, 'vidrio', 0x4c5a60);
      pano(c, 1.7, 2.45, 1.32, 1.48, p, 'liso', 0xe4e4e0);
      for (let k = 0; k < 4; k++) {
        const z = 1.68 + k * 0.22;
        caja(x + s * 0.39 - 0.06, x + s * 0.39 + 0.06, 0.95, 1.25, z, z + 0.09, 'liso', k % 2 ? 0x1b1b1d : ROJO);
        pano(c, z + 0.03, z + 0.06, 0.4, 0.96, x + s * 0.38, 'liso', 0x111113);
      }
    }
    // white pylon and illuminated header
    caja(x - 0.17, x + 0.17, 0.17, 2.6, 1.15, 1.5, 'metal', 0xd2d4d3);
    caja(x - 0.12, x + 0.12, 2.1, 2.6, 2.3, 2.5, 'metal', 0xd2d4d3);
    const h0 = 2.5, h1 = 3.18;
    caja(x - 0.42, x + 0.42, h0, h1, 1.0, 2.75, 'liso', ROJO);
    sof(x - 0.42, x + 0.42, 1.0, 2.75, h0 - 0.005, 0xe5e5e2);
    pano('frente', x - 0.42, x + 0.42, h0, h0 + 0.2, 0.99, 'liso', 0xeeeeeb);
    aviso('frente', x - 0.2, x + 0.2, h0 + 0.24, h1 - 0.06, 0.985, n1, {fondo: ROJO, tinta: 0xffffff});
    pano('fondo', x - 0.42, x + 0.42, h0, h0 + 0.2, 2.76, 'liso', 0xeeeeeb);
    for (const s of [-1, 1]) {
      const c = s < 0 ? 'izq' : 'der', p = x + s * 0.43;
      const u = s < 0 ? 2.42 : 1.33;
      logo(c, u, h0 + 0.35, p, 0.23);
      const a = s < 0 ? 1.1 : 1.64;
      aviso(c, a, a + 1.0, h0 + 0.18, h0 + 0.52, p, 'TECHRON', {fondo: ROJO, tinta: 0xffffff});
    }
    // oil display shelf
    caja(x - 0.4, x + 0.4, 0.17, 1.75, 0.68, 1.08, 'liso', ROJO);
    rejilla(x - 0.35, x + 0.35, 0.35, 1.55, 4, 4, (a, b, c, d, i, j) => {
      pano('frente', a, b, c, d, 0.665, 'liso', [0x23262b, 0xd9d9d4, 0x2c4d9a, 0xb01c25][(i + j * 2) % 4]);
    }, {margenX: 0.02, margenY: 0.05});
    pano('frente', x - 0.36, x + 0.36, 1.58, 1.72, 0.665, 'liso', 0xf0f0ee);
    // price board
    caja(x - 0.32, x + 0.32, 0.17, 1.15, 0.5, 0.57, 'liso', 0x25272b);
    pano('frente', x - 0.27, x + 0.27, 0.88, 1.08, 0.485, 'liso', ROJO);
    pano('frente', x - 0.27, x + 0.27, 0.56, 0.82, 0.485, 'liso', 0x2c6fc4);
    pano('frente', x - 0.27, x + 0.27, 0.26, 0.5, 0.485, 'liso', 0xd98b2e);
    // bollards
    for (const s of [-1, 1]) for (const z of [0.6, 3.92])
      columna(x + s * 0.62, z, 0.075, 0, 1.05, 'liso', 0xeeeeea);
    for (const s of [-1, 1]) for (const z of [0.6, 3.92])
      techo(x + s * 0.62 - 0.055, x + s * 0.62 + 0.055, z - 0.055, z + 0.055, 1.05, 'liso', 0xeeeeea);
  }

  // ================= STAR MART (left, one storey) =================
  const F = 5.0, B = 7.5;
  caja(0.1, 7.7, 0, 3.75, F, B, 'liso', 0xc9cac7);
  caja(0.05, 6.1, 2.75, 3.75, F - 0.18, F, 'liso', ROJO);
  caja(0.05, 6.1, 2.42, 2.75, F - 0.14, F, 'liso', 0xd5d6d4);
  caja(6.1, 7.7, 3.05, 3.75, F - 0.14, F, 'liso', ROJO);
  caja(6.1, 7.7, 2.42, 3.05, F - 0.14, F, 'liso', 0xdedfdd);
  techo(0.25, 7.6, F + 0.1, B - 0.1, 3.765, 'concreto', CONC);
  ventana('frente', 0.35, 3.25, 0.35, 2.4, F, {vidrio: VID, marco: MARCO, nx: 3});
  // entrance portal
  caja(3.4, 3.6, 0, 2.7, F - 0.4, F, 'liso', 0xd0d1cf);
  caja(5.7, 5.9, 0, 2.7, F - 0.4, F, 'liso', 0xd0d1cf);
  caja(3.4, 5.9, 2.2, 2.7, F - 0.4, F, 'liso', 0xc3c4c1);
  sof(3.6, 5.7, F - 0.4, F, 2.195, 0xaaaaa6);
  caja(3.3, 6.0, 2.7, 3.85, F - 0.45, F, 'liso', ROJO2);
  sof(3.3, 6.0, F - 0.45, F, 2.695, ROJO2);
  aviso('frente', 3.5, 5.35, 3.0, 3.6, F - 0.47, 'STAR MART', {fondo: ROJO2, tinta: 0xffffff});
  logo('frente', 5.65, 3.3, F - 0.47, 0.22);
  for (let i = 0; i < 4; i++) disco('frente', 3.95 + i * 0.45, 2.45, F - 0.415, 0.11, 0xf1eedd);
  ventana('frente', 3.65, 5.65, 0.05, 2.15, F, {vidrio: VID, marco: 0xd5d6d4, nx: 3});
  // burger shop sign and window
  ventana('frente', 6.05, 6.65, 0.35, 2.3, F, {vidrio: VID, marco: MARCO});
  caja(6.75, 7.6, 1.55, 2.35, F - 0.07, F, 'liso', 0xe2761f);
  aviso('frente', 6.8, 7.55, 1.78, 2.12, F - 0.085, 'BURGER', {fondo: 0x2a2320, tinta: 0xf5b52a});
  ventana('izq', 5.4, 7.1, 0.5, 2.2, 0.1, {vidrio: VID, marco: MARCO, nx: 2});
  pano('izq', F, B, 2.75, 3.75, 0.085, 'liso', ROJO);
  caja(1.4, 2.4, 3.75, 4.35, 6.0, 6.9, 'metal', 0xa7a9a7);
  caja(6.6, 6.85, 3.75, 4.6, 6.7, 6.95, 'metal', 0x8f918f);

  // ================= STONE BUILDING (two storeys) =================
  const S = 4.75, sx0 = 7.7, sx1 = 15.0, sh = 5.95;
  caja(sx0, sx1, 0, sh, S, B, 'ladrillo', PIEDRA);
  techo(sx0 + 0.15, sx1 - 0.15, S + 0.15, B - 0.15, sh + 0.02, 'concreto', CONC);
  pretil(sx0 - 0.05, sx1 + 0.05, sh, 6.62, S - 0.06, B + 0.05, 0.18, ROJO);
  pretil(sx0 - 0.07, sx1 + 0.07, 6.62, 6.68, S - 0.08, B + 0.07, 0.22, 0x8b1a22);
  caja(9.2, 10.4, sh, 6.8, 6.0, 7.0, 'metal', 0xa7a9a7);
  // ground floor glazing between stone piers
  ventana('frente', 8.0, 8.45, 0.9, 2.45, S, {vidrio: VID, marco: MARCO});
  ventana('frente', 8.95, 10.65, 0.3, 2.6, S, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 10.68, 11.48, 0.03, 2.6, S, {vidrio: 0x3a464b, marco: 0xd7d8d6, grosor: 0.09});
  caja(11.32, 11.36, 0.95, 1.35, S - 0.1, S, 'metal', 0xdadada);
  ventana('frente', 11.5, 13.0, 0.3, 2.6, S, {vidrio: VID, marco: MARCO, nx: 2});
  aviso('frente', 11.75, 12.75, 0.42, 0.75, S - 0.075, 'CAMBIO DE ACEITE', {fondo: AMAR, tinta: 0x1a1a1a});
  caja(8.6, 8.9, 0, 2.95, S - 0.12, S, 'ladrillo', PIEDRA);
  caja(13.05, 13.45, 0, 2.95, S - 0.12, S, 'ladrillo', PIEDRA);
  caja(8.6, 13.45, 2.68, 2.95, S - 0.12, S, 'ladrillo', 0x92968f);
  sof(8.9, 13.05, S - 0.12, S, 2.675, 0x7d807d);
  ventana('frente', 13.6, 14.2, 0.3, 2.45, S, {vidrio: VID, marco: MARCO});
  // upper floor
  ventana('frente', 8.95, 12.45, 3.75, 5.0, S, {vidrio: 0x20282d, marco: 0x4a4d4f, nx: 4});
  ventana('frente', 13.55, 14.25, 3.95, 4.95, S, {vidrio: 0x20282d, marco: 0x4a4d4f});
  // wall posters
  caja(12.0, 12.65, 3.0, 3.6, S - 0.05, S, 'liso', 0x26231c);
  aviso('frente', 12.05, 12.6, 3.32, 3.52, S - 0.065, 'SERVICIOS', {fondo: 0x26231c, tinta: AMAR});
  caja(12.8, 13.35, 3.22, 3.56, S - 0.05, S, 'liso', 0x2a5fa0);
  caja(13.38, 13.95, 3.22, 3.56, S - 0.05, S, 'liso', 0xc9472f);
  caja(12.8, 13.95, 3.04, 3.18, S - 0.05, S, 'liso', 0xe6e3da);
  // sides and back
  ventana('der', 5.3, 6.1, 3.95, 4.95, sx1, {vidrio: 0x20282d, marco: 0x4a4d4f});
  ventana('der', 6.5, 7.1, 3.95, 4.95, sx1, {vidrio: 0x20282d, marco: 0x4a4d4f});
  ventana('izq', 5.6, 6.7, 4.4, 5.3, sx0, {vidrio: 0x20282d, marco: 0x4a4d4f, nx: 2});
  rejilla(8.3, 14.4, 3.9, 5.0, 3, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, B, {vidrio: 0x20282d, marco: 0x4a4d4f, nx: 2}), {margenX: 0.4, margenY: 0});

  // ================= LOW ANNEX WITH RED BAND =================
  const N = 5.4, nx1 = 21.8;
  caja(sx1, nx1, 0, 3.0, N, B, 'liso', 0x9c9f9e);
  caja(sx1, nx1, 2.2, 3.05, N - 0.1, N, 'liso', ROJO);
  techo(sx1 + 0.05, nx1 - 0.05, N + 0.05, B - 0.05, 3.012, 'concreto', CONC);
  for (let i = 0; i < 9; i++)
    pano('frente', 16.4, 20.2, 0.12 + i * 0.13, 0.15 + i * 0.13, N - 0.01, 'liso', 0x74787a);
  ventana('frente', 15.3, 16.1, 0.05, 2.1, N, {vidrio: 0x30383c, marco: 0x55585a});
  ventana('frente', 16.5, 17.6, 1.45, 2.05, N, {vidrio: VID, marco: 0xd5d6d4, nx: 3});
  ventana('frente', 17.9, 18.7, 1.45, 2.05, N, {vidrio: VID, marco: 0xd5d6d4, nx: 2});
  ventana('frente', 19.0, 20.1, 1.45, 2.05, N, {vidrio: VID, marco: 0xd5d6d4, nx: 3});
  caja(20.25, 20.42, 0, 3.0, N - 0.12, N, 'liso', 0xb5b7b5);
  caja(20.6, 21.5, 0, 2.1, N - 0.05, N, 'metal', 0x2b2e31);
  for (let i = 0; i < 6; i++)
    pano('frente', 20.68 + i * 0.14, 20.71 + i * 0.14, 0.1, 2.0, N - 0.06, 'metal', 0x5a5e61);
  aviso('frente', 16.4, 20.0, 2.32, 2.95, N - 0.12, 'ALINEACION ROBOTICA', {fondo: 0xe9e6e4, tinta: ROJO});
  rejilla(15.4, 21.4, 1.5, 2.1, 3, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, B, {vidrio: VID, marco: MARCO}), {margenX: 0.5, margenY: 0});

  // ================= GOODYEAR SERVICE CENTRE (right) =================
  const gx0 = 21.8, gx1 = 31.0, gt = 3.95, gs = 25.0;
  caja(gx0, gx1, 3.05, gt, 4.75, B, 'liso', BLANCO);
  sof(gx0, gx1, 4.75, B, 3.045, 0x55585b);
  caja(gx0 - 0.05, gx1 + 0.04, 3.05, 3.6, 4.65, 4.75, 'liso', AZUL);
  caja(gx0 - 0.05, gx1 + 0.04, 3.6, gt + 0.05, 4.62, 4.75, 'liso', 0xf0f0ee);
  techo(gx0 + 0.1, gx1 - 0.1, 4.85, B - 0.1, gt + 0.012, 'metal', 0xb4b6b5);
  aviso('frente', 22.0, 23.6, 3.16, 3.48, 4.635, 'TEXACO 10', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 28.4, 30.4, 3.12, 3.53, 4.635, 'GOODYEAR', {fondo: AZUL, tinta: AMAR});
  // battery shop
  caja(gx0, gs, 0, 3.05, 5.3, B, 'liso', 0x3a3f47);
  caja(22.4, 24.9, 2.45, 3.02, 5.18, 5.3, 'liso', 0x17224f);
  aviso('frente', 22.5, 24.8, 2.52, 2.96, 5.165, 'GOODYEAR', {fondo: 0x17224f, tinta: AMAR});
  caja(22.4, 24.9, 2.0, 2.42, 5.18, 5.3, 'liso', AMAR);
  aviso('frente', 22.45, 24.85, 2.03, 2.39, 5.165, 'BATERIAS MAC', {fondo: AMAR, tinta: 0x17181c});
  ventana('frente', 23.6, 24.85, 0.05, 1.95, 5.3, {vidrio: VID, marco: MARCO, nx: 2});
  // tyre display
  caja(21.95, 23.45, 0, 1.9, 5.0, 5.3, 'liso', 0x1c2a63);
  aviso('frente', 22.0, 23.4, 1.62, 1.87, 4.985, 'GOODYEAR', {fondo: 0xd7d9e0, tinta: AZUL});
  for (let j = 0; j < 3; j++) {
    pano('frente', 22.02, 23.38, 0.15 + j * 0.48, 0.54 + j * 0.48, 4.988, 'liso', 0x131416);
    for (let i = 0; i < 6; i++)
      pano('frente', 22.08 + i * 0.22, 22.22 + i * 0.22, 0.28 + j * 0.48, 0.42 + j * 0.48, 4.978, 'liso', 0xd9dad8);
  }
  // open service bays
  caja(gs, gx1, 0, 3.05, 7.3, B, 'liso', 0x3b3f43);
  caja(gx1 - 0.18, gx1, 0, 3.05, 4.8, 7.3, 'liso', AZUL);
  caja(gs, gx1 - 0.18, 0, 0.04, 4.8, 7.3, 'concreto', 0x74736e);
  for (const x of [gs + 0.02, 26.95, 28.9]) {
    caja(x, x + 0.18, 0, 3.05, 4.85, 5.05, 'metal', 0x9b9d9b);
    caja(x - 0.01, x + 0.19, 0, 0.9, 4.83, 5.06, 'liso', AMAR);
  }
  const bahias = [[25.2, 26.95, 'ALINEACION'], [27.13, 28.9, 'BALANCEO'], [29.08, 30.82, 'LLANTAS']];
  for (const [a, b, t] of bahias) {
    caja(a, b, 2.62, 3.05, 5.0, 5.12, 'liso', 0x23262b);
    aviso('frente', a + 0.3, b - 0.3, 2.68, 2.98, 4.985, t, {fondo: 0x23262b, tinta: AMAR});
    // tyre racks along the rear wall
    for (let j = 0; j < 2; j++) {
      const y = 1.45 + j * 0.55;
      caja(a, b, y, y + 0.05, 6.9, 7.3, 'metal', 0x6e7275);
      const n = 7, w = (b - a) / n;
      for (let i = 0; i < n; i++) {
        caja(a + i * w + 0.03, a + (i + 1) * w - 0.03, y + 0.05, y + 0.45, 6.95, 7.3, 'liso', 0x141517);
        pano('frente', a + i * w + 0.07, a + (i + 1) * w - 0.07, y + 0.17, y + 0.31, 6.94, 'liso', 0xd4d5d2);
      }
    }
    ventana('frente', a + 0.2, b - 0.2, 0.15, 1.3, 7.3, {vidrio: 0x3c484c, marco: MARCO, nx: 2});
  }
  // alignment ramps
  for (const x of [27.35, 28.15])
    cuad([x, 0.05, 5.2], [x + 0.45, 0.05, 5.2], [x + 0.45, 0.85, 6.3], [x, 0.85, 6.3], 'metal', 0xc9ced1);
  caja(27.3, 28.65, 0.04, 0.85, 6.3, 6.6, 'metal', 0x4a5563);
  // Goodyear mural on the right end wall
  cuad([gx1 + 0.015, 0.7, 5.0], [gx1 + 0.015, 1.3, 5.0], [gx1 + 0.015, 2.5, 7.2], [gx1 + 0.015, 1.7, 7.2], 'liso', AMAR);
  aviso('der', 5.1, 7.2, 2.55, 2.95, gx1 + 0.015, 'GOODYEAR', {fondo: AZUL, tinta: AMAR});
  pano('der', 7.3, B, 0, 3.05, gx1 + 0.01, 'liso', AZUL);
  rejilla(22.2, 30.6, 1.9, 2.6, 4, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, B, {vidrio: VID, marco: MARCO, nx: 2}), {margenX: 0.5, margenY: 0});
}
