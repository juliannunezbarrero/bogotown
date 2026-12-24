export const medidas = { ancho: 16.2, fondo: 26.1, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e4e1, W2 = 0xd3d4d2, EAVE = 0xc9cac8, ROOF = 0x8d8f8e;
  const GL = 0x7d8a92, FR = 0xdcdedd, DARK = 0x33383b, PIPE = 0xaeb1b1;
  const L = 3.8, R = 15.7, ZW = 0.55, ZB = 25.95;

  // main volume
  caja(L, R, 0, 6.4, ZW, ZB, 'liso', W);

  // left entrance wing, set back
  const WZ = 13;
  caja(0.15, L, 0, 5.9, WZ, 22.05, 'liso', W);
  caja(0.15, L, 5.9, 6.1, WZ - 0.25, 22.05, 'liso', EAVE);
  techo(0.2, L, WZ - 0.2, 22, 6.11, 'concreto', ROOF);
  // entrance steps
  for (let i = 0; i < 8; i++) {
    caja(0.5, L, i * 0.19, (i + 1) * 0.19, 10.2 + i * 0.27, WZ, 'concreto', 0x9a8f86);
  }
  baranda('izq', 12.1, WZ, 1.52, 0.55, {alto: 0.95, color: 0xd8dada, cada: 0.2});
  ventana('frente', 1.3, 2.9, 1.54, 3.8, WZ, {vidrio: 0x4c565c, marco: FR, nx: 2, ny: 1});
  ventana('frente', 0.8, 3.3, 4.4, 5.5, WZ, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  ventana('izq', 14.5, 17, 4.3, 5.5, 0.15, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  ventana('izq', 18.2, 20.7, 4.3, 5.5, 0.15, {vidrio: GL, marco: FR, nx: 3, ny: 1});

  // projecting white bands of the facade, wrapping both corners
  const BL = 3.55, BR = 15.95;
  caja(BL, BR, 1.0, 2.2, 0, 1.5, 'liso', W);
  caja(BL, BR, 3.45, 4.85, 0, 1.5, 'liso', W);
  // sills and drip lines
  caja(BL, BR, 2.2, 2.27, -0.06, 1.5, 'liso', W2);
  caja(BL, BR, 4.85, 4.92, -0.06, 1.5, 'liso', W2);
  caja(BL, BR, 0.94, 1.0, 0.05, 1.5, 'liso', 0xb5b6b4);
  caja(BL, BR, 3.39, 3.45, 0.05, 1.5, 'liso', 0xb5b6b4);

  // ribbon windows: four bays per floor, three panes each with a transom row
  const a = 4.0, b = 15.5, n = 4, bay = (b - a) / n;
  const floors = [[2.27, 3.39], [4.92, 6.32]];
  for (const [y0, y1] of floors) {
    const yt = y1 - 0.3;
    for (let i = 0; i < n; i++) {
      const x0 = a + i * bay + 0.1, x1 = a + (i + 1) * bay - 0.1;
      ventana('frente', x0, x1, y0, yt, ZW, {vidrio: GL, marco: FR, grosor: 0.05, nx: 3, ny: 1});
      ventana('frente', x0, x1, yt, y1, ZW, {vidrio: 0x59646b, marco: FR, grosor: 0.04, nx: 6, ny: 1});
    }
    for (let i = 0; i <= n; i++) {
      const x = a + i * bay;
      caja(x - 0.1, x + 0.1, y0, y1, 0.3, ZW, 'liso', W);
    }
  }

  // semi-basement: dark openings behind white bars
  caja(L, R, 0, 0.2, 0.3, ZW, 'concreto', 0xa7a6a1);
  for (let i = 0; i < n; i++) {
    const x0 = a + i * bay + 0.12, x1 = a + (i + 1) * bay - 0.12;
    pano('frente', x0, x1, 0.2, 0.9, ZW - 0.02, 'vidrio', DARK);
    caja(x0, x1, 0.52, 0.56, 0.45, ZW, 'metal', W);
    const m = 15;
    for (let k = 0; k <= m; k++) {
      const x = x0 + (x1 - x0 - 0.035) * k / m;
      caja(x, x + 0.035, 0.2, 0.94, 0.45, ZW, 'metal', W);
    }
  }

  // roof slab with deep eaves and a chamfered right corner
  const E0 = 6.4, E1 = 6.78, ZF = -0.6, CX = 15.0, CZ = 0.6, RX = 16.15;
  caja(3.52, CX, E0, E1, ZF, CZ, 'liso', EAVE);
  caja(3.52, RX, E0, E1, CZ, ZB, 'liso', EAVE);
  cuad([CX, E0, ZF], [RX, E0, CZ], [RX, E1, CZ], [CX, E1, ZF], 'liso', EAVE);
  cuad([CX, E1, ZF], [RX, E1, CZ], [CX, E1, CZ], [CX, E1, ZF], 'liso', EAVE);
  cuad([CX, E0, ZF], [RX, E0, CZ], [CX, E0, CZ], [CX, E0, ZF], 'liso', W2);
  // metal flashing on the edge
  caja(3.52, CX, E1, E1 + 0.05, ZF, ZF + 0.12, 'metal', 0x8f9393);
  caja(3.52, 3.64, E1, E1 + 0.05, ZF, ZB, 'metal', 0x8f9393);
  caja(RX - 0.12, RX, E1, E1 + 0.05, CZ, ZB, 'metal', 0x8f9393);
  techo(3.65, RX - 0.13, CZ, ZB - 0.05, E1 + 0.02, 'concreto', ROOF);

  // rooftop volumes
  caja(9.6, 13.2, E1, 8.35, 7, 11, 'liso', W);
  caja(9.5, 13.3, 8.35, 8.5, 6.9, 11.1, 'liso', EAVE);
  ventana('fondo', 10.6, 12.2, 7.2, 8.1, 11, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  caja(5.0, 5.9, E1, 7.7, 8, 8.9, 'liso', W2);

  // for-sale signs
  aviso('frente', 4.7, 8.0, 4.1, 4.75, -0.02, 'SE VENDE', {fondo: 0xe8e8e5, tinta: 0xc8342f});
  aviso('frente', 4.7, 8.0, 3.62, 4.1, -0.02, '320 345 1424 - 310 873 6636', {fondo: 0xe8e8e5, tinta: 0x25282b});
  aviso('frente', 8.3, 11.2, 3.75, 4.3, -0.02, '320 345 1424 - 310 873 6636', {fondo: 0xe6d233, tinta: 0x25282b});
  aviso('frente', 5.5, 6.7, 5.1, 5.85, ZW - 0.08, 'SE VENDE', {fondo: 0xb5353a, tinta: 0xffffff});

  // right side: downpipe, lamp and a few windows on a mostly blank wall
  caja(R, R + 0.1, 0, 6.4, 1.7, 1.8, 'metal', PIPE);
  caja(R, R + 0.3, 6.0, 6.18, 2.6, 2.85, 'metal', 0xb9bcbc);
  for (let i = 0; i < 3; i++) {
    const z = 9 + i * 5.5;
    ventana('der', z, z + 2.2, 2.3, 3.4, R, {vidrio: GL, marco: FR, nx: 3, ny: 1});
    ventana('der', z, z + 2.2, 4.95, 6.1, R, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  }

  // left side
  caja(L - 0.1, L, 0, 6.4, 1.7, 1.8, 'metal', PIPE);
  for (let i = 0; i < 2; i++) {
    const z = 3.4 + i * 4.2;
    ventana('izq', z, z + 2.4, 2.3, 3.4, L, {vidrio: GL, marco: FR, nx: 3, ny: 1});
    ventana('izq', z, z + 2.4, 4.95, 6.1, L, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  }

  // back facade
  rejilla(4.4, 15.1, 2.0, 6.3, 4, 2, (x0, x1, y0, y1) => {
    ventana('fondo', x0, x1, y0, y1, ZB, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  }, {margenX: 0.3, margenY: 0.45});
  ventana('fondo', 9.0, 10.2, 0.02, 1.95, ZB, {vidrio: 0x4c565c, marco: FR, nx: 1, ny: 1});
}
