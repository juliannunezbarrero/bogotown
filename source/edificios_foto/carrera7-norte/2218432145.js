export const medidas = { ancho: 8, fondo: 13, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x6b4a3e, ORANGE = 0xa8623f, CREAM = 0xcfc8b6, WHITE = 0xe2e0d8;
  const CONC = 0x9b958a, RED = 0x8e1f1c, DARK = 0x2b3136, ZINC = 0x8f9290;

  // ---------- Ground floor: body plus front skin with a recessed entrance ----------
  caja(0, 8, 0, 4.9, 0.4, 13, 'ladrillo', 0x8a5a45);
  caja(0, 3.9, 0, 3.2, 0, 0.4, 'ladrillo', BRICK);
  caja(7.4, 8, 0, 3.2, 0, 0.4, 'ladrillo', BRICK);
  caja(0, 8, 3.2, 4.9, 0, 0.4, 'liso', CREAM);
  caja(0, 3.9, 0, 0.4, -0.04, 0, 'concreto', 0x77736b);
  caja(7.4, 8, 0, 0.4, -0.04, 0, 'concreto', 0x77736b);
  caja(3.9, 7.4, 0, 0.1, 0, 0.4, 'concreto', CONC);

  // Cream surround of the entrance
  caja(3.75, 3.9, 0, 3.2, -0.05, 0, 'liso', CREAM);
  caja(7.4, 7.55, 0, 3.2, -0.05, 0, 'liso', CREAM);
  caja(3.75, 7.55, 3.05, 3.2, -0.06, 0, 'liso', CREAM);

  // Large window with white security grille
  ventana('frente', 0.4, 3.2, 0.85, 2.95, 0, {vidrio: DARK, marco: WHITE, grosor: 0.09, saliente: 0.07, nx: 4, ny: 2});
  caja(0.3, 3.3, 0.75, 0.85, -0.14, 0, 'concreto', 0xb8b2a5);
  for (let i = 0; i <= 14; i++) {
    const x = 0.42 + i * 0.194;
    caja(x - 0.014, x + 0.014, 0.85, 2.95, -0.12, -0.05, 'metal', WHITE);
  }
  for (let j = 0; j < 5; j++) {
    const y = 0.95 + j * 0.47;
    caja(0.4, 3.2, y - 0.015, y + 0.015, -0.13, -0.05, 'metal', WHITE);
  }

  // Recessed roller shutter
  caja(3.9, 6.05, 0.1, 3.05, 0.32, 0.4, 'metal', 0xc3bdac);
  for (let j = 0; j < 14; j++) {
    const y = 0.2 + j * 0.19;
    caja(3.97, 5.98, y, y + 0.05, 0.28, 0.32, 'metal', 0xaaa494);
  }
  caja(3.9, 6.05, 2.83, 3.2, 0.2, 0.32, 'metal', 0xb4ae9f);
  caja(6.05, 6.25, 0.1, 3.2, 0.1, 0.4, 'liso', CREAM);

  // Glazed metal entrance door and transom
  caja(6.25, 7.4, 0.1, 1.05, 0.32, 0.4, 'metal', WHITE);
  ventana('frente', 6.3, 7.35, 1.05, 2.35, 0.4, {vidrio: DARK, marco: WHITE, nx: 3, ny: 2});
  ventana('frente', 6.3, 7.35, 2.42, 3.12, 0.4, {vidrio: DARK, marco: WHITE, nx: 3});
  caja(6.38, 6.44, 1.0, 1.25, 0.25, 0.34, 'metal', 0x3a3a3a);

  // ---------- Full-width red restaurant sign ----------
  caja(0.1, 7.9, 3.3, 4.75, -0.22, 0, 'metal', RED);
  aviso('frente', 0.2, 7.8, 3.95, 4.68, -0.235, 'Mineral del Rol', {fondo: RED, tinta: 0xf0dfc0});
  aviso('frente', 0.9, 7.1, 3.4, 3.87, -0.235, 'Restaurante - Comidas Rápidas', {fondo: RED, tinta: 0xe3b04a});
  caja(0.1, 7.9, 4.75, 4.81, -0.26, 0, 'metal', 0x5d1614);
  caja(0.1, 7.9, 3.24, 3.3, -0.26, 0, 'metal', 0x5d1614);

  // Slab edge and front terrace
  caja(0, 8, 4.9, 5.05, -0.1, 13, 'concreto', CONC);
  caja(0, 8, 5.05, 5.4, 0, 0.14, 'ladrillo', ORANGE);
  caja(0, 0.14, 5.05, 5.4, 0.14, 1.2, 'ladrillo', ORANGE);
  caja(7.86, 8, 5.05, 5.4, 0.14, 1.2, 'ladrillo', ORANGE);
  caja(0, 8, 5.4, 5.46, 0, 0.18, 'concreto', CONC);

  // ---------- Set-back upper storey: bare orange brick and concrete frame ----------
  caja(0.05, 7.95, 5.05, 7.5, 1.2, 12.95, 'ladrillo', ORANGE);
  for (const x of [0, 2.58, 5.17, 7.75]) {
    caja(x, x + 0.25, 5.05, 7.5, 1.14, 1.4, 'concreto', CONC);
    caja(x, x + 0.25, 5.05, 7.5, 12.75, 13, 'concreto', CONC);
  }
  for (const z of [4.9, 8.8]) {
    caja(0, 0.2, 5.05, 7.5, z, z + 0.25, 'concreto', CONC);
    caja(7.8, 8, 5.05, 7.5, z, z + 0.25, 'concreto', CONC);
  }
  caja(0, 8, 7.3, 7.55, 1.1, 13, 'concreto', CONC);

  const win = {vidrio: DARK, marco: 0x55524d, nx: 2};
  ventana('frente', 0.75, 2.2, 5.95, 7.05, 1.2, win);
  ventana('frente', 5.8, 7.25, 5.95, 7.05, 1.2, win);
  caja(0.65, 2.3, 5.85, 5.95, 1.08, 1.2, 'concreto', CONC);
  caja(5.7, 7.35, 5.85, 5.95, 1.08, 1.2, 'concreto', CONC);
  // Terrace door and side window
  caja(3.1, 3.95, 5.05, 7.1, 1.14, 1.2, 'metal', 0x6a6660);
  ventana('frente', 4.05, 4.95, 5.95, 7.05, 1.2, {vidrio: DARK, marco: 0x55524d});

  // ---------- Back facade ----------
  rejilla(0.4, 7.6, 5.7, 7.1, 3, 1, (a0, a1, y0, y1) => {
    const c = (a0 + a1) / 2;
    ventana('fondo', c - 0.6, c + 0.6, 5.9, 7.0, 12.95, {vidrio: DARK, marco: 0x77736b, nx: 2, saliente: 0.04});
  }, {margenX: 0.3, margenY: 0.1});
  ventana('fondo', 0.9, 2.5, 1.2, 2.5, 13, {vidrio: DARK, marco: WHITE, nx: 2, saliente: 0});
  ventana('fondo', 5.4, 7.0, 1.2, 2.5, 13, {vidrio: DARK, marco: WHITE, nx: 2, saliente: 0});
  pano('fondo', 3.5, 4.5, 0, 2.2, 13, 'metal', 0x77736b);

  // ---------- Low corrugated roof, parapets and water tank ----------
  caja(0, 0.15, 7.55, 7.95, 1.1, 13, 'ladrillo', ORANGE);
  caja(7.85, 8, 7.55, 7.95, 1.1, 13, 'ladrillo', ORANGE);
  caja(0.15, 7.85, 7.55, 7.9, 12.85, 13, 'ladrillo', ORANGE);
  inclinado(0.15, 7.85, 7.85, 1.1, 7.58, 12.85, 'metal', ZINC);
  caja(0.15, 7.85, 7.55, 7.85, 1.1, 1.2, 'metal', 0x7b7d7b);
  for (let i = 0; i < 19; i++) {
    const x = 0.35 + i * 0.4;
    cuad([x, 7.87, 1.1], [x + 0.09, 7.87, 1.1], [x + 0.09, 7.6, 12.85], [x, 7.6, 12.85], 'metal', 0x777b79);
  }
  caja(0.7, 1.9, 7.55, 7.95, 4.4, 5.6, 'concreto', CONC);
  caja(0.8, 1.8, 7.95, 8.78, 4.5, 5.5, 'liso', 0x3b4145);
  caja(1.0, 1.6, 8.78, 8.9, 4.7, 5.3, 'liso', 0x2d3235);
}
