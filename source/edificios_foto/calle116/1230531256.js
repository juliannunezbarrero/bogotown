export const medidas = { ancho: 28.2, fondo: 10.2, alto: 12.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xab8570, LADP = 0x96654c, CREMA = 0xcdc5b2, MARCO = 0xd3d3cd, NEGRO = 0x1c1c1e;
  const ROJO = 0xb3202a, CORT = 0xa49c88, OSC = 0x2b2927;
  const X0 = 0.15, X1 = 23.2, P = -0.5, W = -0.3, ZB = 2.0;
  const X = t => X0 + t * (X1 - X0);

  // ---------- Massing ----------
  caja(2.5, 16, 0, 9.55, 1.25, 5.1, 'concreto', 0x8f877b);
  const banda = (y0, y1, mat, col) => {
    caja(X0, X1, y0, y1, P, 0.3, mat, col);
    caja(X1 - 1, X1, y0, y1, 0.3, ZB, mat, col);
  };
  const franja = (y0, y1) => {
    caja(X0, X1 - 0.2, y0, y1, W, 0.3, 'liso', CREMA);
    caja(X1 - 1, X1 - 0.2, y0, y1, 0.3, ZB, 'liso', CREMA);
  };
  banda(2.9, 3.6, 'concreto', CREMA);
  banda(3.6, 4.6, 'ladrillo', LAD);
  franja(4.6, 6.15);
  banda(6.15, 6.7, 'concreto', CREMA);
  banda(6.7, 7.6, 'ladrillo', LAD);
  franja(7.6, 9.15);
  banda(9.15, 9.6, 'concreto', CREMA);

  // Parapet
  caja(X0, X1, 9.6, 10.15, P, -0.25, 'ladrillo', LAD);
  caja(X0, X0 + 0.2, 9.6, 10.15, -0.25, 0.3, 'ladrillo', LAD);
  caja(X1 - 0.2, X1, 9.6, 10.15, -0.25, ZB, 'ladrillo', LAD);
  caja(X0, X1, 10.15, 10.2, P, -0.22, 'concreto', 0x9c8d7f);
  caja(X1 - 0.23, X1, 10.15, 10.2, -0.22, ZB, 'concreto', 0x9c8d7f);

  // Oblique party wall (left) and oblique back wall
  const A = [4.3, 9.95], B = [X1, ZB], L = [X0, 0.3];
  cuad([L[0], 0, L[1]], [A[0], 0, A[1]], [A[0], 10.2, A[1]], [L[0], 10.2, L[1]], 'ladrillo', LADP);
  cuad([A[0], 0, A[1]], [B[0], 0, B[1]], [B[0], 10.2, B[1]], [A[0], 10.2, A[1]], 'ladrillo', LADP);
  // Roof
  cuad([L[0], 9.61, L[1]], [X1, 9.61, 0.3], [B[0], 9.61, B[1]], [A[0], 9.61, A[1]], 'concreto', 0x85817a);

  // Back wall slabs and windows
  const atras = (s0, s1, y0, y1, o, mat, col) => {
    const q = (s, y) => [A[0] + (B[0] - A[0]) * s + 0.388 * o, y, A[1] + (B[1] - A[1]) * s + 0.922 * o];
    cuad(q(s0, y0), q(s1, y0), q(s1, y1), q(s0, y1), mat, col);
  };
  for (const y of [3.0, 6.2, 9.2]) atras(0.005, 0.995, y, y + 0.35, 0.015, 'concreto', 0xa9a294);
  for (const y of [1.2, 4.6, 7.7]) {
    for (let i = 0; i < 5; i++) {
      const s = 0.08 + i * 0.185;
      atras(s - 0.004, s + 0.089, y - 0.08, y + 1.28, 0.025, 'metal', MARCO);
      atras(s, s + 0.041, y, y + 1.2, 0.045, 'vidrio', 0x59646a);
      atras(s + 0.044, s + 0.085, y, y + 1.2, 0.045, 'vidrio', 0x59646a);
    }
  }

  // ---------- Upper windows ----------
  const fila = (ts, nxs, y0, y1, vidrio) => {
    for (let i = 0; i < ts.length - 1; i++) {
      const a = X(ts[i]) + 0.07;
      const b = (i === ts.length - 2 ? X1 - 0.2 : X(ts[i + 1])) - 0.07;
      ventana('frente', a, b, y0 + 0.04, y1 - 0.04, W, {vidrio: vidrio[i % vidrio.length], marco: MARCO, grosor: 0.06, saliente: 0.06, nx: nxs[i], ny: 1});
      caja(a, b, y1 - 0.4, y1 - 0.35, W - 0.06, W, 'metal', MARCO);
      if (i > 0) caja(X(ts[i]) - 0.08, X(ts[i]) + 0.08, y0, y1, W - 0.12, W, 'liso', CREMA);
    }
  };
  fila([0, 0.23, 0.393, 0.567, 0.748, 1], [5, 3, 3, 3, 4], 7.6, 9.15, [0xa3a9a8, 0x9aa1a1, 0x8f9798, 0xa7acaa, 0x98a2a5]);
  fila([0, 0.14, 0.276, 0.428, 0.67, 0.91, 1], [2, 3, 2, 3, 3, 1], 4.6, 6.15, [0x4a5558, 0x5c5a50, 0x6d7678, 0x384245, 0x343d40, 0x465054]);
  ventana('der', W + 0.05, ZB - 0.06, 7.64, 9.11, X1 - 0.2, {vidrio: 0x98a2a5, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});

  // Burger Maker sign on the right side
  caja(X1 - 0.2, X1 + 0.06, 3.7, 6.25, -0.48, 1.95, 'liso', NEGRO);
  aviso('der', -0.44, 1.9, 4.2, 5.9, X1 + 0.075, 'BURGER Maker', {fondo: NEGRO, tinta: 0xf0f0f0});

  // ---------- Ground floor ----------
  const col = (t0, t1, z1) => caja(X(t0), X(t1), 0, 2.9, -0.12, z1, 'liso', CREMA);
  caja(X0, X(0.025), 0, 2.9, -0.12, 0.3, 'liso', CREMA);
  col(0.21, 0.233, 1.25);
  col(0.38, 0.405, 1.25);
  col(0.617, 0.654, 0.3);
  col(0.82, 0.855, 0.3);
  col(0.97, 1, 0.3);
  caja(X1 - 0.3, X1, 0, 2.9, 0.3, ZB, 'liso', CREMA);
  // Recessed shops
  const s1 = X(0.025), s1b = X(0.21), s2 = X(0.233), s2b = X(0.38);
  caja(s1, s2b, 2.8, 2.9, 0.25, 1.25, 'liso', 0xb9b2a2);
  pano('frente', s1, s1b, 0, 2.85, 1.2, 'liso', OSC);
  pano('frente', s2, s2b, 0, 2.85, 1.2, 'liso', OSC);
  cuad([s1, 0, 0.3], [s1, 0, 1.2], [s1, 2.85, 1.2], [s1, 2.85, 0.3], 'liso', CREMA);
  techo(s1, s2b, 0, 1.2, 0.03, 'concreto', 0x8c8780);
  ventana('frente', s1 + 0.1, s1 + 1.7, 0.1, 2.6, 1.2, {vidrio: 0x3b4240, marco: 0x8b8f90, nx: 2, ny: 1});
  ventana('frente', s1b - 1.4, s1b - 0.1, 0.9, 2.6, 1.2, {vidrio: 0x525a58, marco: 0x8b8f90, nx: 2, ny: 1});
  caja(s1b - 1.5, s1b, 0, 0.85, 1.0, 1.25, 'liso', 0xb8b0a0);
  // Drinks fridge and counter
  caja(s1 + 0.15, s1 + 0.85, 0, 1.9, 0.55, 1.2, 'metal', 0x9a9d9e);
  pano('frente', s1 + 0.22, s1 + 0.78, 0.3, 1.6, 0.54, 'vidrio', 0x4b5a60);
  // Technology shop
  ventana('frente', s2 + 0.1, s2 + 1.5, 0.9, 2.4, 1.2, {vidrio: 0x3d4a55, marco: 0x9a9d9e, nx: 2, ny: 2});
  caja(s2, s2 + 1.6, 0, 0.85, 0.7, 1.25, 'liso', 0xc9c6bf);
  pano('frente', s2 + 0.1, s2 + 1.5, 0.1, 0.75, 0.69, 'liso', 0xb23a36);
  ventana('frente', s2b - 1.4, s2b - 0.15, 0.05, 2.4, 1.2, {vidrio: 0x2f3a40, marco: 0x9a9d9e, nx: 1, ny: 1});

  // Roller shutters
  const cortina = (a, b, y0, y1) => {
    pano('frente', a, b, y0, y1, 0.14, 'metal', CORT);
    const n = Math.round((y1 - y0) / 0.17);
    for (let i = 1; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      pano('frente', a, b, y - 0.018, y + 0.018, 0.13, 'liso', 0x7d7666);
    }
    caja(a, b, y1 - 0.12, y1, 0.02, 0.2, 'metal', 0x8d8777);
    caja(a, a + 0.07, y0, y1, 0.04, 0.2, 'metal', 0x8d8777);
    caja(b - 0.07, b, y0, y1, 0.04, 0.2, 'metal', 0x8d8777);
  };
  caja(X(0.405), X1 - 0.3, 0, 2.9, 0.15, 0.3, 'liso', CREMA);
  const c1 = X(0.405), c1b = X(0.617);
  caja(c1, c1b, 0, 1.0, 0, 0.2, 'ladrillo', LAD);
  caja(c1, c1b, 1.0, 1.07, -0.05, 0.2, 'concreto', CREMA);
  const cm = c1 + (c1b - c1) * 0.52;
  cortina(c1, cm, 1.07, 2.9);
  cortina(cm, c1b, 1.07, 2.9);
  cortina(X(0.654), X(0.82), 0, 2.9);
  const c3 = X(0.855), c3b = X(0.97);
  caja(c3, c3b, 0, 0.85, 0, 0.2, 'ladrillo', LAD);
  caja(c3, c3b, 0.85, 0.92, -0.05, 0.2, 'concreto', CREMA);
  cortina(c3, c3b, 0.92, 2.9);

  // ---------- Awning and signs ----------
  const t0 = X(0.035), t1 = X(0.3), zt = -1.4;
  inclinado(t0, t1, 2.95, zt, 3.5, P, 'liso', 0x8e1f28);
  caja(t0, t1, 2.65, 2.95, zt, zt + 0.04, 'liso', 0x9c222b);
  for (const x of [t0, t1]) {
    cuad([x, 2.95, zt], [x, 2.95, P], [x, 3.5, P], [x, 3.5, P], 'liso', 0x7d1a22);
  }
  caja(t0, t0 + 0.04, 2.9, 2.95, zt, P, 'metal', 0x555555);
  caja(t1 - 0.04, t1, 2.9, 2.95, zt, P, 'metal', 0x555555);
  aviso('frente', t0 + 0.6, t0 + 2.4, 2.68, 2.92, zt - 0.01, 'Caprichos', {fondo: 0x9c222b, tinta: 0xf3e6dc});
  aviso('frente', t1 - 2.4, t1 - 0.6, 2.68, 2.92, zt - 0.01, 'Caprichos', {fondo: 0x9c222b, tinta: 0xf3e6dc});

  const k0 = X(0.067), k1 = X(0.205);
  caja(k0, k1, 3.62, 4.52, P - 0.08, P, 'metal', ROJO);
  aviso('frente', k0 + 0.04, k0 + 1.0, 3.68, 4.46, P - 0.09, 'Coca-Cola', {fondo: 0xd3222b, tinta: 0xffffff});
  aviso('frente', k0 + 1.05, k1 - 0.04, 3.68, 4.46, P - 0.09, 'Antojos y Caprichos', {fondo: ROJO, tinta: 0xffffff});

  caja(X(0.302), X(0.405), 3.1, 3.58, P - 0.06, P, 'metal', 0xd9dcdc);
  aviso('frente', X(0.304), X(0.403), 3.13, 3.55, P - 0.07, 'SERVICIO TECNICO', {fondo: 0xe4e7e6, tinta: 0x47666a});
  caja(s2, s2b, 2.5, 2.9, -0.06, 0.02, 'liso', NEGRO);
  aviso('frente', s2 + 0.03, s2b - 0.03, 2.53, 2.87, -0.07, 'TECNOLOGIA', {fondo: NEGRO, tinta: 0xf2f2f2});
  // Claro sign on its pillar
  caja(X(0.38), X(0.405), 1.45, 2.8, -0.2, -0.12, 'metal', 0xd4261f);
  aviso('frente', X(0.38) + 0.02, X(0.405) - 0.02, 1.95, 2.3, -0.21, 'Claro', {fondo: 0xd4261f, tinta: 0xffffff});

  // Black burger sign with its yellow logo
  const h0 = X(0.64), h1 = X(0.838), hc = (h0 + h1) / 2, zh = P - 0.1;
  caja(h0, h1, 3.2, 4.68, zh, P, 'metal', NEGRO);
  const zl = zh - 0.015, AM = 0xf0b32c;
  cuad([hc - 0.55, 3.98, zl], [hc + 0.55, 3.98, zl], [hc + 0.32, 4.25, zl], [hc - 0.32, 4.25, zl], 'liso', AM);
  pano('frente', hc - 0.6, hc + 0.6, 3.68, 3.93, zl, 'liso', 0xf3efe2);
  cuad([hc - 0.5, 3.63, zl], [hc + 0.5, 3.63, zl], [hc + 0.38, 3.45, zl], [hc - 0.38, 3.45, zl], 'liso', AM);
  for (const d of [-1, 0, 1]) {
    cuad([hc + d * 0.28 - 0.04, 4.31, zl], [hc + d * 0.28 + 0.04, 4.31, zl], [hc + d * 0.42 + 0.04, 4.53, zl], [hc + d * 0.42 - 0.04, 4.53, zl], 'liso', AM);
  }
  aviso('frente', hc - 0.56, hc + 0.56, 3.7, 3.91, zl - 0.01, 'BURGER', {fondo: 0xf3efe2, tinta: 0x1c1c1e});

  // Round pizza sign
  const px = X(0.94), py = 3.55, pr = 0.36, zp = P - 0.06;
  caja(px - 0.2, px + 0.2, py - 0.2, py + 0.2, zp, P, 'metal', NEGRO);
  const pt = [];
  for (let i = 0; i < 8; i++) {
    const a = Math.PI * (i + 0.5) / 4;
    pt.push([px + pr * Math.cos(a), py + pr * Math.sin(a), zp - 0.005]);
  }
  for (let i = 0; i < 3; i++) cuad(pt[i], pt[i + 1], pt[6 - i], pt[7 - i], 'liso', NEGRO);
  aviso('frente', px - 0.28, px + 0.28, py - 0.1, py + 0.1, zp - 0.015, 'PIZZA', {fondo: NEGRO, tinta: 0xffffff});

  // ---------- Enclosed terrace at the pointed right end ----------
  const T1 = 27.4;
  caja(X1, T1, 0, 0.7, 0, 0.15, 'liso', 0xd6d0c0);
  for (let i = 0; i < 4; i++) {
    const w = (T1 - X1) / 4;
    ventana('frente', X1 + i * w, X1 + (i + 1) * w, 0.7, 2.15, 0.08, {vidrio: 0x9aa0a2, marco: 0x6d7173, grosor: 0.05, nx: 1, ny: 1});
  }
  for (let i = 0; i < 3; i++) {
    const x = X1 + i * (T1 - 0.08 - X1) / 2;
    caja(x, x + 0.08, 0.6, 2.95, 0.05, 0.13, 'metal', NEGRO);
  }
  cuad([X1, 0, ZB], [T1, 0, 0.3], [T1, 2.95, 0.3], [X1, 2.95, ZB], 'liso', 0x3a3836);
  cuad([T1, 0, 0], [T1, 0, 0.3], [T1, 2.95, 0.3], [T1, 2.95, 0], 'liso', 0x3a3836);
  caja(X1, T1, 2.72, 2.95, 0, 0.12, 'metal', NEGRO);
  cuad([X1, 2.95, 0], [T1, 2.95, 0], [T1, 2.95, 0.3], [X1, 2.95, ZB], 'metal', 0x2a2a2c);

  // ---------- Rooftop shed, tanks and exposed rebar ----------
  caja(6, 13, 9.6, 10.9, 2.2, 4.9, 'ladrillo', 0x8a6a58);
  ventana('frente', 7, 9, 9.95, 10.7, 2.2, {vidrio: 0x4c5558, marco: 0x77736c, nx: 3, ny: 1});
  pano('frente', 10.5, 11.4, 9.62, 10.75, 2.18, 'metal', 0x5a5550);
  caja(5.4, 13.6, 10.9, 11.02, 1.6, 5.2, 'metal', 0x45433f);
  // Lean-to roof beside the shed
  inclinado(13, 16.2, 10.25, 1.5, 10.75, 4.2, 'metal', 0x4b4843);
  caja(13, 16.2, 9.6, 10.72, 4.1, 4.2, 'ladrillo', 0x8a6a58);
  caja(16.1, 16.2, 9.6, 10.27, 1.5, 1.6, 'metal', 0x4b4843);
  caja(13, 13.1, 9.6, 10.27, 1.5, 1.6, 'metal', 0x4b4843);

  const tanque = (cx, cz) => {
    const anillo = (r, y) => {
      const o = [];
      for (let i = 0; i < 12; i++) {
        const a = Math.PI * i / 6;
        o.push([cx + r * Math.cos(a), y, cz + r * Math.sin(a)]);
      }
      return o;
    };
    const rs = [anillo(0.52, 11.02), anillo(0.6, 11.8), anillo(0.42, 12.0), anillo(0.22, 12.02), anillo(0.22, 12.1)];
    for (let k = 0; k < rs.length - 1; k++) {
      for (let i = 0; i < 12; i++) {
        const j = (i + 1) % 12;
        cuad(rs[k][i], rs[k][j], rs[k + 1][j], rs[k + 1][i], 'liso', k === 1 ? 0x2f62bd : 0x2553a8);
      }
    }
    const c = rs[4];
    for (let i = 0; i < 5; i++) cuad(c[i], c[i + 1], c[10 - i], c[11 - i], 'liso', 0x2f62bd);
  };
  tanque(9.4, 3.3);
  tanque(11.2, 3.3);

  for (let i = 0; i < 5; i++) {
    const x = X0 + 0.03 + i * 0.12;
    caja(x, x + 0.03, 10.1, 10.75 + (i % 3) * 0.1, -0.42, -0.39, 'metal', 0x5b4a40);
  }
  for (const f of [0.35, 0.7]) {
    const x = L[0] + (A[0] - L[0]) * f, z = L[1] + (A[1] - L[1]) * f;
    for (let i = 0; i < 3; i++) {
      const d = i * 0.12;
      caja(x + d * 0.42, x + d * 0.42 + 0.03, 10.0, 10.7 + i * 0.08, z + d - 0.015, z + d + 0.015, 'metal', 0x5b4a40);
    }
  }
}
