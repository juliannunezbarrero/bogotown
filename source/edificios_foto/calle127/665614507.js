export const medidas = { ancho: 12.0, fondo: 32.1, alto: 7.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9b9ea3, GRIS2 = 0x8b8e93, JUNTA = 0x55585c, BLANCO = 0xe4e3df;
  const OSCURO = 0x2b2c2e, LADR = 0xa5694a, VID = 0x3a474c, MARCO = 0x3c3f42;
  const ALU = 0xb9bcbe, ROJO = 0xa3262b, LOSA = 0x85857f;
  const S = 3.6;   // underside of the panelled fascia
  const R = 6.95;  // front roof level
  const T = 7.3;   // front parapet

  // ---------- FRONT VOLUME: panelled fascia ----------
  caja(0, 11.96, S, R, 0, 6, 'metal', GRIS);
  caja(0, 9, S, R, 6, 9, 'liso', BLANCO);
  techo(0.2, 11.7, 0.2, 8.8, R + 0.01, 'concreto', LOSA);
  // parapets
  caja(0, 11.96, R, T, 0, 0.2, 'metal', GRIS);
  caja(11.76, 11.96, R, T, 0.2, 6, 'metal', GRIS);
  caja(0, 0.2, R, T, 0.2, 9, 'liso', BLANCO);
  caja(0.2, 9, R, T, 8.8, 9, 'liso', BLANCO);
  // coping
  caja(0, 12, T, 7.35, -0.04, 0.24, 'metal', GRIS2);
  caja(11.72, 12, T, 7.35, 0.24, 6, 'metal', GRIS2);

  // panel joints, front
  const filas = [4.83, 6.07];
  for (const y of filas) {
    pano('frente', 0, 11.96, y - 0.015, y + 0.015, -0.012, 'liso', JUNTA);
    pano('der', 0, 6, y - 0.015, y + 0.015, 11.975, 'liso', JUNTA);
  }
  for (let i = 1; i < 6; i++) {
    pano('frente', i * 2 - 0.015, i * 2 + 0.015, S, T, -0.012, 'liso', JUNTA);
  }
  for (let i = 1; i < 3; i++) {
    pano('der', i * 2 - 0.015, i * 2 + 0.015, S, T, 11.975, 'liso', JUNTA);
  }
  // bottom edge trim
  caja(0, 11.96, S - 0.06, S, 0, 0.12, 'metal', GRIS2);

  // projecting illuminated sign
  caja(6.3, 10.8, 4.75, 5.95, -0.25, 0, 'metal', 0xc3c5c9);
  caja(6.25, 10.85, 4.69, 4.75, -0.28, 0, 'metal', GRIS2);
  aviso('frente', 6.4, 10.7, 4.85, 5.85, -0.27, 'Servicio-Repuestos', {fondo: 0xc3c5c9, tinta: 0x44474b});

  // soffit
  cuad([0, S - 0.01, 0.12], [11.96, S - 0.01, 0.12], [11.96, S - 0.01, 6], [0, S - 0.01, 6], 'liso', 0x57595b);

  // ---------- GROUND FLOOR: recessed workshop entrance ----------
  caja(0, 0.2, 0, S, 0.4, 9, 'liso', BLANCO);
  caja(0.2, 7.1, 0, S, 6, 9, 'liso', OSCURO);
  techo(0.2, 7.1, 0.6, 6, 0.02, 'concreto', 0x6a6964);
  caja(0.2, 7.1, 3.3, S, 0.7, 0.9, 'metal', 0x4a4d50);
  // interior side walls in shadow
  pano('der', 0.9, 6, 0, S, 0.215, 'liso', 0x4a4b4c);
  pano('izq', 1.05, 6, 0, S, 7.085, 'liso', 0x5a5b5c);
  // back of the entrance: glazed boutique and dark bays
  ventana('frente', 0.5, 3.9, 0.1, 2.15, 6, {vidrio: 0x2b3438, marco: 0x6d7174, nx: 3, ny: 1});
  aviso('frente', 1.7, 3.5, 2.25, 3.15, 5.97, 'BOUTIQUE', {fondo: 0xe9e6e2, tinta: 0xb3262a});
  pano('frente', 4.5, 6.8, 0, 2.9, 5.98, 'liso', 0x1b1c1e);
  caja(4.05, 4.35, 0, S, 5.6, 6, 'liso', 0xb9b8b4);
  // ceiling beams
  caja(0.2, 7.1, 3.3, S, 2.6, 2.8, 'metal', 0x65686a);
  caja(0.2, 7.1, 3.3, S, 4.4, 4.6, 'metal', 0x65686a);

  // glass door leaf on the left
  caja(0.2, 1.25, 0, 3.3, 0.74, 0.84, 'metal', ALU);
  ventana('frente', 0.28, 1.17, 0.12, 3.2, 0.74, {vidrio: 0x4a6660, marco: ALU, grosor: 0.08, nx: 2, ny: 1});

  // folded metal leaf on the right of the opening
  caja(6.15, 7.1, 0, 3.3, 0.78, 0.88, 'metal', 0xaeb3b2);
  pano('frente', 6.61, 6.64, 0.05, 3.25, 0.765, 'liso', 0x777c7c);
  cuad([6.15, 0, 0.88], [5.85, 0, 1.75], [5.85, 3.3, 1.75], [6.15, 3.3, 0.88], 'metal', 0x9da3a2);

  // white wall block
  caja(7.1, 9, 0, S, 0.5, 9, 'liso', BLANCO);
  pano('frente', 7.1, 9, 0, 0.15, 0.485, 'liso', 0x9a9994);
  pano('frente', 7.65, 7.9, 2.35, 2.5, 0.485, 'liso', 0x55585c);

  // ---------- RECESSED CORNER SHOWROOM ----------
  caja(9, 11.7, 0, S, 2.2, 6, 'liso', 0x5b5e60);
  ventana('frente', 9.05, 11.65, 0.15, 3.4, 2.2, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('der', 2.3, 5.95, 0.15, 3.4, 11.7, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  caja(11.3, 11.7, 0, S, 0.5, 0.9, 'liso', ROJO);

  // ---------- BRICK SECTION (right side) ----------
  caja(9, 11.9, 0, T, 6, 9, 'ladrillo', LADR);
  techo(9, 11.9, 6, 9, T + 0.01, 'concreto', LOSA);
  ventana('der', 6.4, 7.3, 4.0, 6.3, 11.9, {vidrio: 0x30383c, marco: MARCO, ny: 3});
  ventana('der', 7.8, 8.7, 4.0, 6.3, 11.9, {vidrio: 0x30383c, marco: MARCO, ny: 3});

  // ---------- REAR WHITE VOLUME ----------
  const RB = 6.55, TB = 6.95;
  caja(0, 11.9, 0, RB, 9, 32, 'liso', BLANCO);
  techo(0.2, 11.7, 9, 31.8, RB + 0.01, 'concreto', 0x8f8f8a);
  caja(0, 0.2, RB, TB, 9, 32, 'liso', BLANCO);
  caja(11.7, 11.9, RB, TB, 9, 32, 'liso', BLANCO);
  caja(0.2, 11.7, RB, TB, 31.8, 32, 'liso', BLANCO);
  // low rooflights
  for (let k = 0; k < 4; k++) {
    const z = 11.5 + k * 5;
    caja(2.5, 9.5, RB, 6.8, z, z + 1.6, 'metal', 0xa9adaf);
    techo(2.65, 9.35, z + 0.15, z + 1.45, 6.815, 'vidrio', 0x8fa3a8);
  }

  // side facade: small windows on two storeys
  for (let k = 0; k < 7; k++) {
    const z = 10.2 + k * 3.1;
    ventana('der', z, z + 1.05, 4.25, 5.55, 11.9, {vidrio: 0x3b4549, marco: 0x4a4d50, nx: 2});
    if (k !== 5) {
      ventana('der', z + 0.1, z + 0.95, 1.75, 2.65, 11.9, {vidrio: 0x3b4549, marco: 0x4a4d50, nx: 2});
    }
  }
  // side service door and base band
  caja(11.9, 11.95, 0, 2.3, 25.7, 26.7, 'metal', 0x6f7375);
  pano('der', 9, 25.7, 0, 0.45, 11.915, 'liso', 0xa39f97);
  pano('der', 26.7, 32, 0, 0.45, 11.915, 'liso', 0xa39f97);

  // rear facade
  for (let k = 0; k < 4; k++) {
    const x = 1.1 + k * 2.75;
    ventana('fondo', x, x + 1.4, 4.2, 5.5, 32, {vidrio: 0x3b4549, marco: 0x4a4d50, nx: 2});
    if (k > 1) {
      ventana('fondo', x, x + 1.4, 1.4, 2.6, 32, {vidrio: 0x3b4549, marco: 0x4a4d50, nx: 2});
    }
  }
  caja(1.1, 4.1, 0, 2.8, 32, 32.05, 'metal', 0x85898b);
}
