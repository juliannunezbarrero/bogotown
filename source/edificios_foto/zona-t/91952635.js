export const medidas = { ancho: 12.5, fondo: 17.9, alto: 18.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9f7a5e, BR2 = 0x8c6950, CAP = 0x6f5444, SOF = 0xb9b1a5;
  const VID = 0x9fb0ba, VOS = 0x39434a, MAR = 0x2b2927, ROOF = 0x77706a;

  // vertical prism over a convex plan; top may be a height or a function of x
  function prisma(pts, y0, top, col, capCol, sofCol){
    const h = (p) => (typeof top === 'function' ? top(p[0]) : top);
    const n = pts.length;
    for (let i = 0; i < n; i++){
      const a = pts[i], b = pts[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], h(b), b[1]], [a[0], h(a), a[1]], 'ladrillo', col);
    }
    for (let i = 1; i < n - 1; i++){
      const a = pts[0], b = pts[i], c = pts[i + 1];
      const m = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2];
      const hm = (h(b) + h(c)) / 2;
      cuad([a[0], h(a), a[1]], [b[0], h(b), b[1]], [m[0], hm, m[1]], [c[0], h(c), c[1]], 'concreto', capCol);
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [m[0], y0, m[1]], [c[0], y0, c[1]], 'concreto', sofCol);
    }
  }
  // thin wall between two plan points, thickness towards the inside
  function murete(p, q, t, y0, top, col){
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const nx = -(q[1] - p[1]) / l * t, nz = (q[0] - p[0]) / l * t;
    prisma([p, q, [q[0] + nx, q[1] + nz], [p[0] + nx, p[1] + nz]], y0, top, col, CAP, col);
  }
  // panel on an oblique wall, s measured from p towards q
  function panel(p, q, s0, s1, y0, y1, o, mat, col){
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const dx = (q[0] - p[0]) / l, dz = (q[1] - p[1]) / l;
    const P = (s, y) => [p[0] + dx * s + dz * o, y, p[1] + dz * s - dx * o];
    cuad(P(s0, y0), P(s1, y0), P(s1, y1), P(s0, y1), mat, col);
  }
  function ventanaOblicua(p, q, s0, s1, y0, y1, nx){
    const g = 0.07;
    panel(p, q, s0, s1, y0, y1, 0.025, 'vidrio', VID);
    panel(p, q, s0, s1, y0, y0 + g, 0.06, 'metal', MAR);
    panel(p, q, s0, s1, y1 - g, y1, 0.06, 'metal', MAR);
    for (let i = 0; i <= nx; i++){
      const s = s0 + (s1 - s0 - g) * i / nx;
      panel(p, q, s, s + g, y0, y1, 0.06, 'metal', MAR);
    }
    panel(p, q, s0 - 0.06, s1 + 0.06, y0 - 0.12, y0, 0.04, 'ladrillo', BR2);
  }

  const L = (x) => 0.15 + (x - 5.42) * 0.564;
  const H = [4.3, 1.3], A = [5.42, 0.15], B = [6.9, L(6.9)], Bi = [6.26, 2.1];
  const D = [8.6, L(8.6)], E = [9.15, 3.1], F = [9.15, 6.4];

  // ---------- rear body ----------
  caja(0.3, 12.4, 0, 15.2, 6.4, 17.7, 'ladrillo', BR);
  techo(0.5, 12.2, 6.6, 17.5, 15.22, 'concreto', ROOF);
  caja(0.3, 12.4, 15.2, 15.8, 17.5, 17.7, 'ladrillo', BR);
  caja(0.3, 0.5, 15.2, 15.8, 6.4, 17.5, 'ladrillo', BR);
  caja(12.2, 12.4, 15.2, 15.8, 6.4, 17.5, 'ladrillo', BR);
  caja(0.5, 5.5, 15.2, 15.8, 6.4, 6.6, 'ladrillo', BR);
  caja(9.15, 12.2, 15.2, 15.8, 6.4, 6.6, 'ladrillo', BR);
  caja(4.5, 8, 15.2, 17.4, 10, 13.5, 'ladrillo', BR2);
  techo(4.5, 8, 10, 13.5, 17.42, 'concreto', ROOF);

  // ---------- left bay with the tall window ----------
  caja(0.45, 4.3, 0, 12.3, 1.3, 6.4, 'ladrillo', BR);
  techo(0.45, 4.3, 1.3, 6.4, 12.32, 'concreto', ROOF);
  ventana('frente', 0.6, 2.35, 4.9, 9.4, 1.3, {vidrio: VID, marco: MAR, nx: 2, ny: 3});
  ventana('frente', 0.6, 2.35, 1.3, 3.4, 1.3, {vidrio: VOS, marco: 0xc9c4b8, grosor: 0.05, nx: 7, ny: 7});
  pano('frente', 0.45, 2.45, 3.75, 3.95, 1.28, 'ladrillo', BR2);
  // angular brick pier beside the tall window
  prisma([[2.45, 1.32], [3.4, 0.17], [4.15, 1.32]], 0, 8.6, BR, CAP, BR);

  // ---------- ground floor, recessed under the overhang ----------
  caja(4.3, 9.15, 0, 3.9, 3.6, 6.4, 'ladrillo', BR2);
  prisma([[4.3, 1.4], [5.4, 0.9], [5.7, 1.1], [5.7, 3.6], [4.3, 3.6]], 0, 3.9, BR, SOF, BR);
  ventana('frente', 6.0, 7.75, 1.2, 3.7, 3.6, {vidrio: VOS, marco: MAR, nx: 2, ny: 1});
  pano('frente', 8.0, 9.1, 1.2, 3.75, 3.57, 'liso', 0x1d1b1a);
  // entrance steps
  for (let i = 0; i < 6; i++){
    const o = 0.1 + i * 0.28;
    prisma([[5.72, L(5.72) + o], [8.1, L(8.1) + o], [8.1, 3.6], [5.72, 3.6]],
      0, 0.2 * (i + 1), 0x8a5a48, 0x9a6a55, 0x8a5a48);
  }
  // brick stair wall, rising to the right
  murete([6.7, L(6.7) + 0.02], [8.1, L(8.1) + 0.02], 0.22, 0,
    (x) => 0.6 + Math.max(0, Math.min(1, (x - 6.7) / 1.4)) * 1.5, BR);
  prisma([[8.1, L(8.1) + 0.02], [8.6, L(8.6) + 0.02], [9.15, 3.1], [9.15, 3.6], [8.1, 3.6]], 0, 2.1, BR, CAP, BR);

  // ---------- main oblique volume, floors 2 to 4 ----------
  prisma([Bi, B, D, E], 3.9, 13.2, BR, ROOF, SOF);
  prisma([[4.3, 2.1], Bi, E, F, [4.3, 6.4]], 3.9, 12.3, BR, ROOF, SOF);
  // solid parts of the balcony corner; the gaps between them are recesses
  const W = [H, A, B, Bi, [4.3, 2.1]];
  prisma(W, 3.9, 8.0, BR, ROOF, SOF);
  prisma(W, 9.7, 10.2, BR, ROOF, SOF);
  prisma(W, 11.8, 12.3, BR, ROOF, SOF);
  const parapetos = [[8.0, 8.35], [10.2, 10.95], [12.3, 13.2]];
  for (const [y0, y1] of parapetos){
    murete(H, A, 0.2, y0, y1, BR);
    murete(A, B, 0.2, y0, y1, BR);
  }
  // glazing at the back of the recesses
  ventana('frente', 4.4, 6.1, 8.05, 9.65, 2.1, {vidrio: VOS, marco: MAR, nx: 2});
  ventana('frente', 4.4, 6.1, 10.25, 11.75, 2.1, {vidrio: VID, marco: MAR, nx: 2});
  // planting in the third-floor planter
  for (let i = 0; i < 7; i++){
    const x = 5.35 + i * 0.19;
    const z = L(x) + 0.32;
    const c = [0x4c6135, 0x5f7340, 0x6d5a48][i % 3];
    caja(x, x + 0.24, 8.0, 8.6 + (i * 3 % 4) * 0.1, z, z + 0.3, 'liso', c);
  }
  for (let i = 0; i < 4; i++){
    const x = 4.6 + i * 0.2;
    caja(x, x + 0.22, 8.0, 8.55 + (i % 2) * 0.15, 1.35, 1.65, 'liso', i % 2 ? 0x566b3a : 0x475a31);
  }

  // ---------- fifth floor and sloping crown ----------
  const T = (x) => 15.6 + Math.max(0, Math.min(1, (x - 5.5) / 3.1)) * 2.95;
  const U0 = [5.5, 2.0], U1 = [6.2, L(6.2)];
  prisma([U0, U1, D, [8.6, 6.4], [5.5, 6.4]], 12.3, T, BR, ROOF, SOF);
  prisma([D, E, F, [8.6, 6.4]], 12.3, T, BR, ROOF, SOF);
  // coping along the roof edge
  const copete = (p, q) => murete(p, q, 0.22, (T(p[0]) + T(q[0])) / 2 - 0.02, (x) => T(x) + 0.1, CAP);
  const N = 8;
  for (let i = 0; i < N; i++){
    const xa = U1[0] + (D[0] - U1[0]) * i / N;
    const xb = U1[0] + (D[0] - U1[0]) * (i + 1) / N;
    copete([xa, L(xa)], [xb, L(xb)]);
  }
  copete(D, E);
  copete(E, F);
  copete([5.5, 6.4], U0);

  // terrace parapet over the left bay
  caja(0.45, 4.35, 12.3, 13.2, 1.3, 1.5, 'ladrillo', BR);
  caja(0.45, 0.65, 12.3, 13.2, 1.5, 6.4, 'ladrillo', BR);
  caja(0.45, 4.35, 13.2, 13.26, 1.3, 1.52, 'concreto', CAP);
  ventana('frente', 1.2, 4.8, 12.4, 14.6, 6.4, {vidrio: VOS, marco: MAR, nx: 4});
  ventana('izq', 3.0, 5.4, 12.4, 14.5, 5.5, {vidrio: VOS, marco: MAR, nx: 2});

  // ---------- windows of the oblique main face ----------
  ventanaOblicua(A, D, 1.85, 3.45, 5.15, 6.9, 2);
  ventanaOblicua(A, D, 1.8, 3.5, 10.8, 12.45, 2);
  ventanaOblicua(A, D, 2.4, 3.05, 13.7, 15.15, 1);
  // brick band at the edge of the overhang
  panel(H, A, 0, Math.hypot(A[0] - H[0], A[1] - H[1]), 3.9, 4.08, 0.02, 'ladrillo', BR2);
  panel(A, D, 0, Math.hypot(D[0] - A[0], D[1] - A[1]), 3.9, 4.08, 0.02, 'ladrillo', BR2);
  panel(D, E, 0, Math.hypot(E[0] - D[0], E[1] - D[1]), 3.9, 4.08, 0.02, 'ladrillo', BR2);

  // small stair windows on the right side
  for (let i = 0; i < 5; i++){
    const y = 5.3 + i * 2.7;
    ventana('der', 4.7, 5.35, y, y + 0.95, 9.15, {vidrio: VID, marco: MAR});
  }

  // ---------- inferred windows on the set-back wing and rear ----------
  for (let f = 0; f < 5; f++){
    const y = 1.5 + f * 2.8;
    ventana('frente', 10.0, 11.6, y, y + 1.4, 6.4, {vidrio: VID, marco: MAR, nx: 2});
  }
  rejilla(0.8, 11.9, 0.9, 14.9, 4, 5, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 17.7, {vidrio: VID, marco: MAR, nx: 2});
  }, {margenX: 0.5, margenY: 0.65});
}
