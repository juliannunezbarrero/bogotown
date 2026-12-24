export const medidas = { ancho: 6.9, fondo: 4.4, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PINK = 0xcd9184, PINK2 = 0xb97c70, BRICK = 0xa9694f, BRICK2 = 0x9a5f49;
  const GRIS = 0x7d8080, OSC = 0x4a4e50, MARCO = 0xd9d6cf, VID = 0x59666d, CONC = 0x9c948a;
  const D = 4.4, H = 7.8, T = 9.0;
  // x of the oblique party walls at a given depth
  const xi = z => 0.9 - 0.9 * z / D;
  const xd = z => 6.9 - 0.9 * z / D;

  // solid core, just inside the oblique envelope
  caja(0.95, 5.95, 0, H - 0.05, 0.04, D - 0.04, 'ladrillo', BRICK);

  // main facade: painted brick, three storeys
  pano('frente', 0.9, 6.9, 0, H, 0, 'ladrillo', PINK);
  // back
  pano('fondo', 0, 6, 0, T, D, 'ladrillo', BRICK2);
  // oblique party walls, bare brick up to the roof
  cuad([0.9, 0, 0], [0, 0, D], [0, T, D], [0.9, T, 0], 'ladrillo', BRICK);
  cuad([6.9, 0, 0], [6, 0, D], [6, T, D], [6.9, T, 0], 'ladrillo', BRICK2);
  // slab over the third storey
  cuad([0.9, H, 0], [6.9, H, 0], [6, H, D], [0, H, D], 'concreto', CONC);

  // slab lines and plinth on the facade
  caja(0.9, 6.9, 0, 0.3, -0.05, 0.04, 'concreto', CONC);
  caja(0.9, 6.9, 2.58, 2.7, -0.04, 0.04, 'liso', PINK2);
  caja(0.9, 6.9, 5.18, 5.3, -0.04, 0.04, 'liso', PINK2);
  caja(0.9, 6.9, 7.72, 7.86, -0.07, 0.04, 'concreto', CONC);

  // windows, with sills
  const vent = (a0, a1, y0, y1, nx) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VID, marco: MARCO, nx: nx, ny: 1});
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.09, y0, -0.1, 0.04, 'concreto', 0xb5a397);
  };
  // third storey: one medium and one wide window
  vent(1.6, 3.05, 5.98, 7.1, 3);
  vent(3.95, 6.2, 5.98, 7.1, 4);
  // second storey
  vent(2.55, 3.85, 3.5, 4.4, 3);
  vent(4.95, 6.2, 3.5, 4.4, 3);
  // ground floor
  vent(2.7, 3.7, 1.0, 1.95, 2);
  vent(5.3, 6.25, 1.0, 1.95, 2);
  // entrance doors
  const puerta = (a0, a1, col) => {
    caja(a0 - 0.07, a1 + 0.07, 0, 2.22, -0.06, 0.04, 'metal', 0x6a625c);
    caja(a0, a1, 0.05, 2.14, -0.09, 0, 'metal', col);
    pano('frente', a0 + 0.15, a1 - 0.15, 1.45, 1.95, -0.1, 'vidrio', VID);
    caja(a1 - 0.14, a1 - 0.08, 1.0, 1.12, -0.12, -0.08, 'metal', 0xc0bdb5);
  };
  puerta(1.3, 2.2, 0x6b4438);
  puerta(4.1, 4.95, 0x7c7f80);

  // top level: brick at the left corner, grey glazed/sheet enclosure to the right
  pano('frente', 0.9, 2.3, H, T, 0, 'ladrillo', BRICK);
  pano('frente', 2.3, 6.9, H, T, 0, 'metal', GRIS);
  rejilla(2.3, 6.9, H + 0.08, T - 0.02, 5, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0 + 0.1, y1 - 0.06, 0,
      {vidrio: i % 2 ? 0x596163 : 0x6d7678, marco: 0x8b8e8c, grosor: 0.05, saliente: 0.04});
  }, {margenX: 0.04, margenY: 0});

  // thin sheet roof, slightly higher at the back, eave over the facade
  const f = -0.25, y0 = T, y1 = T + 0.14, e = 0.09;
  const a = [0.9, y0, f], b = [6.9, y0, f], c = [6, y1, D], d = [0, y1, D];
  const up = p => [p[0], p[1] + e, p[2]];
  cuad(a, b, c, d, 'metal', OSC);
  cuad(up(a), up(b), up(c), up(d), 'metal', 0x85847f);
  cuad(a, b, up(b), up(a), 'metal', OSC);
  cuad(b, c, up(c), up(b), 'metal', OSC);
  cuad(c, d, up(d), up(c), 'metal', OSC);
  cuad(d, a, up(a), up(d), 'metal', OSC);
  // brick closing the small wedges under the sloping sheet
  cuad([0.9, T, 0], [0, T, D], [0, y1, D], [0.9, T + 0.01, 0], 'ladrillo', BRICK);
  cuad([6.9, T, 0], [6, T, D], [6, y1, D], [6.9, T + 0.01, 0], 'ladrillo', BRICK2);
  pano('fondo', 0, 6, T, y1, D, 'ladrillo', BRICK2);
  // corrugation ribs, following the skewed plan
  for (let i = 1; i < 12; i++) {
    const s = i * 0.5;
    cuad([0.9 + s, y0 + e, f], [0.94 + s, y0 + e + 0.05, f],
         [0.04 + s, y1 + e + 0.05, D], [s, y1 + e, D], 'metal', 0x74736f);
  }

  // concrete slab edges showing on the left party wall
  for (const y of [2.58, 5.18, 7.72]) {
    cuad([xi(0.02) - 0.012, y, 0.02], [xi(4.3) - 0.012, y, 4.3],
         [xi(4.3) - 0.012, y + 0.1, 4.3], [xi(0.02) - 0.012, y + 0.1, 0.02], 'concreto', 0xa08674);
    cuad([xd(0.1) + 0.012, y, 0.1], [xd(4.3) + 0.012, y, 4.3],
         [xd(4.3) + 0.012, y + 0.1, 4.3], [xd(0.1) + 0.012, y + 0.1, 0.1], 'concreto', 0xa08674);
  }

  // modest rear windows, kept flush within the lot
  for (let k = 0; k < 3; k++) {
    const y = 1.0 + k * 2.6;
    ventana('fondo', 1.0, 2.1, y, y + 1.0, D - 0.02, {vidrio: VID, marco: MARCO, saliente: 0.02, nx: 2});
    ventana('fondo', 3.9, 5.0, y, y + 1.0, D - 0.02, {vidrio: VID, marco: MARCO, saliente: 0.02, nx: 2});
    pano('fondo', 1.07, 2.03, y + 0.07, y + 0.93, D, 'vidrio', VID);
    pano('fondo', 3.97, 4.93, y + 0.07, y + 0.93, D, 'vidrio', VID);
  }
}
