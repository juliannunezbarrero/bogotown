export const medidas = { ancho: 13.1, fondo: 21.4, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WHITE = 0xdedcd6, CREAM = 0xd3cfc3, PINK = 0xd3aecb, PINK2 = 0xc995c0, GREY = 0x9b9c9c;
  const STEEL = 0xb4b7b8, BLACK = 0x1c1c1f, DARK = 0x2a2a2c, GLASS = 0x5d6b70, GREEN = 0x5f9e3f;

  // ---------- helpers ----------
  // corrugated / tiled sloped roof
  function onda(x0, x1, y0, z0, y1, z1, paso, amp, mat, c1, c2) {
    const n = Math.max(1, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      cuad([a, y0, z0], [m, y0 + amp, z0], [m, y1 + amp, z1], [a, y1, z1], mat, c1);
      cuad([m, y0 + amp, z0], [b, y0, z0], [b, y1, z1], [m, y1 + amp, z1], mat, c2);
    }
  }
  // stroke on a front plane
  function trazo(xa, ya, xb, yb, z, g, color) {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', color);
  }
  // diamond security grille; eje 'x' = front plane, eje 'z' = side plane
  function reja(eje, a0, a1, y0, y1, p, nx, ny) {
    const w = (a1 - a0) / nx, h = (y1 - y0) / ny, g = 0.014, c = 0xe6e3e2;
    const P = (a, y) => eje === 'x' ? [a, y, p] : [p, y, a];
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const a = a0 + i * w, b = a + w, u = y0 + j * h, v = u + h;
      cuad(P(a, u - g), P(b, v - g), P(b, v + g), P(a, u + g), 'liso', c);
      cuad(P(a, v - g), P(b, u - g), P(b, u + g), P(a, v + g), 'liso', c);
    }
  }

  // ---------- left block: white, two storeys, on the street line ----------
  caja(0.1, 5.1, 0, 2.7, 0.35, 11, 'liso', WHITE);
  caja(0.1, 5.1, 2.55, 5.5, 0.1, 11, 'liso', WHITE);
  caja(0.1, 0.6, 0, 2.6, 0.1, 0.4, 'liso', WHITE);
  caja(4.7, 5.1, 0, 2.6, 0.1, 0.4, 'liso', WHITE);
  caja(0.05, 5.15, 5.5, 5.65, 0, 11, 'liso', 0xc9c7c0);
  techo(0.1, 5.1, 0.1, 11, 5.66, 'concreto', 0x8e8b85);
  ventana('frente', 0.4, 2.3, 3.65, 5.3, 0.1, {vidrio: GLASS, marco: 0xeeeeec, nx: 2, ny: 1});
  ventana('frente', 2.75, 4.9, 3.65, 5.3, 0.1, {vidrio: GLASS, marco: 0xeeeeec, nx: 2, ny: 1});

  // black gate
  pano('frente', 0.6, 4.7, 0, 2.55, 0.33, 'liso', DARK);
  pano('frente', 0.75, 1.3, 0.55, 2.0, 0.31, 'liso', 0xc9cbcb);
  pano('frente', 3.4, 4.0, 0.5, 2.1, 0.31, 'liso', 0xc9cbcb);
  for (let i = 0; i <= 34; i++) {
    const x = 0.6 + i * 4.06 / 34;
    caja(x, x + 0.04, 0.05, 2.5, 0.2, 0.24, 'metal', BLACK);
  }
  for (const y of [0.05, 0.45, 2.1, 2.45]) caja(0.6, 4.7, y, y + 0.06, 0.18, 0.33, 'metal', BLACK);
  for (const x of [0.6, 1.6, 2.62, 3.65, 4.62]) caja(x, x + 0.08, 0, 2.55, 0.17, 0.33, 'metal', BLACK);
  // hanging green banner
  caja(2.35, 3.1, 0.75, 2.25, 0.13, 0.19, 'liso', GREEN);
  aviso('frente', 2.4, 3.05, 1.75, 2.1, 0.12, 'GOLD STAR JC', {fondo: GREEN, tinta: 0xffffff});
  aviso('frente', 2.4, 3.05, 1.3, 1.6, 0.12, 'CARNES', {fondo: GREEN, tinta: 0xffffff});
  aviso('frente', 2.4, 3.05, 0.9, 1.15, 0.12, 'DOMICILIOS', {fondo: GREEN, tinta: 0xffffff});
  // blue notice on the pillar
  aviso('frente', 4.75, 5.05, 1.1, 1.65, 0.08, 'AVISO', {fondo: 0x2f62a8, tinta: 0xffffff});
  // white awning under the sign
  inclinado(0.5, 3.4, 2.42, -0.35, 2.62, 0.1, 'liso', 0xe4e2dc);
  // Gold Star sign
  caja(0.1, 5.0, 2.62, 3.5, -0.18, 0.12, 'liso', GREEN);
  aviso('frente', 0.25, 1.15, 2.76, 3.36, -0.2, 'GOLD STAR', {fondo: 0xf0f0ea, tinta: 0xc52a2f});
  aviso('frente', 1.3, 3.4, 2.82, 3.22, -0.2, 'GOLD STAR J.C', {fondo: GREEN, tinta: 0xffffff});
  aviso('frente', 1.35, 2.2, 3.26, 3.43, -0.2, 'CARNES', {fondo: GREEN, tinta: 0xffffff});
  aviso('frente', 1.9, 3.1, 2.66, 2.79, -0.2, 'DOMICILIOS', {fondo: GREEN, tinta: 0xffffff});
  aviso('frente', 3.55, 4.75, 3.07, 3.38, -0.2, "PA' LAS", {fondo: 0xd63a35, tinta: 0xffffff});
  aviso('frente', 3.55, 4.75, 2.74, 3.04, -0.2, 'QUE SEA', {fondo: GREEN, tinta: 0xffffff});

  // rooftop sign
  for (const x of [1.0, 2.2, 3.4, 4.6]) {
    caja(x, x + 0.06, 5.6, 6.6, 0.42, 0.48, 'metal', 0x6d5a52);
    cuad([x, 6.4, 0.46], [x + 0.05, 6.4, 0.46], [x + 0.05, 5.62, 1.2], [x, 5.62, 1.2], 'metal', 0x6d5a52);
  }
  caja(0.7, 4.95, 5.85, 6.75, 0.3, 0.43, 'liso', 0xb98f7e);
  aviso('frente', 0.85, 4.8, 6.15, 6.68, 0.28, 'Margarita Olarte', {fondo: 0xb98f7e, tinta: 0xf5f1ec});
  aviso('frente', 3.2, 4.8, 5.9, 6.12, 0.28, 'CASA DE NOVIAS', {fondo: 0xb98f7e, tinta: 0xf5f1ec});

  // left side: downpipes and small windows
  caja(0.02, 0.1, 0, 5.5, 0.7, 0.78, 'metal', 0xd2d2ce);
  caja(0.02, 0.1, 0, 5.5, 0.95, 1.03, 'metal', 0xd2d2ce);
  ventana('izq', 3.2, 4.6, 3.7, 4.9, 0.1, {vidrio: GLASS, marco: 0xeeeeec, nx: 2});
  ventana('izq', 7.2, 8.6, 3.7, 4.9, 0.1, {vidrio: GLASS, marco: 0xeeeeec, nx: 2});

  // ---------- covered front yard / pink garage ----------
  caja(5.1, 13.1, 0, 2.9, 0.4, 8.4, 'liso', PINK);
  caja(5.1, 5.6, 0, 2.95, 0, 0.45, 'liso', PINK);
  caja(11.9, 13.1, 0, 2.95, 0, 0.45, 'liso', PINK);
  caja(5.6, 11.9, 2.55, 2.95, 0, 0.45, 'liso', PINK);
  pano('frente', 5.6, 11.9, 0, 2.55, 0.38, 'liso', 0x3a3938);
  // things seen behind the bars
  pano('frente', 5.65, 7.9, 1.95, 2.5, 0.36, 'liso', 0xbfc1bf);
  pano('frente', 5.65, 7.6, 0.1, 1.9, 0.36, 'liso', 0x77756f);
  pano('frente', 8.5, 9.7, 0.2, 1.45, 0.36, 'liso', 0x35608f);
  pano('frente', 9.9, 10.6, 0.15, 1.35, 0.36, 'liso', 0xb5633a);
  // gate frame: six equal bays
  const B = 6.3 / 6;
  caja(5.6, 11.9, 2.46, 2.55, 0.08, 0.38, 'metal', STEEL);
  caja(5.6, 11.9, 0.03, 0.12, 0.08, 0.38, 'metal', STEEL);
  for (let i = 0; i <= 6; i++) {
    const x = Math.min(11.82, 5.6 + i * B);
    caja(x, x + 0.08, 0, 2.55, 0.06, 0.38, 'metal', 0xa5a8aa);
  }
  for (let i = 0; i < 5; i++) {
    const x = 5.6 + i * B;
    for (let k = 1; k < 7; k++) {
      const s = x + 0.04 + k * B / 7;
      if (s < 10.62) caja(s - 0.025, s + 0.025, 0.1, 2.5, 0.12, 0.17, 'metal', 0xc3c5c4);
    }
    const yb = i % 2 ? 1.65 : 0.5;
    caja(x + 0.08, Math.min(x + B, 10.65), yb, yb + 0.05, 0.1, 0.18, 'metal', STEEL);
  }
  // solid ribbed sheet on the right
  caja(10.62, 11.84, 0.1, 2.48, 0.16, 0.38, 'metal', 0xc6c8c6);
  for (let k = 0; k < 9; k++) {
    const s = 10.68 + k * 0.13;
    caja(s, s + 0.05, 0.12, 2.46, 0.12, 0.17, 'metal', 0xd6d7d4);
  }
  // little yellow marks on the lintel
  pano('frente', 7.4, 7.52, 2.68, 2.8, -0.01, 'liso', 0xd0a640);
  pano('frente', 9.3, 9.42, 2.7, 2.82, -0.01, 'liso', 0xd0a640);
  // graffiti on the right pillar
  const G = [[12.15, 2.0, 12.3, 1.75], [12.3, 1.75, 12.65, 2.02], [12.65, 2.02, 12.2, 1.4], [12.2, 1.4, 12.45, 1.5],
    [12.45, 1.5, 12.7, 1.35], [12.45, 1.3, 12.43, 0.8], [12.45, 0.75, 12.6, 0.62], [12.6, 0.62, 12.45, 0.48],
    [12.45, 0.48, 12.3, 0.62], [12.3, 0.62, 12.45, 0.75], [12.45, 0.48, 12.66, 0.28], [12.66, 0.28, 12.45, 0.08],
    [12.45, 0.08, 12.24, 0.28], [12.24, 0.28, 12.45, 0.48], [12.24, 0.28, 12.66, 0.28]];
  for (const g of G) trazo(g[0], g[1], g[2], g[3], -0.012, 0.035, 0x29262b);

  // corrugated cement roof with wavy eave
  const yr = z => 2.96 + 0.04 * (z + 0.28);
  onda(5.1, 9.1, yr(-0.28), -0.28, yr(5.55), 5.55, 0.25, 0.075, 'concreto', 0xb9b3aa, 0xa39d95);
  onda(9.1, 13.1, yr(-0.28), -0.28, yr(8.4), 8.4, 0.25, 0.075, 'concreto', 0xb9b3aa, 0xa39d95);
  cuad([13.09, 2.85, 0], [13.09, 2.85, 8.4], [13.09, yr(8.4), 8.4], [13.09, yr(0), 0], 'liso', PINK);
  // black tarpaulin over the junction
  cuad([4.8, 3.12, -0.32], [5.8, 3.2, -0.36], [6.0, 3.28, 1.4], [5.1, 3.3, 1.4], 'liso', 0x34373a);
  cuad([5.8, 3.2, -0.36], [7.1, 3.07, -0.32], [7.0, 3.14, 1.1], [6.0, 3.28, 1.4], 'liso', 0x45494b);
  cuad([4.8, 3.12, -0.32], [5.8, 3.2, -0.36], [5.7, 2.86, -0.34], [4.95, 2.8, -0.3], 'liso', 0x2b2e30);
  cuad([5.8, 3.2, -0.36], [7.1, 3.07, -0.32], [6.6, 2.94, -0.33], [5.7, 2.86, -0.34], 'liso', 0x3a3d40);

  // ---------- cream volume, set back ----------
  caja(5.1, 9.1, 0, 5.4, 5.5, 19.2, 'liso', CREAM);
  pano('der', 5.5, 8.4, 2.95, 5.4, 9.11, 'liso', PINK);
  caja(5.1, 9.18, 5.4, 5.55, 5.4, 8.5, 'liso', 0xc2bfb6);
  techo(5.1, 9.1, 5.5, 8.4, 5.56, 'concreto', 0x8b8984);
  // projecting corner window with posters and grilles
  caja(6.75, 9.1, 3.42, 3.52, 5.2, 5.5, 'liso', 0xe0dcd8);
  caja(6.75, 9.1, 4.86, 4.94, 5.2, 5.5, 'liso', 0xe0dcd8);
  caja(6.8, 9.05, 3.52, 4.86, 5.32, 5.5, 'liso', 0x4a4a4a);
  ventana('frente', 6.8, 9.05, 3.52, 4.86, 5.32, {vidrio: 0x46525a, marco: 0xe6e2e0});
  pano('frente', 7.25, 8.0, 3.62, 4.78, 5.29, 'liso', 0x8fb9b4);
  pano('frente', 7.55, 8.2, 3.62, 4.2, 5.28, 'liso', 0xd9cfa6);
  pano('frente', 8.2, 8.65, 3.62, 4.72, 5.29, 'liso', 0xc4797c);
  caja(7.17, 7.23, 3.52, 4.86, 5.25, 5.33, 'liso', 0xe6e2e0);
  caja(8.68, 8.74, 3.52, 4.86, 5.25, 5.33, 'liso', 0xe6e2e0);
  reja('x', 6.86, 7.17, 3.58, 4.8, 5.25, 2, 7);
  // side windows on the pink return wall
  ventana('der', 5.6, 6.2, 3.52, 4.86, 9.11, {vidrio: 0x46525a, marco: 0xe6e2e0});
  reja('z', 5.66, 6.14, 3.58, 4.8, 9.18, 3, 7);
  ventana('der', 6.9, 8.0, 3.5, 4.7, 9.11, {vidrio: GLASS, marco: 0xe6e2e0, nx: 2});
  reja('z', 7.5, 7.95, 3.56, 4.64, 9.18, 3, 6);

  // ---------- pink recessed volume ----------
  caja(9.1, 13.1, 0, 5.35, 8.4, 20.9, 'liso', PINK2);
  caja(6.6, 9.1, 0, 5.35, 19.2, 20.9, 'liso', CREAM);
  caja(9.12, 13.1, 5.2, 5.36, 8.12, 8.4, 'liso', 0xb9a9b4);
  ventana('frente', 9.95, 11.95, 3.5, 4.75, 8.4, {vidrio: 0x46525a, marco: 0xe6e2e0});
  caja(9.9, 12.0, 3.4, 3.5, 8.25, 8.4, 'liso', 0xdccbd8);
  pano('frente', 10.45, 11.87, 3.58, 4.67, 8.36, 'liso', 0x4c6a55);
  pano('frente', 10.75, 11.3, 3.6, 4.5, 8.35, 'liso', 0xd9d0b4);
  pano('frente', 11.5, 11.85, 3.6, 4.65, 8.35, 'liso', 0xb2545a);
  caja(10.38, 10.44, 3.5, 4.75, 8.32, 8.4, 'liso', 0xe6e2e0);
  reja('x', 10.02, 10.38, 3.57, 4.68, 8.32, 2, 6);

  // chimney with tan cap
  caja(12.2, 12.92, 2.85, 8.0, 7.65, 8.45, 'concreto', GREY);
  caja(12.13, 12.99, 8.0, 8.2, 7.58, 8.52, 'ladrillo', 0xa68c74);

  // clay tile gable roof
  const zr = 14.4, yR = 7.35;
  onda(6.6, 13.1, 5.35, 8.1, yR, zr, 0.26, 0.08, 'concreto', 0xa3968b, 0x82766e);
  onda(6.6, 13.1, 5.35, 20.95, yR, zr, 0.26, 0.08, 'concreto', 0xa3968b, 0x82766e);
  caja(6.6, 13.1, yR - 0.06, yR + 0.14, zr - 0.12, zr + 0.12, 'concreto', 0x8d7d72);
  for (const x of [6.62, 13.08])
    cuad([x, 5.35, 8.1], [x, yR, zr], [x, 5.35, 20.95], [x, 5.35, zr], 'liso', x > 10 ? PINK2 : CREAM);
  // newer reddish tiles
  const yt = z => 5.35 + (z - 8.1) * (yR - 5.35) / (zr - 8.1) + 0.095;
  for (const t of [[10.0, 9.4], [10.8, 10.2], [11.3, 9.6]])
    inclinado(t[0], t[0] + 0.26, yt(t[1]), t[1], yt(t[1] + 1.3), t[1] + 1.3, 'concreto', 0xa5604c);

  // ---------- rear left wings ----------
  caja(3.25, 5.1, 0, 5.4, 11, 19.1, 'liso', CREAM);
  caja(0.15, 3.25, 0, 5.4, 14.9, 19.0, 'liso', CREAM);
  techo(3.25, 6.6, 11, 19.1, 5.42, 'concreto', 0x8b8984);
  techo(0.15, 3.25, 14.9, 19.0, 5.42, 'concreto', 0x8b8984);
  // weathered brown wall rising above the cream facade
  caja(3.4, 6.55, 5.35, 6.35, 8.2, 10.8, 'ladrillo', 0x8a7162);
  caja(3.35, 6.6, 6.35, 6.43, 8.15, 10.85, 'concreto', 0x77695f);

  // satellite dish
  caja(8.3, 8.36, 5.5, 6.25, 6.7, 6.76, 'metal', 0x6f7173);
  const c = [8.33, 6.25, 6.66], r = 0.42, q = [];
  for (let i = 0; i <= 12; i++) {
    const a = i * Math.PI / 6;
    q.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), c[2] - 0.12 + 0.12 * Math.sin(a)]);
  }
  for (let i = 0; i < 12; i += 2) cuad(c, q[i], q[i + 1], q[i + 2], 'metal', 0x66686b);

  // ---------- rear facade ----------
  for (const y of [0.95, 3.6]) {
    ventana('fondo', 7.2, 8.7, y, y + 1.25, 20.9, {vidrio: GLASS, marco: 0xe2e0dc, nx: 2});
    ventana('fondo', 9.5, 10.9, y, y + 1.25, 20.9, {vidrio: GLASS, marco: 0xe2e0dc, nx: 2});
    ventana('fondo', 11.5, 12.7, y, y + 1.25, 20.9, {vidrio: GLASS, marco: 0xe2e0dc, nx: 2});
    ventana('fondo', 0.8, 2.3, y, y + 1.25, 19.0, {vidrio: GLASS, marco: 0xe2e0dc, nx: 2});
    ventana('fondo', 3.8, 5.0, y, y + 1.25, 19.1, {vidrio: GLASS, marco: 0xe2e0dc, nx: 2});
  }
}
