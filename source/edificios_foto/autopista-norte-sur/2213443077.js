export const medidas = { ancho: 22.5, fondo: 9.3, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x3b3c3f, OSC2 = 0x2c2d30, NEGRO = 0x1f2022, GRIS = 0x8d8d8a;
  const MURO = 0x77777a, BLANCO = 0xe9e8e4, VID = 0x46525a, VID2 = 0x55626a;
  const H = 10.6, T = 11.5;

  // Main volume, plus the oblique wedge on the right of the lot
  caja(0.3, 21, 0, H, 0, 9.3, 'concreto', MURO);
  cuad([21, 0, 0], [22.5, 0, 9.3], [22.5, T, 9.3], [21, T, 0], 'concreto', 0x5d5e61);
  cuad([21, 0, 9.3], [22.5, 0, 9.3], [22.5, T, 9.3], [21, T, 9.3], 'concreto', MURO);
  cuad([21, H, 0], [21.75, H, 4.65], [22.5, H, 9.3], [21, H, 9.3], 'liso', 0x85878a);

  // Side and back parapets
  caja(0.3, 0.5, H, T, 0, 9.3, 'concreto', MURO);
  caja(0.5, 21, H, T, 9.1, 9.3, 'concreto', MURO);

  // Projecting dark portal framing the main facade
  caja(0, 21, 7.5, T, -0.5, 0, 'liso', OSC);
  caja(0, 0.9, 0, 7.5, -0.5, 0, 'liso', OSC);
  caja(20.1, 21, 0, 7.5, -0.5, 0, 'liso', OSC);
  caja(0.3, 21, H, T, 0, 0.2, 'liso', OSC);
  caja(0, 21, T, T + 0.1, -0.55, 0.2, 'metal', OSC2);

  // Cladding panel joints
  for (let i = 1; i < 10; i++) {
    const x = i * 2.1;
    pano('frente', x - 0.02, x + 0.02, 10.55, T, -0.51, 'liso', NEGRO);
    pano('frente', x - 0.02, x + 0.02, 7.5, 7.9, -0.51, 'liso', NEGRO);
  }
  pano('frente', 0, 21, 7.5, 7.58, -0.515, 'metal', NEGRO);

  // Large white sign
  caja(1.7, 19.3, 7.9, 10.5, -0.68, -0.5, 'liso', BLANCO);
  aviso('frente', 1.8, 19.2, 7.98, 10.42, -0.7, 'orozco', {fondo: 0xeeede9, tinta: 0x1b1b1c});

  // Upper floor display glazing, set back inside the portal
  rejilla(0.9, 20.1, 3.95, 7.5, 8, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0,
      {vidrio: VID, marco: NEGRO, grosor: 0.09, saliente: 0.1, nx: 2, ny: 2});
  }, {margenX: 0.03, margenY: 0.03});
  for (let i = 1; i < 8; i++) {
    const x = 0.9 + i * 2.4;
    caja(x - 0.07, x + 0.07, 3.9, 7.5, -0.25, 0, 'metal', OSC2);
  }
  baranda('frente', 0.9, 20.1, 3.9, -0.32, {alto: 0.95, color: 0x8f9396, cada: 0.6});

  // Slab band between the floors
  caja(0.9, 20.1, 3.4, 3.9, -0.5, 0, 'liso', GRIS);
  pano('frente', 0.9, 20.1, 3.4, 3.5, -0.51, 'metal', OSC2);

  // Ground floor: piers, shop windows and central entrance
  caja(0.9, 20.1, 0, 0.25, -0.18, 0, 'concreto', 0x55565a);
  const n = 6, w = 19.2 / n;
  for (let i = 0; i < n; i++) {
    const a = 0.9 + i * w, b = a + w;
    if (i > 0) caja(a - 0.16, a + 0.16, 0, 3.4, -0.35, 0, 'liso', OSC2);
    if (i === 2 || i === 3) {
      ventana('frente', a + 0.2, b - 0.2, 2.5, 3.35, 0,
        {vidrio: VID2, marco: 0x9a9da0, nx: 2, saliente: 0.1});
      const m = (a + b) / 2;
      ventana('frente', a + 0.2, m, 0.25, 2.47, 0,
        {vidrio: VID2, marco: 0x9a9da0, grosor: 0.09, saliente: 0.1});
      ventana('frente', m, b - 0.2, 0.25, 2.47, 0,
        {vidrio: VID2, marco: 0x9a9da0, grosor: 0.09, saliente: 0.1});
      caja(m - 0.16, m - 0.11, 0.9, 1.7, -0.2, 0, 'metal', 0xc4c7c9);
      caja(m + 0.11, m + 0.16, 0.9, 1.7, -0.2, 0, 'metal', 0xc4c7c9);
    } else {
      ventana('frente', a + 0.2, b - 0.2, 0.25, 3.35, 0,
        {vidrio: VID2, marco: 0x9a9da0, grosor: 0.08, saliente: 0.1, nx: 2, ny: 2});
    }
  }

  // Left party wall: exposed slab lines
  for (const y of [3.5, 7.3]) {
    pano('izq', 0.95, 9.3, y, y + 0.25, 0.29, 'concreto', 0x67676a);
  }
  // Right party wall: slab lines following the oblique boundary
  for (const y of [3.5, 7.3]) {
    cuad([21.0, y, 0.08], [22.48, y, 9.25], [22.48, y + 0.25, 9.25], [21.0, y + 0.25, 0.08], 'concreto', 0x67676a);
  }

  // Back: small service windows and a metal door
  for (let f = 0; f < 2; f++) {
    for (let i = 0; i < 5; i++) {
      const a = 2 + i * 3.9, y = 4.9 + f * 3;
      ventana('fondo', a, a + 1.8, y, y + 1.1, 9.3,
        {vidrio: VID, marco: 0x6a6c6e, nx: 2, saliente: 0});
    }
  }
  pano('fondo', 9.5, 11.5, 0, 2.5, 9.299, 'metal', 0x5a5d60);

  // Low-pitched metal roof behind the parapet
  inclinado(0.5, 20.9, 11.1, 0.2, 10.65, 9.1, 'metal', 0x9a9d9f);
  for (let i = 1; i < 17; i++) {
    const x = 0.5 + i * 1.2;
    inclinado(x - 0.04, x + 0.04, 11.13, 0.2, 10.68, 9.1, 'metal', 0x7f8284);
  }
  // Translucent roof strips
  for (const x of [5.5, 11.5, 17.5]) {
    inclinado(x - 0.4, x + 0.4, 11.05, 2, 10.77, 7.6, 'vidrio', 0xb8c4c8);
  }
  // Rooftop service unit
  caja(14, 15.4, H, 11.5, 5.5, 6.7, 'metal', 0xa9abab);
}
