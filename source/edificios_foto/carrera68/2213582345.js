export const medidas = { ancho: 36, fondo: 32.5, alto: 22 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa7a49b, CON2 = 0x8b8982, GL = 0x6f8791, GL2 = 0x5d7682, GLD = 0x3e4d55;
  const MET = 0x8f9a9d, AZUL = 0x27408f, ROJO = 0xb8373a, BLANCO = 0xe4e4e0, OSC = 0x2b2d31;
  const NAR = 0xe0562b, NAVY = 0x1d2c50, LOGO = 0x2a4fa0, BL = 0xf4f4f2;
  const Y1 = 3.9, YT = 15.8, YR = 19.2;
  const pisos = [[3.9, 7.8], [7.8, 11.8], [11.8, 15.8]];

  // ---------- Main volumes ----------
  caja(0.8, 30, 0, 18.9, 10.6, 32.5, 'concreto', CON);          // rear block
  caja(0.8, 28.7, 0, YT, 3.8, 10.6, 'concreto', CON2);          // front block
  caja(0.8, 3.8, 0, YR, 1.1, 3.8, 'vidrio', GL2);               // glazed corner
  caja(0.8, 3.8, YT, YR, 3.8, 10.6, 'vidrio', GL2);
  caja(3.8, 13, YT, YR, 2.8, 10.6, 'liso', 0x39435c);           // set-back top storey
  caja(13, 20, YT, YR, 4.0, 10.6, 'liso', 0x39435c);
  caja(20, 28.7, YT, YR, 5.5, 10.6, 'liso', 0x39435c);
  caja(3.8, 13, Y1 + 0.45, YT, 0.12, 3.8, 'vidrio', GL);        // projecting glass box
  caja(3.8, 13, Y1, Y1 + 0.45, 0, 3.8, 'concreto', CON);
  caja(3.8, 11.3, 0, Y1, 1.6, 3.8, 'concreto', CON2);           // recessed entrance
  caja(11.3, 13, 0, Y1, 1.0, 3.8, 'concreto', 0x99958c);

  // ---------- Glazed corner: front and left faces ----------
  const nivC = [[0.4, 3.9], [3.9, 7.8], [7.8, 11.8], [11.8, 15.8], [15.8, 19.2]];
  nivC.forEach(([a, b], i) => {
    ventana('frente', 0.8, 3.8, a, b, 1.1, {vidrio: i % 2 ? GL : GL2, marco: MET, nx: 2, ny: 4});
    ventana('izq', 1.1, 10.5, a, b, 0.8, {vidrio: i % 2 ? GL : GL2, marco: MET, nx: 5, ny: 4});
  });
  pano('frente', 0.8, 3.8, 0, 0.4, 1.06, 'liso', OSC);
  pano('izq', 1.1, 10.5, 0, 0.4, 0.76, 'liso', OSC);
  caja(0.85, 3.75, 0.5, 3.6, 0.98, 1.1, 'liso', NAR);
  aviso('frente', 0.95, 3.65, 1.7, 3.4, 0.95, 'HOME SENTRY', {fondo: 0xe8792c, tinta: 0xffe45a});
  pano('frente', 1.1, 3.5, 0.75, 1.5, 0.95, 'liso', 0x6b2d7a);
  caja(0.68, 0.8, 0.5, 3.6, 1.2, 4.4, 'liso', 0x23242a);
  aviso('izq', 1.4, 4.2, 2.6, 3.4, 0.65, 'Decor Art', {fondo: 0x23242a, tinta: 0xffffff});
  pano('izq', 1.4, 2.7, 0.8, 2.4, 0.65, 'liso', 0xb9bcc0);
  pano('izq', 2.9, 4.2, 0.8, 2.4, 0.65, 'liso', 0x74818c);

  // ---------- Projecting glass box ----------
  pisos.forEach(([a, b], i) => {
    const y0 = i ? a : a + 0.45;
    ventana('frente', 3.8, 13, y0, b, 0.12, {vidrio: i % 2 ? GL2 : GL, marco: MET, nx: 5, ny: 2, saliente: 0.05});
    ventana('der', 0.12, 1.0, y0, b, 13, {vidrio: GL, marco: MET, ny: 2});
    ventana('izq', 0.12, 1.1, y0, b, 3.8, {vidrio: GL, marco: MET, ny: 2});
    pano('frente', 3.87, 12.93, y0 + 0.07, y0 + 0.75, 0.05, 'liso', 0x8c979a);
  });
  // second-floor posters
  [[4.0, 5.5], [6.3, 7.7], [9.7, 11.3]].forEach(([a, b]) => {
    pano('frente', a, b, 5.15, 7.0, 0.04, 'liso', 0xd3bd45);
    pano('frente', a + 0.1, b - 0.1, 5.5, 6.05, 0.02, 'liso', 0xa83436);
    aviso('frente', a + 0.08, b - 0.08, 6.4, 6.85, 0.01, 'LIQUIDACIÓN', {fondo: 0xd3bd45, tinta: 0xb02a34});
    aviso('frente', a + 0.08, b - 0.08, 5.2, 5.5, 0.01, '$130 MILLONES', {fondo: 0xa83436, tinta: 0xffffff});
  });
  aviso('frente', 4.0, 11.3, 7.05, 7.65, 0.03, 'LIQUIDACIÓN de LOCURA', {fondo: 0xd58a35, tinta: 0x9c2430});
  // terrace on top of the box
  caja(3.8, 13, YT - 0.05, YT + 0.12, 0, 2.8, 'concreto', CON);
  baranda('frente', 3.8, 13, YT + 0.12, 0.1, {alto: 1.05, color: MET, vidrio: 0x9db0b6});
  baranda('der', 0.1, 1.0, YT + 0.12, 12.95, {alto: 1.05, color: MET, vidrio: 0x9db0b6});
  ventana('frente', 4.0, 12.9, 16.1, 18.9, 2.8, {vidrio: GLD, marco: MET, nx: 6});
  ventana('frente', 13.2, 19.9, 16.1, 18.9, 4.0, {vidrio: GLD, marco: MET, nx: 4});
  ventana('frente', 20.2, 28.5, 16.1, 18.9, 5.5, {vidrio: GLD, marco: MET, nx: 5});

  // ---------- Entrance below the box ----------
  ventana('frente', 3.8, 6.6, 0.1, 2.95, 1.6, {vidrio: GLD, marco: MET, nx: 2});
  ventana('frente', 6.6, 11.3, 0.1, 2.9, 1.6, {vidrio: GLD, marco: MET, nx: 3});
  ventana('frente', 6.6, 11.3, 2.9, Y1, 1.6, {vidrio: GL2, marco: MET, nx: 3});
  caja(3.9, 6.5, 3.0, 3.8, 1.42, 1.6, 'liso', NAR);
  aviso('frente', 3.95, 6.45, 3.05, 3.75, 1.39, 'Entrada', {fondo: NAR, tinta: 0xffffff});
  aviso('frente', 6.75, 9.7, 3.35, 3.75, 1.5, 'AV. CRA. 68 Nº 64-50', {fondo: 0x4b5a60, tinta: 0xe6e6e2});
  for (let i = 0; i < 46; i++) {
    const x = 6.7 + i * 0.098;
    pano('frente', x, x + (i % 3 ? 0.05 : 0.075), 1.15, 1.5, 1.52, 'liso', 0xc3c8c8);
  }
  caja(3.8, 11.3, 0, 0.1, 1.5, 1.6, 'metal', 0xb9bab8);
  [5.2, 8.0, 10.6].forEach(x => caja(x, x + 0.22, Y1 - 0.03, Y1, 0.7, 0.92, 'liso', 0xffe9a8));

  // ---------- Oblique curtain wall ----------
  const LARGO = 15.95;
  const ob = (u, y, o) => [13 + 0.9845 * u + 0.1756 * o, y, 1 + 0.1756 * u - 0.9845 * o];
  const obq = (u0, u1, y0, y1, o, m, c) => cuad(ob(u0, y0, o), ob(u1, y0, o), ob(u1, y1, o), ob(u0, y1, o), m, c);
  [[0, 3.9], [3.9, 7.8], [7.8, 11.8], [11.8, YT]].forEach(([a, b], i) =>
    obq(0, LARGO, a, b, 0, 'vidrio', i % 2 ? GL : GL2));
  // products and red signs behind the shopfront
  obq(0.15, 4.2, 3.15, 4.7, 0.02, 'liso', 0x6e3135);
  obq(0.15, 5.4, 2.55, 2.9, 0.02, 'liso', 0x9b2c33);
  obq(8.2, 9.6, 0.75, 2.2, 0.02, 'liso', 0x8d7c62);
  obq(10.1, 10.8, 0.75, 2.6, 0.02, 'liso', 0xb9bab6);
  // slabs
  [3.9, 7.8, 11.8].forEach(y => obq(0, LARGO, y - 0.16, y + 0.16, 0.03, 'liso', 0x707c81));
  // verticals and horizontals
  for (let i = 0; i <= 10; i++) {
    const u = 0.04 + i * (LARGO - 0.08) / 10;
    obq(u - 0.04, u + 0.04, 0.7, YT, 0.07, 'metal', MET);
  }
  for (let j = 1; j < 12; j++) {
    const y = 0.7 + j * 1.27;
    obq(0, LARGO, y - 0.02, y + 0.02, 0.06, 'metal', 0x7d898d);
  }
  // base and sill
  obq(0, LARGO, 0, 0.5, 0.14, 'liso', OSC);
  obq(0, LARGO, 0.5, 0.75, 0.25, 'concreto', CON);
  cuad(ob(0, 0.75, 0), ob(LARGO, 0.75, 0), ob(LARGO, 0.75, 0.25), ob(0, 0.75, 0.25), 'concreto', CON);
  cuad(ob(0, 0.5, 0), ob(LARGO, 0.5, 0), ob(LARGO, 0.5, 0.25), ob(0, 0.5, 0.25), 'concreto', CON2);
  // upper terrace
  obq(0, LARGO, YT - 0.35, YT + 0.12, 0.1, 'concreto', CON);
  cuad(ob(0, YT + 0.12, 0.1), ob(LARGO, YT + 0.12, 0.1), [28.7, YT + 0.12, 5.5], [13, YT + 0.12, 5.5], 'concreto', CON);
  obq(0, LARGO, YT + 0.12, YT + 1.15, 0.04, 'vidrio', 0x9db0b6);
  obq(0, LARGO, YT + 1.12, YT + 1.2, 0.06, 'metal', MET);
  for (let i = 0; i <= 10; i++) {
    const u = 0.03 + i * (LARGO - 0.06) / 10;
    obq(u - 0.03, u + 0.03, YT, YT + 1.15, 0.07, 'metal', MET);
  }
  baranda('der', 3.8, 10.5, YT, 28.65, {alto: 1.15, color: MET, vidrio: 0x9db0b6});

  // ---------- HOME SENTRY logo ----------
  const F = {
    H: [[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],
    O: [[0,0,0,1],[1,0,1,1],[0,0,1,0],[0,1,1,1]],
    M: [[0,0,0,1],[0,1,.5,.35],[.5,.35,1,1],[1,0,1,1]],
    E: [[0,0,0,1],[0,0,1,0],[0,.5,.8,.5],[0,1,1,1]],
    S: [[0,0,1,0],[1,0,1,.5],[0,.5,1,.5],[0,.5,0,1],[0,1,1,1]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    T: [[.5,0,.5,1],[0,1,1,1]],
    R: [[0,0,0,1],[0,1,1,1],[1,1,1,.5],[0,.5,1,.5],[.45,.5,1,0]],
    Y: [[.5,0,.5,.5],[.5,.5,0,1],[.5,.5,1,1]]
  };
  const logo = (W, H, m) => {
    const q = (pts, o, c) => cuad(...pts.map(([u, v]) => m(u * W, v * H, o)), 'liso', c);
    const letra = (ch, x, y, w, h, t, c) => F[ch].forEach(s => {
      const ax = x + s[0] * w, ay = y + s[1] * h, bx = x + s[2] * w, by = y + s[3] * h;
      const L = Math.hypot(bx - ax, by - ay), dx = (bx - ax) / L * t / 2, dy = (by - ay) / L * t / 2;
      cuad(m(ax - dx - dy, ay - dy + dx, 0.12), m(bx + dx - dy, by + dy + dx, 0.12),
           m(bx + dx + dy, by + dy - dx, 0.12), m(ax - dx + dy, ay - dy - dx, 0.12), 'liso', c);
    });
    // white board with chamfered corners and dark edge
    q([[0, .02], [1, .02], [1, .98], [0, .98]], -0.03, NAVY);
    q([[.01, .025], [.99, .025], [.99, .975], [.01, .975]], 0, BL);
    q([[.04, 0], [.96, 0], [1, .02], [0, .02]], 0, BL);
    q([[0, .98], [1, .98], [.96, 1], [.04, 1]], 0, BL);
    // emblem
    q([[.06, .25], [.06, .83], [.27, .83], [.62, .25]], 0.04, LOGO);
    q([[.33, .83], [.80, .83], [.94, .74], [.55, .58]], 0.04, NAR);
    q([[.41, .70], [.94, .74], [.94, .60], [.52, .56]], 0.04, NAR);
    q([[.50, .60], [.64, .60], [.70, .42], [.60, .40]], 0.04, NAR);
    q([[.60, .42], [.70, .42], [.84, .25], [.69, .25]], 0.04, NAR);
    q([[.86, .62], [.94, .62], [.94, .25], [.86, .25]], 0.04, NAR);
    q([[.69, .25], [.94, .25], [.94, .29], [.72, .30]], 0.04, NAR);
    q([[.40, .755], [.62, .70], [.80, .725], [.60, .735]], 0.08, BL);
    q([[.78, .50], [.88, .49], [.88, .47], [.79, .475]], 0.08, NAR);
    // star
    const cx = .33 * W, cy = .44 * H, R = .25 * W, r = .11 * W;
    const pt = (a, d) => m(cx + d * Math.sin(a), cy + d * Math.cos(a), 0.08);
    for (let k = 0; k < 5; k++) {
      const a = k * Math.PI * 2 / 5 - 0.12, e = Math.PI / 5;
      cuad(m(cx, cy, 0.08), pt(a - e, r), pt(a, R), pt(a + e, r), 'liso', BL);
    }
    // lettering
    'HOME'.split('').forEach((c, i) =>
      letra(c, W * (.12 + i * .215), H * .875, W * .11, H * .065, W * .032, 0x15171c));
    'SENTRY'.split('').forEach((c, i) =>
      letra(c, W * (.075 + i * .148), H * .05, W * .095, H * .15, W * .042, NAVY));
  };
  logo(6.7, 11.8, (x, y, o) => ob(8.9 + x, 2.8 + y, 0.16 + o));
  logo(4.2, 7.3, (x, y, o) => [0.62 - o, 7.9 + y, 8.3 - x]);

  // ---------- Left side: blue frame ----------
  caja(0, 0.8, 3.0, 19.5, 10.6, 13.0, 'liso', AZUL);
  caja(0, 0.8, 17.4, 19.5, 13.0, 31.2, 'liso', AZUL);
  caja(0, 0.8, 0, 19.5, 31.2, 32.5, 'liso', AZUL);
  ventana('izq', 15.2, 31.2, 15.2, 17.3, 0.8, {vidrio: GL2, marco: BLANCO, nx: 9, ny: 2});
  caja(0.25, 0.8, 14.1, 15.1, 15.2, 31.2, 'liso', ROJO);
  caja(0.55, 0.8, 10.2, 13.8, 15.2, 31.2, 'liso', BLANCO);
  caja(0.4, 0.8, 9.5, 10.1, 13.0, 31.2, 'concreto', CON);
  caja(0.55, 0.8, 5.8, 9.4, 15.2, 31.2, 'liso', BLANCO);
  caja(0.4, 0.8, 5.1, 5.7, 13.0, 31.2, 'concreto', CON);
  [[5.8, 9.4], [10.2, 13.8], [14.1, 17.3]].forEach(([a, b]) =>
    ventana('izq', 13.1, 15.1, a, b, 0.8, {vidrio: GL2, marco: MET, nx: 2, ny: 3}));
  for (let i = 0; i < 5; i++)
    ventana('izq', 13.4 + i * 3.55, 16.4 + i * 3.55, 1.0, 4.4, 0.8, {vidrio: GLD, marco: MET, nx: 2, ny: 2});

  // ---------- Right side ----------
  [[0.5, 3.9], [3.9, 7.8], [7.8, 11.8], [11.8, 15.6]].forEach(([a, b]) =>
    ventana('der', 3.85, 9.5, a, b, 28.7, {vidrio: GL2, marco: MET, nx: 4, ny: 3}));
  ventana('der', 5.7, 10.4, 16.1, 18.9, 28.7, {vidrio: GLD, marco: MET, nx: 3});
  // low side volume following the oblique boundary
  const A = [30, 9.7], B = [30.8, 9.7], C = [35.95, 26.45], D = [30, 26.45], hA = 7.8;
  const muro = (p, q, y0, y1, m, c) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], m, c);
  muro(A, B, 0, hA, 'concreto', CON);
  muro(B, C, 0, hA, 'concreto', CON);
  muro(C, D, 0, hA, 'concreto', CON);
  cuad([A[0], hA, A[1]], [B[0], hA, B[1]], [C[0], hA, C[1]], [D[0], hA, D[1]], 'concreto', CON2);
  const sd = (t, o) => [B[0] + (C[0] - B[0]) * t + 0.956 * o, B[1] + (C[1] - B[1]) * t - 0.294 * o];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) {
    const t0 = 0.05 + i * 0.185, t1 = t0 + 0.145, y0 = 1.1 + j * 3.8;
    muro(sd(t0 - 0.006, 0.02), sd(t1 + 0.006, 0.02), y0 - 0.1, y0 + 2.1, 'metal', MET);
    muro(sd(t0, 0.04), sd(t1, 0.04), y0, y0 + 2, 'vidrio', GL2);
  }
  for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++)
    ventana('der', 11.8 + i * 4.1, 14.8 + i * 4.1, 8.9 + j * 3.4, 10.9 + j * 3.4, 30, {vidrio: GL2, marco: MET, nx: 3});

  // ---------- Back ----------
  [4.9, 8.9, 12.9, 16.1].forEach(y =>
    rejilla(1.6, 29.4, y, y + 1.9, 7, 1, (a, b, c, d) =>
      ventana('fondo', a, b, c, d, 32.5, {vidrio: GL2, marco: MET, nx: 3}), {margenX: 0.5, margenY: 0}));
  pano('fondo', 4, 8, 0, 3.4, 32.53 - 0.03 + 0.0, 'metal', 0x777c7e);
  pano('fondo', 12, 13.2, 0, 2.3, 32.5, 'metal', 0x555b5e);

  // ---------- Roofs ----------
  // rear parapets
  caja(0.8, 30, 18.9, 19.5, 32.2, 32.5, 'liso', AZUL);
  caja(29.7, 30, 18.9, 19.5, 10.6, 32.2, 'concreto', CON);
  techo(0.8, 29.7, 10.6, 32.2, 18.93, 'concreto', 0x7d7c77);
  // concrete slab with curved front edge
  const borde = [[0.4, 0.7], [4, 0.15], [8.5, 0.05], [13, 0.4], [17, 0.95], [21, 1.65], [25, 2.45], [29, 3.4]];
  const yA = YR, yB = 19.85, zf = 10.6;
  for (let i = 0; i < borde.length - 1; i++) {
    const [x0, z0] = borde[i], [x1, z1] = borde[i + 1];
    cuad([x0, yB, z0], [x1, yB, z1], [x1, yB, zf], [x0, yB, zf], 'concreto', 0x96948c);
    cuad([x0, yA, z0], [x1, yA, z1], [x1, yA, zf], [x0, yA, zf], 'concreto', CON2);
    cuad([x0, yA, z0], [x1, yA, z1], [x1, yB, z1], [x0, yB, z0], 'concreto', 0xb3b0a4);
  }
  pano('izq', 0.7, zf, yA, yB, 0.4, 'concreto', 0xb3b0a4);
  pano('der', 3.4, zf, yA, yB, 29, 'concreto', 0xb3b0a4);
  pano('fondo', 0.4, 29, 18.9, yB, zf, 'concreto', CON);
  // rooftop equipment
  caja(1.6, 4.6, yB, 20.6, 3.2, 6.6, 'concreto', CON);
  caja(12, 17, 18.9, 21.3, 17, 22, 'concreto', CON);
  caja(20, 23, 18.9, 20.3, 15, 18, 'metal', 0x9a9d9d);
  [[20.5, 6], [21.3, 6.5], [22.1, 6]].forEach(([x, z]) => {
    caja(x, x + 0.1, yB, 21.7, z, z + 0.1, 'metal', 0x8b8f90);
    caja(x - 0.12, x + 0.22, 20.5, 21.6, z - 0.12, z, 'liso', 0xc9cbca);
  });
  caja(20.4, 22.3, yB, 20.3, 5.8, 6.8, 'metal', 0x8b8f90);
  caja(1.5, 1.56, yB, 22, 8.5, 8.56, 'metal', 0x777b7c);
  caja(1.1, 1.96, 21.4, 21.45, 8.5, 8.56, 'metal', 0x777b7c);
  // floodlights along the edge
  [[2.5, 0.7], [8, 0.4], [13, 0.7], [18, 1.4], [23, 2.3], [28, 3.4]].forEach(([x, z]) => {
    caja(x, x + 0.06, yB, 20.35, z, z + 0.06, 'metal', 0x6d7173);
    caja(x, x + 0.06, 20.3, 20.36, z - 1.0, z + 0.06, 'metal', 0x6d7173);
    caja(x - 0.12, x + 0.18, 20.26, 20.38, z - 1.3, z - 0.95, 'metal', 0x54585a);
  });
  [14, 20, 26].forEach(z => {
    caja(0.4, 0.46, 19.5, 20.1, z, z + 0.06, 'metal', 0x6d7173);
    caja(0.05, 0.46, 20.05, 20.12, z - 0.1, z + 0.16, 'metal', 0x54585a);
  });
}
