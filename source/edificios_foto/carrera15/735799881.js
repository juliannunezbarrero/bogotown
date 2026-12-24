export const medidas = { ancho: 20.3, fondo: 33, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9ebed, SOMBRA = 0xd3d6da, JUNTA = 0xc6cace, LATERAL = 0xd9dbdc;
  const NAVY = 0x1a2350, AZUL = 0x2f62a6, MARCO = 0x34383f, NEGRO = 0x1d2024;
  const VID = 0x93a7b8, VIDOSC = 0x5f7486;
  const H = 6.6, HP = 6.35, HR = 5.7, PASO = 9.8, B1 = 3.5, B2 = 2.7;

  // ---------- Main volume: follows the irregular lot ----------
  const A = [0.05, 0.02], B = [20.25, 0.02], C = [19.86, 31.1], D = [4.72, 32.85];
  const muro = (p, q, y0, y1, mat, col) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  muro(A, D, 0, HP, 'liso', LATERAL);
  muro(B, C, 0, HP, 'liso', LATERAL);
  muro(D, C, 0, HP, 'liso', LATERAL);

  // Roof and thick parapets
  cuad([A[0], HR, A[1]], [B[0], HR, B[1]], [C[0], HR, C[1]], [D[0], HR, D[1]], 'concreto', 0x9b9c9a);
  const Ai = [0.33, 0.3], Bi = [20.02, 0.3], Ci = [19.64, 30.9], Di = [4.92, 32.6];
  [[A, D, Ai, Di], [B, C, Bi, Ci], [D, C, Di, Ci]].forEach(([p, q, pi, qi]) => {
    muro(pi, qi, HR, HP, 'liso', SOMBRA);
    cuad([p[0], HP, p[1]], [q[0], HP, q[1]], [qi[0], HP, qi[1]], [pi[0], HP, pi[1]], 'metal', 0xb9bdc0);
  });

  // Rooftop: skylights and air-conditioning units
  for (let i = 0; i < 3; i++) {
    const z = 8 + i * 6.5;
    caja(9, 12, HR, HR + 0.3, z, z + 1.6, 'metal', 0xb4b8bb);
    techo(9.1, 11.9, z + 0.1, z + 1.5, HR + 0.32, 'vidrio', 0x9fb4c2);
  }
  caja(15.5, 16.7, HR, HR + 0.75, 20, 21, 'metal', 0xc3c6c8);
  caja(17.2, 18.4, HR, HR + 0.75, 20, 21, 'metal', 0xc3c6c8);

  // ---------- White fascia with its lower right half ----------
  caja(0.05, PASO, B1, H, 0, 0.3, 'liso', BLANCO);
  caja(PASO, 20.25, B2, H, 0, 0.3, 'liso', BLANCO);
  cuad([0.05, B1, 0], [PASO, B1, 0], [PASO, B1, 0.65], [0.15, B1, 0.65], 'liso', SOMBRA);
  cuad([PASO, B2, 0], [20.25, B2, 0], [20.23, B2, 1.25], [PASO, B2, 1.25], 'liso', SOMBRA);

  // Panel joints
  [5.6, 4.6].forEach(y => pano('frente', 0.05, 20.25, y, y + 0.018, -0.008, 'liso', JUNTA));
  pano('frente', PASO, 20.25, 3.6, 3.618, -0.008, 'liso', JUNTA);
  for (let i = 1; i < 14; i++) {
    const x = i * 1.45;
    pano('frente', x, x + 0.018, x < PASO ? B1 : B2, H, -0.008, 'liso', JUNTA);
  }
  caja(0.05, 20.25, H - 0.05, H, -0.03, 0, 'metal', 0xcfd3d6);

  // ---------- Recessed ground floor walls ----------
  caja(0.2, PASO, 0, HR - 0.05, 0.6, 1.3, 'liso', BLANCO);
  caja(PASO, 20.2, 0, HR - 0.05, 1.2, 1.8, 'liso', BLANCO);
  caja(0.1, 0.55, 0, B1, 0.02, 0.6, 'liso', BLANCO);
  caja(9.42, PASO, 0, B1, 0.1, 1.2, 'liso', BLANCO);
  caja(19.88, 20.22, 0, B2, 0.03, 1.2, 'liso', BLANCO);

  // ---------- Large left shopfront: 3 bays, transom above ----------
  const bahias = [0.58, 4.0, 6.9, 9.4];
  const yT = 2.35;
  for (let i = 0; i < 3; i++) {
    const a = bahias[i], b = bahias[i + 1];
    ventana('frente', a, b, yT, B1 - 0.02, 0.6, { vidrio: VIDOSC, marco: MARCO, grosor: 0.07 });
    ventana('frente', a, b, 0.1, yT, 0.6, { vidrio: VID, marco: MARCO, grosor: 0.07, nx: i === 1 ? 2 : 1 });
    // Blue vinyl stripes
    caja(a + 0.08, b - 0.08, 3.2, 3.29, 0.545, 0.6, 'liso', AZUL);
    caja(a + 0.08, b - 0.08, 3.1, 3.14, 0.545, 0.6, 'liso', 0x7f9fc6);
    caja(a + 0.08, b - 0.08, 0.22, 0.4, 0.545, 0.6, 'liso', AZUL);
    caja(a + 0.08, b - 0.08, 0.46, 0.51, 0.545, 0.6, 'liso', 0x7f9fc6);
  }
  caja(5.32, 5.36, 0.95, 1.45, 0.48, 0.6, 'metal', 0xc8ccd0);
  caja(5.54, 5.58, 0.95, 1.45, 0.48, 0.6, 'metal', 0xc8ccd0);
  caja(0.55, 9.42, 0, 0.1, 0.5, 0.6, 'concreto', 0x8c8d8d);

  // ---------- Right side: frosted pane, grilles, entrance, windows ----------
  const pz = 1.2;
  ventana('frente', 10.4, 11.6, 0.08, 2.5, pz, { vidrio: VID, marco: 0xb9bec3, grosor: 0.05 });
  caja(10.46, 11.54, 0.2, 0.38, pz - 0.055, pz, 'liso', AZUL);
  caja(10.46, 11.54, 0.44, 0.49, pz - 0.055, pz, 'liso', 0x7f9fc6);

  const reja = (a, b) => {
    pano('frente', a, b, 0, 2.65, pz - 0.01, 'liso', 0xb9bfc4);
    caja(a, a + 0.07, 0, 2.65, pz - 0.12, pz, 'metal', NEGRO);
    caja(b - 0.07, b, 0, 2.65, pz - 0.12, pz, 'metal', NEGRO);
    for (let k = 0; k < 11; k++) {
      const y = 0.1 + k * 0.236;
      caja(a + 0.07, b - 0.07, y, y + 0.12, pz - 0.09, pz, 'metal', NEGRO);
    }
  };
  reja(11.72, 13.2);
  reja(14.55, 15.65);

  // Dark entrance
  pano('frente', 13.2, 14.55, 0, 2.68, pz - 0.01, 'liso', 0x24282d);
  ventana('frente', 13.24, 14.51, 0.03, 2.3, pz - 0.01, { vidrio: 0x37424c, marco: NEGRO, grosor: 0.06, nx: 2 });

  ventana('frente', 15.9, 17.1, 0.55, 2.45, pz, { vidrio: VID, marco: 0xb9bec3, grosor: 0.05 });
  ventana('frente', 17.25, 19.7, 0.55, 2.45, pz, { vidrio: VID, marco: 0xb9bec3, grosor: 0.05, nx: 2 });
  caja(15.96, 17.04, 0.64, 0.76, pz - 0.055, pz, 'liso', AZUL);
  caja(17.31, 19.64, 0.64, 0.76, pz - 0.055, pz, 'liso', AZUL);

  // ---------- Raised logo: nested crescents ----------
  const zf = -0.12;
  const lx = 1.93, ly = 5.25, N = 26, capas = 4;
  const colores = [0x1b3566, 0x3f78bd, 0x8fb0d4, 0x24508f];
  const radio = (k, u) => 1.14 - k * 0.185 * Math.pow(Math.max(0, Math.sin(Math.PI * u)), 0.75);
  const punto = (k, u) => {
    const t = (38 + u * 280) * Math.PI / 180, r = radio(k, u);
    return [lx + r * Math.cos(t), ly + r * Math.sin(t)];
  };
  for (let i = 0; i < N; i++) {
    const u0 = 0.012 + 0.976 * i / N, u1 = 0.012 + 0.976 * (i + 1) / N;
    for (let k = 0; k < capas; k++) {
      const a = punto(k, u0), b = punto(k, u1), c = punto(k + 1, u1), d = punto(k + 1, u0);
      cuad([a[0], a[1], zf], [b[0], b[1], zf], [c[0], c[1], zf], [d[0], d[1], zf], 'liso', colores[k]);
    }
    [0, capas].forEach(k => {
      const a = punto(k, u0), b = punto(k, u1);
      cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], 0], [a[0], a[1], 0], 'liso', colores[0]);
    });
  }

  // ---------- Raised CLINICOS lettering ----------
  const y0 = 4.55, y1 = 5.65, g = 0.2;
  const cinta = (pts, cerrada) => {
    const n = pts.length, izq = [], der = [];
    for (let i = 0; i < n; i++) {
      const p = cerrada ? pts[(i - 1 + n) % n] : pts[Math.max(0, i - 1)];
      const q = cerrada ? pts[(i + 1) % n] : pts[Math.min(n - 1, i + 1)];
      const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      izq.push([pts[i][0] + nx, pts[i][1] + ny]);
      der.push([pts[i][0] - nx, pts[i][1] - ny]);
    }
    const lado = (a, b) =>
      cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], 0], [a[0], a[1], 0], 'liso', NAVY);
    const m = cerrada ? n : n - 1;
    for (let i = 0; i < m; i++) {
      const j = (i + 1) % n, a = izq[i], b = izq[j], c = der[j], d = der[i];
      cuad([a[0], a[1], zf], [b[0], b[1], zf], [c[0], c[1], zf], [d[0], d[1], zf], 'liso', NAVY);
      lado(a, b);
      lado(d, c);
    }
    if (!cerrada) {
      lado(izq[0], der[0]);
      lado(izq[n - 1], der[n - 1]);
    }
  };
  const arco = (cx, cy, rx, ry, g0, g1, n, sinFinal) => {
    const r = [];
    for (let i = 0; i < (sinFinal ? n : n + 1); i++) {
      const t = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      r.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return r;
  };
  const palo = (a, b, c, d) => caja(a, b, c, d, zf, 0, 'liso', NAVY);
  const ym = (y0 + y1) / 2, ry = (y1 - y0) / 2 - g / 2;

  cinta(arco(4.08, ym, 0.44, ry, 48, 312, 18, false), false);   // C
  palo(4.78, 4.98, y0, y1); palo(4.98, 5.38, y0, y0 + g);       // L
  palo(5.68, 5.88, y0, y1);                                     // I
  palo(6.28, 6.47, y0, y1); palo(7.03, 7.22, y0, y1);           // N
  cuad([6.28, y1, zf - 0.005], [6.5, y1, zf - 0.005], [7.22, y0, zf - 0.005], [7.0, y0, zf - 0.005], 'liso', NAVY);
  cuad([6.5, y1, zf], [7.22, y0, zf], [7.22, y0, 0], [6.5, y1, 0], 'liso', NAVY);
  cuad([6.28, y1, zf], [7.0, y0, zf], [7.0, y0, 0], [6.28, y1, 0], 'liso', NAVY);
  palo(7.6, 7.8, y0, y1);                                       // I
  cinta(arco(8.7, ym, 0.44, ry, 48, 312, 18, false), false);    // C
  cinta(arco(9.88, ym, 0.44, ry, 0, 360, 24, true), true);      // O
  const sSup = arco(11.0, y0 + 0.775, 0.24, 0.225, 30, 270, 11, false);
  const sInf = arco(11.0, y0 + 0.325, 0.24, 0.225, 90, -150, 11, false);
  cinta(sSup.concat(sInf.slice(1)), false);                    // S

  // ---------- Rear facade (inferred): simple windows and service door ----------
  const atras = (t0, t1, ya, yb, off, mat, col) => {
    const P = t => [D[0] + (C[0] - D[0]) * t, D[1] + (C[1] - D[1]) * t + off];
    muro(P(t0), P(t1), ya, yb, mat, col);
  };
  for (let i = 0; i < 4; i++) {
    const t = 0.08 + i * 0.17;
    atras(t - 0.005, t + 0.115, 1.14, 2.56, 0.02, 'metal', MARCO);
    atras(t, t + 0.053, 1.2, 2.5, 0.04, 'vidrio', VIDOSC);
    atras(t + 0.057, t + 0.11, 1.2, 2.5, 0.04, 'vidrio', VIDOSC);
  }
  atras(0.82, 0.9, 0, 2.3, 0.03, 'metal', 0x6d7378);
}
