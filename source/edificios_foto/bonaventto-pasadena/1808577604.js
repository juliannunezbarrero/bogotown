export const medidas = { ancho: 12.1, fondo: 19.7, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e8e4, BL2 = 0xf3f2ee, CAP = 0xb9b6ac, ROSA = 0xd9b5a4, GRIS = 0x8f8d86;
  const VID = 0x5f6c74, MARCO = 0xf0efea, REJA = 0xe4d9cc, OSC = 0x3b3634, MAD = 0x6b4430;
  const W = 12.1, F = 0.2, R = 1.5, B = 17.2;

  // ---- main volumes ----
  caja(0, W, 0, 2.6, R, B, 'liso', BL);            // recessed ground floor
  caja(0, W, 2.6, 5.3, F, B, 'liso', BL);          // overhanging upper floor
  caja(0, 4.1, 0, 2.9, B, 19.7, 'liso', BL);       // rear wing
  caja(0, 0.2, 0, 2.6, F, R, 'liso', BL);          // party walls beside the porch
  caja(W - 0.25, W, 0, 2.6, F, R, 'liso', BL);

  // ---- roof and parapets ----
  techo(0.15, W - 0.15, F + 0.2, B - 0.15, 5.32, 'concreto', GRIS);
  caja(0, W, 5.3, 5.6, F, F + 0.2, 'liso', BL);
  caja(0, 0.15, 5.3, 5.6, F + 0.2, B, 'liso', BL);
  caja(W - 0.15, W, 5.3, 5.6, F + 0.2, B, 'liso', BL);
  caja(0.15, W - 0.15, 5.3, 5.6, B - 0.15, B, 'liso', BL);
  // long front fascia with weathered coping
  caja(0, W, 5.02, 5.58, F - 0.17, F, 'liso', BL2);
  caja(0, W, 5.58, 5.67, F - 0.2, F + 0.24, 'concreto', CAP);
  caja(0, 0.2, 5.6, 5.66, F + 0.24, B, 'concreto', CAP);
  caja(W - 0.2, W, 5.6, 5.66, F + 0.24, B, 'concreto', CAP);
  caja(0.2, W - 0.2, 5.6, 5.66, B - 0.2, B, 'concreto', CAP);
  // skylight and small vent
  caja(5.2, 7.0, 5.3, 5.65, 8.2, 10.2, 'liso', BL);
  techo(5.3, 6.9, 8.3, 10.1, 5.67, 'vidrio', 0x8fa3ad);
  caja(10.9, 11.3, 5.3, 6.05, 5.2, 5.6, 'concreto', CAP);
  caja(10.82, 11.38, 6.02, 6.1, 5.12, 5.68, 'concreto', GRIS);
  // rear wing roof
  techo(0.05, 4.05, B, 19.65, 2.92, 'concreto', GRIS);
  caja(0, 4.1, 2.9, 3.05, 19.55, 19.7, 'concreto', CAP);
  caja(0, 0.15, 2.9, 3.05, B, 19.55, 'concreto', CAP);
  caja(3.95, 4.1, 2.9, 3.05, B, 19.55, 'concreto', CAP);

  // ---- upper front windows ----
  const y0 = 3.66, y1 = 4.96;
  function hoja(a, b, abierta){
    ventana('frente', a, b, y0, y1, F, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: 1, ny: 1});
    if (abierta) {
      // open casement hinged on its right side
      const za = F - 0.19;
      cuad([b - 0.04, y0 + 0.08, F - 0.04], [a + 0.12, y0 + 0.08, za], [a + 0.12, y1 - 0.08, za], [b - 0.04, y1 - 0.08, F - 0.04], 'vidrio', 0x84929a);
      caja(a + 0.09, a + 0.14, y0 + 0.06, y1 - 0.06, za, F, 'metal', MARCO);
    }
  }
  hoja(3.17, 3.72, false);
  hoja(3.72, 5.54, false);
  hoja(5.82, 6.36, false);
  hoja(6.36, 8.12, false);
  hoja(8.12, 8.68, true);
  hoja(9.16, 10.74, false);
  hoja(10.74, 11.32, false);
  // continuous sill and slim piers framing the window strip
  caja(3.02, 11.44, 3.52, 3.64, F - 0.17, F, 'liso', BL2);
  caja(3.04, 3.15, 3.64, 5.02, F - 0.11, F, 'liso', BL2);
  caja(5.56, 5.8, 3.64, 5.02, F - 0.11, F, 'liso', BL2);
  caja(8.7, 9.14, 3.64, 5.02, F - 0.11, F, 'liso', BL2);
  caja(11.34, 11.43, 3.64, 5.02, F - 0.11, F, 'liso', BL2);
  // right-hand pier and lower edge of the overhang
  caja(W - 0.24, W, 2.6, 5.02, F - 0.14, F, 'liso', BL2);
  caja(0, W - 0.24, 2.5, 2.62, F, F + 0.18, 'liso', BL);
  // lamp under the fascia, conduit on the blank wall
  caja(5.62, 5.86, 4.88, 5.0, F - 0.19, F - 0.1, 'metal', 0x77756f);
  caja(2.42, 2.46, 2.7, 5.02, F - 0.03, F, 'metal', 0xb5b3ad);

  // ---- recessed ground floor ----
  pano('frente', 0.2, W - 0.25, 0, 2.6, R - 0.02, 'liso', ROSA);
  caja(0.2, W - 0.25, 0, 0.3, R - 0.07, R, 'concreto', 0xa39488);
  function reja(a, b, c, d, n, col){
    const z = R - 0.16;
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.018, x + 0.018, c, d, z, z + 0.035, 'metal', col);
    }
    caja(a - 0.03, b + 0.03, c, c + 0.05, z - 0.01, R, 'metal', col);
    caja(a - 0.03, b + 0.03, d - 0.05, d, z - 0.01, R, 'metal', col);
  }
  ventana('frente', 0.95, 3.0, 0.95, 2.25, R - 0.02, {vidrio: 0x4b4f50, marco: MAD, nx: 3, ny: 1});
  reja(0.95, 3.0, 0.9, 2.3, 14, REJA);
  // entrance door
  caja(3.25, 4.2, 0, 2.2, R - 0.08, R, 'liso', MAD);
  caja(3.32, 4.13, 0.05, 2.12, R - 0.11, R, 'liso', 0x7d5138);
  caja(4.0, 4.06, 0.95, 1.12, R - 0.16, R, 'metal', 0xb8a878);
  ventana('frente', 4.45, 5.85, 0.95, 2.25, R - 0.02, {vidrio: 0x4b4f50, marco: MARCO, nx: 2, ny: 1});
  reja(4.45, 5.85, 0.9, 2.3, 10, REJA);
  // wide barred garage front
  pano('frente', 6.25, 11.55, 0, 2.3, R - 0.05, 'liso', OSC);
  pano('frente', 6.3, 11.5, 1.55, 2.2, R - 0.06, 'vidrio', 0x4b4f50);
  caja(6.25, 11.55, 0.02, 1.45, R - 0.12, R, 'metal', 0xcbbcae);
  reja(6.25, 11.55, 0.05, 2.3, 36, REJA);
  for (const x of [6.22, 8.86, 11.5]) caja(x, x + 0.08, 0, 2.34, R - 0.19, R, 'metal', REJA);

  // ---- back facade ----
  for (const [a, b] of [[4.8, 6.8], [7.4, 9.0], [9.6, 11.5]]) {
    ventana('fondo', a, b, 3.6, 4.85, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    caja(a - 0.08, b + 0.08, 3.46, 3.56, B, B + 0.02, 'liso', BL2);
  }
  ventana('fondo', 1.0, 3.1, 3.6, 4.85, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 4.8, 7.6, 0.1, 2.2, B, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 8.6, 11.2, 0.9, 2.2, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('der', 17.7, 19.1, 0.9, 2.2, 4.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---- blank side party walls: slab line only ----
  pano('izq', F, B, 2.52, 2.62, 0, 'concreto', 0xd2d0ca);
  pano('der', F, B, 2.52, 2.62, W, 'concreto', 0xd2d0ca);
}
