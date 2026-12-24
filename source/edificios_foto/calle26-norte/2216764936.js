export const medidas = { ancho: 65.2, fondo: 99.1, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb59c7a, BR2 = 0xa68d6c, BR3 = 0xbfa786, OSC = 0x4b3e30;
  const VID = 0x2c3438, MAR = 0x40362c, CON = 0xa99e8b, CUB = 0x8d867a;

  // Local frame of an oblique wall. p -> q runs left to right seen from outside.
  function marco(p, q) {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    // d = depth into the building (negative = projecting)
    const P = (a, y, d) => [p[0] + ux * a - uz * d, y, p[1] + uz * a + ux * d];
    const R = (a0, a1, y0, y1, d, m, c) =>
      cuad(P(a0, y0, d), P(a1, y0, d), P(a1, y1, d), P(a0, y1, d), m, c);
    return { L, P, R };
  }

  function vidriera(F, a0, a1, y0, y1, d, nx, ny) {
    const g = 0.07, f = d - 0.05;
    F.R(a0, a1, y0, y1, d, 'vidrio', VID);
    F.R(a0, a1, y0, y0 + g, f, 'metal', MAR);
    F.R(a0, a1, y1 - g, y1, f, 'metal', MAR);
    for (let i = 0; i <= nx; i++) {
      const a = a0 + (a1 - a0 - g) * i / nx;
      F.R(a, a + g, y0 + g, y1 - g, f, 'metal', MAR);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      F.R(a0 + g, a1 - g, y - g / 2, y + g / 2, f, 'metal', MAR);
    }
  }

  // Wall with real recessed openings
  function muro(p, q, y0, y1, hs, coping) {
    const F = marco(p, q), L = F.L, P = F.P;
    const uniq = (v) => v.sort((a, b) => a - b).filter((e, i) => i === 0 || e - v[i - 1] > 1e-6);
    const xs = uniq([0, L].concat(...hs.map(h => [h.a0, h.a1])));
    const ys = uniq([y0, y1].concat(...hs.map(h => [h.y0, h.y1])));
    for (let j = 0; j < ys.length - 1; j++) {
      const ym = (ys[j] + ys[j + 1]) / 2;
      let ini = -1;
      for (let i = 0; i < xs.length; i++) {
        let lleno = false;
        if (i < xs.length - 1) {
          const xm = (xs[i] + xs[i + 1]) / 2;
          lleno = !hs.some(h => xm > h.a0 && xm < h.a1 && ym > h.y0 && ym < h.y1);
        }
        if (lleno && ini < 0) ini = xs[i];
        if (!lleno && ini >= 0) {
          F.R(ini, xs[i], ys[j], ys[j + 1], 0, 'ladrillo', BR);
          ini = -1;
        }
      }
    }
    for (const h of hs) {
      const d = h.d;
      cuad(P(h.a0, h.y0, 0), P(h.a0, h.y0, d), P(h.a0, h.y1, d), P(h.a0, h.y1, 0), 'ladrillo', BR2);
      cuad(P(h.a1, h.y0, 0), P(h.a1, h.y0, d), P(h.a1, h.y1, d), P(h.a1, h.y1, 0), 'ladrillo', BR2);
      cuad(P(h.a0, h.y0, 0), P(h.a1, h.y0, 0), P(h.a1, h.y0, d), P(h.a0, h.y0, d), 'ladrillo', BR3);
      cuad(P(h.a0, h.y1, 0), P(h.a1, h.y1, 0), P(h.a1, h.y1, d), P(h.a0, h.y1, d), 'ladrillo', BR2);
      if (h.t === 'p') {
        const s = h.a0 + 0.75;
        vidriera(F, h.a0, s, h.y0, h.y1, d, 1, 3);
        F.R(s, h.a1, h.y0, h.y1 - 0.3, d, 'ladrillo', BR3);
        F.R(s, h.a1, h.y1 - 0.3, h.y1, d, 'liso', OSC);
        // Openwork joint inside the recess: only on the walls seen from the street
        if (h.calado) {
          const c = (s + h.a1) / 2;
          for (let y = h.y0 + 0.3; y < h.y1 - 0.6; y += 0.34) {
            F.R(c - 0.16, c - 0.06, y, y + 0.17, d - 0.02, 'liso', OSC);
            F.R(c + 0.06, c + 0.16, y, y + 0.17, d - 0.02, 'liso', OSC);
          }
        }
      } else {
        vidriera(F, h.a0, h.a1, h.y0, h.y1, d, h.nx || 1, h.ny || 1);
      }
    }
    if (coping) {
      cuad(P(0, y1, 0), P(L, y1, 0), P(L, y1, 0.35), P(0, y1, 0.35), 'ladrillo', BR2);
      F.R(0, L, y1 - 0.45, y1, 0.35, 'ladrillo', BR2);
      F.R(0, L, y1 - 0.22, y1 - 0.14, -0.02, 'ladrillo', BR2);
    }
    return F;
  }

  // Openwork brick joints
  function juntaV(F, a, y0, y1) {
    for (let y = y0; y < y1 - 0.2; y += 0.36) {
      F.R(a - 0.16, a - 0.06, y, y + 0.17, -0.02, 'liso', OSC);
      F.R(a + 0.06, a + 0.16, y, y + 0.17, -0.02, 'liso', OSC);
    }
  }
  function juntaH(F, a0, a1, y) {
    for (let a = a0; a < a1 - 0.12; a += 0.26) {
      F.R(a, a + 0.13, y, y + 0.08, -0.02, 'liso', OSC);
      F.R(a + 0.13, a + 0.26, y + 0.1, y + 0.18, -0.02, 'liso', OSC);
    }
  }

  // Typical facade: one deep ground opening and three small windows per bay
  function fachada(p, q, H, n, fino) {
    const L = marco(p, q).L, b = L / n, hs = [];
    const w0 = H > 9 ? 6.3 : 6.0;
    for (let i = 0; i < n; i++) {
      hs.push({ a0: i * b + b * 0.23, a1: i * b + b * 0.76, y0: 0.5, y1: 4.6, d: 0.85, t: 'p', calado: fino });
      for (let k = 0; k < 3; k++) {
        const c = i * b + b * (k + 0.5) / 3;
        hs.push({ a0: c - 0.65, a1: c + 0.65, y0: w0, y1: w0 + 1.5, d: 0.4, t: 'v', nx: 1, ny: 1 });
      }
    }
    const F = muro(p, q, 0, H, hs, true);
    F.R(0, L, 4.85, 4.93, -0.02, 'ladrillo', BR2);
    F.R(0, L, w0 - 0.2, w0 - 0.12, -0.02, 'ladrillo', BR2);
    if (fino) {
      for (let i = 1; i < n; i++) {
        juntaV(F, i * b, 1.3, H - 0.4);
        juntaH(F, i * b - b * 0.2, i * b + b * 0.19, 0.85);
      }
      juntaH(F, 0.2, b * 0.2, 0.85);
      juntaH(F, L - b * 0.2, L - 0.2, 0.85);
    }
    return F;
  }

  const HA = 9.8, HB = 5.8, HC = 8.6, HT = 10.6;

  // ---------- MAIN VOLUME ----------
  // Blank block at the left end of the front
  let F = muro([13.9, 5.5], [23.25, 4.47], 0, HT, [], true);
  juntaH(F, 0.4, F.L - 0.4, 0.85);
  F.R(0, F.L, 4.85, 4.93, -0.02, 'ladrillo', BR2);
  muro([23.25, 4.47], [23.31, 5.07], 0, HT, [], false);
  // Main windowed facade
  fachada([23.31, 5.07], [52.44, 1.9], HA, 4, true);
  // Rounded right corner
  const curva = [[52.44, 1.9], [53.35, 1.88], [54.25, 2.18], [55.05, 2.75], [55.68, 3.65], [56.05, 4.9]];
  for (let i = 0; i < curva.length - 1; i++) {
    F = muro(curva[i], curva[i + 1], 0, HA, [], true);
    juntaH(F, 0.05, F.L - 0.02, 0.85);
    juntaH(F, 0.05, F.L - 0.02, 2.2);
  }
  // Right side ahead of the low wing
  F = muro([56.05, 4.9], [56.6, 16.9], 0, HA, [
    { a0: 5.6, a1: 7.4, y0: 2.2, y1: 4.3, d: 0.4, t: 'v', nx: 2 },
    { a0: 5.6, a1: 7.4, y0: 6.3, y1: 8.1, d: 0.4, t: 'v', nx: 2 },
    { a0: 10.3, a1: 10.8, y0: 1.2, y1: 4.6, d: 0.4, t: 'v', ny: 3 }
  ], true);
  juntaH(F, 0.1, 5.2, 0.85);
  juntaV(F, 9.2, 1.3, 9.2);
  // Right side above the low wing
  const alta = [];
  for (let i = 0; i < 13; i++) {
    const c = 2 + i * 2.75;
    alta.push({ a0: c - 0.65, a1: c + 0.65, y0: 6.5, y1: 8.0, d: 0.4, t: 'v' });
  }
  muro([56.6, 16.9], [56.5, 54], 5, HA, alta, true);
  // Upper rear strip above the back volume
  muro([56.5, 54], [7.8, 54], 8, HA, [], true);
  // Left side
  fachada([7.8, 54], [2.7, 17.7], HA, 5, true);
  F = muro([2.7, 17.7], [10.95, 16.5], 0, HA, [
    { a0: 6.6, a1: 7.1, y0: 1.2, y1: 4.6, d: 0.4, t: 'v', ny: 3 }
  ], true);
  juntaH(F, 0.3, 6.2, 0.85);
  F = muro([10.95, 16.5], [13.9, 5.5], 0, HT, [
    { a0: 2.0, a1: 5.2, y0: 0.5, y1: 4.6, d: 0.85, t: 'p', calado: true },
    { a0: 1.7, a1: 3.0, y0: 6.3, y1: 7.8, d: 0.4, t: 'v' },
    { a0: 4.2, a1: 5.5, y0: 6.3, y1: 7.8, d: 0.4, t: 'v' }
  ], true);
  juntaH(F, 6, F.L - 0.3, 0.85);

  // ---------- LOW RIGHT WING ----------
  F = muro([56.6, 17.05], [63.0, 17.72], 0, HB, [
    { a0: 0.7, a1: 5.9, y0: 2.9, y1: 4.3, d: 0.5, t: 'v', nx: 5 }
  ], true);
  juntaH(F, 0.3, 6.1, 0.85);
  const cb = [[63.0, 17.72], [63.9, 17.95], [64.5, 18.5], [64.75, 19.3]];
  for (let i = 0; i < 3; i++) {
    F = muro(cb[i], cb[i + 1], 0, HB, [], true);
    juntaH(F, 0.05, F.L - 0.02, 0.85);
  }
  muro([64.75, 19.3], [63.1, 34.4], 0, HB, [
    { a0: 2, a1: 6.5, y0: 2.9, y1: 4.3, d: 0.5, t: 'v', nx: 4 },
    { a0: 8.5, a1: 13, y0: 2.9, y1: 4.3, d: 0.5, t: 'v', nx: 4 }
  ], true);
  muro([63.1, 34.4], [63.25, 54], 0, HB, [
    { a0: 1.5, a1: 6, y0: 2.9, y1: 4.3, d: 0.5, t: 'v', nx: 4 },
    { a0: 8.3, a1: 11.3, y0: 0.1, y1: 3.2, d: 0.9, t: 'v', nx: 2 },
    { a0: 13.5, a1: 18, y0: 2.9, y1: 4.3, d: 0.5, t: 'v', nx: 4 }
  ], true);

  // ---------- BACK VOLUME ----------
  muro([56.5, 54], [63.25, 54], 5, HC, [], true);
  fachada([63.25, 54], [63.4, 74.6], HC, 3, false);
  fachada([63.4, 74.6], [52.7, 90.6], HC, 3, false);
  fachada([52.7, 90.6], [35.9, 98.9], HC, 3, false);
  fachada([35.9, 98.9], [12.7, 87.3], HC, 4, false);
  fachada([12.7, 87.3], [11.2, 71], HC, 2, false);
  muro([11.2, 71], [0.2, 66.45], 0, HC, [], true);
  fachada([0.2, 66.45], [7.8, 54], HC, 2, false);

  // ---------- ROOFS ----------
  const cub = (y, a, b, c, d) => cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], 'concreto', CUB);
  const ya = HA - 0.45, yb = HB - 0.45, yc = HC - 0.45, yt = HT - 0.45;
  cub(yt, [13.9, 5.5], [23.25, 4.47], [23.31, 16.9], [10.95, 16.5]);
  cuad([23.31, ya, 5.07], [23.31, ya, 16.9], [23.31, HT, 16.9], [23.31, HT, 5.07], 'ladrillo', BR);
  cuad([10.95, ya, 16.5], [23.31, ya, 16.9], [23.31, HT, 16.9], [10.95, HT, 16.5], 'ladrillo', BR);
  cub(ya, [23.31, 5.07], [52.44, 1.9], [52.44, 16.9], [23.31, 16.9]);
  cub(ya, [52.44, 1.9], [53.35, 1.88], [54.25, 2.18], [52.44, 16.9]);
  cub(ya, [54.25, 2.18], [55.05, 2.75], [55.68, 3.65], [52.44, 16.9]);
  cub(ya, [55.68, 3.65], [56.05, 4.9], [56.6, 16.9], [52.44, 16.9]);
  cub(ya, [2.7, 17.7], [10.95, 16.5], [9.375, 35.25], [7.8, 54]);
  cub(ya, [10.95, 16.5], [23.31, 16.9], [23.31, 54], [7.8, 54]);
  cub(ya, [23.31, 16.9], [56.6, 16.9], [56.5, 54], [23.31, 54]);
  cub(yb, [56.6, 17.05], [63.0, 17.72], [63.9, 17.95], [63.1, 34.4]);
  cub(yb, [63.9, 17.95], [64.5, 18.5], [64.75, 19.3], [63.1, 34.4]);
  cub(yb, [56.6, 17.05], [63.1, 34.4], [63.25, 54], [56.5, 54]);
  cub(yc, [7.8, 54], [63.25, 54], [63.4, 74.6], [11.2, 71]);
  cub(yc, [0.2, 66.45], [7.8, 54], [9.5, 62.5], [11.2, 71]);
  cub(yc, [11.2, 71], [63.4, 74.6], [52.7, 90.6], [12.7, 87.3]);
  cub(yc, [12.7, 87.3], [32.7, 88.95], [52.7, 90.6], [35.9, 98.9]);

  // ---------- CLERESTORY with thin projecting concrete slab ----------
  const op = (nx) => ({ vidrio: 0x55646b, marco: MAR, nx: nx, ny: 1 });
  caja(24, 53, 9.2, 10.6, 6.2, 50, 'concreto', CON);
  caja(23.6, 53.5, 10.6, 10.9, 5.7, 50.4, 'concreto', CON);
  for (let i = 0; i < 4; i++) {
    const a = 24.2 + i * 7.2;
    ventana('frente', a, a + 7, 9.6, 10.55, 6.2, op(5));
    ventana('fondo', a, a + 7, 9.85, 10.55, 50, op(5));
  }
  for (let i = 0; i < 6; i++) {
    const a = 6.5 + i * 7.2;
    ventana('der', a, a + 7, 9.6, 10.55, 53, op(5));
  }
  caja(9, 24, 9.2, 10.6, 19, 50, 'concreto', CON);
  caja(8.5, 23.6, 10.6, 10.9, 18.5, 50.4, 'concreto', CON);
  for (let i = 0; i < 4; i++) {
    const a = 19.3 + i * 7.6;
    ventana('izq', a, a + 7.4, 9.6, 10.55, 9, op(5));
  }
  ventana('frente', 9.3, 23.2, 9.6, 10.55, 19, op(8));
  ventana('fondo', 9.3, 23.7, 9.85, 10.55, 50, op(8));

  // ---------- SKYLIGHTS on the back volume ----------
  for (let i = 0; i < 4; i++) {
    const x = 16 + i * 10.5;
    caja(x, x + 6, 8.0, 9.2, 60, 68, 'concreto', CON);
    techo(x + 0.3, x + 5.7, 60.3, 67.7, 9.23, 'vidrio', 0x55646b);
    ventana('fondo', x + 0.4, x + 5.6, 8.4, 9.05, 68, op(4));
  }
  caja(24, 44, 8.0, 9.7, 76, 85, 'ladrillo', BR);
  caja(23.7, 44.3, 9.7, 9.95, 75.7, 85.3, 'concreto', CON);
  ventana('fondo', 24.5, 43.5, 8.7, 9.6, 85, op(10));
  ventana('frente', 24.5, 43.5, 8.7, 9.6, 76, op(10));
}
