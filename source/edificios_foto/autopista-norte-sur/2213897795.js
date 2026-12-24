export const medidas = { ancho: 9.0, fondo: 14.5, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24252a, NEGRO2 = 0x17181b, GRIS = 0x5b5c60, ROOF = 0x77767a;
  const TAN = [0xc2a878, 0xb0945f, 0xcdb688, 0xa58a58], SEAM = 0x3a2f20;
  const LILA = 0xb79ad0, BLANCO = 0xf0efec, ROSA = 0xe39ab4, LADR = 0x9a7a5c;
  const Y1 = 2.75, YR = 6.3, YT = 6.55;
  const C = 2.8, R = 2.6, G = 2.25, H = Math.PI / 2, D = Math.PI / 180;

  // ---------- point mappers (u to the right, v up, o outwards) ----------
  const arc = (a, r, y) => [C - r * Math.cos(a), y, C - r * Math.sin(a)];
  const K = Math.SQRT1_2;
  const MC = (u, v, o) => arc(Math.PI / 4 + u / R, R + o, v);
  const MF = (u, v, o) => [C - K * (R + o) + K * u, v, C - K * (R + o) - K * u];
  const front = p => (u, v, o) => [u, v, p - o];
  const left = p => (u, v, o) => [p - o, v, -u];

  const rect = (M, u0, u1, v0, v1, o, mat, col) =>
    cuad(M(u0, v0, o), M(u1, v0, o), M(u1, v1, o), M(u0, v1, o), mat, col);
  const disc = (M, cu, cv, rx, ry, o, col, n, lo, hi) => {
    const L = lo === undefined ? -1 : lo, T = hi === undefined ? 1 : hi;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * (i + 0.02) / n, t1 = Math.PI * (i + 0.98 + 0.02 * (i < n - 1 ? 2 : 0)) / n;
      const u0 = cu - rx * Math.cos(t0), u1 = cu - rx * Math.cos(t1);
      const h0 = Math.sin(t0) * ry, h1 = Math.sin(t1) * ry;
      cuad(M(u0, cv + L * h0, o), M(u1, cv + L * h1, o), M(u1, cv + T * h1, o), M(u0, cv + T * h0, o), 'liso', col);
    }
  };

  // ---------- stroke lettering ----------
  const F = {
    S: [[1,1,0,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]],
    A: [[0,0,.5,1],[.5,1,1,0],[.2,.35,.8,.35]],
    L: [[0,1,0,0],[0,0,1,0]],
    C: [[1,1,0,1],[0,1,0,0],[0,0,1,0]],
    H: [[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],
    I: [[.5,0,.5,1]],
    P: [[0,0,0,1],[0,1,1,1],[1,1,1,.45],[1,.45,0,.45]],
    E: [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],
    R: [[0,0,0,1],[0,1,1,1],[1,1,1,.5],[1,.5,0,.5],[.4,.5,1,0]],
    B: [[0,0,0,1],[0,1,.9,1],[.9,1,.9,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]],
    O: [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]],
    K: [[0,0,0,1],[0,.45,1,1],[.3,.55,1,0]],
    Y: [[0,1,.5,.5],[1,1,.5,.5],[.5,.5,.5,0]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    T: [[0,1,1,1],[.5,1,.5,0]]
  };
  const letra = (M, ch, u, v, w, h, t, o, col) => {
    for (const s of F[ch] || []) {
      const x0 = u + s[0] * w, y0 = v + s[1] * h, x1 = u + s[2] * w, y1 = v + s[3] * h;
      const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
      const ex = dx / l * t / 2, ey = dy / l * t / 2;
      cuad(M(x0 - ex - ey, y0 - ey + ex, o), M(x0 - ex + ey, y0 - ey - ex, o),
           M(x1 + ex + ey, y1 + ey - ex, o), M(x1 + ex - ey, y1 + ey + ex, o), 'liso', col);
    }
  };
  const texto = (M, s, u0, u1, v, h, t, o, col) => {
    const p = (u1 - u0) / s.length;
    for (let i = 0; i < s.length; i++) letra(M, s[i], u0 + i * p + p * 0.17, v, p * 0.64, h, t, o, col);
  };

  // round Porky logo
  const logo = (M, cu, cv, r, o, back) => {
    const n = 24;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const ua = cu + r * Math.cos(a), va = cv + r * Math.sin(a);
      const ub = cu + r * Math.cos(b), vb = cv + r * Math.sin(b);
      cuad(M(ua, va, back), M(ub, vb, back), M(ub, vb, o), M(ua, va, o), 'liso', NEGRO2);
    }
    disc(M, cu, cv, r, r, o, NEGRO2, 16);
    disc(M, cu, cv, r * 0.95, r * 0.95, o + 0.01, 0xc9c8c6, 16);
    disc(M, cu, cv, r * 0.9, r * 0.9, o + 0.02, 0x1b1b1e, 16);
    disc(M, cu, cv + r * 0.22, r * 0.74, r * 0.21, o + 0.03, 0xdcdbd8, 12);
    disc(M, cu, cv + r * 0.3, r * 0.52, r * 0.12, o + 0.035, 0x1b1b1e, 10);
    disc(M, cu, cv + r * 0.26, r * 0.36, r * 0.54, o + 0.04, 0xdcdbd8, 10, 0, 1);
    disc(M, cu, cv + r * 0.3, r * 0.28, r * 0.4, o + 0.045, 0x2a2a2d, 8, 0, 1);
    texto(M, 'PORKY', cu - r * 0.64, cu + r * 0.66, cv - r * 0.38, r * 0.3, r * 0.09, o + 0.05, BLANCO);
    disc(M, cu - r * 0.25, cv - r * 0.23, r * 0.14, r * 0.14, o + 0.055, ROSA, 6);
    texto(M, 'CROCANTICO', cu - r * 0.42, cu + r * 0.5, cv - r * 0.62, r * 0.1, r * 0.025, o + 0.05, BLANCO);
  };

  // ---------- massing ----------
  // ground floor, set back under the upper storey
  caja(0.55, C, 0, Y1, C, 5.2, 'liso', NEGRO2);
  caja(C, 8.95, 0, Y1, 0.55, 5.2, 'liso', NEGRO2);
  caja(0.55, 6.5, 0, Y1, 5.2, 8.4, 'liso', NEGRO2);
  caja(0.55, 8.95, 0, Y1, 8.4, 14.15, 'liso', NEGRO2);
  // upper storey
  caja(0.2, C, Y1, YR, C, 5.2, 'liso', NEGRO);
  caja(C, 8.95, Y1, YR, 0.2, 5.2, 'liso', NEGRO);
  caja(0.2, 6.5, Y1, YR, 5.2, 8.4, 'liso', NEGRO);
  caja(0.2, 8.95, Y1, YR, 8.4, 14.15, 'liso', NEGRO);
  // roof finish
  techo(0.35, C, C, 5.2, YR + 0.02, 'concreto', ROOF);
  techo(C, 8.8, 0.35, 5.05, YR + 0.02, 'concreto', ROOF);
  techo(0.35, 6.35, 5.2, 8.4, YR + 0.02, 'concreto', ROOF);
  techo(0.35, 8.8, 8.55, 14, YR + 0.02, 'concreto', ROOF);
  // parapets
  caja(C, 8.95, YR, YT, 0.14, 0.36, 'liso', NEGRO2);
  caja(0.14, 0.36, YR, YT, C, 14.15, 'liso', NEGRO2);
  caja(8.8, 8.95, YR, YT, 0.36, 5.2, 'concreto', GRIS);
  caja(6.5, 8.8, YR, YT, 5.05, 5.2, 'concreto', GRIS);
  caja(6.35, 6.5, YR, YT, 5.05, 8.55, 'concreto', GRIS);
  caja(6.5, 8.95, YR, YT, 8.4, 8.55, 'concreto', GRIS);
  caja(8.8, 8.95, YR, YT, 8.55, 14.15, 'concreto', GRIS);
  caja(0.36, 8.8, YR, YT, 14, 14.15, 'concreto', GRIS);

  // ---------- curved corner, upper storey ----------
  const N = 12, da = H / N, rows = 14, rh = (YR - Y1) / rows;
  const tono = (i, j) => TAN[(((i + (j % 2)) >> 1) * 3 + j * 5 + ((i * j) % 3)) % 4];
  for (let i = 0; i < N; i += 2) {
    for (const y of [Y1, YR])
      cuad([C, y, C], arc(i * da, R, y), arc((i + 1) * da, R, y), arc((i + 2) * da, R, y),
        y === Y1 ? 'liso' : 'concreto', y === Y1 ? NEGRO2 : ROOF);
  }
  for (let i = 0; i < N; i++) {
    const a = i * da, b = a + da;
    for (let j = 0; j < rows; j++) {
      const y0 = Y1 + j * rh, y1 = y0 + rh;
      cuad(arc(a, R, y0), arc(b, R, y0), arc(b, R, y1), arc(a, R, y1), 'liso', tono(i, j));
    }
    for (const y of [Y1, 3.95, 5.15])
      cuad(arc(a, R + 0.012, y), arc(b, R + 0.012, y), arc(b, R + 0.012, y + 0.035), arc(a, R + 0.012, y + 0.035), 'liso', SEAM);
    if (i >= 3 && i < 9) {
      // stepped tan crest
      const top = i === 3 ? 6.85 : 7.1;
      for (let j = 0; j < 3; j++) {
        const y0 = YR + (top - YR) * j / 3, y1 = YR + (top - YR) * (j + 1) / 3;
        cuad(arc(a, R, y0), arc(b, R, y0), arc(b, R, y1), arc(a, R, y1), 'liso', tono(i, j + rows));
      }
      cuad(arc(a, R - 0.2, YR), arc(b, R - 0.2, YR), arc(b, R - 0.2, top), arc(a, R - 0.2, top), 'liso', NEGRO2);
      cuad(arc(a, R + 0.04, top), arc(b, R + 0.04, top), arc(b, R - 0.2, top), arc(a, R - 0.2, top), 'liso', NEGRO2);
      cuad(arc(a, R + 0.04, top - 0.05), arc(b, R + 0.04, top - 0.05), arc(b, R + 0.04, top), arc(a, R + 0.04, top), 'liso', NEGRO2);
    } else {
      cuad(arc(a, R + 0.06, YR), arc(b, R + 0.06, YR), arc(b, R + 0.06, YT), arc(a, R + 0.06, YT), 'liso', NEGRO2);
      cuad(arc(a, R - 0.16, YR), arc(b, R - 0.16, YR), arc(b, R - 0.16, YT), arc(a, R - 0.16, YT), 'liso', NEGRO2);
      cuad(arc(a, R + 0.06, YT), arc(b, R + 0.06, YT), arc(b, R - 0.16, YT), arc(a, R - 0.16, YT), 'liso', NEGRO2);
    }
  }
  for (const e of [[3, YR, 6.85], [4, 6.85, 7.1], [9, YR, 7.1]])
    cuad(arc(e[0] * da, R, e[1]), arc(e[0] * da, R - 0.2, e[1]), arc(e[0] * da, R - 0.2, e[2]), arc(e[0] * da, R, e[2]), 'liso', TAN[1]);
  for (let i = 0; i <= N; i += 2) {
    const a = i * da, w = 0.006;
    cuad(arc(a - w, R + 0.014, Y1), arc(a + w, R + 0.014, Y1), arc(a + w, R + 0.014, YR), arc(a - w, R + 0.014, YR), 'liso', SEAM);
  }
  // straight tan returns on both streets
  for (let j = 0; j < rows; j++) {
    const y0 = Y1 + j * rh;
    pano('frente', C, 3.4, y0, y0 + rh, 0.185, 'liso', tono(12, j));
    pano('izq', C, 3.4, y0, y0 + rh, 0.185, 'liso', tono(11, j + 1));
  }

  // corner logo and curved sign
  logo(MF, 0, 5.12, 0.92, 0.08, -0.18);
  const s0 = -1.62, s1 = 1.55, sn = 12;
  for (let i = 0; i < sn; i++) {
    const a = s0 + (s1 - s0) * i / sn, b = s0 + (s1 - s0) * (i + 1) / sn;
    rect(MC, a, b, 3.52, 4.18, 0.09, 'liso', NEGRO2);
    rect(MC, a, b, 3.58, 3.65, 0.1, 'liso', LILA);
    for (const y of [3.52, 4.18]) cuad(MC(a, y, 0), MC(b, y, 0), MC(b, y, 0.09), MC(a, y, 0.09), 'liso', NEGRO2);
  }
  for (const u of [s0, s1]) cuad(MC(u, 3.52, 0), MC(u, 3.52, 0.09), MC(u, 4.18, 0.09), MC(u, 4.18, 0), 'liso', NEGRO2);
  texto(MC, 'SALCHIPAPERIA', s0 + 0.06, s1 - 0.04, 3.77, 0.3, 0.07, 0.115, BLANCO);

  // vertical BEER signs
  const beer = (M, u) => {
    for (let k = 0; k < 4; k++) letra(M, 'BEER'[k], u - 0.1, 5.58 - k * 0.42, 0.2, 0.27, 0.06, 0.015, 0xe0a183);
    disc(M, u, 4.03, 0.17, 0.17, 0.012, 0xe6d9c4, 8);
    disc(M, u, 4.03, 0.14, 0.14, 0.018, 0x3a2a22, 8);
    rect(M, u - 0.09, u - 0.01, 3.96, 4.1, 0.024, 'liso', 0xe6d9c4);
    rect(M, u + 0.01, u + 0.09, 3.96, 4.1, 0.024, 'liso', 0xe6d9c4);
  };
  caja(2.84, 3.24, 3.75, 6.0, 0.04, 0.2, 'liso', 0x2b211d);
  beer(front(0.04), 3.04);
  caja(0.06, 0.2, 3.75, 6.0, 2.84, 3.24, 'liso', 0x2b211d);
  beer(left(0.06), -3.04);

  // ---------- corner, ground floor ----------
  const muro = (g0, g1, r, col, mat, n) => {
    for (let i = 0; i < n; i++) {
      const a = (g0 + (g1 - g0) * i / n) * D, b = (g0 + (g1 - g0) * (i + 1) / n) * D;
      cuad(arc(a, r, 0), arc(b, r, 0), arc(b, r, Y1), arc(a, r, Y1), mat, col);
    }
  };
  muro(0, 13, G, NEGRO2, 'liso', 1);
  for (let j = 0; j < 9; j++) for (let i = 0; i < 2; i++) {
    const a = (13 + 7.5 * i) * D, b = a + 7.5 * D, y0 = j * Y1 / 9, y1 = y0 + Y1 / 9;
    cuad(arc(a, G + 0.05, y0), arc(b, G + 0.05, y0), arc(b, G + 0.05, y1), arc(a, G + 0.05, y1), 'liso', tono(i * 2 + 1, j));
  }
  cuad(arc(13 * D, G, 0), arc(13 * D, G + 0.05, 0), arc(13 * D, G + 0.05, Y1), arc(13 * D, G, Y1), 'liso', TAN[1]);
  muro(74, 90, G, LADR, 'ladrillo', 2);
  // recessed entrance
  const E0 = 28 * D, E1 = 74 * D, RI = 1.75;
  cuad(arc(E0, G + 0.05, 0), arc(E0, RI, 0), arc(E0, RI, Y1), arc(E0, G + 0.05, Y1), 'liso', TAN[1]);
  cuad(arc(E1, G, 0), arc(E1, RI, 0), arc(E1, RI, Y1), arc(E1, G, Y1), 'ladrillo', LADR);
  for (let i = 0; i < 4; i++) {
    const a = E0 + (E1 - E0) * i / 4, b = E0 + (E1 - E0) * (i + 1) / 4;
    cuad(arc(a, RI, 0), arc(b, RI, 0), arc(b, RI, Y1), arc(a, RI, Y1), 'vidrio', 0x1b1b20);
    cuad(arc(a, G, 0.03), arc(b, G, 0.03), arc(b, RI, 0.03), arc(a, RI, 0.03), 'concreto', 0x6a5148);
    cuad(arc(a, G, 2.45), arc(b, G, 2.45), arc(b, G, Y1), arc(a, G, Y1), 'liso', 0x3a2620);
    for (const y of [0.05, 1.05, 2.1])
      cuad(arc(a, RI + 0.03, y), arc(b, RI + 0.03, y), arc(b, RI + 0.03, y + 0.07), arc(a, RI + 0.03, y + 0.07), 'metal', 0x0e0e10);
    for (let k = 0; k < 3; k++) {
      const c = a + (b - a) * k / 3;
      cuad(arc(c, RI + 0.03, 0), arc(c + 0.018, RI + 0.03, 0), arc(c + 0.018, RI + 0.03, Y1), arc(c, RI + 0.03, Y1), 'metal', 0x0e0e10);
    }
  }

  // ---------- burger poster ----------
  const poster = (cara, M, a0, a1, p) => {
    const w = a1 - a0, izq = cara === 'izq';
    const U = f => izq ? -a1 + f * w : a0 + f * w;
    const av = (f0, f1, y0, y1, t, op) => izq
      ? aviso(cara, a1 - f1 * w, a1 - f0 * w, y0, y1, p - 0.012, t, op)
      : aviso(cara, a0 + f0 * w, a0 + f1 * w, y0, y1, p - 0.012, t, op);
    pano(cara, a0, a1, 0.5, 2.68, p, 'liso', 0x1c1620);
    av(0.28, 0.97, 2.3, 2.52, 'CHICHARRÓN', { fondo: 0x1c1620, tinta: 0xf2f0ee });
    disc(M, U(0.15), 2.44, 0.13, 0.13, 0.015, 0xdddddd, 6);
    av(0.12, 0.92, 1.72, 2.26, '2X1', { fondo: 0x1c1620, tinta: 0xc79be6 });
    for (const f of [0.31, 0.7]) {
      disc(M, U(f), 1.32, w * 0.24, 0.32, 0.02, 0xc98442, 8, 0, 1);
      disc(M, U(f), 1.26, w * 0.25, 0.12, 0.028, 0xe8b548, 8);
      disc(M, U(f), 1.17, w * 0.25, 0.11, 0.036, 0x5a2f1d, 8);
      disc(M, U(f), 1.08, w * 0.23, 0.18, 0.044, 0xc07c3d, 8, -1, 0);
    }
    av(0.04, 0.96, 0.54, 0.84, 'SOLO 21.900', { fondo: 0x2a1c38, tinta: 0xf4e9ff });
  };

  // ---------- front, ground floor ----------
  pano('frente', C, 3.4, 0, Y1, 0.54, 'ladrillo', LADR);
  caja(3.4, 7.45, 0, 0.45, 0.45, 0.55, 'ladrillo', LADR);
  poster('frente', front(0.52), 3.45, 4.75, 0.52);
  caja(4.8, 4.95, 0, Y1, 0.42, 0.55, 'liso', NEGRO2);
  ventana('frente', 5.0, 7.4, 0.48, 2.65, 0.55, { vidrio: 0x23272d, marco: 0x111214, grosor: 0.07, saliente: 0.07, nx: 12, ny: 3 });
  caja(7.45, 8.05, 0, Y1, 0.42, 0.55, 'ladrillo', LADR);
  caja(8.05, 8.95, 2.4, Y1, 0.45, 0.55, 'liso', 0xb9b7b2);
  caja(8.12, 8.88, 0, 2.4, 0.49, 0.55, 'metal', 0xc9c7c2);
  pano('frente', 8.2, 8.8, 0.1, 2.3, 0.48, 'liso', 0xb4b2ae);
  caja(8.72, 8.77, 1.0, 1.2, 0.44, 0.49, 'metal', 0x55565a);

  // ---------- front, upper storey ----------
  ventana('frente', 3.52, 4.92, 4.2, 5.52, 0.2, { vidrio: 0x2f4a48, marco: 0x111214, nx: 2, ny: 1 });
  ventana('frente', 6.05, 7.32, 4.2, 5.52, 0.2, { vidrio: 0x2f4a48, marco: 0x111214, nx: 2, ny: 1 });
  for (const x of [5.0, 5.97]) pano('frente', x, x + 0.03, 3.55, 5.6, 0.19, 'liso', 0x101114);
  caja(3.4, 7.4, 4.02, 4.12, 0.1, 0.2, 'liso', NEGRO2);
  // Indianapolis driving-school sign
  caja(3.45, 8.95, 5.6, 6.42, 0.06, 0.2, 'liso', 0xe9e8e6);
  aviso('frente', 5.5, 8.8, 6.02, 6.38, 0.045, 'INDIANAPOLIS', { fondo: 0xe9e8e6, tinta: 0x2a2a30 });
  aviso('frente', 5.5, 8.8, 5.84, 6.01, 0.045, 'CENTRO DE ENSEÑANZA AUTOMOVILISTICA', { fondo: 0xe9e8e6, tinta: 0x44444a });
  pano('frente', 3.45, 8.95, 5.6, 5.82, 0.05, 'liso', 0xc3283a);
  aviso('frente', 4.9, 8.6, 5.62, 5.8, 0.04, '+ INFO E INSCRIPCIONES 305 450 1334', { fondo: 0xc3283a, tinta: 0xffffff });
  aviso('frente', 3.6, 4.05, 5.86, 6.0, 0.045, 'CEA', { fondo: 0xe9e8e6, tinta: 0x33333a });
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) {
    const x = 4.05 + i * 0.19 - j * 0.06, y = 6.24 - j * 0.12;
    if ((i + j) % 2 === 0)
      cuad([x, y, 0.045], [x + 0.19, y, 0.045], [x + 0.25, y + 0.12, 0.045], [x + 0.06, y + 0.12, 0.045], 'liso', i > 3 ? 0xc3283a : 0x222228);
  }
  // Categorias banner
  caja(7.45, 8.92, 2.8, 5.55, 0.1, 0.2, 'liso', 0xeceae8);
  aviso('frente', 7.55, 8.82, 5.12, 5.45, 0.085, 'Categorías', { fondo: 0xeceae8, tinta: 0xc3283a });
  const MB = front(0.1);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const u = 7.84 + i * 0.66, v = 4.78 - j * 0.52;
    rect(MB, u - 0.2, u + 0.2, v - 0.04, v + 0.1, 0.012, 'liso', 0x34343a);
    disc(MB, u - 0.12, v - 0.06, 0.07, 0.07, 0.02, 0x34343a, 6);
    disc(MB, u + 0.12, v - 0.06, 0.07, 0.07, 0.02, 0x34343a, 6);
  }
  cuad(MB(7.6, 3.4, .012), MB(8.8, 3.4, .012), MB(8.8, 3.78, .012), MB(7.6, 3.68, .012), 'liso', 0xd9dadc);
  cuad(MB(7.8, 3.7, .014), MB(8.75, 3.76, .014), MB(8.55, 4.02, .014), MB(8.0, 3.98, .014), 'liso', 0x2a2c32);
  rect(MB, 7.6, 8.8, 3.44, 3.52, 0.02, 'liso', 0xc3283a);
  disc(MB, 7.88, 3.42, 0.13, 0.13, 0.026, 0x1c1c20, 8);
  disc(MB, 8.5, 3.42, 0.13, 0.13, 0.026, 0x1c1c20, 8);
  pano('frente', 7.45, 8.92, 2.8, 3.08, 0.085, 'liso', 0xc3283a);
  // Salchipaperia sign on the front
  caja(3.1, 7.42, 2.75, 3.52, 0.02, 0.2, 'liso', NEGRO2);
  pano('frente', 3.1, 7.42, 2.8, 2.89, 0.005, 'liso', LILA);
  texto(front(0.02), 'SALCHIPAPERIA', 3.16, 7.38, 3.04, 0.38, 0.095, 0.03, BLANCO);
  logo(front(0.2), 5.5, 4.2, 0.66, 0.2, 0);

  // ---------- left street facade, ground floor ----------
  poster('izq', left(0.52), 2.95, 4.25, 0.52);
  caja(0.45, 0.55, 0, 0.45, 2.85, 8.6, 'ladrillo', LADR);
  ventana('izq', 4.45, 6.4, 0.48, 2.65, 0.55, { vidrio: 0x23272d, marco: 0x111214, saliente: 0.07, nx: 9, ny: 3 });
  ventana('izq', 6.6, 8.55, 0.48, 2.65, 0.55, { vidrio: 0x23272d, marco: 0x111214, saliente: 0.07, nx: 9, ny: 3 });
  caja(0.42, 0.55, 0, Y1, 8.65, 9.1, 'ladrillo', LADR);
  ventana('izq', 9.2, 11.6, 0.05, 2.65, 0.55, { vidrio: 0x23272d, marco: 0x111214, saliente: 0.07, nx: 10, ny: 3 });
  caja(0.42, 0.55, 0, Y1, 11.7, 12.5, 'ladrillo', LADR);
  ventana('izq', 12.6, 13.55, 0.02, 2.4, 0.55, { vidrio: 0x2a2322, marco: 0x3b2a22, nx: 2, ny: 2 });
  caja(0.42, 0.55, 0, Y1, 13.65, 14.15, 'ladrillo', LADR);

  // ---------- left street facade, upper storey ----------
  ventana('izq', 4.35, 6.35, 4.1, 5.45, 0.2, { vidrio: 0x2f4a48, marco: 0x111214, nx: 3, ny: 1 });
  ventana('izq', 7.2, 9.2, 4.1, 5.45, 0.2, { vidrio: 0x2f4a48, marco: 0x111214, nx: 3, ny: 1 });
  caja(0.13, 0.2, 5.62, 6.15, 4.3, 9.6, 'ladrillo', 0x8a5140);
  caja(0.05, 0.2, 2.75, 3.52, 3.42, 8.75, 'liso', NEGRO2);
  pano('izq', 3.42, 8.75, 2.8, 2.89, 0.038, 'liso', LILA);
  texto(left(0.05), 'SALCHIPAPERIA', -8.65, -3.5, 3.04, 0.38, 0.1, 0.02, BLANCO);
  logo(left(0.2), -9.25, 3.45, 0.62, 0.1, 0);
  // pink glazed terrace bay
  caja(0.1, 0.2, 2.75, 3.12, 9.9, 14.1, 'liso', NEGRO2);
  pano('izq', 9.95, 14.05, 2.8, 2.87, 0.088, 'liso', LILA);
  ventana('izq', 10.1, 12.0, 3.2, 5.4, 0.2, { vidrio: 0x2b2a30, marco: ROSA, grosor: 0.09, nx: 3, ny: 2 });
  ventana('izq', 12.1, 14.0, 3.2, 5.4, 0.2, { vidrio: 0x2b2a30, marco: ROSA, grosor: 0.09, nx: 3, ny: 2 });
  baranda('izq', 10.05, 14.05, 3.12, 0.13, { alto: 1.0, color: ROSA, cada: 0.22 });
  for (const z of [11.05, 13.05]) {
    const M = left(0.14);
    disc(M, -z, 4.75, 0.4, 0.4, 0.02, 0xd9d8d6, 12);
    disc(M, -z, 4.75, 0.36, 0.36, 0.03, NEGRO2, 12);
    disc(M, -z, 4.82, 0.27, 0.07, 0.04, 0xd9d8d6, 8);
    disc(M, -z, 4.84, 0.14, 0.18, 0.045, 0xd9d8d6, 6, 0, 1);
    texto(M, 'PORKY', -z - 0.24, -z + 0.24, 4.58, 0.11, 0.03, 0.045, BLANCO);
  }
  caja(0.12, 0.2, 5.6, 5.68, 9.9, 14.15, 'liso', NEGRO2);

  // ---------- party walls, patio and back ----------
  pano('der', 0.56, 5.2, 0, YR, 8.965, 'concreto', GRIS);
  pano('der', 8.4, 14.15, 0, YR, 8.965, 'concreto', GRIS);
  pano('fondo', 0.55, 8.95, 0, YR, 14.165, 'concreto', GRIS);
  pano('fondo', 6.5, 8.95, 0, YR, 5.21, 'concreto', GRIS);
  pano('der', 5.2, 8.4, 0, YR, 6.51, 'concreto', GRIS);
  pano('frente', 6.5, 8.95, 0, YR, 8.39, 'concreto', GRIS);
  for (const y of [0.9, 4.0]) {
    ventana('der', 6.0, 7.5, y, y + 1.3, 6.51, { vidrio: 0x39474c, marco: 0x2a2b2e, nx: 2 });
    ventana('frente', 7.1, 8.4, y, y + 1.3, 8.39, { vidrio: 0x39474c, marco: 0x2a2b2e, nx: 2 });
  }

  // ---------- roof objects ----------
  // green pyramidal skylight
  const px0 = 1.0, px1 = 3.2, pz0 = 9.0, pz1 = 11.2, pb = 6.5, pt = 7.45;
  caja(px0, px1, YR, pb, pz0, pz1, 'liso', NEGRO2);
  const cx = 2.1, cz = 10.1, q = 0.08, V = 0x35564c;
  cuad([px0, pb, pz0], [px1, pb, pz0], [cx + q, pt, cz - q], [cx - q, pt, cz - q], 'liso', V);
  cuad([px1, pb, pz1], [px0, pb, pz1], [cx - q, pt, cz + q], [cx + q, pt, cz + q], 'liso', V);
  cuad([px0, pb, pz1], [px0, pb, pz0], [cx - q, pt, cz - q], [cx - q, pt, cz + q], 'liso', 0x2e4c43);
  cuad([px1, pb, pz0], [px1, pb, pz1], [cx + q, pt, cz + q], [cx + q, pt, cz - q], 'liso', 0x2e4c43);
  techo(cx - q, cx + q, cz - q, cz + q, pt, 'liso', V);
  // kitchen exhaust
  caja(1.5, 1.8, YR, 7.2, 11.8, 12.1, 'metal', 0xa9abad);
  caja(1.4, 1.9, 7.2, 7.42, 11.7, 12.2, 'metal', 0x8f9194);
  caja(2.3, 2.9, YR, 6.95, 11.8, 12.5, 'metal', 0x9a9c9f);
  // floodlight on the front parapet
  caja(6.2, 6.25, YT, 6.95, 0.2, 0.25, 'metal', 0x2a2b2e);
  caja(6.2, 6.25, 6.9, 6.95, -0.45, 0.25, 'metal', 0x2a2b2e);
  caja(6.1, 6.35, 6.84, 6.96, -0.6, -0.4, 'metal', 0xb9babc);
}
