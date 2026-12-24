export const medidas = { ancho: 7.0, fondo: 7.6, alto: 5.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xa69a7c, MURO_OSC = 0x8c8064, PORTON = 0x453e31, PORTON_OSC = 0x2f2a22;
  const AMARILLO = 0xb39a35, ACERO = 0x5b574d, ACERO_OSC = 0x3c3a34, MADERA = 0x5e4f40;
  const LONA = 0xd3d3cd, LADRILLO = 0xa06a50;

  // Front boundary of the lot (oblique) and roof height (rises to the right)
  const zf = x => 0.5 - x * 0.5 / 7;
  const ry = x => 3.9 + (x - 2.2) * 0.24;

  // Vertical prism on four plan corners
  function prisma(c, y0, y1, mat, col){
    for (let i = 0; i < 4; i++){
      const a = c[i], b = c[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([c[0][0], y1, c[0][1]], [c[1][0], y1, c[1][1]], [c[2][0], y1, c[2][1]], [c[3][0], y1, c[3][1]], mat, col);
  }
  // Square bar between two points
  function barra(a, b, t, mat, col){
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const L = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]);
    const n = [d[0] / L, d[1] / L, d[2] / L];
    const r = Math.abs(n[2]) > 0.8 ? [1, 0, 0] : [0, 0, 1];
    let u = [n[1] * r[2] - n[2] * r[1], n[2] * r[0] - n[0] * r[2], n[0] * r[1] - n[1] * r[0]];
    const m = Math.sqrt(u[0] * u[0] + u[1] * u[1] + u[2] * u[2]);
    u = [u[0] / m, u[1] / m, u[2] / m];
    const v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
    const s = [[1, 1], [1, -1], [-1, -1], [-1, 1]], h = t / 2;
    const q = (p, k) => [
      p[0] + (u[0] * s[k][0] + v[0] * s[k][1]) * h,
      p[1] + (u[1] * s[k][0] + v[1] * s[k][1]) * h,
      p[2] + (u[2] * s[k][0] + v[2] * s[k][1]) * h
    ];
    for (let k = 0; k < 4; k++){
      const j = (k + 1) % 4;
      cuad(q(a, k), q(b, k), q(b, j), q(a, j), mat, col);
    }
  }

  // ---------- Yard slab ----------
  prisma([[0.02, 0.52], [6.98, 0.03], [6.88, 6.88], [0.02, 7.56]], 0, 0.06, 'concreto', 0x8b867b);

  // ---------- Perimeter walls ----------
  const H = 3.0;
  prisma([[2.15, zf(2.15)], [7, 0], [6.997, 0.18], [2.15, zf(2.15) + 0.18]], 0, H, 'concreto', MURO);
  prisma([[6.82, 0.05], [6.995, 0.05], [6.9, 6.88], [6.72, 6.88]], 0, H, 'concreto', MURO);
  prisma([[0, 7.42], [6.88, 6.72], [6.88, 6.9], [0, 7.6]], 0, H, 'concreto', MURO);
  prisma([[0, 0.55], [0.16, 0.55], [0.16, 7.5], [0, 7.5]], 0, H, 'ladrillo', LADRILLO);

  // Damp base, stains and pour joints on the front wall
  function parche(x0, x1, y0, y1, col, e){
    cuad([x0, y0, zf(x0) - e], [x1, y0, zf(x1) - e], [x1, y1, zf(x1) - e], [x0, y1, zf(x0) - e], 'concreto', col);
  }
  parche(2.17, 6.98, 0, 0.22, MURO_OSC, 0.008);
  parche(4.2, 5.9, 1.92, 2.02, 0x94804f, 0.008);
  parche(2.17, 6.98, 2.93, 3.0, 0xb0a68b, 0.008);
  parche(3.85, 3.88, 0.22, 2.93, MURO_OSC, 0.01);
  parche(6.3, 6.35, 0.22, 2.93, 0x7d7259, 0.01);

  // ---------- Gate ----------
  const zg = 0.55;
  caja(0.0, 0.12, 0, 3.9, zg - 0.03, zg + 0.12, 'metal', PORTON_OSC);
  caja(2.03, 2.15, 0, 3.9, zg - 0.08, zg + 0.12, 'metal', AMARILLO);
  caja(0.12, 2.03, 0.04, 2.4, zg, zg + 0.06, 'metal', PORTON);
  for (let i = 0; i < 16; i++){
    const x = 0.15 + i * 0.118;
    caja(x, x + 0.045, 0.06, 2.38, zg - 0.025, zg + 0.01, 'metal', i % 3 ? 0x4e4636 : 0x3b352a);
  }
  [0.05, 1.2, 2.36].forEach(y => caja(0.12, 2.03, y, y + 0.07, zg - 0.04, zg + 0.03, 'metal', PORTON_OSC));
  caja(1.04, 1.11, 0.05, 3.6, zg - 0.045, zg + 0.03, 'metal', PORTON_OSC);
  // Barred upper section with dark glazing behind
  ventana('frente', 0.12, 1.08, 2.42, 3.6, zg + 0.06, {vidrio: 0x39413f, marco: PORTON_OSC, grosor: 0.05, saliente: 0.04});
  ventana('frente', 1.08, 2.03, 2.42, 3.6, zg + 0.06, {vidrio: 0x39413f, marco: PORTON_OSC, grosor: 0.05, saliente: 0.04});
  for (let i = 0; i < 15; i++){
    const x = 0.2 + i * 0.124;
    caja(x, x + 0.022, 2.4, 3.62, zg - 0.01, zg + 0.015, 'metal', PORTON_OSC);
  }
  caja(0.12, 2.03, 3.0, 3.04, zg - 0.015, zg + 0.02, 'metal', PORTON_OSC);
  // Yellow lattice beam above the gate
  caja(0, 2.15, 3.58, 3.64, zg - 0.04, zg + 0.04, 'metal', AMARILLO);
  caja(0, 2.15, 3.86, 3.92, zg - 0.04, zg + 0.04, 'metal', AMARILLO);
  for (let i = 0; i < 10; i++){
    const x = 0.03 + i * 0.209;
    barra([x, i % 2 ? 3.88 : 3.61, zg], [x + 0.209, i % 2 ? 3.61 : 3.88, zg], 0.03, 'metal', AMARILLO);
  }
  // Graffiti
  const g = [[0.35,1.35,0.42,1.6],[0.42,1.6,0.52,1.36],[0.52,1.36,0.6,1.58],[0.6,1.58,0.7,1.38],[0.7,1.38,0.82,1.56],
    [0.82,1.56,0.9,1.4],[0.33,1.46,0.95,1.5],[1.2,1.68,1.26,1.34],[1.26,1.34,1.42,1.4],[1.42,1.4,1.5,1.62],[1.5,1.62,1.6,1.36],[1.6,1.36,1.75,1.5]];
  g.forEach(s => cuad([s[0], s[1], zg - 0.045], [s[2], s[3], zg - 0.045], [s[2] + 0.02, s[3] + 0.03, zg - 0.045], [s[0] + 0.02, s[1] + 0.03, zg - 0.045], 'liso', 0xc9ccd2));

  // ---------- Vertical signs, one letter per panel ----------
  function letrero(x0, x1, y0, y1, z, fondo){
    const t = 'PARQUEADERO', m = 0.06, h = (y1 - y0 - 2 * m) / t.length;
    caja(x0, x1, y0, y1, z, z + 0.03, 'liso', fondo);
    for (let i = 0; i < t.length; i++){
      aviso('frente', x0 + 0.04, x1 - 0.04, y1 - m - (i + 1) * h, y1 - m - i * h, z - 0.012, t[i], {fondo: fondo, tinta: 0x1d1f1c});
      aviso('fondo', x0 + 0.04, x1 - 0.04, y1 - m - (i + 1) * h, y1 - m - i * h, z + 0.042, t[i], {fondo: fondo, tinta: 0x1d1f1c});
    }
  }
  letrero(1.72, 2.12, 1.85, 3.5, zg - 0.11, 0xe79a8c);
  caja(1.78, 2.1, 3.42, 3.48, zg - 0.09, zg + 0.02, 'metal', PORTON_OSC);
  caja(1.78, 2.1, 2.36, 2.42, zg - 0.09, zg + 0.02, 'metal', PORTON_OSC);

  // ---------- Lattice post in front of the wall ----------
  const zp = -1.1, px = 3.5, pw = 0.24;
  const yp = ry(px + pw / 2);
  [0, pw].forEach(d => caja(px + d - 0.02, px + d + 0.02, 0, yp, zp - 0.02, zp + 0.02, 'metal', ACERO));
  for (let i = 0; i < 14; i++){
    const y = 0.05 + i * 0.29, y2 = Math.min(y + 0.29, yp);
    barra([i % 2 ? px + pw : px, y, zp], [i % 2 ? px : px + pw, y2, zp], 0.022, 'metal', ACERO);
  }
  letrero(px - 0.06, px + 0.34, 1.95, 3.75, zp - 0.05, 0x9fd8a4);

  // ---------- Front lattice truss, sloping up to the right ----------
  const tx0 = 2.5, tx1 = 6.85, ch = 0.3;
  barra([tx0, ry(tx0) + 0.02, zp], [tx1, ry(tx1) + 0.02, zp], 0.05, 'metal', ACERO);
  barra([tx0, ry(tx0) - 0.04, zp], [tx1, ry(tx1) - ch, zp], 0.045, 'metal', ACERO);
  const N = 18;
  for (let i = 0; i < N; i++){
    const a = tx0 + (tx1 - tx0) * i / N, b = tx0 + (tx1 - tx0) * (i + 1) / N;
    const lo = x => ry(x) - 0.04 - (ch - 0.04) * (x - tx0) / (tx1 - tx0);
    barra([a, i % 2 ? ry(a) : lo(a), zp], [b, i % 2 ? lo(b) : ry(b), zp], 0.025, 'metal', ACERO);
  }
  // Leaning timber props at the right
  barra([6.55, 0.03, zp + 0.05], [6.78, 5.3, zp + 0.05], 0.09, 'liso', MADERA);
  barra([6.25, 0.03, zp + 0.13], [6.7, 4.95, zp + 0.1], 0.07, 'liso', 0x4d4135);

  // ---------- Shed roof ----------
  const rx0 = 2.2, rx1 = 6.88, rz0 = 0.12, rz1 = 6.8;
  const R = 13;
  for (let i = 0; i < R; i++){
    const a = rx0 + (rx1 - rx0) * i / R, b = rx0 + (rx1 - rx0) * (i + 1) / R;
    cuad([a, ry(a) + 0.05, rz0], [b, ry(b) + 0.05, rz0], [b, ry(b) + 0.05, rz1], [a, ry(a) + 0.05, rz1], 'metal', i % 2 ? 0x77776b : 0x6c6d61);
  }
  cuad([rx0, ry(rx0), rz0], [rx1, ry(rx1), rz0], [rx1, ry(rx1), rz1], [rx0, ry(rx0), rz1], 'metal', 0x4b4e41);
  [rz0, rz1].forEach(z => cuad([rx0, ry(rx0) - 0.03, z], [rx1, ry(rx1) - 0.03, z], [rx1, ry(rx1) + 0.06, z], [rx0, ry(rx0) + 0.06, z], 'metal', 0x55564a));
  [rx0, rx1].forEach(x => cuad([x, ry(x) - 0.03, rz0], [x, ry(x) - 0.03, rz1], [x, ry(x) + 0.06, rz1], [x, ry(x) + 0.06, rz0], 'metal', 0x55564a));
  // Purlins, running out to the front truss
  for (let i = 0; i < 6; i++){
    const x = 2.6 + i * 0.83;
    barra([x, ry(x) - 0.03, zp], [x, ry(x) - 0.03, 6.75], 0.06, 'metal', ACERO_OSC);
  }
  // Cross trusses and columns
  [0.5, 3.5, 6.5].forEach(z => {
    barra([2.35, ry(2.35) - 0.05, z], [6.75, ry(6.75) - 0.05, z], 0.05, 'metal', ACERO_OSC);
    barra([2.35, ry(2.35) - 0.3, z], [6.75, ry(6.75) - 0.35, z], 0.05, 'metal', ACERO_OSC);
    for (let i = 0; i < 12; i++){
      const a = 2.35 + i * 4.4 / 12, b = a + 4.4 / 12;
      barra([a, ry(a) - (i % 2 ? 0.05 : 0.31), z], [b, ry(b) - (i % 2 ? 0.31 : 0.05), z], 0.025, 'metal', ACERO_OSC);
    }
    [2.4, 4.5, 6.6].forEach(x => caja(x - 0.05, x + 0.05, 0, ry(x) - 0.02, z - 0.05, z + 0.05, 'metal', 0x6d6a5e));
  });

  // ---------- Torn white sheeting on the truss ----------
  cuad([4.7, ry(4.7) + 0.05, zp], [6.8, ry(6.8) + 0.05, zp], [6.8, ry(6.8) + 0.06, -0.45], [5.0, ry(5.0) + 0.05, -0.75], 'liso', LONA);
  cuad([4.6, ry(4.6) - 0.16, zp - 0.03], [6.5, ry(6.5) - 0.12, zp - 0.03], [6.8, ry(6.8) + 0.05, zp - 0.03], [4.6, ry(4.6) + 0.04, zp - 0.03], 'liso', 0xc4c5bf);
  cuad([4.6, ry(4.6) + 0.02, zp - 0.035], [4.82, ry(4.82) + 0.02, zp - 0.035], [4.86, 3.95, zp - 0.05], [4.7, 3.9, zp - 0.05], 'liso', LONA);
  cuad([4.7, 3.9, zp - 0.05], [4.86, 3.95, zp - 0.05], [5.02, 3.5, zp + 0.02], [4.84, 3.55, zp + 0.02], 'liso', 0xbdbeb7);

  // ---------- Low brick booth at the back, under the roof ----------
  caja(2.6, 6.2, 0, 3.7, 5.2, 6.7, 'ladrillo', LADRILLO);
  techo(2.6, 6.2, 5.2, 6.7, 3.71, 'concreto', 0x7f7a6f);
  rejilla(2.7, 6.1, 2.2, 3.55, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.2, {vidrio: 0x46504f, marco: ACERO_OSC, nx: 2});
  }, {margenX: 0.1, margenY: 0.05});
  caja(2.75, 3.55, 0.05, 2.1, 5.15, 5.22, 'metal', PORTON);
}
