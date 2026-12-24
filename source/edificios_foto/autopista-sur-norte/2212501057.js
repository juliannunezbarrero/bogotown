export const medidas = { ancho: 63.9, fondo: 94.9, alto: 10.75 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = [0xb52326, 0xbd2629, 0xc4292b, 0xc93030, 0xcf3d3b, 0xd64f4b, 0xdb625d, 0xd9706a];
  const GRIS = 0x8d969d, GRISO = 0x747d84, MURO = 0xaaa69e, CLARO = 0xc4c6c6;
  const NEGRO = 0x1b1c1e, VID = 0x26343a, MARCO = 0x303336, TECHO = 0xb4b7b7;
  const G = 3.0;            // shopfront glass plane
  const ZB = 4.6;           // where the vault meets the roof
  const X0 = 0.1, X1 = 63.8, F1 = 34.8, F2 = 94.8;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 4.2, G, F1, 'concreto', MURO);
  const bloques = [[X0, 25.9], [29.5, X1]];
  for (const [a, b] of bloques) {
    caja(a, b, 4.2, 8.4, 4.0, F1, 'concreto', MURO);
    inclinado(a, b, 9.5, ZB, 8.6, F1, 'metal', TECHO);
    for (const x of [a, b])
      cuad([x, 8.4, ZB], [x, 9.5, ZB], [x, 8.6, F1], [x, 8.4, F1], 'liso', MURO);
    pano('fondo', a, b, 8.4, 8.6, F1, 'liso', GRISO);
    // translucent skylight strips and roof seams
    for (let x = a + 3; x < b - 2; x += 5.2) {
      cuad([x, 9.29, 13], [x + 1.1, 9.29, 13], [x + 1.1, 8.78, 30], [x, 8.78, 30], 'liso', 0xd9dedc);
      cuad([x + 2.6, 9.52, ZB], [x + 2.72, 9.52, ZB], [x + 2.72, 8.62, F1], [x + 2.6, 8.62, F1], 'metal', 0x92979a);
    }
  }
  // lower link behind "Entrada 2"
  caja(25.9, 29.5, 4.2, 7.8, 4.0, F1, 'concreto', MURO);
  techo(25.9, 29.5, 4.0, F1, 7.82, 'metal', TECHO);

  // rear warehouse wing
  caja(32.1, X1, 0, 7.2, F1, F2, 'concreto', MURO);
  const m0 = 47.45, m1 = 48.45, yr = 8.3;
  cuad([32.1, 7.2, F1], [m0, yr, F1], [m0, yr, F2], [32.1, 7.2, F2], 'metal', TECHO);
  cuad([m1, yr, F1], [X1, 7.2, F1], [X1, 7.2, F2], [m1, yr, F2], 'metal', TECHO);
  techo(m0, m1, F1, F2, yr, 'metal', 0x92979a);
  cuad([32.1, 7.2, F2], [m0, yr, F2], [m1, yr, F2], [X1, 7.2, F2], 'liso', MURO);
  for (let z = 40; z < 90; z += 8) {
    cuad([36, 7.51, z], [44, 8.08, z], [44, 8.08, z + 1.2], [36, 7.51, z + 1.2], 'liso', 0xd9dedc);
    cuad([52, 8.07, z], [60, 7.50, z], [60, 7.50, z + 1.2], [52, 8.07, z + 1.2], 'liso', 0xd9dedc);
  }

  // ---------- red curved canopies ----------
  const perfil = [[0.7, 4.2], [0.35, 5.2], [0.1, 6.2], [0, 7.0], [0.15, 7.8], [0.55, 8.5], [1.2, 9.0], [2.1, 9.35], [3.6, 9.5]];
  function boveda(a, b, o, nerv) {
    const P = perfil.map(([d, y], i) => [i === 8 ? ZB : o + d, y]);
    for (let i = 0; i < 8; i++) {
      const [z0, y0] = P[i], [z1, y1] = P[i + 1];
      cuad([a, y0, z0], [b, y0, z0], [b, y1, z1], [a, y1, z1], 'liso', ROJO[i]);
      for (const x of [a, b])
        cuad([x, y0, z0], [x, y1, z1], [x, y1, ZB], [x, y0, ZB], 'liso', 0xa82124);
    }
    for (let k = 0; k <= nerv; k++) {
      const x = a + (b - a - 0.07) * k / nerv;
      for (let i = 0; i < 8; i++) {
        const [z0, y0] = P[i], [z1, y1] = P[i + 1];
        const l = Math.hypot(z1 - z0, y1 - y0);
        const nz = -(y1 - y0) / l * 0.04, ny = (z1 - z0) / l * 0.04;
        cuad([x, y0 + ny, z0 + nz], [x + 0.07, y0 + ny, z0 + nz], [x + 0.07, y1 + ny, z1 + nz], [x, y1 + ny, z1 + nz],
          'metal', i < 4 ? 0x7d3533 : 0xdba8a0);
      }
    }
    for (const i of [1, 2, 3, 4]) {
      const [z, y] = P[i];
      caja(a, b, y - 0.02, y + 0.02, z - 0.025, z + 0.1, 'liso', 0x8f2325);
    }
    // light fascia and soffit under the vault
    caja(a, b, 3.95, 4.22, o - 0.1, G + 0.1, 'metal', CLARO);
    caja(a, b, 3.86, 3.95, o + 0.05, o + 0.2, 'metal', 0x6f7476);
  }
  boveda(0.05, 25.9, 1.2, 21);
  boveda(29.5, 45.5, 0.6, 13);
  boveda(53.2, 63.85, 0.22, 9);

  // ---------- FULL HOUSE sign ----------
  const S = 1.03;
  caja(0.1, 9.2, 4.3, 8.6, S, 2.4, 'metal', GRIS);
  for (const x of [3.1, 6.1]) pano('frente', x, x + 0.03, 4.3, 8.6, S - 0.005, 'liso', 0x7f888f);
  const L = (pts, c) => cuad(...pts.map(([x, y]) => [x, y, S - 0.02]), 'liso', c);
  L([[0.4, 7.35], [1.35, 7.95], [1.35, 7.35], [0.9, 7.05]], 0x4aa3c9);
  L([[0.4, 7.35], [0.9, 7.05], [0.9, 5.2], [0.4, 5.5]], 0x3b8db5);
  L([[1.35, 7.95], [2.3, 7.35], [1.8, 7.05], [1.35, 7.35]], 0x2b3036);
  L([[1.8, 7.05], [2.3, 7.35], [2.3, 6.1], [1.8, 5.8]], 0xc8353a);
  L([[0.98, 6.0], [1.8, 6.55], [1.8, 5.8], [0.98, 5.25]], 0xa8262c);
  aviso('frente', 2.55, 8.95, 6.35, 7.75, S - 0.02, 'FULL HOUSE', {fondo: GRIS, tinta: 0x17191b});
  aviso('frente', 4.7, 8.95, 5.35, 6.0, S - 0.02, 'un mundo de diseño', {fondo: GRIS, tinta: 0x24272a});

  // ---------- ENTRADA 2 ----------
  const E = 1.1;
  caja(25.9, 29.5, 4.0, 8.0, E, 4.2, 'metal', GRIS);
  caja(25.9, 29.5, 7.95, 8.06, E - 0.04, 4.2, 'metal', 0xa9b0b4);
  for (const x of [27.1, 28.3]) pano('frente', x, x + 0.025, 4.0, 7.95, E - 0.005, 'liso', 0x7f888f);
  const D = (pts, c) => cuad(...pts.map(([x, y]) => [x, y, E - 0.02]), 'liso', c);
  D([[27.15, 7.2], [27.7, 7.2], [27.5, 6.75], [26.85, 6.75]], 0xd8454f);
  D([[27.75, 7.2], [28.3, 7.2], [28.6, 6.75], [27.95, 6.75]], 0xc93641);
  D([[27.55, 6.75], [27.72, 7.12], [27.9, 6.75], [27.72, 6.7]], 0xe66a70);
  D([[26.88, 6.69], [27.45, 6.69], [27.68, 5.95], [27.62, 5.95]], 0xc93641);
  D([[27.5, 6.69], [27.94, 6.69], [27.76, 5.9], [27.7, 5.9]], 0xe0545c);
  D([[28.0, 6.69], [28.57, 6.69], [27.84, 5.95], [27.78, 5.95]], 0xb82c37);
  aviso('frente', 26.25, 29.2, 5.1, 5.7, E - 0.02, 'ENTRADA 2', {fondo: GRIS, tinta: 0x17191b});
  caja(25.9, 29.5, 3.9, 4.05, E - 0.1, G + 0.1, 'metal', CLARO);

  // ---------- ENTRADA PRINCIPAL tower ----------
  const T = 0.32;
  caja(45.5, 53.2, 4.0, 10.6, T, 5.4, 'metal', GRIS);
  caja(45.15, 53.3, 10.6, 10.73, T - 0.06, 5.6, 'metal', 0x6d767d);
  for (const x of [47.4, 51.0, 52.1]) pano('frente', x, x + 0.03, 4.0, 10.6, T - 0.005, 'liso', 0x7f888f);
  for (const y of [6.4, 8.5]) pano('frente', 45.5, 53.2, y, y + 0.03, T - 0.005, 'liso', 0x7f888f);
  caja(47.6, 50.8, 6.5, 10.2, T - 0.06, T + 0.05, 'liso', 0xcfc6b8);
  const q = T - 0.075;
  pano('frente', 47.7, 50.7, 8.3, 10.1, q, 'liso', 0xd9d3c8);
  pano('frente', 47.7, 50.7, 6.6, 8.3, q, 'liso', 0xa99a88);
  cuad([48.4, 7.9, q - 0.01], [50.3, 7.7, q - 0.01], [49.7, 9.1, q - 0.01], [48.7, 9.1, q - 0.01], 'liso', 0xe9e4db);
  cuad([48.8, 9.0, q - 0.02], [49.5, 9.0, q - 0.02], [49.4, 9.75, q - 0.02], [48.9, 9.75, q - 0.02], 'liso', 0xb98a62);
  aviso('frente', 47.9, 50.0, 6.75, 7.5, q - 0.02, 'me hace feliz', {fondo: 0xa99a88, tinta: 0xffffff});
  aviso('frente', 47.5, 51.0, 5.55, 6.15, T - 0.02, 'ENTRADA', {fondo: GRIS, tinta: 0x17191b});
  aviso('frente', 47.4, 51.1, 4.85, 5.45, T - 0.02, 'PRINCIPAL', {fondo: GRIS, tinta: 0x17191b});
  caja(45.5, 53.2, 3.9, 4.06, T - 0.08, G + 0.1, 'metal', CLARO);

  // ---------- ground floor shopfronts ----------
  const W = G - 0.03;
  pano('frente', X0, X1, 0, 3.95, G - 0.015, 'liso', NEGRO);
  // [x0, x1, vertical divisions, horizontal divisions]
  const vitrinas = [
    [0.3, 2.5, 2, 1], [2.7, 4.5, 2, 1], [4.7, 7.5, 2, 1], [7.7, 11.0, 3, 1],
    [11.1, 14.5, 2, 1], [14.7, 17.2, 2, 1], [17.4, 20.0, 2, 1],
    [20.6, 23.0, 2, 1], [23.1, 25.3, 2, 1],
    [30.1, 33.8, 2, 1], [34.0, 36.6, 2, 1], [36.8, 39.4, 2, 1], [39.6, 41.9, 2, 1], [42.2, 45.2, 2, 1],
    [53.5, 56.0, 2, 1], [56.2, 58.7, 2, 1], [58.9, 61.2, 2, 1], [61.4, 63.6, 2, 1]
  ];
  for (const [a, b, nx, ny] of vitrinas) {
    caja(a, b, 0, 0.2, W - 0.05, G, 'liso', 0x55585a);
    ventana('frente', a, b, 0.2, 3.05, W, {vidrio: VID, marco: MARCO, nx, ny});
    ventana('frente', a, b, 3.1, 3.8, W, {vidrio: 0x1e282c, marco: MARCO, nx, ny: 1});
  }
  function puerta(a, b) {
    ventana('frente', a, b, 0.04, 2.6, W, {vidrio: 0x33464c, marco: 0x8b9194, nx: 2, grosor: 0.09});
    const c = (a + b) / 2;
    for (const x of [c - 0.2, c + 0.14]) caja(x, x + 0.06, 0.8, 1.7, W - 0.14, G, 'metal', 0xc9cccd);
  }
  // Entrada 2 doors
  puerta(26.7, 28.7);
  ventana('frente', 26.0, 26.6, 0.1, 3.8, W, {vidrio: VID, marco: MARCO});
  ventana('frente', 28.8, 29.4, 0.1, 3.8, W, {vidrio: VID, marco: MARCO});
  ventana('frente', 26.7, 28.7, 2.7, 3.8, W, {vidrio: VID, marco: MARCO, nx: 2});
  // main entrance
  ventana('frente', 45.7, 47.4, 0.1, 3.8, W, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 51.3, 53.0, 0.1, 3.8, W, {vidrio: VID, marco: MARCO, nx: 2});
  puerta(47.7, 49.3);
  puerta(49.4, 51.0);
  ventana('frente', 47.7, 51.0, 2.7, 3.8, W, {vidrio: VID, marco: MARCO, nx: 4});
  for (const x of [47.42, 51.05]) caja(x, x + 0.22, 0, 3.92, W - 0.2, G, 'liso', 0x6a4a32);

  // striped timber pilasters around Dimarti
  for (const x of [20.08, 25.38]) {
    caja(x, x + 0.46, 0, 3.95, G - 0.3, G, 'liso', 0x191614);
    for (let k = 0; k < 3; k++)
      caja(x + 0.04 + k * 0.15, x + 0.12 + k * 0.15, 0, 3.95, G - 0.36, G - 0.29, 'liso', 0xb5803f);
  }
  // slender canopy posts
  for (const [x, z] of [[9.6, 1.4], [17.3, 1.4], [29.65, 0.85], [42.05, 0.85], [45.6, 0.6], [53.0, 0.6], [58.8, 0.5]])
    caja(x - 0.06, x + 0.06, 0, 3.95, z, z + 0.12, 'metal', 0xb9bdbe);

  // shop signs and posters
  const A = G - 0.13;
  const cartel = (a, b, y0, y1, c) => caja(a, b, y0, y1, A, G, 'liso', c);
  cartel(11.2, 14.4, 1.1, 3.65, 0x2f86b5);
  aviso('frente', 11.35, 13.6, 2.95, 3.5, A - 0.02, 'DISPONIBLE', {fondo: 0x2f86b5, tinta: 0xffffff});
  pano('frente', 11.8, 12.5, 2.1, 2.7, A - 0.02, 'liso', 0xe6eef0);
  cuad([12.9, 1.15, A - 0.02], [14.35, 1.15, A - 0.02], [14.35, 2.7, A - 0.02], [13.6, 2.2, A - 0.02], 'liso', 0xb5615a);
  pano('frente', 11.4, 12.8, 1.3, 1.8, A - 0.02, 'liso', 0x1f5f8b);
  cartel(23.2, 25.3, 2.75, 3.45, 0xd9dbd6);
  aviso('frente', 23.25, 25.25, 2.8, 3.4, A - 0.02, 'DIMARTI', {fondo: 0xd9dbd6, tinta: 0x222222});
  cartel(30.4, 33.5, 2.1, 3.5, 0x8d8a80);
  aviso('frente', 30.6, 33.3, 2.4, 3.2, A - 0.02, 'Emmura', {fondo: 0x8d8a80, tinta: 0xf0e8d2});
  cartel(3.0, 4.3, 2.75, 3.6, 0xdfe5dc);
  pano('frente', 3.2, 4.1, 2.95, 3.4, A - 0.02, 'liso', 0x4d8052);
  // red framed display at the left end
  cartel(0.4, 0.5, 0.4, 3.0, 0xa8292b);
  cartel(2.3, 2.4, 0.4, 3.0, 0xa8292b);
  cartel(0.4, 2.4, 2.95, 3.05, 0xa8292b);
  cartel(61.5, 63.4, 2.8, 3.75, 0x3f9c99);
  aviso('frente', 61.6, 63.3, 2.95, 3.6, A - 0.02, 'MUEBLES', {fondo: 0x3f9c99, tinta: 0xe8f4ef});

  // ---------- sides: party walls with plinth, joints, high windows ----------
  for (let z = 9; z < 34; z += 6) {
    pano('izq', z, z + 0.08, 0, 8.4, X0 - 0.01, 'liso', 0x8f8b84);
    pano('der', z, z + 0.08, 0, 8.4, X1 + 0.01, 'liso', 0x8f8b84);
  }
  pano('izq', G, F1, 0, 0.6, X0 - 0.02, 'liso', 0x7b7873);
  pano('der', G, F2, 0, 0.6, X1 + 0.02, 'liso', 0x7b7873);
  for (let z = 38; z < 92; z += 6) {
    ventana('izq', z, z + 3.4, 5.0, 6.3, 32.1, {vidrio: 0x3b4a50, marco: 0x6b7073, nx: 3});
    ventana('der', z, z + 3.4, 5.0, 6.3, X1, {vidrio: 0x3b4a50, marco: 0x6b7073, nx: 3});
    pano('izq', z + 4.6, z + 4.7, 0, 7.2, 32.09, 'liso', 0x8f8b84);
    pano('der', z + 4.6, z + 4.7, 0, 7.2, X1 + 0.01, 'liso', 0x8f8b84);
  }

  // ---------- backs: loading doors and high windows ----------
  function porton(a, b, p) {
    pano('fondo', a, b, 0, 4.0, p + 0.02, 'metal', 0x7e8689);
    for (let y = 0.5; y < 4; y += 0.5) pano('fondo', a, b, y, y + 0.04, p + 0.03, 'liso', 0x5d6467);
  }
  porton(5, 9, F1);
  porton(20, 24, F1);
  porton(37, 41.5, F2);
  porton(54, 58.5, F2);
  rejilla(1.5, 30.5, 5.6, 7.0, 6, 1, (a, b, y0, y1) =>
    ventana('fondo', a, b, y0, y1, F1, {vidrio: 0x3b4a50, marco: 0x6b7073, nx: 3}), {margenX: 0.8, margenY: 0});
  rejilla(33.5, 62.5, 5.0, 6.4, 6, 1, (a, b, y0, y1) =>
    ventana('fondo', a, b, y0, y1, F2, {vidrio: 0x3b4a50, marco: 0x6b7073, nx: 3}), {margenX: 0.8, margenY: 0});
}
