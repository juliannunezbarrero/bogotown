export const medidas = { ancho: 14.5, fondo: 18.6, alto: 5.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e8ea, W2 = 0xd9dcdf, OCRE = 0x8a6f42, SLAT = 0x8c7544, SLATD = 0x67552f;
  const BR = 0x5a4630, BRD = 0x40311f, GL = 0x39444c, ROOF = 0x8b8067, GREY = 0xa3a5a5;
  const F = 0.2, B = 0.5, H = 2.75, T = 3.05;

  // ---------- ground floor volumes ----------
  caja(0, 7.0, 0, H, B, 1.3, 'liso', W);
  caja(8.2, 14.5, 0, H, B, 1.3, 'liso', W);
  caja(7.0, 8.2, 2.25, H, B, 1.3, 'liso', W);
  caja(0, 7.1, 0, T, 1.3, 18.5, 'liso', W);
  caja(7.1, 14.5, 0, T, 1.3, 11.5, 'liso', W);
  techo(0.02, 7.08, 1.32, 18.48, T + 0.01, 'concreto', GREY);
  techo(7.08, 14.48, 1.32, 11.48, T + 0.01, 'concreto', GREY);

  // ---------- front wall, with real openings ----------
  const wins = [[0.97, 2.0], [3.03, 4.06], [5.05, 6.12], [8.85, 9.95]];
  const y0 = 0.36, y1 = 2.3;
  const solid = [[0, 0.97], [2.0, 3.03], [4.06, 5.05], [6.12, 7.0], [8.2, 8.85], [9.95, 10.66], [13.5, 14.5]];
  for (const s of solid) caja(s[0], s[1], 0, H, F, B, 'liso', W);
  for (const w of wins) {
    caja(w[0], w[1], 0, y0, F, B, 'liso', W);
    caja(w[0], w[1], y1, H, F, B, 'liso', W);
  }
  caja(7.0, 8.2, 2.25, H, F, B, 'liso', W);
  caja(10.66, 13.5, 2.3, H, F, B, 'liso', W);

  // rounded shuttered windows: glass behind ochre metal slats
  const R = 0.17, N = 4;
  for (const w of wins) {
    const a = w[0], b = w[1];
    pano('frente', a, b, y0, y1, B - 0.02, 'vidrio', GL);
    const n = 8, st = (b - a) / n;
    for (let i = 0; i < n; i++) {
      caja(a + i * st + 0.01, a + (i + 1) * st - 0.012, y0, y1, 0.36, 0.40, 'metal', i % 2 ? SLAT : 0x947d4b);
    }
    for (const y of [y0 + 0.03, 1.02, 1.65, y1 - 0.07]) {
      caja(a, b, y, y + 0.035, 0.34, 0.41, 'metal', SLATD);
    }
    for (const sx of [0, 1]) for (const sy of [0, 1]) {
      const cx = sx ? b : a, cy = sy ? y1 : y0;
      const dx = sx ? -1 : 1, dy = sy ? -1 : 1;
      const pts = [];
      for (let k = 0; k <= N; k++) {
        const t = k / N * Math.PI / 2;
        pts.push([cx + dx * R * (1 - Math.sin(t)), cy + dy * R * (1 - Math.cos(t))]);
      }
      for (let k = 0; k < N; k += 2) {
        cuad([cx, cy, F], [pts[k][0], pts[k][1], F], [pts[k + 1][0], pts[k + 1][1], F], [pts[k + 2][0], pts[k + 2][1], F], 'liso', W);
      }
      for (let k = 0; k < N; k++) {
        cuad([pts[k][0], pts[k][1], F], [pts[k + 1][0], pts[k + 1][1], F],
             [pts[k + 1][0], pts[k + 1][1], 0.36], [pts[k][0], pts[k][1], 0.36], 'liso', W2);
      }
    }
  }

  // recessed entrance
  caja(7.0, 8.2, 0, 0.1, F, 1.3, 'concreto', 0x9b958a);
  caja(7.08, 8.12, 0.1, 2.2, 1.22, 1.3, 'metal', BR);
  caja(7.16, 7.56, 0.25, 2.08, 1.19, 1.22, 'metal', BRD);
  caja(7.64, 8.04, 0.25, 2.08, 1.19, 1.22, 'metal', BRD);
  caja(7.58, 7.62, 1.0, 1.2, 1.15, 1.22, 'metal', 0xb5a070);
  caja(6.55, 6.8, 1.75, 1.93, F - 0.02, F, 'liso', 0x4a4d4e);

  // garage gate
  caja(10.66, 13.5, 0, 2.3, 0.42, B, 'metal', BRD);
  for (let i = 0; i < 24; i++) {
    const x = 10.7 + i * (2.76 / 24);
    caja(x + 0.012, x + 0.1, 0.06, 2.25, 0.38, 0.42, 'metal', i % 2 ? 0x6b5538 : 0x624d32);
  }
  for (let i = 0; i <= 4; i++) {
    const x = 10.66 + i * (2.77 / 4);
    caja(x, x + 0.07, 0, 2.3, 0.33, 0.42, 'metal', BR);
  }
  for (const y of [0.04, 0.78, 1.5, 2.22]) caja(10.66, 13.5, y, y + 0.07, 0.34, 0.42, 'metal', BR);

  // ochre plinth, drain and meter boxes
  for (const s of [[0, 7.0], [8.2, 10.66], [13.5, 14.5]]) caja(s[0], s[1], 0, 0.22, F - 0.03, F, 'liso', OCRE);
  caja(0.78, 0.88, 0.24, 0.34, F - 0.1, F, 'metal', 0x25272a);
  caja(6.3, 6.38, 0.22, 0.32, F - 0.08, F, 'metal', 0x25272a);
  caja(13.75, 14.0, 1.55, 1.9, F - 0.05, F, 'metal', 0x8f9496);
  caja(13.75, 14.0, 1.1, 1.42, F - 0.05, F, 'metal', 0x767c80);

  // ---------- corrugated lean-to roof over the front ----------
  const ze = -0.22, ye = 2.74, zr = 1.3, yr = 3.08;
  inclinado(0, 14.5, ye, ze, yr, zr, 'metal', ROOF);
  cuad([0, ye - 0.03, ze], [14.5, ye - 0.03, ze], [14.5, yr - 0.03, zr], [0, yr - 0.03, zr], 'liso', 0x6d6450);
  for (let i = 0; i < 58; i++) {
    const x = 0.06 + i * 0.25;
    inclinado(x, x + 0.1, ye + 0.015, ze, yr + 0.015, zr, 'metal', i % 3 ? 0x9b9076 : 0x756b55);
  }
  caja(0, 14.5, ye - 0.08, ye + 0.02, ze - 0.03, ze + 0.02, 'metal', 0x716750);
  for (const x of [0.005, 14.495]) {
    cuad([x, H - 0.02, F], [x, H - 0.02, zr], [x, yr, zr], [x, 2.83, F], 'liso', W);
  }

  // parapets of the low flat roofs
  caja(6.6, 14.5, T, 3.33, 1.3, 1.45, 'liso', W);
  caja(6.58, 14.5, 3.33, 3.38, 1.27, 1.48, 'concreto', 0xb9bbba);
  caja(0, 6.6, T, 3.13, 1.3, 1.42, 'liso', W);
  caja(14.35, 14.5, T, 3.33, 1.45, 11.5, 'liso', W);
  caja(7.1, 14.35, T, 3.33, 11.35, 11.5, 'liso', W);
  caja(0, 7.1, T, 3.33, 18.35, 18.5, 'liso', W);

  // ---------- set-back upper storey, with its oblique corner wall ----------
  const U = 4.6, U2 = 5.3, YS = 5.32;
  caja(0, 4.2, T, YS, U, U2, 'liso', W);
  caja(0, 6.6, T, YS, U2, 15, 'liso', W);
  cuad([4.2, T, U], [6.6, T, U2], [6.6, YS, U2], [4.2, YS, U], 'liso', W2);

  // slit window and main bedroom window
  ventana('frente', 1.68, 1.9, 4.2, 5.2, U, {vidrio: GL, marco: BR, grosor: 0.04});
  caja(1.6, 1.98, 4.13, 4.2, U - 0.1, U, 'liso', W);
  ventana('frente', 2.5, 3.68, 4.25, 5.22, U, {vidrio: 0x5b6469, marco: BR, grosor: 0.06, nx: 2, ny: 1});
  caja(2.4, 3.78, 4.17, 4.25, U - 0.12, U, 'liso', W);

  // small window on the oblique wall
  const ob = (x, y, o) => [x + 0.28 * o, y, U + (x - 4.2) * 0.7 / 2.4 - 0.96 * o];
  const obq = (a, b, c, d, o, m, col) => cuad(ob(a, c, o), ob(b, c, o), ob(b, d, o), ob(a, d, o), m, col);
  obq(5.4, 5.98, 4.22, 4.82, 0.02, 'metal', BR);
  obq(5.46, 5.92, 4.28, 4.76, 0.035, 'vidrio', GL);
  obq(5.675, 5.705, 4.28, 4.76, 0.045, 'metal', BR);
  obq(5.34, 6.04, 4.14, 4.22, 0.07, 'liso', W);
  cuad(ob(5.34, 4.22, 0), ob(6.04, 4.22, 0), ob(6.04, 4.22, 0.07), ob(5.34, 4.22, 0.07), 'liso', W);

  // broad overhanging roof slab with stepped fascia
  caja(0, 7.1, YS, 5.6, 4.0, 15.5, 'liso', 0xdcdfe1);
  caja(0, 7.1, 5.6, 5.68, 3.94, 15.56, 'concreto', 0xb4b8bb);
  techo(0.05, 7.05, 4.0, 15.5, 5.69, 'concreto', 0x9b9c9b);
  for (let i = 1; i < 8; i++) {
    const x = i * 0.89;
    caja(x, x + 0.015, YS, 5.6, 3.99, 4.0, 'liso', 0xb3b7ba);
  }
  caja(0, 7.1, YS - 0.03, YS + 0.02, 3.98, 4.06, 'metal', 0x8d9192);
  caja(3.1, 3.5, 5.68, 5.75, 9, 9.4, 'concreto', GREY);

  // ---------- inferred side and rear openings ----------
  ventana('der', 7.2, 8.6, 4.1, 5.1, 6.6, {vidrio: GL, marco: BR, nx: 2});
  ventana('der', 10.8, 12.2, 4.1, 5.1, 6.6, {vidrio: GL, marco: BR, nx: 2});
  ventana('fondo', 0.9, 2.5, 4.1, 5.1, 15, {vidrio: GL, marco: BR, nx: 2});
  ventana('fondo', 4.0, 5.6, 4.1, 5.1, 15, {vidrio: GL, marco: BR, nx: 2});
  ventana('fondo', 0.9, 2.7, 1.0, 2.2, 18.5, {vidrio: GL, marco: BR, nx: 2});
  caja(4.2, 5.1, 0, 2.1, 18.5, 18.55, 'metal', BR);
  ventana('fondo', 8.8, 10.4, 1.0, 2.2, 11.5, {vidrio: GL, marco: BR, nx: 2});
  ventana('fondo', 11.8, 13.4, 1.0, 2.2, 11.5, {vidrio: GL, marco: BR, nx: 2});
}
