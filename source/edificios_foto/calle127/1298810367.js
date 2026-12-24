export const medidas = { ancho: 13.0, fondo: 30.3, alto: 21.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x7d828a, ACERO = 0x8b9198, BLANCO = 0xe4e5e3, AZUL = 0x2c5fa8, AZULV = 0x2f6fb8;
  const CONC = 0x8d8a84, POSTE = 0x2b3a78, NEGRO = 0x22252b;
  const L = 0.03, R = 12.95, F = 30.3, B = 2.75, T = 5.0;

  // ---------- Main volumes ----------
  caja(L, R, B, T, 0, F, 'liso', 0x8f979f);              // upper body of the shed
  caja(L, 1.5, 0, B, 0, F, 'concreto', GRIS);            // left pier and party wall
  caja(1.5, 3.25, 0, B, 0.18, F, 'concreto', GRIS);      // body behind the shutter
  caja(3.25, 6.45, 0, B, 4, F, 'liso', 0x5d6066);        // workshop back
  caja(6.45, R, 0, B, 11, F, 'liso', 0x4d84bd);          // car wash back
  caja(6.45, 6.6, 0, B, 0.3, 11, 'liso', 0x5b87b5);      // dividing wall
  caja(12.8, R, 0, B, 2.8, 11, 'liso', 0x6d9ac6);        // right wall
  techo(6.6, 12.95, 0, 11, 0.04, 'liso', 0x2a78c8);      // blue floor
  caja(6.6, 12.95, 0, 0.03, 0, 11, 'concreto', 0x4a78a8);
  pano('frente', 6.6, 12.8, 1.0, 1.1, 10.98, 'liso', 0xd8dde0);
  // yellow markings on the floor
  techo(6.75, 12.7, 5.2, 5.32, 0.055, 'liso', 0xc9b04a);
  techo(7.45, 7.75, 1.7, 2.4, 0.055, 'liso', 0xd0a83a);
  cuad([7.2, 0.055, 1.7], [8.0, 0.055, 1.7], [7.6, 0.055, 1.15], [7.6, 0.055, 1.15], 'liso', 0xd0a83a);

  // concrete step of the left half
  caja(1.3, 6.45, 0, 0.22, -0.4, 4, 'concreto', CONC);

  // ---------- Vaulted roof ----------
  const N = 20, yr = x => T + 1.5 * (1 - Math.pow((x - 6.5) / 6.5, 2));
  for (let i = 0; i < N; i++) {
    const a = 13 * i / N, b = 13 * (i + 1) / N, ya = yr(a), yb = yr(b);
    const col = i % 4 === 1 ? 0x8fb2d4 : 0xc3cbd1;
    cuad([a, ya, -0.15], [b, yb, -0.15], [b, yb, F], [a, ya, F], 'metal', col);
    const c = Math.max(L, a), d = Math.min(R, b);
    cuad([c, T - 0.02, 0], [d, T - 0.02, 0], [d, yr(d), 0], [c, yr(c), 0], 'liso', BLANCO);
    cuad([c, T - 0.02, F - 0.02], [d, T - 0.02, F - 0.02], [d, yr(d), F - 0.02], [c, yr(c), F - 0.02], 'liso', 0xc9ccca);
    // blue edge trim
    cuad([a, ya - 0.13, -0.15], [b, yb - 0.13, -0.15], [b, yb + 0.01, -0.15], [a, ya + 0.01, -0.15], 'liso', AZULV);
    cuad([a, ya - 0.13, -0.15], [b, yb - 0.13, -0.15], [b, yb - 0.13, 0], [a, ya - 0.13, 0], 'liso', AZULV);
  }
  caja(0, 0.12, T - 0.13, T + 0.02, -0.15, F, 'metal', AZULV);
  caja(12.88, 13, T - 0.13, T + 0.02, -0.15, F, 'metal', AZULV);
  // panel joints in the white gable
  [2.2, 4.0, 9.05, 10.9].forEach(x => pano('frente', x, x + 0.025, T, yr(x) - 0.12, -0.015, 'liso', 0xb9bcbc));

  // ---------- Main sign ----------
  const s0 = 4.08, s1 = 8.95, sy = 5.03, st = 5.76, r = 0.36, zs = -0.04;
  pano('frente', s0, s1, sy, st - r, zs, 'liso', AZUL);
  pano('frente', s0 + r, s1 - r, st - r, st, zs, 'liso', AZUL);
  for (let k = 0; k < 4; k++) {
    const u = k * Math.PI / 8, v = (k + 1) * Math.PI / 8;
    [[s0 + r, -1], [s1 - r, 1]].forEach(([cx, s]) => {
      const cy = st - r;
      cuad([cx, cy, zs], [cx + s * r * Math.cos(u), cy + r * Math.sin(u), zs],
           [cx + s * r * Math.cos(v), cy + r * Math.sin(v), zs], [cx, cy, zs], 'liso', AZUL);
    });
  }
  aviso('frente', 4.4, 8.6, 5.78, 6.18, -0.05, 'AUTOLAVADO', { fondo: BLANCO, tinta: 0xd39a35 });
  aviso('frente', 5.45, 7.6, 5.06, 5.33, -0.055, 'DETAILING 127', { fondo: AZUL, tinta: 0xffffff });
  // car silhouette
  const car = [[5.38, 5.2], [5.5, 5.33], [5.85, 5.41], [6.2, 5.52], [6.6, 5.57], [7.0, 5.53], [7.3, 5.44], [7.55, 5.4]];
  for (let i = 0; i < car.length - 1; i++) {
    const p = car[i], q = car[i + 1];
    cuad([p[0], p[1], -0.06], [q[0], q[1], -0.06], [q[0], q[1] + 0.035, -0.06], [p[0], p[1] + 0.035, -0.06],
      'liso', i < 3 ? 0xe9eef2 : 0xd9c78a);
  }
  // bubbles
  [[7.12, 5.63, 0.07], [7.3, 5.56, 0.06], [7.45, 5.65, 0.045], [7.6, 5.5, 0.08], [7.42, 5.44, 0.07]].forEach(([x, y, q]) => {
    const h = q * 0.5, w = q * 0.87;
    cuad([x - q, y, -0.065], [x - h, y - w, -0.065], [x + h, y - w, -0.065], [x + q, y, -0.065], 'liso', 0xdfeaf4);
    cuad([x - q, y, -0.065], [x - h, y + w, -0.065], [x + h, y + w, -0.065], [x + q, y, -0.065], 'liso', 0xdfeaf4);
  });

  // ---------- Glazed upper band ----------
  const filas = [2.83, 3.75, 4.6, 4.94];
  const vanos = [
    { xs: [0.15, 1.5, 2.75, 4.02, 5.3, 6.42], c: [0x41536b, 0x46607f, 0x4a6b94] },
    { xs: [6.68, 7.25, 8.42, 9.55], c: [0x4a7fb5, 0x2f6fc0, 0x2467c4] },
    { xs: [9.7, 10.85, 12.0, 12.85], c: [0x5f7f9f, 0x566f8c, 0x5a7694] }
  ];
  vanos.forEach(v => {
    for (let i = 0; i < v.xs.length - 1; i++)
      for (let j = 0; j < 3; j++)
        ventana('frente', v.xs[i], v.xs[i + 1], filas[j], filas[j + 1], 0,
          { vidrio: v.c[j], marco: ACERO, grosor: 0.035, saliente: 0.05 });
  });
  caja(L, R, B - 0.06, B + 0.09, -0.09, 0.05, 'metal', ACERO);
  caja(L, R, T - 0.07, T + 0.03, -0.08, 0.05, 'metal', ACERO);

  // ---------- Posts ----------
  caja(L, 0.17, 0, T, -0.1, 0.1, 'metal', 0x737a83);
  caja(6.45, 6.67, 0, T, -0.12, 0.3, 'metal', ACERO);
  caja(9.55, 9.69, B, T, -0.09, 0.05, 'metal', ACERO);
  caja(12.77, R, 0, T, -0.1, 0.12, 'metal', 0x737a83);
  // lamp and electricity meter on the central post
  caja(6.35, 6.75, 4.68, 4.76, -0.2, -0.05, 'metal', 0x4a4d52);
  caja(6.5, 6.58, 4.25, 4.31, -0.7, -0.1, 'metal', 0x55595f);
  caja(6.36, 6.6, 4.24, 4.32, -1.1, -0.65, 'metal', NEGRO);
  caja(6.36, 6.82, 2.48, 2.68, -0.16, -0.05, 'metal', 0x8d9db0);
  caja(6.44, 6.7, 2.08, 2.42, -0.27, -0.1, 'liso', 0xc9cbc8);
  pano('frente', 6.5, 6.64, 2.24, 2.35, -0.275, 'liso', 0x50565a);

  // ---------- Upper band signs ----------
  aviso('frente', 1.55, 2.78, 3.02, 3.76, -0.08, 'VIVA VERDE', { fondo: 0xe6eee2, tinta: 0x3f9a4c });
  pano('frente', 1.55, 2.78, 3.72, 3.78, -0.085, 'liso', 0x5fae5c);
  pano('frente', 1.55, 2.78, 3.0, 3.05, -0.085, 'liso', 0x5fae5c);
  aviso('frente', 2.82, 3.38, 2.88, 3.24, -0.08, 'SE ARRIENDA', { fondo: 0xe7dedb, tinta: 0xc2403c });
  caja(4.03, 5.83, 2.8, 3.56, -0.12, 0, 'liso', 0xc8322d);
  aviso('frente', 4.07, 5.79, 3.27, 3.53, -0.13, 'MULTISERVICIO', { fondo: 0xc8322d, tinta: 0xffffff });
  aviso('frente', 5.0, 5.79, 3.12, 3.26, -0.13, 'AUTOMOTRIZ', { fondo: 0xc8322d, tinta: 0x26357c });
  cuad([4.1, 2.88, -0.13], [5.15, 2.86, -0.13], [5.05, 3.03, -0.13], [4.15, 3.06, -0.13], 'liso', 0xe2b52c);
  cuad([4.2, 3.05, -0.13], [4.95, 3.03, -0.13], [4.72, 3.17, -0.13], [4.4, 3.18, -0.13], 'liso', 0xe2b52c);
  aviso('frente', 5.36, 5.68, 2.86, 3.09, -0.13, 'JB', { fondo: 0x3d66b0, tinta: 0xffffff });
  aviso('frente', 6.7, 7.0, 2.86, 3.01, -0.08, 'AIRE', { fondo: 0x3d78bd, tinta: 0xffffff });
  aviso('frente', 7.03, 7.38, 2.86, 3.03, -0.08, '50-55', { fondo: 0x3c6b52, tinta: 0xe9d98a });
  aviso('frente', 8.62, 9.6, 2.86, 3.36, -0.08, "Meguiar's", { fondo: 0x25221f, tinta: 0xe5c234 });

  // ---------- Left ground floor ----------
  caja(L, 1.52, 2.25, 2.69, -0.08, 0, 'metal', 0x7f858d);
  caja(0.2, 0.85, 1.35, 2.15, -0.14, 0, 'metal', 0x6d6e6a);
  rejilla(0.24, 0.81, 1.4, 2.1, 3, 2, (a, b, c, d) =>
    pano('frente', a, b, c, d, -0.145, 'liso', 0xa5a392), { margenX: 0.03, margenY: 0.04 });
  caja(1.42, 1.56, 0.22, B, -0.06, 0.18, 'metal', ACERO);
  caja(3.13, 3.28, 0.22, B, -0.06, 0.2, 'metal', ACERO);
  pano('frente', 1.56, 3.13, 0.22, B, 0.16, 'metal', 0x2b3d70);
  for (let i = 0; i < 12; i++) {
    const y = 0.28 + i * 0.205;
    caja(1.54, 3.15, y, y + 0.045, 0.02, 0.17, 'metal', 0xa9b0b8);
  }

  // workshop bay
  pano('frente', 3.25, 6.45, 0.22, B, 3.97, 'liso', 0x4b4d52);
  techo(3.27, 6.45, -0.38, 3.98, 0.235, 'concreto', 0x85695d);
  caja(3.5, 4.15, 0.22, 1.85, 0.3, 0.8, 'metal', 0xc23b4a);
  pano('frente', 3.68, 3.98, 1.45, 1.75, 0.29, 'liso', 0xd4d8cf);
  aviso('frente', 3.55, 4.1, 0.85, 1.02, 0.285, 'EVERET', { fondo: 0xc23b4a, tinta: 0xffffff });
  caja(4.3, 4.95, 0.22, 0.95, 0.9, 1.6, 'metal', 0xb52e2c);
  caja(4.35, 4.5, 0.95, 2.2, 1.3, 1.5, 'metal', 0xb52e2c);
  caja(5.55, 6.3, 0.22, 2.3, 2.2, 2.7, 'metal', 0x8e3029);
  caja(5.75, 6.1, 0.22, 0.85, 0.6, 0.95, 'liso', 0xc79a2e);

  // folded ladder gate beside the post
  caja(6.67, 6.71, 0.04, 2.6, -0.02, 0.03, 'metal', ACERO);
  caja(6.93, 6.97, 0.04, 2.6, -0.02, 0.03, 'metal', ACERO);
  for (let i = 0; i < 12; i++) caja(6.67, 6.97, 0.15 + i * 0.21, 0.18 + i * 0.21, -0.01, 0.02, 'metal', ACERO);

  // ---------- Vehicle gate, open inward on the right ----------
  const gx = t => 12.78 - 2.3 * t, gz = t => 0.1 + 2.7 * t;
  const barra = (t0, t1, y0, y1, c) =>
    cuad([gx(t0), y0, gz(t0)], [gx(t1), y0, gz(t1)], [gx(t1), y1, gz(t1)], [gx(t0), y1, gz(t0)], 'metal', c);
  barra(0, 1, 0.04, 0.85, 0x6f7780);
  for (let i = 0; i < 5; i++) barra(0, 1, 0.16 + i * 0.15, 0.19 + i * 0.15, 0x9aa1a8);
  for (let i = 0; i < 9; i++) barra(0, 1, 0.98 + i * 0.2, 1.015 + i * 0.2, ACERO);
  for (let i = 0; i <= 12; i++) {
    const t = i / 12 * 0.985, w = i % 6 === 0 ? 0.028 : 0.01;
    barra(t, Math.min(1, t + w), 0.04, 2.64, i % 6 === 0 ? 0x737a83 : ACERO);
  }
  // car wash back wall
  aviso('frente', 10.4, 11.9, 1.5, 2.3, 10.97, 'AUTOLAVADO', { fondo: 0x2f6499, tinta: 0xe8eef2 });

  // ---------- Right side ----------
  for (let i = 0; i <= 9; i++) {
    const z = 2.8 + i * 3.02;
    caja(12.9, 12.98, i === 0 ? 0 : 0.0, T - 0.1, z, z + 0.14, 'metal', ACERO);
  }
  for (let i = 0; i < 2; i++)
    ventana('der', 0.2 + i * 1.3, 1.5 + i * 1.3, 2.85, 4.85, R,
      { vidrio: 0x5f7f9f, marco: ACERO, grosor: 0.04, saliente: 0.03, ny: 3 });
  aviso('der', 3.1, 5.7, 3.3, 4.6, 12.965, 'AUTOLAVADO', { fondo: AZUL, tinta: 0xe5c234 });

  // ---------- Back ----------
  for (let i = 0; i < 4; i++)
    ventana('fondo', 1.2 + i * 2.9, 3.1 + i * 2.9, 3.3, 4.5, F - 0.03,
      { vidrio: 0x5a7690, marco: ACERO, saliente: 0.03, nx: 2 });

  // ---------- Billboard rising through the roof ----------
  const px = 3.4, pz = 5, pr = 0.33;
  const tubo = (rad, y0, y1, col) => {
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
      const x0 = px + rad * Math.cos(a), z0 = pz + rad * Math.sin(a);
      const x1 = px + rad * Math.cos(b), z1 = pz + rad * Math.sin(b);
      cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], 'metal', col);
      cuad([px, y1, pz], [x0, y1, z0], [x1, y1, z1], [px, y1, pz], 'metal', col);
    }
  };
  tubo(pr, 4.8, 19.6, POSTE);
  tubo(pr + 0.1, 11.2, 11.4, POSTE);
  tubo(pr + 0.1, 16.0, 16.25, POSTE);
  // panel facing right, running front to back
  caja(4.0, 4.16, 16.6, 21, 4, 13.2, 'metal', 0xaeb6b6);
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 3; j++)
      pano('der', 4.05 + i * 1.52, 5.52 + i * 1.52, 16.65 + j * 1.45, 18.05 + j * 1.45, 4.175, 'liso',
        [0xc3c9c6, 0xa9b4b3, 0xd2d5d0, 0xb4bfba][(i * 3 + j * 2) % 4]);
  // support structure
  const HIERRO = 0x2a2f45;
  caja(3.2, 3.6, 16.25, 16.6, 4, 13.2, 'metal', HIERRO);
  caja(3.0, 3.08, 16.5, 16.58, 4, 13.2, 'metal', HIERRO);
  caja(3.0, 3.08, 18.6, 18.68, 4, 13.2, 'metal', HIERRO);
  caja(3.0, 3.08, 20.5, 20.58, 4, 13.2, 'metal', HIERRO);
  caja(4.9, 4.98, 16.42, 16.5, 4, 13.2, 'metal', HIERRO);
  for (let i = 0; i <= 6; i++) {
    const z = 4 + i * 1.52;
    caja(3.0, 3.08, 16.42, 20.58, z, z + 0.08, 'metal', HIERRO);
    caja(3.0, 4.98, 16.42, 16.5, z, z + 0.08, 'metal', HIERRO);
    caja(3.0, 4.02, 18.6, 18.68, z, z + 0.08, 'metal', HIERRO);
    caja(3.0, 4.02, 20.5, 20.58, z, z + 0.08, 'metal', HIERRO);
    cuad([3.04, 16.5, z + 0.04], [3.04, 16.6, z + 0.04], [4.0, 18.68, z + 0.04], [4.0, 18.58, z + 0.04], 'metal', HIERRO);
    if (i < 6)
      cuad([3.04, 16.5, z], [3.04, 16.6, z], [3.04, 20.56, z + 1.52], [3.04, 20.46, z + 1.52], 'metal', HIERRO);
  }
  // floodlights on arms
  [4.0, 8.56, 13.12].forEach(z => {
    caja(1.75, 5.75, 16.42, 16.48, z, z + 0.06, 'metal', HIERRO);
    caja(1.6, 1.85, 16.4, 16.62, z - 0.08, z + 0.14, 'metal', NEGRO);
    caja(5.65, 5.9, 16.4, 16.62, z - 0.08, z + 0.14, 'metal', NEGRO);
  });
}
