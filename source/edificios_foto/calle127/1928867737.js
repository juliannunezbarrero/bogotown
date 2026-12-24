export const medidas = { ancho: 52.5, fondo: 29.3, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x3a3c41, OSC2 = 0x303237, FAJA = 0x494b50, NEGRO = 0x222428;
  const BLANCO = 0xd3d7da, GRIS = 0xa9adb0, CUB = 0x85898b, VID = 0x51606b, TINTA = 0xf2f2f2;

  // ---------- 1. Long dark showroom wing ----------
  caja(0, 35, 0, 4.8, 0.35, 24, 'liso', OSC);
  caja(0, 3.5, 0, 5.4, 0, 0.6, 'liso', OSC);        // left plain pier
  caja(31, 35, 0, 5.4, 0, 0.6, 'liso', OSC);        // right plain pier
  caja(3.5, 31, 4.2, 5.4, -0.12, 0.6, 'liso', FAJA); // projecting fascia
  caja(3.5, 31, 4.1, 4.2, -0.05, 0.4, 'metal', NEGRO);
  // parapets
  caja(0, 0.25, 4.8, 5.4, 0.6, 24, 'liso', OSC);
  caja(34.75, 35, 4.8, 5.4, 0.6, 3.5, 'liso', OSC);
  caja(0.25, 35, 4.8, 5.4, 23.75, 24, 'liso', OSC);
  // copings
  caja(0, 3.5, 5.4, 5.46, -0.04, 0.64, 'metal', OSC2);
  caja(3.5, 31, 5.4, 5.46, -0.16, 0.64, 'metal', OSC2);
  caja(31, 35, 5.4, 5.46, -0.04, 0.64, 'metal', OSC2);
  // low sheet roofs hidden behind the parapet
  inclinado(0.25, 34, 4.83, 0.6, 5.35, 12, 'metal', CUB);
  inclinado(0.25, 34, 5.35, 12, 4.83, 23.75, 'metal', CUB);
  for (let i = 0; i < 6; i++) {
    const x = 4 + i * 5;
    inclinado(x, x + 1, 4.92, 1.8, 5.32, 10.5, 'liso', 0xb9c6bd);
  }
  // panel joints on the recessed wall
  for (let x = 11.5; x < 31; x += 2.75) {
    caja(x, x + 0.04, 0.3, 4.1, 0.32, 0.36, 'liso', OSC2);
  }
  caja(3.5, 31, 0, 0.3, 0.28, 0.36, 'concreto', OSC2);
  // garage door on the left
  caja(6, 9.2, 0, 3.4, 0.29, 0.36, 'metal', OSC2);
  for (let i = 0; i < 11; i++) {
    caja(6.1, 9.1, 0.12 + i * 0.29, 0.31 + i * 0.29, 0.25, 0.3, 'metal', 0x44474c);
  }
  caja(5.88, 6, 0, 3.52, 0.2, 0.36, 'metal', NEGRO);
  caja(9.2, 9.32, 0, 3.52, 0.2, 0.36, 'metal', NEGRO);
  caja(6, 9.2, 3.4, 3.52, 0.2, 0.36, 'metal', NEGRO);
  // fascia signs
  aviso('frente', 11, 14.2, 4.3, 5.3, -0.15, 'renew', {fondo: FAJA, tinta: TINTA});
  aviso('frente', 14.25, 16.1, 4.82, 5.22, -0.15, 'USADOS', {fondo: FAJA, tinta: TINTA});
  aviso('frente', 14.25, 16.1, 4.42, 4.8, -0.15, 'by Renault', {fondo: FAJA, tinta: TINTA});
  caja(26.8, 26.86, 4.42, 5.2, -0.16, -0.1, 'liso', TINTA);
  aviso('frente', 27, 30.3, 4.4, 5.22, -0.15, 'Sanautos', {fondo: FAJA, tinta: TINTA});

  // ---------- 2. Tall dark block, set back ----------
  caja(34, 40, 0, 7.4, 3.5, 12, 'liso', OSC);
  caja(33.95, 40.05, 7.4, 7.5, 3.45, 12.05, 'metal', OSC2);
  techo(34.2, 39.8, 3.7, 11.8, 7.52, 'concreto', 0x6d7072);
  caja(36, 39.3, 1.7, 5.7, 3.42, 3.52, 'liso', NEGRO);
  aviso('frente', 37.4, 39.1, 5.1, 5.45, 3.39, '| Sanautos', {fondo: NEGRO, tinta: TINTA});
  aviso('frente', 36.2, 39.1, 3.75, 4.85, 3.39, 'renew', {fondo: NEGRO, tinta: TINTA});
  aviso('frente', 36.2, 39.1, 2.95, 3.2, 3.39, 'Vehículos usados multimarca,', {fondo: NEGRO, tinta: TINTA});
  aviso('frente', 36.2, 39.1, 2.6, 2.85, 3.39, 'a gasolina e híbridos,', {fondo: NEGRO, tinta: TINTA});
  aviso('frente', 36.2, 39.1, 2.25, 2.5, 3.39, 'reacondicionados y certificados', {fondo: NEGRO, tinta: TINTA});

  // rear body joining the wings
  caja(35, 43.5, 0, 5, 12, 24, 'liso', GRIS);
  techo(35, 43.5, 12, 24, 5.03, 'metal', CUB);
  caja(40, 43.5, 0, 6.9, 4.5, 12, 'liso', OSC);
  techo(40, 43.5, 4.5, 12, 6.93, 'concreto', 0x6d7072);

  // ---------- 3. Glazed entrance atrium with slanted crown ----------
  caja(40, 43.5, 0, 5.4, 2.3, 4.5, 'vidrio', VID);
  inclinado(40, 43.5, 5.4, 2.3, 6.6, 4.5, 'vidrio', 0x677883);
  cuad([40, 5.4, 2.3], [40, 6.6, 4.5], [40, 5.4, 4.5], [40, 5.4, 4.5], 'vidrio', VID);
  for (let i = 0; i <= 4; i++) {
    const x = 40 + i * 0.86;
    caja(x, x + 0.06, 0, 5.45, 2.22, 2.32, 'metal', 0x54585c);
    cuad([x, 5.44, 2.28], [x + 0.06, 5.44, 2.28], [x + 0.06, 6.64, 4.5], [x, 6.64, 4.5], 'metal', 0x54585c);
  }
  for (const y of [0, 1.2, 2.5, 3.5, 4.45, 5.38]) {
    caja(40, 43.5, y, y + 0.07, 2.2, 2.32, 'metal', 0x54585c);
    caja(39.94, 40.02, y, y + 0.07, 2.3, 3.5, 'metal', 0x54585c);
  }
  caja(40.4, 43.1, 2.5, 2.66, 1.45, 2.3, 'metal', NEGRO);  // entrance canopy
  caja(41.72, 41.78, 0.05, 2.45, 2.17, 2.25, 'metal', NEGRO);
  caja(41.55, 41.6, 0.9, 1.5, 2.13, 2.25, 'metal', GRIS);
  caja(41.9, 41.95, 0.9, 1.5, 2.13, 2.25, 'metal', GRIS);

  // ---------- 4. White two-storey corner volume ----------
  caja(43.5, 52.3, 0, 7.5, 1.5, 13, 'liso', BLANCO);
  // dark ground floor and sign band on the front
  pano('frente', 43.5, 52.3, 0, 2.7, 1.47, 'liso', OSC2);
  caja(43.5, 52.42, 2.7, 3.75, 1.25, 1.55, 'liso', OSC2);
  aviso('frente', 46.2, 51.4, 2.95, 3.65, 1.22, 'SANAUTOS', {fondo: OSC2, tinta: TINTA});
  aviso('frente', 46.8, 50.8, 2.73, 2.94, 1.22, 'Renault', {fondo: OSC2, tinta: TINTA});
  rejilla(43.7, 52.1, 0.15, 2.65, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.46, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  }, {margenX: 0.08, margenY: 0});
  // square upper windows
  ventana('frente', 45.5, 46.9, 4.2, 5.7, 1.5, {vidrio: 0x36424c, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 47.3, 48.7, 4.2, 5.7, 1.5, {vidrio: 0x36424c, marco: NEGRO, nx: 2, ny: 1});
  // facade joints
  for (const x of [45, 49.2, 50.8]) {
    caja(x, x + 0.03, 3.75, 7.5, 1.48, 1.51, 'liso', 0xb8bdc0);
  }
  // roof parapet
  caja(43.5, 52.35, 7.5, 7.7, 1.45, 1.7, 'liso', BLANCO);
  caja(52.1, 52.35, 7.5, 7.7, 1.7, 4.5, 'liso', BLANCO);
  caja(52.1, 52.35, 7.5, 7.7, 4.5, 13, 'liso', OSC);
  caja(43.5, 43.75, 7.5, 7.7, 1.7, 13, 'liso', BLANCO);
  caja(43.75, 52.1, 7.5, 7.7, 12.75, 13, 'liso', BLANCO);
  techo(43.75, 52.1, 1.7, 12.75, 7.53, 'concreto', 0x7d8082);

  // side street: white corner strip with poster, then dark cladding
  caja(52.25, 52.38, 3.75, 7.5, 4.5, 13, 'liso', OSC);
  caja(52.25, 52.38, 0, 2.7, 1.5, 13, 'liso', OSC2);
  caja(52.25, 52.42, 2.7, 3.75, 1.5, 13, 'liso', OSC2);
  caja(52.25, 52.37, 4, 6.6, 2, 4.1, 'liso', 0xb9b8ac);
  aviso('der', 2.15, 3.95, 5.5, 6.2, 52.39, 'Renault', {fondo: 0xb9b8ac, tinta: 0x33363a});
  aviso('der', 5, 9, 2.9, 3.55, 52.44, 'Sanautos', {fondo: OSC2, tinta: TINTA});
  rejilla(1.8, 12.8, 0.15, 2.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 52.38, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  }, {margenX: 0.08, margenY: 0});
  ventana('der', 5.2, 7.4, 4.2, 5.7, 52.38, {vidrio: 0x44515b, marco: GRIS, nx: 2, ny: 1});
  ventana('der', 8.8, 12.3, 4.2, 5.7, 52.38, {vidrio: 0x44515b, marco: GRIS, nx: 3, ny: 1});

  // ---------- 5. Lower white service wing on the side street ----------
  caja(43.5, 52.2, 0, 5.6, 13, 28.6, 'liso', BLANCO);
  caja(43.45, 52.25, 5.6, 5.7, 12.95, 28.65, 'metal', GRIS);
  techo(43.7, 52, 13.2, 28.4, 5.72, 'metal', CUB);
  caja(52.1, 52.38, 2.9, 4.2, 13, 28.6, 'liso', OSC2);
  aviso('der', 15.5, 20.5, 3.15, 3.95, 52.4, 'Posventa', {fondo: OSC2, tinta: TINTA});
  ventana('der', 13.6, 17.2, 0.3, 2.7, 52.2, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  ventana('der', 17.8, 21.4, 0.3, 2.7, 52.2, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  caja(52.15, 52.28, 0, 2.8, 22.4, 27.4, 'metal', 0x74787b);
  for (let i = 0; i < 8; i++) {
    caja(52.25, 52.32, 0.2 + i * 0.32, 0.24 + i * 0.32, 22.4, 27.4, 'metal', 0x54585c);
  }

  // ---------- 6. Plain rear elevation with high windows ----------
  for (let i = 0; i < 7; i++) {
    const x = 3 + i * 4.6;
    ventana('fondo', x, x + 2, 2.9, 3.9, 24, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  }
  caja(37.5, 38.6, 0, 2.2, 23.95, 24.06, 'metal', 0x54585c);
  for (let i = 0; i < 3; i++) {
    const x = 44.5 + i * 2.6;
    ventana('fondo', x, x + 1.6, 3, 4.2, 28.6, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  }

  // ---------- 7. Rooftop equipment ----------
  caja(46, 47.6, 7.5, 7.75, 8, 9.4, 'metal', GRIS);
  caja(49, 50.2, 7.5, 7.75, 8.2, 9.4, 'metal', GRIS);
  caja(37, 38.8, 4.95, 5.9, 16, 17.6, 'metal', GRIS);
  caja(40, 41.4, 4.95, 5.8, 18, 19.4, 'metal', GRIS);
}
