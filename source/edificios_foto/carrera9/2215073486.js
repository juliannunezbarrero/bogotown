export const medidas = { ancho: 34, fondo: 15.9, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 34, H = 2.4, RIDGE = 13.5;
  const BRICK = 0xb86f50, BRICK2 = 0xad6547, GRIS = 0x7f7969, OLIVA = 0x85815f;
  const BLANCO = 0xe2dfd8, TEJA = 0x8f8d87, MARCO = 0x9a978f, HIERRO = 0x2b2b2b;
  const ZB = 15.7, zi0 = 6.4, zi1 = 9.4, XL = 0.06, XR = 33.94, CI = 3.5, CD = 30.5;
  const vid = { d: 0x2c3238, l: 0xc3c8ca, b: 0xb9ab8c, c: 0x8f959a, p: 0x8d8aa8, a: 0x34375f, g: 0x3a3f42 };

  // ---------- main volumes ----------
  caja(XL, XR, 0, 12.2, 0.6, zi0, 'concreto', GRIS);
  caja(XL, XR, 0, 12.0, zi1, ZB - 0.6, 'concreto', GRIS);
  caja(CI, CD, 0, 13.3, zi0 - 0.1, zi1 + 0.1, 'concreto', 0x77715f);

  // window columns of one half (17 m module)
  const normales = [[1.5, 2.6, 0], [3.3, 4.45, 1], [12.05, 13.15, 4], [13.9, 15.05, 5]];
  const balcones = [[5.85, 7.55, 2], [8.85, 10.55, 3]];
  // curtains and glass per storey, ground floor first
  const patron = [
    'glgllglllggl',
    'dbccdddcdlll',
    'dddbpllcllaa',
    'lcldcldbddll',
    'dldddllldddl'
  ];

  function fachada(back) {
    const cara = back ? 'fondo' : 'frente';
    const eave = back ? 12.1 : 12.3;
    const Z = d => back ? ZB - d : d;
    const b = (x0, x1, y0, y1, d0, d1, m, c) =>
      caja(x0, x1, y0, y1, Math.min(Z(d0), Z(d1)), Math.max(Z(d0), Z(d1)), m, c);

    // projecting brick bodies on both sides of the recessed bays
    b(0.08, 5.6, 0, eave, 0, 0.62, 'ladrillo', BRICK);
    b(11, 22.6, 0, eave, 0, 0.62, 'ladrillo', BRICK);
    b(28, 33.92, 0, eave, 0, 0.62, 'ladrillo', BRICK);

    for (let m = 0; m < 2; m++) {
      const o = m * 17;
      // recessed bay with olive top storey
      pano(cara, 5.6 + o, 11 + o, 0, 9.75, Z(0.57), 'ladrillo', BRICK2);
      b(5.6 + o, 11 + o, 9.7, eave, 0.15, 0.62, 'concreto', OLIVA);

      for (let i = 0; i < 5; i++) {
        const y = i * H;
        for (const [a0, a1, k] of normales) {
          const t = patron[i][k + m * 6];
          let d = 0;
          if (i === 3) {
            b(a0 - 0.17, a1 + 0.17, y + 0.78, y + 2.42, -0.04, 0.02, 'concreto', OLIVA);
            d = -0.04;
          }
          ventana(cara, a0, a1, y + 0.95, y + 2.25, Z(d), {
            vidrio: vid[t], marco: t === 'g' ? BLANCO : MARCO,
            grosor: 0.06, saliente: 0.05, nx: t === 'g' ? 5 : 2, ny: t === 'g' ? 2 : 1
          });
        }
        for (const [a0, a1, k] of balcones) {
          const t = patron[i][k + m * 6];
          const d = i === 4 ? 0.15 : 0.57;
          ventana(cara, a0 + o, a1 + o, y + 0.55, y + 2.25, Z(d), {
            vidrio: vid[t], marco: t === 'g' ? BLANCO : MARCO,
            grosor: 0.06, saliente: 0.05, nx: t === 'g' ? 5 : 2, ny: t === 'g' ? 2 : 1
          });
          b(a0 + o - 0.08, a1 + o + 0.08, y + 0.42, y + 0.5, d - 0.2, d + 0.02, 'concreto', 0x6f6a5c);
          baranda(cara, a0 + o - 0.05, a1 + o + 0.05, y + 0.5, Z(d - 0.16), { alto: 0.55, color: HIERRO, cada: 0.2 });
        }
      }
    }

    // white downpipes
    for (const x of [0, 5.48, 16.85, 28.0, 33.88])
      b(x, x + 0.12, 0, eave, -0.09, 0.1, 'liso', BLANCO);
    // eave gutter
    b(0, W, eave - 0.06, eave + 0.1, -0.1, 0.1, 'liso', BLANCO);

    // sloped roof rising to the middle of the block
    const zr = back ? zi1 : zi0, ye = eave + 0.1, yr = RIDGE + 0.05;
    cuad([0, ye, Z(-0.1)], [W, ye, Z(-0.1)], [W, yr, zr], [0, yr, zr], 'concreto', TEJA);
    pano(back ? 'frente' : 'fondo', XL, XR, 11.9, yr, zr, 'concreto', GRIS);

    // gable side walls and their pale rake trim
    for (const der of [false, true]) {
      const x = der ? XR : XL, xt = der ? W : 0, c = der ? 'der' : 'izq';
      pano(c, Math.min(Z(0), Z(0.62)), Math.max(Z(0), Z(0.62)), 0, 11.95, x, 'concreto', GRIS);
      cuad([x, 11.95, Z(0)], [x, 11.95, zr], [x, yr, zr], [x, ye, Z(0)], 'concreto', GRIS);
      cuad([xt, ye - 0.16, Z(-0.1)], [xt, yr - 0.16, zr], [xt, yr, zr], [xt, ye, Z(-0.1)], 'liso', 0xc9c6bd);

      // oblique return into the side notch
      const zo = back ? 8.8 : 7.1, xi = der ? CD : CI;
      const zn = back ? zr - 0.02 : zr + 0.02;
      pano(c, Math.min(zr, zo), Math.max(zr, zo), 0, yr, x, 'concreto', GRIS);
      cuad([x, 0, zo], [xi, 0, zn], [xi, yr, zn], [x, yr, zo], 'concreto', GRIS);
      cuad([x, yr, zr], [xi, yr, zr], [xi, yr, zn], [x, yr, zo], 'concreto', TEJA);

      // narrow side windows plus the small bathroom one
      const Zs = d => back ? 15.8 - d : d;
      const vs = (d0, d1, y0, y1, col, nx, ny) =>
        ventana(c, Math.min(Zs(d0), Zs(d1)), Math.max(Zs(d0), Zs(d1)), y0, y1, x,
          { vidrio: col, marco: 0xd2cec4, grosor: 0.05, saliente: 0.05, nx, ny });
      for (let i = 0; i < 5; i++) {
        const y = i * H;
        vs(4.9, 5.45, y + 0.85, y + 2.25, (i % 2) ? 0xaeb3b3 : 0x4a5052, 1, 2);
        vs(2.85, 3.4, y + 0.85, y + 2.25, (i % 3 === 1) ? 0x2c3238 : 0x9da3a4, 1, 2);
        vs(3.5, 4.05, y + 1.75, y + 2.25, 0x596064, 1, 1);
      }
    }
  }
  fachada(false);
  fachada(true);

  // ---------- recessed stair core seen in the side notches ----------
  for (const der of [false, true]) {
    const c = der ? 'der' : 'izq', x = der ? CD : CI;
    for (let i = 0; i < 5; i++) {
      const y = i * H;
      if (i === 0) {
        pano(c, 7.3, 8.5, 0, 2.15, der ? x + 0.03 : x - 0.03, 'metal', 0x4a4d4e);
      } else {
        ventana(c, 7.1, 8.7, y + 0.95, y + 2.2, x, { vidrio: 0x24292d, marco: 0xa8a498, grosor: 0.06, saliente: 0.05, nx: 2 });
      }
      caja(der ? x - 0.02 : x - 0.25, der ? x + 0.25 : x + 0.02, y + 2.3, y + 2.45, 6.95, 8.85, 'concreto', 0x99937f);
    }
  }

  // ---------- roof: stair and tank housings ----------
  for (const [a, b] of [[3.9, 9.7], [20.4, 26.6]]) {
    caja(a, b, 12.6, 14.4, 5.5, 10.2, 'concreto', 0x6d695c);
    caja(a - 0.15, b + 0.15, 14.4, 14.58, 5.3, 10.4, 'concreto', 0x8b8778);
    for (let k = 0; k < 4; k++) {
      const x = a + 0.5 + k * 1.3;
      pano('frente', x, x + 0.9, 13.75, 14.2, 5.48, 'liso', 0x3b3a35);
    }
  }
  // satellite dishes on the housings
  for (const [x, col] of [[9.3, 0x4b4d50], [26.1, 0x4f7fa8]]) {
    caja(x - 0.03, x + 0.03, 14.5, 15.0, 5.6, 5.66, 'metal', 0x555555);
    cuad([x - 0.33, 14.95, 5.59], [x, 14.65, 5.52], [x + 0.33, 14.95, 5.59], [x, 15.25, 5.7], 'metal', col);
  }
  // gooseneck vent pipes near the front and back eaves
  for (const x of [1.0, 3.9, 11.6, 14.6, 15.9, 18.4, 27.4, 30.6]) {
    caja(x, x + 0.09, 12.3, 13.1, 0.9, 0.99, 'metal', 0x8f8f8c);
    caja(x - 0.2, x + 0.09, 13.02, 13.11, 0.9, 0.99, 'metal', 0x8f8f8c);
    caja(x, x + 0.09, 12.1, 12.95, 14.7, 14.79, 'metal', 0x8f8f8c);
  }
}
