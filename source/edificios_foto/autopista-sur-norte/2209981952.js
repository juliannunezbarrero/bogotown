// NOTE: the building itself is not visible in any of the five photos: trees, vehicles and
// the painted boxes hide everything between the marks. Only the lot size (7.1 x 10 m) is known.
// This is an INFERRED design: a low one-storey rural house, consistent with nothing
// showing above the trees. Openings, colours, roof shape and heights are assumptions.
export const medidas = { ancho: 7.1, fondo: 10.0, alto: 4.38 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xe4dfd0, ZOCALO = 0x8a8378, TEJA = 0x99583f, TEJA2 = 0x874a35;
  const MADERA = 0x5d4632, MARCO = 0xf1eee6, VIDRIO = 0x35434a, GRIS = 0xa39d92;

  const X0 = 0.3, X1 = 6.8, Z1 = 9.6, H = 2.75;   // walls
  const RX0 = 0, RX1 = 7.1, RZ0 = -0.5, RZ1 = 10; // roof edges
  const ZC = 4.8, YC = 4.2, M = (YC - H) / ZC, T = 0.1;
  const yr = (z) => YC - Math.abs(z - ZC) * M;    // underside of the roof

  // Main volume
  caja(X0, X1, 0, H, 0, Z1, 'liso', MURO);

  // Gable walls
  for (const x of [X0, X1]) {
    cuad([x, H, ZC], [x, H, 0], [x, YC, ZC], [x, H, Z1], 'liso', MURO);
  }

  // Plinth, interrupted at the front door
  const DX0 = 3.05, DX1 = 4.05;
  caja(X0 - 0.04, DX0 - 0.1, 0, 0.35, -0.04, 0.02, 'concreto', ZOCALO);
  caja(DX1 + 0.1, X1 + 0.04, 0, 0.35, -0.04, 0.02, 'concreto', ZOCALO);
  caja(X0 - 0.04, X0 + 0.02, 0, 0.35, 0, Z1, 'concreto', ZOCALO);
  caja(X1 - 0.02, X1 + 0.04, 0, 0.35, 0, Z1, 'concreto', ZOCALO);

  // Two-slope roof: top surface, soffit and edges
  for (const ze of [RZ0, RZ1]) {
    const ye = yr(ze);
    cuad([RX0, ye + T, ze], [RX1, ye + T, ze], [RX1, YC + T, ZC], [RX0, YC + T, ZC], 'liso', TEJA);
    cuad([RX0, ye, ze], [RX1, ye, ze], [RX1, YC, ZC], [RX0, YC, ZC], 'liso', MADERA);
    cuad([RX0, ye, ze], [RX1, ye, ze], [RX1, ye + T, ze], [RX0, ye + T, ze], 'liso', MADERA);
    for (const x of [RX0, RX1]) {
      cuad([x, ye, ze], [x, YC, ZC], [x, YC + T, ZC], [x, ye + T, ze], 'liso', MADERA);
    }
    // Rows of clay tiles
    const n = 24, w = (RX1 - RX0) / n;
    for (let i = 0; i < n; i++) {
      const a = RX0 + i * w + w * 0.2, b = RX0 + (i + 1) * w - w * 0.2, c = (a + b) / 2;
      const yb = ye + T, yt = YC + T, r = 0.05;
      cuad([a, yb, ze], [c, yb + r, ze], [c, yt + r, ZC], [a, yt, ZC], 'liso', TEJA2);
      cuad([c, yb + r, ze], [b, yb, ze], [b, yt, ZC], [c, yt + r, ZC], 'liso', TEJA);
    }
  }
  // Ridge cap
  caja(RX0, RX1, YC, 4.38, ZC - 0.13, ZC + 0.13, 'liso', TEJA2);

  // Rafter ends under the front and back eaves
  for (let i = 0; i < 9; i++) {
    const x = 0.45 + i * 0.765;
    caja(x, x + 0.08, 2.55, 2.68, -0.38, 0.02, 'liso', MADERA);
    caja(x, x + 0.08, 2.55, 2.68, Z1 - 0.02, Z1 + 0.3, 'liso', MADERA);
  }

  // Main facade: central door and two windows
  caja(DX0 - 0.1, DX1 + 0.1, 0, 2.25, -0.05, 0.02, 'liso', MARCO);
  caja(DX0, DX1, 0.12, 2.15, -0.08, 0.02, 'liso', MADERA);
  ventana('frente', DX0 + 0.25, DX1 - 0.25, 1.45, 1.95, -0.08, {vidrio: VIDRIO, marco: MADERA, grosor: 0.05, saliente: 0.03});
  caja(DX1 - 0.16, DX1 - 0.1, 1.0, 1.14, -0.12, -0.07, 'metal', 0xb8b4a8);
  caja(DX0 - 0.25, DX1 + 0.25, 0, 0.12, -0.45, 0.02, 'concreto', GRIS);

  for (const a of [0.85, 4.65]) {
    ventana('frente', a, a + 1.6, 0.95, 2.15, 0, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 2});
    caja(a - 0.08, a + 1.68, 0.85, 0.95, -0.12, 0.02, 'concreto', GRIS);
  }

  // Side facades
  for (const z of [1.5, 4.2, 7.0]) {
    ventana('izq', z, z + 1.2, 1.05, 2.15, X0, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    caja(X0 - 0.1, X0 + 0.02, 0.96, 1.05, z - 0.06, z + 1.26, 'concreto', GRIS);
  }
  for (const z of [1.5, 7.0]) {
    ventana('der', z, z + 1.2, 1.05, 2.15, X1, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    caja(X1 - 0.02, X1 + 0.1, 0.96, 1.05, z - 0.06, z + 1.26, 'concreto', GRIS);
  }
  ventana('der', 4.5, 5.1, 1.55, 2.15, X1, {vidrio: VIDRIO, marco: MARCO});

  // Back: service door and windows
  caja(1.0, 1.9, 0, 2.1, Z1 - 0.02, Z1 + 0.05, 'metal', 0x6d7470);
  ventana('fondo', 2.6, 3.8, 1.05, 2.15, Z1, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('fondo', 4.8, 6.0, 1.05, 2.15, Z1, {vidrio: VIDRIO, marco: MARCO, nx: 2});
}
