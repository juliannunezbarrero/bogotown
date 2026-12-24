export const medidas = { ancho: 7.0, fondo: 17.4, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.0;
  const BLANCO = 0xd3d5d2, MURO = 0xc9ccc6, CREMA = 0xcfcaba, MADERA = 0x33251f;
  const TEJAS = [0xa9705a, 0x9c6650, 0xb47c66, 0x93604f, 0xb58a78];
  const COPING = [0xa8624a, 0x9a5743, 0xb56f55, 0x8f5140];
  const ZF = 4.6, ZB = 16.9, ZR = 10.9, YR = 6.96, S = 0.28;
  const yt = z => YR - S * Math.abs(z - ZR);

  // ---------- Street wall, two heights ----------
  const XS = 4.25, H1 = 2.65, H2 = 2.3;
  caja(0, XS, 0, H1, 0, 0.25, 'concreto', MURO);
  caja(XS, W, 0, H2, 0.02, 0.25, 'concreto', MURO);
  // damp stained base
  pano('frente', 0, XS, 0, 0.16, -0.006, 'concreto', 0x8d9088);
  pano('frente', XS, W, 0, 0.16, 0.012, 'concreto', 0x8d9088);
  // construction joint
  pano('frente', XS - 0.012, XS + 0.012, 0, H2, -0.008, 'liso', 0x8b8d87);

  // Undulating clay tile coping
  function albardilla(xa, xb, y, n){
    const p = (xb - xa) / n, seg = 4;
    caja(xa, xb, y, y + 0.05, -0.04, 0.27, 'concreto', 0xa08c7c);
    for (let i = 0; i < n; i++){
      const c = COPING[(i * 7 + 3) % 4];
      for (let k = 0; k < seg; k++){
        const x0 = xa + p * (i + k / seg), x1 = xa + p * (i + (k + 1) / seg);
        const h0 = 0.085 * Math.sin(Math.PI * k / seg);
        const h1 = 0.085 * Math.sin(Math.PI * (k + 1) / seg);
        cuad([x0, y + 0.01 + h0, -0.14], [x1, y + 0.01 + h1, -0.14],
             [x1, y + 0.11 + h1, 0.28], [x0, y + 0.11 + h0, 0.28], 'liso', c);
        cuad([x0, y - 0.015 + h0, -0.14], [x1, y - 0.015 + h1, -0.14],
             [x1, y + 0.01 + h1, -0.14], [x0, y + 0.01 + h0, -0.14], 'liso', 0x7d4636);
      }
    }
  }
  albardilla(0, XS + 0.03, H1, 17);
  albardilla(XS + 0.03, W, H2, 11);

  // Barred meter cabinet
  pano('frente', 0.36, 0.94, 0.94, 1.91, -0.008, 'concreto', 0x9b9d97);
  ventana('frente', 0.4, 0.9, 0.98, 1.87, -0.01, {vidrio: 0x8d938f, marco: 0xc4c6c1, grosor: 0.035, saliente: 0.03, nx: 3, ny: 4});
  caja(0.52, 0.7, 1.46, 1.7, -0.03, 0, 'liso', 0x3a3d3c);

  // Ventilation grille at the right end
  caja(6.62, 6.92, 0.22, 0.76, -0.01, 0.03, 'metal', 0x4a4c4a);
  for (let i = 0; i < 6; i++) caja(6.63 + i * 0.053, 6.645 + i * 0.053, 0.22, 0.76, -0.025, 0, 'metal', 0xa3a5a0);
  for (let j = 0; j < 9; j++) caja(6.62, 6.92, 0.23 + j * 0.062, 0.245 + j * 0.062, -0.025, 0, 'metal', 0xa3a5a0);

  // ---------- Front patio ----------
  caja(0, W, 0, 0.06, 0.25, ZF, 'concreto', 0x8c8880);
  caja(0, 0.15, 0, 2.5, 0.25, ZF, 'concreto', MURO);
  caja(W - 0.15, W, 0, 2.3, 0.25, ZF, 'concreto', MURO);

  // Cream barrel-vault canopy
  const vx0 = 0.1, vx1 = 4.2, vy = 2.5, vh = 0.92, N = 18;
  const vp = i => [vx0 + (vx1 - vx0) * i / N, vy + vh * Math.sin(Math.PI * i / N)];
  for (let i = 0; i < N; i++){
    const [xa, ya] = vp(i), [xb, yb] = vp(i + 1);
    cuad([xa, ya, 0.25], [xb, yb, 0.25], [xb, yb, ZF], [xa, ya, ZF], 'liso', CREMA);
    cuad([xa, vy - 0.03, 0.3], [xb, vy - 0.03, 0.3], [xb, yb, 0.3], [xa, ya, 0.3], 'liso', 0xc2bda9);
    cuad([xa, ya - 0.06, 0.25], [xb, yb - 0.06, 0.25], [xb, yb, 0.25], [xa, ya, 0.25], 'metal', 0x9c998c);
  }
  caja(vx1 - 0.06, vx1 + 0.04, 0, vy + 0.03, 0.25, 0.35, 'metal', 0x8f8d84);
  caja(vx1 - 0.06, vx1 + 0.04, vy - 0.08, vy + 0.03, 0.25, ZF, 'metal', 0x9c998c);

  // Rusty service pole behind the wall
  caja(0.04, 0.11, 0, 4.85, 0.25, 0.32, 'metal', 0x4b322b);
  caja(0.0, 0.2, 4.62, 4.67, 0.24, 0.33, 'metal', 0x2b2b2c);
  caja(0.01, 0.17, 4.74, 4.88, 0.23, 0.34, 'metal', 0x2b2b2c);

  // ---------- House volume ----------
  caja(0, W, 0, 5.15, ZF, ZB, 'concreto', BLANCO);
  for (const x of [0.004, W - 0.004]){
    cuad([x, 5.1, ZF], [x, 5.1, ZR], [x, YR, ZR], [x, yt(ZF), ZF], 'concreto', BLANCO);
    cuad([x, 5.1, ZR], [x, 5.1, ZB], [x, yt(ZB), ZB], [x, YR, ZR], 'concreto', BLANCO);
  }
  cuad([0, 5.1, ZB], [W, 5.1, ZB], [W, yt(ZB), ZB], [0, yt(ZB), ZB], 'concreto', BLANCO);

  // Upper floor windows
  ventana('frente', 0.4, 1.8, 3.62, 4.62, ZF, {vidrio: 0x2a3238, marco: 0x26211f, grosor: 0.07, nx: 3, ny: 1});
  pano('frente', 0.49, 1.34, 4.27, 4.54, ZF - 0.03, 'vidrio', 0xa9b0b0);
  caja(0.35, 1.85, 3.55, 3.62, ZF - 0.09, ZF, 'concreto', 0x4a4542);
  ventana('frente', 3.0, 4.2, 3.62, 4.72, ZF, {vidrio: 0x6a3c33, marco: 0x2a211e, grosor: 0.07, nx: 2, ny: 1});
  caja(2.95, 4.25, 3.55, 3.62, ZF - 0.09, ZF, 'concreto', 0x4a4542);

  // Timber bay window
  const bz = ZF - 0.38;
  caja(5.0, 6.45, 3.45, 4.95, bz, ZF, 'liso', MADERA);
  ventana('frente', 5.06, 6.39, 3.68, 4.82, bz, {vidrio: 0x39434a, marco: MADERA, grosor: 0.07, saliente: 0.04, nx: 4, ny: 3});
  pano('izq', bz + 0.06, ZF - 0.05, 3.75, 4.76, 4.99, 'vidrio', 0x39434a);
  pano('der', bz + 0.06, ZF - 0.05, 3.75, 4.76, 6.46, 'vidrio', 0x39434a);

  // Ground floor, behind the wall
  ventana('frente', 0.5, 2.3, 0.9, 2.2, ZF, {vidrio: 0x333d42, marco: MADERA, nx: 3, ny: 1});
  caja(2.9, 3.85, 0.06, 2.2, ZF - 0.05, ZF, 'liso', MADERA);
  caja(3.7, 3.75, 1.05, 1.15, ZF - 0.09, ZF - 0.04, 'metal', 0xb09a62);
  ventana('frente', 4.7, 6.5, 0.7, 2.2, ZF, {vidrio: 0x333d42, marco: MADERA, nx: 4, ny: 2});

  // Rear elevation
  ventana('fondo', 0.6, 2.2, 3.6, 4.7, ZB, {vidrio: 0x34404a, marco: MADERA, nx: 3, ny: 1});
  ventana('fondo', 3.1, 3.9, 3.9, 4.7, ZB, {vidrio: 0x59666c, marco: MADERA, nx: 1, ny: 1});
  ventana('fondo', 4.7, 6.4, 3.6, 4.7, ZB, {vidrio: 0x34404a, marco: MADERA, nx: 3, ny: 1});
  ventana('fondo', 0.6, 3.0, 0.15, 2.3, ZB, {vidrio: 0x34404a, marco: MADERA, nx: 4, ny: 1});
  ventana('fondo', 4.6, 6.4, 1.0, 2.2, ZB, {vidrio: 0x34404a, marco: MADERA, nx: 3, ny: 1});

  // ---------- Clay tile gable roof ----------
  const E0 = 4.05, E1 = 17.32;
  inclinado(0, W, yt(E0), E0, YR, ZR, 'liso', 0x7c5142);
  cuad([0, YR, ZR], [W, YR, ZR], [W, yt(E1), E1], [0, yt(E1), E1], 'liso', 0x7c5142);
  // eave edges
  cuad([0, yt(E0) - 0.08, E0], [W, yt(E0) - 0.08, E0], [W, yt(E0) + 0.02, E0], [0, yt(E0) + 0.02, E0], 'liso', 0x4d3529);
  cuad([0, yt(E0) - 0.08, E0], [W, yt(E0) - 0.08, E0], [W, yt(ZF) - 0.08, ZF], [0, yt(ZF) - 0.08, ZF], 'liso', 0x5b4437);
  cuad([0, yt(E1) - 0.08, E1], [W, yt(E1) - 0.08, E1], [W, yt(E1) + 0.02, E1], [0, yt(E1) + 0.02, E1], 'liso', 0x4d3529);

  const NC = 28, NR = 15, pc = W / NC, pr = (ZR - E0) / NR;
  for (let i = 0; i < NC; i++){
    const xa = i * pc, xm = xa + pc / 2, xb = xa + pc;
    // front slope: overlapping courses
    for (let j = 0; j < NR; j++){
      const z0 = E0 + j * pr, z1 = z0 + pr;
      const y0 = yt(z0) + 0.035, y1 = yt(z1) + 0.01;
      const c = TEJAS[(i * 7 + j * 11 + (i * j) % 3) % 5];
      cuad([xa, y0, z0], [xm, y0 + 0.075, z0], [xm, y1 + 0.075, z1], [xa, y1, z1], 'liso', c);
      cuad([xm, y0 + 0.075, z0], [xb, y0, z0], [xb, y1, z1], [xm, y1 + 0.075, z1], 'liso', c);
    }
    // rounded tile mouths along the front eave
    cuad([xa, yt(E0), E0], [xb, yt(E0), E0], [xm + 0.03, yt(E0) + 0.105, E0], [xm - 0.03, yt(E0) + 0.105, E0], 'liso', 0x6a4030);
    // rear slope: continuous rolls
    const c2 = TEJAS[(i * 3) % 5], ye = yt(E1) + 0.02, yr = YR + 0.02;
    cuad([xa, yr, ZR], [xm, yr + 0.07, ZR], [xm, ye + 0.07, E1], [xa, ye, E1], 'liso', c2);
    cuad([xm, yr + 0.07, ZR], [xb, yr, ZR], [xb, ye, E1], [xm, ye + 0.07, E1], 'liso', c2);
  }
  // ridge tiles
  for (let i = 0; i < 20; i++){
    caja(i * 0.35, (i + 1) * 0.35, YR - 0.03, YR + 0.1 + (i % 2) * 0.015, ZR - 0.11, ZR + 0.11, 'liso', TEJAS[(i * 3 + 1) % 5]);
  }
  // exposed rafter ends beyond the gutter
  for (let i = 0; i < 9; i++){
    const x = 2.7 + i * 0.5;
    caja(x, x + 0.08, 4.9, 5.0, 4.12, ZF, 'liso', 0x3e2c24);
  }
  // white boxed gutter on the left part
  caja(0, 2.45, 4.84, 5.02, 3.98, 4.14, 'metal', 0xc3c7c8);
  caja(0, 2.45, 4.86, 4.92, 4.14, ZF, 'liso', 0xb4b8b8);

  // ---------- Chimney ----------
  caja(3.3, 3.95, 5.5, 7.28, 6.9, 7.5, 'concreto', 0xa89d8e);
  caja(3.25, 4.0, 7.28, 7.34, 6.85, 7.55, 'concreto', 0x81776b);
  for (let i = 0; i < 4; i++){
    const xa = 3.22 + i * 0.2, xm = xa + 0.1, xb = xa + 0.2;
    cuad([xa, 7.34, 6.8], [xm, 7.42, 6.8], [xm, 7.5, 7.6], [xa, 7.42, 7.6], 'liso', TEJAS[i]);
    cuad([xm, 7.42, 6.8], [xb, 7.34, 6.8], [xb, 7.42, 7.6], [xm, 7.5, 7.6], 'liso', TEJAS[i]);
  }
  caja(3.25, 4.0, 7.33, 7.41, 7.2, 7.55, 'concreto', 0x81776b);

  // ---------- Satellite dish and aerial ----------
  caja(1.98, 2.02, 5.9, 6.75, 8.0, 8.04, 'metal', 0x6d6f70);
  for (let k = 0; k < 8; k++){
    const a = Math.PI * 2 * k / 8, b = Math.PI * 2 * (k + 1) / 8, r = 0.27;
    const m = (a + b) / 2;
    cuad([2.0, 6.72, 8.0],
         [2.0 + r * Math.cos(a), 6.72 + r * Math.sin(a), 7.9],
         [2.0 + r * Math.cos(m), 6.72 + r * Math.sin(m), 7.9],
         [2.0 + r * Math.cos(b), 6.72 + r * Math.sin(b), 7.9], 'metal', 0xa9adae);
  }
  caja(2.58, 2.61, 5.9, 7.3, 8.2, 8.23, 'metal', 0x77797a);
  caja(2.2, 3.0, 7.22, 7.245, 8.2, 8.23, 'metal', 0x77797a);
  for (let i = 0; i < 6; i++){
    caja(2.22 + i * 0.15, 2.235 + i * 0.15, 7.225, 7.24, 8.02, 8.41, 'metal', 0x77797a);
  }
}
