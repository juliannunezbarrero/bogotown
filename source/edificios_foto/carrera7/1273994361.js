export const medidas = { ancho: 23.5, fondo: 20.9, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e3da, ZOCALO = 0xaaa599, MADERA = 0x4a3024, VID = 0x2b3236, BASE = 0x74402f;
  const TEJAS = [0xb0674a, 0xa65b40, 0xbd7857, 0x98513a, 0xb56f52, 0xc48668, 0x8d4a37];
  const E = 2.8, R = 5.6;

  const tri = (p, q, r, m, c) =>
    cuad(p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2], q, r, m, c);

  // rows of curved tiles running down a roof slope
  function ladera(ox, oz, dux, duz, dvx, dvz, L, y0, pend, tmin, tmax, seg) {
    const n = Math.max(1, Math.round(L / 0.34)), paso = L / n;
    const P = (u, t, h) => [ox + dux * u + dvx * t, y0 + t * pend + h, oz + duz * u + dvz * t];
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) * paso;
      const a = Math.max(0, tmin(u)), b = tmax(u);
      if (b - a < 0.15) continue;
      const k = Math.max(1, Math.round((b - a) / seg));
      for (let j = 0; j < k; j++) {
        const t0 = a + (b - a) * j / k, t1 = a + (b - a) * (j + 1) / k;
        const col = TEJAS[(i * 5 + j * 3 + ((i * i + j * 7) % 4)) % TEJAS.length];
        cuad(P(u - 0.12, t0, 0.01), P(u, t0, 0.09), P(u, t1, 0.09), P(u - 0.12, t1, 0.01), 'liso', col);
        cuad(P(u, t0, 0.09), P(u + 0.12, t0, 0.01), P(u + 0.12, t1, 0.01), P(u, t1, 0.09), 'liso', col);
      }
    }
  }
  // ridge and hip caps
  function cumbrera(p, q) {
    const dx = q[0] - p[0], dz = q[2] - p[2], l = Math.sqrt(dx * dx + dz * dz);
    const nx = -dz / l * 0.15, nz = dx / l * 0.15;
    for (const s of [-1, 1]) {
      cuad([p[0] + s * nx, p[1] - 0.03, p[2] + s * nz], [q[0] + s * nx, q[1] - 0.03, q[2] + s * nz],
        [q[0], q[1] + 0.14, q[2]], [p[0], p[1] + 0.14, p[2]], 'liso', 0xa9654b);
    }
  }
  const cero = () => 0;

  // ---------- WALLS ----------
  caja(0.7, 11.1, 0, 2.98, 0, 20.25, 'liso', BLANCO);
  caja(11.1, 20.8, 0, 2.98, 6.55, 14.2, 'liso', BLANCO);
  caja(11.1, 15.4, 0, 2.95, 14.2, 20.3, 'liso', BLANCO);
  caja(20.8, 23.05, 0, 2.25, 9.35, 12.95, 'liso', BLANCO);
  // plinths
  caja(0.65, 11.15, 0, 0.3, -0.05, 20.3, 'concreto', ZOCALO);
  caja(11.1, 20.85, 0, 0.3, 6.5, 14.25, 'concreto', ZOCALO);
  caja(11.1, 15.45, 0, 0.3, 14.2, 20.35, 'concreto', ZOCALO);
  caja(20.8, 23.1, 0, 0.3, 9.3, 13.0, 'concreto', ZOCALO);

  // ---------- LEFT BLOCK ROOF ----------
  const x0 = 0.25, x1 = 11.55, z0 = -0.5, z1 = 20.7, xm = 5.9, H = 5.65, s1 = 2.8 / H;
  const za = z0 + H, zb = z1 - H;
  tri([x0, E, z0], [x1, E, z0], [xm, R, za], 'liso', BASE);
  tri([x0, E, z1], [x1, E, z1], [xm, R, zb], 'liso', BASE);
  cuad([x0, E, z0], [x0, E, z1], [xm, R, zb], [xm, R, za], 'liso', BASE);
  cuad([x1, E, z0], [x1, E, z1], [xm, R, zb], [xm, R, za], 'liso', BASE);
  ladera(x0, z0, 1, 0, 0, 1, 11.3, E, s1, cero, u => Math.min(u, 11.3 - u), 1.3);
  ladera(x0, z0, 0, 1, 1, 0, 21.2, E, s1, cero, u => Math.min(u, 21.2 - u, H), 1.6);
  ladera(x1, z0, 0, 1, -1, 0, 21.2, E, s1,
    u => H * (1 - Math.abs(z0 + u - 10.4) / 4.25), u => Math.min(u, 21.2 - u, H), 1.8);
  ladera(x0, z1, 1, 0, 0, -1, 11.3, E, s1, cero, u => Math.min(u, 11.3 - u), 3);
  cumbrera([x0, E, z0], [xm, R, za]);
  cumbrera([x1, E, z0], [xm, R, za]);
  cumbrera([x0, E, z1], [xm, R, zb]);
  cumbrera([x1, E, z1], [xm, R, zb]);
  cumbrera([xm, R, za], [xm, R, zb]);

  // ---------- RIGHT WING ROOF ----------
  const w0 = 6.15, w1 = 14.65, wm = 10.4, W = 4.25, s2 = 2.8 / W, xr = 21.25, xh = 17.3;
  cuad([x1, E, w0], [xr, E, w0], [xh, R, wm], [xm, R, wm], 'liso', BASE);
  cuad([x1, E, w1], [xr, E, w1], [xh, R, wm], [xm, R, wm], 'liso', BASE);
  tri([xr, E, w0], [xr, E, w1], [xh, R, wm], 'liso', BASE);
  const topeW = u => { const x = xm + u; return x > xh ? W * (xr - x) / (xr - xh) : W; };
  ladera(xm, w0, 1, 0, 0, 1, xr - xm, E, s2, u => W * (1 - u / H), topeW, 1.4);
  ladera(xm, w1, 1, 0, 0, -1, xr - xm, E, s2,
    u => Math.max(W * (1 - u / H), 1.07 / s2 * (1 - Math.abs(xm + u - 13.7) / 2.15)), topeW, 3);
  ladera(xr, w0, 0, 1, -1, 0, 8.5, E, 2.8 / 3.95, cero, u => 3.95 * Math.min(u, 8.5 - u) / W, 1.8);
  cumbrera([xm, R, wm], [xh, R, wm]);
  cumbrera([xr, E, w0], [xh, R, wm]);
  cumbrera([xr, E, w1], [xh, R, wm]);

  // ---------- REAR ANNEX ROOF ----------
  const s3 = 1.07 / 2.15, zv = w1 - 1.07 / s2, ya = E + 1.07;
  for (const d of [-1, 1]) {
    const xe = 13.7 + d * 2.15;
    cuad([xe, E, w1], [xe, E, z1], [13.7, ya, z1], [13.7, ya, zv], 'liso', BASE);
    ladera(xe, zv, 0, 1, -d, 0, z1 - zv, E, s3, u => (w1 - zv - u) * s2 / s3, () => 2.15, 3);
  }
  cumbrera([13.7, ya, zv], [13.7, ya, z1]);
  tri([11.1, 2.93, 20.3], [15.4, 2.93, 20.3], [13.7, 3.84, 20.3], 'liso', BLANCO);

  // ---------- RIGHT LEAN-TO ----------
  cuad([23.35, 2.2, 9.1], [23.35, 2.2, 13.2], [21.25, 2.8, 13.2], [21.25, 2.8, 9.1], 'liso', BASE);
  ladera(23.35, 9.1, 0, 1, -1, 0, 4.1, 2.2, 0.6 / 2.1, cero, () => 2.1, 2.1);
  caja(20.8, 21.25, 2.2, 2.78, 9.35, 12.95, 'liso', BLANCO);
  for (const z of [9.35, 12.95])
    tri([21.25, 2.24, z], [23.05, 2.24, z], [21.25, 2.78, z], 'liso', BLANCO);

  // ---------- TIMBER EAVES ----------
  const ya0 = 2.67, ya1 = 2.81;
  caja(x0, x1, ya0, ya1, z0, z0 + 0.07, 'liso', MADERA);
  caja(x0, x1, ya0, ya1, z1 - 0.07, z1, 'liso', MADERA);
  caja(x0, x0 + 0.07, ya0, ya1, z0, z1, 'liso', MADERA);
  caja(x1 - 0.07, x1, ya0, ya1, z0, w0, 'liso', MADERA);
  caja(x1, xr, ya0, ya1, w0, w0 + 0.07, 'liso', MADERA);
  caja(15.85, xr, ya0, ya1, w1 - 0.07, w1, 'liso', MADERA);
  caja(xr - 0.07, xr, ya0, ya1, w0, w1, 'liso', MADERA);
  caja(15.78, 15.85, ya0, ya1, w1, z1, 'liso', MADERA);
  // soffits
  caja(x0, 0.72, 2.79, 2.82, z0, z1, 'liso', 0x6a4a38);
  caja(x0, x1, 2.79, 2.82, z0, 0.02, 'liso', 0x6a4a38);
  caja(x1, xr, 2.79, 2.82, w0, 6.57, 'liso', 0x6a4a38);

  // ---------- FRONT GABLES ----------
  function hastial(c, hr, hw, alto, zf, zw, zMuro, zAlero, sP) {
    const yc = E + alto, zFin = zAlero + alto / sP, sg = alto / hr;
    caja(c - hw, c + hw, 0, 2.95, zw, zMuro + 0.1, 'liso', BLANCO);
    caja(c - hw - 0.04, c + hw + 0.04, 0, 0.3, zw - 0.04, zMuro + 0.1, 'concreto', ZOCALO);
    tri([c - hw, 2.94, zw], [c + hw, 2.94, zw], [c, yc - 0.05, zw], 'liso', BLANCO);
    for (const d of [-1, 1]) {
      const xe = c + d * hr;
      cuad([xe, E, zf], [c, yc, zf], [c, yc, zFin], [xe, E, zAlero], 'liso', BASE);
      ladera(xe, zf, 0, 1, -d, 0, zFin - zf, E, sg, u => (zf + u - zAlero) * sP / sg, () => hr, 1.1);
      // bargeboard
      cuad([xe, E - 0.15, zf], [c, yc - 0.17, zf], [c, yc + 0.03, zf], [xe, E + 0.03, zf], 'liso', MADERA);
      // timber bracket under the overhang
      caja(c + d * hw - 0.07, c + d * hw + 0.07, 2.72, 2.88, zf + 0.02, zw + 0.02, 'liso', MADERA);
    }
    caja(c - 0.07, c + 0.07, yc - 0.24, yc - 0.06, zf + 0.02, zw + 0.02, 'liso', MADERA);
    cumbrera([c, yc, zf], [c, yc, zFin]);
  }
  hastial(7.65, 2.25, 2.0, 1.75, -0.8, -0.3, 0, z0, s1);
  hastial(16.9, 1.9, 1.65, 1.45, 5.94, 6.3, 6.55, w0, s2);

  // ---------- SMALL ROOF LANTERN ----------
  caja(8.35, 9.65, 4.3, 6.0, 10.5, 11.7, 'liso', 0x563629);
  pano('frente', 8.55, 9.45, 5.72, 5.95, 10.48, 'liso', 0x2a211d);
  for (const z of [10.5, 11.7])
    tri([8.35, 5.99, z], [9.65, 5.99, z], [9, 6.52, z], 'liso', 0x563629);
  for (const d of [-1, 1]) {
    const xe = 9 + d * 0.9;
    cuad([xe, 5.86, 10.25], [xe, 5.86, 11.95], [9, 6.58, 11.95], [9, 6.58, 10.25], 'liso', BASE);
    ladera(xe, 10.25, 0, 1, -d, 0, 1.7, 5.86, 0.8, cero, () => 0.9, 0.9);
    cuad([xe, 5.76, 10.25], [9, 6.46, 10.25], [9, 6.6, 10.25], [xe, 5.88, 10.25], 'liso', MADERA);
  }
  cumbrera([9, 6.58, 10.25], [9, 6.58, 11.95]);

  // ---------- OPENINGS ----------
  const op = (nx, ny) => ({ vidrio: VID, marco: MADERA, grosor: 0.08, saliente: 0.06, nx, ny });
  const vent = (cara, a0, a1, y0, y1, p, nx, ny) => {
    ventana(cara, a0, a1, y0, y1, p, op(nx, ny));
    // sill
    const b0 = a0 - 0.08, b1 = a1 + 0.08, s0 = y0 - 0.09;
    if (cara === 'frente') caja(b0, b1, s0, y0, p - 0.1, p + 0.02, 'concreto', 0xc9c4b8);
    else if (cara === 'fondo') caja(b0, b1, s0, y0, p - 0.02, p + 0.1, 'concreto', 0xc9c4b8);
    else if (cara === 'izq') caja(p - 0.1, p + 0.02, s0, y0, b0, b1, 'concreto', 0xc9c4b8);
    else caja(p - 0.02, p + 0.1, s0, y0, b0, b1, 'concreto', 0xc9c4b8);
  };
  // front, left block
  vent('frente', 1.4, 2.6, 0.95, 2.15, 0, 3, 2);
  vent('frente', 3.5, 4.7, 0.95, 2.15, 0, 3, 2);
  ventana('frente', 6.9, 8.4, 0.3, 2.25, -0.3, op(4, 3));
  vent('frente', 10.0, 10.75, 1.75, 2.2, 0, 2, 1);
  // front, right wing
  vent('frente', 11.75, 12.45, 1.75, 2.2, 6.55, 2, 1);
  vent('frente', 13.0, 14.3, 1.1, 2.15, 6.55, 3, 2);
  ventana('frente', 16.35, 17.45, 0.3, 2.25, 6.3, op(2, 3));
  vent('frente', 19.2, 20.2, 1.1, 2.15, 6.55, 2, 2);
  // left side: alternating windows and glazed doors
  for (let i = 0; i < 7; i++) {
    const c = 1.9 + i * 2.75;
    if (i === 2 || i === 5) ventana('izq', c - 0.5, c + 0.5, 0.3, 2.25, 0.7, op(2, 3));
    else vent('izq', c - 0.5, c + 0.5, 0.9, 2.2, 0.7, 2, 3);
  }
  // return wall next to the recess
  vent('der', 1.6, 2.6, 1.0, 2.15, 11.1, 2, 2);
  vent('der', 4.0, 5.0, 1.0, 2.15, 11.1, 2, 2);
  // right side
  vent('der', 7.4, 8.4, 1.0, 2.15, 20.8, 2, 2);
  vent('der', 10.6, 11.7, 1.05, 1.85, 23.05, 2, 1);
  // back
  for (const c of [2.4, 5.4, 8.6]) vent('fondo', c - 0.55, c + 0.55, 1.0, 2.15, 20.25, 2, 2);
  ventana('fondo', 12.8, 13.8, 0.3, 2.25, 20.3, op(2, 3));
  vent('fondo', 17.2, 18.4, 1.0, 2.15, 14.2, 2, 2);
  vent('der', 16.6, 17.7, 1.0, 2.15, 15.4, 2, 2);
}
