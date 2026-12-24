export const medidas = { ancho: 25.5, fondo: 18.7, alto: 41.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CAFE = 0x8a7358, CAFE2 = 0x77624b, OSC = 0x4f4236, BLANCO = 0xdcdcd8, BLANCO2 = 0xc9c9c5;
  const MARCO = 0x4a4540, VID = [0x4d5a63, 0x3d4850, 0x76808a, 0x46525a, 0x8b9296];
  const Y0 = 5.6, H = 2.75, N = 11, YT = Y0 + H * N, YR = YT + 0.4, YP = YT + 1.2;

  // vertical prism over a quadrilateral plan
  function prisma(q, y0, y1, mat, col) {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], mat, col);
    cuad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0, q[2][1]], [q[3][0], y0, q[3][1]], mat, col);
  }

  // ---------- solid cores (glass plane, 0.9 m behind the outer line) ----------
  prisma([[1.01, 0.9], [11, 0.9], [11, 14.1], [2.6, 14.1]], 0, YT, 'concreto', CAFE2);
  caja(11, 15.9, 0, YT, 3.5, 13.6, 'concreto', CAFE2);
  caja(15.9, 23.1, 0, YT, 5.7, 13.6, 'concreto', CAFE2);
  caja(23.1, 25.4, 0, YT, 5.7, 11, 'concreto', CAFE);
  caja(5.85, 12.65, 0, YT, 13.6, 17.7, 'concreto', CAFE2);

  // ---------- full-outline slabs: base beam and roof crown ----------
  function losa(y0, y1, col) {
    prisma([[0.01, 0.01], [11, 0.01], [11, 15], [1.8, 15]], y0, y1, 'concreto', col);
    caja(11, 15.9, y0, y1, 2.6, 14.5, 'concreto', col);
    caja(15.9, 23.1, y0, y1, 4.8, 14.5, 'concreto', col);
    caja(23.1, 25.4, y0, y1, 4.8, 11, 'concreto', col);
    caja(4.95, 12.65, y0, y1, 15, 18.6, 'concreto', col);
    caja(11, 12.65, y0, y1, 14.5, 15, 'concreto', col);
  }
  losa(4.2, Y0, CAFE);
  losa(YT, YR, CAFE);

  // ---------- facades ----------
  // P: origin, L: length, u: direction, n: inward normal
  function fachada(f) {
    const { P, L, u, n, cara, cols, bays, nx } = f;
    const pt = (s, d, y) => [P[0] + u[0] * s + n[0] * d, y, P[1] + u[1] * s + n[1] * d];
    const pl = (s, d) => [P[0] + u[0] * s + n[0] * d, P[1] + u[1] * s + n[1] * d];
    const bloque = (s0, s1, d0, d1, y0, y1, mat, col) =>
      prisma([pl(s0, d0), pl(s1, d0), pl(s1, d1), pl(s0, d1)], y0, y1, mat, col);
    const vent = (s0, s1, y0, y1, vidrio, m) => {
      if (cara) {
        const k = (cara === 'izq' || cara === 'der') ? 1 : 0;
        const p = P[1 - k] + n[1 - k] * 0.9;
        ventana(cara, P[k] + s0, P[k] + s1, y0, y1, p, { vidrio, marco: MARCO, nx: m, ny: 1 });
      } else {
        cuad(pt(s0, 0.86, y0), pt(s1, 0.86, y0), pt(s1, 0.86, y1), pt(s0, 0.86, y1), 'vidrio', vidrio);
        for (let i = 0; i <= m; i++) {
          const c = s0 + 0.04 + (s1 - s0 - 0.08) * i / m;
          cuad(pt(c - 0.04, 0.81, y0), pt(c + 0.04, 0.81, y0), pt(c + 0.04, 0.81, y1), pt(c - 0.04, 0.81, y1), 'metal', MARCO);
        }
        cuad(pt(s0, 0.81, y1 - 0.08), pt(s1, 0.81, y1 - 0.08), pt(s1, 0.81, y1), pt(s0, 0.81, y1), 'metal', MARCO);
      }
    };
    // continuous brown pilasters
    for (const c of cols) bloque(c[0], c[1], 0.2, 0.96, 0, YT, 'concreto', CAFE);
    // parapet
    bloque(0.02, L - 0.02, 0.01, 0.26, YR, YP, 'concreto', CAFE);
    bays.forEach((b, bi) => {
      const s0 = b[0], s1 = b[1], ch = Math.min(0.65, (s1 - s0) * 0.22);
      for (let k = 0; k < N; k++) {
        const y = Y0 + k * H, a = y + 0.08, t = y + 1.2;
        const e0 = s0 + ch, e1 = s1 - ch;
        // white sill with chamfered ends
        cuad(pt(e0, 0.05, a), pt(e1, 0.05, a), pt(e1, 0.05, t), pt(e0, 0.05, t), 'liso', BLANCO);
        cuad(pt(s0, 0.9, a), pt(e0, 0.05, a), pt(e0, 0.05, t), pt(s0, 0.9, t), 'liso', BLANCO2);
        cuad(pt(e1, 0.05, a), pt(s1, 0.9, a), pt(s1, 0.9, t), pt(e1, 0.05, t), 'liso', BLANCO2);
        cuad(pt(s0, 0.9, t), pt(e0, 0.05, t), pt(e1, 0.05, t), pt(s1, 0.9, t), 'liso', BLANCO);
        cuad(pt(s0, 0.9, a), pt(e0, 0.05, a), pt(e1, 0.05, a), pt(s1, 0.9, a), 'liso', BLANCO2);
        vent(s0 + 0.03, s1 - 0.03, t, y + H - 0.05, VID[(k * 3 + bi * 2 + Math.floor(L)) % 5], nx);
      }
    });
    return { pt, bloque, vent };
  }

  // Main front: one wide bay between two pilasters
  fachada({ P: [0, 0], L: 11, u: [1, 0], n: [0, 1], cara: 'frente', nx: 5,
    cols: [[0.2, 1.1], [10.1, 10.98]], bays: [[1.1, 10.1]] });
  // Set-back sections on the right
  fachada({ P: [11, 2.6], L: 4.9, u: [1, 0], n: [0, 1], cara: 'frente', nx: 2,
    cols: [[4.1, 4.88]], bays: [[0.3, 4.1]] });
  fachada({ P: [15.9, 4.8], L: 9.5, u: [1, 0], n: [0, 1], cara: 'frente', nx: 2,
    cols: [[4.3, 5.1], [8.7, 9.48]], bays: [[0.3, 4.3], [5.1, 8.7]] });
  // Oblique left side
  const LL = Math.hypot(1.8, 15), ux = 1.8 / LL, uz = 15 / LL;
  const izq = fachada({ P: [0.01, 0], L: LL, u: [ux, uz], n: [uz, -ux], cara: null, nx: 3,
    cols: [[0.2, 1.0], [5.0, 5.8], [9.7, 10.5], [14.1, 14.95]],
    bays: [[1.0, 5.0], [5.8, 9.7], [10.5, 14.1]] });
  // Stepped back
  fachada({ P: [1.8, 15], L: 3.15, u: [1, 0], n: [0, -1], cara: 'fondo', nx: 1,
    cols: [[0.2, 0.9]], bays: [[0.9, 3.1]] });
  fachada({ P: [4.95, 15], L: 3.6, u: [0, 1], n: [1, 0], cara: 'izq', nx: 1,
    cols: [[2.7, 3.4]], bays: [[0.2, 2.7]] });
  fachada({ P: [4.95, 18.6], L: 7.7, u: [1, 0], n: [0, -1], cara: 'fondo', nx: 2,
    cols: [[0.2, 0.9], [3.6, 4.3], [6.98, 7.68]], bays: [[0.9, 3.6], [4.3, 6.98]] });
  fachada({ P: [12.65, 14.5], L: 10.45, u: [1, 0], n: [0, -1], cara: 'fondo', nx: 2,
    cols: [[4.8, 5.6], [9.63, 10.43]], bays: [[0.3, 4.8], [5.6, 9.63]] });

  // Right side: party wall with small service windows
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H;
    ventana('der', 7.6, 8.8, y + 1.2, y + 2.4, 25.4, { vidrio: VID[k % 4], marco: MARCO, saliente: 0.05 });
  }
  // Remaining parapets
  caja(25.15, 25.4, YR, YP, 5.06, 11, 'concreto', CAFE);
  caja(23.1, 25.15, YR, YP, 10.75, 11, 'concreto', CAFE);
  caja(22.85, 23.1, YR, YP, 10.75, 14.24, 'concreto', CAFE);
  caja(12.4, 12.65, YR, YP, 14.5, 18.34, 'concreto', CAFE);
  caja(10.75, 11, YR, YP, 0.26, 2.86, 'concreto', CAFE);
  caja(15.65, 15.9, YR, YP, 2.86, 5.06, 'concreto', CAFE);

  // ---------- ground floor: main front ----------
  pano('frente', 1.1, 10.1, 0, 4.2, 0.88, 'liso', OSC);
  const loc = [0xb5452f, 0xd8d2c4, 0x3f7a4a];
  rejilla(1.2, 10.0, 0.3, 3.0, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) {
      ventana('frente', a0, a1, 0.05, y1, 0.88, { vidrio: 0x2d353a, marco: 0x8c8c88, nx: 2, ny: 1 });
    } else {
      ventana('frente', a0, a1, y0, y1, 0.88, { vidrio: 0x46525a, marco: MARCO, nx: 2, ny: 1 });
      caja(a0 + 0.1, a1 - 0.1, 3.4, 4.0, 0.76, 0.9, 'liso', loc[i % 3]);
    }
  }, { margenX: 0.12, margenY: 0 });
  caja(1.1, 10.1, 3.1, 3.28, -0.7, 0.9, 'liso', 0xcfcabb);

  // Set-back ground floors
  ventana('frente', 11.5, 14.9, 0.4, 3.2, 3.5, { vidrio: 0x46525a, marco: MARCO, nx: 3, ny: 1 });
  ventana('frente', 16.4, 20.0, 0.4, 3.2, 5.7, { vidrio: 0x46525a, marco: MARCO, nx: 3, ny: 1 });
  ventana('frente', 21.2, 24.4, 0.4, 3.2, 5.7, { vidrio: 0x46525a, marco: MARCO, nx: 3, ny: 1 });

  // ---------- ground floor: left side, shops and dark entrance ----------
  [[1.0, 5.0], [5.8, 9.7], [10.5, 14.1]].forEach((b, i) => {
    const { pt, bloque, vent } = izq;
    cuad(pt(b[0], 0.88, 0), pt(b[1], 0.88, 0), pt(b[1], 0.88, 4.2), pt(b[0], 0.88, 4.2), 'liso', OSC);
    if (i === 2) {
      vent(b[0] + 0.7, b[1] - 0.7, 0.05, 3.0, 0x262c30, 2);
      bloque(b[0] + 0.5, b[1] - 0.5, 0.45, 0.9, 3.1, 3.35, 'concreto', CAFE2);
    } else {
      vent(b[0] + 0.15, b[1] - 0.15, 0.4, 2.9, 0x4a565e, 4);
      bloque(b[0] + 0.15, b[1] - 0.15, 0.7, 0.9, 0, 0.4, 'concreto', CAFE2);
      bloque(b[0], b[1], 0.06, 0.9, 3.0, 3.18, 'liso', 0xd9d5c8);
      bloque(b[0] + 0.3, b[1] - 0.3, 0.7, 0.9, 3.4, 4.0, 'liso', loc[i]);
    }
  });

  // ---------- ground floor: back ----------
  ventana('fondo', 6.0, 8.4, 0.9, 3.2, 17.7, { vidrio: 0x46525a, marco: MARCO, nx: 2, ny: 1 });
  ventana('fondo', 9.4, 11.7, 0.05, 2.9, 17.7, { vidrio: 0x2d353a, marco: MARCO, nx: 2, ny: 1 });
  ventana('fondo', 13.3, 17.1, 0.9, 3.2, 13.6, { vidrio: 0x46525a, marco: MARCO, nx: 3, ny: 1 });
  ventana('fondo', 18.6, 22.0, 0.9, 3.2, 13.6, { vidrio: 0x46525a, marco: MARCO, nx: 3, ny: 1 });

  // ---------- roof: lift/tank house and antennas ----------
  const YM = YR + 3.1;
  caja(12, 19.5, YR, YM, 6.6, 12.6, 'concreto', CAFE);
  caja(11.85, 19.65, YM, YM + 0.25, 6.45, 12.75, 'concreto', CAFE2);
  ventana('frente', 13, 14.6, YR + 1.5, YR + 2.5, 6.6, { vidrio: 0x3d4850, marco: MARCO });
  pano('izq', 8.6, 9.6, YR, YR + 2.1, 11.98, 'metal', 0x5d5a55);
  caja(4.5, 6.5, YR, YR + 0.6, 6, 8, 'concreto', 0x9a9489);
  caja(13.0, 13.08, YM + 0.2, 41.2, 7.4, 7.48, 'metal', 0x8d8f90);
  caja(12.5, 13.6, 40.8, 40.86, 7.41, 7.47, 'metal', 0x8d8f90);
  caja(12.7, 13.4, 40.4, 40.46, 7.41, 7.47, 'metal', 0x8d8f90);
  caja(15.2, 15.27, YM + 0.2, 40.9, 7.2, 7.27, 'metal', 0x8d8f90);
}
