export const medidas = { ancho: 8.5, fondo: 20.5, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x9c2b2c, ROJO_OSC = 0x6f2022, VERDE = 0x68a63a, VERDE_OSC = 0x4f862c;
  const CARTEL = 0x3f4a45, CREMA = 0xf0d9c0, NARANJA = 0xd98352, BLANCO = 0xe4e2dc;
  const NEGRO = 0x222324, GRIS = 0x8b8d8b, ACERO = 0x55595a;
  const ZF = 0.25, XD = 4.35, HF = 3.9, HR = 5.5;

  // ---------- FRONT SHOP (one storey), with a recessed side garage ----------
  caja(0, 3.2, 0, HF, ZF, 4.5, 'liso', ROJO);
  caja(3.2, XD, 0, HF, ZF, 1.2, 'liso', ROJO);
  caja(3.2, XD, 0, HF, 3.9, 4.5, 'liso', ROJO);
  caja(3.2, XD, 2.65, HF, 1.2, 3.9, 'liso', ROJO);
  pano('der', 1.2, 3.9, 0, 2.65, 3.22, 'liso', 0x2b2d2f);
  ventana('der', 1.45, 2.5, 0.9, 2.2, 3.23, {vidrio: 0x4b5658, marco: GRIS, nx: 2});
  caja(3.2, 3.27, 0, 2.15, 2.75, 3.6, 'metal', 0x6b6e6f);
  cuad([3.2, 2.64, 1.2], [XD, 2.64, 1.2], [XD, 2.64, 3.9], [3.2, 2.64, 3.9], 'liso', 0x3a3c3d);
  // rolled-up shutter box and white door posts
  caja(4.1, 4.4, 2.4, 2.68, 1.2, 3.9, 'metal', GRIS);
  caja(4.25, 4.43, 0, 2.95, 1.08, 1.24, 'liso', BLANCO);
  caja(4.25, 4.43, 0, 2.95, 3.86, 4.02, 'liso', BLANCO);

  // Black plinth
  caja(0, 3.05, 0, 0.42, ZF - 0.05, ZF, 'liso', NEGRO);
  caja(3.3, XD, 0, 0.3, ZF - 0.05, ZF, 'liso', NEGRO);
  caja(XD, XD + 0.04, 0, 0.3, ZF, 1.08, 'liso', NEGRO);

  // Shop window: two large panes
  ventana('frente', 0.08, 2.86, 0.48, 2.72, ZF, {vidrio: 0x7f9088, marco: 0xb9bcb6, grosor: 0.07, nx: 2, ny: 1});
  caja(0.08, 2.86, 0.42, 0.48, ZF - 0.09, ZF, 'metal', 0xb9bcb6);

  // Graffiti over the lower half of the glass
  const mancha = (cx, cy, rx, ry, p, color) => {
    const n = 5;
    for (let i = 0; i < n; i++) {
      const t0 = -1 + 2 * i / n, t1 = -1 + 2 * (i + 1) / n;
      const h0 = 0.35 + 0.65 * Math.sqrt(1 - t0 * t0), h1 = 0.35 + 0.65 * Math.sqrt(1 - t1 * t1);
      cuad([cx + rx * t0, cy - ry * h0, p], [cx + rx * t1, cy - ry * h1, p],
           [cx + rx * t1, cy + ry * h1, p], [cx + rx * t0, cy + ry * h0, p], 'liso', color);
    }
  };
  const letras = [[0.47, 1.16, 0.30, 0.56], [0.97, 1.08, 0.31, 0.50], [1.47, 1.18, 0.30, 0.55],
                  [1.97, 1.10, 0.31, 0.52], [2.46, 1.19, 0.29, 0.56]];
  letras.forEach(([x, y, a, b]) => mancha(x, y, a + 0.07, b + 0.07, ZF - 0.064, 0x7fbf8c));
  letras.forEach(([x, y, a, b]) => mancha(x, y, a + 0.02, b + 0.02, ZF - 0.070, 0x1d1f20));
  letras.forEach(([x, y, a, b]) => mancha(x, y, a - 0.05, b - 0.05, ZF - 0.076, 0xd9dcd8));
  letras.forEach(([x, y, a, b], i) => {
    const s = i % 2 ? 1 : -1;
    mancha(x, y + 0.05 * s, 0.10, 0.22, ZF - 0.082, 0x1d1f20);
    cuad([x - 0.2, y - 0.3 * s, ZF - 0.082], [x - 0.15, y - 0.33 * s, ZF - 0.082],
         [x + 0.2, y + 0.33 * s, ZF - 0.082], [x + 0.15, y + 0.36 * s, ZF - 0.082], 'liso', 0x1d1f20);
  });

  // White post and boarded red panel to its right
  caja(3.06, 3.27, 0, 2.8, ZF - 0.1, ZF, 'liso', BLANCO);
  for (let i = 0; i < 9; i++) {
    const y = 0.45 + i * 0.27;
    caja(3.27, XD, y, y + 0.025, ZF - 0.02, ZF, 'liso', ROJO_OSC);
    caja(XD, XD + 0.02, y, y + 0.025, ZF, 1.08, 'liso', ROJO_OSC);
  }
  caja(4.25, XD + 0.03, 0.3, 2.8, ZF - 0.04, ZF + 0.06, 'liso', ROJO_OSC);

  // Red metal header under the fascia
  caja(0, 4.44, 2.8, 2.98, 0.13, ZF, 'metal', ROJO);
  caja(XD, 4.44, 2.8, 2.98, ZF, 4.45, 'metal', ROJO);
  caja(0, 4.46, 2.92, 2.96, 0.1, ZF, 'metal', ROJO_OSC);

  // Main fascia, turning the corner
  caja(0, 4.48, 2.98, 4.0, 0.08, ZF, 'liso', CARTEL);
  caja(XD, 4.48, 2.98, 4.0, ZF, 4.45, 'liso', CARTEL);
  const F = 0.07;
  cuad([0.01, 3.0, F], [0.62, 3.0, F], [0.01, 3.72, F], [0.01, 3.4, F], 'liso', 0xb9aa94);
  cuad([0.66, 3.0, F], [0.98, 3.0, F], [0.3, 3.98, F], [0.01, 3.98, F], 'liso', NARANJA);
  aviso('frente', 1.0, 3.3, 3.49, 3.95, F, 'DETAILING', {fondo: CARTEL, tinta: CREMA});
  aviso('frente', 0.85, 3.4, 3.03, 3.49, F, 'CAR CENTER', {fondo: CARTEL, tinta: CREMA});
  // car artwork at the right end of the sign
  cuad([3.52, 3.3, F], [4.38, 3.05, F], [4.4, 3.6, F], [3.65, 3.85, F], 'liso', 0x66734c);
  cuad([3.7, 3.55, F - 0.01], [4.25, 3.38, F - 0.01], [4.15, 3.65, F - 0.01], [3.8, 3.77, F - 0.01], 'liso', 0x222b28);
  mancha(3.78, 3.3, 0.14, 0.16, F - 0.015, 0x1b1d1d);
  mancha(3.78, 3.3, 0.07, 0.08, F - 0.02, 0xa9ada3);
  cuad([4.15, 3.02, F - 0.01], [4.46, 3.02, F - 0.01], [4.46, 3.45, F - 0.01], [4.36, 3.4, F - 0.01], 'liso', NARANJA);
  // side sign
  const S = 4.49;
  aviso('der', 1.2, 3.55, 3.15, 3.85, S, 'DETAILING', {fondo: CARTEL, tinta: CREMA});
  cuad([S, 3.0, 0.3], [S, 3.0, 0.65], [S, 3.98, 1.05], [S, 3.98, 0.7], 'liso', NARANJA);
  cuad([S, 3.15, 3.65], [S, 3.05, 4.35], [S, 3.65, 4.4], [S, 3.85, 3.8], 'liso', 0x66734c);

  // Front roof
  techo(0, XD, ZF, 4.5, HF + 0.01, 'metal', 0x7d807e);
  for (let i = 0; i < 9; i++) caja(0.25 + i * 0.45, 0.29 + i * 0.45, HF, HF + 0.05, ZF, 4.5, 'metal', 0x8f9290);

  // ---------- REAR WORKSHOP, taller, with green front ----------
  caja(0, 4.95, 0, HR, 4.55, 20.35, 'liso', 0xb8b5ab);
  caja(0, 4.95, HF, HR + 0.1, 4.5, 4.56, 'liso', VERDE);
  for (let i = 0; i < 8; i++) {
    const y = HF + 0.1 + i * 0.2;
    caja(0, 4.95, y, y + 0.03, 4.47, 4.5, 'liso', VERDE_OSC);
  }
  caja(0, 4.97, HR + 0.08, HR + 0.14, 4.46, 4.6, 'metal', VERDE_OSC);
  // small floodlight on the green wall
  caja(2.35, 2.5, 4.65, 4.8, 4.3, 4.5, 'metal', ACERO);

  // Right side: red wall, green upper band, workshop doors and signs
  pano('der', 4.56, 14.5, 0, 4.0, 4.96, 'liso', ROJO_OSC);
  pano('der', 4.56, 14.5, 4.0, HR, 4.96, 'liso', VERDE);
  caja(4.95, 5.0, 0, 0.4, 4.6, 14.4, 'liso', NEGRO);
  rejilla(4.9, 14.2, 0, 2.6, 3, 1, (a0, a1, y0, y1) => {
    pano('der', a0, a1, y0, y1, 5.01, 'metal', 0x4a4d4e);
    for (let k = 1; k < 9; k++) pano('der', a0, a1, k * 0.28, k * 0.28 + 0.03, 5.015, 'metal', 0x303233);
    ventana('der', a0 + 0.35, a1 - 0.35, 1.45, 2.15, 5.01, {vidrio: 0x54646a, marco: GRIS, saliente: 0.03, nx: 3});
  }, {margenX: 0.2, margenY: 0});
  for (let i = 0; i < 4; i++) {
    const z = 4.6 + i * 3.22;
    caja(4.95, 5.03, 0, 2.75, z, z + 0.18, 'liso', BLANCO);
  }
  caja(4.95, 5.03, 2.75, 3.95, 4.7, 14.3, 'liso', CARTEL);
  aviso('der', 5.0, 8.4, 2.85, 3.85, 5.04, 'AUTOLAVADO PREMIUM', {fondo: CARTEL, tinta: CREMA});
  aviso('der', 9.2, 13.9, 2.85, 3.85, 5.04, 'SERVITECA', {fondo: CARTEL, tinta: 0xf0eee8});

  // Rear roof: metal sheet, ribs, skylights, edges
  techo(0, 4.95, 4.56, 20.35, HR + 0.01, 'metal', 0x858885);
  for (let i = 0; i < 16; i++) caja(0.1, 4.8, HR, HR + 0.05, 5.1 + i * 0.96, 5.15 + i * 0.96, 'metal', 0x969996);
  for (let i = 0; i < 3; i++) caja(1.6, 3.0, HR, HR + 0.08, 7.2 + i * 4.2, 8.6 + i * 4.2, 'vidrio', 0x9fb0b2);
  caja(0, 0.12, HR, HR + 0.14, 4.56, 20.35, 'concreto', 0xaaa79d);
  caja(4.83, 4.95, HR, HR + 0.14, 4.56, 20.35, 'concreto', 0xaaa79d);
  caja(0, 4.95, HR, HR + 0.14, 20.23, 20.35, 'concreto', 0xaaa79d);

  // Rooftop billboard, perpendicular to the main street
  caja(4.8, 4.88, 5.85, 7.1, 4.9, 9.7, 'metal', 0x2b2f30);
  aviso('der', 4.98, 9.62, 6.0, 7.02, 4.89, 'TALLER AUTOMOTRIZ', {fondo: 0x2b2f30, tinta: 0xf0eee8});
  for (let i = 0; i < 4; i++) {
    const z = 5.0 + i * 1.5;
    caja(4.72, 4.8, HR, 7.05, z, z + 0.08, 'metal', ACERO);
    cuad([3.2, HR, z], [3.28, HR, z], [4.78, 6.95, z], [4.72, 7.0, z], 'metal', ACERO);
    cuad([3.95, 6.2, z], [3.95, 6.26, z], [4.76, 6.26, z], [4.76, 6.2, z], 'metal', ACERO);
  }

  // ---------- BACK WING (L-shaped part of the lot) ----------
  const HW = 4.4;
  caja(4.95, 8.45, 0, HW, 14.55, 20.35, 'liso', 0xb8b5ab);
  pano('frente', 5.0, 8.45, 0, HW, 14.54, 'liso', ROJO_OSC);
  caja(5.0, 8.45, 2.9, 4.3, 14.45, 14.55, 'liso', CARTEL);
  aviso('frente', 5.15, 8.3, 3.62, 4.2, 14.44, 'SERVITECA', {fondo: CARTEL, tinta: 0xf0eee8});
  aviso('frente', 5.15, 8.3, 3.0, 3.58, 14.44, 'AUTOLAVADO', {fondo: CARTEL, tinta: CREMA});
  pano('frente', 5.3, 7.0, 0, 2.6, 14.53, 'metal', 0x4a4d4e);
  for (let k = 1; k < 9; k++) pano('frente', 5.3, 7.0, k * 0.28, k * 0.28 + 0.03, 14.52, 'metal', 0x303233);
  ventana('frente', 7.25, 8.2, 0.9, 2.4, 14.54, {vidrio: 0x54646a, marco: GRIS, nx: 2});
  techo(4.95, 8.45, 14.55, 20.35, HW + 0.01, 'metal', 0x7d807e);
  for (let i = 0; i < 6; i++) caja(4.95, 8.35, HW, HW + 0.05, 15.1 + i * 0.9, 15.15 + i * 0.9, 'metal', 0x969996);
  caja(8.33, 8.45, HW, HW + 0.12, 14.55, 20.35, 'concreto', 0xaaa79d);
  caja(4.95, 8.45, HW, HW + 0.12, 20.23, 20.35, 'concreto', 0xaaa79d);

  // Back elevation: simple high windows and a service door
  rejilla(0.4, 8.2, 2.5, 3.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 20.35, {vidrio: 0x64757a, marco: GRIS, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  caja(5.6, 6.6, 0, 2.15, 20.35, 20.39, 'metal', ACERO);
}
