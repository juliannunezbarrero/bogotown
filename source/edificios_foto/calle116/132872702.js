export const medidas = { ancho: 10, fondo: 18.6, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2c30, BLANCO = 0xd2d2ce, JUNTA = 0xaeafab, LADRILLO = 0x8a5140;
  const VIDRIO = 0x34424a, MARCO = 0xa4a9aa, OSCURO = 0x3b3e42, GRIS = 0x8d8f8e;
  const R = 1.2;       // recess of the glazing under the fascia
  const X0 = 0.6;      // left end of the glazed showroom
  const XD = 9.96;     // outer face of the right wall
  const TOP = 7.0, FB = 5.55, TEJA = 6.35;

  // ---- main volumes ----
  caja(X0, 9.7, 0, TEJA, R, 5.2, 'liso', BLANCO);
  caja(0.04, 9.7, 0, TEJA, 5.2, 18.5, 'liso', BLANCO);
  // right wall, reaching the front corner at full height
  caja(9.7, XD, 0, TOP, 0, 18.5, 'liso', BLANCO);
  // dark fascia projecting over the glazing
  caja(0, 9.7, FB, TOP, 0, R + 0.1, 'liso', NEGRO);
  pano('frente', 9.7, XD, FB, TOP, -0.01, 'liso', NEGRO);
  pano('frente', 9.7, XD, 0, FB, -0.01, 'liso', OSCURO);
  // fascia return over the left side
  caja(0, X0 + 0.1, FB, TOP, R + 0.1, 5.2, 'liso', NEGRO);
  // metal edge trims
  caja(0, 9.7, FB - 0.06, FB, 0, 0.08, 'metal', 0x55585c);
  // entrance slab
  caja(0.1, 9.7, 0, 0.1, 0.1, R + 0.05, 'concreto', 0xa3a19b);

  // ---- parapets and roof ----
  caja(0.04, 0.24, TEJA, 6.8, 5.2, 18.5, 'liso', BLANCO);
  caja(0.24, 9.7, TEJA, 6.8, 18.3, 18.5, 'liso', BLANCO);
  techo(0.24, 9.7, R + 0.1, 18.3, TEJA + 0.02, 'metal', GRIS);
  for (let i = 0; i < 12; i++) {
    const x = 0.95 + i * 0.75;
    caja(x, x + 0.06, TEJA, TEJA + 0.08, 1.4, 18.3, 'metal', 0x9a9c9a);
  }
  // skylights
  for (let i = 0; i < 3; i++) {
    const z = 6 + i * 4;
    caja(3.4, 6.4, TEJA, TEJA + 0.25, z, z + 1.2, 'metal', GRIS);
    techo(3.5, 6.3, z + 0.1, z + 1.1, TEJA + 0.27, 'vidrio', 0x7f929a);
  }

  // ---- sign ----
  aviso('frente', 0.45, 3.95, 5.92, 6.68, -0.03, 'CAMPEROS', {fondo: NEGRO, tinta: 0xf2f2f0});
  aviso('frente', 4.0, 4.55, 5.92, 6.68, -0.03, '&', {fondo: NEGRO, tinta: 0xc8232c});
  aviso('frente', 4.6, 8.5, 5.92, 6.68, -0.03, 'CAMIONETAS', {fondo: NEGRO, tinta: 0xf2f2f0});

  // ---- glazed front ----
  const n = 8, w = (9.7 - X0) / n;
  pano('frente', X0, 9.7, 0.1, FB, R - 0.01, 'liso', OSCURO);
  for (let i = 0; i < n; i++) {
    const a = X0 + i * w, b = a + w;
    // tall upper panes
    ventana('frente', a + 0.02, b - 0.02, 3.1, 5.5, R - 0.02,
      {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.06});
    // ground floor: glass double door in the middle, shopfront elsewhere
    if (i === 4 || i === 5) {
      ventana('frente', a + 0.02, b - 0.02, 0.1, 2.4, R - 0.02,
        {vidrio: VIDRIO, marco: 0xd9dbda, grosor: 0.08, saliente: 0.08});
      ventana('frente', a + 0.02, b - 0.02, 2.42, 2.86, R - 0.02,
        {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.06});
      const h = i === 4 ? b - 0.2 : a + 0.16;
      caja(h, h + 0.04, 0.85, 1.55, R - 0.15, R, 'metal', 0xc9cccd);
    } else {
      ventana('frente', a + 0.02, b - 0.02, 0.2, 2.86, R - 0.02,
        {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.06});
    }
  }
  // transom beam between both rows
  caja(X0, 9.7, 2.88, 3.08, R - 0.14, R, 'metal', 0x8b9092);
  // structural posts
  caja(X0 - 0.06, X0 + 0.08, 0, FB, R - 0.12, R + 0.06, 'metal', OSCURO);
  caja(9.58, 9.7, 0, FB, R - 0.12, R, 'metal', OSCURO);

  // ---- left side: glazing returns round the corner ----
  for (let i = 0; i < 3; i++) {
    const a = R + 0.08 + i * 1.28, b = a + 1.24;
    ventana('izq', a, b, 0.2, 2.86, X0 - 0.01, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05});
    ventana('izq', a, b, 3.1, 5.5, X0 - 0.01, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05});
  }
  caja(X0 - 0.08, X0, 2.88, 3.08, R, 5.2, 'metal', 0x8b9092);
  // party wall joints on the left
  for (let i = 1; i < 4; i++) {
    pano('izq', 5.2 + i * 3.3, 5.24 + i * 3.3, 0, 6.8, 0.03, 'liso', JUNTA);
  }

  // ---- right side: blank white wall over a brick base ----
  caja(XD - 0.02, 9.985, 0, 2.5, 0.05, 18.5, 'ladrillo', LADRILLO);
  pano('der', 0, 18.5, 3.95, 3.98, XD + 0.01, 'liso', JUNTA);
  pano('der', 0, 18.5, 5.45, 5.48, XD + 0.01, 'liso', JUNTA);
  for (let i = 1; i < 5; i++) {
    pano('der', i * 3.7, i * 3.7 + 0.03, 2.5, TOP, XD + 0.01, 'liso', JUNTA);
  }
  // wall coping
  caja(9.68, 9.98, TOP - 0.06, TOP, 0.02, 18.52, 'concreto', 0xa5a5a1);

  // ---- back ----
  rejilla(0.8, 9.2, 3.5, 5.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18.51,
      {vidrio: VIDRIO, marco: MARCO, saliente: 0.05, nx: 2});
  }, {margenX: 0.25, margenY: 0.2});
  pano('fondo', 1.2, 4.2, 0, 2.8, 18.52, 'metal', 0x777b7d);
  for (let i = 1; i < 7; i++) {
    pano('fondo', 1.2, 4.2, i * 0.4, i * 0.4 + 0.03, 18.53, 'metal', 0x5c6062);
  }
  pano('fondo', 6.4, 7.4, 0, 2.2, 18.52, 'metal', 0x55595c);
}
