export const medidas = { ancho: 76.4, fondo: 114.2, alto: 20.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a5a40, BRICK2 = 0x8a4e37, PANEL = 0x9b9ca0, JOINT = 0x6f7074, STEEL = 0xb4b8ba;
  const DARK = 0x2b2f33, CONC = 0xa9a59c, SOFFIT = 5.6, TOP = 17.4;

  // slab on a facade plane p, extending e metres outward (negative = inward)
  const slab = (c, a0, a1, y0, y1, p, e, m, k) => {
    const s = (c === 'frente' || c === 'izq') ? -1 : 1;
    const q = p + s * e, d0 = Math.min(p, q), d1 = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, d0, d1, m, k);
    else caja(d0, d1, y0, y1, a0, a1, m, k);
  };
  const out = (c, p, d) => (c === 'frente' || c === 'izq') ? p - d : p + d;

  // ---------- main masses ----------
  caja(0.3, 73.7, 0, SOFFIT, 2.9, 55, 'ladrillo', BRICK);
  caja(0.3, 74.3, SOFFIT, TOP, 2.4, 55, 'ladrillo', BRICK);
  caja(8.4, 67.95, SOFFIT, TOP, 0.7, 2.4, 'liso', PANEL);
  caja(74.3, 75.25, SOFFIT, TOP, 10, 53.5, 'liso', PANEL);
  techo(0.4, 74.2, 2.5, 55, TOP + 0.03, 'concreto', 0x85837d);

  // ---------- projecting curtain walls ----------
  const rowCol = [0x3c464b, 0x7d8787, 0x7d8787, 0x858e8d, 0x79827f, 0x687275, 0x4d575d, 0x465057, 0x3f4951, 0x3a444c];
  const curtain = (c, a0, a1, p, n) => {
    const f = 1.3, g0 = a0 + f, g1 = a1 - f, y0 = 6.6, y1 = 16.6, w = (g1 - g0) / n;
    slab(c, a0, a1, SOFFIT, y0, p, -0.15, 'liso', PANEL);
    slab(c, a0, a1, y1, TOP, p, -0.15, 'liso', PANEL);
    slab(c, a0, g0, y0, y1, p, -0.15, 'liso', PANEL);
    slab(c, g1, a1, y0, y1, p, -0.15, 'liso', PANEL);
    const pg = out(c, p, -0.13), pj = out(c, p, 0.015);
    for (let j = 0; j < 10; j++) {
      for (let i = 0; i < n; i++) {
        let k = rowCol[j];
        if (j > 0 && j < 6 && (i * 7 + j * 3) % 11 === 0) k = 0x929b9a;
        if (j === 5 && (i % 9 === 4 || i % 9 === 5)) k = 0xaebabd;
        pano(c, g0 + i * w, g0 + (i + 1) * w, y0 + j, y0 + j + 1, pg, 'vidrio', k);
      }
      // cladding joints on the end strips
      pano(c, a0 + 0.02, g0, y0 + j - 0.015, y0 + j + 0.015, pj, 'liso', JOINT);
      pano(c, g1, a1 - 0.02, y0 + j - 0.015, y0 + j + 0.015, pj, 'liso', JOINT);
    }
    for (let i = 0; i <= n; i++) slab(c, g0 + i * w - 0.035, g0 + i * w + 0.035, y0, y1, pg, 0.11, 'metal', 0x8d9396);
    for (let j = 0; j <= 10; j++) slab(c, g0, g1, y0 + j - 0.035, y0 + j + 0.035, pg, 0.17, 'metal', STEEL);
    const m = n * 2;
    for (let i = 1; i < m; i++) {
      const a = g0 + i * w / 2;
      pano(c, a - 0.012, a + 0.012, SOFFIT + 0.02, y0 - 0.05, pj, 'liso', JOINT);
      pano(c, a - 0.012, a + 0.012, y1 + 0.05, TOP - 0.02, pj, 'liso', JOINT);
    }
  };
  curtain('frente', 8.4, 67.95, 0.56, 16);
  curtain('der', 10, 53.5, 75.4, 12);
  // joints on the returns next to the louvred corner
  for (let j = 0; j <= 10; j++) {
    pano('der', 0.75, 2.2, 6.585 + j, 6.615 + j, 67.965, 'liso', JOINT);
    pano('frente', 74.5, 75.2, 6.585 + j, 6.615 + j, 9.985, 'liso', JOINT);
  }
  aviso('frente', 20.5, 31.6, 8.66, 9.56, 0.5, 'Teleperformance', {fondo: 0x7d8787, tinta: 0xf4f6f6});

  // ---------- louvred corner ----------
  pano('frente', 67.95, 74.3, SOFFIT, TOP, 2.38, 'liso', 0x35373a);
  pano('der', 2.4, 10, SOFFIT, TOP, 74.32, 'liso', 0x35373a);
  for (let i = 0; i < 40; i++) {
    const y = 5.68 + i * 0.292;
    caja(67.95, 74.45, y, y + 0.16, 2.24, 2.4, 'metal', 0xa3a5a8);
    caja(74.3, 74.45, y, y + 0.16, 2.4, 10, 'metal', 0xa3a5a8);
  }
  caja(74.36, 74.5, SOFFIT, TOP, 2.2, 2.34, 'metal', 0x5a4038);
  caja(67.95, 74.4, SOFFIT - 0.12, SOFFIT + 0.03, 2.28, 2.9, 'liso', 0x4a3830);
  caja(73.7, 74.4, SOFFIT - 0.12, SOFFIT + 0.03, 2.9, 10, 'liso', 0x4a3830);

  // ---------- billboard at the left end ----------
  caja(0.35, 8.35, 5.0, 17.3, 2.26, 2.4, 'liso', 0xe4e6e8);
  pano('frente', 0.35, 8.35, 5.0, 6.7, 2.245, 'liso', 0x34363b);
  pano('frente', 1.2, 7.7, 7.2, 9.4, 2.245, 'liso', 0x4aa5dc);
  aviso('frente', 2.0, 6.8, 7.8, 8.8, 2.235, 'Bogotá', {fondo: 0x4aa5dc, tinta: 0xffffff});
  aviso('frente', 1.4, 7.2, 9.8, 10.7, 2.24, '650 5115', {fondo: 0xe4e6e8, tinta: 0x5a5d66});
  aviso('frente', 1.4, 7.2, 10.9, 11.7, 2.24, 'Te puede conectar', {fondo: 0x3f5f9c, tinta: 0xffffff});
  aviso('frente', 2.6, 6.0, 14.0, 16.2, 2.24, 'iCo', {fondo: 0xe4e6e8, tinta: 0x55585e});

  // ---------- ground floor ----------
  const ring = (cx, cy, r0, r1, z, n, k) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', k);
    }
  };
  // d0..d1: door position as a fraction of the bay
  const shop = (c, a0, a1, p, s) => {
    const L = a1 - a0, d0 = a0 + L * s.d0, d1 = a0 + L * s.d1;
    const n = Math.max(2, Math.round(L / 2.4));
    ventana(c, a0, a1, 3.55, 5.3, p, {vidrio: s.up || 0x30383e, marco: 0x3b3430, nx: n, ny: 1});
    slab(c, a0, a1, 5.3, SOFFIT, p, 0.12, 'liso', 0x4a3830);
    slab(c, a0, a1, 2.75, 3.45, p, 0.3, 'liso', s.f);
    const g = s.g || 0x57646a;
    const part = (x0, x1) => {
      if (x1 - x0 < 0.4) return;
      slab(c, x0, x1, 0, 0.35, p, 0.2, 'concreto', 0xb5b0a4);
      ventana(c, x0, x1, 0.35, 2.72, p, {vidrio: g, marco: 0x8b8f91, nx: Math.max(1, Math.round((x1 - x0) / 1.7)), ny: 1});
    };
    part(a0, d0);
    part(d1, a1);
    ventana(c, d0, d1, 0.03, 2.72, p, {vidrio: 0x3a4246, marco: 0x55585a, nx: 2, ny: 1});
    const ps = out(c, p, 0.32);
    if (s.t) for (const q of s.t) aviso(c, a0 + L * q[0], a0 + L * q[1], 2.8, 3.4, ps, q[2], {fondo: s.f, tinta: s.k});
  };

  const cols = [[0.3, 1.0], [3.2, 4.4], [11.9, 13.1], [21.4, 22.6], [32.9, 34.1], [44.7, 45.9], [54.8, 56.0], [64.3, 65.7], [70.7, 71.8]];
  for (const q of cols) {
    caja(q[0], q[1], 0, SOFFIT, 2.3, 2.95, 'ladrillo', BRICK);
    caja(q[0] - 0.02, q[1] + 0.02, 5.2, SOFFIT, 2.27, 2.95, 'ladrillo', BRICK2);
  }
  caja(73.2, 74.3, 0, SOFFIT, 2.3, 3.4, 'ladrillo', BRICK);

  const BLUE = 0x2367c8;
  const front = [
    {f: 0xdfe5ec, k: 0x2a5aa0, d0: 0.3, d1: 0.8},
    {f: 0x1d2c6b, k: 0xffffff, d0: 0.5, d1: 0.92, t: [[0.03, 0.25, 'BBVA'], [0.52, 0.76, 'BBVA']]},
    {f: 0x7c1626, k: 0xffffff, d0: 0.35, d1: 0.63, t: [[0.33, 0.66, 'Nicolukas']]},
    {f: BLUE, k: 0xffffff, d0: 0.7, d1: 0.95, g: 0x7f9cb4, t: [[0.16, 0.42, 'Banco Caja Social']]},
    {f: BLUE, k: 0xffffff, d0: 0.32, d1: 0.55, t: [[0.74, 0.99, 'Banco Caja Social']]},
    {f: 0xe2e3e6, k: 0x1d2a80, d0: 0.36, d1: 0.62, t: [[0.02, 0.56, 'Servi Electrogas SAS'], [0.6, 0.79, 'www.servielectrogas.com'], [0.81, 0.99, 'Servicio Técnico']]},
    {f: 0xd9d9da, k: 0xd8232a, d0: 0.82, d1: 0.97, g: 0x9c1f26, up: 0x66716f, t: [[0.14, 0.68, 'DAVIVIENDA']]},
    {f: 0xd3d3d2, k: 0xd8232a, d0: 0.5, d1: 0.9}
  ];
  for (let i = 0; i < 8; i++) shop('frente', cols[i][1], cols[i + 1][0], 2.9, front[i]);
  ventana('frente', 71.8, 73.2, 0.35, 5.3, 2.9, {vidrio: 0x57646a, marco: 0x5b5450, ny: 3});

  // logos and shop details
  ring(24.1, 3.1, 0.13, 0.24, 2.575, 10, 0xf2d5dc);
  ring(24.1, 3.1, 0.0, 0.07, 2.575, 6, 0xe23b4a);
  ring(42.0, 3.1, 0.13, 0.24, 2.575, 10, 0xf2d5dc);
  ring(47.6, 1.58, 1.18, 1.36, 2.82, 24, 0xf2f3f4);
  pano('frente', 23.0, 28.6, 2.0, 2.7, 2.825, 'liso', 0x1f4f98);
  for (let i = 0; i < 4; i++) {
    const x = 57.0 + i * 1.65;
    pano('frente', x - 0.35, x + 0.35, 1.0, 1.9, 2.825, 'liso', 0x23262a);
    pano('frente', x - 0.25, x + 0.25, 2.1, 2.25, 2.825, 'liso', 0xf0f0f0);
  }
  pano('frente', 56.55, 57.05, 2.88, 3.15, 2.57, 'liso', 0xd8232a);
  cuad([56.45, 3.12, 2.565], [57.15, 3.12, 2.565], [56.95, 3.36, 2.565], [56.65, 3.36, 2.565], 'liso', 0xe8842a);

  // right-hand street, ground floor
  const zc = [[9.5, 10.7], [17.9, 19.1], [26.4, 27.6], [34.9, 36.1], [43.4, 44.6], [51.9, 53.1]];
  for (const q of zc) caja(73.65, 74.3, 0, SOFFIT, q[0], q[1], 'ladrillo', BRICK);
  const side = [
    {f: 0xd3d3d2, k: 0xd8232a, d0: 0.8, d1: 0.97, g: 0x6d5a5a, t: [[0.12, 0.72, 'DAVIVIENDA']]},
    {f: 0xc4c2bd, k: 0x333333, d0: 0.4, d1: 0.7},
    {f: 0x5a2a28, k: 0xffffff, d0: 0.3, d1: 0.7, t: [[0.1, 0.6, 'Centro Comercial']]},
    {f: BLUE, k: 0xffffff, d0: 0.6, d1: 0.85, t: [[0.15, 0.6, 'Banco Caja Social']]},
    {f: 0x2c5fae, k: 0xffffff, d0: 0.4, d1: 0.65},
    {f: 0xb9322f, k: 0xffffff, d0: 0.3, d1: 0.6}
  ];
  let zp = 3.4;
  for (let i = 0; i < 6; i++) { shop('der', zp, zc[i][0], 73.7, side[i]); zp = zc[i][1]; }

  // ---------- parapets, roof-edge pergolas ----------
  const PY = 18.55;
  caja(8.4, 67.95, TOP, PY, 0.8, 1.1, 'ladrillo', BRICK);
  caja(8.4, 8.7, TOP, PY, 1.1, 2.7, 'ladrillo', BRICK);
  caja(0.3, 8.4, TOP, PY, 2.4, 2.7, 'ladrillo', BRICK);
  caja(67.95, 74.3, TOP, PY + 0.2, 2.4, 2.7, 'ladrillo', BRICK);
  caja(74.0, 74.3, TOP, PY + 0.2, 2.7, 10, 'ladrillo', BRICK);
  caja(74.85, 75.15, TOP, PY, 10, 53.5, 'ladrillo', BRICK);
  caja(74.0, 74.85, TOP, PY, 10, 10.3, 'ladrillo', BRICK);
  caja(74.0, 74.85, TOP, PY, 53.2, 53.5, 'ladrillo', BRICK);
  caja(0.3, 0.6, TOP, PY, 2.7, 55, 'ladrillo', BRICK);
  caja(8.4, 67.95, PY, PY + 0.06, 0.76, 1.14, 'concreto', CONC);
  caja(74.81, 75.19, PY, PY + 0.06, 10, 53.5, 'concreto', CONC);
  for (let i = 0; i <= 15; i++) {
    const x = 9.2 + i * 3.7;
    caja(x - 0.05, x + 0.05, PY, 18.9, 0.9, 1.0, 'metal', 0x6d7073);
    caja(x - 0.05, x + 0.05, 18.85, 18.97, 0.6, 3.1, 'metal', 0x6d7073);
  }
  for (let i = 0; i < 9; i++) caja(9.0, 64.9, 18.95, 19.03, 0.62 + i * 0.29, 0.72 + i * 0.29, 'metal', 0x8f9294);
  for (let i = 0; i <= 11; i++) {
    const z = 11 + i * 3.7;
    caja(74.95, 75.05, PY, 18.9, z - 0.05, z + 0.05, 'metal', 0x6d7073);
    caja(72.8, 75.35, 18.85, 18.97, z - 0.05, z + 0.05, 'metal', 0x6d7073);
  }
  for (let i = 0; i < 9; i++) caja(72.85 + i * 0.29, 72.95 + i * 0.29, 18.95, 19.03, 10.8, 52, 'metal', 0x8f9294);

  // brick rooftop towers, corner portal and plant rooms
  caja(65.2, 68.4, TOP, 19.9, 1.3, 5.2, 'ladrillo', BRICK);
  caja(65.1, 68.5, 19.9, 20.05, 1.2, 5.3, 'concreto', CONC);
  caja(4.2, 8.2, TOP, 20.2, 3.4, 8.0, 'ladrillo', BRICK2);
  caja(4.1, 8.3, 20.2, 20.35, 3.3, 8.1, 'concreto', CONC);
  caja(69.6, 70.1, TOP, 20.3, 3.0, 3.5, 'concreto', CONC);
  caja(73.4, 73.9, TOP, 20.3, 3.0, 3.5, 'concreto', CONC);
  caja(69.4, 74.1, 20.3, 20.85, 2.95, 3.55, 'concreto', 0x8c857b);
  caja(28, 38, TOP, 20.2, 30, 38, 'ladrillo', BRICK2);
  techo(27.9, 38.1, 29.9, 38.1, 20.22, 'concreto', CONC);
  pano('frente', 30, 36, 18.4, 19.4, 29.97, 'metal', 0x6d7073);
  caja(52, 58, TOP, 19.2, 22, 26, 'metal', 0x9a9d9e);
  caja(14, 19, TOP, 19.0, 24, 28, 'metal', 0x9a9d9e);
  // atrium skylight
  caja(24, 50, TOP, 18.0, 12, 22, 'concreto', CONC);
  inclinado(24, 50, 18.0, 12, 19.6, 17, 'vidrio', 0x7c949b);
  inclinado(24, 50, 19.6, 17, 18.0, 22, 'vidrio', 0x7c949b);
  for (const x of [24, 50]) cuad([x, 18, 12], [x, 18, 22], [x, 19.6, 17], [x, 19.6, 17], 'vidrio', 0x7c949b);

  // ---------- rear wing following the oblique lot ----------
  const P = [[74.3, 55], [66.5, 64.9], [62.4, 61.3], [51.5, 76], [55.8, 79.4], [30.5, 113.6], [0.3, 93], [0.3, 55]];
  const RP = 18.2;
  for (let e = 0; e < 7; e++) {
    const A = P[e], B = P[e + 1];
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const quad = (s0, s1, y0, y1, o, m, k) => {
      const x0 = A[0] + ux * s0 + nx * o, z0 = A[1] + uz * s0 + nz * o;
      const x1 = A[0] + ux * s1 + nx * o, z1 = A[1] + uz * s1 + nz * o;
      cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], m, k);
    };
    quad(0, L, 0, RP, 0, 'ladrillo', BRICK);
    if (e === 6) continue;
    quad(0.05, L - 0.05, 5.45, 5.85, 0.03, 'concreto', CONC);
    quad(0.05, L - 0.05, 17.2, 17.6, 0.03, 'concreto', CONC);
    const n = Math.max(1, Math.floor(L / 4.6)), w = L / n;
    for (let i = 0; i < n; i++) {
      const s0 = i * w + 0.8, s1 = (i + 1) * w - 0.8;
      for (const y of [1.0, 6.9, 10.4, 13.9]) {
        quad(s0 - 0.09, s1 + 0.09, y - 0.09, y + 2.09, 0.03, 'liso', 0x8b8f91);
        quad(s0, (s0 + s1) / 2 - 0.03, y, y + 2, 0.05, 'vidrio', 0x46525a);
        quad((s0 + s1) / 2 + 0.03, s1, y, y + 2, 0.05, 'vidrio', 0x46525a);
      }
    }
  }
  const roof = (a, b, c, d) => cuad([a[0], TOP, a[1]], [b[0], TOP, b[1]], [c[0], TOP, c[1]], [d[0], TOP, d[1]], 'concreto', 0x85837d);
  roof([62.4, 55], P[0], P[1], P[2]);
  roof([0.3, 55], [62.4, 55], P[2], [0.3, 61.3]);
  roof([0.3, 61.3], P[2], P[3], [0.3, 76]);
  roof([0.3, 76], P[3], P[4], [0.3, 79.4]);
  const xm = 55.8 - 25.3 * (93 - 79.4) / 34.2;
  roof([0.3, 79.4], P[4], [xm, 93], P[6]);
  roof(P[6], [xm, 93], P[5], [15.4, 103.3]);
  caja(18, 30, TOP, 19.6, 70, 78, 'ladrillo', BRICK2);
  techo(17.9, 30.1, 69.9, 78.1, 19.62, 'concreto', CONC);

  // ---------- left side wall ----------
  for (let i = 0; i < 14; i++) {
    const z = 7 + i * 6.1;
    for (const y of [6.9, 10.4, 13.9])
      ventana('izq', z, z + 3.4, y, y + 2, 0.3, {vidrio: 0x46525a, marco: 0x8b8f91, nx: 2});
  }
  slab('izq', 2.9, 92.5, 5.45, 5.85, 0.3, 0.05, 'concreto', CONC);
  slab('izq', 2.9, 92.5, 17.2, 17.5, 0.3, 0.05, 'concreto', CONC);
}
