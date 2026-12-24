export const medidas = { ancho: 6.3, fondo: 12, alto: 5.67 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const gris = 0x7f8584, grisOsc = 0x565c5e, claro = 0xc9ccca, blanco = 0xe2e4e2;
  const marco = 0x3b4145, vidrio = 0x53636c, cubierta = 0x4b4e4e, alero = 0xa9aeac;
  const X0 = 0.35, X1 = 6.0, Z1 = 11.7, H = 5.0;

  // Main volume and plinth
  caja(X0, X1, 0, H, 0, Z1, 'liso', gris);
  caja(X0 - 0.05, X1 + 0.05, 0, 0.18, -0.05, Z1 + 0.05, 'concreto', 0x8d8e89);

  // Sloped roof slab with deep eaves
  const zf = -1.2, zb = 12, uf = 5.35, ub = 5.0, t = 0.3;
  const under = z => uf + (ub - uf) * (z - zf) / (zb - zf);
  const RX0 = 0, RX1 = 6.3;
  inclinado(RX0, RX1, uf + t, zf, ub + t, zb, 'concreto', cubierta);
  cuad([RX0, uf, zf], [RX1, uf, zf], [RX1, ub, zb], [RX0, ub, zb], 'liso', 0x8f9593);
  cuad([RX0, uf, zf], [RX1, uf, zf], [RX1, uf + t, zf], [RX0, uf + t, zf], 'metal', alero);
  cuad([RX0, ub, zb], [RX1, ub, zb], [RX1, ub + t, zb], [RX0, ub + t, zb], 'metal', alero);
  for (const x of [RX0, RX1]) {
    cuad([x, uf, zf], [x, ub, zb], [x, ub + t, zb], [x, uf + t, zf], 'metal', alero);
  }

  // Wall infill between the box and the sloped soffit
  cuad([X0, H, 0], [X1, H, 0], [X1, under(0), 0], [X0, under(0), 0], 'liso', grisOsc);
  cuad([X0, H, Z1], [X1, H, Z1], [X1, under(Z1), Z1], [X0, under(Z1), Z1], 'liso', grisOsc);
  for (const x of [X0, X1]) {
    cuad([x, H, 0], [x, H, Z1], [x, under(Z1), Z1], [x, under(0), 0], 'liso', grisOsc);
  }

  // Dark metal edge and roof seams
  for (let i = 0; i <= 6; i++) {
    const x = 0.1 + i * 1.0;
    inclinado(x, x + 0.05, uf + t + 0.02, zf, ub + t + 0.02, zb, 'metal', 0x6d7171);
  }

  // Main facade: ground floor glazing
  ventana('frente', 0.5, 1.8, 0.22, 2.5, 0, {vidrio, marco, nx: 2, ny: 2});
  ventana('frente', 1.9, 3.2, 0.2, 2.5, 0, {vidrio: 0x40505a, marco, nx: 2, ny: 1});
  ventana('frente', 3.3, 4.5, 0.22, 2.5, 0, {vidrio, marco, nx: 2, ny: 2});
  // Door handles
  caja(2.43, 2.47, 0.95, 1.5, -0.1, 0, 'metal', 0xc4c8ca);
  caja(2.63, 2.67, 0.95, 1.5, -0.1, 0, 'metal', 0xc4c8ca);

  // Horizontal band between levels
  caja(X0, 4.75, 2.58, 2.82, -0.1, 0, 'liso', claro);

  // Upper level: corner glazing and grey panels
  ventana('frente', 0.5, 1.8, 2.92, 4.9, 0, {vidrio: 0x687b85, marco, nx: 2, ny: 3});
  rejilla(1.9, 4.5, 2.9, 4.9, 2, 2, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.02, -0.03, 'liso', 0x8b9190);
  }, {margenX: 0, margenY: 0});

  // White slanted wall at the right end
  const zw = -0.16, top = under(0);
  cuad([5.0, 0, zw], [X1, 0, zw], [X1, top, zw], [4.58, top, zw], 'liso', blanco);
  cuad([5.0, 0, zw], [5.0, 0, 0], [4.58, top, 0], [4.58, top, zw], 'liso', claro);
  cuad([X1, 0, zw], [X1, 0, 0], [X1, top, 0], [X1, top, zw], 'liso', claro);

  // Slim columns supporting the front eave
  for (const x of [0.4, 4.45]) {
    caja(x, x + 0.1, 0, under(-0.75), -0.8, -0.7, 'metal', 0x6b7173);
  }

  // Left side: glazed bays in the front part, solid wall behind
  for (let i = 0; i < 4; i++) {
    const a = 0.2 + i * 1.75;
    ventana('izq', a, a + 1.62, 2.92, 4.9, X0, {vidrio: 0x687b85, marco, nx: 2, ny: 3});
    if (i < 2) {
      ventana('izq', a, a + 1.62, 0.25, 2.5, X0, {vidrio, marco, nx: 2, ny: 2});
    }
  }
  caja(X0 - 0.08, X0, 2.58, 2.82, 0, Z1, 'liso', claro);
  pano('izq', 3.75, Z1, 0.18, 2.58, X0 - 0.03, 'liso', claro);
  ventana('izq', 8.0, 9.6, 3.4, 4.5, X0, {vidrio, marco, nx: 2});

  // Right side: light panelled wall with high windows
  for (let i = 0; i < 6; i++) {
    const a = 0.05 + i * 1.94;
    pano('der', a, a + 1.9, 0.2, 2.65, X1 + 0.02, 'liso', claro);
    pano('der', a, a + 1.9, 2.7, 4.95, X1 + 0.02, 'liso', blanco);
  }
  for (let i = 1; i < 5; i++) {
    const a = 0.25 + i * 1.94;
    ventana('der', a, a + 1.5, 3.5, 4.5, X1 + 0.03, {vidrio, marco, nx: 2});
  }

  // Back: service door and windows
  pano('fondo', 0.8, 1.8, 0.18, 2.3, Z1 + 0.06, 'metal', 0x5d6467);
  ventana('fondo', 2.4, 3.8, 1.0, 2.3, Z1, {vidrio, marco, nx: 2});
  ventana('fondo', 4.2, 5.6, 1.0, 2.3, Z1, {vidrio, marco, nx: 2});
  for (let i = 0; i < 3; i++) {
    const a = 0.75 + i * 1.7;
    ventana('fondo', a, a + 1.4, 3.2, 4.5, Z1, {vidrio, marco, nx: 2});
  }
}
