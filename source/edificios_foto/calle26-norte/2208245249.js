export const medidas = { ancho: 4.0, fondo: 48.0, alto: 12.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb07a60, BR2 = 0x9c6a54, OSC = 0x3b3835, VID = 0x39434a, MAR = 0x4a4744;
  const CON = 0x9a948a, ROOF = 0x7d7a75;
  const W1 = 3.9, W2 = 3.38, ZQ = 4.0, ZF = 47.8, R = 0.2;

  // Recessed dark core, visible behind the ribbon windows and ground floor
  caja(R, W1 - R, 0, 9.4, R, ZQ - R, 'liso', OSC);
  caja(R, W2 - R, 0, 9.4, ZQ - R, ZF - R, 'liso', OSC);

  // Base plinth
  caja(0.08, W1 - 0.08, 0, 0.3, 0.08, ZQ, 'concreto', CON);
  caja(0.08, W2 - 0.08, 0, 0.3, ZQ, ZF - 0.08, 'concreto', CON);

  // Continuous projecting brick bands
  const bandas = [[2.6, 4.4], [5.8, 7.7], [9.1, 9.5]];
  for (const [y0, y1] of bandas) {
    caja(0, W1, y0, y1, 0, ZQ, 'ladrillo', BR);
    caja(0, W2, y0, y1, ZQ, ZF, 'ladrillo', BR);
  }
  // Thin concrete sills above the lower bands
  for (const y of [4.4, 7.7]) {
    caja(0, W1, y, y + 0.05, 0, ZQ, 'concreto', BR2);
    caja(0, W2, y, y + 0.05, ZQ, ZF, 'concreto', BR2);
  }

  // Roof surface and brick parapet
  techo(0.18, W1 - 0.18, 0.18, ZQ, 9.52, 'concreto', ROOF);
  techo(0.18, W2 - 0.18, ZQ, ZF - 0.18, 9.52, 'concreto', ROOF);
  const T = 0.18, P = 10.65;
  caja(0, W1, 9.5, P, 0, T, 'ladrillo', BR);
  caja(0, T, 9.5, P, T, ZF - T, 'ladrillo', BR);
  caja(W1 - T, W1, 9.5, P, T, ZQ, 'ladrillo', BR);
  caja(W2 - T, W1 - T, 9.5, P, ZQ - T, ZQ, 'ladrillo', BR);
  caja(W2 - T, W2, 9.5, P, ZQ, ZF - T, 'ladrillo', BR);
  caja(0, W2, 9.5, P, ZF - T, ZF, 'ladrillo', BR);
  // Parapet coping
  caja(0, W1, P, P + 0.06, 0, T, 'concreto', BR2);
  caja(0, T, P, P + 0.06, T, ZF - T, 'concreto', BR2);
  caja(W1 - T, W1, P, P + 0.06, T, ZQ, 'concreto', BR2);
  caja(W2 - T, W2, P, P + 0.06, ZQ, ZF - T, 'concreto', BR2);
  caja(0, W2, P, P + 0.06, ZF - T, ZF, 'concreto', BR2);

  // Upper ribbon windows
  const pisos = [[4.47, 5.78], [7.77, 9.08]];
  const nS = 12, z0 = 4.1, dz = (ZF - 0.3 - z0) / nS;
  for (const [y0, y1] of pisos) {
    ventana('frente', 0.25, 1.93, y0, y1, R, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('frente', 1.97, W1 - 0.25, y0, y1, R, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('fondo', 0.3, W2 - 0.3, y0, y1, ZF - R, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
    ventana('der', 0.3, ZQ - 0.3, y0, y1, W1 - R, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
    ventana('izq', 0.3, ZQ, y0, y1, R, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
    for (let i = 0; i < nS; i++) {
      const a = z0 + i * dz + 0.06, b = z0 + (i + 1) * dz - 0.06;
      const v = i % 3 === 1 ? 0x4b565c : VID;
      ventana('der', a, b, y0, y1, W2 - R, {vidrio: v, marco: MAR, nx: 3, ny: 1});
      ventana('izq', a, b, y0, y1, R, {vidrio: v, marco: MAR, nx: 3, ny: 1});
    }
  }

  // Shaded ground floor: entrance and glazing
  ventana('frente', 0.3, 2.15, 0.6, 2.5, R, {vidrio: 0x2f373c, marco: MAR, nx: 2, ny: 1});
  ventana('frente', 2.4, 3.55, 0.3, 2.5, R, {vidrio: 0x353f45, marco: 0x2c2a29, nx: 2, ny: 1});
  ventana('der', 0.4, 3.6, 0.8, 2.5, W1 - R, {vidrio: 0x2f373c, marco: MAR, nx: 3, ny: 1});
  for (let i = 0; i < nS; i++) {
    const a = z0 + i * dz + 0.35, b = z0 + (i + 1) * dz - 0.35;
    ventana('der', a, b, 0.9, 2.45, W2 - R, {vidrio: 0x2f373c, marco: MAR, nx: 2, ny: 1});
    ventana('izq', a, b, 0.9, 2.45, R, {vidrio: 0x2f373c, marco: MAR, nx: 2, ny: 1});
  }
  pano('fondo', 1.1, 2.2, 0.3, 2.4, ZF - R + 0.02, 'metal', 0x55585a);

  // Ground-floor brick piers supporting the bands
  caja(0, 0.24, 0, 2.6, 0, 0.35, 'ladrillo', BR2);
  caja(W1 - 0.24, W1, 0, 2.6, 0, 0.35, 'ladrillo', BR2);
  for (let i = 0; i <= nS; i += 2) {
    const z = Math.min(z0 + i * dz - 0.15, ZF - 0.35);
    caja(0, 0.24, 0, 2.6, z, z + 0.3, 'ladrillo', BR2);
    caja(W2 - 0.24, W2, 0, 2.6, z, z + 0.3, 'ladrillo', BR2);
  }

  // Low roof equipment and the slender antenna seen in the photos
  caja(0.8, 2.5, 9.5, 10.6, 30, 33, 'concreto', CON);
  caja(1.0, 2.0, 9.5, 10.2, 15, 16.2, 'metal', 0x8d9092);
  caja(1.57, 1.63, 9.5, 12.8, 9.97, 10.03, 'metal', 0x777b7e);
  caja(1.1, 2.1, 12.2, 12.25, 9.98, 10.02, 'metal', 0x777b7e);
  caja(1.3, 1.9, 12.5, 12.55, 9.98, 10.02, 'metal', 0x777b7e);
}
