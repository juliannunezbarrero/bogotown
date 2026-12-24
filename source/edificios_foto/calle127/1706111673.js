export const medidas = { ancho: 13.0, fondo: 30.2, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e8, BLANCO2 = 0xdedfdf, CREMA = 0xd9d3c8, ROSA = 0xd08aa6;
  const TEJA = 0xa9654a, TEJA2 = 0x8a5040, GRIS = 0x8d8d8a, OSCURO = 0x3a3b3d;
  const AZUL = 0x1f56b0, VID = 0x46525c;

  // ---------- 1. LAUNDRY SHOP (x 0..3.6) ----------
  caja(0.05, 3.6, 0, 3.3, 0.55, 6.0, 'liso', BLANCO);
  caja(0.05, 0.25, 0, 3.85, 0, 6.0, 'liso', BLANCO);        // blank left party wall
  caja(0.03, 0.29, 3.85, 3.92, 0, 6.0, 'concreto', 0xc9c9c6);
  caja(0.25, 0.62, 0, 3.3, 0, 0.55, 'liso', BLANCO);
  caja(3.3, 3.6, 0, 3.3, 0, 0.55, 'liso', BLANCO);
  caja(0.25, 3.6, 3.05, 3.35, 0, 0.55, 'liso', BLANCO2);
  caja(0.25, 3.6, 3.35, 3.45, 0, 0.3, 'metal', OSCURO);
  caja(3.5, 3.65, 3.3, 3.8, 0.1, 6.0, 'liso', BLANCO2);
  inclinado(0.25, 3.5, 3.4, 0.05, 3.78, 6.0, 'ladrillo', TEJA2);
  // painted blue stripe and joints on the side wall
  pano('izq', 0.4, 0.68, 0, 2.5, 0.03, 'liso', 0x3f7fd0);
  pano('izq', 0.7, 6.0, 1.95, 1.98, 0.04, 'liso', 0xc6c7c8);
  // rolled-up shutter
  caja(0.62, 3.3, 2.5, 3.05, 0.35, 0.55, 'metal', 0xe2e2e0);
  for (let i = 0; i < 5; i++) pano('frente', 0.62, 3.3, 2.55 + i * 0.1, 2.575 + i * 0.1, 0.34, 'metal', 0xb5b5b3);
  // shop windows and centre door
  caja(0.62, 1.55, 0, 1.0, 0.4, 0.55, 'liso', BLANCO);
  caja(2.3, 3.3, 0, 1.0, 0.4, 0.55, 'liso', BLANCO);
  ventana('frente', 0.65, 1.5, 1.1, 2.48, 0.55, {vidrio: VID, marco: 0xe8e8e8, nx: 2});
  ventana('frente', 1.55, 2.28, 0.75, 2.2, 0.55, {vidrio: VID, marco: 0xf0f0f0, grosor: 0.08});
  ventana('frente', 2.33, 3.28, 1.1, 2.48, 0.55, {vidrio: VID, marco: 0xe8e8e8, nx: 2});
  caja(0.62, 1.55, 1.0, 1.1, 0.25, 0.55, 'liso', ROSA);
  caja(2.3, 3.3, 1.0, 1.1, 0.25, 0.55, 'liso', ROSA);
  caja(1.55, 2.3, 0.62, 0.74, 0.3, 0.55, 'liso', ROSA);
  caja(0.62, 3.3, 0, 0.14, 0.3, 0.55, 'liso', ROSA);
  // meter box with louvre
  pano('frente', 0.12, 0.42, 0.35, 1.0, -0.01, 'metal', 0xcfcfcc);
  for (let i = 0; i < 5; i++) pano('frente', 0.15, 0.39, 0.42 + i * 0.11, 0.46 + i * 0.11, -0.02, 'metal', 0x8f908f);
  // signs
  caja(0.08, 0.58, 1.25, 2.5, -0.05, 0, 'liso', 0xe9d9dc);
  aviso('frente', 0.08, 0.58, 2.2, 2.5, -0.07, 'SASTRERIA', {fondo: 0xf2e6e6, tinta: 0xc02f45});
  aviso('frente', 0.08, 0.58, 1.38, 2.2, -0.07, 'BABUCHAS', {fondo: 0xf0b9a0, tinta: 0x2458a8});
  pano('frente', 0.08, 0.58, 1.25, 1.38, -0.07, 'liso', AZUL);
  caja(2.45, 3.45, 2.05, 3.2, -0.08, 0, 'liso', 0xeeeef2);
  aviso('frente', 2.45, 3.45, 2.8, 3.2, -0.1, 'LAVANDERIA', {fondo: 0xf4f0f2, tinta: 0xc82840});
  aviso('frente', 2.45, 3.45, 2.32, 2.8, -0.1, 'SASTRERIA', {fondo: 0xf4f0f2, tinta: 0x2458a8});
  aviso('frente', 2.45, 3.45, 2.05, 2.32, -0.1, '313 858 72', {fondo: 0x1f56a8, tinta: 0xffffff});
  // roof-mounted billboard
  caja(0.3, 3.5, 3.42, 4.5, 0.1, 0.22, 'metal', 0x8f9c94);
  aviso('frente', 0.35, 3.45, 4.02, 4.45, 0.08, 'Lucymax', {fondo: 0xb3c4b8, tinta: 0xc42a55});
  aviso('frente', 0.35, 3.45, 3.76, 4.02, 0.08, 'Tecnologia Ecologica', {fondo: 0xb3c4b8, tinta: 0x3f8a48});
  aviso('frente', 0.35, 3.45, 3.48, 3.76, 0.08, 'Lavado de Ropa Blanca - Cuero y Gamuza', {fondo: 0xb3c4b8, tinta: 0xb03a4a});

  // ---------- 2. WHITE GARAGE (x 3.6..7.2) ----------
  caja(3.6, 7.2, 0, 3.25, 0.12, 11.0, 'liso', BLANCO);
  caja(3.6, 3.78, 0, 3.4, 0, 0.12, 'liso', BLANCO);
  caja(7.02, 7.2, 0, 3.4, 0, 1.0, 'liso', BLANCO);
  caja(3.6, 7.2, 2.55, 3.4, 0, 0.3, 'liso', BLANCO);
  caja(3.6, 7.2, 3.4, 3.47, -0.05, 0.35, 'metal', 0x6f706f);
  techo(3.65, 7.2, 0.35, 11.0, 3.27, 'concreto', GRIS);
  pano('frente', 3.8, 7.0, 0.04, 2.53, 0.1, 'metal', 0xe4e5e4);
  for (let i = 1; i < 4; i++) pano('frente', 3.8 + i * 0.8 - 0.012, 3.8 + i * 0.8 + 0.012, 0.04, 2.53, 0.09, 'liso', 0xb4b5b5);
  pano('frente', 5.75, 5.85, 1.05, 1.2, 0.08, 'metal', 0x555555);
  caja(4.4, 6.5, 2.62, 3.2, -0.06, 0, 'liso', 0x94704e);
  aviso('frente', 4.45, 6.45, 2.67, 3.15, -0.08, 'CORTE', {fondo: 0x94704e, tinta: 0xe9dfc9});

  // ---------- 3. PRAXIS (x 7.2..12.85) ----------
  caja(7.2, 12.85, 0, 5.0, 1.0, 21.0, 'liso', BLANCO);
  caja(7.2, 12.85, 5.0, 5.5, 1.0, 1.2, 'liso', BLANCO);
  caja(7.18, 12.87, 5.5, 5.55, 1.0, 1.24, 'liso', 0xcfd0d0);
  cuad([7.22, 5.0, 1.2], [7.22, 5.0, 4.5], [7.22, 5.08, 4.5], [7.22, 5.5, 1.2], 'liso', 0xcdd6df);
  cuad([12.83, 5.0, 1.2], [12.83, 5.0, 4.5], [12.83, 5.08, 4.5], [12.83, 5.5, 1.2], 'liso', BLANCO2);
  techo(7.25, 12.8, 1.2, 11.0, 5.02, 'concreto', GRIS);

  // side display windows with photo vinyls
  const foto = (a0, a1) => {
    ventana('frente', a0, a1, 0.3, 3.5, 1.0, {vidrio: 0x59636a, marco: 0xc9cbcc, nx: 2, ny: 4});
    const tonos = [0x9fa79a, 0x6b5148, 0xb58f7c, 0x7e8f9c, 0x8d5a4c, 0xc9b6a6, 0xa8b5bd, 0xc7a894];
    rejilla(a0 + 0.1, a1 - 0.1, 0.4, 3.4, 2, 4, (b0, b1, c0, c1, i, j) => {
      if ((i + j) % 2 === 0) pano('frente', b0 + 0.06, b1 - 0.06, c0 + 0.08, c1 - 0.3, 0.975, 'liso', tonos[(i * 3 + j) % 8]);
    });
  };
  foto(7.45, 8.75);
  foto(11.3, 12.6);

  // entrance: glazed double door with vinyl
  ventana('frente', 8.95, 11.1, 0.03, 2.5, 1.0, {vidrio: 0x9fb4c2, marco: 0xb9bdc0, nx: 2, grosor: 0.08});
  const lineas = ['Gerencia Mental', 'Danzaterapia', 'Musicoterapia', 'Ludoterapia', 'Estimulacion Cognitiva', 'Talleres de Lectura'];
  for (let i = 0; i < 6; i++)
    aviso('frente', 9.1, 9.95, 2.02 - i * 0.2, 2.16 - i * 0.2, 0.96, lineas[i], {fondo: 0xaebfca, tinta: 0x2c4a86});
  pano('frente', 10.3, 10.85, 0.3, 1.1, 0.965, 'liso', 0x4c6fae);
  pano('frente', 10.42, 10.73, 1.1, 1.55, 0.965, 'liso', 0xd9b39c);
  pano('frente', 10.38, 10.77, 1.55, 1.75, 0.965, 'liso', 0xd8d5cd);
  caja(9.97, 10.0, 0.95, 1.3, 0.9, 1.0, 'metal', 0x777777);
  caja(10.05, 10.08, 0.95, 1.3, 0.9, 1.0, 'metal', 0x777777);
  pano('frente', 9.9, 10.15, 2.55, 2.67, 0.98, 'liso', 0x2f8a55);

  // sign over the entrance
  caja(8.95, 11.1, 2.78, 3.5, 0.93, 1.0, 'liso', 0xd5dbe4);
  aviso('frente', 9.0, 11.05, 3.08, 3.46, 0.91, 'Club De Dia Señor', {fondo: 0xd5dbe4, tinta: 0x27398a});
  aviso('frente', 9.0, 11.05, 2.82, 3.08, 0.91, '6016208190 - 3204131373', {fondo: 0xd5dbe4, tinta: 0x3a3f66});
  // line of services
  aviso('frente', 7.5, 12.75, 3.72, 3.98, 0.97, 'Medicina - Fisioterapia - Terapia Ocupacional - Fonoaudiologia - Psicologia', {fondo: BLANCO, tinta: 0x55565a});
  // main logo
  aviso('frente', 8.85, 10.75, 4.2, 5.05, 0.95, 'praxis', {fondo: BLANCO, tinta: 0x1c57b8});
  aviso('frente', 10.8, 11.4, 4.25, 4.55, 0.95, 'IPS', {fondo: BLANCO, tinta: 0x77787c});

  // half discs built from vertical strips
  const domo = (cx, y, r, h, z, col) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * (0.02 + 0.96 * i / n), t1 = Math.PI * (0.02 + 0.96 * (i + 1) / n);
      const xa = cx - r * Math.cos(t0), xb = cx - r * Math.cos(t1);
      cuad([xa, y, z], [xb, y, z], [xb, y + h * Math.sin(t1), z], [xa, y + h * Math.sin(t0), z], 'liso', col);
    }
  };
  domo(7.65, 4.12, 0.42, 0.85, 0.96, AZUL);
  domo(8.12, 4.12, 0.36, 0.68, 0.94, 0x8e9094);
  domo(8.52, 4.12, 0.24, 0.27, 0.92, 0xc9343c);
  // small dots over the logo
  domo(10.05, 5.06, 0.13, 0.24, 0.94, AZUL);
  domo(10.28, 5.06, 0.11, 0.18, 0.93, 0x8e9094);
  domo(10.44, 5.06, 0.08, 0.12, 0.92, 0xc9343c);
  // planters
  for (const [a, b] of [[7.4, 8.8], [11.25, 12.7]]) {
    caja(a, b, 0, 0.4, 0.6, 1.0, 'liso', 0xbdb9b1);
    pano('frente', a, b, 0.19, 0.21, 0.59, 'liso', 0x8f8b84);
    techo(a + 0.05, b - 0.05, 0.65, 0.98, 0.41, 'liso', 0x4d6138);
  }

  // ---------- 4. SET-BACK TWO-STOREY VOLUME behind the shop ----------
  caja(0.05, 3.8, 0, 6.35, 6.0, 21.0, 'liso', CREMA);
  caja(0.02, 3.95, 6.35, 6.55, 5.45, 21.0, 'concreto', 0xa39c92);
  inclinado(0.02, 3.95, 6.56, 5.45, 6.75, 6.6, 'ladrillo', TEJA2);
  inclinado(0.02, 3.95, 6.56, 7.75, 6.75, 6.6, 'ladrillo', TEJA2);
  ventana('frente', 0.65, 3.1, 4.25, 5.95, 6.0, {vidrio: VID, marco: 0xe6e3dc, nx: 4});
  caja(0.55, 3.2, 4.12, 4.23, 5.88, 6.0, 'concreto', 0xc4beb3);
  // diamond security grille
  const w = 0.6125;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) {
    const a = 0.65 + i * w, b = a + w, c = 4.25 + j * 0.85, d = c + 0.85, g = 0.03, z = 5.93;
    cuad([a, c, z], [a + g, c, z], [b, d, z], [b - g, d, z], 'metal', 0xd6d3cc);
    cuad([b - g, c, z], [b, c, z], [a + g, d, z], [a, d, z], 'metal', 0xd6d3cc);
  }

  // ---------- 5. TILE-ROOFED HOUSE behind garage and Praxis ----------
  caja(3.8, 11.4, 0, 6.3, 11.0, 21.0, 'liso', 0xd6c5b8);
  const zR = 16.0, yR = 8.9, yE = 6.2;
  inclinado(3.65, 11.55, yE, 10.65, yR, zR, 'ladrillo', TEJA);
  inclinado(3.65, 11.55, yE, 21.35, yR, zR, 'ladrillo', TEJA);
  for (const x of [3.82, 11.38])
    cuad([x, 6.25, 11.0], [x, 6.25, 21.0], [x, 8.84, zR + 0.05], [x, 8.84, zR - 0.05], 'liso', 0xd6c5b8);
  caja(3.65, 11.55, 8.82, 8.96, zR - 0.12, zR + 0.12, 'ladrillo', TEJA2);
  caja(3.65, 11.55, 6.1, 6.2, 10.65, 11.0, 'liso', 0x8b6a55);
  caja(3.65, 11.55, 6.1, 6.2, 21.0, 21.35, 'liso', 0x8b6a55);
  // tile ribs on the street slope
  for (let i = 0; i <= 26; i++) {
    const x = 3.68 + i * 0.3;
    inclinado(x, x + 0.07, yE + 0.03, 10.66, yR + 0.02, zR, 'ladrillo', TEJA2);
  }
  ventana('frente', 4.3, 5.5, 4.1, 5.5, 11.0, {vidrio: VID, marco: 0xe8e4dd, nx: 2});
  ventana('frente', 5.95, 6.95, 4.1, 5.5, 11.0, {vidrio: VID, marco: 0xe8e4dd, nx: 2});
  rejilla(4.2, 11.0, 4.0, 5.6, 4, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0 + 0.25, a1 - 0.25, y0, y1, 21.0, {vidrio: VID, marco: 0xe0ddd6, nx: 2}));
  ventana('fondo', 0.9, 2.9, 4.0, 5.5, 21.0, {vidrio: VID, marco: 0xe0ddd6, nx: 3});

  // ---------- 6. LOW REAR VOLUMES around the patios ----------
  caja(0.1, 12.85, 0, 3.2, 21.0, 23.95, 'liso', BLANCO2);
  techo(0.1, 12.85, 21.0, 23.95, 3.22, 'concreto', GRIS);
  caja(3.7, 10.0, 0, 3.0, 23.95, 26.7, 'liso', BLANCO2);
  techo(3.7, 10.0, 23.95, 26.7, 3.02, 'concreto', GRIS);
  caja(0.15, 11.0, 0, 3.2, 26.7, 30.0, 'liso', CREMA);
  inclinado(0.15, 11.0, 3.22, 30.0, 3.7, 26.7, 'ladrillo', TEJA);
  pano('frente', 0.15, 11.0, 3.2, 3.7, 26.7, 'liso', CREMA);
  for (const x of [0.16, 10.99])
    cuad([x, 3.2, 26.7], [x, 3.2, 30.0], [x, 3.22, 30.0], [x, 3.7, 26.7], 'liso', CREMA);
  ventana('fondo', 0.9, 2.5, 0.05, 2.3, 23.95, {vidrio: VID, marco: 0xd0d0cc, nx: 2});
  ventana('fondo', 10.7, 12.3, 1.0, 2.3, 23.95, {vidrio: VID, marco: 0xd0d0cc, nx: 2});
  ventana('frente', 0.9, 2.9, 1.0, 2.3, 26.7, {vidrio: VID, marco: 0xd0d0cc, nx: 2});
  rejilla(0.5, 10.6, 1.1, 2.3, 4, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0, y1, 30.0, {vidrio: VID, marco: 0xd0d0cc, nx: 2}));
}
