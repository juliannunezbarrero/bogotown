export const medidas = { ancho: 12.9, fondo: 19.8, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.1, X1 = 12.8, Z1 = 19.7, H = 7.4, R = 6.7;
  const BLANCO = 0xdedad8, LILA = 0x7b73bd, LILA2 = 0x6a62a8, NEGRO = 0x25262a;
  const GRIS = 0x85878a, VID = 0x59636b, POSTE = 0x3b4247;

  // ---------- main volume, roof terrace and parapets ----------
  caja(X0, X1, 0, R, 0, Z1, 'liso', BLANCO);
  techo(X0 + 0.15, X1 - 0.15, 0.15, Z1 - 0.15, R + 0.02, 'concreto', 0x9a958e);
  caja(X0, X1, R, H, 0, 0.18, 'liso', BLANCO);
  caja(X0, X1, R, H, Z1 - 0.18, Z1, 'liso', BLANCO);
  caja(X0, X0 + 0.18, R, H, 0.18, Z1 - 0.18, 'liso', BLANCO);
  caja(X1 - 0.18, X1, R, H, 0.18, Z1 - 0.18, 'liso', BLANCO);
  // purple side facade
  const P = X1 + 0.01;
  pano('der', 0, Z1, 0, H, P, 'liso', LILA);

  // ---------- strip window with louvred ends ----------
  function franja(cara, a0, a1, y0, y1, p, s, lama, nx){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: GRIS, grosor: 0.06, saliente: 0.06, nx: nx || 1});
    if (!lama) return;
    const ends = [[a0 + 0.05, a0 + 0.05 + lama], [a1 - 0.05 - lama, a1 - 0.05]];
    for (const e of ends){
      pano(cara, e[0], e[1], y0 + 0.05, y1 - 0.05, p + s * 0.045, 'metal', 0x4c4f52);
      const n = 6, dy = (y1 - y0 - 0.1) / n;
      for (let i = 0; i < n; i++){
        const y = y0 + 0.05 + i * dy;
        pano(cara, e[0], e[1], y + dy * 0.3, y + dy * 0.95, p + s * 0.055, 'metal', 0x9b9d9f);
      }
    }
  }
  // four strip windows of the main facade
  const fr = [[0.17, 3.07], [3.33, 6.25], [6.5, 9.4], [9.65, 12.52]];
  for (const f of fr) franja('frente', f[0], f[1], 5.62, 6.14, 0, -1, 0.4);
  // window turning the left corner
  franja('izq', 0.12, 2.6, 5.62, 6.14, X0, -1, 0.4);

  // ---------- main sign ----------
  const SG = 0xd3d2d6, MOR = 0x3d2470, VER = 0x2f7d36;
  caja(4.1, 8.95, 3.68, 5.08, -0.1, 0, 'liso', SG);
  aviso('frente', 5.52, 8.55, 4.27, 4.98, -0.11, 'KANICAT', {fondo: SG, tinta: MOR});
  aviso('frente', 5.52, 8.6, 3.86, 4.17, -0.11, 'CLINICA - VETERINARIA', {fondo: SG, tinta: VER});
  caja(5.6, 8.52, 4.2, 4.245, -0.13, -0.1, 'liso', VER);
  // logo: purple square, light dog, green cat
  caja(4.6, 5.4, 3.93, 4.87, -0.13, -0.1, 'liso', MOR);
  const L = (pts, z, c) => cuad(...pts.map(q => [4.6 + q[0] * 0.8, 3.93 + q[1] * 0.94, z]), 'liso', c);
  L([[0, 0], [0.62, 0], [0.7, 0.45], [0, 0.45]], -0.137, SG);
  L([[0, 0.45], [0.7, 0.45], [0.8, 0.72], [0.12, 0.6]], -0.137, SG);
  L([[0.12, 0.6], [0.8, 0.72], [0.62, 0.86], [0.32, 0.8]], -0.137, SG);
  L([[0.8, 0.72], [0.95, 0.62], [0.9, 0.84], [0.62, 0.86]], -0.137, SG);
  L([[0.08, 0], [0.62, 0], [0.56, 0.32], [0.12, 0.3]], -0.144, VER);
  L([[0.12, 0.3], [0.56, 0.32], [0.54, 0.52], [0.2, 0.52]], -0.144, VER);
  L([[0.2, 0.5], [0.54, 0.5], [0.5, 0.6], [0.3, 0.6]], -0.144, VER);
  L([[0.28, 0.58], [0.38, 0.58], [0.34, 0.7], [0.32, 0.7]], -0.144, VER);
  L([[0.42, 0.58], [0.52, 0.58], [0.5, 0.7], [0.48, 0.7]], -0.144, VER);

  // ---------- glazed ground floor under the canopy ----------
  const G = -1.08;
  caja(X0 + 0.1, X1 - 0.1, 0, 2.6, G, 0, 'liso', NEGRO);
  const post = [0.28, 3.95, 7.6, 10.3, 12.62];
  for (const x of post) caja(x - 0.08, x + 0.08, 0, 2.6, G - 0.1, G, 'metal', NEGRO);
  caja(X0 + 0.05, X1 - 0.05, 2.48, 2.64, G - 0.14, G, 'metal', NEGRO);
  caja(X0 + 0.1, X1 - 0.1, 2.04, 2.13, G - 0.08, G, 'metal', NEGRO);
  const VC = 0xa3aca9;
  for (let i = 0; i < 4; i++){
    const a = post[i] + 0.08, b = post[i + 1] - 0.08;
    ventana('frente', a, b, 0.35, 2.04, G, {vidrio: VC, marco: NEGRO, grosor: 0.04, saliente: 0.03, nx: 2});
    ventana('frente', a, b, 2.13, 2.48, G, {vidrio: VC, marco: NEGRO, grosor: 0.03, saliente: 0.03});
  }
  ventana('izq', G + 0.08, -0.08, 0.35, 2.48, X0 + 0.1, {vidrio: VC, marco: NEGRO, grosor: 0.05, saliente: 0.03});
  ventana('der', G + 0.08, -0.08, 0.35, 2.48, X1 - 0.1, {vidrio: VC, marco: NEGRO, grosor: 0.05, saliente: 0.03});
  // purple planter
  caja(X0, X1, 0, 0.5, -1.5, G, 'liso', LILA);
  techo(X0 + 0.07, X1 - 0.07, -1.43, G - 0.1, 0.51, 'liso', 0x3f4a2a);

  // sloped glass canopy with dark ribs
  const cy0 = 3.02, cy1 = 2.66, cz = -1.4;
  cuad([X0, cy0, 0], [X1, cy0, 0], [X1, cy1, cz], [X0, cy1, cz], 'vidrio', 0x8d9893);
  caja(X0, X1, cy1 - 0.09, cy1 + 0.02, cz - 0.05, cz + 0.02, 'metal', NEGRO);
  caja(X0, X1, cy0 - 0.04, cy0 + 0.05, -0.06, 0, 'metal', 0x55585a);
  const nr = 14;
  for (let i = 0; i <= nr; i++){
    const x = X0 + 0.03 + (X1 - X0 - 0.06) * i / nr, w = 0.025, t = 0.05;
    cuad([x - w, cy0 + t, 0], [x + w, cy0 + t, 0], [x + w, cy1 + t, cz], [x - w, cy1 + t, cz], 'metal', NEGRO);
    for (const s of [-w, w])
      cuad([x + s, cy0 + t, 0], [x + s, cy1 + t, cz], [x + s, cy1 - t, cz], [x + s, cy0 - t, 0], 'metal', NEGRO);
  }
  // triangular closures between glazing and canopy
  for (const x of [X0 + 0.1, X1 - 0.1])
    cuad([x, 2.58, 0], [x, 2.58, G], [x, 2.73, G], [x, cy0, 0], 'liso', NEGRO);

  // ---------- purple side facade ----------
  franja('der', 1.4, 4.8, 5.52, 6.06, P, 1, 0.45, 2);
  ventana('der', 5.3, 8.65, 4.5, 5.92, P, {vidrio: VID, marco: 0x55585f, grosor: 0.07});
  franja('der', 9.5, 12.4, 5.5, 6.04, P, 1, 0.45, 2);
  franja('der', 12.9, 19.0, 5.5, 6.04, P, 1, 0.45, 4);
  // entrance
  caja(P - 0.02, X1 + 0.05, 0, 2.62, 1.42, 1.5, 'metal', NEGRO);
  caja(P - 0.02, X1 + 0.05, 0, 2.62, 3.85, 3.93, 'metal', NEGRO);
  ventana('der', 1.5, 3.85, 0, 2.62, P, {vidrio: 0x2c3036, marco: NEGRO, grosor: 0.08, nx: 2});
  pano('der', 1.58, 3.77, 2.05, 2.11, P + 0.055, 'metal', NEGRO);
  // low windows at the rear
  for (const w of [[10.5, 12.0], [13.5, 14.7], [16.4, 17.6]])
    ventana('der', w[0], w[1], 1.6, 2.45, P, {vidrio: VID, marco: GRIS, grosor: 0.05, nx: 2});
  // wall joints
  pano('der', 0.98, 1.03, 2.95, 6.95, P + 0.01, 'liso', LILA2);
  pano('der', 12.62, 12.67, 2.8, 6.5, P + 0.01, 'liso', LILA2);
  pano('der', 0, 1.4, 2.93, 2.98, P + 0.01, 'liso', LILA2);

  // dog line drawing, traced from the photo
  const conv = (px, py) => {
    const s = 41 - 13.5 * (px - 225) / 403;
    return [19.6 * (1 / s - 1 / 41) / (1 / 27.5 - 1 / 41), 2.5 + (688 - py) / s];
  };
  const trazo = (pts) => {
    const q = pts.map(a => conv(a[0], a[1])), w = 0.045, x = P + 0.015;
    for (let i = 0; i < q.length - 1; i++){
      const dz = q[i + 1][0] - q[i][0], dy = q[i + 1][1] - q[i][1];
      const l = Math.sqrt(dz * dz + dy * dy), nz = -dy / l * w, ny = dz / l * w;
      const ez = dz / l * 0.025, ey = dy / l * 0.025;
      const a = [q[i][0] - ez, q[i][1] - ey], b = [q[i + 1][0] + ez, q[i + 1][1] + ey];
      cuad([x, a[1] + ny, a[0] + nz], [x, b[1] + ny, b[0] + nz], [x, b[1] - ny, b[0] - nz], [x, a[1] - ny, a[0] - nz], 'liso', 0xe6e3ef);
    }
  };
  trazo([[328, 582], [318, 580], [313, 588], [316, 603], [322, 610], [327, 600], [328, 582], [338, 576], [350, 577], [359, 580], [362, 590], [355, 600], [348, 594], [345, 582]]);
  trazo([[327, 602], [326, 620], [319, 640], [314, 655], [313, 670]]);
  trazo([[348, 596], [349, 615], [354, 640], [356, 665], [351, 690], [346, 715], [345, 733], [351, 744], [360, 742], [367, 730], [368, 712]]);
  trazo([[345, 733], [343, 748], [349, 757], [365, 760], [380, 756], [391, 749]]);

  // ---------- back and left sides (inferred) ----------
  rejilla(0.6, 12.3, 5.5, 6.05, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, {vidrio: VID, marco: GRIS, nx: 2});
  }, {margenX: 0.15, margenY: 0});
  ventana('fondo', 1.5, 4.0, 1.2, 2.4, Z1, {vidrio: VID, marco: GRIS, nx: 2});
  ventana('fondo', 8.5, 11.0, 1.2, 2.4, Z1, {vidrio: VID, marco: GRIS, nx: 2});

  // ---------- glass room on the terrace ----------
  const bx0 = X0 + 0.04, bx1 = 3.15, bz0 = 0.06, bz1 = 3.4, T = 9.2, S = 0x5d6064, VG = 0xc3ced3;
  for (const x of [bx0, bx1 - 0.1]) for (const z of [bz0, bz1 - 0.1])
    caja(x, x + 0.1, R, T, z, z + 0.1, 'metal', S);
  caja(bx1, bx1 + 0.1, H, T + 0.05, bz0, bz0 + 0.1, 'metal', S);
  for (const y of [H, 8.6, T - 0.08]){
    caja(bx0, bx1, y, y + 0.08, bz0, bz0 + 0.08, 'metal', S);
    caja(bx0, bx1, y, y + 0.08, bz1 - 0.08, bz1, 'metal', S);
    caja(bx0, bx0 + 0.08, y, y + 0.08, bz0, bz1, 'metal', S);
    caja(bx1 - 0.08, bx1, y, y + 0.08, bz0, bz1, 'metal', S);
  }
  for (let i = 1; i < 4; i++){
    const x = bx0 + (bx1 - bx0) * i / 4;
    caja(x - 0.03, x + 0.03, T - 0.06, T + 0.03, bz0, bz1, 'metal', S);
    if (i === 1 || i === 2) caja(x - 0.025, x + 0.025, H, T, bz0, bz0 + 0.06, 'metal', S);
  }
  const g = 0.045;
  cuad([bx0, H, bz0 + g], [bx1, H, bz0 + g], [bx1, T, bz0 + g], [bx0, T, bz0 + g], 'vidrio', VG);
  cuad([bx0, R, bz1 - g], [bx1, R, bz1 - g], [bx1, T, bz1 - g], [bx0, T, bz1 - g], 'vidrio', VG);
  cuad([bx0 + g, H, bz0], [bx0 + g, H, bz1], [bx0 + g, T, bz1], [bx0 + g, T, bz0], 'vidrio', VG);
  cuad([bx1 - g, R, bz0], [bx1 - g, R, bz1], [bx1 - g, T, bz1], [bx1 - g, T, bz0], 'vidrio', VG);
  cuad([bx0, T - 0.02, bz0], [bx1, T - 0.02, bz0], [bx1, T - 0.02, bz1], [bx0, T - 0.02, bz1], 'vidrio', VG);

  // ---------- chain-link fence around the terrace ----------
  const FH = 1.8, FT = H + FH;
  function malla(ax, az, bx, bz, n, ix, iz){
    const dx = bx - ax, dz = bz - az, len = Math.sqrt(dx * dx + dz * dz), ux = dx / len, uz = dz / len;
    const pt = (t, y) => [ax + ux * t, y, az + uz * t];
    const w = 0.009, C = 0x858b8e;
    for (let u = -FH + 0.2; u < len; u += 0.36){
      const t0 = Math.max(0, u), t1 = Math.min(len, u + FH);
      if (t1 - t0 < 0.06) continue;
      const a = H + t0 - u, b = H + t1 - u, c = FT - (t0 - u), d = FT - (t1 - u);
      cuad(pt(t0, a - w), pt(t1, b - w), pt(t1, b + w), pt(t0, a + w), 'metal', C);
      cuad(pt(t0, c - w), pt(t1, d - w), pt(t1, d + w), pt(t0, c + w), 'metal', C);
    }
    const r = 0.02;
    for (const y of [H, FT - 0.04])
      caja(Math.min(ax, bx) - r, Math.max(ax, bx) + r, y, y + 0.04, Math.min(az, bz) - r, Math.max(az, bz) + r, 'metal', POSTE);
    for (let i = 0; i <= n; i++){
      const q = pt(len * i / n, 0), h = 0.03;
      caja(q[0] - h, q[0] + h, H - 0.02, FT + 0.02, q[2] - h, q[2] + h, 'metal', POSTE);
      // angled arm at the top
      const ex = q[0] + ix * 0.28, ez = q[2] + iz * 0.28;
      cuad([q[0], FT - 0.04, q[2]], [ex, FT + 0.2, ez], [ex, FT + 0.26, ez], [q[0], FT + 0.03, q[2]], 'metal', POSTE);
      cuad([q[0] - h * Math.abs(iz), FT, q[2] - h * Math.abs(ix)], [q[0] + h * Math.abs(iz), FT, q[2] + h * Math.abs(ix)],
        [ex + h * Math.abs(iz), FT + 0.24, ez + h * Math.abs(ix)], [ex - h * Math.abs(iz), FT + 0.24, ez - h * Math.abs(ix)], 'metal', POSTE);
    }
  }
  const fx0 = X0 + 0.09, fx1 = X1 - 0.09, fz0 = 0.09, fz1 = Z1 - 0.09;
  malla(bx1 + 0.05, fz0, fx1, fz0, 4, 0, 1);
  malla(fx1, fz0, fx1, fz1, 6, -1, 0);
  malla(fx0, fz1, fx1, fz1, 4, 0, -1);
  malla(fx0, bz1, fx0, fz1, 5, 1, 0);
}
