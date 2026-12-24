export const medidas = { ancho: 3.8, fondo: 17.7, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 3.8, B = 17.5, F = -0.6;
  const brick = 0x8f5a45, brickDark = 0x794b3b, rough = 0xad7355;
  const conc = 0x9b958b, white = 0xd9d8d0, dark = 0x25211f;
  const yellow = 0xe0b52b, glass = 0x46545c;

  // ---------- Ground floor: main body behind a recessed shopfront ----------
  caja(0, W, 0, 2.8, 0.7, B, 'ladrillo', brick);
  caja(0, 2.0, 0, 2.8, 0, 0.7, 'ladrillo', brickDark);
  caja(3.62, W, 0, 2.8, 0, 0.7, 'liso', yellow);
  caja(2.0, 2.16, 0, 2.8, 0, 0.7, 'liso', yellow);
  caja(2.16, 3.62, 2.3, 2.8, 0, 0.7, 'ladrillo', brickDark);
  caja(0, 2.0, 0, 0.3, -0.03, 0, 'concreto', 0x77716a);

  // Metal service door in the brick part
  caja(0.35, 1.3, 0.05, 2.2, -0.04, 0, 'metal', 0x5a4038);
  caja(0.42, 0.8, 0.15, 2.1, -0.06, -0.04, 'metal', 0x6b4c41);
  caja(0.85, 1.23, 0.15, 2.1, -0.06, -0.04, 'metal', 0x6b4c41);
  caja(1.14, 1.19, 1.0, 1.15, -0.09, -0.06, 'metal', 0xb0aca4);

  // Open shop: dark interior plane, glazed counter and displayed goods
  pano('frente', 2.16, 3.62, 0, 2.3, 0.68, 'liso', dark);
  ventana('frente', 2.75, 3.58, 0.75, 2.15, 0.66, {vidrio: 0x36424a, marco: 0x4a4540, nx: 2, ny: 1});
  caja(2.75, 3.6, 0, 0.75, 0.4, 0.7, 'liso', yellow);
  caja(2.16, 2.3, 0.2, 2.0, 0.35, 0.7, 'liso', 0xc99a24);
  for (let i = 0; i < 4; i++) {
    caja(2.02, 2.15, 0.45 + i * 0.42, 0.72 + i * 0.42, -0.1, 0, 'liso', i % 2 ? 0xb8482c : 0xf0cf52);
  }
  // Rolled-up shutter housing
  caja(2.16, 3.62, 2.12, 2.3, 0.1, 0.35, 'metal', 0x8b8a86);

  // GRIVAL sign over the shop
  caja(2.2, 3.65, 2.2, 2.78, -0.14, 0, 'liso', yellow);
  aviso('frente', 2.24, 3.61, 2.24, 2.74, -0.16, 'GRIVAL', {fondo: 0xf0cd35, tinta: 0x24458c});

  // ---------- Upper floor, projecting over the sidewalk ----------
  caja(0, W, 2.8, 3.0, F - 0.05, B, 'concreto', conc);
  caja(0, W, 3.0, 5.85, F, B, 'ladrillo', brick);

  // Wide window with slim white frames
  caja(0.35, 2.55, 3.72, 3.84, F - 0.12, F, 'concreto', 0xb5afa4);
  caja(0.35, 2.55, 5.14, 5.26, F - 0.08, F, 'concreto', conc);
  ventana('frente', 0.42, 2.48, 3.84, 5.14, F, {vidrio: glass, marco: white, grosor: 0.07, saliente: 0.06, nx: 5, ny: 1});
  // For-sale banner in the window
  aviso('frente', 0.95, 1.95, 4.2, 4.82, F - 0.08, 'VENDO', {fondo: 0xe6ddc8, tinta: 0xd2571e});

  // Small window and yellow sign at the right
  ventana('frente', 2.8, 3.55, 3.75, 4.75, F, {vidrio: glass, marco: white, nx: 2, ny: 1});
  caja(2.65, 3.72, 4.95, 5.6, F - 0.14, F, 'liso', yellow);
  aviso('frente', 2.68, 3.69, 4.98, 5.57, F - 0.16, 'GRIVAL', {fondo: 0xe9cf3e, tinta: 0x2c5a3c});

  // ---------- Terrace and parapets ----------
  techo(0, W, F, B, 5.87, 'concreto', 0x85807a);
  caja(0, W, 5.85, 6.2, F, F + 0.15, 'ladrillo', brick);
  caja(0, W, 6.2, 6.28, F - 0.05, F + 0.2, 'concreto', conc);
  caja(0, 0.12, 5.85, 6.2, F + 0.15, B, 'ladrillo', brickDark);
  caja(W - 0.12, W, 5.85, 6.2, F + 0.15, B, 'ladrillo', brickDark);
  caja(0.12, W - 0.12, 5.85, 6.2, B - 0.15, B, 'ladrillo', brickDark);

  // ---------- Set-back rooftop volume in rough orange brick ----------
  const z0 = 3.2, z1 = 12.5, top = 7.65;
  caja(0, W, 5.85, top, z0, z1, 'ladrillo', rough);
  caja(0, W, 6.65, 6.77, z0 - 0.03, z0, 'concreto', conc);
  caja(0, 0.18, 5.87, top, z0 - 0.04, z0, 'concreto', conc);
  caja(W - 0.18, W, 5.87, top, z0 - 0.04, z0, 'concreto', conc);
  caja(0, W, top, top + 0.1, z0 - 0.1, z1 + 0.1, 'concreto', 0x8c867e);
  // Access door to the rear terrace
  caja(0.5, 1.35, 5.87, 7.5, z1, z1 + 0.05, 'metal', 0x69645e);
  ventana('fondo', 1.9, 3.2, 6.5, 7.35, z1, {vidrio: glass, marco: white, nx: 2, ny: 1});

  // ---------- Black water tanks ----------
  const tank = (cx, cz, r, y0, y1) => {
    const n = 12;
    const cap = y1 + 0.16;
    for (let i = 0; i < n; i++) {
      const a = i * Math.PI * 2 / n, b = (i + 1) * Math.PI * 2 / n;
      const ax = Math.cos(a), az = Math.sin(a), bx = Math.cos(b), bz = Math.sin(b);
      cuad([cx + ax * r, y0, cz + az * r], [cx + bx * r, y0, cz + bz * r],
           [cx + bx * r, y1, cz + bz * r], [cx + ax * r, y1, cz + az * r], 'liso', 0x202326);
      const q = r * 0.35;
      cuad([cx + ax * r, y1, cz + az * r], [cx + bx * r, y1, cz + bz * r],
           [cx + bx * q, cap, cz + bz * q], [cx + ax * q, cap, cz + az * q], 'liso', 0x2b2f32);
    }
    caja(cx - r * 0.36, cx + r * 0.36, y1 - 0.02, cap + 0.04, cz - r * 0.36, cz + r * 0.36, 'liso', 0x17191b);
  };
  caja(1.5, 3.7, 7.75, 7.85, 3.9, 5.2, 'concreto', conc);
  tank(2.05, 4.55, 0.48, 7.85, 8.8);
  tank(3.12, 4.55, 0.48, 7.85, 8.7);

  // ---------- Back facade ----------
  rejilla(0.3, 3.5, 3.0, 5.8, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, 3.95, 5.15, B, {vidrio: glass, marco: white, nx: 2, ny: 1});
  }, {margenX: 0.2, margenY: 0.3});
  caja(0.5, 1.4, 0, 2.15, B, B + 0.05, 'metal', 0x5d5751);
  ventana('fondo', 2.0, 3.3, 1.0, 2.15, B, {vidrio: glass, marco: white, nx: 2, ny: 1});
}
