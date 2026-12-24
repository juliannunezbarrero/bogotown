export const medidas = { ancho: 4.2, fondo: 7.3, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9a9a96, CLARO = 0xc4c1b8, BEIGE = 0xb5a58a, FASCIA = 0xa39f96;
  const SOFITO = 0xcfccc4, MARCO = 0x2b2b2d, VID = 0x35424a, AZUL = 0x1f3470;
  const xl = 0.5, xr = 3.0, zb = 6.6;
  const rx0 = 0, rx1 = 3.6, rz0 = -1.0, rz1 = 6.7, esp = 0.28;
  const u = z => 2.95 - 0.09 * (z + 1); // underside of the sloping roof
  const t = z => u(z) + esp;

  // Plinth and front step
  caja(0, 4.2, 0, 0.12, -0.6, 7.3, 'concreto', 0x85827b);
  caja(0.2, 3.3, 0.12, 0.24, -0.3, 0.05, 'concreto', 0x8f8c85);

  // Main body
  caja(xl, xr, 0, 2.2, 0, zb, 'liso', GRIS);
  pano('frente', xl, xr, 2.2, u(0), 0, 'liso', MARCO);
  pano('fondo', xl, xr, 2.2, u(zb), zb, 'concreto', BEIGE);
  for (const x of [xl, xr]) {
    cuad([x, 2.2, 0], [x, 2.2, 2.6], [x, u(2.6), 2.6], [x, u(0), 0], 'liso', MARCO);
    cuad([x, 2.2, 2.6], [x, 2.2, zb], [x, u(zb), zb], [x, u(2.6), 2.6], 'liso', x === xl ? BEIGE : CLARO);
  }

  // Sloping roof slab, high at the street and low at the back
  inclinado(rx0, rx1, t(rz0), rz0, t(rz1), rz1, 'concreto', 0x8b8880);
  cuad([rx0, u(rz0), rz0], [rx1, u(rz0), rz0], [rx1, u(rz1), rz1], [rx0, u(rz1), rz1], 'liso', SOFITO);
  cuad([rx0, u(rz0), rz0], [rx1, u(rz0), rz0], [rx1, t(rz0), rz0], [rx0, t(rz0), rz0], 'concreto', FASCIA);
  cuad([rx0, u(rz1), rz1], [rx1, u(rz1), rz1], [rx1, t(rz1), rz1], [rx0, t(rz1), rz1], 'concreto', FASCIA);
  for (const x of [rx0, rx1]) {
    cuad([x, u(rz0), rz0], [x, u(rz1), rz1], [x, t(rz1), rz1], [x, t(rz0), rz0], 'concreto', FASCIA);
  }

  // Front: glazing, dark sign, festival banner
  ventana('frente', xl + 0.03, xr - 0.03, 1.4, 2.72, 0, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  aviso('frente', 0.95, 2.1, 2.42, 2.68, -0.07, 'CAI NAVARRA', {fondo: 0x25262b, tinta: 0xf2f2f2});
  aviso('frente', 0.95, 2.1, 2.26, 2.41, -0.07, 'TEL. 6918227', {fondo: 0x25262b, tinta: 0xd8d8d8});
  caja(xl, xr, 0.42, 1.36, -0.04, 0.02, 'liso', 0x8fc6e6);
  pano('frente', xl + 0.03, 1.1, 0.5, 0.72, -0.05, 'liso', 0x3c78bd);
  pano('frente', 2.4, xr - 0.03, 0.5, 0.72, -0.05, 'liso', 0x3c78bd);
  pano('frente', 1.1, 2.4, 0.46, 1.34, -0.05, 'liso', 0xd43c78);
  aviso('frente', 1.15, 2.35, 1.03, 1.31, -0.06, 'ALIMENTARTE', {fondo: 0xd43c78, tinta: 0xffffff});
  aviso('frente', 1.15, 2.35, 0.76, 1.02, -0.06, 'FOOD', {fondo: 0xd43c78, tinta: 0xffffff});
  aviso('frente', 1.15, 2.35, 0.49, 0.75, -0.06, 'FESTIVAL', {fondo: 0xd43c78, tinta: 0xffffff});
  aviso('frente', 2.44, 2.96, 0.95, 1.15, -0.05, 'Navarra', {fondo: 0x3c78bd, tinta: 0xffffff});

  // Right side: corner window, blue door, pale wall with emblem
  ventana('der', 0.03, 1.65, 1.36, 2.58, xr, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  caja(xr, xr + 0.03, 0.12, 1.3, 0.05, 1.62, 'metal', 0x8b8d8c);
  caja(xr, xr + 0.05, 0.12, 2.5, 1.72, 2.68, 'metal', AZUL);
  caja(xr + 0.05, xr + 0.09, 1.05, 1.2, 1.82, 1.88, 'metal', 0xb8b8b8);
  pano('der', 2.72, 6.3, 0.12, 2.2, xr + 0.01, 'liso', CLARO);
  const ez = 4.1, ey = 1.5, n = 16;
  const disco = (r, x, col) => {
    for (let i = 0; i < n; i += 2) {
      const p = k => [x, ey + r * Math.sin(k * 2 * Math.PI / n), ez + r * Math.cos(k * 2 * Math.PI / n)];
      cuad([x, ey, ez], p(i), p(i + 1), p(i + 2), 'liso', col);
    }
  };
  disco(0.46, xr + 0.02, 0x4b5358);
  disco(0.39, xr + 0.03, 0xe4e4de);
  disco(0.27, xr + 0.04, 0x4b5358);
  disco(0.18, xr + 0.05, 0xe4e4de);
  pano('der', ez - 0.03, ez + 0.03, ey - 0.27, ey + 0.27, xr + 0.06, 'liso', 0x4b5358);
  pano('der', ez - 0.27, ez + 0.27, ey - 0.03, ey + 0.03, xr + 0.06, 'liso', 0x4b5358);

  // Rear beige wall extending to the right, with flagpoles
  caja(xr, 4.2, 0, 2.2, 6.3, zb, 'concreto', BEIGE);
  const banderas = [[3.7, 0x2e7a48, 0x2e7a48], [3.89, 0xe8c22c, 0x2c4a9a], [4.08, 0xc42f2c, 0xe0b52c]];
  for (const [x, c1, c2] of banderas) {
    caja(x - 0.05, x + 0.05, 1.25, 2.15, 6.24, 6.31, 'metal', 0x5e574c);
    caja(x - 0.015, x + 0.015, 1.3, 4.2, 6.21, 6.25, 'metal', 0xb0aea8);
    cuad([x, 4.15, 6.22], [x, 3.2, 6.22], [x + 0.1, 3.05, 6.0], [x + 0.08, 3.65, 6.02], 'liso', c1);
    cuad([x, 3.2, 6.22], [x, 2.95, 6.22], [x + 0.1, 2.85, 6.0], [x + 0.1, 3.05, 6.0], 'liso', c2);
  }

  // Left side: glazing, glass door, small window, beige wall
  ventana('izq', 0.03, 1.4, 1.15, 2.6, xl, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('izq', 1.45, 2.4, 0.12, 2.5, xl, {vidrio: 0x2c363c, marco: MARCO, nx: 1, ny: 2});
  pano('izq', 2.6, zb, 0.12, 2.2, xl - 0.01, 'concreto', BEIGE);
  ventana('izq', 2.75, 4.1, 1.3, 2.15, xl - 0.01, {vidrio: VID, marco: 0x55534e, nx: 2, ny: 1});

  // Low grey wall on the left
  caja(0.05, 0.2, 0, 1.12, 0.3, 5.0, 'concreto', 0xa8a59c);
  caja(0.05, xl, 0, 1.12, 4.85, 5.0, 'concreto', 0xa8a59c);
  caja(0.05, xl, 0, 1.12, 0.3, 0.45, 'concreto', 0xa8a59c);

  // Taller masonry volume at the back
  caja(0.3, 2.4, 0, 2.95, zb, 7.25, 'concreto', 0xa8967c);
  caja(0.25, 2.45, 2.95, 3.03, zb, 7.3, 'concreto', 0x8a7d69);
  ventana('fondo', 0.9, 1.8, 1.4, 2.1, 7.25, {vidrio: VID, marco: 0x55534e, nx: 2, saliente: 0.04});

  // Radio mast with tripod
  const mx = 0.95, mz = 2.6, base = t(mz);
  caja(mx - 0.025, mx + 0.025, base - 0.05, 6.9, mz - 0.025, mz + 0.025, 'metal', 0x4a4a4c);
  for (const [dx, dz] of [[-0.55, -0.4], [0.55, -0.4], [0, 0.6]]) {
    const yb = t(mz + dz) - 0.02;
    cuad([mx - 0.02, base + 0.85, mz], [mx + 0.02, base + 0.85, mz],
         [mx + dx + 0.02, yb, mz + dz], [mx + dx - 0.02, yb, mz + dz], 'metal', 0x4a4a4c);
  }
  caja(mx - 0.02, mx + 0.25, 6.7, 6.74, mz - 0.02, mz + 0.02, 'metal', 0x4a4a4c);
  caja(mx - 0.06, mx + 0.06, 4.0, 4.25, mz - 0.06, mz + 0.06, 'metal', 0x8d8d8d);

  // Light vent pipe and small camera at the roof edge
  caja(3.4, 3.45, t(3) - 0.05, t(3) + 0.95, 3.0, 3.05, 'metal', 0xc9c9c6);
  caja(3.2, 3.35, t(-0.8) - 0.05, t(-0.8) + 0.08, -0.85, -0.65, 'metal', 0xd5d5d2);
}
