export const medidas = { ancho: 28.7, fondo: 16.0, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8623f, BRICK2 = 0x8f4e33, CREAM = 0xd9d1bc, STONE = 0xcdc3aa, PIER = 0xcbbb98;
  const JOINT = 0x8f8873, BRONZE = 0x5a5142, GLASS = 0x3c4852, DARK = 0x2b2c2f, WOOD = 0x5a3420;
  const X0 = 0.12, X1 = 28.58, ZB = 15.85, C0 = 10.5, C1 = 18.2, YS = 3.2, YR = 13.4;

  // box resting on a wall plane and projecting d outwards
  const sal = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  };

  // ---------- MAIN VOLUMES ----------
  caja(X0, C0, YS, YR, 0, ZB, 'ladrillo', BRICK);
  caja(C1, X1, YS, YR, 0, ZB, 'ladrillo', BRICK);
  caja(C0, C1, YS, YR, 0.35, ZB, 'ladrillo', BRICK);
  techo(X0, X1, 0.35, ZB, YR + 0.01, 'concreto', 0x8a857c);
  // recessed ground floor
  caja(X0, 11.6, 0, YS, 2.6, ZB, 'concreto', PIER);
  caja(11.6, 17.1, 0, YS, 4.5, ZB, 'concreto', PIER);
  caja(17.1, 26.9, 0, YS, 2.6, ZB, 'concreto', PIER);
  // soffits
  cuad([X0, YS, 0], [X1, YS, 0], [X1, YS, 4.5], [X0, YS, 4.5], 'liso', 0xd6d0c2);
  cuad([26.9, YS, 4.5], [X1, YS, 4.5], [X1, YS, ZB], [26.9, YS, ZB], 'liso', 0xd6d0c2);
  // pale slab edge under the brick
  sal('frente', X0, C0, YS, YS + 0.2, 0, 0.05, 'concreto', 0xd8d2c4);
  sal('frente', C1, X1, YS, YS + 0.2, 0, 0.05, 'concreto', 0xd8d2c4);
  sal('der', 0, ZB, YS, YS + 0.2, X1, 0.05, 'concreto', 0xd8d2c4);
  sal('izq', 0, ZB, YS, YS + 0.2, X0, 0.05, 'concreto', 0xd8d2c4);

  // ---------- BRICK WINGS: WINDOWS ----------
  const floors = [4.6, 7.6, 10.6];
  const H = 1.95, F = 0.2;
  // side: narrow sliding pane on the low (-1) or high (+1) side
  const win = (cara, a0, a1, y0, p, side) => {
    const y1 = y0 + H;
    sal(cara, a0, a0 + F, y0, y1, p, 0.09, 'concreto', STONE);
    sal(cara, a1 - F, a1, y0, y1, p, 0.09, 'concreto', STONE);
    sal(cara, a0 + F, a1 - F, y1 - F, y1, p, 0.09, 'concreto', STONE);
    sal(cara, a0 + F, a1 - F, y0, y0 + 0.16, p, 0.1, 'concreto', STONE);
    sal(cara, a0 - 0.05, a1 + 0.05, y1, y1 + 0.24, p, 0.03, 'ladrillo', BRICK2);
    ventana(cara, a0 + F, a1 - F, y0 + 0.16, y1 - F, p, { vidrio: GLASS, marco: BRONZE, grosor: 0.06, saliente: 0.04 });
    const m = side < 0 ? a0 + F + 0.32 : a1 - F - 0.32;
    sal(cara, m - 0.035, m + 0.035, y0 + 0.2, y1 - F - 0.04, p, 0.045, 'metal', BRONZE);
  };
  // half of a wrap-around corner window; the corner is at the 'end' side
  const half = (cara, a0, a1, y0, p, cornerHigh) => {
    const y1 = y0 + H;
    sal(cara, a0, a1, y1 - F, y1, p, 0.09, 'concreto', STONE);
    sal(cara, a0, a1, y0, y0 + 0.16, p, 0.1, 'concreto', STONE);
    sal(cara, a0, a1, y1, y1 + 0.24, p, 0.03, 'ladrillo', BRICK2);
    const j0 = cornerHigh ? a0 : a1 - F;
    sal(cara, j0, j0 + F, y0 + 0.16, y1 - F, p, 0.09, 'concreto', STONE);
    const g0 = cornerHigh ? a0 + F : a0, g1 = cornerHigh ? a1 : a1 - F;
    ventana(cara, g0, g1, y0 + 0.16, y1 - F, p, { vidrio: GLASS, marco: BRONZE, grosor: 0.06, saliente: 0.04 });
    const m = cornerHigh ? g0 + 0.32 : g1 - 0.32;
    sal(cara, m - 0.035, m + 0.035, y0 + 0.2, y1 - F - 0.04, p, 0.045, 'metal', BRONZE);
  };
  for (const y of floors) {
    // left wing
    half('frente', X0, 2.55, y, 0, false);
    half('izq', 0, 1.9, y, X0, false);
    win('frente', 4.0, 6.2, y, 0, 1);
    win('frente', 7.6, 9.8, y, 0, 1);
    // right wing
    win('frente', 18.9, 21.1, y, 0, -1);
    win('frente', 22.5, 24.7, y, 0, -1);
    half('frente', 26.05, X1, y, 0, true);
    half('der', 0, 2.5, y, X1, false);
    // right side
    win('der', 4.1, 6.3, y, X1, 1);
    win('der', 7.6, 9.8, y, X1, 1);
    win('der', 11.6, 13.8, y, X1, 1);
    // left side, mostly blank
    win('izq', 8.0, 10.2, y, X0, 1);
    // back
    for (let i = 0; i < 7; i++) win('fondo', 1.5 + i * 3.92, 3.7 + i * 3.92, y, ZB, 1);
  }

  // ---------- BRICK CORNICE, PARAPET, RAILINGS ----------
  const wing = (a, b, left) => {
    const ox = (d) => left ? [a - Math.min(d, 0.1), b] : [a, b + Math.min(d, 0.1)];
    const band = (y0, y1, d, mat, col) => { const q = ox(d); caja(q[0], q[1], y0, y1, -d, 0.35, mat, col); };
    band(12.85, 13.05, 0.08, 'ladrillo', BRICK2);
    band(13.05, 13.25, 0.16, 'ladrillo', BRICK2);
    band(13.25, 13.9, 0.24, 'ladrillo', BRICK);
    band(13.9, 14.02, 0.32, 'concreto', STONE);
    // taller end block at the outer corner
    const e0 = left ? a - 0.1 : b - 3.1, e1 = left ? a + 3.1 : b + 0.1;
    caja(e0, e1, 14.02, 14.3, -0.24, 0.35, 'ladrillo', BRICK);
    caja(e0, e1, 14.3, 14.4, -0.3, 0.35, 'concreto', STONE);
    const s0 = left ? b - 0.6 : a, s1 = left ? b : a + 0.6;
    caja(s0, s1, 14.02, 14.2, -0.24, 0.35, 'concreto', STONE);
    baranda('frente', left ? e1 : s1, left ? s0 : e0, 14.02, 0, { alto: 0.7, color: 0x25272a, cada: 0.16 });
  };
  wing(X0, C0, true);
  wing(C1, X1, false);
  for (const s of [0, 1]) {
    const a = s ? X1 - 0.3 : X0, b = s ? X1 : X0 + 0.3;
    caja(a, b, YR, 13.9, 0.35, ZB, 'ladrillo', BRICK);
    caja(s ? a : a - 0.08, s ? b + 0.08 : b, 13.9, 14.02, 0.35, ZB, 'concreto', STONE);
    sal(s ? 'der' : 'izq', 0.35, ZB, 12.85, 13.25, s ? X1 : X0, 0.08, 'ladrillo', BRICK2);
  }
  caja(X0 + 0.3, X1 - 0.3, YR, 13.9, ZB - 0.3, ZB, 'ladrillo', BRICK);
  caja(X0, X1, 13.9, 14.02, ZB - 0.3, ZB + 0.08, 'concreto', STONE);

  // ---------- CREAM CENTRAL SECTION ----------
  const W = [[10.95, 13.05], [15.65, 17.75]];
  const wy = [[4.65, 6.5], [7.65, 9.4], [10.75, 12.45]];
  const TOP = 13.95, BOW = 9.75;
  caja(C0, W[0][0], YS, TOP, 0, 0.35, 'concreto', CREAM);
  caja(W[0][1], W[1][0], YS, TOP, 0, 0.35, 'concreto', CREAM);
  caja(W[1][1], C1, YS, TOP, 0, 0.35, 'concreto', CREAM);
  for (const [a, b] of W) {
    let y = YS;
    for (const [p, q] of wy) {
      caja(a, b, y, p, 0, 0.35, 'concreto', CREAM);
      cuad([a, q, 0], [b, q, 0], [b, q, 0.35], [a, q, 0.35], 'liso', 0xb9b19b);
      ventana('frente', a + 0.08, b - 0.08, p + 0.04, q - 0.06, 0.35, { vidrio: GLASS, marco: BRONZE, grosor: 0.07, saliente: 0.06 });
      const m = a < 14 ? b - 0.45 : b - 0.45;
      caja(m - 0.035, m + 0.035, p + 0.06, q - 0.08, 0.27, 0.35, 'metal', BRONZE);
      y = q;
    }
    caja(a, b, y, TOP, 0, 0.35, 'concreto', CREAM);
    // slim stone surrounds on the two flat storeys
    for (let k = 0; k < 2; k++) {
      const [p, q] = wy[k];
      caja(a - 0.14, a, p - 0.12, q + 0.14, -0.04, 0, 'concreto', STONE);
      caja(b, b + 0.14, p - 0.12, q + 0.14, -0.04, 0, 'concreto', STONE);
      caja(a, b, q, q + 0.14, -0.04, 0, 'concreto', STONE);
      caja(a, b, p - 0.12, p, -0.07, 0, 'concreto', STONE);
    }
  }
  // pale trims where the cream meets the brick
  caja(C0 - 0.08, C0 + 0.06, YS, TOP, -0.07, 0, 'liso', 0xe2dccb);
  caja(C1 - 0.06, C1 + 0.08, YS, TOP, -0.07, 0, 'liso', 0xe2dccb);
  // horizontal joints of the flat storeys
  for (let k = 0; k < 11; k++) {
    const y = 3.75 + k * 0.57;
    if (y > BOW - 0.15) break;
    let cut = false;
    for (let f = 0; f < 2; f++) if (y > wy[f][0] - 0.14 && y < wy[f][1] + 0.15) cut = true;
    const runs = cut
      ? [[C0 + 0.06, W[0][0] - 0.14], [W[0][1] + 0.14, W[1][0] - 0.14], [W[1][1] + 0.14, C1 - 0.06]]
      : [[C0 + 0.06, C1 - 0.06]];
    for (const [a, b] of runs) pano('frente', a, b, y, y + 0.03, -0.012, 'liso', JOINT);
  }
  // bowed top storey
  const mid = (C0 + C1) / 2, hw = (C1 - C0) / 2;
  const bow = (x) => { const u = (x - mid) / hw; return -1.0 * (1 - u * u) - 0.02; };
  const xs = [C0, 10.95, 11.47, 12.0, 12.52, 13.05, 13.48, 13.92, 14.35, 14.78, 15.22, 15.65, 16.18, 16.7, 17.23, 17.75, C1];
  const wt = wy[2];
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1], za = bow(a), zb = bow(b), m = (a + b) / 2;
    const open = (m > W[0][0] && m < W[0][1]) || (m > W[1][0] && m < W[1][1]);
    const face = (y0, y1, o, mat, col) => cuad([a, y0, za - o], [b, y0, zb - o], [b, y1, zb - o], [a, y1, za - o], mat, col);
    const flat = (y, o, col) => cuad([a, y, za - o], [b, y, zb - o], [b, y, 0], [a, y, 0], 'concreto', col);
    if (open) {
      face(BOW, wt[0], 0, 'concreto', CREAM);
      face(wt[1], TOP, 0, 'concreto', CREAM);
      flat(wt[0], 0, STONE);
      flat(wt[1], 0, 0xb9b19b);
    } else face(BOW, TOP, 0, 'concreto', CREAM);
    flat(BOW, 0, 0xc4bca6);
    // thin dark coping
    face(TOP, TOP + 0.1, 0.07, 'liso', 0x77705f);
    flat(TOP, 0.07, 0x77705f);
    cuad([a, TOP + 0.1, za - 0.07], [b, TOP + 0.1, zb - 0.07], [b, TOP + 0.1, 0.35], [a, TOP + 0.1, 0.35], 'liso', 0x8a8371);
    for (let k = 0; k < 7; k++) {
      const y = 10.3 + k * 0.55;
      if (open && y > wt[0] - 0.05 && y < wt[1] + 0.02) continue;
      face(y, y + 0.03, 0.012, 'liso', JOINT);
    }
  }
  for (const [a, b] of W) for (const x of [a, b])
    cuad([x, wt[0], bow(x)], [x, wt[0], 0], [x, wt[1], 0], [x, wt[1], bow(x)], 'concreto', CREAM);
  caja(C0, C1, TOP, TOP + 0.1, 0, 0.35, 'liso', 0x8a8371);

  // ---------- GROUND FLOOR PIERS ----------
  for (const [a, b, d] of [[1.7, 2.6, 1.2], [9.6, 10.8, 1.5], [17.9, 19.1, 1.5], [26.1, 27.0, 1.2]]) {
    caja(a, b, 0, YS, 0.25, 0.25 + d, 'concreto', PIER);
    for (let k = 1; k < 6; k++) {
      const y = k * 0.54;
      pano('frente', a, b, y, y + 0.025, 0.238, 'liso', JOINT);
      pano('izq', 0.25, 0.25 + d, y, y + 0.025, a - 0.012, 'liso', JOINT);
      pano('der', 0.25, 0.25 + d, y, y + 0.025, b + 0.012, 'liso', JOINT);
    }
  }

  // ---------- RIGHT SHOP: TOSTAO' ----------
  caja(19.8, 26.0, 0, 0.5, 2.25, 2.6, 'ladrillo', BRICK2);
  caja(19.8, 26.0, 0.5, 0.58, 2.2, 2.6, 'concreto', 0x9a6a50);
  caja(19.8, 26.0, 0.58, 2.6, 2.4, 2.6, 'metal', 0x6d7170);
  ventana('frente', 19.85, 25.95, 0.6, 2.58, 2.4, { vidrio: 0x9db5ae, marco: 0x6a6f6e, grosor: 0.05, saliente: 0.05, nx: 5, ny: 1 });
  caja(19.8, 26.0, 2.6, YS, 2.25, 2.6, 'metal', 0xb9b7b0);
  for (let i = 0; i < 40; i++) {
    const x = 19.86 + i * 0.155;
    if (x > 21.85 && x < 24.15) continue;
    pano('frente', x, x + 0.05, 2.62, 3.18, 2.238, 'metal', 0x8f8e89);
  }
  aviso('frente', 21.95, 24.05, 2.8, 3.17, 2.22, "TOSTAO'", { fondo: 0xb9b7b0, tinta: 0x1d1a18 });
  aviso('frente', 22.65, 23.35, 2.64, 2.79, 2.22, 'Café & Pan', { fondo: 0xb9b7b0, tinta: 0x1d1a18 });
  // service door beside the pier
  pano('frente', 19.15, 19.7, 0, 2.5, 2.58, 'liso', 0x2a2522);
  // glazed side of the ground floor under the overhang
  for (let i = 0; i < 3; i++) {
    const z = 4.0 + i * 3.7;
    ventana('der', z, z + 2.8, 0.6, 2.6, 26.9, { vidrio: GLASS, marco: BRONZE, nx: 3, ny: 1 });
    sal('der', z, z + 2.8, 0, 0.55, 26.9, 0.08, 'ladrillo', BRICK2);
  }

  // ---------- LEFT SHOP ----------
  ventana('frente', 0.3, 2.5, 0.45, 2.7, 2.6, { vidrio: 0x2f383b, marco: DARK, nx: 2, ny: 3 });
  caja(0.3, 2.5, 0, 0.42, 2.5, 2.6, 'ladrillo', BRICK2);
  ventana('frente', 2.9, 4.6, 0.02, 2.8, 2.6, { vidrio: 0x2f383b, marco: DARK, grosor: 0.09, nx: 2, ny: 1 });
  ventana('frente', 4.7, 9.4, 0.45, 2.7, 2.6, { vidrio: 0x2f383b, marco: DARK, nx: 5, ny: 3 });
  caja(4.7, 9.4, 0, 0.42, 2.5, 2.6, 'ladrillo', BRICK2);
  aviso('frente', 3.3, 4.1, 2.88, 3.1, 2.57, '93-18', { fondo: PIER, tinta: 0x2a2522 });
  aviso('frente', 0.95, 1.6, 1.6, 2.2, 2.5, 'SE ARRIENDA', { fondo: 0xf0ece6, tinta: 0xb02a2a });
  aviso('frente', 6.6, 7.5, 1.6, 2.2, 2.5, 'SE ARRIENDA', { fondo: 0xf0ece6, tinta: 0xb02a2a });

  // ---------- CENTRAL ENTRANCE ----------
  caja(11.6, 17.1, 0, 0.45, 1.2, 4.5, 'concreto', 0xa08c70);
  caja(11.6, 17.1, 0, 0.3, 0.85, 1.2, 'concreto', 0xb09c7e);
  caja(11.6, 17.1, 0, 0.15, 0.5, 0.85, 'concreto', 0xb09c7e);
  const arch = (r, yb, ys, rise, z, mat, col) => {
    const n = 12;
    const t = (x) => ys + rise * Math.sqrt(Math.max(0, 1 - (x / r) * (x / r)));
    for (let i = 0; i < n; i++) {
      const a = -r * Math.cos(Math.PI * i / n), b = -r * Math.cos(Math.PI * (i + 1) / n);
      cuad([mid + a, yb, z], [mid + b, yb, z], [mid + b, t(b), z], [mid + a, t(a), z], mat, col);
    }
  };
  arch(1.72, 0.45, 2.0, 1.0, 4.48, 'concreto', 0xb39f7d);
  arch(1.6, 0.45, 2.0, 0.9, 4.46, 'liso', WOOD);
  arch(1.45, 0.75, 2.0, 0.76, 4.44, 'vidrio', 0x33291f);
  for (const o of [-0.85, 0, 0.85]) caja(mid + o - 0.08, mid + o + 0.08, 0.45, 2.55, 4.38, 4.48, 'liso', WOOD);
  for (const o of [-0.43, 0.43]) caja(mid + o - 0.025, mid + o + 0.025, 0.75, 2.6, 4.41, 4.48, 'liso', WOOD);
  for (const y of [1.3, 1.95]) caja(mid - 1.5, mid + 1.5, y, y + 0.06, 4.4, 4.48, 'liso', WOOD);
  // small dark window left of the entrance
  ventana('frente', 10.85, 11.5, 0.7, 2.5, 2.6, { vidrio: GLASS, marco: BRONZE });

  // black barrel-vaulted canopy
  const R = 2.1, yb = 3.3, rise = 0.85, n = 12;
  for (let i = 0; i < n; i++) {
    const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
    const P = (t, k, z) => [mid - (R - k) * Math.cos(t), yb + (rise - k) * Math.sin(t), z];
    cuad(P(t0, 0, -1.48), P(t1, 0, -1.48), P(t1, 0, 0), P(t0, 0, 0), 'metal', DARK);
    cuad(P(t0, 0, -1.49), P(t1, 0, -1.49), P(t1, 0.2, -1.49), P(t0, 0.2, -1.49), 'metal', 0x3a3b3e);
  }
  for (const s of [-1, 1]) {
    const x = mid + s * (R - 0.08);
    caja(x - 0.09, x + 0.09, 3.02, 3.34, -1.49, 0, 'metal', DARK);
    cuad([x - 0.09, 3.02, -1.49], [x + 0.09, 3.02, -1.49], [x + 0.09, 3.02, 0], [x - 0.09, 3.02, 0], 'metal', DARK);
    caja(x - 0.06, x + 0.06, 0, 3.02, -1.44, -1.32, 'metal', DARK);
    caja(x - 0.11, x + 0.11, 0, 0.4, -1.49, -1.27, 'metal', DARK);
    caja(x - 0.1, x + 0.1, 2.85, 3.02, -1.48, -1.28, 'metal', DARK);
  }

  // ---------- SET-BACK ATTIC WITH MANSARD ROOF ----------
  const SL = 0x8b8983;
  const bx0 = 2.8, bx1 = 25.9, bz0 = 3.9, bz1 = 15.4, tx0 = 3.9, tx1 = 24.8, tz0 = 5.0, tz1 = 14.6, ty = 16.1;
  caja(tx0, tx1, YR, ty, tz0, tz1, 'ladrillo', BRICK);
  cuad([bx0, YR, bz0], [bx1, YR, bz0], [tx1, ty, tz0], [tx0, ty, tz0], 'metal', SL);
  cuad([bx0, YR, bz1], [bx1, YR, bz1], [tx1, ty, tz1], [tx0, ty, tz1], 'metal', SL);
  cuad([bx0, YR, bz0], [bx0, YR, bz1], [tx0, ty, tz1], [tx0, ty, tz0], 'metal', SL);
  cuad([bx1, YR, bz0], [bx1, YR, bz1], [tx1, ty, tz1], [tx1, ty, tz0], 'metal', SL);
  caja(tx0 - 0.15, tx1 + 0.15, ty, ty + 0.2, tz0 - 0.15, tz1 + 0.15, 'concreto', 0xa7a298);
  // glazed dormers
  for (const [a, b] of [[5.6, 9.0], [12.3, 16.4], [19.7, 23.1]]) {
    caja(a, b, YR, 15.75, 4.0, 5.0, 'liso', 0x6f6c66);
    ventana('frente', a + 0.1, b - 0.1, 13.6, 15.6, 4.0, { vidrio: GLASS, marco: BRONZE, nx: 4, ny: 1 });
    caja(a, b, YR, 15.75, tz1, 15.3, 'liso', 0x6f6c66);
    ventana('fondo', a + 0.1, b - 0.1, 14.1, 15.6, 15.3, { vidrio: GLASS, marco: BRONZE, nx: 4, ny: 1 });
  }
  caja(tx1, 25.8, YR, 15.75, 6.6, 13.0, 'liso', 0x6f6c66);
  ventana('der', 6.7, 12.9, 13.7, 15.6, 25.8, { vidrio: GLASS, marco: BRONZE, nx: 6, ny: 1 });
  caja(2.9, tx0, YR, 15.75, 8.0, 11.6, 'liso', 0x6f6c66);
  ventana('izq', 8.1, 11.5, 13.7, 15.6, 2.9, { vidrio: GLASS, marco: BRONZE, nx: 4, ny: 1 });
  // brick lift and stair tower
  caja(16.4, 21.0, ty + 0.2, 18.28, 8.0, 12.2, 'ladrillo', 0x8a4f3a);
  caja(16.3, 21.1, 18.28, 18.4, 7.9, 12.3, 'concreto', 0x9a8f82);
}
