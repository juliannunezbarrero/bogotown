export const medidas = { ancho: 10.7, fondo: 24.6, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5d43, LAD2 = 0x7d4535, BLA = 0xcbcac6, BAN = 0xbdbcb7, MAR = 0x3f2a24,
        PUE = 0x3a2320, BEI = 0xa89a80, TEJ = 0x8b8b88, VID = 0x8b969b, VOS = 0x3c4447, REJ = 0x2b2523;
  const X = 3.8, H = 5.4;

  // ---------- Brick garage wing: ground floor ----------
  caja(0, X, 0, 2.75, 0.3, 6, 'ladrillo', LAD);
  caja(0, 0.22, 0, 2.75, 0, 0.3, 'ladrillo', LAD);
  caja(3.3, X, 0, 2.75, 0, 0.3, 'ladrillo', LAD);
  caja(0.22, 3.3, 2.45, 2.75, 0, 0.3, 'ladrillo', LAD);
  // projecting beige ledge over the garage door
  caja(0, X + 0.04, 2.6, 2.78, -0.25, 0, 'concreto', BEI);
  cuad([0, 2.6, -0.25], [X + 0.04, 2.6, -0.25], [X + 0.04, 2.6, 0], [0, 2.6, 0], 'liso', 0x6d6353);

  // garage door: four panelled leaves with round peepholes
  caja(0.22, 3.3, 0, 2.45, 0.22, 0.3, 'liso', PUE);
  rejilla(0.22, 3.3, 0, 2.45, 4, 1, (a0, a1) => {
    caja(a0 + 0.02, a0 + 0.09, 0, 2.45, 0.17, 0.22, 'liso', 0x4b302a);
    caja(a1 - 0.09, a1 - 0.02, 0, 2.45, 0.17, 0.22, 'liso', 0x4b302a);
    for (const y of [0.04, 0.95, 1.8, 2.36])
      caja(a0 + 0.09, a1 - 0.09, y, y + 0.08, 0.18, 0.22, 'liso', 0x4b302a);
    const m = (a0 + a1) / 2;
    caja(m - 0.02, m + 0.02, 0.12, 1.8, 0.19, 0.22, 'liso', 0x4b302a);
    for (const c of [m - 0.16, m + 0.16]) {
      const r = 0.085, k = 0.035, y = 2.12, z = 0.21;
      cuad([c - r, y - k, z], [c + r, y - k, z], [c + r, y + k, z], [c - r, y + k, z], 'liso', 0x120d0c);
      cuad([c - r, y + k, z], [c + r, y + k, z], [c + k, y + r, z], [c - k, y + r, z], 'liso', 0x120d0c);
      cuad([c - k, y - r, z], [c + k, y - r, z], [c + r, y - k, z], [c - r, y - k, z], 'liso', 0x120d0c);
    }
  });

  // ---------- Brick wing: upper floor with chamfered corner ----------
  const ax = 3.1, bz = 0.8, dx = X - ax, L = Math.hypot(dx, bz), nx = bz / L, nz = -dx / L;
  const P = (t, y, o) => [ax + t * dx + o * nx, y, t * bz + o * nz];
  const diag = (t0, t1, y0, y1, o, mat, col) =>
    cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), mat, col);
  const tapa = (y, o, mat, col) =>
    cuad(P(0, y, o), P(1, y, o), [ax, y, bz], [ax, y, bz / 2], mat, col);

  caja(0, ax, 2.75, 5.2, 0, 6, 'ladrillo', LAD);
  caja(ax, X, 2.75, 5.2, bz, 6, 'ladrillo', LAD);
  diag(0, 1, 2.75, 5.2, 0, 'ladrillo', LAD);
  // white roof band
  caja(0, ax, 5.2, 5.55, -0.05, 6, 'concreto', BAN);
  caja(ax, X + 0.04, 5.2, 5.55, bz, 6, 'concreto', BAN);
  diag(-0.03, 1.03, 5.2, 5.55, 0.045, 'concreto', BAN);
  tapa(5.55, 0.045, 'concreto', BAN);
  caja(0, ax, 5.55, 5.6, -0.08, 0.12, 'liso', 0x85837e);
  diag(-0.03, 1.03, 5.5, 5.58, 0.065, 'liso', 0x85837e);
  caja(X - 0.12, X + 0.05, 5.55, 5.6, bz, 6, 'liso', 0x85837e);

  // corner window: front part
  ventana('frente', 1.5, 2.05, 4.1, 5.2, 0, {vidrio: VID, marco: MAR, nx: 1, ny: 1});
  ventana('frente', 2.05, ax, 4.1, 5.2, 0, {vidrio: VID, marco: MAR, nx: 1, ny: 1});
  caja(1.5, 2.05, 4.8, 4.86, -0.06, 0, 'liso', MAR);
  // corner window: chamfered part
  diag(0, 1, 4.1, 5.2, 0.02, 'vidrio', VID);
  diag(0, 0.07, 4.1, 5.2, 0.055, 'liso', MAR);
  diag(0.93, 1, 4.1, 5.2, 0.055, 'liso', MAR);
  diag(0, 1, 4.1, 4.17, 0.055, 'liso', MAR);
  diag(0, 1, 5.13, 5.2, 0.055, 'liso', MAR);
  // dark sill wrapping the corner
  caja(1.42, ax, 3.98, 4.1, -0.12, 0, 'liso', 0x33241f);
  diag(-0.04, 1.04, 3.98, 4.1, 0.11, 'liso', 0x33241f);
  cuad(P(0, 4.1, 0), P(1, 4.1, 0), P(1.04, 4.1, 0.11), P(-0.04, 4.1, 0.11), 'liso', 0x33241f);
  cuad(P(0, 3.98, 0), P(1, 3.98, 0), P(1.04, 3.98, 0.11), P(-0.04, 3.98, 0.11), 'liso', 0x33241f);

  // small window on the wing's side wall
  ventana('der', 3.0, 3.5, 1.7, 2.5, X, {vidrio: VOS, marco: MAR, nx: 1, ny: 2, saliente: 0.04});
  // downpipe at the left end
  caja(0.02, 0.1, 2.78, 5.2, -0.07, 0, 'metal', 0x4a3a34);

  // ---------- Main two-storey body ----------
  caja(0, 10.2, 0, H, 6, 14.7, 'concreto', BLA);
  caja(0, 4.2, 0, H, 14.7, 15.88, 'concreto', BLA);

  // white cantilevered upper floor, two staggered planes
  caja(X, 7.3, 2.5, H, 3.9, 6, 'liso', BLA);
  caja(7.3, 10.55, 2.5, H, 4.4, 6, 'liso', BLA);
  cuad([X, 2.5, 3.9], [7.3, 2.5, 3.9], [7.3, 2.5, 5.6], [X, 2.5, 5.6], 'liso', 0x7f7a73);
  cuad([7.3, 2.5, 4.4], [10.55, 2.5, 4.4], [10.55, 2.5, 4.7], [7.3, 2.5, 4.7], 'liso', 0x7f7a73);
  caja(X + 0.05, 7.33, H, H + 0.08, 3.85, 4.1, 'liso', 0x777570);
  caja(7.33, 10.57, H, H + 0.08, 4.35, 4.6, 'liso', 0x777570);
  caja(10.4, 10.57, H, H + 0.08, 4.6, 6, 'liso', 0x777570);
  // weathering streaks
  pano('frente', 5.12, 5.2, 4.75, 5.38, 3.89, 'liso', 0x9b9994);
  pano('frente', 5.2, 5.25, 5.0, 5.38, 3.89, 'liso', 0xaeaca7);
  pano('frente', 9.85, 9.93, 4.7, 5.38, 4.39, 'liso', 0xaeaca7);
  pano('frente', 3.95, 4.0, 4.5, 5.38, 3.89, 'liso', 0xb2b0ab);

  // upper windows: narrow sash with transom + wide pane
  const alta = (a, b, c, p) => {
    ventana('frente', a, b, 3.82, 4.9, p, {vidrio: VID, marco: MAR});
    caja(a, b, 4.6, 4.66, p - 0.06, p, 'liso', MAR);
    ventana('frente', b, c, 3.82, 4.9, p, {vidrio: VID, marco: MAR});
    caja(a - 0.04, c, 3.75, 3.82, p - 0.09, p, 'liso', 0x55443c);
  };
  alta(5.62, 6.12, 7.27, 3.9);
  alta(7.36, 7.9, 9.3, 4.4);
  // house number plate
  caja(4.0, 4.25, 2.56, 2.68, 3.87, 3.9, 'liso', 0x3a3a3a);

  // ---------- Recessed ground floor ----------
  caja(X, 7.3, 0, 2.5, 5.6, 6, 'ladrillo', LAD2);
  caja(7.3, 10.55, 0, 2.5, 4.7, 6, 'ladrillo', LAD2);
  caja(X, 7.3, 0, 0.1, 4.0, 5.6, 'liso', 0x6e3f35);
  // entrance doors in the porch
  caja(4.0, 5.3, 0.1, 2.4, 5.52, 5.6, 'liso', 0x2e1c19);
  for (const x of [4.0, 4.61, 5.22]) caja(x, x + 0.08, 0.1, 2.4, 5.47, 5.52, 'liso', 0x452c26);
  caja(4.08, 5.22, 2.32, 2.4, 5.47, 5.52, 'liso', 0x452c26);
  for (const x of [4.18, 4.79]) {
    caja(x, x + 0.34, 0.35, 1.05, 5.49, 5.52, 'liso', 0x3c2520);
    caja(x, x + 0.34, 1.25, 2.15, 5.49, 5.52, 'liso', 0x3c2520);
  }
  caja(4.57, 4.6, 1.05, 1.25, 5.43, 5.52, 'metal', 0xa08a55);
  // living-room window
  ventana('frente', 5.5, 7.25, 1.2, 2.42, 5.6, {vidrio: VOS, marco: MAR, nx: 4, ny: 1});
  caja(5.45, 7.3, 1.12, 1.2, 5.48, 5.6, 'liso', 0x33241f);
  // right window with grille
  ventana('frente', 7.6, 9.95, 1.65, 2.42, 4.7, {vidrio: VOS, marco: MAR, nx: 4, ny: 1});
  for (let i = 1; i < 16; i++) {
    const x = 7.6 + i * 2.35 / 16;
    caja(x - 0.01, x + 0.01, 1.65, 2.42, 4.63, 4.7, 'metal', REJ);
  }
  caja(7.6, 9.95, 2.02, 2.05, 4.62, 4.7, 'metal', REJ);
  caja(7.55, 10.0, 1.57, 1.65, 4.6, 4.7, 'liso', 0x33241f);

  // ---------- Single-storey rear volumes around the patio ----------
  caja(6.75, 9.94, 0, 2.7, 14.7, 20.65, 'concreto', 0xbfbdb7);
  caja(0.12, 9.75, 0, 2.7, 20.65, 24.42, 'concreto', 0xbfbdb7);
  caja(6.75, 9.94, 2.7, 2.76, 14.7, 20.65, 'concreto', TEJ);
  caja(0.12, 9.75, 2.7, 2.76, 20.65, 24.42, 'concreto', TEJ);

  // rear and patio openings
  ventana('fondo', 4.7, 6.3, 3.7, 4.9, 14.7, {vidrio: VID, marco: MAR, nx: 2});
  ventana('fondo', 7.3, 9.4, 3.7, 4.9, 14.7, {vidrio: VID, marco: MAR, nx: 3});
  ventana('fondo', 1.0, 3.2, 3.7, 4.9, 15.88, {vidrio: VID, marco: MAR, nx: 3});
  ventana('fondo', 0.6, 2.4, 1.0, 2.3, 15.88, {vidrio: VOS, marco: MAR, nx: 2});
  caja(2.9, 3.75, 0, 2.15, 15.88, 15.93, 'liso', PUE);
  ventana('fondo', 4.6, 6.4, 0.9, 2.3, 14.7, {vidrio: VOS, marco: MAR, nx: 3});
  ventana('izq', 15.8, 17.4, 0.9, 2.2, 6.75, {vidrio: VOS, marco: MAR, nx: 2});
  ventana('izq', 18.2, 19.8, 0.9, 2.2, 6.75, {vidrio: VOS, marco: MAR, nx: 2});
  ventana('frente', 0.9, 2.5, 0.9, 2.2, 20.65, {vidrio: VOS, marco: MAR, nx: 2});
  ventana('frente', 4.5, 6.1, 0.9, 2.2, 20.65, {vidrio: VOS, marco: MAR, nx: 2});
  caja(3.1, 3.95, 0, 2.1, 20.6, 20.65, 'liso', PUE);

  // ---------- Roof ----------
  caja(0.15, 10.05, H, H + 0.05, 6, 14.55, 'concreto', TEJ);
  caja(0.15, 4.05, H, H + 0.05, 14.55, 15.75, 'concreto', TEJ);
  for (let i = 0; i < 11; i++)
    caja(0.3 + i * 0.93, 0.36 + i * 0.93, H + 0.05, H + 0.09, 6.1, 14.5, 'concreto', 0x7b7b78);
  // low parapets on the party walls and at the back
  caja(0, 0.15, H, H + 0.2, 6, 15.88, 'concreto', BAN);
  caja(10.05, 10.2, H, H + 0.2, 6, 14.7, 'concreto', BAN);
  caja(4.2, 10.05, H, H + 0.12, 14.55, 14.7, 'concreto', BAN);
  caja(0.15, 4.2, H, H + 0.12, 15.75, 15.88, 'concreto', BAN);
  // skylight
  caja(4.9, 6.3, H, H + 0.25, 10, 11.4, 'concreto', BAN);
  techo(5.0, 6.2, 10.1, 11.3, H + 0.27, 'vidrio', VID);

  // water tanks on a concrete plinth
  caja(7.9, 10.0, H, 5.75, 7.4, 8.6, 'concreto', 0x8f8d88);
  const tanque = (cx, cz, r0, r1, y0, y1, col) => {
    const n = 12, q = (i, r, y) => {
      const a = i * 2 * Math.PI / n;
      return [cx + r * Math.cos(a), y, cz + r * Math.sin(a)];
    };
    for (let i = 0; i < n; i++)
      cuad(q(i, r0, y0), q(i + 1, r0, y0), q(i + 1, r1, y1), q(i, r1, y1), 'liso', col);
    for (let i = 0; i < n; i += 2)
      cuad([cx, y1, cz], q(i, r1, y1), q(i + 1, r1, y1), q(i + 2, r1, y1), 'liso', col);
  };
  tanque(8.42, 8, 0.42, 0.48, 5.75, 6.5, 0x55585a);
  tanque(8.42, 8, 0.51, 0.51, 6.42, 6.52, 0x44474a);
  tanque(9.46, 8, 0.42, 0.49, 5.75, 6.5, 0x2f5f8c);
  tanque(9.46, 8, 0.51, 0.51, 6.42, 6.52, 0x274f76);

  // small lattice antenna beside the brick wing
  for (const x of [4.0, 4.2]) for (const z of [5.0, 5.2])
    caja(x, x + 0.025, H, 6.75, z, z + 0.025, 'metal', 0x55585a);
  for (let i = 0; i < 6; i++) {
    const y = 5.55 + i * 0.22;
    caja(4.0, 4.225, y, y + 0.02, 5.0, 5.02, 'metal', 0x55585a);
    caja(4.0, 4.225, y, y + 0.02, 5.2, 5.22, 'metal', 0x55585a);
    caja(4.0, 4.02, y, y + 0.02, 5.0, 5.225, 'metal', 0x55585a);
    caja(4.2, 4.22, y, y + 0.02, 5.0, 5.225, 'metal', 0x55585a);
  }
  caja(4.0, 4.225, 6.73, 6.76, 5.0, 5.225, 'metal', 0x55585a);
  caja(4.1, 4.125, 6.76, 6.9, 5.1, 5.125, 'metal', 0x55585a);
}
