export const medidas = { ancho: 12.1, fondo: 21.8, alto: 14.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.1, B = 21.6;
  const NEGRO = 0x1c1816, BRONCE = 0x3a332d, PARED = 0x8f897e, LOSA = 0x7b766d;
  const AZUL = 0x4d6070, ROJO = 0x7a2f2a;
  const ejes = [0, 3.05, 6.1, 9.1, 12.1];

  // ---------- main volumes ----------
  caja(0.04, W - 0.04, 0, 3.2, 0.4, B, 'concreto', PARED);
  caja(0.04, W - 0.04, 3.2, 11.6, 0.25, B, 'concreto', PARED);
  // slab lines, visible on the party walls and the back
  for (const y of [3.2, 6.1, 8.8, 11.35]) caja(0, W, y, y + 0.25, 0.3, B + 0.04, 'concreto', LOSA);
  // front skin
  caja(0, W, 3.15, 3.95, 0, 0.4, 'liso', NEGRO);
  caja(0, W, 6.05, 11.9, 0, 0.3, 'liso', NEGRO);

  // ---------- floors 3 and 4: curtain wall ----------
  const cortinas = [
    [0x8d8068, 0x9a8b70, 0x7d725f, 0x4b4a48, 0x5d5a55, 0x6b6660, 0x5c574f, 0x6a6255],
    [0x6d6961, 0x77726a, 0x3f4247, 0x6a665f, 0x55483d, 0x81745f, 0x7c705e, 0x746a5b]
  ];
  const filas = [[10.02, 11.38, 0], [7.37, 8.73, 1]];
  for (let b = 0; b < 4; b++) {
    const a = ejes[b] + 0.08, c = ejes[b + 1] - 0.08, m = (a + c) / 2, s = 0.3;
    for (const [y0, y1, f] of filas) {
      const t1 = cortinas[f][b * 2], t2 = cortinas[f][b * 2 + 1];
      ventana('frente', a, a + s, y0, y1, 0, {vidrio: 0x34332f, marco: BRONCE, grosor: 0.05, saliente: 0.08});
      ventana('frente', a + s, m, y0, y1, 0, {vidrio: t1, marco: BRONCE, grosor: 0.04, saliente: 0.05});
      ventana('frente', m, c - s, y0, y1, 0, {vidrio: t2, marco: BRONCE, grosor: 0.04, saliente: 0.05});
      ventana('frente', c - s, c, y0, y1, 0, {vidrio: 0x3b3935, marco: BRONCE, grosor: 0.05, saliente: 0.08});
    }
    // opaque glass spandrels, two panels per bay
    for (const [p0, p1] of [[a, m - 0.02], [m + 0.02, c]]) {
      pano('frente', p0, p1, 8.82, 9.94, -0.02, 'vidrio', 0x4b4a4b);
      pano('frente', p0, p1, 6.17, 7.29, -0.02, 'vidrio', 0x211a16);
      pano('frente', p0, p1, 11.47, 11.83, -0.02, 'metal', 0x454341);
    }
    caja(m - 0.02, m + 0.02, 6.12, 7.33, -0.05, 0, 'metal', BRONCE);
    caja(m - 0.02, m + 0.02, 8.77, 9.98, -0.05, 0, 'metal', BRONCE);
  }
  for (let i = 0; i < 5; i++) {
    const x = Math.min(Math.max(ejes[i], 0.05), W - 0.05);
    caja(x - 0.05, x + 0.05, 6.05, 11.9, -0.1, 0, 'metal', 0x2b2622);
  }
  for (const y of [7.33, 8.75, 9.98, 11.41]) caja(0, W, y - 0.03, y + 0.03, -0.09, 0, 'metal', BRONCE);
  caja(0, W, 6.03, 6.12, -0.12, 0, 'metal', 0x4a433c);
  caja(0, W, 11.84, 11.94, -0.12, 0.3, 'metal', 0x4b4947);

  // ---------- floor 2: large recessed display windows ----------
  const vit = [[0.3, 2.95], [3.2, 5.95], [6.5, 9.1], [9.5, 11.85]];
  const pil = [[0, 0.3], [2.95, 3.2], [5.95, 6.5], [9.1, 9.5], [11.85, W]];
  for (const [a, c] of pil) caja(a, c, 3.95, 6.05, 0, 0.3, 'liso', NEGRO);
  const vidr2 = [0x47504e, 0x5a5f60, 0x393a3a, 0x505554];
  vit.forEach(([a, c], i) => {
    ventana('frente', a, c, 3.98, 6.03, 0.25, {vidrio: vidr2[i], marco: 0x77736b, grosor: 0.05, saliente: 0.05});
    caja(a, c, 3.93, 3.99, -0.03, 0.27, 'metal', 0x55504a);
  });
  // white corner ornaments on the gallery window
  for (const [a, c, y0, y1] of [
    [0.35, 0.75, 5.86, 5.96], [0.35, 0.45, 5.5, 5.9], [2.5, 2.9, 5.86, 5.96], [2.8, 2.9, 5.5, 5.9],
    [0.35, 0.45, 4.05, 4.5], [0.35, 0.7, 4.03, 4.11], [2.8, 2.9, 4.05, 4.5], [2.55, 2.9, 4.03, 4.11]
  ]) caja(a, c, y0, y1, 0.19, 0.25, 'liso', 0xd9dcd8);
  // polished band above the shops
  for (let b = 0; b < 4; b++) {
    pano('frente', ejes[b] + 0.05, ejes[b + 1] - 0.05, 3.27, 3.87, -0.02, 'vidrio', 0x231b18);
  }
  caja(0, W, 3.13, 3.21, -0.06, 0, 'metal', 0x4a443e);

  // flag on its slanted pole
  const fx = 6.3;
  cuad([fx - 0.025, 6.0, 0.02], [fx + 0.025, 6.0, 0.02], [fx + 0.025, 7.05, -0.85], [fx - 0.025, 7.05, -0.85], 'metal', 0xc8c4b8);
  cuad([fx, 6.0, 0], [fx, 6.06, 0], [fx, 7.08, -0.85], [fx, 7.02, -0.85], 'metal', 0xc8c4b8);
  const bandera = [[0, 0.5, 0xe3c02c], [0.5, 0.75, 0x2c4386], [0.75, 1, 0xb23a35]];
  for (const [u, v, col] of bandera) {
    cuad([fx + 0.28 * u, 7.0 - 0.85 * u, -0.82], [fx + 0.28 * v, 7.0 - 0.85 * v, -0.82],
         [fx + 0.28 * v, 6.4 - 0.6 * v, -0.34], [fx + 0.28 * u, 6.4 - 0.6 * u, -0.34], 'liso', col);
  }

  // ---------- ground floor ----------
  for (const [a, c] of [[0, 0.35], [2.85, 3.3], [6.0, 6.35], [9.05, 9.3], [11.9, W]])
    caja(a, c, 0, 3.15, 0, 0.42, 'liso', 0x211c1d);
  caja(0, W, 0, 0.08, 0.02, 0.42, 'concreto', 0x77736c);

  // bay 1: gallery and office entrance
  aviso('frente', 0.4, 2.8, 2.72, 3.1, 0.3, 'CEBA ART GALLERY', {fondo: 0x4a4a46, tinta: 0x1b1b1b});
  caja(0.35, 2.85, 2.66, 3.15, 0.32, 0.42, 'liso', 0x3a3936);
  ventana('frente', 0.35, 1.55, 0.08, 2.66, 0.4, {vidrio: 0x4c5250, marco: 0x1f1d1c, grosor: 0.07, saliente: 0.06});
  ventana('frente', 1.55, 2.85, 0.08, 2.66, 0.4, {vidrio: 0x59605d, marco: 0x1f1d1c, grosor: 0.07, saliente: 0.06, nx: 3, ny: 6});
  caja(0.5, 1.42, 0.3, 2.45, 0.33, 0.4, 'liso', 0xb9c4c9);
  cuad([0.96, 2.35, 0.32], [1.3, 2.05, 0.32], [0.96, 1.75, 0.32], [0.62, 2.05, 0.32], 'liso', 0xd99a52);
  aviso('frente', 0.5, 1.42, 1.37, 1.68, 0.32, 'HORIZONTES', {fondo: 0xf0f0ee, tinta: 0x222222});
  aviso('frente', 0.5, 1.42, 1.06, 1.37, 0.32, 'GLOBALES', {fondo: 0xc23a33, tinta: 0xffffff});
  aviso('frente', 0.5, 1.42, 0.4, 0.85, 0.32, 'MUÑOZ', {fondo: 0x25272b, tinta: 0xffffff});
  caja(1.6, 1.64, 0.9, 1.6, 0.28, 0.36, 'metal', 0xb5b5b2);
  caja(2.98, 3.14, 1.5, 1.8, -0.03, 0, 'metal', 0xb9b9b5);

  // bay 2: white roller shutter
  caja(3.3, 6.0, 0.05, 2.8, 0.22, 0.42, 'metal', 0xd3d4d2);
  for (let i = 0; i < 19; i++) {
    const y = 0.18 + i * 0.138;
    caja(3.36, 5.94, y, y + 0.025, 0.195, 0.23, 'metal', 0xa9abaa);
  }
  caja(3.3, 6.0, 2.8, 3.15, 0.12, 0.42, 'metal', 0xb5b2aa);
  caja(3.3, 3.37, 0, 2.8, 0.12, 0.42, 'metal', 0x9c9d9b);
  caja(5.93, 6.0, 0, 2.8, 0.12, 0.42, 'metal', 0x9c9d9b);
  caja(4.35, 5.4, 2.7, 3.1, 0.02, 0.14, 'liso', 0x9b7440);
  aviso('frente', 4.38, 5.37, 2.73, 3.07, 0, 'El Canuto', {fondo: 0xb08a50, tinta: 0x2a1a10});
  // brick steps at the shutter
  caja(4.0, 5.1, 0, 0.18, -0.75, 0.25, 'ladrillo', 0x8a5a48);
  caja(4.0, 5.1, 0.18, 0.34, -0.38, 0.25, 'ladrillo', 0x8a5a48);

  // bay 3: black shop, showcase plus doorway
  caja(6.35, 9.05, 2.72, 3.15, 0.15, 0.42, 'metal', 0x8b8983);
  ventana('frente', 6.35, 8.05, 0.75, 2.72, 0.38, {vidrio: 0x2a3032, marco: 0x111111, grosor: 0.08, saliente: 0.08, nx: 2});
  caja(6.35, 8.05, 0.08, 0.75, 0.3, 0.42, 'liso', 0x151515);
  aviso('frente', 6.75, 7.75, 2.32, 2.56, 0.27, 'ABIERTO', {fondo: 0x101418, tinta: 0x57d9c0});
  ventana('frente', 8.05, 9.05, 0.08, 2.65, 0.4, {vidrio: 0x5a635f, marco: 0x1a1a1a, grosor: 0.09, saliente: 0.06});
  caja(8.05, 9.05, 0.04, 0.12, 0.1, 0.42, 'liso', 0xa5482f);
  caja(8.1, 9.95, 2.68, 2.95, 0.02, 0.2, 'liso', 0xb5502f);
  aviso('frente', 8.12, 9.93, 2.7, 2.93, 0, 'CAFO ELECTRIC', {fondo: 0xb5502f, tinta: 0xf4e6d8});
  aviso('frente', 8.2, 9.0, 2.97, 3.13, 0.13, 'AR MOTOS', {fondo: 0x222222, tinta: 0xe5e5e5});

  // bay 4: electric motorbike workshop
  caja(9.3, 11.9, 2.72, 3.15, 0.15, 0.42, 'metal', 0x9a968c);
  ventana('frente', 9.3, 10.6, 0.08, 2.72, 0.4, {vidrio: 0x25292d, marco: 0x141414, grosor: 0.07, saliente: 0.06});
  ventana('frente', 10.6, 11.9, 0.08, 2.72, 0.4, {vidrio: 0x25292d, marco: 0x141414, grosor: 0.07, saliente: 0.06});
  caja(9.4, 10.5, 0.5, 2.6, 0.33, 0.4, 'liso', 0x17191d);
  caja(10.7, 11.8, 0.5, 2.6, 0.33, 0.4, 'liso', 0x17191d);
  aviso('frente', 9.45, 10.45, 2.1, 2.5, 0.31, 'CAFO', {fondo: 0x17191d, tinta: 0xe8c52e});
  aviso('frente', 9.45, 10.45, 1.6, 1.85, 0.31, 'PUNTO DE VENTA', {fondo: 0xe0c22d, tinta: 0x15171a});
  aviso('frente', 9.45, 10.45, 0.95, 1.5, 0.31, 'ELECTRIC', {fondo: 0x2759a5, tinta: 0xffffff});
  // winged emblem
  cuad([10.85, 2.5, 0.31], [11.2, 2.28, 0.31], [11.2, 2.02, 0.31], [10.98, 2.15, 0.31], 'liso', 0xb9bcc0);
  cuad([11.65, 2.5, 0.31], [11.3, 2.28, 0.31], [11.3, 2.02, 0.31], [11.52, 2.15, 0.31], 'liso', 0xb9bcc0);
  aviso('frente', 10.75, 11.75, 1.5, 1.78, 0.31, 'SERVICIO TECNICO', {fondo: 0x17191d, tinta: 0xe8c52e});
  aviso('frente', 10.75, 11.75, 1.18, 1.46, 0.31, 'ESPECIALIZADO', {fondo: 0x17191d, tinta: 0xe8c52e});
  aviso('frente', 10.75, 11.75, 0.6, 1.02, 0.31, 'TALLER', {fondo: 0x2759a5, tinta: 0xffffff});

  // ---------- roof deck and parapets ----------
  techo(0.1, W - 0.1, 0.3, B - 0.1, 11.63, 'concreto', 0x77736c);
  caja(0, 0.15, 11.6, 11.95, 0.3, B, 'concreto', LOSA);
  caja(W - 0.15, W, 11.6, 11.95, 0.3, B, 'concreto', LOSA);
  caja(0, W, 11.6, 11.95, B - 0.15, B, 'concreto', LOSA);

  // ---------- penthouse: right half, blue panelled volume ----------
  caja(5.6, 11.6, 11.6, 14.1, 0.8, 9.5, 'liso', AZUL);
  caja(5.5, 11.75, 14.1, 14.24, 0.55, 9.65, 'metal', 0x25272a);
  for (const x of [5.6, 6.2, 6.8, 9.05, 11.52])
    caja(x, x + 0.06, 11.9, 14.1, 0.75, 0.8, 'metal', 0x36454f);
  ventana('frente', 6.88, 9.03, 12.65, 13.95, 0.8, {vidrio: 0x3e444a, marco: 0x2b3238, grosor: 0.06, nx: 3});
  ventana('frente', 9.13, 11.5, 12.65, 13.95, 0.8, {vidrio: 0x565b5e, marco: 0x2b3238, grosor: 0.06, nx: 3});
  ventana('der', 1.4, 4.0, 12.65, 13.9, 11.6, {vidrio: 0x3e444a, marco: 0x2b3238, nx: 3});
  ventana('fondo', 6.6, 8.6, 12.5, 13.8, 9.5, {vidrio: 0x4a5054, marco: 0x2b3238, nx: 2});
  ventana('fondo', 9.6, 10.6, 11.7, 13.8, 9.5, {vidrio: 0x4a5054, marco: 0x2b3238});

  // ---------- penthouse: left half, covered open terrace ----------
  caja(0.35, 5.6, 11.6, 14.0, 4.6, 9.5, 'liso', ROJO);
  ventana('frente', 0.9, 2.5, 11.75, 13.7, 4.6, {vidrio: 0x3a3532, marco: 0x4b3a34, nx: 2});
  ventana('fondo', 1.2, 4.6, 12.5, 13.7, 9.5, {vidrio: 0x4a5054, marco: 0x4b3a34, nx: 3});
  pano('izq', 0.8, 4.6, 11.63, 14.0, 5.58, 'liso', ROJO);
  caja(0.1, 5.6, 14.0, 14.1, 0.45, 9.65, 'metal', 0x6d6964);
  caja(0.1, 5.6, 13.97, 14.15, 0.38, 0.46, 'metal', 0xa19d96);
  for (const x of [0.2, 5.42]) caja(x, x + 0.08, 11.6, 14.0, 0.55, 0.63, 'metal', 0x2f2b29);
  caja(2.8, 3.05, 11.6, 14.0, 1.8, 2.05, 'liso', 0x5b7180);
  for (const z of [1.6, 3.0]) caja(0.2, 5.6, 13.88, 14.0, z, z + 0.08, 'metal', 0x3a3532);
  baranda('frente', 0.15, 5.55, 11.9, 0.22, {alto: 0.9, color: 0x2c2725, cada: 0.16});
  baranda('izq', 0.3, 4.6, 11.93, 0.1, {alto: 0.85, color: 0x2c2725, cada: 0.2});

  // small floodlights on the parapet
  for (const x of [5.85, 10.6]) {
    caja(x, x + 0.04, 11.9, 12.25, 0.05, 0.09, 'metal', 0x222222);
    caja(x - 0.08, x + 0.12, 12.2, 12.32, -0.1, 0.09, 'metal', 0x222222);
  }

  // ---------- rear roof: stair head, water tank base, skylight ----------
  caja(8.2, 11.4, 11.6, 13.7, 14.5, 18.2, 'concreto', 0x8c867b);
  caja(8.05, 11.55, 13.7, 13.84, 14.35, 18.35, 'concreto', 0x6d6962);
  ventana('izq', 15.2, 16.2, 11.65, 13.6, 8.2, {vidrio: 0x3d4143, marco: 0x55524c});
  caja(1.6, 4.4, 11.6, 11.95, 12.5, 16.5, 'concreto', 0x858077);
  inclinado(1.6, 4.4, 11.95, 12.5, 12.4, 14.5, 'vidrio', 0x66747a);
  inclinado(1.6, 4.4, 12.4, 14.5, 11.95, 16.5, 'vidrio', 0x66747a);
  for (const x of [1.6, 4.4])
    cuad([x, 11.95, 12.5], [x, 12.4, 14.5], [x, 11.95, 16.5], [x, 11.95, 14.5], 'metal', 0x6b6a66);

  // ---------- back facade ----------
  const pisos = [[4.3, 5.75], [7.1, 8.5], [9.8, 11.1]];
  for (const [y0, y1] of pisos) {
    rejilla(0.5, W - 0.5, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0 + 0.3, a1 - 0.3, b0, b1, B, {vidrio: 0x4c5355, marco: 0x5b5751, nx: 2});
    });
  }
  ventana('fondo', 1.0, 3.6, 1.0, 2.6, B, {vidrio: 0x4c5355, marco: 0x5b5751, nx: 3});
  ventana('fondo', 8.4, 11.0, 1.0, 2.6, B, {vidrio: 0x4c5355, marco: 0x5b5751, nx: 3});
  caja(5.4, 6.6, 0, 2.3, B - 0.05, B + 0.05, 'metal', 0x4a4641);
}
