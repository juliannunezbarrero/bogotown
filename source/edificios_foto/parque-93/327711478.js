export const medidas = { ancho: 21.6, fondo: 67.5, alto: 23.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0x8a5a44, B2 = 0x7d503c, BD = 0x4b3127, GL = 0x5d6b72, GD = 0x2c3336, MK = 0x3a3634;
  const RAIL = 0xa9bcc4, VERDE = 0x4c6330, NEGRO = 0x221b18, ROOF = 0x8b857b;
  const F = i => 3.5 + 2.9 * i;
  const XO = 1.5, XC = 2.2, ZO = 0, ZC = 0.7, XR = 21, ZB = 66.3;

  // helpers: "a" runs along the face, "d" is the depth coordinate
  const box = (c, a0, a1, y0, y1, d0, d1, col, mat) => {
    if (a1 - a0 < 0.01 || y1 - y0 < 0.01) return;
    if (c === 'izq') caja(d0, d1, y0, y1, a0, a1, mat || 'ladrillo', col);
    else caja(a0, a1, y0, y1, d0, d1, mat || 'ladrillo', col);
  };
  const sof = (c, a0, a1, y, d0, d1, col) => {
    if (c === 'izq') cuad([d0, y, a0], [d1, y, a0], [d1, y, a1], [d0, y, a1], 'ladrillo', col);
    else cuad([a0, y, d0], [a1, y, d0], [a1, y, d1], [a0, y, d1], 'ladrillo', col);
  };

  // ---------- main volumes ----------
  caja(XC, XR, 0, 18, ZC, ZB, 'ladrillo', B);
  caja(XC, XR, 18, 20.6, ZC, 27, 'ladrillo', B);
  caja(4.2, XR, 18, 20.3, 27, 64, 'ladrillo', B);
  techo(XC, XR, ZC, 27, 20.63, 'concreto', ROOF);
  techo(4.2, XR, 27, 64, 20.33, 'concreto', ROOF);
  techo(XC, 4.2, 27, 43.5, 18.03, 'concreto', 0x9a6a55);
  techo(XC, 4.2, 55.5, ZB, 18.03, 'concreto', 0x9a6a55);
  techo(4.2, XR, 64, ZB, 18.03, 'concreto', 0x9a6a55);

  // ---------- wall with deep-set windows ----------
  function modulo(c, a0, a1, out, core, vs) {
    let prev = 3.0;
    sof(c, a0, a1, 2.99, out, core, BD);
    for (let i = 0; i < 5; i++) {
      const sill = F(i) + 0.55, head = F(i) + 2.45;
      box(c, a0, a1, prev, sill, out, core, B);
      let a = a0;
      for (const v of vs) {
        box(c, a, v.a0, sill, head, out, core, B);
        const s = sill + (v.up || 0);
        if (v.up) box(c, v.a0, v.a1, sill, s, out, core, B);
        ventana(c, v.a0 + 0.03, v.a1 - 0.03, s + 0.03, head - 0.03, core,
          { vidrio: (i + Math.round(v.a0)) % 3 === 0 ? 0x7d8e96 : GL, marco: MK, grosor: 0.06, nx: v.n || 1, ny: 1 });
        // small ventilation slots in the brickwork
        const w = v.a1 - v.a0;
        for (const t of [0.2, 0.8]) {
          const m = v.a0 + w * t;
          pano(c, m - 0.22, m + 0.22, head + 0.22, head + 0.29, out - 0.012, 'liso', NEGRO);
        }
        a = v.a1;
      }
      box(c, a, a1, sill, head, out, core, B);
      sof(c, a0, a1, head - 0.005, out, core, BD);
      prev = head;
    }
    box(c, a0, a1, prev, 18, out, core, B);
  }

  // ---------- stacks of long brick balconies ----------
  function balcones(c, a0, a1, g0, g1, out, core, ext, iMin, plantas, split) {
    const m = g0 + (g1 - g0) * split;
    // brick piers, full height
    box(c, g0, g0 + 0.6, 0, 17.55, out, core, B2);
    box(c, m - 0.35, m + 0.35, 0, 17.55, out, core, B2);
    box(c, g1 - 0.6, g1, 0, 17.55, out, core, B2);
    for (let i = 0; i < 5; i++) {
      const y = F(i);
      const w1 = m - g0 - 0.95, w2 = g1 - m - 0.95;
      ventana(c, g0 + 0.62, m - 0.37, y + 0.1, y + 2.4, core, { vidrio: GD, marco: MK, grosor: 0.06, nx: Math.max(2, Math.round(w1 / 1.9)), ny: 1 });
      ventana(c, m + 0.37, g1 - 0.62, y + 0.1, y + 2.4, core, { vidrio: GD, marco: MK, grosor: 0.06, nx: Math.max(2, Math.round(w2 / 1.9)), ny: 1 });
      if (i < iMin) {
        box(c, g0, g1, 3.0, y + 0.25, out - 0.1, core, B);
        sof(c, g0, g1, 2.99, out - 0.1, core, BD);
        baranda(c, g0 + 0.05, g1 - 0.05, y + 0.25, out, { alto: 0.8, color: 0x3f4a45, cada: 0.9 });
        continue;
      }
      box(c, a0, a1, y - 0.4, y + 0.85, ext, ext + 0.22, B);
      box(c, a0, a1, y - 0.4, y + 0.05, ext + 0.22, core, B2);
      box(c, a0, a0 + 0.2, y + 0.05, y + 0.85, ext + 0.22, core, B);
      box(c, a1 - 0.2, a1, y + 0.05, y + 0.85, ext + 0.22, core, B);
      sof(c, a0, a1, y - 0.41, ext, core, BD);
      if (plantas.includes(i)) {
        const n = Math.max(3, Math.round((a1 - a0) / 1.1)), s = (a1 - a0 - 0.6) / n;
        for (let k = 0; k < n; k++)
          box(c, a0 + 0.3 + k * s, a0 + 0.3 + (k + 1) * s, y + 0.05, y + 1.02 + ((k * 7 + i * 3) % 5) * 0.06, ext + 0.23, ext + 0.62, (k + i) % 2 ? VERDE : 0x5a7238, 'liso');
        baranda(c, a0 + 0.05, a1 - 0.05, y + 0.85, ext + 0.1, { alto: 0.25, color: 0x46514c, cada: 1.8 });
      } else {
        baranda(c, a0 + 0.05, a1 - 0.05, y + 0.85, ext + 0.1, { alto: 0.42, color: 0x68747a, vidrio: RAIL });
      }
    }
    sof(c, g0, g1, 17.545, out, core, BD);
    box(c, g0, g1, 17.55, 18, out, core, B);
  }

  // ---------- attic wall flush with the facade, with long slits ----------
  function atico(c, a0, a1, out, core, top, slits) {
    box(c, a0, a1, 18, 18.95, out, core, B);
    let a = a0;
    for (const s of slits) {
      box(c, a, s[0], 18.95, 19.55, out, core, B);
      ventana(c, s[0] + 0.02, s[1] - 0.02, 18.97, 19.53, core, { vidrio: GD, marco: MK, grosor: 0.05, nx: Math.max(1, Math.round((s[1] - s[0]) / 1.6)), ny: 1 });
      a = s[1];
    }
    box(c, a, a1, 18.95, 19.55, out, core, B);
    sof(c, a0, a1, 19.545, out, core, BD);
    box(c, a0, a1, 19.55, top, out, core, B);
  }

  // ---------- long left facade (z = 0 is the street corner) ----------
  balcones('izq', -1.2, 15, 0, 15, XO, XC, 0, 0, [0], 0.6);
  modulo('izq', 15, 27, XO, XC, [
    { a0: 16, a1: 18.2 }, { a0: 19.7, a1: 23, up: 0.85, n: 2 }, { a0: 24.4, a1: 26.3 }]);
  balcones('izq', 27, 35.6, 27, 35.4, XO, XC, 0, 1, [2], 0.55);
  balcones('izq', 35.6, 43.5, 35.4, 43.5, XO, XC, 0.45, 1, [], 0.5);
  modulo('izq', 43.5, 55.5, XO, XC, [
    { a0: 44.4, a1: 46.7 }, { a0: 48.2, a1: 51.6, up: 0.85, n: 2 }, { a0: 53, a1: 54.9 }]);
  balcones('izq', 55.5, 67.5, 55.5, ZB, XO, XC, 0, 1, [3, 4], 0.4);

  atico('izq', 0, 15, XO, XC, 20.95, [[1.4, 7], [8, 13.8]]);
  atico('izq', 15, 27, XO, XC, 20.65, [[16.2, 19.2], [20.4, 24]]);
  caja(XC, 4.2, 18, 20.3, 43.5, 55.5, 'ladrillo', B);
  techo(XC, 4.2, 43.5, 55.5, 20.33, 'concreto', ROOF);
  atico('izq', 43.5, 55.5, XO, XC, 20.45, [[44.4, 47.4], [48.4, 52]]);

  // set-back attic terraces
  for (const t of [[27, 43.5], [55.5, ZB]]) {
    caja(XO, XC, 18, 18.6, t[0], t[1], 'ladrillo', B);
    baranda('izq', t[0] + 0.05, t[1] - 0.05, 18.6, XO + 0.15, { alto: 0.5, color: 0x68747a, vidrio: RAIL });
  }
  ventana('izq', 28, 34.5, 18.3, 19.6, 4.2, { vidrio: GL, marco: MK, nx: 4 });
  ventana('izq', 36, 42.5, 18.3, 19.6, 4.2, { vidrio: GL, marco: MK, nx: 4 });
  ventana('izq', 56.3, 59.5, 18.3, 19.6, 4.2, { vidrio: GL, marco: MK, nx: 2 });
  ventana('izq', 60.2, 63.5, 18.3, 19.6, 4.2, { vidrio: GL, marco: MK, nx: 2 });

  // ground floor, left side: square dark windows, piers and entrance
  for (const w of [[2, 4.3], [6, 7.9], [10.3, 12], [16, 17.6], [24.3, 26], [29, 31], [32.6, 34.4], [36.6, 38.4], [40.4, 42.4], [45, 47], [53, 54.8], [57, 59], [61.2, 64.6]])
    ventana('izq', w[0], w[1], 0.95, 2.5, XC, { vidrio: 0x1d2326, marco: 0x2b2624, nx: 1 });
  for (const z of [15, 18.6, 23, 48, 52]) caja(XO, XC, 0, 3, z, z + 0.6, 'ladrillo', B2);
  ventana('izq', 19.5, 22.7, 0.05, 2.6, XC, { vidrio: 0x1b2022, marco: 0x2b2624, nx: 3 });
  ventana('izq', 48.9, 51.7, 0.05, 2.6, XC, { vidrio: 0x1b2022, marco: 0x2b2624, nx: 2 });

  // ---------- main street facade ----------
  balcones('frente', 2.2, 7.3, 2.2, 7.3, ZO, ZC, -1.2, 0, [0], 0.52);
  modulo('frente', 7.3, XR, ZO, ZC, [
    { a0: 10, a1: 12.1 }, { a0: 14.3, a1: 16.2 }, { a0: 18.7, a1: 20, up: 0.85 }]);
  caja(XO, XC, 17.55, 18, 0, ZC, 'ladrillo', B);
  atico('frente', XC, XR, ZO, ZC, 20.95, [[3, 7], [9.8, 12.4], [14, 16.6], [18.4, 20.2]]);
  // continuous brick band above the ground floor
  caja(7.3, XR, 3.0, 4.0, -0.12, 0, 'ladrillo', B2);
  sof('frente', 7.3, XR, 2.98, -0.12, ZC, BD);
  pano('frente', 7.3, XR, 3.88, 3.95, -0.135, 'ladrillo', BD);
  // ground floor
  ventana('frente', 2.9, 4.4, 0.95, 2.6, ZC, { vidrio: 0x1d2326, marco: 0x2b2624 });
  ventana('frente', 5.25, 6.6, 0.95, 2.6, ZC, { vidrio: 0x1d2326, marco: 0x2b2624 });
  caja(7.3, 16.2, 0, 2.98, 0.12, ZC, 'ladrillo', B);
  pano('frente', 16.25, 18.5, 0.5, 2.95, ZC - 0.015, 'liso', NEGRO);
  for (let k = 0; k < 9; k++)
    caja(16.32 + k * 0.25, 16.4 + k * 0.25, 0.5, 2.98, ZC - 0.22, ZC, 'metal', 0x4a443f);
  caja(16.2, 18.55, 0, 0.5, 0.3, ZC, 'ladrillo', B2);
  caja(20.4, XR, 0, 2.98, 0.12, ZC, 'ladrillo', B2);

  // ---------- right side ----------
  const cols = [[3, 4.8, 0], [7, 8.1, 1], [11, 12.8, 0], [23.5, 25.3, 0], [27.5, 28.6, 1], [31.5, 33.3, 0], [44, 45.8, 0], [48, 49.1, 1], [52, 53.8, 0], [62.5, 64.3, 0]];
  for (let i = 0; i < 5; i++) {
    const y = F(i);
    for (const q of cols)
      ventana('der', q[0], q[1], y + (q[2] ? 1.2 : 0.65), y + 2.4, XR, { vidrio: (i + q[2]) % 2 ? 0x8b9aa0 : GL, marco: MK });
    for (const z of [15.5, 36, 56]) {
      ventana('der', z + 0.4, z + 4.1, y + 0.1, y + 2.4, XR, { vidrio: GD, marco: MK, nx: 3 });
      caja(XR, 21.6, y - 0.35, y + 0.8, z, z + 4.5, 'ladrillo', B);
      sof('izq', z, z + 4.5, y - 0.36, XR, 21.6, BD);
      baranda('der', z + 0.05, z + 4.45, y + 0.8, 21.5, { alto: 0.35, color: 0x68747a, vidrio: RAIL });
    }
  }
  for (const q of cols) {
    ventana('der', q[0], q[1], 1, 2.4, XR, { vidrio: 0x1d2326, marco: MK });
    if (q[1] < 62) ventana('der', q[0], q[1], 18.9, 19.6, XR, { vidrio: GD, marco: MK });
  }
  caja(XR, 21.15, 0, 20.9, 21.2, 21.4, 'metal', 0x5b5a58);

  // ---------- back ----------
  for (let i = 0; i < 5; i++) {
    const y = F(i);
    for (const q of [[3, 6.2, 2], [8.2, 10, 1], [11.8, 14.6, 2], [16.8, 18.8, 1]])
      ventana('fondo', q[0], q[1], y + 0.6, y + 2.4, ZB, { vidrio: GL, marco: MK, nx: q[2] });
  }
  for (const x of [4, 9, 14]) ventana('fondo', x, x + 2.2, 0.9, 2.5, ZB, { vidrio: 0x1d2326, marco: MK });
  ventana('fondo', 6, 11, 18.4, 19.6, 64, { vidrio: GL, marco: MK, nx: 3 });
  ventana('fondo', 13, 18, 18.4, 19.6, 64, { vidrio: GL, marco: MK, nx: 3 });
  caja(XC, XR, 18, 18.6, ZB - 0.25, ZB, 'ladrillo', B);
  baranda('fondo', XC + 0.1, XR - 0.1, 18.6, ZB - 0.12, { alto: 0.5, color: 0x68747a, vidrio: RAIL });

  // ---------- roof: parapets, wedge chimneys, machine rooms ----------
  caja(XR - 0.25, XR, 20.6, 20.95, ZC, 27, 'ladrillo', B);
  caja(XC, XR, 20.6, 20.9, 26.75, 27, 'ladrillo', B);
  caja(XR - 0.25, XR, 20.3, 20.6, 27, 64, 'ladrillo', B);
  caja(4.2, XR, 20.3, 20.6, 63.75, 64, 'ladrillo', B);
  caja(4.2, 4.45, 20.3, 20.6, 27, 43.5, 'ladrillo', B);
  caja(4.2, 4.45, 20.3, 20.6, 55.5, 63.75, 'ladrillo', B);

  function cuna(x0, x1, zs, zt, zb, h) { // slopes up from zs to zt, flat to zb, vertical back
    const y = 20.1;
    cuad([x0, y, zs], [x1, y, zs], [x1, h, zt], [x0, h, zt], 'ladrillo', B2);
    cuad([x0, h, zt], [x1, h, zt], [x1, h, zb], [x0, h, zb], 'ladrillo', B);
    cuad([x0, y, zb], [x1, y, zb], [x1, h, zb], [x0, h, zb], 'ladrillo', B);
    for (const x of [x0, x1])
      cuad([x, y, zs], [x, y, zb], [x, h, zb], [x, h, zt], 'ladrillo', B);
  }
  cuna(2.3, 4.1, 17.6, 19.3, 20.2, 23.1);
  cuna(2.3, 4.1, 22.4, 24.1, 25, 22.9);
  cuna(2.3, 4.1, 49.2, 50.9, 51.8, 22.9);
  cuna(2.3, 4.1, 52.6, 54.3, 55.2, 22.9);
  caja(2.9, 3.05, 23.0, 23.1, 19.6, 19.75, 'metal', 0x55585a);
  caja(XC, 3.4, 18, 22.4, 65.2, ZB, 'ladrillo', B);

  caja(10, 15, 20.6, 22.6, 16, 22, 'ladrillo', B2);
  techo(10, 15, 16, 22, 22.63, 'concreto', ROOF);
  caja(10, 15, 20.3, 22.3, 46, 52, 'ladrillo', B2);
  techo(10, 15, 46, 52, 22.33, 'concreto', ROOF);
  for (const z of [6, 32, 38, 58]) {
    const y = z < 27 ? 20.6 : 20.3;
    caja(12, 14, y, y + 0.35, z, z + 2, 'metal', 0x9aa0a2);
    techo(12.1, 13.9, z + 0.1, z + 1.9, y + 0.37, 'vidrio', 0x6f8088);
  }
}
