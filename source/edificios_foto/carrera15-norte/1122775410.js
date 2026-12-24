export const medidas = { ancho: 20.0, fondo: 28.9, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20, R = 0.2;
  const BLANCO = 0xe6e6e6, GRISCLARO = 0xc6c8c8, MEDIAN = 0xb9bab4, NEGRO = 0x1c1e1f;
  const GRIS = 0x7d8285, VERDE = 0x1f4038, ROJO = 0xc8492f, NARANJA = 0xe8792c;
  const PAPEL = 0xb8a174, PAPEL2 = 0xab9468, VID = 0x2f3b3d, ALU = 0xd5d8d8;

  // ---------- main volumes ----------
  caja(0, W, 0, 5.9, R, 22, 'concreto', MEDIAN);
  caja(0, W, 0, 3.2, 22, 28.4, 'concreto', MEDIAN);

  // ---------- front wall layer, leaving real recesses ----------
  const wall = (a, b, y0, y1, c) => caja(a, b, y0, y1, 0, R, 'liso', c === undefined ? BLANCO : c);
  wall(0, W, 2.6, 3.8);
  wall(0, W, 5.15, 6.4);
  const altas = [[0.3, 4.4], [4.8, 7.6], [8.0, 11.1], [11.5, 15.5], [16.0, 19.6]];
  let prev = 0;
  for (const v of altas) { wall(prev, v[0], 3.8, 5.15); prev = v[1]; }
  wall(prev, W, 3.8, 5.15);
  const bajos = [[0.25, 1.6], [1.75, 4.55], [4.95, 11.3], [11.75, 15.65], [15.95, 17.4], [17.65, 19.6]];
  prev = 0;
  for (const v of bajos) { wall(prev, v[0], 0, 2.6); prev = v[1]; }
  wall(prev, W, 0, 2.6);

  // coping, facade joint and dark downpipe on the left edge
  caja(0, W, 6.4, 6.46, -0.04, 0.26, 'metal', GRISCLARO);
  caja(0, 0.09, 0, 6.4, -0.07, 0, 'metal', 0x3a3d3f);
  caja(19.9, W, 0, 6.4, -0.05, 0, 'metal', 0xb5b8b9);
  // small vents high on the facade
  for (const x of [10.0, 13.1]) caja(x, x + 0.32, 5.85, 6.05, -0.04, 0, 'metal', 0x9a9c9b);
  // junction boxes between storeys
  for (const x of [5.05, 7.8]) caja(x, x + 0.17, 3.12, 3.35, -0.03, 0, 'liso', 0xcfd0ce);

  // ---------- upper windows ----------
  altas.forEach((v, i) => {
    const a = v[0], b = v[1], y0 = 3.8, y1 = 5.15;
    const s = i < 2 ? 0.38 : 0.45;
    ventana('frente', a, a + s, y0, y1, R, { vidrio: VID, marco: ALU, grosor: 0.05 });
    ventana('frente', a + s, b - s, y0, y1, R, { vidrio: VID, marco: i < 2 ? ALU : 0x44494a, grosor: 0.05, nx: i < 2 ? 2 : 1 });
    ventana('frente', b - s, b, y0, y1, R, { vidrio: VID, marco: ALU, grosor: 0.05 });
    caja(a - 0.05, b + 0.05, 3.74, 3.8, -0.05, 0.06, 'liso', i < 2 ? 0xd4d5d4 : 0x4a4d4e);
    if (i < 2) {
      baranda('frente', a, b, y0, 0.07, { alto: 1.33, color: 0xc9cbc8, cada: 0.17 });
      for (const y of [4.2, 4.72]) caja(a, b, y, y + 0.025, 0.06, 0.08, 'metal', 0xc9cbc8);
    }
  });
  // rental sign
  caja(2.0, 3.2, 4.08, 4.9, 0.02, R, 'liso', 0xf2f2f0);
  aviso('frente', 2.03, 3.17, 4.62, 4.88, 0.01, 'SE ARRIENDAN', { fondo: 0xf2f2f0, tinta: 0xc62a2a });
  aviso('frente', 2.03, 3.17, 4.37, 4.62, 0.01, 'OFICINAS', { fondo: 0xf2f2f0, tinta: 0xc62a2a });
  aviso('frente', 2.03, 3.17, 4.1, 4.37, 0.01, '317 516 9787', { fondo: 0xf2f2f0, tinta: 0x222222 });
  // yellow alarm stickers
  caja(0.75, 0.93, 4.88, 5.04, 0.03, R, 'liso', 0xd9c32a);
  caja(6.9, 7.08, 4.88, 5.04, 0.03, R, 'liso', 0xd9c32a);

  // ---------- left entrance door ----------
  ventana('frente', 0.25, 1.6, 0.04, 2.6, R, { vidrio: 0x56625f, marco: 0xb4b8b8, grosor: 0.07 });
  caja(0.55, 0.59, 0.04, 2.55, 0.12, R, 'metal', 0xb4b8b8);
  caja(1.38, 1.42, 0.9, 1.4, 0.07, R, 'metal', 0xd8dadb);
  caja(1.2, 1.4, 2.2, 2.4, 0.12, R, 'liso', 0xd9c32a);
  caja(0.25, 1.6, 0, 0.05, 0, R, 'concreto', 0x8c8984);

  // ---------- papered shopfronts ----------
  const papel = (a, b, cortes) => {
    const xs = [a].concat(cortes, [b]);
    for (let i = 0; i < xs.length - 1; i++) {
      caja(xs[i], xs[i + 1], 0.1, 2.5, 0.14, R, 'liso', i % 2 ? PAPEL2 : PAPEL);
      // folds of the paper
      const m = (xs[i] + xs[i + 1]) / 2;
      pano('frente', m - 0.012, m + 0.012, 0.12, 2.48, 0.13, 'liso', 0x9c8659);
      pano('frente', xs[i] + 0.04, xs[i + 1] - 0.04, 1.27, 1.29, 0.13, 'liso', 0xc6b184);
    }
    for (const c of cortes) caja(c - 0.025, c + 0.025, 0.1, 2.5, 0.1, R, 'metal', NEGRO);
    caja(a, b, 2.47, 2.6, 0.03, R, 'metal', NEGRO);
    caja(a, b, 0, 0.12, 0.03, R, 'metal', NEGRO);
    caja(a, a + 0.05, 0, 2.6, 0.05, R, 'metal', NEGRO);
    caja(b - 0.05, b, 0, 2.6, 0.05, R, 'metal', NEGRO);
  };
  papel(1.75, 4.55, [2.35]);
  papel(4.95, 11.3, [7.0, 8.15, 9.15]);
  caja(6.0, 7.0, 1.6, 2.28, 0.1, R, 'liso', 0xd9dad8);
  // lock and handles
  caja(7.97, 8.33, 1.12, 1.28, 0.05, R, 'metal', 0x55524b);
  caja(8.05, 8.11, 1.28, 2.1, 0.07, R, 'metal', 0x77736a);
  caja(8.0, 8.16, 2.1, 2.2, 0.05, R, 'metal', 0x3a3a38);
  caja(5.0, 5.24, 2.38, 2.56, -0.05, 0.1, 'liso', 0xd8b72a);
  caja(1.82, 1.98, 2.3, 2.46, 0.08, R, 'liso', 0xd9c32a);

  // ---------- Porvenir ground floor ----------
  // grey cladding
  caja(11.52, 11.75, 0, 2.6, -0.02, 0, 'liso', GRIS);
  caja(15.65, 15.95, 0, 2.6, -0.02, 0, 'liso', GRIS);
  caja(17.4, 17.65, 0, 2.6, -0.02, 0, 'liso', GRIS);
  caja(19.6, 19.88, 0, 1.7, -0.02, 0, 'liso', GRIS);
  // big window with plinth
  caja(11.75, 13.9, 0, 0.42, 0, R, 'liso', GRIS);
  ventana('frente', 11.75, 13.9, 0.42, 2.6, R, { vidrio: 0x46545a, marco: ALU, grosor: 0.06 });
  caja(11.85, 13.8, 1.15, 1.6, 0.13, R, 'liso', 0xaebbbb);
  caja(12.55, 13.2, 0.55, 1.1, 0.13, R, 'liso', 0xd9d6cf);
  // entrance: dark open leaf and glass leaf
  ventana('frente', 13.9, 14.85, 0.03, 2.6, R, { vidrio: 0x15191b, marco: 0x9da2a4, grosor: 0.06 });
  ventana('frente', 14.85, 15.65, 0.03, 2.6, R, { vidrio: 0x55646a, marco: ALU, grosor: 0.07 });
  caja(14.95, 15.55, 1.05, 1.5, 0.13, R, 'liso', 0xaebbbb);
  caja(14.93, 14.97, 0.8, 1.7, 0.06, R, 'metal', 0xe0e2e3);
  caja(15.02, 15.34, 1.72, 2.05, 0.12, R, 'liso', 0xf0f0ee);
  caja(13.9, 15.65, 0, 0.04, 0, R, 'concreto', 0x8c8984);
  // middle window
  caja(15.95, 17.4, 0, 0.42, 0, R, 'liso', GRIS);
  ventana('frente', 15.95, 17.4, 0.42, 2.6, R, { vidrio: 0x5c6a6c, marco: ALU, grosor: 0.07 });
  caja(16.05, 17.3, 0.5, 1.15, 0.13, R, 'liso', 0xb9c3c3);
  // right window
  caja(17.65, 19.6, 0, 0.2, 0, R, 'liso', GRIS);
  ventana('frente', 17.65, 19.6, 0.2, 2.6, R, { vidrio: 0x46565c, marco: ALU, grosor: 0.07, nx: 2 });
  caja(17.75, 19.5, 1.2, 1.7, 0.13, R, 'liso', 0xaebbbb);
  // address plates
  caja(18.5, 18.85, 2.7, 2.82, -0.03, 0, 'liso', 0x33383c);
  caja(19.64, 19.86, 2.25, 2.47, -0.03, 0, 'liso', 0x3c4a50);

  // ---------- Porvenir sign ----------
  const sz = -0.2, sy0 = 2.96, sy1 = 3.72, sa = 11.6, sb = 19.9;
  caja(sa, sb, sy0, sy1, sz, 0, 'liso', VERDE);
  pano('frente', sa, sb, sy0, sy0 + 0.17, sz - 0.01, 'liso', ROJO);
  pano('frente', sa, sb, sy1 - 0.03, sy1, sz - 0.01, 'metal', 0xc8cccb);
  aviso('frente', 13.95, 16.1, 3.17, 3.67, sz - 0.015, 'porvenir', { fondo: VERDE, tinta: 0xf4f4f0 });
  aviso('frente', 16.45, 18.1, 3.25, 3.5, sz - 0.015, 'Pensiones y Cesantías', { fondo: VERDE, tinta: 0xe6e8e4 });
  const sol = (cx) => {
    const y = sy0 + 0.02;
    const pt = (r, t, z) => [cx + r * Math.cos(t), y + r * Math.sin(t), z];
    const fan = (r, n, z, c) => {
      for (let i = 0; i < n; i++) {
        const t = Math.PI / n;
        cuad([cx, y, z], pt(r, i * t, z), pt(r, (i + 0.5) * t, z), pt(r, (i + 1) * t, z), 'liso', c);
      }
    };
    fan(0.72, 10, sz - 0.02, 0xf1eee4);
    const n = 11;
    for (let i = 0; i < n; i++) {
      const t = Math.PI * (i + 0.5) / n, d = 0.13;
      cuad(pt(0.3, t, sz - 0.03), pt(0.42, t - d, sz - 0.03), pt(0.64, t, sz - 0.03), pt(0.42, t + d, sz - 0.03), 'liso', NARANJA);
    }
    fan(0.4, 8, sz - 0.04, 0xdf6428);
  };
  sol(12.36);
  sol(19.14);

  // ---------- roof ----------
  techo(0.2, W - 0.2, R, 21.8, 5.92, 'concreto', 0x8b8d8b);
  caja(0, 0.2, 5.9, 6.25, R, 22, 'concreto', 0xc9cac6);
  caja(W - 0.2, W, 5.9, 6.25, R, 22, 'concreto', 0xc9cac6);
  caja(0.2, W - 0.2, 5.9, 6.25, 21.8, 22, 'concreto', 0xc9cac6);
  // low skylights and roof equipment
  for (const x of [4.2, 13.4]) {
    caja(x, x + 2.4, 5.9, 6.15, 9, 13, 'concreto', 0xa9aaa6);
    techo(x + 0.12, x + 2.28, 9.12, 12.88, 6.17, 'vidrio', 0x7d9298);
    for (let k = 1; k < 4; k++) caja(x, x + 2.4, 6.15, 6.2, 9 + k - 0.03, 9 + k + 0.03, 'metal', 0xb8bcbc);
  }
  caja(9.2, 10.4, 5.9, 6.55, 16, 17.1, 'metal', 0xa3a7a7);
  caja(17.2, 18.1, 5.9, 6.5, 17.5, 18.4, 'metal', 0xb0b3b2);
  // rear single-storey roof
  techo(0.15, W - 0.15, 22, 28.25, 3.22, 'concreto', 0x858783);
  caja(0, 0.15, 3.2, 3.5, 22, 28.4, 'concreto', 0xb9bab4);
  caja(W - 0.15, W, 3.2, 3.5, 22, 28.4, 'concreto', 0xb9bab4);
  caja(0.15, W - 0.15, 3.2, 3.5, 28.25, 28.4, 'concreto', 0xb9bab4);

  // ---------- back ----------
  pano('fondo', 0, W, 3.5, 6.25, 22.02, 'liso', 0xd6d6d1);
  pano('fondo', 0, W, 0, 3.5, 28.42, 'liso', 0xd0d0cb);
  rejilla(0.6, 19.4, 3.95, 5.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22.02, { vidrio: VID, marco: ALU, nx: 3 });
  }, { margenX: 0.5, margenY: 0 });
  rejilla(0.6, 15.6, 1.1, 2.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 28.42, { vidrio: VID, marco: ALU, nx: 2 });
  }, { margenX: 0.7, margenY: 0 });
  caja(16.8, 17.8, 0, 2.2, 28.4, 28.47, 'metal', 0x5b6062);
}
