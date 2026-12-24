export const medidas = { ancho: 16.5, fondo: 23.3, alto: 10.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.5, ROJO = 0xc43c36, ROJO2 = 0xa8302c, BLANCO = 0xd9dade, GRIS = 0x8a9099;
  const ESC = 0x5d5d63, ACERO = 0xb4b8bc, LETRA = 0xe9e7e6, VID = 0x3c4a50, MARCO = 0xd3d6d8;

  // ---------- main volume ----------
  caja(0, W, 0, 9.0, 0.25, 23.2, 'liso', 0xcfd0d2);

  // ---------- front layer (around the recessed openings) ----------
  caja(0, 1.15, 0, 6.6, -0.12, 0.25, 'liso', ROJO);
  caja(1.15, 6.2, 0, 3.15, 0, 0.25, 'liso', BLANCO);
  caja(6.2, 6.7, 0, 6.6, -0.05, 0.25, 'liso', BLANCO);
  caja(8.9, 9.5, 0, 6.6, -0.05, 0.25, 'liso', BLANCO);
  caja(6.7, 8.9, 5.95, 6.6, -0.05, 0.25, 'liso', BLANCO);
  caja(6.7, 8.9, 0, 2.9, -0.05, 0.25, 'liso', ESC);
  caja(9.5, 11.2, 0, 3.15, 0, 0.25, 'liso', BLANCO);
  caja(11.2, 15.2, 2.42, 3.15, 0, 0.25, 'liso', BLANCO);
  caja(15.2, W, 0, 6.6, 0, 0.25, 'liso', BLANCO);

  // ---------- red fascia ----------
  caja(0, W, 6.6, 9.9, -0.12, 0.5, 'liso', ROJO);
  caja(0, W, 9.86, 9.93, -0.14, 0.52, 'metal', ROJO2);
  for (const x of [2.75, 5.5, 8.25, 11, 13.75]) pano('frente', x - 0.01, x + 0.01, 6.6, 9.86, -0.13, 'liso', 0xb63631);
  pano('frente', 0, W, 8.24, 8.26, -0.13, 'liso', 0xb63631);
  for (const y of [3.3, 4.95, 6.6]) pano('frente', 0, 1.15, y - 0.01, y + 0.01, -0.13, 'liso', ROJO2);

  // ---------- shop windows ----------
  const vitrina = (a, m, b) => {
    for (const [p, q] of [[a, m], [m, b]]) {
      ventana('frente', p, q, 3.15, 5.7, 0.25, {vidrio: VID, marco: MARCO, grosor: 0.06});
      ventana('frente', p, q, 5.84, 6.6, 0.25, {vidrio: 0x7d8a90, marco: MARCO, grosor: 0.05, ny: 2});
    }
    caja(a, b, 5.68, 5.86, 0.12, 0.25, 'metal', MARCO);
    caja(m - 0.06, m + 0.06, 3.15, 6.6, 0.14, 0.25, 'metal', MARCO);
    caja(a, b, 3.1, 3.2, -0.04, 0.25, 'liso', 0xe4e5e8);
  };
  vitrina(1.15, 3.8, 6.2);
  vitrina(9.5, 12.35, 15.2);
  aviso('frente', 3.45, 4.42, 4.48, 4.68, 0.12, 'DESCUENTOS', {fondo: 0xc8322e, tinta: 0xffffff});
  aviso('frente', 3.45, 4.42, 3.8, 4.48, 0.12, '50%', {fondo: 0x18181a, tinta: 0xffffff});
  aviso('frente', 4.6, 6.0, 4.75, 5.05, 0.17, 'PRODUCTOS DE', {fondo: 0xd8d8d8, tinta: 0x333333});
  aviso('frente', 4.6, 6.0, 4.3, 4.75, 0.17, 'OPORTUNIDAD', {fondo: 0xd8d8d8, tinta: 0xc8322e});
  pano('frente', 2.4, 2.75, 3.2, 4.15, 0.17, 'liso', 0xe6e6e6);

  // ---------- entrance ----------
  ventana('frente', 6.7, 8.9, 2.9, 5.3, 0.25, {vidrio: 0x333d42, marco: 0x9a9fa3, grosor: 0.07, nx: 4});
  ventana('frente', 6.7, 8.9, 5.3, 5.95, 0.25, {vidrio: 0x4a565c, marco: 0x9a9fa3, grosor: 0.07, nx: 2});
  caja(7.68, 7.72, 3.7, 4.5, 0.12, 0.25, 'metal', ACERO);
  caja(7.88, 7.92, 3.7, 4.5, 0.12, 0.25, 'metal', ACERO);
  for (const x of [6.45, 9.2])
    cuad([x - 0.13, 5.88, -0.07], [x, 5.75, -0.07], [x + 0.13, 5.88, -0.07], [x, 6.01, -0.07], 'liso', 0xd9d33a);

  // ---------- garage ----------
  pano('frente', 11.2, 15.2, 0, 2.42, 0.23, 'metal', 0x6b6f74);
  rejilla(11.2, 15.2, 0, 2.42, 3, 5, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.2, 'liso', 0x8f9398);
  }, {margenX: 0.02, margenY: 0.02});
  caja(11.15, 15.3, 2.43, 2.97, -0.06, 0.05, 'liso', 0xe6e6e8);
  aviso('frente', 11.2, 15.25, 2.47, 2.93, -0.08, 'PARQUEADERO EXCLUSIVO', {fondo: 0xc4282d, tinta: 0xffffff});

  // ---------- lettering "ATTmosferas" ----------
  const zl = -0.16, B = 7.2, w = 0.17;
  const q = (a, b, c, d) => cuad([a[0], a[1], zl], [b[0], b[1], zl], [c[0], c[1], zl], [d[0], d[1], zl], 'liso', LETRA);
  const rect = (x0, x1, y0, y1) => q([x0, y0], [x1, y0], [x1, y1], [x0, y1]);
  const arco = (cx, cy, rx, ry, g0, g1, n, t = w) => {
    const pt = (g, s) => {
      const r = g * Math.PI / 180;
      return [cx + (rx + s * t / 2) * Math.cos(r), cy + (ry + s * t / 2) * Math.sin(r)];
    };
    for (let i = 0; i < n; i++) {
      const g = g0 + (g1 - g0) * i / n, h = g0 + (g1 - g0) * (i + 1) / n;
      q(pt(g, -1), pt(g, 1), pt(h, 1), pt(h, -1));
    }
  };
  const ese = (x, an) => {
    const c = x + an / 2, r = an / 2 - w / 2;
    arco(c, B + 0.56, r, 0.16, 25, 270, 9, 0.15);
    arco(c, B + 0.24, r, 0.16, 90, -155, 9, 0.15);
  };
  // large A, open, with a curved foot
  q([2.65, B], [2.93, B], [3.56, 8.72], [3.42, 9.0]);
  q([3.42, 9.0], [3.62, 9.0], [4.4, B], [4.08, B]);
  arco(3.5, 7.08, 0.42, 0.26, 25, 155, 8, 0.14);
  // T T
  rect(4.32, 5.0, 7.93, 8.1); rect(4.57, 4.75, B, 7.93);
  rect(5.05, 5.73, 7.93, 8.1); rect(5.3, 5.48, B, 7.93);
  // m
  rect(5.82, 5.99, B, 8.0);
  for (const c of [6.145, 6.625]) {
    arco(c, 7.68, 0.24, 0.235, 0, 180, 8);
    rect(c + 0.155, c + 0.325, B, 7.68);
  }
  // o
  arco(7.42, 7.6, 0.31, 0.32, 0, 360, 18);
  // s
  ese(7.92, 0.56);
  // f
  rect(8.66, 8.83, B, 8.15);
  arco(8.97, 8.15, 0.225, 0.2, 180, 80, 6);
  rect(8.52, 9.02, 7.84, 7.99);
  // e
  arco(9.45, 7.6, 0.31, 0.32, 0, 315, 16);
  rect(9.15, 9.84, 7.53, 7.66);
  // r
  rect(9.98, 10.15, B, 8.0);
  arco(10.33, 7.66, 0.265, 0.25, 180, 75, 6);
  // a
  arco(10.86, 7.6, 0.3, 0.32, 0, 360, 18);
  rect(11.08, 11.25, B, 8.0);
  // s
  ese(11.37, 0.58);
  // registered mark
  arco(12.12, 8.02, 0.06, 0.06, 0, 360, 8, 0.03);

  // ---------- entrance stairs ----------
  const N = 10, alt = 2.9;
  for (let i = 0; i < N; i++) {
    const z0 = -1.5 + 0.145 * i;
    const y = alt * (i + 1) / N;
    caja(6.3, 9.2, 0, y, z0, i === N - 1 ? 0 : z0 + 0.145, 'concreto', ESC);
    pano('frente', 6.3, 9.2, y - 0.04, y, z0 - 0.004 + (i === 0 ? 0.004 : 0), 'liso', 0x77777d);
  }
  // sloping side walls with handrails
  for (const [a, b] of [[6.1, 6.3], [9.2, 9.4]]) {
    const y0 = 0.55, y1 = 3.1, z0 = -1.5, z1 = 0;
    cuad([a, 0, z0], [b, 0, z0], [b, y0, z0], [a, y0, z0], 'concreto', GRIS);
    cuad([a, y0, z0], [b, y0, z0], [b, y1, z1], [a, y1, z1], 'concreto', 0x9ba1a9);
    for (const x of [a, b]) cuad([x, 0, z0], [x, 0, z1], [x, y1, z1], [x, y0, z0], 'concreto', GRIS);
    const m = (a + b) / 2;
    for (const h of [0.35, 0.6, 0.88]) {
      cuad([m, y0 + h, z0 + 0.05], [m, y1 + h, z1 - 0.05], [m, y1 + h + 0.05, z1 - 0.05], [m, y0 + h + 0.05, z0 + 0.05], 'metal', ACERO);
      cuad([m - 0.025, y0 + h + 0.05, z0 + 0.05], [m + 0.025, y0 + h + 0.05, z0 + 0.05], [m + 0.025, y1 + h + 0.05, z1 - 0.05], [m - 0.025, y1 + h + 0.05, z1 - 0.05], 'metal', ACERO);
    }
    for (const t of [0.05, 0.5, 0.95]) {
      const z = z0 + t * 1.5, y = y0 + t * (y1 - y0);
      caja(m - 0.025, m + 0.025, y - 0.08, y + 0.92, z - 0.025, z + 0.025, 'metal', ACERO);
    }
  }

  // ---------- access ramp on the left ----------
  const rx = 6.1, r0 = 1.55, r1 = 2.9, zf = -1.5;
  const ry = x => r0 + (r1 - r0) * x / rx;
  cuad([0, 0, zf], [rx, 0, zf], [rx, r1, zf], [0, r0, zf], 'concreto', GRIS);
  cuad([0, r0, zf], [rx, r1, zf], [rx, r1, 0], [0, r0, 0], 'concreto', 0x9ba1a9);
  cuad([0, 0, zf], [0, 0, 0], [0, r0, 0], [0, r0, zf], 'concreto', GRIS);
  cuad([rx, 0, zf], [rx, 0, 0], [rx, r1, 0], [rx, r1, zf], 'concreto', GRIS);
  for (let i = 0; i <= 6; i++) {
    const x = 0.04 + i * 1.0;
    caja(x - 0.025, x + 0.025, ry(x) - 0.05, ry(x) + 0.95, -1.47, -1.42, 'metal', ACERO);
  }
  for (const h of [0.3, 0.5, 0.7, 0.92]) {
    const g = h > 0.9 ? 0.055 : 0.03;
    cuad([0.02, ry(0.02) + h, -1.46], [6.06, ry(6.06) + h, -1.46], [6.06, ry(6.06) + h + g, -1.46], [0.02, ry(0.02) + h + g, -1.46], 'metal', ACERO);
  }

  // ---------- planter on the right of the stairs ----------
  caja(9.4, 11.1, 0, 0.7, -1.4, 0, 'concreto', GRIS);
  techo(9.52, 10.98, -1.28, -0.05, 0.71, 'liso', 0x4d5a34);

  // ---------- floodlights above the fascia ----------
  for (const x of [4.1, 11.5]) {
    caja(x - 0.06, x + 0.06, 9.85, 9.98, 0.05, 0.2, 'metal', 0x55585c);
    caja(x - 0.025, x + 0.025, 9.9, 10.6, 0.08, 0.13, 'metal', 0x6a6d70);
    caja(x - 0.025, x + 0.025, 10.55, 10.61, -0.35, 0.13, 'metal', 0x6a6d70);
    caja(x - 0.15, x + 0.15, 10.55, 10.72, -0.75, -0.3, 'metal', 0x3c3e42);
  }

  // ---------- parapets and roof ----------
  caja(0, 0.2, 9.0, 9.55, 0.5, 23.2, 'liso', 0xc4c5c7);
  caja(W - 0.2, W, 9.0, 9.55, 0.5, 23.2, 'liso', 0xc4c5c7);
  caja(0.2, W - 0.2, 9.0, 9.55, 23.0, 23.2, 'liso', 0xc4c5c7);
  const cx = W / 2, ya = 9.05, yc = 9.48;
  cuad([0.2, ya, 0.5], [cx, yc, 0.5], [cx, yc, 23.0], [0.2, ya, 23.0], 'metal', 0x9fa3a6);
  cuad([W - 0.2, ya, 0.5], [cx, yc, 0.5], [cx, yc, 23.0], [W - 0.2, ya, 23.0], 'metal', 0x9fa3a6);
  const yt = x => ya + (yc - ya) * (1 - Math.abs(x - cx) / (cx - 0.2));
  for (const z of [4, 9, 14, 19]) for (const [a, b] of [[2.5, 5.5], [11, 14]])
    cuad([a, yt(a) + 0.03, z], [b, yt(b) + 0.03, z], [b, yt(b) + 0.03, z + 1], [a, yt(a) + 0.03, z + 1], 'liso', 0xd6dcdc);
  caja(cx - 0.15, cx + 0.15, 9.4, 9.53, 0.5, 23.0, 'metal', 0x8b8f92);
  caja(7.4, 9.1, 9.1, 9.85, 16.5, 18, 'metal', 0xb0b3b5);

  // ---------- back ----------
  rejilla(1, 15.5, 6.2, 7.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23.2, {vidrio: VID, marco: 0x9a9fa3, nx: 2});
  }, {margenX: 0.4, margenY: 0});
  pano('fondo', 7.2, 9.3, 0, 2.5, 23.22, 'metal', 0x7d8185);
}
