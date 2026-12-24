export const medidas = { ancho: 25.9, fondo: 16.5, alto: 14.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 25.9, D = 16.5, T = 12.5;
  const BL = 0xe4e4e2, BL2 = 0xd2d2d0, NA = 0xe8622a, SAL = 0xd98a68, ROSA = 0xc9788a;
  const NEG = 0x1b1c1e, GRIS = 0x6f7174, OSC = 0x44474a, VID = 0x3a444b, PIE = 0x3c3d3c, ROJO = 0xb8323a;
  const AMA = 0xe6cf2c, MET = 0xc4c6c6;

  // ---------- helpers ----------
  function disco(cx, cy, r, z, mat, col, n){
    for (let i = 0; i < n; i += 2){
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n, c = (i + 2) * 2 * Math.PI / n;
      cuad([cx, cy, z],
        [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
        [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
        [cx + r * Math.cos(c), cy + r * Math.sin(c), z], mat, col);
    }
  }
  function barra(xa, ya, xb, yb, z, g, col){
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', col);
  }

  // ========== LEFT WING (ara) ==========
  caja(0, T, 0, 10, 0.5, D, 'concreto', BL);
  caja(0, T, 6.6, 10, 0, 0.5, 'liso', BL);
  // dark clerestory behind the truss
  caja(0, T, 10, 11.6, 0.5, 0.7, 'liso', 0x5a5d60);
  const yA = z => 11.75 - 1.05 * (z + 0.9) / (D + 0.9);
  cuad([0, 10, 0.7], [0, 10, D], [0, yA(D), D], [0, yA(0.7), 0.7], 'liso', BL2);
  pano('fondo', 0, T, 10, yA(D), D, 'liso', BL2);
  cuad([0, 11.75, -0.9], [T, 11.75, -0.9], [T, yA(D), D], [0, yA(D), D], 'metal', 0x85888a);
  caja(0, T, 11.62, 11.82, -0.94, -0.86, 'metal', GRIS);
  for (let i = 0; i <= 8; i++){
    const x = 0.05 + i * (T - 0.25) / 8;
    caja(x, x + 0.14, 11.44, 11.67, -0.86, 0.5, 'metal', 0x8d8f90);
  }
  // truss
  caja(0, T, 10, 10.14, 0.05, 0.25, 'liso', BL);
  caja(0, T, 11.3, 11.45, 0.05, 0.25, 'liso', BL);
  const paso = T / 8;
  for (let i = 0; i < 8; i++){
    const x = i * paso;
    caja(x, x + 0.13, 10.1, 11.35, 0.06, 0.2, 'liso', BL);
    barra(x + 0.08, 10.1, x + paso, 11.35, 0.1, 0.12, BL);
    barra(x + 0.08, 11.35, x + paso, 10.1, 0.13, 0.12, BL);
  }
  // upper windows
  ventana('frente', 1.8, 6.15, 8.1, 9.6, 0, {vidrio: VID, marco: MET, nx: 2, ny: 1});
  ventana('frente', 7.3, 12.1, 8.1, 9.6, 0, {vidrio: VID, marco: MET, nx: 2, ny: 1});
  caja(1.7, 6.25, 8.0, 8.08, -0.1, 0, 'liso', BL2);
  caja(7.2, 12.2, 8.0, 8.08, -0.1, 0, 'liso', BL2);
  // opened side sashes
  [1.95, 5.95, 7.45, 11.95].forEach(x => {
    caja(x, x + 0.05, 8.15, 9.55, -0.28, 0, 'metal', MET);
  });
  // orange pillars with dark stone base
  [[0, 1.4], [6.3, 7.0], [12.2, 13.05]].forEach(q => {
    caja(q[0], q[1], 1.35, 6.62, -0.12, 0.5, 'liso', NA);
    caja(q[0], q[1], 0, 1.35, -0.15, 0.5, 'concreto', PIE);
  });
  // orange panels, louvres and shop glass
  [[1.4, 6.3, 4], [7.0, 12.2, 3]].forEach((b, k) => {
    caja(b[0], b[1], 3.3, 6.6, 0.15, 0.5, 'liso', 0xd9d2cb);
    rejilla(b[0], b[1], 3.95, 6.6, b[2], 2, (a0, a1, y0, y1, i, j) => {
      const esRosa = k === 1 && i === 2 && y0 > 5;
      pano('frente', a0, a1, y0, y1, 0.12, 'liso', esRosa ? ROSA : (k === 0 ? 0xdf7d50 : SAL));
    }, {margenX: 0.05, margenY: 0.05});
    // backing that supports the panels
    caja(b[0], b[1], 3.9, 6.6, 0.125, 0.16, 'liso', 0xd9d2cb);
    caja(b[0], b[1], 3.3, 3.9, 0.1, 0.16, 'metal', 0x6c6b68);
    for (let i = 0; i < 6; i++)
      caja(b[0], b[1], 3.34 + i * 0.095, 3.38 + i * 0.095, 0.04, 0.1, 'metal', 0xa9a8a3);
    caja(b[0], b[1], 0, 0.15, 0.35, 0.5, 'concreto', PIE);
  });
  pano('frente', 1.4, 2.3, 0.15, 3.3, 0.47, 'liso', 0x7a3a22);
  ventana('frente', 2.3, 6.3, 0.15, 3.3, 0.5, {vidrio: 0x2f383d, marco: 0x9da0a0, nx: 3, ny: 1});
  ventana('frente', 7.0, 12.2, 0.15, 3.3, 0.5, {vidrio: 0x2f383d, marco: 0x9da0a0, nx: 3, ny: 1});
  // posters
  pano('frente', 2.6, 3.3, 1.2, 2.5, 0.42, 'liso', 0x7fb560);
  pano('frente', 3.9, 4.6, 1.2, 2.5, 0.42, 'liso', 0x58b4c8);
  pano('frente', 5.2, 6.0, 1.2, 2.5, 0.42, 'liso', 0x2f74bd);
  // vent on the orange panel
  caja(5.65, 6.1, 5.6, 6.2, 0.02, 0.13, 'metal', 0x4d3a35);
  // ara logo
  caja(2.65, 4.55, 4.1, 5.25, -0.05, 0.13, 'liso', 0xf2f0ec);
  aviso('frente', 2.7, 4.5, 4.36, 5.22, -0.07, 'ara', {fondo: 0xf2f0ec, tinta: 0xd8232f});
  aviso('frente', 2.7, 4.5, 4.13, 4.35, -0.07, 'alegría al mejor precio', {fondo: 0xd8232f, tinta: 0xffffff});
  cuad([4.4, 4.05, 0.03], [5.35, 4.2, 0.03], [5.45, 6.3, 0.03], [4.35, 5.6, 0.03], 'liso', 0xf2f0ec);
  caja(4.5, 5.2, 4.4, 5.5, 0.03, 0.13, 'liso', 0xf2f0ec);
  cuad([4.75, 4.85, 0], [5.1, 5.1, 0], [5.38, 6.15, 0], [4.8, 5.6, 0], 'liso', 0xf08a24);
  cuad([4.45, 5.0, 0], [4.72, 4.85, 0], [4.76, 5.4, 0], [4.45, 5.5, 0], 'liso', 0xd8232f);
  cuad([4.65, 4.7, 0], [4.95, 4.2, 0], [5.25, 4.3, 0], [5.0, 4.85, 0], 'liso', 0x7ab63c);
  // small floodlights
  caja(3.7, 4.0, 6.45, 6.62, -0.3, 0.15, 'metal', OSC);
  caja(9.5, 9.8, 6.45, 6.62, -0.3, 0.15, 'metal', OSC);

  // ========== TOWER ==========
  const B = 11.6;
  caja(T, W, 0, B, 4, D, 'concreto', BL);
  caja(T, W, 6.8, B, 0, 4, 'liso', BL);
  caja(T, W, B, 14.55, 0, 0.35, 'liso', BL);
  caja(T, 20.35, 0, 6.8, 0.5, 4, 'liso', BL2);
  // piers
  caja(T, 13.1, 6.6, 6.8, 0, 0.5, 'liso', BL);
  caja(15.25, 15.8, 0, 6.8, 0, 0.5, 'liso', BL);
  caja(19.4, 20.35, 0, 6.8, 0, 0.5, 'liso', BL);
  caja(25.2, W, 0, 6.8, 0, 4, 'liso', ROJO);
  // double-height glazing
  [[13.05, 15.25], [15.8, 19.4]].forEach(b => {
    ventana('frente', b[0], b[1], 0.45, 3.15, 0.5, {vidrio: 0x2f3a40, marco: 0x26282a, nx: 2, ny: 1});
    caja(b[0], b[1], 3.15, 3.4, 0.28, 0.5, 'liso', BL2);
    ventana('frente', b[0], b[1], 3.4, 6.8, 0.5, {vidrio: VID, marco: 0xb4b7b8, nx: 2, ny: 2});
    caja(b[0], b[1], 0, 0.45, 0.1, 0.5, 'concreto', 0x9a9790);
  });
  aviso('frente', 13.85, 14.45, 3.18, 3.37, 0.26, '8-18', {fondo: 0x2a2c2e, tinta: 0xffffff});
  caja(14.2, 14.26, 1.2, 1.9, 0.36, 0.5, 'metal', MET);
  // entrance steps
  caja(13.05, 19.4, 0, 0.3, -0.35, 0.1, 'concreto', 0xa5a29a);
  caja(13.05, 16.2, 0, 0.16, -0.8, -0.35, 'concreto', 0xa5a29a);

  // second-floor windows
  ventana('frente', 13.1, 15.0, 8.4, 10.8, 0, {vidrio: VID, marco: 0x3a3c3e, nx: 1, ny: 3});
  caja(13.12, 13.17, 8.5, 10.0, -0.25, 0, 'metal', MET);
  caja(14.9, 14.95, 8.5, 10.0, -0.25, 0, 'metal', MET);
  ventana('frente', 15.6, 19.1, 8.4, 10.8, 0, {vidrio: 0x8b979c, marco: 0xb9bcbc, nx: 2, ny: 2});
  pano('frente', 15.72, 17.27, 8.52, 9.25, -0.035, 'vidrio', VID);

  // round window
  const cx = 21.3, cy = 9.55, R = 1.5, r = 1.24, n = 32;
  for (let i = 0; i < n; i++){
    const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    cuad([cx + R * ca, cy + R * sa, -0.22], [cx + R * cb, cy + R * sb, -0.22],
         [cx + r * cb, cy + r * sb, -0.22], [cx + r * ca, cy + r * sa, -0.22], 'liso', NEG);
    cuad([cx + R * ca, cy + R * sa, -0.22], [cx + R * cb, cy + R * sb, -0.22],
         [cx + R * cb, cy + R * sb, 0], [cx + R * ca, cy + R * sa, 0], 'liso', NEG);
    cuad([cx + r * ca, cy + r * sa, -0.22], [cx + r * cb, cy + r * sb, -0.22],
         [cx + r * cb, cy + r * sb, 0], [cx + r * ca, cy + r * sa, 0], 'liso', 0x2b2c2e);
  }
  disco(cx, cy, r + 0.01, -0.04, 'vidrio', 0x56636a, n);
  caja(cx - 0.03, cx + 0.03, cy - r, cy + r, -0.1, 0, 'metal', 0xa9acad);
  caja(cx - 1.12, cx + 1.12, cy - 0.53, cy - 0.47, -0.1, 0, 'metal', 0xa9acad);
  caja(cx - 0.62, cx - 0.57, cy - 1.05, cy - 0.5, -0.1, 0, 'metal', 0xa9acad);
  caja(cx + 0.57, cx + 0.62, cy - 1.05, cy - 0.5, -0.1, 0, 'metal', 0xa9acad);

  // black light box
  caja(23.6, 25.2, 8.35, 10.75, -0.25, 0, 'liso', NEG);
  caja(23.6, 25.2, 8.35, 8.55, -0.4, -0.25, 'liso', NEG);
  caja(23.6, 25.2, 10.55, 10.75, -0.4, -0.25, 'liso', NEG);
  caja(23.6, 23.8, 8.55, 10.55, -0.4, -0.25, 'liso', NEG);
  caja(25.0, 25.2, 8.55, 10.55, -0.4, -0.25, 'liso', NEG);
  pano('frente', 23.8, 25.0, 8.55, 10.55, -0.27, 'liso', 0x303234);

  // four billiard-ball boxes
  [[15.0, 0xd09a3c, 0], [17.6, 0xc98a45, 1], [20.4, 0x8a5a3a, 1], [23.3, 0xc8782c, 0]].forEach(q => {
    const x = q[0], y = 12.75, s = 0.74;
    caja(x - s, x + s, y - s, y + s, -0.24, 0, 'liso', 0xeeeeec);
    pano('frente', x - 0.54, x + 0.54, y - 0.54, y + 0.54, -0.26, 'liso', 0x23452f);
    disco(x, y, 0.45, -0.28, 'liso', q[2] ? 0xe3d9bd : q[1], 20);
    if (q[2]) pano('frente', x - 0.4, x + 0.4, y - 0.2, y + 0.2, -0.295, 'liso', q[1]);
    disco(x, y, 0.13, -0.31, 'liso', 0xf0ead8, 12);
  });

  // ---------- garage ----------
  const G0 = 20.35, G1 = 25.2;
  caja(G0, G1, 3.35, 6.8, 0.2, 4, 'liso', BL2);
  pano('frente', G0, G1, 0, 3.35, 3.96, 'liso', 0xb9b8b2);
  pano('frente', G0 + 0.3, G0 + 2.3, 0, 1.75, 3.92, 'liso', 0x25272a);
  caja(G0, G1 - 1.3, 2.1, 2.4, 2.4, 4, 'liso', 0xdedcd6);
  pano('izq', 0.2, 4, 0, 3.35, G1 - 0.02, 'liso', 0xcfcdc7);
  // hazard strip on the back wall and the right-hand wall
  for (let i = 0; i < 8; i++){
    const c = i % 2 ? NEG : AMA;
    pano('izq', 0.3 + i * 0.45, 0.75 + i * 0.45, 0.8, 1.1, G1 - 0.05, 'liso', c);
  }
  for (let i = 0; i < 6; i++)
    pano('frente', 22.75 + i * 0.4, 23.15 + i * 0.4, 0.95, 1.25, 3.92, 'liso', i % 2 ? NEG : AMA);
  caja(G0, G0 + 0.12, 0, 3.35, 0.02, 0.3, 'metal', NEG);
  caja(G1 - 0.14, G1, 0, 3.35, 0.02, 0.3, 'metal', NEG);

  // yellow parking sign
  caja(G0 + 0.05, G1 - 0.05, 3.35, 4.3, 0, 0.2, 'liso', AMA);
  aviso('frente', G0 + 0.1, G1 - 0.1, 3.5, 4.15, -0.03, 'PARQUEADERO PUBLICO', {fondo: AMA, tinta: 0x151515});
  for (let i = 0; i < 16; i++){
    const x = G0 + 0.1 + i * 0.29;
    [3.37, 4.17].forEach(y => cuad([x, y, -0.02], [x + 0.15, y, -0.02], [x + 0.25, y + 0.11, -0.02], [x + 0.1, y + 0.11, -0.02], 'liso', NEG));
  }
  // BILLAR sign
  caja(G0 + 0.05, G1 - 0.05, 4.4, 6.65, 0.02, 0.2, 'liso', 0x232426);
  const gx = (G0 + G1) / 2;
  aviso('frente', gx - 1.25, gx + 1.25, 6.02, 6.55, -0.01, 'BILLAR', {fondo: 0x232426, tinta: 0xe2e2e0});
  disco(gx - 0.72, 5.45, 0.52, 0, 'liso', 0xd9b52c, 24);
  disco(gx + 0.72, 5.45, 0.52, -0.005, 'liso', 0xc4342f, 24);
  disco(gx, 5.45, 0.54, -0.015, 'liso', 0x8d9092, 24);
  barra(gx - 0.75, 4.95, gx + 0.75, 5.98, -0.025, 0.05, 0xd8c9a0);
  aviso('frente', gx - 1.5, gx - 0.3, 5.28, 5.6, -0.035, 'Carom', {fondo: 0x232426, tinta: 0xffffff});
  aviso('frente', gx + 0.3, gx + 1.5, 5.28, 5.6, -0.035, 'pool', {fondo: 0x232426, tinta: 0xffffff});
  disco(gx, 5.45, 0.27, -0.035, 'liso', 0x111111, 16);
  aviso('frente', gx - 0.14, gx + 0.14, 5.28, 5.62, -0.05, '8', {fondo: 0x111111, tinta: 0xffffff});
  aviso('frente', gx - 1.9, gx + 1.9, 4.48, 4.86, -0.01, 'CLUB DE BILLAR MIXTO', {fondo: 0x232426, tinta: 0xffffff});

  // ---------- tower roof: single slope falling to the back ----------
  const yT = z => 14.75 - 2.35 * (z + 0.7) / (D + 0.7);
  [T, W].forEach(x => {
    cuad([x, B, 0.35], [x, B, D], [x, yT(D), D], [x, yT(0.35), 0.35], 'metal', 0x606468);
  });
  pano('fondo', T, W, B, yT(D), D, 'liso', BL2);
  cuad([T, 14.75, -0.7], [W, 14.75, -0.7], [W, yT(D), D], [T, yT(D), D], 'metal', 0x7d8288);
  caja(T, W, 14.67, 14.85, -0.74, -0.66, 'metal', 0x5d6480);
  pano('frente', T, W, 14.5, yT(0), 0, 'liso', BL);
  for (let i = 0; i < 8; i++){
    const x = 13.2 + i * 1.72;
    caja(x, x + 0.18, 14.38, 14.68, -0.55, 0, 'liso', BL2);
  }
  // floodlight on the left corner
  caja(12.52, 12.62, 13.9, 14.3, -0.35, 0, 'metal', OSC);
  caja(12.5, 12.95, 14.1, 14.4, -0.6, -0.3, 'metal', NEG);
  // rainwater pipe and camera beside the junction
  caja(12.56, 12.66, 6.8, 13.9, -0.08, 0, 'liso', BL2);
  caja(12.7, 12.95, 9.3, 9.5, -0.3, 0, 'metal', 0xb0b2b2);

  // ========== BACK (inferred) ==========
  caja(0, W, 0, 0.5, D - 0.05, D, 'concreto', 0x9a9790);
  [[0.6, 11.9, 4], [13.2, 25.2, 4]].forEach(b => {
    [[4.3, 5.8], [8.1, 9.6]].forEach(h => {
      rejilla(b[0], b[1], h[0], h[1], b[2], 1, (a0, a1, y0, y1) => {
        ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: VID, marco: MET, saliente: 0.06, nx: 2, ny: 1});
        pano('fondo', a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, D - 0.005 + 0.005, 'vidrio', VID);
      }, {margenX: 0.45, margenY: 0});
    });
  });
  pano('fondo', 5.4, 6.5, 0.02, 2.4, D, 'metal', GRIS);
}
