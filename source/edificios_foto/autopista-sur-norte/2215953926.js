export const medidas = { ancho: 25, fondo: 51.9, alto: 12.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9c7057, BRICK2 = 0x85593f, DARK = 0x2a2522, ALU = 0xb9b4aa;
  const GLASS = 0x5d6b70, BASE = 0x8b8379;
  const TILE = [0xad7f6c, 0x9d6f5d, 0xb58875, 0xa57663];
  const INS = 0.45;

  const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const at = (p, y) => [p[0], y, p[1]];

  // Moves each edge of a convex outline inwards by its own distance
  function offset(poly, ds) {
    const n = poly.length;
    const lines = poly.map((p, i) => {
      const q = poly[(i + 1) % n];
      const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz);
      return { x: p[0] - dz / l * ds[i], z: p[1] + dx / l * ds[i], dx: dx / l, dz: dz / l };
    });
    return poly.map((p, i) => {
      const a = lines[(i + n - 1) % n], b = lines[i];
      const den = a.dx * b.dz - a.dz * b.dx;
      const t = ((b.x - a.x) * b.dz - (b.z - a.z) * b.dx) / den;
      return [a.x + a.dx * t, a.z + a.dz * t];
    });
  }

  function walls(poly, y0, y1) {
    poly.forEach((p, i) => {
      const q = poly[(i + 1) % poly.length];
      cuad(at(p, y0), at(q, y0), at(q, y1), at(p, y1), 'ladrillo', BRICK);
    });
  }

  // Soffit and dark fascia/gutter between wall top and eave line
  function eaves(out, wall, y) {
    out.forEach((p, i) => {
      const j = (i + 1) % out.length, q = out[j];
      cuad(at(wall[i], y), at(wall[j], y), at(q, y), at(p, y), 'liso', DARK);
      cuad(at(p, y), at(q, y), at(q, y + 0.2), at(p, y + 0.2), 'metal', DARK);
    });
  }

  // Tiled triangular slope, drawn in courses from edge a-b to point p
  function slope(a, b, p, rows) {
    for (let k = 0; k < rows; k++) {
      const a0 = lerp(a, p, k / rows), b0 = lerp(b, p, k / rows);
      const col = TILE[k % TILE.length];
      if (k === rows - 1) cuad(a0, b0, lerp(b0, p, 0.5), p, 'liso', col);
      else cuad(a0, b0, lerp(b, p, (k + 1) / rows), lerp(a, p, (k + 1) / rows), 'liso', col);
    }
  }

  // Raised ridge / hip tiles
  function cap(p, q) {
    const a = lerp(p, q, 0.04), b = q;
    const dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz);
    const nx = -dz / l * 0.17, nz = dx / l * 0.17;
    const up = v => [v[0], v[1] + 0.13, v[2]];
    for (const s of [-1, 1]) {
      const side = v => [v[0] + nx * s, v[1] - 0.05, v[2] + nz * s];
      cuad(side(a), side(b), up(b), up(a), 'liso', 0xbd9280);
    }
  }

  // Local frame of wall i: s metres along it, d metres outwards
  function edge(poly, i) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz);
    const ux = dx / l, uz = dz / l;
    return { l, pt: (s, y, d) => [p[0] + ux * s + uz * d, y, p[1] + uz * s - ux * d] };
  }

  function bar(e, s0, s1, y0, y1, d, mat, col) {
    const P = e.pt;
    cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), mat, col);
    cuad(P(s0, y0, 0), P(s0, y0, d), P(s0, y1, d), P(s0, y1, 0), mat, col);
    cuad(P(s1, y0, 0), P(s1, y0, d), P(s1, y1, d), P(s1, y1, 0), mat, col);
    cuad(P(s0, y1, 0), P(s1, y1, 0), P(s1, y1, d), P(s0, y1, d), mat, col);
    cuad(P(s0, y0, 0), P(s1, y0, 0), P(s1, y0, d), P(s0, y0, d), mat, col);
  }

  function win(e, s0, s1, y0, y1, nx) {
    const g = 0.16, P = e.pt;
    cuad(P(s0, y0, 0.03), P(s1, y0, 0.03), P(s1, y1, 0.03), P(s0, y1, 0.03), 'vidrio', GLASS);
    bar(e, s0, s1, y1 - g * 1.4, y1, 0.16, 'metal', DARK);
    bar(e, s0, s1, y0, y0 + g, 0.16, 'metal', DARK);
    bar(e, s0, s0 + g, y0 + g, y1 - g * 1.4, 0.16, 'metal', DARK);
    bar(e, s1 - g, s1, y0 + g, y1 - g * 1.4, 0.16, 'metal', DARK);
    for (let k = 1; k < nx; k++) {
      const s = s0 + (s1 - s0) * k / nx;
      bar(e, s - 0.035, s + 0.035, y0 + g, y1 - g * 1.4, 0.08, 'metal', ALU);
    }
    bar(e, s0 - 0.08, s1 + 0.08, y0 - 0.12, y0, 0.12, 'ladrillo', BRICK2);
  }

  function pipe(e, s, y1) { bar(e, s - 0.06, s + 0.06, 0, y1, 0.12, 'metal', DARK); }

  function plinth(poly, skip) {
    poly.forEach((p, i) => {
      if (skip.indexOf(i) >= 0) return;
      const e = edge(poly, i);
      bar(e, 0, e.l, 0, 0.35, 0.05, 'concreto', BASE);
    });
  }

  function chimney(x, z, y0, y1) {
    const h = 0.52;
    caja(x - h, x + h, y0, y1, z - h, z + h, 'ladrillo', BRICK);
    caja(x - h - 0.1, x + h + 0.1, y1 - 0.75, y1 - 0.55, z - h - 0.1, z + h + 0.1, 'ladrillo', BRICK2);
    caja(x - h - 0.1, x + h + 0.1, y1, y1 + 0.14, z - h - 0.1, z + h + 0.1, 'concreto', 0x7d746a);
    caja(x - 0.2, x + 0.2, y1 + 0.14, y1 + 0.42, z - 0.2, z + 0.2, 'metal', 0x4a4642);
    caja(x - 0.32, x + 0.32, y1 + 0.42, y1 + 0.5, z - 0.32, z + 0.32, 'metal', 0x4a4642);
  }

  // ---------- FRONT HOUSE ----------
  const F = [[12.7, 0], [25, 5.3], [22.3, 11.2], [12.9, 20.4], [8.5, 16.2], [6.2, 6.4]];
  const FW = offset(F, [INS, INS, INS, 0, INS, INS]);
  const fy = 6.9;
  caja(10, 19, 0, 6.8, 6, 12, 'ladrillo', BRICK);
  walls(FW, 0, fy);
  plinth(FW, [3]);
  eaves(F, FW, fy);
  const f = F.map(p => at(p, fy + 0.2));
  const P = [16.8, 10.1, 8], Q = [10, 9.6, 9.6], R = [13, 9.3, 9.2];
  slope(f[0], f[1], P, 16);
  slope(P, R, f[0], 12);
  slope(R, Q, f[0], 12);
  slope(f[5], f[0], Q, 14);
  slope(f[4], f[5], Q, 14);
  slope(Q, R, f[4], 10);
  slope(f[3], f[4], R, 12);
  slope(R, P, f[3], 12);
  slope(f[2], f[3], P, 14);
  slope(f[1], f[2], P, 14);
  cap(f[1], P); cap(f[2], P); cap(f[5], Q); cap(f[4], Q);
  cap(P, R); cap(Q, R); cap(f[0], P);

  let e = edge(FW, 0);               // right-hand street face
  win(e, 2.2, 5.9, 4.2, 6.5, 2);
  win(e, 2.2, 5.9, 0.9, 2.8, 2);
  win(e, 8.7, 11.2, 0.9, 2.8, 2);
  pipe(e, 7.6, fy);
  e = edge(FW, 5);                   // left-hand street face
  win(e, 4.1, 7.2, 4.2, 6.5, 2);
  win(e, 4.1, 7.2, 0.9, 2.8, 2);
  win(e, 0.9, 2.6, 4.2, 6.5, 1);
  pipe(e, e.l - 0.25, fy);
  e = edge(FW, 1);                   // right end, with the entrance
  win(e, 2.1, 3.2, 4.3, 6.3, 1);
  bar(e, 1.7, 3.0, 0, 2.4, 0.08, 'liso', 0x4b3020);
  bar(e, 1.4, 3.3, 2.5, 2.68, 0.4, 'concreto', 0x7d746a);
  e = edge(FW, 2);                   // rear right
  win(e, 1.6, 4.2, 4.2, 6.4, 2);
  win(e, 6.6, 9.2, 4.2, 6.4, 2);
  win(e, 1.6, 4.2, 0.5, 2.7, 2);
  win(e, 6.6, 9.2, 0.9, 2.7, 2);
  e = edge(FW, 4);                   // left side
  win(e, 1.6, 3.6, 4.2, 6.3, 2);
  win(e, 5.6, 7.6, 4.2, 6.3, 2);
  win(e, 3.4, 5.8, 0.9, 2.7, 2);
  chimney(13.5, 11, 6, 12);

  // ---------- MIDDLE HOUSE (taller) ----------
  const M = [[8.5, 16.2], [12.9, 20.4], [15, 35.7], [8.6, 35.3], [0.1, 30.5], [0.4, 21.2]];
  const MW = offset(M, [0, INS, 0, INS, INS, INS]);
  const my = 8.0;
  caja(4, 12, 0, 7.9, 22, 31, 'ladrillo', BRICK);
  walls(MW, 0, my);
  plinth(MW, [0, 2]);
  eaves(M, MW, my);
  const m = M.map(p => at(p, my + 0.2));
  const mA = [8, 11.3, 24.2], mB = [8.4, 11.3, 29.6];
  slope(m[0], m[1], mA, 14);
  slope(m[1], m[2], mB, 14);
  slope(mA, mB, m[1], 12);
  slope(m[2], m[3], mB, 14);
  slope(m[3], m[4], mB, 14);
  slope(m[4], m[5], mA, 14);
  slope(mB, mA, m[4], 12);
  slope(m[5], m[0], mA, 14);
  cap(mA, mB); cap(mB, mA);
  cap(m[0], mA); cap(m[1], mA); cap(m[5], mA);
  cap(m[2], mB); cap(m[3], mB); cap(m[4], mB);

  e = edge(MW, 1);
  for (const s of [2, 6.4, 10.8]) {
    win(e, s, s + 2.6, 4.6, 7.0, 2);
    win(e, s, s + 2.6, 0.6, 2.9, 2);
  }
  pipe(e, 5.5, my);
  e = edge(MW, 3);
  win(e, 1.4, 3.6, 4.6, 6.8, 2); win(e, 5.4, 7.6, 4.6, 6.8, 2);
  win(e, 3.2, 6.0, 0.9, 2.9, 2);
  e = edge(MW, 4);
  win(e, 1.2, 3.6, 4.6, 6.8, 2); win(e, 5.0, 7.4, 4.6, 6.8, 2);
  win(e, 1.2, 3.6, 0.9, 2.9, 2); win(e, 5.0, 7.4, 0.9, 2.9, 2);
  e = edge(MW, 5);
  win(e, 1.6, 4.4, 4.6, 6.8, 2);
  win(e, 1.6, 4.4, 0.9, 2.9, 2);
  chimney(6.2, 27, 6, 12.4);

  // ---------- REAR HOUSE (upper floor set back over a tiled lower roof) ----------
  const B = [[8.6, 35.3], [15, 35.7], [25, 44.3], [22, 49.2], [12.9, 51.9], [6.2, 45.1]];
  const BL = offset(B, [0, INS, INS, INS, INS, INS]);
  const BE = offset(B, [0, 2.5, 2.0, 0, 0, 0]);
  const BW = offset(B, [0, 2.95, 2.45, INS, INS, INS]);
  const ly = 3.5, by = 6.9;
  caja(10, 17, 0, 6.8, 42, 47, 'ladrillo', BRICK);
  walls(BL, 0, ly);
  walls(BW, 0, by);
  plinth(BL, [0]);
  for (const i of [1, 2]) {
    const a = B[i], b = B[i + 1], u = BW[i], v = BW[i + 1];
    cuad(at(BL[i], ly), at(BL[i + 1], ly), at(b, ly), at(a, ly), 'liso', DARK);
    cuad(at(a, ly), at(b, ly), at(b, ly + 0.2), at(a, ly + 0.2), 'metal', DARK);
    const a0 = at(a, ly + 0.2), b0 = at(b, ly + 0.2), a1 = at(u, 4.5), b1 = at(v, 4.5);
    for (let k = 0; k < 9; k++) {
      cuad(lerp(a0, a1, k / 9), lerp(b0, b1, k / 9),
        lerp(b0, b1, (k + 1) / 9), lerp(a0, a1, (k + 1) / 9), 'liso', TILE[k % 4]);
    }
  }
  cap(at(B[2], ly + 0.2), at(BW[2], 4.5));
  for (const i of [1, 3]) {          // close the ends of the lower roof
    cuad(at(BL[i], ly - 0.05), at(BW[i], ly - 0.05), at(BW[i], 4.5), at(B[i], ly + 0.2), 'ladrillo', BRICK);
  }
  eaves(BE, BW, by);
  const b = BE.map(p => at(p, by + 0.2));
  const T = [13.4, 10, 43.8];
  for (let i = 0; i < 6; i++) {
    slope(b[i], b[(i + 1) % 6], T, 14);
    cap(b[i], T);
  }
  e = edge(BL, 1);
  win(e, 1.6, 5.0, 0.6, 2.9, 3);
  win(e, 7.4, 10.4, 0.6, 2.9, 2);
  e = edge(BL, 2);
  win(e, 1.4, 3.6, 0.9, 2.8, 2);
  e = edge(BW, 1);
  win(e, e.l * 0.14, e.l * 0.42, 4.75, 6.5, 2);
  win(e, e.l * 0.58, e.l * 0.86, 4.75, 6.5, 2);
  e = edge(BW, 2);
  win(e, e.l * 0.28, e.l * 0.72, 4.75, 6.5, 2);
  e = edge(BW, 3);
  win(e, e.l * 0.3, e.l * 0.7, 4.3, 6.4, 2);
  e = edge(BL, 3);
  win(e, 3.2, 6.0, 0.9, 2.8, 2);
  e = edge(BW, 4);
  win(e, 1.4, 3.6, 4.3, 6.4, 2); win(e, 5.4, 7.6, 4.3, 6.4, 2);
  win(e, 1.4, 3.6, 0.9, 2.8, 2); win(e, 5.4, 7.6, 0.9, 2.8, 2);
  e = edge(BW, 5);
  win(e, 1.8, 4.0, 4.3, 6.4, 2); win(e, 5.6, 7.8, 4.3, 6.4, 2);
  win(e, 3.6, 6.2, 0.9, 2.8, 2);
  chimney(12.2, 45.8, 6, 11.6);
}
