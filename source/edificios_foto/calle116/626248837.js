export const medidas = { ancho: 10.2, fondo: 23.3, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2, D = 23.3;
  const blanco = 0xe6e5e1, fascia = 0xdcdbd7, sombra = 0xc4c3bf, marco = 0xe4e6e5;
  const vidrio = 0x39434a, oscuro = 0x22282c, negro = 0x1c1c1e;
  const R = 0.3; // plane of the recessed glazing

  // ---------- Massing ----------
  caja(0, W, 0, 6.9, R, D, 'liso', blanco);
  // front frame: piers, slab band, lintel, plinth
  caja(0, 0.6, 0, 6.6, 0, R, 'liso', blanco);
  caja(9.62, W, 0, 6.6, 0, R, 'liso', blanco);
  caja(0.6, 9.62, 3.0, 3.55, 0, R, 'liso', blanco);
  caja(0.6, 9.62, 6.12, 6.6, 0.05, R, 'liso', blanco);
  caja(0.6, 9.62, 0, 0.08, 0, R, 'concreto', 0x9b9a95);
  cuad([0.6, 2.995, 0], [9.62, 2.995, 0], [9.62, 2.995, R], [0.6, 2.995, R], 'liso', sombra);
  cuad([0.6, 6.115, 0.05], [9.62, 6.115, 0.05], [9.62, 6.115, R], [0.6, 6.115, R], 'liso', sombra);

  // big projecting white fascia
  caja(0, W, 6.6, 8.04, -0.9, 0.6, 'liso', fascia);
  cuad([0, 6.59, -0.9], [W, 6.59, -0.9], [W, 6.59, R], [0, 6.59, R], 'liso', sombra);
  caja(0, W, 8.04, 8.1, -0.93, 0.63, 'metal', 0xc9c9c6);

  // ---------- Upper floor: continuous strip of 8 panes ----------
  ventana('frente', 0.62, 9.6, 3.57, 6.1, R, {vidrio: vidrio, marco: marco, grosor: 0.07, saliente: 0.07, nx: 8, ny: 1});
  caja(0.6, 9.62, 3.55, 3.6, -0.04, R, 'liso', 0xefeeea);

  // ---------- Ground floor shopfront ----------
  const y0 = 0.1, y1 = 2.98, yf = 1.48;
  const vanos = [
    [0.62, 2.78, 0xdfe3e8],
    [2.78, 4.42, 0xbfd8d1],
    [5.05, 7.4, 0xc3dbd4],
    [7.4, 9.6, 0xb5d3ca]
  ];
  for (const [a, b, c] of vanos) {
    ventana('frente', a, b, y0, y1, R, {vidrio: oscuro, marco: marco, grosor: 0.06, saliente: 0.07, nx: 1, ny: 1});
    pano('frente', a + 0.06, b - 0.06, y0 + 0.05, yf, R - 0.04, 'liso', c);
    caja(a + 0.05, b - 0.05, yf, yf + 0.03, R - 0.06, R, 'metal', 0xd5dbda);
  }
  // extra mullion in the left bay (upper part only)
  caja(2.2, 2.26, yf, y1, R - 0.07, R, 'metal', marco);
  caja(1.6, 1.64, yf, y1, R - 0.06, R, 'metal', 0x6f7476);
  // door
  ventana('frente', 4.42, 5.05, y0, y1, R, {vidrio: 0x191d20, marco: marco, grosor: 0.06, saliente: 0.08, nx: 1, ny: 1});
  caja(4.93, 4.97, 0.9, 1.6, R - 0.13, R, 'metal', 0xb9bdbf);
  caja(4.3, 5.17, 0, 0.12, -0.25, R, 'concreto', 0xa7a6a1);

  // round "Be" logos on the frosted glass
  const zl = R - 0.05;
  const aro = (cx, cy, r, g, n) => {
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2, u = (i + 1) / n * Math.PI * 2;
      cuad([cx + Math.cos(t) * r, cy + Math.sin(t) * r, zl],
           [cx + Math.cos(u) * r, cy + Math.sin(u) * r, zl],
           [cx + Math.cos(u) * (r - g), cy + Math.sin(u) * (r - g), zl],
           [cx + Math.cos(t) * (r - g), cy + Math.sin(t) * (r - g), zl], 'liso', negro);
    }
  };
  aro(3.4, 0.78, 0.56, 0.035, 28);
  aviso('frente', 3.08, 3.72, 0.55, 1.03, zl, 'Be', {fondo: 0xbfd8d1, tinta: negro});
  aro(6.3, 0.78, 0.6, 0.035, 28);
  aviso('frente', 5.96, 6.64, 0.53, 1.05, zl, 'Be', {fondo: 0xc3dbd4, tinta: negro});

  // purple wings decal above the second logo
  const ala = (s) => {
    const cx = 5.8, plumas = [[0.62, 2.55, 0x6a3b86], [0.6, 2.25, 0x7d4596], [0.5, 1.98, 0x8f4d9c], [0.36, 1.75, 0x5c3378]];
    for (let i = 0; i < plumas.length; i++) {
      const [dx, y, c] = plumas[i], b = 2.08 - i * 0.12;
      cuad([cx + s * 0.05, b, zl], [cx + s * dx * 0.65, y - 0.13, zl],
           [cx + s * dx, y, zl], [cx + s * dx * 0.5, y + 0.03, zl], 'liso', c);
    }
  };
  ala(-1);
  ala(1);
  // small round blue stickers
  pano('frente', 4.22, 4.34, 1.85, 1.97, R - 0.08, 'liso', 0x3f6fae);
  pano('frente', 7.2, 7.32, 1.85, 1.97, R - 0.02, 'liso', 0x3f6fae);

  // ---------- Signs and pier details ----------
  aviso('frente', 3.95, 6.2, 3.1, 3.42, -0.015, 'Av. Calle 116 No. 71F-18', {fondo: blanco, tinta: 0x2a2a2a});
  aviso('frente', 9.68, 10.14, 1.72, 2.2, -0.02, 'Belleza', {fondo: 0xd2d0ca, tinta: 0x55504a});
  // electricity meter with its conduit
  caja(0.1, 0.46, 1.0, 1.65, -0.16, 0, 'metal', 0xa5a8a8);
  pano('frente', 0.17, 0.39, 1.32, 1.56, -0.17, 'vidrio', 0x4a5256);
  caja(0.25, 0.3, 0, 1.0, -0.06, 0, 'metal', 0x8d9090);
  caja(0.2, 0.28, 1.95, 2.2, -0.05, 0, 'liso', negro);
  // small lamp / camera on the left pier
  caja(0.36, 0.48, 5.3, 5.48, -0.16, 0, 'metal', 0x8f9292);

  // ---------- Roof: metal sheets behind parapets ----------
  caja(0, 0.18, 6.9, 7.5, 0.6, D, 'liso', blanco);
  caja(W - 0.18, W, 6.9, 7.5, 0.6, D, 'liso', blanco);
  caja(0.18, W - 0.18, 6.9, 7.4, D - 0.18, D, 'liso', blanco);
  caja(0, 0.2, 7.5, 7.54, 0.6, D, 'metal', 0xbfc0be);
  caja(W - 0.2, W, 7.5, 7.54, 0.6, D, 'metal', 0xbfc0be);
  inclinado(0.18, W - 0.18, 7.28, 0.6, 6.95, D - 0.18, 'metal', 0xa9aca9);
  const yTecho = z => 7.28 - 0.33 * (z - 0.6) / (D - 0.78);
  for (let i = 1; i < 16; i++) {
    const x = 0.18 + i * (W - 0.36) / 16;
    inclinado(x - 0.03, x + 0.03, yTecho(0.6) + 0.03, 0.6, yTecho(D - 0.18) + 0.03, D - 0.18, 'metal', 0x8f9390);
  }
  for (const z of [6, 12, 18]) {
    for (const x of [2.7, 6.4]) {
      inclinado(x, x + 1.1, yTecho(z) + 0.05, z, yTecho(z + 2) + 0.05, z + 2, 'vidrio', 0xb9c6c8);
    }
  }
  // thin poles on the right-hand wall
  caja(W - 0.12, W - 0.08, 7.5, 8.08, 2.2, 2.24, 'metal', 0x6d7072);
  caja(W - 0.12, W - 0.08, 7.5, 8.05, 17, 17.04, 'metal', 0x6d7072);

  // ---------- Blank party walls with faint panel joints ----------
  for (let i = 1; i < 5; i++) {
    const z = i * D / 5;
    pano('der', z - 0.015, z + 0.015, 0, 7.5, W, 'liso', 0xcfcecA);
    pano('izq', z - 0.015, z + 0.015, 0, 7.5, 0, 'liso', 0xcfceca);
  }

  // ---------- Back facade ----------
  rejilla(0.7, 9.5, 3.9, 5.7, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, D, {vidrio: vidrio, marco: marco, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.1});
  ventana('fondo', 1.0, 4.4, 1.0, 2.6, D, {vidrio: vidrio, marco: marco, nx: 3, ny: 1});
  ventana('fondo', 5.8, 6.8, 0.05, 2.5, D, {vidrio: oscuro, marco: 0x9da1a2, nx: 1, ny: 1});
  ventana('fondo', 7.6, 9.2, 1.0, 2.6, D, {vidrio: vidrio, marco: marco, nx: 2, ny: 1});
}
