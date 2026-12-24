export const medidas = { ancho: 3.9, fondo: 8.2, alto: 6.85 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 3.9, D = 8.2;
  const muro = 0xc9c6ba, muroLado = 0xb9b6aa, sucio = 0xa39f92;
  const oscuro = 0x34322f, borde = 0x4b4845, amarillo = 0xb98f35, amarilloOsc = 0x9c7526;
  const xl = 0.06, xr = 3.84, zb = 8.14;
  const yBase = 5.9, yL = 6.02, yR = 6.46;
  const yTecho = x => yL + (yR - yL) * (x / W);

  // Massing: ground floor slightly recessed on the driveway side
  caja(0.2, xr, 0, 3.0, 0, zb, 'concreto', muro);
  caja(xl, xr, 2.95, yBase, 0, zb, 'concreto', muro);
  caja(xl, 0.2, 2.87, 2.95, 0, zb, 'liso', sucio);

  // Sloping top of the walls
  const a = yTecho(xl), b = yTecho(xr);
  cuad([xl, yBase, 0], [xr, yBase, 0], [xr, b, 0], [xl, a, 0], 'concreto', muro);
  cuad([xl, yBase, zb], [xr, yBase, zb], [xr, b, zb], [xl, a, zb], 'concreto', muroLado);
  cuad([xl, yBase, 0], [xl, yBase, zb], [xl, a, zb], [xl, a, 0], 'concreto', muroLado);
  cuad([xr, yBase, 0], [xr, yBase, zb], [xr, b, zb], [xr, b, 0], 'concreto', muroLado);

  // Single-pitch roof, rising to the right, with a thin dark edge
  const t = 0.07, zf = -0.07;
  cuad([0, yL + t, zf], [W, yR + t, zf], [W, yR + t, D], [0, yL + t, D], 'metal', 0x858682);
  cuad([0, yL, zf], [W, yR, zf], [W, yR, D], [0, yL, D], 'liso', borde);
  cuad([0, yL, zf], [W, yR, zf], [W, yR + t, zf], [0, yL + t, zf], 'liso', borde);
  cuad([0, yL, D], [W, yR, D], [W, yR + t, D], [0, yL + t, D], 'liso', borde);
  cuad([0, yL, zf], [0, yL, D], [0, yL + t, D], [0, yL + t, zf], 'liso', borde);
  cuad([W, yR, zf], [W, yR, D], [W, yR + t, D], [W, yR + t, zf], 'liso', borde);
  // Roof sheet ribs
  for (let i = 1; i < 14; i++) {
    const z = i * D / 14;
    cuad([0, yL + t + 0.015, z - 0.03], [W, yR + t + 0.015, z - 0.03],
         [W, yR + t + 0.015, z + 0.03], [0, yL + t + 0.015, z + 0.03], 'metal', 0x6f716e);
  }

  // TV antenna
  caja(2.58, 2.61, 6.2, 6.85, 0.8, 0.83, 'metal', 0x55585a);
  caja(2.25, 2.95, 6.72, 6.74, 0.8, 0.83, 'metal', 0x55585a);
  for (let i = 0; i < 5; i++) {
    const x = 2.27 + i * 0.16;
    caja(x, x + 0.02, 6.65, 6.81, 0.8, 0.83, 'metal', 0x55585a);
  }

  // Upper-floor window, two panes
  ventana('frente', 1.23, 2.69, 4.83, 5.8, 0, {vidrio: 0x424b57, marco: 0xd9dad6, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  caja(1.18, 2.74, 4.77, 4.83, -0.07, 0.02, 'concreto', sucio);

  // For-sale banner
  caja(1.1, 3.16, 3.15, 4.5, -0.05, 0.01, 'liso', 0xb8323a);
  pano('frente', 1.14, 3.12, 3.19, 4.46, -0.055, 'liso', 0xeceae6);
  aviso('frente', 1.2, 3.06, 3.75, 4.42, -0.065, 'SE VENDE', {fondo: 0xeceae6, tinta: 0xc5303a});
  aviso('frente', 1.46, 3.09, 3.23, 3.69, -0.065, '313 2429546', {fondo: 0xeceae6, tinta: 0x24242a});
  caja(1.2, 1.41, 3.36, 3.57, -0.07, -0.04, 'liso', 0x2fa66a);

  // Ground-floor front behind the gate: pale wall over a dark low band
  pano('frente', 0.3, 3.76, 0.05, 0.95, -0.012, 'liso', oscuro);
  caja(0.2, xr, 0.95, 1.02, -0.04, 0.01, 'concreto', sucio);
  for (let i = 0; i < 5; i++) {
    const x = 0.3 + i * 0.84;
    caja(x, x + 0.08, 0, 0.95, -0.03, 0.01, 'concreto', sucio);
  }

  // Yellow sliding gate in front
  const g0 = -0.56, g1 = -0.5, gt = 2.92;
  caja(3.78, W, 0, 2.7, -0.62, 0.05, 'concreto', 0xaaa9a3);
  caja(0, W, gt - 0.08, gt, g0, g1, 'metal', amarillo);
  caja(0, W, 1.52, 1.59, g0, g1, 'metal', amarillo);
  caja(0, W, 0.05, 0.15, g0, g1, 'metal', amarilloOsc);
  for (let i = 1; i < 28; i++) {
    const x = i * W / 28;
    caja(x - 0.016, x + 0.016, 0.1, gt - 0.04, g0 + 0.015, g1 - 0.01, 'metal', amarillo);
  }
  const postes = [0, 1.78, 2.86, 3.8];
  for (const x of postes) caja(x, x + 0.1, 0, gt + 0.03, g0 - 0.02, g1 + 0.02, 'metal', amarillo);
  caja(0.08, 0.72, 0.8, 1.56, g0 - 0.02, g0 + 0.03, 'metal', 0xc58a2e);
  // Gate ties back to the facade
  caja(0.2, 0.26, gt - 0.08, gt - 0.02, g1 - 0.02, 0.02, 'metal', amarilloOsc);

  // Left side, facing the driveway (inferred)
  ventana('izq', 1.5, 2.8, 4.5, 5.5, xl, {vidrio: 0x424b57, marco: 0xd9dad6, grosor: 0.05, saliente: 0.05, nx: 2});
  ventana('izq', 5.1, 6.4, 4.5, 5.5, xl, {vidrio: 0x424b57, marco: 0xd9dad6, grosor: 0.05, saliente: 0.05, nx: 2});
  caja(0.15, 0.22, 0, 2.15, 1.6, 2.5, 'metal', 0x6d6a62);
  ventana('izq', 4.0, 5.3, 1.1, 2.2, 0.2, {vidrio: 0x3c444d, marco: 0xd9dad6, grosor: 0.05, saliente: 0.05, nx: 2});
  pano('izq', 0, zb, 0, 0.35, 0.192, 'concreto', sucio);

  // Back (inferred); right side stays a blank party wall
  ventana('fondo', 1.3, 2.6, 4.5, 5.5, zb, {vidrio: 0x424b57, marco: 0xd9dad6, grosor: 0.05, saliente: 0.05, nx: 2});
  pano('fondo', 1.5, 2.4, 0, 2.1, zb + 0.015, 'metal', 0x6d6a62);
  pano('der', 0, zb, 0, 0.5, xr + 0.01, 'concreto', sucio);
}
