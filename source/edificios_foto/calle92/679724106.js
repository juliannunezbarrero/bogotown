export const medidas = { ancho: 19.0, fondo: 31.1, alto: 16.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const M = 'concreto';
  const C = 0xcdc2a6, C2 = 0xc4b99d, BANDA = 0xbfb498, BAJO = 0xd3c9ae;
  const V = 0x5d6b74, VO = 0x2b3136, MA = 0x2f2b28, NEGRO = 0x1c1c1e, TE = 0x8d8a82;
  const op = { vidrio: V, marco: MA, grosor: 0.06, saliente: 0.05 };
  const win = (cara, a0, a1, y0, y1, p, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, { ...op, nx: nx || 1, ny: ny || 1 });

  // ---------- main volumes ----------
  caja(3.1, 15.2, 0, 15.0, 0.6, 4.4, M, C);
  caja(3.1, 15.2, 0, 14.4, 4.4, 14.8, M, C);
  caja(3.1, 15.1, 0, 14.0, 14.8, 31.1, M, C2);
  // raised strip behind the front fascia
  caja(3.3, 15.1, 15.0, 15.3, 1.8, 4.3, M, C);
  techo(3.4, 15.0, 1.9, 4.2, 15.32, 'liso', TE);
  // single-storey side wings
  caja(0, 3.1, 0, 4.4, 1.5, 16.4, M, BAJO);
  caja(15.2, 19.0, 0, 4.3, 3.2, 14.8, M, BAJO);
  techo(0.15, 3.1, 1.65, 16.25, 4.42, 'liso', TE);
  techo(15.2, 18.85, 3.3, 14.65, 4.32, 'liso', TE);

  // ---------- projecting concrete band ----------
  caja(3.1, 19.0, 3.0, 4.5, -0.7, 0.6, M, BANDA);
  caja(15.2, 19.0, 3.0, 4.5, 0.6, 3.2, M, BANDA);
  caja(3.1, 19.0, 4.5, 4.56, -0.74, -0.5, M, C2);
  aviso('frente', 8.0, 8.6, 3.2, 3.5, -0.72, '92', { fondo: 0x3c5a50, tinta: 0xffffff });

  // ---------- floors 2 to 4, front ----------
  const pisos = [[4.6, 6.05], [7.3, 8.75], [10.0, 11.45]];
  const Y0 = 4.5, Y1 = 11.9;
  caja(3.1, 4.3, Y0, Y1, 0.25, 0.6, M, C);
  caja(4.7, 5.7, Y0, Y1, 0.25, 0.6, M, C);
  caja(8.5, 10.2, Y0, Y1, 0.1, 0.6, M, C);
  caja(10.6, 11.9, Y0, Y1, 0.1, 0.6, M, C);
  // vertical slits, recessed
  ventana('frente', 4.3, 4.7, Y0, Y1, 0.54, { vidrio: VO, marco: MA, grosor: 0.05, saliente: 0.04, ny: 9 });
  ventana('frente', 10.2, 10.6, Y0, Y1, 0.54, { vidrio: VO, marco: MA, grosor: 0.05, saliente: 0.04, ny: 9 });
  // spandrels between floors
  const ant = [[Y0, 4.6], [6.05, 7.3], [8.75, 10.0], [11.45, Y1]];
  for (const [a, b] of ant) {
    caja(5.7, 8.5, a, b, 0.25, 0.6, M, C);
    caja(11.9, 15.35, a, b, -0.1, 1.6, M, C);
  }
  for (const [a, b] of pisos) {
    win('frente', 5.7, 8.5, a, b, 0.5, 3);
    // corner glazed bay
    caja(11.9, 15.24, a, b, 0.14, 1.5, 'liso', MA);
    win('frente', 11.9, 15.24, a, b, 0.12, 3);
    win('der', 0.14, 1.5, a, b, 15.26, 1);
  }
  // "for sale" posters in the windows
  aviso('frente', 6.7, 7.5, 7.75, 8.2, 0.42, 'SE VENDE', { fondo: 0xf2f2f2, tinta: 0x2255aa });
  aviso('frente', 13.2, 14.0, 7.75, 8.2, 0.04, 'SE VENDE', { fondo: 0xf2f2f2, tinta: 0x2255aa });

  // ---------- fifth floor: overhang with ribbon window ----------
  caja(3.0, 15.4, 11.9, 12.45, -0.25, 1.8, M, C);
  caja(3.0, 15.4, 13.8, 14.95, -0.25, 1.8, M, C);
  caja(3.08, 15.27, 12.45, 13.8, -0.08, 1.7, 'liso', MA);
  win('frente', 3.08, 15.27, 12.45, 13.8, -0.1, 10);
  win('der', -0.08, 1.7, 12.45, 13.8, 15.29, 1);
  win('izq', -0.08, 1.7, 12.45, 13.8, 3.06, 2);
  techo(3.1, 15.3, -0.15, 1.75, 14.97, 'liso', TE);

  // ---------- ground floor, front ----------
  caja(3.1, 15.2, 0, 0.5, 0.5, 0.6, M, C2);
  ventana('frente', 4.35, 4.7, 0.5, 3.0, 0.58, { vidrio: VO, marco: MA, grosor: 0.05 });
  ventana('frente', 5.5, 5.95, 0.5, 3.0, 0.58, { vidrio: VO, marco: MA, grosor: 0.05 });
  win('frente', 6.3, 9.0, 0.95, 2.8, 0.58, 4);
  win('frente', 9.9, 13.5, 0.95, 2.8, 0.58, 6);
  // window bars
  for (let i = 1; i < 14; i++) {
    const x = 6.3 + i * 2.7 / 14;
    caja(x - 0.012, x + 0.012, 0.95, 2.8, 0.49, 0.6, 'metal', NEGRO);
  }
  for (let i = 1; i < 18; i++) {
    const x = 9.9 + i * 3.6 / 18;
    caja(x - 0.012, x + 0.012, 0.95, 2.8, 0.49, 0.6, 'metal', NEGRO);
  }
  // building name
  aviso('frente', 13.75, 15.0, 2.52, 2.82, 0.57, 'EDIFICIO', { fondo: BAJO, tinta: 0x2a2420 });
  aviso('frente', 13.75, 15.0, 2.2, 2.5, 0.57, 'GUERDRON', { fondo: BAJO, tinta: 0x2a2420 });
  aviso('frente', 13.95, 14.8, 1.95, 2.15, 0.57, 'CALLE 92', { fondo: BAJO, tinta: 0x2a2420 });

  // ---------- recessed entrance on the right ----------
  caja(15.2, 19.0, 0, 0.45, -0.4, 3.2, M, 0xa89f8c);
  caja(15.2, 18.7, 0, 0.3, -0.75, -0.4, M, 0xb0a894);
  caja(15.2, 18.7, 0, 0.15, -1.1, -0.75, M, 0xb0a894);
  caja(18.7, 19.0, 0.45, 3.0, -0.4, 3.2, M, BAJO);
  pano('frente', 15.2, 18.7, 0.45, 3.0, 3.17, 'liso', 0x3a332d);
  ventana('frente', 16.0, 17.9, 0.45, 2.7, 3.14, { vidrio: VO, marco: NEGRO, nx: 2 });
  for (let i = 0; i <= 20; i++) {
    const x = 15.25 + i * 3.4 / 20;
    caja(x - 0.015, x + 0.015, 0.45, 3.0, 0.7, 0.73, 'metal', NEGRO);
  }
  for (const y of [0.55, 1.5, 2.6]) caja(15.2, 18.7, y, y + 0.05, 0.69, 0.74, 'metal', NEGRO);
  for (const x of [16.4, 17.5]) caja(x - 0.03, x + 0.03, 0.45, 3.0, 0.68, 0.75, 'metal', NEGRO);
  baranda('frente', 15.2, 16.3, 0.45, -0.35, { alto: 0.9, color: NEGRO, cada: 0.15 });
  baranda('frente', 17.6, 18.7, 0.45, -0.35, { alto: 0.9, color: NEGRO, cada: 0.15 });
  // electric fence posts at the band corner
  for (const x of [17.2, 18.0, 18.8]) caja(x - 0.025, x + 0.025, 4.5, 5.7, 2.9, 2.95, 'metal', NEGRO);
  for (const y of [4.85, 5.15, 5.45]) caja(17.2, 18.8, y, y + 0.015, 2.915, 2.935, 'metal', 0x55555a);

  // ---------- left wing ----------
  win('frente', 0.4, 2.7, 1.9, 3.3, 1.48, 3);
  pano('frente', 1.7, 3.05, 0, 0.95, 1.47, 'liso', NEGRO);
  baranda('frente', 0.05, 3.05, 4.4, 1.6, { alto: 1.0, color: NEGRO, cada: 0.18 });
  baranda('izq', 1.6, 16.3, 4.4, 0.1, { alto: 1.0, color: NEGRO, cada: 0.25 });

  // ---------- right side ----------
  win('der', 2.3, 3.6, 12.3, 13.85, 15.22, 1);
  // tall chimney-like pier
  caja(14.2, 15.5, 4.3, 16.0, 4.4, 5.7, M, C);
  const P4 = [[4.75, 6.1], [7.4, 8.75], [10.1, 11.45], [12.5, 13.65]];
  for (const [a, b] of P4) {
    win('der', 8.0, 10.4, a, b, 15.22, 3);
    win('der', 11.5, 12.1, a, b, 15.22, 1);
    win('der', 18.0, 18.7, a, b, 15.12, 1);
    win('der', 20.4, 22.6, a, b, 15.12, 3);
    win('der', 25.6, 27.8, a, b, 15.12, 3);
  }
  win('der', 20.4, 22.6, 1.2, 2.6, 15.12, 3);
  win('der', 25.6, 27.8, 1.2, 2.6, 15.12, 3);
  // stair tower with full-height glazing
  caja(11.8, 15.45, 4.3, 15.5, 13.4, 14.8, M, C);
  caja(11.8, 15.45, 0, 15.5, 14.8, 16.8, M, C);
  techo(11.95, 15.3, 13.55, 16.65, 15.52, 'liso', TE);
  ventana('der', 14.4, 15.7, 4.7, 14.6, 15.47, { vidrio: VO, marco: MA, nx: 2, ny: 16 });

  // ---------- left side ----------
  for (const [a, b] of P4) {
    win('izq', 4.0, 5.3, a, b, 3.08, 2);
    win('izq', 7.6, 9.8, a, b, 3.08, 3);
    win('izq', 12.2, 13.3, a, b, 3.08, 2);
    win('izq', 17.6, 19.8, a, b, 3.08, 3);
    win('izq', 22.4, 23.4, a, b, 3.08, 1);
    win('izq', 26.2, 28.4, a, b, 3.08, 3);
  }
  win('izq', 17.6, 19.8, 1.2, 2.6, 3.08, 3);
  win('izq', 26.2, 28.4, 1.2, 2.6, 3.08, 3);
  caja(3.02, 3.1, 4.4, 11.9, 2.5, 2.58, 'metal', 0x4a4640);

  // ---------- back ----------
  rejilla(3.6, 14.6, 4.4, 15.2, 3, 4, (a0, a1, y0, y1, i, j) => {
    win('fondo', a0 + 0.6, a1 - 0.6, P4[j][0], P4[j][1], 31.08, i === 1 ? 2 : 3);
  });
  win('fondo', 4.3, 6.8, 1.2, 2.6, 31.08, 3);
  win('fondo', 11.5, 14.0, 1.2, 2.6, 31.08, 3);
  pano('fondo', 8.6, 9.6, 0, 2.2, 31.1 - 0.0, 'metal', 0x4b4742);

  // ---------- roof ----------
  techo(3.35, 14.95, 4.45, 14.7, 14.42, 'liso', TE);
  techo(3.35, 14.85, 14.85, 30.85, 14.02, 'liso', TE);
  caja(3.1, 3.3, 14.4, 14.75, 4.4, 14.8, M, C);
  caja(15.0, 15.2, 14.4, 14.75, 5.7, 13.4, M, C);
  caja(3.1, 3.3, 14.0, 14.4, 14.8, 31.1, M, C2);
  caja(14.9, 15.1, 14.0, 14.4, 16.8, 31.1, M, C2);
  caja(3.3, 14.9, 14.0, 14.4, 30.9, 31.1, M, C2);
  // skylight and roof plant
  caja(6.5, 9.0, 14.4, 14.8, 8.0, 10.5, 'liso', 0xb5b0a4);
  techo(6.65, 8.85, 8.15, 10.35, 14.83, 'vidrio', V);
  caja(6.5, 9.5, 14.0, 15.3, 21.0, 24.0, M, C2);
  techo(6.6, 9.4, 21.1, 23.9, 15.32, 'liso', TE);
}
