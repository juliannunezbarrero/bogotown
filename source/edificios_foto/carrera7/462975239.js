export const medidas = { ancho: 29.9, fondo: 24.2, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e5e1, MADERA = 0x35221c, ROJO = 0x6b2b20, TEJA = 0x9a5a42, TEJA2 = 0xb0705a;
  const NEGRO = 0x1b1b1e, VID = 0x4d5c5c, MORTERO = 0x7a6c58, BEIGE = 0xc6b48f;
  const PIEDRAS = [0xb3a184, 0xa08c6c, 0xc2b497, 0x94866f, 0xa9834f, 0xb8a888, 0x8b8274, 0x96603c, 0xc9bfa8, 0xad9a78];
  const h = (i, j, k) => { const s = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };

  // irregular masonry: pt(u, v) maps wall coordinates to a 3D point
  const mamposteria = (pt, W, H, su, sv, semilla, hueco) => {
    const nu = Math.round(W / su), nv = Math.round(H / sv), du = W / nu, dv = H / nv;
    const nodo = (i, j) => [
      Math.min(W, Math.max(0, i * du + (i > 0 && i < nu ? (h(i, j, semilla) - 0.5) * du * 0.6 : 0))),
      Math.min(H, Math.max(0, j * dv + (j > 0 && j < nv ? (h(i, j, semilla + 5) - 0.5) * dv * 0.65 : 0)))
    ];
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const q = [nodo(i, j), nodo(i + 1, j), nodo(i + 1, j + 1), nodo(i, j + 1)];
      const cu = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, cv = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
      if (hueco && cu > hueco[0] && cu < hueco[1] && cv < hueco[2]) continue;
      const p = q.map(a => pt(cu + (a[0] - cu) * 0.9, cv + (a[1] - cv) * 0.89));
      cuad(p[0], p[1], p[2], p[3], 'concreto', PIEDRAS[Math.floor(h(i, j, semilla + 9) * PIEDRAS.length)]);
    }
  };
  // thin strip on a front-facing plane
  const linea = (xa, ya, xb, yb, z, w, color) => {
    const L = Math.hypot(xb - xa, yb - ya), nx = -(yb - ya) / L * w / 2, ny = (xb - xa) / L * w / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', color);
  };

  // hipped tile roof with ribs; eje = ridge direction
  const cubierta = (x0, x1, z0, z1, ye, yr, eje, caras) => {
    caja(x0, x1, ye - 0.16, ye, z0, z1, 'liso', ROJO);
    const r = (eje === 'x' ? z1 - z0 : x1 - x0) / 2;
    const A = eje === 'x' ? [x0 + r, yr, z0 + r] : [x0 + r, yr, z0 + r];
    const B = eje === 'x' ? [x1 - r, yr, z0 + r] : [x0 + r, yr, z1 - r];
    const a = [x0, ye, z0], b = [x1, ye, z0], c = [x1, ye, z1], d = [x0, ye, z1];
    if (eje === 'x') {
      cuad(a, b, B, A, 'liso', TEJA); cuad(c, d, A, B, 'liso', TEJA);
      cuad(b, c, B, B, 'liso', TEJA); cuad(d, a, A, A, 'liso', TEJA);
    } else {
      cuad(a, b, A, A, 'liso', TEJA); cuad(c, d, B, B, 'liso', TEJA);
      cuad(b, c, B, A, 'liso', TEJA); cuad(d, a, A, B, 'liso', TEJA);
    }
    const alt = yr - ye, w = 0.085, e = 0.075;
    const costillas = (L, punto) => {
      const n = Math.round(L / 0.29);
      for (let i = 0; i < n; i++) {
        const s = (i + 0.5) * L / n, t = Math.min(r, s, L - s);
        if (t < 0.15) continue;
        const P = (ds, k, up) => punto(s + ds, k * t, ye + alt * k * t / r + up);
        cuad(P(-w, 0, 0.005), P(0, 0, e), P(0, 1, e), P(-w, 1, 0.005), 'liso', TEJA2);
        cuad(P(0, 0, e), P(w, 0, 0.005), P(w, 1, 0.005), P(0, 1, e), 'liso', i % 3 ? TEJA : 0x874c39);
      }
    };
    if (caras.includes('f')) costillas(x1 - x0, (s, k, y) => [x0 + s, y, z0 + k]);
    if (caras.includes('d')) costillas(z1 - z0, (s, k, y) => [x1 - k, y, z0 + s]);
    if (caras.includes('i')) costillas(z1 - z0, (s, k, y) => [x0 + k, y, z0 + s]);
  };

  // ---------- courtyard base and raised garden ----------
  caja(0.2, 25.6, 0, 0.1, 0.2, 15.8, 'concreto', 0x8f8a80);
  caja(0.3, 13.9, 0, 2.2, 0.35, 3.5, 'concreto', 0x6d6a4c);

  // ---------- perimeter: stone wall on the left ----------
  caja(0, 14.5, 0, 3.0, 0, 0.4, 'concreto', MORTERO);
  mamposteria((u, v) => [u, v, -0.02], 14.5, 3.0, 0.42, 0.32, 1);
  caja(0, 0.3, 0, 3.0, 0.4, 15.65, 'concreto', 0xa89a80);
  caja(0, 26.0, 0, 3.0, 15.65, 16, 'ladrillo', 0xa8694a);
  caja(5, 14.5, 2.74, 2.81, -0.12, -0.05, 'metal', NEGRO);
  for (let x = 5.9; x < 14.4; x += 2.7) caja(x, x + 0.07, 2.7, 3.12, -0.12, 0.03, 'metal', NEGRO);
  for (const x of [0.6, 6.1, 14.1]) caja(x, x + 0.05, 2.95, 4.0, 0.15, 0.2, 'metal', NEGRO);
  for (let k = 0; k < 5; k++) caja(0.6, 14.15, 3.2 + k * 0.18, 3.208 + k * 0.18, 0.17, 0.178, 'metal', 0x44464a);
  caja(13.55, 14.3, 1.35, 1.58, -0.2, 0, 'metal', NEGRO);
  caja(13.6, 13.9, 1.58, 1.8, -0.1, 0, 'metal', NEGRO);

  // ---------- black sliding gate ----------
  const G0 = 14.5, G1 = 20.8;
  caja(G0, G1, 0.03, 2.8, 0.12, 0.2, 'metal', 0x202024);
  const nr = 32;
  for (let i = 0; i < nr; i++) {
    const x = G0 + (i + 0.2) * (G1 - G0) / nr;
    caja(x, x + 0.1, 0.03, 2.8, 0.05, 0.12, 'metal', i % 2 ? 0x2a2a2f : 0x242428);
  }
  caja(G0, G1, 2.8, 2.86, 0.03, 0.2, 'metal', NEGRO);
  caja(G0, G1, 2.92, 2.96, 0.05, 0.18, 'metal', NEGRO);
  caja(G0, G1, 3.17, 3.24, 0.03, 0.2, 'metal', NEGRO);
  for (let i = 0; i < 22; i++) {
    const w = (G1 - G0) / 22, x = G0 + i * w;
    caja(x, x + 0.03, 2.8, 3.2, 0.08, 0.13, 'metal', NEGRO);
    linea(x, i % 2 ? 3.18 : 2.94, x + w, i % 2 ? 2.94 : 3.18, 0.1, 0.045, NEGRO);
  }
  caja(G0 - 0.02, G0 + 0.1, 0, 3.24, 0.02, 0.25, 'metal', NEGRO);
  caja(G1 - 0.1, G1 + 0.05, 0, 3.24, 0.02, 0.25, 'metal', NEGRO);
  caja(G0 - 0.05, G0 + 0.09, 3.24, 3.42, 0.05, 0.19, 'liso', 0xc83a2c);

  // ---------- low stone wall with fence on the right ----------
  caja(20.8, 29.5, 0, 1.3, 0, 0.35, 'concreto', MORTERO);
  mamposteria((u, v) => [20.85 + u, v, -0.02], 8.6, 1.3, 0.44, 0.33, 2);
  caja(20.8, 29.4, 1.33, 1.41, 0.1, 0.18, 'metal', NEGRO);
  caja(20.8, 29.4, 2.6, 2.68, 0.1, 0.18, 'metal', NEGRO);
  for (let i = 0; i <= 50; i++) {
    const x = 20.85 + i * 0.17;
    caja(x, x + 0.03, 1.28, 2.95, 0.12, 0.15, 'metal', NEGRO);
  }

  // ---------- oblique stone wall to the side street ----------
  const S0 = [29.6, 0], S1 = [26.0, 16], SL = Math.hypot(3.6, 16);
  const sx = -3.6 / SL, sz = 16 / SL;
  const lado = (u, v, o) => [S0[0] + sx * u + sz * o, v, S0[1] + sz * u - sx * o];
  const li = (u, v) => [S0[0] + sx * u - 0.36, v, S0[1] + sz * u];
  cuad(lado(0, 0, 0), lado(SL, 0, 0), lado(SL, 3, 0), lado(0, 3, 0), 'concreto', MORTERO);
  cuad(li(0, 0), li(SL, 0), li(SL, 3), li(0, 3), 'concreto', 0xa08f72);
  cuad(lado(0, 3, 0), lado(SL, 3, 0), li(SL, 3), li(0, 3), 'concreto', 0x9c8c70);
  cuad(lado(0, 0, 0), li(0, 0), li(0, 3), lado(0, 3, 0), 'concreto', 0xa08f72);
  cuad(lado(SL, 0, 0), li(SL, 0), li(SL, 3), lado(SL, 3, 0), 'concreto', 0xa08f72);
  mamposteria((u, v) => lado(u, v, 0.02), SL, 3.0, 0.48, 0.34, 3, [6.3, 7.7, 2.4]);
  cuad(lado(6.4, 0, 0.03), lado(7.6, 0, 0.03), lado(7.6, 2.35, 0.03), lado(6.4, 2.35, 0.03), 'metal', 0x26262a);

  // ---------- guard house ----------
  caja(24.4, 28.2, 0, 2.75, 0.55, 3.1, 'liso', 0xd3c9b4);
  ventana('frente', 25.5, 27.9, 1.45, 2.5, 0.55, {vidrio: 0x3a3030, marco: MADERA, nx: 3});
  ventana('izq', 1.2, 2.3, 1.4, 2.4, 24.4, {vidrio: VID, marco: MADERA, nx: 2});
  cubierta(24.1, 28.4, 0.25, 3.4, 2.88, 3.75, 'x', 'fdi');

  // ---------- main two-storey house ----------
  const HX0 = 0.9, HX1 = 14.0, HZ = 3.5, HZ1 = 12;
  caja(HX0, HX1, 0, 6.75, HZ, HZ1, 'liso', BLANCO);
  cubierta(0.35, 14.6, 2.8, 12.65, 6.88, 8.3, 'x', 'fdi');
  const om = {vidrio: VID, marco: MADERA, grosor: 0.09, saliente: 0.07};
  const tira = (x0, x1, y0, y1, rombos) => {
    // continuous dark timber surround
    caja(x0 - 0.08, x1 + 0.08, y0 - 0.06, y1 + 0.08, HZ - 0.05, HZ, 'liso', MADERA);
    const p = HZ - 0.05;
    const hoja = (a, b, cortes) => {
      ventana('frente', a, b, y0, y1, p, om);
      for (const c of cortes) caja(c - 0.035, c + 0.035, y0, y1, p - 0.06, p, 'liso', MADERA);
    };
    hoja(x0, 8.2, [x0 + 0.55, 7.65]);
    hoja(8.42, 10.08, [8.973, 9.527]);
    hoja(10.3, x1, [10.85, x1 - 0.6]);
    for (const x of [8.2, 10.08]) caja(x, x + 0.22, y0 - 0.06, y1 + 0.08, HZ - 0.17, HZ, 'liso', MADERA);
    for (let k = 0; k < 3; k++) {
      const a = 8.45 + k * 0.553, b = a + 0.49, m = (y0 + y1) / 2, z = p - 0.03;
      if (rombos) {
        for (const [q, r] of [[y0 + 0.05, m], [m, y1 - 0.05]]) {
          linea(a, q, b, r, z, 0.025, 0x1f1715);
          linea(a, r, b, q, z, 0.025, 0x1f1715);
        }
      } else {
        for (let g = 1; g < 3; g++) linea(a + g * 0.163, y0 + 0.05, a + g * 0.163, y1 - 0.05, z, 0.025, 0x1f1715);
        for (let g = 1; g < 4; g++) linea(a, y0 + g * (y1 - y0) / 4, b, y0 + g * (y1 - y0) / 4, z, 0.025, 0x1f1715);
      }
    }
  };
  tira(5.7, 13.0, 5.35, 6.4, true);
  tira(5.4, 13.2, 3.05, 4.25, false);
  caja(5.5, 13.2, 5.19, 5.29, HZ - 0.12, HZ, 'liso', 0xdad9d4);
  ventana('frente', 3.05, 4.45, 5.4, 6.3, HZ, {...om, nx: 3});
  caja(2.95, 4.55, 5.28, 5.38, HZ - 0.1, HZ, 'liso', 0xdad9d4);
  // ground-floor door at the left, with small lamp
  caja(3.45, 4.3, 2.2, 4.3, HZ - 0.08, HZ, 'liso', MADERA);
  ventana('frente', 3.55, 4.2, 2.3, 4.2, HZ - 0.08, {vidrio: 0x3f4a48, marco: MADERA, ny: 2});
  caja(4.2, 4.45, 4.5, 4.62, HZ - 0.22, HZ, 'metal', 0x2a2a2a);
  // red rainwater hopper
  caja(5.02, 5.32, 5.7, 6.05, HZ - 0.25, HZ, 'liso', 0x7a2f26);
  caja(5.1, 5.24, 6.05, 6.76, HZ - 0.16, HZ - 0.04, 'liso', 0x7a2f26);
  // oval coat of arms
  const oval = (cx, cy, rx, ry, z, col) => {
    const p = [];
    for (let i = 0; i < 12; i++) p.push([cx + rx * Math.cos(i * Math.PI / 6), cy + ry * Math.sin(i * Math.PI / 6), z]);
    for (let i = 0; i < 5; i++) cuad(p[i], p[i + 1], p[(10 - i)], p[(11 - i)], 'liso', col);
  };
  oval(7.8, 4.78, 0.27, 0.31, HZ - 0.02, 0x9aa09c);
  oval(7.8, 4.78, 0.245, 0.285, HZ - 0.03, 0xf0efea);
  oval(7.8, 4.74, 0.15, 0.13, HZ - 0.04, 0xb8402c);
  oval(7.8, 4.82, 0.07, 0.09, HZ - 0.05, 0xc9a94a);
  // downpipe at the right corner
  caja(13.86, 13.97, 0.1, 6.75, HZ - 0.12, HZ, 'liso', ROJO);
  // left side and back
  ventana('izq', 5.2, 6.6, 5.35, 6.35, HX0, {...om, nx: 2});
  ventana('izq', 8.6, 10.0, 5.35, 6.35, HX0, {...om, nx: 2});
  rejilla(1.6, 13.4, 5.3, 6.4, 4, 1, (a, b, c, d) => ventana('fondo', a, b, c, d, HZ1, {...om, nx: 3}), {margenX: 0.5, margenY: 0});
  rejilla(1.6, 13.4, 3.05, 4.25, 4, 1, (a, b, c, d) => ventana('fondo', a, b, c, d, HZ1, {...om, nx: 3}), {margenX: 0.5, margenY: 0});

  // ---------- glazed wing over the garage ----------
  const WX0 = 14.0, WX1 = 21.2, WZ = 2.2, WZ1 = 14.5;
  caja(WX0, WX1, 0, 5.45, WZ, WZ1, 'liso', BLANCO);
  cubierta(13.4, 22.0, 1.45, 15.1, 5.62, 7.0, 'z', 'fdi');
  // garage door behind the gate and stone-clad pier
  caja(14.8, 19.9, 0.1, 2.6, WZ - 0.05, WZ, 'liso', 0x4a3329);
  caja(20.2, 21.3, 0, 3.15, WZ - 0.1, 3.6, 'concreto', BEIGE);
  // timber window band: front
  caja(WX0 - 0.04, WX1 + 0.05, 3.92, 5.47, WZ - 0.06, WZ + 0.02, 'liso', MADERA);
  const paso = (WX1 - WX0) / 5;
  for (let i = 0; i < 5; i++) {
    const a = WX0 + i * paso;
    ventana('frente', a + 0.12, a + paso - 0.12, 4.02, 5.3, WZ - 0.06, {vidrio: 0x566663, marco: MADERA, grosor: 0.06});
  }
  for (let i = 0; i <= 5; i++) {
    const x = Math.min(WX1 - 0.1, Math.max(WX0 + 0.06, WX0 + i * paso));
    caja(x - 0.09, x + 0.09, 3.92, 5.47, WZ - 0.16, WZ, 'liso', MADERA);
  }
  // left return
  caja(WX0 - 0.05, WX0, 3.92, 5.47, WZ, HZ, 'liso', MADERA);
  ventana('izq', 2.3, 2.85, 4.02, 5.3, WX0 - 0.05, {vidrio: 0x566663, marco: MADERA});
  ventana('izq', 2.9, 3.42, 4.02, 5.3, WX0 - 0.05, {vidrio: 0x566663, marco: MADERA});
  // right side
  caja(WX1, WX1 + 0.05, 3.92, 5.47, WZ, 6.3, 'liso', MADERA);
  for (let i = 0; i < 3; i++) ventana('der', 2.35 + i * 1.32, 3.5 + i * 1.32, 4.02, 5.3, WX1 + 0.05, {vidrio: 0x566663, marco: MADERA});
  ventana('der', 8.0, 9.4, 3.9, 5.0, WX1, {...om, nx: 2});
  ventana('der', 11.2, 12.6, 3.9, 5.0, WX1, {...om, nx: 2});
  ventana('der', 8.0, 9.4, 1.1, 2.3, WX1, {...om, nx: 2});
  caja(WX1, WX1 + 0.06, 0.1, 2.3, 5.0, 6.0, 'liso', MADERA);
  for (const z of [6.6, 10.2]) caja(WX1, WX1 + 0.11, 0.1, 5.47, z, z + 0.11, 'liso', 0x7a2f26);
  // back
  ventana('fondo', 15.0, 17.0, 3.9, 5.0, WZ1, {...om, nx: 3});
  ventana('fondo', 18.2, 20.2, 3.9, 5.0, WZ1, {...om, nx: 3});
  ventana('fondo', 15.0, 17.0, 1.1, 2.3, WZ1, {...om, nx: 3});
  caja(18.6, 19.6, 0.1, 2.3, WZ1, WZ1 + 0.06, 'liso', MADERA);
  // wrought-iron lantern on the corner
  caja(21.2, 21.75, 3.72, 3.76, 2.3, 2.34, 'metal', NEGRO);
  caja(21.58, 21.88, 3.62, 3.72, 2.17, 2.47, 'metal', NEGRO);
  caja(21.62, 21.84, 3.25, 3.62, 2.21, 2.43, 'vidrio', 0xb9b9a8);
  caja(21.66, 21.8, 3.17, 3.25, 2.25, 2.39, 'metal', NEGRO);

  // ---------- white chimney block with flue drum ----------
  caja(14.7, 16.0, 5.3, 7.85, 7.6, 8.9, 'liso', 0xdcdad3);
  const cy = 8.08, rr = 0.32, N = 8;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const p = (t, x) => [x, cy + rr * Math.sin(t), 8.25 + rr * Math.cos(t)];
    cuad(p(a, 14.6), p(a, 16.1), p(b, 16.1), p(b, 14.6), 'liso', 0x8a5a4c);
    cuad([14.6, cy, 8.25], p(a, 14.6), p(b, 14.6), [14.6, cy, 8.25], 'liso', 0x6e463b);
    cuad([16.1, cy, 8.25], p(a, 16.1), p(b, 16.1), [16.1, cy, 8.25], 'liso', 0x6e463b);
  }

  // ---------- flagpole with the Peruvian flag ----------
  caja(26.6, 26.68, 0, 8.4, 3.1, 3.18, 'metal', 0x55585c);
  const f = [[26.6, 8.1, 6.6, 3.14], [25.95, 7.75, 6.25, 3.0], [25.3, 7.25, 5.85, 3.22], [24.6, 6.7, 5.55, 3.08]];
  for (let i = 0; i < 3; i++) {
    const a = f[i], b = f[i + 1];
    cuad([a[0], a[2], a[3]], [b[0], b[2], b[3]], [b[0], b[1], b[3]], [a[0], a[1], a[3]], 'liso', i === 1 ? 0xf0eeea : 0xc8202c);
  }
}
