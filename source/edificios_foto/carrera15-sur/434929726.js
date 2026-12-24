export const medidas = { ancho: 9.1, fondo: 15.0, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.1, D = 15, H = 7.2, G = 0.35, DIV = 5.0;
  const NEGRO = 0x222327, NEGRO2 = 0x17181b, GRIS = 0x85858a, LADO = 0x8b8b89;
  const BLANCO = 0xc9c9c6, HIERRO = 0x2b2b2e;

  // ---------- main volume, parapets and roof ----------
  caja(0, W, 0, 6.6, G, D, 'concreto', LADO);
  caja(0, 0.2, 6.6, H, G, D, 'concreto', LADO);
  caja(W - 0.2, W, 6.6, H, G, D, 'concreto', LADO);
  caja(0.2, W - 0.2, 6.6, H, D - 0.2, D, 'concreto', LADO);
  techo(0.2, W - 0.2, G, D - 0.2, 6.62, 'concreto', 0x6f6e6b);
  caja(DIV - 0.08, DIV + 0.08, 6.6, 6.95, G, D - 0.2, 'concreto', 0x7b7a77);
  // low translucent roof lights
  for (const [x0, z0] of [[1.5, 4], [1.5, 9], [6.2, 4], [6.2, 9]]) {
    caja(x0, x0 + 1.6, 6.6, 6.85, z0, z0 + 2.2, 'metal', 0x77797a);
    techo(x0 + 0.1, x0 + 1.5, z0 + 0.1, z0 + 2.1, 6.87, 'vidrio', 0x9fb0b5);
  }

  // ---------- front wall with real openings ----------
  const SILL = 3.55, SPR = 4.9, TOP = 5.4, N = 14;
  function arcoY(t) { // t in 0..1 : segmental arch
    const u = 2 * t - 1;
    return SPR + (TOP - SPR) * (1 - u * u);
  }
  function fachada(x0, x1, color, huecos, w0, w1, mold) {
    // ground floor piers
    let x = x0;
    for (const [a, b, h] of huecos) {
      if (a > x) caja(x, a, 0, 2.65, 0, G, 'liso', color);
      if (h < 2.65) caja(a, b, h, 2.65, 0, G, 'liso', color);
      pano('frente', a, b, 0, h, G - 0.01, 'liso', NEGRO2);
      x = b;
    }
    if (x < x1) caja(x, x1, 0, 2.65, 0, G, 'liso', color);
    // band, upper piers, top wall
    caja(x0, x1, 2.65, SILL, 0, G, 'liso', color);
    caja(x0, w0, SILL, TOP, 0, G, 'liso', color);
    caja(w1, x1, SILL, TOP, 0, G, 'liso', color);
    caja(x0, x1, TOP, H, 0, G, 'liso', color);
    pano('frente', w0, w1, SILL, TOP, G - 0.01, 'liso', NEGRO2);
    // arch spandrels, soffit and projecting moulding
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N;
      const a = w0 + (w1 - w0) * t0, b = w0 + (w1 - w0) * t1;
      const ya = arcoY(t0), yb = arcoY(t1);
      cuad([a, ya, 0], [b, yb, 0], [b, TOP, 0], [a, TOP, 0], 'liso', color);
      cuad([a, ya, 0], [b, yb, 0], [b, yb, G], [a, ya, G], 'liso', NEGRO2);
      const e = 0.14, p = -0.07;
      cuad([a, ya, p], [b, yb, p], [b, yb + e, p], [a, ya + e, p], 'liso', mold);
      cuad([a, ya + e, p], [b, yb + e, p], [b, yb + e, 0], [a, ya + e, 0], 'liso', mold);
      cuad([a, ya, p], [b, yb, p], [b, yb, 0], [a, ya, 0], 'liso', mold);
    }
    caja(w0 - 0.14, w0, SPR - 0.12, SPR + 0.14, -0.07, 0, 'liso', mold);
    caja(w1, w1 + 0.14, SPR - 0.12, SPR + 0.14, -0.07, 0, 'liso', mold);
    // sill
    caja(w0 - 0.06, w1 + 0.06, SILL - 0.08, SILL, -0.07, 0, 'liso', mold);
  }
  fachada(0, DIV, NEGRO, [[0.2, 0.85, 2.3], [1.0, 4.6, 2.65]], 0.95, 4.35, NEGRO2);
  fachada(DIV, W, GRIS, [[5.25, 8.2, 2.65]], 5.55, 8.45, 0x1d1e21);
  // coping and dark plinth
  caja(0, W, H, H + 0.06, -0.06, G + 0.03, 'liso', 0x303136);
  caja(8.55, 9.0, 0, 0.75, -0.02, 0, 'liso', 0x292a2d);

  // ---------- upper windows ----------
  ventana('frente', 0.98, 4.32, SILL + 0.02, 4.62, G - 0.03, { vidrio: 0x3b4043, marco: HIERRO, nx: 4, ny: 1 });
  ventana('frente', 5.58, 8.42, SILL + 0.02, 4.85, G - 0.03, { vidrio: 0x343a3e, marco: HIERRO, nx: 3, ny: 1 });
  // half-lowered roller shutter behind the black arch
  for (let i = 0; i < 6; i++) {
    const y = 4.62 + i * 0.115;
    const inset = y + 0.1 <= SPR ? 0 : 1.7 * (1 - Math.sqrt(Math.max(0, 1 - (y + 0.1 - SPR) / (TOP - SPR))));
    if (y + 0.1 < TOP) caja(0.96 + inset, 4.34 - inset, y, y + 0.09, 0.2, G, 'metal', i % 2 ? 0x37342f : 0x403c36);
  }
  // window bars, with pale boards behind them
  for (let i = 0; i < 9; i++) {
    const x = 1.12 + i * 0.36;
    pano('frente', x, x + 0.13, SILL + 0.08, 4.5, 0.23, 'liso', i % 3 === 1 ? 0x8c8160 : 0x77736a);
  }
  baranda('frente', 0.95, 4.35, SILL, 0.06, { alto: 0.98, color: 0x111215, cada: 0.17 });
  // letting sign on the black side
  caja(2.12, 3.3, 3.78, 4.63, -0.01, 0.07, 'liso', 0x59615f);
  aviso('frente', 2.14, 3.28, 4.45, 4.61, -0.025, 'FINCA RAIZ', { fondo: 0xc9cecb, tinta: 0x4d5552 });
  aviso('frente', 2.14, 3.28, 4.2, 4.45, -0.025, 'Arrendamos', { fondo: 0x59615f, tinta: 0xf2f2ee });
  aviso('frente', 2.14, 3.28, 4.0, 4.2, -0.025, '312 421 6071', { fondo: 0x59615f, tinta: 0xf2f2ee });
  aviso('frente', 2.14, 3.28, 3.8, 4.0, -0.025, '3002794287', { fondo: 0x59615f, tinta: 0xf2f2ee });
  // big yellow banner on the grey side
  caja(5.78, 8.36, 3.57, 4.92, 0.04, 0.12, 'liso', 0xd6cc35);
  aviso('frente', 5.78, 8.36, 4.52, 4.92, 0.025, 'SI inmobiliaria', { fondo: 0x26343d, tinta: 0xe8ecec });
  aviso('frente', 5.78, 8.36, 4.02, 4.52, 0.025, 'ARRIENDO', { fondo: 0xd6cc35, tinta: 0x23282a });
  aviso('frente', 5.78, 8.36, 3.59, 4.02, 0.025, '313 494 3459', { fondo: 0xd6cc35, tinta: 0x23282a });
  cuad([6.55, 3.75, 0.01], [6.95, 3.7, 0.01], [7.05, 4.4, 0.01], [6.7, 4.5, 0.01], 'liso', 0x1b1c1e);
  cuad([6.4, 4.38, 0.01], [7.5, 4.3, 0.01], [7.45, 4.55, 0.01], [6.45, 4.58, 0.01], 'liso', 0x1b1c1e);
  baranda('frente', 5.55, 8.45, SILL, 0.18, { alto: 0.95, color: 0x111215, cada: 0.2 });

  // ---------- ground floor shutters ----------
  function cortina(a, b, h, z, c1, c2) {
    caja(a, b, 0, h, z, G, 'metal', c1);
    const n = Math.round(h / 0.12);
    for (let i = 0; i < n; i++) {
      const y = i * h / n;
      caja(a, b, y + 0.02, y + h / n - 0.02, z - 0.02, z, 'metal', c2);
    }
    caja(a, a + 0.06, 0, h, z - 0.06, z, 'metal', 0x18191b);
    caja(b - 0.06, b, 0, h, z - 0.06, z, 'metal', 0x18191b);
  }
  cortina(1.0, 4.6, 2.65, 0.14, 0x1b1c1f, 0x2b2c30);
  cortina(5.25, 8.2, 2.65, 0.14, 0x1b1c1f, 0x303136);
  // frame of the grey-side shutter
  caja(5.17, 5.25, 0, 2.73, -0.03, 0, 'metal', 0x25262a);
  caja(8.2, 8.28, 0, 2.73, -0.03, 0, 'metal', 0x25262a);
  caja(5.25, 8.2, 2.65, 2.73, -0.03, 0, 'metal', 0x25262a);
  // narrow black door
  caja(0.2, 0.85, 0, 2.3, 0.12, G, 'metal', 0x1b1c20);
  for (let j = 0; j < 3; j++) caja(0.28, 0.77, 0.15 + j * 0.72, 0.75 + j * 0.72, 0.09, 0.12, 'metal', 0x292a2f);
  caja(0.74, 0.79, 0.98, 1.14, 0.05, 0.09, 'metal', 0x8a8a88);

  // ---------- graffiti ----------
  const zc = 0.105;
  aviso('frente', 1.1, 4.5, 0.75, 2.3, zc, 'SBRSY', { fondo: 0x26272b, tinta: 0xc6c8ca });
  aviso('frente', 2.3, 3.8, 0.25, 0.65, zc, 'RINSK', { fondo: 0x26272b, tinta: 0xa9abad });
  aviso('frente', 5.35, 8.1, 0.65, 2.15, zc, 'DUSO', { fondo: 0x2a2b2f, tinta: 0xbfcac8 });
  aviso('frente', 5.6, 7.9, 0.15, 0.5, zc, 'DUSO CREW', { fondo: 0x24262e, tinta: 0x2c50a8 });
  aviso('frente', 5.8, 7.6, 2.3, 2.52, zc, 'marcos', { fondo: 0x2a2b2f, tinta: 0x9a5a34 });
  aviso('frente', 1.7, 4.0, 2.72, 3.02, -0.015, 'Austin Dzamora', { fondo: NEGRO, tinta: 0x7fae2b });
  aviso('frente', 0.28, 0.77, 0.9, 1.45, 0.075, 'AK', { fondo: 0x292a2f, tinta: 0xb5c8cc });
  aviso('frente', 0.15, 0.8, 2.36, 2.62, -0.015, 'Sak', { fondo: NEGRO, tinta: 0xb9bbbd });
  aviso('frente', 8.32, 9.05, 0.85, 1.75, -0.015, 'OK', { fondo: GRIS, tinta: 0xe3e3e2 });
  aviso('frente', 8.36, 9.0, 1.9, 2.2, -0.015, 'KBR', { fondo: GRIS, tinta: 0x2f3034 });

  // painted outlines (ellipses as thin rings)
  function anillo(cx, cy, rx, ry, g, color, n) {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const p = (r, q) => [cx + (rx - r) * Math.cos(q), cy + (ry - r) * Math.sin(q), -0.012];
      cuad(p(0, a), p(0, b), p(g, b), p(g, a), 'liso', color);
    }
  }
  const TINTA = 0x46464a;
  // squashes, tomatoes, meat cut and diamond along the grey parapet
  for (const [cx, r] of [[5.42, 0.2], [5.78, 0.23], [6.42, 0.21], [6.8, 0.23]]) {
    anillo(cx, 6.55, r, 0.21, 0.03, TINTA, 12);
    anillo(cx, 6.55, r * 0.5, 0.2, 0.025, TINTA, 10);
    pano('frente', cx - 0.025, cx + 0.025, 6.74, 6.86, -0.012, 'liso', TINTA);
  }
  anillo(7.72, 6.56, 0.42, 0.17, 0.05, TINTA, 14);
  anillo(7.62, 6.56, 0.24, 0.08, 0.03, TINTA, 10);
  cuad([8.35, 6.6, -0.012], [8.6, 6.38, -0.012], [8.85, 6.6, -0.012], [8.6, 6.84, -0.012], 'liso', 0x5d5d61);
  // bee
  anillo(5.75, 3.05, 0.27, 0.19, 0.06, 0x4a3029, 12);
  for (let i = 0; i < 3; i++) pano('frente', 5.6 + i * 0.12, 5.66 + i * 0.12, 2.92, 3.18, -0.014, 'liso', 0x4a3029);
  anillo(5.42, 3.12, 0.12, 0.12, 0.05, 0x4a3029, 8);
  // round plate on the black side
  anillo(0.72, 2.9, 0.13, 0.13, 0.125, 0xb9b5a4, 10);
  anillo(4.45, 2.88, 0.12, 0.12, 0.115, 0x9aa13a, 10);

  // ---------- remains of the old lettering ----------
  for (let i = 0; i < 46; i++) {
    const x = 0.55 + i * 0.088;
    const s = (i * 37) % 11, q = (i * 53) % 7;
    if (s === 3 || s === 8) continue;
    const y = 5.83 + q * 0.012;
    cuad([x, y, -0.012], [x + 0.06 + s * 0.002, y + 0.02, -0.012],
      [x + 0.05, y + 0.1 + s * 0.011, -0.012], [x + 0.01, y + 0.08 + q * 0.018, -0.012],
      'liso', s % 3 ? BLANCO : 0x8d8d8c);
  }
  for (let i = 0; i < 48; i++) {
    const x = 0.6 + ((i * 41) % 97) / 97 * 3.9;
    const y = 6.2 + ((i * 29) % 53) / 53 * 0.65;
    const r = 0.012 + (i % 4) * 0.007;
    pano('frente', x, x + r * 2, y, y + r * 1.8, -0.012, 'liso', i % 3 ? 0x77787a : BLANCO);
  }
  aviso('frente', 1.2, 4.2, 6.3, 6.68, -0.008, 'CANTINA', { fondo: NEGRO, tinta: 0x303136 });

  // ---------- pipes, awning brackets ----------
  caja(0.12, 0.18, 0, 6.12, -0.07, 0, 'metal', 0x2d2e33);
  caja(0.12, 1.0, 6.06, 6.12, -0.07, 0, 'metal', 0x2d2e33);
  caja(0.94, 1.0, 5.9, 6.12, -0.07, 0, 'metal', 0x2d2e33);
  caja(5.15, 8.95, 5.94, 5.98, -0.04, 0, 'metal', 0x303034);
  for (const x of [5.3, 7.05, 8.8]) {
    caja(x - 0.025, x + 0.025, 5.65, 6.05, -0.04, 0, 'metal', 0x3a2f2c);
    caja(x - 0.02, x + 0.02, 5.94, 5.98, -0.7, 0, 'metal', 0x3a2f2c);
    cuad([x, 5.66, -0.02], [x, 5.71, -0.02], [x, 5.97, -0.6], [x, 5.93, -0.6], 'metal', 0x3a2f2c);
  }

  // ---------- satellite dish on the left front corner ----------
  caja(0.32, 0.37, 6.6, 7.6, 0.75, 0.8, 'metal', 0x55565a);
  const cx = 0.36, cy = 7.6, cz = 0.72, R = 0.33;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    const p = (r, q, z) => [cx + r * Math.cos(q), cy + r * Math.sin(q), z];
    cuad(p(0, a, cz + 0.03), p(R * 0.55, a, cz), p(R * 0.55, b, cz), p(0, b, cz + 0.03), 'metal', 0x6d6c6a);
    cuad(p(R * 0.55, a, cz), p(R, a, cz - 0.09), p(R, b, cz - 0.09), p(R * 0.55, b, cz), 'metal', 0x7b7a77);
  }
  cuad([0.34, 7.3, 0.64], [0.38, 7.3, 0.64], [0.38, 7.55, 0.36], [0.34, 7.55, 0.36], 'metal', 0x55565a);
  caja(0.32, 0.4, 7.51, 7.59, 0.33, 0.4, 'metal', 0x3c3d40);

  // ---------- plain back (inferred) ----------
  rejilla(0.6, W - 0.6, 3.9, 5.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.1 + 0.1, { vidrio: 0x4a5256, marco: 0x3a3b3e, nx: 2, saliente: 0 });
  }, { margenX: 0.5, margenY: 0.05 });
  pano('fondo', 1.2, 2.2, 0, 2.2, D, 'metal', 0x3a3b3e);
  ventana('fondo', 5.6, 7.8, 1.1, 2.3, D, { vidrio: 0x4a5256, marco: 0x3a3b3e, nx: 2, saliente: 0 });
}
