export const medidas = { ancho: 15.5, fondo: 23.2, alto: 3.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const h = z => 3.45 - 0.03 * z;
  const NARANJA = [0x9c6230, 0x85502a, 0xb0733b, 0x744829, 0xa56a35, 0x8f5b30];
  const OSCURA = [0x5b4c40, 0x6b5a4a, 0x4a4038, 0x75675a, 0x57483a, 0x665442];
  const ZINC = [0x8f989b, 0x7f898d, 0x9da5a6, 0x858b8b, 0x929a9f];
  const OXIDO = [0x7a4a33, 0x6b4231, 0x8a5a40, 0x70503f, 0x83503a];
  const VID = 0x39423f;

  // Wall segment, A -> B running left to right as seen from outside
  const seg = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az);
    const dx = (bx - ax) / L, dz = (bz - az) / L;
    return { L, az, dz, P: (s, y, o) => [ax + dx * s + dz * o, y, az + dz * s - dx * o] };
  };
  const q = (S, s0, s1, y0, y1, o, mat, col) =>
    cuad(S.P(s0, y0, o), S.P(s1, y0, o), S.P(s1, y1, o), S.P(s0, y1, o), mat, col);
  const top = (S, s) => h(S.az + S.dz * s) - 0.07;
  const base = (S, mat, col) =>
    cuad(S.P(0, 0, 0), S.P(S.L, 0, 0), S.P(S.L, top(S, S.L), 0), S.P(0, top(S, 0), 0), mat, col);
  const tablas = (S, s0, s1, y0, w, cols, mat, k) => {
    const n = Math.max(1, Math.round((s1 - s0) / w)), d = (s1 - s0) / n;
    for (let i = 0; i < n; i++) {
      const a = s0 + i * d, b = a + d - 0.018;
      const t = Math.min(top(S, a), top(S, b)) - 0.02 - ((i * 7 + k) % 4) * 0.02;
      q(S, a, b, y0 + ((i * 5 + k) % 3) * 0.02, t, 0.02 + (i % 2) * 0.012, mat, cols[(i * i + i * 3 + k) % cols.length]);
    }
  };
  const vent = (S, s0, s1, y0, y1, nx, ny, marco, vid) => {
    q(S, s0, s1, y0, y1, 0.05, 'vidrio', vid);
    const g = 0.08, o = 0.085;
    q(S, s0 - g, s1 + g, y1, y1 + g, o, 'liso', marco);
    q(S, s0 - g, s1 + g, y0 - g, y0, o, 'liso', marco);
    q(S, s0 - g, s0, y0, y1, o, 'liso', marco);
    q(S, s1, s1 + g, y0, y1, o, 'liso', marco);
    for (let i = 1; i < nx; i++) {
      const s = s0 + (s1 - s0) * i / nx;
      q(S, s - 0.035, s + 0.035, y0, y1, 0.075, 'liso', marco);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      q(S, s0, s1, y - 0.03, y + 0.03, 0.078, 'liso', marco);
    }
  };
  const mancha = (S, cs, cy, rs, ry, o, col) => {
    const a = 0.45;
    q(S, cs - rs, cs + rs, cy - ry * a, cy + ry * a, o, 'liso', col);
    for (const m of [-1, 1])
      cuad(S.P(cs - rs, cy + m * ry * a, o), S.P(cs + rs, cy + m * ry * a, o),
           S.P(cs + rs * a, cy + m * ry, o), S.P(cs - rs * a, cy + m * ry, o), 'liso', col);
  };

  // Solid cores
  caja(0.3, 6.1, 0, 2.75, 2.4, 22.7, 'liso', 0x4a4038);
  caja(1.45, 4.4, 0, 3.1, 0.45, 2.4, 'liso', 0x4a4038);
  caja(6.1, 15.3, 0, 2.6, 16.95, 22.7, 'liso', 0x6d6a64);

  // Wall outline
  const izqOb = seg(0.15, 2.3, 1.4, 0.4);
  const fr = seg(1.4, 0.4, 4.4, 0.4);
  const cha = seg(4.4, 0.4, 6.2, 1.75);
  const der = seg(6.2, 1.75, 6.25, 9.6);
  const derZ = seg(6.25, 9.6, 6.3, 16.85);
  const ala = seg(6.3, 16.85, 15.4, 16.95);
  const alaD = seg(15.4, 16.95, 15.4, 22.9);
  const fon = seg(15.4, 22.9, 0.15, 22.8);
  const izq = seg(0.15, 22.8, 0.15, 2.3);
  base(izqOb, 'liso', 0x3f362f);
  base(fr, 'liso', 0x3f362f);
  base(cha, 'liso', 0x5b3a22);
  base(der, 'liso', 0x5b3a22);
  base(derZ, 'metal', 0x7f898d);
  base(ala, 'metal', 0x6b4a3c);
  base(alaD, 'ladrillo', 0x9a5f45);
  base(fon, 'ladrillo', 0x9a5f45);
  base(izq, 'liso', 0x3f362f);

  // Left oblique face
  tablas(izqOb, 0, izqOb.L, 0.02, 0.2, OSCURA, 'liso', 1);
  vent(izqOb, 0.25, 2.0, 1.05, 2.4, 3, 2, 0x4c3a2c, VID);
  q(izqOb, 0.27, 0.8, 1.07, 1.7, 0.06, 'liso', 0x8d8778);

  // Weathered front
  tablas(fr, 0, fr.L, 0.02, 0.19, OSCURA, 'liso', 2);
  ventana('frente', 1.6, 2.75, 1.05, 2.4, 0.34, { vidrio: VID, marco: 0x57432f, nx: 2, ny: 2 });
  q(fr, 0.25, 0.75, 0.55, 0.95, 0.06, 'liso', 0xb9562b);
  q(fr, 0.8, 1.3, 0.5, 0.95, 0.06, 'liso', 0x7c8583);
  caja(2.88, 3.04, 0, 3.22, 0.28, 0.45, 'liso', 0x84786a);
  // Barred opening
  ventana('frente', 3.15, 4.2, 0.12, 2.5, 0.34, { vidrio: 0x2e3331, marco: 0x4d4034, nx: 2, ny: 2 });
  for (let i = 0; i < 9; i++) q(fr, 1.8 + i * 0.12, 1.82 + i * 0.12, 0.12, 2.5, 0.09, 'metal', 0x6c6a64);
  for (let j = 0; j < 9; j++) q(fr, 1.75, 2.8, 0.3 + j * 0.25, 0.32 + j * 0.25, 0.095, 'metal', 0x6c6a64);
  // Ledge and leaning pale slab on the left
  caja(1.45, 2.8, 0, 0.42, 0.05, 0.42, 'concreto', 0x8b857a);
  cuad([1.35, 0.4, 0.0], [2.85, 0.4, 0.0], [2.75, 0.98, 0.36], [1.45, 0.98, 0.36], 'liso', 0xc9c5b8);
  cuad([1.7, 0.52, 0.06], [2.2, 0.5, 0.05], [2.1, 0.75, 0.2], [1.8, 0.78, 0.22], 'liso', 0x9b8f7c);

  // Orange boards on the chamfer
  tablas(cha, 0, cha.L, 0.02, 0.21, NARANJA, 'liso', 0);
  vent(cha, 0.15, 0.75, 1.15, 1.9, 1, 3, 0x7a4b28, VID);
  q(cha, 0.1, 0.8, 0.02, 0.9, 0.09, 'liso', 0xd9d5ca);
  vent(cha, 1.05, 2.0, 1.15, 1.9, 2, 1, 0x8f5b30, 0x8e9896);
  for (let i = 0; i < 7; i++) q(cha, 1.1 + i * 0.13, 1.115 + i * 0.13, 1.15, 1.9, 0.09, 'metal', 0xb9bbb5);
  q(cha, 0, cha.L, 2.05, 2.13, 0.09, 'liso', 0x6b4226);
  q(cha, 0.87, 0.97, 0, 3.2, 0.095, 'liso', 0x8c6540);

  // Right side: door, small window, large multi-pane window
  tablas(der, 0, der.L, 0.02, 0.22, NARANJA, 'liso', 3);
  q(der, 0.2, 1.9, 0, 2.72, 0.06, 'liso', 0x4b2a1e);
  for (let k = 0; k < 2; k++) {
    const a = 0.3 + k * 0.77;
    q(der, a, a + 0.73, 0.04, 2.6, 0.08, 'liso', 0x6a3c2a);
    for (let c = 0; c < 2; c++) for (let j = 0; j < 4; j++) {
      const s = a + 0.07 + c * 0.32, y = 0.18 + j * 0.6;
      q(der, s, s + 0.26, y, y + 0.48, 0.095, j === 2 ? 'vidrio' : 'liso', j === 2 ? 0x2b2a29 : 0x553022);
    }
  }
  q(der, 1.03, 1.06, 0.04, 2.6, 0.1, 'liso', 0x351d15);
  vent(der, 2.3, 3.3, 1.2, 1.95, 2, 1, 0x9a6635, VID);
  vent(der, 3.7, 7.2, 0.7, 2.6, 5, 3, 0x9a6a3c, VID);
  q(der, 3.74, 4.35, 0.73, 1.3, 0.06, 'liso', 0x8a6a48);
  q(der, 5.15, 5.75, 1.38, 1.93, 0.06, 'liso', 0xa9aaa0);
  q(der, 6.55, 7.15, 0.73, 1.3, 0.06, 'liso', 0x6f5b45);
  q(der, 7.6, 7.78, 0, 3.05, 0.09, 'liso', 0x6d5a48);
  // Corner posts
  caja(6.1, 6.27, 0, 3.27, 1.7, 1.87, 'liso', 0x6f4527);
  caja(4.33, 4.48, 0, 3.32, 0.33, 0.5, 'liso', 0x75532f);

  // Corrugated zinc continuing to the rear
  const zinc = (S, s0, s1, cols, k) => {
    const n = Math.round((s1 - s0) / 0.82), d = (s1 - s0) / n;
    for (let i = 0; i < n; i++) {
      const a = s0 + i * d, t = 2.9 + ((i * 3 + k) % 4) * 0.07;
      const o = 0.03 + (i % 2) * 0.012;
      q(S, a, a + d, 0, t, o, 'metal', cols[(i * 2 + k) % cols.length]);
      for (let r = 0; r < 5; r++)
        q(S, a + d * (r + 0.3) / 5, a + d * (r + 0.55) / 5, 0, t, o + 0.02, 'metal', cols[(i * 2 + k + 1) % cols.length]);
      if ((i + k) % 3 === 0) q(S, a + 0.1, a + d - 0.1, 0.03, 0.5, o + 0.03, 'liso', 0x77604f);
    }
  };
  zinc(derZ, 0, derZ.L, ZINC, 0);
  zinc(ala, 0, 2.3, ZINC, 1);

  // Rusty hoarding with gate and graffiti
  zinc(ala, 2.4, ala.L, OXIDO, 2);
  for (const s of [2.3, 3.6, 8.92]) q(ala, s, s + 0.14, 0, 3.0, 0.09, 'liso', 0x8a7c6b);
  q(ala, 2.44, 3.6, 1.5, 1.58, 0.08, 'metal', 0x54443b);
  for (const [s, y, a, b] of [[4.4, 1.5, 0.65, 0.95], [5.4, 1.4, 0.8, 1.1], [6.5, 1.3, 0.8, 1.0], [7.5, 1.4, 0.75, 1.1], [8.3, 1.5, 0.55, 1.1]])
    mancha(ala, s, y, a, b, 0.085, 0x86b83e);
  const letras = [[4.45, 1.5, 0.45, 0.85], [5.3, 1.3, 0.5, 0.72], [6.2, 1.25, 0.48, 0.7], [7.1, 1.3, 0.48, 0.75], [7.95, 1.4, 0.48, 0.85]];
  letras.forEach(([s, y, a, b], i) => {
    mancha(ala, s, y, a, b, 0.095 + i * 0.002, 0x3c2f50);
    mancha(ala, s, y, a - 0.07, b - 0.07, 0.107 + i * 0.002, i % 2 ? 0xb7a9cb : 0xa79abc);
    mancha(ala, s + 0.06, y + 0.08, 0.13, 0.2, 0.12, 0x51406a);
    q(ala, s - 0.25, s - 0.17, y - 0.1, y + 0.35, 0.12, 'liso', 0xe4dfeb);
  });
  mancha(ala, 8.35, 2.45, 0.28, 0.25, 0.11, 0x71578e);
  for (let i = 0; i < 5; i++) {
    const s = 2.65 + i * 0.18;
    cuad(ala.P(s, 1.8, 0.09), ala.P(s + 0.05, 1.8, 0.09), ala.P(s + 0.16, 2.35, 0.09), ala.P(s + 0.11, 2.35, 0.09), 'liso', 0x25211f);
  }

  // Long left side: pale base and strip of old windows
  tablas(izq, 0, izq.L, 0.75, 0.28, OSCURA, 'liso', 4);
  q(izq, 0, izq.L, 0, 0.78, 0.06, 'concreto', 0xb5b2a8);
  for (let i = 0; i < 8; i++) {
    const s = 0.7 + i * 2.5;
    vent(izq, s, s + 1.75, 1.25, 2.3, 3, 2, 0x554536, VID);
    if (i % 3 === 1) q(izq, s + 0.05, s + 0.55, 1.3, 1.75, 0.06, 'liso', 0x938b7b);
    q(izq, s + 2.08, s + 2.2, 0.78, 2.65, 0.08, 'liso', 0x7b6d5d);
  }
  for (let i = 0; i < 3; i++) {
    mancha(izq, 9 + i * 1.3, 0.4, 0.5, 0.32, 0.075, i === 1 ? 0xb0504a : 0x5d9a78);
    mancha(izq, 9 + i * 1.3, 0.4, 0.3, 0.17, 0.09, 0xd2d0c5);
  }
  // Rear
  for (const s of [2, 6, 10.5]) vent(fon, s, s + 1.3, 1.1, 2.1, 2, 1, 0x6b6258, VID);
  q(fon, 13, 13.95, 0, 2.1, 0.05, 'metal', 0x59605f);

  // Low-slope sheet roof
  const R = (x, z, d) => [x, h(z) - d, z];
  const TEJA = [0x8c8b86, 0x77736d, 0x9a9b98, 0x837a70, 0x6f6c68, 0xa3a5a3];
  const borde = [[0, 2.05], [1.3, 0.05], [4.6, 0.0], [6.55, 1.5]];
  for (const d of [0, 0.09])
    cuad(...borde.map(p => R(p[0], p[1], d)), 'metal', d ? 0x433a32 : 0x7d7a75);
  const zf = x => 2.05 - 0.55 * x / 6.55;
  const xs = 6.55 / 6;
  for (let i = 0; i < 6; i++) {
    const a = i * xs, b = a + xs;
    for (let j = 0; j < 4; j++) {
      const za = j ? 2.05 + j * 3.65 : zf(a), zb = j ? 2.05 + j * 3.65 : zf(b), z1 = 2.05 + (j + 1) * 3.65;
      cuad(R(a, za, 0), R(b, zb, 0), R(b, z1, 0), R(a, z1, 0), 'metal', TEJA[(i * 2 + j * 3) % 6]);
    }
    cuad(R(a + 0.03, zf(a) + 0.05, -0.01), R(a + 0.09, zf(a) + 0.05, -0.01), R(a + 0.09, 16.6, -0.01), R(a + 0.03, 16.6, -0.01), 'metal', 0x5f5d59);
  }
  cuad(R(0, 2.05, 0.09), R(6.55, 1.5, 0.09), R(6.55, 16.65, 0.09), R(0, 16.65, 0.09), 'metal', 0x433a32);
  for (let i = 0; i < 14; i++) {
    const a = i * 15.5 / 14, b = a + 15.5 / 14;
    const f = x => x < 6.6 ? 16.65 : 16.83;
    cuad(R(a, f(a), 0), R(b, f(a), 0), R(b, 23.0, 0), R(a, 23.0, 0), 'metal', TEJA[(i * 5 + 1) % 6]);
  }
  // Eave boards
  const alero = [[0, 16.65], ...borde, [6.55, 16.65]];
  for (let i = 0; i < alero.length - 1; i++) {
    const a = alero[i], b = alero[i + 1];
    cuad(R(a[0], a[1], 0.13), R(b[0], b[1], 0.13), R(b[0], b[1], 0), R(a[0], a[1], 0), 'liso', 0x4b4038);
  }
  for (const [a, b] of [[[15.5, 16.83], [15.5, 23]], [[15.5, 23], [0, 23]], [[0, 23], [0, 16.65]]])
    cuad(R(a[0], a[1], 0.13), R(b[0], b[1], 0.13), R(b[0], b[1], 0), R(a[0], a[1], 0), 'liso', 0x4b4038);

  // Timbers and bricks weighing down the sheets
  for (const [x, z, w, d, c] of [[0.8, 5, 2.4, 0.14, 0x7a5a3c], [3.4, 7.5, 2.6, 0.14, 0x8a7a66], [1.2, 11, 3, 0.14, 0x6b5642], [4.9, 4.8, 0.3, 0.15, 0xa05a3e], [2.6, 9.2, 0.3, 0.15, 0xa05a3e], [5.4, 10.5, 0.3, 0.15, 0xa05a3e], [8, 19, 2.5, 0.14, 0x7a5a3c], [12, 20.5, 0.3, 0.15, 0xa05a3e]])
    caja(x, x + w, h(z) - 0.07, h(z) + 0.09, z, z + d, 'liso', c);
}
