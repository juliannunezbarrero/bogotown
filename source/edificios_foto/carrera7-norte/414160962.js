export const medidas = { ancho: 13.1, fondo: 18.2, alto: 6.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9c6048, BRICK2 = 0x85503c, SLAB = 0xb9b4aa, ROOF = 0x8d8b86;
  const WHITE = 0xe9e9e4, GLASS = 0x5f7078, DARK = 0x4a4038;
  const Y1 = 2.9, Y2 = 3.1, Y3 = 6.05, TOP = 6.3;

  // Lot outline: 0 A front right, 1 B front left, 2 C, 3 D, 4 E, 5 H, 6 I, 7 J
  const lot = [[13.1,1.3],[6.7,0],[5.6,5.1],[0,6],[1.2,17.5],[10.8,17.7],[13.0,6.3],[12.2,6.15]];
  const N = lot.length;

  // Outline moved inwards by d
  const inset = (d) => {
    const lines = lot.map((p, i) => {
      const q = lot[(i + 1) % N];
      const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz);
      const nx = -dz / L, nz = dx / L;
      return [nx, nz, nx * p[0] + nz * p[1] - d];
    });
    return lot.map((p, i) => {
      const a = lines[(i + N - 1) % N], b = lines[i];
      const det = a[0] * b[1] - a[1] * b[0];
      return [(a[2] * b[1] - a[1] * b[2]) / det, (a[0] * b[2] - a[2] * b[0]) / det];
    });
  };

  const ring = (poly, y0, y1, mat, col) => {
    for (let i = 0; i < N; i++) {
      const p = poly[i], q = poly[(i + 1) % N];
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
    }
  };
  const cap = (poly, y, mat, col) => {
    [[0,1,2,7],[2,3,4,5],[2,5,6,7]].forEach(f => {
      const v = f.map(k => [poly[k][0], y, poly[k][1]]);
      cuad(v[0], v[1], v[2], v[3], mat, col);
    });
  };

  // Solid cores
  caja(7.0, 11.8, 0, Y3, 1.6, 6.4, 'ladrillo', BRICK);
  caja(1.5, 10.4, 0, Y3, 6.3, 17.1, 'ladrillo', BRICK);

  // Brick skin following the oblique outline
  const W = inset(0.3);
  ring(W, 0, Y3, 'ladrillo', BRICK);
  ring(inset(0.26), 0, 0.35, 'concreto', 0x8b857b);

  // Ledge between storeys
  const ledge = inset(0.06);
  ring(ledge, Y1, Y2, 'concreto', SLAB);
  cap(ledge, Y1, 'concreto', SLAB);
  cap(ledge, Y2, 'concreto', SLAB);

  // Flat roof with thin projecting eaves
  const eave = inset(0.01);
  ring(eave, Y3, TOP, 'concreto', SLAB);
  cap(eave, Y3, 'liso', 0xd6d2c8);
  cap(eave, TOP, 'concreto', ROOF);

  // Wall-local helpers: s along the wall, o outwards
  const wall = (i) => {
    const p = W[i], q = W[(i + 1) % N];
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L;
    return { L, P: (s, y, o) => [p[0] + ux * s - uz * o, y, p[1] + uz * s + ux * o] };
  };
  const bar = (w, s0, s1, y0, y1, o, mat, col) => {
    const P = w.P;
    cuad(P(s0,y0,o), P(s1,y0,o), P(s1,y1,o), P(s0,y1,o), mat, col);
    cuad(P(s0,y0,0), P(s0,y0,o), P(s0,y1,o), P(s0,y1,0), mat, col);
    cuad(P(s1,y0,0), P(s1,y0,o), P(s1,y1,o), P(s1,y1,0), mat, col);
    cuad(P(s0,y1,0), P(s1,y1,0), P(s1,y1,o), P(s0,y1,o), mat, col);
    cuad(P(s0,y0,0), P(s1,y0,0), P(s1,y0,o), P(s0,y0,o), mat, col);
  };
  const win = (w, s0, s1, y0, y1, nx, transom) => {
    const g = 0.07, P = w.P;
    cuad(P(s0,y0,0.03), P(s1,y0,0.03), P(s1,y1,0.03), P(s0,y1,0.03), 'vidrio', GLASS);
    bar(w, s0, s1, y0, y0 + g, 0.08, 'metal', WHITE);
    bar(w, s0, s1, y1 - g, y1, 0.08, 'metal', WHITE);
    for (let k = 0; k <= nx; k++) {
      const c = s0 + g / 2 + (s1 - s0 - g) * k / nx;
      bar(w, c - g / 2, c + g / 2, y0 + g, y1 - g, 0.08, 'metal', WHITE);
    }
    if (transom) bar(w, s0 + g, s1 - g, y1 - 0.5, y1 - 0.45, 0.07, 'metal', WHITE);
    bar(w, s0 - 0.06, s1 + 0.06, y0 - 0.1, y0, 0.14, 'concreto', SLAB);
  };
  const grille = (w, s0, s1, y0, y1, step) => {
    const n = Math.max(2, Math.round((s1 - s0) / step));
    for (let k = 0; k <= n; k++) {
      const c = s0 + (s1 - s0) * k / n;
      bar(w, c - 0.02, c + 0.02, y0, y1, 0.13, 'metal', WHITE);
    }
    bar(w, s0, s1, y0, y0 + 0.06, 0.14, 'metal', WHITE);
    bar(w, s0, s1, y1 - 0.06, y1, 0.14, 'metal', WHITE);
  };
  const door = (w, s0, s1, y1, col) => {
    bar(w, s0 - 0.08, s1 + 0.08, 0, y1 + 0.08, 0.05, 'metal', WHITE);
    bar(w, s0, s1, 0.05, y1, 0.08, 'liso', col);
  };

  // Front wing, main facade
  let w = wall(0), L = w.L;
  win(w, L * 0.07, L * 0.46, 3.95, 5.75, 3, true);
  win(w, L * 0.54, L * 0.93, 3.95, 5.75, 3, true);
  win(w, L * 0.07, L * 0.46, 0.95, 2.55, 3, false);
  grille(w, L * 0.07, L * 0.46, 0.95, 2.55, 0.16);
  win(w, L * 0.54, L * 0.93, 0.95, 2.55, 3, false);
  grille(w, L * 0.54, L * 0.93, 0.95, 2.55, 0.16);

  // Return of the wing, facing the recessed forecourt
  w = wall(1); L = w.L;
  win(w, L * 0.3, L * 0.65, 3.95, 5.75, 2, true);
  door(w, L * 0.58, L * 0.58 + 1.0, 2.25, 0x5b3a28);
  win(w, L * 0.15, L * 0.42, 0.95, 2.4, 2, false);

  // Recessed front: white barred garage gate and ribbon window
  w = wall(2); L = w.L;
  win(w, L * 0.12, L * 0.88, 3.95, 5.75, 5, true);
  bar(w, L * 0.1, L * 0.65, 0.05, 2.5, 0.06, 'metal', 0xc9cac6);
  grille(w, L * 0.1, L * 0.65, 0.05, 2.5, 0.14);
  win(w, L * 0.73, L * 0.92, 0.95, 2.5, 1, false);

  // Left side: mostly blank party wall
  w = wall(3); L = w.L;
  win(w, L * 0.3, L * 0.3 + 1.0, 4.5, 5.6, 2, false);
  win(w, L * 0.65, L * 0.65 + 1.0, 4.5, 5.6, 2, false);

  // Back
  w = wall(4); L = w.L;
  for (let k = 0; k < 3; k++) {
    const c = L * (k + 0.5) / 3;
    win(w, c - 0.95, c + 0.95, 3.95, 5.6, 2, true);
    if (k === 1) door(w, c - 0.5, c + 0.5, 2.2, DARK);
    else win(w, c - 0.95, c + 0.95, 0.95, 2.45, 2, false);
  }

  // Right side, rear body: paired white windows
  w = wall(5); L = w.L;
  for (let k = 0; k < 4; k++) {
    const c = L * (k + 0.5) / 4;
    win(w, c - 0.9, c + 0.9, 3.95, 5.75, 2, true);
    win(w, c - 0.9, c + 0.9, 0.95, 2.5, 2, false);
    if (k < 3) {
      const m = L * (k + 1) / 4;
      bar(w, m - 0.15, m + 0.15, Y2, Y3, 0.06, 'ladrillo', BRICK2);
    }
  }

  // Right side, front wing
  w = wall(7); L = w.L;
  for (let k = 0; k < 2; k++) {
    const c = L * (k + 0.5) / 2;
    win(w, c - 0.85, c + 0.85, 3.95, 5.75, 2, true);
    win(w, c - 0.85, c + 0.85, 0.95, 2.5, 2, false);
    grille(w, c - 0.85, c + 0.85, 0.95, 2.5, 0.16);
  }

  // Low roof hatch
  caja(5.2, 6.6, TOP - 0.05, 6.45, 10, 11.4, 'metal', 0xa5a7a5);
}
