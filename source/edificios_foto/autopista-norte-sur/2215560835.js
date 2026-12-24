export const medidas = { ancho: 9.7, fondo: 21.6, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa89d88, CON2 = 0x8f897d, AZUL = 0x17239a, BLANCO = 0xe9ebec, ROJO = 0xd0303a;
  const NEGRO = 0x1d2022, VID = 0x5f7473, VIDO = 0x3f4d4d, VERDE = 0xa9c6be, LAD = 0xb0946c, TINTA = 0x1c2a2e;
  const W = 9.3, G = 9.2, ZF = 0.15, Z1 = 17.5, Z2 = 21.2, W2 = 8.4, G2 = 8.3;

  // ---------- massing ----------
  caja(0.08, 8.9, 0, 3.3, 0.9, Z1, 'concreto', 0x77736b);
  caja(0.08, 8.0, 0, 3.3, Z1, Z2 - 0.08, 'concreto', 0x77736b);
  caja(0.08, G, 3.3, 8.5, ZF, Z1, 'ladrillo', LAD);
  caja(0.08, G2, 3.3, 8.5, Z1, Z2 - 0.08, 'ladrillo', LAD);

  // slab bands wrapping the building
  const bandas = [[3.3, 3.84], [6.0, 6.4], [8.44, 8.72]];
  for (const [a, b] of bandas) {
    caja(0, W, a, b, 0, Z1, 'concreto', CON);
    caja(0, W2, a, b, Z1, Z2, 'concreto', CON);
  }
  // soffit over the recessed ground floor
  cuad([0, 3.29, 0], [W, 3.29, 0], [W, 3.29, 0.9], [0, 3.29, 0.9], 'concreto', CON2);

  // parapet
  caja(0, W, 8.7, 8.9, 0, 0.16, 'concreto', CON);
  caja(0, 0.16, 8.7, 8.9, 0.16, Z2, 'concreto', CON);
  caja(W - 0.16, W, 8.7, 8.9, 0.16, Z1, 'concreto', CON);
  caja(W2 - 0.16, W, 8.7, 8.9, Z1 - 0.16, Z1, 'concreto', CON);
  caja(W2 - 0.16, W2, 8.7, 8.9, Z1, Z2, 'concreto', CON);
  caja(0.16, W2 - 0.16, 8.7, 8.9, Z2 - 0.16, Z2, 'concreto', CON);
  techo(0.16, W - 0.16, 0.16, Z1 - 0.16, 8.74, 'concreto', 0x85817a);

  // left edge pillar and concrete frame on the party wall
  caja(0, 0.13, 3.3, 8.9, 0, 0.4, 'concreto', CON);
  for (const z of [4.2, 8.4, 12.6, 16.8, 20.8]) caja(0, 0.12, 0, 8.6, z, z + 0.38, 'concreto', CON2);

  // ---------- main facade, upper floors ----------
  const pisos = [[3.84, 6.0], [6.4, 8.44]];
  for (let f = 0; f < 2; f++) {
    const y0 = pisos[f][0], y1 = pisos[f][1];
    ventana('frente', 0.13, 2.87, y0, y1, ZF, {vidrio: f ? 0x586a70 : VID, marco: NEGRO, nx: 3, grosor: 0.05});
    const m = y0 + (y1 - y0) * 0.42;
    ventana('frente', 2.87, 3.27, y0, m, ZF, {vidrio: VIDO, marco: NEGRO, grosor: 0.06});
    ventana('frente', 2.87, 3.27, m, y1, ZF, {vidrio: VIDO, marco: NEGRO, grosor: 0.06});
    ventana('frente', 3.27, G, y0, y1, ZF, {vidrio: f ? VERDE : VID, marco: NEGRO, nx: f ? 5 : 4, grosor: 0.045});
  }
  // large Monaco vinyl
  pano('frente', 3.34, G - 0.06, 6.46, 8.38, ZF - 0.02, 'liso', VERDE);
  aviso('frente', 3.6, 9.1, 6.8, 8.36, ZF - 0.035, 'Monaco', {fondo: VERDE, tinta: TINTA});
  aviso('frente', 3.6, 9.1, 6.47, 6.76, ZF - 0.035, 'Centro de Enseñanza Automovilística', {fondo: VERDE, tinta: TINTA});

  // ---------- main facade, ground floor ----------
  caja(0, 3.4, 0, 3.3, 0.1, 0.9, 'liso', AZUL);
  pano('frente', 0.35, 3.07, 0, 3.1, 0.08, 'metal', AZUL);
  cuad([0.35, 0.86, 0.06], [0.35, 3.1, 0.06], [2.5, 3.1, 0.06], [1.425, 1.98, 0.06], 'liso', BLANCO);
  cuad([2.13, 0, 0.06], [2.6, 0.5, 0.06], [3.07, 1.0, 0.06], [3.07, 0, 0.06], 'liso', BLANCO);
  for (let i = 0; i <= 12; i++) {
    const x = 0.35 + i * 2.72 / 12;
    pano('frente', x - 0.008, x + 0.008, 0, 3.1, 0.05, 'liso', 0x6d779f);
  }
  caja(0.31, 0.36, 0, 3.14, 0.03, 0.1, 'metal', 0x111a70);
  caja(3.06, 3.11, 0, 3.14, 0.03, 0.1, 'metal', 0x111a70);
  caja(0.31, 3.11, 3.1, 3.15, 0.03, 0.1, 'metal', 0x111a70);
  // BLER logo on the gate
  caja(0.87, 2.65, 1.2, 2.02, 0.02, 0.09, 'liso', BLANCO);
  pano('frente', 0.89, 1.5, 1.42, 2.1, 0.01, 'liso', ROJO);
  aviso('frente', 1.05, 2.5, 1.45, 1.96, 0.0, 'BLER', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 1.55, 2.62, 2.04, 2.26, 0.03, 'PINTURAS', {fondo: BLANCO, tinta: AZUL});
  aviso('frente', 0.87, 2.65, 1.22, 1.38, 0.005, 'La Marca de Pinturas en Colombia', {fondo: BLANCO, tinta: TINTA});
  aviso('frente', 0.45, 0.98, 2.6, 3.02, 0.04, 'EXCLUSIVO CLIENTES', {fondo: 0xd8d3c4, tinta: 0x6b2320});
  aviso('frente', 3.12, 3.39, 2.2, 2.36, 0.08, '128-73', {fondo: AZUL, tinta: 0xffffff});

  // recessed shopfront
  ventana('frente', 3.42, 5.65, 0, 2.7, 0.9, {vidrio: 0x25292b, marco: 0x55595b, nx: 3, ny: 2});
  ventana('frente', 5.87, 8.88, 0, 2.7, 0.9, {vidrio: 0x25292b, marco: 0x55595b, nx: 4, ny: 2});
  caja(3.4, W, 2.7, 3.3, 0.05, 0.9, 'liso', 0x34373a);
  cuad([3.4, 2.69, 0.05], [W, 2.69, 0.05], [W, 2.69, 0.9], [3.4, 2.69, 0.9], 'liso', 0x2a2c2e);
  caja(5.65, 5.87, 0, 2.72, 0.06, 0.9, 'liso', AZUL);
  aviso('frente', 5.67, 5.85, 1.0, 1.3, 0.04, 'P', {fondo: BLANCO, tinta: AZUL});
  caja(8.9, W, 0, 3.3, 0.02, 0.6, 'liso', AZUL);
  caja(3.4, W, 0, 0.05, 0.1, 0.9, 'concreto', 0x7d5a50);
  // glass counters
  for (const [a, b] of [[4.2, 5.2], [6.3, 7.4]]) caja(a, b, 0.05, 0.98, 0.62, 0.88, 'vidrio', 0x7d8a8c);
  // stacked paint buckets
  const pilas = [3.45, 3.8, 5.3, 5.92, 7.65, 8.0, 8.35];
  for (let i = 0; i < pilas.length; i++) {
    for (let k = 0; k < 5; k++) {
      const y = 0.05 + k * 0.32, x = pilas[i];
      caja(x, x + 0.31, y, y + 0.3, 0.25, 0.56, 'liso', BLANCO);
      caja(x + 0.02, x + 0.29, y + 0.29, y + 0.33, 0.27, 0.54, 'liso', 0x8c9092);
      pano('frente', x + 0.02, x + 0.29, y + 0.05, y + 0.17, 0.235, 'liso', (i + k) % 3 === 0 ? 0x2b3a8c : (i === 2 || i === 3) ? 0xd9682c : ROJO);
    }
  }
  // front sign
  caja(3.25, W, 2.66, 3.36, -0.12, 0.08, 'liso', BLANCO);
  pano('frente', 3.32, 3.75, 2.76, 3.2, -0.13, 'liso', ROJO);
  aviso('frente', 3.42, 4.15, 2.8, 3.08, -0.145, 'BLER', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 3.5, 4.15, 3.12, 3.3, -0.14, 'PINTURAS', {fondo: BLANCO, tinta: AZUL});
  aviso('frente', 4.25, 7.15, 2.72, 3.31, -0.135, 'PINTURAS', {fondo: BLANCO, tinta: AZUL});
  aviso('frente', 7.25, 9.0, 2.72, 3.31, -0.135, 'BLER', {fondo: BLANCO, tinta: ROJO});

  // ---------- right side facade, upper floors ----------
  const auto = (p, a, w, y, h) => { // printed car on the vinyl
    const q = p + 0.012, r = p + 0.022;
    pano('der', a, a + w, y + h * 0.18, y + h * 0.58, q, 'liso', 0xdfe9e4);
    cuad([q, y + h * 0.58, a + w * 0.08], [q, y + h * 0.58, a + w * 0.92], [q, y + h, a + w * 0.78], [q, y + h, a + w * 0.22], 'liso', 0xcfdcd6);
    cuad([r, y + h * 0.61, a + w * 0.16], [r, y + h * 0.61, a + w * 0.84], [r, y + h * 0.93, a + w * 0.74], [r, y + h * 0.93, a + w * 0.26], 'liso', 0x42524f);
    pano('der', a + w * 0.28, a + w * 0.72, y + h * 0.26, y + h * 0.42, r, 'liso', 0x4d5b58);
    pano('der', a + w * 0.04, a + w * 0.2, y + h * 0.42, y + h * 0.53, r, 'liso', 0xffffff);
    pano('der', a + w * 0.8, a + w * 0.96, y + h * 0.42, y + h * 0.53, r, 'liso', 0xffffff);
    pano('der', a + w * 0.05, a + w * 0.2, y, y + h * 0.18, q, 'liso', 0x2c3331);
    pano('der', a + w * 0.8, a + w * 0.95, y, y + h * 0.18, q, 'liso', 0x2c3331);
  };
  for (let f = 0; f < 2; f++) {
    const y0 = pisos[f][0], y1 = pisos[f][1], m = y0 + (y1 - y0) * 0.42;
    ventana('der', ZF, 5.7, y0, y1, G, {vidrio: f ? VERDE : VID, marco: NEGRO, nx: 4, grosor: 0.045});
    ventana('der', 5.7, 6.1, y0, m, G, {vidrio: f ? 0x9c2e2c : VIDO, marco: NEGRO, grosor: 0.06});
    ventana('der', 5.7, 6.1, m, y1, G, {vidrio: f ? 0x9c2e2c : VIDO, marco: NEGRO, grosor: 0.06});
    if (f) {
      ventana('der', 6.1, 17.1, y0, y1, G, {vidrio: VERDE, marco: NEGRO, nx: 8, grosor: 0.045});
    } else {
      ventana('der', 6.1, 11.9, y0, y1, G, {vidrio: VID, marco: NEGRO, nx: 4, grosor: 0.045});
      ventana('der', 11.9, 17.1, y0, y1, G, {vidrio: VERDE, marco: NEGRO, nx: 4, grosor: 0.045});
    }
    ventana('der', 17.1, Z1, y0, y1, G, {vidrio: VIDO, marco: NEGRO, ny: 2, grosor: 0.05});
    ventana('der', Z1 + 0.05, Z2 - 0.1, y0, y1, G2, {vidrio: VERDE, marco: NEGRO, nx: 3, grosor: 0.045});
    pano('der', Z1 + 0.12, Z2 - 0.16, y0 + 0.06, y1 - 0.06, G2 + 0.015, 'liso', VERDE);
    auto(G2 + 0.015, 18.1, 2.5, y0 + 0.25, 1.45);
  }
  pano('der', 0.22, 5.64, 6.46, 8.38, G + 0.015, 'liso', VERDE);
  auto(G + 0.015, 1.3, 3.4, 6.58, 1.65);
  pano('der', 6.17, 17.04, 6.46, 8.38, G + 0.015, 'liso', VERDE);
  aviso('der', 7.6, 15.6, 6.85, 8.36, G + 0.03, 'Monaco', {fondo: VERDE, tinta: TINTA});
  aviso('der', 7.6, 15.6, 6.5, 6.8, G + 0.03, 'Centro de Enseñanza Automovilística', {fondo: VERDE, tinta: TINTA});
  pano('der', 11.97, 17.04, 3.9, 5.94, G + 0.015, 'liso', VERDE);
  aviso('der', 12.2, 16.8, 4.4, 5.85, G + 0.03, 'Monaco', {fondo: VERDE, tinta: TINTA});
  aviso('der', 12.2, 16.8, 4.02, 4.32, G + 0.03, 'Centro de Enseñanza Automovilística', {fondo: VERDE, tinta: TINTA});

  // ---------- right side facade, ground floor ----------
  caja(8.88, W, 2.7, 3.3, 0.6, Z1, 'liso', 0x2b2d2f);
  cuad([8.88, 2.69, 0.6], [W, 2.69, 0.6], [W, 2.69, Z1], [8.88, 2.69, Z1], 'liso', 0x2a2c2e);
  caja(8.88, W, 0, 2.72, 4.1, 4.8, 'liso', AZUL);
  caja(8.88, W, 0, 2.72, 8.5, 9.2, 'liso', AZUL);
  caja(8.88, W, 0, 0.22, 0.6, 9.2, 'liso', AZUL);
  // rolling grilles
  ventana('der', 0.6, 4.1, 0.2, 2.7, 8.92, {vidrio: 0x3a4044, marco: 0x868c8f, nx: 6, ny: 10, grosor: 0.035});
  ventana('der', 4.8, 8.5, 0.2, 2.7, 8.92, {vidrio: 0x3a4044, marco: 0x868c8f, nx: 6, ny: 10, grosor: 0.035});
  // dark shops toward the back
  for (const z of [11.7, 14.4, 17.15]) caja(8.88, W, 0, 2.72, z, z + 0.35, 'liso', 0x303235);
  ventana('der', 9.2, 11.7, 0, 2.7, 8.92, {vidrio: 0x2f3638, marco: 0x5b5f61, nx: 3, ny: 2});
  ventana('der', 12.05, 14.4, 0, 2.7, 8.92, {vidrio: 0x2f3638, marco: NEGRO, nx: 2});
  ventana('der', 14.75, 17.15, 0, 2.7, 8.92, {vidrio: 0x2f3638, marco: NEGRO, nx: 2});
  caja(7.98, W2, 2.6, 3.3, Z1, Z2, 'liso', NEGRO);
  caja(7.98, W2, 0, 2.62, Z2 - 0.4, Z2, 'liso', 0x303235);
  ventana('der', Z1 + 0.05, Z2 - 0.4, 0, 2.6, 8.02, {vidrio: 0x3a4142, marco: NEGRO, nx: 3});
  aviso('der', Z1 + 0.2, Z2 - 0.2, 2.68, 3.25, W2 + 0.02, 'LUX LED', {fondo: NEGRO, tinta: 0xf2f2ee});
  // side sign
  caja(9.2, 9.4, 2.66, 3.36, 0.7, 10.0, 'liso', BLANCO);
  pano('der', 0.8, 1.35, 2.76, 3.22, 9.41, 'liso', ROJO);
  aviso('der', 0.95, 1.9, 2.8, 3.14, 9.42, 'BLER', {fondo: AZUL, tinta: 0xffffff});
  aviso('der', 2.1, 5.9, 2.72, 3.31, 9.41, 'PINTURAS', {fondo: BLANCO, tinta: AZUL});
  aviso('der', 6.1, 8.6, 2.72, 3.31, 9.41, 'BLER', {fondo: BLANCO, tinta: ROJO});
  aviso('der', 8.8, 9.9, 2.78, 3.24, 9.41, 'BLER', {fondo: AZUL, tinta: 0xffffff});

  // ---------- back ----------
  for (const x of [0, 4.0, 8.02]) caja(x, x + 0.38, 0, 8.5, Z2 - 0.12, Z2, 'concreto', CON2);
  for (const [y0, y1] of pisos) {
    ventana('fondo', 1.2, 3.2, y0 + 0.7, y1 - 0.2, Z2 - 0.08, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('fondo', 5.2, 7.2, y0 + 0.7, y1 - 0.2, Z2 - 0.08, {vidrio: VID, marco: NEGRO, nx: 2});
  }

  // ---------- roof: brick hut and unfinished columns with rebar ----------
  caja(3.6, 7.4, 8.7, 10.5, 10.2, 14.6, 'ladrillo', 0x8a5a42);
  caja(3.2, 7.9, 10.5, 10.68, 9.7, 15.1, 'concreto', 0x55524d);
  cuad([3.2, 10.49, 9.7], [7.9, 10.49, 9.7], [7.9, 10.49, 15.1], [3.2, 10.49, 15.1], 'concreto', 0x45433f);
  for (const x of [3.6, 7.1]) caja(x, x + 0.3, 8.7, 10.5, 10.1, 10.4, 'concreto', CON2);
  ventana('der', 11.4, 13.2, 9.3, 10.2, 7.4, {vidrio: 0x25292b, marco: 0x4b4d4e, nx: 2});

  const columnas = [
    [0.2, 0.9, 1.4], [2.95, 0.9, 1.4], [7.2, 0.9, 1.4],
    [0.2, 6.2, 1.3], [2.95, 6.2, 0.3], [5.6, 6.2, 0.3], [8.7, 4.6, 1.4],
    [8.7, 8.6, 1.2], [8.7, 12.4, 1.3], [8.7, 15.8, 1.2],
    [0.2, 12.4, 1.2], [0.2, 18.6, 1.2], [4.2, 18.6, 0.5], [7.7, 18.6, 1.3]
  ];
  for (let c = 0; c < columnas.length; c++) {
    const [x, z, h] = columnas[c], t = 8.7 + h;
    caja(x, x + 0.32, 8.7, t, z, z + 0.32, 'concreto', 0x77756f);
    for (let i = 0; i < 8; i++) {
      const bx = x + 0.03 + (i % 4) * 0.08, bz = z + (i < 4 ? 0.04 : 0.25);
      const alt = 2.0 + ((i * 5 + c * 3) % 7) * 0.17;
      caja(bx, bx + 0.022, t - 0.05, t + alt, bz, bz + 0.022, 'metal', 0x4c4a4b);
    }
  }
}
