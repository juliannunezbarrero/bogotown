export const medidas = { ancho: 11, fondo: 6.5, alto: 4.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xe0d9c8, LISO = 0xd9d3c4, NEGRO = 0x24262a, ZF = 0.1;
  const TEJAS = [0xb0714f, 0xa5633f, 0xbd8464, 0x9b6049, 0xb57a5a];
  const H = 3.3;

  // ---------- Massing (follows the stepped lot outline) ----------
  caja(0.5, 11, 0, 3.12, ZF, 0.4, 'concreto', MURO);           // front sign wall
  caja(0.5, 11, 3.12, H, 0.05, 0.45, 'liso', LISO);            // smooth coping
  caja(0.5, 2, 0, 2.96, 0.4, 2.03, 'concreto', MURO);
  caja(2, 5.5, 0, 2.96, 0.4, 6.1, 'concreto', MURO);
  caja(5.5, 11, 0, 2.96, 0.4, 6.3, 'concreto', MURO);
  caja(0, 2, 0, 2.96, 4.1, 6.1, 'concreto', MURO);
  caja(10.8, 11, 2.96, H, 0.45, 6.3, 'liso', LISO);            // right party parapet
  caja(0.5, 2, 0, 0.08, 2.03, 4.1, 'ladrillo', 0x9a5f48);      // entrance floor
  pano('frente', 0.5, 11, 0, 0.12, ZF - 0.01, 'liso', 0xa9a294);
  pano('frente', 0.5, 11, 1.98, 1.995, ZF - 0.008, 'liso', 0xc3bcab);
  pano('izq', 0.12, 2.0, 0.02, 3.1, 0.49, 'liso', LISO);

  // ---------- Hipped clay tile roof ----------
  const X0 = 0.15, X1 = 10.85, R0 = 2.9, R1 = 8.1;
  const Z0 = 0.5, Z1 = 6.0, ZR = 3.25, YE = 3.05, YR = 4.5, D = 2.75, S = YR - YE;
  caja(X0, X1, 2.93, YE, Z0, Z1, 'liso', 0x8a6552);
  const base = 0x8d5540;
  cuad([X0, YE, Z0], [X1, YE, Z0], [R1, YR, ZR], [R0, YR, ZR], 'liso', base);
  cuad([X1, YE, Z1], [X0, YE, Z1], [R0, YR, ZR], [R1, YR, ZR], 'liso', base);
  cuad([X0, YE, ZR], [X0, YE, Z1], [R0, YR, ZR], [X0, YE, Z0], 'liso', base);
  cuad([X1, YE, ZR], [X1, YE, Z0], [R1, YR, ZR], [X1, YE, Z1], 'liso', base);

  // translucent grey roof sheets seen on the front slope
  const claros = [[3.2, 4.2], [5.85, 7.1]];
  const F = (x, t, l) => [x, YE + S * t + l, Z0 + D * t];
  const B = (x, t, l) => [x, YE + S * t + l, Z1 - D * t];
  const L = (z, t, l) => [X0 + D * t, YE + S * t + l, z];
  const R = (z, t, l) => [X1 - D * t, YE + S * t + l, z];

  const teja = (P, a, b, t0, t1, col) => {
    const m = (a + b) / 2, h = 0.075, e = 0.006;
    cuad(P(a, t0, e), P(m, t0, h), P(m, t1, h), P(a, t1, e), 'liso', col);
    cuad(P(m, t0, h), P(b, t0, e), P(b, t1, e), P(m, t1, h), 'liso', col);
  };

  const N = 44, w = (X1 - X0) / N, C = 7;
  for (let i = 0; i < N; i++) {
    const a = X0 + i * w, b = a + w, m = (a + b) / 2;
    const tm = Math.min(1, (m - X0) / D, (X1 - m) / D);
    teja(B, a, b, 0, tm, TEJAS[(i * 3) % 5]);
    if (claros.some(c => m > c[0] && m < c[1])) continue;
    for (let j = 0; j < C; j++) {
      const t0 = j / C, t1 = Math.min((j + 1) / C, tm);
      if (t1 - t0 < 0.02) break;
      teja(F, a, b, t0, t1, TEJAS[(i * 7 + j * 3 + ((i * j) % 4)) % 5]);
    }
  }
  const NZ = 22, wz = (Z1 - Z0) / NZ;
  for (let i = 0; i < NZ; i++) {
    const a = Z0 + i * wz, b = a + wz, m = (a + b) / 2;
    const tm = Math.min((m - Z0) / D, (Z1 - m) / D);
    for (let j = 0; j < 4; j++) {
      const t0 = j / 4, t1 = Math.min((j + 1) / 4, tm);
      if (t1 - t0 < 0.02) break;
      teja(L, a, b, t0, t1, TEJAS[(i * 3 + j * 2) % 5]);
      teja(R, a, b, t0, t1, TEJAS[(i * 2 + j * 3) % 5]);
    }
  }
  for (const [a, b] of claros) {
    cuad(F(a, 0, 0.04), F(b, 0, 0.04), F(b, 1, 0.04), F(a, 1, 0.04), 'vidrio', 0xb5b7b4);
    const n = Math.round((b - a) / 0.16);
    for (let k = 0; k <= n; k++) {
      const x = a + (b - a - 0.035) * k / n;
      cuad(F(x, 0, 0.055), F(x + 0.035, 0, 0.055), F(x + 0.035, 1, 0.055), F(x, 1, 0.055), 'metal', 0x9b9c98);
    }
  }
  // ridge and hip caps
  caja(R0 - 0.05, R1 + 0.05, YR - 0.05, YR + 0.1, ZR - 0.1, ZR + 0.1, 'liso', 0xa86a4c);
  const lima = (x, z, xr) => {
    const sx = x < xr ? 1 : -1, sz = z < ZR ? 1 : -1, o = 0.075;
    const p = [x, YE, z], q = [xr, YR, ZR], u = 0.1;
    const dx = o * sx, dz = -o * sz;
    cuad([p[0] + dx, p[1], p[2]], [p[0], p[1] + u, p[2]], [q[0], q[1] + u, q[2]], [q[0] + dx, q[1], q[2]], 'liso', 0xa86a4c);
    cuad([p[0], p[1] + u, p[2]], [p[0], p[1], p[2] - dz], [q[0], q[1], q[2] - dz], [q[0], q[1] + u, q[2]], 'liso', 0xb0714f);
  };
  lima(X0, Z0, R0); lima(X0, Z1, R0); lima(X1, Z0, R1); lima(X1, Z1, R1);

  // ---------- "LA ARBOLEDA" raised lettering ----------
  const zl = ZF - 0.03, y0 = 2.27, hl = 0.34, g = 0.05;
  const trazo = (xa, ya, xb, yb) => {
    const dx = xb - xa, dy = yb - ya, n = Math.sqrt(dx * dx + dy * dy);
    const ox = -dy / n * g / 2, oy = dx / n * g / 2;
    cuad([xa + ox, ya + oy, zl], [xb + ox, yb + oy, zl], [xb - ox, yb - oy, zl], [xa - ox, ya - oy, zl], 'liso', NEGRO);
  };
  const arco = (cx, cy, rx, ry, a0, a1, n) => {
    for (let k = 0; k < n; k++) {
      const p = a0 + (a1 - a0) * k / n, q = a0 + (a1 - a0) * (k + 1) / n;
      trazo(cx + rx * Math.cos(p), cy + ry * Math.sin(p), cx + rx * Math.cos(q), cy + ry * Math.sin(q));
    }
  };
  const PI = Math.PI, yt = y0 + hl, ym = y0 + hl / 2;
  const letra = {
    L: (a, b) => { trazo(a, y0, a, yt); trazo(a, y0 + g / 2, b, y0 + g / 2); },
    A: (a, b) => {
      const m = (a + b) / 2, q = (b - a) * 0.17;
      trazo(a, y0, m, yt); trazo(m, yt, b, y0);
      trazo(a + q, y0 + hl * 0.33, b - q, y0 + hl * 0.33);
    },
    E: (a, b) => {
      trazo(a, y0, a, yt);
      trazo(a, y0 + g / 2, b, y0 + g / 2); trazo(a, ym, b, ym); trazo(a, yt - g / 2, b, yt - g / 2);
    },
    O: (a, b) => arco((a + b) / 2, ym, (b - a) / 2, hl / 2 - g / 2, 0, 2 * PI, 16),
    D: (a, b) => { trazo(a, y0, a, yt); arco(a, ym, b - a, hl / 2 - g / 2, -PI / 2, PI / 2, 9); },
    R: (a, b) => {
      trazo(a, y0, a, yt);
      arco(a, y0 + hl * 0.71, b - a, hl * 0.22, -PI / 2, PI / 2, 7);
      trazo(a + (b - a) * 0.4, y0 + hl * 0.48, b, y0);
    },
    B: (a, b) => {
      trazo(a, y0, a, yt);
      arco(a, y0 + hl * 0.72, (b - a) * 0.88, hl * 0.21, -PI / 2, PI / 2, 7);
      arco(a, y0 + hl * 0.29, b - a, hl * 0.22, -PI / 2, PI / 2, 7);
    }
  };
  const texto = [['L', 153, 167], ['A', 180, 203], ['A', 234, 257], ['R', 269, 285], ['B', 301, 317],
    ['O', 330, 355], ['L', 370, 382], ['E', 397, 411], ['D', 424, 444], ['A', 454, 478]];
  for (const [c, a, b] of texto) letra[c](1.5 + (a - 153) * 0.01538, 1.5 + (b - 153) * 0.01538);
  aviso('frente', 1.5, 4.0, 1.98, 2.15, ZF - 0.02, 'AK. 45 # 127 - 70', { fondo: MURO, tinta: NEGRO });

  // logo
  caja(0.78, 0.88, 2.5, 2.61, 0.06, ZF, 'liso', NEGRO);
  caja(0.86, 1.18, 2.42, 2.48, 0.05, ZF, 'liso', NEGRO);
  caja(1.0, 1.06, 2.48, 2.57, 0.06, ZF, 'liso', NEGRO);
  caja(0.95, 1.08, 2.26, 2.42, 0.05, ZF, 'liso', 0xd9702f);

  // ---------- Lamps, security posts, downpipe ----------
  for (const [x, top] of [[1.8, 3.92], [2.08, 3.82]]) {
    caja(x - 0.025, x + 0.025, 2.85, top, 0.0, 0.05, 'metal', NEGRO);
    caja(x - 0.03, x + 0.03, 2.88, 2.95, 0.04, ZF, 'metal', NEGRO);
    caja(x - 0.02, x + 0.02, top - 0.04, top, -0.3, 0.02, 'metal', NEGRO);
    caja(x - 0.11, x + 0.11, top - 0.08, top + 0.03, -0.46, -0.28, 'metal', 0x6d7073);
  }
  for (const x of [4.35, 10.4]) {
    caja(x - 0.02, x + 0.02, 3.12, 3.18, -0.12, 0.06, 'metal', NEGRO);
    caja(x - 0.1, x + 0.1, 3.08, 3.2, -0.22, -0.1, 'metal', 0x55585a);
  }
  for (const x of [4.3, 7.6]) {
    caja(x - 0.02, x + 0.02, H - 0.02, 4.1, 0.2, 0.24, 'metal', NEGRO);
    cuad([x - 0.025, 4.05, 0.22], [x + 0.025, 4.05, 0.22], [x + 0.13, 4.35, 0.22], [x + 0.08, 4.35, 0.22], 'metal', NEGRO);
  }
  caja(10.9, 10.96, 0, 3.12, 0.04, ZF, 'metal', 0x3c4a44);

  // ---------- Recessed entrance on the left ----------
  ventana('frente', 0.12, 0.92, 0.95, 2.4, 4.1, { vidrio: 0x39444a, marco: NEGRO, nx: 2, ny: 2 });
  ventana('frente', 1.04, 1.9, 0.08, 2.4, 4.1, { vidrio: 0x2f383d, marco: NEGRO, nx: 2, ny: 3 });
  ventana('izq', 2.25, 3.95, 0.08, 2.4, 2, { vidrio: 0x2b3236, marco: NEGRO, nx: 2, ny: 1 });
  for (let k = 0; k <= 12; k++) {                               // black barred gate
    const z = 2.3 + k * 0.13;
    caja(1.92, 1.945, 0.08, 2.4, z, z + 0.025, 'metal', NEGRO);
  }
  for (const y of [0.18, 1.2, 2.28]) caja(1.91, 2, y, y + 0.05, 2.25, 3.95, 'metal', NEGRO);

  // ---------- Inferred left and rear openings ----------
  ventana('izq', 4.6, 5.6, 1.1, 2.3, 0, { vidrio: 0x46525a, marco: 0x3a3d40, nx: 2 });
  ventana('fondo', 0.8, 2.0, 1.1, 2.3, 6.1, { vidrio: 0x46525a, marco: 0x3a3d40, nx: 2 });
  ventana('fondo', 3.2, 4.4, 1.1, 2.3, 6.1, { vidrio: 0x46525a, marco: 0x3a3d40, nx: 2 });
  ventana('fondo', 6.6, 7.8, 1.1, 2.3, 6.3, { vidrio: 0x46525a, marco: 0x3a3d40, nx: 2 });
  caja(9.0, 9.9, 0, 2.2, 6.28, 6.34, 'metal', 0x3a3d40);
}
