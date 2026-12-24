export const medidas = { ancho: 10, fondo: 29.1, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d9d6, NEGRO = 0x1f2023, NEGRO2 = 0x2b2c30, GRIS = 0x8d8b86;
  const AMARILLO = 0xc79a3a, VIDRIO = 0x4a5258, TEJA = 0x6b5148, VERDE = 0x7cc04a;
  const ZU = 0.8;   // upper floor plane
  const ZD = 0.35;  // recessed ground floor doors
  const ZB = 18;    // end of the two-storey volume

  // ---------- Massing ----------
  caja(0, 10, 0, 2.95, ZD, ZB, 'liso', BLANCO);
  caja(0, 10, 2.95, 5.3, ZU, ZB, 'liso', BLANCO);
  caja(0, 10, 0, 2.9, ZB, 25.5, 'concreto', 0xa8a49b);
  // back patio walls
  caja(0, 0.2, 0, 2.4, 25.5, 29.1, 'ladrillo', 0x9a6b52);
  caja(9.8, 10, 0, 2.4, 25.5, 29.1, 'ladrillo', 0x9a6b52);
  caja(0.2, 9.8, 0, 2.4, 28.9, 29.1, 'ladrillo', 0x9a6b52);
  techo(0.2, 9.8, 25.5, 28.9, 0.05, 'concreto', 0x8f8c85);

  // ---------- Ground floor, left: two black garage doors ----------
  caja(0, 0.18, 0, 2.6, 0, ZD, 'liso', BLANCO);
  caja(2.3, 2.7, 0, 2.6, 0, ZD, 'liso', BLANCO);
  caja(5.65, 5.95, 0, 2.6, 0, ZD, 'liso', BLANCO);
  caja(2.28, 2.72, 0, 0.7, -0.02, ZD, 'liso', NEGRO2);
  caja(5.63, 5.97, 0, 0.7, -0.02, ZD, 'liso', NEGRO2);

  const garaje = (a0, a1, hojas) => {
    pano('frente', a0, a1, 0, 2.6, ZD - 0.02, 'metal', NEGRO);
    rejilla(a0, a1, 0.05, 2.0, hojas, 5, (x0, x1, y0, y1) => {
      caja(x0 + 0.04, x1 - 0.04, y0 + 0.03, y1 - 0.03, ZD - 0.06, ZD - 0.01, 'metal', NEGRO2);
    });
    rejilla(a0, a1, 2.03, 2.55, hojas, 1, (x0, x1, y0, y1) => {
      ventana('frente', x0 + 0.04, x1 - 0.04, y0, y1, ZD - 0.02,
        {vidrio: 0x30363b, marco: NEGRO, grosor: 0.05, saliente: 0.05, nx: 2});
    });
  };
  garaje(0.18, 2.3, 2);
  garaje(2.7, 5.65, 3);

  // canopy slab above the garages and black skirt up to the upper floor
  caja(0, 5.95, 2.6, 2.95, -0.25, ZU, 'liso', 0xb9b8b4);
  caja(0, 5.95, 2.6, 2.68, -0.28, -0.24, 'liso', NEGRO2);
  inclinado(0, 5.95, 2.95, -0.2, 3.35, ZU - 0.03, 'liso', NEGRO2);
  caja(0, 5.95, 2.95, 3.7, ZU - 0.05, ZU, 'liso', NEGRO);

  // ---------- Ground floor, right: hardware store ----------
  caja(5.95, 6.25, 0, 2.7, 0, ZD, 'liso', AMARILLO);
  caja(9.7, 10, 0, 2.7, 0, ZD, 'liso', AMARILLO);
  caja(6.25, 9.7, 2.42, 2.7, 0, ZD, 'liso', AMARILLO);
  caja(5.95, 6.25, 0, 0.45, -0.02, ZD, 'liso', GRIS);
  caja(9.7, 10, 0, 0.45, -0.02, ZD, 'liso', GRIS);
  pano('frente', 6.25, 9.7, 0, 2.42, ZD - 0.02, 'metal', 0x77756f);
  // left leaf with posters
  caja(6.28, 7.2, 0.05, 2.4, ZD - 0.07, ZD - 0.01, 'metal', 0xb4b3ad);
  pano('frente', 6.42, 6.72, 0.9, 2.1, ZD - 0.09, 'liso', 0x77797a);
  pano('frente', 6.8, 7.1, 1.15, 2.1, ZD - 0.09, 'liso', 0xdededa);
  pano('frente', 6.8, 7.1, 0.35, 1.0, ZD - 0.09, 'liso', 0x85878a);
  // corrugated central sheet
  for (let i = 0; i < 10; i++) {
    const x = 7.24 + i * 0.138;
    caja(x, x + 0.09, 0.05, 2.4, ZD - 0.07, ZD - 0.01, 'metal', i % 2 ? 0xa9adae : 0xbabebf);
  }
  // barred right leaf
  for (let i = 0; i < 7; i++) {
    const x = 8.66 + i * 0.15;
    caja(x, x + 0.08, 0.05, 2.4, ZD - 0.08, ZD - 0.01, 'metal', 0xc9c0a6);
  }
  caja(8.64, 9.68, 1.15, 1.25, ZD - 0.09, ZD - 0.01, 'metal', 0xc9c0a6);
  caja(8.64, 9.68, 0.05, 0.2, ZD - 0.09, ZD - 0.01, 'metal', 0xc9c0a6);

  // shop sign box
  caja(5.95, 10, 2.7, 3.65, -0.15, ZU, 'liso', 0x17201b);
  aviso('frente', 6.75, 8.75, 3.2, 3.58, -0.17, 'FERRETERIA DEL SPG', {fondo: 0x17201b, tinta: 0xa6e06a});
  aviso('frente', 6.75, 8.75, 2.98, 3.16, -0.17, 'HERRAMIENTAS Y MATERIALES', {fondo: 0x2f6b35, tinta: 0xe8efe2});
  aviso('frente', 6.1, 8.75, 2.75, 2.93, -0.17, 'ELECTRICOS - PLOMERIA - PINTURAS', {fondo: 0x17201b, tinta: 0xd8d8d0});
  // green diamond logo
  const rombo = (cx, cy, r, z, c) =>
    cuad([cx - r, cy, z], [cx, cy - r, z], [cx + r, cy, z], [cx, cy + r, z], 'liso', c);
  rombo(6.3, 3.28, 0.25, -0.17, VERDE);
  rombo(6.3, 3.28, 0.14, -0.18, 0x17201b);
  rombo(6.48, 3.28, 0.17, -0.185, VERDE);
  rombo(6.48, 3.28, 0.08, -0.19, 0x17201b);
  // small emblem and text lines on the right of the sign
  pano('frente', 8.92, 9.14, 3.22, 3.52, -0.17, 'liso', 0xd2a83c);
  for (let i = 0; i < 4; i++)
    pano('frente', 9.27, 9.85 - (i % 2) * 0.12, 3.46 - i * 0.14, 3.51 - i * 0.14, -0.17, 'liso', 0xb9c2b5);
  pano('frente', 8.9, 9.85, 2.8, 2.9, -0.17, 'liso', 0x9aa596);

  // ---------- Upper floor ----------
  const vanos = [[0.6, 3.0], [3.8, 5.7], [6.9, 9.4]];
  for (const [a, b] of vanos) {
    ventana('frente', a, b, 3.95, 5.22, ZU,
      {vidrio: VIDRIO, marco: NEGRO, grosor: 0.09, saliente: 0.07, nx: 3});
    caja(a - 0.05, b + 0.05, 3.87, 3.95, ZU - 0.12, ZU, 'liso', NEGRO2);
  }
  // dark downpipes
  caja(3.28, 3.36, 3.7, 5.3, ZU - 0.07, ZU, 'metal', NEGRO2);
  caja(9.78, 9.88, 3.65, 5.3, ZU - 0.07, ZU, 'metal', NEGRO2);
  // dark fascia with weathered tile edge
  caja(0, 10, 5.25, 5.62, ZU - 0.25, ZU + 0.2, 'liso', NEGRO2);
  caja(0, 10, 5.62, 5.7, ZU - 0.3, ZU + 0.25, 'liso', TEJA);

  // ---------- Roof ----------
  caja(0, 0.18, 5.3, 5.85, ZU + 0.2, ZB, 'concreto', 0x9b978f);
  caja(9.82, 10, 5.3, 5.85, ZU + 0.2, ZB, 'concreto', 0x9b978f);
  caja(0.18, 9.82, 5.3, 5.5, ZB - 0.18, ZB, 'concreto', 0x9b978f);
  inclinado(0.18, 9.82, 5.45, ZU + 0.2, 5.82, 9.4, 'liso', 0x7d6a60);
  inclinado(0.18, 9.82, 5.45, ZB - 0.1, 5.82, 9.4, 'liso', 0x7d6a60);
  caja(0.18, 9.82, 5.76, 5.86, 9.3, 9.5, 'liso', TEJA);
  // skylights lying on the front slope
  for (const x of [2.4, 6.2])
    inclinado(x, x + 0.9, 5.53, 2.5, 5.75, 7.5, 'vidrio', 0x9fb0b5);

  // blackened chimney
  caja(8.75, 9.35, 5.3, 6.55, 2.0, 2.6, 'concreto', 0x3a3836);
  caja(8.67, 9.43, 6.55, 6.67, 1.92, 2.68, 'concreto', 0x2a2928);
  caja(8.87, 9.23, 6.67, 6.95, 2.12, 2.48, 'metal', 0x232324);
  // low masonry block beside it, with TV antenna
  caja(8.0, 8.75, 5.3, 5.98, 2.0, 2.7, 'ladrillo', 0x7e6253);
  caja(8.36, 8.4, 5.98, 7.1, 2.3, 2.34, 'metal', 0x6a6a6a);
  caja(8.08, 8.68, 6.9, 6.93, 2.3, 2.34, 'metal', 0x6a6a6a);
  caja(8.18, 8.58, 6.7, 6.73, 2.3, 2.34, 'metal', 0x6a6a6a);

  // rear single-storey roof
  techo(0, 10, ZB, 25.5, 2.92, 'concreto', 0x86827a);
  caja(0, 0.15, 2.9, 3.2, ZB, 25.5, 'concreto', 0x9b978f);
  caja(9.85, 10, 2.9, 3.2, ZB, 25.5, 'concreto', 0x9b978f);
  caja(0.15, 9.85, 2.9, 3.2, 25.35, 25.5, 'concreto', 0x9b978f);

  // ---------- Back facades ----------
  for (const [a, b] of [[1.0, 2.8], [4.1, 5.9], [7.2, 9.0]])
    ventana('fondo', a, b, 3.8, 4.95, ZB, {vidrio: VIDRIO, marco: 0x55565a, nx: 2});
  ventana('fondo', 1.0, 3.2, 1.0, 2.2, 25.5, {vidrio: VIDRIO, marco: 0x55565a, nx: 3});
  ventana('fondo', 6.6, 8.8, 1.0, 2.2, 25.5, {vidrio: VIDRIO, marco: 0x55565a, nx: 3});
  caja(4.5, 5.4, 0, 2.15, 25.5, 25.56, 'metal', 0x4a4b4e);

  // ---------- Party walls: weathered plaster strips ----------
  pano('izq', ZU + 0.1, ZB, 2.95, 5.25, -0 + 0, 'concreto', 0xa39e94);
  pano('der', ZU + 0.1, ZB, 2.95, 5.25, 10, 'concreto', 0xa39e94);
}
