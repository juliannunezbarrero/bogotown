export const medidas = { ancho: 13.2, fondo: 23.1, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.2, D = 23.1;
  const ROJO = 0xd8322a, BLANCO = 0xe6e6e2, GRIS = 0x85898b, GRIS_OSC = 0x6c7072;
  const JUNTA = 0x65696b, MARCO = 0xc9cccc, VIDRIO = 0x3b474d, MURO = 0xd2d1cb;
  const ZR = 1.0;   // recessed grey facade plane
  const ZB = 1.4;   // main body front plane

  // ---------- Massing ----------
  caja(0, W, 0, 7.4, ZB, D, 'concreto', MURO);
  // white front parapet, set back behind the red portal
  caja(0, W, 7.4, 9.1, ZB, ZB + 0.3, 'liso', BLANCO);
  pano('frente', 0, W, 6.7, 7.4, ZB - 0.01, 'liso', BLANCO);
  caja(0, W, 9.1, 9.2, ZB, ZB + 0.36, 'metal', 0xc4c6c5);
  // side and rear parapets
  caja(0, 0.25, 7.4, 8.7, ZB + 0.3, D, 'liso', BLANCO);
  caja(W - 0.25, W, 7.4, 8.7, ZB + 0.3, D, 'liso', BLANCO);
  caja(0.25, W - 0.25, 7.4, 8.7, D - 0.25, D, 'liso', BLANCO);
  // fine panel joints on the white parapet
  for (let i = 1; i < 6; i++) {
    const x = i * W / 6;
    pano('frente', x - 0.015, x + 0.015, 6.75, 9.1, ZB - 0.02, 'liso', 0xcfd0cd);
  }

  // ---------- Low gable metal roof behind the parapets ----------
  const zr0 = ZB + 0.3, zr1 = D - 0.25, xm = W / 2, ye = 7.5, yc = 8.5;
  const xl = 0.25, xr = W - 0.25;
  cuad([xl, ye, zr0], [xm, yc, zr0], [xm, yc, zr1], [xl, ye, zr1], 'metal', 0xa3a8a9);
  cuad([xm, yc, zr0], [xr, ye, zr0], [xr, ye, zr1], [xm, yc, zr1], 'metal', 0xa3a8a9);
  caja(xm - 0.15, xm + 0.15, yc - 0.05, yc + 0.05, zr0, zr1, 'metal', 0x8d9293);
  const yRoof = x => ye + (yc - ye) * (x < xm ? (x - xl) / (xm - xl) : (xr - x) / (xr - xm));
  for (let k = 0; k < 4; k++) {
    const z0 = 4 + k * 4.8, z1 = z0 + 2.2;
    for (const [a, b] of [[2.2, 4.8], [8.4, 11]]) {
      const ya = yRoof(a) + 0.03, yb = yRoof(b) + 0.03;
      cuad([a, ya, z0], [b, yb, z0], [b, yb, z1], [a, ya, z1], 'liso', 0xd5dcda);
    }
  }

  // ---------- Red portal ----------
  caja(0, 1.2, 0, 6.7, 0, ZB, 'liso', ROJO);
  caja(W - 1.2, W, 0, 6.7, 0, ZB, 'liso', ROJO);
  caja(1.2, W - 1.2, 5.45, 6.7, 0, ZB, 'liso', ROJO);
  caja(0, W, 6.7, 6.76, 0, ZB, 'metal', 0xb52a24);
  // pale outer returns of the portal
  pano('izq', 0, ZB, 0, 6.7, -0.0, 'liso', 0xd9d9d5);
  pano('der', 0, ZB, 0, 6.7, W, 'liso', 0xd9d9d5);
  // dark plinths
  caja(0, 1.2, 0, 0.18, -0.03, 0, 'concreto', 0x77736f);
  caja(W - 1.2, W, 0, 0.18, -0.03, 0, 'concreto', 0x77736f);

  // ---------- Recessed grey cladding ----------
  caja(1.2, W - 1.2, 0, 5.45, ZR, ZB, 'liso', GRIS);
  for (const y of [3.35, 4.05, 4.75]) {
    pano('frente', 1.2, W - 1.2, y - 0.015, y + 0.015, ZR - 0.01, 'liso', JUNTA);
  }
  for (let i = 1; i < 6; i++) {
    const x = 1.2 + i * 10.8 / 6;
    pano('frente', x - 0.02, x + 0.02, 2.7, 5.45, ZR - 0.012, 'liso', JUNTA);
  }
  // metal band above the shopfront
  caja(1.2, W - 1.2, 2.55, 2.7, ZR - 0.1, ZR, 'metal', GRIS_OSC);

  // ---------- Shopfront ----------
  // left service panel
  caja(1.45, 2.5, 0.05, 2.4, ZR - 0.04, ZR, 'metal', 0x777c7e);
  pano('frente', 1.96, 1.99, 0.05, 2.4, ZR - 0.05, 'liso', 0x55595b);
  // left windows over a grey sill wall
  ventana('frente', 2.75, 4.2, 0.85, 2.5, ZR, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 4.3, 5.75, 0.85, 2.5, ZR, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  caja(2.7, 5.8, 0.75, 0.85, ZR - 0.1, ZR, 'metal', 0xa7abab);
  // entrance
  caja(5.95, 6.1, 0, 2.55, ZR - 0.14, ZR, 'liso', 0xe4e5e2);
  caja(8.8, 8.95, 0, 2.55, ZR - 0.14, ZR, 'liso', 0xe4e5e2);
  caja(6.1, 8.8, 2.4, 2.55, ZR - 0.14, ZR, 'liso', 0xe4e5e2);
  ventana('frente', 6.1, 7.85, 0.03, 2.4, ZR, {vidrio: 0x2c363b, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 7.9, 8.8, 0.03, 2.4, ZR, {vidrio: VIDRIO, marco: MARCO});
  // promotional posters on the glass
  pano('frente', 8.08, 8.62, 1.1, 1.95, ZR - 0.05, 'liso', 0xe9dfc0);
  pano('frente', 8.14, 8.56, 1.55, 1.88, ZR - 0.06, 'liso', ROJO);
  pano('frente', 3.0, 3.35, 1.3, 1.9, ZR - 0.05, 'liso', 0xe8e6dc);
  // right windows over a grey sill wall
  ventana('frente', 9.1, 10.45, 0.95, 2.5, ZR, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 10.5, 11.9, 0.95, 2.5, ZR, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  caja(9.05, 11.95, 0.85, 0.95, ZR - 0.1, ZR, 'metal', 0xa7abab);
  // threshold
  caja(5.95, 8.95, 0, 0.03, ZR - 0.5, ZR, 'concreto', 0x8d8a84);

  // ---------- Details on the red columns ----------
  // white ventilation grille, left column
  caja(0.4, 1.0, 1.35, 2.0, -0.05, 0, 'metal', 0xe3e4e1);
  rejilla(0.44, 0.96, 1.39, 1.96, 3, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.06, 'liso', 0x74797b);
  }, {margenX: 0.03, margenY: 0.03});
  // small notices, right column
  caja(12.5, 12.95, 2.0, 2.45, -0.04, 0, 'liso', 0xe8e8e4);
  pano('frente', 12.58, 12.87, 2.08, 2.37, -0.05, 'liso', 0x9b3a35);
  caja(12.55, 12.9, 1.45, 1.85, -0.04, 0, 'liso', 0xdcdcd8);

  // ---------- Projecting D1 sign ----------
  caja(5.7, 7.5, 5.2, 6.98, -0.32, 0.02, 'liso', 0xf1f1ee);
  aviso('frente', 5.82, 7.38, 5.32, 6.86, -0.335, 'D1', {fondo: 0xd9251d, tinta: 0xffffff});
  cuad([6.98, 6.86, -0.345], [7.38, 6.86, -0.345], [7.38, 6.46, -0.345], [7.24, 6.72, -0.345], 'liso', 0xf3c62f);

  // ---------- Party walls: blank, with subtle structural joints ----------
  for (let i = 1; i < 5; i++) {
    const z = ZB + i * (D - ZB) / 5;
    pano('izq', z - 0.03, z + 0.03, 0, 7.4, 0, 'liso', 0xb9b8b2);
    pano('der', z - 0.03, z + 0.03, 0, 7.4, W, 'liso', 0xb9b8b2);
  }

  // ---------- Rear facade (inferred) ----------
  for (let i = 0; i < 4; i++) {
    const x = 1.2 + i * 2.9;
    ventana('fondo', x, x + 2.1, 4.9, 5.9, D - 0.06, {vidrio: VIDRIO, marco: 0x8f9495, nx: 3, ny: 1, saliente: 0.05});
    pano('fondo', x + 0.07, x + 2.03, 4.97, 5.83, D, 'vidrio', VIDRIO);
  }
  pano('fondo', 1.5, 4.3, 0, 3.0, D, 'metal', 0x7d8284);
  pano('fondo', 9.6, 10.6, 0, 2.2, D, 'metal', 0x6a6f71);
}
