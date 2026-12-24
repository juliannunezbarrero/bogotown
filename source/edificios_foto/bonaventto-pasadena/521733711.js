export const medidas = { ancho: 20.7, fondo: 9.1, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a6650, WHITE = 0xdcdfe2, BROWN = 0x46291f, DBROWN = 0x33201a;
  const SILL = 0x7c8288, TILE = 0xa9604a, OLD = 0x6a605c, RED = 0x7a3a30;
  const GLASS = 0x56626a, PALE = 0xa9b3b5, DARK = 0x4a4643;
  const B = 9.05;

  // ---------- LEFT WING: garage and low brick wall ----------
  const zg = 3.6;
  caja(0.1, 10.7, 0, 2.5, zg, B, 'ladrillo', BRICK);
  caja(0.1, 10.7, 2.5, 3.1, zg - 0.04, B, 'liso', WHITE);

  // ribbed garage door, two leaves
  caja(0.65, 6.6, 0, 2.5, zg - 0.06, zg + 0.02, 'metal', DBROWN);
  for (let k = 0; k < 2; k++) {
    const a = k === 0 ? 0.75 : 3.67, b = k === 0 ? 3.6 : 6.5;
    const n = 20, s = (b - a) / n;
    for (let i = 0; i < n; i++) {
      caja(a + i * s, a + i * s + s * 0.6, 0.26, 2.42, zg - 0.1, zg - 0.05, 'metal', 0x58352a);
    }
    caja(a, b, 0.04, 0.26, zg - 0.11, zg - 0.05, 'metal', BROWN);
  }
  pano('frente', 3.68, 3.86, 1.65, 1.95, zg - 0.115, 'liso', 0xe4e0d4);
  caja(7.55, 7.7, 1.85, 2.05, zg - 0.04, zg + 0.01, 'liso', 0xd9d2b8);

  // low window
  ventana('frente', 8.4, 10.1, 1.1, 2.45, zg, { vidrio: PALE, marco: BROWN, grosor: 0.1, saliente: 0.07 });
  caja(8.3, 10.2, 0.96, 1.1, zg - 0.18, zg + 0.02, 'concreto', SILL);

  // lean-to roof with a clay tile eave
  inclinado(0.1, 10.7, 3.1, 3.42, 3.38, 4.05, 'liso', TILE);
  inclinado(0.1, 10.7, 3.38, 4.05, 3.8, 5.2, 'liso', OLD);
  caja(0.1, 10.7, 3.04, 3.1, 3.42, 3.62, 'liso', 0x7d4636);
  const nt = 44, st = 10.6 / nt;
  for (let i = 0; i < nt; i++) {
    const a = 0.1 + i * st, b = a + st * 0.58, m = (a + b) / 2;
    cuad([a, 3.1, 3.41], [m, 3.19, 3.41], [m, 3.46, 4.05], [a, 3.38, 4.05], 'liso', 0xb56b52);
    cuad([m, 3.19, 3.41], [b, 3.1, 3.41], [b, 3.38, 4.05], [m, 3.46, 4.05], 'liso', 0x96523f);
    cuad([a, 3.06, 3.41], [b, 3.06, 3.41], [m + 0.03, 3.19, 3.41], [m - 0.03, 3.19, 3.41], 'liso', TILE);
  }
  for (let i = 0; i <= 14; i++) {
    const a = 0.1 + i * 0.75;
    cuad([a, 3.4, 4.05], [a + 0.08, 3.4, 4.05], [a + 0.08, 3.82, 5.2], [a, 3.82, 5.2], 'liso', 0x554d4a);
  }
  cuad([0.1, 3.1, 3.42], [0.1, 3.1, 5.2], [0.1, 3.8, 5.2], [0.1, 3.38, 4.05], 'liso', WHITE);

  // ---------- LEFT WING: white gabled upper storey ----------
  const zu = 5.2;
  caja(0.1, 10.7, 3.1, 5.4, zu, B, 'liso', WHITE);
  for (const z of [zu, B]) {
    cuad([0.1, 5.4, z], [6.6, 5.4, z], [6.6, 7.2, z], [3.35, 6.3, z], 'liso', WHITE);
    cuad([6.6, 5.4, z], [10.7, 5.4, z], [10.7, 6.0, z], [6.6, 7.2, z], 'liso', WHITE);
  }
  cuad([0.1, 5.42, zu - 0.06], [6.6, 7.24, zu - 0.06], [6.6, 7.24, B], [0.1, 5.42, B], 'liso', OLD);
  cuad([6.6, 7.24, zu - 0.06], [10.7, 6.04, zu - 0.06], [10.7, 6.04, B], [6.6, 7.24, B], 'liso', OLD);
  // dark roof edge
  cuad([0.1, 5.34, zu - 0.06], [6.6, 7.16, zu - 0.06], [6.6, 7.24, zu - 0.06], [0.1, 5.42, zu - 0.06], 'metal', DARK);
  cuad([6.6, 7.16, zu - 0.06], [10.7, 5.96, zu - 0.06], [10.7, 6.04, zu - 0.06], [6.6, 7.24, zu - 0.06], 'metal', DARK);

  // upper windows
  ventana('frente', 0.35, 1.1, 4.1, 4.95, zu, { vidrio: PALE, marco: 0xc4c8ca, grosor: 0.05 });
  ventana('frente', 2.0, 3.7, 4.2, 5.3, zu, { vidrio: GLASS, marco: DBROWN, grosor: 0.09, nx: 3 });
  caja(1.9, 3.8, 4.07, 4.2, zu - 0.18, zu + 0.02, 'concreto', SILL);
  // corner window under the ridge
  caja(5.7, 7.4, 4.35, 5.85, zu - 0.35, zu + 0.02, 'liso', DBROWN);
  ventana('frente', 5.7, 7.4, 4.35, 5.85, zu - 0.35, { vidrio: PALE, marco: DBROWN, grosor: 0.09, nx: 3 });
  pano('der', zu - 0.29, zu - 0.03, 4.45, 5.75, 7.415, 'vidrio', PALE);
  pano('izq', zu - 0.29, zu - 0.03, 4.45, 5.75, 5.685, 'vidrio', GLASS);
  caja(5.6, 7.5, 4.2, 4.35, zu - 0.47, zu + 0.02, 'concreto', SILL);
  caja(5.62, 7.48, 5.85, 5.95, zu - 0.42, zu + 0.02, 'liso', WHITE);

  // ---------- BRICK TOWER ----------
  caja(10.7, 11.9, 0, 6.6, 0, 5.2, 'ladrillo', BRICK);
  caja(10.64, 11.94, 6.6, 6.68, -0.05, 5.24, 'concreto', 0x5d4a44);
  ventana('izq', 3.75, 4.95, 4.75, 5.75, 10.7, { vidrio: GLASS, marco: DBROWN, grosor: 0.08, nx: 3 });
  caja(10.55, 10.72, 4.62, 4.75, 3.65, 5.05, 'concreto', SILL);

  // ---------- RIGHT WING: brick ground floor ----------
  caja(11.9, 19.9, 0, 2.95, 0, 4.75, 'ladrillo', BRICK);
  // three tall slots
  for (const x of [12.4, 13.1, 13.8]) {
    ventana('frente', x, x + 0.36, 0.85, 2.93, 0, { vidrio: 0x3a3f42, marco: BROWN, grosor: 0.09, saliente: 0.08 });
    caja(x - 0.05, x + 0.41, 0.7, 0.85, -0.16, 0.02, 'concreto', SILL);
  }
  // corner window with curtains
  ventana('frente', 18.75, 19.88, 0.9, 2.9, 0, { vidrio: 0xb9bfc0, marco: BROWN, grosor: 0.1, saliente: 0.07 });
  ventana('der', 0.02, 0.95, 0.9, 2.9, 19.9, { vidrio: 0xb9bfc0, marco: BROWN, grosor: 0.08 });
  caja(18.7, 20.05, 0.72, 0.9, -0.18, 1.0, 'concreto', SILL);
  ventana('der', 2.2, 3.8, 0.9, 2.5, 19.9, { vidrio: GLASS, marco: BROWN, nx: 2 });

  // ---------- RIGHT WING: slanted white upper volume ----------
  const zb = 4.75;
  caja(11.9, 18.0, 2.95, 6.28, 0.4, zb, 'liso', WHITE);
  // leaning front wall
  cuad([11.9, 2.95, -0.35], [20.3, 2.95, -0.35], [20.6, 3.5, -0.235], [11.9, 3.5, -0.235], 'liso', WHITE);
  cuad([11.9, 3.5, -0.235], [20.6, 3.5, -0.235], [18.0, 6.3, 0.35], [11.9, 6.3, 0.35], 'liso', WHITE);
  // soffit, left cheek, right bevel, back
  cuad([11.9, 2.95, -0.35], [20.3, 2.95, -0.35], [20.3, 2.95, zb], [11.9, 2.95, zb], 'liso', 0xb9bcbe);
  cuad([11.9, 2.95, -0.35], [11.9, 2.95, 0.4], [11.9, 6.3, 0.4], [11.9, 6.3, 0.35], 'liso', WHITE);
  cuad([20.3, 2.95, -0.35], [20.3, 2.95, zb], [20.6, 3.5, zb], [20.6, 3.5, -0.235], 'liso', WHITE);
  cuad([18.0, 2.95, zb], [20.3, 2.95, zb], [20.6, 3.5, zb], [18.0, 6.3, zb], 'liso', WHITE);
  // tiled slope descending to the right
  cuad([20.6, 3.5, -0.235], [20.6, 3.5, zb], [18.0, 6.3, zb], [18.0, 6.3, 0.35], 'liso', RED);
  for (let i = 1; i < 10; i++) {
    const t = i / 10, x = 20.6 - 2.6 * t, y = 3.5 + 2.8 * t, z0 = -0.235 + 0.585 * t;
    cuad([x + 0.03, y + 0.02, z0 + 0.12], [x + 0.03, y + 0.02, zb - 0.02],
         [x - 0.03, y + 0.09, zb - 0.02], [x - 0.03, y + 0.09, z0 + 0.12], 'liso', 0x5e2b24);
  }
  // roof and coping
  techo(11.9, 18.0, 0.4, zb, 6.3, 'concreto', 0x85837f);
  caja(11.9, 18.02, 6.26, 6.36, 0.3, 0.5, 'metal', DARK);
  caja(11.9, 18.02, 6.26, 6.36, zb - 0.12, zb, 'metal', DARK);

  // ---------- REAR RIGHT VOLUME, tiled slope with dormer ----------
  caja(10.7, 17.8, 0, 3.0, 4.75, B, 'liso', WHITE);
  caja(10.7, 15.2, 3.0, 6.0, 4.75, B, 'liso', WHITE);
  techo(10.7, 15.2, 4.75, B, 6.02, 'concreto', 0x85837f);
  cuad([17.8, 3.0, 4.75], [17.8, 3.0, B], [15.2, 6.02, B], [15.2, 6.02, 4.75], 'liso', RED);
  cuad([15.2, 3.0, B], [17.8, 3.0, B], [16.5, 4.51, B], [15.2, 6.02, B], 'liso', WHITE);
  for (let i = 1; i < 11; i++) {
    const t = i / 11, x = 17.8 - 2.6 * t, y = 3.0 + 3.02 * t;
    cuad([x + 0.03, y + 0.02, 4.77], [x + 0.03, y + 0.02, B - 0.02],
         [x - 0.03, y + 0.09, B - 0.02], [x - 0.03, y + 0.09, 4.77], 'liso', 0x5e2b24);
  }
  caja(15.8, 17.2, 3.6, 5.15, 6.1, 7.9, 'liso', WHITE);
  caja(15.75, 17.28, 5.15, 5.23, 6.03, 7.97, 'liso', RED);
  ventana('der', 6.25, 7.75, 3.8, 5.05, 17.2, { vidrio: GLASS, marco: DBROWN, nx: 2 });
  // side entrance and window
  caja(17.7, 17.84, 0, 2.2, 5.2, 6.2, 'liso', BROWN);
  ventana('der', 6.9, 8.5, 0.9, 2.3, 17.8, { vidrio: GLASS, marco: DBROWN, nx: 2 });

  // ---------- BACK ----------
  for (const x of [1.6, 5.2, 8.4, 12.2]) {
    ventana('fondo', x, x + 1.5, 4.0, 5.1, B, { vidrio: GLASS, marco: DBROWN, saliente: 0.04, nx: 2 });
  }
  for (const x of [3.2, 8.4, 14.2]) {
    ventana('fondo', x, x + 1.6, 1.0, 2.2, B, { vidrio: GLASS, marco: DBROWN, saliente: 0.04, nx: 2 });
  }
}
