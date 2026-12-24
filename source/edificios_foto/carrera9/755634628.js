export const medidas = { ancho: 66.2, fondo: 26.8, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xab6b4c, LAD2 = 0xa06246, CREMA = 0xd8cba8, SOF = 0xbdb8ab;
  const MARCO = 0xc8cbca, VID = 0x8d9ea6, VIDC = 0xa9b4b6, OSC = 0x4d5a5e, ACERO = 0xa3a7a8;
  const Y1 = 3.15, YR = 22.85, YP = 23.4, ZF = 0.7, ZB = 2.1, ZG = 1.3;
  const F = f => 3.6 + (f - 1) * 2.75; // floor level of upper storeys 1..7
  const sof = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- main body: oblique perimeter ----------
  const muro = (p, q, y0, y1) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], 'ladrillo', LAD);
  const A = [4.25, 5.9], B = [5.25, 7.95], C = [3.32, 8.78], D = [11.44, 26.49], E = [66.1, 2.59];
  muro(A, B, 0, YP);
  muro(B, C, 0, YP);
  muro(C, D, 0, YP);
  muro(D, E, 0, YP);
  muro(E, [66.1, ZB], 0, YP);
  muro([13.9, ZB], [66.1, ZB], Y1, YR);
  pano('izq', ZB, 2.5, 0, YR, 13.9, 'ladrillo', LAD);

  // roof slabs
  const RC = 0x8f8b84;
  const losa = (a, b, c, d) => cuad([a[0], YR, a[1]], [b[0], YR, b[1]], [c[0], YR, c[1]], [d[0], YR, d[1]], 'concreto', RC);
  losa([13.9, ZB], [66.1, ZB], E, [13.9, 25.41]);
  losa([13.9, 2.5], [13.9, 25.41], D, B);
  losa(B, C, [7.38, 17.635], D);
  losa(A, [7.9, 5.9], [13.9, 2.5], B);

  // oblique windows (frame + glass + mullion)
  const vObl = (p, q, t0, t1, y0, y1) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const s = (nx * (20 - p[0]) + nz * (10 - p[1])) > 0 ? -1 : 1;
    const pt = (t, y, o) => [p[0] + ux * t + nx * s * o, y, p[1] + uz * t + nz * s * o];
    const r = (a, b, c, d, o, m, col) => cuad(pt(a, c, o), pt(b, c, o), pt(b, d, o), pt(a, d, o), m, col);
    r(t0, t1, y0, y1, 0.03, 'metal', MARCO);
    r(t0 + 0.07, t1 - 0.07, y0 + 0.07, y1 - 0.07, 0.05, 'vidrio', VID);
    const m = t0 + (t1 - t0) * 0.72;
    r(m, m + 0.06, y0, y1, 0.065, 'metal', MARCO);
  };
  for (let f = 1; f <= 7; f++) {
    const y = F(f);
    vObl(B, C, 0.3, 1.8, y + 0.6, y + 2.3);
    for (let i = 0; i < 5; i++) vObl(C, D, 1.2 + i * 3.7, 3.3 + i * 3.7, y + 0.8, y + 2.3);
    for (let i = 0; i < 14; i++) {
      const g = i % 4 === 1 || i % 4 === 2;
      vObl(D, E, 1.4 + i * 4.1, (g ? 4.0 : 3.5) + i * 4.1, y + (g ? 0.25 : 0.85), y + 2.3);
    }
  }
  for (let i = 0; i < 4; i++) vObl(C, D, 1.6 + i * 4.4, 4.2 + i * 4.4, 0.95, 2.7);
  for (let i = 0; i < 8; i++) vObl(D, E, 2.0 + i * 7.0, 6.4 + i * 7.0, 0.95, 2.7);

  // ---------- main facade: ground floor, set back ----------
  caja(13.9, 66.1, 0, Y1, ZG, ZB, 'ladrillo', LAD2);
  sof(13.9, 66.1, ZF, ZG, Y1, SOF);
  for (let i = 0; i < 7; i++) {
    const a = 14.6 + i * 7.35, b = a + 5.5;
    ventana('frente', a, b, 0.95, 2.85, ZG, { vidrio: i === 0 || i > 4 ? 0x6d8388 : VIDC, marco: MARCO });
    pano('frente', a + 0.5, a + 0.57, 0.95, 2.85, ZG - 0.05, 'metal', MARCO);
    pano('frente', b - 0.57, b - 0.5, 0.95, 2.85, ZG - 0.05, 'metal', MARCO);
  }

  // ---------- main facade: brick bays ----------
  const macizos = [[13.9, 18.2], [25.8, 33.0], [40.6, 47.8], [55.4, 58.4], [61.6, 66.1]];
  for (const m of macizos) caja(m[0], m[1], Y1, YR, ZF, ZB, 'ladrillo', LAD);
  caja(13.9, 66.1, YR, YP, ZF, 0.95, 'ladrillo', LAD);

  // windows: [x0, x1, sash side]
  const vs = [[14.9, 17.4, 1], [26.4, 28.6, 0], [29.9, 32.4, 1], [41.2, 43.6, 0],
              [44.8, 47.2, 1], [56.0, 57.9, 0], [63.6, 65.6, 0]];
  for (let f = 1; f <= 7; f++) {
    const y = F(f);
    vs.forEach((v, k) => {
      ventana('frente', v[0], v[1], y + 0.85, y + 2.3, ZF, { vidrio: (k + f) % 3 === 0 ? 0x74889a : VIDC, marco: MARCO });
      const w = v[1] - v[0], m = v[2] ? v[1] - w * 0.2 : v[0] + w * 0.2;
      pano('frente', m - 0.03, m + 0.03, y + 0.85, y + 2.3, ZF - 0.05, 'metal', MARCO);
    });
    ventana('frente', 62.1, 62.8, y + 1.45, y + 2.15, ZF, { vidrio: VID, marco: MARCO });
    // cream band linking the right-hand balconies on alternate floors
    if (f % 2 === 1) {
      caja(55.4, 58.4, y - 0.45, y + 0.5, ZF - 0.04, ZF + 0.1, 'liso', CREMA);
    }
  }

  // ---------- main facade: recessed balconies ----------
  const balcon = (a, b, y) => {
    baranda('frente', a, b, y + 0.5, ZF + 0.06, { alto: 0.6, color: ACERO, cada: 1.2 });
    for (let k = 1; k <= 3; k++)
      pano('frente', a, b, y + 0.5 + k * 0.14, y + 0.53 + k * 0.14, ZF + 0.05, 'metal', ACERO);
  };
  const grupos = [[18.2, 25.8, 2], [33.0, 40.6, 2], [47.8, 55.4, 2], [58.4, 61.6, 1]];
  for (const g of grupos) {
    const a = g[0], b = g[1], mid = (a + b) / 2;
    if (g[2] === 2) caja(mid - 0.25, mid + 0.25, Y1, YR, ZF + 0.12, ZB, 'ladrillo', LAD);
    caja(a, b, YR - 0.5, YR, ZF, ZB, 'ladrillo', LAD);
    sof(a, b, ZF, ZB, YR - 0.5, SOF);
    for (let f = 1; f <= 7; f++) {
      const y = F(f);
      caja(a, b, y - 0.45, y + 0.5, ZF - 0.04, ZB, 'liso', CREMA);
      sof(a, b, ZF - 0.04, ZB, y - 0.45, SOF);
      const bays = g[2] === 2 ? [[a, mid - 0.25], [mid + 0.25, b]] : [[a, b]];
      for (const q of bays) {
        ventana('frente', q[0] + 0.2, q[0] + 2.75, y + 0.5, y + 2.25, ZB, { vidrio: VID, marco: 0xd5d7d5, nx: 2 });
        balcon(q[0], q[1], y);
      }
    }
  }

  // ---------- glazed stair / lobby shaft, set back ----------
  caja(7.9, 13.9, 0, 24.6, 2.5, 5.9, 'liso', CREMA);
  for (let f = 1; f <= 7; f++) {
    const y = F(f);
    ventana('frente', 8.0, 13.8, y + 0.25, y + 2.35, 2.5, { vidrio: 0x7f929a, marco: MARCO, nx: 3 });
  }
  ventana('frente', 8.0, 13.8, 0.1, 3.0, 2.5, { vidrio: OSC, marco: MARCO, nx: 5 });
  pano('frente', 10.35, 10.41, 0.1, 2.3, 2.42, 'metal', 0xdadcdc);
  pano('frente', 11.4, 11.46, 0.1, 2.3, 2.42, 'metal', 0xdadcdc);
  baranda('frente', 7.9, 13.9, 24.6, 2.6, { alto: 0.8, color: ACERO, cada: 1.5 });

  // ---------- left tower ----------
  caja(0.9, 7.9, 0, Y1, 0.8, 5.9, 'ladrillo', LAD2);
  sof(0, 7.9, 0, 0.8, Y1, SOF);
  sof(0, 0.9, 0.8, 5.9, Y1, SOF);
  caja(1.5, 7.9, Y1, YR, 0, 5.9, 'ladrillo', LAD);
  caja(0, 1.5, Y1, YR, 5.4, 5.9, 'ladrillo', LAD);
  caja(0, 1.5, YR - 0.5, YR, 0, 5.4, 'ladrillo', LAD);
  sof(0, 1.5, 0, 5.4, YR - 0.5, SOF);
  ventana('frente', 1.4, 3.0, 0.95, 2.75, 0.8, { vidrio: VIDC, marco: MARCO });
  ventana('izq', 2.0, 4.4, 0.95, 2.75, 0.9, { vidrio: VID, marco: MARCO, nx: 2 });
  for (let f = 1; f <= 7; f++) {
    const y = F(f);
    // corner balcony with wrapping stone band
    caja(0, 1.5, y - 0.45, y + 0.5, -0.06, 5.4, 'liso', CREMA);
    sof(0, 1.5, -0.06, 5.4, y - 0.45, SOF);
    const fin = f === 1 ? 5.6 : (f % 2 === 1 ? 4.8 : 1.9);
    caja(1.5, fin, y - 0.45, y + 0.5, -0.06, 0.1, 'liso', CREMA);
    ventana('izq', 0.3, 2.5, y + 0.5, y + 2.25, 1.5, { vidrio: VID, marco: 0xd5d7d5, nx: 2 });
    baranda('izq', 0, 5.4, y + 0.5, 0.1, { alto: 0.6, color: ACERO, cada: 1.2 });
    baranda('frente', 0.05, 1.5, y + 0.5, 0.05, { alto: 0.6, color: ACERO, cada: 0.7 });
    for (let k = 1; k <= 3; k++) {
      const h = y + 0.5 + k * 0.14;
      pano('izq', 0, 5.4, h, h + 0.03, 0.08, 'metal', ACERO);
      pano('frente', 0.05, 1.5, h, h + 0.03, 0.03, 'metal', ACERO);
    }
    // front windows
    ventana('frente', 2.1, 4.4, y + 0.8, y + 2.3, 0, { vidrio: f % 3 === 0 ? 0x74889a : VIDC, marco: MARCO });
    pano('frente', 3.87, 3.93, y + 0.8, y + 2.3, -0.05, 'metal', MARCO);
    ventana('frente', 5.8, 6.6, y + 1.4, y + 2.1, 0, { vidrio: VID, marco: MARCO });
  }
  // tower parapet
  caja(0, 7.9, YR, YP, 0, 0.25, 'ladrillo', LAD);
  caja(0, 0.25, YR, YP, 0.25, 5.9, 'ladrillo', LAD);
  caja(0.25, 4.6, YR, YP, 5.65, 5.9, 'ladrillo', LAD);
  caja(7.65, 7.9, YR, YP, 0.25, 1.2, 'ladrillo', LAD);
  // raised brick machine room
  caja(4.6, 7.9, YR, 25.2, 1.2, 5.9, 'ladrillo', LAD);
  pano('frente', 5.2, 6.7, 24.2, 24.75, 1.18, 'liso', 0x3b3532);

  // ---------- rooftop ----------
  baranda('frente', 13.9, 30, YP, 0.85, { alto: 0.55, color: ACERO, vidrio: 0xa9c0c4 });
  caja(18, 23, YR, 25.0, 9, 13, 'ladrillo', LAD2);
  pano('frente', 19, 20, YR, 24.8, 8.98, 'metal', 0x6b6f70);
  caja(36, 40, YR, 24.6, 7, 10, 'ladrillo', LAD2);
  caja(28, 29.5, YR, 23.7, 9, 10.5, 'metal', 0x9a9d9d);
  caja(46, 47.2, YR, 23.6, 6, 7.2, 'metal', 0x9a9d9d);
}
