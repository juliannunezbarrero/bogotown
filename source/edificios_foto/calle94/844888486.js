export const medidas = { ancho: 15.2, fondo: 32.8, alto: 23.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const SAL = 0xcb7c5c, CRE = 0xd6cbb0, BRI = 0x9c8768, PIZ = 0x30333a, BLA = 0xf0f0ea,
        VID = 0x6f8296, NEG = 0x24252a, MAD = 0x8a5a35;
  const L = 3.5, D = 32.5, H0 = 3.9, H1 = 19.2, PISO = 3.05;
  // the right-hand wall follows the slanted lot boundary
  const X = z => 14.72 - 0.0398 * z;
  const P = (f, a, y, o) =>
    f === 'frente' ? [a, y, -o] :
    f === 'fondo' ? [a, y, D + o] :
    f === 'izq' ? [L - o, y, a] : [X(a) + o, y, a];
  const q4 = (f, a, b, c, d, o, m, col) =>
    cuad(P(f, a[0], a[1], o), P(f, b[0], b[1], o), P(f, c[0], c[1], o), P(f, d[0], d[1], o), m, col);
  const q = (f, a0, a1, y0, y1, o, m, col) => q4(f, [a0, y0], [a1, y0], [a1, y1], [a0, y1], o, m, col);
  const b = (f, a0, a1, y0, y1, o0, o1, m, col) => {
    if (f === 'frente') caja(a0, a1, y0, y1, -o1, -o0, m, col);
    else if (f === 'fondo') caja(a0, a1, y0, y1, D + o0, D + o1, m, col);
    else if (f === 'izq') caja(L - o1, L - o0, y0, y1, a0, a1, m, col);
    else {
      q(f, a0, a1, y0, y1, o1, m, col);
      cuad(P(f, a0, y1, o0), P(f, a1, y1, o0), P(f, a1, y1, o1), P(f, a0, y1, o1), m, col);
      cuad(P(f, a0, y0, o0), P(f, a1, y0, o0), P(f, a1, y0, o1), P(f, a0, y0, o1), m, col);
      cuad(P(f, a0, y0, o0), P(f, a0, y0, o1), P(f, a0, y1, o1), P(f, a0, y1, o0), m, col);
      cuad(P(f, a1, y0, o0), P(f, a1, y0, o1), P(f, a1, y1, o1), P(f, a1, y1, o0), m, col);
    }
  };

  // ---------- Glazing: wide fixed pane + narrow casement with low transom ----------
  const vidrios = (f, g0, g1, y0, y1, o) => {
    const m = g0 + 0.6 * (g1 - g0), t = y0 + 0.3 * (y1 - y0);
    if (f === 'frente') {
      ventana(f, g0, m, y0, y1, -o, { vidrio: VID, marco: BLA, grosor: 0.06, saliente: 0.05 });
      ventana(f, m, g1, t, y1, -o, { vidrio: VID, marco: BLA, grosor: 0.08, saliente: 0.06 });
      ventana(f, m, g1, y0, t, -o, { vidrio: VID, marco: BLA, grosor: 0.08, saliente: 0.06 });
    } else {
      q(f, g0, g1, y0, y1, o + 0.025, 'liso', BLA);
      q(f, g0 + 0.06, m - 0.04, y0 + 0.06, y1 - 0.06, o + 0.045, 'vidrio', VID);
      q(f, m + 0.05, g1 - 0.07, t + 0.04, y1 - 0.07, o + 0.045, 'vidrio', VID);
      q(f, m + 0.05, g1 - 0.07, y0 + 0.07, t - 0.04, o + 0.045, 'vidrio', VID);
    }
  };

  // ---------- Window with cream surround, shallow arch and keystone ----------
  const win = (f, c, w, base, corta) => {
    const a0 = c - w / 2, a1 = c + w / 2, j = 0.25, y0 = base + 0.05, y1 = base + 2.25;
    b(f, a0, a0 + j, y0, y1, 0, 0.1, 'concreto', CRE);
    b(f, a1 - j, a1, y0, y1, 0, 0.1, 'concreto', CRE);
    b(f, a0, a1, y1, y1 + 0.2, 0, 0.1, 'concreto', CRE);
    b(f, a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, 0, 0.18, 'concreto', 0xb9a888);
    q4(f, [a0, y1 + 0.2], [a1, y1 + 0.2], [a1 - 0.45, y1 + 0.36], [a0 + 0.45, y1 + 0.36], 0.1, 'concreto', CRE);
    b(f, c - 0.13, c + 0.13, y1 + 0.12, y1 + 0.45, 0, 0.14, 'concreto', CRE);
    let g = y0;
    if (corta) {
      g = y0 + 0.8;
      b(f, a0 + j, a1 - j, g - 0.08, g, 0, 0.08, 'concreto', 0xa9775c);
    }
    vidrios(f, a0 + j, a1 - j, g, y1, 0);
  };

  const oct = (f, c, y, rx, ry, o, m, col) => {
    const kx = rx * 0.42, ky = ry * 0.42;
    q(f, c - rx, c + rx, y - ky, y + ky, o, m, col);
    q4(f, [c - rx, y + ky], [c + rx, y + ky], [c + kx, y + ry], [c - kx, y + ry], o, m, col);
    q4(f, [c - rx, y - ky], [c + rx, y - ky], [c + kx, y - ry], [c - kx, y - ry], o, m, col);
  };
  const ovalo = (f, c, y) => {
    oct(f, c, y, 0.5, 0.68, 0.06, 'concreto', CRE);
    oct(f, c, y, 0.32, 0.48, 0.09, 'vidrio', VID);
  };

  // ---------- Main volumes ----------
  caja(L, 13.0, 0, H0, 1.05, 32.2, 'ladrillo', BRI);
  pano('frente', L, X(1) - 0.4, 0, H0, 1.0, 'ladrillo', BRI);
  q('der', 1.0, 32.2, 0, H0, -0.4, 'ladrillo', BRI);
  pano('fondo', L, X(32.2) - 0.4, 0, H0, 32.21, 'ladrillo', BRI);
  caja(L, 13.42, H0, 19.4, 0.02, D, 'liso', SAL);
  pano('frente', L, X(0), H0, H1, 0, 'liso', SAL);
  q('der', 0, D, H0, H1, 0, 'liso', SAL);

  // Low brick pavilion on the left
  caja(0.1, L, 0, 6.6, 0.8, 6, 'ladrillo', BRI);
  caja(0.31, L, 0, 6.6, 6, 32.6, 'ladrillo', BRI);
  caja(0.1, L, 6.6, 6.7, 0.75, 1.05, 'concreto', 0x85735a);
  ventana('frente', 0.75, 1.65, 1.0, 3.3, 0.8, { vidrio: 0x3c4248, marco: MAD, grosor: 0.09 });
  ventana('frente', 1.75, 2.65, 1.0, 3.3, 0.8, { vidrio: 0x3c4248, marco: MAD, grosor: 0.09 });
  caja(0.65, 2.75, 0.88, 1.0, 0.68, 0.8, 'concreto', CRE);
  caja(0.65, 2.75, 3.3, 3.4, 0.7, 0.8, 'concreto', CRE);
  aviso('frente', 0.2, 3.35, 4.75, 5.3, 0.77, 'NH ROYAL PAVILLON', { fondo: BRI, tinta: 0xf4f4f2 });

  // ---------- Ledge over the ground floor ----------
  caja(L, 15.1, 3.72, 3.9, -0.4, 1.05, 'concreto', 0x8f8674);
  caja(L, 14.95, 3.9, 4.05, -0.28, 0.02, 'concreto', CRE);
  b('der', 0, D, 3.72, 3.9, -0.5, 0.42, 'metal', 0xd9d9d4);
  b('der', 0, D, 3.9, 4.05, 0, 0.15, 'concreto', CRE);
  b('fondo', L, 13.42, 3.75, 4.0, -0.4, 0.12, 'concreto', CRE);

  // ---------- Ground floor, front ----------
  ventana('frente', 4.4, 7.3, 0.5, 3.2, 1.0, { vidrio: 0x353b40, marco: MAD, grosor: 0.14, saliente: 0.09, nx: 2 });
  ventana('frente', 8.9, 12.3, 0.5, 3.2, 1.0, { vidrio: 0x353b40, marco: MAD, grosor: 0.14, saliente: 0.09, nx: 2 });
  caja(L, 14.6, 0, 0.6, 0.05, 0.45, 'liso', NEG);
  baranda('frente', L, 14.6, 0.6, 0.2, { alto: 1.0, color: 0x2b2d30, vidrio: 0x8fa09c, cada: 1.8 });

  // ---------- Ground floor, right side: glazing and white posts ----------
  for (let i = 0; i < 8; i++) {
    const z0 = 1.6 + i * 3.8, z1 = z0 + 2.9;
    if (i === 4) {
      q('der', z0, z1, 0, 3.2, -0.37, 'concreto', CRE);
      q('der', z0 + 0.25, z0 + 1.4, 0.05, 2.95, -0.34, 'vidrio', 0x353b40);
      q('der', z0 + 1.5, z1 - 0.25, 0.05, 2.95, -0.34, 'vidrio', 0x353b40);
    } else {
      q('der', z0, z1, 0.4, 3.2, -0.37, 'liso', MAD);
      q('der', z0 + 0.12, z0 + 1.4, 0.52, 3.08, -0.34, 'vidrio', 0x353b40);
      q('der', z0 + 1.5, z1 - 0.12, 0.52, 3.08, -0.34, 'vidrio', 0x353b40);
    }
  }
  for (let i = 0; i < 9; i++) {
    const z = 0.4 + i * 3.95;
    b('der', z, z + 0.14, 0, 3.72, 0.26, 0.4, 'metal', 0xe2e4e2);
  }
  b('der', 0.4, 32.1, 3.4, 3.5, 0.3, 0.36, 'metal', 0xe2e4e2);

  // ---------- Quoins ----------
  const RX = X(0);
  b('frente', L, L + 0.35, 4.05, H1, 0, 0.06, 'concreto', CRE);
  b('frente', RX - 0.35, RX, 4.05, H1, 0, 0.06, 'concreto', CRE);
  b('izq', 0, 0.35, 6.6, H1, 0, 0.06, 'concreto', CRE);
  q('der', 0, 0.35, 4.05, H1, 0.06, 'concreto', CRE);
  q('der', D - 0.35, D, 4.05, H1, 0.06, 'concreto', CRE);
  for (let i = 0; i < 25; i++) {
    const y = 4.08 + i * 0.605, t = y + 0.31;
    b('frente', L + 0.35, L + 0.65, y, t, 0, 0.06, 'concreto', CRE);
    b('frente', RX - 0.65, RX - 0.35, y, t, 0, 0.06, 'concreto', CRE);
    if (y > 6.6) b('izq', 0.35, 0.65, y, t, 0, 0.06, 'concreto', CRE);
    b('der', 0.35, 0.65, y, t, 0, 0.06, 'concreto', CRE);
    q('der', D - 0.65, D - 0.35, y, t, 0.06, 'concreto', CRE);
  }

  // ---------- Five floors of windows ----------
  const colD = [3.2, 7.8, 12.4, 20.2, 24.8, 29.4];
  const colI = [9, 13.5, 19, 24, 29];
  for (let i = 0; i < 5; i++) {
    const y = 4.15 + i * PISO;
    win('frente', 6.05, 2.25, y, false);
    win('frente', 9.4, 2.05, y, true);
    for (const c of colD) win('der', c, 2.1, y, false);
    if (i > 0) {
      ovalo('der', 16.3, y + 1.3);
      ovalo('izq', 4.6, y + 1.3);
      for (const c of colI) win('izq', c, 1.9, y, false);
    }
    win('fondo', 6.0, 2.0, y, false);
    win('fondo', 10.8, 2.0, y, false);
  }
  // Blind arch above the side entrance
  q('der', 15.2, 17.4, 4.05, 5.7, 0.05, 'concreto', CRE);
  q4('der', [15.2, 5.7], [17.4, 5.7], [16.8, 6.25], [15.8, 6.25], 0.05, 'concreto', CRE);
  q('der', 15.5, 17.1, 4.05, 5.65, 0.08, 'liso', 0xb06a4e);

  // ---------- NH HOTELS sign, raised letters ----------
  const LET = 0xc3c8dc;
  const letra = (a0, a1, y0, y1) => caja(a0, a1, y0, y1, -0.22, 0, 'metal', LET);
  letra(10.85, 11.2, 17.2, 17.5);
  letra(11.2, 11.55, 15.45, 17.5);
  letra(11.55, 12.15, 17.2, 17.5);
  letra(12.05, 12.4, 15.45, 17.2);
  letra(12.65, 13.0, 15.45, 17.5);
  letra(13.0, 13.6, 16.33, 16.65);
  letra(13.6, 13.95, 15.45, 17.5);
  aviso('frente', 11.2, 13.95, 14.55, 15.25, -0.03, 'HOTELS', { fondo: SAL, tinta: 0xdfe2ee });

  // ---------- Cornice ----------
  caja(3.25, 14.97, 19.15, 19.4, -0.28, 0.3, 'concreto', CRE);
  caja(3.05, 15.13, 19.4, 19.65, -0.5, 0.3, 'concreto', 0xe0d6bd);
  b('izq', 0.3, D, 19.15, 19.4, -0.3, 0.25, 'concreto', CRE);
  b('izq', 0.3, D, 19.4, 19.65, -0.3, 0.45, 'concreto', 0xe0d6bd);
  b('der', 0.3, D, 19.15, 19.4, -0.3, 0.25, 'concreto', CRE);
  b('der', 0.3, D, 19.4, 19.65, -0.3, 0.42, 'concreto', 0xe0d6bd);
  b('fondo', 3.05, 13.8, 19.15, 19.65, -0.3, 0.25, 'concreto', CRE);

  // ---------- Slate mansard and low hipped top ----------
  const yb = 19.65, yt = 22.4, yr = 23.1, n = 0.9;
  const A = [L, yb, 0], B = [X(0), yb, 0], C = [X(D), yb, D], E = [L, yb, D];
  const a = [L + n, yt, n], bb = [X(n) - n, yt, n], c = [X(D - n) - n, yt, D - n], e = [L + n, yt, D - n];
  const r0 = [8.6, yr, 4.5], r1 = [9.4, yr, 4.5], r2 = [8.9, yr, 28], r3 = [8.1, yr, 28];
  cuad(A, B, bb, a, 'liso', PIZ);
  cuad(B, C, c, bb, 'liso', PIZ);
  cuad(C, E, e, c, 'liso', PIZ);
  cuad(E, A, a, e, 'liso', PIZ);
  cuad(a, bb, r1, r0, 'liso', 0x383b42);
  cuad(bb, c, r2, r1, 'liso', 0x383b42);
  cuad(c, e, r3, r2, 'liso', 0x383b42);
  cuad(e, a, r0, r3, 'liso', 0x383b42);
  cuad(r0, r1, r2, r3, 'liso', 0x383b42);

  // ---------- Dormers ----------
  const buhardilla = (f, k, w) => {
    b(f, k - w / 2, k + w / 2, 19.65, 21.95, -1.0, -0.1, 'concreto', CRE);
    b(f, k - w / 2 - 0.08, k + w / 2 + 0.08, 21.95, 22.1, -1.0, -0.02, 'concreto', CRE);
    vidrios(f, k - w / 2 + 0.22, k + w / 2 - 0.22, 19.95, 21.75, -0.1);
  };
  buhardilla('frente', 6.05, 2.1);
  buhardilla('frente', 9.4, 1.9);
  for (const k of colD) buhardilla('der', k, 1.9);
  for (const k of colI) buhardilla('izq', k, 1.8);
  buhardilla('fondo', 6.0, 1.9);
  buhardilla('fondo', 10.8, 1.9);
  // Round dormer in the middle of the right side
  b('der', 15.75, 16.85, 19.65, 21.7, -1.0, -0.15, 'liso', PIZ);
  oct('der', 16.3, 20.75, 0.5, 0.68, -0.12, 'concreto', CRE);
  oct('der', 16.3, 20.75, 0.32, 0.48, -0.09, 'vidrio', VID);
}
