export const medidas = { ancho: 21.0, fondo: 20.2, alto: 21.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb08a60, GRIS = 0x58585e, NEGRO = 0x1d1f22, SOF = 0x8d8a84;
  const PALE = 0xc3c9c8, DARK = 0x39434a, MID = 0x868b8b;
  const H = 20.4, B = 3.1, R = 19.7;

  // Box with a visible underside (soffit)
  const bloque = (x0, x1, y0, y1, z0, z1, mat, col, sof) => {
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 'liso', sof);
  };
  const lad = (x0, x1, z0, z1) => bloque(x0, x1, B, H, z0, z1, 'ladrillo', LAD, SOF);
  const gris = (x0, x1, z0, z1) => bloque(x0, x1, B, H, z0, z1, 'concreto', GRIS, SOF);

  // ---------- Ground floor, set back under the overhang ----------
  caja(0.9, 18.6, 0, B, 2.4, 19.8, 'ladrillo', LAD);
  caja(14.5, 20.0, 0, B, 1.3, 16.2, 'ladrillo', LAD);

  // ---------- Upper core and roof deck ----------
  bloque(1.5, 18.9, B, R, 2.4, 19.9, 'concreto', 0x77756f, SOF);

  // Main facade bays
  lad(0.2, 3.3, 1.9, 3.8);
  gris(3.3, 7.6, 1.55, 2.9);
  lad(7.6, 14.8, 1.8, 2.9);
  gris(14.8, 17.4, 0.75, 2.9);
  lad(17.4, 20.65, 0.06, 2.5);
  // Left side
  gris(0.5, 1.7, 3.8, 4.6);
  lad(0.2, 1.7, 4.6, 8.6);
  caja(1.5, 1.7, R, H, 8.6, 9.85, 'concreto', GRIS);
  lad(0.2, 1.7, 9.85, 12.5);
  gris(0.5, 1.7, 12.5, 16.8);
  lad(0.2, 1.7, 16.8, 20.15);
  // Right side
  gris(18.8, 20.5, 2.5, 10.8);
  lad(18.8, 20.8, 10.8, 13.5);
  gris(18.8, 20.65, 13.5, 16.45);
  lad(18.5, 18.95, 16.45, 20.15);
  // Back
  lad(1.7, 7.4, 19.7, 20.15);
  gris(7.4, 11.6, 19.7, 20.05);
  lad(11.6, 18.5, 19.7, 20.15);

  // Low stair / lift head on the roof
  caja(2.6, 6.0, R, 21.0, 8.2, 12.0, 'concreto', 0xb5b2aa);

  // ---------- Windows ----------
  // tipo: 0 dark, 1 blind down, 2 striped blind, 3 grey blind, fraction = part-lowered blind
  // lado: 0 = side pane next to a0, 1 = next to a1, -1 = none
  const W = (cara, a0, a1, y0, y1, p, tipo, lado, zocalo) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const col = tipo === 1 ? PALE : tipo === 2 ? 0xb4babb : tipo === 3 ? MID : DARK;
    ventana(cara, a0, a1, y0, y1, p, {vidrio: col, marco: NEGRO, grosor: 0.07, saliente: 0.06});
    const yb = zocalo ? y0 + 0.25 : y0 + 0.07;
    const i0 = a0 + 0.07, i1 = a1 - 0.07, yt = y1 - 0.07;
    if (tipo > 0 && tipo < 1) {
      pano(cara, i0, i1, yt - (yt - yb) * tipo, yt, p + s * 0.04, 'liso', 0xc9cbc7);
    }
    if (tipo === 2) {
      const n = 6, h = (yt - yb) / n;
      for (let k = 0; k < n; k++) {
        pano(cara, i0, i1, yb + k * h, yb + k * h + h * 0.35, p + s * 0.04, 'liso', 0x7d8284);
      }
    }
    if (zocalo) {
      pano(cara, i0, i1, y0 + 0.07, yb - 0.05, p + s * 0.045, 'vidrio', 0x30383d);
      pano(cara, i0, i1, yb - 0.05, yb, p + s * 0.055, 'metal', NEGRO);
    }
    if (lado >= 0) {
      const d = Math.min(0.34, (a1 - a0) * 0.22);
      const m = lado === 0 ? a0 + d : a1 - d;
      pano(cara, m - 0.03, m + 0.03, yb, yt, p + s * 0.055, 'metal', NEGRO);
    }
  };

  // Main facade, rows listed from the top storey down
  const F = [
    // a0, a1, plane, side pane, tall, types
    [0.70, 2.65, 1.90, 1, false, [1, 1, 1, 0.45, 1, 1]],
    [3.42, 3.97, 1.55, -1, true, [3, 3, 3, 3, 3, 3]],
    [5.05, 7.15, 1.55, 0, true, [0.85, 1, 2, 0.45, 1, 0.7]],
    [8.20, 9.40, 1.80, 0, false, [0, 1, 2, 2, 0, 3]],
    [10.20, 12.45, 1.80, 0, true, [0.3, 1, 1, 0.75, 0.45, 0.75]],
    [13.05, 14.35, 1.80, 1, false, [1, 0.5, 0, 0, 1, 2]],
    [15.05, 17.15, 0.75, 0, true, [0.25, 1, 0, 2, 1, 2]],
    [18.20, 20.00, 0.06, 1, false, [3, 0.7, 3, 2, 1, 1]]
  ];
  // Left side
  const L = [
    [5.90, 7.70, 0.2, 0, false, [1, 1, 1, 0, 1, 1]],
    [10.30, 12.05, 0.2, 0, false, [1, 0.8, 0.3, 0.7, 2, 1]],
    [12.70, 14.60, 0.5, 1, true, [2, 1, 1, 1, 2, 1]],
    [15.70, 16.30, 0.5, -1, true, [3, 3, 3, 3, 3, 3]],
    [17.30, 19.30, 0.2, 0, false, [1, 0.6, 1, 0, 0.3, 1]]
  ];
  // Right side
  const D = [
    [3.70, 4.30, 20.5, -1, true, [1, 1, 1, 3, 1, 1]],
    [5.50, 7.20, 20.5, 0, true, [0.5, 1, 3, 1, 0.6, 1]],
    [8.40, 10.20, 20.5, 0, true, [1, 0.5, 1, 0, 1, 3]],
    [11.20, 12.80, 20.8, 1, false, [0, 1, 0.5, 3, 1, 0]],
    [14.40, 16.00, 20.65, 0, true, [1, 0, 1, 0.5, 3, 1]]
  ];
  // Back (inferred)
  const T = [
    [2.40, 4.20, 20.15, 0, false, [1, 0, 1, 0.5, 1, 3]],
    [5.20, 6.50, 20.15, 1, false, [0, 1, 3, 1, 0, 1]],
    [8.30, 10.50, 20.05, 0, true, [1, 0.5, 1, 0, 1, 1]],
    [12.40, 13.70, 20.15, 1, false, [3, 1, 0, 1, 1, 0]],
    [15.20, 17.30, 20.15, 0, false, [1, 1, 0.5, 1, 3, 1]]
  ];
  const caras = [['frente', F], ['izq', L], ['der', D], ['fondo', T]];
  for (let j = 0; j < 6; j++) {
    const y = 4.35 + 2.65 * j;
    for (const [cara, lista] of caras) {
      for (const [a0, a1, p, lado, alto, tipos] of lista) {
        W(cara, a0, a1, alto ? y - 0.25 : y, y + 1.55, p, tipos[5 - j], lado, alto && lado >= 0);
      }
    }
    // Deep service slot on the left side
    bloque(0.7, 1.5, y - 1.2, y - 0.75, 8.6, 9.85, 'concreto', GRIS, GRIS);
    ventana('izq', 8.8, 9.65, y - 0.1, y + 1.3, 1.5, {vidrio: DARK, marco: NEGRO});
  }
  // Dark returns of the slot
  pano('izq', 8.6, 9.85, B, R, 1.48, 'concreto', 0x3f3f44);

  // ---------- Shopfronts ----------
  const g = 2.4;
  // Corner shop
  ventana('frente', 0.95, 2.6, 0, 2.55, g, {vidrio: 0x23282b, marco: NEGRO, nx: 2});
  aviso('frente', 0.95, 2.6, 2.55, 2.98, g - 0.08, 'tienehuevos', {fondo: 0x111111, tinta: 0xf2f2f2});
  pano('frente', 2.62, 3.32, 0.1, 2.98, g - 0.04, 'liso', 0xc59a3c);
  for (let k = 0; k < 3; k++) {
    pano('frente', 2.78, 3.16, 0.8 + k * 0.5, 1.15 + k * 0.5, g - 0.06, 'liso', 0x3a2c1a);
  }
  pano('frente', 3.36, 4.16, 0.1, 2.98, g - 0.04, 'liso', 0x1b1a18);
  rejilla(3.4, 4.12, 0.2, 2.9, 2, 6, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, g - 0.055, 'liso', 0xc99b35);
    pano('frente', a0 + 0.05, a1 - 0.05, y0 + 0.07, y1 - 0.07, g - 0.07, 'liso', 0x1b1a18);
    pano('frente', a0 + 0.12, a1 - 0.12, y0 + 0.15, y1 - 0.15, g - 0.085, 'liso', 0xc99b35);
  }, {margenX: 0.03, margenY: 0.03});

  // Diamond Color
  ventana('frente', 4.7, 7.9, 0.1, 2.65, g, {vidrio: 0x56605f, marco: NEGRO, nx: 3});
  ventana('frente', 7.9, 9.15, 0, 2.65, g, {vidrio: 0x4a5352, marco: NEGRO, nx: 2});
  pano('frente', 4.7, 9.15, 2.65, 3.0, g - 0.03, 'liso', NEGRO);
  aviso('frente', 5.8, 7.9, 2.62, 3.02, g - 0.09, 'Diamond Color', {fondo: 0x111111, tinta: 0xf0e6cf});
  pano('frente', 8.42, 8.47, 1.0, 1.5, g - 0.09, 'metal', 0xc9a24a);
  pano('frente', 8.58, 8.63, 1.0, 1.5, g - 0.09, 'metal', 0xc9a24a);
  pano('frente', 9.17, 9.77, 0.1, 2.65, g - 0.04, 'liso', 0x151515);
  aviso('frente', 9.2, 9.74, 1.2, 2.1, g - 0.07, 'COMPRO CABELLO NATURAL', {fondo: 0x151515, tinta: 0xf2f2f2});

  // Central dark shopfront
  ventana('frente', 9.8, 14.3, 0.1, 2.75, g, {vidrio: 0x2f383c, marco: NEGRO, nx: 4});
  pano('frente', 12.15, 12.95, 1.75, 2.2, g - 0.08, 'liso', 0xd9dde2);
  pano('frente', 13.4, 14.1, 1.7, 2.2, g - 0.08, 'liso', 0xd5d2e4);

  // Right shopfront
  ventana('frente', 14.95, 19.45, 0.1, 2.75, 1.3, {vidrio: 0x333b3d, marco: NEGRO, nx: 4});
  pano('frente', 15.3, 15.85, 1.35, 1.5, 1.22, 'liso', 0x9a8748);
  pano('frente', 17.65, 18.15, 1.35, 1.5, 1.22, 'liso', 0x9a8748);

  // Soffit vents above the shops
  for (const a of [10.6, 13.0]) pano('frente', a, a + 0.6, 2.82, 3.02, g - 0.02, 'metal', NEGRO);
  for (const a of [15.6, 18.0]) pano('frente', a, a + 0.6, 2.82, 3.02, 1.28, 'metal', NEGRO);

  // Side and back ground floor
  ventana('der', 4.2, 6.8, 0.1, 2.6, 20.0, {vidrio: 0x333b3d, marco: NEGRO, nx: 3});
  ventana('der', 9.0, 10.4, 0, 2.5, 20.0, {vidrio: 0x2c3336, marco: NEGRO, nx: 2});
  pano('izq', 13.0, 16.0, 0, 2.5, 0.87, 'metal', 0x4a4a4d);
  ventana('izq', 6.0, 7.4, 1.5, 2.4, 0.9, {vidrio: DARK, marco: NEGRO, nx: 2});
  pano('fondo', 8.4, 9.5, 0, 2.3, 19.83, 'metal', 0x4a4a4d);
  ventana('fondo', 3.0, 5.0, 1.2, 2.4, 19.8, {vidrio: DARK, marco: NEGRO, nx: 2});
  ventana('fondo', 13.0, 15.0, 1.2, 2.4, 19.8, {vidrio: DARK, marco: NEGRO, nx: 2});
}
