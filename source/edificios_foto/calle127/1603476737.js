export const medidas = { ancho: 20.7, fondo: 32.5, alto: 6.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xf0f1f1, W2 = 0xe4e6e7, SEAM = 0xc6cacc, GL = 0x7f938f, FILM = 0xd3dedb;
  const FR = 0xdfe4e3, GREY = 0x8d9092, ROOF = 0x9a9b99, SIDE = 0xe6e7e6;
  const X0 = 0.22, X1 = 20.66, F = 0.14, R = 0.55, TOP = 6.4, RY = 5.75;

  // ---- massing ----
  caja(X0, X1, 0, RY, R, 30.55, 'liso', SIDE);
  caja(X0, 5.66, 0, RY, 30.55, 32.36, 'liso', SIDE);
  caja(13.54, X1, 0, RY, 30.55, 32.44, 'liso', SIDE);
  // front skin: leaves the shopfront recessed
  caja(X0, 0.65, 0, 4.4, F, R, 'liso', W);
  caja(16.3, X1, 0, 4.4, F, R, 'liso', W);
  caja(X0, X1, 4.4, TOP, F, R, 'liso', W);

  // ---- parapets and roof ----
  const P = 0.2;
  caja(X0, X0 + P, RY, TOP, R, 32.36, 'liso', SIDE);
  caja(X1 - P, X1, RY, TOP, R, 32.44, 'liso', SIDE);
  caja(X0 + P, 5.66, RY, TOP, 32.16, 32.36, 'liso', SIDE);
  caja(13.54, X1 - P, RY, TOP, 32.24, 32.44, 'liso', SIDE);
  caja(5.46, 13.74, RY, TOP, 30.35, 30.55, 'liso', SIDE);
  caja(5.46, 5.66, RY, TOP, 30.55, 32.16, 'liso', SIDE);
  caja(13.54, 13.74, RY, TOP, 30.55, 32.24, 'liso', SIDE);
  // metal coping
  caja(X0, X1, TOP, TOP + 0.04, F, R, 'metal', 0xd2d5d6);
  caja(X0, X0 + P, TOP, TOP + 0.04, R, 32.36, 'metal', 0xd2d5d6);
  caja(X1 - P, X1, TOP, TOP + 0.04, R, 32.44, 'metal', 0xd2d5d6);
  techo(X0 + P, X1 - P, R, 30.35, RY + 0.02, 'concreto', ROOF);
  // low sheet roof ribs and skylights, hidden behind the parapet
  for (let z = 3; z < 30; z += 3) caja(X0 + P, X1 - P, RY, RY + 0.09, z, z + 0.08, 'metal', 0x858887);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const x = 3.2 + i * 6, z = 6.6 + j * 9;
      caja(x, x + 1.8, RY, RY + 0.28, z, z + 1.8, 'metal', 0xb5b9ba);
      techo(x + 0.1, x + 1.7, z + 0.1, z + 1.7, RY + 0.3, 'vidrio', 0x9fb3b8);
    }
  }

  // ---- fascia panel joints ----
  const s = F - 0.008;
  pano('frente', X0, X1, 4.39, 4.425, s, 'liso', SEAM);
  for (let i = 1; i < 9; i++) {
    const x = X0 + i * (X1 - X0) / 9;
    pano('frente', x - 0.012, x + 0.012, 4.42, TOP, s, 'liso', SEAM);
  }
  pano('frente', X0, X1, 5.55, 5.565, s, 'liso', 0xd9dcdd);
  pano('frente', 18.75, 18.77, 0, 4.4, s, 'liso', 0xd6d9da);

  // ---- shopfront glazing ----
  function vitrina(a, b, n) {
    caja(a, b, 0, 0.14, 0.26, R, 'concreto', 0xc9cbc8);
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const u = a + i * w;
      ventana('frente', u, u + w, 0.14, 3.42, R - 0.02, {vidrio: GL, marco: FR, grosor: 0.05, saliente: 0.05});
      ventana('frente', u, u + w, 3.42, 4.4, R - 0.02, {vidrio: 0x8fa5a0, marco: FR, grosor: 0.05, saliente: 0.05});
      // white film on the lower part of the glass
      pano('frente', u + 0.05, u + w - 0.05, 0.19, 2.25, R - 0.04, 'liso', FILM);
    }
    // white security bars
    baranda('frente', a, b, 0.14, 0.36, {alto: 3.26, color: 0xe9ecec, cada: 0.17});
    caja(a, b, 2.22, 2.27, 0.34, 0.38, 'metal', 0xe9ecec);
  }
  vitrina(0.65, 7.0, 3);
  vitrina(11.4, 16.3, 2);

  // ---- central roller shutter with glass strip above ----
  for (let i = 0; i < 2; i++) {
    ventana('frente', 7.0 + i * 2.2, 9.2 + i * 2.2, 3.6, 4.4, R - 0.02,
      {vidrio: 0x8fa5a0, marco: FR, grosor: 0.05, saliente: 0.05});
  }
  caja(7.0, 11.4, 3.0, 3.6, 0.18, R, 'liso', W);
  caja(7.0, 7.16, 0, 3.0, 0.18, R, 'liso', W);
  caja(11.24, 11.4, 0, 3.0, 0.18, R, 'liso', W);
  caja(7.16, 11.24, 0, 3.0, 0.42, R, 'metal', GREY);
  for (let i = 0; i < 20; i++) {
    const y = 0.08 + i * 0.146;
    caja(7.16, 11.24, y, y + 0.05, 0.395, 0.42, 'metal', 0x7b7e80);
  }
  caja(7.16, 11.24, 0, 0.08, 0.38, 0.42, 'metal', 0x606365);

  // ---- letting sign and purple posters ----
  caja(12.15, 13.75, 2.68, 3.46, 0.29, 0.38, 'liso', 0x24262a);
  aviso('frente', 12.15, 13.75, 3.2, 3.46, 0.28, 'ARRIENDA', {fondo: 0xc93a35, tinta: 0xffffff});
  aviso('frente', 12.15, 13.75, 2.94, 3.2, 0.28, '7357765', {fondo: 0x24262a, tinta: 0xffffff});
  aviso('frente', 12.15, 13.75, 2.68, 2.94, 0.28, '7413438', {fondo: 0x24262a, tinta: 0xffffff});
  caja(12.2, 12.88, 0.75, 1.88, 0.31, 0.38, 'liso', 0x6d2c86);
  pano('frente', 12.28, 12.8, 1.5, 1.56, 0.3, 'liso', 0xe6d8ec);
  pano('frente', 12.28, 12.65, 1.35, 1.4, 0.3, 'liso', 0xe6d8ec);
  pano('frente', 12.5, 12.8, 0.9, 1.0, 0.3, 'liso', 0xe6d8ec);
  caja(14.1, 14.38, 1.68, 1.98, 0.31, 0.38, 'liso', 0x7a3a94);

  // ---- louvred double doors of the electrical room ----
  const d0 = 16.5, d1 = 18.6, dh = 2.82;
  caja(d0, d1, 0.04, dh, 0.09, F, 'metal', 0xcfd3d4);
  for (let k = 0; k < 2; k++) {
    const a = d0 + 0.05 + k * 1.02, b = a + 0.98;
    pano('frente', a + 0.09, b - 0.09, 0.2, dh - 0.12, 0.084, 'metal', 0x9ba1a3);
    caja(a, a + 0.09, 0.08, dh - 0.04, 0.05, 0.09, 'metal', W);
    caja(b - 0.09, b, 0.08, dh - 0.04, 0.05, 0.09, 'metal', W);
    caja(a, b, 0.08, 0.2, 0.05, 0.09, 'metal', W);
    caja(a, b, dh - 0.13, dh - 0.04, 0.05, 0.09, 'metal', W);
    for (let i = 0; i < 19; i++) {
      const y = 0.23 + i * 0.131;
      caja(a + 0.09, b - 0.09, y, y + 0.075, 0.055, 0.09, 'metal', W2);
    }
    const c = (a + b) / 2;
    cuad([c - 0.12, 1.8, 0.045], [c + 0.12, 1.8, 0.045], [c + 0.01, 2.02, 0.045], [c - 0.01, 2.02, 0.045], 'liso', 0xd8b52c);
  }
  caja(17.52, 17.58, 1.2, 1.4, 0.03, 0.09, 'metal', 0x55585a);

  // ---- meter cabinets on the right ----
  caja(19.7, 20.55, 0.35, 1.7, 0.0, F, 'metal', 0xd5d8d5);
  caja(19.72, 20.53, 1.72, 2.5, 0.03, F, 'metal', 0xdfe2e0);
  pano('frente', 19.72, 20.53, 1.02, 1.04, -0.008, 'metal', 0x9da19f);
  pano('frente', 19.95, 20.3, 1.2, 1.52, -0.008, 'vidrio', 0x4b5355);
  cuad([20.02, 0.58, -0.01], [20.24, 0.58, -0.01], [20.14, 0.78, -0.01], [20.12, 0.78, -0.01], 'liso', 0xd8b52c);
  caja(19.2, 19.34, 2.65, 2.85, 0.1, F, 'liso', 0x6d2c86);

  // ---- rear: plain party walls, service door and high windows ----
  for (let i = 0; i < 3; i++) {
    const x = 6.5 + i * 2.2;
    ventana('fondo', x, x + 1.6, 3.0, 4.1, 30.56, {vidrio: 0x74868a, marco: 0xc9cdce, saliente: 0.03, nx: 2});
  }
  caja(8.8, 10.2, 0, 2.4, 30.55, 30.59, 'metal', 0x8b9092);
  ventana('fondo', 15.6, 17.2, 3.0, 4.1, 32.45, {vidrio: 0x74868a, marco: 0xc9cdce, saliente: 0.03, nx: 2});
}
