export const medidas = { ancho: 31, fondo: 26.9, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8593f, STONE = 0xcbbf9f, STONE2 = 0xb9ad8d, CREAM = 0xd9cfb4, WHITE = 0xe9e8e2;
  const DARK = 0x25272a, GLASS = 0x6f7f88, ROOF = 0x6b6862, YEL = 0xd9b961;
  const X0 = 0.5, X1 = 14.5, ZF = 3, ZB = 22.3;

  // ---------- helpers ----------
  // point on a face, "o" metres outwards from plane p
  const P = (c, a, y, p, o) =>
    c === 'frente' ? [a, y, p - o] : c === 'fondo' ? [a, y, p + o] :
    c === 'der' ? [p + o, y, a] : [p - o, y, a];
  const out = (c, p, o) => (c === 'frente' || c === 'izq') ? p - o : p + o;
  // box attached to a face
  const B = (c, a0, a1, y0, y1, p, o, mat, col) => {
    const q0 = Math.min(out(c, p, o), out(c, p, -0.03));
    const q1 = Math.max(out(c, p, o), out(c, p, -0.03));
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, q0, q1, mat, col);
    else caja(q0, q1, y0, y1, a0, a1, mat, col);
  };
  const soffit = (x0, x1, y, z0, z1, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // semicircular ring with its outer edge
  const ring = (c, m, ys, r0, r1, p, o, col) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
      const q = (t, r, d) => P(c, m + Math.cos(t) * r, ys + Math.sin(t) * r, p, d);
      cuad(q(t0, r0, o), q(t0, r1, o), q(t1, r1, o), q(t1, r0, o), 'liso', col);
      cuad(q(t0, r1, 0), q(t0, r1, o), q(t1, r1, o), q(t1, r1, 0), 'liso', col);
    }
  };

  // arched ground floor window with white grille
  const arco = (c, m, w, y0, ytop, p) => {
    const r = w / 2, ys = ytop - r, n = 8;
    ventana(c, m - r, m + r, y0, ys, out(c, p, 0.02), {vidrio: GLASS, marco: WHITE, nx: 4, ny: 3});
    for (let i = 0; i < n; i++) {
      const a = -r + w * i / n, b = -r + w * (i + 1) / n;
      const ha = Math.sqrt(Math.max(0, r * r - a * a)), hb = Math.sqrt(Math.max(0, r * r - b * b));
      cuad(P(c, m + a, ys - 0.01, p, 0.03), P(c, m + b, ys - 0.01, p, 0.03),
           P(c, m + b, ys + hb, p, 0.03), P(c, m + a, ys + ha, p, 0.03), 'vidrio', GLASS);
    }
    for (let i = 1; i < 4; i++) {
      const a = -r + w * i / 4, h = Math.sqrt(r * r - a * a);
      B(c, m + a - 0.02, m + a + 0.02, ys - 0.02, ys + h, p, 0.07, 'liso', WHITE);
    }
    ring(c, m, ys, r - 0.03, r + 0.2, p, 0.1, STONE);
    B(c, m - r - 0.2, m - r + 0.01, y0, ys, p, 0.1, 'liso', STONE);
    B(c, m + r - 0.01, m + r + 0.2, y0, ys, p, 0.1, 'liso', STONE);
    B(c, m - r - 0.28, m + r + 0.28, y0 - 0.15, y0, p, 0.17, 'liso', STONE);
    B(c, m - 0.12, m + 0.12, ytop - 0.03, ytop + 0.32, p, 0.17, 'liso', CREAM);
  };

  // upper window: stone surround, sill with brackets, white grille
  const alta = (c, m, w, y0, y1, p, reja) => {
    const h = w / 2;
    B(c, m - h - 0.17, m + h + 0.17, y0 - 0.02, y1 + 0.16, p, 0.06, 'liso', STONE);
    ventana(c, m - h, m + h, y0, y1, out(c, p, 0.07), {vidrio: GLASS, marco: WHITE, nx: 2, ny: 2});
    B(c, m - h - 0.27, m + h + 0.27, y0 - 0.15, y0 - 0.01, p, 0.2, 'liso', STONE);
    B(c, m - h - 0.14, m - h + 0.02, y0 - 0.32, y0 - 0.14, p, 0.13, 'liso', STONE2);
    B(c, m + h - 0.02, m + h + 0.14, y0 - 0.32, y0 - 0.14, p, 0.13, 'liso', STONE2);
    if (reja) baranda(c, m - h, m + h, y0 - 0.01, out(c, p, 0.16), {alto: 0.65, color: WHITE, cada: 0.14});
  };

  // fluted column with base and corinthian style capital
  const columna = (cx, cz) => {
    const n = 24, yb = 0.45, yt = 5.32;
    caja(cx - 0.43, cx + 0.43, 0, 0.3, cz - 0.43, cz + 0.43, 'concreto', STONE);
    caja(cx - 0.38, cx + 0.38, 0.3, 0.46, cz - 0.38, cz + 0.38, 'concreto', CREAM);
    const pt = (i, r, y) => {
      const t = 2 * Math.PI * (i % n) / n;
      return [cx + Math.cos(t) * r, y, cz + Math.sin(t) * r];
    };
    for (let i = 0; i < n; i++) {
      const f0 = i % 2 ? 0.9 : 1, f1 = i % 2 ? 1 : 0.9;
      cuad(pt(i, 0.35 * f0, yb), pt(i + 1, 0.35 * f1, yb), pt(i + 1, 0.29 * f1, yt), pt(i, 0.29 * f0, yt),
        'liso', i % 2 ? STONE : CREAM);
    }
    const tiers = [[5.3, 0.29, 5.56, 0.41], [5.52, 0.31, 5.84, 0.49]];
    for (const [a, ra, b, rb] of tiers) {
      for (let i = 0; i < n; i += 2) {
        cuad(pt(i, ra, a), pt(i + 2, ra, a), pt(i + 2, rb, b), pt(i, rb, b), 'liso', (i / 2) % 2 ? STONE2 : CREAM);
      }
    }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const x = cx + sx * 0.36, z = cz + sz * 0.36;
      caja(x - 0.08, x + 0.08, 5.66, 5.88, z - 0.08, z + 0.08, 'liso', CREAM);
    }
    caja(cx - 0.45, cx + 0.45, 5.84, 6.01, cz - 0.45, cz + 0.45, 'liso', STONE);
  };

  // ---------- main two-storey block ----------
  caja(X0, X1, 0, 6.05, ZF, ZB, 'ladrillo', BRICK);
  caja(X0 - 0.06, X1 + 0.06, 0, 0.35, ZF - 0.06, ZB + 0.06, 'concreto', STONE2);
  caja(X0 - 0.1, X1 + 0.1, 6.0, 6.9, ZF - 0.1, ZB + 0.1, 'liso', STONE);
  caja(X0 - 0.15, X1 + 0.15, 6.3, 6.38, ZF - 0.15, ZB + 0.15, 'liso', CREAM);
  caja(X0 - 0.28, X1 + 0.28, 6.88, 7.08, ZF - 0.28, ZB + 0.28, 'liso', STONE2);
  caja(X0 - 0.43, X1 + 0.43, 7.08, 7.3, ZF - 0.43, ZB + 0.43, 'liso', STONE);
  soffit(X0 - 0.28, X1 + 0.28, 6.88, ZF - 0.28, ZB + 0.28, STONE2);
  soffit(X0 - 0.43, X1 + 0.43, 7.08, ZF - 0.43, ZB + 0.43, STONE2);
  techo(X0 - 0.2, X1 + 0.2, ZF, ZB + 0.2, 7.33, 'concreto', ROOF);

  // corner quoins
  const H = 0.43;
  for (let k = 0; k < 13; k++) {
    const y0 = 0.36 + k * H, y1 = y0 + H - 0.045;
    caja(13.6, X1 + 0.1, y0, y1, ZF - 0.1, ZF + 0.9, 'liso', STONE);
    caja(X0 - 0.1, 0.9, y0, y1, ZF - 0.1, ZF + 0.9, 'liso', STONE);
    caja(X0 - 0.1, 1.3, y0, y1, ZB - 0.8, ZB + 0.1, 'liso', STONE);
  }
  caja(13.63, X1 + 0.05, 0.3, 6.02, ZF - 0.05, ZF + 0.87, 'liso', STONE2);
  caja(X0 - 0.05, 0.87, 0.3, 6.02, ZF - 0.05, ZF + 0.87, 'liso', STONE2);

  // ---------- main facade windows ----------
  const CX = 5.475;
  for (const m of [2.72, CX, 8.23]) alta('frente', m, 1.1, 3.8, 5.6, ZF, true);
  for (const m of [10.95, 12.75]) {
    alta('frente', m, 1.1, 3.8, 5.6, ZF, true);
    arco('frente', m, 1.2, 0.6, 2.95, ZF);
  }

  // ---------- entrance ----------
  B('frente', CX - 1.3, CX + 1.3, 0.15, 2.65, ZF, 0.08, 'liso', WHITE);
  pano('frente', CX - 0.55, CX + 0.55, 0.15, 2.3, ZF - 0.1, 'vidrio', DARK);
  for (const s of [-1, 1]) {
    const a = CX + s * 0.8;
    B('frente', a - 0.25, a + 0.25, 0.15, 2.3, ZF, 0.13, 'liso', WHITE);
    for (const [u, v] of [[0.3, 0.85], [0.98, 1.55], [1.68, 2.2]])
      B('frente', a - 0.17, a + 0.17, u, v, ZF, 0.16, 'liso', 0xd6d5cf);
    const q = CX + s * 1.22;
    B('frente', q - 0.14, q + 0.14, 0.15, 2.45, ZF, 0.22, 'liso', WHITE);
    // broken pediment over the door
    const xo = CX + s * 1.55, xi = CX + s * 0.3;
    const f = ZF - 0.32;
    cuad([xo, 2.7, f], [xi, 2.7, f], [xi, 3.28, f], [xo, 2.82, f], 'liso', WHITE);
    cuad([xo, 2.82, f], [xi, 3.28, f], [xi, 3.28, ZF], [xo, 2.82, ZF], 'liso', WHITE);
    cuad([xi, 2.7, f], [xi, 3.28, f], [xi, 3.28, ZF], [xi, 2.7, ZF], 'liso', WHITE);
    // wall lanterns
    const l = CX + s * 1.95;
    B('frente', l - 0.09, l + 0.09, 1.95, 2.35, ZF, 0.24, 'metal', DARK);
    B('frente', l - 0.13, l + 0.13, 2.35, 2.42, ZF, 0.28, 'metal', DARK);
  }
  B('frente', CX - 1.55, CX + 1.55, 2.45, 2.72, ZF, 0.32, 'liso', WHITE);
  B('frente', CX - 0.12, CX + 0.12, 2.7, 3.2, ZF, 0.24, 'liso', WHITE);

  // ---------- portico ----------
  caja(0.8, 10.15, 0, 0.15, 0.2, ZF, 'concreto', STONE2);
  for (const x of [1.35, 4.1, 6.85, 9.6]) columna(x, 0.72);
  columna(1.35, 2.85);
  columna(9.6, 2.85);
  caja(0.9, 10.05, 6.0, 6.95, 0.25, ZF, 'liso', STONE);
  soffit(0.9, 10.05, 5.995, 0.25, ZF, 0xdedbd0);
  caja(0.84, 10.11, 6.2, 6.27, 0.19, ZF, 'liso', CREAM);
  aviso('frente', 1.3, 9.65, 6.3, 6.72, 0.23, 'Asociación de Egresados de la Universidad de los Andes', {fondo: STONE, tinta: 0x7d6a45});
  caja(0.7, 10.25, 6.92, 7.1, 0.02, ZF, 'liso', STONE2);
  soffit(0.7, 10.25, 6.92, 0.02, ZF, STONE2);
  caja(0.45, 10.5, 7.1, 7.3, -0.32, ZF, 'liso', STONE);
  soffit(0.45, 10.5, 7.1, -0.32, ZF, STONE2);

  // dentils
  for (let x = 0.95; x < 9.95; x += 0.24) caja(x, x + 0.12, 6.78, 6.93, 0.13, 0.27, 'liso', CREAM);
  for (let x = 10.4; x < 14.5; x += 0.24) caja(x, x + 0.12, 6.74, 6.89, 2.78, 2.92, 'liso', CREAM);
  for (let z = 3.1; z < 13.4; z += 0.3) caja(14.58, 14.72, 6.74, 6.89, z, z + 0.14, 'liso', CREAM);
  for (let z = 3.1; z < 13.4; z += 0.3) caja(0.28, 0.42, 6.74, 6.89, z, z + 0.14, 'liso', CREAM);

  // pediment: brick tympanum, raking cornices and gable roof
  const xa = 0.45, xb = 10.5, yE = 7.3, yA = 8.45, zR = 8;
  cuad([xa, yE, 0.3], [CX, yE, 0.3], [xb, yE, 0.3], [CX, yA, 0.3], 'ladrillo', BRICK);
  cuad([xa, yE, zR], [CX, yE, zR], [xb, yE, zR], [CX, yA, zR], 'ladrillo', BRICK);
  for (const xo of [xa, xb]) {
    const rake = (zf, lo, hi, col) => {
      cuad([xo, yE + lo, zf], [CX, yA + lo, zf], [CX, yA + hi, zf], [xo, yE + hi, zf], 'liso', col);
      cuad([xo, yE + lo, zf], [CX, yA + lo, zf], [CX, yA + lo, 0.32], [xo, yE + lo, 0.32], 'liso', STONE2);
    };
    rake(-0.32, 0.14, 0.32, STONE);
    rake(-0.12, 0, 0.16, STONE2);
    cuad([xo, yE + 0.32, -0.32], [CX, yA + 0.32, -0.32], [CX, yA + 0.32, zR], [xo, yE + 0.32, zR], 'concreto', 0x7a7568);
    cuad([xo, yE, -0.32], [xo, yE + 0.32, -0.32], [xo, yE + 0.32, zR], [xo, yE, zR], 'liso', STONE);
    cuad([xo, yE, zR], [CX, yA, zR], [CX, yA + 0.32, zR], [xo, yE + 0.32, zR], 'liso', STONE2);
  }

  // rooftop chimney and equipment
  caja(11.2, 12.3, 7.3, 8.0, 5.6, 6.7, 'ladrillo', BRICK);
  caja(11.05, 12.45, 8.0, 8.12, 5.45, 6.85, 'metal', 0x4a4744);
  caja(5.5, 8.5, 7.3, 8.2, 14, 17, 'concreto', 0x9d998e);

  // ---------- side facades of the main block ----------
  for (const z of [4.85, 6.75, 8.65, 10.55, 12.4]) alta('der', z, 1.0, 3.8, 5.6, X1, z < 9);
  for (const z of [4.85, 6.75, 8.65]) arco('der', z, 1.1, 0.6, 2.95, X1);
  for (const z of [5.2, 7.9, 10.6, 13.3, 16, 18.7]) {
    alta('izq', z, 1.1, 3.8, 5.6, X0, false);
    alta('izq', z, 1.1, 0.95, 2.75, X0, false);
  }

  // ---------- rear low annex (left) ----------
  caja(0.5, 6.7, 0, 3.1, ZB - 0.05, 26.5, 'ladrillo', BRICK);
  caja(0.4, 6.8, 3.1, 3.35, ZB - 0.05, 26.6, 'liso', STONE);
  techo(0.6, 6.6, ZB + 0.1, 26.4, 3.37, 'concreto', ROOF);
  for (const x of [2.1, 5]) ventana('fondo', x - 0.6, x + 0.6, 1, 2.4, 26.5, {vidrio: GLASS, marco: WHITE, nx: 2});
  for (const x of [2.2, 4.6, 7]) alta('fondo', x, 1.1, 3.9, 5.6, ZB, false);

  // ---------- single-storey wing behind the car park ----------
  const WZ = 13.4, WX = 30.6, WB = 26.55;
  caja(X1 - 0.05, WX, 0, 4.5, WZ, WB, 'ladrillo', BRICK);
  caja(9.15, X1, 0, 4.5, ZB - 0.05, WB, 'ladrillo', BRICK);
  caja(X1, WX + 0.04, 0, 3.4, WZ - 0.06, WZ + 0.3, 'liso', WHITE);
  caja(X1, WX + 0.12, 3.35, 3.55, WZ - 0.16, WZ + 0.3, 'liso', STONE);
  caja(X1, WX + 0.18, 3.55, 3.72, WZ - 0.26, WZ + 0.3, 'liso', CREAM);
  caja(X1, WX + 0.1, 4.4, 4.65, WZ - 0.12, WB + 0.1, 'liso', STONE2);
  caja(X1, WX + 0.22, 4.65, 4.95, WZ - 0.3, WB + 0.2, 'liso', STONE);
  soffit(X1, WX + 0.22, 4.65, WZ - 0.3, WZ, STONE2);
  caja(9.1, X1, 4.4, 4.95, ZB, WB + 0.2, 'liso', STONE);
  techo(X1 + 0.1, WX, WZ, WB, 4.97, 'concreto', ROOF);
  techo(9.2, X1 + 0.1, ZB + 0.15, WB, 4.97, 'concreto', ROOF);

  // yellow blind arches on the white wall
  const wf = WZ - 0.06;
  for (let i = 0; i < 5; i++) {
    const m = 19.7 + i * 2.35;
    ring('frente', m, 2.15, 0.68, 0.84, wf, 0.08, YEL);
    for (const s of [-1, 1]) {
      const a = m + s * 0.76;
      B('frente', a - 0.08, a + 0.08, 0, 2.15, wf, 0.08, 'liso', YEL);
      B('frente', a - 0.13, a + 0.13, 2.07, 2.19, wf, 0.12, 'liso', YEL);
    }
    B('frente', m - 0.09, m + 0.09, 2.8, 3.12, wf, 0.12, 'liso', YEL);
  }
  B('frente', 18.4, WX, 0, 0.25, wf, 0.05, 'liso', 0xb8b5ab);

  // secondary entrance below the vaulted canopy
  B('frente', 14.75, 17.75, 0, 2.85, wf, 0.04, 'liso', 0xb9b9b4);
  ventana('frente', 15.0, 16.1, 0.05, 2.5, wf - 0.05, {vidrio: 0x4d5960, marco: WHITE, ny: 2});
  ventana('frente', 16.15, 17.25, 0.05, 2.5, wf - 0.05, {vidrio: 0x4d5960, marco: WHITE, ny: 2});
  const cm = 16.25, cr = 1.75, z0 = 11.05, N = 10;
  for (let i = 0; i < N; i++) {
    const q = (k, e, z) => {
      const t = Math.PI * k / N;
      return [cm + Math.cos(t) * (cr + e), 2.7 + Math.sin(t) * (0.8 + e), z];
    };
    cuad(q(i, 0, z0), q(i + 1, 0, z0), q(i + 1, 0, WZ), q(i, 0, WZ), 'metal', 0x77736a);
    cuad(q(i, -0.12, z0), q(i + 1, -0.12, z0), q(i + 1, 0, z0), q(i, 0, z0), 'metal', 0x4c4a47);
  }
  caja(17.88, 18.0, 0, 2.75, z0, z0 + 0.12, 'metal', WHITE);
  caja(17.88, 18.0, 2.62, 2.75, z0, WZ, 'metal', WHITE);
  caja(14.5, 14.62, 0, 2.75, z0, z0 + 0.12, 'metal', WHITE);
  caja(14.5, 14.62, 2.62, 2.75, z0, WZ, 'metal', WHITE);
  caja(17.9, 17.98, 0, 0.12, z0, WZ, 'metal', WHITE);
  ventana('der', z0 + 0.12, WZ - 0.08, 0.1, 2.64, 17.94, {vidrio: 0x9fb0b5, marco: WHITE, nx: 2, ny: 3});

  // rear windows of the wing
  for (let i = 0; i < 6; i++) {
    const x = 11.5 + i * 3.3;
    ventana('fondo', x - 0.7, x + 0.7, 1.3, 2.7, WB, {vidrio: GLASS, marco: WHITE, nx: 2});
  }
  caja(5.4, 9.95, 0.12, 1.08, 0.15, 0.48, 'concreto', STONE2);
  caja(20.7, 23.38, 3.32, 4.03, 13.05, WZ + 0.03, 'liso', WHITE);
}
