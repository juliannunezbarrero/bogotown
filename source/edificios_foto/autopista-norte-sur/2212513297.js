export const medidas = { ancho: 7.6, fondo: 8.7, alto: 4.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.6, D = 8.7;
  const muro = 0xc9cbca, nervio = 0xb4b8b9, oscuro = 0x25292d, blanco = 0xe4e4e0;
  const chapa = 0x8d959b, costura = 0x6c747a, azul = 0x2c5fa8, zocalo = 0x85857f;
  const X0 = 0.15, X1 = 7.45, Z0 = 1.6, Z1 = 8.4, H = 3.5;
  const yr = z => 3.45 + 0.85 * z / Z1; // roof rises toward the back

  // floor slab and enclosed volume
  caja(0, W, 0, 0.1, 0, D, 'concreto', 0xa3a099);
  caja(X0, X1, 0.1, H, Z0, Z1, 'liso', muro);

  // upper infill under the sloping roof
  for (const x of [X0, X1]) {
    cuad([x, H, Z0], [x, H, Z1], [x, yr(Z1), Z1], [x, yr(Z0), Z0], 'liso', muro);
  }
  pano('frente', X0, X1, H, yr(Z0), Z0, 'liso', muro);
  pano('fondo', X0, X1, H, yr(Z1), Z1, 'liso', muro);

  // plinth
  caja(X0, 3.05, 0.1, 0.45, Z0 - 0.04, Z0 + 0.02, 'concreto', zocalo);
  caja(4.15, X1, 0.1, 0.45, Z0 - 0.04, Z0 + 0.02, 'concreto', zocalo);
  caja(X0 - 0.04, X0 + 0.02, 0.1, 0.45, Z0, Z1, 'concreto', zocalo);
  caja(X1 - 0.02, X1 + 0.04, 0.1, 0.45, Z0, Z1, 'concreto', zocalo);
  caja(X0, X1, 0.1, 0.45, Z1 - 0.02, Z1 + 0.04, 'concreto', zocalo);

  // corrugated cladding, front: full height on blank parts, short above openings
  for (let i = 0; i <= 36; i++) {
    const x = 0.2 + i * 0.196;
    const abertura = (x > 0.6 && x < 2.75) || (x > 2.95 && x < 4.25) || (x > 4.4 && x < 7.3);
    caja(x, x + 0.05, abertura ? 2.85 : 0.45, H, Z0 - 0.03, Z0 + 0.01, 'metal', nervio);
    if (x > 0.6 && x < 2.75) caja(x, x + 0.05, 0.45, 1.35, Z0 - 0.03, Z0 + 0.01, 'metal', nervio);
  }
  // corrugated cladding, sides
  for (let i = 0; i < 27; i++) {
    const z = 1.7 + i * 0.25;
    const vent = (z > 2.5 && z < 4.5) || (z > 5.4 && z < 7.4);
    const tramos = vent ? [[0.45, 1.75], [2.8, H]] : [[0.45, H]];
    for (const t of tramos) {
      caja(X0 - 0.03, X0 + 0.01, t[0], t[1], z, z + 0.05, 'metal', nervio);
      caja(X1 - 0.01, X1 + 0.03, t[0], t[1], z, z + 0.05, 'metal', nervio);
    }
  }

  // front openings
  ventana('frente', 0.7, 2.7, 1.45, 2.75, Z0, {vidrio: 0x35424a, marco: blanco, nx: 3, ny: 1});
  caja(3.05, 4.15, 0.1, 2.75, Z0 - 0.05, Z0 + 0.02, 'metal', oscuro);
  ventana('frente', 3.13, 4.07, 0.15, 2.65, Z0 - 0.05, {vidrio: 0x3a474e, marco: oscuro, nx: 2, ny: 2});
  caja(3.56, 3.6, 1.05, 1.4, Z0 - 0.14, Z0 - 0.04, 'metal', 0xb9bdbf);
  ventana('frente', 4.5, 7.25, 0.5, 2.75, Z0, {vidrio: 0x2d383f, marco: oscuro, nx: 5, ny: 3});

  // side and rear openings
  for (const z of [2.55, 5.45]) {
    ventana('izq', z, z + 1.95, 1.8, 2.75, X0, {vidrio: 0x3a474e, marco: oscuro, nx: 3, ny: 1});
    ventana('der', z, z + 1.95, 1.8, 2.75, X1, {vidrio: 0x3a474e, marco: oscuro, nx: 3, ny: 1});
  }
  ventana('fondo', 0.9, 2.7, 1.8, 2.75, Z1, {vidrio: 0x3a474e, marco: oscuro, nx: 3, ny: 1});
  ventana('fondo', 4.9, 6.7, 1.8, 2.75, Z1, {vidrio: 0x3a474e, marco: oscuro, nx: 3, ny: 1});
  caja(3.3, 4.3, 0.1, 2.3, Z1 - 0.02, Z1 + 0.05, 'metal', 0x6f777c);

  // porch: slim steel columns, front beam and rafters
  const cols = [0.08, 2.52, 4.96, 7.4];
  for (const x of cols) {
    caja(x, x + 0.12, 0.1, 3.3, 0.12, 0.24, 'metal', oscuro);
    caja(x - 0.05, x + 0.17, 0.1, 0.14, 0.06, 0.3, 'metal', oscuro);
    for (const xx of [x, x + 0.12]) {
      cuad([xx, yr(0.1) - 0.3, 0.1], [xx, yr(Z0) - 0.3, Z0], [xx, yr(Z0) - 0.02, Z0], [xx, yr(0.1) - 0.02, 0.1], 'metal', oscuro);
    }
    inclinado(x, x + 0.12, yr(0.1) - 0.3, 0.1, yr(Z0) - 0.3, Z0, 'metal', oscuro);
  }
  caja(0.08, 7.52, 3.2, 3.32, 0.12, 0.24, 'metal', oscuro);
  // truss lattice between beam and roof edge
  caja(0.08, 7.52, 2.8, 2.87, 0.15, 0.21, 'metal', oscuro);
  for (let i = 0; i < 12; i++) {
    const a = 0.2 + i * 0.6, b = a + 0.6;
    const ya = i % 2 ? 3.2 : 2.85, yb = i % 2 ? 2.85 : 3.2;
    cuad([a, ya, 0.18], [b, yb, 0.18], [b, yb + 0.05, 0.18], [a, ya + 0.05, 0.18], 'metal', oscuro);
  }

  // single-pitch metal roof
  inclinado(0, W, yr(0), 0, yr(Z1), Z1, 'metal', chapa);
  cuad([0, yr(0) - 0.05, 0.02], [W, yr(0) - 0.05, 0.02], [W, yr(Z1) - 0.05, Z1], [0, yr(Z1) - 0.05, Z1], 'metal', 0x70777c);
  for (let i = 0; i <= 25; i++) {
    const x = 0.03 + i * 0.3;
    if (x + 0.05 > W) continue;
    inclinado(x, x + 0.05, yr(0) + 0.03, 0.02, yr(Z1) + 0.03, Z1, 'metal', costura);
    for (const xx of [x, x + 0.05]) {
      cuad([xx, yr(0), 0.02], [xx, yr(Z1), Z1], [xx, yr(Z1) + 0.03, Z1], [xx, yr(0) + 0.03, 0.02], 'metal', costura);
    }
  }
  // verge trims
  for (const x of [0.01, W - 0.01]) {
    cuad([x, yr(0) - 0.2, 0.02], [x, yr(Z1) - 0.2, Z1], [x, yr(Z1) + 0.05, Z1], [x, yr(0) + 0.05, 0.02], 'metal', oscuro);
  }
  // eave gutter and high rear edge with its blue stretch
  caja(0, W, 3.26, 3.48, 0, 0.12, 'metal', oscuro);
  caja(0, W, 4.12, 4.45, Z1 - 0.1, Z1 + 0.15, 'metal', oscuro);
  pano('frente', 0.1, 2.3, 4.3, 4.43, Z1 - 0.115, 'liso', azul);

  // rear downpipes
  caja(0.25, 0.35, 0.1, 4.15, Z1, Z1 + 0.1, 'metal', 0x9aa0a3);
  caja(7.25, 7.35, 0.1, 4.15, Z1, Z1 + 0.1, 'metal', 0x9aa0a3);
}
