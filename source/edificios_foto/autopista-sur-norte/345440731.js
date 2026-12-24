// Interpretation: the lot between the marks is the low parking building between the yellow shop
// and the grey tower. Ground floor: recessed garage entrance. Upper floor: set back and glazed.
// The upper floor is largely hidden by the footbridge, so its height and the back are inferred.
export const medidas = { ancho: 7.4, fondo: 21.6, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.4, D = 21.6;
  const MURO = 0x737a86, OSCURO = 0x3d434e, PANEL = 0x4a515d, JUNTA = 0x2b3038;
  const CLARO = 0xb9b7b0, BLANCO = 0xd2d1cb, NEGRO = 0x1d2025, METAL = 0x858b94;
  const AMARILLO = 0xe3cf3a, VID = 0x51677a, LOSA = 0x6c6e70;
  const ZR = 3.2;   // back of the garage recess
  const ZU = 2.6;   // plane of the set-back upper floor
  const H1 = 3.6, H2 = 6.6;

  // ---------- Ground floor volumes ----------
  caja(0.1, W - 0.1, 0, H1 - 0.2, ZR, D - 0.15, 'concreto', MURO);
  caja(0, 0.4, 0, H1 - 0.2, 0, ZR, 'liso', MURO);
  caja(W - 0.35, W, 0, H1 - 0.2, 0, ZR, 'liso', MURO);
  // slab over the whole ground floor
  caja(0, W, H1 - 0.2, H1, 0, D, 'concreto', LOSA);
  // lintel over the entrance
  caja(0.4, W - 0.35, 2.75, H1 - 0.2, 0, 0.4, 'liso', OSCURO);
  // metal flashing along the front edge
  caja(0, W, H1 - 0.08, H1 + 0.06, -0.06, 0.12, 'metal', METAL);
  // entrance floor
  caja(0.4, W - 0.35, 0, 0.04, 0, ZR, 'concreto', 0x7d7c79);

  // ---------- Roller door on the left ----------
  caja(0.5, 2.95, 0, 2.7, ZR - 0.08, ZR, 'metal', NEGRO);
  for (let i = 1; i < 13; i++) {
    caja(0.55, 2.9, i * 0.2, i * 0.2 + 0.035, ZR - 0.11, ZR - 0.08, 'metal', 0x30343b);
  }
  caja(0.4, 0.52, 0, 2.8, ZR - 0.14, ZR, 'metal', PANEL);
  caja(2.93, 3.08, 0, 2.8, ZR - 0.14, ZR, 'metal', PANEL);
  caja(0.4, 3.08, 2.68, 2.85, ZR - 0.14, ZR, 'metal', PANEL);

  // ---------- Dark panelled wall on the right ----------
  caja(3.08, W - 0.35, 0, H1 - 0.2, ZR - 0.06, ZR, 'liso', PANEL);
  for (let i = 1; i < 4; i++) {
    const x = 3.08 + i * 0.99;
    pano('frente', x - 0.015, x + 0.015, 0.05, 3.35, ZR - 0.075, 'liso', JUNTA);
  }
  for (let j = 1; j < 3; j++) {
    pano('frente', 3.1, W - 0.37, j * 1.1 - 0.015, j * 1.1 + 0.015, ZR - 0.075, 'liso', JUNTA);
  }
  // attendant's window
  ventana('frente', 5.25, 6.75, 1.15, 2.1, ZR - 0.06, {vidrio: VID, marco: METAL, nx: 2, ny: 1});

  // ---------- Yellow parking signs ----------
  aviso('frente', 2.75, 4.05, 2.92, 3.22, -0.02, 'PARQUEADERO', {fondo: AMARILLO, tinta: 0x222222});
  aviso('frente', 4.6, 6.4, 2.92, 3.22, -0.02, 'ENTRADA  2', {fondo: AMARILLO, tinta: 0x222222});

  // ---------- Access barrier, red and white ----------
  caja(2.95, 3.2, 0, 1.1, 0.7, 0.95, 'metal', 0xd0d0cc);
  const tramo = (W - 0.35 - 3.2) / 8;
  for (let i = 0; i < 8; i++) {
    caja(3.2 + i * tramo, 3.2 + (i + 1) * tramo, 0.92, 1.01, 0.79, 0.86, 'liso', i % 2 ? 0xe6e4df : 0xb8322e);
  }

  // ---------- Set-back upper floor ----------
  caja(0.1, W - 0.1, H1, H2, ZU, D - 0.15, 'concreto', CLARO);
  // four glazed bays between light columns
  const x0 = 0.3, x1 = W - 0.3, paso = (x1 - x0) / 4;
  for (let i = 0; i < 4; i++) {
    const a = x0 + i * paso;
    ventana('frente', a + 0.12, a + paso - 0.12, 4.05, 6.15, ZU,
      {vidrio: VID, marco: BLANCO, nx: 2, ny: 2, grosor: 0.06});
  }
  for (let i = 0; i <= 4; i++) {
    const x = x0 + i * paso;
    caja(x - 0.1, x + 0.1, H1, H2, ZU - 0.16, ZU, 'liso', BLANCO);
  }
  caja(0.1, W - 0.1, 6.25, 6.45, ZU - 0.2, ZU, 'liso', BLANCO);
  // railing on the front terrace
  baranda('frente', 0.1, W - 0.1, H1, 0.25, {alto: 0.9, color: METAL, cada: 0.3});
  baranda('izq', 0.25, ZU, H1, 0.1, {alto: 0.9, color: METAL, cada: 0.4});
  baranda('der', 0.25, ZU, H1, W - 0.1, {alto: 0.9, color: METAL, cada: 0.4});

  // ---------- Sides: party walls with a few high windows ----------
  for (let i = 0; i < 4; i++) {
    const z = 5 + i * 4.2;
    ventana('izq', z, z + 1.6, 5.1, 6.0, 0.1, {vidrio: VID, marco: METAL, nx: 2, ny: 1});
    ventana('der', z, z + 1.6, 5.1, 6.0, W - 0.1, {vidrio: VID, marco: METAL, nx: 2, ny: 1});
  }
  for (let i = 0; i <= 4; i++) {
    const z = 3.9 + i * 4.2;
    caja(0.02, 0.1, 0, H2, z, z + 0.25, 'concreto', MURO);
    caja(W - 0.1, W - 0.02, 0, H2, z, z + 0.25, 'concreto', MURO);
  }

  // ---------- Back ----------
  const PB = D - 0.15;
  rejilla(0.4, W - 0.4, 4.1, 6.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, PB, {vidrio: VID, marco: METAL, nx: 2, ny: 2});
  }, {margenX: 0.25, margenY: 0.1});
  caja(0.9, 1.9, 0, 2.2, PB, PB + 0.06, 'metal', OSCURO);
  ventana('fondo', 3.0, 4.6, 1.1, 2.4, PB, {vidrio: VID, marco: METAL, nx: 2, ny: 1});
  ventana('fondo', 5.1, 6.7, 1.1, 2.4, PB, {vidrio: VID, marco: METAL, nx: 2, ny: 1});

  // ---------- Roof and parapets ----------
  techo(0.25, W - 0.25, ZU + 0.2, D - 0.25, H2 + 0.02, 'concreto', 0x77756f);
  caja(0, W, H2, 6.9, ZU - 0.2, ZU + 0.1, 'liso', MURO);
  caja(0, W, H2, 6.9, D - 0.3, D, 'concreto', MURO);
  caja(0, 0.22, H2, 6.9, ZU + 0.1, D - 0.3, 'concreto', MURO);
  caja(W - 0.22, W, H2, 6.9, ZU + 0.1, D - 0.3, 'concreto', MURO);
  caja(0, W, 6.9, 6.95, ZU - 0.2, ZU + 0.12, 'metal', METAL);
  // low skylights
  for (let i = 0; i < 3; i++) {
    const z = 5.5 + i * 3.6;
    caja(2.4, 5.0, H2, 6.78, z, z + 1.6, 'metal', METAL);
    techo(2.5, 4.9, z + 0.1, z + 1.5, 6.8, 'vidrio', VID);
  }
  // low ventilation units
  caja(1.0, 2.0, H2, 6.92, 17.2, 18.3, 'metal', 0x9a9d9f);
  caja(4.8, 6.0, H2, 6.92, 17.2, 18.3, 'metal', 0x9a9d9f);
}
