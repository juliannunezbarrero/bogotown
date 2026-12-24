export const medidas = { ancho: 9.5, fondo: 29.9, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a6048, BRICK2 = 0x84503c, BAND = 0x8d7a6c, WALL = 0xb9b2a2, STAIN = 0x5a554c;
  const BEIGE = 0xb8a27c, WHITE = 0xe4e4de, FRAME = 0xd2d3cc, GLASS = 0x74807f, LAT = 0xb39a7c, DARK = 0x3a2e28;
  const yB = 2.7, yR = 5.95, yT = 7.1, zM = 20;

  // Oblique facade: s = metres along it, o = metres outwards
  const F = (s, y, o) => [s * 0.9816 + 0.1911 * o, y, 5.65 + s * 0.1911 - 0.9816 * o];
  const L = 9.6;
  const fq = (s0, s1, y0, y1, o, m, c) => cuad(F(s0, y0, o), F(s1, y0, o), F(s1, y1, o), F(s0, y1, o), m, c);
  const fbox = (s0, s1, y0, y1, o0, o1, m, c) => {
    fq(s0, s1, y0, y1, o1, m, c);
    cuad(F(s0, y1, o0), F(s1, y1, o0), F(s1, y1, o1), F(s0, y1, o1), m, c);
    cuad(F(s0, y0, o0), F(s1, y0, o0), F(s1, y0, o1), F(s0, y0, o1), m, c);
    cuad(F(s0, y0, o0), F(s0, y0, o1), F(s0, y1, o1), F(s0, y1, o0), m, c);
    cuad(F(s1, y0, o0), F(s1, y0, o1), F(s1, y1, o1), F(s1, y1, o0), m, c);
  };
  // Right party wall, following the slightly skewed boundary
  const wx = z => 9.42 - 0.0134 * (z - 7.5);
  const der = (z0, z1, a0, a1, b0, b1, off, m, c) => cuad(
    [wx(z0) + off, a0, z0], [wx(z1) + off, b0, z1], [wx(z1) + off, b1, z1], [wx(z0) + off, a1, z0], m, c);

  // ---------- Main two-storey volume ----------
  caja(0.05, 9.2, 0, yB, 7.9, zM, 'concreto', 0xa29b8b);
  caja(0.05, 9.2, yB, yR - 0.05, 7.6, zM, 'concreto', 0xa29b8b);
  fq(0, L, yB, yT, 0, 'ladrillo', BRICK);
  cuad([0, yB, 5.65], [9.42, yB, 7.48], [9.42, yB, 7.95], [0, yB, 7.95], 'concreto', 0x6f675c);
  der(7.48, zM, 0, yT, 0, yT, 0, 'concreto', WALL);
  cuad([0, 0, 5.65], [0, 0, zM], [0, yT, zM], [0, yT, 5.65], 'concreto', 0xa39c8e);
  cuad([0, 0, zM], [wx(zM), 0, zM], [wx(zM), yT - 0.2, zM], [0, yT - 0.2, zM], 'concreto', 0xada595);
  cuad([0, yR, 5.65], [9.42, yR, 7.48], [wx(zM), yR, zM], [0, yR, zM], 'concreto', 0x8a8478);

  // Parapet inner faces and copings
  fq(0.15, L - 0.15, yR, yT, -0.18, 'ladrillo', BRICK2);
  fbox(0, L, yT - 0.08, yT, -0.2, 0.05, 'concreto', 0x7b665a);
  der(7.65, zM, yR, yT, yR, yT, -0.18, 'concreto', 0x8c8577);
  cuad([9.42, yT, 7.48], [9.24, yT, 7.48], [wx(zM) - 0.18, yT, zM], [wx(zM), yT, zM], 'concreto', STAIN);
  caja(0, 0.18, yR, yT, 5.9, zM, 'concreto', 0x8c8577);
  caja(0.1, 9.2, yR, yT - 0.2, zM - 0.18, zM, 'concreto', 0x9a9384);

  // Floor bands
  fbox(0, L, 5.72, 5.94, 0, 0.09, 'concreto', BAND);
  fbox(0, L, yB, yB + 0.2, 0, 0.07, 'concreto', 0x75665b);

  // ---------- Upper-floor windows ----------
  const win = (s0, s1, y0, y1, divs) => {
    fq(s0, s1, y0, y1, 0.02, 'vidrio', GLASS);
    const g = 0.07;
    fbox(s0, s1, y0, y0 + g, 0, 0.06, 'metal', FRAME);
    fbox(s0, s1, y1 - g, y1, 0, 0.06, 'metal', FRAME);
    fbox(s0, s0 + g, y0, y1, 0, 0.06, 'metal', FRAME);
    fbox(s1 - g, s1, y0, y1, 0, 0.06, 'metal', FRAME);
    for (const d of divs) {
      const m = s0 + (s1 - s0) * d;
      fbox(m - 0.03, m + 0.03, y0, y1, 0, 0.055, 'metal', FRAME);
    }
    fbox(s0 - 0.1, s1 + 0.1, y0 - 0.12, y0, 0, 0.12, 'concreto', 0x8a6a58);
    fbox(s0 - 0.08, s1 + 0.08, y1, y1 + 0.1, 0, 0.05, 'ladrillo', BRICK2);
  };
  win(1.0, 2.75, 3.75, 5.12, [0.25, 0.75]);
  win(4.15, 6.4, 3.75, 5.12, [0.2, 0.8]);
  win(7.3, 8.65, 3.75, 5.12, [0.12, 0.88]);

  // ---------- Openwork parapet panels ----------
  const lattice = (s0, s1, n) => {
    const y0 = 6.13, y1 = 6.91, r = 3, w = (s1 - s0) / n, h = (y1 - y0) / r, t = 0.035;
    fq(s0, s1, y0, y1, 0.012, 'liso', DARK);
    for (let i = 0; i < n; i++) for (let j = 0; j < r; j++) {
      const a = s0 + i * w, b = a + w, c = y0 + j * h, d = c + h;
      cuad(F(a, c, 0.03), F(a + t * 2, c, 0.03), F(b, d, 0.03), F(b - t * 2, d, 0.03), 'liso', LAT);
      cuad(F(b - t * 2, c, 0.032), F(b, c, 0.032), F(a + t * 2, d, 0.032), F(a, d, 0.032), 'liso', LAT);
    }
    for (let j = 0; j <= r; j++) fq(s0, s1, y0 + j * h - 0.02, y0 + j * h + 0.02, 0.035, 'liso', LAT);
    fbox(s0 - 0.06, s0, y0, y1, 0, 0.05, 'ladrillo', BRICK2);
    fbox(s1, s1 + 0.06, y0, y1, 0, 0.05, 'ladrillo', BRICK2);
  };
  lattice(0.6, 2.1, 6);
  lattice(2.95, 4.9, 8);
  lattice(6.75, 9.0, 9);

  // White banner hung over the parapet
  fbox(3.75, 5.2, 5.6, 6.85, 0, 0.12, 'liso', 0xdedfdd);
  for (let k = 0; k < 5; k++)
    fq(3.9, 5.05 - (k % 2) * 0.2, 6.52 - k * 0.18, 6.57 - k * 0.18, 0.13, 'liso', 0xa5a9ad);

  // Drainpipe at the right corner
  fbox(9.42, 9.5, 2.7, 6.9, 0, 0.09, 'metal', 0x493b34);

  // ---------- Ground floor, recessed below the upper floor ----------
  pano('frente', 0.05, 9.2, 0, yB, 7.88, 'liso', 0x5d6b5c);
  pano('frente', 0.05, 9.2, 0, 0.5, 7.87, 'liso', 0x4a4c45);
  ventana('frente', 0.5, 2.5, 0.8, 2.35, 7.87, {vidrio: 0x2d3536, marco: WHITE, nx: 3, ny: 1});
  ventana('frente', 4.5, 6.4, 0.8, 2.35, 7.87, {vidrio: 0x2d3536, marco: WHITE, nx: 3, ny: 1});
  ventana('frente', 6.9, 8.7, 1.2, 2.35, 7.87, {vidrio: 0x3c4743, marco: WHITE, nx: 3, ny: 2});
  caja(2.95, 4.05, 0, 2.3, 7.8, 7.9, 'metal', WHITE);
  ventana('frente', 3.1, 3.9, 1.2, 2.15, 7.8, {vidrio: 0x39413f, marco: WHITE, nx: 4, ny: 1});
  for (let i = 0; i < 4; i++) caja(3.12 + i * 0.22, 3.17 + i * 0.22, 0.15, 1.1, 7.77, 7.81, 'metal', 0xb4b7b1);
  fbox(0, 0.3, 0, yB, -0.3, 0, 'concreto', 0xb5afa4);
  fbox(4.5, 4.75, 0, yB, -0.3, -0.02, 'concreto', 0x8f8778);
  fbox(9.3, L, 0, yB, -0.3, 0, 'concreto', BEIGE);

  // ---------- Corrugated canopy over the front strip ----------
  const n = 12;
  for (let i = 0; i < n; i++) {
    const a = 2.4 * i / n, b = 2.4 * (i + 1) / n;
    cuad([a, 2.65, 0.25], [b, 2.65, 0.25], F(b / 0.9816, 3.0, 0), F(a / 0.9816, 3.0, 0), 'metal', i % 2 ? 0xe6e7e3 : 0xc6cac8);
  }
  caja(0, 2.4, 2.5, 2.66, 0.22, 0.3, 'metal', WHITE);
  // Lattice girder on the open side
  cuad([2.4, 2.6, 0.25], [2.4, 2.66, 0.25], [2.4, 3.0, 6.12], [2.4, 2.94, 6.12], 'metal', WHITE);
  cuad([2.4, 2.32, 0.25], [2.4, 2.38, 0.25], [2.4, 2.72, 6.12], [2.4, 2.66, 6.12], 'metal', WHITE);
  for (let i = 0; i < 12; i++) {
    const z0 = 0.25 + i * 0.489, z1 = z0 + 0.489;
    const e = z => 2.33 + (z - 0.25) * 0.0579;
    const lo = i % 2 ? 0.28 : 0, hi = i % 2 ? 0 : 0.28;
    cuad([2.4, e(z0) + lo, z0], [2.4, e(z0) + lo + 0.05, z0], [2.4, e(z1) + hi + 0.05, z1], [2.4, e(z1) + hi, z1], 'metal', 0xcfd2ce);
  }
  caja(2.32, 2.4, 0, 2.62, 0.25, 0.33, 'metal', WHITE);
  caja(2.32, 2.4, 0, 2.78, 3.1, 3.18, 'metal', WHITE);
  caja(0, 0.22, 0, 2.6, 0.22, 0.44, 'concreto', 0xc9c4ba);
  pano('frente', 0.02, 0.2, 2.1, 2.45, 0.21, 'liso', 0xc6493b);
  // White barred gate
  caja(0.22, 2.35, 0.08, 0.16, 0.27, 0.32, 'metal', WHITE);
  caja(0.22, 2.35, 1.0, 1.07, 0.27, 0.32, 'metal', WHITE);
  caja(0.22, 2.35, 1.9, 1.97, 0.27, 0.32, 'metal', WHITE);
  for (let i = 0; i < 14; i++) caja(0.3 + i * 0.15, 0.34 + i * 0.15, 0, 2.1, 0.27, 0.31, 'metal', WHITE);

  // Awning continuing along the facade
  for (let i = 0; i < 26; i++) {
    const a = 2.45 + i * 0.25, b = a + 0.25;
    cuad(F(a, 2.72, 1.0), F(b, 2.72, 1.0), F(b, 2.98, 0), F(a, 2.98, 0), 'metal', i % 2 ? 0xe6e7e3 : 0xc6cac8);
  }
  fbox(2.45, 8.95, 2.64, 2.73, 0.95, 1.0, 'metal', WHITE);
  for (let i = 0; i < 4; i++) fbox(2.5 + i * 2.12, 2.56 + i * 2.12, 2.66, 2.72, 0, 0.98, 'metal', WHITE);

  // ---------- Weathering on the exposed party wall ----------
  const drip = [0.7, 1.0, 0.6, 0.85, 1.2, 0.7, 0.95, 0.55, 1.1, 0.8, 1.25, 0.9, 1.05];
  const step = (zM - 7.5) / 12;
  for (let i = 0; i < 12; i++) {
    const z0 = 7.5 + i * step, z1 = z0 + step;
    der(z0, z1, yT - drip[i], yT, yT - drip[i + 1], yT, 0.012, 'concreto', 0x837c6e);
    der(z0, z1, yT - drip[i] * 0.45, yT, yT - drip[i + 1] * 0.45, yT, 0.022, 'concreto', STAIN);
    const h0 = 3.0 - i * 0.05 + (i % 2) * 0.1, h1 = 3.0 - (i + 1) * 0.05 + ((i + 1) % 2) * 0.1;
    der(z0, z1, 0, h0, 0, h1, 0.012, 'concreto', BEIGE);
    der(z0, z1, h0 - 0.08, h0 + 0.05, h1 - 0.08, h1 + 0.05, 0.024, 'concreto', 0x655746);
  }

  // ---------- Roof terrace: stair hut, water tanks, antenna ----------
  caja(4.2, 7.4, yR, 7.45, 11.5, 14.5, 'ladrillo', 0x8f6652);
  caja(4.0, 7.6, 7.45, 7.6, 11.3, 14.7, 'concreto', 0x777064);
  ventana('frente', 4.7, 5.7, 6.4, 7.2, 11.5, {vidrio: 0x47504f, marco: 0xb9b9b0, nx: 2});
  pano('fondo', 5.4, 6.3, yR, 7.35, 14.52, 'metal', 0x70746f);
  caja(7.2, 8.8, yR, 7.3, 15.6, 17.2, 'concreto', 0x8b8476);
  const tank = (cx, cz, y0, h, r) => {
    const N = 12;
    for (let i = 0; i < N; i++) {
      const a = i * Math.PI * 2 / N, b = (i + 1) * Math.PI * 2 / N;
      const p = (q, y, k) => [cx + Math.cos(q) * r * k, y, cz + Math.sin(q) * r * k];
      cuad(p(a, y0, 0.92), p(b, y0, 0.92), p(b, y0 + h, 1), p(a, y0 + h, 1), 'liso', 0xcfcdc3);
      cuad(p(a, y0 + h - 0.1, 1.05), p(b, y0 + h - 0.1, 1.05), p(b, y0 + h, 1.05), p(a, y0 + h, 1.05), 'liso', 0xb7b5aa);
      cuad(p(a, y0 + h, 1.05), p(b, y0 + h, 1.05), p(b, y0 + h + 0.1, 0.15), p(a, y0 + h + 0.1, 0.15), 'liso', 0xdad8ce);
    }
  };
  tank(5.2, 12.4, 7.6, 1.0, 0.58);
  tank(8.0, 16.4, 7.3, 1.0, 0.55);
  caja(6.6, 6.65, yR, 9.7, 8.9, 8.95, 'metal', 0x8b8d8c);
  caja(6.1, 7.2, 9.4, 9.44, 8.9, 8.94, 'metal', 0x9b9d9c);
  for (let i = 0; i < 5; i++) caja(6.15 + i * 0.24, 6.18 + i * 0.24, 9.4, 9.43, 8.65, 9.2, 'metal', 0x9b9d9c);
  caja(5.9, 5.94, yR, 8.7, 8.7, 8.74, 'metal', 0x77797a);
  // Flowerpots on the front coping
  for (let i = 0; i < 3; i++) fbox(5.6 + i * 0.95, 5.85 + i * 0.95, yT, yT + 0.22, -0.18, 0.03, 'liso', 0x8c4936);

  // ---------- Rear: windows and low service wing ----------
  ventana('fondo', 1.2, 2.8, 3.9, 5.2, zM, {vidrio: GLASS, marco: FRAME, nx: 3});
  ventana('fondo', 4.0, 5.4, 3.9, 5.2, zM, {vidrio: GLASS, marco: FRAME, nx: 2});
  ventana('fondo', 6.7, 8.2, 3.9, 5.2, zM, {vidrio: GLASS, marco: FRAME, nx: 3});
  caja(0.05, 9.2, 0, 2.9, zM - 0.05, 27.4, 'concreto', 0xa8a08f);
  caja(0.05, 2.8, 0, 2.9, 27.3, 28.8, 'concreto', 0xa8a08f);
  caja(5.45, 9.15, 0, 2.9, 27.3, 29.4, 'concreto', 0xa8a08f);
  inclinado(0.05, 9.2, 3.25, zM, 2.93, 27.4, 'metal', 0x8d8c85);
  cuad([9.2, 2.85, zM], [9.2, 2.85, 27.4], [9.2, 2.93, 27.4], [9.2, 3.25, zM], 'concreto', 0x918a7b);
  cuad([0.05, 2.85, zM], [0.05, 2.85, 27.4], [0.05, 2.93, 27.4], [0.05, 3.25, zM], 'concreto', 0x918a7b);
  ventana('fondo', 6.2, 7.5, 1.1, 2.2, 29.4, {vidrio: GLASS, marco: FRAME, nx: 2});
  ventana('fondo', 0.8, 1.9, 1.1, 2.2, 28.8, {vidrio: GLASS, marco: FRAME, nx: 2});
  caja(3.6, 4.5, 0, 2.1, 27.38, 27.45, 'metal', 0x70746f);
}
