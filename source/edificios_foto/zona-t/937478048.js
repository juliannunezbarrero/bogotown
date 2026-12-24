export const medidas = { ancho: 10, fondo: 15.8, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROSA = 0xcbb3aa, ROSA_CLARO = 0xd8c5bc, ROSA_OSC = 0xb59c94;
  const BLANCO = 0xd9d8d3, MARCO = 0x4a4644, ALU = 0xb9bcbc;
  const VID = 0x56636a, VID_OSC = 0x2c3236, ORO = 0xc2a672, TECHO = 0x8f8b86;
  const X0 = 0.02, X1 = 9.9, ZF = 0.3, ZG = 0.6, ZB = 11.35;
  const H1 = 2.95, HR = 6.45, HT = 6.8;

  // box with a visible underside
  const volado = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };

  // ---- Main volumes ----
  // ground floor, set back, with a deeper entrance recess
  caja(X0, 4.4, 0, H1, ZG, ZB, 'liso', ROSA);
  caja(5.5, X1, 0, H1, ZG, ZB, 'liso', ROSA);
  caja(4.4, 5.5, 0, H1, 1.7, ZB, 'liso', ROSA_OSC);
  // upper floor, slightly projecting
  volado(X0, X1, H1, HR, ZF, ZB, 'liso', ROSA);
  // lower rear wing
  caja(6.6, X1, 0, 3.3, ZB, 15.55, 'liso', ROSA_CLARO);
  techo(6.65, 9.85, ZB, 15.5, 3.32, 'concreto', TECHO);

  // ---- Roof and parapets ----
  techo(X0 + 0.15, X1 - 0.15, ZF + 0.15, ZB - 0.15, HR + 0.02, 'concreto', TECHO);
  caja(X0, X1, HR, HT, ZF, ZF + 0.18, 'liso', ROSA);
  caja(X0, X1, HR, HT, ZB - 0.18, ZB, 'liso', ROSA);
  caja(X0, X0 + 0.18, HR, HT, ZF + 0.18, ZB - 0.18, 'liso', ROSA);
  caja(X1 - 0.18, X1, HR, HT, ZF + 0.18, ZB - 0.18, 'liso', ROSA);

  // stepped cornice on the facade
  volado(X0, X1, 6.68, 6.86, ZF - 0.2, ZF + 0.22, 'liso', ROSA_CLARO);
  volado(X0, X1, 6.5, 6.68, ZF - 0.13, ZF + 0.05, 'liso', ROSA);
  volado(X0, X1, 5.98, 6.08, ZF - 0.1, ZF + 0.05, 'liso', ROSA_CLARO);

  // ---- Upper floor: ribbon window with horizontal louvres ----
  const wx0 = 0.55, wx1 = 9.35, wy0 = 4.4, wy1 = 5.8;
  ventana('frente', wx0, wx1, wy0, wy1, ZF, {vidrio: VID, marco: ALU, grosor: 0.07, saliente: 0.07, nx: 8, ny: 1});
  for (let i = 0; i < 9; i++) {
    const y = wy0 + 0.12 + i * 0.145;
    caja(wx0 + 0.05, wx1 - 0.05, y, y + 0.045, ZF - 0.1, ZF - 0.02, 'metal', BLANCO);
  }
  for (let i = 0; i <= 4; i++) {
    const x = wx0 + i * (wx1 - wx0) / 4;
    caja(x - 0.045, x + 0.045, wy0, wy1, ZF - 0.13, ZF, 'metal', ALU);
  }
  volado(wx0 - 0.12, wx1 + 0.12, wy0 - 0.12, wy0, ZF - 0.16, ZF + 0.02, 'liso', ROSA_CLARO);

  // pale slab band above the shops
  volado(X0, X1, H1 - 0.05, H1 + 0.3, ZF - 0.1, ZG + 0.02, 'liso', BLANCO);

  // ---- Ground floor ----
  // left shop: display windows
  ventana('frente', 0.25, 1.5, 0.55, 2.6, ZG, {vidrio: VID_OSC, marco: ALU, nx: 1, ny: 1});
  pano('frente', 0.36, 1.05, 1.5, 2.15, ZG - 0.035, 'liso', 0x4b3a94);
  pano('frente', 0.42, 0.98, 1.72, 1.9, ZG - 0.045, 'liso', 0xc8c4e6);
  ventana('frente', 1.9, 2.7, 0.55, 2.6, ZG, {vidrio: VID_OSC, marco: ALU});
  pano('frente', 2.02, 2.58, 1.95, 2.25, ZG - 0.035, 'liso', 0x8d5a9c);
  // left shop: glass door
  ventana('frente', 3.0, 4.0, 0.05, 2.6, ZG, {vidrio: VID_OSC, marco: MARCO, nx: 2});
  caja(3.44, 3.47, 0.95, 1.45, ZG - 0.11, ZG, 'metal', ALU);

  // recessed central entrance
  ventana('frente', 4.47, 5.43, 0.05, 2.6, 1.7, {vidrio: VID_OSC, marco: MARCO, nx: 2});
  caja(4.4, 5.5, 0, 0.06, ZG, 1.7, 'concreto', 0xbdb2a3);
  // light pier beside the entrance
  caja(5.5, 5.78, 0, H1, ZG - 0.1, ZG + 0.05, 'liso', ROSA_CLARO);

  // right shop: wide window with fluted golden lower panel
  ventana('frente', 5.88, 8.75, 0.55, 2.6, ZG, {vidrio: VID, marco: MARCO, nx: 3});
  caja(5.96, 8.67, 0.62, 1.08, ZG - 0.04, ZG, 'liso', ORO);
  for (let i = 0; i < 27; i++) {
    const x = 5.98 + i * 0.1;
    caja(x, x + 0.05, 0.62, 1.08, ZG - 0.07, ZG - 0.03, 'liso', 0xd9c495);
  }
  caja(5.78, 8.9, 0.42, 0.54, ZG - 0.12, ZG + 0.02, 'liso', ROSA_CLARO);
  ventana('frente', 9.1, 9.7, 0.55, 2.6, ZG, {vidrio: VID_OSC, marco: MARCO});

  // plinths
  caja(X0, 2.9, 0, 0.18, ZG - 0.05, ZG + 0.02, 'concreto', ROSA_OSC);
  caja(5.78, X1, 0, 0.18, ZG - 0.05, ZG + 0.02, 'concreto', ROSA_OSC);

  // ---- Back ----
  rejilla(0.5, 9.4, 4.2, 5.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: ALU, nx: 2});
  }, {margenX: 0.35, margenY: 0.05});
  ventana('fondo', 0.8, 2.8, 0.9, 2.4, ZB, {vidrio: VID, marco: ALU, nx: 2});
  ventana('fondo', 3.8, 5.8, 0.05, 2.4, ZB, {vidrio: VID_OSC, marco: ALU, nx: 2});
  ventana('fondo', 7.3, 9.2, 1.0, 2.4, 15.55, {vidrio: VID, marco: ALU, nx: 2});
  ventana('izq', 12.4, 14.4, 1.0, 2.4, 6.6, {vidrio: VID, marco: ALU, nx: 2});
  // rear wing coping
  caja(6.6, X1, 3.3, 3.5, 15.4, 15.55, 'liso', ROSA);
  caja(6.6, 6.75, 3.3, 3.5, ZB, 15.4, 'liso', ROSA);
  caja(X1 - 0.15, X1, 3.3, 3.5, ZB, 15.4, 'liso', ROSA);

  // ---- Rooftop elements ----
  // skylight
  caja(3.2, 5.2, HR, HR + 0.3, 5.5, 7.5, 'metal', ALU);
  techo(3.3, 5.1, 5.6, 7.4, HR + 0.32, 'vidrio', VID);
  // small metal bracket seen above the cornice
  caja(6.8, 6.84, HR, 7.45, 0.75, 0.79, 'metal', MARCO);
  caja(7.3, 7.34, HR, 7.15, 0.75, 0.79, 'metal', MARCO);
  cuad([6.8, 7.45, 0.77], [6.84, 7.4, 0.77], [7.34, 7.08, 0.77], [7.34, 7.14, 0.77], 'metal', MARCO);
}
