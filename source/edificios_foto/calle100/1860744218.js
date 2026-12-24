export const medidas = { ancho: 9.7, fondo: 21.2, alto: 8.9 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e4, W2 = 0xd9dad9, TRIM = 0xf1f1ef, GREY = 0x9a9c9c, ROOF = 0x8b8984;
  const DARK = 0x3c4448, SHOP = 0x5d6b6b, BLK = 0x17171a, FR = 0xe9e9e6, BASE = 0x8d8a86;
  const X = 9.5, ZM = 13, ZB = 21.1;

  // ---------- main corner volume ----------
  caja(0, X, 0, 3.2, 0.6, ZM, 'liso', W);
  caja(4.6, X, 3.2, 6.6, 0, ZM, 'liso', W);
  caja(0, 4.6, 3.2, 6.6, -0.7, ZM, 'liso', W);
  techo(0.2, 4.6, -0.5, ZM, 6.62, 'concreto', ROOF);
  techo(4.6, X - 0.2, 0.2, ZM, 6.62, 'concreto', ROOF);

  // parapets
  caja(0, 4.6, 6.6, 7.15, -0.7, -0.5, 'liso', W);
  caja(0, 0.2, 6.6, 7.15, -0.5, ZM, 'liso', W);
  caja(4.4, 4.6, 6.6, 7.15, -0.5, 0.2, 'liso', W);
  caja(4.6, X, 6.6, 7.1, 0, 0.2, 'liso', W);
  caja(X - 0.2, X, 6.6, 7.1, 0.2, ZM, 'liso', W);
  // parapet copings
  caja(0, 4.64, 7.15, 7.2, -0.74, -0.46, 'liso', GREY);
  caja(4.64, X + 0.04, 7.1, 7.15, -0.04, 0.24, 'liso', GREY);
  caja(X - 0.24, X + 0.04, 7.1, 7.15, 0.24, ZM, 'liso', GREY);

  // ---------- front, upper floor ----------
  ventana('frente', 1.0, 3.7, 4.3, 5.55, -0.7, {vidrio: DARK, marco: FR, nx: 4, ny: 1, grosor: 0.08});
  caja(0.9, 3.8, 4.2, 4.28, -0.8, -0.7, 'liso', TRIM);
  for (let i = 1; i < 5; i++) {
    const y = 4.3 + i * 0.25;
    caja(1.05, 3.65, y - 0.012, y + 0.012, -0.76, -0.7, 'metal', 0xc9c7bd);
  }
  caja(0.35, 0.5, 4.2, 5.2, -0.78, -0.7, 'metal', 0x55585a);

  ventana('frente', 4.8, 6.4, 4.3, 5.55, 0, {vidrio: DARK, marco: FR, nx: 3, ny: 1, grosor: 0.08});
  for (let i = 1; i < 5; i++) {
    const y = 4.3 + i * 0.25;
    caja(4.85, 6.35, y - 0.012, y + 0.012, -0.06, 0, 'metal', 0xc9c7bd);
  }
  // shuttered corner window
  ventana('frente', 7.0, 9.4, 4.3, 5.75, 0, {vidrio: 0x9fa5a8, marco: FR, nx: 2, ny: 1});
  for (let i = 1; i < 9; i++) {
    const y = 4.3 + i * 0.16;
    caja(7.07, 9.33, y - 0.015, y + 0.015, -0.05, 0, 'liso', 0xb9bdbf);
  }
  // black sign with golden monogram
  caja(6.7, 9.25, 5.9, 7.02, -0.1, 0, 'liso', BLK);
  aviso('frente', 6.75, 9.2, 5.94, 6.98, -0.12, 'DP', {fondo: BLK, tinta: 0xc9a546});

  // slab / canopy between floors
  caja(4.6, X + 0.1, 3.2, 3.42, -0.65, 0, 'liso', W2);
  caja(4.6, X + 0.1, 3.42, 3.47, -0.68, 0, 'concreto', 0x77746f);
  caja(0, 4.6, 3.12, 3.2, -0.7, 0.6, 'liso', W2);
  caja(4.6, X, 3.12, 3.2, 0, 0.6, 'liso', W2);

  // ---------- front, ground floor ----------
  // steps and plinth
  caja(0, 4.05, 0, 0.16, -0.5, 0.6, 'concreto', BASE);
  caja(0.2, 4.05, 0.16, 0.32, -0.1, 0.6, 'concreto', 0x9b8f89);
  caja(4.05, X, 0, 0.3, 0.25, 0.6, 'concreto', 0xb9b7b2);
  // piers
  caja(0, 0.4, 0.16, 3.12, 0.2, 0.6, 'liso', W);
  caja(1.65, 2.75, 0.32, 3.12, 0.2, 0.6, 'liso', W);
  caja(3.95, 4.2, 0.3, 3.12, 0.2, 0.6, 'liso', W);
  caja(8.6, 8.85, 0.3, 3.12, 0.25, 0.6, 'liso', W);
  caja(9.32, X, 0.3, 3.12, 0.25, 0.6, 'liso', W);
  // entrance door
  ventana('frente', 0.5, 1.55, 0.32, 2.85, 0.6, {vidrio: 0x596064, marco: 0xa9abab, nx: 2, ny: 1});
  caja(1.32, 1.37, 1.3, 1.7, 0.5, 0.6, 'metal', 0xcfcfcf);
  // poster on the pier
  pano('frente', 1.98, 2.38, 1.2, 2.75, 0.18, 'liso', 0x3a2a28);
  pano('frente', 2.03, 2.33, 1.9, 2.5, 0.165, 'liso', 0xa8584a);
  pano('frente', 2.03, 2.33, 1.35, 1.75, 0.165, 'liso', 0xd0c4b4);
  // second door
  ventana('frente', 2.8, 3.9, 0.32, 2.95, 0.6, {vidrio: SHOP, marco: 0xc5c7c6, nx: 2, ny: 1});
  // shop window and corner pane
  ventana('frente', 4.22, 8.58, 0.3, 3.05, 0.6, {vidrio: SHOP, marco: 0xc5c7c6, nx: 3, ny: 1, grosor: 0.05});
  ventana('frente', 8.87, 9.3, 0.3, 3.05, 0.6, {vidrio: SHOP, marco: 0xc5c7c6, grosor: 0.05});
  // rental banner
  caja(6.3, 7.9, 1.65, 2.8, 0.5, 0.6, 'liso', 0xf2d51c);
  aviso('frente', 6.33, 7.87, 2.3, 2.78, 0.48, 'ARRIENDO', {fondo: 0xf2d51c, tinta: 0xc8281e});
  aviso('frente', 6.33, 7.87, 2.06, 2.3, 0.48, 'LOCAL', {fondo: 0xf2d51c, tinta: 0xc8281e});
  aviso('frente', 6.33, 7.87, 1.67, 2.06, 0.48, '316 100 0034', {fondo: 0xf2d51c, tinta: 0x1c1c1c});

  // ---------- right side of the corner volume ----------
  ventana('der', 0.2, 1.6, 4.3, 5.75, X, {vidrio: 0x9fa5a8, marco: FR, nx: 2, ny: 1});
  aviso('der', 0.3, 1.9, 5.9, 6.95, X + 0.03, 'DP', {fondo: 0xf0eeea, tinta: 0xb5362f});
  ventana('der', 3.8, 5.9, 4.35, 5.6, X, {vidrio: 0x7d878b, marco: FR, nx: 3, ny: 1});
  ventana('der', 8.9, 11.5, 4.35, 5.6, X, {vidrio: 0x7d878b, marco: FR, nx: 4, ny: 1});
  caja(X, X + 0.1, 4.26, 4.34, 3.7, 6.0, 'liso', TRIM);
  caja(X, X + 0.1, 4.26, 4.34, 8.8, 11.6, 'liso', TRIM);
  ventana('der', 0.85, 2.7, 0.3, 3.05, X, {vidrio: SHOP, marco: 0xc5c7c6, nx: 2, ny: 1, grosor: 0.05});
  aviso('der', 1.05, 2.1, 1.9, 2.75, X + 0.1, 'ARRIENDO', {fondo: 0xf0eeea, tinta: 0xc8281e});
  ventana('der', 3.9, 7.6, 0.3, 3.0, X, {vidrio: SHOP, marco: 0xc5c7c6, nx: 3, ny: 1, grosor: 0.05});
  ventana('der', 8.9, 11.6, 0.3, 3.0, X, {vidrio: SHOP, marco: 0xc5c7c6, nx: 2, ny: 1, grosor: 0.05});
  caja(X, X + 0.05, 0, 0.25, 0.6, ZM, 'concreto', 0xb0aeaa);
  // small ledge between floors
  caja(X, X + 0.08, 3.22, 3.34, 0, ZM, 'liso', W2);

  // ---------- rear three-storey volume (side street) ----------
  caja(0, X, 0, 8.4, ZM, ZB, 'liso', W);
  techo(0.2, X - 0.2, ZM + 0.2, ZB - 0.2, 8.42, 'concreto', ROOF);
  caja(0, X, 8.4, 8.8, ZM, ZM + 0.2, 'liso', W);
  caja(0, X, 8.4, 8.8, ZB - 0.2, ZB, 'liso', W);
  caja(0, 0.2, 8.4, 8.8, ZM + 0.2, ZB - 0.2, 'liso', W);
  caja(X - 0.2, X, 8.4, 8.8, ZM + 0.2, ZB - 0.2, 'liso', W);
  caja(X - 0.24, X + 0.05, 8.8, 8.87, ZM, ZB, 'liso', GREY);

  // round yellow-green decals on the top-floor windows
  const disco = (zc, yc, r, p, col) => {
    const k = r * 0.414;
    cuad([p, yc - r, zc - k], [p, yc - r, zc + k], [p, yc - k, zc + r], [p, yc - k, zc - r], 'liso', col);
    cuad([p, yc - k, zc - r], [p, yc - k, zc + r], [p, yc + k, zc + r], [p, yc + k, zc - r], 'liso', col);
    cuad([p, yc + k, zc - r], [p, yc + k, zc + r], [p, yc + r, zc + k], [p, yc + r, zc - k], 'liso', col);
  };
  const altas = [[14.2, 16.3], [18.6, 20.7]];
  for (const [a, b] of altas) {
    ventana('der', a, b, 6.3, 7.95, X, {vidrio: 0x2e3a3a, marco: FR, nx: 2, ny: 1});
    const c = (a + b) / 2;
    disco(c, 7.1, 0.55, X + 0.08, 0xb9c23c);
    disco(c, 7.1, 0.36, X + 0.095, 0x26302c);
  }
  // middle floor
  ventana('der', 13.6, 14.5, 3.95, 5.4, X, {vidrio: DARK, marco: FR});
  ventana('der', 15.5, 17.7, 3.95, 5.4, X, {vidrio: 0x5b5248, marco: FR, nx: 2, ny: 1});
  ventana('der', 18.8, 20.8, 3.95, 5.4, X, {vidrio: 0x5b5248, marco: FR, nx: 2, ny: 1});
  caja(X, X + 0.08, 5.8, 5.9, ZM, ZB, 'liso', W2);

  // ground floor shops
  caja(X, X + 0.14, 2.55, 3.6, 17.0, 20.8, 'liso', BLK);
  aviso('der', 17.05, 20.75, 2.6, 3.55, X + 0.16, 'VANITY', {fondo: BLK, tinta: 0xf2f2f2});
  caja(X, X + 0.1, 2.6, 3.5, 14.5, 16.5, 'liso', 0xeeeae6);
  aviso('der', 14.55, 16.45, 2.65, 3.45, X + 0.12, 'D', {fondo: 0xeeeae6, tinta: 0xc23a38});
  ventana('der', 14.5, 16.5, 0.1, 2.45, X, {vidrio: 0x24272a, marco: 0x2a2a2c, nx: 2, ny: 1});
  ventana('der', 17.1, 18.8, 0.1, 2.45, X, {vidrio: 0x24272a, marco: 0x2a2a2c, nx: 2, ny: 1});
  ventana('der', 19.0, 20.7, 0.1, 2.45, X, {vidrio: 0x24272a, marco: 0x2a2a2c, nx: 2, ny: 1});

  // ---------- back (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y = 1.1 + f * 2.75;
    ventana('fondo', 1.4, 3.2, y, y + 1.25, ZB, {vidrio: DARK, marco: FR, nx: 2, ny: 1});
    ventana('fondo', 6.2, 8.0, y, y + 1.25, ZB, {vidrio: DARK, marco: FR, nx: 2, ny: 1});
  }

  // ---------- roof objects ----------
  caja(6.6, 7.9, 6.6, 6.85, 8.6, 9.9, 'concreto', GREY);
  caja(6.75, 7.75, 6.85, 7.65, 8.75, 9.75, 'liso', 0x222427);
  caja(6.9, 7.6, 7.65, 7.78, 8.9, 9.6, 'liso', 0x2c2e31);
}
