export const medidas = { ancho: 11.1, fondo: 6.9, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeeebe2, W2 = 0xe4dfd2, CR = 0xd8ccb2, SH = 0xcfc8b8;
  const GL = 0x2c353b, FR = 0x4a4a48, WH = 0xe6e6e2, DK = 0x26282a;
  const TEJ = 0x9a5540, GR = 0x77756f, PIPE = 0x55585a, TILE = 0xa8674f;

  // ---------- MASSING ----------
  // left wing, set back from the street
  caja(0.3, 3.5, 0, 6.6, 1.1, 5.95, 'liso', W);
  // centre-left: recessed ground floor, upper floor projecting
  caja(3.5, 5.2, 0, 2.95, 0.6, 5.9, 'liso', W2);
  caja(3.5, 5.2, 2.95, 6.6, 0, 5.9, 'liso', W);
  // three-storey block
  caja(5.2, 7.6, 0, 8.8, 0, 6.3, 'liso', W);
  caja(5.15, 7.66, 8.8, 8.92, -0.06, 6.34, 'liso', W2);
  // right wing: recessed ground floor, projecting second floor
  caja(7.6, 10.95, 0, 2.95, 0.6, 6.3, 'liso', W2);
  caja(7.6, 10.95, 2.95, 6.4, 0, 6.3, 'liso', W);
  // set-back third storey over the right wing
  caja(7.6, 10.95, 6.4, 9.2, 2.6, 6.3, 'liso', W);
  caja(7.6, 10.98, 9.2, 9.28, 2.54, 6.34, 'liso', W2);
  // cream flank of the third storey
  pano('der', 0.02, 2.58, 6.5, 8.78, 7.615, 'liso', CR);

  // base course
  caja(5.2, 7.6, 0, 0.35, -0.03, 0.05, 'concreto', SH);
  caja(7.6, 10.95, 0, 0.35, 0.56, 0.65, 'concreto', SH);
  caja(3.5, 5.2, 0, 0.35, 0.56, 0.65, 'concreto', SH);

  // ---------- TILED ROOF, LEFT ----------
  inclinado(0.25, 3.5, 6.6, 0.95, 7.5, 3.5, 'ladrillo', TEJ);
  inclinado(3.4, 5.2, 6.6, -0.15, 7.5, 3.5, 'ladrillo', TEJ);
  inclinado(0.25, 5.2, 7.5, 3.5, 6.6, 5.95, 'ladrillo', TEJ);
  cuad([0.3, 6.55, 1.1], [0.3, 6.55, 3.5], [0.3, 7.48, 3.5], [0.3, 6.63, 1.1], 'liso', W);
  cuad([0.3, 6.55, 3.5], [0.3, 6.55, 5.95], [0.3, 6.6, 5.95], [0.3, 7.48, 3.5], 'liso', W);
  cuad([3.5, 6.55, 0], [3.5, 6.55, 3.5], [3.5, 7.48, 3.5], [3.5, 6.62, 0], 'liso', W);
  caja(0.3, 3.4, 6.5, 6.6, 0.95, 1.15, 'liso', 0x6b4a3c);
  caja(3.4, 5.2, 6.5, 6.6, -0.15, 0.05, 'liso', 0x6b4a3c);

  // ---------- CORRUGATED ROOF, RIGHT ----------
  inclinado(7.5, 11.03, 6.52, -0.2, 7.1, 2.6, 'metal', GR);
  for (let i = 0; i < 22; i++) {
    const x = 7.53 + i * 0.163;
    inclinado(x, x + 0.06, 6.55, -0.21, 7.13, 2.6, 'liso', 0x56544f);
  }
  cuad([10.95, 6.38, 0], [10.95, 6.38, 2.6], [10.95, 7.08, 2.6], [10.95, 6.55, 0], 'liso', W);
  // eave board and gutter
  caja(7.5, 11.03, 6.38, 6.52, -0.2, 0.03, 'liso', 0xc9c3b4);
  caja(7.45, 11.03, 6.46, 6.55, -0.26, -0.18, 'metal', 0x5e5c57);

  // ---------- FACADE RELIEF ----------
  // cream pier and vertical joint in the right wing
  pano('frente', 7.72, 9.05, 3.0, 6.36, -0.012, 'liso', 0xe6e1d5);
  caja(9.05, 9.13, 2.95, 6.38, -0.05, 0.02, 'liso', 0xa89a80);
  // lower edge of the overhangs
  caja(7.6, 10.95, 2.9, 2.98, -0.03, 0.62, 'liso', CR);
  caja(3.5, 5.2, 2.9, 2.98, -0.03, 0.62, 'liso', CR);
  // downpipes
  caja(7.52, 7.62, 0, 6.5, -0.1, 0.02, 'metal', PIPE);
  caja(5.1, 5.18, 2.9, 6.5, -0.08, 0.02, 'metal', PIPE);
  caja(5.1, 5.18, 0, 2.95, 0.52, 0.62, 'metal', PIPE);
  caja(10.8, 10.9, 7.0, 9.0, 2.5, 2.62, 'metal', PIPE);
  caja(10.7, 10.95, 8.75, 9.0, 2.44, 2.62, 'metal', PIPE);
  // service conduit on the setback wall
  caja(8.3, 8.35, 6.95, 8.9, 2.54, 2.62, 'metal', 0x8d8a82);

  // ---------- FRONT WINDOWS ----------
  function sill(a0, a1, y, p) { caja(a0 - 0.08, a1 + 0.08, y - 0.08, y, p - 0.11, p + 0.02, 'liso', 0xd2c8b4); }

  // third floor
  ventana('frente', 5.55, 7.2, 7.25, 8.2, 0, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  sill(5.55, 7.2, 7.25, 0);
  // second floor
  ventana('frente', 3.65, 5.0, 4.45, 5.8, 0, {vidrio: GL, marco: WH, nx: 3, ny: 2});
  sill(3.65, 5.0, 4.45, 0);
  ventana('frente', 1.0, 2.6, 4.45, 5.8, 1.1, {vidrio: GL, marco: WH, nx: 3, ny: 2});
  sill(1.0, 2.6, 4.45, 1.1);
  ventana('frente', 9.5, 10.75, 4.5, 5.95, 0, {vidrio: 0x59646a, marco: FR, nx: 3, ny: 1});
  sill(9.5, 10.75, 4.5, 0);
  // open sash
  cuad([10.75, 4.55, -0.04], [10.92, 4.55, -0.42], [10.92, 5.9, -0.42], [10.75, 5.9, -0.04], 'vidrio', 0x8b979b);
  caja(10.89, 10.94, 4.5, 5.95, -0.45, -0.4, 'metal', WH);
  caja(10.73, 10.78, 4.5, 5.95, -0.07, 0.01, 'metal', WH);
  cuad([10.75, 4.5, -0.04], [10.92, 4.5, -0.42], [10.92, 4.56, -0.42], [10.75, 4.56, -0.04], 'metal', WH);
  cuad([10.75, 5.89, -0.04], [10.92, 5.89, -0.42], [10.92, 5.95, -0.42], [10.75, 5.95, -0.04], 'metal', WH);

  // ground floor, with security grilles
  ventana('frente', 3.62, 5.0, 1.0, 2.7, 0.6, {vidrio: GL, marco: DK, nx: 4, ny: 3});
  sill(3.62, 5.0, 1.0, 0.6);
  ventana('frente', 0.6, 1.6, 1.3, 2.6, 1.1, {vidrio: GL, marco: WH, nx: 4, ny: 4});
  sill(0.6, 1.6, 1.3, 1.1);
  ventana('frente', 9.75, 10.75, 0.95, 2.7, 0.6, {vidrio: GL, marco: DK, nx: 4, ny: 4});
  sill(9.75, 10.75, 0.95, 0.6);
  pano('frente', 9.95, 10.4, 2.05, 2.4, 0.53, 'liso', 0xe9e7df);

  // left wing door
  caja(2.2, 3.1, 0, 2.3, 1.04, 1.12, 'liso', WH);
  pano('frente', 2.28, 3.02, 0.08, 2.22, 1.03, 'liso', 0x6a5140);

  // main entrance: dark metal door with glazed, barred side panel
  caja(7.78, 9.2, 0, 2.75, 0.53, 0.62, 'metal', DK);
  pano('frente', 7.86, 8.65, 0.12, 2.1, 0.52, 'liso', 0x3b302a);
  ventana('frente', 7.86, 8.65, 2.15, 2.7, 0.53, {vidrio: GL, marco: DK, nx: 3, ny: 1});
  ventana('frente', 8.7, 9.16, 0.9, 2.7, 0.53, {vidrio: GL, marco: DK, nx: 2, ny: 4});
  caja(8.52, 8.58, 1.0, 1.2, 0.48, 0.54, 'metal', 0xb9b3a4);
  caja(7.75, 9.25, 0, 0.18, 0.25, 0.62, 'concreto', 0xa09a8e);

  // ---------- FRONT YARD AND FENCE ----------
  caja(0.1, 3.5, 0, 0.08, -1.3, 1.12, 'liso', TILE);
  caja(3.5, 10.95, 0, 0.08, -1.3, 0.62, 'liso', TILE);
  caja(0.1, 6.6, 0, 0.42, -1.4, -1.2, 'concreto', W2);
  caja(8.75, 11.0, 0, 0.42, -1.4, -1.2, 'concreto', W2);
  [[0.1, 0.4], [6.55, 6.88], [8.5, 8.83]].forEach(([a, b]) => {
    caja(a, b, 0, 2.3, -1.45, -1.12, 'liso', W);
    caja(a - 0.04, b + 0.04, 2.3, 2.38, -1.48, -1.08, 'ladrillo', TEJ);
    caja(a + 0.07, b - 0.07, 2.38, 2.46, -1.38, -1.19, 'ladrillo', TEJ);
  });
  baranda('frente', 0.4, 6.55, 0.42, -1.3, {alto: 1.7, color: DK, cada: 0.15});
  baranda('frente', 8.83, 11.0, 0.42, -1.3, {alto: 1.7, color: DK, cada: 0.15});
  baranda('frente', 6.88, 8.5, 0.08, -1.3, {alto: 2.0, color: DK, cada: 0.13});
  caja(0.4, 6.55, 0.62, 0.67, -1.32, -1.28, 'metal', DK);
  caja(8.83, 11.0, 0.62, 0.67, -1.32, -1.28, 'metal', DK);
  caja(6.88, 8.5, 1.0, 1.06, -1.32, -1.28, 'metal', DK);
  caja(7.67, 7.72, 0.08, 2.08, -1.33, -1.27, 'metal', DK);

  // ---------- SATELLITE DISHES ----------
  function dish(x, y, z, r, color) {
    const k = 0.5 * r, d = 0.12;
    cuad([x - r, y, z], [x - k, y + 0.85 * r, z + d], [x + k, y + 0.85 * r, z + d], [x + r, y, z], 'metal', color);
    cuad([x - r, y, z], [x - k, y - 0.85 * r, z - d], [x + k, y - 0.85 * r, z - d], [x + r, y, z], 'metal', color);
  }
  caja(9.93, 9.98, 9.2, 9.9, 2.68, 2.73, 'metal', 0x6d6d6b);
  dish(9.95, 9.88, 2.67, 0.34, 0x3a3c3e);
  caja(9.68, 9.73, 6.8, 7.3, 1.9, 1.95, 'metal', 0x6d6d6b);
  dish(9.7, 7.3, 1.89, 0.32, 0x8a7f70);

  // ---------- ROOF TOPS ----------
  techo(5.25, 7.55, 0.05, 6.25, 8.93, 'concreto', 0xa7a298);
  techo(7.65, 10.9, 2.65, 6.25, 9.29, 'concreto', 0xa7a298);
  caja(6.0, 7.0, 8.9, 9.05, 4.4, 5.4, 'concreto', 0x99948a);
  caja(6.1, 6.9, 9.05, 9.95, 4.5, 5.3, 'liso', 0x242527);
  caja(6.25, 6.75, 9.95, 10.05, 4.65, 5.15, 'liso', 0x1c1d1f);

  // ---------- BACK (inferred) ----------
  ventana('fondo', 1.1, 2.5, 4.3, 5.5, 5.95, {vidrio: GL, marco: WH, nx: 2, ny: 1});
  ventana('fondo', 1.1, 2.3, 1.1, 2.3, 5.95, {vidrio: GL, marco: WH, nx: 2, ny: 1});
  [1.1, 4.3, 7.3].forEach((y) => {
    ventana('fondo', 5.7, 7.0, y, y + 1.2, 6.3, {vidrio: GL, marco: WH, nx: 2, ny: 1});
    ventana('fondo', 8.5, 10.0, y, y + 1.2, 6.3, {vidrio: GL, marco: WH, nx: 2, ny: 1});
  });

  // ---------- RIGHT SIDE: blank party wall with floor lines ----------
  pano('der', 0.65, 6.25, 2.9, 3.0, 10.96, 'liso', SH);
  pano('der', 2.65, 6.25, 6.35, 6.45, 10.96, 'liso', SH);
}
