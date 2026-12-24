export const medidas = { ancho: 8.4, fondo: 10.8, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdad4, NEGRO = 0x17181b, ALERO = 0xc9c6bd, GRIS = 0x8b8a86;
  const TEAL = 0x3f6d6b, MARCO = 0xb9bbb8, ROJO = 0xa93a3c, PIEL = 0xa87c62;
  const X0 = 0.3, X1 = 8.4, Z1 = 10.6;
  const YB = 3.05, YA = 5.5;

  // ---------- main volumes ----------
  caja(X0, X1, 0, YB, 0.12, Z1, 'liso', BLANCO);
  caja(X0, X1, YB, YA, 0.2, Z1, 'liso', BLANCO);

  // ---------- upper wall, leaving two recessed display windows ----------
  const ua = [1.5, 4.83], ub = [3.87, 7.43], uy0 = 3.12, uy1 = 4.98;
  caja(X0, ua[0], YB, YA, 0, 0.2, 'liso', BLANCO);
  caja(ub[0], ua[1], YB, YA, 0, 0.2, 'liso', BLANCO);
  caja(ub[1], X1, YB, YA, 0, 0.2, 'liso', BLANCO);
  for (let i = 0; i < 2; i++) {
    caja(ua[i], ub[i], uy1, YA, 0, 0.2, 'liso', BLANCO);
    caja(ua[i], ub[i], YB, uy0, 0, 0.2, 'liso', BLANCO);
    ventana('frente', ua[i], ub[i], uy0, uy1, 0.2, {vidrio: TEAL, marco: MARCO, grosor: 0.07, saliente: 0.08});
  }

  // Poster 1: two portraits
  const P = 0.13;
  const q = (pts, c, z) => cuad([pts[0], pts[1], z], [pts[2], pts[3], z], [pts[4], pts[5], z], [pts[6], pts[7], z], 'liso', c);
  aviso('frente', 2.05, 3.35, 4.7, 4.88, P, 'MOROCCANOIL', {fondo: TEAL, tinta: 0x9fc0ba});
  pano('frente', 1.85, 3.78, 3.22, 4.58, P, 'liso', 0x557b7c);
  q([2.0, 3.22, 2.6, 3.22, 2.5, 3.8, 2.15, 3.85], PIEL, 0.12);
  q([2.15, 3.8, 2.42, 3.75, 2.45, 4.25, 2.2, 4.3], PIEL, 0.115);
  q([2.05, 3.8, 2.24, 3.75, 2.36, 4.42, 2.12, 4.38], 0x35241f, 0.11);
  q([2.5, 3.22, 3.5, 3.22, 3.32, 3.72, 2.75, 3.76], PIEL, 0.115);
  q([2.68, 3.68, 3.3, 3.62, 3.16, 4.48, 2.78, 4.46], 0x35241f, 0.11);
  q([2.8, 3.78, 3.05, 3.76, 3.06, 4.28, 2.79, 4.26], PIEL, 0.105);
  aviso('frente', 1.6, 1.84, 3.72, 3.92, P, 'M', {fondo: TEAL, tinta: 0xe6eeec});
  aviso('frente', 3.4, 3.74, 4.24, 4.46, 0.12, 'M', {fondo: 0x557b7c, tinta: 0xe6eeec});

  // Poster 2: dancers with dark draped cloth
  aviso('frente', 4.95, 5.42, 4.5, 4.82, P, 'M', {fondo: TEAL, tinta: 0xe6eeec});
  aviso('frente', 6.82, 7.32, 4.4, 4.82, P, 'SKIN', {fondo: TEAL, tinta: 0xc5dad5});
  q([5.15, 3.72, 5.75, 3.5, 5.85, 4.02, 5.3, 4.2], 0x1d2325, P);
  q([6.05, 3.85, 6.5, 3.4, 6.95, 3.72, 6.45, 4.18], 0x1d2325, P);
  const bail = [5.48, 6.0, 6.45, 6.98];
  for (let i = 0; i < 4; i++) {
    const x = bail[i], d = i % 2 ? 0.12 : -0.1;
    q([x - 0.05 + d, 3.28, x + 0.04 + d, 3.28, x + 0.1, 3.78, x - 0.08, 3.78], PIEL, 0.12);
    q([x - 0.08, 3.76, x + 0.1, 3.76, x + 0.08, 4.12, x - 0.07, 4.12], i === 0 ? 0x1d2325 : PIEL, 0.115);
    q([x - 0.05, 4.12, x + 0.05, 4.12, x + 0.05, 4.27, x - 0.05, 4.27], 0x4a3028, 0.115);
  }

  // ---------- black ground-floor cladding ----------
  const ZF = -0.16;
  const ga = [1.24, 4.8], gb = [4.05, 7.7], gt = 2.42;
  caja(X0 - 0.05, ga[0], 0, YB, ZF, 0.12, 'liso', NEGRO);
  caja(gb[0], ga[1], 0, YB, ZF, 0.12, 'liso', NEGRO);
  caja(gb[1], X1, 0, YB, ZF, 0.12, 'liso', NEGRO);
  for (let i = 0; i < 2; i++) caja(ga[i], gb[i], gt, YB, ZF, 0.12, 'liso', NEGRO);
  caja(X0 - 0.05, X1, YB, YB + 0.04, ZF, 0.02, 'metal', 0x2a2b2e);
  // cladding return on the left corner
  caja(X0 - 0.05, X0, 0, YB, 0.12, 0.7, 'liso', NEGRO);
  // panel joints
  const juntas = [4.42, 8.02];
  for (let i = 0; i < 2; i++) pano('frente', juntas[i], juntas[i] + 0.015, 0, YB, ZF - 0.006, 'liso', 0x303136);

  // ---------- entrance and shop windows ----------
  caja(ga[0], 2.25, 0, 0.06, ZF, 0.12, 'concreto', 0xb5afa3);
  ventana('frente', ga[0], 2.25, 0.06, gt, 0.12, {vidrio: 0x4c4a45, marco: 0xc4c5c2, grosor: 0.06, saliente: 0.08});
  caja(2.1, 2.13, 0.95, 1.4, -0.02, 0.12, 'metal', 0xd0d0cc);
  caja(2.25, gb[0], 0, 0.15, ZF, 0.12, 'liso', NEGRO);
  ventana('frente', 2.25, gb[0], 0.15, gt, 0.12, {vidrio: 0x55534d, marco: 0xb8b9b6, grosor: 0.05, saliente: 0.08});
  caja(ga[1], gb[1], 0, 0.15, ZF, 0.12, 'liso', NEGRO);
  ventana('frente', ga[1], gb[1], 0.15, gt, 0.12, {vidrio: 0x55534d, marco: 0xb8b9b6, grosor: 0.05, saliente: 0.08});

  // Red sale posters
  const venta = (a, b, pct) => {
    pano('frente', a, b, 1.15, 2.28, 0.05, 'liso', ROJO);
    aviso('frente', a + 0.02, b - 0.02, 1.9, 2.22, 0.04, 'SALE', {fondo: ROJO, tinta: 0xffffff});
    aviso('frente', a + 0.02, b - 0.02, 1.55, 1.87, 0.04, 'OFF', {fondo: ROJO, tinta: 0xffffff});
    aviso('frente', a + 0.02, b - 0.02, 1.19, 1.51, 0.04, pct, {fondo: ROJO, tinta: 0xffffff});
  };
  venta(3.42, 3.98, '50%');
  venta(7.02, 7.62, '40%');

  // Main sign and address plaque
  aviso('frente', 1.7, 3.55, 2.46, 3.02, ZF - 0.02, 'kanela', {fondo: NEGRO, tinta: 0xf4f4f2});
  caja(0.62, 1.02, 3.1, 3.36, -0.03, 0, 'liso', 0x15171a);
  aviso('frente', 0.64, 1.0, 3.12, 3.34, -0.04, '14-84', {fondo: 0x15171a, tinta: 0xf0f0f0});

  // ---------- projecting eave ----------
  caja(0, X1, YA, YA + 0.1, -0.5, 10.8, 'concreto', ALERO);
  caja(0, X1, YA + 0.1, YA + 0.2, -0.56, 10.8, 'liso', 0xd3d0c8);
  caja(0, X1, YA + 0.2, YA + 0.23, -0.58, 10.8, 'metal', 0x77766f);

  // ---------- low-pitched roof ----------
  const yr = YA + 0.23, yc = 6.25, zc = 5.4, zf = -0.3, zb = 10.7;
  inclinado(0.1, X1, yr, zf, yc, zc, 'concreto', GRIS);
  inclinado(0.1, X1, yr, zb, yc, zc, 'concreto', GRIS);
  cuad([0.1, yr, zf], [0.1, yr, zb], [0.1, yc, zc], [0.1, yc, zc], 'liso', BLANCO);
  cuad([X1, yr, zf], [X1, yr, zb], [X1, yc, zc], [X1, yc, zc], 'liso', BLANCO);
  caja(0.1, X1, yc - 0.04, yc + 0.04, zc - 0.1, zc + 0.1, 'metal', 0x9a9992);

  // Glazed gable skylight
  const sa = 2.0, sb = 4.2, sm = 3.1, s0 = 3.4, s1 = 7.4, sy = 6.35, st = 6.7;
  caja(sa, sb, yr, sy, s0, s1, 'liso', 0xc5c7c4);
  cuad([sa, sy, s0], [sa, sy, s1], [sm, st, s1], [sm, st, s0], 'vidrio', 0xaebcba);
  cuad([sb, sy, s0], [sb, sy, s1], [sm, st, s1], [sm, st, s0], 'vidrio', 0xaebcba);
  cuad([sa, sy, s0], [sb, sy, s0], [sm, st, s0], [sm, st, s0], 'vidrio', 0xaebcba);
  cuad([sa, sy, s1], [sb, sy, s1], [sm, st, s1], [sm, st, s1], 'vidrio', 0xaebcba);
  caja(sm - 0.03, sm + 0.03, st - 0.05, st + 0.03, s0, s1, 'metal', 0xe0e2df);
  for (let i = 0; i <= 4; i++) {
    const z = s0 + (s1 - s0 - 0.05) * i / 4;
    cuad([sa, sy + 0.015, z], [sa, sy + 0.015, z + 0.05], [sm, st + 0.015, z + 0.05], [sm, st + 0.015, z], 'metal', 0xe0e2df);
    cuad([sb, sy + 0.015, z], [sb, sy + 0.015, z + 0.05], [sm, st + 0.015, z + 0.05], [sm, st + 0.015, z], 'metal', 0xe0e2df);
  }

  // ---------- left side (inferred) ----------
  pano('izq', 0.7, Z1, 0, 0.35, X0 - 0.01, 'liso', 0x55534f);
  rejilla(2.2, 9.8, 3.6, 4.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, X0, {vidrio: 0x46525a, marco: 0xe2e1dc, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0});
  caja(X0 - 0.09, X0, 0, YA, 10.3, 10.39, 'metal', 0xbcbab3);

  // ---------- back (inferred) ----------
  rejilla(0.8, 7.9, 3.6, 4.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, {vidrio: 0x46525a, marco: 0xe2e1dc, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0});
  caja(1.2, 2.15, 0, 2.15, Z1, Z1 + 0.05, 'metal', 0x4b4d4f);
  ventana('fondo', 4.6, 6.4, 1.1, 2.2, Z1, {vidrio: 0x46525a, marco: 0xe2e1dc, nx: 3, ny: 1});
  // The right side remains a blank party wall.
}
