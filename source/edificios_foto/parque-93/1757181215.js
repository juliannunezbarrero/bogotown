export const medidas = { ancho: 33.0, fondo: 25.7, alto: 21.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9694f, LAD2 = 0xb7775c, LAD3 = 0x8f5540;
  const SOF = 0xb9b0a4, NEGRO = 0x1f2022, MARCO = 0x4b443b, OSC = 0x17171a;
  const VID = [0x73828c, 0x8a969c, 0x66747e, 0x9aa0a0];
  const F = 0.4;      // plane of the two wings
  const C = 1.5;      // plane of the recessed centre
  const D = 1.9;      // back of the loggias
  const X0 = 0.2, X1 = 32.9;
  const H0 = 4.2;     // soffit of the upper floors
  const R = 19.0;     // roof level
  const m = x => 33.1 - x;
  const fl = i => 4.75 + 2.8 * i;

  // box with a visible underside
  function cajaB(x0, x1, y0, y1, z0, z1, mat, col, colB) {
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], mat, colB === undefined ? col : colB);
  }

  // ---------- UPPER MASSING ----------
  caja(X0, X1, H0, R, D, 22.6, 'ladrillo', LAD);
  caja(X0, 17.8, 0, R, 22.6, 24.3, 'ladrillo', LAD);
  caja(4.3, 14.1, H0, R, F + 0.3, D, 'ladrillo', LAD);
  caja(m(14.1), m(4.3), H0, R, F + 0.3, D, 'ladrillo', LAD);
  caja(X0, 1.0, H0, R, F, D, 'ladrillo', LAD);
  caja(m(1.0), X1, H0, R, F, D, 'ladrillo', LAD);
  // vertical brick ribs on the outer corners
  caja(0.45, 0.75, H0, R, F - 0.06, F, 'ladrillo', LAD);
  caja(m(0.75), m(0.45), H0, R, F - 0.06, F, 'ladrillo', LAD);

  // soffits over the open ground floor
  cuad([X0, H0 - 0.01, F], [14.1, H0 - 0.01, F], [14.1, H0 - 0.01, 7], [X0, H0 - 0.01, 7], 'liso', SOF);
  cuad([14.1, H0 - 0.01, C], [19.0, H0 - 0.01, C], [19.0, H0 - 0.01, 7], [14.1, H0 - 0.01, 7], 'liso', SOF);
  cuad([19.0, H0 - 0.01, F], [X1, H0 - 0.01, F], [X1, H0 - 0.01, 7], [19.0, H0 - 0.01, 7], 'liso', SOF);

  // wall skin with really recessed openings
  // ops(i) -> list of [a, b, railing, nx]
  function muro(x0, x1, z0, z1, s, h, ops) {
    let yb = H0;
    for (let i = 0; i < 5; i++) {
      const ys = fl(i) + s, yt = fl(i) + h, o = ops(i);
      cajaB(x0, x1, yb, ys, z0, z1, 'ladrillo', LAD);
      let x = x0;
      for (let k = 0; k < o.length; k++) {
        const a = o[k][0], b = o[k][1];
        caja(x, a, ys, yt, z0, z1, 'ladrillo', LAD);
        x = b;
        ventana('frente', a, b, ys, yt, z1, {
          vidrio: VID[(i * 3 + k * 2 + Math.floor(x0)) % 4], marco: MARCO, nx: o[k][3], ny: 1
        });
        // soldier course lintel and sloping sill
        pano('frente', a - 0.15, b + 0.15, yt, yt + 0.24, z0 - 0.015, 'ladrillo', LAD3);
        pano('frente', a - 0.1, b + 0.1, ys - 0.2, ys, z0 - 0.015, 'ladrillo', LAD2);
        if (o[k][2]) baranda('frente', a, b, ys, z0 + 0.04, { alto: 0.85, color: NEGRO, cada: 0.22 });
      }
      caja(x, x1, ys, yt, z0, z1, 'ladrillo', LAD);
      yb = yt;
    }
    cajaB(x0, x1, yb, R, z0, z1, 'ladrillo', LAD);
  }

  // left wing
  muro(4.3, 14.1, F, F + 0.3, 0.45, 2.55, i => [
    [5.8, 9.5, i === 4, 2], [10.3, 13.4, true, 2]
  ]);
  // right wing: the top floor has a slot and one very wide window
  muro(m(14.1), m(4.3), F, F + 0.3, 0.45, 2.55, i => i < 4 ?
    [[19.7, 22.8, true, 2], [23.6, 27.3, false, 2]] :
    [[19.7, 20.6, true, 1], [21.3, 27.3, true, 4]]);
  // recessed centre
  muro(14.1, 19.0, C, D, 1.15, 2.4, () => [
    [14.8, 16.0, false, 2], [16.9, 18.2, false, 2]
  ]);

  // band at the base of the upper floors
  pano('frente', X0, 14.1, H0, H0 + 0.28, F - 0.02, 'ladrillo', LAD3);
  pano('frente', 19.0, X1, H0, H0 + 0.28, F - 0.02, 'ladrillo', LAD3);
  pano('frente', 14.1, 19.0, H0, H0 + 0.28, C - 0.02, 'ladrillo', LAD3);

  // ---------- PIERS WITH STEPPED CORBEL, RISING AS CHIMNEYS ----------
  for (let s = 0; s < 2; s++) {
    const a = s ? m(5.5) : 4.3, b = s ? m(4.3) : 5.5;
    const n = 8;
    for (let k = 0; k < n; k++) {
      const y = 6.6 + k * 0.18;
      cajaB(a, b, y, y + 0.18, F - 0.4 * (k + 1) / n, F, 'ladrillo', k % 2 ? LAD : LAD3, LAD3);
    }
    caja(a, b, 6.6 + n * 0.18, 20.9, 0, F, 'ladrillo', LAD);
    caja(a, b, R, 20.9, F, 1.5, 'ladrillo', LAD);
    caja(a + 0.2, b - 0.2, 20.9, 21.05, 0.3, 1.2, 'concreto', 0x6d6660);
  }

  // ---------- CORNER LOGGIAS / BALCONIES ----------
  for (let s = 0; s < 2; s++) {
    const q = (a, b) => s ? [m(b), m(a)] : [a, b];
    for (let i = 0; i <= 5; i++) {
      const y = fl(i);
      const front = (i === 0 || i === 5) ? F : 0.05;
      const e = q(front === F ? 1.0 : 0.6, 4.3);
      const yb = i === 0 ? H0 : y - 0.55;
      const yt = i === 5 ? R : y + 0.15;
      cajaB(e[0], e[1], yb, yt, front, D, 'ladrillo', LAD, SOF);
      if (i === 5) continue;
      pano('frente', e[0], e[1], yt - 0.22, yt, front - 0.015, 'ladrillo', LAD2);
      if (i > 0) pano('frente', e[0], e[1], yb, yb + 0.22, front - 0.015, 'ladrillo', LAD3);
      const g = q(1.1, 4.2);
      ventana('frente', g[0], g[1], yt, y + 2.2, D, { vidrio: VID[(i + s) % 4], marco: i % 2 ? 0x8d8a83 : MARCO, nx: 3, ny: 1 });
      baranda('frente', e[0] + 0.04, e[1] - 0.04, yt, front + 0.06, { alto: 0.95, color: NEGRO, cada: 0.2 });
      if (front < F) {
        baranda(s ? 'der' : 'izq', front + 0.06, F, yt, s ? e[1] - 0.05 : e[0] + 0.05, { alto: 0.95, color: NEGRO, cada: 0.17 });
      }
    }
  }

  // ---------- STEPPED CORNICE, PARAPETS AND ROOF ----------
  for (let k = 0; k < 3; k++) {
    const y = R + k * 0.27, d = 0.08 * (k + 1), c = k % 2 ? LAD3 : LAD;
    cajaB(X0, 14.1, y, y + 0.27, F - d, D, 'ladrillo', c, LAD3);
    cajaB(14.1, 19.0, y, y + 0.27, C - d, D + 0.2, 'ladrillo', c, LAD3);
    cajaB(19.0, X1, y, y + 0.27, F - d, D, 'ladrillo', c, LAD3);
  }
  const P = R + 0.81;
  caja(X0, X0 + 0.3, R, P, D, 24.3, 'ladrillo', LAD);
  caja(X1 - 0.3, X1, R, P, D, 22.6, 'ladrillo', LAD);
  caja(X0, 17.8, R, P, 24.0, 24.3, 'ladrillo', LAD);
  caja(17.5, 17.8, R, P, 22.6, 24.0, 'ladrillo', LAD);
  caja(17.8, X1, R, P, 22.3, 22.6, 'ladrillo', LAD);
  techo(X0 + 0.3, X1 - 0.3, D, 22.3, R + 0.02, 'concreto', 0x9b8f84);
  techo(X0 + 0.3, 17.5, 22.3, 24.0, R + 0.02, 'concreto', 0x9b8f84);
  baranda('frente', 19.3, 27.4, P, 0.8, { alto: 0.5, color: NEGRO, cada: 0.6 });
  // stair and lift core, roof plant
  caja(13.4, 19.6, R, 21.4, 8.5, 14.5, 'ladrillo', LAD);
  caja(13.25, 19.75, 21.4, 21.6, 8.35, 14.65, 'concreto', 0xa79c90);
  ventana('frente', 14.4, 15.6, 19.9, 20.9, 8.5, { vidrio: VID[0], marco: MARCO, nx: 2 });
  pano('der', 10.5, 11.5, R + 0.02, 21.0, 19.62, 'metal', 0x55504a);
  caja(6.5, 8.5, R, 20.3, 13, 15, 'ladrillo', LAD3);
  caja(24.5, 26.5, R, 20.3, 13, 15, 'ladrillo', LAD3);

  // ---------- GROUND FLOOR ----------
  caja(X0, X1, 0, H0, 7, 22.6, 'ladrillo', LAD);
  // left room with its shop-like window
  caja(X0, 6.2, 0, H0, F, 7, 'ladrillo', LAD);
  ventana('frente', 1.5, 4.2, 1.6, 3.95, F, { vidrio: 0x3b4246, marco: NEGRO, nx: 3, ny: 4 });
  pano('frente', X0, 6.2, 1.2, 1.4, F - 0.015, 'ladrillo', LAD3);
  // left garage: wall with window over the dark ramp door
  cajaB(6.2, 11.8, 2.0, H0, 5, 7, 'ladrillo', LAD);
  ventana('frente', 6.9, 9.4, 2.5, 4.0, 5, { vidrio: 0x3b4246, marco: NEGRO, nx: 2, ny: 4 });
  pano('frente', 6.2, 11.8, 2.0, 2.2, 4.98, 'ladrillo', LAD3);
  pano('frente', 6.2, 11.8, 0, 2.0, 6.97, 'metal', OSC);
  caja(6.2, 7.3, 0, 2.0, 5.6, 7, 'ladrillo', LAD3);
  for (let k = 0; k < 9; k++) {
    const x = 7.5 + k * 0.5;
    pano('frente', x, x + 0.05, 0, 2.0, 6.94, 'metal', 0x34343a);
  }
  // lobby
  caja(11.8, 27.6, 0, H0, 3.6, 7, 'ladrillo', LAD);
  caja(12.6, 14.9, 0, 1.2, 0.9, 3.6, 'ladrillo', LAD);
  caja(14.9, 18.4, 0, 1.2, 2.3, 3.6, 'ladrillo', LAD);
  caja(18.4, 27.6, 0, 1.2, 0.9, 3.6, 'ladrillo', LAD);
  pano('frente', 18.4, 27.6, 1.0, 1.2, 0.885, 'ladrillo', LAD3);
  pano('frente', 12.6, 14.9, 1.0, 1.2, 0.885, 'ladrillo', LAD3);
  // entrance steps
  for (let k = 0; k < 7; k++) {
    caja(14.9, 18.4, 0, 0.16 * (k + 1), 0.4 + k * 0.27, 2.35, 'ladrillo', k % 2 ? LAD : LAD2);
  }
  ventana('frente', 12.0, 14.6, 1.25, 3.7, 3.6, { vidrio: 0x3a4044, marco: NEGRO, nx: 3, ny: 4 });
  ventana('frente', 14.8, 16.6, 1.2, 3.7, 3.6, { vidrio: 0x4a5256, marco: NEGRO, nx: 2, ny: 1, grosor: 0.1 });
  ventana('frente', 16.7, 18.8, 1.25, 3.7, 3.6, { vidrio: 0x3a4044, marco: NEGRO, nx: 2, ny: 1 });
  ventana('frente', 19.0, 27.3, 1.25, 3.7, 3.6, { vidrio: 0x3a4044, marco: NEGRO, nx: 7, ny: 3 });
  pano('frente', 16.7, 26.0, 3.78, 4.0, 3.57, 'liso', 0xe0b04a);
  pano('metal' === '' ? 'fondo' : 'frente', 15.68, 15.72, 2.0, 2.7, 3.5, 'metal', 0xb8b4aa);
  // right garage
  pano('frente', 27.6, 32.3, 0, H0, 6.97, 'metal', OSC);
  cajaB(27.6, 32.3, 3.3, H0, 4.5, 7, 'liso', SOF);
  for (let k = 0; k < 9; k++) {
    const x = 27.9 + k * 0.5;
    pano('frente', x, x + 0.05, 0, 3.3, 6.94, 'metal', 0x34343a);
  }
  caja(32.3, X1, 0, H0, 1.7, 7, 'ladrillo', LAD);
  // brick columns
  const cols = [[13.5, 14.6, F], [18.6, 19.8, F], [27.5, 28.8, F], [31.7, X1, F]];
  for (const c of cols) {
    caja(c[0], c[1], 0, H0, c[2], 1.8, 'ladrillo', LAD);
    pano('frente', c[0], c[1], 1.15, 1.37, c[2] - 0.015, 'ladrillo', LAD3);
  }

  // ---------- SIDE FACADES ----------
  for (let s = 0; s < 2; s++) {
    const cara = s ? 'der' : 'izq', p = s ? X1 : X0, o = s ? 0.015 : -0.015;
    const vs = [[4.2, 5.6], [8.0, 10.8], [13.0, 14.4], [17.0, 19.8]];
    for (let i = 0; i < 5; i++) {
      const y = fl(i);
      for (let k = 0; k < vs.length; k++) {
        const small = k % 2 === 0;
        const ys = y + (small ? 1.15 : 0.45), yt = y + 2.55;
        ventana(cara, vs[k][0], vs[k][1], ys, yt, p, { vidrio: VID[(i + k + s) % 4], marco: MARCO, nx: 2 });
        pano(cara, vs[k][0] - 0.15, vs[k][1] + 0.15, yt + 0.02, yt + 0.26, p + o, 'ladrillo', LAD3);
      }
      pano(cara, D, 22.6, y - 0.2, y, p + o, 'ladrillo', LAD3);
    }
    pano(cara, F, 22.6, R + 0.27, R + 0.54, p + o, 'ladrillo', LAD3);
  }

  // ---------- BACK FACADE ----------
  const atras = [
    [1.2, 4.6, 24.3, 1], [6.0, 8.6, 24.3, 0], [9.6, 12.2, 24.3, 0], [13.4, 16.8, 24.3, 1],
    [19.0, 21.6, 22.6, 0], [22.8, 26.2, 22.6, 1], [28.0, 31.8, 22.6, 1]
  ];
  for (const w of atras) {
    for (let i = 0; i < 5; i++) {
      const y = fl(i);
      if (w[3]) {
        const z = w[2], ze = z + 1.15;
        cajaB(w[0] - 0.2, w[1] + 0.2, y - 0.3, y + 0.05, z, ze, 'ladrillo', LAD, SOF);
        caja(w[0] - 0.2, w[1] + 0.2, y + 0.05, y + 0.8, ze - 0.15, ze, 'ladrillo', LAD);
        caja(w[0] - 0.2, w[0] - 0.05, y + 0.05, y + 0.8, z, ze - 0.15, 'ladrillo', LAD);
        caja(w[1] + 0.05, w[1] + 0.2, y + 0.05, y + 0.8, z, ze - 0.15, 'ladrillo', LAD);
        ventana('fondo', w[0], w[1], y + 0.08, y + 2.4, z, { vidrio: VID[i % 4], marco: MARCO, nx: 3 });
      } else {
        ventana('fondo', w[0], w[1], y + 0.75, y + 2.4, w[2], { vidrio: VID[(i + 1) % 4], marco: MARCO, nx: 2 });
        pano('fondo', w[0] - 0.15, w[1] + 0.15, y + 2.42, y + 2.66, w[2] + 0.015, 'ladrillo', LAD3);
      }
    }
    ventana('fondo', w[0], w[1], 0.9, 3.2, w[2], { vidrio: VID[2], marco: MARCO, nx: 3 });
  }
}
