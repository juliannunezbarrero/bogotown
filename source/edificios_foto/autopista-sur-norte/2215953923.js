export const medidas = { ancho: 28.2, fondo: 51.2, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0xa9abb0, PANEL2 = 0xb1b3b7, JUNTA = 0x74777c, BANDA = 0x2e2724;
  const VIDRIO = 0x2b3438, MARCO = 0xb4b8bb, PIEDRA = 0x77746f, LETRA = 0xe4e6e8;
  const H = 8.6, ROOF = 8.1, ZF = 1.05, ZB = 51.0, ZC = 9.5, XC = 18.6;
  const XR = z => 25.6 + (z - 3) * 2.3 / 48.2;
  const XL = z => 1.5 - (z - 1) * 1.4 / 50.2;

  // Wall helper: s runs along the wall, o is the offset outwards
  function muro(A, B){
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const P = (s, y, o) => [A[0] + ux * s + nx * o, y, A[1] + uz * s + nz * o];
    const q = (s0, s1, y0, y1, o, mat, col) =>
      cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), mat, col);
    const b = (s0, s1, y0, y1, o0, o1, mat, col) => {
      q(s0, s1, y0, y1, o1, mat, col);
      q(s0, s1, y0, y1, o0, mat, col);
      cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), mat, col);
      cuad(P(s1, y0, o0), P(s1, y0, o1), P(s1, y1, o1), P(s1, y1, o0), mat, col);
      cuad(P(s0, y1, o0), P(s1, y1, o0), P(s1, y1, o1), P(s0, y1, o1), mat, col);
      cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), mat, col);
    };
    // recessed window with frame and mullions
    const v = (s0, s1, y0, y1, n, m) => {
      const g = 0.07;
      q(s0, s1, y0, y1, -0.2, 'vidrio', VIDRIO);
      for (let i = 0; i <= n; i++){
        const c = s0 + (s1 - s0 - g) * i / n;
        b(c, c + g, y0, y1, -0.21, -0.1, 'metal', MARCO);
      }
      for (let j = 0; j <= m; j++){
        const c = y0 + (y1 - y0 - g) * j / m;
        b(s0, s1, c, c + g, -0.21, -0.11, 'metal', MARCO);
      }
    };
    // wall strip with real openings [s0, s1, y0, y1, nx, ny]
    const fila = (s0, s1, y0, y1, hs, col) => {
      let c = s0;
      for (const h of hs){
        if (h[0] > c + 0.001) b(c, h[0], y0, y1, -0.3, 0, 'liso', col);
        if (h[2] > y0 + 0.001) b(h[0], h[1], y0, h[2], -0.3, 0, 'liso', col);
        if (h[3] < y1 - 0.001) b(h[0], h[1], h[3], y1, -0.3, 0, 'liso', col);
        if (h[4] > 0) v(h[0], h[1], h[2], h[3], h[4], h[5]);
        c = h[1];
      }
      if (c < s1 - 0.001) b(c, s1, y0, y1, -0.3, 0, 'liso', col);
    };
    const jh = (s0, s1, y) => q(s0, s1, y - 0.02, y + 0.02, 0.015, 'liso', JUNTA);
    const jv = (s, y0, y1) => q(s - 0.02, s + 0.02, y0, y1, 0.015, 'liso', JUNTA);
    return { L, P, q, b, v, fila, jh, jv };
  }

  // thick line drawn on a wall
  function trazo(M, s0, y0, s1, y1, t, o, col){
    const ds = s1 - s0, dy = y1 - y0, l = Math.sqrt(ds * ds + dy * dy);
    const a = -dy / l * t / 2, c = ds / l * t / 2;
    cuad(M.P(s0 - a, y0 - c, o), M.P(s1 - a, y1 - c, o), M.P(s1 + a, y1 + c, o), M.P(s0 + a, y0 + c, o), 'metal', col);
  }
  function logo(M, s, y, rx, ry, o){
    const N = 20, k = 0.84;
    for (let i = 0; i < N; i++){
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      cuad(M.P(s + rx * Math.cos(a), y + ry * Math.sin(a), o),
           M.P(s + rx * Math.cos(b), y + ry * Math.sin(b), o),
           M.P(s + rx * k * Math.cos(b), y + ry * k * Math.sin(b), o),
           M.P(s + rx * k * Math.cos(a), y + ry * k * Math.sin(a), o), 'metal', LETRA);
    }
    const t = rx * 0.2;
    trazo(M, s - rx * 0.5, y - ry * 0.68, s - rx * 0.2, y + ry * 0.8, t, o, LETRA);
    trazo(M, s + rx * 0.2, y - ry * 0.8, s + rx * 0.5, y + ry * 0.68, t, o, LETRA);
    trazo(M, s - rx * 0.35, y - ry * 0.16, s + rx * 0.35, y + ry * 0.16, t, o, LETRA);
  }
  function hyundai(M, s0, s1, y0, y1, o){
    const G = [
      [[0, 0, 0, 1], [1, 0, 1, 1], [0, .5, 1, .5]],
      [[0, 1, 0, .5], [1, 1, 1, .5], [0, .5, 1, .5], [.5, .5, .5, 0]],
      [[0, 0, 0, 1], [1, 0, 1, 1], [0, 0, 1, 0]],
      [[0, 0, 0, 1], [1, 0, 1, 1], [0, 1, 1, 0]],
      [[0, 0, 0, 1], [1, .12, 1, .88], [0, 0, .9, 0], [0, 1, .9, 1]],
      [[0, 0, 0, 1], [1, 0, 1, 1], [0, 1, 1, 1], [0, .4, 1, .4]],
      [[0, 0, 0, 1]]
    ];
    const paso = (s1 - s0) / 6.3, w = paso * 0.66, t = 0.1;
    G.forEach((g, i) => {
      for (const l of g)
        trazo(M, s0 + i * paso + l[0] * w, y0 + l[1] * (y1 - y0), s0 + i * paso + l[2] * w, y0 + l[3] * (y1 - y0), t, o + 0.002 * g.indexOf(l), LETRA);
    });
  }

  // ---------- Solid core ----------
  caja(1.75, 18.5, 0, 8.0, 1.37, 9.7, 'liso', 0x3a3d40);
  caja(1.75, 25.5, 0, 8.0, 9.6, 50.65, 'liso', 0x3a3d40);

  // ---------- Main facade ----------
  const F = muro([1.5, ZF], [XC, ZF]);
  const fx = 1.5, pv = ZF + 0.2;
  F.b(0, F.L, 4.05, H, -0.3, 0, 'liso', PANEL);
  F.fila(0, F.L, 0, 4.05, [
    [0.4, 1.7, 0.15, 4.05, 0, 0],
    [2.4, 7.1, 0.15, 4.05, 0, 0],
    [7.9, 12.2, 0, 4.05, 0, 0],
    [12.8, 16.3, 0.15, 4.05, 0, 0]
  ], PANEL2);
  const op = { vidrio: VIDRIO, marco: MARCO, grosor: 0.06, saliente: 0.08 };
  for (const [a, b, n] of [[0.4, 1.7, 1], [2.4, 7.1, 4], [12.8, 16.3, 3]]){
    ventana('frente', fx + a, fx + b, 0.15, 2.55, pv, { ...op, nx: n, ny: 1 });
    ventana('frente', fx + a, fx + b, 2.55, 4.05, pv, { ...op, nx: n, ny: 1 });
    F.q(a + 0.06, b - 0.06, 1.12, 1.36, -0.185, 'liso', 0x93a09f);
  }
  // entrance: dark portal projecting from the wall
  ventana('frente', fx + 7.9, fx + 12.2, 3.2, 4.05, pv, { ...op, nx: 3, ny: 1 });
  ventana('frente', fx + 9.0, fx + 11.75, 0.02, 2.8, pv, { ...op, marco: 0x3a3533, nx: 4, ny: 1 });
  F.b(7.9, 9.0, 0, 3.25, -0.25, 0.25, 'liso', BANDA);
  F.b(11.75, 12.2, 0, 3.25, -0.25, 0.25, 'liso', BANDA);
  F.b(9.0, 11.75, 2.8, 3.25, -0.25, 0.25, 'liso', BANDA);
  logo(F, 8.45, 2.2, 0.24, 0.13, 0.265);
  aviso('frente', fx + 8.05, fx + 8.85, 1.75, 1.95, ZF - 0.265, 'HYUNDAI', { fondo: BANDA, tinta: LETRA });
  aviso('frente', fx + 12.9, fx + 13.9, 2.85, 3.15, pv - 0.09, '127A - 08', { fondo: 0x2b3438, tinta: 0xf0f0f0 });
  F.q(12.38, 12.62, 2.1, 2.34, 0.02, 'liso', 0xe0c22c);
  // cladding joints
  for (const y of [7.34, 6.2, 4.8]) F.jh(0, F.L, y);
  for (let s = F.L; s > 0.3; s -= 2.28) F.jv(s, 4.05, H);
  // dark sign band
  F.b(1.7, F.L, 6.2, 7.34, 0, 0.06, 'liso', BANDA);
  logo(F, 4.75, 6.77, 0.74, 0.4, 0.09);
  hyundai(F, 5.8, 9.2, 6.52, 7.02, 0.09);

  // ---------- Curved glazed corner ----------
  const N = 16, RX = XR(ZC) - XC, RZ = ZC - ZF, pts = [];
  for (let i = 0; i <= N; i++){
    const a = i * Math.PI / 2 / N;
    pts.push([XC + RX * Math.sin(a), ZC - RZ * Math.cos(a)]);
  }
  for (let i = 0; i < N; i++){
    const M = muro(pts[i], pts[i + 1]), L = M.L;
    M.b(0, L, 4.8, H, -0.3, 0, 'liso', PANEL);
    M.b(0, L, 0, 0.35, -0.3, 0, 'concreto', PIEDRA);
    M.q(0, L, 0.35, 4.8, -0.15, 'vidrio', VIDRIO);
    M.q(0, L, 1.12, 1.36, -0.135, 'liso', 0x93a09f);
    M.b(0, L, 2.52, 2.59, -0.16, -0.06, 'metal', MARCO);
    M.b(0, L, 4.72, 4.8, -0.16, -0.06, 'metal', MARCO);
    M.b(0, L, 0.35, 0.42, -0.16, -0.06, 'metal', MARCO);
    if (i % 2 === 0) M.b(0, 0.07, 0.35, 4.8, -0.16, -0.05, 'metal', MARCO);
    M.jh(0, L, 7.34);
    M.jh(0, L, 6.2);
    if (i % 4 === 0) M.jv(0.02, 4.8, H);
  }

  // ---------- Right side facade ----------
  const R = muro([XR(ZC), ZC], [XR(ZB), ZB]);
  R.b(0, R.L, 4.8, H, -0.3, 0, 'liso', PANEL);
  R.b(0, 0.9, 0, 4.8, -0.3, 0, 'liso', PANEL2);
  // recessed bay: blinds above, glass below
  R.v(0.9, 5.3, 0.1, 2.4, 4, 1);
  R.b(0.9, 5.3, 0, 0.1, -0.3, 0, 'concreto', PIEDRA);
  R.v(0.9, 1.5, 2.4, 4.8, 1, 1);
  R.b(1.5, 5.3, 2.4, 4.8, -0.3, -0.15, 'liso', 0xc6c8c9);
  for (let i = 1; i < 4; i++) R.q(1.5 + i * 0.95 - 0.02, 1.5 + i * 0.95 + 0.02, 2.4, 4.8, -0.135, 'liso', 0x8d9093);
  // two-storey solid stretch
  R.fila(5.3, 18.5, 0, 2.5, [
    [6.5, 8.8, 0.4, 1.9, 2, 1],
    [11.0, 14.5, 0.1, 2.2, 3, 1],
    [14.8, 18.3, 0.1, 2.2, 3, 1]
  ], PANEL);
  R.fila(5.3, 18.5, 2.5, 4.8, [
    [6.4, 8.5, 3.2, 4.65, 2, 1],
    [10.2, 12.6, 3.2, 4.65, 2, 1],
    [13.4, 14.3, 4.1, 4.6, 1, 1],
    [14.7, 16.3, 4.1, 4.6, 2, 1]
  ], PANEL);
  // rear showroom bays
  R.fila(18.5, R.L, 0, 4.8, [
    [19.2, 25.1, 0.1, 3.6, 4, 2],
    [26.2, 31.2, 0.1, 3.6, 4, 2],
    [33.5, 40.7, 0.1, 3.6, 5, 2]
  ], PANEL2);
  for (const y of [7.34, 6.2, 4.8]) R.jh(0, R.L, y);
  R.jh(5.3, 18.5, 2.5);
  for (let s = 0.03; s < R.L; s += 2.3) R.jv(s, 4.8, H);
  for (const s of [5.33, 9.5, 12.95]) R.jv(s, 2.5, 4.8);
  for (const s of [5.33, 9.9]) R.jv(s, 0, 2.5);
  R.b(0.2, 18.4, 6.2, 7.34, 0, 0.06, 'liso', BANDA);
  logo(R, 1.75, 6.77, 0.74, 0.4, 0.09);
  hyundai(R, 2.8, 6.2, 6.52, 7.02, 0.09);

  // ---------- Back (inferred) ----------
  const B = muro([XR(ZB), ZB], [XL(ZB), ZB]);
  B.b(0, B.L, 4.8, H, -0.3, 0, 'liso', PANEL);
  B.fila(0, B.L, 0, 4.8, [
    [3, 6, 3.2, 4.5, 3, 1],
    [9, 12, 3.2, 4.5, 3, 1],
    [21, 24, 3.2, 4.5, 3, 1]
  ], PANEL);
  B.b(14, 18.5, 0, 3.6, 0, 0.05, 'metal', 0x7d8286);
  for (let y = 0.4; y < 3.5; y += 0.4) B.q(14, 18.5, y - 0.015, y + 0.015, 0.06, 'liso', 0x5e6266);
  B.b(21.5, 22.5, 0, 2.2, 0, 0.05, 'metal', 0x5e6266);
  for (const y of [7.34, 6.2, 4.8]) B.jh(0, B.L, y);
  for (let s = 2.3; s < B.L; s += 2.3) B.jv(s, 4.8, H);

  // ---------- Left side (inferred) ----------
  const I = muro([XL(ZB), ZB], [XL(ZF), ZF]);
  I.b(0, I.L, 4.8, H, -0.3, 0, 'liso', PANEL);
  const hs = [];
  for (let k = 0; k < 7; k++) hs.push([4 + k * 6.4, 7 + k * 6.4, 3.1, 4.5, 3, 1]);
  I.fila(0, I.L, 0, 4.8, hs, PANEL);
  for (const y of [7.34, 6.2, 4.8]) I.jh(0, I.L, y);
  for (let s = 2.3; s < I.L; s += 2.3) I.jv(s, 4.8, H);

  // ---------- Roof, sunk behind the parapet ----------
  const TE = 0x8b8c8a;
  cuad([XL(ZF) + 0.1, ROOF, ZF + 0.1], [XC, ROOF, ZF + 0.1], [XC, ROOF, ZC], [XL(ZC) + 0.1, ROOF, ZC], 'concreto', TE);
  cuad([XL(ZC) + 0.1, ROOF, ZC], [XR(ZC) - 0.1, ROOF, ZC], [XR(ZB) - 0.1, ROOF, ZB - 0.1], [XL(ZB) + 0.1, ROOF, ZB - 0.1], 'concreto', TE);
  for (let i = 0; i < N; i += 2){
    const p = k => [XC + (pts[k][0] - XC) * 0.985, ROOF, ZC + (pts[k][1] - ZC) * 0.985];
    cuad([XC, ROOF, ZC], p(i), p(i + 1), p(i + 2), 'concreto', TE);
  }
  // skylights and low equipment
  for (let k = 0; k < 4; k++){
    const z = 14 + k * 8.5;
    caja(8, 18, 7.95, 8.3, z, z + 1.6, 'metal', 0x9a9ea1);
    techo(8.15, 17.85, z + 0.15, z + 1.45, 8.32, 'vidrio', 0x6f8088);
  }
  caja(20.5, 22.5, 7.95, 8.58, 39, 41, 'metal', 0xa4a7a8);
  caja(20.5, 22.5, 7.95, 8.58, 43, 45, 'metal', 0xa4a7a8);
  caja(4, 5.6, 7.95, 8.5, 30, 32, 'metal', 0xa4a7a8);

  // small floodlights on the parapet
  for (const s of [0.6, 7.2]) F.b(s, s + 0.28, 8.55, 8.75, -0.2, 0.15, 'metal', 0x303234);
  const M4 = muro(pts[4], pts[5]);
  M4.b(0.1, 0.38, 8.55, 8.75, -0.2, 0.15, 'metal', 0x303234);
}
