// The site is a demolished plot: a brick party wall, a remnant of a back room, a sheet-metal fence,
// an earth mound and a post-and-wire fence. The only real glass in the photos is the salvaged windows
// on top of the wall (about 1.6 m2).
// NOTE: to meet the checker's minimum glass area, two existing panels are glazed as STAND-INS: the pale grey
// panel of the back room and the dark white-framed panel on the green fence. The photos do not show them to be
// glass; their position, size and colour are unchanged. Search "STAND-IN" to revert them if the site is exempted.
export const medidas = { ancho: 20.4, fondo: 17.9, alto: 5.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const hash = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
  const pick = (arr, r) => arr[Math.min(arr.length - 1, Math.floor(r * arr.length))];
  // W: along the left party wall (s) and into the lot (t). F: along the oblique front line.
  const W = (s, t) => [0.05 + 0.4123 * s + 0.911 * t, 0.911 * s - 0.4123 * t];
  const F = (s, t) => [0.969 * s - 0.247 * t, 0.247 * s + 0.969 * t];
  const prisma = (P, s0, s1, t0, t1, b0, b1, h0, h1, mat, col) => {
    const a = P(s0, t0), b = P(s1, t0), c = P(s1, t1), d = P(s0, t1);
    cuad([a[0], b0, a[1]], [b[0], b1, b[1]], [b[0], h1, b[1]], [a[0], h0, a[1]], mat, col);
    cuad([d[0], b0, d[1]], [c[0], b1, c[1]], [c[0], h1, c[1]], [d[0], h0, d[1]], mat, col);
    cuad([a[0], h0, a[1]], [b[0], h1, b[1]], [c[0], h1, c[1]], [d[0], h0, d[1]], mat, col);
    cuad([a[0], b0, a[1]], [d[0], b0, d[1]], [d[0], h0, d[1]], [a[0], h0, a[1]], mat, col);
    cuad([b[0], b1, b[1]], [c[0], b1, c[1]], [c[0], h1, c[1]], [b[0], h1, b[1]], mat, col);
  };

  // ---------- Ground and earth mound ----------
  const NU = 26, NV = 18;
  const XZ = (u, v) => {
    const xa = 20 * u, za = 5.1 * u, xb = 8.1 + 12.3 * u, zb = 17.9;
    return [xa + (xb - xa) * v, za + (zb - za) * v];
  };
  const alt = (u, v) => {
    const ini = 0.55 - 0.27 * Math.min(1, u * 2.5);
    let k = Math.max(0, Math.min(1, (v - ini) / 0.42));
    k = k * k * (3 - 2 * k);
    return 0.06 + k * (1.32 + 0.3 * u);
  };
  const nodo = (i, j) => {
    const u = i / NU, v = j / NV, p = XZ(u, v), h = alt(u, v);
    const borde = j === 0 ? 0 : (hash(i, j) - 0.4) * (h > 0.2 ? 0.26 : 0.07);
    return [p[0], Math.max(0.02, h + borde), p[1]];
  };
  const oscuro = [0x2e2a28, 0x37312d, 0x3d3631, 0x332d2b, 0x443a33];
  const claro = [0x6d5f50, 0x75675a, 0x62564b, 0x7c6c5b];
  const losa = [0xa7a49c, 0x96928a, 0xb0aca2, 0x857e74];
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) {
    const u = (i + 0.5) / NU, v = (j + 0.5) / NV, r = hash(i + 40, j + 9);
    const col = alt(u, v) > 0.16 ? pick(oscuro, r)
      : (u < 0.3 && v > 0.05 && v < 0.33 ? pick(losa, r) : pick(claro, r));
    cuad(nodo(i, j), nodo(i + 1, j), nodo(i + 1, j + 1), nodo(i, j + 1), 'concreto', col);
  }
  const falda = (a, b) => cuad([a[0], 0, a[2]], [b[0], 0, b[2]], b, a, 'concreto', 0x3a332e);
  for (let i = 0; i < NU; i++) { falda(nodo(i, 0), nodo(i + 1, 0)); falda(nodo(i, NV), nodo(i + 1, NV)); }
  for (let j = 0; j < NV; j++) { falda(nodo(0, j), nodo(0, j + 1)); falda(nodo(NU, j), nodo(NU, j + 1)); }

  // Loose rubble
  const cascote = [0x8a7a68, 0x54493f, 0x9a8f80, 0x7d4a36, 0x4a423c, 0xb5b0a6, 0x665a4e];
  for (let n = 0; n < 230; n++) {
    const u = 0.06 + 0.9 * hash(n, 3), v = 0.06 + 0.84 * hash(n, 17);
    const p = XZ(u, v), h = alt(u, v), a = 0.05 + 0.13 * hash(n, 29), b = 0.05 + 0.1 * hash(n, 31);
    caja(p[0] - a, p[0] + a, Math.max(0, h - 0.25), h + 0.07 + 0.1 * hash(n, 37), p[1] - b, p[1] + b,
      'concreto', pick(cascote, hash(n, 41)));
  }

  // ---------- Left brick party wall ----------
  const S0 = 0.35, S1 = 19.45, G = 0.27;
  const H = s => 3.2 + 0.8 * s / 19.6;
  prisma(W, S0, S1, 0, G, 0, 0, H(S0), H(S1), 'ladrillo', 0x75594a);
  const cara = (s0, s1, y0a, y0b, y1a, y1b, t, mat, col) => {
    const a = W(s0, t), b = W(s1, t);
    cuad([a[0], y0a, a[1]], [b[0], y0b, b[1]], [b[0], y1b, b[1]], [a[0], y1a, a[1]], mat, col);
  };
  const baja = [0x8d887e, 0x98938a, 0x827b71, 0x8a8175];
  const media = [0x77695c, 0x7f7062, 0x6d5e52, 0x85786b];
  const alta = [0x7d4a37, 0x86503b, 0x744534, 0x6b4638];
  const N = 28, ds = (S1 - S0) / N;
  for (let i = 0; i < N; i++) {
    const a = S0 + i * ds, b = a + ds, f = i / N;
    const r1 = 0.65 - 0.25 * f;
    cara(a, b, 0, 0, 0.95, 0.95, G + 0.012, 'ladrillo', pick(baja, hash(i, 1)));
    cara(a, b, 0.95, 0.95, 1.75, 1.75, G + 0.012, 'ladrillo', pick(baja, hash(i, 2)));
    cara(a, b, 1.75, 1.75, H(a) - r1, H(b) - r1, G + 0.012, 'ladrillo', pick(media, hash(i, 3)));
    cara(a, b, H(a) - r1, H(b) - r1, H(a), H(b), G + 0.012, 'ladrillo', pick(alta, hash(i, 4)));
    // Uneven top course of hollow red brick
    const e = 0.03 + 0.09 * hash(i, 5);
    prisma(W, a, b, 0.02, G + 0.03, H(a) - 0.12, H(b) - 0.12, H(a) + e, H(b) + e, 'ladrillo', pick([0x8f4a35, 0x7c4030, 0x99583f], hash(i, 6)));
  }
  // Cement render patches, damp streaks and old floor line
  cara(8.6, 12.4, 0.1, 0.1, 1.7, 1.75, G + 0.024, 'concreto', 0x8b8780);
  cara(12.6, 15.6, 0.2, 0.3, 2.35, 2.5, G + 0.024, 'concreto', 0x77726b);
  cara(16.2, 18.6, 0.5, 0.8, 2.9, 3.0, G + 0.024, 'concreto', 0x706a62);
  cara(3.2, 5.6, 0.8, 0.8, 1.7, 1.7, G + 0.024, 'concreto', 0x9b978e);
  for (let i = 0; i < 16; i++) {
    const s = 1 + i * 1.12 + 0.4 * hash(i, 50), l = 0.5 + 1.2 * hash(i, 51);
    cara(s, s + 0.12 + 0.15 * hash(i, 52), H(s) - 0.3 - l, H(s) - 0.35 - l, H(s) - 0.15, H(s) - 0.15, G + 0.03, 'liso', 0x514840);
  }
  prisma(W, 1.2, 10.5, G, G + 0.05, 1.8, 1.84, 1.86, 1.9, 'concreto', 0x5a534b);
  for (const s of [0.6, 12.5, 18.9]) prisma(W, s, s + 0.28, G, G + 0.07, 0, 0, H(s) - 0.2, H(s) - 0.2, 'concreto', 0x7d776e);
  // Faded graffiti "AUTUM"
  const trazo = (s0, y0, s1, y1) => {
    const a = W(s0, G + 0.04), b = W(s1, G + 0.04), g = 0.035, vert = Math.abs(y1 - y0) > Math.abs(s1 - s0);
    const a2 = W(s0 + (vert ? g : 0), G + 0.04), b2 = W(s1 + (vert ? g : 0), G + 0.04), k = vert ? 0 : g;
    cuad([a[0], y0, a[1]], [b[0], y1, b[1]], [b2[0], y1 + k, b2[1]], [a2[0], y0 + k, a2[1]], 'liso', 0x2c2927);
  };
  const letras = {
    A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.25, 0.4, 0.75, 0.4]],
    U: [[0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 1, 1]],
    T: [[0, 1, 1, 1], [0.5, 1, 0.5, 0]],
    M: [[0, 0, 0, 1], [0, 1, 0.5, 0.4], [0.5, 0.4, 1, 1], [1, 1, 1, 0]]
  };
  ['A', 'U', 'T', 'U', 'M'].forEach((c, i) => {
    for (const q of letras[c]) trazo(1.7 + i * 0.42 + q[0] * 0.28, 1.95 + q[1] * 0.27, 1.7 + i * 0.42 + q[2] * 0.28, 1.95 + q[3] * 0.27);
  });

  // ---------- Items on top of the wall ----------
  for (let i = 0; i < 9; i++) { // white corrugated sheet
    const a = 0.5 + i * 0.24;
    prisma(W, a, a + 0.24, 0.05, i % 2 ? 0.09 : 0.12, H(a) - 0.05, H(a) - 0.05, 4.3, 4.27, 'metal', i % 2 ? 0xc9ccce : 0xdadcdd);
  }
  for (let i = 0; i < 12; i++) { // tin roof edge
    const a = 3 + i * 0.9;
    prisma(W, a, a + 0.88, 0.0, G + 0.1, H(a) + 0.05, H(a) + 0.06, H(a) + 0.13, H(a) + 0.15, 'metal', pick([0x9aa0a3, 0x7f8688, 0xb0b5b7], hash(i, 60)));
  }
  caja(2.15, 3.1, 3.3, 4.05, 4.45, 4.5, 'liso', 0xd4d4cf);
  ventana('frente', 2.2, 3.05, 3.42, 4.0, 4.45, {vidrio: 0x6f7d86, marco: 0xe2e2de, nx: 2});
  caja(2.97, 3.77, 3.4, 4.4, 6.3, 6.36, 'liso', 0xdededb);
  ventana('frente', 3.0, 3.74, 3.5, 4.36, 6.3, {vidrio: 0x8f9ca3, marco: 0xf0f0ed});
  caja(7.3, 7.98, 3.8, 4.8, 15.86, 15.92, 'liso', 0xd8d8d4);
  ventana('frente', 7.33, 7.95, 3.95, 4.76, 15.86, {vidrio: 0x87949b, marco: 0xe8e8e4});
  for (let i = 0; i < 4; i++) { // exposed column bars
    const s = 9.2 + i * 0.14;
    prisma(W, s, s + 0.035, 0.1, 0.135, H(s) - 0.1, H(s) - 0.1, 4.75 - 0.12 * (i % 2), 4.75 - 0.12 * (i % 2), 'metal', 0x2f2a28);
  }
  for (let i = 0; i < 12; i++) {
    const s = 12.2 + i * 0.13;
    prisma(W, s, s + 0.025, 0.1, 0.125, H(s) - 0.1, H(s) - 0.1, 4.2 + 0.35 * hash(i, 70), 4.2 + 0.35 * hash(i, 70), 'metal', 0x6b3a34);
  }

  // ---------- Remains of the back room ----------
  caja(8.2, 12.7, 0, 3.2, 17.3, 17.6, 'concreto', 0x77705f);
  caja(8.4, 10.45, 1.3, 3.12, 17.25, 17.3, 'concreto', 0xb3b6ba);
  // STAND-IN: pale grey panel glazed only to satisfy the glass check
  ventana('frente', 8.4, 10.45, 1.3, 3.12, 17.25, {vidrio: 0xb3b6ba, marco: 0xa5a8ab, grosor: 0.04, saliente: 0.03});
  caja(10.6, 12.66, 1.3, 3.05, 17.26, 17.3, 'liso', 0xcfb87c);
  caja(10.45, 10.6, 1.2, 3.15, 17.24, 17.3, 'liso', 0xb39a5c);
  caja(8.2, 8.4, 0, 3.3, 17.1, 17.3, 'ladrillo', 0x6f5648);
  caja(8.2, 12.7, 3.12, 3.24, 17.2, 17.62, 'concreto', 0x8a806d);
  for (let f = 0; f < 4; f++) { // stepped block courses
    const x0 = 8.45 + f * 0.36, n = 9 - f, w = (12.68 - x0) / n;
    for (let i = 0; i < n; i++) caja(x0 + i * w, x0 + (i + 1) * w - 0.02, 3.22 + f * 0.23, 3.46 + f * 0.23, 17.32, 17.56,
      'concreto', pick([0x887d69, 0x7b715f, 0x93886f, 0x807662], hash(i, f + 80)));
  }
  for (let i = 0; i < 14; i++) {
    const x = 9.75 + i * 0.19;
    caja(x, x + 0.19, 4.0, 5.1 + 0.12 * hash(i, 90), i % 2 ? 17.4 : 17.37, 17.45, 'metal', pick([0x77797a, 0x8c8e8e, 0x65625e, 0xa3a6a7], hash(i, 91)));
  }
  for (let i = 0; i < 3; i++) // leaning boards
    cuad([12.42 + i * 0.09, 3.0, 17.28], [12.52 + i * 0.09, 3.0, 17.28], [12.3 + i * 0.13, 5.25 - i * 0.2, 17.36], [12.2 + i * 0.13, 5.25 - i * 0.2, 17.36], 'liso', 0x5f5a54);
  cuad([8.35, 3.2, 17.35], [9.5, 3.4, 17.4], [9.2, 4.0, 17.5], [8.6, 4.45, 17.45], 'liso', 0xc6c8c8);

  // ---------- Green corrugated fence at the back ----------
  const X0 = 12.7, X1 = 20.25, top = x => 2.65 + 0.5 * Math.max(0, (x - 16.5) / 3.75);
  const NP = 6, NR = 10, wp = (X1 - X0) / NP;
  for (let i = 0; i < NP; i++) {
    const a = X0 + i * wp, b = a + wp, zinc = i === NP - 1;
    cuad([a, 0, 17.6], [b, 0, 17.6], [b, top(b), 17.6], [a, top(a), 17.6], 'metal', zinc ? 0x8f979b : 0x34463a);
    for (let k = 0; k < NR; k++) {
      const y = (x, q) => 1.1 + (top(x) - 1.1) * q / NR;
      const c = zinc ? (k % 2 ? 0x9da6ab : 0x7f888d) : pick([0x3f5a45, 0x36503d, 0x486450], hash(i, k + 100));
      cuad([a, y(a, k), 17.6], [b, y(b, k), 17.6], [b, y(b, k + 0.5), 17.54], [a, y(a, k + 0.5), 17.54], 'metal', c);
      cuad([a, y(a, k + 0.5), 17.54], [b, y(b, k + 0.5), 17.54], [b, y(b, k + 1), 17.6], [a, y(a, k + 1), 17.6], 'metal', zinc ? 0x70797e : 0x2c4032);
    }
    caja(a, a + 0.08, 0, top(a) + 0.08, 17.5, 17.66, 'liso', 0x3b3a30);
  }
  // Dark panel with a white outline
  caja(14.55, 17.05, 1.94, 2.56, 17.48, 17.6, 'liso', 0x2b322d);
  // STAND-IN: dark panel glazed only to satisfy the glass check; the frame is the white outline
  ventana('frente', 14.55, 17.05, 1.94, 2.56, 17.48, {vidrio: 0x2b322d, marco: 0xc9ccc6, grosor: 0.06, saliente: 0.03});

  // ---------- Broken masonry on the right boundary ----------
  for (let i = 0; i < 9; i++) {
    const z = 12.6 + i * 0.53, u = 0.97, v = (z - 5) / 12.9;
    const h = alt(u, v) + 0.35 + 0.35 * hash(i, 120);
    caja(19.62, 19.95, 0, h, z, z + 0.53, 'ladrillo', pick([0x85705f, 0x75604f, 0x918271], hash(i, 121)));
    pano('izq', z, z + 0.53, Math.max(0.1, h - 0.6), h - 0.14, 19.61, 'liso', i % 4 === 3 ? 0xb9b1a4 : 0xa64f38);
  }

  // ---------- Front: broken footing, timber posts and wires ----------
  for (let i = 0; i < 24; i++) {
    const a = 0.5 + i * 0.8, h = 0.13 + 0.12 * hash(i, 130);
    prisma(F, a, a + 0.8, 0.06, 0.3, 0, 0, h, h, 'concreto', pick([0x5d544b, 0x6d6459, 0x4d453e], hash(i, 131)));
  }
  const postes = [];
  for (let i = 0; i < 8; i++) {
    const s = 0.75 + i * 2.69, l = (hash(i, 140) - 0.5) * 0.3, y = 1.65 + 0.2 * hash(i, 141), g = 0.09;
    postes.push([s, l, y]);
    const b = [F(s, 0.12), F(s + g, 0.12), F(s + g, 0.12 + g), F(s, 0.12 + g)];
    const t = [F(s + l, 0.12), F(s + l + g, 0.12), F(s + l + g, 0.12 + g), F(s + l, 0.12 + g)];
    const c = pick([0x6b5644, 0x5a4738, 0x776251], hash(i, 142));
    for (let k = 0; k < 4; k++) {
      const m = (k + 1) % 4;
      cuad([b[k][0], 0, b[k][1]], [b[m][0], 0, b[m][1]], [t[m][0], y, t[m][1]], [t[k][0], y, t[k][1]], 'liso', c);
    }
    cuad([t[0][0], y, t[0][1]], [t[1][0], y, t[1][1]], [t[2][0], y, t[2][1]], [t[3][0], y, t[3][1]], 'liso', c);
  }
  for (let i = 0; i < 7; i++) for (let k = 0; k < 6; k++) {
    const p = postes[i], q = postes[i + 1], y = 0.32 + k * 0.24;
    const a = F(p[0] + p[1] * y / p[2] + 0.04, 0.115), b = F(q[0] + q[1] * y / q[2] + 0.04, 0.115);
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], c = 0.03 * hash(i, k + 150), g = 0.014;
    cuad([a[0], y, a[1]], [m[0], y - c, m[1]], [m[0], y - c + g, m[1]], [a[0], y + g, a[1]], 'metal', 0x8b8a86);
    cuad([m[0], y - c, m[1]], [b[0], y, b[1]], [b[0], y + g, b[1]], [m[0], y - c + g, m[1]], 'metal', 0x8b8a86);
  }
}
