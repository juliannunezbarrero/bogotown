export const medidas = { ancho: 12.1, fondo: 7.4, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8f4f3e, WHITE = 0xc3beb3, OLD = 0xa1978a, STAIN = 0x81776b;
  const SLAB = 0xaaa69c, ROOF = 0x9aa3a6, DARK = 0x35393b, FRAME = 0xd0cec6, METAL = 0x5d6467;

  // Main volumes
  caja(0.1, 4.6, 0, 7.5, 0, 7.0, 'liso', WHITE);
  caja(4.6, 8.2, 0, 7.5, 0, 7.0, 'liso', WHITE);
  caja(8.2, 9.5, 0, 7.5, 0, 7.0, 'concreto', OLD);
  // Rear wing on the right
  caja(9.5, 12.05, 0, 5.2, 5.45, 7.25, 'concreto', OLD);
  caja(9.5, 12.05, 5.2, 5.35, 5.45, 7.25, 'concreto', SLAB);
  // Oblique right party wall
  cuad([9.5, 0, 0.02], [10.05, 0, 5.3], [10.05, 7.5, 5.3], [9.5, 7.5, 0.02], 'concreto', OLD);
  cuad([9.5, 0, 5.3], [10.05, 0, 5.3], [10.05, 7.5, 5.3], [9.5, 7.5, 5.3], 'concreto', OLD);
  cuad([9.5, 7.5, 0.02], [10.05, 7.5, 5.3], [9.5, 7.5, 5.3], [9.5, 7.5, 2.6], 'metal', ROOF);

  // Projecting brick upper floors on the left
  caja(0.1, 4.6, 2.75, 7.5, -0.45, 0, 'ladrillo', BRICK);
  caja(0.1, 4.6, 2.62, 2.8, -0.5, 0, 'concreto', SLAB);
  caja(0.1, 4.6, 5.0, 5.16, -0.5, 0, 'concreto', SLAB);
  caja(0.1, 0.3, 2.8, 7.5, -0.5, 0, 'concreto', SLAB);
  caja(4.42, 4.62, 2.8, 7.5, -0.5, 0, 'concreto', SLAB);

  // Brick section windows
  ventana('frente', 0.4, 4.3, 6.05, 7.3, -0.45, {vidrio: DARK, marco: FRAME, nx: 5, ny: 1});
  caja(0.35, 4.35, 5.95, 6.05, -0.54, -0.44, 'concreto', SLAB);
  ventana('frente', 1.2, 4.2, 3.4, 4.8, -0.45, {vidrio: 0xaeb3b0, marco: FRAME, nx: 4, ny: 1});
  caja(1.1, 4.3, 3.3, 3.4, -0.54, -0.44, 'concreto', SLAB);

  // Pale central section
  caja(4.62, 8.2, 5.0, 5.16, -0.12, 0, 'concreto', SLAB);
  caja(4.62, 8.2, 2.62, 2.8, -0.12, 0, 'concreto', SLAB);
  ventana('frente', 4.9, 6.35, 6.0, 7.25, 0, {vidrio: DARK, marco: FRAME, nx: 2, ny: 1});
  ventana('frente', 6.6, 8.0, 6.0, 7.25, 0, {vidrio: DARK, marco: FRAME, nx: 2, ny: 1});
  ventana('frente', 5.0, 6.2, 3.55, 4.75, 0, {vidrio: 0x59636a, marco: FRAME, nx: 2, ny: 1});
  ventana('frente', 6.75, 7.85, 3.55, 4.75, 0, {vidrio: 0x59636a, marco: FRAME, nx: 2, ny: 1});

  // Weathered right section: pillars, openings and stains
  caja(8.15, 8.35, 0, 7.5, -0.12, 0, 'concreto', SLAB);
  caja(9.3, 9.5, 0, 7.5, -0.02, 0.1, 'concreto', STAIN);
  ventana('frente', 8.55, 9.15, 5.8, 7.0, 0, {vidrio: 0x24282a, marco: STAIN});
  ventana('frente', 8.55, 9.15, 3.4, 4.6, 0, {vidrio: 0x24282a, marco: STAIN});
  pano('frente', 8.4, 9.2, 4.75, 5.55, -0.02, 'concreto', STAIN);
  pano('frente', 8.45, 8.95, 2.75, 3.2, -0.02, 'liso', 0xc2b9a9);
  pano('frente', 8.4, 9.25, 0, 0.7, -0.02, 'concreto', STAIN);

  // Ground floor
  pano('frente', 0.1, 8.15, 0, 0.35, -0.02, 'concreto', 0x7d7a73);
  caja(0.35, 1.2, 0, 2.15, -0.06, 0, 'metal', 0x4d4038);
  ventana('frente', 1.5, 2.7, 0.75, 1.95, 0, {vidrio: 0x46525a, marco: FRAME, nx: 2, ny: 1});
  caja(3.0, 4.4, 0, 2.15, -0.05, 0, 'metal', METAL);
  for (let i = 1; i < 9; i++) {
    caja(3.0, 4.4, i * 0.24 - 0.015, i * 0.24 + 0.015, -0.08, -0.05, 'metal', 0x474d50);
  }
  caja(4.9, 6.8, 0, 2.3, -0.05, 0, 'metal', 0x858b8c);
  for (let i = 1; i < 9; i++) {
    caja(4.9, 6.8, i * 0.25 - 0.015, i * 0.25 + 0.015, -0.08, -0.05, 'metal', 0x666c6e);
  }
  caja(7.15, 7.95, 0, 2.15, -0.06, 0, 'metal', 0x4b5357);
  caja(8.5, 9.2, 0.7, 2.1, -0.05, 0, 'metal', 0x3c3b38);

  // Blue sign beneath the first-floor window
  caja(1.2, 4.1, 2.2, 2.95, -0.58, -0.44, 'metal', 0x28569a);
  aviso('frente', 1.22, 4.08, 2.23, 2.92, -0.6, 'HOTEL', {fondo: 0x28569a, tinta: 0xf1f3f5});

  // Eaves and low-pitched sheet roof
  caja(0.1, 4.65, 7.48, 7.64, -0.7, 0, 'concreto', SLAB);
  caja(4.65, 9.5, 7.48, 7.64, -0.3, 0, 'concreto', SLAB);
  caja(0.1, 9.5, 7.48, 7.64, 0, 7.0, 'concreto', SLAB);
  inclinado(0.1, 9.5, 7.65, 0, 8.05, 7.0, 'metal', ROOF);
  pano('fondo', 0.1, 9.5, 7.6, 8.05, 7.0, 'liso', OLD);
  cuad([0.1, 7.6, 0], [0.1, 7.6, 7.0], [0.1, 8.05, 7.0], [0.1, 7.65, 0], 'liso', OLD);
  cuad([9.5, 7.6, 0], [9.5, 7.6, 7.0], [9.5, 8.05, 7.0], [9.5, 7.65, 0], 'liso', OLD);
  for (let i = 0; i <= 18; i++) {
    const x = 0.12 + i * 0.515;
    cuad([x, 7.64, 0], [x, 8.04, 7.0], [x, 8.09, 7.0], [x, 7.69, 0], 'metal', 0x7f888b);
  }

  // Party wall weathering and floor bands
  pano('izq', 0.3, 6.8, 0, 2.6, 0.08, 'concreto', OLD);
  pano('izq', 0.1, 6.95, 5.0, 5.16, 0.08, 'concreto', SLAB);
  pano('izq', 0.1, 6.95, 2.62, 2.8, 0.08, 'concreto', SLAB);
  cuad([9.65, 3.2, 1.2], [9.86, 3.2, 3.2], [9.86, 5.8, 3.2], [9.65, 5.8, 1.2], 'concreto', STAIN);

  // Back facade
  for (let f = 0; f < 3; f++) {
    const y = f * 2.45;
    ventana('fondo', 1.2, 2.6, y + 1.0, y + 2.1, 7.0, {vidrio: 0x4b555b, marco: FRAME, nx: 2, ny: 1});
    ventana('fondo', 6.6, 8.0, y + 1.0, y + 2.1, 7.0, {vidrio: 0x4b555b, marco: FRAME, nx: 2, ny: 1});
  }
  caja(4.2, 5.1, 0, 2.1, 7.0, 7.06, 'metal', METAL);

  // Rear wing openings
  ventana('frente', 10.5, 11.6, 3.4, 4.5, 5.45, {vidrio: 0x4b555b, marco: FRAME, nx: 2, ny: 1});
  caja(10.6, 11.5, 0, 2.1, 5.41, 5.45, 'metal', METAL);
}
