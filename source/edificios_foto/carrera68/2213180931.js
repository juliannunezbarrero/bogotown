export const medidas = { ancho: 265.9, fondo: 122.4, alto: 16.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xbdb29a, JUNTA = 0x918873, GRIS = 0xa5a398, PILAR = 0xaea690;
  const VID = 0x2c373d, MARCO = 0x8b9396, LAMA = 0xa3abad, COPING = 0x55544f, CUB = 0x8d8c86;
  const H = 12.7, YB = 7.95;

  // Rectangle on the wall p->q (outline order), pushed outwards by o
  const len = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  function rect(p, q, s0, s1, y0, y1, o, mat, col) {
    const L = len(p, q), ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L;
    const ax = p[0] + ux * s0 - uz * o, az = p[1] + uz * s0 + ux * o;
    const bx = p[0] + ux * s1 - uz * o, bz = p[1] + uz * s1 + ux * o;
    cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], mat, col);
  }
  function juntas(p, q, y0, y1, paso) {
    const L = len(p, q);
    for (let y = y0 + 0.6; y < y1 - 0.25; y += 0.6) rect(p, q, 0, L, y, y + 0.04, 0.02, 'liso', JUNTA);
    const n = Math.max(1, Math.round(L / paso));
    for (let i = 1; i < n; i++) rect(p, q, L * i / n - 0.02, L * i / n + 0.02, y0, y1, 0.025, 'liso', JUNTA);
  }
  function muro(p, q, y0, y1, conJuntas) {
    rect(p, q, 0, len(p, q), y0, y1, 0, 'concreto', BEIGE);
    if (conJuntas) juntas(p, q, y0, y1, 4.5);
  }
  function remate(p, q, y) { rect(p, q, 0, len(p, q), y - 0.16, y, 0.05, 'metal', COPING); }
  function vent(p, q, s0, s1, y0, y1, n) {
    rect(p, q, s0, s1, y0, y1, 0.04, 'metal', MARCO);
    rect(p, q, s0 + 0.07, s1 - 0.07, y0 + 0.07, y1 - 0.07, 0.07, 'vidrio', VID);
    for (let i = 1; i < n; i++) {
      const s = s0 + (s1 - s0) * i / n;
      rect(p, q, s - 0.03, s + 0.03, y0, y1, 0.09, 'metal', MARCO);
    }
  }
  function plano(a, b, c, d, y, col) {
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], 'concreto', col);
  }

  // ================= FRONT WING =================
  const ZF = 2.5, XR = 224.5, ZR = 4.1, ZS = 16;
  const J = [251.2, 61.9], M = [230.9, 50.9], K = [261.6, ZF];
  const R = z => [261.6 - (z - ZF) * (10.4 / 59.4), z];
  const RS = R(ZS), A0 = [XR, ZF];
  const E1 = [R(ZR)[0] - 1.6, ZR], E2 = [RS[0] - 1.6, ZS];

  // hidden structural core
  caja(231.5, 249, 0, 12.1, 4.5, 50, 'concreto', GRIS);

  // curved left end
  const curva = [], N = 10;
  for (let i = 0; i <= N; i++) {
    const t = i / N, u = 1 - t;
    curva.push([u * u * 221 + 2 * u * t * 207.4 + t * t * 218.3, u * u * ZF + 2 * u * t * ZF + t * t * 25]);
  }

  // projecting upper stone band
  muro(K, A0, YB, H, false);
  for (let y = YB + 0.55; y < H - 0.3; y += 0.55) rect(K, A0, 0, XR * 0 + len(K, A0), y, y + 0.04, 0.02, 'liso', JUNTA);
  [3.9, 11.4, 20.2, 28.9].forEach(s => rect(K, A0, s, s + 0.05, YB, H, 0.025, 'liso', JUNTA));
  remate(K, A0, H);
  muro(J, K, YB, H, true);
  remate(J, K, H);
  // solid parts, full height
  muro(J, RS, 0, YB, true);
  muro(A0, curva[0], 0, H, true);
  remate(A0, curva[0], H);
  for (let i = 0; i < N; i++) {
    muro(curva[i], curva[i + 1], 0, H, true);
    remate(curva[i], curva[i + 1], H);
    if (i < 6) vent(curva[i], curva[i + 1], 0, len(curva[i], curva[i + 1]), 5.8, 7.0, 2);
  }
  const Q = curva[N], LQ = len(Q, M);
  muro(Q, M, 0, H, true);
  remate(Q, M, H);
  vent(Q, M, 2, 5.5, 5.2, 7.2, 3);
  vent(Q, M, 9, 12.5, 5.2, 7.2, 3);
  vent(Q, M, 16, 19.5, 5.2, 7.2, 3);
  // back wall of the wing, seen over the lower roof
  cuad([M[0], 0, M[1]], [J[0], 0, J[1]], [J[0], H, J[1]], [M[0], H, M[1]], 'concreto', BEIGE);

  // recess: soffit, end returns, set-back walls
  plano(A0, K, E1, [XR, ZR], YB, 0x77736a);
  plano(K, RS, E2, E1, YB, 0x77736a);
  cuad([XR, 0, ZF], [XR, 0, ZR], [XR, YB, ZR], [XR, YB, ZF], 'concreto', BEIGE);
  cuad([E2[0], 0, ZS], [RS[0], 0, ZS], [RS[0], YB, ZS], [E2[0], YB, ZS], 'concreto', BEIGE);
  rect(E1, [XR, ZR], 0, E1[0] - XR, 0, YB, 0, 'concreto', GRIS);
  rect(E2, E1, 0, len(E2, E1), 0, YB, 0, 'concreto', GRIS);

  // two storeys of slatted glazing in the recess
  const vanos = [[224.9, 232.3, 4], [233.1, 241.0, 4], [241.8, 249.8, 4], [250.6, 256.5, 3], [257.3, 259.6, 2]];
  vanos.forEach(v => {
    [[0.9, 3.6], [5.55, 7.75]].forEach(h => {
      ventana('frente', v[0], v[1], h[0], h[1], ZR, {vidrio: VID, marco: MARCO, nx: v[2], ny: 1, grosor: 0.08});
      const n = Math.round((v[1] - v[0]) / 0.5);
      for (let i = 1; i < n; i++) {
        const x = v[0] + (v[1] - v[0]) * i / n;
        caja(x - 0.025, x + 0.025, h[0], h[1], ZR - 0.14, ZR, 'metal', LAMA);
      }
    });
    caja(v[0], v[1], 5.4, 5.52, ZR - 0.2, ZR, 'concreto', PILAR);
  });
  [232.7, 241.4, 250.2, 256.9].forEach(x => caja(x - 0.38, x + 0.38, 0, YB, ZR - 0.35, ZR + 0.1, 'concreto', PILAR));
  [4.2, 4.65, 5.1].forEach(y => pano('frente', XR, E1[0], y, y + 0.03, ZR - 0.02, 'liso', 0x85847b));

  // side recess glazing, round the corner
  const LS = len(E2, E1);
  [[0.9, 3.6], [5.55, 7.75]].forEach(h => {
    vent(E2, E1, 0.4, LS - 0.12, h[0], h[1], 5);
    const n = 23;
    for (let i = 1; i < n; i++) {
      const s = 0.4 + (LS - 0.52) * i / n;
      rect(E2, E1, s - 0.03, s + 0.03, h[0], h[1], 0.14, 'metal', LAMA);
    }
  });
  [4.2, 4.65, 5.1].forEach(y => rect(E2, E1, 0, LS, y, y + 0.03, 0.02, 'liso', 0x85847b));

  // small paired windows in the solid side wall
  const LK = len(J, K);
  [17, 20.5, 31, 34.5, 45, 48.5].forEach(d => vent(J, K, LK - d - 1.3, LK - d, 5.9, 7.0, 2));

  // wing roof, behind the parapet
  const yr = 12.2;
  plano(A0, K, R(ZF + 0.01), [XR, ZF + 0.01], yr, CUB);
  for (let i = 0; i < N; i++) plano(curva[i], R(curva[i][1]), R(curva[i + 1][1]), curva[i + 1], yr, CUB);
  plano(Q, R(Q[1]), R(M[1]), M, yr, CUB);
  plano(M, R(M[1]), J, [(M[0] + J[0]) / 2, (M[1] + J[1]) / 2], yr, CUB);

  // roof rail, masts and plant
  baranda('frente', 250, 261, H - 0.02, ZF + 0.05, {alto: 0.3, color: 0x777b7c, cada: 1.5});
  function mastil(x, z, h, r, rayas) {
    if (!rayas) { caja(x - r, x + r, yr, yr + h, z - r, z + r, 'metal', 0x8a8c8c); return; }
    for (let i = 0; i < 6; i++)
      caja(x - r, x + r, yr + h * i / 6, yr + h * (i + 1) / 6, z - r, z + r, 'metal', i % 2 ? 0xb5443a : 0xe4e2dc);
  }
  mastil(244.5, 8, 4.5, 0.07, true);
  mastil(230.5, 11, 3.8, 0.06, true);
  mastil(255.6, 7, 2.6, 0.035, false);
  mastil(236.5, 14, 2.5, 0.035, false);
  mastil(222, 20, 3, 0.04, false);
  caja(238, 244, yr, yr + 1.6, 28, 33, 'metal', 0xa5a7a4);
  caja(235, 238.5, yr, yr + 1.3, 40, 44, 'metal', 0x989b99);

  // ================= REAR COMPLEX =================
  const D = [41.6, 26.7], E = [15.8, 50.1], F = [0.4, 118.7], G = [37.8, 106.1];
  const HH = [261.7, 122.1], I = [265.6, 67.5], NN = [196.6, 52.3], A = [183.1, 11.7], B = [177.6, 63.9], C = [162.3, 35.1];
  const back = x => [x, G[1] + (x - G[0]) * (HH[1] - G[1]) / (HH[0] - G[0])];
  const HB = 11.5, HD = 13.2, V = back(251.2);

  caja(45, 160, 0, 10.9, 40, 104, 'concreto', GRIS);
  caja(159, 250, 0, 10.9, 66, 113, 'concreto', GRIS);
  caja(249.5, 261, 0, 12.6, 70, 119, 'concreto', GRIS);

  function fachada(p, q, alto, carga) {
    const L = len(p, q);
    muro(p, q, 0, alto, false);
    for (let y = 1.2; y < alto - 0.3; y += 1.2) rect(p, q, 0, L, y, y + 0.04, 0.02, 'liso', JUNTA);
    remate(p, q, alto);
    const n = Math.max(1, Math.floor(L / 9)), w = L / n;
    for (let i = 0; i < n; i++) {
      const s0 = i * w + w * 0.12, s1 = (i + 1) * w - w * 0.12;
      vent(p, q, s0, s1, 5.55, 7.5, 3);
      if (carga && i % 4 === 1) {
        rect(p, q, s0 + 1, s1 - 1, 0, 4, 0.05, 'metal', 0x858b8d);
        for (let k = 1; k < 5; k++) rect(p, q, s0 + 1, s1 - 1, k * 0.8, k * 0.8 + 0.05, 0.07, 'metal', 0x666c6e);
      } else vent(p, q, s0, s1, 1.0, 3.5, 3);
    }
  }
  fachada(C, D, HB, false);
  fachada(D, E, HB, false);
  fachada(E, F, HB, false);
  fachada(F, G, HB, false);
  fachada(G, V, HB, true);
  fachada(V, HH, HD, false);
  fachada(HH, I, HD, false);
  // stepped block at the end of the right side: mostly blank stone
  muro(I, J, 0, HD, true);
  remate(I, J, HD);
  vent(I, J, 5, 6.5, 5.9, 7.0, 2);
  vent(I, J, 9, 10.5, 5.9, 7.0, 2);
  cuad([J[0], 0, J[1]], [V[0], 0, V[1]], [V[0], HD, V[1]], [J[0], HD, J[1]], 'concreto', BEIGE);
  fachada(M, NN, HB, false);
  fachada(NN, A, HB, false);
  fachada(A, B, HB, false);
  fachada(B, C, HB, false);

  // rear roofs
  const y2 = 11.0;
  const X = back(162.3), Y = back(177.6), Z = back(196.6), W = back(230.9);
  plano(D, E, F, G, y2, CUB);
  plano(D, G, X, C, y2, CUB);
  plano(C, X, Y, B, y2, CUB);
  plano(B, Y, Z, NN, y2, CUB);
  plano(A, B, [(B[0] + NN[0]) / 2, (B[1] + NN[1]) / 2], NN, y2, CUB);
  plano(NN, Z, W, M, y2, CUB);
  plano(M, W, V, J, y2, CUB);
  plano(J, V, HH, I, 12.7, CUB);

  // skylights and plant on the large roof
  for (let i = 0; i < 9; i++) {
    const x = 52 + i * 12;
    caja(x, x + 5, y2 - 0.1, y2 + 0.5, 50, 92, 'metal', 0x9a9d9b);
    techo(x + 0.3, x + 4.7, 50.3, 91.7, y2 + 0.53, 'vidrio', 0x6f8790);
  }
  for (let i = 0; i < 5; i++) {
    const x = 172 + i * 15;
    caja(x, x + 5, y2 - 0.1, y2 + 1.7, 82, 87, 'metal', 0xa3a6a3);
    caja(x + 1, x + 4, y2 + 1.7, y2 + 2, 83, 86, 'metal', 0x6d7173);
  }
}
