export const medidas = { ancho: 17.0, fondo: 36.3, alto: 13.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The facade follows the oblique street edge of the lot.
  // s = metres along the facade, d = metres out from the wall plane (max 0.35).
  const L = Math.sqrt(17 * 17 + 4.2 * 4.2);
  const ux = 17 / L, uz = -4.2 / L;
  const P = (s, y, d) => {
    const t = s + 0.05, e = d - 0.35;
    return [ux * t + uz * e, y, 4.2 + uz * t - ux * e];
  };
  const W = 17.25;
  const NEGRO = 0x34363a, NEGRO2 = 0x292b2f, BLANCO = 0xeeeeec, MADERA = 0x86635a,
    MADERA2 = 0x4b3530, ORO = 0xb08a2c, ORO2 = 0xd3ae4a, GRIS = 0x9a9b98, ALU = 0xb4b9ba;

  const fr = (s0, s1, y0, y1, d, m, c) =>
    cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
  const lado = (s, y0, y1, d0, d1, m, c) =>
    cuad(P(s, y0, d0), P(s, y0, d1), P(s, y1, d1), P(s, y1, d0), m, c);
  const tapa = (s0, s1, y, d0, d1, m, c) =>
    cuad(P(s0, y, d1), P(s1, y, d1), P(s1, y, d0), P(s0, y, d0), m, c);
  const ob = (s0, s1, y0, y1, d0, d1, m, c) => {
    fr(s0, s1, y0, y1, d1, m, c);
    lado(s0, y0, y1, d0, d1, m, c);
    lado(s1, y0, y1, d0, d1, m, c);
    tapa(s0, s1, y1, d0, d1, m, c);
    tapa(s0, s1, y0, d0, d1, m, c);
  };
  // stroke with optional relief from d0 to d1
  const trazo = (pts, w, d0, d1, m, c, relieve) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy);
      if (l < 0.0001) continue;
      const tx = dx / l * w * 0.25, ty = dy / l * w * 0.25;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      const q = [
        [a[0] - tx - nx, a[1] - ty - ny], [b[0] + tx - nx, b[1] + ty - ny],
        [b[0] + tx + nx, b[1] + ty + ny], [a[0] - tx + nx, a[1] - ty + ny]
      ];
      cuad(P(q[0][0], q[0][1], d1), P(q[1][0], q[1][1], d1), P(q[2][0], q[2][1], d1), P(q[3][0], q[3][1], d1), m, c);
      if (relieve) {
        cuad(P(q[0][0], q[0][1], d0), P(q[1][0], q[1][1], d0), P(q[1][0], q[1][1], d1), P(q[0][0], q[0][1], d1), m, c);
        cuad(P(q[3][0], q[3][1], d0), P(q[2][0], q[2][1], d0), P(q[2][0], q[2][1], d1), P(q[3][0], q[3][1], d1), m, c);
      }
    }
  };
  const elipse = (cx, cy, rx, ry, n, inc) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n * Math.PI * 2;
      r.push([cx + Math.cos(t) * rx + Math.sin(t) * ry * inc, cy + Math.sin(t) * ry]);
    }
    return r;
  };
  const disco = (cx, cy, rx, ry, d, c) => {
    const e = elipse(cx, cy, rx, ry, 12, 0);
    for (let i = 0; i < 12; i += 2)
      cuad(P(cx, cy, d), P(e[i][0], e[i][1], d), P(e[i + 1][0], e[i + 1][1], d), P(e[i + 2][0], e[i + 2][1], d), 'liso', c);
  };
  const forma = (p, d, c) =>
    cuad(P(p[0], p[1], d), P(p[2], p[3], d), P(p[4], p[5], d), P(p[6], p[7], d), 'liso', c);

  const F = {
    M: [[0,0,0,1,.5,.4,1,1,1,0]],
    H: [[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],
    F: [[0,0,0,1,1,1],[0,.55,.8,.55]],
    G: [[1,.85,.6,1,.2,.9,0,.5,.2,.1,.6,0,1,.15,1,.45,.6,.45]],
    T: [[0,1,1,1],[.5,1,.5,0]],
    A: [[0,0,.5,1,1,0],[.2,.35,.8,.35]],
    Y: [[0,1,.5,.5,1,1],[.5,.5,.5,0]],
    '&': [[1,0,.2,.75,.4,1,.7,.8,0,.3,.3,0,.6,0,1,.4]],
    u: [[0,.65,0,.1,.2,0,.8,0,1,.1],[1,.65,1,0]],
    s: [[1,.6,.2,.65,0,.5,1,.2,.8,0,0,.05]],
    i: [[.5,0,.5,.65],[.5,.85,.5,.98]],
    c: [[1,.6,.3,.65,0,.45,0,.2,.3,0,1,.05]],
    a: [[0,.6,.8,.65,1,.5,1,0],[1,.35,.2,.35,0,.2,.2,0,1,.1]],
    l: [[.5,1,.5,0]],
    e: [[0,.35,1,.35,.9,.6,.5,.65,.1,.55,0,.3,.2,0,1,.05]],
    t: [[.5,.95,.5,.1,.9,0],[.1,.65,.9,.65]],
    d: [[1,1,1,0],[1,.55,.3,.65,0,.4,.1,.05,1,.1]],
    m: [[0,0,0,.65,.5,.6,.5,0],[.5,.6,1,.65,1,0]],
    n: [[0,0,0,.65,.8,.65,1,.5,1,0]],
    r: [[0,0,0,.65],[0,.45,.5,.65,1,.6]],
    k: [[0,0,0,1],[1,.65,0,.3,1,0]]
  };
  const texto = (str, s0, s1, y0, h, w, d0, d1, c, relieve) => {
    const paso = (s1 - s0) / str.length;
    for (let i = 0; i < str.length; i++) {
      const g = F[str[i]];
      if (!g) continue;
      for (const l of g) {
        const pts = [];
        for (let k = 0; k < l.length; k += 2)
          pts.push([s0 + paso * (i + 0.12 + l[k] * 0.7), y0 + l[k + 1] * h]);
        trazo(pts, w, d0, d1, 'liso', c, relieve);
      }
    }
  };

  // ---------- Massing: core, party walls, back, roof ----------
  caja(0.14, 16.39, 0, 12.36, 4.75, 35.98, 'concreto', GRIS);
  const FL = P(0, 0, 0), FR = P(W, 0, 0);
  const muro = (a, b, y0, y1, m, c) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  const mez = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const A = [FL[0], FL[2]], B = [FR[0], FR[2]], C = [16.4, 36.0], D = [0.12, 36.0];
  const A2 = mez(A, D, 0.05), B2 = mez(B, C, 0.05);
  muro(A, A2, 0, 13.2, 'liso', NEGRO2);
  muro(A2, D, 0, 12.8, 'concreto', GRIS);
  muro(B, B2, 5.9, 13.2, 'liso', NEGRO2);
  muro(B, B2, 0, 5.9, 'liso', BLANCO);
  muro(B2, C, 0, 12.8, 'concreto', GRIS);
  muro(D, C, 0, 12.8, 'concreto', 0x92938f);
  cuad([A[0], 12.4, A[1]], [B[0], 12.4, B[1]], [C[0], 12.4, C[1]], [D[0], 12.4, D[1]], 'concreto', 0x77797a);
  // roof: metal ribs, skylights and equipment
  for (let i = 0; i < 14; i++) caja(0.5, 16, 12.38, 12.47, 6.5 + i * 2, 6.6 + i * 2, 'metal', 0x8b8f91);
  caja(3, 5.2, 12.38, 13.3, 13, 15, 'metal', 0xa7abac);
  caja(9.5, 12, 12.38, 13.4, 18, 20, 'metal', 0x9da1a3);
  caja(5.2, 9.5, 12.38, 12.8, 13.8, 14.3, 'metal', 0xb0b3b4);
  caja(12.4, 15.4, 12.38, 13.5, 29, 33, 'concreto', 0x969793);
  // back: plausible service windows and door
  rejilla(1.2, 15.2, 4.6, 11.8, 5, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 36.0, { vidrio: 0x5d6c72, marco: 0x3a3c3e, nx: 2 });
  }, { margenX: 0.55, margenY: 1.0 });
  caja(6.5, 9, 0, 2.6, 35.95, 36.06, 'metal', 0x5c6062);

  // ---------- Black upper facade ----------
  fr(0, W, 4.2, 13.2, 0, 'liso', NEGRO);
  ob(0, W, 12.4, 13.2, -0.3, 0, 'liso', NEGRO);
  ob(0, W, 13.06, 13.2, -0.3, 0.1, 'metal', 0x4a4d51);
  for (let i = 1; i < 7; i++) fr(0, W, 5.9 + i, 5.925 + i, 0.008, 'liso', 0x282a2d);
  for (let i = 1; i < 12; i++)
    for (let j = 0; j < 7; j++) {
      const s = i * 1.44 + (j % 2) * 0.5;
      fr(s, s + 0.02, 5.9 + j, Math.min(6.9 + j, 13.05), 0.008, 'liso', 0x2a2c2f);
    }
  // spotlights below the coping
  for (let i = 0; i < 13; i++) ob(0.55 + i * 1.33, 0.7 + i * 1.33, 12.86, 13.07, 0, 0.24, 'metal', 0x17181a);
  // banner posts and lamp arms
  for (const s of [1.25, 3.85, 13.55, 16.2]) {
    ob(s - 0.05, s + 0.05, 5.9, 13.4, 0, 0.09, 'metal', 0x53565a);
    trazo([[s, 13.35], [s + 0.4, 13.8]], 0.05, 0, 0.08, 'metal', 0x202224, true);
    ob(s + 0.28, s + 0.6, 13.76, 13.86, 0, 0.32, 'metal', 0x202224);
  }

  // ---------- Banners ----------
  const lona = (s0, s1, c) => {
    ob(s0 - 0.05, s1 + 0.05, 6.85, 12.25, 0, 0.18, 'liso', 0x1e1d21);
    fr(s0, s1, 6.9, 12.2, 0.19, 'liso', c);
  };
  lona(1.05, 4.35, 0x55475a);
  fr(1.05, 4.35, 7.45, 9.0, 0.197, 'liso', 0x77747c);
  fr(1.05, 4.35, 6.9, 7.5, 0.2, 'liso', 0x2c2430);
  for (let i = 0; i < 26; i++) {
    const s = 1.15 + ((i * 7) % 26) * 0.12, y = 7.6 + ((i * 11) % 13) * 0.1;
    fr(s, s + 0.09, y, y + 0.05, 0.203, 'liso', 0xc9c6c8);
  }
  const mujer = (s, y, vestido, pelo) => {
    forma([s - 0.2, 7.75, s - 0.06, 7.7, s + 0.02, 9.6, s - 0.24, 9.6], 0.21, 0xc99078);
    forma([s + 0.12, 7.65, s + 0.26, 7.7, s + 0.24, 9.6, s, 9.6], 0.21, 0xc08870);
    forma([s - 0.38, 9.35, s + 0.38, 9.35, s + 0.22, 10.4, s - 0.22, 10.4], 0.214, vestido);
    forma([s - 0.22, 10.35, s + 0.22, 10.35, s + 0.38, 11.15, s - 0.38, 11.15], 0.214, vestido);
    forma([s - 0.46, 10.3, s - 0.32, 10.25, s - 0.24, 11.1, s - 0.4, 11.1], 0.217, 0xd09a82);
    disco(s, y, 0.3, 0.38, 0.218, pelo);
    disco(s, y - 0.02, 0.15, 0.21, 0.224, 0xe0b096);
  };
  mujer(1.72, 11.5, 0x7d8494, 0xd4b27e);
  mujer(3.58, 11.5, 0x9c4640, 0x9c5636);
  mujer(2.65, 11.42, 0xb0a9ac, 0xd9bd8c);
  texto('Fiesta de Gala', 1.25, 4.2, 7.05, 0.3, 0.055, 0.19, 0.225, 0xf4efec, false);

  lona(13.3, 16.45, 0xa58d9e);
  fr(13.3, 16.45, 6.9, 7.7, 0.2, 'liso', 0x685062);
  forma([13.3, 7.6, 14.9, 7.6, 14.65, 9.2, 13.5, 9.7], 0.205, 0x332c36);
  forma([14.9, 7.6, 16.4, 7.6, 16.3, 9.4, 15.2, 9.3], 0.205, 0x7a5a6c);
  disco(14.45, 9.9, 0.46, 0.68, 0.21, 0xe5dcdc);
  disco(15.65, 9.8, 0.42, 0.62, 0.21, 0xd8c5cb);
  disco(14.5, 10.05, 0.11, 0.14, 0.216, 0x2a2229);
  disco(14.76, 10.02, 0.08, 0.13, 0.216, 0x2a2229);
  disco(15.48, 9.95, 0.1, 0.12, 0.216, 0x44303c);
  trazo([[14.4, 9.48], [14.8, 9.52]], 0.05, 0.2, 0.216, 'liso', 0x3a2c34, false);
  forma([13.55, 10.35, 15.15, 10.55, 15.1, 10.75, 13.5, 10.6], 0.22, 0x2b2530);
  forma([13.85, 10.55, 14.95, 10.7, 15.0, 11.4, 13.8, 11.3], 0.22, 0x3a303c);
  for (let i = 0; i < 4; i++) disco(14.7 + i * 0.32, 10.85 - (i % 2) * 0.18, 0.2, 0.2, 0.225, i % 2 ? 0x8a4a62 : 0x6d3a50);
  texto('Fiestas Tematicas', 13.42, 16.35, 7.08, 0.29, 0.05, 0.19, 0.225, 0xf4efec, false);

  // small white pipe on the wall
  trazo([[7.0, 10.3], [7.35, 10.3], [7.35, 9.95]], 0.07, 0, 0.12, 'metal', 0xe0e0e0, true);

  // ---------- White fascias ----------
  ob(0, 8.4, 4.2, 5.9, 0, 0.2, 'liso', BLANCO);
  ob(8.4, W, 4.2, 5.9, 0, 0.12, 'liso', 0xf1f1ef);
  ob(0.1, 8.35, 5.9, 6.1, 0, 0.24, 'metal', ORO);
  fr(0, 8.4, 4.2, 4.25, 0.21, 'metal', 0x9a9a98);
  // floodlights above the fascia
  ob(8.6, 8.9, 5.88, 6.06, 0, 0.32, 'metal', 0x4b4d4f);
  ob(0.2, 0.45, 6.08, 6.2, 0, 0.32, 'metal', 0x4b4d4f);

  // ---------- Y&Y shop: timber slats ----------
  fr(0, 4.65, 0, 4.2, 0, 'liso', MADERA2);
  fr(4.65, 8.4, 3.5, 4.2, 0, 'liso', MADERA2);
  fr(0.1, 4.6, 2.15, 2.65, 0.01, 'liso', 0xa58d84);
  for (let i = 0; i < 60; i++) {
    const s = 0.05 + i * 0.139;
    if (s > 8.27) break;
    const y0 = s > 4.5 ? 3.5 : 0.04;
    fr(s, s + 0.075, y0, 4.2, 0.09, 'liso', MADERA);
    lado(s, y0, 4.2, 0, 0.09, 'liso', 0x6f5048);
    lado(s + 0.075, y0, 4.2, 0, 0.09, 'liso', 0x6f5048);
  }

  // ---------- Golden portal with recessed door ----------
  ob(4.6, 5.15, 0, 3.6, -0.8, 0.32, 'metal', ORO);
  ob(7.85, 8.4, 0, 3.6, -0.8, 0.32, 'metal', ORO);
  ob(5.15, 7.85, 3.1, 3.6, -0.8, 0.32, 'metal', ORO);
  fr(4.68, 5.07, 0.08, 3.52, 0.328, 'metal', 0x8d6d20);
  fr(7.93, 8.32, 0.08, 3.52, 0.328, 'metal', 0x8d6d20);
  fr(5.15, 7.85, 3.18, 3.52, 0.328, 'metal', 0x8d6d20);
  cuad(P(5.15, 2.4, -0.3), P(7.85, 2.4, -0.3), P(7.85, 3.12, 0.28), P(5.15, 3.12, 0.28), 'metal', ORO2);
  ob(5.15, 7.85, 2.3, 2.42, -0.8, -0.28, 'metal', 0x2a2622);
  fr(5.15, 7.85, 0, 2.35, -0.78, 'vidrio', 0x2c2a28);
  ob(5.2, 6.4, 0.05, 2.3, -0.78, -0.68, 'metal', 0x8c2b2d);
  for (let i = 0; i < 8; i++) ob(5.27 + i * 0.14, 5.32 + i * 0.14, 0.1, 2.25, -0.68, -0.64, 'metal', 0xa33a3a);
  for (const s of [6.42, 7.12, 7.8]) ob(s, s + 0.05, 0, 2.3, -0.78, -0.7, 'metal', 0x3a3226);
  ob(5.15, 7.85, 0, 0.05, -0.8, 0.32, 'concreto', 0x8f9090);

  // ---------- Glazed double-height shopfront ----------
  const g0 = 8.4, g1 = 16.1, n = 4, pw = (g1 - g0) / n;
  for (let i = 0; i < n; i++) {
    const a = g0 + i * pw, b = a + pw;
    fr(a, b, 0, 2.65, -0.1, 'vidrio', i === 0 ? 0x87938f : 0xa3b1ae);
    fr(a, b, 2.65, 4.2, -0.1, 'vidrio', i < 2 ? 0x74827f : 0x82908d);
    ob(a, a + 0.07, 0, 4.2, -0.12, 0, 'metal', ALU);
    // safety dots and stickers on the panes
    for (let k = 0; k < 8; k++) fr(a + 0.2 + k * 0.2, a + 0.23 + k * 0.2, 1.1, 1.13, -0.09, 'liso', 0xe6eae8);
  }
  fr(9.3, 9.6, 1.95, 2.1, -0.09, 'liso', 0xf2f2f0);
  disco(10.1, 1.65, 0.11, 0.11, -0.09, 0xd8c04a);
  fr(15.0, 15.3, 2.2, 2.32, -0.09, 'liso', 0xf2f2f0);
  disco(14.0, 0.25, 0.1, 0.1, -0.09, 0xd8c04a);
  ob(g0, g1, 2.6, 2.69, -0.12, 0, 'metal', ALU);
  ob(g0, g1, 0, 0.08, -0.12, 0.02, 'metal', ALU);
  ob(g0, g1, 4.1, 4.2, -0.12, 0.02, 'metal', ALU);
  ob(g1 - 0.07, g1, 0, 4.2, -0.12, 0, 'metal', ALU);
  // white end pier
  ob(16.1, W, 0, 4.2, -0.15, 0.1, 'liso', BLANCO);
  fr(16.2, 16.5, 0.15, 0.42, 0.11, 'metal', 0x4c5046);
  ob(16.4, 16.62, 4.02, 4.14, 0.1, 0.28, 'metal', 0xd5d5d0);
  // black post and horizontal beam in front of the glass
  ob(12.19, 12.32, 0, 4.2, -0.1, 0.2, 'metal', 0x1d1f22);
  ob(12.25, 16.95, 2.6, 2.73, 0, 0.2, 'metal', 0x1d1f22);
  ob(16.85, 16.97, 2.55, 2.78, 0.08, 0.26, 'metal', 0x1d1f22);
  // black round lamp hanging from the post
  ob(11.8, 12.2, 2.25, 2.55, -0.02, 0.3, 'metal', 0x1a1b1d);
}
