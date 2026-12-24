export const medidas = { ancho: 20.0, fondo: 31.4, alto: 19.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb58e6c, BRICK2 = 0xa47c5e, CREAM = 0xd2bd94, WOOD = 0x80552f,
        GLASS = 0x53616b, IRON = 0x24242a, ROOF = 0x77716a, CAP = 0x68665a;
  const X0 = 4.2, X1 = 18.1, Z0 = 0.2, Z1 = 31.1, XW = 0.2, ZW = 14.35;
  const YR = 16.4, H = 17.0;

  // point on a face: a = along the wall, d = distance out from the wall
  const pt = (c, a, y, p, d) =>
    c === 'frente' ? [a, y, p - d] :
    c === 'fondo' ? [a, y, p + d] :
    c === 'der' ? [p + d, y, a] : [p - d, y, a];
  const box = (c, a0, a1, y0, y1, p, d, m, col) => {
    const e = 0.03;
    if (c === 'frente') caja(a0, a1, y0, y1, p - d, p + e, m, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p - e, p + d, m, col);
    else if (c === 'der') caja(p - e, p + d, y0, y1, a0, a1, m, col);
    else caja(p - d, p + e, y0, y1, a0, a1, m, col);
  };

  // segmental-arched window with cream surround
  function arco(c, a0, a1, y0, y1, p, o) {
    const r = o.r || 0.26, ys = y1 - r, n = 6, j = 0.25, D = 0.13;
    ventana(c, a0, a1, y0, ys, p, { vidrio: GLASS, marco: WOOD, grosor: 0.08, saliente: 0.06, nx: o.nx || 4, ny: o.ny || 3 });
    box(c, a0 - j, a0, o.base, ys, p, D, 'concreto', CREAM);
    box(c, a1, a1 + j, o.base, ys, p, D, 'concreto', CREAM);
    const yy = t => ys + r * (1 - (2 * t - 1) * (2 * t - 1));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const b0 = a0 + (a1 - a0) * t0, b1 = a0 + (a1 - a0) * t1;
      const u0 = yy(t0), u1 = yy(t1);
      const c0 = a0 - j + (a1 - a0 + 2 * j) * t0, c1 = a0 - j + (a1 - a0 + 2 * j) * t1;
      const v0 = u0 + 0.27, v1 = u1 + 0.27;
      cuad(pt(c, b0, ys - 0.05, p, 0.03), pt(c, b1, ys - 0.05, p, 0.03), pt(c, b1, u1, p, 0.03), pt(c, b0, u0, p, 0.03), 'vidrio', GLASS);
      cuad(pt(c, b0, u0 - 0.08, p, 0.07), pt(c, b1, u1 - 0.08, p, 0.07), pt(c, b1, u1, p, 0.07), pt(c, b0, u0, p, 0.07), 'liso', WOOD);
      cuad(pt(c, b0, u0, p, D), pt(c, b1, u1, p, D), pt(c, c1, v1, p, D), pt(c, c0, v0, p, D), 'concreto', CREAM);
      cuad(pt(c, c0, v0, p, 0), pt(c, c1, v1, p, 0), pt(c, c1, v1, p, D), pt(c, c0, v0, p, D), 'concreto', CREAM);
      cuad(pt(c, b0, u0, p, 0), pt(c, b1, u1, p, 0), pt(c, b1, u1, p, D), pt(c, b0, u0, p, D), 'concreto', CREAM);
    }
    // close the ends of the arch band
    cuad(pt(c, a0 - j, ys, p, 0), pt(c, a0 - j, ys, p, D), pt(c, a0 - j, ys + 0.27, p, D), pt(c, a0 - j, ys + 0.27, p, 0), 'concreto', CREAM);
    cuad(pt(c, a1 + j, ys, p, 0), pt(c, a1 + j, ys, p, D), pt(c, a1 + j, ys + 0.27, p, D), pt(c, a1 + j, ys + 0.27, p, 0), 'concreto', CREAM);
    // triangular gaps between jamb and band
    cuad(pt(c, a0 - j, ys, p, D), pt(c, a0, ys, p, D), pt(c, a0, ys + 0.05, p, D), pt(c, a0 - j, ys + 0.27, p, D), 'concreto', CREAM);
    cuad(pt(c, a1, ys, p, D), pt(c, a1 + j, ys, p, D), pt(c, a1 + j, ys + 0.27, p, D), pt(c, a1, ys + 0.05, p, D), 'concreto', CREAM);
    if (o.sill) box(c, a0 - j - 0.05, a1 + j + 0.05, y0 - 0.16, y0, p, 0.2, 'concreto', CREAM);
  }

  // plain rectangular window with cream lintel, jambs and sill
  function recta(c, a0, a1, y0, y1, p, nx, ny) {
    ventana(c, a0, a1, y0, y1, p, { vidrio: GLASS, marco: WOOD, grosor: 0.07, saliente: 0.05, nx: nx, ny: ny });
    box(c, a0 - 0.17, a0, y0, y1, p, 0.1, 'concreto', CREAM);
    box(c, a1, a1 + 0.17, y0, y1, p, 0.1, 'concreto', CREAM);
    box(c, a0 - 0.17, a1 + 0.17, y1, y1 + 0.22, p, 0.1, 'concreto', CREAM);
    pano(c, a0 - 0.17, a1 + 0.17, y0 - 0.14, y0, c === 'frente' || c === 'izq' ? p - 0.03 : p + 0.03, 'concreto', CREAM);
  }

  // ---------- massing ----------
  caja(X0, X1, 0, YR, Z0, Z1, 'ladrillo', BRICK);
  caja(XW, X0, 0, YR, ZW, Z1, 'ladrillo', BRICK);
  // low side volume on the right
  caja(X1, 19.85, 0, 3.0, 3.2, Z1, 'ladrillo', BRICK2);
  caja(X1, 19.92, 3.0, 3.18, 3.1, Z1, 'concreto', CREAM);

  // ---------- roof and parapets ----------
  techo(X0 + 0.25, X1 - 0.25, Z0 + 0.25, Z1 - 0.25, YR + 0.03, 'concreto', ROOF);
  techo(XW + 0.25, X0 + 0.25, ZW + 0.25, Z1 - 0.25, YR + 0.03, 'concreto', ROOF);
  const w = 0.25;
  const bordes = [
    [X0, X1, Z0, Z0 + w], [X1 - w, X1, Z0 + w, Z1 - w], [XW, X1, Z1 - w, Z1],
    [XW, XW + w, ZW, Z1 - w], [XW + w, X0 + w, ZW, ZW + w], [X0, X0 + w, Z0 + w, ZW]
  ];
  for (const b of bordes) caja(b[0], b[1], YR, H - 0.32, b[2], b[3], 'ladrillo', BRICK);
  const q = 0.12;
  const cornisa = [
    [X0 - q, X1 + q, Z0 - q, Z0 + w], [X1 - w, X1 + q, Z0 + w, Z1 - w], [XW - q, X1 + q, Z1 - w, Z1 + 0.05],
    [XW - q, XW + w, ZW - 0.1, Z1 - w], [XW + w, X0 + w, ZW - 0.1, ZW + w], [X0 - q, X0 + w, Z0 + w, ZW - 0.1]
  ];
  for (const b of cornisa) {
    caja(b[0], b[1], H - 0.32, H - 0.07, b[2], b[3], 'concreto', CREAM);
    caja(b[0], b[1], H - 0.07, H, b[2], b[3], 'liso', CAP);
  }
  // chimney at the front right corner
  caja(17.45, 18.45, 0, 18.15, 0.9, 2.3, 'ladrillo', BRICK);
  caja(17.37, 18.53, 18.15, 18.35, 0.82, 2.38, 'concreto', CREAM);
  caja(17.7, 18.15, 18.35, 19.0, 1.05, 1.45, 'metal', 0x34363c);
  caja(17.7, 18.15, 18.35, 18.9, 1.7, 2.1, 'metal', 0x34363c);
  // roof hatch and skylights
  caja(8.6, 11.2, YR, YR + 0.5, 17, 19.2, 'concreto', 0x9a9184);
  techo(8.8, 11.0, 17.2, 19.0, YR + 0.53, 'vidrio', GLASS);
  caja(8.6, 11.2, YR, YR + 0.5, 23, 25.2, 'concreto', 0x9a9184);
  techo(8.8, 11.0, 23.2, 25.0, YR + 0.53, 'vidrio', GLASS);

  // ---------- main facade ----------
  const pisos = [[4.2, 6.3], [7.4, 9.35], [10.5, 12.4], [13.6, 15.45]];
  const cols = [[5.05, 7.35], [9.2, 11.75], [14.15, 16.3]];
  for (const f of pisos) for (const c of cols) {
    arco('frente', c[0], c[1], f[0], f[1], Z0, { base: f[0], sill: true, nx: 4, ny: 3 });
    baranda('frente', c[0], c[1], f[0], Z0 - 0.15, { alto: 0.65, color: IRON, cada: 0.3 });
  }
  // ground floor windows
  arco('frente', 5.05, 7.35, 0.95, 2.75, Z0, { base: 0.95, sill: true, nx: 4, ny: 3 });
  arco('frente', 9.2, 11.75, 0.95, 2.75, Z0, { base: 0.95, sill: true, nx: 4, ny: 3 });
  // wooden garage door with glazed upper half
  arco('frente', 13.3, 17.1, 1.2, 2.95, Z0, { base: 0, sill: false, nx: 10, ny: 3, r: 0.38 });
  box('frente', 13.3, 17.1, 0, 1.2, Z0, 0.05, 'liso', 0x8c5c33);
  for (let i = 0; i < 4; i++) {
    const a = 13.3 + i * 0.95;
    box('frente', a + 0.1, a + 0.85, 0.18, 1.05, Z0, 0.08, 'liso', 0x9a693c);
  }
  box('frente', 15.16, 15.24, 0, 2.85, Z0, 0.1, 'liso', 0x5f3d22);
  box('frente', 14.98, 15.42, 1.25, 1.42, Z0, 0.12, 'liso', 0xd0a13a);
  // stone base course
  box('frente', X0, 13.05, 0, 0.35, Z0, 0.07, 'concreto', 0xa79372);
  box('frente', 17.35, X1, 0, 0.35, Z0, 0.07, 'concreto', 0xa79372);
  // toothed cream quoins on the left corner
  for (let i = 0; i < 26; i++) {
    const y = 0.35 + i * 0.627;
    box('frente', X0 - 0.04, X0 + (i % 2 ? 0.38 : 0.58), y, y + 0.627, Z0, 0.06, 'concreto', CREAM);
  }
  pano('izq', Z0, Z0 + 0.45, 0, H - 0.32, X0 - 0.04, 'concreto', CREAM);

  // ---------- right side: wide arches alternating with narrow pairs ----------
  const anchas = [5.2, 13.6, 22.6], angostas = [8.6, 10.5, 16.9, 18.8, 26.2, 28.2];
  pisos.forEach((f, k) => {
    anchas.forEach((z, i) => {
      if (k === 3 && i === 0) return; // blank brick beside the chimney
      arco('der', z - 1.05, z + 1.05, f[0], f[1], X1, { base: f[0], sill: true, nx: 4, ny: 3 });
    });
    for (const z of angostas) {
      recta('der', z - 0.5, z + 0.5, f[0], f[1] - 0.05, X1, 2, 2);
      box('der', z - 0.5, z + 0.5, f[0] + 0.55, f[0] + 0.61, X1, 0.12, 'metal', IRON);
    }
  });

  // ---------- back ----------
  for (const f of pisos) for (const x of [2.6, 7.2, 11.6, 15.6])
    recta('fondo', x - 0.95, x + 0.95, f[0], f[1] - 0.05, Z1, 3, 1);
  recta('fondo', 6.2, 8.2, 0.95, 2.6, Z1, 3, 1);
  recta('fondo', 10.6, 12.6, 0.95, 2.6, Z1, 3, 1);
  box('fondo', 15.0, 16.1, 0, 2.3, Z1, 0.06, 'liso', WOOD);

  // ---------- left side: mostly party wall, light court windows ----------
  for (const f of pisos) {
    recta('izq', 8.6, 10.0, f[0], f[1] - 0.05, X0, 2, 1);
    recta('frente', 1.4, 3.0, f[0], f[1] - 0.05, ZW, 2, 1);
  }
}
