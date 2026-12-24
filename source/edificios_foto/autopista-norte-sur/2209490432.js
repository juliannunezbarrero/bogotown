export const medidas = { ancho: 71.9, fondo: 118.5, alto: 18.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd3d5d8, JU = 0x9b9ea2, GR = 0xa9a9a5, CO = 0xb9b6a9, OS = 0x4b4e55;
  const VO = 0x33444a, VC = 0x9dbab9, NE = 0x1b2426, BR = 0x75685a, AZ = 0x3f6fae, ME = 0xc4cacc;

  // panel joints on a wall, interrupted at the holes [a0,a1,y0,y1]
  const cortes = (d, h, bloques) => {
    let seg = [[d, h]];
    for (const [b0, b1] of bloques) {
      const n = [];
      for (const [s0, s1] of seg) {
        if (b1 <= s0 || b0 >= s1) { n.push([s0, s1]); continue; }
        if (b0 - s0 > 0.05) n.push([s0, b0]);
        if (s1 - b1 > 0.05) n.push([b1, s1]);
      }
      seg = n;
    }
    return seg;
  };
  const juntas = (cara, a0, a1, y0, y1, p, n, ys, huecos = []) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const q = p + s * 0.015, g = 0.025;
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      const b = huecos.filter(h => a > h[0] - 0.12 && a < h[1] + 0.12).map(h => [h[2] - 0.1, h[3] + 0.1]);
      for (const [u, v] of cortes(y0, y1, b)) pano(cara, a - g, a + g, u, v, q, 'liso', JU);
    }
    for (const y of ys) {
      if (y <= y0 || y >= y1) continue;
      const b = huecos.filter(h => y > h[2] - 0.12 && y < h[3] + 0.12).map(h => [h[0] - 0.1, h[1] + 0.1]);
      for (const [u, v] of cortes(a0, a1, b)) pano(cara, u, v, y - g, y + g, q, 'liso', JU);
    }
  };

  // ===== LEFT WING =====
  const zw = 0.35, zr = 3.5, HW = 11.8;
  caja(4, 32.1, 0, HW, zr, 8, 'liso', BL);
  caja(4, 9.7, 0, HW, zw, zr, 'liso', BL);
  caja(26, 32.1, 0, HW, zw, zr, 'liso', BL);
  caja(9.7, 26, 7, HW, zw, zr, 'liso', BL);
  pano('frente', 9.7, 26, 0, 7, zr - 0.02, 'concreto', CO);
  techo(4.3, 31.8, 0.7, 7.7, HW + 0.02, 'concreto', 0x9a9a96);
  const filas = [1.6, 3.3, 5.2, 7.0, 8.9, 10.7];
  const vw = [];
  for (const [a, b] of [[27.1, 28.3], [29.6, 30.8]])
    for (const [c, d] of [[6.1, 7.3], [3.6, 4.8]]) vw.push([a, b, c, d]);
  juntas('frente', 4, 9.7, 0, 7, zw, 5, filas);
  juntas('frente', 4, 32.1, 7, HW, zw, 24, [7.35, 8.9, 10.7], vw);
  juntas('frente', 26, 32.1, 0, 7, zw, 5, filas, vw);
  juntas('der', zw, 8, 0, HW, 32.1, 6, filas);
  juntas('izq', zw, 8, 0, HW, 4, 6, filas);
  for (const v of vw) {
    ventana('frente', v[0], v[1], v[2], v[3], zw, {vidrio: VO, marco: 0x85898c, nx: 2, ny: 2});
  }
  // recess: small square windows with diamond grilles
  for (const c of [10.6, 13.0, 15.4, 19.0, 21.4]) {
    ventana('frente', c - 0.45, c + 0.45, 5.85, 6.7, zr - 0.03, {vidrio: 0x2b3336, marco: 0x77786f});
    const z = zr - 0.12, m = 6.275;
    cuad([c, m - 0.32, z], [c + 0.32, m, z], [c, m + 0.32, z], [c - 0.32, m, z], 'metal', 0x5b625f);
  }
  // concrete body with flared foot
  caja(11, 24.4, 0, 3.3, 1.9, zr, 'concreto', CO);
  caja(11, 24.4, 0, 1.9, 0.9, 1.9, 'concreto', CO);
  inclinado(11, 24.4, 1.9, 0.9, 2.7, 1.9, 'concreto', 0xc6c3b6);
  for (const x of [11, 24.4])
    cuad([x, 1.9, 0.9], [x, 1.9, 1.9], [x, 2.7, 1.9], [x, 2.3, 1.4], 'concreto', CO);
  // projecting glazed gallery
  caja(11.5, 23.5, 3.3, 4.9, 2.0, zr, 'liso', 0x8f9a96);
  ventana('frente', 11.5, 23.5, 3.4, 4.85, 2.0, {vidrio: 0x55736f, marco: 0xaab5b0, nx: 11, ny: 1});
  inclinado(11.4, 23.6, 4.9, 1.75, 5.6, 3.48, 'vidrio', 0x5f8782);
  for (const x of [11.4, 23.6])
    cuad([x, 4.9, 1.75], [x, 4.9, 3.48], [x, 5.6, 3.48], [x, 5.25, 2.615], 'vidrio', 0x5f8782);
  for (let i = 0; i <= 11; i++) {
    const x = 11.45 + i * 1.095;
    cuad([x, 4.93, 1.74], [x + 0.06, 4.93, 1.74], [x + 0.06, 5.63, 3.47], [x, 5.63, 3.47], 'metal', 0xaab5b0);
  }
  ventana('frente', 9.85, 11.1, 3.5, 4.8, zr - 0.03, {vidrio: VO, marco: 0x77786f, nx: 2});
  ventana('frente', 24.0, 25.8, 3.5, 4.8, zr - 0.03, {vidrio: VO, marco: 0x77786f, nx: 2});
  ventana('frente', 24.6, 25.8, 0.05, 2.7, zr - 0.03, {vidrio: 0x2d3a3d, marco: 0x55585a, nx: 2, ny: 2});
  // dark quarter arch at the right end
  const arco = i => [23.8 + 2.1 * i / 6, 5.0 + 1.85 * Math.sqrt(1 - Math.pow(1 - i / 6, 2))];
  for (let i = 0; i < 6; i++) {
    const [xa, ya] = arco(i), [xb, yb] = arco(i + 1);
    cuad([xa, 4.95, zr - 0.05], [xb, 4.95, zr - 0.05], [xb, yb, zr - 0.05], [xa, ya + 0.02, zr - 0.05], 'vidrio', 0x2b3336);
  }

  // dark grey slab at the left end
  caja(2.1, 4, 0, 8.3, 0.9, 5.5, 'liso', OS);
  for (const y of [2.7, 5.5]) pano('frente', 2.1, 4, y, y + 0.04, 0.885, 'liso', 0x3a3d43);

  // ===== CONNECTOR =====
  caja(4, 30.2, 0, 8, 8, 12.2, 'concreto', GR);
  ventana('izq', 8.8, 11.4, 4.5, 6, 4, {vidrio: VO, marco: 0x85898c, nx: 3});

  // ===== TALL WHITE FRAME =====
  const zf = 11, zb = 12.2, HF = 18.5;
  caja(30.2, 31.7, 0, HF, zf, zb, 'liso', BL);
  caja(31.7, 36.4, 0, 12.2, zf, zb, 'liso', BL);
  caja(31.7, 36.4, 17.4, HF, zf, zb, 'liso', BL);
  pano('frente', 31.7, 36.4, 17.36, 17.44, zf - 0.02, 'liso', JU);
  cuad([31.7, 17.39, zf], [36.4, 17.39, zf], [36.4, 17.39, zb], [31.7, 17.39, zb], 'liso', 0x9fa2a6);
  caja(36.4, 40.8, 0, HF, zf, zb, 'liso', BL);
  caja(40.8, 58.6, 0, 11.5, zf, zb, 'liso', BL);
  caja(58.6, 63.45, 0, HF, zf, zb, 'liso', BL);
  const ff = [1.4, 3.5, 6.2, 8.2, 10.2, 12.2, 14.3, 16.4];
  const vf = [];
  for (const [a, b] of [[31.8, 33.0], [34.4, 35.6]])
    for (const [c, d] of [[4.3, 5.5], [1.6, 2.8]]) vf.push([a, b, c, d]);
  juntas('frente', 30.2, 39.5, 0, 12.2, zf, 8, ff, vf);
  juntas('frente', 30.2, 31.7, 12.2, HF, zf, 1, ff);
  juntas('frente', 31.7, 36.4, 17.4, HF, zf, 4, []);
  juntas('frente', 36.4, 40.8, 12.2, HF, zf, 3, ff);
  juntas('frente', 58.6, 63.45, 11.8, HF, zf, 3, ff);
  juntas('frente', 61.2, 63.45, 0, 11.8, zf, 2, ff, [[61.8, 62.9, 1, 3.8]]);
  juntas('fondo', 30.2, 40.8, 0, 12.2, zb, 7, ff);
  juntas('fondo', 36.4, 40.8, 12.2, HF, zb, 3, ff);
  juntas('fondo', 58.6, 63.45, 8, HF, zb, 3, ff);
  juntas('der', zf, zb, 0, HF, 63.45, 1, ff);
  juntas('izq', zf, zb, 8, HF, 30.2, 1, ff);
  for (const v of vf)
    ventana('frente', v[0], v[1], v[2], v[3], zf, {vidrio: VO, marco: 0x85898c, nx: 2, ny: 2});
  ventana('frente', 61.8, 62.9, 1, 3.8, zf, {vidrio: VO, marco: 0x6d7174, ny: 2});

  // ===== BROWN SIGN =====
  const zs = 10.75;
  caja(40.8, 58.6, 14.6, 18.7, zs, 12.25, 'liso', BR);
  cuad([40.8, 14.59, zs], [58.6, 14.59, zs], [58.6, 14.59, 12.25], [40.8, 14.59, 12.25], 'liso', 0x4f473e);
  const tonos = [0x7d7061, 0x6c6053, 0x82766a];
  rejilla(40.8, 58.6, 14.65, 18.65, 10, 3, (a0, a1, y0, y1, i, j) => {
    const cx = (a0 + a1) / 2, cy = (y0 + y1) / 2, z = zs - 0.015;
    cuad([cx, y0, z], [a1, cy, z], [cx, y1, z], [a0, cy, z], 'liso', tonos[(i + 2 * j) % 3]);
  }, {margenX: 0, margenY: 0});
  aviso('frente', 43.8, 48.0, 16.1, 17.3, zs - 0.04, 'HYUNDAI', {fondo: BR, tinta: 0xf2f2f2});
  aviso('frente', 53.4, 57.7, 16.2, 17.2, zs - 0.04, 'Automotor.co', {fondo: BR, tinta: 0xf2f2f2});
  // oval logo
  const lx = 42.75, ly = 16.7, lz = zs - 0.05, N = 16;
  for (let i = 0; i < N; i++) {
    const t = 2 * Math.PI * i / N, u = 2 * Math.PI * (i + 1) / N;
    const P = (w, a, b) => [lx + a * Math.cos(w), ly + b * Math.sin(w), lz];
    cuad(P(t, 0.78, 0.48), P(u, 0.78, 0.48), P(u, 0.65, 0.37), P(t, 0.65, 0.37), 'metal', 0xeeeeee);
  }
  cuad([lx - 0.38, ly - 0.32, lz], [lx - 0.22, ly - 0.35, lz], [lx - 0.08, ly + 0.35, lz], [lx - 0.24, ly + 0.36, lz], 'metal', 0xeeeeee);
  cuad([lx + 0.08, ly - 0.35, lz], [lx + 0.24, ly - 0.36, lz], [lx + 0.38, ly + 0.32, lz], [lx + 0.22, ly + 0.35, lz], 'metal', 0xeeeeee);
  cuad([lx - 0.2, ly - 0.1, lz], [lx + 0.2, ly - 0.02, lz], [lx + 0.2, ly + 0.1, lz], [lx - 0.2, ly + 0.02, lz], 'metal', 0xeeeeee);

  // ===== GLASS SHOWROOM =====
  const gx0 = 39.5, gx1 = 61.2, gz = 6.5, b0 = 1.2, HG = 11.8;
  caja(gx0, gx1, 0, b0, gz, zf, 'concreto', 0xa7a7a2);
  caja(gx0, gx1, b0, HG, gz, zf, 'vidrio', VC);
  techo(gx0 + 0.2, gx1 - 0.2, gz + 0.2, zf - 0.02, HG + 0.02, 'liso', 0x8d9294);
  for (const [cara, a, b, p, s] of [['frente', gx0, gx1, gz, -1], ['izq', gz, zf, gx0, -1], ['der', gz, zf, gx1, 1]]) {
    pano(cara, a, b, 9.8, HG, p + s * 0.02, 'vidrio', NE);
    pano(cara, a, b, 7.4, 9.8, p + s * 0.02, 'vidrio', 0xb4c8c5);
    pano(cara, a, b, b0, 7.4, p + s * 0.02, 'vidrio', 0x86a5a6);
  }
  for (let i = 0; i <= 10; i++) {
    const x = gx0 + 0.04 + (gx1 - gx0 - 0.08) * i / 10;
    caja(x - 0.04, x + 0.04, b0, HG, gz - 0.09, gz, 'metal', ME);
  }
  for (const [y, h] of [[b0, 0.12], [4.3, 0.04], [7.35, 0.1], [9.77, 0.07], [HG - 0.08, 0.08]]) {
    caja(gx0, gx1, y, y + h, gz - 0.07, gz, 'metal', ME);
    caja(gx0 - 0.07, gx0, y, y + h, gz, zf, 'metal', ME);
    caja(gx1, gx1 + 0.07, y, y + h, gz, zf, 'metal', ME);
  }
  for (let i = 0; i < 3; i++) {
    const z = gz + (zf - gz) * i / 3;
    caja(gx0 - 0.08, gx0, b0, HG, z, z + 0.08, 'metal', ME);
    caja(gx1, gx1 + 0.08, b0, HG, z, z + 0.08, 'metal', ME);
  }

  // terrace, steps and ramp
  caja(42.3, 63.4, 0, b0, 4.2, gz, 'concreto', 0xb0afa9);
  caja(gx1, 63.4, 0, 1.0, gz, zf, 'concreto', 0xb0afa9);
  for (let i = 0; i < 6; i++)
    caja(42.3, 50.5, 0, b0 - 0.17 * (i + 1), 4.2 - 0.38 * (i + 1), 4.2 - 0.38 * i, 'concreto', i % 2 ? 0xa3a29c : 0xb4b3ad);
  inclinado(52, 63.4, 0.02, 1.2, b0, 4.2, 'concreto', 0xa9a8a2);
  for (const x of [51.8, 63.2]) caja(x, x + 0.2, 0, 1.35, 1.2, 4.2, 'concreto', 0xb9b8b2);
  baranda('frente', 50.6, 63.3, b0, 4.3, {alto: 0.95, color: 0xaeb4b6, cada: 1.2});

  // brown entrance portal
  const pz = 5.1;
  caja(43.6, 44.7, b0, 5.2, pz, gz, 'liso', BR);
  caja(48.2, 48.7, b0, 5.2, pz, gz, 'liso', BR);
  caja(44.7, 48.2, 4.5, 5.2, pz, gz, 'liso', BR);
  cuad([44.7, 4.49, pz], [48.2, 4.49, pz], [48.2, 4.49, gz], [44.7, 4.49, gz], 'liso', 0x5c5147);
  ventana('frente', 44.7, 48.2, b0, 4.45, gz - 0.12, {vidrio: 0x4d6163, marco: 0xd5d8d8, nx: 4, ny: 1, grosor: 0.09});
  aviso('frente', 43.75, 44.55, 3.5, 3.9, pz - 0.02, 'H', {fondo: BR, tinta: 0xf2f2f2});

  // ===== WORKSHOPS BEHIND =====
  const HT = 8;
  const naves = [[2.1, 12.2, 36], [0.2, 36.8, 101.4], [3.7, 101.4, 118.3]];
  caja(2.1, 63.4, 0, HT, 12.2, 36.8, 'liso', 0xbfc1c1);
  caja(0.2, 63.4, 0, HT, 36.8, 101.4, 'liso', 0xbfc1c1);
  caja(3.7, 63.4, 0, HT, 101.4, 118.3, 'liso', 0xbfc1c1);
  const gable = (x0, x1, z0, z1) => {
    const m = (z0 + z1) / 2, h = 2;
    inclinado(x0, x1, HT, z0, HT + h, m, 'metal', AZ);
    inclinado(x0, x1, HT + h, m, HT, z1, 'metal', AZ);
    for (const x of [x0, x1])
      cuad([x, HT, z0], [x, HT, z1], [x, HT + h, m], [x, HT + h / 2, (z0 + m) / 2], 'liso', 0xbfc1c1);
    // translucent skylights
    const k = (z, d) => HT + h * d / (m - z0) + 0.03;
    for (let i = 0; i < 5; i++) {
      const x = x0 + (x1 - x0) * (i + 0.5) / 5;
      inclinado(x - 0.6, x + 0.6, k(0, 2), z0 + 2, k(0, m - z0 - 1.5), m - 1.5, 'liso', 0xcfd8da);
      inclinado(x - 0.6, x + 0.6, k(0, m - z0 - 1.5), m + 1.5, k(0, 2), z1 - 2, 'liso', 0xcfd8da);
    }
  };
  gable(2.1, 63.4, 14, 36.8);
  for (let i = 0; i < 3; i++) gable(0.2, 63.4, 36.8 + i * 64.6 / 3, 36.8 + (i + 1) * 64.6 / 3);
  gable(3.7, 63.4, 101.4, 118.3);
  // side facades: high window strips and roller doors
  for (let i = 0; i < 10; i++) {
    const z = 38.5 + i * 6.2;
    ventana('izq', z, z + 4.4, 5.4, 6.8, 0.2, {vidrio: VO, marco: 0x85898c, nx: 4});
    ventana('der', z, z + 4.4, 5.4, 6.8, 63.4, {vidrio: VO, marco: 0x85898c, nx: 4});
    if (i % 2 === 0) {
      pano('der', z, z + 4.4, 0, 4.4, 63.42, 'metal', 0x8b9297);
      for (let k = 1; k < 7; k++) pano('der', z, z + 4.4, k * 0.63, k * 0.63 + 0.05, 63.44, 'metal', 0x676d71);
    }
  }
  for (let i = 0; i < 3; i++) {
    ventana('izq', 14 + i * 7, 18.4 + i * 7, 5.4, 6.8, 2.1, {vidrio: VO, marco: 0x85898c, nx: 4});
  }
  ventana('der', 14, 19, 5.4, 6.8, 63.4, {vidrio: VO, marco: 0x85898c, nx: 4});
  // rear facade
  for (let i = 0; i < 8; i++) {
    const x = 5.6 + i * 7.2;
    ventana('fondo', x, x + 5, 5.4, 6.8, 118.3, {vidrio: VO, marco: 0x85898c, nx: 4});
    if (i % 3 === 1) {
      pano('fondo', x, x + 5, 0, 4.4, 118.32, 'metal', 0x8b9297);
      for (let k = 1; k < 7; k++) pano('fondo', x, x + 5, k * 0.63, k * 0.63 + 0.05, 118.34, 'metal', 0x676d71);
    }
  }

  // ===== RIGHT ANNEX =====
  caja(63.4, 71.7, 0, 4.8, 23, 31.1, 'liso', 0xd6d6d3);
  caja(63.8, 71.7, 3.6, 4.8, 21.6, 23, 'liso', 0x5f5145);
  caja(63.8, 64.3, 0, 3.6, 21.6, 22.1, 'liso', 0xd6d6d3);
  caja(71.2, 71.7, 0, 3.6, 21.6, 22.1, 'liso', 0xd6d6d3);
  ventana('frente', 64.4, 71.1, 0.05, 3.4, 23, {vidrio: 0x2d3a3d, marco: 0x55585a, nx: 5, ny: 1});
  ventana('der', 25, 29.5, 1.2, 3, 71.7, {vidrio: VO, marco: 0x85898c, nx: 4});
  techo(63.8, 71.4, 23.2, 30.8, 4.82, 'concreto', 0x9a9a96);

  // rooftop equipment on the wing
  for (const x of [8, 13, 22]) {
    caja(x, x + 1.8, HW, HW + 0.9, 5, 6.5, 'metal', 0xb4b8ba);
    techo(x + 0.3, x + 1.5, 5.2, 6.3, HW + 0.92, 'metal', 0x5d6265);
  }
}
