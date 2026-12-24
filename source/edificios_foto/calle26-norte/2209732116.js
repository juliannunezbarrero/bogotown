export const medidas = { ancho: 10.0, fondo: 18.8, alto: 14.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5a45, BR2 = 0x8a4f3d, BL = 0xd9d8d2, GR = 0x8d8c88, OSC = 0x55585c;
  const VI = 0x4a5660, VC = 0xa9b4b8, MB = 0xe4e4de, MO = 0x3a3d40;
  const F = 0.2, H = 10.65;

  // Main volumes, following the side light wells of the lot
  caja(0.1, 9.85, 0, H, F, 8.9, 'ladrillo', BR);
  caja(2.15, 7.95, 0, H, 8.9, 11.05, 'liso', 0xc2bfb6);
  caja(0.15, 9.9, 0, H, 11.05, 18.55, 'ladrillo', BR2);

  // Plastered party walls
  pano('izq', F, 8.9, 0, H, 0.08, 'liso', 0xb9b6ae);
  pano('der', F, 8.9, 0, H, 9.87, 'liso', 0xb0ada5);
  pano('izq', 11.05, 18.55, 0, H, 0.13, 'liso', 0xb9b6ae);
  pano('der', 11.05, 18.55, 0, H, 9.92, 'liso', 0xb0ada5);

  // Roof slab with thin pale eave
  caja(0.05, 9.88, H, 10.85, -0.1, 8.9, 'concreto', 0xcac8c1);
  caja(2.15, 7.95, H, 10.85, 8.9, 11.05, 'concreto', 0xaaa8a2);
  caja(0.13, 9.92, H, 10.85, 11.05, 18.6, 'concreto', 0xbab8b1);
  techo(0.3, 9.6, 0.2, 8.7, 10.87, 'concreto', 0x858581);
  techo(0.4, 9.6, 11.3, 18.3, 10.87, 'concreto', 0x858581);

  // FOURTH FLOOR: three wide windows separated by brick piers
  const y4a = 9.2, y4b = 10.58;
  ventana('frente', 0.25, 3.45, y4a, y4b, F, {vidrio: 0x77838b, marco: BL, nx: 5});
  ventana('frente', 4.3, 6.35, y4a, y4b, F, {vidrio: VI, marco: BL, nx: 3});
  ventana('frente', 7.1, 9.6, y4a, y4b, F, {vidrio: VI, marco: BL, nx: 3});
  for (const [a, b] of [[0.2, 3.5], [4.25, 6.4], [7.05, 9.65]])
    caja(a, b, y4a - 0.1, y4a, F - 0.12, F, 'concreto', 0xb9b6ae);

  // THIRD and SECOND FLOORS: ribbons of four windows in a white surround
  const vanos = [[1.15, 2.5, 2], [2.68, 5.0, 3], [5.18, 7.45, 2], [7.63, 8.95, 2]];
  const piso = (ya, yb, banda) => {
    pano('frente', 1.0, 9.1, ya, yb, F - 0.01, 'liso', BL);
    vanos.forEach(([a, b, n], i) => {
      ventana('frente', a, b, ya + 0.06, yb - 0.03, F - 0.01,
        {vidrio: i === 3 ? VI : VC, marco: MB, nx: n, saliente: 0.05});
    });
    for (const x of [1.0, 2.5, 5.0, 7.45, 8.95])
      caja(x, x + 0.17, ya, yb, F - 0.16, F, 'liso', BL);
    caja(0.95, 9.17, ya - 0.1, ya, F - 0.18, F, 'concreto', BL);
    caja(0.1, 9.85, yb, yb + banda, F - 0.18, F, 'liso', BL);
  };
  piso(6.2, 7.8, 0.45);
  piso(3.5, 5.1, 0.2);

  // GROUND FLOOR (hidden in the photos): garage, door and window
  caja(0.1, 9.85, 2.6, 2.8, F - 0.18, F, 'concreto', 0xc9c7bf);
  caja(0.1, 9.85, 0, 0.35, F - 0.05, F, 'concreto', GR);
  caja(0.7, 3.7, 0, 2.4, F - 0.08, F, 'metal', 0x5d625f);
  for (let i = 1; i < 8; i++)
    caja(0.75, 3.65, i * 0.3, i * 0.3 + 0.04, F - 0.11, F - 0.08, 'metal', 0x474b49);
  caja(4.35, 5.55, 0, 2.4, F - 0.08, F, 'metal', 0x45423e);
  ventana('frente', 4.5, 5.4, 1.5, 2.3, F - 0.08, {vidrio: VI, marco: MO, nx: 2});
  ventana('frente', 6.2, 9.2, 0.95, 2.4, F, {vidrio: VI, marco: MB, nx: 4});
  caja(6.1, 9.3, 0.85, 0.95, F - 0.12, F, 'concreto', BL);

  // Light wells
  for (let k = 0; k < 4; k++) {
    const y = 0.95 + k * 2.75;
    ventana('izq', 9.4, 10.6, y, y + 1.2, 2.15, {vidrio: VI, marco: MB, nx: 2});
    ventana('der', 9.4, 10.6, y, y + 1.2, 7.95, {vidrio: VI, marco: MB, nx: 2});
  }

  // Back facade
  for (let k = 0; k < 4; k++) {
    const y = 0.95 + k * 2.75;
    if (k > 0) {
      pano('fondo', 0.15, 9.9, y - 1.05, y - 0.8, 18.57, 'liso', BL);
      ventana('fondo', 0.9, 3.5, y, y + 1.4, 18.55, {vidrio: VI, marco: MB, nx: 3});
    } else {
      caja(1.2, 2.3, 0, 2.2, 18.55, 18.61, 'metal', 0x4d504e);
    }
    ventana('fondo', 4.4, 5.6, y + 0.3, y + 1.4, 18.55, {vidrio: VC, marco: MB, nx: 2});
    ventana('fondo', 6.5, 9.1, y, y + 1.4, 18.55, {vidrio: VI, marco: MB, nx: 3});
  }

  // Rooftop: dark stair penthouse, tower with flared cap, and tank
  caja(2.4, 5.5, 10.85, 12.4, 3.2, 7.4, 'liso', OSC);
  caja(2.2, 5.7, 12.4, 12.55, 3.0, 7.6, 'concreto', 0x7b7d7f);
  ventana('frente', 2.7, 3.7, 11.4, 12.2, 3.2, {vidrio: VI, marco: MO, nx: 2});
  caja(4.4, 5.2, 10.85, 12.2, 3.14, 3.2, 'metal', 0x3f4346);
  caja(3.2, 4.3, 12.55, 13.6, 3.8, 5.2, 'concreto', 0x606265);
  caja(3.0, 4.5, 13.6, 13.75, 3.6, 5.4, 'concreto', 0x74767a);
  caja(3.3, 4.2, 13.75, 14.25, 3.9, 5.1, 'liso', 0x44474a);

  // TV antenna
  caja(4.9, 4.95, 12.55, 14.75, 4.2, 4.25, 'metal', 0x777a7d);
  caja(4.5, 5.9, 14.55, 14.59, 4.2, 4.24, 'metal', 0x777a7d);
  for (let i = 0; i < 6; i++)
    caja(4.55 + i * 0.25, 4.58 + i * 0.25, 14.55, 14.59, 3.9, 4.55, 'metal', 0x777a7d);

  // Satellite dish: octagonal reflector on a mast
  caja(5.85, 5.92, 10.85, 12.7, 3.6, 3.67, 'metal', 0x55585a);
  const cx = 5.95, cy = 12.7, r = 0.45;
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4, m = (a + b) / 2;
    const q = t => [cx + r * Math.cos(t), cy + r * Math.sin(t), 3.48 - 0.12 * Math.sin(t)];
    cuad([cx, cy, 3.62], q(a), q(m), q(b), 'metal', 0x4b4e52);
  }
}
