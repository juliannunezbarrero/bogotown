export const medidas = { ancho: 16.0, fondo: 23.5, alto: 18.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xad6e50, BR2 = 0x9c6046, MARCO = 0x34342f, VID = 0x5f7078;
  const VERDE = 0x35433b, TEJA = 0x74746f, LOSA = 0x8d8880, RAIL = 0x8e99a2;
  const HUELLA = 0xc29a86, CONTRA = 0x93493a;
  const R = 14.9, F0 = 1.9, H = 2.6;

  // slight inset so frames and eaves stay inside the lot
  const M = (p) => [0.15 + p[0] * 15.7 / 16, 0.1 + p[1] * 23.2 / 23.5];
  const V = (x, y, z) => [Math.min(16, Math.max(0, x)), y, Math.min(23.5, Math.max(-1.5, z))];

  const O = [[0,5.5],[0,17.8],[5.5,23.5],[11.8,23.3],[15.9,19.7],[14.5,17],[14.4,13.2],
    [13,11.1],[14.6,10],[14.6,6.7],[15.9,5.6],[16,3.9],[12.3,0.2],[5.5,0]].map(M);

  // wall segment helper: a = metres along it, d = metres outwards
  const seg = (P, Q) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L, at: (a, y, d) => V(P[0] + ux * a - uz * d, y, P[1] + uz * a + ux * d) };
  };
  const S = O.map((p, i) => seg(p, O[(i + 1) % O.length]));

  const muro = (s, a0, a1, y0, y1, d, mat, col) =>
    cuad(s.at(a0, y0, d), s.at(a1, y0, d), s.at(a1, y1, d), s.at(a0, y1, d), mat, col);
  const obox = (s, a0, a1, y0, y1, d0, d1, mat, col) => {
    muro(s, a0, a1, y0, y1, d1, mat, col);
    cuad(s.at(a0, y1, d0), s.at(a1, y1, d0), s.at(a1, y1, d1), s.at(a0, y1, d1), mat, col);
    cuad(s.at(a0, y0, d0), s.at(a1, y0, d0), s.at(a1, y0, d1), s.at(a0, y0, d1), mat, col);
    cuad(s.at(a0, y0, d0), s.at(a0, y0, d1), s.at(a0, y1, d1), s.at(a0, y1, d0), mat, col);
    cuad(s.at(a1, y0, d0), s.at(a1, y0, d1), s.at(a1, y1, d1), s.at(a1, y1, d0), mat, col);
  };
  const win = (s, a0, a1, y0, y1, n) => {
    obox(s, a0, a1, y0, y1, 0, 0.06, 'metal', MARCO);
    muro(s, a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, 0.09, 'vidrio', VID);
    for (let i = 1; i < n; i++) {
      const c = a0 + (a1 - a0) * i / n;
      muro(s, c - 0.03, c + 0.03, y0 + 0.05, y1 - 0.05, 0.12, 'metal', MARCO);
    }
  };

  // ---------- main volume ----------
  caja(2.5, 12.6, 0, R - 0.05, 4.2, 19, 'ladrillo', BR);
  for (let i = 0; i < 13; i++) muro(S[i], 0, S[i].L, 0, R, 0, 'ladrillo', BR);
  muro(S[13], 0, S[13].L, F0 + H, R, 0, 'ladrillo', BR);

  // roof slab of the irregular outline
  [[13,12,11,0],[0,11,10,9],[0,9,8,7],[0,7,6,1],[1,6,5,4],[1,4,3,2]].forEach((q) => {
    const p = q.map((k) => [O[k][0], R, O[k][1]]);
    cuad(p[0], p[1], p[2], p[3], 'concreto', LOSA);
  });

  // ---------- recessed entrance ----------
  const A = O[13], B = O[0], yT = F0 + H, zD = 3.4;
  const tD = (zD - A[1]) / (B[1] - A[1]);
  const xD = A[0] + (B[0] - A[0]) * tD;
  const xE = A[0];
  cuad([xE, 0, A[1]], [xE, 0, zD], [xE, yT, zD], [xE, yT, A[1]], 'ladrillo', BR2);
  pano('frente', xD, xE, 0, yT, zD, 'ladrillo', BR2);
  cuad([xE, yT, A[1]], [xE, yT, zD], [xD, yT, zD], [(xE + xD) / 2, yT, (A[1] + zD) / 2], 'liso', 0xb9a48f);
  muro(S[13], S[13].L * tD, S[13].L, 0, yT, 0, 'ladrillo', BR);
  ventana('frente', 3.65, 5.35, F0, 4.2, zD, {vidrio: 0x3b3a36, marco: 0x4a3024, grosor: 0.12, nx: 3, ny: 1});
  ventana('frente', 2.4, 3.35, 2.6, 4.2, zD, {vidrio: VID, marco: 0x4a3024, nx: 2});

  // ---------- fan-shaped brick steps ----------
  const N = 11, hs = F0 / N;
  for (let k = 0; k < N; k++) {
    const alto = k >= 7;
    const y0 = k * hs, y = (k + 1) * hs, z0 = -1.5 + 0.3 * k;
    const x0 = alto ? 3.6 : 0.7 + 0.13 * k;
    const x1 = k < 5 ? 8.9 - 0.5 * k : xE - 0.01;
    const cl = alto ? 0.05 : 1.0, cr = k < 5 ? 1.2 : 0.05;
    const p = [[x0, zD], [x0, z0 + cl], [x0 + cl, z0], [x1 - cr, z0], [x1, z0 + cr], [x1, zD]];
    for (let i = 0; i < 5; i++) {
      const a = p[i], b = p[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y, b[1]], [a[0], y, a[1]], 'ladrillo', CONTRA);
    }
    const t = p.map((q) => [q[0], y, q[1]]);
    cuad(t[1], t[2], t[3], t[4], 'liso', HUELLA);
    cuad(t[0], t[1], t[4], t[5], 'liso', HUELLA);
  }
  // landing and brick parapet that screens the upper flight
  caja(1.8, 3.65, 0, F0, 1.1, zD, 'ladrillo', BR2);
  caja(1.6, 3.2, 0, 3.0, 0.88, 1.15, 'ladrillo', BR);
  caja(3.2, 3.7, 0, 2.55, 0.88, 1.15, 'ladrillo', BR);
  cuad([3.2, 2.55, 0.88], [3.7, 2.55, 0.88], [3.45, 2.78, 0.88], [3.2, 3.0, 0.88], 'ladrillo', BR);
  cuad([3.2, 3.0, 0.88], [3.7, 2.55, 0.88], [3.7, 2.55, 1.15], [3.2, 3.0, 1.15], 'ladrillo', BR2);
  caja(1.6, 1.85, 0, 3.0, 1.15, 3.95, 'ladrillo', BR);
  // sloping handrail on the front wall
  const pas = [[5.7, 2.95], [6.9, 2.85], [8.8, 1.35]];
  for (let i = 0; i < 2; i++) {
    const a = pas[i], b = pas[i + 1], zf = 0.0, zw = 0.32;
    cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1] + 0.12, zf], [a[0], a[1] + 0.12, zf], 'metal', 0x3a3532);
    cuad([a[0], a[1] + 0.12, zf], [b[0], b[1] + 0.12, zf], [b[0], b[1] + 0.12, zw], [a[0], a[1] + 0.12, zw], 'metal', 0x3a3532);
  }

  // ---------- windows ----------
  // front wall: blank brick with one window on the raised ground floor
  win(S[12], 3.25, 4.45, 2.95, 4.4, 2);
  const plan = [
    [0, 1.0, 2.7, 2], [0, 5.0, 7.2, 3], [0, 9.4, 11.4, 2],
    [1, 1.3, 3.2, 2], [1, 4.7, 6.6, 2],
    [2, 0.8, 2.6, 2], [2, 3.7, 5.4, 2],
    [3, 0.7, 2.3, 2], [3, 3.0, 4.7, 2],
    [4, 0.4, 2.6, 3], [5, 0.6, 3.1, 3], [8, 0.7, 2.5, 2],
    [11, 2.8, 4.6, 2]
  ];
  for (let f = 0; f < 5; f++) {
    const b = F0 + f * H;
    plan.forEach((w) => win(S[w[0]], w[1], w[2], b + 1.0, b + 2.4, w[3]));
    // glazed corner bay on the right
    win(S[11], 0.12, 2.25, b + 0.45, b + 2.4, 3);
    win(S[10], 0.15, S[10].L - 0.12, b + 0.45, b + 2.4, 2);
    obox(S[11], 0.12, 2.25, b + 1.02, b + 1.1, 0.05, 0.2, 'metal', MARCO);
    obox(S[11], 0.12, 2.25, b + 0.66, b + 0.72, 0.05, 0.2, 'metal', MARCO);
    if (f === 2 || f === 3) {
      obox(S[11], 0, 2.4, b + 2.42, b + 2.58, 0, 0.35, 'metal', VERDE);
      obox(S[10], 0, S[10].L, b + 2.42, b + 2.58, 0, 0.14, 'metal', VERDE);
    }
    // front-left oblique wall
    if (f === 0) win(S[13], 5.6, 7.1, b + 1.0, b + 2.4, 2);
    else {
      win(S[13], 1.5, 3.1, b + 1.0, b + 2.4, 2);
      win(S[13], 4.7, 6.3, b + 1.0, b + 2.4, 2);
    }
  }

  // ---------- parapets and terrace railing ----------
  const PA = 15.9;
  const altos = [[11, 2.4, S[11].L], [12, 0, S[12].L], [13, 0, S[13].L], [0, 0, 3.6]];
  altos.forEach((q) => {
    const s = S[q[0]], a0 = q[1], a1 = q[2];
    obox(s, a0, a1, R - 0.02, PA, -0.25, 0, 'ladrillo', BR);
    [0.25, 0.5, 0.78].forEach((h) => obox(s, a0, a1, PA + h, PA + h + 0.05, -0.15, -0.1, 'metal', RAIL));
    const n = Math.max(2, Math.round((a1 - a0) / 1.3));
    for (let i = 0; i <= n; i++) {
      const c = a0 + 0.03 + (a1 - a0 - 0.06) * i / n;
      obox(s, c - 0.03, c + 0.03, PA - 0.02, PA + 0.83, -0.16, -0.09, 'metal', RAIL);
    }
  });
  obox(S[0], 3.6, S[0].L, R - 0.02, R + 0.45, -0.25, 0, 'ladrillo', BR);
  [1, 2, 3, 6, 7, 8].forEach((i) => obox(S[i], 0, S[i].L, R - 0.02, R + 0.45, -0.25, 0, 'ladrillo', BR));

  // ---------- hipped roofs over the right-hand bays ----------
  const hip = (e, n, y1) => {
    for (let i = 0; i < e.length - 1; i++) {
      const a = e[i], b = e[i + 1], c = n[i + 1], d = n[i];
      cuad(V(a[0], R + 0.08, a[1]), V(b[0], R + 0.08, b[1]), [c[0], y1, c[1]], [d[0], y1, d[1]], 'liso', TEJA);
      cuad([d[0], R, d[1]], [c[0], R, c[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], 'ladrillo', BR2);
    }
    [0, e.length - 1].forEach((i) => {
      const a = e[i], d = n[i];
      cuad(V(a[0], R, a[1]), [d[0], R, d[1]], [d[0], y1, d[1]],
        V((a[0] + d[0]) / 2, (R + 0.08 + y1) / 2, (a[1] + d[1]) / 2), 'ladrillo', BR2);
    });
  };
  const q0 = S[11].at(2.4, 0, 0.3), q1 = S[11].at(0, 0, 0.3);
  hip([[q0[0], q0[2]], [q1[0], q1[2]], [16, O[10][1]], [O[9][0] + 0.1, O[9][1] + 0.2]],
    [[12.9, 3.5], [13.2, 4.5], [13.2, 5.3], [12.9, 6.1]], 16.1);
  caja(12.3, 13.15, R - 0.05, 16.1, 3.9, 6.0, 'ladrillo', BR2);
  obox(S[11], 0, 2.4, R - 0.16, R + 0.09, 0, 0.32, 'metal', VERDE);
  obox(S[10], 0, S[10].L, R - 0.16, R + 0.09, 0, 0.14, 'metal', VERDE);
  obox(S[9], 0, S[9].L, R - 0.16, R + 0.09, 0, 0.2, 'metal', VERDE);

  hip([[O[6][0] + 0.25, O[6][1]], [O[5][0] + 0.25, O[5][1]], [O[4][0] + 0.1, O[4][1]], [13.9, 21.2]],
    [[12.2, 14], [12.2, 17], [12.8, 18.6], [12.3, 19.6]], 16.0);
  obox(S[5], 0, S[5].L, R - 0.16, R + 0.09, 0, 0.27, 'metal', VERDE);
  obox(S[4], 0, S[4].L, R - 0.16, R + 0.09, 0, 0.2, 'metal', VERDE);

  // ---------- set-back octagonal penthouse ----------
  const P = [[2.5,10],[2.5,14],[5,16.5],[8.4,16.5],[10.8,14],[10.8,10],[8.4,7.5],[5,7.5]];
  const esc = (p, k) => [6.65 + (p[0] - 6.65) * k, 12 + (p[1] - 12) * k];
  for (let i = 0; i < 8; i++) {
    const a = P[i], b = P[(i + 1) % 8], s = seg(a, b);
    muro(s, 0, s.L, R - 0.05, 17.2, 0, 'ladrillo', BR);
    win(s, 0.35, s.L - 0.35, 15.75, 17.0, 3);
    obox(s, -0.1, s.L + 0.1, 17.08, 17.28, 0, 0.32, 'metal', 0x4b5250);
    const ea = esc(a, 1.08), eb = esc(b, 1.08), ia = esc(a, 0.5), ib = esc(b, 0.5);
    cuad([ea[0], 17.27, ea[1]], [eb[0], 17.27, eb[1]], [ib[0], 18.0, ib[1]], [ia[0], 18.0, ia[1]], 'liso', 0x85888a);
  }
  caja(4.5, 8.8, R - 0.05, 18.45, 9.7, 14.3, 'ladrillo', BR2);
  caja(4.4, 8.9, 18.4, 18.55, 9.6, 14.4, 'concreto', 0x5b5753);

  // ---------- chimney stack with its row of flues ----------
  caja(11.6, 12.4, R - 0.05, 16.9, 2.7, 6.5, 'ladrillo', BR2);
  caja(11.65, 12.35, 16.9, 17.3, 3.1, 6.4, 'ladrillo', BR);
  for (let i = 0; i < 6; i++) {
    const z = 3.15 + i * 0.54, y = i < 2 ? 18.1 : 18.6;
    caja(11.8, 12.2, 17.25, y, z, z + 0.4, 'ladrillo', BR);
    caja(11.74, 12.26, y, y + 0.15, z - 0.05, z + 0.45, 'concreto', 0x6d5a4e);
  }
}
