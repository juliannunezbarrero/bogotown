export const medidas = { ancho: 25.9, fondo: 19.8, alto: 9.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e2, BLANCO2 = 0xd2d3d0, LADRILLO = 0xa4523c, AZUL = 0x3f8fb5;
  const GRIS = 0xb9b7b0, GRIS2 = 0xa3a19a, NAVY = 0x1f3672, VID = 0x2b3136, VIDN = 0x15181b;
  const MBL = 0xe9e9e6, TEJA = 0xa9633f, CHAPA = 0xb4b8b9, ROSA = 0xf48b93, CREMA = 0xd9cfc4;

  // ===== 1. White three-storey volume (left) =====
  caja(0, 4.2, 0, 9.6, 5.75, 19.5, 'liso', BLANCO);
  caja(4.2, 6.2, 0, 9.6, 1.15, 19.5, 'liso', BLANCO);
  // parapet
  caja(0, 4.2, 9.6, 9.9, 5.75, 5.95, 'liso', BLANCO);
  caja(4.2, 6.2, 9.6, 9.9, 1.15, 1.35, 'liso', BLANCO);
  caja(4.2, 4.4, 9.6, 9.9, 1.35, 5.95, 'liso', BLANCO);
  caja(6.0, 6.2, 9.6, 9.9, 1.35, 19.5, 'liso', BLANCO);
  caja(0, 0.2, 9.6, 9.9, 5.95, 19.5, 'liso', BLANCO);
  caja(0.2, 6.0, 9.6, 9.9, 19.3, 19.5, 'liso', BLANCO);
  techo(0.2, 6.0, 5.95, 19.3, 9.62, 'concreto', 0x8f8f8b);
  // window bands
  ventana('frente', 0.25, 4.0, 4.05, 5.65, 5.75, {vidrio: VID, marco: 0x55595c, nx: 4, ny: 1});
  ventana('frente', 0.25, 4.0, 7.0, 8.7, 5.75, {vidrio: VID, marco: 0x55595c, nx: 4, ny: 1});
  ventana('frente', 4.5, 5.6, 3.9, 5.65, 1.15, {vidrio: VID, marco: 0x2c2e30, nx: 2, ny: 1});
  ventana('frente', 4.5, 5.6, 6.9, 8.65, 1.15, {vidrio: VID, marco: 0x2c2e30, nx: 2, ny: 1});
  // glazed ground floor with blue graphics
  caja(0, 4.2, 2.75, 3.1, 5.72, 5.75, 'liso', 0x4b4d4e);
  ventana('frente', 0.15, 4.05, 0.05, 2.7, 5.75, {vidrio: 0x6f7f86, marco: 0xc9cccc, nx: 4, ny: 1});
  pano('frente', 0.25, 1.05, 0.3, 2.3, 5.7, 'liso', 0x7fb2d6);
  pano('frente', 1.2, 2.0, 0.3, 2.3, 5.7, 'liso', 0xdde5ea);
  for (let k = 0; k < 5; k++) pano('frente', 1.28, 1.92, 0.45 + k * 0.37, 0.62 + k * 0.37, 5.68, 'liso', 0x8fb6cf);
  // black side door
  caja(4.35, 5.5, 0, 2.6, 1.1, 1.15, 'liso', 0x1c1e20);
  ventana('frente', 4.45, 5.4, 0.05, 2.5, 1.1, {vidrio: VIDN, marco: 0x111213, nx: 1, ny: 1});
  pano('frente', 5.72, 5.95, 1.3, 1.6, 1.13, 'liso', 0x2a2c2e);
  // rear and left side
  for (let f = 0; f < 3; f++) {
    const y = 0.95 + f * 3.0;
    ventana('fondo', 0.6, 2.6, y, y + 1.4, 19.5, {vidrio: VID, marco: 0x55595c, nx: 2});
    ventana('fondo', 3.6, 5.6, y, y + 1.4, 19.5, {vidrio: VID, marco: 0x55595c, nx: 2});
  }

  // ===== 2. Matteo Carcassi music academy (brick, two storeys) =====
  const A = 6.2, B = 16.65;
  caja(A, B, 0, 2.85, 1.6, 14.75, 'ladrillo', LADRILLO);
  caja(A, B, 2.85, 5.5, 1.1, 14.75, 'ladrillo', LADRILLO);
  caja(A, 8.45, 0, 5.5, 14.75, 19.5, 'ladrillo', LADRILLO);
  caja(12.95, B, 0, 5.5, 14.75, 19.75, 'ladrillo', LADRILLO);
  techo(A, 8.45, 14.75, 19.5, 5.52, 'concreto', 0x8f8d88);
  techo(12.95, B, 14.75, 19.75, 5.52, 'concreto', 0x8f8d88);
  // ground-floor brick piers
  caja(A, 9.1, 0, 2.85, 1.1, 1.6, 'ladrillo', LADRILLO);
  caja(14.95, B, 0, 2.85, 1.1, 1.6, 'ladrillo', LADRILLO);
  // blue bands
  caja(A, B, 5.36, 5.7, 0.7, 1.2, 'liso', AZUL);
  caja(A, B, 2.82, 3.14, 0.6, 1.1, 'liso', AZUL);
  pano('frente', A, B, 5.64, 5.7, 0.68, 'liso', 0x86bdd2);
  // corrugated sheet roof
  inclinado(A, B, 5.66, 1.0, 6.1, 7.9, 'metal', CHAPA);
  cuad([A, 6.1, 7.9], [B, 6.1, 7.9], [B, 5.5, 14.75], [A, 5.5, 14.75], 'metal', CHAPA);
  // brick chimney by the white wall
  caja(6.35, 6.95, 5.5, 7.0, 3.6, 4.2, 'ladrillo', 0x8c4a37);
  caja(6.28, 7.02, 7.0, 7.1, 3.53, 4.27, 'concreto', 0x77706a);
  // upper windows with white grilles
  ventana('frente', 7.2, 8.68, 4.12, 5.3, 1.1, {vidrio: VID, marco: MBL, nx: 5, ny: 4});
  ventana('frente', 8.72, 14.45, 4.12, 5.3, 1.1, {vidrio: 0x34445c, marco: MBL, nx: 8, ny: 1});
  ventana('frente', 14.5, 15.8, 4.12, 5.3, 1.1, {vidrio: VID, marco: MBL, nx: 4, ny: 4});
  // pink banner
  caja(8.7, 14.45, 4.15, 5.12, 0.96, 1.1, 'liso', ROSA);
  aviso('frente', 8.75, 14.4, 4.55, 5.1, 0.94, 'CURSO DE VACACIONES', {fondo: ROSA, tinta: 0x2b2a86});
  aviso('frente', 8.75, 14.4, 4.17, 4.54, 0.94, 'GUITARRA - PIANO - BATERÍA - VIOLÍN', {fondo: ROSA, tinta: 0x2b2a86});
  // main sign
  caja(7.25, 15.85, 3.17, 4.06, 0.86, 1.1, 'liso', CREMA);
  aviso('frente', 7.9, 15.2, 3.2, 3.8, 0.84, 'MATTEO CARCASSI', {fondo: CREMA, tinta: 0x27265c});
  aviso('frente', 8.4, 11.0, 3.8, 4.03, 0.84, 'Academia de Música', {fondo: CREMA, tinta: 0x5a2036});
  cuad([7.35, 3.6, 0.83], [7.6, 3.4, 0.83], [7.85, 3.75, 0.83], [7.6, 3.95, 0.83], 'liso', 0x8d8a92);
  cuad([15.25, 3.75, 0.83], [15.5, 3.4, 0.83], [15.75, 3.6, 0.83], [15.5, 3.95, 0.83], 'liso', 0x8d8a92);
  // ground-floor window with grille
  ventana('frente', 7.6, 8.92, 0.8, 2.7, 1.1, {vidrio: VID, marco: MBL, nx: 5, ny: 6});
  // recessed dark glazed entrance
  ventana('frente', 9.2, 11.9, 0.03, 2.75, 1.6, {vidrio: VIDN, marco: MBL, nx: 6, ny: 1});
  aviso('frente', 9.7, 11.4, 2.05, 2.4, 1.52, 'MATTEO CARCASSI', {fondo: 0x25282b, tinta: 0xe8e4da});
  // white metal folding doors
  caja(12.0, 14.95, 0, 2.82, 1.5, 1.6, 'metal', MBL);
  for (let k = 0; k < 4; k++) {
    const x = 12.1 + k * 0.71;
    ventana('frente', x + 0.07, x + 0.62, 0.95, 2.5, 1.5, {vidrio: VID, marco: 0xf2f2ef, grosor: 0.05, nx: 3, ny: 5});
    pano('frente', x + 0.07, x + 0.62, 0.12, 0.82, 1.48, 'liso', 0xd6d7d4);
    if (k) caja(x - 0.03, x, 0.03, 2.7, 1.46, 1.5, 'metal', 0xb9bbb9);
  }
  // rear
  for (let f = 0; f < 2; f++) {
    const y = 1.0 + f * 2.8;
    ventana('fondo', 6.7, 8.0, y, y + 1.2, 19.5, {vidrio: VID, marco: MBL, nx: 2});
    ventana('fondo', 9.3, 12.1, y, y + 1.2, 14.75, {vidrio: VID, marco: MBL, nx: 4});
    ventana('fondo', 13.7, 15.9, y, y + 1.2, 19.75, {vidrio: VID, marco: MBL, nx: 3});
  }

  // ===== 3. M@icrotel (textured grey, two storeys) =====
  const C = 16.65, D = 25.9;
  caja(C, D, 0, 2.9, 1.1, 19.75, 'concreto', GRIS);
  caja(C, D, 2.9, 6.0, 0.5, 19.75, 'concreto', GRIS);
  caja(C, 17.15, 0, 2.9, 0.72, 1.1, 'concreto', GRIS);
  caja(20.85, 21.6, 0, 2.9, 0.72, 1.1, 'concreto', GRIS);
  caja(25.15, D, 0, 2.9, 0.72, 1.1, 'concreto', GRIS);
  caja(17.15, 20.85, 2.65, 2.9, 0.72, 1.1, 'concreto', GRIS);
  caja(21.6, 25.15, 2.65, 2.9, 0.72, 1.1, 'concreto', GRIS);
  caja(C, D, 2.86, 2.96, 0.44, 0.75, 'concreto', GRIS2);
  // navy sign box across the full front
  caja(C - 0.05, D, 5.36, 6.36, 0.1, 0.6, 'liso', NAVY);
  aviso('frente', 18.9, 23.7, 5.42, 6.3, 0.08, 'm@icrotel', {fondo: NAVY, tinta: 0xdfe3ea});
  // large dark upper windows
  ventana('frente', 17.3, 20.75, 3.72, 5.32, 0.5, {vidrio: VIDN, marco: 0x2a2c2f, nx: 3, ny: 1});
  ventana('frente', 21.7, 25.2, 3.72, 5.32, 0.5, {vidrio: VIDN, marco: 0x2a2c2f, nx: 3, ny: 1});
  // air-conditioning unit
  caja(16.85, 17.2, 5.02, 5.3, 0.25, 0.5, 'metal', 0xd4d4cf);
  // garage roller shutter
  caja(17.15, 20.85, 0, 2.65, 1.02, 1.1, 'metal', 0x5d6265);
  for (let k = 1; k < 12; k++) pano('frente', 17.15, 20.85, k * 0.22, k * 0.22 + 0.03, 1.0, 'metal', 0x474b4e);
  // dark glazed entrance
  ventana('frente', 21.6, 25.15, 0.03, 2.65, 1.1, {vidrio: VIDN, marco: 0x1c1d1f, nx: 4, ny: 1});
  pano('frente', 21.95, 22.2, 2.2, 2.45, 1.02, 'liso', 0xc9c6a0);
  pano('frente', 24.55, 24.8, 2.2, 2.45, 1.02, 'liso', 0xc9c6a0);
  // roof: deck, parapets and tiled raised part
  techo(C, D, 0.6, 19.75, 6.02, 'concreto', 0x8b8984);
  caja(C, C + 0.18, 6.0, 6.25, 0.6, 19.75, 'concreto', GRIS2);
  caja(D - 0.18, D, 6.0, 6.25, 0.6, 19.75, 'concreto', GRIS2);
  caja(C + 0.18, D - 0.18, 6.0, 6.25, 19.57, 19.75, 'concreto', GRIS2);
  caja(19.6, 23.4, 6.0, 6.8, 3.2, 8.2, 'liso', 0xcfc8ba);
  inclinado(19.45, 23.55, 6.75, 3.0, 7.5, 5.6, 'ladrillo', TEJA);
  cuad([19.45, 7.5, 5.6], [23.55, 7.5, 5.6], [23.55, 6.75, 8.4], [19.45, 6.75, 8.4], 'ladrillo', TEJA);
  for (const x of [19.6, 23.4]) {
    cuad([x, 6.78, 3.2], [x, 7.46, 5.5], [x, 7.46, 5.7], [x, 6.78, 8.2], 'liso', 0xcfc8ba);
  }
  // rear
  for (let f = 0; f < 2; f++) {
    const y = 1.0 + f * 2.9;
    rejilla(17.2, 25.4, y, y + 1.3, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.3, a1 - 0.3, y0, y1, 19.75, {vidrio: VID, marco: 0x3a3c3e, nx: 2});
    });
  }
}
