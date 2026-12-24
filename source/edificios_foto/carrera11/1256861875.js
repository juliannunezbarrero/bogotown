export const medidas = { ancho: 17.1, fondo: 22.0, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1d23, BLANCO = 0xe6e6e2, BEIGE = 0xa98a68, MARRON = 0x4a3026;
  const ORO = 0x8a6a34, TEJA = 0xa56a4e, TEJA2 = 0x84503b, AZUL = 0x2f62c4;
  const VID = 0x8b9a9c, VIDP = 0x56685a, GRIS = 0x8d8b86, ZOCALO = 0xb9b4a8;

  // ---------- MASSING ----------
  // single-storey body behind the terrace pavilion
  caja(0, 7.5, 0, 4.1, 3, 20.5, 'liso', BEIGE);
  caja(7.5, 12.9, 0, 4.1, 10, 20.5, 'liso', BLANCO);
  // corner shop and rear side shop
  caja(7.5, 16.4, 0, 4.35, 0.6, 10, 'liso', NEGRO);
  caja(9, 16, 0, 4.05, 10, 19, 'liso', NEGRO);
  techo(7.6, 16.3, 0.7, 9.9, 4.37, 'concreto', GRIS);
  techo(9.1, 15.9, 10.1, 18.9, 4.07, 'concreto', GRIS);
  techo(0.1, 7.4, 3.1, 20.4, 4.12, 'concreto', GRIS);
  // beige wall linking the terrace and the shop
  caja(6.9, 7.5, 0, 4.1, 0.6, 3, 'liso', BEIGE);
  caja(1.5, 7.5, 3.95, 4.2, 2.9, 3.1, 'liso', 0x8c6d4e);

  // white wall with lattice window, far left
  caja(0, 1.5, 3.0, 4.6, 2.9, 3.2, 'liso', BLANCO);
  ventana('frente', 0.15, 1.35, 3.4, 4.35, 2.9, {vidrio: 0x4b5254, marco: BLANCO, nx: 5, ny: 4, grosor: 0.05});

  // ---------- GABLED TILE ROOFS (ridge along z) ----------
  function tejado(x0, x1, z0, z1, ye, yc, al, muro){
    const xm = (x0 + x1) / 2, m = (yc - ye) / (xm - x0);
    const xa = x0 - al, xb = x1 + al, ya = ye - al * m;
    const za = z0 - al, zb = z1 + al;
    cuad([x0, ye, z0], [x1, ye, z0], [xm, yc, z0], [xm, yc, z0], 'liso', muro);
    cuad([x0, ye, z1], [x1, ye, z1], [xm, yc, z1], [xm, yc, z1], 'liso', muro);
    cuad([xa, ya + 0.06, za], [xa, ya + 0.06, zb], [xm, yc + 0.06, zb], [xm, yc + 0.06, za], 'liso', TEJA);
    cuad([xb, ya + 0.06, za], [xb, ya + 0.06, zb], [xm, yc + 0.06, zb], [xm, yc + 0.06, za], 'liso', TEJA);
    // tile channels
    const n = Math.round((zb - za) / 0.36), dz = (zb - za) / n;
    for (let i = 0; i < n; i++) {
      const a = za + i * dz + 0.03, b = a + dz * 0.35;
      cuad([xa, ya + 0.085, a], [xa, ya + 0.085, b], [xm, yc + 0.085, b], [xm, yc + 0.085, a], 'liso', TEJA2);
      cuad([xb, ya + 0.085, a], [xb, ya + 0.085, b], [xm, yc + 0.085, b], [xm, yc + 0.085, a], 'liso', TEJA2);
    }
    caja(xm - 0.12, xm + 0.12, yc - 0.05, yc + 0.16, za, zb, 'liso', TEJA2);
    // verge edges
    for (const z of [za, zb]) {
      cuad([xa, ya - 0.1, z], [xm, yc - 0.1, z], [xm, yc + 0.09, z], [xa, ya + 0.09, z], 'liso', 0xd8d2c6);
      cuad([xb, ya - 0.1, z], [xm, yc - 0.1, z], [xm, yc + 0.09, z], [xb, ya + 0.09, z], 'liso', 0xd8d2c6);
    }
    // eave cornices
    caja(xa, x0 + 0.02, ya - 0.1, ya + 0.05, za, zb, 'liso', BLANCO);
    caja(x1 - 0.02, xb, ya - 0.1, ya + 0.05, za, zb, 'liso', BLANCO);
  }

  // white two-storey house set back behind the shops
  caja(5, 11.8, 0, 6.6, 4.5, 15, 'liso', BLANCO);
  tejado(5, 11.8, 4.5, 15, 6.6, 8.45, 0.35, BLANCO);
  // chimney
  caja(10.9, 11.6, 6.4, 9.0, 6.3, 7.1, 'liso', BLANCO);
  caja(10.8, 11.7, 9.0, 9.2, 6.2, 7.2, 'liso', 0xd2d0ca);
  // lower rear tiled wing
  caja(8.6, 15.2, 4, 4.9, 15, 18.7, 'liso', BLANCO);
  tejado(8.6, 15.2, 15.1, 18.6, 4.9, 6.2, 0.2, BLANCO);

  // upper windows with blue shutters
  ventana('frente', 7.75, 9.05, 4.95, 6.2, 4.5, {vidrio: 0x5d7488, marco: AZUL, nx: 2, ny: 2});
  caja(7.1, 7.72, 4.9, 6.25, 4.42, 4.5, 'liso', AZUL);
  caja(9.08, 9.7, 4.9, 6.25, 4.42, 4.5, 'liso', AZUL);
  caja(7.05, 9.75, 4.8, 4.9, 4.38, 4.5, 'liso', BLANCO);
  ventana('der', 9.6, 10.7, 4.95, 6.15, 11.8, {vidrio: 0x5d7488, marco: AZUL, nx: 2, ny: 2});
  caja(11.8, 11.88, 4.9, 6.2, 9.0, 9.57, 'liso', AZUL);
  caja(11.8, 11.88, 4.9, 6.2, 10.73, 11.3, 'liso', AZUL);
  for (const z of [6.5, 11.5])
    ventana('izq', z, z + 1.3, 4.95, 6.1, 5, {vidrio: 0x5d7488, marco: AZUL, nx: 2, ny: 2});

  // ---------- CORNER SHOP: MAYGEL CORONEL ----------
  caja(7.5, 16.5, 3.0, 4.45, 0.3, 0.6, 'liso', NEGRO);
  caja(16.4, 16.5, 3.0, 4.45, 0.6, 10, 'liso', NEGRO);
  aviso('frente', 10.1, 14.5, 3.4, 4.0, 0.28, 'MAYGEL CORONEL', {fondo: NEGRO, tinta: 0xf2f2f2});
  caja(7.5, 7.7, 0, 3.0, 0.4, 0.6, 'metal', NEGRO);
  caja(16.3, 16.5, 0, 3.0, 0.4, 0.6, 'metal', NEGRO);
  caja(7.5, 16.4, 0, 0.14, 0.45, 0.6, 'liso', 0x2a2b2e);
  const V = {vidrio: VID, marco: NEGRO, grosor: 0.06};
  ventana('frente', 7.75, 11.25, 0.15, 2.95, 0.6, V);
  ventana('frente', 11.4, 12.3, 0.15, 2.95, 0.6, V);
  ventana('frente', 12.4, 13.3, 0.1, 2.95, 0.6, {vidrio: VID, marco: NEGRO, grosor: 0.1});
  ventana('frente', 13.45, 15.75, 0.15, 2.95, 0.6, V);
  ventana('frente', 15.8, 16.28, 0.15, 2.95, 0.6, V);
  caja(11.27, 11.38, 0, 3, 0.48, 0.6, 'metal', NEGRO);
  caja(13.32, 13.43, 0, 3, 0.48, 0.6, 'metal', NEGRO);
  caja(12.47, 12.5, 1.0, 1.6, 0.48, 0.6, 'metal', 0xb5b5b5);

  // right side of the corner shop
  ventana('der', 0.75, 2.7, 0.15, 2.95, 16.4, V);
  ventana('der', 2.85, 4.8, 0.15, 2.95, 16.4, V);
  ventana('der', 5.0, 7.3, 0.15, 2.95, 16.4, V);
  ventana('der', 7.5, 9.8, 0.15, 2.95, 16.4, V);
  // low planter against the side windows
  caja(16.4, 16.62, 0, 0.45, 2.9, 7.0, 'concreto', 0x9a978f);
  for (let i = 0; i < 13; i++) {
    const z = 3.0 + i * 0.31, h = 0.8 + (i % 3) * 0.12;
    cuad([16.52, 0.44, z], [16.52, 0.44, z + 0.2], [16.55, h, z + 0.16], [16.55, h, z + 0.05], 'liso', 0x66793f);
  }

  // ---------- SECOND SHOP ON THE RIGHT SIDE ----------
  caja(16, 16.05, 2.9, 4.15, 10, 19, 'liso', 0x24211f);
  aviso('der', 13.7, 16.7, 3.25, 3.8, 16.07, 'MJALTIN', {fondo: 0x24211f, tinta: 0xc9a24a});
  // round gold emblem
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = a + Math.PI / 4, cy = 3.52, cz = 13.1;
    cuad([16.07, cy + 0.2 * Math.sin(a), cz + 0.2 * Math.cos(a)],
         [16.07, cy + 0.32 * Math.sin(a), cz + 0.32 * Math.cos(a)],
         [16.07, cy + 0.32 * Math.sin(b), cz + 0.32 * Math.cos(b)],
         [16.07, cy + 0.2 * Math.sin(b), cz + 0.2 * Math.cos(b)], 'liso', 0xc9a24a);
  }
  ventana('der', 10.2, 12.5, 0.2, 2.8, 16, V);
  ventana('der', 12.7, 14.0, 0.05, 2.8, 16, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('der', 14.2, 16.4, 0.2, 2.8, 16, V);
  ventana('der', 16.6, 18.8, 0.2, 2.8, 16, V);

  // ---------- GLAZED TERRACE PAVILION, LEFT ----------
  const F = -1.3, D = 7.1;
  caja(0.1, D, 0, 2.85, F, 3, 'liso', 0x30372a);
  caja(0.05, D + 0.05, 0, 0.25, F - 0.06, 0.6, 'concreto', ZOCALO);
  // thin projecting roof
  caja(0, 7.4, 2.85, 2.97, -1.5, 3, 'metal', MARRON);
  inclinado(0.1, 7.3, 2.98, -1.45, 3.3, 2.95, 'liso', 0x75604c);
  // scalloped cream awning below the roof edge
  for (let i = 0; i < 18; i++) {
    const a = 0.05 + i * 0.4, b = a + 0.4;
    cuad([a, 2.86, -1.44], [b, 2.86, -1.44], [b - 0.09, 2.64, -1.44], [a + 0.09, 2.64, -1.44], 'liso', i % 2 ? 0xd9ccb0 : 0xe8dfca);
  }
  // front bays: x0, x1
  const bays = [[0.15, 1.2], [1.25, 2.3], [3.75, 4.85], [4.9, 5.95], [6.0, 7.05]];
  for (const [a, b] of bays) {
    caja(a, b, 0.3, 0.92, F - 0.06, F, 'metal', ORO);
    ventana('frente', a, b, 0.95, 2.1, F, {vidrio: VIDP, marco: 0x5a4a35, grosor: 0.035, saliente: 0.04});
    ventana('frente', a, b, 2.14, 2.62, F, {vidrio: 0x3d4638, marco: MARRON, grosor: 0.04, saliente: 0.04});
    for (let k = 0; k < 3; k++) {
      const x = a + 0.15 + k * (b - a - 0.3) / 2;
      pano('frente', x - 0.025, x + 0.025, 0.8, 0.85, F - 0.07, 'metal', 0xd0b878);
    }
  }
  // double door: glazed above, golden panels below
  for (const [a, b] of [[2.42, 3.02], [3.05, 3.65]]) {
    caja(a, b, 0.1, 2.6, F - 0.07, F, 'liso', MARRON);
    pano('frente', a + 0.07, b - 0.07, 0.22, 0.95, F - 0.08, 'metal', 0xa07c3e);
    ventana('frente', a + 0.06, b - 0.06, 1.05, 2.5, F - 0.07, {vidrio: VIDP, marco: MARRON, grosor: 0.04, saliente: 0.03});
  }
  for (const x of [0.1, 2.32, 3.68, 7.02])
    caja(x, x + 0.09, 0, 2.86, F - 0.11, F + 0.02, 'metal', MARRON);
  // yellow sticker and air-conditioning grille
  pano('frente', 4.05, 4.3, 1.85, 2.1, F - 0.07, 'liso', 0xd8cf3a);
  caja(6.5, 6.98, 0.3, 0.75, F - 0.14, F, 'metal', 0xb59a55);
  for (let i = 0; i < 4; i++)
    pano('frente', 6.54, 6.94, 0.37 + i * 0.09, 0.4 + i * 0.09, F - 0.15, 'metal', 0x4d4125);

  // pavilion return towards the shop
  caja(D, D + 0.06, 0.3, 0.92, -1.2, 0.55, 'metal', ORO);
  ventana('der', -1.18, -0.35, 0.95, 2.1, D, {vidrio: VIDP, marco: 0x5a4a35, grosor: 0.035, saliente: 0.04});
  ventana('der', -0.3, 0.53, 0.95, 2.1, D, {vidrio: VIDP, marco: 0x5a4a35, grosor: 0.035, saliente: 0.04});
  pano('der', -1.18, 0.53, 2.13, 2.82, D + 0.02, 'liso', 0xc2ab8a);
  pano('der', -0.5, 0.3, 2.2, 2.65, D + 0.04, 'liso', 0x2d2a26);
  // left return
  for (let i = 0; i < 3; i++) {
    const z = -1.2 + i * 1.4;
    caja(0.04, 0.1, 0.3, 0.92, z, z + 1.32, 'metal', ORO);
    ventana('izq', z, z + 1.32, 0.95, 2.6, 0.1, {vidrio: VIDP, marco: MARRON, grosor: 0.04, saliente: 0.04});
  }

  // ---------- BACK ----------
  for (const x of [1.2, 4.2, 8.2, 10.8])
    ventana('fondo', x, x + 1.4, 1.1, 2.5, 20.5, {vidrio: 0x5d7488, marco: BLANCO, nx: 2});
  ventana('fondo', 6.6, 7.4, 0.05, 2.2, 20.5, {vidrio: 0x4c555a, marco: MARRON});
  ventana('fondo', 6.2, 7.5, 4.95, 6.1, 15, {vidrio: 0x5d7488, marco: AZUL, nx: 2, ny: 2});

  // rooftop equipment on the shop
  caja(13.4, 14.5, 4.3, 4.95, 6.2, 7.1, 'metal', 0xa9abab);
  caja(2.6, 3.5, 4.05, 4.65, 12, 12.9, 'metal', 0xa9abab);
}
