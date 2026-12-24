export const medidas = { ancho: 40.3, fondo: 27.9, alto: 25.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5f48, BR2 = 0x8c5542, SILL = 0xb57f68, MARCO = 0x2b2623, CONC = 0xb9b2a6, NEGRO = 0x1d1b1a;
  const T = 2.2, B0 = 4.7, H = 2.6, TOP = 23.3, CORE = 23.0;
  const Y = f => B0 + H * f;
  const vidrios = [0x6d7b84, 0x8d999e, 0xb9bfbe, 0x59656d, 0xa3adb0, 0x4a5358, 0xc6c8c3];
  const horiz = c => c === 'frente' || c === 'fondo';
  const sg = c => (c === 'der' || c === 'fondo') ? 1 : -1;
  const bx = (c, a0, a1, y0, y1, p0, p1, m, col) => {
    const lo = Math.min(p0, p1), hi = Math.max(p0, p1);
    if (horiz(c)) caja(a0, a1, y0, y1, lo, hi, m, col);
    else caja(lo, hi, y0, y1, a0, a1, m, col);
  };
  const P = (c, a, y, p) => horiz(c) ? [a, y, p] : [p, y, a];
  // Mullions are flat strips just in front of the glass (2 triangles each)
  const win = (c, a0, a1, y0, y1, p, splits, k) => {
    ventana(c, a0, a1, y0, y1, p, { vidrio: vidrios[k % vidrios.length], marco: MARCO, grosor: 0.06, saliente: 0.06 });
    for (const s of splits) pano(c, s - 0.03, s + 0.03, y0 + 0.02, y1 - 0.02, p + sg(c) * 0.05, 'metal', MARCO);
  };
  // Brick skin in front of the core, leaving the windows recessed.
  // column: [a0, a1, splits, sill, head, bandStart, bandEnd]
  const fachada = (c, front, core, a0, a1, cols, f0, f1, ytop) => {
    let cur = a0;
    cols.forEach((q, i) => {
      const w0 = q[0], w1 = q[1], sp = q[2] || [], sill = q[3] || 1.1, head = q[4] || 2.45;
      const b0 = q[5] === undefined ? w0 : q[5], b1 = q[6] === undefined ? w1 : q[6];
      if (b0 - cur > 0.01) bx(c, cur, b0, Y(f0), ytop, core, front, 'ladrillo', BR);
      let y = Y(f0);
      for (let f = f0; f <= f1; f++) {
        const s = Y(f) + sill, h = Y(f) + head;
        bx(c, b0, b1, y, s, core, front, 'ladrillo', BR);
        cuad(P(c, w0, s + 0.01, front), P(c, w1, s + 0.01, front), P(c, w1, s + 0.1, core), P(c, w0, s + 0.1, core), 'ladrillo', SILL);
        win(c, w0, w1, s + 0.05, h, core, sp, i * 3 + f * 5 + (i * f) % 3);
        y = h;
      }
      bx(c, b0, b1, y, ytop, core, front, 'ladrillo', BR);
      cur = b1;
    });
    if (a1 - cur > 0.01) bx(c, cur, a1, Y(f0), ytop, core, front, 'ladrillo', BR);
  };

  // ---------- upper volumes ----------
  caja(0.4, 38.8, B0, CORE, 1.8, 9.3, 'ladrillo', BR);
  caja(0.4, 38.2, B0, CORE, 9.3, 18.65, 'ladrillo', BR);
  caja(0.4, 38.6, B0, Y(6), 18.65, 26.4, 'ladrillo', BR);
  caja(0.4, 38.6, Y(6), CORE, 18.65, 24.2, 'ladrillo', BR);
  caja(0.4, 35.5, Y(6), CORE, 24.2, 26.4, 'ladrillo', BR);

  // ---------- main facade ----------
  fachada('frente', 1.6, 1.8, 0.4, 39.0, [
    [0.65, 4.5, [2.35, 4.05]],
    [7.0, 11.1, [7.4, 9.25]],
    [11.45, 12.65, [11.7], 1.55, 2.35],
    [18.9, 21.0, [19.4]],
    [22.6, 24.8, [23.1]],
    [31.8, 34.4, [33.9]],
    [35.4, 38.8, [35.9, 37.4], 1.1, 2.45, 35.4, 39.0]
  ], 0, 6, TOP);

  // projecting glazed bays
  for (const b of [[13.2, 18.4], [26.0, 31.0]]) {
    const x0 = b[0], x1 = b[1];
    caja(x0 + 0.15, x1 - 0.15, B0, CORE, 1.15, 1.6, 'liso', MARCO);
    let y = B0;
    for (let f = 0; f < 7; f++) {
      const s = Y(f) + 0.85, h = Y(f) + 2.4;
      caja(x0, x1, y, s, 1.0, 1.6, 'ladrillo', BR);
      win('frente', x0 + 0.15, x1 - 0.15, s, h, 1.15, [x0 + 1.5, x1 - 1.5], f * 3 + (x0 > 20 ? 2 : 0));
      caja(x0 + 0.18, x1 - 0.18, s + 0.36, s + 0.41, 1.09, 1.15, 'metal', MARCO);
      pano('izq', 1.18, 1.58, s + 0.05, h - 0.05, x0 + 0.14, 'vidrio', 0x7d8a90);
      pano('der', 1.18, 1.58, s + 0.05, h - 0.05, x1 - 0.14, 'vidrio', 0x7d8a90);
      y = h;
    }
    caja(x0, x1, y, TOP, 1.0, 1.6, 'ladrillo', BR);
    cuad([x0, B0 - 0.01, 1.0], [x1, B0 - 0.01, 1.0], [x1, B0 - 0.01, 1.6], [x0, B0 - 0.01, 1.6], 'concreto', CONC);
  }

  // ---------- right facade (entrance side) ----------
  fachada('der', 39.0, 38.8, 1.8, 9.3, [
    [1.8, 5.0, [3.4]],
    [5.6, 9.3, [6.05, 7.65]]
  ], 0, 6, TOP);
  for (let f = 0; f < 7; f++)
    pano('fondo', 38.42, 38.8, Y(f) + 1.15, Y(f) + 2.43, 9.31, 'vidrio', 0x7d8a90);

  fachada('der', 38.4, 38.2, 9.3, 18.65, [
    [9.7, 10.9, [10.05]],
    [11.4, 13.5, [11.9, 12.9], 1.5],
    [14.2, 16.2, [14.7, 15.7], 1.5],
    [16.8, 18.2, [17.75]]
  ], 0, 5, Y(6));
  fachada('der', 38.4, 38.2, 9.3, 18.65, [
    [9.8, 13.3, [10.9, 12.2], 1.4],
    [14.2, 18.1, [15.5, 16.8], 1.2]
  ], 6, 6, TOP);

  fachada('der', 38.8, 38.6, 18.65, 26.6, [
    [18.95, 22.0, [21.5]],
    [22.5, 26.0, [22.95, 24.5]]
  ], 0, 5, Y(6) + 0.5);
  fachada('der', 38.79, 38.6, 18.65, 24.2, [
    [18.95, 21.6, [21.15]],
    [22.3, 23.7, [22.7]]
  ], 6, 6, TOP);

  // small wall vents and kitchen flues
  for (let f = 0; f < 6; f++) {
    for (const z of [12.45, 15.3]) {
      caja(38.38, 38.43, Y(f) + 0.5, Y(f) + 0.7, z - 0.13, z + 0.13, 'metal', NEGRO);
    }
    if (f > 1) {
      caja(38.2, 38.62, Y(f) + 2.25, Y(f) + 2.38, 13.2, 13.33, 'metal', NEGRO);
      caja(38.5, 38.62, Y(f) + 2.38, Y(f) + 2.62, 13.2, 13.33, 'metal', NEGRO);
      caja(38.2, 38.62, Y(f) + 2.25, Y(f) + 2.38, 14.3, 14.43, 'metal', NEGRO);
      caja(38.5, 38.62, Y(f) + 2.38, Y(f) + 2.62, 14.3, 14.43, 'metal', NEGRO);
    }
  }
  // green street plate near the corner
  caja(39.0, 39.03, B0 + 0.45, B0 + 0.75, 1.75, 2.2, 'liso', 0x1f6b45);

  // ---------- back facade ----------
  const atras = [
    [2.0, 4.8, [3.4]], [6.8, 9.6, [8.2]], [11.4, 12.6, [], 1.5], [14.6, 17.6, [16.1]],
    [20.0, 21.2, [], 1.5], [23.2, 26.2, [24.7]], [28.4, 29.6, [], 1.5], [31.6, 34.4, [33.0]]
  ];
  fachada('fondo', 26.6, 26.4, 0.4, 38.6, atras.concat([[35.9, 38.0, [37.5]]]), 0, 5, Y(6));
  fachada('fondo', 26.6, 26.4, 0.4, 35.5, atras, 6, 6, TOP);

  // corner terrace of the top floor
  caja(35.5, 38.6, Y(6), Y(6) + 0.5, 26.4, 26.6, 'ladrillo', BR);
  techo(35.5, 38.6, 24.2, 26.4, Y(6) + 0.02, 'concreto', 0x9c968c);
  baranda('der', 24.3, 26.5, Y(6) + 0.5, 38.7, { alto: 0.5, color: MARCO, cada: 0.3 });
  baranda('fondo', 35.6, 38.7, Y(6) + 0.5, 26.5, { alto: 0.5, color: MARCO, cada: 0.3 });
  win('fondo', 36.0, 38.2, Y(6) + 0.1, Y(6) + 2.4, 24.2, [37.1], 3);

  // ---------- left side: mostly blank brick ----------
  for (let f = 0; f < 7; f++) {
    win('izq', 13.0, 14.6, Y(f) + 1.1, Y(f) + 2.45, 0.4, [13.8], f + 1);
    win('izq', 19.5, 21.5, Y(f) + 1.1, Y(f) + 2.45, 0.4, [20.5], f + 4);
  }

  // ---------- soffit of the overhang ----------
  const sof = (x0, x1, z0, z1) =>
    cuad([x0, B0 - 0.01, z0], [x1, B0 - 0.01, z0], [x1, B0 - 0.01, z1], [x0, B0 - 0.01, z1], 'concreto', CONC);
  sof(0.4, 38.4, 1.6, 26.6);
  sof(38.4, 39.0, 1.6, 9.3);
  sof(38.4, 38.8, 18.65, 26.6);

  // ---------- recessed ground floor ----------
  caja(0.4, 37.9, 0, B0, 2.5, 9.9, 'ladrillo', BR2);
  caja(0.4, 37.0, 0, B0, 9.9, 12.9, 'ladrillo', BR2);
  caja(0.4, 37.4, 0, B0, 12.9, 18.9, 'ladrillo', BR2);
  caja(37.4, 37.9, 2.0, B0, 12.9, 18.9, 'ladrillo', BR2);
  caja(37.4, 37.9, 0, 2.0, 12.9, 13.4, 'ladrillo', BR2);
  caja(37.4, 37.9, 0, 2.0, 18.6, 18.9, 'ladrillo', BR2);
  caja(0.4, 37.9, 0, B0, 18.9, 26.4, 'ladrillo', BR2);
  cuad([37.4, 1.99, 13.4], [37.9, 1.99, 13.4], [37.9, 1.99, 18.6], [37.4, 1.99, 18.6], 'concreto', 0x6d655d);

  // brick piers under the overhang
  for (const x of [0.4, 5.3, 12.0, 18.6, 25.0, 31.2, 37.2])
    caja(x, x + 0.7, T, B0, 2.1, 2.5, 'ladrillo', BR);
  caja(37.9, 38.25, T, B0, 9.2, 9.9, 'ladrillo', BR);
  caja(37.9, 38.25, 0, B0, 18.65, 19.0, 'ladrillo', BR);

  // ground windows with iron grilles, front
  const gf = [[1.7, 4.7], [7.3, 10.5], [13.8, 17.8], [20.0, 22.0], [26.4, 30.4], [32.8, 35.8]];
  gf.forEach((g, i) => {
    win('frente', g[0], g[1], T + 0.45, B0 - 0.25, 2.5, [(g[0] + g[1]) / 2], i * 2 + 1);
    baranda('frente', g[0] - 0.1, g[1] + 0.1, T + 0.4, 2.42, { alto: 1.9, color: NEGRO, cada: 0.25 });
    caja(g[0] - 0.1, g[1] + 0.1, T + 0.3, T + 0.42, 2.36, 2.5, 'ladrillo', SILL);
  });
  win('frente', 11.0, 11.9, T + 1.2, B0 - 0.25, 2.5, [], 3);
  // ground windows with grilles, right side
  [[3.2, 6.6, 0.6], [7.5, 8.8, 1.1], [19.5, 22.3, 0.45], [23.5, 25.6, 0.45]].forEach((g, i) => {
    win('der', g[0], g[1], T + g[2], B0 - 0.2, 37.9, [(g[0] + g[1]) / 2], i + 4);
    baranda('der', g[0] - 0.1, g[1] + 0.1, T + g[2] - 0.05, 37.98, { alto: B0 - 0.2 - T - g[2], color: NEGRO, cada: 0.22 });
    caja(37.9, 38.04, T + g[2] - 0.15, T + g[2] - 0.03, g[0] - 0.1, g[1] + 0.1, 'ladrillo', SILL);
  });
  // lounge window above the garage
  win('der', 13.8, 17.8, 3.3, 4.55, 37.9, [15.6, 17.4], 5);
  cuad([38.02, 3.16, 13.8], [38.02, 3.16, 17.8], [37.9, 3.3, 17.8], [37.9, 3.3, 13.8], 'ladrillo', SILL);
  caja(37.9, 37.94, 3.75, 4.1, 12.98, 13.6, 'liso', NEGRO);

  // entrance door
  ventana('der', 10.1, 12.7, T, 4.5, 37.0, { vidrio: 0x2c2d2e, marco: NEGRO, grosor: 0.1, nx: 2 });
  baranda('der', 10.15, 12.65, T, 37.1, { alto: 2.2, color: NEGRO, cada: 0.2 });

  // garage door
  caja(37.4, 37.46, 0, 1.98, 13.4, 18.6, 'metal', 0x2a2523);
  for (let i = 1; i < 4; i++) caja(37.46, 37.49, i * 0.5 - 0.02, i * 0.5 + 0.02, 13.4, 18.6, 'metal', 0x171514);
  for (let i = 1; i < 4; i++) caja(37.46, 37.49, 0, 1.98, 13.4 + i * 1.3 - 0.02, 13.4 + i * 1.3 + 0.02, 'metal', 0x171514);
  caja(37.46, 37.5, 1.15, 1.45, 15.0, 15.6, 'liso', 0xd9a520);
  caja(37.9, 38.05, 2.25, 2.37, 15.8, 15.95, 'metal', NEGRO);

  // ---------- retaining walls / raised planters ----------
  caja(0.4, 4.9, 0, T, 0.9, 2.5, 'ladrillo', BR);
  caja(4.9, 40.2, 0, T, 0.42, 2.5, 'ladrillo', BR);
  caja(37.9, 40.2, 0, T, 2.5, 9.2, 'ladrillo', BR);
  caja(37.9, 40.2, 0, T, 20.2, 22.8, 'ladrillo', BR);
  caja(37.9, 39.5, 0, T, 22.8, 26.4, 'ladrillo', BR);
  cuad([37.9, 0, 19.0], [40.2, 0, 20.2], [40.2, T, 20.2], [37.9, T, 19.0], 'ladrillo', BR);
  cuad([37.9, T, 19.0], [38.0, T, 19.052], [40.2, T, 20.2], [37.9, T, 20.2], 'ladrillo', SILL);
  // planted beds
  const VERDE = 0x55703a, GRAVA = 0xa79f90;
  techo(0.7, 4.6, 1.2, 2.1, T + 0.02, 'liso', VERDE);
  techo(5.3, 9.6, 0.75, 2.1, T + 0.02, 'liso', VERDE);
  techo(10.0, 16.0, 0.75, 2.1, T + 0.02, 'concreto', GRAVA);
  techo(16.4, 37.0, 0.75, 2.1, T + 0.02, 'liso', VERDE);
  techo(38.3, 39.9, 0.75, 8.8, T + 0.02, 'liso', VERDE);
  techo(38.3, 39.9, 20.5, 22.6, T + 0.02, 'liso', VERDE);
  techo(38.3, 39.2, 22.8, 26.1, T + 0.02, 'liso', VERDE);

  // basement louvres
  const louvre = (c, a0, a1, p) => {
    const s = sg(c);
    pano(c, a0, a1, 1.1, 1.65, p + s * 0.012, 'metal', NEGRO);
    for (let i = 0; i < 4; i++) pano(c, a0, a1, 1.17 + i * 0.13, 1.21 + i * 0.13, p + s * 0.025, 'metal', 0x4a4540);
    bx(c, a0 - 0.05, a1 + 0.05, 1.0, 1.1, p, p + s * 0.04, 'ladrillo', SILL);
    const m = (a0 + a1) / 2;
    bx(c, m - 0.12, m + 0.12, 1.88, 2.0, p, p + s * 0.14, 'metal', 0x9b9d9c);
  };
  louvre('frente', 0.9, 4.2, 0.9);
  for (const v of [[6.6, 9.2], [11.6, 15.2], [17.4, 20.6], [22.8, 25.8], [28.0, 31.0], [33.4, 36.4]]) louvre('frente', v[0], v[1], 0.42);
  louvre('der', 4.4, 6.8, 40.2);
  louvre('der', 23.6, 25.4, 39.5);

  // ---------- entrance stairs ----------
  const n = 12, rise = T / n, tread = 0.22;
  for (let i = 0; i < n; i++) {
    const x1 = 40.2 - i * tread, x0 = i === n - 1 ? 37.0 : x1 - tread;
    caja(x0, x1, 0, (i + 1) * rise, 9.2, 12.9, 'concreto', i % 2 ? 0xd0cbc1 : 0xc4beb3);
  }
  for (let i = 0; i < n; i += 3) {
    const x = 40.09 - i * tread, y = (i + 1) * rise;
    caja(x - 0.03, x + 0.03, y, y + 0.95, 12.75, 12.81, 'metal', NEGRO);
  }
  const xa = 40.12, xb = 37.7;
  for (const h of [0.5, 0.9]) {
    const ya = rise + h, yb = rise + h + (xa - xb) / tread * rise;
    cuad([xa, ya, 12.78], [xb, yb, 12.78], [xb, yb + 0.08, 12.78], [xa, ya + 0.08, 12.78], 'metal', NEGRO);
  }

  // ---------- roof ----------
  const GR = 0x8f8a82;
  techo(0.4, 38.8, 1.8, 9.3, CORE + 0.02, 'concreto', GR);
  techo(0.4, 38.2, 9.3, 18.65, CORE + 0.02, 'concreto', GR);
  techo(0.4, 38.6, 18.65, 24.2, CORE + 0.02, 'concreto', GR);
  techo(0.4, 35.5, 24.2, 26.4, CORE + 0.02, 'concreto', GR);
  caja(0.4, 0.6, CORE, TOP, 1.8, 26.4, 'ladrillo', BR);
  caja(35.3, 35.5, CORE, TOP, 24.2, 26.4, 'ladrillo', BR);
  caja(35.5, 38.6, CORE, TOP, 24.0, 24.2, 'ladrillo', BR);
  // brick chimneys behind the front parapet
  for (const x of [12.0, 18.7, 31.2]) {
    caja(x, x + 1.1, CORE, 24.4, 1.85, 2.9, 'ladrillo', BR);
    caja(x + 0.2, x + 0.9, 24.4, 24.6, 2.05, 2.7, 'concreto', 0x77706a);
  }
  // lift and stair housing
  caja(17.0, 23.0, CORE, 25.3, 11.0, 16.0, 'ladrillo', BR2);
  caja(16.9, 23.1, 25.3, 25.4, 10.9, 16.1, 'concreto', CONC);
  win('frente', 18.5, 21.5, 23.7, 24.8, 11.0, [20.0], 3);
  // glazed rooftop room at the left end
  caja(1.5, 7.5, CORE, 24.9, 8.0, 14.0, 'liso', 0x6b625b);
  caja(1.4, 7.6, 24.9, 25.05, 7.9, 14.1, 'concreto', CONC);
  win('frente', 1.6, 7.4, 23.2, 24.8, 8.0, [3.05, 4.5, 5.95], 1);
  win('izq', 8.1, 13.9, 23.2, 24.8, 1.5, [10.0, 12.0], 4);
  win('der', 8.1, 13.9, 23.2, 24.8, 7.5, [10.0, 12.0], 3);
}
