export const medidas = { ancho: 25.1, fondo: 67.7, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8a4a38, BRICK2 = 0x7b4133, CREAM = 0xcfc3a0, CREAM2 = 0xbdb08e, WHITE = 0xe2ddd0;
  const TILE = 0x9a5140, TILE2 = 0x74392d, GLASS = 0x3b4549, DARK = 0x24282a;
  const X0 = 5, X1 = 23, D = 13, H = 7.1;

  // ---------- main volume ----------
  caja(X0, X1, 0, H, 0, D, 'ladrillo', BRICK);

  // front claddings: cream ground floor (left), plaster panel (centre), projecting bay (right)
  caja(X0, 14.0, 0, 3.85, -0.08, 0, 'concreto', CREAM);
  caja(X0, 14.0, 0, 0.45, -0.13, 0, 'concreto', CREAM2);
  caja(X0, 14.0, 3.85, 4.05, -0.22, 0, 'concreto', WHITE);
  caja(14.1, 16.7, 2.3, H, -0.08, 0, 'concreto', CREAM);
  caja(14.1, 16.7, 2.2, 2.3, -0.14, 0, 'concreto', CREAM2);
  for (const y of [3.5, 4.7, 5.9]) caja(14.1, 16.7, y, y + 0.03, -0.09, 0, 'liso', 0xa99d7d);
  caja(16.7, 20.9, 0, 6.85, -0.25, 0, 'concreto', CREAM);
  caja(16.6, 21.0, 0, 0.8, -0.31, 0, 'concreto', CREAM2);
  caja(16.6, 21.0, 3.85, 4.0, -0.36, 0, 'concreto', CREAM2);
  caja(16.6, 21.0, 6.75, 6.95, -0.36, 0, 'concreto', WHITE);

  // diamond lattice in front of a pane on the main facade
  function reja(a0, a1, y0, y1, z) {
    const s = 1.6, w = 0.035, h = y1 - y0, step = 0.36, run = h / s;
    for (let c = a0 - run + step / 2; c < a1; c += step) {
      const xa = Math.max(a0, c), xb = Math.min(a1 - w, c + run);
      if (xb - xa < 0.06) continue;
      const ya = y0 + s * (xa - c), yb = y0 + s * (xb - c);
      cuad([xa, ya, z], [xa + w, ya, z], [xb + w, yb, z], [xb, yb, z], 'liso', WHITE);
      const ma = a0 + a1 - xa, mb = a0 + a1 - xb;
      cuad([ma - w, ya, z], [ma, ya, z], [mb, yb, z], [mb - w, yb, z], 'liso', WHITE);
    }
  }
  function grupo(a0, a1, y0, y1, n, p, gap) {
    const w = (a1 - a0 - gap * (n - 1)) / n;
    for (let i = 0; i < n; i++) {
      const a = a0 + i * (w + gap);
      ventana('frente', a, a + w, y0, y1, p, { vidrio: GLASS, marco: WHITE, grosor: 0.08, saliente: 0.07 });
      reja(a + 0.07, a + w - 0.07, y0 + 0.07, y1 - 0.07, p - 0.05);
    }
  }

  // upper windows, left half
  grupo(5.7, 8.1, 5.05, 6.6, 3, 0, 0.05);
  grupo(9.9, 12.7, 5.05, 6.6, 3, 0, 0.05);
  caja(X0, 8.35, 4.6, 4.98, -0.42, 0, 'concreto', CREAM2);
  caja(9.6, 13.0, 4.6, 4.98, -0.42, 0, 'concreto', CREAM2);
  caja(5.55, 8.25, 6.63, 6.8, -0.12, 0, 'concreto', CREAM);
  caja(9.75, 12.85, 6.63, 6.8, -0.12, 0, 'concreto', CREAM);

  // entrance with dark metal grille
  caja(6.2, 8.5, 0, 0.18, -0.6, 0, 'concreto', 0x9b9383);
  caja(6.3, 6.5, 0.18, 3.25, -0.18, 0, 'concreto', CREAM2);
  caja(8.2, 8.4, 0.18, 3.25, -0.18, 0, 'concreto', CREAM2);
  caja(6.3, 8.4, 3.05, 3.25, -0.24, 0, 'concreto', CREAM2);
  ventana('frente', 6.5, 8.2, 0.18, 3.05, -0.08, { vidrio: 0x46544f, marco: DARK, grosor: 0.1, saliente: 0.07, nx: 7, ny: 2 });
  caja(8.95, 9.4, 2.75, 3.0, -0.11, 0, 'liso', 0x30363c);

  // ground-floor window, left half, with clerestory
  grupo(9.9, 12.7, 1.3, 3.0, 3, -0.08, 0.06);
  ventana('frente', 9.9, 12.7, 3.2, 3.65, -0.08, { vidrio: GLASS, marco: 0x6b5a48, nx: 3 });
  caja(9.7, 12.9, 1.12, 1.27, -0.22, 0, 'concreto', CREAM2);
  caja(9.7, 12.9, 3.03, 3.15, -0.16, 0, 'concreto', CREAM2);

  // right bay: three windows per floor
  for (let i = 0; i < 3; i++) {
    const a = 17.0 + i * 1.28;
    grupo(a, a + 1.04, 5.0, 6.55, 1, -0.25, 0);
    grupo(a, a + 1.04, 1.35, 3.05, 1, -0.25, 0);
    ventana('frente', a, a + 1.04, 3.2, 3.65, -0.25, { vidrio: GLASS, marco: 0x6b5a48 });
    caja(a, a + 1.04, 4.2, 4.7, -0.3, -0.25, 'concreto', CREAM2);
  }
  caja(16.8, 20.8, 4.8, 4.95, -0.42, 0, 'concreto', WHITE);
  caja(16.8, 20.8, 1.15, 1.3, -0.4, 0, 'concreto', CREAM2);

  // downpipes
  caja(13.99, 14.11, 0, H, -0.16, 0, 'metal', WHITE);
  caja(22.78, 22.9, 0, H, -0.12, 0, 'metal', WHITE);

  // ---------- eaves and hipped tile roof ----------
  const ex0 = 4.55, ex1 = 23.45, ez0 = -0.5, ez1 = 13.5, ey = 7.4;
  const rx0 = 10.3, rx1 = 16.4, rz = 6.5, ry = 11.7;
  caja(X0 - 0.15, X1 + 0.15, 6.9, 7.15, -0.2, D + 0.2, 'concreto', WHITE);
  caja(ex0, ex1, 7.15, ey, ez0, ez1, 'liso', WHITE);
  const A = [ex0, ey, ez0], B = [ex1, ey, ez0], C = [ex1, ey, ez1], E = [ex0, ey, ez1];
  const R0 = [rx0, ry, rz], R1 = [rx1, ry, rz];
  cuad(A, B, R1, R0, 'liso', TILE);
  cuad(C, E, R0, R1, 'liso', TILE);
  cuad(E, [ex0, ey, rz], A, R0, 'liso', TILE);
  cuad(B, [ex1, ey, rz], C, R1, 'liso', TILE);

  // tile channels running up each slope
  const o = 0.03, tw = 0.13;
  for (let x = ex0 + 0.25; x < ex1 - 0.2; x += 0.42) {
    let t = 1;
    if (x < rx0) t = (x - ex0) / (rx0 - ex0);
    else if (x + tw > rx1) t = (ex1 - x - tw) / (ex1 - rx1);
    if (t < 0.03) continue;
    const y = ey + (ry - ey) * t + o;
    const zf = ez0 + (rz - ez0) * t, zb = ez1 + (rz - ez1) * t;
    cuad([x, ey + o, ez0], [x + tw, ey + o, ez0], [x + tw, y, zf], [x, y, zf], 'liso', TILE2);
    cuad([x, ey + o, ez1], [x + tw, ey + o, ez1], [x + tw, y, zb], [x, y, zb], 'liso', TILE2);
  }
  for (let z = ez0 + 0.25; z < ez1 - 0.2; z += 0.42) {
    const t = z < rz ? (z - ez0) / (rz - ez0) : (ez1 - z - tw) / (ez1 - rz);
    if (t < 0.03) continue;
    const y = ey + (ry - ey) * t + o;
    const xl = ex0 + (rx0 - ex0) * t, xr = ex1 + (rx1 - ex1) * t;
    cuad([ex0, ey + o, z], [ex0, ey + o, z + tw], [xl, y, z + tw], [xl, y, z], 'liso', TILE2);
    cuad([ex1, ey + o, z], [ex1, ey + o, z + tw], [xr, y, z + tw], [xr, y, z], 'liso', TILE2);
  }
  // ridge and hip caps
  caja(rx0 - 0.1, rx1 + 0.1, ry - 0.1, ry + 0.1, rz - 0.13, rz + 0.13, 'liso', 0xa86450);
  function lima(p, q) {
    const w = 0.13, u = 0.06;
    cuad([p[0] - w, p[1] + u, p[2]], [p[0] + w, p[1] + u, p[2]],
         [q[0] + w, q[1] + u, q[2]], [q[0] - w, q[1] + u, q[2]], 'liso', 0xa86450);
  }
  lima(A, R0); lima(E, R0); lima(B, R1); lima(C, R1);

  // ---------- two dormers on the front slope ----------
  for (const cx of [11.3, 15.4]) {
    const a = cx - 0.75, b = cx + 0.75, zf = 1.5, yt = 9.9;
    caja(a, b, 8.3, yt, zf, 3.7, 'liso', WHITE);
    ventana('frente', a + 0.25, b - 0.25, 8.75, 9.75, zf, { vidrio: 0x66757c, marco: WHITE, nx: 2, ny: 2 });
    const l = a - 0.2, r = b + 0.2, f = zf - 0.25, top = 10.65;
    caja(l, r, yt, yt + 0.08, f, 3.8, 'liso', WHITE);
    const y = yt + 0.08, P = [cx, top, zf + 0.7], Q = [cx, top, 4.95];
    cuad([l, y, f], [cx, y, f], [r, y, f], P, 'liso', TILE);
    cuad([l, y, 3.8], [l, y, f], P, Q, 'liso', TILE);
    cuad([r, y, f], [r, y, 3.8], Q, P, 'liso', TILE);
  }

  // ---------- chimneys ----------
  caja(16.3, 17.6, 9.5, 12.5, 7.0, 8.0, 'ladrillo', 0xa8705a);
  caja(16.2, 17.7, 12.5, 12.7, 6.9, 8.1, 'concreto', CREAM2);
  caja(21.2, 22.0, 7.4, 10.3, 8.6, 9.4, 'ladrillo', 0x5d3a32);
  caja(21.1, 22.1, 10.3, 10.45, 8.5, 9.5, 'concreto', 0x55504a);

  // ---------- right side ----------
  caja(X1, X1 + 0.05, 0, 0.6, 0, D, 'concreto', CREAM2);
  for (const z of [2.2, 6.0, 9.8]) {
    for (const y of [1.5, 5.05]) {
      ventana('der', z, z + 1.3, y, y + 1.45, X1, { vidrio: GLASS, marco: WHITE, nx: 2, ny: 3 });
      caja(X1, X1 + 0.14, y - 0.15, y, z - 0.1, z + 1.4, 'concreto', CREAM2);
    }
  }
  // low wall closing the side passage, from the house to the right lot line
  caja(X1, 25.1, 0, 2.4, 4.4, 4.65, 'concreto', CREAM2);
  caja(X1, 25.1, 2.4, 2.5, 4.35, 4.7, 'concreto', 0x9d9280);

  // ---------- left side ----------
  caja(X0 - 0.05, X0, 0, 3.85, 0, 4, 'concreto', CREAM);
  ventana('izq', 1.3, 2.6, 5.05, 6.5, X0, { vidrio: GLASS, marco: WHITE, nx: 2, ny: 3 });
  ventana('izq', 5.2, 6.5, 5.05, 6.5, X0, { vidrio: GLASS, marco: WHITE, nx: 2, ny: 3 });

  // ---------- back ----------
  rejilla(6, 22, 0, 7, 5, 2, (a0, a1, y0, y1, i, j) => {
    const m = (a0 + a1) / 2, low = y0 < 1;
    if (low && (i === 1 || i === 2)) return; // covered by the rear wing
    if (low && i === 3) {
      ventana('fondo', m - 0.6, m + 0.6, 0.1, 2.5, D, { vidrio: GLASS, marco: 0x4a3a2e, nx: 2, ny: 3 });
    } else {
      const y = low ? 1.4 : 5.0;
      ventana('fondo', m - 0.8, m + 0.8, y, y + 1.45, D, { vidrio: GLASS, marco: WHITE, nx: 3, ny: 2 });
      caja(m - 0.9, m + 0.9, y - 0.14, y, D, D + 0.12, 'concreto', CREAM2);
    }
  }, { margenX: 0, margenY: 0 });

  // ---------- rear wing ----------
  // Not visible in any photo: inferred single-storey wing, so the model spans the cadastral lot depth.
  const wx0 = 9.2, wx1 = 15.6, wm = 12.4, wz = 67.5, we = 3.3, wr = 4.5;
  caja(wx0, wx1, 0, we, D, wz, 'ladrillo', BRICK2);
  caja(wx0 - 0.05, wx1 + 0.05, 0, 0.4, D, wz + 0.05, 'concreto', CREAM2);
  caja(wx0 - 0.25, wx1 + 0.25, we - 0.12, we, D, 67.7, 'concreto', WHITE);
  cuad([wx0 - 0.25, we, D], [wx0 - 0.25, we, 67.7], [wm, wr, 67.7], [wm, wr, D], 'liso', TILE);
  cuad([wx1 + 0.25, we, 67.7], [wx1 + 0.25, we, D], [wm, wr, D], [wm, wr, 67.7], 'liso', TILE);
  cuad([wx0, we, wz], [wm, we, wz], [wx1, we, wz], [wm, wr - 0.05, wz], 'ladrillo', BRICK2);
  caja(wm - 0.12, wm + 0.12, wr - 0.08, wr + 0.07, D, 67.7, 'liso', 0xa86450);
  for (let i = 0; i < 12; i++) {
    const z = 15.2 + i * 4.4;
    ventana('izq', z, z + 1.5, 1.2, 2.6, wx0, { vidrio: GLASS, marco: WHITE, nx: 2, ny: 2 });
    caja(wx0 - 0.12, wx0, 1.06, 1.2, z - 0.1, z + 1.6, 'concreto', CREAM2);
    if (i % 4 === 1) {
      ventana('der', z, z + 1.1, 0.4, 2.6, wx1, { vidrio: GLASS, marco: 0x4a3a2e, nx: 2, ny: 3 });
    } else {
      ventana('der', z, z + 1.5, 1.2, 2.6, wx1, { vidrio: GLASS, marco: WHITE, nx: 2, ny: 2 });
      caja(wx1, wx1 + 0.12, 1.06, 1.2, z - 0.1, z + 1.6, 'concreto', CREAM2);
    }
  }
  ventana('fondo', wm - 0.9, wm + 0.9, 1.2, 2.6, wz, { vidrio: GLASS, marco: WHITE, nx: 3, ny: 2 });

  // ---------- recessed left annex: garage with white arch ----------
  const gz = 4;
  caja(0.1, X0, 0, 3.4, gz, 8.5, 'ladrillo', BRICK2);
  caja(0, X0, 3.4, 3.6, gz - 0.25, 8.5, 'concreto', 0x9d9280);
  inclinado(0, X0, 3.6, gz - 0.25, 4.1, 8.5, 'liso', 0x68463c);
  const cx = 2.6, sy = 1.15, ri = 1.35, ro = 1.62, N = 14;
  caja(cx - ro, cx - ri, 0, sy, gz - 0.1, gz, 'concreto', WHITE);
  caja(cx + ri, cx + ro, 0, sy, gz - 0.1, gz, 'concreto', WHITE);
  pano('frente', cx - ri, cx + ri, 0, sy, gz - 0.03, 'liso', 0xd8d5cc);
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    const z = gz - 0.1, zi = gz - 0.03;
    cuad([cx + ri * c0, sy + ri * s0, z], [cx + ro * c0, sy + ro * s0, z],
         [cx + ro * c1, sy + ro * s1, z], [cx + ri * c1, sy + ri * s1, z], 'concreto', WHITE);
    cuad([cx + ro * c0, sy + ro * s0, z], [cx + ro * c0, sy + ro * s0, gz],
         [cx + ro * c1, sy + ro * s1, gz], [cx + ro * c1, sy + ro * s1, z], 'concreto', WHITE);
    cuad([cx + ri * c0, sy, zi], [cx + ri * c0, sy + ri * s0, zi],
         [cx + ri * c1, sy + ri * s1, zi], [cx + ri * c1, sy, zi], 'liso', 0xd8d5cc);
  }
  for (let i = 1; i < 6; i++) {
    const x = cx - ri + i * 2 * ri / 6;
    const h = sy + Math.sqrt(ri * ri - (x - cx) * (x - cx)) - 0.03;
    caja(x - 0.015, x + 0.015, 0, h, gz - 0.05, gz, 'liso', 0xa9a69e);
  }

  // upper brick block behind the garage
  caja(0.1, X0, 0, 6.5, 8.5, D, 'ladrillo', BRICK);
  caja(0, X0, 6.5, 6.7, 8.3, D + 0.1, 'concreto', 0x8d8478);
  techo(0, X0, 8.3, D + 0.1, 6.72, 'concreto', 0x6e5d54);
  ventana('frente', 1.3, 2.3, 4.6, 5.75, 8.5, { vidrio: GLASS, marco: WHITE, nx: 3, ny: 2 });
  ventana('frente', 2.75, 3.75, 4.6, 5.75, 8.5, { vidrio: GLASS, marco: WHITE, nx: 3, ny: 2 });
  caja(1.15, 3.9, 4.42, 4.57, 8.36, 8.5, 'concreto', CREAM2);
  ventana('fondo', 1.7, 3.3, 4.5, 5.8, D, { vidrio: GLASS, marco: WHITE, nx: 3, ny: 2 });
  ventana('fondo', 1.7, 3.3, 1.3, 2.7, D, { vidrio: GLASS, marco: WHITE, nx: 3, ny: 2 });
}
