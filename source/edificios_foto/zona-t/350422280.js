export const medidas = { ancho: 20.9, fondo: 37.5, alto: 22.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const M = 0xcdb98f, M2 = 0xc2ae85, V = 0x1f3b34, G = 0x87939a, G2 = 0x66727a;
  const LAT = 0xbcc1bb, OSC = 0x24272a, TEJ = 0x8c7a60, GRIS = 0x99958c;
  const H = 2.65, N = 6, S0 = 3.7, S1 = 5.1, B0 = 3.2, YB = 2.2, YT = 18.9, YP = 19.45;
  const F = 0.2, L = 1.7, R = 15, RS = 16.8, RT = 20.7, ZA = 7.8, ZB = 21;

  // box attached to a wall plane, projecting d outwards
  const pieza = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p + 0.02, y0, y1, a0, a1, mat, col);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, mat, col);
  };
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;

  // window made of panes with the given relative widths
  const tira = (cara, a0, a1, y0, y1, p, partes, vidrio) => {
    let s = 0;
    for (const w of partes) s += w;
    let a = a0;
    for (const w of partes) {
      const b = a + (a1 - a0) * w / s;
      ventana(cara, a, b, y0, y1, p, { vidrio: vidrio, marco: V, grosor: 0.06, saliente: 0.07 });
      a = b;
    }
  };
  const vent = (cara, a0, a1, f, p, partes, vidrio) => {
    const y = f * H;
    tira(cara, a0, a1, S0 + y, S1 + y, p, partes, vidrio || G);
    pieza(cara, a0, a1, S0 + y - 0.07, S0 + y, p, 0.11, 'metal', V);
  };
  // tall window with the slatted balustrade below
  const mirador = (cara, a0, a1, f, p, partes, vidrio) => {
    const y = f * H, ym = B0 + 0.72 + y;
    tira(cara, a0, a1, ym, S1 + y, p, partes, vidrio || G);
    pieza(cara, a0, a1, B0 + y, ym, p, 0.05, 'metal', V);
    const n = Math.max(2, Math.round((a1 - a0) / 0.2)), w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      pano(cara, a0 + (i + 0.22) * w, a0 + (i + 0.78) * w, B0 + y + 0.08, ym - 0.08, fuera(cara, p, 0.075), 'liso', LAT);
    }
    pieza(cara, a0, a1, ym - 0.07, ym + 0.02, p, 0.12, 'metal', V);
    pieza(cara, a0, a1, B0 + y - 0.04, B0 + y + 0.05, p, 0.12, 'metal', V);
  };

  // ---------- Massing ----------
  caja(L, R, YB, YT, F, ZA, 'concreto', M);
  caja(L, RS, 0, YT, ZA, ZB, 'concreto', M);
  caja(L, RT, 0, YT, ZB, 36, 'concreto', M);
  caja(L, 11, 0, YT, 36, 36.7, 'concreto', M);
  caja(0.3, L, 0, 20.4, 22.8, 28.4, 'concreto', M);
  caja(L, 5, YT, 20.4, 22.8, 28.4, 'concreto', M);

  // recessed semi-basement under the front volume
  caja(2.3, 14.4, 0, YB, 1.2, ZA, 'concreto', M2);
  caja(L, 2.3, 0, YB, F, ZA, 'concreto', M);
  pano('frente', 2.4, 14.3, 1.5, 2.15, 1.18, 'vidrio', OSC);
  for (let i = 0; i <= 8; i++) caja(2.4 + i * 1.45, 2.5 + i * 1.45, 1.5, 2.15, 1.12, 1.2, 'metal', V);
  pano('der', 1.6, 7.4, 1.5, 2.15, 14.42, 'vidrio', OSC);

  // ---------- Parapets ----------
  const t = 0.2;
  caja(L, R, YT, YP, F, F + t, 'concreto', M);
  caja(L, L + t, YT, YP, F + t, 22.8, 'concreto', M);
  caja(R - t, R, YT, YP, F + t, ZA, 'concreto', M);
  caja(R - t, RS, YT, YP, ZA, ZA + t, 'concreto', M);
  caja(RS - t, RS, YT, YP, ZA + t, ZB, 'concreto', M);
  caja(RS - t, RT, YT, YP, ZB, ZB + t, 'concreto', M);
  caja(RT - t, RT, YT, YP, ZB + t, 36, 'concreto', M);
  caja(11, RT - t, YT, YP, 36 - t, 36, 'concreto', M);
  caja(L, 11, YT, YP, 36.7 - t, 36.7, 'concreto', M);
  caja(L, L + t, YT, YP, 28.4, 36.7 - t, 'concreto', M);
  pieza('frente', L, R, YP - 0.08, YP + 0.03, F, 0.05, 'liso', M2);

  // ---------- Main facade ----------
  const pTres = [0.42, 2.1, 0.42], pBal = [1.55, 0.33, 1.5, 0.33, 1.85];
  for (let f = 0; f < N; f++) {
    const g = (f === 3 || f === 5) ? G2 : G;
    mirador('frente', L, 7.3, f, F, pBal, g);
    vent('frente', 8.1, 11.0, f, F, pTres, g);
    vent('frente', 11.95, R, f, F, pTres, f === 3 ? G2 : G);
    // corner returns
    mirador('izq', F, 1.05, f, L, [1], g);
    vent('der', F, 0.95, f, R, [1], f === 3 ? G2 : G);
  }
  aviso('frente', 7.45, 8.4, 2.98, 3.38, F - 0.02, '10-49', { fondo: M, tinta: 0x2b2a26 });

  // ---------- Stepped right-hand volume ----------
  for (let f = 0; f < N; f++) {
    const g = (f === 1 || f === 3) ? G2 : G;
    vent('frente', 15.45, RS, f, ZA, [1], g);
    vent('der', ZA, 10.9, f, RS, [0.5, 2.1, 0.5], g);
    if (f > 0) vent('der', 17.6, 19.2, f, RS, [1], G);
  }
  pano('frente', 15.3, 16.6, 0, 2.1, ZA - 0.03, 'metal', OSC);
  // planter over the basement
  caja(RS, 17.5, 2.15, 2.65, ZA, 12.5, 'concreto', M2);
  caja(RS + 0.08, 17.42, 2.65, 2.85, ZA + 0.1, 12.4, 'liso', 0x55683a);

  // ---------- Entrance: stairs and low lobby ----------
  caja(RS, RT, 0, 4.7, 15, ZB, 'concreto', M);
  caja(RS, RT, 4.7, 4.9, 14.6, ZB, 'concreto', M2);
  caja(RS, RT, 0, 1.7, 13.4, 15, 'concreto', GRIS);
  for (let i = 0; i < 9; i++) {
    caja(17.6, 19.6, 0, 1.7 * (i + 1) / 10, 10.2 + i * 0.355, 10.2 + (i + 1) * 0.355, 'concreto', GRIS);
  }
  caja(19.6, 19.75, 0, 1.75, 10.2, 13.4, 'concreto', 0xe2dfd6);
  baranda('frente', 19.75, RT, 1.7, 13.45, { alto: 0.95, color: V, cada: 0.16 });
  for (const x of [17.65, 19.67]) {
    cuad([x, 1.05, 10.25], [x, 1.13, 10.25], [x, 2.73, 13.4], [x, 2.65, 13.4], 'metal', V);
    for (let i = 0; i < 5; i++) {
      const z = 10.3 + i * 0.75, y = 1.7 * (z - 10.2) / 3.2;
      caja(x - 0.025, x + 0.025, Math.max(0, y - 0.1), y + 1.06, z, z + 0.05, 'metal', V);
    }
  }
  ventana('frente', 17.3, 19.2, 1.7, 4.1, 15, { vidrio: 0x7b6f62, marco: 0xe6e0d2, grosor: 0.1, nx: 2 });
  ventana('frente', 19.35, 20.4, 2.3, 4.1, 15, { vidrio: G, marco: 0xe6e0d2, nx: 2 });

  // ---------- Rear tower, street-facing and right sides ----------
  for (let f = 0; f < N; f++) {
    if (f > 0) {
      vent('frente', 17.2, 18.1, f, ZB, [1], G2);
      mirador('frente', 18.9, RT, f, ZB, [1, 0.3], G);
    }
    mirador('der', ZB, 24.6, f, RT, [1.4, 0.35, 1.5], G);
    vent('der', 26, 28.6, f, RT, [1], G2);
    mirador('der', 30, 34.2, f, RT, [1, 1], G);
  }

  // ---------- Left side ----------
  for (let f = 0; f < N; f++) {
    if (f === 0) vent('izq', 2.3, 5.0, f, L, [1, 1, 1], G2);
    else vent('izq', 2.6, 7.6, f, L, [1.2, 0.4, 1.3, 0.4, 1.3], G);
    vent('izq', 11.2, 12.3, f, L, [1], G);
    vent('izq', 15.4, 16.5, f, L, [1], G);
    vent('izq', 19.2, 20.8, f, L, [1], G2);
    vent('izq', 24.3, 26.7, f, 0.3, [1, 1], G2);
    mirador('izq', 30.2, 34.6, f, L, [1, 1], G);
  }
  // garage openings along the driveway
  for (let i = 0; i < 3; i++) {
    const z = 12.6 + i * 3.1;
    pano('izq', z, z + 2.6, 0, 2.25, L - 0.03, 'metal', OSC);
    pieza('izq', z + 2.6, z + 2.85, 0, 1.2, L, 0.06, 'liso', 0xc9a227);
  }

  // ---------- Back (not visible from the street: one plain window per bay) ----------
  for (let f = 0; f < N; f++) {
    const y0 = S0 + f * H, y1 = S1 + f * H;
    ventana('fondo', 2.8, 5.6, y0, y1, 36.7, { vidrio: G, marco: V });
    ventana('fondo', 7.2, 10.0, y0, y1, 36.7, { vidrio: G2, marco: V });
    ventana('fondo', 12.2, 15.0, y0, y1, 36, { vidrio: G, marco: V });
    ventana('fondo', 16.8, 19.6, y0, y1, 36, { vidrio: G, marco: V });
  }

  // ---------- Gabled attic (ridge parallel to the street) ----------
  const ax0 = 3.2, ax1 = 14.7, az0 = 3.6, az1 = 13, zr = 7.2, ye = 20.1, yr = 22.1;
  caja(ax0, ax1, YT, ye, az0, az1, 'concreto', M);
  for (const x of [ax0, ax1]) {
    cuad([x, ye, zr], [x, ye, az0], [x, yr, zr], [x, ye, az1], 'concreto', M);
  }
  const o = 0.25, x0 = ax0 - o, x1 = ax1 + o;
  const yf = ye - o * (yr - ye) / (zr - az0), yb = ye - o * (yr - ye) / (az1 - zr);
  for (const d of [0.03, 0.2]) {
    cuad([x0, yf + d, az0 - o], [x1, yf + d, az0 - o], [x1, yr + d, zr], [x0, yr + d, zr], 'liso', TEJ);
    cuad([x0, yr + d, zr], [x1, yr + d, zr], [x1, yb + d, az1 + o], [x0, yb + d, az1 + o], 'liso', TEJ);
  }
  for (const x of [x0, x1]) {
    cuad([x, yf + 0.03, az0 - o], [x, yr + 0.03, zr], [x, yr + 0.2, zr], [x, yf + 0.2, az0 - o], 'liso', M2);
    cuad([x, yr + 0.03, zr], [x, yb + 0.03, az1 + o], [x, yb + 0.2, az1 + o], [x, yr + 0.2, zr], 'liso', M2);
  }
  cuad([x0, yf + 0.03, az0 - o], [x1, yf + 0.03, az0 - o], [x1, yf + 0.2, az0 - o], [x0, yf + 0.2, az0 - o], 'liso', M2);
  cuad([x0, yb + 0.03, az1 + o], [x1, yb + 0.03, az1 + o], [x1, yb + 0.2, az1 + o], [x0, yb + 0.2, az1 + o], 'liso', M2);
  ventana('der', 4.2, 6.6, 19.1, 20.05, ax1, { vidrio: G2, marco: V, nx: 3 });
  ventana('frente', 4.5, 8.5, 19.0, 19.8, az0, { vidrio: G, marco: V, nx: 4 });
  ventana('frente', 9.5, 13.5, 19.0, 19.8, az0, { vidrio: G, marco: V, nx: 4 });

  // ---------- Glazed penthouse and services on the rear tower ----------
  caja(10, 19.4, YT, 21.3, 23, 33.5, 'concreto', M);
  caja(9.8, 19.7, 21.3, 21.5, 22.7, 33.8, 'liso', TEJ);
  ventana('frente', 14.5, 19.3, 19.3, 21.15, 23, { vidrio: G, marco: V, nx: 4 });
  ventana('der', 23.1, 27.5, 19.3, 21.15, 19.4, { vidrio: G, marco: V, nx: 4 });
  ventana('der', 28.6, 32.6, 19.3, 21.15, 19.4, { vidrio: G, marco: V, nx: 3 });
  baranda('frente', RS, RT, YP, ZB + 0.1, { alto: 0.5, color: V, cada: 0.2 });
  baranda('der', ZB + 0.1, 35.8, YP, RT - 0.1, { alto: 0.5, color: V, cada: 0.5 });
  caja(17.2, 20.3, YT, 19.75, ZB + 0.25, ZB + 0.75, 'liso', 0x55683a);
  caja(6.5, 9.5, YT, 21.2, 15.5, 19.5, 'concreto', M2);
}
