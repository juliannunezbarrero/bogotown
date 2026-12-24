export const medidas = { ancho: 12.2, fondo: 24.8, alto: 10.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x292b2f, GRIS = 0xaaa69d, GRIS2 = 0x8f8c85, MURAL = 0xc9d8cc;
  const METAL = 0x9b9fa2, MARCO = 0x55595c, VID = 0x33413f, OSC = 0x1b1e20;

  // ---------- MASSING ----------
  // rear two-storey block
  caja(1.0, 12.2, 0, 6.9, 13.6, 24.7, 'concreto', GRIS);
  // ground floor, set back under the overhang
  caja(1.5, 12.2, 0, 3.2, 1.0, 13.6, 'liso', 0x3a3d3f);
  caja(1.0, 1.6, 0, 3.2, 11.2, 13.6, 'concreto', GRIS);
  caja(11.7, 12.2, 0, 3.2, 0.1, 1.0, 'concreto', GRIS2);
  // upper floor: front volume with rounded corner, and projecting left volume
  const upper = (y0, y1, col) => {
    caja(2.2, 12.2, y0, y1, 0, 7.0, 'liso', col);
    caja(1.0, 2.2, y0, y1, 1.2, 7.0, 'liso', col);
    caja(0.08, 12.2, y0, y1, 7.0, 13.6, 'liso', col);
  };
  upper(3.2, 3.8, NEGRO);
  upper(3.8, 6.6, MURAL);
  const N = 8, R = 1.2, arc = [];
  for (let i = 0; i <= N; i++) {
    const t = (Math.PI / 2) * i / N;
    arc.push([2.2 - R * Math.cos(t), 1.2 - R * Math.sin(t)]);
  }
  for (let i = 0; i < N; i++) {
    const a = arc[i], b = arc[i + 1];
    cuad([a[0], 3.2, a[1]], [b[0], 3.2, b[1]], [b[0], 3.8, b[1]], [a[0], 3.8, a[1]], 'liso', NEGRO);
    cuad([a[0], 3.8, a[1]], [b[0], 3.8, b[1]], [b[0], 6.6, b[1]], [a[0], 6.6, a[1]], 'liso', i < 4 ? 0xd3ddd4 : 0xdbe3da);
  }
  // soffits
  for (let i = 0; i < N; i += 2) {
    const a = arc[i], b = arc[i + 1], c = arc[i + 2];
    cuad([2.2, 3.2, 1.2], [a[0], 3.2, a[1]], [b[0], 3.2, b[1]], [c[0], 3.2, c[1]], 'liso', 0x4a4c4e);
  }
  cuad([2.2, 3.19, 0], [12.2, 3.19, 0], [12.2, 3.19, 1.2], [2.2, 3.19, 1.2], 'liso', 0x4a4c4e);
  cuad([1.0, 3.19, 1.2], [1.6, 3.19, 1.2], [1.6, 3.19, 7.0], [1.0, 3.19, 7.0], 'liso', 0x4a4c4e);
  cuad([0.08, 3.19, 7.0], [1.6, 3.19, 7.0], [1.6, 3.19, 13.6], [0.08, 3.19, 13.6], 'liso', 0x4a4c4e);
  cuad([0.95, 6.59, -0.06], [2.4, 6.59, -0.06], [2.4, 6.59, 1.3], [0.95, 6.59, 1.3], 'liso', NEGRO);

  // ---------- PARAPETS AND ROOF ----------
  caja(0.93, 12.2, 6.6, 8.1, -0.07, 0.22, 'liso', NEGRO);
  caja(0.93, 1.2, 6.6, 8.1, 0.22, 7.0, 'liso', NEGRO);
  caja(11.95, 12.2, 6.6, 8.1, 0.22, 7.0, 'liso', NEGRO);
  caja(11.95, 12.2, 6.6, 7.8, 7.0, 13.6, 'liso', NEGRO);
  caja(0.02, 0.28, 6.6, 7.8, 6.95, 13.65, 'liso', NEGRO);
  caja(0.28, 1.2, 6.6, 7.8, 6.95, 7.22, 'liso', NEGRO);
  caja(0.28, 11.95, 6.6, 7.8, 13.4, 13.65, 'liso', NEGRO);
  techo(1.2, 11.95, 0.22, 7.22, 7.0, 'concreto', 0x77787a);
  techo(0.28, 11.95, 7.22, 13.4, 7.0, 'concreto', 0x77787a);
  caja(0.93, 1.2, 6.75, 7.5, 13.65, 24.7, 'liso', NEGRO);
  caja(11.95, 12.2, 6.75, 7.5, 13.65, 24.7, 'liso', NEGRO);
  caja(1.2, 11.95, 6.75, 7.5, 24.45, 24.7, 'liso', NEGRO);
  techo(1.2, 11.95, 13.65, 24.45, 6.93, 'concreto', 0x808183);
  // metal cappings
  caja(0.93, 12.2, 8.1, 8.13, -0.07, 0.22, 'metal', 0x3b3e42);
  caja(0.93, 1.2, 8.1, 8.13, 0.22, 7.0, 'metal', 0x3b3e42);
  // roof equipment
  caja(7.5, 9.3, 7.0, 7.7, 9.5, 11.0, 'metal', 0xa8abad);
  caja(4.0, 5.6, 6.9, 7.3, 17.5, 20.5, 'vidrio', 0x7f8d92);
  // security camera on the corner
  caja(1.02, 1.1, 8.1, 8.35, 0.05, 0.13, 'metal', 0xd0d0d0);
  caja(0.96, 1.16, 8.33, 8.5, -0.05, 0.2, 'liso', 0xd8d8d6);

  // ---------- FRONT MURAL ----------
  const F = (a, b, y0, y1, col, d = 0.02) => pano('frente', a, b, y0, y1, -d, 'liso', col);
  F(2.2, 3.7, 3.8, 6.6, 0xc3d3c3);
  F(2.2, 3.7, 3.8, 4.25, 0x9dbb95, 0.025);
  F(2.62, 3.45, 3.95, 6.2, 0x24282a, 0.03);
  F(2.62, 3.45, 5.04, 5.09, 0x8b9294, 0.035);
  const disco = (cx, cy, r, z, col) => {
    const k = 12, q = [];
    for (let i = 0; i < k; i++) q.push([cx + r * Math.cos(i * Math.PI * 2 / k), cy + r * Math.sin(i * Math.PI * 2 / k), z]);
    for (let i = 1; i < k - 1; i += 2) cuad(q[0], q[i], q[i + 1], q[(i + 2) % k], 'liso', col);
  };
  [4.48, 5.55].forEach(y => {
    disco(3.03, y, 0.34, -0.04, 0x7d8588);
    disco(3.03, y, 0.27, -0.045, 0x0e1011);
  });
  // kitchen and refrigerator scene
  F(3.7, 6.7, 3.8, 6.6, 0x39423a);
  F(3.7, 4.9, 4.0, 6.15, 0x4d5650, 0.025);
  F(4.28, 4.31, 4.0, 6.15, 0x1a1d1c, 0.03);
  F(4.4, 4.8, 5.1, 5.75, 0x15191b, 0.03);
  F(5.0, 6.7, 5.3, 6.0, 0x7f9670, 0.025);
  F(5.0, 6.7, 4.95, 5.07, 0xb9c2ae, 0.025);
  F(5.0, 6.7, 6.15, 6.6, 0x1f2523, 0.025);
  aviso('frente', 4.5, 6.4, 6.22, 6.45, -0.035, 'Family Hub™ FlexZone', {fondo: 0x1f2523, tinta: 0xe6ebe6});
  // Samsung green panel
  F(6.7, 12.2, 3.8, 6.6, 0x3f6b3c);
  F(6.7, 8.3, 3.8, 6.6, 0x2f5530, 0.025);
  F(10.9, 12.2, 3.8, 6.6, 0x5b8454, 0.025);
  for (let i = 0; i < 9; i++) F(10.98 + i * 0.135, 11.01 + i * 0.135, 3.8, 6.6, 0x3e643b, 0.03);
  F(8.3, 10.9, 4.35, 4.65, 0xa9bb8e, 0.03);
  aviso('frente', 6.85, 8.25, 6.12, 6.42, -0.035, 'SAMSUNG', {fondo: 0x2f5530, tinta: 0xffffff});
  F(8.45, 10.75, 4.75, 6.2, 0x101417, 0.03);
  F(8.53, 10.67, 4.83, 6.12, 0x24464f, 0.035);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++)
    F(8.65 + i * 0.5, 9.05 + i * 0.5, 4.95 + j * 0.42, 5.27 + j * 0.42, [0xb06a36, 0x4c8aa0, 0xc2a94d, 0x6d5587][(i + j) % 4], 0.04);
  aviso('frente', 8.1, 11.25, 3.88, 4.35, -0.045, 'Tecnología que facilita tu vida', {fondo: 0x17211f, tinta: 0xffffff});
  // yellow chair
  F(11.45, 11.95, 4.35, 4.95, 0xc6c43a, 0.045);
  F(11.4, 12.0, 4.2, 4.38, 0xd8d44a, 0.05);
  F(11.45, 11.5, 3.9, 4.2, 0xb0a838, 0.045);
  F(11.9, 11.95, 3.9, 4.2, 0xb0a838, 0.045);
  // red banner
  caja(4.95, 8.05, 3.88, 5.32, -0.06, 0, 'liso', 0xc9242f);
  aviso('frente', 5.05, 7.95, 4.86, 5.24, -0.065, 'Los precios más', {fondo: 0xc9242f, tinta: 0xffffff});
  aviso('frente', 5.05, 7.95, 4.46, 4.84, -0.065, 'bajos están en', {fondo: 0xc9242f, tinta: 0xffe07a});
  aviso('frente', 5.6, 7.4, 4.0, 4.4, -0.065, 'Mansión', {fondo: 0xc9242f, tinta: 0xffffff});

  // ---------- LEFT SIDE MURAL ----------
  const L = (a, b, y0, y1, col, p) => pano('izq', a, b, y0, y1, p, 'liso', col);
  // front stretch: kitchen (x = 1.0)
  L(1.2, 7.0, 3.8, 4.2, 0xa9c0a6, 0.98);
  L(4.7, 6.9, 5.3, 6.45, 0x59635f, 0.975);
  L(5.75, 5.79, 5.3, 6.45, 0x2b3130, 0.97);
  L(3.5, 6.9, 4.1, 4.95, 0x6e7a75, 0.975);
  L(3.5, 6.9, 4.95, 5.05, 0xe2e6e0, 0.97);
  for (let i = 0; i < 4; i++) L(3.6 + i * 0.82, 4.3 + i * 0.82, 4.2, 4.85, i === 1 ? 0x1f2526 : 0x89958f, 0.97);
  L(2.75, 3.4, 4.1, 6.2, 0x4a5253, 0.97);
  L(2.87, 3.28, 4.35, 4.95, 0x15191a, 0.965);
  L(2.87, 3.28, 5.35, 5.95, 0x15191a, 0.965);
  L(1.7, 2.3, 4.9, 6.0, 0x6f9362, 0.975);
  L(1.88, 2.12, 4.3, 4.9, 0xe9ece6, 0.975);
  // return face of the projecting volume
  pano('frente', 0.08, 1.0, 3.8, 6.6, 6.98, 'liso', 0xb4c9b8);
  pano('frente', 0.25, 0.85, 4.1, 6.3, 6.97, 'liso', 0x65716b);
  // projecting stretch: living room
  L(7.0, 13.6, 3.8, 6.6, 0xaecbb5, 0.07);
  L(7.0, 13.6, 3.8, 4.25, 0x86a585, 0.065);
  L(7.0, 8.1, 4.25, 6.6, 0xcddccf, 0.065);
  L(9.4, 11.6, 5.3, 6.2, 0xe8ece6, 0.06);
  L(9.52, 11.48, 5.4, 6.1, 0x5f8a6b, 0.055);
  L(9.0, 12.3, 4.5, 5.0, 0x4f7d5c, 0.055);
  L(8.8, 12.5, 4.15, 4.55, 0x5f9069, 0.05);
  L(9.4, 9.9, 4.55, 4.9, 0xd9e0c9, 0.045);
  L(11.3, 11.8, 4.55, 4.9, 0xd9e0c9, 0.045);
  L(12.8, 13.3, 4.1, 5.7, 0x3f6a48, 0.055);
  L(8.2, 8.5, 4.2, 5.6, 0x4c7a50, 0.055);
  for (let z = 8.65; z < 13.5; z += 1.65) L(z, z + 0.02, 3.8, 6.6, 0x93ac98, 0.04);

  // ---------- GROUND FLOOR GLASS ----------
  const g = {vidrio: VID, marco: MARCO, grosor: 0.06};
  const x0 = 1.5, bw = (10.15 - x0) / 6;
  for (let i = 0; i < 6; i++) {
    const a = x0 + i * bw, b = a + bw;
    ventana('frente', a, b, 2.45, 3.15, 1.0, g);
    if (i === 2 || i === 3) {
      ventana('frente', a, b, 0.05, 2.42, 1.0, {vidrio: 0x1d2628, marco: METAL, grosor: 0.08, nx: 2});
      const m = (a + b) / 2;
      caja(m - 0.13, m - 0.09, 0.85, 1.6, 0.88, 0.99, 'metal', 0xd2d5d6);
      caja(m + 0.09, m + 0.13, 0.85, 1.6, 0.88, 0.99, 'metal', 0xd2d5d6);
    } else {
      ventana('frente', a, b, 0.12, 2.42, 1.0, g);
    }
  }
  caja(x0, 10.15, 0, 0.12, 0.92, 1.0, 'concreto', 0x77787a);
  aviso('frente', 7.35, 8.6, 2.52, 2.8, 0.9, 'SAMSUNG', {fondo: 0x20292b, tinta: 0xffffff});
  pano('frente', 7.35, 8.6, 2.52, 2.8, 0.93, 'liso', 0x20292b);
  // snowflake decals
  const copo = (cx, cy, r) => {
    for (let k = 0; k < 4; k++) {
      const t = k * Math.PI / 4, c = Math.cos(t), s = Math.sin(t), w = 0.022;
      cuad([cx - c * r - s * w, cy - s * r + c * w, 0.96], [cx + c * r - s * w, cy + s * r + c * w, 0.96],
           [cx + c * r + s * w, cy + s * r - c * w, 0.96], [cx - c * r + s * w, cy - s * r - c * w, 0.96], 'liso', 0xf2f5f5);
    }
  };
  copo(6.55 + 0.05, 2.0, 0.27);
  copo(9.45, 2.0, 0.27);
  // left side shop windows
  for (let i = 0; i < 5; i++) {
    const a = 1.0 + i * 1.58, b = a + 1.58;
    ventana('izq', a, b, 0.12, 2.42, 1.5, g);
    ventana('izq', a, b, 2.45, 3.15, 1.5, g);
  }
  caja(1.42, 1.5, 0, 0.12, 1.0, 8.9, 'concreto', 0x77787a);
  caja(1.4, 1.52, 0, 3.2, 0.9, 1.02, 'metal', MARCO);

  // ---------- LOUVRED GRILLES ----------
  caja(10.15, 11.7, 0, 3.2, 0.72, 1.0, 'liso', OSC);
  caja(10.15, 10.23, 0, 3.2, 0.6, 0.72, 'metal', METAL);
  caja(11.62, 11.7, 0, 3.2, 0.6, 0.72, 'metal', METAL);
  caja(1.3, 1.5, 0, 3.2, 8.9, 11.2, 'liso', OSC);
  [8.9, 10.01, 11.12].forEach(z => caja(1.18, 1.3, 0, 3.2, z, z + 0.08, 'metal', METAL));
  for (let i = 0; i < 18; i++) {
    const y = 0.1 + i * 0.172;
    caja(10.23, 11.62, y, y + 0.085, 0.62, 0.72, 'metal', 0xb9bdbf);
    caja(1.2, 1.3, y, y + 0.085, 8.98, 11.12, 'metal', 0xa4a8aa);
  }

  // ---------- REAR BLOCK, LEFT SIDE ----------
  caja(0.96, 1.0, 3.25, 3.4, 13.6, 24.7, 'concreto', GRIS2);
  caja(0.93, 1.0, 4.3, 4.42, 13.8, 24.0, 'concreto', 0xbab6ac);
  const vt = {vidrio: 0x55666c, marco: 0x4a4e50, grosor: 0.07};
  ventana('izq', 13.9, 19.8, 4.42, 6.6, 1.0, {...vt, nx: 4, ny: 2});
  ventana('izq', 20.8, 23.8, 4.42, 6.6, 1.0, {...vt, nx: 3, ny: 2});
  // roller door
  caja(0.94, 1.0, 0, 2.75, 20.7, 23.9, 'metal', 0x7f8385);
  for (let i = 0; i < 13; i++) L(20.82, 23.78, 0.08 + i * 0.2, 0.23 + i * 0.2, 0xa3a7a8, 0.93);
  // facade joints
  [20.3, 24.2].forEach(z => L(z, z + 0.03, 0, 6.75, 0x7c7972, 0.985));

  // ---------- BACK ----------
  rejilla(1.8, 11.4, 4.3, 6.2, 4, 1, (a, b, c, d) => ventana('fondo', a, b, c, d, 24.7, {...vt, nx: 2}), {margenX: 0.45, margenY: 0.1});
  ventana('fondo', 7.5, 9.5, 1.3, 2.5, 24.7, {...vt, nx: 2});
  pano('fondo', 3.0, 4.1, 0, 2.2, 24.72, 'metal', 0x5b5f61);

  // ---------- ROOFTOP LOGO SIGNS ----------
  const letrero = (lado, base) => {
    const fr = lado === 'frente', o = fr ? 4.1 : 13.3, p = fr ? 0.0 : 0.08;
    const P = (u, y, d) => fr ? [o + u, y, p + d] : [p + d, y, o - u];
    const B = (u0, u1, y0, y1, d0, d1, m, c) => fr
      ? caja(o + u0, o + u1, y0, y1, p + d0, p + d1, m, c)
      : caja(p + d0, p + d1, y0, y1, o - u1, o - u0, m, c);
    const T = (u0, u1, y0, y1, d, t, op) => fr
      ? aviso('frente', o + u0, o + u1, y0, y1, p + d, t, op)
      : aviso('izq', o - u1, o - u0, y0, y1, p + d, t, op);
    const Q = (pts, d, c) => cuad(...pts.map(q => P(q[0], base + q[1], d)), 'liso', c);
    // support frame
    for (let i = 0; i < 7; i++) {
      const u = 0.35 + i * 0.81;
      B(u, u + 0.05, base - 0.05, base + 0.6, 0.12, 0.18, 'metal', 0x44474a);
    }
    B(0.2, 5.4, base + 0.08, base + 0.13, 0.11, 0.17, 'metal', 0x55585b);
    B(0.2, 5.4, base + 0.52, base + 0.57, 0.11, 0.17, 'metal', 0x55585b);
    // silver swoosh
    const E = (t, k) => {
      const x = 1.55 * k * Math.cos(t), y = 0.62 * k * Math.sin(t);
      return [1.6 + x * 0.94 - y * 0.34, 1.25 + x * 0.34 + y * 0.94];
    };
    for (let i = 0; i < 24; i++) {
      const a = i * Math.PI / 12, b = (i + 1) * Math.PI / 12;
      Q([E(a, 0.9), E(b, 0.9), E(b, 1), E(a, 1)], 0.11, 0x9da2a7);
    }
    // house
    B(0.38, 1.82, base + 0.5, base + 1.45, 0.05, 0.12, 'liso', 0x8d9195);
    B(0.42, 0.64, base + 1.45, base + 2.08, 0.05, 0.12, 'liso', 0xb3353a);
    Q([[0.05, 1.42], [1.1, 2.15], [2.15, 1.42], [1.1, 1.42]], 0.045, 0x8d9195);
    Q([[0.12, 1.44], [1.1, 2.12], [1.1, 1.97], [0.32, 1.44]], 0.035, 0xc0272d);
    Q([[2.08, 1.44], [1.1, 2.12], [1.1, 1.97], [1.88, 1.44]], 0.035, 0xc0272d);
    Q([[0.36, 1.44], [1.1, 1.94], [1.84, 1.44], [1.1, 1.44]], 0.035, 0xe4e6e7);
    T(0.44, 1.76, base + 0.55, base + 1.48, 0.03, 'M', {fondo: 0xe4e6e7, tinta: 0xc4161d});
    // lettering
    B(1.82, 5.4, base + 0.56, base + 1.24, 0.06, 0.12, 'liso', 0xc6cacd);
    T(1.84, 5.38, base + 0.58, base + 1.22, 0.045, 'ansión', {fondo: 0xc6cacd, tinta: 0x43474b});
    B(0.6, 5.4, base + 0.14, base + 0.5, 0.06, 0.12, 'liso', 0xc6cacd);
    T(0.62, 5.38, base + 0.15, base + 0.49, 0.045, 'Electrodomésticos', {fondo: 0xc6cacd, tinta: 0x2c2f32});
  };
  letrero('frente', 8.13);
  letrero('izq', 7.8);
  // rear brace of the side sign
  cuad([0.24, 9.0, 8.1], [0.24, 8.93, 8.1], [2.2, 7.0, 8.1], [2.2, 7.08, 8.1], 'metal', 0x3c3f42);
}
