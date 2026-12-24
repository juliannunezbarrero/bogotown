export const medidas = { ancho: 25.2, fondo: 36.7, alto: 22.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9583c, BR2 = 0x9b4e35, CON = 0xa39d92, DARK = 0x54463c;
  const GL = 0x6f7f86, GLC = 0xaab4b6, MAR = 0x7d6545, VERDE = 0x4c6b34, ROOF = 0x8b8580, BASE = 0x86402e;
  const G = 3.2, H = 2.7, N = 6, TOP = 19.4, PAR = 20.1;
  const base = k => G + H * k;

  // box attached to a wall plane, projecting outward by s
  function sal(cara, a0, a1, y0, y1, p, s, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + s, mat, col);
    else if (cara === 'izq') caja(p - s, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + s, y0, y1, a0, a1, mat, col);
  }
  // window with concrete lintel and dark sill
  function V(cara, a0, a1, y0, y1, p, nx, vid){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vid || GL, marco: MAR, nx: nx || 1, ny: 1});
    sal(cara, a0 - 0.08, a1 + 0.08, y1, y1 + 0.17, p, 0.1, 'concreto', CON);
    sal(cara, a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, p, 0.09, 'liso', DARK);
  }
  // vertical prism from a convex plan polygon
  function prisma(pts, y0, y1, mat, col){
    for (let i = 0; i < pts.length; i++){
      const a = pts[i], b = pts[(i + 1) % pts.length];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    for (let i = 1; i < pts.length - 1; i += 2){
      const a = pts[0], b = pts[i], c = pts[i + 1], d = pts[Math.min(i + 2, pts.length - 1)];
      for (const y of [y0, y1])
        cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], mat, col);
    }
  }

  // ---------- MAIN VOLUMES ----------
  caja(9.3, 20, 0, TOP, 1.4, 6.9, 'ladrillo', BR);
  caja(9.3, 19.2, 0, TOP, 6.9, 11.7, 'ladrillo', BR);
  caja(9.3, 20, 0, TOP, 11.7, 13.9, 'ladrillo', BR);
  caja(9.3, 17.3, 3.0, TOP, 0.35, 1.4, 'ladrillo', BR);
  caja(1.3, 6.3, 0, TOP, 6.5, 8, 'ladrillo', BR);
  caja(1.3, 9.3, 0, TOP, 8, 13.9, 'ladrillo', BR);
  caja(1.3, 14.7, 0, TOP, 13.9, 25.2, 'ladrillo', BR);
  caja(1.3, 24.9, 0, TOP, 25.2, 34.9, 'ladrillo', BR);
  caja(19.2, 20, 19.0, TOP, 6.9, 11.7, 'ladrillo', BR);

  // ---------- FRONT RIGHT BLOCK ----------
  const oblicuo = [[17.3, 0.05], [17.75, 0.06], [20, 1.2], [20, 1.4], [17.3, 1.4]];
  const dintel = [[17.3, 0.02], [17.72, 0.03], [20.04, 1.19], [20.04, 1.4], [17.3, 1.4]];
  for (let k = 0; k <= N; k++){
    const y0 = k === 0 ? 3.0 : base(k - 1) + 2.55;
    const y1 = k === N ? PAR : base(k) + 0.95;
    caja(9.3, 17.3, y0, y1, 0.05, 0.35, 'ladrillo', BR);
    prisma(oblicuo, y0, y1, 'ladrillo', BR);
  }
  caja(9.3, 17.3, 2.88, 3.0, 0.02, 1.4, 'concreto', CON);
  prisma(dintel, 2.88, 3.0, 'concreto', CON);

  // glass line of the oblique corner
  const g0 = [17.3, 0.5], g1 = [19.97, 1.36];
  const gp = (t, o) => [g0[0] + (g1[0] - g0[0]) * t + o * 0.31, g0[1] + (g1[1] - g0[1]) * t - o * 0.95];
  for (let k = 0; k < N; k++){
    const b = base(k), y0 = b + 0.95, y1 = b + 2.4;
    const v = k < 2 ? GL : GLC;
    // first window: one large pane and two narrow lights
    ventana('frente', 9.36, 11.65, y0, y1, 0.35, {vidrio: v, marco: MAR});
    ventana('frente', 11.65, 13.2, y0, y1, 0.35, {vidrio: v, marco: MAR, nx: 2, ny: 1});
    // brick pier
    caja(13.2, 14.0, y0, b + 2.55, 0.05, 0.35, 'ladrillo', BR);
    // second window: mirrored rhythm
    ventana('frente', 14.0, 15.4, y0, y1, 0.35, {vidrio: v, marco: MAR, nx: 2, ny: 1});
    ventana('frente', 15.4, 17.28, y0, y1, 0.35, {vidrio: v, marco: MAR});
    // lintels and sills
    caja(9.2, 13.25, y1, b + 2.55, 0, 0.35, 'concreto', CON);
    caja(13.95, 17.3, y1, b + 2.55, 0, 0.35, 'concreto', CON);
    prisma(dintel, y1, b + 2.55, 'concreto', CON);
    caja(9.24, 13.25, y0 - 0.07, y0, 0.01, 0.35, 'liso', DARK);
    caja(13.95, 17.3, y0 - 0.07, y0, 0.01, 0.35, 'liso', DARK);
    // window return on the left flank
    ventana('izq', 0.4, 1.2, y0, y1, 9.3, {vidrio: v, marco: MAR});
    caja(9.2, 9.3, y1, b + 2.55, 0.35, 1.5, 'concreto', CON);
    // oblique glazing
    const a = gp(0, 0), c = gp(1, 0);
    cuad([a[0], y0, a[1]], [c[0], y0, c[1]], [c[0], y1, c[1]], [a[0], y1, a[1]], 'vidrio', v);
    for (const t of [0, 0.27, 0.54, 0.97]){
      const m = gp(t, 0.03), n = gp(t + 0.03, 0.03);
      cuad([m[0], y0, m[1]], [n[0], y0, n[1]], [n[0], y1, n[1]], [m[0], y1, m[1]], 'liso', MAR);
    }
    if (k === 0 || k === 1 || k === 3)
      caja(17.6, 18.3, y0, y0 + 0.32, 0.42, 0.72, 'liso', VERDE);
  }
  // recessed ground floor
  V('frente', 10.3, 13.5, 0.75, 2.6, 1.4, 4);
  V('frente', 14.5, 17.2, 0.75, 2.6, 1.4, 3);
  ventana('frente', 17.9, 19.4, 0.05, 2.5, 1.4, {vidrio: 0x4c5558, marco: DARK, nx: 2, ny: 1});
  caja(9.3, 17.3, 0, 0.45, 0.6, 1.4, 'ladrillo', BASE);
  caja(9.4, 17.2, 0.45, 0.68, 0.7, 1.3, 'liso', VERDE);

  // ---------- LEFT GROUND FLOOR AND TERRACE ----------
  caja(1.3, 9.3, 0, 3.3, 2, 6.5, 'ladrillo', BR);
  caja(6.3, 9.3, 0, 3.3, 6.5, 8, 'ladrillo', BR);
  techo(1.5, 9.3, 2.2, 6.5, 3.32, 'concreto', BASE);
  caja(1.3, 9.3, 3.3, 4.2, 2, 2.2, 'ladrillo', BR);
  caja(1.3, 1.5, 3.3, 4.2, 2.2, 6.5, 'ladrillo', BR);
  caja(1.25, 9.3, 4.2, 4.28, 1.94, 2.26, 'liso', DARK);
  caja(1.25, 9.3, 2.68, 2.82, 1.9, 2, 'concreto', CON);
  baranda('frente', 1.4, 9.25, 4.28, 2.1, {alto: 1.0, color: 0x9aa39c, vidrio: 0xa9b8b0});
  baranda('izq', 2.1, 6.45, 4.2, 1.4, {alto: 1.0, color: 0x9aa39c, vidrio: 0xa9b8b0});
  for (let i = 0; i < 9; i++){
    const x = 1.8 + i * 0.8, h = 0.95 + ((i * 7) % 5) * 0.16;
    caja(x, x + 0.6, 3.3, 3.3 + h + 0.6, 2.3, 2.7, 'liso', i % 3 ? VERDE : 0x6c7c3c);
  }
  ventana('frente', 1.75, 3.6, 0.7, 2.5, 2, {vidrio: 0xa4aaa8, marco: MAR, nx: 1, ny: 9, grosor: 0.05});
  ventana('frente', 3.6, 4.8, 0.7, 2.5, 2, {vidrio: 0x98a09f, marco: MAR, nx: 2, ny: 1});
  ventana('frente', 4.8, 5.8, 0.7, 2.5, 2, {vidrio: 0xa4aaa8, marco: MAR});
  caja(1.7, 5.85, 0.6, 0.7, 1.9, 2, 'liso', DARK);
  ventana('frente', 6.2, 8.4, 0.25, 2.55, 2, {vidrio: 0xaeb0a9, marco: MAR, nx: 1, ny: 8, grosor: 0.05});
  ventana('frente', 8.4, 9.2, 0.7, 2.55, 2, {vidrio: 0x98a09f, marco: MAR, nx: 2, ny: 1});
  // street plate and yellow utility plates
  pano('frente', 1.65, 2.05, 3.28, 3.54, 1.97, 'liso', 0x246348);
  pano('frente', 2.05, 2.2, 3.28, 3.54, 1.97, 'liso', 0xc88091);
  pano('frente', 2.5, 2.82, 3.76, 3.92, 1.97, 'liso', 0xd1a833);
  pano('frente', 5.2, 5.52, 3.76, 3.92, 1.97, 'liso', 0xd1a833);

  // ---------- SET-BACK LEFT TOWER ----------
  for (let k = 0; k < N; k++){
    const b = base(k);
    V('frente', 4.45, 5.4, b + (k ? 1.0 : 0.2), b + 2.2, 6.5, 1);
    V('frente', 6.5, 9.15, b + (k ? 0.95 : 0.15), b + 2.3, 8, 3);
  }
  // left street side: stacked glazed bays
  const bahias = [[6.75, 9.6], [13.2, 16.6], [20.2, 23.6], [28.4, 32]];
  for (const [z0, z1] of bahias){
    for (let k = 0; k <= N; k++){
      const y0 = k === 0 ? 2.8 : base(k - 1) + 2.55;
      const y1 = k === N ? TOP + 0.25 : base(k) + 0.95;
      caja(0.3, 1.3, y0, y1, z0, z1, 'ladrillo', BR);
      caja(0.25, 1.3, y1, y1 + 0.06, z0 - 0.05, z1 + 0.05, 'liso', DARK);
      if (k < N){
        const b = base(k);
        caja(0.5, 1.3, b + 0.95, b + 2.42, z0 + 0.15, z1 - 0.15, 'vidrio', GLC);
        ventana('izq', z0 + 0.15, z1 - 0.15, b + 1.01, b + 2.4, 0.5, {vidrio: GLC, marco: MAR, nx: 3, ny: 1});
        caja(0.27, 1.3, b + 2.4, b + 2.56, z0 - 0.03, z1 + 0.03, 'concreto', CON);
      }
    }
    V('izq', z0 + 0.1, z1 - 0.1, 0.8, 2.45, 1.3, 3);
  }
  // projecting first-floor balcony at the left corner
  caja(0.3, 1.3, 2.9, 4.15, 3.2, 6.75, 'ladrillo', BR);
  caja(0.26, 1.3, 2.76, 2.9, 3.15, 6.75, 'concreto', CON);
  for (let k = 0; k < N; k++)
    for (const z of [11, 18, 25.6])
      V('izq', z, z + 1.0, base(k) + 1.0, base(k) + 2.2, 1.3, 1);

  // ---------- RIGHT SIDE ----------
  for (let k = 0; k < N; k++){
    const b = base(k);
    // brick piers framing the loggias
    caja(19.2, 20, b, b + H, 9.0, 9.6, 'ladrillo', BR2);
    ventana('der', 7.0, 8.95, b + 0.3, b + 2.35, 19.2, {vidrio: GL, marco: MAR, nx: 3, ny: 1});
    ventana('der', 9.65, 11.6, b + 0.3, b + 2.35, 19.2, {vidrio: GL, marco: MAR, nx: 3, ny: 1});
    if (k > 0){
      caja(19.2, 20.42, b - 0.12, b + 0.08, 6.7, 11.8, 'concreto', CON);
      caja(20.22, 20.4, b + 0.08, b + 0.75, 6.72, 11.78, 'ladrillo', BR);
      caja(20, 20.22, b + 0.08, b + 0.75, 6.72, 6.9, 'ladrillo', BR);
      caja(20, 20.22, b + 0.08, b + 0.75, 11.7, 11.78, 'ladrillo', BR);
      caja(20.18, 20.44, b + 0.75, b + 0.81, 6.7, 11.8, 'liso', DARK);
    }
    V('der', 12.5, 13.15, b + 1.0, b + 2.2, 20, 1);
  }
  // flower pots on the lower balcony
  for (let i = 0; i < 4; i++)
    caja(20.2, 20.42, base(1) + 0.81, base(1) + 1.05, 7.3 + i * 0.6, 7.55 + i * 0.6, 'liso', i % 2 ? 0xc9a25a : VERDE);
  caja(19.2, 20.42, 18.95, 19.12, 6.7, 11.8, 'concreto', CON);
  // ground grille
  pano('der', 2.7, 6.1, 0.7, 2.7, 20.02, 'liso', 0x2c2926);
  for (let i = 0; i <= 17; i++)
    caja(20, 20.12, 0.7, 2.7, 2.7 + i * 0.196, 2.77 + i * 0.196, 'metal', 0x65513f);
  caja(20, 20.16, 0.6, 0.7, 2.6, 6.2, 'concreto', CON);
  caja(20, 20.16, 2.7, 2.82, 2.6, 6.2, 'concreto', CON);
  // low garage wall and podium
  caja(19.2, 20.44, 0, 3.3, 6.5, 9.15, 'ladrillo', BR);
  caja(20, 24.85, 0, 3.5, 9.4, 13.7, 'ladrillo', BR);
  caja(19.2, 20, 0, 3.3, 9.15, 11.7, 'ladrillo', BR);
  techo(20.1, 24.75, 9.5, 13.6, 3.52, 'concreto', ROOF);
  caja(20, 24.9, 3.5, 3.6, 9.36, 9.6, 'liso', DARK);
  caja(24.65, 24.9, 3.5, 3.6, 9.6, 13.7, 'liso', DARK);
  caja(20, 24.88, 0, 0.6, 9.35, 9.4, 'liso', BASE);
  caja(24.85, 24.9, 0, 0.6, 9.4, 13.7, 'liso', BASE);
  caja(20, 20.06, 0, 0.6, 1.5, 6.5, 'liso', BASE);
  baranda('frente', 20.5, 24.75, 3.6, 9.5, {alto: 0.7, color: 0x4c4a45, cada: 0.3});
  baranda('der', 9.6, 13.6, 3.6, 24.77, {alto: 0.7, color: 0x4c4a45, cada: 0.3});
  // spiky planter below the balconies
  for (let i = 0; i < 12; i++){
    const z = 6.75 + i * 0.2, s = (i % 3 - 1) * 0.12;
    cuad([20.1, 3.28, z], [20.3, 3.28, z + 0.12], [20.28, 4.5 + (i % 4) * 0.12, z + 0.1 + s], [20.24, 4.5 + (i % 4) * 0.12, z + 0.06 + s], 'liso', VERDE);
  }

  // ---------- COURTYARD, REAR WING AND BACK ----------
  for (let k = 0; k < N; k++){
    const b = base(k), y0 = b + 0.95, y1 = b + 2.35;
    V('fondo', 15.8, 18.6, y0, y1, 13.9, 3);
    V('der', 15.3, 18.1, y0, y1, 14.7, 3);
    V('der', 20.6, 23.4, y0, y1, 14.7, 3);
    V('frente', 16, 19.4, y0, y1, 25.2, 3);
    V('frente', 20.8, 24.4, y0, y1, 25.2, 3);
    V('der', 26.4, 29.4, y0, y1, 24.9, 3);
    V('der', 31, 34, y0, y1, 24.9, 3);
    for (let i = 0; i < 5; i++)
      V('fondo', 2.4 + i * 4.6, 5.2 + i * 4.6, y0, y1, 34.9, 3);
  }
  V('frente', 16, 19.4, 0.8, 2.5, 25.2, 3);
  V('frente', 20.8, 24.4, 0.8, 2.5, 25.2, 3);
  V('der', 26.4, 29.4, 0.8, 2.5, 24.9, 3);
  ventana('fondo', 11.7, 13.4, 0.05, 2.4, 34.9, {vidrio: 0x4c5558, marco: DARK, nx: 2, ny: 1});

  // ---------- ROOF ----------
  const techos = [[9.3, 17.3, 0.35, 1.4], [9.3, 20, 1.4, 13.9], [1.3, 6.3, 6.5, 8], [1.3, 9.3, 8, 13.9], [1.3, 14.7, 13.9, 25.2], [1.3, 24.9, 25.2, 34.9]];
  for (const t of techos) techo(t[0], t[1], t[2], t[3], TOP + 0.02, 'concreto', ROOF);
  const parapetos = [
    [19.8, 20, 1.4, 13.9], [14.7, 19.8, 13.7, 13.9], [14.5, 14.7, 13.9, 25.2],
    [14.7, 24.9, 25.2, 25.4], [24.7, 24.9, 25.4, 34.9], [1.3, 24.7, 34.7, 34.9],
    [1.3, 1.5, 6.5, 34.7], [1.5, 6.3, 6.5, 6.7], [6.1, 6.3, 6.7, 8],
    [6.1, 9.3, 8, 8.2], [9.3, 9.5, 0.35, 8.2]
  ];
  for (const p of parapetos){
    caja(p[0], p[1], TOP, PAR, p[2], p[3], 'ladrillo', BR);
    caja(p[0] - 0.03, p[1] + 0.03, PAR, PAR + 0.08, p[2] - 0.03, p[3] + 0.03, 'liso', DARK);
  }
  caja(9.27, 17.3, PAR, PAR + 0.08, 0.02, 0.38, 'liso', DARK);
  prisma(oblicuo, PAR, PAR + 0.08, 'liso', DARK);
  // stair and lift housing
  caja(9.8, 13.6, TOP, 21.9, 9, 13.4, 'ladrillo', BR2);
  caja(9.7, 13.7, 21.9, 22.05, 8.9, 13.5, 'concreto', CON);
  ventana('der', 10, 11, TOP + 0.05, 21.5, 13.6, {vidrio: GL, marco: DARK});
  // rooftop terrace pergola
  const ME = 0x59605a;
  for (const x of [14.6, 19.45])
    for (let i = 0; i < 5; i++){
      const z = 3.6 + i * 2.2;
      caja(x, x + 0.12, TOP, 22.2, z, z + 0.12, 'metal', ME);
    }
  for (const x of [14.6, 17.0, 19.45]) caja(x, x + 0.12, 22.1, 22.25, 3.4, 12.7, 'metal', ME);
  for (let i = 0; i < 9; i++){
    const z = 3.6 + i * 1.1;
    caja(14.4, 19.75, 22.25, 22.37, z, z + 0.1, 'metal', ME);
  }
  baranda('der', 3.6, 12.6, PAR + 0.08, 19.9, {alto: 0.8, color: ME, vidrio: 0x9fb0b0});
  baranda('frente', 14.6, 19.5, TOP, 3.6, {alto: 1.5, color: ME, vidrio: 0x9fb0b0});
  baranda('frente', 6.4, 9.2, PAR + 0.08, 8.1, {alto: 0.7, color: ME, cada: 0.35});
}
