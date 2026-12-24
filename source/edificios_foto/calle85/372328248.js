export const medidas = { ancho: 35.7, fondo: 37.8, alto: 25.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9684e, LADO = 0x87503d, CRE = 0xd8c9a3, CREO = 0xc4b48d;
  const VID = 0x5d6b72, MAR = 0x2a2624, HIE = 0x1f2022, SOF = 0x74463a, GRIS = 0x8d8a84;
  const H = 2.8, B = 3.0, T = 0.35, N = 7, TOP = 23.1;
  const Y = f => B + f * H;

  // d = distance outward from plane p
  const P = (c, p, a, y, d) =>
    c === 'frente' ? [a, y, p - d] : c === 'fondo' ? [a, y, p + d] :
    c === 'izq' ? [p - d, y, a] : [p + d, y, a];
  const cj = (c, p, a0, a1, y0, y1, d0, d1, m, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - d1, p - d0, m, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p + d0, p + d1, m, col);
    else if (c === 'izq') caja(p - d1, p - d0, y0, y1, a0, a1, m, col);
    else caja(p + d0, p + d1, y0, y1, a0, a1, m, col);
  };
  const off = (c, p, d) => (c === 'frente' || c === 'izq') ? p - d : p + d;

  // Cheap flat window: dark frame panel with the glass over it
  const plana = (c, a0, a1, y0, y1, p) => {
    pano(c, a0, a1, y0, y1, off(c, p, 0.02), 'metal', MAR);
    pano(c, a0 + 0.06, a1 - 0.06, y0 + 0.06, y1 - 0.06, off(c, p, 0.04), 'vidrio', VID);
  };

  // Window with small-paned side lights: 'i' low side, 'd' high side, 'w' both, 'l' whole
  const lattice = (c, a0, a1, y0, y1, p) => {
    plana(c, a0, a1, y0, y1, p);
    const q = off(c, p, 0.055), m = (a0 + a1) / 2;
    pano(c, m - 0.02, m + 0.02, y0, y1, q, 'metal', MAR);
    for (let k = 1; k < 3; k++) {
      const y = y0 + (y1 - y0) * k / 3;
      pano(c, a0, a1, y - 0.02, y + 0.02, q, 'metal', MAR);
    }
  };
  const win = (c, a0, a1, y0, y1, p, t) => {
    if (t === 'l') { lattice(c, a0, a1, y0, y1, p); return; }
    const s = Math.min(0.85, (a1 - a0) * 0.28);
    let b0 = a0, b1 = a1;
    if (t === 'i' || t === 'w') { lattice(c, a0, a0 + s, y0, y1, p); b0 = a0 + s; }
    if (t === 'd' || t === 'w') { lattice(c, a1 - s, a1, y0, y1, p); b1 = a1 - s; }
    ventana(c, b0, b1, y0, y1, p, {vidrio: VID, marco: MAR});
  };

  // Brick skin with truly recessed windows
  const S = 0.75, HD = 2.25;
  const piel = (c, p, a0, a1, ops, n, top) => {
    for (let f = 0; f <= n; f++) {
      const y0 = f === 0 ? 2.8 : Y(f - 1) + HD;
      const y1 = f === n ? top : Y(f) + S;
      cj(c, p, a0, a1, y0, y1, -T, 0, 'ladrillo', LAD);
      if (f === n) break;
      let a = a0;
      for (const o of ops) {
        if (o[0] - a > 0.01) cj(c, p, a, o[0], Y(f) + S, Y(f) + HD, -T, 0, 'ladrillo', LAD);
        win(c, o[0], o[1], Y(f) + S, Y(f) + HD, off(c, p, -T), o[2]);
        cj(c, p, Math.max(a0, o[0] - 0.12), Math.min(a1, o[1] + 0.12), Y(f) + HD, Y(f) + HD + 0.22, 0, 0.05, 'ladrillo', LADO);
        a = o[1];
      }
      if (a1 - a > 0.01) cj(c, p, a, a1, Y(f) + S, Y(f) + HD, -T, 0, 'ladrillo', LAD);
    }
    cj(c, p, a0, a1, top, top + 0.1, -T, 0.05, 'ladrillo', LADO);
  };

  // Curved elements (always an odd number of segments, so the caps are clean strips)
  const arco = (a0, a1, sag, n) => {
    const r = [], m = (a0 + a1) / 2, h = (a1 - a0) / 2;
    for (let i = 0; i <= n; i++) {
      const t = Math.PI * i / n;
      r.push([m - h * Math.cos(t), sag * Math.sin(t)]);
    }
    return r;
  };
  const banda = (c, p, pts, y0, y1, m, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const u = pts[i], v = pts[i + 1];
      cuad(P(c, p, u[0], y0, u[1]), P(c, p, v[0], y0, v[1]), P(c, p, v[0], y1, v[1]), P(c, p, u[0], y1, u[1]), m, col);
    }
  };
  const tapa = (c, p, pts, y, back, m, col) => {
    const n = pts.length - 1;
    const q = i => P(c, p, pts[i][0], y, pts[i][1]);
    for (let i = 0; i < (n - 1) / 2; i++) cuad(q(i), q(i + 1), q(n - 1 - i), q(n - i), m, col);
    if (back < 0) {
      const a0 = pts[0][0], a1 = pts[n][0];
      cuad(P(c, p, a0, y, 0), P(c, p, a1, y, 0), P(c, p, a1, y, back), P(c, p, a0, y, back), m, col);
    }
  };
  const reja = (c, p, pts, y, alto, k) => {
    banda(c, p, pts, y + alto - 0.07, y + alto, 'metal', HIE);
    for (let i = 0; i < pts.length - 1; i++) {
      const u = pts[i], v = pts[i + 1];
      const L = Math.hypot(v[0] - u[0], v[1] - u[1]), w = 0.018 / L;
      for (let j = 0; j < k; j++) {
        const t = (j + 0.5) / k;
        const q = s => [u[0] + (v[0] - u[0]) * s, u[1] + (v[1] - u[1]) * s];
        const g = q(t - w), h = q(t + w);
        cuad(P(c, p, g[0], y, g[1]), P(c, p, h[0], y, h[1]), P(c, p, h[0], y + alto, h[1]), P(c, p, g[0], y + alto, g[1]), 'metal', HIE);
      }
    }
  };
  const balcon = (c, p, a0, a1, sag, y, back) => {
    const pts = arco(a0, a1, sag, 7);
    banda(c, p, pts, y - 0.5, y + 0.2, 'concreto', CRE);
    tapa(c, p, pts, y + 0.2, back, 'concreto', CREO);
    tapa(c, p, pts, y - 0.5, back, 'liso', SOF);
    reja(c, p, pts, y + 0.2, 0.85, 3);
  };
  // Cream balcony tower
  const torre = (c, p, a0, a1, sag) => {
    cj(c, p, a0, a0 + 0.65, 2.5, TOP + 0.3, -T, 0.03, 'concreto', CRE);
    cj(c, p, a1 - 0.65, a1, 2.5, TOP + 0.3, -T, 0.03, 'concreto', CRE);
    for (let f = 0; f < N; f++) {
      const y = Y(f);
      const top = f === N - 1 ? TOP + 0.3 : y + H;
      cj(c, p, a0 + 0.65, a1 - 0.65, y + 2.25, top, -T, 0, 'concreto', CRE);
      ventana(c, a0 + 0.65, a1 - 0.65, y + 0.2, y + 2.25, off(c, p, -T), {vidrio: VID, marco: MAR, nx: 3});
      balcon(c, p, a0 + 0.1, a1 - 0.1, sag, y, -T);
    }
  };

  const disco = (c, p, a, y, r, d, n, m, col) => {
    const q = i => {
      const t = 2 * Math.PI * i / n;
      return P(c, p, a + r * Math.cos(t), y + r * Math.sin(t), d);
    };
    for (let i = 0; i < n; i += 2) cuad(P(c, p, a, y, d), q(i), q(i + 1), q(i + 2), m, col);
  };
  const oculos = (c, p, a, n) => {
    cj(c, p, a - 0.28, a + 0.28, 2.8, Y(n - 1) + 1.5, 0, 0.04, 'concreto', CRE);
    for (let f = 0; f < n; f++) {
      const y = Y(f) + 1.5;
      cj(c, p, a - 0.5, a + 0.5, y - 0.5, y + 0.5, 0, 0.05, 'concreto', CRE);
      for (const o of [[0.42, 0], [-0.42, 0], [0, 0.42], [0, -0.42]])
        disco(c, p, a + o[0], y + o[1], 0.52, 0.06, 8, 'concreto', CRE);
      disco(c, p, a, y, 0.62, 0.08, 12, 'vidrio', VID);
      pano(c, a - 0.025, a + 0.025, y - 0.6, y + 0.6, off(c, p, 0.095), 'metal', MAR);
      pano(c, a - 0.6, a + 0.6, y - 0.025, y + 0.025, off(c, p, 0.095), 'metal', MAR);
    }
  };

  // ---------- Massing ----------
  const Y6 = Y(6), R = 22.75;
  caja(1.75, 30.65, 2.8, Y6, 0.35, 24, 'ladrillo', LAD);
  caja(1.75, 22, 2.8, Y6, 24, 37.6, 'ladrillo', LAD);
  caja(2.6, 30.65, Y6, R, 0.35, 24, 'ladrillo', LAD);
  caja(2.6, 22, Y6, R, 24, 37.6, 'ladrillo', LAD);
  caja(30.65, 35.3, 2.8, R, 4.35, 24, 'ladrillo', LAD);

  // ---------- Open ground floor with parking ----------
  caja(4.2, 30.4, 0, 2.8, 5.5, 24, 'ladrillo', LADO);
  caja(4.2, 22, 0, 2.8, 24, 37.6, 'ladrillo', LADO);
  caja(30.4, 35.3, 0, 2.8, 7, 24, 'ladrillo', LADO);
  for (const x of [7.4, 11.2, 15.7, 20.5, 24.3, 30.2])
    caja(x, x + 0.7, 0, 2.8, 0.1, 0.8, 'ladrillo', LAD);
  caja(34.5, 35.2, 0, 2.8, 4.5, 5.2, 'ladrillo', LAD);
  for (const z of [11.8, 16.7, 22.9, 28.5, 31.2, 36.6])
    caja(1.4, 2.2, 0, 2.8, z, z + 0.9, 'ladrillo', LAD);
  for (const x of [5, 12.2, 25.2])
    pano('frente', x, x + 4.6, 0, 2.5, 5.47, 'liso', 0x2b2725);
  ventana('frente', 17.4, 20.2, 0.05, 2.5, 5.5, {vidrio: VID, marco: MAR, nx: 3});
  ventana('izq', 24.6, 27.8, 0.05, 2.5, 4.2, {vidrio: VID, marco: MAR, nx: 3});
  pano('izq', 13, 16.4, 0, 2.5, 4.17, 'liso', 0x2b2725);
  pano('izq', 18, 22.4, 0, 2.5, 4.17, 'liso', 0x2b2725);
  aviso('izq', 22.95, 23.75, 1.7, 2.05, 1.38, '84-69', {fondo: LAD, tinta: 0x1c1a19});

  // ---------- Tall stone blade at the corner ----------
  caja(1.2, 4.2, 0, 25.7, -0.15, 1.6, 'concreto', CRE);
  caja(1.15, 4.25, 25.7, 25.8, -0.2, 1.65, 'concreto', CREO);
  for (let i = 0; i < 4; i++)
    pano('frente', 1.5 + i * 0.65, 1.95 + i * 0.65, 25.05, 25.4, -0.17, 'liso', 0x3a3630);
  for (const y of [8.6, 14.2, 19.8])
    pano('frente', 1.2, 4.2, y, y + 0.03, -0.165, 'liso', 0xa89a78);

  // ---------- Main facade ----------
  piel('frente', 0, 4.2, 16, [[4.9, 7.1, 'd'], [8.4, 10.8, 'i'], [12.2, 15.6, 'w']], N, TOP);
  torre('frente', 0, 16, 20.6, 1.1);
  piel('frente', 0, 20.6, 31, [[25, 30.65, 'w']], N, TOP);
  oculos('frente', 0, 22.8, N);
  // corner windows wrap round the right-hand edge
  piel('der', 31, 0.35, 4.35, [[0.35, 2.5, 'x']], N, TOP);
  for (let f = 0; f < N; f++)
    caja(30.65, 30.75, Y(f) + S, Y(f) + HD, 0.25, 0.35, 'metal', MAR);

  // ---------- Set-back curved balconies on the right ----------
  for (let f = 0; f < N; f++) {
    ventana('frente', 31.5, 34.9, Y(f) + 0.2, Y(f) + 2.25, 4.35, {vidrio: VID, marco: MAR, nx: 3});
    balcon('frente', 4.35, 31.05, 35.3, 1.8, Y(f), 0);
  }
  {
    const pts = arco(31.05, 35.3, 1.8, 7);
    banda('frente', 4.35, pts, R - 0.3, TOP + 0.2, 'concreto', CRE);
    tapa('frente', 4.35, pts, TOP + 0.2, 0, 'concreto', CREO);
    tapa('frente', 4.35, pts, R - 0.3, 0, 'liso', SOF);
  }

  // ---------- Left street facade ----------
  piel('izq', 1.4, 9, 24, [[12.6, 16.2, 'w'], [17.8, 20.6, 'd'], [21.2, 22.7, 'l']], 6, Y6 + 0.55);
  oculos('izq', 1.4, 10.8, 6);
  caja(1.75, 2.6, Y6, R, 24, 28.4, 'concreto', CRE);
  torre('izq', 1.4, 24, 28.4, 1.1);
  techo(1.4, 2.6, 24, 28.4, TOP + 0.3, 'concreto', CREO);
  cuad([2.6, R, 24], [2.6, R, 28.4], [2.6, TOP + 0.3, 28.4], [2.6, TOP + 0.3, 24], 'concreto', CRE);
  piel('izq', 1.4, 28.4, 37.6, [[31.8, 36.9, 'w']], 6, Y6 + 0.55);
  oculos('izq', 1.4, 30, 6);

  // Large curved bay beside the blade
  {
    const p = 1.75, a0 = 1.55, a1 = 9.1, n = 9;
    const ext = arco(a0, a1, 1.6, n), vid = arco(a0 + 0.1, a1 - 0.1, 1.35, n);
    banda('izq', p, ext, 0, 2.5, 'concreto', CRE);
    for (let f = 0; f <= 6; f++) {
      const y = Y(f), yt = f === 6 ? y + 0.5 : y + 0.3;
      const yb = f === 0 ? 2.5 : y - 0.55;
      banda('izq', p, ext, yb, yt, 'concreto', CRE);
      tapa('izq', p, ext, yt, 0, 'concreto', CREO);
      if (f > 0) tapa('izq', p, ext, yb, 0, 'concreto', CREO);
      if (f === 6) { reja('izq', p, ext, yt, 0.6, 3); break; }
      banda('izq', p, vid, yt, y + H - 0.55, 'vidrio', VID);
      for (let i = 1; i < n; i++) {
        const v = vid[i];
        pano('izq', v[0] - 0.05, v[0] + 0.05, yt, y + H - 0.55, p - v[1] - 0.03, 'metal', MAR);
      }
      reja('izq', p, ext, yt, 0.8, 3);
    }
    // Curved brick penthouse above it
    const q = 2.6, at = arco(2, 8.6, 1.1, 7), av = arco(2.05, 8.55, 1.0, 7);
    banda('izq', q, at, Y6, Y6 + 0.9, 'ladrillo', LAD);
    tapa('izq', q, at, Y6 + 0.9, 0, 'ladrillo', LADO);
    banda('izq', q, av, Y6 + 0.9, Y6 + 2.1, 'vidrio', VID);
    for (let i = 1; i < 7; i++) {
      const v = av[i];
      pano('izq', v[0] - 0.04, v[0] + 0.04, Y6 + 0.9, Y6 + 2.1, q - v[1] - 0.03, 'metal', MAR);
    }
    banda('izq', q, at, Y6 + 2.1, TOP + 0.3, 'ladrillo', LAD);
    tapa('izq', q, at, Y6 + 2.1, 0, 'ladrillo', LADO);
    tapa('izq', q, at, TOP + 0.3, -0.3, 'ladrillo', LADO);
    caja(2.6, 2.9, R, TOP + 0.3, 2, 8.6, 'ladrillo', LAD);
  }
  // Set-back penthouse windows
  for (const o of [[10.2, 11.2, 'l'], [13, 16, 'w'], [18.6, 21.8, 'w'], [31, 35.8, 'w']])
    win('izq', o[0], o[1], Y6 + 0.8, Y6 + 2.2, 2.6, o[2]);

  // ---------- Right side, courtyard and back (flat, cheap windows) ----------
  for (let f = 0; f < N; f++) {
    const y0 = Y(f) + S, y1 = Y(f) + HD;
    for (const z of [7, 12.5, 18.5]) plana('der', z, z + 2.4, y0, y1, 35.3);
    for (const z of [26.5, 32.5]) plana('der', z, z + 2.4, y0, y1, 22);
    for (const x of [24, 30]) plana('fondo', x, x + 2.8, y0, y1, 24);
    for (const x of [4, 9, 14, 18.6]) plana('fondo', x, x + 2.2, y0, y1, 37.6);
  }

  // ---------- Roof ----------
  techo(2.6, 30.65, 0.35, 24, R + 0.02, 'concreto', GRIS);
  techo(2.6, 22, 24, 37.6, R + 0.02, 'concreto', GRIS);
  techo(30.65, 35.3, 4.35, 24, R + 0.02, 'concreto', GRIS);
  caja(2.6, 2.9, R, TOP, 8.6, 24, 'ladrillo', LADO);
  caja(2.6, 2.9, R, TOP, 28.4, 37.6, 'ladrillo', LADO);
  caja(2.9, 22, R, TOP, 37.3, 37.6, 'ladrillo', LADO);
  caja(21.7, 22, R, TOP, 24, 37.3, 'ladrillo', LADO);
  caja(22, 35.3, R, TOP, 23.7, 24, 'ladrillo', LADO);
  caja(35, 35.3, R, TOP, 4.35, 23.7, 'ladrillo', LADO);
  // stair and lift housings, chimneys
  caja(12, 17, R, 25.2, 10, 14.5, 'ladrillo', LAD);
  caja(11.9, 17.1, 25.2, 25.35, 9.9, 14.6, 'concreto', GRIS);
  caja(9, 13, R, 25, 26, 30, 'ladrillo', LAD);
  caja(8.9, 13.1, 25, 25.15, 25.9, 30.1, 'concreto', GRIS);
  for (const c of [[22, 8], [27, 15], [17, 33]]) {
    caja(c[0], c[0] + 1.3, R, 24.3, c[1], c[1] + 0.8, 'ladrillo', LADO);
    caja(c[0] - 0.08, c[0] + 1.38, 24.3, 24.42, c[1] - 0.08, c[1] + 0.88, 'concreto', CREO);
  }
}
