export const medidas = { ancho: 8, fondo: 20, alto: 5.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const blanco = 0xd9d8d2, crema = 0xc4c0b5, navy = 0x2c3140, gris = 0x77787a;
  const madera = 0x8c7a5a, maderaOsc = 0x6c5d45, vid = 0x35434c, marco = 0x2a2c2e;

  // Plinth
  caja(0, 8, 0, 0.12, 0, 20, 'concreto', 0x9a978f);

  // Left volume: taller, white
  caja(0.15, 3.7, 0.12, 3.3, 1.7, 19.8, 'liso', crema);
  caja(0.02, 3.7, 3.1, 3.85, 1.25, 19.95, 'liso', blanco);
  techo(0.2, 3.6, 1.45, 19.75, 3.86, 'concreto', gris);

  // Right volume: lower, long white fascia over glass
  caja(3.6, 7.85, 0.12, 2.8, 1.7, 19.8, 'liso', crema);
  caja(3.6, 7.98, 2.55, 3.25, 1.25, 19.95, 'liso', blanco);
  techo(3.75, 7.8, 1.45, 19.75, 3.26, 'concreto', gris);

  // Dark sign tower
  const tx0 = 3.35, tx1 = 6.05, tz0 = 1.0, tz1 = 3.9;
  caja(tx0, tx1, 0.12, 5.25, tz0, tz1, 'liso', navy);
  caja(tx0 - 0.03, tx1 + 0.03, 5.2, 5.3, tz0 - 0.03, tz1 + 0.03, 'metal', 0x222631);
  aviso('frente', 3.75, 5.65, 3.4, 3.85, tz0 - 0.02, 'ingeurbe', {fondo: navy, tinta: 0xffffff});
  aviso('der', 1.4, 3.5, 3.5, 3.95, tx1 + 0.02, 'ingeurbe', {fondo: navy, tinta: 0xffffff});
  aviso('izq', 1.4, 3.5, 4.05, 4.4, tx0 - 0.02, 'ingeurbe', {fondo: navy, tinta: 0xffffff});

  // Logo: slanted "i" with a swoosh
  const zl = tz0 - 0.02;
  const forma = (a, b, c, d) => cuad([a[0], a[1], zl], [b[0], b[1], zl], [c[0], c[1], zl], [d[0], d[1], zl], 'liso', 0xf4f4f4);
  forma([4.52, 4.02], [4.72, 4.02], [4.95, 4.5], [4.75, 4.5]);
  forma([4.82, 4.6], [5.02, 4.6], [5.1, 4.77], [4.9, 4.77]);
  forma([4.0, 4.1], [4.1, 4.05], [4.68, 4.38], [4.62, 4.46]);
  forma([4.7, 4.02], [4.8, 3.98], [5.42, 4.38], [5.36, 4.44]);
  const xl = tx1 + 0.02;
  const lado = (a, b, c, d) => cuad([xl, a[1], a[0]], [xl, b[1], b[0]], [xl, c[1], c[0]], [xl, d[1], d[0]], 'liso', 0xf4f4f4);
  lado([2.27, 4.1], [2.47, 4.1], [2.7, 4.56], [2.5, 4.56]);
  lado([2.57, 4.66], [2.77, 4.66], [2.85, 4.83], [2.65, 4.83]);
  lado([1.75, 4.18], [1.85, 4.13], [2.43, 4.45], [2.37, 4.53]);
  lado([2.45, 4.1], [2.55, 4.06], [3.17, 4.45], [3.11, 4.51]);

  // Main facade glazing
  ventana('frente', 0.35, 2.0, 0.2, 3.0, 1.7, {vidrio: vid, marco: marco, nx: 2});
  ventana('frente', 2.1, 3.25, 0.2, 3.0, 1.7, {vidrio: vid, marco: marco, nx: 2, ny: 1});
  caja(2.62, 2.67, 1.0, 1.7, 1.6, 1.7, 'metal', 0xb5b7b8);
  ventana('frente', 6.12, 7.75, 0.2, 2.5, 1.7, {vidrio: vid, marco: marco, nx: 3});

  // Right side: continuous glazing between white piers
  for (let i = 0; i < 5; i++) {
    const a = 4.2 + i * 3.1;
    ventana('der', a, a + 2.7, 0.3, 2.45, 7.85, {vidrio: vid, marco: marco, nx: 3});
  }
  ventana('der', 1.9, 3.8, 0.3, 2.45, 7.85, {vidrio: vid, marco: marco, nx: 2});

  // Left side: mostly blank, with a few windows
  for (let i = 0; i < 4; i++) {
    const a = 3 + i * 4.2;
    ventana('izq', a, a + 2.2, 1.1, 2.7, 0.15, {vidrio: vid, marco: marco, nx: 2});
  }

  // Back
  ventana('fondo', 0.7, 2.9, 1.1, 2.7, 19.8, {vidrio: vid, marco: marco, nx: 2});
  ventana('fondo', 6.0, 7.4, 1.1, 2.4, 19.8, {vidrio: vid, marco: marco, nx: 2});
  caja(4.2, 5.2, 0.12, 2.3, 19.75, 19.86, 'metal', 0x55585b);

  // Rooftop equipment
  caja(1.0, 2.4, 3.8, 4.45, 12, 13.4, 'metal', 0xa9abab);
  caja(5.2, 6.4, 3.2, 3.8, 14, 15.2, 'metal', 0xa9abab);
  caja(4.6, 5.4, 3.2, 3.5, 8, 9, 'liso', 0xb9bab7);

  // Vertical timber slat screen along the street
  caja(0.02, 7.98, 0.45, 0.55, 0.13, 0.19, 'metal', maderaOsc);
  caja(0.02, 7.98, 2.1, 2.2, 0.13, 0.19, 'metal', maderaOsc);
  const n = 30;
  for (let i = 0; i < n; i++) {
    const x = 0.02 + i * (7.86 / (n - 1));
    caja(x, x + 0.1, 0.1, 2.65, 0.03, 0.14, 'liso', i % 3 === 1 ? 0x7f6e50 : madera);
  }
  // Screen returns, tied to the building
  for (const x of [0.03, 7.87]) {
    caja(x, x + 0.06, 0.45, 0.55, 0.13, 1.75, 'metal', maderaOsc);
    caja(x, x + 0.06, 2.1, 2.2, 0.13, 1.75, 'metal', maderaOsc);
    for (let k = 0; k < 5; k++) {
      const z = 0.3 + k * 0.27;
      caja(x, x + 0.09, 0.1, 2.5, z, z + 0.09, 'liso', madera);
    }
  }
}
