export const medidas = { ancho: 70.2, fondo: 23.6, alto: 11.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xcfc19c, claro = 0xddd2b4, zocalo = 0x9d927c;
  const teja = 0x94877a, cumbre = 0x7d7268, marco = 0xd9d6cb, vid = 0x3b464b;
  const X0 = 0.4, X1 = 69.8, ZF = 0.6, ZB = 13.3, ZB2 = 14.6, XQ = 17.2;
  const N = 22, W = (X1 - X0) / N, H = 9;

  // Main three-storey bar, with its slightly deeper right-hand part
  caja(X0, X1, 0, H, ZF, ZB, 'liso', crema);
  caja(XQ, X1, 0, 8.55, ZB, ZB2, 'liso', crema);

  // Plinth and floor bands
  caja(X0 - 0.05, X1 + 0.05, 0, 0.45, ZF - 0.06, ZF, 'concreto', zocalo);
  for (const y of [2.95, 5.95]) {
    caja(X0, X1, y, y + 0.22, ZF - 0.14, ZF, 'liso', claro);
    caja(X0, XQ, y, y + 0.22, ZB, ZB + 0.08, 'liso', claro);
    caja(XQ, X1, y, y + 0.22, ZB2, ZB2 + 0.08, 'liso', claro);
    caja(X0 - 0.08, X0, y, y + 0.22, ZF, ZB, 'liso', claro);
    caja(X1, X1 + 0.08, y, y + 0.22, ZF, ZB2, 'liso', claro);
  }

  // Slender piers on the two lower floors
  for (let i = 0; i <= N; i++) {
    const c = Math.min(X1 - 0.15, Math.max(X0 + 0.15, X0 + i * W));
    caja(c - 0.15, c + 0.15, 0.45, 5.95, ZF - 0.12, ZF, 'liso', claro);
  }

  // Main facade: wide windows below, small square ones on the top floor
  for (let i = 0; i < N; i++) {
    const a = X0 + i * W, c = a + W / 2;
    const puerta = i === 5 || i === 16;
    if (puerta) {
      caja(c - 1.25, c + 1.25, 0, 2.65, ZF - 0.08, ZF, 'liso', 0x8d6350);
      ventana('frente', c - 1.0, c + 1.0, 0.1, 2.45, ZF - 0.08, {vidrio: vid, marco: 0x6b4a3c, nx: 2, ny: 2});
      caja(c - 1.6, c + 1.6, 2.7, 2.88, 0.05, ZF, 'concreto', claro);
    } else {
      ventana('frente', c - 1.2, c + 1.2, 1.0, 2.6, ZF, {vidrio: vid, marco: marco, nx: 3, ny: 2});
    }
    ventana('frente', c - 1.2, c + 1.2, 3.95, 5.55, ZF, {vidrio: vid, marco: marco, nx: 3, ny: 2});
    caja(c - 1.28, c + 1.28, 3.83, 3.93, ZF - 0.1, ZF, 'concreto', claro);
    ventana('frente', c - 0.6, c + 0.6, 7.0, 8.3, ZF, {vidrio: vid, marco: marco, nx: 2});
    caja(c - 0.7, c + 0.7, 6.88, 6.98, ZF - 0.1, ZF, 'concreto', claro);
  }

  // Rear facade: same rhythm, simpler joinery
  for (let i = 0; i < N; i++) {
    if (i === 5) continue;
    const c = X0 + (i + 0.5) * W;
    const p = i < 5 ? ZB : ZB2;
    if (i !== 4) ventana('fondo', c - 1.1, c + 1.1, 1.0, 2.5, p, {vidrio: vid, marco: marco, nx: 2});
    ventana('fondo', c - 1.1, c + 1.1, 4.0, 5.5, p, {vidrio: vid, marco: marco, nx: 2});
    ventana('fondo', c - 0.6, c + 0.6, 6.95, 8.2, p, {vidrio: vid, marco: marco, nx: 2});
  }

  // End walls
  for (let k = 0; k < 3; k++) {
    const y = 1.0 + k * 3;
    for (const z of [3.6, 6.95, 10.3]) {
      ventana('izq', z - 0.6, z + 0.6, y, y + 1.3, X0, {vidrio: vid, marco: marco, nx: 2});
      ventana('der', z - 0.6, z + 0.6, y, y + 1.3, X1, {vidrio: vid, marco: marco, nx: 2});
    }
  }

  // Eaves and low-pitched roof
  const E0 = 0.15, E1 = 70.1, R = 11.05, ZR = 6.8, YE = 9.08;
  const EF = 0.08, EB = 13.52, EB2 = 14.85;
  const m = (R - YE) / (EB - ZR), YB2 = R - m * (EB2 - ZR);
  caja(E0, E1, 8.9, YE, EF, EB, 'liso', claro);
  caja(XQ, E1, YB2 - 0.17, YB2, ZB, EB2, 'liso', claro);
  inclinado(E0, E1, YE, EF, R, ZR, 'liso', teja);
  inclinado(E0, XQ, R, ZR, YE, EB, 'liso', teja);
  inclinado(XQ, E1, R, ZR, YB2, EB2, 'liso', teja);
  // Close the step where the roof runs deeper
  cuad([XQ, YB2 - 0.17, EB], [XQ, YB2 - 0.17, EB2], [XQ, YB2, EB2], [XQ, YE, EB], 'liso', claro);
  // Gable ends
  cuad([E0, YE, EF], [E0, YE, EB], [E0, R, ZR + 0.03], [E0, R, ZR - 0.03], 'liso', crema);
  cuad([E1, YE, EF], [E1, YE, EB], [E1, R, ZR + 0.03], [E1, R, ZR - 0.03], 'liso', crema);
  cuad([E1, YB2 - 0.17, EB], [E1, YB2 - 0.17, EB2], [E1, YB2, EB2], [E1, YE, EB], 'liso', crema);
  // Ridge cap and front gutter
  caja(E0, E1, R - 0.1, R + 0.1, ZR - 0.18, ZR + 0.18, 'liso', cumbre);
  caja(E0, E1, 8.94, 9.1, 0.02, 0.12, 'metal', 0x8b8780);
  // Downpipes
  for (const i of [0, 6, 11, 17, 22]) {
    const x = Math.min(X1 - 0.12, Math.max(X0 + 0.12, X0 + i * W));
    caja(x - 0.05, x + 0.05, 0, 8.9, ZF - 0.22, ZF, 'metal', 0xb9ae93);
  }

  // Rear connector and service annex
  caja(15.2, 16.95, 0, 3, ZB, 16.9, 'liso', crema);
  techo(15.2, 16.95, ZB, 16.9, 3.01, 'concreto', 0x8f8a80);
  ventana('izq', 14.4, 15.9, 1.0, 2.4, 15.2, {vidrio: vid, marco: marco, nx: 2});
  caja(14.25, 17.95, 0, 5.8, 16.9, 23.35, 'liso', crema);
  caja(14.15, 18.05, 5.8, 6.0, 16.85, 23.45, 'concreto', claro);
  techo(14.25, 17.95, 16.95, 23.35, 6.01, 'concreto', 0x8f8a80);
  for (let k = 0; k < 2; k++) {
    const y = 1.0 + k * 2.8;
    for (const z of [18.6, 21.6]) {
      ventana('izq', z - 0.7, z + 0.7, y, y + 1.3, 14.25, {vidrio: vid, marco: marco, nx: 2});
      ventana('der', z - 0.7, z + 0.7, y, y + 1.3, 17.95, {vidrio: vid, marco: marco, nx: 2});
    }
    ventana('fondo', 15.4, 16.8, y, y + 1.3, 23.35, {vidrio: vid, marco: marco, nx: 2});
  }
}
