export const medidas = { ancho: 49, fondo: 119.9, alto: 10.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xd6d6d3, W2 = 0xcbccca, COP = 0x54565a, ROOF = 0x85837e;
  const DK = 0x26282b, GL = 0x39434a, GL2 = 0x2b3338, FR = 0x3a3c3f;
  const TAN = 0xc49d70, BRICK = 0x98583f;

  // ---------- LEFT BLOCK (fratessi), three storeys ----------
  caja(3.5, 12.6, 0, 10, 4.0, 8.5, 'concreto', W);
  techo(3.8, 12.5, 4.0, 8.5, 10.02, 'concreto', ROOF);
  caja(3.5, 4.2, 0, 2.7, 3.6, 4.0, 'concreto', W);
  caja(3.5, 12.5, 2.7, 3.9, 3.6, 4.0, 'concreto', W);
  caja(3.5, 9.8, 3.9, 10.3, 3.6, 4.0, 'concreto', W);
  caja(9.8, 12.5, 6.5, 7.3, 3.6, 4.0, 'concreto', W);
  caja(9.8, 12.5, 8.9, 10.3, 3.6, 4.0, 'concreto', W);
  caja(3.45, 12.5, 10.3, 10.38, 3.55, 4.05, 'metal', COP);
  caja(3.5, 3.8, 10, 10.3, 4.0, 8.5, 'concreto', W);
  caja(3.45, 3.85, 10.3, 10.38, 4.05, 8.5, 'metal', COP);
  // deep-set windows against the return
  ventana('frente', 9.8, 12.5, 7.3, 8.9, 4.0, {vidrio: GL2, marco: FR, nx: 2});
  ventana('frente', 9.8, 12.5, 3.9, 6.5, 4.0, {vidrio: GL2, marco: FR, nx: 2});
  caja(9.75, 12.5, 7.24, 7.3, 3.53, 4.0, 'concreto', 0xb4b4b0);
  caja(9.75, 12.5, 3.86, 3.92, 3.53, 4.0, 'concreto', 0xb4b4b0);
  // shopfront and tiled terrace
  caja(3.5, 12.5, 0, 0.2, 2.5, 4.0, 'ladrillo', BRICK);
  pano('frente', 4.2, 5.5, 0.2, 2.7, 3.96, 'liso', 0x8e9690);
  ventana('frente', 4.3, 5.4, 1.1, 2.6, 3.95, {vidrio: GL, marco: 0x767d78});
  ventana('frente', 5.5, 6.3, 0.2, 2.7, 4.0, {vidrio: GL, marco: DK});
  ventana('frente', 6.3, 11.3, 0.2, 2.7, 4.0, {vidrio: GL, marco: DK, nx: 2});
  ventana('frente', 11.3, 12.5, 0.2, 2.7, 4.0, {vidrio: GL, marco: DK});
  // four-square logo and lettering
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++)
    caja(5.75 + i * 0.52, 6.22 + i * 0.52, 2.9 + j * 0.5, 3.35 + j * 0.5, 3.53, 3.6, 'liso', 0xcbb088);
  aviso('frente', 6.95, 10.9, 2.88, 3.68, 3.57, 'fratessi', {fondo: W, tinta: TAN});
  // floodlights
  for (const x of [6.9, 10.1]) {
    caja(x - 0.03, x + 0.03, 3.86, 3.92, 3.1, 3.6, 'metal', DK);
    caja(x - 0.2, x + 0.2, 3.66, 3.88, 3.02, 3.22, 'metal', DK);
  }
  // left side: tall dark strips behind the front pier
  ventana('izq', 4.8, 7.6, 7.2, 9.0, 3.5, {vidrio: GL2, marco: FR, nx: 2});
  ventana('izq', 4.8, 7.6, 3.9, 6.5, 3.5, {vidrio: GL2, marco: FR, nx: 2});

  // ---------- GARDEN WALL on the left: dark brick base and fence ----------
  caja(0.05, 3.5, 0, 1.1, 4.1, 4.45, 'ladrillo', 0x4a3a36);
  caja(0.05, 0.4, 0, 1.1, 4.45, 8.5, 'ladrillo', 0x4a3a36);
  baranda('frente', 0.1, 3.5, 1.1, 4.28, {alto: 1.9, color: DK, cada: 0.25});

  // ---------- PROJECTING BLOCK with corner windows ----------
  caja(12.5, 20.15, 0, 10, 2.35, 8.5, 'concreto', W);
  techo(12.6, 20.1, 2.4, 8.5, 10.03, 'concreto', ROOF);
  caja(12.5, 14.4, 3.9, 10.3, 2.0, 2.35, 'concreto', W);
  caja(14.4, 20.5, 8.9, 10.3, 2.0, 2.35, 'concreto', W);
  caja(14.4, 20.5, 6.4, 7.4, 2.0, 2.35, 'concreto', W);
  caja(14.4, 20.5, 3.85, 4.05, 2.0, 2.35, 'concreto', W);
  caja(20.15, 20.5, 8.9, 10.3, 2.35, 3.3, 'concreto', W);
  caja(20.15, 20.5, 6.4, 7.4, 2.35, 3.3, 'concreto', W);
  caja(20.15, 20.5, 3.85, 4.05, 2.35, 3.3, 'concreto', W);
  caja(20.15, 20.5, 3.85, 10.3, 3.3, 8.5, 'concreto', W);
  caja(12.5, 12.8, 10, 10.3, 2.35, 4.0, 'concreto', W);
  caja(12.45, 20.55, 10.3, 10.38, 1.95, 2.4, 'metal', COP);
  caja(20.1, 20.55, 10.3, 10.38, 2.4, 8.55, 'metal', COP);
  caja(12.45, 12.85, 10.3, 10.38, 2.4, 4.05, 'metal', COP);
  // third floor: timber-coloured blinds behind the glass
  ventana('frente', 14.4, 20.42, 7.4, 8.9, 2.12, {vidrio: 0x7b5f45, marco: FR, nx: 3});
  ventana('der', 2.12, 3.3, 7.4, 8.9, 20.42, {vidrio: 0x705740, marco: FR});
  // second floor: grey blinds and metal jamb panel
  caja(14.4, 15.1, 4.05, 6.4, 2.06, 2.35, 'metal', 0x858b92);
  ventana('frente', 15.1, 20.42, 4.05, 6.4, 2.12, {vidrio: 0x6d7371, marco: 0x5c6268, nx: 3});
  ventana('der', 2.12, 3.3, 4.05, 6.4, 20.42, {vidrio: 0x656b6a, marco: 0x5c6268});
  // close the small cavities at top and bottom of the glazed corner
  caja(14.4, 20.42, 4.02, 4.08, 2.12, 2.4, 'liso', W2);
  caja(14.4, 20.42, 7.38, 7.44, 2.12, 2.4, 'liso', W2);
  // plaque and meter boxes on the return
  caja(12.5, 13.1, 0, 3.9, 2.0, 2.35, 'concreto', W);
  pano('izq', 2.45, 3.25, 1.6, 2.4, 12.47, 'liso', 0xa4a6a5);
  caja(12.43, 12.5, 2.05, 2.35, 3.3, 3.5, 'metal', DK);
  caja(12.43, 12.5, 1.55, 1.85, 3.3, 3.5, 'metal', DK);

  // ---------- THERMOMIX SHOP ----------
  caja(12.5, 18.0, 2.65, 3.9, 1.75, 2.35, 'liso', 0xdedfde);
  aviso('frente', 13.7, 17.9, 2.85, 3.7, 1.72, 'thermomix', {fondo: 0xdedfde, tinta: 0x1c5a3a});
  caja(12.5, 18.0, 0, 0.15, 1.6, 2.35, 'concreto', 0x74746f);
  ventana('frente', 13.1, 14.4, 0.15, 2.65, 2.35, {vidrio: GL, marco: 0x9a9d9e});
  ventana('frente', 14.4, 18.0, 0.15, 2.65, 2.35, {vidrio: GL, marco: 0x9a9d9e, nx: 2});

  // ---------- VIAJES EL CORTE INGLES ----------
  caja(18.0, 24.5, 0, 3.85, 1.6, 9.0, 'concreto', W2);
  techo(20.5, 24.5, 1.7, 9.0, 3.87, 'concreto', ROOF);
  caja(18.0, 24.5, 2.55, 3.2, 1.15, 1.6, 'liso', 0x1d1c20);
  caja(18.0, 24.5, 3.2, 4.05, 1.2, 1.6, 'liso', 0xd8d8d4);
  // perforated organic lattice
  {
    const nx = 24, ny = 3, dx = 6.4 / nx, dy = 0.8 / ny, z = 1.18;
    const jx = (i, j, k) => 0.045 * Math.sin(i * 12.9 + j * 7.3 + k * 4.1);
    const jy = (i, j, k) => 0.04 * Math.sin(i * 5.7 + j * 11.1 + k * 2.7);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const off = j === 1 ? 0.05 : 0;
      const xa = 18.05 + i * dx + 0.035 + off * (i < nx - 1 ? 1 : 0), xb = xa + dx - 0.07;
      const ya = 3.225 + j * dy + 0.03, yb = ya + dy - 0.06;
      const c = (x, y, k) => [
        Math.min(24.47, Math.max(18.03, x + jx(i, j, k))),
        Math.min(4.02, Math.max(3.22, y + jy(i, j, k))), z];
      cuad(c(xa, ya, 0), c(xb, ya, 1), c(xb, yb, 2), c(xa, yb, 3), 'liso', 0x2b2b2d);
    }
  }
  aviso('frente', 19.4, 23.0, 2.63, 3.12, 1.12, 'VIAJES El Corte Inglés', {fondo: 0x1d1c20, tinta: 0xe8e8e8});
  caja(18.0, 24.5, 0, 0.15, 1.45, 1.6, 'liso', 0x3a3734);
  caja(18.0, 18.15, 0, 2.55, 1.35, 1.6, 'metal', DK);
  ventana('frente', 18.15, 19.9, 0.15, 2.55, 1.6, {vidrio: GL, marco: DK});
  ventana('frente', 19.9, 23.3, 0.15, 2.55, 1.6, {vidrio: GL, marco: DK, nx: 2});
  pano('frente', 23.3, 24.5, 0.15, 2.55, 1.56, 'liso', 0x3f3730);
  ventana('frente', 23.45, 24.3, 0.2, 2.4, 1.56, {vidrio: GL2, marco: 0x55483b});
  pano('frente', 23.7, 24.05, 1.5, 1.95, 1.48, 'liso', 0xd8d2bd);
  // window posters
  pano('frente', 18.45, 19.6, 0.4, 2.4, 1.52, 'liso', 0x6fa9bd);
  cuad([18.45, 0.4, 1.5], [19.2, 0.4, 1.5], [19.6, 2.1, 1.5], [18.8, 1.5, 1.5], 'liso', 0xd9c79f);
  pano('frente', 21.9, 23.1, 0.6, 2.4, 1.52, 'liso', 0x27409a);
  pano('frente', 22.1, 22.9, 0.7, 1.1, 1.5, 'liso', 0xc98645);
  aviso('frente', 22.0, 23.0, 1.5, 1.95, 1.5, 'Cartagena', {fondo: 0x27409a, tinta: 0xffffff});

  // ---------- PRIMIA ----------
  caja(24.5, 31.5, 0, 4.0, 1.1, 10.0, 'concreto', W2);
  techo(24.6, 31.5, 1.2, 10.0, 4.02, 'concreto', ROOF);
  caja(24.5, 31.5, 2.7, 4.15, 0.7, 1.1, 'liso', 0xd2d3d6);
  caja(24.45, 31.5, 4.15, 4.22, 0.65, 1.15, 'metal', COP);
  aviso('frente', 28.6, 30.6, 2.95, 3.7, 0.67, 'primia', {fondo: 0xd2d3d6, tinta: 0x5d5e63});
  caja(24.5, 31.5, 0, 0.2, 0.75, 1.1, 'concreto', 0xa7a6a1);
  caja(24.5, 24.7, 0.2, 2.7, 0.8, 1.1, 'metal', 0x4a4845);
  caja(31.25, 31.5, 0.2, 2.7, 0.75, 1.1, 'metal', 0x77777a);
  ventana('frente', 24.7, 29.8, 0.2, 2.7, 1.1, {vidrio: GL, marco: 0x6d6350, nx: 3, grosor: 0.05});
  ventana('frente', 29.8, 31.25, 0.2, 2.7, 1.1, {vidrio: GL, marco: 0xa58d55, grosor: 0.09});
  caja(29.75, 31.4, 0, 0.1, 0.35, 0.8, 'metal', 0x4b4d50);
  // roof vent
  caja(28.6, 28.9, 4.0, 4.6, 4.2, 4.5, 'metal', 0x8b8d90);
  caja(28.5, 29.0, 4.6, 4.68, 4.1, 4.6, 'metal', 0x8b8d90);

  // ---------- BORREGO & CO ----------
  const CR = 0xcdbf8f;
  caja(31.5, 37.8, 0, 4.1, 0.4, 11.0, 'concreto', W2);
  techo(31.6, 37.7, 0.5, 11.0, 4.12, 'concreto', ROOF);
  caja(31.5, 37.8, 2.7, 4.25, 0, 0.4, 'liso', CR);
  caja(31.45, 37.85, 4.25, 4.33, -0.06, 0.5, 'metal', 0x3b3a38);
  pano('der', 0.4, 0.9, 2.7, 4.1, 37.82, 'liso', CR);
  aviso('frente', 32.3, 37.0, 3.1, 3.8, -0.03, '• BORREGO & CO •', {fondo: CR, tinta: 0x55472d});
  caja(37.45, 37.8, 0, 2.7, 0, 0.4, 'concreto', 0xdad9d5);
  caja(31.5, 31.7, 0, 2.7, 0.05, 0.4, 'metal', DK);
  caja(31.7, 37.45, 0, 0.15, 0.1, 0.4, 'concreto', 0x6b6862);
  ventana('frente', 31.7, 34.0, 0.15, 2.7, 0.4, {vidrio: GL, marco: DK});
  caja(34.0, 34.12, 0.15, 2.7, 0.15, 0.4, 'metal', DK);
  ventana('frente', 34.12, 36.3, 0.15, 2.7, 0.4, {vidrio: GL, marco: DK});
  ventana('frente', 36.3, 37.45, 0.15, 2.7, 0.4, {vidrio: GL2, marco: DK});
  aviso('frente', 31.85, 33.9, 1.95, 2.6, 0.31, 'DESCUENTOS', {fondo: 0xb8302e, tinta: 0xffffff});
  aviso('frente', 35.0, 36.2, 2.35, 2.6, 0.31, 'REGALOS', {fondo: 0x3a2526, tinta: 0xd8525a});
  // fascia spotlights
  for (const x of [33.5, 36.6]) {
    caja(x - 0.025, x + 0.025, 4.3, 4.36, -0.55, 0.1, 'metal', DK);
    caja(x - 0.13, x + 0.13, 4.16, 4.34, -0.65, -0.45, 'metal', DK);
  }
  // side facing the driveway, and backs of the shops
  ventana('der', 6.5, 8.5, 1.5, 2.6, 37.8, {vidrio: GL, marco: FR, nx: 2});
  ventana('fondo', 33.4, 35.6, 1.2, 2.6, 11.0, {vidrio: GL, marco: FR, nx: 2});
  pano('fondo', 36.2, 37.1, 0, 2.2, 11.02, 'metal', 0x5b5d5f);
  ventana('fondo', 26.5, 29.5, 1.2, 2.6, 10.0, {vidrio: GL, marco: FR, nx: 3});

  // ---------- DRIVEWAY GATE ----------
  const GATE = 0xb9bcbc;
  caja(41.3, 41.5, 0, 2.9, 2.9, 3.1, 'metal', GATE);
  caja(37.8, 41.3, 2.7, 2.78, 2.96, 3.04, 'metal', GATE);
  caja(37.8, 41.3, 1.3, 1.36, 2.96, 3.04, 'metal', GATE);
  caja(37.8, 41.3, 0.1, 0.18, 2.96, 3.04, 'metal', GATE);
  for (let i = 0; i < 22; i++) {
    const x = 37.92 + i * 0.155;
    caja(x, x + 0.03, 0, 2.75, 2.985, 3.015, 'metal', GATE);
  }
  // pedestrian gate beside the guard booth
  caja(41.5, 42.6, 2.7, 2.78, 2.96, 3.04, 'metal', GATE);
  caja(41.5, 42.6, 0.1, 0.18, 2.96, 3.04, 'metal', GATE);
  for (let i = 0; i < 7; i++) {
    const x = 41.6 + i * 0.14;
    caja(x, x + 0.03, 0, 2.75, 2.985, 3.015, 'metal', GATE);
  }

  // ---------- GUARD BOOTH and boundary wall ----------
  caja(42.6, 46.0, 0, 2.95, 2.6, 6.2, 'concreto', W);
  caja(42.45, 46.15, 2.95, 3.12, 2.45, 6.35, 'concreto', W2);
  techo(42.55, 46.05, 2.55, 6.25, 3.14, 'concreto', ROOF);
  ventana('frente', 43.5, 45.7, 1.2, 2.6, 2.6, {vidrio: GL2, marco: DK, nx: 2});
  ventana('izq', 3.3, 4.5, 1.2, 2.6, 42.6, {vidrio: GL2, marco: DK});
  pano('izq', 4.9, 5.8, 0, 2.3, 42.58, 'metal', 0x5b5d5f);
  caja(46.0, 48.95, 0, 2.4, 3.0, 3.3, 'concreto', W2);
  caja(46.0, 48.95, 2.4, 2.48, 2.95, 3.35, 'metal', COP);

  // ---------- LONG REAR WING, three storeys ----------
  caja(3.8, 20.1, 0, 9.5, 8.5, 26, 'concreto', W);
  techo(4.1, 19.8, 8.5, 25.7, 9.52, 'concreto', ROOF);
  caja(19.8, 20.1, 9.5, 9.8, 8.5, 26, 'concreto', W);
  caja(3.8, 4.1, 9.5, 9.8, 8.5, 26, 'concreto', W);
  caja(4.1, 19.8, 9.5, 9.8, 25.7, 26, 'concreto', W);
  caja(19.75, 20.15, 9.8, 9.87, 8.5, 26.05, 'metal', COP);
  caja(3.75, 4.15, 9.8, 9.87, 8.5, 26.05, 'metal', COP);
  caja(4.15, 19.75, 9.8, 9.87, 25.65, 26.05, 'metal', COP);
  // ribbon windows on both long sides
  for (const y of [4.6, 7.4]) {
    for (let k = 0; k < 4; k++) {
      const z = 9.0 + k * 4.1;
      ventana('der', z, z + 3.8, y, y + 1.6, 20.1, {vidrio: GL, marco: FR, nx: 3});
      ventana('izq', z, z + 3.4, y, y + 1.6, 3.8, {vidrio: GL2, marco: FR, nx: 3});
    }
    caja(20.1, 20.25, y - 0.12, y - 0.02, 8.9, 25.4, 'concreto', W2);
  }
  for (let k = 0; k < 4; k++) {
    const z = 9.6 + k * 4.1;
    ventana('der', z, z + 2.6, 0.9, 2.6, 20.1, {vidrio: GL, marco: FR, nx: 2});
    ventana('izq', z, z + 2.4, 0.9, 2.6, 3.8, {vidrio: GL2, marco: FR, nx: 2});
  }
  // small projecting volume high on the left side
  caja(3.0, 3.8, 7.0, 9.1, 10.0, 12.6, 'concreto', W2);
  ventana('izq', 10.3, 12.3, 7.4, 8.7, 3.0, {vidrio: GL2, marco: FR, nx: 2});
  // back facade
  rejilla(4.4, 15.6, 0.6, 9.2, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 26, {vidrio: GL, marco: FR, nx: 2});
  }, {margenX: 0.45, margenY: 0.65});

  // ---------- REAR CROSS VOLUME seen above the shops ----------
  caja(16, 28, 0, 8.7, 26, 33, 'concreto', W2);
  techo(16.1, 27.9, 26.1, 32.9, 8.72, 'concreto', ROOF);
  caja(15.95, 28.05, 8.7, 8.85, 25.95, 26.2, 'metal', COP);
  caja(15.95, 28.05, 8.7, 8.85, 32.8, 33.05, 'metal', COP);
  caja(27.8, 28.05, 8.7, 8.85, 26.2, 32.8, 'metal', COP);
  caja(15.95, 16.2, 8.7, 8.85, 26.2, 32.8, 'metal', COP);
  rejilla(20.4, 27.8, 0.4, 8.4, 3, 3, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 26, {vidrio: GL, marco: FR, nx: 2});
  }, {margenX: 0.25, margenY: 0.55});
  rejilla(26.4, 32.6, 0.4, 8.4, 2, 3, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 28, {vidrio: GL, marco: FR, nx: 2});
  }, {margenX: 0.4, margenY: 0.55});

  // ---------- DEEP REAR WING (inferred), running to the back of the lot ----------
  const ZB = 119.75;
  caja(16.4, 27.6, 0, 8.3, 33, ZB, 'concreto', W);
  techo(16.7, 27.3, 33.05, ZB - 0.3, 8.32, 'concreto', ROOF);
  caja(16.4, 16.7, 8.3, 8.55, 33.05, ZB, 'concreto', W);
  caja(27.3, 27.6, 8.3, 8.55, 33.05, ZB, 'concreto', W);
  caja(16.7, 27.3, 8.3, 8.55, ZB - 0.3, ZB, 'concreto', W);
  caja(16.35, 16.75, 8.55, 8.62, 33.05, ZB + 0.05, 'metal', COP);
  caja(27.25, 27.65, 8.55, 8.62, 33.05, ZB + 0.05, 'metal', COP);
  caja(16.75, 27.25, 8.55, 8.62, ZB - 0.35, ZB + 0.05, 'metal', COP);
  // same three-storey ribbon rhythm on both long sides
  for (const y of [0.9, 3.7, 6.4]) {
    for (let k = 0; k < 14; k++) {
      const z = 34.2 + k * 6.05;
      ventana('der', z, z + 4.8, y, y + 1.5, 27.6, {vidrio: GL, marco: FR, nx: 2});
      ventana('izq', z, z + 4.8, y, y + 1.5, 16.4, {vidrio: GL2, marco: FR, nx: 2});
    }
  }
  // rear end facade
  rejilla(16.7, 27.3, 0.4, 8.2, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GL, marco: FR, nx: 2});
  }, {margenX: 0.4, margenY: 0.55});
  // stair heads along the rear roof
  for (const z of [48, 74, 100])
    caja(20.4, 23.6, 8.3, 10.2, z, z + 3.4, 'concreto', W2);

  // ---------- ROOFTOP: low skylight boxes and stair head ----------
  caja(6.6, 7.9, 10, 10.65, 4.5, 5.8, 'metal', 0x4a4d50);
  caja(8.4, 11.9, 10, 10.5, 4.6, 6.4, 'metal', 0x5a5d60);
  techo(8.6, 11.7, 4.8, 6.2, 10.52, 'vidrio', 0x6b7a82);
  caja(10, 13.5, 9.5, 10.7, 15, 18.5, 'concreto', W2);
  for (let k = 0; k < 3; k++)
    caja(15.5, 16.8, 9.5, 9.95, 11.5 + k * 4, 13 + k * 4, 'metal', 0x6a6d70);
}
