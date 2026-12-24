export const medidas = { ancho: 10.0, fondo: 14.6, alto: 14.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc9c9c4, GRIS = 0x8d9092, OSCURO = 0x2b2e32, NEGRO = 0x1d2023;
  const MALLA = 0x92989a, MALLA2 = 0x7d8386, PERFIL = 0x555b5f, VID = 0x56656e, VIDOSC = 0x2f3b43, MADERA = 0x94683f;
  const X0 = 0.2, X1 = 9.8, XM = 6.3, ZF = 14.4;

  // ---------- main volumes ----------
  caja(X0, XM, 0, 9.8, 0, ZF, 'concreto', BLANCO);
  caja(XM, X1, 0, 9.8, 0.5, ZF, 'liso', OSCURO);
  // dark top storey, slightly projecting
  caja(0.08, 9.92, 9.8, 11.7, -0.15, 14.52, 'metal', OSCURO);
  techo(0.3, 9.7, 0.1, 14.3, 11.72, 'concreto', 0x85878a);

  // ---------- ground floor: shopfront ----------
  caja(X0, XM, 0, 0.35, -0.08, 0, 'concreto', 0x55565a);
  ventana('frente', 0.5, 2.9, 0.35, 2.75, 0, {vidrio: VIDOSC, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 3.1, 4.3, 0.05, 2.75, 0, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 4.5, 6.1, 0.35, 2.75, 0, {vidrio: VIDOSC, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 6.5, 8.2, 0.3, 2.9, 0.5, {vidrio: VIDOSC, marco: PERFIL, nx: 2, ny: 1});
  ventana('frente', 8.4, 9.6, 0.05, 2.9, 0.5, {vidrio: VID, marco: PERFIL, nx: 2, ny: 1});
  // timber slats above the glazing
  for (let i = 0; i < 4; i++) {
    const y = 2.86 + i * 0.17;
    caja(0.3, XM, y, y + 0.11, -0.12, 0, 'liso', MADERA);
  }
  // canopy with pale edge
  caja(X0, X1, 3.55, 3.7, -1.1, 0.5, 'metal', 0x3a3d40);
  caja(X0, X1, 3.53, 3.72, -1.16, -1.1, 'metal', 0xd4d5d2);

  // ---------- second storey ----------
  rejilla(0.5, 6.1, 4.45, 6.1, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 0, {vidrio: VIDOSC, marco: PERFIL, nx: 2, ny: 1});
  }, {margenX: 0.12, margenY: 0});

  // ---------- third storey: long ribbon window ----------
  caja(0.3, 6.25, 7.12, 7.28, -0.14, 0, 'concreto', 0xb0b1ad);
  rejilla(0.4, 6.2, 7.3, 9.3, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 0, {vidrio: VID, marco: 0x6b7276, nx: 2, ny: 2});
  }, {margenX: 0.02, margenY: 0});
  caja(X0, XM, 9.35, 9.8, -0.08, 0, 'metal', GRIS);

  // ---------- right glazed section: narrow bays and fins ----------
  const niveles = [[3.95, 6.45], [6.95, 9.45]];
  for (const n of niveles) {
    rejilla(6.4, 9.7, n[0], n[1], 5, 1, (a, b, c, d) => {
      ventana('frente', a, b, c, d, 0.5, {vidrio: VID, marco: NEGRO, grosor: 0.05, nx: 1, ny: 2});
    }, {margenX: 0.03, margenY: 0});
  }
  for (let i = 0; i <= 5; i++) {
    const x = 6.36 + i * 0.66;
    caja(x, x + 0.08, 3.7, 9.8, 0.2, 0.5, 'metal', i % 5 === 0 ? 0xa9adae : PERFIL);
  }
  caja(XM, X1, 6.55, 6.85, 0.12, 0.5, 'metal', 0x9a9ea0);

  // ---------- dark top storey: glazed louvred strip ----------
  rejilla(0.2, 9.8, 10.05, 11.45, 7, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, -0.15, {vidrio: 0x252d33, marco: 0x44494d, grosor: 0.05, nx: 2, ny: 2});
  }, {margenX: 0.04, margenY: 0});
  // projecting eave over the glazed corner
  caja(6.2, 9.95, 11.6, 11.78, -0.95, 0.1, 'metal', 0x4a4f53);

  // ---------- rooftop mesh screen ----------
  const Y0 = 11.7, Y1 = 14.2;
  caja(0.12, 6.4, Y0, Y1, -0.06, 0, 'metal', MALLA);
  caja(0.12, 0.18, Y0, Y1, 0, 14.4, 'metal', MALLA);
  caja(9.82, 9.88, Y0, Y1, 0, 14.4, 'metal', MALLA2);
  caja(0.12, 9.88, Y0, Y1, 14.4, 14.46, 'metal', MALLA2);
  caja(6.4, 9.88, Y0, Y1, -0.06, 0, 'metal', MALLA2);
  // front posts, rails and fine mesh lines
  for (let i = 0; i <= 4; i++) {
    const x = 0.12 + i * 1.55;
    caja(x, x + 0.08, Y0, 14.28, -0.13, -0.04, 'metal', PERFIL);
  }
  for (let i = 0; i < 28; i++) {
    const x = 0.3 + i * 0.22;
    caja(x, x + 0.015, Y0, Y1, -0.075, -0.06, 'metal', MALLA2);
  }
  for (let j = 1; j < 7; j++) {
    const y = Y0 + j * 0.35;
    caja(0.12, 6.4, y, y + 0.02, -0.08, -0.06, 'metal', MALLA2);
  }
  caja(0.1, 9.9, Y1, 14.29, -0.12, 0.03, 'metal', PERFIL);
  caja(0.1, 0.2, Y1, 14.29, 0, 14.48, 'metal', PERFIL);
  caja(9.8, 9.9, Y1, 14.29, 0, 14.48, 'metal', PERFIL);
  caja(0.1, 9.9, Y1, 14.29, 14.38, 14.48, 'metal', PERFIL);
  // tilted mesh panels at the right corner
  const zb = -0.08, zt = -1.15;
  cuad([6.4, 11.75, zb], [9.9, 11.75, zb], [9.9, 14.1, zt], [6.4, 14.1, zt], 'metal', 0xa7adaf);
  cuad([6.4, 11.75, zb], [6.4, 14.1, zt], [6.4, 14.2, zb], [6.4, 11.8, zb], 'metal', MALLA);
  cuad([9.9, 11.75, zb], [9.9, 14.1, zt], [9.9, 14.2, zb], [9.9, 11.8, zb], 'metal', MALLA);
  cuad([6.4, 14.1, zt], [9.9, 14.1, zt], [9.9, 14.2, zb], [6.4, 14.2, zb], 'metal', MALLA2);
  for (let i = 0; i <= 3; i++) {
    const x = 6.4 + i * 1.14;
    cuad([x, 11.75, zb - 0.03], [x + 0.07, 11.75, zb - 0.03], [x + 0.07, 14.1, zt - 0.03], [x, 14.1, zt - 0.03], 'metal', PERFIL);
  }
  caja(6.4, 9.9, 14.05, 14.15, zt - 0.05, zt + 0.03, 'metal', PERFIL);

  // ---------- left side ----------
  rejilla(0.4, 14.2, 7.3, 9.3, 8, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, X0, {vidrio: VID, marco: 0x6b7276, nx: 2, ny: 2});
  }, {margenX: 0.03, margenY: 0});
  caja(0.08, X0, 7.12, 7.28, 0, ZF, 'concreto', 0xb0b1ad);
  rejilla(0.6, 14.0, 4.45, 6.1, 5, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, X0, {vidrio: VIDOSC, marco: PERFIL, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0});
  ventana('izq', 0.6, 4.2, 0.4, 2.8, X0, {vidrio: VIDOSC, marco: NEGRO, nx: 3, ny: 1});
  for (let i = 0; i < 9; i++) {
    const z = 0.1 + i * 1.77;
    caja(0.05, 0.13, Y0, 14.25, z, z + 0.08, 'metal', PERFIL);
  }
  rejilla(0.1, 14.3, 10.05, 11.45, 8, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, 0.08, {vidrio: 0x252d33, marco: 0x44494d, grosor: 0.05, nx: 2, ny: 1});
  }, {margenX: 0.05, margenY: 0});

  // ---------- right side: glazed return, then party wall ----------
  for (const n of niveles) {
    rejilla(0.7, 5.5, n[0], n[1], 5, 1, (a, b, c, d) => {
      ventana('der', a, b, c, d, X1, {vidrio: VID, marco: NEGRO, grosor: 0.05, nx: 1, ny: 2});
    }, {margenX: 0.04, margenY: 0});
  }
  pano('der', 5.8, ZF, 0, 9.8, X1 + 0.02, 'concreto', 0xb5b6b2);
  for (let i = 0; i < 9; i++) {
    const z = 0.1 + i * 1.77;
    caja(9.87, 9.95, Y0, 14.25, z, z + 0.08, 'metal', PERFIL);
  }

  // ---------- back ----------
  for (let f = 0; f < 2; f++) {
    const y = 4.5 + f * 3.0;
    rejilla(0.6, 9.4, y, y + 1.6, 4, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, ZF, {vidrio: VIDOSC, marco: PERFIL, nx: 2, ny: 1});
    }, {margenX: 0.3, margenY: 0});
  }
  ventana('fondo', 1.0, 2.2, 0.05, 2.4, ZF, {vidrio: VIDOSC, marco: PERFIL});

  // ---------- rooftop equipment ----------
  caja(5.6, 8.6, 11.7, 13.9, 9.6, 13.0, 'concreto', 0xa3a5a3);
  caja(2.0, 3.6, 11.7, 12.7, 9.0, 10.4, 'metal', 0xb4b8b9);
}
