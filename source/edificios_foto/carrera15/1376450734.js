export const medidas = { ancho: 74, fondo: 29.2, alto: 31.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const DARK = 0x393c41, BLACK = 0x1f2124, JOINT = 0x858f90, STRIP = 0x46545a, CONC = 0x9b9a95;
  const G0 = 4.2, H = 3.5, TOP = 28.7, ROOF = 30;
  const XL = 1.5, XA = 24.5, XB = 36, XC = 69.5, XD = 73.2;
  const ZL = 29.1, ZM = 20, ZR = 21;
  const tones = [0xbcc6c6, 0xc6cdce, 0xb4bfbf, 0xcdd2d3, 0xc1cacb];
  const F = k => G0 + H * k;
  // gently curved plan of the left wing
  const zc = x => { const t = (XA - Math.min(x, XA)) / 23; return 2.8 * t * t; };
  const curvo = (a, b, y0, y1, off, mat, col) => {
    const za = zc(a) - off, zb = zc(b) - off;
    cuad([a, y0, za], [b, y0, zb], [b, y1, zb], [a, y1, za], mat, col);
  };
  const rows = [[0, 1.1], [1.1, 2.2], [2.2, 2.85], [2.85, 3.5]];

  // ---------- LEFT WING ----------
  const NL = 20, wl = (XA - XL) / NL;
  for (let i = 0; i < NL; i++) {
    const a = XL + i * wl, b = a + wl, z = zc(a);
    caja(a, b, G0, TOP, z, ZL, 'liso', JOINT);
    caja(a, b, 0, G0, z + 0.35, ZL, 'liso', BLACK);
    curvo(a, b, G0, TOP, 0, 'liso', JOINT);
    // underside of the glass skin
    cuad([a, G0, z], [b, G0, zc(b)], [b, G0, z + 0.4], [a, G0, z + 0.4], 'liso', DARK);
    // skin panels
    for (let k = 0; k < 7; k++) for (let r = 0; r < 4; r++) {
      if (k === 6 && r === 3) continue;
      const h = (i * 7 + k * 13 + r * 5 + i * k * 3) % 11;
      curvo(a + 0.015, b - 0.015, F(k) + rows[r][0] + 0.015, F(k) + rows[r][1] - 0.015, 0.1,
        h < 4 ? 'vidrio' : 'liso', tones[h % 5]);
    }
    curvo(a + 0.03, b - 0.03, 27.1, TOP, 0.04, 'vidrio', 0x66757b);
    // bank ground floor
    curvo(a, b, 3.5, G0, 0.02, 'liso', 0x172a50);
    curvo(a, b, 0, 0.4, -0.25, 'liso', BLACK);
    if (i !== 0 && i !== 11 && i !== 19)
      curvo(a + 0.04, b - 0.04, 0.4, 3.45, -0.25, 'vidrio', i === 9 || i === 10 ? 0x34444e : 0x6f7f82);
    else curvo(a, b, 0.4, 3.5, -0.25, 'liso', BLACK);
  }
  // dark ribbons on the left wing: [first column, last column, storey, thin?]
  const tirasL = [
    [10, 18, 0, 0], [3, 7, 0, 0], [1, 3, 0, 1], [0, 5, 1, 0], [9, 15, 1, 0], [12, 19, 1, 1],
    [4, 11, 2, 0], [14, 19, 2, 0], [0, 4, 3, 0], [8, 14, 3, 0], [5, 10, 3, 1],
    [2, 8, 4, 0], [12, 19, 4, 0], [0, 6, 5, 0], [9, 16, 5, 0], [14, 19, 5, 1]
  ];
  for (const [c0, c1, k, thin] of tirasL) {
    const y0 = F(k) + (thin ? 1.35 : 2.23), y1 = y0 + (thin ? 0.22 : 0.58);
    for (let i = c0; i <= c1; i++) {
      const a = XL + i * wl;
      curvo(a + 0.01, a + wl - 0.01, y0, y1, 0.13, 'vidrio', STRIP);
    }
  }
  for (const [a, b] of [[4, 7.4], [14, 18]]) {
    const p = zc(b) - 0.12;
    caja(a, b, 3.55, 4.15, p, zc(a) + 0.1, 'liso', 0x172a50);
    aviso('frente', a, b, 3.55, 4.15, p - 0.02, 'Banco de Bogotá', { fondo: 0x172a50, tinta: 0xffffff });
  }

  // left side: dark frame, balconies on every storey
  const zf = zc(XL), B0 = 6.6, B1 = 26.2;
  pano('izq', zf, B0, 0, TOP, XL - 0.02, 'liso', DARK);
  for (let y = 1.4; y < 28; y += 1.4) pano('izq', zf, B0, y, y + 0.03, XL - 0.035, 'liso', 0x25272a);
  caja(0.1, XL, 0, TOP, B1, B1 + 1, 'liso', DARK);
  pano('izq', B1 + 1, ZL, 0, TOP, XL - 0.02, 'liso', DARK);
  for (let k = 0; k < 7; k++) {
    const y = F(k), s0 = y - 0.35, s1 = y + 0.05;
    caja(0.1, XL, s0, s1, B0 + 1.8, B1, 'concreto', 0x98958e);
    for (const yy of [s0, s1])
      cuad([XL, yy, B0], [0.1, yy, B0 + 1.8], [0.1, yy, B0 + 2], [XL, yy, B0 + 2], 'concreto', 0x98958e);
    cuad([XL, s0, B0], [0.1, s0, B0 + 1.8], [0.1, s1, B0 + 1.8], [XL, s1, B0], 'concreto', 0x98958e);
    baranda('izq', B0 + 1.8, B1, s1, 0.2, { alto: 1, vidrio: 0xa9c2cc, color: 0xb9bec0 });
    cuad([XL, s1, B0 + 0.08], [0.2, s1, B0 + 1.8], [0.2, s1 + 1, B0 + 1.8], [XL, s1 + 1, B0 + 0.08], 'vidrio', 0xa9c2cc);
    ventana('izq', B0 + 0.1, B1 - 0.1, s1, y + 3.05, XL, { vidrio: 0x74868f, marco: 0xb4b8b9, nx: 13, ny: 2 });
  }
  // side ground floor
  pano('izq', B0, B1, 0, G0 - 0.35, XL - 0.02, 'liso', BLACK);
  for (let i = 0; i < 5; i++) {
    const a = B0 + 0.4 + i * 3.8;
    ventana('izq', a, a + 3.4, 0.4, 3.0, XL - 0.02, { vidrio: 0x56666e, marco: 0x2b2e31, nx: 3 });
  }
  aviso('izq', 9, 16, 3.1, 3.75, XL - 0.06, 'Banco de Bogotá', { fondo: 0x172a50, tinta: 0xffffff });

  // left wing roof with curved eave
  const NR = 12, wr = 24.9 / NR;
  for (let i = 0; i < NR; i++) {
    const a = i * wr, b = a + wr, za = zc(a) - 0.9, zb = zc(b) - 0.9;
    caja(a, b, TOP, ROOF, za, 29.2, 'liso', DARK);
    cuad([a, TOP, za], [b, TOP, zb], [b, ROOF, zb], [a, ROOF, za], 'liso', 0x44474c);
    if (za - zb > 0.001) for (const y of [TOP, ROOF])
      cuad([a, y, za], [b, y, zb], [b, y, za + 0.1], [a, y, za + 0.1], 'liso', DARK);
  }
  techo(1, 24, 4, 28.4, ROOF + 0.02, 'concreto', 0x8c8d8b);
  // wing return facing the central recess
  pano('der', 0, 6, 0, TOP, XA + 0.02, 'liso', DARK);

  // ---------- CENTRAL RECESS WITH LOUVRES ----------
  const ZC = 6;
  caja(XA, XB, 0, 28.2, ZC, ZM, 'liso', 0x4a4f53);
  caja(XA, XB, 28.2, TOP, ZC - 0.6, ZM, 'liso', DARK);
  techo(XA + 0.4, XB - 0.4, ZC, ZM - 0.4, TOP + 0.02, 'concreto', 0x8c8d8b);
  for (let y = 6.4; y < 28; y += 0.36)
    caja(XA + 0.05, XB - 0.7, y, y + 0.17, ZC - 0.28, ZC, 'metal', 0xa7abab);
  caja(XB - 0.7, XB, 0, 28.2, ZC - 0.4, ZC, 'liso', 0x26282c);
  ventana('frente', XA + 0.2, XB - 0.8, 4.7, 6.25, ZC, { vidrio: 0x6c7c82, marco: 0x55595c, nx: 8 });
  ventana('frente', XA + 0.9, XB - 0.8, 0.05, 3.85, ZC, { vidrio: 0x3f4d53, marco: 0x8e9394, nx: 8, ny: 2 });
  // entrance canopy, red post, street number
  caja(XA + 0.4, 31.4, 3.95, 4.65, 0.9, ZC, 'liso', 0xd5d6d4);
  caja(XA + 0.55, XA + 0.95, 0, 3.95, 1.1, 1.5, 'liso', 0xc5281f);
  caja(27.2, 29, 3.4, 3.95, 1.3, 1.4, 'liso', BLACK);
  aviso('frente', 27.2, 29, 3.4, 3.95, 1.28, '88-64', { fondo: BLACK, tinta: 0xffffff });
  // dark return of the right wing
  pano('izq', 0, ZC, 0, TOP, XB - 0.02, 'liso', 0x2c2e33);
  for (let y = 1.4; y < 28; y += 1.4) pano('izq', 0, ZC, y, y + 0.03, XB - 0.035, 'liso', 0x1d1f22);

  // ---------- RIGHT WING ----------
  caja(XB, XC, G0, TOP, 0, ZR, 'liso', JOINT);
  caja(XB, XC, 0, G0, 0.35, ZR, 'liso', BLACK);
  const NC = 28, wc = (XC - XB) / NC;
  for (let i = 0; i < NC; i++) {
    const a = XB + i * wc, b = a + wc;
    for (let k = 0; k < 7; k++) for (let r = 0; r < 4; r++) {
      if (k === 6 && r === 3) continue;
      const h = (i * 5 + k * 17 + r * 7 + i * k * 2) % 11;
      pano('frente', a + 0.015, b - 0.015, F(k) + rows[r][0] + 0.015, F(k) + rows[r][1] - 0.015, -0.1,
        h < 4 ? 'vidrio' : 'liso', tones[h % 5]);
    }
    pano('frente', a + 0.03, b - 0.03, 27.1, TOP, -0.04, 'vidrio', 0x66757b);
    if (i % 4 === 0) caja(a, a + 0.12, 27.8, TOP, -0.25, 0, 'metal', 0x9a9e9f);
  }
  // irregular ribbons: [x0, x1, storey, offset in storey, height]
  const tiras = [
    [36.5, 40.2, 0, 2.23, 0.58], [47.5, 61, 0, 2.23, 0.58], [63, 68.6, 0, 2.23, 0.58],
    [45.5, 49.5, 0, 1.4, 0.2], [54.5, 63, 0, 1.4, 0.2],
    [37, 41, 1, 2.23, 0.58], [43, 48.5, 1, 2.23, 0.58], [59.5, 69.4, 1, 2.23, 0.58],
    [38, 43.5, 2, 2.23, 0.5], [47, 51.5, 2, 2.23, 0.5], [58.9, 69.4, 2, 2.23, 0.4], [58, 62.4, 2, 2.75, 0.3],
    [36.3, 40, 3, 2.23, 0.5], [45.5, 54.1, 3, 2.23, 0.55], [63.4, 69.4, 3, 2.23, 0.55], [50.5, 57, 3, 1.4, 0.18],
    [39.5, 44, 3, 1.4, 0.18],
    [37, 49.3, 4, 2.3, 0.35], [53, 60.2, 4, 2.45, 0.35], [59.8, 69.4, 4, 2.23, 0.55], [46, 56.6, 4, 1.4, 0.16],
    [38.5, 45.6, 5, 2.23, 0.55], [45.6, 52.7, 5, 2.0, 0.5], [51.4, 62, 5, 2.6, 0.35], [58.6, 69.4, 5, 2.23, 0.35]
  ];
  for (const [a, b, k, o, h] of tiras) {
    pano('frente', a, b, F(k) + o, F(k) + o + h, -0.13, 'vidrio', STRIP);
    if (h > 0.45) for (let x = a + wc; x < b - 0.2; x += wc)
      pano('frente', x, x + 0.04, F(k) + o, F(k) + o + h, -0.145, 'liso', 0x8b9698);
  }

  // shopfronts
  const zs = 0.35;
  // Implante Capilar
  caja(36.2, 51.6, 3.55, G0, 0.02, 0.4, 'liso', BLACK);
  ventana('frente', 36.6, 39.2, 0.45, 3.45, zs, { vidrio: 0x8b8071, marco: BLACK });
  ventana('frente', 39.3, 43.6, 0.45, 3.45, zs, { vidrio: 0x9b8a6c, marco: BLACK, nx: 2 });
  aviso('frente', 39.8, 43.4, 3.62, 4.13, 0, 'Implante Capilar', { fondo: BLACK, tinta: 0xf2f2f2 });
  // vacant glazed shop
  ventana('frente', 43.9, 47.6, 0.45, 3.5, zs, { vidrio: 0x93a09f, marco: 0x6d7374, nx: 3 });
  ventana('frente', 47.7, 50.9, 0.1, 3.5, zs, { vidrio: 0x7f8c8c, marco: 0x6d7374, nx: 3, ny: 2 });
  // Mundo Mujer
  caja(51.9, 60, 3.6, G0, -0.12, 0.4, 'liso', 0x1d4a80);
  aviso('frente', 54.8, 59.2, 3.65, 4.15, -0.14, 'Mundo Mujer', { fondo: 0x1d4a80, tinta: 0xffffff });
  ventana('frente', 52.1, 54.6, 0.45, 3.5, zs, { vidrio: 0x5f7076, marco: 0x33373a, nx: 2 });
  ventana('frente', 54.7, 57.2, 0.1, 3.5, zs, { vidrio: 0x4b5a60, marco: 0x33373a, nx: 2 });
  pano('frente', 57.4, 59.8, 0.45, 3.5, zs - 0.03, 'liso', 0x6b5137);
  for (let x = 57.45; x < 59.7; x += 0.2) caja(x, x + 0.1, 0.45, 3.5, 0.26, zs, 'liso', 0xb8956a);
  // VIP bank
  caja(60.4, 67.2, 3.65, G0, -0.12, 0.4, 'liso', 0xdfe2e2);
  aviso('frente', 65.2, 66.2, 3.72, 4.12, -0.14, 'VIP', { fondo: 0x2a62ad, tinta: 0xffffff });
  ventana('frente', 60.4, 63.6, 0.45, 3.6, zs, { vidrio: 0xa3b1b0, marco: 0x777d7e, nx: 2 });
  ventana('frente', 63.8, 66.7, 0.45, 3.6, zs, { vidrio: 0x3f5565, marco: 0x2c3033, nx: 2 });
  ventana('frente', 66.8, 69.1, 0.1, 3.6, zs, { vidrio: 0x5a6b74, marco: 0x2c3033, nx: 2 });

  // recessed dark band and end fin
  caja(XC, XD, 0, TOP, 1.3, ZR, 'liso', DARK);
  for (let y = 4.9; y < 28; y += 0.875) pano('frente', XC, XD, y, y + 0.025, 1.28, 'liso', 0x292b2f);
  for (let k = 0; k < 7; k++)
    ventana('frente', XC + 0.05, XD - 0.5, F(k) + 2.2, F(k) + 2.85, 1.3, { vidrio: 0x7c8b91, marco: 0x4b4f53, nx: 3 });
  ventana('frente', XC + 0.2, XD - 0.2, 0.1, 3.6, 1.3, { vidrio: 0x59676b, marco: 0x2a2d30, nx: 3, ny: 2 });
  caja(XD, 73.6, 0, TOP, -0.9, ZR, 'liso', 0x46494e);
  caja(73.6, 74, 0, ROOF, -0.9, ZR, 'concreto', CONC);

  // right wing roof
  caja(35.6, 73.6, TOP, ROOF, -0.9, ZR + 0.1, 'liso', 0x44474c);
  pano('frente', 35.6, 73.6, 29.3, 29.34, -0.92, 'liso', 0x2c2e32);
  techo(36.4, 73.1, 0, ZR - 0.6, ROOF + 0.02, 'concreto', 0x8c8d8b);
  // plant rooms, set well back from the street
  caja(46, 54, ROOF, 31.8, 11, 17, 'concreto', 0x8f908d);
  caja(9, 15, ROOF, 31.6, 16, 22, 'concreto', 0x8f908d);
  pano('fondo', 47, 49, 30.2, 31.5, 17.02, 'metal', 0x6d7173);

  // ---------- BACK ----------
  pano('fondo', XL, XA, 0, TOP, ZL + 0.01, 'concreto', 0xa3a4a0);
  pano('fondo', XA, XB, 0, 28.2, ZM + 0.02, 'concreto', 0x93958f);
  pano('fondo', XB, 74, 0, TOP, ZR + 0.02, 'concreto', 0xa3a4a0);
  const atras = [[XL, XA, ZL + 0.01, 4], [XA, XB, ZM + 0.02, 2], [XB, 73.4, ZR + 0.02, 6]];
  for (const [a, b, p, n] of atras)
    rejilla(a + 0.5, b - 0.5, G0, TOP, n, 7, (x0, x1, y0, y1) => {
      ventana('fondo', x0 + 0.4, x1 - 0.4, y0 + 1, y0 + 2.75, p, { vidrio: 0x66757c, marco: 0x4f5356, nx: 3 });
    });
  // blank returns behind the lower-depth volumes
  pano('der', ZM, ZL, 0, TOP, XA + 0.02, 'concreto', 0xa3a4a0);
  pano('izq', ZM, ZR, 0, TOP, XB - 0.02, 'concreto', 0xa3a4a0);
  // service doors
  pano('fondo', 28.5, 31.5, 0, 3, ZM + 0.05, 'metal', 0x6d7173);
  pano('fondo', 52, 56, 0, 3.2, ZR + 0.05, 'metal', 0x6d7173);
}
