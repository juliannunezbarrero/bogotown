export const medidas = { ancho: 7.8, fondo: 16.7, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The facade is oblique: s = distance along it, d = depth perpendicular to it
  const ux = 0.7877, uz = 0.6160;
  const P = (s, y, d) => [ux * s - uz * d, y, uz * s + ux * d];
  const sMin = d => 0.782 * d + 0.03;          // left party line (x ~ 0)
  const dMax = s => (s - 0.03) / 0.782;
  const R = d => 5.76 + 0.07 * d;              // roof height

  const LAD = 0x9c5c42, LAD2 = 0x7d4a38, BLANCO = 0xd9d5cb, GRIS = 0x7b766d;
  const MARCO = 0x35322f, OSC = 0x1d2023, TEJA = 0x6d6a64;
  const S1 = 9.8, D0 = 0.3, DR = 1.35;

  // oblique box, clipped against the left party line
  function pr(s0, s1, y0, y1, d0, d1, m, c){
    const a = Math.max(s0, sMin(d0)), b = Math.max(s0, sMin(d1));
    const q = y => [P(a, y, d0), P(s1, y, d0), P(s1, y, d1), P(b, y, d1)];
    const l = q(y0), t = q(y1);
    for (let i = 0; i < 4; i++){
      const j = (i + 1) % 4;
      cuad(l[i], l[j], t[j], t[i], m, c);
    }
    cuad(t[0], t[1], t[2], t[3], m, c);
    cuad(l[0], l[3], l[2], l[1], m, c);
  }

  // ---------- party walls ----------
  const dB = dMax(S1);
  cuad(P(sMin(D0), 0, D0), P(S1, 0, dB), P(S1, R(dB) + 0.22, dB), P(sMin(D0), R(D0) + 0.12, D0), 'concreto', 0x8a7d70);
  cuad(P(S1, 0, D0), P(S1, 0, dB), P(S1, R(dB), dB), P(S1, R(D0), D0), 'ladrillo', LAD2);
  // left parapet: inner face and coping
  cuad(P(sMin(D0) + 0.2, R(D0) - 0.1, D0), P(S1, R(dB - 0.25) - 0.1, dB - 0.25),
       P(S1, R(dB) + 0.22, dB - 0.25), P(sMin(D0) + 0.2, R(D0) + 0.12, D0), 'concreto', 0x7d7468);
  cuad(P(sMin(D0), R(D0) + 0.12, D0), P(sMin(D0) + 0.2, R(D0) + 0.12, D0),
       P(S1, R(dB) + 0.22, dB - 0.25), P(S1, R(dB) + 0.22, dB), 'concreto', 0x6b655c);

  // ---------- upper floor: brick with three real openings ----------
  const D1 = 0.55, yB = 3.1, yS = 3.9, yT = 5.12, yE = 5.74;
  const vent = [[1.7, 3.5], [4.35, 6.1], [7.0, 8.85]];
  pr(0, S1, yB, yS, D0, D1, 'ladrillo', LAD);
  pr(0, S1, yT, yE, D0, D1, 'ladrillo', LAD);
  let prev = 0;
  for (const v of vent){
    pr(prev, v[0], yS, yT, D0, D1, 'ladrillo', LAD);
    prev = v[1];
  }
  pr(prev, S1, yS, yT, D0, D1, 'ladrillo', LAD);

  vent.forEach((v, i) => {
    const a = v[0], b = v[1], g = 0.06;
    cuad(P(a, yS, 0.44), P(b, yS, 0.44), P(b, yT, 0.44), P(a, yT, 0.44), 'vidrio', i === 0 ? 0x8b9698 : 0x59666c);
    pr(a, b, yS, yS + g, 0.36, 0.45, 'metal', MARCO);
    pr(a, b, yT - g, yT, 0.36, 0.45, 'metal', MARCO);
    pr(a, a + g, yS + g, yT - g, 0.36, 0.45, 'metal', MARCO);
    pr(b - g, b, yS + g, yT - g, 0.36, 0.45, 'metal', MARCO);
    const m = i === 2 ? a + 0.5 : (a + b) / 2;
    pr(m - 0.025, m + 0.025, yS + g, yT - g, 0.38, 0.45, 'metal', MARCO);
    // projecting sill
    pr(a - 0.07, b + 0.07, yS - 0.09, yS, 0.2, 0.36, 'concreto', 0x4a4540);
  });

  // ---------- white slab band and soffit ----------
  pr(0, S1, 2.84, yB, 0.2, DR + 0.1, 'liso', BLANCO);

  // ---------- recessed ground floor ----------
  pr(0, S1, 0, 2.84, DR, DR + 0.15, 'ladrillo', LAD2);
  pr(0, 1.6, 0, 2.84, D0, DR, 'ladrillo', LAD);
  pr(5.8, 6.15, 0, 2.84, D0, DR, 'ladrillo', LAD2);
  pr(9.42, S1, 0, 2.84, D0, DR, 'ladrillo', LAD2);

  // menu board on the left wall
  pr(0.75, 1.3, 1.25, 2.3, 0.26, D0, 'liso', 0xcfc9b4);
  pr(0.82, 1.23, 1.75, 2.22, 0.245, 0.26, 'liso', 0x9a8f6a);

  function hueco(a, b, y0, y1, n, vid, col){
    const g = 0.06;
    cuad(P(a, y0, DR - 0.03), P(b, y0, DR - 0.03), P(b, y1, DR - 0.03), P(a, y1, DR - 0.03), 'vidrio', vid);
    pr(a, b, y1 - g, y1, DR - 0.09, DR, 'metal', col);
    pr(a, b, y0, y0 + g, DR - 0.09, DR, 'metal', col);
    for (let i = 0; i <= n; i++){
      const s = a + (b - a - g) * i / n;
      pr(s, s + g, y0 + g, y1 - g, DR - 0.09, DR, 'metal', col);
    }
  }
  hueco(2.05, 2.95, 0.0, 2.45, 4, 0x2b3032, MARCO);     // barred door
  hueco(3.35, 5.55, 0.0, 2.5, 2, OSC, 0x4a3a2e);        // main entrance
  hueco(6.35, 7.35, 0.0, 2.5, 1, 0x30302f, 0x4a3a2e);   // side door
  hueco(7.55, 9.25, 0.7, 2.5, 8, 0x343b3e, MARCO);      // barred shop window

  // globe lamps under the slab
  for (const s of [1.95, 5.0, 7.7]){
    pr(s - 0.02, s + 0.02, 2.7, 2.85, 0.48, 0.52, 'metal', MARCO);
    pr(s - 0.09, s + 0.09, 2.52, 2.7, 0.41, 0.59, 'liso', 0xf1eee4);
  }

  // low masonry planter of the terrace
  pr(1.6, 6.7, 0, 0.72, 0.05, 0.62, 'concreto', GRIS);
  pr(1.6, 6.7, 0.72, 0.78, 0.03, 0.14, 'concreto', 0x8d877c);
  pr(1.7, 6.6, 0.72, 0.76, 0.14, 0.58, 'liso', 0x3d4a2b);

  // ---------- corrugated roof ----------
  pr(0, S1, 5.62, 5.72, 0.12, D0, 'liso', 0x3a3530);    // eave board
  const N = 56, sA = 0.06, sZ = 9.84, dE = 0.03;
  for (let i = 0; i < N; i++){
    const a = sA + (sZ - sA) * i / N, b = sA + (sZ - sA) * (i + 1) / N;
    const ha = i % 2 ? 0.045 : -0.02, hb = i % 2 ? -0.02 : 0.045;
    const da = Math.max(dE + 0.005, dMax(a) - 0.02), db = Math.max(dE + 0.01, dMax(b) - 0.02);
    const c = i % 2 ? TEJA : 0x625f5a;
    cuad(P(a, R(dE) + ha, dE), P(b, R(dE) + hb, dE), P(b, R(db) + hb, db), P(a, R(da) + ha, da), 'concreto', c);
    // dark edge of the sheets
    cuad(P(a, R(dE) + ha - 0.05, dE), P(b, R(dE) + hb - 0.05, dE), P(b, R(dE) + hb, dE), P(a, R(dE) + ha, dE), 'liso', 0x45423e);
  }

  // ---------- rooftop water tanks ----------
  function tanque(s, d, r, y1){
    const yb = R(d) + 0.18, c = P(s, 0, d), n = 12;
    pr(s - r, s + r, R(d) - 0.2, yb, d - r, d + r, 'concreto', 0x6f6257);
    const v = (i, y, k) => {
      const t = Math.PI * 2 * i / n;
      return [c[0] + Math.cos(t) * k, y, c[2] + Math.sin(t) * k];
    };
    for (let i = 0; i < n; i++){
      cuad(v(i, yb, r * 0.93), v(i + 1, yb, r * 0.93), v(i + 1, y1 - 0.12, r * 0.93), v(i, y1 - 0.12, r * 0.93), 'concreto', 0x77736a);
      cuad(v(i, y1 - 0.12, r), v(i + 1, y1 - 0.12, r), v(i + 1, y1, r), v(i, y1, r), 'concreto', 0x68645c);
      cuad(v(i, y1 - 0.12, r * 0.93), v(i + 1, y1 - 0.12, r * 0.93), v(i + 1, y1 - 0.12, r), v(i, y1 - 0.12, r), 'concreto', 0x68645c);
    }
    for (let k = 0; k < 5; k++){
      cuad(v(0, y1, r), v(2 * k + 1, y1, r), v(2 * k + 2, y1, r), v(2 * k + 3, y1, r), 'concreto', 0x7f7b72);
    }
  }
  tanque(3.3, 2.4, 0.55, 7.2);
  tanque(6.3, 5.4, 0.55, 7.4);
}
