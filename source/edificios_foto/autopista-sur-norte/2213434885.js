export const medidas = { ancho: 49.9, fondo: 62.3, alto: 12.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674a, BANDA = 0x8c4733, CORTEN = 0x6b4236, CORTEN2 = 0x5a372e;
  const OSC = 0x67382e, NAR = 0xa84a30, MED = 0x7d4031;
  const VID = 0x2c3a3c, NEG = 0x24211f, GRIS = 0x8f8d88, CREMA = 0xd3c6b8;
  const X0 = 0.6, X1 = 49.7, H = 10.4, ZM = 34.7;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 9.9, 0, ZM, 'ladrillo', LAD);
  caja(3.6, 49.6, 0, 9.0, ZM, 62.2, 'ladrillo', LAD);
  techo(X0 + 0.3, X1 - 0.3, 0.3, ZM - 0.3, 9.93, 'concreto', 0x85827c);
  techo(3.9, 49.3, ZM, 61.9, 9.03, 'concreto', 0x7d7a75);

  // parapets with the darker terracotta band
  caja(X0, X1, 9.5, H, -0.08, 0.3, 'liso', BANDA);
  caja(X0, X1, H, H + 0.07, -0.13, 0.35, 'concreto', 0x9a7a68);
  caja(X0, X0 + 0.3, 9.8, H, 0.3, ZM, 'liso', BANDA);
  caja(X1 - 0.3, X1 + 0.05, 9.5, H, 0, ZM, 'liso', BANDA);
  caja(X0, X1, 9.8, H, ZM - 0.3, ZM, 'liso', BANDA);
  caja(3.6, 3.9, 8.9, 9.5, ZM, 62.2, 'liso', BANDA);
  caja(49.3, 49.6, 8.9, 9.5, ZM, 62.2, 'liso', BANDA);
  caja(3.6, 49.6, 8.9, 9.5, 61.9, 62.2, 'liso', BANDA);
  // slightly raised central stretch, joints and downpipes
  caja(22.5, 35.2, 9.5, H + 0.13, -0.16, 0.4, 'liso', BANDA);
  caja(22.5, 24.3, 0, 9.5, -0.12, 0, 'ladrillo', 0xa3634a);
  caja(35.25, 35.35, 0, 10.2, -0.2, 0, 'metal', 0x9b8478);
  caja(49.05, 49.14, 0, 10.2, -0.17, 0, 'metal', 0xb0a59b);

  // ---------- left corten volume, wrapping the corner ----------
  caja(0.1, 5.3, 3.4, 10.68, -0.7, 6, 'liso', CORTEN);
  for (let i = 1; i < 5; i++) {
    const x = 0.1 + i * 1.04;
    pano('frente', x - 0.015, x + 0.015, 3.4, 10.68, -0.715, 'liso', CORTEN2);
  }
  for (let i = 1; i < 6; i++) pano('izq', -0.7 + i * 1.1, -0.67 + i * 1.1, 3.4, 10.68, 0.085, 'liso', CORTEN2);
  pano('frente', 0.1, 5.3, 6.95, 6.98, -0.715, 'liso', CORTEN2);
  // corten sill under the long window
  caja(5.3, 16, 3.4, 4.6, -0.7, 0, 'liso', CORTEN);
  for (let i = 1; i < 10; i++) {
    const x = 5.3 + i * 1.07;
    pano('frente', x - 0.012, x + 0.012, 3.4, 4.6, -0.715, 'liso', CORTEN2);
  }

  // ---------- long window with the Teleperformance sign ----------
  ventana('frente', 5.3, 16, 4.6, 7.4, 0, {vidrio: 0x34484a, marco: NEG, grosor: 0.09, saliente: 0.1, nx: 15, ny: 1});
  pano('frente', 6.6, 7.0, 4.75, 7.1, -0.05, 'liso', 0x7c5a86);
  pano('frente', 7.3, 7.7, 5.2, 6.9, -0.05, 'liso', 0xb0566f);
  pano('frente', 8.0, 8.25, 4.75, 6.4, -0.05, 'liso', 0x5f8a5e);
  pano('frente', 9.7, 10.2, 4.7, 7.3, -0.05, 'liso', 0xb9c4b8);
  aviso('frente', 8.5, 13.9, 5.5, 6.5, -0.16, 'Teleperformance', {fondo: 0x34484a, tinta: 0xf4f4f2});
  caja(8.5, 13.9, 5.5, 6.5, -0.15, 0, 'liso', 0x34484a);

  // ---------- perforated panel ----------
  caja(16, 22.4, 3.2, 8.0, -0.9, 0, 'liso', 0x65453a);
  caja(15.95, 22.45, 8.0, 8.12, -0.95, 0, 'metal', 0xb9b6b0);
  rejilla(16.15, 22.25, 3.35, 7.85, 18, 13, (a0, a1, y0, y1, i, j) => {
    const k = (i * 7 + j * 5 + i * j) % 5;
    const cx = (a0 + a1) / 2, cy = (y0 + y1) / 2;
    if (k > 2) return;
    if (cx > 18.3 && cx < 20.3 && cy > 4.5 && cy < 6.9) return;
    const r = k === 0 ? 0.065 : 0.04;
    pano('frente', cx - r, cx + r, cy - r, cy + r, -0.915, 'liso', 0x2e211d);
  });
  // round orange logo
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6, R = 0.68, r = 0.34, cx = 19.3, cy = 5.9;
    cuad([cx + R * Math.cos(a), cy + R * Math.sin(a), -0.93], [cx + R * Math.cos(b), cy + R * Math.sin(b), -0.93],
         [cx + r * Math.cos(b), cy + r * Math.sin(b), -0.93], [cx + r * Math.cos(a), cy + r * Math.sin(a), -0.93], 'liso', 0xc0683a);
  }
  pano('frente', 18.65, 19.95, 4.75, 5.0, -0.93, 'liso', 0xb08a72);
  // small window and yellow notice below
  ventana('frente', 20.3, 21.5, 2.1, 3.2, 0, {vidrio: VID, marco: NEG, nx: 2});
  pano('frente', 21.55, 22.45, 1.3, 2.0, -0.02, 'liso', 0xd9c92e);

  // ---------- entrance portal ----------
  const ZP = -1.3, ZF = -1.315;
  const piezas = [
    [24.5, 26.2, 0, 4.4], [30.7, 33.7, 0, 4.4], [24.5, 33.7, 4.4, 5.0],
    [24.2, 34, 5.0, 5.9],
    [24.2, 26.3, 5.9, 7.7], [28.4, 29.1, 5.9, 7.7], [30.8, 34, 5.9, 7.7],
    [29.1, 30.8, 5.9, 6.2],
    [24.2, 34, 7.7, 9.9]
  ];
  for (const r of piezas) caja(r[0], r[1], r[2], r[3], ZP, 0, 'liso', OSC);

  const recorta = (pol, eje, lim, signo) => {
    const out = [];
    for (let i = 0; i < pol.length; i++) {
      const p = pol[i], q = pol[(i + 1) % pol.length];
      const dp = (p[eje] - lim) * signo, dq = (q[eje] - lim) * signo;
      if (dp >= 0) out.push(p);
      if ((dp > 0 && dq < 0) || (dp < 0 && dq > 0)) {
        const t = dp / (dp - dq);
        out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
      }
    }
    return out;
  };
  const tri = (a, b, c, z, color) => {
    const area = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2;
    if (area < 0.004) return;
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, z], 'liso', color);
  };
  const dibujo = [
    [NAR, [[24.2, 9.9], [26.6, 9.9], [24.9, 6.6]]],
    [NAR, [[24.2, 9.9], [24.9, 6.6], [24.2, 4.5]]],
    [NAR, [[27.4, 9.8], [28.9, 6.2], [25.9, 6.2]]],
    [NAR, [[30.3, 9.8], [31.9, 6.2], [28.9, 6.2]]],
    [NAR, [[28.0, 6.2], [31.9, 6.2], [31.0, 4.4], [28.6, 4.4]]],
    [NAR, [[24.9, 6.6], [26.2, 3.6], [24.5, 0.3]]],
    [NAR, [[31.9, 6.1], [33.7, 0.3], [31.2, 2.6]]],
    [MED, [[34, 9.9], [34, 3.5], [32.2, 6.4]]],
    [MED, [[24.9, 6.5], [25.8, 6.1], [27.6, 4.4], [26.0, 4.4]]],
    [MED, [[30.7, 0], [32.6, 0], [31.2, 2.2]]]
  ];
  for (const d of dibujo) for (const r of piezas) {
    let p = recorta(d[1], 0, r[0], 1);
    p = recorta(p, 0, r[1], -1);
    p = recorta(p, 1, r[2], 1);
    p = recorta(p, 1, r[3], -1);
    for (let i = 1; i + 1 < p.length; i++) tri(p[0], p[i], p[i + 1], ZF, d[0]);
  }
  // triangles on the side faces of the portal
  cuad([24.185, 9.9, -1.3], [24.185, 9.9, 0], [24.185, 5, 0], [24.185, 7.4, -0.65], 'liso', NAR);
  cuad([34.015, 9.9, -1.3], [34.015, 9.9, 0], [34.015, 5, 0], [34.015, 7.4, -0.65], 'liso', MED);

  // recessed niches with chamfered heads
  ventana('frente', 26.3, 28.4, 5.9, 7.7, 0, {vidrio: 0x232a2c, marco: NEG, nx: 2});
  ventana('frente', 29.1, 30.8, 6.2, 7.7, 0, {vidrio: 0x232a2c, marco: NEG, nx: 2});
  tri([26.3, 7.7], [26.95, 7.7], [26.3, 7.1], ZP, NAR);
  tri([28.4, 7.7], [28.4, 7.1], [27.75, 7.7], ZP, NAR);
  tri([29.1, 7.7], [29.65, 7.7], [29.1, 7.15], ZP, NAR);
  tri([30.8, 7.7], [30.8, 7.15], [30.25, 7.7], ZP, NAR);
  caja(26.3, 28.4, 5.9, 6.2, -1.28, -1.1, 'liso', CORTEN2);

  // recessed doorway
  caja(23.6, 37.5, 0, 0.15, -1.5, 0, 'ladrillo', 0x8f4f3d);
  caja(26.2, 30.7, 0, 0.3, -1.28, 0, 'ladrillo', 0x8f4f3d);
  ventana('frente', 26.2, 30.7, 3.0, 4.4, 0, {vidrio: 0x1f2627, marco: NEG, nx: 6});
  ventana('frente', 26.2, 27.3, 0.3, 3.0, 0, {vidrio: 0x26302f, marco: NEG, nx: 1});
  ventana('frente', 27.3, 29.7, 0.3, 3.0, 0, {vidrio: 0x3f5a50, marco: 0xa9b3ab, nx: 4, ny: 1});
  ventana('frente', 29.7, 30.7, 0.3, 3.0, 0, {vidrio: 0x26302f, marco: 0x4b8a4c, nx: 1});
  caja(26.2, 30.7, 2.95, 3.08, -0.25, 0, 'metal', 0x3a3633);

  // corten planters with greenery
  for (const m of [[24.9, 25.9, 4.5], [28.2, 29.3, 4.55], [32.1, 33.1, 4.1]]) {
    caja(m[0], m[1], m[2], m[2] + 0.45, -1.5, -1.3, 'liso', 0x8a4632);
    caja(m[0] + 0.06, m[1] - 0.06, m[2] + 0.45, m[2] + 0.68, -1.47, -1.3, 'liso', 0x4c5f35);
  }
  caja(31.4, 33.2, 0.15, 0.75, -1.5, -1.3, 'liso', 0x8a4632);

  // ---------- right brick wall ----------
  for (const x of [41.2, 43.75, 46.25]) {
    ventana('frente', x, x + 1.58, 5.4, 7.0, 0, {vidrio: 0x4a5558, marco: 0x2d2b2a, grosor: 0.08, nx: 2});
    caja(x - 0.08, x + 1.66, 5.3, 5.4, -0.1, 0, 'ladrillo', 0x8f553e);
  }

  // ---------- left side ----------
  pano('izq', 6, ZM, 0, 9.8, X0 - 0.02, 'liso', CREMA);
  ventana('izq', 2.0, 4.6, 1.7, 3.1, X0, {vidrio: VID, marco: NEG, nx: 3});
  for (let i = 0; i < 6; i++) {
    const z = 8.5 + i * 4.3;
    ventana('izq', z, z + 1.6, 1.7, 3.1, X0 - 0.03, {vidrio: VID, marco: NEG, nx: 2});
  }
  for (let i = 0; i < 4; i++) {
    const z = 38 + i * 6;
    ventana('izq', z, z + 1.6, 5.2, 6.7, 3.6, {vidrio: VID, marco: NEG, nx: 2});
  }

  // ---------- right side ----------
  for (let i = 0; i < 4; i++) {
    const z = 8 + i * 6.8;
    ventana('der', z, z + 1.58, 5.4, 7.0, X1, {vidrio: 0x4a5558, marco: 0x2d2b2a, nx: 2});
  }
  for (const z of [0.6, 17.4, 34.2]) caja(X1, X1 + 0.09, 0, 9.5, z, z + 0.1, 'metal', 0xb0a59b);

  // ---------- back ----------
  for (let i = 0; i < 7; i++) {
    const x = 6.5 + i * 6;
    ventana('fondo', x, x + 1.8, 5.2, 6.7, 62.2, {vidrio: VID, marco: NEG, nx: 2});
  }
  for (const x of [10, 36]) {
    pano('fondo', x, x + 4, 0, 3.6, 62.23, 'metal', 0x77756f);
    for (let k = 1; k < 7; k++) pano('fondo', x, x + 4, k * 0.5, k * 0.5 + 0.03, 62.25, 'metal', 0x55534f);
  }

  // ---------- roof ----------
  for (let i = 0; i < 4; i++) {
    const x = 7 + i * 10.5;
    caja(x, x + 5, 9.9, 10.25, 13, 16, 'concreto', 0x99958d);
    inclinado(x, x + 5, 10.25, 13, 10.75, 14.5, 'vidrio', 0x7b8c90);
    inclinado(x, x + 5, 10.75, 14.5, 10.25, 16, 'vidrio', 0x7b8c90);
    caja(x, x + 5, 9.0, 9.4, 43, 45.5, 'concreto', 0x99958d);
    techo(x + 0.15, x + 4.85, 43.15, 45.35, 9.43, 'vidrio', 0x7b8c90);
  }
  for (const x of [12, 16, 33]) {
    caja(x, x + 2.2, 9.9, 11.1, 25, 27, 'metal', GRIS);
    caja(x + 0.3, x + 1.9, 11.1, 11.2, 25.2, 26.8, 'metal', 0x4d4c4a);
  }
  caja(39, 43.5, 9.9, 12.2, 27, 32, 'ladrillo', LAD);
  caja(38.9, 43.6, 12.2, 12.35, 26.9, 32.1, 'concreto', 0x8b867e);
  // thin antennas
  caja(21.97, 22.03, 9.9, 12.85, 3, 3.06, 'metal', 0x8c8f92);
  caja(33.97, 34.03, 9.9, 12.85, 3, 3.06, 'metal', 0x8c8f92);
}
