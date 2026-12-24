export const medidas = { ancho: 42.7, fondo: 87.4, alto: 11.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1e21, NEGRO2 = 0x292a2d, PLATA = 0xa3a6a8, GRIS = 0x6a6e6e, MURO = 0x2f2f31;
  const BLANCO = 0xd6d7d6, VID = 0x59636a, VCLARO = 0xaab4b2, FONDO = 0x141517;
  const Y1 = 3.5, Y2 = 6.45, Y3 = 9.4;
  const P = 2.6, G = 0.42, XT = 9.5, XA = 25.1, XB = 30.3, XE = 40.7, W = 42.7, ZF = 14, ZL = 87.4;

  // ---------- main volumes ----------
  caja(0, XE, Y2, 9.2, 0.25, ZF, 'concreto', MURO);
  caja(XT, XE, Y1, Y2, 0.25, ZF, 'concreto', MURO);
  caja(0, XT, Y1, Y2, 2.2, ZF, 'concreto', MURO);
  caja(0, XE, 0, Y1, 1.0, ZF, 'concreto', MURO);
  caja(0, XE, 3.35, Y1, 0.02, 1.0, 'liso', NEGRO);
  caja(XE, W, 0, 8.9, 0.3, ZF, 'liso', NEGRO);
  // roof and parapets
  techo(0.2, XE - 0.2, 0.4, ZF - 0.2, 9.22, 'concreto', 0x6b6b68);
  caja(0, XE, 9.2, Y3, 0.02, 0.3, 'metal', NEGRO2);
  caja(0, 0.2, 9.2, Y3, 0.3, ZF, 'concreto', MURO);
  caja(XE - 0.2, XE, 9.2, Y3, 0.3, ZF, 'concreto', MURO);
  caja(0.2, XE - 0.2, 9.2, Y3, ZF - 0.2, ZF, 'concreto', MURO);
  techo(XE, W, 0.3, ZF, 8.92, 'concreto', 0x5b5b59);

  // rear hall with a shallow metal gable roof
  const YE = 7.0, YR = 8.9, XM = W / 2;
  caja(0, W, 0, YE, ZF, ZL, 'concreto', 0x7f7c74);
  cuad([0, YE, ZF], [XM, YR, ZF], [XM, YR, ZL], [0, YE, ZL], 'metal', 0x85898b);
  cuad([XM, YR, ZF], [W, YE, ZF], [W, YE, ZL], [XM, YR, ZL], 'metal', 0x7d8183);
  cuad([0, YE, ZL], [XM, YR, ZL], [W, YE, ZL], [XM, YE, ZL], 'liso', 0x7f7c74);
  caja(XM - 0.3, XM + 0.3, YR - 0.1, YR + 0.1, ZF, ZL, 'metal', 0x6d7173);
  for (let i = 0; i < 10; i++) {
    const z = ZF + 6 + i * 7.2;
    caja(0, 0.12, YE, YE + 0.12, z - 3.6, z + 3.6, 'metal', 0x5c6062);
    pano('izq', z - 0.2, z + 0.2, 0, YE, 0, 'concreto', 0x6d6a63);
    pano('der', z - 0.2, z + 0.2, 0, YE, W, 'concreto', 0x6d6a63);
  }
  rejilla(2, W - 2, 4.6, 6.2, 7, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZL, {vidrio: VID, marco: NEGRO2, nx: 3});
  }, {margenX: 0.8, margenY: 0});
  pano('fondo', 17, 21, 0, 3.4, ZL, 'metal', 0x4b4e50);
  pano('fondo', 25, 26.2, 0, 2.3, ZL, 'metal', 0x3b3d3f);

  // ---------- helpers ----------
  function lamas(a0, a1, y0, y1, z, zb, color, paso, div) {
    const n = Math.max(1, Math.round((y1 - y0) / paso)), h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + i * h + h * 0.22;
      caja(a0, a1, y, y + h * 0.56, z, z + 0.08, 'metal', color);
    }
    for (let k = 0; k <= div; k++) {
      const x = a0 + 0.04 + (a1 - a0 - 0.08) * k / div;
      caja(x - 0.025, x + 0.025, y0, y1, z + 0.06, zb, 'metal', color);
    }
  }
  function barra(x0, y0, x1, y1, w, zf, zb, mat, col) {
    const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    if (L < 1e-6) return; // zero-length segment: nothing to draw
    const nx = -dy / L * w / 2, ny = dx / L * w / 2;
    const a = [x0 + nx, y0 + ny], b = [x1 + nx, y1 + ny], c = [x1 - nx, y1 - ny], d = [x0 - nx, y0 - ny];
    cuad([a[0], a[1], zf], [b[0], b[1], zf], [c[0], c[1], zf], [d[0], d[1], zf], mat, col);
    cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], zb], [a[0], a[1], zb], mat, col);
    cuad([d[0], d[1], zf], [c[0], c[1], zf], [c[0], c[1], zb], [d[0], d[1], zb], mat, col);
  }
  function anillo(cx, cy, r, w, zf, zb, n, col) {
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      barra(cx + r * Math.cos(a), cy + r * Math.sin(a), cx + r * Math.cos(b), cy + r * Math.sin(b), w, zf, zb, 'liso', col);
    }
  }

  // ---------- left wing: black louvres above, silver below ----------
  lamas(0.06, XT, Y2, Y3 - 0.05, 0, 0.25, NEGRO2, 0.16, 5);
  caja(0, 0.06, Y2, Y3, 0, 0.25, 'liso', NEGRO);
  for (let i = 0; i < 6; i++) {
    const x = XT + i * P, a = x + G, b = x + P;
    pano('frente', a, b, Y1, Y3, 0.245, 'liso', FONDO);
    lamas(a, b, Y2, Y3 - 0.05, 0, 0.25, NEGRO2, 0.16, 2);
    ventana('frente', a + 0.12, b - 0.12, 4.75, 6.3, 0.24, {vidrio: 0x7c878b, marco: 0x8b8f90, nx: 2, saliente: 0.05});
    lamas(a, b, Y1, Y2, 0, 0.25, PLATA, 0.16, 2);
    caja(x, a, Y2, Y3, 0.05, 0.25, 'liso', NEGRO2);
    caja(x, a, Y1, Y2, 0.05, 0.25, 'concreto', GRIS);
    if (i % 2 === 1) {
      ventana('frente', x + 0.02, a - 0.02, 6.85, 7.95, 0.05, {vidrio: VCLARO, marco: BLANCO, grosor: 0.05});
      ventana('frente', x + 0.02, a - 0.02, 7.95, 9.0, 0.05, {vidrio: VCLARO, marco: BLANCO, grosor: 0.05});
      ventana('frente', x + 0.02, a - 0.02, 4.95, 6.4, 0.05, {vidrio: 0x7f8a8c, marco: 0xb9bcbb, grosor: 0.05});
    }
  }

  // ---------- planted terrace at the left corner ----------
  rejilla(0.2, XT - 0.1, 3.55, 6.35, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.2, {vidrio: VID, marco: 0x77797a, ny: 2});
  }, {margenX: 0.04, margenY: 0});
  caja(0.06, XT, Y1, 4.9, 0.1, 0.14, 'liso', 0x3b3d3f);
  lamas(0, XT, Y1, 4.98, 0, 0.14, PLATA, 0.16, 8);
  caja(0.06, 0.1, Y1, 4.9, 0.1, 2.2, 'liso', 0x3b3d3f);
  for (let i = 0; i < 9; i++) {
    const y = Y1 + 0.04 + i * 0.164;
    caja(0, 0.07, y, y + 0.09, 0.08, 2.2, 'metal', PLATA);
  }
  caja(0.1, XT, Y1, 4.7, 0.3, 0.9, 'liso', 0x3a3128);
  const verdes = [0x5c7034, 0x7d7f3a, 0x435a2b, 0x8d7a3c];
  for (let i = 0; i < 17; i++) {
    const x = 0.75 + i * 0.5, alt = 0.7 + 0.25 * ((i * 7) % 4) / 3;
    for (let k = -2; k <= 2; k++) {
      const tx = Math.max(0.1, x + k * 0.33), ty = 4.7 + alt * (1.15 - Math.abs(k) * 0.22);
      const tz = 0.55 + ((i + k + 4) % 3 - 1) * 0.35;
      const mx = (x + tx) / 2;
      cuad([x, 4.65, 0.6], [mx - 0.1, ty - 0.12, 0.55], [tx, ty, tz], [mx + 0.12, ty - 0.35, 0.65], 'liso', verdes[(i + k + 4) % 4]);
    }
  }

  // ---------- glazed bay with the steel X ----------
  caja(XA, XA + 0.2, Y1, Y3, 0, 0.25, 'concreto', GRIS);
  caja(XB - 0.2, XB, Y1, Y3, 0, 0.25, 'concreto', GRIS);
  caja(XA + 0.2, XB - 0.2, Y1, 3.85, 0, 0.25, 'concreto', GRIS);
  caja(XA + 0.2, XB - 0.2, 9.15, Y3, 0, 0.25, 'concreto', GRIS);
  caja(XA + 0.2, XB - 0.2, 6.3, 6.62, 0.1, 0.25, 'concreto', 0x7b7f7d);
  ventana('frente', XA + 0.2, XB - 0.2, 3.85, 6.3, 0.25, {vidrio: VCLARO, marco: 0x8c908e, nx: 4});
  ventana('frente', XA + 0.2, XB - 0.2, 6.62, 9.15, 0.25, {vidrio: VCLARO, marco: 0x8c908e, nx: 4});
  barra(XA + 0.12, 9.2, XB - 0.12, 3.75, 0.24, -0.1, 0.12, 'metal', 0x8d9193);
  barra(XA + 0.12, 3.75, XB - 0.12, 9.2, 0.24, -0.08, 0.12, 'metal', 0x969a9c);
  caja((XA + XB) / 2 - 0.22, (XA + XB) / 2 + 0.22, 6.24, 6.7, -0.12, 0.12, 'metal', 0x8d9193);

  // ---------- right wing: silver above, black below ----------
  for (let i = 0; i < 4; i++) {
    const a = XB + i * P, b = a + P - G, c = a + P;
    pano('frente', a, b, Y1, Y3, 0.245, 'liso', FONDO);
    lamas(a, b, Y2, Y3 - 0.05, 0, 0.25, PLATA, 0.16, 2);
    ventana('frente', a + 0.1, b - 0.08, 4.95, 6.35, 0.24, {vidrio: 0x4c555b, marco: 0x9a9d9d, nx: 2, saliente: 0.05});
    lamas(a, b, Y1, Y2, 0, 0.25, NEGRO2, 0.16, 2);
    caja(b, c, Y2, Y3, 0.05, 0.25, 'concreto', GRIS);
    caja(b, c, Y1, Y2, 0.05, 0.25, 'liso', NEGRO2);
    if (i === 0) ventana('frente', b + 0.02, c - 0.02, 7.75, 9.15, 0.05, {vidrio: 0x3f484e, marco: 0x4c5052, grosor: 0.05});
    if (i % 2 === 0) ventana('frente', b + 0.02, c - 0.02, 4.95, 6.4, 0.05, {vidrio: VCLARO, marco: BLANCO, grosor: 0.05});
    // ground-floor louvred shutters
    lamas(a + 0.2, c - 0.2, 0.12, 3.35, 0.82, 1.0, 0x7c7e7f, 0.17, 2);
    caja(c - 0.2, i === 3 ? c : c + 0.2, 0, 3.35, 0.5, 1.0, 'liso', NEGRO2);
  }
  caja(XB - 0.2, XB + 0.2, 0, 3.35, 0.5, 1.0, 'liso', NEGRO2);

  // ---------- ground floor: mesh gates ----------
  const ejes = [0, 4.75, 9.5, 14.7, 19.9, XA];
  for (let i = 0; i < 5; i++) {
    const a = ejes[i] + (i === 0 ? 0.12 : 0.25), b = ejes[i + 1] - 0.25, w = (b - a) / 4;
    for (let k = 0; k < 4; k++) {
      ventana('frente', a + k * w + 0.015, a + (k + 1) * w - 0.015, 0.08, 2.72, 1.0,
        {vidrio: 0x3d4347, marco: 0xa0a3a3, grosor: 0.06, ny: 2});
    }
    lamas(a, b, 2.76, 3.35, 0.85, 1.0, 0x6a6c6d, 0.15, 4);
    caja(ejes[i + 1] - 0.25, ejes[i + 1] + 0.25, 0, 3.35, 0.5, 1.0, 'liso', 0x2b2d31);
  }
  caja(0, 0.12, 0, 3.35, 0.8, 1.0, 'concreto', MURO);

  // main entrance under the X
  ventana('frente', XA + 0.27, XB - 0.22, 0.05, 3.3, 1.0, {vidrio: 0x2c3338, marco: 0x3a3c3e, nx: 4});
  caja(XA + 0.27, XB - 0.22, 2.45, 2.55, 0.92, 1.0, 'metal', 0x3a3c3e);
  anillo(XA + 1.1, 1.45, 0.68, 0.1, 0.93, 1.0, 18, BLANCO);
  anillo(XB - 1.05, 1.45, 0.68, 0.1, 0.93, 1.0, 18, BLANCO);
  caja((XA + XB) / 2 - 0.12, (XA + XB) / 2 - 0.08, 0.9, 1.5, 0.88, 1.0, 'metal', PLATA);
  caja((XA + XB) / 2 + 0.12, (XA + XB) / 2 + 0.16, 0.9, 1.5, 0.88, 1.0, 'metal', PLATA);

  // ---------- black annex at the right end ----------
  lamas(XE + 0.02, W, 3.45, 8.9, 0.14, 0.3, NEGRO2, 0.17, 2);
  lamas(XE + 0.02, XE + 0.7, 0.1, 3.4, 0.18, 0.3, NEGRO2, 0.18, 1);
  caja(XE + 0.75, W - 0.05, 0, 3.3, 0.22, 0.3, 'metal', 0x242528);
  caja(XE + 0.75, W, 4.4, 5.36, 0.02, 0.3, 'metal', 0xa39d92);
  caja(XE + 0.75, W, 5.4, 6.4, 0.02, 0.3, 'metal', 0xaaa499);

  // ---------- raised lettering ----------
  const arco = (cx, cy, rx, ry, g0, g1, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const t = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      r.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return r;
  };
  const LET = {
    C: [0.8, [arco(0.48, 0.5, 0.48, 0.5, 50, 310, 9)]],
    E: [0.55, [[[0.55, 1], [0, 1], [0, 0], [0.55, 0]], [[0, 0.52], [0.5, 0.52]]]],
    N: [0.8, [[[0, 0], [0, 1], [0.8, 0], [0.8, 1]]]],
    T: [0.65, [[[0, 1], [0.65, 1]], [[0.325, 1], [0.325, 0]]]],
    R: [0.62, [[[0, 0], [0, 1], [0.3, 1]].concat(arco(0.3, 0.74, 0.28, 0.26, 60, -90, 5), [[0, 0.48]]), [[0.28, 0.48], [0.62, 0]]]],
    O: [1.0, [arco(0.5, 0.5, 0.5, 0.5, 0, 360, 14)]],
    M: [0.95, [[[0, 0], [0.1, 1], [0.475, 0.15], [0.85, 1], [0.95, 0]]]],
    U: [0.72, [[[0, 1]].concat(arco(0.36, 0.35, 0.36, 0.35, 180, 360, 7), [[0.72, 1]])]],
    D: [0.8, [[[0.3, 0], [0, 0], [0, 1], [0.3, 1]].concat(arco(0.3, 0.5, 0.5, 0.5, 75, -90, 8))]],
    I: [0.12, [[[0.06, 0], [0.06, 1]]]],
    A: [0.85, [[[0, 0], [0.425, 1], [0.85, 0]], [[0.17, 0.33], [0.68, 0.33]]]],
    L: [0.5, [[[0, 1], [0, 0], [0.5, 0]]]],
    V: [0.8, [[[0, 1], [0.4, 0], [0.8, 1]]]]
  };
  const texto = 'CENTRO MUNDIAL DE AVIVAMIENTO';
  let total = 0;
  for (let i = 0; i < texto.length; i++) total += texto[i] === ' ' ? 0.4 : LET[texto[i]][0] + 0.24;
  const sx = 12.8 / total, alto = 0.66, yb = 7.8;
  let cur = 4.35, palabra = 0;
  for (let i = 0; i < texto.length; i++) {
    const ch = texto[i];
    if (ch === ' ') { cur += 0.4 * sx; palabra++; continue; }
    const grueso = palabra === 3 ? 0.125 : 0.09;
    LET[ch][1].forEach(t => {
      for (let k = 0; k + 1 < t.length; k++) {
        barra(cur + t[k][0] * sx, yb + t[k][1] * alto, cur + t[k + 1][0] * sx, yb + t[k + 1][1] * alto,
          grueso, -0.14, 0.06, 'liso', BLANCO);
      }
    });
    cur += (LET[ch][0] + 0.24) * sx;
  }

  // ---------- round flame logo ----------
  const lx = 2.55, ly = 7.85, lr = 1.12;
  for (let i = 0; i < 12; i++) {
    const a = -Math.PI / 2 + Math.PI * i / 12, b = -Math.PI / 2 + Math.PI * (i + 1) / 12;
    cuad([lx - lr * Math.cos(a), ly + lr * Math.sin(a), -0.08], [lx + lr * Math.cos(a), ly + lr * Math.sin(a), -0.08],
      [lx + lr * Math.cos(b), ly + lr * Math.sin(b), -0.08], [lx - lr * Math.cos(b), ly + lr * Math.sin(b), -0.08], 'liso', 0x55585b);
  }
  anillo(lx, ly, lr, 0.15, -0.16, 0.06, 28, BLANCO);
  // flame outline: [height, left edge, right edge]
  const llama = [[-0.88, -0.12, 0.12], [-0.7, -0.4, 0.36], [-0.4, -0.52, 0.5], [-0.1, -0.46, 0.46], [0.2, -0.28, 0.3], [0.5, -0.1, 0.14], [0.9, 0.08, 0.12]];
  const hueco = [[-0.75, -0.1, 0.02], [-0.5, -0.22, 0.12], [-0.25, -0.2, 0.1], [0.0, -0.06, 0.12], [0.3, 0.06, 0.12]];
  const dibuja = (f, z, col) => {
    for (let i = 0; i + 1 < f.length; i++) {
      const p = f[i], q = f[i + 1];
      cuad([lx + p[1], ly + p[0], z], [lx + p[2], ly + p[0], z], [lx + q[2], ly + q[0], z], [lx + q[1], ly + q[0], z], 'liso', col);
    }
  };
  dibuja(llama, -0.115, BLANCO);
  dibuja(hueco, -0.14, 0x55585b);

  // ---------- rooftop equipment ----------
  // satellite dish
  const ax = [-0.55, 0.8, 0.24], ul = Math.sqrt(0.8 * 0.8 + 0.55 * 0.55);
  const u = [0.8 / ul, 0.55 / ul, 0];
  const v = [ax[1] * u[2] - ax[2] * u[1], ax[2] * u[0] - ax[0] * u[2], ax[0] * u[1] - ax[1] * u[0]];
  const V0 = [5.2, 10.65, 5.5];
  const pt = (r, h, t) => [0, 1, 2].map(k => V0[k] + ax[k] * h + r * (u[k] * Math.cos(t) + v[k] * Math.sin(t)));
  const ani = [[0.05, 0], [0.75, 0.13], [1.4, 0.45]];
  for (let j = 0; j < 2; j++) for (let i = 0; i < 16; i++) {
    const a = 2 * Math.PI * i / 16, b = 2 * Math.PI * (i + 1) / 16;
    cuad(pt(ani[j][0], ani[j][1], a), pt(ani[j][0], ani[j][1], b), pt(ani[j + 1][0], ani[j + 1][1], b), pt(ani[j + 1][0], ani[j + 1][1], a), 'metal', 0x4a4b4d);
  }
  for (let i = 0; i < 3; i++) {
    const t = 2 * Math.PI * i / 3;
    cuad(pt(1.3, 0.4, t), pt(1.3, 0.4, t + 0.04), pt(0.06, 1.2, t + 0.5), pt(0.06, 1.2, t), 'metal', 0x3a3b3d);
  }
  caja(5.12, 5.28, 9.2, 10.72, 5.42, 5.58, 'metal', 0x3a3b3d);
  caja(4.8, 5.6, 9.2, 9.32, 5.1, 5.9, 'metal', 0x3a3b3d);
  // air-conditioning units
  [[1.2, 3.2], [1.2, 5.0], [1.2, 6.4]].forEach((q, i) => {
    const h = i === 1 ? 0.75 : 1.15;
    caja(q[0], q[0] + 0.45, 9.2, 9.2 + h, q[1], q[1] + 1.0, 'metal', 0xc3c3bd);
    pano('izq', q[1] + 0.15, q[1] + 0.85, 9.3, 9.1 + h, q[0] - 0.01, 'metal', 0x606263);
  });
  // plant room
  caja(1.0, 4.4, 9.2, 10.6, 8.2, 11.4, 'liso', 0x8b887f);
  caja(0.95, 4.45, 10.6, 10.68, 8.15, 11.45, 'metal', 0x55575a);
  // open steel cage at the back corner
  [[0.05, 12.4], [1.55, 12.4], [0.05, 13.85], [1.55, 13.85]].forEach(q => {
    caja(q[0], q[0] + 0.08, 9.2, 11.5, q[1], q[1] + 0.08, 'metal', NEGRO);
  });
  [10.3, 11.42].forEach(y => {
    caja(0.05, 1.63, y, y + 0.08, 12.4, 12.48, 'metal', NEGRO);
    caja(0.05, 1.63, y, y + 0.08, 13.85, 13.93, 'metal', NEGRO);
    caja(0.05, 0.13, y, y + 0.08, 12.4, 13.93, 'metal', NEGRO);
    caja(1.55, 1.63, y, y + 0.08, 12.4, 13.93, 'metal', NEGRO);
  });
  // floodlights on arms over the facade
  [2.2, 12.6, 24.6, 35.6].forEach(x => {
    cuad([x - 0.03, 9.35, 0.15], [x + 0.03, 9.35, 0.15], [x + 0.03, 10.1, -1.0], [x - 0.03, 10.1, -1.0], 'metal', NEGRO2);
    cuad([x, 9.32, 0.15], [x, 9.4, 0.15], [x, 10.14, -1.0], [x, 10.06, -1.0], 'metal', NEGRO2);
    caja(x - 0.16, x + 0.16, 10.04, 10.15, -1.3, -0.95, 'metal', 0x3a3c3e);
  });
}
