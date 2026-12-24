export const medidas = { ancho: 23.5, fondo: 23.9, alto: 26.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb67d61, PALE = 0xc6a48c, DARKBR = 0x9a6249, ORANGE = 0xb87551;
  const FR = 0x34322f, GL = 0x5f6c70, BLIND = 0xc3c8c6, BRONZE = 0x3a2c24, CONC = 0xa39a8c;
  const Y0 = 3.0, H = 2.75, N = 7, ROOF = 22.3, TOP = 23.1;

  // Main volume outline
  const B = [0.2, 5.6], A = [5.45, 4.35], P1 = [7.4, 1.1], P2 = [9.8, 0.8], P3 = [15.2, 2.95];
  const P4 = [15.2, 3.7], P5 = [17.2, 3.7], E1 = [17.2, 22.9], D = [9.0, 22.8], C = [5.0, 23.7];

  // Oblique wall helper: s = metres along the wall, o = outward offset
  function wall(P, Q){
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const pt = (s, y, o) => [P[0] + ux * s + uz * o, y, P[1] + uz * s - ux * o];
    const q = (s0, s1, y0, y1, o, m, c) =>
      cuad(pt(s0, y0, o), pt(s1, y0, o), pt(s1, y1, o), pt(s0, y1, o), m, c);
    const flat = (s0, s1, y, o0, o1, m, c) =>
      cuad(pt(s0, y, o0), pt(s1, y, o0), pt(s1, y, o1), pt(s0, y, o1), m, c);
    const end = (s, y0, y1, o0, o1, m, c) =>
      cuad(pt(s, y0, o0), pt(s, y0, o1), pt(s, y1, o1), pt(s, y1, o0), m, c);
    const box = (s0, s1, y0, y1, o0, o1, m, c) => {
      q(s0, s1, y0, y1, o1, m, c);
      flat(s0, s1, y1, o0, o1, m, c);
      flat(s0, s1, y0, o0, o1, m, c);
      end(s0, y0, y1, o0, o1, m, c);
      end(s1, y0, y1, o0, o1, m, c);
    };
    return { L, q, flat, end, box };
  }

  // Window on an oblique wall; blind = fraction covered by a pale blind
  function win(w, s0, s1, y0, y1, nx, blind){
    const t = 0.07, ym = y1 - (y1 - y0) * blind;
    if (blind < 1) w.q(s0, s1, y0, ym, 0.02, 'vidrio', GL);
    if (blind > 0) w.q(s0, s1, ym, y1, 0.02, 'vidrio', BLIND);
    w.q(s0, s1, y0, y0 + t, 0.05, 'metal', FR);
    w.q(s0, s1, y1 - t, y1, 0.05, 'metal', FR);
    w.q(s0, s0 + t, y0, y1, 0.05, 'metal', FR);
    w.q(s1 - t, s1, y0, y1, 0.05, 'metal', FR);
    for (let i = 1; i < nx; i++){
      const s = s0 + (s1 - s0) * i / nx;
      w.q(s - 0.025, s + 0.025, y0, y1, 0.05, 'metal', FR);
    }
    w.box(s0 - 0.08, s1 + 0.08, y0 - 0.13, y0, 0, 0.09, 'ladrillo', DARKBR);
  }

  // Horizontal slab with the outline of the main volume
  function slab(y, m, c){
    const v = p => [p[0], y, p[1]];
    cuad(v(B), v(A), v(D), v(C), m, c);
    cuad(v(A), v(P1), v(P2), v(D), m, c);
    cuad(v(P2), v(P3), v([15.2, 22.88]), v(D), m, c);
    cuad(v(P4), v(P5), v(E1), v([15.2, 22.88]), m, c);
  }

  // Inner core and slabs
  caja(10, 15, 0, 22.25, 5, 22, 'concreto', CONC);
  slab(Y0, 'concreto', 0xb0a596);
  slab(ROOF, 'concreto', 0x8f8a82);

  const wl = wall(B, A), wb = wall(A, P1), wp = wall(P1, P2), wo = wall(P2, P3);
  const wr = wall(P3, P4), wt = wall(P4, P5), we = wall(P5, E1);
  const wf = wall(E1, D), wg = wall(D, C), ws = wall(C, B);

  // Upper walls
  wl.q(0, wl.L, Y0, TOP, 0, 'ladrillo', BR);
  wp.q(0, wp.L, Y0, TOP, 0, 'ladrillo', PALE);
  wo.q(0, wo.L, Y0, TOP, 0, 'ladrillo', PALE);
  wr.q(0, wr.L, Y0, TOP, 0, 'ladrillo', BR);
  wt.q(0, wt.L, Y0, ROOF, 0, 'ladrillo', ORANGE);
  we.q(0, we.L, Y0, TOP, 0, 'ladrillo', ORANGE);
  wf.q(0, wf.L, 0, TOP, 0, 'ladrillo', BR);
  wg.q(0, wg.L, 0, TOP, 0, 'ladrillo', BR);
  ws.q(0, ws.L, 0, TOP, 0, 'ladrillo', BR);

  // Parapet copings
  [wl, wb, wp, wo, wr, we, wf, wg, ws].forEach(w =>
    w.box(0, w.L, TOP, TOP + 0.1, -0.22, 0.04, 'ladrillo', DARKBR));

  // Soldier course along the overhang
  [wl, wb, wp, wo].forEach(w => w.q(0, w.L, Y0, Y0 + 0.22, 0.015, 'ladrillo', DARKBR));
  wt.q(0, wt.L, Y0, Y0 + 0.22, 0.015, 'ladrillo', DARKBR);

  // Left wing: two window columns
  for (let i = 0; i < N; i++){
    const y = Y0 + i * H;
    const bl = i === 0 ? 0.45 : (i === 1 ? 0.8 : 1);
    win(wl, 0.45, 2.35, y + 0.85, y + 2.5, 2, i === 1 ? 0.35 : bl);
    win(wl, 2.95, 4.8, y + 0.85, y + 2.5, 2, bl);
  }

  // Recessed balconies on the oblique face
  const b0 = 0.25, b1 = 3.42, dep = -1.3;
  wb.q(0, b0, Y0, TOP, 0, 'ladrillo', BR);
  wb.q(b1, wb.L, Y0, TOP, 0, 'ladrillo', BR);
  wb.q(b0, b1, Y0, Y0 + 0.85, 0, 'ladrillo', BR);
  for (let i = 0; i < N; i++){
    const y = Y0 + i * H, lo = y + 0.85, hi = y + 2.65;
    const next = i === N - 1 ? TOP : y + H + 0.85;
    wb.q(b0, b1, hi, next, 0, 'ladrillo', BR);
    wb.q(b0, b1, lo, hi, dep, 'ladrillo', DARKBR);
    wb.flat(b0, b1, lo, dep, 0, 'concreto', 0x8d7466);
    wb.flat(b0, b1, hi, dep, 0, 'liso', 0xa99a8b);
    wb.end(b0, lo, hi, dep, 0, 'ladrillo', DARKBR);
    wb.end(b1, lo, hi, dep, 0, 'ladrillo', DARKBR);
    // glazed doors at the back of the balcony
    wb.q(b0 + 0.2, b1 - 0.2, lo, hi - 0.15, dep + 0.03, 'vidrio', 0x4d585b);
    for (let k = 0; k <= 4; k++){
      const s = b0 + 0.2 + (b1 - b0 - 0.4) * k / 4;
      wb.q(s - 0.035, s + 0.035, lo, hi - 0.15, dep + 0.06, 'metal', FR);
    }
    // railing
    wb.box(b0, b1, lo + 0.68, lo + 0.73, -0.1, -0.05, 'metal', 0x25262a);
    wb.q(b0, b1, lo + 0.07, lo + 0.1, -0.07, 'metal', 0x25262a);
    for (let k = 1; k < 22; k++){
      const s = b0 + (b1 - b0) * k / 22;
      wb.q(s - 0.012, s + 0.012, lo, lo + 0.7, -0.07, 'metal', 0x25262a);
    }
    wb.box(b0, b1, lo - 0.08, lo, 0, 0.05, 'ladrillo', DARKBR);
  }

  // Oblique central face: wide windows beside the right corner
  for (let i = 0; i < N; i++){
    const y = Y0 + i * H;
    win(wo, 2.6, 5.45, y + 0.7, y + 2.5, 2, i < 4 ? 0.85 : 0.3);
  }

  // Slim tower beside it, rising above the roof
  caja(15.2, 17.2, ROOF, 25.0, 3.7, 8, 'ladrillo', ORANGE);
  caja(15.15, 17.25, 25.0, 25.12, 3.65, 8.05, 'ladrillo', DARKBR);
  ventana('frente', 15.6, 16.8, 23.1, 24.3, 3.7, {vidrio: 0x9fb0b8, marco: FR});
  ventana('frente', 15.6, 16.8, Y0 + 6 * H + 0.9, Y0 + 6 * H + 2.1, 3.7, {vidrio: 0x9fb0b8, marco: FR});

  // Right section, set back and stepped at the top
  const RT = Y0 + 6 * H;
  caja(17.2, 23.4, Y0, RT, 4.3, 22.9, 'ladrillo', ORANGE);
  cuad([17.2, Y0, 4.3], [23.4, Y0, 4.3], [23.4, Y0, 22.9], [17.2, Y0, 22.9], 'concreto', 0xb0a596);
  techo(17.2, 23.4, 4.3, 22.9, RT + 0.02, 'concreto', 0x8f8a82);
  caja(17.2, 23.4, RT, RT + 0.75, 4.3, 4.5, 'ladrillo', ORANGE);
  caja(23.2, 23.4, RT, RT + 0.75, 4.5, 22.9, 'ladrillo', ORANGE);
  caja(17.2, 23.2, RT, RT + 0.75, 22.7, 22.9, 'ladrillo', ORANGE);
  pano('frente', 17.2, 23.4, Y0, Y0 + 0.22, 4.285, 'ladrillo', DARKBR);
  for (let i = 0; i < 6; i++){
    const y = Y0 + i * H;
    [[17.5, 19.6], [20.6, 22.7]].forEach(c => {
      ventana('frente', c[0], c[1], y + 0.75, y + 2.45, 4.3, {vidrio: i > 2 ? 0x9fb0b8 : GL, marco: FR, nx: 2});
      caja(c[0] - 0.08, c[1] + 0.08, y + 0.6, y + 0.73, 4.21, 4.3, 'ladrillo', DARKBR);
    });
  }
  // Set-back top storey with terrace
  caja(17.2, 21.8, RT, ROOF, 6.6, 21.5, 'ladrillo', ORANGE);
  caja(17.2, 21.95, ROOF, ROOF + 0.2, 6.45, 21.6, 'concreto', CONC);
  ventana('frente', 17.6, 21.4, RT + 0.3, RT + 2.4, 6.6, {vidrio: 0x9fb0b8, marco: FR, nx: 4});
  ventana('der', 9, 12, RT + 0.6, RT + 2.3, 21.8, {vidrio: GL, marco: FR, nx: 3});
  ventana('der', 15, 18, RT + 0.6, RT + 2.3, 21.8, {vidrio: GL, marco: FR, nx: 3});

  // ---------- Ground floor ----------
  const g1 = wall([0.35, 6.2], [5.9, 4.9]);
  const g2 = wall([5.9, 4.9], [8.0, 1.6]);
  const g3 = wall([9.7, 1.7], [15.2, 3.75]);
  g1.q(0, g1.L, 0, Y0, 0, 'ladrillo', BR);
  g2.q(0, g2.L, 0, Y0, 0, 'ladrillo', DARKBR);
  g3.q(0, g3.L, 0, Y0, 0, 'ladrillo', BR);
  cuad([15.2, 0, 3.75], [15.2, 0, 4.7], [15.2, Y0, 4.7], [15.2, Y0, 3.75], 'ladrillo', BR);
  caja(15.2, 23.4, 0, Y0, 4.7, 22.9, 'ladrillo', BR);

  // Garage gates with bronze bars
  [[0.3, 2.7], [3.1, 5.45]].forEach(g => {
    g1.q(g[0], g[1], 0.02, 2.7, 0.02, 'liso', 0x17130f);
    const n = 17;
    for (let k = 0; k <= n; k++){
      const s = g[0] + 0.03 + (g[1] - g[0] - 0.06) * k / n;
      g1.q(s - 0.028, s + 0.028, 0.02, 2.7, 0.07, 'metal', 0x5b4231);
    }
    [0.08, 0.95, 1.8, 2.62].forEach(y => g1.q(g[0], g[1], y, y + 0.07, 0.085, 'metal', BRONZE));
  });

  // Lobby window under the balconies
  win(g2, 0.45, 3.0, 0.95, 2.75, 3, 0);

  // Large brick pier carried down to the ground
  wp.q(0, wp.L, 0, Y0, 0, 'ladrillo', BR);
  cuad([7.4, 0, 1.1], [8.4, 0, 3], [8.4, Y0, 3], [7.4, Y0, 1.1], 'ladrillo', BR);
  cuad([9.8, 0, 0.8], [9.8, 0, 3], [9.8, Y0, 3], [9.8, Y0, 0.8], 'ladrillo', BR);
  // floodlight on the pier
  wp.box(1.15, 1.4, 2.72, 2.9, 0, 0.12, 'metal', 0xc9ccb8);

  // Entrance: window, dark glazed doors, black plinth and step
  win(g3, 0.35, 2.05, 0.95, 2.75, 3, 0);
  g3.q(2.55, 5.05, 0.12, 2.8, 0.03, 'vidrio', 0x2b2a28);
  [2.55, 3.35, 4.2, 4.98].forEach(s => g3.q(s, s + 0.07, 0.12, 2.8, 0.06, 'metal', BRONZE));
  g3.q(2.55, 5.05, 2.72, 2.8, 0.06, 'metal', BRONZE);
  g3.q(4.05, 4.09, 0.95, 1.65, 0.1, 'metal', 0xb09a70);
  g3.box(0.2, 5.85, 0, 0.12, 0, 0.45, 'concreto', 0x2c2b2b);
  g3.q(2.2, 2.38, 1.35, 1.75, 0.03, 'metal', 0x2b2b2b);
  // small plaque and right-hand ground windows
  pano('frente', 15.6, 16.3, 1.75, 2.3, 4.67, 'liso', 0xd9d5c8);
  ventana('frente', 17.2, 20.2, 0.9, 2.7, 4.7, {vidrio: GL, marco: FR, nx: 3});
  ventana('frente', 20.8, 22.7, 0.9, 2.7, 4.7, {vidrio: GL, marco: FR, nx: 2});
  caja(15.2, 23.4, 0, 0.14, 4.45, 4.7, 'concreto', 0x2c2b2b);

  // ---------- Sides and back (inferred) ----------
  for (let i = 0; i < N; i++){
    const y = Y0 + i * H;
    [1.2, 3.9, 6.2].forEach((s, k) => win(wf, s, s + (k === 1 ? 1.1 : 1.6), y + 0.9, y + 2.4, 2, k === 1 ? 0 : 0.5));
    win(wg, 1.2, 2.9, y + 0.9, y + 2.4, 2, 0.4);
    [3.5, 9, 14.5].forEach(s => win(ws, s, s + 0.8, y + 0.9, y + 2.4, 1, 0));
    if (i < 6){
      ventana('fondo', 18.0, 19.8, y + 0.9, y + 2.4, 22.9, {vidrio: GL, marco: FR, nx: 2});
      ventana('fondo', 20.8, 22.6, y + 0.9, y + 2.4, 22.9, {vidrio: GL, marco: FR, nx: 2});
      [8, 13.5, 19].forEach(z =>
        ventana('der', z, z + 0.8, y + 0.9, y + 2.4, 23.4, {vidrio: GL, marco: FR, saliente: 0.05}));
    }
  }

  // ---------- Roof: lift core and chimneys ----------
  caja(9.8, 14.2, ROOF, 25.1, 10, 16, 'ladrillo', BR);
  caja(9.7, 14.3, 25.1, 25.25, 9.9, 16.1, 'concreto', CONC);
  ventana('frente', 11, 13, 23.5, 24.6, 10, {vidrio: GL, marco: FR, nx: 2});
  [[6.6, 9], [15.4, 13]].forEach(c => {
    caja(c[0], c[0] + 1.2, ROOF, 26.1, c[1], c[1] + 0.9, 'ladrillo', BR);
    caja(c[0] + 0.35, c[0] + 0.85, 26.1, 26.4, c[1] + 0.2, c[1] + 0.7, 'ladrillo', DARKBR);
    caja(c[0] - 0.1, c[0] + 1.3, 26.4, 26.6, c[1] - 0.05, c[1] + 0.95, 'concreto', CONC);
  });
}
