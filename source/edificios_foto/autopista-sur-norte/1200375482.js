export const medidas = { ancho: 13.1, fondo: 32.7, alto: 21.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c6249, LAD2 = 0x84503c, CON = 0xbfbaad, MARCO = 0x2a2725, OSC = 0x25211f;
  const VID = [0x4d585e, 0x5b676c, 0xa9b3b1, 0x566167, 0x8f9b9b];
  const H = 2.7, B = 3.0;
  const F = k => B + H * k;
  const TOP = 19.9, ROOF = 19.2;
  let cont = 0;

  // box with an underside, for anything seen from below
  const bloque = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };
  // slab on a face, between the core plane p and the outer plane q
  const placa = (cara, a0, a1, y0, y1, p, q, m, c) => {
    if (a1 - a0 < 0.01 || y1 - y0 < 0.01) return;
    const n = Math.min(p, q), f = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') bloque(a0, a1, y0, y1, n, f, m, c);
    else bloque(n, f, y0, y1, a0, a1, m, c);
  };
  const vent = (cara, a0, a1, y0, y1, p, o) => {
    cont++;
    ventana(cara, a0, a1, y0, y1, p, Object.assign({ vidrio: VID[(cont * 7 + (cont >> 2)) % 5], marco: MARCO, grosor: 0.06 }, o || {}));
  };
  // wall skin with real openings and recessed windows
  const muro = (cara, a0, a1, y0, y1, p, q, cols, rows, m, c, fn) => {
    let a = a0;
    for (const w of cols) {
      placa(cara, a, w[0], y0, y1, p, q, m, c);
      let y = y0;
      rows.forEach((r, j) => {
        placa(cara, w[0], w[1], y, r[0], p, q, m, c);
        if (fn) fn(w[0], w[1], r[0], r[1], j);
        else vent(cara, w[0], w[1], r[0], r[1], p);
        y = r[1];
      });
      placa(cara, w[0], w[1], y, y1, p, q, m, c);
      a = w[1];
    }
    placa(cara, a, a1, y0, y1, p, q, m, c);
  };
  const filas = (n, s, t, k0) => {
    const r = [];
    for (let k = k0 || 0; k < n; k++) r.push([F(k) + s, F(k) + t]);
    return r;
  };
  const disco = (cara, a, y, r, p, m, c) => {
    const n = 16;
    const pt = i => {
      const t = i * 2 * Math.PI / n, u = a + r * Math.cos(t), v = y + r * Math.sin(t);
      return cara === 'frente' ? [u, v, p] : [p, v, u];
    };
    const o = cara === 'frente' ? [a, y, p] : [p, y, a];
    for (let i = 0; i < n; i += 2) cuad(o, pt(i), pt(i + 1), pt(i + 2), m, c);
  };

  // ---------- CORES ----------
  caja(0.65, 12.45, B, ROOF, 0.25, 13.2, 'ladrillo', LAD);
  caja(0.25, 0.65, 0, ROOF, 2.6, 13.2, 'ladrillo', LAD);
  caja(0.6, 6.4, 0, B, 1.2, 13.2, 'ladrillo', LAD);
  caja(6.4, 11.4, 0, B, 3.5, 7.4, 'liso', 0x4a3a32);
  caja(6.4, 12.45, 0, B, 7.4, 13.2, 'concreto', CON);
  caja(1.2, 11.6, 0, 18.6, 13.2, 17.7, 'ladrillo', LAD);
  caja(0.25, 12.45, 0, 18.9, 17.7, 32.45, 'ladrillo', LAD);
  cuad([0.4, 2.98, 0], [13.08, 2.98, 0], [13.08, 2.98, 7.4], [0.4, 2.98, 7.4], 'liso', 0xa39a8c);

  // ---------- FRONT: left brick bay ----------
  muro('frente', 0.4, 2.7, B, 16.5, 0.25, 0, [[2.02, 2.52]], filas(5, 1.0, 2.2), 'ladrillo', LAD,
    (a, b, y0, y1) => vent('frente', a, b, y0, y1, 0.25, { vidrio: 0x4d585e, ny: 2 }));
  muro('frente', 0.4, 2.7, 16.5, TOP, 0.25, 0, [[0.6, 2.6]], [[17.0, 18.85]], 'ladrillo', LAD,
    (a, b, y0, y1) => {
      vent('frente', a, b, y0, y1, 0.25, { vidrio: 0x9aa5a6, nx: 2 });
      baranda('frente', a, b, y0, 0.08, { alto: 0.75, color: 0x3a3634, cada: 0.16 });
    });

  // ---------- FRONT: concrete panel ----------
  bloque(4.1, 8.3, B, 3.2, 0, 0.25, 'ladrillo', LAD2);
  muro('frente', 4.1, 8.3, 3.2, 16.5, 0.25, 0, [[4.25, 6.15], [6.8, 8.15]], filas(5, 0.75, 2.4), 'concreto', CON,
    (a, b, y0, y1, j) => {
      if (a < 5) {
        vent('frente', a, a + 0.28, y0, y1, 0.25, { vidrio: 0x4d585e });
        vent('frente', a + 0.28, b, y0, y1, 0.25, { vidrio: j === 0 ? 0x9fb0a8 : (j === 3 ? 0x667277 : 0x4a5054), ny: j === 0 ? 6 : 1, grosor: j === 0 ? 0.04 : 0.06 });
      } else {
        vent('frente', a, b - 0.32, y0, y1, 0.25, { vidrio: [0xb4bcb9, 0x59605f, 0x8b9694, 0xb9c0bd, 0x566066][j] });
        vent('frente', b - 0.32, b, y0, y1, 0.25, { vidrio: 0x4d585e, ny: 2 });
      }
    });
  // top storey between the piers
  muro('frente', 4.1, 5.4, 16.5, TOP, 0.25, 0, [[4.4, 5.2]], [[17.95, 18.8]], 'ladrillo', LAD);
  muro('frente', 5.4, 6.5, 16.5, TOP, 0.25, 0, [[5.6, 6.3]], [[17.0, 18.8]], 'ladrillo', LAD,
    (a, b, y0, y1) => vent('frente', a, b, y0, y1, 0.25, { nx: 2 }));
  muro('frente', 6.5, 8.3, 16.5, TOP, 0.25, 0, [[6.7, 8.15]], [[17.0, 18.85]], 'ladrillo', LAD,
    (a, b, y0, y1) => {
      vent('frente', a, b, y0, y1, 0.25, { vidrio: 0x566167, nx: 2 });
      baranda('frente', a, b, y0, 0.08, { alto: 0.75, color: 0x3a3634, cada: 0.16 });
    });
  // cornice
  bloque(0.28, 9.7, 19.68, 19.98, -0.12, 0.3, 'ladrillo', LAD2);

  // ---------- FRONT: two tall piers with oculus ----------
  for (const [a, b] of [[2.7, 4.1], [8.3, 9.7]]) {
    bloque(a, b, 3.45, 21.4, -0.5, 0.25, 'ladrillo', LAD);
    caja(a, b, ROOF, 21.4, 0.25, 0.9, 'ladrillo', LAD);
    bloque(a + 0.06, b - 0.06, 3.3, 3.45, -0.38, 0.25, 'ladrillo', LAD2);
    bloque(a + 0.12, b - 0.12, 3.15, 3.3, -0.26, 0.25, 'ladrillo', LAD);
    bloque(a + 0.18, b - 0.18, 3.0, 3.15, -0.14, 0.25, 'ladrillo', LAD2);
    bloque(a - 0.05, b + 0.05, 21.4, 21.52, -0.55, 0.95, 'ladrillo', LAD2);
    const m = (a + b) / 2;
    disco('frente', m, 20.75, 0.42, -0.52, 'liso', 0xb08a6c);
    disco('frente', m, 20.75, 0.28, -0.54, 'liso', OSC);
  }

  // ---------- CORNER BAY with wrap-around glazing ----------
  caja(9.7, 12.93, B, ROOF, -0.03, 1.9, 'liso', 0x3a302b);
  caja(9.7, 10.1, B, TOP, -0.18, 0, 'ladrillo', LAD);
  let yb = B;
  for (let k = 0; k < 6; k++) {
    const s = F(k) + 0.8, t = F(k) + 2.45;
    bloque(9.7, 13.1, yb, s, -0.2, 1.95, 'ladrillo', LAD);
    const cv = [0xb7bfbc, 0x9ea6a4, 0xaab8b2, 0xb3bab8, 0x9aa8a5, 0x8d9a9c][k];
    vent('frente', 10.1, 12.95, s, t, -0.03, { vidrio: cv, nx: k === 5 ? 2 : 1 });
    vent('der', 0, 1.8, s, t, 12.93, { vidrio: k % 2 ? 0x59656a : 0x7d8989, nx: 2 });
    yb = t;
  }
  bloque(9.7, 13.1, yb, TOP, -0.2, 1.95, 'ladrillo', LAD);
  bloque(9.7, 13.1, TOP, 20.02, -0.28, 2.0, 'ladrillo', LAD2);
  baranda('frente', 10.1, 13.0, F(5) + 0.8, -0.14, { alto: 0.6, color: 0x4a4542, cada: 0.16 });
  baranda('der', 0, 1.8, F(5) + 0.8, 13.04, { alto: 0.6, color: 0x4a4542, cada: 0.16 });
  aviso('frente', 10.6, 12.8, 3.3, 3.68, -0.23, 'KALYPSO', { fondo: 0x9c6249, tinta: 0x211a18 });
  aviso('frente', 10.8, 12.5, 3.1, 3.27, -0.23, 'EDIFICIO KALYPSO', { fondo: 0x9c6249, tinta: 0x2c2320 });

  // ---------- GROUND FLOOR, FRONT ----------
  bloque(0.5, 6.45, 0, 0.18, 1.0, 1.25, 'concreto', 0x9b968c);
  const locales = [[0.95, 2.15, 'Faciales', 0x8a2b57], [2.6, 3.9, 'Shirley León SPA', 0x6e2145], [4.3, 5.5, 'Corporales', 0x7c1f4c]];
  locales.forEach(([a, b, t, c], i) => {
    const y0 = i === 1 ? 0.2 : 0.55;
    vent('frente', a, b, y0, 2.6, 1.2, { vidrio: 0x5a3a4a, nx: i === 1 ? 2 : 1 });
    pano('frente', a + 0.08, b - 0.08, 1.35, 2.52, 1.15, 'liso', c);
    pano('frente', a + 0.08, a + 0.5, y0 + 0.1, 1.35, 1.15, 'liso', i === 0 ? 0x9fb2c4 : 0xd9c3c6);
    aviso('frente', a + 0.12, b - 0.12, 1.6, 1.98, 1.13, t, { fondo: c, tinta: 0xf4e6ec });
  });
  for (const [a, b] of [[0.45, 0.9], [2.2, 2.55], [3.95, 4.25], [5.55, 6.45]])
    caja(a, b, 0, B, 0.95, 1.25, 'ladrillo', LAD);
  // entrance: platform, steps, dark window wall, gate, door
  caja(6.4, 12.7, 0, 0.45, 0.6, 3.5, 'concreto', 0xa8a297);
  caja(6.45, 12.1, 0, 0.3, 0.25, 0.6, 'concreto', 0xa39d92);
  caja(6.45, 12.1, 0, 0.15, -0.1, 0.25, 'concreto', 0x9d978c);
  caja(6.45, 9.0, 0.45, 1.0, 1.5, 1.75, 'ladrillo', LAD);
  caja(6.45, 9.0, 1.0, B, 1.6, 1.75, 'liso', OSC);
  vent('frente', 6.45, 9.0, 1.0, 2.75, 1.6, { vidrio: 0x2f3638, nx: 4 });
  baranda('frente', 9.0, 12.1, 0.45, 1.5, { alto: 2.2, color: 0x1f1c1b, cada: 0.15 });
  vent('frente', 9.2, 11.2, 0.45, 2.7, 3.5, { vidrio: 0x3a4142, nx: 3 });
  caja(12.1, 12.95, 0, B, 0.1, 2.3, 'ladrillo', LAD);

  // spa sign with eight-pointed star
  aviso('frente', 0.98, 2.0, 3.2, 3.48, -0.05, 'Shirley León - SPA', { fondo: 0xe3b9bd, tinta: 0x7a2440 });
  caja(0.99, 1.99, 3.21, 3.47, -0.04, 0.02, 'liso', 0xc98f96);
  caja(1.2, 1.78, 3.53, 4.11, -0.05, 0.02, 'liso', 0xd9a5a5);
  cuad([1.49, 3.41, -0.06], [1.9, 3.82, -0.06], [1.49, 4.23, -0.06], [1.08, 3.82, -0.06], 'liso', 0xd9a5a5);
  disco('frente', 1.49, 3.82, 0.25, -0.075, 'liso', 0x24443a);
  disco('frente', 1.49, 3.82, 0.13, -0.09, 'liso', 0xe6d3c5);
  disco('frente', 1.49, 3.82, 0.07, -0.1, 'liso', 0xa3283f);

  // ---------- RIGHT SIDE ----------
  const P = 12.45, Q = 12.7;
  muro('der', 1.9, 7.4, B, 16.5, P, Q, [[3.6, 4.5], [5.3, 6.85]], filas(5, 0.85, 2.3), 'ladrillo', LAD,
    (a, b, y0, y1) => vent('der', a, b, y0, y1, P, { vidrio: a < 4 ? 0x4b5558 : 0xa3adab, nx: 2 }));
  placa('der', 1.9, 7.4, 16.5, TOP, P, Q, 'ladrillo', LAD);
  // projecting side pier
  bloque(12.7, 13.02, 3.4, 20.25, 2.15, 3.3, 'ladrillo', LAD);
  bloque(12.7, 12.92, 3.2, 3.4, 2.22, 3.23, 'ladrillo', LAD2);
  bloque(12.7, 12.82, 3.0, 3.2, 2.3, 3.15, 'ladrillo', LAD);
  bloque(12.6, 13.08, 20.25, 20.42, 2.08, 3.37, 'ladrillo', LAD2);
  // curved pediment
  const arco = z => TOP + 1.5 * (1 - Math.pow((z - 3.85) / 3.55, 2));
  const N = 16;
  for (let i = 0; i < N; i++) {
    const za = 0.3 + 7.1 * i / N, zb = 0.3 + 7.1 * (i + 1) / N;
    const ya = arco(za), yc = arco(zb), g = 0.24, xo = 12.9, xi = 12.2;
    cuad([Q, TOP - 0.02, za], [Q, TOP - 0.02, zb], [Q, yc, zb], [Q, ya, za], 'ladrillo', LAD);
    cuad([xi, ROOF, za], [xi, ROOF, zb], [xi, yc, zb], [xi, ya, za], 'ladrillo', LAD);
    cuad([xi, ya, za], [xi, yc, zb], [xo, yc, zb], [xo, ya, za], 'ladrillo', LAD2);
    cuad([xo, ya - g, za], [xo, yc - g, zb], [xo, yc, zb], [xo, ya, za], 'ladrillo', LAD2);
    cuad([Q, ya - g, za], [Q, yc - g, zb], [xo, yc - g, zb], [xo, ya - g, za], 'ladrillo', LAD2);
  }
  // rose window
  disco('der', 4.75, 18.3, 0.98, Q + 0.02, 'liso', LAD2);
  disco('der', 4.75, 18.3, 0.85, Q + 0.04, 'liso', 0xb3a893);
  disco('der', 4.75, 18.3, 0.76, Q + 0.055, 'vidrio', 0x2d3436);
  for (let i = 0; i < 6; i++) {
    const t = i * Math.PI / 6, c = Math.cos(t), s = Math.sin(t), r = 0.76, w = 0.03, x = Q + 0.07;
    cuad([x, 18.3 + r * s + w * c, 4.75 + r * c - w * s], [x, 18.3 + r * s - w * c, 4.75 + r * c + w * s],
      [x, 18.3 - r * s - w * c, 4.75 - r * c + w * s], [x, 18.3 - r * s + w * c, 4.75 - r * c - w * s], 'liso', 0xb3a893);
  }
  disco('der', 4.75, 18.3, 0.4, Q + 0.08, 'liso', 0xb3a893);
  disco('der', 4.75, 18.3, 0.32, Q + 0.09, 'liso', 0x3a3f3e);
  disco('der', 4.75, 18.3, 0.14, Q + 0.1, 'liso', 0xb3a893);

  // garage bay under the side wall
  caja(12.3, 12.7, 0, 0.4, 2.3, 7.4, 'ladrillo', LAD);
  baranda('der', 2.3, 7.4, 0.4, 12.6, { alto: 2.0, color: 0x1f1c1b, cada: 0.16 });
  vent('der', 3.7, 7.2, 1.1, 2.6, 11.4, { vidrio: 0x2f3638, nx: 4 });
  bloque(12.45, 12.7, 2.65, B, 2.3, 7.4, 'ladrillo', LAD2);

  // concrete strip with slot windows
  muro('der', 7.4, 10.4, 0, 16.7, P, Q, [[8.3, 8.8]], filas(5, 1.0, 2.1), 'concreto', CON,
    (a, b, y0, y1) => vent('der', a, b, y0, y1, P, { vidrio: 0x454e51 }));
  muro('der', 7.4, 10.4, 16.7, TOP, P, Q, [[7.8, 10.1]], [[17.4, 18.7]], 'ladrillo', LAD,
    (a, b, y0, y1) => vent('der', a, b, y0, y1, P, { vidrio: 0x596468, nx: 4 }));
  bloque(12.4, 12.82, 19.7, 19.98, 7.4, 13.25, 'ladrillo', LAD2);

  // second projecting bay
  caja(12.45, 12.92, 0, ROOF, 10.4, 12.0, 'liso', 0x3a302b);
  yb = 0;
  for (let k = 0; k < 5; k++) {
    const s = F(k) + 0.8, t = F(k) + 2.35;
    bloque(12.45, 13.08, yb, s, 10.35, 12.0, 'ladrillo', LAD);
    vent('der', 10.45, 11.95, s, t, 12.92, { vidrio: k % 2 ? 0x76837f : 0x9ca7a4, nx: 2 });
    vent('frente', 12.7, 12.92, s, t, 10.4, { vidrio: 0x59656a, grosor: 0.03 });
    yb = t;
  }
  bloque(12.45, 13.08, yb, TOP, 10.35, 12.0, 'ladrillo', LAD);
  caja(12.45, 13.08, 0, 20.1, 12.0, 13.2, 'ladrillo', LAD);
  caja(12.4, 13.1, 20.1, 20.25, 11.95, 13.25, 'ladrillo', LAD2);
  caja(10.9, 12.6, ROOF, 20.9, 10.5, 12.0, 'ladrillo', LAD);
  caja(10.85, 12.65, 20.9, 21.05, 10.45, 12.05, 'ladrillo', LAD2);

  // recessed dark curtain wall
  vent('der', 13.2, 17.7, 0.3, 18.3, 11.6, { vidrio: 0x2b3638, marco: 0x1d1d1d, nx: 4, ny: 9 });
  techo(1.2, 11.6, 13.2, 17.7, 18.62, 'concreto', 0x8d8981);

  // rear block
  const T2 = 19.5;
  muro('der', 17.7, 32.7, 0, T2, P, Q, [[18.4, 19.0], [23.4, 24.6], [26.2, 27.4], [29.6, 30.8]], filas(6, 0.9, 2.3), 'ladrillo', LAD,
    (a, b, y0, y1) => vent('der', a, b, y0, y1, P, { nx: b - a > 1 ? 2 : 1 }));
  caja(12.7, 13.05, 0, 20.1, 20.4, 21.9, 'ladrillo', LAD);
  caja(12.2, 12.7, T2, 20.1, 20.4, 21.9, 'ladrillo', LAD);
  caja(12.15, 13.1, 20.1, 20.25, 20.35, 21.95, 'ladrillo', LAD2);
  caja(12.4, 12.8, T2, T2 + 0.15, 17.65, 32.7, 'ladrillo', LAD2);
  placa('frente', 11.6, 12.45, 0, T2, 17.75, 17.7, 'ladrillo', LAD);
  caja(0.25, 12.45, 18.9, T2, 17.7, 17.95, 'ladrillo', LAD);

  // ---------- LEFT SIDE ----------
  muro('izq', 0.25, 2.6, B, TOP, 0.65, 0.4, [[1.1, 1.65]], filas(6, 0.9, 2.3), 'ladrillo', LAD);
  muro('izq', 2.6, 4.2, 0, TOP, 0.25, 0, [], [], 'ladrillo', LAD);
  muro('izq', 4.2, 8.2, 0, 16.5, 0.25, 0.04, [[4.5, 6.0], [6.5, 7.9]], filas(5, 0.8, 2.35), 'concreto', CON);
  muro('izq', 4.2, 8.2, 16.5, TOP, 0.25, 0.04, [[4.6, 7.8]], [[17.4, 18.8]], 'ladrillo', LAD,
    (a, b, y0, y1) => vent('izq', a, b, y0, y1, 0.25, { nx: 4 }));
  muro('izq', 8.2, 13.2, 0, TOP, 0.25, 0, [[8.9, 9.5], [10.8, 12.2]], filas(6, 0.9, 2.3), 'ladrillo', LAD);
  rejilla(13.6, 17.3, F(0), F(5), 2, 5, (a0, a1, y0, y1) => vent('izq', a0, a1, y0, y1, 1.2, { nx: 2 }), { margenX: 0.35, margenY: 0.6 });
  muro('izq', 17.7, 32.7, 0, T2, 0.25, 0, [[19.0, 20.4], [22.4, 23.0], [25.2, 26.6], [29.2, 30.6]], filas(6, 0.9, 2.3), 'ladrillo', LAD);

  // ---------- BACK ----------
  muro('fondo', 0.25, 12.45, 0, T2, 32.45, 32.7, [[1.2, 3.0], [4.1, 5.5], [7.2, 8.6], [9.7, 11.5]], filas(6, 0.8, 2.35), 'ladrillo', LAD,
    (a, b, y0, y1) => vent('fondo', a, b, y0, y1, 32.45, { nx: 2 }));
  caja(5.6, 7.1, 0, 2.4, 32.5, 32.7, 'metal', 0x3a3634);

  // ---------- ROOF ----------
  techo(0.65, 12.2, 0.9, 13.2, ROOF + 0.02, 'concreto', 0x8f8b83);
  techo(0.25, 12.45, 17.95, 32.45, 18.92, 'concreto', 0x8f8b83);
  caja(0.25, 12.45, ROOF, TOP, 12.95, 13.2, 'ladrillo', LAD);
  caja(4.4, 8.0, ROOF, 21.2, 8.6, 12.0, 'ladrillo', LAD);
  caja(4.3, 8.1, 21.2, 21.35, 8.5, 12.1, 'concreto', 0x9b968c);
  vent('frente', 5.6, 6.6, 19.6, 20.9, 8.6, { vidrio: 0x4d585e });
  caja(4.5, 7.5, 18.9, 20.8, 23.0, 26.5, 'ladrillo', LAD);
  caja(4.4, 7.6, 20.8, 20.95, 22.9, 26.6, 'concreto', 0x9b968c);
}
