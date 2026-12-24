export const medidas = { ancho: 10, fondo: 16.5, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e0, BLANCO2 = 0xd3d3ce, LADRILLO = 0x8a5744, LADRILLO2 = 0x74483a;
  const NEGRO = 0x24262a, VIDRIO = 0x5f7f96, VIDRIO_OSC = 0x2c363e, MARCO = 0xd9dcdc, GRIS = 0x8b8b87;
  const F = 0.12;      // main facade plane
  const P = -1.25;     // front of the projecting upper-left volume
  const R = 9.88;      // right end
  const X1 = 3.75;     // right end of the projecting volume

  // ---- Main volumes ----
  caja(0.02, R, 0, 6.15, F, 14.15, 'liso', BLANCO);
  caja(3.7, R, 0, 3.2, 14.15, 16.35, 'liso', BLANCO2);
  techo(3.7, R, 14.15, 16.35, 3.22, 'concreto', GRIS);
  techo(0.2, R - 0.18, F + 0.2, 13.97, 6.17, 'concreto', GRIS);

  // Parapets
  caja(0.02, 0.2, 6.1, 6.6, F, 14.15, 'liso', BLANCO);
  caja(R - 0.18, R, 6.1, 6.6, F, 14.15, 'liso', BLANCO);
  caja(0.2, R - 0.18, 6.1, 6.6, 13.97, 14.15, 'liso', BLANCO);

  // ---- Projecting upper-left volume: brick side, wide glazing in front ----
  caja(0.02, X1, 2.8, 5.95, P, F, 'liso', BLANCO);
  cuad([0.02, 2.8, P], [X1, 2.8, P], [X1, 2.8, F], [0.02, 2.8, F], 'liso', BLANCO2);
  // brick cladding on the left side
  pano('izq', P + 0.02, F, 3.55, 5.9, 0.01, 'ladrillo', LADRILLO);
  for (const y of [4.25, 5.1]) {
    caja(0.0, 0.05, y, y + 0.06, P, F, 'liso', MARCO);
  }
  // front glazing, three bays with horizontal bars
  ventana('frente', 0.1, 3.5, 3.55, 5.85, P, {vidrio: VIDRIO, marco: MARCO, grosor: 0.07, nx: 3, ny: 3});
  // small return pane on the right side
  ventana('der', P + 0.12, F - 0.12, 3.55, 5.85, X1, {vidrio: VIDRIO, marco: MARCO, ny: 3});

  // ---- White roof fascia ----
  caja(0.02, X1 + 0.15, 5.9, 6.6, P - 0.15, F + 0.2, 'liso', BLANCO);
  cuad([0.02, 5.9, P - 0.15], [X1 + 0.15, 5.9, P - 0.15], [X1 + 0.15, 5.9, F], [0.02, 5.9, F], 'liso', BLANCO2);
  caja(X1 + 0.15, R, 5.9, 6.6, F - 0.4, F + 0.2, 'liso', BLANCO);
  cuad([X1 + 0.15, 5.9, F - 0.4], [R, 5.9, F - 0.4], [R, 5.9, F], [X1 + 0.15, 5.9, F], 'liso', BLANCO2);
  // metal flashing
  techo(0.02, X1 + 0.15, P - 0.15, F + 0.2, 6.61, 'metal', 0xa5a7a6);
  techo(X1 + 0.15, R, F - 0.4, F + 0.2, 6.61, 'metal', 0xa5a7a6);

  // ---- Upper right window ----
  ventana('frente', 6.2, 9.1, 3.55, 5.65, F, {vidrio: VIDRIO, marco: MARCO, grosor: 0.08, nx: 3});
  caja(6.25, 9.05, 5.15, 5.21, F - 0.06, F, 'metal', MARCO);
  caja(6.25, 9.05, 4.28, 4.33, F - 0.06, F, 'metal', MARCO);
  caja(6.1, 9.2, 3.42, 3.52, F - 0.14, F, 'liso', BLANCO2);
  aviso('frente', 7.1, 8.5, 4.4, 4.95, F - 0.08, 'SE ARRIENDA', {fondo: 0xe9e4e2, tinta: 0xb8222c});

  // Slab band separating the storeys
  caja(X1, R, 2.8, 3.02, F - 0.12, F, 'liso', BLANCO2);

  // ---- Ground floor ----
  // brick wall and piers
  caja(0.02, 4.7, 0, 2.8, F - 0.08, F, 'ladrillo', LADRILLO);
  caja(0.02, 0.35, 0, 2.8, P + 0.1, F, 'ladrillo', LADRILLO2);
  caja(9.45, R, 0, 2.8, F - 0.08, F, 'ladrillo', LADRILLO);
  caja(4.7, 9.45, 2.5, 2.8, F - 0.08, F, 'liso', BLANCO);
  // window on the brick wall
  ventana('frente', 0.9, 3.2, 0.95, 2.35, F - 0.08, {vidrio: VIDRIO_OSC, marco: NEGRO, nx: 3});
  caja(0.8, 3.3, 0.83, 0.93, F - 0.2, F - 0.06, 'concreto', 0xa9a69e);
  // entrance door
  caja(3.6, 4.55, 0, 2.3, F - 0.13, F - 0.05, 'metal', NEGRO);
  ventana('frente', 3.75, 4.4, 1.1, 2.15, F - 0.13, {vidrio: VIDRIO_OSC, marco: 0x3a3d41, grosor: 0.05, saliente: 0.03});
  caja(4.4, 4.46, 0.85, 1.05, F - 0.18, F - 0.12, 'metal', 0xb5b5b0);
  // dark garage front and glazed panel
  pano('frente', 4.7, 7.55, 0, 2.5, F - 0.02, 'metal', NEGRO);
  for (let i = 0; i <= 14; i++) {
    const x = 4.72 + i * 0.199;
    caja(x, x + 0.04, 0, 2.5, F - 0.06, F, 'metal', 0x34373c);
  }
  caja(7.55, 7.75, 0, 2.5, F - 0.08, F, 'liso', BLANCO);
  ventana('frente', 7.75, 9.45, 0.05, 2.5, F, {vidrio: VIDRIO_OSC, marco: NEGRO, nx: 2, ny: 2});

  // ---- Back ----
  ventana('fondo', 0.8, 2.9, 1.0, 2.4, 14.15, {vidrio: VIDRIO_OSC, marco: MARCO, nx: 2});
  ventana('fondo', 0.8, 2.9, 3.9, 5.4, 14.15, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('fondo', 4.4, 6.4, 3.9, 5.4, 14.15, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('fondo', 7.2, 9.2, 3.9, 5.4, 14.15, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('fondo', 4.4, 6.8, 0.9, 2.4, 16.35, {vidrio: VIDRIO_OSC, marco: MARCO, nx: 3});
  caja(7.8, 8.8, 0, 2.2, 16.33, 16.39, 'metal', 0x5b5e60);

  // ---- Roof elements ----
  // skylight
  caja(4.0, 5.8, 6.15, 6.45, 6.5, 8.5, 'liso', BLANCO2);
  techo(4.1, 5.7, 6.6, 8.4, 6.47, 'vidrio', 0x7d95a3);
  // water tank housing
  caja(6.9, 8.7, 6.15, 7.3, 10.6, 12.4, 'liso', BLANCO2);
  techo(6.9, 8.7, 10.6, 12.4, 7.32, 'concreto', GRIS);
  // small antenna near the front edge
  caja(7.4, 7.45, 6.15, 7.75, 1.0, 1.05, 'metal', 0x55585a);
  caja(7.1, 7.75, 7.5, 7.54, 1.0, 1.05, 'metal', 0x55585a);
  caja(7.2, 7.65, 7.25, 7.29, 1.0, 1.05, 'metal', 0x55585a);
}
