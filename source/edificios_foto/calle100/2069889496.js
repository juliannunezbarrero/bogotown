export const medidas = { ancho: 16, fondo: 33.7, alto: 25.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LONA = 0xe2e2de, LONA2 = 0xd2d3d0, GRIS = 0xa3a197, GRIS2 = 0x969489;
  const NEGRO = 0x1d2022, VERDE = 0x1f5138, VERDE2 = 0x184430, ACERO = 0x4b5356;

  // ---------- yard slab ----------
  caja(0, 16, 0, 0.08, 0, 33.7, 'concreto', 0x77766f);

  // ---------- front and left fences ----------
  caja(0, 16, 0.08, 0.28, 0.02, 0.24, 'concreto', 0x8d8a80);
  baranda('frente', 0.05, 15.95, 0.28, 0.13, {alto: 2.4, color: NEGRO, cada: 0.17});
  caja(0, 16, 0.55, 0.61, 0.1, 0.16, 'metal', NEGRO);
  caja(0, 16, 2.25, 2.31, 0.1, 0.16, 'metal', NEGRO);
  for (const x of [0, 2.6, 5.2, 7.8, 8.1, 10.7, 13.3, 15.88]) {
    caja(x, x + 0.12, 0.08, 2.85, 0.07, 0.19, 'metal', NEGRO);
  }
  // sliding gate
  caja(5.3, 7.8, 0.3, 0.55, 0.09, 0.17, 'metal', NEGRO);
  caja(5.3, 7.8, 1.35, 1.43, 0.09, 0.17, 'metal', NEGRO);
  caja(0, 0.16, 0.08, 0.28, 0.24, 20, 'concreto', 0x8d8a80);
  baranda('izq', 0.2, 20, 0.28, 0.08, {alto: 2.3, color: NEGRO, cada: 0.24});
  for (let i = 1; i < 8; i++) {
    caja(0.02, 0.14, 0.08, 2.75, i * 2.5, i * 2.5 + 0.12, 'metal', NEGRO);
  }

  // ---------- rear shed: car wash and tyre shop ----------
  const S0 = 20, S1 = 33.7, SM = 26.85, SX = 10;
  caja(0, SX, 0.08, 4, S0, S1, 'liso', 0xc9cbc8);
  // ribbed pale roof, two slopes
  const tiras = 20;
  for (let i = 0; i < tiras; i++) {
    const a = i * SX / tiras, b = (i + 1) * SX / tiras;
    const c = i % 4 === 3 ? 0xc3c8c8 : (i % 2 ? 0xdcdedb : 0xe8e9e6);
    inclinado(a, b, 4, S0, 5.6, SM, 'metal', c);
    inclinado(a, b, 5.6, SM, 4, S1, 'metal', c);
  }
  for (const x of [0.01, SX - 0.01]) {
    cuad([x, 4, S0], [x, 5.6, SM], [x, 4, S1], [x, 4, SM], 'liso', 0xd5d6d2);
  }
  // shed fascia, canopy and signs
  caja(0, SX, 3.95, 4.12, S0 - 0.15, S0 + 0.05, 'metal', 0x8e9596);
  caja(0, SX, 2.95, 3.05, S0 - 1.2, S0, 'metal', 0x858b8c);
  caja(0.2, 4.7, 3.05, 3.93, S0 - 0.12, S0, 'liso', 0xcfe0e6);
  aviso('frente', 0.25, 4.65, 3.1, 3.88, S0 - 0.14, 'AUTOLAVADO', {fondo: 0xcfe3ea, tinta: 0x1f6fae});
  caja(5, 9.7, 3.05, 3.93, S0 - 0.12, S0, 'liso', 0x222222);
  aviso('frente', 5.05, 9.65, 3.1, 3.88, S0 - 0.14, 'MONTALLANTAS', {fondo: 0xf0d02c, tinta: 0x151515});
  for (const x of [0.1, 3.3, 6.6, 9.75]) {
    caja(x, x + 0.14, 0.08, 2.96, S0 - 1.15, S0 - 1.01, 'metal', ACERO);
  }
  // three fully glazed shop bays under the canopy
  ventana('frente', 0.3, 3.2, 0.15, 2.85, S0, {vidrio: 0x3b4d55, marco: 0x5a6163, nx: 3, ny: 2});
  ventana('frente', 3.5, 6.5, 0.15, 2.85, S0, {vidrio: 0x344850, marco: 0x5a6163, nx: 3, ny: 1});
  ventana('frente', 6.8, 9.6, 0.15, 2.85, S0, {vidrio: 0x3b4d55, marco: 0x5a6163, nx: 3, ny: 2});
  // side windows
  rejilla(S0 + 0.8, S1 - 0.8, 2.3, 3.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0, {vidrio: 0x3e5058, marco: 0x6b7274, saliente: 0, nx: 2});
  }, {margenX: 0.6, margenY: 0});

  // ---------- three vaulted tents, gables facing the yard ----------
  const T0 = 10, T1 = 16, EAVE = 6.6, RISE = 2.8, N = 16;
  const naves = [[3, 13.2], [13.2, 23.4], [23.4, 33.7]];
  naves.forEach(([z0, z1], k) => {
    const zc = (z0 + z1) / 2, r = (z1 - z0) / 2;
    caja(T0, T1, 0.08, EAVE, z0, z1, 'liso', LONA);
    const P = (i, d) => {
      const t = Math.PI * i / N;
      return [EAVE + (RISE + d) * Math.sin(t), zc - (r + (d < 0 ? d : 0)) * Math.cos(t)];
    };
    for (let i = 0; i < N; i++) {
      const [ya, za] = P(i, 0), [yb, zb] = P(i + 1, 0);
      const [yc, zc1] = P(i, -0.4), [yd, zd] = P(i + 1, -0.4);
      // grey weathered canvas with a paler edge band
      cuad([T0, ya, za], [T0 + 0.7, ya, za], [T0 + 0.7, yb, zb], [T0, yb, zb], 'liso', 0xc4c3bc);
      cuad([T0 + 0.7, ya, za], [T1, ya, za], [T1, yb, zb], [T0 + 0.7, yb, zb], 'liso', i % 2 ? GRIS : GRIS2);
      for (const x of [T0, T1]) {
        cuad([x, EAVE, za], [x, ya, za], [x, yb, zb], [x, EAVE, zb], 'liso', LONA);
      }
      // seam following the arch on the gable
      cuad([T0 - 0.03, ya, za], [T0 - 0.03, yb, zb], [T0 - 0.03, yd, zd], [T0 - 0.03, yc, zc1], 'liso', 0xb9bab5);
    }
    // gable: edge poles, lower steel skirt and printed lettering
    caja(T0 - 0.12, T0 + 0.04, 0.08, EAVE, z0, z0 + 0.16, 'metal', ACERO);
    if (k < 2) {
      caja(T0 - 0.05, T0, 0.08, 2.7, z0 + 0.2, z1, 'metal', 0x767b7b);
      for (let j = 1; j < 9; j++) {
        const z = z0 + j * (z1 - z0) / 9;
        caja(T0 - 0.12, T0, 0.08, 3.3, z, z + 0.08, 'metal', 0x565d5f);
      }
      caja(T0 - 0.1, T0, 2.66, 2.76, z0, z1, 'metal', ACERO);
    }
    if (k === 0) {
      aviso('izq', zc - 2.3, zc + 2.3, 6.9, 8.2, T0 - 0.05, 'VIVE', {fondo: LONA, tinta: 0x56607f});
      aviso('izq', zc - 2.1, zc + 2.1, 5, 6.7, T0 - 0.05, '100', {fondo: LONA, tinta: 0x2d3768});
    }
    // canvas joints on the hidden right side
    for (let j = 1; j < 4; j++) {
      const z = z0 + j * (z1 - z0) / 4;
      pano('der', z, z + 0.08, 0.1, EAVE, T1, 'liso', LONA2);
    }
  });
  // street-facing long side of the first tent
  caja(T0, T1, 6.45, 6.72, 2.84, 3.02, 'metal', ACERO);
  caja(T0, T1, 2.75, 2.9, 2.88, 3.02, 'metal', ACERO);
  pano('frente', T0 + 0.1, T1, 0.1, 2.75, 2.97, 'metal', 0x62686a);
  for (let i = 0; i < 4; i++) {
    const x = T0 + i * 1.95;
    caja(x, x + 0.13, 0.08, 6.5, 2.87, 3.02, 'metal', ACERO);
  }
  // glazing between the posts: dark below, pale translucent sheets above
  // (the upper panes keep the white look of the wall in the photos)
  for (let i = 0; i < 3; i++) {
    const a = T0 + 0.2 + i * 1.95, b = a + 1.68;
    ventana('frente', a, b, 0.3, 2.65, 2.96, {vidrio: 0x3b4d55, marco: ACERO, nx: 2});
    ventana('frente', a, b, 2.98, 6.38, 2.98, {vidrio: 0xe4e6e3, marco: LONA2, grosor: 0.05, saliente: 0.03});
  }
  // rear eave
  caja(T0, T1, 6.45, 6.7, 33.55, 33.7, 'metal', ACERO);

  // ---------- billboard mast ----------
  const px = 1.75, pz = 10, L = 14;
  const tubo = (y0, r0, y1, r1, mat, color) => {
    for (let i = 0; i < L; i++) {
      const a = 2 * Math.PI * i / L, b = 2 * Math.PI * (i + 1) / L;
      cuad([px + r0 * Math.cos(a), y0, pz + r0 * Math.sin(a)],
           [px + r0 * Math.cos(b), y0, pz + r0 * Math.sin(b)],
           [px + r1 * Math.cos(b), y1, pz + r1 * Math.sin(b)],
           [px + r1 * Math.cos(a), y1, pz + r1 * Math.sin(a)], mat, color);
    }
  };
  caja(px - 0.8, px + 0.8, 0.08, 0.35, pz - 0.8, pz + 0.8, 'concreto', 0x8f8c84);
  for (let i = 0; i < 6; i++) {
    tubo(0.35 + i * 0.35, 0.52, 0.7 + i * 0.35, 0.52, 'liso', i % 2 ? 0xe3b32a : 0x1b1b1b);
  }
  tubo(2.45, 0.51, 13.6, 0.47, 'liso', VERDE);
  tubo(13.6, 0.47, 13.75, 0.68, 'liso', VERDE2);
  tubo(13.75, 0.68, 13.95, 0.68, 'liso', VERDE2);
  tubo(13.95, 0.68, 14.1, 0.43, 'liso', VERDE2);
  tubo(14.1, 0.43, 21, 0.4, 'liso', VERDE);
  tubo(20.6, 0.4, 21, 0.65, 'liso', VERDE2);

  // ladder on the back of the mast
  const lz = pz + 0.72;
  for (const x of [px - 0.22, px + 0.18]) {
    caja(x, x + 0.04, 5.5, 20.4, lz, lz + 0.04, 'metal', 0x39443f);
  }
  for (let i = 0; i < 37; i++) {
    const y = 5.6 + i * 0.4;
    caja(px - 0.2, px + 0.2, y, y + 0.03, lz, lz + 0.03, 'metal', 0x39443f);
  }
  for (let i = 0; i < 6; i++) {
    const y = 5.8 + i * 2.8;
    caja(px - 0.03, px + 0.03, y, y + 0.05, pz + 0.3, lz + 0.02, 'metal', 0x39443f);
  }

  // circular maintenance platform
  const RY = 20.35;
  for (const r of [0.8, 1.15, 1.55]) {
    for (let i = 0; i < 20; i++) {
      const a = 2 * Math.PI * i / 20, b = 2 * Math.PI * (i + 1) / 20;
      const p = (q, y) => [px + r * Math.cos(q), y, pz + r * Math.sin(q)];
      cuad(p(a, RY), p(b, RY), p(b, RY + 0.08), p(a, RY + 0.08), 'metal', NEGRO);
    }
  }
  for (let i = 0; i < 12; i++) {
    const a = 2 * Math.PI * i / 12, c = Math.cos(a), s = Math.sin(a), w = 0.025;
    cuad([px + 0.35 * c - w * s, RY + 0.04, pz + 0.35 * s + w * c],
         [px + 1.55 * c - w * s, RY + 0.04, pz + 1.55 * s + w * c],
         [px + 1.55 * c + w * s, RY + 0.04, pz + 1.55 * s - w * c],
         [px + 0.35 * c + w * s, RY + 0.04, pz + 0.35 * s - w * c], 'metal', NEGRO);
  }

  // double-sided billboard, perpendicular to the street
  const B0 = -1.4, B1 = 11.6, xi = 1.4, xd = 2.1, Y0 = 21.6, Y1 = 25.7;
  caja(px - 0.25, px + 0.25, 20.95, 21.4, B0, B1, 'metal', NEGRO);
  caja(xi, xd, 21.4, Y1, B0 + 0.05, B1 - 0.05, 'metal', 0x26292b);
  // left face: purple advert
  const fi = xi - 0.02;
  pano('izq', B0 + 0.2, B1 - 0.2, Y0, Y1 - 0.12, fi, 'liso', 0x50358a);
  cuad([fi - 0.01, 25.55, B1 - 0.2], [fi - 0.01, 25.55, B0 + 0.2],
       [fi - 0.01, 24.8, B0 + 0.2], [fi - 0.01, 23.7, B1 - 0.2], 'liso', 0xb93340);
  const disco = (z, y, rz, ry, x, color) => {
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI / 2 + Math.PI * i / 8, b = a + Math.PI / 8;
      cuad([x, y + ry * Math.sin(a), z - rz * Math.cos(a)], [x, y + ry * Math.sin(a), z + rz * Math.cos(a)],
           [x, y + ry * Math.sin(b), z + rz * Math.cos(b)], [x, y + ry * Math.sin(b), z - rz * Math.cos(b)], 'liso', color);
    }
  };
  disco(8.9, 24.05, 1.75, 1.15, fi - 0.02, 0xe9eef5);
  disco(8.9, 24.05, 1.6, 1.02, fi - 0.03, 0x2169b5);
  aviso('izq', 7.8, 10, 23.55, 24.55, fi - 0.05, 'YOGO YOGO', {fondo: 0x2169b5, tinta: 0xffffff});
  aviso('izq', 7.2, 10.9, 21.95, 22.7, fi - 0.04, 'ILUMIMOCHIS', {fondo: 0x50358a, tinta: 0xf2cf57});
  disco(5.5, 23.5, 1.15, 0.8, fi - 0.03, 0xe8653a);
  disco(2.9, 24.3, 0.7, 0.6, fi - 0.03, 0xf09a3c);
  disco(2.9, 23.1, 0.85, 0.85, fi - 0.03, 0xf09a3c);
  disco(0.5, 23.3, 0.8, 0.75, fi - 0.03, 0x62c94c);
  aviso('izq', -1, 0.8, 24.5, 25.3, fi - 0.04, 'Alpina', {fondo: 0xf4f4f4, tinta: 0x24458f});
  // right face: yellow advert
  const fd = xd + 0.02;
  pano('der', B0 + 0.2, B1 - 0.2, Y0, Y1 - 0.12, fd, 'liso', 0xd9ae2c);
  disco(3.6, 23.3, 1.4, 1.1, fd + 0.01, 0x5cb6c4);
  disco(4.6, 22.8, 1.1, 1.1, fd + 0.02, 0xc98fae);
  disco(4.6, 24.4, 0.45, 0.6, fd + 0.03, 0x8a5a42);
  aviso('der', 6.2, 11.1, 22.7, 23.7, fd + 0.03, 'Elígelas en tu app', {fondo: 0xd9ae2c, tinta: 0x3a3320});
  // border frames
  for (const [a, b] of [[xi - 0.1, xi], [xd, xd + 0.1]]) {
    caja(a, b, 21.4, Y0, B0, B1, 'metal', NEGRO);
    caja(a, b, Y1 - 0.12, Y1, B0, B1, 'metal', NEGRO);
    caja(a, b, 21.4, Y1, B0, B0 + 0.2, 'metal', NEGRO);
    caja(a, b, 21.4, Y1, B1 - 0.2, B1, 'metal', NEGRO);
  }
  // catwalks, brackets and floodlights
  for (let i = 0; i < 6; i++) {
    const z = B0 + 0.4 + i * 2.4;
    caja(0.35, 3.15, 21.2, 21.28, z, z + 0.08, 'metal', NEGRO);
  }
  for (const x of [0.65, 2.75]) {
    caja(x, x + 0.06, 21.27, 21.33, B0, B1, 'metal', 0x3a3f41);
  }
  for (const z of [1, 5.8, 10.6]) {
    caja(0.1, 3.4, 21.27, 21.33, z, z + 0.06, 'metal', NEGRO);
    caja(0.05, 0.4, 21.3, 21.5, z - 0.17, z + 0.23, 'metal', 0x303436);
    caja(3.1, 3.45, 21.3, 21.5, z - 0.17, z + 0.23, 'metal', 0x303436);
  }
}
