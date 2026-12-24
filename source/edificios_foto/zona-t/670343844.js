export const medidas = { ancho: 10.0, fondo: 12.6, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const navy = 0x2b2a3d, navyOsc = 0x222131, navyCol = 0x302f43;
  const claro = 0xb9bab8, gris = 0x8d8d8a, negro = 0x17181c;
  const vid = 0x39434a, vidOsc = 0x252c31, blanco = 0xd9dad8;
  const R = 0.6; // depth of the facade recesses

  // ---------- main volumes ----------
  caja(0, 7.9, 0, 8.2, R, 12.5, 'liso', gris);
  caja(7.9, 9.9, 0, 8.2, R, 10.5, 'liso', gris);

  // ---------- facade frame ----------
  caja(0, 0.45, 0, 8.2, 0, R, 'liso', navyCol);
  caja(6.15, 6.75, 0, 8.2, 0, R, 'liso', navyCol);
  caja(9.5, 9.98, 0, 8.2, 0, R, 'liso', navyCol);
  // bands between piers
  caja(0.45, 6.15, 2.8, 3.9, 0.03, R, 'liso', navy);
  caja(6.75, 9.5, 2.8, 3.9, 0.03, R, 'liso', navy);
  caja(0.45, 6.15, 6.4, 8.2, 0.03, R, 'liso', navy);
  caja(6.75, 9.5, 6.4, 8.2, 0.03, R, 'liso', navy);
  // solid panel above the entrance
  caja(6.75, 9.5, 3.9, 6.4, 0.1, R, 'liso', navy);

  // fine vertical ribs of the cladding
  for (let i = 0; i < 28; i++) {
    const x = 0.55 + i * 0.2;
    caja(x, x + 0.04, 2.82, 3.88, 0.005, 0.03, 'liso', navyOsc);
    caja(x, x + 0.04, 6.42, 8.18, 0.005, 0.03, 'liso', navyOsc);
  }
  for (let i = 0; i < 13; i++) {
    const x = 6.88 + i * 0.2;
    caja(x, x + 0.04, 2.82, 3.88, 0.005, 0.03, 'liso', navyOsc);
    caja(x, x + 0.04, 6.42, 8.18, 0.005, 0.03, 'liso', navyOsc);
  }

  // ---------- ground floor: large shopfront ----------
  caja(0.45, 6.15, 0, 0.12, 0.3, R, 'concreto', 0x77756f);
  caja(0.45, 1.0, 0.12, 2.8, 0.35, R, 'liso', claro);
  caja(5.95, 6.15, 0.12, 2.8, 0.35, R, 'liso', claro);
  ventana('frente', 1.0, 5.95, 0.12, 2.8, R, {vidrio: vidOsc, marco: negro, grosor: 0.06, saliente: 0.06, nx: 4, ny: 1});
  aviso('frente', 1.75, 3.35, 1.55, 2.05, 0.52, 'Blow Dry', {fondo: vidOsc, tinta: 0x9a9da0});
  caja(1.75, 3.35, 1.55, 2.05, 0.53, R, 'liso', vidOsc);

  // ---------- ground floor: entrance bay ----------
  caja(6.75, 9.5, 0, 0.1, 0.25, R, 'concreto', 0x77756f);
  // gridded door and side light
  ventana('frente', 6.8, 7.45, 0.1, 2.75, R, {vidrio: 0x8d9799, marco: negro, grosor: 0.08, saliente: 0.08, nx: 1, ny: 4});
  ventana('frente', 7.45, 8.2, 0.1, 2.75, R, {vidrio: 0x9ca5a6, marco: negro, grosor: 0.08, saliente: 0.1, nx: 1, ny: 4});
  caja(8.04, 8.09, 1.0, 1.5, 0.44, R, 'metal', blanco);
  // fixed glass with logo
  ventana('frente', 8.2, 9.45, 0.1, 2.75, R, {vidrio: vid, marco: negro, grosor: 0.07, saliente: 0.06, nx: 1, ny: 1});
  caja(8.32, 9.33, 1.6, 2.05, 0.53, R, 'liso', vid);
  aviso('frente', 8.32, 9.33, 1.6, 2.05, 0.52, 'Blow Dry', {fondo: vid, tinta: 0x15171a});

  // ---------- second floor ----------
  caja(5.65, 6.15, 3.9, 6.4, 0.35, R, 'liso', claro);
  ventana('frente', 0.45, 5.65, 3.9, 6.4, R, {vidrio: vid, marco: negro, grosor: 0.07, saliente: 0.07, nx: 3, ny: 1});
  caja(0.45, 6.15, 3.9, 3.96, 0.0, R, 'liso', navyOsc);
  // white lettering on the solid panel
  aviso('frente', 7.15, 9.1, 4.85, 5.4, 0.085, 'BLOW DRY', {fondo: navy, tinta: 0xf0f0f0});

  // spotlights on the upper band
  for (const x of [2.9, 5.2]) {
    caja(x - 0.03, x + 0.03, 7.5, 7.56, -0.5, 0.03, 'metal', negro);
    caja(x - 0.09, x + 0.09, 7.42, 7.64, -0.02, 0.03, 'metal', negro);
    caja(x - 0.2, x + 0.2, 7.34, 7.5, -0.68, -0.4, 'metal', 0x25262b);
    pano('frente', x - 0.16, x + 0.16, 7.37, 7.47, -0.69, 'liso', 0xc9c8bd);
  }

  // ---------- top: parapet cap and set-back clerestory ----------
  caja(0, 9.98, 8.2, 8.26, 0, 0.4, 'metal', 0x3a3a48);
  caja(0.05, 9.85, 8.2, 9.0, 0.4, 5.5, 'liso', claro);
  rejilla(0.15, 9.75, 8.28, 8.94, 9, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.4, {vidrio: 0x59656b, marco: blanco, grosor: 0.06, saliente: 0.05});
  }, {margenX: 0.03, margenY: 0});
  caja(0, 9.9, 9.0, 9.12, 0.12, 5.7, 'metal', 0xb4b7b6);
  // light standing seams on the roof
  for (let i = 0; i < 12; i++) {
    const x = 0.2 + i * 0.85;
    caja(x, x + 0.05, 9.12, 9.17, 0.12, 5.7, 'metal', 0x9ea2a2);
  }
  caja(0, 9.9, 9.12, 9.2, 0.12, 0.2, 'metal', 0xc6c8c6);
  // rear windows of the clerestory
  rejilla(0.5, 9.4, 8.45, 8.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 5.5, {vidrio: 0x59656b, marco: blanco, grosor: 0.05});
  }, {margenX: 0.2, margenY: 0});

  // ---------- rear flat roof ----------
  techo(0.15, 7.75, 5.5, 12.35, 8.22, 'concreto', 0x85837d);
  techo(7.75, 9.75, 5.5, 10.35, 8.22, 'concreto', 0x85837d);
  caja(0, 0.15, 8.2, 8.55, 5.5, 12.5, 'concreto', gris);
  caja(0.15, 7.9, 8.2, 8.55, 12.35, 12.5, 'concreto', gris);
  caja(7.75, 7.9, 8.2, 8.55, 10.5, 12.35, 'concreto', gris);
  caja(7.75, 9.9, 8.2, 8.55, 10.35, 10.5, 'concreto', gris);
  caja(9.75, 9.9, 8.2, 8.55, 5.5, 10.35, 'concreto', gris);
  caja(5.6, 6.6, 8.2, 8.8, 8.2, 9.2, 'metal', 0xa5a8a8);

  // ---------- back facade ----------
  for (const y of [4.3, 6.3]) {
    for (let i = 0; i < 3; i++) {
      const x = 0.8 + i * 2.35;
      ventana('fondo', x, x + 1.6, y, y + 1.3, 12.5, {vidrio: vid, marco: 0x6d7072, nx: 2});
    }
    ventana('fondo', 8.4, 9.4, y, y + 1.3, 10.5, {vidrio: vid, marco: 0x6d7072, nx: 2});
  }
  ventana('fondo', 0.8, 3.0, 1.0, 2.4, 12.5, {vidrio: vid, marco: 0x6d7072, nx: 3});
  ventana('fondo', 5.0, 6.0, 0.05, 2.3, 12.5, {vidrio: vidOsc, marco: 0x4a4c4f});

  // ---------- blank party walls: slab lines ----------
  for (const y of [3.3, 6.3]) {
    pano('izq', 0.7, 12.4, y, y + 0.22, -0.005, 'concreto', 0x7b7a76);
    pano('der', 0.7, 10.4, y, y + 0.22, 9.905, 'concreto', 0x7b7a76);
  }
}
