export const medidas = { ancho: 18.6, fondo: 31.1, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8623f, JOINT = 0x7c452c, BLACK = 0x1d2025, SEAM = 0x3a3f47;
  const GLASS = 0xa9b6ba, FRAME = 0xd6d8d8, SHOP = 0x1b2227, ALU = 0x9a9ea1;
  const X0 = 4, X1 = 18.2, TOP = 20.1, ROOF = 19.2, ZM = 12;

  // ---------- Ground floor of the tower (recessed) ----------
  caja(X0, 15.2, 0, 3.4, 0.9, ZM, 'liso', BLACK);
  caja(15.2, 17.4, 0, 3.4, 1.8, ZM, 'liso', BLACK);
  caja(X0, 4.5, 0, 3.4, 0.06, 0.9, 'liso', BLACK);
  caja(7.7, 8.5, 0, 3.4, 0.2, 0.9, 'liso', BLACK);
  caja(14.5, 15.2, 0, 3.4, 0.2, 1.8, 'liso', BLACK);
  // pale soffit line under the overhang
  caja(X0, X1, 3.38, 3.47, -0.06, 1.8, 'liso', 0xb9b9b4);

  // shopfronts
  ventana('frente', 4.55, 7.65, 0.12, 3.2, 0.9, {vidrio: SHOP, marco: ALU, nx: 2, ny: 1});
  ventana('frente', 8.55, 14.45, 0.12, 3.2, 0.9, {vidrio: SHOP, marco: ALU, nx: 4, ny: 1});
  ventana('frente', 15.25, 17.35, 0.55, 3.2, 1.8, {vidrio: SHOP, marco: ALU, nx: 2, ny: 1});
  ventana('der', 1.9, 10.5, 0.55, 3.2, 17.4, {vidrio: SHOP, marco: ALU, nx: 5, ny: 1});
  aviso('frente', 5.0, 7.2, 2.35, 2.7, 0.81, 'BOMBAY LOUNGE', {fondo: SHOP, tinta: 0x8d9296});
  aviso('frente', 10.7, 12.9, 2.1, 2.7, 0.81, 'CAMACHOS', {fondo: SHOP, tinta: 0xc8a98f});

  // black stone planter wrapping the right corner
  caja(14.8, 18.5, 0, 0.55, -0.9, 1.8, 'liso', 0x24272b);
  caja(17.4, 18.5, 0, 0.55, 1.8, 11.5, 'liso', 0x24272b);

  // ---------- Tower, front block ----------
  caja(X0, X1 - 0.04, 3.4, 4.0, 0.06, ZM, 'liso', BLACK);
  caja(X0, X1 - 0.04, 4.0, ROOF, 0.06, ZM, 'ladrillo', BRICK);
  // ---------- Tower, rear block ----------
  caja(4.12, 18.48, 0, 3.4, ZM, 30.66, 'liso', BLACK);
  caja(4.12, 18.48, 3.4, ROOF, ZM, 30.66, 'ladrillo', BRICK);

  // parapets
  caja(X0, X1 - 0.04, ROOF, TOP, 0.06, 0.31, 'ladrillo', BRICK);
  caja(X0, X0 + 0.25, ROOF, TOP, 0.31, ZM, 'ladrillo', BRICK);
  caja(X1 - 0.29, X1 - 0.04, ROOF, TOP, 0.31, ZM, 'ladrillo', BRICK);
  caja(4.12, 4.37, ROOF, TOP, ZM, 30.66, 'ladrillo', BRICK);
  caja(18.23, 18.48, ROOF, TOP, ZM, 30.66, 'ladrillo', BRICK);
  caja(4.37, 18.23, ROOF, TOP, 30.41, 30.66, 'ladrillo', BRICK);
  techo(X0 + 0.25, X1 - 0.29, 0.31, ZM, ROOF + 0.02, 'concreto', 0x8f8a83);
  techo(4.37, 18.23, ZM, 30.41, ROOF + 0.02, 'concreto', 0x8f8a83);

  // ---------- Black diagonal cladding, main facade ----------
  const diagX = (y) => y <= 4 ? X0 : X0 + (y - 4) / (TOP - 4) * (X1 - X0);
  const diagY = (x) => 4 + (x - X0) / (X1 - X0) * (TOP - 4);
  cuad([X0, 3.4, 0.04], [X1, 3.4, 0.04], [X1, TOP, 0.04], [X0, 4.0, 0.04], 'liso', BLACK);
  // stone panel joints
  for (let y = 4.5; y < 19.6; y += 1.0) {
    const xa = diagX(y + 0.03);
    if (X1 - xa > 0.2) pano('frente', xa, X1, y, y + 0.025, 0.02, 'liso', SEAM);
  }
  for (let x = X0 + 0.7; x < X1 - 0.1; x += 1.183) {
    pano('frente', x, x + 0.025, 3.48, diagY(x), 0.02, 'liso', SEAM);
  }
  // brick control joints at every floor and between bays
  for (let j = 0; j < 5; j++) {
    const y = 7.05 + j * 3;
    const xb = diagX(y);
    pano('frente', X0, xb, y, y + 0.03, 0.03, 'liso', JOINT);
  }
  for (let i = 0; i < 4; i++) {
    const x = 4.85 + i * 3.55;
    pano('frente', x, x + 0.025, diagY(x + 0.03), TOP, 0.03, 'liso', JOINT);
  }

  // ---------- Black diagonal cladding, right side ----------
  cuad([X1, 3.4, 0.04], [X1, 3.4, ZM], [X1, 8.5, ZM], [X1, TOP, 0.04], 'liso', BLACK);
  for (let y = 4.5; y < 19.6; y += 1.0) {
    const zb = Math.min(ZM, ZM * (TOP - y - 0.03) / (TOP - 8.5));
    if (zb > 0.3) pano('der', 0.06, zb, y, y + 0.025, X1 + 0.02, 'liso', SEAM);
  }
  for (let z = 1.2; z < ZM; z += 1.2) {
    pano('der', z, z + 0.025, 3.48, TOP - z / ZM * (TOP - 8.5) - 0.05, X1 + 0.02, 'liso', SEAM);
  }

  // ---------- Hotel windows: 4 bays x 5 floors ----------
  for (let j = 0; j < 5; j++) {
    const y0 = 4.7 + j * 3, y1 = y0 + 1.85;
    for (let i = 0; i < 4; i++) {
      const a = 5.05 + i * 3.55, b = a + 2.05;
      // fixed pane plus narrow opening sash on the right
      ventana('frente', a, b - 0.42, y0, y1, 0, {vidrio: GLASS, marco: FRAME, grosor: 0.06});
      ventana('frente', b - 0.42, b, y0, y1, 0, {vidrio: GLASS, marco: FRAME, grosor: 0.09, saliente: 0.1});
    }
  }

  // ---------- Right side: rooftop sign and rear windows ----------
  caja(X1 - 0.05, X1 + 0.18, 16.5, 18.5, 5.4, 7.2, 'metal', 0x8e1f2b);
  aviso('der', 5.5, 7.1, 16.7, 18.3, X1 + 0.2, 'BW', {fondo: 0x9c2230, tinta: 0xffffff});
  caja(X1 - 0.05, X1 + 0.12, 16.6, 18.4, 7.4, 11.2, 'liso', BRICK);
  aviso('der', 7.45, 11.15, 17.3, 18.35, X1 + 0.14, 'Best Western', {fondo: BRICK, tinta: 0x24262b});
  aviso('der', 8.3, 10.3, 16.65, 17.25, X1 + 0.14, 'PLUS', {fondo: 0x9c2230, tinta: 0xffffff});

  pano('der', ZM, 14, 3.4, 8.5, 18.49, 'liso', BLACK);
  for (let j = 0; j < 5; j++) {
    const y0 = 4.7 + j * 3, y1 = y0 + 1.85;
    for (let i = 0; i < 5; i++) {
      const z = 14.4 + i * 3.3;
      ventana('der', z, z + 1.5, y0, y1, 18.5, {vidrio: GLASS, marco: FRAME, nx: 2});
    }
    pano('der', ZM, 30.66, y0 + 2.35, y0 + 2.38, 18.49, 'liso', JOINT);
    // back facade
    for (let i = 0; i < 4; i++) {
      const x = 5.2 + i * 3.5;
      ventana('fondo', x, x + 1.9, y0, y1, 30.67, {vidrio: GLASS, marco: FRAME, nx: 2});
    }
    // courtyard side, above the low wing
    if (j > 0) {
      for (let i = 0; i < 4; i++) {
        const z = 15.2 + i * 3.3;
        ventana('izq', z, z + 1.2, y0, y1, 4.11, {vidrio: GLASS, marco: FRAME});
      }
    }
    pano('izq', 0.06, ZM, y0 + 2.35, y0 + 2.38, X0 - 0.01 + 0.005, 'liso', JOINT);
  }
  ventana('fondo', 9.6, 12.6, 0.05, 2.7, 30.67, {vidrio: SHOP, marco: ALU, nx: 2});

  // ---------- Low entrance wing with the hotel sign ----------
  caja(0, 4, 3.3, 4.0, 5.3, 14, 'liso', BLACK);
  caja(0, 4, 4.0, 7.2, 5.3, 14, 'ladrillo', BRICK);
  caja(0, 4, 0, 3.3, 9.5, 14, 'liso', 0x25262a);
  caja(0, 4, 0, 4.0, 14, 28.85, 'ladrillo', BRICK);
  techo(0, 4, 5.3, 14, 7.22, 'concreto', 0x8f8a83);
  techo(0, 4, 14, 28.85, 4.02, 'concreto', 0x8f8a83);
  // recessed vehicle and lobby entrance
  ventana('frente', 0.3, 3.7, 0.05, 2.7, 9.5, {vidrio: SHOP, marco: 0x4a4d50, nx: 4});
  pano('frente', 0, 4, 3.98, 4.02, 5.28, 'liso', SEAM);
  for (let i = 1; i < 4; i++) pano('frente', i, i + 0.025, 3.32, 3.98, 5.28, 'liso', SEAM);
  caja(0.02, 1.6, 2.98, 3.32, 5.32, 5.4, 'liso', 0x2f86c5);
  aviso('frente', 0.02, 1.6, 2.99, 3.3, 5.3, 'Bienvenidos', {fondo: 0x2f86c5, tinta: 0xffffff});

  // Best Western logo: red diamond and lettering
  cuad([0.72, 5.02, 5.27], [1.4, 5.7, 5.27], [0.72, 6.38, 5.27], [0.04, 5.7, 5.27], 'metal', 0xc9c4c2);
  cuad([0.72, 5.1, 5.24], [1.32, 5.7, 5.24], [0.72, 6.3, 5.24], [0.12, 5.7, 5.24], 'liso', 0x9c2230);
  aviso('frente', 0.42, 1.02, 5.5, 5.9, 5.21, 'BW', {fondo: 0x9c2230, tinta: 0xffffff});
  aviso('frente', 1.85, 2.95, 6.05, 6.5, 5.26, 'Best', {fondo: BRICK, tinta: 0x24262b});
  aviso('frente', 1.48, 3.4, 5.58, 6.05, 5.26, 'Western', {fondo: BRICK, tinta: 0x24262b});
  aviso('frente', 1.85, 3.1, 5.15, 5.55, 5.26, 'PLUS', {fondo: 0x9c2230, tinta: 0xf2e6e4});
  aviso('frente', 1.4, 3.4, 4.68, 5.02, 5.26, '93 Park Hotel', {fondo: BRICK, tinta: 0x24262b});

  // ---------- Roof-level footbridge to the neighbouring tower ----------
  caja(0, 4.05, 18.9, 20.0, 9.2, 11.4, 'liso', 0x24262b);
  baranda('frente', 0, 4, 20.0, 9.25, {alto: 1.1, color: ALU, vidrio: 0xb9cdd0});
  baranda('fondo', 0, 4, 20.0, 11.35, {alto: 1.1, color: ALU, vidrio: 0xb9cdd0});

  // ---------- Roof: glass balustrade, terrace pergola, lift core ----------
  baranda('frente', X0 + 0.1, X1 - 0.15, TOP, 0.2, {alto: 0.35, color: ALU, vidrio: 0xb9cdd0});
  const WOOD = 0x4b3b31;
  for (let i = 0; i < 5; i++) {
    const x = 6.8 + i * 2.1;
    caja(x, x + 0.14, ROOF, 22.2, 1.1, 1.24, 'metal', WOOD);
    caja(x, x + 0.14, ROOF, 22.2, 5.0, 5.14, 'metal', WOOD);
  }
  caja(6.6, 15.5, 22.1, 22.3, 1.08, 1.26, 'metal', WOOD);
  caja(6.6, 15.5, 22.1, 22.3, 4.98, 5.16, 'metal', WOOD);
  for (let i = 0; i <= 18; i++) {
    const x = 6.6 + i * 0.49;
    caja(x, x + 0.08, 22.3, 22.5, 0.7, 5.5, 'metal', WOOD);
  }
  caja(6.6, 15.5, 22.5, 22.55, 0.7, 5.5, 'liso', 0xc9c8bf);

  caja(9, 14, ROOF, 22.2, 16, 21, 'ladrillo', BRICK);
  techo(9, 14, 16, 21, 22.22, 'concreto', 0x8f8a83);
  pano('frente', 11, 12, ROOF + 0.02, 21.4, 15.98, 'metal', 0x55585b);
}
