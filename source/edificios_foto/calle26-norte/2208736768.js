export const medidas = { ancho: 59.3, fondo: 151.7, alto: 9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb3bac6, CLARO = 0xc9ced7, HYU = 0x4a4643, ROJO = 0xa3202c, OSC = 0x3b3d42;
  const VID = 0x2d3841, MARCO = 0x3a3f46, JUNTA = 0x8f97a4, AZUL = 0x2b3a6e, BLANCO = 0xe6e9ee;
  const TECHO = 0x8b8e90, MURO = 0xb9b8b2;

  // ---------- helpers for oblique walls: s along the wall, d inward ----------
  const seg = (ax, az, bx, bz) => {
    const L = Math.sqrt((bx - ax) * (bx - ax) + (bz - az) * (bz - az));
    const ux = (bx - ax) / L, uz = (bz - az) / L;
    return { L, p: (s, y, d) => [ax + ux * s - uz * d, y, az + uz * s + ux * d] };
  };
  const q = (g, s0, s1, y0, y1, d, mat, col) =>
    cuad(g.p(s0, y0, d), g.p(s1, y0, d), g.p(s1, y1, d), g.p(s0, y1, d), mat, col);
  const bloque = (g, s0, s1, y0, y1, d0, d1, mat, col) => {
    q(g, s0, s1, y0, y1, d0, mat, col);
    q(g, s0, s1, y0, y1, d1, mat, col);
    cuad(g.p(s0, y0, d0), g.p(s0, y0, d1), g.p(s0, y1, d1), g.p(s0, y1, d0), mat, col);
    cuad(g.p(s1, y0, d0), g.p(s1, y0, d1), g.p(s1, y1, d1), g.p(s1, y1, d0), mat, col);
    cuad(g.p(s0, y1, d0), g.p(s1, y1, d0), g.p(s1, y1, d1), g.p(s0, y1, d1), mat, col);
    cuad(g.p(s0, y0, d0), g.p(s1, y0, d0), g.p(s1, y0, d1), g.p(s0, y0, d1), mat, col);
  };
  const vidriera = (g, s0, s1, y0, y1, d, nx, ny) => {
    q(g, s0, s1, y0, y1, d, 'vidrio', VID);
    for (let i = 0; i <= nx; i++) {
      const s = s0 + 0.04 + (s1 - s0 - 0.08) * i / nx;
      bloque(g, s - 0.035, s + 0.035, y0, y1, d - 0.08, d, 'metal', MARCO);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + 0.04 + (y1 - y0 - 0.08) * j / ny;
      bloque(g, s0, s1, y - 0.035, y + 0.035, d - 0.07, d, 'metal', MARCO);
    }
  };
  const trazo = (g, s0, y0, s1, y1, w, d, col) => {
    const l = Math.sqrt((s1 - s0) * (s1 - s0) + (y1 - y0) * (y1 - y0));
    const es = (s1 - s0) / l * w * 0.3, ey = (y1 - y0) / l * w * 0.3;
    const ns = -(y1 - y0) / l * w / 2, ny = (s1 - s0) / l * w / 2;
    cuad(g.p(s0 - es - ns, y0 - ey - ny, d), g.p(s1 + es - ns, y1 + ey - ny, d),
         g.p(s1 + es + ns, y1 + ey + ny, d), g.p(s0 - es + ns, y0 - ey + ny, d), 'liso', col);
  };
  const O = [0.25,0, 0.75,0, 1,0.25, 1,0.75, 0.75,1, 0.25,1, 0,0.75, 0,0.25, 0.25,0];
  const S = [1,0.85, 0.75,1, 0.25,1, 0,0.8, 0,0.62, 0.25,0.5, 0.75,0.5, 1,0.36, 1,0.2, 0.75,0, 0.25,0, 0,0.15];
  const C = [1,0.8, 0.75,1, 0.25,1, 0,0.75, 0,0.25, 0.25,0, 0.75,0, 1,0.2];
  const baja = (a) => a.map((v, i) => i % 2 ? v * 0.66 : v);
  const F = {
    L: [[0,1, 0,0, 0.9,0]], O: [O], S: [S], C: [C], o: [baja(O)], s: [baja(S)], c: [baja(C)],
    h: [[0,0, 0,1], [0,0.48, 0.3,0.66, 0.7,0.66, 1,0.46, 1,0]],
    e: [[0,0.34, 1,0.34, 1,0.46, 0.75,0.66, 0.25,0.66, 0,0.46, 0,0.2, 0.25,0, 0.9,0]],
    H: [[0,0, 0,1], [1,0, 1,1], [0,0.5, 1,0.5]],
    Y: [[0,1, 0.5,0.5, 1,1], [0.5,0.5, 0.5,0]],
    U: [[0,1, 0,0.2, 0.25,0, 0.75,0, 1,0.2, 1,1]],
    N: [[0,0, 0,1, 1,0, 1,1]],
    D: [[0,0, 0,1, 0.7,1, 1,0.75, 1,0.25, 0.7,0, 0,0]],
    A: [[0,0, 0.5,1, 1,0], [0.2,0.35, 0.8,0.35]],
    I: [[0.5,0, 0.5,1]],
    M: [[0,0, 0,1, 0.5,0.35, 1,1, 1,0]],
    G: [[1,0.8, 0.75,1, 0.25,1, 0,0.75, 0,0.25, 0.25,0, 1,0, 1,0.5, 0.55,0.5]],
    E: [[1,1, 0,1, 0,0, 1,0], [0,0.5, 0.8,0.5]],
    T: [[0,1, 1,1], [0.5,1, 0.5,0]],
    V: [[0,1, 0.5,0, 1,1]]
  };
  const texto = (g, s0, s1, y0, y1, d, t, w, col) => {
    const paso = (s1 - s0) / t.length, an = paso * 0.7;
    for (let i = 0; i < t.length; i++) {
      const lin = F[t[i]];
      if (!lin) continue;
      const b = s0 + paso * i + paso * 0.15;
      for (const a of lin)
        for (let k = 0; k + 3 < a.length; k += 2)
          trazo(g, b + a[k] * an, y0 + a[k + 1] * (y1 - y0), b + a[k + 2] * an, y0 + a[k + 3] * (y1 - y0), w, d, col);
    }
  };
  const disco = (g, s, y, r, d, n, col) => {
    const P = (i) => { const t = (i + 0.5) / n * Math.PI * 2; return g.p(s + r * Math.cos(t), y + r * Math.sin(t), d); };
    for (let i = 0; i < n; i += 2) cuad(g.p(s, y, d), P(i), P(i + 1), P(i + 2), 'liso', col);
  };
  const aro = (g, s, y, r0, r1, d, n, col) => {
    const P = (i, r) => { const t = (i + 0.5) / n * Math.PI * 2; return g.p(s + r * Math.cos(t), y + r * Math.sin(t), d); };
    for (let i = 0; i < n; i++) cuad(P(i, r0), P(i, r1), P(i + 1, r1), P(i + 1, r0), 'liso', col);
  };
  const logoVW = (g, s, y, r, d) => {
    disco(g, s, y, r, d, 20, 0x2b323d);
    aro(g, s, y, r * 0.86, r, d - 0.02, 20, BLANCO);
    const v = [-0.36,0.76, 0,0.08, 0.36,0.76];
    const w = [-0.72,0.42, -0.34,-0.68, 0,0.0, 0.34,-0.68, 0.72,0.42];
    for (const a of [v, w])
      for (let k = 0; k + 3 < a.length; k += 2)
        trazo(g, s + a[k] * r, y + a[k + 1] * r, s + a[k + 2] * r, y + a[k + 3] * r, r * 0.14, d - 0.02, BLANCO);
  };
  // horizontal triangle: right-angle corner m, ends a and b (all [x,z])
  const triTecho = (m, a, b, y, mat, col) =>
    cuad([(a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2], [b[0], y, b[1]], [m[0], y, m[1]], [a[0], y, a[1]], mat, col);

  // ---------- massing ----------
  const X0 = 0.45, YF = 5.5, YP = 8.2, YR = 7.7;
  const A = [0.45, 7.04], B = [12.4, 11.38], Cc = [43.07, 37.05];
  const g1 = seg(A[0], A[1], B[0], B[1]);
  const g2 = seg(B[0], B[1], Cc[0], Cc[1]);
  const L1 = g1.L, L2 = g2.L;

  caja(X0, 43.07, 0, YR, 37.05, 50, 'concreto', MURO);
  caja(X0, 44.6, 0, YR, 50, 70, 'concreto', MURO);
  cuad([A[0], YR, A[1]], [B[0], YR, B[1]], [B[0], YR, 37.05], [X0, YR, 37.05], 'concreto', TECHO);
  triTecho([B[0], 37.05], B, Cc, YR, 'concreto', TECHO);
  techo(X0 + 0.25, 39.4, 37.05, 69.8, YR + 0.02, 'concreto', TECHO);
  // left party wall and parapets
  caja(X0, X0 + 0.25, 0, YP, 7.3, 70, 'concreto', MURO);
  caja(X0, 44.6, YR, YP, 69.75, 70, 'concreto', MURO);
  caja(44.35, 44.6, YR, YP, 57.8, 70, 'concreto', MURO);

  // rear warehouse
  const YB = 7;
  caja(9.9, 45.1, 0, YB, 70, 85.5, 'concreto', MURO);
  cuad([9.9, 0, 71.8], [0.9, 0, 85.5], [0.9, YB, 85.5], [9.9, YB, 71.8], 'concreto', MURO);
  triTecho([9.9, 85.5], [9.9, 71.8], [0.9, 85.5], YB, 'concreto', TECHO);
  caja(1.5, 45.3, 0, YB, 85.5, 99, 'concreto', MURO);
  caja(1.5, 41.5, 0, YB, 99, 144.4, 'concreto', MURO);
  cuad([45.3, 0, 99], [41.5, 0, 144.4], [41.5, YB, 144.4], [45.3, YB, 99], 'concreto', MURO);
  triTecho([41.5, 99], [45.3, 99], [41.5, 144.4], YB, 'concreto', TECHO);
  const g3 = seg(41, 151.4, 1.6, 144.45);
  q(g3, 0, g3.L, 0, YB, 0, 'concreto', MURO);
  pano('der', 144.4, 151.4, 0, YB, 41, 'concreto', MURO);
  triTecho([41, 144.4], [1.6, 144.45], [41, 151.4], YB, 'concreto', TECHO);
  // shallow metal gables
  const nG = 5, zG = 85.8, pG = (144.2 - 85.8) / nG;
  for (let i = 0; i < nG; i++) {
    const z0 = zG + i * pG, z1 = z0 + pG, zm = (z0 + z1) / 2, h = YB + 1.3;
    inclinado(1.7, 41.3, YB, z0, h, zm, 'metal', 0x9da2a5);
    inclinado(1.7, 41.3, YB, z1, h, zm, 'metal', 0x9da2a5);
    for (const x of [1.7, 41.3])
      cuad([x, YB, zm], [x, YB, z1], [x, h, zm], [x, YB, z0], 'metal', 0x9da2a5);
    for (let k = 0; k < 4; k++)
      inclinado(6 + k * 9, 7.4 + k * 9, YB + 0.28, z0 + 1, YB + 1.13, zm - 1, 'liso', 0xd5dcdc);
  }

  // ---------- MG (left stretch) ----------
  bloque(g1, 0, L1, YF, YP, 0, 0.6, 'liso', GRIS);
  bloque(g1, 0, 0.16, YF - 0.1, YP + 0.04, -0.1, 0.6, 'liso', ROJO);
  bloque(g1, L1 - 0.16, L1, YF - 0.1, YP + 0.04, -0.1, 0.6, 'liso', ROJO);
  bloque(g1, 0, L1, YF - 0.12, YF + 0.04, -0.1, 0.6, 'liso', ROJO);
  bloque(g1, 0, L1, YP - 0.04, YP + 0.06, -0.1, 0.6, 'liso', ROJO);
  for (let i = 1; i < 7; i++) q(g1, L1 * i / 7 - 0.015, L1 * i / 7 + 0.015, YF + 0.1, YP - 0.05, -0.015, 'liso', JUNTA);
  q(g1, 0.2, L1 - 0.2, 6.83, 6.86, -0.015, 'liso', JUNTA);
  const sm = L1 * 0.47;
  disco(g1, sm, 6.9, 0.7, -0.05, 8, ROJO);
  aro(g1, sm, 6.9, 0.6, 0.72, -0.07, 8, BLANCO);
  texto(g1, sm - 0.5, sm + 0.5, 6.62, 7.18, -0.08, 'MG', 0.09, BLANCO);
  // below the fascia: dark reveal, upper window strip, pale beam, showroom glass
  vidriera(g1, 0, 1.1, 0, YF, 0.6, 1, 2);
  bloque(g1, 1.1, 2.0, 0, YF, 0.15, 0.6, 'liso', CLARO);
  vidriera(g1, 2.0, L1 - 0.6, 3.5, YF, 0.5, 6, 1);
  bloque(g1, 2.0, L1 - 0.6, 2.5, 3.5, 0.15, 0.6, 'liso', CLARO);
  vidriera(g1, 2.0, L1 - 0.6, 0, 2.5, 0.6, 7, 1);
  bloque(g1, L1 - 0.6, L1, 0, YF, 0.15, 0.6, 'liso', CLARO);

  // ---------- Hyundai ----------
  const H1 = 11.4;
  bloque(g2, 0, H1, YF, YP, -0.1, 0.6, 'liso', HYU);
  for (let i = 1; i < 6; i++) q(g2, H1 * i / 6 - 0.012, H1 * i / 6 + 0.012, YF, YP, -0.112, 'liso', 0x37332f);
  // slanted H emblem and lettering
  const he = 2.0, hy = 6.86;
  for (let i = 0; i < 16; i++) {
    const t0 = i / 16 * Math.PI * 2, t1 = (i + 1) / 16 * Math.PI * 2;
    trazo(g2, he + 0.68 * Math.cos(t0), hy + 0.36 * Math.sin(t0), he + 0.68 * Math.cos(t1), hy + 0.36 * Math.sin(t1), 0.07, -0.14, BLANCO);
  }
  trazo(g2, he - 0.33, hy - 0.24, he - 0.13, hy + 0.27, 0.1, -0.14, BLANCO);
  trazo(g2, he + 0.13, hy - 0.27, he + 0.33, hy + 0.24, 0.1, -0.14, BLANCO);
  trazo(g2, he - 0.22, hy - 0.04, he + 0.22, hy + 0.04, 0.1, -0.14, BLANCO);
  texto(g2, 3.0, 6.7, 6.6, 7.12, -0.14, 'HYUNDAI', 0.11, BLANCO);
  bloque(g2, 0, 0.55, 0, YF, 0.1, 0.6, 'liso', 0x55524f);
  vidriera(g2, 0.55, 5.85, 0, YF, 0.6, 4, 2);
  bloque(g2, 5.85, 6.15, 0, YF, 0.2, 0.6, 'liso', CLARO);
  vidriera(g2, 6.15, H1, 0, YF, 0.6, 4, 2);

  // ---------- Volkswagen ----------
  const V0 = H1, V1 = 35.3, VL = V1 - V0;
  bloque(g2, V0, V1, YF, YP, 0, 0.6, 'liso', GRIS);
  bloque(g2, V0, V1, YP - 0.06, YP + 0.04, -0.05, 0.62, 'metal', 0x9aa1ad);
  for (let i = 1; i < 14; i++) q(g2, V0 + VL * i / 14 - 0.015, V0 + VL * i / 14 + 0.015, YF, YP - 0.08, -0.015, 'liso', JUNTA);
  logoVW(g2, V0 + VL * 0.095, 6.95, 0.78, -0.06);
  bloque(g2, V0 + VL * 0.72, V0 + VL * 0.937, 6.25, 7.4, -0.12, 0, 'liso', 0xc3c8ce);
  texto(g2, V0 + VL * 0.75, V0 + VL * 0.91, 6.56, 7.12, -0.14, 'Los Coches', 0.085, 0x454b55);
  const ejes = [[0, 0.037], [0.23, 0.246], [0.468, 0.484], [0.738, 0.754], [0.968, 1]];
  ejes.forEach((e) => bloque(g2, V0 + VL * e[0], V0 + VL * e[1], 0, YF, 0.05, 0.6, 'liso', CLARO));
  for (let i = 0; i < 4; i++)
    vidriera(g2, V0 + VL * ejes[i][1], V0 + VL * ejes[i + 1][0], 0, YF, 0.6, 4, 2);
  // white entrance portal
  const p0 = V0 + VL * 0.504, p1 = V0 + VL * 0.745;
  const d0 = p0 + (p1 - p0) * 0.33, d1 = p0 + (p1 - p0) * 0.76;
  bloque(g2, p0, d0, 0, 4.4, -0.12, 0.6, 'liso', 0xd6dae1);
  bloque(g2, d1, p1, 0, 4.4, -0.12, 0.6, 'liso', 0xd6dae1);
  bloque(g2, d0, d1, 2.6, 4.4, -0.12, 0.6, 'liso', 0xd6dae1);
  vidriera(g2, d0, d1, 0, 2.6, 0.45, 2, 1);
  logoVW(g2, p1 - 0.75, 3.55, 0.5, -0.15);

  // ---------- SEAT / CUPRA dark block ----------
  const YS = 8.7, sx = g2.p(V1, 0, 0);
  bloque(g2, V1, L2, 0, YS, 0, 0.6, 'liso', OSC);
  caja(sx[0], 43.07, YR, YS, 37.05, 49, 'liso', OSC);
  pano('izq', sx[2], 37.05, YR, YS, sx[0], 'liso', OSC);
  triTecho([sx[0], 37.05], [sx[0], sx[2]], Cc, YS, 'concreto', 0x6c6e70);
  pano('der', 37.05, 49, 0, YS, 43.075, 'liso', OSC);
  bloque(g2, V1 + 0.15, V1 + 1.6, 6.5, 8.1, -0.1, 0, 'liso', 0x8f9296);
  texto(g2, V1 + 0.3, V1 + 1.45, 6.65, 6.95, -0.12, 'SEAT', 0.06, 0x3a3c40);
  for (let k = 0; k < 3; k++)
    trazo(g2, V1 + 0.55, 7.25 + k * 0.26, V1 + 1.2, 7.25 + k * 0.26, 0.15, -0.12, 0x3a3c40);
  bloque(g2, L2 - 1.55, L2 - 0.05, 6.6, 8.1, -0.1, 0, 'liso', 0x8f9296);
  const cup = (a, b, c, d) => trazo(g2, L2 - 0.8 + a, b, L2 - 0.8 + c, d, 0.13, -0.12, 0x7a4a36);
  cup(-0.42, 7.8, -0.08, 7.55); cup(-0.3, 7.6, 0, 7.1);
  cup(0.42, 7.8, 0.08, 7.55); cup(0.3, 7.6, 0, 7.1);
  vidriera(g2, V1 + 1.75, L2 - 0.1, 4.1, 6.1, -0.02, 2, 1);
  q(g2, V1 + 1.85, L2 - 0.2, 5.0, 5.9, -0.12, 'liso', 0x6f9a8b);
  vidriera(g2, V1 + 1.9, L2 - 0.7, 0, 2.5, -0.02, 2, 1);
  // side of the dark block
  aviso('der', 37.3, 38.9, 6.6, 8.1, 43.13, 'CUPRA', { fondo: 0x8f9296, tinta: 0x5e3a2c });
  ventana('der', 40, 44, 3.9, 6.2, 43.08, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('der', 44.4, 48.5, 3.9, 6.2, 43.08, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('der', 38.2, 42.8, 0.1, 2.9, 43.08, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
  ventana('der', 43.4, 48.5, 0.1, 2.9, 43.08, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });

  // ---------- right wing ----------
  const W1 = 58.5, ZW = 49.1;
  caja(43.07, W1, 0, 8.0, ZW, 57.8, 'liso', 0x55585d);
  caja(43.07, W1, 6.3, 8.3, 48.95, ZW + 0.2, 'liso', OSC);
  caja(W1 - 0.2, W1, 7.9, 8.3, ZW, 57.8, 'liso', OSC);
  caja(44.6, W1, 7.9, 8.3, 57.6, 57.8, 'liso', OSC);
  techo(43.1, W1 - 0.2, ZW + 0.2, 57.6, 8.02, 'concreto', TECHO);
  pano('frente', 43.1, W1, 3.3, 3.8, ZW - 0.02, 'liso', 0x8f949b);
  rejilla(43.4, W1 - 0.2, 3.9, 6.25, 5, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, ZW, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }, { margenX: 0.12, margenY: 0.03 });
  pano('frente', 49.8, 55.0, 4.3, 5.9, ZW - 0.09, 'liso', 0xa7a08f);
  rejilla(43.4, W1 - 0.2, 0.05, 3.2, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, ZW, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  }, { margenX: 0.18, margenY: 0.02 });
  rejilla(49.6, 57.4, 4.2, 6.0, 3, 1, (a, b, c, d) => {
    ventana('der', a, b, c, d, W1, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.3, margenY: 0.05 });
  rejilla(45.2, 58, 4.2, 6.0, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 57.8, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.5, margenY: 0.05 });

  // ---------- inferred sides and back ----------
  for (let i = 0; i < 3; i++)
    ventana('der', 86.6 + i * 4, 89.4 + i * 4, 4.8, 6.1, 45.3, { vidrio: VID, marco: MARCO, nx: 3 });
  for (let i = 0; i < 10; i++)
    ventana('izq', 88 + i * 5.6, 91 + i * 5.6, 4.9, 6.1, 1.5, { vidrio: VID, marco: MARCO, nx: 3 });
  for (let i = 0; i < 6; i++) {
    const s = 2.2 + i * 6.2;
    vidriera(g3, s, s + 4, 4.9, 6.2, -0.02, 4, 1);
    if (i % 2 === 1) {
      q(g3, s, s + 4, 0, 4, -0.05, 'metal', 0x8c9298);
      for (let k = 1; k < 8; k++) q(g3, s, s + 4, k * 0.5 - 0.02, k * 0.5 + 0.02, -0.07, 'metal', 0x6d7278);
    }
  }

  // ---------- rooftop equipment ----------
  for (let i = 0; i < 4; i++) {
    const x = 7 + i * 8;
    caja(x, x + 2.2, YR, YR + 1.1, 45, 46.6, 'metal', 0xa9adb0);
    techo(x + 0.4, x + 1.8, 45.2, 46.4, YR + 1.12, 'metal', 0x54585c);
  }
  for (let i = 0; i < 5; i++)
    caja(5 + i * 7.5, 7 + i * 7.5, YR, YR + 0.35, 54, 64, 'liso', 0xcfd6d8);
}
