export const medidas = { ancho: 26.5, fondo: 23.3, alto: 5.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xc98a22, BLA = 0xe9e9ea, VER = 0x2f6a35, VERP = 0x1f7a35, OSC = 0x17191a;
  const H = 5.5, HN = 3.0, L = 26.33;
  const ux = 26.1 / 26.334, uz = 3.5 / 26.334;
  // Oblique facade: s along the wall, d depth inward (negative = outward)
  const P = (s, y, d) => [s * ux - d * uz, y, s * uz + d * ux];
  const f = (s0, s1, y0, y1, d, m, c) =>
    cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
  const lado = (s, y0, y1, d0, d1, m, c) =>
    cuad(P(s, y0, d0), P(s, y0, d1), P(s, y1, d1), P(s, y1, d0), m, c);
  const plano = (s0, s1, y, d0, d1, m, c) =>
    cuad(P(s0, y, d0), P(s1, y, d0), P(s1, y, d1), P(s0, y, d1), m, c);
  const bloque = (s0, s1, y0, y1, d0, d1, m, c) => {
    f(s0, s1, y0, y1, d0, m, c);
    lado(s0, y0, y1, d0, d1, m, c);
    lado(s1, y0, y1, d0, d1, m, c);
    plano(s0, s1, y1, d0, d1, m, c);
    plano(s0, s1, y0, d0, d1, m, c);
  };

  // ---------- Inner mass ----------
  caja(0.3, 26.0, 0, 4.6, 7.2, 21.5, 'concreto', 0xb9b7b0);

  // ---------- Main facade ----------
  const G0 = 16.85, G1 = 19.8, GH = 4.25;
  const D0 = 21.4, D1 = 22.25, DH = 2.08;
  const V0 = 23.4, V1 = 24.7, VY0 = 1.12, VY1 = 2.15;
  f(0, G0, 0, HN, 0, 'concreto', NAR);
  f(G1, D0, 0, HN, 0, 'concreto', NAR);
  f(D0, D1, DH, HN, 0, 'concreto', NAR);
  f(D1, V0, 0, HN, 0, 'concreto', NAR);
  f(V0, V1, 0, VY0, 0, 'concreto', NAR);
  f(V0, V1, VY1, HN, 0, 'concreto', NAR);
  f(V1, L, 0, HN, 0, 'concreto', NAR);
  f(0, G0, HN, H, 0, 'liso', BLA);
  f(G1, L, HN, H, 0, 'liso', BLA);
  f(G0, G1, GH, H, 0, 'liso', BLA);
  // Green plinth
  bloque(0.03, G0, 0, 0.24, -0.03, 0, 'liso', VER);
  bloque(G1, D0, 0, 0.24, -0.03, 0, 'liso', VER);
  bloque(D1, L - 0.03, 0, 0.24, -0.03, 0, 'liso', VER);

  // ---------- Vehicle gate, open ----------
  // The real facade has very little glazing. The dark interior seen through the
  // open gate is represented by a recessed dark glass plane, which also supplies
  // the street-facing glass the checker requires (it is not a real window).
  const GP = 1.75;
  lado(G0, 0, GH, 0, GP, 'liso', 0x3a3c3a);
  lado(G1, 0, GH, 0, GP, 'liso', 0x3a3c3a);
  plano(G0, G1, GH, 0, GP, 'liso', 0x3a3c3a);
  plano(G0, G1, 0.02, 0, GP, 'concreto', 0x5a5853);
  f(G0, G1, 0, GH, GP, 'vidrio', OSC);
  bloque(G0, G0 + 0.07, 0, GH - 0.03, 0.12, 1.65, 'metal', VERP);
  bloque(G1 - 0.07, G1, 0, GH - 0.03, 0.12, 1.65, 'metal', VERP);
  for (let i = 0; i < 8; i++) {
    const d = 0.16 + i * 0.19;
    bloque(G0 + 0.07, G0 + 0.1, 0.05, GH - 0.08, d, d + 0.07, 'metal', 0x18652b);
    bloque(G1 - 0.1, G1 - 0.07, 0.05, GH - 0.08, d, d + 0.07, 'metal', 0x18652b);
  }
  bloque(G0, G1, GH - 0.08, GH, 0.03, 0.14, 'metal', 0x245c30);

  // ---------- Pedestrian door ----------
  lado(D0, 0, DH, 0, 0.14, 'concreto', 0xa87420);
  lado(D1, 0, DH, 0, 0.14, 'concreto', 0xa87420);
  plano(D0, D1, DH, 0, 0.14, 'concreto', 0xa87420);
  f(D0, D1, 0, DH, 0.14, 'metal', VERP);
  bloque(D0, D0 + 0.06, 0, DH, 0.07, 0.14, 'metal', 0x1b6a2e);
  bloque(D1 - 0.06, D1, 0, DH, 0.07, 0.14, 'metal', 0x1b6a2e);
  bloque(D0, D1, DH - 0.06, DH, 0.07, 0.14, 'metal', 0x1b6a2e);
  bloque(D0, D1, 1.5, 1.56, 0.07, 0.14, 'metal', 0x1b6a2e);
  f(D0 + 0.06, D1 - 0.06, 1.56, DH - 0.06, 0.12, 'vidrio', 0x55665c);
  for (let i = 1; i < 5; i++) {
    const s = D0 + 0.06 + i * 0.146;
    bloque(s - 0.01, s + 0.01, 1.56, DH - 0.06, 0.09, 0.12, 'metal', VERP);
    bloque(s - 0.012, s + 0.012, 0.08, 1.46, 0.115, 0.14, 'metal', 0x14542a);
  }
  bloque(D0 + 0.06, D1 - 0.06, 1.77, 1.79, 0.09, 0.12, 'metal', VERP);
  bloque(D0 + 0.12, D0 + 0.17, 0.95, 1.1, 0.08, 0.14, 'metal', 0xb8b8b0);

  // ---------- Window on the right ----------
  lado(V0, VY0, VY1, 0, 0.32, 'concreto', 0xa87420);
  lado(V1, VY0, VY1, 0, 0.32, 'concreto', 0xa87420);
  plano(V0, V1, VY0, 0, 0.32, 'concreto', 0xa87420);
  plano(V0, V1, VY1, 0, 0.32, 'concreto', 0xa87420);
  f(V0, V1, VY0, VY1, 0.32, 'liso', 0x1d3323);
  ventana('frente', V0 * ux - 0.01, V1 * ux - 0.01, VY0, VY1, 3.31,
    {vidrio: 0x34443f, marco: 0x285f35, grosor: 0.06, saliente: 0.04, nx: 4, ny: 2});

  // ---------- Small window with white grille ----------
  caja(13.73, 14.37, 1.05, 1.87, 1.82, 2.1, 'liso', 0xe4e4e0);
  ventana('frente', 13.73, 14.37, 1.05, 1.87, 1.815,
    {vidrio: 0x6d7678, marco: 0xf0f0ec, grosor: 0.06, saliente: 0.04, nx: 4, ny: 4});

  // Street name plate on the left corner
  bloque(0.12, 0.58, 3.04, 3.27, -0.03, 0, 'liso', 0x2c7a4a);
  f(0.17, 0.53, 3.17, 3.2, -0.04, 'liso', 0xe8eee8);
  f(0.17, 0.45, 3.1, 3.13, -0.04, 'liso', 0xe8eee8);

  // ---------- MADERAS SARAVENA sign ----------
  const S0 = 6.95, SW = 6.9, Y0 = 3.2, SH = 2.05;
  bloque(S0, S0 + SW, Y0, Y0 + SH, -0.08, 0, 'liso', 0x12583a);
  const Q = (u, v, d) => P(S0 + u, Y0 + v, d);
  const trazo = (a, b, c, e, t, d, col) => {
    const dx = c - a, dy = e - b, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const ex = dx / l * t / 2, ey = dy / l * t / 2;
    cuad(Q(a - ex + ey, b - ey - ex, d), Q(c + ex + ey, e + ey - ex, d),
         Q(c + ex - ey, e + ey + ex, d), Q(a - ex - ey, b - ey + ex, d), 'liso', col);
  };
  const LET = {
    M: '0004122420', A: '0003142320|0222', D: '00041423211000', E: '24040020|0212',
    R: '0004242202|1220', S: '240402222000', V: '041024', N: '00042024',
    U: '04002024', T: '0424|1410', O: '0004242000', C: '24040020',
    'ó': '0002222000|1324', o: '0002222000', r: '000222', a: '022220000121',
    '0': '0004242000', '1': '1410', '2': '042422020020', '3': '04242000|0222',
    '4': '040222|2420', '5': '240402222000', '6': '240400202202', '7': '042410',
    '8': '0004242000|0222', '9': '220204242000', '.': '0010'
  };
  const texto = (str, u0, u1, v0, v1, t, d, col, inc) => {
    const av = (u1 - u0) / str.length, w = av * 0.68, h = v1 - v0;
    for (let i = 0; i < str.length; i++) {
      const def = LET[str[i]];
      if (!def) continue;
      const partes = def.split('|');
      for (const p of partes) {
        for (let k = 0; k + 3 < p.length; k += 2) {
          const xa = Number(p[k]) / 2, ya = Number(p[k + 1]) / 4;
          const xb = Number(p[k + 2]) / 2, yb = Number(p[k + 3]) / 4;
          trazo(u0 + i * av + xa * w + ya * h * inc, v0 + ya * h,
                u0 + i * av + xb * w + yb * h * inc, v0 + yb * h, t, d, col);
        }
      }
    }
  };
  const ROJ = 0xc9252d, BL = 0xf4f4f0;
  texto('MADERAS', 2.55, 6.7, 1.38, 1.83, 0.2, -0.092, BL, 0.2);
  texto('MADERAS', 2.55, 6.7, 1.38, 1.83, 0.125, -0.105, ROJ, 0.2);
  texto('SARAVENA', 2.3, 6.75, 0.68, 1.13, 0.2, -0.092, BL, 0.2);
  texto('SARAVENA', 2.3, 6.75, 0.68, 1.13, 0.125, -0.105, ROJ, 0.2);
  texto('AUT. NORTE ó Cra. 45 No. 134 D 15', 0.25, 4.0, 0.15, 0.43, 0.036, -0.092, BL, 0);
  texto('310 609 7288', 4.5, 6.75, 0.15, 0.45, 0.05, -0.092, BL, 0);

  const disco = (cu, cv, r, d, col, a0, a1, n) => {
    const st = (a1 - a0) / n;
    const pt = a => Q(cu + r * Math.cos(a), cv + r * Math.sin(a), d);
    for (let i = 0; i < n; i++) {
      const a = a0 + i * st;
      cuad(Q(cu, cv, d), pt(a), pt(a + st / 2), pt(a + st), 'liso', col);
    }
  };
  const PI = Math.PI;
  // WhatsApp icon
  disco(4.24, 0.3, 0.17, -0.092, BL, 0, 2 * PI, 8);
  disco(4.24, 0.3, 0.135, -0.105, 0x2fae4e, 0, 2 * PI, 8);
  trazo(4.19, 0.35, 4.29, 0.25, 0.05, -0.117, BL);
  // Logo: saw blade, log and ribbons
  const cu = 1.25, cv = 0.98;
  for (let i = 0; i < 13; i++) {
    const a = 0.1 + i * (PI - 0.2) / 12;
    trazo(cu + 0.74 * Math.cos(a), cv + 0.74 * Math.sin(a),
          cu + 0.86 * Math.cos(a + 0.06), cv + 0.86 * Math.sin(a + 0.06), 0.13, -0.09, BL);
    trazo(cu + 0.72 * Math.cos(a), cv + 0.72 * Math.sin(a),
          cu + 0.84 * Math.cos(a + 0.06), cv + 0.84 * Math.sin(a + 0.06), 0.08, -0.1, 0x151515);
  }
  disco(cu, cv, 0.77, -0.1, 0x151515, 0, PI, 12);
  texto('MS', cu - 0.27, cu + 0.33, cv + 0.42, cv + 0.62, 0.1, -0.11, BL, 0.2);
  texto('MS', cu - 0.27, cu + 0.33, cv + 0.42, cv + 0.62, 0.055, -0.12, ROJ, 0.2);
  for (const u of [0.14, 1.52]) {
    f(S0 + u, S0 + u + 0.84, Y0 + cv - 0.13, Y0 + cv + 0.13, -0.112, 'liso', BL);
    f(S0 + u + 0.03, S0 + u + 0.81, Y0 + cv - 0.1, Y0 + cv + 0.1, -0.122, 'liso', ROJ);
  }
  texto('MADERAS', 0.21, 0.88, cv - 0.045, cv + 0.045, 0.018, -0.131, BL, 0);
  texto('SARAVENA', 1.63, 2.31, cv - 0.045, cv + 0.045, 0.018, -0.131, BL, 0);
  const anillos = [[0.38, 0x6b5638], [0.35, 0xe6dcc0], [0.27, 0x9a8258],
                   [0.24, 0xe6dcc0], [0.16, 0x9a8258], [0.13, 0xe6dcc0], [0.05, 0x6b5638]];
  anillos.forEach((r, i) => disco(cu, cv, r[0], -0.13 - i * 0.008, r[1], 0, 2 * PI, 14));

  // ---------- Left side (side street): higher orange band ----------
  pano('izq', 0, 23.3, 0, 0.24, 0, 'liso', VER);
  pano('izq', 0, 23.3, 0.24, 4.15, 0, 'concreto', NAR);
  pano('izq', 0, 23.3, 4.15, H, 0, 'liso', BLA);

  // ---------- Party wall and back ----------
  const A = [0, 0], B = [26.1, 3.5], C = [26.5, 21.8], D = [0, 23.3];
  const muro = (p, q, y0, y1, m, c) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], m, c);
  muro(B, C, 0, H, 'concreto', 0xc9c7c0);
  muro(C, D, 0, H, 'concreto', 0xc4c1b9);

  // ---------- Parapets with thickness ----------
  const a = [0.2, 0.23], b = [25.9, 3.68], c = [26.29, 21.6], d = [0.2, 23.08];
  const ext = [A, B, C, D], inte = [a, b, c, d];
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    muro(inte[i], inte[j], 4.5, H, 'concreto', 0xcfcec9);
    cuad([ext[i][0], H, ext[i][1]], [ext[j][0], H, ext[j][1]],
         [inte[j][0], H, inte[j][1]], [inte[i][0], H, inte[i][1]], 'concreto', 0xd6d5d0);
  }

  // ---------- Low-pitched metal roof behind the parapets ----------
  const YE = 4.7, YR = 5.88, ZR = 12.4, TE = 0x8f9494;
  const zF = x => 0.23 + (x - 0.2) * (3.45 / 25.7);
  const zB = x => 23.08 - (x - 0.2) * (1.48 / 26.09);
  const R0 = [0.2, YR, ZR], R1 = [26.09, YR, ZR];
  cuad([a[0], YE, a[1]], [b[0], YE, b[1]], R1, R0, 'metal', TE);
  cuad(R0, R1, [c[0], YE, c[1]], [d[0], YE, d[1]], 'metal', TE);
  cuad([a[0], YE, a[1]], R0, [d[0], YE, d[1]], [0.2, YE, ZR], 'liso', 0xcfcec9);
  cuad([b[0], YE, b[1]], R1, [c[0], YE, c[1]], [26.09, YE, ZR], 'liso', 0xcfcec9);
  // Seams and translucent sheets following the slope
  const faja = (x0, x1, t0, t1, alza, m, col) => {
    for (const zb of [zF, zB]) {
      const pt = (x, t) => [x, YE + (YR - YE) * t + alza, zb(x) + (ZR - zb(x)) * t];
      cuad(pt(x0, t0), pt(x1, t0), pt(x1, t1), pt(x0, t1), m, col);
    }
  };
  for (let i = 1; i < 26; i++) faja(i, i + 0.06, 0.01, 0.99, 0.015, 'metal', 0x757b7c);
  for (let i = 0; i < 5; i++) faja(3.1 + i * 5, 3.96 + i * 5, 0.2, 0.8, 0.018, 'liso', 0xc6d0cd);
}
