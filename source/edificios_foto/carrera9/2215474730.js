export const medidas = { ancho: 7.9, fondo: 24.5, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.9, D = 24.5, R = 0.5; // R: ground floor recess
  const BRICK = 0xb27d60, BRICK2 = 0x9c694f, GREY = 0x8f969b, BEAM = 0x3b4349;
  const GATE = 0x8b9484, GATE_L = 0x9ba493, GATE_D = 0x6b7467, WOOD = 0x6b4a36;
  const GLASS = 0x59666a, DARK = 0x1d1f21, ROOF = 0xa9adab, YEL = 0xd9c92e;

  // ---------- massing ----------
  caja(0, 4.1, 0, 3.75, R, D, 'ladrillo', BRICK2);
  caja(7.5, W, 0, 3.75, R, D, 'ladrillo', BRICK2);
  caja(4.1, 7.5, 0, 3.75, 7.5, D, 'concreto', 0x34353a);
  caja(0, W, 3.75, 6.7, 0, D, 'ladrillo', BRICK);
  // soffit and garage interior
  cuad([0, 3.74, 0], [W, 3.74, 0], [W, 3.74, 7.5], [0, 3.74, 7.5], 'concreto', 0x4a4d4f);
  techo(4.1, 7.5, R, 7.5, 0.02, 'concreto', 0x8d8a84);
  pano('der', R, 7.5, 0, 3.74, 4.11, 'concreto', 0x7d7c70);
  pano('izq', R, 7.5, 0, 3.74, 7.49, 'concreto', 0x55565a);

  // ---------- dark beam between floors ----------
  caja(0, W, 3.72, 4.15, -0.12, 0.2, 'concreto', BEAM);
  caja(0, W, 4.15, 4.22, -0.18, 0.1, 'concreto', 0x565e63);
  caja(4.1, 7.5, 3.5, 3.75, R, R + 0.2, 'concreto', BEAM);

  // ---------- ground floor columns ----------
  caja(0, 0.3, 0, 3.75, 0.25, R + 0.1, 'concreto', GREY);
  caja(3.68, 4.12, 0, 3.75, 0.1, R + 0.1, 'concreto', 0x9ba3a9);
  caja(7.45, W, 0, 3.75, 0.1, R + 0.1, 'concreto', GREY);
  pano('frente', 3.78, 4.02, 2.95, 3.1, 0.09, 'liso', 0xe6e8e6);
  pano('frente', 3.82, 3.98, 2.99, 3.06, 0.08, 'liso', 0x39506a);

  // ---------- closed gate: pedestrian door + double leaf ----------
  caja(0.3, 3.68, 3.6, 3.75, 0.36, R, 'metal', GREY);
  caja(1.2, 1.4, 0, 3.7, 0.3, R, 'metal', GREY);
  const leaf = (a, b, cols) => {
    pano('frente', a, b, 2.2, 3.6, 0.49, 'liso', DARK);
    caja(a, b, 0.05, 2.2, 0.42, R, 'metal', GATE);
    caja(a, b, 2.16, 2.26, 0.36, R, 'metal', GATE_L);
    caja(a, a + 0.06, 0.05, 3.6, 0.36, R, 'metal', GATE_L);
    caja(b - 0.06, b, 0.05, 3.6, 0.36, R, 'metal', GATE_L);
    caja(a, b, 2.9, 2.94, 0.39, 0.46, 'metal', 0xc3c7c0);
    const n = cols * 3;
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.016, x + 0.016, 2.24, 3.62, 0.4, 0.44, 'metal', 0xc9cdc6);
    }
    rejilla(a + 0.08, b - 0.08, 0.12, 2.12, cols, 5, (x0, x1, y0, y1) => {
      caja(x0, x1, y0, y1, 0.39, 0.43, 'metal', GATE_L);
      const mx = (x1 - x0) * 0.24, my = (y1 - y0) * 0.24;
      pano('frente', x0 + mx, x1 - mx, y0 + my, y1 - my, 0.38, 'metal', GATE_D);
    }, { margenX: 0.025, margenY: 0.025 });
  };
  leaf(0.3, 1.2, 2);
  leaf(1.4, 2.54, 3);
  leaf(2.54, 3.68, 3);
  caja(2.47, 2.61, 1.15, 1.3, 0.33, 0.4, 'metal', 0x3c403c);

  // ---------- open garage leaves, swung inwards ----------
  const openLeaf = (xa, za, xb, zb, side) => {
    const P = (t, y, o) => [xa + (xb - xa) * t + o * side, y, za + (zb - za) * t];
    const q = (t0, t1, y0, y1, o, c) =>
      cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), 'metal', c);
    q(0, 1, 0.02, 3.5, 0, GATE);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 8; j++) {
      const t0 = 0.05 + i * 0.31, y0 = 0.12 + j * 0.42;
      q(t0, t0 + 0.28, y0, y0 + 0.38, 0.025, GATE_L);
      q(t0 + 0.07, t0 + 0.21, y0 + 0.1, y0 + 0.28, 0.045, GATE_D);
    }
  };
  openLeaf(4.13, 0.6, 4.6, 2.2, 1);
  openLeaf(7.44, 0.6, 7.1, 2.2, -1);

  // ---------- upper floor: long timber-framed window bands ----------
  const Y0 = 5.2, Y1 = 6.5;
  pano('frente', 0.25, 7.45, Y0 - 0.03, Y1 + 0.05, -0.01, 'liso', DARK);
  const pane = (a, b, c) =>
    ventana('frente', a, b, Y0, Y1, -0.02, { vidrio: c, marco: WOOD, grosor: 0.06, saliente: 0.06 });
  pane(0.3, 1.15, GLASS);
  pane(1.15, 2.0, 0x4a5558);
  pane(2.0, 2.85, GLASS);
  pane(2.85, 3.5, 0x6a777a);
  pane(3.92, 4.77, GLASS);
  pane(4.77, 5.62, 0x515d60);
  pane(5.62, 6.47, GLASS);
  pane(6.47, 7.2, 0x515d60);
  caja(3.5, 3.6, Y0, Y1, -0.08, 0.05, 'liso', WOOD);
  caja(7.36, 7.45, Y0, Y1, -0.08, 0.05, 'liso', WOOD);
  // casements left open
  caja(3.6, 3.64, Y0 + 0.03, Y1 - 0.03, -0.55, 0, 'metal', 0x7b8285);
  pano('der', -0.49, -0.06, Y0 + 0.1, Y1 - 0.1, 3.65, 'vidrio', 0x7d898c);
  pano('izq', -0.49, -0.06, Y0 + 0.1, Y1 - 0.1, 3.59, 'vidrio', 0x7d898c);
  caja(0.2, 0.24, Y0 + 0.03, Y1 - 0.03, -0.45, 0, 'metal', 0x7b8285);
  pano('izq', -0.39, -0.06, Y0 + 0.1, Y1 - 0.1, 0.19, 'vidrio', 0x7d898c);
  // sill and lintel
  caja(0.15, 7.5, Y0 - 0.09, Y0, -0.09, 0.05, 'concreto', 0x94745f);
  caja(0, W, 6.52, 6.7, -0.05, 0.05, 'concreto', 0x7d7972);
  // right end pier
  caja(7.68, W, 4.22, 6.7, -0.05, 0.1, 'concreto', 0xa39d93);

  // ---------- S.E.A. sign ----------
  const S = -0.13;
  caja(4.3, 7.05, 4.25, 5.17, -0.12, 0, 'liso', 0x17191a);
  const yel = (a, b, c, d) => pano('frente', a, b, c, d, S, 'liso', YEL);
  // engine silhouette
  yel(5.13, 6.02, 4.4, 4.9);
  yel(5.32, 5.82, 4.9, 4.97);
  yel(5.5, 5.64, 4.97, 5.05);
  yel(5.34, 5.8, 5.05, 5.11);
  yel(5.03, 5.13, 4.6, 4.7);
  yel(4.97, 5.03, 4.48, 4.82);
  yel(6.02, 6.12, 4.54, 4.78);
  yel(6.12, 6.19, 4.44, 4.88);
  yel(5.25, 5.85, 4.34, 4.4);
  aviso('frente', 5.2, 5.95, 4.6, 4.86, -0.14, 'S.E.A.', { fondo: 0x17191a, tinta: 0xe3d433 });
  aviso('frente', 5.2, 5.95, 4.45, 4.59, -0.14, 'SERVICIO', { fondo: 0x17191a, tinta: 0xe3d433 });
  // small text lines at the left
  for (let i = 0; i < 5; i++) {
    const s = (i % 2) * 0.05;
    yel(4.38 + s, 4.9 - s, 4.84 - i * 0.075, 4.875 - i * 0.075);
  }
  yel(4.38, 4.95, 4.39, 4.42);
  yel(4.38, 4.9, 4.32, 4.35);
  // car brand logos
  const logo = (x, y, c) => {
    pano('frente', x - 0.085, x + 0.085, y - 0.05, y + 0.05, S, 'liso', c);
    pano('frente', x - 0.045, x + 0.045, y - 0.02, y + 0.02, -0.14, 'liso', 0x33383c);
  };
  logo(4.47, 5.03, 0xd8dcdf);
  logo(4.69, 5.03, 0xc23a32);
  logo(4.91, 5.03, 0xd9b545);
  const lc = [0xe2e4e4, 0xd8dcdf, 0xc8443c, 0x7f9fc4];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++)
    logo(6.38 + i * 0.24, 5.03 - j * 0.2, lc[(i + j * 2) % 4]);

  // ---------- roof: light sheet with thin projecting edge ----------
  caja(0, W, 6.7, 6.86, -0.25, D, 'concreto', 0xb9beba);
  pano('frente', 0, W, 6.72, 6.84, -0.26, 'metal', 0xc5cbc8);
  cuad([0, 6.69, -0.25], [W, 6.69, -0.25], [W, 6.69, 0], [0, 6.69, 0], 'concreto', 0x6f706c);
  const ZM = 12.2, YR = 7.2;
  inclinado(0, W, 6.87, -0.2, YR, ZM, 'metal', ROOF);
  inclinado(0, W, YR, ZM, 6.87, D, 'metal', ROOF);
  for (const x of [0, W])
    cuad([x, 6.86, -0.2], [x, 6.86, D], [x, YR, ZM], [x, YR, ZM], 'ladrillo', BRICK2);
  // sheet seams and translucent sheets
  for (let i = 1; i < 10; i++) {
    const x = i * W / 10;
    inclinado(x - 0.025, x + 0.025, 6.885, -0.2, YR + 0.015, ZM, 'metal', 0x8b908e);
    inclinado(x - 0.025, x + 0.025, YR + 0.015, ZM, 6.885, D, 'metal', 0x8b908e);
  }
  for (const x of [1.7, 5.65]) {
    inclinado(x, x + 0.6, 7.03, 5, 7.14, 9, 'liso', 0xd3dcda);
    inclinado(x, x + 0.6, 7.14, 15.5, 7.03, 19.5, 'liso', 0xd3dcda);
  }
  // dark rooftop box seen behind the front edge
  caja(1.9, 3.7, 6.8, 7.75, 3.2, 4.6, 'metal', 0x2f3030);

  // ---------- party walls: concrete frame over brick ----------
  for (let k = 0; k <= 5; k++) {
    const z0 = k === 0 ? 0.6 : k * 4.84 - 0.15, z1 = z0 + 0.3;
    pano('izq', z0, Math.min(z1, D), 0, 6.7, -0.0 + 0.0 - 0.0, 'concreto', 0x948e85);
    pano('der', z0, Math.min(z1, D), 0, 6.7, W, 'concreto', 0x948e85);
  }

  // ---------- back ----------
  caja(0, W, 3.6, 3.9, D - 0.1, D, 'concreto', 0x8a857d);
  for (const x of [0.9, 3.15, 5.4])
    ventana('fondo', x, x + 1.6, 4.9, 6.1, D - 0.07, { vidrio: GLASS, marco: WOOD, nx: 2 });
  pano('fondo', 3.4, 4.4, 0, 2.2, D, 'metal', GATE_D);
}
