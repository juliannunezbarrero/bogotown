export const medidas = { ancho: 19.8, fondo: 21.2, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1f3f96, AZULOSC = 0x182c66, ROJO = 0xc4232b, BLANCO = 0xdedcd6, AMAR = 0xd9a93a;
  const NEGRO = 0x222326, GRIS = 0x55565a, VID = 0x2b343c, CONC = 0xa39f96, LAD = 0x9a5a40, CUB = 0x8d8e8c;
  const ZB = 20.75, XD = 19.66;

  // Filled half ellipse on a front-facing plane
  function arco(cx, y, rx, ry, z, color, n){
    for (let i = 0; i < n; i++){
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      const xa = cx - rx * Math.cos(a), xb = cx - rx * Math.cos(b);
      cuad([xa, y, z], [xb, y, z], [xb, y + ry * Math.sin(b), z], [xa, y + ry * Math.sin(a), z], 'liso', color);
    }
  }
  // Shed roof with closed sides, sitting on a solid volume
  function cubierta(x0, x1, z0, z1, yb, y0, y1){
    inclinado(x0, x1, y0, z0, y1, z1, 'metal', CUB);
    cuad([x0, yb, z0], [x0, yb, z1], [x0, y1, z1], [x0, y0, z0], 'liso', BLANCO);
    cuad([x1, yb, z0], [x1, yb, z1], [x1, y1, z1], [x1, y0, z0], 'liso', BLANCO);
    pano('fondo', x0, x1, yb, y1, z1, 'liso', BLANCO);
    const n = Math.max(2, Math.round((x1 - x0) / 0.9));
    for (let i = 0; i <= n; i++){
      const x = x0 + 0.03 + (x1 - x0 - 0.1) * i / n;
      inclinado(x, x + 0.06, y0 + 0.04, z0, y1 + 0.04, z1, 'metal', 0x767876);
    }
  }

  // ---------- 1. BLUE PIZZERIA (x 0 - 5) ----------
  caja(0.02, 5.0, 0, 3.5, 0.75, ZB, 'liso', AZUL);
  caja(0.02, 5.0, 3.5, 6.6, 0.14, ZB, 'liso', AZUL);
  caja(0.02, 5.0, 6.6, 7.1, 0.14, 0.4, 'liso', AZUL);
  caja(0.02, 0.22, 6.6, 7.1, 0.4, ZB, 'liso', AZUL);
  caja(4.8, 5.0, 6.6, 7.1, 0.4, ZB, 'liso', AZUL);
  caja(0.22, 4.8, 6.6, 7.1, ZB - 0.2, ZB, 'liso', AZUL);
  techo(0.22, 4.8, 0.4, ZB - 0.2, 6.63, 'concreto', 0x7d7c78);
  caja(0.02, 0.4, 0, 3.5, 0.14, 0.75, 'liso', AZUL);
  caja(4.55, 5.0, 0, 3.5, 0.14, 0.75, 'liso', AZUL);
  caja(0.02, 5.0, 7.1, 7.18, 0.1, 0.44, 'metal', 0x2d4f9f);
  aviso('frente', 1.15, 4.8, 5.85, 6.9, 0.08, "Domino's", {fondo: AZUL, tinta: 0xffffff});
  // domino logo
  cuad([0.65, 5.9, 0.07], [1.1, 6.38, 0.07], [0.65, 6.86, 0.07], [0.2, 6.38, 0.07], 'liso', 0xffffff);
  cuad([0.65, 5.98, 0.05], [0.84, 6.18, 0.05], [0.46, 6.58, 0.05], [0.27, 6.38, 0.05], 'liso', 0x1c62ae);
  cuad([0.86, 6.2, 0.05], [1.03, 6.38, 0.05], [0.65, 6.78, 0.05], [0.48, 6.6, 0.05], 'liso', ROJO);
  // pizza billboard
  caja(0.55, 4.6, 4.05, 5.65, 0.06, 0.14, 'metal', 0xc9c9c7);
  aviso('frente', 0.65, 2.5, 4.9, 5.55, 0.03, 'PIZZAS', {fondo: 0xe6dfd2, tinta: 0x24408c});
  aviso('frente', 0.65, 2.5, 4.15, 4.9, 0.03, '$19.900', {fondo: 0xe6dfd2, tinta: ROJO});
  pano('frente', 2.5, 4.5, 4.15, 5.55, 0.03, 'liso', 0x8a4a2c);
  arco(3.5, 4.8, 0.9, 0.6, 0.015, 0xe2a94a, 10);
  arco(3.5, 4.8, 0.9, -0.6, 0.015, 0xe2a94a, 10);
  for (let i = 0; i < 6; i++){
    const cx = 3.5 + 0.55 * Math.cos(i * 1.047), cy = 4.8 + 0.34 * Math.sin(i * 1.047);
    pano('frente', cx - 0.09, cx + 0.09, cy - 0.07, cy + 0.07, 0.0, 'liso', 0xb03022);
  }
  caja(0.02, 5.0, 3.42, 3.62, -0.1, 0.16, 'liso', ROJO);
  // recessed glazed front
  ventana('frente', 0.45, 3.1, 0.35, 3.3, 0.75, {vidrio: VID, marco: 0x30343a, nx: 3, ny: 2});
  ventana('frente', 3.2, 4.5, 0.05, 3.3, 0.75, {vidrio: VID, marco: 0x30343a, nx: 2, ny: 1});
  caja(3.8, 3.84, 0.9, 1.6, 0.62, 0.75, 'metal', 0xc0c0c0);

  // ---------- 2. RESTAURANT WITH RED SHUTTER (x 5 - 9.1) ----------
  caja(5.0, 9.1, 0, 5.5, 0.3, ZB, 'liso', BLANCO);
  caja(5.0, 9.1, 5.5, 6.25, 0.3, 0.55, 'liso', BLANCO);
  caja(5.0, 9.1, 6.25, 6.33, 0.24, 0.6, 'concreto', 0xbab6ad);
  cubierta(5.0, 9.1, 0.55, ZB, 5.5, 6.05, 5.6);
  caja(5.0, 5.3, 0, 4.4, 0.14, 0.3, 'liso', AZULOSC);
  caja(8.9, 9.1, 0, 4.4, 0.14, 0.3, 'liso', BLANCO);
  caja(5.0, 9.1, 4.3, 4.5, 0.05, 0.3, 'liso', AZULOSC);
  pano('frente', 5.3, 8.9, 3.65, 4.3, 0.27, 'liso', 0xcfcac2);
  caja(5.3, 8.9, 2.95, 3.65, 0.12, 0.3, 'liso', 0xa81c22);
  aviso('frente', 5.5, 8.7, 3.05, 3.55, 0.1, 'RESTAURANTE', {fondo: 0xa81c22, tinta: 0xe9c9a0});
  pano('frente', 5.3, 8.9, 0.05, 2.95, 0.26, 'metal', 0xb81f26);
  for (let i = 0; i < 14; i++){
    const y = 0.12 + i * 0.2;
    caja(5.3, 8.9, y, y + 0.05, 0.21, 0.3, 'liso', 0x94171d);
  }
  caja(7.06, 7.14, 0.05, 2.95, 0.18, 0.3, 'metal', 0x8a171c);
  // red lanterns
  for (const x of [5.9, 7.1, 8.3]){
    caja(x - 0.02, x + 0.02, 3.95, 4.32, 0.06, 0.1, 'liso', 0x3a2020);
    caja(x - 0.15, x + 0.15, 3.72, 3.97, -0.07, 0.23, 'liso', 0xd3202a);
    caja(x - 0.1, x + 0.1, 3.66, 4.03, -0.02, 0.18, 'liso', 0xd3202a);
  }

  // ---------- 3. DECORATED ENTRANCE TOWER (x 9.1 - 10.4) ----------
  caja(9.1, 10.4, 0, 8.3, 0.12, 1.9, 'liso', BLANCO);
  caja(9.1, 10.4, 0, 5.5, 1.9, ZB, 'liso', BLANCO);
  techo(9.1, 10.4, 1.9, ZB, 5.53, 'concreto', 0x85837e);
  caja(9.05, 10.42, 7.85, 8.3, 0.04, 1.95, 'liso', AZUL);
  arco(9.735, 8.3, 0.68, 0.46, 0.04, AZUL, 10);
  arco(9.735, 8.3, 0.68, 0.46, 1.95, AZUL, 10);
  for (let i = 0; i < 10; i++){
    const a = Math.PI * i / 10, b = Math.PI * (i + 1) / 10;
    const xa = 9.735 - 0.68 * Math.cos(a), xb = 9.735 - 0.68 * Math.cos(b);
    const ya = 8.3 + 0.46 * Math.sin(a), yb = 8.3 + 0.46 * Math.sin(b);
    cuad([xa, ya, 0.04], [xb, yb, 0.04], [xb, yb, 1.95], [xa, ya, 1.95], 'liso', AZUL);
  }
  arco(9.735, 8.05, 0.4, 0.3, 0.015, 0xe8e6e0, 8);
  pano('frente', 9.12, 10.38, 6.9, 7.85, 0.09, 'liso', ROJO);
  arco(9.75, 7.05, 0.42, 0.6, 0.065, 0xe9d9c0, 8);
  pano('frente', 9.12, 9.3, 4.7, 6.9, 0.09, 'liso', ROJO);
  pano('frente', 10.2, 10.38, 4.7, 6.9, 0.09, 'liso', ROJO);
  // cedar
  pano('frente', 9.7, 9.8, 5.35, 5.7, 0.08, 'liso', 0x5b3d24);
  for (let i = 0; i < 4; i++){
    const y = 5.65 + i * 0.27, w = 0.42 - i * 0.09;
    cuad([9.75 - w, y, 0.07], [9.75 + w, y, 0.07], [9.75 + w * 0.35, y + 0.27, 0.07], [9.75 - w * 0.35, y + 0.27, 0.07], 'liso', 0x1d7a45);
  }
  pano('frente', 9.3, 10.2, 4.75, 5.2, 0.08, 'liso', AZUL);
  pano('izq', 0.2, 1.8, 6.4, 7.8, 9.08, 'liso', ROJO);
  pano('der', 0.2, 1.8, 4.6, 7.8, 10.42, 'liso', ROJO);
  // doorway
  ventana('frente', 9.3, 10.2, 0.1, 2.9, 0.12, {vidrio: 0x20262c, marco: 0x2a3d7c, nx: 1, ny: 2});
  pano('frente', 9.3, 10.2, 3.0, 3.5, 0.09, 'liso', 0xd8c9a2);
  // blue barrel awning
  {
    const cx = 10.1, r = 0.85, h = 0.85, y = 3.65, zf = -0.75;
    arco(cx, y, r, h, zf, AZUL, 10);
    for (let i = 0; i < 10; i++){
      const a = Math.PI * i / 10, b = Math.PI * (i + 1) / 10;
      const xa = cx - r * Math.cos(a), xb = cx - r * Math.cos(b);
      const ya = y + h * Math.sin(a), yb = y + h * Math.sin(b);
      cuad([xa, ya, zf], [xb, yb, zf], [xb, yb, 0.13], [xa, ya, 0.13], 'liso', AZUL);
    }
    caja(cx - r, cx + r, y - 0.2, y, zf, 0.13, 'liso', AZULOSC);
    arco(cx, y + 0.15, 0.4, 0.4, zf - 0.02, 0xe6e6e6, 8);
  }

  // ---------- 4. YELLOW FRONT WITH MURAL (x 10.4 - 14) ----------
  const ZR = 1.42;
  caja(10.4, 14.0, 0, 5.5, ZR, ZB, 'liso', AMAR);
  caja(10.4, 14.0, 5.5, 6.15, ZR, ZR + 0.25, 'liso', AMAR);
  cubierta(10.4, 14.0, ZR + 0.25, ZB, 5.5, 6.05, 5.6);
  // ornamental crest and tiled edge
  caja(10.42, 14.0, 6.15, 6.35, ZR - 0.15, ZR + 0.3, 'liso', 0x9c4a36);
  for (let i = 0; i < 9; i++){
    arco(10.65 + i * 0.39, 6.35, 0.17, 0.3, ZR - 0.05, 0xa8573c, 6);
  }
  // Taj Mahal style mural
  pano('frente', 10.5, 13.95, 4.45, 6.1, ZR - 0.03, 'liso', 0xe6b23c);
  pano('frente', 10.5, 13.95, 4.45, 4.75, ZR - 0.045, 'liso', 0xb9672a);
  pano('frente', 11.4, 13.1, 4.75, 5.25, ZR - 0.06, 'liso', 0xf0d9a0);
  pano('frente', 11.95, 12.55, 4.75, 5.42, ZR - 0.075, 'liso', 0xf5e4b8);
  arco(12.25, 5.42, 0.32, 0.48, ZR - 0.075, 0xf5e4b8, 8);
  arco(12.25, 4.95, 0.16, 0.25, ZR - 0.09, 0xb9672a, 6);
  pano('frente', 12.09, 12.41, 4.75, 4.95, ZR - 0.09, 'liso', 0xb9672a);
  for (const x of [11.65, 12.85]) arco(x, 5.25, 0.17, 0.25, ZR - 0.06, 0xf0d9a0, 6);
  for (const x of [11.05, 13.45]){
    pano('frente', x - 0.06, x + 0.06, 4.75, 5.6, ZR - 0.06, 'liso', 0xf0d9a0);
    arco(x, 5.6, 0.1, 0.16, ZR - 0.06, 0xf0d9a0, 6);
  }
  caja(10.42, 14.0, 4.2, 4.42, ZR - 0.4, ZR, 'liso', 0x5d4a35);
  // steps
  for (let i = 0; i < 5; i++){
    caja(10.45, 14.0, 0, 0.17 * (i + 1), 0.1 + i * 0.22, ZR, 'concreto', CONC);
  }
  // yellow metal gate
  pano('frente', 10.6, 13.85, 0.86, 3.85, ZR - 0.03, 'metal', 0xa9872c);
  rejilla(10.6, 13.85, 0.9, 3.85, 4, 2, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, ZR - 0.05, 'liso', 0xc49c35);
  }, {margenX: 0.06, margenY: 0.06});
  for (let i = 0; i <= 16; i++){
    const x = 10.6 + i * 0.2;
    caja(x, x + 0.035, 0.85, 3.85, ZR - 0.1, ZR, 'metal', 0x8e7024);
  }
  caja(10.6, 13.85, 3.8, 3.92, ZR - 0.1, ZR, 'metal', 0x7e6420);
  // yellow handrails beside the steps
  for (const x of [10.55, 13.75]){
    caja(x, x + 0.06, 0, 1.0, 0.12, 0.18, 'metal', 0xe0b62c);
    caja(x, x + 0.06, 0.8, 1.75, 1.2, 1.26, 'metal', 0xe0b62c);
    cuad([x + 0.03, 0.93, 0.15], [x + 0.03, 1.0, 0.15], [x + 0.03, 1.75, 1.23], [x + 0.03, 1.68, 1.23], 'metal', 0xe0b62c);
  }

  // ---------- 5. COLOMBIKES (x 14 - 19.66) ----------
  caja(14.0, XD, 0, 6.3, ZR, ZB, 'liso', 0xb9b4aa);
  caja(14.0, XD, 4.35, 7.3, 1.12, ZR + 0.25, 'liso', ROJO);
  caja(13.98, XD + 0.02, 7.3, 7.36, 1.08, ZR + 0.3, 'metal', 0x9d1c23);
  cubierta(14.0, XD, ZR + 0.25, ZB, 6.3, 6.95, 6.4);
  for (const x of [15.0, 19.2]) caja(x, x + 0.03, 4.4, 7.3, 1.1, 1.13, 'liso', 0xa61b22);
  // white sign
  caja(15.35, 18.6, 4.75, 7.08, 1.02, 1.12, 'liso', 0xf2f1ee);
  pano('frente', 15.6, 16.55, 6.35, 6.88, 0.995, 'liso', 0xe9c51f);
  pano('frente', 16.6, 17.55, 6.35, 6.88, 0.995, 'liso', 0x24367f);
  pano('frente', 17.75, 18.4, 4.9, 5.4, 0.995, 'liso', ROJO);
  aviso('frente', 15.5, 17.7, 5.58, 6.3, 0.995, 'COLOM', {fondo: 0xf2f1ee, tinta: 0x151515});
  aviso('frente', 15.8, 17.7, 4.85, 5.55, 0.995, 'BIKES', {fondo: 0xf2f1ee, tinta: 0x151515});
  for (let i = 0; i < 5; i++) pano('frente', 18.0, 18.12, 5.6 + i * 0.25, 5.72 + i * 0.25, 0.995, 'liso', 0x333333);
  // grey canopy on posts
  inclinado(14.0, XD, 3.62, -0.75, 4.35, 1.14, 'metal', GRIS);
  inclinado(14.0, XD, 3.54, -0.75, 4.27, 1.14, 'metal', 0x303134);
  caja(14.0, XD, 3.45, 3.65, -0.8, -0.72, 'metal', 0x3a3b3e);
  for (let i = 0; i <= 8; i++){
    const x = 14.0 + i * (XD - 14.05) / 8;
    inclinado(x, x + 0.05, 3.65, -0.75, 4.38, 1.14, 'metal', 0x6d6e72);
  }
  for (const x of [14.02, 16.8, XD - 0.1]) caja(x, x + 0.09, 0, 3.6, -0.79, -0.7, 'metal', NEGRO);
  // dark glazed shopfront
  caja(14.0, XD, 0, 0.18, 0.9, ZR, 'concreto', CONC);
  pano('frente', 14.0, XD, 0.18, 4.35, ZR - 0.02, 'liso', NEGRO);
  ventana('frente', 14.15, 16.2, 0.3, 3.5, ZR - 0.02, {vidrio: 0x1e252b, marco: NEGRO, nx: 3, ny: 2});
  ventana('frente', 16.3, 17.7, 0.2, 3.5, ZR - 0.02, {vidrio: 0x1e252b, marco: 0x303236, nx: 2, ny: 1});
  ventana('frente', 17.8, XD - 0.12, 0.3, 3.5, ZR - 0.02, {vidrio: 0x1e252b, marco: NEGRO, nx: 3, ny: 2});
  caja(16.95, 16.99, 1.0, 1.7, ZR - 0.15, ZR, 'metal', 0xb0b0b0);

  // ---------- SIDES AND BACK ----------
  // the left flank stays a blank blue wall; the right one is a brick party wall
  pano('der', ZR + 0.3, ZB - 0.02, 0, 6.25, XD + 0.02, 'ladrillo', LAD);
  const fondos = [[0.02, 5.0, 6.2], [5.0, 10.4, 5.3], [10.4, 14.0, 5.3], [14.0, XD, 6.1]];
  fondos.forEach(([a, b, h], k) => {
    pano('fondo', a, b, 0, h, ZB + 0.01, 'ladrillo', LAD);
    rejilla(a + 0.3, b - 0.3, 3.5, 4.8, 2, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB + 0.01, {vidrio: 0x46535c, marco: 0xd0cec8, nx: 2, ny: 1});
    }, {margenX: 0.35, margenY: 0.05});
    if (k % 2 === 0) pano('fondo', a + 0.8, a + 1.8, 0.02, 2.2, ZB + 0.03, 'metal', 0x5c5f62);
  });

  // ---------- ROOFTOP EQUIPMENT ----------
  caja(1.2, 2.6, 6.6, 7.4, 7.0, 8.4, 'metal', 0xa9abab);
  caja(3.2, 3.7, 6.6, 7.9, 11.0, 11.5, 'metal', 0x8f9191);
  caja(3.1, 3.8, 7.9, 8.0, 10.9, 11.6, 'metal', 0x6f7171);
  caja(1.0, 2.4, 6.6, 7.2, 13.0, 14.2, 'metal', 0xb4b5b3);
  caja(9.4, 10.1, 5.5, 6.7, 9.0, 9.7, 'metal', 0x9a9c9c);
}
