export const medidas = { ancho: 16.5, fondo: 23.4, alto: 8.28 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.5, ZB = 23.3, F = 1.2;
  const AZUL = 0x1f4fb4, AZUL2 = 0x1c49a8, AZULOSC = 0x183f92, JUNTA = 0x1a4298;
  const AMAR = 0xd9a02c, AMAR2 = 0xcf9626, AMAROSC = 0xa87718;
  const NEGRO = 0x1b1c20, BLANCO = 0xd9dcda, MURO = 0x9c9a94, LAMINA = 0xa3a8aa;

  // ---------- main volume ----------
  caja(0, W, 0, 7.0, F, ZB, 'concreto', MURO);
  // side and rear parapets
  caja(0, 0.2, 7.0, 7.85, F, ZB, 'concreto', MURO);
  caja(W - 0.2, W, 7.0, 7.85, F, ZB, 'concreto', MURO);
  caja(0.2, W - 0.2, 7.0, 7.3, ZB - 0.2, ZB, 'concreto', MURO);

  // low-pitched sheet metal roof hidden behind the parapet
  const zr = 12.2, ye = 7.04, yr = 7.7;
  inclinado(0.2, W - 0.2, ye, F, yr, zr, 'metal', LAMINA);
  inclinado(0.2, W - 0.2, yr, zr, ye, ZB - 0.2, 'metal', LAMINA);
  caja(0.2, W - 0.2, yr - 0.05, yr + 0.05, zr - 0.18, zr + 0.18, 'metal', 0x8d9294);
  const pend = (yr - ye) / (zr - F), pend2 = (yr - ye) / (ZB - 0.2 - zr);
  for (let i = 0; i < 4; i++) {
    const x = 2.2 + i * 3.7;
    inclinado(x, x + 0.9, ye + pend * 1.8 + 0.02, F + 1.8, yr - pend * 1.5 + 0.02, zr - 1.5, 'liso', 0xd3dad8);
    inclinado(x, x + 0.9, yr - pend2 * 1.5 + 0.02, zr + 1.5, ye + pend2 * 1.8 + 0.02, ZB - 2.0, 'liso', 0xd3dad8);
  }

  // ---------- upper blue facade ----------
  caja(0, W, 4.1, 8.2, 0, 0.3, 'liso', AZUL);
  caja(0, W, 4.1, 7.0, 0.3, F, 'liso', AZUL2);
  caja(0, W, 8.2, 8.28, -0.05, 0.36, 'metal', 0x44597f);
  // subtle panel joints
  pano('frente', 0, W, 5.52, 5.545, -0.008, 'liso', JUNTA);
  pano('frente', 0, W, 7.35, 7.375, -0.008, 'liso', JUNTA);
  for (const x of [4.05, 8.0, 12.1]) pano('frente', x, x + 0.025, 4.15, 8.2, -0.008, 'liso', JUNTA);

  // ---------- yellow bay with two roller shutters ----------
  caja(0, 3.95, 3.4, 4.1, 0, F, 'liso', AZUL);
  caja(0, 3.95, 3.0, 3.4, 0, F, 'liso', AMAR);
  caja(0, 0.25, 0, 3.0, 0, F, 'liso', AMAR);
  caja(3.8, 3.95, 0, 3.0, 0, F, 'liso', AMAR);
  caja(0.25, 3.8, 0, 3.0, 0.16, F, 'liso', AMAR2);
  caja(1.98, 2.08, 0, 3.0, 0.06, 0.16, 'liso', AMAR);
  for (let i = 0; i < 20; i++) {
    const y = 0.14 + i * 0.145;
    pano('frente', 0.25, 1.98, y, y + 0.025, 0.15, 'liso', AMAROSC);
    pano('frente', 2.08, 3.8, y, y + 0.025, 0.15, 'liso', AMAROSC);
  }
  caja(0.25, 3.8, 0, 0.08, 0.1, 0.16, 'metal', 0x8a6a25);
  pano('frente', 0, 3.95, 3.39, 3.42, -0.01, 'liso', AMAROSC);
  pano('frente', 3.55, 3.9, 3.08, 3.24, -0.012, 'liso', 0x2f7d5a);

  // ---------- loading entrance ----------
  caja(3.95, 4.15, 0, 4.1, 0, F, 'liso', AZUL);
  pano('frente', 4.15, 7.9, 0, 4.1, F - 0.02, 'liso', NEGRO);
  // corrugated blue sliding door
  caja(5.9, 7.95, 0, 4.1, 0.34, 0.42, 'metal', AZULOSC);
  for (let i = 0; i < 13; i++) {
    const x = 5.93 + i * 0.155;
    caja(x, x + 0.075, 0, 4.1, 0.29, 0.34, 'liso', AZUL2);
  }
  caja(4.15, 7.95, 3.98, 4.1, 0.2, 0.29, 'metal', AZULOSC);

  // ---------- central projecting blue panel ----------
  caja(7.95, 12.1, 0, 4.16, -0.12, F, 'liso', AZUL2);
  pano('frente', 7.95, 12.1, 0, 0.18, -0.128, 'liso', AZULOSC);
  for (const x of [9.35, 10.75]) pano('frente', x, x + 0.02, 0.18, 4.16, -0.127, 'liso', JUNTA);

  // information board
  caja(8.5, 9.33, 1.9, 2.95, -0.15, -0.12, 'liso', 0x3e70c4);
  for (let i = 0; i < 4; i++)
    pano('frente', 8.6, i % 2 ? 9.1 : 9.22, 2.06 + i * 0.21, 2.17 + i * 0.21, -0.158, 'liso', BLANCO);
  // relocation banner
  caja(9.45, 11.55, 1.75, 2.88, -0.15, -0.12, 'liso', 0x163d8f);
  aviso('frente', 9.6, 11.4, 2.55, 2.82, -0.16, '¡NOS TRASLADAMOS!', {fondo: 0xe8c04a, tinta: 0x18336f});
  aviso('frente', 9.5, 11.5, 2.17, 2.5, -0.16, 'CENTRO CORONA TOBERÍN', {fondo: 0x163d8f, tinta: 0xffffff});
  aviso('frente', 9.7, 11.3, 1.83, 2.13, -0.16, 'Calle 164 # 23 - 40', {fondo: 0x163d8f, tinta: 0xffffff});

  // ---------- glazed main entrance ----------
  caja(12.1, 12.35, 0, 4.1, 0.05, F, 'liso', AZULOSC);
  caja(15.75, W, 0, 4.1, 0, F, 'liso', AZUL);
  pano('frente', 12.35, 15.75, 0, 4.1, F - 0.02, 'liso', NEGRO);
  ventana('frente', 12.35, 15.75, 3.12, 4.08, 0.95, {vidrio: 0x6f7f86, marco: BLANCO, grosor: 0.08, nx: 3, ny: 1});
  caja(12.35, 15.75, 3.0, 3.12, 0.85, F, 'metal', BLANCO);
  ventana('frente', 12.35, 13.45, 0, 3.0, 0.95, {vidrio: 0x3a464d, marco: BLANCO, grosor: 0.07, nx: 2, ny: 2});
  ventana('frente', 13.45, 15.0, 0, 3.0, 1.1, {vidrio: 0x2a3338, marco: 0xb9bdbb, grosor: 0.06, nx: 2, ny: 1});
  ventana('frente', 15.0, 15.75, 0, 3.0, 0.95, {vidrio: 0x3a464d, marco: BLANCO, grosor: 0.07, nx: 1, ny: 2});

  // yellow/black striped corner guards
  const guarda = (x, z) => {
    caja(x, x + 0.13, 0.3, 2.2, z - 0.04, z, 'liso', 0xe0aa28);
    for (let i = 0; i < 6; i++) {
      const y = 0.34 + i * 0.3, q = z - 0.048;
      cuad([x, y, q], [x + 0.13, y + 0.1, q], [x + 0.13, y + 0.25, q], [x, y + 0.15, q], 'liso', 0x1c1c1c);
    }
  };
  guarda(3.98, 0);
  guarda(7.97, -0.12);
  guarda(12.14, 0.05);
  guarda(15.78, 0);

  // security camera
  caja(15.72, 15.8, 4.72, 4.8, -0.16, 0, 'metal', BLANCO);
  caja(15.66, 15.86, 4.64, 4.75, -0.34, -0.12, 'liso', 0xe6e8e8);

  // ---------- raised channel letters: CENTRO corona ----------
  const ZL = -0.15, G = 0.17;
  const pieza = (pts, col, lado) => {
    const f = pts.map(p => [p[0], p[1], ZL]);
    cuad(f[0], f[1], f[2], f[3], 'liso', col);
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4];
      cuad([a[0], a[1], ZL], [b[0], b[1], ZL], [b[0], b[1], 0], [a[0], a[1], 0], 'liso', lado);
    }
  };
  const ORO = 0xe0a043, ORO2 = 0x9c6a24, GRIS = 0xc3cdd0, GRIS2 = 0x7f8b92;
  const barra = (x0, x1, y0, y1, c, l) => pieza([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], c, l);
  const arco = (x0, x1, y0, y1, g0, g1, n, c, l) => {
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2, ry = (y1 - y0) / 2;
    const pt = (g, d) => {
      const a = g * Math.PI / 180;
      return [cx + (rx - d) * Math.cos(a), cy + (ry - d) * Math.sin(a)];
    };
    for (let i = 0; i < n; i++) {
      const a = g0 + (g1 - g0) * i / n, b = g0 + (g1 - g0) * (i + 1) / n;
      pieza([pt(a, 0), pt(b, 0), pt(b, G), pt(a, G)], c, l);
    }
  };
  const b = 6.1, t = 6.93;
  // C
  arco(3.0, 3.76, b, t, 48, 312, 11, ORO, ORO2);
  // E
  barra(3.9, 3.9 + G, b, t, ORO, ORO2);
  barra(3.9 + G, 4.39, b, b + 0.16, ORO, ORO2);
  barra(3.9 + G, 4.34, 6.44, 6.59, ORO, ORO2);
  barra(3.9 + G, 4.39, t - 0.16, t, ORO, ORO2);
  // N
  barra(4.57, 4.73, b, t, ORO, ORO2);
  barra(5.05, 5.21, b, t, ORO, ORO2);
  pieza([[4.73, t], [4.73, t - 0.27], [5.05, b], [5.05, b + 0.27]], ORO, ORO2);
  // T
  barra(5.34, 5.88, t - 0.16, t, ORO, ORO2);
  barra(5.525, 5.695, b, t - 0.16, ORO, ORO2);
  // R
  barra(6.02, 6.02 + G, b, t, ORO, ORO2);
  barra(6.02 + G, 6.28, t - 0.15, t, ORO, ORO2);
  barra(6.02 + G, 6.28, 6.39, 6.53, ORO, ORO2);
  arco(6.01, 6.55, 6.39, t, -90, 90, 6, ORO, ORO2);
  pieza([[6.22, 6.39], [6.4, 6.41], [6.58, b], [6.38, b]], ORO, ORO2);
  // O
  arco(6.67, 7.49, b, t, 0, 360, 14, ORO, ORO2);

  const b2 = 6.15, t2 = 7.0;
  // c
  arco(7.78, 8.6, b2, t2, 48, 312, 11, GRIS, GRIS2);
  // o
  arco(8.7, 9.55, b2, t2, 0, 360, 14, GRIS, GRIS2);
  // r
  barra(9.8, 9.8 + G, b2, t2, GRIS, GRIS2);
  arco(9.8, 10.44, 6.36, t2, 62, 170, 5, GRIS, GRIS2);
  // o
  arco(10.48, 11.33, b2, t2, 0, 360, 14, GRIS, GRIS2);
  // n
  barra(11.6, 11.6 + G, b2, t2, GRIS, GRIS2);
  arco(11.6, 12.37, 6.23, t2, 0, 180, 8, GRIS, GRIS2);
  barra(12.37 - G, 12.37, b2, 6.62, GRIS, GRIS2);
  // a
  arco(12.6, 13.43, b2, t2, 0, 360, 14, GRIS, GRIS2);
  barra(13.33, 13.33 + G, b2, t2, GRIS, GRIS2);

  // ---------- rear facade (inferred) ----------
  rejilla(1.2, 15.3, 4.9, 5.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x57666d, marco: 0x7c8285, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
  }, {margenX: 0.6, margenY: 0.1});
  caja(7.0, 8.0, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x596168);
  pano('fondo', 0.2, W - 0.2, 3.5, 3.54, ZB + 0.01, 'liso', 0x85837e);
}
