export const medidas = { ancho: 59.0, fondo: 24.7, alto: 19.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaec, W2 = 0xdfe1e4, GR = 0xb4b6b7, PIL = 0xbdb9b2, DK = 0x1c1f22;
  const GL = 0x56626b, GD = 0x23282f, FROST = 0x98a4ab, CAN = 0x8b9591, STR = 0x4a5557;
  const LINE = 0xc3c6c9, STEP = 0x8d847c, ROOF = 0x9a9d9e;
  const op = { vidrio: GL, marco: DK, grosor: 0.06 };

  // ================= LEFT BLOCK (5 storeys) =================
  const F = 11.25, G = 11.45, L = 0.2, R = 24.3;
  caja(0.4, R, 0, 4.5, G, 23.8, 'liso', W);
  caja(L, R, 4.45, 18.0, F, 23.8, 'liso', W);
  caja(L, 8.2, 0, 18.0, 23.8, 24.6, 'liso', W);
  caja(11.7, R, 0, 18.0, 23.8, 24.6, 'liso', W);
  // parapet and coping
  caja(0.1, R + 0.05, 17.95, 18.4, 11.12, 11.5, 'liso', 0xd4d7da);
  caja(0.1, 0.5, 17.95, 18.4, 11.5, 24.6, 'liso', 0xd4d7da);
  caja(R - 0.35, R + 0.05, 17.95, 18.4, 11.5, 24.6, 'liso', 0xd4d7da);
  caja(0.5, R - 0.35, 17.95, 18.4, 23.45, 23.8, 'liso', 0xd4d7da);
  // low hipped metal roof with skylights
  const a = [0.6, 18.0, 11.7], b = [23.8, 18.0, 11.7], c = [23.8, 18.0, 23.4], d = [0.6, 18.0, 23.4];
  const e = [5, 19.75, 16.5], f = [19.5, 19.75, 16.5], g = [19.5, 19.75, 18.6], h = [5, 19.75, 18.6];
  cuad(a, b, f, e, 'metal', ROOF);
  cuad(b, c, g, f, 'metal', ROOF);
  cuad(c, d, h, g, 'metal', ROOF);
  cuad(d, a, e, h, 'metal', ROOF);
  cuad(e, f, g, h, 'metal', ROOF);
  const slope = (z) => 18.0 + (z - 11.7) * 1.75 / 4.8;
  [[5.2, 11.9], [12.3, 19.2]].forEach(([x0, x1]) => {
    inclinado(x0 - 0.12, x1 + 0.12, slope(14.1) + 0.02, 14.1, slope(16.2) + 0.02, 16.2, 'metal', 0x8c8763);
    inclinado(x0, x1, slope(14.25) + 0.04, 14.25, slope(16.05) + 0.04, 16.05, 'vidrio', 0x3b444a);
  });

  // window strips: wide panes alternating with narrow opening panes
  const strip = (cara, a0, a1, y0, y1, p, big) => {
    const nar = 0.5, w = (a1 - a0 - nar * (big - 1)) / big;
    let x = a0;
    for (let i = 0; i < big; i++) {
      ventana(cara, x, x + w, y0, y1, p, op);
      x += w;
      if (i < big - 1) {
        ventana(cara, x, x + nar, y0, y1, p, { vidrio: 0x47525a, marco: DK, grosor: 0.07, ny: 2 });
        x += nar;
      }
    }
  };
  const rows = [[6.1, 7.65], [9.1, 10.65], [12.05, 13.55], [14.9, 16.4]];
  rows.forEach(([y0, y1]) => {
    strip('frente', 0.55, 8.1, y0, y1, F, 4);
    strip('frente', 8.55, 12.25, y0, y1, F, 2);
    strip('frente', 12.4, 16.1, y0, y1, F, 2);
    strip('frente', 16.55, 24.0, y0, y1, F, 4);
    pano('frente', L, R, y0 - 0.42, y0 - 0.38, F - 0.012, 'liso', LINE);
    pano('izq', F, 24.6, y0 - 0.42, y0 - 0.38, L - 0.012, 'liso', LINE);
    // back
    strip('fondo', 0.8, 7.6, y0, y1, 24.6, 3);
    strip('fondo', 12.3, 17.7, y0, y1, 24.6, 3);
    strip('fondo', 18.3, 23.7, y0, y1, 24.6, 3);
    ventana('fondo', 9.2, 10.7, y0, y1, 23.8, op);
  });

  // ground floor
  ventana('frente', 0.7, 4.3, 3.75, 4.3, G, { vidrio: GD, marco: DK, nx: 3 });
  [[4.6, 8.3, 4], [8.8, 16.3, 7], [16.9, 20.3, 4]].forEach(([x0, x1, n]) => {
    ventana('frente', x0, x1, 0.15, 1.85, G, { vidrio: FROST, marco: DK, nx: n, grosor: 0.07 });
    ventana('frente', x0, x1, 1.85, 4.3, G, { vidrio: GD, marco: DK, nx: n, ny: 2, grosor: 0.07 });
  });
  ventana('frente', 20.75, 23.95, 1.55, 4.25, G, { vidrio: 0x8b9194, marco: DK, nx: 4, ny: 3 });
  const louver = (cara, a0, a1, y0, y1, p, s) => {
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'metal', 0x202429);
    const n = Math.max(3, Math.round((y1 - y0) / 0.2));
    for (let i = 1; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      pano(cara, a0, a1, y - 0.02, y + 0.02, p + s * 0.035, 'metal', 0x4a5057);
    }
  };
  louver('frente', 20.75, 23.95, 0.25, 1.25, G, -1);

  // lettering
  aviso('frente', 18.9, 21.9, 5.2, 5.58, F - 0.03, 'IGLESIA CRISTIANA', { fondo: W, tinta: 0x17191c });
  aviso('frente', 18.9, 24.1, 4.55, 5.2, F - 0.03, 'CONFRATERNIDAD', { fondo: W, tinta: 0x17191c });

  // left side
  strip('izq', 11.8, 21.6, 14.9, 16.4, L, 5);
  ventana('izq', 22.8, 24.0, 14.9, 16.4, L, { vidrio: GL, marco: DK, nx: 2 });
  rows.slice(0, 3).forEach(([y0, y1]) => {
    ventana('izq', 12.4, 13.0, y0 - 0.1, y1, L, op);
    ventana('izq', 20.4, 22.5, y0, y1, L, { vidrio: GL, marco: DK, nx: 2 });
    ventana('izq', 23.4, 24.1, y0, y1, L, op);
  });
  louver('izq', 13.4, 15.1, 0.05, 2.1, 0.4, -1);
  ventana('izq', 21.0, 21.6, 1.9, 4.2, 0.4, op);
  ventana('izq', 22.4, 23.6, 2.7, 4.2, 0.4, { vidrio: GL, marco: DK, nx: 2 });
  pano('izq', 22.3, 23.4, 0, 2.2, 0.38, 'metal', 0x1f2226);
  // floodlights
  caja(0.5, 0.9, 8.15, 8.35, 10.95, F, 'metal', 0x3a3d3f);
  caja(8.15, 8.5, 8.15, 8.35, 10.95, F, 'metal', 0x3a3d3f);
  caja(0.0, L, 8.15, 8.35, 15.2, 15.6, 'metal', 0x3a3d3f);
  // right side above the connector
  [rows[2], rows[3]].forEach(([y0, y1]) => {
    ventana('der', 13.0, 15.5, y0, y1, R, { vidrio: GL, marco: DK, nx: 2 });
    ventana('der', 19.0, 21.5, y0, y1, R, { vidrio: GL, marco: DK, nx: 2 });
  });

  // ================= CONNECTOR =================
  const C = 11.35, X2 = 34.1;
  caja(R, X2, 0, 8.3, C, 24.6, 'liso', W);
  caja(R, X2, 8.3, 10.2, 14.2, 24.6, 'liso', 0xcfc7b4);
  caja(R, X2, 10.15, 11.4, C - 0.1, 24.6, 'liso', GR);
  caja(R, X2, 11.4, 11.5, C - 0.15, C + 0.2, 'liso', 0xcbcdce);
  caja(R, R + 0.3, 8.3, 10.15, C, 14.2, 'liso', W);
  caja(X2 - 0.3, X2, 8.3, 10.15, C, 14.2, 'liso', W);
  for (let i = 1; i < 5; i++) {
    const x = R + i * 1.96;
    caja(x - 0.05, x + 0.05, 8.3, 10.15, C + 0.05, C + 0.15, 'metal', DK);
  }
  pano('frente', R + 0.3, X2 - 0.3, 8.4, 10.1, 14.18, 'liso', 0xd8cba8);
  ventana('frente', 25.2, 33.2, 8.4, 9.9, 14.17, { vidrio: 0x7a776a, marco: 0x55524a, nx: 6 });
  baranda('frente', R + 0.3, X2 - 0.3, 8.3, C + 0.1, { alto: 0.85, color: DK, vidrio: 0x87949a });
  // second level windows
  ventana('frente', 24.6, 26.7, 5.85, 7.3, C, op);
  ventana('frente', 26.7, 27.25, 5.85, 7.3, C, { vidrio: GD, marco: DK, ny: 2 });
  ventana('frente', 27.95, 28.3, 6.55, 6.9, C, { vidrio: GD, marco: DK });
  strip('frente', 28.75, 32.1, 5.85, 7.1, C, 2);
  // ground floor
  ventana('frente', 24.6, 26.7, 1.55, 4.1, C, { vidrio: 0x7e8588, marco: DK, nx: 3, ny: 2 });
  ventana('frente', 26.7, 27.75, 2.5, 4.1, C, { vidrio: 0x7e8588, marco: DK, nx: 2 });
  louver('frente', 24.6, 27.4, 0.3, 1.2, C, -1);
  ventana('frente', 28.1, 31.6, 0.88, 4.0, C, { vidrio: 0x15181c, marco: 0x0f1113, nx: 4 });
  aviso('frente', 29.7, 31.5, 3.2, 3.85, C - 0.09, 'Av Calle 127 # 19a - 43', { fondo: 0x15181c, tinta: 0xe8e8e8 });
  ventana('frente', 32.1, 33.5, 2.75, 3.9, C, { vidrio: GD, marco: DK, nx: 2 });
  // steps
  for (let i = 0; i < 4; i++) {
    caja(27.9, 33.9, i * 0.22, (i + 1) * 0.22, 9.75 + i * 0.3, C, 'concreto', STEP);
  }
  baranda('izq', 9.8, 11.3, 0.22, 27.95, { alto: 1.0, color: 0xe0a92a, cada: 0.7 });
  // back
  [[2.0, 3.5], [5.6, 7.1], [8.6, 10.0]].forEach(([y0, y1]) => {
    strip('fondo', 25, 33.4, y0, y1, 24.6, 4);
  });

  // ================= AUDITORIUM =================
  const S = 0.5, H = 14.0;
  caja(41, 59, 0, 13.8, S, 24.6, 'liso', W2);
  caja(X2, 41, 0, 13.8, 11.1, 24.6, 'liso', W2);
  // parapets
  caja(41, 45.4, 13.75, 14.25, S, 0.9, 'liso', W2);
  caja(45.4, 59, 13.75, H, S, 0.9, 'liso', W2);
  caja(58.6, 59, 13.75, H, 0.9, 24.6, 'liso', W2);
  caja(X2, 58.6, 13.75, H, 24.2, 24.6, 'liso', W2);
  caja(X2, X2 + 0.4, 13.75, 14.4, 11.1, 24.2, 'liso', W2);

  // oblique front: t along the wall, o outward offset
  const LEN = 11.13, ux = 8.4 / LEN, uz = -7.3 / LEN, nx = uz, nz = -ux;
  const P = (t, o, y) => [32.6 + ux * t + nx * o, y, 7.8 + uz * t + nz * o];
  const dq = (t0, t1, y0, y1, o, m, col) =>
    cuad(P(t0, o, y0), P(t1, o, y0), P(t1, o, y1), P(t0, o, y1), m, col);
  const dbox = (t0, t1, y0, y1, o0, o1, m, col) => {
    dq(t0, t1, y0, y1, o1, m, col);
    dq(t0, t1, y0, y1, o0, m, col);
    cuad(P(t0, o0, y0), P(t0, o1, y0), P(t0, o1, y1), P(t0, o0, y1), m, col);
    cuad(P(t1, o0, y0), P(t1, o1, y0), P(t1, o1, y1), P(t1, o0, y1), m, col);
    cuad(P(t0, o0, y1), P(t1, o0, y1), P(t1, o1, y1), P(t0, o1, y1), m, col);
    cuad(P(t0, o0, y0), P(t1, o0, y0), P(t1, o1, y0), P(t0, o1, y0), m, col);
  };
  // roof over the oblique part
  cuad([32.6, 13.8, 7.8], [41, 13.8, 0.5], [41, 13.8, 11.1], [33.8, 13.8, 8.9], 'concreto', ROOF);
  cuad([33.8, 13.8, 8.9], [41, 13.8, 11.1], [37.55, 13.8, 11.1], [34.1, 13.8, 11.1], 'concreto', ROOF);
  techo(X2 + 0.4, 58.6, 11.1, 24.2, 13.83, 'concreto', ROOF);
  techo(41, 58.6, 0.9, 11.1, 13.83, 'concreto', ROOF);
  // side return towards the connector
  cuad([32.6, 0, 7.8], [33.8, 0, 8.9], [33.8, 14.4, 8.9], [32.6, 14.4, 7.8], 'liso', W2);
  cuad([33.8, 0, 8.9], [34.1, 0, 11.1], [34.1, 14.4, 11.1], [33.8, 14.4, 8.9], 'liso', W2);
  // big blank panel, ledge, lower wall
  dbox(0, LEN, 7.2, 14.5, -0.4, 0, 'liso', W2);
  dbox(0, LEN, 7.08, 7.28, -0.4, 0.09, 'liso', 0xcdd0d3);
  dq(0.05, LEN - 0.05, 10.0, 10.03, 0.012, 'liso', 0xb9bcbf);
  dbox(0, LEN, 4.1, 7.1, -0.5, -0.2, 'liso', W);
  [1.2, 3.6, 6.0, 8.4].forEach((t) => {
    dbox(t, t + 1.2, 5.65, 6.8, -0.25, -0.15, 'metal', DK);
    dq(t + 0.08, t + 1.12, 5.73, 6.72, -0.135, 'vidrio', GL);
  });
  // recessed entrance
  const RE = -1.55;
  dq(0, LEN, 0, 4.15, RE, 'liso', 0xd2d0cc);
  cuad(P(0, RE, 4.1), P(LEN, RE, 4.1), P(LEN, -0.2, 4.1), P(0, -0.2, 4.1), 'liso', 0xd9dadb);
  dbox(0, LEN, 0, 1.1, RE, 0, 'concreto', STEP);
  [[0.5, 1.8], [2.5, 4.2], [4.45, 6.15], [6.4, 8.1], [8.5, 9.5]].forEach(([t0, t1]) => {
    dbox(t0, t1, 1.1, 3.75, RE, RE + 0.06, 'metal', 0x17181d);
    const mid = (t0 + t1) / 2;
    dq(t0 + 0.07, mid - 0.03, 1.18, 3.67, RE + 0.08, 'vidrio', GD);
    dq(mid + 0.03, t1 - 0.07, 1.18, 3.67, RE + 0.08, 'vidrio', GD);
  });
  dbox(0, 0.4, 1.1, 4.1, -0.65, -0.1, 'concreto', PIL);
  dbox(10.4, 11.0, 1.1, 4.1, -0.7, -0.1, 'concreto', 0x9b948b);
  for (let i = 0; i < 4; i++) {
    dbox(0.5, 10.6, 0, 0.88 - i * 0.22, 0, 0.35 * (i + 1), 'concreto', STEP);
  }
  dbox(-0.1, 0.5, 0, 1.45, 0, 0.9, 'liso', W);

  // main street face with pilasters
  const bays = [[41.5, 44.9]];
  for (let i = 0; i < 4; i++) bays.push([45.5 + i * 3.25, 48.2 + i * 3.25]);
  bays.forEach(([x0, x1], i) => {
    ventana('frente', x0, x1, 7.6, 11.4, S, { vidrio: GL, marco: DK, nx: 2, ny: i === 0 ? 1 : 2 });
    ventana('frente', x0, x1, 5.55, 6.85, S, { vidrio: GL, marco: DK, nx: 2 });
    ventana('frente', x0, x1, 1.2, 4.2, S, { vidrio: GL, marco: DK, nx: 2, ny: 2 });
  });
  caja(41.02, 41.4, 0, 11.6, 0.2, S, 'concreto', PIL);
  for (let i = 0; i < 5; i++) {
    const x = i === 0 ? 45.2 : 45.225 + i * 3.25;
    caja(x - 0.2, x + 0.2, 0, 11.6, 0.12, S, 'concreto', PIL);
  }
  caja(58.6, 59, 0, 11.6, 0.12, S, 'liso', W2);
  caja(41, 59, 11.55, 11.95, 0.05, S, 'liso', 0xcdd0d3);
  caja(41, 59, 7.0, 7.35, 0.25, S, 'concreto', PIL);
  caja(41, 59, 4.4, 4.65, 0.25, S, 'concreto', PIL);
  caja(41, 59, 0, 0.8, 0.1, S, 'concreto', PIL);
  caja(41.6, 46.2, 0, 1.15, -0.9, 0.12, 'liso', W);

  // right side and back of the auditorium
  for (let i = 0; i < 6; i++) {
    const z = 2.0 + i * 3.7;
    ventana('der', z, z + 2.2, 7.9, 9.6, 58.94, { vidrio: GL, marco: DK, nx: 2, saliente: 0.05 });
    ventana('der', z, z + 2.2, 2.0, 3.8, 58.94, { vidrio: GL, marco: DK, nx: 2, saliente: 0.05 });
  }
  for (let i = 0; i < 6; i++) {
    const x = 35.5 + i * 3.9;
    ventana('fondo', x, x + 2.2, 7.9, 9.4, 24.6, { vidrio: GL, marco: DK, nx: 2 });
    ventana('fondo', x, x + 2.2, 2.0, 3.6, 24.6, { vidrio: GL, marco: DK, nx: 2 });
  }
  // rooftop equipment
  caja(47, 49.5, 13.8, 14.9, 15, 17, 'metal', 0xa9adaf);
  caja(52, 54, 13.8, 14.8, 17, 19, 'metal', 0xa9adaf);

  // ================= ENTRANCE CANOPY =================
  const YI = 5.4, YO = 4.7;
  const mix = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k];
  const up = (p, dy) => [p[0], p[1] + dy, p[2]];
  const canopy = (i0, i1, o0, o1, n, br) => {
    cuad(i0, i1, o1, o0, 'metal', CAN);
    cuad(up(o0, -0.16), up(o1, -0.16), up(o1, 0.03), up(o0, 0.03), 'metal', 0x6c7673);
    for (let k = 0; k <= n; k++) {
      const p = mix(i0, i1, k / n), q = mix(o0, o1, k / n);
      cuad(p, q, up(q, 0.07), up(p, 0.07), 'metal', 0xb3bbb7);
      if (br && k % br === 0) {
        const r = mix(p, q, 0.85);
        cuad(up(p, -1.2), up(r, -0.12), up(r, 0), up(p, -1.02), 'metal', STR);
        cuad(up(p, -0.16), up(q, -0.12), q, p, 'metal', STR);
      }
    }
  };
  canopy([R, YI, C], [31.6, YI, C], [R, YO, 9.75], [31.6, YO, 9.75], 14, 3);
  canopy(P(0, -0.2, YI), P(LEN, -0.2, YI), P(0, 1.4, YO), P(LEN, 1.4, YO), 20, 3);
  canopy([41, YI, S], [46.2, YI, S], [41, YO, -1.1], [46.2, YO, -1.1], 10, 3);
  // corner pieces
  const o0 = P(0, 1.4, YO), i0 = P(0, -0.2, YI), oB = P(LEN, 1.4, YO);
  cuad([31.6, YO, 9.75], o0, i0, [33.8, YI, 8.9], 'metal', CAN);
  cuad([31.6, YO, 9.75], [33.8, YI, 8.9], [34.1, YI, C], [31.6, YI, C], 'metal', CAN);
  cuad(up([31.6, YO, 9.75], -0.16), up(o0, -0.16), up(o0, 0.03), [31.6, YO + 0.03, 9.75], 'metal', 0x6c7673);
  const cB = [41, YI, S], fB = [41, YO, -1.1];
  cuad(cB, oB, fB, mix(fB, cB, 0.5), 'metal', CAN);
  cuad(up(oB, -0.16), up(fB, -0.16), up(fB, 0.03), up(oB, 0.03), 'metal', 0x6c7673);
}
