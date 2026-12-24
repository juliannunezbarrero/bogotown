export const medidas = { ancho: 28.4, fondo: 17.5, alto: 12.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const M = 0x8d817b, M2 = 0x857973, MARCO = 0x2f2924, NEGRO = 0x141314, NAVY = 0x121a35;
  const CAP = 0x4d4744, MARMOL = 0xcfc5b2, TECHO = 0x77736e;
  const S = 2.9, SILL = 3.9, WT = 10.3, PAR = 11.1, PIL = 11.6, RT = 10.6;

  // ---------- Ground floor ----------
  caja(2.1, 11.0, 0, S, 1.0, 13.8, 'concreto', M);
  caja(11.0, 15.6, 0, S, 3.0, 13.8, 'concreto', M);
  caja(15.6, 23.2, 0, S, 1.0, 13.8, 'concreto', M);
  caja(23.2, 27.3, 0, S, 5.2, 13.8, 'concreto', M);
  // low side annex with railing
  caja(0.02, 2.1, 0, 3.0, 1.02, 17.3, 'concreto', M);
  baranda('frente', 0.05, 2.08, 3.0, 1.1, {alto: 0.95, color: 0xe4e4e0, cada: 0.14});

  // ---------- Upper body ----------
  caja(2.1, 27.6, S, RT, 0.6, 13.8, 'concreto', M);
  caja(2.1, 17.4, 0, RT, 13.8, 17.35, 'concreto', M);
  techo(2.3, 27.6, 0.6, 13.6, RT + 0.02, 'liso', TECHO);
  techo(2.3, 17.2, 13.6, 17.15, RT + 0.02, 'liso', TECHO);
  // soffits
  const sof = (x0, x1, z0, z1, y) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', 0x9a908a);
  sof(2.1, 23.2, 0.4, 1.0, S - 0.01);
  sof(23.2, 27.8, 0.4, 5.2, S - 0.01);
  sof(27.3, 27.8, 5.2, 13.8, S - 0.01);
  sof(11.0, 15.6, 1.0, 3.0, S - 0.01);
  sof(2.1, 4.0, 0, 0.4, S - 0.01);
  sof(22.0, 23.8, 0, 0.4, S - 0.01);
  sof(27.8, 28.1, 5.9, 8.5, S - 0.01);
  sof(27.8, 28.1, 12.1, 13.8, S - 0.01);

  // sill bands and parapets
  caja(2.1, 27.8, S, SILL, 0.4, 0.62, 'concreto', M);
  caja(27.58, 27.8, S, SILL, 0.62, 13.8, 'concreto', M);
  caja(2.1, 27.8, WT, PAR, 0.4, 0.65, 'concreto', M);
  caja(27.55, 27.8, WT, PAR, 0.65, 13.8, 'concreto', M);
  caja(2.1, 2.3, RT, PAR, 0.65, 17.35, 'concreto', M);
  caja(2.3, 17.4, RT, PAR, 17.15, 17.35, 'concreto', M);
  caja(17.2, 17.4, RT, PAR, 13.8, 17.15, 'concreto', M);
  caja(17.4, 27.55, RT, PAR, 13.6, 13.8, 'concreto', M);
  caja(2.1, 27.83, PAR, PAR + 0.05, 0.37, 0.68, 'metal', CAP);
  caja(27.52, 27.83, PAR, PAR + 0.05, 0.68, 13.8, 'metal', CAP);

  // projecting piers, front
  const pilar = (x0, x1, y0, z0, z1) => {
    caja(x0, x1, y0, PIL, z0, z1, 'concreto', M);
    caja(x0, x1, PIL, PIL + 0.05, z0, z1, 'metal', CAP);
  };
  pilar(2.1, 4.0, S, 0, 1.3);
  pilar(22.0, 23.8, S, 0, 1.3);
  // side piers
  pilar(26.9, 28.1, S, 5.9, 8.5);
  pilar(26.9, 28.1, S, 12.1, 13.8);
  caja(27.58, 27.8, SILL, WT, 5.1, 5.9, 'concreto', M);

  // entrance portal
  caja(9.6, 10.97, 0, PIL, 0, 1.05, 'concreto', M);
  caja(15.6, 16.6, 0, PIL, 0, 1.05, 'concreto', M);
  caja(10.97, 15.6, 10.7, PIL, 0, 1.05, 'concreto', M);
  caja(9.6, 16.6, PIL, PIL + 0.05, 0, 1.05, 'metal', CAP);
  sof(10.97, 15.6, 0, 0.4, 10.69);
  // stepped inner jambs
  caja(10.97, 11.12, SILL, 10.7, 0.32, 0.62, 'concreto', M2);
  caja(15.4, 15.6, SILL, 10.7, 0.32, 0.62, 'concreto', M2);

  // ---------- Curtain windows ----------
  const filas = [[3.9, 5.5, 0], [5.62, 6.2, 1], [6.2, 7.95, 2], [8.07, 8.55, 1], [8.55, 10.3, 2]];
  const tonos = [0x46536a, 0x3d4757, 0x566070, 0x495363];
  function bahia(cara, a0, a1, n, p, s, seed) {
    pano(cara, a0, a1, SILL, WT, p + s * 0.01, 'liso', MARCO);
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < filas.length; j++) {
        const f = filas[j];
        let v = tonos[(i + j + seed) % 4];
        if (f[2] === 1) v = 0x262f42;
        if (f[2] === 0) v = (i + seed) % 3 === 0 ? 0x3b3f44 : 0x686159;
        ventana(cara, a0 + i * w, a0 + (i + 1) * w, f[0], f[1], p + s * 0.02,
          {vidrio: v, marco: MARCO, grosor: 0.05, saliente: 0.06});
      }
    }
  }
  bahia('frente', 4.0, 9.6, 4, 0.6, -1, 0);
  bahia('frente', 11.12, 15.4, 4, 0.6, -1, 1);
  bahia('frente', 16.6, 22.0, 4, 0.6, -1, 2);
  bahia('frente', 23.8, 27.6, 3, 0.6, -1, 3);
  bahia('der', 0.6, 5.1, 3, 27.6, 1, 1);
  bahia('der', 8.5, 12.1, 3, 27.6, 1, 2);
  // glazed corner post
  caja(27.56, 27.7, SILL, WT, 0.5, 0.64, 'metal', MARCO);
  // chequered film on the corner glazing, third floor
  for (let i = 0; i < 3; i++) for (let c = 0; c < 8; c++) for (let r = 0; r < 5; r++) {
    if ((c + r) % 2 === 0) {
      const z = 0.6 + i * 1.5 + 0.07 + c * 0.17;
      pano('der', z, z + 0.17, 6.27 + r * 0.17, 6.44 + r * 0.17, 27.64, 'liso', 0xa5a5a8);
    }
  }
  // for-sale sign in the first bay
  aviso('frente', 6.95, 8.05, 4.75, 5.4, 0.54, '320 839 5530', {fondo: 0xd8d2cc, tinta: 0x222222});

  // ---------- Curved entrance canopy ----------
  const c0 = 10.4, c1 = 16.6, cy0 = 2.95, cy1 = 3.92, N = 14;
  caja(c0, c1, cy0, cy1, -0.45, 0.45, 'concreto', M);
  const cz = t => -0.46 - 0.38 * Math.sin(Math.PI * t);
  for (let i = 0; i < N; i++) {
    const xa = c0 + (c1 - c0) * i / N, xb = c0 + (c1 - c0) * (i + 1) / N;
    const za = cz(i / N), zb = cz((i + 1) / N);
    cuad([xa, cy0, za], [xb, cy0, zb], [xb, cy1, zb], [xa, cy1, za], 'concreto', M);
    cuad([xa, cy1, za], [xb, cy1, zb], [xb, cy1, -0.45], [xa, cy1, -0.45], 'concreto', M);
    cuad([xa, cy0, za], [xb, cy0, zb], [xb, cy0, -0.45], [xa, cy0, -0.45], 'liso', 0x9a908a);
  }
  sof(c0, c1, -0.45, 1.0, cy0 - 0.01);

  // ---------- Recessed entrance ----------
  caja(10.97, 15.6, 0, 0.3, -0.7, 3.0, 'liso', MARMOL);
  caja(15.6, 16.4, 0, 0.3, -0.7, 0, 'liso', MARMOL);
  caja(10.97, 16.6, 0, 0.15, -1.05, -0.7, 'liso', MARMOL);
  techo(12.4, 14.6, 0.5, 1.6, 0.31, 'liso', 0x1d1d1f);
  ventana('frente', 11.0, 15.6, 0.3, 2.88, 2.98, {vidrio: 0x2c3136, marco: 0x55524e, grosor: 0.06, nx: 4});
  for (let i = 0; i < 26; i++) {
    const x = 11.12 + i * 0.17;
    pano('frente', x, x + 0.09, 1.2, 1.75, 2.9, 'liso', 0xb9b5ac);
  }
  caja(13.2, 13.24, 1.0, 2.0, 2.86, 2.98, 'metal', 0xc8c8c8);
  caja(13.36, 13.4, 1.0, 2.0, 2.86, 2.98, 'metal', 0xc8c8c8);
  // access ramp with chevron strips
  cuad([9.7, 0.01, -0.95], [10.97, 0.3, -0.7], [10.97, 0.3, 0], [9.7, 0.01, 0], 'liso', 0xc4bfb6);
  cuad([9.7, 0, -0.95], [10.97, 0, -0.7], [10.97, 0.3, -0.7], [9.7, 0.01, -0.95], 'liso', 0xb5aea3);
  for (let i = 0; i < 6; i++) {
    const x = 9.85 + i * 0.17, h = q => 0.022 + (q - 9.7) * 0.2283;
    cuad([x, h(x), -0.75], [x + 0.04, h(x + 0.04), -0.75], [x + 0.14, h(x + 0.14), -0.42], [x + 0.1, h(x + 0.1), -0.42], 'liso', 0x2a2a2a);
    cuad([x + 0.1, h(x + 0.1), -0.42], [x + 0.14, h(x + 0.14), -0.42], [x + 0.04, h(x + 0.04), -0.1], [x, h(x), -0.1], 'liso', 0x2a2a2a);
  }
  aviso('frente', 9.8, 10.85, 2.1, 2.5, -0.015, '92-57', {fondo: M, tinta: 0xe2dfda});
  aviso('frente', 15.68, 16.54, 2.38, 2.62, -0.015, 'Centro', {fondo: M, tinta: 0xd5d1cc});
  aviso('frente', 15.68, 16.54, 2.12, 2.36, -0.015, 'Empresarial', {fondo: M, tinta: 0xd5d1cc});

  // ---------- Hair salon shopfront ----------
  caja(4.0, 9.6, 2.45, S - 0.02, 0.86, 1.0, 'liso', NEGRO);
  aviso('frente', 4.1, 7.1, 2.49, 2.84, 0.845, 'DE NEGRO A DORADO', {fondo: NEGRO, tinta: 0xc9a45c});
  aviso('frente', 7.75, 9.5, 2.49, 2.84, 0.845, 'HAIR SALON', {fondo: NEGRO, tinta: 0xd8bd84});
  // round logo
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    cuad([7.42 + 0.12 * Math.cos(a), 2.67 + 0.12 * Math.sin(a), 0.845], [7.42 + 0.16 * Math.cos(a), 2.67 + 0.16 * Math.sin(a), 0.845],
      [7.42 + 0.16 * Math.cos(b), 2.67 + 0.16 * Math.sin(b), 0.845], [7.42 + 0.12 * Math.cos(b), 2.67 + 0.12 * Math.sin(b), 0.845], 'liso', 0xc9a45c);
  }
  pano('frente', 7.37, 7.47, 2.6, 2.74, 0.845, 'liso', 0xc9a45c);
  const salon = [0x2b2d30, 0x6d938b, 0x6d938b, 0x23272c];
  for (let i = 0; i < 4; i++) {
    ventana('frente', 4.0 + i * 1.4, 5.4 + i * 1.4, 0.85, 2.45, 0.98, {vidrio: salon[i], marco: MARCO, grosor: 0.05});
  }
  // poster silhouettes: hair, face and black clothing
  const fig = [[5.75, 0xb5b8a6], [6.3, 0x59605a], [7.15, 0xc2c5b4], [7.65, 0xa9ad9d], [7.95, 0xb9bcaa]];
  for (let i = 0; i < fig.length; i++) {
    const x = fig[i][0];
    pano('frente', x - 0.2, x + 0.2, 0.95, 1.8, 0.955, 'liso', 0x15201f);
    pano('frente', x - 0.14, x + 0.14, 1.6, 2.25, 0.945, 'liso', fig[i][1]);
    pano('frente', x - 0.06, x + 0.06, 1.93, 2.15, 0.935, 'liso', 0xd2d4c8);
  }
  caja(4.0, 9.6, 0.78, 0.85, 0.92, 1.0, 'concreto', M2);

  // ---------- Alternativa shopfront ----------
  caja(16.6, 23.2, 2.45, S - 0.02, 0.86, 1.0, 'liso', NEGRO);
  aviso('frente', 16.7, 18.9, 2.49, 2.84, 0.845, 'ALTERNATIVA', {fondo: NEGRO, tinta: 0xd8402c});
  aviso('frente', 19.5, 22.0, 2.52, 2.8, 0.845, 'COLUMNA VERTEBRAL', {fondo: NEGRO, tinta: 0xe0563a});
  for (let i = 0; i < 4; i++) {
    ventana('frente', 16.7 + i * 1.3, 18.0 + i * 1.3, 0.85, 2.45, 0.98, {vidrio: 0x6f7f80, marco: MARCO, grosor: 0.05});
  }
  caja(16.6, 21.9, 0.78, 0.85, 0.92, 1.0, 'concreto', M2);

  // ---------- Oblique ground floor below the corner overhang ----------
  function oblicuo(ax, az, bx, bz, t0, t1, y0, y1, off, mat, col) {
    const dx = bx - ax, dz = bz - az, L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * off, nz = -dx / L * off;
    const xa = ax + dx * t0 + nx, za = az + dz * t0 + nz, xb = ax + dx * t1 + nx, zb = az + dz * t1 + nz;
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
  }
  const tramos = [[23.2, 1.0, 25.8, 2.2, 2], [25.8, 2.2, 27.3, 5.2, 2]];
  for (let k = 0; k < 2; k++) {
    const [ax, az, bx, bz, n] = tramos[k];
    oblicuo(ax, az, bx, bz, 0, 1, 0, S, 0, 'concreto', M);
    oblicuo(ax, az, bx, bz, 0, 1, 2.45, S - 0.02, 0.05, 'liso', k ? NAVY : NEGRO);
    const t0 = k ? 0.03 : 0.12, t1 = k ? 0.86 : 0.97, w = (t1 - t0) / n;
    oblicuo(ax, az, bx, bz, t0, t1, 0.85, 2.45, 0.02, 'liso', MARCO);
    for (let i = 0; i < n; i++) {
      oblicuo(ax, az, bx, bz, t0 + i * w + 0.02, t0 + (i + 1) * w - 0.02, 0.92, 2.4, 0.04, 'vidrio', 0x4a555a);
      if (k) oblicuo(ax, az, bx, bz, t0 + i * w + 0.02, t0 + (i + 1) * w - 0.02, 0.98, 1.3, 0.05, 'liso', 0x9fabaa);
    }
  }
  caja(25.74, 25.86, 0.85, 2.45, 2.14, 2.26, 'metal', 0x6b3428);

  // ---------- Serfinanza, side street ----------
  caja(27.3, 27.42, 2.45, S - 0.02, 5.2, 11.1, 'liso', NAVY);
  aviso('der', 6.9, 9.2, 2.48, 2.86, 27.435, 'Serfinanza', {fondo: NAVY, tinta: 0xf0eef0});
  caja(27.3, 27.42, 2.45, S - 0.02, 11.1, 12.6, 'liso', 0x3d7d3a);
  aviso('der', 11.12, 11.85, 2.5, 2.84, 27.435, 'Serfinanza', {fondo: 0x1a1c4a, tinta: 0xffffff});
  caja(27.3, 27.75, 0, 0.3, 6.4, 12.7, 'concreto', 0xa39d94);
  caja(27.75, 28.1, 0, 0.15, 6.4, 12.7, 'concreto', 0xa39d94);
  ventana('der', 6.6, 10.0, 0.3, 2.45, 27.32, {vidrio: 0x343c42, marco: 0x8b8d8e, grosor: 0.05, nx: 2});
  pano('der', 6.68, 9.95, 0.42, 1.2, 27.395, 'liso', 0x98a5a4);
  pano('der', 6.68, 9.95, 1.5, 2.05, 27.395, 'liso', 0x98a5a4);
  pano('der', 6.68, 9.95, 1.26, 1.31, 27.395, 'liso', 0xb4bdbc);
  pano('der', 6.68, 9.95, 1.38, 1.43, 27.395, 'liso', 0xb4bdbc);
  ventana('der', 10.0, 11.1, 0.3, 2.45, 27.32, {vidrio: 0x2b3238, marco: 0x55575a, grosor: 0.06});
  caja(27.32, 27.44, 1.0, 1.7, 10.85, 10.9, 'metal', 0xd0d0d0);
  ventana('der', 11.1, 12.6, 0.3, 2.45, 27.32, {vidrio: 0x86a878, marco: 0xa0a5a2, grosor: 0.05, nx: 2});
  pano('der', 11.95, 12.5, 0.4, 2.35, 27.4, 'liso', 0x79b83f);

  // corner street plates
  aviso('der', 1.6, 2.15, 3.5, 3.75, 27.815, 'Calle 93', {fondo: 0x1f6b3c, tinta: 0xffffff});
  aviso('der', 2.2, 3.05, 3.02, 3.27, 27.815, '→', {fondo: 0x111111, tinta: 0xffffff});

  // ---------- Rear elevations (inferred) ----------
  const pisos = [[0.9, 2.4], [4.0, 5.5], [6.4, 7.9], [8.7, 10.1]];
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 4; i++) {
      ventana('fondo', 3.4 + i * 3.5, 5.6 + i * 3.5, pisos[j][0], pisos[j][1], 17.36, {vidrio: 0x46505c, marco: MARCO, nx: 2});
    }
    for (let i = 0; i < 3; i++) {
      ventana('fondo', 18.4 + i * 3.0, 20.4 + i * 3.0, pisos[j][0], pisos[j][1], 13.81, {vidrio: 0x46505c, marco: MARCO, nx: 2});
    }
  }

  // ---------- Roof details ----------
  caja(10.5, 14.5, RT, 12.15, 9.0, 13.0, 'concreto', M2);
  techo(10.5, 14.5, 9.0, 13.0, 12.17, 'liso', TECHO);
  ventana('frente', 11.0, 11.9, RT + 0.02, 12.0, 8.99, {vidrio: 0x3a4048, marco: MARCO});
  caja(18.5, 20.0, RT, 11.4, 8.0, 9.2, 'metal', 0x9a9c9c);
  caja(21.0, 22.5, RT, 11.4, 8.0, 9.2, 'metal', 0x9a9c9c);
}
