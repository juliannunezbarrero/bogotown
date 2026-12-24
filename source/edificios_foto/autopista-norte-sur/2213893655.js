export const medidas = { ancho: 8.7, fondo: 15.3, alto: 17 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.2, X1 = 8.6, ZB = 15.1;
  const MURO = 0xc4c3bc, GRIS = 0x9b9a94, MARCO = 0xd6d9d8, PANEL = 0xd3d6d1;
  const VID = 0x6f7f84, VOSC = 0x3d484c, TEJA = 0x74777a, BEIGE = 0xc9c2b2;

  // ---------- Massing ----------
  caja(X0, X1, 0, 3.0, 0.8, ZB, 'liso', BEIGE);
  caja(X0, X1, 3.0, 13.6, 0, ZB, 'liso', MURO);
  caja(X0, X1, 13.6, 16.36, 1.0, 8.0, 'liso', MURO);
  caja(X0, X1, 13.6, 14.95, 8.0, ZB, 'liso', MURO);

  // ---------- Ground floor: recessed shopfront ----------
  caja(X0, 0.5, 0, 3.0, 0, 0.8, 'liso', 0xd8d7d0);
  caja(1.75, 2.3, 0, 3.0, 0.15, 0.8, 'liso', BEIGE);
  caja(8.2, X1, 0, 3.0, 0, 0.8, 'liso', BEIGE);
  caja(0.5, 8.2, 0, 0.08, 0.3, 0.8, 'concreto', 0x8e8b84);
  // side door
  pano('frente', 0.5, 1.75, 0.08, 3.0, 0.78, 'metal', 0x2e3133);
  ventana('frente', 0.6, 1.65, 0.12, 2.35, 0.77, {vidrio: 0x2f383b, marco: 0x55595a, nx: 1, ny: 2});
  // shop glazing with orange band
  const sx = [2.3, 3.8, 5.25, 6.7, 8.2];
  for (let i = 0; i < 4; i++) {
    ventana('frente', sx[i], sx[i + 1], 0.1, 2.3, 0.77, {vidrio: VOSC, marco: 0xb9bcbb});
    ventana('frente', sx[i], sx[i + 1], 2.3, 2.98, 0.77, {vidrio: VOSC, marco: 0xb9bcbb});
    pano('frente', sx[i] + 0.08, sx[i + 1] - 0.08, 1.45, 1.72, 0.74, 'liso', 0xd18a35);
  }
  caja(5.08, 5.12, 0.85, 1.35, 0.66, 0.78, 'metal', 0xd0d0d0);
  caja(5.38, 5.42, 0.85, 1.35, 0.66, 0.78, 'metal', 0xd0d0d0);
  // small utility box on the right pier
  caja(8.28, 8.52, 1.5, 1.9, -0.06, 0, 'metal', 0x8a8d8c);

  // ---------- Main sign ----------
  caja(X0, X1, 2.85, 4.0, -0.35, 0, 'metal', 0x1d1e20);
  aviso('frente', 0.3, 7.15, 3.42, 3.93, -0.37, 'CENTRO RADIOLOGICO 170', {fondo: 0x17181a, tinta: 0xf4f4f0});
  aviso('frente', 0.3, 7.15, 2.92, 3.4, -0.37, 'TOMOGRAFIAS - PANORAMICAS', {fondo: 0x17181a, tinta: 0xf4f4f0});
  aviso('frente', 7.65, 8.45, 3.3, 3.92, -0.37, 'Rx', {fondo: 0xe9e9e5, tinta: 0x17181a});
  aviso('frente', 7.2, 8.5, 2.92, 3.24, -0.37, 'PBX: 6791005', {fondo: 0x17181a, tinta: 0xf4f4f0});

  // ---------- Curtain wall, three bays ----------
  const bx = [0.38, 3.12, 5.86, 8.6];
  for (let i = 0; i < 3; i++) {
    const a = bx[i], b = bx[i + 1];
    // second storey
    ventana('frente', a, b, 4.0, 6.15, 0, {vidrio: i === 0 ? 0x4e7484 : VID, marco: MARCO});
    ventana('frente', a, b, 6.15, 6.6, 0, {vidrio: 0x87959a, marco: MARCO});
    // third storey
    pano('frente', a, b, 6.6, 7.5, -0.03, 'liso', PANEL);
    ventana('frente', a, b, 7.5, 9.3, 0, {vidrio: VID, marco: MARCO});
    ventana('frente', a, b, 9.3, 9.8, 0, {vidrio: 0x87959a, marco: MARCO});
    // fourth storey
    pano('frente', a, b, 9.8, 10.75, -0.03, 'liso', PANEL);
    ventana('frente', a, b, 10.75, 12.25, 0, {vidrio: VID, marco: MARCO});
    ventana('frente', a, b, 12.25, 12.85, 0, {vidrio: 0x87959a, marco: MARCO});
    pano('frente', a, b, 12.85, 13.5, -0.03, 'liso', 0xbfc5c4);
  }
  // continuous mullions and transoms
  for (let i = 0; i < 4; i++) {
    const c = Math.min(bx[i], X1 - 0.05);
    caja(c - 0.05, c + 0.05, 4.0, 13.6, -0.11, 0, 'metal', MARCO);
  }
  const lineas = [6.6, 9.8, 12.85];
  for (let i = 0; i < lineas.length; i++) {
    caja(X0, X1, lineas[i] - 0.05, lineas[i] + 0.05, -0.13, 0, 'metal', MARCO);
  }
  caja(X0, 0.33, 4.0, 13.6, -0.06, 0, 'liso', GRIS);

  // ---------- Fifth storey: balcony and recessed glazing ----------
  caja(X0, X1, 13.48, 13.65, -0.2, 1.0, 'concreto', 0xa9aaa6);
  baranda('frente', X0 + 0.05, X1 - 0.05, 13.65, -0.12, {alto: 0.95, color: 0xb4b8b8, cada: 0.7});
  for (let k = 0; k < 3; k++) {
    const y = 13.88 + k * 0.22;
    caja(X0 + 0.05, X1 - 0.05, y, y + 0.03, -0.14, -0.1, 'metal', 0xb4b8b8);
  }
  baranda('izq', -0.1, 1.0, 13.65, X0 + 0.05, {alto: 0.95, color: 0xb4b8b8, cada: 0.35});
  baranda('der', -0.1, 1.0, 13.65, X1 - 0.05, {alto: 0.95, color: 0xb4b8b8, cada: 0.35});
  caja(X0, X0 + 0.13, 13.6, 16.78, 0, 0.13, 'metal', 0xc3c6c4);
  caja(X1 - 0.13, X1, 13.6, 16.78, 0, 0.13, 'metal', 0xc3c6c4);
  rejilla(0.35, 8.45, 13.7, 16.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.0, {vidrio: 0x8b989c, marco: MARCO});
  }, {margenX: 0.02, margenY: 0});

  // ---------- Front roof: thin metal sheet with overhang ----------
  const RF = -0.4, RB = 8.4;
  const yr = z => 16.95 - (z - RF) * 0.05;
  const g = 0.15;
  inclinado(0, 8.7, yr(RF), RF, yr(RB), RB, 'metal', TEJA);
  cuad([0, yr(RF) - g, RF], [8.7, yr(RF) - g, RF], [8.7, yr(RB) - g, RB], [0, yr(RB) - g, RB], 'liso', 0x8f908c);
  cuad([0, yr(RF) - g, RF], [8.7, yr(RF) - g, RF], [8.7, yr(RF), RF], [0, yr(RF), RF], 'metal', 0x63676a);
  cuad([0, yr(RB) - g, RB], [8.7, yr(RB) - g, RB], [8.7, yr(RB), RB], [0, yr(RB), RB], 'metal', 0x63676a);
  for (const x of [0, 8.7]) {
    cuad([x, yr(RF) - g, RF], [x, yr(RB) - g, RB], [x, yr(RB), RB], [x, yr(RF), RF], 'metal', 0x63676a);
  }
  // corrugation ribs
  for (let i = 1; i < 29; i++) {
    const x = i * 0.3;
    cuad([x - 0.04, yr(RF) + 0.025, RF], [x + 0.04, yr(RF) + 0.025, RF],
         [x + 0.04, yr(RB) + 0.025, RB], [x - 0.04, yr(RB) + 0.025, RB], 'metal', 0x8c9092);
  }
  // wall closing up to the slope
  for (const x of [X0, X1]) {
    cuad([x, 16.3, 1.0], [x, 16.3, 8.0], [x, yr(8) - g, 8.0], [x, yr(1) - g, 1.0], 'liso', GRIS);
  }
  cuad([X0, 16.3, 1.0], [X1, 16.3, 1.0], [X1, yr(1) - g, 1.0], [X0, yr(1) - g, 1.0], 'liso', GRIS);

  // ---------- Lower rear roof ----------
  inclinado(0.05, 8.65, 15.65, 8.0, 15.0, 15.25, 'metal', 0x85786c);
  for (const x of [X0, X1]) {
    cuad([x, 14.9, 8.0], [x, 14.9, ZB], [x, 15.0, ZB], [x, 15.64, 8.0], 'liso', GRIS);
  }
  cuad([X0, 14.9, ZB], [X1, 14.9, ZB], [X1, 15.01, ZB], [X0, 15.01, ZB], 'liso', GRIS);
  caja(0.05, 0.2, 14.92, 15.02, 8.0, 15.2, 'metal', 0x9a6a4a);

  // ---------- Left side: blank wall, windows only on the top storey ----------
  for (let i = 0; i < 3; i++) {
    ventana('izq', 1.15 + i * 1.45, 2.6 + i * 1.45, 14.25, 16.05, X0, {vidrio: 0x8b989c, marco: MARCO});
  }
  caja(0.12, X0, 13.6, 16.36, 5.65, 5.95, 'concreto', GRIS);
  pano('izq', 5.98, 6.35, 13.7, 16.2, X0 - 0.02, 'metal', 0x3a3e40);
  ventana('izq', 6.75, 7.6, 14.3, 16.0, X0, {vidrio: VID, marco: MARCO});
  for (let i = 0; i < 4; i++) {
    ventana('izq', 8.4 + i * 1.6, 9.9 + i * 1.6, 13.7, 14.8, X0, {vidrio: 0x8b989c, marco: MARCO});
  }
  // exposed structural lines
  caja(0.13, X0, 0, 13.6, 0, 0.3, 'concreto', GRIS);
  caja(0.13, X0, 13.42, 13.58, 0.3, ZB, 'concreto', 0xaaa9a3);
  caja(0.13, X0, 7.5, 13.42, 7.85, 8.15, 'concreto', 0xaaa9a3);

  // ---------- Right side: blank party wall ----------
  pano('der', 0.05, ZB, 0.9, 13.4, X1 + 0.01, 'concreto', 0xaaa9a3);

  // ---------- Back facade ----------
  const pisos = [4.6, 7.6, 10.8];
  for (let f = 0; f < pisos.length; f++) {
    rejilla(0.7, 8.1, pisos[f], pisos[f] + 1.6, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.35, margenY: 0});
    caja(X0, X1, pisos[f] - 1.05, pisos[f] - 0.9, ZB, ZB + 0.06, 'concreto', GRIS);
  }
  ventana('fondo', 1.2, 3.6, 13.75, 14.75, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 5.1, 7.5, 13.75, 14.75, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  pano('fondo', 3.8, 4.8, 0, 2.2, ZB + 0.02, 'metal', 0x54595b);
  ventana('fondo', 1.0, 3.0, 1.1, 2.4, ZB, {vidrio: VOSC, marco: MARCO, nx: 2});
  ventana('fondo', 5.7, 7.7, 1.1, 2.4, ZB, {vidrio: VOSC, marco: MARCO, nx: 2});

  // ---------- Floodlight arm on the facade ----------
  caja(5.83, 5.89, 13.5, 13.56, -1.0, -0.15, 'metal', 0x6a6e70);
  caja(5.7, 6.02, 13.4, 13.58, -1.25, -0.95, 'metal', 0x55595b);
}
