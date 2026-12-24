export const medidas = { ancho: 10.8, fondo: 11.0, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Octagonal pavilion: clay-tile pyramid roof over a recessed timber and brick body
  const O = [[7.7,0],[2.9,0.1],[0,3.1],[0,7.9],[3,10.9],[7.4,11],[10.8,7.8],[10.8,3]];
  const I = [[7.25,1],[3.35,1],[0.95,3.5],[0.95,7.55],[3.4,10],[7.2,10],[9.85,7.45],[9.85,3.4]];
  const C = [5.4, 5.5];
  const yE = 2.68, yA = 5.85;
  const madera = 0x4a2e24, maderaOsc = 0x33221c, ladrillo = 0xa5654c, vidrio = 0x2a2c2b;
  const tejas = [0x9a6650, 0x8a5a48, 0xa87058, 0x7d5546, 0x94604a, 0x6d5148, 0xb07c62, 0x9f6a52, 0x865c4c, 0xa36a50, 0x75564a];
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

  // Dark inner core
  caja(3.45, 7.15, 0, 2.62, 1.12, 9.88, 'liso', 0x211b18);
  caja(1.07, 9.73, 0, 2.62, 3.6, 7.35, 'liso', 0x211b18);

  // Body
  const caras = { 0: ['frente', 3.35, 7.25, 1], 2: ['izq', 3.5, 7.55, 0.95], 4: ['fondo', 3.4, 7.2, 10], 6: ['der', 3.4, 7.45, 9.85] };
  for (let k = 0; k < 8; k++) {
    const a = I[k], b = I[(k + 1) % 8];
    const muro = (p, q, y0, y1, mat, col) =>
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
    muro(a, b, 0, 0.85, 'ladrillo', ladrillo);
    muro(a, b, 2.25, 2.64, 'liso', madera);
    if (caras[k]) {
      const f = caras[k], n = 3, w = (f[2] - f[1]) / n;
      for (let i = 0; i < n; i++) {
        ventana(f[0], f[1] + i * w, f[1] + (i + 1) * w, 0.85, 2.25, f[3], { vidrio: vidrio, marco: madera, grosor: 0.08, nx: 3, ny: 1 });
      }
    } else {
      muro(a, b, 0.85, 2.25, 'vidrio', vidrio);
    }
    // Timber posts
    for (let i = 0; i < 3; i++) {
      const p = mix(a, b, i / 3), h = i === 0 ? 0.11 : 0.075;
      caja(p[0] - h, p[0] + h, 0, 2.63, p[1] - h, p[1] + h, 'liso', i === 0 ? madera : 0x57372b);
    }
    // Thin intermediate bars and sill on the oblique sides
    if (!caras[k]) {
      for (let i = 0; i < 9; i++) {
        if (i % 3 === 0) continue;
        const p = mix(a, b, i / 9);
        caja(p[0] - 0.03, p[0] + 0.03, 0.8, 2.3, p[1] - 0.03, p[1] + 0.03, 'liso', madera);
      }
    }
  }
  // Rear timber door
  caja(4.72, 5.88, 0, 2.2, 9.95, 10.09, 'liso', madera);
  pano('fondo', 4.8, 5.28, 0.05, 2.12, 10.1, 'liso', 0x6a4433);
  pano('fondo', 5.32, 5.8, 0.05, 2.12, 10.1, 'liso', 0x6a4433);

  // Roof
  const N = 14, paso = 0.3;
  for (let k = 0; k < 8; k++) {
    const A = O[k], B = O[(k + 1) % 8], a = I[k], b = I[(k + 1) % 8];
    // Soffit, fascia and rafters
    cuad([A[0], 2.62, A[1]], [B[0], 2.62, B[1]], [b[0], 2.62, b[1]], [a[0], 2.62, a[1]], 'liso', maderaOsc);
    cuad([A[0], 2.52, A[1]], [B[0], 2.52, B[1]], [B[0], 2.7, B[1]], [A[0], 2.7, A[1]], 'liso', madera);
    for (let i = 0; i < 8; i++) {
      const p = mix(A, B, i / 8), q = mix(a, b, i / 8);
      cuad([p[0], 2.5, p[1]], [q[0], 2.5, q[1]], [q[0], 2.64, q[1]], [p[0], 2.64, p[1]], 'liso', 0x5a3a2d);
    }
    // Continuous base slope
    const At = mix(A, C, 0.985), Bt = mix(B, C, 0.985), yt = yE + (yA - yE) * 0.985;
    cuad([A[0], yE, A[1]], [B[0], yE, B[1]], [Bt[0], yt, Bt[1]], [At[0], yt, At[1]], 'liso', 0x70483a);

    // Barrel tiles laid in overlapping courses
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L;
    const s0 = (C[0] - A[0]) * ux + (C[1] - A[1]) * uz;
    const dx = C[0] - A[0] - ux * s0, dz = C[1] - A[1] - uz * s0;
    const cols = Math.round(L / paso), w = L / cols;
    const lim = (s, t) => Math.max(s0 * t, Math.min(L - (L - s0) * t, s));
    const P = (s, t, h) => {
      const c = lim(s, t);
      return [A[0] + ux * c + dx * t, yE + (yA - yE) * t + h, A[1] + uz * c + dz * t];
    };
    for (let j = 0; j < N; j++) {
      const t0 = j / N, t1 = Math.min(0.985, (j + 1) / N);
      for (let i = 0; i < cols; i++) {
        const l = i * w, m = l + w / 2, r = l + w;
        const col = tejas[(i * 7 + j * 5 + k * 3 + ((i * j) % 4)) % tejas.length];
        if (lim(m, t0) - lim(l, t0) > 0.02)
          cuad(P(l, t0, 0.035), P(m, t0, 0.115), P(m, t1, 0.08), P(l, t1, 0.005), 'liso', col);
        if (lim(r, t0) - lim(m, t0) > 0.02)
          cuad(P(r, t0, 0.035), P(m, t0, 0.115), P(m, t1, 0.08), P(r, t1, 0.005), 'liso', col);
      }
    }

    // Hip ridge caps
    const hl = Math.hypot(C[0] - A[0], C[1] - A[1]);
    const nx = -(C[1] - A[1]) / hl * 0.13, nz = (C[0] - A[0]) / hl * 0.13;
    const M = 12;
    for (let j = 0; j < M; j++) {
      const t0 = 0.03 + 0.95 * j / M, t1 = 0.03 + 0.95 * (j + 1) / M;
      const p = mix(A, C, t0), q = mix(A, C, t1);
      const y0 = yE + (yA - yE) * t0, y1 = yE + (yA - yE) * t1;
      const col = [0x7b6257, 0x8c6a5a, 0x6c574e][(j + k) % 3];
      for (let s = -1; s <= 1; s += 2) {
        cuad([p[0] + nx * s, y0 + 0.05, p[1] + nz * s], [p[0], y0 + 0.19, p[1]],
             [q[0], y1 + 0.15, q[1]], [q[0] + nx * s, y1 + 0.02, q[1] + nz * s], 'liso', col);
      }
    }
  }
  // Apex cap
  caja(C[0] - 0.2, C[0] + 0.2, 5.6, 5.93, C[1] - 0.2, C[1] + 0.2, 'liso', 0x7b5d50);
  caja(C[0] - 0.13, C[0] + 0.13, 5.9, 6.0, C[1] - 0.13, C[1] + 0.13, 'liso', 0x8c6a5a);
}
