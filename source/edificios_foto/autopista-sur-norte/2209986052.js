export const medidas = { ancho: 35, fondo: 58.4, alto: 5.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xdccda4, CREMA2 = 0xcfbf95, PIEDRA = 0x85786a, TEJA = 0x9c6f60, TEJA2 = 0x865a4d;
  const HIERRO = 0x25282a, VID = 0x35424a, MARCO = 0x5a4334, MADERA = 0x553b2a, ZOC = 0x8f8069;

  // ---------- base slab and front garden ----------
  caja(0.05, 29.65, 0, 0.12, 0.05, 53.1, 'concreto', 0xa29c8d);
  techo(0.4, 13, 0.4, 4.9, 0.14, 'liso', 0x6f8a3c);
  techo(16, 29.3, 0.4, 4.9, 0.14, 'liso', 0x6f8a3c);

  // ---------- scalloped perimeter wall ----------
  const N = 7, P = 29.6 / N, X0 = 0.05, G = 0.35, H = 2.8, B = 1.1, M = 0.5;
  for (let k = 0; k < N; k++) {
    const a = X0 + k * P, b = a + P, s0 = a + M, s1 = b - M;
    // end pillars of each bay, with little tiled caps
    const yb = k === 0 ? 0 : B;
    caja(a, s0, yb, H, 0, G, 'concreto', CREMA);
    caja(s1, b, yb, H, 0, G, 'concreto', CREMA);
    caja(a, s0, H, H + 0.1, -0.08, G + 0.08, 'ladrillo', 0xa9614b);
    caja(s1, b, H, H + 0.1, -0.08, G + 0.08, 'ladrillo', 0xa9614b);
    if (k === 0) {
      // iron gate
      for (let i = 0; i <= 20; i++) {
        const x = s0 + 0.03 + (s1 - s0 - 0.1) * i / 20;
        caja(x, x + 0.04, 0.1, 2.6, 0.15, 0.19, 'metal', HIERRO);
      }
      for (const y of [0.25, 1.3, 2.45]) caja(s0, s1, y, y + 0.07, 0.14, 0.2, 'metal', HIERRO);
      continue;
    }
    // stone plinth and its coping
    caja(a, b, 0, B, -0.06, G + 0.04, 'ladrillo', PIEDRA);
    caja(a, b, B - 0.06, B + 0.02, -0.1, G + 0.06, 'concreto', 0x716557);
    // irregular stones
    for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) {
      const w = P / 5, x = a + i * w + 0.05 + (r % 2) * 0.12;
      const c = [0x9a8a74, 0x776d63, 0xa08b72, 0x6f6458][(i * 3 + r * 5 + k) % 4];
      pano('frente', x, x + w * 0.72, 0.08 + r * 0.32, 0.34 + r * 0.32, -0.07, 'concreto', c);
    }
    if (k === 3) {
      caja(s0, s1, B, H, 0, G, 'concreto', CREMA);
      continue;
    }
    // curved dip
    const S = 12, cx = (s0 + s1) / 2, R = (s1 - s0) / 2;
    const yc = x => {
      const t = Math.min(1, Math.abs(x - cx) / R);
      return H - 1.4 * Math.sqrt(Math.max(0, 1 - t * t));
    };
    for (let i = 0; i < S; i++) {
      const x0 = cx - R * Math.cos(Math.PI * i / S), x1 = cx - R * Math.cos(Math.PI * (i + 1) / S);
      const y0 = yc(x0), y1 = yc(x1);
      cuad([x0, B, 0], [x1, B, 0], [x1, y1, 0], [x0, y0, 0], 'concreto', CREMA);
      cuad([x0, B, G], [x1, B, G], [x1, y1, G], [x0, y0, G], 'concreto', CREMA2);
      cuad([x0, y0, 0], [x1, y1, 0], [x1, y1, G], [x0, y0, G], 'concreto', 0xb9aa84);
    }
    // iron fence inside the dip
    for (let i = 1; i < 16; i++) {
      const x = s0 + (s1 - s0) * i / 16;
      caja(x - 0.015, x + 0.015, yc(x) - 0.05, 2.72, 0.16, 0.19, 'metal', HIERRO);
    }
    caja(s0, s1, 2.52, 2.57, 0.15, 0.2, 'metal', HIERRO);
    caja(cx - R * 0.8, cx + R * 0.8, 1.98, 2.03, 0.15, 0.2, 'metal', HIERRO);
  }
  // side returns of the garden wall
  caja(0.05, 0.35, 0, 2.5, G, 5.1, 'concreto', CREMA2);
  caja(29.3, 29.6, 0, 2.5, G, 5.1, 'concreto', CREMA2);

  // ---------- signs ----------
  const sx = X0 + 3 * P - 0.1;
  caja(sx, sx + 4.5, 1.15, 2.75, -0.1, 0.02, 'liso', 0x62696e);
  aviso('frente', sx + 0.3, sx + 1.5, 1.72, 2.05, -0.12, 'Sede', {fondo: 0x62696e, tinta: 0xe8e8e4});
  aviso('frente', sx + 0.3, sx + 4.2, 1.22, 1.68, -0.12, 'Recreo-deportiva', {fondo: 0x62696e, tinta: 0xf4f4f0});
  aviso('frente', sx + 0.4, sx + 1.15, 2.08, 2.68, -0.12, '<', {fondo: 0x62696e, tinta: 0xf4f4f0});
  caja(sx + 1.9, sx + 4.6, 2.05, 3.05, -0.2, -0.08, 'liso', 0x183c33);
  aviso('frente', sx + 2.0, sx + 4.5, 2.76, 2.98, -0.22, 'Universidad', {fondo: 0x183c33, tinta: 0xe8ece8});
  aviso('frente', sx + 2.0, sx + 4.5, 2.34, 2.77, -0.22, 'Externado', {fondo: 0x183c33, tinta: 0xffffff});
  aviso('frente', sx + 2.0, sx + 4.5, 2.12, 2.34, -0.22, 'de Colombia', {fondo: 0x183c33, tinta: 0xe8ece8});

  // ---------- one-storey building around a courtyard ----------
  const T = 3.8;
  caja(0.65, 12.3, 0, T, 5, 6.6, 'concreto', CREMA);
  caja(17.4, 29.05, 0, T, 5, 6.6, 'concreto', CREMA);
  caja(0.65, 29.05, 0, T, 6.6, 14.4, 'concreto', CREMA);
  caja(0.65, 10, 0, T, 14.4, 43.1, 'concreto', CREMA);
  caja(19.7, 29.05, 0, T, 14.4, 43.1, 'concreto', CREMA);
  caja(0.65, 29.05, 0, T, 43.1, 52.5, 'concreto', CREMA);

  // entrance porch
  caja(12.3, 17.4, 3.2, T, 5, 6.6, 'concreto', CREMA2);
  caja(12.3, 17.4, 0, 0.2, 4.7, 6.6, 'concreto', 0x9a9182);
  for (const x of [13.7, 15.7]) caja(x, x + 0.3, 0.2, 3.2, 5.05, 5.35, 'concreto', CREMA);
  caja(14, 15.7, 0.2, 2.7, 6.5, 6.62, 'liso', MADERA);
  ventana('frente', 14.1, 14.8, 1.1, 2.6, 6.5, {vidrio: VID, marco: MADERA});
  ventana('frente', 14.9, 15.6, 1.1, 2.6, 6.5, {vidrio: VID, marco: MADERA});
  ventana('frente', 12.6, 13.8, 0.9, 2.7, 6.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 15.9, 17.1, 0.9, 2.7, 6.6, {vidrio: VID, marco: MARCO, nx: 2});

  // front windows, grouped in threes
  for (const x of [1.3, 7.0, 18.0, 23.7]) {
    for (let i = 0; i < 3; i++) {
      const a = x + i * 1.6;
      ventana('frente', a, a + 1.3, 1.0, 3.1, 5, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    }
    caja(x - 0.1, x + 4.6, 0.88, 0.98, 4.9, 5.02, 'concreto', 0xb7a886);
  }
  // dark plinth
  caja(0.62, 12.3, 0, 0.5, 4.95, 5.05, 'concreto', ZOC);
  caja(17.4, 29.08, 0, 0.5, 4.95, 5.05, 'concreto', ZOC);
  caja(0.6, 0.7, 0, 0.5, 5, 52.5, 'concreto', ZOC);
  caja(29, 29.1, 0, 0.5, 5, 52.5, 'concreto', ZOC);

  // side windows
  for (let i = 0; i < 13; i++) {
    const z = 6.3 + i * 3.55;
    ventana('izq', z, z + 1.8, 1.0, 3.0, 0.65, {vidrio: VID, marco: MARCO, nx: 2});
    if (z + 1.8 < 26.7 || z > 32.9) ventana('der', z, z + 1.8, 1.0, 3.0, 29.05, {vidrio: VID, marco: MARCO, nx: 2});
  }
  // back windows
  for (const x of [1.6, 4.9, 14.6, 18, 21.4, 24.8])
    ventana('fondo', x, x + 1.8, 1.0, 3.0, 52.5, {vidrio: VID, marco: MARCO, nx: 2});
  // courtyard windows
  for (let i = 0; i < 7; i++) {
    const z = 15.6 + i * 3.9;
    ventana('der', z, z + 2.4, 0.6, 3.0, 10, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('izq', z, z + 2.4, 0.6, 3.0, 19.7, {vidrio: VID, marco: MARCO, nx: 3});
  }
  for (const x of [10.9, 13.8, 16.7]) {
    ventana('fondo', x, x + 2.1, 0.6, 3.0, 14.4, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', x, x + 2.1, 0.6, 3.0, 43.1, {vidrio: VID, marco: MARCO, nx: 2});
  }
  techo(10.8, 18.9, 15.2, 42.3, 0.14, 'liso', 0x6f8a3c);

  // ---------- hipped clay-tile roof ring ----------
  const E = 3.6, C = 5.8, D = 5.275;
  const ring = (d, y) => [[0.05 + d, y, 4.4 + d], [29.65 - d, y, 4.4 + d], [29.65 - d, y, 53.1 - d], [0.05 + d, y, 53.1 - d]];
  const ext = ring(0, E), cum = ring(D, C), inn = ring(2 * D, E);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    cuad(ext[i], ext[j], cum[j], cum[i], 'ladrillo', TEJA);
    cuad(cum[i], cum[j], inn[j], inn[i], 'ladrillo', TEJA);
  }
  // tile courses on the outer slopes
  const yr = d => E + (C - E) * d / D + 0.03;
  for (let x = 0.6; x < 29.2; x += 0.6) {
    const d = Math.min(D, x - 0.05, 29.45 - x);
    if (d < 0.2) continue;
    cuad([x, yr(0), 4.4], [x + 0.2, yr(0), 4.4], [x + 0.2, yr(d), 4.4 + d], [x, yr(d), 4.4 + d], 'liso', TEJA2);
    cuad([x, yr(0), 53.1], [x + 0.2, yr(0), 53.1], [x + 0.2, yr(d), 53.1 - d], [x, yr(d), 53.1 - d], 'liso', TEJA2);
  }
  for (let z = 5; z < 52.6; z += 0.6) {
    const d = Math.min(D, z - 4.4, 52.9 - z);
    if (d < 0.2) continue;
    cuad([0.05, yr(0), z], [0.05, yr(0), z + 0.2], [0.05 + d, yr(d), z + 0.2], [0.05 + d, yr(d), z], 'liso', TEJA2);
    cuad([29.65, yr(0), z], [29.65, yr(0), z + 0.2], [29.65 - d, yr(d), z + 0.2], [29.65 - d, yr(d), z], 'liso', TEJA2);
  }
  // ridge caps
  const RX0 = 0.05 + D, RX1 = 29.65 - D, RZ0 = 4.4 + D, RZ1 = 53.1 - D;
  caja(RX0 - 0.12, RX1 + 0.12, C - 0.1, C + 0.1, RZ0 - 0.12, RZ0 + 0.12, 'ladrillo', TEJA2);
  caja(RX0 - 0.12, RX1 + 0.12, C - 0.1, C + 0.1, RZ1 - 0.12, RZ1 + 0.12, 'ladrillo', TEJA2);
  caja(RX0 - 0.12, RX0 + 0.12, C - 0.1, C + 0.1, RZ0, RZ1, 'ladrillo', TEJA2);
  caja(RX1 - 0.12, RX1 + 0.12, C - 0.1, C + 0.1, RZ0, RZ1, 'ladrillo', TEJA2);
  // hip caps
  for (let i = 0; i < 4; i++) {
    const e = ext[i], c = cum[i], s = (i === 0 || i === 2) ? -1 : 1, w = 0.1;
    const q = (p, m, k) => [p[0] + m * w + k[0], p[1] + 0.06, p[2] + m * s * w + k[1]];
    const inset = [i === 0 || i === 3 ? 0.12 : -0.12, i < 2 ? 0.12 : -0.12];
    cuad(q(e, -1, inset), q(e, 1, inset), q(c, 1, [0, 0]), q(c, -1, [0, 0]), 'liso', TEJA2);
  }
  // eave fascias / gutters
  caja(0.05, 29.65, E - 0.16, E + 0.02, 4.4, 4.5, 'liso', 0xe5dcc3);
  caja(0.05, 29.65, E - 0.16, E + 0.02, 53, 53.1, 'liso', 0xe5dcc3);
  caja(0.05, 0.15, E - 0.16, E + 0.02, 4.4, 53.1, 'liso', 0xe5dcc3);
  caja(29.55, 29.65, E - 0.16, E + 0.02, 4.4, 53.1, 'liso', 0xe5dcc3);
  // soffits
  caja(0.1, 29.6, E - 0.14, E - 0.08, 4.45, 5.05, 'liso', 0xcabd9c);
  caja(0.1, 29.6, E - 0.14, E - 0.08, 52.45, 53.05, 'liso', 0xcabd9c);
  caja(0.1, 0.7, E - 0.14, E - 0.08, 5, 52.5, 'liso', 0xcabd9c);
  caja(29, 29.6, E - 0.14, E - 0.08, 5, 52.5, 'liso', 0xcabd9c);

  // ---------- right annex ----------
  caja(29, 34.6, 0, 3.0, 27, 32.6, 'concreto', CREMA);
  inclinado(29.04, 34.9, 2.95, 26.7, 3.5, 29.8, 'ladrillo', TEJA);
  inclinado(29.04, 34.9, 3.5, 29.8, 2.95, 32.9, 'ladrillo', TEJA);
  cuad([34.6, 2.95, 27], [34.6, 2.95, 32.6], [34.6, 3.46, 29.85], [34.6, 3.46, 29.75], 'concreto', CREMA);
  ventana('frente', 30.4, 33.4, 1.0, 2.5, 27, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 28.6, 31, 1.0, 2.5, 34.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 30.4, 33.4, 1.0, 2.5, 32.6, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- rear annex ----------
  caja(8.8, 13.3, 0, 2.95, 52.4, 58, 'concreto', CREMA);
  inclinado(8.6, 13.5, 3.42, 52.5, 2.95, 58.3, 'ladrillo', TEJA);
  cuad([8.8, 2.9, 52.5], [8.8, 2.9, 58], [8.8, 2.97, 58], [8.8, 3.41, 52.5], 'concreto', CREMA);
  cuad([13.3, 2.9, 52.5], [13.3, 2.9, 58], [13.3, 2.97, 58], [13.3, 3.41, 52.5], 'concreto', CREMA);
  ventana('izq', 54.2, 56.4, 1.0, 2.5, 8.8, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 54.2, 56.4, 1.0, 2.5, 13.3, {vidrio: VID, marco: MARCO, nx: 2});
  caja(10.5, 11.6, 0.05, 2.3, 57.95, 58.06, 'liso', MADERA);
}
