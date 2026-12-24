export const medidas = { ancho: 33.2, fondo: 34.7, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeeeeea, W2 = 0xe2e2de, C = 0xab9773, C2 = 0x9c9280, BE = 0xa38c66, BR = 0x6e5b46;
  const G = 0x5f6d6c, MK = 0xb9b3a4, DK = 0x24282a, COP = 0x7d6b52, FL = 0xa79c88;
  // horizontal soffit seen from below
  const soffit = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- GROUND FLOOR ----------
  caja(3.8, 29.6, 0, 3.5, 11, 25, 'concreto', BE);
  caja(3.8, 11.4, 0, 3.5, 8, 11, 'concreto', BE);
  caja(14.4, 29.6, 0, 3.5, 8, 11, 'concreto', BE);
  // beam over the carport
  caja(11.4, 14.4, 2.6, 3.5, 8, 11, 'concreto', BE);
  soffit(11.4, 14.4, 8, 11, 2.59, 'liso', W2);
  pano('frente', 11.4, 14.4, 0, 2.6, 10.97, 'liso', W2);
  ventana('frente', 12.9, 14.2, 0.1, 2.4, 10.95, {vidrio: DK, marco: W, nx: 2});
  // entrance court floor and planter
  caja(11.4, 22, 0, 0.06, 3.35, 8, 'concreto', FL);
  caja(11.4, 14.4, 0, 0.06, 8, 11, 'concreto', FL);
  caja(13.9, 19.3, 0.05, 0.5, 3.5, 5.5, 'concreto', C);
  techo(14.05, 19.15, 3.65, 5.35, 0.52, 'liso', 0x4b5a30);

  // dark central wall, shield, number
  pano('frente', 14.4, 19, 0.06, 2.6, 7.98, 'concreto', BR);
  caja(16.42, 16.98, 2.85, 3.32, 7.9, 8, 'concreto', 0xc4b89f);
  caja(16.54, 16.86, 2.74, 2.85, 7.9, 8, 'concreto', 0xc4b89f);
  aviso('frente', 20.05, 21.15, 2.78, 3.32, 7.96, '10·18', {fondo: BE, tinta: 0x2b2620});
  // entrance door and side light
  pano('frente', 19, 22, 0.06, 2.6, 7.97, 'liso', 0xc9d8d2);
  caja(19, 22, 0.06, 0.16, 7.8, 8, 'concreto', C2);
  ventana('frente', 19.05, 20.4, 0.16, 2.55, 7.95, {vidrio: DK, marco: W, grosor: 0.12});
  caja(20.2, 20.25, 0.9, 1.5, 7.84, 7.96, 'metal', 0xd0d0d0);
  ventana('frente', 20.6, 21.6, 1.2, 2.5, 7.95, {vidrio: DK, marco: W});
  pano('frente', 20.68, 21.52, 1.36, 1.41, 7.88, 'liso', W);

  // ---------- GARAGES ----------
  // left
  caja(0.1, 11.4, 0, 2.7, 3.45, 7.2, 'liso', W);
  caja(3.8, 11.4, 0, 2.7, 7.2, 8, 'liso', W);
  caja(0.1, 11.4, 2.7, 3.3, 3.5, 7.2, 'concreto', C2);
  caja(3.8, 11.4, 2.7, 3.3, 7.2, 8, 'concreto', C2);
  // right
  caja(22, 30, 0, 2.7, 3.45, 8, 'liso', W);
  caja(22, 30, 2.7, 3.3, 3.5, 8, 'concreto', C2);
  caja(29.6, 32.8, 0, 2.7, 4.8, 16, 'liso', W);
  caja(29.6, 32.8, 2.7, 3.3, 4.8, 16, 'concreto', C2);
  // oblique right end
  cuad([30, 0, 3.45], [32.8, 0, 4.8], [32.8, 2.7, 4.8], [30, 2.7, 3.45], 'liso', W);
  cuad([30, 2.7, 3.5], [32.8, 2.7, 4.8], [32.8, 3.3, 4.8], [30, 3.3, 3.5], 'concreto', C2);
  cuad([30, 3.3, 3.5], [32.8, 3.3, 4.8], [30, 3.3, 4.8], [30, 3.3, 4.2], 'concreto', C2);

  const garaje = (x0, x1) => {
    // posts and lintel
    caja(x0, x0 + 0.22, 0, 2.7, 3.26, 3.46, 'liso', W);
    caja(x1 - 0.22, x1, 0, 2.7, 3.26, 3.46, 'liso', W);
    caja(x0, x1, 2.45, 2.74, 3.22, 3.52, 'liso', W);
    const a = x0 + 0.24, b = x1 - 0.24, h = (b - a) / 2;
    for (let l = 0; l < 2; l++) {
      const p0 = a + l * h + 0.02, p1 = a + (l + 1) * h - 0.02;
      caja(p0, p1, 0.08, 2.43, 3.34, 3.46, 'liso', 0xf1f1ee);
      const m = (p1 - p0) / 2;
      for (let s = 0; s < 2; s++) {
        const q0 = p0 + s * m + 0.12, q1 = p0 + (s + 1) * m - 0.12;
        const qm = (q0 + q1) / 2;
        pano('frente', q0, qm - 0.03, 2.16, 2.34, 3.325, 'vidrio', 0x3a4446);
        pano('frente', qm + 0.03, q1, 2.16, 2.34, 3.325, 'vidrio', 0x3a4446);
        for (let r = 0; r < 2; r++) {
          pano('frente', q0, qm - 0.03, 0.18 + r * 0.13, 0.26 + r * 0.13, 3.325, 'liso', DK);
          pano('frente', qm + 0.03, q1, 0.18 + r * 0.13, 0.26 + r * 0.13, 3.325, 'liso', DK);
        }
      }
      const n = 18;
      for (let i = 1; i < n; i++) {
        const x = p0 + (p1 - p0) * i / n;
        pano('frente', x - 0.012, x + 0.012, 0.5, 2.08, 3.325, 'liso', 0xc3c4c2);
      }
    }
    // central joint
    pano('frente', a + h - 0.02, a + h + 0.02, 0.08, 2.43, 3.32, 'liso', 0x77797a);
  };
  garaje(2.1, 11.38);
  garaje(22.02, 30);
  // security company badges
  caja(2.4, 2.68, 1.85, 2.13, 3.3, 3.36, 'liso', 0x5a2a26);
  caja(22.3, 22.58, 1.85, 2.13, 3.3, 3.36, 'liso', 0x5a2a26);

  // railings of the side terraces above the garages
  baranda('frente', 0.15, 3.8, 3.3, 7.1, {alto: 1.35, color: 0xd9dad8, cada: 0.16});
  baranda('izq', 3.6, 7.1, 3.3, 0.18, {alto: 1.35, color: 0xd9dad8, cada: 0.2});
  baranda('frente', 29.6, 32.7, 3.3, 8.6, {alto: 1.35, color: 0xeeeeec, cada: 0.16});
  baranda('der', 8.6, 15.9, 3.3, 32.7, {alto: 1.35, color: 0xeeeeec, cada: 0.2});

  // ---------- SECOND FLOOR: long white volume ----------
  caja(3.8, 29.6, 3.5, 5.9, 10.6, 25, 'liso', W);
  caja(3.8, 10.2, 3.5, 5.9, 6.3, 10.6, 'liso', W);
  caja(23.2, 29.6, 3.5, 5.9, 6.3, 10.6, 'liso', W);
  caja(10.2, 23.2, 5.4, 5.9, 6.3, 10.6, 'liso', W);
  soffit(10.2, 23.2, 6.3, 10.6, 5.39, 'liso', W2);
  soffit(3.8, 29.6, 6.3, 8, 3.49, 'liso', W2);
  // projecting white ledge under the loggia
  caja(9.95, 23.45, 3.5, 3.72, 5.75, 6.3, 'liso', W);
  caja(10.2, 23.2, 3.5, 3.72, 6.3, 10.6, 'liso', W);
  soffit(9.95, 23.45, 5.75, 6.3, 3.49, 'liso', W2);
  // loggia: window bays, brown core, dark backs
  caja(10.2, 12.1, 3.72, 5.4, 7.3, 10.6, 'liso', W);
  caja(21.3, 23.2, 3.72, 5.4, 7.3, 10.6, 'liso', W);
  ventana('frente', 10.45, 11.85, 3.74, 5.2, 7.3, {vidrio: 0x7d9188, marco: 0xd8d6cc, nx: 2});
  ventana('frente', 21.55, 22.95, 3.74, 5.2, 7.3, {vidrio: 0x7d9188, marco: 0xd8d6cc, nx: 2});
  caja(14.7, 18.7, 3.72, 5.4, 8, 10.6, 'concreto', BR);
  ventana('frente', 13, 14.3, 3.74, 5.2, 10.6, {vidrio: DK, marco: W2});
  ventana('frente', 19.1, 20.4, 3.74, 5.2, 10.6, {vidrio: DK, marco: W2});
  // white stepped soffit brackets beside the core
  caja(14.45, 14.7, 5.1, 5.4, 6.3, 8.4, 'liso', W);
  caja(18.7, 18.95, 5.1, 5.4, 6.3, 8.4, 'liso', W);
  // concrete flower boxes with dry plants
  for (let i = 0; i < 2; i++) {
    const x = 21.5 + i * 0.85;
    caja(x, x + 0.8, 3.72, 4.02, 6.45, 6.85, 'concreto', 0xb3ada0);
    caja(x + 0.08, x + 0.72, 4.02, 4.3, 6.53, 6.77, 'liso', 0xa8854a);
  }
  // small black spotlights under the volume
  [4.6, 10.6, 13, 20.4, 23.6, 28.8].forEach(x => caja(x, x + 0.14, 3.34, 3.5, 6.4, 6.54, 'metal', DK));

  // terrace parapet with brown coping
  caja(3.8, 29.6, 5.9, 6.42, 6.3, 6.5, 'liso', W);
  caja(3.8, 4, 5.9, 6.42, 6.5, 25, 'liso', W);
  caja(29.4, 29.6, 5.9, 6.42, 6.5, 25, 'liso', W);
  caja(4, 29.4, 5.9, 6.42, 24.8, 25, 'liso', W);
  caja(3.76, 29.64, 6.42, 6.54, 6.25, 6.55, 'concreto', COP);
  caja(3.76, 4.04, 6.42, 6.54, 6.55, 25, 'concreto', COP);
  caja(29.36, 29.64, 6.42, 6.54, 6.55, 25, 'concreto', COP);
  caja(4.04, 29.36, 6.42, 6.54, 24.76, 25.04, 'concreto', COP);
  techo(4, 29.4, 6.5, 24.8, 5.92, 'concreto', 0x94806a);

  // side windows of the second floor (rear part)
  for (let i = 0; i < 4; i++) {
    const z = 12.2 + i * 3.2;
    ventana('izq', z, z + 1.8, 4.2, 5.5, 3.8, {vidrio: G, marco: MK, nx: 2});
    ventana('der', z, z + 1.8, 4.2, 5.5, 29.6, {vidrio: G, marco: MK, nx: 2});
  }

  // ---------- THIRD FLOOR, set back under the roof ----------
  caja(5, 28.4, 5.9, 8.3, 11, 24.2, 'liso', W);
  caja(5, 12.9, 5.9, 8.3, 8.6, 11, 'liso', W);
  caja(20.5, 28.4, 5.9, 8.3, 8.6, 11, 'liso', W);
  // brown wall at the back of the central terrace
  caja(14.6, 18.8, 5.9, 8.3, 10.4, 11, 'concreto', BR);
  ventana('frente', 13.1, 14.4, 5.95, 8.1, 11, {vidrio: G, marco: MK});
  ventana('frente', 19, 20.3, 5.95, 8.1, 11, {vidrio: G, marco: MK});
  // front ribbons: six panes each side
  ventana('frente', 5.2, 10.7, 6.55, 8.2, 8.6, {vidrio: G, marco: MK, nx: 6, grosor: 0.09});
  ventana('frente', 22.7, 28.2, 6.55, 8.2, 8.6, {vidrio: G, marco: MK, nx: 6, grosor: 0.09});
  caja(10.8, 11.05, 5.9, 8.3, 8.45, 8.6, 'concreto', C);
  // side ribbons
  for (let i = 0; i < 3; i++) {
    const z = 8.9 + i * 5.1;
    ventana('izq', z, z + 4.7, 6.55, 8.2, 5, {vidrio: G, marco: MK, nx: 5, grosor: 0.09});
    ventana('der', z, z + 4.7, 6.55, 8.2, 28.4, {vidrio: G, marco: MK, nx: 5, grosor: 0.09});
  }

  // ---------- ROOF ----------
  caja(3.8, 29.6, 8.3, 8.88, 6.4, 25.4, 'concreto', C);
  soffit(3.8, 29.6, 6.4, 25.4, 8.29, 'liso', W2);
  techo(4.1, 29.3, 6.7, 25.1, 8.9, 'concreto', 0x8f8a80);
  // fascia joints
  for (let i = 1; i < 14; i++) {
    const x = 3.8 + 25.8 * i / 14;
    pano('frente', x - 0.015, x + 0.015, 8.3, 8.88, 6.385, 'liso', 0x75654c);
  }
  for (let i = 1; i < 10; i++) {
    const z = 6.4 + 1.9 * i;
    pano('izq', z - 0.015, z + 0.015, 8.3, 8.88, 3.785, 'liso', 0x75654c);
    pano('der', z - 0.015, z + 0.015, 8.3, 8.88, 29.615, 'liso', 0x75654c);
  }
  // timber coffers and black lamps under the eaves
  soffit(12.2, 13.8, 7, 8.4, 8.275, 'liso', 0x6d5238);
  soffit(19.6, 21.2, 7, 8.4, 8.275, 'liso', 0x6d5238);
  [15.6, 17.8].forEach(x => {
    caja(x - 0.05, x + 0.05, 7.75, 8.3, 7.6, 7.7, 'metal', DK);
    caja(x - 0.16, x + 0.16, 8.18, 8.3, 7.49, 7.81, 'metal', DK);
  });
  // low rooftop skylights
  caja(14.8, 18.6, 8.88, 9.2, 14, 17, 'concreto', C2);
  techo(15, 18.4, 14.2, 16.8, 9.22, 'vidrio', 0x7f9298);
  caja(8, 9.2, 8.88, 9.25, 19, 20.2, 'concreto', C2);

  // ---------- REAR ----------
  caja(5, 28.4, 0, 3.3, 25, 33.8, 'liso', W2);
  caja(4.9, 28.5, 3.3, 3.5, 25, 33.9, 'concreto', C2);
  for (let i = 0; i < 6; i++) {
    const x = 6 + i * 3.75;
    ventana('fondo', x, x + 2.5, 0.6, 2.7, 33.8, {vidrio: G, marco: MK, nx: 3});
    ventana('fondo', x, x + 2.5, 4.1, 5.6, 25, {vidrio: G, marco: MK, nx: 3});
    ventana('fondo', x, x + 2.5, 6.6, 8.1, 24.2, {vidrio: G, marco: MK, nx: 3});
  }
  for (let i = 0; i < 2; i++) {
    const z = 26.2 + i * 3.8;
    ventana('izq', z, z + 2.2, 1, 2.6, 5, {vidrio: G, marco: MK, nx: 2});
    ventana('der', z, z + 2.2, 1, 2.6, 28.4, {vidrio: G, marco: MK, nx: 2});
  }
}
