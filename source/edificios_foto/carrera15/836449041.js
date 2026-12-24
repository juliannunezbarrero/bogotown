export const medidas = { ancho: 14.4, fondo: 27.4, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa3745c, BRICK2 = 0x8a5d49, CONC = 0x85878a, CONC2 = 0x74777a;
  const MARCO = 0x3a302b, VID = 0x8f9a9e, VIDOSC = 0x3d474c, OSC = 0x2b2a2b;
  const X0 = 0.2, X1 = 14.3, ZB = 27.3;
  const TA = 3.4, TB = 6.05;          // concrete tower
  const ZL = 1.2, ZR = 0.7, REC = 0.25; // left / right wall planes, window recess
  const TOP = 15.3, ROOF = 14.7;
  const wins = [[4.6, 6.0], [7.5, 8.8], [10.2, 11.5], [12.75, 13.95]];

  // ---- main volumes
  caja(X0, TB, 0, ROOF, ZL + REC, ZB, 'ladrillo', BRICK);
  caja(TB, X1, 0, ROOF, ZR + REC, ZB, 'ladrillo', BRICK);

  // ---- brick bands between window strips
  function bandas(a0, a1, z, yBase) {
    const lim = [[yBase, wins[0][0]], [wins[0][1], wins[1][0]], [wins[1][1], wins[2][0]],
                 [wins[2][1], wins[3][0]], [wins[3][1], TOP]];
    lim.forEach(function (b, i) {
      caja(a0, a1, b[0], b[1], z, z + REC, 'ladrillo', BRICK);
      // soldier course over each opening, and sill below each window
      caja(a0, a1, b[0], b[0] + 0.24, z - 0.03, z, 'ladrillo', BRICK2);
      if (i < 4) caja(a0, a1, b[1] - 0.09, b[1], z - 0.05, z, 'ladrillo', BRICK2);
      else caja(a0, a1, b[1] - 0.1, b[1], z - 0.04, z, 'concreto', 0x8b7d74);
    });
  }
  bandas(0.6, TA, ZL, 2.9);
  bandas(TB, 13.8, ZR, 3.65);

  // ---- end piers
  caja(X0, 0.6, 0, TOP + 0.1, ZL - 0.12, ZL + REC, 'ladrillo', BRICK);
  caja(13.8, X1, 0, TOP + 0.1, ZR - 0.2, ZR + REC, 'ladrillo', BRICK);

  // ---- strip windows with irregular rhythm
  function franja(a0, a1, y0, y1, p, cortes, tonos) {
    const w = a1 - a0;
    for (let i = 0; i < cortes.length - 1; i++) {
      const x0 = a0 + w * cortes[i], x1 = a0 + w * cortes[i + 1];
      const v = tonos[i % tonos.length];
      if (x1 - x0 > 1.2) {
        const yt = y1 - (y1 - y0) * 0.2;
        ventana('frente', x0, x1, y0, yt, p, { vidrio: v, marco: MARCO, grosor: 0.05 });
        ventana('frente', x0, x1, yt, y1, p, { vidrio: VIDOSC, marco: MARCO, grosor: 0.04, nx: 2 });
      } else {
        ventana('frente', x0, x1, y0, y1, p, { vidrio: v, marco: MARCO, grosor: 0.05 });
      }
    }
  }
  const cL = [0, 0.09, 0.22, 0.75, 0.88, 1];
  const cR = [0, 0.05, 0.12, 0.19, 0.42, 0.5, 0.57, 0.8, 0.87, 0.94, 1];
  const tL = [VIDOSC, 0xa5acad, VID, 0x79858a, VIDOSC];
  const tR = [VIDOSC, VID, VIDOSC, 0x7d8a8f, VIDOSC, 0x98a2a5];
  wins.forEach(function (w, f) {
    franja(0.6, TA, w[0], w[1], ZL + REC - 0.01, cL,
      f === 0 ? [VIDOSC, 0x59625f, 0x59625f, 0x4b5553, VIDOSC] : tL);
    franja(TB, 13.8, w[0], w[1], ZR + REC - 0.01, cR, tR);
  });
  // rental banner on the first window strip
  caja(1.35, 2.5, 4.64, 5.5, ZL + 0.1, ZL + REC, 'liso', 0xe8e6e2);
  aviso('frente', 1.35, 2.5, 5.08, 5.5, ZL + 0.09, 'SE ARRIENDA', { fondo: 0xf0eeea, tinta: 0xc2202c });
  aviso('frente', 1.35, 2.5, 4.64, 5.08, ZL + 0.09, '300 569 9221', { fondo: 0xf0eeea, tinta: 0x252b48 });

  // ---- garage
  const G0 = 0.6, G1 = TA, zg = ZL + REC;
  pano('frente', G0, G1, 0, 2.9, zg - 0.02, 'metal', 0x3c2d28);
  for (let i = 0; i < 14; i++) {
    const y = 0.04 + i * 0.204;
    caja(G0 + 0.06, G1 - 0.06, y, y + 0.15, zg - 0.07, zg - 0.02, 'metal', 0x4a3831);
  }
  caja(G0, G0 + 0.08, 0, 2.9, zg - 0.12, zg, 'metal', 0x2c211e);
  caja(G1 - 0.08, G1, 0, 2.9, zg - 0.12, zg, 'metal', 0x2c211e);
  caja(G0, G1, 2.78, 2.9, zg - 0.12, zg, 'metal', 0x2c211e);
  aviso('frente', 1.45, 2.45, 3.0, 3.3, ZL - 0.045, '95-51', { fondo: BRICK2, tinta: 0x1d1a19 });

  // ---- concrete tower
  const ZT = 0.35, GA = 3.9, GB = 5.55, zv = 1.1;
  caja(TA, GA, 0, 16.2, ZT, ZL + REC, 'concreto', CONC);
  caja(GB, TB, 0, 16.2, ZT, ZL + REC, 'concreto', CONC);
  caja(GA, GB, 14.3, 16.2, ZT, ZL + REC, 'concreto', CONC);
  caja(TA, TB, ROOF, 16.2, ZL + REC, 4.6, 'concreto', CONC2);
  caja(GA, GB, 0, 14.3, zv, ZL + REC, 'liso', OSC);
  // formwork joints
  [3.0, 5.7, 8.4, 11.1, 13.8].forEach(function (y) {
    pano('frente', TA, GA, y, y + 0.025, ZT - 0.006, 'liso', 0x696c6f);
    pano('frente', GB, TB, y, y + 0.025, ZT - 0.006, 'liso', 0x696c6f);
  });
  pano('frente', TA, TB, 14.95, 14.975, ZT - 0.006, 'liso', 0x696c6f);
  // stacked glass panels
  const ys = [14.3, 13.45, 12.3, 11.7, 10.75, 9.8, 9.1, 8.0, 7.1, 6.4, 5.3, 4.4, 3.6, 2.6];
  const tono = [0x343d44, 0x566068, 0x30373d, 0x98a3a8, 0x9da7ab, 0x363d47, 0xa0a9ac,
                0x7f8b90, 0x343c44, 0x88949a, 0x6b777d, 0x30383e, 0x4a555b];
  for (let i = 0; i < ys.length - 1; i++) {
    ventana('frente', GA, GB, ys[i + 1], ys[i], zv - 0.01, { vidrio: tono[i], marco: 0x25262a, grosor: 0.045 });
  }
  // building entrance
  caja(GA, GB, 2.48, 2.62, 0.6, zv, 'metal', 0x303236);
  ventana('frente', GA, GB, 0, 2.48, zv - 0.01, { vidrio: 0x2f383c, marco: 0x1f2022, grosor: 0.07, nx: 2 });
  caja(4.82, 4.86, 0.9, 1.5, zv - 0.13, zv - 0.01, 'metal', 0xb0b3b5);
  aviso('frente', 3.5, 3.8, 2.25, 2.5, ZT - 0.02, '95-51', { fondo: 0x2b2d30, tinta: 0xe8e4d0 });

  // ---- Dunkin shop
  const zs = ZR + REC;
  caja(TB, 13.8, 2.7, 3.65, ZR - 0.06, zs, 'liso', 0x3b3b3e);
  caja(TB, 13.8, 3.58, 3.66, ZR - 0.12, ZR - 0.06, 'metal', 0x29292b);
  aviso('frente', 7.9, 11.8, 2.8, 3.52, ZR - 0.075, "DUNKIN'", { fondo: 0x3b3b3e, tinta: 0xf0622d });
  caja(TB, 6.35, 0, 2.7, ZR, zs, 'liso', 0x3b3b3e);
  caja(6.35, 13.8, 0, 0.16, ZR + 0.08, zs, 'concreto', 0x55565a);
  const sx = [6.35, 7.85, 9.35, 11.3, 12.2, 13.8];
  for (let i = 0; i < 5; i++) {
    const puerta = i === 3;
    ventana('frente', sx[i], sx[i + 1], puerta ? 0.16 : 0.18, 2.15, zs - 0.01,
      { vidrio: puerta ? 0x59646a : 0x465157, marco: puerta ? 0xa9acae : 0x28292b, grosor: puerta ? 0.09 : 0.06 });
    ventana('frente', sx[i], sx[i + 1], 2.15, 2.7, zs - 0.01, { vidrio: 0x333c41, marco: 0x28292b, grosor: 0.05 });
  }
  caja(11.42, 11.46, 0.9, 1.6, zs - 0.13, zs - 0.01, 'metal', 0xc4c6c8);
  aviso('frente', 8.05, 8.95, 0.5, 1.7, zs - 0.08, 'DUNKIN', { fondo: 0xd9588c, tinta: 0xffffff });

  // ---- side party walls: blank brick with exposed slab edges
  [3.3, 6.55, 9.25, 11.95, 14.4].forEach(function (y) {
    pano('izq', 1.5, ZB, y, y + 0.25, X0 - 0.01, 'concreto', 0x8d8780);
    pano('der', 1.0, ZB, y, y + 0.25, X1 + 0.01, 'concreto', 0x8d8780);
    pano('fondo', X0, X1, y, y + 0.25, ZB + 0.01, 'concreto', 0x8d8780);
  });

  // ---- back facade
  wins.forEach(function (w) {
    rejilla(0.9, 13.6, w[0], w[1], 4, 1, function (a0, a1, y0, y1) {
      ventana('fondo', a0, a1, y0, y1, ZB + 0.01, { vidrio: 0x66737a, marco: MARCO, nx: 3 });
    }, { margenX: 0.3, margenY: 0 });
  });
  pano('fondo', 6.2, 7.4, 0, 2.3, ZB + 0.015, 'metal', 0x4a3831);
  ventana('fondo', 1.2, 4.6, 1.1, 2.5, ZB + 0.01, { vidrio: 0x55626a, marco: MARCO, nx: 3 });
  ventana('fondo', 9.4, 12.8, 1.1, 2.5, ZB + 0.01, { vidrio: 0x55626a, marco: MARCO, nx: 3 });

  // ---- roof
  techo(X0, TB, ZL + REC, ZB, ROOF + 0.02, 'concreto', 0x7d7a76);
  techo(TB, X1, ZR + REC, ZB, ROOF + 0.02, 'concreto', 0x7d7a76);
  caja(X0, X0 + 0.2, ROOF, TOP, ZL + REC, ZB, 'ladrillo', BRICK);
  caja(X1 - 0.2, X1, ROOF, TOP, ZR + REC, ZB, 'ladrillo', BRICK);
  caja(X0 + 0.2, X1 - 0.2, ROOF, TOP, ZB - 0.2, ZB, 'ladrillo', BRICK);
  pano('fondo', 4.2, 5.1, ROOF, 16.0 - 0.1, 4.61, 'metal', 0x4b4d50);
  // skylight and rooftop equipment
  caja(6.2, 8.6, ROOF, 15.05, 12, 16, 'concreto', 0x8a8783);
  inclinado(6.2, 8.6, 15.06, 12, 15.4, 14, 'vidrio', 0x77868c);
  inclinado(6.2, 8.6, 15.4, 14, 15.06, 16, 'vidrio', 0x77868c);
  cuad([6.2, 15.05, 12], [6.2, 15.4, 14], [6.2, 15.05, 16], [6.2, 15.05, 14], 'metal', 0x55585a);
  cuad([8.6, 15.05, 12], [8.6, 15.4, 14], [8.6, 15.05, 16], [8.6, 15.05, 14], 'metal', 0x55585a);
  caja(10.6, 12.2, ROOF, 15.5, 19, 20.4, 'metal', 0x9a9d9e);
  caja(2, 3.6, ROOF, 15.6, 21, 22.6, 'concreto', 0x86837e);
}
