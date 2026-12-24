export const medidas = { ancho: 10.0, fondo: 18.1, alto: 7.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TEAL = 0x2fa89e, TEAL2 = 0x48b8ad, TEALD = 0x23857e;
  const OSC = 0x34363a, GRIS = 0x9a958b, LAD = 0x86584a;
  const W = 0.15; // mural wall plane, recessed behind the painted frame

  // ---------- Massing ----------
  caja(0, 10, 0, 6.3, 0.3, 15.4, 'concreto', GRIS);
  caja(0, 8.7, 0, 6.3, 15.4, 17.9, 'concreto', GRIS);
  caja(0, 10, 0, 6.3, W, 0.3, 'liso', TEAL);

  // Painted frame: pilasters, top beam, plinth
  caja(0, 0.28, 0, 6.05, 0, W, 'liso', TEAL2);
  caja(9.68, 10, 0, 6.05, 0, W, 'liso', TEAL2);
  caja(0, 10, 6.05, 6.36, -0.04, 0.3, 'liso', TEAL2);
  caja(0.28, 9.68, 0, 0.12, 0.06, W, 'liso', TEALD);

  // Dark set-back fascia above the mural
  caja(0.3, 10, 6.3, 7.4, 0.5, 0.75, 'liso', OSC);
  caja(0.3, 10, 7.4, 7.45, 0.46, 0.8, 'metal', 0x4a4c50);

  // Side and rear parapets
  caja(0, 0.2, 6.3, 7.1, 0.75, 17.9, 'ladrillo', LAD);
  caja(9.8, 10, 6.3, 7.1, 0.75, 15.4, 'ladrillo', LAD);
  caja(8.7, 9.8, 6.3, 6.8, 15.2, 15.4, 'ladrillo', LAD);
  caja(8.5, 8.7, 6.3, 6.8, 15.4, 17.9, 'ladrillo', LAD);
  caja(0.2, 8.5, 6.3, 6.8, 17.7, 17.9, 'ladrillo', LAD);

  // Low sheet-metal roof behind the fascia
  inclinado(0.2, 9.8, 6.35, 0.75, 7.0, 8, 'metal', 0x8d9294);
  inclinado(0.2, 9.8, 7.0, 8, 6.35, 15.2, 'metal', 0x858a8c);
  caja(0.2, 9.8, 6.96, 7.04, 7.85, 8.15, 'metal', 0x6f7476);
  techo(0.2, 8.5, 15.4, 17.7, 6.32, 'concreto', 0x77756f);

  // ---------- Back (inferred) ----------
  rejilla(0.8, 7.9, 3.7, 5.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 17.9, {vidrio: 0x3d4a50, marco: 0x55585a, nx: 3, ny: 2});
  }, {margenX: 0.4, margenY: 0.1});
  ventana('fondo', 4.8, 7.4, 1.0, 2.3, 17.9, {vidrio: 0x3d4a50, marco: 0x55585a, nx: 4, ny: 1});
  caja(1.4, 2.5, 0, 2.2, 17.9, 17.95, 'metal', 0x55585a);

  // ---------- Small louvred opening at the top of the facade ----------
  ventana('frente', 3.99, 4.66, 5.6, 6.0, W, {vidrio: 0x27343c, marco: 0x59686c, grosor: 0.04, saliente: 0.05, nx: 6, ny: 3});

  // ---------- Mural ----------
  // Converts mural coordinates (pixels of photo 1) to facade metres
  const P = (px, py, L) => {
    const t = (770 - py) / 245;
    const xl = 28 + 14 * t, xr = 422 - 24 * t;
    return [(px - xl) / (xr - xl) * 10, t * 6.3, W - 0.008 * L];
  };
  const q = (a, b, c, d, L, col, mat) =>
    cuad(P(a[0], a[1], L), P(b[0], b[1], L), P(c[0], c[1], L), P(d[0], d[1], L), mat || 'liso', col);
  const elip = (cx, cy, rx, ry, L, col, rot = 0, n = 12) => {
    const pt = k => {
      const a = k / n * Math.PI * 2, u = Math.cos(a) * rx, v = Math.sin(a) * ry;
      return [cx + u * Math.cos(rot) - v * Math.sin(rot), cy + u * Math.sin(rot) + v * Math.cos(rot)];
    };
    for (let k = 0; k < n; k += 2) q([cx, cy], pt(k), pt(k + 1), pt(k + 2), L, col);
  };
  const linea = (x0, y0, x1, y1, w0, w1, L, col) => {
    const d = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / d, ny = (x1 - x0) / d;
    q([x0 + nx * w0 / 2, y0 + ny * w0 / 2], [x1 + nx * w1 / 2, y1 + ny * w1 / 2],
      [x1 - nx * w1 / 2, y1 - ny * w1 / 2], [x0 - nx * w0 / 2, y0 - ny * w0 / 2], L, col);
  };
  const perfil = [0.12, 0.72, 1, 0.75, 0.08];
  const hoja = (x0, y0, x1, y1, w, L, col) => {
    for (let k = 0; k < 4; k++) {
      const a = k / 4, b = (k + 1) / 4;
      linea(x0 + (x1 - x0) * a, y0 + (y1 - y0) * a, x0 + (x1 - x0) * b, y0 + (y1 - y0) * b,
        w * perfil[k], w * perfil[k + 1], L, col);
    }
  };

  // Horizontal joint in the wall
  pano('frente', 0.28, 9.68, 2.78, 2.82, W - 0.004, 'liso', TEALD);

  // Palm leaves
  const palma = (cx, cy, pts) => pts.forEach((p, i) => {
    hoja(cx, cy, p[0], p[1], 9, 1, i % 2 ? 0x2c7a3c : 0x3f9a45);
    linea(cx, cy, p[0], p[1], 1.2, 0.5, 2, 0x1d5530);
  });
  palma(108, 612, [[78, 588], [64, 600], [62, 614], [70, 630], [84, 640]]);
  palma(240, 632, [[262, 590], [280, 590], [291, 604], [292, 620], [282, 636]]);
  palma(100, 672, [[72, 676], [62, 688], [82, 692]]);

  // Monstera leaves
  const monstera = (cx, cy, rx, ry, rot, L) => {
    elip(cx, cy, rx + 1.5, ry + 1.5, L, 0x1f5a2c, rot);
    elip(cx, cy, rx, ry, L + 1, 0x5fa63c, rot);
    const c = Math.cos(rot), s = Math.sin(rot);
    linea(cx - rx * c, cy - rx * s, cx + rx * c, cy + rx * s, 2, 1, L + 2, 0xa9cf58);
    for (let k = -2; k <= 2; k++) for (const m of [-1, 1]) {
      const u = k * rx * 0.33, v = m * ry * 0.72 * (1 - Math.abs(k) * 0.13);
      linea(cx + u * c, cy + u * s, cx + (u + 4) * c - v * s, cy + (u + 4) * s + v * c, 1, 2.4, L + 2, 0x24682f);
    }
  };
  monstera(134, 572, 25, 15, 0.1, 1);
  monstera(217, 583, 25, 15, 1.4, 1);
  monstera(230, 717, 34, 26, 1.1, 2);

  // Orange leaves
  const naranja = (x0, y0, x1, y1, w) => {
    hoja(x0, y0, x1, y1, w + 3, 3, 0x6d3516);
    hoja(x0, y0, x1, y1, w, 4, 0xf0922c);
    linea(x0, y0, x1, y1, 1.6, 0.7, 5, 0x9c4a18);
    for (let k = 1; k < 4; k++) {
      const mx = x0 + (x1 - x0) * k / 4.6, my = y0 + (y1 - y0) * k / 4.6;
      const d = Math.hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / d, dy = (y1 - y0) / d;
      for (const s of [-1, 1])
        linea(mx, my, mx + dx * 6 - dy * s * w * 0.33, my + dy * 6 + dx * s * w * 0.33, 1, 0.5, 5, 0xb9581a);
    }
  };
  naranja(110, 598, 72, 560, 19);
  naranja(236, 602, 268, 560, 18);
  naranja(97, 695, 55, 741, 25);
  naranja(245, 684, 291, 740, 27);

  // Hibiscus flowers
  const flor = (cx, cy, r) => {
    for (let k = 0; k < 5; k++) {
      const a = -Math.PI / 2 + k * Math.PI * 2 / 5;
      const x = cx + Math.cos(a) * r * 0.55, y = cy + Math.sin(a) * r * 0.55;
      elip(x, y, r * 0.52, r * 0.42, 2, 0xa5304a, a, 8);
      elip(x, y, r * 0.46, r * 0.36, 3, 0xee7f86, a, 8);
      linea(cx, cy, cx + Math.cos(a) * r * 0.75, cy + Math.sin(a) * r * 0.75, 3, 0.8, 4, 0xc9405a);
    }
    elip(cx, cy, r * 0.2, r * 0.2, 5, 0x8c1f38, 0, 8);
    linea(cx, cy, cx + r * 0.2, cy - r * 0.65, 2, 2, 6, 0xf6c945);
  };
  flor(179, 574, 24);
  flor(94, 645, 21);
  flor(249, 650, 23);

  // Wind turbines
  const turbina = (hx, hy, palas, bx, by) => {
    linea(hx, hy, bx, by, 6, 10, 5, 0x1d4f9c);
    linea(hx, hy, bx, by, 3, 6.5, 6, 0x5aa5e6);
    palas.forEach(p => {
      hoja(hx, hy, p[0], p[1], 10, 6, 0x1b4796);
      hoja(hx, hy, p[0], p[1], 6, 7, 0x3f8fe0);
    });
    elip(hx, hy, 4.5, 4.5, 8, 0x1b4796, 0, 8);
    elip(hx, hy, 2.5, 2.5, 9, 0xa8d5f5, 0, 8);
  };
  turbina(118, 590, [[85, 548], [162, 585], [94, 629]], 117, 668);
  turbina(237, 617, [[259, 582], [253, 659], [207, 622]], 228, 678);
  elip(319, 697, 15, 4, 4, 0x8fd0dc);
  turbina(322, 655, [[336, 629], [343, 681], [299, 651]], 319, 698);

  // Solar panel: white grid with shiny blue cells
  q([82, 692], [200, 694], [193, 755], [62, 755], 3, 0x1f4f7c);
  q([85, 695], [197, 697], [190, 752], [66, 752], 4, 0xe6f1f4);
  const pan = (u, v) => {
    const xa = 85 + 112 * u, xb = 66 + 124 * u;
    return [xa + (xb - xa) * v, 695 + 2 * u + (57 - 2 * u) * v];
  };
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) {
    const u0 = (i + 0.08) / 6, u1 = (i + 0.92) / 6, v0 = (j + 0.09) / 4, v1 = (j + 0.91) / 4;
    q(pan(u0, v0), pan(u1, v0), pan(u1, v1), pan(u0, v1), 5, (i + j) % 3 ? 0x2f6fa8 : 0x5a9ccc, 'vidrio');
  }

  // Iguana tail
  const cola = [[250, 704], [280, 714], [310, 718], [340, 713], [368, 698]];
  for (let k = 0; k < 4; k++) {
    const a = cola[k], b = cola[k + 1], w0 = 19 - k * 3, w1 = 16 - k * 3;
    linea(a[0], a[1], b[0], b[1], w0 + 5, w1 + 5, 1, 0xe8f0e0);
    linea(a[0], a[1], b[0], b[1], w0, w1, 2, 0x2c4a1c);
    linea(a[0], a[1] - 1, b[0], b[1] - 1, w0 * 0.65, w1 * 0.65, 3, 0x86b432);
    for (let s = 0; s < 3; s++) {
      const x = a[0] + (b[0] - a[0]) * (s + 0.5) / 3, y = a[1] + (b[1] - a[1]) * (s + 0.5) / 3;
      linea(x - 1, y - w1 * 0.4, x + 1, y + w1 * 0.4, 2.2, 2.2, 4, 0x33521f);
    }
  }

  // Iguana: pale halo, dark outline, body
  const V0 = 0x23350f, V1 = 0x6f9a26, V2 = 0x9fc43a, V3 = 0xc6dc62;
  elip(162, 662, 43, 41, 6, 0xdce8d0);
  elip(178, 622, 36, 29, 6, 0xdce8d0);
  elip(162, 662, 40, 38, 7, V0);
  elip(178, 622, 33, 26, 7, V0);
  // Crest
  for (let k = 0; k < 9; k++) {
    const a = Math.PI * (0.92 + k * 0.078);
    linea(174 + Math.cos(a) * 29, 624 + Math.sin(a) * 22, 173 + Math.cos(a) * 43, 623 + Math.sin(a) * 34, 6, 1, 8, 0x2f4a1a);
  }
  elip(161, 662, 36, 34, 8, V1);
  elip(177, 622, 30, 22, 8, V2);
  elip(195, 626, 13, 12, 9, V2, 0, 10);
  // Scales on head and body
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) {
    const x = 154 + i * 8 + (j % 2) * 3, y = 608 + j * 9;
    if (Math.pow((x - 177) / 27, 2) + Math.pow((y - 622) / 19, 2) < 1)
      elip(x, y, 3, 2.8, 10, (i + j) % 2 ? V3 : 0x7fa82c, 0, 6);
  }
  for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) {
    const x = 133 + i * 9 + (j % 2) * 4, y = 646 + j * 10;
    if (Math.pow((x - 161) / 32, 2) + Math.pow((y - 662) / 30, 2) < 1)
      elip(x, y, 3.4, 2.8, 9, (i + j) % 2 ? 0x8fb535 : 0x4a6d1c, 0, 6);
  }
  // Mouth, eye, nostril
  linea(172, 635, 206, 629, 2, 1.4, 11, V0);
  elip(173, 610, 9, 8, 11, V0, 0, 10);
  elip(173, 610, 6.5, 6, 12, 0xe0702a, 0, 10);
  elip(173, 610, 2.5, 3.5, 13, 0x1a120c, 0, 6);
  elip(202, 619, 1.6, 1.3, 11, V0, 0, 6);
  // Mechanical gear on the neck
  elip(158, 654, 13, 13, 10, V0);
  elip(158, 654, 10, 10, 11, 0xa7b04a);
  elip(158, 654, 5.5, 5.5, 12, 0x3c4a1c, 0, 8);
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI / 4;
    linea(158 - Math.cos(a) * 9, 654 - Math.sin(a) * 9, 158 + Math.cos(a) * 9, 654 + Math.sin(a) * 9, 1.2, 1.2, 13, V0);
  }
  // Limbs
  const pata = pts => {
    for (let k = 0; k + 1 < pts.length; k++) {
      const a = pts[k], b = pts[k + 1];
      linea(a[0], a[1], b[0], b[1], a[2] + 4, b[2] + 4, 9, V0);
      linea(a[0], a[1], b[0], b[1], a[2], b[2], 10, V1);
      linea(a[0] - 2, a[1], b[0] - 2, b[1], a[2] * 0.35, b[2] * 0.35, 11, V3);
    }
    const e = pts[pts.length - 1];
    elip(e[0], e[1], e[2] * 0.75, e[2] * 0.6, 10, V1, 0, 8);
  };
  const garras = (x, y, ds) => ds.forEach(d => {
    linea(x, y, x + d[0], y + d[1], 6, 2.5, 9, V0);
    linea(x, y, x + d[0] * 0.9, y + d[1] * 0.9, 3.5, 1.2, 11, V2);
  });
  pata([[134, 664, 22], [115, 684, 17], [108, 714, 12]]);
  garras(108, 716, [[-22, 20], [-12, 25], [0, 26], [11, 20]]);
  pata([[166, 686, 20], [184, 684, 15], [190, 692, 11]]);
  garras(184, 690, [[-27, 14], [-16, 20], [-4, 20], [11, 14]]);
  pata([[192, 660, 16], [207, 668, 12], [212, 680, 9]]);

  // Butterflies
  const mariposa = (cx, cy, r, rot, alaBaja) => {
    const ala = (a, len, w, col) => {
      const A = a + rot, x = cx + Math.cos(A) * len * 0.55, y = cy + Math.sin(A) * len * 0.55;
      elip(x, y, len * 0.58, w, 7, 0x14204a, A, 8);
      elip(x, y, len * 0.45, w * 0.72, 8, col, A, 8);
      linea(cx, cy, cx + Math.cos(A) * len, cy + Math.sin(A) * len, 1, 1, 9, 0x14204a);
      elip(cx + Math.cos(A) * len * 1.02, cy + Math.sin(A) * len * 1.02, r * 0.06, r * 0.06, 9, 0xf2f2ea, 0, 6);
    };
    ala(-2.5, r, r * 0.4, 0x3f7fe0);
    ala(-0.65, r, r * 0.4, 0x3f7fe0);
    ala(2.4, r * 0.8, r * 0.34, alaBaja);
    ala(0.75, r * 0.8, r * 0.34, alaBaja);
    const s = Math.sin(rot), c = Math.cos(rot);
    linea(cx + s * r * 0.45, cy - c * r * 0.45, cx - s * r * 0.5, cy + c * r * 0.5, r * 0.14, r * 0.08, 10, 0x10142a);
  };
  mariposa(234, 558, 19, 0.3, 0x5a9cf0);
  mariposa(88, 656, 22, 0.4, 0xe9a23a);
  mariposa(290, 655, 14, -0.2, 0x5a9cf0);
  mariposa(361, 717, 27, 0.35, 0xee8a30);

  // ---------- Lettering ----------
  const texto = (x0, x1, yt, yb, s, tinta) => {
    const a = P(x0, yb, 1), b = P(x1, yt, 1);
    aviso('frente', a[0], b[0], a[1], b[1], W - 0.01, s, {fondo: TEAL, tinta});
  };
  texto(296, 323, 553, 560, 'Estamos', 0x173036);
  texto(296, 364, 560, 567, 'comprometidos con la', 0x173036);
  texto(296, 370, 567, 574, 'generación de energías', 0x173036);
  texto(296, 368, 574, 581, 'limpias y la transición', 0x173036);
  texto(296, 330, 581, 588, 'energética', 0x173036);
  // Ecopetrol logo
  texto(300, 313, 602, 610, 'ECO', 0xe8d21f);
  texto(313, 339, 602, 610, 'PETROL', 0x16382c);
  hoja(311, 602, 325, 597, 5, 2, 0xd9d82a);
  // Artist's signature and small credits
  texto(283, 305, 627, 639, 'Erre', 0xf2f6f4);
  for (let k = 0; k < 3; k++) linea(366, 673 + k * 4, 397 - k * 3, 673 + k * 4, 1.6, 1.6, 1, 0xc99a4a);
}
