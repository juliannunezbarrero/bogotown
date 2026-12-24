export const medidas = { ancho: 197.0, fondo: 94.4, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb08765, LAD2 = 0x94694f, FASCIA = 0x4b3533, BLANCO = 0xdddcd5;
  const VID = 0x6f8088, OSC = 0x343638, CONC = 0x99948a, CUB = 0x77736d, TUBO = 0x3b302e;

  // Prism over an even-sided convex outline, front edge listed left to right
  function prisma(pts, y0, y1, mat, col, tapa, colTapa){
    const n = pts.length;
    for (let i = 0; i < n; i++){
      const a = pts[i], b = pts[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    for (let i = 1; i + 2 < n; i += 2){
      const q = [pts[0], pts[i], pts[i + 1], pts[i + 2]];
      if (tapa) cuad(...q.map(v => [v[0], y1, v[1]]), 'concreto', colTapa || CUB);
      if (y0 > 0) cuad(...q.map(v => [v[0], y0, v[1]]), 'liso', 0xc9c6bd);
    }
  }
  // Brick body with a dark fascia and flat roof
  function volumen(pts, y0, y1, fascia){
    prisma(pts, y0, y1 - fascia, 'ladrillo', LAD, false);
    prisma(pts, y1 - fascia, y1, 'metal', FASCIA, true);
  }
  // Row of n windows on an oblique wall p -> q
  function fila(p, q, y0, y1, n, margen, hueco, mont){
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const P = (s, y, o) => [p[0] + ux * s + nx * o, y, p[1] + uz * s + nz * o];
    const rect = (s0, s1, a, b, o, mat, col) =>
      cuad(P(s0, a, o), P(s1, a, o), P(s1, b, o), P(s0, b, o), mat, col);
    const paso = (L - 2 * margen) / n;
    for (let i = 0; i < n; i++){
      const s0 = margen + i * paso + hueco / 2, s1 = margen + (i + 1) * paso - hueco / 2;
      rect(s0, s1, y0, y1, 0.03, 'liso', BLANCO);
      rect(s0 + 0.09, s1 - 0.09, y0 + 0.09, y1 - 0.09, 0.07, 'vidrio', VID);
      for (let k = 1; k <= mont; k++){
        const m = s0 + (s1 - s0) * k / (mont + 1);
        rect(m - 0.05, m + 0.05, y0 + 0.05, y1 - 0.05, 0.1, 'liso', BLANCO);
      }
    }
  }

  // ---------- 1. MAIN FOUR-STOREY BRICK BLOCK ----------
  const A = [[23, 0.5], [60, 0.5], [60, 18.2], [23, 0.9]];
  volumen(A, 3.6, 17.4, 1.2);
  // recessed ground floor
  prisma([[33, 4], [60, 4], [60, 18.2], [33, 5.6]], 0, 3.6, 'ladrillo', LAD2, false);
  caja(23.2, 27, 0, 3.6, 0.5, 1.0, 'ladrillo', LAD);
  caja(26.7, 33.1, 0, 3.6, 1.6, 2.6, 'ladrillo', LAD2);
  for (const x of [34.2, 42.1, 50.5, 59.4])
    caja(x, x + 0.5, 0, 3.6, 0.6, 1.1, 'concreto', CONC);
  for (const b of [[35, 41.6], [43, 50], [51.4, 58.8]])
    ventana('frente', b[0], b[1], 0.4, 3.1, 4, {vidrio: OSC, marco: 0x55504b, nx: 5, ny: 1});
  // concrete slab edge and fascia projection
  caja(23, 60, 3.45, 3.7, 0.38, 0.6, 'concreto', 0x6a5a50);
  caja(23, 60.1, 16.2, 17.4, 0.25, 0.55, 'metal', FASCIA);
  caja(23, 60.1, 17.3, 17.45, 0.2, 0.6, 'metal', 0x382725);
  // downpipes
  for (const x of [26.85, 59.45]){
    caja(x, x + 0.22, 3.6, 16.3, 0.3, 0.55, 'metal', TUBO);
    caja(x - 0.12, x + 0.34, 15.9, 16.3, 0.24, 0.55, 'metal', TUBO);
  }
  const bahias = [[27.2, 34.3], [34.6, 42.2], [42.6, 50.6], [51, 57.4]];
  const V = {vidrio: VID, marco: BLANCO};
  // white panel + glazing in each bay
  function franja(a0, a1, y0, y1, nx, panel){
    const c = a1 - panel;
    ventana('frente', a0, c, y0, y1, 0.5, {...V, nx, ny: 1});
    if (panel > 0) caja(c, a1, y0, y1, 0.43, 0.55, 'liso', BLANCO);
  }
  franja(23.4, 26.6, 15.2, 16.15, 2, 0);
  bahias.forEach((b, i) => {
    franja(b[0], i === 3 ? 59.2 : b[1], 15.2, 16.15, 3, 1.0);
    franja(b[0], b[1], 8.8, 10.5, 6, 0);
    franja(b[0], b[1], 5.2, 6.6, 5, i % 2 ? 0 : 1.2);
    // pale blinds in some panes
    const w = (b[1] - b[0]) / 6;
    for (let k = 0; k < 6; k++)
      if ((k + i) % 3 === 0 || i === 0)
        pano('frente', b[0] + k * w + 0.12, b[0] + (k + 1) * w - 0.12, 9.5, 10.4, 0.46, 'liso', 0xc4c8c5);
    caja(b[0] - 0.05, b[1] + 0.05, 8.68, 8.8, 0.38, 0.55, 'concreto', 0xb9b2a5);
    caja(b[0] - 0.05, b[1] + 0.05, 5.08, 5.2, 0.38, 0.55, 'concreto', 0xb9b2a5);
  });
  franja(27.2, 34.3, 12.7, 14.3, 4, 0.7);
  // oblique rear of the main block
  for (const y of [5.2, 8.8, 12.4]) fila(A[2], A[3], y, y + 1.5, 6, 2, 0.8, 2);

  // ---------- 2. ENTRANCE WING ----------
  const wing = (z, x1) => [[60, z], [x1, z], [92.6, 22], [80, 22], [67.2, 21.9], [60, 18.2]];
  prisma(wing(2, 96.2), 0, 7.2, 'ladrillo', LAD2, true, 0xaaa59b);
  prisma(wing(6, 95.4), 7.2, 10.5, 'ladrillo', LAD, false);
  volumen(wing(2, 96.2), 10.5, 17.4, 1.2);
  // planted retaining terrace at the foot
  caja(64.5, 96.2, 0, 3.6, 0.5, 2.1, 'concreto', 0x8b8374);
  techo(64.6, 96.1, 0.6, 2, 3.63, 'liso', 0x5f7a3a);
  // white low window box
  caja(60.4, 64.3, 3.9, 5.7, 1.3, 2.1, 'liso', BLANCO);
  ventana('frente', 60.7, 64, 4.2, 5.4, 1.3, {...V, nx: 3, ny: 1});
  // porch slab, white beam, fascia
  caja(60, 96.2, 7.0, 7.3, 1.7, 2.2, 'concreto', 0xb5b0a6);
  caja(60, 96.2, 10.4, 11.0, 1.5, 2.2, 'liso', 0xe6e5df);
  caja(60, 96.2, 16.2, 17.4, 1.75, 2.05, 'metal', FASCIA);
  caja(60, 96.2, 17.3, 17.45, 1.7, 2.1, 'metal', 0x382725);
  // two window bands
  rejilla(60.3, 96, 0, 1, 4, 1, (a0, a1, b0, b1, i) => {
    ventana('frente', a0 + 0.15, a1 - 0.15, 15.0, 16.1, 2, {...V, nx: 4, ny: 1});
    ventana('frente', a0 + 0.15, a1 - 0.15, 12.2, 14.3, 2, {...V, nx: 5, ny: 1});
    caja(a0 + 0.1, a1 - 0.1, 12.06, 12.2, 1.86, 2.05, 'concreto', 0xb9b2a5);
    if (i > 0) caja(a0 - 0.1, a0 + 0.1, 11, 16.3, 1.82, 2.05, 'metal', TUBO);
  }, {margenX: 0, margenY: 0});
  // portico columns and beams
  for (const x of [69.2, 78.1, 87, 95.2]){
    caja(x - 0.25, x + 0.25, 7.2, 10.5, 2.1, 2.6, 'liso', 0xe6e5df);
    caja(x - 0.2, x + 0.2, 10.0, 10.5, 2.5, 6.05, 'liso', 0xe6e5df);
  }
  // recessed entrance level
  ventana('frente', 61.5, 67.5, 9.4, 10.3, 6, {...V, nx: 3, ny: 1});
  for (const b of [[69.5, 77.6], [87.4, 94.8]])
    ventana('frente', b[0], b[1], 7.5, 10.0, 6, {vidrio: 0x46525a, marco: BLANCO, nx: 6, ny: 2});
  ventana('frente', 78.5, 80.9, 7.5, 10.0, 6, {vidrio: 0x46525a, marco: BLANCO, nx: 2, ny: 2});
  ventana('frente', 84.2, 86.6, 7.5, 10.0, 6, {vidrio: 0x46525a, marco: BLANCO, nx: 2, ny: 2});
  // main doors
  caja(81, 84.1, 9.7, 9.95, 5.2, 6.05, 'liso', 0xe6e5df);
  ventana('frente', 81.2, 83.9, 7.25, 9.65, 6, {vidrio: 0x30383d, marco: 0x5a2f2a, grosor: 0.12, nx: 4, ny: 1});
  // side and rear windows
  for (const y of [12.2, 15.0]){
    const h = y > 14 ? 1.1 : 2.0;
    fila([96.2, 2], [92.6, 22], y, y + h, 4, 0.8, 0.4, 3);
    fila([67.2, 21.9], [60, 18.2], y, y + h, 2, 0.6, 0.4, 2);
  }
  fila([95.4, 6], [92.6, 22], 7.8, 10.0, 3, 0.8, 0.8, 3);
  fila([96.2, 2], [92.6, 22], 4.4, 6.2, 4, 0.8, 1.0, 2);

  // ---------- 3. CONNECTING WING ----------
  const C = [[68.9, 22], [92.6, 22], [87, 54], [70.7, 54]];
  volumen(C, 0, 14.4, 0.9);
  for (const y of [1.3, 4.9, 8.5, 11.6]){
    const h = y > 11 ? 1.4 : 1.7;
    fila(C[1], C[2], y, y + h, 6, 1, 0.6, 3);
    fila(C[3], C[0], y, y + h, 6, 1, 0.6, 3);
  }

  // ---------- 4. HINGE AND REAR LEFT WING ----------
  const H = [[70.7, 54], [87, 54], [87, 72.5], [74.8, 69.2]];
  volumen(H, 0, 14.4, 0.9);
  const I = [[0.4, 78.7], [70.7, 55.3], [74.8, 69.2], [5, 92.3]];
  volumen(I, 0, 11.4, 0.8);
  for (const y of [1.2, 4.7, 8.2]){
    fila(I[0], I[1], y, y + 1.7, 10, 1.5, 0.7, 3);
    fila(I[2], I[3], y, y + 1.7, 10, 1.5, 0.7, 3);
    fila(H[2], H[3], y, y + 1.7, 2, 0.8, 0.7, 3);
  }
  fila(I[3], I[0], 4.7, 6.4, 2, 3, 1.5, 1);
  fila(I[3], I[0], 8.2, 9.9, 2, 3, 1.5, 1);

  // ---------- 5. REAR RIGHT WING ----------
  const D = [[87, 55.4], [141, 71.7], [141, 87.6], [87, 72.5]];
  volumen(D, 0, 11.4, 0.8);
  for (const y of [1.2, 4.7, 8.2]){
    fila(D[0], D[1], y, y + 1.7, 8, 1.5, 0.7, 3);
    fila(D[2], D[3], y, y + 1.7, 8, 1.5, 0.7, 3);
  }

  // ---------- 6. EAST BLOCK ----------
  const E = [[141, 71.6], [147.1, 63.7], [170, 63.8], [196.3, 63.9], [163.7, 94], [141, 87.6]];
  volumen(E, 0, 10.8, 0.9);
  for (const y of [1.4, 4.7, 7.6]){
    fila([148, 63.7], E[3], y, y + 1.6, 7, 1.5, 0.8, 3);
    fila(E[3], E[4], y, y + 1.6, 6, 2, 0.8, 3);
    fila(E[4], E[5], y, y + 1.6, 3, 1.2, 0.8, 3);
  }

  // ---------- 7. FRONT RIGHT PAVILION ----------
  const F = [[130.5, 31.3], [167.3, 31.3], [147, 63.1], [141.2, 71]];
  volumen(F, 0, 8.2, 0.9);
  rejilla(131, 166.6, 0, 1, 5, 1, (a0, a1) => {
    ventana('frente', a0 + 0.4, a1 - 0.4, 0.9, 3.1, 31.3, {...V, nx: 5, ny: 1});
    ventana('frente', a0 + 0.4, a1 - 0.4, 4.7, 6.7, 31.3, {...V, nx: 5, ny: 1});
  }, {margenX: 0, margenY: 0});
  for (const y of [1.0, 4.7]){
    fila(F[1], F[2], y, y + 1.9, 5, 1.5, 0.9, 3);
    fila(F[3], F[0], y, y + 1.9, 5, 1.5, 0.9, 3);
  }

  // ---------- 8. ROOF ELEMENTS ----------
  caja(45.6, 47.2, 17.4, 18.5, 5, 6.6, 'liso', 0xe3e2dc);
  caja(37.2, 37.6, 17.4, 18.0, 3, 3.4, 'metal', 0x8d8d8a);
  caja(54, 55.2, 17.4, 18.1, 9, 10.2, 'metal', 0xa3a39f);
  caja(74, 78, 17.4, 18.5, 13, 17, 'concreto', 0xa8a297);
  caja(85, 86.4, 17.4, 18.2, 11, 12.4, 'metal', 0xa3a39f);
  caja(76, 81, 14.4, 16.6, 38, 43, 'ladrillo', LAD);
  caja(75.8, 81.2, 16.6, 16.8, 37.8, 43.2, 'concreto', CUB);
  for (let i = 0; i < 4; i++){
    caja(98 + i * 10, 100.4 + i * 10, 11.4, 12, 68 + i * 2.9, 70 + i * 2.9, 'metal', 0xa3a39f);
    caja(152 + i * 7, 155 + i * 7, 10.8, 11.3, 70, 76, 'vidrio', 0x8fa2aa);
  }
}
