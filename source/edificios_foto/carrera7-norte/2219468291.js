export const medidas = { ancho: 7.9, fondo: 19.0, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa3a8b0, GRIS_OSC = 0x7c828a, BLANCO = 0xdcdbd6, JUNTA = 0x747a82;
  const ALU = 0xaeb3b6, VID = 0x39454a, CROMO = 0xc9ccce, ROJO = 0xc3172b;
  const TOP = 8.2, YF = 5.6, YR = 7.75, W = 6.2;

  // Oblique facade frame: s along the facade, h inward from the lot line
  const F = (s, h, y) => [0.9 + s * 0.9953 + h * 0.0963, y, 0.6 - s * 0.0963 + h * 0.9954];

  // Extruded quadrilateral (points [s, y]) between depths h0 (front) and h1
  const ext = (q, h0, h1, mat, col, back) => {
    const a = q.map(p => F(p[0], h0, p[1]));
    const b = q.map(p => F(p[0], h1, p[1]));
    cuad(a[0], a[1], a[2], a[3], mat, col);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(a[i], a[j], b[j], b[i], mat, col);
    }
    if (back) cuad(b[0], b[1], b[2], b[3], mat, col);
  };
  const obox = (s0, s1, y0, y1, h0, h1, mat, col, back) =>
    ext([[s0, y0], [s1, y0], [s1, y1], [s0, y1]], h0, h1, mat, col, back);

  // ---------- Main body ----------
  const pa = F(0.05, 0.5, 0), pb = F(6.15, 0.5, 0);
  const A = [pa[0], pa[2]], B = [pb[0], pb[2]], C = [7.82, 18.9], D = [0.06, 18.9];
  const mix = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
  const muro = (P, Q, y0, y1, mat, col) =>
    cuad([P[0], y0, P[1]], [Q[0], y0, Q[1]], [Q[0], y1, Q[1]], [P[0], y1, P[1]], mat, col);

  // Left side: white wall, grey cladding returning around the corner
  const L1 = mix(A, D, 0.24), R1 = mix(B, C, 0.24);
  muro(A, L1, 0, YF, 'liso', BLANCO);
  muro(A, L1, YF, TOP, 'metal', GRIS);
  muro(L1, D, 0, TOP, 'liso', BLANCO);
  // Right side
  muro(B, R1, 0, YF, 'liso', BLANCO);
  muro(B, R1, YF, TOP, 'metal', GRIS);
  muro(R1, C, 0, TOP, 'concreto', 0xb9b7b0);
  // Back, and the wall behind the fascia
  muro(D, C, 0, TOP, 'concreto', 0xb9b7b0);
  muro(A, B, YF, TOP, 'liso', GRIS_OSC);

  // Roof slab and parapet
  cuad([A[0], YR, A[1]], [B[0], YR, B[1]], [C[0], YR, C[1]], [D[0], YR, D[1]], 'concreto', 0x85868a);
  const Ai = [A[0] + 0.18, A[1] + 0.18], Bi = [B[0] - 0.18, B[1] + 0.18];
  const Ci = [C[0] - 0.18, C[1] - 0.18], Di = [D[0] + 0.18, D[1] - 0.18];
  [[A, B, Bi, Ai], [B, C, Ci, Bi], [C, D, Di, Ci], [D, A, Ai, Di]].forEach(k => {
    cuad([k[0][0], TOP, k[0][1]], [k[1][0], TOP, k[1][1]],
         [k[2][0], TOP, k[2][1]], [k[3][0], TOP, k[3][1]], 'metal', GRIS_OSC);
    muro(k[3], k[2], YR, TOP, 'liso', 0x9a9c9f);
  });

  // ---------- Grey metal fascia ----------
  const HF = 0.14;
  obox(0, W, YF, TOP, HF, 0.5, 'metal', GRIS, true);
  // panel joints
  [2.05, 4.12].forEach(s => obox(s - 0.01, s + 0.01, YF, TOP, HF - 0.006, HF, 'liso', JUNTA));
  obox(0, W, 7.53, 7.55, HF - 0.006, HF, 'liso', JUNTA);
  obox(0, W, TOP - 0.06, TOP, HF - 0.025, HF, 'metal', GRIS_OSC);
  obox(0, W, YF, YF + 0.06, HF - 0.02, HF, 'metal', GRIS_OSC);

  // ---------- Four interlocking rings ----------
  const N = 32, RO = 0.63, RM = 0.565, RI = 0.49, CY = 6.68, PASO = 0.94;
  for (let r = 0; r < 4; r++) {
    const cs = 0.93 + r * PASO;
    const hf = 0.02 + (r % 2) * 0.012;
    const P = (rad, k, h) => {
      const t = (k / N) * Math.PI * 2;
      return F(cs + rad * Math.cos(t), h, CY + rad * Math.sin(t));
    };
    for (let k = 0; k < N; k++) {
      cuad(P(RO, k, hf + 0.03), P(RO, k + 1, hf + 0.03), P(RM, k + 1, hf), P(RM, k, hf), 'metal', CROMO);
      cuad(P(RM, k, hf), P(RM, k + 1, hf), P(RI, k + 1, hf + 0.03), P(RI, k, hf + 0.03), 'metal', 0x9b9fa2);
      cuad(P(RO, k, hf + 0.03), P(RO, k + 1, hf + 0.03), P(RO, k + 1, HF), P(RO, k, HF), 'metal', 0x74787b);
      cuad(P(RI, k, hf + 0.03), P(RI, k + 1, hf + 0.03), P(RI, k + 1, HF), P(RI, k, HF), 'metal', 0x63676a);
    }
  }

  // ---------- Red "Audi" lettering, in relief ----------
  const y0 = 6.38, yt = 6.98, yx = 6.82, g = 0.105;
  const letra = q => ext(q, 0.05, HF, 'liso', ROJO);
  const barra = (s0, s1, a, b) => letra([[s0, a], [s1, a], [s1, b], [s0, b]]);
  // A
  letra([[4.55, y0], [4.67, y0], [4.87, yt], [4.75, yt]]);
  letra([[4.95, y0], [5.07, y0], [4.87, yt], [4.75, yt]]);
  barra(4.67, 4.95, y0 + 0.13, y0 + 0.22);
  // u
  barra(5.14, 5.14 + g, y0 + 0.05, yx);
  barra(5.40, 5.40 + g, y0, yx);
  barra(5.18, 5.42, y0, y0 + 0.09);
  // d
  barra(5.58, 5.58 + g, y0 + 0.05, yx - 0.05);
  barra(5.62, 5.86, y0, y0 + 0.09);
  barra(5.62, 5.86, yx - 0.09, yx);
  barra(5.84, 5.84 + g, y0, yt);
  // i
  barra(6.02, 6.02 + g, y0, yx);
  barra(6.02, 6.02 + g, yx + 0.06, yt);

  // ---------- Double-height glazed showroom ----------
  const HG = 0.5;
  const ejes = [0.3, 1.42, 3.05, 4.68, 6.05];
  const filas = [0.14, 1.5, 2.86, 4.22, YF];
  const tonos = [0x46535a, 0x3d494f, 0x344046, 0x2f3a3f];
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      cuad(F(ejes[i], HG, filas[j]), F(ejes[i + 1], HG, filas[j]),
           F(ejes[i + 1], HG, filas[j + 1]), F(ejes[i], HG, filas[j + 1]),
           'vidrio', j === 1 ? VID : tonos[j]);
    }
  }
  // corner piers
  obox(0.05, 0.3, 0, YF, 0.3, 0.6, 'liso', BLANCO);
  obox(6.05, 6.15, 0, YF, 0.36, 0.55, 'metal', ALU);
  // base
  obox(0.3, 6.05, 0, 0.14, 0.36, 0.55, 'concreto', 0x8b8984);
  // vertical mullions
  ejes.forEach((s, i) => {
    if (i < 4) obox(s - (i ? 0.045 : 0), s + 0.045, 0.14, YF, 0.38, 0.53, 'metal', ALU);
  });
  // horizontal transoms
  for (let j = 1; j < 4; j++)
    obox(0.3, 6.05, filas[j] - 0.035, filas[j] + 0.035, 0.41, 0.53, 'metal', ALU);
  obox(0.3, 6.05, YF - 0.08, YF, 0.40, 0.53, 'metal', GRIS_OSC);
  obox(0.3, 6.05, 0.14, 0.21, 0.41, 0.53, 'metal', ALU);

  // ---------- Back facade (inferred) ----------
  rejilla(0.7, 7.2, 4.6, 6.2, 3, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 18.9, { vidrio: VID, marco: 0x8d9295, nx: 2, saliente: 0.05 });
  }, { margenX: 0.25, margenY: 0.1 });
  pano('fondo', 0.9, 3.9, 0, 3.0, 18.93, 'metal', 0x82878b);
  for (let k = 1; k < 7; k++)
    pano('fondo', 0.9, 3.9, k * 0.43 - 0.015, k * 0.43 + 0.015, 18.94, 'liso', 0x5d6266);
  pano('fondo', 5.2, 6.2, 0, 2.2, 18.93, 'metal', 0x5f666b);

  // ---------- Rooftop equipment (inferred) ----------
  caja(2.4, 4.0, YR, 8.6, 12.6, 13.8, 'metal', 0xa9acad);
  caja(4.6, 5.8, YR, 8.5, 12.6, 13.8, 'metal', 0x9da1a3);
  caja(2.6, 5.4, YR, 8.0, 6.2, 9.4, 'metal', 0x8b9094);
  techo(2.72, 5.28, 6.32, 9.28, 8.02, 'vidrio', 0x6d7f88);
}
