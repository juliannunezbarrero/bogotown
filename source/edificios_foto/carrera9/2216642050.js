export const medidas = { ancho: 50.8, fondo: 24.5, alto: 15.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0714b, LAD2 = 0x9c6240, BLA = 0xd3d6d8, GRIS = 0x4a4d50, MARCO = 0x34373a, LOSA = 0xb9b6ae;
  const VID = [0x8d979c, 0x59646b, 0xa3abae, 0x3f4a52, 0x7b868c];
  const H = 14.4, Y0 = 1.3, FH = 2.55, N = 5;
  const CX0 = 2.0, CX1 = 48.9, CZ0 = 1.7, CZ1 = 22.3;

  // solid core
  caja(CX0, CX1, 0, H, CZ0, CZ1, 'ladrillo', LAD);

  // plane located d metres outside the core, for each side
  const pl = (c, d) => c === 'frente' ? CZ0 - d : c === 'fondo' ? CZ1 + d : c === 'izq' ? CX0 - d : CX1 + d;
  const bx = (c, a0, a1, y0, y1, d0, d1, m, col) => {
    const p = pl(c, d0), q = pl(c, d1), lo = Math.min(p, q), hi = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, col);
    else caja(lo, hi, y0, y1, a0, a1, m, col);
  };

  // L brick, B white blank, W window with brick spandrels,
  // V window with white spandrels, R recessed glazed bay, K balconies
  const tramo = (c, t, a0, a1, out, s) => {
    const w = a1 - a0;
    if (t === 'L') {
      bx(c, a0, a1, 0, H, 0, out, 'ladrillo', LAD);
    } else if (t === 'B') {
      bx(c, a0, a1, 0, Y0, 0, out, 'ladrillo', LAD2);
      bx(c, a0, a1, Y0, H, 0, out, 'liso', BLA);
    } else if (t === 'W' || t === 'V') {
      const m = t === 'W' ? 'ladrillo' : 'liso', col = t === 'W' ? LAD : BLA;
      const g = out - 0.2;
      bx(c, a0, a1, 0, H, 0, g, m, col);
      bx(c, a0, a1, 0, Y0, g, out, 'ladrillo', LAD2);
      bx(c, a0, a1, Y0, Y0 + 0.35, g, out, m, col);
      for (let j = 0; j < N; j++) {
        const fy = Y0 + j * FH;
        const top = j === N - 1 ? H : fy + FH + 0.35;
        bx(c, a0, a1, fy + 2.2, top, g, out, m, col);
        ventana(c, a0 + 0.04, a1 - 0.04, fy + 0.35, fy + 2.2, pl(c, g),
          { vidrio: VID[(s * 3 + j * 2) % 5], marco: MARCO, nx: w > 1.7 ? 2 : 1, ny: 1 });
        bx(c, a0 + 0.04, a1 - 0.04, fy + 0.75, fy + 0.81, g, g + 0.07, 'metal', MARCO);
      }
      if (w > 1.7) ventana(c, a0 + 0.3, a1 - 0.3, 0.35, 0.95, pl(c, out), { vidrio: 0x22282c, marco: MARCO, nx: 3 });
    } else if (t === 'R') {
      const g = Math.max(0, out - 0.6);
      if (g > 0) bx(c, a0, a1, 0, H, 0, g, 'ladrillo', LAD);
      bx(c, a0, a1, 0, 0.25, g, out, 'ladrillo', LAD2);
      bx(c, a0, a1, 1.05, Y0, g, out, 'ladrillo', LAD2);
      ventana(c, a0 + 0.05, a1 - 0.05, 0.25, 1.05, pl(c, g), { vidrio: 0x1b2023, marco: MARCO, nx: 3 });
      for (let j = 0; j < N; j++) {
        const fy = Y0 + j * FH;
        bx(c, a0, a1, fy, fy + 0.5, g, g + 0.14, 'metal', GRIS);
        ventana(c, a0 + 0.03, a1 - 0.03, fy + 0.5, fy + 2.3, pl(c, g),
          { vidrio: VID[(s + j * 3) % 5], marco: MARCO, nx: 3, ny: 1 });
        bx(c, a0, a1, fy + 2.3, fy + FH, g, g + 0.14, 'metal', GRIS);
      }
      bx(c, a0, a1, H - 0.4, H, g + 0.14, out, 'ladrillo', LAD);
    } else if (t === 'K') {
      bx(c, a0, a1, 0, Y0, 0, out, 'ladrillo', LAD2);
      pano(c, a0, a1, Y0, H, pl(c, 0.02), 'liso', BLA);
      for (let j = 0; j < N; j++) {
        const fy = Y0 + j * FH;
        if (j > 0) bx(c, a0, a1, fy - 0.18, fy, 0, out, 'concreto', LOSA);
        ventana(c, a0 + 0.2, a1 - 0.2, fy + 0.05, fy + 2.15, pl(c, 0.02),
          { vidrio: VID[(s + j) % 5], marco: MARCO, nx: 2 });
        baranda(c, a0 + 0.03, a1 - 0.03, fy, pl(c, out - 0.06), { alto: 0.95, color: 0xe2e4e4, cada: 0.22 });
      }
      bx(c, a0, a1, H - 0.4, H, 0, out, 'liso', BLA);
    }
  };

  const fachada = (c, ini, segs, base) => {
    let a = ini;
    segs.forEach((g, i) => {
      tramo(c, g[0], a, g[1], g[2] || base, i);
      a = g[1];
    });
  };

  // MAIN FACADE, with the central volume projecting
  const P = 1.35;
  fachada('frente', 1.2, [
    ['L', 1.9], ['R', 4.2], ['L', 5.0], ['B', 6.3], ['W', 8.6], ['L', 12.0],
    ['W', 14.6], ['K', 17.0], ['W', 19.5], ['B', 20.8],
    ['L', 21.7, P], ['R', 25.2, P], ['L', 26.1, P], ['B', 28.7, P],
    ['W', 31.5], ['L', 35.5], ['W', 38.3], ['B', 40.2],
    ['L', 41.1], ['R', 44.3], ['L', 45.2], ['B', 46.7], ['W', 49.0], ['L', 49.7]
  ], 0.5);

  // RIGHT SIDE (side street): white strips, balconies between brick piers
  fachada('der', CZ0, [
    ['L', 3.0], ['B', 4.4], ['W', 6.6], ['B', 8.4], ['V', 10.8],
    ['L', 11.7, 1.2], ['K', 14.5], ['L', 15.3, 1.2],
    ['W', 17.6], ['B', 19.0], ['V', 20.6], ['B', 21.3], ['L', CZ1]
  ], 0.8);

  // LEFT SIDE
  fachada('izq', CZ0, [
    ['B', 5.6], ['W', 7.6], ['L', 9.2], ['L', 10.0, 1.3], ['R', 13.2],
    ['L', 14.0, 1.3], ['B', 16.0], ['W', 18.2], ['B', 21.0], ['L', CZ1]
  ], 0.8);

  // BACK
  fachada('fondo', 1.2, [
    ['L', 2.4], ['W', 4.8], ['B', 6.4], ['W', 8.8], ['L', 11.8], ['W', 14.2],
    ['K', 16.8], ['W', 19.2], ['B', 21.0], ['L', 22.4],
    ['L', 23.3, 1.4], ['R', 26.6, 1.4], ['L', 27.5, 1.4],
    ['B', 29.4], ['W', 31.8], ['L', 35.4], ['W', 37.8], ['B', 39.6],
    ['L', 40.5], ['R', 43.6], ['L', 44.5], ['B', 46.2], ['W', 48.5], ['L', 49.7]
  ], 0.8);
  // rear service door
  ventana('fondo', 10.0, 11.1, 0, 2.15, pl('fondo', 0.8), { vidrio: 0x2c3438, marco: MARCO });

  // Parapet coping
  const c0 = H, c1 = H + 0.18;
  caja(1.2, 49.7, c0, c1, 1.2, 1.9, 'concreto', LOSA);
  caja(20.8, 28.7, c0, c1, 0.35, 1.2, 'concreto', LOSA);
  caja(1.2, 49.7, c0, c1, 22.1, 23.1, 'concreto', LOSA);
  caja(22.4, 27.5, c0, c1, 23.1, 23.7, 'concreto', LOSA);
  caja(1.2, 2.2, c0, c1, 1.9, 22.1, 'concreto', LOSA);
  caja(48.7, 49.7, c0, c1, 1.9, 22.1, 'concreto', LOSA);
  for (const z of [[10.8, 11.7], [14.5, 15.3]]) caja(49.7, 50.1, c0, c1, z[0], z[1], 'concreto', LOSA);
  for (const z of [[9.2, 10.0], [13.2, 14.0]]) caja(0.7, 1.2, c0, c1, z[0], z[1], 'concreto', LOSA);

  // Low-pitched grey roof
  const TEJ = 0x6d7072, yr = 15.4;
  inclinado(2.2, 48.7, c1, 1.9, yr, 11.4, 'liso', TEJ);
  techo(2.2, 48.7, 11.4, 12.6, yr, 'liso', 0x7c7f80);
  inclinado(2.2, 48.7, yr, 12.6, c1, 22.1, 'liso', TEJ);
  for (const x of [2.2, 48.7])
    cuad([x, c1, 1.9], [x, yr, 11.4], [x, yr, 12.6], [x, c1, 22.1], 'liso', BLA);
}
