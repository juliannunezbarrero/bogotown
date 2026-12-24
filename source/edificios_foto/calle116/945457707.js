export const medidas = { ancho: 9.0, fondo: 15.7, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9, ZF = 5, ZB = 15.2, ZR = 10.1;
  const BLANCO = 0xe6e6e3, GRIS = 0x8b8c8b, NEGRO = 0x1d1e21, TEJA = 0x9a6248, TEJA2 = 0x7a4a38;
  const LAMINA = 0xc3c5c4, LAMINA2 = 0x9fa2a2;

  // ---- main two-storey volume, set back behind the covered forecourt
  caja(0, W, 0, 7.2, ZF, ZB, 'liso', BLANCO);
  caja(0, W, 0, 0.35, ZF - 0.04, ZF, 'concreto', GRIS);

  // ---- clay tile gable roof
  const eF = 4.6, eB = 15.6, yE = 7.1, yR = 8.5;
  inclinado(0, W, yE, eF, yR, ZR, 'liso', TEJA);
  inclinado(0, W, yE, eB, yR, ZR, 'liso', TEJA);
  const n = 36, dx = W / n;
  for (let i = 0; i < n; i++) {
    const a = i * dx + dx * 0.55, b = (i + 1) * dx;
    inclinado(a, b, yE + 0.03, eF, yR + 0.03, ZR, 'liso', i % 3 === 0 ? 0x86523d : TEJA2);
    inclinado(a, b, yE + 0.03, eB, yR + 0.03, ZR, 'liso', i % 3 === 0 ? 0x86523d : TEJA2);
  }
  caja(0, W, yR - 0.06, yR + 0.08, ZR - 0.12, ZR + 0.12, 'liso', 0x8a5641);
  for (const x of [0, W]) {
    cuad([x, 7.1, ZF], [x, 7.1, ZB], [x, yR, ZR], [x, 7.2, ZF], 'liso', BLANCO);
    cuad([x, 7.1, ZB], [x, 7.2, ZB], [x, yR, ZR], [x, 7.1, ZR], 'liso', BLANCO);
  }
  // eaves and gutters
  caja(0, W, 6.98, 7.1, eF, ZF, 'liso', 0xd2d0ca);
  caja(0, W, 6.98, 7.1, ZB, eB, 'liso', 0xd2d0ca);
  caja(0, W, 7.0, 7.12, eF - 0.06, eF, 'metal', 0x6d5a50);

  // ---- upper floor windows with white security grilles
  const reja = (a0, a1, y0, y1, k) => {
    ventana('frente', a0, a1, y0, y1, ZF, {vidrio: 0x3c464c, marco: 0xd8d8d5, nx: k, ny: 1});
    const m = Math.round((a1 - a0) / 0.17);
    for (let i = 0; i <= m; i++) {
      const x = a0 + (a1 - a0) * i / m;
      caja(x - 0.012, x + 0.012, y0, y1, ZF - 0.1, ZF - 0.07, 'metal', 0xcfcfcc);
    }
    for (const y of [y0, (y0 + y1) / 2, y1 - 0.03])
      caja(a0 - 0.02, a1 + 0.02, y, y + 0.03, ZF - 0.1, ZF, 'metal', 0xcfcfcc);
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.1, y0, ZF - 0.12, ZF, 'concreto', 0xc4c4c0);
  };
  reja(1.0, 3.0, 5.85, 6.88, 4);
  reja(5.0, 5.95, 5.85, 6.88, 2);

  // ---- clinic front on the ground floor, under the canopy
  ventana('frente', 0.5, 3.3, 0.9, 2.7, ZF, {vidrio: 0x33424a, marco: 0xdededb, nx: 3});
  pano('frente', 3.6, 4.5, 0.4, 2.9, ZF - 0.03, 'liso', 0xc03a50);
  pano('frente', 4.5, 5.1, 0.4, 2.9, ZF - 0.03, 'liso', 0x4d9c9a);
  ventana('frente', 5.4, 7.2, 0.1, 2.6, ZF, {vidrio: 0x2f3b42, marco: 0xe0e0de, nx: 2});
  ventana('frente', 7.5, 8.6, 0.9, 2.6, ZF, {vidrio: 0x33424a, marco: 0xdededb, nx: 2});
  pano('frente', 0.4, 8.6, 2.95, 3.4, ZF - 0.03, 'liso', 0xb5283c);

  // ---- forecourt: red paving and side walls
  caja(0, W, 0, 0.08, 0, ZF, 'ladrillo', 0x96564a);
  caja(0, 0.15, 0, 3.1, 0.2, ZF, 'liso', 0xd5d5d1);
  caja(W - 0.18, W, 0, 3.4, 0.2, ZF, 'concreto', 0x858686);

  // ---- corrugated canopy
  const c0 = 0.16, cy0 = 5.02, cy1 = 5.6;
  inclinado(0, W, cy0, c0, cy1, ZF, 'metal', LAMINA);
  const m = 45, dc = W / m;
  for (let i = 0; i < m; i++)
    inclinado(i * dc + dc * 0.6, (i + 1) * dc, cy0 + 0.025, c0, cy1 + 0.025, ZF, 'metal', LAMINA2);
  for (const x of [0.02, 3.0, 6.0, W - 0.12]) {
    cuad([x, cy0 - 0.16, c0], [x, cy1 - 0.16, ZF], [x, cy1, ZF], [x, cy0, c0], 'metal', 0x55585a);
    cuad([x + 0.1, cy0 - 0.16, c0], [x + 0.1, cy1 - 0.16, ZF], [x + 0.1, cy1, ZF], [x + 0.1, cy0, c0], 'metal', 0x55585a);
  }
  caja(0, W, 4.84, 5.02, 0.08, 0.22, 'metal', 0x6a6d6f);
  caja(0, W, 3.42, 3.56, 0.08, 0.22, 'metal', 0x3a3c3f);

  // ---- posts
  for (const x of [0, 4.5, 7.2, W - 0.12])
    caja(x, x + 0.12, 0, 4.9, 0.08, 0.2, 'metal', NEGRO);

  // ---- black street fence with gates
  baranda('frente', 0.02, W - 0.02, 0.08, 0.12, {alto: 2.75, color: NEGRO, cada: 0.14});
  for (const y of [0.12, 1.0, 1.9, 2.78])
    caja(0, W, y, y + 0.06, 0.09, 0.15, 'metal', NEGRO);
  for (const x of [1.5, 3.0, 5.7])
    caja(x, x + 0.07, 0, 2.84, 0.08, 0.16, 'metal', NEGRO);
  caja(4.62, 5.7, 0.12, 1.0, 0.1, 0.14, 'metal', 0x26282b);
  caja(4.72, 4.84, 1.15, 1.35, 0.05, 0.12, 'metal', 0x8d8f91);
  // small notice on the right-hand gate
  caja(8.0, 8.45, 1.95, 2.3, 0.07, 0.12, 'liso', 0xe8e8e4);

  // ---- long sign
  const s0 = 3.56, s1 = 5.04, p = -0.01;
  caja(0.1, 8.35, s0, s1, 0, 0.1, 'liso', 0xd9dde2);
  pano('frente', 0.1, 1.25, s0, s1, p, 'liso', 0xdfe4ea);
  // simplified dog and cat outline logo
  const trazo = (x0, y0, x1, y1, g, col) => {
    const dX = x1 - x0, dY = y1 - y0, l = Math.sqrt(dX * dX + dY * dY);
    const nx = -dY / l * g, ny = dX / l * g;
    cuad([x0 - nx, y0 - ny, -0.02], [x1 - nx, y1 - ny, -0.02], [x1 + nx, y1 + ny, -0.02], [x0 + nx, y0 + ny, -0.02], 'liso', col);
  };
  const perro = [[0.25, 3.7], [0.3, 4.3], [0.22, 4.55], [0.42, 4.82], [0.62, 4.72], [0.86, 4.5], [0.82, 4.36], [0.6, 4.32], [0.66, 3.7]];
  for (let i = 0; i < perro.length - 1; i++)
    trazo(perro[i][0], perro[i][1], perro[i + 1][0], perro[i + 1][1], 0.022, 0x4a5f86);
  const gato = [[0.76, 3.7], [0.8, 4.05], [0.84, 4.24], [0.93, 4.14], [1.03, 4.14], [1.12, 4.24], [1.12, 3.98], [1.08, 3.7]];
  for (let i = 0; i < gato.length - 1; i++)
    trazo(gato[i][0], gato[i][1], gato[i + 1][0], gato[i + 1][1], 0.02, 0xc23a4c);

  aviso('frente', 1.25, 5.75, 4.45, s1, p, 'CLÍNICA VETERINARIA', {fondo: 0xd5dce6, tinta: 0xc02a3e});
  aviso('frente', 1.25, 5.75, s0, 4.45, p, 'DOG LAND', {fondo: 0x1f5fae, tinta: 0xffffff});
  pano('frente', 5.75, 7.0, s0, s1, p, 'liso', 0xd3dfec);
  caja(6.32, 6.44, 4.52, 4.94, -0.03, 0, 'liso', 0xc92e42);
  caja(6.17, 6.59, 4.67, 4.79, -0.03, 0, 'liso', 0xc92e42);
  aviso('frente', 5.8, 6.95, 4.08, 4.42, p - 0.01, 'Medicina', {fondo: 0xd3dfec, tinta: 0x2b5b9c});
  aviso('frente', 5.8, 6.95, 3.72, 4.06, p - 0.01, 'Prepagada', {fondo: 0xd3dfec, tinta: 0xc02a3e});
  aviso('frente', 7.0, 8.35, 4.08, s1, p, '24', {fondo: 0xc8283f, tinta: 0xffffff});
  aviso('frente', 7.0, 8.35, s0, 4.08, p, 'HORAS', {fondo: 0xc8283f, tinta: 0xffffff});

  // ---- rear facade (inferred)
  rejilla(0.6, 8.4, 4.4, 6.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.2, y1 - 0.2, ZB, {vidrio: 0x3c464c, marco: 0xd8d8d5, nx: 2});
  }, {margenX: 0.5, margenY: 0});
  ventana('fondo', 0.9, 3.4, 1.0, 2.5, ZB, {vidrio: 0x3c464c, marco: 0xd8d8d5, nx: 3});
  ventana('fondo', 5.2, 6.2, 0.05, 2.3, ZB, {vidrio: 0x39434a, marco: 0xc8c8c4});
  caja(0, W, 3.35, 3.47, ZB, ZB + 0.05, 'concreto', 0xc4c4c0);
}
