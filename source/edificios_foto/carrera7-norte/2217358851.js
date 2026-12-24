// The building itself is almost entirely hidden in the photos: the graffiti wall and the pines
// stand much closer to the camera than the marked lot. Only yellow timber framing is visible there.
// Inferred: one-storey light masonry volume, openings, rear and roof. The street wall is not modelled.
export const medidas = { ancho: 7.4, fondo: 8.6, alto: 3.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb5a58c, ZOCALO = 0x6f675c, MADERA = 0xc08a3a, MADERA2 = 0x9a6a2c;
  const TEJA = 0x6b6660, BORDE = 0x4f4a44, MARCO = 0x7a5226, VID = 0x51616a;
  const zf = x => 0.6 - x * 0.6 / 7.4;        // oblique front line of the lot
  const Y = z => 3.35 - 0.058 * z;            // top of the single-pitch roof
  const E = 0.12;                            // roof thickness
  const S = z => Y(z) - E;                    // underside of the roof

  // vertical wall between two plan points, up to the roof underside
  const muro = (a, b, y0, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], S(b[1]), b[1]], [a[0], S(a[1]), a[1]], mat, col);

  // ---- main enclosed volume ----
  caja(0, 6.3, 0, 2.7, 2.0, 7.9, 'ladrillo', MURO);
  caja(0, 6.3, 2.7, 3.1, 2.0, 2.15, 'ladrillo', MURO);
  muro([6.3, 2.0], [6.6, 7.9], 0, 'ladrillo', MURO);
  muro([6.6, 7.9], [0, 8.6], 0, 'ladrillo', MURO);
  muro([0, 8.6], [0, 2.0], 0, 'ladrillo', MURO);
  // front plinth and corner piers
  caja(0, 2.72, 0, 0.45, 1.95, 2.0, 'concreto', ZOCALO);
  caja(3.78, 6.3, 0, 0.45, 1.95, 2.0, 'concreto', ZOCALO);
  caja(0, 0.22, 0, 3.1, 1.94, 2.0, 'concreto', 0x8d8272);
  caja(6.08, 6.3, 0, 3.1, 1.94, 2.0, 'concreto', 0x8d8272);

  // ---- roof: porch part and main part, same plane ----
  const A = [[0, 0.6], [7.4, 0], [7.1, 2.0], [0, 2.0]];
  const B = [[0, 2.0], [6.3, 2.0], [6.6, 7.9], [0, 8.6]];
  for (const P of [A, B]) {
    cuad(...P.map(p => [p[0], Y(p[1]), p[1]]), 'metal', TEJA);
    cuad(...P.map(p => [p[0], S(p[1]), p[1]]), 'liso', MADERA2);
  }
  const borde = (a, b, col) =>
    cuad([a[0], S(a[1]), a[1]], [b[0], S(b[1]), b[1]], [b[0], Y(b[1]), b[1]], [a[0], Y(a[1]), a[1]], 'liso', col);
  borde([0, 0.6], [7.4, 0], MADERA);
  borde([7.4, 0], [7.1, 2.0], MADERA);
  borde([7.1, 2.0], [6.3, 2.0], BORDE);
  borde([6.3, 2.0], [6.6, 7.9], BORDE);
  borde([6.6, 7.9], [0, 8.6], BORDE);
  borde([0, 8.6], [0, 0.6], BORDE);

  // ---- timber porch deck ----
  const D = 0.15;
  cuad(...A.map(p => [p[0], D, p[1]]), 'liso', MADERA2);
  for (let i = 0; i < 4; i++) {
    const a = A[i], b = A[(i + 1) % 4];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], D, b[1]], [a[0], D, a[1]], 'liso', MADERA2);
  }

  // timber member parallel to the oblique front
  const tabla = (x0, x1, y0, y1, off, g, col) => {
    const a = zf(x0) + off, b = zf(x1) + off;
    cuad([x0, y0, a], [x1, y0, b], [x1, y1, b], [x0, y1, a], 'liso', col);
    cuad([x0, y0, a + g], [x1, y0, b + g], [x1, y1, b + g], [x0, y1, a + g], 'liso', col);
    cuad([x0, y1, a], [x1, y1, b], [x1, y1, b + g], [x0, y1, a + g], 'liso', col);
    cuad([x0, y0, a], [x1, y0, b], [x1, y0, b + g], [x0, y0, a + g], 'liso', col);
  };

  // posts, beam and braces
  const postes = [0.04, 1.35, 2.6, 3.8, 5.45, 7.1];
  for (const x of postes) {
    const z = zf(x) + 0.03;
    caja(x, x + 0.14, 0, S(z + 0.14), z, z + 0.14, 'liso', MADERA);
  }
  tabla(0.04, 7.24, 2.82, 3.06, 0.06, 0.08, MADERA);
  for (let i = 0; i < postes.length; i++) {
    const x = postes[i];
    if (i < postes.length - 1) {
      const a = x + 0.14, b = a + 0.42;
      cuad([a, 2.36, zf(a) + 0.1], [a, 2.5, zf(a) + 0.1], [b, 2.9, zf(b) + 0.1], [b + 0.12, 2.86, zf(b + 0.12) + 0.1], 'liso', MADERA);
    }
    if (i > 0) {
      const a = x, b = a - 0.42;
      cuad([a, 2.36, zf(a) + 0.1], [a, 2.5, zf(a) + 0.1], [b, 2.9, zf(b) + 0.1], [b - 0.12, 2.86, zf(b - 0.12) + 0.1], 'liso', MADERA);
    }
  }
  // railings, with the entrance bay left open
  for (let i = 0; i < postes.length - 1; i++) {
    if (i === 2) continue;
    const a = postes[i] + 0.14, b = postes[i + 1];
    tabla(a, b, 1.0, 1.1, 0.06, 0.07, MADERA);
    tabla(a, b, 0.66, 0.75, 0.08, 0.04, MADERA);
    tabla(a, b, 0.34, 0.43, 0.08, 0.04, MADERA);
  }
  // side rails and porch rafters
  for (const y of [0.38, 0.7, 1.02]) {
    caja(0.06, 0.12, y, y + 0.09, 0.75, 2.0, 'liso', MADERA);
    cuad([7.2, y, 0.15], [7.05, y, 1.95], [7.05, y + 0.09, 1.95], [7.2, y + 0.09, 0.15], 'liso', MADERA);
  }
  caja(6.94, 7.06, 0, S(1.97), 1.85, 1.97, 'liso', MADERA);
  for (let i = 0; i < 9; i++) {
    const x = 0.3 + i * 0.72;
    caja(x, x + 0.07, 3.0, S(2.0), zf(x) + 0.1, 2.0, 'liso', MADERA);
  }

  // ---- front openings ----
  const op = { vidrio: VID, marco: MARCO, nx: 3, ny: 2 };
  ventana('frente', 0.5, 2.35, 0.95, 2.4, 2.0, op);
  ventana('frente', 4.1, 5.85, 0.95, 2.4, 2.0, op);
  caja(0.42, 2.43, 0.85, 0.94, 1.9, 2.0, 'concreto', 0x8d8272);
  caja(4.02, 5.93, 0.85, 0.94, 1.9, 2.0, 'concreto', 0x8d8272);
  caja(2.72, 3.78, D, 2.45, 1.95, 2.0, 'liso', MARCO);
  caja(2.8, 3.7, D, 2.37, 1.92, 1.95, 'liso', 0x8f6231);
  ventana('frente', 2.98, 3.52, 1.35, 2.2, 1.92, { vidrio: VID, marco: MARCO, saliente: 0.03 });
  caja(3.58, 3.63, 1.02, 1.18, 1.88, 1.92, 'metal', 0xb0b0aa);

  // ---- left side: plausible small windows ----
  ventana('izq', 3.4, 4.6, 1.2, 2.3, 0.06, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.06 });
  pano('izq', 3.4, 4.6, 1.2, 2.3, 0, 'vidrio', VID);
  pano('izq', 6.0, 7.2, 1.2, 2.3, 0, 'vidrio', VID);
  ventana('izq', 6.0, 7.2, 1.2, 2.3, 0.06, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.06 });

  // ---- back: openings following the oblique wall ----
  const zb = x => 8.6 - x * 0.7 / 6.6;
  const atras = (x0, x1, y0, y1, d, mat, col) =>
    cuad([x0, y0, zb(x0) + d], [x1, y0, zb(x1) + d], [x1, y1, zb(x1) + d], [x0, y1, zb(x0) + d], mat, col);
  atras(0.8, 2.2, 1.1, 2.2, 0.01, 'liso', MARCO);
  atras(0.88, 1.46, 1.18, 2.12, 0.02, 'vidrio', VID);
  atras(1.54, 2.12, 1.18, 2.12, 0.02, 'vidrio', VID);
  atras(4.2, 5.1, 0, 2.2, 0.01, 'liso', MARCO);
}
