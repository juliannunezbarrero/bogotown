export const medidas = { ancho: 39.1, fondo: 28.8, alto: 34.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe3e3e0, W2 = 0xd3d3cf, BR = 0x755a53, DK = 0x37322f, GL = 0x66747c, GD = 0x4a5257, BZ = 0xa08b6c, RF = 0x8d8b86;
  const N = 12, P = 2.7, T = 33.3, TC = 32.4;

  // Footprint corners (x, z), walls set slightly inside the lot so bays can project
  const Mm = [1.1, 9.74], Ll = [9.36, 4.39], Kk = [13.9, 6.5], Jj = [22.1, 7.6], Ii = [25.6, 5.1],
        Hh = [28.5, 1.0], Gg = [38.2, 1.0], Ff = [33.8, 23.6], Ee = [25.95, 22.2], Dd = [27.1, 16.0],
        Cc = [21.7, 15.0], Bb = [17.6, 18.4], Aa = [21.3, 23.9], Nn = [15.92, 27.85];

  // Oblique wall helpers: s along the wall, d outwards from it
  const face = (a, b, ax) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    return { a, L, ux: dx / L, uz: dz / L, nx: dz / L, nz: -dx / L, ax: !!ax };
  };
  const pt = (f, s, y, d) => [f.a[0] + f.ux * s + f.nx * d, y, f.a[1] + f.uz * s + f.nz * d];
  const q = (f, s0, s1, y0, y1, d, m, c) =>
    cuad(pt(f, s0, y0, d), pt(f, s1, y0, d), pt(f, s1, y1, d), pt(f, s0, y1, d), m, c);
  const sd = (f, s, y0, y1, d0, d1, m, c) =>
    cuad(pt(f, s, y0, d0), pt(f, s, y0, d1), pt(f, s, y1, d1), pt(f, s, y1, d0), m, c);
  const hz = (f, s0, s1, y, d0, d1, m, c) =>
    cuad(pt(f, s0, y, d0), pt(f, s1, y, d0), pt(f, s1, y, d1), pt(f, s0, y, d1), m, c);
  const bx = (f, s0, s1, y0, y1, d0, d1, m, c) => {
    q(f, s0, s1, y0, y1, d1, m, c);
    sd(f, s0, y0, y1, d0, d1, m, c);
    sd(f, s1, y0, y1, d0, d1, m, c);
    hz(f, s0, s1, y1, d0, d1, m, c);
    hz(f, s0, s1, y0, d0, d1, m, c);
  };
  const win = (f, s0, s1, y0, y1, d, n, c) => {
    if (f.ax) {
      ventana('frente', f.a[0] + s0, f.a[0] + s1, y0, y1, f.a[1] - d, { vidrio: c || GL, marco: DK, nx: n, ny: 1 });
      return;
    }
    q(f, s0, s1, y0, y1, d + 0.04, 'metal', DK);
    const w = (s1 - s0 - 0.07) / n;
    for (let i = 0; i < n; i++)
      q(f, s0 + 0.07 + i * w, s0 + (i + 1) * w, y0 + 0.07, y1 - 0.07, d + 0.08, 'vidrio', c || GL);
  };

  const fML = face(Mm, Ll), fLK = face(Ll, Kk), fKJ = face(Kk, Jj), fJI = face(Jj, Ii), fIH = face(Ii, Hh),
        fHG = face(Hh, Gg, true), fGF = face(Gg, Ff), fFE = face(Ff, Ee), fED = face(Ee, Dd), fDC = face(Dd, Cc),
        fCB = face(Cc, Bb), fBA = face(Bb, Aa), fAN = face(Aa, Nn), fNM = face(Nn, Mm);

  // ---- Main walls ----
  [fML, fLK, fIH, fHG, fGF, fFE, fED, fBA, fAN, fNM].forEach(f => q(f, 0, f.L, 0, T, 0, 'liso', W));
  [fJI, fDC, fCB].forEach(f => q(f, 0, f.L, 0, TC, 0, 'liso', W));
  const g0 = 4.9, g1 = 7.9;
  q(fKJ, 0, g0, 0, TC, 0, 'liso', W);
  q(fKJ, g1, fKJ.L, 0, TC, 0, 'liso', W);
  // brick plinth
  [fML, fLK, fIH, fHG, fGF, fFE, fNM, fAN].forEach(f => q(f, 0, f.L, 0, 0.7, 0.03, 'ladrillo', BR));

  // ---- Roofs ----
  const roof = (a, b, c, d, y) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], 'concreto', RF);
  roof(Mm, Ll, Kk, Bb, T - 0.7);
  roof(Mm, Bb, Aa, Nn, T - 0.7);
  roof(Ii, Hh, Gg, Dd, T - 0.7);
  roof(Dd, Gg, Ff, Ee, T - 0.7);
  roof(Kk, Jj, Cc, Bb, TC - 0.4);
  roof(Jj, Ii, Dd, Cc, TC - 0.4);
  const st1 = face(Kk, Bb), st2 = face(Ii, Dd);
  q(st1, 0, st1.L, TC - 0.5, T, 0, 'liso', W2);
  q(st2, 0, st2.L, TC - 0.5, T, 0, 'liso', W2);
  caja(18, 21.5, TC - 0.5, 34.9, 9.6, 13.6, 'liso', W2);
  pano('frente', 19.2, 20.2, TC - 0.3, TC + 1.6, 9.57, 'metal', DK);

  // ---- Glazed stair / lift core, recessed between the wings ----
  const gt = 30.9, gd = -0.8;
  sd(fKJ, g0, 0, TC, gd, 0, 'liso', W2);
  sd(fKJ, g1, 0, TC, gd, 0, 'liso', W2);
  bx(fKJ, g0, g1, gt, TC, gd, 0.12, 'liso', W);
  for (let i = 0; i < N; i++) {
    const y0 = i * P, y1 = Math.min(gt, y0 + P);
    q(fKJ, g0, g1, y0, y1, gd, 'vidrio', i > 8 ? BZ : 0x5b5349);
    if (i > 0) q(fKJ, g0, g1, y0 - 0.12, y0 + 0.12, gd + 0.05, 'metal', DK);
  }
  for (let k = 0; k <= 4; k++) {
    const s = g0 + 0.04 + k * (g1 - g0 - 0.16) / 4;
    q(fKJ, s, s + 0.08, 0, gt, gd + 0.07, 'metal', DK);
  }
  // faceted glass crown at the head of the core
  const cm = (g0 + g1) / 2;
  for (let k = 0; k < 4; k++) {
    const s0 = g0 + k * (g1 - g0) / 4, s1 = g0 + (k + 1) * (g1 - g0) / 4;
    cuad(pt(fKJ, s0, 28.2, gd + 0.1), pt(fKJ, s1, 28.2, gd + 0.1), pt(fKJ, s1, gt, 0), pt(fKJ, s0, gt, 0), 'vidrio', BZ);
    cuad(pt(fKJ, s0, 28.2, gd + 0.13), pt(fKJ, s0 + 0.07, 28.2, gd + 0.13), pt(fKJ, s0 + 0.07, gt, 0.03), pt(fKJ, s0, gt, 0.03), 'metal', DK);
  }
  // entrance
  win(fKJ, cm - 1.0, cm + 1.0, 0.05, 2.35, gd + 0.08, 2, GD);
  bx(fKJ, g0, g1, 2.5, 2.75, gd, 0.2, 'concreto', W2);

  // ---- Repeated elements ----
  const bay = (f, s0, s1, y, top) => {
    // white parapet tray, recessed glazed box, dark rail
    bx(f, s0, s1, y - 0.25, y + 0.8, 0, 0.75, 'liso', W);
    bx(f, s0 + 0.25, s1 - 0.25, y + 0.8, y + P - 0.25, 0, 0.42, 'vidrio', GL);
    win(f, s0 + 0.25, s1 - 0.25, y + 0.8, y + P - 0.27, 0.42, 3, i3(top));
    q(f, s0 + 0.12, s1 - 0.12, y + 0.98, y + 1.04, 0.66, 'metal', DK);
    q(f, s0 + 0.12, s1 - 0.12, y + 0.8, y + 0.88, 0.66, 'metal', DK);
    for (let k = 0; k < 4; k++) {
      const s = s0 + 0.12 + k * (s1 - s0 - 0.3) / 3;
      q(f, s, s + 0.06, y + 0.8, y + 1.04, 0.66, 'metal', DK);
    }
  };
  function i3(top) { return top ? GD : 0x7d8c95; }
  const brickWin = (f, s0, s1, y, n, d) => {
    win(f, s0 + 0.08, s1 - 0.08, y + 0.8, y + 2.42, d, n, GL);
    q(f, s0 + 0.08, s1 - 0.08, y + 1.02, y + 1.07, d + 0.11, 'metal', DK);
  };

  // ---- Continuous brick strips ----
  bx(fML, 2.0, 3.6, 0, T, 0, 0.1, 'ladrillo', BR);
  bx(fML, 7.55, 8.8, 0, T, 0, 0.1, 'ladrillo', BR);
  bx(fIH, 1.2, 4.95, 0, T, 0, 0.1, 'ladrillo', BR);
  bx(fHG, 5.2, 7.0, 0, 10 * P + 0.5, 0, 0.1, 'ladrillo', BR);
  bx(fHG, 5.2, 9.7, 11 * P + 2.4, T, 0, 0.1, 'ladrillo', BR);
  [[fGF, 4.2, 6.6], [fGF, 14, 16.4], [fNM, 7, 9.4], [fNM, 16.8, 19.2], [fFE, 3.2, 4.8], [fAN, 2.5, 4.1]]
    .forEach(b => bx(b[0], b[1], b[2], 0, T, 0, 0.1, 'ladrillo', BR));

  // ---- Storeys ----
  for (let i = 0; i < N; i++) {
    const y = i * P, a = y + 0.8, b = y + 2.42;

    // LEFT WING, main oblique front
    win(fML, 0.05, 1.5, a, b, 0, 1, GL);
    if (i > 0) bx(fML, 0, 1.7, y - 0.25, y + 0.75, 0, 0.3, 'liso', W);
    brickWin(fML, 2.0, 3.6, y, 1, 0.1);
    if (i > 0) bay(fML, 3.9, 7.4, y, i > 9);
    else win(fML, 4.2, 7.1, a, b, 0, 3, GL);
    brickWin(fML, 7.55, 8.8, y, 1, 0.1);
    win(fML, 8.85, fML.L, a, b, 0, 1, GD);
    // corner window returning on the flank with slit windows
    win(fLK, 0, 1.4, a, b, 0, 1, GD);
    if (i > 0) {
      bx(fML, 8.8, fML.L, y - 0.25, y + 0.75, 0, 0.2, 'liso', W);
      bx(fLK, 0, 1.6, y - 0.25, y + 0.75, 0, 0.2, 'liso', W);
    }
    win(fLK, 2.2, 4.5, y + 1.3, y + 1.95, 0, 2, GD);
    win(fKJ, 0.7, 1.2, y + 1.25, y + 1.85, 0, 1, GD);

    // RIGHT WING
    win(fJI, 3.2, 3.6, y + 1.1, y + 1.9, 0, 1, GD);
    brickWin(fIH, 1.2, 4.95, y, 2, 0.1);
    if (i > 0) bay(fHG, 0.1, 4.5, y, i > 9);
    else win(fHG, 0.5, 4.2, a, b, 0, 3, GL);
    if (i < 10) {
      brickWin(fHG, 5.2, 7.0, y, 1, 0.1);
      win(fHG, 8.0, 9.65, a, b, 0, 1, GL);
    } else {
      win(fHG, 5.25, 9.6, y + 0.75, y + 2.4, 0, 3, GD);
    }
    if (i > 0) bx(fHG, i < 10 ? 7.8 : 7.0, 9.7, y - 0.25, y + 0.72, 0, 0.3, 'liso', W);

    // Right flank
    win(fGF, 0.05, 1.5, a, b, 0, 1, GL);
    if (i > 0) bx(fGF, 0, 1.7, y - 0.25, y + 0.72, 0, 0.35, 'liso', W);
    brickWin(fGF, 4.2, 6.6, y, 2, 0.1);
    win(fGF, 8.6, 12.0, a, b, 0, 3, GL);
    if (i > 0) bx(fGF, 8.4, 12.2, y - 0.25, y + 0.75, 0, 0.4, 'liso', W);
    brickWin(fGF, 14, 16.4, y, 2, 0.1);
    win(fGF, 18.6, 21.4, a, b, 0, 2, GL);

    // Left flank
    win(fNM, 2.0, 4.8, a, b, 0, 2, GL);
    brickWin(fNM, 7, 9.4, y, 2, 0.1);
    win(fNM, 11.4, 14.8, a, b, 0, 3, GL);
    if (i > 0) bx(fNM, 11.2, 15.0, y - 0.25, y + 0.75, 0, 0.4, 'liso', W);
    brickWin(fNM, 16.8, 19.2, y, 2, 0.1);
    win(fNM, fNM.L - 1.5, fNM.L - 0.05, a, b, 0, 1, GL);

    // Rear ends and courtyard
    win(fFE, 0.6, 2.6, a, b, 0, 2, GL);
    brickWin(fFE, 3.2, 4.8, y, 1, 0.1);
    win(fFE, 5.4, 7.4, a, b, 0, 2, GL);
    win(fAN, 0.4, 2.0, a, b, 0, 1, GL);
    brickWin(fAN, 2.5, 4.1, y, 1, 0.1);
    win(fAN, 4.6, 6.2, a, b, 0, 1, GL);
    win(fED, 1.5, 2.5, y + 1.1, y + 2.1, 0, 1, GD);
    win(fED, 4.0, 5.0, y + 1.1, y + 2.1, 0, 1, GD);
    win(fBA, 1.5, 2.5, y + 1.1, y + 2.1, 0, 1, GD);
    win(fBA, 4.2, 5.2, y + 1.1, y + 2.1, 0, 1, GD);
    if (i < N - 1) {
      win(fDC, 1.4, 4.0, a, b, 0, 2, GL);
      win(fCB, 1.6, 3.6, a, b, 0, 2, GL);
    }
  }

  // ---- Raised white parapets crowning the bays ----
  const crown = (f, s0, s1) => {
    bx(f, s0, s1, N * P - 0.25, T + 0.7, -2.6, 0.75, 'liso', W);
    q(f, s0, s1, T - 0.8, T + 0.7, -2.6, 'liso', W);
  };
  crown(fML, 3.9, 7.4);
  crown(fHG, 0.1, 4.5);
}
