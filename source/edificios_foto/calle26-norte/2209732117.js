export const medidas = { ancho: 34, fondo: 13.9, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa65a52, ROJO2 = 0x9a5049, CLARO = 0xc6c0be, NEGRO = 0x262322;
  const LAD = 0x8a5644, CREMA = 0xb9ab95, BLANCO = 0xd8d6d0, GRIS = 0x7b7f80, VID = 0x2c3536;
  const VERDE = 0x2f5e4a, MADERA = 0x5a3a2a;

  // sheet roof made of strips, some of them translucent
  function lamina(x0, x1, zA, yA, zB, yB, claras) {
    const n = Math.max(1, Math.round((x1 - x0) / 0.95)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, b = a + w;
      const col = claras.indexOf(i) >= 0 ? CLARO : (i % 2 ? ROJO : ROJO2);
      cuad([a, yA, zA], [b, yA, zA], [b, yB, zB], [a, yB, zB], 'liso', col);
    }
  }
  // octagonal (n-sided) tapered ring
  function anillo(cx, cz, r0, y0, r1, y1, n, mat, col) {
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) * 2 * Math.PI / n, b = (i + 1.5) * 2 * Math.PI / n;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)],
           [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)],
           [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], mat, col);
    }
  }

  // ---------- rear hall, full width ----------
  caja(0.1, 33.9, 0, 3.7, 9.15, 13.75, 'ladrillo', LAD);
  caja(0.1, 33.9, 3.7, 3.88, 9.15, 9.35, 'liso', CREMA);
  lamina(0.02, 33.98, 8.95, 3.88, 11.2, 4.8, [6, 7, 12, 17, 18, 27]);
  lamina(0.02, 33.98, 11.2, 4.8, 13.87, 3.72, [6, 12, 18, 27]);
  caja(0.02, 33.98, 4.74, 4.86, 11.08, 11.32, 'liso', 0x8c463f);
  for (const x of [0.12, 33.88])
    cuad([x, 3.65, 9.15], [x, 3.93, 9.15], [x, 4.78, 11.2], [x, 3.7, 13.75], 'ladrillo', LAD);
  caja(0.05, 33.95, 3.58, 3.72, 13.72, 13.86, 'metal', GRIS);

  // ---------- left wing under the low red roof ----------
  caja(0.1, 18.25, 0, 2.6, 4.7, 9.2, 'ladrillo', LAD);
  lamina(0.02, 18.28, 3.86, 2.5, 9.2, 3.72, [7, 13, 17]);
  caja(0.02, 13.3, 2.38, 2.52, 3.86, 3.98, 'liso', 0x7f3f39);
  for (const x of [0.12, 18.24])
    cuad([x, 2.5, 4.7], [x, 2.69, 4.7], [x, 3.72, 9.2], [x, 2.5, 9.2], 'ladrillo', LAD);

  // porch posts and beam
  caja(0.1, 13.3, 2.28, 2.44, 4.0, 4.14, 'liso', MADERA);
  for (let i = 0; i <= 5; i++) {
    const x = 0.12 + i * 2.6;
    caja(x, x + 0.14, 0, 2.5, 4.0, 4.14, 'liso', i % 2 ? BLANCO : MADERA);
  }
  // plinth, windows and door of the left wing
  caja(0.1, 13.3, 0, 0.7, 4.62, 4.72, 'liso', 0x8b3f38);
  rejilla(0.3, 13.2, 0.85, 2.2, 5, 1, (a0, a1, y0, y1, i) => {
    if (i === 3) {
      ventana('frente', a0 + 0.2, a0 + 1.6, 0.05, 2.2, 4.6, {vidrio: VID, marco: VERDE, nx: 2, ny: 2});
      ventana('frente', a0 + 1.75, a1, y0, y1, 4.7, {vidrio: VID, marco: BLANCO});
    } else {
      ventana('frente', a0, a1, y0, y1, 4.7, {vidrio: VID, marco: i % 2 ? VERDE : BLANCO, nx: 3, ny: 1});
    }
  }, {margenX: 0.2, margenY: 0});

  // ---------- grill room with metal hood and chimney ----------
  caja(13.5, 18.1, 0, 2.6, 0.25, 4.75, 'ladrillo', 0x7c4c3d);
  caja(13.5, 18.1, 0, 0.5, 0.18, 0.27, 'concreto', 0x77736c);
  ventana('frente', 13.85, 15.65, 0.8, 2.2, 0.25, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('frente', 15.95, 17.75, 0.8, 2.2, 0.25, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('izq', 0.8, 3.2, 0.8, 2.2, 13.5, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('der', 0.8, 3.2, 0.8, 2.2, 18.1, {vidrio: VID, marco: NEGRO, nx: 3});
  caja(13.34, 18.26, 2.48, 2.64, 0.04, 3.9, 'metal', 0x6d7273);
  const cx = 15.8, cz = 2.0;
  {
    const X0 = 13.34, X1 = 18.26, Z0 = 0.04, Z1 = 3.9, h0 = 2.64, h1 = 4.15, r = 0.62;
    const A = [X0, h0, Z0], B = [X1, h0, Z0], C = [X1, h0, Z1], D = [X0, h0, Z1];
    const a = [cx - r, h1, cz - r], b = [cx + r, h1, cz - r], c = [cx + r, h1, cz + r], d = [cx - r, h1, cz + r];
    cuad(A, B, b, a, 'metal', 0x959b9c);
    cuad(B, C, c, b, 'metal', 0x868c8d);
    cuad(C, D, d, c, 'metal', 0x7d8384);
    cuad(D, A, a, d, 'metal', 0x8b9192);
    techo(cx - r, cx + r, cz - r, cz + r, h1, 'metal', 0x7d8384);
  }
  // shaft: riveted sheet sections with dark seams
  const nT = 6, yB = 4.05, yT = 12.0, hT = (yT - yB) / nT;
  const tonos = [0x858987, 0x777b79, 0x7f8280, 0x6f7371, 0x7a7d7a, 0x696c69];
  for (let i = 0; i < nT; i++) {
    const r0 = 0.62 - i * 0.012, r1 = 0.62 - (i + 1) * 0.012, y = yB + i * hT;
    anillo(cx, cz, r0, y, r1, y + hT, 12, 'metal', tonos[i]);
    anillo(cx, cz, r1 + 0.04, y + hT - 0.09, r1 + 0.04, y + hT + 0.03, 12, 'metal', 0x4b4b47);
  }
  // flared head, neck and conical cap
  anillo(cx, cz, 0.55, 12.0, 0.8, 12.65, 12, 'metal', 0x6a6558);
  anillo(cx, cz, 0.8, 12.65, 0.76, 12.78, 12, 'metal', 0x55524a);
  anillo(cx, cz, 0.76, 12.78, 0.42, 13.0, 12, 'metal', 0x5c594f);
  anillo(cx, cz, 0.42, 12.98, 0.42, 13.2, 12, 'metal', 0x353533);
  anillo(cx, cz, 0.42, 13.16, 0.7, 13.16, 12, 'metal', 0x353533);
  anillo(cx, cz, 0.7, 13.16, 0.02, 13.58, 12, 'metal', 0x4a4a48);

  // ---------- black gabled entrance ----------
  const gx0 = 18.32, gx1 = 22.5, gm = (gx0 + gx1) / 2, ge = 2.65, gr = 4.25;
  caja(gx0, gx1, 0, ge, 5.6, 9.2, 'liso', 0x3a3431);
  // front gable (two halves), set just behind the roof edge
  for (const z of [4.05, 9.1]) {
    cuad([gx0, ge - 0.2, z], [gm, ge - 0.2, z], [gm, gr, z], [gx0, ge, z], 'liso', NEGRO);
    cuad([gm, ge - 0.2, z], [gx1, ge - 0.2, z], [gx1, ge, z], [gm, gr, z], 'liso', NEGRO);
  }
  const zs = [3.86, 5.2, 6.5, 7.8, 9.2];
  for (let i = 0; i < 4; i++) {
    const c1 = i === 1 ? CLARO : 0x8d8b88, c2 = i % 2 ? ROJO : ROJO2;
    cuad([gx0, ge, zs[i]], [gm, gr, zs[i]], [gm, gr, zs[i + 1]], [gx0, ge, zs[i + 1]], 'liso', c1);
    cuad([gx1, ge, zs[i]], [gm, gr, zs[i]], [gm, gr, zs[i + 1]], [gx1, ge, zs[i + 1]], 'liso', c2);
  }
  // barge boards
  cuad([gx0, ge - 0.16, 3.87], [gm, gr - 0.16, 3.87], [gm, gr + 0.03, 3.87], [gx0, ge + 0.03, 3.87], 'liso', 0x15130f);
  cuad([gx1, ge - 0.16, 3.87], [gm, gr - 0.16, 3.87], [gm, gr + 0.03, 3.87], [gx1, ge + 0.03, 3.87], 'liso', 0x15130f);
  caja(gm - 0.08, gm + 0.08, gr - 0.12, gr + 0.05, 3.86, 9.2, 'liso', NEGRO);
  for (const x of [gx0 + 0.02, gm - 1.0, gm + 0.85, gx1 - 0.18])
    caja(x, x + 0.16, 0, ge, 3.98, 4.14, 'liso', BLANCO);
  ventana('frente', gm - 0.85, gm + 0.85, 0.05, 2.25, 5.6, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});
  ventana('frente', gx0 + 0.2, gm - 1.0, 0.8, 2.2, 5.6, {vidrio: VID, marco: MADERA});
  ventana('frente', gm + 1.0, gx1 - 0.2, 0.8, 2.2, 5.6, {vidrio: VID, marco: MADERA});

  // ---------- right dining wing with awning ----------
  caja(22.5, 27.9, 0, 2.75, 5.2, 9.2, 'ladrillo', LAD);
  lamina(22.5, 27.98, 4.5, 2.7, 9.2, 3.74, [4]);
  caja(22.5, 27.98, 2.58, 2.72, 4.5, 4.62, 'liso', 0x7f3f39);
  for (const x of [22.52, 27.88])
    cuad([x, 2.6, 5.2], [x, 2.85, 5.2], [x, 3.72, 9.2], [x, 2.6, 9.2], 'ladrillo', LAD);
  for (let i = 0; i < 9; i++) {
    const a = 23.3 + i * 0.5;
    cuad([a, 2.12, 3.9], [a + 0.5, 2.12, 3.9], [a + 0.5, 2.55, 5.22], [a, 2.55, 5.22], 'liso', i % 2 ? 0xb58f84 : 0x99655b);
  }
  caja(23.3, 27.8, 2.0, 2.13, 3.88, 3.96, 'liso', 0xc3b3a6);
  for (const x of [23.3, 25.5, 27.7])
    caja(x, x + 0.1, 0, 2.12, 3.92, 4.02, 'metal', BLANCO);
  caja(22.5, 27.9, 0, 0.65, 5.12, 5.22, 'liso', 0x8b3f38);
  rejilla(22.6, 27.8, 0.8, 2.15, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.2, {vidrio: VID, marco: BLANCO, nx: 2});
  }, {margenX: 0.15, margenY: 0});
  ventana('der', 5.8, 7.8, 0.9, 2.2, 27.9, {vidrio: VID, marco: BLANCO, nx: 2});

  // ---------- recessed right end ----------
  caja(28.0, 33.9, 0, 0.8, 9.06, 9.17, 'liso', VERDE);
  caja(28.0, 33.9, 2.75, 2.95, 9.04, 9.17, 'liso', VERDE);
  for (const x of [28.02, 31.0, 33.74])
    caja(x, x + 0.16, 0, 3.86, 9.0, 9.17, 'liso', BLANCO);
  ventana('frente', 28.4, 30.8, 0.95, 2.6, 9.15, {vidrio: VID, marco: VERDE, nx: 3});
  ventana('frente', 31.3, 32.4, 0.05, 2.6, 9.04, {vidrio: VID, marco: VERDE, nx: 1, ny: 3});
  ventana('frente', 32.55, 33.6, 0.95, 2.6, 9.15, {vidrio: VID, marco: VERDE, nx: 2});

  // ---------- back and sides ----------
  caja(0.1, 33.9, 0, 0.5, 13.73, 13.83, 'concreto', 0x827c73);
  for (let i = 0; i < 7; i++) {
    const a = 2.0 + i * 4.7;
    ventana('fondo', a, a + 1.5, 1.7, 2.6, 13.75, {vidrio: VID, marco: BLANCO, nx: 2});
  }
  pano('fondo', 13.9, 15.0, 0.05, 2.2, 13.85, 'metal', VERDE);
  ventana('izq', 5.7, 7.5, 1.0, 2.1, 0.1, {vidrio: VID, marco: BLANCO, nx: 2});

  // ---------- roof-top water tanks ----------
  for (const x of [2.7, 4.0]) {
    anillo(x, 10.4, 0.55, 4.2, 0.6, 5.05, 10, 'liso', 0x232426);
    anillo(x, 10.4, 0.6, 5.05, 0.2, 5.25, 10, 'liso', 0x2d2e30);
    techo(x - 0.17, x + 0.17, 10.23, 10.57, 5.25, 'liso', 0x2d2e30);
  }
}
