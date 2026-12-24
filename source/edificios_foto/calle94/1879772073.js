export const medidas = { ancho: 18.0, fondo: 27.1, alto: 16.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdedcd7, J = 0xb8b6b1, ST = 0xa9a7a1, MA = 0x4a413a, GL = 0x5d6d76, CU = 0x8ea699, BK = 0x1d1d1f;
  const X0 = 4.15, X1 = 17.65, ZF = 2.2, ZB = 22, YB = 4.8, YR = 14.7, YT = 15.4;
  const C = 10.9, R = 2.5, D = 0.6;
  const opt = (nx, ny) => ({ vidrio: GL, marco: MA, nx: nx, ny: ny });

  // ---------- massing ----------
  caja(X0, X1, YB, YR, ZF, ZB, 'liso', W);
  caja(4.75, 14.0, 0, YB, 3.6, ZB, 'liso', W);
  caja(14.0, X1, 0, YB, 5.0, ZB, 'liso', W);
  caja(17.2, X1, 0, YB, 2.4, 5.0, 'liso', W);
  // parapets and roof
  caja(X0, X1, YR, YT, ZF, ZF + 0.25, 'liso', W);
  caja(X0, X1, YR, YT, ZB - 0.25, ZB, 'liso', W);
  caja(X0, X0 + 0.25, YR, YT, ZF + 0.25, ZB - 0.25, 'liso', W);
  caja(X1 - 0.25, X1, YR, YT, ZF + 0.25, ZB - 0.25, 'liso', W);
  techo(X0 + 0.25, X1 - 0.25, ZF + 0.25, ZB - 0.25, YR + 0.02, 'concreto', 0x8f8d88);
  caja(9.5, 13.5, YR, 16.3, 14, 18.5, 'liso', 0xd2d0cb);
  caja(6.2, 7.6, YR, 15.5, 11, 12.4, 'metal', 0x9a9c9d);

  // ---------- curved central bay ----------
  const bx = t => C + R * t;
  const bz = (t, o) => ZF - D * (1 - t * t) - o;
  const parche = (t0, t1, y0, top, o, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      cuad([bx(a), y0, bz(a, o)], [bx(b), y0, bz(b, o)], [bx(b), top(b), bz(b, o)], [bx(a), top(a), bz(a, o)], mat, col);
    }
  };
  const N = 12;
  parche(-1, 1, YB, () => YT, 0, N, 'liso', W);
  for (let i = 0; i < N; i++) {
    const a = -1 + 2 * i / N, b = -1 + 2 * (i + 1) / N;
    [[YB, ZF], [YT, ZF + 0.02]].forEach(q => {
      cuad([bx(a), q[0], bz(a, 0)], [bx(b), q[0], bz(b, 0)], [bx(b), q[0], q[1]], [bx(a), q[0], q[1]], 'liso', W);
    });
  }
  const bayWin = (t0, t1, y0, top, n, mull, trans) => {
    const m = 0.032;
    parche(t0 - m, t1 + m, y0 - 0.08, t => top(Math.max(t0, Math.min(t1, t))) + 0.08, 0.03, n, 'metal', MA);
    parche(t0, t1, y0, top, 0.06, n, 'vidrio', GL);
    mull.forEach(t => parche(t - 0.012, t + 0.012, y0, top, 0.08, 1, 'metal', MA));
    if (trans) parche(t0, t1, trans, () => trans + 0.06, 0.08, n, 'metal', MA);
  };
  bayWin(-0.7, -0.25, 6.05, () => 7.7, 3, [], 0);
  bayWin(0.0, 0.7, 6.05, () => 7.7, 4, [0.35], 0);
  bayWin(-0.7, -0.25, 8.95, () => 10.55, 3, [], 0);
  bayWin(0.0, 0.7, 8.95, () => 10.55, 4, [0.35], 0);
  bayWin(-0.7, 0.7, 11.45, t => 14.2 - 0.55 * (t / 0.7) * (t / 0.7), 10, [-0.25, 0.25], 12.35);

  // ---------- front windows, upper floors ----------
  const filas = [[6.05, 7.7], [8.95, 10.55], [11.45, 14.0]];
  const cols = [[5.1, 7.7], [14.1, 16.7]];
  filas.forEach(f => cols.forEach(c => {
    ventana('frente', c[0], c[1], f[0], f[1], ZF, opt(2, 1));
  }));

  // ---------- stone joints ----------
  const h = 0.53;
  for (let k = 0; k < 20; k++) {
    const y = YB + h * k + 0.02;
    const f = filas.find(r => y > r[0] - 0.12 && y < r[1] + 0.12);
    const segs = f ? [[X0, 5.0], [7.8, C - R], [C + R, 14.0], [16.8, X1]] : [[X0, C - R], [C + R, X1]];
    segs.forEach(s => pano('frente', s[0], s[1], y, y + 0.025, ZF - 0.012, 'liso', J));
    const top = () => y + 0.025;
    if (!f) parche(-1, 1, y, top, 0.014, N, 'liso', J);
    else { parche(-1, -0.76, y, top, 0.014, 2, 'liso', J); parche(0.76, 1, y, top, 0.014, 2, 'liso', J); }
    pano('izq', ZF, 7.8, y, y + 0.025, X0 - 0.012, 'liso', J);
    if (!f) pano('izq', 7.8, ZB, y, y + 0.025, X0 - 0.012, 'liso', J);
    pano('der', ZF, f ? 8.6 : ZB, y, y + 0.025, X1 + 0.012, 'liso', J);
  }
  // weathered stone patches near the parapet
  [[4.9, 6.3, 14.45, 14.95], [6.6, 7.5, 14.35, 14.85], [14.2, 15.4, 14.5, 15.0], [15.6, 17.1, 14.3, 14.95]].forEach(s =>
    pano('frente', s[0], s[1], s[2], s[3], ZF - 0.008, 'concreto', ST));
  pano('izq', 3.2, 5.0, 14.4, 14.95, X0 - 0.008, 'concreto', ST);
  // coping
  caja(X0, C - R, YT, YT + 0.06, ZF, ZF + 0.27, 'liso', 0xc3c1bb);
  caja(C + R, X1, YT, YT + 0.06, ZF, ZF + 0.27, 'liso', 0xc3c1bb);
  caja(X0, X0 + 0.27, YT, YT + 0.06, ZF + 0.27, ZB, 'liso', 0xc3c1bb);
  caja(X1 - 0.27, X1, YT, YT + 0.06, ZF + 0.27, ZB, 'liso', 0xc3c1bb);

  // ---------- ground floor: three tall curved-top windows ----------
  const ZG = 3.6;
  const alta = (a0, a1, y0, top, n, mull) => {
    const tira = (p0, p1, yb, extra, z, mat, col) => {
      for (let i = 0; i < n; i++) {
        const a = p0 + (p1 - p0) * i / n, b = p0 + (p1 - p0) * (i + 1) / n;
        const ta = top(Math.max(a0, Math.min(a1, a))) + extra, tb = top(Math.max(a0, Math.min(a1, b))) + extra;
        cuad([a, yb, z], [b, yb, z], [b, tb, z], [a, ta, z], mat, col);
      }
    };
    tira(a0 - 0.07, a1 + 0.07, y0 - 0.07, 0.07, ZG - 0.02, 'metal', MA);
    tira(a0, a1, y0, 0, ZG - 0.05, 'vidrio', CU);
    for (let i = 1; i < mull; i++) {
      const x = a0 + (a1 - a0) * i / mull;
      pano('frente', x - 0.02, x + 0.02, y0, top(x) - 0.02, ZG - 0.07, 'metal', 0x6d776f);
    }
  };
  const G = 10.0;
  alta(6.8, 8.1, 0.6, x => 3.25 + 0.75 * Math.sin((x - 6.8) / 1.3 * Math.PI / 2), 6, 3);
  alta(G - 1.25, G + 1.25, 0.6, x => 4.4 - 0.4 * Math.pow((x - G) / 1.25, 2), 10, 4);
  alta(11.9, 13.2, 0.6, x => 3.25 + 0.75 * Math.sin((13.2 - x) / 1.3 * Math.PI / 2), 6, 3);
  for (let k = 1; k < 8; k++) {
    const y = k * 0.55;
    [[4.75, 6.65], [13.35, 14.0]].forEach(s => pano('frente', s[0], s[1], y, y + 0.025, ZG - 0.012, 'liso', J));
  }

  // ---------- entrance: arched, recessed porch ----------
  const arco = x => 4.05 + 0.55 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 15.6) / 1.6, 2)));
  for (let i = 0; i < 12; i++) {
    const a = 14.0 + 3.2 * i / 12, b = 14.0 + 3.2 * (i + 1) / 12;
    cuad([a, arco(a), 3.0], [b, arco(b), 3.0], [b, YB, 3.0], [a, YB, 3.0], 'liso', W);
    cuad([a, arco(a), 3.0], [b, arco(b), 3.0], [b, arco(b), 5.0], [a, arco(a), 5.0], 'liso', 0xd0cec8);
  }
  caja(13.75, 14.0, 0, YB, 3.0, 3.6, 'liso', W);
  ventana('frente', 14.6, 16.7, 3.15, 4.3, 5.0, opt(2, 1));
  caja(14.55, 16.55, 0.3, 2.75, 4.93, 5.0, 'liso', 0x5a2f1c);
  [[14.63, 15.52], [15.58, 16.47]].forEach(d => {
    caja(d[0], d[1], 0.32, 2.67, 4.88, 4.93, 'liso', 0x8d4b2b);
    pano('frente', d[0] + 0.12, d[1] - 0.12, 0.5, 1.3, 4.87, 'liso', 0x7c4024);
    pano('frente', d[0] + 0.12, d[1] - 0.12, 1.45, 2.5, 4.87, 'liso', 0x7c4024);
  });
  caja(15.42, 15.47, 1.2, 1.7, 4.82, 4.88, 'metal', 0xc0b48a);
  caja(15.63, 15.68, 1.2, 1.7, 4.82, 4.88, 'metal', 0xc0b48a);

  // ---------- forecourt, planter walls, fence and gate ----------
  caja(X0, X1, 0, 0.15, 1.0, 5.0, 'concreto', 0xb5b1a9);
  caja(14.0, 17.2, 0.15, 0.3, 3.6, 5.0, 'concreto', 0xc4c0b8);
  caja(X0, 14.1, 0, 0.8, 1.0, 1.25, 'concreto', 0xc9c6bf);
  caja(16.4, X1, 0, 0.8, 1.0, 1.25, 'concreto', 0xc9c6bf);
  caja(X0, 13.6, 0.15, 0.65, 1.25, 2.1, 'concreto', 0x5d5140);
  for (let i = 0; i < 12; i++) {
    const x = 4.3 + i * 0.77;
    caja(x, x + 0.6, 0.6, 0.95 + 0.12 * (i % 3), 1.35, 1.95, 'liso', i % 2 ? 0x55702f : 0x466329);
  }
  baranda('frente', X0, 14.1, 0.8, 1.12, { alto: 1.25, color: BK, cada: 0.16 });
  baranda('frente', 16.4, X1, 0.8, 1.12, { alto: 1.25, color: BK, cada: 0.16 });
  [14.15, 15.22, 16.3].forEach(x => caja(x, x + 0.07, 0.1, 2.45, 1.08, 1.15, 'metal', BK));
  caja(14.15, 16.37, 2.38, 2.45, 1.08, 1.15, 'metal', BK);
  baranda('frente', 14.2, 16.32, 0.15, 1.12, { alto: 2.25, color: BK, cada: 0.14 });

  // ---------- left side ----------
  [4.3, 5.6, 6.9].forEach(z => ventana('izq', z, z + 0.75, 2.4, 4.2, 4.75, opt(1, 1)));
  const lado = [
    [[8.2, 9.0, 6.3, 7.3], [10.0, 11.5, 5.9, 7.7], [12.6, 13.3, 6.5, 7.4], [15.0, 16.8, 5.9, 7.7], [18.8, 20.0, 5.9, 7.7]],
    [[8.2, 9.0, 9.4, 10.3], [10.0, 11.5, 8.9, 10.5], [12.6, 13.3, 9.5, 10.4], [15.0, 16.8, 8.9, 10.5], [18.8, 20.0, 8.9, 10.5]],
    [[8.2, 8.8, 11.6, 13.9], [9.3, 9.9, 11.6, 13.9], [10.6, 12.2, 11.6, 13.9], [13.8, 14.5, 12.4, 13.7], [15.2, 16.9, 11.9, 13.7], [18.8, 20.0, 11.9, 13.7]]
  ];
  lado.forEach(f => f.forEach(v => ventana('izq', v[0], v[1], v[2], v[3], X0, opt(v[1] - v[0] > 1.3 ? 2 : 1, 1))));

  // ---------- right side (plausible, sparse) ----------
  filas.forEach(f => {
    [[9, 10], [13, 14.4], [17.5, 18.9]].forEach(z =>
      ventana('der', z[0], z[1], f[0] + 0.1, Math.min(f[1], 13.5), X1, opt(1, 1)));
  });

  // ---------- back ----------
  filas.forEach(f => {
    rejilla(X0 + 0.6, X1 - 0.6, f[0], Math.min(f[1], 13.6), 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, opt(2, 1));
    }, { margenX: 0.5, margenY: 0 });
  });
  caja(X0, X1, 0, 3.6, ZB, 26.5, 'liso', 0xd6d4ce);
  techo(X0, X1, ZB, 26.5, 3.62, 'concreto', 0x97948d);
  [5.2, 9.6, 14.0].forEach(x => ventana('fondo', x, x + 2.6, 0.9, 2.8, 26.5, opt(2, 1)));

  // ---------- low garage wing with planted terrace, left ----------
  caja(0.1, 4.75, 2.9, 4.2, 8.8, 26.5, 'liso', W);
  caja(0.1, 0.35, 0, 2.9, 8.8, 26.5, 'liso', W);
  caja(0.35, 4.75, 0, 2.9, 10.5, 26.5, 'liso', 0x35322f);
  for (let i = 0; i < 12; i++) {
    const y = 0.2 + i * 0.22;
    caja(0.35, 4.75, y, y + 0.1, 10.42, 10.5, 'metal', 0x5b5047);
  }
  caja(4.1, 4.75, 0, 4.6, 8.7, 9.4, 'ladrillo', 0xa9825f);
  caja(0.3, 4.05, 4.2, 4.65, 9.05, 9.6, 'liso', 0x5f7a3a);
  baranda('frente', 0.12, 4.1, 4.2, 8.9, { alto: 1.0, color: BK, cada: 0.25 });
  baranda('izq', 8.9, 26.4, 4.2, 0.2, { alto: 1.0, color: BK, cada: 0.4 });
}
