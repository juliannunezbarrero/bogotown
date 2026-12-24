export const medidas = { ancho: 17.1, fondo: 8.6, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa3a29b, GRIS2 = 0x85857f, NEGRO = 0x222226, BLANCO = 0xdcdad2;
  const ROJO = 0xc3272b, VERDE = 0x1f7d57, AZUL = 0x37527f, OSC = 0x18191c, VID = 0x5b6d78;
  const ZB = 8.5;

  // ===== LEFT WING: one-storey tyre shop with a tall concrete parapet =====
  caja(0.12, 10.3, 0, 4.0, 6.6, ZB, 'concreto', GRIS);
  caja(0.12, 10.3, 2.6, 4.0, 5.75, 6.6, 'concreto', GRIS);
  // piers
  caja(0.12, 0.45, 0, 2.6, 5.75, 6.6, 'liso', 0x3a3a3d);
  caja(4.5, 4.8, 0, 2.6, 5.75, 6.6, 'liso', 0x3a3a3d);
  caja(6.1, 6.35, 0, 2.6, 5.75, 6.6, 'liso', 0x3a3a3d);
  caja(10.05, 10.3, 0, 2.6, 5.75, 6.6, 'liso', 0x3a3a3d);
  // left bay: glazed gate
  caja(0.45, 4.5, 0, 0.25, 5.9, 6.6, 'concreto', GRIS2);
  caja(0.45, 4.5, 0.25, 2.6, 5.95, 6.6, 'liso', 0x55585a);
  ventana('frente', 0.5, 2.45, 0.27, 2.55, 5.94, {vidrio: 0x9aa5a6, marco: 0x4a4c4f, nx: 4, ny: 3});
  ventana('frente', 2.5, 4.45, 0.27, 2.55, 5.94, {vidrio: 0x9aa5a6, marco: 0x4a4c4f, nx: 4, ny: 3});
  // central recessed entrance
  pano('frente', 4.8, 6.1, 0, 2.6, 6.58, 'liso', OSC);
  ventana('frente', 4.95, 5.95, 0.03, 2.2, 6.56, {vidrio: 0x2d363b, marco: 0x606468, nx: 2});
  // green shopfront
  caja(6.35, 10.05, 0, 2.6, 5.9, 6.6, 'liso', 0x1d5b43);
  ventana('frente', 6.4, 10.0, 0.08, 2.55, 5.89, {vidrio: 0x2f8f68, marco: 0x24483a, nx: 4});
  aviso('frente', 6.9, 9.5, 1.0, 1.95, 5.8, 'GyN S.A.S.', {fondo: VERDE, tinta: 0xe8f3ea});
  // black fascia and SERVITECA sign
  caja(0.12, 10.3, 2.5, 3.3, 5.66, 5.76, 'liso', NEGRO);
  aviso('frente', 6.5, 8.6, 2.55, 3.25, 5.63, 'SERVITECA', {fondo: 0x1a1a1c, tinta: 0xf2f0e8});
  pano('frente', 5.1, 6.5, 2.55, 3.25, 5.63, 'liso', 0xb8402a);
  pano('frente', 5.25, 6.35, 2.72, 2.98, 5.62, 'liso', 0xe2a72e);
  pano('frente', 8.6, 10.2, 2.55, 3.25, 5.63, 'liso', 0xb8402a);
  pano('frente', 8.8, 10.0, 2.72, 2.98, 5.62, 'liso', 0xd9b23a);
  pano('frente', 5.1, 10.2, 2.55, 2.61, 5.615, 'liso', ROJO);
  // parapet around roof
  techo(0.12, 10.3, 5.75, ZB, 4.01, 'concreto', 0x77776f);
  caja(0.12, 10.3, 4.0, 4.35, 5.75, 5.95, 'concreto', GRIS);
  caja(0.12, 10.3, 4.0, 4.35, ZB - 0.2, ZB, 'concreto', GRIS);
  caja(0.12, 0.32, 4.0, 4.35, 5.95, ZB - 0.2, 'concreto', GRIS);
  caja(0.12, 10.3, 4.35, 4.43, 5.7, 5.98, 'concreto', 0xb9b8b0);
  for (let i = 1; i < 5; i++) pano('frente', i * 2.04 + 0.1, i * 2.04 + 0.13, 3.3, 4.35, 5.74, 'liso', 0x7b7b75);

  // ===== MIDDLE: oblique front with a sloping dark roof =====
  const A = [10.3, 5.75], B = [14.15, 2.0];
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L;
  const P = (s, y, d) => [A[0] + ux * s + uz * d, y, A[1] + uz * s - ux * d];
  const ob = (s0, s1, y0, y1, d, m, c) =>
    cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
  const H0 = 5.2, H1 = 6.4;
  caja(10.3, 14.15, 0, H0, 5.75, ZB, 'liso', BLANCO);
  ob(0, L, 0, 1.2, 0, 'concreto', GRIS);
  ob(0, L, 1.2, 2.9, 0, 'liso', 0x35363a);
  ob(0, L, 2.9, H0, 0, 'liso', BLANCO);
  // sloping gables
  cuad([10.3, H0, 5.75], [14.15, H0, 2.0], [14.15, H1, 2.0], [10.3, H0 + 0.02, 5.75], 'liso', BLANCO);
  cuad([10.3, H0, ZB], [14.15, H0, ZB], [14.15, H1, ZB], [10.3, H0 + 0.02, ZB], 'liso', BLANCO);
  // sloping roof and its dark edge
  cuad([10.3, H0 + 0.1, 5.72], [14.15, H1 + 0.1, 1.95], [14.15, H1 + 0.1, ZB], [10.3, H0 + 0.1, ZB], 'metal', 0x3c3e43);
  cuad(P(0, H0 - 0.15, 0.05), P(L, H1 - 0.15, 0.05), P(L, H1 + 0.12, 0.05), P(0, H0 + 0.12, 0.05), 'liso', 0x292a2e);
  cuad([10.3, H0 - 0.15, ZB + 0.03], [14.15, H1 - 0.15, ZB + 0.03], [14.15, H1 + 0.12, ZB + 0.03], [10.3, H0 + 0.12, ZB + 0.03], 'liso', 0x292a2e);
  pano('izq', 5.75, ZB, 4.4, H0 + 0.1, 10.28, 'liso', BLANCO);
  // ground-floor glazing on the oblique wall
  for (let i = 0; i < 4; i++) {
    const s = 0.2 + i * 1.27;
    ob(s, s + 1.15, 1.25, 2.8, 0.03, 'metal', 0x6a6d70);
    ob(s + 0.07, s + 1.08, 1.32, 2.73, 0.05, 'vidrio', 0x3a474f);
  }
  // service sign: black with red band
  ob(0.05, L - 0.02, 2.9, 3.95, 0.05, 'liso', NEGRO);
  ob(0.05, L - 0.02, 3.7, 3.95, 0.07, 'liso', ROJO);
  ob(3.2, L - 0.1, 2.98, 3.62, 0.07, 'liso', ROJO);
  for (let i = 0; i < 4; i++) ob(0.3, 1.7 + (i % 2) * 0.6, 3.02 + i * 0.16, 3.09 + i * 0.16, 0.08, 'liso', 0xe9e6de);
  // upper windows under the slope
  for (let i = 0; i < 3; i++) {
    const s = 1.0 + i * 1.4;
    ob(s, s + 1.2, 4.1, 4.95, 0.03, 'liso', 0x2b2c30);
    ob(s + 0.07, s + 0.57, 4.17, 4.88, 0.05, 'vidrio', VID);
    ob(s + 0.63, s + 1.13, 4.17, 4.88, 0.05, 'vidrio', VID);
  }

  // ===== RIGHT: taller volume with the blue star panel =====
  const X0 = 14.15, X1 = 16.9, ZF = 0.2;
  caja(X0, X1, 0, 7.7, ZF, ZB, 'liso', BLANCO);
  // concrete base
  caja(X0 - 0.03, X1 + 0.03, 0, 1.2, ZF - 0.05, ZF + 0.1, 'concreto', GRIS);
  pano('der', ZF, ZB, 0, 1.2, X1 + 0.02, 'concreto', GRIS);
  pano('izq', ZF, 1.95, 0, 1.2, X0 - 0.02, 'concreto', GRIS);
  // dark ground floor with glass
  pano('frente', X0, X1, 1.2, 2.9, ZF - 0.02, 'liso', 0x35363a);
  ventana('frente', 14.3, 15.75, 1.25, 2.8, ZF - 0.03, {vidrio: 0x3a474f, marco: 0x6a6d70, nx: 2});
  ventana('frente', 15.85, 16.75, 1.25, 2.8, ZF - 0.03, {vidrio: 0x3a474f, marco: 0x6a6d70});
  // sign
  caja(X0, X1, 2.9, 3.95, ZF - 0.1, ZF + 0.05, 'liso', NEGRO);
  aviso('frente', X0 + 0.05, X1 - 0.05, 3.45, 3.92, ZF - 0.12, 'MONTALLANTAS', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', X0 + 0.05, X1 - 0.05, 2.94, 3.43, ZF - 0.12, 'RECTIFICACION DE RINES', {fondo: 0x1c1c1f, tinta: 0xf0eee6});
  // second-floor windows
  rejilla(X0 + 0.1, X1 - 0.1, 4.2, 5.4, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZF - 0.01, {vidrio: VID, marco: 0x2b2c30, nx: 2});
  }, {margenX: 0.08, margenY: 0.02});
  ventana('izq', 0.45, 1.75, 4.2, 5.4, X0 - 0.01, {vidrio: VID, marco: 0x2b2c30, nx: 2});
  // dark eave between floors
  caja(X0 - 0.05, X1 + 0.05, 5.55, 5.75, ZF - 0.12, ZF + 0.1, 'liso', 0x292a2e);
  // blue panels with white star
  caja(X0, X1, 5.8, 7.25, ZF - 0.08, ZF + 0.05, 'liso', AZUL);
  pano('izq', ZF, 1.95, 5.8, 7.25, X0 - 0.03, 'liso', AZUL);
  const estrella = (f) => {
    const pt = (k) => {
      const a = Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 0.22 : 0.54;
      return f(Math.cos(a) * r, 6.5 + Math.sin(a) * r);
    };
    const c = f(0, 6.5);
    for (let k = 0; k < 10; k += 2) cuad(c, pt(k + 9), pt(k), pt(k + 1), 'liso', 0xf1f1ee);
  };
  estrella((u, y) => [15.52 + u, y, ZF - 0.1]);
  estrella((u, y) => [X0 - 0.05, y, 1.08 + u]);
  // upper side strip above the sloping roof
  ventana('izq', 3.0, 5.2, 6.7, 7.4, X0 - 0.01, {vidrio: VID, marco: 0x2b2c30, nx: 3});
  ventana('izq', 5.6, 7.8, 6.7, 7.4, X0 - 0.01, {vidrio: VID, marco: 0x2b2c30, nx: 3});
  // roof slab
  caja(X0 - 0.12, X1 + 0.08, 7.7, 7.9, 0.06, ZB + 0.05, 'concreto', 0xc9c6bc);
  techo(X0, X1, ZF, ZB, 7.91, 'concreto', 0x8b8a83);

  // twin metal flues rising in front of the star volume
  for (let i = 0; i < 2; i++) {
    const x = 13.55 + i * 0.27;
    caja(x, x + 0.18, 5.7, 8.2, 3.0, 3.18, 'metal', 0xb4b8ba);
    caja(x - 0.03, x + 0.21, 8.2, 8.28, 2.97, 3.21, 'metal', 0x8d9193);
  }
  caja(13.5, 14.2, 7.2, 7.27, 3.05, 3.12, 'metal', 0x8d9193);

  // ===== RIGHT SIDE =====
  for (let i = 0; i < 3; i++) {
    const z = 1.0 + i * 2.5;
    ventana('der', z, z + 1.5, 4.2, 5.4, X1 + 0.01, {vidrio: VID, marco: 0x2b2c30, nx: 2});
    ventana('der', z, z + 1.5, 6.3, 7.2, X1 + 0.01, {vidrio: VID, marco: 0x2b2c30, nx: 2});
  }
  pano('der', ZF, ZB, 5.55, 5.75, X1 + 0.02, 'liso', 0x292a2e);

  // ===== BACK =====
  for (let i = 0; i < 4; i++)
    ventana('fondo', 1.1 + i * 2.4, 2.1 + i * 2.4, 2.6, 3.3, ZB + 0.01, {vidrio: VID, marco: 0x55585a, saliente: 0.04});
  ventana('fondo', 11.4, 13.0, 3.6, 4.7, ZB + 0.01, {vidrio: VID, marco: 0x2b2c30, nx: 2, saliente: 0.04});
  ventana('fondo', 14.8, 16.2, 3.6, 4.7, ZB + 0.01, {vidrio: VID, marco: 0x2b2c30, nx: 2, saliente: 0.04});
  ventana('fondo', 14.8, 16.2, 6.2, 7.2, ZB + 0.01, {vidrio: VID, marco: 0x2b2c30, nx: 2, saliente: 0.04});
}
