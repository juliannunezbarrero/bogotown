export const medidas = { ancho: 46.2, fondo: 17.1, alto: 17.4 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x6f7063, GRIS2 = 0x5d5f55, CLARO = 0x9b9787, LAD = 0xa9583b, LAD2 = 0x7a4334;
  const MARCO = 0x23231f, TECHO = 0x77756c;
  const VID = [0x8f979b, 0x59646b, 0xa3a5a0, 0x6d777c, 0x444e55, 0x7f8a92];
  const H = 2.6, B0 = 0.35, N = 5, TOP = 13.4;
  const F = 0.3, R = 1.1, C = 0.9, BK = 16.8;
  const TW = 16.5;

  // front window: narrow casement + large pane + lower transom
  function vent(a0, a1, y0, y1, p, c, lado) {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: c, marco: MARCO, grosor: 0.06, saliente: 0.06});
    const m = lado ? a1 - (a1 - a0) * 0.27 : a0 + (a1 - a0) * 0.27;
    const t = y0 + (y1 - y0) * 0.27;
    caja(m - 0.025, m + 0.025, y0, y1, p - 0.05, p, 'metal', MARCO);
    caja(a0, a1, t - 0.025, t + 0.025, p - 0.05, p, 'metal', MARCO);
  }
  // diamond security grille
  function reja(a0, a1, y0, y1, p, nx, ny, col) {
    const z = p - 0.065, w = 0.016;
    const dx = (a1 - a0) / nx, dy = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const x = a0 + i * dx, y = y0 + j * dy;
      cuad([x, y, z], [x + w * 2, y, z], [x + dx, y + dy, z], [x + dx - w * 2, y + dy, z], 'metal', col);
      cuad([x + dx - w * 2, y, z], [x + dx, y, z], [x + w * 2, y + dy, z], [x, y + dy, z], 'metal', col);
    }
  }

  function torre(X, k) {
    const u = v => X + v;
    // ---- main masses ----
    caja(u(0), u(TW), 0, TOP, R, BK, 'concreto', CLARO);
    pano('frente', u(5.6), u(10.9), 0, TOP, R - 0.01, 'concreto', GRIS);
    caja(u(0), u(3), 0, TOP, F, R, 'concreto', CLARO);
    caja(u(13.5), u(TW), 0, TOP, F, R, 'concreto', CLARO);
    pano('frente', u(0), u(3), 0, TOP, F - 0.01, 'concreto', GRIS);
    pano('frente', u(13.5), u(TW), 0, TOP, F - 0.01, 'concreto', GRIS);
    caja(u(3), u(5.6), 0, TOP, F - 0.02, R, 'ladrillo', LAD);
    caja(u(10.9), u(13.5), 0, TOP, F - 0.02, R, 'ladrillo', LAD);
    // central recessed bay
    caja(u(6.25), u(10.25), 0, TOP, C, R, 'concreto', GRIS);

    for (let i = 0; i < N; i++) {
      const b = B0 + i * H;
      const c = n => VID[(i * 2 + n + k * 3) % VID.length];
      // panel joints on the grey ends
      if (i > 0) {
        pano('frente', u(0), u(3), b - 0.02, b + 0.02, F - 0.02, 'liso', GRIS2);
        pano('frente', u(13.5), u(TW), b - 0.02, b + 0.02, F - 0.02, 'liso', GRIS2);
      }
      // tall windows of the grey ends
      vent(u(1.0), u(2.2), b + 0.6, b + 2.2, F - 0.01, c(0), 0);
      vent(u(14.3), u(15.5), b + 0.6, b + 2.2, F - 0.01, c(1), 1);
      // corner windows of the brick volumes
      vent(u(4.5), u(5.56), b + 0.95, b + 2.18, F - 0.02, c(2), 0);
      vent(u(10.94), u(12.0), b + 0.95, b + 2.18, F - 0.02, c(3), 1);
      ventana('der', F + 0.05, R - 0.08, b + 0.95, b + 2.18, u(5.6), {vidrio: c(2), marco: MARCO, grosor: 0.05});
      ventana('izq', F + 0.05, R - 0.08, b + 0.95, b + 2.18, u(10.9), {vidrio: c(3), marco: MARCO, grosor: 0.05});
      // central brick spandrels and paired windows
      caja(u(6.25), u(10.25), i === 0 ? 0 : b - 0.25, b + 0.7, 0.74, C, 'ladrillo', LAD);
      vent(u(6.3), u(8.12), b + 0.7, b + 2.33, C, c(4), 0);
      vent(u(8.38), u(10.2), b + 0.7, b + 2.33, C, c(5), 1);
      // grilles on the two lowest storeys
      if (i < 2) {
        const col = i === 0 ? 0xc9c8c0 : 0x3a3a36;
        reja(u(1.05), u(2.15), b + 0.65, b + 2.15, F - 0.01, 3, 4, col);
        reja(u(6.35), u(8.07), b + 0.75, b + 2.28, C, 5, 4, 0x3a3a36);
        if (i === 1) reja(u(8.43), u(10.15), b + 0.75, b + 2.28, C, 5, 4, 0x3a3a36);
        reja(u(10.99), u(11.95), b + 1.0, b + 2.13, F - 0.02, 3, 3, col);
      }
    }
    // white security bars, ground floor
    for (let q = 0; q <= 8; q++) {
      const x = u(8.45 + q * 0.205);
      pano('frente', x, x + 0.025, B0 + 0.72, B0 + 2.3, C - 0.07, 'metal', 0xd2d1ca);
    }
    if (k === 0) {
      pano('frente', u(8.75), u(9.65), 2.05, 2.45, C - 0.08, 'liso', 0xe9e9e4); // banner
      pano('frente', u(0.45), u(1.05), 2.72, 2.95, F - 0.03, 'liso', 0x2f6b52); // street plate
    }

    // ---- crown over fifth floor ----
    caja(u(5.6), u(10.9), 13.1, 13.4, 0.2, R, 'concreto', GRIS2);
    caja(u(5.45), u(11.05), 13.38, 14.6, 0.05, 0.4, 'ladrillo', LAD);
    caja(u(0), u(5.45), 13.35, 14.3, 0.1, 0.4, 'concreto', GRIS);
    caja(u(11.05), u(TW), 13.35, 14.3, 0.1, 0.4, 'concreto', GRIS);
    techo(u(0), u(TW), 0.3, BK, TOP + 0.02, 'concreto', TECHO);
    // side and rear parapets
    caja(u(0), u(0.2), 13.35, 14.3, 0.4, BK, 'concreto', CLARO);
    caja(u(TW - 0.2), u(TW), 13.35, 14.3, 0.4, BK, 'concreto', CLARO);
    caja(u(0.2), u(TW - 0.2), 13.35, 14.3, BK - 0.2, BK, 'concreto', CLARO);

    // ---- set-back penthouse ----
    const P0 = 1.4, P1 = 15.1, PZ = 2.6, PB = 12;
    caja(u(P0), u(P1), 13.35, 15.72, PZ, PB, 'concreto', GRIS);
    const fins = [P0, 4.9, 11.4, P1 - 0.2];
    for (const f of fins) caja(u(f), u(f + 0.2), 13.35, 15.72, 1.3, PZ, 'concreto', GRIS);
    cuad([u(8.25), 13.35, 1.0], [u(8.25), 14.7, 1.0], [u(8.25), 15.72, 2.2], [u(8.25), 13.35, PZ], 'concreto', CLARO);
    caja(u(8.2), u(8.3), 13.35, 15.72, 2.1, PZ, 'concreto', CLARO);
    const pv = [[2.5, 4.2, 14.3, 2], [5.3, 8.0, 13.6, 3], [8.5, 11.2, 13.6, 3], [12.3, 14.0, 14.3, 2]];
    pv.forEach((w, n) => ventana('frente', u(w[0]), u(w[1]), w[2], 15.5, PZ,
      {vidrio: VID[(n + 1 + k) % 6], marco: MARCO, nx: w[3], ny: 1}));
    // roof: fascia and low gable
    const zf = 1.1, zr = 5, zb = 12.2, yf = 16.45, yr = 17.3;
    caja(u(P0 - 0.05), u(P1 + 0.05), 15.7, yf, zf, zb, 'concreto', GRIS);
    inclinado(u(P0 - 0.05), u(P1 + 0.05), yf, zf, yr, zr, 'concreto', TECHO);
    inclinado(u(P0 - 0.05), u(P1 + 0.05), yr, zr, yf, zb, 'concreto', TECHO);
    for (const g of [P0 - 0.06, P1 + 0.06])
      cuad([u(g), yf, zf], [u(g), yr, zr], [u(g), yf, zb], [u(g), yf - 0.4, zr], 'concreto', CLARO);
    for (let n = 0; n < 4; n++)
      ventana('fondo', u(2.2 + n * 3.3), u(4.2 + n * 3.3), 14.2, 15.5, PB, {vidrio: VID[n], marco: MARCO, nx: 2, ny: 1});
    // rooftop vents
    caja(u(4), u(4.5), 16.4, 17.35, 8.5, 9, 'concreto', CLARO);
    caja(u(12), u(12.5), 16.4, 17.35, 8.5, 9, 'concreto', CLARO);

    // ---- rear facade ----
    pano('fondo', u(3), u(5.6), 0, TOP, BK + 0.01, 'ladrillo', LAD);
    pano('fondo', u(10.9), u(13.5), 0, TOP, BK + 0.01, 'ladrillo', LAD);
    for (let i = 0; i < N; i++) {
      const b = B0 + i * H;
      const bw = [[1.0, 2.2, 0.6], [3.7, 4.9, 0.95], [6.3, 8.1, 0.7], [8.4, 10.2, 0.7], [11.6, 12.8, 0.95], [14.3, 15.5, 0.6]];
      bw.forEach((w, n) => ventana('fondo', u(w[0]), u(w[1]), b + w[2], b + 2.2, BK + 0.01,
        {vidrio: VID[(n + i * 2 + k) % 6], marco: MARCO, nx: 2, ny: 1}));
      if (i > 0) pano('fondo', u(5.6), u(10.9), b - 0.25, b + 0.35, BK + 0.02, 'ladrillo', LAD);
    }

    // ---- stepped outer flank ----
    const izq = k === 0;
    const e0 = izq ? 0 : X + TW, e1 = izq ? X : 46.2;
    caja(e0, e1, 0, 13.6, 5, 11, 'concreto', CLARO);
    inclinado(e0, e1, 13.6, 5, 14.3, 8, 'concreto', TECHO);
    inclinado(e0, e1, 14.3, 8, 13.6, 11, 'concreto', TECHO);
    const ex = izq ? 0.01 : 46.19;
    cuad([ex, 13.6, 5], [ex, 14.3, 8], [ex, 13.6, 11], [ex, 13.2, 8], 'concreto', CLARO);
    const h0 = izq ? 0.7 : X + TW, h1 = izq ? X : 45.5;
    caja(h0, h1, 0, 13.0, 11, 15, 'concreto', CLARO);
    const cara = izq ? 'izq' : 'der', dentro = izq ? 'der' : 'izq';
    const ps = izq ? 0 : 46.2, ph = izq ? 0.7 : 45.5, pd = izq ? X + TW : X;
    for (let i = 0; i < N; i++) {
      const b = B0 + i * H;
      if (i > 0) pano(cara, 5, 11, b - 0.02, b + 0.02, ps + (izq ? -0.0 : 0.0), 'liso', 0x858274);
      ventana(cara, 12.4, 13.4, b + 1.0, b + 2.1, ph, {vidrio: VID[i], marco: MARCO, nx: 2, ny: 1});
      // flank facing the low connector
      if (i > 0) {
        ventana(dentro, 6, 7, b + 1.0, b + 2.1, pd, {vidrio: VID[(i + 2) % 6], marco: MARCO, nx: 2, ny: 1});
        ventana(dentro, 10, 11, b + 1.0, b + 2.1, pd, {vidrio: VID[(i + 3) % 6], marco: MARCO, nx: 2, ny: 1});
      }
    }
  }

  torre(1.4, 0);
  torre(28.3, 1);

  // ---- low connector with roof terrace ----
  const a = 17.9, z = 28.3;
  caja(a, z, 0, 2.65, 3.2, 13, 'concreto', 0x8b897c);
  caja(a, z, 2.6, 3.35, 2.7, 13.2, 'concreto', GRIS);
  techo(a, z, 2.7, 13.2, 3.37, 'concreto', TECHO);
  caja(a, 27.2, 0, 1.05, 2.8, 3.2, 'ladrillo', LAD2);
  const claros = [[18.4, 20.4], [20.8, 22.9], [23.4, 26.6]];
  claros.forEach((w, n) => ventana('frente', w[0], w[1], 1.1, 2.5, 3.2,
    {vidrio: 0xbfc0b8, marco: n === 2 ? MARCO : 0xa8a698, nx: n === 2 ? 4 : 2, ny: 1}));
  ventana('frente', 27.25, 28.15, 0.05, 2.4, 3.2, {vidrio: 0x4a5358, marco: MARCO, nx: 2, ny: 1});
  baranda('frente', a, z, 3.35, 2.8, {alto: 1.15, color: 0x24241f, cada: 0.2});
  baranda('fondo', a, z, 3.35, 13.1, {alto: 1.15, color: 0x24241f, cada: 0.4});
  for (let n = 0; n < 4; n++)
    ventana('fondo', 18.5 + n * 2.5, 20.3 + n * 2.5, 0.9, 2.3, 13, {vidrio: VID[n], marco: MARCO, nx: 2, ny: 1});
}
