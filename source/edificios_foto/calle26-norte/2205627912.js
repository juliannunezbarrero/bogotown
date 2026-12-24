export const medidas = { ancho: 8.5, fondo: 39.2, alto: 4.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AMA = 0xf0cf62, AMA2 = 0xe3bd4c, AZUL = 0x3f8fa6, CREMA = 0xf2d98a;
  const LETRA = 0xf0a526, SOMBRA = 0x8a5a1c, VID = 0x4a565c, VIDOSC = 0x2c3338;
  const MARCO = 0xb9bdbd, OSC = 0x34383a, BLANCO = 0xd3cfc3, GRIS = 0x8f8f8a;
  const H = 4.3, YB = 2.4, YC = 3.9;

  // Wall frames: o = origin (x,z), u = direction to the viewer's right, n = outward normal
  const dx = 8.22, dz = -4.794, L = Math.sqrt(dx * dx + dz * dz);
  const F = { o: [0.2, 4.98], u: [dx / L, dz / L], n: [dz / L, -dx / L] };
  const I = { o: [0.2, 4.98], u: [0, -1], n: [-1, 0] };
  const D = { o: [8.42, 0], u: [0, 1], n: [1, 0] };
  const LI = 33.62, E = L - 0.16;

  const pt = (f, s, y, q) => [f.o[0] + f.u[0] * s + f.n[0] * q, y, f.o[1] + f.u[1] * s + f.n[1] * q];
  const plano = (f, s0, s1, y0, y1, q, m, c) =>
    cuad(pt(f, s0, y0, q), pt(f, s1, y0, q), pt(f, s1, y1, q), pt(f, s0, y1, q), m, c);
  const losa = (f, s0, s1, y0, y1, q0, q1, m, c) => {
    plano(f, s0, s1, y0, y1, q1, m, c);
    plano(f, s0, s1, y0, y1, q0, m, c);
    cuad(pt(f, s0, y1, q0), pt(f, s1, y1, q0), pt(f, s1, y1, q1), pt(f, s0, y1, q1), m, c);
    cuad(pt(f, s0, y0, q0), pt(f, s1, y0, q0), pt(f, s1, y0, q1), pt(f, s0, y0, q1), m, c);
    cuad(pt(f, s0, y0, q0), pt(f, s0, y0, q1), pt(f, s0, y1, q1), pt(f, s0, y1, q0), m, c);
    cuad(pt(f, s1, y0, q0), pt(f, s1, y0, q1), pt(f, s1, y1, q1), pt(f, s1, y1, q0), m, c);
  };

  // ---------- Core volume and roof ----------
  caja(0.45, 8.17, 0, 3.9, 5.123, 38.35, 'liso', 0x55534c);
  cuad([0.45, 0, 5.123], [8.17, 0, 0.62], [8.17, 3.9, 0.62], [0.45, 3.9, 5.123], 'liso', 0x3b3c3a);
  cuad([0.3, 3.95, 5.1], [8.3, 3.95, 0.45], [8.3, 3.95, 38.5], [0.3, 3.95, 38.5], 'metal', 0x8d9290);
  for (let z = 6; z < 38; z += 1.6) caja(0.45, 8.17, 3.93, 4.02, z, z + 0.08, 'metal', 0x7b807f);
  for (let i = 0; i < 4; i++) {
    const z = 9.4 + i * 7;
    caja(2.6, 5.8, 3.93, 4.08, z, z + 1.1, 'metal', 0xa9adab);
    techo(2.7, 5.7, z + 0.1, z + 1, 4.09, 'vidrio', 0x9fb2b8);
  }
  caja(5.6, 6.2, 3.93, 4.7, 4.2, 4.8, 'metal', 0xb5b8b6);
  caja(5.5, 6.3, 4.7, 4.82, 4.1, 4.9, 'metal', 0x9da19f);
  caja(5.6, 7.1, 3.93, 4.75, 26.6, 27.8, 'metal', 0xaeb2b0);

  // ---------- Right side: white painted brick wall ----------
  caja(8.17, 8.42, 0, H, 0.47, 38.6, 'ladrillo', BLANCO);
  pano('der', 0.19, 0.47, 0, H, 8.42, 'ladrillo', BLANCO);
  caja(8.14, 8.46, H, H + 0.08, 0.5, 38.6, 'concreto', 0x55564f);
  pano('der', 0.5, 38.6, 4.02, H, 8.43, 'concreto', 0x8b897f);
  pano('der', 0.2, 38.6, 0, 0.25, 8.43, 'concreto', 0x8d8a7d);
  for (let i = 0; i < 6; i++) {
    const z = 2.6 + i * 7;
    caja(8.4, 8.47, 0, 4.2, z, z + 0.3, 'ladrillo', 0xbdb9ac);
  }

  // ---------- Back ----------
  caja(0.2, 8.42, 0, H, 38.35, 38.6, 'concreto', 0xa7a295);
  ventana('fondo', 1.2, 2.6, 2.3, 3.1, 38.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 6, 7.4, 2.3, 3.1, 38.6, {vidrio: VID, marco: MARCO, nx: 2});
  caja(3.7, 4.8, 0, 2.2, 38.58, 38.65, 'metal', 0x5d6466);

  // ---------- Openings with recessed glazing ----------
  const hueco = (f, s0, s1, y0, y1, n, vid, mar) => {
    plano(f, s0, s1, y0, y1, -0.18, 'vidrio', vid);
    const g = 0.06;
    losa(f, s0, s1, y0, y0 + g, -0.2, -0.1, 'metal', mar);
    losa(f, s0, s1, y1 - g, y1, -0.2, -0.1, 'metal', mar);
    for (let i = 0; i <= n; i++) {
      const s = s0 + (s1 - s0 - g) * i / n;
      losa(f, s, s + g, y0, y1, -0.2, -0.1, 'metal', mar);
    }
  };

  // ---------- Main oblique facade ----------
  const vf = [[0.2, 2.35, 2], [3.2, 4.65, 2], [5.05, 6.5, 2]];
  let s = 0;
  for (const [a, b, n] of vf) {
    losa(F, s, a, 0, YB, -0.25, 0, 'liso', AMA);
    losa(F, a, b, 0, 0.65, -0.25, 0, 'liso', AMA);
    hueco(F, a, b, 0.65, YB, n, VID, MARCO);
    s = b;
  }
  losa(F, s, E, 0, YB, -0.25, 0, 'liso', AMA);
  losa(F, E, L, 0, YB, -0.05, 0, 'liso', AMA);
  losa(F, -0.03, E, YB, YC, -0.25, 0.06, 'liso', AZUL);
  losa(F, E, L, YB, YC, -0.05, 0.06, 'liso', AZUL);
  losa(F, -0.03, E, YC, H, -0.25, 0.08, 'liso', CREMA);
  losa(F, E, L, YC, H, -0.05, 0.08, 'liso', CREMA);
  plano(F, 0, L, 0, 0.14, 0.012, 'liso', AMA2);
  // low vent, small box, downpipe and floodlight
  losa(F, 7.85, 8.8, 0.18, 0.66, -0.02, 0.05, 'metal', 0x8c8a78);
  for (let i = 0; i < 4; i++) plano(F, 7.9, 8.75, 0.24 + i * 0.1, 0.29 + i * 0.1, 0.06, 'metal', 0x4c4b43);
  losa(F, 6.95, 7.25, 2.2, 2.38, -0.02, 0.07, 'liso', 0xe6e2d4);
  losa(F, 9.12, 9.19, 0, 2.3, -0.02, 0.06, 'metal', 0xb3aa86);
  losa(F, 8.6, 9.19, 2.24, 2.31, -0.02, 0.06, 'metal', 0xb3aa86);
  losa(F, 1.55, 1.62, H - 0.02, H + 0.15, -0.1, 0, 'metal', OSC);
  losa(F, 1.42, 1.75, H + 0.1, H + 0.32, -0.12, 0.04, 'metal', OSC);

  // ---------- Left facade (car park side) ----------
  // [near, far, sill, panes], distances measured from the front corner
  const vi = [[1.1, 5.85, 0.45, 4], [7.75, 12, 0.45, 4], [14.6, 18.4, 0, 4], [20, 22.5, 0.6, 2], [25.1, 27.2, 0.6, 2]];
  let d = 0;
  for (const [a, b, y, n] of vi) {
    losa(I, -a, -d, 0, YB, -0.25, 0, 'liso', AMA);
    if (y > 0) losa(I, -b, -a, 0, y, -0.25, 0, 'liso', AMA);
    hueco(I, -b, -a, y, YB, n, VIDOSC, OSC);
    d = b;
  }
  losa(I, -LI, -d, 0, YB, -0.25, 0, 'liso', AMA);
  losa(I, -LI, 0.03, YB, YC, -0.25, 0.06, 'liso', AZUL);
  losa(I, -LI, 0.03, YC, H, -0.25, 0.08, 'liso', CREMA);
  // entrance: shutter housing and door handles
  losa(I, -18.4, -14.6, 2.12, YB, -0.2, -0.04, 'metal', 0x6b6f6e);
  losa(I, -16.62, -16.58, 0.8, 1.4, -0.15, -0.06, 'metal', MARCO);
  losa(I, -16.42, -16.38, 0.8, 1.4, -0.15, -0.06, 'metal', MARCO);
  // posters on the shop windows and blue notice by the corner
  plano(I, -11.7, -11.05, 0.9, 2.0, -0.165, 'liso', 0xb8483a);
  plano(I, -10.7, -10.1, 1.0, 1.9, -0.165, 'liso', 0xd9803a);
  plano(I, -8.7, -8.05, 0.9, 1.9, -0.165, 'liso', 0x4b7f93);
  plano(I, -5.6, -4.85, 1.7, 2.2, -0.165, 'liso', 0xd98a3c);
  losa(I, -0.9, -0.35, 1.45, 2.3, -0.01, 0.03, 'liso', 0x2f57a0);

  // ---------- Lettering drawn with strokes ----------
  const G = {
    T: [1.1, [[0, 1.5, 1.1, 1.5], [0.55, 1.5, 0.55, 0]]],
    u: [0.75, [[0, 1, 0, 0.25, 0.2, 0, 0.5, 0, 0.75, 0.25], [0.75, 1, 0.75, 0]]],
    m: [1.2, [[0, 0, 0, 1], [0, 0.75, 0.3, 1, 0.6, 0.75, 0.6, 0], [0.6, 0.75, 0.9, 1, 1.2, 0.75, 1.2, 0]]],
    a: [0.75, [[0.75, 1, 0.75, 0], [0.75, 0.8, 0.45, 1, 0.1, 0.8, 0, 0.5, 0.1, 0.2, 0.45, 0, 0.75, 0.2]]],
    r: [0.55, [[0, 0, 0, 1], [0, 0.7, 0.25, 0.95, 0.55, 1]]],
    k: [0.7, [[0, 0, 0, 1.5], [0.65, 1, 0, 0.45], [0.2, 0.6, 0.7, 0]]],
    e: [0.75, [[0, 0.5, 0.75, 0.5, 0.65, 0.85, 0.38, 1, 0.1, 0.85, 0, 0.5, 0.1, 0.15, 0.4, 0, 0.72, 0.15]]],
    t: [0.7, [[0.3, 1.4, 0.3, 0.2, 0.5, 0, 0.7, 0.05], [0, 1, 0.65, 1]]],
    D: [0.8, [[0, 0, 0, 1.5, 0.5, 1.4, 0.8, 0.75, 0.5, 0.1, 0, 0]]],
    C: [0.8, [[0.8, 1.3, 0.45, 1.5, 0.1, 1.2, 0, 0.75, 0.1, 0.3, 0.45, 0, 0.8, 0.2]]],
    L: [0.8, [[0, 1.5, 0, 0, 0.8, 0]]],
    U: [0.9, [[0, 1.5, 0, 0.3, 0.25, 0, 0.65, 0, 0.9, 0.3, 0.9, 1.5]]],
    A: [1, [[0, 0, 0.5, 1.5, 1, 0], [0.2, 0.5, 0.8, 0.5]]]
  };
  const texto = (f, str, s0, y0, ux, uy, th, q, c) => {
    let x = s0;
    for (const ch of str) {
      const [w, trazos] = G[ch];
      for (const p of trazos) {
        for (let i = 0; i + 3 < p.length; i += 2) {
          let ax = x + p[i] * ux, ay = y0 + p[i + 1] * uy;
          let bx = x + p[i + 2] * ux, by = y0 + p[i + 3] * uy;
          const l = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
          const ex = (bx - ax) / l, ey = (by - ay) / l, h = th / 2, k = th * 0.35;
          ax -= ex * k; ay -= ey * k; bx += ex * k; by += ey * k;
          cuad(pt(f, ax + ey * h, ay - ex * h, q), pt(f, bx + ey * h, by - ex * h, q),
               pt(f, bx - ey * h, by + ex * h, q), pt(f, ax - ey * h, ay + ex * h, q), 'liso', c);
        }
      }
      x += (w + 0.32) * ux;
    }
    return x;
  };
  const logo = (f, s0) => {
    texto(f, 'Tumarket', s0 + 0.03, 2.72, 0.4, 0.52, 0.15, 0.072, SOMBRA);
    const fin = texto(f, 'Tumarket', s0, 2.75, 0.4, 0.52, 0.14, 0.088, LETRA);
    texto(f, 'TDC', fin + 0.12, 2.76, 0.21, 0.27, 0.08, 0.088, LETRA);
  };
  logo(F, 2.7);
  logo(I, -17.3);

  // ---------- Graffiti on the brick side wall ----------
  const azulejos = [[4, 0.8, 1.6], [5.2, 2.5, 1.2], [8.4, 2.6, 1.4], [13.8, 1.0, 1.7], [14.4, 2.2, 1.3]];
  for (const [z, y, w] of azulejos) plano(D, z, z + w, y, y + 0.8, 0.012, 'liso', 0xb3cbd0);
  texto(D, 'LUAD', 4.9, 0.95, 1.65, 1.3, 0.78, 0.022, 0x3a3532);
  texto(D, 'LUAD', 4.9, 0.95, 1.65, 1.3, 0.6, 0.034, 0xdcc48c);
  const mancha = (z0, z1, y0, y1, q, c) => {
    const a = (z1 - z0) * 0.14, b = (y1 - y0) * 0.25;
    plano(D, z0 + a, z1 - a, y0, y1, q, 'liso', c);
    cuad(pt(D, z0, y0 + b, q), pt(D, z0 + a, y0, q), pt(D, z0 + a, y1, q), pt(D, z0, y1 - b, q), 'liso', c);
    cuad(pt(D, z1 - a, y0, q), pt(D, z1, y0 + b, q), pt(D, z1, y1 - b, q), pt(D, z1 - a, y1, q), 'liso', c);
  };
  mancha(18, 27.5, 0.3, 3.5, 0.012, 0x5b4576);
  mancha(18.6, 26.9, 0.5, 3.25, 0.022, 0x232126);
  texto(D, 'CUA', 19.8, 0.95, 1.7, 1.2, 0.36, 0.034, 0xc995a4);
  texto(D, 'CUA', 19.8, 0.95, 1.7, 1.2, 0.2, 0.046, 0x232126);
}
