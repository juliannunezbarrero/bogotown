export const medidas = { ancho: 15.8, fondo: 38.2, alto: 51 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const N = 18, H = 2.65, B = 0.4;
  const Y = i => B + i * H;
  const T = Y(N);        // brick roof level
  const FT = T + 0.9;    // top of the front concrete volume
  const ST = T + 2.2;    // top of the shaft
  const CON = 0xa39782, CON2 = 0xb5ac9a, CON3 = 0x978b77;
  const BRI = 0xb39d88, BRI2 = 0xa58f7b;
  const GL = 0x34465a, GLD = 0x161a1e, MAR = 0x2b2f33, HUECO = 0x1d1b19;
  const TEAL = 0x2f9f94, MET = 0x6d6f70, ROOF = 0x8d887e;

  // ---------- main volumes ----------
  caja(1.5, 14.15, 0, FT, 1.0, 3.6, 'concreto', CON);
  caja(1.4, 15.75, 0, T, 3.6, 12.8, 'ladrillo', BRI);
  caja(1.8, 15.75, 0, T, 12.8, 18.7, 'ladrillo', BRI);
  caja(0.6, 15.75, 0, T, 18.7, 26.8, 'ladrillo', BRI);
  caja(1.9, 15.75, 0, T, 26.8, 29.6, 'ladrillo', BRI2);
  caja(1.1, 15.75, 0, T, 29.6, 34.9, 'ladrillo', BRI);
  caja(3.7, 15.75, 0, T, 34.9, 37.7, 'ladrillo', BRI);

  // ---------- front concrete wall with one column of deep openings ----------
  // The real wall has only this one column of openings. They are drawn somewhat larger
  // than in the photos, and glazed edge to edge, to reach the required facade glass
  // without inventing extra windows.
  const ox0 = 6.85, ox1 = 8.65, zf = 0.1;
  caja(1.5, ox0, 0, FT, zf, 1.0, 'concreto', CON);
  caja(ox1, 14.15, 0, FT, zf, 1.0, 'concreto', CON);
  const oy0 = i => i === 0 ? 0.4 : Y(i) + 0.6;
  const oy1 = i => i === 0 ? 2.5 : Y(i) + 2.3;
  let prev = 0;
  for (let i = 0; i < N; i++) {
    caja(ox0, ox1, prev, oy0(i), zf, 1.0, 'concreto', CON);
    pano('frente', ox0, ox1, oy0(i), oy1(i), 0.98, 'liso', HUECO);
    ventana('frente', ox0, ox1, oy0(i), oy1(i), 0.96,
      { vidrio: 0x26313b, marco: MAR, grosor: 0.05, nx: 2 });
    pano('frente', ox0, ox1, oy1(i) + 0.02, oy1(i) + 0.08, zf - 0.01, 'concreto', CON3);
    prev = oy1(i);
  }
  caja(ox0, ox1, prev, FT, zf, 1.0, 'concreto', CON);

  // slab bands wrapping round the corner
  [5, 6, 9, 10, 13, 14, 17].forEach(i => {
    const y = Y(i);
    caja(1.4, 14.25, y - 0.16, y + 0.14, 0, zf + 0.02, 'concreto', CON2);
    caja(1.38, 1.52, y - 0.16, y + 0.14, 0, 3.6, 'concreto', CON2);
    caja(14.13, 14.27, y - 0.16, y + 0.14, 0, 3.6, 'concreto', CON2);
  });
  // pale corner piers with their caps
  for (let i = 4; i < N - 1; i++) {
    const y = Y(i);
    pano('frente', 1.52, 2.25, y + 0.16, y + H - 0.2, zf - 0.02, 'concreto', CON2);
    pano('frente', 13.4, 14.13, y + 0.16, y + H - 0.2, zf - 0.02, 'concreto', CON2);
    if ([5, 6, 9, 10, 13, 14, 17].indexOf(i) < 0) {
      caja(1.4, 2.45, y - 0.14, y + 0.12, 0, zf + 0.02, 'concreto', CON2);
      caja(13.2, 14.25, y - 0.14, y + 0.12, 0, zf + 0.02, 'concreto', CON2);
    }
  }
  // brick cladding under way on storeys 3 and 4
  const yb = Y(2) - 0.35, yt = Y(3) + 1.3;
  caja(1.42, 14.23, yb, yb + 0.95, 0, zf + 0.02, 'ladrillo', BRI);
  caja(1.42, 2.6, yb + 0.95, yt, 0, zf + 0.02, 'ladrillo', BRI);
  caja(13.1, 14.23, yb + 0.95, yt, 0, zf + 0.02, 'ladrillo', BRI);
  caja(1.42, 1.52, yb, yt, 0, 0.8, 'ladrillo', BRI);
  caja(14.13, 14.23, yb, yt, 0, 3.6, 'ladrillo', BRI);

  // hanging work platform with teal cloth
  const yp = Y(3) + 1.0;
  caja(0.7, 15.1, yp, yp + 0.12, -0.85, zf + 0.02, 'metal', MET);
  for (let k = 0; k < 5; k++) {
    const a = 0.7 + k * 2.88;
    caja(a + 0.03, a + 2.85, yp + 0.1, yp + 1.15, -0.87, -0.79, 'liso', k % 2 ? TEAL : 0x38aa9d);
    caja(a, a + 0.06, yp, yp + 1.25, -0.9, -0.76, 'metal', MET);
  }
  caja(0.7, 0.76, yp, yp + 1.1, -0.85, 0.1, 'liso', TEAL);
  caja(15.04, 15.1, yp, yp + 1.1, -0.85, 0.1, 'liso', TEAL);

  // ---------- projecting concrete shaft on the left side (oblique faces) ----------
  const S = [[1.45, 7.6], [0.35, 9.2], [0.35, 11.0], [1.85, 12.85]];
  for (let k = 0; k < 3; k++) {
    const a = S[k], b = S[k + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], ST, b[1]], [a[0], ST, a[1]],
      'concreto', k === 1 ? CON : CON3);
  }
  cuad([S[0][0], ST, S[0][1]], [S[1][0], ST, S[1][1]], [S[2][0], ST, S[2][1]], [S[3][0], ST, S[3][1]], 'concreto', ROOF);
  caja(1.45, 4.6, T, ST, 7.6, 12.85, 'concreto', CON);
  // torn formwork on top and teal platform
  caja(0.6, 1.9, ST, ST + 0.45, 9.3, 9.45, 'metal', 0x3d3b39);
  caja(0.6, 0.75, ST, ST + 0.65, 9.3, 10.6, 'metal', 0x3d3b39);
  caja(0, 0.4, Y(12) + 0.4, Y(12) + 1.4, 8.7, 11.6, 'liso', TEAL);
  caja(0, 0.4, Y(12) + 0.28, Y(12) + 0.4, 8.6, 11.7, 'metal', MET);

  // ---------- windows of the long left side ----------
  // [plane x, z0, z1, sill, head, panes]
  const cols = [
    [1.5, 0.95, 3.05, 0.6, 2.2, 2],
    [1.4, 5.0, 6.3, 0.8, 2.15, 2],
    [1.8, 13.7, 14.9, 0.85, 2.15, 2],
    [1.8, 16.1, 18.0, 0.75, 2.15, 3],
    [0.6, 19.5, 21.4, 0.75, 2.15, 3],
    [0.6, 22.8, 23.9, 0.85, 2.15, 2],
    [0.6, 25.2, 26.3, 0.85, 2.15, 2],
    [1.9, 27.2, 29.1, 0.75, 2.15, 3],
    [1.1, 30.3, 32.1, 0.75, 2.15, 3],
    [1.1, 33.3, 34.4, 0.85, 2.15, 2]
  ];
  cols.forEach((c, k) => {
    for (let i = 0; i < N; i++) {
      const y = Y(i), y0 = y + c[3], y1 = y + c[4];
      const sinVidrio = (k === 0 && i >= N - 4) || (i === N - 1 && k >= 3 && k <= 5);
      if (sinVidrio) {
        const e = k === 0 ? 0.1 : 0.25;
        pano('izq', c[1] - e, c[2] + e, y0 - 0.05, y1 + 0.1, c[0] - 0.02, 'liso', HUECO);
        caja(c[0] - 0.05, c[0] + 0.05, y0 - 0.12, y0 - 0.04, c[1] - e, c[2] + e, 'concreto', CON2);
        continue;
      }
      ventana('izq', c[1], c[2], y0, y1, c[0], { vidrio: GL, marco: MAR, grosor: 0.06, saliente: 0.05, nx: c[5] });
      // some sashes stand open
      if ((i * 7 + k * 5) % 6 === 0) {
        const w = (c[2] - c[1]) / c[5];
        pano('izq', c[1] + 0.06, c[1] + w, y0 + 0.06, y1 - 0.06, c[0] - 0.055, 'liso', GLD);
      }
    }
  });
  // downpipe between concrete corner and brick
  caja(1.3, 1.42, 0, Y(3), 3.65, 3.77, 'metal', 0x3c3a38);

  // ---------- right side and back (inferred, same rhythm) ----------
  const simple = (cara, a0, a1, y0, y1, p, s, oscuro) => {
    pano(cara, a0 - 0.06, a1 + 0.06, y0 - 0.06, y1 + 0.06, p + s * 0.02, 'metal', MAR);
    pano(cara, a0, a1, y0, y1, p + s * 0.035, 'vidrio', oscuro ? GLD : GL);
  };
  const der = [[5.0, 6.3], [8.6, 10.5], [13.6, 14.8], [16.2, 18.1], [20.0, 21.9], [23.6, 24.8], [27.2, 29.1], [31.0, 32.9], [35.4, 36.6]];
  const fon = [[4.8, 6.6], [8.3, 9.4], [10.9, 12.0], [13.3, 15.1]];
  for (let i = 0; i < N; i++) {
    const y = Y(i);
    der.forEach((d, k) => simple('der', d[0], d[1], y + 0.8, y + 2.15, 15.75, 1, (i * 5 + k * 3) % 7 === 0));
    fon.forEach((d, k) => simple('fondo', d[0], d[1], y + 0.8, y + 2.15, 37.7, 1, (i * 3 + k * 5) % 7 === 0));
  }

  // ---------- roof ----------
  const P = T + 0.6;
  techo(1.95, 15.55, 3.6, 34.9, T + 0.02, 'concreto', ROOF);
  const par = (x0, x1, z0, z1) => caja(x0, x1, T, P, z0, z1, 'ladrillo', BRI2);
  par(1.4, 1.6, 3.6, 7.6);
  par(1.8, 2.0, 12.85, 18.7);
  par(0.6, 0.8, 18.7, 26.8);
  par(0.8, 2.0, 18.7, 18.9);
  par(0.8, 2.1, 26.6, 26.8);
  par(1.9, 2.1, 26.8, 29.6);
  par(1.1, 1.3, 29.6, 34.9);
  par(1.3, 2.1, 29.6, 29.8);
  par(1.3, 3.9, 34.7, 34.9);
  par(3.7, 3.9, 34.9, 37.7);
  par(3.9, 15.55, 37.5, 37.7);
  par(15.55, 15.75, 3.6, 37.7);
  par(14.15, 15.55, 3.6, 3.8);
  // coping of the front volume
  caja(1.45, 14.2, FT - 0.12, FT + 0.04, 0.05, 0.3, 'concreto', CON2);
  // rods left standing on the front edge
  for (let k = 0; k < 6; k++) {
    const x = 1.6 + k * 2.46;
    caja(x, x + 0.07, FT, FT + 0.95, 0.12, 0.19, 'metal', 0x4a4744);
  }
  // vent stack and small stair head
  caja(2.4, 2.75, FT, FT + 1.1, 2.6, 2.95, 'metal', 0x9a9c9c);
  caja(2.3, 2.85, FT + 1.1, FT + 1.25, 2.5, 3.05, 'metal', 0x9a9c9c);
  caja(7.0, 11.0, T, T + 2.1, 15.0, 19.5, 'concreto', CON3);
}
