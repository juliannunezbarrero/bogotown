export const medidas = { ancho: 23.7, fondo: 10.9, alto: 5.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xb9b09c, OSCURO = 0x33363a, COL = 0x45484a, LAMINA = 0xb3b4ae,
        NERVIO = 0x8b8d89, VIDRIO = 0x56656a, VERDE = 0x3f5a4c, BLANCO = 0xd9dad5;

  // canopy roof plane: height as a function of depth
  const yc = z => 3.0 + 0.25 * (z + 0.4);
  const ZF = 3.2, YT = 4.55;

  // wall outline, following the lot
  const A = [2.3, 1.2], B = [1.0, 1.68], P = [0.725, ZF], C = [0.12, 6.55], D = [3.95, 9.7],
        E = [14.8, 10.8], F = [23.55, 9.22], Q = [22.46, ZF], G = [22.1, 1.2];

  // ---------- solid volumes ----------
  caja(4.0, 22.0, 0, 3.35, 1.25, 9.2, 'liso', CREMA);
  caja(4.0, 22.3, 3.35, 4.35, 3.3, 9.2, 'liso', OSCURO);

  // ---------- perimeter walls ----------
  const muro = (a, b, y0, ya, yb, m, c) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], yb, b[1]], [a[0], ya, a[1]], m, c);
  pano('frente', A[0], G[0], 0, 3.4, 1.2, 'liso', CREMA);
  muro(A, B, 0, yc(A[1]), yc(B[1]), 'liso', CREMA);
  muro(B, P, 0, yc(B[1]), yc(ZF), 'liso', CREMA);
  muro(G, Q, 0, yc(G[1]), yc(ZF), 'liso', CREMA);
  const tramos = [[P, C], [C, D], [D, E], [E, F], [F, Q]];
  for (const [a, b] of tramos) {
    muro(a, b, 0, 3.6, 3.6, 'liso', CREMA);
    muro(a, b, 3.6, YT, YT, 'metal', OSCURO);
  }

  // panels applied on oblique walls (t = metres along the wall)
  const placa = (a, b, t0, t1, y0, y1, off, m, c) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = -uz * off, nz = ux * off;
    const x0 = a[0] + ux * t0 + nx, z0 = a[1] + uz * t0 + nz;
    const x1 = a[0] + ux * t1 + nx, z1 = a[1] + uz * t1 + nz;
    cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], m, c);
  };
  const hueco = (a, b, t0, t1, y0, y1) => {
    placa(a, b, t0 - 0.07, t1 + 0.07, y0 - 0.07, y1 + 0.07, 0.02, 'metal', COL);
    const tm = (t0 + t1) / 2;
    placa(a, b, t0, tm - 0.03, y0, y1, 0.04, 'vidrio', VIDRIO);
    placa(a, b, tm + 0.03, t1, y0, y1, 0.04, 'vidrio', VIDRIO);
  };
  // left side
  hueco(P, C, 0.4, 2.7, 0.9, 2.3);
  hueco(C, D, 0.8, 2.2, 1.5, 2.4);
  hueco(C, D, 2.9, 4.3, 1.5, 2.4);
  // back: service doors and high windows
  for (let i = 0; i < 3; i++) {
    const t = 0.6 + i * 3.5;
    placa(D, E, t, t + 0.95, 0, 2.2, 0.03, 'metal', 0x6d716f);
    hueco(D, E, t + 1.45, t + 2.75, 1.6, 2.4);
  }
  for (let i = 0; i < 2; i++) {
    const t = 0.7 + i * 4.1;
    placa(E, F, t, t + 0.95, 0, 2.2, 0.03, 'metal', 0x6d716f);
    hueco(E, F, t + 1.6, t + 3.0, 1.6, 2.4);
  }
  // right side
  hueco(F, Q, 0.8, 2.3, 1.5, 2.4);
  hueco(F, Q, 3.3, 4.8, 1.5, 2.4);

  // ---------- upper roof and dark front fascia ----------
  const R = p => [p[0], 4.4, p[1]];
  cuad(R(P), R(C), R(D), R(E), 'metal', 0x77797a);
  cuad(R(P), R(E), R(F), R(Q), 'metal', 0x77797a);
  pano('frente', P[0], Q[0], 3.85, YT, ZF, 'metal', OSCURO);
  caja(P[0] + 0.03, Q[0] - 0.03, 4.5, 4.6, ZF - 0.06, ZF + 0.06, 'metal', 0x4a4643);
  caja(8.2, 9.5, 4.35, 4.85, 6.2, 7.2, 'metal', 0x9a9c99);
  caja(12.0, 13.0, 4.35, 4.8, 6.6, 7.5, 'metal', 0x9a9c99);

  // ---------- sloped sheet-metal canopy ----------
  cuad([5.7, yc(-0.4), -0.4], [22.0, yc(-0.4), -0.4], [22.55, yc(ZF), ZF], [5.7, yc(ZF), ZF], 'metal', LAMINA);
  cuad([0.9, yc(1.6), 1.6], [5.7, yc(0), 0], [5.7, yc(ZF), ZF], [0.62, yc(ZF), ZF], 'metal', LAMINA);
  const nervio = (x, z0, h0, h1, c) =>
    cuad([x, yc(z0) + h0, z0], [x, yc(ZF) + h0, ZF], [x, yc(ZF) + h1, ZF], [x, yc(z0) + h1, z0], 'metal', c);
  for (let x = 5.7; x < 22.0; x += 0.45) nervio(x, -0.4, 0, 0.05, NERVIO);
  for (let x = 1.4; x < 5.6; x += 0.45) nervio(x, 1.6 - (x - 0.9) / 3, 0, 0.05, NERVIO);
  // gutter
  caja(5.7, 22.0, 2.86, 3.03, -0.42, -0.32, 'metal', 0x6b6e6d);
  cuad([0.9, yc(1.6) - 0.16, 1.6], [5.7, yc(0) - 0.16, 0], [5.7, yc(0) + 0.02, 0], [0.9, yc(1.6) + 0.02, 1.6], 'metal', 0x6b6e6d);

  // ---------- small light gable at the left end ----------
  const gx0 = 1.2, gx1 = 4.8, gm = 3.0, gz0 = 1.8, gz1 = 5.2, ge = 3.78, gr = 4.72;
  cuad([gx0, ge, gz0], [gm, gr, gz0], [gm, gr, gz1], [gx0, ge, gz1], 'metal', BLANCO);
  cuad([gm, gr, gz0], [gx1, ge, gz0], [gx1, ge, gz1], [gm, gr, gz1], 'metal', BLANCO);
  for (const z of [gz0 + 0.08, gz1 - 0.08]) {
    cuad([gx0, 3.5, z], [gm, 3.5, z], [gm, gr, z], [gx0, ge, z], 'liso', 0x6a6d6c);
    cuad([gm, 3.5, z], [gx1, 3.5, z], [gx1, ge, z], [gm, gr, z], 'liso', 0x6a6d6c);
  }
  for (const x of [gx0, gx1])
    cuad([x, 3.5, gz0], [x, 3.8, ZF], [x, ge, ZF], [x, ge, gz0], 'metal', BLANCO);
  // white verge of the gable
  cuad([gx0, ge - 0.12, gz0], [gm, gr - 0.12, gz0], [gm, gr, gz0], [gx0, ge, gz0], 'metal', 0xe6e6e1);
  cuad([gm, gr - 0.12, gz0], [gx1, ge - 0.12, gz0], [gx1, ge, gz0], [gm, gr, gz0], 'metal', 0xe6e6e1);

  // ---------- entrance: raised pale canopy and vaulted roof ----------
  const ex0 = 15.5, ex1 = 20.5, ez0 = -0.9, ez1 = 3.0;
  const ye = z => 3.2 + (z - ez0) * 0.28;
  inclinado(ex0, ex1, ye(ez0), ez0, ye(ez1), ez1, 'metal', 0xc3cabf);
  for (const x of [ex0, ex1])
    cuad([x, 3.0, ez0], [x, yc(ez1), ez1], [x, ye(ez1), ez1], [x, ye(ez0), ez0], 'metal', 0x9da69c);
  for (let i = 0; i <= 10; i++) {
    const x = ex0 + i * 0.5;
    cuad([x, ye(ez0), ez0], [x, ye(ez1), ez1], [x, ye(ez1) + 0.05, ez1], [x, ye(ez0) + 0.05, ez0], 'metal', 0x8f998f);
  }
  caja(ex0, ex1, 3.02, 3.22, ez0 - 0.04, ez0 + 0.05, 'metal', VERDE);
  const N = 10, arco = i => 4.3 + 0.65 * Math.sin(Math.PI * i / N);
  for (let i = 0; i < N; i++) {
    const xa = ex0 + (ex1 - ex0) * i / N, xb = ex0 + (ex1 - ex0) * (i + 1) / N;
    const ya = arco(i), yb = arco(i + 1);
    cuad([xa, ya, ez1], [xb, yb, ez1], [xb, yb, 7.0], [xa, ya, 7.0], 'metal', 0x858a89);
    cuad([xa, 3.8, ez1], [xb, 3.8, ez1], [xb, yb, ez1], [xa, ya, ez1], 'liso', 0x596460);
    cuad([xa, 4.2, 7.0], [xb, 4.2, 7.0], [xb, yb, 7.0], [xa, ya, 7.0], 'liso', 0x596460);
  }

  // ---------- shopfronts ----------
  const ejes = [2.3, 5.7, 9.0, 12.3, 15.5, 20.5, 22.1];
  for (let i = 0; i < ejes.length; i++) {
    const x0 = i === 0 ? 2.3 : (i === ejes.length - 1 ? 21.86 : ejes[i] - 0.12);
    caja(x0, x0 + 0.24, 0, 3.36, 1.02, 1.25, 'liso', COL);
  }
  for (let i = 0; i < 6; i++) {
    if (i === 4) continue;
    const a = ejes[i] + 0.26, b = ejes[i + 1] - 0.26;
    if (i === 5) {
      ventana('frente', a, b, 0.15, 2.2, 1.2, {vidrio: VIDRIO, marco: COL, nx: 2, ny: 1});
    } else {
      // glazed front plus a door leaf
      const d = b - 1.0;
      caja(a, d - 0.1, 0, 0.35, 1.12, 1.25, 'liso', 0x77746c);
      ventana('frente', a, d - 0.1, 0.42, 2.2, 1.2, {vidrio: VIDRIO, marco: COL, nx: 3, ny: 1});
      ventana('frente', d, b, 0.06, 2.2, 1.2, {vidrio: 0x46545a, marco: COL, nx: 2, ny: 1});
    }
    caja(ejes[i] + 0.12, ejes[i + 1] - 0.22, 2.28, 2.38, 1.08, 1.25, 'metal', COL);
  }
  // entrance glazing with green frames
  caja(15.62, 20.38, 2.4, 2.56, 1.0, 1.25, 'metal', VERDE);
  rejilla(15.66, 20.34, 0.05, 2.38, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.2, {vidrio: 0x4d625c, marco: VERDE, nx: 1, ny: 2});
  }, {margenX: 0.05, margenY: 0.03});
  ventana('frente', 15.72, 20.28, 2.62, 3.25, 1.2, {vidrio: 0x5f756d, marco: VERDE, nx: 6, ny: 1});

  // ---------- signs ----------
  const letrero = (a, b, y0, y1, t, fondo, tinta) => {
    caja(a, b, y0, y1, 1.08, 1.25, 'liso', fondo);
    aviso('frente', a + 0.03, b - 0.03, y0 + 0.03, y1 - 0.03, 1.07, t, {fondo: fondo, tinta: tinta});
  };
  letrero(3.0, 4.9, 2.5, 3.15, 'Kao', 0xc6bdaa, 0x5b4a8c);
  letrero(5.95, 8.75, 2.45, 3.2, 'POWER', 0x2b2628, 0xc8323a);
  letrero(9.25, 12.05, 2.45, 3.2, '', 0x2c2d30, 0xe2e2de);
  letrero(12.55, 15.25, 2.45, 3.2, '', 0x8a4e35, 0xeadfcd);
  letrero(20.75, 21.75, 2.45, 3.2, '', 0x5a5550, 0xd8d3c8);
  // round logo on the dark panel
  for (let k = 0; k < 8; k++) {
    const t0 = Math.PI * k / 8, t1 = Math.PI * (k + 1) / 8, cx = 10.65, cy = 2.825, r = 0.31;
    cuad([cx - r * Math.cos(t0), cy - r * Math.sin(t0), 1.05], [cx - r * Math.cos(t1), cy - r * Math.sin(t1), 1.05],
         [cx - r * Math.cos(t1), cy + r * Math.sin(t1), 1.05], [cx - r * Math.cos(t0), cy + r * Math.sin(t0), 1.05],
         'liso', 0xd5d3cd);
  }
  caja(10.45, 10.85, 2.78, 2.87, 1.03, 1.08, 'liso', 0x7d2f3a);

  // ---------- canopy posts, terrace balustrade and banner ----------
  // the post at 18.7 carries the right edge of the banner
  for (const x of [5.75, 9.0, 12.3, 15.5, 18.7, 20.5, 21.9])
    caja(x - 0.05, x + 0.05, 0, yc(0.02), 0.02, 0.12, 'metal', COL);
  const bar = {alto: 1.05, color: 0xc9ccca, vidrio: 0xa9b8b6};
  baranda('frente', 5.75, 9.0, 0, 0.07, bar);
  baranda('frente', 9.0, 12.3, 0, 0.07, bar);
  baranda('frente', 12.3, 15.5, 0, 0.07, bar);
  baranda('frente', 20.5, 21.9, 0, 0.07, bar);
  // banner, fixed by two rails to the post at 15.5 and directly to the post at 18.7
  caja(15.5, 16.5, 0.12, 0.18, 0.04, 0.1, 'metal', 0xc9ccca);
  caja(15.5, 16.5, 0.99, 1.05, 0.04, 0.1, 'metal', 0xc9ccca);
  caja(16.4, 18.7, 0, 1.6, 0.03, 0.11, 'liso', 0xdfe3de);
  aviso('frente', 16.45, 18.65, 0.35, 1.55, 0.015, '184', {fondo: 0xe6e9e4, tinta: 0x35463d});
}
