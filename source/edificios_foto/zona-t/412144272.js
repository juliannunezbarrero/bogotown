export const medidas = { ancho: 11.6, fondo: 10.7, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, CORN = 0xc9cbc6, TEJA = 0x2b2c30, TEJA2 = 0x38393d;
  const PIEDRA = 0xc9a866, TOLDO = 0x5b3f3f, MARCO = 0x4a3b32, OSCURO = 0x37322f;
  const XI = 0.75, XD = 11.38, ZF = 0.3, XE = 9.28, ZB = 8.55, ZB2 = 10.55;
  const X = f => XI + (XD - XI) * f;

  // ---------- main volumes ----------
  caja(XI, XD, 0, 3.6, ZF, ZB, 'liso', 0x77706a);
  caja(XI, XE, 0, 3.6, ZB, ZB2, 'liso', 0xd2d1cc);
  caja(XI, XD, 3.6, 6.1, ZF, ZB, 'liso', BLANCO);
  caja(XI, XE, 3.6, 6.1, ZB, ZB2, 'liso', BLANCO);
  pano('der', ZF, ZB, 0, 3.6, XD + 0.01, 'liso', 0xd2d1cc);
  // projecting cornice
  caja(0.45, XD, 6.1, 6.45, 0, ZB, 'concreto', CORN);
  caja(0.45, XE, 6.1, 6.45, ZB, ZB2, 'concreto', CORN);
  caja(0.38, XD, 6.45, 6.56, -0.07, ZB, 'liso', 0xb3b7b0);
  caja(0.38, XE, 6.45, 6.56, ZB, ZB2, 'liso', 0xb3b7b0);

  // ---------- mansard ----------
  const yb = 6.55, yt = 8.5, yr = 8.9;
  caja(1.92, XE, 6.5, 8.45, 1.4, ZB2 - 0.03, 'liso', TEJA);
  caja(XE, XD - 0.03, 6.5, 8.45, 1.4, ZB - 0.03, 'liso', TEJA);
  cuad([0.6, yb, 0.15], [XD, yb, 0.15], [XD, yt, 1.35], [1.9, yt, 1.35], 'concreto', TEJA);
  cuad([0.6, yb, ZB2], [0.6, yb, 0.15], [1.9, yt, 1.35], [1.9, yt, ZB2], 'concreto', TEJA);
  cuad([XE, yb, ZB2], [0.6, yb, ZB2], [1.9, yt, ZB2], [XE, yt, ZB2], 'concreto', TEJA);
  cuad([XD, yb, 0.15], [XD, yb, ZB], [XD, yt, ZB], [XD, yt, 1.35], 'concreto', TEJA2);
  pano('fondo', XE, XD, yb, yt, ZB, 'concreto', TEJA);
  pano('der', ZB, ZB2, yb, yt, XE, 'concreto', TEJA);
  // shallow upper roof
  cuad([1.9, yt, 1.35], [XD, yt, 1.35], [XD, yr, 5], [4, yr, 5], 'concreto', TEJA2);
  cuad([XD, yt, ZB], [1.9, yt, ZB], [4, yr, 5], [XD, yr, 5], 'concreto', TEJA2);
  cuad([1.9, yt, 5], [1.9, yt, 1.35], [4, yr, 5], [1.9, yt, ZB], 'concreto', TEJA2);
  cuad([XD, yt, 5], [XD, yt, ZB], [XD, yr, 5], [XD, yt, 1.35], 'concreto', TEJA2);
  techo(1.9, XE, ZB, ZB2, yt, 'concreto', TEJA2);

  // ---------- dormers ----------
  function buhardilla(cara, a0, a1, nx, vidrio) {
    const fr = cara === 'frente', p = fr ? 0.3 : 0.75, q = fr ? 1.9 : 2.4;
    const P = (a, y, d) => fr ? [a, y, d] : [d, y, a];
    const m = (a0 + a1) / 2, ye = 8.16, yp = 8.54, o = 0.1;
    if (fr) caja(a0, a1, 6.56, ye, p, 1.7, 'liso', TEJA2);
    else caja(p, 2.1, 6.56, ye, a0, a1, 'liso', TEJA2);
    cuad(P(m, ye, p), P(a1, ye, p), P(m, yp, p), P(a0, ye, p), 'liso', 0x45464a);
    cuad(P(a0 - o, ye - 0.02, p - 0.12), P(m, yp + 0.02, p - 0.12), P(m, yp + 0.02, q), P(a0 - o, ye - 0.02, q), 'liso', TEJA);
    cuad(P(m, yp + 0.02, p - 0.12), P(a1 + o, ye - 0.02, p - 0.12), P(a1 + o, ye - 0.02, q), P(m, yp + 0.02, q), 'liso', TEJA);
    // thin fascia following the gable
    cuad(P(a0 - o, ye - 0.1, p - 0.12), P(m, yp - 0.06, p - 0.12), P(m, yp + 0.02, p - 0.12), P(a0 - o, ye - 0.02, p - 0.12), 'liso', 0x55565a);
    cuad(P(m, yp - 0.06, p - 0.12), P(a1 + o, ye - 0.1, p - 0.12), P(a1 + o, ye - 0.02, p - 0.12), P(m, yp + 0.02, p - 0.12), 'liso', 0x55565a);
    ventana(cara, a0 + 0.06, a1 - 0.06, 6.84, 8.1, p, {vidrio, marco: 0x55504a, nx, ny: 2, grosor: 0.06});
  }
  buhardilla('frente', X(0.2), X(0.335), 2, 0xb4b5aa);
  buhardilla('frente', X(0.425), X(0.728), 6, 0xb9bbb2);
  buhardilla('frente', X(0.766), X(0.975), 4, 0x69747d);
  buhardilla('izq', 1.7, 3.5, 3, 0x87918f);
  buhardilla('izq', 4.3, 7.1, 5, 0xa5aaa5);
  buhardilla('izq', 7.9, 9.7, 3, 0x87918f);

  // ---------- second floor, front ----------
  function piedra(a0, a1) {
    caja(a0, a1, 3.75, 5.88, ZF - 0.05, ZF + 0.05, 'concreto', PIEDRA);
    const n = 9, h = (5.88 - 3.75) / n;
    for (let i = 0; i < n; i++) {
      const y = 3.75 + i * h;
      if (i) pano('frente', a0, a1, y - 0.012, y + 0.012, ZF - 0.056, 'liso', 0x8f7040);
      const s = a0 + (a1 - a0) * (0.25 + 0.17 * ((i * 2) % 4));
      pano('frente', s - 0.01, s + 0.01, y, y + h, ZF - 0.056, 'liso', 0x9b7b48);
      const t0 = a0 + (a1 - a0) * 0.3 * (i % 3);
      pano('frente', t0, t0 + (a1 - a0) * 0.36, y + 0.015, y + h - 0.015, ZF - 0.053, 'liso', i % 2 ? 0xd4b67a : 0xba9654);
    }
  }
  piedra(X(0.03), X(0.153));
  piedra(X(0.277), X(0.405));
  const vent2 = (cara, a0, a1, p) => {
    ventana(cara, a0, a1, 4.4, 5.68, p, {vidrio: 0x4c5558, marco: MARCO, nx: 2, ny: 1, grosor: 0.08});
    // transom bar and sill
    if (cara === 'frente') {
      caja(a0 + 0.05, a1 - 0.05, 5.29, 5.34, p - 0.05, p + 0.02, 'liso', MARCO);
      caja(a0 - 0.05, a1 + 0.05, 4.32, 4.4, p - 0.1, p + 0.02, 'liso', 0xcfcfcb);
    } else if (cara === 'izq') {
      caja(p - 0.05, p + 0.02, 5.29, 5.34, a0 + 0.05, a1 - 0.05, 'liso', MARCO);
      caja(p - 0.1, p + 0.02, 4.32, 4.4, a0 - 0.05, a1 + 0.05, 'liso', 0xcfcfcb);
    }
  };
  [[0.163, 0.27], [0.42, 0.532], [0.587, 0.7], [0.756, 0.868]].forEach(w => vent2('frente', X(w[0]), X(w[1]), ZF));
  // left side
  [[1.1, 2.4], [3.4, 4.7], [5.7, 7.0], [8.2, 9.5]].forEach(w => vent2('izq', w[0], w[1], XI));
  // back
  [[1.6, 2.9], [4.4, 5.7], [7.2, 8.5]].forEach(w => {
    vent2('fondo', w[0], w[1], ZB2);
    ventana('fondo', w[0], w[1], 1.2, 2.5, ZB2, {vidrio: 0x4c5558, marco: MARCO, nx: 2, ny: 1});
  });

  // round black sign on a bracket
  {
    const cx = X(0.305), cy = 5.42, r = 0.23, z0 = 0.02, z1 = 0.12, n = 12;
    caja(cx - 0.04, cx + 0.42, cy - 0.06, cy + 0.02, 0.08, ZF, 'metal', 0x2a2a2a);
    const pt = (i, rr, z) => {
      const t = i / n * Math.PI * 2;
      return [cx + Math.cos(t) * rr, cy + Math.sin(t) * rr, z];
    };
    for (let i = 0; i < n; i++) {
      cuad(pt(i, r, z0), pt(i + 1, r, z0), pt(i + 1, r, z1), pt(i, r, z1), 'liso', 0x1b1b1b);
      cuad(pt(i, 0.03, z0), pt(i + 1, 0.03, z0), pt(i + 1, r, z0), pt(i, r, z0), 'liso', 0x1b1b1b);
      cuad(pt(i, 0.03, z1), pt(i + 1, 0.03, z1), pt(i + 1, r, z1), pt(i, r, z1), 'liso', 0x1b1b1b);
      cuad(pt(i, 0.12, z0 - 0.01), pt(i + 1, 0.12, z0 - 0.01), pt(i + 1, 0.16, z0 - 0.01), pt(i, 0.16, z0 - 0.01), 'liso', 0xb9b5a8);
    }
  }

  // ---------- ground floor: glazed restaurant front ----------
  caja(XI, XD, 0, 0.5, ZF - 0.06, ZF, 'liso', OSCURO);
  caja(XI, XD, 2.95, 3.6, ZF - 0.06, ZF, 'liso', OSCURO);
  const n1 = 5, w1 = (XD - XI) / n1;
  for (let i = 0; i < n1; i++) {
    const a = XI + i * w1;
    ventana('frente', a + 0.08, a + w1 - 0.08, 0.5, 2.95, ZF, {vidrio: 0x30383a, marco: 0x2d2927, nx: 4, ny: 4, grosor: 0.06});
    caja(a, a + 0.1, 0, 3.6, ZF - 0.1, ZF, 'liso', 0x4b403a);
  }
  for (let i = 0; i < 3; i++) {
    const a = 0.6 + i * 2.25;
    ventana('izq', a, a + 2, 0.5, 2.95, XI, {vidrio: 0x30383a, marco: 0x2d2927, nx: 4, ny: 4, grosor: 0.06});
  }
  // side entrance
  ventana('izq', 7.7, 9.0, 0.02, 2.4, XI, {vidrio: 0x2c3233, marco: 0x4a3328, nx: 2, ny: 1, grosor: 0.1});

  // ---------- awning wrapping the corner ----------
  const ex = 0.03, ez = -1.45, ax = 11.1, az = 9.3, y0 = 2.85, y1 = 3.72;
  cuad([ex, y0, ez], [ax, y0, ez], [ax, y1, ZF], [XI, y1, ZF], 'liso', TOLDO);
  cuad([ex, y0, az], [ex, y0, ez], [XI, y1, ZF], [XI, y1, az], 'liso', TOLDO);
  caja(ex, ax, 2.66, y0, ez, ez + 0.04, 'liso', 0x4d3535);
  caja(ex, ex + 0.04, 2.66, y0, ez, az, 'liso', 0x4d3535);
  caja(XI - 0.06, ax, y1 - 0.04, y1 + 0.05, ZF - 0.08, ZF, 'liso', 0xb9b7b2);
  caja(XI - 0.08, XI, y1 - 0.04, y1 + 0.05, ZF - 0.08, az, 'liso', 0xb9b7b2);
  // awning seams
  for (let i = 1; i < 6; i++) {
    const x = XI + i * 1.75;
    cuad([x, y0 + 0.012, ez], [x + 0.03, y0 + 0.012, ez], [x + 0.03, y1 + 0.012, ZF], [x, y1 + 0.012, ZF], 'liso', 0x47302f);
  }
  // pale end panel and glazed return on the right
  cuad([ax, 2.66, ez], [ax, 2.66, ZF], [ax, y1, ZF], [ax, y0, ez], 'liso', 0xc6c8c8);
  cuad([ax, 1.4, ez + 0.1], [ax, 1.4, ZF], [ax, 2.66, ZF], [ax, 2.66, ez + 0.1], 'vidrio', 0x465052);
  cuad([ex, 2.66, az], [XI, 2.66, az], [XI, y1, az], [ex, y0, az], 'liso', TOLDO);
  // posts
  for (let i = 0; i < 6; i++) {
    const x = 0.08 + i * 2.19;
    caja(x, x + 0.06, 1.3, 2.82, -1.4, -1.34, 'metal', 0x3a3634);
  }
  for (let i = 1; i < 4; i++) caja(0.06, 0.12, 1.3, 2.82, i * 2.2, i * 2.2 + 0.06, 'metal', 0x3a3634);

  // ---------- white garden wall and planters ----------
  const hm = 1.5, MURO = 0xdedcdc;
  caja(0.02, ax + 0.05, 0, hm, -1.46, -1.28, 'liso', MURO);
  caja(0.02, 0.2, 0, hm, -1.28, 7.4, 'liso', MURO);
  caja(ax - 0.13, ax + 0.05, 0, hm, -1.28, ZF, 'liso', 0xc9c7c2);
  caja(0.02, ax + 0.05, hm, hm + 0.04, -1.48, -1.26, 'concreto', 0xb5b2ac);
  caja(0.2, ax - 0.13, 0, 1.38, -1.28, -0.65, 'concreto', 0x6b6257);
  caja(0.2, 0.45, 0, 1.38, -0.65, 7.4, 'concreto', 0x6b6257);
  pano('frente', 0.02, ax + 0.05, 0, 0.1, -1.468, 'liso', 0xa19c98);

  // clipped hedge in the planter
  const alt = [0.55, 0.78, 0.66, 0.9, 0.74, 0.5, 0.8, 0.92, 0.7, 1.12, 1.2, 0.5, 0.42, 0.75, 0.6, 0.45];
  const verdes = [0x3f5a2c, 0x4b6833, 0x36502a, 0x557239];
  for (let i = 0; i < alt.length; i++) {
    const x = 0.25 + i * 0.665;
    caja(x, x + 0.64, 1.36, 1.36 + alt[i] * 0.72, -1.22, -0.68, 'concreto', verdes[i % 4]);
    caja(x + 0.12, x + 0.5, 1.36, 1.36 + alt[i], -1.12, -0.78, 'concreto', verdes[(i + 1) % 4]);
  }
  for (let i = 0; i < 9; i++) {
    const z = -0.5 + i * 0.86;
    caja(0.2, 0.44, 1.36, 1.8 + 0.12 * (i % 3), z, z + 0.8, 'concreto', verdes[i % 4]);
  }
  // hanging creeper at the right end of the wall
  [[0, 0.75], [0.28, 0.45], [0.56, 0.6], [0.84, 0.95], [1.12, 0.7]].forEach((v, i) =>
    caja(ax + 0.04, ax + 0.18, v[1], 1.62, -1.42 + v[0], -1.14 + v[0], 'concreto', verdes[i % 4]));

  // dry vine on the upper right corner
  const vid = [[10.55, 5.92, 0.8, 0.12], [9.4, 5.98, 1.15, 0.07], [10.85, 5.55, 0.5, 0.36], [10.65, 5.2, 0.35, 0.3],
    [11.05, 4.85, 0.3, 0.6], [10.75, 4.65, 0.3, 0.4], [10.95, 4.2, 0.4, 0.5], [10.6, 3.95, 0.45, 0.22], [11.12, 3.8, 0.24, 0.4]];
  vid.forEach((v, i) => caja(v[0], v[0] + v[2], v[1], v[1] + v[3], ZF - 0.04, ZF, 'concreto', i % 2 ? 0x8a5a38 : 0x9c6b42));

  // ---------- black water tank on the roof ----------
  {
    const cx = 5.5, cz = 4.6, b = 8.7, t = 9.7, n = 12;
    const q = (i, r, y) => {
      const g = i / n * Math.PI * 2;
      return [cx + Math.cos(g) * r, y, cz + Math.sin(g) * r];
    };
    caja(cx - 0.3, cx + 0.3, 8.4, 9.6, cz - 0.3, cz + 0.3, 'liso', 0x1f2224);
    for (let i = 0; i < n; i++) {
      cuad(q(i, 0.44, b), q(i + 1, 0.44, b), q(i + 1, 0.54, t - 0.1), q(i, 0.54, t - 0.1), 'liso', 0x24282a);
      cuad(q(i, 0.58, t - 0.1), q(i + 1, 0.58, t - 0.1), q(i + 1, 0.58, t), q(i, 0.58, t), 'liso', 0x1b1e20);
      cuad(q(i, 0.58, t), q(i + 1, 0.58, t), q(i + 1, 0.1, t + 0.08), q(i, 0.1, t + 0.08), 'liso', 0x2c3032);
    }
    caja(cx - 0.12, cx + 0.12, 9.55, 9.8, cz - 0.12, cz + 0.12, 'liso', 0x1b1e20);
  }
}
