export const medidas = { ancho: 20, fondo: 36, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 0.2, X0 = 0.1, X1 = 20, H = 14.65;
  const BR = 0xb97a50, BR2 = 0xa8683f, GRIS = 0xb9bab6, POSTE = 0xb3a996;
  const MARCO = 0x4b3d32, V1 = 0x8d999d, V2 = 0xb4b9b7, V3 = 0x5f6a6e, OSC = 0x1b1a19;

  // ---------- Volumes: front block, core, rear block ----------
  caja(X0, X1, 3.35, H, F, 11, 'ladrillo', BR);
  caja(X0, 6.3, 0, 3.35, F, 11, 'ladrillo', BR);
  caja(12.95, X1, 0, 3.35, F, 11, 'ladrillo', BR);
  caja(6.3, 12.95, 0, 3.35, 3.2, 11, 'ladrillo', BR2);
  caja(6.5, 14.5, 0, H, 11, 24, 'ladrillo', BR);
  caja(X0, 19.9, 0, H, 24, 35.85, 'ladrillo', BR);

  // ---------- Main facade: upper storeys ----------
  const lado = [[4.8, 6.05], [7.55, 8.8], [10.3, 11.55], [13.05, 14.25]];
  const centro = [[4.58, 6.17], [7.38, 8.97], [10.18, 11.77], [13.0, 14.55]];
  const post = (x, y0, y1, w) => caja(x - w / 2, x + w / 2, y0, y1, F - 0.1, F, 'concreto', POSTE);
  const parte = (x, y0, y1) => caja(x - 0.03, x + 0.03, y0 + 0.05, y1 - 0.05, F - 0.07, F, 'metal', MARCO);

  function ventanaLateral(a, b, m, y0, y1, c1, c2) {
    ventana('frente', a, m - 0.09, y0, y1, F, { vidrio: c1, marco: MARCO, nx: 2 });
    ventana('frente', m + 0.09, b, y0, y1, F, { vidrio: c2, marco: MARCO, nx: 2 });
    post(m, y0, y1, 0.18);
  }
  for (let i = 0; i < 4; i++) {
    const [a, b] = lado[i], [c, d] = centro[i];
    ventanaLateral(2.1, 4.95, 3.52, a, b, i === 0 || i === 3 ? V3 : V2, i === 0 || i === 3 ? V3 : V1);
    ventanaLateral(14.4, 17.55, 15.98, a, b, i === 2 ? V2 : V3, i === 2 ? V1 : V3);
    ventana('frente', 6.3, 9.5, c, d, F, { vidrio: i === 3 ? V1 : V2, marco: MARCO });
    ventana('frente', 9.7, 13.05, c, d, F, { vidrio: i === 2 ? V2 : V1, marco: MARCO });
    post(9.6, c, d, 0.2);
    parte(6.75, c, d);
    parte(9.08, c, d);
    parte(10.1, c, d);
    parte(12.55, c, d);
  }

  // ---------- Ground floor windows with security bars ----------
  ventanaLateral(2.1, 4.95, 3.52, 2.2, 3.35, V3, V3);
  ventanaLateral(14.4, 17.55, 15.98, 2.2, 3.35, V1, V1);
  for (let i = 0; i < 15; i++) {
    const x = 2.22 + i * 0.187;
    caja(x - 0.012, x + 0.012, 2.2, 3.35, F - 0.1, F, 'metal', 0xc9c5bb);
  }
  caja(2.1, 4.95, 2.72, 2.75, F - 0.11, F, 'metal', 0xc9c5bb);
  for (let i = 0; i < 9; i++) {
    const x = 14.6 + i * 0.344;
    caja(x - 0.012, x + 0.012, 2.2, 3.35, F - 0.1, F, 'metal', 0x6a625a);
  }

  // Semi-basement ventilation strip
  pano('frente', 2.2, 4.7, 0.18, 0.62, F - 0.015, 'liso', OSC);
  for (let i = 0; i < 17; i++) {
    const x = 2.27 + i * 0.147;
    caja(x - 0.018, x + 0.018, 0.18, 0.62, F - 0.06, F, 'metal', 0x3a332e);
  }
  caja(2.1, 4.75, 0.62, 0.7, F - 0.08, F, 'concreto', 0x9c8f80);

  // ---------- Recessed entrance and garage ----------
  cuad([6.3, 3.34, F], [12.95, 3.34, F], [12.95, 3.34, 3.2], [6.3, 3.34, 3.2], 'liso', 0xa9a297);
  caja(6.3, 12.95, 3.35, 3.48, F - 0.04, F, 'concreto', 0xa79c8c);

  // Glazed volume above the garage ramp
  caja(6.3, 9.5, 1.4, 3.34, 1.8, 3.2, 'ladrillo', BR2);
  caja(6.3, 9.5, 1.2, 1.45, 1.7, 3.2, 'concreto', 0xc8c3b8);
  cuad([6.3, 1.19, 1.7], [9.5, 1.19, 1.7], [9.5, 1.19, 3.2], [6.3, 1.19, 3.2], 'liso', 0x55504a);
  ventana('frente', 6.35, 9.45, 2.12, 3.3, 1.8, { vidrio: V3, marco: MARCO, nx: 3 });
  pano('frente', 6.3, 9.5, 0, 1.19, 3.17, 'liso', OSC);
  for (let i = 0; i < 16; i++) {
    const x = 6.4 + i * 0.2;
    caja(x - 0.02, x + 0.02, 0, 1.2, 3.08, 3.17, 'metal', 0x37322f);
  }
  // Round vent on the recess side wall
  caja(6.3, 6.36, 1.95, 2.25, 0.8, 1.1, 'concreto', 0xc08a78);

  // Wall between ramp and stairs
  caja(9.5, 9.7, 0, 1.95, F, 3.2, 'concreto', 0xb9afa2);

  // Stairs and landing
  const n = 7;
  for (let i = 0; i < n; i++) {
    const y0 = 1.2 * i / n, y1 = 1.2 * (i + 1) / n, z = -0.4 + i * 0.3;
    caja(9.7, 12.95, y0, y1, z, 1.7, 'liso', 0x87524a);
    caja(9.7, 12.95, y1 - 0.035, y1 + 0.004, z - 0.02, z + 0.04, 'liso', 0xb08a7c);
  }
  caja(9.7, 12.95, 0, 1.2, 1.7, 3.2, 'liso', 0x8d5a50);

  // Entrance doors
  ventana('frente', 9.72, 10.35, 1.2, 3.3, 3.2, { vidrio: V3, marco: 0x4a3324, ny: 2 });
  ventana('frente', 12.2, 12.92, 1.2, 3.3, 3.2, { vidrio: V3, marco: 0x4a3324, ny: 2 });
  caja(10.35, 12.2, 1.2, 3.3, 3.12, 3.2, 'liso', 0x6b4529);
  ventana('frente', 10.47, 11.22, 1.75, 2.85, 3.12, { vidrio: V3, marco: 0x7d5433, nx: 2, ny: 3 });
  ventana('frente', 11.32, 12.07, 1.75, 2.85, 3.12, { vidrio: V3, marco: 0x7d5433, nx: 2, ny: 3 });
  ventana('frente', 10.45, 12.1, 2.95, 3.27, 3.12, { vidrio: V3, marco: 0x7d5433, nx: 2 });
  caja(11.19, 11.23, 2.0, 2.4, 3.02, 3.12, 'metal', 0xb79a55);
  caja(11.31, 11.35, 2.0, 2.4, 3.02, 3.12, 'metal', 0xb79a55);

  // Signs and wall lamps
  caja(9.25, 10.1, 3.68, 4.05, F - 0.04, F, 'liso', 0x8d8880);
  aviso('frente', 9.27, 10.08, 3.7, 4.03, F - 0.05, 'EDIFICIO', { fondo: 0x9a958c, tinta: 0x2e2a26 });
  caja(13.3, 14.1, 2.35, 2.8, F - 0.04, F, 'liso', 0x8d8071);
  aviso('frente', 13.32, 14.08, 2.37, 2.78, F - 0.05, 'EDIFICIO', { fondo: 0x9a8d7d, tinta: 0x2e2a26 });
  for (const x of [5.65, 13.95]) {
    caja(x - 0.03, x + 0.03, 4.05, 4.12, F - 0.2, F, 'metal', 0x2b2b2b);
    caja(x - 0.12, x + 0.12, 4.08, 4.24, F - 0.3, F - 0.12, 'metal', 0x34322f);
  }

  // ---------- Brick planters ----------
  for (const [a, b] of [[X0, 2.1], [4.75, 6.25], [13.0, 14.7]]) {
    caja(a, b, 0, 0.72, -0.6, F, 'ladrillo', 0xb67a57);
    caja(a, b, 0.72, 0.78, -0.63, F, 'ladrillo', 0xa0623f);
    techo(a + 0.12, b - 0.12, -0.5, F - 0.08, 0.79, 'liso', 0x4b4a2c);
  }

  // ---------- Roof edge, end walls and roofs ----------
  caja(X0, 19.6, H, 15.0, -0.2, 0.55, 'concreto', GRIS);
  cuad([X0, H - 0.01, -0.2], [19.6, H - 0.01, -0.2], [19.6, H - 0.01, F], [X0, H - 0.01, F], 'liso', 0x8f908d);
  caja(X0, 19.6, 15.0, 15.05, -0.25, 0.6, 'metal', 0x858987);
  caja(19.6, X1, H, 15.35, 0.05, 11, 'ladrillo', BR);
  caja(19.6, X1, 0, H, 0.05, F, 'ladrillo', BR);
  caja(X0, 0.35, H, 15.0, 0.6, 11, 'ladrillo', BR);
  caja(0.35, 6.5, H, 15.0, 10.75, 11, 'ladrillo', BR);
  caja(14.5, 19.6, H, 15.0, 10.75, 11, 'ladrillo', BR);
  caja(6.5, 6.75, H, 15.0, 10.75, 24.25, 'ladrillo', BR);
  caja(14.25, 14.5, H, 15.0, 10.75, 24.25, 'ladrillo', BR);
  caja(X0, 6.5, H, 15.0, 24, 24.25, 'ladrillo', BR);
  caja(14.5, 19.9, H, 15.0, 24, 24.25, 'ladrillo', BR);
  caja(X0, 0.35, H, 15.0, 24.25, 35.6, 'ladrillo', BR);
  caja(19.65, 19.9, H, 15.0, 24.25, 35.6, 'ladrillo', BR);
  caja(X0, 19.9, H, 15.0, 35.6, 35.85, 'concreto', GRIS);
  techo(0.35, 19.6, 0.6, 10.75, H + 0.03, 'concreto', 0x8c8a85);
  techo(6.75, 14.25, 10.75, 24.25, H + 0.03, 'concreto', 0x8c8a85);
  techo(0.35, 19.65, 24.25, 35.6, H + 0.03, 'concreto', 0x8c8a85);

  // Chimneys seen above the cornice
  for (const x of [6.35, 12.4]) {
    caja(x, x + 0.8, H, 15.95, 1.6, 2.4, 'concreto', 0xa5a6a2);
    caja(x - 0.06, x + 0.86, 15.95, 16.05, 1.54, 2.46, 'concreto', 0x858682);
  }
  // Stair and lift head over the core
  caja(8.6, 12.4, H, 16.75, 14.5, 19.5, 'ladrillo', BR2);
  caja(8.5, 12.5, 16.75, 16.88, 14.4, 19.6, 'concreto', GRIS);
  caja(10, 10.9, H, 16.6, 14.44, 14.5, 'metal', 0x6d706f);

  // ---------- Courtyard faces and rear facade (inferred) ----------
  const op = { vidrio: V1, marco: MARCO, nx: 2 };
  const filas = [[1.95, 3.2], ...lado];
  for (const [a, b] of filas) {
    ventana('fondo', 1.8, 4.6, a, b, 11, op);
    ventana('fondo', 16, 18.6, a, b, 11, op);
    ventana('frente', 1.8, 4.6, a, b, 24, op);
    ventana('frente', 16, 18.6, a, b, 24, op);
    for (const z of [12.8, 16.7, 20.6]) {
      ventana('izq', z, z + 1.7, a, b, 6.5, op);
      ventana('der', z, z + 1.7, a, b, 14.5, op);
    }
    ventana('fondo', 2.1, 4.95, a, b, 35.85, op);
    ventana('fondo', 14.9, 17.75, a, b, 35.85, op);
    ventana('fondo', 6.7, 9.85, a - 0.2, b + 0.2, 35.85, { vidrio: V2, marco: MARCO, nx: 3 });
    ventana('fondo', 10.05, 13.2, a - 0.2, b + 0.2, 35.85, { vidrio: V1, marco: MARCO, nx: 3 });
  }
}
