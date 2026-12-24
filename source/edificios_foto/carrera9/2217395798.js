export const medidas = { ancho: 26.8, fondo: 10.9, alto: 34.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0633f, BL = 0x1d3577, GR = 0x92918a, CO = 0x8b887e, MT = 0xb4b7b8, MA = 0xc9cbca;
  const N = 12, B0 = 1.0, HP = 2.6, T = B0 + N * HP, PA = T + 0.7, C = 1.3, ZB = 10.2;
  const vid = [0xc3c9cb, 0x7e8a91, 0x59656e, 0xa9b2b6, 0x66727a];
  const fy = k => B0 + (k - 1) * HP;
  const blueFloor = k => k === 4 || k === 5 || k === 7 || k === 8 || k === 10 || k === 11;
  const blueBalc = k => k === 3 || k === 4 || k === 6 || k === 8 || k === 10 || k === 12;

  // ---------- main volumes ----------
  caja(0.5, 26.6, 0, T, C, 8.3, 'liso', GR);
  caja(0.25, 0.5, 0, T, C, 4.5, 'liso', GR);
  caja(0.5, 26.4, 0, T, 8.3, 8.85, 'liso', GR);
  caja(0.5, 4.6, 0, T, 8.85, 9.05, 'ladrillo', BR);
  caja(4.6, 26.4, 0, T, 8.85, 9.1, 'liso', GR);
  // front brick wings
  caja(0.1, 7.45, 0, T, 0, C, 'ladrillo', BR);
  caja(19.3, 26.65, 0, T, 0, C, 'ladrillo', BR);
  // back wings
  caja(4.6, 7.45, 0, T, 9.1, ZB, 'ladrillo', BR);
  caja(19.3, 26.4, 0, T, 9.1, 9.8, 'liso', GR);
  caja(19.3, 26.4, 0, T, 9.8, ZB, 'ladrillo', BR);
  // central piers
  caja(12.95, 13.8, 0, 34.1, -0.8, C, 'ladrillo', BR);
  caja(12.95, 13.8, 0, 33.6, 9.1, 10.85, 'ladrillo', BR);
  // concrete plinth
  caja(0.1, 7.25, 0, 0.55, -0.05, 0, 'concreto', CO);
  caja(19.5, 26.65, 0, 0.55, -0.05, 0, 'concreto', CO);

  // ---------- parapets and roof ----------
  caja(0.1, 7.45, T, PA, 0, 0.2, 'ladrillo', BR);
  caja(19.3, 26.65, T, PA, 0, 0.2, 'ladrillo', BR);
  caja(0.1, 0.3, T, PA, 0.2, C, 'ladrillo', BR);
  caja(26.45, 26.65, T, PA, 0.2, C, 'ladrillo', BR);
  caja(7.25, 7.45, T, PA, 0.2, C, 'ladrillo', BR);
  caja(19.3, 19.5, T, PA, 0.2, C, 'ladrillo', BR);
  caja(7.25, 12.95, T, PA, C, C + 0.2, 'liso', GR);
  caja(13.8, 19.5, T, PA, C, C + 0.2, 'liso', GR);
  caja(0.25, 0.5, T, PA, C, 4.5, 'liso', GR);
  caja(0.5, 0.7, T, PA, 4.5, 8.85, 'liso', GR);
  caja(26.4, 26.6, T, PA, C, 8.3, 'liso', GR);
  caja(26.2, 26.4, T, PA, 8.3, ZB, 'liso', GR);
  caja(0.5, 4.8, T, PA, 8.85, 9.05, 'ladrillo', BR);
  caja(4.6, 7.45, T, PA, 10, ZB, 'ladrillo', BR);
  caja(19.3, 26.4, T, PA, 10, ZB, 'ladrillo', BR);
  caja(7.45, 19.3, T, PA, 8.9, 9.1, 'liso', GR);
  techo(0.5, 26.4, C, 8.85, T + 0.02, 'concreto', 0x77756f);
  // lift and stair housing, vents
  caja(9.2, 17.6, T, T + 1.7, 4.6, 8.0, 'liso', GR);
  caja(21.5, 26.4, T, T + 1.2, 4.4, 6.6, 'liso', GR);
  caja(12.6, 13.6, T + 1.7, 34.5, 5.6, 6.6, 'metal', 0x3c3e40);
  caja(12.45, 13.75, 34.5, 34.9, 5.45, 6.75, 'metal', 0x303234);
  caja(1.2, 1.9, T, T + 1.5, 5.0, 5.7, 'ladrillo', BR);

  // steel and glass roof canopies
  const canopy = (x0, x1, y, zf, zp, zb, n) => {
    caja(x0, x1, y - 0.12, y, zf, zf + 0.12, 'metal', MT);
    caja(x0, x1, y - 0.12, y, zb - 0.12, zb, 'metal', MT);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.08) * i / n;
      caja(x, x + 0.08, y - 0.1, y, zf, zb, 'metal', MT);
      caja(x, x + 0.08, T, y, zp, zp + 0.08, 'metal', MT);
      if (i % 2 === 0) caja(x, x + 0.08, T, y, zb - 0.1, zb, 'metal', MT);
    }
    techo(x0, x1, zf, zb, y + 0.01, 'vidrio', 0xc5ced2);
  };
  canopy(7.45, 12.95, 33.8, 0.3, C + 0.05, 4.2, 5);
  canopy(13.8, 19.3, 33.8, 0.3, C + 0.05, 4.2, 5);
  canopy(19.3, 26.45, 34.2, 0.05, 0.08, 4.2, 6);
  caja(19.3, 26.45, 33.5, 33.56, 0.08, 0.14, 'metal', MT);

  // ---------- economical window for sides and back ----------
  const win = (cara, a0, a1, y0, y1, p, col, split) => {
    const s = (cara === 'izq' || cara === 'frente') ? -1 : 1;
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'liso', MA);
    const g = 0.06, m = (a0 + a1) / 2;
    if (split) {
      pano(cara, a0 + g, m - 0.03, y0 + g, y1 - g, p + s * 0.035, 'vidrio', col);
      pano(cara, m + 0.03, a1 - g, y0 + g, y1 - g, p + s * 0.035, 'vidrio', col);
    } else {
      pano(cara, a0 + g, a1 - g, y0 + g, y1 - g, p + s * 0.035, 'vidrio', col);
    }
  };

  // ---------- blue projecting panels, two storeys each ----------
  for (const k of [4, 7, 10]) {
    const y0 = fy(k) + 0.1, y1 = fy(k + 2) - 0.02;
    caja(0.5, 5.4, y0, y1, -0.2, 0, 'liso', BL);
    caja(21.35, 26.25, y0, y1, -0.2, 0, 'liso', BL);
    caja(21.35, 26.1, y0, y1, ZB, ZB + 0.2, 'liso', BL);
  }

  // ---------- windows of the wings ----------
  for (let k = 1; k <= N; k++) {
    const y = fy(k), a = y + 0.72, b = y + 2.28, s = y + 1.3;
    const pf = blueFloor(k) ? -0.2 : 0;
    for (let m = 0; m < 2; m++) {
      const X = (u, v) => m ? [26.75 - v, 26.75 - u] : [u, v];
      const c = i => vid[(k * 3 + m * 2 + i) % 5];
      const big = X(1.2, 2.7), sm = X(4.25, 4.9), sec = X(5.8, 7.1);
      ventana('frente', big[0], big[1], a, b, pf, { vidrio: c(0), marco: MA, nx: 2 });
      ventana('frente', sm[0], sm[1], s, b, pf, { vidrio: c(1), marco: MA, nx: 2, grosor: 0.05 });
      ventana('frente', sec[0], sec[1], a, b, 0, { vidrio: c(3), marco: MA, nx: 2 });
      caja(sec[0] - 0.08, sec[1] + 0.08, b, b + 0.16, -0.05, 0, 'concreto', CO);
      if (pf === 0) caja(big[0] - 0.08, big[1] + 0.08, b, b + 0.16, -0.05, 0, 'concreto', CO);
    }
    // back
    const pb = blueFloor(k) ? ZB + 0.2 : ZB;
    win('fondo', 1.5, 3.0, a, b, 9.05, vid[k % 5], true);
    win('fondo', 4.85, 5.45, s, b, ZB, vid[(k + 2) % 5], false);
    win('fondo', 5.8, 7.1, a, b, ZB, vid[(k + 1) % 5], true);
    win('fondo', 19.65, 20.95, a, b, ZB, vid[(k + 3) % 5], true);
    win('fondo', 21.85, 22.5, s, b, pb, vid[(k + 4) % 5], false);
    win('fondo', 24.05, 25.55, a, b, pb, vid[(k * 2) % 5], true);
    // right side
    win('der', 2.5, 3.5, a, b, 26.6, vid[(k * 2 + 1) % 5], true);
    win('der', 7.0, 8.0, a, b, 26.6, vid[(k * 3 + 2) % 5], true);
    win('der', 8.6, 9.5, a, b, 26.4, vid[(k + 3) % 5], true);
    // left side
    win('izq', 2.4, 3.3, a, b, 0.25, vid[(k * 2) % 5], true);
    win('izq', 7.5, 8.4, a, b, 0.5, vid[(k * 3 + 1) % 5], true);
    // horizontal joints of the grey side walls
    if (k > 1) {
      pano('der', C, 8.3, y - 0.03, y + 0.03, 26.61, 'liso', 0x6f6e69);
      pano('der', 8.3, 9.8, y - 0.03, y + 0.03, 26.41, 'liso', 0x6f6e69);
      pano('izq', C, 4.5, y - 0.03, y + 0.03, 0.24, 'liso', 0x6f6e69);
      pano('izq', 4.5, 8.85, y - 0.03, y + 0.03, 0.49, 'liso', 0x6f6e69);
    }
  }

  // blue vertical strips on both sides
  const sy0 = fy(2) + 0.2, sy1 = fy(12) - 0.1;
  for (const z of [4.4, 5.7]) caja(26.6, 26.64, sy0, sy1, z, z + 0.5, 'liso', BL);
  for (const z of [5.0, 6.3]) caja(0.46, 0.5, sy0, sy1, z, z + 0.5, 'liso', BL);
  for (let k = 2; k < N; k++) {
    const y = fy(k);
    for (const z of [4.4, 5.7]) win('der', z + 0.04, z + 0.46, y + 1.4, y + 2.2, 26.64, vid[(k + 1) % 5], false);
    for (const z of [5.0, 6.3]) win('izq', z + 0.04, z + 0.46, y + 1.4, y + 2.2, 0.46, vid[(k + 2) % 5], false);
  }
  const yt = fy(N);
  win('der', 4.2, 5.1, yt + 0.9, yt + 2.2, 26.6, vid[0], true);
  win('der', 5.6, 6.5, yt + 0.9, yt + 2.2, 26.6, vid[3], true);
  win('izq', 4.8, 5.7, yt + 0.9, yt + 2.2, 0.5, vid[1], true);
  win('izq', 6.1, 7.0, yt + 0.9, yt + 2.2, 0.5, vid[3], true);
  // side entrance
  win('izq', 5.1, 6.7, 0.05, 2.5, 0.5, vid[2], true);

  // ---------- balcony bays ----------
  // d = outward distance from the facade plane
  const box = (back, x0, x1, y0, y1, d0, d1, mat, col) => back
    ? caja(x0, x1, y0, y1, ZB + d0, ZB + d1, mat, col)
    : caja(x0, x1, y0, y1, -d1, -d0, mat, col);

  for (let q = 0; q < 2; q++) {
    const back = q === 1, D = back ? 0.6 : 0.72, IN = back ? -1.1 : -C;
    for (let m = 0; m < 2; m++) {
      const X = (u, v) => m ? [26.75 - v, 26.75 - u] : [u, v];
      const bx = (u, v, y0, y1, d0, d1, mat, col) => {
        const r = X(u, v);
        box(back, r[0], r[1], y0, y1, d0, d1, mat, col);
      };
      const E = 7.25, I = 12.95; // outer end, pier

      // raised ground-floor terrace
      bx(E, I, 0, B0, IN, D - 0.1, 'ladrillo', BR);
      bx(E, I, B0 - 0.2, B0, D - 0.1, D - 0.05, 'concreto', CO);
      for (const h of [0.35, 0.65, 0.95]) bx(E, I, B0 + h, B0 + h + 0.04, D - 0.2, D - 0.16, 'metal', MT);
      for (const u of [E, 9.1, 11, I - 0.05]) bx(u, u + 0.05, B0, B0 + 0.99, D - 0.2, D - 0.15, 'metal', MT);

      for (let k = 1; k <= N; k++) {
        const y = fy(k);
        const g1 = X(7.8, 9.9), g2 = X(10.4, 12.6);
        if (back) {
          win('fondo', g1[0], g1[1], y + 0.05, y + 2.15, 9.1, vid[(k + 1) % 5], true);
          win('fondo', g2[0], g2[1], y + 0.05, y + 2.15, 9.1, vid[(k + 2) % 5], true);
        } else {
          ventana('frente', g1[0], g1[1], y + 0.05, y + 2.15, C, { vidrio: 0x5b666c, marco: MA, nx: 2 });
          ventana('frente', g2[0], g2[1], y + 0.05, y + 2.15, C, { vidrio: k % 3 ? 0x6d787d : 0x9ba4a6, marco: MA, nx: 2 });
        }
        if (k === 1) continue;

        // floor slab
        bx(7.45, I, y - 0.2, y, IN, 0, 'concreto', CO);
        bx(E, I, y - 0.2, y, 0, D - 0.12, 'concreto', CO);
        const blue = blueBalc(k), mat = blue ? 'liso' : 'ladrillo', col = blue ? BL : BR;
        const low = blue ? 0.4 : (k === 2 ? 0.35 : 0.5);
        const bot = blue ? -0.38 : -0.17;
        bx(E, I, y + bot, y + low, D - 0.12, D, mat, col);
        bx(E, E + 0.12, y + bot, y + low, 0, D - 0.12, mat, col);
        if (blue) {
          bx(9.65, 10.75, y + low, y + 0.88, D - 0.12, D, mat, col);
        } else {
          bx(E - 0.05, I, y - 0.38, y - 0.17, 0, D + 0.03, 'concreto', CO);
          if (k === 2) bx(9.7, I, y + low, y + 0.85, D - 0.12, D, mat, col);
        }
        // horizontal-bar railing
        const bars = back ? [0.95] : (blue || k === 2 ? [0.57, 0.76, 0.95] : [0.72, 0.95]);
        for (const h of bars) {
          bx(E, I, y + h, y + h + 0.04, D - 0.08, D - 0.04, 'metal', MT);
        }
        bx(E + 0.04, E + 0.08, y + 0.95, y + 0.99, 0, D - 0.08, 'metal', MT);
        for (const u of [E, 9.0, 11.6]) {
          bx(u, u + 0.04, y + low, y + 0.99, D - 0.08, D - 0.04, 'metal', MT);
        }
      }

      // blue pergola over the top-floor terrace
      const yp = T - 0.25;
      bx(E, I, yp, yp + 0.25, D - 0.15, D, 'liso', BL);
      bx(E, E + 0.15, yp, yp + 0.25, 0, D - 0.15, 'liso', BL);
      const ns = back ? 5 : 9;
      for (let i = 0; i < ns; i++) {
        const u = 7.7 + i * 4.9 / (ns - 1);
        bx(u, u + 0.12, yp + 0.03, yp + 0.22, IN, D - 0.15, 'liso', BL);
      }
    }
  }
}
