export const medidas = { ancho: 10.1, fondo: 12.5, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2b4d63, AZUL2 = 0x35607a, AZULOSC = 0x1f3a4c, NEGRO = 0x1b1f22;
  const ORO = 0xb29c62, VID = 0x2a3438, CREMA = 0xd9d5c8, GRIS = 0x8b8f8e;
  const TAN = 0xb5834f, BLANCO = 0xcfcabd, METAL = 0x7d8583;

  // ---------- main massing ----------
  caja(0, 8.1, 0, 4.2, 1.4, 12.4, 'liso', AZULOSC);
  caja(0.05, 8.1, 4.2, 6.5, 2.2, 12.4, 'liso', AZUL);
  caja(8.1, 9.0, 0, 4.2, 9.0, 12.4, 'liso', BLANCO);

  // glazed enclosure wrapping the front and the right side
  caja(2.8, 9.55, 0, 4.0, 0.05, 9.0, 'liso', 0x24323a);
  caja(2.75, 9.6, 4.0, 4.18, -0.05, 9.05, 'liso', AZULOSC);
  techo(2.8, 9.55, 0.0, 9.0, 4.19, 'metal', 0x59656a);

  // ---------- enclosure glazing: front ----------
  const n = 10, gx0 = 2.95, gx1 = 8.8, gw = (gx1 - gx0) / n;
  const filas = [[0.85, 2.25], [2.25, 3.1], [3.1, 4.0]];
  for (let i = 0; i < n; i++) {
    for (const f of filas) {
      ventana('frente', gx0 + i * gw, gx0 + (i + 1) * gw, f[0], f[1], 0.05,
        {vidrio: VID, marco: ORO, grosor: 0.045, saliente: 0.05});
    }
  }
  caja(2.8, 2.95, 0, 4.0, -0.03, 0.2, 'liso', ORO);
  caja(8.8, 9.55, 0, 4.0, -0.03, 0.4, 'liso', AZUL2);
  caja(8.8, 8.87, 0, 4.0, -0.06, 0.0, 'liso', ORO);

  // ---------- enclosure glazing: right side ----------
  const m = 11, sz0 = 0.5, sz1 = 8.8, sw = (sz1 - sz0) / m;
  for (let i = 0; i < m; i++) {
    for (const f of filas) {
      ventana('der', sz0 + i * sw, sz0 + (i + 1) * sw, f[0], f[1], 9.55,
        {vidrio: VID, marco: ORO, grosor: 0.045, saliente: 0.05});
    }
  }

  // ---------- blue planters ----------
  const np = 6, pw = (10.1 - 2.8) / np;
  for (let i = 0; i < np; i++) {
    const a = 2.8 + i * pw + 0.015, b = 2.8 + (i + 1) * pw - 0.015;
    caja(a, b, 0, 0.8, -0.6, 0.05, 'liso', AZUL2);
    caja(a, b, 0.74, 0.82, -0.63, -0.58, 'liso', AZUL);
    techo(a + 0.05, b - 0.05, -0.55, 0.0, 0.81, 'liso', 0x3c4a2c);
  }
  for (let i = 0; i < 7; i++) {
    const a = 0.07 + i * 1.27, b = a + 1.24;
    caja(9.55, 10.08, 0, 0.8, a, b, 'liso', AZUL2);
    techo(9.62, 10.03, a + 0.05, b - 0.05, 0.81, 'liso', 0x3c4a2c);
  }

  // ---------- entrance ----------
  caja(0, 0.22, 0, 3.95, 0, 1.4, 'liso', AZUL);
  caja(2.6, 2.8, 0, 3.95, 0, 1.4, 'liso', AZUL);
  caja(0.22, 0.29, 0, 3.0, -0.02, 0.1, 'liso', ORO);
  caja(2.53, 2.6, 0, 3.0, -0.02, 0.1, 'liso', ORO);
  caja(0.22, 2.6, 3.0, 3.95, 0.1, 1.4, 'liso', NEGRO);
  cuad([0.22, 2.995, 0.1], [2.6, 2.995, 0.1], [2.6, 2.995, 1.4], [0.22, 2.995, 1.4], 'liso', 0x2a2a28);
  ventana('frente', 0.22, 2.6, 3.0, 3.9, 0.1, {vidrio: VID, marco: ORO, nx: 3, grosor: 0.06});
  caja(0, 2.8, 3.9, 4.3, -0.35, 2.2, 'liso', NEGRO);
  cuad([0, 3.895, -0.35], [2.8, 3.895, -0.35], [2.8, 3.895, 0.1], [0, 3.895, 0.1], 'liso', NEGRO);
  ventana('frente', 1.0, 2.55, 0.02, 2.7, 1.4, {vidrio: 0x1c2326, marco: 0x2a2a28, nx: 2, ny: 1});
  caja(0.27, 0.93, 0, 2.05, 1.28, 1.4, 'liso', 0x7a2a26);
  pano('frente', 0.36, 0.84, 0.25, 1.3, 1.27, 'liso', 0xb5523c);
  pano('frente', 0.48, 0.72, 1.3, 1.85, 1.27, 'liso', 0xc98a4a);
  caja(0.93, 1.55, 3.66, 3.9, -0.33, -0.27, 'liso', BLANCO);
  aviso('frente', 0.93, 1.55, 3.66, 3.9, -0.34, 'CERVECERIA', {fondo: 0xe4e2da, tinta: 0x222222});

  // ---------- extruded BBC letters ----------
  const B = [
    [[0.08, 0], [0.36, 0], [0.36, 1], [0.08, 1]],
    [[0, 0], [0.7, 0], [0.7, 0.17], [0, 0.17]],
    [[0, 0.83], [0.68, 0.83], [0.68, 1], [0, 1]],
    [[0.36, 0.44], [0.72, 0.44], [0.72, 0.59], [0.36, 0.59]],
    [[0.64, 0.68], [0.94, 0.68], [0.94, 0.86], [0.64, 0.86]],
    [[0.6, 0.83], [0.94, 0.86], [0.8, 1], [0.6, 1]],
    [[0.6, 0.52], [0.8, 0.52], [0.94, 0.68], [0.64, 0.68]],
    [[0.68, 0.15], [1, 0.15], [1, 0.4], [0.68, 0.4]],
    [[0.68, 0.4], [1, 0.4], [0.84, 0.54], [0.6, 0.54]],
    [[0.6, 0], [0.84, 0], [1, 0.15], [0.68, 0.17]]
  ];
  const C = [
    [[0, 0.3], [0.3, 0.3], [0.3, 0.7], [0, 0.7]],
    [[0, 0.7], [0.3, 0.7], [0.44, 0.84], [0.28, 1]],
    [[0.28, 0], [0.44, 0.16], [0.3, 0.3], [0, 0.3]],
    [[0.44, 0.84], [0.8, 0.84], [0.8, 1], [0.28, 1]],
    [[0.28, 0], [0.76, 0], [0.7, 0.16], [0.44, 0.16]],
    [[0.72, 0.62], [0.97, 0.62], [0.97, 1], [0.72, 1]],
    [[0.76, 0], [1, 0.22], [0.8, 0.34], [0.66, 0.16]]
  ];
  function letra(forma, x, y, w, h, z0, z1, color, canto) {
    for (const q of forma) {
      const p = q.map(v => [x + v[0] * w, y + v[1] * h]);
      cuad([p[0][0], p[0][1], z0], [p[1][0], p[1][1], z0], [p[2][0], p[2][1], z0], [p[3][0], p[3][1], z0], 'liso', color);
      for (let k = 0; k < 4; k++) {
        const a = p[k], b = p[(k + 1) % 4];
        cuad([a[0], a[1], z0 + 0.01], [b[0], b[1], z0 + 0.01], [b[0], b[1], z1], [a[0], a[1], z1], 'liso', canto);
      }
    }
  }
  function bbc(x, y, w, h, sep, z0, z1, color, canto) {
    letra(B, x, y, w, h, z0, z1, color, canto);
    letra(B, x + w + sep, y, w, h, z0, z1, color, canto);
    letra(C, x + 2 * (w + sep), y, w, h, z0, z1, color, canto);
  }
  bbc(0.42, 3.94, 0.52, 0.46, 0.05, -0.47, -0.34, 0xf0eee6, 0x9a9a94);

  // ---------- upper floor: front windows ----------
  const vent = [[0.55, 2.5, 4], [3.0, 3.85, 2], [4.35, 6.15, 4], [6.75, 7.95, 3]];
  for (const v of vent) {
    ventana('frente', v[0], v[1], 4.4, 6.35, 2.2,
      {vidrio: 0x35434a, marco: AZULOSC, nx: v[2], ny: 3, grosor: 0.06});
  }
  caja(6.7, 8.2, 5.75, 6.05, 1.85, 2.2, 'liso', AZULOSC);

  // fins leaning outward towards the cornice
  function aletaF(a, b) {
    const y0 = 4.18, y1 = 6.5, zb = 1.95, zt = 1.45, zi = 2.22;
    cuad([a, y0, zb], [b, y0, zb], [b, y1, zt], [a, y1, zt], 'liso', AZUL2);
    cuad([a, y0, zb], [a, y0, zi], [a, y1, zi], [a, y1, zt], 'liso', AZUL);
    cuad([b, y0, zb], [b, y0, zi], [b, y1, zi], [b, y1, zt], 'liso', AZUL);
  }
  function aletaD(a, b, col, col2) {
    const y0 = 4.18, y1 = 6.5, xb = 8.3, xt = 8.8, xi = 8.08;
    cuad([xb, y0, a], [xb, y0, b], [xt, y1, b], [xt, y1, a], 'liso', col);
    cuad([xb, y0, a], [xi, y0, a], [xi, y1, a], [xt, y1, a], 'liso', col2);
    cuad([xb, y0, b], [xi, y0, b], [xi, y1, b], [xt, y1, b], 'liso', col2);
  }
  aletaF(0.3, 0.55);
  aletaF(2.5, 3.0);
  aletaF(3.85, 4.35);
  aletaF(6.15, 6.7);

  // right side: fins and windows, pale piers at the back
  aletaD(3.7, 4.25, AZUL2, AZUL);
  aletaD(5.8, 6.35, AZUL2, AZUL);
  aletaD(8.1, 8.65, AZUL2, AZUL);
  aletaD(9.8, 10.4, BLANCO, 0xb9b4a7);
  aletaD(11.7, 12.3, BLANCO, 0xb9b4a7);
  for (const v of [[2.35, 3.65, 3], [4.3, 5.75, 3], [6.4, 8.05, 3], [8.75, 9.7, 2], [10.5, 11.6, 2]]) {
    ventana('der', v[0], v[1], 4.4, 6.35, 8.1,
      {vidrio: 0x35434a, marco: AZULOSC, nx: v[2], ny: 3, grosor: 0.06});
  }
  ventana('der', 9.5, 11.9, 0.9, 3.2, 9.0, {vidrio: VID, marco: ORO, nx: 4, ny: 2});

  // ---------- stepped cornice ----------
  const pasos = [[6.5, 6.8, 1.35, 8.85], [6.8, 7.1, 1.2, 9.0], [7.1, 7.4, 1.05, 9.15], [7.4, 7.85, 0.9, 9.3]];
  pasos.forEach((s, i) => {
    const c = i % 2 ? AZUL2 : AZUL;
    caja(0.05, s[3], s[0], s[1], s[2], 8.7, 'liso', c);
    caja(0.05, s[3], s[0], s[1], 8.7, 12.4, 'liso', i % 2 ? TAN : 0xa87747);
    // undersides
    const y = s[0] - 0.004;
    cuad([0.05, y, s[2]], [s[3], y, s[2]], [s[3], y, 2.2], [0.05, y, 2.2], 'liso', AZULOSC);
    cuad([8.1, y, 2.2], [s[3], y, 2.2], [s[3], y, 12.4], [8.1, y, 12.4], 'liso', AZULOSC);
    // shadow line between bands
    if (i) caja(0.05, s[3] + 0.02, s[0], s[0] + 0.04, s[2] - 0.02, 8.7, 'liso', AZULOSC);
  });
  caja(0, 0.3, 4.15, 7.7, 1.1, 2.4, 'liso', AZUL);

  // ---------- roof ----------
  techo(0.25, 9.1, 1.1, 12.2, 7.86, 'concreto', GRIS);
  caja(0.05, 9.3, 7.85, 7.95, 0.9, 1.05, 'liso', AZUL2);
  caja(9.15, 9.3, 7.85, 7.95, 1.05, 8.7, 'liso', AZUL2);
  caja(9.15, 9.3, 7.85, 7.95, 8.7, 12.4, 'liso', TAN);
  caja(0.05, 0.2, 7.85, 7.95, 1.05, 12.4, 'liso', AZUL);
  caja(0.2, 9.15, 7.85, 7.95, 12.25, 12.4, 'liso', TAN);
  caja(1.2, 2.6, 7.85, 8.4, 9.2, 10.6, 'metal', 0x9a9d9b);

  // ---------- rooftop sign cage ----------
  const cx0 = 2.6, cx1 = 7.6, cz0 = 2.2, cz1 = 4.6, cy0 = 7.85, cy1 = 9.18, t = 0.05;
  const nb = 8;
  for (let i = 0; i <= nb; i++) {
    const x = cx0 + (cx1 - cx0 - t) * i / nb;
    caja(x, x + t, cy0, cy1, cz0, cz0 + t, 'metal', METAL);
    caja(x, x + t, cy0, cy1, cz1 - t, cz1, 'metal', METAL);
    caja(x, x + t, cy1 - t, cy1, cz0, cz1, 'metal', METAL);
  }
  for (let j = 1; j < 4; j++) {
    const z = cz0 + (cz1 - cz0 - t) * j / 4;
    caja(cx0, cx0 + t, cy0, cy1, z, z + t, 'metal', METAL);
    caja(cx1 - t, cx1, cy0, cy1, z, z + t, 'metal', METAL);
  }
  for (const y of [cy0 + 0.05, cy0 + 0.64, cy1 - t]) {
    caja(cx0, cx1, y, y + t, cz0, cz0 + t, 'metal', METAL);
    caja(cx0, cx1, y, y + t, cz1 - t, cz1, 'metal', METAL);
    caja(cx0, cx0 + t, y, y + t, cz0, cz1, 'metal', METAL);
    caja(cx1 - t, cx1, y, y + t, cz0, cz1, 'metal', METAL);
  }
  bbc(3.4, 8.1, 1.08, 0.98, 0.08, 1.95, 2.21, CREMA, 0x4b4a45);

  // ---------- back and left party wall ----------
  pano('fondo', 0.05, 8.1, 0, 6.5, 12.41, 'concreto', 0xa9a59a);
  rejilla(0.6, 7.6, 4.4, 6.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 12.41, {vidrio: 0x35434a, marco: AZULOSC, nx: 2});
  }, {margenX: 0.3, margenY: 0.1});
  caja(3.4, 4.5, 0, 2.2, 12.38, 12.45, 'metal', 0x4a5257);
  caja(3.31, 6.75, 8.54, 8.62, 1.95, 2.22, 'metal', METAL);
}
