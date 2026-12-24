export const medidas = { ancho: 23.7, fondo: 31.2, alto: 18.32 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xd2c4a0, BRICK = 0x9a5a42, SILL = 0x62302a, DARK = 0x2a2523;
  const FRAME = 0x3a302a, GLASS = 0x7f8d92, ROOF = 0x8b8780, METAL = 0x3b3c3e;
  const W0 = k => 1.15 + 2.75 * k;   // window sill height per storey
  const W1 = k => 2.55 + 2.75 * k;   // window head height per storey

  // box attached to a wall plane, projecting d outwards
  const out = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.05, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.05, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p + 0.05, y0, y1, a0, a1, mat, col);
    else caja(p - 0.05, p + d, y0, y1, a0, a1, mat, col);
  };
  const sill = (cara, a0, a1, y, p) => out(cara, a0, a1, y - 0.1, y, p, 0.08, 'liso', SILL);
  // window with one narrow sash: side -1 = at a0, 1 = at a1, 0 = none
  const win = (cara, a0, a1, y0, y1, p, side, nx) => {
    const o = { vidrio: GLASS, marco: FRAME, grosor: 0.06, nx: nx || 1, ny: 1 };
    const n = { vidrio: GLASS, marco: FRAME, grosor: 0.05 };
    const w = (a1 - a0) * 0.16;
    if (side < 0) {
      ventana(cara, a0, a0 + w, y0, y1, p, n);
      ventana(cara, a0 + w, a1, y0, y1, p, o);
    } else if (side > 0) {
      ventana(cara, a0, a1 - w, y0, y1, p, o);
      ventana(cara, a1 - w, a1, y0, y1, p, n);
    } else ventana(cara, a0, a1, y0, y1, p, o);
  };
  const column = (cara, a0, a1, p, k0, k1, side, nx) => {
    for (let k = k0; k <= k1; k++) {
      sill(cara, a0, a1, W0(k), p);
      win(cara, a0 + 0.05, a1 - 0.05, W0(k), W1(k), p, side, nx);
    }
  };
  const hole = (cara, a, y, p) => {
    out(cara, a - 0.21, a + 0.21, y - 0.21, y + 0.21, p, 0.02, 'liso', 0x7a4232);
    out(cara, a - 0.14, a + 0.14, y - 0.14, y + 0.14, p, 0.03, 'liso', DARK);
  };

  // ---------- MASSING ----------
  caja(0.9, 22.9, 0, 17, 6.2, 30.8, 'liso', BEIGE);          // main body
  caja(0.9, 7.4, 0, 14, 0.35, 6.2, 'liso', BEIGE);           // left front wing
  caja(5.9, 7.4, 14, 17, 1.9, 6.2, 'liso', BEIGE);           // top storey beside terrace
  caja(7.4, 15, 0, 17, 1.6, 6.2, 'liso', BEIGE);             // middle bay
  caja(15, 18.6, 0, 17, 1.3, 6.2, 'liso', BEIGE);            // corner-window bay
  caja(18.6, 21.3, 0, 15, 2.5, 6.2, 'ladrillo', BRICK);      // recessed brick wall
  caja(21.3, 23.5, 0, 13.65, 2.3, 4.9, 'liso', BEIGE);       // right corner bay
  caja(21.3, 23.5, 13.65, 15, 2.3, 5.2, 'ladrillo', BRICK);  // its brick parapet

  // ---------- FRONT: LEFT WING ----------
  caja(0.1, 1, 0, 15, 0.1, 2.2, 'ladrillo', BRICK);
  caja(6.5, 7.4, 0, 15, 0.1, 1.9, 'ladrillo', BRICK);
  caja(1, 6.5, 13.6, 15, 0.1, 0.5, 'ladrillo', BRICK);
  caja(1, 6.5, 0, 3.78, 0.1, 0.5, 'ladrillo', BRICK);
  for (let k = 0; k < 5; k++) {
    const p = k === 0 ? 0.1 : 0.35;
    sill('frente', 1, 6.5, W0(k), p);
    win('frente', 1.05, 3.65, W0(k), W1(k), p, -1);
    win('frente', 3.85, 6.45, W0(k), W1(k), p, 1);
  }
  for (let i = 0; i < 5; i++) hole('frente', 1.5 + i * 1.2, 14.4, 0.1);
  caja(0.05, 7.4, 15, 15.07, 0.05, 0.55, 'liso', SILL);

  // Terrace and sloped glazed pergola
  techo(1, 5.9, 0.5, 6.2, 14.03, 'concreto', ROOF);
  caja(0.85, 1.1, 14, 15, 2.2, 6.2, 'ladrillo', BRICK);
  const y0p = 15.35, y1p = 16.65;
  inclinado(0.95, 5.9, y0p, 0.35, y1p, 6.2, 'vidrio', 0x5d686d);
  for (let i = 0; i <= 5; i++) {
    const x = 0.95 + i * 0.97;
    inclinado(x, x + 0.08, y0p + 0.03, 0.35, y1p + 0.03, 6.2, 'metal', METAL);
    caja(x, x + 0.07, 15, y0p + 0.02, 0.33, 0.42, 'metal', METAL);
  }
  for (let j = 0; j < 4; j++) {
    const z = 0.35 + j * 1.5;
    const y = y0p + (y1p - y0p) * (z - 0.35) / 5.85;
    caja(0.95, 5.92, y - 0.05, y + 0.04, z, z + 0.07, 'metal', METAL);
    caja(0.95, 1.02, 14.9, y, z, z + 0.07, 'metal', METAL);
  }
  cuad([0.97, 15, 0.4], [0.97, 15, 6.2], [0.97, y1p, 6.2], [0.97, y0p, 0.4], 'vidrio', 0x5d686d);

  // ---------- FRONT: MIDDLE BAY, CHIMNEY, CORNER BAY ----------
  column('frente', 7.4, 11.4, 1.6, 0, 5, 1, 2);
  caja(11.4, 15, 0, 18.2, 1.12, 3.2, 'ladrillo', BRICK);
  caja(11.35, 15.05, 18.2, 18.32, 1.07, 3.25, 'liso', SILL);
  for (let i = 0; i < 3; i++)
    out('frente', 12.05 + i * 0.95, 12.55 + i * 0.95, 17.4, 17.8, 1.12, 0.02, 'liso', DARK);

  column('frente', 15, 18.6, 1.3, 0, 5, -1, 2);
  column('der', 1.3, 2.5, 18.6, 0, 5, 0, 1);

  // ---------- FRONT: RECESSED BRICK AND RIGHT BAY ----------
  for (let k = 0; k < 5; k++) {
    const y = W0(k) + 0.75;
    ventana('frente', 18.95, 20.1, y, y + 0.55, 2.5, { vidrio: 0x4d5558, marco: FRAME, grosor: 0.05, nx: 2 });
    out('frente', 18.9, 20.15, y - 0.13, y, 2.5, 0.12, 'ladrillo', 0x874b39);
  }
  column('frente', 21.3, 23.5, 2.3, 0, 4, -1, 1);
  column('der', 2.3, 4.9, 23.5, 0, 4, 1, 1);
  hole('frente', 19.3, 14.4, 2.5);
  hole('frente', 20.6, 14.4, 2.5);
  hole('frente', 21.8, 14.4, 2.3);
  hole('frente', 22.9, 14.4, 2.3);
  hole('der', 3.6, 14.4, 23.5);

  // Glazed penthouse on the right corner
  caja(18.6, 23.3, 15, 16.6, 2.7, 5.2, 'vidrio', 0x56636a);
  caja(18.6, 23.38, 16.6, 16.7, 2.62, 5.2, 'metal', METAL);
  caja(18.6, 23.36, 15, 15.08, 2.64, 5.2, 'metal', METAL);
  for (let i = 0; i <= 5; i++) {
    const x = 18.62 + i * 0.925;
    caja(x, x + 0.08, 15, 16.6, 2.65, 2.75, 'metal', METAL);
  }
  for (let i = 0; i < 3; i++)
    caja(23.25, 23.35, 15, 16.6, 2.66 + i * 1.2, 2.74 + i * 1.2, 'metal', METAL);

  // ---------- RIGHT SIDE (entrance street) ----------
  caja(18.6, 23.2, 0, 14, 4.9, 7.5, 'ladrillo', BRICK);
  caja(18.6, 23.3, 14, 17, 5.2, 11.3, 'liso', BEIGE);
  sill('der', 5.7, 10.7, W0(5), 23.3);
  win('der', 5.75, 10.65, W0(5), W1(5), 23.3, -1, 3);
  hole('der', 6.2, 13.5, 23.2);
  column('der', 7.5, 9.9, 22.9, 0, 4, -1, 1);
  caja(22.5, 23.2, 0, 14, 9.9, 11.3, 'ladrillo', BRICK);

  // Projecting "Andaluz" block, from the second storey up
  caja(20, 23.4, 3.1, 17.4, 11.3, 17.8, 'liso', BEIGE);
  caja(20, 23.55, 3.05, 3.8, 11.25, 17.85, 'ladrillo', BRICK);
  caja(20, 23.55, 16.45, 17.45, 11.25, 17.85, 'ladrillo', BRICK);
  caja(20, 23.55, 3.8, 16.45, 11.25, 11.8, 'ladrillo', BRICK);
  caja(20, 23.55, 3.8, 16.45, 17.35, 17.85, 'ladrillo', BRICK);
  for (let k = 1; k <= 5; k++) {
    sill('der', 11.8, 14.3, W0(k), 23.4);
    win('der', 11.85, 14.25, W0(k), W1(k), 23.4, -1, 1);
    sill('der', 15.6, 17.35, W0(k), 23.4);
    win('der', 15.65, 17.3, W0(k), W1(k), 23.4, 0, 2);
    if (k < 5) {
      sill('der', 14.45, 15.45, W0(k) + 0.5, 23.4);
      ventana('der', 14.45, 15.45, W0(k) + 0.5, W1(k) - 0.3, 23.4, { vidrio: 0x5a6163, marco: FRAME, grosor: 0.05 });
    }
  }
  aviso('der', 13.9, 15.2, 3.5, 3.7, 23.58, 'EDIFICIO', { fondo: BRICK, tinta: 0x1d1715 });
  aviso('der', 13.4, 15.7, 3.12, 3.46, 23.58, 'ANDALUZ', { fondo: BRICK, tinta: 0x1d1715 });
  column('der', 11.7, 14.2, 22.9, 0, 0, -1, 1);
  column('der', 15.2, 17.4, 22.9, 0, 0, 0, 2);

  column('der', 17.85, 19.7, 22.9, 0, 5, 0, 2);

  // Entrance tower and portal
  caja(20, 23.3, 3.2, 17.7, 19.7, 23, 'ladrillo', BRICK);
  caja(22.8, 23.5, 0, 3.2, 19.7, 20.15, 'ladrillo', BRICK);
  caja(22.8, 23.5, 0, 3.2, 22.55, 23, 'ladrillo', BRICK);
  caja(22.8, 23.56, 3.05, 4.1, 19.6, 23.1, 'ladrillo', BRICK);
  aviso('der', 20.5, 22.2, 3.35, 3.8, 23.58, '76-80', { fondo: BRICK, tinta: 0x1d1715 });
  caja(22.85, 23.6, 0, 0.17, 20.15, 22.55, 'concreto', 0xa39c90);
  caja(22.85, 23.4, 0.17, 0.34, 20.15, 22.55, 'concreto', 0xa39c90);
  caja(22.85, 23.2, 0.34, 0.5, 20.15, 22.55, 'concreto', 0xa39c90);
  ventana('der', 20.2, 22.5, 0.5, 2.95, 22.9, { vidrio: 0x3f474a, marco: DARK, grosor: 0.09, nx: 3 });
  for (let k = 1; k <= 5; k++) {
    const y = k === 1 ? 4.2 : W0(k);
    sill('der', 21.3, 22.8, y, 23.3);
    win('der', 21.35, 22.75, y, W1(k), 23.3, 0, 2);
  }

  // Rear stretch of the right side
  column('der', 23.3, 26.5, 22.9, 0, 5, -1, 2);
  caja(22.5, 23.3, 0, 17.6, 26.8, 28.1, 'ladrillo', BRICK);
  column('der', 28.2, 30.6, 22.9, 0, 5, 1, 1);

  // Brick plinths under ground-floor windows
  out('der', 7.5, 9.9, 0, 1.05, 22.9, 0.06, 'ladrillo', BRICK);
  out('der', 11.3, 19.7, 0, 1.05, 22.9, 0.06, 'ladrillo', BRICK);
  out('der', 23, 26.8, 0, 1.05, 22.9, 0.06, 'ladrillo', BRICK);
  out('der', 28.1, 30.8, 0, 1.05, 22.9, 0.06, 'ladrillo', BRICK);
  out('der', 2.35, 4.9, 0, 1.05, 23.5, 0.06, 'ladrillo', BRICK);

  // ---------- LEFT SIDE ----------
  const piers = [[6.2, 8.2, 17.8], [13.2, 15.2, 17.8], [20.2, 22.2, 17.8], [28.8, 30.8, 17.4]];
  for (const [a, b, h] of piers) caja(0.3, 1.2, 0, h, a, b, 'ladrillo', BRICK);
  column('izq', 3, 5.4, 0.9, 0, 4, -1, 1);
  column('izq', 9.2, 12.2, 0.9, 0, 5, -1, 2);
  column('izq', 16.4, 19, 0.9, 0, 5, 1, 1);
  column('izq', 23.8, 27.2, 0.9, 0, 5, -1, 2);

  // ---------- BACK ----------
  const backPiers = [[0.9, 2], [6.6, 8], [11.2, 13.4], [16.6, 18], [21.8, 22.9]];
  for (const [a, b] of backPiers) out('fondo', a, b, 0, 17.4, 30.8, 0.15, 'ladrillo', BRICK);
  column('fondo', 2.6, 6, 30.8, 0, 5, -1, 2);
  column('fondo', 8.3, 10.9, 30.8, 0, 5, 1, 1);
  column('fondo', 13.7, 16.3, 30.8, 0, 5, -1, 1);
  column('fondo', 18.4, 21.4, 30.8, 0, 5, 1, 2);

  // ---------- ROOF ----------
  techo(1.1, 22.7, 6.2, 30.6, 17.03, 'concreto', ROOF);
  techo(7.4, 18.5, 1.8, 6.2, 17.03, 'concreto', ROOF);
  caja(0.9, 1.1, 17, 17.3, 6.2, 30.8, 'liso', BEIGE);
  caja(22.7, 22.9, 17, 17.3, 11.3, 30.8, 'liso', BEIGE);
  caja(1.1, 22.7, 17, 17.3, 30.6, 30.8, 'liso', BEIGE);
  caja(8.5, 12.5, 17, 18.2, 14, 19, 'ladrillo', BRICK);
  caja(8.4, 12.6, 18.2, 18.3, 13.9, 19.1, 'concreto', ROOF);
  caja(15, 17, 17, 17.7, 21, 24, 'metal', 0x858a8c);
}
