export const medidas = { ancho: 5.6, fondo: 19.7, alto: 4.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8a5a45, BRICK2 = 0x7b4f3e, ORANGE = 0xb8734f;
  const CONC = 0x8f8a80, COPING = 0x9c8a7a, ROOF = 0xd9dcdc, EDGE = 0xeceeec;
  const GLASS = 0x4a5a63, FRAME = 0x55504a;
  const W = 4.8, D = 19.7, HW = 2.7, HB = 3.3, RISE = 1.1, T = 0.14, ZS = 3.0;

  // Weathered brick boundary wall along the street
  caja(0, W, 0, 0.5, 0, 0.27, 'concreto', CONC);
  caja(0, W, 0.5, HW, 0.02, 0.25, 'ladrillo', BRICK);
  caja(0, W, HW, HW + 0.08, -0.04, 0.3, 'concreto', COPING);
  for (const x of [0, 2.25, 4.5]) {
    caja(x, x + 0.3, 0, HW, -0.05, 0.02, 'ladrillo', BRICK2);
  }

  // Walled forecourt
  caja(0, W, 0, 0.06, 0.25, ZS, 'concreto', 0x77766a);
  caja(0, 0.2, 0, HW, 0.25, ZS, 'ladrillo', BRICK);
  caja(W - 0.2, W, 0, HW, 0.25, ZS, 'ladrillo', BRICK);
  caja(0, 0.22, HW, HW + 0.08, 0.3, ZS, 'concreto', COPING);
  caja(W - 0.22, W, HW, HW + 0.08, 0.3, ZS, 'concreto', COPING);

  // Orange brick shed behind the wall
  caja(0, W, 0, HB, ZS, D - 0.1, 'ladrillo', ORANGE);

  // Curved gables and light vaulted roof
  const N = 16, zf = ZS - 0.3, zb = D;
  const h = (i) => HB + RISE * Math.sin(Math.PI * i / N);
  for (let i = 0; i < N; i++) {
    const x0 = W * i / N, x1 = W * (i + 1) / N;
    const y0 = h(i), y1 = h(i + 1);
    for (const z of [ZS, D - 0.1]) {
      cuad([x0, HB, z], [x1, HB, z], [x1, y1, z], [x0, y0, z], 'ladrillo', ORANGE);
    }
    cuad([x0, y0 + T, zf], [x1, y1 + T, zf], [x1, y1 + T, zb], [x0, y0 + T, zb], 'metal', ROOF);
    cuad([x0, y0, zf], [x1, y1, zf], [x1, y1, ZS], [x0, y0, ZS], 'liso', 0xb9bab6);
    for (const z of [zf, zb]) {
      cuad([x0, y0, z], [x1, y1, z], [x1, y1 + T, z], [x0, y0 + T, z], 'liso', EDGE);
    }
    cuad([x0, y0, D - 0.1], [x1, y1, D - 0.1], [x1, y1, zb], [x0, y0, zb], 'liso', 0xb9bab6);
  }
  // Eaves edges
  pano('izq', zf, zb, HB, HB + T, 0, 'liso', EDGE);
  pano('der', zf, zb, HB, HB + T, W, 'liso', EDGE);

  // Shed front: clerestory above the wall, door and windows in the court
  rejilla(0.35, W - 0.35, 2.78, 3.25, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZS, {vidrio: GLASS, marco: FRAME, grosor: 0.05, nx: 2});
  }, {margenX: 0.08, margenY: 0});
  ventana('frente', 0.5, 1.9, 0.95, 2.25, ZS, {vidrio: GLASS, marco: FRAME, nx: 2});
  ventana('frente', 3.35, 4.4, 0.95, 2.25, ZS, {vidrio: GLASS, marco: FRAME, nx: 2});
  caja(2.15, 3.1, 0.06, 2.25, ZS - 0.05, ZS, 'metal', 0x5b5f60);

  // Oblique strip on the right, following the lot outline
  const R = [[5.38, 5.82], [4.89, 17.0], [5.48, 18.7], [5.58, 19.68]];
  const HL = 2.6;
  cuad([W, 0, 5.82], [5.38, 0, 5.82], [5.38, HL, 5.82], [W, HL + 0.15, 5.82], 'ladrillo', BRICK);
  for (let i = 0; i < R.length - 1; i++) {
    const a = R[i], b = R[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], HL, b[1]], [a[0], HL, a[1]], 'ladrillo', BRICK);
    cuad([W, HL + 0.15, a[1]], [a[0], HL, a[1]], [b[0], HL, b[1]], [W, HL + 0.15, b[1]], 'metal', 0xb4b5b0);
  }
  cuad([W, 0, 19.68], [5.58, 0, 19.68], [5.58, HL, 19.68], [W, HL + 0.15, 19.68], 'ladrillo', BRICK);

  // Party wall: concrete plinth and brick piers
  pano('izq', ZS, D - 0.1, 0, 0.5, 0, 'concreto', CONC);

  // Back facade
  caja(0, W, 0, 0.4, D - 0.1, D - 0.04, 'concreto', CONC);
  ventana('fondo', 0.6, 1.9, 1.2, 2.4, D - 0.1, {vidrio: GLASS, marco: FRAME, nx: 2});
  ventana('fondo', 2.9, 4.2, 1.2, 2.4, D - 0.1, {vidrio: GLASS, marco: FRAME, nx: 2});
}
