export const medidas = { ancho: 10.8, fondo: 17.4, alto: 7.12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8a5140, BRICK_D = 0x6f4236, CONC = 0xaaa79c, DARK = 0x34333a;
  const BLUE = 0x5b86b0, BLUE_D = 0x34506f, GATE = 0x66788c, GATE_L = 0x8496a8;
  const W = 6.9, HB = 5.9, HF = 7.0, ZB = 17.25, ZW = 11.45, XW = 10.62;

  // ---------- Massing ----------
  caja(0, W, 0, HB, 3, ZB, 'ladrillo', BRICK);            // main shed
  caja(W, XW, 0, HB, ZW, ZB, 'ladrillo', BRICK);          // rear wing of the L
  caja(0, 0.25, 0, 3.1, 0, 3, 'ladrillo', BRICK);         // left jamb
  caja(2.5, W, 0, 3.1, 0.2, 3, 'ladrillo', BRICK);        // mass behind the gate
  caja(4.95, W, 0, 3.1, 0, 0.2, 'ladrillo', BRICK);       // brick pier right of the gate
  caja(0, W, 3.1, HB, 0, 3, 'ladrillo', BRICK);           // wall over the entrance
  caja(0, W, HB, HF, 0, 0.35, 'ladrillo', BRICK);         // tall front parapet
  caja(0, W, HF, 7.1, -0.05, 0.4, 'concreto', 0x5d4a42);  // coping
  caja(0, W, 6.72, 6.8, -0.03, 0, 'ladrillo', BRICK_D);   // brick course

  // ---------- Entrance: open vehicle passage ----------
  pano('der', 0.02, 2.98, 0, 3.08, 0.27, 'liso', 0x8f8c86);
  pano('izq', 0.22, 2.98, 0, 3.08, 2.48, 'liso', 0x77757a);
  pano('frente', 0.27, 2.48, 0, 3.08, 2.98, 'liso', 0x6f8fb0);
  ventana('frente', 0.35, 2.4, 0.12, 2.95, 2.96, {vidrio: 0x6f9cc6, marco: 0x39536f, nx: 3, ny: 2});

  // ---------- Corrugated blue-grey gate ----------
  caja(2.5, 4.95, 0.04, 3.08, 0.1, 0.2, 'metal', GATE);
  for (let i = 0; i < 17; i++) {
    const x = 2.53 + i * 0.142;
    caja(x, x + 0.06, 0.06, 3.06, 0.05, 0.1, 'metal', i % 4 === 0 ? 0x55677c : GATE_L);
  }
  caja(2.5, 4.95, 0.04, 0.14, 0.03, 0.1, 'metal', 0x4c5a6a);
  caja(2.5, 4.95, 1.5, 1.58, 0.03, 0.1, 'metal', 0x4c5a6a);
  caja(2.5, 4.95, 2.98, 3.08, 0.03, 0.1, 'metal', 0x4c5a6a);
  caja(2.42, 2.52, 0, 3.1, 0, 0.2, 'metal', 0x4c5a6a);

  // ---------- Sign and weathered concrete lintel ----------
  caja(0.05, 4.98, 3.1, 4.0, -0.14, 0, 'liso', 0xa9aca9);
  aviso('frente', 0.07, 4.96, 3.13, 3.97, -0.155, 'PARQUEADERO PÚBLICO', {fondo: 0xb4b7b4, tinta: 0x33373b});
  caja(0.05, 4.98, 4.0, 4.98, -0.07, 0, 'concreto', 0xbdbbb0);
  caja(0.05, 4.98, 4.94, 5.0, -0.1, 0, 'concreto', 0x77736a);
  for (let i = 0; i < 12; i++) {
    const x = 0.15 + i * 0.4, h = 0.18 + ((i * 7) % 5) * 0.11;
    pano('frente', x, x + 0.27, 4.94 - h, 4.94, -0.08, 'concreto', i % 2 ? 0x8b897f : 0x9b988d);
  }

  // ---------- Graffiti on the brick pier ----------
  pano('frente', 5.0, 6.62, 0.02, 0.35, -0.012, 'liso', 0x4b4240);
  aviso('frente', 5.02, 6.6, 0.35, 1.45, -0.015, 'SUR', {fondo: 0x3d6470, tinta: 0x15191f});
  cuad([5.4, 1.95, -0.015], [6.3, 2.1, -0.015], [6.3, 2.14, -0.015], [5.4, 1.99, -0.015], 'liso', 0x4d3530);
  cuad([5.5, 2.25, -0.015], [6.1, 2.4, -0.015], [6.1, 2.44, -0.015], [5.5, 2.29, -0.015], 'liso', 0x4d3530);
  // black painted corner
  cuad([6.5, 0, -0.018], [W, 0, -0.018], [W, 2.7, -0.018], [6.72, 2.7, -0.018], 'liso', 0x25262c);
  cuad([6.8, 2.7, -0.018], [W, 2.7, -0.018], [W, 5.9, -0.018], [6.84, 5.9, -0.018], 'liso', 0x55708c);

  // ---------- Mural on the right-hand wall ----------
  const L = ZW;
  const q = (a, b, c, d, lay, col) => {
    const x = W + 0.008 + lay * 0.009;
    cuad([x, a[1], a[0]], [x, b[1], b[0]], [x, c[1], c[0]], [x, d[1], d[0]], 'liso', col);
  };
  const oval = (cz, cy, rz, ry, lay, col, n) => {
    for (let i = 0; i < n; i++) {
      const t0 = -0.98 + 1.96 * i / n, t1 = -0.98 + 1.96 * (i + 1) / n;
      const w0 = rz * Math.sqrt(1 - t0 * t0), w1 = rz * Math.sqrt(1 - t1 * t1);
      q([cz - w0, cy + ry * t0], [cz + w0, cy + ry * t0], [cz + w1, cy + ry * t1], [cz - w1, cy + ry * t1], lay, col);
    }
  };
  pano('der', 0, L, 0, HB, W + 0.008, 'liso', BLUE);
  q([2.7, 2.3], [5.0, 2.3], [5.2, 5.7], [2.9, 5.7], 1, 0x456b98);
  q([2.8, 4.9], [5.2, 5.0], [5.2, 5.75], [2.8, 5.75], 2, 0x2c3a55);
  q([9.0, 2.4], [L, 2.4], [L, 5.75], [9.4, 5.75], 1, BLUE_D);
  // dark plinth
  pano('der', 0, L, 0, 0.85, W + 0.017, 'liso', DARK);
  // small poster and tags
  q([0.7, 4.7], [1.15, 4.7], [1.15, 5.35], [0.7, 5.35], 1, 0x2f4238);
  q([1.4, 3.75], [2.2, 3.75], [2.2, 4.75], [1.4, 4.75], 1, 0xc9a792);
  oval(1.8, 4.25, 0.28, 0.38, 2, 0x9c4038, 6);
  q([0.5, 3.0], [2.0, 3.25], [2.0, 3.31], [0.5, 3.06], 1, 0x1d2a3d);
  q([0.8, 2.75], [1.8, 2.9], [1.8, 2.96], [0.8, 2.81], 1, 0x1d2a3d);
  // white crosses
  const cruz = (z, y, s) => {
    q([z - s, y - 0.04], [z + s, y - 0.04], [z + s, y + 0.04], [z - s, y + 0.04], 3, 0xa9c4dd);
    q([z - 0.04, y - s], [z + 0.04, y - s], [z + 0.04, y + s], [z - 0.04, y + s], 3, 0xa9c4dd);
  };
  cruz(2.9, 3.4, 0.25); cruz(3.8, 4.1, 0.28); cruz(4.4, 2.8, 0.2); cruz(10.7, 3.2, 0.22);
  // character: hair, face, eyes
  q([5.0, 3.5], [6.5, 4.6], [6.1, 5.0], [5.1, 5.75], 2, 0x25202a);
  q([5.1, 3.5], [6.5, 4.5], [6.0, 4.9], [5.2, 5.6], 3, 0xcf5b80);
  oval(6.75, 3.75, 1.75, 1.6, 2, 0x25202a, 14);
  oval(6.75, 3.75, 1.68, 1.53, 3, 0xcf5b80, 14);
  oval(6.85, 3.35, 1.38, 1.1, 4, 0xe3b9a5, 12);
  oval(6.25, 3.3, 0.33, 0.5, 5, 0x1c1b22, 8);
  oval(7.4, 3.6, 0.37, 0.52, 5, 0x1c1b22, 8);
  oval(6.17, 3.45, 0.12, 0.19, 6, 0xf0eeea, 5);
  oval(7.3, 3.77, 0.13, 0.2, 6, 0xf0eeea, 5);
  q([6.6, 2.6], [7.1, 2.68], [7.1, 2.74], [6.6, 2.66], 5, 0x5a2b30);
  // raised fist and arm
  q([8.6, 2.6], [9.4, 2.6], [9.6, 4.6], [8.8, 4.6], 4, 0xe3b9a5);
  oval(9.05, 4.85, 0.88, 0.75, 4, 0x25202a, 9);
  oval(9.05, 4.85, 0.81, 0.68, 5, 0xe0bfae, 9);
  for (let i = 0; i < 3; i++) {
    const z = 8.65 + i * 0.36;
    q([z, 4.75], [z + 0.05, 4.75], [z + 0.12, 5.35], [z + 0.07, 5.35], 6, 0x2a2228);
  }
  // silver lettering along the base
  aviso('der', 0.1, 6.6, 0.85, 2.2, W + 0.072, 'TBCAVE', {fondo: 0xa8adb0, tinta: 0x17181c});
  q([6.6, 0.85], [L, 0.85], [L, 2.0], [6.6, 2.2], 5, 0xb5567c);
  aviso('der', 7.4, 11.2, 0.95, 1.85, W + 0.072, 'KOES', {fondo: 0x85868c, tinta: 0x1b1a20});
  // blue coping of the painted wall
  caja(W, W + 0.08, 5.75, HB + 0.1, 0.4, L, 'concreto', 0x3f6288);

  // painted front of the rear wing
  pano('frente', W + 0.09, XW, 0, HB, ZW - 0.01, 'liso', 0x3b4a62);
  pano('frente', W + 0.09, XW, 0, 0.85, ZW - 0.02, 'liso', DARK);
  cuad([8.9, 0.85, ZW - 0.02], [XW, 0.85, ZW - 0.02], [XW, 3.9, ZW - 0.02], [9.6, 3.2, ZW - 0.02], 'liso', 0xd2a43c);
  aviso('frente', 7.2, 10.3, 1.0, 2.2, ZW - 0.035, 'KOES', {fondo: 0xb5567c, tinta: 0x1b1a20});
  caja(W, XW, 5.75, HB + 0.1, ZW - 0.05, ZW + 0.15, 'concreto', 0x3f6288);

  // ---------- Left side ----------
  for (let i = 0; i < 3; i++) {
    const z = 4.6 + i * 4.1;
    ventana('izq', z, z + 1.1, 3.2, 4.7, 0.07, {vidrio: 0x6795c4, marco: 0x47698c, nx: 2, saliente: 0.06});
    // cover the small gap between the wall plane and the frame
    caja(0.01, 0.07, 3.1, 3.18, z - 0.1, z + 1.2, 'concreto', CONC);
    ventana('izq', z, z + 1.1, 3.2, 4.7, 0, {vidrio: 0x6795c4, marco: 0x47698c, nx: 2, saliente: 0});
  }

  // ---------- Back ----------
  rejilla(0.8, 10.0, 3.3, 4.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x5f7888, marco: 0x4b4f52, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  caja(4.4, 5.4, 0, 2.2, ZB, ZB + 0.05, 'metal', GATE);

  // ---------- Roofs ----------
  caja(0, 0.2, HB, 6.35, 0.35, ZB, 'ladrillo', BRICK_D);
  caja(W - 0.2, W, HB, 6.35, 0.35, ZW, 'ladrillo', BRICK_D);
  caja(0, XW, HB, 6.1, ZB - 0.2, ZB, 'ladrillo', BRICK_D);
  caja(XW - 0.18, XW, HB, 6.1, ZW + 0.15, ZB, 'ladrillo', BRICK_D);
  inclinado(0.2, W - 0.2, 6.28, 0.35, 5.95, ZB - 0.2, 'metal', 0x8b8f90);
  techo(W - 0.2, XW - 0.18, ZW + 0.15, ZB - 0.2, HB + 0.03, 'concreto', 0x7f7d77);
  for (let i = 1; i < 11; i++) {
    const x = 0.2 + i * 0.59;
    inclinado(x, x + 0.06, 6.31, 0.36, 5.98, ZB - 0.21, 'metal', 0x6d7274);
  }
  // translucent skylight strips
  inclinado(1.45, 1.9, 6.24, 3, 6.06, 12, 'vidrio', 0x9db4bd);
  inclinado(4.4, 4.85, 6.24, 3, 6.06, 12, 'vidrio', 0x9db4bd);
}
