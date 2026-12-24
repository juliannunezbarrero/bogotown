export const medidas = { ancho: 7.1, fondo: 21.0, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.1, D = 21.0, H = 7.0;
  const GRIS = 0x868a90, GRISOSC = 0x5c6066, CELESTE = 0x6f9fd2, AZUL = 0x16308c;
  const PLACA = 0xb4b8be, CIAN = 0x3f9bc9, NEGRO = 0x1d1f22, MURO = 0xaaa69d;
  const VID = 0x27302f, MARCO = 0x8f9498;

  // ---------- Main volumes ----------
  caja(0, W, 0, 3.5, 0.25, D, 'concreto', MURO);
  caja(0, W, 3.5, 6.7, 0.2, D, 'concreto', MURO);
  caja(0, W, 3.5, H, 0, 0.25, 'liso', GRIS);
  cuad([0, 3.5, 0], [W, 3.5, 0], [W, 3.5, 0.25], [0, 3.5, 0.25], 'liso', GRISOSC);

  // Parapets and roof
  caja(0, 0.18, 6.7, H, 0.25, D, 'concreto', MURO);
  caja(W - 0.18, W, 6.7, H, 0.25, D, 'concreto', MURO);
  caja(0.18, W - 0.18, 6.7, H, D - 0.18, D, 'concreto', MURO);
  techo(0.18, W - 0.18, 0.25, D - 0.18, 6.72, 'concreto', 0x77756f);
  caja(0, W, H, 7.04, 0, 0.3, 'metal', 0x4b5058);
  // Skylights and rooftop unit
  for (const z of [6, 10.5]) {
    caja(2.4, 4.7, 6.7, 6.92, z, z + 1.8, 'metal', MARCO);
    techo(2.5, 4.6, z + 0.1, z + 1.7, 6.94, 'vidrio', 0x8fa9b5);
  }
  caja(1.0, 2.1, 6.7, 7.18, 16, 17, 'metal', 0xb9bcbd);

  // ---------- Upper cladding ----------
  pano('frente', 0, W, 6.47, 6.98, -0.012, 'liso', CELESTE);
  pano('frente', 0, W, 3.5, 4.08, -0.012, 'liso', CELESTE);
  const n = 9;
  for (let i = 1; i < n; i++) {
    const x = W * i / n;
    pano('frente', x - 0.012, x + 0.012, 3.5, 6.98, -0.02, 'liso', 0x555c66);
  }
  pano('frente', 0, W, 6.455, 6.475, -0.022, 'liso', 0x646b75);
  pano('frente', 0, W, 4.07, 4.09, -0.022, 'liso', 0x646b75);
  caja(0, W, 3.46, 3.54, -0.04, 0.25, 'metal', GRISOSC);

  // ---------- Upper sign ----------
  caja(0.62, 4.42, 4.7, 6.02, -0.2, 0, 'liso', AZUL);
  caja(1.15, 4.05, 5.0, 5.74, -0.27, -0.2, 'metal', PLACA);
  caja(1.15, 3.9, 5.02, 5.45, -0.31, -0.27, 'liso', CIAN);
  aviso('frente', 1.18, 3.87, 5.04, 5.43, -0.325, 'LABORATORIO VEJARANO', {fondo: CIAN, tinta: 0xffffff});
  caja(0.9, 2.42, 5.43, 5.51, -0.36, -0.2, 'liso', 0xd8432f);

  // ---------- Lower sign ----------
  caja(0.55, 4.44, 3.84, 4.58, -0.2, 0, 'liso', AZUL);
  caja(1.12, 4.05, 3.89, 4.54, -0.27, -0.2, 'metal', PLACA);
  aviso('frente', 2.25, 4.0, 4.34, 4.52, -0.285, 'SALUD OCUPACIONAL', {fondo: PLACA, tinta: 0x3c4148});
  caja(1.1, 3.8, 3.9, 4.29, -0.31, -0.27, 'liso', CIAN);
  aviso('frente', 1.13, 3.77, 3.92, 4.27, -0.325, 'LABORATORIO VEJARANO', {fondo: CIAN, tinta: 0xffffff});
  caja(0.9, 2.4, 4.29, 4.36, -0.36, -0.2, 'liso', 0x6cc04a);

  // Street number
  aviso('frente', 2.95, 3.35, 3.58, 3.73, -0.045, '84-18', {fondo: 0x22262c, tinta: 0xffffff});

  // Floodlights on the parapet
  for (const x of [0.55, 2.4, 4.1]) {
    caja(x - 0.03, x + 0.03, 7.04, 7.1, 0.02, 0.12, 'metal', NEGRO);
    caja(x - 0.12, x + 0.12, 7.08, 7.19, -0.08, 0.12, 'metal', NEGRO);
  }

  // ---------- Ground floor ----------
  caja(0, 0.3, 0, 3.5, 0, 0.25, 'liso', GRIS);
  caja(6.85, W, 0, 3.5, 0, 0.25, 'liso', GRIS);
  caja(0.3, 2.2, 0, 0.28, 0.08, 0.25, 'liso', NEGRO);
  caja(4.15, 6.85, 0, 0.28, 0.08, 0.25, 'liso', NEGRO);
  // Shopfront glass
  ventana('frente', 0.3, 2.2, 0.28, 3.46, 0.24, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05});
  ventana('frente', 4.15, 6.85, 0.28, 3.46, 0.24, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2});
  // Double glass door with transom
  ventana('frente', 2.2, 3.17, 0.22, 2.75, 0.24, {vidrio: 0x1b2123, marco: MARCO, grosor: 0.05, saliente: 0.07});
  ventana('frente', 3.17, 4.15, 0.22, 2.75, 0.24, {vidrio: 0x1b2123, marco: MARCO, grosor: 0.05, saliente: 0.07});
  ventana('frente', 2.2, 4.15, 2.75, 3.46, 0.24, {vidrio: 0x1b2123, marco: MARCO, grosor: 0.05, saliente: 0.07});
  caja(3.02, 3.06, 0.95, 1.85, 0.1, 0.24, 'metal', 0xd0d3d5);
  caja(3.28, 3.32, 0.95, 1.85, 0.1, 0.24, 'metal', 0xd0d3d5);
  // Entrance platform
  caja(1.95, 5.2, 0, 0.2, -0.85, 0.25, 'concreto', 0x292b2e);

  // Vinyl lettering on the left pane
  const vin = {fondo: 0x2b3534, tinta: 0xf2f5f3};
  pano('frente', 1.5, 1.68, 2.98, 3.12, 0.17, 'liso', 0x6cc04a);
  aviso('frente', 1.0, 2.1, 2.7, 2.92, 0.17, '3046617785', vin);
  aviso('frente', 1.0, 2.1, 2.45, 2.67, 0.17, '3185701226', vin);
  aviso('frente', 1.0, 2.1, 2.02, 2.24, 0.17, '6028353815', vin);
  aviso('frente', 0.42, 2.1, 1.54, 1.72, 0.17, 'Horario de atención', vin);
  aviso('frente', 0.42, 2.1, 1.35, 1.52, 0.17, 'Lunes a sábado', vin);
  aviso('frente', 0.42, 2.1, 1.17, 1.34, 0.17, '6:00 am a 9:00 pm', vin);
  aviso('frente', 0.42, 2.1, 0.98, 1.15, 0.17, 'Domingos y festivos', vin);
  aviso('frente', 0.42, 2.1, 0.8, 0.97, 0.17, '7:00 am a 5:00 pm', vin);

  // Blue poster behind the right-hand shopfront
  pano('frente', 5.62, 6.08, 0.7, 1.95, 0.17, 'liso', 0x2f7fb5);
  pano('frente', 5.7, 6.0, 0.8, 1.85, 0.16, 'liso', 0x79b4d4);

  // Downpipe at the left edge
  caja(0.03, 0.1, 0, 6.9, -0.07, 0, 'metal', 0x9a9da0);

  // ---------- Rear facade (inferred) ----------
  rejilla(0.6, 6.5, 4.1, 5.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: 0x44525a, marco: 0xc9cbca, saliente: 0.06, nx: 2});
    pano('fondo', a0, a1, y0, y1, D - 0.001, 'vidrio', 0x44525a);
  }, {margenX: 0.25, margenY: 0.15});
  pano('fondo', 0.9, 1.9, 0, 2.2, D - 0.001, 'metal', 0x5a5e62);
  pano('fondo', 3.0, 5.8, 1.0, 2.4, D - 0.001, 'vidrio', 0x44525a);
}
