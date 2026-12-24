export const medidas = { ancho: 100.4, fondo: 96.7, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdedcd5, W2 = 0xe6e4de, B = 0x3f64ae, B2 = 0x35528f, G = 0x5d6066, G2 = 0x4a4d52,
        DK = 0x25282b, GL = 0x46525a, RF = 0x8d8a83, GR = 0x3f9140, FN = 0x2456b0;

  // ---------- helpers ----------
  // vertical strip with sloped top and bottom (x varies)
  function tira(xa, xb, ba, bb, ta, tb, z0, z1, m, c){
    cuad([xa,ba,z0],[xb,bb,z0],[xb,tb,z0],[xa,ta,z0], m, c);
    cuad([xa,ba,z1],[xb,bb,z1],[xb,tb,z1],[xa,ta,z1], m, c);
    cuad([xa,ta,z0],[xb,tb,z0],[xb,tb,z1],[xa,ta,z1], m, c);
    cuad([xa,ba,z0],[xb,bb,z0],[xb,bb,z1],[xa,ba,z1], m, c);
    cuad([xa,ba,z0],[xa,ba,z1],[xa,ta,z1],[xa,ta,z0], m, c);
    cuad([xb,bb,z0],[xb,bb,z1],[xb,tb,z1],[xb,tb,z0], m, c);
  }
  // four-sided prism
  function prisma(p, y0, y1, m, c, ct){
    for (let i = 0; i < 4; i++){
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]], m, c);
    }
    cuad([p[0][0],y1,p[0][1]],[p[1][0],y1,p[1][1]],[p[2][0],y1,p[2][1]],[p[3][0],y1,p[3][1]], m, ct === undefined ? c : ct);
    if (y0 > 0) cuad([p[0][0],y0,p[0][1]],[p[1][0],y0,p[1][1]],[p[2][0],y0,p[2][1]],[p[3][0],y0,p[3][1]], m, c);
  }
  // gable roof with its ridge along z
  function tejado(x0, x1, z0, z1, y, h, c, cw){
    const m = (x0 + x1) / 2;
    cuad([x0,y,z0],[m,y+h,z0],[m,y+h,z1],[x0,y,z1], 'metal', c);
    cuad([x1,y,z0],[m,y+h,z0],[m,y+h,z1],[x1,y,z1], 'metal', c);
    cuad([x0,y,z0],[m,y,z0],[x1,y,z0],[m,y+h,z0], 'concreto', cw);
    cuad([x0,y,z1],[m,y,z1],[x1,y,z1],[m,y+h,z1], 'concreto', cw);
  }

  // =====================================================
  // A. MAIN WAREHOUSE (white, blue trim)
  // =====================================================
  const X0 = 1.4, X1 = 26.3, XC = 13.9, F = 1.9, R = 2.2;
  caja(X0, X1, 0, 6.8, R, 53.2, 'concreto', W);
  tejado(X0, X1, 2.5, 53.2, 6.8, 1.05, RF, W);
  for (let z = 8; z < 50; z += 7){ // skylights
    cuad([4,7.06,z],[11,7.62,z],[11,7.62,z+1.2],[4,7.06,z+1.2], 'liso', 0xc9d0cf);
    cuad([23.7,7.06,z],[16.7,7.62,z],[16.7,7.62,z+1.2],[23.7,7.06,z+1.2], 'liso', 0xc9d0cf);
  }

  const skin = (a, b, y0, y1) => caja(a, b, y0, y1, F, R, 'concreto', W);
  skin(X0, 2.0, 0, 6.2);
  skin(2.0, 5.7, 5.0, 5.25);
  skin(5.7, 6.5, 0, 6.2);
  skin(X0, X1, 6.2, 7.5);
  caja(X0, X1, 6.7, 7.5, R, 2.5, 'concreto', W);
  skin(6.5, 8.05, 3.5, 4.1);
  skin(8.05, X1, 3.5, 4.75);
  [[8.05,9.05],[11.2,11.5],[13.7,14.1],[16.3,17.0],[19.0,19.9],[21.2,22.0],[25.5,26.3]]
    .forEach(c => skin(c[0], c[1], 4.75, 6.2));
  [[11.0,12.2],[15.8,17.1],[20.7,21.8],[25.6,26.3]].forEach(c => skin(c[0], c[1], 0, 3.5));

  // gently sloping parapet and blue coping
  tira(X0, XC, 7.5, 7.5, 7.55, 8.0, F, 2.5, 'concreto', W);
  tira(XC, X1, 7.5, 7.5, 8.0, 7.55, F, 2.5, 'concreto', W);
  tira(X0, XC, 7.5, 7.95, 7.9, 8.35, 1.8, 2.6, 'concreto', B);
  tira(XC, X1, 7.95, 7.5, 8.35, 7.9, 1.8, 2.6, 'concreto', B);
  // blue edge strips
  caja(X0, 1.66, 0, 7.55, 1.84, F, 'liso', B);
  caja(26.04, X1, 0, 7.55, 1.84, F, 'liso', B);

  // split crest with circular opening and stepped base
  const ds = [0.1,0.2,0.3,0.37,0.42,0.52,0.78,1.05,1.3,1.55,1.75,1.95,2.12];
  const top = d => 8.3 + 1.25 * Math.sqrt(Math.max(0, 1 - (d / 2.15) * (d / 2.15)));
  const cy = 8.85, cr = 0.42;
  for (const s of [-1, 1]){
    for (let i = 0; i < ds.length - 1; i++){
      const a = ds[i], b = ds[i + 1], m = (a + b) / 2;
      const base = m < 0.52 ? 6.3 : m < 1.05 ? 7.0 : m < 1.55 ? 7.65 : 7.95;
      const xa = XC + s * a, xb = XC + s * b;
      if (m < cr){
        const ha = Math.sqrt(Math.max(0, cr*cr - a*a)), hb = Math.sqrt(Math.max(0, cr*cr - b*b));
        tira(xa, xb, base, base, cy - ha, cy - hb, 1.6, 2.1, 'concreto', B);
        tira(xa, xb, cy + ha, cy + hb, top(a), top(b), 1.6, 2.1, 'concreto', B);
      } else {
        tira(xa, xb, base, base, top(a), top(b), 1.6, 2.1, 'concreto', B);
      }
    }
  }
  caja(XC - 0.08, XC + 0.08, 3.85, 8.3, 1.76, F, 'liso', 0xc4c3be); // downpipe
  caja(XC - 0.14, XC + 0.14, 6.0, 6.25, 1.7, F, 'liso', 0xa9a8a2);

  // continuous blue canopy
  caja(5.3, 26.45, 3.5, 3.85, 0.95, F, 'concreto', B);
  caja(5.3, 26.45, 3.85, 3.89, 0.92, F, 'concreto', 0x55606f);
  pano('frente', 5.3, 26.45, 3.68, 3.85, 0.94, 'concreto', B2);

  // big gate
  caja(2.0, 5.7, 0, 5.0, 2.1, R, 'metal', G);
  for (let i = 0; i <= 24; i++){
    const x = 2.04 + i * 0.15;
    caja(x, x + 0.04, 0.05, 4.95, 2.07, 2.1, 'metal', 0x6c6f75);
  }
  caja(2.0, 5.7, 2.5, 2.6, 2.05, 2.1, 'metal', G2);
  caja(3.83, 3.88, 0, 5.0, 2.04, 2.1, 'metal', DK);
  caja(4.72, 4.76, 0, 2.5, 2.05, 2.1, 'metal', G2);
  caja(5.5, 5.54, 0, 2.5, 2.05, 2.1, 'metal', G2);
  aviso('frente', 3.8, 4.12, 3.35, 3.7, 2.03, 'NO PARQUEAR', {fondo: 0xe6dfd2, tinta: 0xb3261e});

  // lattice above the gate
  pano('frente', 2.0, 5.7, 5.25, 6.2, 2.18, 'vidrio', DK);
  for (let i = 0; i < 16; i++){
    const a = 2.0 + i * 0.2;
    cuad([a,5.25,2.12],[a+0.025,5.25,2.12],[a+0.525,6.2,2.12],[a+0.5,6.2,2.12], 'metal', 0x9aa3b0);
    cuad([a+0.5,5.25,2.11],[a+0.525,5.25,2.11],[a+0.025,6.2,2.11],[a,6.2,2.11], 'metal', 0x9aa3b0);
  }
  caja(2.0, 5.7, 5.25, 5.31, 2.05, R, 'metal', B);
  caja(2.0, 5.7, 6.14, 6.2, 2.05, R, 'metal', B);
  caja(2.0, 2.06, 5.25, 6.2, 2.05, R, 'metal', B);

  // blue louvres
  pano('frente', 6.5, 8.05, 4.1, 6.2, 2.18, 'metal', 0x27427a);
  for (let i = 0; i < 20; i++){
    const y = 4.16 + i * 0.1;
    inclinado(6.55, 8.0, y, 2.02, y + 0.08, 2.16, 'metal', 0x4a74c4);
  }
  [[6.5,6.57],[7.25,7.32],[7.98,8.05]].forEach(c => caja(c[0], c[1], 4.1, 6.2, 1.98, R, 'metal', B));
  caja(6.5, 8.05, 4.1, 4.16, 1.98, R, 'metal', B);
  caja(6.5, 8.05, 6.14, 6.2, 1.98, R, 'metal', B);

  // upper windows
  const hoja = (a, b, y0, y1) => { // open awning sash
    cuad([a,y1,2.12],[b,y1,2.12],[b,y0,1.84],[a,y0,1.84], 'vidrio', 0x8b9aa2);
    caja(a, b, y0 - 0.02, y0 + 0.03, 1.82, 1.87, 'metal', B);
    cuad([a,y1,2.11],[a+0.05,y1,2.11],[a+0.05,y0,1.83],[a,y0,1.83], 'metal', B);
    cuad([b-0.05,y1,2.11],[b,y1,2.11],[b,y0,1.83],[b-0.05,y0,1.83], 'metal', B);
    caja(a, a + 0.03, y0, y0 + 0.03, 1.85, R, 'metal', B);
  };
  const vent = (a, b, nx, abiertas) => {
    ventana('frente', a, b, 4.75, 6.2, 2.17, {vidrio: GL, marco: B, grosor: 0.07, saliente: 0.08, nx: nx, ny: 1});
    caja(a, b, 5.68, 5.74, 2.08, R, 'metal', B);
    caja(a - 0.04, b + 0.04, 4.69, 4.76, 1.85, R, 'liso', B);
    // security bars behind the frame line
    const n = Math.round((b - a) / 0.24);
    for (let i = 1; i < n; i++){
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.01, x + 0.01, 4.8, 6.15, 2.13, 'metal', 0xb9bdbd);
    }
    const w = (b - a) / nx;
    abiertas.forEach(i => {
      const u = a + w * i + 0.05, v = a + w * (i + 1) - 0.05;
      caja(u, v, 5.2, 5.25, 2.08, R, 'metal', B);
      hoja(u, v, 5.28, 5.66);
      hoja(u, v, 4.84, 5.2);
    });
  };
  vent(9.05, 11.2, 3, []);
  caja(9.8, 10.45, 5.2, 5.25, 2.08, R, 'metal', B);
  vent(11.5, 13.7, 3, [1]);
  vent(14.1, 16.3, 3, [1]);
  vent(17.0, 19.0, 3, [1]);
  vent(19.9, 21.2, 2, [1]);
  vent(22.0, 25.5, 5, [1, 3]);

  // small beam holes under the windows
  [8.8,12.2,12.9,14.6,15.2,15.8].forEach(x => pano('frente', x, x + 0.09, 4.25, 4.35, 1.89, 'liso', 0x5c5a55));

  // ground-floor transoms
  const dintel = (a, b, n) => ventana('frente', a, b, 2.95, 3.5, 2.17, {vidrio: 0x2b3034, marco: 0x4a4c4c, grosor: 0.05, saliente: 0.04, nx: n, ny: 1});
  dintel(6.5, 11.0, 3); dintel(12.2, 15.8, 3); dintel(17.1, 20.7, 3); dintel(21.8, 25.6, 1);
  for (let i = 1; i < 24; i++){
    const x = 21.8 + i * 3.8 / 24;
    pano('frente', x - 0.012, x + 0.012, 2.95, 3.5, 2.1, 'metal', 0xa9a69c);
  }
  caja(21.8, 25.6, 3.2, 3.23, 2.09, R, 'metal', 0xa9a69c);
  aviso('frente', 13.2, 14.7, 3.0, 3.46, 2.08, 'ARRENDAMOS', {fondo: 0x20242c, tinta: 0x5a7fd0});

  const persiana = (a, b, h) => {
    caja(a, b, 0, h, 2.14, R, 'metal', G);
    for (let y = 0.1; y < h - 0.05; y += 0.13) pano('frente', a, b, y, y + 0.035, 2.13, 'metal', 0x3e4045);
  };
  const puerta = (a, b, h, n) => {
    caja(a, b, 0, h, 2.13, R, 'metal', G);
    for (let i = 1; i < n; i++){
      const x = a + (b - a) * i / n;
      caja(x - 0.012, x + 0.012, 0.05, h - 0.05, 2.11, 2.13, 'metal', G2);
    }
  };
  const marco = (a, b, h) => {
    caja(a - 0.07, a, 0, h + 0.07, 2.08, R, 'metal', B);
    caja(b, b + 0.07, 0, h + 0.07, 2.08, R, 'metal', B);
    caja(a, b, h, h + 0.07, 2.08, R, 'metal', B);
  };
  // bay 13-61
  ventana('frente', 6.55, 7.2, 1.25, 1.98, 2.17, {vidrio: 0x24433f, marco: B, grosor: 0.07});
  pano('frente', 7.75, 8.6, 0, 2.28, 2.15, 'vidrio', 0x1c1f22);
  marco(7.75, 8.6, 2.28);
  puerta(9.0, 10.65, 2.28, 2); marco(9.0, 10.65, 2.28);
  pano('frente', 9.3, 9.62, 1.62, 1.95, 2.1, 'vidrio', 0x9db3a8);
  aviso('frente', 10.3, 10.58, 2.0, 2.22, 2.09, '5', {fondo: 0xe0c53a, tinta: 0x222222});
  aviso('frente', 9.62, 9.94, 2.72, 2.88, 2.15, '13-61', {fondo: 0x2f7a45, tinta: 0xffffff});
  // bay 13-63
  persiana(12.25, 14.1, 2.35); puerta(14.2, 15.72, 2.4, 8);
  caja(14.1, 14.2, 0, 2.4, 2.07, R, 'metal', B);
  caja(15.72, 15.8, 0, 2.4, 2.07, R, 'metal', B);
  caja(14.1, 15.8, 0, 0.18, 1.6, R, 'concreto', 0x9b978e);
  aviso('frente', 14.4, 14.72, 2.72, 2.88, 2.15, '13-63', {fondo: 0x2f7a45, tinta: 0xffffff});
  // bay 13-65
  persiana(17.15, 19.0, 2.4);
  pano('frente', 17.2, 18.95, 0.1, 2.0, 2.12, 'metal', 0x74777a);
  caja(19.0, 19.1, 0, 2.45, 2.05, R, 'metal', B);
  ventana('frente', 19.1, 20.65, 0.05, 2.15, 2.17, {vidrio: 0xb9bcb8, marco: 0xe8e8e4, grosor: 0.06, nx: 2, ny: 1});
  caja(19.1, 20.65, 2.15, 2.42, 2.1, R, 'metal', G2);
  aviso('frente', 18.85, 19.17, 2.72, 2.88, 2.15, '13-65', {fondo: 0x2f7a45, tinta: 0xffffff});
  // bay 13-67
  persiana(21.85, 23.62, 2.3); persiana(23.7, 25.55, 2.3);
  caja(21.8, 25.6, 2.3, 2.46, 2.05, R, 'metal', B);
  caja(23.6, 23.7, 0, 2.3, 2.05, R, 'metal', B);
  caja(21.8, 21.87, 0, 2.3, 2.05, R, 'metal', B);
  aviso('frente', 21.2, 21.55, 2.85, 3.02, 1.88, '13-67', {fondo: 0x2f7a45, tinta: 0xffffff});
  // details on the piers
  caja(20.95, 21.45, 0.35, 0.95, 1.86, F, 'metal', 0xc9c5b8);
  for (let i = 0; i < 5; i++) pano('frente', 21.0, 21.4, 0.55 + i * 0.07, 0.58 + i * 0.07, 1.85, 'liso', 0x55534e);
  aviso('frente', 5.85, 6.1, 3.0, 3.22, 1.88, '5', {fondo: 0xe0c53a, tinta: 0x222222});
  aviso('frente', 5.85, 6.1, 2.78, 2.88, 1.88, '13-59', {fondo: 0x333333, tinta: 0xffffff});
  caja(11.0, 11.18, 1.5, 1.75, 1.86, F, 'metal', 0x8b8b88);
  // rear of the warehouse
  rejilla(3, 25, 4.4, 5.8, 5, 1, (a, b, c, d) => ventana('fondo', a, b, c, d, 53.2, {vidrio: GL, marco: B, nx: 3, ny: 2}), {margenX: 0.7, margenY: 0.05});
  pano('fondo', 11.5, 16, 0, 3.8, 53.22, 'metal', G);

  // =====================================================
  // B. OBLIQUE WHITE BUILDING WITH OVERHANG
  // =====================================================
  const L = 7.03, ux = 0.967, uz = -0.256, nx = -0.256, nz = -0.967;
  const Q = (t, o) => [26.3 + ux * t + nx * o, 1.82 + uz * t + nz * o];
  const obl = (t0, t1, y0, y1, o0, o1, m, c) => prisma([Q(t0,o1), Q(t1,o1), Q(t1,o0), Q(t0,o0)], y0, y1, m, c);
  prisma([[26.3,1.85],[33.1,0.05],[33.1,24.7],[26.3,24.7]], 0, 6.4, 'concreto', W2, RF);
  obl(0.2, 6.98, 2.7, 4.45, -0.05, 0.6, 'concreto', W2);      // projecting blank band
  obl(0.2, 4.7, 4.45, 6.5, -0.05, 0.3, 'concreto', W2);
  obl(4.7, 6.98, 4.45, 7.1, -0.3, 0.42, 'concreto', W2);
  obl(0.15, 4.75, 6.5, 6.62, -0.1, 0.42, 'concreto', 0x8c8880);
  obl(4.65, 6.98, 7.1, 7.2, -0.35, 0.5, 'concreto', 0x8c8880);
  obl(0.5, 4.4, 4.55, 5.75, 0.25, 0.33, 'metal', 0xd2d1cb);   // window frame
  obl(0.56, 0.92, 4.61, 5.69, 0.3, 0.35, 'vidrio', 0x33373a);
  obl(1.0, 2.6, 4.61, 5.69, 0.3, 0.35, 'vidrio', 0x33373a);
  obl(2.66, 4.34, 4.61, 5.69, 0.3, 0.35, 'vidrio', 0x33373a);
  obl(5.5, 6.2, 4.7, 5.7, 0.38, 0.45, 'vidrio', 0x33373a);
  obl(0.4, 3.6, 6.05, 6.25, 0.28, 0.33, 'liso', 0x5f8fbd);    // blue stripe
  obl(1.0, 5.3, 0, 2.55, -0.05, 0.05, 'metal', 0xc9c7be);     // garage door
  obl(1.15, 5.15, 0, 2.2, 0.02, 0.08, 'metal', 0xdddbd3);
  for (let i = 1; i < 8; i++) obl(1.15, 5.15, i * 0.27, i * 0.27 + 0.025, 0.07, 0.1, 'metal', 0x9d9b94);
  obl(0.1, 0.4, 0, 2.7, -0.05, 0.05, 'liso', B);
  obl(5.7, 6.8, 1.1, 2.2, -0.05, 0.05, 'vidrio', 0x33373a);

  // =====================================================
  // C. SET-BACK WHITE WING, BLUE FENCE AND GUARD BOOTH
  // =====================================================
  prisma([[33.1,4],[60.1,4],[58.05,24.7],[33.1,24.7]], 0, 5.8, 'concreto', W2, RF);
  caja(33.1, 60.1, 5.8, 6.1, 4, 4.3, 'concreto', W2);
  caja(33.1, 60.1, 6.1, 6.18, 3.9, 4.35, 'concreto', 0x9a978f);
  caja(33.1, 60.1, 2.9, 3.1, 3.7, 4, 'concreto', W2);
  rejilla(33.6, 59.8, 3.7, 5.1, 7, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 4, {vidrio: 0x3b444a, marco: 0xd0d0cb, nx: 3, ny: 1}), {margenX: 0.25, margenY: 0});
  rejilla(33.6, 54.5, 0.9, 2.5, 6, 1, (a, b, c, d, i) => {
    if (i === 3){
      pano('frente', a, b, 0.05, 2.5, 3.97, 'vidrio', 0x30383c);
      caja(a - 0.08, b + 0.08, 2.5, 2.62, 3.85, 4, 'metal', GR);
    } else ventana('frente', a, b, c, d, 4, {vidrio: 0x3b444a, marco: 0xd0d0cb, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0});
  // courtyard-side windows on the oblique wall
  for (let i = 0; i < 5; i++){
    const z0 = 6 + i * 3.6, z1 = z0 + 2, xx = z => 60.1 - (z - 4) * 2.05 / 20.7 + 0.02;
    cuad([xx(z0),3.7,z0],[xx(z1),3.7,z1],[xx(z1),4.9,z1],[xx(z0),4.9,z0], 'vidrio', 0x3b444a);
  }
  caja(33.1, 60.1, 0, 0.06, 0.75, 4, 'concreto', 0xa7a399);   // forecourt slab
  caja(33.1, 55.1, 0, 0.45, 0.75, 0.95, 'concreto', 0xd2cfc6);
  for (let i = 0; i <= 72; i++){
    const x = 33.2 + i * 0.3;
    caja(x, x + 0.05, 0.45, 2.3, 0.82, 0.87, 'metal', FN);
  }
  for (let i = 0; i <= 7; i++){
    const x = 33.15 + i * 3.08;
    caja(x, x + 0.12, 0.3, 2.4, 0.78, 0.9, 'metal', FN);
  }
  caja(33.1, 55.1, 0.75, 0.82, 0.8, 0.88, 'metal', FN);
  caja(33.1, 55.1, 1.85, 1.92, 0.8, 0.88, 'metal', FN);
  // booth
  caja(55.1, 59.9, 0, 2.5, 1.1, 4, 'concreto', W2);
  caja(54.8, 60.1, 2.5, 3.25, 0.75, 4, 'concreto', W2);
  caja(54.75, 60.12, 3.25, 3.31, 0.72, 4, 'concreto', 0x8c8880);
  ventana('frente', 55.4, 59.7, 0.75, 2.45, 1.1, {vidrio: 0x4a4038, marco: 0xe2e0da, nx: 3, ny: 1});
  ventana('der', 1.4, 3.7, 0.75, 2.45, 59.9, {vidrio: 0x4a4038, marco: 0xe2e0da, nx: 2, ny: 1});
  aviso('frente', 59.45, 59.9, 2.75, 2.95, 0.73, '13-75', {fondo: 0x1f3a2c, tinta: 0xffffff});

  // =====================================================
  // D. REAR WINGS AROUND THE COURTYARD
  // =====================================================
  caja(26.3, 80.5, 0, 6.2, 24.7, 53.2, 'concreto', W2);
  caja(58.1, 80.5, 6.2, 6.5, 24.7, 25, 'concreto', W2);
  tejado(26.3, 53.4, 25, 53.2, 6.2, 1.3, RF, W2);
  tejado(53.4, 80.5, 25, 53.2, 6.2, 1.3, RF, W2);
  aviso('frente', 66.2, 73.2, 4.75, 5.75, 24.66, 'Health & Life Ips', {fondo: 0xe6e4de, tinta: 0x3f9140});
  // figure logo
  cuad([64.9,4.7,24.65],[65.2,4.7,24.65],[65.65,5.7,24.65],[65.2,5.5,24.65], 'liso', 0x2f79b5);
  cuad([64.8,4.75,24.65],[65.0,4.75,24.65],[64.95,5.4,24.65],[64.5,5.7,24.65], 'liso', 0x6fae3c);
  caja(65.0, 65.25, 5.65, 5.9, 24.63, 24.7, 'liso', 0x24508c);
  rejilla(59, 80, 1.0, 2.6, 6, 1, (a, b, c, d, i) => {
    if (i === 2){
      ventana('frente', a, b, 0.05, 2.7, 24.7, {vidrio: 0x3b444a, marco: 0xd8d8d4, nx: 2, ny: 1});
      caja(a - 0.3, b + 0.3, 2.85, 3.05, 24.5, 24.7, 'metal', GR);
    } else ventana('frente', a, b, c, d, 24.7, {vidrio: 0x3b444a, marco: 0xd8d8d4, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0});

  // rear block
  caja(48.4, 99.9, 0, 6.6, 53.2, 96.5, 'concreto', W);
  prisma([[48.4,53.8],[47.4,62],[36.9,96.5],[48.4,96.5]], 0, 6.2, 'concreto', W, RF);
  for (let i = 0; i < 3; i++){
    const a = 48.4 + i * 51.5 / 3;
    tejado(a, a + 51.5 / 3, 53.2, 96.5, 6.6, 1.2, RF, W);
  }
  rejilla(49, 99.5, 4.2, 5.4, 10, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 96.5, {vidrio: GL, marco: 0xb9bab6, nx: 3, ny: 1}), {margenX: 0.8, margenY: 0});
  for (let i = 0; i < 3; i++) pano('fondo', 55 + i * 17, 59.5 + i * 17, 0, 3.6, 96.52, 'metal', G);

  // =====================================================
  // E. RIGHT-HAND WAREHOUSE, TOWER AND BLUE SIGN WALL
  // =====================================================
  caja(80.5, 99.85, 0, 5.7, 4.3, 53.2, 'concreto', W2);
  tejado(80.5, 99.85, 9.8, 53.2, 5.7, 1.5, 0x8a8174, W2);
  for (let i = 0; i < 9; i++){
    const z = 12.5 + i * 4.5;
    caja(90.08, 90.28, 7.1, 7.55, z, z + 0.2, 'metal', 0x6d6a65);
    caja(89.93, 90.43, 7.55, 7.62, z - 0.15, z + 0.35, 'metal', 0x55534f);
    cuad([82,5.96,z],[87.5,6.81,z],[87.5,6.81,z+1],[82,5.96,z+1], 'liso', 0xc3c6c0);
  }
  for (let i = 0; i < 4; i++) caja(80.42, 80.5, 0, 5.5, 5 + i * 4.8, 5.4 + i * 4.8, 'concreto', W2);
  caja(80.41, 80.5, 5.5, 5.68, 4.3, 21.4, 'metal', 0x4a4a48);
  for (let i = 0; i < 3; i++)
    pano('izq', 6.2 + i * 4.8, 9.2 + i * 4.8, 3.6, 4.6, 80.48, 'vidrio', 0x3b444a);
  // tower
  caja(80.5, 87.0, 0, 8.4, 4.0, 9.8, 'concreto', 0xc3c0b8);
  caja(80.45, 87.05, 8.4, 8.47, 3.95, 9.85, 'concreto', 0x9d9a92);
  caja(80.7, 87.3, 6.9, 7.35, 3.6, 4.0, 'liso', GR);
  // blue sign wall
  caja(87.0, 99.85, 0, 7.1, 4.0, 4.3, 'liso', 0x2f5fa8);
  aviso('frente', 88.4, 96.6, 4.6, 6.0, 3.97, 'Health&LifeIPS', {fondo: 0x2f5fa8, tinta: 0xffffff});
  cuad([87.4,4.7,3.95],[87.65,4.7,3.95],[88.1,5.9,3.95],[87.7,5.7,3.95], 'liso', 0xe8eef2);
  // low street volume
  caja(80.5, 99.85, 0, 3.5, 0.7, 4.0, 'concreto', 0xd9d6cd);
  caja(80.45, 99.88, 3.5, 3.6, 0.62, 4.0, 'concreto', 0xa39c8b);
  for (let i = 0; i <= 5; i++) caja(80.5 + i * 3.8, 80.85 + i * 3.8, 0, 3.5, 0.62, 0.7, 'concreto', W2);
  for (let i = 0; i < 5; i++){
    const a = 81.4 + i * 3.8;
    if (i === 2) caja(a, a + 2.4, 0, 2.6, 0.64, 0.7, 'metal', FN);
    else ventana('frente', a, a + 2.4, 1.3, 2.6, 0.7, {vidrio: 0x3b444a, marco: 0xd8d8d4, nx: 3, ny: 1});
  }
  // blank right party wall with pilasters
  for (let i = 0; i < 12; i++) caja(99.85, 99.95, 0, 5.6, 7 + i * 7.6, 7.4 + i * 7.6, 'concreto', 0xcfccc4);
}
