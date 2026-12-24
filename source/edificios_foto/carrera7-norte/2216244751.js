// NOTE: the target building is almost entirely hidden in the three photos. Between the marks,
// photos 1-2 show trees and a footbridge stair (public infrastructure, not modelled), and photo 3
// shows only a distant sliver of a low, pale building behind the bus-stop sign.
// The height (about 2 storeys) and pale colours are estimated from that sliver. The openings,
// ground floor, back and roof are plausible inference, not observed detail.
export const medidas = { ancho: 8.2, fondo: 6.0, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.2, B = 5.9;
  const wall = 0xc9cac5, trim = 0xa3a6a5, base = 0x777a79;
  const steel = 0x8b9296, dark = 0x3d4347, glass = 0x718793;

  // Main volume
  caja(0, W, 0, 6.6, 0, B, 'liso', wall);
  techo(0.15, W - 0.15, 0.15, B - 0.15, 6.62, 'concreto', 0x85867f);

  // Parapet and coping
  caja(0, W, 6.6, 7.1, 0, 0.18, 'liso', wall);
  caja(0, W, 6.6, 7.1, B - 0.18, B, 'liso', wall);
  caja(0, 0.18, 6.6, 7.1, 0.18, B - 0.18, 'liso', wall);
  caja(W - 0.18, W, 6.6, 7.1, 0.18, B - 0.18, 'liso', wall);
  caja(0, W, 7.1, 7.2, -0.08, 0.22, 'concreto', trim);
  caja(0, W, 7.1, 7.2, B - 0.22, B + 0.04, 'concreto', trim);
  caja(0, 0.22, 7.1, 7.2, 0.22, B - 0.22, 'concreto', trim);
  caja(W - 0.22, W, 7.1, 7.2, 0.22, B - 0.22, 'concreto', trim);

  // Plinth, floor band and pilasters
  caja(0, 0.3, 0, 0.35, -0.05, 0, 'concreto', base);
  caja(3.15, 3.4, 0, 0.35, -0.05, 0, 'concreto', base);
  caja(4.6, 4.85, 0, 0.35, -0.05, 0, 'concreto', base);
  caja(7.9, W, 0, 0.35, -0.05, 0, 'concreto', base);
  caja(0, W, 3.25, 3.5, -0.12, 0, 'concreto', trim);
  caja(0, 0.22, 3.5, 6.6, -0.08, 0, 'liso', trim);
  caja(W - 0.22, W, 3.5, 6.6, -0.08, 0, 'liso', trim);

  // Left ground-floor bay: roller shutter
  caja(0.3, 3.15, 0, 2.65, -0.04, 0, 'metal', steel);
  for (let i = 1; i < 13; i++) {
    caja(0.38, 3.07, i * 0.2, i * 0.2 + 0.035, -0.065, -0.04, 'metal', 0x737b80);
  }
  caja(0.22, 3.23, 2.65, 2.92, -0.1, 0, 'metal', trim);

  // Central entrance
  caja(3.4, 4.6, 0, 0.12, -0.3, 0, 'concreto', base);
  ventana('frente', 3.5, 4.5, 0.12, 2.65, 0,
    {vidrio: glass, marco: dark, grosor: 0.08, nx: 2, ny: 1});
  caja(3.93, 3.97, 1.05, 1.5, -0.1, 0, 'metal', 0xb8bdc0);

  // Right ground-floor bay: glazed front
  caja(4.85, 7.9, 0, 0.45, -0.05, 0, 'concreto', base);
  ventana('frente', 4.85, 7.9, 0.45, 2.65, 0,
    {vidrio: glass, marco: dark, nx: 3, ny: 1});

  // Thin canopy
  caja(3.2, 8.0, 2.8, 2.92, -0.65, 0, 'metal', steel);

  // Upper floor windows
  rejilla(0.4, 7.8, 4.3, 5.95, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0,
      {vidrio: glass, marco: dark, nx: 2, ny: 1});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.12, y0, -0.12, 0, 'concreto', trim);
  }, {margenX: 0.14, margenY: 0});

  // Back facade
  rejilla(0.6, 7.6, 4.45, 5.75, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B,
      {vidrio: glass, marco: dark, saliente: 0.05, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0});
  ventana('fondo', 4.8, 6.8, 1.2, 2.4, B,
    {vidrio: glass, marco: dark, saliente: 0.05, nx: 2, ny: 1});
  caja(1.2, 2.2, 0, 2.2, B, B + 0.05, 'metal', steel);

  // Roof access volume; side facades remain blank party walls
  caja(5.6, 7.6, 6.6, 7.8, 3.5, 5.4, 'liso', 0xb7b9b4);
  caja(5.5, 7.7, 7.8, 7.9, 3.4, 5.5, 'concreto', trim);
}
