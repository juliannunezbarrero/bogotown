export const medidas = { ancho: 5.6, fondo: 17.9, alto: 3.62 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 5.6, D = 17.9;
  const BLANCO = 0xd3d3cf, JUNTA = 0xaeb0ae, AZUL = 0x2b4a91, AZUL2 = 0x223a70;
  const ZOCALO = 0x8b8a85, OXIDO = 0x8a5646, OSCURO = 0x3c3a3a;
  const X0 = 0.35, X1 = 5.25, Z0 = 2.6, Z1 = 17.55, H = 2.68;
  // single-pitch roof: high at the front, low at the back
  const yr = z => 3.48 - 0.7 * z / D;

  // slab and enclosed volume
  caja(0.1, 5.5, 0, 0.1, 0.1, 17.8, 'concreto', 0x96938c);
  caja(X0, X1, 0, H, Z0, Z1, 'liso', BLANCO);
  // walls up to the sloped roof
  for (const x of [X0, X1]) {
    cuad([x, H, Z0], [x, H, Z1], [x, yr(Z1), Z1], [x, yr(Z0), Z0], 'liso', BLANCO);
  }
  cuad([X0, H, Z0], [X1, H, Z0], [X1, yr(Z0), Z0], [X0, yr(Z0), Z0], 'liso', BLANCO);
  cuad([X0, H, Z1], [X1, H, Z1], [X1, yr(Z1), Z1], [X0, yr(Z1), Z1], 'liso', BLANCO);

  // plinth
  caja(X0 - 0.03, X1 + 0.03, 0, 0.3, Z0 - 0.03, Z1 + 0.03, 'concreto', ZOCALO);

  // panel joints on the white walls
  const n = 12, paso = (Z1 - Z0) / n;
  for (const [cara, p] of [['izq', X0 - 0.012], ['der', X1 + 0.012]]) {
    for (let i = 1; i < n; i++) {
      const z = Z0 + i * paso;
      pano(cara, z - 0.015, z + 0.015, 0.3, H, p, 'liso', JUNTA);
    }
    for (let j = 1; j <= 5; j++) {
      const y = 0.3 + j * 0.4;
      pano(cara, Z0, Z1, y - 0.01, y + 0.01, p, 'liso', JUNTA);
    }
  }

  // blue steel posts against the side walls, with outriggers to the eaves
  for (let i = 0; i <= 4; i++) {
    const z = Z0 + 0.06 + i * (Z1 - Z0 - 0.12) / 4;
    const t = yr(z + 0.05) - 0.02;
    caja(X0 - 0.1, X0 + 0.02, 0, t, z - 0.05, z + 0.05, 'metal', AZUL);
    caja(X1 - 0.02, X1 + 0.1, 0, t, z - 0.05, z + 0.05, 'metal', AZUL);
    caja(0.04, X0, t - 0.1, t, z - 0.04, z + 0.04, 'metal', AZUL);
    caja(X1, W - 0.04, t - 0.1, t, z - 0.04, z + 0.04, 'metal', AZUL);
  }

  // open front canopy: posts, beams and braces
  const tf = yr(0.3) - 0.02;
  for (const x of [0.25, 2.75, 5.25]) {
    caja(x, x + 0.1, 0, tf, 0.2, 0.3, 'metal', AZUL);
    caja(x + 0.01, x + 0.09, 3.16, 3.26, 0.2, Z0 + 0.05, 'metal', AZUL);
    cuad([x + 0.05, 2.45, 0.28], [x + 0.05, 2.57, 0.28], [x + 0.05, 3.2, 1.05], [x + 0.05, 3.2, 0.9], 'metal', AZUL);
  }
  caja(0.05, 5.55, tf - 0.14, tf, 0.19, 0.31, 'metal', AZUL);
  caja(0.25, 5.35, 2.45, 2.53, 0.21, 0.29, 'metal', AZUL);
  for (let i = 0; i < 6; i++) {
    const a = 0.3 + i * 0.833, b = a + 0.833, up = i % 2 === 0;
    const ya = up ? 2.5 : 3.33, yb = up ? 3.33 : 2.5;
    cuad([a, ya - 0.03, 0.25], [b, yb - 0.03, 0.25], [b, yb + 0.03, 0.25], [a, ya + 0.03, 0.25], 'metal', AZUL);
  }

  // main facade under the canopy: door and windows
  caja(0.6, 1.6, 0.1, 2.25, Z0 - 0.06, Z0 + 0.02, 'metal', AZUL2);
  ventana('frente', 0.72, 1.48, 1.2, 2.1, Z0 - 0.06, {vidrio: 0x4d5a63, marco: AZUL, nx: 1, ny: 2});
  ventana('frente', 1.95, 3.35, 1.0, 2.25, Z0, {vidrio: 0x55636c, marco: AZUL, nx: 2, ny: 1});
  ventana('frente', 3.6, 5.0, 1.0, 2.25, Z0, {vidrio: 0x55636c, marco: AZUL, nx: 2, ny: 1});
  caja(1.88, 5.07, 0.88, 0.95, Z0 - 0.1, Z0 + 0.02, 'concreto', 0xa5a39d);

  // back: small high window and service door
  caja(3.7, 4.6, 0.1, 2.15, Z1 - 0.02, Z1 + 0.05, 'metal', 0x6d7276);
  ventana('fondo', 1.2, 2.4, 1.5, 2.2, Z1, {vidrio: 0x4d5a63, marco: AZUL, nx: 2, ny: 1});

  // patchwork corrugated roof
  const cols = [0xa9aaa6, 0xb9b8b2, 0x8f9290, OXIDO, 0xc3c1ba, 0x9a6a5a, 0xa09f9a];
  const nz = 7, nx = 5;
  for (let j = 0; j < nz; j++) {
    const za = D * j / nz, zb = D * (j + 1) / nz;
    for (let i = 0; i < nx; i++) {
      const xa = W * i / nx, xb = W * (i + 1) / nx;
      inclinado(xa, xb, yr(za), za, yr(zb), zb, 'metal', cols[(i * 3 + j * 5 + (i * j) % 3) % 7]);
    }
  }
  // corrugation ribs
  for (let i = 0; i <= 20; i++) {
    const x = 0.02 + i * (W - 0.08) / 20;
    inclinado(x, x + 0.04, yr(0) + 0.02, 0, yr(D) + 0.02, D, 'metal', 0x7d7f7d);
  }
  // underside of the roof
  cuad([0, yr(0) - 0.03, 0], [W, yr(0) - 0.03, 0], [W, yr(D) - 0.03, D], [0, yr(D) - 0.03, D], 'metal', 0x77736e);

  // blue fascia around the eaves
  caja(0, W, yr(0) - 0.13, yr(0) + 0.02, 0, 0.05, 'metal', AZUL);
  caja(0, W, yr(D) - 0.12, yr(D) + 0.02, D - 0.05, D, 'metal', AZUL2);
  for (const x of [0.005, W - 0.005]) {
    cuad([x, yr(0) - 0.13, 0], [x, yr(D) - 0.13, D], [x, yr(D) + 0.02, D], [x, yr(0) + 0.02, 0], 'metal', AZUL);
  }

  // planks and scrap weighing down the sheets
  const lastre = [
    [0.4, 2.3, 1.6, 1.8, OSCURO], [3.2, 5.1, 3.4, 3.58, 0x6b5a4a],
    [1.0, 1.6, 5.2, 5.8, OSCURO], [2.6, 4.6, 7.4, 7.56, 0x6b5a4a],
    [0.5, 2.0, 9.6, 9.8, OXIDO], [3.9, 4.5, 11.3, 11.9, OSCURO],
    [1.4, 3.6, 13.6, 13.78, 0x6b5a4a], [3.4, 5.0, 16.0, 16.2, OSCURO]
  ];
  for (const [a, b, c, d, col] of lastre) {
    caja(a, b, yr(d) - 0.03, yr(c) + 0.1, c, d, 'liso', col);
  }
}
