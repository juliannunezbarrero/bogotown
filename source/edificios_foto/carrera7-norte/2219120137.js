export const medidas = { ancho: 12.3, fondo: 18.4, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9654b, LAD2 = 0x8f523d, AMA = 0xc99a22, AMA2 = 0xd9b13a;
  const LAM = 0xc3cbd6, NERV = 0x9ea8b6, BLANCO = 0xe2e3de, ZOC = 0x8b8780, VID = 0x3d4a55, SOF = 0xb08a3a;

  // Folded roof: valley at x = 5.4, rising to both sides and to the back
  const h = (x, z) => 3.5 + (x > 5.4 ? 0.22 * (x - 5.4) : 0.12 * (5.4 - x)) + 0.08 * z;

  // Inner core
  caja(0.5, 9.9, 0, 3.2, 4.6, 17.7, 'ladrillo', LAD);

  // Perimeter walls, set back beneath the eaves
  const B = [0.35, 3.3], C = [2.3, 3.3], C2 = [2.3, 2.35], D = [5.4, 0.45], E = [11.85, 2.3],
        F = [11.85, 4.4], G = [10.05, 4.4], H = [10.05, 17.9], I = [5.4, 17.9], A = [0.35, 17.9];
  const W = [B, C, C2, D, E, F, G, H, I, A];

  // Point on wall P-Q: s along it, y up, d outwards
  const pt = (P, Q, s, y, d) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    return [P[0] + dx / L * s + dz / L * d, y, P[1] + dz / L * s - dx / L * d];
  };
  const largo = (P, Q) => Math.sqrt((Q[0] - P[0]) * (Q[0] - P[0]) + (Q[1] - P[1]) * (Q[1] - P[1]));
  const placa = (P, Q, s0, s1, y0, y1, d, m, c) =>
    cuad(pt(P, Q, s0, y0, d), pt(P, Q, s1, y0, d), pt(P, Q, s1, y1, d), pt(P, Q, s0, y1, d), m, c);
  const barra = (P, Q, s0, s1, y0, y1, d, m, c) => {
    placa(P, Q, s0, s1, y0, y1, d, m, c);
    for (const s of [s0, s1])
      cuad(pt(P, Q, s, y0, 0), pt(P, Q, s, y0, d), pt(P, Q, s, y1, d), pt(P, Q, s, y1, 0), m, c);
    for (const y of [y0, y1])
      cuad(pt(P, Q, s0, y, 0), pt(P, Q, s1, y, 0), pt(P, Q, s1, y, d), pt(P, Q, s0, y, d), m, c);
  };
  const vent = (P, Q, s0, s1, y0, y1, n, color) => {
    const g = 0.08;
    placa(P, Q, s0, s1, y0, y1, 0.025, 'vidrio', VID);
    barra(P, Q, s0, s1, y0, y0 + g, 0.08, 'metal', color);
    barra(P, Q, s0, s1, y1 - g, y1, 0.08, 'metal', color);
    barra(P, Q, s0, s0 + g, y0, y1, 0.08, 'metal', color);
    barra(P, Q, s1 - g, s1, y0, y1, 0.08, 'metal', color);
    for (let i = 1; i < n; i++) {
      const s = s0 + (s1 - s0) * i / n;
      barra(P, Q, s - 0.025, s + 0.025, y0, y1, 0.07, 'metal', color);
    }
  };

  for (let i = 0; i < W.length; i++) {
    const P = W[i], Q = W[(i + 1) % W.length];
    cuad([P[0], 0, P[1]], [Q[0], 0, Q[1]],
         [Q[0], h(Q[0], Q[1]) - 0.3, Q[1]], [P[0], h(P[0], P[1]) - 0.3, P[1]], 'ladrillo', LAD);
    barra(P, Q, 0, largo(P, Q), 0, 0.25, 0.04, 'concreto', ZOC);
  }

  // Long oblique facade: two pairs of yellow-framed windows
  for (const s of [0.65, 1.9, 4.3, 5.45]) {
    vent(D, E, s, s + 0.9, 0.75, 2.2, 2, AMA2);
    barra(D, E, s - 0.06, s + 0.96, 0.65, 0.75, 0.11, 'concreto', LAD2);
  }

  // Short oblique facade: glazed entrance and yellow-barred window
  vent(C2, D, 0.25, 1.75, 0.25, 2.4, 2, 0x4c5257);
  vent(C2, D, 2.0, 3.3, 0.6, 2.4, 7, AMA2);

  // Curved translucent canopy over the entrance
  const N = 10, S0 = 0.08, S1 = 3.5;
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N;
    const sa = S0 + (S1 - S0) * t0, sb = S0 + (S1 - S0) * t1;
    const ya = 2.5 + 0.42 * Math.sin(Math.PI * t0), yb = 2.5 + 0.42 * Math.sin(Math.PI * t1);
    cuad(pt(C2, D, sa, ya, 0), pt(C2, D, sb, yb, 0), pt(C2, D, sb, yb, 0.38), pt(C2, D, sa, ya, 0.38), 'liso', BLANCO);
    cuad(pt(C2, D, sa, ya - 0.09, 0.38), pt(C2, D, sb, yb - 0.09, 0.38),
         pt(C2, D, sb, yb, 0.38), pt(C2, D, sa, ya, 0.38), 'metal', 0xb9bcba);
  }

  // Left front recess and side windows
  ventana('frente', 0.65, 2.0, 0.75, 2.3, 3.3, { vidrio: VID, marco: AMA2, nx: 2 });
  for (let i = 0; i < 5; i++) {
    const z = 4.4 + i * 2.7;
    ventana('izq', z, z + 1.7, 0.8, 2.3, 0.35, { vidrio: VID, marco: AMA2, nx: 2 });
  }
  for (let i = 0; i < 4; i++) {
    const z = 8.0 + i * 2.5;
    ventana('der', z, z + 1.6, 0.8, 2.3, 10.05, { vidrio: VID, marco: AMA2, nx: 2 });
  }
  ventana('der', 5.1, 6.7, 0.25, 2.4, 10.05, { vidrio: VID, marco: 0x4c5257, nx: 2 });
  for (const x of [1.2, 3.4, 6.2, 8.2])
    ventana('fondo', x, x + 1.2, 0.8, 2.3, 17.9, { vidrio: VID, marco: AMA2, nx: 2 });

  // White curved canopy with posts at the right-hand side
  const cy = t => 2.55 + 0.4 * Math.cos(t * Math.PI / 2);
  for (let i = 0; i < 6; i++) {
    const t0 = i / 6, t1 = (i + 1) / 6;
    const xa = 10.05 + 2.05 * t0, xb = 10.05 + 2.05 * t1;
    cuad([xa, cy(t0), 4.4], [xb, cy(t1), 4.4], [xb, cy(t1), 7.3], [xa, cy(t0), 7.3], 'liso', BLANCO);
    for (const z of [4.45, 7.3])
      cuad([xa, cy(t0) - 0.1, z], [xb, cy(t1) - 0.1, z], [xb, cy(t1), z], [xa, cy(t0), z], 'metal', BLANCO);
  }
  caja(11.98, 12.1, 2.43, 2.56, 4.4, 7.3, 'metal', BLANCO);
  for (const z of [4.5, 7.15]) caja(11.98, 12.1, 0, 2.5, z, z + 0.12, 'metal', BLANCO);

  // Roof sheets and soffits
  const cubierta = (a, b, c, d) => {
    const q = (p, o) => [p[0], h(p[0], p[1]) + o, p[1]];
    cuad(q(a, 0), q(b, 0), q(c, 0), q(d, 0), 'metal', LAM);
    cuad(q(a, -0.33), q(b, -0.33), q(c, -0.33), q(d, -0.33), 'liso', SOF);
  };
  cubierta([0.02, 2.92], [1.92, 2.82], [1.92, 18.34], [0.02, 18.36]);
  cubierta([1.92, 2.12], [5.4, 0.03], [5.4, 18.28], [1.92, 18.34]);
  cubierta([5.4, 0.03], [10.38, 1.5], [10.38, 18.17], [5.4, 18.28]);
  cubierta([10.38, 1.5], [12.17, 2.03], [12.26, 7.57], [10.38, 7.67]);

  // Deep yellow fascia around the whole roof
  const R = [[0.02, 2.92], [1.92, 2.82], [1.92, 2.12], [5.4, 0.03], [12.17, 2.03], [12.26, 7.57],
             [10.38, 7.67], [10.38, 18.17], [5.4, 18.28], [0.02, 18.36]];
  for (let i = 0; i < R.length; i++) {
    const P = R[i], Q = R[(i + 1) % R.length];
    const a = h(P[0], P[1]), b = h(Q[0], Q[1]);
    cuad([P[0], a - 0.35, P[1]], [Q[0], b - 0.35, Q[1]], [Q[0], b + 0.05, Q[1]], [P[0], a + 0.05, P[1]], 'liso', AMA);
  }

  // Standing seams running down to the valley
  const nervio = (x0, x1, z) =>
    cuad([x0, h(x0, z), z], [x1, h(x1, z), z], [x1, h(x1, z) + 0.05, z], [x0, h(x0, z) + 0.05, z], 'metal', NERV);
  for (let i = 0; i < 38; i++) {
    const z = 3.1 + i * 0.4;
    nervio(0.05, 5.4, z);
    nervio(5.4, z < 7.5 ? 12.15 : 10.35, z);
  }
  for (const z of [1.0, 1.5, 2.0, 2.5]) {
    const xi = Math.max(1.95, 5.4 - (z - 0.03) * 1.66);
    const xd = Math.min(12.1, 5.4 + (z - 0.03) * 3.36);
    nervio(xi, 5.4, z);
    nervio(5.4, xd, z);
  }
  // Valley gutter
  cuad([5.3, h(5.3, 0.2) + 0.02, 0.2], [5.5, h(5.5, 0.2) + 0.02, 0.2],
       [5.5, h(5.5, 18.2) + 0.02, 18.2], [5.3, h(5.3, 18.2) + 0.02, 18.2], 'metal', NERV);
}
