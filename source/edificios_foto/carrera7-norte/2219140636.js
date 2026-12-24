export const medidas = { ancho: 10.7, fondo: 40.0, alto: 18.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa9654a, B2 = 0x96543d, BC = 0xb87a5c, BD = 0x7d4030;
  const M = 0x2b2523, G = 0x3d4a58, GL = 0x9fadb3, GD = 0x2c3238, W = 0xa8733f, WD = 0x6e4522;
  const C = 0xb9a99a, R = 0x8a7a70;
  const X = 10.6, F = 2.7, Y1 = 5.6, H = 1.8, T = 15.9, P = 16.7;
  const L = 'ladrillo';

  // ---------- main volumes ----------
  caja(1.7, 5.3, 0, T, 1.95, 5.5, L, B);            // left bay
  caja(1.5, 10, 0, T, 5.5, 8.8, L, B);              // front body
  caja(1.5, 9.2, 0, 17.3, 8.8, 14, L, B);           // second body
  caja(9.2, X, 3.9, 17.3, 8.8, 14, L, B2);
  caja(9.2, X, 0, 3.9, 8.8, 9.5, L, B2);
  caja(1.05, 8.4, 0, T, 14, 26, L, B);              // central body
  caja(8.4, X, 3.9, 14, 14, 18.2, L, B2);           // stepped terraces
  caja(8.4, 9.2, 0, 3.9, 14, 18.2, L, B2);
  caja(8.4, X, 0, 3.9, 18.2, 26, L, B2);            // podium
  caja(0.5, X, 0, 16, 26, 34.7, L, B);              // rear block
  caja(5.2, X, 0, 16, 34.7, 37.1, L, B);
  // underside of the entrance overhang
  cuad([9.2, 3.9, 9.5], [X, 3.9, 9.5], [X, 3.9, 18.2], [9.2, 3.9, 18.2], 'liso', C);

  // roof surfaces
  techo(1.95, 5.2, 2.2, 5.5, T + 0.02, 'concreto', R);
  techo(1.75, 9.75, 5.5, 8.8, T + 0.02, 'concreto', R);
  techo(1.75, X - 0.25, 9.05, 13.75, 17.32, 'concreto', R);
  techo(1.3, 8.15, 14, 26, T + 0.02, 'concreto', R);
  techo(0.75, X - 0.25, 26.25, 34.45, 16.02, 'concreto', R);
  techo(5.45, X - 0.25, 34.4, 36.85, 16.03, 'concreto', R);

  // parapets
  caja(1.7, 3.9, T, 16.4, 1.95, 2.17, L, BC);
  caja(1.7, 1.92, T, 16.4, 2.17, 5.5, L, BC);
  caja(1.5, 1.72, T, 16.4, 5.5, 8.8, L, B);
  baranda('frente', 1.75, 3.9, 16.4, 2.05, {alto: 0.75, color: M, cada: 0.16});
  baranda('izq', 2.05, 5.5, 16.4, 1.8, {alto: 0.75, color: M, cada: 0.16});
  caja(9.78, 10, T, P, 4.55, 8.8, L, B2);
  caja(1.05, 1.27, T, 16.5, 14, 26, L, B);
  caja(8.18, 8.4, T, 16.5, 14, 26, L, B2);
  caja(1.5, 1.72, 17.3, 17.7, 8.8, 14, L, B);
  caja(X - 0.22, X, 17.3, 17.7, 8.8, 14, L, B2);
  caja(1.72, X - 0.22, 17.3, 17.7, 13.78, 14, L, B);
  caja(0.5, 0.72, 16, 16.6, 26, 34.7, L, B);
  caja(X - 0.22, X, 16, 16.6, 26, 37.1, L, B2);
  caja(0.72, 5.2, 16, 16.6, 34.48, 34.7, L, B);
  caja(5.2, X - 0.22, 16, 16.6, 36.88, 37.1, L, B);
  caja(0.72, X - 0.22, 16, 16.6, 26, 26.22, L, B);

  // tall pier and its vent, second chimney on the left
  caja(3.9, 5.3, T, 18.8, 1.95, 4.6, L, BC);
  pano('der', 3.5, 4.35, 17.7, 18.4, 5.32, 'liso', 0x2a211e);
  caja(1.5, 2.9, T, 18.7, 7.2, 8.8, L, B);
  pano('frente', 1.8, 2.6, 17.7, 18.3, 7.18, 'liso', 0x2a211e);

  // ---------- left bay: corner windows ----------
  for (let i = -1; i < 4; i++) {
    const y = i < 0 ? 2.75 : Y1 + F * i, h = i < 0 ? 1.65 : H;
    ventana('frente', 1.7, 3.8, y, y + h, 1.95, {vidrio: i === 2 ? 0xb9c4c6 : GL, marco: M, grosor: 0.05, saliente: 0.04});
    ventana('izq', 1.95, 4.4, y, y + h, 1.7, {vidrio: i === 2 ? 0xb9c4c6 : GL, marco: M, grosor: 0.05, saliente: 0.04, nx: 2});
    pano('frente', 1.7, 3.8, y - 0.12, y, 1.93, L, BC);
    pano('izq', 1.95, 4.4, y - 0.12, y, 1.68, L, BC);
  }

  // ---------- right bay ----------
  // ground floor wall and garage recess
  caja(5.3, 10, 1.85, 4.6, 5.0, 5.5, L, B2);
  caja(5.3, 5.8, 0, 1.85, 5.0, 5.5, L, B2);
  caja(9.2, 10, 0, 1.85, 5.0, 5.5, L, B2);
  cuad([5.8, 1.85, 5.0], [9.2, 1.85, 5.0], [9.2, 1.85, 5.5], [5.8, 1.85, 5.5], 'liso', M);
  pano('frente', 5.8, 9.2, 0, 1.85, 5.47, 'liso', W);
  pano('frente', 5.8, 9.2, 1.72, 1.85, 5.44, 'metal', 0x1c1a19);
  const gw = 1.7, gh = 1.72;
  for (let s = 0.16; s < gw + gh - 0.05; s += 0.17) {
    const u0 = Math.max(0, s - gh), u1 = Math.min(gw, s), v0 = s - u0, v1 = s - u1, t = 0.018;
    const a = Math.max(0, v0 - t), b = Math.max(0, v1 - t);
    cuad([5.8 + u0, a, 5.45], [5.8 + u1, b, 5.45], [5.8 + u1, b + t, 5.45], [5.8 + u0, a + t, 5.45], 'liso', WD);
    cuad([9.2 - u0, a, 5.45], [9.2 - u1, b, 5.45], [9.2 - u1, b + t, 5.45], [9.2 - u0, a + t, 5.45], 'liso', WD);
  }
  pano('frente', 7.48, 7.52, 0, 1.72, 5.44, 'liso', WD);
  // ground window
  ventana('frente', 6.2, 6.7, 2.7, 4.5, 5.0, {vidrio: 0x7f8d86, marco: M, ny: 2});
  ventana('frente', 6.7, 8.65, 2.7, 4.5, 5.0, {vidrio: 0x93a197, marco: M});
  ventana('frente', 8.65, 9.1, 2.7, 4.5, 5.0, {vidrio: 0x7f8d86, marco: M, ny: 2});
  caja(6.15, 9.15, 2.58, 2.7, 4.93, 5.0, L, BD);
  aviso('frente', 9.2, 9.85, 3.95, 4.2, 4.97, 'Nº 152', {fondo: B2, tinta: 0xd0c4b8});
  aviso('frente', 9.2, 9.85, 3.65, 3.9, 4.97, 'EDIFICIO', {fondo: B2, tinta: 0xd0c4b8});
  caja(7.55, 7.8, 2.2, 2.32, 4.85, 5.0, 'metal', 0xd8d8d4);

  // projecting upper bay with chamfered left corner
  caja(5.3, 10, 4.6, T, 5.2, 5.5, L, B);
  caja(6.4, 10, 4.6, P, 4.3, 4.55, L, BC);
  caja(6.4, 10, 4.6, T, 4.55, 5.2, L, B);
  cuad([5.7, 4.6, 5.2], [6.4, 4.6, 4.3], [6.4, P, 4.3], [5.7, P, 5.2], L, B);
  cuad([5.7, 4.6, 5.2], [6.4, 4.6, 4.3], [10, 4.6, 4.3], [10, 4.6, 5.2], 'liso', C);
  cuad([5.7, T + 0.01, 5.2], [6.4, T + 0.01, 4.3], [6.4, T + 0.01, 5.2], [6.05, T + 0.01, 5.2], 'concreto', R);
  const ch = (t, o, y) => [5.7 + 0.7 * t - 0.79 * o, y, 5.2 - 0.9 * t - 0.61 * o];
  const chq = (t0, t1, y0, y1, o, m, c) => cuad(ch(t0, o, y0), ch(t1, o, y0), ch(t1, o, y1), ch(t0, o, y1), m, c);
  for (let i = 0; i < 4; i++) {
    const y = Y1 + F * i, v = i === 3 ? GL : i === 0 ? GD : G;
    ventana('frente', 6.4, 9.03, y, y + H, 4.3, {vidrio: v, marco: M, nx: i === 2 ? 1 : 2});
    ventana('frente', 9.03, 9.5, y, y + H, 4.3, {vidrio: v, marco: M});
    chq(0.08, 1, y, y + H, 0.03, 'metal', M);
    chq(0.17, 0.92, y + 0.07, y + H - 0.07, 0.05, 'vidrio', v);
    pano('frente', 6.4, 9.5, y - 0.13, y, 4.28, L, 0xc58b6c);
    chq(0.08, 1, y - 0.13, y, 0.03, L, 0xc58b6c);
  }

  // toothed brick corners
  for (let y = 2.5; y < 18.6; y += 0.3) caja(5.22, 5.37, y, y + 0.15, 1.93, 2.08, L, BD);
  for (let y = 4.65; y < P - 0.15; y += 0.3) caja(9.92, 10.07, y, y + 0.15, 4.26, 4.41, L, BD);

  // ---------- pergola and glazed penthouse on the terrace ----------
  ventana('frente', 5.6, 9.6, T + 0.05, 17.25, 8.8, {vidrio: 0x8fa3ad, marco: M, nx: 4});
  baranda('frente', 6.45, 9.95, P, 4.45, {alto: 0.6, color: M, vidrio: 0xa9bcc4});
  for (let i = 0; i < 5; i++) {
    const x = 5.8 + i * 0.98;
    caja(x, x + 0.09, T, 17.4, 5.3, 5.39, 'metal', 0x5a3a2c);
    // sloping beam
    cuad([x, 17.3, 4.7], [x, 17.45, 4.7], [x, 18.25, 8.8], [x, 18.1, 8.8], 'liso', 0x3f2b24);
    cuad([x + 0.09, 17.3, 4.7], [x + 0.09, 17.45, 4.7], [x + 0.09, 18.25, 8.8], [x + 0.09, 18.1, 8.8], 'liso', 0x3f2b24);
    inclinado(x, x + 0.09, 17.45, 4.7, 18.25, 8.8, 'liso', 0x3f2b24);
    cuad([x, 17.3, 4.7], [x + 0.09, 17.3, 4.7], [x + 0.09, 17.45, 4.7], [x, 17.45, 4.7], 'liso', 0x3f2b24);
  }
  caja(5.7, 9.9, 17.28, 17.4, 5.28, 5.4, 'liso', 0x5a3a2c);
  inclinado(5.7, 9.9, 17.5, 4.9, 18.27, 8.8, 'vidrio', 0xa9bcc4);
  caja(5.6, 9.95, 17.3, 18.2, 8.8, 9.0, L, B);

  // ---------- front garden wall and fence, following the oblique lot line ----------
  const fz = x => (x - 1.7) * 0.5111 + 0.06;
  const xa = 1.74, xb = 5.28, wy = 2.35;
  cuad([xa, 0, fz(xa)], [xb, 0, fz(xb)], [xb, wy, fz(xb)], [xa, wy, fz(xa)], L, B2);
  cuad([xa, 0, fz(xa)], [xa, 0, 1.96], [xa, wy, 1.96], [xa, wy, fz(xa)], L, B2);
  cuad([xa, wy, fz(xa)], [xb, wy, fz(xb)], [xb, wy, 1.96], [xa, wy, 1.96], L, BD);
  for (const y of [2.5, 3.45])
    cuad([xa, y, fz(xa) + 0.03], [xb, y, fz(xb) + 0.03], [xb, y + 0.09, fz(xb) + 0.03], [xa, y + 0.09, fz(xa) + 0.03], 'metal', M);
  for (let i = 0; i < 24; i++) {
    const x = xa + i * 0.148;
    caja(x, x + 0.05, wy, 3.7, fz(x) + 0.01, fz(x) + 0.06, 'metal', M);
  }
  for (let i = 0; i < 12; i++) {
    const z = 0.12 + i * 0.15;
    caja(xa, xa + 0.05, wy, 3.7, z, z + 0.05, 'metal', M);
  }
  caja(xa, xa + 0.04, 2.5, 2.59, 0.1, 1.96, 'metal', M);
  caja(xa, xa + 0.04, 3.45, 3.54, 0.1, 1.96, 'metal', M);

  // ---------- entrance on the right side ----------
  for (let i = 0; i < 6; i++) caja(10, X, 0, 0.18 * (i + 1), 4.75 + i * 0.35, 8.8, L, i % 2 ? 0x8d5a48 : 0x99634f);
  caja(9.2, X, 0, 1.08, 9.5, 18.2, L, 0x8d5a48);
  ventana('der', 10.0, 11.0, 1.9, 3.5, 9.2, {vidrio: GD, marco: M, nx: 2});
  ventana('der', 12.0, 14.6, 1.1, 3.5, 9.2, {vidrio: 0x1f2326, marco: M, nx: 3});
  caja(9.9, X, 1.08, 1.55, 9.5, 11.6, L, B2);
  caja(9.98, X - 0.08, 1.55, 1.95, 9.6, 11.5, 'liso', 0x58702f);
  caja(X - 0.3, X, 1.08, 3.9, 17.9, 18.2, L, B2);

  // ---------- right side: small windows, vents, downpipe ----------
  for (let i = 0; i < 5; i++) {
    const y = Y1 + F * i;
    if (i < 4) {
      ventana('der', 10.4, 11.15, y + 0.4, y + 1.35, X, {vidrio: GD, marco: M, nx: 2});
      caja(X, X + 0.08, y + 1.5, y + 1.68, 10.2, 10.4, 'metal', 0x2a2422);
      pano('der', 10.0, 10.2, y - 0.6, y - 0.35, X + 0.02, 'metal', 0x4a332b);
      // terrace-side openings with brick balconies
      if (i < 3) {
        ventana('der', 14.6, 17.6, y - 0.1, y + H, X, {vidrio: GD, marco: M, nx: 3});
        caja(X, X + 0.09, y - 0.75, y + 0.2, 14.4, 17.8, L, BC);
      }
    }
  }
  caja(X, X + 0.08, 3.9, 17.6, 11.9, 12.0, 'metal', 0x4a2c24);
  baranda('der', 14.1, 18.1, 14, X - 0.1, {alto: 0.9, color: M, cada: 0.16});
  ventana('der', 14.8, 17.4, 14.05, 15.7, 8.4, {vidrio: G, marco: M, nx: 3});

  // cylindrical stair tower
  const cx = 9.3, cz = 19.4, r = 1.25, n = 18, ct = 14.6;
  const pt = (k, q, y) => [cx + q * Math.cos(k * 2 * Math.PI / n), y, cz + q * Math.sin(k * 2 * Math.PI / n)];
  for (let k = 0; k < n; k++) {
    cuad(pt(k, r, 3.9), pt(k + 1, r, 3.9), pt(k + 1, r, ct), pt(k, r, ct), L, 0xa85f42);
    cuad(pt(k, r + 0.03, ct - 0.2), pt(k + 1, r + 0.03, ct - 0.2), pt(k + 1, r + 0.03, ct), pt(k, r + 0.03, ct), L, BD);
    cuad(pt(k, r - 0.08, ct + 0.85), pt(k + 1, r - 0.08, ct + 0.85), pt(k + 1, r - 0.08, ct + 0.92), pt(k, r - 0.08, ct + 0.92), 'metal', M);
    for (let j = 0; j < 2; j++) {
      const q = pt(k + j / 2, r - 0.1, 0);
      caja(q[0] - 0.015, q[0] + 0.015, ct, ct + 0.9, q[2] - 0.015, q[2] + 0.015, 'metal', M);
    }
  }
  for (let k = 0; k < n; k += 2)
    cuad([cx, ct, cz], pt(k, r, ct), pt(k + 1, r, ct), pt(k + 2, r, ct), 'concreto', R);
  caja(8.4, cx, 3.9, ct - 0.1, 18.4, 20.4, L, B2);

  // podium terrace railing
  baranda('der', 18.2, 25.9, 3.9, X - 0.06, {alto: 1.1, color: M, cada: 0.16});

  // courtyard and rear block
  for (let i = 0; i < 4; i++) {
    const y = Y1 + F * i - (i === 0 ? 0.4 : 0);
    ventana('der', 21.2, 22.6, y, y + 1.6, 8.4, {vidrio: G, marco: M, nx: 2});
    ventana('der', 23.4, 25.0, y, y + 1.6, 8.4, {vidrio: G, marco: M, nx: 2});
    ventana('frente', 8.75, 10.3, y - 0.1, y + H, 26, {vidrio: G, marco: M, nx: 2});
    if (i > 0) {
      caja(8.4, X, y - 0.8, y + 0.15, 25.2, 26, L, BC);
      cuad([8.4, y - 0.8, 25.2], [X, y - 0.8, 25.2], [X, y - 0.8, 26], [8.4, y - 0.8, 26], 'liso', C);
      if (i === 3) baranda('frente', 8.45, X - 0.05, y + 0.15, 25.25, {alto: 0.6, color: M, cada: 0.16});
    }
    ventana('der', 28, 29.4, y, y + 1.5, X, {vidrio: G, marco: M, nx: 2});
    ventana('der', 32, 33.4, y, y + 1.5, X, {vidrio: G, marco: M, nx: 2});
  }

  // left side: small windows
  for (let i = 0; i < 5; i++) {
    const y = i === 0 ? 2.9 : Y1 + F * (i - 1) + 0.2;
    ventana('izq', 10, 11.1, y, y + 1.3, 1.5, {vidrio: G, marco: M, nx: 2});
    ventana('izq', 16, 17.4, y, y + 1.3, 1.05, {vidrio: G, marco: M, nx: 2});
    ventana('izq', 21, 22.4, y, y + 1.3, 1.05, {vidrio: G, marco: M, nx: 2});
    ventana('izq', 29, 30.6, y, y + 1.3, 0.5, {vidrio: G, marco: M, nx: 2});
    // rear facade
    ventana('fondo', 1.2, 4.4, y - 0.1, y + 1.5, 34.7, {vidrio: G, marco: M, nx: 3});
    ventana('fondo', 6.1, 9.7, y - 0.1, y + 1.5, 37.1, {vidrio: G, marco: M, nx: 3});
    pano('fondo', 1.2, 4.4, y - 0.24, y - 0.1, 34.72, L, BC);
    pano('fondo', 6.1, 9.7, y - 0.24, y - 0.1, 37.12, L, BC);
  }

  // rooftop machine room
  caja(3, 6.5, T, 18.0, 17, 21, L, B);
  techo(2.95, 6.55, 16.95, 21.05, 18.02, 'concreto', R);
  pano('der', 18.4, 19.3, T + 0.02, 17.7, 6.52, 'metal', 0x4b4643);
}
