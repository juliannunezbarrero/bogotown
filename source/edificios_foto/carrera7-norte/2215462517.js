export const medidas = { ancho: 16.7, fondo: 15.2, alto: 14.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa59c8e, CON2 = 0x8f877b, TAN = 0xb5a58e, BRICK = 0xa3654a, BRICK2 = 0x6b4535;
  const NEG = 0x17181a, OSC = 0x24211f, MAD = 0xc79a5c;

  // ---------- plan outlines [x, z] ----------
  const A = [0.05, 0.05], B = [3.45, 0.31], C = [12, 0.956], F = [15.85, 4.9], G = [16.62, 15.1];
  const back = [G, [3.55, 15.1], [3.45, 11.1], [0.45, 11.05]];
  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const curvo = [A, B, C, [13.85, 1.65], [15.15, 2.95], F].concat(back);
  const recto = [A, B, C, mix(C, F, 1 / 3), mix(C, F, 2 / 3), F].concat(back);

  const normal = (p, q) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.sqrt(dx * dx + dz * dz);
    return [-dz / l, dx / l];
  };
  const inset = (P, d) => P.map((p, i) => {
    const n1 = normal(P[(i + P.length - 1) % P.length], p);
    const n2 = normal(p, P[(i + 1) % P.length]);
    const k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
    return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k];
  });
  const v = (p, y) => [p[0], y, p[1]];
  const tapa = (P, y, m, c) => {
    const q1 = mix(P[7], P[6], 0.5), q2 = mix(P[7], P[6], 0.7), q3 = mix(P[7], P[6], 0.85);
    [[P[0], P[1], P[8], P[9]], [P[1], P[2], q1, P[7]], [P[2], P[3], q2, q1],
     [P[3], P[4], q3, q2], [P[4], P[5], P[6], q3]].forEach(q =>
      cuad(v(q[0], y), v(q[1], y), v(q[2], y), v(q[3], y), m, c));
  };
  const prisma = (P, y0, y1, m, c, cTapa) => {
    for (let i = 0; i < P.length; i++) {
      const p = P[i], q = P[(i + 1) % P.length];
      cuad(v(p, y0), v(q, y0), v(q, y1), v(p, y1), m, c);
    }
    tapa(P, y0, m, CON2);
    tapa(P, y1, m, cTapa === undefined ? c : cTapa);
  };
  // box on the line p->q, with thickness towards the inside
  const bloque = (p, q, dep, y0, y1, m, c) => {
    const n = normal(p, q);
    const r = [q[0] + n[0] * dep, q[1] + n[1] * dep], s = [p[0] + n[0] * dep, p[1] + n[1] * dep];
    const k = [p, q, r, s];
    for (let i = 0; i < 4; i++) {
      const a = k[i], b = k[(i + 1) % 4];
      cuad(v(a, y0), v(b, y0), v(b, y1), v(a, y1), m, c);
    }
    cuad(v(p, y1), v(q, y1), v(r, y1), v(s, y1), m, c);
    cuad(v(p, y0), v(q, y0), v(r, y0), v(s, y0), m, c);
  };
  const tramo = (P, i, s0, s1) => {
    const p = P[i], q = P[(i + 1) % P.length];
    const l = Math.sqrt((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2);
    return [mix(p, q, s0 / l), mix(p, q, Math.min(1, s1 / l))];
  };
  const muro = (P, i, s0, s1, dep, y0, y1, m, c) => {
    const t = tramo(P, i, s0, s1);
    bloque(t[0], t[1], dep, y0, y1, m, c);
  };
  const fr = (x, d) => [x, 0.05 + 0.0755 * x + d];
  const frente = (x0, x1, d, dep, y0, y1, m, c) => bloque(fr(x0, d), fr(x1, d), dep, y0, y1, m, c);
  const lona = (p, q, y0, y1, m, c) => cuad(v(p, y0), v(q, y0), v(q, y1), v(p, y1), m, c);
  const barandal = (p, q, y) => {
    const l = Math.sqrt((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2);
    bloque(p, q, 0.07, y + 0.68, y + 0.78, 'liso', MAD);
    bloque(p, q, 0.07, y + 0.12, y + 0.2, 'liso', MAD);
    const n = Math.max(2, Math.round(l / 0.4));
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * (1 - 0.06 / l);
      bloque(mix(p, q, t), mix(p, q, t + 0.06 / l), 0.06, y, y + 0.7, 'liso', MAD);
    }
  };

  // ---------- levels ----------
  const Y1 = 2.7, Y1b = 4.05, Y2 = 6.45, Y2b = 7.2, Y3 = 9.5, Y3b = 10.1, Y4 = 12.5, Y4b = 13.2;

  // Dark core of the two lower storeys
  const nucleo = inset(recto, 0.55);
  prisma(nucleo, 0, Y1 + 0.2, 'liso', OSC);
  prisma(nucleo, Y1 + 0.2, Y2 + 0.1, 'liso', OSC);

  // Slabs and bands
  prisma(inset(recto, 0.1), Y1, Y1 + 0.55, 'concreto', TAN);
  prisma(inset(recto, 0.14), Y1 + 0.55, Y1b, 'concreto', CON);
  prisma(recto, Y2, Y2b, 'concreto', CON);
  prisma(curvo, Y3, Y3b, 'concreto', CON);
  prisma(curvo, Y4, Y4 + 0.38, 'concreto', CON);
  prisma(inset(curvo, 0.04), Y4 + 0.38, Y4b, 'ladrillo', 0xa8694f, 0x9a948a);

  // ---------- columns ----------
  const plantas = [[0, Y1, 0.14], [Y1b, Y2, 0.14], [Y2b, Y3, 0.38], [Y3b, Y4, 0.38]];
  const xs = [0.45, 3.65, 6.95, 11.55];
  plantas.forEach(([y0, y1, d], n) => {
    const P = inset(recto, d);
    xs.forEach((x, i) => {
      const w = i === 3 ? (n < 2 ? 0.75 : 0.45) : (n < 2 ? 0.55 : 0.4);
      frente(x, x + w, d, 0.5, y0, y1, 'concreto', i === 3 && n < 2 ? TAN : CON);
    });
    [0, 3.2, 6.6, 9.4].forEach(s => muro(P, 5, s, s + 0.45, 0.5, y0, y1, 'concreto', n < 2 ? TAN : CON));
    [0, 3.5, 7.1, 10.1].forEach(s => muro(P, 9, s, s + 0.4, 0.42, y0, y1, 'concreto', CON));
    [0, 4.3, 8.6, 12.2].forEach(s => muro(P, 6, s, s + 0.4, 0.42, y0, y1, 'concreto', CON));
  });
  // End of the chamfer: corner pier on the two lower storeys
  const R14 = inset(recto, 0.14);
  muro(R14, 4, 1.35, 1.8, 0.45, 0, Y1, 'concreto', TAN);
  muro(R14, 4, 1.35, 1.8, 0.45, Y1b, Y2, 'concreto', TAN);

  // ---------- left party wall and back ----------
  plantas.forEach(([y0, y1, d], n) => {
    const P = inset(recto, d + 0.06);
    const m = n < 2 ? 'concreto' : 'ladrillo', c = n < 2 ? 0xb3a08a : BRICK;
    muro(P, 9, 0, 10.4, 0.18, y0, y1, m, c);
    if (n < 3) {
      muro(P, 6, 0, 12.7, 0.18, y0, y1, 'ladrillo', BRICK);
      muro(P, 7, 0, 3.9, 0.18, y0, y1, 'ladrillo', BRICK);
      muro(P, 8, 0, 2.8, 0.18, y0, y1, 'ladrillo', BRICK);
      [5.0, 9.2, 13.3].forEach(x => {
        const z = 15.1 - d - 0.04;
        pano('fondo', x - 0.8, x + 0.8, y0 + 0.9, y1 - 0.4, z, 'liso', NEG);
      });
    } else {
      // open top storey: broken brick infill, sky visible through it
      muro(P, 6, 0, 4.0, 0.18, y0, y1, 'ladrillo', BRICK);
      muro(P, 6, 4.0, 8.0, 0.18, y0, y0 + 0.8, 'ladrillo', BRICK);
      muro(P, 6, 8.0, 9.8, 0.18, y0, y1, 'ladrillo', BRICK);
      muro(P, 6, 9.8, 12.7, 0.18, y0, y0 + 0.7, 'ladrillo', BRICK);
      muro(P, 7, 0, 3.9, 0.18, y0, y0 + 0.9, 'ladrillo', BRICK);
      muro(P, 8, 1.6, 2.8, 0.18, y0, y1, 'ladrillo', BRICK);
    }
  });

  // ---------- ground floor infill ----------
  const vL = 'vidrio';
  frente(1.0, 1.9, 0.42, 0.2, 0, Y1, 'concreto', CON2);
  frente(4.2, 6.95, 0.45, 0.15, 0, 0.9, 'concreto', CON2);
  frente(7.5, 8.3, 0.42, 0.2, 0, Y1, 'concreto', CON2);
  lona(fr(1.9, 0.5), fr(3.65, 0.5), 0.1, Y1, vL, NEG);
  lona(fr(4.2, 0.5), fr(6.95, 0.5), 0.9, Y1, vL, NEG);
  lona(fr(8.3, 0.5), fr(11.55, 0.5), 0.1, Y1, vL, NEG);
  // Black shopfront at the far end of the right side
  const R30 = inset(recto, 0.3);
  muro(R30, 5, 7.05, 9.4, 0.3, 0, Y1, 'liso', 0x101012);
  aviso('der', 12.2, 14.0, 1.75, 2.45, 16.32, 'MADERAS LA SELVA', { fondo: 0x101012, tinta: 0xf2f2f2 });
  muro(R30, 5, 3.65, 4.6, 0.3, 0, Y1, 'concreto', CON2);

  // ---------- second storey: black tarps ----------
  lona(fr(1.0, 0.36), fr(3.65, 0.36), Y1b, Y2 - 0.1, vL, NEG);
  lona(fr(4.2, 0.5), fr(5.5, 0.5), Y1b, Y2, vL, 0x202123);
  lona(fr(9.35, 0.36), fr(11.55, 0.36), Y1b, Y2 - 0.05, vL, NEG);
  frente(7.5, 9.3, 0.5, 0.06, Y1b, Y2, 'liso', 0x3a2c26);
  frente(9.27, 9.35, 0.3, 0.1, Y1b, Y2, 'liso', 0xb99a70);
  const R36 = inset(recto, 0.36);
  lona(R36[2], R36[5], Y1b, Y2 - 0.08, 'liso', NEG);
  muro(R14, 3, 0.75, 0.83, 0.3, Y1b, Y2, 'liso', 0xb99a70);
  [[0.45, 3.2, NEG], [3.65, 6.6, 0x2b2725], [7.05, 9.4, NEG]].forEach(([a, b, c]) => {
    const t = tramo(R36, 5, a, b);
    lona(t[0], t[1], Y1b, Y2, 'liso', c);
    muro(R14, 5, (a + b) / 2, (a + b) / 2 + 0.2, 0.35, Y1b, Y2, 'concreto', CON);
  });

  // ---------- third storey ----------
  const R55 = inset(recto, 0.55);
  lona(fr(0.85, 0.58), fr(3.65, 0.58), Y2b, Y3 - 0.05, 'liso', NEG);
  lona(fr(4.05, 0.58), fr(6.95, 0.58), Y2b, Y3 - 0.05, 'liso', NEG);
  // recessed interior walls behind the open bays
  caja(6.6, 12.8, Y2b, Y3, 4.6, 4.8, 'ladrillo', BRICK2);
  caja(6.6, 6.8, Y2b, Y3, 1.2, 4.6, 'liso', OSC);
  caja(12.7, 12.9, Y2b, Y3, 4.6, 14.6, 'ladrillo', BRICK2);
  barandal(fr(7.35, 0.42), fr(11.55, 0.42), Y2b);
  // chamfer: advertising tarp, then black tarp
  lona(R55[2], R55[5], Y2b, Y3, 'liso', NEG);
  const R40 = inset(recto, 0.4), c0 = R40[2], c1 = R40[5];
  const cart = (t0, t1, y0, y1, k, c) => {
    const o = -0.015 * k, n = normal(c0, c1);
    const p = mix(c0, c1, t0), q = mix(c0, c1, t1);
    bloque([p[0] + n[0] * o, p[1] + n[1] * o], [q[0] + n[0] * o, q[1] + n[1] * o], 0.2, y0, y1, 'liso', c);
  };
  cart(0.07, 0.66, Y2b + 0.05, Y3 - 0.05, 0, 0xdedbd0);
  cart(0.08, 0.42, 8.85, 9.4, 1, 0x5b3b28);
  cart(0.14, 0.34, 9.02, 9.22, 2, 0xd9b98a);
  cart(0.48, 0.62, 8.8, 9.38, 1, 0x55584f);
  cart(0.25, 0.62, 8.38, 8.62, 1, 0x2d3a2c);
  cart(0.25, 0.62, 7.98, 8.24, 1, 0x2d3a2c);
  cart(0.09, 0.2, 7.95, 8.5, 1, 0x5f9a45);
  cart(0.09, 0.63, 7.4, 7.72, 1, 0x35592f);
  cart(0.16, 0.6, 7.5, 7.62, 2, 0xf0f0e8);
  // right side railings
  [[0.45, 3.2], [3.65, 6.6]].forEach(([a, b]) => {
    const t = tramo(R40, 5, a, b);
    barandal(t[0], t[1], Y2b);
  });
  muro(R40, 5, 7.05, 9.4, 0.2, Y2b, Y3, 'ladrillo', BRICK);

  // Main sign hung on the columns
  caja(3.05, 7.4, 8.2, 9.2, 0.56, 0.74, 'liso', 0xd5dccb);
  aviso('frente', 3.05, 7.4, 8.48, 9.2, 0.545, 'MADERAS LA SELVA', { fondo: 0xdbe3d0, tinta: 0x2f5a2c });
  aviso('frente', 3.05, 7.4, 8.2, 8.48, 0.545, 'TEL. 320 338 9654', { fondo: 0x3d6b35, tinta: 0xffffff });

  // ---------- fourth storey: open frame with brick partitions ----------
  caja(0.6, 2.1, Y3b, Y4, 5.0, 5.18, 'ladrillo', BRICK);
  caja(3.4, 5.4, Y3b, Y3b + 0.7, 5.0, 5.18, 'ladrillo', BRICK);
  caja(5.4, 7.1, Y3b, Y4, 5.0, 5.18, 'liso', OSC);
  caja(8.9, 12.4, Y3b, Y4, 5.0, 5.18, 'ladrillo', 0x84503b);
  caja(12.3, 12.5, Y3b, Y4, 2.6, 8.5, 'ladrillo', BRICK);
  caja(9.9, 10.7, Y3b, Y3b + 0.45, 2.0, 2.6, 'ladrillo', 0xb87356);
  muro(R40, 5, 7.05, 9.4, 0.2, Y3b, Y3b + 0.9, 'ladrillo', BRICK);
  // concrete joists seen from below
  for (let i = 0; i < 6; i++) {
    const x = 1.6 + i * 2.05;
    caja(x, x + 0.18, Y4 - 0.22, Y4 + 0.05, 1.6, 10.8, 'concreto', CON2);
  }

  // Rubble / rope tube hanging from the roof
  caja(9.3, 9.35, Y1b - 0.2, Y4b, 0.69, 0.78, 'liso', 0xd0cdc4);

  // ---------- roof: stacked sheets and starter bars ----------
  caja(7.6, 12.2, Y4b, Y4b + 0.22, 3.2, 6.4, 'liso', 0x6b5a48);
  caja(8.0, 11.9, Y4b + 0.22, Y4b + 0.38, 3.0, 6.0, 'metal', 0x54565a);
  const varillas = (x, z, h) => {
    [[0, 0], [0.24, 0], [0, 0.24], [0.24, 0.24]].forEach(([dx, dz], i) =>
      caja(x + dx, x + dx + 0.035, Y4b - 0.05, h - i * 0.12, z + dz, z + dz + 0.035, 'metal', 0x6e5a4e));
    caja(x, x + 0.275, Y4b + 0.4, Y4b + 0.43, z, z + 0.275, 'metal', 0x6e5a4e);
  };
  [[0.5, 0.6, 14.9], [3.7, 0.85, 14.95], [7.0, 1.1, 14.9], [11.6, 1.5, 14.85], [14.8, 5.1, 14.7],
   [15.2, 8.4, 14.9], [15.4, 11.7, 14.8], [15.8, 14.3, 14.7], [0.8, 5.5, 14.5], [1.0, 10.2, 14.6],
   [4.1, 6.5, 14.4], [7.2, 8.6, 14.6], [11.6, 9.0, 14.7], [4.2, 14.3, 14.6], [8.0, 14.3, 14.7],
   [12.0, 14.3, 14.6]].forEach(([x, z, h]) => varillas(x, z, h));
}
