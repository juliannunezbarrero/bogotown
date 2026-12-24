export const medidas = { ancho: 27.6, fondo: 14.1, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb58a6c, LAD2 = 0xa0705a, PIE = 0xcdbb95, BLA = 0xe2e2dd;
  const VID = 0x5d6b74, MAR = 0xd6cbb0, OSC = 0x3d3a35;
  const TEJ = 0xa95c45, TEJS = [0xb4664d, 0x9f523d, 0xbd7256, 0xa95a43, 0x934a38];

  // ---------- helpers ----------
  const tri = (a, b, c, mat, col) => { // a-b is the base, c the apex
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    cuad(a, m, b, c, mat, col);
  };
  // raised tile rib from a to b; d is the half-width direction
  const nervio = (a, b, d, k) => {
    const mix = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    if (len < 0.25) return;
    const n = Math.max(1, Math.round(len / 1.6));
    for (let i = 0; i < n; i++) {
      const p = mix(i / n), q = mix((i + 1) / n), col = TEJS[(k * 7 + i * 3 + ((k * i) % 4)) % 5];
      const pu = [p[0], p[1] + 0.07, p[2]], qu = [q[0], q[1] + 0.07, q[2]];
      cuad([p[0] - d[0], p[1] + 0.005, p[2] - d[2]], pu, qu, [q[0] - d[0], q[1] + 0.005, q[2] - d[2]], 'liso', col);
      cuad(pu, [p[0] + d[0], p[1] + 0.005, p[2] + d[2]], [q[0] + d[0], q[1] + 0.005, q[2] + d[2]], qu, 'liso', col);
    }
  };
  const losa = (cara, a0, a1, y0, y1, p, s, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + 0.05, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.05, p + s, mat, col);
    else if (cara === 'izq') caja(p - s, p + 0.05, y0, y1, a0, a1, mat, col);
    else caja(p - 0.05, p + s, y0, y1, a0, a1, mat, col);
  };
  // stone-framed window with n lights
  const vent = (cara, a0, a1, y0, y1, p, n, nx, ny) => {
    losa(cara, a0 - 0.17, a1 + 0.17, y0 - 0.12, y1 + 0.17, p, 0.06, 'concreto', PIE);
    losa(cara, a0 - 0.24, a1 + 0.24, y0 - 0.22, y0 - 0.1, p, 0.13, 'concreto', PIE);
    const s = (cara === 'frente' || cara === 'izq') ? -0.06 : 0.06;
    const w = (a1 - a0 - 0.12 * (n - 1)) / n;
    for (let i = 0; i < n; i++) {
      const b = a0 + i * (w + 0.12);
      ventana(cara, b, b + w, y0, y1, p + s, {vidrio: VID, marco: MAR, grosor: 0.05, saliente: 0.03, nx: nx, ny: ny});
    }
  };
  // diagonal leaded lattice on a front light
  const rombos = (a0, a1, y0, y1, z) => {
    const w = a1 - a0, h = y1 - y0, m = 1.5, st = 0.4, e = 0.012;
    for (let c = -m * w + st / 2; c < h; c += st) {
      const u0 = Math.max(0, -c / m), u1 = Math.min(w, (h - c) / m);
      if (u1 - u0 < 0.04) continue;
      const v0 = y0 + c + m * u0, v1 = y0 + c + m * u1;
      cuad([a0 + u0 - e, v0, z], [a0 + u0 + e, v0, z], [a0 + u1 + e, v1, z], [a0 + u1 - e, v1, z], 'liso', OSC);
      cuad([a1 - u0 - e, v0, z], [a1 - u0 + e, v0, z], [a1 - u1 + e, v1, z], [a1 - u1 - e, v1, z], 'liso', OSC);
    }
  };
  const bajante = (x, z, y1) => {
    caja(x - 0.06, x + 0.06, 0, y1, z - 0.13, z + 0.02, 'metal', BLA);
    caja(x - 0.17, x + 0.17, y1 - 0.42, y1 - 0.1, z - 0.24, z + 0.02, 'metal', BLA);
    caja(x - 0.11, x + 0.11, y1 - 0.62, y1 - 0.42, z - 0.18, z + 0.02, 'metal', BLA);
  };

  // ---------- volumes ----------
  caja(0, 4.7, 0, 6.05, 1.8, 9, 'ladrillo', LAD);            // entrance range (left)
  caja(4.7, 23.1, 0, 6.25, 1.2, 10.8, 'ladrillo', LAD);      // main block
  caja(4.7, 11.9, 0, 6.4, 0, 6, 'ladrillo', LAD);            // projecting gable
  caja(23.1, 24.3, 0, 6.1, 3, 10, 'ladrillo', LAD);          // recessed strip
  caja(24.3, 27.4, 0, 4.2, 4.5, 10.5, 'ladrillo', LAD);      // low annex
  caja(5, 11.9, 0, 5.7, 10.8, 14, 'ladrillo', LAD);          // rear wing

  // stone / brick plinths
  caja(0, 4.7, 0, 0.4, 1.74, 1.85, 'concreto', PIE);
  caja(4.7, 11.95, 0, 0.4, -0.06, 0.05, 'concreto', PIE);
  caja(11.9, 23.15, 0, 0.4, 1.14, 1.25, 'concreto', PIE);

  // ---------- main hipped roof ----------
  const S = 3.15 / 5.2;
  const hMain = z => 6.15 + (z - 0.8) * S;
  const hAla = z => 6.0 + (z - 1.45) * (2.4 / 3.95);
  const GA = 3.1 / 3.6;
  const hGab = x => 9.5 - Math.abs(x - 8.3) * GA;
  cuad([4.7, 6.15, 0.8], [23.45, 6.15, 0.8], [18.3, 9.3, 6], [8.3, 9.3, 6], 'liso', TEJ);
  cuad([4.7, 6.15, 11.2], [23.45, 6.15, 11.2], [18.3, 9.3, 6], [8.3, 9.3, 6], 'liso', TEJ);
  tri([23.45, 6.15, 0.8], [23.45, 6.15, 11.2], [18.3, 9.3, 6], 'liso', TEJ);
  tri([4.7, 6.15, 0.8], [4.7, 6.15, 11.2], [8.3, 9.3, 6], 'liso', TEJ);
  let k = 0;
  for (let x = 8.45; x < 23.3; x += 0.27, k++) {
    let t0 = 0, t1 = 1;
    if (x < 12.1) t0 = Math.max(0, (hGab(x) - 6.15) / 3.15);
    if (x > 18.3) t1 = (23.45 - x) / 5.15;
    if (t1 <= t0) continue;
    nervio([x, 6.15 + 3.15 * t0, 0.8 + 5.2 * t0], [x, 6.15 + 3.15 * t1, 0.8 + 5.2 * t1], [0.085, 0, 0], k);
  }
  for (let z = 1.1; z < 11.1; z += 0.36, k++) {
    const t = 1 - Math.abs(z - 6) / 5.2;
    nervio([23.45, 6.15, z], [23.45 - 5.15 * t, 6.15 + 3.15 * t, z], [0, 0, 0.1], k);
  }
  // ridge and hip tiles
  caja(8.3, 18.35, 9.22, 9.42, 5.89, 6.11, 'liso', 0x8f4a38);
  for (const zz of [0.8, 11.2]) {
    const s = 0.11;
    const a = [23.45, 6.17, zz], b = [18.3, 9.32, 6];
    cuad([a[0] - s, a[1], a[2]], [a[0] - s / 2, a[1] + 0.14, a[2]], [b[0], b[1] + 0.12, b[2]], [b[0] - s, b[1], b[2]], 'liso', 0x8f4a38);
    cuad([a[0] - s / 2, a[1] + 0.14, a[2]], [a[0], a[1], a[2] + (zz < 6 ? s : -s)], [b[0] + s, b[1], b[2]], [b[0], b[1] + 0.12, b[2]], 'liso', 0x8f4a38);
  }
  // soffits, gutters, brick cornice
  caja(11.9, 23.45, 6.02, 6.15, 0.85, 1.25, 'liso', 0xc9c2b4);
  caja(11.9, 23.5, 6.05, 6.2, 0.7, 0.85, 'metal', BLA);
  caja(23.05, 23.45, 6.02, 6.15, 1.2, 11.15, 'liso', 0xc9c2b4);
  caja(23.4, 23.52, 6.05, 6.2, 0.75, 11.2, 'metal', BLA);
  caja(4.7, 23.45, 6.02, 6.15, 10.75, 11.2, 'liso', 0xc9c2b4);
  caja(11.9, 23.15, 5.8, 6.02, 1.13, 1.25, 'ladrillo', LAD2);

  // ---------- projecting gable ----------
  tri([4.7, 6.4, 0], [11.9, 6.4, 0], [8.3, 9.5, 0], 'ladrillo', LAD);
  tri([4.7, 6.4, 6], [11.9, 6.4, 6], [8.3, 9.5, 6], 'liso', TEJ);
  cuad([4.7, 6.4, 0], [8.3, 9.5, 0], [8.3, 9.5, 6], [4.7, 6.4, 6], 'liso', TEJ);
  cuad([12.1, 6.23, 0.2], [8.3, 9.5, 0.2], [8.3, 9.5, 6], [12.1, 6.23, 6], 'liso', TEJ);
  for (let z = 0.5; z < 5.9; z += 0.28, k++) {
    const yd = Math.max(6.23, z > 0.8 ? hMain(z) : 0);
    nervio([8.3 + (9.5 - yd) / GA, yd, z], [8.3, 9.5, z], [0, 0, 0.085], k);
    const yi = Math.max(6.4, z > 1.45 && z < 5.4 ? hAla(z) : 0);
    nervio([8.3 - (9.5 - yi) / GA, yi, z], [8.3, 9.5, z], [0, 0, 0.085], k + 2);
  }
  caja(8.2, 8.4, 9.42, 9.6, 0.3, 6, 'liso', 0x8f4a38);
  // raking coping
  for (const s of [-1, 1]) {
    const xe = 8.3 + s * 3.75, yb = 6.27, yt = 6.52;
    const A = [xe, yb], B = [8.3, 9.5], C = [8.3, 9.78], D = [xe, yt];
    const z0 = -0.12, z1 = 0.32;
    cuad([A[0], A[1], z0], [B[0], B[1], z0], [C[0], C[1], z0], [D[0], D[1], z0], 'concreto', 0x8d7a63);
    cuad([A[0], A[1], z1], [B[0], B[1], z1], [C[0], C[1], z1], [D[0], D[1], z1], 'concreto', 0x8d7a63);
    cuad([D[0], D[1], z0], [C[0], C[1], z0], [C[0], C[1], z1], [D[0], D[1], z1], 'concreto', 0x77685a);
    cuad([A[0], A[1], z0], [B[0], B[1], z0], [B[0], B[1], z1], [A[0], A[1], z1], 'concreto', 0x77685a);
    cuad([A[0], A[1], z0], [D[0], D[1], z0], [D[0], D[1], z1], [A[0], A[1], z1], 'concreto', 0x8d7a63);
    // stepped kneelers
    const xc = s < 0 ? 4.7 : 11.9;
    for (let i = 0; i < 3; i++) {
      const o = 0.05 * (i + 1);
      caja(xc - (s < 0 ? o : 0.35), xc + (s < 0 ? 0.35 : o), 5.86 + i * 0.15, 6.01 + i * 0.15, -0.03 * (i + 1), 0.4, 'concreto', i === 1 ? LAD2 : PIE);
    }
    // decorative brick strips below the shoulders
    const xd = 8.3 + s * 2.75;
    cuad([xd - 0.05, 6.75, -0.03], [xd + 0.05, 6.75, -0.03], [xd + 0.05 + s * 0.2, 5.6, -0.03], [xd - 0.05 + s * 0.2, 5.6, -0.03], 'ladrillo', 0xc49c7e);
    caja(xd - 0.1, xd + 0.1, 6.68, 6.8, -0.07, 0.05, 'ladrillo', LAD2);
  }
  caja(5.3, 11.3, 6.8, 6.9, -0.06, 0.05, 'ladrillo', LAD2);
  // attic window
  vent('frente', 7.98, 8.62, 7.25, 8.2, 0, 1, 2, 3);
  // triple arched leaded window
  vent('frente', 6.35, 9.05, 3.85, 5.55, 0, 3, 1, 1);
  {
    const w = (2.7 - 0.24) / 3;
    for (let i = 0; i < 3; i++) {
      const b = 6.35 + i * (w + 0.12), c = b + w, m = (b + c) / 2, z = -0.115;
      rombos(b + 0.05, c - 0.05, 3.9, 5.5, -0.1);
      cuad([b, 5.57, z], [b, 5.12, z], [b + 0.13, 5.4, z], [m, 5.57, z], 'concreto', PIE);
      cuad([c, 5.57, z], [c, 5.12, z], [c - 0.13, 5.4, z], [m, 5.57, z], 'concreto', PIE);
      caja(b - 0.05, c + 0.05, 5.55, 5.78, -0.13, 0.05, 'concreto', PIE);
      caja(b + 0.14, c - 0.14, 5.78, 5.86, -0.13, 0.05, 'concreto', PIE);
    }
  }
  // pale panel beside it
  caja(9.32, 10.75, 3.8, 4.7, -0.05, 0.05, 'concreto', 0xcba58c);
  // ground floor of the gable
  vent('frente', 5.15, 5.75, 1.1, 2.4, 0, 1, 2, 3);
  vent('frente', 7.0, 9.6, 0.9, 2.7, 0, 3, 2, 4);
  // quoins
  for (let i = 0; i < 14; i++) {
    const y = 0.42 + i * 0.385, w = i % 2 ? 0.55 : 0.28, d = i % 2 ? 0.3 : 0.6;
    caja(11.9 - w, 11.94, y, y + 0.365, -0.04, d, 'concreto', i % 3 ? PIE : 0xbfa67f);
    if (i % 3 !== 1) caja(4.66, 4.7 + w * 0.8, y, y + 0.365, -0.04, d, 'concreto', i % 4 ? PIE : 0xbfa67f);
  }

  // ---------- main block front ----------
  vent('frente', 15.95, 19.25, 3.75, 5.55, 1.2, 3, 3, 4);
  vent('frente', 15.95, 19.25, 0.9, 2.7, 1.2, 3, 3, 4);
  vent('frente', 13.4, 14.5, 0.9, 2.7, 1.2, 1, 3, 4);
  vent('frente', 20.8, 21.9, 0.9, 2.7, 1.2, 1, 3, 4);
  bajante(12.75, 1.2, 6.05);
  bajante(22.45, 1.2, 6.05);

  // ---------- entrance range (left) ----------
  inclinado(0.15, 7.3, 6.0, 1.45, 8.4, 5.4, 'liso', TEJ);
  inclinado(0.15, 7.3, 6.0, 9.35, 8.4, 5.4, 'liso', TEJ);
  for (let x = 0.45; x < 7.1; x += 0.27, k++) {
    const y0 = x > 4.7 ? hGab(x) : 6.0;
    const t = Math.max(0, (y0 - 6.0) / 2.4);
    if (t < 1) nervio([x, 6 + 2.4 * t, 1.45 + 3.95 * t], [x, 8.4, 5.4], [0.085, 0, 0], k);
  }
  caja(0.2, 7.2, 8.32, 8.5, 5.3, 5.5, 'liso', 0x8f4a38);
  tri([0, 6.05, 1.8], [0, 6.05, 9], [0, 8.4, 5.4], 'ladrillo', LAD);
  for (const zz of [1.4, 9.4]) { // end-gable coping
    cuad([0, 5.9, zz], [0, 8.35, 5.4], [0, 8.68, 5.4], [0, 6.23, zz], 'concreto', PIE);
    cuad([0.3, 5.9, zz], [0.3, 8.35, 5.4], [0.3, 8.68, 5.4], [0.3, 6.23, zz], 'concreto', PIE);
    cuad([0, 6.23, zz], [0.3, 6.23, zz], [0.3, 8.68, 5.4], [0, 8.68, 5.4], 'concreto', 0x9a8a72);
    cuad([0, 5.9, zz], [0.3, 5.9, zz], [0.3, 6.23, zz], [0, 6.23, zz], 'concreto', PIE);
  }
  caja(0, 0.3, 5.7, 6.05, 1.42, 1.85, 'concreto', PIE);
  caja(0.3, 4.7, 5.88, 6.0, 1.5, 1.85, 'liso', 0xc9c2b4);
  caja(0.3, 4.7, 5.9, 6.05, 1.35, 1.5, 'metal', BLA);
  caja(0, 4.7, 5.88, 6.0, 8.95, 9.35, 'liso', 0xc9c2b4);
  caja(0.3, 4.7, 5.66, 5.88, 1.73, 1.85, 'ladrillo', LAD2);
  vent('frente', 2.75, 4.2, 3.75, 5.4, 1.8, 2, 2, 4);
  vent('frente', 0.6, 1.7, 3.75, 5.4, 1.8, 2, 2, 4);
  vent('frente', 2.3, 4.1, 0.95, 2.85, 1.8, 3, 2, 4);
  // stone-framed door
  caja(0.35, 1.75, 0, 2.75, 1.68, 1.85, 'concreto', PIE);
  caja(0.55, 1.55, 0.1, 2.45, 1.64, 1.7, 'liso', 0x4d3626);
  ventana('frente', 0.85, 1.25, 1.55, 2.2, 1.64, {vidrio: VID, marco: 0x3a281c, grosor: 0.04, saliente: 0.03, nx: 2, ny: 2});
  caja(0.3, 1.8, 0, 0.12, 1.2, 1.8, 'concreto', 0xb0a898);

  // ---------- recessed strip on the right ----------
  inclinado(23.1, 24.45, 6.05, 2.7, 7.7, 6.5, 'liso', TEJ);
  inclinado(23.1, 24.45, 6.05, 10.3, 7.7, 6.5, 'liso', TEJ);
  tri([24.3, 6.05, 3], [24.3, 6.05, 10], [24.3, 7.62, 6.5], 'ladrillo', LAD);
  for (let x = 23.3; x < 24.45; x += 0.27, k++) nervio([x, 6.05, 2.7], [x, 7.7, 6.5], [0.085, 0, 0], k);
  caja(23.1, 24.45, 5.93, 6.07, 2.6, 3.05, 'metal', BLA);
  caja(23.5, 23.6, 0, 5.95, 2.9, 3.02, 'metal', 0xc9b99c);

  // ---------- low annex ----------
  inclinado(24.3, 27.55, 4.12, 4.2, 5.65, 7.5, 'liso', TEJ);
  inclinado(24.3, 27.55, 4.12, 10.8, 5.65, 7.5, 'liso', TEJ);
  tri([27.4, 4.15, 4.5], [27.4, 4.15, 10.5], [27.4, 5.6, 7.5], 'ladrillo', LAD);
  for (let x = 24.45; x < 27.5; x += 0.27, k++) nervio([x, 4.12, 4.2], [x, 5.65, 7.5], [0.085, 0, 0], k);
  caja(24.3, 27.55, 5.58, 5.76, 7.4, 7.6, 'liso', 0x8f4a38);
  caja(24.3, 27.5, 4.0, 4.14, 4.1, 4.55, 'metal', BLA);
  ventana('frente', 24.6, 25.9, 3.15, 3.75, 4.5, {vidrio: VID, marco: BLA, nx: 4, ny: 1});
  vent('frente', 25.2, 26.6, 0.95, 2.4, 4.5, 2, 2, 3);

  // ---------- rear wing ----------
  cuad([4.8, 5.62, 14.1], [8.45, 8.1, 14.1], [8.45, 8.1, 7.9], [4.8, 5.62, 7.9], 'liso', TEJ);
  cuad([12.1, 5.62, 14.1], [8.45, 8.1, 14.1], [8.45, 8.1, 7.9], [12.1, 5.62, 7.9], 'liso', TEJ);
  tri([5, 5.7, 14], [11.9, 5.7, 14], [8.45, 8.05, 14], 'ladrillo', LAD);
  caja(8.35, 8.55, 8.02, 8.2, 8, 14.1, 'liso', 0x8f4a38);
  for (const y of [0.95, 3.7]) {
    vent('fondo', 6.0, 7.6, y, y + 1.55, 13.9 + 0.1 - 0.02, 2, 2, 4);
    vent('fondo', 9.3, 10.9, y, y + 1.55, 13.98, 2, 2, 4);
    vent('fondo', 13.6, 15.4, y, y + 1.6, 10.8, 2, 2, 4);
    vent('fondo', 17.2, 19.0, y, y + 1.6, 10.8, 2, 2, 4);
    vent('fondo', 20.6, 21.9, y, y + 1.6, 10.8, 2, 2, 4);
    vent('fondo', 1.5, 3.1, y, y + 1.6, 9, 2, 2, 4);
    vent('der', 11.7, 13.1, y, y + 1.55, 11.9, 2, 2, 4);
  }
  // right-hand side windows
  vent('der', 6.6, 8.2, 0.95, 2.5, 27.4, 2, 2, 3);
  vent('der', 1.7, 2.6, 3.75, 5.4, 23.1, 1, 2, 4);

  // ---------- chimney ----------
  caja(14.1, 14.75, 8, 10.15, 6.7, 7.3, 'ladrillo', LAD);
  caja(14.03, 14.82, 10.05, 10.2, 6.63, 7.37, 'concreto', PIE);
  caja(14.27, 14.58, 10.2, 10.55, 6.85, 7.15, 'liso', 0xb0694e);
}
