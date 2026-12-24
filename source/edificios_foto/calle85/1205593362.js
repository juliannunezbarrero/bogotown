export const medidas = { ancho: 14.9, fondo: 34.3, alto: 16.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xac6c4c, B2 = 0xa06244, BD = 0x7d4a35, SOF = 0x6b4a3a;
  const G = 0x6f7f88, GC = 0x9aa7aa, GD = 0x3a464c, M = 0x2b2826, ROOF = 0x8a8078;
  const X0 = 0.08, ZF = 0.2, ZB = 33.1;
  const Y1 = 2.8, H = 2.7, Y5 = 10.9, YT = 13.9;
  const floors = [Y1, Y1 + H, Y1 + 2 * H];
  const op = { vidrio: G, marco: M };

  // ---------- Ground floor, set back under the upper storeys ----------
  caja(X0, 12.9, 0, Y1, 0.8, 6.5, 'ladrillo', BD);
  caja(X0, 13.5, 0, Y1, 6.5, 27.4, 'ladrillo', BD);
  caja(X0, 12.9, 0, Y1, 27.4, ZB, 'ladrillo', BD);

  // ---------- Main body, floors 2 to 4 ----------
  caja(X0, 13.55, Y1, Y5, ZF, 2.7, 'ladrillo', B);
  caja(X0, 13.0, Y1, Y5, 2.7, 6.5, 'ladrillo', B);
  caja(X0, 14.0, Y1, Y5, 6.5, 27.4, 'ladrillo', B);
  caja(X0, 13.2, Y1, Y5, 27.4, ZB, 'ladrillo', B);
  // rear stair projection
  caja(5.8, 9.2, 0, 14.6, ZB - 0.1, 34.0, 'ladrillo', B2);

  // soffits of the overhangs
  const sof = (a, b, c, d) => cuad([a, Y1, c], [b, Y1, c], [b, Y1, d], [a, Y1, d], 'liso', SOF);
  sof(X0, 13.55, ZF, 0.8);
  sof(12.9, 13.55, 0.8, 2.7);
  sof(13.5, 14.0, 6.5, 27.4);
  sof(12.9, 13.2, 27.4, ZB);

  // thin soldier-course lines
  caja(X0, 13.57, 2.8, 2.92, ZF - 0.04, 0.5, 'ladrillo', BD);

  // ---------- Fifth floor core ----------
  caja(X0, 12.3, Y5, 13.55, 1.8, ZB, 'ladrillo', B);
  techo(X0 + 0.2, 12.1, 2.0, ZB - 0.2, 13.58, 'concreto', ROOF);
  // parapets
  caja(X0, X0 + 0.22, 13.55, YT, 1.8, ZB, 'ladrillo', B);
  caja(12.08, 12.3, 13.55, YT, 1.8, ZB, 'ladrillo', B);
  caja(X0 + 0.22, 12.08, 13.55, YT, 1.8, 2.02, 'ladrillo', B);
  caja(X0 + 0.22, 12.08, 13.55, YT, ZB - 0.22, ZB, 'ladrillo', B);

  // fifth floor, left block with deep window
  caja(X0, 1.9, Y5, YT, ZF, 1.8, 'ladrillo', B);
  caja(3.95, 4.4, Y5, YT, ZF, 1.8, 'ladrillo', B);
  caja(1.9, 3.95, 12.75, YT, ZF, 1.8, 'ladrillo', B);
  caja(1.9, 3.95, Y5, 11.0, ZF, 1.8, 'ladrillo', B);
  cuad([1.9, 12.75, ZF], [3.95, 12.75, ZF], [3.95, 12.75, 0.75], [1.9, 12.75, 0.75], 'liso', SOF);
  caja(1.9, 3.95, 11.0, 12.75, 0.85, 1.8, 'liso', GD);
  ventana('frente', 1.9, 3.95, 11.0, 12.75, 0.85, { vidrio: G, marco: M, nx: 2 });
  baranda('frente', 1.9, 3.95, 11.0, 0.4, { alto: 0.4, color: M, cada: 0.7 });

  // fifth floor, central greenhouse with sloped glass
  caja(4.4, 7.9, Y5, 11.1, ZF, 1.8, 'ladrillo', B);
  caja(4.4, 7.9, 11.1, 12.55, 0.5, 1.8, 'liso', GD);
  ventana('frente', 4.4, 7.9, 11.1, 12.55, 0.5, { vidrio: GC, marco: M, nx: 4 });
  inclinado(4.4, 7.9, 12.57, 0.46, 13.1, 1.79, 'vidrio', GC);
  for (let i = 0; i <= 4; i++) {
    const x = 4.4 + i * 0.86;
    inclinado(x, x + 0.06, 12.6, 0.45, 13.13, 1.79, 'metal', 0x6b6560);
  }
  caja(4.4, 7.9, 12.52, 12.62, 0.4, 0.52, 'metal', 0x8a857d);

  // fifth floor, folded pier
  caja(7.9, 9.0, Y5, 14.15, ZF, 2.0, 'ladrillo', B2);
  cuad([9.0, Y5, ZF], [9.6, Y5, 0.85], [9.6, 12.85, 0.85], [9.0, 12.85, ZF], 'ladrillo', BD);

  // fifth floor, right block with wrap-around window and overhanging parapet
  caja(9.0, 12.5, 12.85, 14.15, ZF, 2.8, 'ladrillo', B);
  cuad([9.0, 12.85, ZF], [12.5, 12.85, ZF], [12.5, 12.85, 2.8], [9.0, 12.85, 2.8], 'liso', SOF);
  caja(9.0, 12.3, Y5, 11.05, ZF, 1.8, 'ladrillo', B);
  caja(9.0, 12.3, 11.05, 12.85, 0.85, 1.8, 'liso', GD);
  ventana('frente', 9.6, 12.3, 11.05, 12.85, 0.85, { vidrio: G, marco: M, nx: 3 });
  ventana('der', 0.85, 2.7, 11.05, 12.85, 12.3, { vidrio: GC, marco: M, nx: 2 });
  baranda('frente', 9.05, 12.3, 11.05, 0.35, { alto: 0.45, color: M, cada: 0.35 });

  // ---------- Front windows, floors 2 to 4 ----------
  floors.forEach((y, i) => {
    const a = y + 0.5, b = y + 2.1;
    // left corner window
    ventana('frente', X0, 1.85, a, b, ZF, { vidrio: GC, marco: M, nx: 2 });
    ventana('izq', ZF, 1.7, a, b, X0, { vidrio: GC, marco: M });
    // central window
    ventana('frente', 4.2, 5.45, a, b - 0.15, ZF, { vidrio: GD, marco: M, nx: 2 });
    // narrow window by the fold
    ventana('frente', 9.25, 9.65, a + 0.3, b, ZF, op);
    // right corner window
    ventana('frente', 11.75, 13.55, a, b, ZF, { vidrio: GC, marco: M });
    ventana('der', ZF, 2.0, a, b, 13.55, { vidrio: GC, marco: M, nx: 2 });
    // slim window beyond the chimney pier
    ventana('der', 5.1, 5.9, a, b, 13.0, op);
  });

  // ground floor front: dark opening, windows, street plates
  caja(3.5, 5.5, 0, 2.45, 0.74, 0.82, 'metal', 0x2e2a28);
  ventana('frente', 3.6, 5.4, 0.1, 2.35, 0.74, { vidrio: GD, marco: M, nx: 2, saliente: 0.04 });
  ventana('frente', 9.4, 10.9, 0.8, 2.4, 0.8, { vidrio: G, marco: M, nx: 2, ny: 3 });
  ventana('frente', 7.0, 8.0, 1.2, 2.4, 0.8, op);
  pano('frente', 11.7, 12.25, 3.05, 3.27, ZF - 0.05, 'liso', 0x1f5a45);
  pano('frente', 12.32, 12.62, 3.05, 3.27, ZF - 0.05, 'liso', 0x1f5a45);

  // ---------- Chimneys ----------
  const chimenea = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', B2);
    caja(x0 - 0.1, x1 + 0.1, y1 - 0.75, y1 - 0.62, z0 - 0.1, z1 + 0.1, 'ladrillo', B);
    caja(x0 - 0.12, x1 + 0.12, y1, y1 + 0.15, z0 - 0.12, z1 + 0.12, 'ladrillo', BD);
    const xm = (x0 + x1) / 2, zm = (z0 + z1) / 2;
    pano('der', zm - 0.2, zm + 0.2, y1 - 0.5, y1 - 0.12, x1 + 0.015, 'liso', 0x1e1815);
    pano('izq', zm - 0.2, zm + 0.2, y1 - 0.5, y1 - 0.12, x0 - 0.015, 'liso', 0x1e1815);
    pano('frente', xm - 0.2, xm + 0.2, y1 - 0.5, y1 - 0.12, z0 - 0.015, 'liso', 0x1e1815);
    pano('fondo', xm - 0.2, xm + 0.2, y1 - 0.5, y1 - 0.12, z1 + 0.015, 'liso', 0x1e1815);
  };

  // front chimney pier with vertical ribs
  caja(12.0, 13.4, 0, 14.5, 2.8, 4.7, 'ladrillo', B2);
  for (let i = 0; i < 4; i++) {
    const z = 2.88 + i * 0.48;
    caja(13.35, 13.54, Y1, 14.2, z, z + 0.24, 'ladrillo', B);
  }
  chimenea(12.3, 13.1, 3.3, 4.1, 14.5, 15.8);
  // planter on the pier
  caja(12.35, 13.35, 14.5, 14.75, 2.85, 3.2, 'liso', 0x4f6b35);

  // ---------- Right side: two repeated modules ----------
  for (let m = 0; m < 2; m++) {
    const z = 6.5 + m * 10.45;
    // projecting bay
    caja(13.9, 14.7, Y1, Y5, z + 4.3, z + 7.5, 'ladrillo', B);
    sof(13.9, 14.7, z + 4.3, z + 7.5);
    // chimney pier
    caja(12.2, 14.45, 0, 14.3, z + 8.0, z + 9.7, 'ladrillo', B2);
    for (let i = 0; i < 3; i++) {
      const r = z + 8.12 + i * 0.58;
      caja(14.4, 14.6, Y1, 14.0, r, r + 0.3, 'ladrillo', B);
    }
    chimenea(13.1, 13.9, z + 8.45, z + 9.25, 14.3, 15.6);

    floors.forEach((y) => {
      const a = y + 0.5, b = y + 2.1;
      ventana('der', z + 0.8, z + 1.8, a, b, 14.0, op);
      ventana('der', z + 2.1, z + 3.1, a, b, 14.0, op);
      ventana('der', z + 4.3, z + 7.0, a - 0.1, b, 14.7, { vidrio: GC, marco: M, nx: 3 });
      ventana('frente', 14.02, 14.7, a - 0.1, b, z + 4.3, { vidrio: GC, marco: M });
      baranda('der', z + 4.4, z + 6.9, a - 0.1, 14.78, { alto: 0.4, color: M, cada: 0.5 });
    });

    // fifth floor terrace
    caja(13.8, 14.0, Y5, 11.2, z, z + 4.3, 'ladrillo', B);
    baranda('der', z + 0.05, z + 4.25, 11.2, 13.9, { alto: 0.75, color: M, cada: 0.2 });
    ventana('der', z + 0.6, z + 3.6, 11.05, 13.1, 12.3, { vidrio: G, marco: M, nx: 3 });
    // fifth floor greenhouse with sloped glass
    const g0 = z + 4.3, g1 = z + 8.0;
    caja(12.3, 13.9, Y5, 11.25, g0, g1, 'ladrillo', B);
    caja(12.3, 13.8, 11.25, 12.4, g0, g1, 'liso', GD);
    ventana('der', g0, g1, 11.25, 12.4, 13.8, { vidrio: GC, marco: M, nx: 4 });
    ventana('frente', 12.35, 13.8, 11.25, 12.4, g0, { vidrio: G, marco: M, nx: 2 });
    cuad([13.84, 12.42, g0], [13.84, 12.42, g1], [12.29, 13.3, g1], [12.29, 13.3, g0], 'vidrio', GC);
    cuad([13.84, 12.4, g0], [12.29, 12.4, g0], [12.29, 13.3, g0], [13.84, 12.42, g0], 'vidrio', G);

    // ground floor openings
    ventana('der', z + 1.0, z + 3.0, 0.9, 2.4, 13.5, { vidrio: GD, marco: M, nx: 2 });
    if (m === 0) {
      caja(13.45, 14.6, 2.45, 2.65, z + 4.4, z + 7.4, 'concreto', 0x7c756c);
      ventana('der', z + 4.8, z + 7.0, 0.05, 2.4, 13.5, { vidrio: GD, marco: M, nx: 3 });
    } else {
      ventana('der', z + 4.8, z + 7.0, 0.9, 2.4, 13.5, { vidrio: GD, marco: M, nx: 2 });
    }
  }
  // rear part of the right side
  for (let k = 0; k < 3; k++) {
    ventana('der', 29.2, 31.4, floors[k] + 0.5, floors[k] + 2.1, 13.2, { vidrio: G, marco: M, nx: 2 });
  }
  ventana('der', 29.2, 31.4, 11.4, 13.0, 12.3, { vidrio: G, marco: M, nx: 2 });

  // ---------- Left side ----------
  const izqW = [[4.2, 5.4], [8.0, 10.0], [12.2, 13.4], [16.6, 18.6], [20.8, 22.0], [25.0, 27.0], [29.4, 30.6]];
  for (let k = 0; k < 4; k++) {
    const y = Y1 + k * H;
    izqW.forEach(([a, b]) => {
      ventana('izq', a, b, y + 0.55, y + 2.05, X0, { vidrio: G, marco: M, nx: 2 });
    });
  }
  // garage door and service openings on the driveway side
  pano('izq', 7.5, 11.5, 0, 2.4, X0 - 0.03, 'metal', 0x4a443f);
  for (let i = 1; i < 6; i++) pano('izq', 7.5, 11.5, i * 0.4, i * 0.4 + 0.04, X0 - 0.045, 'metal', 0x2f2b28);
  ventana('izq', 16.6, 18.6, 1.0, 2.3, X0, { vidrio: GD, marco: M, nx: 2 });
  ventana('izq', 25.0, 27.0, 1.0, 2.3, X0, { vidrio: GD, marco: M, nx: 2 });

  // ---------- Back ----------
  for (let k = 0; k < 4; k++) {
    const y = Y1 + k * H;
    ventana('fondo', 1.2, 4.4, y + 0.5, y + 2.1, ZB, { vidrio: G, marco: M, nx: 3 });
    ventana('fondo', 9.9, 11.9, y + 0.5, y + 2.1, ZB, { vidrio: G, marco: M, nx: 2 });
    ventana('fondo', 7.0, 8.0, y + 0.7, y + 2.0, 34.0, op);
  }
  pano('fondo', 7.0, 8.0, 0, 2.2, 34.03, 'metal', 0x3a3532);
  ventana('fondo', 1.2, 4.4, 0.9, 2.3, ZB, { vidrio: GD, marco: M, nx: 3 });

  // ---------- Stepped rooftop volumes ----------
  // front penthouse with a faceted left corner
  caja(6.6, 10.6, 13.5, 16.1, 3.6, 11.0, 'ladrillo', B);
  caja(5.2, 6.6, 13.5, 16.1, 5.0, 11.0, 'ladrillo', B);
  cuad([5.2, 13.5, 5.0], [6.6, 13.5, 3.6], [6.6, 16.1, 3.6], [5.2, 16.1, 5.0], 'ladrillo', B2);
  cuad([5.2, 16.1, 5.0], [6.6, 16.1, 3.6], [6.6, 16.1, 5.0], [6.6, 16.1, 5.0], 'ladrillo', B2);
  cuad([5.6, 14.3, 4.57], [6.2, 14.3, 3.97], [6.2, 15.5, 3.97], [5.6, 15.5, 4.57], 'vidrio', G);
  techo(6.7, 10.5, 3.7, 10.9, 16.12, 'concreto', ROOF);
  ventana('der', 5.6, 8.6, 14.2, 15.5, 10.6, { vidrio: G, marco: M, nx: 3 });
  // lower step to the left
  caja(2.4, 5.2, 13.5, 15.2, 7.5, 15.5, 'ladrillo', B2);
  techo(2.5, 5.1, 7.6, 15.4, 15.22, 'concreto', ROOF);
  ventana('izq', 9.5, 12.0, 14.0, 14.9, 2.4, { vidrio: G, marco: M, nx: 2 });
  // middle link and rear penthouse
  caja(5.2, 9.4, 13.5, 15.3, 11.0, 18.0, 'ladrillo', B2);
  techo(5.3, 9.3, 11.1, 17.9, 15.32, 'concreto', ROOF);
  caja(4.0, 10.6, 13.5, 16.1, 18.0, 26.0, 'ladrillo', B);
  techo(4.1, 10.5, 18.1, 25.9, 16.12, 'concreto', ROOF);
  ventana('der', 19.5, 22.5, 14.2, 15.5, 10.6, { vidrio: G, marco: M, nx: 3 });
  ventana('izq', 20.0, 23.0, 14.2, 15.5, 4.0, { vidrio: G, marco: M, nx: 3 });
  ventana('fondo', 5.5, 9.0, 14.2, 15.5, 26.0, { vidrio: G, marco: M, nx: 3 });
  // elevator overrun
  caja(6.4, 8.8, 16.1, 16.65, 20.0, 23.0, 'ladrillo', B2);
}
