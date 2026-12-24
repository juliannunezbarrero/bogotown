export const medidas = { ancho: 19.7, fondo: 13.1, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a5f48, BRICK2 = 0x85503d, CREMA = 0xd9c08a, CONC = 0xb9b4a8;
  const BLANCO = 0xdedcd4, VID = 0x36424a, MARCO = 0xe4e0d4, OSC = 0x3a3b3d, AZUL = 0x2560b0;
  const XR = 19.55, H = 11.8, F0 = 3.1, FH = 2.9;

  // --- Main massing, following the lot outline ---
  caja(2.1, 18.3, 0, H, 0.1, 12.9, 'ladrillo', BRICK);
  caja(0.25, 2.1, 0, H, 0.1, 7.9, 'ladrillo', BRICK);
  caja(18.3, XR, 0, H, 0.1, 10.5, 'ladrillo', BRICK);

  // Base plinth
  caja(0.25, XR, 0, 0.45, 0.02, 0.1, 'concreto', 0x86827a);
  caja(XR, XR + 0.06, 0, 0.45, 0.1, 10.5, 'concreto', 0x86827a);

  // --- Upper floors ---
  const bays = [[0.7, 4.7], [5.3, 9.3], [9.9, 13.9], [14.5, 19.0]];
  const lados = [[0.7, 3.4], [4.0, 6.7], [7.3, 10.0]];
  for (let f = 0; f < 3; f++) {
    const y = F0 + f * FH;
    // projecting slab edges
    caja(0.25, XR, y - 0.14, y + 0.06, -0.08, 0.1, 'concreto', CONC);
    caja(XR, XR + 0.1, y - 0.14, y + 0.06, 0.1, 10.5, 'concreto', CONC);
    // front: wide windows with cream panels
    for (const [a, b] of bays) {
      pano('frente', a, b, y + 0.65, y + 2.4, 0.07, 'liso', CREMA);
      const m = (a + b) / 2;
      ventana('frente', a + 0.3, m - 0.22, y + 0.95, y + 2.3, 0.07, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('frente', m + 0.22, b - 0.3, y + 0.95, y + 2.3, 0.07, {vidrio: VID, marco: MARCO, nx: 2});
      caja(a, b, y + 0.6, y + 0.7, -0.02, 0.1, 'concreto', CONC);
    }
    // right side
    for (const [a, b] of lados) {
      pano('der', a, b, y + 0.65, y + 2.4, XR + 0.03, 'liso', CREMA);
      const m = (a + b) / 2;
      ventana('der', a + 0.15, m - 0.12, y + 0.95, y + 2.3, XR + 0.03, {vidrio: VID, marco: MARCO});
      ventana('der', m + 0.12, b - 0.15, y + 0.95, y + 2.3, XR + 0.03, {vidrio: VID, marco: MARCO});
    }
    // back
    rejilla(2.6, 17.9, y + 0.95, y + 2.3, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 12.9, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.65, margenY: 0});
    // left rear return
    ventana('izq', 9.3, 11.3, y + 0.95, y + 2.3, 2.1, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // Brick piers between the front bays
  for (const [a, b] of [[0.25, 0.6], [4.8, 5.2], [9.4, 9.8], [14.0, 14.4], [19.1, XR]]) {
    caja(a, b, F0 + 0.06, H - 0.1, -0.04, 0.1, 'ladrillo', BRICK2);
  }

  // --- Ground floor ---
  ventana('frente', 0.9, 4.6, 0.8, 2.6, 0.1, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 5.4, 7.6, 0.8, 2.6, 0.1, {vidrio: VID, marco: MARCO, nx: 2});
  // entrance
  caja(8.0, 8.25, 0, 2.75, -0.08, 0.1, 'concreto', CONC);
  caja(10.95, 11.2, 0, 2.75, -0.08, 0.1, 'concreto', CONC);
  ventana('frente', 8.3, 10.9, 0.05, 2.55, 0.02, {vidrio: 0x2b353b, marco: OSC, nx: 3, ny: 1});
  caja(7.8, 11.4, 2.65, 2.85, -0.9, 0.1, 'concreto', BLANCO);
  // garage door
  caja(14.6, 18.9, 0, 2.6, -0.02, 0.1, 'metal', 0x6d6a64);
  for (let i = 1; i < 6; i++) caja(14.6, 18.9, i * 0.43, i * 0.43 + 0.04, -0.05, -0.02, 'metal', 0x4c4a47);
  ventana('frente', 11.7, 13.9, 0.8, 2.6, 0.1, {vidrio: VID, marco: MARCO, nx: 2});
  for (const [a, b] of lados) {
    ventana('der', a + 0.3, b - 0.3, 1.0, 2.4, XR, {vidrio: VID, marco: MARCO, nx: 2});
  }
  // back doors and windows
  caja(3.4, 4.5, 0, 2.2, 12.9, 12.96, 'metal', 0x5a5650);
  ventana('fondo', 6.0, 8.2, 1.0, 2.4, 12.9, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 11.5, 13.7, 1.0, 2.4, 12.9, {vidrio: VID, marco: MARCO, nx: 2});

  // --- Terrace, cornice and parapet ---
  caja(0.25, XR, H - 0.12, H + 0.1, -0.12, 0.3, 'concreto', BLANCO);
  caja(XR - 0.2, XR + 0.1, H - 0.12, H + 0.1, 0.3, 10.5, 'concreto', BLANCO);
  techo(2.1, 18.3, 0.3, 12.9, H + 0.02, 'concreto', 0x8f8b83);
  techo(0.25, 2.1, 0.3, 7.9, H + 0.02, 'concreto', 0x8f8b83);
  techo(18.3, XR - 0.2, 0.3, 10.5, H + 0.02, 'concreto', 0x8f8b83);
  caja(0.25, XR, H + 0.1, H + 0.45, 0.1, 0.28, 'ladrillo', BRICK);
  caja(XR - 0.18, XR, H + 0.1, H + 0.45, 0.28, 10.5, 'ladrillo', BRICK);
  caja(0.25, 0.43, H, H + 0.45, 0.28, 7.9, 'ladrillo', BRICK);
  caja(0.43, 2.28, H, H + 0.45, 7.72, 7.9, 'ladrillo', BRICK);
  caja(2.1, 2.28, H, H + 0.45, 7.9, 12.9, 'ladrillo', BRICK);
  caja(2.28, 18.3, H, H + 0.45, 12.72, 12.9, 'ladrillo', BRICK);
  caja(18.12, 18.3, H, H + 0.45, 10.5, 12.72, 'ladrillo', BRICK);
  caja(18.3, XR, H, H + 0.45, 10.32, 10.5, 'ladrillo', BRICK);
  baranda('frente', 0.3, XR - 0.05, H + 0.45, 0.19, {alto: 0.5, color: 0xcfcdc6, cada: 0.6});
  baranda('der', 0.3, 10.4, H + 0.45, XR - 0.09, {alto: 0.5, color: 0xcfcdc6, cada: 0.6});

  // --- Set-back glazed top floor ---
  const PT = 14.4;
  caja(2.4, 16.2, H, PT, 1.5, 10.2, 'liso', 0xcfc8b8);
  rejilla(2.6, 16.0, H + 0.45, PT - 0.25, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.5, {vidrio: VID, marco: BLANCO, nx: 2});
  }, {margenX: 0.08, margenY: 0});
  rejilla(1.7, 10.0, H + 0.6, PT - 0.25, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 16.2, {vidrio: VID, marco: BLANCO});
  }, {margenX: 0.12, margenY: 0});
  ventana('fondo', 4.0, 7.0, H + 0.9, PT - 0.3, 10.2, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 10.0, 13.0, H + 0.9, PT - 0.3, 10.2, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('izq', 3.0, 5.5, H + 0.9, PT - 0.3, 2.4, {vidrio: VID, marco: BLANCO, nx: 2});
  // overhanging roof slab
  caja(1.9, 16.9, PT, PT + 0.24, 0.8, 10.6, 'concreto', BLANCO);
  techo(2.1, 16.7, 1.0, 10.4, PT + 0.25, 'concreto', 0x98948b);

  // White service volumes on the right-hand terrace
  caja(17.0, 18.7, H, H + 1.9, 5.6, 8.6, 'liso', BLANCO);
  caja(17.2, 18.4, H, H + 1.3, 3.2, 4.6, 'liso', 0xe8e7e2);
  caja(17.4, 17.7, H + 1.9, H + 2.7, 6.3, 6.6, 'metal', 0xaaa9a5);

  // --- Blue rooftop billboard structure ---
  const R = PT + 0.24;
  for (let i = 0; i <= 6; i++) {
    const x = 2.6 + i * 1.5;
    caja(x, x + 0.1, R, 16.05, 2.5, 2.6, 'metal', AZUL);
    caja(x, x + 0.1, R, R + 0.1, 2.6, 3.8, 'metal', AZUL);
    cuad([x, R + 0.08, 3.8], [x + 0.1, R + 0.08, 3.8], [x + 0.1, 15.8, 2.6], [x, 15.8, 2.6], 'metal', AZUL);
  }
  for (const y of [15.0, 15.45, 15.93]) caja(2.6, 11.7, y, y + 0.12, 2.42, 2.5, 'metal', AZUL);
  caja(2.8, 11.5, 15.12, 15.45, 2.45, 2.5, 'liso', 0x2f6fc4);

  // Roof stair / tank block
  caja(12.3, 15.2, R, R + 1.1, 5.0, 8.0, 'ladrillo', BRICK);
  caja(12.2, 15.3, R + 1.1, R + 1.24, 4.9, 8.1, 'concreto', CONC);
}
