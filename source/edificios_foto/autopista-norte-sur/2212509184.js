export const medidas = { ancho: 4.0, fondo: 9.6, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1f4fae, AZUL_CLARO = 0x2b60c2, AZUL_OSC = 0x173c88;
  const ACERO = 0x2f3a42, TEJA = 0x4a565c, TEJA_OSC = 0x353f45;
  const OSCURO = 0x1c2226, VIDRIO = 0x2a353c, ZOCALO = 0x85827b;

  const X0 = 0.15, X1 = 3.85, Z0 = 0.05, Z1 = 9.45;
  const H = 4.2;            // top of the blue sheet wall
  const HC = 5.28;          // top of the recessed dark band
  const RZ0 = -0.75, RZ1 = 9.6;
  const yr = x => 5.62 - 0.075 * x; // roof underside, falling to the right

  // Main volumes
  caja(X0, X1, 0, H, Z0, Z1, 'metal', AZUL);
  caja(X0 - 0.05, X1 + 0.05, 0, 0.3, Z0 - 0.05, Z1 + 0.05, 'concreto', ZOCALO);
  caja(X0 + 0.2, X1 - 0.2, H, HC, Z0 + 0.25, Z1 - 0.2, 'liso', OSCURO);

  // Corrugated sheet ribs
  const nf = 16;
  for (let i = 0; i < nf; i++) {
    const x = X0 + 0.06 + i * (X1 - X0 - 0.18) / (nf - 1);
    const c = i % 4 === 0 ? AZUL_OSC : AZUL_CLARO;
    caja(x, x + 0.06, 0.3, H - 0.08, Z0 - 0.035, Z0 + 0.01, 'metal', c);
    caja(x, x + 0.06, 0.3, H - 0.08, Z1 - 0.01, Z1 + 0.035, 'metal', c);
  }
  const nl = 34;
  for (let i = 0; i < nl; i++) {
    const z = Z0 + 0.08 + i * (Z1 - Z0 - 0.22) / (nl - 1);
    const c = i % 4 === 0 ? AZUL_OSC : AZUL_CLARO;
    caja(X0 - 0.035, X0 + 0.01, 0.3, H - 0.08, z, z + 0.06, 'metal', c);
    caja(X1 - 0.01, X1 + 0.035, 0.3, H - 0.08, z, z + 0.06, 'metal', c);
  }

  // Cap rail on the sheet wall
  caja(X0 - 0.05, X1 + 0.05, H - 0.08, H + 0.04, Z0 - 0.05, Z0 + 0.12, 'metal', AZUL_OSC);
  caja(X0 - 0.05, X1 + 0.05, H - 0.08, H + 0.04, Z1 - 0.12, Z1 + 0.05, 'metal', AZUL_OSC);
  caja(X0 - 0.05, X0 + 0.12, H - 0.08, H + 0.04, Z0, Z1, 'metal', AZUL_OSC);
  caja(X1 - 0.12, X1 + 0.05, H - 0.08, H + 0.04, Z0, Z1, 'metal', AZUL_OSC);

  // Recessed dark glazed band below the roof
  const op = { vidrio: VIDRIO, marco: ACERO, grosor: 0.05, saliente: 0.04 };
  rejilla(X0 + 0.22, X1 - 0.22, H + 0.05, HC - 0.03, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z0 + 0.25, op);
    ventana('fondo', a0, a1, y0, y1, Z1 - 0.2, op);
  }, { margenX: 0.03, margenY: 0.02 });
  rejilla(Z0 + 0.3, Z1 - 0.25, H + 0.05, HC - 0.03, 6, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, X0 + 0.2, op);
    ventana('der', a0, a1, y0, y1, X1 - 0.2, op);
  }, { margenX: 0.04, margenY: 0.02 });

  // Steel posts carrying the roof
  const xs = [X0 + 0.02, 1.34, 2.56, X1 - 0.12];
  for (const x of xs) {
    caja(x, x + 0.1, H, yr(x + 0.1), Z0 + 0.02, Z0 + 0.12, 'metal', ACERO);
    caja(x, x + 0.1, H, yr(x + 0.1), Z1 - 0.12, Z1 - 0.02, 'metal', ACERO);
  }
  for (let i = 1; i < 6; i++) {
    const z = Z0 + i * (Z1 - Z0) / 6;
    caja(xs[0], xs[0] + 0.1, H, yr(xs[0] + 0.1), z - 0.05, z + 0.05, 'metal', ACERO);
    caja(xs[3], xs[3] + 0.1, H, yr(xs[3] + 0.1), z - 0.05, z + 0.05, 'metal', ACERO);
  }

  // Open truss: lower chord and diagonals, front and back
  for (const z of [Z0 + 0.06, Z1 - 0.06]) {
    caja(X0 + 0.02, X1 - 0.02, 4.78, 4.85, z - 0.03, z + 0.03, 'metal', ACERO);
    for (let i = 0; i < 6; i++) {
      const a = X0 + 0.07 + i * 0.59, b = a + 0.59;
      const ya = i % 2 ? yr(a) : 4.82, yb = i % 2 ? 4.82 : yr(b);
      cuad([a, ya - 0.05, z], [b, yb - 0.05, z], [b, yb, z], [a, ya, z], 'metal', ACERO);
    }
  }

  // Sloped roof: underside, top and edges
  const g = 0.14;
  const A = yr(0), B = yr(4);
  cuad([0, A, RZ0], [4, B, RZ0], [4, B, RZ1], [0, A, RZ1], 'metal', TEJA_OSC);
  cuad([0, A + g, RZ0], [4, B + g, RZ0], [4, B + g, RZ1], [0, A + g, RZ1], 'metal', TEJA);
  cuad([0, A, RZ0], [4, B, RZ0], [4, B + g, RZ0], [0, A + g, RZ0], 'metal', TEJA);
  cuad([0, A, RZ1], [4, B, RZ1], [4, B + g, RZ1], [0, A + g, RZ1], 'metal', TEJA);
  cuad([0, A, RZ0], [0, A, RZ1], [0, A + g, RZ1], [0, A + g, RZ0], 'metal', TEJA);
  cuad([4, B, RZ0], [4, B, RZ1], [4, B + g, RZ1], [4, B + g, RZ0], 'metal', TEJA);

  // Purlins visible under the eaves
  for (let i = 0; i < 12; i++) {
    const z = i < 3 ? RZ0 + 0.12 + i * 0.27 : 0.9 + (i - 3) * 1.05;
    cuad([0.03, yr(0.03) - 0.1, z], [3.97, yr(3.97) - 0.1, z],
         [3.97, yr(3.97), z], [0.03, yr(0.03), z], 'metal', ACERO);
    cuad([0.03, yr(0.03) - 0.1, z], [3.97, yr(3.97) - 0.1, z],
         [3.97, yr(3.97) - 0.1, z + 0.06], [0.03, yr(0.03) - 0.1, z + 0.06], 'metal', 0x65727a);
  }

  // Eave brackets tying the overhang to the posts
  for (const x of xs) {
    const y = yr(x + 0.1);
    caja(x + 0.02, x + 0.08, y - 0.12, y, RZ0 + 0.05, Z0 + 0.1, 'metal', ACERO);
  }

  // Raised seams of the roofing sheets, following the slope
  for (let i = 0; i <= 26; i++) {
    const z = RZ0 + 0.05 + i * (RZ1 - RZ0 - 0.1) / 26;
    const h = 0.035;
    cuad([0, A + g, z - 0.04], [4, B + g, z - 0.04],
         [4, B + g + h, z], [0, A + g + h, z], 'metal', TEJA_OSC);
    cuad([0, A + g + h, z], [4, B + g + h, z],
         [4, B + g, z + 0.04], [0, A + g, z + 0.04], 'metal', 0x5b686e);
  }

  // Plain service door on the back
  caja(1.45, 2.55, 0.05, 2.3, Z1, Z1 + 0.07, 'metal', AZUL_OSC);
  caja(2.35, 2.42, 1.05, 1.2, Z1 + 0.06, Z1 + 0.11, 'metal', 0xb0b5b8);
}
