export const medidas = { ancho: 7.6, fondo: 14.4, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2f6fc4, AZUL2 = 0x255aa6, GRIS = 0x8d8f8e, OSC = 0x2b2e33;
  const NEGRO = 0x1d2024, VID = 0x27323c, BLANCO = 0xe4e6e6;
  const P = 0.5;   // main facade plane (average of the oblique lot front)
  const R = 1.5;   // recessed ground floor plane

  // ---- massing ----
  caja(0, 7.6, 0, 2.6, R, 12.3, 'concreto', 0x55585b);
  caja(0, 7.6, 2.6, 10.3, P, 12.3, 'liso', AZUL);
  caja(0, 3.8, 0, 7.4, 12.3, 14.4, 'concreto', GRIS);

  // party walls and rear finish, with a blue return at the front corner
  pano('izq', 1.6, 12.3, 2.6, 10.3, -0.0, 'concreto', GRIS);
  pano('der', 1.6, 12.3, 2.6, 10.3, 7.6, 'concreto', GRIS);
  pano('fondo', 0, 7.6, 2.6, 10.3, 12.32, 'concreto', GRIS);

  // ---- parapet and roof ----
  caja(0, 7.6, 10.3, 10.8, P, 0.7, 'liso', AZUL);
  caja(0, 0.2, 10.3, 10.8, 0.7, 12.3, 'concreto', GRIS);
  caja(7.4, 7.6, 10.3, 10.8, 0.7, 12.3, 'concreto', GRIS);
  caja(0.2, 7.4, 10.3, 10.8, 12.1, 12.3, 'concreto', GRIS);
  techo(0.2, 7.4, 0.7, 12.1, 10.32, 'concreto', 0x74777a);
  caja(0, 7.6, 10.75, 10.9, 0.3, 0.75, 'liso', AZUL2);
  // skylights on the roof
  for (let i = 0; i < 3; i++) {
    const z = 3 + i * 2.8;
    caja(2.6, 5, 10.3, 10.5, z, z + 1.3, 'metal', 0x9a9fa3);
    techo(2.7, 4.9, z + 0.1, z + 1.2, 10.52, 'vidrio', 0x70808a);
  }
  // rear volume roof edge
  techo(0.1, 3.7, 12.35, 14.3, 7.42, 'concreto', 0x74777a);
  caja(0, 3.8, 7.4, 7.65, 14.25, 14.4, 'concreto', GRIS);
  caja(3.65, 3.8, 7.4, 7.65, 12.3, 14.25, 'concreto', GRIS);
  caja(0, 0.15, 7.4, 7.65, 12.3, 14.25, 'concreto', GRIS);

  // ---- blue pilasters and horizontal bands ----
  caja(0, 0.45, 2.6, 10.75, 0.3, P, 'liso', AZUL);
  caja(1.15, 1.35, 5.1, 10.75, 0.36, P, 'liso', AZUL2);
  caja(7.3, 7.6, 2.6, 10.75, 0.3, P, 'liso', AZUL);
  caja(0.45, 7.3, 2.6, 3.4, 0.2, P, 'liso', AZUL);
  caja(0.45, 7.3, 4.95, 5.1, 0.3, P, 'liso', AZUL2);
  caja(1.35, 7.3, 7.15, 7.3, 0.3, P, 'liso', AZUL2);

  // ---- second floor: dark glazing under the sign ----
  ventana('frente', 0.6, 2.4, 3.5, 4.88, P, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  // white and green graphic on the first pane
  pano('frente', 0.75, 1.4, 3.7, 4.6, 0.42, 'liso', BLANCO);
  pano('frente', 0.85, 1.3, 3.8, 4.05, 0.4, 'liso', 0x6fae3e);
  ventana('frente', 2.75, 4.85, 3.5, 4.88, P, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 5.15, 7.15, 3.5, 4.88, P, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});

  // ---- large gym sign ----
  caja(1.45, 7.2, 5.2, 7.05, 0.32, P, 'metal', AZUL2);
  aviso('frente', 1.5, 7.15, 5.85, 7.0, 0.3, 'SERVIFITNESS', {fondo: 0x234f93, tinta: 0xf4f6f8});
  aviso('frente', 1.5, 7.15, 5.25, 5.82, 0.3, 'www.servifitness.online', {fondo: 0x234f93, tinta: 0xf4f6f8});

  // ---- upper floor windows ----
  rejilla(1.5, 7.15, 7.6, 9.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, P, {vidrio: 0x3a4a57, marco: BLANCO, nx: 2, ny: 2});
    caja(a0, a1, y0 - 0.12, y0 - 0.02, 0.36, P, 'liso', AZUL2);
  }, {margenX: 0.15, margenY: 0.05});

  // ---- fascia signs ----
  aviso('frente', 0.9, 2.5, 2.72, 3.28, 0.18, 'GYM', {fondo: 0x173a70, tinta: 0xffffff});
  pano('frente', 4.1, 5.5, 2.68, 3.32, 0.18, 'liso', 0xa9cf45);
  pano('frente', 4.25, 5.35, 2.92, 3.08, 0.165, 'liso', 0x2d5a32);

  // ---- recessed ground floor ----
  caja(0, 0.4, 0, 2.6, P, R, 'liso', 0x4a4e54);
  caja(2.5, 2.8, 0, 2.6, P, R, 'liso', OSC);
  caja(5.0, 5.25, 0, 2.6, P, R, 'liso', OSC);
  caja(7.3, 7.6, 0, 2.6, P, R, 'liso', OSC);

  // glazed entrance
  ventana('frente', 0.5, 2.4, 0.05, 2.1, R, {vidrio: 0x202a32, marco: 0x3b3f44, nx: 2, ny: 1});
  ventana('frente', 0.5, 2.4, 2.14, 2.55, R, {vidrio: 0x202a32, marco: 0x3b3f44, nx: 2, ny: 1});
  caja(1.33, 1.37, 0.8, 1.4, 1.38, R, 'metal', 0xb9bdc0);
  caja(1.53, 1.57, 0.8, 1.4, 1.38, R, 'metal', 0xb9bdc0);

  // dark roller shutters
  const puertas = [[2.85, 4.95], [5.3, 7.25]];
  for (const [a, b] of puertas) {
    caja(a, b, 0.02, 2.3, 1.42, R, 'metal', OSC);
    for (let k = 0; k < 10; k++) {
      const y = 0.15 + k * 0.21;
      caja(a + 0.05, b - 0.05, y, y + 0.05, 1.39, 1.42, 'metal', 0x41454b);
    }
    caja(a, b, 2.3, 2.6, 1.3, R, 'metal', NEGRO);
  }

  // ---- back ----
  for (let f = 0; f < 3; f++) {
    const y = [1.0, 3.9, 7.9][f];
    ventana('fondo', 4.3, 5.6, y, y + 1.3, 12.32, {vidrio: 0x43525c, marco: 0xc9cccc, nx: 2, ny: 1});
    ventana('fondo', 5.9, 7.2, y, y + 1.3, 12.32, {vidrio: 0x43525c, marco: 0xc9cccc, nx: 2, ny: 1});
  }
  for (let f = 0; f < 2; f++) {
    const y = f === 0 ? 1.2 : 4.6;
    ventana('fondo', 0.9, 2.9, y, y + 1.3, 14.34, {vidrio: 0x43525c, marco: 0xc9cccc, nx: 3, ny: 1, saliente: 0.05});
  }
}
