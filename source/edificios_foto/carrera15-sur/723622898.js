export const medidas = { ancho: 12.9, fondo: 22.2, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e4e0, W2 = 0xd6d6d1, G = 0x9b9b96, GD = 0x7f807c, BR = 0xdcdcd7;
  const K = 0x1d1e20, V = 0x5d6b6e, VC = 0x8fa09b, M = 0xc9cbca, MD = 0x3a3c3e;
  const D = 12.6; // plane of the right-hand street facade

  // ---------- MASSING ----------
  // ground floor, set back under the upper floors
  caja(0, 12.2, 0, 3.3, 0.5, 9.2, 'liso', 0x55534f);
  caja(4.2, 12.2, 0, 3.3, 9.2, 16.6, 'liso', 0x55534f);
  caja(5.3, 12.2, 0, 3.3, 16.6, 21.8, 'liso', 0x55534f);
  // second floor, flush across the front
  caja(0, D, 3.3, 6, 0, 9.2, 'liso', W2);
  // floors 3 and 4: middle bay recessed
  caja(0, D, 6, 11, 0.35, 9.2, 'liso', W);
  caja(0, 4.2, 6, 11, 0, 0.35, 'liso', W);
  caja(8.6, D, 6, 11, 0, 0.35, 'liso', W);
  // rear wing
  caja(4.2, D, 3.3, 11, 9.2, 16.6, 'liso', W);
  caja(5.3, D, 3.3, 11, 16.6, 21.8, 'liso', W);
  // small wing beside the light well
  caja(0.8, 4.2, 0, 11, 12.35, 15.3, 'liso', W2);
  techo(0.8, 4.2, 12.35, 15.3, 11.02, 'concreto', 0x8f8e89);

  // ---------- ROOF ----------
  caja(0, 12.9, 11, 11.2, -0.25, 9.2, 'concreto', 0xd2d2cc);
  caja(4.2, 12.9, 11, 11.2, 9.2, 16.6, 'concreto', 0xd2d2cc);
  caja(5.3, 12.9, 11, 11.2, 16.6, 21.95, 'concreto', 0xd2d2cc);
  techo(0.3, 12.5, 0.2, 9.0, 11.22, 'concreto', 0x9a9892);
  techo(5.5, 12.5, 9.0, 21.6, 11.22, 'concreto', 0x9a9892);
  caja(5.2, 11.4, 11.2, 13.3, 5.6, 12.2, 'liso', 0xe0e0db);
  caja(5.1, 11.5, 13.3, 13.45, 5.5, 12.3, 'concreto', 0xc4c4be);
  caja(7.2, 11.0, 11.2, 12.3, 3.4, 5.6, 'liso', 0xd9d9d3);
  caja(7.1, 11.1, 12.3, 12.4, 3.3, 5.6, 'concreto', 0xc0c0ba);
  ventana('der', 8.2, 9.6, 11.9, 12.8, 11.4, {vidrio: V, marco: M, nx: 2});
  caja(7.5, 10.5, 11.2, 12.5, 15, 18, 'liso', 0xd4d4ce);
  // cell-phone antennas
  for (let g = 0; g < 2; g++) {
    const cz = 6.7 + g * 3.2, cx = 10;
    caja(cx - 0.05, cx + 0.05, 13.45, 16.0, cz - 0.05, cz + 0.05, 'metal', 0xb8bbbd);
    caja(cx - 1, cx + 1, 14.3, 14.37, cz - 0.04, cz + 0.04, 'metal', 0xb8bbbd);
    caja(cx - 1, cx + 1, 15.1, 15.17, cz - 0.04, cz + 0.04, 'metal', 0xb8bbbd);
    caja(cx - 0.04, cx + 0.04, 14.3, 14.37, cz - 1, cz + 1, 'metal', 0xb8bbbd);
    caja(cx - 0.04, cx + 0.04, 15.1, 15.17, cz - 1, cz + 1, 'metal', 0xb8bbbd);
    for (const s of [-1, -0.45, 0.45, 1]) {
      const h = Math.abs(s) === 1 ? 0 : 0.3;
      caja(cx + s - 0.12, cx + s + 0.12, 14 + h, 15.8 + h, cz - 0.09, cz + 0.09, 'liso', 0xeceeee);
      caja(cx - 0.09, cx + 0.09, 14 + h, 15.8 + h, cz + s - 0.12, cz + s + 0.12, 'liso', 0xeceeee);
    }
  }

  // ---------- MAIN FACADE, UPPER FLOORS ----------
  // slab ledges
  caja(0, 8.7, 8.45, 8.72, -0.12, 0.4, 'concreto', 0xb9b9b3);
  caja(8.7, D, 8.52, 8.62, -0.05, 0.1, 'concreto', 0xc4c4be);
  caja(0, 8.7, 5.85, 6.15, -0.2, 0.4, 'concreto', G);
  caja(8.7, D, 5.95, 6.08, -0.08, 0.1, 'concreto', 0xbdbdb7);
  caja(0, 12.9, 3.28, 3.5, -0.2, 0.55, 'concreto', GD);

  // white painted brick piers
  const brick = [[0, 0.75], [3.35, 4.2]];
  for (const [a, b] of brick) {
    caja(a, b, 6.15, 8.45, -0.04, 0.05, 'ladrillo', BR);
    caja(a, b, 8.72, 11, -0.04, 0.05, 'ladrillo', BR);
  }
  caja(8.6, 8.98, 6.15, 8.45, -0.04, 0.35, 'ladrillo', BR);
  caja(8.6, 8.98, 8.72, 11, -0.04, 0.35, 'ladrillo', BR);
  caja(4.2, 4.6, 3.5, 5.85, -0.05, 0.05, 'ladrillo', 0xb0b1ac);
  caja(8.6, 8.98, 3.5, 5.95, -0.05, 0.05, 'ladrillo', 0xb0b1ac);

  // left bay windows, floors 3 and 4
  for (const y of [6.95, 9.4]) {
    ventana('frente', 0.78, 2.1, y, y + 1.3, 0, {vidrio: V, marco: M});
    ventana('frente', 2.1, 2.7, y, y + 1.3, 0, {vidrio: 0x9aa8ab, marco: M});
    ventana('frente', 2.7, 3.33, y, y + 1.3, 0, {vidrio: V, marco: MD, grosor: 0.05});
    caja(0.7, 3.4, y - 0.09, y, -0.1, 0.05, 'concreto', 0xc5c5bf);
  }
  // open casement on the third floor
  cuad([3.33, 6.98, -0.05], [3.8, 6.98, -0.5], [3.8, 8.22, -0.5], [3.33, 8.22, -0.05], 'vidrio', 0x9db0b5);

  // middle bay windows, floors 3 and 4
  for (const y of [7.0, 9.45]) {
    ventana('frente', 5.5, 6.25, y, y + 1.15, 0.35, {vidrio: V, marco: MD, grosor: 0.05});
    ventana('frente', 6.25, 7.05, y, y + 1.15, 0.35, {vidrio: 0x74858a, marco: M, ny: 3});
    caja(5.4, 7.15, y - 0.09, y, 0.24, 0.4, 'concreto', 0xc0c0ba);
  }

  // second floor glazing, left bay
  ventana('frente', 0.4, 1.7, 3.75, 5.75, 0, {vidrio: VC, marco: M});
  ventana('frente', 1.7, 2.75, 3.75, 5.4, 0, {vidrio: V, marco: 0xe2e4e3, grosor: 0.09, nx: 2});
  ventana('frente', 1.7, 2.75, 5.4, 5.75, 0, {vidrio: 0x565d5d, marco: 0xe2e4e3, ny: 3});
  ventana('frente', 2.75, 4.15, 3.75, 5.75, 0, {vidrio: VC, marco: M});
  // second floor glazing, middle bay
  ventana('frente', 4.65, 6.45, 3.75, 5.75, 0, {vidrio: VC, marco: M});
  ventana('frente', 6.45, 7.45, 3.75, 5.4, 0, {vidrio: V, marco: 0xd8dad9, grosor: 0.09, nx: 2});
  ventana('frente', 6.45, 7.45, 5.4, 5.75, 0, {vidrio: 0x565d5d, marco: 0xd8dad9, ny: 3});
  ventana('frente', 7.45, 8.57, 3.75, 5.75, 0, {vidrio: VC, marco: M});
  // second floor, right bay: large panel covered with pale film
  ventana('frente', 9.05, 11.8, 3.7, 5.85, 0, {vidrio: 0xc6cfca, marco: 0xdededa, grosor: 0.06, saliente: 0.04});
  caja(11.85, D, 3.5, 11, -0.05, 0.1, 'liso', W);

  // ---------- MAIN FACADE, GROUND FLOOR ----------
  // left unit: black shopfront
  caja(0, 4.25, 2.72, 3.3, 0.02, 0.5, 'liso', K);
  caja(0, 0.14, 0, 2.75, 0.1, 0.5, 'liso', K);
  for (let i = 0; i < 13; i++) caja(0.14, 0.9, i * 0.21, i * 0.21 + 0.17, 0.36, 0.5, 'metal', 0x2a2b2d);
  caja(3.75, 4.25, 0, 2.75, 0.05, 0.5, 'liso', K);
  for (let i = 0; i < 13; i++) caja(3.8, 4.2, i * 0.21 + 0.03, i * 0.21 + 0.17, 0.02, 0.1, 'metal', 0x303133);
  caja(0.9, 3.75, 2.4, 2.72, 0.3, 0.5, 'metal', 0x4b4d50);
  ventana('frente', 0.95, 1.75, 0.03, 2.4, 0.5, {vidrio: 0x3b4245, marco: 0x55585a});
  ventana('frente', 1.75, 3.72, 1.05, 2.4, 0.5, {vidrio: 0x5a6163, marco: 0x55585a, nx: 2});
  caja(1.75, 3.72, 0, 1.05, 0.3, 0.5, 'liso', 0xe9e9e6);
  pano('frente', 1.9, 3.35, 0.15, 0.85, 0.29, 'liso', 0xc4282a);

  // middle unit: idime
  caja(4.25, 8.6, 2.78, 3.3, 0.02, 0.5, 'liso', 0x85868a);
  aviso('frente', 4.5, 5.5, 2.84, 3.24, 0.01, 'idime', {fondo: 0x85868a, tinta: 0xf2f2f2});
  aviso('frente', 5.7, 8.4, 2.9, 3.18, 0.01, 'Salud & Bienestar', {fondo: 0x85868a, tinta: 0xe2e2e2});
  caja(4.25, 5.1, 0, 2.78, 0.2, 0.5, 'liso', 0xd3d3d0);
  // graffiti strokes
  for (let i = 0; i < 6; i++) {
    const y = 0.5 + i * 0.32, s = i % 2 ? 0.22 : -0.18;
    cuad([4.36, y, 0.19], [4.98, y + s, 0.19], [4.98, y + s + 0.06, 0.19], [4.36, y + 0.06, 0.19], 'liso', i % 3 ? 0x3c3a44 : 0x8a3440);
  }
  caja(5.1, 8.55, 2.42, 2.78, 0.15, 0.5, 'liso', 0x23407f);
  caja(5.1, 5.24, 0, 2.42, 0.2, 0.5, 'liso', 0x23407f);
  caja(8.35, 8.55, 0, 2.42, 0.2, 0.5, 'liso', 0x23407f);
  ventana('frente', 5.24, 6.3, 0.03, 2.42, 0.5, {vidrio: 0x7e9098, marco: 0xb9bdbf});
  caja(6.3, 8.35, 0, 1.1, 0.35, 0.5, 'liso', 0xc9ccca);
  ventana('frente', 6.3, 8.35, 1.1, 2.42, 0.5, {vidrio: 0x8ea1a8, marco: 0xc9ccca, nx: 2, ny: 2});

  // right unit: El Corral
  caja(8.6, 8.95, 0, 3.3, 0.02, 0.5, 'ladrillo', 0xc4c4bf);
  caja(8.95, D, 2.62, 3.3, -0.08, 0.5, 'liso', 0x4a211b);
  caja(9.05, 9.85, 2.68, 3.24, -0.12, 0, 'liso', 0x8e2a1f);
  caja(9.2, 9.7, 3.0, 3.16, -0.15, -0.05, 'liso', 0xe6a93c);
  caja(9.15, 9.75, 2.92, 3.0, -0.15, -0.05, 'liso', 0x5b8a3a);
  caja(9.2, 9.7, 2.78, 2.92, -0.15, -0.05, 'liso', 0xd9832b);
  aviso('frente', 10, 12.4, 2.68, 3.24, -0.1, 'EL CORRAL', {fondo: 0x4a211b, tinta: 0xe5452c});
  caja(8.95, 9.05, 0, 2.62, 0.3, 0.5, 'metal', K);
  ventana('frente', 9.05, 10.15, 0.03, 2.62, 0.5, {vidrio: 0x2f3638, marco: K, nx: 2});
  caja(10.15, 10.3, 0, 2.62, 0.3, 0.5, 'metal', K);
  caja(10.3, 11.85, 0, 0.45, 0.2, 0.5, 'liso', 0xd8d3c6);
  ventana('frente', 10.3, 11.85, 0.45, 2.62, 0.5, {vidrio: 0x5f6a69, marco: K, nx: 2, ny: 2});
  // white tiled corner pier
  caja(11.85, D, 0, 2.62, 0, 0.8, 'ladrillo', 0xe6e4dd);

  // ---------- RIGHT STREET FACADE ----------
  // ledges at each floor
  caja(D - 0.05, 12.88, 8.45, 8.68, 0, 21.8, 'concreto', 0xcfcfc9);
  caja(D - 0.05, 12.88, 5.9, 6.13, 0, 21.8, 'concreto', 0xcfcfc9);
  caja(12.15, 12.9, 3.28, 3.5, 0.5, 21.8, 'concreto', 0xa9a9a3);
  // vertical piers
  for (const [a, b] of [[0, 0.6], [8.75, 9.25], [14.15, 14.65], [21.25, 21.8]]) {
    caja(D - 0.05, 12.82, 3.5, 11, a, b, 'liso', W);
  }
  caja(D - 0.03, 12.68, 6.13, 11, 14.65, 15.0, 'ladrillo', BR);
  // windows of floors 3 and 4
  for (const y of [6.75, 9.25]) {
    const h = y + 1.45;
    ventana('der', 0.9, 3.9, y, h, D, {vidrio: V, marco: MD, nx: 3});
    ventana('der', 4.6, 6.7, y, h, D, {vidrio: V, marco: MD, nx: 2});
    ventana('der', 7.35, 8.5, y + 0.35, h, D, {vidrio: 0x6a787b, marco: M, nx: 2});
    ventana('der', 9.6, 13.8, y, h, D, {vidrio: V, marco: MD, nx: 4});
    ventana('der', 15.1, 17.9, y, h, D, {vidrio: V, marco: MD, nx: 3});
    ventana('der', 18.7, 20.8, y, h, D, {vidrio: V, marco: MD, nx: 2});
    for (const [a, b] of [[0.8, 4.0], [4.5, 6.8], [9.5, 13.9], [15.05, 18.0], [18.6, 20.9]])
      caja(D - 0.03, 12.74, y - 0.09, y, a, b, 'concreto', 0xc3c3bd);
  }
  // second floor: larger glazing
  for (const [a, b, n] of [[0.8, 4.2, 3], [4.45, 8.6, 4], [9.45, 14.0, 4], [14.85, 18.1, 3], [18.4, 21.1, 2]])
    ventana('der', a, b, 3.75, 5.75, D, {vidrio: 0x6c7b7c, marco: 0x8b8e8e, nx: n});

  // ground floor along the side street
  caja(12.15, 12.7, 2.62, 3.28, 0.5, 6.2, 'liso', 0x4a211b);
  aviso('der', 0.9, 1.9, 2.7, 3.2, 12.72, 'EC', {fondo: 0x8e2a1f, tinta: 0xe6a93c});
  aviso('der', 2.1, 5.2, 2.7, 3.2, 12.72, 'EL CORRAL', {fondo: 0x4a211b, tinta: 0xe5452c});
  caja(12.15, 12.35, 0, 0.45, 0.8, 6.2, 'liso', 0xd8d3c6);
  ventana('der', 0.85, 3.3, 0.45, 2.62, 12.2, {vidrio: 0x5f6a69, marco: K, nx: 2, ny: 2});
  ventana('der', 3.5, 6.0, 0.45, 2.62, 12.2, {vidrio: 0x5f6a69, marco: K, nx: 2, ny: 2});
  for (const z of [6.1, 10.0, 13.9, 17.7, 21.3])
    caja(12.1, 12.55, 0, 3.3, z, z + 0.45, 'liso', 0xd6d4cd);
  for (const z of [6.55, 10.45, 14.35, 18.15]) {
    const e = z === 18.15 ? 21.25 : z + 3.4;
    ventana('der', z + 0.1, e, 0.1, 2.75, 12.2, {vidrio: 0x434b4c, marco: 0x2b2c2d, nx: 3});
    // brown terrace awnings
    cuad([12.2, 3.1, z], [12.2, 3.1, e], [12.88, 2.6, e], [12.88, 2.6, z], 'liso', 0x6b3b2e);
    cuad([12.88, 2.6, z], [12.88, 2.6, e], [12.88, 2.4, e], [12.88, 2.4, z], 'liso', 0x5a3026);
  }

  // ---------- BACK ----------
  for (const y of [3.9, 6.8, 9.3]) {
    ventana('fondo', 6.0, 8.2, y, y + 1.3, 21.8, {vidrio: V, marco: M, nx: 2});
    ventana('fondo', 9.6, 11.8, y, y + 1.3, 21.8, {vidrio: V, marco: M, nx: 2});
    // light well and rear left side
    ventana('izq', 9.9, 11.6, y, y + 1.2, 4.2, {vidrio: V, marco: M, nx: 2});
    ventana('izq', 17.8, 20.2, y, y + 1.2, 5.3, {vidrio: V, marco: M, nx: 2});
    ventana('fondo', 1.2, 3.4, y, y + 1.2, 9.2, {vidrio: V, marco: M, nx: 2});
  }
  caja(5.3, D, 5.95, 6.1, 21.75, 21.9, 'concreto', 0xc3c3bd);
  caja(5.3, D, 8.5, 8.65, 21.75, 21.9, 'concreto', 0xc3c3bd);
  caja(8.4, 9.4, 0, 2.2, 21.75, 21.88, 'metal', 0x4a4c4e);
}
