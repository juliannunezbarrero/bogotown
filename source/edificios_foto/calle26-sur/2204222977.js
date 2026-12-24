export const medidas = { ancho: 11.8, fondo: 6.5, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dbd8, GRIS = 0x8b8f90, OSCURO = 0x4b5051, VERDE = 0x2f6b4b;
  const HORM = 0xa7a69f, VID = 0x51636b, AMAR = 0xd9ac2b;
  const W = 11.8, D = 6.5;
  const yTop = z => 7.1 - 0.75 * z / D;
  const yBot = z => yTop(z) - 0.2;

  // sloping canopy: roof sheet, soffit and closed edges
  inclinado(0, W, yTop(0), 0, yTop(D), D, 'metal', 0xa3a8a8);
  cuad([0, yBot(0), 0], [W, yBot(0), 0], [W, yBot(D), D], [0, yBot(D), D], 'liso', 0x686d6d);
  pano('frente', 0, W, yBot(0), yTop(0), 0, 'liso', BLANCO);
  pano('fondo', 0, W, yBot(D), yTop(D), D, 'liso', BLANCO);
  for (const x of [0, W])
    cuad([x, yBot(0), 0], [x, yTop(0), 0], [x, yTop(D), D], [x, yBot(D), D], 'liso', BLANCO);

  // standing seams on the roof
  for (let i = 1; i < 20; i++) {
    const x = i * W / 20;
    cuad([x, yTop(0), 0.02], [x, yTop(0) + 0.05, 0.02], [x, yTop(D) + 0.05, D - 0.02], [x, yTop(D), D - 0.02], 'metal', GRIS);
  }

  // tapered ribs under the canopy
  for (let i = 0; i <= 12; i++) {
    const x = 0.12 + i * (W - 0.24) / 12;
    for (const s of [-0.04, 0.04])
      cuad([x + s, yBot(0.1), 0.1], [x + s, yBot(D - 0.1), D - 0.1],
           [x + s, yBot(3.6) - 0.38, 3.6], [x + s, yBot(0.1) - 0.08, 0.1], 'metal', OSCURO);
    cuad([x - 0.04, yBot(0.1) - 0.08, 0.1], [x + 0.04, yBot(0.1) - 0.08, 0.1],
         [x + 0.04, yBot(3.6) - 0.38, 3.6], [x - 0.04, yBot(3.6) - 0.38, 3.6], 'metal', OSCURO);
  }
  // longitudinal purlins
  for (const z of [0.9, 2.1, 4.8, 5.8])
    caja(0.05, W - 0.05, yBot(z) - 0.14, yBot(z) + 0.03, z - 0.05, z + 0.05, 'metal', GRIS);
  caja(0.05, W - 0.05, 6.0, 6.5, 3.4, 3.65, 'metal', OSCURO);

  // columns and white masts rising through the roof
  const mastiles = [5.0, 9.5];
  caja(0.55, 0.85, 0, 6.5, 3.35, 3.7, 'metal', BLANCO);
  for (const x of mastiles) {
    caja(x - 0.17, x + 0.17, 0, 9.4, 3.35, 3.7, 'metal', BLANCO);
    caja(x - 0.2, x + 0.2, 9.4, 9.5, 3.32, 3.73, 'metal', GRIS);
    caja(x - 0.32, x + 0.32, 6.6, 6.85, 3.2, 3.85, 'metal', GRIS);
  }
  // slanted brackets from the columns to the canopy
  for (const x of [0.7, ...mastiles]) {
    for (const s of [-0.09, 0.09]) {
      cuad([x + s, 4.3, 3.4], [x + s, 4.7, 3.4], [x + s, yBot(1.2), 1.2], [x + s, yBot(1.6), 1.6], 'metal', BLANCO);
      cuad([x + s, 4.3, 3.65], [x + s, 4.7, 3.65], [x + s, yBot(5.6), 5.6], [x + s, yBot(5.2), 5.2], 'metal', BLANCO);
    }
    cuad([x - 0.09, 4.3, 3.4], [x + 0.09, 4.3, 3.4], [x + 0.09, yBot(1.6), 1.6], [x - 0.09, yBot(1.6), 1.6], 'metal', BLANCO);
    cuad([x - 0.09, 4.7, 3.4], [x + 0.09, 4.7, 3.4], [x + 0.09, yBot(1.2), 1.2], [x - 0.09, yBot(1.2), 1.2], 'metal', BLANCO);
  }

  // tension rods
  const tirante = (xa, ya, za, xb, yb, zb) => {
    const t = 0.035;
    cuad([xa, ya - t, za], [xa, ya + t, za], [xb, yb + t, zb], [xb, yb - t, zb], 'metal', BLANCO);
    cuad([xa, ya, za - t], [xa, ya, za + t], [xb, yb, zb + t], [xb, yb, zb - t], 'metal', BLANCO);
  };
  for (const [m, a, b] of [[5.0, 2.75, 7.25], [9.5, 7.25, 11.65]])
    for (const x of [a, b]) tirante(m, 9.1, 3.52, x, yTop(3.52), 3.52);
  for (const x of [2.75, 7.25, 11.65])
    caja(x - 0.09, x + 0.09, 6.6, 6.82, 3.43, 3.61, 'metal', GRIS);

  // green lane-sign band, front and back
  caja(0.4, W - 0.05, 5.15, 5.75, 3.15, 3.4, 'liso', VERDE);
  for (const x of [0.7, 5.0, 9.5]) caja(x - 0.05, x + 0.05, 5.7, 6.15, 3.3, 3.5, 'metal', GRIS);
  [[1.2, '1'], [5.7, '2'], [10.2, '3']].forEach(([x, n]) => {
    aviso('frente', x, x + 0.5, 5.2, 5.7, 3.13, n, {fondo: VERDE, tinta: 0xffffff});
    pano('frente', x + 0.6, x + 1.4, 5.5, 5.56, 3.13, 'liso', 0xdfe8e1);
    pano('frente', x + 0.6, x + 1.25, 5.34, 5.39, 3.13, 'liso', 0xdfe8e1);
  });

  // glazed clerestory between the sign band and the canopy
  ventana('frente', 0.4, W - 0.05, 5.75, 6.5, 3.38, {vidrio: VID, marco: 0x70777a, grosor: 0.05, saliente: 0.04, nx: 12});

  // glazed screens beside the columns, from booth roof to sign band
  for (const [a, b] of [[0.85, 1.55], [4.35, 4.83], [5.17, 5.65], [8.85, 9.33], [9.67, 10.15]])
    ventana('frente', a, b, 2.9, 5.16, 3.38, {vidrio: VID, marco: 0x70777a, grosor: 0.05, saliente: 0.04, ny: 2});

  // traffic islands and control booths
  const caseta = (x0, x1, z0, z1) => {
    const h = 2.75;
    caja(x0, x1, 0.18, h, z0, z1, 'liso', 0xc9ccca);
    caja(x0 - 0.12, x1 + 0.12, h, h + 0.16, z0 - 0.15, z1 + 0.15, 'metal', GRIS);
    caja(x0 - 0.02, x1 + 0.02, 0.18, 0.4, z0 - 0.02, z1 + 0.02, 'liso', OSCURO);
    // full-height glazed front
    ventana('frente', x0 + 0.08, x1 - 0.08, 0.45, 2.65, z0, {vidrio: VID, marco: 0x70777a, nx: 2, ny: 2});
    ventana('fondo', x0 + 0.1, x1 - 0.1, 1.15, 2.5, z1, {vidrio: VID, marco: 0x70777a, nx: 2});
    const zm = z1 - 0.95;
    for (const [c, p] of [['izq', x0], ['der', x1]]) {
      ventana(c, z0 + 0.12, zm - 0.1, 1.15, 2.5, p, {vidrio: VID, marco: 0x70777a, nx: 2});
      ventana(c, zm, z1 - 0.1, 0.42, 2.5, p, {vidrio: VID, marco: 0x70777a, ny: 2});
    }
  };
  const isla = (x0, x1) => {
    caja(x0, x1, 0, 0.18, 0.3, D - 0.2, 'concreto', HORM);
    pano('frente', x0, x1, 0, 0.18, 0.29, 'liso', AMAR);
    for (const x of [x0 + 0.2, x1 - 0.2]) {
      caja(x - 0.07, x + 0.07, 0.18, 1.1, 0.55, 0.69, 'metal', AMAR);
      caja(x - 0.075, x + 0.075, 0.55, 0.75, 0.545, 0.695, 'liso', 0x292b2b);
    }
  };
  isla(0.1, 1.75);
  caseta(0.3, 1.55, 2.0, 4.9);
  for (const x of mastiles) {
    isla(x - 0.85, x + 0.85);
    caseta(x - 0.65, x + 0.65, 2.0, 4.9);
  }

  // barrier cabinets and raised arms beside each lane
  for (const x of [1.4, 5.55, 10.05]) {
    caja(x - 0.15, x + 0.15, 0.18, 1.15, 1.15, 1.45, 'metal', 0xc8a13a);
    caja(x - 0.04, x + 0.04, 1.1, 4.0, 1.12, 1.18, 'liso', 0xe6e6e2);
    for (let k = 0; k < 4; k++)
      caja(x - 0.045, x + 0.045, 1.45 + k * 0.65, 1.75 + k * 0.65, 1.115, 1.185, 'liso', 0xb5322b);
  }

  // lights fixed below the purlin
  for (const x of [2.8, 7.25, 11.0])
    caja(x - 0.35, x + 0.35, yBot(2.1) - 0.22, yBot(2.1) - 0.12, 1.98, 2.22, 'liso', 0xf0eee0);
}
