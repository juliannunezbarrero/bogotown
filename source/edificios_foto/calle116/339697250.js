export const medidas = { ancho: 33.5, fondo: 19.8, alto: 15.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8664c, BR2 = 0x98573f, CO = 0x8f8b80, ST = 0x877f72, COP = 0x64382c;
  const FR = 0x3b3632, GL = 0xa3b2ba, GD = 0x39444b, TILE = 0x7d6a5e, RAIL = 0x2a2828;
  const L = 0.3, R = 33.2, G = 3.55, RF = 14.3, TOP = 14.75;
  const fl = [3.75, 6.35, 8.95, 11.55];

  // window on an oblique wall a->b, outward normal = (dz, -dx)
  function oblicua(ax, az, bx, bz, s0, s1, y0, y1, vid, nx) {
    const dx = bx - ax, dz = bz - az, len = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / len, uz = dz / len;
    const q = (a, b, c, d, o, mat, col) => {
      const p = (s, y) => [ax + ux * s + uz * o, y, az + uz * s - ux * o];
      cuad(p(a, c), p(b, c), p(b, d), p(a, d), mat, col);
    };
    q(s0, s1, y0, y1, 0.025, 'metal', FR);
    const g = 0.06, w = (s1 - s0 - g * (nx + 1)) / nx;
    for (let i = 0; i < nx; i++) {
      const a = s0 + g + i * (w + g);
      q(a, a + w, y0 + g, y1 - g, 0.05, 'vidrio', vid);
    }
  }

  // ---------- MAIN MASSING ----------
  caja(1.3, 32.1, G, 8.6, 1.4, 6.8, 'ladrillo', BR);
  caja(1.3, R, 8.6, RF, 1.4, 6.8, 'ladrillo', BR);
  caja(32.1, R, 0, 8.6, 2.6, 6.8, 'ladrillo', BR);
  // left flank: corner piece, recess, brick fin
  caja(L, 1.3, G, RF, 1.4, 2.8, 'ladrillo', BR);
  caja(L, 1.3, 0, RF, 5.3, 6.8, 'ladrillo', BR);
  // ground floor core
  caja(3.2, 32.1, 0, G, 1.0, 6.8, 'concreto', ST);
  caja(1.3, 3.2, 0, G, 2.8, 6.8, 'concreto', ST);

  // front layer between the loggias
  const log = [[6.5, 8.1], [11.95, 13.4], [17.3, 19.1], [22.75, 24.6], [28.3, 30.0]];
  let x = L;
  for (const [a, b] of log) {
    caja(x, a, G, RF, 0, 1.4, 'ladrillo', BR);
    x = b;
  }
  caja(30.0, 32.1, G, 8.6, 0, 1.4, 'ladrillo', BR);
  caja(30.0, R, 8.6, RF, 0, 1.4, 'ladrillo', BR);

  // rear wedge (the lot deepens toward the right)
  const A = [L, 6.8], B = [28, 19.7], C = [31.5, 11.5], D = [R, 6.8];
  const muro = (p, q) => {
    cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], TOP, q[1]], [p[0], TOP, p[1]], 'ladrillo', BR);
  };
  muro(B, A); muro(C, B); muro(D, C);
  cuad([A[0], RF, A[1]], [B[0], RF, B[1]], [C[0], RF, C[1]], [D[0], RF, D[1]], 'concreto', 0x77736c);
  techo(1.3, R, 1.4, 6.8, RF + 0.02, 'concreto', 0x77736c);
  techo(L, R, 0.2, 1.4, RF + 0.02, 'concreto', 0x77736c);

  // parapets and dark coping
  caja(L, R, RF, TOP - 0.1, 0, 0.22, 'ladrillo', BR);
  caja(L, R, TOP - 0.1, TOP, -0.05, 0.27, 'liso', COP);
  caja(L, L + 0.22, RF, TOP - 0.1, 0.22, 2.8, 'ladrillo', BR);
  caja(L, L + 0.25, TOP - 0.1, TOP, 0.27, 2.8, 'liso', COP);
  caja(1.3, 1.52, RF, TOP, 2.8, 5.3, 'ladrillo', BR);
  caja(L, 1.52, RF, TOP, 2.6, 2.8, 'ladrillo', BR);
  caja(L, 1.52, RF, TOP, 5.3, 5.5, 'ladrillo', BR);
  caja(L, L + 0.22, RF, TOP, 5.5, 6.8, 'ladrillo', BR);
  caja(R - 0.22, R, RF, TOP - 0.1, 0.22, 6.8, 'ladrillo', BR);
  caja(R - 0.25, R, TOP - 0.1, TOP, 0.27, 6.8, 'liso', COP);

  // ---------- FLAT LEFT COLUMN + ROUNDED BALCONY ----------
  for (let i = 0; i < 4; i++) {
    ventana('frente', 1.05, 2.45, fl[i] + 0.95, fl[i] + 2.2, 0, {vidrio: i === 0 ? GD : GL, marco: FR, nx: i === 0 ? 3 : 2});
  }
  const bp = [[0.75, 0], [0.95, -0.55], [1.35, -0.85], [2.15, -0.85], [2.55, -0.55], [2.75, 0]];
  const by0 = 8.7, by1 = 9.8;
  for (let i = 0; i < 5; i++) {
    const p = bp[i], q = bp[i + 1];
    cuad([p[0], by0, p[1]], [q[0], by0, q[1]], [q[0], by1, q[1]], [p[0], by1, p[1]], 'concreto', CO);
  }
  for (const y of [by0, by0 + 0.25]) {
    const v = i => [bp[i][0], y, bp[i][1]];
    cuad(v(0), v(1), v(4), v(5), 'concreto', CO);
    cuad(v(1), v(2), v(3), v(4), 'concreto', CO);
  }
  baranda('frente', 1.35, 2.15, by1, -0.82, {alto: 0.2, color: RAIL, cada: 0.4});

  // ---------- TRIANGULAR WINDOW BAYS (sawtooth) ----------
  const bays = [4.2, 9.4, 14.8, 20.2, 25.7, 31.1];
  bays.forEach((c, k) => {
    const a = [c - 1.0, 0], p = [c - 0.8, -0.55], b = [c + 1.0, 0];
    const w = (m, n, y0, y1, mat, col) =>
      cuad([m[0], y0, m[1]], [n[0], y0, n[1]], [n[0], y1, n[1]], [m[0], y1, m[1]], mat, col);
    w(a, p, G, TOP - 0.1, 'ladrillo', BR2);
    w(p, b, G, TOP - 0.1, 'ladrillo', BR);
    w(a, p, TOP - 0.1, TOP, 'liso', COP);
    w(p, b, TOP - 0.1, TOP, 'liso', COP);
    for (const y of [G, TOP]) {
      cuad([a[0], y, 0], [p[0], y, p[1]], [b[0], y, 0], [c, y, 0], y === G ? 'concreto' : 'liso', y === G ? ST : COP);
    }
    for (let i = 0; i < 4; i++) {
      const y0 = fl[i] + 0.92, y1 = fl[i] + 2.22;
      const col = (i + k) % 4 === 0 ? 0x68777f : GL;
      oblicua(p[0], p[1], b[0], b[1], 0.04, 1.42, y0, y1, col, 2);
      oblicua(a[0], a[1], p[0], p[1], 0.16, 0.56, y0, y1, GD, 1);
    }
  });

  // ---------- LOGGIAS ----------
  log.forEach(([a, b], k) => {
    caja(a, b, 13.5, RF, 0, 1.4, 'ladrillo', BR);       // lintel
    caja(a, b, 8.35, 8.95, 0, 1.4, 'ladrillo', BR);     // brick spandrel
    caja(a, b, G, 3.8, 0, 1.4, 'ladrillo', BR);
    for (const y of [5.8, 11.0]) {
      caja(a, b, y, y + 0.55, 0, 1.4, 'concreto', CO);
      caja(a - 0.06, b + 0.06, y, y + 0.62, -0.22, 0.02, 'concreto', CO);
    }
    const base = [3.8, 6.35, 8.95, 11.55], alto = [5.75, 8.3, 10.95, 13.45];
    for (let i = 0; i < 4; i++) {
      ventana('frente', a + 0.08, b - 0.08, base[i] + 0.03, alto[i], 1.4,
        {vidrio: (i + k) % 3 === 0 ? 0x55636b : 0x95a3a9, marco: FR, nx: 2});
      const alta = i % 2 === 1;
      baranda('frente', a + 0.02, b - 0.02, alta ? base[i] + 0.07 : base[i], alta ? -0.1 : 0.08,
        {alto: alta ? 0.65 : 0.85, color: RAIL, cada: 0.14});
    }
  });
  // plants on one top balcony
  caja(18.55, 18.95, 11.55, 12.6, 0.2, 0.6, 'liso', 0x4d6b35);

  // ---------- GROUND FLOOR ----------
  caja(L, R, 0, 0.9, -0.55, 2.8, 'ladrillo', TILE);           // terrace
  caja(L, 32.1, 3.05, G, 0, 1.0, 'concreto', ST);             // stone beam
  caja(L, 3.2, 3.3, G, 1.0, 2.8, 'concreto', ST);
  caja(L, 1.0, 3.05, 3.3, 1.0, 2.8, 'concreto', ST);
  caja(L, 0.95, 0.9, 3.05, 0, 0.7, 'concreto', ST);           // corner pillar
  caja(L, 0.8, 0.9, 3.05, 2.2, 2.8, 'ladrillo', BR);
  for (const [a, b] of [[5.2, 6.3], [10.9, 11.9], [16.4, 17.6], [20.2, 20.6], [22.7, 24.3], [26.1, 27.0], [30.5, 32.1]]) {
    caja(a, b, 0.9, 3.05, 0, 1.0, 'concreto', ST);
  }
  // left corner entrance (red door) and restaurant
  ventana('frente', 1.4, 2.2, 0.92, 3.0, 2.8, {vidrio: GD, marco: 0x9c2f25});
  pano('frente', 2.25, 3.15, 0.9, 3.05, 2.78, 'liso', 0x9c2f25);
  ventana('frente', 3.25, 5.15, 1.5, 3.03, 1.0, {vidrio: GD, marco: FR, nx: 2});
  ventana('frente', 6.35, 10.85, 1.5, 3.03, 1.0, {vidrio: GD, marco: FR, nx: 4});
  for (const [a, b] of [[3.0, 5.2], [6.3, 10.9]]) {
    caja(a, b, 0.9, 1.65, 0.05, 0.75, 'concreto', 0x74756f);
    const n = Math.round((b - a) / 0.55), s = (b - a) / n;
    for (let i = 0; i < n; i++) {
      caja(a + i * s + 0.04, a + (i + 1) * s - 0.06, 1.65, 1.82 + 0.09 * ((i * 2) % 3), 0.15, 0.65, 'liso', i % 2 ? 0x4c6838 : 0x3d5930);
    }
  }
  // round pale-green sign on the pilaster (octagon)
  {
    const cx = 5.75, cy = 2.5, r = 0.4, v = [];
    for (let i = 0; i < 8; i++) {
      const t = Math.PI / 8 + i * Math.PI / 4;
      v.push([cx + r * Math.cos(t), cy + r * Math.sin(t), -0.04]);
    }
    cuad(v[0], v[1], v[2], v[3], 'liso', 0xa9c4b0);
    cuad(v[0], v[3], v[4], v[7], 'liso', 0xa9c4b0);
    cuad(v[4], v[5], v[6], v[7], 'liso', 0xa9c4b0);
  }
  // drugstore
  ventana('frente', 11.95, 13.7, 0.92, 2.95, 0.7, {vidrio: 0x2c3338, marco: FR, nx: 2});
  caja(11.9, 16.4, 0.9, 3.05, 0.72, 1.0, 'liso', 0x55504a);
  ventana('frente', 13.8, 16.35, 0.95, 2.95, 0.7, {vidrio: 0x9fb0b6, marco: 0xd5d5d0, nx: 5, ny: 3});
  caja(11.9, 14.6, 2.95, 3.5, -0.12, 0.02, 'liso', 0x4b2a77);
  aviso('frente', 11.95, 14.0, 2.98, 3.47, -0.14, 'DROGUERIA', {fondo: 0x4b2a77, tinta: 0xffffff});
  pano('frente', 14.0, 14.57, 2.98, 3.47, -0.14, 'liso', 0xe8b52c);
  aviso('frente', 14.5, 15.2, 1.7, 2.6, 0.61, '10%', {fondo: 0xf2f2f2, tinta: 0x4b2a77});
  pano('frente', 12.95, 13.4, 1.0, 2.5, 0.61, 'liso', 0xe9dfe4);
  // barber shop
  ventana('frente', 17.65, 20.15, 0.95, 3.0, 0.98, {vidrio: 0x2f3a3c, marco: 0x26282a, nx: 4});
  aviso('frente', 18.4, 19.7, 3.15, 3.42, -0.03, 'BARBERIA', {fondo: 0x2a2c30, tinta: 0xe6e2d8});
  for (let i = 0; i < 6; i++) {
    caja(17.42, 17.56, 1.75 + i * 0.18, 1.93 + i * 0.18, -0.14, 0.01, 'liso', [0xb8322c, 0xf0f0f0, 0x2b4d8c][i % 3]);
  }
  // optical shop
  ventana('frente', 20.65, 21.6, 0.95, 3.0, 0.98, {vidrio: GD, marco: FR});
  ventana('frente', 21.65, 22.65, 0.95, 3.0, 0.98, {vidrio: 0x6d7a5c, marco: 0x3a3d30});
  caja(20.7, 22.3, 3.1, 3.5, -0.1, 0.01, 'liso', 0x23407f);
  aviso('frente', 20.72, 22.28, 3.12, 3.48, -0.12, 'OPTICA', {fondo: 0x23407f, tinta: 0xf4d03a});
  // right-hand shops
  ventana('frente', 24.35, 26.05, 0.95, 3.0, 0.98, {vidrio: GD, marco: FR, nx: 2});
  ventana('frente', 27.05, 30.45, 0.95, 2.95, 0.98, {vidrio: 0x2f3a3c, marco: 0x26282a, nx: 4});
  caja(27.0, 30.5, 3.05, 3.42, -0.08, 0.01, 'liso', 0x55702f);
  // open right corner: exposed concrete column under the overhang
  caja(32.6, 33.1, 0.9, 8.6, 0.8, 1.4, 'concreto', CO);
  caja(32.1, 33.15, 5.85, 6.2, 0.85, 2.6, 'concreto', CO);

  // ---------- STEPS, BRICK PLANTER WALL ----------
  for (const [a, b] of [[L, 6.6], [31.7, R]]) {
    caja(a, b, 0, 0.3, -1.45, -0.55, 'ladrillo', TILE);
    caja(a, b, 0.3, 0.6, -1.0, -0.55, 'ladrillo', TILE);
  }
  caja(6.6, 31.7, 0, 1.2, -1.4, -0.55, 'ladrillo', BR2);
  caja(6.6, 31.7, 1.2, 1.27, -1.45, -0.5, 'ladrillo', 0x8a4c38);
  for (const a of [7.0, 11.4, 15.6, 19.8, 23.8, 27.8]) {
    caja(a, a + 1.9, 1.27, 1.45, -1.25, -0.7, 'liso', 0x7d8f3a);
  }

  // ---------- LEFT SIDE ----------
  for (let i = 0; i < 4; i++) {
    const y = fl[i];
    ventana('izq', 1.55, 2.15, y + 0.85, y + 2.2, L, {vidrio: GD, marco: FR});
    ventana('izq', 2.95, 5.15, y + 0.4, y + 2.25, 1.3, {vidrio: i % 2 ? GL : 0x74838a, marco: FR, nx: 2});
    if (i % 2) caja(0.55, 1.3, y - 0.45, y + 0.3, 2.8, 5.3, 'concreto', CO);
    else caja(0.9, 1.3, y - 0.2, y + 0.15, 2.8, 5.3, 'ladrillo', BR);
  }
  ventana('izq', 2.95, 5.15, 0.6, 3.0, 1.3, {vidrio: GD, marco: FR, nx: 3});

  // ---------- RIGHT SIDE ----------
  for (let i = 0; i < 4; i++) {
    ventana('der', 3.7, 5.1, fl[i] + 0.95, fl[i] + 2.2, R, {vidrio: GL, marco: FR, nx: 2});
    oblicua(D[0], D[1], C[0], C[1], 1.7, 3.2, fl[i] + 0.95, fl[i] + 2.2, GL, 2);
    oblicua(C[0], C[1], B[0], B[1], 1.6, 3.0, fl[i] + 0.95, fl[i] + 2.2, GL, 2);
    oblicua(C[0], C[1], B[0], B[1], 5.4, 6.8, fl[i] + 0.95, fl[i] + 2.2, GL, 2);
  }

  // ---------- BACK ----------
  for (let i = 0; i < 4; i++) {
    for (let k = 0; k < 9; k++) {
      const s = 1.8 + k * 3.2, ancha = k % 2 === 0;
      oblicua(B[0], B[1], A[0], A[1], s, s + (ancha ? 1.7 : 1.1), fl[i] + (ancha ? 0.75 : 1.1), fl[i] + 2.2, (i + k) % 3 ? GL : 0x68777f, ancha ? 2 : 1);
    }
  }
  for (let k = 0; k < 5; k++) {
    oblicua(B[0], B[1], A[0], A[1], 2.2 + k * 5.6, 3.8 + k * 5.6, 1.4, 2.8, GD, 2);
  }

  // ---------- SATELLITE DISHES ----------
  for (const c of [3.6, 6.8, 9.0, 19.0, 21.4]) {
    caja(c - 0.04, c + 0.04, RF, 15.1, 0.3, 0.38, 'metal', 0x55585a);
    cuad([c - 0.3, 14.95, 0.26], [c + 0.2, 14.85, 0.3], [c + 0.3, 15.3, 0.42], [c - 0.2, 15.42, 0.38], 'metal', 0x4c5054);
  }
}
