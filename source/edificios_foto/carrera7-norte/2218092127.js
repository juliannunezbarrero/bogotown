export const medidas = { ancho: 48.0, fondo: 16.5, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d9d6, GRIS = 0x85888c, OSCURO = 0x2b2d30, CONC = 0x9b9a96;
  const NARANJA = 0xe2682a, PIEDRA = 0x77706a, VID = 0x5d6b75, MARCO = 0xc9cbcc;

  // ---------- 1. SERVITECA: long open-fronted shed (x 0..22) ----------
  caja(0.15, 22, 0, 4.5, 12.2, 16.4, 'concreto', CONC);
  caja(0.15, 0.45, 0, 4.9, 8.7, 12.2, 'concreto', CONC);
  caja(21.7, 22, 0, 4.9, 8.7, 12.2, 'concreto', CONC);
  caja(0.45, 21.7, 4.2, 4.45, 8.7, 12.2, 'liso', 0x55585a);
  // front fascia and lintel
  caja(0.15, 22, 3.85, 5.1, 8.5, 8.75, 'liso', 0x3b3e42);
  caja(0.15, 22, 3.6, 3.85, 8.6, 8.85, 'metal', 0x777b7e);
  // corrugated roof with ribs
  inclinado(0.15, 22, 4.98, 8.7, 4.6, 16.4, 'metal', 0x8b8f90);
  for (let i = 0; i <= 22; i++) {
    const x = 0.2 + i * 0.97;
    inclinado(x, x + 0.1, 5.02, 8.7, 4.64, 16.4, 'metal', 0x6d7172);
  }
  cuad([0.15, 4.4, 8.7], [0.15, 4.98, 8.7], [0.15, 4.6, 16.4], [0.15, 4.4, 16.4], 'concreto', CONC);
  pano('fondo', 0.15, 22, 4.4, 4.6, 16.4, 'concreto', CONC);
  // columns
  for (let i = 0; i <= 5; i++) {
    const x = 0.17 + i * 4.31;
    caja(x, x + 0.26, 0, 3.7, 8.6, 8.86, 'metal', 0x6b6f73);
  }
  // dark workshop interior on the recessed wall
  pano('frente', 0.45, 21.7, 0, 2.5, 12.17, 'liso', 0x34363a);
  pano('frente', 0.45, 21.7, 2.5, 4.2, 12.17, 'liso', 0x85878a);
  aviso('frente', 12.6, 17, 2.65, 3.25, 12.12, 'LLANTAS Y RINES', {fondo: 0xb9b6ae, tinta: 0x7a2f2a});
  ventana('frente', 17.9, 21.2, 1.0, 2.4, 12.15, {vidrio: VID, marco: MARCO, nx: 3});
  caja(15.9, 17.1, 0, 2.2, 12.0, 12.2, 'metal', 0x9a9c9e);
  // tyre racks and workbenches
  for (let i = 0; i < 5; i++) {
    const x = 1.1 + i * 2.8;
    caja(x, x + 1.9, 0, 0.9 + (i % 2) * 0.7, 11.4, 12.2, 'liso', i % 2 ? 0x17181a : 0x232528);
    caja(x + 0.1, x + 1.8, 0.42, 0.5, 11.33, 11.42, 'metal', i % 2 ? 0x9c3a2c : 0x777777);
  }
  // sign strip
  aviso('frente', 0.4, 3.6, 3.98, 4.98, 8.46, 'FRENOS SUSPENSION', {fondo: 0x25282b, tinta: 0xd5d5d0});
  aviso('frente', 3.75, 7.0, 3.98, 4.98, 8.46, 'ALINEACION BALANCEO', {fondo: 0x25282b, tinta: 0xd5d5d0});
  aviso('frente', 7.2, 14.6, 3.92, 5.05, 8.46, 'SERVITECA MONTALLANTAS', {fondo: 0xc9cbc6, tinta: 0x34383a});
  aviso('frente', 14.8, 18.1, 3.98, 4.98, 8.46, 'LLANTAS', {fondo: 0x25282b, tinta: 0xd5d5d0});
  aviso('frente', 18.25, 21.8, 3.98, 4.98, 8.46, 'AUTOS FULL', {fondo: 0x1f2224, tinta: 0xc9c64a});

  // ---------- 2. TWO-STOREY WHITE BLOCK (x 22..37.3) ----------
  caja(22, 37.3, 0, 6.3, 8.75, 16.4, 'liso', BLANCO);
  // parapet and roof
  caja(22, 37.3, 6.3, 6.6, 8.6, 8.85, 'liso', 0xe4e4e1);
  caja(22, 37.3, 6.3, 6.6, 16.2, 16.4, 'liso', BLANCO);
  caja(22, 22.2, 6.3, 6.6, 8.85, 16.2, 'liso', BLANCO);
  caja(37.1, 37.3, 6.3, 6.6, 8.85, 16.2, 'liso', BLANCO);
  techo(22.2, 37.1, 8.85, 16.2, 6.32, 'concreto', 0x84837f);
  // slab band between floors
  caja(22, 30.2, 3.15, 3.6, 8.6, 8.75, 'liso', 0xc8c9c8);
  caja(33.4, 36.6, 3.15, 3.4, 8.65, 8.75, 'liso', 0xc8c9c8);
  // upper floor glazing with orange film
  ventana('frente', 22.5, 26.1, 3.75, 5.6, 8.74, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 26.4, 30.0, 3.75, 5.6, 8.74, {vidrio: VID, marco: MARCO, nx: 3});
  pano('frente', 22.6, 26.0, 3.84, 4.35, 8.69, 'liso', NARANJA);
  pano('frente', 26.5, 29.9, 3.84, 4.35, 8.69, 'liso', NARANJA);
  ventana('frente', 33.6, 36.4, 3.6, 5.6, 8.74, {vidrio: 0x9aa9b0, marco: 0xe5e5e2, nx: 3});
  // grey tiled shaft with joints and rising pipes
  caja(30.2, 33.4, 0, 6.45, 8.56, 8.75, 'concreto', GRIS);
  for (let j = 1; j < 13; j++) pano('frente', 30.2, 33.4, j * 0.5, j * 0.5 + 0.03, 8.55, 'liso', 0x6b6e72);
  for (let i = 0; i < 4; i++) {
    const x = 32.2 + i * 0.27;
    caja(x, x + 0.08, 0, 8.4 - (i % 2) * 0.15, 8.47, 8.56, 'metal', 0x6e7472);
  }
  caja(32.1, 33.2, 7.5, 7.56, 8.47, 8.56, 'metal', 0x6e7472);
  // ground floor: loading shutters, door, sign
  for (let k = 0; k < 2; k++) {
    const a = 22.6 + k * 3.8;
    caja(a - 0.1, a + 3.5, 0, 3.0, 8.68, 8.75, 'metal', 0x8d9194);
    pano('frente', a, a + 3.4, 0, 2.9, 8.67, 'metal', 0xb8bbbc);
    for (let j = 1; j < 10; j++) pano('frente', a, a + 3.4, j * 0.29, j * 0.29 + 0.03, 8.66, 'metal', 0x7f8385);
  }
  pano('frente', 33.4, 36.6, 0, 0.9, 8.73, 'liso', GRIS);
  caja(33.6, 34.6, 0, 2.3, 8.68, 8.75, 'metal', 0x92979b);
  ventana('frente', 33.75, 34.45, 1.2, 2.1, 8.67, {vidrio: VID, marco: MARCO});
  ventana('frente', 34.9, 36.3, 1.0, 2.3, 8.74, {vidrio: VID, marco: MARCO, nx: 2});
  aviso('frente', 33.6, 35.3, 2.5, 2.95, 8.66, 'SERVICIOS', {fondo: NARANJA, tinta: 0xffffff});
  // stone corner pier and right flank
  caja(36.6, 37.3, 0, 6.75, 8.5, 8.9, 'concreto', PIEDRA);
  pano('der', 8.9, 16.4, 3.5, 6.3, 37.32, 'concreto', PIEDRA);
  for (let j = 0; j < 7; j++) {
    const y = 3.8 + j * 0.38;
    pano('der', 8.9, 16.4, y, y + 0.04, 37.33, 'liso', 0x585450);
  }
  ventana('der', 9.8, 11.8, 4.1, 5.7, 37.33, {vidrio: VID, marco: 0xe5e5e2, nx: 2});
  ventana('der', 13.0, 15.0, 4.1, 5.7, 37.33, {vidrio: VID, marco: 0xe5e5e2, nx: 2});
  // rear windows
  rejilla(22.5, 36.8, 3.7, 5.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.6, a1 - 0.6, y0 + 0.4, y1 - 0.2, 16.4, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
  });
  // roof water tank
  caja(25, 26.4, 6.3, 6.6, 11, 12.4, 'concreto', CONC);
  caja(25.1, 26.3, 6.6, 7.7, 11.1, 12.3, 'liso', 0x2f5f9c);
  caja(25.35, 26.05, 7.7, 7.82, 11.35, 12.05, 'liso', 0x274f84);

  // ---------- 3. OBLIQUE SINGLE-STOREY WING ----------
  // s runs along its front from the two-storey block to the street, t goes inward
  const P = (s, t, y) => [37.3 + 0.568 * s + 0.823 * t, y, 8.4 - 0.823 * s + 0.568 * t];
  const bloque = (s0, s1, t0, t1, y0, y1, m, c) => {
    cuad(P(s0, t0, y0), P(s1, t0, y0), P(s1, t0, y1), P(s0, t0, y1), m, c);
    cuad(P(s1, t1, y0), P(s0, t1, y0), P(s0, t1, y1), P(s1, t1, y1), m, c);
    cuad(P(s1, t0, y0), P(s1, t1, y0), P(s1, t1, y1), P(s1, t0, y1), m, c);
    cuad(P(s0, t1, y0), P(s0, t0, y0), P(s0, t0, y1), P(s0, t1, y1), m, c);
    cuad(P(s0, t0, y1), P(s1, t0, y1), P(s1, t1, y1), P(s0, t1, y1), m, c);
    cuad(P(s0, t0, y0), P(s0, t1, y0), P(s1, t1, y0), P(s1, t0, y0), m, c);
  };
  const plano = (s0, s1, y0, y1, t, m, c) =>
    cuad(P(s0, t, y0), P(s1, t, y0), P(s1, t, y1), P(s0, t, y1), m, c);
  const vent = (s0, s1, y0, y1, t, n) => {
    bloque(s0, s1, t - 0.05, t + 0.02, y0, y1, 'metal', MARCO);
    const w = (s1 - s0 - 0.07) / n;
    for (let i = 0; i < n; i++)
      plano(s0 + 0.07 + i * w, s0 + (i + 1) * w, y0 + 0.07, y1 - 0.07, t - 0.065, 'vidrio', VID);
  };
  // enclosed rooms, set back below the canopy
  bloque(0.05, 10.1, 2.2, 5.45, 0, 3.0, 'liso', BLANCO);
  // canopy slab and white fascia
  bloque(0.05, 10.12, 0.12, 5.5, 2.95, 3.5, 'liso', 0xdcdddb);
  plano(0.05, 10.12, 2.95, 3.08, 0.1, 'liso', 0x74787b);
  cuad(P(0.2, 0.3, 3.52), P(9.9, 0.3, 3.52), P(9.9, 5.3, 3.52), P(0.2, 5.3, 3.52), 'concreto', 0x8c8b87);
  // columns
  for (let i = 0; i < 4; i++) {
    const s = 0.15 + i * 3.2;
    bloque(s, s + 0.28, 0.2, 0.48, 0, 3.0, 'concreto', 0xb4b4b0);
  }
  // openings below the canopy
  plano(0.1, 10.05, 0, 0.7, 2.18, 'liso', GRIS);
  plano(0.5, 1.6, 0, 2.3, 2.16, 'liso', 0xa52f2a);
  vent(2.0, 4.4, 0.9, 2.4, 2.2, 3);
  plano(4.8, 5.8, 0, 2.3, 2.16, 'metal', 0x54595d);
  plano(6.3, 9.7, 0, 2.6, 2.16, 'metal', 0xcfd0cd);
  for (let j = 1; j < 9; j++) plano(6.3, 9.7, j * 0.29, j * 0.29 + 0.03, 2.14, 'metal', 0x9b9e9f);
  // street end: small framed window
  const E = (t0, t1, y0, y1, d, m, c) =>
    cuad(P(10.1 + d, t0, y0), P(10.1 + d, t1, y0), P(10.1 + d, t1, y1), P(10.1 + d, t0, y1), m, c);
  E(3.0, 4.7, 1.0, 2.3, 0.015, 'metal', MARCO);
  E(3.08, 3.81, 1.08, 2.22, 0.03, 'vidrio', VID);
  E(3.89, 4.62, 1.08, 2.22, 0.03, 'vidrio', VID);
  // rear wedge joining the wing to the two-storey block
  const R = P(0.05, 5.5, 0), D = [38.6, 0, 16.4];
  cuad([R[0], 0, R[2]], D, [D[0], 3.5, D[2]], [R[0], 3.5, R[2]], 'liso', BLANCO);
  cuad(D, [37.3, 0, 16.4], [37.3, 3.5, 16.4], [D[0], 3.5, D[2]], 'liso', BLANCO);
  cuad([37.3, 3.5, 8.45], [37.3, 3.5, 16.4], [D[0], 3.5, D[2]], [R[0], 3.5, R[2]], 'concreto', 0x8c8b87);
}
