export const medidas = { ancho: 21.0, fondo: 27.1, alto: 16.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x343436, CLAD = 0x434447, JUNTA = 0x2a2a2c, BANDA = 0x77777a,
        SOFITO = 0x29282a, TELA = 0x2d2d2f, MARCO = 0x18191b, VID = 0x36404a,
        VIDC = 0x57666b, BRONCE = 0x8a7550, GRIS = 0x85807b, TECHO = 0x6b6b6a;
  const X = 1.0, Z = 1.1;            // recessed glass planes: left street and main street
  const YB = 3.8, YT = 12.1, YA = 14.4;

  // ---------- volumes ----------
  caja(X, 21, YB, YT, Z, 21.4, 'liso', OSC);
  caja(X, 17.4, YB, YT, 21.4, 26.5, 'liso', OSC);
  caja(2.2, 21, 0, YB, Z, 21.4, 'liso', OSC);
  caja(2.2, 17.4, 0, YB, 21.4, 26.5, 'liso', OSC);
  caja(X, 2.2, 0, YB, Z, 16.6, 'liso', OSC);
  caja(X, 2.2, 0, YB, 19.6, 26.5, 'liso', OSC);
  // right-hand clad tower and the smooth wall above the frame
  caja(17.5, 21, 0, YA, 0.5, Z, 'liso', CLAD);
  caja(14.3, 21, YT, YA, 0.5, 1.6, 'liso', CLAD);
  // set-back top storey
  caja(1.6, 21, YT, YA, 1.6, 21.4, 'liso', OSC);
  caja(1.6, 17.4, YT, YA, 21.4, 26.5, 'liso', OSC);
  caja(17, 21, YA, 14.8, 0.5, 9, 'liso', CLAD);

  // ---------- folded frame: outer lip ----------
  const xe = 17.1, ze = -0.15, xc = 0.1, zc = 0.75, zb = 26.2;
  const ylb = 3.95, yli = 4.6, yls = 11.75, ygs = 11.2;
  // main street
  cuad([xc, ylb, zc], [xe, ylb, ze], [16.5, yli, Z], [X, yli, Z], 'metal', BANDA);
  cuad([xc, ylb, zc], [xe, ylb, ze], [17.5, YB, Z], [X, YB, Z], 'liso', SOFITO);
  cuad([xc, yls, zc], [xe, yls, ze], [16.5, ygs, Z], [X, ygs, Z], 'liso', SOFITO);
  cuad([xc, yls, zc], [xe, yls, ze], [xe, YT, ze], [xc, YT, zc], 'metal', OSC);
  cuad([xc, YT, zc], [xe, YT, ze], [17.5, YT + 0.04, 1.6], [1.6, YT + 0.04, 1.6], 'liso', OSC);
  // right jamb (inner reveal, outer return)
  cuad([xe, ylb, ze], [xe, YT, ze], [16.5, ygs, Z], [16.5, yli, Z], 'metal', 0x4b4c4f);
  cuad([xe, ylb, ze], [xe, YT, ze], [17.5, YT, 0.5], [17.5, YB, 0.5], 'metal', CLAD);
  cuad([xe, ylb, ze], [17.5, YB, 0.5], [17.5, YB, Z], [16.5, YB, Z], 'liso', SOFITO);
  // left street
  cuad([xc, ylb, zc], [xc, ylb, zb], [X, yli, 25.2], [X, yli, Z], 'metal', BANDA);
  cuad([xc, ylb, zc], [xc, ylb, zb], [X, YB, 26.5], [X, YB, Z], 'liso', SOFITO);
  cuad([xc, yls, zc], [xc, yls, zb], [X, ygs, 25.2], [X, ygs, Z], 'liso', SOFITO);
  cuad([xc, yls, zc], [xc, yls, zb], [xc, YT, zb], [xc, YT, zc], 'metal', OSC);
  cuad([xc, YT, zc], [xc, YT, zb], [1.6, YT + 0.04, 26.5], [1.6, YT + 0.04, 1.6], 'liso', OSC);
  cuad([xc, ylb, zb], [xc, YT, zb], [X, ygs, 25.2], [X, yli, 25.2], 'metal', 0x4b4c4f);
  cuad([xc, ylb, zb], [xc, YT, zb], [X, YT, 26.5], [X, YB, 26.5], 'metal', CLAD);

  // ---------- LEFT STREET, upper floors ----------
  // double-height window
  ventana('izq', 17.1, 25.2, yli, 7.95, X, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('izq', 17.1, 25.2, 7.95, ygs, X, {vidrio: VID, marco: MARCO, nx: 4});
  aviso('izq', 21.9, 23.3, 6.3, 6.65, X - 0.07, 'Timberland', {fondo: 0x252b30, tinta: 0xc07a3a});
  // folded divider
  caja(0.45, X, yli - 0.3, ygs + 0.25, 16.1, 17.1, 'metal', OSC);
  // strip window
  ventana('izq', Z, 16.1, 8.2, ygs, X, {vidrio: VIDC, marco: MARCO, nx: 11, grosor: 0.05});
  aviso('izq', 6.6, 9.1, 9.5, 10.5, X - 0.07, 'SHOWROOM', {fondo: 0x66727a, tinta: 0x2f373c});
  // quilted dark panels, each tilted a little
  rejilla(Z, 16.1, yli, 8.15, 15, 4, (a0, a1, y0, y1, i, j) => {
    const s = (i + j) % 2, a = s ? 0.14 : 0.03, b = s ? 0.03 : 0.14;
    cuad([X - a, y0 + 0.015, a0 + 0.015], [X - b, y0 + 0.015, a1 - 0.015],
         [X - b, y1 - 0.015, a1 - 0.015], [X - 0.03, y1 - 0.015, a0 + 0.015],
         'metal', s ? 0x36343d : 0x2d2b33);
  });
  caja(X - 0.17, X, 8.1, 8.2, Z, 16.1, 'metal', MARCO);

  // ---------- LEFT STREET, ground floor (raised on a plinth) ----------
  const P = 0.6;
  caja(0.75, X, 0, P, Z, 26.5, 'concreto', GRIS);
  // planters
  for (const [a, b] of [[1.2, 15.2], [20, 26.4]]) {
    caja(0.12, 0.75, 0, 0.5, a, b, 'concreto', 0x6d6460);
    caja(0.2, 0.75, 0.5, 0.68, a + 0.08, b - 0.08, 'liso', 0x56702f);
  }
  // steps to the entrance
  for (let i = 0; i < 3; i++)
    caja(0.12 + i * 0.21, 0.75, i * 0.15, (i + 1) * 0.15, 15.2, 20, 'concreto', i % 2 ? 0x8d8a86 : 0x7b7875);
  // Eddie Bauer
  ventana('izq', 19.9, 26.1, P, 3.1, X, {vidrio: 0x46525a, marco: MARCO, nx: 4});
  caja(0.86, X, 3.1, YB, 19.7, 26.3, 'metal', 0x1d1e20);
  aviso('izq', 21.2, 25.2, 3.15, 3.75, 0.85, 'EDDIE BAUER', {fondo: 0x1d1e20, tinta: 0xf2f2f2});
  // recessed entrance
  caja(X, 2.2, 0, P, 16.6, 19.6, 'concreto', GRIS);
  ventana('izq', 16.7, 19.5, P, 3.3, 2.2, {vidrio: 0x3a3d3e, marco: MARCO, nx: 3});
  pano('izq', 16.6, 19.6, 3.3, YB, 2.18, 'liso', 0x5a4334);
  // Cole Haan
  ventana('izq', 13.0, 14.7, P, 3.05, X, {vidrio: 0x5a6468, marco: MARCO});
  ventana('izq', 11.1, 13.0, P, 3.05, X, {vidrio: 0x4a4a45, marco: MARCO, nx: 2, grosor: 0.09});
  ventana('izq', 9.0, 11.1, P, 3.05, X, {vidrio: 0x6d797d, marco: MARCO});
  caja(0.86, X, 3.05, YB, 8.9, 14.8, 'metal', 0x141a26);
  aviso('izq', 10.9, 14.1, 3.1, 3.75, 0.85, 'COLE HAAN', {fondo: 0x141a26, tinta: 0xf0f0f0});
  cuad([0.92, P, 9.05], [0.92, P, 9.6], [0.92, 3.05, 11.0], [0.92, 3.05, 10.5], 'liso', 0xd2d3d2);
  cuad([0.92, P, 14.65], [0.92, P, 14.2], [0.92, 3.05, 13.1], [0.92, 3.05, 13.55], 'liso', 0xd2d3d2);
  pano('izq', 9.3, 10.3, 2.2, 2.85, 0.92, 'liso', 0xa33a40);
  // pillar and corner showroom
  caja(0.8, X, P, YB, 8.45, 8.9, 'metal', MARCO);
  ventana('izq', 1.7, 8.4, P, 3.7, X, {vidrio: 0x66756f, marco: MARCO, nx: 3});
  pano('izq', 4.0, 8.25, 2.45, 3.6, 0.92, 'vidrio', 0x7d9183);
  caja(0.88, X, P, YB, Z, 1.7, 'metal', MARCO);

  // ---------- MAIN STREET, upper floors ----------
  ventana('frente', 10.4, 16.5, yli, 7.95, Z, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 10.4, 16.5, 7.95, ygs, Z, {vidrio: VID, marco: MARCO, nx: 3});
  caja(9.6, 10.4, yli - 0.2, ygs + 0.2, 0.65, Z, 'metal', OSC);
  ventana('frente', X, 9.6, 8.2, ygs, Z, {vidrio: VIDC, marco: MARCO, nx: 7, grosor: 0.05});
  ventana('frente', X, 6.4, yli, 8.1, Z, {vidrio: VID, marco: MARCO, nx: 4});
  for (let i = 0; i < 4; i++)
    caja(6.45 + i * 0.79, 7.2 + i * 0.79, yli, 8.1, Z - 0.1, Z, 'metal', i % 2 ? 0x3b3634 : 0x443e3b);
  caja(X, 9.6, 8.08, 8.2, Z - 0.13, Z, 'metal', MARCO);

  // ---------- MAIN STREET, ground floor ----------
  caja(X, 17.5, 0, 0.15, Z - 0.08, Z, 'concreto', GRIS);
  ventana('frente', 1.4, 7.3, 0.15, 3.65, Z, {vidrio: 0x5f6d6c, marco: MARCO, nx: 4});
  pano('frente', 4.4, 7.1, 2.7, 3.5, Z - 0.08, 'vidrio', 0x7d8a7c);
  caja(7.4, 9.25, 0, YB, Z - 0.15, Z, 'metal', 0x2b2b2d);
  // Ferragamo: bronze portal
  caja(9.3, 16.0, 3.0, YB, 0.8, Z, 'metal', BRONCE);
  aviso('frente', 11.0, 14.6, 3.08, 3.72, 0.79, 'FERRAGAMO', {fondo: 0x6b5a3c, tinta: 0xf5e9c8});
  for (const [a, b] of [[9.3, 9.45], [11.25, 11.45], [13.75, 13.95], [15.85, 16.0]])
    caja(a, b, 0, 3.0, 0.8, Z, 'metal', BRONCE);
  caja(9.45, 11.25, 0, 0.22, 0.82, Z, 'metal', BRONCE);
  caja(13.95, 15.85, 0, 0.22, 0.82, Z, 'metal', BRONCE);
  ventana('frente', 9.45, 11.25, 0.22, 3.0, Z - 0.1, {vidrio: 0x55524a, marco: BRONCE});
  ventana('frente', 13.95, 15.85, 0.22, 3.0, Z - 0.1, {vidrio: 0x55524a, marco: BRONCE});
  ventana('frente', 11.45, 13.75, 0.02, 3.0, Z, {vidrio: 0x8a7654, marco: BRONCE, nx: 3, grosor: 0.09});
  for (const x of [12.12, 12.98]) caja(x, x + 0.05, 0.8, 2.2, Z - 0.12, Z, 'metal', 0xc9ab6c);
  // service door
  pano('frente', 17.6, 20.0, 0.04, 2.95, 0.48, 'metal', 0x39383a);
  caja(17.52, 17.6, 0, 3.02, 0.44, 0.5, 'metal', JUNTA);
  caja(20.0, 20.07, 0, 3.02, 0.44, 0.5, 'metal', JUNTA);
  caja(17.52, 20.07, 2.95, 3.02, 0.44, 0.5, 'metal', JUNTA);
  pano('frente', 18.79, 18.82, 0.04, 2.95, 0.47, 'liso', 0x1c1c1d);
  caja(18.9, 18.96, 1.2, 1.4, 0.42, 0.5, 'metal', 0xa0a0a0);
  caja(20.25, 20.65, 0.7, 0.95, 0.42, 0.5, 'metal', 0xa88a50);
  // cladding joints
  for (let y = 3.6; y < 14.6; y += 1.5)
    pano('frente', y > YT ? 14.3 : 17.5, 21, y, y + 0.025, 0.49, 'liso', JUNTA);
  for (const x of [18.7, 19.9]) pano('frente', x, x + 0.025, 3.05, 14.8, 0.49, 'liso', JUNTA);
  for (const x of [15.4, 16.5, 17.5]) pano('frente', x, x + 0.025, YT + 0.05, YA, 0.49, 'liso', JUNTA);

  // ---------- top storey: dark fabric panels and coping ----------
  rejilla(1.7, 26.4, YT + 0.1, YA - 0.2, 10, 1, (a0, a1, y0, y1, i) => {
    caja(1.5, 1.6, y0, y1, a0 + 0.05, a1 - 0.05, 'liso', i % 2 ? TELA : 0x333335);
  });
  rejilla(1.7, 14.2, YT + 0.1, YA - 0.2, 6, 1, (a0, a1, y0, y1, i) => {
    caja(a0 + 0.05, a1 - 0.05, y0, y1, 1.5, 1.6, 'liso', i % 2 ? TELA : 0x333335);
  });
  caja(1.4, 1.75, YA - 0.18, YA + 0.12, 1.4, 26.5, 'metal', 0x4a4b4e);
  caja(1.75, 14.3, YA - 0.18, YA + 0.12, 1.4, 1.75, 'metal', 0x4a4b4e);
  caja(14.3, 17, YA, YA + 0.12, 0.5, 0.75, 'metal', 0x4a4b4e);

  // ---------- right party wall ----------
  for (let y = 3.6; y < 14; y += 2.4) pano('der', 0.5, 21.4, y, y + 0.03, 20.995 + 0.005, 'liso', JUNTA);
  // notch and back
  ventana('der', 22.6, 25.2, 5.4, 7.0, 17.4, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 22.6, 25.2, 9.0, 10.6, 17.4, {vidrio: VID, marco: MARCO, nx: 2});
  for (const y of [5.4, 9.0, 12.7])
    for (let i = 0; i < 4; i++)
      ventana('fondo', 2.6 + i * 3.7, 4.8 + i * 3.7, y, y + 1.3, 26.5, {vidrio: VID, marco: MARCO, nx: 2});
  pano('fondo', 14.2, 15.4, 0.02, 2.3, 26.52, 'metal', 0x55565a);

  // ---------- roof ----------
  techo(1.75, 17, 1.75, 21.4, YA + 0.02, 'concreto', TECHO);
  techo(17, 21, 9, 21.4, YA + 0.02, 'concreto', TECHO);
  techo(1.75, 17.4, 21.4, 26.5, YA + 0.02, 'concreto', TECHO);
  techo(17, 21, 0.5, 9, 14.82, 'concreto', TECHO);
  caja(20.8, 21, YA, YA + 0.25, 9, 21.4, 'liso', CLAD);
  caja(1.75, 17.4, YA, YA + 0.25, 26.3, 26.5, 'liso', OSC);
  caja(17.2, 17.4, YA, YA + 0.25, 21.4, 26.3, 'liso', OSC);
  caja(17.4, 20.8, YA, YA + 0.25, 21.2, 21.4, 'liso', CLAD);
  baranda('frente', 17.1, 20.9, 14.8, 0.65, {alto: 0.8, color: 0x3a3c40, cada: 0.95});
  baranda('izq', 0.65, 8.9, 14.8, 17.1, {alto: 0.8, color: 0x3a3c40, cada: 1.2});
  // water tank and equipment
  caja(18.0, 19.0, 14.8, 15.7, 1.6, 2.6, 'liso', 0xd6d6d2);
  caja(18.25, 18.75, 15.7, 15.9, 1.85, 2.35, 'liso', 0xc4c4c0);
  caja(19.6, 20.5, 14.8, 15.4, 2.2, 3.2, 'metal', 0xa5a7a8);
  caja(8, 10.2, YA, 15.4, 12, 13.6, 'metal', 0x9a9c9e);
  caja(11.2, 13.4, YA, 15.4, 12, 13.6, 'metal', 0x9a9c9e);
}
