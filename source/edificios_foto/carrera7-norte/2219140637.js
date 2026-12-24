export const medidas = { ancho: 53.3, fondo: 80.8, alto: 27.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb4b8bc, GRIS2 = 0xa3a8ad, NEGRO = 0x25282c, OSC = 0x33373c, MARRON = 0x5c332b;
  const VERDE = 0x4d7f7b, VERDE2 = 0x23383a, VOSC = 0x20272d, TECHO = 0x85878a, BLANCO = 0xd4d4cc;

  // Oblique frames: a runs along the wall, d is the distance outwards from the lot line
  const F = { o: [0, 0], u: [0.9228, 0.3851], n: [0.3851, -0.9228] };
  const R = { o: [50.8, 21.2], u: [0.0419, 0.9991], n: [0.9991, -0.0419] };
  const K = { o: [53.3, 80.8], u: [-0.9568, -0.2908], n: [-0.2908, 0.9568] };
  const P = (f, a, d) => [f.o[0] + a * f.u[0] + d * f.n[0], f.o[1] + a * f.u[1] + d * f.n[1]];
  const quad = (f, a0, a1, y0, y1, d, m, c) => {
    const p = P(f, a0, d), q = P(f, a1, d);
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], m, c);
  };
  const prisma = (pts, y0, y1, m, c, ct, base) => {
    for (let i = 0; i < 4; i++) {
      const p = pts[i], q = pts[(i + 1) % 4];
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], m, c);
    }
    const t = pts.map(p => [p[0], y1, p[1]]);
    cuad(t[0], t[1], t[2], t[3], m, ct === undefined ? c : ct);
    if (base) {
      const b = pts.map(p => [p[0], y0, p[1]]);
      cuad(b[0], b[1], b[2], b[3], m, c);
    }
  };
  const bloque = (f, a0, a1, y0, y1, d0, d1, m, c) =>
    prisma([P(f, a0, d1), P(f, a1, d1), P(f, a1, d0), P(f, a0, d0)], y0, y1, m, c, c, true);

  const XI = 0.346;
  const aIzq = d => (XI - 0.3851 * d) / 0.9228;
  const aDer = (d, r) => 55.05 + (r - 0.4234 * d) / 0.9059;
  const alIzq = p => [XI, p[1] - (p[0] - XI) * 0.3039];

  // ---------- MASSING ----------
  const HM = 23.3, HT = 19.6, PB = 3.9;
  const nucleo = (r, y0, y1, c, base) => {
    const b = P(R, 43.3, r);
    prisma([P(F, aIzq(-1.9), -1.9), P(F, aDer(-1.9, r), -1.9), b, alIzq(b)], y0, y1, 'liso', c, TECHO, base);
  };
  nucleo(-3.3, 0, PB, OSC, false);
  nucleo(-1.3, PB, HM, GRIS2, true);
  const trasero = (r, y0, y1, c, base) => {
    const p = P(R, 43.3, r), q = P(R, 58.9, r);
    prisma([alIzq(p), p, q, alIzq(q)], y0, y1, 'liso', c, TECHO, base);
  };
  trasero(-3.3, 0, PB, OSC, false);
  trasero(-1.3, PB, HT, GRIS2, true);

  // ---------- MAIN FACADE: banded metal wings ----------
  const C0 = 22, C1 = 33.5, AE = 52.3;
  const alas = (y0, y1, d, m, c) => {
    prisma([P(F, aIzq(d), d), P(F, C0, d), P(F, C0, -1.9), P(F, aIzq(-1.9), -1.9)], y0, y1, m, c, c, true);
    prisma([P(F, C1, d), P(F, AE, d), P(F, AE, -1.9), P(F, C1, -1.9)], y0, y1, m, c, c, true);
  };
  alas(0, 3, -0.6, 'liso', OSC);
  let y = 3;
  for (let k = 0; k < 5; k++) {
    const v = 4.6 + 3.75 * k;
    alas(y, v, -0.3, 'liso', GRIS);
    alas(v, v + 1.4, -0.6, 'vidrio', VOSC);
    y = v + 1.4;
  }
  alas(y, 23.7, -0.3, 'liso', GRIS);
  for (const [s0, s1] of [[0.7, C0], [C1, AE]]) {
    const n = 12, w = (s1 - s0) / n;
    quad(F, s0, s1, 22.3, 22.36, -0.27, 'liso', 0x8a6462);
    for (let k = 0; k < 5; k++) {
      const v = 4.6 + 3.75 * k;
      for (let i = 1; i < n; i++) quad(F, s0 + i * w - 0.04, s0 + i * w + 0.04, v, v + 1.4, -0.56, 'metal', 0x3d4349);
      if (k) quad(F, s0, s1, v - 1.2, v - 1.15, -0.27, 'liso', 0x8b9095);
    }
    for (let i = 1; i < 4; i++) {
      const a = s0 + (s1 - s0) * i / 4;
      quad(F, a - 0.015, a + 0.015, 21, 23.7, -0.27, 'liso', 0x969ba0);
    }
    for (let i = 0; i < 6; i++) {
      const a = s0 + (s1 - s0) * (i + 0.15) / 6;
      quad(F, a, a + 2.3, 0.9, 2.5, -0.56, 'vidrio', VOSC);
    }
  }
  // Dark corner tower between both facades
  prisma([P(F, AE, -0.3), P(F, aDer(-0.3, -1.3), -0.3), P(F, aDer(-1.9, -1.3), -1.9), P(F, AE, -1.9)], 0, 24.1, 'liso', NEGRO);

  // Recessed glazed centre with blinds
  const w3 = (C1 - C0) / 3;
  quad(F, C0, C1, 0, 23.3, -1.85, 'vidrio', 0x505e64);
  for (let k = 0; k < 6; k++) {
    const b = k === 5 ? 21.7 : 3.2 + 3.7 * k;
    bloque(F, C0, C1, b, b + (k === 5 ? 0.45 : 0.6), -1.9, -1.35, 'metal', k === 5 ? 0x9da3a7 : 0x4a5056);
    if (k < 5) for (let i = 0; i < 3; i++) for (let j = 0; j < 9; j++) {
      const s = b + 0.85 + j * 0.3;
      quad(F, C0 + i * w3 + 0.2, C0 + (i + 1) * w3 - 0.2, s, s + 0.13, -1.79, 'liso', k > 2 ? 0x98a19f : 0x727c7e);
    }
  }
  bloque(F, C0, C1, 23, 23.4, -1.9, -1.3, 'metal', 0x73797e);
  for (let i = 0; i <= 3; i++) {
    const a = Math.min(C1 - 0.2, C0 + i * w3);
    bloque(F, a, a + 0.2, 0, 23.1, -1.9, -1.5, 'metal', 0x555c62);
  }
  // Street door
  bloque(F, C0 + 2.5, C1 - 2.5, 2.75, 3, -1.9, -0.4, 'metal', NEGRO);
  for (let i = 0; i < 4; i++) quad(F, C0 + w3 + 0.35 + i * 0.85, C0 + w3 + 1.1 + i * 0.85, 0.05, 2.6, -1.74, 'vidrio', 0x7b9294);

  // ---------- RIGHT FACADE: glass bays between black fins ----------
  const tramo = (a0, a1, pisos, top, idx) => {
    const L = a1 - a0, ac = a0 + L * 0.77;
    quad(R, a0, ac, PB, top - 1, -1.24, 'vidrio', VERDE);
    quad(R, ac, a1, PB, top - 1, -1.24, 'vidrio', VERDE2);
    quad(R, a0, a1, top - 1, top - 0.1, -1.24, 'liso', 0x6d7375);
    for (let i = 1; i < 6; i++) {
      const a = a0 + L * 0.77 * i / 5;
      bloque(R, a - 0.035, a + 0.035, PB, top - 1, -1.27, -1.15, 'metal', 0x2c3b3c);
    }
    for (let i = 1; i < 4; i++) {
      const a = ac + (a1 - ac) * i / 4;
      quad(R, a - 0.03, a + 0.03, PB, top - 1, -1.18, 'metal', NEGRO);
    }
    for (let k = 0; k <= pisos; k++) {
      const f = PB + 3.6 * k;
      for (const o of [-0.8, -0.45, -0.1, 0.3]) {
        if (f + o < PB || f + o + 0.12 > top - 0.4) continue;
        bloque(R, a0, a1, f + o, f + o + 0.12, -1.3, -0.95, 'metal', NEGRO);
      }
      if (k < pisos) {
        quad(R, a0, a1, f + 0.42, f + 0.8, -1.2, 'vidrio', 0x2b4746);
        quad(R, a0, ac, f + 1.75, f + 1.8, -1.17, 'metal', 0x9fb1ae);
      }
    }
    // Slab edge and light roof visor
    bloque(R, a0, a1, PB - 0.3, PB + 0.1, -1.6, -0.75, 'liso', 0x8e9294);
    bloque(R, a0, a1, top - 0.1, top + 0.15, -1.6, -0.2, 'metal', 0x90959a);
    // Recessed ground floor shopfront
    quad(R, a0, a1, 0.3, 3.4, -3.24, 'vidrio', 0x39494c);
    for (let i = 0; i <= 5; i++) {
      const a = a0 + (L - 0.08) * i / 5;
      quad(R, a, a + 0.08, 0, 3.5, -3.2, 'metal', 0x969b9d);
    }
    quad(R, a0, a1, 2.75, 2.85, -3.19, 'metal', 0x969b9d);
    if (idx === 0) {
      quad(R, a0 + 1, a1 - 0.3, 0.5, 3.3, -3.15, 'liso', 0xbfcbd0);
      quad(R, a0 + 3, a0 + 5, 1.6, 2.4, -3.11, 'liso', 0x7b685f);
      quad(R, a0 + 3.65, a0 + 4.35, 1.7, 2.3, -3.07, 'liso', 0x263c4a);
    }
    if (idx === 3 || idx === 4) quad(R, a0 + 0.4, a0 + 3.4, 0.2, 3.4, -3.14, 'liso', 0xbd4c28);
  };
  const aleta = (a, h) => {
    bloque(R, a, a + 0.7, PB - 0.2, h, -1.6, -0.05, 'liso', NEGRO);
    const p = P(R, a + 0.72, -1.3), q = P(R, a + 0.72, -0.07);
    cuad([p[0], PB, p[1]], [q[0], PB, q[1]], [q[0], h - 1.5, q[1]], [p[0], h - 1.5, p[1]], 'liso', MARRON);
    // Striped ground floor column
    for (let j = 0; j < 7; j++)
      bloque(R, a, a + 0.7, j * 0.53, (j + 1) * 0.53, -1.7, -0.9, j % 2 ? 'ladrillo' : 'liso', j % 2 ? 0xa65a3c : NEGRO);
  };
  for (let i = 0; i < 6; i++) aleta(0.1 + 8.5 * i, 24.4);
  for (let i = 0; i < 5; i++) tramo(0.8 + 8.5 * i, 8.6 + 8.5 * i, 5, 23.2, i);
  tramo(43.35, 50.5, 4, 19.5, 5);
  tramo(51.2, 58.1, 4, 19.5, 6);
  aleta(50.5, 20.5);
  aleta(58.1, 20.5);

  // Open awning windows seen on the second bay
  for (const a of [11.4, 13.1]) {
    const p = P(R, a, -1.2), q = P(R, a + 1.4, -1.2), s = P(R, a + 1.4, -0.6), t = P(R, a, -0.6);
    cuad([p[0], 6.6, p[1]], [q[0], 6.6, q[1]], [s[0], 6.05, s[1]], [t[0], 6.05, t[1]], 'vidrio', 0xc4dcdf);
  }
  // Planters and entrance steps
  for (const [a0, a1] of [[1.2, 8.3], [9.6, 16.8], [26.8, 34], [35.3, 42.3]]) {
    bloque(R, a0, a1, 0, 0.95, -1.7, -0.4, 'concreto', 0x34363a);
    bloque(R, a0 + 0.15, a1 - 0.15, 0.95, 1.3, -1.5, -0.6, 'liso', 0x4d7134);
  }
  for (let j = 0; j < 4; j++) bloque(R, 18.2, 25.6, 0, 0.15 * (j + 1), -3.3, -0.4 - j * 0.4, 'concreto', 0x85868a);
  quad(R, 20, 23.8, 0.6, 3.1, -3.1, 'vidrio', 0x7d9696);
  bloque(R, 19.4, 24.4, 3.1, 3.4, -3.3, -1.7, 'metal', NEGRO);

  // ---------- BACK: same banded language ----------
  for (let k = 0; k < 4; k++) {
    const v = 4.8 + 3.6 * k;
    quad(K, 1.6, 54.6, v, v + 1.5, -0.24, 'vidrio', VOSC);
    for (let i = 1; i < 24; i++) quad(K, 1.6 + i * 2.2, 1.68 + i * 2.2, v, v + 1.5, -0.2, 'metal', 0x596066);
  }
  for (let i = 0; i < 6; i++) quad(K, 4 + i * 8.5, 9 + i * 8.5, 0.8, 3, -0.24, 'vidrio', VOSC);

  // ---------- LEFT SIDE ----------
  for (let k = 0; k < 5; k++) {
    const v = 4.6 + 3.75 * k;
    const n = v + 1.4 < HT ? 8 : 6;
    for (let i = 0; i < n; i++)
      ventana('izq', 3 + i * 7.6, 8.4 + i * 7.6, v, v + 1.4, XI, { vidrio: VOSC, marco: 0x4a5056, nx: 3 });
  }

  // ---------- ROOF ----------
  caja(XI, 0.65, HM, 23.7, 1.4, 48.4, 'liso', GRIS);
  // Curved lantern with slatted canopy behind the glazed centre
  const c = P(F, 27.75, -11.5), N = 28;
  const pt = (i, r, h) => {
    const t = i / N * Math.PI * 2;
    return [c[0] + r * Math.cos(t), h, c[1] + r * Math.sin(t)];
  };
  for (let i = 0; i < N; i++) {
    cuad(pt(i, 8, HM), pt(i + 1, 8, HM), pt(i + 1, 8, 26.4), pt(i, 8, 26.4), 'vidrio', 0xa7aca2);
    cuad(pt(i, 8.06, HM), pt(i + 0.12, 8.06, HM), pt(i + 0.12, 8.06, 26.4), pt(i, 8.06, 26.4), 'metal', BLANCO);
    cuad(pt(i, 8.06, 24.8), pt(i + 1, 8.06, 24.8), pt(i + 1, 8.06, 24.92), pt(i, 8.06, 24.92), 'metal', BLANCO);
    cuad(pt(i, 9.4, 26.1), pt(i + 1, 9.4, 26.1), pt(i + 1, 5, 27.1), pt(i, 5, 27.1), 'metal', 0xb5b3a5);
    cuad(pt(i, 9.4, 25.95), pt(i + 1, 9.4, 25.95), pt(i + 1, 9.4, 26.2), pt(i, 9.4, 26.2), 'metal', BLANCO);
    cuad(pt(i, 5, 27.1), pt(i + 1, 5, 27.1), pt(i + 1, 0.05, 27.5), pt(i, 0.05, 27.5), 'metal', 0xc1c1b8);
    for (let j = 0; j < 2; j++) {
      const s = i + j * 0.5;
      cuad(pt(s, 9.4, 26.17), pt(s + 0.12, 9.4, 26.17), pt(s + 0.12, 5, 27.17), pt(s, 5, 27.17), 'metal', 0x6f706b);
    }
  }
  // Service volumes
  caja(33, 41, HM, 25.3, 36, 43, 'concreto', 0x9a9c9c);
  caja(8, 13, HM, 24.8, 30, 36, 'liso', 0x8f9497);
  for (let i = 0; i < 4; i++) caja(18 + i * 3, 20 + i * 3, HM, 24.5, 40, 42, 'metal', 0xa7abad);
  for (let i = 0; i < 3; i++) caja(20 + i * 5, 23 + i * 5, HT, 20.9, 62, 64.5, 'metal', 0xa7abad);
  // Slim corner mast
  const m = P(F, 51.3, -1.2);
  caja(m[0] - 0.04, m[0] + 0.04, 23.6, 25.6, m[1] - 0.04, m[1] + 0.04, 'metal', 0x777c80);
}
