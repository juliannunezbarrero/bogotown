export const medidas = { ancho: 25.2, fondo: 87.5, alto: 11.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0x9a9479, CREMA = 0xb5a983, OLIVA = 0x4f574a;
  const LAD = 0x9a4f38, LAD2 = 0x864330, TEJA = 0x75452f, CUB = 0x6c7a71;
  const ALERO = 0x3f4844, VID = 0x53626a, MARCO = 0x2f3331, BLANCO = 0xc9c7bd;
  const Z0 = 1.0, Z1 = 2.2, ZF = 87.0, N = 14, L = (ZF - Z1) / N;

  // two mirrored rows of terraced houses; d = distance from the outer facade
  for (const lado of [0, 1]) {
    const X = d => lado === 0 ? 1.25 + d : 23.9 - d;
    const ext = lado === 0 ? 'izq' : 'der';
    const int = lado === 0 ? 'der' : 'izq';
    const box = (d0, d1, y0, y1, z0, z1, m, c) =>
      caja(Math.min(X(d0), X(d1)), Math.max(X(d0), X(d1)), y0, y1, z0, z1, m, c);
    const muro = (d0, d1, base, t0, t1, z, m, c) =>
      cuad([X(d0), base, z], [X(d1), base, z], [X(d1), t1, z], [X(d0), t0, z], m, c);
    const falda = (d0, y0, d1, y1, z0, z1, m, c) =>
      cuad([X(d0), y0, z0], [X(d1), y1, z0], [X(d1), y1, z1], [X(d0), y0, z1], m, c);
    const banda = (d0, y0, d1, y1, h, z, m, c) =>
      cuad([X(d0), y0 - h, z], [X(d1), y1 - h, z], [X(d1), y1, z], [X(d0), y0, z], m, c);
    const vf = (d0, d1, y0, y1, z, o) =>
      ventana('frente', Math.min(X(d0), X(d1)), Math.max(X(d0), X(d1)), y0, y1, z, o);
    const top = d => d <= 3.4 ? 10.7 - (3.4 - d) * 0.647 : 10.7 - (d - 3.4) * 0.554;

    // main body of the row
    box(0.5, 9.9, 0, 7.1, Z1, ZF, 'ladrillo', LAD);
    box(0.5, 6.4, 7.1, 8.5, Z1, ZF, 'ladrillo', LAD);
    pano(int, Z1, ZF, 0, 7.1, X(9.92), 'liso', CREMA);

    // gables of the body, front and back
    for (const z of [Z1, ZF]) {
      const zz = z === Z1 ? Z1 - 0.01 : ZF + 0.01;
      muro(0, 0.5, 8.15, top(0), top(0.5), zz, 'ladrillo', LAD);
      muro(0.5, 3.4, 7.1, top(0.5), top(3.4), zz, 'ladrillo', LAD);
      muro(3.4, 9.9, 7.1, top(3.4), top(9.9), zz, 'liso', BEIGE);
    }
    pano('fondo', Math.min(X(0.5), X(9.9)), Math.max(X(0.5), X(9.9)), 0, 7.1, ZF + 0.02, 'liso', BEIGE);

    // main roof
    falda(-0.3, top(-0.3), 3.4, 10.7, Z1 - 0.15, ZF + 0.2, 'liso', CUB);
    falda(3.4, 10.7, 10.1, top(10.1), Z1 - 0.15, ZF + 0.2, 'liso', CUB);
    for (const z of [Z1 - 0.15, ZF + 0.2]) {
      banda(-0.3, top(-0.3), 3.4, 10.7, 0.3, z, 'liso', TEJA);
      banda(3.4, 10.7, 10.1, top(10.1), 0.22, z, 'liso', TEJA);
    }
    box(3.25, 3.55, 10.55, 10.78, Z1 - 0.15, ZF + 0.2, 'liso', TEJA);
    // eaves and gutters
    box(-0.3, 0.5, 8.12, 8.32, Z1 - 0.1, ZF + 0.1, 'metal', ALERO);
    box(9.85, 10.1, 6.88, 7.02, Z1, ZF + 0.1, 'metal', ALERO);

    // blank gable wall facing the street
    box(0.9, 6.4, 0, 8.7, Z0, Z1, 'liso', BEIGE);
    muro(0.9, 3.4, 8.6, 8.7, 10.35, Z0, 'liso', BEIGE);
    muro(3.4, 6.4, 8.6, 10.35, 8.7, Z0, 'liso', BEIGE);
    falda(0.75, 8.62, 3.4, 10.38, Z0 - 0.12, Z1, 'liso', TEJA);
    falda(3.4, 10.38, 6.5, 8.67, Z0 - 0.12, Z1, 'liso', TEJA);
    banda(0.75, 8.62, 3.4, 10.38, 0.2, Z0 - 0.12, 'liso', TEJA);
    banda(3.4, 10.38, 6.5, 8.67, 0.13, Z0 - 0.12, 'liso', TEJA);
    // downpipe at the edge of the wall
    box(0.92, 1.0, 0, 8.6, Z0 - 0.07, Z0, 'liso', BLANCO);

    // lower wall stepping down toward the patios
    box(7.0, 9.9, 0, 6.8, Z0, Z1, 'liso', BEIGE);
    muro(7.0, 9.9, 6.7, 8.35, 6.8, Z0, 'liso', BEIGE);
    cuad([X(7), 6.7, Z0], [X(7), 6.7, Z1], [X(7), 8.35, Z1], [X(7), 8.35, Z0], 'liso', OLIVA);
    falda(6.95, 8.4, 10.0, 6.77, Z0 - 0.1, Z1, 'liso', TEJA);
    banda(6.95, 8.4, 10.0, 6.77, 0.13, Z0 - 0.1, 'liso', TEJA);

    // recessed dark vertical slot between both walls
    muro(6.4, 7.0, 0, 8.65, 8.35, Z1 - 0.03, 'liso', OLIVA);
    vf(6.43, 6.97, 0.3, 8.1, Z1 - 0.03, { vidrio: 0x46524a, marco: OLIVA, grosor: 0.05, ny: 6 });
    // narrow windows on the brick return
    vf(0.2, 0.75, 3.6, 5.0, Z1, { vidrio: VID, marco: MARCO, grosor: 0.05 });
    vf(0.2, 0.75, 6.3, 7.7, Z1, { vidrio: VID, marco: MARCO, grosor: 0.05 });
    box(0, 0.9, 0, 0.3, Z1 - 0.04, Z1, 'concreto', 0x8d877b);

    // back gable windows
    for (const y of [3.6, 6.0]) {
      const c = X(4.6);
      ventana('fondo', c - 0.6, c + 0.6, y, y + 1.0, ZF + 0.02, { vidrio: VID, marco: MARCO });
    }

    // houses
    for (let i = 0; i < N; i++) {
      const a = Z1 + i * L;
      const b1 = a + 3.2;
      // projecting brick bay
      box(0, 0.5, 0, 8.15, a, b1, 'ladrillo', i % 2 ? LAD2 : LAD);
      const o = { vidrio: VID, marco: MARCO, nx: 2 };
      ventana(ext, a + 0.6, a + 2.6, 0.9, 2.3, X(0), { vidrio: VID, marco: MARCO });
      ventana(ext, a + 0.6, a + 2.6, 3.4, 5.0, X(0), o);
      ventana(ext, a + 0.6, a + 2.6, 6.2, 7.7, X(0), o);
      ventana(ext, b1 + 0.6, b1 + 2.2, 3.4, 5.0, X(0.5), o);
      ventana(ext, b1 + 0.6, b1 + 2.2, 6.2, 7.7, X(0.5), o);
      // entrance: door and canopy
      box(0.42, 0.5, 0, 2.2, b1 + 0.8, b1 + 1.8, 'liso', 0x4a3527);
      box(0, 0.5, 2.4, 2.55, b1, a + L, 'concreto', 0x8d877b);

      // patio side
      ventana(int, a + 0.8, a + 3.4, 0.2, 2.3, X(9.92), { vidrio: VID, marco: BLANCO });
      ventana(int, a + 0.8, a + 2.4, 3.6, 4.9, X(9.92), { vidrio: VID, marco: BLANCO });
      ventana(int, a + 3.6, a + 5.2, 3.6, 4.9, X(9.92), { vidrio: VID, marco: BLANCO });

      // tiled party wall caps across the roof
      if (i > 0) {
        const tramos = [[-0.3, 3.4], [3.4, 10.1]];
        for (const [d0, d1] of tramos) {
          const h = 0.16;
          falda(d0, top(d0) + h, d1, top(d1) + h, a - 0.17, a + 0.17, 'liso', TEJA);
          banda(d0, top(d0) + h, d1, top(d1) + h, h + 0.05, a - 0.17, 'liso', TEJA);
          banda(d0, top(d0) + h, d1, top(d1) + h, h + 0.05, a + 0.17, 'liso', TEJA);
        }
      }
    }

    // roof vents near the ridge
    for (const i of [0, 4, 8, 12]) {
      const z = Z1 + i * L + 3.6;
      box(2.5, 2.9, 9.9, 10.85, z, z + 0.4, 'metal', 0x4b4f4e);
      box(2.4, 3.0, 10.85, 11.05, z - 0.1, z + 0.5, 'metal', 0x3d4140);
    }
  }

  // patio walls between the two rows
  caja(12.48, 12.67, 0, 2.3, 1.2, ZF, 'ladrillo', LAD2);
  for (let i = 0; i <= N; i++) {
    const z = Math.min(Z1 + i * L, ZF - 0.15);
    caja(11.1, 14.05, 0, 2.3, z, z + 0.15, 'liso', CREMA);
  }
  caja(11.1, 14.05, 0, 2.5, 1.05, 1.25, 'liso', BEIGE);
}
