export const medidas = { ancho: 12, fondo: 21.3, alto: 7.1 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12, B = 21.2, F = 0.35;
  const blanco = 0xe3e1dc, blanco2 = 0xd6d4cf, reja = 0xd9dad6, gris = 0x9b9d9e;
  const vid = 0x34424c, vidB = 0x3b4640, oscuro = 0x2b2f31;

  // ---- Main volume (behind the facade layer) ----
  caja(0, W, 0, 6.2, F, B, 'liso', blanco2);

  // ---- Facade layer: piers and bands around real openings ----
  for (const [a, b] of [[0, 0.3], [4.6, 5.0], [6.9, 8.75], [11.7, W]])
    caja(a, b, 0, 3.05, 0, F, 'liso', blanco);
  caja(0, W, 3.05, 4.3, 0, F, 'liso', blanco);
  for (const [a, b] of [[0, 0.45], [4.75, 5.15], [8.3, 8.7], [11.75, W]])
    caja(a, b, 4.3, 5.85, 0, F, 'liso', blanco);
  caja(0, W, 5.85, 6.3, 0, F, 'liso', blanco);

  // Parapets: the front one steps down at the left end
  caja(0.35, W, 6.3, 7.1, 0, 0.25, 'liso', blanco);
  caja(0.35, W, 7.06, 7.1, 0.25, 0.3, 'liso', blanco2);
  caja(0, 0.2, 6.2, 6.6, F, B, 'liso', blanco2);
  caja(W - 0.2, W, 6.2, 6.6, F, B, 'liso', blanco2);
  caja(0.2, W - 0.2, 6.2, 6.6, B - 0.2, B, 'liso', blanco2);

  // ---- Upper ribbon windows, slightly recessed ----
  const altas = [[0.45, 4.75, 4], [5.15, 8.3, 3], [8.7, 11.75, 3]];
  for (const [a, b, n] of altas) {
    caja(a, b, 4.3, 5.85, 0.16, F, 'liso', oscuro);
    ventana('frente', a, b, 4.3, 5.85, 0.14, {vidrio: vid, marco: 0x8d9294, grosor: 0.04, saliente: 0.04, nx: n, ny: 1});
    caja(a - 0.03, b + 0.03, 4.25, 4.3, -0.04, 0.14, 'liso', blanco2);
  }

  // ---- Left shopfront with white horizontal security bars ----
  caja(0.3, 4.6, 0, 0.35, 0.05, F, 'liso', blanco2);
  ventana('frente', 0.3, 4.6, 0.35, 3.05, 0.32, {vidrio: vidB, marco: 0xb9bcba, grosor: 0.06, saliente: 0.05, nx: 4, ny: 1});
  for (let i = 0; i <= 14; i++) {
    const y = 0.37 + i * 0.188;
    caja(0.3, 4.6, y, y + 0.035, 0.12, 0.15, 'metal', reja);
  }
  for (let i = 0; i <= 5; i++) {
    const x = 0.3 + i * 0.852;
    caja(x, x + 0.04, 0.35, 3.05, 0.15, 0.19, 'metal', reja);
  }
  // "No parking" sign hung on the bars
  caja(3.08, 3.68, 1.58, 2.2, 0.08, 0.13, 'liso', 0xe8e6da);
  aviso('frente', 3.1, 3.66, 1.9, 2.18, 0.07, 'P', {fondo: 0xf0eee2, tinta: 0xd9b21c});
  aviso('frente', 3.1, 3.66, 1.6, 1.9, 0.07, 'PROHIBIDO PARQUEAR', {fondo: 0xe6c63a, tinta: 0x23402f});

  // ---- Entrance ----
  caja(4.95, 6.95, 0, 0.08, -0.3, F, 'concreto', 0xa9aaa8);
  caja(5.0, 6.9, 2.42, 3.05, 0.03, F, 'metal', 0xcfd0cd);
  caja(4.98, 6.92, 2.7, 2.74, -0.02, 0.03, 'metal', 0xb2b4b2);
  caja(5.75, 6.1, 2.5, 2.55, 0, 0.03, 'metal', 0x77797a);
  aviso('frente', 6.15, 6.4, 2.86, 2.98, 0.02, '93-15', {fondo: 0x59635f, tinta: 0xe8e8e8});
  ventana('frente', 5.0, 5.95, 0.08, 2.42, 0.32, {vidrio: 0x46513f, marco: 0x8b8e8d, grosor: 0.06, saliente: 0.05});
  ventana('frente', 5.95, 6.9, 0.08, 2.42, 0.32, {vidrio: 0x46513f, marco: 0x8b8e8d, grosor: 0.06, saliente: 0.05});
  // notices on the left leaf
  pano('frente', 5.28, 5.55, 1.92, 2.13, 0.29, 'liso', 0xe9e9e6);
  pano('frente', 5.6, 5.87, 1.92, 2.13, 0.29, 'liso', 0xe9e9e6);
  // reflected yellow/black stripe band
  for (let i = 0; i < 4; i++) {
    const x = 5.12 + i * 0.44;
    cuad([x, 1.05, 0.3], [x + 0.2, 1.05, 0.3], [x + 0.32, 1.35, 0.3], [x + 0.12, 1.35, 0.3], 'liso', 0xb99a35);
  }
  // bars on the right leaf
  for (let i = 0; i <= 11; i++) {
    const y = 0.12 + i * 0.2;
    caja(5.98, 6.9, y, y + 0.03, 0.17, 0.2, 'metal', reja);
  }
  for (const x of [5.96, 6.41, 6.86])
    caja(x, x + 0.04, 0.08, 2.42, 0.2, 0.24, 'metal', reja);

  // ---- Address sign ----
  caja(5.48, 6.47, 3.4, 3.97, -0.05, 0, 'metal', 0xb5b5b0);
  aviso('frente', 5.51, 6.44, 3.7, 3.94, -0.06, 'AUTOPISTA NORTE', {fondo: 0xcfcdc6, tinta: 0x2b3050});
  aviso('frente', 5.51, 6.44, 3.43, 3.7, -0.06, 'Cra 45 # 93 - 15', {fondo: 0xcfcdc6, tinta: 0x2b3050});
  // small blue number plate
  aviso('frente', 6.98, 7.18, 2.12, 2.26, -0.01, '93-15', {fondo: 0x5b6f9a, tinta: 0xffffff});

  // ---- Vent and utility cabinet door ----
  caja(7.4, 8.28, 2.76, 2.94, -0.02, 0, 'metal', 0x4a4c4d);
  for (let i = 0; i < 3; i++)
    caja(7.4, 8.28, 2.78 + i * 0.06, 2.8 + i * 0.06, -0.04, -0.02, 'metal', 0xc4c5c2);
  caja(7.3, 8.32, 0.12, 1.98, -0.03, 0, 'metal', 0xc3c3bf);
  caja(7.35, 7.79, 0.17, 1.93, -0.05, -0.03, 'metal', 0xdedcd7);
  caja(7.82, 8.27, 0.17, 1.93, -0.05, -0.03, 'metal', 0xdedcd7);
  caja(7.74, 7.77, 0.95, 1.1, -0.08, -0.05, 'metal', 0x6b6d6e);
  pano('frente', 7.95, 8.18, 1.7, 1.84, -0.06, 'liso', 0x9fa6ad);

  // ---- Roller shutter on the right ----
  caja(8.75, 11.7, 0, 3.05, 0.2, F, 'metal', 0xaeb1b3);
  for (let i = 0; i < 20; i++) {
    const y = 0.08 + i * 0.13;
    caja(8.8, 11.65, y, y + 0.095, 0.165, 0.2, 'metal', 0xc3c6c8);
  }
  caja(8.75, 11.7, 2.7, 3.05, 0.1, 0.2, 'metal', 0xcdcecb);
  caja(8.75, 11.7, 0, 0.08, 0.14, 0.2, 'metal', 0x85888a);
  caja(8.75, 8.82, 0, 2.7, 0.12, 0.2, 'metal', gris);
  caja(11.63, 11.7, 0, 2.7, 0.12, 0.2, 'metal', gris);
  caja(10.1, 10.4, 1.25, 1.3, 0.13, 0.165, 'metal', 0x606365);

  // ---- Small spotlights under the parapet ----
  for (const x of [0.6, 4.15, 7.2, 11.4]) {
    caja(x, x + 0.05, 6.12, 6.17, -0.12, 0, 'metal', 0x55585a);
    caja(x - 0.04, x + 0.09, 6.05, 6.17, -0.22, -0.12, 'metal', 0x3c3f41);
  }

  // Grey base line
  for (const [a, b] of [[0, 0.3], [4.6, 4.95], [6.95, 8.75], [11.7, W]])
    caja(a, b, 0, 0.1, -0.02, 0, 'concreto', 0xb3b2ad);

  // ---- Roof ----
  techo(0.2, W - 0.2, F, B - 0.2, 6.22, 'concreto', 0x9c9b96);
  for (const z of [6, 11, 16]) {
    caja(3.2, 4.8, 6.2, 6.42, z, z + 2.2, 'metal', 0xb4b7b8);
    techo(3.28, 4.72, z + 0.08, z + 2.12, 6.43, 'vidrio', 0x7d8d96);
    caja(7.4, 9.0, 6.2, 6.42, z, z + 2.2, 'metal', 0xb4b7b8);
    techo(7.48, 8.92, z + 0.08, z + 2.12, 6.43, 'vidrio', 0x7d8d96);
  }

  // ---- Back facade (inferred) ----
  for (const [a, b] of [[0.8, 3.6], [4.6, 7.4], [8.4, 11.2]])
    ventana('fondo', a, b, 4.3, 5.6, B, {vidrio: vid, marco: 0x8d9294, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1});
  ventana('fondo', 0.8, 3.6, 1.2, 2.6, B, {vidrio: vid, marco: 0x8d9294, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1});
  ventana('fondo', 8.4, 11.2, 1.2, 2.6, B, {vidrio: vid, marco: 0x8d9294, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1});
  caja(5.5, 6.5, 0, 2.2, B, B + 0.05, 'metal', gris);
}
