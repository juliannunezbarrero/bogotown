export const medidas = { ancho: 23.2, fondo: 17.0, alto: 20.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8f5742, LAD2 = 0x7d4a39, BLA = 0xcdc8bf, COP = 0xd9d5cc;
  const VID = 0x2c3b4e, VOS = 0x1d2329, MAR = 0x25272a, GRIS = 0x77787a;

  // glass planes: front z=0.35, left x=0.5, right x=22.9, back z=16.6 / 13.3
  const XI = 0.5, XD = 22.9, ZF = 0.35, ZA = 16.6, ZB = 13.3, XM = 8.7;

  // L-shaped ring/slab around the whole volume, projecting "o" (and "f" to the front)
  const banda = (y0, y1, o, f, mat, col) => {
    const b = Math.min(o, 0.25);
    caja(XI - o, XM + b, y0, y1, ZF - f, ZA + b, mat, col);
    caja(XM + b, XD + b, y0, y1, ZF - f, ZB + b, mat, col);
  };

  // ---------- ground floor, set back under the upper floors ----------
  const GX = 1.4, GZ = 1.2;
  caja(GX, XM, 0, 3.6, GZ, ZA, 'ladrillo', LAD);
  caja(XM, XD, 0, 3.6, GZ, ZB, 'ladrillo', LAD);
  banda(2.95, 3.6, 0, 0, 'ladrillo', LAD);
  // platform and steps inside the lot
  caja(0.35, GX, 0, 0.3, 1.2, 13.4, 'ladrillo', LAD2);
  caja(0.05, 0.35, 0, 0.15, 1.2, 13.4, 'ladrillo', LAD2);
  caja(0.05, 0.35, 0.15, 0.8, 1.2, 4.8, 'ladrillo', LAD);
  // left side: solid wall at the rear, piers and dark openings
  caja(XI, GX, 0, 2.95, 13.4, ZA, 'ladrillo', LAD);
  const pz = [1.2, 4.2, 7.25, 10.3, 13.4];
  for (let i = 1; i < 4; i++) caja(XI, GX, 0, 2.95, pz[i] - 0.35, pz[i] + 0.35, 'ladrillo', LAD);
  for (let i = 0; i < 4; i++) {
    ventana('izq', pz[i] + 0.4, pz[i + 1] - 0.4, 0.35, 2.9, GX,
      {vidrio: VOS, marco: MAR, nx: 2, ny: 1});
  }

  // ---------- upper core ----------
  caja(XI, XM, 3.6, 16.5, ZF, ZA, 'ladrillo', LAD2);
  caja(XM, XD, 3.6, 16.5, ZF, ZB, 'ladrillo', LAD2);

  // front piers, full height
  const px = [[0.2, 1.3], [5.85, 6.6], [11.35, 12.1], [16.85, 17.6], [22.2, 23.12]];
  px.forEach((p, i) => {
    const z1 = i === 0 ? 1.25 : GZ;
    caja(p[0], p[1], 0, 15.0, -0.1, z1, 'ladrillo', LAD);
  });

  // front ground floor: shopfronts and entrance
  for (let i = 0; i < 4; i++) {
    const a = px[i][1] + 0.1, b = px[i + 1][0] - 0.1;
    if (i === 1) {
      const m = (a + b) / 2;
      ventana('frente', a, m - 1.05, 0.5, 2.9, GZ, {vidrio: VOS, marco: MAR});
      ventana('frente', m - 1, m + 1, 0.05, 2.9, GZ, {vidrio: VOS, marco: 0x55585b, nx: 2, grosor: 0.09});
      ventana('frente', m + 1.05, b, 0.5, 2.9, GZ, {vidrio: VOS, marco: MAR});
      caja(m - 1.6, m + 1.6, 2.75, 2.95, -0.7, GZ, 'concreto', BLA);
      caja(m - 1.6, m + 1.6, 0, 0.15, -0.3, GZ, 'concreto', GRIS);
    } else {
      ventana('frente', a, b, 0.4, 2.9, GZ, {vidrio: VOS, marco: MAR, nx: 4});
    }
  }

  // ---------- white bands and ribbon windows ----------
  banda(3.6, 3.8, 0.32, 0.32, 'concreto', COP);
  banda(3.8, 4.1, 0.2, 0.2, 'concreto', BLA);
  const H = 3.1;
  for (let f = 0; f < 4; f++) {
    const y0 = 4.1 + f * H, y1 = y0 + 1.6;
    if (f < 3) {
      banda(y1, y1 + 1.5, 0.22, 0.2, 'concreto', BLA);
      // panel joints of the left spandrel
      for (let k = 1; k < 6; k++) {
        const z = 1.25 + k * 2.56;
        pano('izq', z - 0.015, z + 0.015, y1, y1 + 1.5, XI - 0.235, 'liso', 0xaaa59c);
      }
    }
    // left: continuous ribbon
    for (let k = 0; k < 4; k++) {
      const w = (ZA - 1.25) / 4;
      ventana('izq', 1.25 + k * w, 1.25 + (k + 1) * w, y0, y1, XI,
        {vidrio: VID, marco: MAR, nx: 3, grosor: 0.05});
    }
    // front: one window per bay
    for (let i = 0; i < 4; i++) {
      ventana('frente', px[i][1], px[i + 1][0], y0, y1, ZF,
        {vidrio: VID, marco: MAR, nx: 4, grosor: 0.05});
    }
    // back: ribbon turning the corner, then single windows
    ventana('fondo', XI, 3.6, y0, y1, ZA, {vidrio: VID, marco: MAR, nx: 2, grosor: 0.05});
    ventana('fondo', 5.2, 7.8, y0, y1, ZA, {vidrio: VID, marco: MAR, nx: 2});
    for (let i = 0; i < 4; i++) {
      const a = 9.9 + i * 3.3;
      ventana('fondo', a, a + 2.2, y0, y1, ZB, {vidrio: VID, marco: MAR, nx: 2});
    }
    // right side: sparse windows
    ventana('der', 1.5, 4.3, y0, y1, XD, {vidrio: VID, marco: MAR, nx: 2});
    ventana('der', 8.8, 11.0, y0, y1, XD, {vidrio: VID, marco: MAR, nx: 2});
  }

  // rear service openings
  ventana('fondo', 3, 5.5, 0.1, 2.5, ZA, {vidrio: VOS, marco: MAR, nx: 2});
  ventana('fondo', 13, 15.4, 0.1, 2.5, ZB, {vidrio: VOS, marco: MAR, nx: 2});

  // ---------- corbelled brick crown band and coping ----------
  banda(15.0, 15.2, 0.28, 0.46, 'ladrillo', LAD2);
  banda(15.2, 15.4, 0.36, 0.5, 'ladrillo', LAD);
  banda(15.4, 16.95, 0.42, 0.55, 'ladrillo', LAD);
  banda(16.95, 17.2, 0.48, 0.65, 'concreto', COP);
  techo(0.45, XM, 0.25, ZA - 0.1, 17.22, 'concreto', GRIS);
  techo(XM, XD - 0.1, 0.25, ZB - 0.1, 17.22, 'concreto', GRIS);

  // ---------- set-back penthouse with sloped glazing ----------
  const YB = 17.2, YT = 19.65;
  const ext = [[1.5, 1.5], [21.7, 1.5], [21.7, 12.2], [7.7, 12.2], [7.7, 15.5], [1.5, 15.5]];
  const int = [[2.9, 2.9], [20.3, 2.9], [20.3, 10.8], [6.3, 10.8], [6.3, 14.1], [2.9, 14.1]];
  caja(2.95, 6.25, YB, YT, 2.95, 14.05, 'liso', 0x33363a);
  caja(6.25, 20.25, YB, YT, 2.95, 10.75, 'liso', 0x33363a);
  const mez = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6;
    const a = ext[i], b = ext[j], c = int[j], d = int[i];
    cuad([a[0], YB, a[1]], [b[0], YB, b[1]], [c[0], YT, c[1]], [d[0], YT, d[1]], 'vidrio', 0x2a333c);
    const L = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]);
    const n = Math.max(2, Math.round(L / 1.45));
    const e = 0.045 / L;
    for (let k = 0; k <= n; k++) {
      const t = Math.min(1 - e, Math.max(e, k / n));
      const p0 = mez(a, b, t - e), p1 = mez(a, b, t + e);
      const q0 = mez(d, c, t - e), q1 = mez(d, c, t + e);
      cuad([p0[0], YB + 0.05, p0[1]], [p1[0], YB + 0.05, p1[1]],
        [q1[0], YT + 0.05, q1[1]], [q0[0], YT + 0.05, q0[1]], 'metal', 0x8d9092);
    }
    // horizontal transom halfway up the slope
    const r0 = mez(a, d, 0.49), r1 = mez(b, c, 0.49), s0 = mez(a, d, 0.52), s1 = mez(b, c, 0.52);
    const h0 = YB + (YT - YB) * 0.49 + 0.05, h1 = YB + (YT - YB) * 0.52 + 0.05;
    cuad([r0[0], h0, r0[1]], [r1[0], h0, r1[1]], [s1[0], h1, s1[1]], [s0[0], h1, s0[1]], 'metal', 0x8d9092);
  }
  // pale flat roof slab
  caja(2.65, 6.55, YT, 20.0, 2.65, 14.35, 'concreto', COP);
  caja(6.55, 20.55, YT, 20.0, 2.65, 11.05, 'concreto', COP);
}
