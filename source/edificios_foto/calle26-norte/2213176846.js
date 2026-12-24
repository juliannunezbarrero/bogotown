export const medidas = { ancho: 41.5, fondo: 95.1, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const lote = [[33.9,23.0],[28.3,13.1],[16.9,0.7],[11.1,20.6],[24.0,19.8],[27.6,46.9],[11.1,49.0],
    [23.8,57.8],[32.3,80.6],[11.1,84.2],[0.0,73.6],[7.5,95.1],[36.8,91.2],[39.3,68.6]];
  const N = lote.length;
  const ROJO = 0x9a6a50, TAN = 0xb08a60, OCRE = 0xc49c4c, BLANCO = 0xdedcd2;
  const VID = 0x56646b, GRIS = 0x8f8b82, OSCURO = 0x2f2d2b;
  const PB = 2.6, H = 2.7, YT = PB + 4 * H, YP = YT + 0.8;

  function normal(a, b){
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    return [-dz / l, dx / l];
  }
  // outline moved inwards, so projecting details stay inside the lot
  function encoger(d){
    const r = [];
    for (let i = 0; i < N; i++){
      const n1 = normal(lote[(i + N - 1) % N], lote[i]);
      const n2 = normal(lote[i], lote[(i + 1) % N]);
      const k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
      r.push([lote[i][0] - (n1[0] + n2[0]) * k, lote[i][1] - (n1[1] + n2[1]) * k]);
    }
    return r;
  }
  const P = encoger(0.35), R = encoger(0.6);

  // W: window bay, O: projecting ochre bay with window, B: blank brick
  const planes = [
    { b: 'WOW', c: TAN, g: 1 },
    { b: 'WOWW', c: TAN, g: 1 },
    { b: 'WBOBW', c: ROJO, g: 0 },
    { b: 'WOW', c: ROJO, g: 0 },
    { b: 'WWOWWOW', c: TAN, g: 0 },
    { b: 'WOWW', c: ROJO, g: 0, puerta: 1 },
    { b: 'WOW', c: ROJO, g: 0 },
    { b: 'WWOWOW', c: TAN, g: 0 },
    { b: 'WOWOW', c: ROJO, g: 0, puerta: 1 },
    { b: 'BOW', c: ROJO, g: 0 },
    { b: 'BWOWB', c: ROJO, g: 0 },
    { b: 'WWOWOWW', c: TAN, g: 0 },
    { b: 'WOWOW', c: TAN, g: 0 },
    { b: 'WOWWOWWOWOW', c: TAN, g: 1 }
  ];

  for (let e = 0; e < N; e++){
    const a = P[e], b = P[(e + 1) % N], n = normal(a, b), pl = planes[e];
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const pt = (s, y, o) => [a[0] + ux * s + n[0] * o, y, a[1] + uz * s + n[1] * o];
    const q = (s0, s1, y0, y1, o, m, c) =>
      cuad(pt(s0, y0, o), pt(s1, y0, o), pt(s1, y1, o), pt(s0, y1, o), m, c);
    const hor = (s0, s1, y, o0, o1, m, c) =>
      cuad(pt(s0, y, o0), pt(s1, y, o0), pt(s1, y, o1), pt(s0, y, o1), m, c);
    const lado = (s, y0, y1, o0, o1, m, c) =>
      cuad(pt(s, y0, o0), pt(s, y0, o1), pt(s, y1, o1), pt(s, y1, o0), m, c);

    const nb = pl.b.length, mg = pl.g ? 2.4 : 0.9, w = (L - 2 * mg) / nb;

    // walls and ground floor
    if (pl.g){
      const re = -1.2;
      q(0, L, PB, YP, 0, 'ladrillo', pl.c);
      q(0, mg, 0, PB, 0, 'ladrillo', pl.c);
      q(L - mg, L, 0, PB, 0, 'ladrillo', pl.c);
      q(mg, L - mg, 0, PB, re, 'concreto', 0x6d675e);
      hor(mg, L - mg, PB, re, 0, 'concreto', GRIS);
      lado(mg, 0, PB, re, 0, 'ladrillo', pl.c);
      lado(L - mg, 0, PB, re, 0, 'ladrillo', pl.c);
      for (let i = 0; i < nb; i++){
        const s = mg + i * w;
        q(s + 0.25, s + w - 0.25, 0, 2.25, re + 0.04, 'metal', OSCURO);
        if (i > 0){
          q(s - 0.2, s + 0.2, 0, PB, 0, 'ladrillo', pl.c);
          lado(s - 0.2, 0, PB, re, 0, 'ladrillo', pl.c);
          lado(s + 0.2, 0, PB, re, 0, 'ladrillo', pl.c);
        }
      }
    } else {
      q(0, L, 0, YP, 0, 'ladrillo', pl.c);
      q(0, L, 0, 0.45, 0.04, 'concreto', GRIS);
    }

    // ochre slab bands
    for (let f = 0; f <= 4; f++){
      const y = PB + f * H;
      q(0, L, y - 0.18, y + 0.17, 0.1, 'liso', OCRE);
      hor(0, L, y + 0.17, 0, 0.1, 'liso', OCRE);
      hor(0, L, y - 0.18, 0, 0.1, 'liso', OCRE);
    }

    // bays
    for (let i = 0; i < nb; i++){
      const t = pl.b[i], c = mg + (i + 0.5) * w;
      let o = 0, hw = Math.min(1.15, w * 0.36);
      if (t === 'O'){
        o = 0.2;
        hw = Math.min(0.8, w * 0.27);
        const m = hw + 0.4;
        q(c - m, c + m, PB - 0.18, YP, o, 'liso', OCRE);
        lado(c - m, PB - 0.18, YP, 0, o, 'liso', OCRE);
        lado(c + m, PB - 0.18, YP, 0, o, 'liso', OCRE);
        hor(c - m, c + m, PB - 0.18, 0, o, 'liso', OCRE);
        hor(c - m, c + m, YP, 0, o, 'liso', OCRE);
      }
      const vent = (y0, y1, oo) => {
        q(c - hw, c + hw, y0, y1, oo + 0.04, 'liso', BLANCO);
        q(c - hw + 0.07, c - 0.035, y0 + 0.07, y1 - 0.07, oo + 0.07, 'vidrio', VID);
        q(c + 0.035, c + hw - 0.07, y0 + 0.07, y1 - 0.07, oo + 0.07, 'vidrio', VID);
      };
      if (t !== 'B'){
        for (let f = 0; f < 4; f++){
          const y = PB + f * H;
          vent(y + 0.85, y + 2.25, o);
          hor(c - hw - 0.06, c + hw + 0.06, y + 0.85, o, o + 0.13, 'concreto', 0xb9b0a0);
        }
      }
      if (!pl.g){
        if (pl.puerta && i === 1){
          q(c - 1.1, c + 1.1, 0, 2.25, 0.06, 'metal', OSCURO);
          q(c - 1.02, c - 0.04, 0.1, 2.15, 0.09, 'vidrio', VID);
          q(c + 0.04, c + 1.02, 0.1, 2.15, 0.09, 'vidrio', VID);
          hor(c - 1.4, c + 1.4, 2.42, 0, 0.32, 'concreto', GRIS);
          q(c - 1.4, c + 1.4, 2.3, 2.42, 0.32, 'concreto', GRIS);
          hor(c - 1.4, c + 1.4, 2.3, 0, 0.32, 'concreto', GRIS);
        } else if (t !== 'B'){
          vent(0.9, 2.1, 0);
        }
      }
    }

    // parapet coping and inner face
    const r0 = R[e], r1 = R[(e + 1) % N];
    cuad([a[0], YP, a[1]], [b[0], YP, b[1]], [r1[0], YP, r1[1]], [r0[0], YP, r0[1]], 'concreto', 0xb5a996);
    cuad([r0[0], YT, r0[1]], [r1[0], YT, r1[1]], [r1[0], YP, r1[1]], [r0[0], YP, r0[1]], 'ladrillo', pl.c);
    q(0, L, YP - 0.15, YP, 0.05, 'concreto', 0xb5a996);
  }

  // flat roof, split into convex pieces
  const A = P[0], B = P[1], C = P[2], D = P[3], E = P[4], F = P[5], G = P[6],
    HH = P[7], I = P[8], J = P[9], K = P[10], LL = P[11], M = P[12], NN = P[13];
  const der = z => [A[0] + (NN[0] - A[0]) * (z - A[1]) / (NN[1] - A[1]), z];
  const Q1 = der(F[1]), Q2 = der(HH[1]);
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const losa = (p, q, r, s) =>
    cuad([p[0], YT, p[1]], [q[0], YT, q[1]], [r[0], YT, r[1]], [s[0], YT, s[1]], 'concreto', 0x89857d);
  const tri = (p, q, r) => losa(p, q, mid(q, r), r);
  losa(B, C, D, E);
  tri(A, B, E);
  losa(E, F, Q1, A);
  losa(F, HH, Q2, Q1);
  tri(F, G, HH);
  losa(HH, I, NN, Q2);
  tri(I, M, NN);
  losa(I, J, LL, M);
  tri(J, K, LL);

  // stair heads and water tanks
  const nucleos = [[29, 33, 30, 34], [30, 34, 50, 54], [32, 36, 71, 75], [16, 20, 86.5, 90]];
  for (const k of nucleos){
    const [x0, x1, z0, z1] = k;
    caja(x0, x1, YT - 0.1, 15.7, z0, z1, 'ladrillo', TAN);
    caja(x0 - 0.15, x1 + 0.15, 15.7, 15.9, z0 - 0.15, z1 + 0.15, 'concreto', 0xa59d8e);
    ventana('frente', x0 + 1.2, x1 - 1.2, 14.4, 15.3, z0, { vidrio: VID, marco: BLANCO, nx: 2 });
    pano('fondo', x0 + 1.4, x0 + 2.4, YT, 15.4, z1 + 0.03, 'metal', 0x5b5750);
  }

  // glazed roof room on the front wing
  caja(19, 24, YT - 0.1, 14.3, 11, 15.5, 'ladrillo', ROJO);
  caja(19.1, 23.9, 14.3, 15.8, 11.1, 15.4, 'vidrio', 0x71828a);
  caja(18.85, 24.15, 15.8, 16.0, 10.85, 15.65, 'metal', 0x6a5a48);
  for (let i = 0; i <= 4; i++){
    const x = 19.05 + i * 1.2;
    caja(x, x + 0.1, 14.3, 15.8, 11, 11.12, 'metal', 0x6a5a48);
    caja(x, x + 0.1, 14.3, 15.8, 15.38, 15.5, 'metal', 0x6a5a48);
  }
  for (let i = 0; i <= 3; i++){
    const z = 11.02 + i * 1.45;
    caja(19, 19.12, 14.3, 15.8, z, z + 0.1, 'metal', 0x6a5a48);
    caja(23.88, 24, 14.3, 15.8, z, z + 0.1, 'metal', 0x6a5a48);
  }
}
