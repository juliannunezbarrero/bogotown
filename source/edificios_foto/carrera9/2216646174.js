export const medidas = { ancho: 14.1, fondo: 4.8, alto: 8.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd6, BLANCO2 = 0xc9c7c0, ZOCALO = 0x8f8c86;
  const LAD = 0xa3664c, LAD2 = 0xb4714f, CONC = 0xa39d92;
  const VID = 0x3b4650, MARCO = 0xe6e4de, OSC = 0x3a3634;
  const VERDE = 0x1f6b4a, GRIS = 0x8d8a80, ZINC = 0x8b8580;
  const F = 0.2, B = 4.7, XL = 0.1, XM = 8.6, XR = 14.1, FR = 0.32;

  // ---------- White two-storey volume ----------
  caja(XL, XM, 0, 6.0, F, B, 'liso', BLANCO);
  caja(XL, XM, 0, 0.45, F - 0.04, F, 'concreto', ZOCALO);
  // slab band between storeys
  caja(XL, XM, 2.95, 3.17, F - 0.14, F, 'liso', BLANCO2);
  // cornice
  caja(XL, XM, 5.82, 6.02, F - 0.12, F, 'liso', BLANCO2);

  // green door
  caja(0.45, 1.6, 0, 2.5, F - 0.07, F, 'metal', VERDE);
  pano('frente', 0.55, 0.99, 0.15, 1.95, F - 0.075, 'metal', 0x185a3d);
  pano('frente', 1.06, 1.5, 0.15, 1.95, F - 0.075, 'metal', 0x185a3d);
  ventana('frente', 0.55, 1.5, 2.05, 2.42, F - 0.07, {vidrio: VID, marco: VERDE, grosor: 0.05, saliente: 0.03, nx: 2});

  // ground floor window with security bars
  ventana('frente', 2.15, 3.85, 0.95, 2.45, F, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  caja(2.05, 3.95, 0.83, 0.95, F - 0.12, F, 'concreto', BLANCO2);
  for (let i = 0; i < 9; i++) {
    const x = 2.27 + i * 0.18;
    caja(x, x + 0.025, 0.95, 2.45, F - 0.09, F - 0.05, 'metal', MARCO);
  }

  // grey metal door
  caja(4.5, 5.65, 0, 2.5, F - 0.07, F, 'metal', GRIS);
  for (let i = 0; i < 4; i++) {
    pano('frente', 4.6, 5.55, 0.15 + i * 0.47, 0.54 + i * 0.47, F - 0.075, 'metal', 0x7a776e);
  }
  ventana('frente', 4.6, 5.55, 2.07, 2.43, F - 0.07, {vidrio: VID, marco: GRIS, grosor: 0.05, saliente: 0.03, nx: 2});

  // small window on the plainer right end
  ventana('frente', 6.5, 7.7, 1.15, 2.4, F, {vidrio: VID, marco: MARCO, nx: 2});
  caja(6.42, 7.78, 1.05, 1.15, F - 0.1, F, 'concreto', BLANCO2);

  // upper floor windows
  [[0.7, 3.1, 4], [4.0, 6.0, 3], [6.75, 7.95, 2]].forEach(function (w) {
    ventana('frente', w[0], w[1], 3.95, 5.4, F, {vidrio: VID, marco: OSC, nx: w[2], ny: 1});
    caja(w[0] - 0.1, w[1] + 0.1, 3.83, 3.95, F - 0.12, F, 'concreto', BLANCO2);
  });

  // ---------- Partial, unfinished brick third storey ----------
  const T = 5.2, FT = 0.55;
  caja(XL, T, 6.0, 8.2, FT, B, 'ladrillo', LAD2);
  [XL, 2.55, T - 0.25].forEach(function (x) {
    caja(x, x + 0.25, 6.0, 8.2, FT - 0.05, FT, 'concreto', CONC);
  });
  caja(XL, T, 8.0, 8.2, FT - 0.06, FT, 'concreto', CONC);
  ventana('frente', 0.75, 2.1, 6.75, 7.75, FT, {vidrio: VID, marco: OSC, nx: 2});
  ventana('frente', 3.2, 4.55, 6.75, 7.75, FT, {vidrio: VID, marco: OSC, nx: 2});
  // corrugated sheet roof
  caja(XL, T + 0.2, 8.2, 8.28, 0.3, B, 'metal', ZINC);
  for (let i = 0; i < 14; i++) {
    const x = XL + 0.1 + i * 0.37;
    caja(x, x + 0.08, 8.28, 8.32, 0.3, B, 'metal', 0x79706a);
  }
  // door to the terrace
  caja('der' ? T : T, T + 0.05, 6.0, 8.0, 1.6, 2.5, 'metal', GRIS);
  ventana('der', 3.0, 4.1, 6.8, 7.7, T, {vidrio: VID, marco: OSC, nx: 2});

  // terrace on the remaining roof
  techo(T, XM, F, B, 6.01, 'concreto', CONC);
  caja(XL, T, 6.0, 6.3, F, F + 0.12, 'ladrillo', LAD);
  caja(T, XM, 6.0, 6.85, F, F + 0.14, 'ladrillo', LAD);
  caja(XM - 0.14, XM, 6.0, 6.85, F + 0.14, B, 'ladrillo', LAD);
  caja(T, XM - 0.14, 6.0, 6.85, B - 0.14, B, 'ladrillo', LAD);
  caja(T, XM, 6.85, 6.92, F, F + 0.16, 'concreto', CONC);
  // bare column stubs
  caja(6.8, 7.02, 6.0, 7.5, F, F + 0.22, 'concreto', CONC);
  caja(XM - 0.22, XM, 6.0, 7.5, F, F + 0.22, 'concreto', CONC);
  // water tank
  caja(7.0, 8.1, 6.0, 7.2, 3.2, 4.3, 'liso', 0x33383c);
  caja(7.2, 7.9, 7.2, 7.32, 3.4, 4.1, 'liso', 0x2a2e31);

  // ---------- Low brick volume on the right (rear notch respected) ----------
  const H = 3.9;
  caja(XM, 10.2, 0, H, FR, B, 'ladrillo', LAD);
  caja(10.2, 12.0, 0, H, FR, 3.0, 'ladrillo', LAD);
  caja(12.0, XR, 0, H, FR, B, 'ladrillo', LAD);
  caja(XM, XR, 0, 0.35, FR - 0.04, FR, 'concreto', ZOCALO);
  caja(XM, XR, H - 0.4, H, FR - 0.08, FR, 'liso', BLANCO2);
  // parapet
  caja(XM, XR, H, H + 0.35, FR, FR + 0.14, 'ladrillo', LAD);
  caja(XM, XR, H + 0.35, H + 0.42, FR - 0.03, FR + 0.17, 'concreto', CONC);
  caja(XR - 0.14, XR, H, H + 0.35, FR + 0.14, B, 'ladrillo', LAD);
  techo(XM, 10.2, FR + 0.14, B, H + 0.01, 'concreto', CONC);
  techo(10.2, 12.0, FR + 0.14, 3.0, H + 0.01, 'concreto', CONC);
  techo(12.0, XR - 0.14, FR + 0.14, B, H + 0.01, 'concreto', CONC);

  // openings: window, door, window
  ventana('frente', 9.1, 10.5, 1.2, 2.7, FR, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  caja(9.0, 10.6, 1.08, 1.2, FR - 0.1, FR, 'concreto', CONC);
  caja(11.0, 12.0, 0, 2.5, FR - 0.07, FR, 'metal', 0x5b3b2e);
  pano('frente', 11.12, 11.88, 0.2, 1.15, FR - 0.075, 'metal', 0x4a2f25);
  pano('frente', 11.12, 11.88, 1.3, 2.35, FR - 0.075, 'metal', 0x4a2f25);
  ventana('frente', 12.4, 13.7, 1.2, 2.7, FR, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  caja(12.3, 13.8, 1.08, 1.2, FR - 0.1, FR, 'concreto', CONC);

  // ---------- Back and inferred sides ----------
  ventana('fondo', 1.2, 2.6, 3.95, 5.2, B, {vidrio: VID, marco: OSC, nx: 2, saliente: 0.04});
  ventana('fondo', 4.4, 5.8, 3.95, 5.2, B, {vidrio: VID, marco: OSC, nx: 2, saliente: 0.04});
  ventana('fondo', 1.2, 2.6, 1.1, 2.3, B, {vidrio: VID, marco: OSC, nx: 2, saliente: 0.04});
  ventana('fondo', 4.4, 5.8, 1.1, 2.3, B, {vidrio: VID, marco: OSC, nx: 2, saliente: 0.04});
  ventana('fondo', 10.6, 11.6, 1.2, 2.4, 3.0, {vidrio: VID, marco: OSC, nx: 2, saliente: 0.04});
  ventana('der', 1.6, 2.8, 4.6, 5.5, XM, {vidrio: VID, marco: OSC, nx: 2});
}
