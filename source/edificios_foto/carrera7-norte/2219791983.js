export const medidas = { ancho: 28.9, fondo: 28.1, alto: 20.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3624c, BR2 = 0x8c503e, ST = 0xc3b191, DK = 0x1f2022, GL = 0x46525c, GL2 = 0x74848c, SOF = 0x8a8178;
  const Y0 = 3.3, YR = 18.5, YP = 19.2, FH = 3.0, W0 = 4.15, WH = 2.2, R = 27.9;

  // box on a face: d0..d1 is the outward distance from plane p
  const box = (cara, a0, a1, y0, y1, p, d0, d1, m, c) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d1, p - d0, m, c);
    else caja(p + d0, p + d1, y0, y1, a0, a1, m, c);
  };
  const stoneFrame = (cara, a0, a1, y0, y1, p, g) => {
    box(cara, a0, a1, y0, y0 + g, p, -0.04, 0.13, 'concreto', ST);
    box(cara, a0, a1, y1 - g, y1, p, -0.04, 0.13, 'concreto', ST);
    box(cara, a0, a0 + g, y0 + g, y1 - g, p, -0.04, 0.12, 'concreto', ST);
    box(cara, a1 - g, a1, y0 + g, y1 - g, p, -0.04, 0.12, 'concreto', ST);
  };
  const win = (cara, c, hw, y, p, side, glass) => {
    const g = 0.23;
    stoneFrame(cara, c - hw, c + hw, y, y + WH, p, g);
    ventana(cara, c - hw + g, c + hw - g, y + g, y + WH - g, p, {vidrio: glass, marco: DK, grosor: 0.06, saliente: 0.04});
    const m = side < 0 ? c - hw + g + 0.2 : c + hw - g - 0.25;
    box(cara, m, m + 0.05, y + g, y + WH - g, p, 0, 0.05, 'metal', DK);
  };

  // ---------- main volumes ----------
  caja(0.1, 25.2, 0, Y0, 1.2, 11.4, 'ladrillo', BR);
  caja(0.1, 25.1, Y0, YR, 0.6, 11.4, 'ladrillo', BR);
  caja(25.1, 27.6, Y0, YR, 2.5, 11.4, 'ladrillo', BR);

  // ---------- front skins: wings set back, centre and pilaster forward ----------
  const segs = [[0.1, 5.75, 0.35], [6.35, 17.5, 0], [18.1, 24.1, 0.35], [24.1, 25.1, 0]];
  segs.forEach(([a, b, z], i) => {
    const top = i === 3 ? 19.6 : YR;
    caja(a, b, Y0, top, z, 0.62, 'ladrillo', BR);
    caja(a, b, Y0, Y0 + 0.24, z - 0.03, z + 0.05, 'ladrillo', BR2);
    cuad([a, Y0, z], [b, Y0, z], [b, Y0, 1.25], [a, Y0, 1.25], 'concreto', SOF);
    if (i < 3) {
      caja(a, b, YR, YP, z - 0.06, z + 0.4, 'ladrillo', BR);
      caja(a, b, YP - 0.28, YP, z - 0.14, z, 'ladrillo', BR2);
    } else caja(a, b, YR, 19.6, 0.6, 1.0, 'ladrillo', BR);
  });
  // vertical glazed slits, front
  [[5.75, 6.35], [17.5, 18.1]].forEach(([a, b]) => {
    caja(a, b, Y0, W0, 0.35, 0.62, 'ladrillo', BR);
    cuad([a, Y0, 0.35], [b, Y0, 0.35], [b, Y0, 1.25], [a, Y0, 1.25], 'concreto', SOF);
    caja(a, b, 18.3, YP, 0.35, 0.75, 'ladrillo', BR);
    for (let f = 0; f < 5; f++) {
      const y = W0 + f * FH, e = f === 4 ? 18.3 : y + FH;
      ventana('frente', a, b, y, y + 2.15, 0.6, {vidrio: GL, marco: DK, grosor: 0.05, saliente: 0.05, ny: 2});
      if (e - y > 2.2) ventana('frente', a, b, y + 2.15, e, 0.6, {vidrio: 0x9a9b90, marco: DK, grosor: 0.05, saliente: 0.05});
    }
  });

  // ---------- right side skins ----------
  [[3.6, 8.35], [8.85, 11.4]].forEach(([a, b]) => {
    caja(27.58, R, Y0, YR, a, b, 'ladrillo', BR);
    caja(R - 0.05, R + 0.03, Y0, Y0 + 0.24, a, b, 'ladrillo', BR2);
    caja(R - 0.4, R + 0.06, YR, YP, a, b, 'ladrillo', BR);
    caja(R, R + 0.14, YP - 0.28, YP, a, b, 'ladrillo', BR2);
  });
  caja(27.5, 28.2, Y0, 19.6, 2.5, 3.6, 'ladrillo', BR);
  caja(27.58, R, Y0, W0, 8.35, 8.85, 'ladrillo', BR);
  caja(27.5, R, 18.3, YP, 8.35, 8.85, 'ladrillo', BR);
  for (let f = 0; f < 5; f++) {
    const y = W0 + f * FH, e = f === 4 ? 18.3 : y + FH;
    ventana('der', 8.35, 8.85, y, y + 2.15, 27.6, {vidrio: GL, marco: DK, grosor: 0.05, saliente: 0.05, ny: 2});
    if (e - y > 2.2) ventana('der', 8.35, 8.85, y + 2.15, e, 27.6, {vidrio: 0x9a9b90, marco: DK, grosor: 0.05, saliente: 0.05});
  }
  // soffit below the overhanging corner and side
  cuad([25.1, Y0, 0.1], [28.0, Y0, 0.1], [28.0, Y0, 3.6], [25.1, Y0, 3.6], 'concreto', SOF);
  cuad([25.1, Y0, 3.6], [R, Y0, 3.6], [R, Y0, 11.4], [25.1, Y0, 11.4], 'concreto', SOF);

  // ---------- glazed corner bay ----------
  for (let f = 0; f <= 5; f++) {
    const b0 = f === 0 ? Y0 : 3.35 + f * FH;
    const b1 = f === 5 ? YP : 4.35 + f * FH;
    caja(25.1, 28.0, b0, b1, 0.1, 2.5, 'ladrillo', BR);
    if (f > 0) caja(25.1, 28.1, b0, b0 + 0.16, 0.02, 2.5, 'concreto', ST);
    if (f < 5) {
      caja(25.1, 28.1, b1 - 0.16, b1, 0.02, 2.5, 'concreto', ST);
      const g1 = b1 + 2.0;
      caja(25.1, 27.8, b1, g1, 0.3, 2.5, 'vidrio', f === 2 || f === 3 ? 0x586270 : GL2);
      // dark end posts and thin rails
      caja(25.1, 25.2, b1, g1, 0.24, 0.32, 'metal', DK);
      caja(27.78, 27.86, b1, g1, 2.38, 2.5, 'metal', DK);
      caja(25.1, 27.84, b1, b1 + 0.06, 0.26, 2.5, 'metal', DK);
      caja(25.1, 27.84, g1 - 0.06, g1, 0.26, 2.5, 'metal', DK);
      caja(27.77, 27.82, b1, g1, 0.28, 0.33, 'metal', 0x8d979b);
    }
  }
  caja(25.1, 28.1, YP - 0.28, YP, 0, 2.5, 'ladrillo', BR2);
  aviso('der', 0.75, 1.65, 5.0, 5.65, 27.83, 'SQ', {fondo: 0x8b989d, tinta: 0x3a4246});

  // ---------- punched windows with stone surrounds ----------
  const fx = [[1.45, 0.35, -1], [4.1, 0.35, 1], [8.0, 0, -1], [10.65, 0, 1], [13.3, 0, -1], [15.95, 0, 1], [19.85, 0.35, -1], [22.5, 0.35, 1]];
  const sz = [[4.8, -1], [7.05, 1], [10.1, 1]];
  const tones = [GL, 0x3b454e, 0x5d6b74, 0x4b5761];
  for (let f = 0; f < 5; f++) {
    const y = W0 + f * FH;
    fx.forEach(([c, z, s], i) => win('frente', c, 1.1, y, z, s, tones[(i * 3 + f * 2 + (i >> 1)) % 4]));
    sz.forEach(([c, s], i) => win('der', c, 1.0, y, R, s, tones[(i + f * 3) % 4]));
  }
  aviso('frente', 7.45, 8.55, 4.75, 5.5, -0.07, 'SE ARRIENDA', {fondo: 0xe6e2dc, tinta: 0xb3262b});
  aviso('frente', 15.5, 16.35, 4.95, 5.55, -0.07, 'SQ', {fondo: 0x4c5654, tinta: 0x141a18});

  // ---------- ground floor, front (plane z = 1.2) ----------
  const G = 1.2;
  // clothes shop
  ventana('frente', 1.1, 4.8, 0.1, 2.55, G, {vidrio: 0x39434a, marco: 0x26282a, grosor: 0.08, saliente: 0.06, nx: 3});
  caja(1.1, 4.8, 2.55, Y0, G - 0.12, G + 0.05, 'liso', 0x242427);
  aviso('frente', 2.9, 4.6, 2.72, 3.12, G - 0.14, 'MUNDO', {fondo: 0x242427, tinta: 0xe8e8e8});
  cuad([1.25, 2.7, G - 0.14], [1.75, 2.7, G - 0.14], [2.45, 3.15, G - 0.14], [1.9, 3.15, G - 0.14], 'liso', 0xd8dde0);
  aviso('frente', 3.55, 4.2, 1.35, 1.9, G - 0.08, '$39.900', {fondo: 0xc4283a, tinta: 0xffffff});
  aviso('frente', 1.75, 2.35, 1.35, 1.65, G - 0.08, '$39.900', {fondo: 0xc4283a, tinta: 0xffffff});
  // glazed entrance with stone lintel
  caja(5.2, 8.8, 2.4, Y0, G - 0.1, G + 0.05, 'concreto', ST);
  caja(5.2, 5.35, 0, 2.4, G - 0.1, G + 0.05, 'concreto', ST);
  ventana('frente', 5.35, 8.8, 0.05, 2.4, G, {vidrio: 0x2b3336, marco: DK, grosor: 0.08, saliente: 0.05, nx: 4});
  // laboratory entrance
  caja(9.2, 9.4, 0, Y0, G - 0.16, G + 0.05, 'concreto', ST);
  caja(13.05, 13.3, 0, Y0, G - 0.16, G + 0.05, 'concreto', ST);
  caja(9.4, 13.05, 2.65, Y0, G - 0.12, G + 0.05, 'liso', 0xdfe3df);
  aviso('frente', 10.6, 13.0, 2.75, 3.2, G - 0.14, 'LABORATORIO DE INVESTIGACIÓN HORMONAL', {fondo: 0xe6e9e5, tinta: 0x27332c});
  cuad([9.4, 2.95, G - 0.14], [10.5, 2.75, G - 0.14], [10.5, 2.85, G - 0.14], [9.4, 3.12, G - 0.14], 'liso', 0x5d9b62);
  ventana('frente', 9.4, 10.85, 0.05, 2.65, G, {vidrio: 0xaab0ae, marco: 0xd5d6d2, grosor: 0.08, saliente: 0.05, nx: 2, ny: 3});
  ventana('frente', 10.85, 12.3, 0.05, 2.65, G, {vidrio: 0x23292c, marco: DK, grosor: 0.06, saliente: 0.05, nx: 2});
  ventana('frente', 12.3, 13.05, 0.05, 2.65, G, {vidrio: 0xaab0ae, marco: 0xd5d6d2, grosor: 0.08, saliente: 0.05, ny: 3});
  aviso('frente', 13.45, 14.15, 2.85, 3.1, G - 0.02, '121-95', {fondo: BR, tinta: 0x2a1b16});
  // barred windows
  [[14.35, 19.4, 16], [19.9, 22.4, 8]].forEach(([a, b, n]) => {
    stoneFrame('frente', a, b, 0.5, 2.95, G, 0.22);
    ventana('frente', a + 0.22, b - 0.22, 0.72, 2.73, G, {vidrio: 0x5b6465, marco: 0xc9cbc6, grosor: 0.04, saliente: 0.05, nx: n, ny: 2});
  });

  // ---------- ground floor, right side (plane x = 25.2) ----------
  stoneFrame('der', 3.6, 8.2, 0.5, 2.95, 25.2, 0.2);
  ventana('der', 3.8, 8.0, 0.7, 2.75, 25.2, {vidrio: 0x5b6465, marco: 0xc9cbc6, grosor: 0.04, saliente: 0.05, nx: 14});
  ventana('der', 9.2, 10.9, 0.05, 2.6, 25.2, {vidrio: 0x2b3336, marco: DK, grosor: 0.08, saliente: 0.05, nx: 2});
  pano('frente', 25.2, R, 0, Y0, 11.4, 'ladrillo', BR);

  // ---------- oblique rear volume ----------
  const A = [R, 11.4], B = [16.4, 27.7], C = [0.15, 16.75], D = [0.1, 11.4];
  const wall = (P, Q) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const pt = (s, y, o) => [P[0] + ux * s + uz * o, y, P[1] + uz * s - ux * o];
    return {
      L,
      q: (s0, s1, y0, y1, o, m, c) => cuad(pt(s0, y0, o), pt(s1, y0, o), pt(s1, y1, o), pt(s0, y1, o), m, c),
      top: (s0, s1, y, o0, o1, m, c) => cuad(pt(s0, y, o0), pt(s1, y, o0), pt(s1, y, o1), pt(s0, y, o1), m, c)
    };
  };
  [[A, B, 7], [B, C, 6], [C, D, 0]].forEach(([P, Q, n]) => {
    const w = wall(P, Q);
    w.q(0, w.L, 0, YP, 0, 'ladrillo', BR);
    w.q(0.25, w.L - 0.25, YR, YP, -0.3, 'ladrillo', BR);
    w.top(0, w.L, YP, 0, -0.3, 'concreto', BR2);
    if (n) {
      w.q(0, w.L, YP - 0.28, YP, 0.04, 'ladrillo', BR2);
      w.q(0, w.L, Y0, Y0 + 0.24, 0.03, 'ladrillo', BR2);
      const step = w.L / n;
      for (let f = 0; f < 5; f++) for (let i = 0; i < n; i++) {
        const c = (i + 0.5) * step, y = W0 + f * FH;
        w.q(c - 1.05, c + 1.05, y, y + WH, 0.04, 'concreto', ST);
        w.q(c - 0.84, c + 0.84, y + 0.21, y + WH - 0.21, 0.06, 'metal', DK);
        w.q(c - 0.78, c + 0.52, y + 0.27, y + WH - 0.27, 0.08, 'vidrio', tones[(i + f) % 4]);
        w.q(c + 0.57, c + 0.78, y + 0.27, y + WH - 0.27, 0.08, 'vidrio', GL);
      }
      for (let i = 1; i < n; i += 2) {
        const c = (i + 0.5) * step;
        w.q(c - 1.3, c + 1.3, 0.8, 2.8, 0.04, 'concreto', ST);
        w.q(c - 1.1, c + 1.1, 1.0, 2.6, 0.07, 'vidrio', GL);
      }
    }
  });

  // ---------- roof ----------
  techo(0.1, 25.1, 0.7, 11.4, YR + 0.02, 'concreto', 0x8b8982);
  techo(25.1, 27.6, 2.5, 11.4, YR + 0.02, 'concreto', 0x8b8982);
  cuad([D[0], YR, D[1]], [A[0], YR, A[1]], [B[0], YR, B[1]], [C[0], YR, C[1]], 'concreto', 0x8b8982);
  // left party-wall parapet
  caja(0.1, 0.4, YR, YP, 0.7, 11.4, 'ladrillo', BR);
  // stair / lift housing, set back from the street
  caja(10, 14.5, YR, 20.5, 11, 15, 'ladrillo', BR);
  techo(10, 14.5, 11, 15, 20.52, 'concreto', 0x7d7b75);
  ventana('frente', 11.6, 12.6, YR + 0.05, 20.3, 11, {vidrio: GL, marco: DK});
  // antennas by the right-hand facade
  caja(26.7, 27.3, YR, 19.3, 7.2, 8.6, 'metal', 0x8f9294);
  caja(26.95, 27.13, 19.3, 20.9, 7.35, 7.53, 'metal', 0xb9bcbc);
  caja(26.95, 27.09, 19.3, 20.4, 7.9, 8.04, 'metal', 0xb9bcbc);
  caja(26.95, 27.07, 19.3, 20.65, 8.3, 8.42, 'metal', 0xa5a8a8);
  caja(26.98, 27.04, 19.9, 19.98, 7.4, 8.4, 'metal', 0x8f9294);
}
