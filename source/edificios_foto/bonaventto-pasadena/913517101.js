export const medidas = { ancho: 11.9, fondo: 22.6, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.9, B = 21.1, G = 3.0, H = 2.75, T = 14.0, P = 14.5, R = 2.2;
  const TAN = 0xb99570, TAN2 = 0xa67f5b, TAN3 = 0xc6a47e, RED = 0x9c5a42, COP = 0x6f5546;
  const WHITE = 0xd9d8d0, GREY = 0xb4b8b8, FR = 0x2b2725, DARK = 0x33241d;
  const PALE = 0xb9c2c2, MID = 0x7f9096, DEEP = 0x3f4b52;

  // ---- massing ----
  caja(0, W, G, T, 0, B, 'ladrillo', TAN);
  caja(0, W, 0, G, R, B, 'ladrillo', TAN);
  // parapets
  caja(0, W, T, P, 0, 0.22, 'ladrillo', TAN);
  caja(0, W, T, P, B - 0.22, B, 'ladrillo', TAN);
  caja(0, 0.22, T, P, 0.22, B - 0.22, 'ladrillo', TAN);
  caja(W - 0.22, W, T, P, 0.22, B - 0.22, 'ladrillo', TAN);
  // copings
  caja(0, W, P, P + 0.1, -0.1, 0.27, 'ladrillo', COP);
  caja(0, W, P, P + 0.08, B - 0.27, B, 'concreto', COP);
  caja(0, 0.27, P, P + 0.08, 0.27, B - 0.27, 'concreto', COP);
  caja(W - 0.27, W, P, P + 0.08, 0.27, B - 0.27, 'concreto', COP);
  caja(0, W, P - 0.22, P, -0.05, 0, 'ladrillo', TAN2);
  techo(0.22, W - 0.22, 0.22, B - 0.22, T + 0.02, 'concreto', 0x8b8780);
  // set-back stair head and roof lights
  caja(7.6, 11.2, T, 15.2, 9.5, 13.5, 'ladrillo', TAN);
  caja(7.5, 11.3, 15.2, 15.3, 9.4, 13.6, 'concreto', 0x8f8b84);
  pano('izq', 10.6, 11.5, T + 0.05, 15.1, 7.59, 'metal', 0x4a4b4c);
  caja(2.5, 4.5, T, T + 0.35, 9, 11, 'concreto', 0xa5a199);
  techo(2.6, 4.4, 9.1, 10.9, T + 0.37, 'vidrio', 0x8fa5ad);

  // ---- projecting pilasters with chimney-like caps ----
  for (const x of [3.0, 4.6]) {
    caja(x, x + 0.3, G, 14.85, -0.16, 0.25, 'ladrillo', TAN2);
    caja(x - 0.06, x + 0.36, 14.85, 14.97, -0.22, 0.31, 'ladrillo', COP);
    caja(x - 0.12, x + 0.42, 14.97, 15.1, -0.28, 0.37, 'ladrillo', COP);
  }
  // white downpipe
  caja(3.32, 3.4, G, P - 0.2, -0.1, 0, 'metal', 0xd6d3ca);

  // ---- upper storeys ----
  const tone = [
    [PALE, DEEP, MID, PALE],
    [PALE, DEEP, DEEP, MID],
    [PALE, MID, PALE, DEEP],
    [PALE, MID, PALE, MID]
  ];
  const cols = [[0.6, 2.8, 3], [3.5, 4.4, 2], [5.2, 7.3, 3], [7.75, 9.75, 3]];
  for (let f = 0; f < 4; f++) {
    const y0 = G + f * H + 0.88, y1 = y0 + 1.42;
    cols.forEach((c, i) => {
      const small = i === 1;
      const a = small ? y0 + 0.25 : y0;
      // soldier-course lintel and brick sill
      caja(c[0] - 0.1, c[1] + 0.1, y1, y1 + 0.22, -0.03, 0, 'ladrillo', TAN2);
      caja(c[0] - 0.1, c[1] + 0.1, a - 0.15, a, -0.09, 0, 'ladrillo', TAN2);
      ventana('frente', c[0], c[1], a, y1, -0.01, {vidrio: tone[f][i], marco: FR, grosor: 0.06, saliente: 0.05, nx: c[2], ny: 1});
    });
    // white blinds partly drawn behind the panes
    if (f === 0) {
      pano('frente', 0.68, 2.72, y1 - 0.55, y1 - 0.07, -0.025, 'liso', 0xd5d8d5);
      pano('frente', 5.28, 7.22, y1 - 0.35, y1 - 0.07, -0.025, 'liso', 0xcfd1cc);
    }
    // small vent beside the narrow windows
    if (f > 0) {
      caja(3.95, 4.2, y0 - 0.4, y0 - 0.18, -0.03, 0, 'concreto', 0xd0c6b5);
      pano('frente', 3.99, 4.16, y0 - 0.36, y0 - 0.22, -0.035, 'liso', 0x6c6258);
    }
  }
  // light grey panelled bay on the right
  caja(10.15, 11.45, G + 0.3, T - 0.1, -0.05, 0, 'liso', GREY);
  for (let f = 0; f < 3; f++) {
    const y = G + f * H + 0.75;
    ventana('frente', 10.2, 11.4, y, y + 1.65, -0.055, {vidrio: f === 1 ? PALE : MID, marco: FR, grosor: 0.06, saliente: 0.05, nx: 2, ny: 2});
  }
  for (let f = 1; f < 4; f++) {
    caja(10.15, 11.45, G + f * H, G + f * H + 0.05, -0.075, -0.05, 'liso', 0x8e9292);
  }
  // brick piers framing the bay
  caja(9.92, 10.15, G, P - 0.22, -0.12, 0, 'ladrillo', TAN2);
  caja(11.45, W, G, P - 0.22, -0.12, 0, 'ladrillo', TAN3);
  // brick course at first-floor level
  caja(0, W, G, G + 0.22, -0.04, 0, 'ladrillo', TAN2);

  // ---- recessed ground floor ----
  caja(0, W, 2.86, G, -0.05, R, 'liso', WHITE);
  caja(0, 0.35, 0, 2.86, 0, R, 'ladrillo', RED);
  caja(11.5, W, 0, 2.86, 0, R, 'ladrillo', TAN);
  // slanted central brick pier
  caja(4.9, 5.8, 0, 2.86, 0.5, R, 'ladrillo', TAN);
  cuad([5.8, 0, 0.5], [6.9, 0, 0.5], [5.8, 2.86, 0.5], [5.8, 2.86, 0.5], 'ladrillo', TAN);
  cuad([6.9, 0, 0.5], [6.9, 0, R], [5.8, 2.86, R], [5.8, 2.86, 0.5], 'ladrillo', TAN2);
  // large dark timber entrance
  caja(0.7, 3.0, 0, 2.55, R - 0.06, R, 'liso', DARK);
  for (let i = 0; i < 8; i++) {
    caja(0.8, 2.9, 0.15 + i * 0.29, 0.34 + i * 0.29, R - 0.1, R - 0.06, 'liso', 0x4a3529);
  }
  caja(1.82, 1.88, 0, 2.55, R - 0.12, R - 0.06, 'metal', 0x1f1a18);
  caja(0.42, 0.62, 1.4, 1.8, R - 0.04, R, 'liso', 0xc9a23c);
  // narrow window and letter boxes
  ventana('frente', 3.6, 4.35, 1.15, 2.5, R, {vidrio: DEEP, marco: FR, nx: 1, ny: 3});
  caja(3.55, 4.45, 0.55, 0.98, R - 0.12, R, 'metal', 0x4b2c25);
  // right-hand window and glazed entrance under the arched canopy
  ventana('frente', 7.1, 8.4, 0.95, 2.5, R, {vidrio: DEEP, marco: FR, nx: 3, ny: 1});
  ventana('frente', 8.9, 11.0, 0.05, 2.5, R, {vidrio: 0x4b5659, marco: FR, nx: 4, ny: 2});

  // ---- white canopy with twin arches ----
  const cx0 = 7.5, cx1 = 11.5, zf = -1.1;
  caja(cx0, cx1, 3.17, 3.32, zf, 0, 'liso', WHITE);
  const n = 12, r = 0.85;
  for (const c of [8.5, 10.5]) {
    for (let i = 0; i < n; i++) {
      const a = c - r + (2 * r * i) / n, b = a + (2 * r) / n;
      const t = ((a + b) / 2 - c) / r;
      caja(a, b, 2.35 + 0.72 * Math.sqrt(1 - t * t), 3.17, zf, zf + 0.15, 'liso', WHITE);
    }
  }
  caja(7.5, 7.65, 2.35, 3.17, zf, 0, 'liso', WHITE);
  caja(9.35, 9.65, 2.35, 3.17, zf, zf + 0.15, 'liso', WHITE);
  caja(11.35, 11.5, 2.35, 3.17, zf, 0, 'liso', WHITE);

  // ---- brick planter and rising ramp wall ----
  caja(0, 4.6, 0, 0.5, -1.4, -1.2, 'ladrillo', RED);
  caja(0, 0.2, 0, 0.5, -1.2, 0, 'ladrillo', RED);
  caja(4.4, 4.6, 0, 0.5, -1.2, 0.5, 'ladrillo', RED);
  techo(0.2, 4.4, -1.2, -0.1, 0.38, 'liso', 0x75804a);
  caja(0.2, 4.4, 0, 0.4, -0.1, 0.05, 'ladrillo', RED);
  const xa = 6.4, xb = 11.7, ya = 0.35, yb = 1.75, z0 = -1.4, z1 = -1.2;
  cuad([xa, 0, z0], [xb, 0, z0], [xb, yb, z0], [xa, ya, z0], 'ladrillo', RED);
  cuad([xa, 0, z1], [xb, 0, z1], [xb, yb, z1], [xa, ya, z1], 'ladrillo', RED);
  cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'ladrillo', 0xb06b50);
  cuad([xa, 0, z0], [xa, 0, z1], [xa, ya, z1], [xa, ya, z0], 'ladrillo', RED);
  caja(xb, W, 0, yb, z0, 0, 'ladrillo', RED);

  // ---- rear facade (inferred) ----
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 0.95 : G + (f - 1) * H + 0.88;
    [[0.8, 3.0, 3], [4.0, 4.9, 2], [6.0, 8.1, 3], [9.0, 11.1, 3]].forEach((c, i) => {
      caja(c[0] - 0.1, c[1] + 0.1, y - 0.12, y, B - 0.02, B + 0.06, 'ladrillo', TAN2);
      ventana('fondo', c[0], c[1], y, y + 1.4, B, {vidrio: (f + i) % 2 ? MID : PALE, marco: FR, grosor: 0.06, nx: c[2], ny: 1});
    });
  }
  // side facades stay as blank brick party walls, with thin slab lines
  for (let f = 1; f < 5; f++) {
    const y = G + (f - 1) * H;
    pano('izq', 0.3, B - 0.3, y, y + 0.18, -0.005, 'concreto', 0xa39480);
    pano('der', 0.3, B - 0.3, y, y + 0.18, W + 0.005, 'concreto', 0xa39480);
  }
}
