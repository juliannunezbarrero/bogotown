export const medidas = { ancho: 5.1, fondo: 9.1, alto: 3.76 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Small single-storey shed: beige walls, light sheet-metal gable roof
  const MURO = 0xb3a78f, FRANJA = 0x9c917b, ZOCALO = 0x86827a;
  const CUBIERTA = 0xc9ccca, NERVIO = 0xb2b6b5, REMATE = 0xdadcd9;
  const MARCO = 0x5c5f5e, VIDRIO = 0x39444a, PUERTA = 0x656a69;

  const X0 = 0.12, X1 = 4.98, Z0 = 0, Z1 = 8.9;
  const ZC = 4.45, YA = 2.85, YC = 3.68, ZF = -0.2, ZB = 9.1;

  // Main volume
  caja(X0, X1, 0, 2.88, Z0, Z1, 'liso', MURO);

  // Concrete plinth on all four sides
  caja(X0 - 0.04, X1 + 0.04, 0, 0.35, -0.04, Z1 + 0.04, 'concreto', ZOCALO);

  // Side gables
  for (const x of [X0, X1]) {
    cuad([x, 2.88, Z0], [x, YC - 0.01, ZC], [x, 2.88, Z1], [x, 2.7, ZC], 'liso', MURO);
  }

  // Horizontal cladding joints
  for (const y of [2.45, 2.65]) {
    pano('frente', X0, X1, y, y + 0.03, -0.008, 'liso', FRANJA);
    pano('fondo', X0, X1, y, y + 0.03, Z1 + 0.008, 'liso', FRANJA);
    pano('izq', Z0, Z1, y, y + 0.03, X0 - 0.008, 'liso', FRANJA);
    pano('der', Z0, Z1, y, y + 0.03, X1 + 0.008, 'liso', FRANJA);
  }

  // Corner posts and side pilasters
  for (const z of [0, 2.95, 5.85, 8.8]) {
    caja(X0 - 0.05, X0 + 0.05, 0, 2.86, z, z + 0.1, 'metal', FRANJA);
    caja(X1 - 0.05, X1 + 0.05, 0, 2.86, z, z + 0.1, 'metal', FRANJA);
  }

  // Gable roof with eaves
  inclinado(0, 5.1, YA, ZF, YC, ZC, 'metal', CUBIERTA);
  inclinado(0, 5.1, YC, ZC, YA, ZB, 'metal', CUBIERTA);
  for (let i = 0; i <= 16; i++) {
    const x = 0.02 + i * (5.02 / 16);
    inclinado(x, x + 0.04, YA + 0.015, ZF, YC + 0.015, ZC, 'metal', NERVIO);
    inclinado(x, x + 0.04, YC + 0.015, ZC, YA + 0.015, ZB, 'metal', NERVIO);
  }
  caja(0, 5.1, YC - 0.05, 3.76, ZC - 0.14, ZC + 0.14, 'metal', REMATE);

  // Eave fascias and soffits, connected to the walls
  caja(0, 5.1, 2.72, 2.86, ZF, ZF + 0.05, 'metal', REMATE);
  caja(0, 5.1, 2.72, 2.86, ZB - 0.05, ZB, 'metal', REMATE);
  caja(0, 5.1, 2.72, 2.76, ZF, 0.02, 'metal', NERVIO);
  caja(0, 5.1, 2.72, 2.76, Z1 - 0.02, ZB, 'metal', NERVIO);

  // Sloped verge trims
  for (const x of [0, 5.1]) {
    cuad([x, YA - 0.12, ZF], [x, YA, ZF], [x, YC, ZC], [x, YC - 0.12, ZC], 'metal', REMATE);
    cuad([x, YC - 0.12, ZC], [x, YC, ZC], [x, YA, ZB], [x, YA - 0.12, ZB], 'metal', REMATE);
  }

  // Main facade: metal door and wide window
  caja(0.5, 1.6, 0, 2.25, -0.06, 0.02, 'metal', MARCO);
  pano('frente', 0.58, 1.52, 0.05, 2.17, -0.07, 'metal', PUERTA);
  ventana('frente', 0.75, 1.35, 1.35, 2.0, -0.075, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.03});
  caja(1.4, 1.45, 0.98, 1.14, -0.12, -0.06, 'metal', 0x2d2f30);
  ventana('frente', 2.05, 4.6, 0.95, 2.2, 0, {vidrio: VIDRIO, marco: MARCO, nx: 4, ny: 1});
  caja(1.98, 4.67, 0.86, 0.94, -0.1, 0.02, 'concreto', ZOCALO);
  caja(0.4, 1.7, 0, 0.1, -0.4, 0.02, 'concreto', ZOCALO);

  // Sides: high windows, one per bay
  for (const z of [0.75, 3.65, 6.55]) {
    ventana('izq', z, z + 1.6, 1.5, 2.2, X0, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
    ventana('der', z, z + 1.6, 1.5, 2.2, X1, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  }

  // Back: service door and small window
  caja(3.4, 4.4, 0, 2.2, Z1 - 0.02, Z1 + 0.06, 'metal', MARCO);
  pano('fondo', 3.48, 4.32, 0.05, 2.12, Z1 + 0.07, 'metal', PUERTA);
  ventana('fondo', 0.9, 2.4, 1.4, 2.2, Z1, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
}
