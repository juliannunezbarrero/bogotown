export const medidas = { ancho: 25, fondo: 6, alto: 4.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe2e2de, GRIS = 0x8b9094, NARANJA = 0xd9592b;
  const OSCURO = 0x2b2f33, CHAPA = 0xa3a8aa, AZUL = 0x2f4f78, REMATE = 0xb9bbb9;

  // ---- Workshop: solid rear volume, recessed bays in front ----
  caja(6.4, 25, 0, 3.9, 1.2, 6, 'liso', BLANCO);
  caja(6.4, 8.2, 0, 3.9, 0.2, 1.2, 'liso', BLANCO);     // left pier
  caja(13.2, 13.6, 0, 3.1, 0.2, 1.2, 'liso', GRIS);     // central pier
  caja(18.6, 25, 0, 3.9, 0.2, 1.2, 'liso', BLANCO);     // right closed section
  caja(8.2, 18.6, 3.1, 3.9, 0.2, 1.2, 'liso', BLANCO);  // lintel

  // Parapets around the metal roof
  caja(6.4, 25, 3.9, 4.5, 0.2, 0.4, 'liso', BLANCO);
  caja(6.4, 6.6, 3.9, 4.5, 0.4, 5.8, 'liso', BLANCO);
  caja(24.8, 25, 3.9, 4.5, 0.4, 5.8, 'liso', BLANCO);
  caja(6.4, 25, 3.9, 4.1, 5.8, 6, 'liso', BLANCO);
  caja(6.4, 25, 4.5, 4.58, 0.14, 0.44, 'metal', REMATE);
  caja(6.4, 6.64, 4.5, 4.58, 0.44, 6, 'metal', REMATE);
  caja(24.76, 25, 4.5, 4.58, 0.44, 6, 'metal', REMATE);
  caja(6.4, 6.6, 4.1, 4.5, 5.8, 6, 'liso', BLANCO);
  caja(24.8, 25, 4.1, 4.5, 5.8, 6, 'liso', BLANCO);

  // Corrugated sheet roof falling toward the back
  inclinado(6.6, 24.8, 4.38, 0.4, 4.1, 5.9, 'metal', CHAPA);
  for (let i = 0; i < 30; i++) {
    const x = 6.9 + i * 0.6;
    inclinado(x, x + 0.12, 4.41, 0.4, 4.13, 5.9, 'metal', 0x858b8e);
  }
  // Translucent roof sheets
  for (let i = 0; i < 3; i++) {
    const x = 9.4 + i * 5.4;
    inclinado(x, x + 0.9, 4.43, 1.2, 4.18, 5.0, 'liso', 0xcfd6d4);
  }

  // Grey painted base
  caja(6.4, 8.2, 0, 1.15, 0.15, 0.2, 'liso', GRIS);
  caja(18.6, 21.9, 0, 1.15, 0.15, 0.2, 'liso', GRIS);
  caja(23.1, 25, 0, 1.15, 0.15, 0.2, 'liso', GRIS);
  pano('der', 0.2, 6, 0, 1.15, 25, 'liso', GRIS);
  pano('izq', 0.2, 4.6, 0, 1.15, 6.4, 'liso', GRIS);

  // ---- Two recessed workshop bays ----
  const vanos = [[8.2, 13.2], [13.6, 18.6]];
  for (let k = 0; k < 2; k++) {
    const a = vanos[k][0], b = vanos[k][1];
    pano('frente', a, b, 0, 3.1, 1.19, 'liso', OSCURO);
    caja(a, b, 0, 0.35, 1.08, 1.2, 'liso', AZUL);
    ventana('frente', a + 0.15, b - 0.15, 0.4, 2.55, 1.17,
      {vidrio: 0x35444f, marco: 0x24282c, grosor: 0.08, nx: 4, ny: 2});
    // Rolled-up shutter housing and side guides
    caja(a, b, 2.72, 3.1, 0.35, 0.75, 'metal', 0x6f7579);
    caja(a, a + 0.09, 0, 2.72, 0.35, 0.5, 'metal', 0x6f7579);
    caja(b - 0.09, b, 0, 2.72, 0.35, 0.5, 'metal', 0x6f7579);
  }

  // ---- Closed section on the right: window and door ----
  ventana('frente', 19.3, 21.4, 1.4, 2.65, 0.2,
    {vidrio: 0x4b5a63, marco: 0x4a4e52, nx: 3, ny: 1});
  caja(19.2, 21.5, 1.27, 1.35, 0.1, 0.2, 'concreto', 0xa9aaa6);
  for (let i = 0; i < 9; i++) {
    const x = 19.45 + i * 0.22;
    caja(x, x + 0.025, 1.35, 2.7, 0.11, 0.14, 'metal', 0x3a3d40);
  }
  caja(19.35, 21.35, 2.68, 2.72, 0.11, 0.2, 'metal', 0x3a3d40);
  caja(21.95, 23.05, 0, 2.35, 0.13, 0.2, 'metal', 0x4a4e52);
  pano('frente', 22.05, 22.95, 0.05, 2.25, 0.12, 'metal', 0x747b80);
  caja(22.8, 22.87, 1.0, 1.2, 0.07, 0.13, 'metal', 0xc0c0c0);

  // ---- Orange sign ----
  caja(8.9, 20.3, 3.15, 4.4, 0.06, 0.2, 'liso', NARANJA);
  aviso('frente', 9.1, 20.1, 3.25, 4.3, 0.045, 'Montallantas', {fondo: NARANJA, tinta: 0xffffff});

  // ---- Set-back white wall on the left, following the lot ----
  caja(0, 2, 0, 4.8, 1.8, 6, 'liso', BLANCO);
  caja(2, 6.4, 0, 4.6, 4.6, 6, 'liso', BLANCO);
  // Oblique corner between the set-back wall and the workshop
  cuad([5.4, 0, 4.6], [6.4, 0, 4.2], [6.4, 4.5, 4.2], [5.4, 4.5, 4.6], 'liso', BLANCO);
  cuad([5.4, 0, 4.59], [6.4, 0, 4.19], [6.4, 1.15, 4.19], [5.4, 1.15, 4.59], 'liso', GRIS);
  cuad([5.4, 4.5, 4.6], [6.4, 4.5, 4.2], [6.4, 4.5, 4.6], [5.4, 4.5, 4.6], 'liso', REMATE);
  // Grey base of the set-back walls
  pano('frente', 0, 2, 0, 1.15, 1.78, 'liso', GRIS);
  pano('der', 1.8, 4.6, 0, 1.15, 2.02, 'liso', GRIS);
  pano('frente', 2, 5.4, 0, 1.15, 4.58, 'liso', GRIS);
  // Copings and roof surfaces
  caja(0, 2.05, 4.8, 4.9, 1.8, 6, 'concreto', REMATE);
  caja(2.05, 6.4, 4.6, 4.7, 4.55, 6, 'concreto', REMATE);
  techo(0.15, 1.9, 1.95, 5.85, 4.92, 'metal', CHAPA);
  techo(2.15, 6.3, 4.7, 5.85, 4.72, 'metal', CHAPA);

  // Downpipes
  caja(6.55, 6.65, 0, 4.4, 0.08, 0.2, 'metal', 0xc9cac7);
  caja(24.75, 24.85, 0, 4.4, 0.08, 0.2, 'metal', 0xc9cac7);

  // ---- Blank party walls with subtle weathered base at the back ----
  pano('fondo', 0, 25, 0, 0.6, 6, 'concreto', 0x9a9c99);
  pano('izq', 1.8, 6, 0, 0.6, 0, 'concreto', 0x9a9c99);
}
