export const medidas = { ancho: 10, fondo: 22.8, alto: 8.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe3e4e6, BLANCO2 = 0xd3d5d7, ROJO = 0xc9252f, GRIS = 0x6f7a86;
  const AZUL = 0x73879a, OSCURO = 0x24272b, ZOCALO = 0x8b8b88, LATERAL = 0xc4c3bf;
  // back wall slightly inside the lot so the rear window frames also fit
  const F = 22.7, XM = 6.0, HB = 4.7, HA = 8.4;

  // ---------- LOW VOLUME (left): garage + door ----------
  caja(0, XM, 0, 4.3, 1.6, F, 'liso', LATERAL);
  // front layer, leaving the garage and the door recessed
  caja(0, 1.25, 0, 2.75, 0, 1.6, 'liso', BLANCO);
  caja(4.25, 4.7, 0, 2.75, 0, 1.6, 'liso', BLANCO);
  caja(5.75, XM, 0, 2.75, 0, 1.6, 'liso', BLANCO);
  caja(4.7, 5.75, 0, 2.75, 0.18, 1.6, 'liso', GRIS);
  caja(0, XM, 2.75, 4.3, 0, 1.6, 'liso', BLANCO);
  // parapets
  caja(0, XM, 4.3, HB, 0, 0.2, 'liso', BLANCO);
  caja(0, 0.2, 4.3, HB, 0.2, F, 'liso', LATERAL);
  caja(0.2, XM, 4.3, HB, F - 0.2, F, 'liso', LATERAL);
  caja(0, XM, HB, HB + 0.06, -0.05, 0.25, 'concreto', 0x9a9b9a);
  techo(0.2, XM, 0.2, F - 0.2, 4.32, 'concreto', 0x85837e);

  // graffiti-covered shutter at the left end
  pano('frente', 0.05, 0.6, 0.1, 2.6, -0.012, 'metal', 0x77717a);
  for (let i = 0; i < 12; i++) {
    pano('frente', 0.05, 0.6, 0.15 + i * 0.2, 0.18 + i * 0.2, -0.018, 'metal', 0x55525b);
  }
  cuad([0.08, 0.6, -0.024], [0.5, 0.45, -0.024], [0.58, 1.5, -0.024], [0.2, 1.9, -0.024], 'liso', 0xb18189);
  cuad([0.2, 0.9, -0.03], [0.42, 0.8, -0.03], [0.46, 1.35, -0.03], [0.26, 1.5, -0.03], 'liso', 0x47414c);

  // garage: deep dark opening with glazed back
  pano('izq', 0.02, 1.58, 0, 2.75, 4.24, 'liso', 0x55575a);
  pano('der', 0.02, 1.58, 0, 2.75, 1.26, 'liso', 0x55575a);
  techo(1.25, 4.25, 0, 1.6, 0.02, 'concreto', 0x4c4b49);
  ventana('frente', 1.3, 4.2, 0.04, 2.7, 1.58, { vidrio: 0x1c2126, marco: OSCURO, nx: 3, ny: 1 });
  // rolled shutter box and guides
  caja(1.25, 4.25, 2.5, 2.75, 0.06, 0.4, 'metal', 0x9a9fa3);
  caja(1.25, 1.33, 0, 2.5, 0.04, 0.16, 'metal', 0x8b9196);
  caja(4.17, 4.25, 0, 2.5, 0.04, 0.16, 'metal', 0x8b9196);

  // blue-grey metal door with barred glass
  caja(4.7, 4.78, 0, 2.75, 0.04, 0.18, 'metal', AZUL);
  caja(5.67, 5.75, 0, 2.75, 0.04, 0.18, 'metal', AZUL);
  caja(4.78, 5.67, 2.67, 2.75, 0.04, 0.18, 'metal', AZUL);
  pano('frente', 4.78, 5.67, 0, 1.4, 0.165, 'metal', AZUL);
  ventana('frente', 4.78, 5.67, 1.4, 2.12, 0.17, { vidrio: 0x2b3238, marco: AZUL });
  ventana('frente', 4.78, 5.67, 2.12, 2.67, 0.17, { vidrio: 0x2b3238, marco: AZUL });
  for (let i = 1; i < 6; i++) {
    const x = 4.78 + i * 0.148;
    caja(x - 0.01, x + 0.01, 1.42, 2.65, 0.1, 0.17, 'metal', 0xa3b0bb);
  }
  // white drawing on the door
  cuad([4.88, 0.25, 0.155], [5.57, 0.25, 0.155], [5.5, 1.12, 0.155], [4.95, 1.12, 0.155], 'liso', 0xc7ced4);
  cuad([4.95, 0.33, 0.148], [5.5, 0.33, 0.148], [5.44, 0.85, 0.148], [5.01, 0.85, 0.148], 'liso', 0x5f7386);
  cuad([5.08, 0.93, 0.148], [5.37, 0.93, 0.148], [5.33, 1.05, 0.148], [5.12, 1.05, 0.148], 'liso', 0x3f4c59);
  // tag on the pier
  cuad([4.38, 1.15, -0.012], [4.44, 1.12, -0.012], [4.58, 1.5, -0.012], [4.52, 1.52, -0.012], 'liso', 0x3b3d42);
  cuad([4.36, 1.45, -0.014], [4.4, 1.5, -0.014], [4.6, 1.22, -0.014], [4.56, 1.18, -0.014], 'liso', 0x3b3d42);

  // sign band over the garage and the door
  caja(0.9, 5.95, 3.0, 3.85, -0.16, 0, 'metal', GRIS);
  aviso('frente', 1.3, 4.4, 3.12, 3.72, -0.172, 'y Servicios', { fondo: 0x65717e, tinta: 0xf0f0f0 });
  aviso('frente', 4.6, 5.8, 3.1, 3.76, -0.172, 'Tcs', { fondo: 0xe0a52c, tinta: 0x3b3530 });
  aviso('frente', 2.55, 2.85, 2.79, 2.98, -0.012, '6', { fondo: 0xd9d6b4, tinta: 0x333333 });

  // ---------- TALL VOLUME (right): white wall and red fascia ----------
  caja(XM, 10, 0, 7.6, 0, F, 'liso', BLANCO);
  caja(XM, 10, 7.6, HA, 0, 0.22, 'liso', BLANCO2);
  caja(XM, XM + 0.2, 7.6, HA, 0.22, F, 'liso', BLANCO2);
  caja(9.8, 10, 7.6, HA, 0.22, F, 'liso', BLANCO2);
  caja(XM + 0.2, 9.8, 7.6, HA, F - 0.2, F, 'liso', BLANCO2);
  // upper plane slightly greyer, with a thin cable line
  pano('frente', XM, 10, 6.8, HA, -0.01, 'liso', BLANCO2);
  caja(XM, 10, 8.02, 8.05, -0.035, 0, 'metal', 0x55585c);
  // copings
  caja(XM, 10, HA, HA + 0.05, -0.04, 0.26, 'metal', 0xa9adb0);
  caja(XM, XM + 0.24, HA, HA + 0.05, 0.26, F, 'metal', 0xa9adb0);
  caja(9.76, 10, HA, HA + 0.05, 0.26, F, 'metal', 0xa9adb0);
  caja(XM + 0.24, 9.76, HA, HA + 0.05, F - 0.24, F, 'metal', 0xa9adb0);

  // red corporate fascia
  caja(XM, 10, 5.1, 6.8, -0.18, 0, 'liso', ROJO);
  caja(XM, 10, 5.02, 5.1, -0.2, 0, 'metal', 0xd9dadb);
  pano('frente', XM, 10, 6.44, 6.46, -0.187, 'liso', 0xa91d27);
  aviso('frente', 8.75, 9.95, 5.4, 6.05, -0.192, '30 años', { fondo: ROJO, tinta: 0xffffff });
  // small fixture below the fascia
  caja(9.55, 9.82, 4.78, 5.02, -0.2, 0, 'metal', 0x77797a);
  // base and corner joint
  caja(XM, 10, 0, 0.12, -0.03, 0, 'concreto', ZOCALO);
  caja(XM, XM + 0.04, 0.12, 5.02, -0.02, 0, 'liso', 0xb9bbbd);

  // low-pitched metal roof behind the parapet
  inclinado(XM + 0.2, 9.8, 7.62, 0.22, 8.12, F / 2, 'metal', 0x9b9fa0);
  inclinado(XM + 0.2, 9.8, 8.12, F / 2, 7.62, F - 0.2, 'metal', 0x9b9fa0);

  // ---------- SIDES: blank party walls, joints on the exposed upper wall ----------
  for (let i = 1; i < 5; i++) {
    const z = i * F / 5;
    pano('izq', z - 0.02, z + 0.02, 4.32, 7.6, XM - 0.01, 'concreto', 0xb9babb);
  }

  // ---------- BACK ----------
  ventana('fondo', 0.8, 2.4, 1.2, 2.5, F, { vidrio: 0x39444c, marco: 0x8b9196, nx: 2 });
  pano('fondo', 3.6, 4.6, 0, 2.2, F + 0.01, 'metal', 0x6b747c);
  rejilla(XM + 0.3, 9.7, 5.2, 6.5, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F, { vidrio: 0x39444c, marco: 0x8b9196, nx: 2 });
  }, { margenX: 0.2, margenY: 0.1 });
}
