export const medidas = { ancho: 14.0, fondo: 11.9, alto: 11.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9d3c3, CREMA2 = 0xc9c2b1, BLANCO = 0xe9e7e0, GRIS = 0x8d8c88;
  const OSCURO = 0x2e3033, VID = 0x52636c, VERDE = 0x86a596, MARCOV = 0x9fb5a6;
  // oblique side walls of the lot
  const xi = z => 0.03 + 2.3 * z / 11.9;
  const xd = z => 13.97 - 0.3 * z / 11.4;
  const zf = x => 11.87 - 0.5 * (x - 2.3) / 11.4;

  // volume following the lot outline
  function prisma(z0, y0, y1, yr, mat, col){
    const A = [xi(z0), z0], B = [xd(z0), z0], C = [13.66, zf(13.66)], D = [2.34, zf(2.34)];
    const muro = (p, q) => cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
    muro(A, B); muro(B, C); muro(C, D); muro(D, A);
    cuad([A[0], yr, A[1]], [B[0], yr, B[1]], [C[0], yr, C[1]], [D[0], yr, D[1]], 'concreto', GRIS);
    cuad([A[0], y0, A[1]], [B[0], y0, B[1]], [C[0], y0, C[1]], [D[0], y0, D[1]], 'liso', CREMA2);
  }

  // ground floor (recessed) and upper floor
  prisma(0.6, 0, 3.4, 3.38, 'liso', CREMA2);
  prisma(0, 3.4, 7.7, 7.2, 'liso', CREMA);

  // front parapet, coping and string course
  caja(0.06, 13.94, 7.15, 7.7, 0.0, 0.2, 'liso', CREMA);
  caja(0.05, 13.95, 7.7, 7.82, -0.08, 0.24, 'concreto', BLANCO);
  caja(0.05, 13.95, 3.35, 3.55, -0.08, 0.1, 'liso', BLANCO);

  // ground-floor piers
  const pil = [[0.15, 0.6], [4.35, 4.75], [8.0, 8.4], [9.75, 10.1], [13.45, 13.92]];
  for (const [a, b] of pil) caja(a, b, 0, 3.4, 0, 0.65, 'liso', CREMA);
  // plinths and shopfronts
  for (const [a, b, n] of [[0.6, 4.35, 4], [4.75, 8.0, 3], [10.1, 13.45, 4]]) {
    caja(a, b, 0, 0.4, 0.42, 0.65, 'concreto', 0x55524d);
    ventana('frente', a + 0.05, b - 0.05, 0.4, 2.65, 0.6, {vidrio: VID, marco: OSCURO, nx: n, ny: 1});
    caja(a, b, 2.7, 3.4, 0.25, 0.65, 'liso', BLANCO);
  }
  // entrance
  ventana('frente', 8.45, 9.7, 0.05, 2.45, 0.6, {vidrio: 0x3c4a50, marco: OSCURO, nx: 2, ny: 1});
  caja(8.4, 9.75, 0, 0.08, 0.05, 0.62, 'concreto', GRIS);
  caja(8.4, 9.75, 2.6, 3.4, 0.25, 0.65, 'liso', CREMA2);
  for (const x of [9.0, 9.15]) caja(x - 0.02, x + 0.02, 0.9, 1.4, 0.48, 0.6, 'metal', 0xb8b8b4);

  // white awnings with valance and side cheeks
  for (const [a, b] of [[0.3, 4.5], [4.65, 8.15], [9.95, 13.8]]) {
    cuad([a, 3.3, 0], [b, 3.3, 0], [b, 2.8, -1.25], [a, 2.8, -1.25], 'liso', 0xeeece6);
    cuad([a, 2.8, -1.25], [b, 2.8, -1.25], [b, 2.55, -1.25], [a, 2.55, -1.25], 'liso', 0xdcdad4);
    for (const x of [a, b])
      cuad([x, 3.3, 0], [x, 2.8, -1.25], [x, 2.55, -1.25], [x, 2.95, 0], 'liso', 0xdcdad4);
  }

  // purple restaurant sign above the awnings
  caja(8.3, 13.0, 3.6, 4.2, -0.12, 0.02, 'liso', BLANCO);
  aviso('frente', 8.35, 12.95, 3.64, 4.16, -0.13, 'RESTAURANTE', {fondo: 0xe9e7e0, tinta: 0x6a55a0});

  // first-floor windows
  for (const [a, b, n] of [[0.9, 2.5, 2], [4.3, 5.9, 2], [7.7, 9.9, 3], [11.2, 12.9, 2]]) {
    ventana('frente', a, b, 4.45, 6.45, 0, {vidrio: 0x6d8590, marco: 0x3d4042, nx: n, ny: 1});
    caja(a - 0.12, b + 0.12, 4.3, 4.43, -0.14, 0.02, 'concreto', BLANCO);
    caja(a - 0.12, b + 0.12, 6.5, 6.6, -0.1, 0.02, 'liso', BLANCO);
  }
  // downpipe
  caja(6.75, 6.85, 3.55, 7.15, -0.09, 0.01, 'metal', 0xbdb8aa);

  // set-back top floor
  const X0 = 2.7, X1 = 13.4, Z0 = 3.2, Z1 = 11.1;
  caja(X0, X1, 7.2, 10.1, Z0, Z1, 'liso', CREMA2);
  caja(X0 - 0.15, X1 + 0.1, 10.1, 10.3, Z0 - 0.5, Z1 + 0.1, 'concreto', BLANCO);
  rejilla(X0 + 0.3, X1 - 0.3, 7.35, 9.8, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z0, {vidrio: VERDE, marco: MARCOV, nx: 2, ny: 2});
  }, {margenX: 0.1, margenY: 0.05});
  for (const z of [4.4, 7.4]) {
    ventana('der', z, z + 1.7, 8.1, 9.6, X1, {vidrio: VID, marco: OSCURO, nx: 2, ny: 1});
    ventana('izq', z, z + 1.7, 8.1, 9.6, X0, {vidrio: VID, marco: OSCURO, nx: 2, ny: 1});
  }
  rejilla(X0 + 0.5, X1 - 0.5, 8.1, 9.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, {vidrio: VID, marco: OSCURO, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0});

  // front terrace: railing and light green pergola
  baranda('frente', 0.15, 13.85, 7.82, 0.1, {alto: 0.6, color: MARCOV, vidrio: 0xa9c2b4});
  for (let i = 0; i < 6; i++) {
    const x = 3.0 + i * 2.0;
    caja(x, x + 0.1, 7.2, 9.9, 0.7, 0.8, 'metal', MARCOV);
    caja(x, x + 0.1, 9.8, 9.92, 0.7, Z0 + 0.02, 'metal', MARCOV);
  }
  caja(2.9, 13.2, 9.8, 9.95, 0.65, 0.8, 'metal', MARCOV);
  for (let i = 0; i < 4; i++) {
    const z = 1.2 + i * 0.45;
    caja(2.95, 13.15, 9.9, 9.96, z, z + 0.07, 'metal', MARCOV);
  }
  // terrace planters
  for (const a of [0.8, 5.2, 9.6]) {
    caja(a, a + 3.2, 7.2, 7.65, 0.2, 0.6, 'concreto', GRIS);
    caja(a + 0.08, a + 3.12, 7.65, 8.05, 0.24, 0.56, 'liso', 0x4f6638);
  }

  // roof equipment
  caja(9.9, 12.4, 10.3, 11.0, 7.6, 10.2, 'concreto', CREMA2);
  caja(4.2, 5.5, 10.3, 10.85, 7.0, 8.1, 'metal', 0xa7aaa9);
  caja(6.4, 8.2, 10.3, 10.5, 5.2, 7.0, 'metal', 0x9aa09f);
  techo(6.5, 8.1, 5.3, 6.9, 10.52, 'vidrio', VERDE);

  // rear windows and service door, following the oblique back wall
  const atras = (a, b, y0, y1, mat, col, d) => cuad(
    [a, y0, zf(a) + d], [b, y0, zf(b) + d], [b, y1, zf(b) + d], [a, y1, zf(a) + d], mat, col);
  for (let i = 0; i < 4; i++) {
    const a = 3.3 + i * 2.6;
    atras(a - 0.08, a + 1.58, 4.42, 6.28, 'metal', OSCURO, 0.01);
    atras(a, a + 1.5, 4.5, 6.2, 'vidrio', VID, 0.02);
    if (i !== 1) {
      atras(a - 0.08, a + 1.58, 1.22, 2.58, 'metal', OSCURO, 0.01);
      atras(a, a + 1.5, 1.3, 2.5, 'vidrio', VID, 0.02);
    }
  }
  atras(6.0, 7.1, 0.02, 2.3, 'metal', 0x5b5f60, 0.015);

  // two small windows on the right side; the left side is a blank party wall
  for (const z of [3.0, 7.2]) {
    const lado = (a, b, y0, y1, mat, col, d) => cuad(
      [xd(a) + d, y0, a], [xd(b) + d, y0, b], [xd(b) + d, y1, b], [xd(a) + d, y1, a], mat, col);
    lado(z - 0.07, z + 1.37, 4.63, 6.27, 'metal', OSCURO, 0.01);
    lado(z, z + 1.3, 4.7, 6.2, 'vidrio', VID, 0.02);
  }
}
