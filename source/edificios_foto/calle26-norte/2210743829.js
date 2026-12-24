export const medidas = { ancho: 61, fondo: 28.3, alto: 38.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xc49b77, OSC = 0x3c3d42, NEG = 0x26272b, MARCO = 0x2a2c30, CIELO = 0xc9c3b8;
  const BAL = 0x9db3bd, LOSA = 0x46484e;
  const F = 0.3, B = 1.8, ZB = 23.4, H = 36.2, HR = 35.7, N = 12, P = 2.6;
  const fy = i => 4.4 + P * i;
  const vid = [0xd3d8d8, 0x66747e, 0xaeb8bc, 0x4b5760, 0xc4cbcc, 0x7f8d96];
  const g = (i, j) => vid[(i * 5 + j * 7 + ((i * j) % 4)) % 6];
  const DM0 = fy(5) - 0.05, DM1 = fy(7) - 0.05; // dark band, floors 6-7
  const DT = fy(9) + 2.25;                      // dark top of the left corner

  // ---------- helpers ----------
  const muro = (x0, x1, z0, z1, d) => {
    if (!d) { caja(x0, x1, 4, H, z0, z1, 'ladrillo', LAD); return; }
    caja(x0, x1, 4, d[0], z0, z1, 'ladrillo', LAD);
    caja(x0, x1, d[0], d[1], z0, z1, 'liso', OSC);
    if (d[1] < H) caja(x0, x1, d[1], H, z0, z1, 'ladrillo', LAD);
  };
  const vent = (cara, a0, a1, y0, y1, p, col, lado) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: col, marco: MARCO });
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const m = lado ? a1 - (a1 - a0) * 0.24 : a0 + (a1 - a0) * 0.24;
    pano(cara, m - 0.04, m + 0.04, y0, y1, p + s * 0.05, 'metal', MARCO);
  };
  const franja = (x0, x1, i) => caja(x0, x1, fy(i) + 2.5, fy(i) + 2.66, F - 0.05, F + 0.1, 'liso', OSC);

  // ---------- main volumes ----------
  caja(5, 57, 0, 4, 1.5, ZB, 'liso', OSC);
  pano('frente', 4.2, 5, 0, 4, 1.5, 'liso', OSC);
  caja(5.7, 21.3, 4, HR, B, ZB, 'ladrillo', LAD);
  caja(21.3, 23.8, 4, HR, 3.1, ZB, 'liso', OSC);
  caja(23.8, 55.5, 4, HR, B, ZB, 'ladrillo', LAD);
  // soffits of the overhang
  cuad([4.42, 4, F], [21.3, 4, F], [21.3, 4, 1.5], [4.2, 4, 1.5], 'liso', OSC);
  cuad([23.8, 4, F], [57, 4, F], [57, 4, 1.5], [23.8, 4, 1.5], 'liso', OSC);

  // ---------- front layer ----------
  muro(4.42, 9.6, F, B, [DT, H]);
  muro(13.8, 14.7, F, B, null);
  muro(17.9, 21.3, F, B, null);
  muro(23.8, 30.2, F, B, [DM0, DM1]);
  muro(34.9, 36, F, B, null);
  caja(36, 38.2, 4, H, F + 0.08, B, 'liso', OSC);
  muro(38.2, 39.9, F, B, null);
  muro(44.1, 45.2, F, B, null);
  muro(49, 57, F, B, [DM0, DM1]);

  // balconies of the front
  const balcones = [[9.6, 13.8], [14.7, 17.9], [30.2, 34.9], [39.9, 44.1], [45.2, 49]];
  balcones.forEach((b, k) => {
    const x0 = b[0], x1 = b[1];
    caja(x0, x1, 4, 4.4, F, B, 'ladrillo', LAD);
    for (let i = 0; i <= N; i++) {
      if (i > 0) {
        const yb = fy(i) - 0.5, yt = i === N ? H - 0.05 : fy(i) + 0.22;
        caja(x0, x1, yb, yt, F - 0.12, B, 'liso', LOSA);
        cuad([x0, yb, F - 0.12], [x1, yb, F - 0.12], [x1, yb, B], [x0, yb, B], 'liso', CIELO);
      }
      if (i < N) {
        const y0 = i ? fy(i) + 0.22 : 4.4, y1 = fy(i) + 2.1;
        pano('frente', x0, x1, y0, y1, B - 0.02, 'metal', MARCO);
        const n = 4, w = (x1 - x0 - 0.1) / n;
        for (let j = 0; j < n; j++) {
          const a = x0 + 0.05 + j * w;
          pano('frente', a + 0.04, a + w - 0.04, y0 + 0.05, y1 - 0.08, B - 0.05, 'vidrio', g(i + k, (j >> 1) + k * 2));
        }
        baranda('frente', x0, x1, y0, F, { alto: 0.75, color: MARCO, vidrio: BAL });
      }
    }
  });

  // left corner: pairs of windows
  const izqEsq = { 0: 3, 2: 1, 4: 3, 6: 1, 7: 1 };
  const derPar = { 0: 3, 2: 2, 3: 2, 7: 2, 10: 2 };
  const pares = [[5.3, 7.0, 7.2, 8.9, izqEsq], [24.8, 26.8, 27.1, 29.1, derPar]];
  pares.forEach((q, k) => {
    for (let i = 0; i < N; i++) {
      const y0 = fy(i) + 0.5, y1 = fy(i) + 2.1;
      pano('frente', q[1], q[2], y0, y1, F - 0.02, 'liso', OSC);
      vent('frente', q[0], q[1], y0, y1, F, g(i, k), true);
      vent('frente', q[2], q[3], y0, y1, F, g(i, k + 3), false);
      const m = q[4][i] || 0;
      if (m === 3) pano('frente', q[0], q[3], y1, y1 + 1, F - 0.02, 'liso', OSC);
      if (m === 1) pano('frente', q[0], q[1] + 0.1, y1, y1 + 1, F - 0.02, 'liso', OSC);
      if (m === 2) pano('frente', q[2] - 0.1, q[3], y1, y1 + 1, F - 0.02, 'liso', OSC);
    }
  });
  [3, 5, 8].forEach(i => franja(4.42, 9.6, i));
  [1, 4, 6, 9].forEach(i => franja(17.9, 21.3, i));
  [1, 9].forEach(i => { franja(23.8, 30.2, i); franja(49, 57, i); });

  // single window columns
  for (let i = 0; i < N; i++) {
    const y0 = fy(i) + 0.5, y1 = fy(i) + 2.1;
    vent('frente', 18.9, 20.6, y0, y1, F, g(i, 5), false);
    if (i < 11 && i !== 1 && i !== 4 && i !== 6 && i !== 9)
      pano('frente', 18.9, 20.6, y1, y1 + 1, F - 0.02, 'liso', OSC);
    vent('frente', 36.1, 38.1, y0 - 0.05, y1, F + 0.08, g(i, 2), true);
    vent('frente', 50.1, 51.8, y0, y1, F, g(i, 4), false);
    if (i === 2 || i === 3 || i === 7 || i === 8 || i === 10)
      pano('frente', 50.1, 51.8, y1, y1 + 1, F - 0.02, 'liso', OSC);
    // narrow dark strip with small windows
    if (i !== 1 && i !== 9 && i < 11) pano('frente', 53.2, 53.75, y0, y1 + 1, F - 0.02, 'liso', OSC);
    else pano('frente', 53.2, 53.75, y0, y1, F - 0.02, 'liso', OSC);
    ventana('frente', 53.2, 53.75, y0 + 0.75, y1, F - 0.02, { vidrio: g(i, 1), marco: MARCO, grosor: 0.05 });
    if (i > 0) {
      vent('frente', 55.6, 56.97, y0, y1, F, g(i, 3), false);
      ventana('der', F + 0.03, 1.3, y0, y1, 57, { vidrio: g(i, 3), marco: MARCO });
    }
  }
  vent('frente', 54.3, 55.6, fy(0) + 0.3, fy(0) + 2.0, F, 0xd3d8d8, false);

  // ---------- vertical recess between the two blocks ----------
  caja(21.3, 22.2, 4, HR, 1.5, 3.1, 'liso', OSC);
  for (let i = 0; i <= N; i++) {
    const yb = fy(i) - 0.4, yt = i === N ? HR : fy(i) + 0.12;
    caja(22.2, 23.8, yb, yt, 1.5, 3.1, 'liso', LOSA);
    cuad([22.2, yb, 1.5], [23.8, yb, 1.5], [23.8, yb, 3.1], [22.2, yb, 3.1], 'liso', CIELO);
    if (i < N) {
      pano('frente', 22.4, 23.7, yt, fy(i) + 2.1, 3.07, 'metal', MARCO);
      pano('frente', 22.47, 23.02, yt + 0.05, fy(i) + 2.03, 3.04, 'vidrio', g(i, 1));
      pano('frente', 23.1, 23.63, yt + 0.05, fy(i) + 2.03, 3.04, 'vidrio', g(i, 4));
      baranda('frente', 22.2, 23.8, yt, 1.55, { alto: 0.8, color: MARCO, vidrio: BAL });
    }
  }

  // ---------- oblique left side ----------
  const X = z => 4.42 - 0.152 * z;
  const ob = (z0, z1, y0, y1, off, mat, col) =>
    cuad([X(z0) - off, y0, z0], [X(z1) - off, y0, z1], [X(z1) - off, y1, z1], [X(z0) - off, y1, z0], mat, col);
  const obv = (z0, z1, y0, y1, col, n) => {
    ob(z0, z1, y0, y1, 0.05, 'metal', MARCO);
    const w = (z1 - z0 - 0.08) / n;
    for (let j = 0; j < n; j++)
      ob(z0 + 0.08 + j * w, z0 + j * w + w, y0 + 0.07, y1 - 0.07, 0.08, 'vidrio', col);
  };
  const ZF = 28.2, R0 = 7.8, R1 = 10.4;
  ob(F, 7, 4, DT, 0, 'ladrillo', LAD);
  ob(F, 7, DT, H, 0, 'liso', OSC);
  ob(7, R0, 4, H, 0, 'liso', OSC);
  ob(R1, 22.5, 4, H, 0, 'liso', OSC);
  ob(22.5, ZF, 4, H, 0, 'ladrillo', LAD);
  ob(1.5, 16.5, 0, 4, 0, 'liso', OSC);
  ob(16.5, ZF, 0, 4, 0, 'ladrillo', LAD);
  // balcony recess on the side
  ob(R0, R1, 4, H, -1.3, 'liso', OSC);
  [R0, R1].forEach(z => cuad([X(z), 4, z], [X(z) + 1.3, 4, z], [X(z) + 1.3, H, z], [X(z), H, z], 'liso', CIELO));
  for (let i = 0; i <= N; i++) {
    const yb = i ? fy(i) - 0.5 : 4, yt = i === N ? H : fy(i) + 0.15;
    ob(R0, R1, yb, yt, 0.02, 'liso', LOSA);
    [yb, yt].forEach(y => cuad([X(R0) - 0.02, y, R0], [X(R1) - 0.02, y, R1], [X(R1) + 1.3, y, R1], [X(R0) + 1.3, y, R0], 'liso', y === yb ? CIELO : LOSA));
    if (i < N) {
      ob(R0 + 0.2, R1 - 0.2, yt, fy(i) + 2.1, -1.26, 'vidrio', g(i, 2));
      ob(R0, R1, yt, yt + 0.75, 0, 'vidrio', BAL);
      ob(R0, R1, yt + 0.75, yt + 0.81, 0.01, 'metal', MARCO);
      const y0 = fy(i) + 0.5, y1 = fy(i) + 2.1;
      ob(0.9, 1.8, y0, i === 3 || i === 5 || i === 8 || i === 11 ? y1 : y1 + 1, 0.02, 'liso', OSC);
      obv(0.9, 1.8, y0, y1, g(i, 3), 1);
      obv(5.2, 6.0, y0 + 0.7, y1, g(i, 5), 1);
      obv(15.4, 18, fy(i) + 0.15, y1, g(i, 1), 2);
      obv(18.4, 21, fy(i) + 0.15, y1, g(i, 4), 2);
      ob(15.4, 21, fy(i) + 0.95, fy(i) + 1.02, 0.1, 'metal', MARCO);
      obv(24.5, 26.2, y0, y1, g(i, 2), 1);
    }
  }
  [3, 5, 8].forEach(i => ob(F, 7, fy(i) + 2.5, fy(i) + 2.66, 0.04, 'liso', OSC));
  // ground floor, left side
  ob(8, 10.4, 0, 2.9, 0.04, 'liso', NEG);
  obv(8.3, 10.1, 0.05, 2.7, 0x59656c, 2);
  ob(19, 20.4, 0, 2.7, 0.04, 'metal', NEG);
  obv(17.2, 18.3, 1.5, 2.8, 0x7f8d96, 1);
  // back-left wing and roof over the oblique strip
  caja(0.9, 6.1, 0, HR - 0.03, ZB - 0.1, 28.2, 'ladrillo', LAD);
  pano('fondo', X(ZF), 0.95, 0, H, 28.2, 'ladrillo', LAD);
  cuad([X(F), HR, F], [5.75, HR, F], [5.75, HR, ZF], [X(ZF), HR, ZF], 'concreto', 0x8f8c86);
  caja(0.9, 6.1, HR - 0.03, H, 28.0, 28.2, 'ladrillo', LAD);
  caja(5.9, 6.1, HR - 0.03, H, ZB, 28.0, 'ladrillo', LAD);

  // ---------- right side ----------
  muro(55.5, 57, B, 10, [DM0, DM1]);
  muro(55.5, 57, 13.6, ZB, [DM0, DM1]);
  caja(55.5, 57, 4, 4.4, 10, 13.6, 'ladrillo', LAD);
  for (let i = 1; i <= N; i++) {
    const yb = fy(i) - 0.5, yt = i === N ? H : fy(i) + 0.22;
    caja(55.5, 57.08, yb, yt, 10, 13.6, 'liso', LOSA);
    cuad([55.5, yb, 10], [57.08, yb, 10], [57.08, yb, 13.6], [55.5, yb, 13.6], 'liso', CIELO);
    if (i < N) {
      const y0 = fy(i) + 0.5, y1 = fy(i) + 2.1;
      pano('der', 10, 13.6, yt, y1, 55.52, 'metal', MARCO);
      for (let j = 0; j < 3; j++)
        pano('der', 10.08 + j * 1.17, 11.17 + j * 1.17, yt + 0.05, y1 - 0.08, 55.55, 'vidrio', g(i, j));
      baranda('der', 10, 13.6, yt, 57, { alto: 0.75, color: MARCO, vidrio: BAL });
      pano('der', 4.4, 5, y0, i === 1 || i === 9 || i === 11 ? y1 : y1 + 1, 57.02, 'liso', OSC);
      ventana('der', 4.4, 5, y0 + 0.5, y1, 57.02, { vidrio: g(i, 2), marco: MARCO, grosor: 0.05 });
      ventana('der', 6.8, 8.6, y0, y1, 57, { vidrio: g(i, 4), marco: MARCO });
      ventana('der', 15.4, 17.2, y0, y1, 57, { vidrio: g(i, 1), marco: MARCO });
      ventana('der', 19.8, 21.6, y0, y1, 57, { vidrio: g(i, 5), marco: MARCO });
    }
  }
  [1, 9].forEach(i => {
    caja(56.9, 57.05, fy(i) + 2.5, fy(i) + 2.66, F, 10, 'liso', OSC);
    caja(56.9, 57.05, fy(i) + 2.5, fy(i) + 2.66, 13.6, ZB, 'liso', OSC);
  });

  // ---------- low annex at the right ----------
  caja(57, 61, 0, 4, 1.7, 21, 'liso', OSC);
  caja(57, 61, 4, 7.3, 2.4, 21, 'ladrillo', LAD);
  caja(57, 61, 4, 4.45, 0.95, 2.4, 'ladrillo', LAD);
  cuad([57, 4, 0.95], [61, 4, 0.95], [61, 4, 1.7], [57, 4, 1.7], 'liso', OSC);
  caja(59.2, 61, 4.45, 7.6, 0.95, 2.4, 'ladrillo', LAD);
  caja(57, 58.5, 6.3, 7.6, 0.95, 2.4, 'liso', OSC);
  caja(58.5, 59.2, 6.3, 7.6, 0.95, 2.4, 'ladrillo', LAD);
  cuad([57, 6.3, 0.95], [59.2, 6.3, 0.95], [59.2, 6.3, 2.4], [57, 6.3, 2.4], 'liso', CIELO);
  pano('frente', 57, 59.2, 4.45, 6.3, 2.38, 'metal', MARCO);
  for (let j = 0; j < 3; j++)
    pano('frente', 57.06 + j * 0.71, 57.72 + j * 0.71, 4.5, 6.22, 2.35, 'vidrio', g(j, 2));
  baranda('frente', 57, 59.2, 4.45, 1.0, { alto: 0.8, color: MARCO, vidrio: BAL });
  vent('frente', 59.6, 60.7, 4.9, 6.4, 0.95, 0x66747e, false);
  caja(60.8, 61, 7.3, 7.6, 2.4, 21, 'ladrillo', LAD);
  baranda('der', 2.4, 20.8, 7.6, 60.9, { alto: 0.7, color: MARCO, cada: 1.2 });

  // ---------- back ----------
  const cols = [8.5, 13, 17.5, 25.5, 30.5, 35.5, 40.5, 45.5, 51.5];
  cols.forEach((x, k) => {
    if (k % 3 === 1) pano('fondo', x - 0.1, x + 2.1, 4.4, HR, ZB + 0.02, 'liso', OSC);
    for (let i = 0; i < N; i++) {
      pano('fondo', x, x + 2, fy(i) + 0.5, fy(i) + 2.1, ZB + 0.04, 'metal', MARCO);
      pano('fondo', x + 0.07, x + 0.6, fy(i) + 0.57, fy(i) + 2.03, ZB + 0.07, 'vidrio', g(i, k));
      pano('fondo', x + 0.67, x + 1.93, fy(i) + 0.57, fy(i) + 2.03, ZB + 0.07, 'vidrio', g(i, k));
    }
  });
  for (let i = 0; i < N; i++) {
    pano('fondo', 22, 23.2, fy(i) + 0.9, fy(i) + 2.1, ZB + 0.03, 'vidrio', 0x66747e);
    pano('fondo', 2.4, 4.4, fy(i) + 0.5, fy(i) + 2.1, 28.22, 'metal', MARCO);
    pano('fondo', 2.48, 4.32, fy(i) + 0.57, fy(i) + 2.03, 28.25, 'vidrio', g(i, 3));
  }
  [1, 4, 6, 9].forEach(i => pano('fondo', 6.1, 57, fy(i) + 2.5, fy(i) + 2.66, ZB + 0.03, 'liso', OSC));

  // ---------- roof ----------
  techo(5.75, 55.5, 3.1, ZB - 0.2, HR + 0.02, 'concreto', 0x8f8c86);
  caja(6.1, 57, HR, H, ZB - 0.2, ZB, 'ladrillo', LAD);
  baranda('frente', 4.5, 21.3, H - 0.05, F + 0.12, { alto: 0.85, color: 0x8d979b, vidrio: 0xb4c6cc });
  baranda('frente', 23.8, 56.9, H - 0.05, F + 0.12, { alto: 0.85, color: 0x8d979b, vidrio: 0xb4c6cc });
  baranda('der', F + 0.12, ZB - 0.1, H - 0.05, 56.88, { alto: 0.85, color: 0x8d979b, vidrio: 0xb4c6cc });
  baranda('fondo', 6.2, 56.9, H - 0.05, ZB - 0.1, { alto: 0.85, color: 0x8d979b, vidrio: 0xb4c6cc });
  ob(F + 0.1, ZF, H - 0.05, H + 0.8, -0.02, 'vidrio', 0xb4c6cc);
  caja(19.5, 26.5, HR, 38.4, 11, 18, 'ladrillo', LAD);
  caja(39, 44, HR, 37.8, 13, 18, 'liso', OSC);
  pano('frente', 20.5, 21.5, HR, 37.8, 10.97, 'metal', MARCO);

  // ---------- ground floor front ----------
  const Z = 1.5;
  const lamas = (x0, x1, y0, y1, p, n, base, linea) => {
    pano('frente', x0, x1, y0, y1, p - 0.03, 'metal', base);
    const s = (y1 - y0) / n;
    for (let j = 0; j < n; j++) pano('frente', x0 + 0.06, x1 - 0.06, y0 + j * s + 0.03, y0 + j * s + 0.09, p - 0.05, 'metal', linea);
  };
  lamas(5.6, 12.6, 0.4, 3.3, Z, 9, 0x2f3035, 0x202126);
  lamas(48, 56, 0.4, 3.3, Z, 9, 0x2f3035, 0x202126);
  ventana('frente', 14, 18.4, 0.8, 3.3, Z, { vidrio: 0xd6dbdb, marco: MARCO, nx: 2, ny: 2 });
  ventana('frente', 18.8, 21.2, 0.8, 3.3, Z, { vidrio: 0xd6dbdb, marco: MARCO, nx: 1, ny: 2 });
  ventana('frente', 21.8, 23.9, 0.4, 3.3, Z, { vidrio: 0xb8c0c2, marco: MARCO, nx: 2, ny: 2 });
  ventana('frente', 26, 30, 0.8, 3.3, Z, { vidrio: 0xd0d6d6, marco: MARCO, nx: 3, ny: 2 });
  // main entrance and lobby
  ventana('frente', 30.5, 32.7, 0, 3.4, Z, { vidrio: 0x8b989c, marco: 0x8a8f92, nx: 2, ny: 1 });
  pano('frente', 30.6, 32.6, 2.45, 2.53, Z - 0.09, 'metal', 0x8a8f92);
  pano('frente', 31.45, 31.5, 0.9, 1.7, Z - 0.1, 'metal', 0xc8cccd);
  pano('frente', 31.7, 31.75, 0.9, 1.7, Z - 0.1, 'metal', 0xc8cccd);
  ventana('frente', 32.8, 35.4, 0.4, 3.4, Z, { vidrio: 0x9a7a50, marco: MARCO, nx: 2, ny: 2 });
  ventana('frente', 36, 39.4, 0.4, 3.4, Z, { vidrio: 0x927350, marco: MARCO, nx: 2, ny: 2 });
  // car park gates
  const reja = (x0, x1, p) => {
    lamas(x0, x1, 0, 2.95, p, 15, 0x1d1e21, 0x4a4c51);
    const m = (x0 + x1) / 2;
    [x0 + 0.05, m, x1 - 0.05].forEach(x => pano('frente', x - 0.05, x + 0.05, 0, 2.95, p - 0.07, 'metal', 0x34363a));
    aviso('frente', m - 1.4, m + 1.4, 3.1, 3.55, p - 0.04, 'PARQUEADERO', { fondo: OSC, tinta: 0xe8e8e4 });
  };
  reja(42.3, 47, Z);
  reja(57.4, 60.6, 1.7);
  // planters attached to the base and the name sign
  [[5.2, 30.2], [33.2, 41.6], [47.6, 56.6]].forEach(q => {
    caja(q[0], q[1], 0, 0.38, 0.35, Z, 'concreto', 0xb5b0a6);
    caja(q[0] + 0.15, q[1] - 0.15, 0.38, 0.72, 0.55, Z - 0.1, 'liso', 0x55702f);
  });
  caja(21.0, 22.9, 0.3, 1.4, 0.38, 0.62, 'liso', 0x3a332e);
  aviso('frente', 21.05, 22.85, 0.75, 1.35, 0.36, 'CÉNTRICA', { fondo: 0x3a332e, tinta: 0xf0ede6 });
}
