// Photos 2 and 3 mark the grey rendered house with the brick parapet; photo 1's marks fall on its
// yellow neighbour, so this models the grey house (visible at the right edge of photo 1).
export const medidas = { ancho: 6.0, fondo: 10.4, alto: 10.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9b9484, GRIS2 = 0x89836f, BEIGE = 0xaaa083, LADR = 0xb5694a;
  const ROJO = 0x8e3a35, ROJO2 = 0x6f2b29, BLANCO = 0xdedcd4, OSC = 0x3a3a38;
  const TEAL = 0x2f6f6c, VID = 0x9fa6a6, NEGRO = 0x2b3032;
  const F = -0.55, G = 0.1, T = 7.7, P = 8.7;

  // Main volumes
  caja(0, 6, 0, 2.5, G, 8.0, 'concreto', BEIGE);
  caja(0, 6, 2.5, T, F, 8.0, 'concreto', GRIS);
  caja(3.02, 6, 0, T, 8.0, 10.25, 'concreto', GRIS);
  techo(0.15, 5.85, F + 0.15, 7.9, T + 0.01, 'concreto', 0x85827a);
  techo(3.15, 5.85, 7.9, 10.1, T + 0.01, 'concreto', 0x85827a);

  // Slab edges on the facade
  caja(0, 6, 2.48, 2.62, F - 0.03, F, 'concreto', GRIS2);
  caja(0, 6, 5.12, 5.2, F - 0.02, F, 'concreto', GRIS2);
  caja(0, 6, 7.55, 7.72, F - 0.05, F, 'concreto', GRIS2);

  // Upper windows with sills and white security bars
  const vent = [
    [0.5, 2.3, 3.5, 4.9], [3.4, 5.4, 3.5, 4.9],
    [0.5, 2.3, 5.85, 7.15], [3.4, 5.3, 5.85, 7.15]
  ];
  vent.forEach(([a, b, c, d], k) => {
    ventana('frente', a, b, c, d, F, { vidrio: VID, marco: BLANCO, grosor: 0.07, nx: 3, ny: 1 });
    caja(a - 0.06, b + 0.06, c - 0.09, c, F - 0.1, F, 'concreto', 0xb4aea0);
    if (k < 2) {
      const n = 12;
      for (let i = 0; i <= n; i++) {
        const x = a + 0.02 + (b - a - 0.04) * i / n;
        caja(x - 0.012, x + 0.012, c, d, F - 0.13, F - 0.1, 'metal', BLANCO);
      }
      for (const y of [c, (c + d) / 2, d - 0.03])
        caja(a, b, y, y + 0.03, F - 0.13, F, 'metal', BLANCO);
    } else {
      for (let i = 1; i < 9; i++) {
        const x = a + (b - a) * i / 9;
        caja(x - 0.01, x + 0.01, c, d, F - 0.07, F, 'metal', BLANCO);
      }
    }
  });

  // Ground floor: red metal doors
  const puerta = (a, b, hojas) => {
    caja(a, b, 0, 2.35, G - 0.05, G, 'metal', ROJO);
    const w = (b - a) / hojas;
    for (let i = 0; i < hojas; i++) {
      const x0 = a + i * w + 0.06, x1 = a + (i + 1) * w - 0.06;
      ventana('frente', x0, x1, 1.2, 2.2, G - 0.05, { vidrio: NEGRO, marco: ROJO, grosor: 0.05, saliente: 0.04 });
      for (let j = 1; j < 5; j++) {
        const x = x0 + (x1 - x0) * j / 5;
        caja(x - 0.012, x + 0.012, 1.2, 2.2, G - 0.09, G - 0.05, 'metal', ROJO);
      }
      caja(x0, x1, 1.68, 1.72, G - 0.09, G - 0.05, 'metal', ROJO);
      for (let j = 0; j < 4; j++) {
        const x = x0 + (x1 - x0) * (j + 0.5) / 4;
        caja(x - 0.015, x + 0.015, 0.12, 1.1, G - 0.07, G - 0.05, 'metal', ROJO2);
      }
      if (i > 0) caja(a + i * w - 0.015, a + i * w + 0.015, 0, 2.35, G - 0.08, G - 0.05, 'metal', ROJO2);
    }
  };
  puerta(0.15, 2.75, 4);
  puerta(3.05, 4.0, 1);

  // Barred window beside the door
  ventana('frente', 4.03, 4.95, 1.15, 2.33, G, { vidrio: 0x59605f, marco: ROJO, grosor: 0.06 });
  for (let i = 1; i < 7; i++) {
    const x = 4.03 + 0.92 * i / 7;
    caja(x - 0.012, x + 0.012, 1.15, 2.33, G - 0.08, G, 'metal', ROJO);
  }
  caja(4.03, 4.95, 1.7, 1.74, G - 0.08, G, 'metal', ROJO);

  // Small vent, meter box, worn plinth
  ventana('frente', 5.2, 5.62, 1.7, 2.2, G, { vidrio: OSC, marco: 0x77705f, grosor: 0.05, nx: 2, ny: 2 });
  caja(5.15, 5.52, 0.35, 0.8, G - 0.05, G, 'metal', 0x8d918c);
  pano('frente', 5.21, 5.46, 0.42, 0.73, G - 0.055, 'liso', 0x555b58);
  caja(4.0, 6, 0, 0.22, G - 0.03, G, 'concreto', 0x7d7461);

  // Terrace: brick parapet with concrete posts
  caja(0, 6, T, P, F, F + 0.15, 'ladrillo', LADR);
  for (const [a, b] of [[0, 0.18], [2.88, 3.1], [5.78, 6]])
    caja(a, b, T, P + 0.03, F - 0.02, F + 0.18, 'concreto', GRIS);
  caja(0, 0.15, T, P, F + 0.15, 8.0, 'ladrillo', LADR);
  caja(5.85, 6, T, P + 0.1, F + 0.18, 10.25, 'liso', 0xc9c7c0);
  caja(0.15, 3.02, T, P, 7.85, 8.0, 'ladrillo', LADR);
  caja(3.02, 3.17, T, P, 7.85, 10.25, 'ladrillo', LADR);
  caja(3.17, 5.85, T, P, 10.1, 10.25, 'ladrillo', LADR);

  // Front shed roof: left half, falling toward the back
  const ry = z => 10.0 - (z + 0.7) * 0.1;
  cuad([0, ry(-0.7), -0.7], [3.2, ry(-0.7), -0.7], [3.2, ry(7.95), 7.95], [0, ry(7.95), 7.95], 'metal', 0x5b5c5a);
  caja(0, 3.2, 9.9, 10.03, -0.74, -0.68, 'metal', OSC);
  for (const x of [0.03, 3.12])
    cuad([x, ry(-0.7), -0.7], [x, ry(7.95), 7.95], [x, ry(7.95) - 0.12, 7.95], [x, ry(-0.7) - 0.12, -0.7], 'metal', OSC);
  for (const z of [-0.45, 3.4, 7.86])
    for (const x of [0.04, 3.02])
      caja(x, x + 0.1, T, ry(z + 0.1), z, z + 0.1, 'metal', 0x6d675c);
  caja(2.5, 2.62, T, ry(-0.35), -0.45, -0.35, 'metal', 0xa5a298);

  // Teal sheet closing the front, dark enclosure further back
  caja(0.85, 2.5, P - 0.05, 9.85, -0.43, -0.38, 'liso', TEAL);
  caja(0.15, 3.05, T, ry(3.5), 3.42, 3.5, 'liso', 0x3d3c38);

  // Corrugated sheets along the left side
  cuad([0.06, P, 3.4], [0.06, P, 7.95], [0.06, ry(7.95), 7.95], [0.06, ry(3.4), 3.4], 'metal', 0x8b8680);
  for (let i = 1; i < 12; i++) {
    const z = 3.4 + i * 0.38;
    caja(0.03, 0.06, P, ry(z + 0.04), z, z + 0.04, 'metal', 0x6f6a64);
  }
  cuad([3.1, T, 3.5], [3.1, T, 7.9], [3.1, ry(7.9), 7.9], [3.1, ry(3.5), 3.5], 'metal', 0x77736c);

  // Lower rear roof on the right half
  cuad([3.1, 9.4, 3.0], [6, 9.4, 3.0], [6, 8.95, 10.3], [3.1, 8.95, 10.3], 'metal', 0x656562);
  caja(3.1, 6, 9.3, 9.42, 2.97, 3.03, 'metal', OSC);
  for (const x of [3.2, 5.74]) {
    caja(x, x + 0.1, T, 9.38, 3.02, 3.12, 'metal', 0x6d675c);
    caja(x, x + 0.1, T, 8.96, 10.1, 10.2, 'metal', 0x6d675c);
  }

  // Inferred rear facade
  for (const y of [3.5, 5.95]) {
    ventana('fondo', 0.6, 2.2, y, y + 1.2, 8.0, { vidrio: VID, marco: BLANCO, nx: 2 });
    ventana('fondo', 3.7, 5.3, y, y + 1.2, 10.25, { vidrio: VID, marco: BLANCO, nx: 2 });
  }
  caja(1.0, 1.9, 0, 2.1, 8.0, 8.05, 'metal', ROJO2);
  ventana('fondo', 3.8, 5.2, 1.0, 2.1, 10.25, { vidrio: VID, marco: BLANCO, nx: 2 });
}
