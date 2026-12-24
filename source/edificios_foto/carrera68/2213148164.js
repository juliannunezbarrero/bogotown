export const medidas = { ancho: 39.2, fondo: 79.8, alto: 19.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa65a42, BRICK2 = 0x8f4c38, CONC = 0xb5ab95, CONC2 = 0x9c937f;
  const ROOF = 0x738a93, ROOF2 = 0x687f89, HIP = 0x6c8792, TRUSS = 0xbfb79f;
  const GLASS = 0x33403f, DARK = 0x3a3d3c;
  const mix = (a, b, t) => a + (b - a) * t;
  const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
  const tri = (a, b, c, m, col) => cuad(a, b, mix3(b, c, 0.5), c, m, col);

  // Local frame of an oblique wall: s along it, d outwards
  const muro = (x0, z0, x1, z1, sg) => {
    const L = Math.sqrt((x1 - x0) * (x1 - x0) + (z1 - z0) * (z1 - z0));
    const ux = (x1 - x0) / L, uz = (z1 - z0) / L;
    const nx = uz * sg, nz = -ux * sg;
    return { L, pt: (s, y, d) => [x0 + ux * s + nx * d, y, z0 + uz * s + nz * d] };
  };
  const panel = (w, s0, s1, y0, ya, yb, d, m, c) =>
    cuad(w.pt(s0, y0, d), w.pt(s1, y0, d), w.pt(s1, yb, d), w.pt(s0, ya, d), m, c);
  // Oblique box whose bottom and top may both slope
  const bloque = (w, s0, s1, ya0, yb0, ya1, yb1, d0, d1, m, c) => {
    const p = w.pt;
    cuad(p(s0, ya0, d1), p(s1, yb0, d1), p(s1, yb1, d1), p(s0, ya1, d1), m, c);
    cuad(p(s0, ya0, d0), p(s0, ya0, d1), p(s0, ya1, d1), p(s0, ya1, d0), m, c);
    cuad(p(s1, yb0, d0), p(s1, yb0, d1), p(s1, yb1, d1), p(s1, yb1, d0), m, c);
    cuad(p(s0, ya1, d0), p(s0, ya1, d1), p(s1, yb1, d1), p(s1, yb1, d0), m, c);
    cuad(p(s0, ya0, d0), p(s0, ya0, d1), p(s1, yb0, d1), p(s1, yb0, d0), m, c);
  };

  const YL = 5, YJ = 14, YC = 16;
  const A0 = [0, YL, 0.6], A = [2.2, YL, 0], J = [32.8, YJ, 37.0], Ji = [32.2, YJ, 37.4];
  const C = [39.2, YC, 45.9], K = [31.3, YJ, 53.6], Ki = [30.9, YJ, 53.1], B = [0, YL, 79.8];

  // Inner solid cores
  caja(3, 28, 0, 5, 30, 50, 'concreto', CONC2);
  caja(24, 31, 0, 12, 41, 49, 'concreto', CONC2);

  // Long brick walls, rising towards the tall corner
  const w1 = muro(2.2, 0, 32.8, 37.0, 1);
  const w4 = muro(0, 79.8, 31.3, 53.6, -1);
  const ladrillo = (w, sIni) => {
    const h = s => mix(YL, YJ, s / w.L);
    panel(w, sIni, w.L, 0, h(sIni), YJ, -0.15, 'ladrillo', BRICK);
    bloque(w, sIni, w.L, h(sIni) - 0.28, YJ - 0.28, h(sIni), YJ, -0.15, -0.02, 'concreto', CONC);
    bloque(w, sIni, w.L, 0, 0, 0.35, 0.35, -0.15, -0.08, 'ladrillo', BRICK2);
  };
  ladrillo(w1, 0);
  ladrillo(w4, 0.2);

  // Front corner of the entrance gallery: glass under the concrete fascia
  const w0 = muro(0.1, 0.75, 2.08, 0.1, 1);
  panel(w0, 0, w0.L, 0, 3.4, 3.4, 0, 'vidrio', GLASS);
  panel(w0, 0, w0.L, 3.4, YL, YL, 0, 'concreto', CONC);
  bloque(w0, 0, 0.15, 0, 0, 3.4, 3.4, 0, 0.05, 'concreto', CONC);
  bloque(w0, w0.L - 0.15, w0.L, 0, 0, 3.4, 3.4, 0, 0.05, 'concreto', CONC);
  bloque(w0, w0.L / 2 - 0.04, w0.L / 2 + 0.04, 0, 0, 3.4, 3.4, 0, 0.04, 'metal', DARK);
  bloque(w0, 0.15, w0.L - 0.15, 2.3, 2.3, 2.38, 2.38, 0, 0.04, 'metal', DARK);

  // Wide glazed openings low in the brick walls
  const porton = (w, s0, s1, alto, n) => {
    panel(w, s0, s1, 0, alto, alto, -0.07, 'vidrio', GLASS);
    bloque(w, s0 - 0.15, s1 + 0.15, alto, alto, alto + 0.3, alto + 0.3, -0.15, -0.01, 'concreto', CONC2);
    for (let i = 0; i <= n; i++) {
      const s = mix(s0, s1, i / n), g = i === n / 2 ? 0.2 : 0.06;
      bloque(w, s - g, s + g, 0, 0, alto, alto, -0.15, -0.03, 'metal', DARK);
    }
    bloque(w, s0, s1, alto * 0.75, alto * 0.75, alto * 0.75 + 0.1, alto * 0.75 + 0.1, -0.15, -0.04, 'metal', DARK);
  };
  porton(w1, 18, 39, 3.4, 14);
  porton(w4, 17, 25, 2.7, 8);

  // Tall corner: glass behind full-height concrete fins
  const w2 = muro(32.2, 37.4, 39.2, 45.9, 1);
  const w3 = muro(30.9, 53.1, 39.2, 45.9, -1);
  const aletas = (w, esquina) => {
    const h = s => mix(YJ, YC, s / w.L), e = w.L - 0.9;
    // One pane per bay
    for (let i = 0; i < 8; i++) {
      const a = e * i / 8, b = e * (i + 1) / 8;
      panel(w, a, b, 0, h(a), h(b), -0.9, 'vidrio', GLASS);
    }
    const fin = esquina ? w.L : w.L - 0.95;
    bloque(w, 0, fin, h(0) - 0.9, h(fin) - 0.9, h(0), h(fin), -0.9, -0.12, 'concreto', CONC);
    for (const y of [4.3, 9.0])
      bloque(w, 0, e, y, y, y + 0.75, y + 0.75, -0.9, -0.45, 'concreto', CONC2);
    for (const y of [2.2, 6.9, 11.4])
      bloque(w, 0, e, y, y, y + 0.09, y + 0.09, -0.9, -0.82, 'metal', DARK);
    const n = 9;
    for (let i = 0; i < n; i++) {
      const s = i * (w.L - 0.4) / (n - 1);
      if (i === n - 1 && !esquina) continue;
      bloque(w, s, s + 0.4, 0, 0, h(s) - 0.05, h(s + 0.4) - 0.05, -0.9, 0, 'concreto', CONC);
      if (i < n - 1) {
        const m = s + 0.85;
        if (m < e) bloque(w, m - 0.04, m + 0.04, 0, 0, h(m) - 0.9, h(m) - 0.9, -0.9, -0.8, 'metal', DARK);
      }
    }
  };
  aletas(w2, true);
  aletas(w3, false);
  // Returns between the brick walls and the recessed glass
  cuad(w1.pt(w1.L, 0, -0.15), w2.pt(0, 0, -0.9), w2.pt(0, YJ, -0.9), w1.pt(w1.L, YJ, -0.15), 'ladrillo', BRICK2);
  cuad(w4.pt(w4.L, 0, -0.15), w3.pt(0, 0, -0.9), w3.pt(0, YJ, -0.9), w4.pt(w4.L, YJ, -0.15), 'ladrillo', BRICK2);

  // Low side: concrete fascia over a glazed entrance gallery
  caja(0.02, 0.6, 3.4, 4.95, 0.9, 78.9, 'concreto', CONC);
  pano('izq', 0.75, 3, 0, 3.4, 0.1, 'ladrillo', BRICK);
  pano('izq', 77, 79.5, 0, 5, 0.1, 'ladrillo', BRICK);
  const nb = 18, paso = 74 / nb;
  for (let i = 0; i <= nb; i++) {
    const z = 3 + i * paso;
    caja(0.05, 0.62, 0, 3.4, z - 0.17, z + 0.17, 'concreto', CONC);
    if (i < nb)
      ventana('izq', z + 0.17, z + paso - 0.17, 0, 3.4, 0.5, { vidrio: GLASS, marco: DARK, nx: 3, ny: 2 });
  }

  // Ridge: from the middle of the low side to the tall corner
  const Sf = [7, 9.5, 39.9], Sb = [7, 9.5, 42.3];
  const Pf = [31, 16, 43.5], Pb = [31, 16, 45.9];
  const Tf = [31, 19, 43.5], Tb = [31, 19, 45.9];
  const Uf = [8, 12.2, 40.05], Ub = [8, 12.2, 42.45];

  // Ribbed metal roof
  const N = 44;
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N, c = i % 2 ? ROOF : ROOF2;
    cuad(mix3(A, J, t0), mix3(A, J, t1), mix3(Sf, Pf, t1), mix3(Sf, Pf, t0), 'metal', c);
    cuad(mix3(B, K, t0), mix3(B, K, t1), mix3(Sb, Pb, t1), mix3(Sb, Pb, t0), 'metal', c);
  }
  tri(A0, A, Sf, 'metal', ROOF);
  cuad(A0, Sf, Sb, B, 'metal', ROOF);
  cuad(Sf, Pf, Pb, Sb, 'metal', ROOF2);

  // Raised hip over the tall corner
  tri(J, Pf, Tf, 'metal', HIP);
  tri(J, Ji, Tf, 'metal', HIP);
  tri(Ji, C, Tf, 'metal', HIP);
  tri(Tf, C, Tb, 'metal', ROOF);
  tri(Ki, C, Tb, 'metal', HIP);
  tri(K, Ki, Tb, 'metal', HIP);
  tri(K, Pb, Tb, 'metal', HIP);
  cuad(Pf, Pb, Tb, Tf, 'metal', HIP);

  // Open lattice trusses along the ridge
  const barra = (a, b, wz, hy, c) => {
    const q = (p, sy, sz) => [p[0], p[1] + sy * hy / 2, p[2] + sz * wz / 2];
    cuad(q(a, -1, -1), q(b, -1, -1), q(b, 1, -1), q(a, 1, -1), 'metal', c);
    cuad(q(a, -1, 1), q(b, -1, 1), q(b, 1, 1), q(a, 1, 1), 'metal', c);
    cuad(q(a, 1, -1), q(b, 1, -1), q(b, 1, 1), q(a, 1, 1), 'metal', c);
    cuad(q(a, -1, -1), q(b, -1, -1), q(b, -1, 1), q(a, -1, 1), 'metal', c);
  };
  const diagonal = (a, b) => {
    const g = 0.075;
    cuad([a[0] - g, a[1], a[2]], [a[0] + g, a[1], a[2]], [b[0] + g, b[1], b[2]], [b[0] - g, b[1], b[2]], 'metal', TRUSS);
    cuad([a[0], a[1], a[2] - g], [a[0], a[1], a[2] + g], [b[0], b[1], b[2] + g], [b[0], b[1], b[2] - g], 'metal', TRUSS);
  };
  const M = 36;
  const cercha = (s, p, u, t) => {
    barra(u, t, 0.3, 0.34, TRUSS);
    barra(s, p, 0.3, 0.4, CONC);
    diagonal(s, u);
    for (let i = 0; i < M; i++) {
      const a = i / M, b = (i + 1) / M;
      diagonal(mix3(s, p, a), mix3(u, t, b));
      diagonal(mix3(s, p, b), mix3(u, t, a));
    }
  };
  cercha(Sf, Pf, Uf, Tf);
  cercha(Sb, Pb, Ub, Tb);
  // Ties joining both top chords
  for (let i = 0; i <= 12; i++) {
    const a = mix3(Uf, Tf, i / 12), b = mix3(Ub, Tb, i / 12), g = 0.09;
    cuad([a[0] - g, a[1], a[2]], [a[0] + g, a[1], a[2]], [b[0] + g, b[1], b[2]], [b[0] - g, b[1], b[2]], 'metal', TRUSS);
    cuad([a[0], a[1] - g, a[2]], [a[0], a[1] + g, a[2]], [b[0], b[1] + g, b[2]], [b[0], b[1] - g, b[2]], 'metal', TRUSS);
  }
}
