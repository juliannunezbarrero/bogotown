export const medidas = { ancho: 20, fondo: 18.7, alto: 9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e8, MURO = 0xdedee4, CONC = 0xbdbdb9, MADERA = 0x6e3222, MADOSC = 0x4a2018;
  const TEJA = 0xa0604a, TEJA2 = 0x7f4636, VERDE = 0x86a63a, VID = 0x3a4446, NEGRO = 0x26282a;
  const R = 19.85, L = 0.2, B = 16.0;
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const tri = (a, b, c, m, col) => cuad(mix(a, b, 0.5), b, c, a, m, col);

  // ---------- main two-storey volume ----------
  caja(5, R, 0, 6.0, 0, B, 'liso', BLANCO);
  pano('izq', 0, B, 0, 6.0, 4.98, 'concreto', CONC);
  // gables
  for (const x of [5, R]) {
    const c = x === 5 ? CONC : BLANCO, m = x === 5 ? 'concreto' : 'liso';
    cuad([x, 6, 0], [x, 6.28, 0], [x, 7.4, 8], [x, 6, 8], m, c);
    cuad([x, 6, 8], [x, 7.4, 8], [x, 6.1, B], [x, 6, B], m, c);
  }
  // deep white eave
  caja(4.75, 20, 5.72, 6.2, -0.6, 0.02, 'liso', 0xe9e9e6);
  caja(4.75, 20, 6.14, 6.22, -0.66, -0.58, 'liso', 0xc9c9c6);
  // tiled roof
  inclinado(4.75, 20, 6.2, -0.6, 7.4, 8, 'liso', TEJA);
  inclinado(4.75, 20, 6.1, 16.1, 7.4, 8, 'liso', TEJA);
  for (let x = 4.85; x < 19.9; x += 0.32) {
    inclinado(x, x + 0.1, 6.22, -0.6, 7.42, 8, 'liso', TEJA2);
    inclinado(x, x + 0.1, 6.12, 16.1, 7.42, 8, 'liso', TEJA2);
  }
  caja(4.75, 20, 7.34, 7.48, 7.88, 8.12, 'liso', TEJA2);

  // pointed skylights
  const yT = z => z < 8 ? 6.2 + 1.2 * (z + 0.6) / 8.6 : 7.4 - 1.3 * (z - 8) / 8.1;
  const lucernario = (xr, xl, z0, zp, z1, yp) => {
    const A = [xr, yT(z0), z0], Bb = [xr, yT(z1), z1], P = [xr, yp, zp], Q = [xl, yT(zp), zp];
    tri(A, Bb, P, 'liso', BLANCO);
    tri(A, Q, P, 'vidrio', VID);
    tri(Q, Bb, P, 'liso', 0xd4d4d2);
    const f = p => [p[0], p[1], p[2] - 0.05];
    cuad(f(P), f(Q), f(mix(Q, A, 0.28)), f(mix(P, A, 0.28)), 'liso', 0xeeeeec);
    cuad(f(P), f(A), f(mix(A, Q, 0.06)), f(mix(P, Q, 0.06)), 'liso', 0xeeeeec);
  };
  lucernario(16.5, 12.6, 4.6, 7, 8, 8.6);
  lucernario(R, 15.2, 9, 12, 14.2, 8.9);

  // ---------- upper timber window band ----------
  const y0 = 4.12, y1 = 5.72;
  caja(5.1, R, y0, y1, -0.08, 0, 'liso', MADERA);
  caja(5.0, R, 3.98, y0, -0.2, 0, 'liso', 0xd2d0c8);
  caja(5.1, R, y0, y0 + 0.08, -0.16, -0.08, 'liso', MADOSC);
  pano('izq', 0.1, 0.9, y0 + 0.1, y1 - 0.1, 4.95, 'vidrio', VID);
  caja(4.92, 5.02, y0, y1, 0.9, 1.0, 'liso', MADERA);
  for (const x of [5.1, 10.14, 14.98, 19.74]) caja(x, x + 0.11, y0, y1, -0.17, -0.08, 'liso', MADERA);
  const vent = [[5.6, 8.7], [11.88, 14.9], [16.68, 19.72]];
  for (const [a, b] of vent) {
    ventana('frente', a, b, y0 + 0.1, y1 - 0.04, -0.08, {vidrio: VID, marco: MADERA, grosor: 0.09, saliente: 0.08});
    pano('frente', a + 0.1, b - 0.1, 5.38, 5.58, -0.13, 'liso', 0x7f9a35);
    for (let x = a + 0.14; x < b - 0.15; x += 0.16) pano('frente', x, x + 0.05, 5.36, 5.58, -0.135, 'liso', 0x5f7a26);
  }
  // paper banners on the panes
  pano('frente', 5.75, 8.58, 4.24, 4.78, -0.13, 'liso', 0xdfe3ea);
  for (let i = 0; i < 4; i++) pano('frente', 5.8 + i * 0.7, 6.46 + i * 0.7, 4.84, 5.1, -0.13, 'liso', 0xd3d8df);
  const colores = [0xc93a3a, 0xe0b52e, 0x4d8fc4, 0xc7488d, 0x6fae45, 0x7d56a8];
  rejilla(12.15, 14.65, 4.3, 5.2, 5, 2, (a, b, c, d, i, j) => {
    pano('frente', a, b, c + 0.05, d, -0.13, 'liso', colores[(i * 2 + j * 3) % 6]);
    pano('frente', a + 0.08, b - 0.08, c + 0.1, d - 0.12, -0.137, 'liso', colores[(i * 2 + j * 3 + 1) % 6]);
  }, {margenX: 0.05, margenY: 0.05});
  rejilla(16.85, 19.55, 4.28, 5.24, 4, 2, (a, b, c, d, i, j) => {
    pano('frente', a, b, c, d, -0.13, 'liso', 0xe9e2cf);
    pano('frente', a + 0.2, b - 0.2, c + 0.12, d - 0.1, -0.137, 'liso', (i + j) % 2 ? 0xd98a3a : 0xc9574a);
  }, {margenX: 0.03, margenY: 0.06});
  // white diagonal lattices
  const celosia = (a, b) => {
    caja(a, b, y0 + 0.08, y1, -0.13, -0.08, 'liso', MADERA);
    const u0 = a + 0.17, u1 = b - 0.17, v0 = y0 + 0.22, v1 = y1 - 0.16;
    pano('frente', u0, u1, v0, v1, -0.135, 'vidrio', 0x35302e);
    const w = u1 - u0, h = v1 - v0, t = 0.02;
    for (let k = 0.12; k < w + h - 0.05; k += 0.17) {
      const s0 = Math.max(0, k - h), s1 = Math.min(w, k);
      if (s1 - s0 < 0.04) continue;
      cuad([u0 + s0, v0 + k - s0 - t, -0.145], [u0 + s1, v0 + k - s1 - t, -0.145],
           [u0 + s1, v0 + k - s1 + t, -0.145], [u0 + s0, v0 + k - s0 + t, -0.145], 'liso', 0xe4dfd6);
      cuad([u1 - s0, v0 + k - s0 - t, -0.15], [u1 - s1, v0 + k - s1 - t, -0.15],
           [u1 - s1, v0 + k - s1 + t, -0.15], [u1 - s0, v0 + k - s0 + t, -0.15], 'liso', 0xe4dfd6);
    }
  };
  celosia(8.75, 10.1);
  celosia(10.4, 11.75);
  celosia(15.2, 16.55);

  // ---------- ground floor behind the street wall ----------
  for (let i = 0; i < 4; i++) {
    const a = 12.3 + i * 1.86;
    ventana('frente', a, a + 1.76, 0.9, 2.95, 0, {vidrio: VID, marco: 0xdcdcdc});
    pano('frente', a + 0.1, a + 1.66, 2.5, 2.86, -0.05, 'liso', VERDE);
  }
  ventana('frente', 6, 8.4, 1, 2.8, 0, {vidrio: VID, marco: MADERA, nx: 3});
  caja(13.4, R, 3.06, 3.16, -0.95, 0, 'liso', 0xc4c6c4);

  // ---------- low left wing with entrance ----------
  caja(L, 5.05, 0, 3.0, 4.1, B, 'liso', BLANCO);
  caja(L, 3.62, 0, 3.0, 2.95, 4.1, 'liso', BLANCO);
  caja(L, 7.1, 0, 3.0, B, 18.55, 'liso', BLANCO);
  caja(3.6, 5, 2.85, 3.0, 2.85, 4.1, 'liso', 0xcfcac0);
  caja(0.1, 5, 2.75, 3.02, 2.72, 2.96, 'liso', 0xdad8d2);
  inclinado(0.1, 5, 3.02, 2.7, 4.4, 10.7, 'liso', TEJA);
  inclinado(0.1, 5, 3.0, 18.65, 4.4, 10.7, 'liso', TEJA);
  const yb = 3.0 + 1.4 * 2.65 / 7.95;
  inclinado(5, 7.15, 3.0, 18.65, yb, 16, 'liso', TEJA);
  for (let x = 0.15; x < 4.9; x += 0.32) {
    inclinado(x, x + 0.1, 3.04, 2.7, 4.42, 10.7, 'liso', TEJA2);
    inclinado(x, x + 0.1, 3.02, 18.65, 4.42, 10.7, 'liso', TEJA2);
  }
  caja(0.1, 5, 4.34, 4.47, 10.6, 10.8, 'liso', TEJA2);
  tri([L, 3, 2.95], [L, 3, 18.55], [L, 4.38, 10.7], 'liso', BLANCO);
  tri([7.1, 3, 16], [7.1, 3, 18.55], [7.1, yb, 16], 'liso', BLANCO);
  ventana('frente', 0.7, 3.1, 0.9, 2.5, 2.95, {vidrio: VID, marco: MADERA, nx: 3});
  // glazed timber entrance
  caja(3.66, 5, 0, 2.85, 4.02, 4.1, 'liso', MADERA);
  ventana('frente', 3.75, 4.35, 0.08, 2.2, 4.02, {vidrio: 0x5a4c38, marco: MADOSC});
  ventana('frente', 4.37, 4.96, 0.08, 2.2, 4.02, {vidrio: 0x5a4c38, marco: MADOSC});
  ventana('frente', 3.75, 4.96, 2.26, 2.76, 4.02, {vidrio: 0x8a7650, marco: MADOSC, nx: 2});
  caja(3.6, 5, 0, 0.08, 3.3, 4.1, 'concreto', 0x9c7a68);
  pano('frente', 3.7, 4.4, 2.78, 2.99, 2.71, 'liso', 0xd9b84a);

  // left side street facade
  for (const z of [4.4, 7.6, 10.8, 14.0]) {
    ventana('izq', z, z + 1.9, 0.95, 2.45, L, {vidrio: VID, marco: MADERA, nx: 2});
    caja(0.1, L, 0.85, 0.95, z - 0.08, z + 1.98, 'liso', 0xcfcdc6);
  }
  ventana('izq', 3.0, 4.6, 4.5, 5.5, 4.98, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('izq', 12.8, 14.8, 4.6, 5.5, 4.98, {vidrio: VID, marco: MADERA, nx: 2});

  // right side: nearly blank white wall
  ventana('der', 12.4, 14.0, 4.5, 5.5, R, {vidrio: VID, marco: MADERA, nx: 3});
  for (let z = 1.5; z < 16; z += 1.5) pano('der', z, z + 0.02, 0, 6, R + 0.006, 'liso', 0xc6c6c8);

  // back
  for (let i = 0; i < 4; i++) {
    const a = 7.9 + i * 3;
    ventana('fondo', a, a + 2, 4.2, 5.5, B, {vidrio: VID, marco: MADERA, nx: 2});
    ventana('fondo', a, a + 2, 0.9, 2.5, B, {vidrio: VID, marco: MADERA, nx: 2});
  }
  ventana('fondo', 1.2, 3, 0.95, 2.4, 18.55, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('fondo', 4.4, 6.2, 0.95, 2.4, 18.55, {vidrio: VID, marco: MADERA, nx: 2});

  // ---------- white street wall with gate, logo and stars ----------
  const zm = -1.3, hm = 2.45;
  caja(5, 20, 0, hm, zm, -1.15, 'liso', MURO);
  caja(5, 5.12, 0, hm, -1.15, 0, 'liso', MURO);
  caja(19.86, 20, 0, hm, -1.15, 0, 'liso', MURO);
  caja(5, 20, hm - 0.06, hm + 0.02, zm - 0.03, -1.12, 'liso', 0xeeeef1);
  caja(5, 20, 0, 0.1, zm - 0.02, zm, 'concreto', 0xb0aeac);
  for (let x = 5.6; x < 19.9; x += 0.72) {
    if (x > 8.5 && x < 10.2) continue;
    pano('frente', x, x + 0.018, 0.1, hm - 0.06, zm - 0.006, 'liso', 0xbfbfc8);
  }
  // pedestrian gate
  pano('frente', 8.6, 10.1, 0.06, 2.4, zm - 0.012, 'liso', 0xe4e4ea);
  for (const x of [8.58, 10.09]) pano('frente', x, x + 0.03, 0.05, hm, zm - 0.018, 'liso', 0x77777f);
  pano('frente', 8.58, 10.12, 0.03, 0.07, zm - 0.018, 'liso', 0x55555c);
  caja(8.7, 8.77, 1.12, 1.19, zm - 0.06, zm, 'metal', 0x555558);
  // second gate at the right end
  for (const x of [18.05, 19.6]) pano('frente', x, x + 0.025, 0.05, hm - 0.06, zm - 0.012, 'liso', 0x9a9aa2);

  // spikes
  for (let x = 5.05; x < 19.95; x += 0.16) caja(x, x + 0.04, hm, 2.86, -1.24, -1.2, 'metal', 0xf0f0f2);
  caja(5, 20, 2.58, 2.62, -1.24, -1.2, 'metal', 0xe6e6ea);
  // electric fence
  for (const x of [5.05, 8.75, 12.45, 16.15, 19.9]) caja(x, x + 0.05, hm, 3.75, -1.19, -1.14, 'metal', NEGRO);
  for (let k = 0; k < 4; k++) caja(5.05, 19.95, 3.0 + k * 0.22, 3.012 + k * 0.22, -1.17, -1.158, 'metal', 0x55585a);

  const estrella = (cx, cy, r, giro, z, col) => {
    const p = (rad, k) => [cx + rad * Math.sin(giro + k * Math.PI / 5), cy + rad * Math.cos(giro + k * Math.PI / 5), z];
    for (let i = 0; i < 5; i++) {
      const k = i * 2;
      cuad([cx, cy, z], p(r * 0.56, k - 1), p(r, k), p(r * 0.56, k + 1), 'liso', col);
    }
  };
  // logo panel
  caja(5.3, 7.65, 1.15, 2.2, zm - 0.05, zm, 'liso', 0xf3f3f8);
  aviso('frente', 5.4, 7.55, 1.5, 2.02, zm - 0.056, 'BaBidiBu', {fondo: 0xf3f3f8, tinta: 0xc65aa6});
  aviso('frente', 6.3, 7.55, 1.22, 1.44, zm - 0.056, 'Descubre tu mundo', {fondo: 0xf3f3f8, tinta: 0x7fae3c});
  estrella(5.65, 2.08, 0.07, 0.2, zm - 0.062, 0xf0c63c);
  estrella(7.1, 2.09, 0.08, -0.2, zm - 0.062, 0xf0c63c);
  estrella(6.1, 1.34, 0.08, 0.3, zm - 0.062, 0xf0c63c);
  // house number and gate plaques
  aviso('frente', 7.8, 8.45, 1.9, 2.28, zm - 0.03, '9-23', {fondo: 0xeef2ea, tinta: 0x55a83a});
  aviso('frente', 7.8, 8.4, 1.45, 1.85, zm - 0.03, 'PUERTA 1', {fondo: 0xdcd9ee, tinta: 0x6a4fa8});
  aviso('frente', 18.5, 19.15, 1.55, 1.98, zm - 0.03, 'PUERTA 2', {fondo: 0xdcdff0, tinta: 0x5a55a8});
  // green stars
  const estrellas = [[11.5, 1.72, 0.48, 0.15], [10.95, 0.92, 0.32, -0.1], [14.4, 1.72, 0.52, 0.25],
    [15.65, 1.4, 0.3, 0.1], [14.85, 0.72, 0.3, -0.15], [16.95, 1.15, 0.56, 0.12], [18.75, 0.72, 0.31, 0.05]];
  for (const [x, y, r, g] of estrellas) {
    estrella(x + 0.02, y - 0.025, r, g, zm - 0.02, 0x66822a);
    estrella(x, y, r, g, zm - 0.045, 0x8fb03e);
  }
}
