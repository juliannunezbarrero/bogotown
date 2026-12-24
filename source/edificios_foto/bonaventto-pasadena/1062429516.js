export const medidas = { ancho: 9.1, fondo: 24.1, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe8e8ea, BL2 = 0xdcdde0, NEG = 0x26282b, GR = 0x4a4d51, PISO = 0x3f4246;
  const VID = 0x7f8c93, LAM = 0xaab2b6, ALU = 0xc9cccf, ESM = 0xa9b4b7, LIN = 0xb4b6b9;

  // thin box on a wall face, projecting s outwards
  function pieza(cara, a0, a1, y0, y1, p, s, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + 0.02, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + s, mat, col);
    else if (cara === 'izq') caja(p - s, p + 0.02, y0, y1, a0, a1, mat, col);
    else caja(p - 0.02, p + s, y0, y1, a0, a1, mat, col);
  }
  // dark outer surround
  function cerco(cara, a0, a1, y0, y1, p, g, s){
    pieza(cara, a0, a1, y1 - g, y1, p, s, 'liso', NEG);
    pieza(cara, a0, a1, y0, y0 + g, p, s, 'liso', NEG);
    pieza(cara, a0, a0 + g, y0 + g, y1 - g, p, s, 'liso', NEG);
    pieza(cara, a1 - g, a1, y0 + g, y1 - g, p, s, 'liso', NEG);
  }
  // venetian blind slats
  function persiana(cara, a0, a1, y0, y1, p, paso){
    const n = Math.floor((y1 - y0) / paso);
    for (let i = 1; i < n; i++){
      const y = y0 + i * (y1 - y0) / n;
      pieza(cara, a0, a1, y - 0.011, y + 0.011, p, 0.045, 'liso', LAM);
    }
  }

  // ---------- MASSING ----------
  caja(0.1, 4.0, 0, 2.75, 1.2, 14.4, 'liso', BL);        // ground floor, left
  caja(4.0, 9.1, 0, 2.75, 2.6, 14.4, 'liso', BL);        // ground floor, recessed right
  caja(0.1, 4.0, 2.75, 5.5, 1.2, 14.4, 'liso', BL);      // upper floor, left
  caja(4.0, 9.1, 2.75, 5.65, 0.3, 14.4, 'liso', BL);     // upper floor, projecting right
  caja(5.2, 9.1, 0, 2.95, 14.4, 24.1, 'liso', BL2);      // rear wing
  caja(8.95, 9.1, 0, 2.75, 0.3, 2.6, 'liso', BL);        // right party wall
  caja(5.2, 5.5, 0, 2.75, 0.85, 2.6, 'liso', BL);        // pillar between entrance and garage
  caja(5.18, 5.52, 0, 0.14, 0.83, 2.6, 'liso', PISO);

  // ---------- ROOF ----------
  techo(0.2, 4.0, 1.3, 14.3, 5.52, 'concreto', 0x74767a);
  techo(4.0, 9.0, 0.4, 14.3, 5.67, 'concreto', 0x74767a);
  techo(5.3, 9.0, 14.4, 24.0, 2.97, 'concreto', 0x7d7f82);
  // left fascia
  caja(0.1, 4.0, 5.34, 5.76, 1.0, 1.35, 'liso', BL);
  caja(0.1, 4.0, 5.76, 5.82, 0.96, 1.4, 'metal', GR);
  // bay fascia, projecting
  caja(3.8, 9.1, 5.38, 6.02, 0.1, 0.45, 'liso', BL);
  caja(3.8, 4.1, 5.38, 6.02, 0.45, 3.2, 'liso', BL);
  caja(3.76, 9.1, 6.02, 6.09, 0.05, 0.5, 'metal', GR);
  caja(3.76, 4.14, 6.02, 6.09, 0.5, 3.24, 'metal', GR);
  // other parapets
  caja(0.1, 0.25, 5.5, 5.78, 1.35, 14.4, 'liso', BL2);
  caja(0.1, 4.0, 5.5, 5.78, 14.25, 14.4, 'liso', BL2);
  caja(8.95, 9.1, 5.65, 5.98, 0.45, 14.4, 'liso', BL2);
  caja(4.0, 9.1, 5.65, 5.98, 14.25, 14.4, 'liso', BL2);
  caja(8.95, 9.1, 2.95, 3.2, 14.4, 24.1, 'liso', BL2);
  caja(5.2, 5.35, 2.95, 3.2, 14.4, 24.1, 'liso', BL2);
  caja(5.35, 8.95, 2.95, 3.2, 23.95, 24.1, 'liso', BL2);
  // skylight
  caja(2.6, 3.8, 5.5, 5.8, 7.0, 8.6, 'liso', BL2);
  techo(2.68, 3.72, 7.08, 8.52, 5.82, 'vidrio', 0x8fa3ad);

  // ---------- UPPER FLOOR, LEFT ----------
  cerco('frente', 1.2, 4.0, 3.83, 5.24, 1.2, 0.09, 0.14);
  ventana('frente', 1.29, 1.72, 3.92, 5.15, 1.2, {vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.08});
  ventana('frente', 1.72, 3.91, 3.92, 5.15, 1.2, {vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.08});
  persiana('frente', 1.34, 1.67, 3.97, 5.10, 1.2, 0.07);
  persiana('frente', 1.77, 3.86, 3.97, 5.10, 1.2, 0.07);
  caja(1.14, 4.0, 3.79, 3.84, 1.02, 1.2, 'metal', NEG);
  // horizontal joint above the ground floor
  caja(0.1, 4.0, 2.99, 3.01, 1.193, 1.21, 'liso', LIN);

  // ---------- PROJECTING BAY ----------
  caja(3.92, 9.1, 3.87, 3.94, 0.2, 0.32, 'metal', NEG);
  caja(3.92, 4.02, 3.87, 3.94, 0.32, 1.2, 'metal', NEG);
  caja(3.88, 9.1, 5.24, 5.38, 0.18, 0.32, 'metal', NEG);
  caja(3.88, 4.02, 5.24, 5.38, 0.32, 1.2, 'metal', NEG);
  const vb = [4.1, 6.45, 8.9];
  for (let i = 0; i < 2; i++){
    ventana('frente', vb[i], vb[i + 1], 3.94, 5.24, 0.3, {vidrio: 0x7b90a0, marco: i ? NEG : ALU, grosor: 0.05, saliente: 0.06});
    persiana('frente', vb[i] + 0.05, vb[i + 1] - 0.05, 3.99, 5.19, 0.3, 0.07);
  }
  ventana('izq', 0.4, 1.12, 3.94, 5.24, 4.0, {vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.06});
  persiana('izq', 0.45, 1.07, 3.99, 5.19, 4.0, 0.07);
  caja(3.993, 9.1, 2.99, 3.01, 0.293, 0.31, 'liso', LIN);
  caja(3.993, 4.01, 2.99, 3.01, 0.31, 1.2, 'liso', LIN);

  // ---------- GROUND FLOOR, LEFT ----------
  cerco('frente', 0.6, 3.86, 0.68, 2.68, 1.2, 0.08, 0.1);
  ventana('frente', 0.68, 1.2, 0.76, 2.6, 1.2, {vidrio: VID, marco: NEG, grosor: 0.05, saliente: 0.07});
  ventana('frente', 1.2, 3.78, 0.76, 2.6, 1.2, {vidrio: VID, marco: NEG, grosor: 0.05, saliente: 0.07});
  persiana('frente', 0.73, 1.15, 0.81, 2.55, 1.2, 0.08);
  persiana('frente', 1.25, 3.73, 0.81, 2.55, 1.2, 0.08);
  caja(0.55, 3.9, 0.63, 0.69, 1.05, 1.2, 'liso', ALU);
  // small window on the return wall beside the entrance
  cerco('der', 1.3, 2.15, 0.85, 2.6, 4.0, 0.07, 0.1);
  ventana('der', 1.37, 2.08, 0.92, 2.53, 4.0, {vidrio: VID, marco: ALU, grosor: 0.04, saliente: 0.06});
  persiana('der', 1.41, 2.04, 0.96, 2.49, 4.0, 0.08);

  // ---------- ENTRANCE ----------
  caja(4.0, 5.2, 0, 0.15, 0.7, 2.6, 'concreto', PISO);
  caja(4.0, 5.2, 0.15, 0.3, 1.1, 2.6, 'concreto', PISO);
  caja(4.0, 5.2, 0.3, 0.45, 1.5, 2.6, 'concreto', PISO);
  caja(4.0, 5.2, 0.12, 0.155, 0.67, 0.72, 'liso', NEG);
  caja(4.0, 5.2, 0.27, 0.305, 1.07, 1.12, 'liso', NEG);
  caja(4.0, 5.2, 0.42, 0.455, 1.47, 1.52, 'liso', NEG);
  ventana('frente', 4.12, 4.75, 0.45, 2.7, 2.6, {vidrio: ESM, marco: NEG, grosor: 0.09, saliente: 0.08, nx: 1, ny: 3});
  ventana('frente', 4.75, 5.18, 0.45, 2.7, 2.6, {vidrio: ESM, marco: NEG, grosor: 0.07, saliente: 0.08, nx: 1, ny: 3});
  caja(4.64, 4.7, 1.4, 1.55, 2.46, 2.6, 'metal', ALU);

  // ---------- GARAGE: frosted glass doors in black frames ----------
  caja(5.5, 8.95, 0, 0.05, 0.3, 2.6, 'concreto', PISO);
  for (let i = 1; i < 6; i++) caja(5.5 + i * 0.575 - 0.008, 5.5 + i * 0.575 + 0.008, 0.045, 0.054, 0.3, 2.55, 'liso', 0x6a6d70);
  for (let j = 1; j < 5; j++) caja(5.5, 8.95, 0.045, 0.054, 0.3 + j * 0.45, 0.316 + j * 0.45, 'liso', 0x6a6d70);
  const g0 = 5.52, gw = (8.93 - 5.52) / 4;
  for (let i = 0; i < 4; i++){
    const a = g0 + i * gw, b = a + gw;
    ventana('frente', a, b, 0.05, 2.7, 2.6, {vidrio: ESM, marco: NEG, grosor: 0.06, saliente: 0.08, nx: 2, ny: 1});
    caja(a, b, 0.82, 0.88, 2.51, 2.6, 'liso', NEG);
    caja(a, b, 2.1, 2.15, 2.51, 2.6, 'liso', NEG);
  }
  caja(g0 + gw - 0.1, g0 + gw - 0.03, 1.08, 1.17, 2.45, 2.6, 'metal', ALU);
  caja(g0 + 3 * gw - 0.1, g0 + 3 * gw - 0.03, 1.08, 1.17, 2.45, 2.6, 'metal', ALU);

  // ---------- DOWNPIPE at the left edge ----------
  caja(0.1, 0.4, 5.48, 5.74, 0.8, 1.02, 'metal', GR);
  caja(0.16, 0.34, 5.3, 5.48, 0.86, 1.2, 'metal', GR);
  caja(0.18, 0.3, 0, 5.34, 1.07, 1.2, 'metal', GR);
  for (let i = 0; i < 4; i++) caja(0.15, 0.33, 0.7 + i * 1.3, 0.76 + i * 1.3, 1.05, 1.21, 'metal', NEG);

  // ---------- BACK AND REAR PATIO (inferred) ----------
  ventana('fondo', 0.8, 2.5, 3.8, 5.0, 14.4, {vidrio: VID, marco: NEG, nx: 2});
  ventana('fondo', 3.1, 4.7, 3.8, 5.0, 14.4, {vidrio: VID, marco: NEG, nx: 2});
  ventana('fondo', 5.9, 8.4, 3.8, 5.0, 14.4, {vidrio: VID, marco: NEG, nx: 3});
  ventana('fondo', 0.8, 4.5, 0.08, 2.4, 14.4, {vidrio: VID, marco: NEG, nx: 4});
  for (let i = 0; i < 3; i++)
    ventana('izq', 15.3 + i * 2.9, 17.3 + i * 2.9, 0.9, 2.3, 5.2, {vidrio: VID, marco: NEG, nx: 2});
  ventana('fondo', 6.1, 8.2, 0.9, 2.3, 24.1, {vidrio: VID, marco: NEG, nx: 2, saliente: 0.0});
}
