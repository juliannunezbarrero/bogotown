export const medidas = { ancho: 13.0, fondo: 24.9, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x34373c, JUNTA = 0x222428, MARCO = 0x25282c, GRIS = 0xb4b6b5;
  const VID = 0x55636a, VID2 = 0x46535a, BLANCO = 0xf0f1f2, MURO = 0xb9b5aa, CUB = 0x8b9093;
  const W = 12.85, G = 0.25, D = 6.2, H = 9.3, F0 = 5.8, HR = 8.7;

  // ---------- front showroom: glazed body with recessed entrance ----------
  caja(0, 5.1, 0, 3.0, G, D, 'liso', MARCO);
  caja(8.4, W, 0, 3.0, G, D, 'liso', MARCO);
  caja(5.1, 8.4, 0, 3.0, 1.5, D, 'liso', MARCO);
  caja(0, W, 3.0, F0, G, D, 'liso', MARCO);

  // ---------- dark panelled fascia and parapet ----------
  caja(0, 12.96, F0, HR, 0, D, 'liso', NEGRO);
  caja(0, 12.96, HR, H, 0, 0.2, 'liso', NEGRO);
  caja(0, 12.96, HR, H, D - 0.2, D, 'liso', NEGRO);
  caja(0, 0.2, HR, H, 0.2, D - 0.2, 'liso', NEGRO);
  caja(12.76, 12.96, HR, H, 0.2, D - 0.2, 'liso', NEGRO);
  techo(0.2, 12.76, 0.2, D - 0.2, HR + 0.02, 'concreto', 0x85878a);

  // panel joints
  for (let i = 1; i < 11; i++) {
    const x = i * 12.96 / 11;
    pano('frente', x - 0.015, x + 0.015, F0, H, -0.01, 'liso', JUNTA);
  }
  for (let i = 1; i < 5; i++) {
    const z = i * D / 5;
    pano('der', z - 0.015, z + 0.015, F0, H, 12.97, 'liso', JUNTA);
  }
  // metal edges of the fascia
  caja(0, 12.96, F0, F0 + 0.07, -0.03, 0, 'metal', 0x4a4e53);
  caja(0, 12.96, H - 0.07, H, -0.03, 0, 'metal', 0x4a4e53);

  // ---------- piers and columns ----------
  caja(0, 0.32, 0, F0, 0.02, G, 'concreto', GRIS);
  caja(4.62, 4.84, 0, F0, 0.1, G, 'metal', 0x3a3e43);
  caja(8.62, 8.84, 0, F0, 0.1, G, 'metal', 0x3a3e43);
  caja(12.67, W, 0, F0, 0.1, G, 'metal', 0x3a3e43);

  // mid-height slab band
  caja(0.32, 12.67, 3.42, 3.68, 0.13, G, 'metal', 0x4b5055);

  // ---------- front glazing: three bays, two panes each ----------
  const bahias = [[0.32, 4.62], [4.84, 8.62], [8.84, 12.67]];
  for (let b = 0; b < 3; b++) {
    const a = bahias[b][0], c = bahias[b][1], m = (a + c) / 2;
    ventana('frente', a, m, 3.68, F0, G, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', m, c, 3.68, F0, G, {vidrio: VID, marco: MARCO, grosor: 0.05});
    if (b !== 1) {
      ventana('frente', a, m, 0.12, 3.42, G, {vidrio: VID2, marco: MARCO, grosor: 0.05});
      ventana('frente', m, c, 0.12, 3.42, G, {vidrio: VID2, marco: MARCO, grosor: 0.05});
      caja(a, c, 0, 0.12, 0.15, G, 'concreto', 0x77797a);
    }
  }
  // lettering on the upper left glass
  aviso('frente', 0.75, 4.1, 4.3, 4.8, 0.17, 'AUTOMOTRIZ', {fondo: 0x465258, tinta: 0x9aa3a8});

  // ---------- entrance: light portal and recessed glass doors ----------
  caja(4.95, 5.15, 0, 3.0, 0.08, 1.5, 'liso', 0xc9cac7);
  caja(8.35, 8.55, 0, 3.0, 0.08, 1.5, 'liso', 0xc9cac7);
  caja(4.95, 8.55, 2.88, 3.14, 0.08, 1.5, 'liso', 0xc9cac7);
  ventana('frente', 4.95, 8.55, 3.14, 3.42, G, {vidrio: VID, marco: MARCO, grosor: 0.04, nx: 4});
  ventana('frente', 5.15, 6.2, 0.05, 2.88, 1.5, {vidrio: VID2, marco: MARCO, grosor: 0.05});
  ventana('frente', 6.2, 7.3, 0.05, 2.88, 1.5, {vidrio: VID2, marco: 0x5a5f64, grosor: 0.07, nx: 2});
  ventana('frente', 7.3, 8.35, 0.05, 2.88, 1.5, {vidrio: VID2, marco: MARCO, grosor: 0.05});
  caja(6.68, 6.71, 0.9, 1.7, 1.4, 1.5, 'metal', 0xc8cbcd);
  caja(6.79, 6.82, 0.9, 1.7, 1.4, 1.5, 'metal', 0xc8cbcd);
  caja(5.15, 8.35, 0, 0.05, 0.1, 1.5, 'concreto', 0x9b9a95);

  // ---------- right side glazing ----------
  rejilla(0.3, D - 0.1, 0, 1, 3, 1, (a, c) => {
    ventana('der', a, c, 3.68, F0, W, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05});
    ventana('der', a, c, 0.12, 3.42, W, {vidrio: VID2, marco: MARCO, grosor: 0.05, saliente: 0.05});
  }, {margenX: 0, margenY: 0});
  caja(W, 12.93, 3.42, 3.68, G, D, 'metal', 0x4b5055);

  // ---------- AG logo, made of slanted strokes ----------
  const logo = (cara, u0, y0, w, h) => {
    const P = (u, v) => {
      const s = u0 + u * w, y = y0 + v * h;
      return cara === 'frente' ? [s, y, -0.035] : [12.985, y, s];
    };
    const q = (a, b, c, d) => cuad(P(a[0], a[1]), P(b[0], b[1]), P(c[0], c[1]), P(d[0], d[1]), 'liso', BLANCO);
    // A
    q([0, 0], [0.12, 0], [0.33, 0.8], [0.22, 1]);
    q([0.22, 1], [0.27, 0.8], [0.5, 0.8], [0.5, 1]);
    q([0.38, 0], [0.5, 0], [0.5, 0.8], [0.38, 0.8]);
    q([0.17, 0.22], [0.38, 0.22], [0.38, 0.4], [0.22, 0.4]);
    // G
    q([0.55, 0], [0.66, 0], [0.66, 1], [0.55, 1]);
    q([0.66, 0.8], [1, 0.8], [0.97, 1], [0.66, 1]);
    q([0.66, 0], [0.97, 0], [0.97, 0.2], [0.66, 0.2]);
    q([0.86, 0.2], [0.97, 0.2], [0.97, 0.58], [0.86, 0.58]);
    q([0.74, 0.4], [0.86, 0.4], [0.86, 0.58], [0.74, 0.58]);
  };
  logo('frente', 1.1, 7.15, 2.1, 0.95);
  aviso('frente', 1.7, 3.2, 6.88, 7.07, -0.03, 'Automotor Group', {fondo: NEGRO, tinta: BLANCO});
  aviso('frente', 9.5, 12.2, 5.98, 6.68, -0.035, 'Usados', {fondo: NEGRO, tinta: BLANCO});
  logo('der', 1.6, 7.3, 2.3, 1.0);
  aviso('der', 2.2, 3.9, 7.02, 7.22, 12.98, 'Automotor Group', {fondo: NEGRO, tinta: BLANCO});
  aviso('der', 0.9, 4.7, 6.02, 6.88, 12.98, 'Usados', {fondo: NEGRO, tinta: BLANCO});

  // ---------- rear workshop: lower volume with a shallow gable roof ----------
  const ZB = 24.7, E = 5.5, R = 6.9, M = W / 2;
  caja(0, W, 0, E, D, ZB, 'concreto', MURO);
  cuad([0, E, D], [M, R, D], [M, R, ZB], [0, E, ZB], 'metal', CUB);
  cuad([M, R, D], [W, E, D], [W, E, ZB], [M, R, ZB], 'metal', CUB);
  cuad([M, E, ZB], [W, E, ZB], [M, R, ZB], [0, E, ZB], 'concreto', MURO);
  caja(M - 0.15, M + 0.15, R - 0.08, R + 0.05, D, ZB, 'metal', 0x767b7e);
  // side eaves
  caja(W, 12.97, E - 0.15, E + 0.03, D, ZB, 'metal', 0x6d7275);
  // structural pilasters on the side wall
  for (let i = 0; i <= 4; i++) {
    const z = D + 0.05 + i * (ZB - D - 0.4) / 4;
    caja(W, 12.95, 0, E - 0.15, z, z + 0.3, 'concreto', 0xa5a197);
  }

  // back wall: service gate and high windows
  pano('fondo', 4.4, 8.4, 0, 3.6, ZB + 0.03, 'metal', 0x6b7074);
  for (let i = 1; i < 9; i++) {
    pano('fondo', 4.4, 8.4, i * 0.4 - 0.015, i * 0.4 + 0.015, ZB + 0.04, 'metal', 0x4c5054);
  }
  ventana('fondo', 0.8, 3.6, 3.4, 4.6, ZB, {vidrio: VID2, marco: MARCO, nx: 3});
  ventana('fondo', 9.2, 12.0, 3.4, 4.6, ZB, {vidrio: VID2, marco: MARCO, nx: 3});

  // rooftop equipment behind the parapet
  caja(3.0, 4.2, HR, 9.2, 3.4, 4.4, 'metal', 0xa9adaf);
  caja(8.6, 9.8, HR, 9.2, 3.4, 4.4, 'metal', 0xa9adaf);
}
