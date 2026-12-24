export const medidas = { ancho: 27.7, fondo: 29.0, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 27.7, F = 29.0;
  const X0 = 0.7, X1 = 8.9, X2 = 18.8, X3 = 27.0;
  const Z0 = 0, Z1 = 8.2, Z2 = 20.1, Z3 = 28.3;
  const H = 6.42;
  const BLANCO = 0xeeeef0, MOLDURA = 0xe2e2e4, MARCO = 0x6b3526, OSCURO = 0x43261a;
  const MADERA = 0x8f4b28, VIDRIO = 0x39424a, CLARO = 0xc3ccd3;
  const PIEDRA = 0x8f8778, CREMA = 0xc2b08c, TERRA = 0x9c5a44;

  // ---------- helpers on wall planes ----------
  const P = (cara, a, y, p, o) =>
    cara === 'frente' ? [a, y, p - o] :
    cara === 'fondo' ? [a, y, p + o] :
    cara === 'izq' ? [p - o, y, a] : [p + o, y, a];
  const B = (cara, a0, a1, y0, y1, p, o0, o1, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - o1, p - o0, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p + o0, p + o1, mat, col);
    else if (cara === 'izq') caja(p - o1, p - o0, y0, y1, a0, a1, mat, col);
    else caja(p + o0, p + o1, y0, y1, a0, a1, mat, col);
  };
  const plano = (cara, p, o) => (cara === 'frente' || cara === 'izq') ? p - o : p + o;

  // arched window or door
  function arco(cara, c, w, y0, y1, p, puerta) {
    const r = w / 2, sp = y1 - r, n = 8, g = 0.1;
    const o = puerta ? 0.1 : 0.03, of = o + 0.06;
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = Math.PI * (1 - i / n);
      pts.push([Math.cos(t), Math.sin(t)]);
    }
    for (let i = 0; i < n; i++) {
      const u = pts[i], v = pts[i + 1];
      cuad(P(cara, c + u[0] * r, y0, p, o), P(cara, c + v[0] * r, y0, p, o),
           P(cara, c + v[0] * r, sp + v[1] * r, p, o), P(cara, c + u[0] * r, sp + u[1] * r, p, o),
           puerta ? 'liso' : 'vidrio', puerta ? 0x3b2219 : VIDRIO);
      const q = r - g;
      cuad(P(cara, c + u[0] * r, sp + u[1] * r, p, of), P(cara, c + v[0] * r, sp + v[1] * r, p, of),
           P(cara, c + v[0] * q, sp + v[1] * q, p, of), P(cara, c + u[0] * q, sp + u[1] * q, p, of), 'liso', MARCO);
      cuad(P(cara, c + u[0] * r, sp + u[1] * r, p, 0), P(cara, c + v[0] * r, sp + v[1] * r, p, 0),
           P(cara, c + v[0] * r, sp + v[1] * r, p, of), P(cara, c + u[0] * r, sp + u[1] * r, p, of), 'liso', MARCO);
    }
    B(cara, c - r, c - r + g, y0, sp, p, 0, of, 'liso', MARCO);
    B(cara, c + r - g, c + r, y0, sp, p, 0, of, 'liso', MARCO);
    B(cara, c - r, c + r, y0, y0 + g, p, 0, of, 'liso', MARCO);
    if (puerta) {
      B(cara, c - 0.03, c + 0.03, y0, y1 - g, p, 0, o + 0.03, 'liso', MARCO);
      B(cara, c - r + g, c + r - g, sp - 0.04, sp + 0.04, p, 0, o + 0.03, 'liso', MARCO);
      return;
    }
    for (let k = -1; k <= 1; k++) {
      const a = k * r * 0.48, m = k === 0 ? 0.04 : 0.018;
      B(cara, c + a - m, c + a + m, y0 + g, sp + Math.sqrt(r * r - a * a) - 0.06, p, 0, o + 0.03, 'liso', MARCO);
    }
    for (let k = 1; k <= 3; k++) {
      const y = y0 + (sp - y0) * k / 3;
      B(cara, c - r + g, c + r - g, y - 0.02, y + 0.02, p, 0, o + 0.025, 'liso', MARCO);
    }
  }

  function alta(cara, c, w, p) {
    ventana(cara, c - w / 2, c + w / 2, 4.05, 5.55, p,
      { vidrio: VIDRIO, marco: MARCO, grosor: 0.09, saliente: 0.06, nx: 4, ny: 4 });
  }

  // stone base course and moulding of a white section
  const tonos = [0x8f8778, 0xa0988a, 0x7c7568, 0x968a74, 0x88857d];
  function zocalo(cara, a0, a1, p) {
    B(cara, a0, a1, 0, 0.6, p, 0, 0.05, 'concreto', PIEDRA);
    const n = Math.round((a1 - a0) / 0.55), s = (a1 - a0) / n;
    for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) {
      const d = j ? 0.03 : 0.09;
      pano(cara, a0 + i * s + 0.02, a0 + (i + 1) * s - d, 0.03 + j * 0.29, 0.29 + j * 0.29,
        plano(cara, p, 0.065), 'concreto', tonos[(i * 3 + j * 2 + (i % 4)) % 5]);
    }
    B(cara, a0, a1, 2.98, 3.08, p, 0, 0.04, 'liso', MOLDURA);
  }

  function columna(cara, c, p, w, y1) {
    const h = w / 2;
    B(cara, c - h, c + h, 0.1, y1, p, -w - 0.05, -0.05, 'liso', 0xe6e3da);
    B(cara, c - h - 0.05, c + h + 0.05, 0.1, 0.38, p, -w - 0.1, 0, 'concreto', 0xc9c3b4);
    B(cara, c - h - 0.05, c + h + 0.05, y1 - 0.16, y1, p, -w - 0.1, 0, 'liso', 0xe6e3da);
  }

  // glazed timber gallery on the wall plane
  function galeria(cara, a0, a1, n, p) {
    const s = (a1 - a0) / n;
    const np = Math.round((a1 - a0) / 0.3), sp = (a1 - a0) / np;
    const cols = [0x8f4b28, 0x9a5430, 0x844323, 0x95502c];
    for (let i = 0; i < np; i++)
      pano(cara, a0 + i * sp + 0.012, a0 + (i + 1) * sp - 0.012, 2.9, 4.02, plano(cara, p, 0.02), 'liso', cols[(i * 7 + (i % 3)) % 4]);
    B(cara, a0, a1, 2.66, 2.9, p, 0, 0.1, 'liso', OSCURO);
    B(cara, a0, a1, 4.0, 4.12, p, 0, 0.1, 'liso', MADERA);
    B(cara, a0, a1, 5.78, 6.1, p, 0, 0.07, 'liso', OSCURO);
    for (let i = 0; i <= n; i++) {
      const c = Math.min(a1 - 0.09, Math.max(a0 + 0.09, a0 + i * s));
      B(cara, c - 0.09, c + 0.09, 2.9, 5.8, p, 0, 0.09, 'liso', 0x6e3a22);
    }
    for (let i = 0; i < n; i++) {
      const b0 = a0 + i * s + (i === 0 ? 0.19 : 0.1), b1 = a0 + (i + 1) * s - (i === n - 1 ? 0.19 : 0.1);
      ventana(cara, b0, b1, 4.12, 5.78, p,
        { vidrio: CLARO, marco: 0x7a4527, grosor: 0.07, saliente: 0.07, nx: 6, ny: 4 });
      const q = (b1 - b0) / 6;
      for (let k = 0; k < 6; k++) {
        if ((k + i) % 2) continue;
        const azul = k % 4 === (i % 2);
        const y = azul ? 5.42 : 4.98;
        B(cara, b0 + k * q + 0.1, b0 + (k + 1) * q - 0.1, y, y + 0.22, p, 0, 0.055, 'liso', azul ? 0x5068b4 : 0xc98a45);
      }
    }
  }

  // ---------- massing ----------
  caja(X0, X1, 0, H, Z0, Z1, 'liso', BLANCO);
  caja(X2, X3, 0, H, Z0, Z1, 'liso', BLANCO);
  caja(X0, X1, 0, H, Z2, Z3, 'liso', BLANCO);
  caja(X2, X3, 0, H, Z2, Z3, 'liso', BLANCO);
  caja(X1, X2, 0, H, Z2, Z3, 'liso', BLANCO);
  // front wing centre: porch below, gallery above
  caja(X1, X2, 0, H, 2.4, Z1, 'liso', BLANCO);
  caja(X1, X2, 2.68, H, 0, 2.4, 'liso', 0x6e3a22);
  caja(X1, X2, 0, 0.12, 0, 2.4, 'liso', TERRA);
  // left wing centre: open balcony over porch
  caja(2.9, X1, 0, H, Z1, Z2, 'liso', BLANCO);
  caja(X0, 2.9, 2.74, 3.0, Z1, Z2, 'liso', OSCURO);
  caja(X0, 2.9, 6.0, H, Z1, Z2, 'liso', OSCURO);
  caja(X0, 2.9, 0, 0.12, Z1, Z2, 'liso', TERRA);
  // right wing centre: porch below, gallery above
  caja(X2, 24.8, 0, H, Z1, Z2, 'liso', BLANCO);
  caja(24.8, X3, 2.68, H, Z1, Z2, 'liso', 0x6e3a22);
  caja(24.8, X3, 0, 0.12, Z1, Z2, 'liso', TERRA);
  // courtyard paving
  caja(X1, X2, 0, 0.06, Z1, Z2, 'concreto', 0x9a9284);

  // ---------- front ----------
  zocalo('frente', X0, X1, Z0);
  zocalo('frente', X2, X3, Z0);
  for (const d of [2.1, 4.1, 6.15]) alta('frente', X0 + d, 1.12, Z0);
  for (const d of [2.1, 4.4, 6.6]) alta('frente', X2 + d, 1.12, Z0);
  arco('frente', X0 + 2.1, 1.25, 0.75, 2.55, Z0, false);
  arco('frente', X0 + 6.15, 1.25, 0.75, 2.55, Z0, false);
  arco('frente', X2 + 2.1, 1.25, 0.75, 2.55, Z0, false);
  arco('frente', X2 + 6.6, 1.25, 0.75, 2.55, Z0, false);
  galeria('frente', X1, X2, 4, Z0);
  const sb = (X2 - X1) / 4;
  for (let i = 1; i < 4; i++) columna('frente', X1 + i * sb, Z0, 0.28, 2.68);
  // porch back wall with exposed cream stone
  B('frente', X1, X2, 0.12, 2.68, 2.4, 0, 0.04, 'concreto', CREMA);
  const cremas = [0xc9b893, 0xb5a27c, 0xd2c4a4, 0xbca983];
  rejilla(X1, X2, 0.14, 2.66, 14, 6, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0 + 0.02, a1 - 0.03, y0 + 0.02, y1 - 0.02, 2.345, 'concreto', cremas[(i * 3 + j * 5 + (i % 3)) % 4]);
  });
  B('frente', X1 + 0.45, X1 + 1.65, 0.12, 2.35, 2.4, 0, 0.1, 'liso', MARCO);
  B('frente', X1 + 0.55, X1 + 1.03, 0.2, 2.25, 2.4, 0.1, 0.13, 'liso', 0x552b1d);
  B('frente', X1 + 1.07, X1 + 1.55, 0.2, 2.25, 2.4, 0.1, 0.13, 'liso', 0x552b1d);
  for (const k of [2, 3])
    ventana('frente', X1 + k * sb + 0.65, X1 + k * sb + 1.8, 0.75, 2.2, 2.34,
      { vidrio: VIDRIO, marco: MARCO, grosor: 0.1, saliente: 0.07, nx: 4, ny: 4 });
  // downpipe
  caja(26.6, 26.7, 0, 6.1, -0.1, 0, 'metal', 0xc8c8ca);

  // ---------- left side ----------
  zocalo('izq', Z0, Z1, X0);
  zocalo('izq', Z2, Z3, X0);
  for (const d of [2.0, 4.3, 6.5]) alta('izq', d, 1.12, X0);
  arco('izq', 2.1, 1.45, 0.75, 2.6, X0, false);
  arco('izq', 6.75, 1.1, 0.05, 2.6, X0, true);
  B('izq', 4.2, 4.75, 1.45, 2.05, X0, 0, 0.04, 'concreto', 0xb9b6ae);
  for (const d of [1.8, 4.1, 6.4]) alta('izq', Z2 + d, 1.12, X0);
  arco('izq', Z2 + 1.9, 1.25, 0.75, 2.55, X0, false);
  arco('izq', Z2 + 6.2, 1.25, 0.75, 2.55, X0, false);
  const lb = (Z2 - Z1) / 5;
  for (let i = 0; i <= 5; i++) {
    const c = Math.min(Z2 - 0.08, Math.max(Z1 + 0.08, Z1 + i * lb));
    B('izq', c - 0.08, c + 0.08, 3.0, 6.0, X0, -0.2, -0.04, 'liso', 0x5a3020);
    if (i > 0 && i < 5) {
      B('izq', c - 0.35, c + 0.35, 5.86, 6.0, X0, -0.18, -0.06, 'liso', 0x5a3020);
      columna('izq', c, X0, 0.4, 2.74);
    }
  }
  baranda('izq', Z1, Z2, 3.0, X0 + 0.12, { alto: 0.95, color: 0x5a3020, cada: 0.2 });
  B('izq', Z1, Z2, 0.12, 2.74, 2.9, 0, 0.04, 'concreto', CREMA);
  for (const k of [0, 2, 4]) {
    const c = Z1 + (k + 0.5) * lb;
    ventana('izq', c - 0.55, c + 0.55, 3.0, 5.3, 2.9,
      { vidrio: VIDRIO, marco: MARCO, grosor: 0.12, saliente: 0.07, nx: 2, ny: 4 });
    ventana('izq', c - 0.6, c + 0.6, k === 2 ? 0.12 : 0.8, 2.3, 2.86,
      { vidrio: VIDRIO, marco: MARCO, grosor: 0.1, saliente: 0.07, nx: 2, ny: 4 });
  }
  for (const k of [1, 3]) { // hanging lanterns
    const c = Z1 + (k + 0.5) * lb;
    caja(1.68, 1.72, 5.5, 6.0, c - 0.02, c + 0.02, 'metal', 0x26211e);
    caja(1.58, 1.82, 5.15, 5.5, c - 0.12, c + 0.12, 'metal', 0x3a332c);
  }

  // ---------- right side ----------
  zocalo('der', Z0, Z1, X3);
  zocalo('der', Z2, Z3, X3);
  for (const b of [Z0, Z2]) {
    for (const d of [1.9, 4.2, 6.5]) alta('der', b + d, 1.12, X3);
    arco('der', b + 1.9, 1.25, 0.75, 2.55, X3, false);
    arco('der', b + 6.4, 1.25, 0.75, 2.55, X3, false);
  }
  galeria('der', Z1, Z2, 5, X3);
  for (let i = 1; i < 5; i++) columna('der', Z1 + i * lb, X3, 0.3, 2.68);
  for (let i = 0; i < 5; i++) {
    const c = Z1 + (i + 0.5) * lb;
    ventana('der', c - 0.85, c + 0.85, 0.12, 2.4, 24.8,
      { vidrio: VIDRIO, marco: MARCO, grosor: 0.1, saliente: 0.07, nx: 3, ny: 3 });
  }

  // ---------- back ----------
  zocalo('fondo', X0, X3, Z3);
  for (let i = 0; i < 9; i++) {
    const c = X0 + 1.9 + i * (X3 - X0 - 3.8) / 8;
    alta('fondo', c, 1.12, Z3);
    if (i === 4) arco('fondo', c, 1.3, 0.05, 2.6, Z3, true);
    else if (i % 2 === 0) arco('fondo', c, 1.25, 0.75, 2.55, Z3, false);
  }

  // ---------- courtyard faces ----------
  const patio = { vidrio: VIDRIO, marco: MARCO, grosor: 0.09, saliente: 0.06, nx: 2, ny: 3 };
  for (let i = 0; i < 3; i++) {
    const cx = X1 + (i + 0.5) * (X2 - X1) / 3, cz = Z1 + (i + 0.5) * (Z2 - Z1) / 3;
    for (const y of [0.9, 4.05]) {
      ventana('fondo', cx - 0.6, cx + 0.6, y, y + 1.5, Z1, patio);
      ventana('frente', cx - 0.6, cx + 0.6, y, y + 1.5, Z2, patio);
      ventana('der', cz - 0.6, cz + 0.6, y, y + 1.5, X1, patio);
      ventana('izq', cz - 0.6, cz + 0.6, y, y + 1.5, X2, patio);
    }
  }

  // ---------- clay tile roof: four hipped wings around the courtyard ----------
  const D = 4.8, YE = 6.02, M = 0.58;
  const lados = [
    { L: W, f: (t, i, y) => [t, y, i - 0.7] },
    { L: W, f: (t, i, y) => [t, y, F - i] },
    { L: F + 0.7, f: (t, i, y) => [i, y, t - 0.7] },
    { L: F + 0.7, f: (t, i, y) => [W - i, y, t - 0.7] }
  ];
  const tejas = [0xa8694c, 0xb57a5a, 0x98593f, 0xbd8a6b, 0xa3725a, 0x8c5540];
  const YR = YE + D * M;
  lados.forEach((l, s) => {
    const L = l.L, f = l.f;
    cuad(f(0, 0, YE), f(L, 0, YE), f(L - D, D, YR), f(D, D, YR), 'liso', 0x7d4a36);
    cuad(f(D, D, YR), f(L - D, D, YR), f(L - 2 * D, 2 * D, YE), f(2 * D, 2 * D, YE), 'liso', 0xa0654a);
    cuad(f(0, 0, YE - 0.05), f(L, 0, YE - 0.05), f(L - 0.7, 0.7, YE + 0.35), f(0.7, 0.7, YE + 0.35), 'liso', 0x4a2c1e);
    // rows of barrel tiles
    const n = Math.floor((L - 0.6) / 0.38), paso = (L - 0.6) / n;
    for (let k = 0; k <= n; k++) {
      const t = 0.3 + k * paso, m = Math.min(D, t, L - t);
      const tramos = m > 2 ? 2 : 1;
      for (let q = 0; q < tramos; q++) {
        const i0 = m * q / tramos, i1 = m * (q + 1) / tramos;
        const y0 = YE + i0 * M, y1 = YE + i1 * M;
        const col = tejas[(k * 5 + q * 3 + s + (k % 4) * (q + 1)) % 6];
        cuad(f(t - 0.14, i0, y0 + 0.01), f(t, i0, y0 + 0.11), f(t, i1, y1 + 0.11), f(t - 0.14, i1, y1 + 0.01), 'liso', col);
        cuad(f(t, i0, y0 + 0.11), f(t + 0.14, i0, y0 + 0.01), f(t + 0.14, i1, y1 + 0.01), f(t, i1, y1 + 0.11), 'liso', col);
      }
    }
  });
  // eave edge boards
  caja(0, W, 5.93, 6.03, -0.7, -0.64, 'liso', 0x8a5540);
  caja(0, W, 5.93, 6.03, F - 0.06, F, 'liso', 0x8a5540);
  caja(0, 0.06, 5.93, 6.03, -0.64, F - 0.06, 'liso', 0x8a5540);
  caja(W - 0.06, W, 5.93, 6.03, -0.64, F - 0.06, 'liso', 0x8a5540);
  // exposed rafter ends
  for (let k = 0; k <= 36; k++) {
    const x = X0 + 0.06 + k * (X3 - X0 - 0.12) / 36;
    caja(x - 0.05, x + 0.05, 5.92, 6.06, -0.6, 0, 'liso', OSCURO);
    if (k % 2 === 0) caja(x - 0.05, x + 0.05, 5.92, 6.06, Z3, Z3 + 0.6, 'liso', OSCURO);
    const z = 0.06 + k * (Z3 - 0.12) / 36;
    caja(0.1, X0, 5.92, 6.06, z - 0.05, z + 0.05, 'liso', OSCURO);
    caja(X3, W - 0.1, 5.92, 6.06, z - 0.05, z + 0.05, 'liso', OSCURO);
  }
  // ridge and hip caps
  function cumbrera(a, b) {
    const dx = b[0] - a[0], dz = b[2] - a[2], l = Math.sqrt(dx * dx + dz * dz);
    const nx = -dz / l * 0.17, nz = dx / l * 0.17;
    for (const s of [-1, 1])
      cuad([a[0] + s * nx, a[1] - 0.02, a[2] + s * nz], [b[0] + s * nx, b[1] - 0.02, b[2] + s * nz],
           [b[0], b[1] + 0.17, b[2]], [a[0], a[1] + 0.17, a[2]], 'liso', 0xb07a5e);
  }
  const r0 = [D, YR, D - 0.7], r1 = [W - D, YR, D - 0.7], r2 = [W - D, YR, F - D], r3 = [D, YR, F - D];
  cumbrera(r0, r1); cumbrera(r1, r2); cumbrera(r2, r3); cumbrera(r3, r0);
  const e = 0.2, ye = YE + e * M;
  cumbrera([e, ye, e - 0.7], r0);
  cumbrera([W - e, ye, e - 0.7], r1);
  cumbrera([W - e, ye, F - e], r2);
  cumbrera([e, ye, F - e], r3);

  // ---------- chimney ----------
  const cx0 = 5.8, cx1 = 6.65, cz0 = 2.4, cz1 = 3.2;
  caja(cx0, cx1, 7.5, 9.08, cz0, cz1, 'liso', BLANCO);
  for (const k of [0, 1]) {
    pano('frente', cx0 + 0.13 + k * 0.34, cx0 + 0.38 + k * 0.34, 8.72, 8.98, cz0 - 0.01, 'liso', 0x2c2826);
    pano('izq', cz0 + 0.12 + k * 0.32, cz0 + 0.36 + k * 0.32, 8.72, 8.98, cx0 - 0.01, 'liso', 0x2c2826);
    pano('der', cz0 + 0.12 + k * 0.32, cz0 + 0.36 + k * 0.32, 8.72, 8.98, cx1 + 0.01, 'liso', 0x2c2826);
  }
  caja(cx0 - 0.12, cx1 + 0.12, 9.08, 9.16, cz0 - 0.12, cz1 + 0.12, 'liso', 0x8a5540);
  const cm = (cz0 + cz1) / 2, ca = cx0 - 0.12, cb = cx1 + 0.12, za = cz0 - 0.12, zb = cz1 + 0.12;
  inclinado(ca, cb, 9.16, za, 9.46, cm, 'liso', 0xa8694c);
  cuad([ca, 9.16, zb], [cb, 9.16, zb], [cb, 9.46, cm], [ca, 9.46, cm], 'liso', 0xa8694c);
  cuad([ca, 9.16, za], [ca, 9.16, zb], [ca, 9.46, cm], [ca, 9.46, cm], 'liso', BLANCO);
  cuad([cb, 9.16, za], [cb, 9.16, zb], [cb, 9.46, cm], [cb, 9.46, cm], 'liso', BLANCO);
}
