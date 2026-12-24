export const medidas = { ancho: 18.2, fondo: 9.0, alto: 5.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 18.2, D = 9.0, H = 5.65, S = 4.75;
  const blanco = 0xd9dad8, blanco2 = 0xc6c8c7, junta = 0xaeb1b1;
  const amarillo = 0xd6962c, naranja = 0xcf5f2b, azul = 0x24408f;
  const gris = 0x8f8f8b, oscuro = 0x34383c;

  // ---- Flat service-station canopy ----
  caja(0, W, S, 5.4, 0, D, 'liso', blanco);
  caja(0, W, 5.4, H, 0, 0.2, 'liso', blanco);
  caja(0, W, 5.4, H, D - 0.2, D, 'liso', blanco);
  caja(0, 0.2, 5.4, H, 0.2, D - 0.2, 'liso', blanco);
  caja(W - 0.2, W, 5.4, H, 0.2, D - 0.2, 'liso', blanco);
  techo(0.2, W - 0.2, 0.2, D - 0.2, 5.42, 'metal', 0x9a9d9d);
  // Soffit
  cuad([0, S - 0.01, 0], [W, S - 0.01, 0], [W, S - 0.01, D], [0, S - 0.01, D], 'liso', blanco2);
  // Fascia: lower trim and panel joints
  pano('frente', 0, W, S, S + 0.07, -0.012, 'liso', junta);
  pano('fondo', 0, W, S, S + 0.07, D - 0.001 + 0.001, 'liso', junta);
  for (let i = 1; i < 6; i++) {
    const x = i * W / 6;
    pano('frente', x - 0.012, x + 0.012, S + 0.07, H, -0.01, 'liso', junta);
  }
  // Soffit seams and light fittings
  for (let i = 0; i < 4; i++) {
    const x = 6.9 + i * 2.9;
    for (let j = 0; j < 2; j++) {
      const z = 2.1 + j * 4.2;
      cuad([x, S - 0.025, z], [x + 0.7, S - 0.025, z], [x + 0.7, S - 0.025, z + 0.7], [x, S - 0.025, z + 0.7], 'liso', 0xf3f2e8);
    }
  }

  // ---- Yellow columns with islands and pumps ----
  for (const x of [5.6, 13.7]) {
    caja(x - 0.6, x + 0.6, 0, 0.18, 1.9, 7.1, 'concreto', gris);
    caja(x - 0.21, x + 0.21, 0.18, S, 4.25, 4.75, 'liso', amarillo);
    caja(x - 0.27, x + 0.27, 0.18, 0.95, 4.19, 4.81, 'liso', gris);
    caja(x - 0.26, x + 0.26, 0.95, 1.85, 4.2, 4.8, 'liso', naranja);
    caja(x - 0.32, x + 0.32, S - 0.15, S, 4.14, 4.86, 'metal', amarillo);
    // Pumps
    for (const z of [2.7, 5.7]) {
      caja(x - 0.28, x + 0.28, 0.18, 1.95, z, z + 0.7, 'liso', 0xe4e4e0);
      caja(x - 0.3, x + 0.3, 1.95, 2.15, z - 0.02, z + 0.72, 'liso', naranja);
      pano('der', z + 0.1, z + 0.6, 1.3, 1.75, x + 0.29, 'vidrio', 0x2b3338);
      pano('izq', z + 0.1, z + 0.6, 1.3, 1.75, x - 0.29, 'vidrio', 0x2b3338);
      pano('der', z + 0.1, z + 0.6, 0.35, 1.1, x + 0.29, 'liso', azul);
      pano('izq', z + 0.1, z + 0.6, 0.35, 1.1, x - 0.29, 'liso', azul);
    }
    // Yellow tubular guards at both ends of the island
    for (const z of [2.05, 6.87]) {
      caja(x - 0.5, x - 0.42, 0.18, 1.05, z, z + 0.08, 'metal', amarillo);
      caja(x + 0.42, x + 0.5, 0.18, 1.05, z, z + 0.08, 'metal', amarillo);
      caja(x - 0.5, x + 0.5, 1.05, 1.13, z, z + 0.08, 'metal', amarillo);
    }
  }

  // ---- White service room below the left end ----
  const kx0 = 0.3, kx1 = 4.7, kz0 = 1.3, kz1 = 8.2;
  caja(kx0, kx1, 0, S, kz0, kz1, 'liso', 0xd3d6d8);
  pano('frente', kx0, kx1, 0, 0.25, kz0 - 0.012, 'concreto', gris);
  pano('der', kz0, kz1, 0, 0.25, kx1 + 0.012, 'concreto', gris);
  pano('izq', kz0, kz1, 0, 0.25, kx0 - 0.012, 'concreto', gris);
  pano('fondo', kx0, kx1, 0, 0.25, kz1 + 0.012, 'concreto', gris);
  ventana('frente', 0.6, 3.15, 0.6, 2.75, kz0, {vidrio: 0x3b474e, marco: oscuro, nx: 3, ny: 1});
  ventana('frente', 3.35, 4.4, 0.05, 2.75, kz0, {vidrio: 0x3b474e, marco: oscuro, nx: 1, ny: 1});
  ventana('der', 1.8, 3.6, 1.0, 2.6, kx1, {vidrio: 0x3b474e, marco: oscuro, nx: 2, ny: 1});
  // Metal service door and rear window
  pano('der', 6.2, 7.2, 0.02, 2.2, kx1 + 0.02, 'metal', 0x737a7e);
  ventana('fondo', 1.5, 3.5, 1.5, 2.5, kz1, {vidrio: 0x3b474e, marco: oscuro, nx: 2, ny: 1});
  // Vertical cladding joints
  for (let i = 1; i < 5; i++) {
    const z = kz0 + i * (kz1 - kz0) / 5;
    pano('der', z - 0.012, z + 0.012, 2.75, S, kx1 + 0.01, 'liso', junta);
    pano('izq', z - 0.012, z + 0.012, 0.25, S, kx0 - 0.01, 'liso', junta);
  }

  // ---- Blue panelled enclosure behind the left column ----
  const bx0 = 6.5, bx1 = 9.0, bz0 = 7.3, bz1 = 8.7;
  caja(bx0, bx1, 0, 2.3, bz0, bz1, 'metal', azul);
  for (let i = 1; i < 5; i++) {
    const x = bx0 + i * (bx1 - bx0) / 5;
    pano('frente', x - 0.015, x + 0.015, 0, 2.3, bz0 - 0.012, 'metal', 0x182c69);
    pano('fondo', x - 0.015, x + 0.015, 0, 2.3, bz1 + 0.012, 'metal', 0x182c69);
  }
}
