export const medidas = { ancho: 21.9, fondo: 15.6, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAN = 0xbdb39c, WHITE = 0xd9d6cd, CONC = 0x8d877b, CONCD = 0x777167;
  const DARK = 0x26241f, GLASS = 0x39444a, FRAME = 0x2b2622, AWN = 0x5d564c, AWN2 = 0x7b776b;
  const STEEL = 0x25272a, BRICK = 0x6b4034, WOOD = 0x94714c;
  const gl = (nx, ny) => ({ vidrio: GLASS, marco: FRAME, nx: nx, ny: ny || 1 });
  const floors = [[5.1, 6.5], [7.8, 9.2], [10.5, 11.8]];

  // ---------- Main volumes ----------
  caja(0, 20.7, 0, 4.2, 1.5, 15.6, 'liso', 0x4a433b);          // recessed ground floor
  caja(0, 21.2, 4.1, 12.3, 0.6, 15.6, 'concreto', TAN);        // upper core
  caja(21.0, 21.5, 4.1, 13.1, 2.7, 15.6, 'concreto', TAN);     // side street skin
  caja(0, 21.5, 4.0, 4.2, 0, 1.6, 'liso', 0x55504a);           // soffit

  // ---------- Left bay ----------
  caja(0, 5.9, 4.1, 11.8, 0.25, 0.7, 'concreto', WHITE);
  caja(0, 0.65, 4.1, 11.8, 0, 0.3, 'concreto', TAN);
  caja(5.9, 8.35, 4.1, 11.8, 0, 0.7, 'concreto', WHITE);
  caja(0.65, 5.9, 4.1, 5.1, 0, 0.3, 'concreto', WHITE);
  caja(0.65, 5.9, 6.5, 7.8, 0, 0.3, 'concreto', WHITE);
  caja(0.65, 5.9, 9.2, 10.5, 0, 0.3, 'concreto', WHITE);
  caja(0, 2.2, 6.7, 7.75, -0.25, 0.05, 'concreto', TAN);
  caja(0, 2.2, 9.4, 10.45, -0.25, 0.05, 'concreto', TAN);
  for (const f of floors) {
    ventana('frente', 0.65, 4.0, f[0], f[1], 0.25, gl(2));
    ventana('frente', 4.0, 5.4, f[0], f[1], 0.25, gl(1));
    ventana('frente', 5.4, 5.9, f[0], f[1], 0.25, gl(1));
  }

  // ---------- Recessed centre ----------
  pano('frente', 8.35, 12.2, 4.2, 11.8, 0.58, 'concreto', WHITE);
  ventana('frente', 8.4, 9.75, floors[0][0], floors[0][1], 0.57, gl(2));
  ventana('frente', 9.75, 10.95, floors[0][0], floors[0][1], 0.57, { vidrio: 0x8d979b, marco: FRAME });
  ventana('frente', 10.95, 12.15, floors[0][0], floors[0][1], 0.57, gl(2));
  for (let k = 1; k < 3; k++) {
    ventana('frente', 8.4, 8.8, floors[k][0], floors[k][1], 0.57, gl(1));
    ventana('frente', 8.8, 11.6, floors[k][0], floors[k][1], 0.57, gl(1));
    ventana('frente', 11.6, 12.15, floors[k][0], floors[k][1], 0.57, gl(1));
  }
  caja(9.2, 9.36, 7.15, 7.3, 0.53, 0.6, 'metal', 0x4a4640);
  // timber slats below the first window
  caja(8.35, 12.2, 4.15, 5.05, 0.5, 0.62, 'liso', 0x5b4632);
  for (let i = 0; i < 9; i++) {
    const y = 4.18 + i * 0.097;
    caja(8.37, 12.18, y, y + 0.065, 0.43, 0.52, 'liso', i % 2 ? WOOD : 0xa58560);
  }

  // ---------- Right pier and wrapping corner bay ----------
  caja(12.2, 15.1, 4.1, 11.8, 0, 0.7, 'concreto', TAN);
  caja(15.1, 21.2, 4.1, 11.8, 0.3, 0.7, 'concreto', TAN);
  caja(15.1, 21.5, 4.1, 5.1, 0, 2.75, 'concreto', TAN);
  caja(15.1, 21.5, 6.5, 6.7, 0, 2.75, 'concreto', TAN);
  caja(15.0, 21.9, 6.7, 7.8, -0.5, 2.75, 'concreto', CONC);
  caja(15.0, 21.9, 9.2, 10.5, -0.5, 2.75, 'concreto', CONC);
  for (const f of floors) {
    ventana('frente', 15.1, 15.6, f[0], f[1], 0.3, gl(1));
    ventana('frente', 15.6, 21.2, f[0], f[1], 0.3, gl(4));
    ventana('der', 0.3, 2.7, f[0], f[1], 21.2, gl(2));
  }

  // ---------- Heavy concrete parapet ----------
  caja(0, 21.9, 11.8, 13.1, -0.7, 0.3, 'concreto', CONC);
  caja(21.2, 21.9, 11.8, 13.1, 0.3, 3.2, 'concreto', CONC);
  caja(0, 0.3, 12.2, 13.1, 0.3, 15.6, 'concreto', CONC);
  caja(0, 21.5, 12.2, 13.1, 15.3, 15.6, 'concreto', CONC);
  pano('frente', 0, 21.9, 11.8, 11.95, -0.715, 'concreto', CONCD);
  techo(0.3, 21.2, 0.3, 15.3, 12.32, 'concreto', 0x7c776d);
  // two small pointed skylights on the parapet
  for (const x of [11.0, 12.0]) {
    cuad([x, 13.1, -0.45], [x + 0.5, 13.1, -0.45], [x + 0.3, 13.75, -0.2], [x + 0.28, 13.75, -0.2], 'vidrio', 0x9aa6aa);
    cuad([x + 0.5, 13.1, -0.45], [x + 0.5, 13.1, 0.1], [x + 0.3, 13.75, -0.2], [x + 0.3, 13.75, -0.2], 'metal', 0x8a8d8c);
    cuad([x, 13.1, -0.45], [x, 13.1, 0.1], [x + 0.28, 13.75, -0.2], [x + 0.28, 13.75, -0.2], 'metal', 0x8a8d8c);
  }

  // ---------- Stepped upper floors ----------
  caja(2, 16.2, 12.2, 14.6, 1.0, 5.4, 'concreto', CONC);
  caja(1, 21.5, 12.2, 14.4, 3.2, 5.4, 'concreto', CONC);
  caja(1, 21.5, 12.2, 16.0, 5.2, 15.6, 'concreto', TAN);
  caja(0.9, 21.7, 15.8, 16.8, 5.0, 15.6, 'concreto', CONC);
  techo(1.1, 21.5, 5.2, 15.4, 16.82, 'concreto', 0x807b71);
  rejilla(2.6, 15.6, 13.1, 14.1, 4, 1, (a, b, c, d) => ventana('frente', a, b, c, d, 1.0, gl(2)), { margenX: 0.25, margenY: 0 });
  ventana('frente', 16.8, 21.2, 13.1, 14.0, 3.2, gl(3));
  ventana('frente', 2, 8, 14.65, 15.75, 5.2, gl(4));
  ventana('frente', 9, 15, 14.65, 15.75, 5.2, gl(4));
  ventana('frente', 16.2, 21.4, 14.65, 15.75, 5.2, gl(3));
  ventana('der', 5.3, 7.9, 14.65, 15.75, 21.5, gl(2));
  ventana('der', 10.9, 14.8, 14.65, 15.75, 21.5, gl(3));
  // lift / stair housing
  caja(18.6, 20.8, 16.7, 17.7, 8.2, 10.4, 'concreto', CONC);
  caja(18.5, 20.9, 17.65, 17.8, 8.1, 10.5, 'concreto', CONCD);
  caja(6, 7.2, 16.7, 17.4, 9, 10.2, 'concreto', CONCD);

  // ---------- Side street facade ----------
  for (const f of floors) {
    ventana('der', 5.3, 7.9, f[0], f[1], 21.5, gl(3));
    ventana('der', 10.9, 14.8, f[0], f[1], 21.5, gl(4));
  }
  ventana('der', 10.9, 14.8, 13.0, 14.2, 21.5, gl(4));
  ventana('der', 5.5, 7.9, 13.0, 14.2, 21.5, gl(3));
  // side shopfronts
  for (let i = 0; i < 5; i++) {
    const z = 1.9 + i * 2.7;
    if (i === 3) {
      ventana('der', z, z + 2.3, 0.1, 3.3, 20.7, { vidrio: 0x5a2a26, marco: 0x9a2a28, nx: 2, ny: 1 });
    } else {
      ventana('der', z, z + 2.3, 0.5, 3.3, 20.7, gl(3));
    }
    caja(21.15, 21.4, 0, 4.1, z - 0.32, z - 0.07, 'liso', 0x4b443b);
  }
  caja(21.15, 21.4, 0, 4.1, 15.3, 15.6, 'liso', 0x4b443b);
  // side awning
  cuad([21.5, 4.35, 0], [21.5, 4.35, 15.4], [21.88, 3.6, 15.4], [21.88, 3.6, -0.6], 'liso', AWN);
  cuad([21.88, 3.6, -0.6], [21.88, 3.6, 15.4], [21.88, 3.35, 15.4], [21.88, 3.35, -0.6], 'liso', 0x4a443c);
  aviso('der', 10.4, 13.2, 2.8, 3.4, 21.89, 'LA FACULTAD', { fondo: 0x17191a, tinta: 0xf2f2ee });
  caja(21.8, 21.87, 2.8, 3.5, 10.4, 13.2, 'metal', STEEL);

  // ---------- Ground floor: left premises ----------
  caja(0, 7.0, 0, 1.0, 0.1, 1.6, 'liso', 0x2c2a28);
  caja(0, 0.35, 0, 4.1, 0, 1.6, 'concreto', TAN);
  caja(6.6, 7.4, 0, 4.1, 0.1, 1.6, 'ladrillo', BRICK);
  ventana('frente', 0.4, 3.4, 1.0, 3.7, 1.5, gl(3));
  ventana('frente', 3.4, 6.5, 1.0, 3.7, 1.5, gl(3));
  baranda('frente', 0.35, 6.6, 1.0, 0.15, { alto: 0.95, color: STEEL, cada: 0.22 });
  caja(0.5, 6.4, 1.85, 1.93, 0.35, 0.75, 'liso', 0x6d3c2c);
  caja(0.35, 6.6, 1.0, 1.9, 0.55, 0.62, 'liso', DARK);
  // double awning
  inclinado(0.6, 7.6, 4.1, -0.8, 4.65, 0, 'liso', AWN);
  cuad([0.6, 4.1, -0.8], [7.6, 4.1, -0.8], [7.6, 3.9, -0.8], [0.6, 3.9, -0.8], 'liso', 0x453f37);
  inclinado(0.6, 7.4, 3.45, -1.3, 3.95, -0.1, 'liso', AWN2);
  cuad([0.6, 3.45, -1.3], [7.4, 3.45, -1.3], [7.4, 3.3, -1.3], [0.6, 3.3, -1.3], 'liso', AWN2);
  cuad([7.6, 4.1, -0.8], [7.6, 4.65, 0], [7.6, 3.9, 0], [7.6, 3.9, -0.8], 'liso', AWN);
  caja(0.55, 0.63, 0, 4.1, -0.05, 0.05, 'metal', STEEL);

  // ---------- Entrance steps ----------
  for (let i = 0; i < 6; i++) {
    const z = -0.9 + i * 0.3;
    caja(7.4, 10.5, 0, 0.167 * (i + 1), z, 1.6, 'ladrillo', i % 2 ? 0x70493c : 0x65402f);
    caja(7.4, 10.5, 0.167 * (i + 1) - 0.03, 0.167 * (i + 1) + 0.005, z - 0.02, z + 0.05, 'liso', 0x3d2d26);
  }
  caja(7.2, 7.4, 0, 1.3, -0.95, 0.2, 'liso', 0x3b3d40);
  caja(6.6, 7.2, 0, 1.15, -0.9, 0.12, 'liso', 0x45474a);
  ventana('frente', 7.6, 9.1, 1.0, 3.6, 1.5, gl(2));
  caja(9.2, 10.5, 1.0, 4.1, 1.35, 1.55, 'liso', 0x35312d);
  caja(7.38, 7.48, 0, 4.1, -0.05, 0.05, 'metal', STEEL);

  // ---------- Boliclub terrace ----------
  caja(10.8, 16.3, 0, 0.8, -0.9, 1.6, 'liso', 0x2a2825);
  caja(10.5, 16.7, 0.72, 0.95, -1.42, 1.6, 'metal', STEEL);
  techo(10.55, 16.65, -1.38, 1.5, 0.96, 'liso', 0xa58a68);
  for (let i = 1; i < 12; i++) {
    const x = 10.55 + i * 0.51;
    techo(x, x + 0.025, -1.38, 1.5, 0.966, 'liso', 0x6d573f);
  }
  caja(10.6, 10.74, 0.9, 3.4, -1.4, -1.26, 'metal', STEEL);
  caja(16.45, 16.59, 0.9, 3.4, -1.4, -1.26, 'metal', STEEL);
  caja(10.6, 16.59, 2.25, 2.37, -1.4, -1.28, 'metal', STEEL);
  caja(11.2, 15.8, 2.37, 3.35, -1.38, -1.32, 'liso', 0x202020);
  aviso('frente', 11.2, 15.8, 2.42, 3.28, -1.4, 'BOLICLUB', { fondo: 0xf0efea, tinta: 0x1c1c1e });
  ventana('frente', 10.8, 13.4, 1.0, 3.6, 1.5, gl(3));
  caja(13.5, 16.6, 1.0, 4.1, 1.38, 1.55, 'ladrillo', BRICK);
  caja(16.6, 16.8, 0, 4.1, 0.1, 1.6, 'liso', 0x3c342d);
  // main awning
  inclinado(7.4, 17.2, 3.65, -1.46, 4.3, 0, 'liso', AWN);
  cuad([7.4, 3.65, -1.46], [17.2, 3.65, -1.46], [17.2, 3.3, -1.46], [7.4, 3.3, -1.46], 'liso', 0x4c463d);
  cuad([7.4, 3.65, -1.46], [7.4, 4.3, 0], [7.4, 3.3, 0], [7.4, 3.3, -1.46], 'liso', AWN);
  cuad([17.2, 3.65, -1.46], [17.2, 4.3, 0], [17.2, 3.3, 0], [17.2, 3.3, -1.46], 'liso', AWN);

  // ---------- Pandebono premises ----------
  caja(16.8, 21.4, 0, 0.95, 0.0, 0.3, 'ladrillo', 0x7a5142);
  caja(16.8, 20.8, 0, 0.3, 0.3, 1.6, 'concreto', 0x6d675e);
  ventana('frente', 16.9, 20.6, 1.1, 3.4, 1.5, { vidrio: 0x5a5140, marco: FRAME, nx: 4, ny: 1 });
  caja(16.9, 20.6, 0.3, 1.1, 1.25, 1.55, 'liso', 0xa39175);
  caja(21.15, 21.4, 0, 4.1, 0.05, 0.3, 'liso', 0x4b443b);
  inclinado(17.2, 21.88, 3.6, -1.1, 4.3, 0, 'liso', AWN);
  cuad([17.2, 3.6, -1.1], [21.88, 3.6, -1.1], [21.88, 3.35, -1.1], [17.2, 3.35, -1.1], 'liso', 0x4a443c);
  cuad([21.88, 3.6, -1.1], [21.5, 4.3, 0], [21.88, 3.6, 0], [21.88, 3.35, -1.1], 'liso', AWN);
  caja(13.0, 20.3, 4.38, 5.05, -0.08, 0.02, 'liso', 0xb8432a);
  aviso('frente', 13.0, 20.3, 4.38, 5.05, -0.095, 'PANDEBONO DEL VALLE', { fondo: 0xd04f30, tinta: 0xf1eee6 });

  // ---------- Back facade (inferred) ----------
  for (const f of [[5.1, 6.5], [7.8, 9.2], [10.5, 11.8], [13.4, 14.8]]) {
    rejilla(1.6, 20.6, f[0], f[1], 5, 1, (a, b, c, d) => ventana('fondo', a, b, c, d, 15.6, gl(2)), { margenX: 0.7, margenY: 0 });
  }
  ventana('fondo', 3, 5, 1.2, 2.8, 15.6, gl(2));
  ventana('fondo', 14, 16, 1.2, 2.8, 15.6, gl(2));
  pano('fondo', 9.5, 10.7, 0, 2.3, 15.62, 'metal', 0x4a4d4f);

  // ---------- Left party wall: blank, windows only above the neighbour ----------
  ventana('izq', 7, 9, 13.6, 14.9, 1.0, gl(2));
  ventana('izq', 11, 13, 13.6, 14.9, 1.0, gl(2));
}
