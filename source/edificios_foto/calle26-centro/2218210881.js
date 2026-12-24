export const medidas = { ancho: 9.6, fondo: 11.3, alto: 21.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0, D = 11.3, H = 13.4;
  const GRIS = 0x9b978f, CLARO = 0xb9b5ab, OSC = 0x45474a, AMA = 0xd6b35c, AMA2 = 0xd9c47c;
  const VERDE = 0x2f6355, AZUL = 0x4d5b66, NEGRO = 0x232428, MARCO = 0x2b3030, MORADO = 0x5a4786;

  // ---------- main volumes ----------
  caja(0, W, 0, 3.25, 0, D, 'concreto', 0x6d6b68);
  caja(0, W, 3.25, H, 0.5, D, 'concreto', GRIS);
  const bays = [[0, 3.3], [5.5, W]];
  for (const [a, b] of bays) caja(a, b, 3.25, H, 0, 0.5, 'concreto', GRIS);

  // ---------- main facade: side bays ----------
  bays.forEach(([a, b], k) => {
    const w0 = a + 0.22, w1 = k === 0 ? b - 0.12 : b - 0.5;
    const m = (a + b) / 2;
    // top storey, almost continuous glazing
    ventana('frente', a + 0.12, m - 0.03, 11.7, 13.2, 0, {vidrio: VERDE, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', m + 0.03, b - 0.08, 11.7, 13.2, 0, {vidrio: VERDE, marco: MARCO, nx: 2, ny: 1});
    // concrete spandrel with joint
    pano('frente', a + 0.04, b - 0.04, 10.5, 11.6, -0.015, 'concreto', CLARO);
    pano('frente', m - 0.02, m + 0.02, 10.5, 11.6, -0.025, 'liso', 0x6e6b66);
    // storeys 4 and 3
    for (const [y0, y1] of [[8.72, 10.35], [6.12, 7.9]]) {
      const t = (w1 - w0) / 3;
      ventana('frente', w0, w0 + t, y0, y1, 0, {vidrio: AZUL, marco: MARCO, nx: 1, ny: 1});
      ventana('frente', w0 + t, w0 + 2 * t, y0, y1, 0, {vidrio: AZUL, marco: MARCO, nx: 1, ny: 2});
      ventana('frente', w0 + 2 * t, w1, y0, y1, 0, {vidrio: AZUL, marco: MARCO, nx: 1, ny: 1});
    }
    // storey 2, with security grille
    ventana('frente', w0, w1, 3.65, 5.3, 0, {vidrio: AZUL, marco: MARCO, nx: 10, ny: 4, grosor: 0.05});
    // yellow slab edges
    for (const y of [8.1, 5.45]) caja(a, b, y, y + 0.42, -0.1, 0, 'liso', AMA2);
    // narrow yellow edges beside the central recess
    const e0 = k === 0 ? b - 0.09 : a;
    pano('frente', e0, e0 + 0.09, 5.9, 10.45, -0.02, 'liso', AMA2);
  });

  // ---------- central recess: stair curtain wall ----------
  pano('frente', 3.3, 5.5, 3.25, 10.1, 0.48, 'liso', OSC);
  ventana('frente', 3.65, 5.15, 3.4, 10.0, 0.47, {vidrio: 0x2c6b4c, marco: 0x26332d, nx: 3, ny: 11, grosor: 0.05});
  caja(3.3, 5.5, 10.05, 10.6, 0.02, 0.5, 'liso', AMA2);
  caja(3.3, 5.5, 10.6, H + 0.08, -0.15, 0.5, 'liso', OSC);
  ventana('frente', 3.58, 5.22, 10.85, 13.2, -0.15, {vidrio: VERDE, marco: MARCO, nx: 2, ny: 3});

  // ---------- right facade ----------
  pano('der', 0, 1.65, 3.25, 10.5, W + 0.012, 'liso', AMA);
  for (const y of [8.1, 5.45]) caja(W, W + 0.05, y, y + 0.3, 0, D, 'liso', AMA);
  const altas = [[0.12, 1.95, 2], [2.4, 4.7, 3], [5.1, 7.4, 3], [7.75, 11.0, 4]];
  for (const [a, b, n] of altas)
    ventana('der', a, b, 11.55, 13.1, W, {vidrio: VERDE, marco: MARCO, nx: n, ny: 1});
  for (const [y0, y1] of [[8.72, 10.3], [6.12, 7.75], [3.65, 5.25]])
    for (const [a, b] of [[1.7, 4.3], [5.2, 7.5], [8.3, 10.7]])
      ventana('der', a, b, y0, y1, W, {vidrio: 0x35594f, marco: MARCO, nx: 3, ny: 1});
  pano('der', 0, D, 10.52, 10.57, W + 0.02, 'liso', 0x77736d);

  // ---------- back and left party wall ----------
  for (const [y0, y1] of [[11.7, 13.0], [8.8, 10.2], [6.2, 7.6], [3.7, 5.1]])
    for (const [a, b] of [[0.8, 2.8], [3.8, 5.2], [6.2, 8.2]])
      ventana('fondo', a, b, y0, y1, D - 0.07, {vidrio: AZUL, marco: MARCO, nx: 2, ny: 1, saliente: 0.05});

  // ---------- roof ----------
  techo(0.15, W - 0.1, 0.5, D - 0.1, H + 0.02, 'concreto', 0x85827c);
  caja(0, W + 0.06, H, H + 0.2, -0.08, 0.12, 'concreto', 0xc9c6bd);
  caja(0, 0.15, H, H + 0.2, 0.12, D, 'concreto', GRIS);
  caja(W - 0.12, W + 0.06, H, H + 0.2, 0.12, D, 'concreto', 0xc0bdb5);
  caja(0.15, W - 0.12, H, H + 0.2, D - 0.15, D, 'concreto', GRIS);
  // weathered gabled rooftop structure
  const gx0 = 1.6, gx1 = 7.4, gm = 4.0, gz0 = 7.0, gz1 = 11.1, BEI = 0xa08f74;
  caja(gx0, gx1, H, 14.2, gz0, gz1, 'concreto', BEI);
  for (const z of [gz0, gz1])
    cuad([gx0, 14.2, z], [gx1, 14.2, z], [gm, 15.5, z], [gm, 15.5, z], 'concreto', BEI);
  cuad([gx0, 14.2, gz0], [gx0, 14.2, gz1], [gm, 15.5, gz1], [gm, 15.5, gz0], 'liso', 0x8b8177);
  cuad([gm, 15.5, gz0], [gm, 15.5, gz1], [gx1, 14.2, gz1], [gx1, 14.2, gz0], 'liso', 0x8b8177);
  // black water tanks
  for (const [cx, cz] of [[1.5, 5.9], [5.2, 6.1], [6.6, 6.1]]) {
    const r = 0.55, y0 = 13.9, y1 = 15.1;
    caja(cx - 0.5, cx + 0.5, H, y0, cz - 0.5, cz + 0.5, 'concreto', 0x8a8378);
    for (let i = 0; i < 10; i++) {
      const p = i * Math.PI / 5, q = (i + 1) * Math.PI / 5;
      const ax = cx + r * Math.cos(p), az = cz + r * Math.sin(p);
      const bx = cx + r * Math.cos(q), bz = cz + r * Math.sin(q);
      cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], 'liso', 0x1d1e20);
      cuad([ax, y1, az], [bx, y1, bz], [cx, y1 + 0.18, cz], [cx, y1 + 0.18, cz], 'liso', 0x292a2d);
    }
  }
  // thin roof antennas
  caja(8.6, 8.64, H, 14.6, 0.3, 0.34, 'metal', 0x555555);
  caja(0.5, 0.54, H, 14.7, 1.0, 1.04, 'metal', 0x555555);

  // ---------- ground floor: enclosed terrace and shop ----------
  const zf = -1.0, xr = 9.5;
  caja(0, 4.4, 0, 2.8, zf, 0, 'liso', NEGRO);
  caja(5.5, xr, 0, 2.8, zf, 0, 'liso', NEGRO);
  caja(W, xr, 0, 2.8, 0, D, 'liso', NEGRO);
  caja(4.4, 5.5, 2.4, 2.8, zf, 0, 'liso', NEGRO);
  ventana('frente', 4.5, 5.4, 0.05, 2.3, 0, {vidrio: 0x26302f, marco: 0x111214, nx: 2, ny: 3});
  baranda('frente', 0.1, 2.3, 0.05, zf - 0.03, {alto: 2.45, color: 0x4a4c50, cada: 0.16});
  ventana('frente', 2.45, 4.25, 1.25, 2.35, zf, {vidrio: 0x3a4244, marco: 0x111214, nx: 3, ny: 1});
  baranda('frente', 2.4, 4.3, 0.05, zf - 0.03, {alto: 1.1, color: 0x4a4c50, cada: 0.16});
  pano('frente', 5.6, 7.15, 0.05, 2.5, zf - 0.015, 'metal', 0x4d4f52);
  baranda('frente', 5.6, 7.15, 0.05, zf - 0.04, {alto: 2.5, color: 0x9a9a98, cada: 0.13});
  ventana('frente', 7.3, 9.4, 1.2, 2.5, zf, {vidrio: 0x39453f, marco: 0x111214, nx: 3, ny: 1});
  aviso('frente', 7.65, 9.05, 1.5, 2.2, zf - 0.08, "Pola's", {fondo: 0x20251f, tinta: 0xe9e4d0});
  baranda('frente', 7.3, 9.4, 0.05, zf - 0.03, {alto: 1.1, color: 0x4a4c50, cada: 0.15});
  // side: dark glass above black railing
  for (let i = 0; i < 5; i++) {
    const a = -0.9 + i * 2.42;
    ventana('der', a, a + 2.3, 1.3, 2.5, xr, {vidrio: 0x2c3433, marco: 0x111214, nx: 3, ny: 1});
    baranda('der', a, a + 2.3, 0.05, xr + 0.03, {alto: 1.2, color: 0x4a4c50, cada: 0.16});
  }
  // sheet canopy on both street sides
  const CAN = 0x77787a, yb = 2.8, yt = 3.3;
  inclinado(0, W, yb, -1.4, yt, 0, 'metal', CAN);
  cuad([W, yt, 0], [W, yb, -1.4], [9.58, yb, -1.4], [9.58, yb, 0], 'metal', CAN);
  cuad([W, yt, 0], [9.58, yb, 0], [9.58, yb, D], [W, yt, D], 'metal', CAN);
  caja(0, 9.6, 2.7, 2.82, -1.44, -1.38, 'metal', 0x505154);
  caja(9.54, 9.6, 2.7, 2.82, -1.38, D, 'metal', 0x505154);
  cuad([0, 2.79, -1.4], [9.58, 2.79, -1.4], [9.58, 2.79, 0], [0, 2.79, 0], 'liso', 0x3a3b3d);
  for (let i = 1; i < 12; i++) {
    const x = i * 0.75;
    cuad([x, yb + 0.02, -1.4], [x + 0.04, yb + 0.02, -1.4], [x + 0.04, yt + 0.02, 0], [x, yt + 0.02, 0], 'metal', 0x5f6062);
  }

  // ---------- rooftop billboard: V of two oblique faces ----------
  const Y0 = 17.6, Y1 = 21.7;
  const barra = (p, q, g, c) => {
    const h = g / 2;
    cuad([p[0], p[1] - h, p[2]], [q[0], q[1] - h, q[2]], [q[0], q[1] + h, q[2]], [p[0], p[1] + h, p[2]], 'metal', c);
    cuad([p[0] - h, p[1], p[2] - h], [q[0] - h, q[1], q[2] - h], [q[0] + h, q[1], q[2] + h], [p[0] + h, p[1], p[2] + h], 'metal', c);
  };
  caja(2.72, 3.28, H, 17.5, 4.72, 5.28, 'metal', MORADO);
  caja(2.5, 3.5, H, H + 0.25, 4.5, 5.5, 'metal', 0x4a3c6c);
  caja(1.42, 1.68, 16.9, Y1, 0.38, 0.5, 'metal', 0x2a2c33);

  const A = [1.65, 0.42], B = [5.75, 10.0], C = [1.45, 0.42], E = [0.75, 10.0];
  const L = Math.sqrt((B[0] - A[0]) ** 2 + (B[1] - A[1]) ** 2);
  const nx = (B[1] - A[1]) / L, nz = -(B[0] - A[0]) / L;
  const P = (u, v, o) => [A[0] + (B[0] - A[0]) * u + nx * o, Y0 + (Y1 - Y0) * v, A[1] + (B[1] - A[1]) * u + nz * o];
  const R = (u0, u1, v0, v1, o, c) => cuad(P(u0, v0, o), P(u1, v0, o), P(u1, v1, o), P(u0, v1, o), 'liso', c);

  R(0, 1, 0, 1, 0, 0x0c1b2c);
  R(0.01, 0.99, 0.28, 0.72, 0.02, 0x12364f);
  R(0.03, 0.78, 0.42, 0.6, 0.03, 0x1d5f86);
  for (let i = 0; i < 12; i++) R(0.04 + i * 0.06, 0.055 + i * 0.06, 0.58, 0.62, 0.04, 0xbfe6f5);
  // horse and rider silhouette
  R(0.14, 0.3, 0.36, 0.58, 0.05, 0x0a1822);
  R(0.27, 0.33, 0.5, 0.74, 0.05, 0x0a1822);
  R(0.19, 0.24, 0.56, 0.8, 0.05, 0x0a1822);
  R(0.15, 0.17, 0.22, 0.38, 0.05, 0x0a1822);
  R(0.27, 0.29, 0.22, 0.38, 0.05, 0x0a1822);
  // singer: face and hat
  R(0.54, 0.62, 0.56, 0.78, 0.05, 0xb98468);
  R(0.49, 0.67, 0.77, 0.83, 0.06, 0x08090c);
  R(0.535, 0.625, 0.82, 0.94, 0.06, 0x08090c);

  // pixel lettering that follows the oblique panel
  const F = {
    M: '57755', I: '72227', P: '75744', R: '65655', O: '75557', E: '74647', S: '74717', A: '75755',
    Y: '55222', N: '65555', J: '11157', Z: '71247', T: '72222', U: '55557', L: '44447', B: '65656',
    '3': '71717', '2': '71747', '1': '26227', '8': '75757', '6': '74757'
  };
  const texto = (s, u0, u1, v0, v1, o, c) => {
    const du = (u1 - u0) / (s.length * 4 - 1), dv = (v1 - v0) / 5;
    for (let k = 0; k < s.length; k++) {
      const g = F[s[k]];
      if (!g) continue;
      for (let r = 0; r < 5; r++) {
        const n = Number(g[r]);
        let i = 0;
        while (i < 3) {
          if (n & (4 >> i)) {
            let j = i;
            while (j < 3 && (n & (4 >> j))) j++;
            const u = u0 + (k * 4 + i) * du;
            R(u, u + (j - i) * du, v1 - (r + 1) * dv, v1 - r * dv, o, c);
            i = j;
          } else i++;
        }
      }
    }
  };
  texto('MI', 0.5, 0.56, 0.45, 0.56, 0.08, 0xf2f2f2);
  texto('PROMESA', 0.45, 0.74, 0.25, 0.42, 0.08, 0xf2f2f2);
  texto('YEISON JIMENEZ', 0.41, 0.77, 0.07, 0.18, 0.08, 0xf2f2f2);
  R(0.03, 0.38, 0.05, 0.22, 0.05, 0xe8edf0);
  R(0.034, 0.376, 0.06, 0.21, 0.06, 0x0c1b2c);
  texto('321 383 6621', 0.05, 0.36, 0.085, 0.185, 0.08, 0xffffff);
  texto('JULIO 26', 0.81, 0.96, 0.88, 0.95, 0.08, 0xffffff);
  texto('TUBOLETA', 0.81, 0.96, 0.07, 0.15, 0.08, 0xffffff);
  // QR code
  const q0 = 0.805, q1 = 0.965, r0 = 0.22, r1 = 0.8, N = 13;
  R(q0, q1, r0, r1, 0.05, 0xf4f4f4);
  const qu = (q1 - q0) / (N + 2), qv = (r1 - r0) / (N + 2);
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const fx = i < 5 ? i : i > 7 ? 12 - i : -1, fy = j < 5 ? j : j > 7 ? 12 - j : -1;
    const eye = fx >= 0 && fy >= 0 && !(i > 7 && j < 5);
    const on = eye
      ? (fx === 0 || fy === 0 || fx === 4 || fy === 4 || (fx === 2 && fy === 2))
      : ((i * 7 + j * 5 + i * j) % 3 === 0);
    if (on) R(q0 + (i + 1) * qu, q0 + (i + 2) * qu, r0 + (j + 1) * qv, r0 + (j + 2) * qv, 0.07, 0x101114);
  }

  // left face: pale advertisement
  const Q = (u, y, o) => [C[0] + (E[0] - C[0]) * u - o, y, C[1] + (E[1] - C[1]) * u];
  const S = (u0, u1, v0, v1, o, c) => {
    const a = Y0 + (Y1 - Y0) * v0, b = Y0 + (Y1 - Y0) * v1;
    cuad(Q(u0, a, o), Q(u1, a, o), Q(u1, b, o), Q(u0, b, o), 'liso', c);
  };
  S(0, 1, 0, 1, 0, 0xd5d6d6);
  S(0.03, 0.97, 0.05, 0.3, 0.03, 0x8b9299);
  S(0.1, 0.5, 0.5, 0.75, 0.03, 0xaab0b5);

  // steel frame, catwalks and braces
  const T = (u, y, o) => { const p = P(u, 0, o); return [p[0], y, p[2]]; };
  for (const y of [16.9, 17.5]) {
    barra(T(0, y, 0), T(1, y, 0), 0.14, MORADO);
    barra(Q(0, y, 0), Q(1, y, 0), 0.14, MORADO);
  }
  barra(T(0, 16.9, 0.7), T(1, 16.9, 0.7), 0.1, MORADO);
  barra(Q(0, 16.9, 0.6), Q(1, 16.9, 0.6), 0.1, MORADO);
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    barra(T(u, 16.9, 0), T(u, 16.9, 0.7), 0.07, MORADO);
    barra(T(u, 16.9, 0.7), T(u, 17.5, 0), 0.06, MORADO);
    barra(Q(u, 16.9, 0), Q(u, 16.9, 0.6), 0.07, MORADO);
    barra(T(u, 16.9, 0), T(u, 17.6, 0), 0.07, MORADO);
    barra(Q(u, 16.9, 0), Q(u, 17.6, 0), 0.07, MORADO);
    if (i < 10) {
      barra(T(u, 16.9, 0), T(u + 0.1, 17.5, 0), 0.06, MORADO);
      barra(Q(u, 16.9, 0), Q(u + 0.1, 17.5, 0), 0.06, MORADO);
    }
    if (i % 2 === 0) {
      barra(T(u, 17.0, 0), Q(u, 17.0, 0), 0.12, MORADO);
      barra(T(u, 21.5, 0), Q(u, 21.5, 0), 0.08, MORADO);
    }
  }
  // spine beam on the column and raking struts
  barra([1.55, 17.0, 0.45], [3.2, 17.0, 9.95], 0.3, MORADO);
  caja(1.1, 3.75, 16.85, 17.15, 4.85, 5.15, 'metal', MORADO);
  barra([3, 15.4, 5], T(0.2, 16.9, 0), 0.14, MORADO);
  barra([3, 15.4, 5], T(0.8, 16.9, 0), 0.14, MORADO);
  barra([3, 15.4, 5], Q(0.2, 16.9, 0), 0.14, MORADO);
  barra([3, 15.4, 5], Q(0.8, 16.9, 0), 0.14, MORADO);
}
