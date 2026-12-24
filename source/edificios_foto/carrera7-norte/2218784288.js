export const medidas = { ancho: 22.8, fondo: 21.0, alto: 21.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9624b, BD = 0x8a4c3a, BL = 0xb56e55, DK = 0x2b2725, GR = 0x8d8a84, WH = 0xd9d8d2;
  const N = 7, FH = 2.65, B0 = 0.3, H = 18.9, HP = 19.5;
  const XL = 1.0, XR = 22.8, XI = 1.8, ZB = 20.9, ZC = 17.9, XC = 11.9, RZ = 1.6;
  const base = i => B0 + i * FH;
  const tonos = [0x8794a2, 0xb9bec2, 0x6d7a88, 0xa3adb5, 0xc9cac8, 0x7b8896];
  const vid = (i, k) => tonos[(i * 5 + k * 3 + ((i * k) % 4)) % 6];

  // ---------- massing ----------
  caja(XI, XR, 0, H, RZ, ZC, 'ladrillo', BR);
  caja(XI, 10.2, 0, H, 0, RZ, 'ladrillo', BR);
  caja(15.8, XR, 0, H, 0, RZ, 'ladrillo', BR);
  caja(XL, XI, 0, H, 0, 8, 'ladrillo', BR);
  caja(XL, XI, 0, H, 14, ZB, 'ladrillo', BR);
  caja(XI, XC, 0, H, ZC, ZB, 'ladrillo', BR);

  // roof finish
  techo(XI, XR, RZ, ZC, H + 0.02, 'concreto', GR);
  techo(XL, 10.2, 0, RZ, H + 0.02, 'concreto', GR);
  techo(15.8, XR, 0, RZ, H + 0.02, 'concreto', GR);
  techo(XL, XI, RZ, 8, H + 0.02, 'concreto', GR);
  techo(XL, XI, 14, ZB, H + 0.02, 'concreto', GR);
  techo(XI, XC, ZC, ZB, H + 0.02, 'concreto', GR);

  // parapets with darker soldier-course coping
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, H, HP - 0.12, z0, z1, 'ladrillo', BR);
    caja(x0, x1, HP - 0.12, HP, z0, z1, 'ladrillo', BD);
  };
  const t = 0.25;
  par(XL, 10.2, 0, t);
  par(15.8, XR, 0, t);
  par(10.2 - t, 10.2, t, RZ);
  par(15.8, 15.8 + t, t, RZ);
  par(10.2 - t, 15.8 + t, RZ, RZ + t);
  par(XL, XL + t, t, 8);
  par(XL + t, XI + t, 8 - t, 8);
  par(XI, XI + t, 8, 14);
  par(XL + t, XI + t, 14, 14 + t);
  par(XL, XL + t, 14, ZB);
  par(XL + t, XC, ZB - t, ZB);
  par(XC - t, XC, ZC, ZB - t);
  par(XC, XR, ZC - t, ZC);
  par(XR - t, XR, t, ZC - t);

  // ---------- helpers ----------
  // box described on a facade: a0..a1 along it, d = distance out of the wall
  const cajaF = (c, a0, a1, y0, y1, p, d, mat, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else caja(p - d, p, y0, y1, a0, a1, mat, col);
  };
  const pt = (c, a, y, q) => c === 'frente' ? [a, y, q] : [q, y, a];

  const win = (c, a0, a1, y0, y1, p, col, nx, ny, marco) => {
    ventana(c, a0, a1, y0, y1, p, {vidrio: col, marco: marco === undefined ? DK : marco, nx: nx || 1, ny: ny || 1, grosor: 0.06});
  };
  const sill = (c, a0, a1, y, p) => cajaF(c, a0 - 0.05, a1 + 0.05, y - 0.1, y, p, 0.08, 'ladrillo', BD);

  // small window inside a projecting brick frame
  const boxed = (c, a0, a1, y0, y1, p, col) => {
    const d = 0.28, g = 0.13;
    win(c, a0, a1, y0, y1, p, col);
    cajaF(c, a0 - g, a1 + g, y0 - g, y0, p, d, 'ladrillo', BL);
    cajaF(c, a0 - g, a1 + g, y1, y1 + g, p, d, 'ladrillo', BL);
    cajaF(c, a0 - g, a0, y0, y1, p, d, 'ladrillo', BL);
    cajaF(c, a1, a1 + g, y0, y1, p, d, 'ladrillo', BL);
  };

  // pointed gable standing on the parapet
  const gable = (c, m, w, p) => {
    const y0 = HP, y1 = 20.75, h = 0.12, q = p + 0.35;
    const A = (a, y) => pt(c, a, y, p), B = (a, y) => pt(c, a, y, q);
    cuad(A(m - w, y0), A(m + w, y0), A(m + h, y1), A(m - h, y1), 'ladrillo', BR);
    cuad(B(m - w, y0), B(m + w, y0), B(m + h, y1), B(m - h, y1), 'ladrillo', BR);
    cuad(A(m - w, y0), B(m - w, y0), B(m - h, y1), A(m - h, y1), 'ladrillo', BD);
    cuad(A(m + w, y0), B(m + w, y0), B(m + h, y1), A(m + h, y1), 'ladrillo', BD);
    cuad(A(m - h, y1), A(m + h, y1), B(m + h, y1), B(m - h, y1), 'ladrillo', BD);
    // little square niche
    cajaF(c, m - 0.3, m + 0.3, y0 + 0.02, y0 + 0.58, p, 0.1, 'ladrillo', BD);
    pano(c, m - 0.18, m + 0.18, y0 + 0.13, y0 + 0.46, p - 0.11, 'liso', 0x3a2a26);
  };

  // window with a segmental arch on top
  const arched = (c, a0, a1, y0, y1, p, col) => {
    win(c, a0, a1, y0, y1, p, col, 2, 2);
    const n = 6, w = a1 - a0, r = 0.36;
    const f = k => 0.03 + r * (1 - Math.pow(2 * k / n - 1, 2));
    for (let k = 0; k < n; k++) {
      const u0 = a0 + w * k / n, u1 = a0 + w * (k + 1) / n;
      const q = p - 0.03, q2 = p - 0.06;
      cuad(pt(c, u0, y1, q), pt(c, u1, y1, q), pt(c, u1, y1 + f(k + 1), q), pt(c, u0, y1 + f(k), q), 'vidrio', col);
      cuad(pt(c, u0, y1 + f(k), q2), pt(c, u1, y1 + f(k + 1), q2), pt(c, u1, y1 + f(k + 1) + 0.09, q2), pt(c, u0, y1 + f(k) + 0.09, q2), 'liso', DK);
    }
  };

  // projecting brick balcony
  const balcon = (c, a0, a1, y, p, d) => {
    const g = 0.12, top = y + 0.62;
    cajaF(c, a0, a1, y - 0.2, y, p, d, 'ladrillo', BL);
    if (c === 'frente') caja(a0, a1, y, top, p - d, p - d + g, 'ladrillo', BL);
    else caja(p - d, p - d + g, y, top, a0, a1, 'ladrillo', BL);
    cajaF(c, a0, a0 + g, y, top, p, d - g, 'ladrillo', BL);
    cajaF(c, a1 - g, a1, y, top, p, d - g, 'ladrillo', BL);
    baranda(c, a0 + 0.04, a1 - 0.04, top, p - d + 0.07, {alto: 0.38, color: DK, cada: 0.2});
  };

  // ---------- main facade ----------
  const F = 'frente';
  for (let i = 0; i < N; i++) {
    const b = base(i), g0 = i === 0;
    const mk = g0 ? WH : DK, nx = g0 ? 3 : 2, ny = g0 ? 4 : 1;
    // gable column near the corner
    if (i === 6) arched(F, 4.4, 6.0, b + 0.45, b + 1.8, 0, 0x74879a);
    else { win(F, 4.4, 6.0, b + 0.7, b + 2.15, 0, vid(i, 1), nx, ny, mk); sill(F, 4.4, 6.0, b + 0.7, 0); }
    // narrow column
    win(F, 7.8, 8.95, b + 0.85, b + 2.05, 0, vid(i, 2), g0 ? 3 : 1, g0 ? 4 : 2, mk);
    sill(F, 7.8, 8.95, b + 0.85, 0);
    // narrow column right of the balconies
    win(F, 16.6, 17.75, b + 0.85, b + 2.05, 0, vid(i, 3), g0 ? 3 : 1, g0 ? 4 : 2, mk);
    sill(F, 16.6, 17.75, b + 0.85, 0);
    // wide column
    win(F, 18.5, 20.0, b + 0.65, b + 2.15, 0, vid(i, 4), nx, ny, mk);
    sill(F, 18.5, 20.0, b + 0.65, 0);
    // right gable column
    if (i === 6) arched(F, 20.8, 22.2, b + 0.1, b + 1.85, 0, 0x8b9aa8);
    else win(F, 20.8, 22.2, b + (g0 ? 0.1 : 0.3), b + 2.15, 0, vid(i, 5), 2, g0 ? 4 : 1, mk);
  }
  // framed little windows and wrap-around corner window
  boxed(F, 2.1, 2.8, base(4) + 1.0, base(4) + 1.85, 0, 0x5d6975);
  boxed(F, 2.1, 2.8, base(3) + 1.0, base(3) + 1.85, 0, 0x5d6975);
  win(F, XL, 2.7, base(6) + 0.55, base(6) + 2.15, 0, 0x5f83ad, 2, 1);
  win('izq', 0, 1.5, base(6) + 0.55, base(6) + 2.15, XL, 0x5f83ad, 2, 1);
  sill(F, XL + 0.05, 2.7, base(6) + 0.55, 0);
  gable(F, 5.2, 1.25, 0);
  gable(F, 21.5, 1.25, 0);
  balcon(F, 20.55, 22.45, base(6), 0, 0.9);

  // recessed balconies
  caja(12.75, 13.1, 0, HP, 0, RZ, 'ladrillo', BR);
  const bays = [[10.2, 12.75], [13.1, 15.8]];
  for (let k = 0; k < 2; k++) {
    const a0 = bays[k][0], a1 = bays[k][1];
    for (let i = 0; i < N; i++) {
      const b = base(i);
      if (i > 0) {
        caja(a0, a1, b - 0.2, b, 0.15, RZ, 'concreto', 0xa59a8f);
        caja(a0, a1, b - 0.3, b + 0.5, 0, 0.15, 'ladrillo', BR);
        caja(a0, a1, b + 0.5, b + 0.58, 0, 0.15, 'ladrillo', BD);
        baranda(F, a0 + 0.03, a1 - 0.03, b + 0.58, 0.08, {alto: 0.42, color: DK, cada: 0.22});
        win(F, a0 + 0.2, a1 - 0.2, b + 0.08, b + 2.15, RZ, vid(i, k + 6), 3, 1);
      }
    }
    caja(a0, a1, 0, B0, 0.05, RZ, 'concreto', 0x9b948a);
  }
  // ground floor: living-room glazing and entrance
  win(F, 10.4, 12.55, B0 + 0.3, B0 + 2.15, RZ, 0xa7b0b4, 4, 4, WH);
  win(F, 13.3, 14.4, B0 + 0.3, B0 + 2.15, RZ, 0xa7b0b4, 2, 4, WH);
  win(F, 14.55, 15.6, B0 + 0.02, B0 + 2.2, RZ, 0x39434a, 2, 1);
  caja(14.6, 15.55, 0, 0.15, -0.35, 0.05, 'concreto', 0x9b948a);

  // chimney / stair volume above the balconies
  caja(13.1, 15.9, H, 20.7, RZ + 0.25, 4.6, 'ladrillo', BR);
  caja(13.05, 15.95, 20.7, 20.85, RZ + 0.2, 4.65, 'concreto', 0x9a9288);
  caja(14.8, 15.9, 20.85, 21.4, 2.2, 3.4, 'ladrillo', BD);
  caja(14.75, 15.95, 21.4, 21.5, 2.15, 3.45, 'concreto', 0x77716b);

  // ---------- left facade ----------
  const L = 'izq';
  for (let i = 0; i < N; i++) {
    const b = base(i);
    // near block, gable column
    if (i === 6) arched(L, 5.7, 7.1, b + 0.1, b + 1.85, XL, 0x586b7e);
    else win(L, 5.7, 7.1, b + (i === 5 ? 0.1 : 0.45), b + 2.15, XL, i === 5 ? 0x4c586a : vid(i, 1), 2, 1);
    // near block, corner column
    if (i === 6 || i === 2) boxed(L, 2.3, 3.0, b + 1.0, b + 1.85, XL, 0x5d6975);
    else if (i > 0) { win(L, 1.6, 3.2, b + 0.7, b + 2.15, XL, vid(i, 2), 2, 1); sill(L, 1.6, 3.2, b + 0.7, XL); }
    else win(L, 1.6, 3.2, b + 0.85, b + 2.0, XL, 0x56616b, 3, 1);
    // recessed middle section
    win(L, 8.2, 9.05, b + 0.5, b + 2.15, XI, vid(i, 3), 1, 1);
    win(L, 9.3, 10.6, b + 0.7, b + 2.15, XI, i === 5 ? 0x8a5a86 : vid(i, 4), 2, 1);
    sill(L, 9.3, 10.6, b + 0.7, XI);
    win(L, 11.35, 12.1, b + 1.0, b + 2.05, XI, vid(i, 5), 1, 1);
    win(L, 12.4, 13.65, b + 0.6, b + 2.15, XI, vid(i, 7), 2, 1);
    sill(L, 12.4, 13.65, b + 0.6, XI);
    // far block
    if (i === 5 || i === 3) boxed(L, 14.6, 15.3, b + 1.0, b + 1.85, XL, 0x5d6975);
    if (i === 6) arched(L, 16.2, 17.6, b + 0.1, b + 1.85, XL, 0x586b7e);
    else win(L, 16.2, 17.6, b + 0.45, b + 2.15, XL, vid(i, 8), 2, 1);
    if (i < 6) { win(L, 18.8, 20.2, b + 0.7, b + 2.15, XL, vid(i, 9), 2, 1); sill(L, 18.8, 20.2, b + 0.7, XL); }
    else win(L, 19.4, ZB, b + 0.55, b + 2.15, XL, 0x5f83ad, 2, 1);
  }
  gable(L, 6.4, 1.3, XL);
  gable(L, 16.9, 1.3, XL);
  balcon(L, 5.45, 7.35, base(6), XL, 0.7);
  balcon(L, 15.95, 17.85, base(6), XL, 0.7);
  // side chimneys
  caja(XI, 2.9, H, 20.9, 12.9, 13.95, 'ladrillo', BR);
  caja(XI, 2.95, 20.9, 21.0, 12.85, 14.0, 'ladrillo', BD);
  caja(XI + 0.3, 3.2, H, 20.3, 9.6, 10.8, 'ladrillo', BR);
  caja(XI + 0.25, 3.25, 20.3, 20.4, 9.55, 10.85, 'ladrillo', BD);

  // black downpipes
  const tubo = (c, a, p) => cajaF(c, a, a + 0.09, 0, H - 0.2, p, 0.09, 'metal', 0x33302e);
  tubo(F, 7.1, 0);
  tubo(F, 18.05, 0);
  tubo(L, 11.0, XI);
  tubo(L, 13.8, XI);
  tubo(L, 4.4, XL);

  // ---------- back ----------
  for (let i = 0; i < N; i++) {
    const b = base(i);
    const xs = [[2.2, 3.7], [5.0, 5.9], [7.2, 8.7], [9.9, 11.2]];
    xs.forEach((w, k) => win('fondo', w[0], w[1], b + (k === 1 ? 1.0 : 0.7), b + 2.1, ZB, vid(i, k + 2), k === 1 ? 1 : 2, 1));
    const xb = [[13.0, 14.4], [15.6, 16.5], [17.8, 19.3], [20.6, 22.0]];
    xb.forEach((w, k) => win('fondo', w[0], w[1], b + (k === 1 ? 1.0 : 0.7), b + 2.1, ZC, vid(i, k + 5), k === 1 ? 1 : 2, 1));
    win('der', 19.0, 19.9, b + 1.0, b + 2.0, XC, vid(i, 3), 1, 1);
  }

  // rooftop tank room
  caja(8.0, 11.2, H, 20.6, 10.5, 13.8, 'ladrillo', BR);
  caja(7.9, 11.3, 20.6, 20.75, 10.4, 13.9, 'concreto', 0x9a9288);
  pano('frente', 9.1, 10.0, H + 0.02, H + 1.6, 10.48, 'metal', 0x4a4744);
  caja(18.2, 19.4, H, 20.4, 9.0, 10.1, 'ladrillo', BR);
  caja(18.15, 19.45, 20.4, 20.5, 8.95, 10.15, 'ladrillo', BD);
}
