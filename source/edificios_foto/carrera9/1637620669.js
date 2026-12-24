export const medidas = { ancho: 13, fondo: 22, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a4a33, BR2 = 0x833c2a, BEI = 0xaba28e, MARCO = 0x35251d, VID = 0x47474a;
  const TEJA = 0x5a3a2e, OSC = 0x2b2725, GRIS = 0x8f8a80;
  const L = 0.05, R = 12.95, A = 5.2, B = 7.8, H = 7.3, S = 1.1, ZR = 2.2, ZM = 10, ZF = 17;
  const yT = z => z <= ZM ? H + 0.16 * z : 8.9 - (z - ZM) * 1.6 / 7;

  // Main massing: two projecting volumes over a recessed semi-basement
  caja(L, R, 0, H, ZR, ZF, 'ladrillo', BR);
  caja(L, A, S, H, 0, ZR + 0.05, 'ladrillo', BR);
  caja(B, R, S, H, 0, ZR + 0.05, 'ladrillo', BR);
  caja(L + 0.15, A - 0.1, 0, S + 0.02, 1.0, ZR + 0.05, 'ladrillo', BR2);
  caja(B + 0.1, R - 0.15, 0, S + 0.02, 1.0, ZR + 0.05, 'ladrillo', BR2);
  // End piers carrying the overhang
  caja(L, 0.5, 0, S + 0.02, 0.12, 1.1, 'ladrillo', BR);
  caja(12.5, R, 0, S + 0.02, 0.12, 1.1, 'ladrillo', BR);
  // Lower rear block
  caja(2, 11, 0, 6.4, ZF - 0.05, 21, 'ladrillo', BR2);
  caja(1.95, 11.05, 6.4, 6.55, ZF - 0.05, 21.05, 'concreto', GRIS);

  // Gables
  for (const x of [L, R]) {
    cuad([x, H, 0], [x, H, ZM], [x, 8.9, ZM], [x, H, 0], 'ladrillo', BR);
    cuad([x, H, ZM], [x, H, ZF], [x, H, ZF], [x, 8.9, ZM], 'ladrillo', BR);
  }
  for (const x of [A, B]) {
    cuad([x, H, 0], [x, H, ZR], [x, yT(ZR), ZR], [x, H, 0], 'ladrillo', BR);
  }
  pano('frente', A, B, H, yT(ZR), ZR, 'ladrillo', BR);

  // Pitched roof with thin dark eaves
  const e = 0.03;
  for (const [x0, x1] of [[0, A + 0.15], [B - 0.15, 13]]) {
    inclinado(x0, x1, H + e, -0.35, yT(ZR) + e, ZR, 'liso', TEJA);
    caja(x0, x1, H - 0.1, H + e, -0.35, 0.1, 'liso', 0x45302a);
  }
  inclinado(0, 13, yT(ZR) + e, ZR, 8.9 + e, ZM, 'liso', TEJA);
  inclinado(0, 13, 8.9 + e, ZM, H + e, ZF + 0.2, 'liso', TEJA);
  caja(A, B, yT(ZR) - 0.1, yT(ZR) + e, ZR - 0.2, ZR + 0.1, 'liso', 0x45302a);
  caja(0, 13, 8.86, 9.0, ZM - 0.12, ZM + 0.12, 'liso', 0x4a3027);
  caja(0, 13, H - 0.1, H + e, ZF - 0.05, ZF + 0.2, 'liso', 0x45302a);

  // Front windows with beige sill panels: 2 columns x 2 floors per volume
  for (const x0 of [0.6, 2.95, 8.35, 10.7]) {
    const x1 = x0 + 1.7;
    for (const y of [1.5, 4.25]) {
      caja(x0, x1, y, y + 0.72, -0.03, 0.05, 'concreto', BEI);
      ventana('frente', x0, x1, y + 0.72, y + 2.35, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      caja(x0 - 0.05, x1 + 0.05, y + 2.35, y + 2.47, -0.02, 0.05, 'ladrillo', BR2);
    }
  }
  // Slab courses
  for (const [x0, x1] of [[L, A], [B, R]]) {
    caja(x0, x1, S, S + 0.12, -0.02, 0.05, 'ladrillo', BR2);
    caja(x0, x1, 4.0, 4.08, -0.02, 0.05, 'ladrillo', BR2);
  }
  // Semi-basement openings
  for (const x0 of [0.9, 2.95, 8.4, 10.5]) {
    ventana('frente', x0, x0 + 1.5, 0.35, 0.95, 1.0, {vidrio: 0x2c2d2f, marco: MARCO, nx: 3});
  }

  // Recessed entrance
  caja(A, B, 0, 0.18, 0.7, ZR + 0.05, 'concreto', GRIS);
  caja(A, B, 0, 0.09, 0.35, 0.75, 'concreto', GRIS);
  ventana('frente', 5.95, 7.35, 0.18, 2.55, ZR, {vidrio: 0x2f3032, marco: 0x2a201b, nx: 2, ny: 1});
  ventana('frente', 5.35, 5.8, 0.4, 2.55, ZR, {vidrio: VID, marco: MARCO});
  ventana('frente', 5.4, 6.2, 3.5, 6.7, ZR, {vidrio: VID, marco: MARCO, ny: 4});
  // Canopy bearing the building name
  caja(A - 0.02, B + 0.3, 2.8, 3.1, -0.4, 0, 'concreto', 0xb5afa3);
  caja(A, B, 2.8, 3.1, -0.05, ZR + 0.05, 'concreto', 0xb5afa3);
  aviso('frente', A + 0.05, B + 0.25, 2.83, 3.07, -0.41, 'ED. MONICA AVENIDA 9 No. 117A - 20', {fondo: 0xc4beb2, tinta: 0x26221f});

  // Right party wall: stained black waterproofing, following the roof slope
  const xs = 12.97;
  cuad([xs, 1.0, 1.0], [xs, 1.0, 9.8], [xs, yT(9.8) - 0.25, 9.8], [xs, yT(1) - 0.25, 1.0], 'concreto', OSC);
  pano('der', 7.4, 11.6, 0, 5.2, 12.98, 'concreto', 0x8d8373);
  pano('der', 1.0, 7.4, 0, 1.6, 12.98, 'concreto', 0x77726a);
  // Weathered patches
  const man = [[1.3, 2.3, 0.5, 1.1], [2.2, 4.3, 0.35, 0.8], [3.1, 1.9, 0.8, 0.7], [3.9, 5.4, 0.3, 0.9],
    [4.7, 3.0, 0.55, 1.2], [5.7, 4.6, 0.7, 0.4], [6.4, 2.2, 0.6, 1.0], [7.6, 5.9, 0.8, 0.5], [1.5, 5.8, 0.4, 0.5], [5.2, 6.4, 0.6, 0.35]];
  for (const [z, y, w, h] of man) {
    cuad([12.985, y, z], [12.985, y + h * 0.2, z + w], [12.985, y + h, z + w * 0.7], [12.985, y + h * 0.8, z + w * 0.15], 'concreto', 0x6b6660);
  }
  // Side windows toward the rear
  for (const y of [2.2, 4.95]) {
    if (y > 4) ventana('der', 12.6, 14.2, y + 0.4, y + 1.5, R, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
    else ventana('der', 12.6, 14.2, y, y + 1.4, R, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
  }

  // Left side: mostly blind wall with a few small windows
  for (const y of [2.4, 5.15]) {
    for (const z of [5, 9, 13]) {
      ventana('izq', z, z + 1.1, y, y + 1.2, L, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
    }
  }

  // Back
  for (const y of [0.9, 3.7]) {
    for (const x of [2.7, 5.6, 8.5]) {
      ventana('fondo', x, x + 1.8, y + 0.4, y + 1.9, 21, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }
  for (const x of [0.5, 11.4]) {
    ventana('fondo', x, x + 1.1, 4.7, 6.1, ZF, {vidrio: VID, marco: MARCO});
  }

  // Small dish mast at the roof edge
  caja(12.6, 12.66, 8.0, 9.2, 6.0, 6.06, 'metal', 0x4a4a4a);
  cuad([12.4, 8.85, 5.97], [12.86, 8.85, 5.97], [12.86, 9.32, 6.05], [12.4, 9.32, 6.05], 'metal', 0x55524e);
}
