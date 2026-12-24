export const medidas = { ancho: 36.8, fondo: 27.8, alto: 36 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c6c50, LAD2 = 0x94614a, LAD3 = 0x86583f, REM = 0x4b3e36, CON = 0xa9a294, BLA = 0xd2cfc6;
  const MAR = 0xc6c7c3, VID = 0x5d6c75, VID2 = 0x7d8a90, OSC = 0x3a3533, COR = 0xa3a5a6;
  const N = 10, H = 2.6, B = 5.6, TOP = 32.2, TOPC = 33.2;

  // ---- oblique wall helpers: outline runs left to right seen from outside
  const W = (P, Q) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.hypot(dx, dz);
    const ux = dx / L, uz = dz / L;
    return { L, pt: (s, y, o) => [P[0] + ux * s + uz * o, y, P[1] + uz * s - ux * o] };
  };
  const q = (w, a, b, y0, y1, o, m, c) =>
    cuad(w.pt(a, y0, o), w.pt(b, y0, o), w.pt(b, y1, o), w.pt(a, y1, o), m, c);
  const hor = (w, a, b, y, o0, o1, m, c) =>
    cuad(w.pt(a, y, o0), w.pt(b, y, o0), w.pt(b, y, o1), w.pt(a, y, o1), m, c);
  const ver = (w, s, y0, y1, o0, o1, m, c) =>
    cuad(w.pt(s, y0, o0), w.pt(s, y0, o1), w.pt(s, y1, o1), w.pt(s, y1, o0), m, c);
  const bx = (w, a, b, y0, y1, o0, o1, m, c, cTop, cBot) => {
    q(w, a, b, y0, y1, o1, m, c);
    ver(w, a, y0, y1, o0, o1, m, c);
    ver(w, b, y0, y1, o0, o1, m, c);
    hor(w, a, b, y1, o0, o1, 'concreto', cTop);
    hor(w, a, b, y0, o0, o1, 'concreto', cBot);
  };
  // glazing: light frame sheet with panes in front; cuts are fractions
  const vid = (w, a, b, y0, y1, o, cuts, c) => {
    q(w, a, b, y0, y1, o, 'metal', MAR);
    const g = 0.06, l = b - a;
    for (let i = 0; i < cuts.length - 1; i++) {
      q(w, a + l * cuts[i] + g * (i ? 0.5 : 1), a + l * cuts[i + 1] - g * (i === cuts.length - 2 ? 1 : 0.5),
        y0 + g, y1 - g, o + 0.025, 'vidrio', c || VID);
    }
  };
  const persiana = (w, a, b, y0, y1, o) => {
    q(w, a, b, y0, y1, o, 'metal', COR);
    for (let y = y0 + 0.3; y < y1 - 0.1; y += 0.3) q(w, a, b, y, y + 0.05, o + 0.02, 'metal', 0x74777a);
  };
  const puerta = (w, a, b, y0, y1, o) => q(w, a, b, y0, y1, o, 'metal', 0x5b5753);
  // wall with really recessed openings. cols: {a,b,ys:[[y0,y1]..],f}
  const muro = (w, y0, y1, cols, c, d) => {
    let s = 0;
    for (const k of cols) {
      if (k.a > s) q(w, s, k.a, y0, y1, 0, 'ladrillo', c);
      let y = y0;
      k.ys.forEach((r, i) => {
        if (r[0] > y) q(w, k.a, k.b, y, r[0], 0, 'ladrillo', c);
        hor(w, k.a, k.b, r[0], -d, 0.05, 'concreto', REM);
        hor(w, k.a, k.b, r[1], -d, 0, 'concreto', 0x8a8378);
        k.f(w, k.a, k.b, r[0], r[1], -d, i);
        y = r[1];
      });
      if (y < y1) q(w, k.a, k.b, y, y1, 0, 'ladrillo', c);
      ver(w, k.a, k.ys[0][0], y, -d, 0, 'ladrillo', LAD3);
      ver(w, k.b, k.ys[0][0], y, -d, 0, 'ladrillo', LAD3);
      s = k.b;
    }
    if (s < w.L - 0.001) q(w, s, w.L, y0, y1, 0, 'ladrillo', c);
  };
  const pisos = (h0, h1) => {
    const r = [];
    for (let i = 0; i < N; i++) r.push([B + i * H + h0, B + i * H + h1]);
    return r;
  };
  const col = (a, b, h0, h1, cuts) => ({
    a, b, ys: pisos(h0, h1),
    f: (w, x0, x1, y0, y1, o, i) => vid(w, x0, x1, y0, y1, o, cuts, i % 3 === 1 ? VID2 : VID)
  });
  const slits = (w, a, b) => {
    for (let i = 0; i < N; i++) {
      const y = B + i * H + 0.9;
      vid(w, a, b, y, y + 1.3, 0.03, [0, 1], VID2);
    }
  };
  // stacked projecting bays: brick apron + ribbon of glass
  const bahias = (w, a, b, o, cuts) => {
    for (let i = 0; i < N; i++) {
      const y = B + i * H, g = o - 0.18, c = (i * 3) % 4 === 1 ? VID2 : VID;
      bx(w, a, b, y - 0.15, y + 0.95, 0, o, 'ladrillo', LAD, REM, CON);
      vid(w, a + 0.12, b - 0.12, y + 0.95, y + H - 0.15, g, cuts, c);
      ver(w, a + 0.12, y + 0.95, y + H - 0.15, 0, g, 'vidrio', c);
      ver(w, b - 0.12, y + 0.95, y + H - 0.15, 0, g, 'vidrio', c);
    }
    bx(w, a, b, B + N * H - 0.15, B + N * H + 0.4, 0, o, 'ladrillo', LAD, REM, CON);
  };
  // open balconies: brick tray, window on the wall behind, a few glazed in
  const balcones = (w, a, b, o, cerrados) => {
    for (let i = 0; i < N; i++) {
      const y = B + i * H;
      bx(w, a, b, y - 0.25, y + 0.9, 0, o, 'ladrillo', LAD, REM, CON);
      hor(w, a, b, y + 0.05, 0, o, 'concreto', CON);
      vid(w, a + 0.2, b - 0.1, y + 0.1, y + 2.2, 0.03, [0, 0.35, 0.7, 1], VID);
      if (cerrados.indexOf(i) >= 0) {
        vid(w, a + 0.1, b - 0.1, y + 0.9, y + H - 0.25, o - 0.12, [0, 0.33, 0.66, 1], VID2);
        ver(w, a + 0.1, y + 0.9, y + H - 0.25, 0, o - 0.12, 'vidrio', VID2);
        ver(w, b - 0.1, y + 0.9, y + H - 0.25, 0, o - 0.12, 'vidrio', VID2);
      }
    }
  };
  const losa = (ps, y, m, c) => {
    for (let i = 1; i < ps.length - 1; i++) {
      const p = ps[0], r = ps[i], t = ps[i + 1];
      cuad([p[0], y, p[1]], [r[0], y, r[1]], [(r[0] + t[0]) / 2, y, (r[1] + t[1]) / 2], [t[0], y, t[1]], m, c);
    }
  };
  const remate = (w, y) => {
    q(w, 0, w.L, y - 0.14, y, 0.05, 'concreto', REM);
    hor(w, 0, w.L, y, -0.22, 0.05, 'concreto', REM);
  };

  // ================= PODIUM =================
  const J = [0, 2.9], I = [7.5, 3.4], HH = [17.3, 0], G = [27.5, 0], F = [36.8, 5.9], E = [36.4, 15.4];
  const D = [29.6, 16.3], A = [19.2, 17.9], NN = [17.6, 13.3], M = [6.8, 10.7], L = [5.1, 14.6], K = [0, 13.2];
  const piezas = [[J, I, M, L, K], [I, HH, NN, M], [HH, G, D, A, NN], [G, F, E, D]];
  for (const p of piezas) {
    losa(p, 3.9, 'concreto', 0x8b867c);
    losa(p, 3.05, 'concreto', 0xb3ada0);
  }
  // brick parapet over the canopy, with its pale slab edge
  const borde = [K, J, I, HH, G, F, E];
  for (let i = 0; i < borde.length - 1; i++) {
    const w = W(borde[i], borde[i + 1]);
    q(w, 0, w.L, 3.02, 3.17, 0, 'concreto', BLA);
    q(w, 0, w.L, 3.17, 4.5, 0, 'ladrillo', LAD2);
    q(w, 0, w.L, 4.5, 4.6, 0, 'concreto', REM);
    hor(w, 0, w.L, 4.6, -0.22, 0, 'concreto', REM);
    q(w, 0.1, w.L - 0.1, 3.9, 4.6, -0.22, 'ladrillo', LAD3);
  }
  // rear podium walls
  const tras = [[E, D], [D, [29.27, 16.3]], [[19.44, 17.9], A], [A, NN], [NN, M], [M, L], [L, K]];
  tras.forEach((t, i) => {
    const w = W(t[0], t[1]);
    q(w, 0, w.L, 0, 4.6, 0, 'ladrillo', LAD2);
    if (i === 0 || i === 4) for (let s = 1; s + 1.6 < w.L; s += 3) vid(w, s, s + 1.4, 1.1, 2.4, 0.03, [0, 0.5, 1]);
  });
  // recessed shopfronts under the canopy
  const S = (a, b, f, y0, y1) => ({ a, b, ys: [[y0, y1]], f });
  const vit = (w, a, b, y0, y1, o) => vid(w, a, b, y0, y1, o, [0, 0.5, 1], 0x46525a);
  const vit1 = (w, a, b, y0, y1, o) => vid(w, a, b, y0, y1, o, [0, 1], 0x46525a);
  const base = [[1, 13.4], [1, 4.4], [11.2, 4.4], [12.2, 2.9], [17.4, 2.9], [17.4, 1.1], [27.1, 1.1], [35.7, 6.5], [35.3, 15.4]];
  const locales = [
    [S(4.8, 5.7, puerta, 0.1, 2.3), S(6.3, 8.4, persiana, 0.2, 2.7)],
    [S(0.6, 3.2, persiana, 0.2, 2.75), S(3.9, 6.4, persiana, 0.25, 2.45), S(7.3, 9.9, persiana, 0.25, 2.85)],
    [],
    [S(0.7, 3.6, vit, 0.3, 2.3), S(4.1, 4.9, puerta, 0.1, 2.3)],
    [],
    [S(0.5, 3.3, vit, 0.3, 2.3), S(3.9, 6.3, vit, 0.3, 2.4), S(6.9, 9.2, persiana, 0.2, 2.5)],
    [S(0.5, 3.6, persiana, 0.25, 2.1), S(4.4, 7.3, persiana, 0.25, 2.0), S(8.0, 8.8, vit1, 0.4, 2.1), S(9.05, 9.75, puerta, 0.1, 2.2)],
    [S(0.4, 1.8, vit, 0.4, 2.1), S(3.0, 5.4, persiana, 0.2, 2.4), S(6.1, 8.0, vit, 0.5, 2.3)]
  ];
  for (let i = 0; i < base.length - 1; i++) muro(W(base[i], base[i + 1]), 0, 3.05, locales[i], LAD2, 0.22);
  // signs
  aviso('izq', 7.8, 9.0, 2.35, 2.95, 0.94, 'SE ARRIENDA', { fondo: 0xd8d2cc, tinta: 0xb02a2a });
  aviso('frente', 4.7, 7.6, 2.52, 2.95, 4.33, 'TAPIZAMOS Y FABRICAMOS', { fondo: 0xe0c62c, tinta: 0x2a2418 });
  aviso('frente', 4.25, 4.85, 0.9, 2.3, 4.33, 'MUEBLES', { fondo: 0x4a3b34, tinta: 0xe8d040 });
  aviso('frente', 8.95, 10.25, 1.3, 2.0, 4.55, 'SE ARRIENDA', { fondo: 0x3f86bd, tinta: 0x101418 });
  aviso('frente', 12.6, 16.1, 2.65, 3.03, 2.82, 'CEA FACULTAD DE LA CONDUCCION', { fondo: 0xc62f33, tinta: 0xffffff });
  aviso('frente', 12.6, 16.1, 2.3, 2.65, 2.82, 'APRENDA A CONDUCIR', { fondo: 0xeeeeea, tinta: 0x161616 });
  aviso('frente', 12.3, 12.75, 0.4, 2.2, 2.82, 'CEA', { fondo: 0xc9423f, tinta: 0xffffff });
  aviso('frente', 17.8, 20.8, 2.3, 3.0, 1.02, 'SERVICIO ROSCAS', { fondo: 0xb3202c, tinta: 0xffffff });
  aviso('frente', 24.0, 26.3, 2.52, 3.0, 1.02, 'SE ARRIENDA', { fondo: 0xe6e2da, tinta: 0xb02a2a });
  // beauty parlour fascia on the oblique corner front
  const cg = W(base[6], base[7]);
  q(cg, 0.5, 2.0, 2.15, 2.5, 0.05, 'liso', 0xc0568c);
  q(cg, 2.08, 3.6, 2.15, 2.5, 0.05, 'liso', 0xc0568c);
  q(cg, 0.65, 1.85, 2.29, 2.37, 0.07, 'liso', 0xf2e6ec);
  q(cg, 2.23, 3.45, 2.29, 2.37, 0.07, 'liso', 0xf2e6ec);
  q(cg, 0.5, 3.6, 2.5, 3.0, 0.04, 'metal', OSC);
  q(cg, 3.65, 4.35, 1.95, 3.0, 0.05, 'liso', 0xdcd6ce);
  q(cg, 4.4, 7.3, 2.0, 2.2, 0.05, 'liso', 0xd9a3b4);
  q(cg, 4.45, 5.0, 2.22, 3.0, 0.05, 'liso', 0xc99a98);
  q(cg, 5.05, 6.2, 2.22, 3.0, 0.05, 'liso', 0xe0d8d2);
  q(cg, 6.25, 7.3, 2.22, 3.0, 0.05, 'liso', 0x4a3a36);
  q(cg, 8.0, 9.75, 2.2, 2.38, 0.05, 'liso', 0xd9a3b4);

  // ================= TOWER =================
  const T = [[2, 3.5], [8.8, 3.5], [8.8, 7.5], [11, 7.5], [11, 2.9], [15.5, 2.0], [23, 1.2], [32.7, 7.4], [31.8, 15.5],
    [29.2, 15.8], [30.4, 24.8], [20.1, 26], [19.4, 17.4], [17.9, 13.2], [11, 11.6], [8.8, 11], [6.6, 10.5], [2, 10.5]];
  const t = T.map((p, i) => W(p, T[(i + 1) % T.length]));
  const tri = [0, 0.2, 0.8, 1], dos = [0, 0.5, 1], uno = [0, 1];
  const columnas = {
    0: [col(3.2, 5.05, 0.9, 2.2, tri)],
    2: [col(0.5, 1.6, 0.8, 2.2, dos)],
    3: [col(0.9, 1.8, 0.8, 2.2, dos)],
    9: [col(2.5, 4.3, 0.9, 2.2, dos)],
    11: [col(4.7, 7.7, 0.9, 2.25, [0, 0.25, 0.5, 0.75, 1])],
    12: [col(1.6, 2.7, 0.9, 2.2, dos)],
    13: [col(1.2, 2.8, 0.9, 2.2, dos), col(4.4, 5.6, 0.9, 2.2, dos)],
    16: [col(1.4, 3.0, 0.9, 2.2, dos)]
  };
  const alta = i => (i >= 4 && i <= 8) || i === 12 || i === 13 || i === 3;
  t.forEach((w, i) => {
    const y0 = i >= 9 && i <= 11 ? 0 : 3.9, y1 = alta(i) ? TOPC : TOP;
    muro(w, y0, y1, columnas[i] || [], i === 1 || i === 2 || i === 3 ? LAD3 : LAD, 0.28);
    remate(w, y1);
  });
  // raised central body where it rises above the wings
  for (const par of [[[11, 11.6], [11, 7.5]], [[29.2, 15.8], [19.4, 17.4]]]) {
    const w = W(par[0], par[1]);
    q(w, 0, w.L, TOP - 0.8, TOPC, 0, 'ladrillo', LAD);
    remate(w, TOPC);
  }
  // roofs behind parapets
  losa([T[0], T[1], T[15], T[16], T[17]], TOP - 0.6, 'concreto', 0x8d887e);
  losa([T[2], T[3], T[14], T[15]], TOP - 0.6, 'concreto', 0x8d887e);
  losa([T[9], T[10], T[11], T[12]], TOP - 0.6, 'concreto', 0x8d887e);
  losa([T[4], T[5], T[6], T[7], T[8], T[9], T[12], T[13], T[14]], TOPC - 0.6, 'concreto', 0x8d887e);

  // left end: stacked brick balconies next to the street corner
  balcones(t[17], 3.4, 6.65, 1.55, [7, 8]);
  slits(t[17], 2.3, 2.7);
  // front right wing: pilaster step, slit windows and wide corner bays
  bx(t[4], t[4].L - 0.9, t[4].L, 4.0, TOPC - 0.14, 0, 0.14, 'ladrillo', LAD, REM, CON);
  slits(t[5], 0.35, 0.75);
  bahias(t[5], 3.1, t[5].L + 0.17, 0.5, [0, 0.25, 0.5, 0.75, 1]);
  // oblique corner face: corner bay, large central bay, right bay
  const c = t[6];
  bahias(c, -0.17, 2.3, 0.5, [0, 0.3, 1]);
  bahias(c, 3.85, 7.75, 0.95, [0, 0.2, 0.4, 0.6, 0.8, 1]);
  bahias(c, 9.8, c.L + 0.2, 0.4, [0, 0.65, 1]);
  vid(c, 2.95, 3.35, B + 9 * H + 0.9, B + 9 * H + 2.1, 0.03, uno);
  vid(c, 8.3, 8.7, B + 9 * H + 0.9, B + 9 * H + 2.1, 0.03, uno);
  // terrace level over the shops
  q(c, 1.1, 2.3, 3.9, 5.42, 0.06, 'concreto', BLA);
  q(c, 9.0, 10.1, 3.9, 5.42, 0.06, 'concreto', BLA);
  vid(c, 2.5, 4.6, 4.0, 5.35, 0.04, [0, 0.33, 0.66, 1]);
  vid(c, 5.0, 5.8, 4.8, 5.3, 0.04, uno);
  vid(c, 6.2, 7.0, 4.8, 5.3, 0.04, uno);
  vid(c, 7.2, 8.8, 4.0, 5.35, 0.04, [0, 0.5, 1]);
  // right side of the central body
  bahias(t[7], -0.2, 1.7, 0.4, [0, 0.6, 1]);
  slits(t[7], 3.0, 3.4);
  slits(t[7], 5.6, 6.2);
  // rear wing: end balconies, slits and ground openings
  balcones(t[10], 0.25, 3.6, 1.3, [1, 4, 8, 9]);
  balcones(t[10], 6.3, 9.8, 1.3, [2, 6]);
  slits(t[11], 3.7, 4.1);
  vid(t[9], 2.2, 4.6, 0.9, 2.5, 0.03, [0, 0.33, 0.66, 1]);
  puerta(t[9], 6.0, 7.0, 0, 2.3, 0.03);
  vid(t[11], 1.5, 3.6, 0.9, 2.4, 0.03, [0, 0.25, 0.5, 0.75, 1]);
  vid(t[10], 3.9, 6.0, 0.9, 2.4, 0.03, [0, 0.5, 1]);

  // rooftop machine room / water tank in board-marked concrete
  bx(c, 2.9, 8.9, TOPC - 0.65, 35.85, -6.2, -1.8, 'concreto', 0x9a9480, 0x8a8576, 0x8a8576);
  bx(c, 2.8, 9.0, 35.75, 36, -6.3, -1.7, 'concreto', 0x6f6a5e, 0x858072, 0x6f6a5e);
  for (let s = 3.6; s < 8.8; s += 0.75) q(c, s, s + 0.06, TOPC - 0.6, 35.75, -1.78, 'concreto', 0x7a7565);
}
