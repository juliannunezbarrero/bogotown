export const medidas = { ancho: 14.7, fondo: 10.4, alto: 10 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc8202b, ROJO2 = 0xa81a24, BLANCO = 0xe6e6e3, GRIS = 0x9b9c9a;
  const OSCURO = 0x3d3f42, METAL = 0xb9bcbe, VID = 0x33424a, MARCO = 0xd5d7d8, AMAR = 0xf5b81f;
  const H0 = 3.2, H1 = 4.1;

  // ---- massing: front wing and rear shop strip ----
  caja(0, 3.5, 0, 0.12, 0, 2.8, 'concreto', 0xa9a7a1);
  caja(0, 2.5, 0, H1, 2.8, 8.3, 'liso', BLANCO);
  caja(0, 14.7, 0, H1, 8.3, 10.4, 'liso', 0x77797b);
  // taller concrete party walls
  caja(0, 0.25, 0, 5.2, 2.8, 10.4, 'concreto', GRIS);
  caja(0.25, 14.7, H1, 5.2, 10.15, 10.4, 'concreto', GRIS);
  caja(0, 0.3, 5.2, 5.28, 2.8, 10.4, 'concreto', 0x7c7d7c);
  caja(0.3, 14.7, 5.2, 5.28, 10.1, 10.4, 'concreto', 0x7c7d7c);

  // ---- red canopy, with the chamfered corner of the lot ----
  caja(6.05, 14.7, H0, H1, 7.35, 8.3, 'liso', ROJO);
  cuad([3.5, H0, 4.85], [6.05, H0, 7.35], [6.05, H1, 7.35], [3.5, H1, 4.85], 'liso', ROJO);
  cuad([2.5, H0, 4.85], [3.5, H0, 4.85], [3.5, H1, 4.85], [2.5, H1, 4.85], 'liso', ROJO);
  // canopy roof and soffit
  cuad([2.5, H1, 4.85], [3.5, H1, 4.85], [6.05, H1, 7.35], [2.5, H1, 7.35], 'liso', ROJO2);
  techo(2.5, 6.05, 7.35, 8.3, H1, 'liso', ROJO2);
  cuad([2.5, H0, 4.85], [3.5, H0, 4.85], [6.05, H0, 7.35], [2.5, H0, 7.35], 'liso', 0xd2d2cf);
  cuad([2.5, H0, 7.35], [14.7, H0, 7.35], [14.7, H0, 8.3], [2.5, H0, 8.3], 'liso', 0xd2d2cf);
  // roof finish and rooftop equipment
  techo(0.25, 2.5, 2.8, 8.3, H1 + 0.02, 'concreto', 0x8b8c8a);
  techo(0.25, 14.7, 8.3, 10.15, H1 + 0.02, 'concreto', 0x8b8c8a);
  caja(8.2, 9.4, H1, 4.9, 8.8, 9.7, 'metal', 0xa7aaab);
  caja(11.4, 12.3, H1, 4.75, 8.9, 9.6, 'metal', 0xa7aaab);
  // canopy posts
  for (const x of [6.15, 9.0, 11.8, 14.5]) {
    caja(x, x + 0.14, 0, H0, 7.4, 7.54, 'metal', METAL);
  }
  caja(3.32, 3.46, 0, H0, 4.88, 5.02, 'metal', METAL);

  // ---- wing: front and courtyard side ----
  pano('frente', 0.25, 2.5, H0, H1, 2.78, 'liso', ROJO);
  pano('der', 2.8, 4.85, H0, H1, 2.52, 'liso', ROJO);
  ventana('frente', 0.4, 2.35, 0.35, 2.75, 2.8, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 3.0, 4.7, 0.35, 2.75, 2.5, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 4.95, 6.0, 0.05, 2.75, 2.5, {vidrio: VID, marco: MARCO});
  ventana('der', 6.2, 8.1, 0.35, 2.75, 2.5, {vidrio: VID, marco: MARCO, nx: 2});

  // red terrace awnings
  inclinado(0.1, 3.5, 2.65, 0.8, 3.3, 2.78, 'liso', ROJO);
  pano('frente', 0.1, 3.5, 2.4, 2.65, 0.8, 'liso', ROJO2);
  cuad([2.5, 3.3, 2.78], [3.5, 2.65, 2.78], [3.5, 2.65, 4.85], [2.5, 3.3, 4.85], 'liso', ROJO);
  cuad([3.5, 2.4, 0.8], [3.5, 2.4, 4.85], [3.5, 2.65, 4.85], [3.5, 2.65, 0.8], 'liso', ROJO2);
  cuad([3.5, 2.65, 0.8], [3.5, 2.65, 2.78], [2.5, 3.3, 2.78], [3.5, 2.65, 0.8], 'liso', ROJO);
  for (const z of [0.82, 2.75]) {
    caja(3.4, 3.48, 0, 2.66, z, z + 0.08, 'metal', OSCURO);
  }
  baranda('der', 0.9, 2.75, 0.12, 3.44, {alto: 0.85, color: ROJO2, cada: 0.3});

  // ---- recessed shopfronts under the canopy ----
  pano('frente', 2.5, 14.7, 0, H0, 8.28, 'liso', OSCURO);
  ventana('frente', 2.8, 5.0, 0.3, 2.7, 8.27, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 5.2, 7.0, 0.05, 2.7, 8.27, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 7.2, 9.2, 0.3, 2.7, 8.27, {vidrio: VID, marco: MARCO, nx: 2});
  aviso('frente', 9.4, 10.3, 0.7, 2.4, 8.25, 'PROMO', {fondo: 0xe9e4dc, tinta: ROJO});
  aviso('frente', 10.45, 11.9, 0.6, 2.5, 8.25, 'COMBOS', {fondo: 0xd4532b, tinta: 0xffffff});
  ventana('frente', 12.1, 13.0, 0.05, 2.7, 8.27, {vidrio: VID, marco: MARCO});
  aviso('frente', 13.15, 14.5, 1.0, 2.5, 8.25, 'BAR', {fondo: 0x1d1d1f, tinta: 0xffffff});
  // fascia signs and white lower trim
  aviso('frente', 7.0, 9.6, 3.36, 3.96, 7.33, 'altoque', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 11.4, 13.8, 3.36, 3.96, 7.33, 'Servicios', {fondo: ROJO, tinta: 0xffffff});
  pano('frente', 6.05, 14.7, H0, H0 + 0.07, 7.33, 'liso', BLANCO);

  // ---- tall Terpel pylon ----
  caja(0.05, 0.3, 0, 7.4, 0.2, 0.55, 'metal', 0xd0d2d3);
  caja(0.3, 1.0, 0, 9.75, 0.12, 0.62, 'liso', ROJO);
  caja(1.0, 2.1, 0, 9.6, 0.24, 0.56, 'liso', ROJO2);
  caja(0.92, 2.4, 6.0, 10, 0.08, 0.66, 'liso', BLANCO);
  caja(0.92, 2.4, 4.45, 5.75, 0.08, 0.66, 'liso', BLANCO);
  caja(0.92, 2.3, 3.6, 4.2, 0.08, 0.66, 'liso', 0xd8dadb);
  aviso('frente', 1.0, 2.32, 6.25, 6.95, 0.06, 'terpel', {fondo: BLANCO, tinta: ROJO});
  aviso('frente', 1.0, 2.32, 4.6, 5.1, 0.06, 'altoque', {fondo: BLANCO, tinta: ROJO});
  aviso('frente', 1.0, 2.22, 3.68, 4.12, 0.06, 'Mobil', {fondo: 0xf0f0ee, tinta: 0x2b3f77});
  aviso('fondo', 1.0, 2.32, 6.25, 6.95, 0.68, 'terpel', {fondo: BLANCO, tinta: ROJO});
  // small cup-like mark above "altoque"
  cuad([1.36, 5.55, 0.06], [1.96, 5.55, 0.06], [1.82, 5.16, 0.06], [1.5, 5.16, 0.06], 'liso', ROJO);

  // ring logo on both faces
  const N = 24, cx = 1.66, cy = 8.45;
  for (const z of [0.06, 0.68]) {
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
      const punto = (r, t) => [cx + r * Math.cos(t), cy + r * 1.3 * Math.sin(t), z];
      const amarillo = i >= 9 && i < 20;
      cuad(punto(0.34, a), punto(0.66, a), punto(0.66, b), punto(0.34, b), 'liso', amarillo ? AMAR : ROJO);
    }
  }

  // ---- fuel price totem ----
  caja(2.7, 3.45, 0, 4.0, 0.1, 0.5, 'metal', 0xc3c6c8);
  caja(2.68, 3.47, 0.1, 0.75, 0.08, 0.52, 'liso', ROJO);
  aviso('frente', 2.76, 3.39, 3.35, 3.85, 0.07, '15.6', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 2.76, 3.39, 2.75, 3.25, 0.07, '18.0', {fondo: 0x24477e, tinta: 0xffffff});
  aviso('frente', 2.76, 3.39, 2.15, 2.65, 0.07, '10.4', {fondo: 0x35383b, tinta: 0xffffff});
  pano('frente', 2.95, 3.2, 0.85, 2.0, 0.08, 'liso', ROJO);

  // ---- rear elevation: plain wall with high service windows ----
  rejilla(0.8, 13.9, 2.3, 3.0, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 10.4, {vidrio: VID, marco: 0x8d9092, saliente: 0, nx: 2});
  }, {margenX: 0.7, margenY: 0});
}
