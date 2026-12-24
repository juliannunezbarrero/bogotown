export const medidas = { ancho: 84.5, fondo: 78.4, alto: 72.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GR = 0x55555a, GR2 = 0x47474c, OSC = 0x2b2b2f, LAD = 0xa8603f, LAD2 = 0x8a4c33;
  const VID = 0x8fa9b8, VID2 = 0x5f7884, VERDE = 0x5f9a96, MAR = 0x33353a, CON = 0xb4b1aa, BL = 0xf0f0f0;
  const B = 9.5, F = 3.3, YT = 62.3, TOP = 70.5, ROOF = 69.6;

  // ---------- plan ----------
  const cruce = (p, d, r, e) => {
    const den = d[0] * e[1] - d[1] * e[0];
    const s = ((r[0] - p[0]) * e[1] - (r[1] - p[1]) * e[0]) / den;
    return [p[0] + d[0] * s, p[1] + d[1] * s];
  };
  const mas = (p, d, s) => [p[0] + d[0] * s, p[1] + d[1] * s];
  const medio = (p, r) => [(p[0] + r[0]) / 2, (p[1] + r[1]) / 2];
  const d1 = [0.725, 0.689], d2 = [-0.689, 0.725], d3 = [-0.662, 0.75];
  const L1 = [0.4, 0.4], L2 = [18.6, 0.4], L0 = [0.4, 18.5];
  const A = mas(L2, d1, 22), Bq = mas(A, d2, 13);
  const R1 = [66.4, 14.0], R2 = [84.1, 14.0], R3 = [84.1, 31.2];
  const R6 = cruce(Bq, d1, R1, d3);
  const E = cruce(L0, d1, R3, d2);
  const G = cruce(L0, d1, A, d2), H = cruce(L0, d1, R6, d2);

  // ---------- oblique wall helpers ----------
  const mk = (p, r, dentro) => {
    const dx = r[0] - p[0], dz = r[1] - p[1], l = Math.sqrt(dx * dx + dz * dz);
    let n = [dz / l, -dx / l];
    if ((dentro[0] - p[0]) * n[0] + (dentro[1] - p[1]) * n[1] > 0) n = [-n[0], -n[1]];
    return { p, d: [dx / l, dz / l], n, l };
  };
  const pt = (W, u, y, o) => [W.p[0] + W.d[0] * u + W.n[0] * o, y, W.p[1] + W.d[1] * u + W.n[1] * o];
  const q = (W, u0, u1, y0, y1, o, m, c) =>
    cuad(pt(W, u0, y0, o), pt(W, u1, y0, o), pt(W, u1, y1, o), pt(W, u0, y1, o), m, c);
  const hor = (W, u0, u1, y, o0, o1, m, c) =>
    cuad(pt(W, u0, y, o0), pt(W, u1, y, o0), pt(W, u1, y, o1), pt(W, u0, y, o1), m, c);
  const lado = (W, u, y0, y1, o0, o1, m, c) =>
    cuad(pt(W, u, y0, o0), pt(W, u, y0, o1), pt(W, u, y1, o1), pt(W, u, y1, o0), m, c);
  const bloque = (W, u0, u1, y0, y1, o0, o1, m, c) => {
    q(W, u0, u1, y0, y1, o1, m, c);
    lado(W, u0, y0, y1, o0, o1, m, c);
    lado(W, u1, y0, y1, o0, o1, m, c);
    hor(W, u0, u1, y1, o0, o1, m, c);
    hor(W, u0, u1, y0, o0, o1, m, c);
  };
  const marcoHueco = (W, h, d, m, c) => {
    lado(W, h[0], h[2], h[3], -d, 0, m, c);
    lado(W, h[1], h[2], h[3], -d, 0, m, c);
    hor(W, h[0], h[1], h[2], -d, 0, m, c);
    hor(W, h[0], h[1], h[3], -d, 0, m, c);
  };
  const muro = (W, ua, ub, y0, y1, huecos, m, c) => {
    const cortes = [ua, ub];
    huecos.forEach(h => { cortes.push(h[0]); cortes.push(h[1]); });
    cortes.sort((a, b) => a - b);
    for (let i = 0; i < cortes.length - 1; i++) {
      const a = cortes[i], b = cortes[i + 1];
      if (b - a < 0.01) continue;
      const mid = (a + b) / 2;
      const hs = huecos.filter(h => h[0] < mid && h[1] > mid).sort((s, t) => s[2] - t[2]);
      let y = y0;
      hs.forEach(h => {
        if (h[2] - y > 0.01) q(W, a, b, y, h[2], 0, m, c);
        y = h[3];
      });
      if (y1 - y > 0.01) q(W, a, b, y, y1, 0, m, c);
    }
  };

  // ---------- brick faces: each opening spans two storeys ----------
  const abertura = r => {
    const y = B + 6.6 * r;
    return r === 8 ? [y + 0.6, y + 4.9] : [y + 0.9, y + 5.8];
  };
  const fachada = (W, cols) => {
    const hb = [], hc = [];
    for (let r = 0; r < 9; r++) {
      const ab = abertura(r);
      cols.forEach(k => {
        const h = [k[0], k[1], ab[0], ab[1]], alto = ab[1] - ab[0];
        (r === 8 ? hc : hb).push(h);
        marcoHueco(W, h, 0.55, r === 8 ? 'liso' : 'ladrillo', r === 8 ? GR2 : LAD2);
        q(W, k[0], k[1], ab[0], ab[1], -0.55, 'vidrio', VID);
        q(W, k[0], k[1], ab[0] + alto * 0.34, ab[0] + alto * 0.66, -0.47, 'liso', GR2);
        for (let i = 1; i < 4; i++) {
          const u = k[0] + (k[1] - k[0]) * i / 4;
          q(W, u - 0.04, u + 0.04, ab[0], ab[1], -0.42, 'metal', MAR);
        }
      });
    }
    muro(W, 0, W.l, B, YT, hb, 'ladrillo', LAD);
    muro(W, 0, W.l, YT, TOP, hc, 'liso', GR);
  };

  const WL = mk(L2, A, [15, 20]);
  const WR = mk(R1, R6, [65, 35]);
  const WI = mk(Bq, R6, [30, 42]);
  const colsL = [0, 1, 2].map(i => [1.5 + 6.6 * i, 6.7 + 6.6 * i]);
  const colsR = [0, 1, 2, 3].map(i => [1.4 + 6.3 * i, 6.3 + 6.3 * i]);
  fachada(WL, colsL);
  fachada(WR, colsR);
  fachada(WI, [[3, 7.5], [10, 15], [17.2, 21]]);

  // granite base of the two brick faces
  const base = (W, l, rec, tiras) => {
    const hs = [[rec[0], rec[1], 0, 4.6]];
    tiras.forEach(t => hs.push([t[0], t[1], 6.1, 8.1]));
    muro(W, 0, l, 0, B, hs, 'liso', GR);
    marcoHueco(W, hs[0], 3, 'liso', GR2);
    q(W, rec[0], rec[1], 0, 4.6, -3, 'concreto', CON);
    q(W, rec[0] + 0.6, rec[0] + (rec[1] - rec[0]) * 0.62, 0.2, 4.1, -2.9, 'vidrio', VID2);
    for (let i = 1; i < 4; i++) {
      const u = rec[0] + 0.6 + (rec[1] - rec[0]) * 0.15 * i;
      q(W, u - 0.05, u + 0.05, 0.2, 4.1, -2.82, 'metal', MAR);
    }
    for (let i = 1; i < 3; i++) {
      const u = rec[0] + (rec[1] - rec[0]) * i / 3;
      bloque(W, u - 0.45, u + 0.45, 0, 4.6, -1.3, -0.4, 'concreto', CON);
    }
    tiras.forEach(t => {
      marcoHueco(W, [t[0], t[1], 6.1, 8.1], 0.6, 'liso', GR2);
      q(W, t[0], t[1], 6.1, 8.1, -0.6, 'vidrio', VID2);
      q(W, t[0], t[1], 6.5, 6.56, -0.06, 'metal', 0x9a9c9e);
      q(W, t[0], t[1], 6.95, 7.03, -0.06, 'metal', 0x9a9c9e);
      for (let i = 1; i < 4; i++) {
        const u = t[0] + (t[1] - t[0]) * i / 4;
        q(W, u - 0.04, u + 0.04, 6.1, 8.1, -0.5, 'metal', MAR);
      }
    });
    q(W, 0, l, B - 0.25, B, 0.06, 'liso', GR2);
  };
  base(WL, WL.l, [3, 17], colsL);
  base(WR, WR.l, [3, 14.5], [colsR[0], colsR[1], colsR[2]]);

  // stacked concrete balconies in the inner corner
  for (let r = 0; r < 8; r++) {
    const y = B + 6.6 * r + 0.3;
    q(WR, 31.3, 35, y + 1.3, y + 4.6, 0.05, 'vidrio', VID2);
    bloque(WR, 31, WR.l, y, y + 1.3, 0, 1.7, 'concreto', 0x9a9894);
  }

  // ---------- granite faces with strip windows and big voids ----------
  const U0 = 1.2, U1 = 12.2;
  const gris = (W, poner) => {
    const h1 = [U0, U1, YT + 0.4, 68.9];
    const h2 = [U0, U1, B + 12 * F + 0.2, B + 13 * F - 0.2];
    const h3 = [U0, U1, 0, 9];
    muro(W, 0, W.l, 0, TOP, [h1, h2, h3], 'liso', GR);
    marcoHueco(W, h1, 0.9, 'liso', GR2);
    marcoHueco(W, h2, 4, 'liso', OSC);
    q(W, U0, U1, h2[2], h2[3], -4, 'liso', OSC);
    marcoHueco(W, h3, 4, 'liso', GR2);
    q(W, U0, U1, 0, 9, -4, 'liso', GR2);
    q(W, U0 + 0.5, U1 - 0.5, 0.2, 4.5, -3.9, 'vidrio', VERDE);
    q(W, U0 + 0.5, U1 - 0.5, 5.8, 8.2, -3.9, 'vidrio', VID2);
    for (let i = 1; i < 6; i++) {
      const u = U0 + 0.5 + 10 * i / 6;
      q(W, u - 0.05, u + 0.05, 0.2, 8.2, -3.8, 'metal', MAR);
    }
    bloque(W, U0 + 1.4, U0 + 2.3, 0, 9, -1.5, -0.6, 'concreto', CON);
    for (let f = 0; f < 16; f++) {
      if (f === 12) continue;
      poner(B + f * F + 0.95, B + f * F + 2.5);
    }
    // cladding joints
    for (let f = 0; f <= 18; f++) {
      if (f === 17) continue;
      q(W, 0, W.l, B + f * F - 0.03, B + f * F + 0.03, 0.03, 'liso', 0x3a3a3f);
    }
    for (let u = 13.4; u < W.l - 0.5; u += 1.6)
      q(W, u - 0.025, u + 0.025, 0, TOP, 0.03, 'liso', 0x3f3f44);
  };
  const tira = W => (y0, y1) => {
    q(W, U0, U1, y0, y1, 0.06, 'vidrio', VID);
    for (let i = 1; i < 6; i++) {
      const u = U0 + (U1 - U0) * i / 6;
      q(W, u - 0.04, u + 0.04, y0, y1, 0.1, 'metal', MAR);
    }
  };
  const opV = { vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.05, nx: 6, ny: 1 };
  const GFL = mk(L2, L1, [12, 12]), GFR = mk(R1, R2, [75, 25]);
  const GSL = mk(L0, L1, [12, 12]), GSR = mk(R3, R2, [75, 25]);
  gris(GFL, (y0, y1) => ventana('frente', L2[0] - U1, L2[0] - U0, y0, y1, 0.4, opV));
  gris(GFR, (y0, y1) => ventana('frente', R1[0] + U0, R1[0] + U1, y0, y1, 14.0, opV));
  gris(GSL, tira(GSL));
  gris(GSR, tira(GSR));

  // dark end face of the left tower, looking into the court
  const WD = mk(A, Bq, [20, 20]);
  const hd = [2, 9.5, B + 15 * F + 0.3, B + 17 * F - 0.4];
  muro(WD, 0, WD.l, 0, TOP, [hd], 'liso', GR2);
  marcoHueco(WD, hd, 3, 'liso', OSC);
  q(WD, hd[0], hd[1], hd[2], hd[3], -3, 'liso', OSC);
  for (let f = 0; f < 15; f++) {
    const y = B + f * F + 0.95;
    q(WD, 2, 9.5, y, y + 1.55, 0.06, 'vidrio', VID2);
    for (let i = 1; i < 4; i++)
      q(WD, 2 + 1.875 * i - 0.04, 2 + 1.875 * i + 0.04, y, y + 1.55, 0.1, 'metal', MAR);
  }

  // ---------- rear faces ----------
  const trasera = (W, n) => {
    q(W, 0, W.l, 0, B, 0, 'liso', GR);
    q(W, 0, W.l, B, YT, 0, 'ladrillo', LAD);
    q(W, 0, W.l, YT, TOP, 0, 'liso', GR);
    const paso = (W.l - 1.6) / n;
    for (let r = 0; r < 9; r++) {
      const ab = abertura(r), al = ab[1] - ab[0];
      for (let i = 0; i < n; i++) {
        const a = 0.8 + paso * i + 0.7, b = 0.8 + paso * (i + 1) - 0.7;
        q(W, a, b, ab[0], ab[1], 0.05, 'vidrio', VID2);
        q(W, a, b, ab[0] + al * 0.34, ab[0] + al * 0.66, 0.1, 'liso', GR2);
        q(W, (a + b) / 2 - 0.05, (a + b) / 2 + 0.05, ab[0], ab[1], 0.14, 'metal', MAR);
      }
    }
  };
  const WB1 = mk(R3, E, [60, 40]), WB2 = mk(L0, E, [30, 35]);
  trasera(WB1, 7);
  trasera(WB2, 10);
  for (let i = 0; i < 7; i++)
    q(WB1, 1.5 + 6.5 * i, 6.5 + 6.5 * i, 1, 4.2, 0.06, 'vidrio', VID2);

  // ---------- roofs ----------
  const plano = (a, b, c, d, y, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], 'concreto', col);
  const TE = 0x77767a;
  plano(L0, L2, A, G, ROOF, TE);
  plano(Bq, R6, H, G, ROOF, TE);
  plano(R6, R1, R3, E, ROOF, TE);
  plano(R6, medio(R6, E), E, H, ROOF, TE);
  // open corner terraces behind the top voids
  plano(L1, L2, medio(L2, L0), L0, YT + 0.4, TE);
  plano(R1, R2, R3, medio(R1, R3), YT + 0.4, TE);
  const TL = mk(L2, L0, [20, 20]), TR = mk(R1, R3, [60, 35]);
  q(TL, 0, TL.l, YT, TOP, 0, 'liso', GR2);
  q(TR, 0, TR.l, YT, TOP, 0, 'liso', GR2);
  // slanted beams crossing the terraces
  for (let i = 0; i < 4; i++) {
    const y = 64 + i * 1.2;
    cuad([8, y, 0.5], [8, y + 0.3, 0.5], [0.5, y + 0.3, 8], [0.5, y, 8], 'liso', 0x8b8c90);
    cuad([77, y, 14.1], [77, y + 0.3, 14.1], [84, y + 0.3, 21], [84, y, 21], 'liso', 0x8b8c90);
  }
  // machine rooms
  caja(12, 21, ROOF, 72.4, 14, 22, 'concreto', 0x6b6b70);
  caja(55, 66, ROOF, 72.4, 34, 44, 'concreto', 0x6b6b70);
  caja(40, 46, ROOF, 71.8, 46, 52, 'concreto', 0x6b6b70);

  // ---------- glass lobby between the towers ----------
  const A2 = mas(A, d2, 2.5), T2 = mas(R1, d3, 25.5);
  const LO = mk(A2, T2, [36, 34]);
  plano(A2, T2, R6, Bq, 9.0, 0x5a5a5e);
  q(LO, 0, LO.l, 0, 0.5, 0, 'liso', GR2);
  q(LO, 0, LO.l, 0.5, 7.3, 0, 'vidrio', VERDE);
  bloque(LO, 0, LO.l, 7.3, 9.3, 0, 0.45, 'liso', GR);
  const nm = 10;
  for (let i = 0; i <= nm; i++) {
    const u = 0.1 + (LO.l - 0.2) * i / nm;
    q(LO, u - 0.07, u + 0.07, 0.5, 7.3, 0.08, 'metal', 0x86b5b0);
  }
  q(LO, 0, LO.l, 3.9, 4.0, 0.07, 'metal', 0x86b5b0);
  q(LO, 0, LO.l, 5.6, 5.68, 0.07, 'metal', 0x86b5b0);
  // entrance steps and concrete portal
  bloque(LO, 1, LO.l - 1, 0, 0.25, 0, 2.3, 'liso', 0x5e5e61);
  bloque(LO, 1.5, LO.l - 1.5, 0.25, 0.5, 0, 1.9, 'liso', 0x6a6a6d);
  bloque(LO, 6.5, 7.9, 0.5, 5.2, 0, 1.6, 'concreto', 0xc9c7c1);
  bloque(LO, 13.1, 14.5, 0.5, 5.2, 0, 1.6, 'concreto', 0xc9c7c1);
  bloque(LO, 7.9, 13.1, 4.1, 5.2, 0, 1.6, 'concreto', 0xc9c7c1);
  q(LO, 7.9, 13.1, 0.5, 4.1, 0.12, 'vidrio', VID2);
  for (let i = 1; i < 4; i++)
    q(LO, 7.9 + 1.3 * i - 0.05, 7.9 + 1.3 * i + 0.05, 0.5, 4.1, 0.18, 'metal', MAR);

  // ---------- low rear volume ----------
  const P1 = [1.1, 65.3], P2 = [27.1, 66.6], P3 = [39.7, 77.9], HB = 7;
  plano(L0, P1, P2, E, HB, 0x7b7a78);
  plano(P2, P3, E, medio(P2, E), HB, 0x7b7a78);
  [[L0, P1, 7], [P1, P2, 4], [P2, P3, 2], [P3, E, 2]].forEach(s => {
    const W = mk(s[0], s[1], [25, 58]);
    q(W, 0, W.l, 0, HB + 0.7, 0, 'liso', GR);
    const paso = W.l / s[2];
    for (let i = 0; i < s[2]; i++) {
      q(W, paso * i + 0.9, paso * (i + 1) - 0.9, 4.6, 6.2, 0.06, 'vidrio', VID2);
      q(W, paso * i + 0.9, paso * (i + 1) - 0.9, 1, 3, 0.06, 'vidrio', VID2);
    }
  });

  // ---------- rooftop lettering, drawn with strokes ----------
  const D = [[0, 0, 0, 1], [0, 1, 0.5, 1], [0.5, 1, 0.8, 0.65], [0.8, 0.65, 0.8, 0.35], [0.8, 0.35, 0.5, 0], [0.5, 0, 0, 0]];
  const Aa = [[0, 0, 0.4, 1], [0.4, 1, 0.8, 0]];
  const V = [[0, 1, 0.4, 0], [0.4, 0, 0.8, 1]];
  const I = [[0.1, 0, 0.1, 1]];
  const Ee = [[0, 0, 0, 1], [0, 1, 0.65, 1], [0, 0.5, 0.55, 0.5], [0, 0, 0.65, 0]];
  const N = [[0, 0, 0, 1], [0, 1, 0.7, 0], [0.7, 0, 0.7, 1]];
  const casa = [[0, 0.55, 0.6, 1], [0.6, 1, 1.2, 0.55], [0.1, 0.55, 0.1, 0], [1.1, 0.55, 1.1, 0], [0.1, 0, 1.1, 0], [0.6, 0, 0.6, 0.5]];
  const letra = (W, trazos, u, sen, y, h, g) => {
    trazos.forEach(t => {
      const dx = (t[2] - t[0]) * h, dy = (t[3] - t[1]) * h, l = Math.sqrt(dx * dx + dy * dy);
      const px = -dy / l * g, py = dx / l * g;
      const f = (x, yy) => pt(W, u + sen * x, y + yy, 0.15);
      const x0 = t[0] * h, y0 = t[1] * h, x1 = t[2] * h, y1 = t[3] * h;
      cuad(f(x0 + px, y0 + py), f(x1 + px, y1 + py), f(x1 - px, y1 - py), f(x0 - px, y0 - py), 'liso', BL);
    });
  };
  let u = 21.5;
  letra(WR, casa, u, -1, 68.1, 1.6, 0.11);
  u -= 2.9;
  [[D, 1.1], [Aa, 0.95], [V, 1.05], [I, 0.4], [V, 1.05], [I, 0.45], [Ee, 0.9], [N, 0.95], [D, 1.0], [Aa, 1]].forEach(k => {
    letra(WR, k[0], u, -1, 68.1, 1.7, 0.14);
    u -= k[1] * 1.85;
  });
  const b = [[0, 0, 0, 1.3], [0, 0.8, 0.5, 0.8], [0.5, 0.8, 0.7, 0.4], [0.7, 0.4, 0.5, 0], [0.5, 0, 0, 0]];
  const v = [[0, 0.8, 0.35, 0], [0.35, 0, 0.7, 0.8]];
  const c = [[0.7, 0.8, 0.2, 0.8], [0.2, 0.8, 0, 0.4], [0, 0.4, 0.2, 0], [0.2, 0, 0.7, 0]];
  letra(WL, b, 2.2, 1, 68, 1.6, 0.15);
  letra(WL, v, 3.7, 1, 68, 1.6, 0.15);
  letra(WL, c, 5.2, 1, 68, 1.6, 0.15);
}
