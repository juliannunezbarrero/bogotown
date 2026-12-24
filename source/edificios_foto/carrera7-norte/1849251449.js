export const medidas = { ancho: 29.2, fondo: 38.5, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xa39a8a, BLANCO = 0xd8d8d4, PIEDRA = 0x9a8f7a, GRIS = 0x85827b;
  const VID = 0x2b343b, MARCO = 0x3a3b3c, LOSA = 0xbdb8ab, ROOF = 0x77746e;
  const H0 = 3.0, HP = 2.8, YT = 14.2;
  const piso = i => H0 + i * HP;

  // Oblique right side: u runs along the wall, d is the outward offset
  const ux = 0.3446, uz = 0.9387;
  const at = (u, y, d) => [17.66 + ux * u + uz * d, y, 11.645 + uz * u - ux * d];
  const plano = (u0, u1, y0, y1, d, m, c) =>
    cuad(at(u0, y0, d), at(u1, y0, d), at(u1, y1, d), at(u0, y1, d), m, c);
  const pr = (u0, u1, y0, y1, d0, d1, m, c) => {
    plano(u0, u1, y0, y1, d1, m, c);
    plano(u0, u1, y0, y1, d0, m, c);
    cuad(at(u0, y0, d0), at(u0, y0, d1), at(u0, y1, d1), at(u0, y1, d0), m, c);
    cuad(at(u1, y0, d0), at(u1, y0, d1), at(u1, y1, d1), at(u1, y1, d0), m, c);
    cuad(at(u0, y1, d0), at(u1, y1, d0), at(u1, y1, d1), at(u0, y1, d1), m, c);
    cuad(at(u0, y0, d0), at(u1, y0, d0), at(u1, y0, d1), at(u0, y0, d1), m, c);
  };
  const vent = (u0, u1, y0, y1, d, n, marco) => {
    pr(u0, u1, y0, y1, d - 0.02, d + 0.05, 'metal', marco);
    const w = (u1 - u0 - 0.07) / n;
    for (let i = 0; i < n; i++) {
      const a = u0 + 0.07 + i * w;
      plano(a, a + w - 0.07, y0 + 0.07, y1 - 0.07, d + 0.07, 'vidrio', VID);
    }
  };
  const prisma = (p, y0, y1, m, c, cr) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], 'concreto', cr);
  };

  // ---------- main massing ----------
  caja(0.1, 13.1, 0, YT, 1.0, 12, 'concreto', BEIGE);
  prisma([[0.1, 11.6], [17.66, 11.645], [26.27, 35.11], [0.1, 35.1]], 0, YT, 'concreto', BEIGE, ROOF);
  caja(4.4, 25, 0, YT, 35, 37.1, 'concreto', BEIGE);

  // set-back top storey
  caja(1.5, 11.5, YT, 17, 3.2, 12, 'concreto', LOSA);
  prisma([[1.5, 11], [15.95, 12.8], [22.67, 31.1], [1.5, 31.1]], YT, 17, 'concreto', LOSA, ROOF);
  caja(1.3, 11.7, 17, 17.25, 3.0, 12, 'concreto', BLANCO);

  // roof cores, tank and chimneys
  caja(5, 10, 17, 19.4, 13, 18, 'concreto', GRIS);
  caja(4.8, 10.2, 19.4, 19.6, 12.8, 18.2, 'concreto', LOSA);
  caja(10, 15, 17, 18.8, 23, 28, 'concreto', BEIGE);
  caja(3, 3.9, 17, 18.6, 21, 22.2, 'ladrillo', 0x8b6350);
  caja(12.5, 13.4, 17, 18.5, 17, 18, 'ladrillo', 0x8b6350);
  ventana('frente', 6, 9, 17.9, 18.9, 13, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('izq', 14, 17, 17.9, 18.9, 5, {vidrio: VID, marco: MARCO, nx: 3});

  // terrace parapets
  caja(0.1, 13.1, YT, 15.1, 1.0, 1.18, 'concreto', BLANCO);
  caja(12.92, 13.1, YT, 15.1, 1.18, 11.6, 'concreto', BLANCO);
  caja(0.1, 0.28, YT, 15.1, 1.18, 35.1, 'concreto', BEIGE);
  caja(13.1, 17.6, YT, 15.1, 11.66, 11.84, 'concreto', BLANCO);
  caja(4.4, 25, YT, 15.1, 36.92, 37.1, 'concreto', BEIGE);
  caja(4.4, 4.58, YT, 15.1, 35, 36.92, 'concreto', BEIGE);
  caja(24.82, 25, YT, 15.1, 35, 36.92, 'concreto', BEIGE);
  caja(0.28, 4.4, YT, 15.1, 34.92, 35.1, 'concreto', BEIGE);
  pr(0, 14, YT, 15.1, -0.18, 0, 'concreto', BLANCO);

  // ---------- main facade ----------
  // projecting white bay
  caja(0.6, 6.4, H0, 15.5, 0.52, 1.05, 'liso', BLANCO);
  for (let i = 0; i < 4; i++) {
    const y = piso(i);
    ventana('frente', 1.0, 6.0, y + 0.85, y + 2.4, 0.52, {vidrio: VID, marco: MARCO, nx: 4});
    ventana('frente', 7.1, 12.6, y + 0.85, y + 2.4, 1.0, {vidrio: VID, marco: MARCO, nx: 5});
    caja(6.4, 13.1, y - 0.12, y + 0.12, 0.9, 1.02, 'concreto', LOSA);
    // right flank of the front block
    ventana('der', 1.7, 5.6, y + 0.85, y + 2.4, 13.1, {vidrio: VID, marco: MARCO, nx: 4});
    ventana('der', 6.6, 10.7, y + 0.85, y + 2.4, 13.1, {vidrio: VID, marco: MARCO, nx: 4});
    caja(13.08, 13.2, y - 0.12, y + 0.12, 1.0, 8.5, 'concreto', LOSA);
    // short return facing the street
    ventana('frente', 13.9, 16.9, y + 0.85, y + 2.4, 11.62, {vidrio: VID, marco: MARCO, nx: 3});
  }
  ventana('frente', 2.2, 6.2, 14.9, 16.6, 3.2, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('frente', 7, 11, 14.9, 16.6, 3.2, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('der', 4, 10, 14.9, 16.6, 11.5, {vidrio: VID, marco: MARCO, nx: 5});

  // ground floor: garage door, entrance, service windows
  caja(0.9, 5.9, 0, 2.5, 0.92, 1.02, 'metal', 0x73757a);
  for (let k = 1; k < 6; k++) caja(0.9, 5.9, k * 0.41, k * 0.41 + 0.04, 0.88, 0.94, 'metal', 0x5c5e62);
  ventana('frente', 7.4, 10.2, 0, 2.4, 1.0, {vidrio: VID, marco: MARCO, nx: 3});
  caja(7.1, 10.5, 2.5, 2.7, 0.7, 1.02, 'concreto', BLANCO);
  ventana('frente', 11, 12.6, 1.0, 2.3, 1.0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 2, 5, 1.0, 2.3, 13.1, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 6.5, 10, 1.0, 2.3, 13.1, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 14.3, 16.5, 0, 2.3, 11.62, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- oblique right facade ----------
  // projecting white volume, taller than the rest
  pr(14, 20.5, 0, 17.6, -4.5, 0.8, 'liso', BLANCO);
  pr(15.2, 20.5, 17.6, 18.3, -4, 0.8, 'liso', BLANCO);
  // stone-clad end tower
  pr(20.5, 24.9, 0, 16.8, -5, 0.35, 'ladrillo', PIEDRA);
  pr(20.5, 24.9, 16.8, 17.0, -5, 0.45, 'concreto', LOSA);

  for (let i = 0; i < 4; i++) {
    const y = piso(i);
    // continuous window strips with pale spandrels
    pr(0.1, 14, y - 0.15, y + 0.75, -0.02, 0.14, 'concreto', i % 2 ? LOSA : BLANCO);
    vent(0.5, 6.5, y + 0.85, y + 2.4, 0, 6, MARCO);
    vent(7.3, 13.4, y + 0.85, y + 2.4, 0, 6, MARCO);
  }
  for (let i = 0; i < 5; i++) {
    const y = piso(i);
    vent(14.6, 16.6, y + 0.8, y + 2.35, 0.8, 2, BLANCO);
    vent(16.9, 20.0, y + 0.5, y + 2.35, 0.8, 2, MARCO);
    pr(14, 20.5, y - 0.1, y + 0.1, 0.78, 0.88, 'liso', 0xc4c4bf);
    if (i < 5) {
      vent(21.2, 22.2, y + 0.9, y + 2.2, 0.35, 1, MARCO);
      vent(23.1, 24.2, y + 0.9, y + 2.2, 0.35, 1, MARCO);
    }
  }
  // top-storey glazing on the oblique side
  vent(1.2, 6.8, 14.9, 16.6, -1.99, 5, MARCO);
  vent(7.6, 13.4, 14.9, 16.6, -1.99, 5, MARCO);
  // oblique ground floor
  vent(1, 4, 0.9, 2.3, 0, 3, MARCO);
  vent(5, 8, 0.9, 2.3, 0, 3, MARCO);
  vent(9, 13, 0.9, 2.3, 0, 4, MARCO);
  vent(15, 19.5, 0.3, 2.4, 0.8, 4, MARCO);
  vent(21.3, 24, 1.1, 2.2, 0.35, 2, MARCO);

  // ---------- left side: mostly blank wall ----------
  for (let i = 0; i < 4; i++) {
    const y = piso(i);
    for (let k = 0; k < 5; k++) {
      const z = 4 + k * 6.2;
      ventana('izq', z, z + 1.8, y + 1.0, y + 2.3, 0.1, {vidrio: VID, marco: MARCO, nx: 2});
    }
    caja(0.03, 0.12, y - 0.1, y + 0.1, 1.0, 35.1, 'concreto', LOSA);
  }
  for (let k = 0; k < 4; k++)
    ventana('izq', 5 + k * 6.5, 8.5 + k * 6.5, 14.9, 16.6, 1.5, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- back ----------
  for (let i = 0; i < 4; i++) {
    const y = piso(i);
    rejilla(5, 24.4, y + 0.85, y + 2.4, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.4, a1 - 0.4, y0, y1, 37.1, {vidrio: VID, marco: MARCO, nx: 3});
    }, {margenX: 0, margenY: 0});
    caja(4.4, 25, y - 0.1, y + 0.1, 37.08, 37.18, 'concreto', LOSA);
    ventana('fondo', 1.2, 3.4, y + 0.9, y + 2.3, 35.1, {vidrio: VID, marco: MARCO, nx: 2});
  }
  for (let k = 0; k < 4; k++)
    ventana('fondo', 6 + k * 4.6, 8.4 + k * 4.6, 0.9, 2.3, 37.1, {vidrio: VID, marco: MARCO, nx: 2});
  for (let k = 0; k < 4; k++)
    ventana('fondo', 2.5 + k * 3.8, 5.3 + k * 3.8, 14.9, 16.6, 31.1, {vidrio: VID, marco: MARCO, nx: 3});
}
