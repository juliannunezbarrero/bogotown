export const medidas = { ancho: 9.4, fondo: 18.2, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.4, ZP = 3.0, XD = 3.65;
  const CREMA = 0xd3c8ad, BLANCO = 0xd6d6d2, REJA = 0xdcdcd6, OSC = 0x3b3835, VID = 0x35424a;
  const TEJ = [0xa8613f, 0x95533a, 0xb57350, 0x8a4c37, 0xa06a4d];

  // ---- Main volumes ----
  caja(0, XD, 0, 6.0, ZP, 14, 'liso', BLANCO);
  caja(XD, W, 0, 5.75, ZP, 14, 'liso', CREMA);
  caja(0, W, 0, 3.1, 14, 18.0, 'liso', 0xc9c1ad);
  techo(0, W, 14, 18.0, 3.12, 'concreto', 0x8d8a83);
  techo(XD, W, 11.4, 14, 5.77, 'concreto', 0x8d8a83);

  // ---- Garage / carport ----
  caja(0, W, 0, 0.08, 0, ZP, 'concreto', 0x8f8a80);
  caja(0, 0.35, 0, 2.95, 0, 0.35, 'liso', CREMA);
  caja(8.85, W, 0, 2.95, 0, 0.35, 'liso', CREMA);
  caja(0, 0.15, 0, 2.95, 0.35, ZP, 'liso', CREMA);
  caja(W - 0.15, W, 0, 2.95, 0.35, ZP, 'liso', CREMA);
  caja(0.35, 8.85, 2.55, 2.95, 0, 0.3, 'liso', CREMA);
  caja(0, W, 2.95, 3.1, -0.35, ZP, 'liso', 0xd9d5c8);
  caja(0, W, 2.98, 3.12, -0.41, -0.35, 'liso', 0xe2e1dc);
  // inner wall of the carport
  pano('frente', 0.15, W - 0.15, 0.08, 2.95, ZP - 0.01, 'liso', 0x9c9484);
  ventana('frente', 1.0, 3.6, 0.9, 2.3, ZP - 0.02, {vidrio: 0x2c343a, marco: 0xc8c6be, nx: 4, ny: 2});
  caja(4.3, 5.25, 0.08, 2.2, ZP - 0.08, ZP, 'liso', 0x5b4030);
  ventana('frente', 5.9, 8.5, 0.9, 2.3, ZP - 0.02, {vidrio: 0x2c343a, marco: 0xc8c6be, nx: 4, ny: 2});

  // ---- White gate with staggered rectangles ----
  const g0 = 0.35, g1 = 8.85, gy0 = 0.1, gy1 = 2.55, n = 26, dx = (g1 - g0) / n;
  caja(g0, g1, 0.08, 0.16, 0.08, 0.16, 'metal', REJA);
  caja(g0, g1, gy1 - 0.07, gy1, 0.08, 0.16, 'metal', REJA);
  for (let i = 0; i <= n; i++) {
    const grueso = (i === 0 || i === n || i === 7 || i === 10 || i === 18) ? 0.04 : 0.019;
    const c = Math.min(g1 - grueso, Math.max(g0 + grueso, g0 + i * dx));
    caja(c - grueso, c + grueso, gy0, gy1, 0.1, 0.14, 'metal', REJA);
  }
  for (let i = 0; i < n; i++) {
    const off = (i % 2) ? 0.24 : 0.46;
    for (let k = 0; k < 5; k++) {
      const y = gy0 + off + k * 0.44;
      if (y < gy1 - 0.1) caja(g0 + i * dx, g0 + (i + 1) * dx, y - 0.018, y + 0.018, 0.105, 0.135, 'metal', REJA);
    }
  }
  caja(g0 + 7.3 * dx, g0 + 8.3 * dx, 1.1, 1.3, 0.07, 0.15, 'metal', 0xb9b9b4);
  caja(5.6, 7.0, 1.72, 2.42, 0.07, 0.11, 'liso', 0xe3ded6);
  aviso('frente', 5.6, 7.0, 1.72, 2.42, 0.06, 'SE ARRIENDA', {fondo: 0xe3ded6, tinta: 0xa8322f});
  caja(4.25, 4.85, 2.66, 2.88, -0.03, 0, 'ladrillo', 0x7b5444);
  // downpipe on the left pillar
  caja(0.1, 0.18, 0, 2.95, -0.08, 0, 'liso', 0xe0dfd9);

  // ---- Clay tile roofs ----
  function tejas(x0, x1, zA, yA, zB, yB, filas) {
    inclinado(x0, x1, yA, zA, yB, zB, 'liso', 0x6d3f2e);
    const cols = Math.round((x1 - x0) / 0.25), w = (x1 - x0) / cols;
    for (let f = 0; f < filas; f++) {
      const t0 = f / filas, t1 = (f + 1) / filas;
      const za = zA + (zB - zA) * t0, zb = zA + (zB - zA) * t1;
      const ya = yA + (yB - yA) * t0 + 0.045, yb = yA + (yB - yA) * t1 + 0.01;
      for (let c = 0; c < cols; c++) {
        const a = x0 + c * w, b = a + w, m = a + w / 2;
        const col = TEJ[(c * 7 + f * 3 + ((c * f) % 4)) % 5];
        cuad([a, ya, za], [m, ya + 0.09, za], [m, yb + 0.09, zb], [a, yb, zb], 'liso', col);
        cuad([m, ya + 0.09, za], [b, ya, za], [b, yb, zb], [m, yb + 0.09, zb], 'liso', col);
      }
    }
  }
  // porch roof
  tejas(0, W, -0.42, 3.12, ZP, 4.0, 6);
  for (const x of [0.01, W - 0.01])
    cuad([x, 3.05, -0.35], [x, 3.05, ZP], [x, 4.0, ZP], [x, 3.13, -0.35], 'liso', CREMA);

  // upper gabled roof on the right section
  const zr = 7.0, yr = 6.9, ye = 5.8;
  tejas(XD, W, 2.5, ye, zr, yr, 8);
  tejas(XD, W, 11.5, ye, zr, yr, 4);
  for (const x of [XD + 0.01, W - 0.01])
    cuad([x, 5.7, 2.6], [x, 5.7, 11.4], [x, yr, zr], [x, 5.8, 2.6], 'liso', CREMA);
  caja(XD, W, yr - 0.03, yr + 0.13, zr - 0.12, zr + 0.12, 'liso', 0x96563d);
  caja(XD, W, 5.69, 5.78, 2.56, ZP, 'liso', 0xc6b999);
  for (let i = 0; i < 10; i++) {
    const x = XD + 0.12 + i * 0.6;
    caja(x, x + 0.1, 5.58, 5.7, 2.56, ZP, 'liso', 0x5d4636);
  }

  // flat metal roof on the left section
  caja(0, XD, 6.0, 6.14, 2.6, 14, 'metal', 0x4b4a49);
  caja(0, XD, 5.93, 6.03, 2.54, 2.64, 'metal', 0x353433);
  techo(0, XD, 2.6, 14, 6.15, 'metal', 0x7c7d7c);
  for (let i = 0; i < 6; i++)
    caja(0.2 + i * 0.6, 0.25 + i * 0.6, 6.14, 6.18, 2.6, 14, 'metal', 0x747574);

  // ---- Upper front wall ----
  caja(XD - 0.12, XD + 0.08, 3.95, 5.75, ZP - 0.08, ZP, 'liso', 0xcfcbbd);
  caja(XD + 0.2, XD + 0.27, 3.95, 5.7, ZP - 0.08, ZP, 'liso', 0xc3b99f);
  // small dark window
  ventana('frente', 1.15, 2.25, 4.15, 5.6, ZP, {vidrio: 0x2b3136, marco: 0x4a3a32, nx: 2, ny: 4});
  // wide window: divided side lights and central pane with diamond grille
  const v0 = 4.3, v1 = 8.95, a = 5.05, b = 8.2, y0 = 4.1, y1 = 5.42;
  ventana('frente', v0, a, y0, y1, ZP, {vidrio: VID, marco: 0xe4e3de, nx: 2, ny: 4});
  ventana('frente', a, b, y0, y1, ZP, {vidrio: 0x2a3338, marco: 0xe4e3de});
  ventana('frente', b, v1, y0, y1, ZP, {vidrio: VID, marco: 0xe4e3de, nx: 2, ny: 4});
  caja(v0 - 0.08, v1 + 0.08, y0 - 0.08, y0, ZP - 0.12, ZP, 'liso', 0xded9ca);
  const h = y1 - y0, zg = ZP - 0.05, e = 0.018;
  for (let s = a - h + 0.2; s < b; s += 0.27) {
    const xa = Math.max(a, s), xb = Math.min(b, s + h);
    if (xb - xa < 0.05) continue;
    const ya = y0 + (xa - s), yb = y0 + (xb - s);
    cuad([xa, ya - e, zg], [xb, yb - e, zg], [xb, yb + e, zg], [xa, ya + e, zg], 'metal', 0xc9cac6);
    const yc = y1 - (xa - s), yd = y1 - (xb - s);
    cuad([xa, yc - e, zg], [xb, yd - e, zg], [xb, yd + e, zg], [xa, yc + e, zg], 'metal', 0xc9cac6);
  }
  caja(6.05, 7.3, 4.52, 5.12, ZP - 0.09, ZP, 'liso', 0xd9cfca);
  aviso('frente', 6.05, 7.3, 4.52, 5.12, ZP - 0.1, 'SE ARRIENDA', {fondo: 0xd9cfca, tinta: 0xa8433f});
  caja(7.25, 7.9, 3.98, 4.22, ZP - 0.15, ZP, 'liso', 0xd8b92c);

  // ---- Electric fence above the porch eave ----
  const postes = [0.1, 2.0, 6.6, 9.25];
  for (const x of postes) {
    caja(x, x + 0.06, 3.05, 4.75, -0.34, -0.28, 'metal', 0xe6e6e2);
    cuad([x, 4.3, -0.29], [x + 0.05, 4.3, -0.29], [x + 0.05, 3.42, 0.75], [x, 3.42, 0.75], 'metal', 0xe0e0dc);
  }
  for (let k = 0; k < 5; k++)
    caja(0.1, 9.31, 3.5 + k * 0.28, 3.512 + k * 0.28, -0.316, -0.304, 'metal', 0x9b9b98);

  // ---- Black water tank ----
  const tx = 7.2, tz = 8.0;
  caja(tx - 0.65, tx + 0.65, 6.3, 6.85, tz - 0.6, tz + 0.6, 'concreto', 0x77736b);
  const N = 12, r0 = 0.47, r1 = 0.6, yb0 = 6.85, yb1 = 7.9;
  for (let i = 0; i < N; i++) {
    const p = i * 2 * Math.PI / N, q = (i + 1) * 2 * Math.PI / N;
    const cp = Math.cos(p), sp = Math.sin(p), cq = Math.cos(q), sq = Math.sin(q);
    cuad([tx + r0 * cp, yb0, tz + r0 * sp], [tx + r0 * cq, yb0, tz + r0 * sq],
         [tx + r1 * cq, yb1, tz + r1 * sq], [tx + r1 * cp, yb1, tz + r1 * sp], 'liso', i % 2 ? 0x25272a : 0x2d3033);
    const m = (p + q) / 2;
    cuad([tx, yb1 + 0.12, tz], [tx + r1 * cp, yb1, tz + r1 * sp],
         [tx + r1 * Math.cos(m) * 0.966, yb1, tz + r1 * Math.sin(m) * 0.966],
         [tx + r1 * cq, yb1, tz + r1 * sq], 'liso', 0x303336);
  }
  caja(tx - 0.03, tx + 0.02, 6.5, 8.6, tz - 0.66, tz - 0.6, 'metal', 0xa5a5a2);

  // ---- Back ----
  ventana('fondo', 0.8, 2.6, 4.1, 5.4, 14, {vidrio: VID, marco: 0xd8d7d2, nx: 2});
  ventana('fondo', 4.5, 6.3, 4.1, 5.4, 14, {vidrio: VID, marco: 0xd8d7d2, nx: 2});
  ventana('fondo', 7.2, 8.6, 4.1, 5.4, 14, {vidrio: VID, marco: 0xd8d7d2, nx: 2});
  ventana('fondo', 1.0, 3.4, 1.0, 2.3, 18.0, {vidrio: VID, marco: 0xd8d7d2, nx: 3});
  ventana('fondo', 6.0, 8.4, 1.0, 2.3, 18.0, {vidrio: VID, marco: 0xd8d7d2, nx: 3});
  caja(4.2, 5.1, 0, 2.1, 18.0, 18.06, 'metal', OSC);
}
