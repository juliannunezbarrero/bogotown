export const medidas = { ancho: 16.7, fondo: 29.6, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e3, LADR = 0x96583f, MARCO = 0xd9dbd9, VID = 0x858d90, VOSC = 0x4d585c;
  const GRIS = 0x8f9092, NEGRO = 0x2b2c30, CLARO = 0xc9cacc, VERDE = 0x7d9a92, ROJO = 0xc4262b;
  // solid box plus its underside
  const vol = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };
  const tono = (i, j) => [NEGRO, CLARO, GRIS, NEGRO, GRIS, CLARO][(i * 2 + j * 3 + (i >> 1)) % 6];

  // ---------- main volumes ----------
  caja(1.9, 16.68, 0, 5, 3, 29, 'liso', 0xb9bab7);
  caja(1.9, 16.68, 5, 14, 0.7, 29, 'ladrillo', LADR);
  cuad([1.5, 4.99, 0.15], [16.68, 4.99, 0.15], [16.68, 4.99, 3.02], [1.5, 4.99, 3.02], 'liso', 0xc4c4c0);
  cuad([1.5, 4.99, 3], [1.95, 4.99, 3], [1.95, 4.99, 8], [1.5, 4.99, 8], 'liso', 0xc4c4c0);
  caja(1.7, 5.0, 5, 13.3, 0.4, 8, 'liso', 0xd4d4d0);
  caja(7.7, 16.3, 5, 13.3, 0.4, 0.8, 'liso', 0xd4d4d0);
  caja(16.3, 16.7, 5, 14.75, 0.5, 1.3, 'ladrillo', LADR);
  pano('der', 1.3, 29, 0, 14, 16.7, 'liso', 0xd2d1cc);

  // ---------- typical floors ----------
  for (let f = 0; f < 3; f++) {
    const b = 5 + f * 2.75, w0 = b + 1.1, w1 = b + 2.75;
    // front white bands
    vol(1.5, 5.0, b, w0, 0.15, 1.0, 'liso', BLANCO);
    vol(7.7, 16.3, b, w0, 0.15, 0.8, 'liso', BLANCO);
    // left bay windows
    ventana('frente', 1.75, 3.35, w0, w1, 0.4, { vidrio: VID, marco: MARCO });
    ventana('frente', 3.35, 4.95, w0, w1, 0.4, { vidrio: VID, marco: MARCO });
    // small window in the recessed brick bay
    ventana('frente', 5.05, 6.85, w0 + 0.1, w1 - 0.05, 0.7, { vidrio: VID, marco: MARCO });
    ventana('frente', 6.85, 7.35, w0 + 0.1, w1 - 0.05, 0.7, { vidrio: VOSC, marco: MARCO });
    // right bay: three groups, each with a narrow sash
    const g = f === 0 ? 0x83947c : VOSC;
    ventana('frente', 7.8, 9.75, w0, w1, 0.4, { vidrio: f === 1 ? VOSC : VID, marco: MARCO });
    ventana('frente', 9.75, 10.25, w0, w1, 0.4, { vidrio: VOSC, marco: MARCO });
    ventana('frente', 10.45, 10.95, w0, w1, 0.4, { vidrio: VID, marco: MARCO });
    ventana('frente', 10.95, 13.1, w0, w1, 0.4, { vidrio: g, marco: MARCO });
    ventana('frente', 13.3, 13.75, w0, w1, 0.4, { vidrio: VOSC, marco: MARCO });
    ventana('frente', 13.75, 16.22, w0, w1, 0.4, { vidrio: VID, marco: MARCO });
    caja(10.27, 10.43, w0, w1, 0.25, 0.42, 'liso', BLANCO);
    caja(13.12, 13.28, w0, w1, 0.25, 0.42, 'liso', BLANCO);

    // corner balcony on the left side
    vol(0.55, 1.72, b, b + 0.4, 0.3, 3.0, 'liso', BLANCO);
    baranda('frente', 0.6, 1.5, b + 0.4, 0.36, { alto: 0.95, color: 0xdededb, cada: 0.14 });
    baranda('izq', 0.36, 2.95, b + 0.4, 0.62, { alto: 0.95, color: 0xdededb, cada: 0.14 });
    baranda('fondo', 0.6, 1.5, b + 0.4, 2.94, { alto: 0.95, color: 0xdededb, cada: 0.14 });
    ventana('izq', 1.1, 2.9, b + 0.42, w1 - 0.05, 1.7, { vidrio: VOSC, marco: MARCO, nx: 2 });

    // left side: white band and strip window
    vol(1.5, 2.0, b, w0, 3.0, 8.0, 'liso', BLANCO);
    ventana('izq', 3.1, 7.9, w0, w1, 1.7, { vidrio: VID, marco: MARCO, nx: 4 });
    // small windows in the brick wall
    ventana('izq', 8.7, 9.7, w0, w1, 1.9, { vidrio: VOSC, marco: MARCO });
    ventana('izq', 15.6, 16.8, w0, w1, 1.9, { vidrio: VOSC, marco: MARCO, nx: 2 });
    // rear bay on the left side
    vol(1.5, 2.0, b, w0, 20.5, 29.0, 'liso', BLANCO);
    ventana('izq', 20.7, 24.6, w0, w1, 1.9, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('izq', 24.9, 28.8, w0, w1, 1.9, { vidrio: VID, marco: MARCO, nx: 3 });
    // back facade
    vol(1.5, 16.7, b, w0, 28.95, 29.3, 'liso', BLANCO);
    rejilla(2.1, 16.5, w0, w1, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 29, { vidrio: VID, marco: MARCO, nx: 2 });
    }, { margenX: 0.15, margenY: 0 });
  }
  // attic window in the brick gable
  ventana('izq', 6.9, 8.0, 14.35, 15.35, 1.9, { vidrio: VID, marco: MARCO });

  // white projecting slab on the left side, with a slanted top
  vol(1.1, 1.95, 2.6, 13.2, 11.3, 14.4, 'liso', BLANCO);
  cuad([1.1, 13.2, 11.3], [1.1, 13.2, 14.4], [1.9, 14.0, 14.4], [1.9, 14.0, 11.3], 'liso', BLANCO);

  // ---------- parapets ----------
  vol(1.5, 16.3, 13.25, 14.6, 0.15, 0.75, 'liso', BLANCO);
  vol(1.5, 2.0, 13.25, 14.6, 0.75, 6.2, 'liso', BLANCO);
  caja(16.35, 16.68, 13.9, 14.6, 1.3, 4, 'liso', BLANCO);
  vol(0.55, 1.52, 13.25, 13.6, 0.3, 3.0, 'liso', BLANCO);
  vol(1.5, 16.7, 13.25, 14.6, 28.95, 29.3, 'liso', BLANCO);
  vol(1.5, 2.0, 13.25, 14.6, 20.5, 29.0, 'liso', BLANCO);
  caja(16.4, 16.68, 13.9, 14.6, 20, 29, 'liso', BLANCO);
  techo(2, 16.4, 0.75, 28.95, 14.02, 'concreto', 0x8c8b87);

  // ---------- gabled roof, ridge parallel to the street ----------
  caja(2.2, 16.2, 14, 15.0, 1.7, 3.6, 'liso', 0xdcdcd8);
  baranda('frente', 2.2, 16.2, 14.6, 0.6, { alto: 0.35, color: 0xc9cbca, vidrio: 0xa9b7ba });
  const zr = 9, yr = 17.2;
  cuad([1.9, 14.7, 3.4], [16.68, 14.7, 3.4], [16.68, yr, zr], [1.9, yr, zr], 'metal', 0x8b8d8d);
  cuad([1.9, yr, zr], [16.68, yr, zr], [16.68, 14, 20], [1.9, 14, 20], 'liso', 0x86604f);
  for (const s of [[1.9, 'ladrillo', LADR], [16.68, 'liso', 0xd6d5d0]]) {
    cuad([s[0], 14, 3.4], [s[0], 14.7, 3.4], [s[0], yr, zr], [s[0], 14, zr], s[1], s[2]);
    cuad([s[0], 14, zr], [s[0], yr, zr], [s[0], 15.6, 14.5], [s[0], 14, 14.5], s[1], s[2]);
    cuad([s[0], 14, 14.5], [s[0], 15.6, 14.5], [s[0], 14.02, 19.93], [s[0], 14, 20], s[1], s[2]);
  }
  // stair and lift tower
  caja(9.5, 14.1, 14, 18.3, 5, 9.8, 'liso', 0xdededb);
  caja(9.4, 14.2, 18.25, 18.4, 4.9, 9.9, 'liso', 0xcfcfcb);
  caja(11.3, 12.2, 14, 17.0, 4.2, 5.1, 'liso', 0xd2d2ce);
  // chimneys
  for (const c of [[4.8, 5.6, 16.1], [8.7, 9.3, 16.0], [14.4, 15.2, 16.2]]) {
    caja(c[0], c[1], 14, c[2], 2.6, 3.5, 'liso', 0xd3d3cf);
    caja(c[0] + 0.05, c[1] - 0.05, c[2], c[2] + 0.35, 2.65, 3.45, 'metal', 0x4b4a45);
    caja(c[0] - 0.05, c[1] + 0.05, c[2] + 0.35, c[2] + 0.45, 2.55, 3.55, 'liso', 0xbcbcb7);
  }

  // ---------- ground floor: left entrance ----------
  caja(1.9, 5.0, 0, 1.4, 1.5, 3.05, 'liso', 0x55565a);
  for (let i = 0; i < 7; i++) {
    caja(2.5, 4.8, 0, 0.2 * (i + 1), -0.3 + i * 0.26, 1.55, 'liso', 0x6a6b6e);
  }
  caja(1.7, 2.1, 0, 5, 0.5, 0.95, 'liso', ROJO);
  caja(4.8, 5.1, 0, 5, 0.75, 3, 'liso', VERDE);
  ventana('frente', 2.1, 3.0, 1.4, 4.8, 3, { vidrio: 0x2f3a3d, marco: 0x3a3b3d });
  ventana('frente', 3.0, 4.0, 1.4, 4.0, 3, { vidrio: 0x394649, marco: 0x3a3b3d });
  ventana('frente', 3.0, 4.0, 4.0, 4.8, 3, { vidrio: 0x2f3a3d, marco: 0x3a3b3d });
  ventana('frente', 4.0, 4.8, 1.4, 4.8, 3, { vidrio: 0x2f3a3d, marco: 0x3a3b3d });
  baranda('izq', 1.55, 2.95, 1.4, 2.0, { alto: 0.95, color: 0x35363a, cada: 0.2 });

  // ---------- ground floor: shopfront over garage ----------
  caja(5.1, 12.8, 0, 2.0, 0.8, 3.05, 'liso', GRIS);
  caja(5.1, 12.8, 2.0, 5, 1.1, 3.05, 'liso', 0x30383a);
  rejilla(5.1, 12.8, 1.5, 2.0, 12, 1, (a0, a1, y0, y1, i) => {
    pano('frente', a0, a1, y0, y1, 0.78, 'liso', tono(i, 0));
  }, { margenX: 0, margenY: 0 });
  rejilla(5.1, 6.9, 0, 1.5, 2, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.78, 'liso', tono(i, j));
  }, { margenX: 0, margenY: 0 });
  rejilla(10.5, 12.8, 0, 1.5, 3, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.78, 'liso', tono(i + 1, j));
  }, { margenX: 0, margenY: 0 });
  // garage door
  pano('frente', 6.9, 10.5, 0, 1.5, 0.77, 'metal', 0x17181a);
  for (let i = 0; i <= 14; i++) {
    const x = 6.9 + i * 0.25;
    caja(x, x + 0.05, 0, 1.5, 0.71, 0.8, 'metal', 0x2c2d30);
  }
  aviso('frente', 8.5, 8.9, 0.75, 1.15, 0.69, 'P', { fondo: 0xe0b52c, tinta: 0x1c1c1c });
  // shop glazing
  const vx = [5.15, 6.3, 8.2, 10.0, 11.0];
  for (let i = 0; i < 4; i++) {
    ventana('frente', vx[i], vx[i + 1], 2.02, 4.95, 1.1, { vidrio: 0x3f5554, marco: 0x5f706d, grosor: 0.05 });
  }
  ventana('frente', 11.5, 12.4, 2.02, 4.95, 1.1, { vidrio: 0x5b7974, marco: 0x5f706d, grosor: 0.05 });
  caja(11.0, 11.5, 2.0, 5, 0.85, 1.2, 'liso', VERDE);
  caja(12.4, 12.8, 0, 5, 0.75, 3, 'liso', VERDE);
  // shop signs
  aviso('frente', 7.0, 9.8, 4.1, 4.8, 1.0, 'LEONCY', { fondo: 0x26302f, tinta: 0xf1eee6 });
  aviso('frente', 7.3, 9.5, 3.5, 4.05, 1.0, 'SALA VIP', { fondo: 0x26302f, tinta: 0xe9b9a8 });
  aviso('frente', 7.4, 9.6, 2.12, 2.4, 1.0, 'SPA - BARBER', { fondo: 0x3a2340, tinta: 0xf0e8f0 });
  aviso('frente', 5.4, 6.0, 3.0, 3.6, 1.0, 'VIP', { fondo: 0xe4e2dc, tinta: 0x222222 });

  // ---------- ground floor: main entrance ----------
  caja(12.8, 16.68, 0, 1.6, 1.4, 3.05, 'liso', 0xc6c5c0);
  for (let i = 0; i < 9; i++) {
    caja(13.2, 16.1, 0, 0.1778 * (i + 1), -1.2 + i * 0.3, 1.5, 'concreto', i % 2 ? 0xcfcec9 : 0xc3c2bd);
  }
  // stepped checkered side walls with handrails
  for (const x of [12.85, 16.15]) {
    for (let i = 0; i < 5; i++) {
      caja(x, x + 0.35, 0, 0.75 + i * 0.34, -1.25 + i * 0.55, -0.7 + i * 0.55, 'liso', [NEGRO, GRIS, CLARO, NEGRO, GRIS][i]);
    }
    for (let i = 0; i < 5; i++) {
      caja(x + 0.15, x + 0.2, 0.7 + i * 0.34, 1.5 + i * 0.34, -1.0 + i * 0.55, -0.95 + i * 0.55, 'metal', 0x3a3b3e);
    }
    cuad([x + 0.17, 1.42, -1.05], [x + 0.17, 1.5, -1.05], [x + 0.17, 2.92, 1.3], [x + 0.17, 2.84, 1.3], 'metal', 0x3a3b3e);
  }
  // dark entrance recess
  pano('frente', 12.8, 16.68, 1.6, 5, 2.98, 'liso', 0x232427);
  ventana('frente', 13.1, 14.2, 1.6, 4.1, 2.97, { vidrio: 0x2a3336, marco: 0x4a4b4e });
  ventana('frente', 14.2, 15.4, 1.6, 4.1, 2.97, { vidrio: 0x344043, marco: 0x4a4b4e, nx: 2 });
  ventana('frente', 15.4, 16.4, 1.6, 4.1, 2.97, { vidrio: 0x2a3336, marco: 0x4a4b4e });
  caja(16.35, 16.68, 0, 5, 0.6, 3.05, 'liso', 0x3a3b3f);
  // projecting checkered canopy
  vol(12.7, 16.68, 4.1, 5.0, -0.9, 3.02, 'liso', 0x3a3b3f);
  rejilla(12.7, 16.68, 4.1, 5.0, 7, 2, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, -0.92, 'liso', tono(i, j));
  }, { margenX: 0, margenY: 0 });
  rejilla(-0.9, 0.7, 4.1, 5.0, 3, 2, (a0, a1, y0, y1, i, j) => {
    pano('izq', a0, a1, y0, y1, 12.68, 'liso', tono(i + 1, j));
  }, { margenX: 0, margenY: 0 });
  aviso('frente', 13.4, 16.1, 4.2, 4.5, -0.95, 'AV. CRA 15 No. 119 - 85', { fondo: 0x2b2c30, tinta: 0xf2f2f2 });

  // ---------- ground floor: left side and back ----------
  for (let i = 0; i < 3; i++) {
    ventana('izq', 3.3 + i * 1.6, 4.8 + i * 1.6, 1.4, 4.7, 1.9, { vidrio: 0x3b4a4b, marco: 0x55585a });
  }
  pano('izq', 8.2, 20.4, 0, 5, 1.88, 'ladrillo', LADR);
  ventana('izq', 21.2, 24.2, 2.0, 4.2, 1.9, { vidrio: VOSC, marco: MARCO, nx: 3 });
  ventana('izq', 25.2, 28.2, 2.0, 4.2, 1.9, { vidrio: VOSC, marco: MARCO, nx: 3 });
  ventana('fondo', 3.0, 6.5, 1.4, 4.0, 29, { vidrio: VOSC, marco: MARCO, nx: 3 });
  ventana('fondo', 11.5, 15.0, 1.4, 4.0, 29, { vidrio: VOSC, marco: MARCO, nx: 3 });
  pano('fondo', 8.3, 9.5, 0, 2.4, 29.03, 'metal', 0x4a4c4f);
}
