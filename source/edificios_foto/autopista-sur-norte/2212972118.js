export const medidas = { ancho: 6.0, fondo: 9.2, alto: 6.5 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x92604a, BR2 = 0x7d503e, BEIGE = 0xb3aa99, GRIS = 0x8f8b82;
  const BLANCO = 0xe4e4df, OSC = 0x3c4246, PERS = 0xc3c9ca, COP = 0xa39b8d;

  // Main volumes: projecting right bay and set-back left bay
  caja(2.5, 5.98, 0, 6.0, 0.12, 9.0, 'ladrillo', BR);
  caja(0.12, 2.5, 0, 6.0, 2.95, 9.0, 'ladrillo', BR);

  // Plinth
  caja(2.5, 5.98, 0, 0.3, 0.05, 0.12, 'concreto', GRIS);
  caja(0.12, 2.5, 0, 0.12, 2.91, 2.95, 'concreto', GRIS);

  // Parapets
  caja(2.5, 5.98, 6.0, 6.4, 0.12, 0.3, 'ladrillo', BR);
  caja(2.5, 2.68, 6.0, 6.4, 0.3, 2.95, 'ladrillo', BR);
  caja(0.12, 2.68, 6.0, 6.4, 2.95, 3.13, 'ladrillo', BR);
  caja(0.12, 0.3, 6.0, 6.4, 3.13, 8.82, 'ladrillo', BR);
  caja(5.8, 5.98, 6.0, 6.4, 0.3, 8.82, 'ladrillo', BR);
  caja(0.12, 5.98, 6.0, 6.4, 8.82, 9.0, 'ladrillo', BR);
  // Copings
  caja(2.46, 6.0, 6.4, 6.48, 0.07, 0.33, 'concreto', COP);
  caja(2.46, 2.71, 6.4, 6.48, 0.33, 2.92, 'concreto', COP);
  caja(0.1, 2.71, 6.4, 6.48, 2.92, 3.16, 'concreto', COP);
  caja(0.1, 0.33, 6.4, 6.48, 3.16, 8.79, 'concreto', COP);
  caja(5.77, 6.0, 6.4, 6.48, 0.33, 8.79, 'concreto', COP);
  caja(0.1, 6.0, 6.4, 6.48, 8.79, 9.04, 'concreto', COP);

  // Flat roof, skylight and chimney
  techo(2.68, 5.8, 0.3, 8.82, 6.02, 'concreto', 0x77756f);
  techo(0.3, 2.68, 3.13, 8.82, 6.02, 'concreto', 0x77756f);
  caja(3.2, 4.4, 6.0, 6.22, 5.0, 6.2, 'concreto', COP);
  techo(3.28, 4.32, 5.08, 6.12, 6.235, 'vidrio', 0x8fa3ad);
  caja(5.2, 5.75, 6.0, 6.45, 6.8, 7.4, 'ladrillo', BR2);

  // Right bay: brick piers with a light panel strip and large windows
  caja(2.95, 5.55, 2.35, 3.6, 0.03, 0.12, 'liso', BEIGE);
  caja(2.95, 5.55, 5.3, 5.5, 0.03, 0.12, 'concreto', COP);
  caja(2.9, 5.6, 3.55, 3.65, -0.04, 0.12, 'concreto', COP);
  caja(2.95, 5.55, 2.93, 2.97, 0.01, 0.03, 'liso', GRIS);
  // Upper window with white blinds
  ventana('frente', 3.0, 5.5, 3.68, 5.28, 0.11, {vidrio: PERS, marco: BLANCO, grosor: 0.08, saliente: 0.08, nx: 2, ny: 1});
  for (let i = 1; i < 10; i++) {
    const y = 3.76 + i * 0.145;
    caja(3.08, 5.42, y, y + 0.025, 0.07, 0.12, 'liso', 0xd9dbd7);
  }
  // Ground floor window
  ventana('frente', 3.0, 5.5, 0.75, 2.32, 0.11, {vidrio: 0x59666c, marco: BLANCO, grosor: 0.07, saliente: 0.07, nx: 3, ny: 1});
  caja(2.92, 5.58, 0.65, 0.75, -0.02, 0.12, 'concreto', COP);

  // Set-back left bay: entrance, canopy and upper window
  caja(0.35, 2.3, 2.45, 3.6, 2.87, 2.95, 'liso', BEIGE);
  caja(0.3, 2.35, 3.55, 3.65, 2.82, 2.95, 'concreto', COP);
  ventana('frente', 0.4, 2.25, 3.68, 5.28, 2.94, {vidrio: 0x717c80, marco: BLANCO, grosor: 0.07, saliente: 0.07, nx: 2, ny: 1});
  caja(0.35, 2.3, 5.3, 5.5, 2.87, 2.95, 'concreto', COP);
  caja(0.2, 2.5, 2.38, 2.52, 2.1, 2.95, 'concreto', COP);
  caja(0.45, 1.4, 0.12, 2.2, 2.89, 2.95, 'liso', 0x59402f);
  caja(0.38, 0.45, 0.12, 2.27, 2.86, 2.95, 'liso', BLANCO);
  caja(1.4, 1.47, 0.12, 2.27, 2.86, 2.95, 'liso', BLANCO);
  caja(0.38, 1.47, 2.2, 2.27, 2.86, 2.95, 'liso', BLANCO);
  caja(1.24, 1.29, 0.95, 1.25, 2.84, 2.89, 'metal', 0xb8b8b0);
  ventana('frente', 1.6, 2.3, 0.75, 2.25, 2.94, {vidrio: OSC, marco: BLANCO, nx: 1, ny: 2});
  caja(0.3, 1.55, 0, 0.12, 2.92, 2.95, 'concreto', GRIS);

  // Exposed inner side of the projecting bay
  ventana('izq', 1.0, 1.8, 3.9, 5.2, 2.5, {vidrio: 0x66747a, marco: BLANCO, grosor: 0.06, saliente: 0.05});

  // Rear facade
  caja(0.12, 5.98, 2.9, 3.05, 9.0, 9.05, 'concreto', COP);
  ventana('fondo', 0.6, 2.4, 3.9, 5.25, 9.0, {vidrio: 0x66747a, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 3.4, 5.4, 3.9, 5.25, 9.0, {vidrio: 0x66747a, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 3.0, 5.4, 0.1, 2.3, 9.0, {vidrio: 0x59666c, marco: BLANCO, nx: 3, ny: 1});
  ventana('fondo', 0.7, 2.1, 1.0, 2.3, 9.0, {vidrio: 0x59666c, marco: BLANCO, nx: 2, ny: 1});
}
