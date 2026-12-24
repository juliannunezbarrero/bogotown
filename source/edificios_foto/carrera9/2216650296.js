export const medidas = { ancho: 6.0, fondo: 15.7, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 5.96;
  const ROJO = 0x7c3030, ROJO2 = 0x692828, CREMA = 0xcbc8c0, BLANCO = 0xe4e5e3;
  const AZUL = 0x1e2c78, VID = 0x59636a, OSC = 0x24221f, GRIS = 0x9b978e;

  // ---------- main volumes ----------
  caja(0, W, 0, 5, 1.0, 13.1, 'liso', CREMA);
  caja(0, W, 5, 10.4, 0.1, 13.1, 'liso', CREMA);
  caja(3.4, 5.88, 0, 8.0, 13.1, 15.55, 'liso', CREMA);
  techo(3.4, 5.88, 13.1, 15.55, 8.02, 'concreto', GRIS);
  techo(0, W, 10, 13.1, 10.42, 'concreto', GRIS);

  // ground floor and second floor front (around the open shop bay)
  caja(0, 1.65, 0, 2.75, 0.1, 1.0, 'liso', ROJO);
  caja(5.8, W, 0, 2.75, 0.1, 1.0, 'liso', ROJO);
  caja(0, W, 2.75, 5, 0.1, 1.0, 'liso', ROJO);
  cuad([1.65, 2.75, 0.1], [5.8, 2.75, 0.1], [5.8, 2.75, 1.0], [1.65, 2.75, 1.0], 'liso', 0xb5b1a8);

  // cantilevered upper floors, each stepping out a little further
  const vuelos = [[5, 8, -0.45], [8, 10.3, -0.57], [10.3, 11.4, -0.69]];
  let zPrev = 0.1;
  for (const [y0, y1, z] of vuelos) {
    caja(0, W, y0, y1, z + 0.05, y0 > 10 ? 10 : 0.1, 'liso', CREMA);
    caja(0, W, y0, y1, z, z + 0.05, 'liso', ROJO);
    cuad([0, y0, z], [W, y0, z], [W, y0, zPrev], [0, y0, zPrev], 'liso', ROJO2);
    zPrev = z;
  }
  techo(0, W, -0.69, 10, 11.41, 'concreto', GRIS);

  // ---------- ground floor ----------
  // white metal door with barred transom
  caja(0.5, 1.4, 0, 2.05, 0.05, 0.1, 'metal', BLANCO);
  for (let i = 1; i < 6; i++) pano('frente', 0.5 + i * 0.15 - 0.008, 0.5 + i * 0.15 + 0.008, 0.08, 2.0, 0.045, 'liso', 0xb9bbba);
  caja(1.27, 1.32, 0.95, 1.1, 0.02, 0.05, 'metal', 0x55585a);
  ventana('frente', 0.5, 1.4, 2.08, 2.95, 0.1, {vidrio: 0x74797a, marco: BLANCO, grosor: 0.05, nx: 7, ny: 3});
  // small meter box
  ventana('frente', 0.1, 0.4, 1.25, 1.7, 0.1, {vidrio: 0x4b4a48, marco: BLANCO, grosor: 0.04, saliente: 0.04, nx: 3, ny: 2});

  // recessed shop interior
  pano('frente', 1.65, 5.8, 0, 2.75, 0.98, 'liso', OSC);
  pano('frente', 1.8, 3.65, 0.0, 2.7, 0.96, 'liso', 0x77746d);
  caja(1.95, 2.6, 0, 2.05, 0.88, 0.97, 'metal', 0xd9dad6);
  pano('frente', 2.15, 2.6, 2.2, 2.6, 0.94, 'liso', 0xd2b93c);
  // stacked hollow bricks
  for (let r = 0; r < 6; r++) {
    const x0 = 2.7 + (r > 3 ? 0.4 : 0);
    const n = r > 3 ? 2 : 3;
    for (let k = 0; k < n; k++)
      caja(x0 + k * 0.31, x0 + k * 0.31 + 0.29, r * 0.2, r * 0.2 + 0.19, 0.55, 0.97, 'ladrillo', 0xb8603c);
  }
  pano('frente', 4.8, 5.6, 0, 1.2, 0.95, 'liso', 0xa9aba8);
  pano('frente', 3.95, 4.7, 0, 0.9, 0.95, 'liso', 0x756a5c);
  // blue shopfront frame
  caja(1.63, 1.78, 0, 2.75, 0.04, 0.2, 'metal', AZUL);
  caja(3.66, 3.86, 0, 2.75, 0.04, 0.2, 'metal', AZUL);
  caja(5.72, 5.82, 0, 2.75, 0.04, 0.2, 'metal', AZUL);
  // white grille on the right bay
  for (let i = 0; i <= 13; i++) {
    const x = 3.87 + i * 0.14;
    caja(x, x + 0.03, 0, 2.08, 0.12, 0.15, 'metal', BLANCO);
  }
  for (let j = 0; j <= 6; j++) {
    const y = 0.1 + j * 0.32;
    caja(3.86, 5.72, y, y + 0.035, 0.11, 0.15, 'metal', BLANCO);
  }
  // blue fascia sign
  caja(1.63, 5.82, 2.73, 3.1, -0.02, 0.1, 'liso', AZUL);
  aviso('frente', 1.7, 3.6, 2.78, 3.05, -0.03, 'GRAN FERRETERÍA', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 3.75, 5.4, 2.78, 3.05, -0.03, 'DON SEGUNDO', {fondo: AZUL, tinta: 0xffffff});
  pano('frente', 5.47, 5.62, 2.85, 3.0, -0.03, 'liso', 0xc0303a);
  pano('frente', 5.6, 5.74, 2.92, 3.05, -0.03, 'liso', 0xc0303a);

  // ---------- second floor: glazed strip with louvres at both ends ----------
  const V2 = 0x59635f;
  ventana('frente', 1.85, 5.0, 3.4, 4.95, 0.1, {vidrio: V2, marco: BLANCO, grosor: 0.06, nx: 4});
  for (let i = 1; i < 20; i++) {
    const x = 1.85 + i * 3.15 / 20;
    pano('frente', x - 0.007, x + 0.007, 3.46, 4.89, 0.07, 'liso', 0x9da39f);
  }
  caja(1.7, 1.85, 3.4, 4.95, 0.03, 0.1, 'liso', 0xc9c8c2);
  for (const [a, b] of [[0.8, 1.7], [5.03, 5.9]]) {
    ventana('frente', a, b, 3.4, 4.35, 0.1, {vidrio: V2, marco: BLANCO, grosor: 0.05, nx: 3});
    pano('frente', a, b, 4.35, 4.95, 0.09, 'liso', 0x55534f);
    for (let k = 0; k < 7; k++)
      caja(a, b, 4.37 + k * 0.083, 4.42 + k * 0.083, 0.04, 0.09, 'metal', 0xc4c3bd);
  }
  caja(0.75, 5.92, 3.33, 3.4, 0.02, 0.1, 'liso', ROJO2);

  // ---------- big billboard ----------
  caja(0.65, 5.0, 5.08, 6.1, -0.55, -0.45, 'liso', 0xe9ebee);
  const zb = -0.56;
  pano('frente', 0.68, 1.85, 5.11, 6.07, zb, 'liso', 0x24489c);
  cuad([1.85, 5.11, zb], [2.12, 6.07, zb], [1.85, 6.07, zb], [1.85, 5.11, zb], 'liso', 0x24489c);
  pano('frente', 0.75, 1.0, 5.3, 5.78, zb - 0.01, 'liso', 0xcf2e35);
  aviso('frente', 0.98, 1.8, 5.32, 5.72, zb - 0.015, 'BLER', {fondo: 0x24489c, tinta: 0xffffff});
  aviso('frente', 1.05, 1.8, 5.83, 5.98, zb - 0.01, 'PINTURAS', {fondo: 0xe9ebee, tinta: 0x24489c});
  aviso('frente', 2.15, 4.92, 5.8, 6.07, zb, 'GRAN FERRETERÍA', {fondo: 0xe9ebee, tinta: 0xc9302f});
  aviso('frente', 2.4, 4.6, 5.59, 5.8, zb, 'DON SEGUNDO', {fondo: 0xe9ebee, tinta: 0xc9a800});
  aviso('frente', 2.15, 4.15, 5.45, 5.59, zb, 'Materiales Para La Construcción', {fondo: 0xe9ebee, tinta: 0x24489c});
  aviso('frente', 2.0, 4.15, 5.31, 5.45, zb, 'CEMENTO - ARENA - BLOQUE - HIERRO - ELÉCTRICOS', {fondo: 0xe9ebee, tinta: 0x222222});
  aviso('frente', 2.0, 4.15, 5.12, 5.31, zb, '551 81 91  310 335 4960', {fondo: 0xe9ebee, tinta: 0xc9302f});
  pano('frente', 4.3, 4.6, 5.16, 5.42, zb, 'liso', 0xd8b545);
  pano('frente', 4.55, 4.85, 5.2, 5.55, zb, 'liso', 0x7f8c98);

  // ---------- third and fourth floor windows: narrow / wide / narrow ----------
  for (const [y0, y1, z] of [[6.4, 7.6, -0.45], [8.8, 10.0, -0.57]]) {
    for (const a of [0.7, 3.2]) {
      const b = a + 2.35;
      ventana('frente', a, a + 0.42, y0, y1, z, {vidrio: 0x6d767a, marco: BLANCO, grosor: 0.045, nx: 2});
      ventana('frente', a + 0.42, b - 0.42, y0, y1, z, {vidrio: VID, marco: BLANCO, grosor: 0.045});
      ventana('frente', b - 0.42, b, y0, y1, z, {vidrio: 0x6d767a, marco: BLANCO, grosor: 0.045, nx: 2});
      caja(a - 0.04, b + 0.04, y0 - 0.06, y0, z - 0.08, z, 'liso', ROJO2);
    }
  }

  // ---------- glazed rooftop room with vaulted translucent roof ----------
  const ZF = -0.66, ZB = 7.5, YB = 11.4, YS = 12.7, C = W / 2, N = 16;
  const PV = 0xb4c0c4, PC = 0xc6cdcc, AL = 0xdfe2e2;
  const arco = x => YS + 0.82 * (1 - ((x - C) / C) * ((x - C) / C));
  for (let i = 0; i < N; i++) {
    const a = W * i / N, b = W * (i + 1) / N, ya = arco(a), yb = arco(b);
    cuad([a, YB, ZF], [b, YB, ZF], [b, yb, ZF], [a, ya, ZF], 'vidrio', PV);
    cuad([a, YB, ZB], [b, YB, ZB], [b, yb, ZB], [a, ya, ZB], 'liso', PC);
    // vault
    cuad([a, ya, ZF - 0.08], [b, yb, ZF - 0.08], [b, yb, ZB], [a, ya, ZB], 'liso', PC);
    // front rim
    cuad([a, ya - 0.1, ZF - 0.08], [b, yb - 0.1, ZF - 0.08], [b, yb + 0.02, ZF - 0.08], [a, ya + 0.02, ZF - 0.08], 'metal', AL);
    // roof ribs
    for (let k = 0; k <= 5; k++) {
      const z = ZF + k * (ZB - ZF - 0.06) / 5;
      cuad([a, ya + 0.02, z], [b, yb + 0.02, z], [b, yb + 0.02, z + 0.06], [a, ya + 0.02, z + 0.06], 'metal', 0x9fa5a6);
    }
  }
  // front frame
  for (let i = 0; i <= 5; i++) {
    const x = 0.03 + i * (W - 0.06) / 5;
    caja(x - 0.03, x + 0.03, YB, arco(x) - 0.01, ZF - 0.04, ZF + 0.02, 'metal', AL);
  }
  caja(0, W, YS - 0.06, YS, ZF - 0.04, ZF + 0.02, 'metal', AL);
  caja(0, W, YB, YB + 0.06, ZF - 0.03, ZF + 0.03, 'metal', AL);
  // glazed sides
  for (const [cara, p, x0, x1] of [['izq', 0.03, 0, 0.05], ['der', W - 0.03, W - 0.05, W]]) {
    pano(cara, ZF, ZB, YB, YS, p, 'vidrio', 0x94a2a8);
    for (let k = 0; k <= 6; k++) {
      const z = ZF + k * (ZB - ZF - 0.06) / 6;
      caja(x0, x1, YB, YS, z, z + 0.06, 'metal', AL);
    }
    caja(x0, x1, YB, YB + 0.06, ZF, ZB, 'metal', AL);
    caja(x0, x1, YS - 0.1, YS, ZF - 0.08, ZB, 'metal', AL);
  }
  // unfinished masonry block behind the glazed room
  caja(0, W, YB, 12.65, ZB, 10, 'concreto', 0x9a8d78);
  techo(0, W, ZB, 10, 12.67, 'concreto', GRIS);

  // ---------- party walls: weathered plaster patches ----------
  pano('der', 7.5, 10, 10.6, 11.4, W + 0.01, 'concreto', 0x9a8d78);
  pano('der', 1.2, 3.4, 10.5, 11.0, W + 0.01, 'concreto', 0xb9b5ab);

  // ---------- back ----------
  for (const y of [1.0, 3.5, 6.2, 8.7]) {
    ventana('fondo', 0.6, 2.7, y, y + 1.2, 13.1, {vidrio: VID, marco: BLANCO, nx: 3});
    if (y < 6.5) ventana('fondo', 3.9, 5.4, y, y + 1.2, 15.55, {vidrio: VID, marco: BLANCO, nx: 2});
  }
  ventana('fondo', 3.9, 5.4, 8.7, 9.9, 13.1, {vidrio: VID, marco: BLANCO, nx: 2});
  // rear parapets
  caja(0, W, 10.4, 10.9, 12.95, 13.1, 'liso', CREMA);
  caja(0, 0.12, 10.4, 10.9, 10, 12.95, 'liso', CREMA);
  caja(W - 0.12, W, 10.4, 10.9, 10, 12.95, 'liso', CREMA);
}
