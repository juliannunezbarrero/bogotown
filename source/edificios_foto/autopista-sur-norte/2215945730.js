export const medidas = { ancho: 48.2, fondo: 89.7, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb4705a, LAD2 = 0xa96750, COP = 0x8a5b49, VID = 0xb4bec2, MAR = 0x2f2926, ALF = 0x3a3230, CUB = 0x8f7a6c, TUBO = 0x26221f;
  const T = 11.7, R = 11.2, P = 2.7, N = 4;
  const lote = [[37.5,50.7],[30.4,50.5],[28.5,30.1],[18.8,15.1],[47.9,14.7],[37.3,0.0],[11.4,4.2],
    [6.4,13.0],[10.7,39.0],[29.6,74.4],[0.2,74.5],[11.1,89.7],[37.1,85.1],[41.7,76.7]];
  const n = lote.length;
  const D = [], O = [];
  for (let i = 0; i < n; i++) {
    const a = lote[i], b = lote[(i + 1) % n];
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    D.push([dx / l, dz / l]);
    O.push([-dz / l, dx / l]);
  }
  // vertex i of the outline moved inwards by k
  const vert = (i, k) => {
    const a = O[(i + n - 1) % n], b = O[i % n], p = lote[i % n];
    const f = k / (1 + a[0] * b[0] + a[1] * b[1]);
    return [p[0] - f * (a[0] + b[0]), p[1] - f * (a[1] + b[1])];
  };
  const V = [], Q = [], L = [];
  for (let i = 0; i < n; i++) { V.push(vert(i, 0.6)); Q.push(vert(i, 1.15)); }
  for (let i = 0; i < n; i++) {
    const a = V[i], b = V[(i + 1) % n];
    L.push(Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])));
  }
  // point on wall i: s along it, o outwards
  const pt = (i, s, o) => [V[i][0] + D[i][0] * s + O[i][0] * o, V[i][1] + D[i][1] * s + O[i][1] * o];
  const vq = (a, b, y0, y1, m, c) => cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  const hq = (a, b, c, d, y, m, col) => cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], m, col);
  const q = (i, s0, s1, y0, y1, o, m, c) => vq(pt(i, s0, o), pt(i, s1, o), y0, y1, m, c);

  // recessed window in an opening
  const hueco = (i, a, b, y0, y1, o, nm, det) => {
    const g = o - 0.16;
    q(i, a, b, y0, y1, g, 'vidrio', VID);
    vq(pt(i, a, o), pt(i, a, g), y0, y1, 'ladrillo', LAD2);
    vq(pt(i, b, o), pt(i, b, g), y0, y1, 'ladrillo', LAD2);
    hq(pt(i, a, o), pt(i, b, o), pt(i, b, g), pt(i, a, g), y1, 'liso', ALF);
    hq(pt(i, a, o), pt(i, b, o), pt(i, b, g), pt(i, a, g), y0, 'liso', ALF);
    const f = g + 0.04, w = 0.07;
    if (det) {
      q(i, a, b, y0, y0 + w, f, 'metal', MAR);
      q(i, a, b, y1 - w, y1, f, 'metal', MAR);
      q(i, a, a + w, y0, y1, f, 'metal', MAR);
      q(i, b - w, b, y0, y1, f, 'metal', MAR);
      q(i, a - 0.1, b + 0.1, y0 - 0.09, y0, o + 0.06, 'liso', ALF);
      hq(pt(i, a - 0.1, o + 0.06), pt(i, b + 0.1, o + 0.06), pt(i, b + 0.1, o), pt(i, a - 0.1, o), y0, 'liso', ALF);
    }
    const mm = det ? nm : 1;
    for (let k = 1; k <= mm; k++) {
      const s = a + (b - a) * k / (mm + 1);
      q(i, s - 0.03, s + 0.03, y0, y1, f, 'metal', MAR);
    }
  };

  // stretch of wall with window columns [a, b, height, mullions]
  const tramo = (i, s0, s1, o, cols, det) => {
    let s = s0;
    for (const [a, b, h, nm] of cols) {
      if (a > s) q(i, s, a, 0, T, o, 'ladrillo', LAD);
      let y = 0;
      for (let k = 0; k < N; k++) {
        const y1 = P * (k + 1), y0 = y1 - h;
        q(i, a, b, y, y0, o, 'ladrillo', LAD);
        hueco(i, a, b, y0, y1, o, nm, det);
        y = y1;
      }
      q(i, a, b, y, T, o, 'ladrillo', LAD);
      s = b;
    }
    if (s1 > s) q(i, s, s1, 0, T, o, 'ladrillo', LAD);
    q(i, s0, s1, T - 0.35, T, o + 0.03, 'ladrillo', COP);
    const ia = s0 <= 0 ? Q[i] : pt(i, s0, -0.55);
    const ib = s1 >= L[i] ? Q[(i + 1) % n] : pt(i, s1, -0.55);
    hq(pt(i, s0, o + 0.03), pt(i, s1, o + 0.03), ib, ia, T, 'ladrillo', COP);
  };

  // corner bay wrapping vertex v
  const mirador = (v, la, lb, na, nb, det) => {
    const i = v - 1, j = v, d = 0.5, g = 0.34;
    const sa = L[i] - la;
    const cor = (o) => vert(v, 0.6 - o);
    const lados = [[i, sa], [j, lb]];
    const banda = (y0, y1) => {
      for (const [e, s] of lados) {
        vq(pt(e, s, d), cor(d), y0, y1, 'ladrillo', LAD);
        vq(pt(e, s, 0), pt(e, s, d), y0, y1, 'ladrillo', LAD);
        hq(pt(e, s, 0), pt(e, s, d), cor(d), cor(0), y1, 'ladrillo', COP);
        if (y0 > 0) hq(pt(e, s, 0), pt(e, s, d), cor(d), cor(0), y0, 'liso', ALF);
      }
    };
    let y = 0;
    for (let k = 0; k < N; k++) {
      const y1 = P * (k + 1), y0 = y1 - 1.6;
      banda(y, y0);
      for (const [e, s] of lados) {
        vq(pt(e, s, g), cor(g), y0, y1, 'vidrio', VID);
        vq(pt(e, s, d + 0.04), cor(d + 0.04), y0 - 0.09, y0, 'liso', ALF);
        if (det) {
          vq(pt(e, s, g + 0.03), cor(g + 0.03), y0, y0 + 0.07, 'metal', MAR);
          vq(pt(e, s, g + 0.03), cor(g + 0.03), y1 - 0.08, y1, 'metal', MAR);
        }
      }
      for (let m = 0; m < na; m++) {
        const s = sa + 0.04 + (la - 0.04) * m / na;
        q(i, s - 0.035, s + 0.035, y0, y1, g + 0.04, 'metal', MAR);
      }
      for (let m = 0; m < nb; m++) {
        const s = lb - 0.04 - (lb - 0.04) * m / nb;
        q(j, s - 0.035, s + 0.035, y0, y1, g + 0.04, 'metal', MAR);
      }
      y = y1;
    }
    banda(y, T);
    for (const [e, s] of lados) {
      vq(pt(e, s, 0), pt(e, s, g), 0, T, 'ladrillo', LAD2);
      vq(pt(e, s, d + 0.03), cor(d + 0.03), T - 0.35, T, 'ladrillo', COP);
    }
  };

  const prisma = (i, s0, s1, o0, o1, y0, y1, m, c) => {
    q(i, s0, s1, y0, y1, o0, m, c);
    q(i, s0, s1, y0, y1, o1, m, c);
    vq(pt(i, s0, o0), pt(i, s0, o1), y0, y1, m, c);
    vq(pt(i, s1, o0), pt(i, s1, o1), y0, y1, m, c);
    hq(pt(i, s0, o0), pt(i, s1, o0), pt(i, s1, o1), pt(i, s0, o1), y1, m, c);
  };

  // long facade: block / recessed centre with two windows / block
  const principal = (i, det, finMirador) => {
    const l = L[i], b = 9.5, c = l / 2;
    tramo(i, 0, b, 0, [[5.4, 8.7, 0.85, 4]], det);
    tramo(i, b, l - b, -0.5, [[c - 2.45, c - 0.4, 1.6, 2], [c + 0.4, c + 2.45, 1.6, 2]], det);
    const fin = [[l - 8.7, l - 5.4, 0.85, 4]];
    if (!finMirador) fin.push([l - 4.7, l - 0.6, 1.6, 3]);
    tramo(i, l - b, l, 0, fin, det);
    for (const s of [b, l - b]) vq(pt(i, s, 0), pt(i, s, -0.55), 0, T, 'ladrillo', LAD2);
    prisma(i, b, b + 0.26, -0.5, -0.2, 0, 12.6, 'metal', TUBO);
    prisma(i, l - b - 0.26, l - b, -0.5, -0.2, 0, 12.6, 'metal', TUBO);
  };

  const chimenea = (i, s) => prisma(i, s - 0.5, s + 0.5, 0.02, -0.85, R, 14.6, 'ladrillo', LAD2);

  // chamfered corner: raised brick crown between two chimneys
  const chaflan = (i, det) => {
    const l = L[i], c = l / 2;
    tramo(i, 0, l, 0, [[c - 1.8, c - 0.3, 1.45, 1], [c + 0.3, c + 1.8, 1.45, 1]], det);
    const p3 = (s, o, y) => { const p = pt(i, s, o); return [p[0], y, p[1]]; };
    const a = 2.2, b = 3.4;
    cuad(p3(a, 0, T), p3(l - a, 0, T), p3(l - b, 0, 12.8), p3(b, 0, 12.8), 'ladrillo', LAD);
    cuad(p3(b, 0, 12.8), p3(l - b, 0, 12.8), p3(l - b, -5, R), p3(b, -5, R), 'ladrillo', COP);
    cuad(p3(a, 0, T), p3(b, 0, 12.8), p3(b, -5, R), p3(a, -5, R), 'ladrillo', COP);
    cuad(p3(l - a, 0, T), p3(l - b, 0, 12.8), p3(l - b, -5, R), p3(l - a, -5, R), 'ladrillo', COP);
    chimenea(i, 2.9);
    chimenea(i, l - 2.9);
  };

  // regular wall with m evenly spaced window columns
  const regular = (i, m, w) => {
    const cols = [], paso = L[i] / m;
    for (let k = 0; k < m; k++) {
      const c = paso * (k + 0.5), chica = k % 3 === 1;
      cols.push([c - w / 2, c + w / 2, chica ? 0.85 : 1.6, 1]);
    }
    tramo(i, 0, L[i], 0, cols, false);
  };

  // street-side walls
  principal(5, true, true);
  chaflan(6, true);
  principal(7, true, true);
  tramo(4, 0, L[4], 0, [[1.4, 3.4, 1.6, 2], [5.6, 7.6, 1.6, 2], [10, 12, 1.6, 2]], true);
  chimenea(4, L[4] - 3);

  // rear and courtyard walls
  principal(11, false, true);
  chaflan(12, false);
  principal(13, false, false);
  tramo(10, 0, L[10], 0, [[2, 4, 1.6, 1], [6.2, 8.2, 1.6, 1], [10.4, 12.4, 1.6, 1]], false);
  chimenea(10, L[10] - 3);
  regular(0, 1, 2.4);
  regular(1, 4, 2.2);
  regular(2, 4, 2.0);
  regular(3, 5, 2.6);
  {
    const l = L[8], cols = [];
    for (let k = 0; k < 7; k++) {
      const c = 5 + (l - 6.5) * k / 6.4;
      cols.push([c - 1.15, c + 1.15, k % 3 === 1 ? 0.85 : 1.6, 1]);
    }
    tramo(8, 0, l, 0, cols, false);
  }
  regular(9, 5, 2.6);

  // glazed corner bays
  mirador(5, 2.0, 5.0, 2, 4, true);
  mirador(6, 5.0, 2.2, 4, 1, true);
  mirador(7, 2.2, 5.0, 1, 4, true);
  mirador(8, 5.0, 2.0, 3, 1, false);
  mirador(11, 2.0, 5.0, 1, 3, false);
  mirador(12, 5.0, 2.2, 3, 1, false);
  mirador(13, 2.2, 5.0, 1, 3, false);

  // courtyard entrances, between window columns
  for (const [i, s] of [[2, L[2] / 2], [9, L[9] * 0.4]]) {
    q(i, s - 0.8, s + 0.8, 0, 2.3, 0.03, 'metal', MAR);
    q(i, s - 0.65, s + 0.65, 0.1, 2.15, 0.05, 'vidrio', VID);
    prisma(i, s - 1.1, s + 1.1, 0, 0.5, 2.4, 2.6, 'concreto', 0xa59d8e);
  }

  // roof
  for (let i = 0; i < n; i++) vq(Q[i], Q[(i + 1) % n], R, T, 'ladrillo', LAD2);
  const medio = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const cub = (a, b, c, d) => hq(a, b, c, d, R, 'concreto', CUB);
  cub(Q[4], Q[5], Q[6], Q[3]);
  cub(Q[6], Q[7], Q[8], Q[3]);
  cub(Q[3], Q[8], medio(Q[8], Q[2]), Q[2]);
  cub(Q[2], Q[8], Q[9], Q[1]);
  cub(Q[0], Q[1], Q[9], Q[13]);
  cub(Q[9], Q[10], Q[11], Q[12]);
  cub(Q[9], Q[12], medio(Q[12], Q[13]), Q[13]);

  // stair heads on the roof
  caja(24, 28, R, 12.7, 7, 10.5, 'ladrillo', LAD2);
  caja(13.5, 17, R, 12.7, 23, 27, 'ladrillo', LAD2);
  caja(24.5, 27.5, R, 12.7, 48, 52, 'ladrillo', LAD2);
  caja(20, 24, R, 12.7, 78.5, 82, 'ladrillo', LAD2);
}
