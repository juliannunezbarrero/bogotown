export const medidas = { ancho: 57.8, fondo: 30.2, alto: 50 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xc3c5c8, BL2 = 0xb2b5b9, JUN = 0x92969b, GRIS = 0x6c7072, SOF = 0x85898d;
  const ROWS = 10, Y0 = 8.2, BANDA = 1.9, PISO = 3.6, VH = PISO - BANDA, TOP = 46.8, ROOF = 46;
  const yv = j => Y0 + BANDA + j * PISO; // sill of window row j

  // ---------- curved facade path, from the left end to the right corner ----------
  const J = [0.14, 25.07], I = [10.4, 7.9], H = [17.65, 2.0], G = [24.6, 0.05], F = [50.3, 0.05];
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const pts = [J];
  const curva = (a, c, b, first) => {
    for (let k = first ? 0 : 1; k <= 4; k++) {
      const t = k / 4;
      pts.push(mix(mix(a, c, t), mix(c, b, t), t));
    }
  };
  const mIH = mix(I, H, 0.5), mHG = mix(H, G, 0.5);
  curva(mix(J, I, 0.7), I, mIH, true);
  curva(mIH, H, mHG, false);
  curva(mHG, G, [28.6, 0.05], false);
  pts.push(F);
  const n = pts.length, S = [0], sn = [], vn = [];
  for (let k = 1; k < n; k++) {
    const dx = pts[k][0] - pts[k - 1][0], dz = pts[k][1] - pts[k - 1][1], l = Math.hypot(dx, dz);
    S.push(S[k - 1] + l);
    sn.push([-dz / l, dx / l]);
  }
  for (let k = 0; k < n; k++) {
    const a = sn[Math.max(0, k - 1)], b = sn[Math.min(n - 2, k)];
    const x = a[0] + b[0], z = a[1] + b[1], l = Math.hypot(x, z);
    vn.push([x / l, z / l]);
  }
  const L = S[n - 1];
  const at = (s, d) => { // point at arc length s, d metres inwards
    let k = 0;
    while (k < n - 2 && s > S[k + 1]) k++;
    const t = (s - S[k]) / (S[k + 1] - S[k]);
    const p = mix(pts[k], pts[k + 1], t), q = mix(vn[k], vn[k + 1], t);
    return [p[0] + q[0] * d, p[1] + q[1] * d];
  };
  const placa = (s0, s1, y0, y1, d, m, c) => {
    const a = at(s0, d), b = at(s1, d);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  };
  const cortes = (s0, s1) => {
    const r = [s0];
    for (let k = 0; k < n; k++) if (S[k] > s0 + 0.01 && S[k] < s1 - 0.01) r.push(S[k]);
    r.push(s1);
    return r;
  };
  const muro = (s0, s1, y0, y1, d, m, c) => {
    const r = cortes(s0, s1);
    for (let k = 1; k < r.length; k++) placa(r[k - 1], r[k], y0, y1, d, m, c);
  };
  const repisa = (s0, s1, y, d0, d1, c) => {
    const r = cortes(s0, s1);
    for (let k = 1; k < r.length; k++) {
      const a = at(r[k - 1], d0), b = at(r[k], d0), e = at(r[k], d1), f = at(r[k - 1], d1);
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [e[0], y, e[1]], [f[0], y, f[1]], 'liso', c);
    }
  };
  const canto = (s, y0, y1, d0, d1, c) => {
    const a = at(s, d0), b = at(s, d1);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', c);
  };

  // ---------- main volumes ----------
  caja(24.6, 50.0, 0, ROOF, 1.6, 29.6, 'liso', BL2);
  caja(24.8, 50.0, 45.6, ROOF, 0.4, 1.6, 'liso', BL2);
  caja(50.0, 54.0, 0, 46.2, 7.4, 29.6, 'liso', BL2);
  caja(54.0, 57.5, 0, 46.8, 14, 29.6, 'liso', BL);
  caja(54.0, 55.9, 0, 49.2, 7.05, 14, 'liso', BL);
  caja(55.9, 57.5, 0, 49.7, 8.0, 16, 'liso', BL);

  // ---------- horizontal bands of the curved facade ----------
  const SG = 13; // right end of the big glass box on the left
  for (let j = 0; j <= ROWS; j++) {
    const y0 = Y0 + j * PISO, y1 = j === ROWS ? TOP : y0 + BANDA;
    const s0 = (j >= 1 && j <= 3) ? SG : 0;
    muro(s0, L, y0, y1, 0, 'liso', BL);
    if (j > 0) repisa(s0, L, y0, 0, 0.25, SOF);
    repisa(s0, L, y1, 0, j === ROWS ? 0.35 : 0.25, BL2);
    for (let s = L - 4.28; s > s0 + 0.5; s -= 4.28) placa(s - 0.02, s + 0.02, y0, y1, -0.02, 'liso', JUN);
  }
  muro(0, L, ROOF - 0.1, TOP, 0.35, 'liso', BL2);
  repisa(0, L, Y0, 0, 1.7, SOF);

  // ---------- window strips with vertical louvres ----------
  for (let j = 0; j < ROWS; j++) {
    const y0 = yv(j), y1 = y0 + VH;
    const s0 = j < 4 ? SG : 2.2, s1 = j === 9 ? L - 1 : L - 0.25;
    const np = Math.round((s1 - s0) / 1.42), w = (s1 - s0) / np;
    for (let i = 0; i < np; i++) {
      const a = s0 + i * w, b = a + w;
      const g = Math.floor((i + j) / 2);
      const h = (g * 37 + j * 53 + ((i * (j + 3)) % 11) * 5) % 10;
      if (h < 3) {
        placa(a, b, y0, y1, 0.2, 'liso', h === 1 ? 0xa3a6a9 : 0xb0b2b4);
        placa(b - 0.05, b, y0, y1, 0.17, 'liso', 0x85898d);
      } else {
        placa(a, b, y0, y1, 0.25, 'vidrio', h < 7 ? 0x596167 : (h === 9 ? 0x354853 : 0x272e34));
        const ns = h === 9 ? 2 : 3;
        for (let k = 0; k < ns; k++) {
          const c = a + (k + 0.5) * w / ns, t = h < 7 ? 0.09 : 0.045;
          placa(c - t, c + t, y0, y1, 0.12, 'liso', h < 7 ? 0xb4b7b9 : 0x9da1a5);
        }
      }
    }
    canto(s0, y0, y1, 0, 0.25, BL2);
    if (j >= 4) placa(0, 2.2, y0, y1, 0, 'liso', BL);
  }

  // ---------- big glass box and dark cladding at the left end ----------
  const gy0 = yv(0), gy1 = yv(3) + VH;
  for (let r = 0; r < 7; r++) {
    const a = gy0 + (gy1 - gy0) * r / 7, b = gy0 + (gy1 - gy0) * (r + 1) / 7;
    for (let i = 0; i < 5; i++) {
      placa(1.6 + i * 2.28, 1.6 + (i + 1) * 2.28, a, b, 0.14, 'vidrio',
        [0x3f7189, 0x5a8fa6, 0x34607a][(r * 2 + (i * r) % 3) % 3]);
    }
    placa(1.6, SG, a, a + 0.09, 0.08, 'metal', 0xc5cdd2);
  }
  for (let i = 1; i < 5; i++) placa(1.57 + i * 2.28, 1.63 + i * 2.28, gy0, gy1, 0.1, 'metal', 0x9fb0b8);
  placa(0, 1.6, gy0, gy1, 0.02, 'liso', GRIS);
  placa(1.6, 5.6, 19.6, gy1, 0.02, 'liso', GRIS);
  for (let y = 11.5; y < gy1; y += 1.4) placa(0, y > 19.6 ? 5.6 : 1.6, y, y + 0.04, 0, 'liso', 0x55595b);
  canto(SG, gy0, gy1, 0, 0.25, BL2);

  // ---------- recessed double-height glass base ----------
  const sB = L - 5.3, nb = 22, wb = (sB - 1.5) / nb;
  const yb = [0, 2.8, 4.3, 5.7, 7.1, 8.2];
  for (let i = 0; i < nb; i++) {
    const a = 1.5 + i * wb, b = a + wb;
    for (let r = 0; r < 5; r++) {
      const c = r === 0 ? 0x2f5b70 : r === 4 ? 0x2c4452
        : [0x5b9ab4, 0x477f98, 0x6aa6bd, 0x39687e][(i * 3 + r * 5 + (i * r) % 3) % 4];
      placa(a, b, yb[r], yb[r + 1], 1.2, 'vidrio', c);
      if (r > 0) placa(a, b, yb[r] - 0.05, yb[r] + 0.05, 1.12, 'metal', 0xc6d0d4);
    }
    placa(a - 0.04, a + 0.04, 0, Y0, 1.15, 'metal', 0x55707d);
  }
  placa(0, 1.5, 0, Y0, 0.3, 'liso', BL2);
  canto(1.5, 0, Y0, 0.3, 1.25, BL2);
  caja(45, 50.0, 0, Y0, 0.9, 3.3, 'liso', BL2);
  for (let y = 1.4; y < 8; y += 1.4) pano('frente', 45, 50, y, y + 0.03, 0.88, 'liso', JUN);
  pano('frente', 47.5, 47.54, 0, Y0, 0.88, 'liso', JUN);
  // entrance doors and low canopies on the front
  ventana('frente', 31.5, 34.5, 0, 2.6, 1.24, {vidrio: 0x24404e, marco: 0xb9c2c6, nx: 2, ny: 1});
  ventana('frente', 39.5, 42.5, 0, 2.6, 1.24, {vidrio: 0x24404e, marco: 0xb9c2c6, nx: 2, ny: 1});
  for (const x of [29, 37]) {
    inclinado(x, x + 7.6, 2.75, 0.1, 3.05, 1.26, 'metal', 0x54595d);
    caja(x, x + 7.6, 2.62, 2.76, 0.08, 0.16, 'metal', 0xbfc4c7);
    caja(x, x + 0.1, 0, 2.7, 0.08, 0.18, 'metal', 0x8b9094);
    caja(x + 7.5, x + 7.6, 0, 2.7, 0.08, 0.18, 'metal', 0x8b9094);
  }

  // ---------- right return of the front body ----------
  caja(49.4, 50.3, 0, TOP, 3.2, 7.4, 'liso', BL2);
  for (let j = 0; j <= ROWS; j++) {
    const y0 = Y0 + j * PISO, y1 = j === ROWS ? TOP : y0 + BANDA;
    caja(48.5, 50.3, y0, y1, 0.07, 3.2, 'liso', BL);
    if (j < 9) {
      const a = y1, b = y1 + VH, dark = j % 3 === 1;
      pano('der', 0.25, 3.2, a, b, 50.05, 'vidrio', dark ? 0x2c343a : 0x596167);
      for (let k = 0; k < 6; k++) {
        const z = 0.4 + k * 0.48;
        pano('der', z, z + (dark ? 0.08 : 0.2), a, b, 50.16, 'liso', 0xb4b7b9);
      }
    } else if (j === 9) caja(49.3, 50.3, y1, y1 + VH, 0.07, 3.2, 'liso', BL);
    pano('der', 3.2, 7.1, y0, y0 + 0.03, 50.32, 'liso', JUN);
  }

  // ---------- glazed staircase ----------
  for (let k = 0; k < 13; k++) {
    const a = k === 0 ? 0 : 1 + k * PISO - PISO + 2, b = Math.min(46.2, 3 + k * PISO);
    ventana('frente', 50.3, 54, a, b, 7.38, {vidrio: k % 2 ? 0x2f5d6c : 0x3b7082, marco: 0x8fb0b8, nx: 1, ny: 2});
    const m = (a + b) / 2;
    cuad([50.6, m, 7.31], [53.6, a + 0.15, 7.31], [53.6, a + 0.4, 7.31], [50.6, m + 0.25, 7.31], 'metal', 0x89a5ad);
    cuad([50.6, m, 7.31], [53.6, b - 0.4, 7.31], [53.6, b - 0.15, 7.31], [50.6, m + 0.25, 7.31], 'metal', 0x6f8f99);
  }

  // ---------- panelled tower: joints, slit windows, bridge connection ----------
  for (let y = 1.8; y < 49; y += 1.8) {
    pano('frente', 54, 55.9, y, y + 0.03, 7.03, 'liso', JUN);
    pano('frente', 55.9, 57.5, y, y + 0.03, 7.98, 'liso', JUN);
    pano('der', 8, y < 46.7 ? 29.6 : 16, y, y + 0.03, 57.52, 'liso', JUN);
  }
  for (const z of [11, 14, 17, 20, 26]) pano('der', z, z + 0.03, 0, 46.7, 57.52, 'liso', JUN);
  for (let j = 0; j < 9; j++) {
    ventana('der', 21.6, 23.2, yv(j) + 1, yv(j) + 1 + PISO - 0.25, 57.52,
      {vidrio: j % 3 === 1 ? 0x2c5a86 : 0x4a7f9e, marco: 0x9aa9b0, nx: 1, ny: 2});
  }
  caja(57.4, 57.7, 4.4, 8.2, 24, 28.4, 'liso', BL2);
  pano('der', 24.5, 27.9, 5.6, 7.2, 57.72, 'vidrio', 0x3d5661);
  ventana('der', 18, 19.2, 0, 2.3, 57.52, {vidrio: 0x2a3940, marco: 0x7d8387});

  // ---------- left wing: end wall, courtyard walls, roof ----------
  const K = [8.85, 30.08], LL = [12.9, 23.2], M = [8.2, 20.2], N = [15.3, 8.9], A = [24.6, 4.6];
  const pared = (p, q, y0, y1, m, c) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], m, c);
  pared(J, K, 0, gy0, 'liso', BL2);
  pared(J, K, gy0, gy1, 'liso', GRIS);
  pared(J, K, gy1, TOP, 'liso', BL);
  const Jo = [J[0] - 0.02, J[1] + 0.035], Ko = [K[0] - 0.02, K[1] + 0.035];
  for (let y = 1.8; y < 46; y += 1.8) pared(Jo, Ko, y, y + 0.04, 'liso', y > gy0 && y < gy1 ? 0x55595b : JUN);
  for (const t of [0.33, 0.66]) pared(mix(Jo, Ko, t), mix(Jo, Ko, t + 0.005), 0, TOP, 'liso', JUN);
  pared(LL, M, 0, TOP, 'liso', BL2);
  for (const [p, q] of [[K, LL], [M, N], [N, A]]) {
    pared(p, q, 0, yv(0), 'liso', BL2);
    for (let j = 0; j < ROWS; j++) {
      const a = yv(j), b = a + VH, u = mix(p, q, 0.1), v = mix(p, q, 0.9);
      pared(p, u, a, b, 'liso', BL2);
      pared(u, v, a, b, 'vidrio', 0x46525a);
      pared(v, q, a, b, 'liso', BL2);
      pared(p, q, b, j === 9 ? TOP : b + BANDA, 'liso', BL);
    }
  }
  const RC = 0x8f9190, ry = ROOF - 0.05;
  const sP = 8.4, P = at(sP, 0.02);
  cuad([J[0], ry, J[1]], [K[0], ry, K[1]], [LL[0], ry, LL[1]], [P[0], ry, P[1]], 'concreto', RC);
  const rr = cortes(sP, S[n - 2]), tot = S[n - 2] - sP;
  const interior = t => t < 0.56 ? mix(M, N, t / 0.56) : mix(N, A, (t - 0.56) / 0.44);
  for (let k = 1; k < rr.length; k++) {
    const a = at(rr[k - 1], 0.02), b = at(rr[k], 0.02);
    const c = interior((rr[k] - sP) / tot), d = interior((rr[k - 1] - sP) / tot);
    cuad([a[0], ry, a[1]], [b[0], ry, b[1]], [c[0], ry, c[1]], [d[0], ry, d[1]], 'concreto', RC);
  }

  // ---------- back and inner-left facades ----------
  for (let j = 0; j < ROWS; j++) {
    const o = {vidrio: j % 3 === 1 ? 0x38444c : 0x4d5a62, marco: 0xa9adb0, nx: 8, ny: 1};
    ventana('fondo', 26, 49, yv(j), yv(j) + VH, 29.62, o);
    ventana('izq', 6.5, 28, yv(j), yv(j) + VH, 24.58, o);
    pano('fondo', 24.6, 57.5, yv(j) - BANDA, yv(j) - BANDA + 0.04, 29.63, 'liso', JUN);
  }
  ventana('fondo', 27, 48, 0.8, 3.4, 29.62, {vidrio: 0x3d6b80, marco: 0xa9adb0, nx: 8, ny: 1});
  ventana('fondo', 27, 48, 4.6, 7.2, 29.62, {vidrio: 0x3d6b80, marco: 0xa9adb0, nx: 8, ny: 1});
  ventana('fondo', 51.5, 53.5, 0, 2.5, 29.62, {vidrio: 0x2a3940, marco: 0x7d8387, nx: 2, ny: 1});

  // ---------- roof ----------
  techo(24.9, 49.9, 1.7, 29.3, ROOF + 0.03, 'concreto', RC);
  techo(50.3, 53.9, 7.7, 29.3, 46.23, 'concreto', RC);
  techo(54.2, 57.3, 16.2, 29.3, 46.83, 'concreto', RC);
  caja(24.6, 54, ROOF, TOP, 29.3, 29.6, 'liso', BL2);
  caja(24.6, 24.9, ROOF, TOP, 4.6, 29.3, 'liso', BL2);
  caja(27, 38, ROOF, 48.9, 9, 19, 'liso', BL);
  caja(28.5, 33, 48.9, 49.6, 11, 17, 'liso', BL2);
  pano('frente', 27, 38, 47.4, 47.45, 8.98, 'liso', JUN);
  caja(40.5, 46.5, ROOF, 48, 12, 21, 'liso', BL2);
  baranda('frente', 40.5, 46.5, 48, 12.1, {alto: 1, color: 0x7b8084, cada: 0.6});
  for (let k = 0; k < 4; k++) {
    caja(28 + k * 4.5, 31 + k * 4.5, ROOF, 47.3, 22.5, 25, 'metal', 0x9ba0a3);
  }
  caja(37.4, 37.48, 48.9, 50, 9.4, 9.48, 'metal', 0x777b7e);
  caja(51.8, 51.88, 46.2, 49.4, 10, 10.08, 'metal', 0x777b7e);

  // ---------- raised blue lettering following the curve ----------
  const Oo = [0.28, 0, 0.72, 0, 1, 0.3, 1, 0.7, 0.72, 1, 0.28, 1, 0, 0.7, 0, 0.3, 0.28, 0];
  const LET = {
    C: [[1, 0.82, 0.7, 1, 0.28, 1, 0, 0.7, 0, 0.3, 0.28, 0, 0.7, 0, 1, 0.18]],
    O: [Oo],
    N: [[0, 0, 0, 1, 1, 0, 1, 1]],
    S: [[0.95, 0.85, 0.65, 1, 0.2, 1, 0.05, 0.72, 0.9, 0.32, 0.75, 0, 0.3, 0, 0, 0.15]],
    U: [[0, 1, 0, 0.25, 0.3, 0, 0.7, 0, 1, 0.25, 1, 1]],
    L: [[0, 1, 0, 0, 0.9, 0]],
    T: [[0, 1, 1, 1], [0.5, 1, 0.5, 0]],
    R: [[0, 0, 0, 1, 0.7, 1, 0.9, 0.75, 0.7, 0.5, 0, 0.5], [0.45, 0.5, 1, 0]],
    I: [[0.5, 0, 0.5, 1]],
    '1': [[0.5, 0, 0.5, 1], [0.45, 1.12, 0.75, 1.3]],
    A: [[0, 0, 0.5, 1, 1, 0], [0.2, 0.36, 0.8, 0.36]],
    V: [[0, 1, 0.5, 0, 1, 1]],
    E: [[0.9, 1, 0, 1, 0, 0, 0.9, 0], [0, 0.5, 0.7, 0.5]],
    M: [[0, 0, 0.1, 1, 0.5, 0.25, 0.9, 1, 1, 0]],
    B: [[0, 0, 0, 1, 0.7, 1, 0.85, 0.75, 0.7, 0.53, 0, 0.53], [0.7, 0.53, 1, 0.27, 0.75, 0, 0, 0]]
  };
  const texto = 'CONSULTORIOS CL1NICA UNIVERSITARIA COLOMBIA';
  const paso = 1.01, sIni = L - 14.8 - texto.length * paso;
  for (let q = 0; q < texto.length; q++) {
    const ch = texto[q];
    if (ch === ' ') continue;
    const cap = q === 0 || texto[q - 1] === ' ';
    const w = cap ? 0.8 : 0.68, h = cap ? 1.4 : 1.1, s = sIni + q * paso, yb0 = 44.85, g = 0.085;
    for (const tr of LET[ch]) {
      for (let k = 0; k + 3 < tr.length; k += 2) {
        const u0 = tr[k] * w, v0 = tr[k + 1] * h, u1 = tr[k + 2] * w, v1 = tr[k + 3] * h;
        const l = Math.hypot(u1 - u0, v1 - v0), ex = (u1 - u0) / l, ey = (v1 - v0) / l;
        const px = -ey * g, py = ex * g;
        const pt = (u, v) => { const a = at(s + u, -0.07); return [a[0], yb0 + v, a[1]]; };
        cuad(pt(u0 + px, v0 + py), pt(u1 + px, v1 + py), pt(u1 - px, v1 - py), pt(u0 - px, v0 - py), 'liso', 0x27508c);
      }
    }
  }
}
