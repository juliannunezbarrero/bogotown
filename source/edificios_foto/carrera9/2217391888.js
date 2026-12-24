export const medidas = { ancho: 6.2, fondo: 12.2, alto: 4.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.2, D = 12.2;
  const BLANCO = 0xdcdcd8, AZUL = 0x1f3f8c, GRIS = 0x9a9790, OSCURO = 0x17191c;
  const LAMINA = 0x8d9092, MARCO = 0x2c2f33, BORDE = 0xe6e5e0;
  const R = 0.7;      // recess depth of the openings
  const H = 3.6;      // roof slab level
  const HV = 2.85;    // opening head height
  const ZOC = 1.1;    // blue base height

  // Main single-storey volume, behind the recessed openings
  caja(0, W, 0, H, R, D, 'concreto', GRIS);

  // Front piers: white with blue base
  const pilas = [[0, 0.75], [2.2, 2.8], [5.45, W]];
  for (const [a, b] of pilas) {
    caja(a, b, 0, H, 0, R, 'liso', BLANCO);
    caja(a, b, 0, ZOC, -0.03, 0.02, 'liso', AZUL);
  }
  // Lintels over both openings
  caja(0.75, 2.2, HV, H, 0, R, 'liso', BLANCO);
  caja(2.8, 5.45, HV, H, 0, R, 'liso', BLANCO);
  // Thresholds
  caja(0.75, 2.2, 0, 0.06, 0, R, 'concreto', 0x77756f);
  caja(2.8, 5.45, 0, 0.06, 0, R, 'concreto', 0x77756f);

  // Left opening: dark recessed glazed shopfront
  pano('frente', 0.75, 2.2, 0.06, HV, R - 0.01, 'liso', OSCURO);
  ventana('frente', 0.8, 2.15, 0.75, 2.75, R - 0.02,
    {vidrio: 0x20262b, marco: MARCO, nx: 2, ny: 2});
  caja(0.8, 2.15, 0.06, 0.75, R - 0.08, R, 'metal', 0x2a2d31);

  // Wide opening: dark workshop entrance
  pano('frente', 2.8, 5.45, 0.06, HV, R - 0.01, 'liso', OSCURO);
  ventana('frente', 2.85, 3.7, 0.1, 2.35, R - 0.02,
    {vidrio: 0x1c2125, marco: MARCO, nx: 1, ny: 2});
  ventana('frente', 3.7, 4.55, 0.1, 2.35, R - 0.02,
    {vidrio: 0x1c2125, marco: MARCO, nx: 1, ny: 2});
  ventana('frente', 4.55, 5.4, 0.1, 2.35, R - 0.02,
    {vidrio: 0x1c2125, marco: MARCO, nx: 1, ny: 2});

  // Rolled-up shutter housings at the head of each opening
  caja(0.75, 2.2, HV - 0.12, HV + 0.02, 0.1, R, 'metal', 0x565a5e);
  caja(2.8, 5.45, 2.4, HV + 0.02, 0.15, R, 'metal', 0x565a5e);
  for (let i = 0; i < 4; i++) {
    const y = 2.45 + i * 0.1;
    caja(2.8, 5.45, y, y + 0.03, 0.12, 0.16, 'metal', 0x3c4044);
  }

  // Dark grille band above the wide opening
  caja(2.8, 5.45, 2.98, 3.42, -0.04, 0.02, 'metal', 0x4a4c4c);
  rejilla(2.85, 5.4, 3.02, 3.38, 12, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.05, 'liso', 0xb3b1a8);
  }, {margenX: 0.03, margenY: 0.02});

  // Thin white projecting eave
  caja(0, W, H, H + 0.14, -0.5, R, 'liso', BORDE);
  caja(0, W, H - 0.04, H, -0.5, -0.44, 'metal', 0x77797a);

  // Side and rear parapets
  caja(0, 0.15, H, 4.05, R, D, 'concreto', GRIS);
  caja(W - 0.15, W, H, 4.05, R, D, 'concreto', GRIS);
  caja(0.15, W - 0.15, H, 3.75, D - 0.15, D, 'concreto', GRIS);
  caja(0, 0.15, 4.05, 4.1, R, D, 'concreto', 0xb5b2aa);
  caja(W - 0.15, W, 4.05, 4.1, R, D, 'concreto', 0xb5b2aa);

  // Corrugated sheet roof, falling gently to the back
  caja(0.15, W - 0.15, H, 3.98, R, R + 0.12, 'liso', BLANCO);
  inclinado(0.15, W - 0.15, 3.95, R + 0.12, 3.65, D - 0.15, 'metal', LAMINA);
  for (let i = 1; i < 15; i++) {
    const x = 0.15 + i * (W - 0.3) / 15;
    cuad([x - 0.04, 3.965, R + 0.12], [x + 0.04, 3.965, R + 0.12],
         [x + 0.04, 3.665, D - 0.15], [x - 0.04, 3.665, D - 0.15], 'metal', 0x74787a);
  }

  // Rear facade: service door and small high windows
  pano('fondo', 0.8, 1.7, 0, 2.1, D - 0.0, 'metal', 0x5b5f62);
  ventana('fondo', 2.5, 3.7, 1.3, 2.4, D - 0.07, {vidrio: 0x39444b, marco: MARCO, nx: 2, saliente: 0.06});
  ventana('fondo', 4.3, 5.5, 1.3, 2.4, D - 0.07, {vidrio: 0x39444b, marco: MARCO, nx: 2, saliente: 0.06});
}
