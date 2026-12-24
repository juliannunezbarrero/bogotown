export const medidas = { ancho: 12, fondo: 10.8, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12, D = 10.8, H = 5.4, F = 5.0;
  const blanco = 0xdedfdd, blanco2 = 0xc9cac6, verde = 0x3f5f4c, verdeOsc = 0x2f4a3b;
  const reja = 0x2c3538, piso = 0x7d4a3c, gris = 0x9b9c98, teja = 0x9c5a40;
  const vid = 0x8fa3a6;

  // Front yard / carport paving
  caja(0, W, 0, 0.08, 0, F, 'concreto', piso);

  // Two-storey house, set back behind the yard
  caja(0, W, 0, H, F, D, 'liso', blanco);
  caja(0, W, 0, 0.4, F - 0.04, F, 'concreto', gris);

  // Slab edge between storeys
  caja(0, W, 2.7, 2.9, F - 0.35, F, 'liso', blanco2);

  // Upper floor: long green-framed window band with shutters
  caja(0.5, 11.5, 5.02, 5.2, F - 0.12, F, 'liso', verde);
  caja(0.5, 11.5, 3.66, 3.78, F - 0.14, F, 'liso', verde);
  const grupos = [[0.6, 5.7], [6.3, 11.4]];
  for (const [a, b] of grupos) {
    for (const [s0, s1] of [[a, a + 0.75], [b - 0.75, b]]) {
      caja(s0, s1, 3.78, 5.02, F - 0.07, F, 'liso', verde);
      for (let k = 1; k < 5; k++) {
        const x = s0 + k * 0.15;
        caja(x - 0.012, x + 0.012, 3.8, 5.0, F - 0.09, F - 0.07, 'liso', verdeOsc);
      }
    }
    const w = (b - a - 1.5) / 2;
    for (let i = 0; i < 2; i++) {
      ventana('frente', a + 0.75 + i * w, a + 0.75 + (i + 1) * w, 3.78, 5.02, F,
        {vidrio: vid, marco: verde, grosor: 0.09, saliente: 0.08, nx: 2, ny: 1});
    }
  }

  // Ground floor: windows, door and white piers
  ventana('frente', 0.7, 3.5, 0.75, 2.4, F, {vidrio: 0x66787a, marco: verde, nx: 4, ny: 1});
  ventana('frente', 6.4, 8.6, 0.45, 2.45, F, {vidrio: 0x66787a, marco: verde, nx: 3, ny: 1});
  ventana('frente', 9.2, 11.4, 0.45, 2.45, F, {vidrio: 0x66787a, marco: verde, nx: 3, ny: 1});
  caja(4.3, 5.4, 0.08, 2.4, F - 0.06, F, 'liso', verdeOsc);
  caja(4.42, 5.28, 0.25, 2.25, F - 0.09, F - 0.06, 'liso', verde);
  caja(5.2, 5.25, 1.1, 1.3, F - 0.13, F - 0.09, 'metal', 0xb0a880);
  for (const x of [0.1, 5.75, 8.75, 11.6]) {
    caja(x, x + 0.3, 0.08, 2.7, F - 0.3, F, 'liso', blanco);
  }

  // Low pitched clay roof with green fascia and gutter
  const zc = 7.9, zf = F - 0.4, ye = 5.5, yr = 6.55;
  caja(0, W, H - 0.08, ye, zf, D, 'liso', blanco2);
  caja(0, W, H - 0.12, ye + 0.04, zf - 0.06, zf, 'metal', verde);
  inclinado(0, W, ye, zf, yr, zc, 'liso', teja);
  inclinado(0, W, yr, zc, ye, D, 'liso', teja);
  for (const x of [0, W]) {
    cuad([x, ye, zf], [x, yr, zc], [x, ye, D], [x, ye, zc], 'liso', blanco);
  }
  // Tile ribs
  for (let i = 1; i < 40; i++) {
    const x = i * 0.3;
    cuad([x - 0.03, ye + 0.025, zf], [x + 0.03, ye + 0.025, zf],
      [x + 0.03, yr + 0.025, zc], [x - 0.03, yr + 0.025, zc], 'liso', 0x824732);
    cuad([x - 0.03, yr + 0.025, zc], [x + 0.03, yr + 0.025, zc],
      [x + 0.03, ye + 0.025, D], [x - 0.03, ye + 0.025, D], 'liso', 0x824732);
  }
  caja(0, W, yr - 0.08, yr + 0.05, zc - 0.09, zc + 0.09, 'liso', 0x8c4d37);

  // Rear facade
  for (const [a, b] of [[1, 3.2], [4.9, 7.1], [8.8, 11]]) {
    ventana('fondo', a, b, 3.75, 4.95, D - 0.08, {vidrio: vid, marco: verde, saliente: 0.06, nx: 3});
    // Reveals keep the rear glazing inside the lot
    pano('fondo', a + 0.07, b - 0.07, 3.82, 4.88, D, 'vidrio', vid);
  }

  // Yard side walls
  caja(0, 0.18, 0, 2.3, 0.3, F, 'concreto', blanco2);
  caja(W - 0.18, W, 0, 2.3, 0.3, F, 'concreto', blanco2);

  // Street enclosure: concrete posts and boundary wall at left
  caja(0, 0.3, 0, 2.6, 0, 0.35, 'concreto', 0xc3c4bf);
  caja(W - 0.4, W, 0, 2.55, 0, 0.4, 'concreto', 0xc3c4bf);
  caja(4.6, 4.9, 0, 2.55, 0, 0.35, 'concreto', 0xc3c4bf);
  caja(0.3, 4.6, 0, 2.3, 0.1, 0.28, 'concreto', 0xa9aaa1);
  caja(0.3, 4.6, 2.3, 2.38, 0.06, 0.32, 'concreto', gris);

  // Dark steel vehicle gate
  const g0 = 4.9, g1 = W - 0.4, zg = 0.15;
  for (const [y0, y1] of [[0.08, 0.2], [1.05, 1.13], [2.4, 2.5]]) {
    caja(g0, g1, y0, y1, zg - 0.03, zg + 0.05, 'metal', reja);
  }
  const hojas = 3;
  for (let i = 0; i <= hojas; i++) {
    const x = g0 + 0.05 + (g1 - g0 - 0.1) * i / hojas;
    caja(x - 0.05, x + 0.05, 0, 2.5, zg - 0.04, zg + 0.06, 'metal', reja);
  }
  const n = 48;
  for (let i = 1; i < n; i++) {
    const x = g0 + (g1 - g0) * i / n;
    caja(x - 0.015, x + 0.015, 0.15, 2.45, zg - 0.015, zg + 0.015, 'metal', reja);
  }
  caja(g1 - 0.25, g1 - 0.08, 1.13, 1.35, zg - 0.06, zg + 0.05, 'metal', 0x20282a);

  // Forked anti-climb spikes along the top
  function puntas(a, b, y, z) {
    const m = Math.round((b - a) / 0.22);
    for (let i = 0; i < m; i++) {
      const x = a + (i + 0.5) * (b - a) / m;
      cuad([x - 0.012, y - 0.02, z], [x + 0.012, y - 0.02, z],
        [x + 0.012, y + 0.14, z], [x - 0.012, y + 0.14, z], 'metal', reja);
      for (const s of [-1, 1]) {
        cuad([x - 0.012, y + 0.12, z], [x + 0.012, y + 0.12, z],
          [x + s * 0.09 + 0.01, y + 0.27, z], [x + s * 0.09 - 0.01, y + 0.27, z], 'metal', reja);
      }
    }
    caja(a, b, y + 0.09, y + 0.11, z - 0.01, z + 0.01, 'metal', reja);
  }
  puntas(g0, g1, 2.5, zg);
  puntas(0.3, 4.6, 2.38, 0.19);
}
