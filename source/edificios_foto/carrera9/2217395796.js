export const medidas = { ancho: 47.6, fondo: 17.8, alto: 33.1 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb26a4b, AZUL = 0x25398c, GRIS = 0x8c908d, GRISOSC = 0x6f7371;
  const CONC = 0x9b9990, MARCO = 0xd9dad6, VID = 0x7d8a93, ACERO = 0xb4b8ba;
  const H = 2.6, BASE = 0.6, N = 12, ZC = 1.4, ZB = 16.2, ZF = 17.5;
  const TOPE = 31.8, PRETIL = 32.4;
  const fy = (n) => BASE + (n - 1) * H; // floor level of storey n (1..12)
  const balcAzul = (n) => n === 12 || n === 10 || n === 8 || n === 6 || n === 4 || n === 3;
  const PARES = [4, 7, 10]; // blue panels cover storeys n and n+1

  // offset outwards from a wall plane
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;

  // economical window for secondary faces
  function vent2(cara, a0, a1, y0, y1, p, partes) {
    pano(cara, a0, a1, y0, y1, fuera(cara, p, 0.02), 'liso', MARCO);
    pano(cara, a0 + 0.06, a1 - 0.06, y0 + 0.06, y1 - 0.06, fuera(cara, p, 0.035), 'vidrio', VID);
    for (let i = 1; i < partes; i++) {
      const m = a0 + (a1 - a0) * i / partes;
      pano(cara, m - 0.025, m + 0.025, y0 + 0.06, y1 - 0.06, fuera(cara, p, 0.05), 'liso', MARCO);
    }
  }

  // horizontal joints of the grey cladding
  function juntas(cara, a0, a1, p) {
    for (let n = 1; n <= N; n++) {
      for (let k = 0; k < 2; k++) {
        const y = fy(n) + k * H / 2;
        pano(cara, a0, a1, y, y + 0.05, fuera(cara, p, 0.01), 'liso', GRISOSC);
      }
    }
  }

  const yWin = (n, chica) => [fy(n) + (chica ? 1.25 : 0.8), fy(n) + 2.15];

  // blue projecting panel, two storeys high, with real openings
  function panelAzul(x0, x1, n, cols) {
    const y0 = fy(n) + 0.2, y1 = fy(n + 1) + 2.5, z0 = -0.22, z1 = 0;
    let x = x0;
    for (const c of cols) {
      caja(x, c[0], y0, y1, z0, z1, 'liso', AZUL);
      const a = yWin(n, c[2]), b = yWin(n + 1, c[2]);
      caja(c[0], c[1], y0, a[0], z0, z1, 'liso', AZUL);
      caja(c[0], c[1], a[1], b[0], z0, z1, 'liso', AZUL);
      caja(c[0], c[1], b[1], y1, z0, z1, 'liso', AZUL);
      x = c[1];
    }
    caja(x, x1, y0, y1, z0, z1, 'liso', AZUL);
  }

  function balcon(a0, a1, n, extremoIzq) {
    const f = fy(n);
    // glazing at the back of the recess
    const g0 = a0 + 0.3, g1 = a1 - 0.3;
    vent2('frente', g0, g1, f + 0.04, f + 2.2, ZC, 4);
    if (n === 1) {
      caja(a0, a1, 0, f, -1.2, ZC, 'ladrillo', LAD);
      caja(a0, a1, f, f + 0.25, -1.2, -1.05, 'ladrillo', LAD);
    } else {
      caja(a0, a1, f - 0.2, f, -1.05, ZC, 'concreto', CONC);
    }
    const azul = balcAzul(n);
    const mat = azul ? 'liso' : 'ladrillo', col = azul ? AZUL : LAD;
    const alto = n === 1 ? 0.25 : (azul ? 0.5 : 0.4);
    const e0 = extremoIzq ? a0 : a1 - 0.15;
    if (n > 1) {
      caja(a0, a1, f - 0.28, f + alto, -1.2, -1.05, mat, col);
      caja(e0, e0 + 0.15, f - 0.28, f + alto, -1.05, 0, mat, col);
      if (azul) {
        const m = (a0 + a1) / 2 + (extremoIzq ? 0.35 : -0.35);
        caja(m - 0.8, m + 0.8, f + alto, f + 0.88, -1.2, -1.05, mat, col);
      }
    }
    // steel railing: horizontal tubes and posts
    const r = f + 1.05;
    caja(a0, a1, r - 0.05, r, -1.15, -1.1, 'metal', ACERO);
    const my = (f + alto + r) / 2;
    caja(a0, a1, my - 0.02, my + 0.02, -1.14, -1.1, 'metal', ACERO);
    for (let i = 0; i < 5; i++) {
      const x = a0 + 0.02 + (a1 - a0 - 0.09) * i / 4;
      pano('frente', x, x + 0.05, f + alto, r, -1.12, 'metal', ACERO);
    }
    caja(e0 + 0.05, e0 + 0.1, r - 0.05, r, -1.1, 0, 'metal', ACERO);
  }

  function pergola(a0, a1) {
    caja(a0, a1, 31.42, 31.66, -1.12, -0.96, 'liso', AZUL);
    const k = 7;
    for (let i = 0; i < k; i++) {
      const x = a0 + (a1 - a0 - 0.12) * i / (k - 1);
      caja(x, x + 0.12, 31.48, 31.68, -0.96, ZC, 'liso', AZUL);
    }
  }

  // t: x0,x1 tower limits; b1,b2 balcony ranges; cols windows; pans blue panels
  function torre(t) {
    const { x0, x1, b1, b2, cols, pans } = t;
    // grey core
    caja(x0, x1, 0, TOPE, ZC, ZB, 'liso', GRIS);
    techo(x0, x1, ZC, ZB, TOPE + 0.02, 'concreto', 0x77766f);
    // brick front wings and central pier
    caja(x0, b1[0], 0, PRETIL, 0, ZC, 'ladrillo', LAD);
    caja(b2[1], x1, 0, PRETIL, 0, ZC, 'ladrillo', LAD);
    caja(b1[1], b2[0], 0, 33.0, -0.95, ZC + 0.4, 'ladrillo', LAD);
    // grey wall above the penthouse terraces
    caja(b1[0], b1[1], TOPE, 32.9, ZC, ZC + 0.4, 'concreto', GRIS);
    caja(b2[0], b2[1], TOPE, 32.9, ZC, ZC + 0.4, 'concreto', GRIS);
    // side parapets
    caja(x0, x0 + 0.2, TOPE, PRETIL, ZC, ZB, 'liso', GRIS);
    caja(x1 - 0.2, x1, TOPE, PRETIL, ZC, ZB, 'liso', GRIS);
    // rooftop machine room
    const xm = (x0 + x1) / 2;
    caja(xm - 2.2, xm + 2.2, TOPE, 33.1, 7, 11, 'concreto', GRIS);

    // blue panels, main facade
    for (const p of pans) for (const n of PARES) panelAzul(p.x0, p.x1, n, p.cols);
    // front windows
    for (const c of cols) {
      for (let n = 1; n <= N; n++) {
        const y = yWin(n, c[2]);
        if (n === 1) {
          ventana('frente', c[0], c[1], y[0], y[1], 0, { vidrio: VID, marco: MARCO, nx: c[2] ? 2 : 6 });
        } else {
          ventana('frente', c[0], c[1], y[0], y[1], 0, { vidrio: VID, marco: MARCO });
          const m = (c[0] + c[1]) / 2;
          pano('frente', m - 0.03, m + 0.03, y[0], y[1], -0.04, 'liso', MARCO);
        }
      }
    }
    // balconies
    for (let n = 1; n <= N; n++) {
      balcon(b1[0], b1[1], n, true);
      balcon(b2[0], b2[1], n, false);
    }
    pergola(b1[0], b1[1]);
    pergola(b2[0], b2[1]);

    // rear facade (inferred, same rhythm)
    caja(x0, b1[0], 0, PRETIL, ZB, ZF, 'ladrillo', LAD);
    caja(b2[1], x1, 0, PRETIL, ZB, ZF, 'ladrillo', LAD);
    caja(b1[1], b2[0], 0, 33.0, ZB, 17.65, 'ladrillo', LAD);
    for (const b of [b1, b2]) {
      caja(b[0], b[1], TOPE - 0.2, PRETIL, ZB, ZF, 'concreto', GRIS);
      caja(b[0], b[1], 0, BASE, ZB, ZF, 'ladrillo', LAD);
      for (let n = 1; n <= N; n++) {
        const f = fy(n);
        vent2('fondo', b[0] + 0.3, b[1] - 0.3, f + 0.04, f + 2.2, ZB, 3);
        if (n > 1) {
          const az = balcAzul(n);
          caja(b[0], b[1], f - 0.25, f + 0.85, ZB + 0.05 - 0.05, 17.62, az ? 'liso' : 'ladrillo', az ? AZUL : LAD);
        }
      }
    }
    for (const p of pans) {
      for (const n of PARES) {
        caja(p.x0, p.x1, fy(n) + 0.2, fy(n + 1) + 2.5, ZF, ZF + 0.1, 'liso', AZUL);
      }
    }
    for (const c of cols) {
      let enPanel = false;
      for (const p of pans) if (c[0] > p.x0 && c[1] < p.x1) enPanel = true;
      for (let n = 1; n <= N; n++) {
        const y = yWin(n, c[2]);
        const azul = enPanel && n >= 4 && (n - 4) % 3 < 2 && n < 12;
        vent2('fondo', c[0], c[1], y[0], y[1], azul ? ZF + 0.1 : ZF, 2);
      }
    }
  }

  // ---- LEFT TOWER ----
  const L = 0.5;
  const lw = [[L + 0.8, L + 2.4, false], [L + 3.45, L + 4.15, true], [L + 5.1, L + 6.6, false]];
  const lp = [[L + 19.7, L + 21.2, false]];
  torre({
    x0: L, x1: 22.5,
    b1: [L + 7.1, L + 11.5], b2: [L + 12.3, L + 16.7],
    cols: [lw[0], lw[1], lw[2], [L + 17.1, L + 18.6, false], lp[0]],
    pans: [
      { x0: L + 0.12, x1: L + 7.0, cols: lw },
      { x0: L + 19.2, x1: L + 21.7, cols: lp }
    ]
  });

  // ---- RIGHT TOWER ----
  const R = 25.4;
  const ra = [[R + 1.2, R + 2.7, false]];
  const rb = [[R + 18.0, R + 19.5, false]];
  torre({
    x0: R, x1: 46.1,
    b1: [R + 5.8, R + 9.95], b2: [R + 10.75, R + 14.9],
    cols: [ra[0], [R + 3.95, R + 5.4, false], [R + 15.3, R + 16.75, false], rb[0]],
    pans: [
      { x0: R + 0.7, x1: R + 3.2, cols: ra },
      { x0: R + 17.5, x1: R + 20.0, cols: rb }
    ]
  });

  // ---- RECESSED CONNECTOR ----
  caja(22.5, 25.4, 0, 31.6, 3.5, 14.3, 'liso', GRIS);
  techo(22.5, 25.4, 3.5, 14.3, 31.62, 'concreto', 0x77766f);
  juntas('frente', 22.5, 25.4, 3.5);
  juntas('fondo', 22.5, 25.4, 14.3);
  for (let n = 1; n <= N; n++) {
    const y = yWin(n, false);
    if (n > 1) {
      ventana('frente', 22.9, 24.3, y[0], y[1], 3.5, { vidrio: VID, marco: MARCO });
    }
    vent2('fondo', 23.2, 24.7, y[0], y[1], 14.3, 2);
  }
  // entrance between the towers
  ventana('frente', 22.9, 25.0, 0.05, 2.4, 3.5, { vidrio: 0x55626a, marco: 0x50565a, nx: 2 });
  caja(22.5, 25.4, 2.5, 2.68, 2.3, 3.5, 'concreto', CONC);

  // ---- SIDE BAYS (grey cladding, blue strips of small windows) ----
  const XR = 47.48, XL = 0.12;
  caja(46.1, XR, 0, PRETIL, 3.5, 14.3, 'liso', GRIS);
  caja(XL, L, 0, PRETIL, 3.5, 14.3, 'liso', GRIS);
  juntas('frente', 46.1, XR, 3.5);
  const lados = [['der', XR, 46.1], ['izq', XL, L]];
  for (const [cara, pBay, pMuro] of lados) {
    juntas(cara, 3.5, 14.3, pBay);
    juntas(cara, ZC, 3.5, pMuro);
    juntas(cara, 14.3, ZB, pMuro);
    for (const zc of [7.8, 10.0]) {
      pano(cara, zc - 0.36, zc + 0.36, 1.8, 31.4, fuera(cara, pBay, 0.02), 'liso', AZUL);
      for (let n = 1; n <= N; n++) {
        const f = fy(n);
        vent2(cara, zc - 0.36, zc + 0.36, f + 1.3, f + 2.15, fuera(cara, pBay, 0.02), 2);
      }
    }
    for (let n = 1; n <= N; n++) {
      const y = yWin(n, false);
      vent2(cara, 1.95, 3.25, y[0], y[1], pMuro, 2);
      vent2(cara, 14.6, 15.9, y[0], y[1], pMuro, 2);
    }
  }
  // inner flanks facing the connector
  juntas('der', ZC, 3.5, 22.5);
  juntas('izq', ZC, 3.5, 25.4);
  juntas('der', 14.3, ZB, 22.5);
  juntas('izq', 14.3, ZB, 25.4);
}
