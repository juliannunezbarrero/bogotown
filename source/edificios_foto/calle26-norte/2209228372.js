export const medidas = { ancho: 98.1, fondo: 58.2, alto: 10.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e6ea, OSCURO = 0x3b3432, JUNTA = 0x292423, LADR = 0xb0694a,
        BEIGE = 0xb5ae94, GRIS = 0x8d8d8a, VID = 0x55646c, NEGRO = 0x252526, ZOC = 0x5b5b59;

  // ---------- helpers for oblique walls ----------
  const P = (a, b, s, y, off) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    return [a[0] + dx / L * s + dz / L * off, y, a[1] + dz / L * s - dx / L * off];
  };
  const largo = (a, b) => Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1]));
  const placa = (a, b, s0, s1, y0, y1, off, mat, col) =>
    cuad(P(a, b, s0, y0, off), P(a, b, s1, y0, off), P(a, b, s1, y1, off), P(a, b, s0, y1, off), mat, col);
  const vent = (a, b, s0, s1, y0, y1, n) => {
    placa(a, b, s0 - 0.08, s1 + 0.08, y0 - 0.08, y1 + 0.08, 0.05, 'metal', NEGRO);
    placa(a, b, s0, s1, y0, y1, 0.09, 'vidrio', VID);
    for (let i = 1; i < n; i++) {
      const s = s0 + (s1 - s0) * i / n;
      placa(a, b, s - 0.03, s + 0.03, y0, y1, 0.12, 'metal', NEGRO);
    }
  };
  const filaVent = (a, b, paso, w, y0, y1, n) => {
    const L = largo(a, b), k = Math.max(1, Math.floor((L - 0.8) / paso)), c = L / k;
    for (let i = 0; i < k; i++) vent(a, b, c * (i + 0.5) - w / 2, c * (i + 0.5) + w / 2, y0, y1, n);
  };
  const prisma = (pts, bandas, techoY, colTecho) => {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], L = largo(a, b);
      for (const f of bandas) placa(a, b, 0, L, f[0], f[1], 0, f[2], f[3]);
      placa(a, b, 0, L, 0, 0.3, 0.03, 'concreto', ZOC);
      const top = bandas[bandas.length - 1][1];
      placa(a, b, 0, L, top - 0.15, top, 0.04, 'metal', 0x55504d);
    }
    for (let i = 1; i < pts.length - 1; i++) {
      const o = pts[0], b = pts[i], c = pts[i + 1];
      const m = [(b[0] + c[0]) / 2, techoY, (b[1] + c[1]) / 2];
      cuad([o[0], techoY, o[1]], [b[0], techoY, b[1]], m, [c[0], techoY, c[1]], 'concreto', colTecho);
    }
  };

  // ---------- left wing: brick and white end ----------
  const A = [[0.5, 0.7], [9, 1.9], [9, 54.7], [0.5, 57.4]];
  prisma(A, [[0, 3.3, 'liso', BLANCO], [3.3, 6.8, 'ladrillo', LADR]], 6.4, 0x85807a);
  filaVent(A[0], A[1], 2.7, 1.5, 1.0, 2.5, 2);
  filaVent(A[0], A[1], 2.7, 1.5, 4.2, 5.7, 2);
  filaVent(A[3], A[0], 4, 2.0, 1.0, 2.5, 2);
  filaVent(A[3], A[0], 4, 2.0, 4.2, 5.7, 2);
  filaVent(A[2], A[3], 2.8, 1.5, 1.0, 2.5, 2);
  filaVent(A[2], A[3], 2.8, 1.5, 4.2, 5.7, 2);

  // ---------- left wing: white ground floor, dark upper storey ----------
  const B = [[9, 1.9], [23.8, 4.0], [23.8, 48.6], [18, 48.9], [18, 51.8], [9, 54.7]];
  prisma(B, [[0, 3.4, 'liso', BLANCO], [3.4, 7.6, 'liso', OSCURO]], 7.2, 0x77736f);
  filaVent(B[0], B[1], 2.9, 2.1, 0.7, 2.7, 2);
  const LB = largo(B[0], B[1]);
  for (let i = 1; i < 6; i++) placa(B[0], B[1], LB * i / 6 - 0.025, LB * i / 6 + 0.025, 3.45, 7.4, 0.02, 'liso', JUNTA);
  placa(B[0], B[1], 0, LB, 5.45, 5.5, 0.02, 'liso', JUNTA);
  placa(B[0], B[1], 0, LB, 3.32, 3.5, 0.06, 'metal', GRIS);
  for (let i = 0; i < 3; i++) ventana('der', 5.2 + i * 3.7, 7.7 + i * 3.7, 0.7, 2.7, 23.8, {vidrio: VID, marco: NEGRO, nx: 2});
  filaVent(B[4], B[5], 3, 1.8, 0.9, 2.6, 2);
  filaVent(B[4], B[5], 3, 1.8, 4.4, 6.2, 2);

  // ---------- tall dark main volume ----------
  const mx0 = 23.8, mx1 = 50, mz0 = 16.5, mz1 = 41, H = 10;
  caja(mx0, mx1, 0, H, mz0, mz1, 'liso', OSCURO);
  techo(mx0, mx1, mz0, mz1, H + 0.01, 'concreto', 0x7b7875);
  caja(mx0, mx1, H, H + 0.3, mz0, mz0 + 0.25, 'liso', OSCURO);
  caja(mx0, mx1, H, H + 0.3, mz1 - 0.25, mz1, 'liso', OSCURO);
  caja(mx0, mx0 + 0.25, H, H + 0.3, mz0, mz1, 'liso', OSCURO);
  caja(mx1 - 0.25, mx1, H, H + 0.3, mz0, mz1, 'liso', GRIS);
  // front cladding joints
  for (let i = 1; i < 9; i++) {
    const x = mx0 + (mx1 - mx0) * i / 9;
    pano('frente', x - 0.03, x + 0.03, 3.4, H + 0.2, mz0 - 0.02, 'liso', JUNTA);
  }
  for (const y of [3.4, 5.6, 8.9]) pano('frente', mx0, mx1, y - 0.03, y + 0.03, mz0 - 0.02, 'liso', JUNTA);
  aviso('frente', 29, 46, 6.0, 8.5, mz0 - 0.05, 'DIAN', {fondo: OSCURO, tinta: 0x6a615d});
  // white ground floor in the recessed court
  pano('frente', mx0, 34.7, 0, 3.3, mz0 - 0.03, 'liso', BLANCO);
  for (let i = 0; i < 3; i++) ventana('frente', 24.5 + i * 3.35, 27.1 + i * 3.35, 0.5, 2.8, mz0 - 0.03, {vidrio: VID, marco: NEGRO, nx: 2});
  // lighter right side
  pano('der', mz0, mz1, 0, H, mx1 + 0.02, 'liso', GRIS);
  for (let i = 0; i < 5; i++) ventana('der', 18.5 + i * 4.4, 21.3 + i * 4.4, 5.6, 7.4, mx1 + 0.02, {vidrio: VID, marco: NEGRO, nx: 2});
  // back
  rejilla(mx0 + 0.5, mx1 - 0.5, 0.4, 9.4, 7, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, mz1, {vidrio: VID, marco: NEGRO, nx: 2});
  }, {margenX: 0.6, margenY: 0.6});
  // roof equipment and skylights, set well back
  for (let i = 0; i < 3; i++) {
    caja(28 + i * 7, 31 + i * 7, H, H + 0.35, 24, 30, 'metal', GRIS);
    techo(28.2 + i * 7, 30.8 + i * 7, 24.2, 29.8, H + 0.37, 'vidrio', VID);
  }
  caja(40, 42.4, H, H + 0.65, 34, 36, 'metal', 0x9a9b9a);

  // ---------- low beige wings on the garden side ----------
  const C = [[50, 16], [77, 19.5], [77, 32], [50, 40.4]];
  prisma(C, [[0, 4.4, 'liso', BEIGE]], 4.05, 0x85827a);
  filaVent(C[0], C[1], 3.3, 2.5, 0.5, 2.9, 3);
  filaVent(C[2], C[3], 3.6, 2.0, 1.0, 2.8, 2);
  const LC = largo(C[0], C[1]);
  placa(C[0], C[1], 0, LC, 3.3, 3.5, 0.06, 'liso', BLANCO);
  for (let i = 0; i <= 8; i++) {
    const s = 0.2 + (LC - 0.4) * i / 8;
    placa(C[0], C[1], s - 0.18, s + 0.18, 0, 3.3, 0.15, 'concreto', 0xc4bfae);
  }
  const D = [[77, 19.5], [97.3, 20.6], [97.5, 25.8], [77, 32]];
  prisma(D, [[0, 3.7, 'liso', BEIGE]], 3.4, 0x85827a);
  filaVent(D[0], D[1], 3.3, 2.3, 0.6, 2.7, 3);
  filaVent(D[1], D[2], 2.4, 1.4, 0.9, 2.6, 2);
  filaVent(D[2], D[3], 3.6, 1.8, 1.0, 2.6, 2);
  placa(D[0], D[1], 0, largo(D[0], D[1]), 2.95, 3.12, 0.06, 'liso', BLANCO);

  // ---------- entrance gatehouse ----------
  const g = 11.0;
  caja(34.7, 42.0, 0, 2.95, g, mz0, 'liso', 0x4a4542);
  caja(42.0, 45.2, 0, 2.95, 10.5, mz0, 'liso', BLANCO);
  // white portal frame and piers
  caja(34.7, 35.2, 0, 2.95, 10.4, mz0, 'liso', BLANCO);
  caja(39.9, 40.45, 0, 2.95, 10.4, g, 'liso', BLANCO);
  caja(41.85, 42.05, 0, 2.95, 10.4, g, 'liso', BLANCO);
  // roof slab with deep white fascia
  caja(34.6, 45.8, 2.95, 3.7, 10.2, mz0, 'liso', BLANCO);
  caja(41.4, 45.85, 2.93, 3.74, 10.05, 10.2, 'liso', BLANCO);
  caja(34.6, 45.8, 3.7, 3.77, 10.2, mz0, 'metal', 0x4b4b4b);
  caja(34.0, 34.6, 2.95, 3.7, 10.6, 11.6, 'liso', BLANCO);
  caja(34.2, 34.7, 0, 2.95, 10.7, 11.5, 'liso', BLANCO);
  pano('frente', 41.75, 42.25, 3.25, 3.5, 10.03, 'metal', NEGRO);
  // sliding vehicle gate with glazed transom
  pano('frente', 35.2, 39.9, 2.62, 2.95, g - 0.02, 'vidrio', 0x7f929b);
  caja(35.22, 39.88, 0.06, 2.62, g - 0.14, g, 'metal', 0x302724);
  pano('frente', 35.2, 39.9, 0, 0.06, g - 0.03, 'metal', NEGRO);
  // pedestrian door
  caja(40.5, 41.8, 0.05, 2.65, g - 0.14, g, 'metal', 0x302724);
  pano('frente', 40.45, 41.85, 2.7, 2.93, g - 0.02, 'vidrio', 0x7f929b);
  // laser-cut perforations: denser near the bottom and the edges
  const perforar = (x0, x1, nx, ny) => {
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const h = (i * 37 + j * 61 + i * j * 13) % 17;
      const borde = i < 3 || i > nx - 4 || j < 4;
      if (h > (borde ? 6 : 2)) continue;
      const x = x0 + (x1 - x0) * (i + 0.5) / nx, y = 0.2 + 2.3 * (j + 0.5) / ny, r = 0.018 + (h % 3) * 0.008;
      pano('frente', x - r, x + r, y - r, y + r, g - 0.15, 'liso', h % 2 ? 0x9b9790 : 0x625954);
    }
  };
  perforar(35.35, 39.75, 34, 17);
  perforar(40.6, 41.7, 10, 17);
  // guard booth: white parapet and large glass
  caja(42.0, 45.2, 0.15, 1.4, 10.3, 10.5, 'liso', BLANCO);
  caja(42.0, 45.2, 0, 0.15, 10.34, 10.5, 'concreto', ZOC);
  caja(41.95, 45.25, 1.4, 1.46, 10.26, 10.5, 'metal', 0xc8cbcd);
  ventana('frente', 42.1, 45.1, 1.46, 2.93, 10.5, {vidrio: 0x5c6a70, marco: 0xd2d5d6, nx: 4});
  ventana('frente', 43.25, 44.05, 1.8, 2.85, 10.42, {vidrio: 0x74484a, marco: NEGRO, saliente: 0.04});
  // beige service block to the right and above
  caja(45.2, 47.2, 0, 3.75, 11.2, mz0, 'liso', BEIGE);
  caja(43.3, 47.2, 3.7, 4.6, 11.8, mz0, 'liso', BEIGE);
  caja(43.2, 47.3, 4.6, 4.7, 11.7, mz0, 'concreto', 0x77736a);
  caja(45.8, 47.25, 3.7, 3.79, 11.12, 11.8, 'metal', NEGRO);
  caja(45.2, 47.22, 0, 0.18, 11.15, mz0, 'concreto', ZOC);
  ventana('frente', 46.7, 46.98, 1.4, 2.95, 11.2, {vidrio: VID, marco: NEGRO, grosor: 0.05});
  ventana('der', 12.2, 13.4, 1.4, 2.8, 47.2, {vidrio: VID, marco: NEGRO, nx: 2});
}
