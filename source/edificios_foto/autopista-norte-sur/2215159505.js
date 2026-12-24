export const medidas = { ancho: 35, fondo: 24.8, alto: 11.35 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0673f, BRL = 0xa35c3a, OSC = 0x6e3727, CON = 0xaaa396, OLI = 0x8f8f52, SOF = 0x9a8f5c;
  const VID = 0x7d979b, VER = 0x6f9482, MAR = 0xa9a48f, NEG = 0x232326, AZU = 0x2b3a66, BLA = 0xf0efea;
  const XL = 0.3, XR = 34.2, ZB = 24.6, S = 5.3, R = 9.7, T = 10.4, W = 1.9;
  const C0 = 14.95, C1 = 19.55, B0 = 11.3, B1 = 23.2;
  // the main facade is oblique in the lot: z of its plane at each x
  const F = x => 0.75 + x * 0.1662;
  const P = (x, y, d) => [x, y, F(x) + d];

  // ---- helpers that follow the oblique facade ----
  const fq = (x0, x1, y0, y1, d, m, c) => cuad(P(x0, y0, d), P(x1, y0, d), P(x1, y1, d), P(x0, y1, d), m, c);
  const hq = (x0, x1, y, d0, d1, m, c) => cuad(P(x0, y, d0), P(x1, y, d0), P(x1, y, d1), P(x0, y, d1), m, c);
  const sq = (x, y0, y1, d0, d1, m, c) => cuad(P(x, y0, d0), P(x, y0, d1), P(x, y1, d1), P(x, y1, d0), m, c);
  const ob = (x0, x1, y0, y1, d0, d1, m, c) => {
    fq(x0, x1, y0, y1, d0, m, c);
    hq(x0, x1, y0, d0, d1, m, c);
    hq(x0, x1, y1, d0, d1, m, c);
    sq(x0, y0, y1, d0, d1, m, c);
    sq(x1, y0, y1, d0, d1, m, c);
  };
  // small projecting brick: like ob, without the top face (never seen from the street)
  const lad = (x0, x1, y0, y1, d0, d1, m, c) => {
    fq(x0, x1, y0, y1, d0, m, c);
    hq(x0, x1, y0, d0, d1, m, c);
    sq(x0, y0, y1, d0, d1, m, c);
    sq(x1, y0, y1, d0, d1, m, c);
  };
  // window bars: the end faces are hidden by the crossing frame, so they are not drawn
  const win = (x0, x1, y0, y1, d, nx, ny, g, mc, w) => {
    w = w || 0.07;
    fq(x0, x1, y0, y1, d - 0.03, 'vidrio', g);
    for (let i = 0; i <= nx; i++) {
      const a = x0 + (x1 - x0 - w) * i / nx;
      fq(a, a + w, y0, y1, d - 0.09, 'metal', mc);
      sq(a, y0, y1, d - 0.09, d, 'metal', mc);
      sq(a + w, y0, y1, d - 0.09, d, 'metal', mc);
    }
    for (let j = 0; j <= ny; j++) {
      const b = y0 + (y1 - y0 - w) * j / ny;
      fq(x0, x1, b, b + w, d - 0.08, 'metal', mc);
      hq(x0, x1, b, d - 0.08, d, 'metal', mc);
      hq(x0, x1, b + w, d - 0.08, d, 'metal', mc);
    }
  };
  const col = (x, z, r, y0, y1, c) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = x + r * Math.cos(a), za = z + r * Math.sin(a), xb = x + r * Math.cos(b), zb = z + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'concreto', c);
    }
  };
  const columna = (x, z, r) => {
    col(x, z, r, 0, S, CON);
    col(x, z, r + 0.07, 0, 0.3, CON);
    col(x, z, r + 0.07, S - 0.28, S, CON);
  };
  // stroke lettering, so that signs follow the oblique facade
  const G = {
    A: '0003142320/0222', B: '00041423120212211000', C: '24040020', D: '00041423211000', E: '24040020/0212',
    F: '240400/0212', G: '240400202212', H: '0004/2024/0222', I: '1014', K: '0004/240220', L: '040020',
    M: '0004122420', N: '00042024', O: '0004242000', Q: '0004242000/1120', R: '00042422021220',
    S: '240402222000', T: '0424/1410', U: '04002024', V: '041024', W: '0400122024', '&': '20031423011021',
    '-': '0222', e: '0222231303011020', '0': '0004242000', '1': '1014', '2': '042422020020',
    '3': '04242000/0222', '4': '040222/2420', '6': '240400202202', '9': '220204242000'
  };
  const texto = (s, x0, x1, y0, y1, d, c, k) => {
    const cw = (x1 - x0) / s.length, gw = cw * 0.68, h = y1 - y0, t = Math.min(gw, h) * (k || 0.2);
    for (let i = 0; i < s.length; i++) {
      const g = G[s[i]];
      if (!g) continue;
      const ox = x0 + i * cw + (cw - gw) / 2;
      g.split('/').forEach(tr => {
        for (let q = 0; q + 3 < tr.length; q += 2) {
          const ax = ox + Number(tr[q]) / 2 * gw, ay = y0 + Number(tr[q + 1]) / 4 * h;
          const bx = ox + Number(tr[q + 2]) / 2 * gw, by = y0 + Number(tr[q + 3]) / 4 * h;
          const L = Math.hypot(bx - ax, by - ay);
          if (L < 0.001) continue;
          const ux = (bx - ax) / L * t / 2, uy = (by - ay) / L * t / 2;
          cuad(P(ax - ux - uy, ay - uy + ux, d), P(bx + ux - uy, by + uy + ux, d),
               P(bx + ux + uy, by + uy - ux, d), P(ax - ux + uy, ay - uy - ux, d), 'liso', c);
        }
      });
    }
  };

  // ================= MASSING =================
  caja(3.4, XR, 0, R, 8.6, ZB, 'ladrillo', BRL);
  caja(1.5, 3.4, 0, S, 3.3, 14.7, 'ladrillo', BRL);
  caja(XL, 3.4, S, R, 1.7, 7.8, 'ladrillo', BRL);
  caja(XL, 3.4, S, R, 10.2, 14.7, 'ladrillo', BRL);
  caja(1.5, 3.4, S, R, 7.8, 10.2, 'ladrillo', BRL);
  caja(XL, 1.5, 8.5, R, 7.8, 10.2, 'ladrillo', BRL);
  pano('izq', F(XL), 1.7, S, R, XL, 'ladrillo', BRL);
  pano('izq', F(1.5) + W, 3.3, 0, S, 1.5, 'ladrillo', BRL);
  pano('der', F(XR), 8.6, S, R, XR, 'ladrillo', BRL);
  pano('der', F(XR) + W, 8.6, 0, S, XR, 'ladrillo', BRL);
  // roof
  cuad([XL, R + 0.02, F(XL)], [XR, R + 0.02, F(XR)], [XR, R + 0.02, 8.6], [XL, R + 0.02, 8.6], 'concreto', 0x8b8880);
  hq(B0, B1, R + 0.02, -0.3, 0, 'concreto', 0x8b8880);
  techo(3.4, XR, 8.6, ZB, R + 0.02, 'concreto', 0x8b8880);
  techo(XL, 3.4, 8.6, 14.7, R + 0.02, 'concreto', 0x8b8880);
  caja(24, 27.5, R, 11.2, 18, 21.5, 'ladrillo', BRL);
  caja(14.5, 20, R, 10.1, 12, 17, 'concreto', 0x9a978e);
  techo(14.7, 19.8, 12.2, 16.8, 10.13, 'vidrio', VER);

  // ================= ARCADE =================
  ob(XL, XR, 0, 0.1, 0, W + 0.05, 'liso', 0x8a5245);
  caja(XL, 1.5, 0, 0.09, 2.7, 14.7, 'liso', 0x8a5245);
  fq(1.5, XR, 0, S, W, 'ladrillo', BR);
  hq(XL, C0, S, 0, W + 0.05, 'liso', SOF);
  hq(C1, XR, S, 0, W + 0.05, 'liso', SOF);
  hq(B0, C0, S, -0.3, 0, 'liso', SOF);
  hq(C1, B1, S, -0.3, 0, 'liso', SOF);
  hq(C0, C1, 8.5, -0.3, W + 0.05, 'liso', SOF);
  cuad([XL, S, 1.7], [1.5, S, 1.7], [1.5, S, 7.8], [XL, S, 7.8], 'liso', SOF);
  cuad([XL, S, 10.2], [1.5, S, 10.2], [1.5, S, 14.7], [XL, S, 14.7], 'liso', SOF);
  cuad([XL, 8.5, 7.8], [1.5, 8.5, 7.8], [1.5, 8.5, 10.2], [XL, 8.5, 10.2], 'liso', SOF);
  [[0.7, 0.27], [5.8, 0.27], [B0, 0.36], [B1, 0.36], [28.7, 0.27], [33.8, 0.27]].forEach(c =>
    columna(c[0], F(c[0]) + 0.42, c[1]));
  [5.6, 7.5, 10.5, 14.3].forEach(z => columna(0.7, z, 0.25));

  // ================= UPPER FLOOR, MAIN FACADE =================
  const Y0 = 6.1, Y1 = 8.2;
  const ventanas = (x0, x1, d, ws) => {
    fq(x0, x1, S, 5.85, d, 'liso', OLI);
    fq(x0, x1, 5.85, Y0, d, 'ladrillo', BR);
    fq(x0, x1, Y1, 8.5, d, 'ladrillo', BR);
    let a = x0;
    ws.forEach(w => {
      const l = w[0] - w[1] / 2, r = w[0] + w[1] / 2;
      fq(a, l, Y0, Y1, d, 'ladrillo', BR);
      a = r;
      const g = d + 0.28;
      sq(l, Y0, Y1, d, g, 'ladrillo', OSC);
      sq(r, Y0, Y1, d, g, 'ladrillo', OSC);
      hq(l, r, Y0, d, g, 'ladrillo', OSC);
      hq(l, r, Y1, d, g, 'ladrillo', OSC);
      win(l, r, Y0, Y1, g, 2, 2, w[2], MAR);
      // stepped brick surround
      ob(l - 0.2, l, Y0 - 0.18, Y1 + 0.2, d - 0.07, d, 'ladrillo', 0x8a4a33);
      ob(r, r + 0.2, Y0 - 0.18, Y1 + 0.2, d - 0.07, d, 'ladrillo', 0x8a4a33);
      ob(l, r, Y1, Y1 + 0.2, d - 0.07, d, 'ladrillo', 0x8a4a33);
      ob(l, r, Y0 - 0.18, Y0, d - 0.1, d, 'ladrillo', 0x8a4a33);
    });
    fq(a, x1, Y0, Y1, d, 'ladrillo', BR);
  };
  const xs = [1.75, 4.45, 7.15, 9.8];
  ventanas(XL, B0, 0, xs.map(x => [x, 1.75, VER]));
  ventanas(B0, C0, -0.3, [[13.1, 2.05, VER]]);
  ventanas(C1, B1, -0.3, [[21.4, 2.05, VID]]);
  ventanas(B1, XR, 0, xs.map(x => [34.5 - x, 1.75, VID]).reverse());
  sq(B0, S, T, -0.3, 0, 'ladrillo', BR);
  sq(B1, S, T, -0.3, 0, 'ladrillo', BR);

  // upper wall, dentil course, parapet and cornice
  [[XL, B0, 0], [B0, B1, -0.3], [B1, XR, 0]].forEach(s => {
    const a = s[0], b = s[1], d = s[2];
    fq(a, b, 8.5, 10, d, 'ladrillo', BR);
    ob(a, b, 8.98, 9.05, d - 0.08, d, 'ladrillo', 0x8a4a33);
    const n = Math.round((b - a) / 0.36), p = (b - a) / n;
    for (let i = 0; i < n; i++) lad(a + i * p + 0.08, a + i * p + 0.26, 8.86, 8.98, d - 0.07, d, 'ladrillo', OSC);
    ob(a, b, 9.88, 10.05, d - 0.08, d + 0.3, 'ladrillo', 0x7d4431);
    ob(a, b, 10.05, 10.22, d - 0.15, d + 0.3, 'ladrillo', OSC);
    ob(a, b, 10.22, T, d - 0.22, d + 0.3, 'ladrillo', 0x5f3025);
    fq(a, b, R, 10, d + 0.3, 'ladrillo', BRL);
  });

  // ================= CENTRAL RECESSED CURTAIN WALL =================
  sq(C0, S, 8.5, -0.3, W, 'ladrillo', BR);
  sq(C1, S, 8.5, -0.3, W, 'ladrillo', BR);
  win(C0, C1, 3.25, 8.5, W - 0.03, 11, 9, VER, 0xb9b89c, 0.05);
  fq(C0, C1, 5.02, 5.5, W - 0.075, 'vidrio', 0x93aa68);
  ob(15.85, 18.65, 3.2, 4.25, W - 0.16, W, 'ladrillo', BR);
  ob(16.6, 17.9, 4.25, 4.33, W - 0.16, W, 'ladrillo', OSC);
  // toothed brick edges of the recess
  for (let i = 0; i < 11; i++) {
    const y = 5.4 + i * 0.28;
    lad(C0, C0 + 0.09, y, y + 0.14, -0.3, -0.12, 'ladrillo', OSC);
    lad(C1 - 0.09, C1, y, y + 0.14, -0.3, -0.12, 'ladrillo', OSC);
  }
  // banner on the left return of the recess
  sq(C0 + 0.03, 5.5, 8.35, 0, 1.6, 'liso', 0xdfe8e6);
  sq(C0 + 0.045, 7.75, 8.3, 0.05, 1.55, 'liso', 0x3a93a5);
  sq(C0 + 0.045, 5.9, 7.4, 0.65, 1.15, 'liso', 0x8cc2a4);
  sq(C0 + 0.045, 5.55, 5.8, 0.2, 1.0, 'liso', 0x2f7f9c);

  // ================= CENTRAL BLOCK, LOWER FLOORS =================
  const marcoLadr = (a, b, y0, y1) => {
    ob(a - 0.17, a, y0 - 0.12, y1, W - 0.07, W, 'ladrillo', OSC);
    ob(b, b + 0.17, y0 - 0.12, y1, W - 0.07, W, 'ladrillo', OSC);
    ob(a, b, y0 - 0.12, y0, W - 0.1, W, 'ladrillo', OSC);
  };
  marcoLadr(12.4, 14.3, 3.35, 5.15);
  win(12.4, 14.3, 3.35, 5.15, W, 2, 2, 0x4c5a58, MAR);
  fq(12.5, 13.3, 3.45, 4.15, W - 0.05, 'liso', 0x9fc4bd);
  fq(13.42, 14.2, 3.45, 4.15, W - 0.05, 'liso', 0x8dc3a0);
  marcoLadr(20.2, 22.1, 3.35, 5.15);
  win(20.2, 22.1, 3.35, 5.15, W, 2, 2, VID, MAR);
  // dark brick courses
  [2.62, 2.86].forEach(y => {
    fq(B0, 12.05, y, y + 0.1, W - 0.02, 'ladrillo', OSC);
    fq(16.65, 17.6, y, y + 0.1, W - 0.02, 'ladrillo', OSC);
    fq(22.4, B1, y, y + 0.1, W - 0.02, 'ladrillo', OSC);
  });
  ob(B0, B1, 3.08, 3.15, W - 0.05, W, 'ladrillo', 0x8a4a33);
  // local 3
  ob(12.05, 16.65, 2.55, 3.06, W - 0.15, W, 'concreto', 0xb9b4a6);
  win(12.05, 14.75, 0.15, 2.55, W, 3, 1, 0x5d6a68, MAR);
  win(14.75, 16.65, 0.1, 2.55, W, 2, 1, 0x3f4a4b, MAR);
  fq(14.85, 15.65, 1.55, 2.25, W - 0.1, 'liso', BLA);
  texto('VENDO', 14.9, 15.6, 1.97, 2.17, W - 0.115, 0xc4303a, 0.2);
  texto('3112334902', 14.88, 15.62, 1.64, 1.86, W - 0.115, 0x222222, 0.2);
  // centre pier with grille
  marcoLadr(16.85, 17.4, 1.45, 2.1);
  win(16.85, 17.4, 1.45, 2.1, W, 4, 2, 0x3b4a3c, 0x4b5440, 0.03);
  fq(17.03, 17.2, 2.32, 2.5, W - 0.03, 'liso', 0x3f9a4b);
  // local 4
  ob(17.6, 22.4, 2.55, 3.06, W - 0.15, W, 'liso', 0x8f9a4d);
  win(17.6, 22.4, 0.15, 2.55, W, 5, 1, 0x7b8584, MAR);
  for (let k = 0; k < 8; k++) {
    const y = 0.5 + k * 0.23, h = 0.05 + 0.012 * k;
    for (let i = 0; i < 15; i++) {
      const a = 17.7 + i * 0.306, b = a + 0.306;
      const ya = y + 0.06 * Math.sin(i * 0.65 + 0.4), yb = y + 0.06 * Math.sin((i + 1) * 0.65 + 0.4);
      cuad(P(a, ya, W - 0.05), P(b, yb, W - 0.05), P(b, yb + h, W - 0.05), P(a, ya + h, W - 0.05), 'liso', 0xd6dbd9);
    }
  }
  fq(18.55, 18.85, 3.17, 3.42, W - 0.18, 'liso', BLA);
  texto('4', 18.6, 18.8, 3.2, 3.39, W - 0.195, 0x222222, 0.2);

  // ================= LEFT WING SHOPS =================
  // Grifos & Acabados
  ob(1.52, 5.45, 2.7, 4.05, W - 0.2, W, 'liso', NEG);
  ob(1.52, 1.85, 0.1, S, W - 0.14, W, 'liso', NEG);
  ob(5.15, 5.45, 0.1, S, W - 0.14, W, 'liso', NEG);
  win(1.85, 5.15, 4.05, 5.2, W, 4, 1, VID, 0x3a3a3a);
  win(1.85, 3.9, 0.2, 2.7, W, 3, 1, 0x8b8f86, 0x3a3a3a);
  win(3.9, 5.15, 0.1, 2.7, W, 2, 1, 0x5a5f5c, 0x3a3a3a);
  texto('THE BOUTIQUE BATHROOM', 1.75, 5.25, 3.58, 3.82, W - 0.22, BLA, 0.22);
  texto('GRIFOS & ACABADOS', 1.7, 5.3, 2.88, 3.36, W - 0.22, BLA, 0.24);
  // eWe
  win(6.2, 11.2, 3.1, 5.2, W, 5, 1, VID, MAR);
  ob(6.2, 11.25, 2.5, 3.08, W - 0.15, W, 'liso', AZU);
  texto('eWe', 6.3, 7.35, 2.6, 2.98, W - 0.17, 0xa9dcdc, 0.2);
  texto('E-MOTOS E-BIKES', 7.55, 10.9, 2.68, 2.88, W - 0.17, BLA, 0.2);
  win(6.2, 8.5, 0.12, 2.5, W, 2, 1, 0x6c7775, BLA);
  win(8.5, 11.2, 0.12, 2.5, W, 3, 1, 0x6c7775, MAR);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const a = 6.28 + i * 0.27, y = 0.2 + j * 0.28;
    const s = (i + j) % 2;
    cuad(P(a, y + (s ? 0.28 : 0), W - 0.06), P(a + 0.03, y + (s ? 0.28 : 0), W - 0.06),
         P(a + 0.3, y + (s ? 0 : 0.28), W - 0.06), P(a + 0.27, y + (s ? 0 : 0.28), W - 0.06), 'metal', 0x3c3f40);
  }

  // big fascia signs on the overhang
  ob(XL, 5.75, 5.15, 7.1, -0.28, 0, 'liso', 0x4b4b4e);
  ob(1.0, 5.45, 5.6, 6.6, -0.34, -0.28, 'liso', 0x1d1d1f);
  texto('GRIFOS & ACABADOS', 1.1, 5.35, 5.78, 6.42, -0.36, BLA, 0.26);
  ob(5.85, 11.2, 5.2, 6.6, -0.25, 0, 'liso', AZU);
  texto('eWe', 6.05, 8.6, 5.42, 6.35, -0.27, 0x7fd0cf, 0.2);
  texto('MOVILIDAD', 8.8, 11.0, 6.0, 6.32, -0.27, BLA, 0.24);
  texto('ELECTRICA', 8.8, 11.0, 5.46, 5.78, -0.27, BLA, 0.24);

  // ================= RIGHT WING SHOPS =================
  win(23.4, 28.2, 3.1, 5.2, W, 5, 1, VID, MAR);
  ob(23.3, 28.2, 2.5, 3.08, W - 0.15, W, 'liso', 0xe6e2dc);
  fq(25.8, 28.15, 2.53, 3.05, W - 0.165, 'liso', 0xc0475f);
  texto('316 332 23 61', 25.95, 28.0, 2.68, 2.92, W - 0.18, BLA, 0.2);
  texto('ESTUDIO', 24.0, 25.5, 2.68, 2.9, W - 0.17, 0xa83a55, 0.2);
  win(23.4, 28.2, 0.12, 2.5, W, 4, 1, 0xb4bab9, 0xc9c6bd);
  for (let i = 0; i < 4; i++) fq(23.5 + i * 1.183, 24.52 + i * 1.183, 0.22, 2.4, W - 0.05, 'liso', 0xe3dfde);
  cuad(P(23.6, 0.5, W - 0.065), P(24.1, 0.3, W - 0.065), P(24.4, 2.2, W - 0.065), P(24.1, 2.3, W - 0.065), 'liso', 0xd98a9c);
  [2.62, 2.86].forEach(y => fq(28.2, 29.0, y, y + 0.1, W - 0.02, 'ladrillo', OSC));
  win(29.0, 33.3, 3.1, 5.2, W, 4, 1, VID, MAR);
  ob(29.0, 33.3, 2.5, 3.08, W - 0.12, W, 'liso', 0xb9b58c);
  texto('LOCAL 6', 30.6, 31.9, 2.68, 2.9, W - 0.14, 0x4a4a3a, 0.2);
  win(29.0, 33.3, 0.12, 2.5, W, 4, 1, 0x74827f, MAR);
  ob(33.3, XR, 0.1, S, W - 0.06, W, 'liso', 0x85803f);

  // ================= LEFT SIDE (side street) =================
  const vIzq = (a, b, p) => {
    ventana('izq', a, b, Y0, Y1, p, {vidrio: VER, marco: 0x5d5a4c, nx: 2, ny: 2});
    caja(p - 0.12, p, Y0 - 0.15, Y1 + 0.18, a - 0.15, a, 'ladrillo', 0x8a4a33);
    caja(p - 0.12, p, Y0 - 0.15, Y1 + 0.18, b, b + 0.15, 'ladrillo', 0x8a4a33);
    caja(p - 0.12, p, Y1, Y1 + 0.18, a, b, 'ladrillo', 0x8a4a33);
    caja(p - 0.14, p, Y0 - 0.15, Y0, a, b, 'ladrillo', 0x8a4a33);
  };
  for (let i = 0; i < 4; i++) vIzq(1.35 + i * 1.6, 2.5 + i * 1.6, XL);
  vIzq(10.75, 11.95, XL);
  vIzq(12.8, 14.0, XL);
  [15.6, 17.8, 20.0, 22.2].forEach(z => vIzq(z, z + 1.4, 3.4));
  caja(XL - 0.04, XL, S, 5.85, F(XL), 7.8, 'liso', OLI);
  caja(XL - 0.04, XL, S, 5.85, 10.2, 14.7, 'liso', OLI);
  caja(3.36, 3.4, S, 5.85, 14.7, ZB, 'liso', OLI);
  // glazed recess and gateway
  ventana('izq', 8.1, 9.9, 3.2, 8.4, 1.5, {vidrio: VER, marco: 0x6b6a55, nx: 4, ny: 9});
  ventana('izq', 8.1, 9.9, 0.1, 2.8, 1.5, {vidrio: 0x3a3f40, marco: 0x4a4038, nx: 2, ny: 1});
  // side shops
  [[3.4, 5.3], [5.6, 7.4], [10.6, 12.3], [12.6, 14.3]].forEach((s, i) => {
    ventana('izq', s[0], s[1], 0.2, 2.5, 1.5, {vidrio: 0x66726f, marco: i < 1 ? 0x2c2c2e : MAR, nx: 3, ny: 1});
    caja(1.38, 1.5, 2.55, 3.05, s[0], s[1], 'liso', i < 2 ? NEG : 0x6a6458);
    ventana('izq', s[0], s[1], 3.15, 5.1, 1.5, {vidrio: VID, marco: i < 1 ? 0x2c2c2e : MAR, nx: 3, ny: 1});
  });
  for (let i = 0; i < 4; i++) {
    const z = 15.4 + i * 2.3;
    ventana('izq', z, z + 1.6, 3.3, 4.9, 3.4, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
    ventana('izq', z, z + 1.6, 0.2, 2.6, 3.4, {vidrio: 0x66726f, marco: MAR, nx: 2, ny: 1});
  }
  // dentils and toothed corner
  caja(XL - 0.08, XL, 8.98, 9.05, F(XL), 8.1, 'ladrillo', 0x8a4a33);
  caja(XL - 0.08, XL, 8.98, 9.05, 9.9, 14.7, 'ladrillo', 0x8a4a33);
  for (let i = 0; i < 38; i++) {
    const z = 0.9 + i * 0.36;
    if (z > 7.85 && z < 9.95) continue;
    caja(XL - 0.07, XL, 8.86, 8.98, z, z + 0.18, 'ladrillo', OSC);
  }
  for (let i = 0; i < 10; i++) {
    const y = 7.15 + i * 0.27;
    caja(XL - 0.07, XL + 0.12, y, y + 0.13, F(XL) - 0.07, F(XL) + 0.14, 'ladrillo', 0x8a4a33);
  }
  // side parapet with curved pediment
  [[F(XL), 6], [12, 14.7]].forEach(s => {
    caja(XL, 0.6, R, 10.05, s[0], s[1], 'ladrillo', BRL);
    caja(XL - 0.12, 0.6, 10.05, 10.22, s[0], s[1], 'ladrillo', OSC);
    caja(XL - 0.2, 0.6, 10.22, T, s[0], s[1], 'ladrillo', 0x5f3025);
  });
  const arco = z => T + 0.45 * (1 + Math.cos((z - 9) / 3 * Math.PI));
  for (let i = 0; i < 16; i++) {
    const a = 6 + i * 0.375, b = a + 0.375, ta = arco(a), tb = arco(b);
    cuad([XL, R, a], [XL, R, b], [XL, tb, b], [XL, ta, a], 'ladrillo', BRL);
    cuad([0.6, R, a], [0.6, R, b], [0.6, tb, b], [0.6, ta, a], 'ladrillo', BRL);
    cuad([0.1, ta, a], [0.1, tb, b], [0.6, tb, b], [0.6, ta, a], 'ladrillo', 0x5f3025);
    cuad([0.1, ta - 0.18, a], [0.1, tb - 0.18, b], [0.1, tb, b], [0.1, ta, a], 'ladrillo', 0x5f3025);
    cuad([0.1, ta - 0.18, a], [0.1, tb - 0.18, b], [XL, tb - 0.18, b], [XL, ta - 0.18, a], 'ladrillo', 0x5f3025);
    cuad([0.18, ta - 0.35, a], [0.18, tb - 0.35, b], [0.18, tb - 0.18, b], [0.18, ta - 0.18, a], 'ladrillo', OSC);
    cuad([0.18, ta - 0.35, a], [0.18, tb - 0.35, b], [XL, tb - 0.35, b], [XL, ta - 0.35, a], 'ladrillo', OSC);
  }
  // clock
  const disco = (x, r, c) => {
    const q = i => [x, 9.55 + r * Math.sin(i * Math.PI / 8), 9 + r * Math.cos(i * Math.PI / 8)];
    for (let i = 0; i < 16; i += 2) cuad([x, 9.55, 9], q(i), q(i + 1), q(i + 2), 'liso', c);
  };
  disco(0.26, 0.8, 0x5a4a2c);
  disco(0.24, 0.68, 0xb9a45a);
  cuad([0.22, 9.53, 8.97], [0.22, 9.53, 9.03], [0.22, 10.08, 9.03], [0.22, 10.08, 8.97], 'liso', 0x2a2a2a);
  cuad([0.22, 9.52, 9], [0.22, 9.58, 9], [0.22, 9.4, 9.38], [0.22, 9.34, 9.38], 'liso', 0x2a2a2a);

  // ================= RIGHT SIDE, BACK AND REMAINING PARAPETS =================
  caja(XR - 0.3, XR, R, 10.22, F(XR), ZB, 'ladrillo', BRL);
  caja(XR - 0.35, XR + 0.04, 10.22, T, F(XR), ZB, 'ladrillo', 0x5f3025);
  caja(3.4, XR, R, 10.22, ZB - 0.3, ZB, 'ladrillo', BRL);
  caja(3.4, XR, 10.22, T, ZB - 0.35, ZB + 0.06, 'ladrillo', 0x5f3025);
  caja(3.4, 3.7, R, 10.22, 14.7, ZB, 'ladrillo', BRL);
  caja(3.32, 3.75, 10.22, T, 14.7, ZB, 'ladrillo', 0x5f3025);
  caja(XL, 3.7, R, 10.22, 14.4, 14.7, 'ladrillo', BRL);
  caja(XL, 3.75, 10.22, T, 14.35, 14.74, 'ladrillo', 0x5f3025);
  pano('der', F(XR), ZB, S, 5.5, XR + 0.02, 'concreto', CON);
  [11, 14.5, 18, 21.5].forEach(z =>
    ventana('der', z, z + 1.4, 6.5, 8.1, XR, {vidrio: VID, marco: MAR, nx: 2, ny: 1}));
  pano('fondo', 3.4, XR, S, 5.5, ZB + 0.02, 'concreto', CON);
  rejilla(4.2, 33.4, Y0, Y1, 9, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.7, a1 - 0.7, y0, y1, ZB, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
    ventana('fondo', a0 + 0.7, a1 - 0.7, 3.2, 4.8, ZB, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
  });
  ventana('fondo', 17.5, 19.3, 0.05, 2.4, ZB, {vidrio: 0x4b5553, marco: 0x5a564c, nx: 2, ny: 1});
}
