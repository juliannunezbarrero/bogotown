export const medidas = { ancho: 5.1, fondo: 11.6, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 5.1, D = 11.6, F = 1.5, R = 1.85, H = 6.2;
  const blanco = 0xe4e4e2, lateral = 0xd8d8d6, gris = 0x8d9092;
  const negro = 0x232326, aluminio = 0xa4a8aa, vidrio = 0x39444a, oscuro = 0x1d2022;

  // Main volume, set back from the street line behind a small forecourt
  caja(0, W, 0, 5.7, R, D, 'liso', lateral);
  techo(0.15, W - 0.15, R + 0.05, D - 0.15, 5.72, 'concreto', 0x8b8a86);

  // Facade: upper white fascia, piers and lintels in front of the recessed glazing
  caja(0, W, 4.5, H, F, R, 'liso', blanco);
  caja(0, 0.32, 0, 4.5, F, R, 'liso', blanco);
  caja(4.78, W, 0, 4.5, F, R, 'liso', blanco);
  caja(0.32, 4.78, 3.36, 3.8, F + 0.03, R, 'metal', gris);
  caja(0.32, 4.78, 0, 0.08, F, R, 'concreto', 0x77756f);

  // Parapets and copings
  caja(0, 0.15, 5.7, H, R, D, 'liso', lateral);
  caja(W - 0.15, W, 5.7, H, R, D, 'liso', lateral);
  caja(0.15, W - 0.15, 5.7, H, D - 0.15, D, 'liso', lateral);
  caja(0, W, H, H + 0.06, F - 0.04, R, 'metal', 0xb9bbbb);
  caja(0, 0.15, H, H + 0.04, R, D, 'metal', 0xb9bbbb);
  caja(W - 0.15, W, H, H + 0.04, R, D, 'metal', 0xb9bbbb);
  caja(0.15, W - 0.15, H, H + 0.04, D - 0.15, D, 'metal', 0xb9bbbb);

  // Dark transom strip
  rejilla(0.32, 4.78, 3.8, 4.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, R - 0.15, {vidrio: 0x2b3235, marco: 0x55595b, grosor: 0.05, saliente: 0.05});
  });
  caja(0.32, 4.78, 3.8, 3.86, R - 0.15, R, 'metal', gris);
  caja(0.32, 4.78, 4.44, 4.5, R - 0.15, R, 'metal', gris);

  // Ground-floor shopfront: fixed pane, wide dark entrance, sliding glass leaf
  ventana('frente', 0.32, 1.28, 0.08, 3.36, R - 0.03, {vidrio: vidrio, marco: aluminio, grosor: 0.09, saliente: 0.08});
  ventana('frente', 1.28, 3.55, 0.08, 3.36, R - 0.02, {vidrio: oscuro, marco: 0x4b4e50, grosor: 0.06, saliente: 0.03, nx: 2});
  ventana('frente', 3.55, 4.78, 0.08, 3.36, R - 0.05, {vidrio: vidrio, marco: aluminio, grosor: 0.1, saliente: 0.1});
  caja(1.23, 1.33, 0.08, 3.36, F + 0.12, R, 'metal', aluminio);
  caja(3.5, 3.6, 0.08, 3.36, F + 0.12, R, 'metal', aluminio);
  // Door handle
  caja(3.68, 3.72, 1.0, 1.6, F + 0.16, R, 'metal', 0xd0d2d2);

  // Sign: "m's Carnes" / "Parrilla"
  aviso('frente', 1.45, 2.55, 5.53, 5.93, F - 0.02, "m's", {fondo: blanco, tinta: 0x4a2024});
  aviso('frente', 0.8, 3.85, 4.95, 5.55, F - 0.03, 'Carnes', {fondo: blanco, tinta: 0x2a2022});
  aviso('frente', 1.05, 2.5, 4.58, 4.94, F - 0.02, 'Parrilla', {fondo: blanco, tinta: 0xe2a019});
  aviso('frente', 2.55, 3.35, 4.66, 4.86, F - 0.02, 'BAR-B-Q', {fondo: blanco, tinta: 0x3a3432});
  caja(3.4, 3.8, 4.7, 4.76, F - 0.04, F, 'liso', 0xb3261f);
  caja(3.4, 3.8, 4.76, 4.82, F - 0.04, F, 'liso', 0xe2a019);

  // Black duct turning down the right pier
  caja(4.4, 4.9, 4.42, 4.56, F - 0.14, F, 'metal', negro);
  caja(4.77, 4.9, 1.9, 4.42, F - 0.14, F, 'metal', negro);
  caja(4.8, 4.87, 0, 1.9, F - 0.1, F, 'metal', 0x4a4a4c);

  // White party wall running forward to the street line on the right
  caja(W - 0.15, W, 0, 5.2, 0.12, F, 'liso', blanco);
  caja(W - 0.17, W, 0, 5.35, 0, 0.12, 'metal', negro);

  // Small wall lamp on the party wall
  caja(W - 0.27, W - 0.15, 4.75, 4.87, 0.7, 0.9, 'metal', negro);

  // Inferred back facade
  ventana('fondo', 0.6, 2.2, 3.5, 4.7, D - 0.07, {vidrio: vidrio, marco: aluminio, nx: 2});
  ventana('fondo', 2.9, 4.5, 3.5, 4.7, D - 0.07, {vidrio: vidrio, marco: aluminio, nx: 2});
  ventana('fondo', 0.6, 2.2, 1.0, 2.3, D - 0.07, {vidrio: vidrio, marco: aluminio, nx: 2});
  pano('fondo', 3.2, 4.2, 0, 2.2, D, 'metal', 0x6b6f71);

  // Rooftop: skylight and kitchen extractor
  caja(1.4, 3.4, 5.7, 5.92, 5, 7, 'metal', aluminio);
  techo(1.48, 3.32, 5.08, 6.92, 5.94, 'vidrio', 0x6d7f88);
  caja(3.7, 4.4, 5.7, 6.15, 8.8, 9.6, 'metal', 0x9a9d9e);
}
