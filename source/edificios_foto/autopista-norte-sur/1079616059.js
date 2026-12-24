export const medidas = { ancho: 12.3, fondo: 24.6, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xeeeeec, MURO = 0xd9d9d7, LATERAL = 0xdcdbd7, BEIGE = 0xdccfc5;
  const CUBIERTA = 0x8f8f8b, VIDRIO = 0x5d6f7c, OSCURO = 0x2c353b, MARCO = 0xe4e4e2, GRIS = 0x74777a;

  // Flat roof with a perimeter parapet
  function azotea(x0, x1, z0, z1, y, h, color) {
    const t = 0.18;
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y + 0.02, 'concreto', CUBIERTA);
    caja(x0, x1, y, y + h, z0, z0 + t, 'liso', color);
    caja(x0, x1, y, y + h, z1 - t, z1, 'liso', color);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'liso', color);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'liso', color);
  }

  // ---------- Ground floor, front (recessed under the upper floor) ----------
  caja(0, 5.8, 0, 2.9, 1.3, 6.6, 'liso', BLANCO);
  caja(5.8, 10.1, 0, 2.9, 1.5, 6.6, 'liso', BEIGE);
  caja(0, 0.22, 0, 2.9, 0.05, 1.3, 'liso', BLANCO);

  // ---------- Upper floor, front ----------
  caja(0, 5.8, 2.9, 5.9, 0.35, 6.6, 'liso', MURO);
  caja(5.8, 10.1, 2.9, 5.9, 1.5, 6.6, 'liso', MURO);
  // Lower white band (slab edge and sill)
  caja(0, 5.8, 2.8, 3.62, 0.03, 0.35, 'liso', BLANCO);
  caja(5.8, 10.1, 2.8, 3.62, 1.13, 1.5, 'liso', BLANCO);
  // Tall white upper band
  caja(0, 5.8, 5.1, 5.9, 0.03, 0.35, 'liso', BLANCO);
  caja(5.8, 10.1, 5.1, 5.9, 1.13, 1.5, 'liso', BLANCO);
  // Fins closing the ends of the recessed window strip
  caja(9.88, 10.1, 3.62, 5.1, 1.13, 1.5, 'liso', BLANCO);
  caja(0, 0.15, 3.62, 5.1, 0.03, 0.35, 'liso', BLANCO);

  // High front parapet, following the step in the facade
  techo(0.15, 5.8, 0.2, 6.4, 5.92, 'concreto', CUBIERTA);
  techo(5.8, 9.95, 1.3, 6.4, 5.92, 'concreto', CUBIERTA);
  caja(0, 5.8, 5.9, 6.75, 0.03, 0.23, 'liso', BLANCO);
  caja(5.6, 5.8, 5.9, 6.75, 0.23, 1.13, 'liso', BLANCO);
  caja(5.6, 10.1, 5.9, 6.75, 1.13, 1.33, 'liso', BLANCO);
  caja(0, 0.18, 5.9, 6.75, 0.23, 6.6, 'liso', BLANCO);
  caja(9.92, 10.1, 5.9, 6.75, 1.33, 4.4, 'liso', BLANCO);
  caja(9.92, 10.1, 5.9, 6.3, 4.4, 6.6, 'liso', BLANCO);
  caja(0.18, 9.92, 5.9, 6.3, 6.42, 6.6, 'liso', BLANCO);

  // ---------- Rear body ----------
  caja(0, 10.0, 0, 5.4, 6.6, 24.4, 'liso', LATERAL);
  azotea(0, 10.0, 6.6, 24.4, 5.4, 0.4, LATERAL);
  // Right-hand wings with the light well between them
  caja(10.0, 12.1, 0, 5.3, 6.65, 11.4, 'liso', BLANCO);
  azotea(10.0, 12.1, 6.65, 11.4, 5.3, 0.35, BLANCO);
  caja(10.0, 12.05, 0, 5.3, 12.55, 16.45, 'liso', LATERAL);
  azotea(10.0, 12.05, 12.55, 16.45, 5.3, 0.35, LATERAL);

  // ---------- Upper floor windows ----------
  ventana('frente', 0.3, 3.15, 3.72, 5.0, 0.35, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 6.55, 9.82, 3.68, 5.02, 1.5, {vidrio: OSCURO, marco: MARCO, nx: 4, ny: 1});
  // Small orange plate
  pano('frente', 5.2, 5.5, 3.95, 4.15, 0.33, 'liso', 0xe0a02c);

  // ---------- Ground floor: garage side ----------
  aviso('frente', 1.7, 3.4, 2.4, 2.64, 1.27, 'VIVA 1A IPS', {fondo: 0xe9e9e6, tinta: 0x55595c});
  caja(0.22, 3.75, 0, 0.18, 1.24, 1.3, 'concreto', 0xa7a49d);

  // Glazed entrance
  caja(3.78, 3.92, 0, 2.8, 1.1, 1.3, 'liso', BEIGE);
  caja(4.98, 5.12, 0, 2.8, 1.1, 1.3, 'liso', BEIGE);
  ventana('frente', 3.95, 4.95, 0.05, 2.15, 1.3, {vidrio: OSCURO, marco: GRIS, nx: 2, ny: 1});
  ventana('frente', 3.95, 4.95, 2.2, 2.75, 1.3, {vidrio: VIDRIO, marco: GRIS, nx: 1, ny: 1});
  aviso('frente', 4.5, 4.88, 1.45, 1.85, 1.22, 'IPS', {fondo: 0x2b6fb5, tinta: 0xffffff});
  caja(3.78, 5.12, 0, 0.05, 0.9, 1.3, 'concreto', 0xb06a50);
  // Narrow dark side door
  ventana('frente', 5.88, 6.28, 0.05, 2.4, 1.5, {vidrio: OSCURO, marco: 0x3c3f41, nx: 1, ny: 2});

  // Large ground-floor window with white security bars
  ventana('frente', 6.6, 9.4, 0.5, 2.45, 1.5, {vidrio: OSCURO, marco: MARCO, nx: 4, ny: 2});
  for (let i = 0; i <= 14; i++) {
    const x = 6.67 + i * 0.187;
    caja(x, x + 0.025, 0.5, 2.45, 1.4, 1.5, 'metal', 0xf0f0ee);
  }
  caja(6.5, 9.5, 0.4, 0.5, 1.38, 1.5, 'liso', BLANCO);
  caja(5.8, 10.1, 0, 0.25, 1.46, 1.5, 'concreto', 0x9c968e);

  // ---------- Logo on the white band ----------
  aviso('frente', 7.15, 8.65, 2.93, 3.52, 1.1, 'VIVA', {fondo: BLANCO, tinta: 0x2456b8});
  aviso('frente', 8.7, 9.7, 2.93, 3.52, 1.1, '1A', {fondo: BLANCO, tinta: 0x7dc242});

  // ---------- Right side ----------
  pano('der', 1.9, 2.3, 3.75, 4.0, 10.12, 'liso', 0x4d5457);
  ventana('der', 8.7, 9.1, 2.5, 4.8, 12.1, {vidrio: OSCURO, marco: GRIS, nx: 1, ny: 3});
  ventana('der', 13.6, 15.2, 3.6, 4.7, 12.05, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  ventana('der', 18.0, 19.6, 3.6, 4.7, 10.0, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  ventana('der', 21.2, 22.8, 3.6, 4.7, 10.0, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  // Joint line between storeys
  pano('der', 6.65, 11.4, 2.88, 2.93, 12.11, 'liso', 0xc4c3bf);
  pano('der', 16.5, 24.4, 2.88, 2.93, 10.01, 'liso', 0xbdbcb8);

  // ---------- Back ----------
  rejilla(0.6, 9.4, 3.3, 5.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.4, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0.2});
  ventana('fondo', 1.0, 3.4, 0.9, 2.3, 24.4, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 6.4, 8.8, 0.9, 2.3, 24.4, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});
  caja(4.4, 5.4, 0, 2.2, 24.4, 24.46, 'metal', GRIS);

  // ---------- Rooftop air-conditioning units ----------
  for (let i = 0; i < 3; i++) {
    const z = 9.2 + i * 1.35;
    caja(8.3, 9.2, 5.4, 6.45, z, z + 1.05, 'metal', 0xb9bcbc);
    pano('der', z + 0.12, z + 0.93, 5.6, 6.32, 9.22, 'metal', 0x5b6062);
  }
  // Stair and roof-access volume
  caja(1.2, 3.8, 5.4, 7.1, 14.0, 17.0, 'liso', LATERAL);
  caja(2.0, 2.9, 5.42, 7.0, 13.95, 14.0, 'metal', GRIS);
}
