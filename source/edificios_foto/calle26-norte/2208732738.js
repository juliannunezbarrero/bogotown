export const medidas = { ancho: 79.8, fondo: 32.5, alto: 13.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // ---------- palette ----------
  const MURO = 0x2b2f32, BANDA = 0x9c9d9a, OSC = 0x222528, MARCO = 0x3b4043;
  const VID = 0x2c3a42, VID2 = 0x35464f, CLARO = 0xa3b7bf, HORM = 0x8b8780;
  const LAMA = 0x8f887d, LAMA2 = 0x7d776e, FONDOL = 0x38383a, CUB = 0x77777a;

  // ---------- oblique wing: s along its facade, d inward ----------
  const ux = 0.8687, uz = 0.4953, AX = 8.3;
  const P = (s, d) => [AX + s * ux - d * uz, s * uz + d * ux];
  const cruceX = (d, z) => AX + (z * ux - d) / uz;
  const v = (p, y) => [p[0], y, p[1]];

  // oblique prism which joins the straight body
  function ala(y0, y1, s0, df, db, zf, zb, mat, col, colTop) {
    const a = P(s0, df), c = [cruceX(df, zf), zf], r = [c[0] + 0.3, zb];
    const q = P(31.8, db), e = P(s0, db);
    const muro = (m, n) => cuad(v(m, y0), v(n, y0), v(n, y1), v(m, y1), mat, col);
    muro(a, c); muro(e, a); muro(q, e); muro(r, q);
    const m = [(c[0] + q[0]) / 2, (c[1] + q[1]) / 2];
    for (const y of [y0, y1]) {
      const k = y === y1 ? colTop : col;
      cuad(v(a, y), v(c, y), v(q, y), v(e, y), mat, k);
      cuad(v(m, y), v(c, y), v(r, y), v(q, y), mat, k);
    }
  }

  // face helper: origin, direction, outward normal
  function cara(o, dx, dz, nx, nz) {
    const pt = (a, y, f) => [o[0] + dx * a + nx * f, y, o[1] + dz * a + nz * f];
    const q = (a0, a1, y0, y1, f, mat, col) =>
      cuad(pt(a0, y0, f), pt(a1, y0, f), pt(a1, y1, f), pt(a0, y1, f), mat, col);
    const bloque = (a0, a1, y0, y1, f0, f1, mat, col) => {
      q(a0, a1, y0, y1, f1, mat, col);
      cuad(pt(a0, y0, f0), pt(a0, y0, f1), pt(a0, y1, f1), pt(a0, y1, f0), mat, col);
      cuad(pt(a1, y0, f0), pt(a1, y0, f1), pt(a1, y1, f1), pt(a1, y1, f0), mat, col);
      cuad(pt(a0, y1, f0), pt(a1, y1, f0), pt(a1, y1, f1), pt(a0, y1, f1), mat, col);
    };
    const vent = (a0, a1, y0, y1, col) => {
      const g = 0.06;
      q(a0 + g, a1 - g, y0 + g, y1 - g, 0.02, 'vidrio', col);
      q(a0, a0 + g, y0, y1, 0.05, 'metal', MARCO);
      q(a1 - g, a1, y0, y1, 0.05, 'metal', MARCO);
      q(a0 + g, a1 - g, y0, y0 + g, 0.05, 'metal', MARCO);
      q(a0 + g, a1 - g, y1 - g, y1, 0.05, 'metal', MARCO);
    };
    return { pt, q, bloque, vent };
  }

  const F = {
    H: [5, 5, 7, 5, 5], O: [7, 5, 5, 5, 7], R: [6, 5, 6, 5, 5], N: [7, 5, 5, 5, 5],
    I: [7, 2, 2, 2, 7], T: [7, 2, 2, 2, 2], S: [7, 4, 7, 1, 7], C: [7, 4, 4, 4, 7],
    U: [5, 5, 5, 5, 7], Z: [7, 1, 2, 4, 7], V: [5, 5, 5, 5, 2], E: [7, 4, 6, 4, 7],
    D: [6, 5, 5, 5, 6]
  };
  function texto(f, str, a, y, px, fuera, col) {
    for (let i = 0; i < str.length; i++) {
      const g = F[str[i]];
      for (let r = 0; r < 5; r++) {
        let c = 0;
        while (c < 3) {
          if (!(g[r] & (4 >> c))) { c++; continue; }
          let e = c;
          while (e < 3 && (g[r] & (4 >> e))) e++;
          const x = a + (i * 4 + c) * px, yy = y + (4 - r) * px * 1.35;
          f.q(x, x + (e - c) * px, yy, yy + px * 1.35, fuera, 'liso', col);
          c = e;
        }
      }
    }
  }

  // ---------- massing: glazed base ----------
  const X0 = cruceX(0.3, 14), X1 = 79.4, ZF = 14, ZB = 29.3;
  caja(X0, X1, 0, 5.7, ZF, ZB, 'liso', MURO);
  ala(0, 5.7, 0.3, 0.3, 16.3, ZF, ZB, 'liso', MURO, MURO);
  // light concrete slab band
  caja(cruceX(0.15, 13.85), 79.5, 5.7, 6.4, 13.85, ZB, 'concreto', BANDA);
  ala(5.7, 6.4, 0.2, 0.15, 16.35, 13.85, ZB, 'concreto', BANDA, BANDA);

  // rear volumes
  caja(28.1, 33, 0, 9.3, 29.1, 32.3, 'concreto', HORM);
  {
    const a = P(8.4, 16.2), b = P(16.2, 16.2), c = P(16.2, 20), d = P(8.4, 20);
    for (const [m, n] of [[b, c], [c, d], [d, a]])
      cuad(v(m, 0), v(n, 0), v(n, 6.2), v(m, 6.2), 'concreto', HORM);
    cuad(v(a, 6.2), v(b, 6.2), v(c, 6.2), v(d, 6.2), 'concreto', CUB);
  }

  // ---------- main facade, two glass rows ----------
  const NB = 19, W = (X1 - X0) / NB;
  const bx = i => X0 + i * W;
  for (let i = 0; i < NB; i++) {
    const a = bx(i) + 0.05, b = bx(i + 1) - 0.05;
    const claroAlto = i === 0 || i === 2;
    const claroBajo = i < 6 && i !== 4;
    if (i === 11) {
      // OXXO entrance
      caja(a, b, 0, 2.62, 13.9, ZF, 'liso', 0xb3261f);
      ventana('frente', a + 0.3, b - 0.3, 0.05, 2.3, 13.9, { vidrio: VID, marco: 0xc9c9c6, nx: 2 });
    } else {
      ventana('frente', a, b, 0.12, 2.65, ZF, { vidrio: claroBajo ? CLARO : VID, marco: MARCO });
    }
    ventana('frente', a, b, 2.75, 5.62, ZF, { vidrio: claroAlto ? CLARO : (i % 3 === 1 ? VID2 : VID), marco: MARCO });
  }
  for (let i = 0; i <= NB; i += 3)
    caja(Math.max(X0, bx(i) - 0.07), Math.min(X1, bx(i) + 0.07), 0, 5.7, 13.88, ZF, 'metal', 0x8d9294);

  function letrero(i, y0, y1, col) {
    caja(bx(i) + 0.05, bx(i + 1) - 0.05, y0, y1, 13.84, ZF, 'liso', col);
  }
  // Amarilo showroom sign
  letrero(1, 2.8, 5.5, 0x55585a);
  aviso('frente', bx(1) + 0.3, bx(2) - 0.3, 3.0, 5.3, 13.82, 'AMARILO', { fondo: 0xd9d9d3, tinta: 0x8f7a35 });
  // IDECAL
  letrero(3, 2.75, 5.6, 0x1f3f94);
  aviso('frente', bx(3) + 0.1, bx(4) - 0.1, 3.5, 4.8, 13.82, 'IDECAL', { fondo: 0x1f3f94, tinta: 0xffffff });
  // alfa
  letrero(8, 2.75, 5.6, 0xd2512f);
  {
    const a = bx(8) + 0.42, b = bx(9) - 0.42;
    pano('frente', a, b, 3.2, 5.2, 13.825, 'liso', 0xf0e6df);
    pano('frente', a + 0.08, b - 0.08, 3.28, 5.12, 13.815, 'liso', 0xd2512f);
    aviso('frente', a + 0.35, b - 0.35, 3.95, 5.0, 13.805, 'α', { fondo: 0xd2512f, tinta: 0xffffff });
    aviso('frente', a + 0.2, b - 0.2, 3.4, 3.9, 13.805, 'alfa', { fondo: 0xd2512f, tinta: 0xffffff });
  }
  // OXXO
  letrero(11, 2.65, 5.6, 0xc92a22);
  pano('frente', bx(11) + 0.05, bx(12) - 0.05, 4.88, 5.02, 13.825, 'liso', 0xf0b428);
  pano('frente', bx(11) + 0.05, bx(12) - 0.05, 3.72, 3.86, 13.825, 'liso', 0xf0b428);
  aviso('frente', bx(11) + 0.15, bx(12) - 0.15, 3.9, 4.84, 13.82, 'OXXO', { fondo: 0xc92a22, tinta: 0xffffff });
  aviso('frente', bx(11) + 0.15, bx(12) - 0.15, 2.9, 3.6, 13.82, '24 HORAS', { fondo: 0xc92a22, tinta: 0xf6c23a });
  // posters behind the lower shopfront panes
  for (const i of [10, 12])
    pano('frente', bx(i) + 0.15, bx(i + 1) - 0.15, 0.2, 0.85, 13.93, 'liso', 0xa05bb5);
  pano('frente', bx(12) + 0.2, bx(13) - 0.2, 0.95, 2.45, 13.93, 'liso', 0x9fb0b8);
  pano('frente', bx(9) + 0.4, bx(10) - 0.4, 0.3, 2.4, 13.93, 'liso', 0xc3cbc6);

  // ---------- right side ----------
  rejilla(ZF, ZB, 0, 5.7, 6, 1, (a0, a1) => {
    ventana('der', a0 + 0.05, a1 - 0.05, 0.12, 2.65, X1, { vidrio: VID, marco: MARCO });
    ventana('der', a0 + 0.05, a1 - 0.05, 2.75, 5.62, X1, { vidrio: VID2, marco: MARCO });
  }, { margenX: 0, margenY: 0 });

  // ---------- oblique wing: front ----------
  const f1 = cara(P(0.3, 0.3), ux, uz, uz, -ux);
  const L1 = 27.44, N1 = 11, W1 = L1 / N1;
  for (let i = 0; i < N1; i++) {
    const a = i * W1 + 0.05, b = (i + 1) * W1 - 0.05;
    const claro = i === 6 || i === 8;
    f1.vent(a, b, 0.12, 2.65, i > 4 && i < 9 ? CLARO : VID);
    f1.vent(a, b, 2.75, 5.62, claro ? CLARO : (i % 2 ? VID2 : VID));
    if (i % 3 === 0 && i > 0) f1.bloque(a - 0.12, a + 0.02, 0, 5.7, 0, 0.11, 'metal', 0x8d9294);
  }
  // Hornitos panel with its loaf emblem, entrance below
  {
    const a = 3 * W1 + 0.05, b = 4 * W1 - 0.05, m = (a + b) / 2;
    f1.bloque(a, b, 2.65, 5.65, 0, 0.13, 'liso', 0x4b4642);
    texto(f1, 'HORNITOS', m - 0.96, 3.45, 0.062, 0.15, 0xf2eee6);
    for (let k = 0; k < 3; k++) {
      const y = 4.2 + k * 0.24, h = 0.38 - k * 0.07;
      cuad(f1.pt(m - h, y, 0.15), f1.pt(m + h * 0.6, y + 0.05, 0.15),
        f1.pt(m + h, y + 0.28, 0.15), f1.pt(m - h * 0.5, y + 0.17, 0.15), 'liso', 0xb9793f);
    }
    f1.q(m - 0.04, m + 0.04, 0.1, 2.6, 0.06, 'metal', 0xb0b0aa);
  }
  // Cruz Verde panel
  {
    const a = 7 * W1 + 0.05, b = 8 * W1 - 0.05, m = (a + b) / 2;
    f1.bloque(a, b, 2.75, 5.62, 0, 0.13, 'liso', 0x1d5a45);
    texto(f1, 'CRUZ', m - 0.6, 3.7, 0.08, 0.15, 0xffffff);
    texto(f1, 'VERDE', m - 0.76, 3.0, 0.08, 0.15, 0xffffff);
    cuad(f1.pt(m - 0.7, 4.5, 0.15), f1.pt(m - 0.1, 4.5, 0.15), f1.pt(m + 0.2, 5.2, 0.15), f1.pt(m - 0.4, 5.2, 0.15), 'liso', 0xd5d83c);
    cuad(f1.pt(m + 0.05, 4.5, 0.15), f1.pt(m + 0.6, 4.5, 0.15), f1.pt(m + 0.8, 5.2, 0.15), f1.pt(m + 0.35, 5.2, 0.15), 'liso', 0xf2f2ea);
  }
  // wing: left end
  const f2 = cara(P(0.3, 16.3), uz, -ux, -ux, -uz);
  for (let i = 0; i < 6; i++) {
    const w = 16 / 6, a = i * w + 0.05, b = (i + 1) * w - 0.05;
    f2.vent(a, b, 0.12, 2.65, VID);
    f2.vent(a, b, 2.75, 5.62, i % 2 ? VID2 : VID);
  }

  // ---------- back: service wall ----------
  pano('fondo', 33, X1, 0, 5.7, 29.33, 'concreto', HORM);
  for (let i = 0; i < 9; i++) {
    const a = 35 + i * 4.9;
    if (i === 2 || i === 6) {
      pano('fondo', a, a + 3.4, 0, 3.6, 29.36, 'metal', 0x6d7275);
    } else {
      ventana('fondo', a, a + 3, 3.6, 4.9, 29.33, { vidrio: VID, marco: MARCO, nx: 2 });
    }
  }

  // ---------- recessed dark open deck ----------
  const XR = 70, ZD = 16.2;
  const xd = cruceX(2.5, ZD);
  caja(xd, 68.2, 6.4, 9.3, ZD, 28.6, 'liso', OSC);
  ala(6.4, 9.3, 5.2, 2.5, 15.6, ZD, 28.6, 'liso', OSC, OSC);
  const nd = 14, wd = (68.2 - xd) / nd;
  for (let i = 0; i < nd; i++)
    ventana('frente', xd + i * wd + 0.08, xd + (i + 1) * wd - 0.08, 6.6, 8.9, ZD, { vidrio: 0x20292e, marco: 0x34383a, ny: 2 });
  for (let i = 0; i < 4; i++)
    ventana('der', 16.6 + i * 3, 19.3 + i * 3, 6.6, 8.9, 68.2, { vidrio: 0x20292e, marco: 0x34383a, ny: 2 });
  const f3 = cara(P(5.2, 2.5), ux, uz, uz, -ux);
  for (let i = 0; i < 8; i++)
    f3.vent(i * 2.7 + 0.1, i * 2.7 + 2.6, 6.6, 8.9, 0x20292e);

  // columns and rails at the slab edge
  for (let i = 1; i <= 15; i += 2)
    caja(bx(i) - 0.18, bx(i) + 0.18, 6.4, 9.3, 14.65, 15.05, 'concreto', 0x45474a);
  for (const y of [7.0, 7.5])
    caja(bx(1), bx(15), y, y + 0.07, 14.7, 14.78, 'metal', 0x4b4f52);
  const f4 = cara(P(0, 0.95), ux, uz, uz, -ux);
  for (let i = 0; i < 6; i++)
    f4.bloque(3.6 + i * 4.6, 3.96 + i * 4.6, 6.4, 9.3, -0.4, 0, 'concreto', 0x45474a);
  for (const y of [7.0, 7.5])
    f4.bloque(3.6, 26.9, y, y + 0.07, -0.12, -0.05, 'metal', 0x4b4f52);
  for (let i = 0; i < 3; i++)
    caja(69.35, 69.75, 6.4, 9.3, 18.5 + i * 4.8, 18.9 + i * 4.8, 'concreto', 0x45474a);

  // ---------- louvred crown ----------
  const xc = cruceX(0.8, 14.5);
  caja(xc, XR, 9.3, 13, 14.5, 29, 'liso', FONDOL);
  ala(9.3, 13, 3.2, 0.8, 16, 14.5, 29, 'liso', FONDOL, CUB);
  techo(xc, XR, 14.5, 29, 13.01, 'concreto', CUB);
  cuad([xc, 9.29, 14.5], [XR, 9.29, 14.5], [XR, 9.29, 29], [xc, 9.29, 29], 'liso', 0x2e3032);

  const nf = 62, pf = (XR - xc - 0.3) / nf;
  for (let i = 0; i <= nf; i++) {
    const x = xc + 0.2 + i * pf;
    caja(x - 0.09, x + 0.09, 9.1, 13.4, 14.1, 14.5, 'metal', i % 2 ? LAMA : LAMA2);
  }
  for (let i = 0; i <= 24; i++) {
    const z = 14.6 + i * 0.592;
    caja(XR, XR + 0.4, 9.1, 13.4, z - 0.09, z + 0.09, 'metal', i % 2 ? 0xa2988a : LAMA);
  }
  for (let i = 0; i <= 30; i++) {
    const x = 33.3 + i * 1.215;
    caja(x - 0.09, x + 0.09, 9.1, 13.4, 29, 29.3, 'metal', LAMA2);
  }
  const f5 = cara(P(3.2, 0.8), ux, uz, uz, -ux);
  const lc = (xc - P(3.2, 0.8)[0]) / ux;
  for (let i = 0; i <= 40; i++) {
    const a = 0.1 + i * (lc - 0.4) / 40;
    f5.bloque(a - 0.09, a + 0.09, 9.1, 13.4, 0, 0.4, 'metal', i % 2 ? LAMA : LAMA2);
  }
  const f6 = cara(P(3.2, 16), uz, -ux, -ux, -uz);
  for (let i = 0; i <= 25; i++) {
    const a = 0.1 + i * 0.6;
    f6.bloque(a - 0.09, a + 0.09, 9.1, 13.4, 0, 0.4, 'metal', i % 2 ? LAMA : LAMA2);
  }
  const f7 = cara(P(31.4, 16), -ux, -uz, -uz, ux);
  for (let i = 0; i <= 22; i++) {
    const a = 0.3 + i * 1.25;
    f7.bloque(a - 0.09, a + 0.09, 9.1, 13.4, 0, 0.25, 'metal', LAMA2);
  }

  // low roof elements, hidden behind the fins from the street
  for (let i = 0; i < 5; i++) {
    const x = 37 + i * 6.4;
    caja(x, x + 3, 13, 13.3, 19.5, 21.5, 'metal', 0x9a9d9f);
    techo(x + 0.2, x + 2.8, 19.7, 21.3, 13.32, 'vidrio', 0x6f8791);
  }
  caja(60, 63, 13, 13.4, 24.5, 27, 'metal', 0x8b8e90);
  caja(42, 46, 13, 13.4, 24.5, 26.5, 'metal', 0x8b8e90);

  // ---------- billboard on the right terrace ----------
  const S0 = bx(13), S1 = 79.3;
  caja(S0, S1, 6.4, 8.4, 14, 14.2, 'liso', 0xe6e6e1);
  aviso('frente', S0 + 0.05, S0 + 1.95, 6.5, 8.35, 13.98, 'AMARILO', { fondo: 0xf0f0ec, tinta: 0x9a8238 });
  aviso('frente', S0 + 2, S1 - 2.1, 7.4, 8.35, 13.98, 'NUEVO LANZAMIENTO', { fondo: 0xf0f0ec, tinta: 0x25303f });
  aviso('frente', S0 + 2, S1 - 2.1, 6.5, 7.4, 13.98, 'CERCA AL JARDÍN BOTÁNICO / ÁREA DESDE 83M2*', { fondo: 0xe0bd55, tinta: 0x25303f });
  aviso('frente', S1 - 2.05, S1 - 0.05, 6.5, 8.35, 13.98, 'NAVARRA', { fondo: 0x2b3d56, tinta: 0xe9e4d2 });

  caja(79.1, S1, 6.4, 8.4, 14.2, 28.8, 'liso', 0xe6e6e1);
  aviso('der', 14.1, 16.1, 6.5, 8.35, 79.32, 'NAVARRA', { fondo: 0x2b3d56, tinta: 0xe9e4d2 });
  aviso('der', 16.15, 26.6, 7.4, 8.35, 79.32, 'NUEVO PROYECTO', { fondo: 0xf0f0ec, tinta: 0x25303f });
  aviso('der', 16.15, 26.6, 6.5, 7.4, 79.32, 'JARDÍN BOTÁNICO APTOS DESDE 83M2*', { fondo: 0xe0bd55, tinta: 0x25303f });
  aviso('der', 26.65, 28.7, 6.5, 8.35, 79.32, 'AMARILO', { fondo: 0xf0f0ec, tinta: 0x9a8238 });
}
