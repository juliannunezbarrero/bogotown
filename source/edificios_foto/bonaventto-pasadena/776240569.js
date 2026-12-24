export const medidas = { ancho: 9.1, fondo: 15.6, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e2da, W2 = 0xd3d1c8, SUCIO = 0xaaa89c, TEJA = 0xa9684f, TEJA2 = 0x8c503d;
  const MARRON = 0x5b2f28, NEGRO = 0x24252a, VID = 0x59605e, OSC = 0x2c2a2a;
  const X = 9.0, XB = 3.9, ZF = 4, ZL = 5, ZB = 12.5;
  const ry = z => 5.9 + 0.2 * (z - ZF);

  // ---------- lot floor ----------
  caja(0, X, 0, 0.05, 0.02, 5.2, 'liso', 0x6f8a45);
  techo(0.2, 3.7, 1.6, 9, 0.07, 'ladrillo', 0x8d6a5b);
  caja(0, X, 0, 0.05, ZB - 0.1, 15.58, 'concreto', 0x9a968c);

  // ---------- main volumes ----------
  caja(XB, X, 0, 5.9, ZL, ZB, 'liso', W);
  caja(0, XB, 2.9, 5.9, ZL, ZB, 'liso', W);
  caja(0, XB, 0, 2.9, 9, ZB, 'liso', W);

  // carport interior
  caja(0, 0.15, 0, 2.9, 2.5, 9, 'liso', W2);
  pano('frente', 0.15, XB, 0.05, 2.9, 8.97, 'liso', OSC);
  pano('izq', ZL, 9, 0.05, 2.9, XB - 0.02, 'liso', 0x55524e);
  caja(2.5, 3.4, 0.05, 2.15, 8.88, 8.99, 'liso', 0x4a3026);

  // ---------- large framed bay, two storeys ----------
  caja(XB, 4.25, 0, 5.9, ZF, ZL, 'liso', W);
  caja(8.6, X, 0, 5.9, ZF, ZL, 'liso', W);
  caja(4.25, 8.6, 5.3, 5.9, ZF, ZL, 'liso', W);
  caja(4.25, 8.6, 0, 0.35, ZF, ZL, 'liso', W2);
  caja(4.25, 8.6, 0.35, 5.3, 4.5, ZL, 'liso', MARRON);
  ventana('frente', 4.25, 8.6, 0.35, 3.1, 4.5, {vidrio: VID, marco: 0x40241f, nx: 4, ny: 1, grosor: 0.08});
  ventana('frente', 4.25, 8.6, 3.75, 5.3, 4.5, {vidrio: VID, marco: 0x40241f, nx: 4, ny: 1, grosor: 0.08});
  caja(4.25, 8.6, 3.1, 3.75, 4.38, 4.52, 'liso', MARRON);
  caja(4.25, 8.6, 3.4, 3.44, 4.36, 4.4, 'liso', 0x40241f);
  pano('frente', 7.95, 8.12, 4.45, 4.75, 4.42, 'liso', 0xe9ac1c);

  // ---------- upper left wall ----------
  caja(0.02, XB, 5.88, 6.09, ZL, 5.15, 'liso', W);
  ventana('frente', 0.25, 1.15, 4.3, 5.3, ZL, {vidrio: 0x6d757a, marco: 0xc9c9c4, nx: 2, ny: 4, grosor: 0.05});
  aviso('frente', 2.2, 2.85, 4.75, 5.15, ZL - 0.03, 'VIGILADO', {fondo: 0xe9ac1c, tinta: 0x2a2010});
  caja(1.75, 1.8, 3.6, 5.9, ZL - 0.04, ZL + 0.02, 'liso', W2);

  // ---------- tiled surfaces with ribs ----------
  const tejas = (x0, x1, y0, z0, y1, z1) => {
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', TEJA2);
    const n = Math.round((x1 - x0) / 0.25), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, m = a + d * 0.45, b = a + d * 0.9;
      const c = i % 3 === 0 ? 0xb3745a : (i % 3 === 1 ? TEJA : 0x9d5f49);
      cuad([a, y0 + 0.01, z0], [m, y0 + 0.07, z0], [m, y1 + 0.07, z1], [a, y1 + 0.01, z1], 'liso', c);
      cuad([m, y0 + 0.07, z0], [b, y0 + 0.01, z0], [b, y1 + 0.01, z1], [m, y1 + 0.07, z1], 'liso', c);
    }
  };

  // carport canopy
  caja(0, XB, 2.8, 3.05, 2.5, ZL, 'liso', W);
  tejas(0, XB, 3.06, 2.4, 3.7, ZL);
  cuad([0.01, 3.05, 2.5], [0.01, 3.05, ZL], [0.01, 3.7, ZL], [0.01, 3.38, 3.7], 'liso', W);
  cuad([XB - 0.01, 3.05, 2.5], [XB - 0.01, 3.05, ZL], [XB - 0.01, 3.7, ZL], [XB - 0.01, 3.38, 3.7], 'liso', W);
  caja(3.65, XB, 0, 2.8, 2.5, ZF + 0.02, 'liso', W);
  aviso('frente', 1.8, 2.15, 2.86, 3.0, 2.48, '47-05', {fondo: 0x3a3a38, tinta: 0xf0f0e8});

  // main roof: one slope rising towards the back
  tejas(0, XB, ry(4.8), 4.8, ry(ZB), ZB);
  tejas(XB, X - 0.12, ry(3.85), 3.85, ry(ZB), ZB);
  caja(XB, X, 5.78, 5.88, 3.88, 4.02, 'liso', W2);
  caja(0, XB, 5.95, 6.05, 4.85, 5.02, 'liso', W2);
  // gables
  cuad([X, 5.9, ZF], [X, 5.9, ZB], [X, ry(ZB), ZB], [X, ry(8.25), 8.25], 'liso', W);
  cuad([0, 5.9, ZL], [0, 5.9, ZB], [0, ry(ZB), ZB], [0, ry(ZL), ZL], 'liso', W);
  cuad([XB, 5.88, ZF], [XB, 5.88, ZL + 0.1], [XB, ry(ZL + 0.1), ZL + 0.1], [XB, ry(ZF), ZF], 'liso', W);
  // sloped coping along the right gable
  cuad([X - 0.13, ry(ZF) + 0.08, ZF], [X + 0.03, ry(ZF) + 0.08, ZF], [X + 0.03, ry(ZB) + 0.08, ZB], [X - 0.13, ry(ZB) + 0.08, ZB], 'liso', W2);
  cuad([X + 0.03, ry(ZF) - 0.06, ZF], [X + 0.03, ry(ZB) - 0.06, ZB], [X + 0.03, ry(ZB) + 0.08, ZB], [X + 0.03, ry(ZF) + 0.08, ZF], 'liso', W2);
  // top of back wall
  caja(0.02, X - 0.02, 5.88, 7.6, ZB - 0.15, ZB, 'liso', W);
  caja(0, X, 7.55, 7.68, ZB - 0.2, ZB + 0.06, 'liso', TEJA2);

  // ---------- right side facade ----------
  ventana('der', 6.3, 7.3, 4.1, 5.45, X, {vidrio: 0x4d5659, marco: 0x4a3a34, nx: 2, ny: 1});
  ventana('der', 9.0, 10.1, 4.1, 5.45, X, {vidrio: 0x4d5659, marco: 0x4a3a34, nx: 2, ny: 1});
  ventana('der', 8.0, 9.2, 1.4, 2.75, X, {vidrio: 0x5c6a55, marco: 0x3a2a26, nx: 2, ny: 1});
  ventana('der', 9.2, 10.4, 1.4, 2.75, X, {vidrio: 0x3a3032, marco: 0x4a2622, nx: 1, ny: 1});
  pano('der', ZF, 10.8, 0, 0.35, X + 0.01, 'concreto', SUCIO);
  pano('der', 10.8, ZB, 0, 0.9, X + 0.015, 'ladrillo', 0x9c7355);
  // rain stains
  [[4.5, 1.6], [5.4, 1.0], [7.6, 1.3], [10.7, 1.5], [11.8, 1.1]].forEach(s =>
    pano('der', s[0], s[0] + 0.12, 0.35, 0.35 + s[1], X + 0.008, 'liso', 0xcfcdc3));

  // ---------- back facade and patio ----------
  ventana('fondo', 0.8, 2.6, 3.8, 5.2, ZB, {vidrio: VID, marco: 0x4a3a34, nx: 3});
  ventana('fondo', 3.7, 5.3, 3.8, 5.2, ZB, {vidrio: VID, marco: 0x4a3a34, nx: 2});
  ventana('fondo', 6.4, 8.2, 3.8, 5.2, ZB, {vidrio: VID, marco: 0x4a3a34, nx: 3});
  ventana('fondo', 0.8, 3.6, 0.1, 2.4, ZB, {vidrio: VID, marco: 0x4a3a34, nx: 4});
  ventana('fondo', 5.6, 7.8, 1.0, 2.4, ZB, {vidrio: VID, marco: 0x4a3a34, nx: 3});
  caja(X - 0.15, X, 0, 2.7, ZB, 15.55, 'liso', W);
  caja(0, 0.15, 0, 2.7, ZB, 15.55, 'liso', W);
  caja(0.15, X - 0.15, 0, 2.7, 15.4, 15.55, 'liso', W);
  caja(X - 0.18, X + 0.03, 2.7, 2.77, ZB, 15.57, 'liso', TEJA);
  caja(0, X - 0.18, 2.7, 2.77, 15.37, 15.57, 'liso', TEJA);
  pano('der', ZB, 14.0, 0, 0.9, X + 0.015, 'ladrillo', 0x9c7355);
  pano('der', 14.2, 15.3, 0.05, 2.3, X + 0.02, 'liso', 0x8a5a34);

  // ---------- front boundary wall and railings ----------
  caja(0, 0.35, 0, 2.5, 0, 0.2, 'liso', W);
  caja(0.35, 3.7, 0, 0.65, 0, 0.2, 'liso', W);
  caja(3.7, X, 0, 2.5, 0, 0.2, 'liso', W);
  caja(X - 0.2, X, 0, 2.5, 0.2, 1.4, 'liso', W);
  caja(X - 0.2, X, 0, 0.7, 1.4, ZF, 'liso', W);
  caja(0, 0.38, 2.5, 2.57, -0.05, 0.25, 'liso', TEJA);
  caja(3.67, X + 0.04, 2.5, 2.57, -0.05, 0.25, 'liso', TEJA);
  caja(X - 0.25, X + 0.04, 2.5, 2.57, 0.25, 1.43, 'liso', TEJA);
  baranda('frente', 0.35, 3.7, 0.65, 0.1, {alto: 1.85, color: NEGRO, cada: 0.14});
  baranda('der', 1.4, ZF, 0.7, X - 0.1, {alto: 1.8, color: NEGRO, cada: 0.13});
  caja(0.35, 3.7, 1.5, 1.54, 0.08, 0.12, 'metal', NEGRO);
  caja(X - 0.12, X - 0.08, 1.55, 1.59, 1.4, ZF, 'metal', NEGRO);
  // damp plinth
  pano('frente', 0, X, 0, 0.3, -0.01, 'concreto', SUCIO);
  pano('der', 0, ZF, 0, 0.3, X + 0.01, 'concreto', SUCIO);

  // electric fence
  const poste = (x, z, y0) => {
    caja(x - 0.025, x + 0.025, y0, 4.35, z - 0.025, z + 0.025, 'metal', NEGRO);
    for (let i = 0; i < 6; i++)
      caja(x - 0.07, x + 0.07, 2.8 + i * 0.27, 2.86 + i * 0.27, z - 0.05, z + 0.05, 'liso', 0x17181b);
  };
  poste(0.18, 0.1, 2.5);
  poste(3.95, 0.1, 2.5);
  poste(8.85, 0.1, 2.5);
  poste(8.85, 3.95, 2.6);
  for (let i = 0; i < 6; i++) {
    const y = 2.82 + i * 0.27;
    caja(0.18, 8.85, y, y + 0.012, 0.094, 0.106, 'metal', 0x6a6c70);
    caja(8.844, 8.856, y, y + 0.012, 0.1, 3.95, 'metal', 0x6a6c70);
  }

  // ---------- roof elements ----------
  // chimney with satellite dish
  caja(8.3, 8.8, 5.8, 7.6, 4.7, 5.25, 'liso', W);
  caja(8.27, 8.83, 7.54, 7.62, 4.67, 5.28, 'liso', W2);
  caja(8.52, 8.57, 7.6, 7.88, 4.95, 5.0, 'metal', 0x55504c);
  const plato = [];
  for (let i = 0; i < 8; i++) {
    const t = i * Math.PI / 4;
    plato.push([8.545 + 0.36 * Math.cos(t), 7.87 - 0.13 * Math.cos(t) + 0.13 * Math.sin(t), 4.975 + 0.33 * Math.sin(t)]);
  }
  cuad(plato[0], plato[1], plato[2], plato[3], 'liso', 0x6e4a42);
  cuad(plato[0], plato[3], plato[4], plato[7], 'liso', 0x6e4a42);
  cuad(plato[4], plato[5], plato[6], plato[7], 'liso', 0x6e4a42);

  // black water tank on a brick base
  caja(6.35, 7.25, 6.4, 7.1, 7.6, 8.5, 'ladrillo', 0x9a6a55);
  caja(6.1, 7.5, 7.1, 7.24, 7.4, 8.7, 'concreto', 0xa58a78);
  const N = 12, cx = 6.8, cz = 8.05;
  const pt = (i, r, y) => [cx + r * Math.cos(i * 2 * Math.PI / N), y, cz + r * Math.sin(i * 2 * Math.PI / N)];
  for (let i = 0; i < N; i++) {
    cuad(pt(i, 0.4, 7.24), pt(i + 1, 0.4, 7.24), pt(i + 1, 0.5, 8.0), pt(i, 0.5, 8.0), 'liso', 0x1d1f22);
    cuad(pt(i, 0.54, 8.0), pt(i + 1, 0.54, 8.0), pt(i + 1, 0.54, 8.08), pt(i, 0.54, 8.08), 'liso', 0x2b2d31);
    cuad(pt(i, 0.54, 8.08), pt(i + 1, 0.54, 8.08), pt(i + 1, 0.1, 8.17), pt(i, 0.1, 8.17), 'liso', 0x25272a);
  }

  // white rectangular tank on the left
  caja(1.6, 2.7, 6.2, 6.85, 6.7, 7.6, 'concreto', 0xb5b1a8);
  caja(1.4, 2.9, 6.85, 7.65, 6.5, 7.8, 'liso', 0xd9d8d2);
  caja(1.36, 2.94, 7.62, 7.7, 6.46, 7.84, 'liso', 0xc4c2ba);
  // small vent pipe
  caja(0.4, 0.5, 6.0, 6.95, 5.9, 6.0, 'liso', 0xb9b6ae);
}
