export const medidas = { ancho: 27.7, fondo: 28.1, alto: 26.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 27.7, D = 28.1;
  const X0 = 0.95;            // left glass plane (sunshades and pergola project to x = 0)
  const XP = 26.85, ZP = 27.2; // start of the stone end piers
  const YB = 3.5, Y1 = 4.5, H = 3.4, HG = 2.9, N = 6;
  const Y6 = Y1 + 5 * H, YR = Y1 + 6 * H;
  const XT = 22.7, ZT = 2.5;  // corner terrace on the top floor
  const BAND = 0xc2c0b9, STONE = 0x85888c, ALU = 0xb9bec2, SHADE = 0x92979b;
  const WHITE = 0xd9d9d5, DARK = 0x24292c, LOUV = 0x989b9f, PERG = 0x9b9c9b;

  // helpers for the two street faces: a = along the wall, d = distance outwards
  const box = (s, a0, a1, y0, y1, d0, d1, m, c) => {
    if (s === 'frente') caja(a0, a1, y0, y1, -d1, -d0, m, c);
    else caja(X0 - d1, X0 - d0, y0, y1, a0, a1, m, c);
  };
  const pt = (s, a, y, d) => s === 'frente' ? [a, y, -d] : [X0 - d, y, a];
  const flat = (s, a0, a1, y, d0, d1, m, c) =>
    cuad(pt(s, a0, y, d0), pt(s, a1, y, d0), pt(s, a1, y, d1), pt(s, a0, y, d1), m, c);

  // ---------- main volumes ----------
  caja(X0 + 1.3, W - 0.05, 0, YB, 1.3, D - 0.05, 'concreto', 0x74777a);
  caja(X0, W - 0.05, YB, Y6, 0, D - 0.05, 'concreto', 0x929496);
  caja(X0, XT, Y6, YR, 0, D - 0.05, 'concreto', 0x929496);
  caja(XT, W - 0.05, Y6, YR, ZT, D - 0.05, 'concreto', 0x929496);
  // soffit of the overhanging floors
  cuad([X0 - 0.15, YB, -0.15], [W, YB, -0.15], [W, YB, 1.4], [X0 - 0.15, YB, 1.4], 'liso', 0xb4b4af);
  cuad([X0 - 0.15, YB, 1.4], [X0 + 1.4, YB, 1.4], [X0 + 1.4, YB, D], [X0 - 0.15, YB, D], 'liso', 0xb4b4af);

  // stone end piers
  caja(XP, W, YB, Y6, -0.12, 0.8, 'concreto', STONE);
  caja(XP, W, Y6, YR + 0.4, -0.12, ZT + 0.05, 'concreto', STONE);
  caja(X0 - 0.12, X0 + 0.8, YB - 0.1, YR, ZP, D, 'concreto', STONE);
  for (let y = YB + 1.7; y < YR; y += 1.7) {
    pano('frente', XP, W, y, y + 0.03, -0.13, 'liso', 0x5f6265);
    pano('izq', ZP, D, y, y + 0.03, X0 - 0.13, 'liso', 0x5f6265);
  }

  // ---------- curtain walls ----------
  const mf = (XP - X0 - 1) / 12, ml = ZP / 12;
  const linesF = [X0, X0 + 1], linesL = [0];
  for (let i = 1; i <= 12; i++) { linesF.push(X0 + 1 + i * mf); linesL.push(i * ml); }
  const tones = [
    [0x3d494f, 0x465359, 0x37434a, 0x4c5a61],
    [0x46555e, 0x505f69, 0x3f4e57, 0x596a75],
    [0x4f606c, 0x596c79, 0x475967, 0x637887],
    [0x566a79, 0x617687, 0x4d6272, 0x6b8294],
    [0x5b7184, 0x677e92, 0x52687b, 0x7189a0],
    [0x5f778c, 0x6c859b, 0x567086, 0x768fa7]
  ];
  const sides = [
    { s: 'frente', L: linesF, start: 3 },
    { s: 'izq', L: linesL, start: 1 }
  ];
  for (let k = 0; k < 2; k++) {
    const s = sides[k].s, L = sides[k].L, st = sides[k].start;
    const p = s === 'frente' ? -0.02 : X0 - 0.02;
    const aBand = s === 'frente' ? X0 - 0.08 : -0.08;
    // deep base band
    box(s, s === 'frente' ? X0 - 0.15 : -0.15, L[L.length - 1], YB, Y1, 0, 0.15, 'concreto', 0xcac8c1);
    for (let f = 0; f < N; f++) {
      const y = Y1 + f * H, yt = y + HG;
      const last = (s === 'frente' && f === 5) ? L.length - 3 : L.length - 1;
      const aEnd = L[last], a0 = L[0], aS = L[st];
      for (let i = 0; i < last; i++) {
        pano(s, L[i], L[i + 1], y, yt, p, 'vidrio', tones[f][(i * 7 + f * 3 + k + (i >> 1)) % 4]);
      }
      for (let i = 0; i <= last; i++) {
        const c = Math.min(Math.max(L[i], a0 + 0.03), aEnd - 0.03);
        box(s, c - 0.03, c + 0.03, y, yt, 0, 0.09, 'metal', ALU);
      }
      // low double transom, sill, and transom behind the sunshade
      box(s, a0, aEnd, y, y + 0.06, 0, 0.1, 'metal', ALU);
      box(s, a0, aEnd, y + 0.72, y + 0.77, 0, 0.08, 'metal', ALU);
      box(s, a0, aEnd, y + 1.03, y + 1.08, 0, 0.08, 'metal', ALU);
      box(s, aS, aEnd, y + 2.3, y + 2.36, 0, 0.08, 'metal', ALU);
      // concrete spandrel band
      box(s, aBand, aEnd, yt, y + H, 0, 0.08, 'concreto', BAND);

      // projecting sunshade: brackets, slats, edge beam
      const ys = y + 2.33;
      for (let i = st; i < last; i++) {
        for (let h = 0; h < 2; h++) {
          const a = L[i] + (L[i + 1] - L[i]) * h / 2 + 0.04;
          cuad(pt(s, a, ys - 0.16, 0), pt(s, a, ys, 0), pt(s, a, ys, 0.86), pt(s, a, ys - 0.06, 0.86), 'metal', 0x6f7579);
        }
      }
      cuad(pt(s, aEnd - 0.03, ys - 0.16, 0), pt(s, aEnd - 0.03, ys, 0), pt(s, aEnd - 0.03, ys, 0.86), pt(s, aEnd - 0.03, ys - 0.06, 0.86), 'metal', 0x6f7579);
      for (let q = 0; q < 6; q++) {
        flat(s, aS, aEnd, ys + 0.01, 0.12 + q * 0.125, 0.2 + q * 0.125, 'metal', SHADE);
      }
      box(s, aS, aEnd, ys - 0.06, ys + 0.05, 0.84, 0.9, 'metal', ALU);

      // operable vents in the narrow strip, some of them open
      for (let i = st; i < last; i++) {
        const r = (i * 5 + f * 7 + k * 3) % 6;
        const mid = (L[i] + L[i + 1]) / 2;
        if (r < 3) box(s, mid - 0.03, mid + 0.03, y + 0.77, y + 1.03, 0, 0.08, 'metal', ALU);
        if (r === 1) {
          const b0 = L[i] + 0.05, b1 = mid;
          pano(s, b0, b1, y + 0.77, y + 1.03, s === 'frente' ? -0.035 : X0 - 0.035, 'liso', 0x15191b);
          cuad(pt(s, b0, y + 1.05, 0.05), pt(s, b1, y + 1.05, 0.05), pt(s, b1, y + 0.9, 0.36), pt(s, b0, y + 0.9, 0.36), 'metal', 0x4c5357);
          box(s, b0, b1, y + 0.87, y + 0.91, 0.33, 0.37, 'metal', ALU);
          cuad(pt(s, b0, y + 1.05, 0.05), pt(s, b0, y + 0.9, 0.36), pt(s, b0, y + 0.86, 0.36), pt(s, b0, y + 1.0, 0.05), 'metal', ALU);
        }
      }
    }
  }

  // ---------- top floor corner terrace ----------
  ventana('frente', XT + 0.05, XP - 0.05, Y6 + 0.05, YR - 0.5, ZT, { vidrio: 0x3c4a54, marco: ALU, nx: 2, ny: 2 });
  ventana('der', 0.1, ZT - 0.1, Y6 + 0.05, YR - 0.5, XT, { vidrio: 0x3c4a54, marco: ALU, nx: 1, ny: 2 });
  baranda('frente', XT, XP, Y6, 0.05, { alto: 1.05, color: ALU, vidrio: 0x6d8496 });

  // ---------- ground floor: front ----------
  const GF = 1.3, GL = X0 + 1.3, XL = 8.6;
  const gm = (XL - GL) / 3;
  for (let i = 0; i < 3; i++) {
    ventana('frente', GL + i * gm, GL + (i + 1) * gm, 0.08, 2.75, GF, { vidrio: 0x20282c, marco: 0x8f969a, grosor: 0.05 });
    ventana('frente', GL + i * gm, GL + (i + 1) * gm, 2.75, YB - 0.03, GF, { vidrio: 0x2b353a, marco: 0x8f969a, grosor: 0.05 });
  }
  // horizontal metal louvres
  const NL = 22, pas = (YB - 0.15) / NL;
  pano('frente', XL, W - 0.1, 0, YB, GF - 0.02, 'liso', 0x3b3e41);
  pano('izq', 15, D - 0.1, 0, YB, GL - 0.02, 'liso', 0x3b3e41);
  for (let j = 0; j < NL; j++) {
    const y = 0.1 + j * pas;
    caja(XL, W - 0.1, y, y + pas * 0.72, GF - 0.1, GF, 'metal', LOUV);
    caja(GL - 0.1, GL, y, y + pas * 0.72, 15, D - 0.1, 'metal', LOUV);
  }
  for (let i = 0; i <= 9; i++) {
    const x = XL + (W - 0.14 - XL) * i / 9;
    pano('frente', x, x + 0.04, 0.05, YB - 0.05, GF - 0.11, 'liso', 0x2b2d2f);
  }
  for (let i = 0; i <= 6; i++) {
    const z = 15 + (D - 0.14 - 15) * i / 6;
    pano('izq', z, z + 0.04, 0.05, YB - 0.05, GL - 0.11, 'liso', 0x2b2d2f);
  }

  // ---------- ground floor: Calle 93 side, lobby and entrance ----------
  const lm = (8 - GF) / 3;
  for (let i = 0; i < 3; i++) {
    ventana('izq', GF + i * lm, GF + (i + 1) * lm, 0.08, 2.75, GL, { vidrio: 0x20282c, marco: 0x8f969a, grosor: 0.05 });
    ventana('izq', GF + i * lm, GF + (i + 1) * lm, 2.75, YB - 0.03, GL, { vidrio: 0x2b353a, marco: 0x8f969a, grosor: 0.05 });
  }
  aviso('izq', 5.7, 7.9, 2.35, 2.65, GL - 0.08, 'CALLE 93 No 11A-28', { fondo: 0x20282c, tinta: 0xd8dcdc });
  // white portal
  caja(X0 + 0.45, GL + 0.05, 0, YB, 8.0, 8.45, 'liso', WHITE);
  caja(X0 + 0.45, GL + 0.05, 0, YB, 14.2, 15.0, 'liso', WHITE);
  caja(X0 + 0.85, GL + 0.05, 2.7, YB, 8.45, 14.2, 'liso', 0xc9c9c5);
  cuad([X0 + 0.85, 2.7, 8.45], [GL, 2.7, 8.45], [GL, 2.7, 14.2], [X0 + 0.85, 2.7, 14.2], 'liso', 0xb9b9b5);
  ventana('izq', 8.45, 14.2, 0.05, 2.7, GL, { vidrio: 0x171c1f, marco: 0x9aa0a3, grosor: 0.06, nx: 4 });
  aviso('izq', 8.6, 14.05, 1.15, 1.42, GL - 0.09, 'CENTRO EMPRESARIAL  CAPITAL PARK 93  CENTRO EMPRESARIAL', { fondo: 0x8d9396, tinta: 0x25292b });
  // thin entrance canopy
  caja(0.35, GL, 2.88, 3.08, 7.5, 16, 'liso', 0xdededa);
  cuad([0.35, 2.88, 7.5], [GL, 2.88, 7.5], [GL, 2.88, 16], [0.35, 2.88, 16], 'liso', 0xc4c4c0);
  // dark name plinth in front of the lobby glass
  caja(X0 + 0.75, GL + 0.02, 0, 1.15, 3.0, 5.7, 'liso', 0x35363a);
  aviso('izq', 3.1, 5.6, 0.62, 1.07, X0 + 0.73, 'CAPITAL | PARK 93', { fondo: 0x35363a, tinta: 0xe2e2de });
  aviso('izq', 3.1, 4.5, 0.38, 0.58, X0 + 0.73, 'CENTRO EMPRESARIAL', { fondo: 0x35363a, tinta: 0xc4c4c0 });

  // ---------- right side and back (inferred) ----------
  for (let f = 0; f < N; f++) {
    const y = Y1 + f * H;
    pano('der', 0.8, D - 0.05, y - 0.5, y, W - 0.03, 'concreto', BAND);
    pano('fondo', X0 + 0.8, W - 0.05, y - 0.5, y, D - 0.03, 'concreto', BAND);
    rejilla(5, 25.5, y + 0.75, y + 2.5, 5, 1, (a0, a1, b0, b1) => {
      ventana('der', a0, a1, b0, b1, W - 0.05, { vidrio: 0x455560, marco: ALU, grosor: 0.05, saliente: 0.04, nx: 2 });
    }, { margenX: 0.7, margenY: 0 });
    rejilla(2.5, 26.5, y + 0.75, y + 2.5, 6, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, D - 0.05, { vidrio: 0x455560, marco: ALU, grosor: 0.05, saliente: 0.04, nx: 2 });
    }, { margenX: 0.5, margenY: 0 });
  }
  ventana('fondo', 11, 16, 0.05, 2.7, D - 0.05, { vidrio: 0x2a3237, marco: 0x777d80, saliente: 0.04, nx: 3 });

  // ---------- roof ----------
  techo(X0 + 0.1, XT, 0.1, D - 0.15, YR + 0.02, 'concreto', 0x8c8b86);
  techo(XT, W - 0.15, ZT + 0.1, D - 0.15, YR + 0.02, 'concreto', 0x8c8b86);
  caja(W - 0.25, W - 0.05, YR, YR + 0.4, ZT, D - 0.05, 'concreto', 0xa3a39e);
  caja(X0 + 0.8, W - 0.05, YR, YR + 0.4, D - 0.25, D - 0.05, 'concreto', 0xa3a39e);
  caja(11, 19, YR, 26.9, 13, 21, 'concreto', 0x9d9e9c);
  pano('frente', 12, 14, YR + 0.3, 26.5, 12.97, 'metal', 0x6c7174);
  caja(20.5, 23, YR, YR + 1.2, 15, 18, 'metal', 0x8b9093);

  // ladder-like perimeter pergola
  const PY0 = YR + 0.4, PY1 = YR + 0.8;
  const viga = (x0, x1, z0, z1) => {
    caja(x0, x1, PY0, PY1, z0, z1, 'concreto', PERG);
    cuad([x0, PY0, z0], [x1, PY0, z0], [x1, PY0, z1], [x0, PY0, z1], 'liso', 0x7f8181);
  };
  viga(0.05, W, -0.9, -0.6);
  viga(1.55, W, 0.7, 1.0);
  viga(0.05, 0.35, -0.6, 27.9);
  viga(1.55, 1.85, 1.0, 27.9);
  for (let i = 0; i <= 23; i++) {
    const x = 1.85 + (W - 0.22 - 1.85) * i / 23;
    viga(x, x + 0.22, -0.6, 0.7);
  }
  for (let i = 0; i <= 24; i++) {
    const z = 0.7 + (27.68 - 0.7) * i / 24;
    viga(0.35, 1.55, z, z + 0.22);
  }
  // short posts carrying the pergola on the roof slab
  for (let i = 0; i <= 5; i++) {
    const x = 1.58 + i * 4.1;
    caja(x, x + 0.24, YR, PY0, 0.73, 0.97, 'concreto', PERG);
  }
  for (let i = 1; i <= 6; i++) {
    const z = 0.73 + i * 4.4;
    caja(1.58, 1.82, YR, PY0, z, z + 0.24, 'concreto', PERG);
  }
}
