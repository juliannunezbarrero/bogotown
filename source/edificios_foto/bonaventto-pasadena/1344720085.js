export const medidas = { ancho: 12, fondo: 22.6, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa65a3e, LAD2 = 0x8a4632, GRIS = 0x73777c, GRIS2 = 0x85898d;
  const ROSA = 0xa8776c, NEGRO = 0x25221f, TAPA = 0xb0705a, METAL = 0x9a9fa3;
  const VID = 0xa9b4ba, MARCO = 0xc3c6c7, OSC = 0x3a3d40;
  const niveles = [3.7, 6.4, 9.1, 11.8];
  const ATRAS = 19;

  // ---------- main volumes ----------
  caja(0, 12, 0, 3.4, 2.4, ATRAS, 'ladrillo', LAD2);
  caja(0, 6.4, 3.4, 14.5, 1.3, ATRAS, 'ladrillo', LAD);
  caja(7.5, 11.95, 3.4, 14.9, 0, ATRAS, 'ladrillo', LAD);
  caja(11.95, 12, 3.4, 14.9, 0, ATRAS, 'liso', ROSA);
  // tall grey wall between the balconies and the brick bay
  caja(6.4, 7.5, 3.4, 15.4, -0.3, ATRAS, 'concreto', GRIS);
  // left side jamb closing the balconies
  caja(0, 0.22, 3.4, 14.5, 0, 1.3, 'ladrillo', LAD);
  // low rear volume
  caja(0, 12, 0, 3.2, ATRAS, 22.6, 'ladrillo', LAD);
  techo(0.1, 11.9, ATRAS, 22.5, 3.22, 'concreto', 0x8d8a84);

  // ---------- slab above the ground floor ----------
  caja(0, 6.4, 3.3, 3.75, -1.1, 2.4, 'concreto', GRIS);
  caja(6.4, 12, 3.3, 3.75, -0.45, 2.4, 'concreto', GRIS);

  // ---------- balconies ----------
  niveles.forEach((y, i) => {
    if (i > 0) caja(0, 6.4, y - 0.38, y + 0.05, -1.1, 1.3, 'concreto', GRIS);
    // floor to ceiling glazing, brick pier to its right
    ventana('frente', 0.35, 4.7, y + 0.08, y + 2.25, 1.3,
      {vidrio: VID, marco: MARCO, nx: 3, ny: 1, grosor: 0.07});
    caja(4.8, 6.4, y + 0.05, y + 2.32, 0.75, 1.3, 'ladrillo', LAD);
    // railing with horizontal bars
    for (let k = 0; k < 5; k++) {
      const h = y + 0.22 + k * 0.19;
      const g = k === 4 ? 0.05 : 0.025;
      caja(0.05, 6.35, h, h + g, -1.04, -1.04 + g, 'metal', METAL);
      caja(0.05, 0.05 + g, h, h + g, -1.04, 0.02, 'metal', METAL);
      caja(6.35 - g, 6.35, h, h + g, -1.04, -0.28, 'metal', METAL);
    }
    for (let k = 0; k <= 5; k++) {
      const x = 0.05 + k * 1.25;
      caja(x, x + 0.045, y + 0.04, y + 1.02, -1.05, -1.0, 'metal', METAL);
    }
    // a few planters
    if (i > 0) {
      caja(4.9, 5.9, y + 0.05, y + 0.4, -0.75, -0.4, 'liso', 0x6b4a38);
      caja(4.95, 5.85, y + 0.4, y + 0.75, -0.72, -0.43, 'liso', 0x3f5a30);
    }
  });

  // ---------- brick bay on the right ----------
  niveles.forEach((y) => {
    ventana('frente', 9.3, 11.5, y + 0.8, y + 2.25, 0,
      {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    caja(9.2, 11.6, y + 0.68, y + 0.79, -0.1, 0, 'ladrillo', LAD2);
  });

  // ---------- top and roof ----------
  caja(0, 6.4, 14.35, 14.95, -1.1, 1.6, 'concreto', GRIS2);
  caja(0, 0.2, 14.5, 14.95, 1.6, ATRAS, 'ladrillo', LAD);
  caja(0.2, 6.4, 14.5, 14.95, ATRAS - 0.2, ATRAS, 'ladrillo', LAD);
  techo(0.2, 6.4, 1.6, ATRAS - 0.2, 14.53, 'concreto', 0x8d8a84);
  techo(7.6, 11.8, 0.2, ATRAS - 0.2, 14.92, 'concreto', 0x8d8a84);
  caja(7.5, 12, 14.9, 15.15, 0, 0.18, 'ladrillo', LAD);
  caja(11.82, 12, 14.9, 15.15, 0.18, ATRAS, 'liso', ROSA);
  caja(7.5, 11.82, 14.9, 15.15, ATRAS - 0.18, ATRAS, 'ladrillo', LAD);
  // stair and lift housing
  caja(4.2, 8.6, 14.5, 16.75, 9, 13.5, 'ladrillo', LAD);
  caja(4.1, 8.7, 16.75, 16.9, 8.9, 13.6, 'concreto', GRIS);
  ventana('frente', 5, 6, 15.5, 16.3, 9, {vidrio: VID, marco: OSC});

  // ---------- recessed ground floor ----------
  caja(0, 0.35, 0, 3.3, 0, 2.4, 'ladrillo', LAD);
  caja(6.4, 7.5, 0, 3.3, 0, 2.4, 'ladrillo', LAD);
  caja(11.4, 12, 0, 3.3, -0.3, 2.4, 'ladrillo', LAD);
  // raised platforms
  caja(0.35, 4.3, 0, 1.2, 0, 2.4, 'ladrillo', LAD2);
  caja(7.5, 11.4, 0, 1.2, 0, 2.4, 'ladrillo', LAD2);
  // semi-basement garage with dark grille
  caja(4.3, 6.4, 0, 2.0, 0.1, 2.4, 'ladrillo', LAD);
  caja(4.3, 6.4, 2.0, 2.1, 0.02, 2.4, 'ladrillo', TAPA);
  pano('frente', 4.4, 6.35, 0.02, 1.85, 0.08, 'metal', NEGRO);
  for (let k = 0; k <= 13; k++) {
    const x = 4.4 + k * 0.146;
    caja(x, x + 0.045, 0, 1.85, 0.03, 0.1, 'metal', 0x4a3a30);
  }
  // ground floor openings
  ventana('frente', 0.8, 2.3, 1.75, 3.05, 2.4, {vidrio: 0x7f8c90, marco: OSC, nx: 2});
  ventana('frente', 2.8, 4.2, 1.22, 3.15, 2.4, {vidrio: 0x8b989c, marco: OSC, nx: 2});
  ventana('frente', 8.3, 10.3, 1.75, 3.05, 2.4, {vidrio: 0x7f8c90, marco: OSC, nx: 3});

  // sloping brick parapet with a lighter coping
  const murete = (x0, x1, h0, h1, z0, z1) => {
    cuad([x0, 0, z0], [x1, 0, z0], [x1, h1, z0], [x0, h0, z0], 'ladrillo', LAD);
    cuad([x0, 0, z1], [x1, 0, z1], [x1, h1, z1], [x0, h0, z1], 'ladrillo', LAD);
    cuad([x0, 0, z0], [x0, 0, z1], [x0, h0, z1], [x0, h0, z0], 'ladrillo', LAD);
    cuad([x1, 0, z0], [x1, 0, z1], [x1, h1, z1], [x1, h1, z0], 'ladrillo', LAD);
    cuad([x0, h0, z0], [x1, h1, z0], [x1, h1, z1], [x0, h0, z1], 'ladrillo', TAPA);
  };
  // entrance stair on the left, climbing to the right
  murete(0.35, 3.3, 0.75, 2.1, -1.45, -1.2);
  murete(0.35, 3.3, 0.75, 2.1, -0.2, 0.02);
  for (let k = 0; k < 7; k++) {
    caja(0.45 + k * 0.4, 3.3, k * 0.171, (k + 1) * 0.171, -1.2, -0.2, 'concreto', 0x77706a);
  }
  caja(3.3, 4.3, 0, 1.2, -1.45, 0, 'ladrillo', LAD);
  caja(3.3, 4.3, 1.2, 2.1, -1.45, -1.25, 'ladrillo', LAD);
  caja(4.1, 4.3, 1.2, 2.1, -1.25, 0, 'ladrillo', LAD);
  // big ramp wall on the right
  murete(6.5, 8.2, 1.2, 1.2, -1.45, -1.2);
  murete(8.2, 11.9, 1.2, 2.75, -1.45, -1.2);
  murete(7.5, 11.4, 1.5, 2.5, -0.15, 0.05);
  caja(6.5, 6.75, 0, 1.2, -1.2, 0, 'ladrillo', LAD);
  caja(11.65, 11.9, 0, 2.75, -1.2, -0.3, 'ladrillo', LAD);
  caja(6.75, 11.65, 0, 0.95, -1.2, -0.15, 'liso', 0x3b4a2c);

  // ---------- rear facade ----------
  niveles.forEach((y) => {
    ventana('fondo', 0.9, 3.0, y + 0.8, y + 2.25, ATRAS, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 3.9, 5.7, y + 0.8, y + 2.25, ATRAS, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 8.6, 10.9, y + 0.8, y + 2.25, ATRAS, {vidrio: VID, marco: MARCO, nx: 3});
  });
  ventana('fondo', 1.2, 4.2, 0.3, 2.5, 22.6, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0});
  ventana('fondo', 7.6, 10.6, 0.9, 2.5, 22.6, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0});
}
