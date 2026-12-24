export const medidas = { ancho: 17.1, fondo: 24.6, alto: 14.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9aa1ab, CLARO = 0xa9afb8, OSC = 0x2b2a30, BLANCO = 0xdcdde0, CRIS = 0x46535a,
        MARCO = 0x24262a, MADERA = 0x5a4238, ROJO = 0xa83232, NARANJA = 0xc4683a, TECHO = 0x74767a;

  // ---------- helpers for curved facades (paths of [x, z], d = distance inward) ----------
  const nrm = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    return [dz / l, -dx / l, l];
  };
  const off = (p, d) => p.map((q, i) => {
    const a = nrm(p[Math.max(0, i - 1)], p[Math.max(1, i)]);
    const b = nrm(p[Math.min(p.length - 2, i)], p[Math.min(p.length - 1, i + 1)]);
    const x = a[0] + b[0], z = a[1] + b[1], l = Math.sqrt(x * x + z * z);
    return [q[0] - x / l * d, q[1] - z / l * d];
  });
  const largo = (p) => {
    let t = 0;
    for (let i = 0; i < p.length - 1; i++) t += nrm(p[i], p[i + 1])[2];
    return t;
  };
  const at = (p, s, d) => {
    let r = s;
    for (let i = 0; i < p.length - 1; i++) {
      const n = nrm(p[i], p[i + 1]);
      if (r <= n[2] || i === p.length - 2) {
        const f = r / n[2];
        return [p[i][0] + (p[i + 1][0] - p[i][0]) * f - n[0] * d,
                p[i][1] + (p[i + 1][1] - p[i][1]) * f - n[1] * d];
      }
      r -= n[2];
    }
    return p[0];
  };
  const vert = (a, b, y0, y1, m, c) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  const horiz = (a, b, c2, d2, y, m, c) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c2[0], y, c2[1]], [d2[0], y, d2[1]], m, c);
  const muro = (p, d, y0, y1, m, c) => {
    const q = off(p, d);
    for (let i = 0; i < q.length - 1; i++) vert(q[i], q[i + 1], y0, y1, m, c);
  };
  const viga = (p, d0, d1, y0, y1, m, c) => {
    const a = off(p, d0), b = off(p, d1), n = a.length - 1;
    for (let i = 0; i < n; i++) {
      vert(a[i], a[i + 1], y0, y1, m, c);
      horiz(a[i], a[i + 1], b[i + 1], b[i], y1, m, c);
      horiz(a[i], a[i + 1], b[i + 1], b[i], y0, m, c);
    }
    vert(a[0], b[0], y0, y1, m, c);
    vert(a[n], b[n], y0, y1, m, c);
  };
  const placa = (p, s0, s1, y0, y1, d, m, c) => vert(at(p, s0, d), at(p, s1, d), y0, y1, m, c);

  // ---------- plan ----------
  const A = [[0.5, 0.15], [2.5, 0.02], [4.5, 0.0], [6.2, 0.1], [7.5, 0.35], [8.8, 0.8], [9.8, 1.25]];
  const C = [11.7, 2.0];
  const B = [[12.7, 3.6], [13.45, 4.9], [14.0, 6.1], [14.4, 7.3], [14.6, 8.7], [14.65, 10.0], [14.65, 11.2]];
  const L = [A[A.length - 1], C, B[0]];
  const W = A.concat([C], B);
  const G = [[0.5, 1.0], [2.5, 0.9], [4.5, 0.9], [6.2, 1.0], [7.5, 1.25], [8.8, 1.75], [9.9, 2.5], [11.1, 3.7],
             [12.2, 4.9], [13.0, 6.2], [13.5, 7.5], [13.75, 9.0], [13.8, 11.2]];
  const xc = (z) => 11.7 + 1.6 * (z - 2) / 11; // oblique top-floor wall on the side street

  // ---------- core volumes ----------
  caja(0.4, 8.5, 0, 8.4, 3, 18.2, 'liso', GRIS);
  caja(8.5, 13.2, 0, 8.4, 7.6, 18.1, 'liso', GRIS);
  caja(0.4, 11.6, 8.4, 11.2, 2.1, 18.2, 'liso', GRIS);
  caja(4.7, 14.7, 0, 8.4, 18.1, 24.5, 'concreto', 0x9a9b9c);
  // dark front fin and left party wall
  caja(0, 0.5, 0, 11.7, -0.3, 2.3, 'liso', OSC);
  caja(0, 0.4, 0, 11.4, 2.3, 18.2, 'concreto', 0x8f8b80);

  // soffit over the shopfront and terrace floor
  const anillo = (y, d, c) => {
    const w = off(W, d);
    const inn = w.map(q => [(q[0] + 6) / 2, (q[1] + 9) / 2]);
    for (let i = 0; i < w.length - 1; i++) horiz(w[i], w[i + 1], inn[i + 1], inn[i], y, 'liso', c);
  };
  anillo(3.7, 0.35, 0x55575c);
  anillo(8.4, 0.05, 0x85888d);

  // ---------- ground floor: curved shopfront ----------
  muro(G, 0, 0, 3.7, 'vidrio', CRIS);
  vert([13.8, 11.2], [13.2, 11.2], 0, 3.7, 'liso', GRIS);
  viga(G, -0.1, 0.05, 0, 0.3, 'concreto', 0x37373b);
  viga(G, -0.07, 0.05, 2.12, 2.24, 'metal', 0xd3d6d9);
  viga(G, -0.07, 0.05, 3.2, 3.34, 'metal', 0xd3d6d9);
  const lg = largo(G), ng = 16;
  for (let i = 0; i <= ng; i++) {
    const q = at(G, lg * i / ng, 0);
    caja(q[0] - 0.04, q[0] + 0.04, 0, 3.7, q[1] - 0.05, q[1] + 0.04, 'metal', MARCO);
  }
  // service door and ventilation grille beside the fin
  placa(G, 0.02, 0.95, 0.05, 2.1, -0.11, 'liso', 0x232428);
  placa(G, 0.02, 1.5, 2.24, 3.2, -0.08, 'metal', 0x4a4b4e);
  for (let k = 0; k < 6; k++) placa(G, 0.05, 1.48, 2.3 + k * 0.15, 2.38 + k * 0.15, -0.1, 'metal', 0x85878a);
  // entrance on the side street
  placa(G, 13.3, 13.4, 0, 2.5, -0.14, 'metal', 0xb5b9be);
  placa(G, 15.1, 15.2, 0, 2.5, -0.14, 'metal', 0xb5b9be);
  placa(G, 13.3, 15.2, 2.4, 2.52, -0.14, 'metal', 0xb5b9be);
  placa(G, 13.4, 15.1, 0.05, 2.4, -0.12, 'vidrio', 0x2f3a40);
  placa(G, 14.22, 14.28, 0.05, 2.4, -0.14, 'metal', MARCO);

  // corner column
  const col = [11.3, 2.45];
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    vert([col[0] + 0.28 * Math.cos(a), col[1] + 0.28 * Math.sin(a)],
         [col[0] + 0.28 * Math.cos(b), col[1] + 0.28 * Math.sin(b)], 0, 4.95, 'liso', 0xa7afba);
  }

  // ---------- dark sign band ----------
  muro(W, 0.35, 3.7, 5.05, 'liso', OSC);
  vert([14.3, 11.2], [13.2, 11.2], 3.7, 5.05, 'liso', OSC);
  vert([14.65, 11.2], [13.2, 11.2], 5.0, 8.4, 'liso', GRIS);

  // BODYTECH letters following the curve
  const Q = {
    B: [[0, 0, .25, 1], [0, 0, .9, .2], [0, .4, .9, .6], [0, .8, .9, 1], [.72, .1, 1, .46], [.72, .54, 1, .9]],
    O: [[0, .1, .25, .9], [.75, .1, 1, .9], [.1, 0, .9, .2], [.1, .8, .9, 1]],
    D: [[0, 0, .25, 1], [.75, .12, 1, .88], [0, 0, .88, .2], [0, .8, .88, 1]],
    Y: [[.37, 0, .63, .5], [0, 1, .28, 1, .63, .45, .37, .45], [.72, 1, 1, 1, .63, .45, .37, .45]],
    T: [[.37, 0, .63, 1], [0, .8, 1, 1]],
    E: [[0, 0, .25, 1], [0, 0, 1, .2], [0, .4, .9, .6], [0, .8, 1, 1]],
    C: [[0, .1, .25, .9], [.1, 0, 1, .2], [.1, .8, 1, 1]],
    H: [[0, 0, .25, 1], [.75, 0, 1, 1], [0, .4, 1, .6]]
  };
  const letrero = (p, s0, w, gap, y, h) => {
    const trazo = (s, ww, q) => {
      const k = q.length === 4 ? [q[0], q[1], q[2], q[1], q[2], q[3], q[0], q[3]] : q;
      const v = [];
      for (let i = 0; i < 4; i++) {
        const r = at(p, s + k[i * 2] * ww, 0.27);
        v.push([r[0], y + k[i * 2 + 1] * h, r[1]]);
      }
      cuad(v[0], v[1], v[2], v[3], 'liso', 0xd9dbde);
    };
    // runner logo
    trazo(s0, w * 1.2, [0, .62, .1, .78, .85, .72, .7, .5]);
    trazo(s0, w * 1.2, [.5, .6, .85, .72, .3, -.1, .12, -.1]);
    trazo(s0, w * 1.2, [.72, .85, .95, 1.1]);
    let s = s0 + w * 1.2 + gap;
    for (const ch of 'BODYTECH') {
      for (const q of Q[ch]) trazo(s, w, q);
      s += w + gap;
    }
  };
  letrero(A, 0.6, 0.72, 0.13, 4.05, 0.66);
  letrero(B, 0.1, 0.62, 0.11, 4.05, 0.6);

  // ---------- second floor: white framed boxes with coloured fins ----------
  const cajon = (p, nf, ventanas, fondoCol, colorDe) => {
    const l = largo(p);
    muro(p, 0.3, 5.0, 8.4, 'liso', fondoCol);
    viga(p, 0, 0.42, 5.0, 5.32, 'liso', BLANCO);
    viga(p, 0, 0.42, 8.08, 8.42, 'liso', BLANCO);
    for (const e of [[0, 0.35, 0.35], [l - 0.35, l, l - 0.35]]) {
      placa(p, e[0], e[1], 5.0, 8.4, 0, 'liso', BLANCO);
      vert(at(p, e[2], 0), at(p, e[2], 0.32), 5.0, 8.4, 'liso', BLANCO);
    }
    vert(at(p, 0, 0), at(p, 0, 0.45), 5.0, 8.4, 'liso', BLANCO);
    vert(at(p, l, 0), at(p, l, 0.45), 5.0, 8.4, 'liso', BLANCO);
    for (const s of ventanas) {
      placa(p, s - 0.72, s + 0.72, 6.0, 7.62, 0.24, 'metal', MARCO);
      placa(p, s - 0.66, s - 0.03, 6.06, 7.56, 0.21, 'vidrio', CRIS);
      placa(p, s + 0.03, s + 0.66, 6.06, 7.56, 0.21, 'vidrio', CRIS);
    }
    for (let i = 0; i < nf; i++) {
      const s = 0.55 + (l - 1.1) * i / (nf - 1), c = colorDe(i / (nf - 1), i);
      vert(at(p, s - 0.035, 0.04), at(p, s - 0.035, 0.31), 5.32, 8.08, 'liso', 0x9b9ca4);
      vert(at(p, s + 0.035, 0.04), at(p, s + 0.035, 0.31), 5.32, 8.08, 'liso', c);
      placa(p, s - 0.035, s + 0.035, 5.32, 8.08, 0.04, 'liso', c);
    }
  };
  cajon(A, 25, [1.6, 3.85, 6.1, 8.3], 0x9092a0,
    (t, i) => t < 0.3 ? ROJO : t < 0.78 ? (i % 4 === 3 ? 0xb98a78 : NARANJA) : (i % 2 ? 0x8c2a35 : ROJO));
  cajon(B, 20, [2.0, 5.2], 0x8a4a4e, (t) => t < 0.68 ? ROJO : NARANJA);

  // ---------- timber louvred corner ----------
  muro(L, 0.12, 4.9, 8.5, 'liso', 0x33251f);
  {
    const q = off(L, 0.12);
    horiz(q[0], q[1], q[2], [10.4, 3.4], 4.9, 'liso', 0x33251f);
    horiz(q[0], q[1], q[2], [10.4, 3.4], 8.5, 'liso', 0x85888d);
  }
  for (let k = 0; k < 19; k++) viga(L, 0.0, 0.13, 4.92 + k * 0.19, 5.02 + k * 0.19, 'liso', MADERA);

  // ---------- third floor: set back straight walls, dark parapet ----------
  const P0 = [0.5, 2.0], P1 = [11.7, 2.0], P2 = [13.3, 13.0];
  vert(P0, P1, 8.4, 10.2, 'liso', CLARO);
  vert(P0, P1, 10.2, 11.55, 'liso', OSC);
  vert(P1, P2, 8.4, 10.2, 'liso', CLARO);
  vert(P1, P2, 10.2, 11.55, 'liso', 0x3b3b41);
  // panel joints on the corner volume
  pano('frente', 9.9, 9.93, 8.5, 10.2, 1.985, 'liso', 0x868c95);
  pano('frente', 7.9, 11.7, 9.33, 9.36, 1.985, 'liso', 0x868c95);
  // parapet inner faces, cap and roof
  pano('fondo', 0.4, 11.5, 11.2, 11.55, 2.2, 'liso', OSC);
  horiz(P0, P1, [11.5, 2.2], [0.5, 2.2], 11.55, 'liso', 0x3b3b41);
  horiz(P1, P2, [13.1, 13], [11.5, 2.2], 11.55, 'liso', 0x3b3b41);
  vert([11.5, 2.2], [13.1, 13], 11.15, 11.55, 'liso', OSC);
  horiz([11.55, 2.1], P2, [11.55, 13], [11.5, 7], 11.19, 'concreto', TECHO);
  techo(0.4, 11.55, 2.2, 18.2, 11.22, 'concreto', TECHO);
  caja(0.4, 9.5, 11.2, 11.5, 18.0, 18.2, 'liso', OSC);
  caja(3.0, 4.6, 11.2, 11.65, 8, 9.6, 'metal', 0x8b8f93);
  caja(6.0, 7.2, 11.2, 11.65, 11, 12.2, 'metal', 0x8b8f93);
  ventana('frente', 0.9, 3.7, 8.5, 9.9, 2.0, {vidrio: CRIS, marco: MARCO, nx: 3});
  ventana('frente', 4.4, 7.3, 8.5, 9.9, 2.0, {vidrio: CRIS, marco: MARCO, nx: 3});
  const vidLat = (z0, z1) => {
    vert([xc(z0) + 0.03, z0], [xc(z1) + 0.03, z1], 8.45, 9.92, 'metal', MARCO);
    const n = 3, dz = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + i * dz + 0.05, b = z0 + (i + 1) * dz - 0.05;
      vert([xc(a) + 0.05, a], [xc(b) + 0.05, b], 8.52, 9.86, 'vidrio', CRIS);
    }
  };
  vidLat(4.6, 7.4);
  vidLat(8.0, 10.8);

  // curved canopies joining the set-back walls
  const alero = (p, interior) => {
    const q = off(p, 0.12), n = q.length - 1;
    for (let i = 0; i < n; i++) {
      const a = interior(q[i]), b = interior(q[i + 1]);
      vert(q[i], q[i + 1], 9.95, 10.5, 'liso', GRIS);
      horiz(q[i], q[i + 1], b, a, 10.5, 'liso', 0x8b9199);
      horiz(q[i], q[i + 1], b, a, 9.95, 'liso', 0x7d828a);
    }
    vert(q[0], interior(q[0]), 9.95, 10.5, 'liso', GRIS);
    vert(q[n], interior(q[n]), 9.95, 10.5, 'liso', GRIS);
  };
  alero(A, q => [q[0], 2.0]);
  alero(B, q => [xc(q[1]), q[1]]);
  // canopy support
  caja(3.9, 4.2, 8.4, 9.95, 1.5, 2.0, 'liso', GRIS);

  // low terrace railings on top of the boxes
  for (const p of [A, B]) {
    viga(p, 0.2, 0.25, 8.78, 8.83, 'metal', 0xb9bdc2);
    const l = largo(p);
    for (let i = 0; i <= 7; i++) {
      const q = at(p, 0.05 + (l - 0.1) * i / 7, 0.23);
      caja(q[0] - 0.02, q[0] + 0.02, 8.38, 8.8, q[1] - 0.02, q[1] + 0.02, 'metal', 0xb9bdc2);
    }
  }

  // ---------- rounded stair tower ----------
  const HT = 13.5, cx = 14.5, cz = 15.6, R = 2.5;
  caja(9.5, cx, 0, 13.25, cz - R, cz + R, 'liso', GRIS);
  const pt = (g, r) => [cx + r * Math.cos(g * Math.PI / 180), cz + r * Math.sin(g * Math.PI / 180)];
  const N = 20;
  for (let i = 0; i < N; i++) {
    const a = -90 + 180 * i / N, b = -90 + 180 * (i + 1) / N;
    vert(pt(a, R), pt(b, R), 0, HT, 'liso', GRIS);
    vert(pt(a, R - 0.15), pt(b, R - 0.15), 13.2, HT, 'liso', GRIS);
    horiz(pt(a, R), pt(b, R), pt(b, R - 0.15), pt(a, R - 0.15), HT, 'liso', 0x7f858d);
    if (i < N / 2) horiz(pt(a, R), pt(b, R), pt(-b, R), pt(-a, R), 13.24, 'concreto', TECHO);
  }
  caja(9.5, cx, 13.2, HT, cz - R, cz - R + 0.15, 'liso', GRIS);
  caja(9.5, cx, 13.2, HT, cz + R - 0.15, cz + R, 'liso', GRIS);
  caja(9.5, 9.65, 13.2, HT, cz - R, cz + R, 'liso', GRIS);
  caja(11.5, 11.56, 13.2, 14.4, 14.5, 14.56, 'metal', 0x55585c);
  // curved curtain-wall strip
  const g0 = -52, g1 = 14, ns = 6;
  for (let i = 0; i < ns; i++) {
    const a = g0 + (g1 - g0) * i / ns, b = g0 + (g1 - g0) * (i + 1) / ns;
    vert(pt(a, R + 0.03), pt(b, R + 0.03), 0.3, 9.8, 'vidrio', 0x566a78);
    for (let k = 0; k <= 9; k++) {
      const y = 0.3 + k * 1.045;
      vert(pt(a, R + 0.05), pt(b, R + 0.05), y, y + 0.07, 'metal', 0x3a3e44);
    }
  }
  for (let i = 0; i <= ns; i++) {
    const a = g0 + (g1 - g0) * i / ns;
    vert(pt(a - 0.7, R + 0.06), pt(a + 0.7, R + 0.06), 0.3, 9.85, 'metal', 0x3a3e44);
  }
  // small side entrance portal
  caja(16.0, 17.0, 0, 2.7, 16.25, 17.1, 'liso', 0xa7afba);
  ventana('der', 16.35, 17.0, 0.05, 2.3, 17.0, {vidrio: 0x2f3a40, marco: MARCO});

  // ---------- rear block and back facade ----------
  techo(4.7, 14.7, 18.2, 24.5, 8.42, 'concreto', TECHO);
  caja(4.7, 14.7, 8.4, 8.75, 24.3, 24.5, 'concreto', 0x86878a);
  caja(4.7, 4.9, 8.4, 8.75, 18.2, 24.3, 'concreto', 0x86878a);
  caja(14.5, 14.7, 8.4, 8.75, 18.1, 24.3, 'concreto', 0x86878a);
  rejilla(5.2, 14.2, 1.0, 8.0, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.5, {vidrio: CRIS, marco: MARCO, nx: 2});
  }, {margenX: 0.4, margenY: 0.9});
  rejilla(18.6, 24.2, 1.0, 8.0, 2, 2, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 14.7, {vidrio: CRIS, marco: MARCO, nx: 2});
  }, {margenX: 0.5, margenY: 0.9});
  ventana('fondo', 1.2, 3.8, 5.8, 7.4, 18.2, {vidrio: CRIS, marco: MARCO, nx: 2});
  ventana('fondo', 1.2, 3.8, 9.0, 10.4, 18.2, {vidrio: CRIS, marco: MARCO, nx: 2});
  ventana('fondo', 5.6, 8.6, 9.2, 10.4, 18.2, {vidrio: CRIS, marco: MARCO, nx: 3});
}
