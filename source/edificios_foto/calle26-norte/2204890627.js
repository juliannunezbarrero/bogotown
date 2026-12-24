export const medidas = { ancho: 7.2, fondo: 13.4, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.12, D = 13.3;
  const AZUL = 0x2747a0, AZUL2 = 0x2a62b8, BLANCO = 0xdedfe0, NEGRO = 0x24272b,
        GRANATE = 0x6b1a26, CREMA = 0xe6e8e6, ROJO = 0xb3202a, GRIS = 0x8b8d8e;

  // ---------- Massing ----------
  caja(0, W, 0, 2.6, 0.8, D, 'liso', BLANCO);          // ground floor, set back behind shopfronts
  caja(0, W, 2.6, 4.66, 0, D, 'liso', BLANCO);         // second storey
  caja(0, W, 4.66, 7.3, 0, D, 'liso', AZUL);           // third storey
  // front piers and walls of the ground floor
  caja(0, 0.12, 0, 2.6, 0, 0.8, 'liso', AZUL2);
  caja(2.12, 2.74, 0, 2.6, 0, 0.8, 'liso', AZUL2);
  caja(2.74, 4.78, 0, 2.6, 0, 0.8, 'liso', BLANCO);
  caja(7.0, W, 0, 2.6, 0, 0.8, 'liso', BLANCO);
  // blue band stands slightly proud
  caja(0, W, 4.66, 5.74, -0.05, 0, 'liso', AZUL);
  // parapets and roof
  caja(0, W, 7.3, 8.1, 0, 0.18, 'liso', AZUL);
  caja(0, 0.16, 7.3, 8.1, 0.18, D, 'liso', BLANCO);
  caja(W - 0.16, W, 7.3, 8.1, 0.18, D, 'liso', AZUL);
  caja(0.16, W - 0.16, 7.3, 7.8, D - 0.16, D, 'liso', BLANCO);
  techo(0.16, W - 0.16, 0.18, D - 0.16, 7.32, 'concreto', GRIS);
  caja(1.2, 3.2, 7.3, 8.0, 9.6, 11.6, 'concreto', 0xa5a5a0);

  // ---------- Main sign ----------
  caja(0.06, W - 0.04, 7.05, 8.12, -0.1, 0, 'liso', CREMA);
  aviso('frente', 1.28, 7.0, 7.62, 8.07, -0.115, 'ALQUILER DE TODA CLASE DE VEHICULOS', {fondo: CREMA, tinta: 0x35383d});
  aviso('frente', 1.28, 7.0, 7.1, 7.61, -0.115, '314 324 9515', {fondo: CREMA, tinta: 0x3a6fb4});
  aviso('frente', 0.12, 1.25, 7.78, 8.07, -0.115, '4WD', {fondo: CREMA, tinta: 0x2f6cb8});
  aviso('frente', 0.12, 1.25, 7.62, 7.77, -0.115, 'RENT A CAR S.A.S', {fondo: 0x3a78bd, tinta: 0xffffff});

  // simple car drawing for the printed panels
  const coche = (x, y, w, p, color) => {
    const h = w * 0.2;
    pano('frente', x, x + w, y + h * 0.4, y + h * 1.35, p, 'liso', color);
    cuad([x + w * 0.16, y + h * 1.35, p], [x + w * 0.86, y + h * 1.35, p],
         [x + w * 0.7, y + h * 2.2, p], [x + w * 0.32, y + h * 2.2, p], 'liso', color);
    cuad([x + w * 0.26, y + h * 1.4, p - 0.006], [x + w * 0.76, y + h * 1.4, p - 0.006],
         [x + w * 0.66, y + h * 2.05, p - 0.006], [x + w * 0.35, y + h * 2.05, p - 0.006], 'liso', 0x3a4248);
    for (const c of [0.14, 0.68])
      pano('frente', x + w * c, x + w * (c + 0.17), y, y + h * 0.8, p - 0.006, 'liso', 0x202224);
  };
  coche(0.2, 7.14, 0.95, -0.115, 0x8d9a92);

  // ---------- Third-storey windows with printed panels ----------
  const y30 = 5.8, y31 = 6.95;
  const altas = [[0.15, 2.23, 0.33, 2.07], [2.47, 4.47, 2.62, 4.32], [4.77, 6.94, 4.9, 6.78]];
  for (const [a, b, c, d] of altas) {
    ventana('frente', a, b, y30, y31, 0, {vidrio: 0x4c5052, marco: NEGRO, grosor: 0.06, saliente: 0.07});
    pano('frente', c, d, y30 + 0.06, y31 - 0.06, -0.03, 'liso', 0xdfe6e3);
    caja(c - 0.04, c, y30, y31, -0.06, 0, 'metal', NEGRO);
    caja(d, d + 0.04, y30, y31, -0.06, 0, 'metal', NEGRO);
  }
  const colores = [[0x7a827c, 0x8f979a, 0x9c9a3c, 0xb9bec0], [], [0xb4b8b8, 0x9a8f35, 0xa9afb0, 0xc4c8c8]];
  for (const k of [0, 2]) {
    const c = altas[k][2], d = altas[k][3], m = (c + d) / 2;
    pano('frente', m - 0.008, m + 0.008, y30 + 0.06, y31 - 0.06, -0.037, 'liso', 0xa9b5b2);
    rejilla(c, d, y30 + 0.06, y31 - 0.06, 2, 2, (a0, a1, b0, b1, i, j) => {
      coche(a0 + 0.09, b0 + 0.09, (a1 - a0) - 0.18, -0.04, colores[k][i * 2 + j]);
    }, {margenX: 0, margenY: 0});
  }
  aviso('frente', 2.95, 3.95, 6.6, 6.87, -0.04, '4WD', {fondo: 0xdfe6e3, tinta: 0x2f6cb8});
  aviso('frente', 3.1, 3.95, 6.47, 6.59, -0.04, 'RENT A CAR S.A.S', {fondo: 0x4a8acb, tinta: 0xffffff});
  aviso('frente', 2.7, 4.27, 6.3, 6.45, -0.04, 'ALQUILER DE TODA CLASE DE VEHICULOS', {fondo: 0xdfe6e3, tinta: 0x33363a});
  aviso('frente', 2.7, 4.27, 6.13, 6.29, -0.04, 'CEL: 314 324 9515', {fondo: 0xdfe6e3, tinta: 0x3a6fb4});
  aviso('frente', 2.64, 4.3, 5.87, 6.0, -0.04, 'www.4wdrentacar.com', {fondo: 0x5b9bd0, tinta: 0x16202c});

  // ---------- Second-storey windows with patterned blinds ----------
  const y20 = 3.25, y21 = 4.6;
  const medias = [[0.15, 2.2, 0.51, 1.85, 0x927560], [2.4, 4.46, 2.75, 4.12, 0x876b58], [4.73, 6.99, 4.86, 6.8, 0x969082]];
  for (const [a, b, c, d, v] of medias) {
    ventana('frente', a, b, y20, y21, 0, {vidrio: v, marco: NEGRO, grosor: 0.06, saliente: 0.06});
    for (const m of [c, d]) caja(m - 0.02, m + 0.02, y20, y21, -0.05, 0, 'metal', NEGRO);
    const n = 12, s = (b - a - 0.12) / n;
    for (let i = 0; i < n; i++) {
      const x = a + 0.06 + i * s;
      if (i > 0) pano('frente', x - 0.005, x + 0.005, y20 + 0.06, y21 - 0.06, -0.018, 'liso', 0x66503f);
      for (let j = 0; j < 3; j++) {
        const y = y20 + 0.22 + j * 0.4 + (i % 2) * 0.18;
        if (y < y21 - 0.08) pano('frente', x, x + s, y, y + 0.012, -0.018, 'liso', 0x66503f);
      }
    }
    caja(a - 0.02, b + 0.02, y20 - 0.05, y20, -0.08, 0, 'concreto', 0xbfc0bf);
  }
  // cable conduit between windows
  caja(2.29, 2.32, 3.1, 4.66, -0.04, 0, 'liso', 0x3c4a60);

  // ---------- Left shop ----------
  pano('frente', 0.12, 2.12, 0, 2.6, 0.78, 'liso', 0x35302d);
  caja(0.12, 2.12, 2.36, 2.6, 0.08, 0.8, 'metal', 0x55595c);
  ventana('frente', 0.12, 0.8, 0, 2.36, 0.15, {vidrio: 0x59615f, marco: 0xb9bcbc, grosor: 0.05});
  ventana('frente', 1.42, 2.12, 0, 2.36, 0.15, {vidrio: 0x66706e, marco: 0xb9bcbc, grosor: 0.05});
  // stocked shelves at the back of the doorway
  for (let j = 0; j < 5; j++) {
    const y = 0.3 + j * 0.38;
    caja(0.82, 1.4, y, y + 0.03, 0.62, 0.8, 'metal', 0xb5b5b0);
    for (let i = 0; i < 6; i++)
      caja(0.84 + i * 0.093, 0.91 + i * 0.093, y + 0.03, y + 0.24, 0.66, 0.8, 'liso',
        [0x8c2c24, 0xb0892f, 0x3c5a80, 0x6e3a22, 0xa8a294][(i + j * 2) % 5]);
  }
  aviso('frente', 1.55, 1.78, 1.7, 2.1, 0.08, 'PASO DE JALEA', {fondo: 0xe8eaea, tinta: 0x30353a});
  // blue wall: bottles, brand and meter box
  const botellas = [0xb8402c, 0x3c8a4a, 0xb8402c, 0xd99a35];
  for (let i = 0; i < 4; i++) {
    const y = 0.6 + i * 0.47;
    pano('frente', 2.17, 2.25, y, y + 0.28, -0.012, 'liso', botellas[i]);
    pano('frente', 2.195, 2.225, y + 0.28, y + 0.4, -0.012, 'liso', botellas[i]);
  }
  aviso('frente', 2.36, 2.72, 2.12, 2.3, -0.012, 'POSTOBON', {fondo: AZUL2, tinta: 0xffffff});
  caja(2.31, 2.71, 1.42, 2.0, -0.1, 0, 'liso', 0xd3d5d5);
  pano('frente', 2.37, 2.48, 1.72, 1.88, -0.106, 'liso', 0x8f979b);
  pano('frente', 2.54, 2.65, 1.72, 1.88, -0.106, 'liso', 0x8f979b);

  // ---------- Awnings ----------
  const toldo = (x0, x1, yb, yv, yt, z, color, claro) => {
    inclinado(x0, x1, yv, z, yt, 0, 'liso', claro);
    caja(x0, x1, yb, yv, z, z + 0.04, 'liso', color);
    for (const x of [x0, x1])
      cuad([x, yb, z], [x, yv, z], [x, yt, 0], [x, yb, 0], 'liso', color);
  };
  toldo(0, 2.78, 2.58, 2.82, 3.1, -0.9, 0x234a92, 0x3f6fb5);
  for (let i = 0; i < 4; i++)
    aviso('frente', 0.18 + i * 0.66, 0.58 + i * 0.66, 2.62, 2.78, -0.912, 'POSTOBON', {fondo: 0x234a92, tinta: 0xffffff});
  toldo(4.55, W, 2.42, 2.64, 2.97, -0.9, GRANATE, 0x7c2230);
  aviso('frente', 5.15, 6.95, 2.45, 2.61, -0.912, 'PANADERIA Y PASTELERIA PANKEY', {fondo: GRANATE, tinta: 0xf0e8e4});

  // Pan Key lettering above the awning
  caja(5.28, 6.5, 2.92, 3.42, -0.13, 0, 'liso', BLANCO);
  aviso('frente', 5.55, 6.5, 2.98, 3.38, -0.142, 'PAN KEY', {fondo: BLANCO, tinta: ROJO});
  pano('frente', 5.33, 5.42, 2.97, 3.37, -0.142, 'liso', 0xe0a02c);
  pano('frente', 5.42, 5.54, 3.15, 3.37, -0.142, 'liso', 0xe0a02c);

  // ---------- Central door and poster ----------
  caja(2.97, 3.68, 0, 2.36, -0.03, 0, 'metal', 0x17191c);
  caja(3.02, 3.63, 0.04, 2.31, -0.05, 0, 'metal', 0x383c41);
  caja(3.54, 3.59, 0.95, 1.25, -0.09, 0, 'metal', 0xb8babb);
  caja(2.87, 2.92, 1.4, 1.6, -0.04, 0, 'liso', 0x2c2f33);
  caja(3.92, 4.5, 1.1, 2.36, -0.03, 0, 'liso', 0xd8c98f);
  aviso('frente', 3.96, 4.46, 2.06, 2.3, -0.038, 'Pankey', {fondo: 0x7a3b28, tinta: 0xf4e4b0});
  aviso('frente', 3.96, 4.46, 1.82, 2.0, -0.038, 'COMBOS', {fondo: 0xd8c98f, tinta: ROJO});
  aviso('frente', 3.96, 4.46, 1.62, 1.8, -0.038, 'DESAYUNOS ALMUERZOS', {fondo: 0x7a2030, tinta: 0xffffff});
  aviso('frente', 3.96, 4.46, 1.4, 1.56, -0.038, 'BEBIDAS', {fondo: 0xd8c98f, tinta: 0x9a3a52});

  // ---------- Bakery, open front ----------
  pano('frente', 4.78, 7.0, 0, 2.6, 0.78, 'liso', 0x4a3a31);
  ventana('frente', 5.5, 7.0, 0, 2.4, 0.76, {vidrio: 0x3e3b38, marco: 0x6d4a33, grosor: 0.06, nx: 3, ny: 1});
  caja(4.82, 5.42, 0, 0.95, 0.12, 0.8, 'liso', 0x8f2a28);
  ventana('frente', 4.82, 5.42, 0.95, 1.95, 0.2, {vidrio: 0x8d7a55, marco: 0xc4c6c6, grosor: 0.04, ny: 3});
  caja(4.82, 5.42, 0.95, 1.95, 0.21, 0.8, 'liso', 0x6e5a40);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++)
    caja(4.88 + i * 0.1, 4.95 + i * 0.1, 1.02 + j * 0.32, 1.11 + j * 0.32, 0.16, 0.22, 'liso', 0xc98a35);
  pano('frente', 7.01, 7.11, 0.7, 2.3, -0.012, 'liso', 0x23211d);
  for (let i = 0; i < 9; i++)
    pano('frente', 7.03, 7.09, 0.78 + i * 0.165, 0.88 + i * 0.165, -0.02, 'liso', 0xe2c42e);
  // plinth
  caja(2.12, 2.96, 0, 0.12, -0.02, 0, 'concreto', 0x8b8d90);
  caja(3.69, 4.78, 0, 0.12, -0.02, 0, 'concreto', 0x9a9b9a);

  // ---------- Roof floodlights and camera ----------
  for (const x of [0.3, 3.45, 6.75]) {
    caja(x - 0.02, x + 0.02, 8.05, 8.52, 0.02, 0.06, 'metal', NEGRO);
    caja(x - 0.02, x + 0.02, 8.48, 8.52, -0.6, 0.06, 'metal', NEGRO);
    caja(x - 0.13, x + 0.13, 8.5, 8.7, -0.72, -0.56, 'metal', 0x202326);
    pano('frente', x - 0.1, x + 0.1, 8.53, 8.67, -0.728, 'liso', 0x80878a);
  }
  caja(6.98, 7.06, 5.84, 5.94, -0.2, 0, 'liso', 0xd5d7d8);
  pano('frente', 0.34, 0.41, 5.25, 5.32, -0.058, 'liso', 0x15171a);

  // ---------- Right side: blue upper storey, sign and printed window ----------
  aviso('der', 3.2, 8.2, 7.58, 8.03, W + 0.015, 'ALQUILER DE', {fondo: 0x7fa3ad, tinta: 0xe9f0f0});
  aviso('der', 3.2, 8.2, 7.1, 7.57, W + 0.015, 'VEHICULOS', {fondo: 0x7fa3ad, tinta: 0xe9f0f0});
  ventana('der', 3.2, 8.2, 5.75, 6.95, W, {vidrio: 0x66777a, marco: NEGRO, nx: 4});
  for (let i = 0; i < 4; i++)
    pano('der', 3.38 + i * 1.23, 4.33 + i * 1.23, 5.92, 6.78, W + 0.025, 'liso', i % 2 ? 0xb9c8c4 : 0xa3b5b2);
  ventana('der', 9.6, 11.4, 5.75, 6.95, W, {vidrio: 0x566267, marco: NEGRO, nx: 2});

  // ---------- Back ----------
  for (const y of [3.25, 5.8]) for (const x of [0.7, 2.9, 5.1])
    ventana('fondo', x, x + 1.35, y, y + 1.1, D, {vidrio: 0x59656a, marco: NEGRO, nx: 2});
  caja(3.0, 3.9, 0, 2.15, D, D + 0.04, 'metal', 0x4a4e52);
  ventana('fondo', 0.7, 2.05, 1.1, 2.1, D, {vidrio: 0x59656a, marco: NEGRO, nx: 2});
}
