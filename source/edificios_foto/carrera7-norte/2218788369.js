export const medidas = { ancho: 28.4, fondo: 18.8, alto: 8.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24262b, JUNTA = 0x121316, GRIS = 0x9a9fa6, JGRIS = 0x6d7278;
  const VID = 0x55666c, VIDOSC = 0x39454a, ALU = 0x8d969b, BLANCO = 0xd9dcdd, CONC = 0xa39d92;
  const ySof = 6.2, yTop = 8.6;

  // ---------- helpers for oblique walls ----------
  // wall: origin, unit direction along the wall, unit outward normal
  const muro = (ox, oz, ux, uz, nx, nz) => (s, y, d) => [ox + ux * s + nx * d, y, oz + uz * s + nz * d];
  const Q = (w, s0, s1, y0, y1, d, mat, col) =>
    cuad(w(s0, y0, d), w(s1, y0, d), w(s1, y1, d), w(s0, y1, d), mat, col);
  const bar = (w, s0, s1, y0, y1, d0, d1, mat, col) => {
    Q(w, s0, s1, y0, y1, d1, mat, col);
    cuad(w(s0, y0, d0), w(s0, y0, d1), w(s0, y1, d1), w(s0, y1, d0), mat, col);
    cuad(w(s1, y0, d0), w(s1, y0, d1), w(s1, y1, d1), w(s1, y1, d0), mat, col);
    cuad(w(s0, y1, d0), w(s1, y1, d0), w(s1, y1, d1), w(s0, y1, d1), mat, col);
    cuad(w(s0, y0, d0), w(s1, y0, d0), w(s1, y0, d1), w(s0, y0, d1), mat, col);
  };
  const win = (w, s0, s1, y0, y1, n) => {
    Q(w, s0, s1, y0, y1, 0.02, 'vidrio', VIDOSC);
    bar(w, s0, s1, y0, y0 + 0.07, 0, 0.06, 'metal', 0x3a3d40);
    bar(w, s0, s1, y1 - 0.07, y1, 0, 0.06, 'metal', 0x3a3d40);
    for (let i = 0; i <= n; i++) {
      const s = s0 + (s1 - s0 - 0.07) * i / n;
      bar(w, s, s + 0.07, y0, y1, 0, 0.06, 'metal', 0x3a3d40);
    }
  };
  // four-sided prism
  const prisma = (p, y0, y1, yCub, mat, col, colCub, base) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    const t = p.map(a => [a[0], yCub, a[1]]);
    cuad(t[0], t[1], t[2], t[3], 'concreto', colCub);
    if (base) {
      const b = p.map(a => [a[0], y0, a[1]]);
      cuad(b[0], b[1], b[2], b[3], 'liso', 0x1b1c1f);
    }
  };
  // stroke lettering on an oblique wall
  const trazo = (w, s0, dir, y0, ex, ey, t, d, pts, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      let ax = pts[i][0] * ex, ay = pts[i][1] * ey, bx = pts[i + 1][0] * ex, by = pts[i + 1][1] * ey;
      const l = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
      const cx = (bx - ax) / l * t / 2, cy = (by - ay) / l * t / 2;
      ax -= cx; ay -= cy; bx += cx; by += cy;
      const P = (x, y) => w(s0 + dir * x, y0 + y, d);
      cuad(P(ax - cy, ay + cx), P(bx - cy, by + cx), P(bx + cy, by - cx), P(ax + cy, ay - cx), 'liso', col);
    }
  };
  const logo = (w, s0, dir, y0, ancho, alto, d) => {
    const ex = ancho / 2.75, t = alto * 0.2;
    [[[0, 0], [0.15, 1]],
     [[0.1, 0.38], [0.95, 1]],
     [[0.45, 0.6], [0.85, 0], [1.6, 1]],
     [[1.6, 1], [1.45, 0], [2.4, 1], [2.7, 0]]
    ].forEach(p => trazo(w, s0, dir, y0, ex, alto, t, d, p, 0xd5d8da));
  };
  const F = {
    M: [1.05, [[[0, 0], [0, 1], [0.4, 0.35], [0.8, 1], [0.8, 0]]]],
    a: [0.68, [[[0.05, 0.7], [0.45, 0.7], [0.45, 0], [0, 0], [0, 0.4], [0.45, 0.4]]]],
    s: [0.62, [[[0.42, 0.7], [0, 0.7], [0, 0.37], [0.42, 0.37], [0.42, 0], [0, 0]]]],
    y: [0.65, [[[0, 0.7], [0.24, 0.05]], [[0.47, 0.7], [0.12, -0.28]]]],
    o: [0.7, [[[0, 0], [0, 0.7], [0.47, 0.7], [0.47, 0], [0, 0]]]],
    t: [0.52, [[[0.15, 0.95], [0.15, 0], [0.35, 0]], [[0, 0.7], [0.35, 0.7]]]],
    r: [0.48, [[[0, 0], [0, 0.7], [0.3, 0.7]]]],
    ' ': [0.35, []]
  };
  const texto = (w, s0, dir, y0, ex, ey, t, d, str) => {
    let x = 0;
    for (const c of str) {
      F[c][1].forEach(p => trazo(w, s0 + dir * x * ex, dir, y0, ex, ey, t, d, p, 0xe2e4e5));
      x += F[c][0];
    }
  };

  // ---------- walls ----------
  const M = muro(5.45, 0.08, 0.9864, 0.1644, 0.1644, -0.9864);      // main fascia
  const L = muro(5.45, 0.08, -0.3668, 0.9303, -0.9303, -0.3668);    // left street fascia
  const R = muro(22.75, 2.963, 0, 1, 1, 0);                         // right fascia
  const GM = muro(5.96, 0.98, 0.9864, 0.1644, 0.1644, -0.9864);     // recessed main glass
  const GL = muro(5.96, 0.98, -0.3668, 0.9303, -0.9303, -0.3668);   // recessed left glass
  const A = muro(22.8, 4.58, 0.9813, 0.1927, 0.1927, -0.9813);      // annex front
  const LM = 17.54, LL = 14.64, LR = 14.52, LG = 16.21;

  // ---------- volumes ----------
  prisma([[5.96, 0.98], [21.95, 3.645], [21.95, 17.3], [1.12, 13.26]], 0, ySof, ySof - 0.02, 'vidrio', VID, 0x1b1c1f, false);
  prisma([[5.45, 0.08], [22.75, 2.963], [22.75, 17.48], [0.08, 13.7]], ySof, yTop, 8.3, 'liso', JUNTA, 0x77787a, true);
  prisma([[0.08, 13.7], [22.75, 17.48], [22.75, 18.35], [0.42, 18.7]], 0, 6.9, 6.9, 'liso', GRIS, 0x85878a, false);
  prisma([[21.95, 5.4], [28.2, 6.63], [28.2, 18.3], [21.95, 18.3]], 0, 4.25, 4.25, 'liso', GRIS, 0x8b8c8c, false);

  // ---------- dark fascia, panelled in three courses ----------
  const hf = (yTop - ySof) / 3;
  const paneles = (w, largo, n) => {
    const m = largo / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) {
      const c = (i * 5 + j * 3) % 4 === 0 ? 0x282a30 : NEGRO;
      Q(w, i * m + 0.012, (i + 1) * m - 0.012, ySof + j * hf + 0.012, ySof + (j + 1) * hf - 0.012, 0.025, 'liso', c);
    }
  };
  paneles(M, LM, 14);
  paneles(L, 12, 10);
  paneles(R, LR, 11);
  // slanted end of the left fascia and the grey upper panel beside it
  cuad(L(12.01, ySof, 0.025), L(13.3, ySof, 0.025), L(12.9, yTop, 0.025), L(12.01, yTop, 0.025), 'liso', NEGRO);
  cuad(L(13.3, ySof, 0.025), L(LL, ySof, 0.025), L(LL, yTop, 0.025), L(12.9, yTop, 0.025), 'liso', GRIS);
  // parapet caps
  bar(M, 0, LM, yTop - 0.05, 8.65, -0.22, 0.04, 'metal', 0x303238);
  bar(L, 0, LL, yTop - 0.05, 8.65, -0.22, 0.04, 'metal', 0x303238);
  bar(R, 0, LR, yTop - 0.05, 8.65, -0.22, 0.04, 'metal', 0x303238);

  // signs on the main fascia
  logo(M, 7.4, 1, 6.98, 3.5, 0.88, 0.06);
  texto(M, 14.0, 1, 7.42, 0.385, 0.45, 0.075, 0.06, 'Massy Motors');

  // ---------- curtain walls ----------
  const travesanos = (w, a, b) => {
    bar(w, a, b, 0, 0.16, 0, 0.1, 'concreto', 0x77797a);
    bar(w, a, b, 3.3, 3.37, 0, 0.07, 'metal', ALU);
    bar(w, a, b, 4.12, 4.27, 0, 0.13, 'metal', 0xa5adb1);
    bar(w, a, b, 5.15, 5.21, 0, 0.07, 'metal', ALU);
    bar(w, a, b, 5.95, ySof, 0, 0.08, 'liso', 0x1d1f22);
  };
  travesanos(GM, 0, LG);
  for (let i = 0; i <= 4; i++) {
    const s = i * (LG - 0.18) / 4;
    bar(GM, s, s + 0.18, 0, ySof, 0, 0.12, 'metal', ALU);
    if (i < 4) bar(GM, s + 2.05, s + 2.1, 0.1, ySof, 0, 0.05, 'metal', 0x6f797e);
  }
  travesanos(GL, 0, 12.6);
  [0, 3.1, 7.4, 10.4].forEach(s => bar(GL, s, s + 0.15, 0, ySof, 0, 0.12, 'metal', ALU));
  bar(GL, 4.4, 4.5, 0, 4.2, 0, 0.1, 'metal', ALU);
  bar(GL, 5.9, 5.95, 4.2, ySof, 0, 0.05, 'metal', 0x6f797e);
  // sliding entrance on the left street
  Q(GL, 4.5, 7.4, 0.16, 3.3, 0.03, 'vidrio', VIDOSC);
  bar(GL, 5.88, 5.96, 0.1, 3.3, 0, 0.08, 'metal', ALU);
  bar(GL, 4.4, 7.5, 3.15, 3.3, 0, 0.16, 'metal', 0xa5adb1);
  logo(GL, 7.0, -1, 3.5, 1.3, 0.38, 0.05);
  // small black corner sign
  bar(GM, 0.25, 1.0, 3.85, 4.65, 0, 0.24, 'liso', 0x1a1b1e);
  logo(GM, 0.36, 1, 4.24, 0.52, 0.17, 0.27);

  // ---------- grey slanted leg, left street ----------
  cuad(L(12.8, 0, 0), L(LL, 0, 0), L(LL, ySof, 0), L(11.3, ySof, 0), 'liso', GRIS);
  cuad(L(12.8, 0, 0), L(12.8, 0, -1), L(11.3, ySof, -1), L(11.3, ySof, 0), 'liso', 0x7d8289);
  [1.5, 3.05, 4.9].forEach(y => Q(L, 12.8 - 1.5 * y / ySof, LL, y, y + 0.03, 0.02, 'liso', JGRIS));
  Q(L, 13.15, LL, 7.4, 7.43, 0.045, 'liso', JGRIS);
  logo(L, 14.25, -1, 4.05, 1.5, 0.42, 0.03);

  // ---------- low grey rear wing ----------
  const W = muro(0.08, 13.7, 0.0679, 0.9977, -0.9977, 0.0679);
  win(W, 1.2, 3.4, 2.7, 4.2, 2);
  [1.6, 5.3].forEach(y => Q(W, 0, 5, y, y + 0.03, 0.02, 'liso', JGRIS));
  Q(W, 2.4, 2.43, 4.25, 6.9, 0.02, 'liso', JGRIS);
  const B = muro(22.75, 18.35, -0.99988, 0.01567, 0.01567, 0.99988);
  for (let i = 0; i < 5; i++) win(B, 1.6 + i * 4.2, 3.8 + i * 4.2, 4.3, 5.6, 2);

  // ---------- right side: upper glazing above the annex ----------
  caja(21.9, 22.07, 0, ySof, 3.68, 3.86, 'metal', ALU);
  caja(21.9, 22.03, 5.95, ySof, 3.7, 17.2, 'liso', 0x1d1f22);
  caja(21.9, 22.01, 5.15, 5.21, 3.7, 8.8, 'metal', ALU);
  caja(21.9, 22.02, 4.25, ySof, 6.2, 6.27, 'metal', ALU);
  caja(21.9, 22.12, 4.2, ySof, 8.6, 9.0, 'liso', 0x25272b);
  caja(21.9, 22.05, 4.2, 5.95, 9.0, 17.2, 'liso', BLANCO);
  ventana('der', 9.3, 16.6, 4.7, 5.6, 22.05, { vidrio: VID, marco: 0x777d80, nx: 5, ny: 1 });
  // grey band wrapping from the main volume to the annex
  caja(21.9, 22.06, 3.2, 4.3, 3.86, 5.5, 'liso', GRIS);

  // ---------- annex: recessed glass, band, pylon, black wall ----------
  const AG = muro(21.95, 5.4, 0.9812, 0.1931, 0.1931, -0.9812);
  Q(AG, 0.05, 4.9, 0.2, 3.2, 0.03, 'vidrio', VIDOSC);
  bar(AG, 0, 4.9, 3.2, 4.3, 0, 0.12, 'liso', GRIS);
  bar(AG, 0, 4.9, 0, 0.25, 0, 0.1, 'liso', BLANCO);
  bar(AG, 0, 4.9, 1.05, 1.1, 0, 0.07, 'metal', ALU);
  [0.1, 1.6, 2.9, 4.1].forEach(s => bar(AG, s, s + 0.08, 0.1, 3.2, 0, 0.08, 'metal', ALU));
  // entrance deck and rail
  prisma([[22.85, 4.65], [26.5, 5.37], [26.5, 6.25], [21.96, 5.4]], 0, 0.2, 0.2, 'liso', 0x3a3c40, 0x4a4c50, false);
  baranda('frente', 23.3, 25.3, 0.2, 5.2, { alto: 0.9, color: 0xa5adb1, cada: 1 });
  // grey pylon, wider at the top
  const yP = 4.95;
  cuad(A(3.7, 0, 0), A(5.45, 0, 0), A(5.45, yP, 0), A(3.3, yP, 0), 'liso', 0xa3a8af);
  cuad(A(3.7, 0, 0), A(3.7, 0, -1.15), A(3.3, yP, -1.15), A(3.3, yP, 0), 'liso', 0x858a91);
  cuad(A(3.3, yP, 0), A(5.45, yP, 0), A(5.45, yP, -1.15), A(3.3, yP, -1.15), 'liso', GRIS);
  cuad(A(3.7, 0, -1.15), A(5.45, 0, -1.15), A(5.45, yP, -1.15), A(3.3, yP, -1.15), 'liso', GRIS);
  [1.35, 3.25].forEach(y => Q(A, 3.7 - 0.4 * y / yP, 5.45, y, y + 0.035, 0.02, 'liso', 0x5c6167));
  // black side wall with exposed concrete edge
  caja(28.08, 28.36, 0, 4.88, 5.75, 11.5, 'liso', 0x1e2024);
  caja(28.08, 28.36, 0, 5.05, 11.5, 18.3, 'liso', 0x1e2024);
  caja(28.06, 28.37, 5.05, 5.1, 11.5, 18.3, 'metal', BLANCO);
  caja(28.1, 28.36, 0, 4.92, 5.62, 5.77, 'concreto', CONC);
  // rear parapet of the annex
  caja(22.76, 28.1, 4.2, 4.9, 18.1, 18.3, 'liso', GRIS);
  ventana('fondo', 24, 27, 2.2, 3.4, 18.3, { vidrio: VIDOSC, marco: 0x3a3d40, nx: 3 });

  // ---------- roof details, kept below the parapet ----------
  for (let i = 0; i < 3; i++) {
    caja(8 + i * 4.2, 10.2 + i * 4.2, 8.28, 8.55, 9, 10.6, 'metal', 0xa9adaf);
  }
  caja(23.6, 25.2, 4.2, 5.1, 14.5, 15.7, 'metal', 0xb4b7b8);
  caja(25.8, 27.2, 4.2, 5.0, 14.5, 15.7, 'metal', 0xb4b7b8);
}
