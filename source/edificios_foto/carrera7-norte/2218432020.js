export const medidas = { ancho: 12.0, fondo: 13.9, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d5d0, VERDE = 0xb3b88c, LADR = 0xa8674a, TEJA = 0x7c6759, TEJA2 = 0x92796a;
  const OXIDO = 0x7d6c62, OXIDO2 = 0x64544c, VID = 0x39444b, MARCO = 0xe2e2dc, GRIS = 0x8f8b84;

  // Oblique wall from a to b ([x, z]); outward side is the street side when a is on the left
  function muro(a, b){
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const P = (u, y, o) => [a[0] + ux * u + nx * o, y, a[1] + uz * u + nz * o];
    const q = (u0, u1, y0, y1, o, m, c) =>
      cuad(P(u0, y0, o), P(u1, y0, o), P(u1, y1, o), P(u0, y1, o), m, c);
    const barra = (u0, u1, y0, y1, o0, o1, m, c) => {
      q(u0, u1, y0, y1, o1, m, c);
      cuad(P(u0, y1, o0), P(u1, y1, o0), P(u1, y1, o1), P(u0, y1, o1), m, c);
      cuad(P(u0, y0, o0), P(u1, y0, o0), P(u1, y0, o1), P(u0, y0, o1), m, c);
      cuad(P(u0, y0, o0), P(u0, y1, o0), P(u0, y1, o1), P(u0, y0, o1), m, c);
      cuad(P(u1, y0, o0), P(u1, y1, o0), P(u1, y1, o1), P(u1, y0, o1), m, c);
    };
    const vent = (u0, u1, y0, y1, n, marco) => {
      const g = 0.07;
      q(u0, u1, y0, y1, 0.02, 'vidrio', VID);
      barra(u0, u1, y0, y0 + g, 0, 0.06, 'liso', marco);
      barra(u0, u1, y1 - g, y1, 0, 0.06, 'liso', marco);
      for (let i = 0; i <= n; i++) {
        const c = u0 + g / 2 + (u1 - u0 - g) * i / n;
        barra(c - g / 2, c + g / 2, y0 + g, y1 - g, 0, 0.055, 'liso', marco);
      }
      barra(u0 - 0.08, u1 + 0.08, y0 - 0.08, y0, 0, 0.1, 'concreto', 0xaaa79c);
    };
    return { L, P, q, barra, vent };
  }

  // ---------- Two-storey house ----------
  const A = [0.05, 2.3], B = [7.5, 3.75], C = [6.38, 12.45], D = [0.05, 11.4];
  const R = 0.45, HF = 5.65, HR = 6.28, HB = 5.05;
  const alt = t => t < R ? HF + (HR - HF) * t / R : HR + (HB - HR) * (t - R) / (1 - R);
  const Q = (s, t, y) => [
    (A[0] * (1 - s) + B[0] * s) * (1 - t) + (D[0] * (1 - s) + C[0] * s) * t, y,
    (A[1] * (1 - s) + B[1] * s) * (1 - t) + (D[1] * (1 - s) + C[1] * s) * t];

  const frente = muro(A, B), lado = muro(B, C), atras = muro(C, D);
  frente.q(0, frente.L, 0, HF, 0, 'liso', BLANCO);
  atras.q(0, atras.L, 0, HB, 0, 'liso', 0xb9b5a6);
  [[0, 0xaaa593], [1, VERDE]].forEach(([s, col]) => {
    cuad(Q(s, 0, 0), Q(s, R, 0), Q(s, R, HR), Q(s, 0, HF), 'liso', col);
    cuad(Q(s, R, 0), Q(s, 1, 0), Q(s, 1, HB), Q(s, R, HR), 'liso', col);
  });

  // Upper floor: long band window plus the narrow one on the left
  frente.vent(2.6, 7.1, 4.2, 5.2, 4, MARCO);
  frente.vent(0.3, 1.1, 4.1, 5.2, 1, MARCO);
  frente.barra(0, frente.L, 2.8, 2.95, 0, 0.06, 'concreto', 0xb3b1a8);
  // Ground floor, behind the yard gate
  frente.vent(0.6, 2.2, 1.0, 2.3, 2, MARCO);
  frente.vent(4.4, 6.9, 1.0, 2.3, 3, MARCO);
  frente.barra(2.8, 3.8, 0, 2.2, 0, 0.05, 'metal', 0x5b4a40);
  frente.q(0, frente.L, 0, 0.4, 0.015, 'liso', 0x9b9c94);

  // Green side: two small windows
  lado.vent(1.5, 2.3, 4.05, 5.05, 1, 0x6c6a5e);
  lado.vent(4.2, 5.3, 4.05, 5.05, 2, 0x6c6a5e);
  lado.q(0, lado.L, 2.8, 3.25, 0.012, 'liso', 0x9da178);
  // Damp stains under the eaves and sills
  [[0.5, 0.35], [2.9, 0.5], [3.5, 0.25], [6.1, 0.6], [7.5, 0.4]].forEach(([u, w], i) =>
    lado.q(u, u + w, 3.25, 3.7 + (i % 3) * 0.25, 0.013, 'liso', 0xa4a97e));

  // Rear
  atras.vent(0.8, 2.2, 3.8, 4.7, 2, MARCO);
  atras.vent(4.0, 5.4, 3.8, 4.7, 2, MARCO);
  atras.vent(0.8, 2.2, 1.0, 2.1, 2, MARCO);

  // ---------- Tiled gable roof ----------
  const S0 = 0, S1 = 1.025, T0 = -0.045, T1 = 1.012, G = 0.12;
  [[T0, R], [R, T1]].forEach(([t0, t1]) => {
    const y0 = alt(t0), y1 = alt(t1);
    cuad(Q(S0, t0, y0 + G), Q(S1, t0, y0 + G), Q(S1, t1, y1 + G), Q(S0, t1, y1 + G), 'liso', TEJA);
    cuad(Q(S0, t0, y0), Q(S1, t0, y0), Q(S1, t1, y1), Q(S0, t1, y1), 'liso', 0x6b625a);
    [S0, S1].forEach(s =>
      cuad(Q(s, t0, y0), Q(s, t1, y1), Q(s, t1, y1 + G), Q(s, t0, y0 + G), 'liso', 0x5f534a));
    const n = 28, d = (S1 - S0) / n;
    for (let i = 0; i < n; i++) {
      const s = S0 + d * i, m = s + d * 0.35, e = s + d * 0.7;
      cuad(Q(s, t0, y0 + G), Q(m, t0, y0 + G + 0.06), Q(m, t1, y1 + G + 0.06), Q(s, t1, y1 + G), 'liso', TEJA2);
      cuad(Q(m, t0, y0 + G + 0.06), Q(e, t0, y0 + G), Q(e, t1, y1 + G), Q(m, t1, y1 + G + 0.06), 'liso', TEJA);
    }
  });
  [T0, T1].forEach(t =>
    cuad(Q(S0, t, alt(t)), Q(S1, t, alt(t)), Q(S1, t, alt(t) + G), Q(S0, t, alt(t) + G), 'liso', 0x5f534a));

  // ---------- Front yard wall with the rusty gate ----------
  const F0 = [0.05, 0.95], F1 = [7.76, 2.43];
  const cerca = muro(F0, F1), W = cerca.L;
  cuad([0.05, 0.03, 0.95], [7.76, 0.03, 2.43], [7.5, 0.03, 3.75], [0.05, 0.03, 2.3], 'concreto', 0x77736b);
  caja(0.02, 0.17, 0, 2.7, 1.0, 2.4, 'ladrillo', LADR);
  const g0 = 0.9, g1 = 5.5;
  cerca.barra(0, g0, 0, 2.75, -0.15, 0.03, 'liso', 0xa78c78);
  cerca.q(0, g0, 0, 2.75, -0.15, 'ladrillo', LADR);
  cerca.barra(g1, W, 0, 2.75, -0.15, 0.03, 'ladrillo', LADR);
  cerca.q(g1, W, 0, 2.75, -0.15, 'ladrillo', LADR);
  cerca.barra(g0, g1, 2.45, 2.75, -0.15, 0.03, 'concreto', 0x85786c);
  cerca.q(g0, g1, 2.45, 2.75, -0.15, 'concreto', 0x85786c);
  // Four gate leaves: sheet metal below, bars above
  for (let k = 0; k < 4; k++) {
    const w = (g1 - g0) / 4, a = g0 + k * w, b = a + w;
    cerca.q(a, b, 0.04, 1.35, -0.06, 'metal', k % 2 ? OXIDO : 0x87776c);
    cerca.barra(a, a + 0.06, 0, 2.45, -0.07, 0, 'metal', OXIDO2);
    cerca.barra(b - 0.06, b, 0, 2.45, -0.07, 0, 'metal', OXIDO2);
    [0.04, 0.68, 1.32, 1.9, 2.38].forEach(y =>
      cerca.barra(a, b, y, y + 0.06, -0.07, -0.01, 'metal', OXIDO2));
    for (let i = 1; i < 9; i++) {
      const u = a + w * i / 9;
      cerca.q(u - 0.015, u + 0.015, 1.35, 2.42, -0.04, 'metal', OXIDO);
    }
  }
  // Small tiled canopy on top of the wall
  const c0 = 0.15, c1 = 5.95;
  cuad(cerca.P(c0, 2.75, 0.3), cerca.P(c1, 2.75, 0.3), cerca.P(c1, 3.02, -0.25), cerca.P(c0, 3.02, -0.25), 'liso', TEJA);
  cuad(cerca.P(c0, 2.68, 0.3), cerca.P(c1, 2.68, 0.3), cerca.P(c1, 2.75, -0.25), cerca.P(c0, 2.75, -0.25), 'liso', 0x5a4a40);
  cerca.q(c0, c1, 2.68, 2.75, 0.3, 'liso', 0x5a4a40);
  cerca.q(c0, c1, 2.75, 3.02, -0.25, 'liso', 0x5a4a40);
  [c0, c1].forEach(u =>
    cuad(cerca.P(u, 2.68, 0.3), cerca.P(u, 2.75, 0.3), cerca.P(u, 3.02, -0.25), cerca.P(u, 2.75, -0.25), 'liso', 0x5a4a40));
  for (let i = 0; i < 26; i++) {
    const d = (c1 - c0) / 26, u = c0 + d * i;
    cuad(cerca.P(u, 2.76, 0.3), cerca.P(u + d * 0.4, 2.81, 0.3), cerca.P(u + d * 0.4, 3.08, -0.25), cerca.P(u, 3.03, -0.25), 'liso', TEJA2);
    cuad(cerca.P(u + d * 0.4, 2.81, 0.3), cerca.P(u + d * 0.8, 2.76, 0.3), cerca.P(u + d * 0.8, 3.03, -0.25), cerca.P(u + d * 0.4, 3.08, -0.25), 'liso', TEJA);
  }

  // ---------- Single-storey brick annex on the right ----------
  const E = [8.1, 0.12], H = [11.88, 0.8], I = [10.15, 8.35], J = [7.0, 7.78];
  const HA = 3.0;
  const mf = muro(E, H), md = muro(H, I), mb = muro(I, J), mi = muro(J, E);
  [mf, md, mb, mi].forEach(m => {
    m.q(0, m.L, 0, HA, 0, 'ladrillo', LADR);
    m.barra(0, m.L, HA, HA + 0.08, -0.16, 0.04, 'concreto', GRIS);
    m.q(0, m.L, 2.7, HA + 0.08, -0.16, 'ladrillo', 0x94604a);
  });
  cuad([E[0], 2.75, E[1]], [H[0], 2.75, H[1]], [I[0], 2.75, I[1]], [J[0], 2.75, J[1]], 'metal', 0x85837e);
  mf.q(0, mf.L, 0, 0.3, 0.012, 'concreto', 0x807a70);
  md.q(0, md.L, 0, 0.3, 0.012, 'concreto', 0x807a70);
  for (let i = 1; i < 3; i++) md.barra(md.L * i / 3 - 0.12, md.L * i / 3 + 0.12, 0, HA, 0, 0.04, 'concreto', 0x9a8878);

  // Mural of the grey-blue face
  const cx = 1.0, cy = 1.5;
  const elipse = (x, y, rx, ry, o, col) => {
    const n = 16;
    for (let i = 0; i < n / 2; i++) {
      const t0 = -Math.PI / 2 + Math.PI * i / (n / 2), t1 = -Math.PI / 2 + Math.PI * (i + 1) / (n / 2);
      const w0 = rx * Math.cos(t0), w1 = rx * Math.cos(t1), h0 = y + ry * Math.sin(t0), h1 = y + ry * Math.sin(t1);
      cuad(mf.P(x - w0, h0, o), mf.P(x + w0, h0, o), mf.P(x + w1, h1, o), mf.P(x - w1, h1, o), 'liso', col);
    }
  };
  elipse(cx, cy, 0.78, 1.12, 0.016, 0x34343c);
  elipse(cx, cy, 0.71, 1.05, 0.022, 0x7d8596);
  elipse(cx - 0.1, cy + 0.6, 0.42, 0.28, 0.027, 0x949cab);
  [-0.3, 0.3].forEach(d => {
    elipse(cx + d, cy + 0.17, 0.21, 0.16, 0.03, 0x2c2d35);
    elipse(cx + d, cy + 0.15, 0.14, 0.09, 0.035, 0xe4e2d4);
    elipse(cx + d, cy + 0.15, 0.045, 0.06, 0.04, 0x8c2f2a);
    const k = d < 0 ? 1 : -1;
    cuad(mf.P(cx + d - 0.25 * k, cy + 0.46, 0.034), mf.P(cx + d + 0.22 * k, cy + 0.27, 0.034),
      mf.P(cx + d + 0.22 * k, cy + 0.34, 0.034), mf.P(cx + d - 0.25 * k, cy + 0.54, 0.034), 'liso', 0x2c2d35);
  });
  elipse(cx, cy - 0.15, 0.13, 0.13, 0.03, 0x5d6474);
  elipse(cx, cy - 0.52, 0.45, 0.22, 0.03, 0x2c2d35);
  for (let i = 0; i < 6; i++) {
    const u = cx - 0.33 + i * 0.11;
    mf.q(u, u + 0.09, cy - 0.5, cy - 0.38, 0.035, 'liso', 0xe6e2d0);
    mf.q(u, u + 0.09, cy - 0.65, cy - 0.53, 0.035, 'liso', 0xe6e2d0);
  }

  // Faded graffiti along the brick walls
  mf.q(2.1, 3.7, 0.3, 1.25, 0.014, 'liso', 0x8d8582);
  const tonos = [0x7f97a3, 0x6d6485, 0x92a3a0, 0x5d7f9a, 0xa09a92];
  for (let i = 0; i < 5; i++) {
    const u = 0.25 + i * 1.5;
    md.q(u, u + 1.35, 0.3, 1.2 + (i % 2) * 0.2, 0.014, 'liso', tonos[i]);
    for (let k = 0; k < 4; k++) {
      const x = u + 0.1 + k * 0.29;
      cuad(md.P(x, 1.55, 0.018), md.P(x + 0.12, 1.55, 0.018),
        md.P(x + 0.22, 2.35, 0.018), md.P(x + 0.08, 2.35, 0.018), 'liso', tonos[(i + 2) % 5]);
    }
    md.q(u + 0.08, u + 1.2, 1.88, 1.98, 0.022, 'liso', tonos[(i + 2) % 5]);
  }

  // ---------- Low service room at the back left ----------
  caja(0.05, 2.55, 0, 2.6, 11.35, 13.4, 'ladrillo', 0x9c674e);
  caja(0.03, 2.58, 2.6, 2.7, 11.75, 13.44, 'metal', 0x85837e);
  ventana('fondo', 0.8, 1.7, 1.2, 2.0, 13.4, { vidrio: VID, marco: MARCO, nx: 2 });
}
