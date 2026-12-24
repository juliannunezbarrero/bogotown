export const medidas = { ancho: 46.4, fondo: 23.2, alto: 32.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xc27c5a, BRD = 0xa9654a, GREEN = 0xc2cfb3, WHITE = 0xdcdfd6;
  const FR = 0xd6d9d9, SOF = 0xd3cfc4, JOINT = 0x94a18a, DARK = 0x3a3a3c;
  const Y0 = 2.8, H = 2.6, N = 10, YR = Y0 + H * N, YP = YR + 0.9;
  const glass = [0x5d6c79, 0xc4cbcd, 0x8b979f, 0xd3d6d4, 0x46535f];
  const g = (i, k) => glass[(i * 3 + k * 2 + ((i * k) % 3)) % 5];

  // horizontal underside
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  // cheap flat window: light frame, glass and centre mullion
  const flatWin = (cara, a0, a1, y0, y1, p, c) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const m = (a0 + a1) / 2;
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'metal', FR);
    pano(cara, a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, p + s * 0.04, 'vidrio', c);
    pano(cara, m - 0.035, m + 0.035, y0 + 0.07, y1 - 0.07, p + s * 0.06, 'metal', FR);
  };

  // ---------- MASSING: the facade steps back towards the right ----------
  // [x0, x1, front z, back z]
  const B = [
    [1.3, 10.2, 0.1, 22.9],
    [10.2, 13.4, 2.0, 22.9],
    [13.4, 16.4, 0.9, 22.9],
    [16.4, 19.3, 1.5, 22.9],
    [19.3, 22.4, 3.0, 22.9],
    [22.4, 23.2, 1.6, 22.9],
    [23.2, 29.0, 2.5, 22.9],
    [29.0, 32.6, 4.2, 20.5],
    [32.6, 33.6, 2.6, 20.5],
    [33.6, 37.0, 4.9, 20.5],
    [37.0, 40.6, 4.9, 20.5],
    [40.6, 46.3, 3.9, 20.5]
  ];
  B.forEach((b, i) => {
    const [x0, x1, f, k] = b;
    const bx0 = i === 0 ? 1.8 : x0, bx1 = i === B.length - 1 ? 45.9 : x1;
    caja(bx0, bx1, 0, Y0, f + 0.5, k, 'ladrillo', BRD);
    caja(x0, x1, Y0, YR, f, k, 'ladrillo', BR);
    soffit(x0, x1, f, f + 0.5, Y0, 0x77706a);
    techo(x0, x1, f, k, YR + 0.02, 'concreto', 0x9a958c);
    caja(x0, x1, YR, YP, f, f + 0.25, 'ladrillo', BR);
    caja(x0, x1, YR, YP, k - 0.25, k, 'ladrillo', BR);
    if (i > 0) {
      const pf = B[i - 1][2];
      if (Math.abs(pf - f) > 0.05) {
        const lo = Math.min(pf, f), hi = Math.max(pf, f);
        const xa = pf < f ? x0 - 0.25 : x0;
        caja(xa, xa + 0.25, YR, YP, lo + 0.25, hi + 0.25, 'ladrillo', BR);
      }
    }
  });
  soffit(1.3, 1.8, 0.1, 22.9, Y0, 0x77706a);
  soffit(45.9, 46.3, 3.9, 20.5, Y0, 0x77706a);
  caja(1.3, 1.55, YR, YP, 0.35, 22.65, 'ladrillo', BR);
  caja(46.05, 46.3, YR, YP, 4.15, 20.25, 'ladrillo', BR);
  caja(28.75, 29.0, YR, YP, 20.25, 22.65, 'ladrillo', BR);

  // Louvre-window block: interrupted by terraces on the 6th and top floors
  const LX0 = 37.0, LX1 = 40.6, LF = 3.3;
  caja(LX0, LX1, Y0, Y0 + 5 * H, LF, 4.9, 'ladrillo', BR);
  soffit(LX0, LX1, LF, 4.9, Y0, 0x77706a);
  caja(LX0, LX1, Y0 + 6 * H, Y0 + 9 * H, LF, 4.9, 'ladrillo', BR);
  soffit(LX0, LX1, LF, 4.9, Y0 + 6 * H, SOF);

  // Left side projecting masses
  caja(0.4, 1.3, 0, YP + 0.2, 6.8, 10.4, 'ladrillo', BR);
  caja(1.3, 1.8, 0, Y0, 6.8, 10.4, 'ladrillo', BRD);
  caja(0.9, 1.3, Y0, YP, 16.4, 19.6, 'ladrillo', BR);
  soffit(0.9, 1.3, 16.4, 19.6, Y0, 0x77706a);

  // Rooftop machine room and stair
  caja(14, 20, YR, 32.1, 10, 15.5, 'ladrillo', BR);
  techo(13.9, 20.1, 9.9, 15.6, 32.15, 'concreto', 0x9a958c);
  caja(33, 36.5, YR, 31.2, 10.5, 14.5, 'ladrillo', BR);
  pano('frente', 16, 17, YR + 0.05, YR + 2.1, 9.97, 'metal', 0x7b7f80);

  // ---------- REPEATED ELEMENTS ----------
  // two windows joined by a pale green panel
  const pair = (x, y, p, i, k) => {
    const a = y + 0.85, b = y + 2.2;
    ventana('frente', x, x + 1.5, a, b, p, { vidrio: g(i, k), marco: FR, grosor: 0.06, nx: 2, ny: 1 });
    pano('frente', x + 1.5, x + 2.8, a, b, p - 0.03, 'liso', GREEN);
    pano('frente', x + 1.5, x + 2.8, a + 0.44, a + 0.47, p - 0.04, 'liso', JOINT);
    pano('frente', x + 1.5, x + 2.8, a + 0.89, a + 0.92, p - 0.04, 'liso', JOINT);
    ventana('frente', x + 2.8, x + 4.25, a, b, p, { vidrio: g(i, k + 1), marco: FR, grosor: 0.06, nx: 2, ny: 1 });
  };
  // tall window with a low fixed strip
  const tall = (x0, x1, y, p, i, k) => {
    ventana('frente', x0, x1, y + 0.8, y + 2.2, p, { vidrio: g(i, k), marco: FR, grosor: 0.06, nx: 2, ny: 1 });
    pano('frente', x0, x1, y + 0.42, y + 0.8, p - 0.03, 'metal', FR);
    pano('frente', x0 + 0.06, x1 - 0.06, y + 0.48, y + 0.77, p - 0.05, 'vidrio', 0x7d8b94);
  };
  // balcony on the main facade
  const balF = (x0, x1, zf, zw, y, i, c) => {
    caja(x0, x1, y - 0.25, y + 0.5, zf, zw, i === 0 ? 'ladrillo' : 'liso', c);
    soffit(x0, x1, zf, zw, y - 0.26, SOF);
    baranda('frente', x0 + 0.03, x1 - 0.03, y + 0.5, zf + 0.06, { alto: 0.55, color: 0xb9bdbe, vidrio: 0x9fb0b5 });
    pano('der', zf + 0.08, zf + 0.7, y + 0.5, y + 1.02, x1 - 0.04, 'vidrio', 0x9fb0b5);
    flatWin('frente', x0 + 0.75, x1 - 0.3, y + 0.5, y + 2.2, zw, g(i, Math.round(x0)));
  };
  // balcony on the left side
  const balL = (z0, z1, y, i, k) => {
    caja(0.12, 1.3, y - 0.25, y + 0.5, z0, z1, i === 0 ? 'ladrillo' : 'liso', i === 0 ? BR : WHITE);
    soffit(0.12, 1.3, z0, z1, y - 0.26, SOF);
    baranda('izq', z0 + 0.03, z1 - 0.03, y + 0.5, 0.18, { alto: 0.55, color: 0xb9bdbe, vidrio: 0x9fb0b5 });
    pano('frente', 0.2, 1.3, y + 0.5, y + 1.02, z0 + 0.05, 'vidrio', 0x9fb0b5);
    pano('fondo', 0.2, 1.3, y + 0.5, y + 1.02, z1 - 0.05, 'vidrio', 0x9fb0b5);
    flatWin('izq', z0 + 0.35, z1 - 0.35, y + 0.5, y + 2.2, 1.3, g(i, k));
  };

  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    const c = i === 0 ? BR : GREEN;

    // --- main facade, left to right ---
    tall(3.0, 4.65, y, 0.1, i, 0);
    pair(5.6, y, 0.1, i, 1);
    balF(10.2, 13.4, 0.35, 2.0, y, i, c);
    tall(13.9, 15.4, y, 0.9, i, 3);
    tall(17.2, 18.5, y, 1.5, i, 4);
    balF(19.3, 22.4, 1.35, 3.0, y, i, c);
    pair(23.8, y, 2.5, i, 2);
    balF(29.0, 32.6, 2.65, 4.2, y, i, c);

    if (i === 5 || i === 9) {
      // wide terrace joining balcony and louvre bays
      if (i === 5) {
        caja(33.6, 37.0, y - 0.25, y + 0.35, LF, 4.9, 'ladrillo', BR);
        soffit(33.6, 37.0, LF, 4.9, y - 0.26, SOF);
        caja(37.0, 40.6, y, y + 0.35, LF, LF + 0.2, 'ladrillo', BR);
      } else {
        caja(33.6, 37.0, y - 0.25, y + 0.35, LF, 4.9, 'liso', GREEN);
        soffit(33.6, 37.0, LF, 4.9, y - 0.26, SOF);
        caja(37.0, 40.6, y, y + 0.35, LF, LF + 0.2, 'ladrillo', BR);
      }
      baranda('frente', 33.63, 40.57, y + 0.35, LF + 0.07, { alto: 0.7, color: 0xc4c8c9, vidrio: 0x9fb0b5 });
      flatWin('frente', 34.3, 36.7, y + 0.35, y + 2.2, 4.9, 0x5d6c79);
      flatWin('frente', 37.6, 40.0, y + 0.1, y + 2.2, 4.9, 0x46535f);
    } else {
      balF(33.6, 37.0, 3.35, 4.9, y, i, c);
      // small window with ventilation louvre above
      ventana('frente', 38.1, 39.45, y + 0.65, y + 1.75, LF, { vidrio: g(i, 0), marco: 0xe6e8e8, grosor: 0.07, nx: 1, ny: 2 });
      pano('frente', 38.1, 39.45, y + 1.75, y + 2.25, LF - 0.05, 'metal', 0xe6e8e8);
      for (let q = 0; q < 4; q++)
        pano('frente', 38.17, 39.38, y + 1.81 + q * 0.105, y + 1.86 + q * 0.105, LF - 0.06, 'liso', 0x5c6163);
      pano('frente', 39.25, 39.5, y + 0.12, y + 0.37, LF - 0.02, 'liso', 0x8a5b42);
    }
    pair(40.75, y, 3.9, i, 3);

    // drain spouts on the pier side
    if (i > 0) caja(33.6, 33.85, y - 0.45, y - 0.37, 3.0, 3.08, 'metal', 0x6d6a66);

    // --- left side ---
    balL(0.9, 4.2, y, i, 1);
    ventana('izq', 4.8, 6.2, y + 0.75, y + 2.2, 1.3, { vidrio: g(i, 2), marco: FR, grosor: 0.06, nx: 2, ny: 1 });
    ventana('izq', 8.8, 10.0, y + 0.75, y + 2.1, 0.4, { vidrio: 0x56646f, marco: FR, grosor: 0.06, nx: 1, ny: 2 });
    pano('izq', 8.8, 10.0, y + 2.1, y + H, 0.37, 'liso', GREEN);
    pano('izq', 8.8, 10.0, y, y + 0.75, 0.37, 'liso', GREEN);
    balL(10.6, 16.1, y, i, 3);
    ventana('izq', 16.6, 17.7, y + 0.75, y + 2.1, 0.9, { vidrio: 0x56646f, marco: FR, grosor: 0.06, nx: 1, ny: 2 });
    pano('izq', 16.6, 17.7, y + 2.1, y + H, 0.87, 'liso', GREEN);
    pano('izq', 16.6, 17.7, y, y + 0.75, 0.87, 'liso', GREEN);
    flatWin('izq', 18.3, 19.2, y + 0.85, y + 2.1, 0.9, g(i, 4));
    balL(19.9, 22.7, y, i, 0);

    // --- back (inferred, same rhythm) ---
    const back = [[3, 4.6], [6.5, 8], [9.3, 10.8], [13.5, 15.5], [18, 19.5], [21, 22.5], [25.5, 27.2]];
    back.forEach((w, k) => flatWin('fondo', w[0], w[1], y + 0.8, y + 2.2, 22.9, g(i, k)));
    pano('fondo', 8, 9.3, y + 0.8, y + 2.2, 22.93, 'liso', GREEN);
    pano('fondo', 19.5, 21, y + 0.8, y + 2.2, 22.93, 'liso', GREEN);
    const back2 = [[30.5, 32], [34, 36], [38.5, 40], [41.3, 42.8]];
    back2.forEach((w, k) => flatWin('fondo', w[0], w[1], y + 0.8, y + 2.2, 20.5, g(i, k + 2)));
    pano('fondo', 40, 41.3, y + 0.8, y + 2.2, 20.53, 'liso', GREEN);

    // --- right side (inferred: mostly blank brick) ---
    flatWin('der', 9, 10.3, y + 0.85, y + 2.2, 46.3, g(i, 1));
    flatWin('der', 14.5, 15.8, y + 0.85, y + 2.2, 46.3, g(i, 3));
  }

  // ---------- GROUND FLOOR ----------
  // semi-hidden parking level behind the hedge: ventilation openings
  [[3, 9, 0.6], [23.8, 28.4, 3.0], [41.3, 45.3, 4.4]].forEach(r => {
    rejilla(r[0], r[1], 1.5, 2.4, 3, 1, (a0, a1, y0, y1) => {
      pano('frente', a0, a1, y0, y1, r[2] - 0.02, 'liso', DARK);
      for (let q = 1; q < 4; q++)
        pano('frente', a0, a1, y0 + q * 0.22, y0 + q * 0.22 + 0.04, r[2] - 0.04, 'metal', 0x8b8f90);
    }, { margenX: 0.2, margenY: 0 });
  });

  // left side: glazed lobby, entrance and garage gate
  ventana('izq', 1.4, 6.2, 0.4, 2.4, 1.8, { vidrio: 0x5d6c79, marco: 0x8b8f90, nx: 4, ny: 1 });
  ventana('izq', 11.0, 13.4, 0.05, 2.35, 1.8, { vidrio: 0x46535f, marco: 0x55585a, nx: 2, ny: 1 });
  pano('izq', 16.2, 20.2, 0.02, 2.4, 1.77, 'liso', 0x29292b);
  for (let q = 0; q <= 16; q++)
    pano('izq', 16.2 + q * 0.245, 16.27 + q * 0.245, 0.02, 2.4, 1.74, 'metal', 0x5a4b40);
  pano('izq', 16.2, 20.2, 1.18, 1.26, 1.73, 'metal', 0x5a4b40);
  aviso('izq', 13.8, 15.8, 0.9, 1.5, 1.76, 'Scala 21', { fondo: 0x252525, tinta: 0xf0ede4 });

  // back and right service doors
  pano('fondo', 12, 13.1, 0.02, 2.2, 22.93, 'metal', 0x7b7f80);
  pano('der', 11, 12, 0.02, 2.2, 45.93, 'metal', 0x7b7f80);
}
