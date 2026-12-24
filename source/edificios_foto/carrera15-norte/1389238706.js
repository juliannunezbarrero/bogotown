export const medidas = { ancho: 21.5, fondo: 4.0, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 21.5, D = 4.0;
  const BLANCO = 0xe4e5e3, GRIS = 0xb9bcbd, OSCURO = 0x25282b, NEGRO = 0x17191b;
  const VID = 0x35434b, AZUL = 0x1f4f9c, ZINC = 0xa4a9ab;
  const PX = 8, PY = 8.4, YL = 6.2, YR = 5.1, YB = 5.0;

  // ---- Main volumes ----
  caja(0, 10, 0, 3.7, 0, D, 'liso', BLANCO);
  caja(10, W, 0, 3.7, 1.3, D, 'liso', 0x3a3d40);
  caja(0, W, 3.7, YB, 0, D, 'liso', BLANCO);

  // ---- Asymmetric gable, front and back ----
  for (const z of [0, D]) {
    cuad([0, YB, z], [PX, YB, z], [PX, PY, z], [0, YL, z], 'liso', BLANCO);
    cuad([PX, YB, z], [W, YB, z], [W, YR, z], [PX, PY, z], 'liso', BLANCO);
  }
  pano('izq', 0, D, YB, YL, 0, 'liso', BLANCO);
  pano('der', 0, D, YB, YR, W, 'liso', BLANCO);

  // ---- Metal roof ----
  const ZF = -0.15;
  cuad([0, YL, ZF], [PX, PY, ZF], [PX, PY, D], [0, YL, D], 'metal', ZINC);
  cuad([PX, PY, ZF], [W, YR, ZF], [W, YR, D], [PX, PY, D], 'metal', ZINC);
  // edge flashing
  cuad([0, YL - 0.22, ZF], [PX, PY - 0.22, ZF], [PX, PY, ZF], [0, YL, ZF], 'metal', GRIS);
  cuad([PX, PY - 0.22, ZF], [W, YR - 0.22, ZF], [W, YR, ZF], [PX, PY, ZF], 'metal', GRIS);
  cuad([0, YL - 0.22, ZF], [PX, PY - 0.22, ZF], [PX, PY - 0.22, 0], [0, YL - 0.22, 0], 'metal', GRIS);
  cuad([PX, PY - 0.22, ZF], [W, YR - 0.22, ZF], [W, YR - 0.22, 0], [PX, PY - 0.22, 0], 'metal', GRIS);
  caja(PX - 0.15, PX + 0.15, PY - 0.08, 8.5, ZF, D, 'metal', GRIS);
  // sheet joints
  for (let i = 1; i < 8; i++) {
    const z = i * 0.5;
    cuad([0, YL + 0.02, z], [PX, PY + 0.02, z], [PX, PY + 0.02, z + 0.05], [0, YL + 0.02, z + 0.05], 'metal', 0x83898c);
    cuad([PX, PY + 0.02, z], [W, YR + 0.02, z], [W, YR + 0.02, z + 0.05], [PX, PY + 0.02, z + 0.05], 'metal', 0x83898c);
  }

  // ---- Left section: two-level glazed shopfront ----
  caja(0, 4.8, 5.15, 5.75, -0.18, 0.02, 'liso', NEGRO);
  aviso('frente', 1.0, 3.8, 5.24, 5.66, -0.2, 'GENIAL', {fondo: NEGRO, tinta: 0xd8c08a});
  ventana('frente', 0.15, 4.7, 3.55, 5.1, 0, {vidrio: VID, marco: OSCURO, nx: 5, ny: 1});
  ventana('frente', 0.15, 2.9, 0.15, 2.85, 0, {vidrio: VID, marco: OSCURO, nx: 3, ny: 2});
  ventana('frente', 3.0, 4.7, 0.05, 2.85, 0, {vidrio: 0x2b363c, marco: OSCURO, nx: 2, ny: 1});
  caja(0, 4.8, 2.9, 3.5, -0.08, 0.02, 'liso', OSCURO);
  // striped awning
  const n = 12, aw = 4.6 / n;
  for (let i = 0; i < n; i++) {
    const c = i % 2 ? 0xe6e4de : 0x4a4e52;
    const a = 0.1 + i * aw;
    inclinado(a, a + aw, 2.75, -1.1, 3.4, -0.08, 'liso', c);
    pano('frente', a, a + aw, 2.52, 2.75, -1.1, 'liso', c);
  }

  // ---- Centre section: white wall with upper strip window ----
  ventana('frente', 5.3, 8.6, 4.55, 5.65, 0, {vidrio: 0x2a343a, marco: OSCURO, nx: 4, ny: 1});
  caja(4.8, 5.05, 0, 5.75, -0.1, 0.02, 'liso', GRIS);
  ventana('frente', 5.2, 7.5, 0.1, 3.2, 0, {vidrio: VID, marco: OSCURO, nx: 3, ny: 2});
  ventana('frente', 7.65, 9.75, 0.1, 3.2, 0, {vidrio: VID, marco: OSCURO, nx: 2, ny: 2});

  // ---- Dark canopy ----
  caja(4.8, W, 3.4, 3.65, -1.2, 0.05, 'metal', OSCURO);
  for (const x of [5.0, 9.9, 13.7, 17.5, 21.3]) {
    caja(x - 0.06, x + 0.06, 0, 3.4, -1.12, -1.0, 'metal', 0x3b3f42);
  }

  // ---- Service bays, recessed ----
  for (const x of [10, 13.6, 17.4, 21.2]) {
    caja(x, x + 0.3, 0, 3.7, 0, 1.32, 'liso', 0x8f9496);
  }
  const bahias = [[10.3, 13.6], [13.9, 17.4], [17.7, 21.2]];
  bahias.forEach(([a, b], k) => {
    caja(a, b, 3.0, 3.7, 0.05, 1.32, 'liso', NEGRO);
    if (k === 1) {
      ventana('frente', a + 0.1, b - 0.1, 0.1, 2.9, 1.3, {vidrio: 0x2b363c, marco: OSCURO, nx: 3, ny: 2});
    } else {
      // product and tyre racks
      pano('frente', a, b, 0, 3.0, 1.28, 'liso', 0x1e2022);
      for (let j = 0; j < 3; j++) {
        const y = 0.35 + j * 0.85;
        caja(a + 0.1, b - 0.1, y, y + 0.06, 0.9, 1.3, 'metal', 0x8b8f91);
        for (let i = 0; i < 7; i++) {
          const x = a + 0.2 + i * 0.41;
          caja(x, x + 0.29, y + 0.06, y + 0.62, 0.95, 1.29, 'liso', (i + j) % 4 === 3 ? 0x8d2a26 : 0x0f1011);
        }
      }
    }
    aviso('frente', a + 0.4, b - 0.4, 3.05, 3.36, 0.03, ['LLANTAS', 'LUBRICANTES', 'FRENOS'][k], {fondo: NEGRO, tinta: 0xe8e8e8});
  });

  // ---- Mobil Serviteca sign ----
  caja(10.6, 21.4, 3.65, 4.45, -0.3, 0.05, 'liso', AZUL);
  aviso('frente', 13.4, 19.6, 3.72, 4.38, -0.32, 'Serviteca', {fondo: AZUL, tinta: 0xffffff});
  caja(10.6, 15.6, 4.45, 5.65, -0.3, 0.05, 'liso', 0xf2f3f3);
  aviso('frente', 10.8, 15.4, 4.5, 5.6, -0.32, 'Mobil', {fondo: 0xf2f3f3, tinta: 0x1b3f94});
  caja(10.6, 21.4, 4.4, 4.48, -0.33, 0, 'liso', 0xc9252c);

  // ---- Left side ----
  ventana('izq', 0.4, 3.4, 0.15, 2.85, 0, {vidrio: VID, marco: OSCURO, nx: 3, ny: 2, saliente: 0});
  ventana('izq', 0.4, 3.4, 3.6, 5.0, 0, {vidrio: VID, marco: OSCURO, nx: 3, ny: 1, saliente: 0});

  // ---- Back: plain wall with plinth, pilasters and high windows ----
  pano('fondo', 0, W, 0, 0.5, D, 'concreto', 0x8c8d8b);
  for (let i = 0; i < 5; i++) {
    const a = 1.2 + i * 4.1;
    ventana('fondo', a, a + 2.2, 3.4, 4.3, D, {vidrio: VID, marco: 0x6d7274, nx: 3, ny: 1, saliente: 0});
  }
}
