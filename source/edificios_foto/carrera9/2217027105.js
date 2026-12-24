export const medidas = { ancho: 24.1, fondo: 20.4, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x96593f, BR3 = 0xb57a5c;
  const VERDE = 0x43613c, VERDE2 = 0x2c3f2b, NEGRO = 0x1d1c1c, GRIS = 0xb9b6ae;
  const VID = 0x46525c, MARCO = 0x2a2422;
  const S = 0.2531;
  const w = x => S * x + 0.12;            // outer face of the oblique street wall

  // ---------- stepped row of three-storey brick houses ----------
  const N = 4, A = 5.96;
  const vent = (cara, a0, a1, y0, y1, p, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, nx: nx, ny: ny});

  for (let i = 0; i < N; i++) {
    const x0 = 0.02 + i * A, x1 = x0 + A;
    const f = S * x1 + 1.4, b = f + 11.3, r = f + 5.7;
    const d = i > 1 ? 0.25 : 0;
    const e = 8.4 + d, top = 9.9 + d;

    // main body and single-storey rear extension
    caja(x0, x1, 0, e, f, b, 'ladrillo', BR);
    caja(x0, x1, 0, 3.0, b, 19.95, 'ladrillo', BR2);
    techo(x0, x1, b, 19.95, 3.02, 'concreto', 0x8b8780);

    // gable ends
    for (const x of [x0, x1]) {
      cuad([x, e, f], [x, e, b], [x, top, r], [x, (e + top) / 2, (f + r) / 2], 'ladrillo', BR2);
    }
    // green pitched roof, eaves and ridge
    cuad([x0, e + 0.03, f - 0.3], [x1, e + 0.03, f - 0.3], [x1, top + 0.03, r], [x0, top + 0.03, r], 'liso', VERDE);
    cuad([x0, e + 0.03, b + 0.3], [x1, e + 0.03, b + 0.3], [x1, top + 0.03, r], [x0, top + 0.03, r], 'liso', VERDE);
    caja(x0, x1 - 0.35, e - 0.2, e + 0.03, f - 0.3, f, 'metal', VERDE2);
    caja(x0, x1, e - 0.2, e + 0.03, b, b + 0.3, 'metal', VERDE2);
    caja(x0, x1, top - 0.04, top + 0.08, r - 0.12, r + 0.12, 'metal', VERDE2);

    // projecting brick party fin, higher than the eaves
    caja(x1 - 0.35, x1, 0, e + 0.75, f - 0.5, f + 2.2, 'ladrillo', BR2);
    caja(x1 - 0.35, x1, e + 0.75, e + 0.82, f - 0.5, f + 2.2, 'concreto', 0x7b6a5e);

    // chimney stack
    caja(x1 - 1.35, x1 - 0.4, e, 10.5, r - 1.9, r - 1.0, 'ladrillo', BR2);
    caja(x1 - 1.4, x1 - 0.35, 10.5, 10.6, r - 1.95, r - 0.95, 'concreto', 0x77706a);

    // satellite dish on the fin
    if (i < 2) {
      caja(x1 - 0.21, x1 - 0.15, e + 0.8, e + 1.3, f + 0.4, f + 0.46, 'metal', 0x55585a);
      cuad([x1 - 0.55, e + 1.05, f + 0.32], [x1 - 0.05, e + 0.95, f + 0.32],
           [x1 + 0.1 - 0.12, e + 1.45, f + 0.46], [x1 - 0.5, e + 1.55, f + 0.46], 'metal', 0x3d4042);
    }

    // front windows: two columns, storeys 2 and 3
    const cols = [[x0 + 0.65, x0 + 2.15], [x0 + 3.05, x0 + 5.0]];
    for (let c = 0; c < 2; c++) {
      const a0 = cols[c][0], a1 = cols[c][1];
      const y3 = 5.95 + d, y2 = 3.4;
      vent('frente', a0, a1, y3, y3 + 1.85, f, 2, 1);
      caja(a0 + 0.07, a1 - 0.07, y3 + 0.42, y3 + 0.47, f - 0.07, f, 'metal', MARCO);
      caja(a0 - 0.1, a1 + 0.1, y3 - 0.16, y3, f - 0.12, f, 'ladrillo', BR2);
      vent('frente', a0, a1, y2, y2 + 1.6, f, 2, 1);
      caja(a0 - 0.1, a1 + 0.1, y2 - 0.14, y2, f - 0.12, f, 'ladrillo', BR2);
      caja(a0 - 0.1, a1 + 0.1, y3 + 1.85, y3 + 1.98, f - 0.04, f, 'ladrillo', BR3);
      caja(a0 - 0.1, a1 + 0.1, y2 + 1.6, y2 + 1.75, f - 0.04, f, 'ladrillo', BR3);
      // pale blinds in the upper part of some windows
      if ((i + c) % 2 === 0) {
        pano('frente', a0 + 0.08, a1 - 0.08, y3 + 1.42, y3 + 1.77, f - 0.055, 'liso', 0xc9cac5);
      }
      if (c === 1) {
        // security bars on the second storey
        for (let k = 1; k < 9; k++) {
          const q = a0 + (a1 - a0) * k / 9;
          caja(q - 0.012, q + 0.012, y2 + 0.05, y2 + 1.55, f - 0.09, f, 'metal', 0x4a4846);
        }
      }
    }
    // ground floor behind the street wall
    vent('frente', x0 + 3.05, x0 + 5.0, 0.8, 2.4, f, 3, 1);
    caja(x0 + 0.9, x0 + 1.85, 0, 2.2, f - 0.05, f, 'metal', 0x4b3427);

    // "for rent" banner on the leftmost house
    if (i === 0) {
      const a0 = cols[1][0], a1 = cols[1][1];
      caja(a0 + 0.12, a1 - 0.12, 6.65, 7.72, f - 0.1, f, 'liso', 0xd9d9d9);
      aviso('frente', a0 + 0.12, a1 - 0.12, 7.25, 7.72, f - 0.12, 'SE ARRIENDA', {fondo: 0xa8323a, tinta: 0xffffff});
      aviso('frente', a0 + 0.12, a1 - 0.12, 6.95, 7.25, f - 0.12, '305 710 6601', {fondo: 0xdedede, tinta: 0x20242c});
      aviso('frente', a0 + 0.12, a1 - 0.12, 6.65, 6.95, f - 0.12, '312 564 6095', {fondo: 0xdedede, tinta: 0x20242c});
    }

    // rear windows
    for (const c of cols) {
      vent('fondo', c[0], c[1], 5.95 + d, 7.6 + d, b, 2, 1);
      vent('fondo', c[0], c[1], 3.5, 4.95, b, 2, 1);
    }
    vent('fondo', x0 + 3.4, x0 + 4.9, 1.0, 2.3, 19.95, 2, 1);
    caja(x0 + 0.9, x0 + 1.8, 0, 2.15, 19.95, 20.0, 'metal', 0x4b3427);

    // pale metal patio covers between street wall and house
    cuad([x0, 2.95, w(x0) + 0.25], [x1 - 0.36, 2.95, w(x1 - 0.36) + 0.25],
         [x1 - 0.36, 3.2, f], [x0, 3.2, f], 'metal', 0xb4b8b8);
  }

  // side windows on the two end walls
  for (const y of [3.6, 6.2]) {
    vent('izq', 6.4, 7.5, y, y + 1.3, 0.02, 2, 1);
    vent('izq', 10.4, 11.5, y, y + 1.3, 0.02, 2, 1);
    vent('der', 11.2, 12.3, y, y + 1.3, 0.02 + N * A, 2, 1);
    vent('der', 15.2, 16.3, y, y + 1.3, 0.02 + N * A, 2, 1);
  }

  // ---------- oblique brick street wall ----------
  const XF = 23.86, T = 0.28, H = 3.1;
  const tramo = (a, b2, ha, hb) => {
    cuad([a, 0, w(a)], [b2, 0, w(b2)], [b2, hb, w(b2)], [a, ha, w(a)], 'ladrillo', BR);
    cuad([a, 0, w(a) + T], [b2, 0, w(b2) + T], [b2, hb, w(b2) + T], [a, ha, w(a) + T], 'ladrillo', BR2);
    cuad([a, ha, w(a)], [b2, hb, w(b2)], [b2, hb, w(b2) + T], [a, ha, w(a) + T], 'concreto', GRIS);
    // light coping strip
    cuad([a, ha - 0.09, w(a) - 0.02], [b2, hb - 0.09, w(b2) - 0.02],
         [b2, hb, w(b2) - 0.02], [a, ha, w(a) - 0.02], 'concreto', GRIS);
  };
  tramo(0.02, 22.9, H, H);
  tramo(22.9, XF, H, 3.35);
  for (const x of [0.02, XF]) {
    const h = x < 1 ? H : 3.35;
    cuad([x, 0, w(x)], [x, 0, w(x) + T], [x, h, w(x) + T], [x, h, w(x)], 'ladrillo', BR2);
  }
  // returns joining the street wall to the houses, and patio floor
  caja(0.02, 0.27, 0, H, 0.35, 3.0, 'ladrillo', BR2);
  caja(XF - 0.25, XF, 0, H, w(XF) + 0.1, 7.5, 'ladrillo', BR2);
  cuad([0.02, 0.04, w(0.02) + 0.1], [XF, 0.04, w(XF) + 0.1], [XF, 0.04, 7.6], [0.02, 0.04, 3.0], 'concreto', 0x8c8881);

  // iron fence on top of the wall
  const zf = x => w(x) + 0.14;
  const base = x => x > 22.9 ? H + (x - 22.9) * 0.26 : H;
  const NB = 110;
  for (let k = 0; k <= NB; k++) {
    const x = 0.08 + (XF - 0.16) * k / NB;
    const post = k % 11 === 0, g = post ? 0.035 : 0.014;
    const y0 = base(x) - 0.03, y1 = base(x) + (post ? 1.15 : 0.85);
    cuad([x - g, y0, zf(x - g)], [x + g, y0, zf(x + g)], [x + g, y1, zf(x + g)], [x - g, y1, zf(x - g)], 'metal', NEGRO);
    // tips leaning toward the street
    cuad([x - g, y1, zf(x)], [x + g, y1, zf(x)], [x + g, y1 + 0.16, zf(x) - 0.13], [x - g, y1 + 0.16, zf(x) - 0.13], 'metal', NEGRO);
  }
  const riel = (a, b2, dy) => cuad([a, base(a) + dy, zf(a)], [b2, base(b2) + dy, zf(b2)],
    [b2, base(b2) + dy + 0.045, zf(b2)], [a, base(a) + dy + 0.045, zf(a)], 'metal', NEGRO);
  for (const dy of [0.12, 0.7]) { riel(0.05, 22.9, dy); riel(22.9, XF - 0.03, dy); }

  // ---------- graffiti painted on the street wall ----------
  const pt = (x, y, l) => [x, y, w(x) - 0.01 - 0.011 * l];
  const pol = (p, col, l) => cuad(pt(p[0], p[1], l), pt(p[2], p[3], l), pt(p[4], p[5], l), pt(p[6], p[7], l), 'liso', col);
  const trazo = (xa, ya, xb, yb, g, col, l) => {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy);
    const ux = dx / L * g / 2, uy = dy / L * g / 2;
    pol([xa - ux + uy, ya - uy - ux, xb + ux + uy, yb + uy - ux,
         xb + ux - uy, yb + uy + ux, xa - ux - uy, ya - uy + ux], col, l);
  };
  const mancha = (cx, cy, rx, ry, col, l) => {
    const n = 6;
    for (let k = 0; k < n; k++) {
      const t0 = -1.4 + 2.8 * k / n, t1 = -1.4 + 2.8 * (k + 1) / n;
      const c0 = rx * Math.cos(t0), c1 = rx * Math.cos(t1);
      const y0 = cy + ry * Math.sin(t0), y1 = cy + ry * Math.sin(t1);
      pol([cx - c0, y0, cx + c0, y0, cx + c1, y1, cx - c1, y1], col, l);
    }
  };
  const burbuja = (cx, cy, rx, ry, col) => {
    mancha(cx, cy, rx + 0.06, ry + 0.06, 0x25232a, 0);
    mancha(cx, cy, rx, ry, col, 1);
  };

  // large cream "DEMO" piece with teal halo
  for (const m of [[17.6, 1.9, 0.45, 0.5], [18.3, 0.75, 0.6, 0.35], [19.7, 0.7, 0.8, 0.35],
                   [21.2, 0.75, 0.6, 0.4], [22.0, 1.8, 0.3, 0.55], [19.8, 2.35, 1.3, 0.35]]) {
    mancha(m[0], m[1], m[2], m[3], 0x86b3ac, 0);
  }
  const letras = [
    [[0, 0, 0.08, 1], [0, 1, 0.75, 0.72], [0.75, 0.72, 0.7, 0.2], [0.7, 0.2, 0, 0]],
    [[0.05, 0, 0, 1], [0, 1, 0.75, 0.95], [0.02, 0.5, 0.6, 0.52], [0.05, 0, 0.8, 0.08]],
    [[0, 0, 0.1, 1], [0.1, 1, 0.42, 0.4], [0.42, 0.4, 0.75, 1], [0.75, 1, 0.82, 0]],
    [[0.05, 0.1, 0, 0.85], [0, 0.85, 0.75, 1], [0.75, 1, 0.8, 0.15], [0.8, 0.15, 0.05, 0.1]]
  ];
  for (let j = 0; j < 4; j++) {
    const ox = 17.65 + j * 1.13, oy = 0.85 - (j % 2) * 0.08;
    for (const s of letras[j]) {
      const p = [ox + s[0] * 1.05, oy + s[1] * 1.45, ox + s[2] * 1.05, oy + s[3] * 1.45];
      trazo(p[0], p[1], p[2], p[3], 0.44, 0x1b1a1a, 2);
      trazo(p[0], p[1], p[2], p[3], 0.31, 0xd8d0ae, 3);
    }
    mancha(ox + 0.1, oy + 0.4, 0.09, 0.09, 0xd0a53c, 4);
  }

  // purple character and tag at the right end
  burbuja(23.1, 2.52, 0.42, 0.24, 0x6d5aa6);
  mancha(23.3, 2.56, 0.1, 0.1, 0xe6e2ea, 2);
  trazo(22.8, 2.7, 22.62, 2.9, 0.06, 0x3c3160, 1);
  trazo(23.25, 2.72, 23.45, 2.92, 0.06, 0x3c3160, 1);
  for (let k = 0; k < 4; k++) burbuja(22.8 + k * 0.22, 2.02, 0.11, 0.15, 0x7a68b4);

  // teal piece, red apple and grey throw-ups further left
  burbuja(15.6, 1.85, 0.6, 0.42, 0x3f7c84);
  mancha(15.4, 1.98, 0.16, 0.12, 0xb9d0cf, 2);
  trazo(15.2, 1.65, 16.0, 1.7, 0.08, 0x1c3338, 2);
  for (let k = 0; k < 7; k++) trazo(15.1 + k * 0.28, 1.0, 15.22 + k * 0.28, 1.28, 0.05, 0xb9b4ae, 1);
  burbuja(13.2, 1.75, 0.72, 0.72, 0x9e2f38);
  trazo(13.2, 2.4, 13.35, 2.65, 0.08, 0x2a2020, 1);
  burbuja(11.5, 1.6, 0.42, 0.45, 0x8d9096);
  burbuja(12.05, 1.5, 0.35, 0.38, 0x8d9096);
  burbuja(9.9, 2.1, 0.4, 0.5, 0xa9b4bd);
  burbuja(10.5, 2.0, 0.42, 0.42, 0xa9b4bd);
  for (let k = 0; k < 5; k++) {
    trazo(6.6 + k * 0.5, 1.0, 6.75 + k * 0.5, 1.9, 0.2, 0x23222a, 1);
    trazo(6.6 + k * 0.5, 1.45, 6.95 + k * 0.5, 1.5, 0.14, 0x8f9298, 2);
  }
  pol([3.7, 0.9, 5.4, 0.9, 5.4, 2.4, 3.7, 2.4], 0xb39a90, 0);
  for (let k = 0; k < 4; k++) trazo(3.95, 1.2 + k * 0.3, 5.1, 1.25 + k * 0.3, 0.06, 0x8a4a48, 1);

  // caged vents at the foot of the wall
  for (const x of [22.55, 16.7, 9.6, 3.0]) {
    pol([x, 0.1, x + 0.75, 0.1, x + 0.75, 0.75, x, 0.75], 0x57504a, 5);
    pol([x + 0.12, 0.2, x + 0.63, 0.2, x + 0.63, 0.65, x + 0.12, 0.65], 0x17191a, 6);
    for (let k = 0; k < 5; k++) {
      const q = x + 0.06 + k * 0.157;
      trazo(q, 0.1, q, 0.75, 0.025, 0x6d6257, 7);
    }
  }
}
