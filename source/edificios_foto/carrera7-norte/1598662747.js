export const medidas = { ancho: 46.5, fondo: 48.5, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcd9d0, SUCIO = 0xc9c4b8, CONC = 0xa39b8c, GRIS = 0x8b8c8a, PARAP = 0x949b99;
  const ACERO = 0x6a625a, OSCURO = 0x2b2826, VID = 0x2c3033, JAMBA = 0x8d6450, LAMINA = 0x8a8f94;

  // oblique street line of the lot
  const F = (x) => 4.4 + (x - 6) * 0.3488 + 0.2;

  // box whose front and back follow the oblique street line
  function sbox(x0, x1, y0, y1, d0, d1, m, c) {
    const P = (x, y, d) => [x, y, F(x) + d];
    cuad(P(x0, y0, d0), P(x1, y0, d0), P(x1, y1, d0), P(x0, y1, d0), m, c);
    cuad(P(x1, y0, d1), P(x0, y0, d1), P(x0, y1, d1), P(x1, y1, d1), m, c);
    cuad(P(x0, y0, d1), P(x0, y0, d0), P(x0, y1, d0), P(x0, y1, d1), m, c);
    cuad(P(x1, y0, d0), P(x1, y0, d1), P(x1, y1, d1), P(x1, y1, d0), m, c);
    cuad(P(x0, y1, d0), P(x1, y1, d0), P(x1, y1, d1), P(x0, y1, d1), m, c);
    cuad(P(x0, y0, d1), P(x1, y0, d1), P(x1, y0, d0), P(x0, y0, d0), m, c);
  }
  // four-sided prism in plan
  function prisma(pts, y0, y1, m, c, ct) {
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
    cuad([pts[0][0], y1, pts[0][1]], [pts[1][0], y1, pts[1][1]], [pts[2][0], y1, pts[2][1]], [pts[3][0], y1, pts[3][1]], 'concreto', ct);
  }
  // panel on an oblique wall a-b, pushed out along (nx, nz)
  function panel(a, b, t0, t1, y0, y1, nx, nz, off, m, c) {
    const q = (t, y) => [a[0] + (b[0] - a[0]) * t + nx * off, y, a[1] + (b[1] - a[1]) * t + nz * off];
    cuad(q(t0, y0), q(t1, y0), q(t1, y1), q(t0, y1), m, c);
  }

  // ---------- MAIN VOLUMES ----------
  caja(1.9, 10, 0, 6.2, 10, 27, 'ladrillo', BLANCO);        // left wing
  caja(10, 18.8, 0, 7, 13.6, 27, 'ladrillo', BLANCO);       // body behind the open slab
  caja(1.9, 18.8, 0, 5.8, 27, 42, 'concreto', SUCIO);       // rear hall
  const A = [18.8, 14.2], B = [32.7, 34.2], C = [26.2, 37.6], D = [18.8, 42];
  prisma([A, B, C, D], 0, 5.6, 'liso', BLANCO, 0x8f8b83);
  const E = [43, 27.4], G = [46.2, 31.1], H = [28.8, 41.9];
  prisma([[32.7, 34.3], E, G, H], 0, 4.6, 'liso', BLANCO, 0x8f8b83);
  prisma([[26.3, 37.6], [32.7, 34.2], [30.8, 38.1], H], 0, 4.6, 'liso', BLANCO, 0x8f8b83);

  // ---------- LEFT WING: RECESSED WALL ----------
  pano('frente', 1.95, 10, 0, 2.75, 9.96, 'liso', 0x9b9c9a);
  caja(1.9, 10, 2.75, 3.1, 9.86, 10, 'concreto', GRIS);
  caja(1.9, 10, 5.65, 5.9, 9.88, 10, 'concreto', GRIS);
  caja(6.2, 6.45, 0, 5.9, 9.84, 10, 'concreto', GRIS);
  caja(3.35, 3.5, 0, 5.9, 9.88, 10, 'concreto', GRIS);
  const vs = [3.75, 5.15, 6.75, 7.87, 9.0];
  for (let i = 0; i < 5; i++) {
    ventana('frente', vs[i], vs[i] + 0.85, 3.75, 5.3, 10, { vidrio: VID, marco: JAMBA, grosor: 0.1, saliente: 0.05 });
  }
  ventana('frente', 3.65, 6.05, 0.15, 2.5, 9.95, { vidrio: VID, marco: 0x55585a, nx: 3 });
  ventana('frente', 6.6, 9.8, 0.15, 2.5, 9.95, { vidrio: VID, marco: 0x55585a, nx: 4 });
  // blue billboard
  caja(2.0, 3.3, 3.2, 5.55, 9.8, 10, 'metal', 0x24324a);
  pano('frente', 2.06, 3.24, 3.26, 5.49, 9.78, 'liso', 0x24598c);
  pano('frente', 2.2, 3.1, 4.7, 4.95, 9.76, 'liso', 0xd8e2ea);
  pano('frente', 2.2, 2.9, 5.1, 5.25, 9.76, 'liso', 0x9fc4df);
  pano('frente', 2.3, 3.0, 3.6, 4.3, 9.76, 'liso', 0x1c2b3c);

  // ---------- SAWTOOTH ROOF ----------
  const N = 13, x0 = 1.9, paso = 8.1 / N;
  for (let i = 0; i < N; i++) {
    const a = x0 + i * paso, m = a + paso / 2, b = a + paso;
    cuad([a, 6.2, F(a)], [m, 6.55, F(m)], [m, 6.55, 27], [a, 6.2, 27], 'metal', 0xa9a59b);
    cuad([m, 6.55, F(m)], [b, 6.2, F(b)], [b, 6.2, 27], [m, 6.55, 27], 'metal', 0x8e8a81);
  }

  // ---------- STEEL TRUSSES ----------
  sbox(1.9, 10, 6.08, 6.2, 0.05, 0.17, 'metal', ACERO);
  sbox(1.9, 10, 5.4, 5.5, 0.05, 0.17, 'metal', ACERO);
  const nd = 16, dp = 8.1 / nd;
  for (let i = 0; i < nd; i++) {
    const a = 1.9 + i * dp, b = a + dp, up = i % 2 === 0;
    const ya = up ? 5.45 : 6.1, yb = up ? 6.1 : 5.45;
    cuad([a, ya, F(a) + 0.1], [b, yb, F(b) + 0.1], [b, yb + 0.08, F(b) + 0.1], [a, ya + 0.08, F(a) + 0.1], 'metal', ACERO);
  }
  const cer = [1.95, 4.6, 7.3];
  for (let k = 0; k < 3; k++) {
    const x = cer[k], z0 = F(x) + 0.1, n = 10, s = (10 - z0) / n;
    caja(x, x + 0.1, 6.08, 6.2, z0, 10, 'metal', ACERO);
    caja(x, x + 0.1, 5.4, 5.5, z0, 10, 'metal', ACERO);
    for (let i = 0; i < n; i++) {
      const a = z0 + i * s, b = a + s, up = i % 2 === 0;
      const ya = up ? 5.45 : 6.1, yb = up ? 6.1 : 5.45;
      cuad([x + 0.05, ya, a], [x + 0.05, yb, b], [x + 0.05, yb + 0.08, b], [x + 0.05, ya + 0.08, a], 'metal', ACERO);
    }
  }
  for (let k = 1; k < 4; k++) sbox(1.95, 10, 6.1, 6.2, k * 1.1, k * 1.1 + 0.08, 'metal', ACERO);

  // latticed post at the free corner
  const zp = F(1.95) + 0.15;
  caja(1.95, 2.03, 0, 6.1, zp, zp + 0.08, 'metal', 0x59626e);
  caja(2.27, 2.35, 0, 6.1, zp + 0.1, zp + 0.18, 'metal', 0x59626e);
  caja(1.95, 2.03, 0, 6.1, zp + 0.4, zp + 0.48, 'metal', 0x59626e);
  for (let i = 0; i < 12; i++) {
    const y = i * 0.5, up = i % 2 === 0;
    const xa = up ? 1.99 : 2.31, xb = up ? 2.31 : 1.99;
    cuad([xa, y, zp + 0.09], [xb, y + 0.5, zp + 0.09], [xb, y + 0.56, zp + 0.09], [xa, y + 0.06, zp + 0.09], 'metal', 0x59626e);
    const za = up ? zp + 0.04 : zp + 0.44, zb = up ? zp + 0.44 : zp + 0.04;
    cuad([1.99, y, za], [1.99, y + 0.5, zb], [1.99, y + 0.56, zb], [1.99, y + 0.06, za], 'metal', 0x59626e);
  }
  // white sign box on the canopy corner
  sbox(1.85, 3.0, 5.35, 6.95, -0.08, 1.5, 'liso', 0xd9dcda);
  cuad([2.15, 5.9, F(2.15) - 0.1], [2.7, 5.9, F(2.7) - 0.1], [2.7, 6.65, F(2.7) - 0.1], [2.15, 6.65, F(2.15) - 0.1], 'liso', 0x8b9092);

  // ---------- RIGHT BLOCK: GROUND FLOOR ----------
  caja(10, 17.3, 0, 2.8, 11, 13.6, 'liso', BLANCO);
  ventana('frente', 10.4, 12.2, 0.9, 2.4, 11, { vidrio: VID, marco: 0x6b6e70, nx: 2 });
  ventana('frente', 12.6, 13.7, 0.05, 2.4, 11, { vidrio: VID, marco: 0x4a4c4e, nx: 2 });
  ventana('frente', 14.1, 16.9, 0.6, 2.4, 11, { vidrio: VID, marco: 0x6b6e70, nx: 3 });

  // first-floor slab, worn edge beam
  cuad([10, 3.1, F(10) + 0.7], [18.6, 3.1, F(18.6) + 0.7], [18.6, 3.1, 13.6], [10, 3.1, 13.6], 'concreto', CONC);
  cuad([10, 2.8, F(10) + 0.7], [18.6, 2.8, F(18.6) + 0.7], [18.6, 2.8, 13.6], [10, 2.8, 13.6], 'concreto', 0x7d766a);
  sbox(10, 18.6, 2.7, 3.2, 0.6, 0.9, 'concreto', 0xb0a797);
  cuad([10, 2.8, F(10) + 0.7], [10, 2.8, 13.6], [10, 3.1, 13.6], [10, 3.1, F(10) + 0.7], 'concreto', CONC);

  // columns
  caja(10, 10.35, 0, 6.6, F(10.35) + 0.6, F(10.35) + 0.95, 'concreto', GRIS);
  caja(11.4, 11.95, 0, 6.6, F(11.95) + 1.0, F(11.95) + 1.55, 'liso', BLANCO);
  caja(12.35, 12.8, 0, 6.6, 10.9, 11.35, 'liso', SUCIO);
  caja(10, 10.35, 0, 6.6, 11.5, 11.85, 'concreto', GRIS);

  // arches in the recessed upper wall
  function arco(xc, r, yb, ys, p, m, c) {
    pano('frente', xc - r, xc + r, yb, ys, p, m, c);
    const n = 6;
    for (let i = 0; i < n; i++) {
      const a = (Math.PI / 2) * (i / n), b = (Math.PI / 2) * ((i + 1) / n);
      const xa = r * Math.cos(a), xb = r * Math.cos(b);
      const ya = ys + r * Math.sin(a), yb2 = ys + r * Math.sin(b);
      cuad([xc - xa, ya, p], [xc + xa, ya, p], [xc + xb, yb2, p], [xc - xb, yb2, p], m, c);
    }
  }
  const arcos = [13.6, 15.15, 16.7];
  for (let i = 0; i < 3; i++) {
    arco(arcos[i], 0.57, 3.1, 4.7, 13.57, 'concreto', 0xb4a799);
    arco(arcos[i], 0.48, 3.1, 4.7, 13.54, 'vidrio', OSCURO);
  }
  ventana('frente', 10.7, 11.5, 3.12, 5.2, 13.6, { vidrio: OSCURO, marco: JAMBA });

  // ---------- ROOF SLAB ----------
  cuad([10, 7, F(10)], [18.7, 7, F(18.7)], [18.7, 7, 13.6], [10, 7, 13.6], 'concreto', 0x99958c);
  cuad([10, 6.6, F(10)], [18.7, 6.6, F(18.7)], [18.7, 6.6, 13.6], [10, 6.6, 13.6], 'concreto', 0x87796a);
  sbox(10, 18.7, 6.5, 7, 0, 0.25, 'concreto', 0xaaa08f);
  cuad([10, 6.6, F(10)], [10, 6.6, 13.6], [10, 7, 13.6], [10, 7, F(10)], 'concreto', CONC);
  cuad([18.7, 6.6, F(18.7)], [18.7, 6.6, 13.6], [18.7, 7, 13.6], [18.7, 7, F(18.7)], 'concreto', CONC);
  for (let i = 0; i < 6; i++) {
    const x = 10.9 + i * 1.25;
    caja(x, x + 0.18, 6.35, 6.62, F(x + 0.18) + 0.25, 13.6, 'concreto', 0x7c6e5f);
  }
  for (let i = 1; i < 3; i++) sbox(10, 17.4, 6.35, 6.62, i * 1.5, i * 1.5 + 0.18, 'concreto', 0x7c6e5f);

  // ---------- TALL PARAPET (open to the street) ----------
  const zl = F(10.2) + 0.1;
  caja(10, 10.18, 7, 9.35, zl, 13.6, 'liso', 0xd2d1cb);
  pano('der', zl, 13.4, 7, 9.3, 10.2, 'metal', PARAP);
  caja(10.18, 17.4, 7, 8.85, 13.4, 13.6, 'metal', PARAP);
  caja(10, 17.4, 8.85, 8.93, 13.35, 13.65, 'metal', 0x7c8280);
  caja(9.96, 10.22, 9.35, 9.42, zl, 13.6, 'metal', 0x7c8280);
  for (let i = 1; i < 6; i++) {
    caja(10.18 + i * 1.2, 10.22 + i * 1.2, 7, 8.85, 13.37, 13.4, 'metal', 0x838a88);
  }
  // right parapet beside the curved cladding
  caja(17.25, 17.42, 7, 9.55, 9.3, 13.6, 'liso', 0xc3c4bf);
  caja(17.2, 17.47, 9.55, 9.62, 9.3, 13.6, 'metal', 0x7c8280);

  // curved sheet-metal corner
  const nc = 10, cx = 17.42, rx = 1.28, ry = 2.3, z0c = 9.15, z1c = 13.6;
  for (let i = 0; i < nc; i++) {
    const a = (Math.PI / 2) * (i / nc), b = (Math.PI / 2) * ((i + 1) / nc);
    const xa = cx + rx * Math.cos(a), ya = 7 + ry * Math.sin(a);
    const xb = cx + rx * Math.cos(b), yb = 7 + ry * Math.sin(b);
    cuad([xa, ya, z0c], [xb, yb, z0c], [xb, yb, z1c], [xa, ya, z1c], 'metal', i % 2 ? LAMINA : 0x7d8287);
    cuad([cx, ya, z0c], [xa, ya, z0c], [xb, yb, z0c], [cx, yb, z0c], 'metal', 0x9a9fa3);
    cuad([cx, ya, z1c], [xa, ya, z1c], [xb, yb, z1c], [cx, yb, z1c], 'metal', LAMINA);
  }

  // ---------- WHITE CORNER PIER ----------
  caja(17.2, 18.65, 0, 5.6, 9.25, 12, 'liso', 0xe2dfd6);
  caja(17.1, 18.7, 5.6, 6.1, 9.2, 12.1, 'liso', 0xdedacf);
  caja(17.0, 18.72, 6.1, 6.6, 9.15, 12.2, 'liso', 0xd6d1c5);
  for (let i = 1; i < 8; i++) {
    pano('frente', 17.2, 18.65, i * 0.68, i * 0.68 + 0.03, 9.235, 'liso', 0xa9a498);
    pano('der', 9.25, 12, i * 0.68, i * 0.68 + 0.03, 18.665, 'liso', 0xa9a498);
  }
  pano('frente', 18.5, 18.65, 3.0, 5.5, 9.23, 'ladrillo', 0xa07a62);
  // sign with round green and yellow emblem
  pano('frente', 17.25, 18.5, 3.25, 4.35, 9.215, 'liso', 0xe4e2b4);
  const disco = (xc, yc, r, p, c) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + Math.PI * i / n, b = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const xa = r * Math.cos(a) + 0.001, xb = r * Math.cos(b) + 0.001;
      const ya = yc + r * Math.sin(a), yb = yc + r * Math.sin(b);
      cuad([xc - xa, ya, p], [xc + xa, ya, p], [xc + xb, yb, p], [xc - xb, yb, p], 'liso', c);
    }
  };
  disco(17.72, 3.8, 0.45, 9.2, 0x5d8f3c);
  disco(17.72, 3.8, 0.36, 9.185, 0xe6d86a);
  pano('frente', 17.42, 18.02, 3.68, 3.82, 9.17, 'liso', 0x2f4a24);
  aviso('frente', 18.2, 18.48, 3.9, 4.25, 9.19, 'EL', { fondo: 0xe4e2b4, tinta: 0x2f6b35 });
  aviso('frente', 18.2, 18.48, 3.45, 3.8, 9.19, 'DEL', { fondo: 0xe4e2b4, tinta: 0x2f6b35 });

  // ---------- SIDES, REAR AND ROOFS ----------
  caja(1.88, 2.02, 6.2, 6.6, 10, 27, 'concreto', SUCIO);
  pano('izq', 10, 27, 2.75, 3.05, 1.88, 'concreto', GRIS);
  for (let i = 0; i < 5; i++) {
    ventana('izq', 28.6 + i * 2.7, 30 + i * 2.7, 3.6, 4.9, 1.9, { vidrio: VID, marco: 0x77736b, nx: 2 });
  }
  for (let i = 0; i < 6; i++) {
    const a = 3 + i * 2.6;
    ventana('fondo', a, a + 1.5, 3.6, 4.9, 42, { vidrio: VID, marco: 0x77736b, nx: 2 });
    if (i !== 2) ventana('fondo', a, a + 1.5, 0.9, 2.3, 42, { vidrio: VID, marco: 0x77736b, nx: 2 });
  }
  caja(8.1, 9.9, 0, 2.5, 41.95, 42.06, 'metal', 0x5c6064);
  // low parapets on the rear volumes
  caja(1.9, 18.8, 5.8, 6.15, 41.8, 42, 'concreto', SUCIO);
  caja(1.9, 2.1, 5.8, 6.15, 27, 41.8, 'concreto', SUCIO);
  caja(18.6, 18.8, 5.8, 6.15, 27, 41.8, 'concreto', SUCIO);
  caja(10, 18.8, 7, 7.3, 26.8, 27, 'concreto', SUCIO);
  caja(18.6, 18.8, 7, 7.3, 13.6, 26.8, 'concreto', SUCIO);
  caja(10, 10.2, 7, 7.3, 13.6, 26.8, 'concreto', SUCIO);

  // windows on the oblique right-hand wing
  for (let i = 0; i < 6; i++) {
    const t = 0.1 + i * 0.145;
    panel(A, B, t - 0.004, t + 0.079, 3.35, 4.85, 0.82, -0.57, 0.03, 'liso', 0x77736b);
    panel(A, B, t, t + 0.075, 3.43, 4.77, 0.82, -0.57, 0.06, 'vidrio', VID);
    panel(A, B, t, t + 0.075, 0.5, 2.3, 0.82, -0.57, 0.05, 'vidrio', VID);
  }
  panel(A, B, 0, 1, 2.8, 3.0, 0.82, -0.57, 0.04, 'concreto', GRIS);
  const J = [32.7, 34.3];
  for (let i = 0; i < 4; i++) {
    const t = 0.1 + i * 0.22;
    panel(J, E, t, t + 0.13, 1.0, 2.6, -0.56, -0.83, 0.05, 'vidrio', VID);
    panel(H, G, t, t + 0.11, 1.0, 2.6, 0.53, 0.85, 0.05, 'vidrio', VID);
  }
}
