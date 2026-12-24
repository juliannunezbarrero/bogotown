export const medidas = { ancho: 10.0, fondo: 13.9, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc9b8a0, BEIGE2 = 0xb9a78e, CREMA = 0xd8cbb8, BLANCO = 0xdedcd6;
  const AZUL = 0x2c4a86, AZUL2 = 0x3a5c98, MARCO = 0x2a3550, GRIS = 0x55585c, OSCURO = 0x2b3036;
  const ZF = 0.25;   // front plane of the left block
  const ZR = 1.15;   // front plane of the set-back right block

  // ---------- Massing ----------
  // left block: recessed ground floor + upper floor
  caja(0, 6.85, 0, 2.9, 1.15, 12.25, 'liso', BEIGE2);
  caja(0, 6.85, 2.9, 6.5, ZF, 12.25, 'liso', BEIGE);
  // right block, set back from the street
  caja(6.85, 9.88, 0, 6.3, ZR, 12.25, 'liso', CREMA);
  // rear wing on the right
  caja(6.75, 9.88, 0, 5.6, 12.25, 13.75, 'liso', BEIGE2);

  // ---------- Parapets ----------
  caja(0, 6.85, 6.5, 7.1, ZF, ZF + 0.2, 'liso', BEIGE);
  caja(0, 0.2, 6.5, 7.1, ZF + 0.2, 12.25, 'liso', BEIGE);
  caja(6.65, 6.85, 6.5, 7.1, ZF + 0.2, 12.25, 'liso', BEIGE);
  caja(0.2, 6.65, 6.5, 7.1, 12.05, 12.25, 'liso', BEIGE);
  caja(6.85, 9.88, 6.3, 6.8, ZR, ZR + 0.2, 'liso', CREMA);
  caja(9.68, 9.88, 6.3, 6.8, ZR + 0.2, 12.25, 'liso', CREMA);
  caja(6.85, 9.68, 6.3, 6.8, 12.05, 12.25, 'liso', CREMA);
  // copings
  caja(0, 6.85, 7.1, 7.17, ZF - 0.05, ZF + 0.24, 'concreto', 0xa39785);
  caja(6.85, 9.88, 6.8, 6.87, ZR - 0.05, ZR + 0.24, 'concreto', 0xa39785);

  // ---------- Roof ----------
  techo(0.2, 6.65, ZF + 0.2, 12.05, 6.52, 'concreto', 0x77756f);
  techo(6.85, 9.68, ZR + 0.2, 12.05, 6.32, 'concreto', 0x77756f);
  techo(6.75, 9.88, 12.25, 13.75, 5.62, 'concreto', 0x77756f);
  // dark set-back rooftop volume
  caja(0.6, 6.2, 6.5, 7.75, 7.2, 11.6, 'liso', GRIS);
  caja(0.5, 6.3, 7.75, 7.88, 7.1, 11.7, 'metal', 0x44474b);
  ventana('frente', 1.2, 2.8, 6.85, 7.5, 7.2, {vidrio: OSCURO, marco: 0x8a8d90, nx: 2});
  ventana('frente', 3.8, 5.4, 6.85, 7.5, 7.2, {vidrio: OSCURO, marco: 0x8a8d90, nx: 2});

  // ---------- Upper floor, left block: two large blue windows ----------
  ventana('frente', 0.3, 2.95, 3.55, 5.65, ZF, {vidrio: AZUL, marco: MARCO, grosor: 0.08, nx: 3, ny: 2});
  ventana('frente', 3.35, 6.45, 3.55, 5.65, ZF, {vidrio: AZUL2, marco: MARCO, grosor: 0.08, nx: 3, ny: 2});
  // sills and floor band
  caja(0.2, 3.05, 3.43, 3.53, ZF - 0.1, ZF, 'concreto', BEIGE2);
  caja(3.25, 6.55, 3.43, 3.53, ZF - 0.1, ZF, 'concreto', BEIGE2);
  caja(0, 6.85, 2.85, 3.05, ZF - 0.07, ZF, 'liso', BEIGE2);

  // sign above the windows, towards the left
  caja(0.6, 5.0, 5.92, 6.92, ZF - 0.12, ZF, 'metal', 0x6d7468);
  aviso('frente', 0.66, 4.94, 5.98, 6.86, ZF - 0.14, 'LAVAUTOS', {fondo: 0x8b9a86, tinta: 0xf0d02c});

  // ---------- Ground floor, left block: porch with piers ----------
  caja(0, 0.35, 0, 2.9, ZF, 1.15, 'liso', BEIGE);
  caja(2.95, 3.35, 0, 2.9, ZF, 1.15, 'liso', BEIGE);
  caja(6.45, 6.85, 0, 2.9, ZF, 1.15, 'liso', BEIGE);
  // glazed shopfront
  ventana('frente', 0.45, 2.85, 0.35, 2.65, 1.15, {vidrio: OSCURO, marco: BLANCO, nx: 3, ny: 2});
  caja(0.35, 2.95, 0, 0.3, 1.05, 1.15, 'concreto', 0x8d8579);
  // entrance door and side pane
  ventana('frente', 3.5, 4.6, 0.05, 2.65, 1.15, {vidrio: 0x34414e, marco: BLANCO, nx: 2});
  caja(4.02, 4.08, 0.9, 1.4, 1.03, 1.15, 'metal', 0xc0c2c4);
  ventana('frente', 4.75, 6.35, 0.35, 2.65, 1.15, {vidrio: OSCURO, marco: BLANCO, nx: 2, ny: 2});

  // ---------- Right block ----------
  ventana('frente', 7.35, 9.4, 3.7, 5.0, ZR, {vidrio: AZUL, marco: MARCO, nx: 3});
  caja(7.25, 9.5, 3.58, 3.68, ZR - 0.1, ZR, 'concreto', BEIGE2);
  caja(6.85, 9.88, 2.85, 3.0, ZR - 0.06, ZR, 'liso', BEIGE2);
  // white metal garage door with slats
  caja(7.2, 9.55, 0, 2.55, ZR - 0.06, ZR, 'metal', BLANCO);
  for (let i = 0; i < 9; i++) {
    const x = 7.3 + i * 0.265;
    caja(x, x + 0.05, 0.05, 2.5, ZR - 0.1, ZR - 0.06, 'metal', 0xb9b8b4);
  }

  // ---------- Back facade ----------
  rejilla(0.4, 6.4, 3.4, 5.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 12.25, {vidrio: 0x3b4a5c, marco: BLANCO, nx: 2});
  }, {margenX: 0.3, margenY: 0.2});
  ventana('fondo', 0.8, 2.6, 1.0, 2.3, 12.25, {vidrio: 0x3b4a5c, marco: BLANCO, nx: 2});
  caja(4.0, 5.0, 0, 2.2, 12.25, 12.3, 'metal', 0x6f7376);
  ventana('fondo', 7.4, 9.2, 3.4, 4.7, 13.75, {vidrio: 0x3b4a5c, marco: BLANCO, nx: 2});
  ventana('fondo', 7.4, 9.2, 1.0, 2.2, 13.75, {vidrio: 0x3b4a5c, marco: BLANCO, nx: 2});
  // side facades remain blank party walls
}
