export const medidas = { ancho: 82.2, fondo: 135.4, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa4603f, LAD2 = 0x8c5039, OSC = 0x2a2725, VID = 0x2b2f34, VID2 = 0x59616a;
  const CREMA = 0xb8aa8c, MARCO = 0x35302c, TECHO = 0x85817a, REM = 0x774433;
  const H = 10.6, HR = 10.2;
  // horizontal brick bands [y0, y1] and window strips between them
  const bandas = [[2.4, 4.2], [5.6, 7.45], [8.9, H]];
  const tiras = [[4.25, 5.55], [7.5, 8.85]];

  // ---------- front building: cores ----------
  caja(17.7, 71.8, 2.4, HR, 2.5, 15.5, 'liso', OSC);
  caja(71.8, 73.6, 2.4, HR, 3.9, 15.5, 'liso', OSC);
  caja(17.6, 73, 0, 2.4, 3.6, 15.5, 'ladrillo', LAD);

  // ---------- main facade: projecting bands ----------
  for (const [y0, y1] of bandas) {
    caja(17.6, 71.8, y0, y1, 2.0, 2.5, 'ladrillo', LAD);
  }
  caja(17.6, 18.15, 2.4, H, 2.0, 3.7, 'ladrillo', LAD);
  caja(71.5, 71.8, 2.4, H, 2.0, 3.5, 'ladrillo', LAD);
  for (const [y0, y1] of tiras) {
    caja(18.15, 71.5, y1, y1 + 0.1, 1.94, 2.5, 'concreto', CREMA);
    caja(18.15, 71.5, y0 - 0.08, y0, 1.95, 2.5, 'concreto', CREMA);
  }
  caja(17.6, 71.8, 2.4, 2.48, 1.96, 2.1, 'concreto', CREMA);
  caja(17.6, 71.8, H, H + 0.07, 1.95, 2.5, 'liso', REM);

  // window modules
  const N = 14, m = (71.5 - 18.15) / N;
  for (let f = 0; f < 2; f++) {
    const [y0, y1] = tiras[f];
    for (let i = 0; i < N; i++) {
      const a = 18.15 + i * m + 0.12, b = 18.15 + (i + 1) * m - 0.2;
      ventana('frente', a, b, y0, y1, 2.5, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 3, ny: 1});
      // operable pane with a transom
      const k = (i * 2 + f) % 3, w = (b - a) / 3;
      pano('frente', a + k * w + 0.08, a + (k + 1) * w - 0.08, y1 - 0.42, y1 - 0.36, 2.43, 'metal', 0x6a665f);
      if ((i + f * 2) % 4 === 1) {
        pano('frente', a + k * w + 0.08, a + (k + 1) * w - 0.08, y0 + 0.08, y1 - 0.42, 2.44, 'vidrio', VID2);
      }
      // pilaster between modules
      if (i > 0) caja(18.15 + i * m - 0.12, 18.15 + i * m + 0.04, y0, y1, 2.3, 2.5, 'metal', 0x3a3531);
    }
  }

  // ---------- main facade: recessed ground floor ----------
  for (let i = 0; i < N; i++) {
    const a = 18.15 + i * m + 0.1, b = 18.15 + (i + 1) * m - 0.15;
    if (i === 12) {
      // glazed entrance
      ventana('frente', a, b, 0.05, 2.35, 3.6, {vidrio: 0x23272b, marco: 0x1f1d1c, nx: 4, ny: 1});
      pano('frente', a + 0.1, b - 0.1, 1.98, 2.05, 3.52, 'metal', 0x4a4744);
    } else {
      ventana('frente', a, b, 0.5, 2.3, 3.6, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
      const w = (b - a) / 3, k = i % 3;
      pano('frente', a + k * w + 0.08, a + (k + 1) * w - 0.08, 1.75, 1.81, 3.53, 'metal', 0x6a665f);
    }
  }
  cuad([17.6, 2.39, 2.0], [71.8, 2.39, 2.0], [71.8, 2.39, 3.6], [17.6, 2.39, 3.6], 'concreto', 0x8d8578);

  // ---------- left blank stair volume, set back ----------
  caja(11.2, 17.6, 2.4, H, 3.6, 4.9, 'ladrillo', LAD);
  caja(11.2, 17.6, H, H + 0.07, 3.56, 3.9, 'liso', REM);
  pano('frente', 10.05, 11.2, 0, H, 4.8, 'ladrillo', LAD);
  caja(11.8, 17.6, 0, 2.4, 4.4, 7, 'ladrillo', LAD);
  cuad([11.2, 2.39, 3.6], [17.6, 2.39, 3.6], [17.6, 2.39, 4.4], [11.2, 2.39, 4.4], 'concreto', 0x8d8578);
  ventana('frente', 12.1, 14.7, 0.6, 2.25, 4.4, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 14.9, 17.4, 0.6, 2.25, 4.4, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  // weathering patches in the brick
  pano('frente', 11.4, 14.1, 2.7, 4.0, 3.585, 'ladrillo', LAD2);
  pano('frente', 13.8, 16.8, 6.3, 6.6, 3.585, 'ladrillo', LAD2);

  // ---------- oblique walls helper ----------
  const oblicua = (x0, z0, x1, z1, nx, nz, t0, t1, y0, y1, n) => {
    const P = (t, y, d) => [x0 + (x1 - x0) * t + nx * d, y, z0 + (z1 - z0) * t + nz * d];
    const q = (a, b, c, e, d, mat, col) => cuad(P(a, c, d), P(b, c, d), P(b, e, d), P(a, e, d), mat, col);
    q(t0, t1, y0, y1, 0.03, 'liso', OSC);
    q(t0, t1, y1, y1 + 0.1, 0.05, 'concreto', CREMA);
    q(t0, t1, y0 - 0.08, y0, 0.05, 'concreto', CREMA);
    const w = (t1 - t0) / n;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < 3; j++) {
        const a = t0 + i * w + w * (0.04 + j * 0.31);
        q(a, a + w * 0.285, y0 + 0.06, y1 - 0.06, 0.06, 'vidrio', (i + j) % 5 === 2 ? VID2 : VID);
      }
    }
  };

  // left side (oblique, following the lot)
  cuad([10.05, 0, 4.8], [17.15, 0, 15.9], [17.15, H, 15.9], [10.05, H, 4.8], 'ladrillo', LAD);
  for (const [y0, y1] of tiras) oblicua(10.05, 4.8, 17.15, 15.9, -0.842, 0.539, 0.2, 0.97, y0, y1, 4);
  oblicua(10.05, 4.8, 17.15, 15.9, -0.842, 0.539, 0.2, 0.97, 0.6, 2.25, 4);
  cuad([10.05, HR, 4.8], [17.7, HR, 4.8], [17.7, HR, 15.9], [17.15, HR, 15.9], 'concreto', TECHO);

  // ---------- right corner notch and right side ----------
  caja(71.8, 74, 2.4, H, 3.4, 3.9, 'ladrillo', LAD);
  caja(71.8, 74, H, H + 0.07, 3.37, 3.9, 'liso', REM);
  for (const [y0, y1] of bandas) {
    caja(73.6, 74, y0, y1, 3.9, 29, 'ladrillo', LAD);
  }
  caja(73.6, 74.03, H, H + 0.07, 3.9, 29, 'liso', REM);
  pano('der', 15.5, 28.7, 2.4, HR, 73.6, 'liso', OSC);
  caja(73.3, 74, 2.4, H, 28.3, 29, 'ladrillo', LAD);
  const NS = 7, ms = (28.3 - 3.95) / NS;
  for (let f = 0; f < 2; f++) {
    const [y0, y1] = tiras[f];
    caja(73.6, 74.04, y1, y1 + 0.1, 3.95, 28.3, 'concreto', CREMA);
    caja(73.6, 74.03, y0 - 0.08, y0, 3.95, 28.3, 'concreto', CREMA);
    for (let i = 0; i < NS; i++) {
      const a = 3.95 + i * ms + 0.12, b = 3.95 + (i + 1) * ms - 0.18;
      ventana('der', a, b, y0, y1, 73.6, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 3, ny: 1});
      if (i > 0) caja(73.6, 73.85, y0, y1, 3.95 + i * ms - 0.15, 3.95 + i * ms + 0.08, 'metal', 0x3a3531);
      if ((i + f) % 3 === 1) {
        const w = (b - a) / 3;
        pano('der', a + w + 0.08, a + 2 * w - 0.08, y0 + 0.08, y1 - 0.4, 73.67, 'vidrio', VID2);
      }
    }
  }
  // right side ground floor, recessed
  pano('der', 15.5, 29, 0, 2.4, 73, 'ladrillo', LAD);
  for (let i = 0; i < NS; i++) {
    const a = 3.95 + i * ms + 0.25, b = 3.95 + (i + 1) * ms - 0.25;
    ventana('der', a, b, 0.6, 2.25, 73, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }
  cuad([73, 2.39, 3.4], [74, 2.39, 3.4], [74, 2.39, 29], [73, 2.39, 29], 'concreto', 0x8d8578);
  // small sign plate on the corner
  caja(73.2, 73.7, 4.1, 4.35, 3.34, 3.4, 'liso', 0xd8d6cf);

  // right wing: end and oblique rear walls
  pano('fondo', 72.3, 74, 0, H, 29, 'ladrillo', LAD);
  cuad([56.9, 0, 15.9], [72.3, 0, 29], [72.3, H, 29], [56.9, H, 15.9], 'ladrillo', LAD);
  for (const [y0, y1] of tiras) oblicua(56.9, 15.9, 72.3, 29, -0.648, 0.762, 0.06, 0.94, y0, y1, 5);
  cuad([56.4, HR, 15.45], [73.7, HR, 15.45], [73.7, HR, 29], [72.3, HR, 29], 'concreto', TECHO);

  // ---------- back of the front building ----------
  for (const [y0, y1] of bandas) {
    caja(17.15, 56.9, y0, y1, 15.5, 15.9, 'ladrillo', LAD);
  }
  caja(17.15, 17.9, 0, H, 15.5, 15.9, 'ladrillo', LAD);
  caja(56.4, 56.9, 0, H, 15.5, 15.9, 'ladrillo', LAD);
  caja(17.15, 56.9, H, H + 0.07, 15.5, 15.93, 'liso', REM);
  const NB = 10, mb = (56.4 - 17.9) / NB;
  for (let i = 0; i < NB; i++) {
    const a = 17.9 + i * mb + 0.12, b = 17.9 + (i + 1) * mb - 0.12;
    for (const [y0, y1] of tiras) {
      ventana('fondo', a, b, y0, y1, 15.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    }
    if (a > 27.2 || b < 24.8) {
      ventana('fondo', a, b, 0.6, 2.25, 15.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    }
  }

  // ---------- flat roof behind the parapets ----------
  techo(17.7, 71.8, 2.5, 15.5, HR + 0.02, 'concreto', TECHO);
  techo(71.8, 73.6, 3.9, 15.5, HR + 0.02, 'concreto', TECHO);
  for (let i = 1; i < 6; i++) {
    caja(17.7 + i * 9, 17.82 + i * 9, HR, HR + 0.07, 2.5, 15.5, 'concreto', 0x74706a);
  }
  // antenna near the right side
  caja(71.2, 71.28, HR - 0.1, 12.6, 19.0, 19.08, 'metal', 0x77797a);
  caja(70.4, 72.1, 12.1, 12.16, 19.01, 19.07, 'metal', 0x77797a);
  caja(71.21, 71.27, 11.8, 11.86, 18.3, 19.8, 'metal', 0x77797a);

  // ---------- low rear volumes (cadastre) ----------
  const HB = 5.4, CUB = 0x989b98;
  caja(24.9, 27.1, 0, 3.2, 15.5, 45, 'ladrillo', LAD);
  techo(24.9, 27.1, 15.9, 30, 3.22, 'concreto', TECHO);
  caja(8, 27, 0, 4.5, 30, 45, 'ladrillo', LAD);
  techo(8, 27, 30, 45, 4.52, 'concreto', TECHO);
  caja(0.3, 59, 0, HB, 45, 117, 'ladrillo', LAD);
  caja(59, 78, 0, HB, 63, 134.7, 'ladrillo', LAD);
  cuad([59, 0, 45], [60, 0, 45], [60, HB, 45], [59, HB, 45], 'ladrillo', LAD);
  cuad([60, 0, 45], [77.4, 0, 63], [77.4, HB, 63], [60, HB, 45], 'ladrillo', LAD);
  cuad([59, HB, 45], [60, HB, 45], [77.4, HB, 63], [59, HB, 63], 'concreto', TECHO);

  const nave = (x0, x1, z0, z1) => {
    const zm = (z0 + z1) / 2, r = HB + 2.2;
    inclinado(x0, x1, HB, z0, r, zm, 'metal', CUB);
    inclinado(x0, x1, r, zm, HB, z1, 'metal', CUB);
    for (const x of [x0, x1]) {
      cuad([x, HB, z0], [x, HB, zm], [x, HB, z1], [x, r, zm], 'ladrillo', LAD);
    }
  };
  for (let i = 0; i < 3; i++) {
    nave(0.3, 59, 45 + i * 24, 69 + i * 24);
    nave(59.05, 78, 63 + i * 23.9, 86.9 + i * 23.9);
  }

  // rear volumes: high window strips
  rejilla(28, 58, 3.2, 4.7, 7, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 45, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }, {margenX: 0.4, margenY: 0});
  rejilla(9, 24, 1.4, 3.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 30, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }, {margenX: 0.4, margenY: 0});
  rejilla(47, 115, 3.2, 4.7, 12, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.3, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }, {margenX: 0.6, margenY: 0});
  rejilla(65, 133, 3.2, 4.7, 12, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 78, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }, {margenX: 0.6, margenY: 0});
  rejilla(2, 57, 3.2, 4.7, 10, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 117, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }, {margenX: 0.6, margenY: 0});
  pano('fondo', 65.5, 71.5, 0, 4.2, 134.73, 'metal', 0x6f7472);
}
