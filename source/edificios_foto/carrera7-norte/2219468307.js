export const medidas = { ancho: 9.0, fondo: 18.7, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb4b5b8, GRISOSC = 0x9b9da1, BLANCO = 0xe4e5e8, AZUL = 0x1453c4;
  const AZULOSC = 0x0f3f9e, COL = 0x9c9a94, PIEDRA = 0x2b2c30, VID = 0x35423f, MARCO = 0x8d9496;
  const X0 = 0.25, X1 = 9.0, ZF = 0.3, ZB = 18.7, H = 6.3, HR = 5.75;

  // ---------- Main volume and parapets ----------
  caja(X0, X1, 0, HR, ZF, ZB, 'liso', 0xc9cacc);
  techo(X0 + 0.2, X1 - 0.2, ZF, ZB - 0.2, HR + 0.02, 'concreto', 0x85868a);
  caja(X0, X0 + 0.2, HR, H, ZF, ZB, 'liso', GRIS);
  caja(X1 - 0.2, X1, HR, H, ZF, ZB, 'liso', GRISOSC);
  caja(X0 + 0.2, X1 - 0.2, HR, H, ZB - 0.2, ZB, 'liso', GRISOSC);

  // ---------- Main facade: fascia ----------
  caja(X0, X1, 4.65, H, 0, ZF, 'liso', GRIS);
  caja(X0 - 0.03, X1, 4.45, 4.67, -0.04, ZF, 'liso', AZUL);
  pano('frente', X0, X1, 5.52, 5.535, -0.006, 'liso', 0x9fa0a4);
  for (let i = 1; i < 5; i++) {
    const x = X0 + i * 1.75;
    pano('frente', x, x + 0.015, 4.67, H, -0.007, 'liso', 0x9fa0a4);
  }
  caja(X0, X1, H - 0.05, H, -0.02, 0, 'metal', 0xc4c5c8);
  aviso('frente', 4.65, 8.85, 5.08, 5.78, -0.025, 'CONTINAUTOS', {fondo: GRIS, tinta: 0x174fa8});

  // ---------- Main facade: plinth, white pier, columns ----------
  caja(X0, 7.65, 0, 0.4, 0, ZF, 'liso', BLANCO);
  caja(X0, 0.7, 0.4, 4.45, 0, ZF, 'liso', BLANCO);
  caja(2.4, 2.75, 0.4, 4.45, 0.02, ZF, 'concreto', COL);
  caja(5.95, 6.3, 0.4, 4.45, 0.02, ZF, 'concreto', COL);

  // Recessed full-height glazing
  const vidrios = [[0.7, 2.4], [2.75, 3.85], [3.85, 4.95], [4.95, 5.95], [6.3, 7.65]];
  for (const [a, b] of vidrios) {
    ventana('frente', a, b, 0.4, 4.45, ZF, {vidrio: VID, marco: MARCO, grosor: 0.035, saliente: 0.04});
  }

  // Hanging banners
  const pendon = (a, b) => {
    const m = (a + b) / 2, z = 0.2;
    caja(a, b, 1.75, 4.4, z, ZF, 'liso', 0x1c49bd);
    cuad([a, 1.75, z], [m, 1.5, z], [b, 1.75, z], [m, 1.75, z], 'liso', 0x1c49bd);
    pano('frente', a, b, 3.3, 4.4, z - 0.006, 'liso', 0x20224a);
    pano('frente', a, b, 2.95, 3.3, z - 0.006, 'liso', 0x1d3486);
    aviso('frente', a + 0.1, b - 0.1, 4.14, 4.32, z - 0.012, 'CHEVROLET', {fondo: 0x20224a, tinta: 0xe6e0d0});
    aviso('frente', a + 0.05, b - 0.05, 3.52, 3.72, z - 0.012, 'COMPRA', {fondo: 0x20224a, tinta: 0xf0663a});
    aviso('frente', a + 0.05, b - 0.05, 3.32, 3.52, z - 0.012, 'TU CHEVROLET', {fondo: 0x20224a, tinta: 0xf0663a});
    aviso('frente', a + 0.08, b - 0.08, 2.98, 3.13, z - 0.012, 'Y RECIBE BOLETAS', {fondo: 0x1d3486, tinta: 0xffffff});
    aviso('frente', a + 0.08, b - 0.08, 2.78, 2.93, z - 0.012, 'PARA EL FESTIVAL', {fondo: 0x1c49bd, tinta: 0xffffff});
    aviso('frente', a + 0.08, b - 0.08, 2.6, 2.75, z - 0.012, 'ESTÉREO PICNIC', {fondo: 0x1c49bd, tinta: 0xffffff});
    aviso('frente', a + 0.06, b - 0.06, 2.12, 2.3, z - 0.012, '¡VIVE LA GRAN', {fondo: 0x1c49bd, tinta: 0xffffff});
    aviso('frente', a + 0.06, b - 0.06, 1.92, 2.1, z - 0.012, 'EXPERIENCIA!', {fondo: 0x1c49bd, tinta: 0xffffff});
  };
  pendon(1.05, 2.0);
  pendon(6.5, 7.45);

  // Dark stone cladding at the right end
  caja(7.65, X1, 0, 4.45, 0, ZF, 'liso', PIEDRA);
  const tonos = [0x35363a, 0x26272b, 0x3d3d40, 0x2f3034, 0x222327];
  rejilla(7.65, X1, 0, 4.45, 3, 15, (a, b, y0, y1, i, j) => {
    const d = (j % 2) * 0.12;
    const l = i === 0 ? a : a + d, r = i === 2 ? b : b + d;
    pano('frente', l + 0.008, r - 0.008, y0 + 0.01, y1 - 0.01, -0.008, 'liso', tonos[(i * 2 + j * 3) % 5]);
  }, {margenX: 0, margenY: 0});

  // ---------- Left facade: blue Chevrolet front ----------
  pano('izq', 0, ZB, 0, 5.4, X0 - 0.01, 'liso', AZUL);
  caja(X0 - 0.06, X0, 5.4, H, 0, ZB, 'liso', GRIS);
  for (const y of [1.35, 2.7, 4.05]) {
    pano('izq', 0, ZB, y, y + 0.025, X0 - 0.016, 'liso', 0x4a7fdd);
  }
  for (let z = 1.45; z < ZB - 0.5; z += 1.72) {
    pano('izq', z, z + 0.025, 0, 5.4, X0 - 0.018, 'liso', 0x4a7fdd);
  }
  caja(X0 - 0.05, X0, 0, 0.18, 0, 1.5, 'liso', 0xc8cacd);
  caja(X0 - 0.05, X0, 0, 0.18, 6.9, ZB, 'liso', 0xc8cacd);

  // Projecting white entrance portal
  caja(0, X0, 0, 3.55, 1.5, 2.6, 'liso', BLANCO);
  caja(0, X0, 0, 3.55, 5.5, 6.9, 'liso', BLANCO);
  caja(0, X0, 2.45, 3.55, 2.6, 5.5, 'liso', BLANCO);
  pano('izq', 1.75, 6.65, 2.68, 2.86, -0.008 + 0.002, 'liso', AZUL);
  ventana('izq', 2.6, 3.35, 0.04, 2.45, X0 - 0.02, {vidrio: VID, marco: 0x70777b, grosor: 0.05});
  ventana('izq', 3.35, 4.75, 0.04, 2.45, X0 - 0.02, {vidrio: VID, marco: 0x70777b, grosor: 0.05, nx: 2});
  ventana('izq', 4.75, 5.5, 0.04, 2.45, X0 - 0.02, {vidrio: VID, marco: 0x70777b, grosor: 0.05});
  caja(0.1, 0.2, 0.9, 1.5, 3.95, 3.99, 'metal', 0xc8ccd0);
  caja(0.1, 0.2, 0.9, 1.5, 4.11, 4.15, 'metal', 0xc8ccd0);

  // CHEVROLET lettering and gold bowtie
  aviso('izq', 0.6, 6.2, 4.2, 5.05, X0 - 0.03, 'CHEVROLET', {fondo: AZUL, tinta: 0xf2f4f7});
  caja(0.16, X0, 4.5, 4.78, 6.45, 7.75, 'metal', 0xd9a63a);
  caja(0.15, X0, 4.38, 4.9, 6.87, 7.33, 'metal', 0xe0b04a);

  // Inferred rear part of the left side: second shop window
  caja(X0 - 0.1, X0, 0.3, 0.45, 9.0, 14.2, 'liso', BLANCO);
  caja(X0 - 0.1, X0, 3.4, 3.55, 9.0, 14.2, 'liso', BLANCO);
  caja(X0 - 0.1, X0, 0.45, 3.4, 9.0, 9.15, 'liso', BLANCO);
  caja(X0 - 0.1, X0, 0.45, 3.4, 14.05, 14.2, 'liso', BLANCO);
  rejilla(9.15, 14.05, 0.45, 3.4, 3, 1, (a, b, y0, y1) => {
    ventana('izq', a, b, y0, y1, X0 - 0.02, {vidrio: VID, marco: MARCO, grosor: 0.05});
  }, {margenX: 0, margenY: 0});

  // ---------- Back: service wall ----------
  rejilla(1.0, 6.4, 3.3, 4.4, 3, 1, (a, b, y0, y1) => {
    ventana('fondo', a + 0.2, b - 0.2, y0, y1, ZB - 0.07, {vidrio: VID, marco: 0x6f7478, nx: 2});
    pano('fondo', a + 0.2, b - 0.2, y0, y1, ZB - 0.001, 'vidrio', VID);
  }, {margenX: 0, margenY: 0});
  pano('fondo', 7.1, 8.1, 0, 2.2, ZB - 0.001, 'metal', 0x73787c);

  // ---------- Roof: skylights and equipment below parapet ----------
  for (let i = 0; i < 3; i++) {
    const z = 4 + i * 3.6;
    caja(2.6, 6.4, HR, HR + 0.2, z, z + 1.2, 'metal', 0xa9adb0);
    techo(2.7, 6.3, z + 0.1, z + 1.1, HR + 0.215, 'vidrio', 0x708890);
  }
  caja(7.0, 8.1, HR, HR + 0.5, 14.8, 15.9, 'metal', 0xb9bcbe);
  caja(5.4, 6.5, HR, HR + 0.5, 14.8, 15.9, 'metal', 0xb9bcbe);
}
