export const medidas = { ancho: 10.7, fondo: 24.5, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd6c9a0, CREMA2 = 0xddd1ab, SOMBRA = 0xb9ac86, LATERAL = 0xc3b896;
  const BLANCO = 0xeceae4, VID = 0x7d8b94, VIDOSC = 0x39434b, AZUL = 0x1d2f7c;
  const TEJA = 0x9a978c, TEJA2 = 0x85827a, NEGRO = 0x24262a;
  const W = 10.7, XM = 2.2, ZB = 15, ZF = 24.3;

  // ---------- Volumes ----------
  caja(0, XM, 0, 6.15, 0.3, ZB, 'liso', CREMA);
  caja(XM, W, 0, 6.2, 0.4, ZB, 'liso', CREMA);
  // front skin of the main body, leaving the entrance recessed
  caja(XM, 8.5, 0, 6.2, 0, 0.4, 'liso', CREMA);
  caja(9.65, W, 0, 6.2, 0, 0.4, 'liso', CREMA);
  caja(8.5, 9.65, 3.05, 6.2, 0, 0.4, 'liso', CREMA);
  // rear volume
  caja(0, W, 0, 5.6, ZB, ZF, 'liso', LATERAL);

  // ---------- Left roof: flat eave ----------
  caja(0, XM, 6.15, 6.4, -0.1, ZB, 'liso', CREMA2);
  caja(0, XM, 6.4, 6.45, -0.14, ZB, 'metal', TEJA2);
  for (let i = 0; i < 7; i++) {
    const x = 0.1 + i * 0.3;
    caja(x, x + 0.12, 6.45, 6.5, -0.14, ZB, 'metal', TEJA);
  }

  // ---------- Main roof: very low asymmetric gable ----------
  const pts = [[XM, 6.47], [5, 6.6], [7.5, 6.78], [8.7, 6.93], [9.4, 6.96], [W, 6.82]];
  const alt = (x) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return pts[pts.length - 1][1];
  };
  const ZA = -0.45;
  for (let i = 0; i < pts.length - 1; i++) {
    const [xa, ya] = pts[i], [xb, yb] = pts[i + 1];
    // front wall up to the soffit
    cuad([xa, 6.1, 0], [xb, 6.1, 0], [xb, yb, 0], [xa, ya, 0], 'liso', CREMA);
    // fascia
    cuad([xa, ya - 0.25, ZA], [xb, yb - 0.25, ZA], [xb, yb, ZA], [xa, ya, ZA], 'liso', CREMA2);
    // soffit
    cuad([xa, ya - 0.25, ZA], [xb, yb - 0.25, ZA], [xb, yb - 0.25, 0], [xa, ya - 0.25, 0], 'liso', SOMBRA);
    // rear gable
    cuad([xa, 6.1, ZB], [xb, 6.1, ZB], [xb, yb, ZB], [xa, ya, ZB], 'liso', LATERAL);
  }
  for (const x of [XM, W]) {
    const y = alt(x);
    cuad([x, 6.1, 0], [x, 6.1, ZB], [x, y, ZB], [x, y, 0], 'liso', CREMA);
    cuad([x, y - 0.25, ZA], [x, y - 0.25, 0], [x, y, 0], [x, y, ZA], 'liso', CREMA2);
  }
  // corrugated sheets
  const N = 68;
  for (let i = 0; i < N; i++) {
    const xa = XM + (W - XM) * i / N, xb = XM + (W - XM) * (i + 1) / N;
    const ya = alt(xa) + (i % 2) * 0.05, yb = alt(xb) + ((i + 1) % 2) * 0.05;
    cuad([xa, ya, ZA], [xb, yb, ZA], [xb, yb, ZB], [xa, ya, ZB], 'metal', i % 2 ? TEJA : TEJA2);
  }

  // ---------- Rear roof ----------
  techo(0, W, ZB, ZF, 5.62, 'metal', TEJA2);
  for (let i = 0; i < 18; i++) {
    const x = 0.25 + i * 0.6;
    caja(x, x + 0.12, 5.6, 5.67, ZB, ZF - 0.2, 'metal', TEJA);
  }
  caja(0, W, 5.6, 5.85, ZF - 0.2, ZF, 'liso', CREMA2);

  // ---------- Upper floor windows ----------
  const op = { vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.06 };
  const PL = 0.3;
  // left window, on the set-back plane
  ventana('frente', 0.02, 1.08, 4.3, 5.95, PL, op);
  ventana('frente', 1.08, 1.75, 4.3, 5.52, PL, op);
  ventana('frente', 1.08, 1.75, 5.52, 5.95, PL, op);
  caja(0, 1.85, 4.2, 4.3, 0.2, PL, 'liso', CREMA2);
  // fine moulding around the left panel
  caja(0, 2.0, 3.45, 3.5, 0.26, PL, 'liso', SOMBRA);
  caja(1.96, 2.0, 3.5, 6.0, 0.26, PL, 'liso', SOMBRA);

  // stepped window A: short on the left, tall on the right
  ventana('frente', 2.73, 3.4, 4.3, 5.95, 0, op);
  ventana('frente', 3.4, 4.27, 4.3, 5.95, 0, op);
  ventana('frente', 4.27, 5.58, 4.0, 5.95, 0, op);
  ventana('frente', 4.27, 5.58, 3.5, 4.0, 0, op);
  caja(2.7, 4.27, 4.23, 4.3, -0.1, 0, 'liso', CREMA2);
  // stepped window B: tall on the left, short on the right
  ventana('frente', 6.25, 7.35, 4.0, 5.95, 0, op);
  ventana('frente', 6.25, 7.35, 3.5, 4.0, 0, op);
  ventana('frente', 7.35, 8.27, 4.32, 5.95, 0, op);
  ventana('frente', 8.27, 8.95, 4.32, 5.95, 0, op);
  // window C, at the right edge
  ventana('frente', 9.68, 10.42, 4.32, 5.95, 0, op);
  ventana('frente', 10.42, 10.69, 4.32, 5.95, 0, op);

  // ---------- Sign band and logo ----------
  caja(7.4, W, 3.12, 4.3, -0.12, 0, 'liso', CREMA2);
  aviso('frente', 8.2, 10.6, 3.2, 3.92, -0.14, 'DaVita', { fondo: CREMA2, tinta: 0x2438a0 });
  // blue swoosh
  const arco = [[8.4, 3.9], [8.6, 3.99], [8.8, 4.04], [9.0, 4.04], [9.2, 3.99], [9.38, 3.9]];
  for (let i = 0; i < arco.length - 1; i++) {
    const [xa, ya] = arco[i], [xb, yb] = arco[i + 1];
    caja(xa, xb + 0.02, Math.min(ya, yb), Math.max(ya, yb) + 0.06, -0.17, -0.12, 'liso', 0x2438a0);
  }
  // yellow star
  caja(9.46, 9.82, 4.02, 4.1, -0.18, -0.12, 'liso', 0xe9ac2c);
  caja(9.59, 9.69, 3.9, 4.26, -0.18, -0.12, 'liso', 0xe9ac2c);
  caja(9.53, 9.75, 3.96, 4.15, -0.175, -0.12, 'liso', 0xe9ac2c);

  // ---------- Ground floor ----------
  // plinth
  caja(0, XM, 0, 0.3, 0.25, 0.3, 'concreto', 0x9b9484);
  caja(XM, 8.5, 0, 0.3, -0.05, 0, 'concreto', 0x9b9484);
  caja(9.65, W, 0, 0.3, -0.05, 0, 'concreto', 0x9b9484);

  // white louvred window on the left
  ventana('frente', 0.2, 1.4, 1.3, 3.05, PL, { vidrio: VIDOSC, marco: BLANCO });
  for (let i = 0; i < 13; i++) {
    const y = 1.4 + i * 0.123;
    caja(0.27, 1.33, y, y + 0.07, 0.25, PL, 'liso', BLANCO);
  }

  // long window with white grille beneath the awning
  rejilla(3.3, 8.1, 1.1, 2.65, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, { vidrio: VIDOSC, marco: BLANCO, nx: 5, ny: 5 });
  }, { margenX: 0, margenY: 0 });
  caja(3.25, 8.15, 1.02, 1.1, -0.1, 0, 'liso', BLANCO);

  // navy awning
  const T0 = 3.6, T1 = 8.1, ZT = -1.1;
  inclinado(T0, T1, 2.62, ZT, 3.4, 0, 'liso', AZUL);
  pano('frente', T0, T1, 2.36, 2.62, ZT, 'liso', 0x17276a);
  for (const x of [T0, T1]) {
    cuad([x, 3.4, 0], [x, 2.62, ZT], [x, 2.36, ZT], [x, 2.36, 0], 'liso', 0x17276a);
  }
  for (let i = 0; i <= 6; i++) {
    const x = T0 + (T1 - T0 - 0.03) * i / 6;
    cuad([x, 2.63, ZT], [x + 0.03, 2.63, ZT], [x + 0.03, 3.41, 0], [x, 3.41, 0], 'liso', 0x31479c);
  }

  // recessed entrance with bars
  ventana('frente', 8.5, 9.65, 0.05, 3.05, 0.4, { vidrio: 0x23292e, marco: 0x55585a, nx: 2 });
  for (let i = 0; i < 6; i++) {
    const x = 8.56 + i * 0.196;
    caja(x, x + 0.035, 0, 3.05, 0.1, 0.135, 'metal', BLANCO);
  }
  caja(8.5, 9.65, 0, 0.08, -0.15, 0.4, 'concreto', 0x9b9484);

  // window to the right of the entrance
  ventana('frente', 9.9, 10.66, 0.9, 2.75, 0, { vidrio: VIDOSC, marco: BLANCO, nx: 2 });

  // downpipe at the junction of the two bodies
  caja(2.08, 2.17, 0, 6.15, 0.2, 0.3, 'metal', 0xc9bd98);

  // ---------- Back facade ----------
  rejilla(0.7, 10, 3.5, 5.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, { vidrio: VID, marco: BLANCO, nx: 2 });
  }, { margenX: 0.35, margenY: 0 });
  rejilla(0.7, 7.7, 1.0, 2.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, { vidrio: VIDOSC, marco: BLANCO, nx: 2 });
  }, { margenX: 0.35, margenY: 0 });
  ventana('fondo', 8.5, 9.5, 0.05, 2.3, ZF, { vidrio: VIDOSC, marco: 0x77736a });

  // ---------- Black water tank on its pedestal ----------
  const cx = 3.85, cz = 5;
  caja(cx - 0.5, cx + 0.5, 6.3, 7.35, cz - 0.5, cz + 0.5, 'concreto', 0x6d6259);
  const anillo = (r, y) => {
    const o = [];
    for (let i = 0; i < 8; i++) {
      const t = Math.PI * (i + 0.5) / 4;
      o.push([cx + r * Math.cos(t), y, cz + r * Math.sin(t)]);
    }
    return o;
  };
  const perfil = [[0.43, 7.35], [0.5, 8.3], [0.55, 8.32], [0.55, 8.42], [0.3, 8.6]];
  for (let k = 0; k < perfil.length - 1; k++) {
    const A = anillo(perfil[k][0], perfil[k][1]), B = anillo(perfil[k + 1][0], perfil[k + 1][1]);
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      cuad(A[i], A[j], B[j], B[i], 'liso', NEGRO);
    }
  }
  const L = anillo(0.3, 8.6);
  cuad(L[0], L[1], L[2], L[3], 'liso', NEGRO);
  cuad(L[0], L[3], L[4], L[7], 'liso', NEGRO);
  cuad(L[4], L[5], L[6], L[7], 'liso', NEGRO);

  // antenna beside the tank
  caja(3.31, 3.36, 6.3, 9.05, 4.95, 5, 'metal', 0x55585a);
  caja(2.9, 4.3, 8.9, 8.93, 4.96, 4.99, 'metal', 0x55585a);
  for (let i = 0; i < 6; i++) {
    const x = 2.95 + i * 0.25;
    caja(x, x + 0.02, 8.9, 8.93, 4.75, 5.2, 'metal', 0x55585a);
  }

  // small roof vent
  caja(2.6, 2.85, 6.3, 6.9, 2.4, 2.65, 'metal', 0x4b4a47);
  caja(2.5, 2.95, 6.9, 6.98, 2.3, 2.75, 'metal', 0x3c3b39);
}
