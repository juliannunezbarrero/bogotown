export const medidas = { ancho: 14.2, fondo: 16.1, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.2, B = 16.0, F = 3.6, G = 3.9;
  const OCRE = 0xb8995f, OCRE2 = 0xa08250, BLANCO = 0xd6d6d1, NEGRO = 0x1f2023, GRIS = 0x8f8d87;
  const VID = 0x2b3238, VID2 = 0x3b454c, ORO = 0xb0914f, LADR = 0xa88a5e, TOLDO = 0x9a8a78;

  // ---------- main volumes ----------
  caja(0, W, 0, 3.8, G, B, 'liso', 0xbdb9ae);
  caja(0, 13.1, 3.8, 9.25, F, B, 'liso', OCRE);
  caja(13.1, W, 3.8, 9.6, F, B, 'ladrillo', LADR);

  // ---------- roof ----------
  caja(0, 13.1, 9.25, 9.36, 3.1, B, 'concreto', 0x6d675e);
  caja(0, 13.1, 9.36, 9.5, 3.0, B, 'metal', 0xb4b4b0);
  techo(0.15, 12.95, 3.3, 15.85, 9.52, 'metal', 0x8b8d8c);
  for (let i = 1; i < 13; i++) caja(i - 0.03, i + 0.03, 9.5, 9.56, 3.3, 15.8, 'metal', 0x9b9d9c);
  caja(13.05, W, 9.6, 9.7, F - 0.05, B, 'concreto', 0x99948a);
  caja(4.4, 5.6, 9.5, 9.85, 5.2, 6.4, 'metal', 0x55565a);
  caja(9.2, 11.2, 9.5, 9.95, 10.5, 12.5, 'concreto', 0x918d85);
  // TV antenna
  caja(6.48, 6.53, 9.5, 12, 4.6, 4.65, 'metal', 0x77797b);
  caja(6.4, 7.5, 11.85, 11.89, 4.6, 4.64, 'metal', 0x77797b);
  for (let i = 0; i < 4; i++) caja(6.7 + i * 0.22, 6.73 + i * 0.22, 11.85, 11.89, 4.4, 4.84, 'metal', 0x77797b);

  // ---------- facade pilasters and fascia ----------
  for (const x of [0, 3.05, 7.95, 12.8]) caja(x, x + 0.3, 3.8, 9.25, F - 0.12, F, 'liso', OCRE2);
  caja(0, 13.1, 8.98, 9.25, F - 0.16, F, 'liso', OCRE2);

  // ---------- third floor ----------
  ventana('frente', 0.35, 3.0, 7.45, 8.93, F, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('frente', 3.4, 7.9, 7.45, 8.93, F, {vidrio: VID, marco: NEGRO, nx: 5});
  ventana('frente', 8.3, 11.35, 7.45, 8.93, F, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('frente', 11.4, 12.75, 7.45, 8.93, F, {vidrio: VID, marco: NEGRO, nx: 2});
  // photo studio sign, left bay
  caja(2.9, 7.0, 6.87, 7.42, F - 0.22, F, 'metal', NEGRO);
  aviso('frente', 2.95, 6.95, 6.9, 7.39, F - 0.24, 'Impresión Fotográfica Profesional', {fondo: 0x17191a, tinta: 0x6fd13a});
  // photo studio sign, right bay
  caja(8.95, 12.75, 6.85, 7.75, F - 0.3, F, 'metal', 0x34383b);
  aviso('frente', 9.0, 12.7, 6.88, 7.72, F - 0.32, "Zambrano's  arte fotográfico", {fondo: 0x383d40, tinta: 0x7ccb52});

  // ---------- second floor, left: white beauty salon front ----------
  caja(0, 7.75, 6.25, 6.84, F - 0.18, F, 'liso', BLANCO);
  aviso('frente', 2.9, 7.1, 6.3, 6.8, F - 0.2, 'Johanna Olarte   Estética & Spa', {fondo: 0xd9d9d5, tinta: 0x45474a});
  caja(0, 7.75, 3.85, 4.32, F - 0.18, F, 'liso', BLANCO);
  aviso('frente', 4.4, 7.4, 3.9, 4.28, F - 0.2, 'Estética & Spa   300 263 2759', {fondo: 0xdededb, tinta: 0x6a6d70});
  ventana('frente', 0.35, 3.0, 4.35, 6.22, F, {vidrio: VID2, marco: BLANCO, nx: 3});
  ventana('frente', 3.4, 4.75, 4.35, 6.22, F, {vidrio: VID2, marco: BLANCO});
  aviso('frente', 3.5, 4.65, 4.45, 5.15, F - 0.09, 'BRASILERO EN 30 MINUTOS', {fondo: 0xd4d8da, tinta: 0x4b5a66});
  ventana('frente', 4.85, 7.7, 4.35, 6.22, F, {vidrio: VID2, marco: BLANCO, nx: 3, grosor: 0.09});

  // ---------- second floor, right: black frame with light bulbs ----------
  caja(8.25, 12.85, 6.5, 6.7, F - 0.25, F, 'metal', NEGRO);
  caja(8.25, 12.85, 4.05, 4.25, F - 0.25, F, 'metal', NEGRO);
  caja(8.25, 8.43, 4.25, 6.5, F - 0.25, F, 'metal', NEGRO);
  caja(12.67, 12.85, 4.25, 6.5, F - 0.25, F, 'metal', NEGRO);
  ventana('frente', 8.43, 12.67, 4.25, 6.5, F, {vidrio: VID, marco: NEGRO, nx: 3});
  aviso('frente', 8.6, 9.75, 4.4, 5.1, F - 0.09, 'Reserva tu cita', {fondo: 0x24282b, tinta: 0xf2f2f2});
  aviso('frente', 10.0, 11.15, 4.4, 6.2, F - 0.09, 'Somos especialistas en CEJAS, PESTAÑAS y uñas', {fondo: 0x2a3035, tinta: 0xf2f2f2});
  const foco = (x, y) => caja(x - 0.035, x + 0.035, y - 0.035, y + 0.035, F - 0.31, F - 0.25, 'liso', 0xffe9b0);
  for (let i = 0; i <= 12; i++) { const x = 8.34 + i * 0.3525; foco(x, 6.6); foco(x, 4.15); }
  for (let j = 1; j < 7; j++) { const y = 4.15 + j * 0.35; foco(8.34, y); foco(12.76, y); }

  // ---------- brick strip at the right ----------
  caja(13.2, 14.1, 7.0, 8.35, F - 0.15, F, 'metal', 0x2a2e30);
  aviso('frente', 13.23, 14.07, 7.05, 8.3, F - 0.17, "Zambrano's fotográfica", {fondo: 0x2f3436, tinta: 0x86cf62});
  caja(13.62, 13.7, 5.1, 5.2, F - 0.16, F, 'metal', 0x4a4d50);
  const cx = 13.66, cy = 5.15, r = 0.48, zc = F - 0.16;
  for (let k = 0; k < 6; k++) {
    const a = k * Math.PI / 3, s = Math.PI / 6;
    const pt = t => [cx + r * Math.cos(t), cy + r * Math.sin(t), zc];
    cuad([cx, cy, zc], pt(a), pt(a + s), pt(a + 2 * s), 'liso', 0x58b3b8);
  }

  // ---------- ground floor, right of the restaurant ----------
  // white doorway of the photo studio
  caja(5.95, 6.25, 0, 3.8, F, G, 'liso', BLANCO);
  caja(7.4, 7.7, 0, 3.8, F, G, 'liso', BLANCO);
  caja(6.25, 7.4, 2.95, 3.8, F, G, 'liso', BLANCO);
  ventana('frente', 6.27, 7.38, 0.08, 2.93, G, {vidrio: 0x1d2124, marco: NEGRO});
  aviso('frente', 6.42, 7.23, 2.05, 2.65, G - 0.09, "Zambrano's", {fondo: 0x1c1f21, tinta: 0xe0e0dc});
  aviso('frente', 6.42, 7.23, 0.4, 1.1, G - 0.09, 'DD', {fondo: 0x1c1f21, tinta: 0xd8d2c0});
  // hat shop
  caja(7.7, 11.3, 2.95, 3.8, F - 0.1, G, 'liso', 0x2c2d33);
  aviso('frente', 7.8, 11.2, 3.02, 3.72, F - 0.12, 'Sombrerería Nova', {fondo: 0x2f3037, tinta: 0xc9c6bd});
  caja(7.7, 11.3, 0, 0.25, F, G, 'liso', BLANCO);
  caja(7.7, 7.82, 0.25, 2.95, F, G, 'metal', NEGRO);
  caja(11.15, 11.3, 0, 2.95, F, G, 'metal', NEGRO);
  ventana('frente', 7.82, 10.1, 0.25, 2.95, G, {vidrio: 0x4a4a45, marco: NEGRO, nx: 2});
  ventana('frente', 10.15, 11.15, 0.25, 2.95, G, {vidrio: 0x34383a, marco: NEGRO});
  // white passage door
  caja(11.3, 11.5, 0, 3.8, F, G, 'liso', BLANCO);
  caja(12.45, 12.65, 0, 3.8, F, G, 'liso', BLANCO);
  caja(11.5, 12.45, 2.7, 3.8, F, G, 'liso', 0x33343a);
  ventana('frente', 11.52, 12.43, 0.05, 2.68, G, {vidrio: 0x23282b, marco: BLANCO});
  // last shop with yellow sign
  caja(12.65, W, 2.75, 3.8, F, G, 'ladrillo', LADR);
  caja(13.95, W, 0, 2.75, F, G, 'ladrillo', 0x5d4033);
  caja(12.65, 13.95, 0, 0.5, F + 0.1, G, 'ladrillo', 0x5d4033);
  ventana('frente', 12.67, 13.93, 0.5, 2.73, G, {vidrio: 0x2d3133, marco: 0x5a2d25, nx: 2});
  caja(12.6, 14.15, 2.85, 3.6, F - 0.15, F, 'metal', 0xd9b91c);
  aviso('frente', 12.63, 14.12, 2.88, 3.57, F - 0.17, 'BETA  TEL.', {fondo: 0xe6c51f, tinta: 0x1c1c1c});

  // ---------- JULIA restaurant: projecting pavilion ----------
  const J0 = 0.15, J1 = 5.8;
  caja(J0, J1, 0, 2.85, 0, G, 'metal', 0x25262a);
  // awning: slope, underside, valance and closed ends
  inclinado(0.02, 5.94, 2.98, -0.55, 3.78, F, 'liso', TOLDO);
  cuad([0.02, 2.84, -0.55], [5.94, 2.84, -0.55], [5.94, 2.84, F], [0.02, 2.84, F], 'liso', 0x5e554b);
  caja(0.02, 5.94, 2.7, 2.98, -0.6, -0.54, 'liso', 0xa99a87);
  for (const x of [0.02, 5.94])
    cuad([x, 2.84, -0.55], [x, 2.98, -0.55], [x, 3.78, F], [x, 2.84, F], 'liso', 0x8b7c6b);
  // front: planted glazing, gold-edged panels, central door
  const tramo = (a, b) => {
    ventana('frente', a, b, 1.0, 2.75, 0, {vidrio: 0x39433f, marco: NEGRO, nx: 3});
    rejilla(a, b, 0.08, 0.95, 3, 1, (x0, x1, y0, y1) => {
      caja(x0, x1, y0, y1, -0.05, 0, 'metal', ORO);
      caja(x0 + 0.035, x1 - 0.035, y0 + 0.035, y1 - 0.035, -0.07, -0.05, 'metal', 0x2b2d2e);
    }, {margenX: 0.04, margenY: 0.02});
    // hedge behind the panels
    const n = 9, w = (b - a - 0.1) / n;
    for (let i = 0; i < n; i++) {
      const h = 1.3 + ((i * 7) % 5) * 0.07;
      caja(a + 0.05 + i * w, a + 0.05 + (i + 0.94) * w, 0.95, h, -0.12, 0, 'liso', i % 2 ? 0x3c4a30 : 0x465638);
    }
  };
  tramo(0.25, 2.42);
  tramo(3.55, 5.7);
  caja(2.45, 2.57, 0, 2.8, -0.1, 0, 'metal', NEGRO);
  caja(3.4, 3.52, 0, 2.8, -0.1, 0, 'metal', NEGRO);
  ventana('frente', 2.57, 3.4, 0.03, 2.75, 0, {vidrio: 0x202428, marco: 0x303136});
  caja(3.24, 3.28, 0.9, 1.6, -0.12, 0, 'metal', ORO);
  // sign above the awning
  caja(1.75, 3.75, 2.86, 3.72, -0.7, -0.45, 'metal', NEGRO);
  caja(1.81, 3.69, 2.92, 3.66, -0.72, -0.7, 'metal', ORO);
  aviso('frente', 1.85, 3.65, 2.96, 3.62, -0.74, 'JULIA', {fondo: 0x17181a, tinta: 0xe6d9b4});
  // glazed sides of the pavilion
  for (let i = 0; i < 3; i++) {
    const z0 = 0.12 + i * 1.14, z1 = z0 + 1.08;
    ventana('izq', z0, z1, 0.75, 2.7, J0, {vidrio: 0x30383a, marco: NEGRO});
    ventana('der', z0, z1, 0.75, 2.7, J1, {vidrio: 0x30383a, marco: NEGRO});
    pano('izq', z0, z1, 0.08, 0.7, J0 - 0.02, 'metal', 0x34363a);
    pano('der', z0, z1, 0.08, 0.7, J1 + 0.02, 'metal', 0x34363a);
  }

  // ---------- party walls: exposed slab lines ----------
  for (const y of [3.7, 6.55]) {
    pano('izq', F + 0.05, B, y, y + 0.25, 0.005, 'concreto', GRIS);
    pano('der', F + 0.05, B, y, y + 0.25, W - 0.005, 'concreto', GRIS);
  }

  // ---------- back facade ----------
  for (const y of [3.7, 6.55]) caja(0, W, y, y + 0.22, B, B + 0.05, 'concreto', GRIS);
  rejilla(0.4, 13.8, 4.6, 6.2, 4, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID2, marco: 0x55585a, nx: 3}), {margenX: 0.45, margenY: 0});
  rejilla(0.4, 13.8, 7.4, 8.8, 4, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID2, marco: 0x55585a, nx: 3}), {margenX: 0.45, margenY: 0});
  ventana('fondo', 1.0, 3.6, 1.2, 2.7, B, {vidrio: VID2, marco: 0x55585a, nx: 3});
  ventana('fondo', 10.2, 12.8, 1.2, 2.7, B, {vidrio: VID2, marco: 0x55585a, nx: 3});
  caja(6.5, 7.6, 0, 2.3, B, B + 0.05, 'metal', 0x4a4d50);
}
