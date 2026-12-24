export const medidas = { ancho: 35.3, fondo: 34.9, alto: 17.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X = 7.15, W = 21;
  const BR = 0xa66a4e, BR2 = 0x9a6047, GR = 0x8e8c85, BL = 0xd9d8d2, MARCO = 0x77777a, OSC = 0x2b2e30;
  const F = [4.5, 7.15, 9.8, 12.45], TOP = 15.1, ZC = 2.2, YB = 3.7;
  const vidrios = [0x5d686d, 0xa9adaa, 0x4b565b, 0x8b9493, 0x6d787c];
  const vid = (i, j) => vidrios[(i * 3 + j * 2 + i * j) % 5];
  const C = (a, b, y0, y1, z0, z1, m, c) => caja(X + a, X + b, y0, y1, z0, z1, m, c);

  // ---------- main volumes ----------
  C(0, W, YB, TOP, ZC, 14, 'ladrillo', BR);
  C(0, W, 0, YB, 4.2, 14, 'liso', BL);
  C(0, 0.9, 0, YB, ZC, 4.2, 'ladrillo', BR);
  C(20.4, W, 0, YB, ZC, 4.2, 'ladrillo', BR);
  caja(12.2, 23.1, 0, TOP, 14, 21, 'ladrillo', BR2);
  caja(4.2, 31.1, 0, TOP, 21, 34.7, 'ladrillo', BR2);

  // ---------- end fins and full-height brick piers ----------
  C(0, 0.9, 0, 15.7, 0, ZC, 'ladrillo', BR);
  C(20.4, W, 0, 15.9, 0, ZC, 'ladrillo', BR);
  C(5.0, 6.7, YB, TOP, 0.3, ZC, 'ladrillo', BR);
  C(15.2, 16.9, YB, TOP, 0.4, ZC, 'ladrillo', BR);
  C(5.3, 6.4, 0, YB, 0.3, ZC, 'ladrillo', BR);
  C(15.5, 16.6, 0, YB, 0.4, ZC, 'ladrillo', BR);
  C(10.7, 11.4, 0, YB, 1.2, ZC, 'ladrillo', BR);

  // chimney-like tower heads with a square opening right through them
  const torre = (a, b, z, y1) => {
    const h0 = y1 - 1.15, h1 = y1 - 0.5, m0 = (a + b) / 2 - 0.25, m1 = m0 + 0.65;
    C(a, b, TOP, h0, z, z + 2.3, 'ladrillo', BR);
    C(a, m0, h0, h1, z, z + 2.3, 'ladrillo', BR);
    C(m1, b, h0, h1, z, z + 2.3, 'ladrillo', BR);
    C(a, b, h1, y1, z, z + 2.3, 'ladrillo', BR);
  };
  torre(5.0, 6.7, 0.3, 17.0);
  torre(15.2, 16.9, 0.4, 17.5);

  // ---------- stepped brick wall segments ----------
  const muro = (a, b, z, y0, y1) => C(a, b, y0, y1, z, ZC, 'ladrillo', BR);
  muro(0.9, 1.25, 0.6, YB, 15.5);
  muro(4.8, 5.0, 0.6, YB, 15.5);
  muro(6.7, 6.85, 1.1, YB, 15.5);
  muro(9.05, 11.1, 1.1, YB, 15.5);
  muro(11.1, 12.95, 1.3, YB, 15.8);
  muro(15.05, 15.2, 1.3, YB, 15.8);
  muro(16.9, 17.05, 0.8, YB, 15.9);

  // ---------- glazed balcony bays ----------
  const bahia = (a, b, z, tope, partes, k) => {
    muro(a, b, z, YB, F[0] - 0.35);
    muro(a, b, z, TOP - 0.3, tope);
    F.forEach((y, j) => {
      C(a, b, y - 0.35, y + 0.06, z - 0.1, ZC, 'concreto', GR);
      const yt = j < 3 ? F[j + 1] - 0.35 : TOP - 0.3;
      C(a, b, y + 0.06, yt, z + 0.5, ZC, 'ladrillo', BR2);
      partes.forEach((q, i) => {
        ventana('frente', X + q[0], X + q[1], y + 0.1, yt - 0.03, z + 0.5,
          { vidrio: vid(k + i, j), marco: MARCO, grosor: 0.06, nx: q[2], ny: 1 });
      });
      baranda('frente', X + a + 0.03, X + b - 0.03, y + 0.06, z + 0.02, { alto: 0.8, color: 0x35332f, cada: 0.2 });
    });
  };
  bahia(1.25, 4.8, 0.6, 15.5, [[1.3, 2.25, 1], [2.6, 4.75, 2]], 0);
  bahia(6.85, 9.05, 1.1, 15.5, [[6.9, 9.0, 2]], 2);
  bahia(12.95, 15.05, 1.3, 15.8, [[13.0, 15.0, 2]], 3);
  bahia(17.05, 20.4, 0.8, 15.9, [[17.1, 18.75, 2], [18.9, 20.35, 2]], 4);
  // brick mullions inside the wide end bays
  F.forEach((y, j) => {
    const yt = j < 3 ? F[j + 1] - 0.35 : TOP - 0.3;
    C(2.28, 2.57, y + 0.06, yt, 0.75, 1.15, 'ladrillo', BR);
    C(18.77, 18.88, y + 0.06, yt, 1.0, 1.35, 'ladrillo', BR);
  });

  // ---------- pairs of smaller windows between the balcony bays ----------
  F.forEach((y, j) => {
    const bajo = j === 0;
    const y0 = bajo ? y + 0.15 : y + 0.85, y1 = y + 2.15;
    ventana('frente', X + (bajo ? 9.75 : 9.5), X + 10.85, y0, y1, 1.1, { vidrio: vid(1, j), marco: 0x8d8d8a, nx: 2, ny: 1 });
    ventana('frente', X + 11.35, X + 12.7, y0, y1, 1.3, { vidrio: vid(5, j), marco: 0x8d8d8a, nx: 2, ny: 1 });
    C(9.45, 10.9, y0 - 0.1, y0, 1.02, 1.15, 'ladrillo', 0x87513c);
    C(11.3, 12.75, y0 - 0.1, y0, 1.22, 1.35, 'ladrillo', 0x87513c);
    if (bajo) baranda('frente', X + 11.35, X + 12.7, y0, 1.24, { alto: 0.8, color: 0x35332f, cada: 0.2 });
  });

  // ---------- recessed ground floor: raised shops over white plinths ----------
  const local = (a, b, sube, puertaIzq) => {
    C(a, b, 0, 1.4, 3.3, 4.2, 'liso', BL);
    C(a, b, 1.4, 1.48, 3.22, 4.2, 'concreto', GR);
    const pa = puertaIzq ? a + 0.1 : b - 1.1;
    const va = puertaIzq ? a + 1.25 : a + 0.1, vb = puertaIzq ? b - 0.1 : b - 1.25;
    ventana('frente', X + va, X + vb, 1.55, 3.6, 4.2, { vidrio: 0x30383b, marco: OSC, nx: 3, ny: 1 });
    ventana('frente', X + pa, X + pa + 1, 1.5, 3.6, 4.2, { vidrio: 0x3c4649, marco: OSC, nx: 1, ny: 1 });
    // flight of steps parallel to the facade
    const n = 7, L = 2.1, s = L / n;
    const x0 = sube ? b - L - 0.15 : a + 0.15;
    for (let i = 0; i < n; i++) {
      const h = 1.45 * (sube ? i + 1 : n - i) / n;
      C(x0 + i * s, x0 + (i + 1) * s, 0, h, 2.35, 3.3, 'concreto', 0x9b9890);
      C(x0 + i * s + 0.12, x0 + i * s + 0.16, h, h + 0.85, 2.38, 2.42, 'metal', OSC);
    }
    const yA = sube ? 1.06 : 2.3, yB = sube ? 2.3 : 1.06;
    cuad([X + x0 + 0.1, yA - 0.05, 2.4], [X + x0 + L - 0.1, yB - 0.05, 2.4],
      [X + x0 + L - 0.1, yB + 0.03, 2.4], [X + x0 + 0.1, yA + 0.03, 2.4], 'metal', OSC);
    // semi-basement vents
    const c0 = sube ? a + 0.2 : x0 + L + 0.15, c1 = sube ? x0 - 0.15 : b - 0.2;
    if (c1 - c0 > 0.7) {
      rejilla(X + c0, X + c1, 0.55, 1.0, 2, 1, (p, q, r, t) => {
        ventana('frente', p, q, r, t, 3.3, { vidrio: 0x3a4042, marco: 0x55585a, grosor: 0.04 });
      }, { margenX: 0.1, margenY: 0 });
    }
  };
  local(0.9, 5.3, true, false);
  local(6.4, 10.7, false, true);
  local(11.4, 15.5, true, false);
  local(16.6, 20.4, false, true);

  // navy awning and shop signs
  inclinado(X + 6.72, X + 10.65, 3.3, 0.05, 3.85, 1.12, 'liso', 0x202b52);
  pano('frente', X + 6.72, X + 10.65, 3.0, 3.3, 0.05, 'liso', 0x202b52);
  cuad([X + 6.72, 3.0, 0.05], [X + 6.72, 3.3, 0.05], [X + 6.72, 3.85, 1.12], [X + 6.72, 3.7, 1.12], 'liso', 0x1a2444);
  cuad([X + 10.65, 3.0, 0.05], [X + 10.65, 3.3, 0.05], [X + 10.65, 3.85, 1.12], [X + 10.65, 3.7, 1.12], 'liso', 0x1a2444);
  aviso('frente', X + 6.85, X + 8.3, 3.03, 3.28, 0.03, 'BAR BQ', { fondo: 0x202b52, tinta: 0xf0f0f0 });
  C(12.5, 14.7, 3.05, 3.75, 2.1, 2.3, 'metal', 0x1d241c);
  aviso('frente', X + 12.55, X + 14.65, 3.1, 3.7, 2.08, "D' BETO", { fondo: 0x1c2a18, tinta: 0xd8e03a });

  // ---------- side facades: party walls, slab lines ----------
  F.forEach(y => {
    caja(X - 0.04, X, y - 0.3, y, 2.2, 14, 'concreto', GR);
    caja(X + W, X + W + 0.04, y - 0.3, y, 2.2, 14, 'concreto', GR);
  });

  // ---------- side courts ----------
  [1.2].concat(F).forEach((y, j) => {
    [[8.0, 11.6], [23.7, 27.4]].forEach((r, i) => {
      rejilla(r[0], r[1], y + 0.8, y + 2.1, 2, 1, (a, b, c, d) => {
        ventana('fondo', a, b, c, d, 14, { vidrio: vid(i, j), marco: MARCO });
        ventana('frente', a, b, c, d, 21, { vidrio: vid(i + 1, j), marco: MARCO });
      }, { margenX: 0.25, margenY: 0 });
    });
    ventana('izq', 16.3, 18.7, y + 0.9, y + 2.1, 12.2, { vidrio: 0x7d8788, marco: MARCO, nx: 2 });
    ventana('der', 16.3, 18.7, y + 0.9, y + 2.1, 23.1, { vidrio: 0x7d8788, marco: MARCO, nx: 2 });
  });

  // ---------- back facade ----------
  F.forEach((y, j) => {
    caja(4.2, 31.1, y - 0.3, y, 34.7, 34.78, 'concreto', GR);
    rejilla(4.8, 30.5, y + 0.75, y + 2.15, 8, 1, (a, b, c, d, i) => {
      ventana('fondo', a, b, c, d, 34.7, { vidrio: vid(i, j), marco: MARCO, nx: 2 });
    }, { margenX: 0.55, margenY: 0 });
  });
  rejilla(4.8, 30.5, 1.2, 2.9, 8, 1, (a, b, c, d, i) => {
    ventana('fondo', a, b, c, d, 34.7, { vidrio: vid(i, 1), marco: MARCO, nx: 2 });
  }, { margenX: 0.55, margenY: 0 });

  // ---------- roof ----------
  const R = 0x84817a;
  techo(X, X + W, ZC, 14, TOP + 0.03, 'concreto', R);
  techo(12.2, 23.1, 14, 21, TOP + 0.03, 'concreto', R);
  techo(4.2, 31.1, 21, 34.7, TOP + 0.03, 'concreto', R);
  const P = 15.55;
  caja(X, X + 0.2, TOP, P, ZC, 14, 'ladrillo', BR);
  caja(X + W - 0.2, X + W, TOP, P, ZC, 14, 'ladrillo', BR);
  caja(X, 12.2, TOP, P, 13.8, 14, 'ladrillo', BR);
  caja(23.1, X + W, TOP, P, 13.8, 14, 'ladrillo', BR);
  caja(12.2, 12.4, TOP, P, 13.8, 21.2, 'ladrillo', BR2);
  caja(22.9, 23.1, TOP, P, 13.8, 21.2, 'ladrillo', BR2);
  caja(4.2, 12.4, TOP, P, 21, 21.2, 'ladrillo', BR2);
  caja(22.9, 31.1, TOP, P, 21, 21.2, 'ladrillo', BR2);
  caja(4.2, 4.4, TOP, P, 21, 34.7, 'ladrillo', BR2);
  caja(30.9, 31.1, TOP, P, 21, 34.7, 'ladrillo', BR2);
  caja(4.2, 31.1, TOP, P, 34.5, 34.7, 'ladrillo', BR2);
  // thin copings following the stepped street parapet
  [[0.9, 5.0, 0.6, 15.5], [6.7, 11.1, 1.1, 15.5], [11.1, 15.2, 1.3, 15.8], [16.9, 20.4, 0.8, 15.9]].forEach(q => {
    C(q[0], q[1], q[3], q[3] + 0.07, q[2] - 0.04, ZC, 'ladrillo', 0x87513c);
  });
  // stair head, skylights and water tank, set back out of street view
  caja(15.5, 19.8, TOP, 17.3, 15.5, 19.5, 'ladrillo', BR2);
  techo(15.5, 19.8, 15.5, 19.5, 17.33, 'concreto', R);
  pano('der', 16.5, 17.4, TOP + 0.05, 17.1, 19.82, 'metal', 0x5b5e60);
  caja(9.5, 11.5, TOP, 15.5, 8, 10, 'vidrio', 0x7f8f94);
  caja(23.5, 25.5, TOP, 15.5, 8, 10, 'vidrio', 0x7f8f94);
  caja(24.5, 26.5, TOP, 16.7, 26, 28, 'concreto', 0xa5a39b);
}
