export const medidas = { ancho: 13.4, fondo: 25.9, alto: 7.16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc9cac8, REMATE = 0xb4b6b5, MARCO = 0xe6e8e8;
  const VID_ALTO = 0x59635f, VID_BAJO = 0x363e4a, LADR = 0xa8694c;
  const NEGRO = 0x26272a, PISO = 0xb9b6ac, ACERO = 0xb9bdc0, CUB = 0x8b8c89;
  const R = 0.25;      // depth of the window recess
  const H = 7.1;       // top of parapet
  const HC = 6.55;     // roof slab level

  // ---------- Massing: main body and two rear wings around a patio ----------
  caja(0, 13.4, 0, HC, R, 19.7, 'liso', BLANCO);
  caja(0, 4.0, 0, HC, 19.7, 25.8, 'liso', BLANCO);
  caja(10.0, 13.4, 0, HC, 19.7, 25.8, 'liso', BLANCO);

  // ---------- Roof ----------
  techo(0.15, 13.25, R, 19.6, HC + 0.02, 'concreto', CUB);
  techo(0.15, 3.85, 19.6, 25.65, HC + 0.02, 'concreto', CUB);
  techo(10.15, 13.25, 19.6, 25.65, HC + 0.02, 'concreto', CUB);

  const parapeto = (x0, x1, z0, z1) => {
    caja(x0, x1, HC, H, z0, z1, 'liso', BLANCO);
    caja(x0, x1, H, H + 0.05, z0, z1, 'metal', REMATE);
  };
  parapeto(0, 0.15, R, 25.8);
  parapeto(13.25, 13.4, R, 25.8);
  parapeto(4.0, 10.0, 19.55, 19.7);
  parapeto(3.85, 4.0, 19.55, 25.8);
  parapeto(10.0, 10.15, 19.55, 25.8);
  parapeto(0.15, 3.85, 25.65, 25.8);
  parapeto(10.15, 13.25, 25.65, 25.8);

  // Low skylights and a roof hatch, hidden behind the parapet
  for (let i = 0; i < 2; i++) {
    const z = 7 + i * 5;
    caja(5.2, 8.2, HC, HC + 0.25, z, z + 2, 'metal', REMATE);
    techo(5.3, 8.1, z + 0.1, z + 1.9, HC + 0.27, 'vidrio', 0x7b8c94);
  }
  caja(10.8, 12.0, HC, HC + 0.45, 15, 16.2, 'liso', REMATE);

  // ---------- Main facade: front layer that frames the openings ----------
  const y1a = 4.1, y1b = 6.1;     // upper windows
  const yb = 3.2;                 // head of ground floor openings
  const ini = 0.6, paso = 3.13, ancho = 2.93;

  caja(0, 13.4, y1b, H, 0, R, 'liso', BLANCO);
  caja(0, 13.4, H, H + 0.05, 0, R, 'metal', REMATE);
  caja(0, 13.4, yb, y1a, 0, R, 'liso', BLANCO);

  // Upper piers
  caja(0, ini, y1a, y1b, 0, R, 'liso', BLANCO);
  for (let i = 0; i < 3; i++) {
    const x = ini + i * paso + ancho;
    caja(x, x + paso - ancho, y1a, y1b, 0, R, 'liso', BLANCO);
  }
  caja(ini + 3 * paso + ancho, 13.4, y1a, y1b, 0, R, 'liso', BLANCO);

  // Ground floor piers and plinths
  caja(0, 0.75, 0, yb, 0, R, 'liso', BLANCO);
  caja(6.75, 7.1, 0, yb, 0, R, 'liso', BLANCO);
  caja(12.95, 13.4, 0, yb, 0, R, 'liso', BLANCO);
  caja(0.75, 6.75, 0, 0.6, 0, R, 'concreto', PISO);
  caja(7.1, 12.95, 0, 0.9, 0, R, 'liso', BLANCO);

  // Upper windows: four bays, two panes each, with a low transom
  for (let i = 0; i < 4; i++) {
    const a = ini + i * paso, b = a + ancho;
    ventana('frente', a, b, y1a, y1a + 0.36, R, {vidrio: VID_ALTO, marco: MARCO, nx: 2, ny: 1, grosor: 0.06});
    ventana('frente', a, b, y1a + 0.36, y1b, R, {vidrio: VID_ALTO, marco: MARCO, nx: 2, ny: 1, grosor: 0.06});
    caja(a, b, y1a, y1a + 0.05, -0.04, R, 'metal', MARCO);
  }

  // Entrance: curtained double door on the left, then two fixed panes
  ventana('frente', 0.75, 2.95, 0.6, yb, R, {vidrio: 0x454653, marco: MARCO, nx: 2, ny: 1, grosor: 0.08});
  ventana('frente', 2.95, 4.85, 0.6, yb, R, {vidrio: VID_BAJO, marco: MARCO, nx: 1, ny: 1});
  ventana('frente', 4.85, 6.75, 0.6, yb, R, {vidrio: VID_BAJO, marco: MARCO, nx: 1, ny: 1});
  caja(1.72, 1.76, 1.3, 2.1, 0.13, R, 'metal', ACERO);
  caja(1.94, 1.98, 1.3, 2.1, 0.13, R, 'metal', ACERO);

  // Ground floor window band on the right
  for (let i = 0; i < 2; i++) {
    const a = 7.1 + i * 2.925, b = a + 2.925;
    ventana('frente', a, b, 0.9, 1.45, R, {vidrio: VID_BAJO, marco: MARCO, nx: 2, ny: 1, grosor: 0.06});
    ventana('frente', a, b, 1.45, yb, R, {vidrio: VID_BAJO, marco: MARCO, nx: 2, ny: 1, grosor: 0.06});
  }

  // Joint with the neighbour on the left
  pano('frente', 0.0, 0.03, 0, H, -0.01, 'liso', 0x85878a);

  // ---------- Entrance steps: black edges and light treads ----------
  const sx0 = 0.85, sx1 = 5.6;
  for (let i = 0; i < 4; i++) {
    const z0 = -1.5 + i * 0.33, y = 0.15 * (i + 1);
    caja(sx0, sx1, 0, y, z0, 0, 'liso', NEGRO);
    techo(sx0 + 0.04, sx1 - 0.04, z0 + 0.06, 0, y + 0.006, 'concreto', PISO);
  }

  // Steel handrails on both sides of the steps
  const pasamanos = (x) => {
    const g = 0.025;
    caja(x - g, x + g, 0.1, 1.05, -1.42, -1.37, 'metal', ACERO);
    caja(x - g, x + g, 0.5, 1.5, -0.45, -0.4, 'metal', ACERO);
    for (let k = 0; k < 3; k++) {
      const d = k * 0.3;
      const ya = 1.05 - d, yc = 1.5 - d;
      cuad([x - g, ya, -1.42], [x + g, ya, -1.42], [x + g, yc, -0.42], [x - g, yc, -0.42], 'metal', ACERO);
      cuad([x, ya - 0.05, -1.42], [x, ya, -1.42], [x, yc, -0.42], [x, yc - 0.05, -0.42], 'metal', ACERO);
      caja(x - g, x + g, yc - 0.05, yc, -0.42, 0, 'metal', ACERO);
    }
  };
  pasamanos(1.0);
  pasamanos(5.5);

  // Low brick wall with the utility meter boxes
  caja(0.05, 0.85, 0, 1.85, -0.85, 0, 'ladrillo', LADR);
  caja(0.05, 0.85, 1.85, 1.93, -0.85, 0, 'ladrillo', 0x8f5a43);
  caja(0.05, 0.85, 0, 0.75, -1.5, -0.85, 'ladrillo', LADR);
  pano('frente', 0.05, 0.85, 1.62, 1.7, -0.86, 'liso', NEGRO);
  pano('frente', 0.05, 0.85, 0.86, 0.94, -0.86, 'liso', NEGRO);
  caja(0.2, 0.7, 1.05, 1.52, -0.89, -0.85, 'metal', 0xaeb0ac);
  pano('frente', 0.3, 0.6, 1.25, 1.45, -0.9, 'vidrio', 0x4a5054);
  caja(0.27, 0.63, 0.25, 0.6, -1.5, -1.46, 'metal', 0xaeb0ac);

  // Security camera and floodlight at the upper left corner
  caja(0.36, 0.42, 6.62, 6.68, -0.35, 0, 'metal', 0xd5d6d4);
  caja(0.29, 0.49, 6.4, 6.62, -0.42, -0.22, 'liso', 0xdedfdd);
  caja(0.33, 0.45, 6.32, 6.4, -0.38, -0.26, 'vidrio', 0x222629);
  caja(0.08, 0.26, 6.72, 6.88, -0.14, 0, 'metal', 0x37393b);

  // ---------- Back: wings and patio, inferred with the same rhythm ----------
  const op = {vidrio: VID_ALTO, marco: MARCO, nx: 2, ny: 1};
  const niveles = [[1.0, 2.9], [4.2, 6.0]];
  for (let n = 0; n < 2; n++) {
    const a = niveles[n][0], b = niveles[n][1];
    ventana('fondo', 0.7, 3.3, a, b, 25.8, op);
    ventana('fondo', 10.5, 12.9, a, b, 25.8, op);
    if (n === 1) {
      ventana('fondo', 4.4, 6.85, a, b, 19.7, op);
      ventana('fondo', 7.15, 9.6, a, b, 19.7, op);
    }
    for (let k = 0; k < 2; k++) {
      const z = 20.3 + k * 2.7;
      ventana('der', z, z + 2.2, a, b, 4.0, op);
      ventana('izq', z, z + 2.2, a, b, 10.0, op);
    }
  }
  // Glazed doors opening onto the patio
  ventana('fondo', 4.4, 9.6, 0.1, 2.9, 19.7, {vidrio: VID_BAJO, marco: MARCO, nx: 4, ny: 1});
  // Floor line on the rear walls
  caja(4.0, 10.0, 3.35, 3.5, 19.7, 19.76, 'liso', REMATE);

  // ---------- Blank party walls: subtle floor joints ----------
  pano('izq', R, 25.8, 3.4, 3.46, -0.0, 'liso', REMATE);
  pano('der', R, 25.8, 3.4, 3.46, 13.4, 'liso', REMATE);
}
