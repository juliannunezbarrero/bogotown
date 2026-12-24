export const medidas = { ancho: 33, fondo: 29, alto: 21.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa56c59, BR2 = 0x8a5546, CO = 0x9a917b, CO2 = 0x857d69, CL = 0xb9b3a3;
  const GL = 0x7f929f, GD = 0x46525a, MA = 0x2c2521, SOF = 0x6a463c, TEJA = 0x9b5a44;
  const F = 0.8, TL = 4, TR = 31, DX = 32.3, IX = 2.2, TOP = 18.6;
  const B = (x0, x1, y0, y1, z0, z1, c) => caja(x0, x1, y0, y1, z0, z1, 'ladrillo', c === undefined ? BR : c);
  const C = (x0, x1, y0, y1, z0, z1, c) => caja(x0, x1, y0, y1, z0, z1, 'concreto', c === undefined ? CO : c);
  const soff = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c === undefined ? SOF : c);
  // window with brick sill and a narrow side pane (side: -1 low end, 1 high end, 0 none)
  const win = (cara, a0, a1, y0, y1, p, side, nx, vid) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: vid || GL, marco: MA, nx: nx || 1, ny: 1 });
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0 - 0.05, a1 + 0.05, y0 - 0.2, y0 - 0.02, p + s * 0.02, 'ladrillo', BR2);
    if (side) {
      const w = Math.min(0.42, (a1 - a0) * 0.35);
      const m = side < 0 ? a0 + w : a1 - w;
      pano(cara, m - 0.04, m + 0.04, y0, y1, p + s * 0.055, 'metal', MA);
    }
  };

  // ---------- MASSING ----------
  B(4.4, 30.8, 0, 3.7, 2.3, 25);              // recessed ground floor
  B(TL, TR, 3.7, TOP, 1.9, 3.4);              // front core
  B(3, 31.5, 3.7, TOP, 3.4, 25);              // main core
  B(3, 26, 0, TOP, 25, 28.4);                 // rear extension
  B(0.35, 4.4, 0, 6.9, 3.3, 28.4);            // low left wing
  techo(0.4, 2.2, 3.4, 28.3, 6.93, 'concreto', 0x77716a);

  // front brick skin around the recesses
  B(TL, 8.35, 3.7, TOP, F, 1.9);
  B(8.35, 10.05, 3.7, 10.2, F, 1.9);
  B(10.05, 13, 3.7, TOP, F, 1.9);
  B(13, 15.2, 3.7, 3.95, F, 1.9);
  B(13, 15.2, 7.0, 7.4, F, 1.9);
  B(15.2, 17.1, 3.7, 7.4, F, 1.9);
  B(13, 17.1, 10.3, TOP, F, 1.9);
  B(17.1, 20.7, 3.7, TOP, F, 1.9);
  B(20.7, 25.5, 3.7, 10.2, F, 1.9);
  B(25.5, TR, 3.7, TOP, F, 1.9);
  soff(13, 15.2, F, 1.9, 6.99);
  soff(13, 17.1, F, 1.9, 10.29);
  soff(TL, TR, F, 2.3, 3.69);

  // right side skin
  const D = (z0, z1, y0, y1) => B(31.5, DX, y0, y1, z0, z1);
  D(3.4, 6.1, 3.7, TOP);
  D(6.1, 10.75, 3.7, 10.5);
  D(6.1, 10.75, 18.1, TOP);
  D(10.75, 13.8, 3.7, TOP);
  D(13.8, 15.3, 3.7, 7.3);
  D(13.8, 15.3, 10, TOP);
  D(15.3, 17.85, 3.7, TOP);
  D(17.85, 19.55, 3.7, 10.2);
  D(19.55, 25, 3.7, TOP);
  soff(31.5, DX, 6.1, 10.75, 18.09);
  soff(31.5, DX, 13.8, 15.3, 9.99);
  soff(30.8, DX, 3.4, 25, 3.69);

  // left side skin
  B(IX, 3, 6.7, TOP, 3.4, 11);
  B(IX, 3, 6.7, 10.5, 11, 15.5);
  B(IX, 3, 18.1, TOP, 11, 15.5);
  B(IX, 3, 6.7, TOP, 15.5, 28.4);
  soff(IX, 3, 11, 15.5, 18.09);

  // projecting box on third floor, left end
  B(3.6, 7.0, 6.8, 10.6, 0.1, 3.4);
  soff(3.6, 7.0, 0.1, 3.4, 6.79);
  B(3.55, 7.05, 10.45, 10.65, 0.06, 3.4, BR2);
  win('izq', 0.8, 2.6, 8.0, 9.8, 3.6, 1);

  // small turret with porthole
  B(11.6, 13.0, 3.75, 7.55, 0.35, F);
  B(11.55, 13.05, 7.3, 7.6, 0.3, F, BR2);
  soff(11.6, 13.0, 0.35, F, 3.74);
  const oct = (r, z, mat, col) => {
    const k = r * 0.414, cx = 12.2, cy = 6.25;
    cuad([cx - k, cy + r, z], [cx + k, cy + r, z], [cx + r, cy + k, z], [cx - r, cy + k, z], mat, col);
    cuad([cx - r, cy + k, z], [cx + r, cy + k, z], [cx + r, cy - k, z], [cx - r, cy - k, z], mat, col);
    cuad([cx - r, cy - k, z], [cx + r, cy - k, z], [cx + k, cy - r, z], [cx - k, cy - r, z], mat, col);
  };
  oct(0.36, 0.33, 'ladrillo', BR2);
  oct(0.27, 0.31, 'vidrio', GD);

  // ---------- CORNICE ----------
  const corn = (x0, x1) => {
    C(x0, x1, TOP, 19.6, 0.5, 1.9);
    C(x0, x1, 18.35, TOP, 0.67, F, CO2);
    soff(x0, x1, 0.5, F, TOP - 0.005, CO2);
  };
  corn(3.7, 8.35); corn(10.05, 20.7); corn(25.5, 31.3);
  C(3.7, 31.3, TOP, 19.6, 1.9, 3.1);
  C(1.9, 31.5, TOP, 19.6, 3.1, 25.3);
  C(1.9, 26.2, TOP, 19.6, 25.3, 28.7);
  for (const [a, b] of [[3.1, 17.85], [19.55, 25.3]]) {
    C(31.5, 32.6, TOP, 19.6, a, b);
    soff(DX, 32.6, a, b, TOP - 0.005, CO2);
  }
  C(DX, DX + 0.13, 18.35, TOP, 3.4, 17.85, CO2);
  C(DX, DX + 0.13, 18.35, TOP, 19.55, 25, CO2);
  C(IX - 0.13, IX, 18.35, TOP, 3.4, 28.4, CO2);
  soff(1.9, IX, 3.1, 28.7, TOP - 0.005, CO2);
  soff(3.7, 4, 0.5, 3.4, TOP - 0.005, CO2);
  soff(31, 31.3, 0.5, 3.4, TOP - 0.005, CO2);

  // ---------- ROOF: low terracotta hip ----------
  const a = [2.6, 19.6, 4], b = [31.6, 19.6, 4], c = [31.6, 19.6, 24.6], d = [2.6, 19.6, 24.6];
  const e = [9, 20.9, 9.5], f = [25.5, 20.9, 9.5], g = [25.5, 20.9, 19.5], h = [9, 20.9, 19.5];
  cuad(a, b, f, e, 'ladrillo', TEJA);
  cuad(b, c, g, f, 'ladrillo', TEJA);
  cuad(c, d, h, g, 'ladrillo', TEJA);
  cuad(d, a, e, h, 'ladrillo', TEJA);
  techo(9, 25.5, 9.5, 19.5, 20.9, 'ladrillo', TEJA);
  B(2.8, 7.2, 19.6, 21.4, 15.5, 21.5, BR2);
  C(2.7, 7.3, 21.4, 21.5, 15.4, 21.6, CO2);

  // ---------- CONCRETE BAYS WITH ARCHED CREST ----------
  // P(a, y, d): a along the wall, d inward from the bay's front
  const bay = (P, Bx, cen, ho, t, y0, spring, shoulder, peak, cap, dep, n) => {
    const r = ho - t;
    Bx(cen - ho, cen - r, y0, spring, 0, dep);
    Bx(cen + r, cen + ho, y0, spring, 0, dep);
    Bx(cen - r, cen + r, y0, y0 + 0.3, 0, dep);
    const q = (p0, p1, p2, p3, col) => cuad(P(...p0), P(...p1), P(...p2), P(...p3), 'concreto', col);
    q([cen - ho, y0 - 0.01, 0], [cen + ho, y0 - 0.01, 0], [cen + ho, y0 - 0.01, dep], [cen - ho, y0 - 0.01, dep], CO2);
    q([cen - r, y0 + 0.3, dep - 0.02], [cen + r, y0 + 0.3, dep - 0.02], [cen + r, spring, dep - 0.02], [cen - r, spring, dep - 0.02], CO);
    const inn = u => Math.abs(u) >= r ? spring : spring + Math.sqrt(r * r - u * u);
    const out = u => Math.min(cap, shoulder + (1 - Math.abs(u) / ho) * (peak - shoulder));
    const us = [-ho];
    for (let i = 0; i <= n; i++) us.push(-r * Math.cos(Math.PI * i / n));
    us.push(ho);
    for (let i = 0; i < us.length - 1; i++) {
      const u = us[i], v = us[i + 1], A = cen + u, Z = cen + v;
      q([A, inn(u), 0], [Z, inn(v), 0], [Z, out(v), 0], [A, out(u), 0], CO);
      q([A, inn(u), 0], [Z, inn(v), 0], [Z, inn(v), dep], [A, inn(u), dep], CO2);
      q([A, out(u), 0], [Z, out(v), 0], [Z, out(v), dep], [A, out(u), dep], CO2);
      q([A, spring, dep - 0.02], [Z, spring, dep - 0.02], [Z, out(v), dep - 0.02], [A, out(u), dep - 0.02], CO);
    }
    q([cen - ho, spring, 0], [cen - ho, spring, dep], [cen - ho, shoulder, dep], [cen - ho, shoulder, 0], CO);
    q([cen + ho, spring, 0], [cen + ho, spring, dep], [cen + ho, shoulder, dep], [cen + ho, shoulder, 0], CO);
  };
  const PF = (s, y, q) => [s, y, q];
  const BF = (s0, s1, y0, y1, d0, d1) => C(s0, s1, y0, y1, d0, d1);
  const XB = 32.85;
  const PD = (s, y, q) => [XB - q, y, s];
  const BD = (s0, s1, y0, y1, d0, d1) => C(XB - d1, XB - d0, y0, y1, s0, s1);
  bay(PF, BF, 23.1, 2.4, 0.4, 10.2, 18.2, 19.3, 21.1, 20.9, 1.9, 12);
  bay(PF, BF, 9.2, 0.85, 0.27, 10.0, 19.2, 19.75, 21.0, 20.6, 1.9, 6);
  bay(PD, BD, 18.7, 0.85, 0.27, 10.0, 19.2, 19.75, 21.0, 20.6, 1.35, 6);

  const rows = [11.1, 13.9, 16.7];

  // slim bays: ledges and little windows
  rows.forEach((y, i) => {
    if (i > 0) {
      C(8.62, 9.78, y - 0.75, y - 0.1, 0.9, 1.88, CO2);
      soff(8.62, 9.78, 0.9, 1.88, y - 0.76);
    }
    ventana('frente', 9.0, 9.6, y + 0.2, y + 1.0, 1.88, { vidrio: GD, marco: MA });
    if (i > 0) C(31.52, 32.2, y - 0.75, y - 0.1, 18.12, 19.28, CO2);
    ventana('der', 18.4, 19.0, y + 0.2, y + 1.0, 31.52, { vidrio: GD, marco: MA });
  });

  // main bay: curved balconies
  rows.forEach((y, i) => {
    const N = 8, w = 2.0, bul = i === 0 ? 0.55 : 0.95, y0 = i === 0 ? 10.5 : y - 0.85, y1 = i === 0 ? 11.0 : y + 0.05;
    const zf = u => 0.6 - bul * (1 - (u / w) * (u / w));
    for (let k = 0; k < N; k++) {
      const u = -w + 2 * w * k / N, v = -w + 2 * w * (k + 1) / N;
      const A = 23.1 + u, Z = 23.1 + v, za = zf(u), zb = zf(v);
      cuad([A, y0, za], [Z, y0, zb], [Z, y1, zb], [A, y1, za], 'concreto', CL);
      cuad([A, y1, za], [Z, y1, zb], [Z, y1, zb + 0.15], [A, y1, za + 0.15], 'concreto', CO);
      cuad([A, y0, za], [Z, y0, zb], [Z, y0, 1.88], [A, y0, 1.88], 'liso', SOF);
      cuad([A, y0 + 0.12, za], [Z, y0 + 0.12, zb], [Z, y0 + 0.12, 1.88], [A, y0 + 0.12, 1.88], 'concreto', CO2);
    }
    ventana('frente', 21.35, 22.1, y + 0.45, y + 1.15, 1.88, { vidrio: GD, marco: MA });
    ventana('frente', 22.5, 24.7, y - 0.3, y + 1.2, 1.88, { vidrio: GL, marco: MA, nx: 3 });
  });
  C(21.1, 25.1, 18.05, 18.3, 1.2, 1.88, CO2);
  soff(21.1, 25.1, 1.2, 1.88, 18.04);
  // teal emblem with heart
  caja(22.5, 23.7, 18.4, 19.95, 1.7, 1.88, 'liso', 0x2f8379);
  cuad([23.1, 18.95, 1.68], [23.42, 19.3, 1.68], [23.25, 19.5, 1.68], [23.1, 19.38, 1.68], 'liso', 0xa8322f);
  cuad([23.1, 18.95, 1.68], [22.78, 19.3, 1.68], [22.95, 19.5, 1.68], [23.1, 19.38, 1.68], 'liso', 0xa8322f);
  pano('frente', 22.93, 22.99, 18.5, 18.92, 1.68, 'liso', 0xe5e2d4);
  pano('frente', 23.21, 23.27, 18.5, 18.92, 1.68, 'liso', 0xe5e2d4);
  pano('frente', 22.8, 23.4, 19.62, 19.68, 1.68, 'liso', 0xd8c98c);

  // ---------- FRONT WINDOWS ----------
  rows.forEach(y => {
    win('frente', 5.6, 7.5, y, y + 1.25, F, 1);
    win('frente', 10.6, 12.5, y, y + 1.25, F, -1);
    win('frente', 13.0, 13.9, y + 0.5, y + 1.15, F, 1);
    win('frente', 15.05, 16.8, y, y + 1.25, F, 1);
    win('frente', 17.9, 19.7, y, y + 1.25, F, -1);
    win('frente', 26.4, 28.4, y, y + 1.25, F, 1);
  });
  // third floor
  win('frente', 7.5, 12.6, 8.2, 9.55, F, 1, 4);
  win('frente', 13.5, 15.15, 8.1, 9.5, 1.9, 1);
  win('frente', 16.0, 16.75, 8.95, 9.45, 1.9, 1);
  win('frente', 18.8, 19.65, 8.8, 9.5, F, -1);
  win('frente', 23.85, 24.8, 8.8, 9.5, F, 1);
  win('frente', 28.2, 29.1, 8.8, 9.5, F, 1);
  C(13.1, 17.0, 7.4, 7.85, 0.84, 1.04, CL);
  // second floor
  win('frente', 4.45, 5.15, 5.85, 6.45, F, 0, 1, GD);
  win('frente', 5.6, 7.75, 5.2, 6.55, F, -1, 2);
  win('frente', 8.95, 11.3, 5.2, 6.55, F, -1, 2);
  win('frente', 13.5, 15.05, 5.2, 6.6, 1.9, 1);
  win('frente', 15.95, 20.3, 5.2, 6.6, F, -1, 3);
  win('frente', 20.95, 21.9, 5.2, 6.6, F, 0);
  win('frente', 22.8, 26.05, 5.2, 6.6, F, -1, 2);
  win('frente', 26.6, 30.95, 5.2, 6.65, F, 1, 4);
  C(13.15, 15.05, 3.95, 4.5, 0.84, 1.04, CL);
  for (const x of [13.7, 16.4]) caja(x, x + 0.14, 7.6, 7.72, 0.78, 0.86, 'metal', 0x3a3632);
  caja(14.0, 14.14, 4.2, 4.32, 0.78, 0.86, 'metal', 0x3a3632);
  aviso('frente', 19.8, 26.3, 4.15, 4.8, F - 0.03, 'CLINICA VASCULAR NAVARRA', { fondo: BR, tinta: 0x2a1c1a });
  // brick courses
  pano('frente', 15.2, TR, 3.7, 3.92, F - 0.015, 'ladrillo', BR2);
  pano('frente', TL, 11.6, 3.7, 3.92, F - 0.015, 'ladrillo', BR2);
  pano('der', 3.4, 25, 3.7, 3.92, DX + 0.015, 'ladrillo', BR2);

  // ---------- GROUND FLOOR, FRONT ----------
  const GZ = 2.3;
  win('frente', 5.6, 7.4, 1.9, 3.25, GZ, 1, 1, GD);
  ventana('frente', 7.75, 9.5, 1.0, 3.25, GZ, { vidrio: GD, marco: MA, nx: 3, ny: 2 });
  aviso('frente', 7.9, 9.35, 3.3, 3.6, GZ - 0.04, 'CLINICA', { fondo: BR2, tinta: 0x1d1614 });
  win('frente', 9.75, 13.0, 1.9, 3.25, GZ, -1, 3, GD);
  win('frente', 13.6, 14.95, 1.9, 3.25, GZ, 0, 1, GD);
  win('frente', 15.5, 17.7, 1.9, 3.25, GZ, 0, 1, GD);
  win('frente', 18.9, 21.2, 1.9, 3.25, GZ, 1, 1, GD);
  ventana('frente', 22.4, 24.0, 0.7, 2.95, GZ, { vidrio: 0x8b8059, marco: MA, nx: 2 });
  aviso('frente', 22.7, 23.7, 3.0, 3.3, GZ - 0.04, 'URGENCIAS', { fondo: 0xd9d6cc, tinta: 0x333333 });
  win('frente', 24.4, 26.5, 1.9, 3.25, GZ, -1, 1, GD);
  win('frente', 27.0, 30.5, 1.9, 3.25, GZ, 1, 3, GD);
  // landing, steps, ramp
  C(5.6, 10.2, 0, 1.0, 1.3, GZ, 0x9d968a);
  B(5.6, 7.5, 0, 0.98, 1.2, 1.3, BR2);
  for (let i = 0; i < 4; i++) C(7.6, 9.7, 0, 0.8 - i * 0.2, 1.0 - i * 0.28, 1.3 - i * 0.28, 0xc6c1b5);
  baranda('frente', 5.6, 7.5, 1.0, 1.35, { alto: 0.95, color: 0x3a2a26, cada: 0.18 });
  cuad([10.2, 1, 1.3], [14.6, 0.02, 1.3], [14.6, 0.02, 2.29], [10.2, 1, 2.29], 'concreto', 0x9d968a);
  cuad([10.2, 0, 1.3], [14.6, 0, 1.3], [14.6, 0.02, 1.3], [10.2, 1, 1.3], 'ladrillo', BR2);
  for (let i = 0; i < 4; i++)
    baranda('frente', 10.2 + i * 1.1, 11.3 + i * 1.1, 0.8 - i * 0.25, 1.33, { alto: 1.05, color: 0x3a2a26, cada: 0.2 });
  // planters
  const plant = (x0, x1, z0, z1, y) => {
    B(x0, x1, 0, y, z0, z1, BR2);
    techo(x0 + 0.12, x1 - 0.12, z0 + 0.12, z1 - 0.05, y + 0.02, 'liso', 0x4c5a33);
  };
  plant(10.0, 14.0, 0.6, 1.25, 0.55);
  plant(15.0, 21.4, 1.4, GZ, 0.6);
  plant(24.5, 30.6, 1.3, GZ, 0.65);
  C(22.0, 24.3, 0, 0.7, 1.7, GZ, 0xc6c1b5);
  C(22.0, 24.3, 0, 0.46, 1.4, 1.7, 0xc6c1b5);
  C(22.0, 24.3, 0, 0.23, 1.1, 1.4, 0xc6c1b5);

  // ---------- RIGHT SIDE ----------
  // notched corner
  win('der', 0.95, 3.2, 5.2, 6.65, TR, 0, 2);
  for (const y of [8.7, 11.4, 14.2]) win('der', 1.95, 2.7, y, y + 0.8, TR, 0, 1, GD);
  rows.forEach(y => {
    win('der', 4.3, 5.1, y + 0.3, y + 1.15, DX, -1);
    win('der', 6.5, 8.15, y, y + 1.25, 31.5, 1);
    win('der', 8.65, 10.15, y, y + 1.25, 31.5, 1);
    C(31.5, DX + 0.12, y - 0.6, y - 0.1, 6.12, 10.73, CO);
    soff(31.5, DX + 0.12, 6.12, 10.73, y - 0.61, CO2);
    win('der', 12.75, 14.15, y, y + 1.25, DX, -1);
    win('der', 15.65, 17.0, y, y + 1.25, DX, -1);
    win('der', 19.85, 20.3, y + 0.3, y + 1.15, DX, 0);
    win('der', 20.85, 21.65, y + 0.1, y + 1.15, DX, 0);
  });
  win('der', 4.5, 5.35, 8.5, 9.4, DX, -1, 1, GD);
  win('der', 7.8, 8.65, 8.5, 9.4, DX, -1, 1, GD);
  win('der', 11.6, 12.45, 8.5, 9.4, DX, -1, 1, GD);
  win('der', 14.0, 15.1, 8.0, 9.6, 31.5, 0);
  C(32.05, DX + 0.05, 7.3, 7.75, 13.85, 15.25, CL);
  win('der', 16.3, 19.4, 8.15, 9.5, DX, 1, 2);
  win('der', 20.6, 22.9, 8.15, 9.5, DX, -1);
  win('der', 23.3, 24.4, 8.6, 9.4, DX, 0, 1, GD);
  win('der', 4.2, 6.0, 5.2, 6.65, DX, 1);
  win('der', 7.2, 11.1, 5.2, 6.65, DX, 1, 3);
  win('der', 12.6, 15.2, 5.2, 6.65, DX, -1, 2);
  win('der', 16.3, 18.8, 5.2, 6.65, DX, 1);
  win('der', 20.5, 23.4, 5.2, 6.65, DX, -1, 2);
  aviso('der', 3.7, 10.2, 4.15, 4.8, DX + 0.03, 'CLINICA VASCULAR NAVARRA', { fondo: BR, tinta: 0x2a1c1a });
  // ground floor under the overhang
  for (const z of [3.6, 9.0, 14.4, 19.8]) {
    C(31.65, 32.1, 0, 3.45, z, z + 0.45, 0xc4bfb2);
    C(31.55, 32.2, 3.45, 3.7, z - 0.1, z + 0.55, 0xc4bfb2);
  }
  B(30.8, DX, 0, 3.7, 24.3, 25);
  pano('der', 3.6, 8.6, 0.1, 3.1, 30.83, 'metal', 0x7d828a);
  for (let i = 1; i < 5; i++) pano('der', 3.6 + i - 0.03, 3.6 + i + 0.03, 0.1, 3.1, 30.85, 'metal', 0x4d5157);
  rejilla(9.4, 23.8, 0.9, 3.1, 5, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) ventana('der', a0, a1, 0.1, y1, 30.8, { vidrio: GD, marco: MA, nx: 2, ny: 2 });
    else win('der', a0, a1, y0, y1, 30.8, 1, 2, GD);
  }, { margenX: 0.35, margenY: 0 });

  // ---------- LEFT SIDE ----------
  win('izq', 1.9, 2.8, 5.4, 6.4, TL, 0, 1, GD);
  for (const x of [0.65, 1.8, 2.95]) {
    win('frente', x, x + 0.55, 1.3, 2.8, 3.3, 0, 1, GD);
    win('frente', x, x + 0.55, 4.4, 5.8, 3.3, 0, 1, GL);
  }
  pano('frente', 0.35, 4.0, 6.65, 6.9, 3.28, 'ladrillo', BR2);
  rows.forEach(y => {
    win('izq', 4.5, 5.3, y + 0.3, y + 1.1, IX, 1);
    win('izq', 7.0, 9.3, y, y + 1.25, IX, -1);
    win('izq', 11.3, 13.1, y, y + 1.25, 3, 1);
    win('izq', 13.5, 15.2, y, y + 1.25, 3, 1);
    C(IX - 0.12, 3, y - 0.6, y - 0.1, 11.02, 15.48, CO);
    soff(IX - 0.12, 3, 11.02, 15.48, y - 0.61, CO2);
    win('izq', 17.3, 19.2, y, y + 1.25, IX, 1);
    win('izq', 21.2, 23.1, y, y + 1.25, IX, 1);
    win('izq', 25.4, 26.2, y + 0.3, y + 1.1, IX, 1);
  });
  win('izq', 4.4, 5.2, 8.3, 9.2, IX, 0, 1, GD);
  win('izq', 7.2, 9.0, 8.0, 9.5, IX, 1);
  win('izq', 12.2, 14.4, 8.1, 9.4, IX, 1, 2);
  win('izq', 17.3, 19.2, 8.1, 9.4, IX, 1);
  win('izq', 21.2, 23.1, 8.1, 9.4, IX, 1);

  // ---------- BACK (inferred) ----------
  for (const y of [5.2, 8.2, 11.1, 13.9, 16.7]) {
    for (const x of [5.2, 9.6, 14.0, 18.4, 22.6]) win('fondo', x, x + 1.8, y, y + 1.25, 28.4, 1);
    win('fondo', 27.8, 29.6, y, y + 1.25, 25, 1);
  }
  pano('fondo', 12.5, 14.0, 0, 2.3, 28.43, 'metal', 0x4a4743);
  for (const x of [5.2, 9.0, 16.5, 21.5]) win('fondo', x, x + 1.6, 1.4, 2.7, 28.4, 0, 1, GD);
}
