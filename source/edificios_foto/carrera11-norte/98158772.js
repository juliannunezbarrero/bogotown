export const medidas = { ancho: 90.9, fondo: 12.6, alto: 15.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa9694c, L2 = 0x9c5e44, LO = 0xb5683f, CO = 0x8b958b, MA = 0x4a4034, VI = 0x5d6b73, NE = 0x24221f, RO = 0x77706a, VE = 0x47602f;
  const ZF = 12.3, R = 0.25;
  const S = [2.1, 4.75, 7.4, 10.05];

  // brick skin with truly recessed openings; h = [x0, x1, y0, y1, nx, noWindow]
  function muro(x0, x1, y0, y1, p, holes) {
    const xs = [x0, x1];
    holes.forEach(h => { xs.push(h[0], h[1]); });
    xs.sort((a, b) => a - b);
    for (let i = 0; i < xs.length - 1; i++) {
      const a = xs[i], b = xs[i + 1];
      if (b - a < 0.005) continue;
      const m = (a + b) / 2;
      const hs = holes.filter(h => h[0] < m && h[1] > m).sort((u, v) => u[2] - v[2]);
      let y = y0;
      hs.forEach(h => {
        if (h[2] - y > 0.005) pano('frente', a, b, y, h[2], p, 'ladrillo', L);
        y = h[3];
      });
      if (y1 - y > 0.005) pano('frente', a, b, y, y1, p, 'ladrillo', L);
    }
    const q = p + R;
    cuad([x0, y0, p], [x0, y0, q], [x0, y1, q], [x0, y1, p], 'ladrillo', L);
    cuad([x1, y0, p], [x1, y0, q], [x1, y1, q], [x1, y1, p], 'ladrillo', L);
    techo(x0, x1, p, q, y1, 'ladrillo', L2);
    holes.forEach(h => {
      const a = h[0], b = h[1], c = h[2], d = h[3];
      cuad([a, c, p], [a, c, q], [a, d, q], [a, d, p], 'ladrillo', L2);
      cuad([b, c, p], [b, c, q], [b, d, q], [b, d, p], 'ladrillo', L2);
      cuad([a, d, p], [b, d, p], [b, d, q], [a, d, q], 'ladrillo', L2);
      if (c > y0 + 0.01) cuad([a, c, p], [b, c, p], [b, c, q], [a, c, q], 'ladrillo', L2);
      if (!h[5]) ventana('frente', a, b, c, d, q, { vidrio: VI, marco: MA, nx: h[4] || 1 });
    });
  }

  function reja(a, b, y, alto, p) {
    caja(a - 0.12, b + 0.12, y - 0.12, y - 0.06, p - 0.14, p, 'metal', NE);
    baranda('frente', a - 0.12, b + 0.12, y - 0.06, p - 0.09, { alto: alto, color: NE, cada: 0.28 });
  }

  // half of a mirrored module: d = distance from the axis c
  function mitad(c, s, p, dEnd) {
    const X = (a, b) => s > 0 ? [c + a, c + b] : [c - b, c - a];
    const H = (a, b, y0, y1, nx, no) => { const x = X(a, b); return [x[0], x[1], y0, y1, nx, no]; };
    const C = (a, b, y0, y1, z0, z1, m, k) => { const x = X(a, b); caja(x[0], x[1], y0, y1, z0, z1, m, k); };

    // main block
    C(1.1, 6.9, 0, 12.5, p + R, ZF, 'ladrillo', L);
    C(1.4, 6.9, 12.5, 14.5, p + R, ZF, 'ladrillo', L);
    const hs = [];
    for (let f = 0; f < 4; f++) {
      hs.push(H(2.1, 3.1, S[f], S[f] + 1.0, 2));
      if (f < 3) hs.push(H(3.8, 4.4, S[f] + 0.35, S[f] + 1.0, 1));
      hs.push(f < 3 ? H(5.1, 6.4, S[f] - 0.2, S[f] + 1.1, 2) : H(5.1, 6.5, S[f], S[f] + 1.35, 2));
    }
    let x = X(1.1, 6.9);
    muro(x[0], x[1], 0, 12.5, p, hs);
    x = X(1.4, 6.9);
    muro(x[0], x[1], 12.5, 14.5, p, [H(1.95, 3.5, 12.6, 14.05, 2)]);
    C(1.95, 3.5, 14.05, 14.48, p - 0.02, p + 0.2, 'concreto', CO);
    C(6.5, 6.92, 10.05, 11.4, p - 0.02, p + R, 'concreto', CO);
    x = X(1.7, 6.6);
    techo(x[0], x[1], p + 0.6, ZF - 0.3, 14.51, 'concreto', RO);

    // grilles and extractor ducts
    x = X(2.1, 3.1); reja(x[0], x[1], 2.1, 1.15, p);
    x = X(5.1, 6.4); reja(x[0], x[1], 1.9, 1.45, p);
    for (let f = 1; f < 3; f++) {
      C(3.42, 3.64, S[f] + 1.05, S[f] + 1.27, p - 0.22, p, 'metal', NE);
      C(2.45, 2.7, S[f] - 0.55, S[f] - 0.33, p - 0.02, p, 'ladrillo', 0x83503d);
    }

    // side wing: three storeys and terrace
    C(6.9, dEnd, 0, 9.3, p + R, ZF, 'ladrillo', L);
    x = X(6.9, dEnd);
    muro(x[0], x[1], 0, 9.9, p, [
      H(7.9, 10.9, 1.9, 3.4, 3),
      H(7.65, 11.35, 5.1, 6.5, 3),
      H(7.9, 10.9, 7.5, 8.85, 4)
    ]);
    C(6.9, dEnd, 9.3, 9.88, p + 0.02, p + R, 'ladrillo', L);
    C(6.9, dEnd, 9.3, 9.88, ZF - 0.25, ZF, 'ladrillo', L);
    x = X(7.9, 10.9); reja(x[0], x[1], 1.9, 1.65, p);

    // projecting brick balcony
    C(7.3, 11.7, 4.0, 5.1, p - 0.7, p, 'ladrillo', L);
    C(7.3, 11.7, 6.5, 7.5, p - 0.7, p, 'ladrillo', L);
    C(7.3, 7.65, 5.1, 6.5, p - 0.7, p, 'ladrillo', L);
    C(11.35, 11.7, 5.1, 6.5, p - 0.7, p, 'ladrillo', L);
    C(7.4, 11.6, 3.92, 4.0, p - 0.6, p, 'ladrillo', LO);

    // set-back fourth storey behind the terrace
    const q = p + 1.9;
    C(6.9, dEnd, 9.3, 12.8, q, 10.8, 'ladrillo', L);
    C(6.92, dEnd - 0.3, 12.2, 12.78, q - 0.12, q, 'concreto', CO);
    x = X(7.0, 9.1); ventana('frente', x[0], x[1], 11.0, 12.2, q, { vidrio: VI, marco: MA, nx: 3 });
    x = X(9.1, 11.2); ventana('frente', x[0], x[1], 9.8, 12.2, q, { vidrio: VI, marco: MA, nx: 2 });
    x = X(7.1, dEnd - 0.2);
    techo(x[0], x[1], q + 0.2, 10.6, 12.81, 'concreto', RO);
    techo(x[0], x[1], p + 0.3, q - 0.15, 9.31, 'concreto', RO);

    // back
    const V = (a, b, y0, y1, z, nx) => { const w = X(a, b); ventana('fondo', w[0], w[1], y0, y1, z, { vidrio: VI, marco: MA, nx: nx }); };
    for (let f = 0; f < 4; f++) {
      V(1.9, 3.1, S[f], S[f] + 1.1, ZF, 1);
      V(4.4, 6.2, S[f], S[f] + 1.2, ZF, 2);
      if (f < 3) V(7.9, 10.9, S[f], S[f] + 1.3, ZF, 3);
    }
    V(2.2, 4.4, 12.6, 14.0, ZF, 2);
    V(7.6, 11.0, 9.9, 12.1, 10.8, 3);
  }

  // recessed planter column on the axis of each module
  function eje(c, p) {
    const zb = p + 1.5;
    caja(c - 1.1, c + 1.1, 0, 12.5, zb, ZF, 'ladrillo', L2);
    caja(c - 1.1, c + 1.1, 0, 2.9, p + 0.03, zb, 'ladrillo', L);
    [2.9, 5.55, 8.2].forEach((y, i) => {
      caja(c - 1.35, c + 1.35, y, y + 1.1, p - 0.5, p, 'ladrillo', L);
      caja(c - 1.1, c + 1.1, y, y + 1.1, p, zb, 'ladrillo', L);
      caja(c - 1.27, c + 1.27, y - 0.08, y, p - 0.42, p + 0.03, 'ladrillo', LO);
      caja(c - 1.0, c + 1.0, y + 1.1, y + 1.32, p - 0.3, p + 0.15, 'liso', VE);
      caja(c - 0.6, c + 0.3, y + 1.32, y + 1.5, p - 0.2, p + 0.1, 'liso', 0x55713a);
      ventana('frente', c - 0.9, c + 0.9, y + 1.12, i < 2 ? y + 2.6 : 11.7, zb, { vidrio: VI, marco: MA, nx: 2, ny: i < 2 ? 1 : 2 });
    });
    caja(c - 1.35, c + 1.35, 11.85, 12.55, p - 0.45, p, 'ladrillo', L2);
    caja(c - 1.1, c + 1.1, 11.85, 12.5, p, zb, 'ladrillo', L2);
    caja(c - 1.25, c + 1.25, 11.77, 11.85, p - 0.37, p, 'ladrillo', LO);
    techo(c - 1.05, c + 1.05, zb, ZF - 0.3, 12.52, 'concreto', RO);
    // louvred service door and hose cabinet
    caja(c - 0.75, c + 0.75, 0.05, 2.35, p - 0.04, p + 0.03, 'metal', NE);
    for (let k = 0; k < 12; k++) {
      pano('frente', c - 0.65, c - 0.05, 0.25 + k * 0.165, 0.32 + k * 0.165, p - 0.05, 'metal', 0x45413b);
      pano('frente', c + 0.05, c + 0.65, 0.25 + k * 0.165, 0.32 + k * 0.165, p - 0.05, 'metal', 0x45413b);
    }
    caja(c - 1.3, c - 0.95, 1.35, 2.05, p - 0.14, p + 0.03, 'metal', 0xa8332a);
    pano('frente', c - 1.24, c - 1.01, 1.45, 1.95, p - 0.15, 'vidrio', 0x8b9396);
    for (let f = 0; f < 4; f++) ventana('fondo', c - 0.6, c + 0.6, S[f] + 0.2, S[f] + 1.2, ZF, { vidrio: VI, marco: MA });
  }

  const P = 2.7, PC = 0.75;
  const A = 12.3, B = 36.7, CC = 74.55;
  mitad(A, -1, P, 11.85); mitad(A, 1, P, 11.8); eje(A, P);
  mitad(B, -1, P, 12.0); mitad(B, 1, P, 12.2); eje(B, P);
  mitad(CC, -1, PC, 13.15); mitad(CC, 1, PC, 12.3); eje(CC, PC);

  // recessed joint between the first two modules
  caja(24.1, 24.7, 0, 9.9, P + 1.2, ZF, 'ladrillo', L2);

  // left end wall: small windows, terrace parapet, corbelled chimneys with flues
  for (let f = 0; f < 3; f++) ventana('izq', 8.6, 9.3, S[f] + 0.2, S[f] + 0.9, 0.45, { vidrio: VI, marco: MA });
  caja(0.45, 0.7, 9.3, 9.88, P + R, P + 1.9, 'ladrillo', L);
  caja(0.45, 0.7, 9.3, 9.88, 10.8, ZF - 0.25, 'ladrillo', L);
  [[5.3, 7.7], [8.5, 10.5]].forEach(z => {
    caja(0.05, 0.45, 9.4, 11.3, z[0], z[1], 'ladrillo', L);
    caja(0.17, 0.45, 9.25, 9.4, z[0] + 0.1, z[1] - 0.1, 'ladrillo', L2);
    caja(0.29, 0.45, 9.1, 9.25, z[0] + 0.2, z[1] - 0.2, 'ladrillo', L2);
    const m = (z[0] + z[1]) / 2;
    caja(0.2, 0.45, 11.3, 13.2, m - 0.12, m + 0.12, 'metal', NE);
  });

  // entrance block, no. 110-31
  const e0 = 48.9, e1 = 61.4, zi = 4.6, q = P + R;
  caja(e0, 56, 0, 12.5, q, zi, 'ladrillo', L);
  caja(59.4, e1, 0, 12.5, q, zi, 'ladrillo', L);
  caja(56, 56.9, 3.6, 12.5, q, zi, 'ladrillo', L);
  caja(58.6, 59.4, 3.6, 12.5, q, zi, 'ladrillo', L);
  caja(56.9, 58.6, 5.2, 12.5, q, zi, 'ladrillo', L);
  caja(e0, e1, 0, 12.5, zi, ZF, 'ladrillo', L);
  muro(e0, e1, 0, 12.5, P, [
    [50, 54.3, 1.7, 3.5, 4],
    [50.2, 54.2, 5.1, 6.6, 3],
    [50.2, 53.4, 7.5, 8.85, 3],
    [55.1, 56.4, 7.4, 8.6, 2],
    [58.2, 59.5, 7.4, 8.6, 2],
    [50.2, 53.4, 10.05, 11.4, 3],
    [55.1, 56.4, 10.05, 11.3, 2],
    [58.2, 59.5, 10.05, 11.3, 2],
    [56, 59.4, 0, 3.6, 1, true],
    [56.9, 58.6, 3.6, 5.2, 1, true]
  ]);
  reja(50, 54.3, 1.7, 1.95, P);
  // planter balcony above the big window
  caja(49.8, 54.6, 4.0, 5.1, P - 0.6, P, 'ladrillo', L);
  caja(49.9, 54.5, 3.92, 4.0, P - 0.5, P, 'ladrillo', LO);
  caja(50.1, 54.3, 5.1, 5.35, P - 0.45, P - 0.1, 'liso', VE);
  // upper storey
  caja(50.4, 58.8, 12.5, 14.5, q, ZF, 'ladrillo', L);
  muro(50.4, 58.8, 12.5, 14.5, P, [[51.2, 53.2, 12.6, 14.05, 2], [56.2, 58.2, 12.6, 14.05, 2]]);
  caja(51.2, 53.2, 14.05, 14.48, P - 0.02, P + 0.2, 'concreto', CO);
  caja(56.2, 58.2, 14.05, 14.48, P - 0.02, P + 0.2, 'concreto', CO);
  techo(50.7, 58.5, P + 0.6, ZF - 0.3, 14.51, 'concreto', RO);
  techo(e0 + 0.1, 50.3, P + 0.4, ZF - 0.3, 12.52, 'concreto', RO);
  techo(58.9, e1 - 0.1, P + 0.4, ZF - 0.3, 12.52, 'concreto', RO);
  // steps, landing, cheek walls
  for (let k = 0; k < 6; k++) caja(56, 59.4, 0, 0.2 * (k + 1), 2.0 + k * 0.3, k < 5 ? 2.3 + k * 0.3 : zi, 'ladrillo', k % 2 ? 0x9a6350 : 0xa66d58);
  caja(55.6, 56, 0, 1.45, 2.0, P, 'ladrillo', L);
  caja(59.4, 59.8, 0, 1.45, 2.0, P, 'ladrillo', L);
  // dark lobby front
  pano('frente', 56, 59.4, 1.2, 3.6, zi - 0.01, 'liso', 0x3a2a20);
  pano('frente', 56.9, 58.6, 3.6, 5.2, zi - 0.01, 'liso', 0x2c221c);
  ventana('frente', 57.2, 59.2, 1.2, 3.4, zi - 0.02, { vidrio: 0x39434a, marco: NE, nx: 2 });
  caja(56.1, 57.0, 1.2, 3.3, zi - 0.08, zi, 'liso', 0x6d452c);
  pano('frente', 57.65, 57.85, 5.25, 6.5, P - 0.01, 'metal', NE);
  aviso('frente', 55.2, 56.75, 4.75, 5.15, P - 0.02, '110-31', { fondo: L, tinta: 0x3a2c26 });
  // back of the entrance block
  for (let f = 0; f < 4; f++) rejilla(e0 + 0.4, e1 - 0.4, S[f], S[f] + 1.2, 4, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, ZF, { vidrio: VI, marco: MA, nx: 2 });
  }, { margenX: 0.6, margenY: 0 });

  // tall blank brick end at the right
  caja(86.85, 90.3, 0, 14.9, 0.3, ZF, 'ladrillo', L);
  caja(86.85, 90.3, 14.9, 15.0, 0.3, 0.55, 'ladrillo', L2);
  caja(90.05, 90.3, 14.9, 15.0, 0.55, ZF, 'ladrillo', L2);
  caja(86.85, 87.1, 14.9, 15.0, 0.55, ZF, 'ladrillo', L2);
  techo(87.1, 90.05, 0.55, ZF, 14.92, 'concreto', RO);
  for (let f = 0; f < 4; f++) {
    ventana('der', 4.0, 4.8, S[f] + 0.2, S[f] + 1.0, 90.3, { vidrio: VI, marco: MA });
    ventana('der', 8.4, 9.2, S[f] + 0.2, S[f] + 1.0, 90.3, { vidrio: VI, marco: MA });
    ventana('fondo', 87.8, 89.3, S[f], S[f] + 1.2, ZF, { vidrio: VI, marco: MA, nx: 2 });
  }

  // low skylights on the roofs
  [8.0, 16.6, 32.4, 41.0, 54.6, 70.2, 78.9].forEach(x => {
    caja(x - 0.8, x + 0.8, 14.5, 14.85, 7.4, 9.0, 'metal', 0x6d716e);
    techo(x - 0.65, x + 0.65, 7.55, 8.85, 14.87, 'vidrio', VI);
  });
}
