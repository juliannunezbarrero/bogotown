export const medidas = { ancho: 20, fondo: 34.2, alto: 15.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe8e8e4, BLANCO2 = 0xd9d9d4, GRIS = 0x8d8c84, CONC = 0xa9a698;
  const MARCO = 0x8b8776, VID = 0x46525a, VIDC = 0x8e989b, OSC = 0x2b2c2d;
  const MADERA = 0x4a2a1c, MADERA2 = 0x6e3d25, NEGRO = 0x1d1f22;
  const X0 = 2.3, X1 = 17, F = 7.9, W = 8.2, R = 9.8;
  const pisos = [[4.7, 6.3], [7.45, 9.05], [10.2, 11.8], [12.95, 14.1]];

  // ---------- Forecourt and black street fence ----------
  caja(0, 20, 0, 0.05, 0, 3.05, 'concreto', 0x8a8178);
  baranda('frente', 0.1, 19.9, 0.05, 0.12, { alto: 2.2, color: NEGRO, cada: 0.17 });
  baranda('der', 0.15, 3, 0.05, 19.9, { alto: 2.2, color: NEGRO, cada: 0.17 });
  baranda('izq', 0.15, 3, 0.05, 0.1, { alto: 2.2, color: NEGRO, cada: 0.17 });
  for (let i = 0; i <= 8; i++) {
    const x = 0.02 + i * 2.48;
    caja(x, x + 0.12, 0, 2.4, 0.04, 0.18, 'metal', NEGRO);
  }

  // ---------- Garage podium ----------
  caja(0, 20, 0, 2.8, 3.15, 8.3, 'concreto', BLANCO2);
  pano('frente', 0.1, 19.9, 0.05, 2.3, 3.14, 'liso', 0x1c1411);
  caja(0, 20, 2.3, 3.1, 2.9, 3.15, 'concreto', BLANCO);
  caja(0, 20, 3.1, 3.17, 2.86, 3.2, 'concreto', GRIS);
  caja(0, 0.2, 2.8, 3.1, 3.15, 8.3, 'concreto', BLANCO);
  caja(19.8, 20, 2.8, 3.1, 3.15, 8.3, 'ladrillo', 0x96604a);
  pano('der', 3.2, 8.28, 0, 2.8, 20, 'ladrillo', 0x96604a);
  caja(0, 20, 2.08, 2.3, 2.96, 3.15, 'liso', MADERA);
  caja(0, 20, 0.05, 0.2, 3.02, 3.15, 'liso', MADERA);
  for (let i = 0; i <= 6; i++) {
    const x = i * 3.3;
    caja(x, x + 0.2, 0.05, 2.1, 2.95, 3.15, 'liso', MADERA2);
    if (i < 6) {
      for (let k = 0; k < 20; k++) {
        const s = x + 0.26 + k * 0.152;
        caja(s, s + 0.07, 0.2, 2.08, 3.05, 3.15, 'liso', MADERA);
      }
      caja(x + 0.2, x + 3.3, 1.1, 1.18, 3.02, 3.15, 'liso', MADERA);
    }
  }
  // corrugated roof beside the tower
  inclinado(17.05, 19.8, 2.82, 4.2, 3.4, 8.25, 'metal', 0x9a9fa2);
  pano('fondo', 17.05, 19.8, 2.8, 3.4, 8.26, 'metal', 0x8d9294);
  for (let i = 0; i < 9; i++) {
    const x = 17.1 + i * 0.31;
    inclinado(x, x + 0.07, 2.85, 4.2, 3.43, 8.25, 'metal', 0x72787b);
  }

  // ---------- Tower massing ----------
  caja(2.4, 16.9, 0, 14.1, R, 34.1, 'concreto', BLANCO2);
  caja(1.1, 2.4, 0, 14.1, 13.4, 27.7, 'concreto', BLANCO2);
  // lowest storey, above the garage roof
  caja(2.4, 16.9, 0, 3.55, 8.3, R, 'concreto', BLANCO2);

  // white textured bands
  for (const [y] of pisos) {
    caja(X0, X1, y - 1.15, y, F, R, 'concreto', BLANCO);
    caja(X0, X1, y, y + 0.05, F - 0.03, F + 0.22, 'concreto', CONC);
    // slab edges on the sides and back
    caja(16.85, X1, y - 1.15, y - 0.85, R, 34.2, 'concreto', CONC);
    caja(X0, 2.45, y - 1.15, y - 0.85, R, 13.4, 'concreto', CONC);
    caja(X0, 2.45, y - 1.15, y - 0.85, 27.7, 34.2, 'concreto', CONC);
    caja(1.0, 1.15, y - 1.15, y - 0.85, 13.3, 27.8, 'concreto', CONC);
    caja(X0, X1, y - 1.15, y - 0.85, 34.05, 34.2, 'concreto', CONC);
  }

  // barred strip windows just over the garage
  rejilla(2.9, 16.7, 2.86, 3.48, 8, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 8.3, { vidrio: VID, marco: 0xd5d5d0, grosor: 0.05, nx: 8, ny: 2 });
  }, { margenX: 0.06, margenY: 0 });

  // ---------- Storeys 2 and 3: terrace at left, four framed windows at right ----------
  for (let n = 0; n < 2; n++) {
    const [y0, y1] = pisos[n];
    caja(9.1, X1, y0, y1, W, R, 'concreto', BLANCO);
    caja(X0, 2.75, y0, y1, 8.5, R, 'concreto', BLANCO);
    rejilla(9.4, 16.75, y0 + 0.05, y1 - 0.05, 4, 1, (a, b, c, d, i) => {
      ventana('frente', a, b, c, d, W, {
        vidrio: n === 0 ? (i < 3 ? 0xa9b0b0 : VIDC) : (i === 1 || i === 3 ? 0x2c3338 : VIDC),
        marco: MARCO, grosor: 0.1, saliente: 0.32, nx: 1, ny: 1
      });
      // white sliding sash inside the deep frame
      const m = n === 0 ? (a + b) / 2 : (i % 2 ? b - 0.5 : b - 0.42);
      caja(m - 0.04, m + 0.04, c + 0.1, d - 0.1, W - 0.07, W, 'metal', 0xe6e6e2);
    }, { margenX: 0.05, margenY: 0 });
    // recessed terrace glazing
    rejilla(2.95, 8.95, y0 + 0.02, y1 - 0.08, 3, 1, (a, b, c, d) => {
      ventana('frente', a, b, c, d, R, { vidrio: VID, marco: OSC, grosor: 0.06, nx: 2, ny: 1 });
    }, { margenX: 0.04, margenY: 0 });
    for (const x of [4.85, 6.95]) caja(x, x + 0.1, y0, y1, 8.5, 8.6, 'metal', OSC);
    // terracotta planters and foliage
    for (let k = 0; k < 5; k++) {
      const a = 2.95 + k * 1.22;
      caja(a, a + 1.0, y0, y0 + 0.28, 8.14, 8.45, 'liso', 0x9a5f42);
      const hojas = n === 0 ? 9 : 3;
      for (let j = 0; j < hojas; j++) {
        const x = a + 0.1 + j * (0.8 / (hojas - 1));
        const h = (n === 0 ? 0.65 : 0.22) + 0.12 * ((j * 3 + k) % 4);
        const dx = 0.13 * ((j + k) % 3 - 1);
        cuad([x - 0.05, y0 + 0.25, 8.3], [x + 0.05, y0 + 0.25, 8.3],
          [x + dx + 0.03, y0 + 0.25 + h, 8.24], [x + dx - 0.03, y0 + 0.25 + h, 8.24],
          'liso', (j + k) % 2 ? 0x5d7a35 : 0x3f5b2a);
      }
    }
  }

  // ---------- Storey 4: long glazed strip at left, deep terrace at right ----------
  {
    const [y0, y1] = pisos[2];
    caja(2.75, 9.3, y0, y1, 8.7, R, 'concreto', BLANCO2);
    ventana('frente', 2.95, 9.2, y0 + 0.06, y1 - 0.12, 8.7, { vidrio: 0x39454c, marco: OSC, grosor: 0.07, nx: 6, ny: 1 });
    caja(9.25, 9.55, y0, y1, 8.05, R, 'concreto', BLANCO);
    caja(16.6, X1, y0, y1, 8.15, R, 'concreto', BLANCO);
    rejilla(9.7, 16.5, y0 + 0.03, y1 - 0.1, 3, 1, (a, b, c, d) => {
      ventana('frente', a, b, c, d, R, { vidrio: 0x39454c, marco: OSC, grosor: 0.06, nx: 2, ny: 1 });
    }, { margenX: 0.04, margenY: 0 });
    // projecting concrete planter
    caja(9.45, 16.8, y0 - 0.38, y0 + 0.14, 7.5, F + 0.02, 'concreto', CONC);
    caja(9.55, 16.7, y0 + 0.14, y0 + 0.17, 7.58, F, 'liso', 0x4a3d2c);
    for (let k = 0; k < 30; k++) {
      const x = 9.8 + k * 0.23;
      const h = 0.18 + 0.1 * ((k * 5) % 4) + (k > 3 && k < 8 ? 0.25 : 0);
      const dx = 0.1 * (k % 3 - 1);
      cuad([x - 0.08, y0 + 0.14, 7.74], [x + 0.08, y0 + 0.14, 7.74],
        [x + dx + 0.05, y0 + 0.14 + h, 7.68], [x + dx - 0.05, y0 + 0.14 + h, 7.68],
        'liso', k % 2 ? 0x4f6d31 : 0x6b8040);
    }
  }

  // ---------- Storey 5: set-back penthouse ----------
  {
    const [y0, y1] = pisos[3];
    caja(3.0, 16.7, y0, y1, 8.7, R, 'concreto', BLANCO);
    const o = { vidrio: VID, marco: OSC, grosor: 0.06 };
    ventana('frente', 3.3, 5.05, y0 + 0.08, y1 - 0.12, 8.7, { ...o, nx: 2, ny: 1 });
    ventana('frente', 5.95, 9.2, y0 + 0.08, y1 - 0.12, 8.7, { ...o, nx: 4, ny: 1 });
    pano('frente', 9.35, 9.42, y0, y1, 8.69, 'liso', OSC);
    ventana('frente', 11.9, 12.6, y0 + 0.4, y1 - 0.12, 8.7, { ...o, nx: 1, ny: 1 });
    ventana('frente', 12.75, 16.4, y0 + 0.08, y1 - 0.12, 8.7, { ...o, nx: 3, ny: 1 });
    for (const x of [10.2, 11.2]) caja(x, x + 0.12, y0 + 0.6, y0 + 0.78, 8.6, 8.7, 'metal', OSC);
  }

  // ---------- Roof ----------
  caja(X0, X1, 14.1, 14.42, 7.6, 34.2, 'concreto', 0xc9c8bf);
  caja(1.0, X0, 14.1, 14.42, 13.3, 27.8, 'concreto', 0xc9c8bf);
  caja(X0, X1, 14.42, 14.52, 7.55, 7.8, 'metal', 0x55585a);
  caja(16.8, X1, 14.42, 14.52, 7.8, 34.2, 'metal', 0x55585a);
  caja(X0, 2.5, 14.42, 14.52, 7.8, 13.3, 'metal', 0x55585a);
  caja(1.0, 1.2, 14.42, 14.52, 13.3, 27.8, 'metal', 0x55585a);
  caja(X0, X1, 14.42, 14.52, 34.0, 34.2, 'metal', 0x55585a);
  techo(2.5, 16.8, 7.8, 34.0, 14.44, 'concreto', 0x85837c);
  caja(7.5, 11.5, 14.42, 15.5, 19, 23, 'concreto', BLANCO2);
  // satellite dishes at the right corner
  for (const x of [15.0, 16.5]) {
    caja(x, x + 0.06, 14.42, 14.95, 8.0, 8.06, 'metal', 0x4b5960);
    cuad([x - 0.25, 14.85, 8.0], [x + 0.1, 14.68, 7.95], [x + 0.36, 15.0, 8.05], [x + 0.02, 15.18, 8.1], 'metal', 0x5e7482);
  }

  // ---------- Side and rear facades ----------
  const ov = { vidrio: VID, marco: MARCO, grosor: 0.07, nx: 2, ny: 1 };
  for (const [y0, y1] of pisos) {
    const t = Math.min(y1 - 0.12, y0 + 1.35);
    for (const z of [14, 19.5, 25, 30]) ventana('der', z, z + 1.5, y0 + 0.1, t, 16.9, ov);
    for (const z of [14.4, 17.8, 21.2, 24.6]) ventana('izq', z, z + 2.0, y0 + 0.1, t, 1.1, ov);
    ventana('izq', 29.5, 31.3, y0 + 0.1, t, 2.4, ov);
    rejilla(3.1, 16.3, y0 + 0.1, t, 5, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 34.1, ov);
    }, { margenX: 0.3, margenY: 0 });
  }
  // ground level at the rear
  rejilla(3.1, 16.3, 0.9, 2.5, 5, 1, (a, b, c, d, i) => {
    if (i === 2) {
      pano('fondo', a + 0.4, b - 0.4, 0, 2.3, 34.12, 'metal', 0x4a4d4f);
    } else {
      ventana('fondo', a, b, c, d, 34.1, ov);
    }
  }, { margenX: 0.3, margenY: 0 });
}
