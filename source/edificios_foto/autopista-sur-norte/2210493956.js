// NOTE: the photos do not clearly show a building on this 2.8 m lot. Between the red marks there
// are mainly two utility poles (street furniture, not modelled), a hedge and sky.
// The only construction visible there is part of the single-storey showroom behind the poles in
// photos 1 and 2, so this module models a lot-sized slice of it: dark fascia with sign, white
// frames and large glazing. Its height, right side, back and roof are inferred, and the sign text
// is partly hidden in the photos.
export const medidas = { ancho: 2.8, fondo: 12.3, alto: 3.6 };

export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xc9cac6, BLANCO = 0xe6e7e4, OSCURO = 0x303236;
  const BORDE = 0x232529, ZOCALO = 0x85877f, VIDRIO = 0x53636b, CUBIERTA = 0x74767a;

  const X0 = 0.12, X1 = 2.68, Z1 = 12.15;

  // Main volume
  caja(X0, X1, 0, 2.75, 0, Z1, 'liso', MURO);

  // Dark fascia, projecting over the glazing
  caja(0, 2.8, 2.7, 3.35, -0.3, 12.3, 'liso', OSCURO);

  // Roof parapet and roof surface
  caja(0, 2.8, 3.35, 3.6, -0.3, -0.15, 'liso', OSCURO);
  caja(0, 2.8, 3.35, 3.6, 12.15, 12.3, 'liso', OSCURO);
  caja(0, 0.15, 3.35, 3.6, -0.15, 12.15, 'liso', OSCURO);
  caja(2.65, 2.8, 3.35, 3.6, -0.15, 12.15, 'liso', OSCURO);
  techo(0.15, 2.65, -0.15, 12.15, 3.37, 'concreto', CUBIERTA);

  // Thin dark trim under the fascia
  caja(0.03, 2.77, 2.64, 2.7, -0.27, 12.27, 'metal', BORDE);

  // Main facade: white posts, entrance door and display window
  caja(X0, 0.26, 0, 2.7, -0.1, 0.05, 'liso', BLANCO);
  caja(1.33, 1.45, 0, 2.7, -0.1, 0.05, 'liso', BLANCO);
  caja(2.54, X1, 0, 2.7, -0.1, 0.05, 'liso', BLANCO);

  ventana('frente', 0.28, 1.31, 0.06, 2.1, 0, {vidrio: VIDRIO, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 0.28, 1.31, 2.14, 2.6, 0, {vidrio: VIDRIO, marco: BLANCO});
  ventana('frente', 1.47, 2.52, 0.3, 2.1, 0, {vidrio: VIDRIO, marco: BLANCO});
  ventana('frente', 1.47, 2.52, 2.14, 2.6, 0, {vidrio: VIDRIO, marco: BLANCO});
  caja(1.45, 2.54, 0, 0.28, -0.07, 0.03, 'concreto', ZOCALO);

  // Door handles
  caja(0.72, 0.75, 0.9, 1.4, -0.1, 0.02, 'metal', 0xb5b8ba);
  caja(0.84, 0.87, 0.9, 1.4, -0.1, 0.02, 'metal', 0xb5b8ba);

  // Fascia sign
  aviso('frente', 0.2, 2.6, 2.82, 3.25, -0.31, 'Autocolombiana', {fondo: OSCURO, tinta: 0xf2f2f2});

  // Left side: continuous display glazing above a low grey base
  caja(0.05, X0 + 0.02, 0, 0.7, 0.1, 12.05, 'concreto', ZOCALO);
  rejilla(0.2, 8.6, 0.74, 2.58, 6, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, X0, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  }, {margenX: 0.06, margenY: 0.02});

  // Panel joints on the closed rear part of the left side
  for (let i = 0; i < 3; i++) {
    const z = 8.9 + i * 1.1;
    caja(0.08, X0 + 0.02, 0.7, 2.64, z, z + 0.05, 'liso', BLANCO);
  }

  // Right side: inferred, mostly closed with high windows
  caja(X1 - 0.02, 2.74, 0, 0.35, 0.1, 12.05, 'concreto', ZOCALO);
  rejilla(0.6, 11.7, 1.55, 2.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, X1, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  }, {margenX: 0.45, margenY: 0.02});

  // Back: inferred service door and small window
  caja(0.4, 1.3, 0, 2.1, Z1 - 0.02, 12.2, 'metal', 0x5b5e61);
  caja(1.16, 1.2, 0.95, 1.1, 12.18, 12.25, 'metal', 0xb5b8ba);
  ventana('fondo', 1.6, 2.4, 1.4, 2.2, Z1, {vidrio: VIDRIO, marco: BLANCO});
}
