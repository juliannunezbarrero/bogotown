export const medidas = { ancho: 41.7, fondo: 15.2, alto: 26.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xc09a72, BANDA = 0x959b94, CREMA = 0xc9c09a, AZUL = 0x434a62, GRIS = 0xa3a5ab;
  const VID = 0x46525f, MARCO = 0x34363b, BAL = 0x9db4c2, TECHO = 0x8a8a86, CIELO = 0xaaa595;
  const B0 = 4.4, H = 2.85, N = 6, YT = B0 + H * N, YP = 22.5;
  const ZF = 0.1, ZR = 1.4, ZB = 15.0;

  // Horizontal rhythm, left to right: 'o' balcony, 'C' cream panel, 'A' blue panel
  const eA = [0, .15, .255, .405, .51, .665, .765, 1];
  const eB = [0, .10, .243, .345, .497, .602, 1];
  const mir = e => e.map(v => 1 - v).reverse();
  const derecha = [
    { e: eA, t: 'oCoCoAo' },
    { e: eA, t: 'oAoCoCo' },
    { e: eB, t: 'AoCoCo', d: .765 },
    { e: eB, t: 'CoCoAo', d: .765 },
    { e: eA, t: 'oCoCoAo' },
    { e: eA, t: 'oAoCoCo' }
  ];
  const izquierda = [
    { e: mir(eA), t: 'oAoCoAo' },
    { e: mir(eA), t: 'oCoAoCo' },
    { e: mir(eB), t: 'oCoAoC', d: .235 },
    { e: mir(eB), t: 'oCoCoA', d: .235 },
    { e: mir(eA), t: 'oAoCoCo' },
    { e: mir(eA), t: 'oCoAoCo' }
  ];

  function ala(der, filas){
    const x0 = der ? 24.8 : 0.8, x1 = der ? 40.95 : 16.95;
    const X = u => der ? x1 - u : x0 + u; // u = distance from the outer end
    const bx = (u0, u1, y0, y1, z0, z1, m, c) =>
      caja(Math.min(X(u0), X(u1)), Math.max(X(u0), X(u1)), y0, y1, z0, z1, m, c);
    const W = x1 - x0;
    const cara = der ? 'der' : 'izq', dentro = der ? 'izq' : 'der';
    const s = der ? 1 : -1;

    // volumes
    bx(0.5, W, 0, 3.5, 0.9, ZB, 'concreto', 0xb4b3ac);
    caja(x0, x1, 3.5, 3.7, ZF + 0.08, ZB, 'concreto', 0x85898a);
    caja(x0, x1, 3.7, B0, ZF, ZB, 'ladrillo', LAD);
    cuad([x0, 3.495, ZF], [x1, 3.495, ZF], [x1, 3.495, ZB], [x0, 3.495, ZB], 'liso', 0x9a9b98);
    bx(0.45, W, B0, 21.9, ZR, ZB, 'liso', CREMA);
    techo(x0 + .45, x1 - .45, ZR, ZB, 21.92, 'concreto', TECHO);

    // brick frame of the front
    bx(0, 1.5, B0, YP, ZF, ZR, 'ladrillo', LAD);
    bx(W - 0.45, W, B0, YP, ZF, ZR, 'ladrillo', LAD);
    pano(dentro, ZR, ZB, B0, 21.9, X(W) - s * 0.01, 'ladrillo', LAD);
    // inner, back parapets
    bx(W - 0.25, W, 21.9, YP, ZR, ZB, 'ladrillo', LAD);
    bx(0.45, W - 0.25, 21.9, YP, ZB - 0.25, ZB, 'ladrillo', LAD);

    const fa = der ? x0 + 0.45 : x0 + 1.5, fw = W - 1.95, fb = fa + fw;
    caja(fa, fb, YT, 21.85, ZF + .04, ZR, 'liso', BANDA);
    caja(fa, fb, 21.85, YP, ZF, ZR, 'ladrillo', LAD);
    cuad([fa, YT - .005, ZF + .04], [fb, YT - .005, ZF + .04], [fb, YT - .005, ZR], [fa, YT - .005, ZR], 'liso', CIELO);
    baranda('frente', x0 + .2, x1 - .2, YP, 0.3, { alto: 0.3, color: 0x6d7276, cada: 2 });

    filas.forEach((f, i) => {
      const b = B0 + i * H, y0 = b + 0.7, y1 = b + H;
      caja(fa, fb, b, y0, ZF + .04, ZR, 'liso', BANDA);
      if (i > 0) cuad([fa, b - .005, ZF + .04], [fb, b - .005, ZF + .04], [fb, b - .005, ZR], [fa, b - .005, ZR], 'liso', CIELO);
      const hueco = (a, c, k) => {
        const w = c - a, flip = (i + k) % 2 === 1;
        const v0 = flip ? a + w * .22 : a + .08, v1 = flip ? c - .08 : c - w * .22;
        ventana('frente', v0, v1, y0 + .02, y1 - .22, ZR, { vidrio: VID, marco: MARCO, nx: w > 2.6 ? 3 : 2, ny: 1, grosor: .06 });
        baranda('frente', a + .03, c - .03, y0, ZF + .12, { alto: 0.95, color: 0xa9b1b5, vidrio: BAL });
      };
      for (let k = 0; k < f.t.length; k++) {
        const a = fa + f.e[k] * fw, c = fa + f.e[k + 1] * fw;
        if (f.t[k] !== 'o') {
          caja(a, c, y0, y1, ZF + .02, ZR, 'liso', f.t[k] === 'A' ? AZUL : CREMA);
        } else if (f.d && f.d > f.e[k] && f.d < f.e[k + 1]) {
          const m = fa + f.d * fw;
          caja(m - .07, m + .07, y0, y1, ZF + .03, ZR, 'liso', AZUL);
          hueco(a, m - .07, k);
          hueco(m + .07, c, k + 1);
        } else hueco(a, c, k);
      }
    });

    // side facade: brick wall, recessed slot, painted section with windows, brick end
    bx(0, 0.45, B0, YP, ZR, 6, 'ladrillo', LAD);
    pano(cara, 6, 6.9, B0, 21.9, X(0.44), 'ladrillo', 0xa98763);
    bx(0.2, 0.45, 21.9, YP, 6, 6.9, 'ladrillo', LAD);
    bx(0.1, 0.45, B0, 22.3, 6.9, 14.1, 'liso', BANDA);
    bx(0, 0.45, B0, YP, 14.1, ZB, 'ladrillo', LAD);
    const pl = X(0.1);
    for (let i = 0; i < N; i++) {
      const b = B0 + i * H, y0 = b + .7, y1 = b + H - .1;
      ventana(cara, 6.15, 6.75, y0 + .2, y1 - .2, X(0.44), { vidrio: VID, marco: MARCO, ny: 2 });
      const d = i % 2 ? 0.45 : 0;
      ventana(cara, 7.05, 8.15 + d, y0, y1, pl, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
      pano(cara, 8.2 + d, 9.0 + d, y0, y1, pl + s * .015, 'liso', i % 3 === 0 ? AZUL : CREMA);
      ventana(cara, 9.05 + d, 11.35 + d, y0, y1, pl, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
      baranda(cara, 9.1 + d, 11.3 + d, y0, pl + s * .05, { alto: .9, color: 0xa9b1b5, vidrio: BAL });
      pano(cara, 11.4 + d, 12.25 + d, y0, y1, pl + s * .015, 'liso', i % 3 === 1 ? AZUL : CREMA);
      ventana(cara, 12.3 + d, 13.95, y0, y1, pl, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
    }

    // back facade
    for (let i = 0; i < N; i++) {
      const b = B0 + i * H;
      pano('fondo', x0 + .5, x1 - .5, b, b + .7, ZB + .015, 'liso', BANDA);
      rejilla(x0 + .9, x1 - .9, b + .8, b + H - .15, 5, 1, (a0, a1, y0, y1, k) => {
        ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
        if (k < 4) pano('fondo', a1 + .1, a1 + .9, b + .7, b + H, ZB + .02, 'liso', (i + k) % 3 === 0 ? AZUL : CREMA);
      }, { margenX: .5, margenY: 0 });
    }
    rejilla(x0 + .9, x1 - .9, 1.2, 3, 5, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: MARCO, nx: 2 }), { margenX: .6, margenY: 0 });

    // brick piers at ground floor corners
    bx(0, 1.5, 0, 3.5, ZF, 1.6, 'ladrillo', LAD);
    bx(0, 0.5, 0, 3.5, 13.8, ZB, 'ladrillo', LAD);
  }

  ala(false, izquierda);
  ala(true, derecha);

  // ---- central grey stair and lift core, set back ----
  const cx0 = 16.95, cx1 = 24.8, zc = 3.1, CT = 25.3;
  caja(cx0, cx1, 0, CT, zc, ZB, 'concreto', GRIS);
  techo(cx0 + .2, cx1 - .2, zc + .2, ZB - .2, CT + .01, 'concreto', TECHO);
  for (let i = 0; i < 7; i++) {
    const b = B0 + i * H;
    ventana('frente', 20.0, 22.2, b + .9, b + 2.6, zc, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
    ventana('frente', 22.6, 23.35, b + .9, b + 2.6, zc, { vidrio: VID, marco: MARCO, ny: 2 });
    ventana('fondo', 19.4, 22.2, b + .9, b + 2.4, ZB, { vidrio: VID, marco: MARCO, nx: 3 });
    if (i > 0) pano('frente', cx0, cx1, b + .3, b + .33, zc - .01, 'liso', 0x8f9197);
  }
  // rooftop lift tower
  caja(21.3, 23.6, CT, 26.8, 4.6, 7.6, 'concreto', 0xb0b1b3);
  caja(21.2, 23.7, 26.8, 26.93, 4.5, 7.7, 'concreto', 0x94969a);
  ventana('frente', 21.6, 23.3, CT + .35, 26.6, 4.6, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('der', 5.0, 7.2, CT + .4, 26.55, 23.6, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('izq', 5.0, 7.2, CT + .4, 26.55, 21.3, { vidrio: VID, marco: MARCO, nx: 2 });

  // main entrance and dark canopy
  ventana('frente', 17.4, 22.3, 0.05, 3.3, zc, { vidrio: 0x5b7285, marco: 0x2c2e32, nx: 5, ny: 2 });
  ventana('frente', 22.7, 24.4, 0.9, 3.0, zc, { vidrio: 0x5b7285, marco: 0x2c2e32, nx: 2 });
  caja(17.0, 23.6, 3.5, 3.72, 0.5, zc, 'metal', 0x25272b);
  cuad([17.0, 3.495, .5], [23.6, 3.495, .5], [23.6, 3.495, zc], [17.0, 3.495, zc], 'metal', 0x33363b);
  for (let k = 0; k < 9; k++) caja(17.2 + k * .77, 17.28 + k * .77, 3.72, 3.8, .5, zc, 'metal', 0x25272b);

  // ---- ground floor, left wing: tall glazed shopfronts ----
  const zg = 0.9, VS = 0x7f9bb0;
  rejilla(2.4, 16.8, 0.15, 3.35, 5, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) {
      pano('frente', a0, a1, 0, y1, zg - .02, 'metal', 0x77766f);
      for (let k = 1; k < 9; k++) pano('frente', a0, a1, k * .36, k * .36 + .04, zg - .03, 'metal', 0x55544f);
    } else ventana('frente', a0, a1, y0, y1, zg, { vidrio: VS, marco: 0x4a4d52, nx: 3, ny: 2 });
  }, { margenX: .2, margenY: 0 });
  for (let k = 1; k < 5; k++) {
    const x = 2.4 + k * 2.88;
    caja(x - .17, x + .17, 0, 3.5, .5, zg, 'concreto', 0xc3c3bf);
  }
  rejilla(2.2, 13.4, 0.5, 3.1, 4, 1, (a0, a1, y0, y1) =>
    ventana('izq', a0, a1, y0, y1, 1.3, { vidrio: VS, marco: 0x4a4d52, nx: 2, ny: 2 }), { margenX: .25, margenY: 0 });

  // ---- ground floor, right wing: CM10 Fitness and Domino's ----
  [[25.2, 27.1], [27.2, 29.1], [29.6, 30.7], [30.8, 32.6]].forEach((r, i) =>
    ventana('frente', r[0], r[1], i === 2 ? .05 : .15, 2.2, zg, { vidrio: i === 2 ? 0x2f353c : VS, marco: 0x3a3c40, nx: i === 2 ? 1 : 2 }));
  caja(29.2, 29.5, 0, 3.5, .62, zg, 'concreto', 0xa5a6a4);
  pano('frente', 25.1, 29.1, 3.05, 3.4, zg - .02, 'vidrio', 0x3b434c);
  pano('frente', 29.55, 32.7, 3.05, 3.4, zg - .02, 'liso', 0xa02a35);
  caja(25.1, 32.6, 2.2, 3.02, .5, zg, 'liso', 0x24222a);
  aviso('frente', 27.4, 28.85, 2.27, 2.95, .485, 'CM10', { fondo: 0x24222a, tinta: 0xd8414c });
  aviso('frente', 28.85, 30.7, 2.27, 2.95, .485, 'FITNESS', { fondo: 0x24222a, tinta: 0xf4f4f4 });
  caja(32.75, 33.1, 0, 3.5, .5, zg, 'concreto', 0xa5a6a4);

  const DB = 0x1f4c9c, DR = 0xd8283c;
  ventana('frente', 33.2, 35.2, .15, 2.1, zg, { vidrio: VS, marco: 0x3a3c40, nx: 2 });
  ventana('frente', 35.3, 37.2, .05, 2.1, zg, { vidrio: VS, marco: 0x3a3c40, nx: 2 });
  ventana('frente', 37.3, 39.3, .15, 2.1, zg, { vidrio: VS, marco: 0x3a3c40, nx: 2 });
  caja(33.2, 39.4, 2.1, 3.35, .5, zg, 'liso', DB);
  aviso('frente', 34.9, 38.9, 2.25, 3.2, .485, "Domino's", { fondo: DB, tinta: 0xffffff });
  // tilted domino logo, front
  const rombo = (cx, cy, r, z, c) =>
    cuad([cx - r, cy, z], [cx, cy - r, z], [cx + r, cy, z], [cx, cy + r, z], 'liso', c);
  rombo(34.2, 2.72, .5, .485, 0xffffff);
  rombo(34.06, 2.86, .25, .475, DR);
  rombo(34.35, 2.57, .25, .475, 0x0f6aa8);
  rombo(34.06, 2.86, .06, .465, 0xffffff);
  rombo(34.27, 2.49, .05, .465, 0xffffff);
  rombo(34.43, 2.65, .05, .465, 0xffffff);

  // right side of the Domino's shop
  const xs = 40.45;
  rejilla(1.7, 13.7, .15, 2.1, 5, 1, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, xs, { vidrio: VS, marco: 0x3a3c40, nx: 2 }), { margenX: .12, margenY: 0 });
  caja(xs, 40.75, 2.1, 3.35, 1.7, 12.6, 'liso', DB);
  aviso('der', 4.6, 9.6, 2.25, 3.2, 40.765, "Domino's", { fondo: DB, tinta: 0xffffff });
  const romboS = (cz, cy, r, x, c) =>
    cuad([x, cy, cz - r], [x, cy - r, cz], [x, cy, cz + r], [x, cy + r, cz], 'liso', c);
  romboS(3.9, 2.72, .5, 40.765, 0xffffff);
  romboS(3.76, 2.86, .25, 40.775, DR);
  romboS(4.05, 2.57, .25, 40.775, 0x0f6aa8);
  romboS(3.76, 2.86, .06, 40.785, 0xffffff);
  romboS(3.97, 2.49, .05, 40.785, 0xffffff);
  romboS(4.13, 2.65, .05, 40.785, 0xffffff);

  // roof terrace balustrade on the left wing
  baranda('frente', 8.5, 16.6, 21.9, 1.9, { alto: 1.5, color: 0xe6e9ea, vidrio: 0xc4d6df });
  baranda('der', 1.9, 9, 21.9, 16.6, { alto: 1.5, color: 0xe6e9ea, vidrio: 0xc4d6df });
  // low roof plant
  caja(29, 31.5, 21.9, 22.9, 8, 10.5, 'concreto', 0x9a9b98);
  caja(5, 7, 21.9, 22.8, 9, 11, 'concreto', 0x9a9b98);
}
