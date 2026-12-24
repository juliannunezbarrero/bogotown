export const medidas = { ancho: 16.6, fondo: 10.4, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x9c2b33, GRIS = 0x9da29c, CLARO = 0xb4b8b1, OSC = 0x4b4d55;
  const NEGRO = 0x1d1f21, VID = 0x39454b, COP = 0x777c78, TECHO = 0x80827f;

  // ===== LEFT VOLUME (red frame, three storeys) =====
  caja(0, 5.4, 0, 7.0, 1.0, 8.4, 'liso', GRIS);
  caja(0, 5.4, 7.0, 9.1, 1.7, 8.4, 'liso', GRIS);
  caja(0, 0.55, 0, 7.8, 0.7, 1.7, 'liso', OSC);
  caja(3.3, 5.4, 0, 7.8, 0.7, 1.7, 'liso', ROJO);
  caja(0, 5.4, 7.8, 9.4, 0.7, 1.7, 'liso', ROJO);
  caja(0.55, 3.3, 0, 0.2, 0.7, 1.0, 'concreto', 0x55575a);
  caja(0.55, 3.3, 3.0, 3.85, 0.7, 1.0, 'liso', CLARO);
  caja(0.55, 3.3, 5.7, 7.0, 0.7, 1.0, 'liso', CLARO);
  // red coping, parapets and light side return
  caja(0, 5.45, 9.4, 9.46, 0.66, 1.75, 'metal', 0x71343a);
  caja(0, 0.2, 9.1, 9.4, 1.7, 8.4, 'liso', GRIS);
  caja(5.2, 5.4, 9.1, 9.4, 1.7, 8.4, 'liso', CLARO);
  caja(0.2, 5.2, 9.1, 9.4, 8.2, 8.4, 'liso', GRIS);
  pano('der', 1.0, 8.4, 7.5, 9.4, 5.415, 'liso', CLARO);
  techo(0.2, 5.2, 1.75, 8.2, 9.115, 'concreto', TECHO);
  // glazing, recessed inside the frame
  ventana('frente', 0.55, 3.3, 0.2, 3.0, 0.98, {vidrio: 0x66706c, marco: 0xb9bcb8, nx: 2, ny: 1});
  ventana('frente', 0.55, 3.3, 3.85, 5.7, 0.98, {vidrio: VID, marco: 0x9b9f9e, nx: 2, ny: 1});
  ventana('frente', 0.55, 3.3, 7.0, 7.8, 1.68, {vidrio: VID, marco: 0x53585a, nx: 3, ny: 1});
  // illuminated square sign in the second floor window
  const x0 = 2.2, x1 = 3.1, y0 = 4.3, y1 = 5.3;
  pano('frente', x0, x1, y0, y1, 0.9, 'liso', 0x596066);
  caja(x0, x1, y0, y0 + 0.05, 0.87, 0.98, 'liso', 0xf3fbff);
  caja(x0, x1, y1 - 0.05, y1, 0.87, 0.98, 'liso', 0xf3fbff);
  caja(x0, x0 + 0.05, y0, y1, 0.87, 0.98, 'liso', 0xf3fbff);
  caja(x1 - 0.05, x1, y0, y1, 0.87, 0.98, 'liso', 0xf3fbff);

  // ===== CENTRAL GREY VOLUME =====
  caja(5.4, 13.6, 0, 7.5, 1.1, 8.4, 'liso', GRIS);
  caja(5.4, 13.6, 5.85, 8.0, 0.9, 1.1, 'liso', GRIS);
  caja(8.65, 13.6, 0, 5.85, 0.9, 1.1, 'liso', GRIS);
  caja(5.4, 8.65, 0, 3.55, 0.9, 1.1, 'liso', GRIS);
  caja(13.4, 13.6, 7.5, 8.0, 1.1, 2.6, 'liso', GRIS);
  caja(5.42, 13.65, 8.0, 8.07, 0.84, 1.15, 'metal', COP);
  techo(5.42, 13.4, 1.1, 3.5, 7.515, 'concreto', TECHO);
  // second floor strip: glass, blank panel, glass
  ventana('frente', 5.45, 6.25, 3.55, 5.85, 1.08, {vidrio: VID, marco: 0x8d9290});
  caja(6.25, 7.7, 3.55, 5.85, 0.98, 1.1, 'liso', CLARO);
  caja(6.25, 7.7, 4.68, 4.7, 0.97, 0.99, 'liso', 0x8b908b);
  ventana('frente', 7.7, 8.65, 3.55, 5.85, 1.08, {vidrio: VID, marco: 0x8d9290});
  // lettering
  aviso('frente', 7.6, 11.5, 6.92, 7.5, 0.88, 'KitchenAid', {fondo: GRIS, tinta: 0xf0f1ee});
  aviso('frente', 7.6, 11.1, 6.5, 6.9, 0.88, 'EXPERIENCE STORE', {fondo: GRIS, tinta: 0xe6e8e4});

  // set-back upper volumes
  caja(5.42, 11.3, 7.5, 8.9, 3.5, 8.4, 'liso', CLARO);
  caja(5.42, 11.3, 8.9, 8.97, 3.45, 8.4, 'metal', COP);
  techo(5.6, 11.2, 3.65, 8.2, 8.985, 'concreto', TECHO);
  caja(11.3, 13.6, 7.5, 9.8, 2.6, 8.4, 'liso', GRIS);
  caja(11.25, 13.6, 9.8, 9.87, 2.55, 8.4, 'metal', COP);
  techo(11.4, 13.5, 2.7, 8.2, 9.885, 'concreto', TECHO);
  // rooftop equipment
  caja(7.2, 8.4, 8.95, 9.7, 5.6, 6.6, 'metal', 0xa5a9a8);
  caja(2.0, 3.0, 9.1, 9.75, 5.5, 6.5, 'metal', 0xa5a9a8);

  // ===== RIGHT SET-BACK WING =====
  caja(13.6, 16.5, 0, 9.7, 2.3, 10.15, 'liso', GRIS);
  // raised frame leaves two sunken panels
  caja(13.6, 13.95, 0, 10.0, 2.1, 2.3, 'liso', GRIS);
  caja(16.1, 16.5, 0, 10.0, 2.1, 2.3, 'liso', GRIS);
  caja(13.95, 16.1, 9.1, 10.0, 2.1, 2.3, 'liso', GRIS);
  caja(13.95, 16.1, 6.2, 6.8, 2.1, 2.3, 'liso', GRIS);
  caja(13.95, 16.1, 0, 3.7, 2.1, 2.3, 'liso', GRIS);
  pano('frente', 13.95, 16.1, 3.7, 6.2, 2.285, 'liso', 0x91968f);
  pano('frente', 13.95, 16.1, 6.8, 9.1, 2.285, 'liso', 0x969b94);
  // parapets and roof
  caja(13.6, 13.8, 9.7, 10.0, 2.3, 10.15, 'liso', GRIS);
  caja(16.3, 16.5, 9.7, 10.0, 2.3, 10.15, 'liso', GRIS);
  caja(13.8, 16.3, 9.7, 10.0, 9.95, 10.15, 'liso', GRIS);
  caja(13.6, 16.52, 10.0, 10.07, 2.05, 2.35, 'metal', COP);
  techo(13.8, 16.3, 2.3, 9.95, 9.715, 'concreto', TECHO);
  // small corrugated lean-to roof
  inclinado(13.95, 16.5, 1.85, 1.86, 2.2, 2.1, 'metal', 0xaaa79b);
  caja(13.95, 16.5, 1.78, 1.85, 1.86, 2.1, 'metal', 0x6d6b65);
  for (let i = 0; i <= 12; i++) {
    const x = 13.98 + i * 0.205;
    cuad([x, 1.87, 1.86], [x + 0.04, 1.87, 1.86], [x + 0.04, 2.22, 2.1], [x, 2.22, 2.1], 'metal', 0x77756e);
  }

  // ===== PROJECTING BLACK SHOPFRONT =====
  caja(3.9, 13.7, 0, 3.2, 0.25, 0.9, 'metal', NEGRO);
  caja(3.7, 13.95, 3.2, 3.38, -0.05, 0.9, 'metal', NEGRO);
  caja(3.9, 13.72, 0, 0.18, 0.2, 0.3, 'concreto', 0x4b4c4c);

  // poster 1: cooking classes
  pano('frente', 4.0, 5.4, 0.25, 2.95, 0.235, 'liso', 0xd891b5);
  pano('frente', 4.0, 5.4, 1.65, 2.95, 0.225, 'liso', 0x563234);
  aviso('frente', 4.1, 5.3, 2.05, 2.35, 0.21, 'Donde los sabores', {fondo: 0x563234, tinta: 0xffffff});
  aviso('frente', 4.1, 5.3, 1.75, 2.02, 0.21, 'y los momentos se crean', {fondo: 0x563234, tinta: 0xffffff});
  aviso('frente', 4.45, 5.35, 1.15, 1.5, 0.21, 'Clases de cocina', {fondo: 0xd891b5, tinta: 0x8b2338});
  pano('frente', 4.12, 4.6, 0.4, 0.62, 0.215, 'liso', 0xa91f30);
  pano('frente', 4.12, 4.72, 0.82, 1.0, 0.215, 'liso', 0xa91f30);
  pano('frente', 4.35, 4.7, 0.6, 0.8, 0.215, 'liso', 0xcfd0d0);

  // poster 2: Lovers season
  pano('frente', 5.55, 7.15, 0.25, 2.95, 0.235, 'liso', 0xdca5cb);
  aviso('frente', 5.8, 6.9, 2.65, 2.87, 0.22, 'KitchenAid', {fondo: 0xdca5cb, tinta: 0x9d2036});
  aviso('frente', 5.7, 7.0, 2.2, 2.65, 0.22, 'Lovers', {fondo: 0xdca5cb, tinta: 0xb12342});
  pano('frente', 5.82, 6.42, 0.55, 2.0, 0.22, 'metal', 0xb9bdc0);
  pano('frente', 6.11, 6.13, 1.05, 2.0, 0.21, 'liso', 0x62666a);
  pano('frente', 5.82, 6.42, 1.02, 1.05, 0.21, 'liso', 0x62666a);
  pano('frente', 6.55, 6.95, 0.6, 0.72, 0.22, 'liso', 0xaf2434);
  pano('frente', 6.55, 6.67, 0.72, 1.2, 0.22, 'liso', 0xaf2434);
  pano('frente', 6.55, 6.98, 1.2, 1.38, 0.22, 'liso', 0xaf2434);
  pano('frente', 6.7, 6.95, 0.8, 1.1, 0.22, 'liso', 0xd6d7d8);

  // glass bays; several are outlined with white LED strips
  const bays = [
    [7.25, 8.4, 0], [8.4, 9.65, 1], [9.65, 10.7, 0],
    [10.7, 11.45, 1], [11.45, 12.2, 1], [12.2, 13.0, 1], [13.0, 13.65, 0]
  ];
  for (const [a, b, led] of bays) {
    ventana('frente', a, b, 0.18, 3.05, 0.24, {vidrio: 0x2d383d, marco: NEGRO, grosor: 0.05});
    if (led) {
      const l = a + 0.07, r = b - 0.07, c = 0xeaf8ff;
      pano('frente', l, r, 2.62, 2.66, 0.17, 'liso', c);
      pano('frente', l, r, 0.26, 0.3, 0.17, 'liso', c);
      pano('frente', l, l + 0.04, 0.26, 2.66, 0.17, 'liso', c);
      pano('frente', r - 0.04, r, 0.26, 2.66, 0.17, 'liso', c);
    }
  }
  // entrance door handles
  caja(12.92, 12.95, 1.0, 1.6, 0.13, 0.25, 'metal', 0xc5c8c9);
  caja(13.09, 13.12, 1.0, 1.6, 0.13, 0.25, 'metal', 0xc5c8c9);
  ventana('der', 0.27, 0.88, 0.18, 3.05, 13.71, {vidrio: 0x2d383d, marco: NEGRO, grosor: 0.05});

  // ===== BACK (inferred) =====
  rejilla(0.6, 13.0, 3.7, 6.7, 5, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 8.41, {vidrio: VID, marco: 0x707574, nx: 2});
  }, {margenX: 0.5, margenY: 0.7});
  ventana('fondo', 14.3, 15.8, 4.2, 5.6, 10.16, {vidrio: VID, marco: 0x707574, nx: 2});
  ventana('fondo', 14.3, 15.8, 7.2, 8.6, 10.16, {vidrio: VID, marco: 0x707574, nx: 2});
  pano('fondo', 6.2, 7.2, 0, 2.2, 8.415, 'metal', 0x555b5d);
}
