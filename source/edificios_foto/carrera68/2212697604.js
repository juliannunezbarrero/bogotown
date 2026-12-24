export const medidas = { ancho: 116.8, fondo: 61.3, alto: 26 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa65a3e, LAD2 = 0x96503a, LADO = 0x874632, CON = 0xb5afa3, CUB = 0x8d8a84;
  const VID = 0x3d5560, VIDC = 0x7f9c9c, OSC = 0x2a363d, MET = 0xb9c2bf, MARCO = 0x4a4d4e, BLA = 0xd3d5d3;

  // ---------- helpers for oblique geometry ----------
  // A->B runs left to right as seen from outside; o = distance outward
  const cara = (A, B) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L, p: (s, y, o) => [A[0] + ux * s + uz * o, y, A[1] + uz * s - ux * o] };
  };
  const plano = (f, s0, s1, y0, y1, o, mat, col) =>
    cuad(f.p(s0, y0, o), f.p(s1, y0, o), f.p(s1, y1, o), f.p(s0, y1, o), mat, col);
  const tapa = (pts, y, mat, col) => {
    const q = pts.map(p => [p[0], y, p[1]]);
    for (let i = 1; i < q.length - 2; i += 2) cuad(q[0], q[i], q[i + 1], q[i + 2], mat, col);
  };
  // prism with parapet and coping (even number of points)
  const prisma = (pts, h, mat, col, remate) => {
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const f = cara(pts[i], pts[(i + 1) % n]);
      plano(f, 0, f.L, 0, h, 0, mat, col);
      if (remate) {
        plano(f, 0, f.L, h - 0.22, h, 0.04, 'concreto', remate);
        cuad(f.p(0, h, 0.04), f.p(f.L, h, 0.04), f.p(f.L, h, -0.28), f.p(0, h, -0.28), 'concreto', remate);
      }
    }
    tapa(pts, h - 0.4, 'concreto', CUB);
  };
  // box aligned to an oblique face
  const obox = (f, s0, s1, y0, y1, o0, o1, mat, col) => {
    plano(f, s0, s1, y0, y1, o1, mat, col);
    plano(f, s0, s1, y0, y1, o0, mat, col);
    for (const s of [s0, s1])
      cuad(f.p(s, y0, o0), f.p(s, y0, o1), f.p(s, y1, o1), f.p(s, y1, o0), mat, col);
    for (const y of [y0, y1])
      cuad(f.p(s0, y, o0), f.p(s1, y, o0), f.p(s1, y, o1), f.p(s0, y, o1), mat, col);
  };
  const vent = (f, s0, s1, y0, y1, nx, ny, o, vid, marco) => {
    plano(f, s0, s1, y0, y1, o + 0.03, 'vidrio', vid);
    const g = 0.05;
    for (let i = 0; i <= nx; i++) {
      const s = s0 + (s1 - s0) * i / nx;
      plano(f, Math.max(s0, s - g), Math.min(s1, s + g), y0, y1, o + 0.07, 'metal', marco);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      plano(f, s0, s1, Math.max(y0, y - g), Math.min(y1, y + g), o + 0.08, 'metal', marco);
    }
  };
  const cilindro = (cx, cz, r, h, col) => {
    const pts = [];
    for (let i = 0; i < 20; i++) {
      const a = i * Math.PI / 10;
      pts.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]);
    }
    prisma(pts, h, 'ladrillo', col, LADO);
    return pts;
  };

  // ---------- 1. low left wing with louvred brick boxes ----------
  prisma([[1.7, 17.5], [24.3, 12.5], [24.3, 52], [4.1, 60.9]], 8.2, 'ladrillo', LAD, LADO);
  prisma([[24.3, 12.5], [38, 9.5], [38, 48.2], [24.3, 52]], 8.2, 'ladrillo', LAD, LADO);
  const fL = cara([1.7, 17.5], [38, 9.5]);
  for (let i = 0; i < 4; i++) {
    const s = 0.8 + i * 9.1;
    obox(fL, s, s + 6.6, 3.5, 7.7, 0, 1.4, 'ladrillo', i % 2 ? LAD2 : LAD);
    // louvre panel
    plano(fL, s + 1.3, s + 5.3, 4.2, 7.4, 1.44, 'metal', 0x77766c);
    for (let k = 0; k < 9; k++)
      plano(fL, s + 1.3, s + 5.3, 4.25 + k * 0.35, 4.46 + k * 0.35, 1.5, 'metal', 0xaaa798);
    plano(fL, s + 3.24, s + 3.36, 4.2, 7.4, 1.53, 'metal', 0x77766c);
    // ground floor and recessed slot
    vent(fL, s + 0.8, s + 5.8, 1.0, 2.7, 5, 1, 0, VID, MARCO);
    if (i < 3) vent(fL, s + 7.1, s + 8.6, 0.2, 2.7, 2, 1, 0, OSC, MARCO);
  }
  plano(fL, 0, fL.L, 3.15, 3.45, 0.05, 'concreto', CON);
  caja(6, 13, 7.6, 9.6, 24, 34, 'ladrillo', LAD);
  caja(17, 25, 7.6, 10.2, 18, 29, 'ladrillo', LAD2);
  caja(30, 37, 7.6, 10.4, 15, 26, 'ladrillo', LAD);
  for (let i = 0; i < 4; i++) caja(9 + i * 7, 12 + i * 7, 7.6, 8.7, 39, 43, 'metal', 0xa9adab);

  const fIz = cara([4.1, 60.9], [1.7, 17.5]);
  for (let i = 0; i < 7; i++) {
    vent(fIz, 2 + i * 6, 5.6 + i * 6, 1.0, 2.7, 3, 1, 0, VID, MARCO);
    vent(fIz, 2 + i * 6, 5.6 + i * 6, 4.8, 6.6, 3, 1, 0, VID, MARCO);
  }

  // ---------- 2. brick tower with vertical glass slot ----------
  prisma([[38, 8], [47, 6], [47, 21], [38, 21]], 14.6, 'ladrillo', LAD, LADO);
  prisma([[38, 21], [47, 21], [47, 45.9], [38, 48.2]], 11, 'ladrillo', LAD2, LADO);
  const fT = cara([38, 8], [47, 6]);
  vent(fT, 0.9, 2.9, 0.2, 13.6, 2, 9, 0, OSC, MARCO);
  for (const y of [3.4, 6.9, 10.4]) plano(fT, 0.9, 2.9, y, y + 0.4, 0.1, 'concreto', CON);
  for (const y of [4.6, 8.1, 11.6]) vent(fT, 5.2, 6.2, y, y + 1.0, 1, 1, 0, OSC, MARCO);
  ventana('der', 11, 18, 13.2, 14.0, 47, { vidrio: VID, marco: MARCO, nx: 5 });
  ventana('izq', 11, 19, 10.4, 12.2, 38, { vidrio: VID, marco: MARCO, nx: 5 });

  // ---------- 3. central wing with ribbon windows ----------
  prisma([[47, 9], [62, 5], [69.5, 23], [71, 32.5], [59.4, 42.6], [47, 45.9]], 13, 'ladrillo', LAD, LADO);
  const fM = cara([47, 9], [62, 5]);
  obox(fM, 0.3, 14.6, 0, 5.4, 0, 1.4, 'concreto', CON);
  vent(fM, 0.9, 9.2, 0.3, 3.4, 6, 2, 1.4, OSC, MARCO);
  obox(fM, 9.8, 14.4, 0, 4.6, 1.4, 1.6, 'ladrillo', LAD2);
  // sloping skylight
  cuad(fM.p(0.3, 5.45, 1.4), fM.p(14.6, 5.45, 1.4), fM.p(14.6, 7.1, 0), fM.p(0.3, 7.1, 0), 'vidrio', VIDC);
  for (let i = 0; i <= 11; i++) {
    const s = 0.3 + i * 1.29;
    cuad(fM.p(s, 5.5, 1.4), fM.p(s + 0.1, 5.5, 1.4), fM.p(s + 0.1, 7.15, 0), fM.p(s, 7.15, 0), 'metal', MET);
  }
  plano(fM, 0.2, 15.2, 7.2, 8.0, 0.06, 'concreto', CON);
  vent(fM, 0.6, 14.8, 8.1, 9.5, 11, 1, 0, VID, MARCO);
  vent(fM, 0.6, 14.8, 10.7, 12.2, 11, 2, 0, VID, MARCO);
  const fR = cara([62, 5], [69.5, 23]);
  vent(fR, 0.8, 18.8, 7.3, 8.8, 14, 1, 0, VID, MARCO);
  vent(fR, 0.8, 18.8, 10.4, 12.1, 14, 2, 0, VID, MARCO);
  plano(fR, 0.5, 19.1, 6.9, 7.25, 0.07, 'concreto', CON);
  plano(fR, 0.5, 19.1, 10.0, 10.35, 0.07, 'concreto', CON);
  caja(52, 60, 12.4, 14.6, 17, 25, 'ladrillo', LAD2);
  caja(51, 57, 12.4, 13.8, 31, 37, 'metal', 0xa9adab);
  // three flagpoles
  for (let i = 0; i < 3; i++) caja(61 + i * 1.3, 61.08 + i * 1.3, 12.4, 17, 9 + i * 2.6, 9.08 + i * 2.6, 'metal', 0x4b4b4b);

  // ---------- 4. entrance hall with sign ----------
  prisma([[62, 3.7], [72, 3.1], [76.6, 14.2], [69.5, 22.7]], 6.5, 'concreto', CON, BLA);
  caja(64, 71.6, 0, 7.5, 3.3, 9, 'ladrillo', LAD);
  caja(63.95, 71.65, 7.5, 7.65, 3.27, 9.05, 'concreto', LADO);
  ventana('frente', 62.3, 63.8, 0.4, 4.4, 3.52, { vidrio: OSC, marco: MARCO, nx: 2, ny: 3 });
  const fE = cara([72, 3.1], [76.6, 14.2]);
  vent(fE, 0.3, 11.8, 0.6, 4.5, 9, 3, 0, OSC, MARCO);
  obox(fE, 0, 12, 4.5, 6.9, -0.6, 0.6, 'metal', BLA);
  // shallow gable over the fascia
  cuad(fE.p(0, 6.9, 0.6), fE.p(12, 6.9, 0.6), fE.p(7.5, 7.6, 0.6), fE.p(4.5, 7.6, 0.6), 'metal', BLA);
  cuad(fE.p(4.5, 7.6, 0.6), fE.p(7.5, 7.6, 0.6), fE.p(7.5, 6.5, -3.5), fE.p(4.5, 6.5, -3.5), 'metal', BLA);
  // brick portal, doors, steps
  obox(fE, 4.0, 5.0, 0, 3.0, 0, 0.55, 'ladrillo', LAD);
  obox(fE, 9.0, 10.0, 0, 3.0, 0, 0.55, 'ladrillo', LAD);
  obox(fE, 4.0, 10.0, 2.5, 3.3, 0, 0.6, 'ladrillo', LAD2);
  vent(fE, 5.0, 9.0, 0.6, 2.5, 4, 1, 0.1, VID, MET);
  obox(fE, 0.2, 11.8, 0, 0.3, 0, 0.85, 'concreto', 0xa5786a);
  obox(fE, 0.2, 11.8, 0.3, 0.6, 0, 0.5, 'concreto', 0xa5786a);
  // logo: orange petals
  const NAR = 0xe2562b;
  for (let i = 0; i < 5; i++) {
    const a = Math.PI / 2 + i * Math.PI * 2 / 5, c = Math.cos(a), s = Math.sin(a);
    const q = (r, t) => fE.p(3.5 + c * r - s * t, 5.75 + s * r + c * t, 0.65);
    cuad(q(0.1, 0), q(0.45, 0.25), q(0.8, 0), q(0.45, -0.25), 'liso', NAR);
  }
  // lettering "compensar"
  const LET = [
    ['###', '#..', '#..', '#..', '###'],
    ['###', '#.#', '#.#', '#.#', '###'],
    ['#####', '#.#.#', '#.#.#', '#.#.#', '#.#.#'],
    ['###', '#.#', '#.#', '#.#', '###', '#..', '#..'],
    ['###', '#.#', '###', '#..', '###'],
    ['###', '#.#', '#.#', '#.#', '#.#'],
    ['###', '#..', '###', '..#', '###'],
    ['###', '..#', '###', '#.#', '###'],
    ['###', '#..', '#..', '#..', '#..']
  ];
  const u = 0.17;
  let sx = 4.6;
  for (const l of LET) {
    l.forEach((fila, r) => {
      let k = 0;
      while (k < fila.length) {
        if (fila[k] !== '#') { k++; continue; }
        let e = k;
        while (e < fila.length && fila[e] === '#') e++;
        plano(fE, sx + k * u, sx + e * u, 6.15 - (r + 1) * u, 6.15 - r * u, 0.65, 'liso', 0x3a3c40);
        k = e;
      }
    });
    sx += (l[0].length + 1) * u;
  }

  // ---------- 5. link between entrance and glass block ----------
  prisma([[69.5, 22.7], [76.6, 14.6], [78.2, 14.95], [81, 32], [75, 32.8], [71.2, 32.4]], 13.4, 'ladrillo', LAD, LADO);
  const fC = cara([69.5, 22.7], [76.6, 14.6]);
  vent(fC, 0.5, 10.3, 7.2, 9.2, 7, 2, 0, VID, MARCO);
  plano(fC, 0.3, 10.5, 9.3, 10.2, 0.06, 'concreto', CON);
  vent(fC, 0.5, 10.3, 10.3, 12.6, 7, 2, 0, VID, MARCO);
  cilindro(77.2, 21, 3.3, 16.6, LAD);
  ventana('frente', 76.4, 78, 14.6, 15.7, 17.72, { vidrio: OSC, marco: MARCO, nx: 2 });

  // ---------- 6. glass block with horizontal sunscreen ----------
  const G0 = [78, 14.95], G1 = [100.2, 10.8], G2 = [103.4, 28], G3 = [81.2, 32];
  prisma([G0, G1, G2, G3], 15, 'concreto', 0x8f9896, MET);
  const fG = cara(G0, G1), fGd = cara(G1, G2), NB = 16, AP = 3.55;
  const paneles = [[2, 2], [3, 2], [5, 1], [9, 1], [10, 1], [13, 0], [14, 0], [7, 3], [12, 2], [1, 0], [6, 0], [11, 3], [15, 1], [4, 0]];
  for (let j = 0; j < 4; j++) {
    const y = 0.7 + j * AP;
    plano(fG, 0, fG.L, y, y + 2.95, 0.03, 'vidrio', j % 2 ? 0x4c666a : 0x435d64);
    plano(fG, 0, fG.L, y + 2.95, y + AP, 0.05, 'liso', 0x87958f);
    plano(fGd, 0, 2.1, y, y + 2.95, 0.03, 'vidrio', 0x4c666a);
    plano(fGd, 0, 2.1, y + 2.95, y + AP, 0.05, 'liso', 0x87958f);
    // sunscreen slats
    for (let k = 0; k < 7; k++) {
      const yy = y + 0.2 + k * 0.5;
      plano(fG, 0, fG.L, yy, yy + 0.09, 0.55, 'metal', MET);
      if (k % 2 === 0) plano(fGd, 0, 2.1, yy, yy + 0.09, 0.45, 'metal', MET);
    }
    // maintenance ledge joining screen and facade
    cuad(fG.p(0, y + 3.2, 0), fG.p(fG.L, y + 3.2, 0), fG.p(fG.L, y + 3.2, 0.58), fG.p(0, y + 3.2, 0.58), 'metal', 0x8a9491);
  }
  for (const [i, j] of paneles) {
    const w = fG.L / NB, y = 0.7 + j * AP;
    plano(fG, i * w + 0.06, (i + 1) * w - 0.06, y + 0.9, y + 2.8, 0.09, 'liso', 0xa9bab4);
  }
  for (let i = 0; i <= NB; i++) {
    const s = Math.min(fG.L - 0.08, i * fG.L / NB);
    plano(fG, s, s + 0.08, 0.7, 14.9, 0.12, 'metal', 0x6d7775);
    if (i % 2 === 0) {
      cuad(fG.p(s, 0, 0), fG.p(s, 0, 0.6), fG.p(s, 15, 0.6), fG.p(s, 15, 0), 'metal', MET);
      plano(fG, s, s + 0.08, 0, 15, 0.6, 'metal', MET);
    }
  }
  for (const s of [0, 1, 2.1])
    cuad(fGd.p(s, 0, 0), fGd.p(s, 0, 0.5), fGd.p(s, 15, 0.5), fGd.p(s, 15, 0), 'metal', MET);
  cuad(fG.p(0, 15, 0), fG.p(fG.L, 15, 0), fG.p(fG.L, 15, 0.62), fG.p(0, 15, 0.62), 'metal', MET);
  caja(84, 91, 14.4, 16, 20, 26, 'metal', 0xa4a9a7);

  // ---------- 7. brick shafts at the right corner ----------
  prisma([[97, 13.1], [105.8, 13.2], [105.8, 30], [97, 30]], 17.2, 'ladrillo', LAD, LADO);
  cilindro(96.6, 17.4, 3.6, 19, LAD);
  ventana('frente', 95.7, 97.5, 17.2, 18.2, 13.82, { vidrio: OSC, marco: MARCO, nx: 2 });
  // glazed stair between the towers
  caja(105.8, 109, 0, 16.4, 17.4, 30, 'concreto', 0x7e7d76);
  for (let j = 0; j < 4; j++)
    ventana('frente', 105.95, 108.9, 0.4 + j * 4, 3.9 + j * 4, 17.4, { vidrio: VID, marco: 0x5d5a50, nx: 3, ny: 3 });
  caja(105.8, 109.1, 16.4, 16.6, 17.2, 30, 'metal', 0x5d5a50);
  // round stair tower + tall core
  cilindro(110, 20, 2.95, 18, LAD2);
  for (const y of [4.6, 8.4, 12.2, 15.8])
    ventana('frente', 109.1, 110.9, y, y + 1.2, 17.15, { vidrio: VID, marco: MARCO, nx: 3 });
  caja(106.6, 113.4, 0, 21.6, 21.5, 28.5, 'ladrillo', LAD);
  caja(106.55, 113.45, 21.6, 21.8, 21.45, 28.55, 'concreto', LADO);
  ventana('frente', 110.8, 112.2, 19.6, 20.8, 21.5, { vidrio: OSC, marco: MARCO });
  ventana('der', 23.5, 25, 19.4, 20.6, 113.4, { vidrio: OSC, marco: MARCO });
  // antennas
  caja(107.4, 107.55, 21.8, 26, 22.6, 22.75, 'metal', 0x777777);
  caja(110.4, 110.5, 21.8, 25.8, 24, 24.1, 'metal', 0x777777);
  caja(107.1, 107.4, 23.2, 25, 22.5, 22.8, 'metal', 0xd0d2d2);
  caja(107.55, 107.85, 23.2, 25, 22.5, 22.8, 'metal', 0xd0d2d2);
  caja(107.3, 107.65, 23.4, 24.8, 22.75, 23.0, 'metal', 0xc4c7c7);

  // ---------- 8. right rear wing ----------
  const W0 = [104, 28.4], W1 = [114.3, 28.4], W2 = [116.3, 41.3], W3 = [104.4, 51.7];
  prisma([W0, W1, W2, W3], 14.6, 'ladrillo', LAD, LADO);
  const fW = cara(W1, W2);
  for (let j = 0; j < 4; j++) {
    const y = 1.0 + j * 3.55;
    vent(fW, 0.6, 5.2, y, y + 1.7, 4, 1, 0, OSC, MARCO);
    plano(fW, 0.4, 5.4, y - 0.3, y - 0.05, 0.06, 'concreto', CON);
  }
  caja(109.5, 115.3, 0, 20, 34.2, 41, 'ladrillo', LAD2);
  caja(109.45, 115.35, 20, 20.2, 34.15, 41.05, 'concreto', LADO);
  ventana('frente', 112.8, 113.9, 18, 19.1, 34.2, { vidrio: OSC, marco: MARCO });
  ventana('der', 36.5, 38, 17.6, 18.8, 115.3, { vidrio: OSC, marco: MARCO });
  const fWb = cara(W2, W3);
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 3; i++)
      vent(fWb, 1.4 + i * 4.8, 4.8 + i * 4.8, 1.0 + j * 3.55, 2.7 + j * 3.55, 3, 1, 0, VID, MARCO);

  // ---------- 9. rear blocks ----------
  const B2 = [104.2, 51.9], B3 = [83.1, 52.3];
  prisma([[81, 30], [104.2, 27.5], B2, B3], 13, 'ladrillo', LAD2, LADO);
  const fB = cara(B2, B3);
  for (let j = 0; j < 3; j++) {
    vent(fB, 0.8, 20.2, 1.2 + j * 4, 3.1 + j * 4, 14, 1, 0, VID, MARCO);
    plano(fB, 0.6, 20.4, 0.85 + j * 4, 1.15 + j * 4, 0.06, 'concreto', CON);
  }
  caja(87, 95, 12.4, 15, 36, 44, 'ladrillo', LAD);
  caja(98, 101.5, 12.4, 14, 38, 45, 'metal', 0xa9adab);

  const S1 = [82.7, 52.5], S2 = [77.3, 60.7], S3 = [72.1, 33];
  prisma([S3, [81, 32], S1, S2], 11, 'ladrillo', LAD, LADO);
  const fS = cara(S2, S3);
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 5; i++)
      vent(fS, 1.6 + i * 5.3, 5.2 + i * 5.3, 1.0 + j * 3.4, 2.7 + j * 3.4, 3, 1, 0, VID, MARCO);
  const fSb = cara(S1, S2);
  for (let j = 0; j < 3; j++) vent(fSb, 1.5, 8.2, 1.0 + j * 3.4, 2.7 + j * 3.4, 5, 1, 0, VID, MARCO);

  // rear facades of the central and left wings
  const fMb = cara([71, 32.5], [59.4, 42.6]);
  const fMc = cara([59.4, 42.6], [47, 45.9]);
  for (let j = 0; j < 3; j++) {
    const y = 1.2 + j * 4;
    vent(fMb, 1.2, 14, y, y + 1.8, 9, 1, 0, VID, MARCO);
    vent(fMc, 0.8, 12, y, y + 1.8, 8, 1, 0, VID, MARCO);
  }
  const fLb = cara([47, 45.9], [24.3, 52]);
  const fLc = cara([24.3, 52], [4.1, 60.9]);
  for (let j = 0; j < 2; j++) {
    for (let i = 0; i < 4; i++) {
      vent(fLb, 1.4 + i * 5.7, 4.8 + i * 5.7, 1.0 + j * 3.8, 2.7 + j * 3.8, 3, 1, 0, VID, MARCO);
      vent(fLc, 1.4 + i * 5.3, 4.6 + i * 5.3, 1.0 + j * 3.8, 2.7 + j * 3.8, 3, 1, 0, VID, MARCO);
    }
  }
}
