export const medidas = { ancho: 20.1, fondo: 37.9, alto: 16.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 1.9;        // main wall plane, set back behind the fenced terrace
  const B = 1.2;        // front plane of the projecting bay parapets
  const G = 1.45;       // glass plane of the bays
  const T = 0.9;        // terrace level
  const H = 2.6;        // storey height
  const S0 = 1.75;      // ground floor sill
  const VH = 1.3;       // window height
  const TOP = 14.75;
  const GRIS = 0x959ba7, GRIS2 = 0x868c98, LAD = 0x9c5b43, LAD2 = 0x8a4e3b;
  const REM = 0x3f424d, MARCO = 0x2a2625, REJA = 0x59616c, NEGRO = 0x17181b;
  const CREMA = 0xb9b4a4, TEJA = 0x55565a;
  const vid = [0x46525b, 0x8d9596, 0x59646b, 0x9aa09f, 0x3d474f];
  const V = (k) => ({ vidrio: vid[k % 5], marco: MARCO });

  // ---------- main volumes ----------
  caja(0, 20.1, 0, 14.6, W + 0.3, 17, 'concreto', 0xa7a498);
  caja(1.4, 18.9, 0, 14.6, W, W + 0.3, 'liso', GRIS);
  caja(6, 14, 0, 14.6, 17, 21, 'liso', CREMA);
  caja(1.2, 18.9, 0, 14.6, 21, 34, 'liso', CREMA);

  // ---------- brick tower and side piers ----------
  caja(9.0, 12.1, 0, 15.85, 0.9, 4.2, 'ladrillo', LAD);
  caja(8.95, 12.15, 15.85, 15.95, 0.85, 4.25, 'liso', REM);
  caja(0.6, 1.4, 0, 14.8, 1.05, 4, 'ladrillo', LAD);
  caja(0, 0.6, 0, 15.1, 0.5, 4, 'ladrillo', LAD2);
  caja(18.9, 19.5, 0, 14.8, 1.05, 4, 'ladrillo', LAD);
  caja(19.5, 20.1, 0, 15.3, 0.5, 4, 'ladrillo', LAD2);
  caja(0, 0.6, 15.1, 15.17, 0.5, 4, 'liso', REM);
  caja(19.5, 20.1, 15.3, 15.37, 0.5, 4, 'liso', REM);
  caja(0.6, 1.4, 14.8, 14.87, 1.05, 4, 'liso', REM);
  caja(18.9, 19.5, 14.8, 14.87, 1.05, 4, 'liso', REM);

  // ---------- terrace, low wall and fence ----------
  caja(0, 20.1, 0, T, 0.2, W, 'concreto', 0x62656c);
  caja(0, 20.1, 0, 1.1, 0, 0.2, 'concreto', 0x9a9a97);
  for (const y of [1.22, 2.2]) caja(0, 20.1, y, y + 0.05, 0.08, 0.12, 'metal', NEGRO);
  for (let i = 0; i < 80; i++) {
    const x = 0.14 + i * 0.251;
    caja(x - 0.014, x + 0.014, 1.1, 2.4, 0.086, 0.114, 'metal', NEGRO);
    cuad([x - 0.014, 2.4, 0.1], [x + 0.014, 2.4, 0.1], [x + 0.014, 2.58, 0.01], [x - 0.014, 2.58, 0.01], 'metal', NEGRO);
  }
  for (let i = 0; i < 6; i++) {
    const x = 0.1 + i * 3.96;
    caja(x - 0.035, x + 0.035, 1.1, 2.45, 0.065, 0.135, 'metal', NEGRO);
  }

  // ---------- bays with one splayed side ----------
  // xa: end against the brick, xb: front corner, xw: where the splay meets the wall
  const prisma = (xa, xb, xw, zf, y0, y1, color) => {
    pano('frente', Math.min(xa, xb), Math.max(xa, xb), y0, y1, zf, 'liso', color);
    cuad([xb, y0, zf], [xw, y0, W], [xw, y1, W], [xb, y1, zf], 'liso', color);
    cuad([xa, y1, zf], [xb, y1, zf], [xw, y1, W], [xa, y1, W], 'liso', color);
    cuad([xa, y0, zf], [xb, y0, zf], [xw, y0, W], [xa, y0, W], 'liso', color);
  };
  // narrow: 0 = casement beside the brick, 1 = beside the splay, 2 = both
  const bahias = [
    { xa: 1.4, xb: 3.45, xw: 3.85, n: 2, k: 1 },
    { xa: 9.0, xb: 6.95, xw: 6.65, n: 0, k: 0 },
    { xa: 12.1, xb: 14.0, xw: 14.3, n: 1, k: 2 },
    { xa: 18.9, xb: 17.0, xw: 16.6, n: 2, k: 3 }
  ];
  for (let f = 0; f < 5; f++) {
    const s = S0 + f * H, h = s + VH;
    bahias.forEach((b, q) => {
      const d = b.xb > b.xa ? 1 : -1;
      // parapet and dark coping
      if (f > 0) {
        prisma(b.xa, b.xb, b.xw, B, s - VH, s - 0.08, GRIS);
        prisma(b.xa, b.xb + d * 0.05, b.xw + d * 0.05, B - 0.06, s - 0.08, s, REM);
      }
      if (f === 0 && q > 1) return;
      if (f === 0) {
        prisma(b.xa, b.xb, b.xw, B + 0.1, T, s - 0.07, GRIS);
        prisma(b.xa, b.xb + d * 0.04, b.xw + d * 0.04, B + 0.05, s - 0.07, s, REM);
      }
      // glazed body
      const e = b.xb - d * 0.05;
      caja(Math.min(b.xa, e), Math.max(b.xa, e), s, h, G, W, 'liso', MARCO);
      const c0 = b.n !== 1 ? b.xa + d * 0.42 : b.xa;
      const c1 = b.n !== 0 ? e - d * 0.38 : e;
      const vent = (u, v, k) => ventana('frente', Math.min(u, v), Math.max(u, v), s, h, G, V(k));
      if (c0 !== b.xa) vent(b.xa, c0, 4);
      vent(c0, c1, b.k + f * 2);
      if (c1 !== e) vent(c1, e, 4);
      ventana(d > 0 ? 'der' : 'izq', G, W, s, h, e, V(2));
    });

    // louvred service windows, left half
    ventana('frente', 4.1, 5.1, s + 0.1, h - 0.1, W, { vidrio: vid[4], marco: MARCO, nx: 2 });
    ventana('frente', 5.45, 6.5, s + 0.1, h - 0.1, W, { vidrio: vid[4], marco: MARCO, nx: 2 });
    for (let i = 0; i < 17; i++) {
      const x = 3.98 + i * 0.158;
      caja(x, x + 0.055, s - 0.05, h + 0.05, W - 0.24, W, 'metal', REJA);
    }
    caja(3.95, 6.58, s + 0.05, s + 0.1, W - 0.16, W, 'metal', REJA);
    caja(3.95, 6.58, h - 0.12, h - 0.07, W - 0.16, W, 'metal', REJA);
    if (f > 0) caja(6.3, 6.48, s - 0.55, s - 0.37, W - 0.04, W, 'metal', GRIS2);

    // flat windows between the right-hand bays
    if (f > 0) {
      ventana('frente', 14.32, 15.25, s, h, W, V(f % 2 ? 1 : 2));
      ventana('frente', 15.65, 16.58, s, h, W, { vidrio: vid[(f + 2) % 5], marco: MARCO, nx: 2 });
      caja(14.3, 16.6, s - 0.07, s, W - 0.07, W, 'liso', REM);
    }
  }

  // ---------- ground floor, right half: wide windows ----------
  const s = S0, h = S0 + VH;
  caja(12.1, 15.0, T, s - 0.07, 1.35, W, 'liso', GRIS);
  caja(12.1, 15.05, s - 0.07, s, 1.3, W, 'liso', REM);
  caja(12.1, 14.95, s, h, G, W, 'liso', MARCO);
  ventana('frente', 12.1, 12.5, s, h, G, V(4));
  ventana('frente', 12.5, 14.15, s, h, G, V(3));
  ventana('frente', 14.15, 14.95, s, h, G, V(1));
  ventana('der', G, W, s, h, 14.95, V(2));
  caja(15.5, 18.9, T, s - 0.07, 1.35, W, 'liso', GRIS);
  caja(15.45, 18.9, s - 0.07, s, 1.3, W, 'liso', REM);
  caja(15.55, 18.9, s, h, G, W, 'liso', MARCO);
  ventana('frente', 15.55, 16.6, s, h, G, V(1));
  ventana('frente', 16.6, 18.1, s, h, G, V(3));
  ventana('frente', 18.1, 18.9, s, h, G, V(1));
  ventana('izq', G, W, s, h, 15.55, V(2));
  // diamond security grilles
  const rombos = (x0, x1, nx, ny) => {
    const dx = (x1 - x0) / nx, dy = VH / ny, z = G - 0.05, t = 0.018;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const a = x0 + i * dx, b = a + dx, y0 = s + j * dy, y1 = y0 + dy;
      const up = (i + j) % 2 === 0;
      const p = up ? y0 : y1, r = up ? y1 : y0;
      cuad([a, p - t, z], [b, r - t, z], [b, r + t, z], [a, p + t, z], 'metal', NEGRO);
    }
  };
  rombos(15.62, 16.53, 4, 4);
  rombos(18.17, 18.83, 3, 4);
  // flower pots on the sills
  caja(12.75, 12.98, s, s + 0.2, 1.31, 1.44, 'liso', 0x4fa03a);
  caja(14.3, 14.54, s, s + 0.2, 1.31, 1.44, 'liso', 0xb8322c);
  caja(17.2, 17.4, s, s + 0.17, 1.31, 1.44, 'liso', 0x55418c);

  // ---------- top band, coping and spotlights ----------
  const yb = S0 + 4 * H + VH;
  for (const [a, b] of [[1.4, 9.0], [12.1, 18.9]]) {
    caja(a, b, yb, TOP - 0.08, 1.3, W + 0.5, 'liso', GRIS);
    caja(a, b, TOP - 0.08, TOP, 1.24, W + 0.55, 'liso', REM);
  }
  for (const x of [3.1, 6.7, 14.5, 17.2]) {
    caja(x - 0.07, x + 0.07, 14.05, 14.2, 1.12, 1.3, 'metal', 0x6b6e76);
  }
  aviso('frente', 13.1, 13.55, yb - 0.95, yb - 0.2, G - 0.065, 'VENTA', { fondo: 0xe6e0c8, tinta: 0x2d5f9a });

  // ---------- roofs ----------
  inclinado(0, 20.1, 14.6, 2.4, 16.0, 9.7, 'liso', TEJA);
  inclinado(0, 20.1, 16.0, 9.7, 14.6, 17, 'liso', TEJA);
  for (const x of [0, 20.1]) {
    cuad([x, 16.0, 9.7], [x, 14.6, 17], [x, 14.6, 9.7], [x, 14.6, 2.4], 'concreto', 0xa7a498);
  }
  caja(6.9, 7.8, 14.6, 16.65, 7, 7.9, 'liso', GRIS2);
  caja(6.8, 7.9, 16.65, 16.8, 6.9, 8.0, 'metal', REM);
  caja(13.2, 15.6, 14.6, 15.95, 6, 8, 'ladrillo', LAD2);
  ventana('frente', 13.4, 15.4, 15.45, 15.85, 6, { vidrio: vid[1], marco: 0xb5b5b0, nx: 4 });
  techo(6, 14, 17, 21, 14.62, 'concreto', 0x85857f);
  techo(1.2, 18.9, 21, 34, 14.62, 'concreto', 0x85857f);
  caja(1.2, 18.9, 14.6, 15.0, 21, 21.2, 'liso', CREMA);
  caja(1.2, 18.9, 14.6, 15.0, 33.8, 34, 'liso', CREMA);
  caja(1.2, 1.4, 14.6, 15.0, 21.2, 33.8, 'liso', CREMA);
  caja(18.7, 18.9, 14.6, 15.0, 21.2, 33.8, 'liso', CREMA);

  // ---------- inferred courtyard, side and rear windows ----------
  for (let f = 0; f < 5; f++) {
    const y0 = S0 + f * H, y1 = y0 + VH;
    for (const [a, b] of [[1.2, 2.8], [3.6, 5.2], [14.8, 16.4], [17.2, 18.8]]) {
      ventana('fondo', a, b, y0, y1, 17, { vidrio: vid[(f + 1) % 5], marco: MARCO, nx: 2 });
    }
    for (const [a, b] of [[2.2, 4.6], [15.4, 17.8]]) {
      ventana('frente', a, b, y0, y1, 21, { vidrio: vid[(f + 3) % 5], marco: MARCO, nx: 2 });
    }
    for (const a of [2.2, 5.6, 9.0, 12.4, 15.6]) {
      ventana('fondo', a, a + 2.1, y0, y1, 34, { vidrio: vid[(f + 2) % 5], marco: MARCO, nx: 2 });
    }
    for (const a of [23.5, 29.5]) {
      ventana('izq', a, a + 1.6, y0, y1, 1.2, V(f));
      ventana('der', a, a + 1.6, y0, y1, 18.9, V(f + 1));
    }
  }
}
