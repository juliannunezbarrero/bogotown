export const medidas = { ancho: 31.5, fondo: 19.8, alto: 17.6 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5764f, BR2 = 0xae6f4a, BRD = 0x9a5d3e, BRL = 0xbd7f58;
  const GL = 0x4b5257, GD = 0x2b2c2d, MA = 0x2a2523, CO = 0xb9b1a2, ROOF = 0x8d8074;
  const TOP = 14.6, SOF = 3.5, BASE = 0.9, XL = 4.4, XR = 30.9, ZB = 19.3, CORE = 2.5;
  const wy0 = i => 4.45 + 2.6 * i;
  const wy1 = i => 6.1 + 2.6 * i;

  // ---------- main body ----------
  caja(XL, XR, 0, 14.3, CORE, ZB, 'ladrillo', BR);
  techo(XL + 0.3, XR - 0.3, CORE + 0.1, ZB - 0.3, 14.32, 'concreto', ROOF);
  // side and back parapets
  caja(XL, XL + 0.25, 14.3, TOP, CORE, ZB, 'ladrillo', BR);
  caja(XR - 0.25, XR, 14.3, TOP, CORE, ZB, 'ladrillo', BR);
  caja(XL + 0.25, XR - 0.25, 14.3, TOP, ZB - 0.25, ZB, 'ladrillo', BR);

  // diamond security grille on a front-facing window
  function rombos(a0, a1, y0, y1, p) {
    const w = a1 - a0, h = y1 - y0, s = 0.32, g = 0.028;
    for (let c = s; c < w + h; c += s) {
      const u0 = Math.max(0, c - h), u1 = Math.min(w, c);
      if (u1 - u0 < 0.05) continue;
      const v0 = c - u0, v1 = c - u1;
      cuad([a0 + u0, y0 + v0 - g, p], [a0 + u1, y0 + v1, p], [a0 + u1, y0 + v1 + g, p], [a0 + u0, y0 + v0, p], 'metal', 0x1d1b1a);
      cuad([a1 - u0, y0 + v0 - g, p], [a1 - u1, y0 + v1, p], [a1 - u1, y0 + v1 + g, p], [a1 - u0, y0 + v0, p], 'metal', 0x1d1b1a);
    }
  }

  // ---------- stepped front: window bays ----------
  // each bay sits ahead of the pier on its left and behind the pier on its right
  const bays = [
    { a: 4.4, b: 6.4, z: 1.96, ret: 0.54, g: [5.1, 6.35, 1.75, 3.35], gr: true },
    { a: 7.3, b: 9.3, z: 1.40, ret: 0.28, g: [7.4, 9.2, 1.75, 3.35], gr: true },
    { a: 10.2, b: 12.2, z: 0.84, ret: 0.28, g: [10.6, 12.0, 1.6, 3.35] },
    { a: 13.1, b: 15.1, z: 0.28, ret: 0.28, g: [13.15, 13.95, 1.5, 3.35] },
    { a: 17.2, b: 19.0, z: 1.50, ret: 0, g: [17.7, 18.7, 2.4, 3.35] },
    { a: 19.9, b: 22.5, z: 0.90, ret: 0.30, g: [20.1, 22.4, 1.15, 3.4] },
    { a: 23.5, b: 25.8, z: 0.30, ret: 0.30, g: [24.7, 25.75, 1.5, 3.4] }
  ];
  bays.forEach((v) => {
    const gz = Math.min(v.z + 0.5, CORE - 0.02);
    caja(v.a, v.b, 0, SOF, gz, CORE, 'ladrillo', BR2);
    caja(v.a, v.b, SOF, TOP, v.z, CORE, 'ladrillo', BRL);
    // concrete underside of the overhang
    caja(v.a, v.b, SOF - 0.07, SOF, v.z, CORE, 'concreto', CO);
    ventana('frente', v.g[0], v.g[1], v.g[2], v.g[3], gz, { vidrio: GD, marco: MA, nx: v.gr ? 1 : 2 });
    if (v.gr) rombos(v.g[0], v.g[1], v.g[2], v.g[3], gz - 0.05);
    for (let i = 0; i < 4; i++) {
      const y0 = wy0(i), y1 = wy1(i), m = v.b - 0.42;
      ventana('frente', v.a + 0.02, m, y0, y1, v.z, { vidrio: GL, marco: MA });
      ventana('frente', m, v.b - 0.02, y0, y1, v.z, { vidrio: 0x3b4145, marco: MA, grosor: 0.05 });
      // glazed return on the left side
      if (v.ret > 0) {
        ventana('izq', v.z + 0.01, v.z + v.ret - 0.01, y0, y1, v.a, { vidrio: GL, marco: MA, grosor: 0.04, saliente: 0.03 });
      }
      // soldier-course sill
      pano('frente', v.a, v.b, y0 - 0.24, y0 - 0.02, v.z - 0.012, 'ladrillo', BRD);
    }
    pano('frente', v.a, v.b, TOP - 0.2, TOP, v.z - 0.012, 'ladrillo', BRD);
  });

  // ---------- piers between bays ----------
  const piers = [
    [6.4, 7.3, 1.68], [9.3, 10.2, 1.12], [12.2, 13.1, 0.56],
    [19.0, 19.9, 1.20], [22.5, 23.5, 0.60]
  ];
  piers.forEach(q => {
    caja(q[0], q[1], 0, 14.95, q[2], CORE + 0.3, 'ladrillo', BR);
    pano('frente', q[0], q[1], 14.78, 14.95, q[2] - 0.012, 'ladrillo', BRD);
  });

  // ---------- entrance tower pier ----------
  caja(15.1, 17.2, 3.3, 15.3, 0, CORE + 0.5, 'ladrillo', BR);
  caja(15.1, 15.4, 0, 3.3, 0, CORE, 'ladrillo', BR);
  caja(17.0, 17.2, 0, 3.3, 0, CORE, 'ladrillo', BR);
  caja(15.4, 17.0, 0, 3.3, 0.7, CORE, 'ladrillo', BR2);
  caja(15.4, 17.0, 0, BASE, 0, 0.7, 'concreto', CO);
  ventana('frente', 15.42, 16.98, BASE, 3.25, 0.7, { vidrio: 0x232323, marco: 0x1c1918, nx: 6, ny: 2 });
  pano('frente', 15.1, 17.2, 15.12, 15.3, -0.012, 'ladrillo', BRD);
  // canopy
  caja(14.6, 17.4, 3.28, 3.42, -1.1, 0.05, 'metal', 0x2a2726);
  // steps
  for (let i = 0; i < 5; i++) {
    caja(15.3, 17.3, 0, 0.18 * (i + 1), -1.3 + 0.26 * i, 0.02, 'concreto', i % 2 ? 0xb0a596 : 0xa99d8d);
  }
  // logo and lettering beside the door
  const lz = 0.78 - 0.02;
  cuad([14.36, 2.55, lz], [14.72, 2.55, lz], [14.54, 3.1, lz], [14.54, 3.1, lz], 'metal', 0x2b2624);
  aviso('frente', 14.08, 15.0, 2.1, 2.5, 0.76, 'Torre', { fondo: BR2, tinta: 0x221d1b });

  // ---------- blank brick corner tower ----------
  caja(25.8, XR, 0, 15.9, 0, CORE + 0.6, 'ladrillo', BR);
  pano('frente', 25.8, XR, 15.7, 15.9, -0.012, 'ladrillo', BRD);
  pano('der', 0, 1.3, 15.7, 15.9, XR + 0.012, 'ladrillo', BRD);
  aviso('frente', 29.6, 30.4, 3.7, 4.1, -0.03, 'AC 116', { fondo: 0x1f6b55, tinta: 0xffffff });

  // ---------- right side: projecting bays ----------
  const XP = 31.4;
  const der = [[1.3, 4.9], [6.3, 9.9], [11.3, 14.9], [16.1, 19.0]];
  der.forEach((d) => {
    caja(XR - 0.1, XP, SOF, TOP, d[0], d[1], 'ladrillo', BRL);
    caja(XR - 0.1, XP, SOF - 0.07, SOF, d[0], d[1], 'concreto', CO);
    ventana('der', d[0] + 0.4, d[1] - 0.4, 1.6, 3.35, XR, { vidrio: GD, marco: MA, nx: 3 });
    for (let i = 0; i < 4; i++) {
      ventana('der', d[0] + 0.02, d[1] - 0.02, wy0(i), wy1(i), XP, { vidrio: GL, marco: MA, nx: 3 });
      ventana('frente', XR + 0.02, XP - 0.01, wy0(i), wy1(i), d[0], { vidrio: GL, marco: MA, grosor: 0.05, saliente: 0.04 });
      pano('der', d[0], d[1], wy0(i) - 0.24, wy0(i) - 0.02, XP + 0.012, 'ladrillo', BRD);
    }
    baranda('der', d[0] + 0.05, d[1] - 0.05, TOP, XP - 0.12, { alto: 0.75, color: 0x1f1d1c, cada: 0.2 });
  });

  // ---------- left side ----------
  [7.6, 11.4, 15.4].forEach(z => {
    for (let i = 0; i < 4; i++) {
      ventana('izq', z, z + 1.7, wy0(i), wy1(i), XL, { vidrio: GL, marco: MA, nx: 2 });
      pano('izq', z, z + 1.7, wy0(i) - 0.24, wy0(i) - 0.02, XL - 0.012, 'ladrillo', BRD);
    }
    ventana('izq', z, z + 1.7, 1.7, 3.1, XL, { vidrio: GD, marco: MA, nx: 2 });
  });

  // ---------- back ----------
  rejilla(XL + 0.6, XR - 0.6, 3.5, 13.9, 7, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.95, y1, ZB, { vidrio: GL, marco: MA, nx: 2 });
    pano('fondo', a0, a1, y0 + 0.71, y0 + 0.93, ZB + 0.012, 'ladrillo', BRD);
  }, { margenX: 0.65, margenY: 0 });
  rejilla(XL + 0.6, XR - 0.6, 1.5, 3.1, 7, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: GD, marco: MA, nx: 2 });
  }, { margenX: 0.75, margenY: 0 });

  // ---------- low annex on the left ----------
  caja(0.1, XL, 0, 3.9, 3.1, 7.0, 'ladrillo', BR);
  caja(0.05, XL, 3.9, 4.08, 3.02, 7.05, 'ladrillo', BRD);
  techo(0.2, XL, 3.2, 6.9, 4.1, 'concreto', ROOF);
  caja(1.15, 3.25, 3.25, 3.42, 3.0, 3.12, 'ladrillo', BRD);
  caja(1.15, 1.35, BASE, 3.25, 3.0, 3.12, 'ladrillo', BRL);
  caja(3.05, 3.25, BASE, 3.25, 3.0, 3.12, 'ladrillo', BRL);
  ventana('frente', 1.37, 3.03, 1.2, 3.22, 3.1, { vidrio: GD, marco: MA });
  rombos(1.42, 2.98, 1.25, 3.17, 3.05);

  // ---------- raised brick base / planter with basement vents ----------
  const plinth = [[0.1, 15.3, 3.2], [17.3, XP, 1.9]];
  plinth.forEach(q => {
    caja(q[0], q[1], 0, BASE, -1.3, q[2], 'ladrillo', BR2);
    techo(q[0] + 0.25, q[1] - 0.25, -1.05, q[2] - 0.1, BASE + 0.02, 'liso', 0x6f8a45);
    pano('frente', q[0], q[1], BASE - 0.16, BASE, -1.312, 'ladrillo', BRD);
  });
  [[5.6, 7.6], [8.1, 10.1], [11.4, 13.4], [18.6, 20.4], [22.6, 25.2], [25.8, 28.8]].forEach(q => {
    pano('frente', q[0], q[1], 0.24, 0.62, -1.315, 'liso', 0x171615);
    for (let x = q[0] + 0.1; x < q[1] - 0.05; x += 0.2) {
      pano('frente', x, x + 0.035, 0.24, 0.62, -1.33, 'metal', 0x3a3633);
    }
  });
  // handrails at the steps
  baranda('frente', 17.3, 18.3, BASE, -1.2, { alto: 0.85, color: 0x1f1d1c, cada: 0.2 });

  // ---------- terrace railings over the bays ----------
  [0, 1, 4, 5, 6].forEach(k => {
    const v = bays[k];
    baranda('frente', v.a + 0.03, v.b - 0.03, TOP, v.z + 0.12, { alto: 0.8, color: 0x1f1d1c, cada: 0.18 });
  });
  baranda('izq', 2.1, 9.0, TOP, XL + 0.12, { alto: 0.8, color: 0x1f1d1c, cada: 0.25 });

  // ---------- penthouse ----------
  caja(10.3, 17.2, 14.3, 16.8, 1.9, 11.5, 'ladrillo', BR);
  caja(10.1, 17.4, 16.8, 17.0, 1.55, 11.7, 'metal', 0x37312e);
  ventana('frente', 10.35, 13.5, 14.75, 16.75, 1.9, { vidrio: 0x59636a, marco: MA, nx: 3, ny: 2 });
  ventana('frente', 13.6, 17.15, 14.75, 16.75, 1.9, { vidrio: 0x59636a, marco: MA, nx: 3, ny: 2 });
  ventana('izq', 2.0, 7.4, 14.75, 16.7, 10.3, { vidrio: GL, marco: MA, nx: 4 });
  // timber pergola roof sloping down to the left
  const TI = 0x7a4128;
  cuad([5.9, 15.95, 1.8], [10.3, 16.8, 1.8], [10.3, 16.8, 8.2], [5.9, 15.95, 8.2], 'liso', 0x3b302b);
  cuad([5.9, 15.85, 1.8], [10.3, 16.7, 1.8], [10.3, 16.7, 8.2], [5.9, 15.85, 8.2], 'liso', TI);
  cuad([5.9, 15.8, 1.8], [10.3, 16.65, 1.8], [10.3, 16.82, 1.8], [5.9, 15.97, 1.8], 'liso', 0x3b302b);
  cuad([5.9, 15.8, 1.8], [5.9, 15.8, 8.2], [5.9, 15.97, 8.2], [5.9, 15.97, 1.8], 'liso', 0x3b302b);
  cuad([5.9, 15.8, 8.2], [10.3, 16.65, 8.2], [10.3, 16.82, 8.2], [5.9, 15.97, 8.2], 'liso', 0x3b302b);
  [2.55, 5.2, 7.9].forEach(z => {
    caja(6.4, 6.54, 14.3, 15.98, z, z + 0.14, 'liso', TI);
    caja(8.6, 8.74, 14.3, 16.4, z, z + 0.14, 'liso', TI);
  });

  // set-back upper volume on the right part
  caja(17.2, 27.5, 14.3, 16.5, 5.2, 14.5, 'ladrillo', BR2);
  caja(17.2, 27.7, 16.5, 16.66, 5.0, 14.7, 'metal', 0x37312e);
  rejilla(17.4, 27.3, 14.75, 16.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.2, { vidrio: GL, marco: MA, nx: 2 });
    ventana('fondo', a0, a1, y0, y1, 14.5, { vidrio: GL, marco: MA, nx: 2 });
  }, { margenX: 0.2, margenY: 0 });
  ventana('der', 6.2, 13.5, 14.75, 16.3, 27.5, { vidrio: GL, marco: MA, nx: 4 });

  // lift / stair head
  caja(13.4, 17.6, 14.3, 17.45, 11.0, 15.2, 'ladrillo', BR);
  caja(13.3, 17.7, 17.45, 17.6, 10.9, 15.3, 'concreto', CO);
}
