export const medidas = { ancho: 26.3, fondo: 27.7, alto: 24.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe3e1d9, B = 0x9a8467, B2 = 0x85705a, D = 0x2a2929, G = 0x6d808d, R = 0x8d8a84, M = 0x35322f;
  const H = 2.8, Y0 = 1.9, N = 7, TOP = 21.6;
  const op = { vidrio: G, marco: D, grosor: 0.07, saliente: 0.05 };
  const win = (c, a0, a1, y0, y1, p, nx, ny) =>
    ventana(c, a0, a1, y0, y1, p, { ...op, nx: nx || 1, ny: ny || 1 });

  // ---------- Oblique (corner) facade helpers ----------
  const AX = 17.6, AZ = 1.0, BX = 25.6, BZ = 7.2;
  const L = Math.sqrt((BX - AX) * (BX - AX) + (BZ - AZ) * (BZ - AZ));
  const dx = (BX - AX) / L, dz = (BZ - AZ) / L;
  const P = (t, o, y) => [AX + dx * t + dz * o, y, AZ + dz * t - dx * o];
  const opano = (t0, t1, y0, y1, o, m, c) =>
    cuad(P(t0, o, y0), P(t1, o, y0), P(t1, o, y1), P(t0, o, y1), m, c);
  const obox = (t0, t1, y0, y1, o, m, c) => {
    opano(t0, t1, y0, y1, o, m, c);
    cuad(P(t0, 0, y0), P(t0, o, y0), P(t0, o, y1), P(t0, 0, y1), m, c);
    cuad(P(t1, 0, y0), P(t1, o, y0), P(t1, o, y1), P(t1, 0, y1), m, c);
    cuad(P(t0, 0, y1), P(t1, 0, y1), P(t1, o, y1), P(t0, o, y1), m, c);
    cuad(P(t0, 0, y0), P(t1, 0, y0), P(t1, o, y0), P(t0, o, y0), m, c);
  };
  const owin = (t0, t1, y0, y1, o, nx) => {
    opano(t0, t1, y0, y1, o + 0.03, 'vidrio', G);
    const f = 0.07, q = o + 0.07;
    opano(t0, t1, y0, y0 + f, q, 'metal', D);
    opano(t0, t1, y1 - f, y1, q, 'metal', D);
    for (let i = 0; i <= nx; i++) {
      const c = t0 + f / 2 + (t1 - t0 - f) * i / nx;
      opano(c - f / 2, c + f / 2, y0, y1, q, 'metal', D);
    }
  };

  // ---------- Main volumes ----------
  caja(0.9, 17.6, 0, TOP, 1.0, 12.0, 'liso', W);
  caja(15.1, 25.6, 0, TOP, 7.2, 27.2, 'liso', W);
  caja(3.0, 15.1, 0, TOP, 20.6, 27.2, 'liso', W);
  opano(0, L, 0, TOP, 0, 'liso', W);
  cuad([17.6, TOP, 1.0], [21.6, TOP, 4.1], [25.6, TOP, 7.2], [17.6, TOP, 7.2], 'concreto', R);

  // Roof finishes
  techo(1.0, 17.6, 1.0, 11.9, TOP + 0.02, 'concreto', R);
  techo(17.6, 25.5, 7.2, 27.1, TOP + 0.02, 'concreto', R);
  techo(15.1, 17.6, 12.0, 27.1, TOP + 0.02, 'concreto', R);
  techo(3.1, 15.1, 20.7, 27.1, TOP + 0.02, 'concreto', R);

  // ---------- Left brown pier ----------
  caja(0.2, 1.35, 0, 22.1, 0.6, 4.2, 'concreto', B);

  // ---------- Main facade: white bands and window strips ----------
  const x0 = 1.35, x1 = 12.4;
  caja(x0, x1, 0, 1.65, 0.8, 1.0, 'concreto', B2);
  rejilla(x0 + 0.3, x1 - 0.3, 0.45, 1.5, 4, 1, (a, b, c, d) => win('frente', a, b, c, d, 0.8, 2), { margenX: 0.15, margenY: 0 });
  for (let i = 0; i < N; i++) {
    const y = Y0 + H * i;
    caja(x0, x1, y - 0.25, y + 1.15, 0.3, 1.0, 'liso', W);
    caja(x0, x1, y + 1.15, y + 2.55, 0.92, 1.0, 'liso', D);
    const s = (x1 - x0 - 0.2) / 3;
    for (let k = 0; k < 3; k++) {
      const a = x0 + 0.1 + s * k;
      if (i === 6 && k > 0) {
        win('frente', a + 0.08, a + 0.65, y + 1.17, y + 2.53, 0.92, 1);
        win('frente', a + 0.72, a + s - 0.08, y + 1.17, y + 2.53, 0.92, 2);
      } else {
        win('frente', a + 0.08, a + s - 0.08, y + 1.17, y + 2.53, 0.92, 2);
      }
    }
  }
  caja(x0, x1, Y0 + H * 6 + 2.55, 22.1, 0.3, 1.0, 'liso', W);

  // ---------- Brown section right of the bands ----------
  caja(x1, 17.6, 0, TOP, 0.85, 1.0, 'concreto', B);
  for (let i = 0; i < N - 1; i++) {
    const y = Y0 + H * i;
    win('frente', 13.9, 16.9, y + 1.1, y + 2.5, 0.85, 3);
  }
  // top floor: large framed window
  win('frente', 13.4, 17.4, 19.2, 21.45, 0.85, 4, 2);
  win('frente', 13.6, 16.8, 0.45, 1.5, 0.85, 3);
  // brown crown
  caja(x1, 17.97, TOP, 22.8, 0.53, 1.0, 'concreto', B);
  caja(x1, x1 + 0.25, TOP, 22.8, 1.0, 12.0, 'concreto', B);

  // ---------- Oblique corner facade ----------
  obox(1.7, 3.7, 4.4, 18.4, 0.15, 'concreto', B);
  opano(2.4, 3.0, 4.6, 18.2, 0.19, 'vidrio', 0x3a444b);
  for (let i = 1; i < 6; i++) {
    const y = Y0 + H * i;
    opano(2.4, 3.0, y - 0.15, y + 0.15, 0.22, 'metal', D);
  }
  for (let i = 0; i < N - 1; i++) {
    const y = Y0 + H * i;
    if (i > 0) owin(0.25, 1.5, y + 1.1, y + 2.5, 0, 1);
    obox(6.3, L, y - 0.25, y + 1.1, 0.55, 'liso', W);
    owin(6.45, 8.2, y + 1.12, y + 2.53, 0, 2);
    owin(8.35, L - 0.35, y + 1.12, y + 2.53, 0, 2);
    obox(L - 0.3, L, y + 1.1, y + 2.55, 0.12, 'concreto', B);
  }
  // penthouse strip, white sill band and overhanging brown crown
  obox(0, L, 18.4, 19.5, 0.55, 'liso', W);
  owin(0.1, L - 0.3, 19.5, 21.55, 0, 8);
  obox(L - 0.25, L, 19.5, TOP, 0.2, 'concreto', B);
  obox(0, L, TOP, 22.8, 0.6, 'concreto', B);
  // glass rail over the sill band
  opano(4.5, L - 0.1, 19.5, 20.05, 0.5, 'vidrio', 0x9db0b8);
  opano(4.5, L - 0.1, 20.05, 20.1, 0.5, 'metal', D);

  // Ground floor: entrance and street-number wall
  obox(0, 1.2, 0, 4.1, 0.2, 'concreto', B);
  obox(3.9, 6.2, 0, 4.1, 0.35, 'concreto', 0xb39c82);
  opano(1.2, 3.9, 0, 2.7, 0.03, 'vidrio', 0x39434a);
  for (let k = 0; k <= 4; k++) {
    const t = 1.2 + 2.62 * k / 4;
    opano(t, t + 0.08, 0, 2.7, 0.07, 'metal', D);
  }
  opano(1.2, 3.9, 2.2, 2.28, 0.07, 'metal', D);
  obox(1.0, 4.0, 2.7, 3.1, 0.6, 'concreto', B2);
  for (let r = 0; r < 2; r++) {
    for (let k = 0; k < 5; k++) {
      const t = 4.4 + k * 0.27;
      opano(t, t + 0.16, 2.3 - r * 0.45, 2.6 - r * 0.45, 0.37, 'metal', M);
    }
  }
  owin(6.6, 9.7, 0.45, 1.5, 0, 4);

  // ---------- Right side ----------
  const bays = [[6.73, 12.8], [14.3, 20.0], [21.5, 27.2]];
  for (const [a, b] of bays) {
    for (let i = 0; i < N; i++) {
      const y = Y0 + H * i;
      caja(25.6, 26.15, y - 0.25, y + 1.1, a, b, 'liso', W);
      const s = Math.max(a, 7.3);
      const m = (s + b) / 2;
      win('der', s + 0.1, m - 0.08, y + 1.12, y + 2.53, 25.6, 2);
      win('der', m + 0.08, b - 0.15, y + 1.12, y + 2.53, 25.6, 2);
    }
    win('der', Math.max(a, 7.3) + 0.6, b - 0.6, 0.45, 1.5, 25.6, 4);
  }
  caja(25.6, 26.0, 0, TOP, 12.8, 14.3, 'concreto', B);
  caja(25.6, 26.0, 0, TOP, 20.0, 21.5, 'concreto', B);
  for (let i = 0; i < N; i++) {
    const y = Y0 + H * i;
    win('der', 13.2, 13.9, y + 1.1, y + 2.4, 26.0, 1);
    win('der', 20.4, 21.1, y + 1.1, y + 2.4, 26.0, 1);
  }
  caja(25.6, 26.15, TOP - 0.05, 22.8, 6.73, 27.2, 'concreto', B);

  // ---------- Left side ----------
  for (let i = 0; i < N; i++) {
    const y = Y0 + H * i;
    win('izq', 5.4, 7.2, y + 1.05, y + 2.4, 0.9, 2);
    win('izq', 9.0, 10.8, y + 1.05, y + 2.4, 0.9, 2);
    // patio faces
    win('izq', 13.4, 15.2, y + 1.05, y + 2.4, 15.1, 2);
    win('izq', 17.0, 18.8, y + 1.05, y + 2.4, 15.1, 2);
    win('izq', 22.8, 25.0, y + 1.05, y + 2.4, 3.0, 2);
    rejilla(1.6, 14.6, y + 1.05, y + 2.4, 4, 1, (a, b, c, d) => win('fondo', a, b, c, d, 12.0, 2), { margenX: 0.6, margenY: 0 });
    rejilla(3.6, 14.6, y + 1.05, y + 2.4, 3, 1, (a, b, c, d) => win('frente', a, b, c, d, 20.6, 2), { margenX: 0.7, margenY: 0 });
    // back facade
    rejilla(3.6, 25.0, y + 1.05, y + 2.45, 6, 1, (a, b, c, d) => win('fondo', a, b, c, d, 27.2, 3), { margenX: 0.45, margenY: 0 });
    pano('fondo', 3.0, 25.6, y - 0.12, y + 0.08, 27.22, 'concreto', B);
  }

  // ---------- Parapets ----------
  caja(0.9, 1.1, TOP, 22.1, 4.2, 12.0, 'liso', W);
  caja(0.9, 15.1, TOP, 22.1, 11.8, 12.0, 'liso', W);
  caja(15.1, 15.3, TOP, 22.1, 12.0, 20.6, 'liso', W);
  caja(3.0, 15.3, TOP, 22.1, 20.6, 20.8, 'liso', W);
  caja(3.0, 3.2, TOP, 22.1, 20.8, 27.2, 'liso', W);
  caja(3.0, 25.6, TOP, 22.1, 27.0, 27.2, 'liso', W);

  // ---------- Rooftop: lift/stair housing, tank and vents ----------
  caja(14.0, 18.6, TOP, 24.1, 8.0, 12.0, 'concreto', B);
  caja(13.85, 18.75, 24.1, 24.3, 7.85, 12.15, 'concreto', R);
  win('der', 9.0, 11.0, 22.6, 23.6, 18.6, 2);
  pano('izq', 9.2, 10.1, TOP, 23.6, 13.97, 'metal', M);
  caja(17.5, 21.0, TOP, 23.3, 17.0, 20.0, 'concreto', R);
  caja(5.0, 5.8, TOP, 22.5, 7.5, 8.3, 'concreto', R);
  caja(8.5, 9.3, TOP, 22.5, 7.5, 8.3, 'concreto', R);
}
