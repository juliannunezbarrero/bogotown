export const medidas = { ancho: 14.5, fondo: 19.5, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e4, BLANCO2 = 0xf3f2ee, MADERA = 0x54302b, MADERA2 = 0x432620;
  const TEJA = 0xa0654c, TEJA2 = 0xb67a5e, SOFITO = 0x3d2a24, PERG = 0xaaa595;
  const ROJO = 0xcf4a38, ROJO2 = 0xb23a2c, NEGRO = 0x1d1e20, AMAR = 0xf2b92c;
  const VID = 0xa9b7b4, VOSC = 0x2f383c;
  const TOP = 6.17, ALERO = 6.35;

  // ---------- main volumes ----------
  caja(1.3, 6.9, 0, TOP, 0.2, 8.1, 'liso', BLANCO);
  caja(6.9, 11.4, 0, TOP, 1.6, 8.7, 'liso', BLANCO);
  caja(2.9, 11.4, 0, TOP, 8.1, 14.5, 'liso', BLANCO);
  caja(11.4, 13.9, 0, TOP, 8.7, 14.5, 'liso', BLANCO);
  caja(7.4, 13.9, 0, TOP, 14.5, 18.9, 'liso', BLANCO);

  // ---------- hipped tile roofs ----------
  function tejado(x0, x1, z0, z1, pend) {
    const W = x1 - x0, D = z1 - z0, h = Math.min(W, D) / 2, yr = ALERO + h * pend;
    caja(x0, x1, TOP, ALERO, z0, z1, 'liso', BLANCO2);
    cuad([x0, TOP - 0.005, z0], [x1, TOP - 0.005, z0], [x1, TOP - 0.005, z1], [x0, TOP - 0.005, z1], 'liso', SOFITO);
    const lados = [
      [W, (t, s, y) => [x0 + t, y, z0 + s]],
      [W, (t, s, y) => [x0 + t, y, z1 - s]],
      [D, (t, s, y) => [x0 + s, y, z0 + t]],
      [D, (t, s, y) => [x1 - s, y, z0 + t]]
    ];
    for (const [L, P] of lados) {
      cuad(P(0, 0, ALERO), P(L, 0, ALERO), P(L - h, h, yr), P(h, h, yr), 'liso', TEJA);
      const n = Math.floor(L / 0.28), paso = L / n;
      for (let i = 1; i < n; i++) {
        const t = i * paso, r = Math.min(t, L - t, h);
        if (r < 0.2) continue;
        const y1 = ALERO + r * pend, c = i % 3 === 0 ? 0xa96d54 : TEJA2;
        cuad(P(t - 0.08, 0, ALERO), P(t - 0.08, r, y1), P(t, r, y1 + 0.05), P(t, 0, ALERO + 0.06), 'liso', c);
        cuad(P(t + 0.08, 0, ALERO), P(t + 0.08, r, y1), P(t, r, y1 + 0.05), P(t, 0, ALERO + 0.06), 'liso', c);
      }
    }
  }
  tejado(0.6, 7.3, -0.6, 8.6, 0.42);
  tejado(3.0, 11.95, 1.0, 8.9, 0.38);
  tejado(2.3, 14.5, 8.1, 15.1, 0.4);
  tejado(6.8, 14.5, 12.0, 19.5, 0.38);

  // rafters under the eaves
  for (let x = 0.9; x < 7.2; x += 0.55) caja(x, x + 0.09, 6.04, TOP, -0.52, 0.22, 'liso', MADERA2);
  for (let x = 7.5; x < 11.8; x += 0.5) caja(x, x + 0.09, 6.04, TOP, 1.08, 1.62, 'liso', MADERA2);
  for (let z = 0.4; z < 8; z += 0.6) caja(0.68, 1.32, 6.04, TOP, z, z + 0.09, 'liso', MADERA2);
  for (let z = 1.9; z < 8; z += 0.55) caja(11.38, 11.88, 6.04, TOP, z, z + 0.09, 'liso', MADERA2);
  for (let x = 12.1; x < 14.2; x += 0.5) caja(x, x + 0.09, 6.04, TOP, 8.18, 8.72, 'liso', MADERA2);

  // ---------- timber bay window ----------
  caja(1.75, 6.6, 3.3, 6.1, -0.2, 0.2, 'liso', MADERA);
  cuad([1.75, 3.3, -0.2], [6.6, 3.3, -0.2], [6.6, 3.3, 0.2], [1.75, 3.3, 0.2], 'liso', MADERA2);
  for (let i = 0; i < 3; i++) {
    const a = 1.9 + i * 1.55;
    ventana('frente', a, a + 1.42, 3.88, 5.95, -0.2, { vidrio: VID, marco: 0x643a33, grosor: 0.11, saliente: 0.07 });
  }
  caja(1.7, 6.65, 3.74, 3.84, -0.27, -0.2, 'liso', 0x643a33);
  pano('frente', 1.75, 6.6, 3.5, 3.53, -0.21, 'liso', MADERA2);
  aviso('frente', 3.95, 4.3, 5.2, 5.42, -0.23, 'SE ARRIENDA', { fondo: 0xf0f0ee, tinta: 0x333333 });

  // ---------- helpers for discs ----------
  function disco(cx, cy, r, z, color, ry) {
    const n = 20, R2 = ry || r, p = [];
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2;
      p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * R2, z]);
    }
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p[i], p[i + 1], p[i + 2], 'liso', color);
  }
  function canto(cx, cy, r, za, zb, color) {
    for (let i = 0; i < 20; i++) {
      const a = i / 20 * Math.PI * 2, b = (i + 1) / 20 * Math.PI * 2;
      const c = [cx + Math.cos(a) * r, cy + Math.sin(a) * r], d = [cx + Math.cos(b) * r, cy + Math.sin(b) * r];
      cuad([c[0], c[1], za], [d[0], d[1], za], [d[0], d[1], zb], [c[0], c[1], zb], 'liso', color);
    }
  }

  // ---------- BORGO facade (right, set back) ----------
  const F = 1.6;
  ventana('frente', 7.9, 9.4, 4.3, 5.6, F, { vidrio: VOSC, marco: MADERA, grosor: 0.1, saliente: 0.06, nx: 4, ny: 3 });
  caja(7.8, 9.5, 4.2, 4.3, F - 0.12, F, 'liso', BLANCO2);
  // black steel shopfront
  pano('frente', 7.4, 10.3, 0.85, 2.8, F - 0.01, 'liso', NEGRO);
  pano('frente', 8.0, 9.35, 0, 0.86, F - 0.01, 'liso', NEGRO);
  ventana('frente', 7.4, 8.0, 0.85, 2.8, F - 0.01, { vidrio: VOSC, marco: NEGRO, nx: 2, ny: 5 });
  ventana('frente', 8.02, 8.68, 0.05, 2.8, F - 0.01, { vidrio: VOSC, marco: NEGRO, nx: 2, ny: 7 });
  ventana('frente', 8.68, 9.34, 0.05, 2.8, F - 0.01, { vidrio: VOSC, marco: NEGRO, nx: 2, ny: 7 });
  ventana('frente', 9.36, 10.3, 0.85, 2.8, F - 0.01, { vidrio: VOSC, marco: NEGRO, nx: 3, ny: 5 });
  caja(8.62, 8.66, 1.0, 1.4, F - 0.12, F - 0.02, 'metal', 0xb8b8b8);
  // round yellow sign with the lady
  const sx = 9.05, sy = 3.52, sz = F - 0.1;
  canto(sx, sy, 0.66, F, sz, 0xd49c1c);
  disco(sx, sy, 0.66, sz, AMAR);
  disco(sx, sy + 0.33, 0.24, sz - 0.012, NEGRO, 0.2);
  disco(sx, sy + 0.35, 0.18, sz - 0.022, AMAR, 0.13);
  disco(sx, sy + 0.15, 0.19, sz - 0.03, NEGRO, 0.21);
  disco(sx, sy + 0.15, 0.155, sz - 0.04, AMAR, 0.175);
  disco(sx - 0.07, sy + 0.18, 0.055, sz - 0.05, NEGRO);
  disco(sx + 0.07, sy + 0.18, 0.055, sz - 0.05, NEGRO);
  pano('frente', sx - 0.06, sx + 0.06, sy + 0.04, sy + 0.065, sz - 0.05, 'liso', NEGRO);
  cuad([sx - 0.3, sy - 0.13, sz - 0.05], [sx + 0.3, sy - 0.13, sz - 0.05], [sx + 0.14, sy - 0.01, sz - 0.05], [sx - 0.14, sy - 0.01, sz - 0.05], 'liso', NEGRO);
  aviso('frente', sx - 0.48, sx + 0.48, sy - 0.41, sy - 0.15, sz - 0.03, 'BORGO', { fondo: AMAR, tinta: NEGRO });
  // small red round sign
  canto(10.05, 3.2, 0.25, F, F - 0.06, 0x8c2622);
  disco(10.05, 3.2, 0.25, F - 0.06, 0xc23a34);
  disco(10.05, 3.2, 0.18, F - 0.07, 0x5c1c1a);
  aviso('frente', 9.9, 10.2, 3.13, 3.27, F - 0.08, 'CAFE', { fondo: 0xc23a34, tinta: 0xffffff });
  // downpipes
  caja(7.05, 7.14, 0, TOP, F - 0.1, F, 'liso', BLANCO2);
  caja(11.4, 11.5, 2.6, TOP, 1.72, 1.82, 'liso', BLANCO2);

  // ---------- right side ----------
  ventana('der', 2.7, 3.9, 4.3, 5.6, 11.4, { vidrio: VOSC, marco: MADERA, grosor: 0.1, nx: 3, ny: 3 });
  caja(11.4, 11.5, 4.2, 4.3, 2.6, 4.0, 'liso', BLANCO2);
  for (const c of [5.7, 7.2]) {
    ventana('der', c - 0.38, c + 0.38, 4.3, 5.25, 11.4, { vidrio: VOSC, marco: MADERA, nx: 2, ny: 3 });
    for (let i = 0; i < 8; i += 2) {
      const q = k => [11.44, 5.25 + Math.sin(k / 8 * Math.PI) * 0.36, c + Math.cos(k / 8 * Math.PI) * 0.38];
      cuad([11.44, 5.25, c], q(i), q(i + 1), q(i + 2), 'liso', MADERA);
    }
    caja(11.4, 11.48, 4.2, 4.3, c - 0.48, c + 0.48, 'liso', BLANCO2);
  }
  caja(11.4, 11.52, 3.2, 3.95, 1.9, 4.5, 'liso', 0x5a4a38);
  aviso('der', 1.98, 4.42, 3.27, 3.88, 11.53, 'BORGO', { fondo: 0x2d2a26, tinta: 0xd8cba6 });
  ventana('frente', 12.2, 13.5, 4.3, 5.5, 8.7, { vidrio: VOSC, marco: MADERA, grosor: 0.1, nx: 4, ny: 3 });
  caja(12.1, 13.6, 4.2, 4.3, 8.6, 8.7, 'liso', BLANCO2);

  // side annex with painted mural and lean-to roof
  const M = 2.1;
  caja(11.4, 14.3, 0, 2.4, M, 8.7, 'liso', 0x3a3d3c);
  caja(14.3, 14.5, 0, 2.75, M - 0.1, 8.7, 'liso', BLANCO);
  inclinado(11.4, 14.4, 2.45, M - 0.3, 3.4, 8.7, 'metal', 0x77746c);
  cuad([11.4, 2.43, M - 0.3], [14.4, 2.43, M - 0.3], [14.4, 3.37, 8.7], [11.4, 3.37, 8.7], 'liso', 0x4b4742);
  for (let x = 11.8; x < 14.4; x += 0.4)
    cuad([x, 2.47, M - 0.3], [x + 0.05, 2.47, M - 0.3], [x + 0.05, 3.42, 8.7], [x, 3.42, 8.7], 'metal', 0x5f5c56);
  cuad([14.35, 2.4, M], [14.35, 2.4, 8.7], [14.35, 3.38, 8.7], [14.35, 2.48, M], 'liso', BLANCO);
  caja(11.4, 14.4, 2.33, 2.45, M - 0.3, M - 0.22, 'metal', 0x4b4742);
  cuad([11.4, 2.4, M - 0.25], [14.4, 2.4, M - 0.25], [14.4, 2.4, M], [11.4, 2.4, M], 'liso', 0x4b4742);
  pano('frente', 11.4, 14.3, 0, 2.4, M - 0.01, 'liso', 0xd9c98e);
  ventana('frente', 12.75, 14.2, 0.7, 2.2, M - 0.01, { vidrio: 0x3a4a44, marco: NEGRO, nx: 2 });
  const tonos = [0x2f6f9f, 0xe8b93a, 0xd9583c, 0x7fc0bd, 0xf0e6cf];
  for (let i = 0; i < 10; i++) for (let j = 0; j < 2; j++) {
    const a = 11.45 + i * 0.28;
    pano('frente', a, a + 0.26, 0.06 + j * 0.28, 0.32 + j * 0.28, M - 0.02, 'liso', tonos[(i * 2 + j * 3) % 5]);
  }
  for (let j = 0; j < 6; j++) pano('frente', 11.42, 11.62, 0.68 + j * 0.28, 0.94 + j * 0.28, M - 0.02, 'liso', tonos[(j * 2 + 1) % 5]);
  const lx = 12.2, Y = 0xf0dc4a;
  cuad([lx - 0.72, 0.03, M - 0.035], [lx + 0.72, 0.03, M - 0.035], [lx + 0.3, 0.78, M - 0.035], [lx - 0.3, 0.78, M - 0.035], 'liso', NEGRO);
  for (const s of [-1, 1]) cuad([lx + s * 0.5, 0.03, M - 0.045], [lx + s * 0.38, 0.03, M - 0.045], [lx + s * 0.2, 0.68, M - 0.045], [lx + s * 0.26, 0.68, M - 0.045], 'liso', 0xc9493c);
  disco(lx, 1.8, 0.58, M - 0.045, NEGRO, 0.46);
  disco(lx, 1.82, 0.53, M - 0.055, Y, 0.41);
  disco(lx, 1.2, 0.42, M - 0.065, NEGRO, 0.56);
  disco(lx, 1.2, 0.38, M - 0.075, Y, 0.52);
  for (const s of [-1, 1]) {
    disco(lx + s * 0.17, 1.32, 0.15, M - 0.085, NEGRO, 0.12);
    disco(lx + s * 0.17, 1.32, 0.115, M - 0.095, 0xf7edaa, 0.085);
    disco(lx + s * 0.17, 1.32, 0.035, M - 0.105, NEGRO);
  }
  pano('frente', lx - 0.15, lx + 0.15, 0.93, 0.98, M - 0.085, 'liso', NEGRO);
  pano('frente', lx - 0.05, lx + 0.05, 1.08, 1.11, M - 0.085, 'liso', NEGRO);
  for (let k = 0; k < 4; k++) {
    const a = lx - 0.36 + k * 0.2;
    cuad([a, 1.72, M - 0.085], [a + 0.04, 1.72, M - 0.085], [a + 0.18, 2.05, M - 0.085], [a + 0.14, 2.05, M - 0.085], 'liso', NEGRO);
  }
  disco(13.45, 1.45, 0.24, M - 0.09, 0xb8362f);
  aviso('frente', 13.27, 13.63, 1.37, 1.53, M - 0.1, 'BORGO', { fondo: 0xb8362f, tinta: 0xffffff });

  // ---------- CAMACHO terrace ----------
  // canopy (front and left side)
  const PY = 2.75, PT = 2.95;
  caja(0, 7.5, PY, PT, -1.48, 0.2, 'concreto', PERG);
  caja(6.9, 7.5, PY, PT, 0.2, 1.6, 'concreto', PERG);
  caja(0, 1.3, PY, PT, 0.2, 8.1, 'concreto', PERG);
  cuad([0, PY, -1.48], [7.5, PY, -1.48], [7.5, PY, 0.2], [0, PY, 0.2], 'liso', 0x6e675b);
  cuad([0, PY, 0.2], [1.3, PY, 0.2], [1.3, PY, 8.1], [0, PY, 8.1], 'liso', 0x6e675b);
  cuad([6.9, PY, 0.2], [7.5, PY, 0.2], [7.5, PY, 1.6], [6.9, PY, 1.6], 'liso', 0x6e675b);
  // posts
  for (const x of [1.5, 4.4, 7.32]) caja(x, x + 0.13, 0, PY, -1.44, -1.31, 'liso', PERG);
  for (const z of [0.4, 3.0, 5.5, 7.95]) caja(0.03, 0.16, 0, PY, z, z + 0.13, 'liso', PERG);
  caja(7.32, 7.45, 0, PY, 1.4, 1.53, 'liso', PERG);
  // ground floor walls behind the plants
  pano('frente', 1.3, 6.9, 0, 2.75, 0.19, 'liso', 0x4a332b);
  for (let i = 0; i < 3; i++) ventana('frente', 1.6 + i * 1.75, 3.2 + i * 1.75, 0.9, 2.5, 0.18, { vidrio: VOSC, marco: MADERA, nx: 2 });
  pano('izq', 0.2, 8.1, 0, 2.75, 1.29, 'liso', 0x4a332b);
  for (let i = 0; i < 3; i++) ventana('izq', 0.8 + i * 2.4, 2.7 + i * 2.4, 0.9, 2.5, 1.28, { vidrio: VOSC, marco: MADERA, nx: 2 });
  // timber base and painted red planters
  caja(1.55, 7.45, 0, 0.42, -1.4, -0.45, 'liso', 0x7a4a38);
  caja(0.05, 1.0, 0, 0.42, 0.45, 8.05, 'liso', 0x7a4a38);
  caja(6.8, 7.45, 0, 0.42, -0.45, 1.55, 'liso', 0x7a4a38);
  for (const y of [0.14, 0.28]) {
    pano('frente', 1.55, 7.45, y, y + 0.015, -1.41, 'liso', 0x4d2c22);
    pano('izq', 0.45, 8.05, y, y + 0.015, 0.04, 'liso', 0x4d2c22);
  }
  caja(1.95, 7.3, 0.42, 0.92, -1.36, -0.5, 'liso', ROJO);
  caja(0.08, 0.95, 0.42, 0.92, 0.6, 7.95, 'liso', ROJO);
  caja(6.85, 7.4, 0.42, 0.92, -0.5, 1.4, 'liso', ROJO);
  const estampa = (cara, a, p) => {
    aviso(cara, a, a + 1.15, 0.46, 0.88, p, 'CAMACHO', { fondo: 0xd96a55, tinta: NEGRO });
    aviso(cara, a + 1.17, a + 2.0, 0.46, 0.88, p, 'C C C', { fondo: 0xd96a55, tinta: 0x25304a });
    for (let k = 0; k < 3; k++)
      pano(cara, a + 2.05 + k * 0.12, a + 2.11 + k * 0.12, 0.48, 0.86, p, 'liso', k % 2 ? 0x25304a : 0xe9b7a4);
  };
  estampa('frente', 2.0, -1.375);
  estampa('frente', 4.75, -1.375);
  estampa('izq', 0.75, 0.065);
  estampa('izq', 3.2, 0.065);
  estampa('izq', 5.6, 0.065);

  // bamboo planting in the planters
  const V = [0x4f6b2c, 0x6a8536, 0x3d5725, 0x82993f];
  for (let i = 0; i < 18; i++) {
    const a = 1.95 + i * 0.3, v = Math.sin(i * 2.3), w = Math.sin(i * 1.7 + 1);
    caja(a, a + 0.3, 0.9, 2.2 + v * 0.22, -1.17 - w * 0.1, -0.6, 'liso', V[(i * 3) % 4 === 3 ? 1 : i % 3]);
    for (let j = 0; j < 7; j++) {
      const x = a + 0.05 + 0.1 * ((i + j * 2) % 3), y = 1.0 + j * 0.17, d = (j % 2 ? 1 : -1) * 0.12;
      const z = -1.18 - w * 0.1;
      cuad([x, y, z], [x + d, y + 0.05, z - 0.05], [x + d * 1.6, y + 0.2, z - 0.02], [x + d * 0.3, y + 0.16, z], 'liso', V[(i + j) % 4]);
    }
  }
  for (let i = 0; i < 24; i++) {
    const a = 0.65 + i * 0.3, v = Math.sin(i * 2.1), w = Math.sin(i * 1.3);
    caja(0.26 + w * 0.08, 0.85, 0.9, 2.2 + v * 0.22, a, a + 0.3, 'liso', V[i % 3]);
    for (let j = 0; j < 5; j++) {
      const z = a + 0.05 + 0.1 * ((i + j) % 3), y = 1.0 + j * 0.22, d = (j % 2 ? 1 : -1) * 0.12, x = 0.25 + w * 0.08;
      cuad([x, y, z], [x - 0.05, y + 0.05, z + d], [x - 0.02, y + 0.2, z + d * 1.6], [x, y + 0.16, z + d * 0.3], 'liso', V[(i + j) % 4]);
    }
  }
  for (let i = 0; i < 6; i++) {
    const a = -0.5 + i * 0.32;
    caja(6.9, 7.3 + 0.05 * Math.sin(i * 2), 0.9, 2.15 + 0.2 * Math.sin(i * 1.9), a, a + 0.32, 'liso', V[i % 3]);
  }

  // oblique corner: concrete plinth, ribbed red panel
  const marcoPlano = (cx, cz, dx, dz, nx, nz) => (u, y, o) => [cx + u * dx + o * nx, y, cz + u * dz + o * nz];
  const Q = marcoPlano(0.75, -0.55, 0.636, -0.772, -0.772, -0.636);
  const base = [[0, 0.4], [0, -0.1], [1.0, -1.48], [1.55, -1.48]];
  for (let i = 0; i < 3; i++) {
    const a = base[i], b = base[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 0.4, b[1]], [a[0], 0.4, a[1]], 'concreto', 0x9b968b);
  }
  cuad([0, 0.4, 0.4], [0, 0.4, -0.1], [1.0, 0.4, -1.48], [1.55, 0.4, -1.48], 'concreto', 0xaaa598);
  cuad(Q(-1.1, 0.38, 0), Q(1.1, 0.38, 0), Q(1.1, PY, 0), Q(-1.1, PY, 0), 'liso', ROJO2);
  for (let i = 0; i < 22; i++) {
    const u = -1.08 + i * 0.099;
    cuad(Q(u, 0.4, 0.005), Q(u + 0.045, 0.4, 0.035), Q(u + 0.045, PY, 0.035), Q(u, PY, 0.005), 'liso', 0xdc5a45);
  }

  // arched CAMACHO signs standing on the canopy
  const LETRAS = {
    C: [[1, 1, 0, 1], [0, 1, 0, 0], [0, 0, 1, 0]],
    A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.25, 0.38, 0.75, 0.38]],
    M: [[0, 0, 0, 1], [0, 1, 0.5, 0.4], [0.5, 0.4, 1, 1], [1, 1, 1, 0]],
    H: [[0, 0, 0, 1], [1, 0, 1, 1], [0, 0.5, 1, 0.5]],
    O: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0]]
  };
  function arco(P, dorso) {
    const yc = PT - 0.02, ri = 0.45, re = 0.98, n = 14;
    const pt = (r, a, o) => P(-Math.cos(a) * r, yc + Math.sin(a) * r, o);
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI, b = (i + 1) / n * Math.PI;
      cuad(pt(ri, a, 0.03), pt(ri, b, 0.03), pt(re, b, 0.03), pt(re, a, 0.03), 'liso', ROJO2);
      cuad(pt(ri, a, -0.05), pt(ri, b, -0.05), pt(re, b, -0.05), pt(re, a, -0.05), 'liso', i % 2 ? dorso : 0x8a7f74);
      cuad(pt(re, a, 0.03), pt(re, b, 0.03), pt(re, b, -0.05), pt(re, a, -0.05), 'liso', ROJO);
      cuad(pt(ri, a, 0.03), pt(ri, b, 0.03), pt(ri, b, -0.05), pt(ri, a, -0.05), 'liso', 0x7d2a22);
    }
    const txt = 'CAMACHO';
    for (let k = 0; k < 7; k++) {
      const a = (k + 0.5) / 7 * Math.PI, ca = -Math.cos(a), sa = Math.sin(a);
      const g = (x, y) => {
        const s = (x - 0.5) * 0.25, r = 0.52 + y * 0.38;
        return [ca * r + sa * s, yc + sa * r - ca * s];
      };
      for (const t of LETRAS[txt[k]]) {
        const p = g(t[0], t[1]), q = g(t[2], t[3]);
        const lx2 = q[0] - p[0], ly2 = q[1] - p[1], L = Math.sqrt(lx2 * lx2 + ly2 * ly2);
        const ex = lx2 / L * 0.03, ey = ly2 / L * 0.03, wx = -ey, wy = ex;
        cuad(P(p[0] - ex + wx, p[1] - ey + wy, 0.045), P(q[0] + ex + wx, q[1] + ey + wy, 0.045),
             P(q[0] + ex - wx, q[1] + ey - wy, 0.045), P(p[0] - ex - wx, p[1] - ey - wy, 0.045), 'liso', 0xff8068);
      }
    }
  }
  arco(Q, 0xc9b8a4);
  arco(marcoPlano(7.35, -0.45, 0, 1, 1, 0), 0xd8cdbb);

  // ---------- left side (side street) ----------
  ventana('izq', 6.2, 6.95, 4.4, 5.4, 1.3, { vidrio: VOSC, marco: MADERA, nx: 2, ny: 2 });
  pano('izq', 8.1, 14.5, 0, 2.5, 2.88, 'liso', 0x4b2f28);
  for (let z = 8.4; z < 14.4; z += 0.4) pano('izq', z, z + 0.03, 0, 2.5, 2.87, 'liso', 0x35201b);
  // cream moulded niche
  const CREMA = 0xd2bd8e;
  caja(2.78, 2.9, 3.4, 4.9, 8.8, 10.1, 'liso', CREMA);
  caja(2.72, 2.9, 3.3, 3.42, 8.65, 10.25, 'liso', 0xe0cfa6);
  caja(2.72, 2.9, 4.85, 4.97, 8.65, 10.25, 'liso', 0xe0cfa6);
  for (let i = 0; i < 8; i += 2) {
    const q = k => [2.78, 4.95 + Math.sin(k / 8 * Math.PI) * 0.5, 9.45 + Math.cos(k / 8 * Math.PI) * 0.55];
    cuad([2.78, 4.95, 9.45], q(i), q(i + 1), q(i + 2), 'liso', CREMA);
  }
  ventana('izq', 9.1, 9.8, 3.65, 4.65, 2.78, { vidrio: VOSC, marco: MADERA, nx: 2, ny: 2 });
  ventana('izq', 11.0, 11.8, 4.3, 5.4, 2.9, { vidrio: VOSC, marco: MADERA, nx: 2, ny: 3 });
  ventana('izq', 12.8, 13.6, 4.3, 5.4, 2.9, { vidrio: VOSC, marco: MADERA, nx: 2, ny: 3 });
  ventana('izq', 16.0, 17.2, 4.3, 5.5, 7.4, { vidrio: VOSC, marco: MADERA, nx: 3, ny: 3 });
  ventana('izq', 16.0, 17.2, 1.0, 2.3, 7.4, { vidrio: VOSC, marco: MADERA, nx: 3, ny: 3 });

  // ---------- back ----------
  ventana('fondo', 4.4, 5.8, 4.3, 5.5, 14.5, { vidrio: VOSC, marco: MADERA, nx: 3, ny: 3 });
  ventana('fondo', 4.4, 5.8, 1.0, 2.3, 14.5, { vidrio: VOSC, marco: MADERA, nx: 3, ny: 3 });
  for (const x of [8.2, 10.1, 12.0]) {
    ventana('fondo', x, x + 1.2, 4.3, 5.5, 18.9, { vidrio: VOSC, marco: MADERA, nx: 3, ny: 3 });
    if (x !== 10.1) ventana('fondo', x, x + 1.2, 1.0, 2.3, 18.9, { vidrio: VOSC, marco: MADERA, nx: 3, ny: 3 });
  }
  pano('fondo', 10.2, 11.2, 0, 2.3, 18.92, 'liso', MADERA);
}
