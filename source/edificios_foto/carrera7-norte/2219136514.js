export const medidas = { ancho: 5.3, fondo: 5.6, alto: 3.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x96624c, CAP = 0xb3aca0, STEEL = 0xa9adad, CREAM = 0xd2c8a8;
  const PANEL = 0xb5b4aa, DARK = 0x25282a, GLASS = 0x46565e;
  const H = 2.6, F = 1.3, B = 5.6, X = 2.8;
  // oblique left boundary of the lot
  const lx = z => 0.8 * (z - 0.5) / 5.1 + 0.01;

  // ---- brick hut: solid core plus oblique left wedge ----
  caja(0.8, X, 0, H, F, B, 'ladrillo', BRICK);
  pano('frente', lx(F), 0.8, 0, H, F, 'ladrillo', BRICK);
  cuad([lx(F), 0, F], [lx(B - 0.02), 0, B - 0.02], [lx(B - 0.02), H, B - 0.02], [lx(F), H, F], 'ladrillo', BRICK);
  cuad([lx(F), H, F], [0.82, H, F], [0.82, H, B - 0.02], [lx(B - 0.02), H, B - 0.02], 'concreto', 0x8f8b83);
  techo(0.8, X, F, B, H + 0.01, 'concreto', 0x8f8b83);

  // parapet coping
  caja(lx(F), X, H, H + 0.14, F, F + 0.16, 'concreto', CAP);
  caja(0.82, X, H, H + 0.14, B - 0.16, B, 'concreto', CAP);
  caja(X - 0.16, X, H, H + 0.14, F + 0.16, B - 0.16, 'concreto', CAP);
  for (let i = 0; i < 6; i++) {
    const z0 = F + 0.16 + i * 0.66, z1 = z0 + 0.66;
    caja(lx(z1), lx(z1) + 0.16, H, H + 0.14, z0, z1, 'concreto', CAP);
  }

  // concrete plinth and lintel band on the front
  caja(lx(F), X, 0, 0.18, F - 0.04, F, 'concreto', 0x8c877e);
  caja(lx(F), X, 2.12, 2.24, F - 0.03, F, 'concreto', CAP);

  // front window, door and parking sign
  ventana('frente', 0.35, 1.55, 0.95, 2.1, F, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  caja(0.28, 1.62, 0.86, 0.95, F - 0.09, F, 'concreto', CAP);
  caja(1.8, 2.62, 0, 2.1, F - 0.05, F, 'metal', DARK);
  ventana('frente', 1.92, 2.5, 1.1, 1.98, F - 0.05, {vidrio: GLASS, marco: 0x3a3d3f, grosor: 0.05, saliente: 0.03});
  caja(2.48, 2.54, 0.95, 1.05, F - 0.1, F - 0.05, 'metal', STEEL);
  caja(2.0, 2.45, 2.26, 2.58, F - 0.05, F, 'metal', 0x17191b);
  aviso('frente', 2.02, 2.43, 2.28, 2.56, F - 0.06, 'P', {fondo: 0x17191b, tinta: 0xffffff});

  // small high window at the back
  ventana('fondo', 1.3, 2.2, 1.5, 2.1, B - 0.06, {vidrio: GLASS, marco: DARK, saliente: 0.03, nx: 2});
  caja(1.2, 2.3, 1.42, 1.5, B - 0.04, B, 'concreto', CAP);

  // ---- steel canopy with translucent enclosure on the right ----
  const Z0 = 0.4, R = 5.28;
  const posts = [Z0, 2.1, 3.8, B - 0.1];
  const top = z => 3.0 - 0.3 * (z - Z0) / (B - Z0);
  for (const z of posts) {
    caja(R - 0.08, R, 0, top(z) - 0.06, z, z + 0.08, 'metal', CREAM);
    caja(X, X + 0.08, 0, top(z) - 0.06, z, z + 0.08, 'metal', CREAM);
    caja(X, R, top(z) - 0.16, top(z) - 0.06, z, z + 0.08, 'metal', CREAM);
  }
  // sloping roof sheet, its underside and edges
  const t0 = top(Z0), t1 = top(B);
  inclinado(X, R, t0, Z0, t1, B, 'metal', 0xc9c6ba);
  cuad([X, t0 - 0.06, Z0], [R, t0 - 0.06, Z0], [R, t1 - 0.06, B], [X, t1 - 0.06, B], 'metal', 0xaaa79b);
  for (const x of [X, R]) {
    cuad([x, t0 - 0.16, Z0], [x, t1 - 0.16, B], [x, t1, B], [x, t0, Z0], 'metal', CREAM);
  }
  caja(X, R, t0 - 0.18, t0 + 0.02, Z0 - 0.05, Z0 + 0.02, 'metal', CREAM);
  caja(X, R, t1 - 0.16, t1, B - 0.04, B, 'metal', CREAM);
  // corrugation ribs
  for (let i = 1; i < 8; i++) {
    const x = X + i * (R - X) / 8;
    cuad([x - 0.02, t0 + 0.02, Z0], [x + 0.02, t0 + 0.02, Z0], [x + 0.02, t1 + 0.02, B], [x - 0.02, t1 + 0.02, B], 'metal', 0xdedbd0);
  }
  // concrete floor
  caja(X, R, 0, 0.06, Z0, B, 'concreto', 0x99958c);
  // side and rear panels
  for (let i = 0; i < 3; i++) {
    const a = posts[i] + 0.08, b = posts[i + 1];
    caja(R - 0.06, R - 0.02, 0.06, top(b) - 0.1, a, b, 'liso', PANEL);
    caja(R - 0.07, R, 1.15, 1.21, a, b, 'metal', CREAM);
  }
  caja(X + 0.08, R - 0.08, 0.06, t1 - 0.1, B - 0.08, B - 0.04, 'liso', PANEL);
  caja(X + 0.08, R - 0.08, 1.15, 1.21, B - 0.09, B - 0.01, 'metal', CREAM);
  // recessed translucent front screen
  const S = 0.95;
  caja(X, R - 0.06, 0.06, 0.5, S, S + 0.06, 'liso', PANEL);
  rejilla(X + 0.04, R - 0.08, 0.5, 2.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, S + 0.03, {vidrio: 0x9da6a5, marco: CREAM, grosor: 0.05, saliente: 0.04, ny: 2});
  }, {margenX: 0, margenY: 0});
  caja(X, R - 0.06, 2.5, top(S) - 0.06, S, S + 0.06, 'liso', PANEL);

  // ---- galvanised security fence in front of the brick hut ----
  const FZ = 0.52;
  for (let i = 0; i < 4; i++) {
    const x = 0.04 + i * 0.9;
    caja(x, x + 0.06, 0, 2.2, FZ, FZ + 0.06, 'metal', STEEL);
    // angled barbed-wire arm
    cuad([x, 2.16, FZ + 0.03], [x + 0.06, 2.16, FZ + 0.03], [x + 0.06, 2.45, FZ + 0.27], [x, 2.45, FZ + 0.27], 'metal', STEEL);
  }
  for (const y of [0.12, 1.1, 2.08]) {
    caja(0.04, X, y, y + 0.05, FZ, FZ + 0.05, 'metal', STEEL);
  }
  for (let i = 1; i < 18; i++) {
    const x = 0.04 + i * 0.15;
    caja(x, x + 0.012, 0.12, 2.1, FZ + 0.02, FZ + 0.032, 'metal', STEEL);
  }
  // left return of the fence, tied into the brick wall
  for (const y of [0.12, 1.1, 2.08]) {
    caja(0.14, 0.18, y, y + 0.05, FZ, F + 0.02, 'metal', STEEL);
  }
}
