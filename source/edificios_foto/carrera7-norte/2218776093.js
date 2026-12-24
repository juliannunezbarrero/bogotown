export const medidas = { ancho: 18.0, fondo: 5.8, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d5d6, GRIS = 0x9b9c98, ROJO = 0xc3202e, OSC = 0x33373a;
  const CORT = 0xb4b8ba, SOF = 0xc9c8c0, CONC = 0x9a958a, MET = 0xc6cacc;

  // ---------- White warehouse volume (left) ----------
  caja(0, 10.8, 0, 5.0, 0.5, 5.8, 'liso', BLANCO);
  // Front skin, leaving real recesses for the openings
  caja(0, 4.2, 0, 5.0, 0, 0.5, 'liso', BLANCO);
  caja(4.2, 5.8, 0, 1.0, 0, 0.5, 'liso', BLANCO);
  caja(4.2, 5.8, 2.7, 5.0, 0, 0.5, 'liso', BLANCO);
  caja(5.8, 7.1, 0, 5.0, 0, 0.5, 'liso', BLANCO);
  caja(7.1, 10.3, 2.6, 5.0, 0, 0.5, 'liso', BLANCO);
  caja(10.3, 10.8, 0, 5.0, 0, 0.5, 'liso', BLANCO);

  // Weathered base strips and panel joints
  caja(0, 6.9, 0, 0.3, -0.03, 0, 'concreto', GRIS);
  for (const x of [2.1, 4.0, 6.75]) caja(x, x + 0.03, 0.3, 4.9, -0.01, 0, 'liso', 0xb3b6b7);

  // Barred window
  ventana('frente', 4.2, 5.8, 1.0, 2.7, 0.5, {vidrio: 0x2c3438, marco: 0x6d7274, nx: 2, ny: 1});
  for (let i = 1; i < 9; i++) {
    const x = 4.2 + i * 1.6 / 9;
    caja(x - 0.015, x + 0.015, 1.0, 2.7, 0.08, 0.11, 'metal', 0xb9bdbe);
  }
  caja(4.2, 5.8, 1.83, 1.87, 0.07, 0.12, 'metal', 0xb9bdbe);
  caja(4.1, 5.9, 0.92, 1.0, -0.08, 0.05, 'concreto', GRIS);

  // Concrete portal with office door and roller shutter
  caja(6.9, 10.5, 2.5, 3.0, -0.14, 0.1, 'concreto', CONC);
  caja(6.9, 7.15, 0, 2.5, -0.14, 0.1, 'concreto', CONC);
  caja(10.25, 10.5, 0, 2.5, -0.14, 0.1, 'concreto', CONC);
  caja(8.3, 8.55, 0, 2.6, -0.14, 0.5, 'concreto', CONC);
  ventana('frente', 7.15, 8.3, 0.05, 2.5, 0.5, {vidrio: 0x354247, marco: 0xd8dada, nx: 2, ny: 2});
  pano('frente', 8.55, 10.3, 0, 2.6, 0.47, 'metal', CORT);
  for (let i = 0; i < 13; i++) {
    const y = 0.08 + i * 0.19;
    caja(8.55, 10.3, y, y + 0.05, 0.43, 0.5, 'metal', 0x8f9496);
  }
  caja(8.55, 10.3, 2.35, 2.6, 0.2, 0.5, 'metal', 0xa3a8aa);

  // Small high window and wall lamp
  ventana('frente', 8.7, 9.4, 3.65, 4.15, 0, {vidrio: 0x465258, marco: 0xaeb2b3});
  caja(2.95, 3.2, 4.0, 4.2, -0.35, 0, 'metal', 0x7c8183);

  // Fuel tank vent pipes, rising above the roof
  for (let i = 0; i < 4; i++) {
    const x = 5.98 + i * 0.2, h = 6.4 - (i % 2) * 0.2;
    caja(x, x + 0.08, 0, h, -0.13, -0.05, 'metal', 0xdadddd);
    caja(x - 0.02, x + 0.1, h, h + 0.1, -0.15, -0.03, 'metal', 0xaab0b2);
  }
  for (const y of [1.6, 3.2, 4.7]) caja(5.93, 6.71, y, y + 0.06, -0.06, 0, 'metal', 0x8a9092);

  // Roof: parapet flashing, low corrugated sheet
  caja(0, 10.8, 5.0, 5.1, 0, 0.2, 'metal', OSC);
  caja(0, 10.8, 5.0, 5.1, 5.6, 5.8, 'metal', OSC);
  caja(0, 0.2, 5.0, 5.1, 0.2, 5.6, 'metal', OSC);
  caja(10.6, 10.8, 5.0, 5.1, 0.2, 5.6, 'metal', OSC);
  techo(0.2, 10.6, 0.2, 5.6, 5.03, 'metal', 0x9ea3a4);
  for (let i = 1; i < 21; i++) {
    const x = 0.2 + i * 10.4 / 21;
    caja(x - 0.03, x + 0.03, 5.0, 5.08, 0.2, 5.6, 'metal', 0x8b9092);
  }

  // ---------- Recessed shop below the red canopy (right) ----------
  const F = 2.6;
  caja(10.8, 17.95, 0, 4.1, F, 5.8, 'liso', 0xc9cac8);
  caja(10.8, 17.95, 0, 0.35, F - 0.04, F, 'liso', 0x777b7d);

  // Service door
  ventana('frente', 11.1, 12.0, 0.05, 2.3, F, {vidrio: 0x3a4549, marco: 0x8d9294, nx: 1, ny: 2});
  // Yellow notice
  aviso('frente', 12.15, 12.7, 1.9, 2.6, F - 0.03, 'AVISO', {fondo: 0xd9ac2b, tinta: 0x2a2620});
  // Dark product board, framed in red
  caja(12.9, 15.0, 1.05, 2.6, F - 0.08, F, 'liso', 0x8d2028);
  rejilla(12.95, 14.95, 1.1, 2.3, 4, 2, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, F - 0.1, 'liso', 0x292528);
    pano('frente', a0 + 0.06, a1 - 0.06, y0 + 0.2, y0 + 0.28, F - 0.11, 'liso', 0xc9c3b9);
  }, {margenX: 0.03, margenY: 0.03});
  aviso('frente', 12.95, 14.95, 2.32, 2.57, F - 0.1, 'LUBRICANTES', {fondo: 0x292528, tinta: 0xe6e0d8});
  // Sign above the board
  caja(13.3, 14.7, 2.8, 3.3, F - 0.12, F, 'liso', 0x3c4238);
  aviso('frente', 13.33, 14.67, 2.83, 3.27, F - 0.14, 'TIENDA', {fondo: 0x4b5344, tinta: 0xe9e5cf});
  // Shopfront glass
  ventana('frente', 15.3, 17.7, 0.4, 2.7, F, {vidrio: 0x35444b, marco: 0xc9cccd, nx: 3, ny: 2});
  aviso('frente', 15.7, 17.3, 2.85, 3.2, F - 0.03, 'SERVICIO', {fondo: ROJO, tinta: 0xffffff});

  // Pilasters and front column
  caja(10.8, 11.0, 0, 4.0, F - 0.12, F, 'liso', 0xaeb1b0);
  caja(15.05, 15.22, 0, 4.0, F - 0.12, F, 'liso', 0xaeb1b0);
  caja(17.6, 17.85, 0, 4.0, -0.3, -0.05, 'metal', MET);
  caja(17.5, 17.95, 0, 0.25, -0.4, 0.05, 'concreto', GRIS);

  // ---------- Red canopy ----------
  caja(10.6, 18, 3.9, 5.2, -1.4, 5.75, 'liso', ROJO);
  caja(10.7, 17.9, 3.84, 3.9, -1.3, F, 'metal', SOF);
  // Soffit ribs and light panels
  for (let i = 1; i < 18; i++) {
    const x = 10.7 + i * 0.4;
    caja(x - 0.012, x + 0.012, 3.815, 3.84, -1.3, F, 'metal', 0xa9a89f);
  }
  for (const x of [11.7, 14.1, 16.5])
    for (const z of [-0.6, 1.3])
      caja(x, x + 0.9, 3.8, 3.84, z, z + 0.35, 'liso', 0xfff6d2);
  // Fascia trims
  caja(10.6, 18, 5.2, 5.27, -1.4, -1.25, 'metal', 0x9c1f29);
  caja(10.6, 18, 5.2, 5.27, 5.6, 5.75, 'metal', 0x9c1f29);
  caja(10.6, 10.75, 5.2, 5.27, -1.25, 5.6, 'metal', 0x9c1f29);
  caja(17.85, 18, 5.2, 5.27, -1.25, 5.6, 'metal', 0x9c1f29);
  caja(10.6, 18, 3.9, 3.98, -1.43, -1.4, 'metal', 0xdcd9d3);
  techo(10.75, 17.85, -1.25, 5.6, 5.22, 'metal', 0x8f9394);

  // ---------- Plain rear facade: joints, vents and downpipes ----------
  for (const x of [3.6, 7.2]) pano('fondo', x, x + 0.04, 0, 4.9, 5.795, 'liso', 0xb0b3b4);
  for (const x of [0.4, 10.3]) caja(x, x + 0.1, 0, 5.0, 5.7, 5.8, 'metal', 0x969b9d);
}
