export const medidas = { ancho: 20.7, fondo: 5.9, alto: 5.82 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WHITE = 0xe4e5e6, BEIGE = 0xc9bfa6, BRICK = 0xb0714c, CONC = 0xa39a89;
  const ROOF = 0x85847f, BLUE = 0x3f659c, TEAL = 0x55807d, DARK = 0x39434a, GLASS = 0x5d6c76;
  const S = 12.4;            // joint between white house and brick wing
  const B = 5.8;             // back plane
  const xl = z => 1.2 - 1.2 * z / 5.9;   // oblique left boundary
  const xr = z => 20.7 - 1.2 * z / 5.8;  // oblique right boundary

  // ---------- WHITE HOUSE (left) ----------
  caja(1.2, S, 0, 5.2, 0, B, 'liso', WHITE);
  // oblique left side
  cuad([1.2, 0, 0], [xl(B), 0, B], [xl(B), 5.2, B], [1.2, 5.2, 0], 'liso', BEIGE);
  pano('fondo', xl(B), 1.2, 0, 5.2, B, 'liso', WHITE);
  // left side windows, just proud of the oblique wall
  const sideQuad = (z0, z1, y0, y1, o, mat, col) => {
    const dx = -0.98 * o, dz = -0.199 * o;
    cuad([xl(z0) + dx, y0, z0 + dz], [xl(z1) + dx, y0, z1 + dz],
         [xl(z1) + dx, y1, z1 + dz], [xl(z0) + dx, y1, z0 + dz], mat, col);
  };
  for (const [z0, z1, y0, y1] of [[1.2, 2.3, 3.6, 4.7], [3.5, 4.6, 3.6, 4.7], [2.2, 3.4, 1.1, 2.3]]) {
    sideQuad(z0 - 0.07, z1 + 0.07, y0 - 0.07, y1 + 0.07, 0.02, 'metal', 0x6b6a66);
    sideQuad(z0, z1, y0, y1, 0.04, 'vidrio', GLASS);
  }
  // low gable facing the street
  const PK = 5.72;
  const gable = (z, d) => cuad([1.2 + d, 5.2, z], [4.0 + d, 5.2, z], [6.6 + d, 5.2, z], [4.7 + d, PK, z], 'liso', WHITE);
  gable(0, 0);
  gable(B, xl(B) - 1.2);
  const d = xl(B) - 1.2;
  cuad([1.2, 5.2, 0], [1.2 + d, 5.2, B], [4.7 + d, PK, B], [4.7, PK, 0], 'metal', ROOF);
  cuad([4.7, PK, 0], [4.7 + d, PK, B], [6.6 + d, 5.2, B], [6.6, 5.2, 0], 'metal', ROOF);
  // roof edge trim along the gable
  cuad([1.2, 5.12, -0.03], [4.7, PK - 0.08, -0.03], [4.7, PK + 0.02, -0.03], [1.2, 5.22, -0.03], 'metal', 0x77756f);
  cuad([4.7, PK - 0.08, -0.03], [6.6, 5.12, -0.03], [6.6, 5.22, -0.03], [4.7, PK + 0.02, -0.03], 'metal', 0x77756f);
  cuad([1.2, 5.22, -0.03], [4.7, PK + 0.02, -0.03], [4.7, PK, 0.02], [1.2, 5.2, 0.02], 'metal', ROOF);
  cuad([4.7, PK + 0.02, -0.03], [6.6, 5.22, -0.03], [6.6, 5.2, 0.02], [4.7, PK, 0.02], 'metal', ROOF);
  // low roof over the long section
  caja(6.6, S, 5.2, 5.3, -0.15, B, 'metal', ROOF);

  // upper louvred windows
  for (const [a, b] of [[2.4, 3.6], [5.0, 6.15]]) {
    ventana('frente', a, b, 3.65, 4.72, 0, {vidrio: DARK, marco: 0x50524f, nx: 2, ny: 5, grosor: 0.05});
    caja(a - 0.08, b + 0.08, 3.52, 3.6, -0.08, 0, 'concreto', 0xc9c9c5);
  }
  // ground floor windows and door
  ventana('frente', 2.4, 3.6, 1.1, 2.4, 0, {vidrio: DARK, marco: 0x6d706e, nx: 2, ny: 3});
  ventana('frente', 5.1, 6.2, 1.1, 2.4, 0, {vidrio: DARK, marco: 0x6d706e, nx: 2, ny: 3});
  caja(6.8, 7.7, 0, 2.15, -0.04, 0, 'metal', 0x8b9190);
  ventana('frente', 6.85, 7.65, 2.2, 2.5, 0, {vidrio: DARK, marco: 0x8b9190, grosor: 0.04});
  ventana('frente', 8.6, 9.95, 1.1, 2.4, 0, {vidrio: GLASS, marco: 0xb5b9b8, nx: 3, ny: 2});
  ventana('frente', 10.85, 11.75, 0.65, 2.35, 0, {vidrio: DARK, marco: 0x64766f, nx: 3, ny: 5, grosor: 0.05});
  pano('frente', 1.2, S, 0, 0.3, -0.012, 'concreto', 0xaaa79e);

  // ---------- BRICK WING (right) ----------
  caja(S, 19.5, 0, 5.1, 1.0, B, 'ladrillo', BRICK);
  // recessed ground floor
  caja(S, 20.35, 0, 2.5, 0.5, 1.0, 'ladrillo', BRICK);
  // slab between floors
  caja(S, 20.35, 2.5, 2.74, -0.2, 1.0, 'concreto', CONC);
  // upper brick bay
  caja(S, 16.4, 2.74, 5.1, 0, 1.0, 'ladrillo', BRICK);
  // back wall of the balcony up to the oblique boundary
  pano('frente', 16.4, 20.4, 2.74, 5.1, 0.98, 'liso', 0xc8bda5);
  // roof slab
  caja(S, 20.35, 5.1, 5.28, -0.2, 1.0, 'concreto', 0x8d877b);
  caja(S, 19.5, 5.1, 5.28, 1.0, B, 'concreto', 0x8d877b);
  cuad([19.5, 5.28, 1.0], [xr(1), 5.28, 1.0], [xr(3.4), 5.28, 3.4], [19.5, 5.28, B], 'concreto', 0x8d877b);

  // white oblique party wall, with its tan front edge
  cuad([20.7, 0, 0], [xr(B), 0, B], [xr(B), 5.42, B], [20.7, 5.42, 0], 'liso', WHITE);
  caja(20.33, 20.48, 0, 5.42, 0, 1.0, 'liso', 0xb8aa8d);
  pano('frente', 20.33, 20.7, 0, 5.42, 0, 'liso', 0xb8aa8d);
  cuad([20.33, 5.42, 0], [20.7, 5.42, 0], [xr(1), 5.42, 1], [20.33, 5.42, 1], 'concreto', CONC);

  // blue corner window with teal slatted panel
  pano('frente', 12.5, 14.2, 2.76, 5.08, -0.012, 'liso', 0xd3d5d2);
  ventana('frente', 12.55, 14.15, 3.65, 4.95, 0, {vidrio: GLASS, marco: BLUE, nx: 3, ny: 1, grosor: 0.09});
  for (let i = 0; i < 5; i++) {
    const y = 2.78 + i * 0.165;
    caja(12.5, 14.2, y, y + 0.13, -0.07, 0, 'liso', TEAL);
  }
  // high strip window in the brick panel
  ventana('frente', 14.45, 16.2, 4.4, 4.98, 0, {vidrio: DARK, marco: 0xa9a294, nx: 3, ny: 1});
  // tan pier beside the balcony
  caja(16.3, 16.5, 2.74, 5.1, -0.04, 1.0, 'liso', 0xb8aa8d);

  // balcony: glazed blue door and large window behind the railing
  ventana('frente', 16.6, 17.5, 2.78, 4.95, 0.96, {vidrio: GLASS, marco: BLUE, nx: 1, ny: 2, grosor: 0.1});
  ventana('frente', 17.65, 20.2, 2.95, 4.95, 0.96, {vidrio: 0x7c8588, marco: BLUE, nx: 4, ny: 1, grosor: 0.09});
  baranda('frente', 16.5, 20.33, 2.74, -0.1, {alto: 0.95, color: BLUE, cada: 0.32});
  caja(17.55, 17.63, 2.74, 5.1, -0.06, 0.02, 'metal', BLUE);
  caja(19.25, 19.33, 2.74, 5.1, -0.06, 0.02, 'metal', BLUE);

  // ground floor: entrance and wide grilled windows
  caja(12.75, 13.65, 0, 2.15, 0.45, 0.5, 'liso', 0x65432f);
  ventana('frente', 14.5, 16.85, 0.65, 2.35, 0.5, {vidrio: DARK, marco: 0xb1afa5, nx: 6, ny: 3, grosor: 0.05});
  ventana('frente', 17.35, 20.1, 0.65, 2.35, 0.5, {vidrio: DARK, marco: 0x55647a, nx: 7, ny: 3, grosor: 0.05});
  caja(16.98, 17.22, 0, 2.5, 0.25, 0.5, 'concreto', CONC);
  caja(14.4, 20.2, 0.5, 0.6, 0.4, 0.5, 'concreto', CONC);

  // ---------- BACK ----------
  for (const a of [3.0, 6.4, 9.8, 14.0, 17.2]) {
    ventana('fondo', a, a + 1.1, 3.6, 4.6, B, {vidrio: GLASS, marco: 0x8a8a84, nx: 2, ny: 1, saliente: 0.04});
  }
}
