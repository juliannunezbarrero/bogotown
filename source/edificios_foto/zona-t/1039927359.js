export const medidas = { ancho: 10, fondo: 32.1, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x7d2229, BLANCO = 0xdcd9d3, GRIS = 0xa9abaa, MARCO = 0xc9cbca;
  const OSC = 0x1d2124, VID = 0x3b464b, MURO = 0xa7a49c, D = 32.1;

  // ---------- massing ----------
  caja(0, 10, 0, 5.7, 1.0, D, 'concreto', MURO);
  caja(0, 10, 2.65, 5.75, 0, 1.0, 'liso', ROJO);
  caja(0, 0.65, 0, 2.65, 0, 1.0, 'liso', ROJO);
  caja(9.65, 10, 0, 2.65, 0, 1.0, 'liso', ROJO);
  // shopfront backing on both sides of the recessed entrance
  caja(0.65, 3.4, 0, 2.65, 0.2, 1.0, 'liso', 0x4a4d4e);
  caja(5.5, 9.65, 0, 2.65, 0.2, 1.0, 'liso', 0x4a4d4e);

  // large white panel, slightly proud of the red wall
  caja(0.65, 9.62, 2.68, 4.75, -0.08, 0, 'liso', BLANCO);
  caja(0.65, 9.65, 2.56, 2.68, -0.05, 0.2, 'metal', GRIS);

  // ---------- projecting eave with deep white fascia ----------
  caja(0, 10, 5.9, 6.45, -1.2, 0.3, 'concreto', 0xd0cec8);
  caja(0, 10, 5.7, 5.9, 0, 0.3, 'concreto', 0xd0cec8);
  inclinado(0, 10, 5.88, -1.2, 5.7, 0, 'liso', 0xe2dfd9);
  cuad([0, 5.68, 0], [10, 5.68, 0], [10, 5.86, -1.2], [0, 5.86, -1.2], 'liso', 0xe2dfd9);
  for (const x of [0.01, 9.99])
    cuad([x, 5.7, 0], [x, 5.9, 0], [x, 5.9, -1.2], [x, 5.88, -1.2], 'liso', 0xd0cec8);
  caja(0, 10, 6.45, 6.51, -1.25, 0.35, 'concreto', 0x8b8a86);
  // floodlights below the eave
  for (const x of [0.95, 3.1, 6.3, 8.6]) {
    caja(x - 0.13, x + 0.13, 5.6, 5.7, -0.3, 0, 'metal', 0x25272a);
    caja(x - 0.1, x + 0.1, 5.57, 5.6, -0.27, -0.05, 'liso', 0xe8e8df);
  }

  // ---------- D1 sign ----------
  caja(4.0, 5.5, 4.05, 5.65, -0.28, 0, 'metal', 0xb9bbbb);
  pano('frente', 4.03, 5.47, 4.08, 5.62, -0.29, 'liso', 0xf0eeea);
  pano('frente', 4.12, 5.38, 4.34, 5.54, -0.3, 'liso', 0xc92a2b);
  aviso('frente', 4.35, 5.2, 5.3, 5.52, -0.31, 'Tiendas', {fondo: 0xc92a2b, tinta: 0xffffff});
  aviso('frente', 4.2, 5.3, 4.1, 4.32, -0.31, 'de todos!', {fondo: 0xf0eeea, tinta: 0x1c3f8f});
  const rot = 0.38, cr = Math.cos(rot), sr = Math.sin(rot);
  const P = (u, v) => [4.58 + u * cr - v * sr, 4.82 + u * sr + v * cr, -0.315];
  // tilted white "D"
  cuad(P(-0.26, -0.38), P(-0.1, -0.38), P(-0.1, 0.38), P(-0.26, 0.38), 'liso', 0xffffff);
  const nD = 10;
  for (let i = 0; i < nD; i++) {
    const a = -Math.PI / 2 + Math.PI * i / nD, b = -Math.PI / 2 + Math.PI * (i + 1) / nD;
    cuad(P(-0.1 + 0.4 * Math.cos(a), 0.38 * Math.sin(a)),
         P(-0.1 + 0.4 * Math.cos(b), 0.38 * Math.sin(b)),
         P(-0.1 + 0.22 * Math.cos(b), 0.21 * Math.sin(b)),
         P(-0.1 + 0.22 * Math.cos(a), 0.21 * Math.sin(a)), 'liso', 0xffffff);
  }
  const disco = (cx, cy, r, z, color) => {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const q = k => [cx + r * Math.cos(2 * Math.PI * k / n), cy + r * Math.sin(2 * Math.PI * k / n), z];
      cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', color);
    }
  };
  disco(5.0, 5.03, 0.22, -0.325, 0xf2b61f);
  cuad([4.98, 4.89, -0.335], [5.05, 4.87, -0.335], [5.08, 5.17, -0.335], [5.01, 5.17, -0.335], 'liso', 0x1c3f8f);
  cuad([4.91, 5.08, -0.335], [4.94, 5.04, -0.335], [5.03, 5.12, -0.335], [5.01, 5.17, -0.335], 'liso', 0x1c3f8f);

  // ---------- shopfront: security grille helper ----------
  const reja = (a0, a1, y0, y1, n) => {
    const w = (a1 - a0) / n;
    for (let i = 0; i <= n; i++) {
      const x = a0 + i * w;
      caja(x - 0.012, x + 0.012, y0, y1, 0.09, 0.12, 'metal', 0xc3c6c5);
    }
    for (const y of [y0 + 0.02, y1 - 0.05])
      caja(a0, a1, y, y + 0.03, 0.085, 0.2, 'metal', 0xc3c6c5);
    for (let i = 0; i < n; i++) {
      const s = i % 2 ? 0.28 : 0;
      for (const y of [0.55, 1.15, 1.75])
        if (y + s < y1 - 0.1)
          pano('frente', a0 + i * w, a0 + (i + 1) * w, y + s, y + s + 0.025, 0.088, 'metal', 0xc3c6c5);
    }
  };

  // left display window
  caja(0.65, 3.4, 0, 0.1, 0.05, 0.2, 'concreto', 0x85847f);
  ventana('frente', 0.65, 3.4, 0.1, 2.56, 0.2, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  reja(0.74, 3.32, 0.12, 2.5, 17);
  // posters
  caja(0.88, 1.72, 1.3, 2.4, 0.05, 0.1, 'liso', 0xb9c0c4);
  pano('frente', 0.94, 1.66, 1.36, 2.34, 0.04, 'liso', 0x3f6690);
  pano('frente', 1.04, 1.5, 1.62, 1.98, 0.03, 'liso', 0xd6b98a);
  pano('frente', 1.0, 1.6, 2.1, 2.26, 0.03, 'liso', 0xe4e7e8);
  caja(2.15, 2.97, 1.3, 2.42, 0.05, 0.1, 'liso', 0xe9e9e6);
  pano('frente', 2.22, 2.9, 2.12, 2.36, 0.04, 'liso', 0x596169);
  const cols = [0xe8813a, 0x55a86a, 0x4a8fc4];
  rejilla(2.22, 2.9, 1.45, 2.08, 3, 3, (a0, a1, y0, y1, i) => {
    pano('frente', a0 + 0.02, a1 - 0.02, y0 + 0.015, y1 - 0.015, 0.04, 'liso', cols[i % 3]);
  });
  pano('frente', 2.2, 2.92, 1.32, 1.41, 0.04, 'liso', 0xc6363a);

  // ---------- recessed entrance ----------
  pano('frente', 3.4, 5.5, 0, 2.65, 0.98, 'liso', OSC);
  caja(3.4, 5.5, 0, 0.04, 0.0, 1.0, 'concreto', 0x9a9994);
  caja(3.4, 3.46, 0, 2.6, 0.05, 1.0, 'metal', MARCO);
  caja(5.42, 5.5, 0, 2.6, 0.05, 1.0, 'metal', MARCO);
  caja(3.4, 5.5, 2.45, 2.65, 0.05, 1.0, 'metal', MARCO);
  // fixed sidelight and white sliding leaf
  caja(3.46, 3.88, 0.04, 2.45, 0.4, 0.46, 'metal', 0x6d7475);
  ventana('frente', 3.46, 3.88, 0.04, 2.45, 0.4, {vidrio: VID, marco: MARCO, grosor: 0.05});
  caja(3.88, 4.58, 0.04, 2.45, 0.32, 0.4, 'metal', 0xe3e4e2);
  ventana('frente', 3.88, 4.58, 0.04, 2.45, 0.32, {vidrio: 0x566365, marco: 0xe3e4e2, grosor: 0.1});
  disco(4.23, 1.6, 0.21, 0.27, 0x7fa63a);
  aviso('frente', 4.06, 4.4, 1.55, 1.66, 0.26, 'ENTRADA', {fondo: 0x7fa63a, tinta: 0xf5e94a});
  pano('frente', 4.02, 4.44, 1.05, 1.3, 0.27, 'liso', 0xc23b48);
  pano('frente', 4.02, 4.44, 0.5, 0.95, 0.27, 'liso', 0xb9c2bd);
  // dark open doorway
  ventana('frente', 4.58, 5.42, 0.04, 2.45, 0.96, {vidrio: 0x14181a, marco: 0x8d9192, grosor: 0.05});

  // ---------- right-hand grilles ----------
  caja(5.5, 8.5, 0, 0.1, 0.05, 0.2, 'concreto', 0x85847f);
  ventana('frente', 5.5, 6.15, 0.1, 2.56, 0.2, {vidrio: VID, marco: MARCO});
  reja(5.57, 6.1, 0.12, 2.5, 4);
  ventana('frente', 6.15, 7.35, 0.1, 2.56, 0.2, {vidrio: 0x2b3336, marco: MARCO});
  reja(6.25, 7.25, 0.12, 2.46, 8);
  // heavy white frame of the sliding gate
  caja(6.15, 6.24, 0.1, 2.52, 0.03, 0.2, 'metal', 0xe6e7e5);
  caja(7.26, 7.35, 0.1, 2.52, 0.03, 0.2, 'metal', 0xe6e7e5);
  caja(6.24, 7.26, 2.43, 2.52, 0.03, 0.2, 'metal', 0xe6e7e5);
  caja(6.24, 7.26, 0.1, 0.18, 0.03, 0.2, 'metal', 0xe6e7e5);
  ventana('frente', 7.35, 8.5, 0.1, 2.56, 0.2, {vidrio: VID, marco: MARCO, nx: 2});
  reja(7.43, 8.42, 0.12, 2.5, 7);

  // separate glass door at the right
  caja(8.5, 8.62, 0, 2.6, 0.02, 0.2, 'metal', GRIS);
  caja(8.62, 9.65, 0, 0.08, 0.05, 0.2, 'concreto', 0x85847f);
  ventana('frente', 8.62, 9.65, 0.08, 2.35, 0.2, {vidrio: 0x3a4a54, marco: 0x8f9596, grosor: 0.08});
  ventana('frente', 8.62, 9.65, 2.35, 2.56, 0.2, {vidrio: 0x2f383d, marco: MARCO, grosor: 0.04});
  for (const y of [1.0, 1.25, 1.5, 1.75])
    pano('frente', 8.72, 9.55, y, y + 0.07, 0.17, 'liso', 0x8d9da5);
  caja(8.7, 8.74, 0.9, 1.35, 0.08, 0.2, 'metal', 0xd2d4d3);

  // ---------- small facade details ----------
  pano('frente', 4.35, 4.65, 2.57, 2.67, -0.09, 'liso', 0x24513c);
  pano('frente', 9.0, 9.28, 2.57, 2.67, -0.09, 'liso', 0x243f70);
  disco(3.4, 2.88, 0.11, -0.09, 0x54352f);
  disco(3.4, 2.88, 0.06, -0.1, 0xc9b9a4);
  disco(9.83, 2.35, 0.09, -0.02, 0xc4c8cb);
  pano('frente', 0.3, 0.5, 1.83, 2.13, -0.02, 'liso', 0xe4e2df);
  pano('frente', 0.3, 0.5, 1.12, 1.42, -0.02, 'liso', 0xe4e2df);
  pano('frente', 0.44, 0.56, 2.5, 2.61, -0.02, 'liso', 0xe4e2df);
  for (const x of [0.78, 9.46])
    caja(x, x + 0.1, 4.48, 4.7, -0.2, -0.08, 'metal', 0xbfc1bf);

  // ---------- roof: low gable hidden behind the front fascia ----------
  const T = 0x85898a, yE = 5.72, yR = 6.38, z0 = 0.3;
  cuad([0, yE, z0], [0, yE, D], [5, yR, D], [5, yR, z0], 'metal', T);
  cuad([10, yE, D], [10, yE, z0], [5, yR, z0], [5, yR, D], 'metal', T);
  for (const z of [z0 + 0.01, D - 0.01])
    cuad([0, 5.68, z], [5, 5.68, z], [10, 5.68, z], [5, yR, z], 'concreto', MURO);
  caja(4.85, 5.15, yR - 0.05, yR + 0.04, z0, D, 'metal', 0x6f7475);
  // sheet joints and translucent skylights
  for (let z = 2; z < D - 1; z += 2.5) {
    cuad([0, yE + 0.015, z], [0, yE + 0.015, z + 0.06], [5, yR + 0.015, z + 0.06], [5, yR + 0.015, z], 'metal', 0x6d7273);
    cuad([10, yE + 0.015, z + 0.06], [10, yE + 0.015, z], [5, yR + 0.015, z], [5, yR + 0.015, z + 0.06], 'metal', 0x6d7273);
  }
  const yt = x => yE + (yR - yE) * (x < 5 ? x : 10 - x) / 5 + 0.025;
  for (const z of [7.6, 15.1, 22.6]) for (const x of [1.8, 6.8])
    cuad([x, yt(x), z], [x, yt(x), z + 1.8], [x + 1.4, yt(x + 1.4), z + 1.8], [x + 1.4, yt(x + 1.4), z], 'liso', 0xc3cbc8);
  // low coping on the party walls
  caja(0, 0.15, 5.7, 5.95, z0, D, 'concreto', 0x98958e);
  caja(9.85, 10, 5.7, 5.95, z0, D, 'concreto', 0x98958e);

  // security posts and wires at the left end of the roof
  for (const x of [0.3, 1.0, 1.7])
    caja(x, x + 0.04, 6.5, x < 0.5 ? 7.2 : 6.95, 0.1, 0.14, 'metal', 0x5b5d5d);
  for (const y of [6.65, 6.78, 6.9])
    caja(0.3, 1.74, y, y + 0.012, 0.11, 0.125, 'metal', 0x8a8d8d);
  cuad([0.32, 7.0, 0.09], [0.36, 7.0, 0.09], [0.84, 6.5, 0.09], [0.78, 6.5, 0.09], 'metal', 0x5b5d5d);

  // ---------- inferred back facade ----------
  caja(0, 10, 0, 0.4, D - 0.02, D, 'concreto', 0x7d7b76);
  pano('fondo', 1.2, 3.6, 0, 2.6, D - 0.005, 'metal', 0x73797b);
  for (const a of [4.8, 7.2])
    ventana('fondo', a, a + 1.5, 3.4, 4.4, D - 0.07, {vidrio: VID, marco: GRIS, nx: 2});
  for (const a of [4.8, 7.2])
    pano('fondo', a + 0.07, a + 1.43, 3.47, 4.33, D - 0.005, 'vidrio', VID);
}
