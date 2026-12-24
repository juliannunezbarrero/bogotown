export const medidas = { ancho: 18.9, fondo: 11.3, alto: 14.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa07a5c, BRICK2 = 0x8a6248, TILE = 0xa0664f, TILE2 = 0x7f4d3c;
  const TRIM = 0xc9b79c, WOOD = 0x5a4030, GLASS = 0x36424a, FRAME = 0x3d3028, BASE = 0x82796d;

  // ---------- oblique geometry helpers ----------
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const at = (p, y) => [p[0], y, p[1]];
  const tri = (a, b, c, m, col) => cuad(a, b, c, mix(c, a, 0.5), m, col);

  function inset(P, t) {
    const n = P.length, N = [];
    for (let i = 0; i < n; i++) {
      const a = P[i], b = P[(i + 1) % n];
      const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz);
      N.push([dz / l, -dx / l]);
    }
    return P.map((p, i) => {
      const a = N[(i + n - 1) % n], b = N[i];
      const k = t / (1 + a[0] * b[0] + a[1] * b[1]);
      return [p[0] - k * (a[0] + b[0]), p[1] - k * (a[1] + b[1])];
    });
  }
  function edge(W, i) {
    const a = W[i], b = W[(i + 1) % W.length];
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz);
    const u = [dx / l, dz / l], n = [dz / l, -dx / l];
    return { l, pt: (s, y, d) => [a[0] + u[0] * s + n[0] * d, y, a[1] + u[1] * s + n[1] * d] };
  }
  // box lying against an oblique wall
  function bar(e, s0, s1, y0, y1, d, m, col) {
    const q = e.pt;
    cuad(q(s0, y0, d), q(s1, y0, d), q(s1, y1, d), q(s0, y1, d), m, col);
    cuad(q(s0, y1, d), q(s1, y1, d), q(s1, y1, 0), q(s0, y1, 0), m, col);
    cuad(q(s0, y0, 0), q(s1, y0, 0), q(s1, y0, d), q(s0, y0, d), m, col);
    cuad(q(s0, y0, 0), q(s0, y0, d), q(s0, y1, d), q(s0, y1, 0), m, col);
    cuad(q(s1, y0, d), q(s1, y0, 0), q(s1, y1, 0), q(s1, y1, d), m, col);
  }
  function win(e, c, w, y0, y1, nx) {
    const s0 = c - w / 2, s1 = c + w / 2, g = 0.08, q = e.pt;
    cuad(q(s0, y0, 0.03), q(s1, y0, 0.03), q(s1, y1, 0.03), q(s0, y1, 0.03), 'vidrio', GLASS);
    bar(e, s0, s0 + g, y0, y1, 0.08, 'liso', FRAME);
    bar(e, s1 - g, s1, y0, y1, 0.08, 'liso', FRAME);
    bar(e, s0 + g, s1 - g, y1 - g, y1, 0.08, 'liso', FRAME);
    bar(e, s0 + g, s1 - g, y0, y0 + g, 0.08, 'liso', FRAME);
    for (let i = 1; i < nx; i++) {
      const s = s0 + w * i / nx;
      bar(e, s - 0.03, s + 0.03, y0 + g, y1 - g, 0.07, 'liso', FRAME);
    }
    bar(e, s0 - 0.1, s1 + 0.1, y0 - 0.1, y0, 0.14, 'concreto', TRIM);
    bar(e, s0 - 0.12, s1 + 0.12, y1, y1 + 0.16, 0.06, 'liso', WOOD);
  }
  function walls(W, top, bands) {
    for (let i = 0; i < W.length; i++) {
      const e = edge(W, i), q = e.pt;
      cuad(q(0, 0, 0), q(e.l, 0, 0), q(e.l, top, 0), q(0, top, 0), 'ladrillo', BRICK);
      bar(e, 0, e.l, 0, 0.4, 0.05, 'concreto', BASE);
      bands.forEach(y => bar(e, 0, e.l, y - 0.12, y + 0.08, 0.05, 'concreto', TRIM));
    }
  }
  // fascia and soffit of a horizontal eave
  function eave(o0, o1, w0, w1, y) {
    cuad(at(o0, y - 0.2), at(o1, y - 0.2), at(o1, y), at(o0, y), 'liso', WOOD);
    cuad(at(o0, y - 0.2), at(o1, y - 0.2), at(w1, y - 0.2), at(w0, y - 0.2), 'liso', WOOD);
  }
  // sloping board below a gable edge
  function rake(a, b) {
    cuad([a[0], a[1] - 0.2, a[2]], [b[0], b[1] - 0.2, b[2]], b, a, 'liso', WOOD);
  }
  // tiled slope: a-b is the eave, d-c is the ridge
  function slope(a, b, c, d, n) {
    cuad(a, b, c, d, 'liso', TILE);
    const up = p => [p[0], p[1] + 0.035, p[2]];
    for (let i = 0; i < n; i++) {
      const t0 = (i + 0.35) / n, t1 = (i + 0.6) / n;
      cuad(up(mix(a, b, t0)), up(mix(a, b, t1)), up(mix(d, c, t1)), up(mix(d, c, t0)), 'liso', TILE2);
    }
  }

  // ---------- main wing: three storeys, gabled roof ----------
  const K = [5.87, 6.2], A = [9.9, 0], B = [15.6, 3.7], C = [16.5, 2.5], D = [18.9, 4.0], E = [13.9, 11.2];
  const M = [K, A, B, C, D, E];
  const W = inset(M, 0.3);
  const EY = 10.2, RY = 12.6, TOP = 10.38;
  caja(9, 13, 0, 10, 3, 6, 'ladrillo', BRICK);
  walls(W, TOP, [3.3, 6.6]);

  const N = [18.03, 5.25];
  const R1 = [7.885, 3.1], R2 = [15.97, 8.22];
  slope(at(A, EY), at(N, EY), at(R2, RY), at(R1, RY), 24);
  slope(at(E, EY), at(K, EY), at(R1, RY), at(R2, RY), 24);
  // ridge cap
  cuad([7.8, RY + 0.05, 3.24], [15.88, RY + 0.05, 8.36], [16.05, RY + 0.05, 8.08], [7.97, RY + 0.05, 2.96], 'liso', TILE2);

  // side gables
  const eL = edge(W, 0), eR = edge(W, 4);
  tri(eL.pt(0, TOP, 0), eL.pt(eL.l, TOP, 0), eL.pt(eL.l / 2, RY - 0.03, 0), 'ladrillo', BRICK);
  const g0 = 1.3;
  tri(eR.pt(g0, TOP, 0), eR.pt(eR.l, TOP, 0), eR.pt((g0 + eR.l) / 2, RY - 0.05, 0), 'ladrillo', BRICK);
  rake(at(A, EY), at(R1, RY));
  rake(at(K, EY), at(R1, RY));
  rake(at(N, EY), at(R2, RY));
  rake(at(E, EY), at(R2, RY));

  // projecting front bay with its own small gable
  const G0 = [17.7, 3.25], Q = [15.92, 5.88], GY = 11.3;
  slope(at(B, EY), at(C, EY), at(G0, GY), at(Q, GY), 6);
  slope(at(D, EY), at(N, EY), at(Q, GY), at(G0, GY), 6);
  const eB = edge(W, 3);
  tri(eB.pt(0, TOP, 0), eB.pt(eB.l, TOP, 0), eB.pt(eB.l / 2, GY - 0.03, 0), 'ladrillo', BRICK);
  rake(at(C, EY), at(G0, GY));
  rake(at(D, EY), at(G0, GY));

  // eaves
  eave(A, B, W[1], W[2], EY);
  eave(B, C, W[2], W[3], EY);
  const nw = eR.pt(1.3, 0, 0);
  eave(D, N, W[4], [nw[0], nw[2]], EY);
  eave(E, K, W[5], W[0], EY);

  // main front windows and entrance
  const eF = edge(W, 1), eBack = edge(W, 5);
  const FL = [0, 3.3, 6.6];
  FL.forEach((f, k) => {
    if (k > 0) {
      win(eF, eF.l * 0.2, 1.5, f + 1.0, f + 2.6, 2);
      win(eF, eF.l * 0.51, 1.5, f + 1.0, f + 2.6, 2);
      win(eF, eF.l * 0.82, 1.5, f + 1.0, f + 2.6, 2);
    } else {
      win(eF, eF.l * 0.2, 1.5, 0.95, 2.55, 2);
      win(eF, eF.l * 0.82, 1.5, 0.95, 2.55, 2);
    }
    // front bay
    win(eB, eB.l / 2, 1.5, f + 0.9, f + 2.6, 3);
    // right side
    [0.2, 0.5, 0.8].forEach(t => win(eR, eR.l * t, 1.2, f + 1.0, f + 2.5, 2));
    // left side, the stretch not covered by the lower wing
    win(eL, eL.l * 0.68, 1.2, f + 1.0, f + 2.5, 2);
    // back
    [0.13, 0.36, 0.59].forEach(t => win(eBack, eBack.l * t, 1.4, f + 1.0, f + 2.5, 2));
  });
  const dc = eF.l * 0.51;
  bar(eF, dc - 0.65, dc + 0.65, 0, 2.5, 0.07, 'liso', TRIM);
  bar(eF, dc - 0.52, dc + 0.52, 0.05, 2.35, 0.11, 'liso', WOOD);
  bar(eF, dc + 0.34, dc + 0.4, 0.95, 1.3, 0.16, 'metal', 0xb8b2a4);
  bar(eF, dc - 0.95, dc + 0.95, 2.65, 2.83, 0.28, 'liso', TILE2);

  // chimney beside the left end of the ridge
  caja(8.12, 9.0, 10.3, 13.6, 2.95, 3.8, 'ladrillo', BRICK2);
  caja(8.06, 9.08, 13.45, 13.65, 2.93, 3.88, 'concreto', TRIM);
  caja(8.28, 8.84, 13.65, 14.0, 3.1, 3.65, 'ladrillo', BRICK2);

  // ---------- lower left wing: two storeys, hipped roof ----------
  const L = [[0, 8.8], [0, 6.1], [2.2, 3.6], [4.3, 3.3], [7.6, 4.9], [8.3, 6.7], [6.8, 10.1], [5.1, 11.3], [1.8, 10.9]];
  const V = inset(L, 0.3);
  const LY = 7.1, AP = [4.0, 9.8, 7.4];
  walls(V, 7.26, [3.3]);
  for (let i = 0; i < L.length; i++) {
    const j = (i + 1) % L.length;
    const a = at(L[i], LY), b = at(L[j], LY);
    tri(a, b, AP, 'liso', TILE);
    if (i !== 4) eave(L[i], L[j], V[i], V[j], LY);
    // horizontal tile courses
    for (let k = 1; k < 9; k++) {
      const t0 = k / 9, t1 = t0 + 0.03;
      const up = p => [p[0], p[1] + 0.035, p[2]];
      cuad(up(mix(a, AP, t0)), up(mix(b, AP, t0)), up(mix(b, AP, t1)), up(mix(a, AP, t1)), 'liso', TILE2);
    }
  }
  [0, 3.3].forEach((f, k) => {
    [[0, 1.2], [1, 1.5], [2, 1.2], [7, 1.5], [8, 1.3]].forEach(([i, w]) => {
      const e = edge(V, i);
      win(e, e.l / 2, w, f + 1.0, f + 2.6, 2);
    });
    const e5 = edge(V, 5);
    win(e5, e5.l * 0.68, 1.1, f + 1.0, f + 2.5, 2);
    const e6 = edge(V, 6);
    win(e6, e6.l / 2, 1.0, f + 1.0, f + 2.5, 2);
    const e3 = edge(V, 3);
    if (k === 1) win(e3, 1.35, 1.6, f + 1.0, f + 2.6, 2);
    else {
      // garage door
      bar(e3, 0.15, 2.55, 0, 2.6, 0.06, 'liso', TRIM);
      bar(e3, 0.27, 2.43, 0.03, 2.45, 0.1, 'liso', WOOD);
      for (let n = 1; n < 6; n++) bar(e3, 0.27, 2.43, n * 0.4, n * 0.4 + 0.04, 0.125, 'liso', FRAME);
    }
  });
}
