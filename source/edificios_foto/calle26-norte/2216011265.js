export const medidas = { ancho: 5.0, fondo: 11.1, alto: 3.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa39f94, CON2 = 0x96928a, LOSA = 0x8f8b82, PANEL = 0xc3c0b8;
  const NEGRO = 0x1d1d20, AZUL = 0x3f7fae, REJA = 0x1b1c20;
  const H = 3.25;

  // Vertical prism over a convex outline with an even number of points
  function prisma(pts, y0, y1, mat, col, base){
    const n = pts.length;
    const v = (i, y) => [pts[i][0], y, pts[i][1]];
    for (let i = 0; i < n; i++){
      const j = (i + 1) % n;
      cuad(v(i, y0), v(j, y0), v(j, y1), v(i, y1), mat, col);
    }
    for (let k = 1; k + 2 < n; k += 2){
      cuad(v(0, y1), v(k, y1), v(k + 1, y1), v(k + 2, y1), mat, col);
      if (base) cuad(v(0, y0), v(k, y0), v(k + 1, y0), v(k + 2, y0), mat, col);
    }
  }

  // Two oblique sign walls meeting at the front corner
  const A = [2.1, 0], B = [0, 4.8], C = [4.8, 4.6], Ai = [2.145, 0.769];
  prisma([A, B, [0.32, 4.94], Ai], 0, H, 'concreto', CON, false);
  prisma([A, C, [4.5, 4.78], Ai], 0, H, 'concreto', CON, false);

  // Rear volume following the chamfered outline
  prisma([[5, 8.7], [0, 8.7], [0, 9.5], [1.1, 10.8], [2.8, 11.1], [4.2, 10.4]],
    0, 2.62, 'concreto', CON2, false);

  // Recessed guard booth between the two pedestrian passages
  caja(0.75, 4.1, 0, 2.62, 5.2, 8.72, 'concreto', CON2);
  ventana('frente', 0.95, 3.9, 0.7, 2.4, 5.2, {vidrio: 0x2c3a42, marco: 0x2a2b2e, nx: 3, ny: 1});

  // Thick concrete roof slab, slightly lower than the sign walls
  prisma([[5, 8.7], [4.65, 4.65], [2.1, 0.4], [0.1, 4.8], [0, 9.5], [1.1, 10.8], [2.8, 11.1], [4.2, 10.4]],
    2.6, 3.05, 'concreto', LOSA, true);

  // Side passages: posts, dark gates, glazed doors behind
  caja(4.48, 4.78, 0, 2.62, 6.6, 6.88, 'concreto', CON);
  caja(0.06, 0.36, 0, 2.62, 6.6, 6.88, 'concreto', CON);
  const vanos = [[5.35, 6.85], [7.05, 8.55]];
  for (const [a, b] of vanos){
    ventana('der', a, b, 0.05, 2.4, 4.1, {vidrio: 0x20282d, marco: REJA, nx: 2, ny: 2});
    ventana('izq', a, b, 0.05, 2.4, 0.75, {vidrio: 0x20282d, marco: REJA, nx: 2, ny: 2});
  }
  for (const [a, b] of [[4.78, 6.6], [6.88, 8.7]]){
    baranda('der', a, b, 0, 4.64, {alto: 2.35, color: REJA, cada: 0.14});
    caja(4.6, 4.66, 1.1, 1.18, a, b, 'metal', REJA);
  }
  for (const [a, b] of [[4.93, 6.6], [6.88, 8.7]]){
    baranda('izq', a, b, 0, 0.2, {alto: 2.35, color: REJA, cada: 0.14});
    caja(0.18, 0.24, 1.1, 1.18, a, b, 'metal', REJA);
  }

  // Painted panel and graffiti; s runs left to right seen from outside
  const letras = {
    A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [-0.15, 0.4, 1.15, 0.4]],
    u: [[0.1, 0.65, 0.1, 0.1], [0.1, 0.1, 0.8, 0.05], [0.8, 0.65, 0.8, 0]],
    t: [[0.45, 0.95, 0.45, 0], [0.05, 0.65, 0.9, 0.65]],
    o: [[0.1, 0.05, 0.1, 0.6], [0.1, 0.6, 0.8, 0.6], [0.8, 0.6, 0.8, 0.05], [0.8, 0.05, 0.1, 0.05]],
    n: [[0.1, 0, 0.1, 0.65], [0.1, 0.6, 0.8, 0.55], [0.8, 0.55, 0.8, 0]],
    m: [[0, 0, 0, 0.65], [0, 0.6, 0.9, 0.6], [0.45, 0.6, 0.45, 0], [0.9, 0.6, 0.9, 0]],
    i: [[0.45, 0, 0.45, 0.6], [0.45, 0.8, 0.45, 0.93]],
    R: [[0.1, 0, 0.1, 1], [0.1, 1, 0.8, 0.9], [0.8, 0.9, 0.8, 0.55], [0.8, 0.55, 0.1, 0.45], [0.35, 0.45, 0.95, 0]],
    6: [[0.85, 1, 0.1, 0.65], [0.1, 0.65, 0.1, 0.05], [0.1, 0.05, 0.85, 0.05], [0.85, 0.05, 0.85, 0.5], [0.85, 0.5, 0.1, 0.5]],
    4: [[0.15, 1, 0.1, 0.45], [0.1, 0.45, 1, 0.45], [0.75, 0.95, 0.75, 0]],
    0: [[0.1, 0.05, 0.1, 0.95], [0.1, 0.95, 0.85, 0.95], [0.85, 0.95, 0.85, 0.05], [0.85, 0.05, 0.1, 0.05]],
    2: [[0.1, 0.9, 0.85, 0.95], [0.85, 0.95, 0.85, 0.55], [0.85, 0.55, 0.1, 0.05], [0.1, 0.05, 0.95, 0.05]]
  };

  function mural(P, Q, nx, nz, s0, s1){
    const L = Math.sqrt((Q[0] - P[0]) * (Q[0] - P[0]) + (Q[1] - P[1]) * (Q[1] - P[1]));
    const dx = (Q[0] - P[0]) / L, dz = (Q[1] - P[1]) / L;
    const pt = (s, y, d) => [P[0] + dx * s + nx * d, y, P[1] + dz * s + nz * d];
    const rect = (a, b, y0, y1, d, col, mat) =>
      cuad(pt(a, y0, d), pt(b, y0, d), pt(b, y1, d), pt(a, y1, d), mat || 'liso', col);
    const trazo = (a, y0, b, y1, w, d, col) => {
      const l = Math.sqrt((b - a) * (b - a) + (y1 - y0) * (y1 - y0));
      const u = -(y1 - y0) / l * w / 2, v = (b - a) / l * w / 2;
      cuad(pt(a + u, y0 + v, d), pt(b + u, y1 + v, d), pt(b - u, y1 - v, d), pt(a - u, y0 - v, d), 'liso', col);
    };
    const letra = (c, s, y, w, h, g, col) => {
      for (const q of letras[c]) trazo(s + q[0] * w, y + q[1] * h, s + q[2] * w, y + q[3] * h, g, 0.035, col);
    };
    // Weathering at the base and along the top
    rect(0.05, L - 0.05, 0, 0.22, 0.01, 0x77746b, 'concreto');
    rect(0.05, L - 0.05, H - 0.09, H, 0.01, 0x88847b, 'concreto');
    // Light panel with a dark outline
    const y0 = 0.66, y1 = 2.88;
    rect(s0, s1, y0, y1, 0.015, PANEL, 'concreto');
    rect(s0, s1, y0, y0 + 0.035, 0.025, 0x77736b);
    rect(s0, s1, y1 - 0.045, y1, 0.025, 0x55524d);
    rect(s0, s0 + 0.035, y0, y1, 0.025, 0x66625b);
    rect(s1 - 0.035, s1, y0, y1, 0.025, 0x66625b);
    // Remains of the small institutional lettering
    for (let k = 0; k < 14; k++){
      if (k === 6) continue;
      rect(s0 + 1.25 + k * 0.1, s0 + 1.31 + k * 0.1, 2.91, 2.97, 0.02, 0x4a4844);
    }
    // Overpainted patches and faded pink writing
    rect(s0 + 0.2, s0 + 2.75, 0.92, 1.58, 0.021, 0xcbc6be);
    for (let k = 0; k < 11; k++){
      const s = s0 + 0.28 + k * 0.21;
      trazo(s, 1.3, s + 0.07, 1.52, 0.025, 0.03, 0xb99c97);
      trazo(s + 0.07, 1.52, s + 0.14, 1.3, 0.025, 0.03, 0xb99c97);
      trazo(s, 0.98, s, 1.19, 0.025, 0.03, 0xb7a39e);
      trazo(s, 1.19, s + 0.13, 1.1, 0.025, 0.03, 0xb7a39e);
    }
    // "AutonomiA"
    const txt = 'AutonomiA', t0 = s0 + 0.72, paso = 0.305;
    for (let k = 0; k < txt.length; k++){
      const g = txt[k] === 'A';
      letra(txt[k], t0 + k * paso, g ? 1.76 : 1.8, g ? 0.27 : 0.23, g ? 0.44 : 0.34, 0.045, NEGRO);
    }
    // Circles around both capital letters
    for (const k of [0, 8]){
      const cs = t0 + k * paso + 0.135, cy = 1.95, r = 0.19;
      for (let i = 0; i < 10; i++){
        const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
        trazo(cs + r * Math.cos(a), cy + r * Math.sin(a), cs + r * Math.cos(b), cy + r * Math.sin(b), 0.03, 0.036, NEGRO);
      }
    }
    letra('R', s0 + 3.05, 1.05, 0.28, 0.42, 0.04, 0x37343a);
    // Vertical blue "6402"
    const num = '6402';
    for (let k = 0; k < 4; k++) letra(num[k], s1 - 0.46, 1.85 - k * 0.4, 0.3, 0.34, 0.055, AZUL);
  }
  mural(B, A, -0.916, -0.401, 0.55, 4.75);
  mural(A, C, 0.862, -0.506, 0.5, 4.75);
}
