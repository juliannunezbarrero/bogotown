export const medidas = { ancho: 17.7, fondo: 17.2, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd8d9d6, NEGRO = 0x24272c, AZUL = 0x2a4a9c, AZULS = 0x2348a8, AZULC = 0x4468ae,
        VID = 0x7d878d, CORT = 0xb9bec2, OSC = 0x4a5258, MARCO = 0x2a2623, GRIS = 0x8b8c8a, CREMA = 0xf2f3f1;
  const K = 0.9 / 13.7;
  const F = x => K * (x - 4);                          // oblique main facade line
  const L = z => 0.1 + 0.3 * (17.2 - z) / 13.9;        // left facade line
  const B = x => 17.1 - 0.2 * x / 17.7;                // back line

  // ---------- facade path: left side -> rounded corner -> front ----------
  const P = [];
  for (const z of [17.1, 15.8, 14.4, 13.1, 11.8, 10.5, 9.3, 8.1, 6.9]) P.push([L(z), z, -1, -0.02]);
  const A = [L(5.6), 5.6], C = [0.47, -0.23], D = [6.2, F(6.2)];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10, u = 1 - t;
    const x = u * u * A[0] + 2 * u * t * C[0] + t * t * D[0];
    const z = u * u * A[1] + 2 * u * t * C[1] + t * t * D[1];
    const tx = u * (C[0] - A[0]) + t * (D[0] - C[0]);
    const tz = u * (C[1] - A[1]) + t * (D[1] - C[1]);
    const m = Math.sqrt(tx * tx + tz * tz);
    P.push([x, z, tz / m, -tx / m]);
  }
  for (const x of [7.3, 9.0, 11.3, 12.4, 13.8, 15.4]) P.push([x, F(x), K, -1]);
  const I_TOR = 5, I_A = 9, I_ENT = 17, I_B = 19, I_TF = 20, I_FIN = 25;

  const o = (i, d, y) => [P[i][0] + P[i][2] * d, y, P[i][1] + P[i][3] * d];
  const piel = (i0, i1, y0, y1, d, mat, col, canto) => {
    for (let i = i0; i < i1; i++) {
      cuad(o(i, d, y0), o(i + 1, d, y0), o(i + 1, d, y1), o(i, d, y1), mat, col);
      if (canto) {
        cuad(o(i, d, y1), o(i + 1, d, y1), o(i + 1, -0.1, y1), o(i, -0.1, y1), mat, col);
        cuad(o(i, d, y0), o(i + 1, d, y0), o(i + 1, -0.1, y0), o(i, -0.1, y0), mat, col);
      }
    }
  };
  const barra = (i, y0, y1, w, d, col) => {
    const p = P[i], tx = -p[3] * w / 2, tz = p[2] * w / 2;
    const e = (s, dd, y) => [p[0] + p[2] * dd + s * tx, y, p[1] + p[3] * dd + s * tz];
    cuad(e(-1, d, y0), e(1, d, y0), e(1, d, y1), e(-1, d, y1), 'metal', col);
    cuad(e(-1, d, y0), e(-1, -0.02, y0), e(-1, -0.02, y1), e(-1, d, y1), 'metal', col);
    cuad(e(1, d, y0), e(1, -0.02, y0), e(1, -0.02, y1), e(1, d, y1), 'metal', col);
  };

  // ---------- helpers on the oblique front and left planes ----------
  const f = (x, y, d) => [x, y, F(x) - d];
  const q = (x0, x1, y0, y1, d, mat, col) =>
    cuad(f(x0, y0, d), f(x1, y0, d), f(x1, y1, d), f(x0, y1, d), mat, col);
  const ob = (x0, x1, y0, y1, d, b, mat, col) => {
    q(x0, x1, y0, y1, d, mat, col);
    cuad(f(x0, y0, d), f(x0, y0, b), f(x0, y1, b), f(x0, y1, d), mat, col);
    cuad(f(x1, y0, d), f(x1, y0, b), f(x1, y1, b), f(x1, y1, d), mat, col);
    cuad(f(x0, y1, d), f(x1, y1, d), f(x1, y1, b), f(x0, y1, b), mat, col);
    cuad(f(x0, y0, d), f(x1, y0, d), f(x1, y0, b), f(x0, y0, b), mat, col);
  };
  const marco = (x0, x1, y0, y1, d, b, w, col) => {
    ob(x0, x1, y0, y0 + w, d, b, 'metal', col);
    ob(x0, x1, y1 - w, y1, d, b, 'metal', col);
    ob(x0, x0 + w, y0 + w, y1 - w, d, b, 'metal', col);
    ob(x1 - w, x1, y0 + w, y1 - w, d, b, 'metal', col);
  };
  const disco = (cx, cy, rx, ry, d, col) => {
    const pt = a => f(cx + rx * Math.cos(a), cy + ry * Math.sin(a), d);
    const s = Math.PI / 6;
    for (let i = 0; i < 6; i++)
      cuad(f(cx, cy, d), pt(2 * i * s), pt((2 * i + 1) * s), pt((2 * i + 2) * s), 'liso', col);
  };
  const forma = (pts, d, col) =>
    cuad(f(pts[0], pts[1], d), f(pts[2], pts[3], d), f(pts[4], pts[5], d), f(pts[6], pts[7], d), 'liso', col);
  const ql = (z0, z1, y0, y1, d, mat, col) =>
    cuad([L(z0) - d, y0, z0], [L(z1) - d, y0, z1], [L(z1) - d, y1, z1], [L(z0) - d, y1, z0], mat, col);

  // ---------- solid cores ----------
  caja(6.5, 17.6, 0, 12.3, 1.4, 16.85, 'concreto', GRIS);
  caja(0.45, 6.5, 0, 12.3, 6.1, 16.95, 'concreto', GRIS);

  // ---------- ground floor walls ----------
  piel(0, I_A, 0, 4.1, 0, 'liso', BLANCO);
  piel(I_ENT, I_FIN, 0, 4.1, 0, 'liso', BLANCO);

  // recessed corner entrance with curved steps
  const O = [5.0, 6.0];
  const s = (i, k, y) => [O[0] + (P[i][0] - O[0]) * k, y, O[1] + (P[i][1] - O[1]) * k];
  const esc = [1, 0.94, 0.88, 0.82, 0.76, 0.42];
  for (let i = I_A; i < I_ENT; i++) {
    for (let n = 0; n < 5; n++) {
      const a = esc[n], b = esc[n + 1], y = 0.17 * (n + 1);
      cuad(s(i, a, y - 0.17), s(i + 1, a, y - 0.17), s(i + 1, a, y), s(i, a, y), 'concreto', 0xb5b0a4);
      cuad(s(i, a, y), s(i + 1, a, y), s(i + 1, b, y), s(i, b, y), 'concreto', 0xc6c1b5);
    }
    cuad(s(i, 0.42, 0.85), s(i + 1, 0.42, 0.85), s(i + 1, 0.42, 3.5), s(i, 0.42, 3.5), 'vidrio', 0x2c343b);
    cuad(s(i, 0.42, 3.5), s(i + 1, 0.42, 3.5), s(i + 1, 0.42, 4.1), s(i, 0.42, 4.1), 'liso', NEGRO);
    cuad(s(i, 1, 4.1), s(i + 1, 1, 4.1), s(i + 1, 0.42, 4.1), s(i, 0.42, 4.1), 'liso', 0xc9cac8);
    const g = s(i, 0.43, 0);
    caja(g[0] - 0.04, g[0] + 0.04, 0.85, 3.5, g[2] - 0.04, g[2] + 0.04, 'metal', MARCO);
  }
  for (const i of [I_A, I_ENT])
    cuad(s(i, 1, 0), s(i, 0.42, 0), s(i, 0.42, 4.1), s(i, 1, 4.1), 'liso', BLANCO);

  // ---------- upper bands and ribbon glazing ----------
  piel(0, I_FIN, 4.1, 5.4, 0.06, 'metal', NEGRO, true);
  piel(0, I_FIN, 5.4, 7.9, 0, 'vidrio', VID);
  piel(0, I_FIN, 7.9, 8.7, 0.06, 'metal', NEGRO, true);
  piel(0, I_FIN, 8.7, 11.4, 0, 'vidrio', VID);
  // curtains behind glass, as lighter panes
  for (const i of [1, 2, 4, 6, 7, 8, 11, 12, 15, 16]) piel(i, i + 1, 5.45, 7.85, 0.015, 'vidrio', CORT);
  for (const i of [0, 1, 3, 5, 6, 7, 8, 17]) piel(i, i + 1, 8.75, 11.35, 0.015, 'vidrio', CORT);
  for (let i = 0; i < I_B; i++) {
    if (i > I_A && (i - I_A) % 2) continue;
    const w = i === I_A ? 0.12 : 0.05;
    barra(i, 5.4, 7.9, w, 0.05, MARCO);
    barra(i, 8.7, 11.4, w, 0.05, MARCO);
  }

  // front, third floor panes
  const p3 = [[6.2, 7.1, OSC], [7.1, 9.0, CORT], [9.0, 9.55, OSC], [9.55, 12.35, CORT], [12.35, 13.8, OSC], [13.8, 15.05, CORT]];
  for (const [a, b, c] of p3) {
    q(a, b, 8.76, 11.34, 0.02, 'vidrio', c);
    ob(a - 0.025, a + 0.025, 8.7, 11.4, 0.05, 0, 'metal', MARCO);
    if (c === CORT) for (let x = a + 0.18; x < b - 0.1; x += 0.22) q(x, x + 0.035, 8.8, 11.3, 0.025, 'liso', 0x9a9fa4);
  }
  marco(6.2, 15.05, 8.7, 11.4, 0.09, 0, 0.07, MARCO);
  ob(15.05, 15.4, 5.4, 11.4, 0.06, -0.1, 'metal', 0x34373b);

  // front, second floor: Cartier graphic + curtained glass
  q(6.2, 11.1, 5.46, 7.84, 0.025, 'liso', 0xcfd3d3);
  aviso('frente', 6.6, 8.1, 6.3, 6.9, F(6.6) - 0.05, 'Cartier', { fondo: 0xcfd3d3, tinta: 0xa8605a });
  forma([8.8, 5.48, 10.1, 5.48, 9.8, 6.0, 9.1, 6.0], 0.03, 0x4f8f78);
  forma([9.7, 5.48, 11.0, 5.48, 10.7, 6.05, 9.95, 6.05], 0.034, 0x2c4a47);
  disco(9.45, 6.65, 0.42, 0.65, 0.036, 0xc6cc86);
  disco(9.4, 6.55, 0.27, 0.48, 0.04, 0x9dbb8c);
  disco(10.3, 6.8, 0.45, 0.72, 0.044, 0x33302f);
  disco(10.22, 6.7, 0.28, 0.5, 0.048, 0x8fae84);
  q(9.12, 9.68, 6.62, 6.78, 0.052, 'liso', 0x2b332c);
  q(9.93, 10.52, 6.78, 6.95, 0.056, 'liso', 0x20241f);
  ob(11.1, 11.45, 5.4, 7.9, 0.06, 0, 'metal', 0x9a9d9e);
  q(11.45, 15.05, 5.46, 7.84, 0.02, 'vidrio', 0x737b80);
  for (let x = 11.7; x < 15; x += 0.3) q(x, x + 0.03, 5.5, 7.8, 0.025, 'liso', 0x8a9094);
  marco(6.2, 15.05, 5.4, 7.9, 0.09, 0, 0.07, MARCO);

  // ---------- dark panelled parapet ----------
  piel(0, I_TOR, 11.4, 13.0, 0.06, 'metal', 0x3a3d42, true);
  piel(I_TF, I_FIN, 11.4, 13.0, 0.06, 'metal', 0x3a3d42, true);
  for (let i = 1; i < I_TOR; i++) barra(i, 11.4, 13.0, 0.03, 0.075, 0x1d1f22);
  for (let x = 8.4; x < 15.3; x += 1.15) q(x, x + 0.03, 11.45, 12.95, 0.07, 'metal', 0x1d1f22);
  ob(7.3, 15.4, 12.95, 13.05, 0.1, -0.1, 'metal', 0x2a2c30);
  cuad(f(15.4, 5.4, 0.06), f(15.4, 5.4, -0.4), f(15.4, 13, -0.4), f(15.4, 13, 0.06), 'metal', NEGRO);

  // ---------- blue corner tower ----------
  const zt = P[I_TOR][1], xt = 7.3;
  piel(I_TOR, I_TF, 11.4, 16.1, 0.04, 'liso', AZUL, true);
  for (const y of [12.6, 13.8, 15.0]) piel(I_TOR, I_TF, y, y + 0.03, 0.048, 'liso', 0x213c84);
  pano('der', F(xt), zt, 12.3, 16.1, xt, 'liso', AZULC);
  pano('fondo', P[I_TOR][0], xt, 12.3, 16.1, zt, 'liso', AZUL);
  const cT = [5, 15.8, 6];
  for (let i = I_TOR; i < I_TF; i++) cuad(cT, o(i, 0, 15.8), o(i + 1, 0, 15.8), cT, 'concreto', GRIS);
  cuad(cT, [xt, 15.8, F(xt)], [xt, 15.8, zt], [P[I_TOR][0], 15.8, zt], 'concreto', GRIS);
  aviso('der', 1.6, 6.6, 14.2, 15.3, xt + 0.05, 'OAKLEY', { fondo: AZULC, tinta: 0xe8eaec });
  // Oakley "O" on the side street
  for (let i = 0; i < 14; i++) {
    const a = i * Math.PI / 7, b = (i + 1) * Math.PI / 7;
    const e = (t, rz, ry) => { const z = 9.3 + rz * Math.cos(t); return [L(z) - 0.08, 15.0 + ry * Math.sin(t), z]; };
    cuad(e(a, 0.85, 0.55), e(b, 0.85, 0.55), e(b, 0.52, 0.27), e(a, 0.52, 0.27), 'liso', CREMA);
  }
  // light canopy on top of the tower
  for (const x of [4.6, 7.0]) for (const z of [1.3, 4.6]) caja(x - 0.05, x + 0.05, 15.8, 17.0, z - 0.05, z + 0.05, 'metal', 0xcfd2d2);
  inclinado(4.2, 7.7, 17.25, 0.7, 16.98, 5.0, 'metal', 0xc9ccc8);
  caja(4.2, 7.7, 16.94, 17.02, 1.26, 1.34, 'metal', 0xdadcda);
  caja(4.2, 7.7, 16.94, 17.02, 4.56, 4.64, 'metal', 0xdadcda);
  for (const x of [4.6, 7.0]) {
    caja(x - 0.04, x + 0.04, 16.94, 17.02, 1.3, 4.6, 'metal', 0xdadcda);
    caja(x - 0.04, x + 0.04, 17.0, 17.2, 1.26, 1.34, 'metal', 0xdadcda);
  }
  pano('der', 1.3, 4.6, 15.8, 16.95, 7.0, 'vidrio', 0xb8c4c6);

  // ---------- blue party section on the right ----------
  q(15.4, 17.7, 6.4, 13.0, 0, 'liso', AZULC);
  ob(15.4, 17.7, 12.95, 13.1, 0.04, -0.15, 'liso', 0x3a5a9e);
  q(15.4, 17.7, 12.3, 12.34, 0.01, 'liso', 0x35559a);
  cuad(f(15.4, 6.4, 0), f(17.7, 6.4, 0), f(17.7, 6.4, -0.4), f(15.4, 6.4, -0.4), 'liso', BLANCO);
  q(15.4, 17.7, 0, 6.4, -0.35, 'concreto', 0xc9c9c5);
  cuad(f(15.4, 0, 0), f(15.4, 0, -0.4), f(15.4, 5.4, -0.4), f(15.4, 5.4, 0), 'liso', BLANCO);
  ob(15.42, 15.54, 5.4, 12.9, 0.07, 0, 'liso', 0xc4c6c6);
  q(15.8, 16.85, 8.95, 10.15, 0.02, 'vidrio', 0x6d7a82);
  marco(15.8, 16.85, 8.95, 10.15, 0.07, 0, 0.07, MARCO);
  ob(15.8, 16.85, 9.2, 9.25, 0.06, 0, 'metal', MARCO);
  q(15.8, 17.0, 5.4, 6.2, -0.32, 'vidrio', 0x59636a);
  marco(15.8, 17.0, 5.4, 6.2, -0.28, -0.35, 0.05, MARCO);
  // portrait poster
  q(16.0, 17.5, 0.35, 3.15, -0.31, 'liso', 0x5b4a3a);
  forma([16.1, 0.37, 17.4, 0.37, 17.15, 1.3, 16.35, 1.3], -0.3, 0x24262a);
  disco(16.75, 1.95, 0.42, 0.68, -0.29, 0xb98a6c);
  forma([16.33, 2.2, 17.17, 2.2, 17.05, 2.72, 16.45, 2.72], -0.28, 0x4a3a2e);
  q(16.4, 17.1, 1.95, 2.12, -0.27, 'liso', 0x1c1c1c);

  // ---------- shop windows / posters on the front ----------
  const vit = (a, b, y0, y1, col) => {
    q(a, b, y0, y1, 0.05, 'vidrio', col);
    marco(a, b, y0, y1, 0.09, -0.02, 0.06, 0x3a3d3d);
  };
  vit(4.95, 7.05, 1.0, 3.9, 0x1d6f86);
  vit(7.25, 11.15, 1.0, 3.95, 0x5d7050);
  vit(11.5, 14.95, 1.0, 3.95, 0x1c4d50);
  // poster 1
  aviso('frente', 5.1, 6.3, 3.35, 3.75, F(5.1) - 0.08, 'OPTICAS ABC', { fondo: 0x1d6f86, tinta: 0xffffff });
  aviso('frente', 5.1, 6.0, 2.1, 2.5, F(5.1) - 0.08, 'AGOSTO', { fondo: 0x1d6f86, tinta: 0xe8d23a });
  disco(6.45, 2.4, 0.4, 0.75, 0.06, 0x8fbf6a);
  q(6.1, 6.85, 2.5, 2.75, 0.07, 'liso', 0x24402c);
  forma([5.9, 1.08, 6.97, 1.08, 6.8, 1.65, 6.15, 1.65], 0.065, 0x4c8f55);
  // poster 2: driver in convertible
  forma([7.35, 1.1, 9.6, 1.1, 9.0, 2.3, 7.4, 2.7], 0.055, 0x27352c);
  forma([7.4, 2.75, 7.6, 2.75, 9.3, 3.85, 9.0, 3.85], 0.06, 0x202a22);
  forma([9.7, 1.9, 11.05, 1.9, 11.05, 3.0, 10.2, 2.9], 0.055, 0x3f6b4a);
  disco(8.7, 2.05, 0.6, 0.6, 0.062, 0x151c18);
  disco(8.7, 2.05, 0.42, 0.42, 0.066, 0x59705a);
  forma([9.15, 1.3, 10.35, 1.3, 10.1, 2.55, 9.4, 2.55], 0.07, 0x4f8c90);
  disco(9.72, 3.05, 0.32, 0.52, 0.074, 0xb99a72);
  forma([9.38, 3.35, 10.08, 3.35, 9.98, 3.75, 9.5, 3.75], 0.078, 0x201c18);
  q(9.44, 10.0, 3.08, 3.24, 0.082, 'liso', 0x141414);
  aviso('frente', 7.4, 8.6, 1.08, 1.32, F(7.4) - 0.09, 'JAGUAR', { fondo: 0x27352c, tinta: 0xe8ece8 });
  // poster 3: woman with round glasses
  disco(13.75, 2.5, 1.0, 1.36, 0.056, 0x15282b);
  disco(13.7, 2.6, 0.62, 0.95, 0.062, 0xb9cdb8);
  forma([12.9, 1.08, 14.85, 1.08, 14.3, 1.75, 13.2, 1.75], 0.066, 0x2c7a74);
  for (const cx of [13.43, 14.0]) { disco(cx, 2.85, 0.25, 0.25, 0.07, 0x1b2224); disco(cx, 2.85, 0.2, 0.2, 0.074, 0x7fb7c4); }
  q(13.5, 13.9, 2.02, 2.12, 0.07, 'liso', 0xa8574f);
  aviso('frente', 11.6, 12.85, 3.55, 3.8, F(11.6) - 0.09, 'VISIÓN TOTAL', { fondo: 0x1c4d50, tinta: 0xe0483c });
  aviso('frente', 11.6, 12.85, 3.28, 3.54, F(11.6) - 0.09, '$89.000', { fondo: 0x1c4d50, tinta: 0xe0483c });
  disco(12.2, 2.75, 0.45, 0.45, 0.075, 0xe9e6dc);
  aviso('frente', 11.85, 12.55, 2.62, 2.9, F(11.85) - 0.13, 'EXAMEN', { fondo: 0xe9e6dc, tinta: 0xcf3a30 });
  aviso('frente', 11.75, 12.7, 1.1, 1.6, F(11.75) - 0.09, '50%', { fondo: 0x1c4d50, tinta: 0xe0483c });
  aviso('frente', 13.4, 14.8, 1.15, 1.45, F(13.4) - 0.09, 'OPTICAS ABC.', { fondo: 0x2c7a74, tinta: 0xffffff });

  // ---------- long blue fascia sign ----------
  ob(4.8, 15.7, 4.1, 5.45, 0.35, -0.05, 'liso', AZULS);
  ob(15.72, 17.65, 4.1, 5.45, 0.33, -0.4, 'liso', AZULS);
  const letra = (x, y, w, h, d, l) => {
    const g = (pts, c) => { const r = []; for (let i = 0; i < 8; i += 2) r.push(x + pts[i] * w, y + pts[i + 1] * h); forma(r, d + (c ? 0.006 : 0), c || 0xffffff); };
    const r = (a, b, c, e, col) => g([a, c, b, c, b, e, a, e], col);
    if (l === 'A') { g([0, 0, 0.28, 0, 0.62, 1, 0.36, 1]); g([0.67, 1, 1, 1, 1, 0, 0.67, 0]); g([0.4, 0.15, 0.67, 0.15, 0.67, 0.4, 0.5, 0.4]); }
    if (l === 'B') { r(0.05, 0.95, 0.54, 1); r(0.05, 1, 0, 0.47); r(0.32, 0.72, 0.73, 0.79, AZULS); r(0.32, 0.75, 0.2, 0.27, AZULS); }
    if (l === 'C') { r(0, 0.36, 0, 1); r(0.36, 0.95, 0.7, 1); r(0.36, 0.95, 0, 0.3); }
  };
  const zo = F(5.1) - 0.37;
  caja(5.1, 9.0, 4.3, 5.27, zo, zo + 0.3, 'liso', AZULS);
  aviso('frente', 5.1, 9.0, 4.3, 5.27, zo - 0.01, 'OPTICAS', { fondo: AZULS, tinta: 0xffffff });
  ['A', 'B', 'C'].forEach((l, i) => letra(9.35 + i * 0.88, 4.34, 0.82, 0.88, 0.36, l));
  q(11.99, 12.19, 4.34, 4.54, 0.36, 'liso', 0xffffff);
  aviso('frente', 12.5, 14.5, 4.78, 5.3, F(12.5) - 0.37, 'VISION', { fondo: AZULS, tinta: 0xffffff });
  aviso('frente', 12.5, 14.5, 4.22, 4.74, F(12.5) - 0.37, 'STORE', { fondo: AZULS, tinta: 0xffffff });
  aviso('frente', 16.1, 17.2, 5.1, 5.38, F(16.1) - 0.35, 'OPTICA', { fondo: AZULS, tinta: 0xffffff });
  ['A', 'B', 'C'].forEach((l, i) => letra(16.05 + i * 0.41, 4.7, 0.38, 0.36, 0.34, l));
  for (let i = 0; i < 4; i++) q(16.05 + i * 0.13, 17.25 - i * 0.13, 4.56 - i * 0.11, 4.62 - i * 0.11, 0.34, 'liso', 0xffffff);

  // ---------- side street ground floor ----------
  ql(14.7, 17.0, 0, 3.6, 0.03, 'metal', 0x27407f);
  ql(7.2, 13.9, 0.9, 3.6, 0.03, 'liso', 0x6fae72);
  ql(7.2, 13.9, 0.82, 0.9, 0.05, 'metal', 0x3a3d3d);
  ql(7.2, 13.9, 3.6, 3.68, 0.05, 'metal', 0x3a3d3d);
  ql(7.4, 13.7, 0.2, 0.55, 0.02, 'liso', 0x50565a);
  ql(9.9, 11.1, 0.92, 2.25, 0.04, 'liso', 0x1f2a30);
  ql(11.0, 12.0, 0.92, 2.1, 0.045, 'liso', 0x26343a);
  ql(10.25, 10.75, 2.25, 3.05, 0.05, 'liso', 0xc09a78);
  ql(11.2, 11.7, 2.1, 2.9, 0.05, 'liso', 0xd2b27c);
  ql(10.25, 10.75, 2.65, 2.8, 0.055, 'liso', 0x15181a);
  ql(11.2, 11.7, 2.5, 2.65, 0.055, 'liso', 0x15181a);
  aviso('izq', 11.9, 13.7, 3.15, 3.5, L(13.7) - 0.05, 'OPTICAS ABC.', { fondo: 0x6fae72, tinta: 0xffffff });
  aviso('izq', 7.4, 9.4, 1.0, 1.4, L(9.4) - 0.06, 'LACOSTE', { fondo: 0x6fae72, tinta: 0xffffff });

  // ---------- access ramp with railing ----------
  const X0 = 4.9, X1 = 17.3, R = x => 0.85 - 0.75 * (x - X0) / (X1 - X0);
  const tira = (d, a, b, mat, col) =>
    cuad(f(X0, R(X0) + a, d), f(X1, R(X1) + a, d), f(X1, R(X1) + b, d), f(X0, R(X0) + b, d), mat, col);
  cuad(f(X0, R(X0), 1.25), f(X1, R(X1), 1.25), f(X1, R(X1), -0.35), f(X0, R(X0), -0.35), 'concreto', 0xb9b8b2);
  tira(1.25, -0.22, 0, 'concreto', 0xcfcfca);
  cuad(f(X0, 0, 1.1), f(X1, 0, 1.1), f(X1, R(X1), 1.1), f(X0, R(X0), 1.1), 'concreto', 0x4b4c4b);
  cuad(f(X0, 0, 1.25), f(X0, 0, 0), f(X0, R(X0), 0), f(X0, R(X0), 1.25), 'concreto', 0xb5b0a4);
  for (const h of [0.25, 0.45, 0.65, 0.92]) tira(1.2, h, h + 0.04, 'metal', 0x26282a);
  for (let i = 0; i <= 10; i++) {
    const x = X0 + 0.05 + i * 1.22;
    ob(x, x + 0.05, R(x) - 0.1, R(x) + 0.96, 1.22, 1.17, 'metal', 0x26282a);
  }
  for (const x of [6.0, 9.1, 12.2, 15.3]) {
    disco(x, R(x) + 0.6, 0.27, 0.27, 1.225, 0xe9c63a);
    q(x - 0.16, x + 0.16, R(x) + 0.53, R(x) + 0.69, 1.23, 'liso', 0xc23a2c);
  }

  // ---------- right party wall, back, roof ----------
  pano('der', 0.9, 16.9, 0, 13.0, 17.7, 'concreto', 0x9a9b98);
  cuad([P[0][0], 0, 17.1], [17.7, 0, 16.9], [17.7, 13, 16.9], [P[0][0], 13, 17.1], 'concreto', 0xa9aaa6);
  for (const y of [1.6, 5.7, 9.0])
    for (let i = 0; i < 4; i++) {
      const a = 1.6 + i * 4.1;
      ventana('fondo', a, a + 2.2, y, y + 1.6, B(a), { vidrio: 0x66727a, marco: MARCO, nx: 2 });
    }
  const yr = 12.33;
  cuad([xt, yr, F(xt)], [17.7, yr, 0.9], [17.7, yr, 16.9], [xt, yr, B(xt)], 'concreto', 0x85868a);
  cuad([L(zt), yr, zt], [xt, yr, zt], [xt, yr, B(xt)], [L(17.1), yr, 17.1], 'concreto', 0x85868a);
  caja(10.5, 13.0, 12.3, 13.6, 11.5, 14.0, 'concreto', 0x9c9d9a);
}
