export const medidas = { ancho: 11.4, fondo: 18, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa3573f, BLUE = 0x7f9099, RED = 0xd0222b, YEL = 0xdba722;
  const CONC = 0xb5b0a5, WHITE = 0xe9e9e6, DARK = 0x2b3034, GLASS = 0x39474f;
  const ALU = 0xb9bcbc, GREY = 0x55585b;
  const W = 11.1; // side street wall plane; signs and eaves project up to 11.4

  // ---------- MASSING ----------
  caja(0, 10.7, 0, 3.2, 0.4, 18, 'ladrillo', BLUE);
  // front skin, with recessed entrance
  caja(0, 6.3, 0, 3.2, 0, 0.4, 'ladrillo', BLUE);
  caja(8.1, W, 0, 3.2, 0, 0.4, 'ladrillo', BLUE);
  caja(6.3, 8.1, 2.65, 3.2, 0, 0.4, 'liso', YEL);
  // side skin, with recessed glass door by the corner
  caja(10.7, W, 0, 3.2, 0.4, 0.55, 'ladrillo', BLUE);
  caja(10.7, W, 0, 3.2, 2.15, 18, 'ladrillo', BLUE);
  caja(10.7, W, 2.65, 3.2, 0.55, 2.15, 'liso', YEL);
  // upper storey
  caja(0, W, 3.2, 6.35, 0, 18, 'ladrillo', BRICK);
  // concrete eave slab
  caja(0, 11.36, 6.35, 6.6, -0.3, 18, 'concreto', CONC);
  caja(0, 11.22, 6.25, 6.35, -0.14, 18, 'concreto', 0x8b8178);

  // ---------- ROOF ----------
  const n = 34, z0 = 0.9, z1 = 17.9;
  for (let i = 0; i < n; i++) {
    const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n;
    const c = i % 2 ? 0xc9b5ab : 0xb39c92;
    cuad([11.1, 6.6, a], [11.1, 6.6, b], [5.5, 7.4, b], [5.5, 7.4, a], 'liso', c);
    cuad([0.1, 6.6, a], [0.1, 6.6, b], [5.5, 7.4, b], [5.5, 7.4, a], 'liso', c);
  }
  for (const z of [z0, z1]) {
    cuad([0.1, 6.58, z], [11.1, 6.58, z], [5.55, 7.4, z], [5.45, 7.4, z], 'ladrillo', BRICK);
  }
  caja(5.35, 5.65, 7.36, 7.44, z0, z1, 'metal', 0xbcaaa1);
  // white parapet panel and railing at the front corner
  caja(9.1, 11.2, 6.58, 7.15, -0.1, 0.05, 'liso', WHITE);
  baranda('frente', 6.6, 9.1, 6.6, 0, { alto: 0.6, color: 0x8d8f8f, cada: 0.6 });
  baranda('der', 0.3, 7, 6.6, 11.2, { alto: 0.45, color: 0x8d8f8f, cada: 1.1 });
  // satellite dish
  caja(2.4, 2.46, 6.58, 7.15, 0.1, 0.16, 'metal', GREY);
  cuad([2.05, 6.95, -0.05], [2.6, 6.85, -0.12], [2.85, 7.35, 0.2], [2.3, 7.45, 0.27], 'metal', 0x4a4d50);

  // ---------- FRONT: UPPER STOREY ----------
  const win = (cara, a, b, p, nx) => {
    ventana(cara, a, b, 4.5, 5.98, p, { vidrio: GLASS, marco: ALU, nx: nx, ny: 1 });
    if (cara === 'frente') caja(a - 0.1, b + 0.1, 4.39, 4.49, -0.1, 0, 'concreto', CONC);
    else caja(p, p + 0.1, 4.39, 4.49, a - 0.1, b + 0.1, 'concreto', CONC);
  };
  win('frente', 1.45, 4.3, 0, 3);
  win('frente', 5.2, 7.25, 0, 3);
  win('frente', 8.3, 10.3, 0, 3);
  aviso('frente', 2.6, 3.3, 5.1, 5.75, -0.07, 'SE ARRIENDA', { fondo: 0xe8ddd2, tinta: 0xa03a30 });

  // ---------- SIDE STREET: UPPER STOREY ----------
  win('der', 1.0, 3.3, W, 3);
  win('der', 4.75, 7.0, W, 3);
  win('der', 8.6, 10.7, W, 3);
  win('der', 13.05, 14.9, W, 3);
  win('der', 15.7, 17.3, W, 2);
  aviso('der', 1.7, 2.6, 4.75, 5.65, W + 0.07, 'SE ARRIENDA', { fondo: 0xe3d23c, tinta: 0x5a4a20 });
  // white curtain
  pano('der', 9.0, 10.3, 4.6, 5.88, W + 0.03, 'liso', 0xc9ced2);

  // ---------- SIGN BAND ----------
  caja(1.2, 11.0, 3.2, 4.25, -0.32, 0, 'liso', RED);
  caja(W, 11.33, 3.2, 4.25, 0.12, 15.6, 'liso', RED);
  caja(10.98, 11.35, 3.18, 4.28, -0.34, 0.13, 'metal', GREY);
  caja(0, 1.2, 3.2, 3.65, -0.08, 0, 'liso', WHITE);
  // OXXO logo, front
  caja(6.9, 8.8, 3.12, 4.36, -0.37, -0.3, 'liso', 0xf0b531);
  pano('frente', 6.9, 8.8, 3.28, 4.2, -0.385, 'liso', WHITE);
  aviso('frente', 6.9, 8.8, 3.34, 4.14, -0.4, 'OXXO', { fondo: 0xd8232a, tinta: 0xffffff });
  // OXXO logo, side
  caja(11.3, 11.36, 3.12, 4.36, 7.5, 9.4, 'liso', 0xf0b531);
  pano('der', 7.5, 9.4, 3.28, 4.2, 11.375, 'liso', WHITE);
  aviso('der', 7.5, 9.4, 3.34, 4.14, 11.39, 'OXXO', { fondo: 0xd8232a, tinta: 0xffffff });
  aviso('der', 0.8, 1.8, 3.65, 4.15, 11.35, '24', { fondo: RED, tinta: 0xf5dcd8 });
  aviso('der', 0.8, 1.8, 3.38, 3.62, 11.35, 'HORAS', { fondo: RED, tinta: 0xf5dcd8 });
  // neighbouring shop sign at the far end
  caja(W, 11.28, 3.25, 4.1, 15.7, 17.9, 'liso', 0xd9dce4);
  aviso('der', 15.75, 17.85, 3.3, 4.05, 11.3, 'LA TIENDA DE LA CONSTRUCCION', { fondo: 0x4b4d8c, tinta: 0xffffff });

  // yellow strip below the band
  caja(1.3, 6.3, 2.78, 3.2, -0.04, 0, 'liso', YEL);
  caja(8.1, W, 2.78, 3.2, -0.04, 0, 'liso', YEL);
  caja(W, W + 0.04, 2.85, 3.2, 2.15, 15.6, 'liso', YEL);
  caja(1.3, 1.46, 0, 2.78, -0.04, 0, 'liso', YEL);

  // ---------- FRONT: GROUND FLOOR ----------
  // white residential door with barred light
  caja(0.2, 1.28, 0, 2.75, -0.05, 0, 'metal', WHITE);
  ventana('frente', 0.4, 1.08, 1.35, 2.3, -0.05, { vidrio: 0x7c8a90, marco: WHITE, grosor: 0.05, saliente: 0.04, nx: 4, ny: 2 });
  pano('frente', 0.4, 1.08, 0.2, 1.15, -0.06, 'metal', 0xd6d8d6);
  // shop windows
  ventana('frente', 1.55, 2.65, 0.35, 2.7, 0, { vidrio: 0x4c5a62, marco: ALU, nx: 1, ny: 1 });
  ventana('frente', 3.0, 4.65, 0.25, 2.7, 0, { vidrio: 0x46535a, marco: ALU, nx: 2, ny: 1 });
  // diamond decals on the glass
  const decal = (a0, a1) => rejilla(a0, a1, 0.45, 2.6, 3, 7, (a, b, c, d, i, j) => {
    if ((i + j) % 2) return;
    const x = (a + b) / 2, y = (c + d) / 2;
    cuad([x - 0.1, y, -0.035], [x, y - 0.13, -0.035], [x + 0.1, y, -0.035], [x, y + 0.13, -0.035], 'liso', 0xaab3b7);
  });
  decal(1.65, 2.55);
  decal(3.1, 3.75);
  aviso('frente', 3.9, 4.55, 1.2, 2.45, -0.07, 'PROMO', { fondo: 0xf0b52a, tinta: 0xc8242b });
  // recessed entrance
  ventana('frente', 6.35, 8.05, 0.05, 2.6, 0.4, { vidrio: 0x333e45, marco: 0x9da1a2, nx: 2, ny: 1 });
  caja(6.35, 8.05, 1.85, 1.95, 0.28, 0.4, 'metal', ALU);
  aviso('frente', 6.65, 7.75, 2.0, 2.5, 0.32, 'OXXO', { fondo: 0xc9222a, tinta: 0xffffff });
  aviso('frente', 6.65, 7.5, 0.5, 1.2, 0.32, 'OXXO', { fondo: 0xc9222a, tinta: 0xffffff });
  // corner window
  ventana('frente', 8.5, 10.2, 0.35, 2.7, 0, { vidrio: 0x46535a, marco: ALU, nx: 2, ny: 1 });
  aviso('frente', 8.65, 9.3, 1.45, 2.5, -0.07, 'PROMO', { fondo: 0xf0b52a, tinta: 0xc8242b });
  aviso('frente', 9.45, 10.05, 0.55, 1.3, -0.07, 'OXXO', { fondo: 0xc9222a, tinta: 0xffffff });

  // ---------- SIDE STREET: GROUND FLOOR ----------
  ventana('der', 0.6, 2.1, 0.05, 2.62, 10.7, { vidrio: DARK, marco: 0x8f9495, nx: 2, ny: 1 });
  aviso('der', 0.95, 1.75, 1.3, 2.4, 10.78, 'PROMO', { fondo: 0xe8c22e, tinta: 0xb3262b });
  ventana('der', 3.3, 5.5, 1.2, 2.72, W, { vidrio: DARK, marco: ALU, nx: 2, ny: 1 });
  ventana('der', 7.2, 8.1, 1.4, 2.72, W, { vidrio: 0x59656b, marco: 0xd9d9d2, nx: 1, ny: 1 });
  aviso('der', 7.35, 7.95, 1.6, 2.55, W + 0.07, 'OXXO', { fondo: 0xd9cfae, tinta: 0x8a3b2c });
  // blue snack advertisement
  caja(W, W + 0.05, 0.1, 2.85, 8.8, 11.0, 'liso', 0x3a8fd0);
  aviso('der', 9.0, 10.8, 1.95, 2.55, W + 0.065, 'ma-yo ne-sa', { fondo: 0x3a8fd0, tinta: 0xf3efd2 });
  aviso('der', 8.85, 9.35, 2.6, 2.8, W + 0.065, 'NUEVO', { fondo: RED, tinta: 0xffffff });
  cuad([W + 0.065, 0.45, 9.0], [W + 0.065, 0.3, 9.9], [W + 0.065, 1.3, 10.1], [W + 0.065, 1.5, 9.2], 'liso', 0x1f4fa0);
  for (const [z, y] of [[10.35, 1.7], [10.6, 1.3], [10.3, 0.95], [10.65, 0.75], [9.75, 1.65]]) {
    cuad([W + 0.075, y, z - 0.17], [W + 0.075, y - 0.13, z], [W + 0.075, y, z + 0.17], [W + 0.075, y + 0.13, z], 'liso', 0xefc04a);
  }
  aviso('der', 10.2, 10.85, 0.2, 0.5, W + 0.065, 'OXXO', { fondo: RED, tinta: 0xffffff });
  // louvred panel
  caja(W, W + 0.05, 0.9, 2.8, 11.25, 12.25, 'metal', 0x89979e);
  for (let i = 0; i < 12; i++) {
    const y = 0.98 + i * 0.15;
    caja(W + 0.04, W + 0.09, y, y + 0.07, 11.32, 12.18, 'metal', 0xa3afb4);
  }
  // metal doors
  caja(W, W + 0.05, 0, 2.8, 12.5, 14.0, 'metal', 0x82919a);
  ventana('der', 12.6, 13.2, 1.1, 2.65, W + 0.05, { vidrio: 0x4b575e, marco: 0x9aa6ab, grosor: 0.05, saliente: 0.04, nx: 3, ny: 1 });
  ventana('der', 13.3, 13.9, 1.1, 2.65, W + 0.05, { vidrio: 0x4b575e, marco: 0x9aa6ab, grosor: 0.05, saliente: 0.04, nx: 3, ny: 1 });
  // roller shutter of the last unit
  caja(W, W + 0.05, 0, 2.8, 15.0, 17.5, 'metal', 0x8b9296);
  for (let i = 0; i < 10; i++) {
    caja(W + 0.04, W + 0.075, 0.15 + i * 0.26, 0.22 + i * 0.26, 15.05, 17.45, 'metal', 0x6f777b);
  }
  // low ventilation grilles
  for (const z of [4.9, 6.2, 7.9]) {
    pano('der', z, z + 0.5, 0.25, 0.5, W + 0.015, 'metal', DARK);
    for (let k = 0; k < 3; k++) caja(W, W + 0.04, 0.25, 0.5, z + 0.1 + k * 0.13, z + 0.13 + k * 0.13, 'metal', 0x9aa6ab);
  }
  // pilasters
  for (const z of [6.75, 14.4]) caja(W, W + 0.08, 0, 2.85, z, z + 0.25, 'ladrillo', BLUE);

  // ---------- DOWNPIPES ----------
  caja(0.75, 0.87, 3.2, 6.35, -0.13, 0, 'metal', 0x8c8f90);
  caja(W, W + 0.11, 4.25, 6.35, 7.7, 7.81, 'metal', 0xc3c0b8);
  caja(W, W + 0.11, 4.25, 6.35, 11.8, 11.91, 'metal', 0xc3c0b8);
  // security camera
  caja(0.1, 0.25, 5.3, 5.42, -0.35, 0, 'metal', WHITE);

  // ---------- BACK (inferred) ----------
  for (const x of [1.6, 5.0, 8.4]) {
    ventana('fondo', x, x + 1.5, 4.6, 5.8, 17.94, { vidrio: GLASS, marco: ALU, saliente: 0.05, nx: 2, ny: 1 });
    pano('fondo', x, x + 1.5, 4.6, 5.8, 18, 'vidrio', GLASS);
  }
}
