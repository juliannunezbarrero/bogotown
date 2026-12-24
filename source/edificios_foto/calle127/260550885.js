export const medidas = { ancho: 22.6, fondo: 18.4, alto: 25.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xb0704f, L2 = 0x95593d, LC = 0xbd8060, CON = 0xb9b0a2, VD = 0x38444c, MR = 0x3a2c26, GR = 0x8b8780;
  const F = 0.5;      // front glass plane, set back behind the brick bands
  const R = 21.4;     // roof level
  const B = 'ladrillo';

  // ---------- Massing ----------
  const vol = (x0, x1, z0, z1) => {
    caja(x0, x1, 0, 3, z0, z1, 'concreto', CON);
    caja(x0, x1, 3, R, z0, z1, B, L);
  };
  vol(4.7, 22.3, F, 18.3);
  vol(22.3, 22.6, 2.4, 18.3);
  vol(3.3, 4.7, 1.0, 18.3);
  vol(1.9, 3.3, 2.5, 18.3);
  vol(0.6, 1.9, 5.7, 18.3);
  // chamfered corner
  cuad([1.9, 0, 2.5], [3.3, 0, 1.0], [3.3, 3, 1.0], [1.9, 3, 2.5], 'concreto', CON);
  cuad([1.9, 3, 2.5], [3.3, 3, 1.0], [3.3, R, 1.0], [1.9, R, 2.5], B, L);
  cuad([1.9, R, 2.5], [2.6, R, 1.75], [3.3, R, 1.0], [3.3, R, 2.5], 'concreto', GR);
  // roof finish
  techo(4.7, 22.3, F, 18.3, R + 0.02, 'concreto', GR);
  techo(1.9, 4.7, 2.5, 18.3, R + 0.02, 'concreto', GR);
  techo(0.6, 1.9, 5.7, 18.3, R + 0.02, 'concreto', GR);

  // ---------- Helpers ----------
  // triangular end of a projecting front band
  const punta = (xw, xf, y0, y1) => {
    cuad([xw, y0, F], [xf, y0, 0], [xf, y1, 0], [xw, y1, F], B, L);
    for (const y of [y0, y1])
      cuad([xw, y, F], [(xw + xf) / 2, y, F / 2], [xf, y, 0], [xf, y, F], B, LC);
  };
  const bandaFrente = (x0, x1, y0, y1, izq, der) => {
    const a = izq ? x0 + 0.5 : x0, b = der ? x1 - 0.5 : x1;
    caja(a, b, y0, y1, 0, F, B, L);
    caja(a, b, y1 - 0.12, y1, -0.04, 0, B, L2);
    caja(a, b, y0, y0 + 0.1, -0.03, 0, B, L2);
    if (izq) punta(x0, a, y0, y1);
    if (der) punta(x1, b, y0, y1);
  };
  // band around the chamfered corner bay
  const bandaEsquina = (y0, y1) => {
    caja(1.65, 1.9, y0, y1, 2.4, 5.7, B, L);
    cuad([1.65, y0, 2.4], [3.2, y0, 0.75], [3.2, y1, 0.75], [1.65, y1, 2.4], B, L);
    cuad([3.2, y0, 0.75], [3.3, y0, 1.0], [3.3, y1, 1.0], [3.2, y1, 0.75], B, L);
    for (const y of [y0, y1])
      cuad([1.65, y, 2.4], [3.2, y, 0.75], [3.3, y, 1.0], [1.9, y, 2.5], B, LC);
  };
  // point on the chamfer, pushed outwards by d
  const ch = (t, d, y) => [1.9 + 1.4 * t - 0.731 * d, y, 2.5 - 1.5 * t - 0.682 * d];
  const chq = (t0, t1, y0, y1, d, m, c) =>
    cuad(ch(t0, d, y0), ch(t1, d, y0), ch(t1, d, y1), ch(t0, d, y1), m, c);
  const ventEsquina = (y0, y1) => {
    chq(0.03, 0.95, y0, y1, 0.03, 'vidrio', VD);
    for (const t of [0.03, 0.48, 0.91]) chq(t, t + 0.04, y0, y1, 0.06, 'metal', MR);
    chq(0.03, 0.95, y0, y0 + 0.07, 0.06, 'metal', MR);
    chq(0.03, 0.95, y1 - 0.07, y1, 0.06, 'metal', MR);
  };

  // ---------- Six upper storeys ----------
  for (let i = 0; i < 6; i++) {
    const b0 = 3 + 3 * i, b1 = b0 + 1.4, w1 = b0 + 3;
    // main facade
    if (i === 5) {
      bandaFrente(4.7, 22.3, b0, b1, true, true);
      ventana('frente', 11.0, 13.1, b1, w1, F, {vidrio: VD, marco: MR, nx: 2});
      ventana('frente', 13.1, 14.95, b1, w1, F, {vidrio: 0xdfe6e6, marco: MR});
      ventana('frente', 14.95, 16.0, b1, w1, F, {vidrio: VD, marco: MR, nx: 2});
      caja(10.45, 10.85, b1, w1, 0.12, F, B, L);
      caja(16.05, 16.35, b1, w1, 0.12, F, B, L);
    } else {
      bandaFrente(4.7, 10.3, b0, b1, true, false);
      bandaFrente(16.4, 22.3, b0, b1, false, true);
    }
    ventana('frente', 4.8, 8.9, b1, w1, F, {vidrio: VD, marco: MR, nx: 2});
    ventana('frente', 8.9, 10.3, b1, w1, F, {vidrio: VD, marco: MR, nx: 2});
    ventana('frente', 16.4, 17.5, b1, w1, F, {vidrio: VD, marco: MR, nx: 2});
    ventana('frente', 17.5, 22.2, b1, w1, F, {vidrio: VD, marco: MR, nx: 3});
    // corner bay
    bandaEsquina(b0, b1);
    ventEsquina(b1, w1);
    ventana('izq', 2.6, 5.4, b1, w1, 1.9, {vidrio: VD, marco: MR, nx: 2});
    // left facade
    const z0 = i === 0 ? 8.4 : 6.5;
    caja(0.15, 0.6, b0, b1, z0, 18.1, B, L);
    caja(0.11, 0.15, b1 - 0.12, b1, z0, 18.1, B, L2);
    const n = i === 0 ? 3 : 4, paso = (17.9 - z0 - 0.1) / n;
    for (let k = 0; k < n; k++)
      ventana('izq', z0 + 0.1 + k * paso, z0 + 0.1 + (k + 1) * paso - 0.12, b1, w1, 0.6, {vidrio: VD, marco: MR, nx: 2});
    // back
    for (let k = 0; k < 5; k++)
      ventana('fondo', 2.0 + k * 4, 4.9 + k * 4, b1, w1, 18.3, {vidrio: VD, marco: MR, nx: 2});
  }

  // ---------- Central arched block ----------
  const cx = 13.3, r = 1.25, ys = 16.35, yt = 17.7, zf = 0.1, yb = 7.4;
  caja(10.9, cx - r, 3, 18, zf, F, B, L);
  caja(cx + r, 15.8, 3, 18, zf, F, B, L);
  caja(cx - r, cx + r, yt, 18, zf, F, B, L);
  caja(cx - r, cx + r, 3, yb, zf, F, B, L);
  pano('frente', cx - r, cx + r, yb, yt, 0.44, 'vidrio', VD);
  const N = 14;
  for (let k = 0; k < N; k++) {
    const a = Math.PI * k / N, b = Math.PI * (k + 1) / N;
    const xa = cx - r * Math.cos(a), ya = ys + r * Math.sin(a);
    const xb = cx - r * Math.cos(b), y2 = ys + r * Math.sin(b);
    cuad([xa, ya, zf], [xb, y2, zf], [xb, yt, zf], [xa, yt, zf], B, L);
    cuad([xa, ya, zf], [xb, y2, zf], [xb, y2, F], [xa, ya, F], B, L2);
    const q = r + 0.22;
    cuad([xa, ya, zf - 0.02], [xb, y2, zf - 0.02],
      [cx - q * Math.cos(b), ys + q * Math.sin(b), zf - 0.02],
      [cx - q * Math.cos(a), ys + q * Math.sin(a), zf - 0.02], B, L2);
  }
  for (const x of [cx - r + 0.03, cx - 0.45, cx + 0.45, cx + r - 0.03])
    caja(x - 0.03, x + 0.03, yb, ys, 0.38, F, 'metal', MR);
  for (const y of [7.43, 9, 10.4, 12, 13.4, 15, ys])
    caja(cx - r, cx + r, y - 0.04, y + 0.04, 0.37, F, 'metal', MR);
  for (const g of [Math.PI / 4, Math.PI / 2, 3 * Math.PI / 4]) {
    const c = Math.cos(g), s = Math.sin(g), e = 0.03;
    cuad([cx - e * s, ys + e * c, 0.39], [cx + e * s, ys - e * c, 0.39],
      [cx + r * c + e * s, ys + r * s - e * c, 0.39], [cx + r * c - e * s, ys + r * s + e * c, 0.39], 'metal', MR);
  }
  ventana('frente', 12.2, 14.4, 4.4, 6, zf, {vidrio: VD, marco: MR, nx: 2});
  // dark recessed slots either side of the arched block
  ventana('frente', 10.32, 10.88, 3.1, 18, F, {vidrio: 0x263038, marco: MR, ny: 10});
  ventana('frente', 15.82, 16.38, 3.1, 18, F, {vidrio: 0x263038, marco: MR, ny: 10});

  // ---------- Parapets and brick cornice ----------
  bandaFrente(4.7, 22.3, 21, 22.6, true, true);
  caja(5.2, 21.8, 22.42, 22.6, -0.12, 0, B, LC);
  for (let k = 0; k < 41; k++)
    caja(5.25 + k * 0.405, 5.43 + k * 0.405, 22.2, 22.42, -0.09, 0, B, L2);
  caja(4.7, 4.95, R, 22.6, F, 18.3, B, L);
  caja(22.05, 22.3, R, 22.6, F, 18.3, B, L);
  caja(4.95, 22.05, R, 22.4, 18.05, 18.3, B, L);
  caja(4.95, 22.05, R, 22.6, F, 0.7, B, L);
  bandaEsquina(21, 22.1);
  cuad([1.9, R, 2.5], [3.3, R, 1.0], [3.3, 22.1, 1.0], [1.9, 22.1, 2.5], B, L);
  caja(3.3, 4.7, R, 22.1, 1.0, 1.25, B, L);
  caja(1.9, 2.1, R, 22.1, 2.5, 5.7, B, L);
  caja(0.6, 1.9, R, 22.1, 5.7, 5.95, B, L);
  caja(0.15, 0.6, 21, 22.1, 6.5, 18.1, B, L);
  caja(0.6, 0.8, R, 22.1, 5.95, 18.3, B, L);
  caja(0.8, 4.7, R, 22.1, 18.05, 18.3, B, L);
  for (let k = 0; k < 24; k++)
    caja(0.08, 0.15, 21.75, 21.95, 6.6 + k * 0.48, 6.8 + k * 0.48, B, L2);

  // ---------- Vertical name sign ----------
  const letras = 'PIRAMIDE SIETE II';
  for (let k = 0; k < 15; k++) {
    const t = k === 14 ? 'II' : letras.charAt(k);
    if (t === ' ') continue;
    const y = 14.4 - k * 0.7;
    aviso('frente', 3.65, 4.35, y - 0.6, y, 0.97, t, {fondo: L, tinta: 0x1d1917});
  }

  // ---------- Ground floor ----------
  for (const [a, b] of [[5.1, 7.4], [7.8, 10.2], [11.1, 13.0], [16.6, 19.0]])
    ventana('frente', a, b, 0.5, 2.8, F, {vidrio: 0x2b343a, marco: MR, nx: 2});
  ventana('frente', 13.6, 15.5, 0.05, 2.7, F, {vidrio: 0xaeb8ba, marco: 0xd0ccc4, nx: 2});
  caja(19.4, 22.2, 0, 3, 0.3, F, B, L2);
  for (const x of [4.7, 7.45, 10.35, 13.1, 15.8, 19.05])
    caja(x, x + 0.32, 0, 3, 0.08, F, 'concreto', 0xc6bdaf);
  chq(0.15, 0.85, 0.1, 2.7, 0.03, 'vidrio', 0x2b343a);
  for (const t of [0.12, 0.48, 0.84]) chq(t, t + 0.05, 0.1, 2.7, 0.06, 'metal', MR);
  // side entrance
  ventana('izq', 2.9, 5.2, 0.05, 2.7, 1.9, {vidrio: 0x2b343a, marco: MR, nx: 3});
  caja(1.4, 1.9, 0, 0.16, 2.6, 5.5, 'concreto', CON);
  for (let k = 0; k < 5; k++) {
    const z = 6.2 + k * 2.4;
    ventana('izq', z + 0.35, z + 2.05, 0.4, 2.7, 0.6, {vidrio: 0x2b343a, marco: MR, nx: 2});
    caja(0.25, 0.6, 0, 3, z - 0.15, z + 0.2, 'concreto', 0xc6bdaf);
  }
  // small arched window on the left facade
  const zc = 7.2, ra = 0.75, ya0 = 4.9;
  pano('izq', zc - ra, zc + ra, 3.4, ya0, 0.56, 'vidrio', VD);
  for (let k = 0; k < 8; k++) {
    const a = Math.PI * k / 8, b = Math.PI * (k + 1) / 8, m = (a + b) / 2, q = ra + 0.2;
    const P = (g, rr, x) => [x, ya0 + rr * Math.sin(g), zc - rr * Math.cos(g)];
    cuad([0.56, ya0, zc], P(a, ra, 0.56), P(m, ra, 0.56), P(b, ra, 0.56), 'vidrio', VD);
    cuad(P(a, ra, 0.52), P(b, ra, 0.52), P(b, q, 0.52), P(a, q, 0.52), B, L2);
  }
  caja(0.5, 0.6, 3.4, 5.6, zc - 0.03, zc + 0.03, 'metal', MR);
  caja(0.5, 0.6, ya0 - 0.03, ya0 + 0.03, zc - ra, zc + ra, 'metal', MR);
  for (const s of [-1, 1])
    caja(0.5, 0.6, 3.4, ya0, zc + s * 0.85 - 0.1, zc + s * 0.85 + 0.1, B, L2);
  // back ground floor
  for (let k = 0; k < 5; k++)
    ventana('fondo', 2.0 + k * 4, 4.9 + k * 4, 1, 2.6, 18.3, {vidrio: VD, marco: MR, nx: 2});

  // ---------- Rooftop ----------
  // glazed terrace room with sloping canopy, left side
  caja(1.3, 4.5, R, 23.3, 8, 13, 'vidrio', 0x4d5f60);
  for (const z of [8, 9.6, 11.2, 12.9])
    for (const x of [1.22, 4.42])
      caja(x, x + 0.1, R, 24.0 - (z - 7.4) * 0.1, z, z + 0.1, 'metal', 0x3c4a44);
  inclinado(0.9, 4.65, 24.0, 7.4, 23.4, 13.4, 'metal', 0x64766e);
  for (const x of [0.9, 2.1, 3.3, 4.57])
    cuad([x, 23.86, 7.4], [x, 23.26, 13.4], [x, 23.4, 13.4], [x, 24.0, 7.4], 'metal', 0x3c4a44);
  // lift and machine room
  caja(11, 16, R, 23.8, 9, 14, B, L);
  caja(10.85, 16.15, 23.8, 23.95, 8.85, 14.15, 'concreto', GR);
  ventana('frente', 12, 13.4, 22.3, 23.3, 9, {vidrio: VD, marco: MR});
  // telecom masts
  const mastiles = [[11.3, 9.4, 25.4], [12.5, 10.5, 25.0], [13.7, 9.3, 25.8], [14.8, 10.8, 25.2], [15.7, 9.5, 25.6]];
  for (const [x, z, h] of mastiles) {
    caja(x - 0.04, x + 0.04, 23.95, h, z - 0.04, z + 0.04, 'metal', 0xb8b8b4);
    caja(x - 0.13, x + 0.13, h - 0.95, h - 0.15, z - 0.14, z - 0.03, 'liso', 0xd6d3cc);
  }
}
