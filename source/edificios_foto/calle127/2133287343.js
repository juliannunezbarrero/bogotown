export const medidas = { ancho: 17.7, fondo: 24.3, alto: 19 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa36f54, B2 = 0x95634b, SOL = 0x8a5a45, GRIS = 0x8d8a84, OSC = 0x24282b;
  const V = 0x2b353c, V2 = 0x5d666a, M = 0x2a2a2a, CORT = 0x9a5138, VERDE = 0x3f9a35;
  const P = 2.7, W0 = 4.4, WH = 1.25, SOF = 2.9, TOP = 15.0, TR = 17.3;
  const XI = 7.62, XD = 15.65;

  // ---------- FRONT BLOCK ----------
  caja(XI, XD, 0, TOP, 1.6, 11.4, 'ladrillo', B);
  // projecting brick bands
  caja(XI, XD, SOF, W0, 0, 1.6, 'ladrillo', B);
  for (let i = 0; i < 4; i++) {
    const y0 = W0 + i * P, y1 = y0 + WH;
    const yb = i < 3 ? y0 + P : TOP;
    caja(XI, XD, y1, yb, 0, 1.6, 'ladrillo', B);
    // coping / sill lines
    caja(XI, XD, y0 - 0.06, y0 + 0.01, -0.03, 1.6, 'ladrillo', SOL);
    // recessed ribbon glazing wrapping both corners
    const v = i === 2 ? V2 : V;
    caja(XI + 0.18, XD - 0.18, y0, y1, 0.2, 1.6, 'vidrio', v);
    ventana('frente', XI + 0.2, 10.9, y0, y1, 0.18, {vidrio: v, marco: M, grosor: 0.05, saliente: 0.04, nx: 3});
    ventana('frente', 10.9, XD - 0.2, y0, y1, 0.18, {vidrio: v, marco: M, grosor: 0.05, saliente: 0.04, nx: 4});
    ventana('der', 0.22, 1.6, y0, y1, XD - 0.16, {vidrio: v, marco: M, grosor: 0.05, saliente: 0.04});
    ventana('izq', 0.22, 1.6, y0, y1, XI + 0.16, {vidrio: v, marco: M, grosor: 0.05, saliente: 0.04});
    // side window
    ventana('der', 4.1, 7.6, y0 - 0.1, y1, XD + 0.01, {vidrio: V, marco: M, grosor: 0.06, saliente: 0.03, nx: 3});
    caja(XD - 0.1, XD + 0.04, y0 - 0.18, y0 - 0.1, 4.0, 7.7, 'ladrillo', SOL);
  }
  // open casement on the third floor, sign on the first, notice on the last
  caja(10.82, 10.88, W0 + 2 * P - P + 0.1, W0 + P + WH - 0.08, -0.1, 0.2, 'metal', 0xb9bcbc);
  aviso('frente', 11.3, 13.1, W0 + 0.68, W0 + 1.02, 0.12, 'PELUQUERÍA', {fondo: V, tinta: 0xffffff});
  aviso('frente', 9.15, 9.85, W0 + 3 * P + 0.4, W0 + 3 * P + 0.95, 0.12, 'SE ARRIENDA', {fondo: 0xd8d8d2, tinta: 0x333333});
  // drain pipe at the junction with the rear wing
  caja(XD - 0.02, XD + 0.1, 0, TOP, 10.75, 10.88, 'metal', 0x8b4a35);

  // ground floor: recessed Carulla shopfront
  caja(XI, 8.15, 0, SOF, 0.3, 1.6, 'ladrillo', B);
  pano('frente', XI, XD, SOF - 0.02, SOF, 0.02, 'liso', 0x6e5a50);
  caja(8.15, XD, 2.1, SOF, 1.35, 1.6, 'liso', OSC);
  aviso('frente', 9.5, 12.1, 2.14, 2.86, 1.32, 'Carulla', {fondo: VERDE, tinta: 0xe3f06a});
  aviso('frente', 12.1, 13.6, 2.2, 2.8, 1.32, 'express', {fondo: OSC, tinta: 0xffffff});
  pano('frente', 8.15, 12.9, 0, 2.1, 1.57, 'liso', CORT);
  for (let k = 0; k < 9; k++) caja(8.15, 12.9, 0.18 + k * 0.22, 0.21 + k * 0.22, 1.53, 1.6, 'liso', 0x7d402c);
  for (let k = 0; k < 4; k++) caja(8.15 + k * 1.55, 8.23 + k * 1.55, 0, 2.1, 1.5, 1.6, 'metal', 0x6d3a29);
  ventana('frente', 12.95, 15.3, 0, 2.1, 1.57, {vidrio: 0x15191c, marco: M, nx: 3});
  caja(15.3, XD, 0, SOF, 1.2, 1.6, 'ladrillo', B);
  // side shop shutter and sign
  aviso('der', 3.0, 6.4, 2.1, 2.85, XD + 0.05, 'Carulla', {fondo: VERDE, tinta: 0xe3f06a});
  pano('der', 3.6, 7.6, 0.1, 2.0, XD + 0.03, 'liso', CORT);
  for (let k = 0; k < 8; k++) caja(XD - 0.05, XD + 0.05, 0.25 + k * 0.22, 0.28 + k * 0.22, 3.6, 7.6, 'liso', 0x7d402c);

  // terrace and set-back penthouse
  techo(XI + 0.1, XD - 0.1, 0.1, 11.3, TOP + 0.02, 'concreto', GRIS);
  caja(XI + 0.15, 13.1, TOP, 15.95, 1.75, 11.4, 'ladrillo', B2);
  ventana('frente', XI + 0.3, 13.0, TOP + 0.1, 15.9, 1.73, {vidrio: V, marco: M, grosor: 0.05, nx: 6});
  ventana('der', 2.0, 8.5, TOP + 0.1, 15.9, 13.12, {vidrio: V, marco: M, grosor: 0.05, nx: 6});
  caja(XI + 0.05, 13.3, 15.95, TR, 1.5, 11.4, 'ladrillo', B);
  caja(XI + 0.02, 13.34, TR, TR + 0.07, 1.46, 11.4, 'liso', 0x4a3a33);
  techo(XI + 0.2, 13.15, 1.65, 11.4, TR + 0.09, 'concreto', GRIS);
  for (const x of [9.3, 11.7]) caja(x, x + 0.16, 16.55, 16.7, 1.4, 1.5, 'liso', 0xe2ddd0);
  baranda('frente', XI + 0.1, 13.2, TR + 0.07, 1.6, {alto: 0.8, color: M, cada: 0.9});
  baranda('der', 1.6, 11.3, TR + 0.07, 13.2, {alto: 0.8, color: M, cada: 1.2});
  baranda('izq', 1.6, 11.3, TR + 0.07, XI + 0.12, {alto: 0.8, color: M, cada: 1.2});
  baranda('frente', XI + 0.1, XD - 0.1, TOP, 0.12, {alto: 0.4, color: M, cada: 1.2});
  baranda('der', 0.12, 11.2, TOP, XD - 0.12, {alto: 0.4, color: M, cada: 1.2});

  // ---------- REAR BLOCK ----------
  caja(2.8, 15.45, 0, TR, 11.4, 24.05, 'ladrillo', B);
  techo(3.0, 15.3, 11.6, 23.85, TR + 0.02, 'concreto', GRIS);
  caja(2.8, 15.45, TR, TR + 0.3, 23.85, 24.05, 'ladrillo', B);
  caja(2.8, 3.0, TR, TR + 0.3, 11.4, 23.85, 'ladrillo', B);
  caja(15.25, 15.45, TR, TR + 0.3, 19.2, 23.85, 'ladrillo', B);
  // dark plant room on the roof
  caja(11.6, 14.4, TR, 18.9, 11.6, 14.6, 'metal', 0x2b2d30);
  caja(11.5, 14.5, 18.9, 18.98, 11.5, 14.7, 'metal', 0x1f2123);

  // ---------- RIGHT REAR WING ----------
  caja(15.4, 16.75, 0, TR, 11.35, 19.25, 'ladrillo', B);
  caja(16.75, 17.6, SOF, W0, 11.35, 19.25, 'ladrillo', B);
  for (let i = 0; i < 5; i++) {
    const y0 = W0 + i * P, y1 = Math.min(y0 + WH, 16.4);
    const yb = i < 4 ? y0 + P : TR;
    caja(16.75, 17.6, y1, yb, 11.35, 19.25, 'ladrillo', B);
    caja(16.75, 17.6, y0, y1, 18.2, 19.25, 'ladrillo', B);
    caja(16.75, 17.44, y0, y1, 11.52, 18.2, 'vidrio', V);
    caja(16.75, 17.63, y0 - 0.06, y0 + 0.01, 11.33, 18.2, 'ladrillo', SOL);
    ventana('der', 11.54, 18.2, y0, y1, 17.46, {vidrio: V, marco: M, grosor: 0.05, saliente: 0.04, nx: 6});
    ventana('frente', 16.75, 17.42, y0, y1, 11.5, {vidrio: V, marco: M, grosor: 0.05, saliente: 0.04});
    // rear side and back windows
    ventana('der', 20.4, 22.8, y0, y1, 15.46, {vidrio: V, marco: M, saliente: 0.04, nx: 2});
    ventana('fondo', 3.8, 8.4, y0, y1, 24.07, {vidrio: V, marco: M, saliente: 0.04, nx: 4});
    ventana('fondo', 9.8, 14.4, y0, y1, 24.07, {vidrio: V, marco: M, saliente: 0.04, nx: 4});
    if (i > 1) {
      ventana('izq', 13.5, 16.5, y0, y1, 2.79, {vidrio: V, marco: M, saliente: 0.04, nx: 3});
      ventana('izq', 18.5, 21.5, y0, y1, 2.79, {vidrio: V, marco: M, saliente: 0.04, nx: 3});
    }
  }
  techo(15.4, 17.45, 11.5, 19.1, TR + 0.02, 'concreto', GRIS);
  baranda('der', 11.45, 19.15, TR, 17.5, {alto: 0.8, color: M, cada: 1.1});
  baranda('frente', 15.7, 17.5, TR, 11.45, {alto: 0.8, color: M, cada: 0.9});
  baranda('fondo', 15.5, 17.5, TR, 19.15, {alto: 0.8, color: M, cada: 0.9});
  // wing ground floor
  caja(16.75, 17.6, 0, SOF, 11.35, 11.85, 'ladrillo', B);
  caja(16.75, 17.6, 0, SOF, 18.75, 19.25, 'ladrillo', B);
  pano('der', 11.85, 18.75, 0, 2.1, 16.78, 'liso', CORT);
  for (let k = 0; k < 8; k++) caja(16.7, 16.81, 0.2 + k * 0.23, 0.23 + k * 0.23, 11.85, 18.75, 'liso', 0x7d402c);
  caja(16.7, 16.95, 2.1, SOF, 11.85, 18.75, 'liso', 0x23382c);

  // ---------- LEFT RECESS: STAIR TOWER AND ENTRANCE ----------
  caja(2.8, 4.9, 0, TR, 6.0, 11.4, 'ladrillo', B);
  techo(2.9, 4.8, 6.1, 11.4, TR + 0.02, 'concreto', GRIS);
  caja(4.9, XI, 0, TOP, 5.0, 11.4, 'ladrillo', B2);
  techo(4.95, XI, 5.1, 11.4, TOP + 0.02, 'concreto', GRIS);
  for (let i = 1; i < 4; i++) {
    const y0 = W0 + i * P;
    ventana('frente', 5.2, 7.4, y0, y0 + WH, 4.98, {vidrio: V, marco: M, nx: 2});
    ventana('izq', 7.2, 9.6, y0, y0 + WH, 2.79, {vidrio: V, marco: M, saliente: 0.04, nx: 2});
  }
  // bridge panel and dark glazing over the entrance
  caja(2.8, XI, 5.0, 6.3, 2.7, 6.1, 'concreto', 0xb5b0a5);
  caja(2.8, XI, 6.3, 6.95, 3.0, 6.1, 'vidrio', V);
  caja(2.8, XI, 2.8, 5.0, 3.4, 6.1, 'vidrio', 0x23292d);
  for (let k = 0; k < 5; k++) caja(2.8 + k * 1.185, 2.88 + k * 1.185, 2.8, 5.0, 3.33, 3.45, 'metal', M);
  caja(2.8, XI, 2.7, 2.85, 2.7, 6.1, 'metal', 0x3a3a3a);
  ventana('frente', 4.95, 7.5, 0, 2.7, 4.97, {vidrio: 0x1b2023, marco: M, nx: 3});
  ventana('frente', 2.9, 4.85, 0, 2.7, 5.97, {vidrio: 0x1b2023, marco: M, nx: 2});
  caja(2.75, 3.05, 0, 7.4, 2.45, 2.75, 'concreto', 0xa9a49a);

  // ---------- LOW GLASS SHOP ON THE LEFT ----------
  caja(0.05, 2.8, 0, 7.0, 2.6, 24.0, 'ladrillo', B2);
  techo(0.15, 2.75, 2.7, 23.9, 7.02, 'concreto', GRIS);
  caja(0.05, 2.75, 6.85, 7.08, 2.42, 2.7, 'metal', 0x3b3e40);
  ventana('frente', 0.05, 2.75, 3.75, 6.85, 2.58, {vidrio: 0x4d6660, marco: 0x3b3e40, nx: 2, ny: 3});
  aviso('frente', 0.05, 2.75, 2.85, 3.75, 2.54, 'Optimiza tu vida', {fondo: 0x25302f, tinta: 0xffffff});
  aviso('frente', 0.05, 2.75, 2.3, 2.85, 2.52, 'POLAR', {fondo: 0xf0f0ee, tinta: 0x111111});
  ventana('frente', 0.05, 2.75, 0, 2.3, 2.58, {vidrio: 0x222a2e, marco: 0xe4e4e0, nx: 3});
  ventana('fondo', 0.5, 2.4, 4.4, 5.65, 24.02, {vidrio: V, marco: M, saliente: 0.04, nx: 2});
}
