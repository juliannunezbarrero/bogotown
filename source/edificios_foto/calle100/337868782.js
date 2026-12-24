export const medidas = { ancho: 7.1, fondo: 22.5, alto: 7.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd6, BLANCO2 = 0xcfccc4, MADERA = 0x43271f, MADERA2 = 0x5a3328;
  const NEGRO = 0x1f1f20, VID = 0x39434a, CORTINA = 0xa3a69c;
  const TEJA = [0xa9654a, 0x9a573f, 0xb57358, 0x8d4f3b, 0xa35d45];

  // barrel tiles laid on a slope from the eave (z0,y0) to the top (z1,y1)
  function tejas(x0, x1, z0, y0, z1, y1, cursos, paso, alto){
    const n = Math.max(1, Math.round((x1 - x0) / paso));
    const w = (x1 - x0) / n;
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', 0x7d4635);
    for (let j = 0; j < cursos; j++) {
      const t0 = j / cursos, t1 = (j + 1) / cursos;
      const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1;
      const ya = y0 + (y1 - y0) * t0 + 0.025, yb = y0 + (y1 - y0) * t1 + 0.005;
      for (let i = 0; i < n; i++) {
        const a = x0 + i * w, m = a + w / 2, b = a + w;
        const c = TEJA[(i * 7 + j * 13 + ((i * j) % 3)) % 5];
        cuad([a, ya, za], [m, ya + alto, za], [m, yb + alto, zb], [a, yb, zb], 'liso', c);
        cuad([m, ya + alto, za], [b, ya, za], [b, yb, zb], [m, yb + alto, zb], 'liso', c);
      }
    }
  }

  // ---------- MAIN TWO-STOREY HOUSE ----------
  const ZF = 7.8, ZB = 16.2, ZR = 12, YR = 6.6, P = 0.4;
  const yt = z => YR - P * Math.abs(z - ZR);
  caja(0, 3.3, 0, 4.85, ZF, ZB, 'concreto', BLANCO);
  caja(3.3, 6.95, 0, 4.85, ZF, ZB, 'concreto', BLANCO);
  // gables
  for (const x of [0.01, 6.95]) {
    cuad([x, 4.8, ZF], [x, 4.8, ZR], [x, YR, ZR], [x, yt(ZF), ZF], 'concreto', BLANCO);
    cuad([x, 4.8, ZR], [x, 4.8, ZB], [x, yt(ZB), ZB], [x, YR, ZR], 'concreto', BLANCO);
  }
  pano('frente', 0, 6.95, 4.8, yt(ZF), ZF - 0.005, 'concreto', BLANCO);
  pano('fondo', 0, 6.95, 4.8, yt(ZB), ZB + 0.005, 'concreto', BLANCO);

  // main roof: the eave comes further forward over the bay window
  tejas(0, 3.3, 7.05, yt(7.05), ZR, YR, 13, 0.22, 0.07);
  tejas(3.3, 7.08, 7.45, yt(7.45), ZR, YR, 12, 0.22, 0.07);
  tejas(0, 7.08, 16.55, yt(16.55), ZR, YR, 5, 0.3, 0.07);
  // ridge tiles
  for (let i = 0; i < 18; i++) {
    const a = i * 7.08 / 18;
    caja(a, a + 7.08 / 18, YR - 0.02, YR + (i % 2 ? 0.1 : 0.12), ZR - 0.11, ZR + 0.11, 'liso', TEJA[(i * 3) % 5]);
  }
  // eaves: fascias, soffits, rafters
  caja(3.3, 7.05, yt(7.45) - 0.14, yt(7.45), 7.45, 7.51, 'liso', MADERA2);
  caja(3.3, 6.95, 4.7, 4.76, 7.5, ZF, 'liso', MADERA2);
  caja(0, 3.3, yt(7.05) - 0.08, yt(7.05), 7.05, 7.1, 'liso', MADERA2);
  for (let i = 0; i < 9; i++) {
    const a = 0.08 + i * 0.385;
    caja(a, a + 0.07, 4.5, 4.61, 7.08, 7.4, 'liso', MADERA);
  }
  caja(3.26, 3.32, 4.52, 4.9, 7.07, ZF, 'concreto', BLANCO2);
  caja(0, 7.05, yt(16.55) - 0.1, yt(16.55), 16.49, 16.55, 'liso', MADERA2);

  // chimney with its tiled cap
  caja(3.95, 4.55, 5.5, 6.85, 9.7, 10.3, 'concreto', BLANCO);
  caja(3.9, 4.6, 5.62, 5.86, 9.64, 10.36, 'liso', 0x8f8a82);
  caja(3.89, 4.61, 6.85, 6.92, 9.64, 10.36, 'liso', 0x9a573f);
  tejas(3.87, 4.63, 9.6, 6.92, 10.0, 7.04, 1, 0.19, 0.05);
  tejas(3.87, 4.63, 10.4, 6.92, 10.0, 7.04, 1, 0.19, 0.05);

  // ---------- WOODEN BAY WINDOW (upper floor, left) ----------
  const BZ = 7.25;
  caja(0.2, 3.2, 2.95, 4.5, BZ, ZF, 'liso', MADERA);
  caja(0.14, 3.25, 2.85, 2.95, BZ - 0.06, ZF, 'liso', 0x2e1c17);
  caja(0.2, 3.2, 4.5, 4.67, BZ + 0.04, ZF, 'concreto', BLANCO);
  caja(0.16, 3.24, 3.45, 3.51, BZ - 0.05, ZF, 'liso', MADERA2);
  caja(0.16, 3.24, 4.44, 4.51, BZ - 0.05, ZF, 'liso', MADERA2);
  rejilla(0.25, 3.15, 2.99, 3.43, 8, 1, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, BZ - 0.025, BZ, 'liso', MADERA2);
    caja(a0 + 0.06, a1 - 0.06, y0 + 0.07, y1 - 0.07, BZ - 0.045, BZ - 0.02, 'liso', 0x6a3d30);
  }, {margenX: 0.03, margenY: 0.02});
  const bw = {marco: MADERA2, grosor: 0.05, saliente: 0.04};
  ventana('frente', 0.26, 0.66, 3.53, 4.42, BZ, {...bw, vidrio: VID});
  ventana('frente', 0.7, 1.4, 3.53, 4.42, BZ, {...bw, vidrio: VID});
  ventana('frente', 1.44, 2.62, 3.53, 4.42, BZ, {...bw, vidrio: CORTINA, nx: 7});
  ventana('frente', 2.66, 3.14, 3.53, 4.42, BZ, {...bw, vidrio: 0x6a6a64, nx: 2, ny: 4});
  ventana('der', 7.3, 7.76, 3.53, 4.42, 3.2, {...bw, vidrio: 0x6a6a64, nx: 2, ny: 4});
  ventana('izq', 7.3, 7.76, 3.53, 4.42, 0.2, {...bw, vidrio: VID, nx: 2, ny: 4});
  caja(3.21, 3.24, 2.99, 3.43, 7.32, 7.74, 'liso', MADERA2);

  // ---------- RIGHT SECTION: single upper window ----------
  ventana('frente', 4.2, 5.6, 3.42, 4.42, ZF, {vidrio: VID, marco: MADERA, grosor: 0.06, saliente: 0.06});
  caja(5.08, 5.13, 3.46, 4.38, ZF - 0.05, ZF, 'liso', MADERA);
  // casement leaf standing open on the right
  caja(5.55, 5.6, 3.44, 4.4, ZF - 0.32, ZF, 'liso', MADERA2);
  caja(4.16, 5.64, 3.36, 3.42, ZF - 0.07, ZF, 'concreto', BLANCO2);
  // small iron fixture under the window
  caja(4.93, 4.97, 2.88, 3.1, ZF - 0.07, ZF, 'metal', NEGRO);
  caja(4.88, 5.02, 3.07, 3.1, ZF - 0.09, ZF, 'metal', NEGRO);
  caja(4.89, 5.01, 2.88, 2.91, ZF - 0.09, ZF, 'metal', NEGRO);

  // ground floor facing the front patio
  ventana('frente', 0.35, 1.95, 0.9, 2.2, ZF, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  caja(2.15, 2.95, 0.08, 2.2, ZF - 0.05, ZF, 'liso', MADERA);
  caja(2.25, 2.85, 1.25, 2.05, ZF - 0.08, ZF - 0.04, 'liso', MADERA2);
  caja(2.25, 2.85, 0.25, 1.1, ZF - 0.08, ZF - 0.04, 'liso', MADERA2);

  // ---------- FRONT PATIO ----------
  caja(0, 3.2, 0, 0.08, 0.1, ZF, 'concreto', 0x9c8f82);
  caja(0, 0.15, 0, 2.5, 0.2, ZF, 'concreto', BLANCO);
  caja(3.05, 3.2, 0, 2.45, 0.2, ZF, 'concreto', BLANCO);
  for (let i = 0; i < 30; i++) {
    const a = 0.3 + i * 0.25;
    caja(3.0, 3.25, 2.45, i % 2 ? 2.51 : 2.54, a, a + 0.25, 'liso', TEJA[(i * 3) % 5]);
  }
  // light lean-to cover below the bay window
  inclinado(0.1, 3.1, 2.42, 5.9, 2.78, ZF, 'liso', 0xb9bab6);
  caja(0.1, 3.1, 2.34, 2.42, 5.88, 5.96, 'liso', MADERA);

  // ---------- STREET WALL WITH ARCHED OPENING ----------
  const A0 = 1.32, A1 = 2.8, YB = 0.72, YS = 1.68, RY = 0.62, YT = 2.6, T = 0.24;
  caja(0, A0, 0, YT, 0, T, 'concreto', BLANCO);
  caja(A1, 3.2, 0, YT, 0, T, 'concreto', BLANCO);
  caja(A0, A1, 0, YB, 0, T, 'concreto', BLANCO);
  const cx = (A0 + A1) / 2, rx = (A1 - A0) / 2, N = 18;
  const arco = x => YS + RY * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) * ((x - cx) / rx)));
  for (let i = 0; i < N; i++) {
    const a = cx - rx * Math.cos(Math.PI * i / N), b = cx - rx * Math.cos(Math.PI * (i + 1) / N);
    const ya = arco(a), yb = arco(b);
    cuad([a, ya, 0], [b, yb, 0], [b, YT, 0], [a, YT, 0], 'concreto', BLANCO);
    cuad([a, ya, T], [b, yb, T], [b, YT, T], [a, YT, T], 'concreto', BLANCO);
    cuad([a, ya, 0], [b, yb, 0], [b, yb, T], [a, ya, T], 'concreto', BLANCO2);
  }
  // sill
  caja(A0 - 0.04, A1 + 0.04, YB - 0.07, YB, -0.05, T, 'concreto', 0xe6e4de);
  // tan sheet behind the grille
  caja(A0, A1, YB, YS, 0.15, 0.18, 'liso', 0x8c8471);
  // iron grille
  for (let i = 0; i <= 8; i++) {
    const x = A0 + 0.02 + i * (A1 - A0 - 0.04) / 8;
    caja(x - 0.012, x + 0.012, YB, Math.max(YS, arco(x)), 0.07, 0.095, 'metal', NEGRO);
  }
  for (const y of [YB + 0.01, YB + 0.2, YS]) caja(A0, A1, y, y + 0.03, 0.065, 0.1, 'metal', NEGRO);
  for (let i = 1; i < 12; i++) {
    const y = YB + i * (YS - YB) / 12;
    pano('frente', A0, A1, y, y + 0.007, 0.14, 'metal', 0x3b3932);
  }
  for (let i = 1; i < 24; i++) {
    const x = A0 + i * (A1 - A0) / 24;
    pano('frente', x, x + 0.007, YB, YS, 0.14, 'metal', 0x3b3932);
  }

  // small barred meter niche on the left
  pano('frente', 0.1, 0.42, 1.12, 1.74, -0.008, 'liso', 0xa9a79f);
  caja(0.2, 0.32, 1.46, 1.64, -0.04, 0, 'liso', 0x2c2c2e);
  for (let i = 0; i < 5; i++) {
    const x = 0.09 + i * 0.08;
    caja(x, x + 0.018, 1.1, 1.76, -0.065, -0.04, 'metal', NEGRO);
  }
  for (const y of [1.1, 1.4, 1.74]) caja(0.09, 0.428, y, y + 0.02, -0.065, 0, 'metal', NEGRO);

  // tiled coping and weathered end pillar
  caja(0, 2.84, YT, 2.68, 0.05, T, 'concreto', BLANCO2);
  tejas(0, 2.84, -0.1, 2.58, 0.17, 2.73, 1, 0.19, 0.055);
  tejas(0, 2.84, 0.36, 2.6, 0.17, 2.73, 1, 0.19, 0.055);
  caja(2.84, 3.2, 0, 2.74, -0.05, 0.32, 'concreto', 0xd3d0c8);
  caja(2.82, 3.22, 2.74, 2.79, -0.07, 0.34, 'concreto', 0x8d857a);
  pano('frente', 2.9, 3.12, 2.45, 2.62, -0.056, 'concreto', 0xb09a80);

  // ---------- REAR SINGLE-STOREY WING ----------
  caja(0, 6.9, 0, 2.6, ZB, 20.6, 'concreto', BLANCO);
  for (const x of [0.01, 6.9])
    cuad([x, 2.55, ZB], [x, 2.55, 20.6], [x, 2.62, 20.6], [x, 3.28, ZB], 'concreto', BLANCO);
  tejas(0, 6.98, 20.75, 2.6, ZB, 3.3, 5, 0.3, 0.06);
  // upper rear windows
  ventana('fondo', 0.8, 2.4, 3.55, 4.5, ZB, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('fondo', 4.3, 5.9, 3.55, 4.5, ZB, {vidrio: VID, marco: MADERA, nx: 2});
  // lower rear openings
  ventana('fondo', 4.0, 6.0, 0.9, 2.1, 20.6, {vidrio: VID, marco: MADERA, nx: 3});
  caja(1.2, 2.1, 0, 2.1, 20.6, 20.65, 'liso', MADERA);
  // small back yard
  caja(0, 3.25, 0, 0.06, 20.6, 22.4, 'concreto', 0x94897d);
  caja(0, 0.15, 0, 2.2, 20.6, 22.4, 'concreto', BLANCO2);
  caja(3.1, 3.25, 0, 2.2, 20.6, 22.4, 'concreto', BLANCO2);
  caja(0, 3.25, 0, 2.2, 22.25, 22.4, 'concreto', BLANCO2);
}
