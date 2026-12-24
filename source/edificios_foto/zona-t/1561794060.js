export const medidas = { ancho: 8.4, fondo: 15.2, alto: 9.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.4, D = 15.2, F = 3.0;
  const NEGRO = 0x1b1c1f, MURO = 0x303136, PANEL = 0x27282d, MARCO = 0x222327;
  const GRIS = 0x77767a, BLANCO = 0xc9c9c6, VID = 0x59646f;

  // ---------- main volumes ----------
  caja(0, W, 0, 7.0, F + 0.25, D, 'liso', PANEL);
  // raised frame around the big blank recessed panel
  caja(0, 0.55, 0, 7.0, F, F + 0.25, 'concreto', MURO);
  caja(7.95, W, 0, 7.0, F, F + 0.25, 'concreto', MURO);
  caja(0.55, 7.95, 6.35, 7.0, F, F + 0.25, 'concreto', MURO);
  caja(0, W, 6.92, 7.06, F - 0.06, F + 0.25, 'metal', NEGRO);
  // white conduit across the panel, turning down on the right
  caja(0.55, 7.75, 5.86, 5.93, F + 0.17, F + 0.25, 'liso', BLANCO);
  caja(7.68, 7.75, 3.7, 5.86, F + 0.17, F + 0.25, 'liso', BLANCO);
  // extractor / AC unit, lower right
  caja(7.1, 7.62, 4.2, 4.62, F - 0.05, F + 0.25, 'metal', 0x4b4c50);
  pano('frente', 7.17, 7.55, 4.26, 4.56, F - 0.06, 'liso', 0x141416);
  // flashing where the awning meets the wall
  caja(0, W, 3.7, 3.82, F - 0.08, F + 0.25, 'liso', 0xb5b5b3);

  // ---------- glazed top storey ----------
  const TZ = 9.6, y0 = 7.06, y1 = 8.12, y2 = 8.45, y3 = 9.12;
  caja(0.08, W - 0.08, 7.0, y3, F + 0.1, TZ, 'liso', 0x34383d);
  const N = 7, B = W / N;
  for (let i = 0; i < N; i++) {
    const a = i * B + 0.03, b = (i + 1) * B - 0.03;
    ventana('frente', a, b, y0, y1, F + 0.08, {vidrio: VID, marco: MARCO, grosor: 0.035, saliente: 0.04});
    pano('frente', a, b, y1, y2, F + 0.07, 'vidrio', 0x8d9292);
    // pale roof slats seen through the clear band
    for (let k = 0; k < 2; k++) {
      pano('frente', a, b, y1 + 0.08 + k * 0.13, y1 + 0.12 + k * 0.13, F + 0.06, 'liso', 0xc8c1ae);
    }
    ventana('frente', a, b, y2, y3, F + 0.08, {vidrio: 0x727c85, marco: MARCO, grosor: 0.04, saliente: 0.05});
    // white geometric lattice behind the transoms
    if (i < 2 || i > 4) {
      const c = i < 2 ? 0xc4c8ca : 0x939a9f, n = 4, w = (b - a - 0.1) / n, z = F + 0.045, t = 0.035;
      for (let k = 0; k < n; k++) for (let j = 0; j < 2; j++) {
        const xa = a + 0.05 + k * w, xb = xa + w, ya = y2 + 0.05 + j * 0.285, yb = ya + 0.285;
        cuad([xa, ya, z], [xa + t, ya, z], [xb, yb, z], [xb - t, yb, z], 'liso', c);
        cuad([xb - t, ya, z], [xb, ya, z], [xa + t, yb, z], [xa, yb, z], 'liso', c);
      }
    }
  }
  for (let i = 0; i <= N; i++) {
    const x = Math.min(W - 0.07, Math.max(0, i * B - 0.035));
    caja(x, x + 0.07, 7.0, y3 + 0.03, F - 0.02, F + 0.12, 'metal', NEGRO);
  }
  caja(0, W, y2 - 0.035, y2 + 0.035, F - 0.02, F + 0.12, 'metal', NEGRO);
  caja(0, W, y3, 9.26, F - 0.08, F + 0.14, 'metal', MARCO);

  // glazed returns on both sides
  for (let i = 0; i < 5; i++) {
    const a = F + 0.16 + i * 1.27, b = a + 1.2;
    ventana('izq', a, b, y0 + 0.04, y2, 0.08, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05});
    ventana('izq', a, b, y2, y3, 0.08, {vidrio: 0x727c85, marco: MARCO, grosor: 0.05, saliente: 0.05});
    ventana('der', a, b, y0 + 0.04, y2, W - 0.08, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05});
    ventana('der', a, b, y2, y3, W - 0.08, {vidrio: 0x727c85, marco: MARCO, grosor: 0.05, saliente: 0.05});
  }
  // lightweight terrace roof with ribs
  caja(0, W, y3, 9.22, F + 0.14, TZ + 0.1, 'metal', 0x8b8e8f);
  for (let i = 0; i <= 10; i++) {
    const x = 0.05 + i * 0.82;
    caja(x, x + 0.06, 9.22, 9.28, F + 0.14, TZ + 0.1, 'metal', 0x5d6062);
  }
  ventana('fondo', 0.6, 3.6, 7.3, 8.8, TZ, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 6.2, 7.2, 7.06, 9.0, TZ, {vidrio: 0x3c4349, marco: MARCO});

  // rear flat roof, parapets and equipment
  techo(0.15, W - 0.15, TZ, D - 0.15, 7.02, 'concreto', 0x68686a);
  caja(0, 0.15, 7.0, 7.6, TZ + 0.1, D, 'concreto', MURO);
  caja(W - 0.15, W, 7.0, 7.6, TZ + 0.1, D, 'concreto', MURO);
  caja(0.15, W - 0.15, 7.0, 7.6, D - 0.15, D, 'concreto', MURO);
  caja(1.2, 2.5, 7.0, 7.9, 12, 13, 'metal', 0x8a8c8d);
  caja(5.4, 6.3, 7.0, 7.7, 11.6, 12.5, 'metal', 0x77797b);

  // back facade
  rejilla(0.5, 7.9, 3.7, 6.5, 3, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0 + 0.6, b1 - 0.5, D - 0.06, {vidrio: 0x4b555d, marco: MARCO, nx: 2});
  }, {margenX: 0.4, margenY: 0.1});
  ventana('fondo', 4.8, 7.4, 1.0, 2.4, D - 0.06, {vidrio: 0x4b555d, marco: MARCO, nx: 3});
  caja(1.2, 2.3, 0, 2.3, D - 0.05, D, 'metal', 0x46484c);
  pano('fondo', 1.2, 2.3, 0, 2.3, D, 'metal', 0x46484c);

  // ---------- forward ground floor ----------
  caja(0, 0.15, 0, 2.95, 0, F, 'concreto', MURO);
  caja(W - 0.15, W, 0, 2.95, 0, F, 'ladrillo', 0x8b5a43);
  for (const x of [0.02, W - 0.02]) {
    cuad([x, 2.9, 0], [x, 2.9, F], [x, 3.72, F], [x, 3.02, 0], 'liso', MURO);
  }
  caja(0.15, 6.35, 0, 2.9, 0.5, F, 'liso', 0x17171a);
  caja(6.35, W - 0.15, 0, 2.9, 2.1, F, 'liso', 0x2a2220);
  caja(6.35, W - 0.15, 0, 0.04, 0, 2.1, 'concreto', 0x77716a);
  caja(0.15, W - 0.15, 2.7, 2.95, 0, 0.5, 'metal', NEGRO);
  // dark glazing behind the bars and at the recessed entrance
  ventana('frente', 2.35, 4.3, 0.35, 2.6, 0.5, {vidrio: 0x2b3134, marco: 0x18181a, nx: 2});
  ventana('frente', 4.35, 6.3, 0.35, 2.6, 0.5, {vidrio: 0x2b3134, marco: 0x18181a, nx: 2});
  ventana('frente', 6.45, 8.15, 0.05, 2.5, 2.1, {vidrio: 0x3a332d, marco: 0x4b3022, nx: 2});

  // sloped awning and fascia
  inclinado(0, W, 2.98, -0.35, 3.76, F, 'metal', GRIS);
  inclinado(0, W, 2.92, -0.34, 3.7, F, 'metal', 0x3a3a3d);
  caja(0, W, 2.84, 2.99, -0.4, -0.33, 'metal', MARCO);
  for (let i = 0; i <= 7; i++) {
    const x = Math.min(W - 0.05, i * 1.2);
    caja(x, x + 0.05, 2.84, 2.93, -0.35, 0.05, 'metal', NEGRO);
    if (i < 7) cuad([x, 2.995, -0.35], [x + 0.035, 2.995, -0.35], [x + 0.035, 3.775, F], [x, 3.775, F], 'metal', 0x626165);
  }

  // black sheet-metal door
  caja(0.15, 2.0, 0, 2.7, 0.08, 0.5, 'metal', 0x202124);
  caja(0.15, 0.27, 0, 2.7, 0, 0.08, 'metal', NEGRO);
  caja(1.88, 2.0, 0, 2.7, 0, 0.08, 'metal', NEGRO);
  caja(0.27, 1.88, 2.38, 2.48, 0, 0.08, 'metal', NEGRO);
  caja(0.27, 1.88, 0.04, 0.14, 0.02, 0.08, 'metal', NEGRO);
  pano('frente', 0.38, 1.78, 0.2, 2.3, 0.06, 'metal', 0x303236);
  for (let i = 0; i < 12; i++) {
    pano('frente', 0.38, 1.78, 0.3 + i * 0.165, 0.32 + i * 0.165, 0.05, 'metal', 0x25272a);
  }
  caja(1.7, 1.84, 1.12, 1.2, -0.03, 0.08, 'metal', 0x77797c);

  // weathered masonry pier
  caja(2.0, 2.25, 0, 2.7, 0.03, 0.5, 'concreto', 0x55504d);
  pano('frente', 2.03, 2.22, 0.15, 1.2, 0.02, 'ladrillo', 0xa9826f);
  pano('frente', 2.06, 2.18, 0.75, 1.05, 0.01, 'liso', 0xc8beb2);

  // teal sign box above the door
  caja(0.2, 2.35, 2.72, 4.15, -0.52, -0.38, 'metal', 0x303433);
  pano('frente', 0.27, 2.28, 2.79, 4.08, -0.53, 'liso', 0x68b5aa);
  caja(0.4, 0.46, 2.85, 3.05, -0.4, 0, 'metal', NEGRO);
  caja(2.05, 2.11, 2.85, 3.05, -0.4, 0, 'metal', NEGRO);

  // barred gate
  for (let x = 2.28; x < 6.32; x += 0.145) {
    caja(x, x + 0.03, 0.03, 2.72, 0.03, 0.06, 'metal', NEGRO);
  }
  for (const y of [0.05, 0.45, 1.35, 2.25, 2.62]) {
    caja(2.25, 6.35, y, y + 0.05, 0.02, 0.07, 'metal', NEGRO);
  }
  for (const x of [2.25, 4.2, 5.35, 6.29]) {
    caja(x, x + 0.07, 0, 2.72, 0, 0.09, 'metal', NEGRO);
  }
  caja(2.25, 6.35, 0, 0.08, 0.02, 0.5, 'concreto', 0x4d4c4b);
  // open gate leaf beside the entrance
  for (let i = 0; i < 9; i++) {
    const z = 0.1 + i * 0.13;
    caja(8.12, 8.15, 0.04, 2.7, z, z + 0.03, 'metal', NEGRO);
  }
  caja(8.11, 8.25, 1.3, 1.36, 0.08, 1.2, 'metal', NEGRO);
  caja(8.11, 8.25, 2.3, 2.36, 0.08, 1.2, 'metal', NEGRO);

  // magenta cocktail banner tied to the bars
  const M = 0x8f2476;
  caja(2.45, 5.25, 0.42, 2.72, -0.03, 0.03, 'liso', M);
  aviso('frente', 3.15, 4.55, 2.4, 2.57, -0.04, 'LOS MEJORES', {fondo: M, tinta: 0xffffff});
  aviso('frente', 2.6, 5.1, 1.96, 2.39, -0.04, 'GRANIZADOS', {fondo: M, tinta: 0xf5eee9});
  aviso('frente', 2.95, 4.75, 1.48, 1.88, -0.04, 'SUNDAY', {fondo: M, tinta: 0xc050a5});
  aviso('frente', 2.95, 4.75, 1.08, 1.46, -0.04, 'FUNDAY', {fondo: M, tinta: 0xc050a5});
  aviso('frente', 3.05, 4.65, 0.86, 1.04, -0.045, 'COCTELES GRANIZADOS', {fondo: 0xc43d5a, tinta: 0xffffff});
  aviso('frente', 3.3, 4.4, 0.62, 0.8, -0.045, 'OPEN DOORS', {fondo: 0xd8433e, tinta: 0xffffff});
  // glasses
  cuad([3.6, 1.2, -0.05], [3.9, 1.2, -0.05], [4.02, 1.62, -0.05], [3.48, 1.62, -0.05], 'liso', 0x55b8a4);
  cuad([3.48, 1.62, -0.05], [4.02, 1.62, -0.05], [3.95, 1.78, -0.05], [3.55, 1.78, -0.05], 'liso', 0xe9c33e);
  cuad([3.55, 1.78, -0.05], [3.95, 1.78, -0.05], [3.82, 1.95, -0.05], [3.68, 1.95, -0.05], 'liso', 0xe8a5ac);
  pano('frente', 3.6, 3.9, 1.1, 1.2, -0.05, 'liso', 0xe3dfe5);
  cuad([4.36, 1.34, -0.05], [4.42, 1.34, -0.05], [4.68, 1.7, -0.05], [4.1, 1.7, -0.05], 'liso', 0xe5533f);
  pano('frente', 4.375, 4.405, 1.1, 1.34, -0.05, 'liso', 0xe3dfe5);
  pano('frente', 4.25, 4.53, 1.08, 1.11, -0.05, 'liso', 0xe3dfe5);
  // palm leaves and corner flowers
  for (let i = 0; i < 5; i++) {
    const h = 0.55 + i * 0.13, l = 0.5 - i * 0.055;
    cuad([2.47, h, -0.05], [2.47 + l * 0.5, h + 0.09, -0.05], [2.47 + l, h + 0.3, -0.05], [2.47 + l * 0.35, h + 0.2, -0.05], 'liso', i % 2 ? 0x3c8a4c : 0x276a40);
    cuad([5.23, h, -0.05], [5.23 - l * 0.5, h + 0.09, -0.05], [5.23 - l, h + 0.3, -0.05], [5.23 - l * 0.35, h + 0.2, -0.05], 'liso', i % 2 ? 0x3c8a4c : 0x276a40);
  }
  for (const [x, y, c] of [[2.49, 2.5, 0xe9a35c], [2.68, 2.55, 0xe88ba4], [2.49, 2.36, 0xf0cfb0], [5.02, 2.52, 0xe88ba4], [4.84, 2.56, 0xe9a35c]]) {
    cuad([x + 0.09, y - 0.02, -0.05], [x + 0.18, y + 0.07, -0.05], [x + 0.09, y + 0.16, -0.05], [x, y + 0.07, -0.05], 'liso', c);
  }

  // bamboo pole leaning out from the awning
  cuad([2.6, 2.9, -0.41], [2.6, 2.98, -0.41], [6.0, 5.28, -1.2], [6.0, 5.2, -1.2], 'liso', 0x80634a);
  cuad([2.6, 2.94, -0.37], [2.6, 2.94, -0.45], [6.0, 5.24, -1.24], [6.0, 5.24, -1.16], 'liso', 0x80634a);
  // warm festoon bulbs along the fascia
  for (let i = 0; i < 14; i++) {
    const x = 2.7 + i * 0.41;
    caja(x, x + 0.06, 2.76, 2.85, -0.4, -0.34, 'liso', 0xffdf9a);
  }

  // ---------- Singapur Disco 82 rooftop sign ----------
  caja(2.35, 5.65, 8.5, 9.24, F - 0.2, F + 0.02, 'metal', 0x292a2e);
  aviso('frente', 2.38, 5.12, 8.68, 9.22, F - 0.21, 'SINGAPUR', {fondo: 0x292a2e, tinta: 0xe0e0dd});
  caja(4.05, 5.05, 8.42, 8.68, F - 0.26, F - 0.1, 'metal', 0xc9c9c7);
  aviso('frente', 4.05, 5.05, 8.42, 8.68, F - 0.27, 'DISCO', {fondo: 0xd2d2cf, tinta: 0x25262a});
  aviso('frente', 5.07, 5.64, 8.52, 8.92, F - 0.22, '82', {fondo: 0x292a2e, tinta: 0xe0e0dd});
}
