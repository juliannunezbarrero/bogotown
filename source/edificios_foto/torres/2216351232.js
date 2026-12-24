export const medidas = { ancho: 87.2, fondo: 29.3, alto: 74 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEI = 0xa39786, BEI2 = 0x8f8474, CAF = 0x5e4d3e, CAF2 = 0x4a3c31, DIN = 0xa39c8e, NEG = 0x1f2023;
  const VID = 0x75828a, VID2 = 0x30322f, OLI = 0x5c5c4d, MAR = 0x33312e, ROJO = 0xc4202a, PISO = 0x7d776d;
  const W = 87.2, D = 29.3;
  const X0 = 14, X1 = 73.4, Z0 = 0.5, Z1 = 22;               // torre
  const YB = 21, YG = 24.3, YM0 = 11.2, YM1 = 20.6;          // terraza, remate del basamento, gran marco
  const H = 2.8, N = 18, YT = YM1 + N * H, TOP = 73.6;
  const S = {frente: -1, izq: -1, fondo: 1, der: 1};
  const bloque = (cara, a0, a1, y0, y1, p, s, m, c) => {     // relieve de `s` metros sobre el muro p
    const q = p + S[cara] * s, lo = Math.min(p, q), hi = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, c);
    else caja(lo, hi, y0, y1, a0, a1, m, c);
  };

  // ---------- basamento café ----------
  const ZB = 0.8;
  caja(0.3, W - 0.3, 0, YB, ZB, D - 0.3, 'concreto', CAF);
  techo(0.3, W - 0.3, ZB, D - 0.3, YB + 0.03, 'concreto', PISO);
  // ventanas angostas con dintel claro cada dos pisos
  const fila = (cara, p, a0, a1, n, ancho, pares, y0, pisos) => {
    const paso = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const c = a0 + paso * (i + 0.5);
      const huecos = pares ? [c - ancho - 0.35, c + 0.35] : [c - ancho / 2];
      for (let f = 0; f < pisos; f++) {
        const y = y0 + f * 3.3;
        huecos.forEach(h => {
          pano(cara, h, h + ancho, y + 0.55, y + 3.0, p + S[cara] * 0.04, 'vidrio', VID2);
          pano(cara, h + ancho * 0.5 - 0.05, h + ancho * 0.5 + 0.05, y + 0.55, y + 3.0, p + S[cara] * 0.08, 'liso', CAF2);
          bloque(cara, h - 0.1, h + ancho + 0.1, y, y + 0.55, p, 0.14, 'concreto', f % 2 === 1 ? DIN : CAF2);
        });
      }
      // pilastra entre ejes
      if (i) bloque(cara, a0 + paso * i - 0.35, a0 + paso * i + 0.35, y0, y0 + pisos * 3.3, p, 0.3, 'concreto', CAF);
    }
  };
  fila('frente', ZB, 0.8, 13.4, 3, 1.9, false, 4.6, 5);
  fila('frente', ZB, X0, X1, 10, 1.35, true, 4.6, 2);
  fila('frente', ZB, X1 + 0.6, W - 0.8, 3, 1.9, false, 4.6, 5);
  fila('izq', 0.3, 1.2, D - 0.8, 7, 1.3, false, 4.6, 5);
  fila('der', W - 0.3, 1.2, D - 0.8, 7, 1.3, false, 4.6, 5);
  fila('fondo', D - 0.3, 0.8, W - 0.8, 15, 1.35, true, 4.6, 5);
  // cornisa sobre los locales
  caja(0.1, W - 0.1, 4.1, 4.6, 0.45, D - 0.1, 'concreto', CAF2);

  // ---------- primer piso: locales entre machones ----------
  const locales = (a0, a1, n, rojos) => {
    const paso = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const a = a0 + paso * i + 0.65, b = a0 + paso * (i + 1) - 0.65, r = rojos.indexOf(i) >= 0;
      ventana('frente', a, b, 0.15, r ? 3.0 : 4.0, ZB, {vidrio: VID2, marco: NEG, nx: 3, ny: 1});
      if (r) bloque('frente', a - 0.1, b + 0.1, 3.1, 4.05, ZB, 0.3, 'liso', ROJO);
    }
  };
  locales(0.4, 13.8, 3, []);
  locales(14, 73.4, 11, [0, 2, 4, 7]);
  locales(73.6, W - 0.4, 3, []);
  pano('frente', 5.6, 8.6, 2.2, 3.7, ZB - 0.12, 'liso', NEG);         // tablero oscuro del local de la esquina
  pano('frente', 15.2, 17.4, 0.4, 2.8, ZB - 0.12, 'liso', ROJO);
  [['izq', 0.3], ['der', W - 0.3]].forEach(l => {
    for (let i = 0; i < 6; i++) ventana(l[0], 1.6 + i * 4.6, 5 + i * 4.6, 0.15, 3.9, l[1], {vidrio: VID2, marco: NEG, nx: 2, ny: 1});
  });
  for (let i = 0; i < 12; i++) pano('fondo', 2 + i * 7.1, 6.5 + i * 7.1, 0.2, 3.6, D - 0.25, i % 3 ? 'liso' : 'vidrio', i % 3 ? CAF2 : VID2);

  // ---------- pérgolas de las dos alas ----------
  const pergola = (x0, x1) => {
    caja(x0, x1, 23.2, YG, ZB, ZB + 0.9, 'concreto', CAF);
    caja(x0, x1, 23.2, YG, D - 1.2, D - 0.3, 'concreto', CAF);
    caja(x0, x0 + 0.9, 23.2, YG, ZB + 0.9, D - 1.2, 'concreto', CAF);
    caja(x1 - 0.9, x1, 23.2, YG, ZB + 0.9, D - 1.2, 'concreto', CAF);
    for (let i = 0; i < 4; i++) {
      const x = x0 + (x1 - x0 - 0.9) * i / 3;
      caja(x, x + 0.9, YB, 23.2, ZB, ZB + 0.9, 'concreto', CAF);
      caja(x, x + 0.9, YB, 23.2, D - 1.2, D - 0.3, 'concreto', CAF);
    }
    const xe = x0 < 20 ? x0 : x1 - 0.9;
    for (let i = 1; i < 7; i++) {
      const z = ZB + (D - 2) * i / 7;
      caja(xe, xe + 0.9, YB, 23.2, z, z + 0.9, 'concreto', CAF);
      caja(x0 + 0.9, x1 - 0.9, 23.5, 24.0, z + 0.2, z + 0.6, 'concreto', CAF2);
    }
  };
  pergola(0.3, 13.9);
  pergola(X1 + 0.1, W - 0.3);

  // ---------- gran marco con ventanal ----------
  caja(X0, X1, YM0, YM1, ZB, 3, 'concreto', BEI2);
  caja(X0 - 0.3, X1 + 0.3, YM0, YM0 + 1.0, 0, 3, 'concreto', BEI);
  caja(X0 - 0.3, X1 + 0.3, YM1 - 0.7, YM1, 0, 3, 'concreto', BEI);
  caja(X0 - 0.3, X0 + 0.8, YM0 + 1, YM1 - 0.7, 0, 3, 'concreto', BEI);
  caja(X1 - 0.8, X1 + 0.3, YM0 + 1, YM1 - 0.7, 0, 3, 'concreto', BEI);
  const m0 = YM0 + 1, m1 = YM1 - 0.7, g0 = X0 + 7.6, g1 = X1 - 7.2;
  pano('frente', X0 + 0.8, g0, m0, m1, 0.45, 'liso', NEG);
  pano('frente', g1, X1 - 0.8, m0, m1, 0.45, 'liso', NEG);
  for (let i = 1; i < 7; i++) {
    pano('frente', X0 + 0.8 + i * 0.97, X0 + 0.86 + i * 0.97, m0, m1, 0.4, 'liso', 0x3a3b3f);
    pano('frente', g1 + i * 0.91, g1 + 0.06 + i * 0.91, m0, m1, 0.4, 'liso', 0x3a3b3f);
  }
  pano('frente', g0, g1, m0, m1, 0.6, 'vidrio', OLI);
  for (let i = 1; i < 15; i++) {
    const x = g0 + (g1 - g0) * i / 15;
    pano('frente', x - 0.06, x + 0.06, m0, m1, 0.54, 'metal', MAR);
  }
  for (let j = 1; j < 7; j++) {
    const y = m0 + (m1 - m0) * j / 7;
    pano('frente', g0, g1, y - 0.07, y + 0.07, 0.5, 'metal', j === 4 ? DIN : 0x77756a);
  }

  // ---------- torre: retícula profunda ----------
  const R = 0.45;                                            // hondura de la retícula
  caja(X0 + R, X1 - R, YB, TOP - 0.9, Z0 + R, Z1 - R, 'concreto', BEI2);
  const cara = (c, p, a0, a1, n, y0) => {
    const s = S[c], muro = p - s * R, paso = (a1 - a0) / n;
    for (let i = 0; i <= n; i++) {
      const a = a0 + paso * i, g = (i === 0 || i === n) ? 0.75 : 0.42;
      bloque(c, Math.max(a0, a - g), Math.min(a1, a + g), y0, TOP, muro, R, 'concreto', BEI);
    }
    for (let f = 0; f <= N; f++) {
      const y = YM1 + f * H;
      bloque(c, a0 + 0.1, a1 - 0.1, f ? y - 0.35 : y0, y + 0.45, muro, R - 0.05, 'concreto', BEI);
    }
    bloque(c, a0 + 0.1, a1 - 0.1, TOP - 0.7, TOP, muro, R - 0.05, 'concreto', BEI);
    for (let i = 0; i < n; i++) {
      const a = a0 + paso * i + 0.42, b = a0 + paso * (i + 1) - 0.42;
      const ancha = n > 10 && (i === 1 || i === 2 || i === n - 5);
      const x0 = i === 0 ? a + 0.33 : a, x1 = i === n - 1 ? b - 0.33 : b;
      for (let f = 0; f < N; f++) {
        const y = YM1 + f * H;
        const l = ancha ? x0 : x0 + 0.38;
        pano(c, l, x1, y + 0.45, y + 2.1, muro + s * 0.04, 'vidrio', ancha ? VID2 : VID);
        pano(c, (l + x1) / 2 - 0.04, (l + x1) / 2 + 0.04, y + 0.45, y + 2.1, muro + s * 0.08, 'liso', MAR);
      }
      pano(c, x0 + 0.3, x1 - 0.3, YT + 0.5, TOP - 0.75, muro + s * 0.04, 'liso', NEG);   // remate calado
    }
  };
  cara('frente', Z0, X0, X1, 16, YM1 - 0.1);
  cara('fondo', Z1, X0, X1, 16, YB);
  cara('izq', X0, Z0, Z1, 6, YB);
  cara('der', X1, Z0, Z1, 6, YB);
  techo(X0 + R, X1 - R, Z0 + R, Z1 - R, TOP - 0.85, 'concreto', PISO);
  caja(34, 46, TOP - 0.9, 74, 8, 15, 'concreto', BEI2);
}
