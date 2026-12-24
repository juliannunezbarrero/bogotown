export const medidas = { ancho: 25.1, fondo: 101.1, alto: 8.06 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8623f, BRICK2 = 0x96543a, GREEN = 0x647b6b, DKGREEN = 0x3c5145;
  const CREAM = 0xd8cca6, WHITE = 0xe4e4de, DARK = 0x2e3634, CURTAIN = 0xb9c2c4, GLASS = 0x46535a;
  const Z0 = 0.3, Z1 = 100.9, N = 16, W = (Z1 - Z0) / N, T = 0.35;
  const D = 9.2, EAVE = 5.3, SL = 2.4 / 4.6, UR = 4.6, PAR = 0.35, PRO = 0.55;
  const roofY = u => EAVE + SL * (u <= UR ? u : D - u);

  function row(outer, s, cOut, cIn, first) {
    const X = u => outer + s * u;
    const box = (u0, u1, y0, y1, z0, z1, m, c) =>
      caja(Math.min(X(u0), X(u1)), Math.max(X(u0), X(u1)), y0, y1, z0, z1, m, c);

    // Main two-storey volume
    box(0, D, 0, EAVE, Z0, Z1, 'ladrillo', BRICK);

    // Party walls and gable ends, rising above the roof
    function partyWall(z0, z1) {
      box(-PRO, 0, 0, EAVE, z0, z1, 'ladrillo', BRICK2);
      const ya = roofY(-PRO) + PAR, yr = roofY(UR) + PAR, yb = roofY(D) + PAR;
      for (const z of [z0, z1]) {
        cuad([X(-PRO), EAVE, z], [X(UR), EAVE, z], [X(UR), yr, z], [X(-PRO), ya, z], 'ladrillo', BRICK);
        cuad([X(UR), EAVE, z], [X(D), EAVE, z], [X(D), yb, z], [X(UR), yr, z], 'ladrillo', BRICK);
      }
      cuad([X(-PRO), ya, z0], [X(UR), yr, z0], [X(UR), yr, z1], [X(-PRO), ya, z1], 'ladrillo', BRICK2);
      cuad([X(UR), yr, z0], [X(D), yb, z0], [X(D), yb, z1], [X(UR), yr, z1], 'ladrillo', BRICK2);
      cuad([X(-PRO), EAVE, z0], [X(-PRO), EAVE, z1], [X(-PRO), ya, z1], [X(-PRO), ya, z0], 'ladrillo', BRICK2);
      cuad([X(D), EAVE, z0], [X(D), EAVE, z1], [X(D), yb, z1], [X(D), yb, z0], 'ladrillo', BRICK2);
    }

    for (let i = 0; i < N; i++) {
      const z = Z0 + i * W, a = z + T, b = z + W;
      partyWall(z, a);

      // Pitched green roof
      cuad([X(-0.45), roofY(-0.45), a], [X(-0.45), roofY(-0.45), b], [X(UR), roofY(UR), b], [X(UR), roofY(UR), a], 'liso', GREEN);
      cuad([X(UR), roofY(UR), a], [X(UR), roofY(UR), b], [X(D), roofY(D), b], [X(D), roofY(D), a], 'liso', GREEN);
      box(-0.5, -0.4, 4.88, 5.1, a, b, 'metal', DKGREEN);

      // Skylights near the ridge
      if (i % 3 !== 2) {
        for (const q of [1.5, 3.6]) {
          cuad([X(2.7), roofY(2.7) + 0.04, z + q], [X(2.7), roofY(2.7) + 0.04, z + q + 0.9],
               [X(3.9), roofY(3.9) + 0.04, z + q + 0.9], [X(3.9), roofY(3.9) + 0.04, z + q], 'vidrio', 0xa9b8b4);
        }
      }

      // Street side of each house
      const p = X(0);
      box(-0.1, 0, 0, EAVE - 0.25, a, z + 1.35, 'liso', CREAM);
      pano(cOut, z + 0.42, z + 1.28, 0, 2.15, X(-0.12), 'liso', i % 2 ? 0x5a4030 : DKGREEN);
      ventana(cOut, z + 1.5, z + 3.5, 3.15, 4.65, p, { vidrio: GLASS, marco: DARK, nx: 2 });
      ventana(cOut, z + 1.5, z + 3.5, 0.75, 2.2, p, { vidrio: CURTAIN, marco: WHITE, nx: 2 });
      box(-0.25, 0, 0, EAVE - 0.2, z + 3.65, z + 4.15, 'ladrillo', BRICK2);
      ventana(cOut, z + 4.35, z + 5.9, 3.15, 4.65, p, { vidrio: i % 3 === 1 ? GLASS : CURTAIN, marco: WHITE, nx: 2 });
      ventana(cOut, z + 4.35, z + 5.9, 0.75, 2.2, p, { vidrio: CURTAIN, marco: WHITE });

      // Inner courtyard side
      const q = X(D);
      ventana(cIn, z + 1.2, z + 2.8, 3.2, 4.5, q, { vidrio: GLASS, marco: WHITE });
      ventana(cIn, z + 3.9, z + 5.3, 3.2, 4.5, q, { vidrio: GLASS, marco: WHITE });
      pano(cIn, z + 1.2, z + 3.2, 0.1, 2.2, X(D + 0.02), 'vidrio', GLASS);
    }
    partyWall(Z1 - T, Z1);

    // Gable to the main street: green vertical strip with narrow glazing
    const c = X(UR - 0.5);
    caja(c - 0.5, c + 0.5, 0, 7.1, Z0 - 0.05, Z0, 'liso', DKGREEN);
    ventana('frente', c - 0.32, c + 0.32, 0.7, 2.3, Z0 - 0.05, { vidrio: GLASS, marco: DARK, saliente: 0.04 });
    ventana('frente', c - 0.32, c + 0.32, 3.1, 4.9, Z0 - 0.05, { vidrio: GLASS, marco: DARK, saliente: 0.04, ny: 2 });
    ventana('frente', c - 0.32, c + 0.32, 5.4, 6.6, Z0 - 0.05, { vidrio: GLASS, marco: DARK, saliente: 0.04 });
    if (!first) {
      const m = X(2.2);
      ventana('frente', m - 0.95, m + 0.95, 3.5, 4.95, Z0, { vidrio: CURTAIN, marco: WHITE, nx: 2 });
      ventana('frente', m - 0.95, m + 0.95, 0.8, 2.2, Z0, { vidrio: GLASS, marco: WHITE, nx: 2 });
    }

    // Rear gable
    const r = X(UR);
    ventana('fondo', r - 0.45, r + 0.45, 3.1, 4.9, Z1, { vidrio: GLASS, marco: DARK, ny: 2 });
    ventana('fondo', r - 0.45, r + 0.45, 0.8, 2.2, Z1, { vidrio: GLASS, marco: DARK });
  }

  row(1.6, 1, 'izq', 'der', true);
  row(23.5, -1, 'der', 'izq', false);

  // Low walls closing and dividing the patios between the two rows
  const xa = 1.6 + D, xb = 23.5 - D;
  for (let i = 0; i <= N; i++) {
    const z = i === N ? Z1 - 0.2 : Z0 + i * W;
    caja(xa, xb, 0, 2.4, z, z + 0.2, 'ladrillo', BRICK2);
  }
  caja((xa + xb) / 2 - 0.1, (xa + xb) / 2 + 0.1, 0, 2.4, Z0 + 0.2, Z1 - 0.2, 'ladrillo', BRICK2);
  techo(xa, xb, Z0, Z1, 0.04, 'concreto', 0x9a958a);
  caja(xa, xb, 2.4, 2.5, Z0 - 0.03, Z0 + 0.23, 'concreto', 0xb9b09a);
}
