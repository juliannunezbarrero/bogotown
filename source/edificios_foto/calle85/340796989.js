export const medidas = { ancho: 23, fondo: 36.5, alto: 31 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0694a, BR2 = 0xa65f42, BRO = 0x8a4c36, SOF = 0xb5aca0, ROOF = 0x8d8780;
  const GL = 0x6f8088, GL2 = 0x8b9aa0, MA = 0x2e2c2a, CON = 0xb9b2a6;
  const N = 9, HF = 2.75, G = 3.0;
  const fl = i => G + i * HF;
  const YT = fl(N);      // roof slab
  const YP = YT + 0.95;  // parapet top
  const XL = 6, XR = 22.7, XI = 21.2, ZB = 36;

  // ---------- helpers for oblique geometry ----------
  // Outward side is on the left wall when walking from front to back
  function pan(p, q, t0, t1, y0, y1, off, mat, col){
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = -dz / L * off, nz = dx / L * off;
    const ax = p[0] + dx * t0 / L + nx, az = p[1] + dz * t0 / L + nz;
    const bx = p[0] + dx * t1 / L + nx, bz = p[1] + dz * t1 / L + nz;
    cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], mat, col);
  }
  function largo(p, q){
    return Math.sqrt((q[0] - p[0]) * (q[0] - p[0]) + (q[1] - p[1]) * (q[1] - p[1]));
  }
  function vent(p, q, t0, t1, y0, y1, n, col){
    pan(p, q, t0, t1, y0, y1, 0.03, 'metal', MA);
    const g = 0.07, w = (t1 - t0 - g) / n;
    for (let k = 0; k < n; k++)
      pan(p, q, t0 + g + k * w, t0 + (k + 1) * w, y0 + g, y1 - g, 0.06, 'vidrio', col);
  }
  function prisma(pts, y0, y1, mat, col, colTop, bajo){
    const n = pts.length;
    for (let k = 0; k < n; k++){
      const a = pts[k], b = pts[(k + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    for (let k = 1; k < n - 1; k += 2){
      const a = pts[0], b = pts[k], c = pts[k + 1], d = pts[Math.min(k + 2, n - 1)];
      cuad([a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], mat, colTop);
      if (bajo) cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y0, c[1]], [d[0], y0, d[1]], 'liso', SOF);
    }
  }

  // ---------- main massing ----------
  caja(XL, XI, 0, YT, 2.2, ZB, 'ladrillo', BR);
  caja(XI, XR, 0, YT, 0.6, 14.5, 'ladrillo', BR);
  caja(XI, XR, 0, YT, 18.5, ZB, 'ladrillo', BR);
  caja(14.5, XI, 0, YT, 0.6, 2.2, 'ladrillo', BR);
  caja(10, 10.4, 0, YP, 0.4, 2.2, 'ladrillo', BR);
  techo(XL, XI, 2.2, ZB, YT + 0.02, 'concreto', ROOF);

  // parapets
  const t = 0.25;
  caja(XL, XL + t, YT, YP, 2.2, ZB, 'ladrillo', BR);
  caja(XL + t, XR, YT, YP, ZB - t, ZB, 'ladrillo', BR);
  caja(XR - t, XR, YT, YP, 0.6, 14.5, 'ladrillo', BR);
  caja(XR - t, XR, YT, YP, 18.5, ZB - t, 'ladrillo', BR);
  caja(XI - t, XI, YT, YP, 14.5, 18.5, 'ladrillo', BR);
  caja(14.5, XR - t, YT, YP, 0.6, 0.6 + t, 'ladrillo', BR);
  caja(14.5, 14.5 + t, YT, YP, 0.6 + t, 2.2, 'ladrillo', BR);
  caja(10.4, 14.5, YT, YP, 2.2, 2.2 + t, 'ladrillo', BR);
  // coping
  caja(XL - 0.04, XL + t + 0.04, YP, YP + 0.08, 2.2, ZB, 'ladrillo', BRO);
  caja(14.5, XR, YP, YP + 0.08, 0.56, 0.9, 'ladrillo', BRO);
  caja(XR - 0.3, XR + 0.04, YP, YP + 0.08, 0.9, 14.5, 'ladrillo', BRO);

  // rooftop machine room, tank and chimneys
  caja(11.5, 17, YT, 30.6, 14, 21, 'ladrillo', BR2);
  caja(11.3, 17.2, 30.6, 30.8, 13.8, 21.2, 'concreto', CON);
  ventana('frente', 13, 15.2, 28.9, 30, 14, {vidrio: GL, marco: MA, nx: 2});
  caja(7, 8.1, YT, 29.6, 8.5, 9.6, 'ladrillo', BR2);
  caja(6.9, 8.2, 29.6, 29.72, 8.4, 9.7, 'concreto', CON);
  caja(17.5, 19, YT, 29.7, 25, 27, 'ladrillo', BR2);

  // ---------- front-left corner: stacked brick parapets, recessed angled glass ----------
  const c0 = [10, 0.95], c1 = [8.3, 0.95], c2 = [6.05, 2.2];
  for (let i = 0; i <= N; i++){
    const y = fl(i);
    caja(XL, 10, y - 0.3, y + 0.95, 0, 2.2, 'ladrillo', BR);
    caja(XL - 0.03, 10.03, y + 0.95, y + 1.02, -0.03, 2.2, 'ladrillo', BRO);
    pano('frente', XL, 10, y - 0.3, y - 0.22, -0.02, 'ladrillo', BRO);
    // light soffit seen from the street
    cuad([XL + 0.02, y - 0.32, 0.02], [9.98, y - 0.32, 0.02], [9.98, y - 0.32, 2.2], [XL + 0.02, y - 0.32, 2.2], 'liso', SOF);
    if (i < N){
      const a = y + 0.95, b = y + HF - 0.3;
      const L1 = largo(c0, c1), L2 = largo(c1, c2);
      vent(c0, c1, 0, L1, a, b, 2, GL);
      vent(c1, c2, 0, L2, a, b, 3, i % 3 === 1 ? GL2 : GL);
    }
  }
  // ground floor of that corner
  {
    const b = G - 0.3;
    caja(XL, 10, 0, 0.7, 0.9, 2.2, 'ladrillo', BR);
    vent(c0, c1, 0, largo(c0, c1), 0.7, b, 2, GL);
    vent(c1, c2, 0, largo(c1, c2), 0.7, b, 3, GL);
    ventana('izq', 2.9, 5.6, 0.8, 2.5, XL, {vidrio: GL2, marco: MA, nx: 3});
  }

  // ---------- second stack of balconies on the front, with rounded corners ----------
  for (let i = 0; i <= N; i++){
    const y = fl(i);
    if (i < N)
      prisma([[10.4, 2.2], [10.4, 0.7], [11, 0.3], [13.4, 0.3], [14.1, 0.6], [14.5, 1.1], [14.5, 2.2]],
        y - 0.3, y + 0.9, 'ladrillo', BR, BRO, true);
    if (i < N)
      ventana('frente', 10.7, 14.2, y + 0.9, y + 2.4, 2.2, {vidrio: GL, marco: MA, nx: 3});
  }
  ventana('frente', 10.8, 14.1, 0.5, 2.5, 2.2, {vidrio: GL, marco: MA, nx: 3});

  // ---------- front-right: ribbon windows ----------
  for (let i = 0; i < N; i++){
    const y = fl(i);
    ventana('frente', 14.95, 18.5, y + 0.85, y + 2.35, 0.6, {vidrio: i % 2 ? GL : GL2, marco: MA, nx: 3});
    ventana('frente', 18.8, 22.35, y + 0.85, y + 2.35, 0.6, {vidrio: GL, marco: MA, nx: 3});
    caja(14.5, XR + 0.05, y + 0.72, y + 0.82, 0.5, 0.6, 'ladrillo', BRO);
    pano('frente', 14.5, XR, y - 0.06, y, 0.585, 'ladrillo', BRO);
  }
  // ground floor: glazed lobby below a concrete canopy
  ventana('frente', 15, 17.2, 0.6, 2.35, 0.6, {vidrio: GL, marco: MA, nx: 2});
  ventana('frente', 17.7, 19.7, 0.05, 2.4, 0.6, {vidrio: 0x4d5a60, marco: MA, nx: 2});
  ventana('frente', 20.2, 22.3, 0.6, 2.35, 0.6, {vidrio: GL, marco: MA, nx: 2});
  caja(15.2, 22.2, 2.55, 2.85, -1.2, 0.6, 'concreto', CON);
  caja(15.4, 15.65, 0, 2.55, -1.05, -0.8, 'ladrillo', BR2);
  caja(21.75, 22, 0, 2.55, -1.05, -0.8, 'ladrillo', BR2);

  // ---------- right side: ribbons, recessed balconies, more windows ----------
  for (let i = 0; i < N; i++){
    const y = fl(i), a = y + 0.85, b = y + 2.35;
    ventana('der', 1.1, 7.2, a, b, XR, {vidrio: i % 3 === 0 ? GL2 : GL, marco: MA, nx: 4});
    ventana('der', 7.7, 13.9, a, b, XR, {vidrio: GL, marco: MA, nx: 4});
    caja(XR, XR + 0.1, y + 0.72, y + 0.82, 0.6, 14.5, 'ladrillo', BRO);
    // recessed balcony
    caja(XI, XR, y - 0.25, y + 0.9, 14.5, 18.5, 'ladrillo', BR);
    ventana('der', 14.9, 18.1, y + 0.9, y + 2.4, XI, {vidrio: 0x4f5c62, marco: MA, nx: 3});
    ventana('der', 19.3, 23.4, a, b, XR, {vidrio: GL, marco: MA, nx: 3});
    caja(XR, XR + 0.1, y + 0.72, y + 0.82, 18.5, 24.2, 'ladrillo', BRO);
    ventana('der', 26, 27.2, y + 1.1, b, XR, {vidrio: GL, marco: MA});
    ventana('der', 30, 33.4, a, b, XR, {vidrio: GL, marco: MA, nx: 3});
  }
  ventana('der', 1.4, 6.8, 0.7, 2.3, XR, {vidrio: GL, marco: MA, nx: 4});
  ventana('der', 8, 13.6, 0.7, 2.3, XR, {vidrio: GL, marco: MA, nx: 4});
  ventana('der', 15.2, 17.8, 0.1, 2.4, XI, {vidrio: 0x4f5c62, marco: MA, nx: 2});
  pano('der', 20, 25, 0, 2.4, XR + 0.03, 'metal', 0x5a534c);

  // ---------- left side: faceted wall with angular bay windows ----------
  const HB = YT + 0.3, HC = YT - 0.6, HD = YT - 1.7;
  const b0 = [6, 11.8], b1 = [5.1, 12.4], b2 = [5.1, 15];
  prisma([[6, 15], b0, b1, b2], 0, HB, 'ladrillo', BR, BRO, false);
  const f0 = [5.4, 15], f1 = [5.4, 17.5], f2 = [4.2, 21], f3 = [2.4, 25], f4 = [0.3, 29], f5 = [0.3, ZB];
  prisma([[6, 21], [6, 15], f0, f1, f2], 0, HC, 'ladrillo', BR, ROOF, false);
  prisma([[6, ZB], [6, 21], f2, f3, f4, f5], 0, HD, 'ladrillo', BR, ROOF, false);

  for (let i = 0; i < N; i++){
    const y = fl(i), a = y + 0.85, b = y + 2.4;
    const top = i === N - 1 ? b - 0.1 : b;
    // bay: short pane toward the street, wide pane along the wall
    vent(b0, b1, 0.06, largo(b0, b1), a, top, 1, GL2);
    vent(b1, b2, 0, 2.5, a, top, 2, i === 4 || i === 5 ? 0xb4c2c8 : GL2);
    pan(b0, b1, 0, largo(b0, b1), a - 0.12, a, 0.05, 'ladrillo', BRO);
    pan(b1, b2, 0, 2.6, a - 0.12, a, 0.05, 'ladrillo', BRO);
    // small bathroom window beside the bay
    ventana('izq', 9.9, 10.65, y + 1.45, y + 2.2, XL, {vidrio: GL, marco: MA});
    // small windows on the folded wall
    if (y + 2.1 < HC) vent(f1, f2, 0.7, 1.35, y + 1.35, y + 2.05, 1, GL);
    // brick courses marking the storeys
    if (y < HD){
      pan(f1, f2, 0, largo(f1, f2), y - 0.05, y + 0.01, 0.02, 'ladrillo', BRO);
      pan(f2, f3, 0, largo(f2, f3), y - 0.05, y + 0.01, 0.02, 'ladrillo', BRO);
      pan(f3, f4, 0, largo(f3, f4), y - 0.05, y + 0.01, 0.02, 'ladrillo', BRO);
    }
  }
  // glazed corner at the top of the folded wall
  vent(f3, f4, 1, 3, fl(7) + 0.85, fl(7) + 2.35, 2, GL);

  // ---------- low entrance volumes on the forecourt side ----------
  // gatehouse with small roof on brick posts
  caja(3.4, XL, 0, 4.1, 3.8, 8.2, 'ladrillo', BR2);
  for (const z of [3.9, 5.8, 7.7]){
    caja(3.5, 3.9, 4.1, 4.5, z, z + 0.4, 'ladrillo', BR2);
    caja(5.5, 5.9, 4.1, 4.5, z, z + 0.4, 'ladrillo', BR2);
  }
  caja(3.2, XL, 4.5, 4.68, 3.6, 8.4, 'ladrillo', BRO);
  caja(3.36, 3.4, 0, 2.9, 5.6, 5.8, 'concreto', CON);
  // garden wall / service strip leading to the lobby
  caja(3.7, XL, 0, 3.1, 8.2, 19, 'ladrillo', BR);
  caja(3.62, XL, 3.1, 3.2, 8.2, 19, 'concreto', CON);
  // lobby at the end of the walkway, recessed under a brick lintel
  caja(0.3, XL, 0, 3.6, 20.2, 26, 'ladrillo', BR2);
  caja(0.3, 3.7, 2.5, 3.7, 18.4, 20.2, 'ladrillo', BR);
  caja(0.26, 3.7, 3.7, 3.78, 18.36, 20.2, 'ladrillo', BRO);
  caja(0.3, 0.7, 0, 2.5, 18.4, 20.2, 'ladrillo', BR);
  ventana('frente', 1, 3.4, 0.05, 2.4, 20.2, {vidrio: 0x47433e, marco: 0x4a3326, nx: 3});
  aviso('frente', 0.8, 3.4, 2.8, 3.35, 18.36, 'Maria Fernanda', {fondo: BR, tinta: 0x2b2320});

  // ---------- back ----------
  for (let i = 0; i < N; i++){
    const y = fl(i);
    rejilla(7, 22, y + 0.9, y + 2.3, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.6, a1 - 0.6, y0, y1, ZB, {vidrio: GL, marco: MA, nx: 2});
    }, {margenX: 0, margenY: 0});
    if (i < N - 1)
      ventana('fondo', 2, 4, y + 1, y + 2.2, ZB, {vidrio: GL, marco: MA, nx: 2});
    pano('fondo', XL, XR, y - 0.06, y, ZB + 0.015, 'ladrillo', BRO);
  }
  ventana('fondo', 9, 11, 0.05, 2.3, ZB, {vidrio: 0x4d5a60, marco: MA, nx: 2});
  ventana('fondo', 15, 19, 0.8, 2.3, ZB, {vidrio: GL, marco: MA, nx: 3});
}
