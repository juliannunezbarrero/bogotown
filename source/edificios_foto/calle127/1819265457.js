export const medidas = { ancho: 18, fondo: 23.4, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, BLANCO2 = 0xd3d3cf, SUCIO = 0xa9a79f;
  const TEJA = 0xa5644a, TEJA2 = 0x8a4c38, TEJA3 = 0xb97a5c;
  const MADERA = 0x3b2c26, MADERA2 = 0x2a1f1b, NEGRO = 0x1d1e20;
  const VID = 0x39434a, AMARILLO = 0xd9c21f;
  const ZF = 2.65;

  // Clay tile roof: base slope, raised ribs and closed gables
  function tejado(x0, x1, y0, z0, y1, z1) {
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', TEJA2);
    const n = Math.max(1, Math.round((x1 - x0) / 0.26)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + 0.02, b = a + w * 0.72, m = (a + b) / 2, h = 0.09;
      const c = i % 3 === 0 ? TEJA3 : TEJA;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', c);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', c);
    }
    for (const x of [x0, x1]) {
      cuad([x, y0 - 0.12, z0], [x, y0 - 0.12, z1], [x, y1, z1], [x, y0, z0], 'liso', BLANCO2);
    }
  }
  // Tile coping along x
  function albardillaX(x0, x1, y, z0, z1) {
    caja(x0, x1, y, y + 0.06, z0, z1, 'liso', TEJA2);
    const n = Math.max(1, Math.round((x1 - x0) / 0.28)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++)
      caja(x0 + i * w + 0.03, x0 + (i + 1) * w - 0.04, y + 0.04, y + 0.13, z0, z1, 'liso', i % 3 ? TEJA : TEJA3);
  }
  // Tile coping along z
  function albardillaZ(x0, x1, y, z0, z1) {
    caja(x0, x1, y, y + 0.06, z0, z1, 'liso', TEJA2);
    const n = Math.max(1, Math.round((z1 - z0) / 0.3)), w = (z1 - z0) / n;
    for (let i = 0; i < n; i++)
      caja(x0, x1, y + 0.04, y + 0.12, z0 + i * w + 0.03, z0 + (i + 1) * w - 0.04, 'liso', i % 3 ? TEJA : TEJA3);
  }

  // ---------- Courtyard floors ----------
  caja(0.05, 11.8, 0, 0.05, ZF + 0.1, 13, 'liso', 0x5f7040);
  caja(11.8, 17.86, 0, 0.05, ZF, 11.4, 'concreto', 0x85796f);
  for (let i = 1; i < 6; i++) caja(11.9, 17.7, 0.04, 0.065, ZF + i * 1.4, ZF + i * 1.4 + 0.1, 'liso', 0x6b6b4c);

  // ---------- Street wall ----------
  const H = 2.85, ZB = ZF + 0.3;
  caja(0.02, 7.0, 0, H, ZF, ZB, 'concreto', BLANCO);
  caja(7.0, 9.1, 2.5, H, ZF, ZB, 'concreto', BLANCO);
  caja(9.1, 9.8, 0, H, ZF, ZB, 'concreto', BLANCO);
  caja(11.4, 11.95, 0, H, ZF, ZB, 'concreto', BLANCO);
  caja(9.8, 11.4, 0, 0.85, ZF, ZB, 'concreto', BLANCO);
  caja(9.8, 11.4, 1.75, H, ZF, ZB, 'concreto', BLANCO);
  caja(9.8, 11.4, 0.85, 1.75, ZF + 0.08, ZB, 'liso', 0xd8d8d5);
  caja(6.45, 9.55, 2.5, 2.7, ZF - 0.05, ZF + 0.05, 'liso', BLANCO);
  // Wooden street door
  caja(7.0, 9.1, 0, 2.5, ZF + 0.16, ZF + 0.26, 'liso', MADERA);
  for (let i = 0; i <= 9; i++) {
    const x = 7.03 + i * 0.222;
    caja(x, x + 0.025, 0.03, 2.48, ZF + 0.14, ZF + 0.17, 'liso', MADERA2);
  }
  caja(8.03, 8.07, 0, 2.5, ZF + 0.13, ZF + 0.17, 'liso', 0x17110f);
  for (let i = 0; i < 4; i++) {
    caja(8.1 + i * 0.1, 8.13 + i * 0.1, 1.6, 2.02, ZF + 0.1, ZF + 0.17, 'metal', NEGRO);
    caja(8.05, 8.48, 1.65 + i * 0.1, 1.68 + i * 0.1, ZF + 0.1, ZF + 0.17, 'metal', NEGRO);
  }
  caja(7.93, 8.15, 2.55, 2.78, ZF - 0.08, ZF, 'liso', AMARILLO);
  caja(6.0, 6.42, 1.72, 1.9, ZF - 0.03, ZF, 'liso', 0x4b3a33);
  albardillaX(0.02, 11.97, H, ZF - 0.12, ZB + 0.08);

  // Climbing hedge on top of the wall
  for (let i = 0; i < 30; i++) {
    const x = 4.5 + i * 0.25;
    const s = Math.sin(i * 2.3), t = Math.cos(i * 1.7);
    const c = [0x4d6630, 0x5d7638, 0x3f5628, 0x6c8344][i % 4];
    caja(x - 0.04, Math.min(12.1, x + 0.34), H - 0.05 + 0.08 * t, H + 0.5 + 0.13 * s, ZF - 0.12 + 0.05 * t, ZB + 0.45 + 0.15 * s, 'liso', c);
    caja(x + 0.04, x + 0.24, H + 0.3, H + 0.68 + 0.1 * t, ZF + 0.08, ZB + 0.2, 'liso', [0x71894a, 0x506a34, 0x5d7638][i % 3]);
  }

  // ---------- Side walls ----------
  caja(0.02, 0.22, 0, 2.75, ZB, 13, 'concreto', BLANCO2);
  albardillaZ(0.02, 0.32, 2.75, ZB + 0.1, 11.5);
  caja(11.72, 11.95, 0, 2.85, ZB, 11.3, 'concreto', SUCIO);
  for (let i = 0; i < 12; i++)
    pano('der', 3.3 + i * 0.64, 3.5 + i * 0.64, 0.5 + 0.3 * Math.abs(Math.sin(i * 1.9)), 2.8, 11.965, 'liso', i % 2 ? 0x827f77 : 0xc4c2ba);
  albardillaZ(11.66, 12.02, 2.85, ZB + 0.1, 10.5);
  caja(17.68, 17.87, 0, 2.85, ZF, 11.3, 'concreto', BLANCO);
  albardillaZ(17.6, 17.88, 2.85, ZF + 0.02, 10.5);

  // ---------- Iron gate ----------
  const G0 = 12.0, G1 = 17.66, GC = (G0 + G1) / 2, Q = (G1 - G0) / 4;
  const zg = ZF + 0.08;
  const riel = (x) => {
    const d = Math.min(1, Math.abs(x - GC) / Q);
    const e = Math.abs(x - GC) > Q ? Math.min(1, (G1 - GC - Math.abs(x - GC)) / Q) : d;
    return 1.75 + 0.65 * e * e;
  };
  caja(G0, G1, 0.1, 0.15, zg - 0.02, zg + 0.03, 'metal', NEGRO);
  caja(G0, G1, 0.5, 0.54, zg - 0.02, zg + 0.03, 'metal', NEGRO);
  caja(G0, G1, 1.7, 1.74, zg - 0.02, zg + 0.03, 'metal', NEGRO);
  const NB = 44;
  for (let i = 0; i <= NB; i++) {
    const x = G0 + (G1 - G0 - 0.025) * i / NB;
    const top = Math.max(riel(x) + 0.14, 2.2 + (i % 2) * 0.12);
    caja(x, x + 0.022, 0.05, top, zg - 0.01, zg + 0.012, 'metal', NEGRO);
    if (i % 2) caja(x - 0.018, x + 0.04, top - 0.1, top - 0.05, zg - 0.015, zg + 0.02, 'metal', NEGRO);
    if (i < NB) {
      const xb = G0 + (G1 - G0 - 0.025) * (i + 1) / NB, r = riel(x), s = riel(xb);
      cuad([x, r, zg - 0.02], [xb, s, zg - 0.02], [xb, s + 0.06, zg - 0.02], [x, r + 0.06, zg - 0.02], 'metal', NEGRO);
      // small scrolls along the bottom
      cuad([x, 0.15, zg - 0.015], [x + 0.025, 0.15, zg - 0.015], [xb, 0.5, zg - 0.015], [xb - 0.025, 0.5, zg - 0.015], 'metal', NEGRO);
    }
  }
  for (const x of [G0, GC - 0.13, GC + 0.04, G1 - 0.09])
    caja(x, x + 0.09, 0, 2.0, zg - 0.05, zg + 0.05, 'metal', NEGRO);
  for (const x of [GC - Q, GC + Q])
    caja(x - 0.025, x + 0.025, 0.05, 2.65, zg - 0.025, zg + 0.025, 'metal', NEGRO);
  caja(GC - 0.14, GC + 0.14, 0.95, 1.15, zg - 0.06, zg + 0.04, 'metal', 0x2a2b2d);

  // ---------- Garage with arched opening ----------
  const ZG = 11.0, A0 = 12.2, A1 = 17.55, YG = 3.75;
  caja(11.75, 17.87, 0, YG, ZG + 0.45, 15.3, 'concreto', BLANCO);
  caja(11.75, A0, 0, YG, ZG, ZG + 0.45, 'concreto', BLANCO);
  caja(A1, 17.87, 0, YG, ZG, ZG + 0.45, 'concreto', BLANCO);
  const arco = (x) => {
    const u = (x - (A0 + A1) / 2) / ((A1 - A0) / 2);
    return 1.85 + 1.0 * Math.sqrt(Math.max(0, 1 - u * u));
  };
  const NA = 24;
  for (let i = 0; i < NA; i++) {
    const a = A0 + (A1 - A0) * i / NA, b = A0 + (A1 - A0) * (i + 1) / NA;
    const ya = arco(a), yb = arco(b);
    cuad([a, ya, ZG], [b, yb, ZG], [b, YG, ZG], [a, YG, ZG], 'concreto', BLANCO);
    cuad([a, ya, ZG], [b, yb, ZG], [b, yb, ZG + 0.45], [a, ya, ZG + 0.45], 'liso', BLANCO2);
    cuad([a, ya, ZG - 0.02], [b, yb, ZG - 0.02], [b, yb + 0.1, ZG - 0.02], [a, ya + 0.1, ZG - 0.02], 'liso', 0xf0f0ee);
  }
  pano('frente', A0, A1, 0.05, 2.86, ZG + 0.43, 'liso', MADERA);
  for (let i = 1; i < 24; i++) {
    const x = A0 + (A1 - A0) * i / 24;
    caja(x - 0.012, x + 0.012, 0.05, arco(x), ZG + 0.4, ZG + 0.45, 'liso', i % 6 === 0 ? 0x120d0b : MADERA2);
  }
  for (const x of [13.0, 14.85, 16.3])
    caja(x - 0.12, x + 0.12, arco(x) - 0.18, arco(x) + 0.05, ZG - 0.06, ZG + 0.01, 'liso', AMARILLO);
  caja(14.75, 14.98, 3.2, 3.36, ZG - 0.12, ZG, 'metal', NEGRO);
  caja(15.1, 15.35, 3.0, 3.1, ZG - 0.03, ZG, 'liso', 0x333333);
  // Wrought-iron lettering, illegible in the photos: abstract strokes
  for (let i = 0; i < 9; i++) {
    const x = 12.25 + i * 0.15, y = 2.98 + i * 0.035, h = i % 4 === 0 ? 0.27 : 0.13;
    cuad([x, y, ZG - 0.025], [x + 0.035, y, ZG - 0.025], [x + 0.11, y + h, ZG - 0.025], [x + 0.075, y + h, ZG - 0.025], 'liso', 0x3a3d42);
    cuad([x + 0.02, y, ZG - 0.025], [x + 0.14, y + 0.03, ZG - 0.025], [x + 0.14, y + 0.06, ZG - 0.025], [x + 0.02, y + 0.03, ZG - 0.025], 'liso', 0x3a3d42);
  }
  // Eave board and roof
  caja(11.6, 17.87, YG - 0.02, YG + 0.13, ZG - 0.4, ZG + 0.5, 'liso', 0x55554f);
  tejado(11.6, 17.87, YG + 0.13, ZG - 0.45, 4.85, 15.3);
  caja(11.75, 17.87, YG, 4.84, 15.12, 15.3, 'concreto', BLANCO2);
  // Plant pots beside the garage door
  caja(12.05, 12.3, 0.04, 0.36, ZG - 0.32, ZG - 0.02, 'liso', 0x9c5237);
  caja(17.35, 17.6, 0.04, 0.36, ZG - 0.32, ZG - 0.02, 'liso', 0x9c5237);

  // ---------- Main house, ground storey ----------
  const ZC = 12.0;
  caja(0.05, 11.8, 0, 3.4, ZC, 20.4, 'concreto', BLANCO);
  caja(0.05, 3.8, 0, 3.4, 20.4, 21.7, 'concreto', BLANCO);
  caja(3.85, 9.8, 0, 3.4, 20.4, 23.3, 'concreto', BLANCO);
  caja(11.8, 13.4, 0, 3.4, 15.3, 20.4, 'concreto', BLANCO);
  caja(0.05, 11.6, 3.33, 3.47, ZC - 0.35, ZC + 0.1, 'liso', 0x4c4239);
  tejado(0.05, 11.6, 3.47, ZC - 0.4, 4.6, 14.6);
  tejado(0.05, 4.0, 3.47, 21.75, 4.6, 14.6);
  caja(0.05, 4.0, 4.55, 4.74, 14.48, 14.72, 'liso', TEJA3);
  // Garden windows and door
  ventana('frente', 0.8, 3.2, 0.7, 2.5, ZC, {vidrio: VID, marco: MADERA, nx: 4, ny: 2});
  ventana('frente', 4.0, 6.6, 0.15, 2.5, ZC, {vidrio: VID, marco: MADERA, nx: 4, ny: 2});
  caja(7.1, 8.1, 0.05, 2.4, ZC - 0.06, ZC, 'liso', MADERA);
  ventana('frente', 8.6, 11.2, 0.7, 2.5, ZC, {vidrio: VID, marco: MADERA, nx: 4, ny: 2});

  // ---------- Upper storey ----------
  // Left block with the wide strip window
  caja(4.0, 9.3, 3.3, 5.9, 14.5, 20.4, 'concreto', BLANCO);
  ventana('frente', 4.2, 9.0, 4.8, 5.62, 14.5, {vidrio: VID, marco: MADERA, nx: 8, ny: 1});
  for (let i = 1; i < 24; i++)
    caja(4.2 + i * 0.2, 4.215 + i * 0.2, 4.8, 5.62, 14.42, 14.5, 'metal', 0x4a3b34);
  albardillaX(3.9, 9.4, 5.9, 14.3, 14.75);
  // Right block, set back
  caja(9.3, 13.4, 3.3, 5.7, 15.35, 20.4, 'concreto', BLANCO);
  ventana('frente', 10.7, 12.1, 4.93, 5.5, 15.35, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  for (let i = 1; i < 8; i++)
    caja(10.7 + i * 0.175, 10.715 + i * 0.175, 4.93, 5.5, 15.27, 15.35, 'metal', NEGRO);
  caja(12.3, 12.42, 4.7, 5.85, 15.2, 15.36, 'liso', BLANCO2);
  albardillaX(9.4, 13.42, 5.7, 15.2, 15.6);
  // Flat roofs and parapets
  techo(4.0, 9.3, 14.75, 20.4, 5.91, 'concreto', 0x8d8780);
  techo(9.3, 13.4, 15.6, 20.4, 5.71, 'concreto', 0x8d8780);
  caja(4.0, 4.14, 5.9, 6.05, 14.75, 20.4, 'concreto', BLANCO2);
  caja(4.0, 13.4, 5.65, 6.05, 20.26, 20.4, 'concreto', BLANCO2);
  caja(13.26, 13.4, 5.7, 5.95, 15.6, 20.4, 'concreto', BLANCO2);
  // White terrace enclosure with black water tank
  caja(11.2, 13.3, 5.7, 6.35, 17.2, 19.6, 'concreto', BLANCO2);
  caja(11.6, 12.7, 6.35, 6.75, 17.8, 18.9, 'liso', 0x25272a);
  caja(11.75, 12.55, 6.75, 6.85, 17.95, 18.75, 'liso', 0x303236);
  // Chimney
  caja(4.75, 5.3, 5.85, 6.75, 15.6, 16.15, 'concreto', BLANCO);
  caja(4.67, 5.38, 6.75, 6.85, 15.52, 16.23, 'liso', BLANCO2);
  caja(4.85, 5.2, 6.85, 7.05, 15.7, 16.05, 'liso', 0x77726c);
  // TV antenna
  caja(8.7, 8.74, 5.88, 7.6, 15.8, 15.84, 'metal', 0x55585b);
  caja(7.95, 9.6, 7.45, 7.48, 15.8, 15.83, 'metal', 0x55585b);
  for (let i = 0; i < 6; i++)
    caja(8.0 + i * 0.3, 8.02 + i * 0.3, 7.36, 7.57, 15.79, 15.84, 'metal', 0x55585b);

  // ---------- Rear and remaining sides (inferred) ----------
  techo(3.85, 9.8, 20.4, 23.3, 3.41, 'concreto', 0x8d8780);
  caja(3.85, 9.8, 3.4, 3.6, 23.16, 23.3, 'concreto', BLANCO2);
  caja(3.85, 3.99, 3.4, 3.6, 21.75, 23.16, 'concreto', BLANCO2);
  caja(9.66, 9.8, 3.4, 3.6, 20.4, 23.16, 'concreto', BLANCO2);
  ventana('fondo', 4.5, 6.4, 0.9, 2.4, 23.3, {vidrio: VID, marco: MADERA, nx: 3});
  ventana('fondo', 7.2, 9.1, 0.9, 2.4, 23.3, {vidrio: VID, marco: MADERA, nx: 3});
  ventana('fondo', 1.0, 2.8, 0.9, 2.4, 21.7, {vidrio: VID, marco: MADERA, nx: 3});
  ventana('fondo', 10.6, 12.6, 0.9, 2.4, 20.4, {vidrio: VID, marco: MADERA, nx: 3});
  ventana('fondo', 5.0, 7.8, 4.3, 5.5, 20.4, {vidrio: VID, marco: MADERA, nx: 4});
  ventana('fondo', 10.2, 12.4, 4.3, 5.4, 20.4, {vidrio: VID, marco: MADERA, nx: 3});
  ventana('der', 17.0, 18.6, 4.3, 5.4, 13.4, {vidrio: VID, marco: MADERA, nx: 2});
}
