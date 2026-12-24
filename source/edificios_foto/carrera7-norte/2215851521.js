export const medidas = { ancho: 15.4, fondo: 16.5, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAN = 0xb89c7b, TAN2 = 0xa88c6c, BRICK = 0x9a5f47, WOOD = 0xb8743f;
  const WHITE = 0xe4e3de, DARK = 0x25282a, GLASS = 0x2c3438, CAP = 0xcbbda6;
  const GREY = 0x8b8a86, ROOF = 0x77736d, RED = 0xc8202a, YEL = 0xf2b61c;
  const H = 5.3, R = 4.85, L = 3.6;

  // ---------- Main volumes (L-shaped ground floor) ----------
  caja(0.3, 15.2, 0, R, 4.8, 16.4, 'ladrillo', TAN);
  caja(0.1, 2.5, 0, R, 0.4, 4.8, 'ladrillo', TAN);
  techo(0.3, 15.2, 4.8, 16.4, R + 0.01, 'concreto', ROOF);
  techo(0.1, 2.5, 0.4, 4.8, R + 0.01, 'concreto', ROOF);

  // ---------- Front skin: lintels and piers, leaving recessed openings ----------
  caja(2.5, 15.2, L, H, 4.5, 4.8, 'ladrillo', TAN);
  const piers = [[7.7, 8.1], [10.2, 10.45], [11.7, 12.05], [14.95, 15.2]];
  for (const [a, b] of piers) caja(a, b, 0, L, 4.5, 4.8, 'ladrillo', TAN);
  caja(0.1, 2.5, L, H, 0.1, 0.4, 'ladrillo', TAN);
  caja(0.1, 0.3, 0, L, 0.1, 0.4, 'ladrillo', TAN);
  caja(2.25, 2.5, 0, L, 0.1, 0.4, 'ladrillo', TAN);

  // ---------- Parapets ----------
  caja(0.1, 0.3, R, H, 0.4, 4.8, 'ladrillo', TAN);
  caja(2.3, 2.5, R, H, 0.4, 4.5, 'ladrillo', TAN);
  caja(0.3, 0.5, R, H, 4.8, 16.4, 'ladrillo', TAN);
  caja(15.0, 15.2, R, H, 4.8, 16.4, 'ladrillo', TAN);
  caja(0.5, 15.0, R, H, 16.2, 16.4, 'ladrillo', TAN);
  // copings
  caja(2.3, 15.22, H, H + 0.07, 4.45, 4.83, 'concreto', CAP);
  caja(0.1, 2.54, H, H + 0.07, 0.05, 0.43, 'concreto', CAP);
  caja(0.1, 0.33, H, H + 0.07, 0.43, 4.8, 'concreto', CAP);
  caja(2.27, 2.54, H, H + 0.07, 0.43, 4.45, 'concreto', CAP);
  caja(0.3, 0.53, H, H + 0.07, 4.8, 16.4, 'concreto', CAP);
  caja(14.97, 15.22, H, H + 0.07, 4.83, 16.4, 'concreto', CAP);
  caja(0.53, 14.97, H, H + 0.07, 16.17, 16.42, 'concreto', CAP);

  // ---------- Fine brick joints on the facade ----------
  pano('frente', 2.5, 15.2, 3.62, 3.7, 4.49, 'liso', TAN2);
  pano('frente', 0.1, 2.5, 3.62, 3.7, 0.09, 'liso', TAN2);

  // ---------- Shopfront glazing ----------
  const vit = { vidrio: GLASS, marco: DARK, grosor: 0.08, saliente: 0.06 };
  ventana('frente', 0.3, 2.25, 0.12, L, 0.4, { ...vit, nx: 2, ny: 1 });
  ventana('frente', 5.9, 7.7, 0.12, L, 4.8, { ...vit, nx: 2, ny: 1 });
  ventana('frente', 8.1, 10.2, 0.12, L, 4.8, { ...vit, nx: 2, ny: 1 });
  ventana('frente', 12.05, 14.95, 0.12, L, 4.8, { ...vit, nx: 3, ny: 1 });
  // sills
  caja(0.3, 2.25, 0, 0.12, 0.2, 0.4, 'concreto', GREY);
  caja(5.9, 7.7, 0, 0.12, 4.6, 4.8, 'concreto', GREY);
  caja(8.1, 10.2, 0, 0.12, 4.6, 4.8, 'concreto', GREY);
  caja(12.05, 14.95, 0, 0.12, 4.6, 4.8, 'concreto', GREY);

  // ---------- Entrance: timber cladding with white portal ----------
  caja(2.5, 5.9, 0, L, 4.62, 4.8, 'liso', WOOD);
  caja(10.45, 11.7, 0, L, 4.58, 4.8, 'liso', WOOD);
  pano('frente', 2.5, 7.7, L, 4.45, 4.48, 'liso', WOOD);
  for (let i = 1; i < 9; i++) {
    const x = 2.5 + i * 0.375;
    pano('frente', x, x + 0.02, 2.75, L, 4.61, 'liso', 0x8f562d);
  }
  for (let i = 1; i < 4; i++) {
    const x = 10.45 + i * 0.31;
    pano('frente', x, x + 0.02, 0, L, 4.57, 'liso', 0x8f562d);
  }
  ventana('frente', 3.85, 5.55, 0.05, 2.45, 4.62, { vidrio: GLASS, marco: DARK, nx: 2, ny: 1 });
  caja(3.6, 3.85, 0, 2.7, 4.25, 4.62, 'liso', WHITE);
  caja(5.55, 5.8, 0, 2.7, 4.25, 4.62, 'liso', WHITE);
  caja(3.6, 5.8, 2.45, 2.7, 4.22, 4.62, 'liso', WHITE);

  // White pillar beside the entrance
  caja(2.65, 3.15, 0, H, 4.2, 4.62, 'liso', WHITE);
  pano('frente', 2.65, 3.15, 0.9, 1.05, 4.19, 'liso', YEL);
  pano('frente', 2.65, 3.15, 0.72, 0.87, 4.19, 'liso', RED);

  // Red shop sign
  caja(3.3, 5.35, 3.8, 4.6, 4.36, 4.5, 'liso', RED);
  aviso('frente', 3.35, 5.3, 3.85, 4.55, 4.35, 'Shell V-Power', { fondo: RED, tinta: 0xffffff });

  // ---------- Set-back upper brick storey ----------
  const ux0 = 0.5, ux1 = 11.2, uz0 = 9.2, uz1 = 16.2, UT = 7.4;
  caja(ux0, ux1, R, UT, uz0, uz1, 'ladrillo', BRICK);
  caja(ux0 - 0.15, ux1 + 0.2, UT, UT + 0.22, uz0 - 0.3, uz1 + 0.15, 'concreto', 0x786257);
  techo(ux0 - 0.15, ux1 + 0.2, uz0 - 0.3, uz1 + 0.15, UT + 0.23, 'metal', 0x85807a);
  pano('frente', ux0, ux1, 5.55, 5.7, uz0 - 0.01, 'concreto', 0xb3a595);
  rejilla(ux0 + 0.3, ux1 - 0.3, 5.75, 6.95, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, uz0, { vidrio: 0x4a565c, marco: 0xd0d0cb, grosor: 0.06, nx: 3, ny: 1 });
  }, { margenX: 0.2, margenY: 0.05 });
  rejilla(uz0 + 0.4, uz1 - 0.4, 5.75, 6.95, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, ux1, { vidrio: 0x4a565c, marco: 0xd0d0cb, grosor: 0.06, nx: 2, ny: 1 });
  }, { margenX: 0.35, margenY: 0.05 });
  rejilla(ux0 + 0.3, ux1 - 0.3, 5.75, 6.85, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, uz1, { vidrio: 0x4a565c, marco: 0xd0d0cb, grosor: 0.06, nx: 2, ny: 1 });
  }, { margenX: 0.5, margenY: 0.05 });

  // ---------- Back: service doors and high windows ----------
  pano('fondo', 2.0, 3.0, 0, 2.3, 16.42, 'metal', 0xc9cac7);
  pano('fondo', 11.8, 13.6, 0, 2.6, 16.42, 'metal', 0x9a9c9b);
  for (const x of [4.4, 6.6, 8.8]) {
    ventana('fondo', x, x + 1.1, 2.3, 3.2, 16.4, { vidrio: GLASS, marco: DARK, grosor: 0.05, saliente: 0.04, nx: 2 });
  }

  // ---------- Rooftop equipment on the low roof ----------
  caja(12.3, 13.5, R, R + 0.75, 10.5, 11.5, 'metal', 0xb4b6b5);
  caja(12.3, 13.5, R, R + 0.75, 12.4, 13.4, 'metal', 0xb4b6b5);
  pano('frente', 12.4, 13.4, R + 0.12, R + 0.65, 10.49, 'metal', 0x55595b);
}
