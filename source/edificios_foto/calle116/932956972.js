export const medidas = { ancho: 34.2, fondo: 26.2, alto: 19.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c6852, LAD2 = 0x96523c, ROJO = 0x7a3032, MANS = 0x6e3d3b;
  const NEGRO = 0x1d1f21, OSC = 0x3b444a, CLARO = 0xc3cbce, MEDIO = 0x8d999f, LAMA = 0x858e92;
  const X0 = 4.2, X1 = 34.0, ZB = 23, ZN = 0.2;
  const BI0 = 6.4, BI1 = 10.0, BD0 = 28.1, BD1 = 31.9;
  const YS = 3.75, YT = 15.6;
  // window rows [bottom, top]
  const filas = [[5.1, 6.85], [7.9, 9.6], [10.65, 12.35], [13.35, 14.95]];
  // brick bands [bottom, top]
  const bandas = [[YS, 5.1], [6.85, 7.9], [9.6, 10.65], [12.35, 13.35], [14.95, YT]];

  // ---------- main volumes ----------
  caja(X0, 33.3, 0, YS, 0.7, ZB, 'ladrillo', LAD);
  caja(X0, X1, YS, YT, ZN, ZB, 'ladrillo', LAD);
  // brick end piers, flush with the bands
  caja(X0, BI0, YS, YT, 0, ZN, 'ladrillo', LAD);
  caja(BD1, X1, YS, YT, 0, ZN, 'ladrillo', LAD);
  // soffit of the overhang
  const sof = (a, b, c, d) => cuad([a, YS, c], [b, YS, c], [b, YS, d], [a, YS, d], 'concreto', 0x6b5a52);
  sof(0, X1, 0, 0.7);
  sof(33.3, X1, 0.7, ZB);
  sof(BI0, BI1, -0.6, 0);
  sof(BD0, BD1, -0.6, 0);
  // projecting parapet at the right corner
  caja(X1, 34.2, 14.9, YT, 0, 4, 'ladrillo', LAD);

  // ---------- low wing on the left ----------
  caja(0, X0, 0, YS, 0.7, 9, 'ladrillo', LAD);
  caja(0, X0, YS, 6.1, 0, 9, 'ladrillo', LAD);
  caja(0, X0, 6.1, 6.22, 0, 9, 'concreto', 0x7d6a62);
  baranda('frente', 0.1, X0, 6.22, 0.15, { alto: 0.5, color: NEGRO, cada: 0.6 });
  ventana('fondo', 0.8, 3.4, 4.2, 5.6, 9, { vidrio: OSC, marco: NEGRO, nx: 2 });

  // ---------- horizontal bands ----------
  for (const [a, b] of bandas) {
    caja(BI1, BD0, a, b, 0, ZN, 'ladrillo', LAD);
    caja(BI0, BI1, a, b, -0.6, ZN, 'ladrillo', LAD);
    caja(BD0, BD1, a, b, -0.6, ZN, 'ladrillo', LAD);
  }

  // ---------- windows of the four upper floors ----------
  // o dark, w white curtain, b blinds, h half-lowered blind, m medium
  const vid = { o: OSC, w: CLARO, b: CLARO, h: OSC, m: MEDIO };
  function panel(a0, a1, y0, y1, p, t) {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: vid[t], marco: NEGRO, grosor: 0.07 });
    if (t === 'b') {
      const n = 7, h = (y1 - y0 - 0.2) / n;
      for (let i = 0; i < n; i++) {
        const y = y0 + 0.1 + h * i;
        pano('frente', a0 + 0.08, a1 - 0.08, y, y + 0.07, p - 0.045, 'liso', LAMA);
      }
    }
    if (t === 'h') pano('frente', a0 + 0.08, a1 - 0.08, y1 - 0.55, y1 - 0.08, p - 0.045, 'liso', 0xb9c1c3);
  }
  const tipos = ['ooobbw', 'wbbhhh', 'hhhwww', 'wwmwww'];
  const tipoIzq = ['o', 'b', 'b', 'o'];
  const tipoDer = ['b', 'o', 'w', 'w'];
  const paso = (BD0 - BI1) / 6;
  filas.forEach(([y0, y1], f) => {
    pano('frente', BI1, BD0, y0, y1, ZN - 0.015, 'metal', NEGRO);
    for (let k = 0; k < 6; k++) {
      const a = BI1 + paso * k, t = tipos[f][k], n = t === 'w' || t === 'b' ? MEDIO : OSC;
      ventana('frente', a + 0.12, a + 0.42, y0 + 0.04, y1 - 0.08, ZN - 0.02, { vidrio: n, marco: NEGRO, grosor: 0.05 });
      panel(a + 0.44, a + paso - 0.44, y0 + 0.04, y1 - 0.08, ZN - 0.02, t);
      ventana('frente', a + paso - 0.42, a + paso - 0.12, y0 + 0.04, y1 - 0.08, ZN - 0.02, { vidrio: n, marco: NEGRO, grosor: 0.05 });
      // dark post between units
      caja(a - 0.07, a + 0.07, y0, y1, 0.03, ZN, 'metal', NEGRO);
    }
    // red lintel and dark sill
    caja(BI1, BD0, y1 - 0.02, y1 + 0.1, -0.05, ZN, 'liso', ROJO);
    caja(BI1, BD0, y0 - 0.05, y0 + 0.03, -0.05, ZN, 'metal', NEGRO);
    // projecting bays
    [[BI0, BI1, tipoIzq[f]], [BD0, BD1, tipoDer[f]]].forEach(([a, b, t]) => {
      caja(a + 0.08, b - 0.08, y0, y1, -0.48, ZN, 'metal', NEGRO);
      if (t === 'o' && f === 0) {
        panel(a + 0.15, a + 0.95, y0 + 0.04, y1 - 0.08, -0.48, 'w');
        panel(a + 0.95, b - 1.05, y0 + 0.04, y1 - 0.08, -0.48, 'o');
        panel(b - 1.05, b - 0.15, y0 + 0.04, y1 - 0.08, -0.48, 'w');
      } else {
        panel(a + 0.15, b - 0.15, y0 + 0.04, y1 - 0.08, -0.48, t);
      }
      ventana('izq', -0.45, -0.02, y0 + 0.04, y1 - 0.08, a + 0.08, { vidrio: OSC, marco: NEGRO, grosor: 0.05 });
      ventana('der', -0.45, 0.1, y0 + 0.04, y1 - 0.08, b - 0.08, { vidrio: OSC, marco: NEGRO, grosor: 0.05 });
      caja(a - 0.04, b + 0.04, y1 - 0.02, y1 + 0.1, -0.65, 0.02, 'liso', ROJO);
      caja(a - 0.04, b + 0.04, y0 - 0.05, y0 + 0.03, -0.65, 0.02, 'metal', NEGRO);
    });
  });
  // red line under the first band
  caja(0, X1, YS, YS + 0.1, -0.04, 0.1, 'liso', ROJO);
  caja(BI0, BI1, YS, YS + 0.1, -0.64, -0.5, 'liso', ROJO);
  caja(BD0, BD1, YS, YS + 0.1, -0.64, -0.5, 'liso', ROJO);

  // ---------- ground floor ----------
  const pb = [[0.3, 4.9, 2, MEDIO], [5.3, 10.0, 1, MEDIO], [10.35, 16.2, 2, MEDIO], [16.6, 22.4, 2, OSC], [22.75, 28.0, 2, OSC], [28.4, 31.7, 1, OSC]];
  for (const [a, b, n, v] of pb) {
    caja(a, b, 1.95, 3.7, 0.62, 0.72, 'metal', NEGRO);
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const c = a + w * i + 0.1, d = a + w * (i + 1) - 0.1;
      ventana('frente', c, c + 0.35, 2.05, 3.62, 0.62, { vidrio: OSC, marco: NEGRO, grosor: 0.05 });
      ventana('frente', c + 0.37, d, 2.05, 3.62, 0.62, { vidrio: v, marco: NEGRO });
      // security grille
      const m = Math.floor((d - c - 0.5) / 0.24);
      for (let k = 1; k < m; k++) {
        const x = c + 0.42 + (d - c - 0.5) * k / m;
        pano('frente', x, x + 0.025, 2.12, 3.55, 0.57, 'metal', 0x4b5052);
      }
      pano('frente', c + 0.44, d - 0.07, 2.5, 2.53, 0.568, 'metal', 0x4b5052);
      pano('frente', c + 0.44, d - 0.07, 3.15, 3.18, 0.568, 'metal', 0x4b5052);
    }
    caja(a, b, 1.85, 1.95, 0.58, 0.72, 'liso', ROJO);
  }

  // ---------- brick base wall with basement vents ----------
  caja(0, 34.2, 0, 1.5, -1.3, 0.7, 'ladrillo', LAD2);
  techo(0.2, 34.0, -1.1, 0.68, 1.515, 'liso', 0x55683a);
  caja(0, 34.2, 1.45, 1.54, -1.35, -1.1, 'ladrillo', 0xa2604a);
  for (const [a, b] of [[4.6, 7.2], [13, 16], [26.4, 29.4]]) {
    pano('frente', a, b, 0.22, 0.75, -1.31, 'metal', 0x17181a);
    caja(a - 0.08, b + 0.08, 0.12, 0.22, -1.4, -1.3, 'concreto', 0x8a8078);
    for (let i = 0; i <= 10; i++) {
      const x = a + (b - a - 0.03) * i / 10;
      pano('frente', x, x + 0.03, 0.22, 0.75, -1.325, 'metal', 0x55575a);
    }
  }

  // ---------- left side ----------
  filas.forEach(([y0, y1], f) => {
    [[2.6, 3.9], [11, 13], [17, 19]].forEach(([a, b], i) => {
      if (f === 0 && i === 0) return; // covered by the low wing
      ventana('izq', a, b, y0, y1, X0, { vidrio: OSC, marco: NEGRO, nx: i ? 2 : 1 });
      caja(X0 - 0.06, X0 + 0.02, y1, y1 + 0.1, a - 0.05, b + 0.05, 'liso', ROJO);
    });
  });
  // ---------- right side ----------
  filas.forEach(([y0, y1]) => {
    [[6, 8], [12, 14], [18, 20]].forEach(([a, b]) => {
      ventana('der', a, b, y0, y1, X1, { vidrio: OSC, marco: NEGRO, nx: 2 });
      caja(X1 - 0.02, X1 + 0.06, y1, y1 + 0.1, a - 0.05, b + 0.05, 'liso', ROJO);
    });
  });
  ventana('der', 6, 8, 2.1, 3.4, 33.3, { vidrio: OSC, marco: NEGRO, nx: 2 });
  ventana('der', 14, 16, 2.1, 3.4, 33.3, { vidrio: OSC, marco: NEGRO, nx: 2 });
  // ---------- back ----------
  filas.forEach(([y0, y1], f) => {
    rejilla(5.8, 32.4, y0, y1, 8, 1, (a0, a1, b0, b1, i) => {
      ventana('fondo', a0 + 0.3, a1 - 0.3, b0, b1, ZB, { vidrio: (i + f) % 3 ? OSC : CLARO, marco: NEGRO, nx: 2 });
    });
    caja(5.8, 32.4, y1, y1 + 0.1, ZB - 0.02, ZB + 0.06, 'liso', ROJO);
  });
  for (let i = 0; i < 5; i++) {
    ventana('fondo', 7 + i * 5, 9.6 + i * 5, 1.2, 3, ZB, { vidrio: OSC, marco: NEGRO, nx: 2 });
  }

  // ---------- roof: burgundy mansard ----------
  const YM = 17.2, a0 = 4.6, a1 = 33.5, b0 = 5.6, b1 = 32.5, z0 = 0.45, z1 = 1.5, z2 = 21.5, z3 = 22.5;
  techo(X0, X1, ZN, ZB, YT + 0.01, 'concreto', 0x83736b);
  caja(b0, b1, YT, YM, z1, z2, 'liso', MANS);
  techo(b0, b1, z1, z2, YM + 0.01, 'concreto', 0x8b807a);
  cuad([a0, YT, z0], [a1, YT, z0], [b1, YM, z1], [b0, YM, z1], 'liso', MANS);
  cuad([a0, YT, z3], [a1, YT, z3], [b1, YM, z2], [b0, YM, z2], 'liso', MANS);
  cuad([a0, YT, z0], [a0, YT, z3], [b0, YM, z2], [b0, YM, z1], 'liso', MANS);
  cuad([a1, YT, z0], [a1, YT, z3], [b1, YM, z2], [b1, YM, z1], 'liso', MANS);

  // low window strips set in the mansard
  for (const [a, b, n] of [[6.6, 9.3, 2], [9.6, 10.6, 1], [23.5, 25.4, 2], [25.7, 28.2, 2]]) {
    caja(a - 0.08, b + 0.08, YT, 16.75, 0.6, 1.6, 'liso', MANS);
    ventana('frente', a, b, 15.72, 16.65, 0.6, { vidrio: MEDIO, marco: NEGRO, nx: n });
  }
  // four projecting dormers
  for (const [a, b] of [[12.2, 14.6], [15.5, 17.9], [18.2, 20.7], [21.0, 23.0]]) {
    caja(a, b, YT, 17.6, 0.35, 3.6, 'ladrillo', 0x8a5344);
    caja(a - 0.06, b + 0.06, 17.15, 17.75, 0.25, 3.65, 'liso', ROJO);
    pano('frente', a, b, YT, 17.15, 0.34, 'metal', NEGRO);
    ventana('frente', a + 0.08, a + 0.32, 15.7, 17.1, 0.33, { vidrio: OSC, marco: NEGRO, grosor: 0.05 });
    ventana('frente', a + 0.34, b - 0.34, 15.7, 17.1, 0.33, { vidrio: 0xa9b4b8, marco: NEGRO });
    ventana('frente', b - 0.32, b - 0.08, 15.7, 17.1, 0.33, { vidrio: OSC, marco: NEGRO, grosor: 0.05 });
  }
  // rear mansard windows
  for (let i = 0; i < 5; i++) {
    const a = 7.5 + i * 5;
    caja(a, a + 2.6, YT, 17, 21.4, 22.4, 'liso', MANS);
    ventana('fondo', a + 0.1, a + 2.5, 15.75, 16.85, 22.4, { vidrio: OSC, marco: NEGRO, nx: 2 });
  }

  // ---------- terraces, penthouse, chimneys ----------
  const bar = { alto: 0.8, color: NEGRO, cada: 0.35 };
  baranda('frente', b0, 12, YM, 1.6, bar);
  baranda('frente', 23.2, b1, YM, 1.6, bar);
  baranda('izq', 1.6, 12, YM, b0 + 0.08, bar);
  baranda('der', 1.6, 12, YM, b1 - 0.08, bar);
  // penthouse
  caja(18.3, 25, YM, 18.8, 4, 13, 'liso', MANS);
  caja(18.15, 25.15, 18.8, 18.92, 3.85, 13.15, 'liso', ROJO);
  ventana('frente', 22.4, 24.8, 17.45, 18.65, 4, { vidrio: MEDIO, marco: NEGRO, nx: 3 });
  ventana('frente', 18.6, 21.8, 17.75, 18.6, 4, { vidrio: OSC, marco: NEGRO, nx: 3 });
  ventana('der', 5, 9, 17.45, 18.65, 25, { vidrio: OSC, marco: NEGRO, nx: 3 });
  ventana('fondo', 19, 24, 17.45, 18.65, 13, { vidrio: OSC, marco: NEGRO, nx: 4 });
  // glazed terrace room on the left
  caja(8, 10.8, YM, 18.3, 4, 7.5, 'metal', NEGRO);
  ventana('frente', 8.05, 10.75, 17.3, 18.25, 4, { vidrio: MEDIO, marco: NEGRO, nx: 4 });
  ventana('izq', 4.1, 7.4, 17.3, 18.25, 8, { vidrio: MEDIO, marco: NEGRO, nx: 4 });
  inclinado(7.95, 10.85, 18.32, 3.95, 18.75, 7.5, 'vidrio', 0x6f7d84);
  cuad([8, 18.3, 7.5], [10.8, 18.3, 7.5], [10.8, 18.75, 7.5], [8, 18.75, 7.5], 'metal', NEGRO);
  // brick chimneys
  for (const [a, b, c, d, h] of [[5.7, 6.6, 2.6, 4.2, 19.5], [10.85, 11.55, 3.4, 4.6, 18.9], [26.3, 27.8, 4, 5.4, 19.4]]) {
    caja(a, b, YM, h, c, d, 'ladrillo', LAD);
    caja(a - 0.06, b + 0.06, h, h + 0.1, c - 0.06, d + 0.06, 'concreto', 0x7c6a60);
    caja((a + b) / 2 - 0.15, (a + b) / 2 + 0.15, h + 0.1, h + 0.3, (c + d) / 2 - 0.15, (c + d) / 2 + 0.15, 'metal', 0x4a4a4a);
  }
}
