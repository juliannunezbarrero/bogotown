export const medidas = { ancho: 38.7, fondo: 30.3, alto: 26.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WALL = 0x9b9991, WALL2 = 0x858279, JOINT = 0x77756f, BAND = 0x64656b, DARK = 0x2b2d30;
  const MARCO = 0x2c2f33, BALC = 0x89857b, ROOF = 0x7d7c78, RAIL = 0xa9bcc0;
  const GL = [0x7f929c, 0xbcc3c3, 0x5f707a, 0x94a4ab, 0xcdd0cc];
  const H = 3.0, Y1 = 3.8, TOP = 25.6, ZB = 1.5, ZF = 14;
  const X0 = 0.1, X1 = 38.6, CL = 18.2, CR = 20.8;
  const fl = i => Y1 + i * H; // i = 0 is the 2nd storey, 6 is the top one

  // ---------- main volumes ----------
  caja(X0, 9.6, 0, 21.8, ZB, ZF, 'concreto', BALC);
  caja(9.6, CL, 0, 25, ZB, ZF, 'concreto', BALC);
  caja(CR, X1, 0, 25, ZB, ZF, 'concreto', BALC);
  caja(CL, CR, 0, 24.6, 2.6, ZF, 'concreto', WALL2);
  caja(CL, CR, 0, 3.8, ZB, 2.6, 'concreto', WALL2);
  caja(5, 34, 0, 24.6, ZF, 24, 'concreto', WALL);
  caja(9, 30, 0, 3.6, 24, 30.2, 'concreto', WALL2);

  // front layer, 1.5 m thick, open at the balconies
  const muro = (a, b, top) => caja(a, b, 3.6, top, 0, ZB, 'concreto', WALL);
  muro(X0, 6, 21.8);
  muro(8.7, 9.6, 21.8);
  muro(12.2, CL, TOP);
  muro(CR, 26.5, TOP);
  muro(29.1, 29.8, TOP);
  muro(32.5, X1, TOP);

  // ---------- balconies ----------
  const balcones = (b0, b1, n, k) => {
    for (let i = 0; i < n; i++) {
      const f = fl(i);
      caja(b0, b1, i === 0 ? 3.6 : f - 0.45, f + 0.08, 0, ZB, 'concreto', WALL2);
      ventana('frente', b0 + 0.2, b1 - 0.55, f + 0.1, f + 2.35, ZB,
        {vidrio: GL[(i * 2 + k) % 3 === 1 ? 3 : 2], marco: MARCO, nx: 2, ny: 1});
      baranda('frente', b0, b1, f + 0.08, 0.1, {alto: 0.95, color: 0x4a4e52, vidrio: RAIL});
    }
    const t = fl(n);
    caja(b0, b1, t - 0.45, n === 7 ? TOP : t + 0.08, 0, ZB, 'concreto', WALL);
  };
  balcones(6, 8.7, 6, 0);
  balcones(9.6, 12.2, 7, 1);
  balcones(26.5, 29.1, 7, 2);
  balcones(29.8, 32.5, 7, 0);

  // ---------- punched windows and panel joints ----------
  const paredes = [
    {a: X0, b: 6, w: [[1.4, 3.1], [3.9, 5.2]], par: 1, n: 6},
    {a: 12.2, b: CL, w: [[13, 14.4], [15.2, 16.6]], par: 0, n: 7},
    {a: CR, b: 26.5, w: [[21.9, 23.5], [24.3, 25.6]], par: 0, n: 7},
    {a: 32.5, b: X1, w: [[33.4, 34.8], [35.6, 37.0]], par: 1, n: 7}
  ];
  paredes.forEach((p, q) => {
    for (let i = 0; i < p.n; i++) {
      const f = fl(i), alta = i % 2 === 0 && (i / 2) % 2 === p.par;
      const y0 = f + (alta ? 0.25 : 0.65), y1 = f + 2.4;
      p.w.forEach((w, j) => {
        ventana('frente', w[0], w[1], y0, y1, 0,
          {vidrio: GL[(i * 3 + j * 2 + q) % 5], marco: MARCO});
        const m = w[0] + (w[1] - w[0]) * 0.74;
        caja(m - 0.035, m + 0.035, y0, y1, -0.06, 0, 'metal', MARCO);
        if (alta) caja(w[0], w[1], f + 0.98, f + 1.05, -0.06, 0, 'metal', MARCO);
      });
      for (let k = 0; k < 5; k++) {
        const y = f + 0.6 * k;
        const junta = (a, b) => pano('frente', a, b, y, y + 0.03, -0.012, 'liso', JOINT);
        if (y + 0.03 > y0 && y < y1) {
          junta(p.a, p.w[0][0]);
          junta(p.w[0][1], p.w[1][0]);
          junta(p.w[1][1], p.b);
        } else junta(p.a, p.b);
      }
    }
  });

  // ---------- projecting dark frames, alternating every two storeys ----------
  const marco = (a, b, i) => {
    const f = fl(i), lo = f - 0.35, hi = f + 3.15, z = -0.35;
    caja(a, b, lo, f + 0.15, z, 0.02, 'liso', BAND);
    caja(a, b, f + 2.65, hi, z, 0.02, 'liso', BAND);
    caja(a, a + 0.5, f + 0.15, f + 2.65, z, 0.02, 'liso', BAND);
    caja(b - 0.5, b, f + 0.15, f + 2.65, z, 0.02, 'liso', BAND);
  };
  marco(5.4, CL, 0);
  marco(0, 12.7, 2);
  marco(5.4, CL, 4);
  marco(CR, 33.1, 0);
  marco(25.95, 38.7, 2);
  marco(CR, 33.1, 4);
  marco(25.95, 38.7, 6);
  // base edge of the overhang
  caja(0, CL, 3.45, 3.75, -0.08, ZB, 'liso', 0x74757a);
  caja(CR, 38.7, 3.45, 3.75, -0.08, ZB, 'liso', 0x74757a);

  // ---------- open terrace at the top left ----------
  caja(0, 9.6, 21.4, 21.95, -0.35, 0.02, 'liso', BAND);
  techo(X0, 9.6, 0, 5, 21.9, 'concreto', ROOF);
  caja(0, 9.6, 24.9, TOP, -0.35, 0.35, 'liso', BAND);
  caja(0, 0.6, 21.8, 24.9, -0.35, 0.35, 'liso', BAND);
  caja(9.0, 9.6, 21.8, TOP, -0.35, ZB, 'liso', BAND);
  caja(0, 0.4, 24.9, TOP, 0.35, 5.3, 'liso', BAND);
  caja(0, 0.4, 21.8, 24.9, 4.9, 5.3, 'liso', BAND);
  caja(X0, 9.6, 21.8, 24.0, 5.2, ZF, 'concreto', WALL2);
  ventana('frente', 0.7, 9.3, 21.95, 23.8, 5.2, {vidrio: GL[3], marco: MARCO, nx: 6});
  baranda('frente', 0.6, 9.0, 21.95, -0.1, {alto: 1.05, color: 0x4a4e52, vidrio: RAIL});
  caja(4.4, 4.5, 21.8, 23.0, -0.14, -0.04, 'metal', 0x4a4e52);

  // ---------- central recess with its small balconies ----------
  for (let i = 0; i < 7; i++) {
    const f = fl(i);
    caja(CL, CR, f - 0.3, f + 0.08, 1.0, 2.6, 'concreto', WALL2);
    ventana('frente', 18.3, 19.38, f + 0.1, f + 2.4, 2.6, {vidrio: GL[(i + 2) % 4], marco: MARCO});
    ventana('frente', 19.68, 20.7, f + 0.1, f + 2.4, 2.6, {vidrio: GL[(i * 2 + 1) % 4], marco: MARCO});
    baranda('frente', CL, CR, f + 0.08, 1.08, {alto: 0.95, color: 0x4a4e52, vidrio: RAIL});
  }
  caja(19.45, 19.6, 3.8, 24.6, 1.15, 2.6, 'concreto', WALL2);
  caja(CL, CR, 24.4, 24.8, 1.0, 2.8, 'concreto', WALL2);

  // ---------- ground floor ----------
  caja(X0, 0.6, 0, 3.6, 0, ZB, 'concreto', WALL2);
  caja(38.0, X1, 0, 3.6, 0, ZB, 'concreto', WALL2);
  // meter cabinets behind bars
  pano('frente', 0.7, 6.2, 0.05, 3.3, ZB - 0.02, 'liso', 0x4a4b4b);
  rejilla(0.8, 6.1, 0.2, 2.75, 5, 1, (a, b, c, d) => {
    pano('frente', a, b, c, d, ZB - 0.04, 'metal', 0x9a9c99);
    for (let k = 0; k < 3; k++)
      pano('frente', a + 0.15, b - 0.15, c + 0.45 + k * 0.7, c + 0.8 + k * 0.7, ZB - 0.06, 'liso', 0x3c4042);
  }, {margenX: 0.06, margenY: 0.05});
  baranda('frente', 0.6, 6.2, 0, ZB - 0.15, {alto: 3.3, color: DARK, cada: 0.35});
  // garage gate
  pano('frente', 6.4, 9.2, 0.02, 3.3, ZB - 0.02, 'metal', 0x1f2022);
  baranda('frente', 6.4, 9.2, 0, ZB - 0.12, {alto: 3.3, color: 0x383a3d, cada: 0.25});
  caja(9.2, 9.95, 0, 3.6, 0.6, ZB, 'concreto', WALL2);
  // lobby glazing
  ventana('frente', 10, 14.2, 0.1, 3.0, ZB, {vidrio: 0x86a39c, marco: 0x8b9190, nx: 4});
  ventana('frente', 15.5, 17.7, 0.05, 2.9, ZB, {vidrio: 0x8fa8a4, marco: 0x8b9190, nx: 2});
  pano('frente', 10.2, 14, 1.35, 1.6, ZB - 0.08, 'liso', 0xb9c9c3);
  ventana('frente', 18.2, 21.2, 0.95, 2.95, ZB, {vidrio: 0x4d585c, marco: 0x1f2123, nx: 3, ny: 2});
  // KD 127 AV: column logo and lettering
  const LOGO = 0xd6cfb4;
  caja(21.45, 22.25, 2.42, 2.54, ZB - 0.08, ZB, 'liso', LOGO);
  caja(21.45, 21.67, 2.2, 2.42, ZB - 0.08, ZB, 'liso', LOGO);
  caja(22.03, 22.25, 2.2, 2.42, ZB - 0.08, ZB, 'liso', LOGO);
  caja(21.6, 22.1, 2.12, 2.26, ZB - 0.07, ZB, 'liso', LOGO);
  for (let k = 0; k < 4; k++)
    caja(21.61 + k * 0.13, 21.7 + k * 0.13, 1.4 + Math.abs(k - 1.5) * 0.08, 2.12, ZB - 0.07, ZB, 'liso', LOGO);
  aviso('frente', 22.4, 24.4, 1.6, 2.2, ZB - 0.04, 'KD 127 AV', {fondo: BALC, tinta: 0x26282c});
  // black entrance gate
  pano('frente', 24.7, 28.2, 0.02, 3.2, ZB - 0.02, 'metal', 0x1b1c1e);
  baranda('frente', 24.7, 28.2, 0, ZB - 0.12, {alto: 3.2, color: 0x3a3c3f, cada: 0.25});
  caja(28.2, 28.8, 0, 3.6, 0.5, ZB, 'concreto', WALL2);
  ventana('frente', 29.2, 31.4, 0.3, 2.9, ZB, {vidrio: 0x4a555a, marco: MARCO, nx: 2});
  pano('frente', 33.6, 37.4, 0.05, 3.0, ZB - 0.02, 'liso', 0x55554f);
  ventana('frente', 35.4, 37.2, 1.2, 2.8, ZB - 0.02, {vidrio: 0x5b686d, marco: MARCO, nx: 2});
  // dark entrance canopy
  caja(10, 23.6, 3.0, 3.85, -1.3, ZB, 'liso', 0x54555b);
  caja(9.95, 23.65, 3.78, 3.9, -1.36, 0.3, 'metal', 0x46474c);

  // ---------- sides ----------
  for (let i = 2; i < 7; i++) {
    const f = fl(i);
    for (let j = 0; j < 2; j++) {
      const z = 4.2 + j * 5;
      if (i < 6) ventana('izq', z, z + 1.4, f + 0.75, f + 2.3, X0, {vidrio: GL[(i + j) % 5], marco: MARCO});
      ventana('der', z, z + 1.4, f + 0.75, f + 2.3, X1, {vidrio: GL[(i + j * 2) % 5], marco: MARCO});
    }
  }
  for (let i = 0; i < 7; i++) {
    const y = fl(i);
    pano('izq', 0, ZF, y - 0.02, y + 0.03, X0 - 0.012, 'liso', JOINT);
    pano('der', 0, ZF, y - 0.02, y + 0.03, X1 + 0.012, 'liso', JOINT);
    ventana('izq', 17.5, 19.6, y + 0.7, y + 2.3, 5, {vidrio: GL[i % 5], marco: MARCO});
    ventana('der', 17.5, 19.6, y + 0.7, y + 2.3, 34, {vidrio: GL[(i + 2) % 5], marco: MARCO});
  }

  // ---------- back ----------
  rejilla(6, 33, Y1, Y1 + 7 * H, 6, 7, (a, b, c, d, i, j) => {
    const m = (a + b) / 2;
    ventana('fondo', m - 1.0, m + 1.0, c + 0.65, c + 2.35, 24,
      {vidrio: GL[(i * 2 + j * 3) % 5], marco: MARCO});
  });
  for (let i = 0; i < 7; i++) {
    const f = fl(i);
    pano('fondo', 5, 34, f - 0.12, f + 0.1, 24.015, 'liso', BAND);
    if (i < 6) ventana('fondo', 1.8, 3.4, f + 0.7, f + 2.3, ZF, {vidrio: GL[(i + 1) % 5], marco: MARCO});
    ventana('fondo', 35.4, 37.0, f + 0.7, f + 2.3, ZF, {vidrio: GL[(i + 3) % 5], marco: MARCO});
  }
  ventana('fondo', 12, 17, 0.8, 2.7, 30.2, {vidrio: GL[2], marco: MARCO, nx: 4});
  ventana('fondo', 21, 26, 0.8, 2.7, 30.2, {vidrio: GL[2], marco: MARCO, nx: 4});

  // ---------- roof ----------
  techo(9.6, CL, ZB, ZF, 25.02, 'concreto', ROOF);
  techo(CR, X1, ZB, ZF, 25.02, 'concreto', ROOF);
  techo(5, 34, ZF, 24, 24.62, 'concreto', ROOF);
  techo(X0, 9.6, 5.2, ZF, 24.02, 'concreto', ROOF);
  techo(9, 30, 24, 30.2, 3.62, 'concreto', ROOF);
  caja(9.6, 9.8, 25, TOP, ZB, ZF, 'concreto', WALL);
  caja(CL - 0.2, CL, 25, TOP, ZB, ZF, 'concreto', WALL);
  caja(CR, CR + 0.2, 25, TOP, ZB, ZF, 'concreto', WALL);
  caja(X1 - 0.2, X1, 25, TOP, ZB, ZF, 'concreto', WALL);
  caja(9.6, CL, 25, TOP, ZF - 0.2, ZF, 'concreto', WALL);
  caja(CR, X1, 25, TOP, ZF - 0.2, ZF, 'concreto', WALL);
  caja(5, 34, 24.6, 25.1, 23.8, 24, 'concreto', WALL);
  caja(5, 5.2, 24.6, 25.1, ZF, 23.8, 'concreto', WALL);
  caja(33.8, 34, 24.6, 25.1, ZF, 23.8, 'concreto', WALL);
  // lift and stair housing
  caja(16.8, 22.2, 24.5, 26.6, 7.5, 12.5, 'concreto', WALL2);
  // row of upright posts along the parapets
  for (let k = 0; k < 9; k++) {
    const a = 9.9 + k * 0.98, b = 21.1 + k * 0.98;
    caja(a, a + 0.07, TOP - 0.05, 26.5, 0.3, 0.37, 'metal', 0x4b4d50);
    caja(b, b + 0.07, TOP - 0.05, 26.5, 0.3, 0.37, 'metal', 0x4b4d50);
  }
}
