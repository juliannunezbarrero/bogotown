export const medidas = { ancho: 27.5, fondo: 28.3, alto: 6.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // ---------- oblique facade frame: s along the facade, y up, d inward ----------
  const LEN = Math.hypot(27.3, 3.2), ux = 27.3 / LEN, uz = -3.2 / LEN;
  const P = (s, y, d) => [0.1 + ux * s - uz * d, y, 3.2 + uz * s + ux * d];
  const rear = x => 5.9 - 2.9 * (x - 3.1) / 24.3 - 0.06;
  const W = 0.14, C = 0.40; // finished wall plane and core plane
  const S1 = 9.6, S2 = 21.2, S3 = 24.03, S4 = 27.4;
  const H1 = 4.9, HT = 5.25, HB = 4.34;

  const obl = (s0, s1, y0, y1, d0, d1, m, c) => {
    const a = P(s0, y0, d0), b = P(s1, y0, d0), e = P(s1, y0, d1), f = P(s0, y0, d1);
    const A = P(s0, y1, d0), B = P(s1, y1, d0), E = P(s1, y1, d1), F = P(s0, y1, d1);
    cuad(a, b, B, A, m, c);
    cuad(b, e, E, B, m, c);
    cuad(e, f, F, E, m, c);
    cuad(f, a, A, F, m, c);
    cuad(A, B, E, F, m, c);
    if (y0 > 0.01) cuad(f, e, b, a, m, c);
  };
  // four-sided prism, points [x,z], a top height per vertex
  const prisma = (p, t, m, c, mr, cr) => {
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad([p[i][0], 0, p[i][1]], [p[j][0], 0, p[j][1]], [p[j][0], t[j], p[j][1]], [p[i][0], t[i], p[i][1]], m, c);
    }
    cuad([p[0][0], t[0], p[0][1]], [p[1][0], t[1], p[1][1]], [p[2][0], t[2], p[2][1]], [p[3][0], t[3], p[3][1]], mr, cr);
  };
  // paint layers on the wall
  const lay = n => W - 0.008 * n;
  const Q = (p, n, c, m) => {
    const k = p.length === 3 ? [p[0], p[1], p[2], [(p[0][0] + p[2][0]) / 2, (p[0][1] + p[2][1]) / 2]] : p;
    cuad(P(k[0][0], k[0][1], lay(n)), P(k[1][0], k[1][1], lay(n)), P(k[2][0], k[2][1], lay(n)), P(k[3][0], k[3][1], lay(n)), m || 'liso', c);
  };
  const R = (s0, s1, y0, y1, n, c, m) => Q([[s0, y0], [s1, y0], [s1, y1], [s0, y1]], n, c, m);
  const sx = X => 9.6 + (X + 363) / 76.8;
  const sy = Y => 4.9 - (Y - 522) / 76.8;
  const px = (p, n, c) => Q(p.map(k => [sx(k[0]), sy(k[1])]), n, c);
  const oval = (s, y, rs, ry, n, c) => {
    const v = [];
    for (let i = 0; i < 12; i++) {
      const a = Math.PI * 2 * i / 12;
      v.push([s + rs * Math.cos(a), y + ry * Math.sin(a)]);
    }
    for (let i = 0; i < 5; i++) Q([v[i], v[i + 1], v[10 - i], v[(11 - i) % 12]], n, c);
  };
  const linea = (a, b, w, d, c) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
    const ex = dx / l * w / 2, ey = dy / l * w / 2;
    cuad(P(a[0] - ex + ey, a[1] - ey - ex, d), P(b[0] + ex + ey, b[1] + ey - ex, d),
         P(b[0] + ex - ey, b[1] + ey + ex, d), P(a[0] - ex - ey, a[1] - ey + ex, d), 'liso', c);
  };
  const F = {
    A: [[0,0,1,4],[1,4,2,0],[0.5,1.6,1.5,1.6]], B: [[0,0,0,4],[0,4,1.8,3.2],[1.8,3.2,0,2],[0,2,2,1],[2,1,0,0]],
    C: [[2,4,0,4],[0,4,0,0],[0,0,2,0]], D: [[0,0,0,4],[0,4,2,2.8],[2,2.8,2,1.2],[2,1.2,0,0]],
    E: [[0,0,0,4],[0,4,2,4],[0,2,1.6,2],[0,0,2,0]], I: [[1,0,1,4]], L: [[0,4,0,0],[0,0,2,0]],
    M: [[0,0,0,4],[0,4,1,2],[1,2,2,4],[2,4,2,0]], N: [[0,0,0,4],[0,4,2,0],[2,0,2,4]],
    R: [[0,0,0,4],[0,4,2,3.2],[2,3.2,0,2],[0,2,2,0]], S: [[2,4,0,4],[0,4,0,2],[0,2,2,2],[2,2,2,0],[2,0,0,0]],
    T: [[1,0,1,4],[0,4,2,4]], U: [[0,4,0,0],[0,0,2,0],[2,0,2,4]], V: [[0,4,1,0],[1,0,2,4]],
    '4': [[1.5,0,1.5,4],[1.5,4,0,1.5],[0,1.5,2,1.5]], '6': [[2,4,0,3],[0,3,0,0],[0,0,2,0],[2,0,2,2],[2,2,0,2]],
    '9': [[2,0,2,4],[2,4,0,4],[0,4,0,2],[0,2,2,2]]
  };
  const texto = (t, s, y, cw, h, w, d, c) => {
    for (let i = 0; i < t.length; i++) {
      const g = F[t[i]];
      if (!g) continue;
      const o = s + i * cw, k = cw * 0.35;
      g.forEach(q => linea([o + q[0] * k, y + q[1] * h / 4], [o + q[2] * k, y + q[3] * h / 4], w, d, c));
    }
  };

  // ---------- main volumes ----------
  const GRIS = 0x8b887f, NEGRO = 0x27262a, TEJA = 0x74767a, REMATE = 0x4b4a46;
  const tramo = (s0, s1, hf, hr, m, c) => {
    const a = P(s0, 0, C), b = P(s1, 0, C);
    prisma([[a[0], a[2]], [b[0], b[2]], [b[0], rear(b[0])], [a[0], rear(a[0])]], [hf, hf, hr, hr], m, c, 'metal', TEJA);
  };
  tramo(0, S1, 4.55, 4.1, 'concreto', 0x55534f);
  tramo(S1, S2, 4.55, 4.1, 'concreto', GRIS);
  tramo(S2, S3, 4.55, 4.1, 'concreto', GRIS);
  tramo(S3, S4, 4.05, 3.7, 'ladrillo', 0xa99a78);
  // left wing
  caja(0.16, 2.9, 0, 4.5, 5.7, 23.1, 'concreto', 0x4a4948);
  techo(0.3, 2.8, 5.9, 23.0, 4.52, 'metal', TEJA);
  caja(0.11, 0.3, 0, H1, 3.45, 23.1, 'concreto', NEGRO);
  caja(0.11, 0.36, H1, H1 + 0.08, 3.45, 23.1, 'concreto', REMATE);
  // back wing with a single-pitch roof
  prisma([[0.11, 23.05], [27.42, 23.05], [27.42, 28.22], [0.11, 27.85]], [4.5, 4.5, 5.1, 5.1], 'concreto', 0x858279, 'metal', TEJA);
  for (let i = 0; i < 6; i++) {
    const x = 3 + i * 4.2;
    inclinado(x, x + 0.8, 4.55, 23.4, 5.07, 27.7, 'metal', 0xa9adab);
  }
  caja(0.11, 27.42, 4.38, 4.52, 23.0, 23.12, 'metal', 0x5b5d5f);

  // courtyard openings
  for (let i = 0; i < 5; i++) {
    const x = 4.4 + i * 4.6;
    if (i === 2) {
      caja(x, x + 2.8, 0, 3.0, 23.0, 23.1, 'metal', 0x4f5558);
      for (let k = 1; k < 7; k++) pano('frente', x, x + 2.8, k * 0.42, k * 0.42 + 0.03, 22.99, 'metal', 0x34383a);
    } else ventana('frente', x, x + 2.6, 1.4, 2.7, 23.05, {vidrio: 0x3d474b, marco: 0x55534f, nx: 4, ny: 1});
  }
  for (let i = 0; i < 4; i++) ventana('der', 8 + i * 3.8, 9.9 + i * 3.8, 1.4, 2.6, 2.9, {vidrio: 0x3d474b, marco: 0x55534f, nx: 3, ny: 1});
  for (let i = 0; i < 5; i++) {
    const a = 5 + i * 4.4, b = a + 2;
    cuad([a, 1.4, rear(a) + 0.02], [b, 1.4, rear(b) + 0.02], [b, 2.7, rear(b) + 0.02], [a, 2.7, rear(a) + 0.02], 'vidrio', 0x3d474b);
  }

  // ---------- front skin 1: black mural wall ----------
  obl(0, S1, 0, H1, W, C, 'concreto', NEGRO);
  obl(0, S1, H1, H1 + 0.08, 0.06, C + 0.05, 'concreto', 0x3a3938);
  for (let i = 0; i <= 4; i++) {
    const s = i === 0 ? 0 : i * 2.4 - (i === 4 ? 0.2 : 0.1);
    obl(s, s + 0.2, 0, H1, 0.05, W + 0.02, 'concreto', 0x1f1e22);
  }
  for (let i = 0; i < 4; i++) {
    const o = i * 2.4 + 0.22, v = i % 2;
    const g = v ? 0x8fae3a : 0xa9b53f, a = 0x86bdb6;
    // upper spiky letters
    Q([[o + 0.02, 2.75], [o + 0.95, 2.45], [o + 1.9, 2.7], [o + 0.95, 4.65]], 1, 0x5a3f62);
    Q([[o + 0.1, 2.95], [o + 0.55, 2.6], [o + 0.75, 4.1], [o + 0.25, 4.3]], 2, g);
    Q([[o + 0.6, 3.6], [o + 1.0, 2.6], [o + 1.3, 3.5], [o + 0.9, 4.5]], 3, a);
    Q([[o + 1.15, 2.85], [o + 1.75, 2.65], [o + 1.7, 4.2], [o + 1.25, 4.35]], 2, g);
    Q([[o + 0.05, 3.9], [o + 0.6, 3.75], [o + 1.0, 4.3], [o + 0.3, 4.5]], 4, a);
    Q([[o + 1.3, 3.2], [o + 1.95, 3.45], [o + 1.8, 3.8], [o + 1.35, 3.6]], 4, a);
    Q([[o + 0.2, 3.25], [o + 0.75, 3.1], [o + 1.2, 3.35], [o + 0.6, 3.45]], 5, 0xc9cf62);
    linea([o + 0.6, 2.65], [o + 0.85, 4.2], 0.06, lay(6), 0x17161a);
    linea([o + 1.12, 2.8], [o + 1.28, 4.3], 0.06, lay(6), 0x17161a);
    linea([o + 0.2, 3.7], [o + 0.65, 3.55], 0.05, lay(6), 0x17161a);
    linea([o + 1.35, 3.95], [o + 1.7, 3.85], 0.05, lay(6), 0x17161a);
    // lower lilac letters
    const f = i < 2 ? 0xb3a7ad : 0x9a7f93, t = i < 2 ? 0x6d5478 : 0x3a3340;
    R(o, o + 1.98, 0.15, 2.0, 1, f);
    if (i < 2) Q([[o, 2.0], [o + 1.98, 2.0], [o + 1.7, 2.28], [o + 0.3, 2.28]], 1, 0xc3a653);
    else Q([[o, 2.0], [o + 1.98, 2.0], [o + 1.5, 2.3], [o + 0.6, 2.2]], 1, 0x7c5f7d);
    linea([o + 0.2, 1.75], [o + 0.8, 1.85], 0.1, lay(2), t);
    linea([o + 0.2, 1.7], [o + 0.75, 1.0], 0.1, lay(2), t);
    linea([o + 0.75, 1.0], [o + 0.2, 0.45], 0.1, lay(2), t);
    linea([o + 1.0, 0.4], [o + 1.2, 1.8], 0.1, lay(2), t);
    linea([o + 1.2, 1.8], [o + 1.75, 0.5], 0.1, lay(2), t);
    linea([o + 1.1, 1.1], [o + 1.8, 1.5], 0.08, lay(2), t);
  }
  // small white spray-can figure at the left end
  R(0.3, 0.55, 2.6, 3.3, 6, 0xd9d8d2);
  R(0.35, 0.5, 3.3, 3.75, 6, 0xd9d8d2);
  R(0.34, 0.51, 2.85, 3.0, 7, 0x26252a);

  // ---------- front skin 2: SZC mural wall with the strip window ----------
  const YV0 = 1.8, YV1 = 2.65, V0 = 16.87, V1 = 21.06;
  obl(S1, S2, 0, YV0, W, C, 'concreto', 0x8a8b86);
  obl(S1, S2, YV1, H1, W, C, 'concreto', 0x34332f);
  [[S1, 10.5], [13.0, 13.19], [16.14, V0], [V1, S2]].forEach(r => obl(r[0], r[1], YV0, YV1, W, C, 'concreto', 0x75715f));
  obl(S1, S2, H1, H1 + 0.09, 0.05, C + 0.05, 'concreto', REMATE);
  // bricked-up openings
  obl(10.5, 13.0, YV0, YV1, 0.22, C, 'concreto', 0x858a86);
  obl(13.19, 16.14, YV0, YV1, 0.22, C, 'concreto', 0x8b8a78);
  obl(10.4, 16.25, YV1, YV1 + 0.06, 0.08, W + 0.02, 'concreto', 0x55534b);
  linea([10.8, 1.95], [11.3, 2.45], 0.07, 0.21, 0x5d7686);
  linea([11.3, 2.45], [11.8, 1.95], 0.07, 0.21, 0x5d7686);
  linea([12.0, 2.45], [12.6, 2.0], 0.07, 0.21, 0x5d7686);
  texto('BICIS ELECTRICAS T694', 13.32, 2.12, 0.13, 0.15, 0.025, 0.21, 0x24221f);
  texto('DESDE 999 MIL NUEVAS', 13.38, 1.89, 0.13, 0.14, 0.025, 0.21, 0x6a2c25);
  // strip window: glass set back, metal slats, frames, sill
  cuad(P(V0, YV0, 0.36), P(V1, YV0, 0.36), P(V1, YV1, 0.36), P(V0, YV1, 0.36), 'vidrio', 0x3a3d3f);
  obl(V0, V1, YV1 - 0.06, YV1, 0.16, 0.38, 'metal', 0x5b4a3e);
  obl(V0, V1, YV0, YV0 + 0.06, 0.16, 0.38, 'metal', 0x6b5a4c);
  [V0, 17.36, 18.40, 19.47, 20.42, 20.58, V1 - 0.06].forEach(s => obl(s, s + 0.06, YV0, YV1, 0.16, 0.38, 'metal', 0x6b5548));
  obl(20.48, 20.58, YV0, YV1, 0.18, 0.38, 'concreto', 0x8f8a80);
  obl(V0, 17.36, 2.38, 2.42, 0.2, 0.38, 'metal', 0x6b5548);
  obl(20.64, V1, 2.34, 2.39, 0.2, 0.38, 'metal', 0x6b5548);
  obl(20.66, V1 - 0.07, YV0 + 0.06, 2.05, 0.3, 0.38, 'liso', 0x9aa09c);
  [[17.42, 18.40], [18.46, 19.47], [19.53, 20.42]].forEach(r => {
    const n = 7, w = (r[1] - r[0]) / n;
    for (let i = 0; i < n; i++) {
      const s = r[0] + (i + 0.5) * w;
      obl(s - 0.022, s + 0.022, YV0 + 0.05, YV1 - 0.05, 0.27, 0.37, 'metal', 0x4b4745);
      const y = i % 2 ? 2.12 : 2.36;
      linea([s - w * 0.45, y], [s + w * 0.45, y], 0.035, 0.265, 0x5a5552);
    }
  });
  obl(V0 - 0.1, S2, YV0 - 0.09, YV0, 0.04, C, 'concreto', 0x8d8676);

  // upper mural: olive band and salmon block letters on black
  const SAL = 0xc79a82, SAL2 = 0xb9a596, OL = 0x7f7a45, NG = 0x2b2a2b;
  R(S1 + 0.02, S2 - 0.02, 4.55, 4.86, 1, OL);
  px([[200, 562], [420, 532], [420, 527], [196, 527]], 2, 0x8d8a50);
  px([[196, 640], [222, 600], [245, 560], [205, 560]], 2, OL);
  px([[240, 528], [330, 528], [320, 545], [245, 550]], 3, 0x85908f);
  // letter C
  px([[197, 690], [487, 690], [487, 640], [218, 640]], 3, SAL);
  px([[218, 640], [272, 640], [425, 597], [240, 580]], 3, SAL);
  px([[240, 580], [425, 597], [425, 543], [330, 560]], 3, SAL);
  px([[425, 640], [487, 640], [487, 532], [425, 543]], 3, 0xcb927a);
  px([[365, 555], [428, 542], [428, 594], [370, 604]], 4, SAL2);
  px([[272, 640], [425, 640], [425, 597]], 4, NG);
  px([[362, 625], [385, 628], [390, 592], [376, 598]], 5, 0xb5b3ab);
  px([[250, 672], [278, 675], [276, 658], [254, 657]], 5, 0x8f7362);
  px([[448, 668], [474, 672], [472, 650], [450, 650]], 5, 0x8f7362);
  px([[415, 690], [487, 690], [487, 668], [420, 672]], 4, SAL2);
  // letter Z
  px([[-97, 690], [178, 690], [178, 552], [-97, 552]], 3, SAL);
  px([[142, 718], [178, 718], [178, 690], [142, 690]], 3, SAL);
  px([[-97, 642], [100, 602], [-97, 594]], 4, NG);
  px([[20, 650], [178, 652], [178, 622]], 4, NG);
  px([[80, 645], [130, 628], [140, 632], [95, 655]], 5, 0xb5b3ab);
  // letter S
  px([[-305, 690], [-123, 690], [-123, 552], [-305, 552]], 3, SAL);
  px([[-170, 610], [-123, 610], [-123, 552], [-170, 552]], 4, SAL2);
  px([[-250, 618], [-123, 634], [-123, 604]], 5, NG);
  px([[-305, 664], [-180, 650], [-305, 636]], 4, NG);
  // panel joints
  for (let i = 1; i < 10; i++) R(S1 + i * 1.16, S1 + i * 1.16 + 0.012, YV1 + 0.08, H1 - 0.05, 6, 0x6f5d52);
  R(S1, S2, 3.72, 3.732, 6, 0x6f5d52);

  // lower graffiti
  R(S1 + 0.02, S2 - 0.02, 0.05, 1.68, 1, 0x7d8a8b);
  oval(10.3, 0.95, 0.62, 0.68, 2, 0x5f3b48); oval(10.3, 0.95, 0.55, 0.61, 3, 0xb98790);
  oval(11.6, 0.9, 0.72, 0.72, 2, 0x5f3b48); oval(11.6, 0.9, 0.65, 0.65, 3, 0xb98790);
  linea([11.35, 0.75], [11.8, 1.15], 0.05, lay(4), 0x5f3b48);
  for (let i = 0; i < 4; i++) {
    const o = 12.7 + i * 0.95;
    Q([[o, 0.3], [o + 0.75, 0.25], [o + 0.85, 1.55], [o + 0.1, 1.5]], 2, 0x516d84);
    Q([[o + 0.08, 0.4], [o + 0.66, 0.34], [o + 0.74, 1.45], [o + 0.18, 1.4]], 3, i % 2 ? 0x8fa3ac : 0x7b95a3);
    linea([o + 0.3, 0.7], [o + 0.55, 1.15], 0.09, lay(4), 0xb0a46a);
  }
  const AZ = 0x7fadb8, AZO = 0x33505c;
  oval(17.35, 0.95, 0.62, 0.72, 2, AZO); oval(17.35, 0.95, 0.55, 0.65, 3, AZ);
  Q([[17.2, 0.95], [17.45, 0.95], [17.45, 1.6], [17.2, 1.6]], 4, AZO);
  oval(18.45, 1.15, 0.6, 0.52, 2, AZO); oval(18.45, 1.15, 0.53, 0.45, 3, AZ);
  Q([[17.95, 0.12], [19.05, 0.12], [18.8, 0.85], [18.1, 0.7]], 4, AZ);
  linea([18.3, 1.2], [18.65, 1.2], 0.07, lay(5), AZO);
  const TA = 0xa9a27f, TAO = 0x5d5a48;
  oval(19.75, 1.15, 0.72, 0.5, 2, TAO); oval(19.75, 1.15, 0.65, 0.43, 3, TA);
  R(19.4, 20.1, 0.1, 0.95, 4, TA);
  oval(20.7, 0.95, 0.47, 0.62, 2, TAO); oval(20.7, 0.95, 0.41, 0.55, 3, TA);
  linea([19.65, 0.75], [19.65, 0.4], 0.04, lay(5), 0x3a382e);
  linea([19.65, 0.4], [19.85, 0.4], 0.04, lay(5), 0x3a382e);
  linea([19.85, 0.4], [19.85, 0.75], 0.04, lay(5), 0x3a382e);

  // ---------- front skin 3: raised concrete portal ----------
  obl(S2, S3, 0, HT - 0.12, W, 0.95, 'concreto', 0x99917f);
  obl(S2, S2 + 0.18, 0, HT - 0.12, 0.03, 0.95, 'concreto', 0x807d75);
  obl(S3 - 0.15, S3, 0, HT - 0.12, 0.03, 0.95, 'concreto', 0x807d75);
  obl(S2, S3, HT - 0.12, HT, 0.02, 1.0, 'concreto', 0x5e5c55);
  px([[541, 888], [735, 888], [735, 572], [541, 572]], 1, 0x5c9a95);
  for (let i = 0; i < 6; i++) oval(sx(558 + i * 32), sy(572), 0.2, 0.13, 1, 0x4d93ad);
  // pink lettering with black outline
  R(sx(543), sx(733), sy(700), sy(580), 2, 0x2a2729);
  const gruesa = (l, X, w, c) => F[l].forEach(q => linea(
    [sx(X + q[0] * w / 2), sy(688 - q[1] * 24)], [sx(X + q[2] * w / 2), sy(688 - q[3] * 24)], 0.2, lay(3), c));
  gruesa('S', 553, 30, 0xd59c9a);
  gruesa('E', 604, 28, 0xdca58f);
  gruesa('S', 702, 24, 0xd58f78);
  px([[553, 640], [580, 652], [580, 636], [553, 628]], 4, 0xe4c9c2);
  px([[604, 690], [614, 690], [614, 585], [600, 585]], 4, 0xe4c0b4);
  // cartoon face
  oval(sx(672), sy(630), 0.4, 0.66, 4, 0x1f1d1e);
  oval(sx(672), sy(630), 0.35, 0.6, 5, 0xc4a07a);
  oval(sx(664), sy(606), 0.12, 0.17, 6, 0xe8e4da);
  oval(sx(681), sy(606), 0.1, 0.16, 6, 0xe8e4da);
  oval(sx(666), sy(609), 0.05, 0.08, 7, 0x1b1a1a);
  oval(sx(681), sy(609), 0.05, 0.08, 7, 0x1b1a1a);
  oval(sx(692), sy(622), 0.09, 0.08, 7, 0x1b1a1a);
  px([[648, 592], [700, 596], [688, 578], [660, 578]], 7, 0x6f7f80);
  linea([sx(662), sy(664)], [sx(688), sy(655)], 0.035, lay(7), 0x1b1a1a);
  // orange stepped stripe
  px([[541, 722], [735, 722], [735, 700], [541, 700]], 4, 0x2a2729);
  px([[541, 716], [628, 716], [628, 703], [541, 703]], 5, 0xcf8a68);
  px([[622, 703], [735, 703], [735, 688], [622, 688]], 5, 0xcf8a68);
  // big pale bubble tag
  const BO = 0x4f8796, BL = 0xa9b2a8;
  oval(sx(705), sy(790), 0.36, 0.62, 2, 0x6d6a58); oval(sx(705), sy(790), 0.31, 0.56, 3, 0xb3ad93);
  oval(sx(612), sy(790), 0.84, 0.7, 3, BO); oval(sx(612), sy(790), 0.76, 0.62, 4, BL);
  oval(sx(560), sy(850), 0.25, 0.4, 5, BO); oval(sx(560), sy(850), 0.2, 0.34, 6, BL);
  oval(sx(672), sy(850), 0.33, 0.4, 5, BO); oval(sx(672), sy(850), 0.27, 0.34, 6, BL);
  for (let i = 0; i < 4; i++) linea([sx(588 + i * 17), sy(868)], [sx(588 + i * 17), sy(825)], 0.05, lay(6), BO);
  texto('D', sx(672), sy(775), 0.2, 0.2, 0.04, lay(7), 0x25231f);
  texto('A', sx(680), sy(808), 0.2, 0.2, 0.04, lay(7), 0x25231f);

  // ---------- front skin 4: cream brick wall with two arched openings ----------
  const LAD = 0xc4b58e, AMA = 0xbd9130, r = 0.58, YA = 2.37, YB = 0.35, YT = YA + r;
  const cs = [24.98, 26.60];
  obl(S3, S4, YT, HB, W, C, 'ladrillo', LAD);
  obl(S3, S4, 0, YB, W, C, 'ladrillo', 0x8f7c4c);
  [[S3, cs[0] - r], [cs[0] + r, cs[1] - r], [cs[1] + r, S4]].forEach(q => {
    obl(q[0], q[1], YB, 2.1, W, C, 'ladrillo', AMA);
    obl(q[0], q[1], 2.1, YT, W, C, 'ladrillo', LAD);
  });
  obl(S3, S4, HB, HB + 0.09, 0.05, C + 0.1, 'concreto', 0x5a5750);
  // faded grey paint patch and tags
  R(24.85, 26.9, 3.3, 4.05, 1, 0xa3a7a4, 'ladrillo');
  linea([25.0, 3.9], [25.3, 3.98], 0.03, lay(2), 0x3b3a3a);
  linea([25.6, 3.45], [25.75, 3.6], 0.04, lay(2), 0x3b3a3a);
  R(25.68, 25.9, 2.62, 2.74, 1, 0x4f6d70);
  R(25.68, 25.9, 2.25, 2.36, 1, 0xd8d5c8);
  cs.forEach((c, k) => {
    const N = 12;
    for (let i = 0; i < N; i++) {
      const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
      const s0 = c + r * Math.cos(a), y0 = YA + r * Math.sin(a), s1 = c + r * Math.cos(b), y1 = YA + r * Math.sin(b);
      cuad(P(s1, y1, W), P(s0, y0, W), P(s0, YT, W), P(s1, YT, W), 'ladrillo', LAD);
      cuad(P(s0, y0, W), P(s1, y1, W), P(s1, y1, C), P(s0, y0, C), 'ladrillo', 0x8e8264);
      // radial brick ring, individual voussoirs
      const g = 0.02, R1 = 0.77;
      Q([[c + r * Math.cos(a + g), YA + r * Math.sin(a + g)], [c + R1 * Math.cos(a + g), YA + R1 * Math.sin(a + g)],
         [c + R1 * Math.cos(b - g), YA + R1 * Math.sin(b - g)], [c + r * Math.cos(b - g), YA + r * Math.sin(b - g)]],
        3, i % 2 ? 0xb9ab88 : 0xcdbf9b, 'ladrillo');
    }
    cuad(P(c - r, YB, 0.36), P(c + r, YB, 0.36), P(c + r, YT, 0.36), P(c - r, YT, 0.36), 'vidrio', 0x33363a);
    if (k === 1) obl(c - r, c + r, 1.5, 2.15, 0.33, 0.38, 'ladrillo', 0x7d4c36);
    // wrought-iron grille
    for (let i = 1; i < 10; i++) {
      const u = -r + 2 * r * i / 10;
      obl(c + u - 0.011, c + u + 0.011, YB, YA + Math.sqrt(r * r - u * u), 0.23, 0.26, 'metal', 0x252629);
    }
    [YB, 0.95, 1.55, 2.05, YA].forEach(y => obl(c - r, c + r, y, y + 0.035, 0.22, 0.27, 'metal', 0x252629));
    // white tag sprayed over the grille
    const t = [[-0.42, 2.15], [-0.25, 2.6], [-0.1, 2.2], [0.08, 2.7], [0.2, 2.2], [0.42, 2.5]];
    for (let i = 0; i < 5; i++) linea([c + t[i][0], t[i][1]], [c + t[i + 1][0], t[i + 1][1]], 0.035, 0.215, 0xc3c5c4);
    if (k === 0) for (let i = 0; i < 5; i++) linea([c + t[i][0], t[i][1] - 0.45], [c + t[i + 1][0], 4.3 - t[i + 1][1] - 0.1], 0.03, 0.215, 0xc3c5c4);
    if (k === 0) { // lower bubble tag
      cuad(P(c - 0.3, 0.45, 0.21), P(c + 0.35, 0.45, 0.21), P(c + 0.3, 1.45, 0.21), P(c - 0.25, 1.45, 0.21), 'liso', 0x6c7d86);
      linea([c - 0.15, 0.7], [c + 0.2, 1.2], 0.08, 0.2, 0x2b3036);
    }
  });

  // ---------- security fence above the brick wall ----------
  obl(S3 + 0.01, S3 + 0.07, HB - 0.2, 6.05, 0.2, 0.26, 'metal', 0x2c2c2e);
  obl(S4 - 0.08, S4 - 0.03, HB - 0.2, 5.6, 0.2, 0.25, 'metal', 0x4a4a4a);
  const f0 = S3 + 0.04, f1 = S4 - 0.05;
  for (let i = 0; i <= 6; i++) linea([f0, 4.45 + i * 0.12], [f1, 4.45 + i * 0.18], 0.012, 0.23, 0x6e7072);
  for (let i = 1; i < 18; i++) {
    const t = i / 18, s = f0 + (f1 - f0) * t;
    linea([s, HB + 0.05], [s, 5.17 + 0.36 * t], 0.01, 0.23, 0x6e7072);
  }
  linea([f0, 5.5], [(f0 + f1) / 2, 5.25], 0.014, 0.23, 0x55575a);
  linea([(f0 + f1) / 2, 5.25], [f1, 5.55], 0.014, 0.23, 0x55575a);

  // sloping mesh over the left corner of the black wall
  obl(0.12, 0.19, H1, 5.8, 0.22, 0.29, 'metal', 0x2c2c2e);
  for (let i = 0; i < 4; i++) linea([0.15, 5.75 - i * 0.2], [4.2, H1 + 0.08], 0.012, 0.25, 0x6e7072);
  for (let i = 1; i < 12; i++) {
    const s = 0.15 + i * 0.33;
    linea([s, H1 + 0.05], [s, 5.75 - (5.75 - H1 - 0.08) * (s - 0.15) / 4.05], 0.01, 0.25, 0x6e7072);
  }
  // posts and barbed wire along the left side
  for (let i = 0; i < 7; i++) caja(0.18, 0.23, H1, 5.75, 3.6 + i * 3.2, 3.65 + i * 3.2, 'metal', 0x3a3a3c);
  for (let i = 0; i < 4; i++) caja(0.198, 0.212, 5.1 + i * 0.18, 5.114 + i * 0.18, 3.6, 22.85, 'metal', 0x6e7072);
  // slanted rod on the portal and the wall joint
  linea([S2 + 0.5, HT - 0.02], [S2 + 0.95, 5.75], 0.035, 0.4, 0x3a3835);
  linea([S1 - 0.15, H1], [S1 - 0.5, 5.6], 0.035, 0.25, 0x3a3835);
}
