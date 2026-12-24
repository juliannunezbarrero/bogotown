export const medidas = { ancho: 8, fondo: 12.8, alto: 10.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x5a332b, BROSC = 0x46291f, BLANCO = 0xdedfdb, GRIS = 0x3c4045,
        CONC = 0x8d8880, VID = 0x55626a, NEGRO = 0x1e1d1e, PARED = 0x7d5444;

  // ---------- main volumes ----------
  caja(0, 8, 0, 3.0, 0.3, 12.8, 'ladrillo', BR);
  caja(0, 8, 2.75, 5.85, 0, 12.8, 'ladrillo', BR);
  caja(0, 0.22, 0, 2.75, 0, 0.3, 'ladrillo', BR);
  caja(7.8, 8, 0, 2.75, 0, 0.3, 'ladrillo', BR);
  caja(5.35, 5.7, 0, 2.75, 0, 0.3, 'ladrillo', BR);
  caja(0.22, 5.35, 0, 0.12, 0.12, 0.3, 'concreto', CONC);

  // ---------- ground floor ----------
  // roller shutters
  for (const [a, b] of [[0.35, 2.05], [3.65, 5.25]]) {
    pano('frente', a, b, 0.12, 2.6, 0.28, 'metal', 0xa9acab);
    for (let i = 1; i < 12; i++) {
      const y = 0.12 + i * 0.205;
      caja(a, b, y, y + 0.03, 0.24, 0.3, 'metal', 0x858988);
    }
    caja(a - 0.05, a + 0.03, 0.1, 2.66, 0.2, 0.3, 'metal', BLANCO);
    caja(b - 0.03, b + 0.05, 0.1, 2.66, 0.2, 0.3, 'metal', BLANCO);
  }
  // glazed shop entrance
  ventana('frente', 2.2, 3.5, 0.12, 2.6, 0.3, {vidrio: 0x354047, marco: BLANCO, nx: 2, ny: 2});
  // window and white grille door on the right
  ventana('frente', 5.85, 6.7, 1.0, 2.5, 0.3, {vidrio: VID, marco: BLANCO, nx: 3, ny: 3});
  ventana('frente', 6.85, 7.7, 0.02, 2.6, 0.3, {vidrio: VID, marco: BLANCO, nx: 4, ny: 5, grosor: 0.08});
  pano('frente', 6.93, 7.62, 0.08, 0.85, 0.25, 'metal', BLANCO);

  // ---------- EXPOCARNES sign ----------
  caja(0.15, 5.6, 2.62, 3.72, -0.14, 0.02, 'metal', 0xc9d2bd);
  aviso('frente', 0.95, 4.75, 3.12, 3.68, -0.16, 'EXPOCARNES', {fondo: 0xdde5d0, tinta: 0x17211b});
  aviso('frente', 0.95, 4.75, 2.68, 3.12, -0.16, 'Frutas Verduras y Abarrotes', {fondo: 0xd0dfb9, tinta: 0x2f7a3a});
  pano('frente', 0.2, 0.9, 2.68, 3.66, -0.16, 'liso', 0x6f9c4c);
  pano('frente', 0.34, 0.7, 2.85, 3.4, -0.175, 'liso', 0xd9b545);
  pano('frente', 4.8, 5.54, 2.68, 3.66, -0.16, 'liso', 0x1d3a35);
  pano('frente', 4.93, 5.4, 2.95, 3.4, -0.175, 'liso', 0xbccfc4);

  // ---------- second floor ----------
  const Y0 = 3.92, Y1 = 5.45;
  const cortina = 0xaeb4b0;
  // left wide window: side sashes and central panes
  ventana('frente', 0.35, 3.6, Y0, Y1, 0, {vidrio: cortina, marco: BLANCO, nx: 5, ny: 1, grosor: 0.08});
  ventana('frente', 3.87, 4.6, 4.2, Y1, 0, {vidrio: 0x87908f, marco: BLANCO, nx: 1, ny: 2});
  ventana('frente', 4.95, 7.7, Y0, Y1, 0, {vidrio: cortina, marco: BLANCO, nx: 4, ny: 1, grosor: 0.08});
  caja(0.28, 3.67, Y0 - 0.1, Y0, -0.09, 0.02, 'concreto', CONC);
  caja(3.8, 4.67, 4.1, 4.2, -0.09, 0.02, 'concreto', CONC);
  caja(4.88, 7.77, Y0 - 0.1, Y0, -0.09, 0.02, 'concreto', CONC);

  // terrace slab edge
  caja(0, 8, 5.75, 5.95, -0.12, 12.8, 'concreto', 0x51382f);

  // ---------- third floor: covered open terrace ----------
  caja(0, 8, 5.95, 8.2, 3.0, 11.2, 'ladrillo', BROSC);
  pano('frente', 0.1, 7.9, 5.96, 8.18, 2.98, 'liso', 0x30282a);
  ventana('frente', 0.7, 2.6, 6.9, 7.9, 2.97, {vidrio: 0x323c42, marco: 0x77736d, nx: 3});
  ventana('frente', 3.2, 4.1, 5.98, 7.95, 2.97, {vidrio: 0x2a3237, marco: 0x77736d, ny: 2});
  ventana('frente', 5.0, 7.0, 6.9, 7.9, 2.97, {vidrio: 0x323c42, marco: 0x77736d, nx: 3});
  // low brick parapet, piers and side walls
  caja(0, 8, 5.95, 6.12, 0, 0.16, 'ladrillo', BR);
  caja(0, 0.15, 5.95, 6.75, 0.16, 3.0, 'ladrillo', BR);
  caja(7.85, 8, 5.95, 8.2, 0, 3.0, 'ladrillo', BR);
  caja(2.95, 3.55, 5.95, 6.8, 0, 0.18, 'ladrillo', BR);
  caja(4.35, 4.7, 5.95, 6.8, 0, 0.18, 'ladrillo', BR);
  caja(7.5, 7.86, 5.95, 6.8, 0, 0.18, 'ladrillo', BR);
  // white railings
  baranda('frente', 0.2, 2.95, 6.12, 0.06, {alto: 0.6, color: 0xe8e8e4, cada: 0.17});
  baranda('frente', 3.55, 4.35, 6.12, 0.06, {alto: 0.6, color: 0xe8e8e4, cada: 0.17});
  baranda('frente', 4.7, 7.5, 6.12, 0.06, {alto: 0.6, color: 0xe8e8e4, cada: 0.17});
  // beige panel behind the railing at right
  caja(6.75, 7.86, 5.95, 7.2, 0.35, 0.42, 'liso', 0x8f755b);
  // posts
  caja(0.06, 0.18, 5.95, 8.2, 0.02, 0.14, 'metal', BLANCO);
  caja(3.6, 3.72, 5.95, 8.2, 0.02, 0.14, 'metal', BLANCO);
  caja(7.72, 7.84, 5.95, 8.2, 0.02, 0.14, 'metal', 0x5b5552);

  // terrace roof
  caja(0, 8, 8.2, 8.36, -0.35, 11.4, 'metal', 0x37383a);
  caja(0, 8, 8.26, 8.4, -0.42, -0.33, 'metal', 0xb9bab6);
  techo(0, 8, -0.33, 11.4, 8.375, 'metal', 0x73767a);
  for (let i = 1; i < 16; i++) {
    caja(i * 0.5 - 0.02, i * 0.5 + 0.02, 8.36, 8.41, -0.3, 11.35, 'metal', 0x62666a);
  }

  // ---------- grey rooftop room, set back on the left ----------
  caja(0.12, 4.2, 8.36, 10.8, 1.5, 9.5, 'liso', GRIS);
  caja(0.04, 4.28, 10.8, 10.92, 1.42, 9.58, 'metal', 0x292c30);
  techo(0.06, 4.26, 1.44, 9.56, 10.935, 'metal', 0x676b6e);
  ventana('frente', 0.6, 1.8, 9.2, 10.15, 1.5, {vidrio: 0x5a594f, marco: 0xa39a83, nx: 2});
  ventana('frente', 2.55, 3.8, 9.2, 10.15, 1.5, {vidrio: 0x5a594f, marco: 0xa39a83, nx: 2});
  ventana('der', 3.5, 4.8, 9.2, 10.15, 4.2, {vidrio: VID, marco: 0xa39a83, nx: 2});
  ventana('fondo', 1.3, 2.9, 9.2, 10.15, 9.5, {vidrio: VID, marco: 0xa39a83, nx: 2});
  // panel joints
  for (const x of [1.15, 2.18, 3.2]) {
    pano('frente', x - 0.012, x + 0.012, 8.42, 9.1, 1.485, 'liso', 0x2b2e32);
    pano('frente', x - 0.012, x + 0.012, 10.25, 10.8, 1.485, 'liso', 0x2b2e32);
  }

  // ---------- party walls (blank, rendered bands) ----------
  for (const y of [2.85, 5.75]) {
    pano('izq', 0.3, 12.8, y, y + 0.2, 0, 'concreto', CONC);
    pano('der', 0.3, 12.8, y, y + 0.2, 8, 'concreto', CONC);
  }

  // ---------- back ----------
  pano('fondo', 0, 8, 0, 5.75, 12.8, 'ladrillo', PARED);
  ventana('fondo', 0.8, 2.5, 3.95, 5.3, 12.74, {vidrio: VID, marco: BLANCO, nx: 2, saliente: 0.05});
  ventana('fondo', 3.6, 4.4, 4.3, 5.3, 12.74, {vidrio: VID, marco: BLANCO, saliente: 0.05});
  ventana('fondo', 5.5, 7.2, 3.95, 5.3, 12.74, {vidrio: VID, marco: BLANCO, nx: 2, saliente: 0.05});
  ventana('fondo', 1.0, 2.6, 6.9, 7.9, 11.2, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 5.4, 7.0, 6.9, 7.9, 11.2, {vidrio: VID, marco: BLANCO, nx: 2});
  // rear terrace parapet
  caja(0, 8, 5.95, 6.75, 12.62, 12.78, 'ladrillo', PARED);
  caja(0, 0.15, 5.95, 6.75, 11.2, 12.62, 'ladrillo', PARED);
  caja(7.85, 8, 5.95, 6.75, 11.2, 12.62, 'ladrillo', PARED);

  // water tank on the roof
  caja(5.6, 6.8, 8.36, 8.6, 7.6, 8.8, 'concreto', CONC);
  caja(5.7, 6.7, 8.6, 9.6, 7.7, 8.7, 'liso', NEGRO);
}
