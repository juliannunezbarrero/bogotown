export const medidas = { ancho: 26.1, fondo: 40, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xecebe7, W2 = 0xe4e2dd, GR = 0x8f8c86, CAP = 0xa9a7a2, MET = 0xc9cccd, DK = 0x3a3d40;
  const GL = 0x3f4d59, GL2 = 0x8fa5a5, PUR = 0x43285f, YEL = 0xe3b32c;
  const H = 8.6, X = 25.95, XC = 25.65, ZF = 0.35, CX = 22.1, ZM = 24.5;
  const R2 = Math.SQRT2, L = 4 * R2;

  // ---------- main volumes ----------
  caja(0, CX, 0, 8.1, ZF, ZM, 'concreto', W2);
  caja(CX, XC, 0, 8.1, 4, ZM, 'concreto', W2);
  caja(0, 24.9, 0, 7.9, ZM, 40, 'concreto', W2);
  caja(19.5, 25.4, 0, 9.6, 35.6, 40, 'concreto', W);

  // ---------- main facade: skin with recessed bays ----------
  const bays = [[0.6, 6.9], [7.8, 14.1], [15.0, 21.3]];
  const piers = [[0, 0.6], [6.9, 7.8], [14.1, 15.0], [21.3, CX]];
  caja(0, CX, 4.6, H, 0, ZF, 'concreto', W);
  for (const [a, b] of piers) caja(a, b, 0, 4.6, 0, ZF, 'concreto', W);
  for (const [a, b] of bays) {
    caja(a, b, 0, 0.5, 0, ZF, 'concreto', W);
    ventana('frente', a, b, 0.5, 4.38, ZF, {vidrio: GL, marco: MET, nx: 3, ny: 2, grosor: 0.08, saliente: 0.07});
    caja(a, b, 4.38, 4.6, 0.2, ZF, 'metal', DK);
    for (let k = 0; k < 2; k++) caja(a, b, 4.42 + k * 0.08, 4.45 + k * 0.08, 0.17, 0.21, 'metal', 0x85888a);
  }
  caja(0, CX, 0, 0.14, -0.05, 0.02, 'concreto', GR);
  caja(0, CX, H, H + 0.07, -0.05, ZF, 'concreto', CAP);

  // fine vertical joints
  for (const x of [3.7, 7.35, 10.9, 14.5, 18.1])
    caja(x - 0.012, x + 0.012, 4.6, H, -0.012, 0.05, 'liso', 0xcfcdc8);

  // louvred vents over the right bay
  for (const [a, b] of [[15.0, 16.4], [17.4, 19.4], [19.7, 21.5]]) {
    caja(a, b, 5.3, 5.72, -0.03, 0.05, 'metal', DK);
    for (let k = 0; k < 4; k++) caja(a, b, 5.33 + k * 0.09, 5.37 + k * 0.09, -0.07, 0, 'metal', 0x9a9c9c);
    caja(a - 0.04, b + 0.04, 5.72, 5.77, -0.14, 0.02, 'metal', 0xc4c4c0);
  }

  // floodlights and cameras, main facade
  for (const x of [3.6, 10.7, 16.2, 21.4]) {
    caja(x - 0.03, x + 0.03, 7.9, 7.96, -0.6, 0.02, 'metal', 0x6d6f70);
    caja(x - 0.2, x + 0.2, 7.93, 8.05, -0.85, -0.52, 'metal', DK);
  }
  for (const [x, y] of [[10.3, 6.1], [16.9, 6.1]])
    caja(x - 0.13, x + 0.13, y, y + 0.16, -0.28, 0.02, 'liso', 0xd4d3cf);
  // downpipe at the left end
  caja(0.06, 0.2, 0, H, -0.13, 0.01, 'metal', 0xdad9d5);

  // posters behind the glass
  aviso('frente', 8.0, 8.95, 0.95, 2.4, 0.25, 'Droguerías', {fondo: 0x4b3a86, tinta: 0xffffff});
  caja(8.0, 8.95, 0.95, 2.4, 0.255, ZF, 'liso', 0x4b3a86);
  aviso('frente', 18.45, 19.05, 0.6, 2.2, 0.25, '30', {fondo: YEL, tinta: 0x2c1c44});
  caja(18.45, 19.05, 0.6, 2.2, 0.255, ZF, 'liso', YEL);

  // ---------- chamfered corner ----------
  const P = (s, y, d) => [CX + (s + d) / R2, y, (s - d) / R2];
  const fl = (s0, s1, y0, y1, d, m, c) => cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
  const ob = (s0, s1, y0, y1, d0, d1, m, c) => {
    fl(s0, s1, y0, y1, d1, m, c);
    cuad(P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), m, c);
    cuad(P(s1, y0, d1), P(s1, y0, d0), P(s1, y1, d0), P(s1, y1, d1), m, c);
    cuad(P(s0, y1, d1), P(s1, y1, d1), P(s1, y1, d0), P(s0, y1, d0), m, c);
    cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), m, c);
  };
  fl(0, L, 0, 8.9, -0.6, 'concreto', W2);
  cuad([CX, 8.1, 0.3], P(L / 2, 8.1, -0.4), [XC, 8.1, 4], [CX, 8.1, 4], 'concreto', 0x9c9a95);
  // side fins, higher than the parapet
  ob(0, 0.6, 0, 9.2, -0.6, 0, 'concreto', W);
  ob(5.0, L, 0, 9.2, -0.6, 0, 'concreto', W);
  // wall pieces between them
  ob(0.6, 5.0, 4.45, 8.92, -0.6, -0.35, 'concreto', W);
  ob(0.6, 5.0, 2.5, 3.2, -0.6, -0.35, 'concreto', W);
  ob(0.6, 0.75, 0, 2.5, -0.6, -0.35, 'concreto', W);
  ob(4.9, 5.0, 0, 2.5, -0.6, -0.35, 'concreto', W);
  // entrance glass
  fl(0.75, 4.9, 0.1, 2.5, -0.54, 'vidrio', 0x5d6d70);
  for (const s of [0.75, 1.84, 2.7, 3.56, 4.84]) ob(s, s + 0.06, 0.1, 2.5, -0.58, -0.47, 'metal', MET);
  ob(0.75, 4.9, 2.42, 2.5, -0.58, -0.46, 'metal', MET);
  ob(0.75, 4.9, 0.08, 0.16, -0.58, -0.46, 'metal', MET);
  // poster on the right pane
  fl(3.63, 3.95, 0.2, 2.4, -0.51, 'liso', PUR);
  fl(3.95, 4.82, 0.2, 2.4, -0.51, 'liso', 0xaeb09b);
  fl(3.7, 4.4, 2.12, 2.32, -0.49, 'liso', 0xf0eef2);
  fl(3.8, 4.8, 0.32, 0.48, -0.49, 'liso', YEL);
  // upper glazed strip
  fl(0.7, 4.95, 3.2, 4.25, -0.54, 'vidrio', GL);
  for (const s of [0.65, 1.7, 3.9, 4.93]) ob(s, s + 0.05, 3.2, 4.25, -0.58, -0.48, 'metal', 0x9b9fa1);
  ob(0.6, 5.0, 4.22, 4.28, -0.58, -0.46, 'metal', MET);
  ob(0.6, 5.0, 4.28, 4.45, -0.58, -0.48, 'metal', DK);
  ob(0.6, 5.0, 4.35, 4.38, -0.5, -0.44, 'metal', 0x999c9e);
  // thin dark canopy
  ob(0.6, 5.0, 3.1, 3.19, -0.4, 0.5, 'metal', 0x4a4642);
  // entrance step with striped edge
  ob(0.6, 5.0, 0, 0.1, -0.6, 0.4, 'concreto', 0xa19e97);
  for (let k = 0; k < 22; k++)
    fl(0.6 + k * 0.2, 0.8 + k * 0.2, 0, 0.1, 0.415, 'liso', k % 2 ? 0x2b2a28 : 0xd9a63a);
  ob(4.45, 4.7, 5.65, 5.77, -0.36, -0.15, 'metal', DK);

  // ---------- corner sign ----------
  ob(0.6, 5.0, 5.9, 8.5, -0.36, -0.2, 'liso', PUR);
  const q = (px, py) => [0.6 + (px - 516) / 252 * 4.4, 8.5 - (py - 318) / 157 * 2.6];
  const poly = (pts, d, c) => {
    const v = pts.map(p => { const t = q(p[0], p[1]); return P(t[0], t[1], d); });
    cuad(v[0], v[1], v[2], v[3], 'liso', c);
  };
  poly([[690, 318], [768, 318], [768, 387], [729, 352.5]], -0.175, YEL);
  poly([[610, 372], [640, 342], [672, 341], [643, 372]], -0.17, YEL);
  poly([[610, 372], [643, 372], [672, 403], [640, 402]], -0.17, YEL);
  const stroke = (a, b, w, d, c) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.sqrt(dx * dx + dy * dy);
    const ux = dx / n * w / 2, uy = dy / n * w / 2, e = 0.6;
    const A = [a[0] - ux * e, a[1] - uy * e], B = [b[0] + ux * e, b[1] + uy * e];
    cuad(P(A[0] + uy, A[1] - ux, d), P(B[0] + uy, B[1] - ux, d),
         P(B[0] - uy, B[1] + ux, d), P(A[0] - uy, A[1] + ux, d), 'liso', c);
  };
  for (const [a, b] of [[[626, 357], [626, 388]], [[641, 342], [641, 402]], [[611, 372], [642, 372]], [[626, 357], [642, 372]], [[626, 388], [642, 372]]])
    stroke(q(a[0], a[1]), q(b[0], b[1]), 0.035, -0.15, PUR);

  const O = [[.3, 0], [.6, 0], [.9, .3], [.9, .7], [.6, 1], [.3, 1], [0, .7], [0, .3], [.3, 0]];
  const F = {
    D: [.9, [[0, 0], [0, 1.3], [.5, 1.3], [.9, .9], [.9, .4], [.5, 0], [0, 0]]],
    r: [.55, [[0, 0], [0, 1]], [[0, .6], [.25, .95], [.55, 1]]],
    o: [.9, O],
    g: [.9, O, [[.9, 1], [.9, -.2], [.6, -.5], [.1, -.45]]],
    u: [.9, [[0, 1], [0, .3], [.3, 0], [.6, 0], [.9, .3]], [[.9, 1], [.9, 0]]],
    e: [.9, [[.05, .5], [.9, .5], [.9, .7], [.6, 1], [.3, 1], [0, .7], [0, .3], [.3, 0], [.8, .05]]],
    'í': [.1, [[0, 0], [0, 1]], [[0, 1.3], [.25, 1.6]]],
    a: [.9, O, [[.9, 1], [.9, 0]]],
    C: [.9, [[.9, 1.25], [.4, 1.4], [0, 1], [0, .4], [.4, 0], [.9, .15]]],
    l: [0, [[0, 0], [0, 1.5]]],
    s: [.7, [[.7, .9], [.3, 1], [0, .75], [.7, .3], [.4, 0], [0, .1]]],
    b: [.9, O, [[0, 0], [0, 1.5]]],
    d: [.9, O, [[.9, 0], [.9, 1.5]]],
    i: [0, [[0, 0], [0, 1]], [[0, 1.3], [0, 1.45]]]
  };
  const texto = (t, px, py, u, w) => {
    const o = q(px, py);
    let s = o[0];
    for (const ch of t) {
      const g = F[ch];
      for (let k = 1; k < g.length; k++)
        for (let j = 0; j + 1 < g[k].length; j++)
          stroke([s + g[k][j][0] * u, o[1] + g[k][j][1] * u],
                 [s + g[k][j + 1][0] * u, o[1] + g[k][j + 1][1] * u], w, -0.165, 0xf6f4f8);
      s += (g[0] + 0.35) * u;
    }
  };
  texto('Droguería', 577, 428, 0.25, 0.065);
  texto('Colsubsidio', 608, 446, 0.126, 0.032);

  // ---------- right side facade ----------
  const sb = [[4.7, 7.9], [8.6, 10.9]];
  caja(XC, X, 4.45, H, 4, ZM, 'concreto', W);
  for (const [a, b] of [[4, 4.7], [7.9, 8.6], [10.9, ZM]]) caja(XC, X, 0, 4.45, a, b, 'concreto', W);
  for (const [a, b] of sb) {
    caja(XC, X, 0, 0.18, a, b, 'concreto', W2);
    ventana('der', a, b, 0.18, 2.5, XC, {vidrio: GL2, marco: MET, nx: 2, ny: 1});
    ventana('der', a, b, 3.15, 4.28, XC, {vidrio: GL, marco: MET, nx: 2, ny: 1});
    caja(XC, XC + 0.12, 4.28, 4.45, a, b, 'metal', DK);
  }
  // projecting band between the two rows of glass
  caja(XC, 26.1, 2.5, 3.15, 4.2, 11.7, 'concreto', W);
  caja(XC, X + 0.05, H, H + 0.07, 4.3, ZM, 'concreto', CAP);
  caja(X - 0.02, X + 0.04, 0, 0.12, 10.9, ZM, 'concreto', GR);
  for (const z of [8.2, 11.3, 14.5, 17.8, 21.1])
    caja(X - 0.05, X + 0.012, 4.45, H, z - 0.012, z + 0.012, 'liso', 0xcfcdc8);
  for (const z of [5.4, 7.2, 10, 14, 21])
    caja(X - 0.02, 26.1, 7.95, 8.12, z - 0.2, z + 0.2, 'metal', DK);
  for (const [z, y] of [[8.2, 6.2], [13.4, 5.3], [19.5, 5.3]])
    caja(X - 0.02, 26.09, y, y + 0.16, z - 0.12, z + 0.12, 'liso', 0xc6c4bf);

  // ---------- rear section on the side street ----------
  caja(24.6, 24.9, 7.9, 8.4, ZM, 35.6, 'concreto', W);
  caja(24.58, 24.95, 8.4, 8.47, ZM, 35.6, 'concreto', CAP);
  // roller gate and doors
  caja(24.85, 24.96, 0, 3.7, 25.3, 30.2, 'metal', 0x82766b);
  for (let k = 0; k < 12; k++) caja(24.94, 24.99, 0.15 + k * 0.3, 0.19 + k * 0.3, 25.3, 30.2, 'metal', 0x6b6058);
  caja(24.85, 24.96, 0, 3.3, 31.0, 33.6, 'metal', 0x77797a);
  for (let k = 0; k < 10; k++) caja(24.94, 24.99, 0.15 + k * 0.32, 0.19 + k * 0.32, 31.0, 33.6, 'metal', 0x636566);
  caja(25.35, 25.44, 0, 2.6, 36.8, 38.2, 'metal', 0x5e6062);
  ventana('der', 36.6, 38.6, 5.4, 6.6, 25.4, {vidrio: GL, marco: MET, nx: 2, ny: 1});
  // scalloped canopy: three shallow vaults
  const N = 8, V = 3.2, z0 = 25.2;
  for (let a = 0; a < 3; a++) for (let k = 0; k < N; k++) {
    const za = z0 + (a + k / N) * V, zb = z0 + (a + (k + 1) / N) * V;
    const ya = 4.2 + 0.75 * Math.sin(Math.PI * k / N), yb = 4.2 + 0.75 * Math.sin(Math.PI * (k + 1) / N);
    const t = 0.18, xa = 24.88, xb = 26.1;
    cuad([xa, ya + t, za], [xb, ya + t, za], [xb, yb + t, zb], [xa, yb + t, zb], 'concreto', 0x7d7871);
    cuad([xa, ya, za], [xb, ya, za], [xb, yb, zb], [xa, yb, zb], 'concreto', 0x9a958c);
    cuad([xb, ya, za], [xb, yb, zb], [xb, yb + t, zb], [xb, ya + t, za], 'concreto', 0xb5b0a7);
  }
  for (const z of [z0, z0 + 3 * V])
    cuad([24.88, 4.2, z], [26.1, 4.2, z], [26.1, 4.38, z], [24.88, 4.38, z], 'concreto', 0xb5b0a7);

  // ---------- left party wall and back ----------
  caja(0, 0.25, 8.1, H, ZF, ZM, 'concreto', W2);
  caja(0, 0.25, 7.9, 8.4, ZM, 40, 'concreto', W2);
  caja(0.25, 19.5, 7.9, 8.4, 39.75, 40, 'concreto', W2);
  for (let k = 0; k < 4; k++)
    ventana('fondo', 2 + k * 4.4, 4.6 + k * 4.4, 5.2, 6.3, 40, {vidrio: GL, marco: MET, nx: 3, ny: 1});
  caja(8.5, 11.5, 0, 3, 39.95, 40, 'metal', 0x808283);

  // ---------- roof ----------
  caja(0.25, XC, 8.1, H, ZM - 0.25, ZM, 'concreto', W2);
  inclinado(0.25, XC, 8.1, 4.4, 8.52, 14.3, 'metal', 0xa7aaa9);
  inclinado(0.25, XC, 8.52, 14.3, 8.1, ZM - 0.25, 'metal', 0x9da09f);
  techo(0.25, CX, ZF, 4.4, 8.12, 'concreto', 0x9c9a95);
  techo(0.25, 24.6, ZM, 35.6, 7.92, 'concreto', 0x9c9a95);
  techo(0.25, 19.5, 35.6, 39.75, 7.92, 'concreto', 0x9c9a95);
  caja(19.45, 25.45, 9.5, 9.6, 35.55, 40, 'concreto', CAP);
  // skylights and air-conditioning units, set back from the street
  for (let k = 0; k < 4; k++) caja(3 + k * 5, 4.4 + k * 5, 7.9, 8.15, 27, 33, 'liso', 0xc7d2d3);
  caja(5, 7, 7.9, 8.95, 35.8, 37.4, 'metal', 0xb9bcbb);
  caja(9, 11, 7.9, 8.95, 35.8, 37.4, 'metal', 0xb9bcbb);
  // ventilation duct near the left edge
  caja(0.3, 0.95, 8.1, 9.1, 2.2, 2.85, 'metal', 0xcfcfcb);
  caja(0.3, 0.95, 8.55, 9.1, 2.85, 6.5, 'metal', 0xcfcfcb);
  caja(0.3, 0.95, 8.1, 9.1, 6.5, 7.15, 'metal', 0xcfcfcb);
}
