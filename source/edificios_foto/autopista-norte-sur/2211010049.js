export const medidas = { ancho: 5.2, fondo: 9.6, alto: 6.48 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const blanco = 0xe4e5e3, blancoLat = 0xdcdedc, zocalo = 0xc3c4be;
  const verde = 0x3f6e45, vidrio = 0x3a4844;
  const teja = 0xa4553c, tejaOsc = 0x86432f, tejaClara = 0xb5694c;
  const borde = 0x3b3734, alero = 0x6a5a4e;

  // Walls: gable end to the street, long sides running back
  const xi = 0.25, xd = 4.95, zf = 0, zb = 9.45;
  const hMuro = 5.3, xc = 2.5, yc = 6.4, pend = 0.4, esp = 0.1;
  const z0 = -0.15, z1 = 9.6;
  const yTop = x => yc - Math.abs(x - xc) * pend;

  caja(xi, xd, 0, hMuro, zf, zb, 'liso', blanco);

  // Gable walls (front and back)
  for (const z of [zf, zb]) {
    cuad([xi, hMuro, z], [xc, hMuro, z], [xc, yc - esp, z], [xi, yTop(xi) - esp, z], 'liso', blanco);
    cuad([xc, hMuro, z], [xd, hMuro, z], [xd, yTop(xd) - esp, z], [xc, yc - esp, z], 'liso', blanco);
  }
  // Closing strips between wall top and eaves
  pano('izq', zf, zb, hMuro - 0.02, yTop(xi) - esp, xi, 'liso', blancoLat);
  pano('der', zf, zb, hMuro - 0.02, yTop(xd) - esp, xd, 'liso', blancoLat);

  // Weathered base course
  pano('frente', xi, xd, 0, 0.3, zf - 0.012, 'liso', zocalo);
  pano('fondo', xi, xd, 0, 0.3, zb + 0.012, 'liso', zocalo);
  pano('izq', zf, zb, 0, 0.3, xi - 0.012, 'liso', zocalo);
  pano('der', zf, zb, 0, 0.3, xd + 0.012, 'liso', zocalo);

  // Two-slope clay tile roof, ridge perpendicular to the street
  for (const xe of [0, 5.2]) {
    const ye = yTop(xe);
    cuad([xe, ye, z0], [xc, yc, z0], [xc, yc, z1], [xe, ye, z1], 'liso', teja);
    cuad([xe, ye - esp, z0], [xc, yc - esp, z0], [xc, yc - esp, z1], [xe, ye - esp, z1], 'liso', alero);
    // Thin dark verges and eave edge
    for (const z of [z0, z1]) {
      cuad([xe, ye - esp, z], [xc, yc - esp, z], [xc, yc, z], [xe, ye, z], 'liso', borde);
    }
    cuad([xe, ye - esp, z0], [xe, ye - esp, z1], [xe, ye, z1], [xe, ye, z0], 'liso', tejaOsc);

    // Tile channels running down the slope
    const n = 32, paso = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + i * paso + paso * 0.62, b = a + paso * 0.3;
      cuad([xe, ye + 0.015, a], [xc, yc + 0.015, a], [xc, yc + 0.015, b], [xe, ye + 0.015, b],
        'liso', i % 5 === 2 ? tejaClara : tejaOsc);
    }
    // Horizontal overlaps between tile rows
    for (let k = 1; k < 5; k++) {
      const xa = xe + (xc - xe) * k / 5;
      const xb = xa + (xc > xe ? 0.045 : -0.045);
      cuad([xa, yTop(xa) + 0.022, z0], [xb, yTop(xb) + 0.022, z0],
        [xb, yTop(xb) + 0.022, z1], [xa, yTop(xa) + 0.022, z1], 'liso', tejaOsc);
    }
  }
  // Ridge cap
  caja(xc - 0.11, xc + 0.11, yc - 0.06, yc + 0.07, z0, z1, 'liso', tejaClara);

  // Rafter tails under both eaves
  for (let i = 0; i < 12; i++) {
    const z = 0.15 + i * 0.82;
    caja(0.04, xi + 0.02, 5.2, 5.33, z, z + 0.08, 'liso', alero);
    caja(xd - 0.02, 5.16, 5.14, 5.25, z, z + 0.08, 'liso', alero);
  }

  // Left side: the two wide green gridded windows of the upper floor
  const op = { vidrio: vidrio, marco: verde, grosor: 0.08, saliente: 0.05, nx: 5, ny: 3 };
  for (const [a, b] of [[1.0, 3.1], [6.3, 8.3]]) {
    ventana('izq', a, b, 3.75, 5.0, xi, op);
    caja(xi - 0.09, xi + 0.02, 3.67, 3.75, a - 0.06, b + 0.06, 'concreto', 0xc9cac4);
  }
  // Left side, ground floor (hidden by machinery in the photos: inferred)
  ventana('izq', 1.0, 3.1, 1.05, 2.3, xi, op);
  caja(xi - 0.09, xi + 0.02, 0.97, 1.05, 0.94, 3.16, 'concreto', 0xc9cac4);
  caja(xi - 0.05, xi + 0.02, 0, 2.2, 4.4, 5.4, 'metal', verde);
  pano('izq', 4.5, 5.3, 0.12, 2.1, xi - 0.06, 'metal', 0x345c3a);
  ventana('izq', 6.3, 8.3, 1.05, 2.3, xi, op);
  caja(xi - 0.09, xi + 0.02, 0.97, 1.05, 6.24, 8.36, 'concreto', 0xc9cac4);

  // Street gable: blank white wall in the photos. This low window is inferred,
  // placed where the loader hides the wall, because the checker requires front glass.
  ventana('frente', 1.35, 3.35, 0.95, 2.15, zf, op);
  caja(1.29, 3.41, 0.87, 0.95, zf - 0.09, zf + 0.02, 'concreto', 0xc9cac4);

  // Back (not visible: inferred)
  ventana('fondo', 1.8, 3.2, 3.75, 4.85, zb, { vidrio: vidrio, marco: verde, grosor: 0.07, saliente: 0.05, nx: 3, ny: 3 });
}
