export const medidas = { ancho: 5.1, fondo: 17.1, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674e, LAD2 = 0x9a5c46, CON = 0xa9a297, TEJA = 0x8d8a84;
  const VID = 0x39444c, MAR = 0xd2cec4, MET = 0x5a4a42;
  const H = 5.6, F = 0.22, D = 4.82, B = 16.95, L = 0.03;
  const h = z => 5.68 + 0.025 * z;

  // Main volumes: narrow front body and wider rear body
  caja(L, 2.98, 0, H, F, 5.9, 'ladrillo', LAD);
  caja(L, D, 0, H, 5.85, B, 'ladrillo', LAD);

  // Oblique right-hand side, following the lot
  const q = [[2.98, F], [3.26, 3.7], [3.55, 4.93], [D, 5.86]];
  for (let i = 0; i < 3; i++) {
    const a = q[i], b = q[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], h(b[1]), b[1]], [a[0], h(a[1]), a[1]], 'ladrillo', LAD);
    // Exposed slab edge
    const e = 0.015;
    cuad([a[0] + e, 2.65, a[1] - e], [b[0] + e, 2.65, b[1] - e], [b[0] + e, 2.87, b[1] - e], [a[0] + e, 2.87, a[1] - e], 'concreto', CON);
    // Roof over the oblique strip
    cuad([2.9, h(a[1]), a[1]], [a[0], h(a[1]), a[1]], [b[0], h(b[1]), b[1]], [2.9, h(b[1]), b[1]], 'metal', TEJA);
  }

  // Wall tops closing the gently sloping roof
  const remate = (x0, z0, x1, z1) =>
    cuad([x0, H - 0.05, z0], [x1, H - 0.05, z1], [x1, h(z1), z1], [x0, h(z0), z0], 'ladrillo', LAD);
  remate(L, F, 2.98, F);
  remate(L, F, L, B);
  remate(D, 5.86, D, B);
  remate(L, B, D, B);
  inclinado(L, 2.98, h(F), F, h(5.86), 5.86, 'metal', TEJA);
  inclinado(L, D, h(5.86), 5.86, h(B), B, 'metal', TEJA);

  // Roof sheet ribs
  for (let x = 0.4; x < 4.7; x += 0.6) {
    const z0 = x < 2.9 ? F : 5.86;
    inclinado(x, x + 0.07, h(z0) + 0.025, z0, h(B) + 0.025, B, 'metal', 0x77746f);
  }

  // Thin eaves edges
  caja(L, 2.98, H - 0.04, h(F) + 0.03, F - 0.1, F + 0.02, 'concreto', CON);
  caja(D - 0.02, D + 0.07, 5.72, 5.84, 5.92, B, 'metal', TEJA);

  // Main facade
  caja(L, 2.98, 2.65, 2.87, F - 0.05, F + 0.02, 'concreto', CON);
  caja(L, 2.98, 0, 0.3, F - 0.04, F + 0.02, 'concreto', 0x8f8a80);
  ventana('frente', 0.65, 2.35, 3.75, 5.0, F, { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
  caja(0.55, 2.45, 3.63, 3.74, F - 0.1, F + 0.02, 'concreto', CON);
  ventana('frente', 0.35, 1.5, 1.05, 2.2, F, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  caja(0.27, 1.58, 0.94, 1.04, F - 0.1, F + 0.02, 'concreto', CON);
  caja(1.85, 2.75, 0, 2.15, F - 0.05, F + 0.02, 'metal', MET);
  pano('frente', 1.95, 2.65, 1.5, 2.0, F - 0.06, 'vidrio', VID);

  // Right side: mostly bare brick with small openings
  caja(D - 0.02, D + 0.03, 2.65, 2.87, 5.92, B, 'concreto', CON);
  const zs = [7.3, 9.9, 12.5, 15.0];
  for (let i = 0; i < zs.length; i++) {
    const z = zs[i];
    ventana('der', z, z + 0.95, 3.95, 4.95, D, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    caja(D - 0.02, D + 0.07, 3.85, 3.94, z - 0.06, z + 1.01, 'concreto', CON);
    if (i % 2 === 0) {
      ventana('der', z, z + 0.95, 1.2, 2.15, D, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    }
  }

  // Left side: blank party wall with slab line
  pano('izq', F, B, 2.65, 2.87, L - 0.01, 'concreto', CON);

  // Rear facade
  caja(L, D, 2.65, 2.87, B - 0.02, B + 0.04, 'concreto', CON);
  ventana('fondo', 0.6, 1.8, 3.8, 5.0, B, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  ventana('fondo', 2.9, 4.1, 3.8, 5.0, B, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  ventana('fondo', 0.6, 1.8, 1.05, 2.2, B, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  caja(3.05, 3.95, 0, 2.15, B - 0.02, B + 0.05, 'metal', MET);

  // Darker brick course at the base of the visible side
  pano('der', 5.9, B, 0, 0.35, D + 0.01, 'ladrillo', LAD2);
}
