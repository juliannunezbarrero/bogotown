// NOTE: in all three photos the building between the red marks is hidden by trees.
// Only small pale glimpses at about ground-floor height and teal elements are visible.
// The billboard's mast stands outside the marks in every photo, so it is treated as a
// neighbour and left out. The massing, single storey, openings and roof are INFERRED.
export const medidas = { ancho: 6.0, fondo: 14.5, alto: 3.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd9d8d0, ZOCALO = 0x85857f, VERDE = 0x2f7f70;
  const CUBIERTA = 0x8d9290, MARCO = 0x3c4643, VIDRIO = 0x53656a;
  const X0 = 0.12, X1 = 5.88, Z0 = 0, Z1 = 14.35;
  const YT = 3.3, YP = 3.8;

  // Main single-storey volume
  caja(X0, X1, 0, YT, Z0, Z1, 'liso', MURO);

  // Plinth, slightly proud of the walls
  caja(X0 - 0.04, X1 + 0.04, 0, 0.35, Z0 - 0.04, Z1 + 0.04, 'concreto', ZOCALO);

  // Perimeter parapet
  const g = 0.16;
  caja(X0, X1, YT, YP, Z0, Z0 + g, 'liso', MURO);
  caja(X0, X1, YT, YP, Z1 - g, Z1, 'liso', MURO);
  caja(X0, X0 + g, YT, YP, Z0 + g, Z1 - g, 'liso', MURO);
  caja(X1 - g, X1, YT, YP, Z0 + g, Z1 - g, 'liso', MURO);

  // Coping, overlapping the parapet
  const c = 0.05;
  caja(X0 - c, X1 + c, YP - 0.02, 3.9, Z0 - c, Z0 + g + c, 'metal', VERDE);
  caja(X0 - c, X1 + c, YP - 0.02, 3.9, Z1 - g - c, Z1 + c, 'metal', VERDE);
  caja(X0 - c, X0 + g + c, YP - 0.02, 3.9, Z0 + g + c, Z1 - g - c, 'metal', VERDE);
  caja(X1 - g - c, X1 + c, YP - 0.02, 3.9, Z0 + g + c, Z1 - g - c, 'metal', VERDE);

  // Sheet roof draining to the back, inside the parapet
  inclinado(X0 + g, X1 - g, YT + 0.35, Z0 + g, YT + 0.04, Z1 - g, 'metal', CUBIERTA);
  for (let i = 1; i < 8; i++) {
    const x = X0 + g + (X1 - X0 - 2 * g) * i / 8;
    cuad([x - 0.03, YT + 0.37, Z0 + g], [x + 0.03, YT + 0.37, Z0 + g],
         [x + 0.03, YT + 0.06, Z1 - g], [x - 0.03, YT + 0.06, Z1 - g], 'metal', 0x747a78);
  }

  // Main facade: large window, glazed entrance and narrow side window
  ventana('frente', 0.5, 2.7, 0.85, 2.5, Z0,
    {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 3.1, 4.2, 0.08, 2.5, Z0 - 0.045,
    {vidrio: VIDRIO, marco: VERDE, nx: 2, ny: 1});
  ventana('frente', 4.55, 5.5, 0.85, 2.5, Z0,
    {vidrio: VIDRIO, marco: MARCO, nx: 1, ny: 1});
  caja(0.42, 2.78, 0.74, 0.83, -0.12, 0.03, 'concreto', ZOCALO);
  caja(4.47, 5.58, 0.74, 0.83, -0.12, 0.03, 'concreto', ZOCALO);

  // Entrance step and shallow canopy
  caja(2.95, 4.35, 0, 0.07, -0.55, 0.03, 'concreto', 0x9b9b94);
  caja(2.85, 4.45, 2.68, 2.8, -0.8, 0.05, 'metal', VERDE);

  // Side facades: sparse high windows
  for (let i = 0; i < 4; i++) {
    const z = 1.6 + i * 3.25;
    ventana('izq', z, z + 1.4, 1.5, 2.5, X0,
      {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
    ventana('der', z, z + 1.4, 1.5, 2.5, X1,
      {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  }

  // Back facade: service door and window
  caja(0.9, 1.85, 0.05, 2.25, Z1 - 0.03, Z1 + 0.07, 'metal', 0x66716d);
  ventana('fondo', 2.9, 4.9, 1.1, 2.4, Z1,
    {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});

  // Rear downpipe
  caja(5.55, 5.65, 0.1, YT, Z1 - 0.02, Z1 + 0.09, 'metal', 0x9da29f);
}
