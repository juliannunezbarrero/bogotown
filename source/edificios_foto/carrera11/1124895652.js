export const medidas = { ancho: 20.5, fondo: 48.1, alto: 28 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e6e8, JUNTA = 0xaeb3b8, NEGRO = 0x1d1c1d, CRISTAL = 0x6f8496;
  const OSCURO = 0x1c2328, MARCO = 0x23272b, CREMA = 0xd6cfc2, HUELLA = 0xb9b2a6;
  const Y0 = 4.9, YV = 6.1, YT = 24.0, YP = 25.0, YR = 24.4;
  const PISOS = 6, HP = (YT - YV) / PISOS;

  // Oblique facade frame: a = along the wall, d = outward offset
  function plano(x0, z0, x1, z1){
    const L = Math.sqrt((x1 - x0) * (x1 - x0) + (z1 - z0) * (z1 - z0));
    const ux = (x1 - x0) / L, uz = (z1 - z0) / L;
    return { L: L, p: (a, y, d) => [x0 + ux * a + uz * d, y, z0 + uz * a - ux * d] };
  }
  function cara(F, a0, a1, y0, y1, d, m, c){
    cuad(F.p(a0, y0, d), F.p(a1, y0, d), F.p(a1, y1, d), F.p(a0, y1, d), m, c);
  }
  function bloque(F, a0, a1, y0, y1, d0, d1, m, c){
    cara(F, a0, a1, y0, y1, d1, m, c);
    cara(F, a0, a1, y0, y1, d0, m, c);
    cuad(F.p(a0, y0, d0), F.p(a0, y0, d1), F.p(a0, y1, d1), F.p(a0, y1, d0), m, c);
    cuad(F.p(a1, y0, d0), F.p(a1, y0, d1), F.p(a1, y1, d1), F.p(a1, y1, d0), m, c);
    cuad(F.p(a0, y1, d0), F.p(a1, y1, d0), F.p(a1, y1, d1), F.p(a0, y1, d1), m, c);
    cuad(F.p(a0, y0, d0), F.p(a1, y0, d0), F.p(a1, y0, d1), F.p(a0, y0, d1), m, c);
  }
  // Prism over a quadrilateral plan [[x,z] x4]
  function prisma(q, y0, y1, m, c, ct){
    for (let i = 0; i < 4; i++){
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], m, ct);
    cuad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0, q[2][1]], [q[3][0], y0, q[3][1]], m, c);
  }
  const xz = (v) => [v[0], v[2]];

  const F = plano(0.1, 0.15, 20.35, 4.3);     // main street
  const R = plano(20.35, 4.3, 15.5, 25.4);    // right side
  const B = plano(15.5, 25.4, 0.1, 22.2);     // back of the tower
  const I = plano(0.1, 22.2, 0.1, 0.15);      // left side

  // ---------- Tower core ----------
  prisma([xz(F.p(0.4, 0, -0.4)), xz(F.p(F.L - 0.4, 0, -0.4)), xz(B.p(0.4, 0, -0.4)), xz(B.p(B.L - 0.4, 0, -0.4))],
    Y0, YR, 'liso', 0xd3d6d8, 0x8f9090);

  // ---------- Panelled skin ----------
  function juntas(a0, a1, y0, y1, d, G){
    const n = Math.max(1, Math.round((a1 - a0) / 1.5));
    for (let i = 1; i < n; i++){
      const a = a0 + (a1 - a0) * i / n;
      cara(G, a - 0.018, a + 0.018, y0, y1, d + 0.02, 'liso', JUNTA);
    }
  }
  function horizontales(a0, a1, d, G){
    for (let i = 0; i < PISOS; i++){
      const y = YV + i * HP;
      cara(G, a0, a1, y - 0.018, y + 0.018, d + 0.02, 'liso', JUNTA);
      cara(G, a0, a1, y + 1.832, y + 1.868, d + 0.02, 'liso', JUNTA);
    }
    cara(G, a0, a1, YT - 0.018, YT + 0.018, d + 0.02, 'liso', JUNTA);
  }
  function seccion(G, a0, a1, d, s0, s1){
    if (s0 === undefined){
      bloque(G, a0, a1, Y0, YP, -0.5, d, 'liso', BLANCO);
      juntas(a0, a1, Y0, YP, d, G);
      horizontales(a0, a1, d, G);
      return;
    }
    bloque(G, a0, a1, Y0, YV, -0.5, d, 'liso', BLANCO);
    bloque(G, a0, a1, YT, YP, -0.5, d, 'liso', BLANCO);
    juntas(a0, a1, Y0, YV, d, G);
    juntas(a0, a1, YT, YP, d, G);
    [[a0, s0], [s1, a1]].forEach((t) => {
      bloque(G, t[0], t[1], YV, YT, -0.5, d, 'liso', BLANCO);
      juntas(t[0], t[1], YV, YT, d, G);
      horizontales(t[0], t[1], d, G);
    });
    // continuous vertical glass strip, one tall and one short pane per storey
    const g = d - 0.16;
    cara(G, s0, s1, YV, YT, g, 'vidrio', CRISTAL);
    for (let i = 0; i < PISOS; i++){
      const y = YV + i * HP;
      cara(G, s0, s1, y, y + 0.07, g + 0.025, 'metal', MARCO);
      cara(G, s0, s1, y + 1.82, y + 1.88, g + 0.025, 'metal', MARCO);
    }
    cara(G, s0, s1, YT - 0.07, YT, g + 0.025, 'metal', MARCO);
    cara(G, s0, s0 + 0.06, YV, YT, g + 0.03, 'metal', MARCO);
    cara(G, s1 - 0.06, s1, YV, YT, g + 0.03, 'metal', MARCO);
  }

  // Main facade: four strips on stepped planes
  seccion(F, 0, 4.6, 0, 0.5, 2.3);
  seccion(F, 4.6, 9.6, -0.2, 6.1, 8.6);
  seccion(F, 9.6, 14.7, 0, 10.9, 13.3);
  seccion(F, 14.7, F.L, -0.2, 16.2, 18.7);

  // Right side: two strips, then the dark recessed slot
  seccion(R, 0.2, 8.7, 0, 4.2, 7.4);
  seccion(R, 8.7, 15.2, -0.2, 10.2, 13.2);
  cara(R, 15.2, 18.4, Y0, YR, -0.37, 'vidrio', OSCURO);
  for (let i = 0; i <= PISOS; i++){
    const y = YV + i * HP;
    cara(R, 15.2, 18.4, y, y + 0.08, -0.34, 'metal', 0x0f1214);
  }
  cara(R, 16.77, 16.83, Y0, YR, -0.34, 'metal', 0x0f1214);
  bloque(R, 15.2, 18.4, YR - 0.3, YP - 0.2, -0.5, -0.3, 'liso', BLANCO);
  seccion(R, 18.4, R.L, 0);

  // Back and left side (inferred, same rhythm)
  seccion(B, 0, 7.8, 0, 3.2, 5.6);
  seccion(B, 7.8, B.L, 0, 10.0, 12.4);
  seccion(I, 0, 7.5, 0);
  seccion(I, 7.5, 14.8, -0.2, 9.9, 12.4);
  seccion(I, 14.8, I.L, 0, 17.0, 19.5);

  // ---------- Roof ----------
  caja(5, 11.5, YR, 26.9, 11, 19, 'liso', 0xcfd0cd);
  caja(4.85, 11.65, 26.9, 27.05, 10.85, 19.15, 'concreto', 0xa9a9a5);
  ventana('der', 13, 14, YR + 0.1, 26.5, 11.5, { vidrio: 0x4a5257, marco: 0x6d7072 });
  const N = 20, cx = 13.2, cz = 20.4, cr = 1.8;
  for (let i = 0; i < N; i++){
    const t0 = 2 * Math.PI * i / N, t1 = 2 * Math.PI * (i + 1) / N;
    const xa = cx + cr * Math.cos(t0), za = cz + cr * Math.sin(t0);
    const xb = cx + cr * Math.cos(t1), zb = cz + cr * Math.sin(t1);
    cuad([xa, YR, za], [xb, YR, zb], [xb, 27.9, zb], [xa, 27.9, za], 'concreto', 0xc9c3b5);
    if (i % 2 === 0){
      const t2 = 2 * Math.PI * (i + 2) / N;
      cuad([cx, 27.9, cz], [xa, 27.9, za], [xb, 27.9, zb],
        [cx + cr * Math.cos(t2), 27.9, cz + cr * Math.sin(t2)], 'concreto', 0xb5b0a4);
    }
  }
  caja(1.5, 1.6, YR, 28, 3, 3.1, 'metal', 0x77797a);
  caja(1.3, 1.8, YR, 25.5, 2.8, 3.3, 'metal', 0x8d8f90);

  // ---------- Ground floor: podium and recessed base ----------
  prisma([xz(F.p(0.12, 0, -0.5)), xz(F.p(19.4, 0, -0.5)), xz(F.p(19.4, 0, -8)), [0.1, 10]],
    0, 1.15, 'concreto', 0x8f8a82, 0xcdc6ba);
  caja(0.1, 15.6, 0, Y0, 8, 22.2, 'liso', 0x2a2929);

  // Bank branch
  const ZB = 3.6;
  caja(0.15, 10.2, 0, Y0, ZB, 8.05, 'liso', NEGRO);
  caja(0.15, 10.2, 4.1, Y0, ZB - 0.18, ZB, 'liso', 0xc3c5c5);
  [2.5, 5.0, 7.5].forEach((x) => pano('frente', x - 0.015, x + 0.015, 4.1, Y0, ZB - 0.2, 'liso', 0x8f9293));
  ventana('frente', 5.7, 9.65, 1.5, 4.08, ZB, { vidrio: 0x7d8f92, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 0.35, 1.9, 1.2, 4.08, ZB, { vidrio: 0x75888c, marco: MARCO });
  ventana('frente', 1.95, 4.0, 1.2, 4.08, ZB, { vidrio: 0x647579, marco: MARCO, nx: 2, ny: 1 });
  pano('frente', 5.8, 9.55, 2.15, 2.3, ZB - 0.07, 'liso', 0xc9d2d3);
  aviso('frente', 1.5, 4.7, 4.25, 4.75, ZB - 0.21, 'DAVIVIENDA', { fondo: 0xc3c5c5, tinta: 0xd8232a });
  ventana('izq', 4.0, 7.6, 1.5, 4.08, 0.15, { vidrio: 0x75888c, marco: MARCO, nx: 2 });

  // Oblique black granite wall leading to the entrance
  prisma([[10.1, ZB], [10.25, ZB], [11.7, 8.05], [10.1, 8.05]], 0, Y0, 'liso', NEGRO, NEGRO);
  for (let i = 1; i < 4; i++){
    const t = i / 4, x = 10.27 + 1.45 * t, z = ZB + 4.45 * t;
    cuad([x, 1.15, z - 0.02], [x + 0.01, 1.15, z + 0.02], [x + 0.01, Y0, z + 0.02], [x, Y0, z - 0.02], 'liso', 0x3a393a);
  }
  // Entrance doors
  ventana('frente', 11.8, 13.4, 1.15, 4.0, 8, { vidrio: 0x3c4648, marco: 0x4a2f25, nx: 2 });
  pano('frente', 13.45, 14.3, 1.15, 4.6, 7.97, 'liso', 0xd9d6ce);

  // Rounded cream column with the address
  const kx = 15.7, kz = 5.66, ax = 1.9, az = 1.25, M = 32;
  const curva = (t) => {
    const c = Math.cos(t), s = Math.sin(t);
    return [kx + ax * Math.sign(c) * Math.sqrt(Math.abs(c)), kz + az * Math.sign(s) * Math.sqrt(Math.abs(s))];
  };
  for (let i = 0; i < M; i++){
    const a = curva(2 * Math.PI * i / M), b = curva(2 * Math.PI * (i + 1) / M);
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], Y0, b[1]], [a[0], Y0, a[1]], 'liso', CREMA);
  }
  aviso('frente', 14.7, 16.5, 4.2, 4.5, kz - az - 0.02, 'CARRERA 11', { fondo: CREMA, tinta: 0x4a4035 });
  aviso('frente', 14.7, 16.5, 3.87, 4.17, kz - az - 0.02, 'No 82-76 / 88', { fondo: CREMA, tinta: 0x4a4035 });

  // Black granite planter in front of the column
  bloque(F, 12.8, 19.8, 0, 0.35, -0.7, 0.92, 'liso', 0x20242b);
  bloque(F, 12.8, 19.8, 0.35, 1.95, -0.7, 0.98, 'liso', NEGRO);
  bloque(F, 12.75, 19.85, 1.95, 2.02, -0.75, 1.02, 'liso', 0x343334);
  for (let i = 1; i < 6; i++){
    const a = 12.8 + 7 * i / 6;
    cara(F, a - 0.012, a + 0.012, 0.35, 1.95, 1.0, 'liso', 0x454445);
  }

  // Entrance steps: dark risers, light treads
  for (let i = 0; i < 6; i++){
    const y = (i + 1) * 0.19, d = 1.0 - i * 0.3;
    bloque(F, 0.2, 12.8, 0, y - 0.06, -0.8, d - 0.04, 'liso', 0x2b2a2a);
    bloque(F, 0.2, 12.8, y - 0.06, y, -0.8, d, 'concreto', HUELLA);
  }
  // Stair handrail
  [4.0, 4.6].forEach((a) => {
    bloque(F, a, a + 0.05, 0.1, 1.15, 0.8, 0.85, 'metal', 0xc4c7c9);
    bloque(F, a, a + 0.05, 1.0, 2.1, -0.65, -0.6, 'metal', 0xc4c7c9);
    [0, 0.45].forEach((b) => {
      cuad(F.p(a + 0.025, 1.09 - b, 0.85), F.p(a + 0.025, 1.15 - b, 0.85),
        F.p(a + 0.025, 2.1 - b, -0.65), F.p(a + 0.025, 2.04 - b, -0.65), 'metal', 0xc4c7c9);
      cuad(F.p(a, 1.15 - b, 0.85), F.p(a + 0.05, 1.15 - b, 0.85),
        F.p(a + 0.05, 2.1 - b, -0.65), F.p(a, 2.1 - b, -0.65), 'metal', 0xc4c7c9);
    });
  });

  // Supports below the side overhang
  [8.2, 14.8, 20.6].forEach((v) => bloque(R, v, v + 0.7, 0, Y0, -1.3, -0.6, 'liso', CREMA));

  // ---------- Low rear volume (inferred) ----------
  const HR = 8.6;
  prisma([[0.1, 22.1], [15.5, 25.3], [15.4, 47.7], [0.1, 47.9]], 0, HR, 'liso', 0xd5d7d8, 0x949591);
  prisma([[15.45, 25.4], [20.25, 26.6], [17.8, 37.15], [15.35, 47.7]], 0, HR, 'liso', 0xd5d7d8, 0x949591);
  const T = plano(20.25, 26.6, 15.35, 47.7);
  const K = plano(15.4, 47.7, 0.1, 47.9);
  [[T, 5], [K, 4]].forEach((g) => {
    const G = g[0], n = g[1], w = G.L / n;
    for (let i = 0; i < n; i++){
      const a = i * w + w * 0.2, b = (i + 1) * w - w * 0.2;
      [[1.6, 3.6], [5.6, 7.6]].forEach((y) => {
        cara(G, a - 0.07, b + 0.07, y[0] - 0.07, y[1] + 0.07, 0.02, 'metal', MARCO);
        cara(G, a, b, y[0], y[1], 0.04, 'vidrio', CRISTAL);
        cara(G, (a + b) / 2 - 0.03, (a + b) / 2 + 0.03, y[0], y[1], 0.06, 'metal', MARCO);
      });
    }
    cara(G, 0, G.L, 4.58, 4.62, 0.02, 'liso', JUNTA);
  });
}
