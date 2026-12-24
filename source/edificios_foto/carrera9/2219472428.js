export const medidas = { ancho: 15.7, fondo: 22.6, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5a40, LAD2 = 0x84492f, CON = 0xa79d90, OSC = 0x2b2826;
  const VID = 0x2f3a40, MAR = 0x2e2b29, BLA = 0xc9c8c2;
  const X0 = 0.2, X1 = 15.5, Z0 = 0.25, ZR = 1.35, Z1 = 22.2, H = 6.2;
  const A0 = 12.1, A1 = 15.05, AH = 5.3;

  // Main volume and front layer, leaving the tall recess on the right
  caja(X0, X1, 0, H, ZR, Z1, 'ladrillo', LAD);
  caja(X0, A0, 0, H, Z0, ZR, 'ladrillo', LAD);
  caja(A1, X1, 0, H, Z0, ZR, 'ladrillo', LAD);
  caja(A0, A1, AH, H, Z0, ZR, 'ladrillo', LAD);

  // Roof, parapets and coping
  techo(X0, X1, Z0, Z1, H + 0.02, 'concreto', 0x77736c);
  const P = 6.6, t = 0.22;
  caja(X0, X1, H, P, Z0, Z0 + t, 'ladrillo', LAD);
  caja(X0, X1, H, P, Z1 - t, Z1, 'ladrillo', LAD);
  caja(X0, X0 + t, H, P, Z0 + t, Z1 - t, 'ladrillo', LAD);
  caja(X1 - t, X1, H, P, Z0 + t, Z1 - t, 'ladrillo', LAD);
  caja(X0 - 0.05, X1 + 0.05, P, P + 0.1, Z0 - 0.05, Z0 + t + 0.04, 'concreto', CON);
  caja(X0 - 0.05, X1 + 0.05, P, P + 0.1, Z1 - t - 0.04, Z1 + 0.05, 'concreto', CON);
  caja(X0 - 0.05, X0 + t + 0.04, P, P + 0.1, Z0 + t + 0.04, Z1 - t - 0.04, 'concreto', CON);
  caja(X1 - t - 0.04, X1 + 0.05, P, P + 0.1, Z0 + t + 0.04, Z1 - t - 0.04, 'concreto', CON);
  // Low rooftop volume and skylights
  caja(5.6, 9.4, H, 7.2, 12.5, 16.5, 'ladrillo', LAD2);
  caja(5.5, 9.5, 7.2, 7.3, 12.4, 16.6, 'concreto', CON);
  for (const z of [6, 9]) {
    caja(6.3, 8.7, H, 6.5, z, z + 1.4, 'metal', 0x8b8d8c);
    techo(6.4, 8.6, z + 0.1, z + 1.3, 6.52, 'vidrio', VID);
  }

  // Tall dark recessed entrance
  pano('frente', A0, A1, 0, AH, ZR - 0.02, 'liso', OSC);
  ventana('frente', A0 + 0.1, A1 - 0.1, 2.75, AH - 0.1, ZR - 0.03, {vidrio: 0x20282c, marco: MAR, nx: 4, ny: 2});
  ventana('frente', A0 + 0.1, A0 + 0.85, 0.1, 2.5, ZR - 0.03, {vidrio: 0x20282c, marco: MAR, ny: 2});
  ventana('frente', A0 + 0.85, A1 - 0.85, 0.05, 2.5, ZR - 0.03, {vidrio: 0x263136, marco: 0x45413d, nx: 2});
  ventana('frente', A1 - 0.85, A1 - 0.1, 0.1, 2.5, ZR - 0.03, {vidrio: 0x20282c, marco: MAR, ny: 2});
  caja(A0, A1, 2.5, 2.75, ZR - 0.25, ZR, 'metal', 0x3b3734);
  caja(A0, A1, 0, 0.05, Z0, ZR, 'concreto', CON);
  caja(A0 - 0.1, A1 + 0.1, AH, AH + 0.18, Z0 - 0.06, Z0 + 0.1, 'concreto', CON);

  // Window with sill and lintel on the main facade
  const vf = (a, b, y0, y1, nx, ny) => {
    ventana('frente', a, b, y0, y1, Z0, {vidrio: VID, marco: MAR, nx, ny});
    caja(a - 0.08, b + 0.08, y0 - 0.12, y0, Z0 - 0.1, Z0 + 0.05, 'concreto', CON);
    caja(a - 0.08, b + 0.08, y1, y1 + 0.14, Z0 - 0.03, Z0 + 0.05, 'ladrillo', LAD2);
  };
  // Ground floor
  vf(0.5, 1.7, 1.0, 2.35, 2, 1);
  vf(2.0, 3.0, 1.0, 2.35, 2, 1);
  vf(5.2, 6.4, 1.0, 2.35, 2, 1);
  vf(6.9, 8.5, 1.0, 2.35, 3, 1);
  // Upper floor
  vf(0.5, 2.6, 3.85, 5.45, 3, 2);
  vf(7.0, 8.8, 3.85, 5.45, 3, 2);

  // Pale vertical panel with glazing
  caja(3.4, 4.9, 2.35, 5.6, Z0 - 0.12, Z0 + 0.05, 'liso', BLA);
  ventana('frente', 3.55, 4.75, 3.85, 5.45, Z0 - 0.12, {vidrio: 0x59666b, marco: BLA, nx: 2, ny: 2});

  // Projecting blind brick bay beside the entrance
  caja(9.3, 11.7, 0, 6.35, Z0 - 0.22, Z0 + 0.1, 'ladrillo', LAD);
  caja(9.24, 11.76, 6.35, 6.45, Z0 - 0.25, Z0 + 0.1, 'concreto', CON);

  // Floor band and plinth, interrupted by panel and bay
  caja(X0, 3.4, 2.95, 3.1, Z0 - 0.04, Z0 + 0.05, 'ladrillo', LAD2);
  caja(4.9, 9.3, 2.95, 3.1, Z0 - 0.04, Z0 + 0.05, 'ladrillo', LAD2);
  caja(X0, 9.3, 0, 0.3, Z0 - 0.05, Z0 + 0.05, 'concreto', 0x8a8178);

  // Side facades
  for (const [cara, p, s] of [['izq', X0, -1], ['der', X1, 1]]) {
    const xa = s < 0 ? p - 0.05 : p - 0.02, xb = s < 0 ? p + 0.02 : p + 0.05;
    caja(xa, xb, 2.95, 3.1, Z0, Z1, 'ladrillo', LAD2);
    caja(xa, xb, 0, 0.3, Z0, Z1, 'concreto', 0x8a8178);
    rejilla(2.0, 21.2, 0, H, 5, 2, (a0, a1, y0, y1, i, j) => {
      const m = (a0 + a1) / 2, b = j === 0 ? 1.0 : 3.85, c = j === 0 ? 2.35 : 5.45;
      ventana(cara, m - 0.9, m + 0.9, b, c, p, {vidrio: VID, marco: MAR, nx: 3, ny: j + 1});
      caja(xa, xb, b - 0.12, b, m - 0.98, m + 0.98, 'concreto', CON);
    });
  }

  // Back facade
  caja(X0, X1, 2.95, 3.1, Z1 - 0.02, Z1 + 0.05, 'ladrillo', LAD2);
  rejilla(0.6, 15.1, 0, H, 4, 2, (a0, a1, y0, y1, i, j) => {
    const m = (a0 + a1) / 2;
    if (j === 0 && i === 2) {
      ventana('fondo', m - 0.8, m + 0.8, 0.05, 2.4, Z1, {vidrio: VID, marco: MAR, nx: 2});
      return;
    }
    const b = j === 0 ? 1.0 : 3.85, c = j === 0 ? 2.35 : 5.45;
    ventana('fondo', m - 0.95, m + 0.95, b, c, Z1, {vidrio: VID, marco: MAR, nx: 3, ny: j + 1});
    caja(m - 1.03, m + 1.03, b - 0.12, b, Z1 - 0.02, Z1 + 0.08, 'concreto', CON);
  });
}
