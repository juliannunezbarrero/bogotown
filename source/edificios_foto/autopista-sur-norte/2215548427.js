export const medidas = { ancho: 14.6, fondo: 30.0, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25262a, NEGRO2 = 0x1b1c20, RANURA = 0x121316;
  const GRIS = 0xb4b7b8, BLANCO = 0xd9dcdc, VID = 0x4a5558;
  const ROJO = 0xa82a30, AMAR = 0xd9b765, VERDE = 0x2f6b4c, AZUL = 0x2f6fb5;
  const R = 14.55;

  // ---------- Main hall and rear volumes (following the lot outline) ----------
  caja(0, R, 0, 6.6, 0.5, 23.6, 'liso', NEGRO);
  caja(4.75, 9.55, 0, 5.8, 23.6, 25.05, 'concreto', GRIS);
  caja(8.35, 9.55, 0, 5.8, 25.05, 26.65, 'concreto', GRIS);
  caja(9.55, R, 0, 5.8, 23.6, 29.95, 'concreto', GRIS);
  caja(8.35, 9.55, 0, 5.8, 26.65, 29.95, 'concreto', GRIS);

  // Low gabled metal roof behind the parapet
  const e = 6.6, r = 7.5, m = R / 2, zr0 = 0.5, zr1 = 23.6;
  cuad([0, e, zr0], [m, r, zr0], [m, r, zr1], [0, e, zr1], 'metal', 0x8b9092);
  cuad([m, r, zr0], [R, e, zr0], [R, e, zr1], [m, r, zr1], 'metal', 0x8b9092);
  cuad([m, e, zr1], [R, e, zr1], [m, r, zr1], [0, e, zr1], 'liso', GRIS);
  caja(m - 0.15, m + 0.15, r - 0.05, r + 0.05, zr0, zr1, 'metal', 0x777c7e);
  for (let i = 1; i < 12; i++) {
    const z = 0.5 + i * 1.92;
    cuad([0, e + 0.02, z], [m, r + 0.02, z], [m, r + 0.02, z + 0.08], [0, e + 0.02, z + 0.08], 'metal', 0x6d7274);
    cuad([m, r + 0.02, z], [R, e + 0.02, z], [R, e + 0.02, z + 0.08], [m, r + 0.02, z + 0.08], 'metal', 0x6d7274);
  }
  // Rear flat roof coping
  caja(9.55, R, 5.8, 6.05, 29.75, 29.95, 'concreto', 0x9b9e9f);
  caja(8.35, 9.55, 5.8, 6.05, 29.75, 29.95, 'concreto', 0x9b9e9f);
  caja(R - 0.2, R, 5.8, 6.05, 23.6, 29.75, 'concreto', 0x9b9e9f);
  caja(8.35, 8.55, 5.8, 6.05, 25.05, 29.75, 'concreto', 0x9b9e9f);

  // ---------- Main facade skin with real openings ----------
  const zs = 0.2, zv = 0.38;
  caja(0, 2.4, 0, 0.32, zs, 0.5, 'liso', NEGRO2);
  caja(2.8, 11.7, 0, 0.5, zs, 0.5, 'liso', NEGRO2);
  caja(0, 0.12, 0.32, 4.95, zs, 0.5, 'liso', NEGRO);
  caja(2.4, 2.8, 0, 4.95, zs, 0.5, 'liso', NEGRO);
  caja(11.7, 12.25, 0, 4.95, zs, 0.5, 'liso', NEGRO);
  caja(0, 12.25, 4.95, 5.85, zs, 0.5, 'liso', NEGRO);
  caja(0, 12.25, 5.85, 8.1, 0.12, 0.5, 'liso', NEGRO);
  caja(0, 12.25, 8.1, 8.18, 0.11, 0.55, 'metal', 0x33353a);
  // Parapet returns
  caja(0, 0.2, 6.6, 8.1, 0.5, 3.0, 'liso', NEGRO);
  caja(12.05, 12.25, 6.6, 8.1, 0.5, 3.0, 'liso', NEGRO);
  // Fascia joints
  pano('frente', 0, 12.25, 5.42, 5.45, zs - 0.01, 'liso', RANURA);
  pano('frente', 0, 12.25, 6.55, 6.58, 0.11, 'liso', RANURA);
  pano('frente', 0, 12.25, 7.35, 7.38, 0.11, 'liso', RANURA);
  for (let i = 1; i < 5; i++) {
    pano('frente', i * 2.45, i * 2.45 + 0.03, 5.85, 8.1, 0.108, 'liso', RANURA);
  }

  // Red entrance step and thin red plinth line
  caja(0, 2.4, 0, 0.2, 0.11, zs, 'concreto', 0x9a4540);
  caja(2.4, 12.2, 0, 0.07, 0.13, zs, 'concreto', 0x7d3c3a);

  // Entrance bay: double glass door and transom
  ventana('frente', 0.12, 2.4, 4.0, 4.95, zv, {vidrio: VID, marco: BLANCO, grosor: 0.08});
  ventana('frente', 0.12, 1.26, 0.32, 4.0, zv, {vidrio: VID, marco: BLANCO, grosor: 0.07});
  ventana('frente', 1.26, 2.4, 0.32, 4.0, zv, {vidrio: VID, marco: BLANCO, grosor: 0.07});
  caja(1.08, 1.13, 1.1, 2.4, 0.3, zv + 0.05, 'metal', 0xd5d8da);
  caja(1.39, 1.44, 1.1, 2.4, 0.3, zv + 0.05, 'metal', 0xd5d8da);

  // Three-bay showroom window
  const bays = [[2.8, 5.3], [5.3, 8.7], [8.7, 11.7]];
  for (let i = 0; i < 3; i++) {
    const a = bays[i][0], b = bays[i][1];
    ventana('frente', a, b, 4.02, 4.95, zv, {vidrio: VID, marco: BLANCO, grosor: 0.07});
    ventana('frente', a, b, 0.5, 4.02, zv, {vidrio: VID, marco: BLANCO, grosor: i === 2 ? 0.15 : 0.08, saliente: i === 2 ? 0.1 : 0.06});
  }

  // Fascia signs
  caja(0.15, 2.35, 6.65, 7.3, 0.05, 0.12, 'liso', 0x9c2028);
  aviso('frente', 0.2, 2.3, 6.7, 7.25, 0.04, 'JAC', {fondo: 0x9c2028, tinta: 0xffffff});
  aviso('frente', 7.6, 10.2, 6.62, 7.32, 0.1, 'KIA Plaza', {fondo: NEGRO, tinta: 0xf2f2f2});

  // ---------- Painted corner tower ----------
  const tx0 = 12.25, tx1 = 14.59, tz0 = 0.06, tz1 = 3.0;
  caja(tx0, tx1, 0, 3.1, tz0, tz1, 'liso', ROJO);
  caja(tx0, tx1, 3.1, 5.8, tz0, tz1, 'liso', AMAR);
  caja(tx0, tx1, 5.8, 8.2, tz0, tz1, 'liso', VERDE);
  caja(tx0, tx1, 8.2, 10.4, tz0, tz1, 'liso', AZUL);
  pano('frente', tx0, tx1, 9.3, 9.325, tz0 - 0.01, 'liso', 0x285f9c);
  pano('der', tz0, tz1, 9.3, 9.325, tx1 + 0.005, 'liso', 0x285f9c);
  // Corrugated sheet capping the tower
  caja(12.18, 13.65, 10.4, 10.46, 0.0, tz1, 'metal', 0x3a3d3f);
  for (let i = 0; i < 9; i++) {
    const x = 12.2 + i * 0.16;
    caja(x, x + 0.08, 10.46, 10.52, 0.0, tz1, 'metal', 0x4a4d4f);
  }
  caja(13.65, tx1, 10.4, 10.44, tz0, tz1, 'metal', 0x55595b);

  // Vertical banner
  const zb = -0.02, BN = 0x1d1a1e, TI = 0xe9e9e9;
  caja(12.36, 14.57, 3.28, 8.2, zb, tz0, 'liso', BN);
  const lineas = [
    ['KIA Plaza', 7.55, 7.95, 12.7, 14.2],
    ['Financiamos', 6.78, 7.14, 12.5, 14.43],
    ['tu vehículo', 6.37, 6.73, 12.6, 14.33],
    ['hasta el', 5.96, 6.32, 12.8, 14.13],
    ['100%', 5.55, 5.91, 12.95, 13.98],
    ['tasas desde', 5.14, 5.50, 12.5, 14.43],
    ['1.3', 4.73, 5.09, 13.1, 13.83],
    ['* Aplican condiciones y restricciones', 3.55, 3.68, 12.8, 14.15]
  ];
  for (let i = 0; i < lineas.length; i++) {
    const l = lineas[i];
    aviso('frente', l[3], l[4], l[1], l[2], zb - 0.012, l[0], {fondo: BN, tinta: TI});
  }

  // Line strokes on a frontal plane, for the logo and graffiti
  const trazo = (pts, w, z, color) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const n = Math.sqrt(dx * dx + dy * dy);
      const ox = -dy / n * w / 2, oy = dx / n * w / 2;
      cuad([a[0] + ox, a[1] + oy, z], [b[0] + ox, b[1] + oy, z],
           [b[0] - ox, b[1] - oy, z], [a[0] - ox, a[1] - oy, z], 'liso', color);
    }
  };
  // Angular KIA logo
  trazo([[13.08, 3.84], [13.08, 4.04]], 0.05, zb - 0.015, TI);
  trazo([[13.08, 3.86], [13.32, 4.03], [13.32, 3.85], [13.5, 4.03]], 0.05, zb - 0.015, TI);
  trazo([[13.5, 4.03], [13.5, 3.85], [13.72, 4.03], [13.8, 3.85]], 0.05, zb - 0.015, TI);

  // Graffiti on the red base
  const OC = 0xd08a3c, zg = tz0 - 0.012;
  trazo([[12.45, 1.75], [12.42, 2.2], [12.6, 2.55], [12.95, 2.62], [13.2, 2.4],
         [13.5, 2.6], [13.95, 2.55], [14.25, 2.2], [14.25, 1.75], [13.95, 1.4],
         [13.5, 1.25], [12.95, 1.2], [12.9, 1.5], [12.45, 1.75]], 0.045, zg, OC);
  trazo([[12.75, 2.2], [12.95, 1.85], [13.0, 2.3], [13.08, 1.85], [13.25, 2.1]], 0.04, zg, OC);
  trazo([[13.45, 2.15], [13.85, 2.3], [13.65, 2.0], [14.1, 2.05], [13.95, 1.8]], 0.04, zg, OC);
  trazo([[13.62, 1.05], [13.6, 0.85], [13.75, 0.74], [13.98, 0.8], [14.02, 1.05],
         [13.88, 1.22], [13.7, 1.2], [13.62, 1.05]], 0.035, zg, OC);
  trazo([[12.5, 2.88], [12.8, 2.98], [13.0, 2.85], [13.3, 2.97], [13.6, 2.84],
         [13.9, 2.96], [14.3, 2.8]], 0.035, zg, OC);

  // Poster on the tower's right side
  aviso('der', 0.9, 2.7, 0.5, 2.7, tx1 + 0.006, 'KIA', {fondo: 0xe4e4e0, tinta: 0x222222});

  // ---------- Right side: light grey party wall ----------
  pano('der', tz1, 23.6, 0, 6.6, R + 0.015, 'concreto', GRIS);
  for (let i = 1; i < 6; i++) {
    const z = 3 + i * 4.1;
    pano('der', z, z + 0.05, 0, i < 6 && z < 23.6 ? 6.6 : 5.8, R + 0.025, 'liso', 0x969a9b);
  }
  caja(R - 0.2, R + 0.03, 6.6, 6.75, tz1, 23.6, 'concreto', 0x9b9e9f);

  // ---------- Left side: black horizontal cladding ----------
  for (let i = 1; i < 11; i++) {
    caja(0, 0.015, i * 0.6, i * 0.6 + 0.02, 0.5, 23.6, 'liso', NEGRO);
    pano('izq', 0.5, 23.6, i * 0.6, i * 0.6 + 0.03, -0.005, 'liso', RANURA);
  }
  caja(0, 0.2, 6.6, 6.75, 3.0, 23.6, 'metal', 0x33353a);

  // ---------- Back ----------
  pano('fondo', 0, 4.75, 0, 6.6, 23.62, 'concreto', GRIS);
  pano('fondo', 4.75, R, 5.8, 6.6, 23.62, 'concreto', GRIS);
  ventana('fondo', 0.8, 2.0, 3.6, 4.6, 23.63, {vidrio: VID, marco: 0x8f9496, nx: 2});
  ventana('fondo', 2.8, 4.0, 3.6, 4.6, 23.63, {vidrio: VID, marco: 0x8f9496, nx: 2});
  pano('fondo', 1.2, 2.2, 0, 2.2, 23.64, 'metal', 0x54585b);
  // Kept inside the rear lot line
  for (let i = 0; i < 3; i++) {
    const a = 9.0 + i * 1.9;
    pano('fondo', a, a + 1.3, 3.5, 4.5, 29.97, 'vidrio', VID);
    pano('fondo', a - 0.05, a + 1.35, 3.42, 3.5, 29.97, 'concreto', 0x8f9496);
  }
}
