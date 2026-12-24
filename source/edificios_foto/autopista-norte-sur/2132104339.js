export const medidas = { ancho: 25.2, fondo: 12.4, alto: 4.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The street facade follows the oblique edge of the lot, (0,12.4) -> (17,0).
  // s = metres along the facade from its left end, d = metres inward from it.
  const L = Math.sqrt(17 * 17 + 12.4 * 12.4);
  const ux = 17 / L, uz = -12.4 / L, nx = 12.4 / L, nz = 17 / L;
  const P = (s, y, d) => [ux * s + nx * d, y, 12.4 + uz * s + nz * d];

  const q = (s0, s1, y0, y1, d, mat, col) =>
    cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), mat, col);
  const ob = (s0, s1, y0, y1, d0, d1, mat, col) => {
    q(s0, s1, y0, y1, d0, mat, col);
    q(s0, s1, y0, y1, d1, mat, col);
    cuad(P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), mat, col);
    cuad(P(s1, y0, d0), P(s1, y0, d1), P(s1, y1, d1), P(s1, y1, d0), mat, col);
    cuad(P(s0, y1, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y1, d1), mat, col);
    cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), mat, col);
  };
  const elipse = (s, y, rs, ry, d, col) => {
    const n = 14;
    const pt = i => P(s + rs * Math.cos(i * 2 * Math.PI / n), y + ry * Math.sin(i * 2 * Math.PI / n), d);
    for (let i = 0; i < n; i += 2) cuad(P(s, y, d), pt(i), pt(i + 1), pt(i + 2), 'liso', col);
  };
  const trazo = (s0, y0, s1, y1, w, d, col) => {
    const l = Math.sqrt((s1 - s0) * (s1 - s0) + (y1 - y0) * (y1 - y0));
    const a = -(y1 - y0) / l * w / 2, b = (s1 - s0) / l * w / 2;
    cuad(P(s0 - a, y0 - b, d), P(s1 - a, y1 - b, d), P(s1 + a, y1 + b, d), P(s0 + a, y0 + b, d), 'liso', col);
  };

  const BLANCO = 0xd8d8d6, GRIS = 0xb4b5b3, NEGRO = 0x1c1d20, PAPEL = 0xc9b27c;
  const ROJO = 0x8f2a2c, TEAL = 0x35aaa5, MARCO = 0xc9cccd;
  const S0 = 3.6, SV = 13.5, S1 = 20.85, YF = 3.05, YT = 4.6;

  // ---------- Main volume: perimeter walls and roof ----------
  const at = (v, y) => [v[0], y, v[2]];
  const a = P(S0, 0, 0.1), b = P(20.95, 0, 0.1);
  const c = [19.4, 0, 6.05], dd = [22.82, 0, 4.95], e = [25.1, 0, 12.3], f = [4.45, 0, 12.3];
  const muro = (p, r, h0, h1, mat, col) => cuad(at(p, 0), at(r, 0), at(r, h1), at(p, h0), mat, col);
  muro(b, c, 4.3, 4.3, 'concreto', GRIS);
  muro(c, dd, 4.3, 4.3, 'concreto', GRIS);
  muro(dd, e, 4.3, 4.3, 'concreto', GRIS);
  muro(e, f, 4.3, 4.3, 'ladrillo', 0x9a6a52);
  muro(f, a, 4.3, 4.3, 'concreto', GRIS);
  caja(11, 19, 0, 3.9, 6.3, 12.2, 'concreto', 0x8f908d);
  cuad(at(a, 3.95), at(b, 3.95), at(c, 3.95), at(f, 3.95), 'metal', 0x92979a);
  cuad(at(c, 3.95), at(dd, 3.95), at(e, 3.95), at(f, 3.95), 'metal', 0x92979a);
  // roof sheet ribs
  for (let i = 0; i < 9; i++) {
    const x = 10.5 + i * 1.05;
    caja(x, x + 0.06, 3.9, 4.01, 6.4, 12.2, 'metal', 0x7d8285);
  }
  // high windows at the back
  for (let i = 0; i < 5; i++) {
    const x = 7 + i * 3.5;
    ventana('fondo', x, x + 1.6, 2.4, 3.2, 12.3, { vidrio: 0x3c474c, marco: 0x55595b, nx: 2 });
  }

  // ---------- White panelled fascia ----------
  ob(S0, S1, YF, YT, 0.06, 0.45, 'liso', BLANCO);
  ob(S0, S1 + 0.05, YT - 0.05, YT + 0.05, 0.02, 0.5, 'metal', 0xb9bcbd);
  ob(S0, S1, YF - 0.05, YF + 0.05, 0.04, 0.45, 'metal', 0xc3c5c5);
  [3.42, 3.8, 4.18].forEach(y => q(S0, S1, y, y + 0.018, 0.053, 'liso', 0xa9aaa8));
  [7.7, 12.75, 17.1].forEach(s => q(s, s + 0.025, YF + 0.05, YT - 0.05, 0.05, 'liso', 0x989a99));

  // ---------- Three glazed shopfront bays ----------
  ob(S0, SV, 0, 0.45, 0.16, 0.45, 'liso', 0x2a2021);
  // continuous glass backing, wound so that its normal faces the street
  cuad(P(SV, 0.45, 0.33), P(S0, 0.45, 0.33), P(S0, YF, 0.33), P(SV, YF, 0.33), 'vidrio', 0x5b6a6c);
  // street-facing glass: fine 'frente' panes stepped along the oblique facade line
  const NG = 106, dg = (SV - S0) / NG;
  for (let i = 0; i < NG; i++) {
    const g0 = P(S0 + i * dg, 0, 0.28), g1 = P(S0 + (i + 1) * dg, 0, 0.28);
    pano('frente', g0[0], g1[0], 0.45, YF, g0[2], 'vidrio', 0x5b6a6c);
  }
  const bw = (SV - S0) / 3;
  for (let k = 0; k < 3; k++) {
    const s0 = S0 + k * bw + 0.13, s1 = S0 + (k + 1) * bw - 0.09;
    // newspaper covering the lower glass, with a ragged top edge
    const cols = 8, w = (s1 - s0) / cols;
    for (let i = 0; i < cols; i++) {
      const top = 2.32 + ((i * 3 + k * 2) % 5) * 0.035;
      q(s0 + i * w, s0 + (i + 1) * w, 0.5, top, 0.272, 'liso', (i + k) % 2 ? PAPEL : 0xc2a970);
      for (let j = 0; j < 5; j++) {
        const y = 0.58 + j * 0.36, m = (i * 5 + j * 3 + k) % 4;
        const col = [0xa8935f, 0x8d8058, 0xd8c793, 0x6f7560][m];
        q(s0 + i * w + 0.05, s0 + i * w + w * (0.45 + 0.1 * m), y, y + 0.1 + 0.04 * m, 0.264, 'liso', col);
      }
    }
    // slim frame
    ob(s0, s1, 0.45, 0.51, 0.22, 0.3, 'metal', MARCO);
    ob(s0, s1, YF - 0.12, YF - 0.05, 0.22, 0.3, 'metal', MARCO);
    q(s0 + 0.3, s0 + 0.36, 2.48, YF - 0.12, 0.272, 'metal', 0xd5d8d8);
  }
  for (let k = 0; k <= 3; k++) {
    const s = S0 + k * bw;
    ob(k ? s - 0.09 : s, k ? s + 0.09 : s + 0.18, 0, YF, 0.12, 0.42, 'metal', k === 3 ? 0xd5d7d7 : MARCO);
  }

  // Red bubble graffiti on the glass
  const burbujas = (lista) => {
    lista.forEach(g => elipse(g[0], g[1], g[2] + 0.06, g[3] + 0.06, 0.25, 0xe6dcd6));
    lista.forEach(g => elipse(g[0], g[1], g[2], g[3], 0.24, ROJO));
  };
  burbujas([[4.35, 1.35, 0.42, 0.48], [4.95, 1.25, 0.42, 0.5], [5.55, 1.3, 0.42, 0.46], [6.15, 1.2, 0.4, 0.48]]);
  burbujas([[7.1, 1.55, 0.5, 0.4], [7.6, 1.45, 0.45, 0.55], [8.2, 1.2, 0.4, 0.5], [8.7, 1.1, 0.36, 0.46], [9.2, 1.0, 0.4, 0.48], [9.6, 1.05, 0.32, 0.5]]);
  burbujas([[10.6, 1.4, 0.4, 0.42], [10.85, 1.05, 0.42, 0.4], [11.3, 1.3, 0.4, 0.55], [11.8, 1.25, 0.4, 0.58], [12.3, 1.15, 0.42, 0.52]]);
  const CL = 0xe9dfda;
  elipse(7.65, 1.5, 0.1, 0.26, 0.23, CL);
  elipse(8.2, 1.25, 0.07, 0.18, 0.23, CL);
  elipse(9.55, 1.05, 0.07, 0.18, 0.23, CL);
  [[4.65, 1.0, 4.7, 1.6], [5.25, 0.95, 5.25, 1.55], [5.85, 0.95, 5.85, 1.5],
   [7.95, 0.9, 7.9, 1.5], [8.5, 0.8, 8.45, 1.45], [8.65, 1.25, 8.95, 0.95], [8.95, 0.7, 8.9, 1.35],
   [10.5, 1.35, 10.95, 1.3], [11.05, 0.9, 11.1, 1.6], [11.25, 1.45, 11.45, 1.4], [11.55, 0.85, 11.55, 1.6],
   [12.05, 0.85, 12.05, 1.55], [12.2, 1.3, 12.5, 1.3]
  ].forEach(t => trazo(t[0], t[1], t[2], t[3], 0.035, 0.23, CL));

  // Navy graffiti with pink outline on the fascia
  const azul = [[7.4, 3.65, 0.28, 0.36], [7.75, 3.6, 0.3, 0.4], [8.15, 3.72, 0.3, 0.42], [8.55, 3.75, 0.3, 0.4], [8.85, 3.8, 0.23, 0.38]];
  azul.forEach(g => elipse(g[0], g[1], g[2] + 0.04, g[3] + 0.04, 0.045, 0xb0647c));
  azul.forEach(g => elipse(g[0], g[1], g[2], g[3], 0.036, 0x252c4d));
  [[7.35, 3.45, 7.5, 3.9], [7.6, 3.4, 7.85, 3.85], [7.85, 3.85, 7.9, 3.4], [8.1, 3.45, 8.15, 4.0],
   [8.15, 4.0, 8.4, 3.55], [8.55, 3.5, 8.6, 4.05], [8.75, 3.6, 8.95, 4.0]
  ].forEach(t => trazo(t[0], t[1], t[2], t[3], 0.03, 0.028, 0xa86a88));
  trazo(7.02, 3.45, 7.2, 3.8, 0.07, 0.036, 0x252c4d);

  // Black and white graffiti with blue outline
  const negro = [[10.15, 3.8, 0.24, 0.52], [10.5, 3.65, 0.36, 0.38], [10.95, 3.65, 0.36, 0.4], [11.4, 3.65, 0.36, 0.42], [11.85, 3.65, 0.36, 0.38]];
  negro.forEach(g => elipse(g[0], g[1], g[2] + 0.06, g[3] + 0.05, 0.047, 0x30306e));
  negro.forEach(g => elipse(g[0], g[1], g[2] + 0.02, g[3] + 0.01, 0.041, 0xf0f0f0));
  [[10.1, 4.15, 10.3, 3.45], [10.2, 3.6, 10.7, 3.4], [10.45, 4.0, 10.6, 3.5], [10.7, 3.95, 10.95, 3.45],
   [10.75, 3.45, 11.1, 3.95], [11.15, 3.45, 11.2, 3.95], [11.2, 3.9, 11.45, 3.55], [11.45, 3.5, 11.6, 3.95],
   [11.65, 3.85, 12.05, 3.8], [11.7, 3.65, 11.95, 3.6], [11.7, 3.42, 12.1, 3.45]
  ].forEach(t => trazo(t[0], t[1], t[2], t[3], 0.15, 0.034, 0x15161c));
  elipse(9.68, 3.95, 0.14, 0.11, 0.045, 0x30306e);
  elipse(9.68, 3.95, 0.08, 0.06, 0.036, 0xf0f0f0);
  elipse(12.3, 3.85, 0.12, 0.13, 0.045, 0x30306e);
  elipse(12.3, 3.85, 0.07, 0.08, 0.036, 0xf0f0f0);

  // Tags over the gates
  [[14.6, 3.4, 14.8, 3.85], [14.8, 3.85, 14.95, 3.45], [15.0, 3.5, 15.2, 3.8], [15.2, 3.8, 15.4, 3.5]]
    .forEach(t => trazo(t[0], t[1], t[2], t[3], 0.05, 0.04, 0x4d86a8));
  for (let i = 0; i < 7; i++) {
    const s = 16.3 + i * 0.24 + (i > 3 ? 0.5 : 0), h = 0.35 + (i % 3) * 0.12;
    trazo(s, 3.4, s + 0.16, 3.4 + h, 0.045, 0.04, 0x25262a);
    trazo(s + 0.16, 3.4 + h, s + 0.26, 3.45, 0.045, 0.04, 0x25262a);
  }
  trazo(16.2, 3.55, 17.4, 3.65, 0.035, 0.036, 0x25262a);
  trazo(18.0, 3.6, 19.0, 3.75, 0.035, 0.036, 0x25262a);

  // ---------- Two recessed barred gates with teal sheeting ----------
  const G1 = 20.79;
  q(SV, G1, 0, 3.95, 0.8, 'liso', 0x59625f);
  cuad(P(SV, 0, 0.3), P(SV, 0, 0.8), P(SV, 3.95, 0.8), P(SV, 3.95, 0.3), 'liso', 0x777b79);
  cuad(P(SV, YF, 0.4), P(G1, YF, 0.4), P(G1, YF, 0.8), P(SV, YF, 0.8), 'liso', 0xa5a8a6);
  for (let i = 0; i < 5; i++) {
    const s = 14.3 + i * 1.4;
    q(s, s + 0.09, 2.1, YF, 0.78, 'metal', 0xd4d7d6);
  }
  q(SV, G1, 2.62, 2.7, 0.77, 'metal', 0xd4d7d6);
  const xs = [SV + 0.09, 17.15, 20.8];
  for (let k = 0; k < 2; k++) {
    const s0 = xs[k] + 0.2, s1 = xs[k + 1] - 0.12;
    const n = 6, w = (s1 - s0) / n;
    for (let i = 0; i < n; i++)
      q(s0 + i * w, s0 + (i + 1) * w, 0.22, 2.08 + ((i + k) % 3) * 0.05, 0.32, 'liso', i % 2 ? TEAL : 0x41b5af);
    [0.12, 1.15, 2.2, 2.88].forEach(y => ob(s0, s1, y, y + 0.07, 0.2, 0.26, 'metal', NEGRO));
    const m = 25;
    for (let i = 0; i <= m; i++) {
      const s = s0 + (s1 - s0 - 0.03) * i / m;
      q(s, s + 0.03, 0.05, 2.95, 0.19, 'metal', NEGRO);
    }
    const mid = (s0 + s1) / 2;
    ob(mid - 0.05, mid + 0.05, 0, 2.95, 0.17, 0.26, 'metal', NEGRO);
    ob(xs[k], s0, 0, YF, 0.12, 0.36, 'metal', NEGRO);
  }
  ob(20.65, 20.85, 0, YF, 0.12, 0.42, 'metal', NEGRO);
  // blue address plate
  q(SV + 0.1, SV + 0.38, 2.78, 2.93, 0.1, 'liso', 0x2f75a8);
  q(SV + 0.15, SV + 0.33, 2.84, 2.87, 0.093, 'liso', 0xf0f0f0);

  // ---------- Low mural-painted annex on the left corner ----------
  const t0 = [0.2, 0, 12.3], m1 = P(S0, 0, 0.1);
  cuad(at(t0, 0), at(m1, 0), at(m1, 2.9), at(t0, 2.9), 'liso', 0x5b3f8c);
  muro(t0, f, 2.9, 3.35, 'concreto', 0x8c8a86);
  cuad(at(t0, 2.9), at(m1, 2.9),
    [(m1[0] + f[0]) / 2, 3.125, (m1[2] + f[2]) / 2], at(f, 3.35), 'metal', 0xa3a8a8);
  ob(0.35, S0, 2.8, 2.92, 0.04, 0.12, 'metal', 0x8d9292);
  ob(0.35, S0, 0, 0.14, 0.05, 0.12, 'liso', 0x4a4650);
  // mural shapes
  elipse(0.95, 1.6, 0.48, 0.85, 0.09, 0x2f8f9c);
  elipse(0.95, 1.75, 0.3, 0.5, 0.08, 0xc9598c);
  elipse(0.98, 0.75, 0.22, 0.45, 0.075, 0xc58a4a);
  elipse(2.0, 1.4, 0.45, 1.0, 0.09, 0x3b63ad);
  elipse(1.95, 1.9, 0.25, 0.3, 0.08, 0xe08a3c);
  elipse(2.1, 1.0, 0.24, 0.35, 0.08, 0x8a63bd);
  elipse(2.98, 1.5, 0.46, 0.95, 0.09, 0xd9622f);
  elipse(2.98, 1.6, 0.28, 0.6, 0.08, 0xeba043);
  elipse(3.0, 1.65, 0.12, 0.28, 0.07, 0xa9333a);
  [[0.6, 1.0, 0.85, 2.3], [1.1, 1.2, 1.3, 2.2], [1.7, 0.6, 1.85, 1.6], [2.2, 1.5, 2.35, 2.3], [2.7, 0.8, 2.8, 2.0], [3.15, 0.9, 3.3, 2.1]]
    .forEach(t => trazo(t[0], t[1], t[2], t[3], 0.05, 0.065, 0x2a2147));
}
