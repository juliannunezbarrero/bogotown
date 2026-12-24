export const medidas = { ancho: 19.7, fondo: 50.6, alto: 19.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa7674b, BLA = 0xd9d5cb, CRE = 0xc9c3b6, OSC = 0x2b3038, VID = 0x5b6b78, MAR = 0x3a3c3f, GRI = 0x8b8984;
  const PB = 3.2, HP = 2.8, N = 5, H = PB + HP * N, HT = H + 0.9;
  const X0 = 0.15, X1 = 19.5;
  const C = 0.8944, S = 0.4472;

  // ---------- oblique main facade: u along it, d outwards ----------
  const P = (u, y, d) => [0.413 + u * C - d * S, y, 10.426 - u * S - d * C];
  const UA = (X0 - 0.413) / C, UB = (X1 - 0.413) / C;
  const ZA = 10.426 - UA * S, ZB = 10.426 - UB * S;
  const op = (a, b, y0, y1, d, m, c) => cuad(P(a, y0, d), P(b, y0, d), P(b, y1, d), P(a, y1, d), m, c);
  const ob = (a, b, y0, y1, d0, d1, m, c) => {
    op(a, b, y0, y1, d1, m, c);
    cuad(P(a, y1, d1), P(b, y1, d1), P(b, y1, d0), P(a, y1, d0), m, c);
    cuad(P(a, y0, d0), P(b, y0, d0), P(b, y0, d1), P(a, y0, d1), m, c);
    cuad(P(a, y0, d0), P(a, y0, d1), P(a, y1, d1), P(a, y1, d0), m, c);
    cuad(P(b, y0, d1), P(b, y0, d0), P(b, y1, d0), P(b, y1, d1), m, c);
  };
  const ov = (a, b, y0, y1, d, nx, marco) => {
    ob(a, b, y0, y1, d, d + 0.05, 'metal', marco);
    const g = 0.07, w = (b - a - g) / nx;
    for (let i = 0; i < nx; i++)
      op(a + g + i * w, a + (i + 1) * w, y0 + g, y1 - g, d + 0.07, 'vidrio', VID);
  };
  const obar = (a, b, y, d) => {
    ob(a, b, y + 0.95, y + 1.02, d - 0.05, d, 'metal', MAR);
    ob(a, b, y + 0.08, y + 0.12, d - 0.04, d, 'metal', MAR);
    const n = Math.round((b - a) / 0.2);
    for (let i = 0; i <= n; i++) {
      const u = a + (b - a - 0.03) * i / n;
      op(u, u + 0.03, y, y + 0.97, d - 0.02, 'metal', MAR);
    }
    for (const u of [a, b]) {
      cuad(P(u, y + 0.95, 0), P(u, y + 0.95, d), P(u, y + 1.02, d), P(u, y + 1.02, 0), 'metal', MAR);
      for (let k = 1; k < 4; k++) {
        const q = d * k / 4;
        cuad(P(u, y, q), P(u, y, q + 0.03), P(u, y + 0.97, q + 0.03), P(u, y + 0.97, q), 'metal', MAR);
      }
    }
  };
  const persiana = (a, b, y0, y1, d) => {
    ob(a, b, y0, y1, d, d + 0.04, 'metal', OSC);
    const n = Math.floor((y1 - y0) / 0.16);
    for (let i = 0; i < n; i++) {
      const y = y0 + 0.05 + i * 0.16;
      cuad(P(a + 0.05, y, d + 0.11), P(b - 0.05, y, d + 0.11), P(b - 0.05, y + 0.1, d + 0.04), P(a + 0.05, y + 0.1, d + 0.04), 'metal', 0x474d57);
    }
  };

  // ---------- massing ----------
  const vol = (x0, x1, z0, z1, m, c) => {
    caja(x0, x1, 0, PB, z0, z1, 'liso', BLA);
    caja(x0, x1, PB, H, z0, z1, m, c);
    techo(x0, x1, z0, z1, H + 0.02, 'concreto', GRI);
  };
  vol(X0, X1, ZA, 17, 'liso', BLA);
  vol(1.25, X1, 17, 22, 'ladrillo', LAD);
  vol(X0, X1, 22, 23.3, 'ladrillo', LAD);
  vol(X0, 9.9, 23.3, 31.35, 'ladrillo', LAD);
  vol(X0, X1, 31.35, 37.85, 'ladrillo', LAD);
  vol(X0, 14.9, 37.85, 42.25, 'ladrillo', LAD);
  vol(X0, X1, 42.25, 50.5, 'ladrillo', LAD);

  // front wedge
  op(UA, UB, 0, PB, 0, 'liso', BLA);
  op(UA, UB, PB, HT, 0, 'ladrillo', LAD);
  pano('der', ZB, ZA, 0, PB, X1, 'liso', BLA);
  pano('der', ZB, 17, PB, H, X1 + 0.01, 'ladrillo', LAD);
  cuad([X0, H + 0.02, ZA], [X1, H + 0.02, ZB], [X1, H + 0.02, ZA], [9.8, H + 0.02, ZA], 'concreto', GRI);

  // ---------- main facade, upper floors ----------
  ob(0.1, 4.6, PB, HT, 0, 0.3, 'liso', BLA);
  for (let f = 0; f < N; f++) {
    const y = PB + f * HP;
    // white bay with three-pane windows
    ov(0.8, 3.8, y + 0.95, y + 2.35, 0.3, 3, MAR);
    ob(0.7, 3.9, y + 0.86, y + 0.95, 0.3, 0.38, 'liso', CRE);
    op(0.1, 4.6, y - 0.02, y + 0.02, 0.31, 'liso', 0xaaa69c);
    // brick bay with balconies
    ob(4.6, 8, y - 0.1, y + 0.12, 0, 0.62, 'liso', BLA);
    ov(5, 7.6, y + 0.12, y + 2.35, 0, 3, MAR);
    obar(4.68, 7.92, y + 0.12, 0.6);
    // centre: white spandrels and ribbon windows
    ob(8, 15, y - 0.1, y + 0.85, 0, 0.3, 'liso', BLA);
    ov(8.3, 11.3, y + 0.85, y + 2.4, 0, 3, MAR);
    ov(11.7, 14.7, y + 0.85, y + 2.4, 0, 3, MAR);
    ob(8.1, 14.9, y + 1.08, y + 1.13, 0.2, 0.25, 'metal', MAR);
    for (let k = 0; k <= 6; k++) {
      const u = 8.1 + k * 1.125;
      ob(u, u + 0.05, y + 0.85, y + 1.1, 0.2, 0.25, 'metal', MAR);
    }
    // right: brick with white floor bands
    ob(15, 21.2, y - 0.1, y + 0.2, 0, 0.12, 'liso', BLA);
    ov(15.6, 17.8, y + 0.9, y + 2.35, 0, 2, MAR);
    ov(18.4, 20.6, y + 0.9, y + 2.35, 0, 2, MAR);
    ob(15.5, 17.9, y + 0.8, y + 0.9, 0, 0.1, 'liso', CRE);
    ob(18.3, 20.7, y + 0.8, y + 0.9, 0, 0.1, 'liso', CRE);
  }
  ob(4.6, 8, H - 0.1, H + 0.12, 0, 0.62, 'liso', BLA);
  ob(8, 15, H - 0.1, HT, 0, 0.3, 'liso', BLA);
  ob(15, 21.2, H - 0.1, H + 0.15, 0, 0.12, 'liso', BLA);

  // ---------- main facade, ground floor ----------
  ob(0.1, 21.2, 0, 0.35, 0, 0.08, 'concreto', 0x9a978f);
  for (const y of [1.1, 1.9, 2.7]) op(0, 21.2, y, y + 0.03, 0.01, 'liso', 0xa9a69e);
  persiana(0.8, 3.8, 0.7, 2.6, 0.01);
  persiana(4.9, 7.7, 0.7, 2.6, 0.01);
  persiana(12.2, 15.2, 0.7, 2.6, 0.01);
  persiana(16.4, 20.4, 0.7, 2.6, 0.01);
  ov(8.8, 11.2, 0.05, 2.5, 0.08, 3, MAR);
  ob(8.4, 11.6, 2.62, 2.82, 0, 0.64, 'concreto', CRE);

  // ---------- left side ----------
  const filaV = (cara, a0, a1, p, n, w, nx) => {
    for (let f = 0; f < N; f++) {
      const y = PB + f * HP;
      for (let i = 0; i < n; i++) {
        const c = a0 + (a1 - a0) * (i + 0.5) / n;
        ventana(cara, c - w / 2, c + w / 2, y + 0.95, y + 2.35, p, { vidrio: VID, marco: MAR, nx, ny: 1 });
      }
    }
  };
  filaV('izq', ZA + 0.3, 16.8, X0, 2, 2.2, 3);
  for (let f = 0; f < N; f++) {
    const y = PB + f * HP;
    caja(X0, 1.25, y - 0.1, y + 0.12, 17, 22, 'liso', BLA);
    ventana('izq', 17.6, 21.4, y + 0.12, y + 2.35, 1.25, { vidrio: VID, marco: MAR, nx: 4 });
    baranda('izq', 17.05, 21.95, y + 0.12, 0.22, { alto: 0.95, color: MAR, cada: 0.2 });
  }
  caja(X0, 1.25, H - 0.1, H + 0.02, 17, 22, 'liso', BLA);
  filaV('izq', 23, 50, X0, 7, 2.1, 2);
  for (let f = 0; f <= N; f++) {
    const y = PB + f * HP;
    caja(0.1, X0, y - 0.1, y + 0.12, 22, 50.5, 'liso', BLA);
    caja(X0, X1, y - 0.1, y + 0.12, 50.5, 50.55, 'liso', BLA);
    caja(X1, X1 + 0.05, y - 0.1, y + 0.12, ZB + 0.05, 23.3, 'liso', BLA);
  }
  for (const z of [11.5, 24, 29, 34, 39, 44]) {
    pano('izq', z, z + 3.4, 0.7, 2.6, X0 - 0.02, 'metal', OSC);
    for (let k = 0; k < 9; k++)
      pano('izq', z + 0.05, z + 3.35, 0.78 + k * 0.2, 0.86 + k * 0.2, X0 - 0.04, 'metal', 0x474d57);
  }

  // ---------- right side, courtyard and back ----------
  filaV('der', 2, 22.5, X1 + 0.01, 5, 1.8, 2);
  filaV('der', 24, 30.6, 9.9, 2, 2, 2);
  filaV('fondo', 10.8, 18.8, 23.3, 2, 2, 2);
  filaV('frente', 10.8, 18.8, 31.35, 2, 2, 2);
  filaV('der', 32, 37.4, X1, 1, 2, 2);
  filaV('der', 38.4, 41.8, 14.9, 1, 1.6, 2);
  filaV('der', 43, 50, X1, 2, 1.8, 2);
  filaV('fondo', 0.8, 18.9, 50.5, 5, 2.2, 2);
  rejilla(1, 18.6, 0.8, 2.6, 4, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 50.5, { vidrio: VID, marco: MAR, nx: 3 }), { margenX: 0.8, margenY: 0 });

  // ---------- roof: parapets, stair core, equipment ----------
  const t = 0.16;
  const px = (x0, x1, z0, m, c) => caja(x0, x1, H, HT, z0, z0 + t, m, c);
  const pz = (x0, z0, z1, m, c) => caja(x0, x0 + t, H, HT, z0, z1, m, c);
  pz(X0, ZA, 17, 'liso', BLA);
  px(X0, 1.25, 17 - t, 'liso', BLA);
  pz(1.25, 17, 22, 'ladrillo', LAD);
  px(X0, 1.25, 22, 'ladrillo', LAD);
  pz(X0, 22, 50.5, 'ladrillo', LAD);
  px(X0, X1, 50.5 - t, 'ladrillo', LAD);
  pz(X1 - t, 42.25, 50.5, 'ladrillo', LAD);
  px(14.9, X1, 42.25, 'ladrillo', LAD);
  pz(14.9 - t, 37.85, 42.25, 'ladrillo', LAD);
  px(14.9, X1, 37.85 - t, 'ladrillo', LAD);
  pz(X1 - t, 31.35, 37.85, 'ladrillo', LAD);
  px(9.9, X1, 31.35, 'ladrillo', LAD);
  pz(9.9 - t, 23.3, 31.35, 'ladrillo', LAD);
  px(9.9, X1, 23.3 - t, 'ladrillo', LAD);
  pz(X1 - t, ZB + 0.1, 23.3, 'ladrillo', LAD);
  ob(0.1, 21.2, HT - 0.02, HT + 0.08, -0.2, 0.34, 'concreto', CRE);

  caja(7, 12, H, H + 2.5, 15, 20, 'ladrillo', LAD);
  caja(6.9, 12.1, H + 2.45, H + 2.6, 14.9, 20.1, 'concreto', CRE);
  pano('der', 16.5, 17.5, H + 0.02, H + 2.1, 12.02, 'metal', MAR);
  caja(4, 8.5, H, H + 2.3, 33, 37, 'liso', BLA);
  caja(3.9, 8.6, H + 2.25, H + 2.4, 32.9, 37.1, 'concreto', CRE);
  caja(2.6, 3.4, H, H + 2.1, 13, 13.8, 'ladrillo', LAD);
  caja(2.5, 3.5, H + 2.1, H + 2.25, 12.9, 13.9, 'concreto', CRE);
  caja(14, 15.6, H, H + 1.1, 12, 13.4, 'metal', 0x9da1a3);
  caja(12, 13.6, H, H + 1.1, 45, 46.4, 'metal', 0x9da1a3);
}
