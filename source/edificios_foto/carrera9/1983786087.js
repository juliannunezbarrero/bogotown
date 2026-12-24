export const medidas = { ancho: 34.2, fondo: 163.8, alto: 52 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const C = 0xcfc6b7, C2 = 0xc4baaa, J = 0xa79d8f, M = 0x6f4a40, D = 0x33363a;
  const V = 0x8c9aa5, VO = 0x2c3437, VV = 0x3f5552, R = 0xb5322c, T = 0x8d8a84;
  const Y0 = 14.2, PASO = 5.9, HC = 4.3;

  // position of a plane displaced d metres outward from p
  const pl = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  function bloque(cara, p, a0, a1, y0, y1, d0, d1, mat, col){
    const u = pl(cara, p, d0), v = pl(cara, p, d1);
    const lo = Math.min(u, v), hi = Math.max(u, v);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, lo, hi, mat, col);
    else caja(lo, hi, y0, y1, a0, a1, mat, col);
  }

  // facade: piers, spandrels and recessed glass, each cross covering two storeys
  function fachada(cara, p, A0, A1, bays, n, H, o){
    o = o || {};
    const k0 = o.k0 || 0;
    const vid = o.vidrio || V;
    const yb = k0 ? Y0 + PASO * k0 - (PASO - HC) : 0;
    const yTop = Y0 + PASO * (n - 1) + HC;
    let c = A0;
    for (const b of bays) {
      bloque(cara, p, c, b[0], yb, H, -0.5, 0, 'concreto', C);
      c = b[1];
    }
    bloque(cara, p, c, A1, yb, H, -0.5, 0, 'concreto', C);
    const losa = (y0, y1) => bloque(cara, p, A0 + 0.02, A1 - 0.02, y0, y1, -0.5, -0.02, 'concreto', C2);
    if (!k0) {
      losa(3.6, 4.9);
      losa(8.0, Y0);
      bloque(cara, p, A0, A1, 0, 0.7, -0.5, 0.03, 'liso', M);
      bloque(cara, p, A0, A1, 13.2, 13.55, -0.3, 0.04, 'liso', M);
    }
    for (let k = k0; k < n; k++) {
      const y = Y0 + PASO * k;
      if (k > 0) losa(y - (PASO - HC), y);
      bloque(cara, p, A0 + 0.03, A1 - 0.03, y + 2.0, y + 2.3, -0.5, -0.14, 'concreto', C);
    }
    losa(yTop, H);
    const g = pl(cara, p, -0.42), s = pl(cara, p, -0.02), f = pl(cara, p, -0.36);
    for (const b of bays) {
      const a0 = b[0], a1 = b[1], ancha = a1 - a0 > 4, m = (a0 + a1) / 2;
      if (ancha) bloque(cara, p, m - 0.17, m + 0.17, k0 ? yb : Y0, yTop, -0.5, -0.12, 'concreto', C);
      for (let k = k0; k < n; k++) {
        const y = Y0 + PASO * k;
        pano(cara, a0, a1, y, y + HC, g, 'vidrio', vid);
        pano(cara, a0, a0 + 0.2, y, y + HC, f, 'metal', D);
        pano(cara, a1 - 0.2, a1, y, y + HC, f, 'metal', D);
      }
      if (!k0) {
        pano(cara, a0, a1, 0.7, 3.6, g, 'vidrio', VO);
        pano(cara, a0, a1, 4.9, 8.0, g, 'vidrio', VO);
        pano(cara, m - 0.05, m + 0.05, 0.7, 8.0, f, 'metal', D);
      }
      const centros = ancha ? [a0 + (a1 - a0) * 0.25, a0 + (a1 - a0) * 0.75] : [m];
      if (!k0) {
        if (o.corrida) ventana(cara, a0 + 0.1, a1 - 0.1, 10.0, 11.75, s, {vidrio: 0x59636a, marco: 0xb9b0a3, nx: 4, ny: 1});
        else for (const q of centros) ventana(cara, q - 0.98, q + 0.98, 10.0, 11.75, s, {vidrio: vid, marco: 0x8d877d});
      }
      if (n === 5) for (const q of centros) ventana(cara, q - 0.9, q + 0.9, 43.4, 44.85, s, {vidrio: vid, marco: 0x8d877d});
    }
  }

  // blank oblique wall with panel joints
  function ochava(x0, z0, x1, z1, H){
    const q = (y0, y1, mat, col) => cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], mat, col);
    q(0, 0.7, 'liso', M);
    let y = 0.7;
    for (const j of [3.6, 4.9, 8.0, 10.0, 11.75]) {
      q(y, j, 'concreto', C); q(j, j + 0.05, 'liso', J); y = j + 0.05;
    }
    q(y, 13.2, 'concreto', C);
    q(13.2, 13.55, 'liso', M);
    y = 13.55;
    for (let j = Y0 + 2.1; j < H - 1; j += PASO / 2) {
      q(y, j, 'concreto', C); q(j, j + 0.05, 'liso', J); y = j + 0.05;
    }
    q(y, H, 'concreto', C);
  }

  // ---------- main hotel volume ----------
  const H1 = 47.5, H2 = 46, R1 = 46.6, R2 = 45.1, H3 = 32, R3 = 31.1;
  caja(2.8, 33.5, 0, R1, 5, 41.8, 'concreto', C2);
  caja(4.3, 28.1, 0, R1, 2.0, 5, 'concreto', C2);
  caja(2.8, 33.5, 0, R2, 41.8, 47, 'concreto', C2);
  caja(4.3, 33.5, 0, R2, 47, 58.5, 'concreto', C2);
  caja(2.8, 33.5, 0, R2, 58.5, 77.5, 'concreto', C2);
  cuad([2.3, R1, 5], [2.3, R1, 3], [4.3, R1, 1.5], [4.3, R1, 5], 'concreto', T);
  cuad([28.1, R1, 1.5], [34, R1, 4.95], [34, R1, 5.05], [28.1, R1, 5.05], 'concreto', T);
  techo(4.3, 28.1, 2, 5, R1 + 0.02, 'concreto', T);
  techo(2.8, 33.5, 5.05, 41.5, R1 + 0.02, 'concreto', T);
  techo(4.3, 33.5, 41.8, 77.5, R2 + 0.02, 'concreto', T);
  caja(2.3, 34, 44.9, H1, 41.5, 41.8, 'concreto', C);

  // main facade: three bays of paired windows and blank oblique corners
  fachada('frente', 1.5, 4.3, 28.1, [[6.2, 12.2], [13.4, 19.4], [20.6, 26.6]], 5, H1, {corrida: true, vidrio: 0x7d8890});
  ochava(2.3, 3.0, 4.3, 1.5, H1);
  ochava(28.1, 1.5, 34, 4.95, H1);

  // left side (entrance side)
  fachada('izq', 2.3, 3.0, 41.8, [[6.2, 12.2], [13.4, 19.4], [20.6, 26.6], [27.8, 33.8], [35, 41]], 5, H1, {vidrio: 0xa9b8c4});
  fachada('izq', 2.3, 41.8, 47, [[43, 45.8]], 5, H2, {vidrio: VV});
  fachada('izq', 2.3, 58.5, 78, [[60, 63], [64.8, 67.8], [69.6, 72.6], [74.2, 77]], 5, H2, {vidrio: VV});

  // recessed glazed core with the open loggia tower
  pano('izq', 47, 58.5, 0, 45.1, 4.22, 'vidrio', 0x34474a);
  for (let i = 1; i <= 15; i++) caja(4.08, 4.3, i * 2.95 - 0.2, i * 2.95 + 0.1, 47, 58.5, 'metal', D);
  for (const z of [48.3, 49.7, 56.2, 57.3]) pano('izq', z - 0.04, z + 0.04, 0, 45.1, 4.06, 'metal', D);
  caja(4.05, 4.4, 44.6, H2, 47, 58.5, 'concreto', C);
  caja(2.3, 4.3, 0, 47.2, 51, 51.8, 'concreto', C);
  caja(2.3, 4.3, 0, 47.2, 54.2, 55, 'concreto', C);
  for (let k = 0; k <= 5; k++) {
    const y = Y0 - 1.6 + PASO * k;
    caja(2.4, 4.3, y, y + 1.6, 51.8, 54.2, 'concreto', C2);
  }
  caja(2.4, 4.3, 45.2, 47.2, 51.8, 54.2, 'concreto', C);
  caja(2.4, 4.3, 0, 0.7, 51.8, 54.2, 'liso', M);
  caja(2.4, 4.3, 6.5, 8.1, 51.8, 54.2, 'concreto', C2);

  // right side
  fachada('der', 34, 4.95, 41.8, [[6.6, 9.4], [11.6, 17.6], [18.8, 24.8], [26, 32], [33.2, 39.2]], 5, H1);
  fachada('der', 34, 41.8, 78, [[43.6, 49.6], [50.8, 56.8], [58, 64], [65.2, 71.2], [73.6, 76.4]], 5, H2);
  // upper rear face, above the back wing
  fachada('fondo', 78, 2.3, 34, [[5, 11], [12.2, 18.2], [19.4, 25.4], [26.6, 32.6]], 5, H2, {k0: 3});

  // ---------- entrance, canopy and signs ----------
  caja(2.2, 2.85, 0, 3.65, 28.2, 33.4, 'metal', D);
  ventana('izq', 28.5, 33.1, 0.05, 3.3, 2.2, {vidrio: VO, marco: 0x55585c, nx: 4, ny: 1});
  caja(1.1, 2.4, 3.65, 4.6, 27.6, 34, 'metal', 0x55585a);
  aviso('izq', 27.9, 33.7, 3.75, 4.5, 1.08, 'NH COLLECTION', {fondo: 0x55585a, tinta: 0xf0eeea});
  aviso('izq', 19.5, 35.6, 45.4, 47.1, 2.26, 'NH COLLECTION', {fondo: C, tinta: 0x3b3b3e});
  function emblema(x, y, z, r){
    const k = r * 0.414;
    cuad([x, y - k, z - r], [x, y - k, z + r], [x, y + k, z + r], [x, y + k, z - r], 'liso', R);
    cuad([x, y + k, z - r], [x, y + k, z + r], [x, y + r, z + k], [x, y + r, z - k], 'liso', R);
    cuad([x, y - r, z - k], [x, y - r, z + k], [x, y - k, z + r], [x, y - k, z - r], 'liso', R);
    const e = r * 0.05, w = x - 0.015;
    pano('izq', z - e, z + e, y - r * 0.8, y + r * 0.8, w, 'liso', C);
    for (const s of [-0.4, 0, 0.4]) pano('izq', z - r * 0.65, z + r * 0.65, y + s * r - e, y + s * r + e, w, 'liso', C);
  }
  emblema(2.25, 46.2, 37.6, 0.98);
  // red emblem by the entrance, on its own dark panel
  caja(2.22, 2.85, 0, 3.6, 24.0, 26.6, 'liso', 0x3a2b29);
  emblema(2.19, 1.8, 25.3, 1.05);

  // ---------- rear wing, following the curved outline ----------
  caja(11.5, 33.5, 0, R3, 77.5, 163, 'concreto', C2);
  caja(3.8, 11.5, 0, R3, 77.5, 91, 'concreto', C2);
  caja(1.1, 11.5, 0, R3, 126.3, 160.9, 'concreto', C2);
  caja(5.8, 11.5, 0, R3, 160.9, 163, 'concreto', C2);
  techo(11.5, 33.5, 78, 163, R3 + 0.02, 'concreto', T);
  techo(3.8, 11.5, 78, 91, R3 + 0.02, 'concreto', T);
  techo(1.1, 11.5, 126.3, 160.9, R3 + 0.02, 'concreto', T);

  fachada('izq', 3.3, 78, 91, [[79.2, 85.2], [87, 89.8]], 3, H3, {vidrio: VV});
  fachada('izq', 0.6, 126.3, 160.9, [[128, 134], [135.2, 141.2], [142.4, 148.4], [149.6, 155.6]], 3, H3);
  const bd = [];
  for (let i = 0; i < 11; i++) bd.push([80 + 7.2 * i, 86 + 7.2 * i]);
  fachada('der', 34, 78, 161.3, bd, 3, H3);
  fachada('fondo', 163.5, 5.8, 32.3, [[8.9, 14.9], [16.1, 22.1], [23.3, 29.3]], 3, H3);
  ochava(0.6, 160.9, 5.8, 163.5, H3);
  ochava(32.3, 163.5, 34, 161.3, H3);
  cuad([0.6, R3, 160.9], [5.8, R3, 163.5], [6.5, R3, 163.5], [6.5, R3, 160.9], 'concreto', T);
  cuad([34, R3, 161.3], [32.3, R3, 163.5], [32, R3, 163.5], [32, R3, 161.3], 'concreto', T);

  const curva = [[3.4, 91], [9.4, 98.5], [11.4, 105.4], [11.2, 111], [9.7, 116.4], [6.7, 121.3], [0.7, 126.3]];
  const capas = [
    [0, 0.7, 'liso', M], [0.7, 3.6, 'vidrio', VO], [3.6, 4.9, 'concreto', C], [4.9, 8, 'vidrio', VO],
    [8, 10, 'concreto', C], [10, 11.75, 'vidrio', V], [11.75, 13.2, 'concreto', C],
    [13.2, 13.55, 'liso', M], [13.55, Y0, 'concreto', C]
  ];
  for (let k = 0; k < 3; k++) {
    const y = Y0 + PASO * k;
    capas.push([y, y + 2, 'vidrio', V], [y + 2, y + 2.3, 'concreto', C], [y + 2.3, y + HC, 'vidrio', V]);
    capas.push([y + HC, k < 2 ? y + PASO : H3, 'concreto', C]);
  }
  for (let i = 0; i < curva.length - 1; i++) {
    const a = curva[i], b = curva[i + 1];
    for (const c of capas) {
      cuad([a[0], c[0], a[1]], [b[0], c[0], b[1]], [b[0], c[1], b[1]], [a[0], c[1], a[1]], c[2], c[3]);
    }
    cuad([a[0], R3, a[1]], [b[0], R3, b[1]], [12, R3, b[1]], [12, R3, a[1]], 'concreto', T);
  }
  for (const q of curva) caja(q[0] - 0.2, q[0] + 0.2, 0, H3, q[1] - 0.2, q[1] + 0.2, 'concreto', C);

  // ---------- rooftop ----------
  caja(11, 25, R1, 49.4, 15, 33, 'concreto', C2);
  techo(11, 25, 15, 33, 49.42, 'concreto', T);
  for (let i = 0; i < 4; i++) pano('izq', 17 + i * 4, 19.4 + i * 4, 47.3, 48.8, 10.97, 'metal', 0x6d7072);
  caja(12, 24, R2, 48.2, 49, 57, 'concreto', C2);
  for (let i = 0; i < 3; i++) caja(9 + i * 6, 12.5 + i * 6, R2, 46.9, 64, 68, 'metal', 0x9a9c9b);
  // mast on the loggia tower
  caja(3.0, 3.12, 47.2, 50.8, 52.4, 52.52, 'metal', D);
  caja(3.0, 3.12, 47.2, 50.8, 53.4, 53.52, 'metal', D);
  for (const y of [48.2, 49.3, 50.4]) caja(3.0, 3.12, y, y + 0.1, 52.4, 53.52, 'metal', D);
  // equipment frame near the rear edge
  caja(4.0, 4.12, R2, 47.8, 70, 70.12, 'metal', D);
  caja(4.0, 4.12, R2, 47.8, 73, 73.12, 'metal', D);
  caja(3.6, 4.8, 47.8, 48.1, 69.6, 73.5, 'metal', 0x777a7c);
  // antenna on the machine room
  caja(17.95, 18.05, 49.4, 52, 23.95, 24.05, 'metal', D);
  // equipment on the back wing
  for (let i = 0; i < 4; i++) caja(17, 22, R3, 33, 88 + i * 17, 94 + i * 17, 'metal', 0x9a9c9b);
}
