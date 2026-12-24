export const medidas = { ancho: 11.8, fondo: 16.4, alto: 7.6 };

export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // White and blue school pavilion seen behind the street's mural wall.
  // The mural wall, fence and bus shelter are in front of the lot and are not modelled.
  // Areas hidden by the wall (ground floor, sides, back) are inferred.
  const BLANCO = 0xd9dcdc, GRIS = 0xb4babd, AZUL = 0x23508c, AZUL_OSC = 0x1b3a66;
  const TEJA = 0xe4e7e8, NERVIO = 0xc3c8ca, ZOCALO = 0x85888a, VID = 0x3b4c5a, MARCO = 0xe6e8e8;
  const X0 = 2.6, X1 = 11.6, ZF = 0.9, ZB = 16.2;

  // Main two-storey volume
  caja(X0, X1, 0, 6.6, ZF, ZB, 'liso', BLANCO);
  caja(X0 - 0.05, X1 + 0.05, 0, 0.45, ZF - 0.05, ZB + 0.05, 'concreto', ZOCALO);
  // Blue band between storeys
  caja(X0 - 0.06, X1 + 0.06, 3.3, 3.75, ZF - 0.08, ZB + 0.06, 'liso', AZUL);

  // Projecting roof edge
  caja(2.2, 11.8, 6.5, 7.1, 0, 16.4, 'liso', BLANCO);
  caja(2.2, 11.8, 6.4, 6.5, 0, 16.4, 'liso', AZUL);

  // White metal roof, rising gently to the back
  inclinado(2.2, 11.8, 7.1, 0, 7.57, 16.4, 'metal', TEJA);
  for (let i = 0; i < 24; i++) {
    const x = 2.3 + i * 0.405;
    inclinado(x, x + 0.08, 7.12, 0, 7.59, 16.4, 'metal', NERVIO);
  }
  for (const x of [2.2, 11.8]) {
    cuad([x, 7.0, 0], [x, 7.0, 16.4], [x, 7.57, 16.4], [x, 7.1, 0], 'liso', GRIS);
  }
  pano('fondo', 2.2, 11.8, 7.0, 7.57, 16.4, 'liso', GRIS);

  // Upper front: large pale panel on the left, blue pier, windows on the right
  caja(2.6, 6.6, 4.6, 6.45, 0.45, 0.95, 'liso', GRIS);
  caja(2.6, 6.6, 4.48, 4.6, 0.42, 0.95, 'liso', AZUL);
  cuad([2.2, 6.45, 0.44], [2.6, 6.45, 0.44], [2.6, 4.6, 0.44], [2.58, 4.6, 0.44], 'liso', AZUL_OSC);
  caja(6.6, 7.1, 0, 6.45, 0.4, 0.95, 'liso', AZUL);
  caja(11.2, 11.6, 0, 6.45, 0.4, 0.95, 'liso', AZUL);
  rejilla(7.2, 11.1, 4.35, 6.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZF, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }, {margenX: 0.12, margenY: 0});

  // Lettering on the fascia
  aviso('frente', 5.4, 11.4, 6.58, 7.03, -0.02, 'INSTITUTO', {fondo: BLANCO, tinta: AZUL});

  // Ground floor front
  rejilla(2.8, 6.5, 1.1, 2.75, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZF, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }, {margenX: 0.12, margenY: 0});
  ventana('frente', 7.5, 9.3, 0.05, 2.75, ZF - 0.05, {vidrio: VID, marco: AZUL_OSC, nx: 2, ny: 2});
  ventana('frente', 9.6, 11.0, 1.1, 2.75, ZF, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  caja(7.1, 11.2, 2.95, 3.1, 0.2, 0.95, 'metal', AZUL_OSC);

  // Low service annex on the left
  caja(0.1, 2.65, 0, 2.7, 2.2, 15.8, 'liso', BLANCO);
  caja(0, 2.65, 2.7, 2.88, 2.05, 15.95, 'concreto', GRIS);
  caja(0.05, 2.65, 0, 0.35, 2.15, 15.85, 'concreto', ZOCALO);
  pano('frente', 0.45, 1.35, 0, 2.15, 2.13, 'metal', AZUL);
  ventana('frente', 1.6, 2.35, 1.3, 2.15, 2.2, {vidrio: VID, marco: MARCO});
  rejilla(2.8, 15.2, 1.45, 2.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.1, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.7, margenY: 0});

  // Side facades
  for (let i = 0; i < 6; i++) {
    const z0 = ZF + i * 2.97;
    caja(X0 - 0.1, X0 + 0.05, 3.75, 6.42, z0, z0 + 0.3, 'liso', AZUL);
    caja(X1 - 0.05, X1 + 0.1, 0, 6.42, z0, z0 + 0.3, 'liso', AZUL);
    if (i < 5) {
      ventana('izq', z0 + 0.6, z0 + 2.67, 4.4, 6.05, X0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
      ventana('der', z0 + 0.6, z0 + 2.67, 4.4, 6.05, X1, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
      ventana('der', z0 + 0.6, z0 + 2.67, 1.1, 2.75, X1, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    }
  }

  // Back facade
  rejilla(2.9, 11.3, 4.4, 6.05, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }, {margenX: 0.25, margenY: 0});
  rejilla(5.0, 11.3, 1.1, 2.75, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }, {margenX: 0.25, margenY: 0});
  pano('fondo', 3.4, 4.5, 0, 2.3, ZB + 0.07, 'metal', AZUL_OSC);

  // Downpipes at the back corners
  caja(X0 + 0.1, X0 + 0.22, 0, 6.45, ZB - 0.02, ZB + 0.12, 'metal', GRIS);
  caja(X1 - 0.22, X1 - 0.1, 0, 6.45, ZB - 0.02, ZB + 0.12, 'metal', GRIS);
}
