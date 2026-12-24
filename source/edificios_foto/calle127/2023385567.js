export const medidas = { ancho: 13.1, fondo: 25.5, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e5e3, ROJO = 0xc9302f, NEGRO = 0x1b1c20, GRIS = 0x8d8c89,
        VID = 0x3c4850, MARCO = 0x2a2c2f, TECHO = 0x6f6e6b, SOFITO = 0xdcdad4, LUZ = 0xfff3d0;

  // ---------- main volumes ----------
  caja(0.02, 7.56, 0, 4.0, 2.4, 3.6, 'liso', BLANCO);           // ground floor front
  caja(0.02, 7.6, 0, 8.4, 3.6, 7, 'liso', BLANCO);              // left body, front
  caja(0.02, 7.6, 0, 8.3, 7, 25.4, 'concreto', GRIS);           // left body, back
  caja(7.6, 12.98, 3.0, 8.2, 5.6, 25.4, 'concreto', GRIS);      // right body, upper
  caja(10.7, 12.98, 0, 3.0, 5.6, 25.4, 'concreto', GRIS);       // right body, ground
  caja(7.6, 10.7, 0, 3.0, 9.5, 25.4, 'liso', BLANCO);           // back of the passage

  // ---------- white upper facade ----------
  caja(1.6, 7.6, 5.55, 8.5, 3.0, 3.6, 'liso', BLANCO);          // projecting sign box
  caja(4.0, 4.4, 4.0, 5.55, 3.15, 3.6, 'liso', BLANCO);
  caja(7.15, 7.6, 4.0, 5.55, 3.05, 3.6, 'liso', BLANCO);
  caja(1.6, 1.95, 4.0, 5.55, 3.15, 3.6, 'liso', BLANCO);
  ventana('frente', 2.3, 3.85, 4.08, 4.95, 3.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 4.5, 7.05, 4.08, 4.95, 3.6, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  aviso('frente', 2.0, 7.2, 6.65, 7.85, 2.98, 'Jaime Gourmet', {fondo: BLANCO, tinta: 0x26385a});
  aviso('frente', 3.3, 5.9, 6.2, 6.6, 2.98, 'Cocina Peruana', {fondo: BLANCO, tinta: 0x4a4a52});

  // ---------- slanted red wall on the left ----------
  cuad([0.02, 4.0, 1.5], [1.6, 4.0, 3.02], [1.6, 8.5, 3.02], [0.02, 8.5, 1.5], 'liso', ROJO);
  cuad([0.02, 4.0, 1.5], [0.02, 4.0, 3.6], [0.02, 8.5, 3.6], [0.02, 8.5, 1.5], 'concreto', GRIS);
  // its black eave
  const e0 = [0.02, 1.15], e1 = [1.6, 2.65];
  cuad([e0[0], 8.45, e0[1]], [e1[0], 8.45, e1[1]], [e1[0], 8.65, e1[1]], [e0[0], 8.65, e0[1]], 'liso', NEGRO);
  cuad([e0[0], 8.45, e0[1]], [e1[0], 8.45, e1[1]], [1.6, 8.45, 3.7], [0.02, 8.45, 3.7], 'liso', NEGRO);
  cuad([e0[0], 8.65, e0[1]], [e1[0], 8.65, e1[1]], [1.6, 8.65, 3.7], [0.02, 8.65, 3.7], 'liso', NEGRO);
  cuad([0.02, 8.45, 1.15], [0.02, 8.65, 1.15], [0.02, 8.65, 3.7], [0.02, 8.45, 3.7], 'liso', NEGRO);
  // eave over the white box
  caja(1.6, 7.6, 8.45, 8.65, 2.65, 3.7, 'liso', NEGRO);
  for (let i = 0; i < 4; i++) {
    const x = 2.3 + i * 1.5;
    caja(x, x + 0.16, 8.41, 8.46, 2.72, 2.88, 'liso', LUZ);
  }

  // ---------- right red facade ----------
  pano('frente', 7.6, 12.98, 5.15, 8.2, 5.58, 'liso', ROJO);
  pano('frente', 10.7, 12.98, 4.5, 5.15, 5.58, 'liso', ROJO);
  pano('frente', 10.7, 12.98, 0, 4.5, 5.58, 'liso', NEGRO);
  pano('frente', 7.6, 10.7, 3.0, 5.15, 5.58, 'liso', NEGRO);
  ventana('frente', 7.7, 10.6, 4.15, 5.08, 5.57, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  aviso('frente', 10.9, 11.4, 3.55, 3.85, 5.55, 'AV', {fondo: NEGRO, tinta: 0xdddddd});
  caja(7.6, 12.98, 8.15, 8.35, 5.25, 5.75, 'liso', NEGRO);
  for (let i = 0; i < 4; i++) {
    const x = 8.2 + i * 1.3;
    caja(x, x + 0.16, 8.11, 8.16, 5.32, 5.48, 'liso', LUZ);
  }

  // ---------- covered passage ----------
  pano('der', 5.6, 9.5, 0, 3.0, 7.615, 'liso', BLANCO);
  pano('izq', 5.6, 9.5, 0, 3.0, 10.685, 'liso', BLANCO);
  ventana('frente', 7.8, 9.1, 0.6, 2.5, 9.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(9.4, 10.4, 0, 2.4, 9.44, 9.5, 'metal', 0x3a3b3e);

  // ---------- black canopy with the swept-up right end ----------
  const T = 4.02, B = 2.95, ZW = 2.42;
  caja(0.02, 5.4, B, T, 1.0, ZW, 'liso', NEGRO);
  const borde = [
    [5.4, 1.0, 2.95], [5.75, 1.0, 3.0], [6.1, 1.0, 3.14], [6.4, 1.03, 3.35],
    [6.7, 1.12, 3.6], [6.95, 1.28, 3.78], [7.2, 1.52, 3.84], [7.42, 1.92, 3.84], [7.56, 2.42, 3.84]
  ];
  for (let i = 0; i < borde.length - 1; i++) {
    const a = borde[i], b = borde[i + 1];
    cuad([a[0], a[2], a[1]], [b[0], b[2], b[1]], [b[0], T, b[1]], [a[0], T, a[1]], 'liso', NEGRO);
    cuad([a[0], a[2], a[1]], [b[0], b[2], b[1]], [b[0], B, ZW], [a[0], B, ZW], 'liso', SOFITO);
    cuad([a[0], T, a[1]], [b[0], T, b[1]], [b[0], T, ZW], [a[0], T, ZW], 'liso', NEGRO);
  }
  // thin edge running back along the side
  caja(7.5, 7.6, 3.84, T, 2.4, 5.6, 'liso', NEGRO);
  // sloping tail over the passage
  const zc = 5.06, xa = 7.6, xb = 10.95, ya = 4.02, yb = 3.12;
  cuad([xa, ya - 0.18, zc], [xb, yb - 0.18, zc], [xb, yb, zc], [xa, ya, zc], 'liso', NEGRO);
  cuad([xa, ya, zc], [xb, yb, zc], [xb, yb, 5.6], [xa, ya, 5.6], 'liso', NEGRO);
  cuad([xa, ya - 0.18, zc], [xb, yb - 0.18, zc], [xb, 2.94, 5.6], [xa, 3.0, 5.6], 'liso', SOFITO);
  cuad([xb, yb - 0.18, zc], [xb, yb, zc], [xb, yb, 5.6], [xb, 2.94, 5.6], 'liso', NEGRO);
  // canopy downlights
  for (let i = 0; i < 4; i++) {
    const x = 1.5 + i * 1.15;
    caja(x, x + 0.16, B - 0.04, B + 0.01, 1.2, 1.36, 'liso', LUZ);
  }

  // ---------- ground floor under the canopy ----------
  pano('frente', 0.02, 1.25, 0, B, 2.38, 'liso', NEGRO);
  // red entrance portal
  caja(1.25, 1.6, 0, 2.75, 1.75, 2.4, 'liso', ROJO);
  caja(3.0, 3.25, 0, 2.75, 1.75, 2.4, 'liso', ROJO);
  caja(1.6, 3.0, 2.48, 2.75, 1.75, 2.4, 'liso', ROJO);
  ventana('frente', 1.6, 3.0, 0.02, 2.48, 2.38, {vidrio: 0x2b3338, marco: MARCO, nx: 2, ny: 1});
  caja(2.22, 2.25, 0.8, 1.6, 2.26, 2.38, 'metal', 0xb8babc);
  caja(2.35, 2.38, 0.8, 1.6, 2.26, 2.38, 'metal', 0xb8babc);
  // shop windows with white piers and dark plinth
  ventana('frente', 4.2, 5.6, 0.45, 2.6, 2.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 5.85, 7.3, 0.45, 2.6, 2.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(4.05, 4.2, 0, 2.8, 2.2, 2.4, 'liso', BLANCO);
  caja(5.6, 5.85, 0, 2.8, 2.2, 2.4, 'liso', BLANCO);
  caja(7.3, 7.56, 0, 2.8, 2.2, 2.4, 'liso', BLANCO);
  caja(4.05, 7.56, 2.62, 2.85, 2.2, 2.4, 'liso', BLANCO);
  caja(4.2, 5.6, 0, 0.42, 2.24, 2.4, 'liso', NEGRO);
  caja(5.85, 7.3, 0, 0.42, 2.24, 2.4, 'liso', NEGRO);
  aviso('frente', 4.5, 5.3, 1.05, 1.3, 2.32, 'Jaime Gourmet', {fondo: VID, tinta: 0xe8e8e8});
  aviso('frente', 6.17, 6.97, 1.05, 1.3, 2.32, 'Jaime Gourmet', {fondo: VID, tinta: 0xe8e8e8});

  // ---------- sign totem at the left ----------
  caja(0.02, 1.15, 0, 3.9, 0.35, 1.02, 'liso', NEGRO);
  caja(0.12, 1.07, 0.75, 3.65, 0.28, 0.36, 'liso', 0x17344a);
  aviso('frente', 0.16, 1.03, 3.2, 3.5, 0.26, 'COMIDA DE MAR', {fondo: 0x17344a, tinta: 0xe6eef2});
  pano('frente', 0.3, 0.9, 1.45, 3.05, 0.265, 'liso', 0x101820);
  pano('frente', 0.36, 0.84, 1.75, 2.35, 0.255, 'liso', 0xb8653a);
  pano('frente', 0.44, 0.7, 2.0, 2.3, 0.245, 'liso', 0x4f86a8);
  aviso('frente', 0.34, 0.86, 2.65, 2.9, 0.255, 'Cocina Peruana', {fondo: 0x101820, tinta: 0xf0e8d8});
  aviso('frente', 0.25, 0.95, 0.95, 1.15, 0.26, 'Jaime Gourmet', {fondo: 0x17344a, tinta: 0xe6eef2});

  // ---------- roof ----------
  techo(0.1, 7.5, 7.05, 25.3, 8.32, 'concreto', TECHO);
  techo(7.7, 12.9, 5.8, 25.3, 8.22, 'concreto', TECHO);
  caja(0.02, 0.2, 8.3, 8.6, 7, 25.4, 'concreto', GRIS);
  caja(12.8, 12.98, 8.2, 8.5, 5.75, 25.4, 'concreto', GRIS);
  caja(0.2, 12.8, 8.2, 8.55, 25.22, 25.4, 'concreto', GRIS);
  // set-back roof block and tank
  caja(2.6, 6.6, 8.3, 9.7, 11, 15.5, 'concreto', 0xc4c3be);
  caja(2.5, 6.7, 9.65, 9.8, 10.9, 15.6, 'concreto', 0xb0afaa);
  ventana('frente', 3.6, 5.6, 8.75, 9.35, 11, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(5.2, 6.2, 9.8, 10.45, 12, 13, 'liso', 0xd0d0cc);
  // three masts and tie bar
  for (let i = 0; i < 3; i++) {
    const x = 7.9 + i * 1.65;
    caja(x, x + 0.07, 8.2, 10.6, 7, 7.07, 'metal', 0x3a3c40);
  }
  caja(7.9, 11.27, 8.75, 8.8, 7.01, 7.06, 'metal', 0x3a3c40);

  // ---------- back facade ----------
  rejilla(0.4, 12.6, 4.6, 7.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.5, y1 - 0.5, 25.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0});
  rejilla(3.0, 12.6, 1.0, 2.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 25.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0});
  caja(1.0, 2.1, 0, 2.3, 25.4, 25.45, 'metal', 0x4a4c4f);
}
