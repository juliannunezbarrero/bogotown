export const medidas = { ancho: 16.1, fondo: 24.4, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa66a50, BR2 = 0x8f5843, BASE = 0xb4573d, COP = 0xb9a696, GRIS = 0x8d8a84;
  const VID = 0x59666b, CLARO = 0xaab4b5, MAR = 0x3a3431, BLANCO = 0xd9d8d2;
  const L = 0.15, R = 16.1, UX = 1.5, UZ = 3.0, B = 23.5;
  const G = 3.7, H = 2.9, T = G + 4 * H, P = T + 0.8;
  const TB = G + 3 * H; // terrace level of the stepped left bays

  // ---------- ground floor volumes ----------
  caja(L, R, 0, G, 0.5, 8.0, 'ladrillo', BR);
  caja(L, 11.5, 0, G, 8.0, 12.5, 'ladrillo', BR);
  caja(L, R, 0, G, 12.5, B, 'ladrillo', BR);
  caja(L, 5.2, 0, G, 0.0, 0.5, 'ladrillo', BR);
  // projecting brick band over the large windows
  caja(5.2, R, 2.95, G, 0.12, 0.5, 'ladrillo', BR);
  // low parapet and coping of the projecting ground floor
  caja(L, R, G, G + 0.25, 0.12, 0.34, 'ladrillo', BR);
  caja(L, R, G + 0.25, G + 0.32, 0.08, 0.38, 'concreto', COP);
  caja(L, L + 0.2, G, G + 0.25, 0.34, 14.0, 'ladrillo', BR);
  techo(L + 0.2, R, 0.38, UZ, G + 0.02, 'concreto', GRIS);
  techo(L + 0.2, UX, UZ, 14.0, G + 0.02, 'concreto', GRIS);
  // painted base
  caja(5.2, R, 0, 0.3, 0.42, 0.5, 'liso', BASE);
  caja(L, 2.6, 0, 0.18, -0.05, 0, 'liso', BASE);

  // ---------- ground floor, main facade ----------
  ventana('frente', 0.8, 1.95, 1.2, 2.7, 0, {vidrio: CLARO, marco: MAR, nx: 4, ny: 4});
  // second window: projecting brick bay with sloped sill
  caja(2.6, 5.0, 0, 0.5, -0.45, 0, 'ladrillo', BR);
  inclinado(2.6, 5.0, 0.5, -0.45, 1.1, 0, 'ladrillo', 0xb87a5e);
  for (const x of [2.6, 5.0]) {
    cuad([x, 0.5, -0.45], [x, 0.5, 0], [x, 1.1, 0], [x, 0.8, -0.225], 'ladrillo', BR);
  }
  caja(2.6, 2.95, 1.1, 2.95, -0.2, 0, 'ladrillo', BR);
  caja(4.55, 5.0, 1.1, 2.95, -0.2, 0, 'ladrillo', BR);
  caja(2.6, 5.0, 2.8, G, -0.2, 0, 'ladrillo', BR);
  ventana('frente', 3.0, 4.5, 1.2, 2.75, 0, {vidrio: CLARO, marco: MAR, nx: 5, ny: 4});
  // large barred windows on the right
  const grandes = [[8.1, 10.4], [10.85, 13.2], [13.5, 15.7]];
  for (const [a, b] of grandes) {
    ventana('frente', a, b, 0.95, 2.9, 0.5, {vidrio: VID, marco: MAR, grosor: 0.08, nx: 4, ny: 2});
    baranda('frente', a + 0.05, b - 0.05, 0.98, 0.42, {alto: 1.85, color: 0x57504a, cada: 0.2});
    caja(a - 0.05, b + 0.05, 0.85, 0.95, 0.38, 0.5, 'ladrillo', BR2);
  }
  caja(10.46, 10.79, 0.3, 2.95, 0.3, 0.5, 'ladrillo', BR2);
  ventana('frente', 6.0, 7.2, 1.2, 2.7, 0.5, {vidrio: CLARO, marco: MAR, nx: 3, ny: 3});

  // ---------- upper volumes ----------
  caja(UX, R, G, T, UZ, 8.0, 'ladrillo', BR);
  caja(UX, 11.5, G, T, 8.0, 12.5, 'ladrillo', BR);
  caja(UX, R, G, T, 12.5, B, 'ladrillo', BR);
  // stepped bays, rear part of the left side
  caja(L, UX, G, TB, 14.0, B, 'ladrillo', BR);
  // rear stair tower
  caja(2.7, 6.5, 0, P, B, 24.3, 'ladrillo', BR2);

  // ---------- windows of the four upper storeys ----------
  const frente = [[2.2, 4.4], [4.7, 6.9], [7.9, 9.9], [10.7, 12.9], [13.2, 15.4]];
  for (let i = 0; i < 4; i++) {
    const y = G + i * H, y0 = y + 1.0, y1 = y + 2.45;
    for (const [a, b] of frente) {
      ventana('frente', a, b, y0, y1, UZ, {vidrio: CLARO, marco: MAR, nx: 2});
      caja(a - 0.08, b + 0.08, y0 - 0.1, y0, UZ - 0.12, UZ, 'ladrillo', BR2);
    }
    // darker brick course at each slab
    caja(UX, R, y + 2.78, y + 2.9, UZ - 0.04, UZ, 'ladrillo', BR2);
    caja(UX - 0.04, UX, y + 2.78, y + 2.9, UZ, i < 3 ? 14.0 : B, 'ladrillo', BR2);

    // left side, front part
    for (const [a, b] of [[3.9, 6.1], [6.4, 8.6], [10.0, 12.6]]) {
      ventana('izq', a, b, y0, y1, UX, {vidrio: VID, marco: MAR, nx: 2});
      caja(UX - 0.1, UX, y0 - 0.1, y0, a - 0.08, b + 0.08, 'ladrillo', BR2);
    }
    // left side, projecting bays with pale blinds
    if (i < 3) {
      for (const [a, b] of [[14.5, 17.1], [17.6, 20.2], [20.7, 23.0]]) {
        ventana('izq', a, b, y + 0.95, y + 2.4, L, {vidrio: 0xc3c8c6, marco: BLANCO, nx: 3});
      }
      ventana('frente', 0.4, 1.3, y + 0.95, y + 2.4, 14.0, {vidrio: 0xc3c8c6, marco: BLANCO});
      caja(L - 0.06, L, y + 2.75, y + 2.9, 14.0, B, 'ladrillo', BR2);
    } else {
      ventana('izq', 20.0, 22.6, y + 0.1, y1, UX, {vidrio: VID, marco: MAR, nx: 3});
    }

    // back
    for (const [a, b] of [[7.3, 9.3], [10.2, 12.2], [13.1, 15.1]]) {
      ventana('fondo', a, b, y0, y1, B, {vidrio: VID, marco: MAR, nx: 2});
    }
    ventana('fondo', 3.9, 5.3, y + 0.6, y + 2.0, 24.3, {vidrio: VID, marco: MAR, nx: 2});

    // light well on the right side
    ventana('der', 9.0, 11.4, y0, y1, 11.5, {vidrio: VID, marco: MAR, nx: 2});
    ventana('fondo', 12.8, 14.4, y0, y1, 8.0, {vidrio: VID, marco: MAR, nx: 2});
    ventana('frente', 12.8, 14.4, y0, y1, 12.5, {vidrio: VID, marco: MAR, nx: 2});
  }

  // ---------- ground floor, sides and back ----------
  for (const [a, b] of [[1.6, 3.0], [4.4, 5.8], [15.0, 17.0], [18.5, 20.5]]) {
    ventana('izq', a, b, 1.2, 2.7, L, {vidrio: CLARO, marco: MAR, nx: 3, ny: 3});
  }
  // entrance on the left passage
  ventana('izq', 9.0, 11.0, 0.05, 2.5, L, {vidrio: VID, marco: BLANCO, grosor: 0.09, nx: 2});
  caja(0.02, L, 2.6, 2.78, 8.7, 11.3, 'concreto', COP);
  for (const [a, b] of [[7.3, 9.3], [10.2, 12.2], [13.1, 15.1]]) {
    ventana('fondo', a, b, 1.1, 2.6, B, {vidrio: VID, marco: MAR, nx: 2});
  }
  pano('fondo', 4.0, 5.2, 0, 2.2, 24.33, 'metal', 0x5a5550);

  // ---------- left terrace with glazed greenhouse ----------
  techo(L, UX, 14.0, B, TB + 0.02, 'concreto', GRIS);
  caja(L, L + 0.15, TB, TB + 0.35, 14.0, B, 'ladrillo', BR);
  caja(L, UX, TB, TB + 0.35, 14.0, 14.15, 'ladrillo', BR);
  caja(L, UX, TB, TB + 0.35, B - 0.15, B, 'ladrillo', BR);
  baranda('izq', 18.8, B - 0.05, TB + 0.35, L + 0.08, {alto: 0.65, color: BLANCO, cada: 0.25});
  baranda('fondo', L + 0.1, UX, TB + 0.35, B - 0.08, {alto: 0.65, color: BLANCO, cada: 0.25});
  const gx = L + 0.08, gy = TB + 0.35, g1 = TB + 1.7, g2 = TB + 2.6;
  ventana('izq', 14.1, 18.7, gy, g1, gx, {vidrio: CLARO, marco: BLANCO, saliente: 0.04, nx: 5});
  cuad([gx, g1, 14.1], [gx, g1, 18.7], [UX, g2, 18.7], [UX, g2, 14.1], 'vidrio', CLARO);
  for (const z of [14.1, 18.7]) {
    cuad([gx, TB, z], [UX, TB, z], [UX, g2, z], [gx, g1, z], 'vidrio', CLARO);
  }
  for (let k = 0; k <= 5; k++) {
    const z = 14.1 + k * 0.91;
    cuad([gx, g1 + 0.03, z], [gx, g1 + 0.03, z + 0.06], [UX, g2 + 0.03, z + 0.06], [UX, g2 + 0.03, z], 'metal', BLANCO);
  }

  // ---------- roof: slab, parapets and copings ----------
  techo(UX, R, UZ, 8.0, T + 0.02, 'concreto', GRIS);
  techo(UX, 11.5, 8.0, 12.5, T + 0.02, 'concreto', GRIS);
  techo(UX, R, 12.5, B, T + 0.02, 'concreto', GRIS);
  const e = 0.2;
  const muros = [
    [UX, R, UZ, UZ + e],
    [UX, UX + e, UZ + e, B - e],
    [UX, R, B - e, B],
    [R - e, R, UZ + e, 8.0],
    [R - e, R, 12.5, B - e],
    [11.5, R - e, 8.0 - e, 8.0],
    [11.5, R - e, 12.5, 12.5 + e],
    [11.5 - e, 11.5, 8.0 - e, 12.5 + e]
  ];
  for (const [a, b, c, d] of muros) {
    caja(a, b, T, P - 0.08, c, d, 'ladrillo', BR);
    caja(a, b, P - 0.08, P, c, d, 'concreto', COP);
  }
  // lift / stair housing and water tank room
  caja(4.0, 8.0, T, 17.5, 14.5, 19.0, 'ladrillo', BR2);
  caja(3.9, 8.1, 17.5, 17.6, 14.4, 19.1, 'concreto', COP);
  pano('frente', 5.2, 6.1, T + 0.05, T + 2.0, 14.47, 'metal', 0x5a5550);
  caja(9.0, 9.6, T, T + 1.3, 16.0, 16.6, 'ladrillo', BR2);
}
