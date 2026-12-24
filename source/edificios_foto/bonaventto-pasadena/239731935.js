export const medidas = { ancho: 12.5, fondo: 20.4, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e2d8, W2 = 0xd5d0c4, TEJA = 0xa9583c, TEJA2 = 0xbd6c4b, TEJA3 = 0x8a4630;
  const MAD = 0x74382a, MAD2 = 0x8b4735, MARCO = 0x4a3228, VID = 0x3b4a55, ZOC = 0x8d8175;
  const ZR = 0.25, ZL = 2.4, ZB = 13, H = 5.38;
  const ridgeZ = 6.8, ridgeY = 7.6, S = 0.3357;
  const ry = z => ridgeY - Math.abs(z - ridgeZ) * S;

  // main two-storey volumes
  caja(5.6, 12.48, 0, H, ZR, ZB, 'liso', W);
  caja(0.02, 5.6, 0, H, ZL, ZB, 'liso', W);
  // single-storey rear volumes
  caja(3.6, 12.48, 0, 3, ZB, 16.6, 'liso', W2);
  caja(0.02, 3.6, 0, 3, ZB, 20.1, 'liso', W2);
  techo(3.6, 12.48, ZB, 16.6, 3.02, 'concreto', 0x9a9489);
  techo(0.02, 3.6, ZB, 20.1, 3.02, 'concreto', 0x9a9489);
  caja(3.6, 12.48, 3, 3.3, 16.45, 16.6, 'liso', W2);
  caja(0.02, 3.6, 3, 3.3, 19.95, 20.1, 'liso', W2);
  caja(12.33, 12.48, 3, 3.3, ZB, 16.45, 'liso', W2);
  caja(0.02, 0.17, 3, 3.3, ZB, 19.95, 'liso', W2);
  caja(3.45, 3.6, 3, 3.3, 16.6, 19.95, 'liso', W2);

  // walls between the boxes and the sloped roof
  pano('frente', 0.02, 5.6, H, ry(ZL), ZL, 'liso', W);
  pano('fondo', 0.02, 12.48, H, ry(ZB), ZB, 'liso', W);
  cuad([12.48, H, ZR], [12.48, H, ZB], [12.48, ry(ZB), ZB], [12.48, ridgeY, ridgeZ], 'liso', W);
  cuad([0.02, H, ZL], [0.02, H, ridgeZ], [0.02, ridgeY, ridgeZ], [0.02, ry(ZL), ZL], 'liso', W);
  cuad([0.02, H, ridgeZ], [0.02, H, ZB], [0.02, ry(ZB), ZB], [0.02, ridgeY, ridgeZ], 'liso', W);
  cuad([5.6, H, ZR], [5.6, H, ZL], [5.6, ry(ZL), ZL], [5.6, ry(ZR), ZR], 'liso', W);

  // clay tile roof
  const falda = (x0, x1, za, zb) => {
    const ya = ry(za), yb = ry(zb);
    cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'liso', MARCO);
    cuad([x0, ya + 0.1, za], [x1, ya + 0.1, za], [x1, yb + 0.1, zb], [x0, yb + 0.1, zb], 'liso', TEJA);
    cuad([x0, ya, za], [x1, ya, za], [x1, ya + 0.1, za], [x0, ya + 0.1, za], 'liso', TEJA3);
    cuad([x0, ya, za], [x0, yb, zb], [x0, yb + 0.1, zb], [x0, ya + 0.1, za], 'liso', TEJA3);
    cuad([x1, ya, za], [x1, yb, zb], [x1, yb + 0.1, zb], [x1, ya + 0.1, za], 'liso', TEJA3);
    const n = Math.round((x1 - x0) / 0.3), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, m = a + d * 0.3, b = a + d * 0.6;
      cuad([a, ya + 0.1, za], [m, ya + 0.16, za], [m, yb + 0.16, zb], [a, yb + 0.1, zb], 'liso', TEJA2);
      cuad([m, ya + 0.16, za], [b, ya + 0.1, za], [b, yb + 0.1, zb], [m, yb + 0.16, zb], 'liso', i % 3 ? TEJA : TEJA3);
    }
  };
  falda(5.5, 12.5, -0.4, ridgeZ);
  falda(0, 5.5, 1.85, ridgeZ);
  falda(0, 12.5, 13.45, ridgeZ);
  caja(0, 12.5, ridgeY, ridgeY + 0.22, ridgeZ - 0.13, ridgeZ + 0.13, 'liso', TEJA3);

  // chimney
  caja(8.9, 9.7, 6.5, 8.35, 8.3, 9.0, 'ladrillo', 0x9b563f);
  caja(8.8, 9.8, 8.35, 8.5, 8.2, 9.1, 'concreto', 0xa39a8c);

  // tiled canopy between floors
  const alero = (x0, x1, z) => {
    const zf = z - 0.85, y0 = 2.72, y1 = 3.15;
    caja(x0, x1, 2.6, 2.72, zf, z, 'liso', MARCO);
    cuad([x0, y0, zf], [x1, y0, zf], [x1, y1, z], [x0, y1, z], 'liso', TEJA);
    cuad([x0, y0, zf], [x0, y0, z], [x0, y1, z], [x0, y0, zf], 'liso', W);
    cuad([x1, y0, zf], [x1, y0, z], [x1, y1, z], [x1, y0, zf], 'liso', W);
    const n = Math.round((x1 - x0) / 0.3), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, m = a + d * 0.3, b = a + d * 0.6;
      cuad([a, y0, zf], [m, y0 + 0.07, zf], [m, y1 + 0.07, z], [a, y1, z], 'liso', TEJA2);
      cuad([m, y0 + 0.07, zf], [b, y0, zf], [b, y1, z], [m, y1 + 0.07, z], 'liso', TEJA3);
    }
  };
  alero(5.6, 12.48, ZR);
  alero(0.02, 5.6, ZL);

  // timber doors made of vertical boards
  const porton = (a0, a1, y1, z, hojas) => {
    caja(a0, a1, 0, y1, z - 0.05, z, 'liso', MAD);
    const n = Math.round((a1 - a0) / 0.2), d = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      caja(a0 + i * d + 0.02, a0 + (i + 1) * d - 0.02, 0.06, y1 - 0.06, z - 0.09, z - 0.05, 'liso', i % 2 ? MAD2 : 0x824030);
    for (let k = 0; k <= hojas; k++) {
      const c = Math.min(a1 - 0.05, Math.max(a0 + 0.05, a0 + (a1 - a0) * k / hojas));
      caja(c - 0.05, c + 0.05, 0, y1, z - 0.13, z - 0.05, 'liso', MARCO);
    }
    caja(a0, a1, y1 - 0.1, y1, z - 0.13, z - 0.05, 'liso', MARCO);
  };
  porton(6.0, 10.4, 2.4, ZR, 4);
  porton(10.95, 12.05, 2.3, ZR, 1);
  porton(0.4, 3.4, 2.4, ZL, 3);
  ventana('frente', 3.85, 5.2, 0.95, 2.2, ZL, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  // stone base
  caja(10.4, 10.95, 0, 0.4, ZR - 0.05, ZR, 'concreto', ZOC);
  caja(3.4, 5.6, 0, 0.4, ZL - 0.05, ZL, 'concreto', ZOC);

  // upper floor windows
  const alta = (a0, a1, z, nx) => {
    ventana('frente', a0, a1, 3.6, 4.85, z, {vidrio: VID, marco: MARCO, grosor: 0.08, nx: nx, ny: 1});
    caja(a0 - 0.1, a1 + 0.1, 3.48, 3.58, z - 0.14, z, 'liso', W2);
    caja(a0 - 0.1, a1 + 0.1, 4.88, 5.02, z - 0.1, z, 'liso', MAD);
  };
  alta(6.1, 8.3, ZR, 3);
  alta(9.7, 11.9, ZR, 3);
  alta(0.6, 2.3, ZL, 2);
  alta(3.2, 4.9, ZL, 2);

  // sides: mostly blank party walls with small windows
  ventana('der', 3.0, 4.0, 3.7, 4.8, 12.48, {vidrio: VID, marco: MARCO, saliente: 0.02, nx: 2});
  ventana('der', 8.6, 9.6, 3.7, 4.8, 12.48, {vidrio: VID, marco: MARCO, saliente: 0.02, nx: 2});

  // back
  rejilla(0.6, 11.9, 3.7, 4.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.5, margenY: 0});
  ventana('fondo', 4.6, 7.4, 0.1, 2.3, 16.6, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('fondo', 8.8, 11.2, 0.9, 2.3, 16.6, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 1.0, 2.6, 1.0, 2.2, 20.1, {vidrio: VID, marco: MARCO, nx: 2});
}
