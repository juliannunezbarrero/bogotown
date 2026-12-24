export const medidas = { ancho: 20.8, fondo: 15.1, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa4532f, BRICKD = 0x8a4226, WHITE = 0xd9d8d2, SHOP = 0xe6e4dd;
  const RED = 0x8c2f30, BROWN = 0x54362a, YEL = 0xf3b911, DARK = 0x2a2b2d;
  const GLASS = 0x4a555c, ROOF = 0xb9b7ae, GREY = 0x9b9b96;

  // ---------- LEFT: brick and yellow shop (Energiteca) ----------
  caja(0, 9.9, 0, 3.0, 0, 4.0, 'liso', SHOP);
  caja(0, 9.9, 3.0, 6.3, 0, 4.0, 'ladrillo', BRICK);
  techo(0.2, 9.7, 0.2, 3.8, 6.32, 'concreto', 0x8d8a83);
  // parapets
  caja(0, 7.2, 6.3, 6.65, 0, 0.2, 'ladrillo', BRICK);
  caja(0, 9.9, 6.3, 6.65, 3.8, 4.0, 'ladrillo', BRICK);
  caja(0, 0.2, 6.3, 6.65, 0.2, 3.8, 'ladrillo', BRICK);
  caja(9.7, 9.9, 6.3, 6.65, 0.6, 3.8, 'ladrillo', BRICK);
  caja(0, 7.2, 6.65, 6.73, -0.05, 0.25, 'concreto', 0x9a6a50);

  // brick plinth, broken at the entrance
  caja(0, 2.3, 0, 0.5, -0.06, 0, 'ladrillo', BRICKD);
  caja(4.4, 6.9, 0, 0.5, -0.06, 0, 'ladrillo', BRICKD);
  caja(9.1, 9.9, 0, 0.5, -0.06, 0, 'ladrillo', BRICKD);

  // shopfronts with security lattice
  ventana('frente', 0.35, 2.05, 0.55, 2.75, 0, {vidrio: GLASS, marco: 0x8b8d8e, nx: 6, ny: 7});
  ventana('frente', 2.45, 4.3, 0.05, 2.75, 0, {vidrio: 0x5d6a70, marco: 0xc9cbca, nx: 3, ny: 2});
  ventana('frente', 4.7, 6.5, 0.55, 2.75, 0, {vidrio: GLASS, marco: 0x8b8d8e, nx: 6, ny: 7});
  ventana('frente', 7.0, 9.0, 0.05, 2.75, 0, {vidrio: 0x3b4246, marco: 0x7d7f80, nx: 7, ny: 8});

  // yellow sign fascia
  caja(0, 9.9, 3.0, 4.2, -0.25, 0, 'liso', YEL);
  caja(0, 9.9, 2.93, 3.0, -0.28, 0, 'liso', 0xd8d4c8);
  caja(0, 9.9, 4.2, 4.27, -0.28, 0, 'metal', 0x6d5a35);
  aviso('frente', 4.0, 8.6, 3.2, 4.0, -0.265, 'ENERGITECA', {fondo: YEL, tinta: 0x25262b});
  pano('frente', 0.2, 3.7, 3.57, 3.62, -0.262, 'liso', DARK);
  // blue swoosh and orange dot of the logo
  {
    const pts = [[5.0,3.22],[5.05,3.5],[5.3,3.74],[5.7,3.93],[6.2,4.04],[6.75,4.06]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      cuad([a[0], a[1], -0.28], [b[0], b[1], -0.28], [b[0] + 0.03, b[1] - 0.06, -0.28], [a[0] + 0.05, a[1] - 0.05, -0.28], 'liso', 0x24489a);
    }
    pano('frente', 6.75, 6.92, 3.95, 4.12, -0.28, 'liso', 0xd9482a);
  }

  // upper windows with white bars
  const barred = (a0, a1) => {
    const m = (a0 + a1) / 2;
    ventana('frente', a0, m - 0.08, 4.5, 6.0, 0, {vidrio: 0x3d464b, marco: 0x4a3b34, nx: 2, ny: 1});
    ventana('frente', m + 0.08, a1, 4.5, 6.0, 0, {vidrio: 0x3d464b, marco: 0x4a3b34, nx: 2, ny: 1});
    for (let x = a0 + 0.1; x < a1; x += 0.19) caja(x, x + 0.025, 4.45, 6.05, -0.12, -0.09, 'metal', 0xc9c6bd);
    for (const y of [4.45, 5.25, 6.02]) caja(a0, a1, y, y + 0.03, -0.12, 0, 'metal', 0xc9c6bd);
  };
  barred(0.7, 3.4);
  barred(4.3, 7.0);

  // projecting brick tower with a real round opening
  {
    const x0 = 7.2, x1 = 9.9, zf = -0.5, zb = 0.6, cx = 8.75, cy = 7.2, h = 0.7, r = 0.5;
    caja(x0, x1, 4.6, 6.5, zf, zb, 'ladrillo', BRICK);
    // tapered underside
    cuad([x0, 4.27, -0.25], [x1, 4.27, -0.25], [x1, 4.6, zf], [x0, 4.6, zf], 'ladrillo', BRICKD);
    cuad([x0, 4.27, 0], [x0, 4.27, -0.25], [x0, 4.6, zf], [x0, 4.6, 0], 'ladrillo', BRICKD);
    cuad([x1, 4.27, 0], [x1, 4.27, -0.25], [x1, 4.6, zf], [x1, 4.6, 0], 'ladrillo', BRICKD);
    caja(x0, cx - h, 6.5, 7.9, zf, zb, 'ladrillo', BRICK);
    caja(cx + h, x1, 6.5, 7.9, zf, zb, 'ladrillo', BRICK);
    caja(x0, x1, 7.9, 8.14, zf, zb, 'ladrillo', BRICK);
    caja(x0, x1, 8.14, 8.2, zf - 0.03, zb + 0.03, 'concreto', 0x94583f);
    const n = 24;
    const P = (i) => {
      const t = i * 2 * Math.PI / n, c = Math.cos(t), s = Math.sin(t);
      const k = h / Math.max(Math.abs(c), Math.abs(s));
      return [cx + r * c, cy + r * s, cx + k * c, cy + k * s];
    };
    for (let i = 0; i < n; i++) {
      const a = P(i), b = P(i + 1);
      for (const z of [zf, zb]) cuad([a[0], a[1], z], [b[0], b[1], z], [b[2], b[3], z], [a[2], a[3], z], 'ladrillo', BRICK);
      cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], zb], [a[0], a[1], zb], 'liso', 0xc9bfb2);
    }
  }

  // roof water tanks
  for (const cx of [3.3, 4.7]) {
    const cz = 2.7, r = 0.55, y0 = 6.3, y1 = 7.4, q = [];
    for (let i = 0; i < 8; i++) {
      const t = (i + 0.5) * Math.PI / 4;
      q.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]);
    }
    for (let i = 0; i < 8; i++) {
      const a = q[i], b = q[(i + 1) % 8];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'concreto', 0xa7a59d);
    }
    const T = (i) => [q[i][0], y1, q[i][1]];
    cuad(T(0), T(1), T(2), T(3), 'concreto', 0x8f8d86);
    cuad(T(0), T(3), T(4), T(7), 'concreto', 0x8f8d86);
    cuad(T(4), T(5), T(6), T(7), 'concreto', 0x8f8d86);
  }
  // rear of the shop
  ventana('fondo', 1.2, 2.8, 4.5, 5.7, 4.0, {vidrio: GLASS, marco: BROWN, nx: 2});
  ventana('fondo', 5.2, 6.8, 4.5, 5.7, 4.0, {vidrio: GLASS, marco: BROWN, nx: 2});
  pano('fondo', 3.5, 4.4, 0, 2.1, 4.02, 'metal', 0x6b6d6c);

  // ---------- RIGHT: white two-storey house, front body ----------
  const X0 = 9.9, X1 = 17.0, ZB = 15.0;
  caja(X0, X1, 0, 6.1, 0, ZB, 'concreto', WHITE);
  // low gabled sheet roof
  inclinado(X0, X1, 6.22, -0.3, 7.15, 7.5, 'metal', ROOF);
  inclinado(X0, X1, 7.15, 7.5, 6.15, ZB, 'metal', ROOF);
  for (const x of [X0, X1]) cuad([x, 6.1, 0], [x, 7.15, 7.5], [x, 6.1, ZB], [x, 6.0, 7.5], 'concreto', WHITE);
  for (let i = 1; i < 10; i++) {
    const x = X0 + i * (X1 - X0) / 10;
    cuad([x - 0.03, 6.24, -0.3], [x + 0.03, 6.24, -0.3], [x + 0.03, 7.17, 7.5], [x - 0.03, 7.17, 7.5], 'metal', 0x9d9b93);
  }
  caja(X0, X1, 6.06, 6.22, -0.3, 0.05, 'liso', 0x77706a);

  // red band between floors
  caja(X0, X1, 2.93, 3.2, -0.12, 0, 'liso', RED);
  // upper window: brown timber, four panes
  ventana('frente', 11.9, 15.25, 3.95, 5.6, 0, {vidrio: 0x59636a, marco: BROWN, grosor: 0.13, saliente: 0.09, nx: 4, ny: 1});
  caja(11.8, 15.35, 3.84, 3.95, -0.14, 0, 'liso', BROWN);
  // ground floor
  pano('frente', 10.25, 11.25, 0, 2.4, -0.02, 'metal', BROWN);
  caja(10.15, 10.25, 0, 2.5, -0.06, 0, 'liso', 0x3f2a22);
  caja(11.25, 11.35, 0, 2.5, -0.06, 0, 'liso', 0x3f2a22);
  caja(10.15, 11.35, 2.4, 2.5, -0.06, 0, 'liso', 0x3f2a22);
  for (const w of [[11.8, 13.9], [14.2, 16.4]]) {
    ventana('frente', w[0], w[1], 0.75, 2.65, 0, {vidrio: 0x3b4145, marco: BROWN, grosor: 0.1, nx: 3, ny: 1});
    for (let x = w[0] + 0.12; x < w[1]; x += 0.17) caja(x, x + 0.025, 0.72, 2.68, -0.12, -0.09, 'metal', 0x4a3028);
    for (const y of [0.72, 1.7, 2.65]) caja(w[0], w[1], y, y + 0.03, -0.12, 0, 'metal', 0x4a3028);
  }
  caja(11.4, X1, 0, 0.3, -0.04, 0, 'concreto', GREY);

  // ---------- RIGHT: recessed wing with garage ----------
  const ZR = 2.5, X2 = 20.8;
  caja(X1, X2, 0, 5.8, ZR, 8.3, 'concreto', WHITE);
  inclinado(X1, X2, 5.92, ZR - 0.3, 6.45, 8.3, 'metal', 0xc6c4bb);
  caja(X1, X2, 5.76, 5.92, ZR - 0.3, ZR + 0.05, 'liso', 0x77706a);
  cuad([X2, 5.8, ZR], [X2, 5.94, ZR], [X2, 6.45, 8.3], [X2, 5.8, 8.3], 'concreto', WHITE);
  pano('fondo', X1, X2, 5.8, 6.45, 8.3, 'concreto', WHITE);
  caja(X1, X2, 2.9, 3.17, ZR - 0.12, ZR, 'liso', RED);
  ventana('frente', 17.2, 20.1, 3.9, 5.45, ZR, {vidrio: 0x59636a, marco: BROWN, grosor: 0.13, saliente: 0.09, nx: 4, ny: 1});
  caja(17.1, 20.2, 3.79, 3.9, ZR - 0.14, ZR, 'liso', BROWN);
  // reddish brown garage gate
  caja(17.2, 20.6, 0, 2.7, ZR - 0.05, ZR, 'metal', 0x6b3527);
  for (let i = 0; i <= 14; i++) {
    const x = 17.2 + i * 3.35 / 14;
    caja(x, x + 0.05, 0, 2.7, ZR - 0.09, ZR - 0.05, 'metal', 0x4e271e);
  }
  for (const y of [0.08, 1.35, 2.6]) caja(17.2, 20.6, y, y + 0.07, ZR - 0.1, ZR - 0.05, 'metal', 0x4e271e);

  // rear strip up to the lot's back wing
  caja(X1, 18.2, 0, 5.8, 8.3, ZB, 'concreto', WHITE);
  techo(X1, 18.2, 8.3, ZB, 5.82, 'metal', ROOF);

  // ---------- inferred rear elevations ----------
  for (const y of [1.0, 4.0]) {
    ventana('fondo', 11.0, 12.8, y, y + 1.4, ZB, {vidrio: GLASS, marco: BROWN, nx: 3});
    ventana('fondo', 14.8, 16.6, y, y + 1.4, ZB, {vidrio: GLASS, marco: BROWN, nx: 3});
    ventana('der', 10.0, 11.4, y, y + 1.3, 18.2, {vidrio: GLASS, marco: BROWN, nx: 2});
    ventana('der', 12.6, 14.0, y, y + 1.3, 18.2, {vidrio: GLASS, marco: BROWN, nx: 2});
  }
  pano('fondo', 13.3, 14.2, 0, 2.1, ZB + 0.02, 'metal', BROWN);
  ventana('fondo', 18.9, 20.2, 4.0, 5.2, 8.3, {vidrio: GLASS, marco: BROWN, nx: 2});
  ventana('izq', 7.0, 8.4, 4.0, 5.3, X0, {vidrio: GLASS, marco: BROWN, nx: 2});
  ventana('izq', 11.0, 12.4, 4.0, 5.3, X0, {vidrio: GLASS, marco: BROWN, nx: 2});
}
