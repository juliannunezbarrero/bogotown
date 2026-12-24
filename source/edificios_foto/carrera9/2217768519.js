export const medidas = { ancho: 51.0, fondo: 49.9, alto: 22.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa9644a, BRICK2 = 0x96553f, CREMA = 0xc6c1b2, BLANCO = 0xdedcd5, BEIGE = 0xbdb7a3;
  const NEGRO = 0x25282a, ALU = 0xc6c9c9, OSCURO = 0x4a4c4d, CUBIERTA = 0x8d8880;
  const VID = [0x8d9aa3, 0xb9bfbf, 0x75848f, 0xa7b0b3, 0xc4c7c2];
  const YB = 2.5, YT = 19.7, YR = 19.1, H = 2.5, N = 6, SILL = 4.65;

  // Lot outline, each edge running left to right as seen from outside
  const V = [[8.2,0],[27.8,8.1],[27.2,17.9],[23.1,19.5],[24.5,40.5],[51,40.8],[51,48.6],[24.5,48],
             [24.5,49.7],[3.3,49.5],[0,40.3],[8.7,41.8],[4.2,36.9],[4.6,16.7],[10.2,9.2],[0.8,5.1]];
  const nv = V.length;
  const D = [0.7,0.7,0.7,0.7,0.7,0.7,0,0,0,0,0,0,0,0,0,0.7]; // ground floor setback per edge

  const muro = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L, ux, uz, a,
      q: (s, o) => [a[0] + ux * s + uz * o, a[1] + uz * s - ux * o],
      p: (s, o, y) => [a[0] + ux * s + uz * o, y, a[1] + uz * s - ux * o] };
  };
  const W = V.map((v, i) => muro(v, V[(i + 1) % nv]));

  // Vertical quad between two plan points, and horizontal quad from four plan points
  const vert = (a, b, y0, y1, m, c) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  const horiz = (a, b, c, d, y, m, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], m, col);
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

  const win = (w, s0, s1, y0, y1, o, vid, n, marco) => {
    vert(w.q(s0, o + 0.04), w.q(s1, o + 0.04), y0, y1, 'metal', marco);
    const g = 0.06, pw = (s1 - s0 - g * (n + 1)) / n;
    for (let i = 0; i < n; i++) {
      const a = s0 + g + i * (pw + g);
      vert(w.q(a, o + 0.08), w.q(a + pw, o + 0.08), y0 + g, y1 - g, 'vidrio', vid);
    }
  };

  const rail = (a, b, y, alto, n) => {
    vert(a, b, y + alto - 0.05, y + alto, 'metal', NEGRO);
    vert(a, b, y + 0.06, y + 0.1, 'metal', NEGRO);
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz), h = 0.015 / L;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      vert(lerp(a, b, t - h), lerp(a, b, t + h), y, y + alto - 0.03, 'metal', NEGRO);
    }
  };

  // ---------- Recessed ground floor ----------
  const B = V.map((v, i) => {
    const j = (i + nv - 1) % nv, w1 = W[j], w2 = W[i];
    const p1 = w1.q(0, -D[j]), p2 = w2.q(0, -D[i]);
    const den = w1.ux * w2.uz - w1.uz * w2.ux;
    const t = ((p2[0] - p1[0]) * w2.uz - (p2[1] - p1[1]) * w2.ux) / den;
    return [p1[0] + w1.ux * t, p1[1] + w1.uz * t];
  });
  const BW = B.map((v, i) => muro(v, B[(i + 1) % nv]));
  for (let i = 0; i < nv; i++) {
    const k = (i + 1) % nv;
    vert(B[i], B[k], 0, YB, 'ladrillo', i === 14 ? BEIGE : BRICK2);
    if (i > 0 && D[i] > 0) horiz(V[i], V[k], B[k], B[i], YB, 'concreto', 0x6f625a);
  }

  // ---------- Upper walls, except the main facade ----------
  for (let i = 1; i < nv; i++) {
    const beige = i === 14 || i === 10;
    vert(V[i], V[(i + 1) % nv], YB, YT, beige ? 'concreto' : 'ladrillo', beige ? BEIGE : BRICK);
  }

  // ---------- Main facade ----------
  const F = W[0], L = F.L, S1 = 7.1, S2 = 10, S3 = 15.4, S4 = 17.6, R = -0.3, RB = -1.8;
  const tramo = (s0, s1, o) => vert(F.q(s0, o), F.q(s1, o), YB, YT, 'ladrillo', BRICK);
  tramo(0, S1, 0);
  tramo(S1, S2, R);
  tramo(S3, S4, R);
  tramo(S4, L, 0);
  vert(F.q(S1, 0), F.q(S1, R), YB, YT, 'ladrillo', BRICK);
  vert(F.q(S4, R), F.q(S4, 0), YB, YT, 'ladrillo', BRICK);
  vert(F.q(S2, R), F.q(S2, RB), YB, YT, 'ladrillo', BRICK);
  vert(F.q(S3, RB), F.q(S3, R), YB, YT, 'ladrillo', BRICK);
  vert(F.q(S2, RB), F.q(S3, RB), YB, YR, 'liso', BLANCO);
  // Overhang soffit
  horiz(F.q(0, 0), F.q(S1, 0), F.q(S1, -0.7), B[0], YB, 'concreto', 0x6f625a);
  horiz(F.q(S1, R), F.q(S4, R), F.q(S4, -0.7), F.q(S1, -0.7), YB, 'concreto', 0x6f625a);
  horiz(F.q(S4, 0), F.q(L, 0), B[1], F.q(S4, -0.7), YB, 'concreto', 0x6f625a);

  // Front windows, with glazed corners at both ends
  const cols = [[0.02, 1.5, 0], [5.3, 6.7, 0], [7.5, 8.9, R], [16.0, 17.3, R], [17.95, 19.25, 0], [L - 1.4, L - 0.02, 0]];
  for (let i = 0; i < N; i++) {
    const y = SILL + H * i;
    cols.forEach((c, j) => {
      const claro = i === 2 || i === 3 ? 0xe6e7e5 : ALU;
      win(F, c[0], c[1], y, y + 1.35, c[2], VID[(i * 2 + j * 3) % 5], 2, claro);
      vert(F.q(c[0], c[2] + 0.1), F.q(c[1], c[2] + 0.1), y - 0.06, y, 'metal', OSCURO);
      horiz(F.q(c[0], c[2] + 0.1), F.q(c[1], c[2] + 0.1), F.q(c[1], c[2]), F.q(c[0], c[2]), y, 'metal', OSCURO);
    });
    win(W[15], W[15].L - 1.1, W[15].L - 0.02, y, y + 1.35, 0, VID[(i * 2) % 5], 1, ALU);
    win(W[1], 0.02, 1.1, y, y + 1.35, 0, VID[(i * 2 + 1) % 5], 1, ALU);
  }

  // Curved balconies: six storeys plus the roof terrace
  const SEG = 8, arco = [], fondoB = [];
  for (let i = 0; i <= SEG; i++) {
    const t = i / SEG, s = S2 + (S3 - S2) * t;
    arco.push(F.q(s, R + 1.2 * Math.sin(Math.PI * t)));
    fondoB.push(F.q(s, RB));
  }
  const SM = 12.95;
  for (let k = 0; k <= N; k++) {
    const top = 4.2 + H * k, bot = k === 0 ? YB : top - 0.68, piso = top - 0.5;
    for (let i = 0; i < SEG; i++) {
      vert(arco[i], arco[i + 1], bot, top, 'concreto', CREMA);
      horiz(arco[i], arco[i + 1], fondoB[i + 1], fondoB[i], bot, 'concreto', 0xb5b1a5);
      horiz(arco[i], arco[i + 1], fondoB[i + 1], fondoB[i], piso, 'concreto', 0xa39e92);
      rail(arco[i], arco[i + 1], top, 0.65, 4);
    }
    if (k < N) {
      const techoB = top + H - 0.68;
      vert(F.q(SM, RB), F.q(SM, 0.35), piso, techoB, 'liso', BLANCO);
      vert(F.q(SM + 0.14, RB), F.q(SM + 0.14, 0.35), piso, techoB, 'liso', BLANCO);
      vert(F.q(SM, 0.35), F.q(SM + 0.14, 0.35), piso, techoB, 'liso', BLANCO);
      win(F, S2 + 0.1, SM - 0.25, piso, piso + 2.1, RB, VID[(k * 3 + 2) % 5], 3, 0xe0e2e1);
      win(F, SM + 0.3, S3 - 0.15, piso, piso + 2.1, RB, VID[(k * 2) % 5], 2, 0xe0e2e1);
    }
  }

  // ---------- Straight balconies on the other facades ----------
  const balcon = (w, s0, s1) => {
    const a0 = w.q(s0, 0), a = w.q(s0, 1), b = w.q(s1, 1), b0 = w.q(s1, 0);
    const n = Math.round((s1 - s0) / 0.25);
    for (let k = 0; k < N; k++) {
      const top = 4.2 + H * k, bot = k === 0 ? YB : top - 0.68, piso = top - 0.5;
      vert(a0, a, bot, top, 'concreto', CREMA);
      vert(a, b, bot, top, 'concreto', CREMA);
      vert(b, b0, bot, top, 'concreto', CREMA);
      horiz(a, b, b0, a0, bot, 'concreto', 0xb5b1a5);
      horiz(a, b, b0, a0, piso, 'concreto', 0xa39e92);
      rail(a0, a, top, 0.65, 4);
      rail(a, b, top, 0.65, n);
      rail(b, b0, top, 0.65, 4);
      win(w, s0 + 0.25, s1 - 0.25, piso, piso + 2.0, 0, VID[(k * 3 + 1) % 5], 3, 0xe0e2e1);
    }
  };
  balcon(W[15], 1.0, 4.0);
  balcon(W[1], 5.5, 8.5);
  balcon(W[3], 8.5, 11.8);
  balcon(W[4], 6.0, 9.3);

  // ---------- Windows on the side and rear facades ----------
  const otras = [
    [2, [1.5]],
    [3, [2, 5.5, 14, 17.5]],
    [4, [2.5, 12, 16, 22.5]],
    [6, [2.5, 7.5, 12.5, 17.5, 22.5]],
    [8, [2.5, 7.5, 12.5, 17.0]],
    [12, [2, 6, 12.5, 16.5]],
    [13, [4]]
  ];
  otras.forEach((e, j) => {
    e[1].forEach((s, c) => {
      for (let i = 0; i < N; i++) {
        const y = SILL + H * i;
        win(W[e[0]], s, s + 1.4, y, y + 1.35, 0, VID[(i * 2 + c * 3 + j) % 5], 2, ALU);
      }
    });
  });

  // Ground floor openings
  win(BW[15], 1.2, 2.0, 1.3, 2.05, 0, 0x39424a, 2, 0xd0d0cc);
  win(BW[1], 3.0, 3.8, 1.3, 2.05, 0, 0x39424a, 2, 0xd0d0cc);
  win(BW[3], 9.0, 11.2, 0.05, 2.3, 0, 0x56646c, 2, OSCURO);
  win(BW[4], 12.0, 13.6, 0.05, 2.3, 0, 0x56646c, 2, OSCURO);

  // ---------- Roof ----------
  const I2 = F.q(0, R), H2 = F.q(L, R);
  const T = (a, b, c, d) => horiz(a, b, c, d, YR, 'concreto', CUBIERTA);
  T(F.q(0, 0), F.q(S1, 0), F.q(S1, R), I2);
  T(F.q(S4, 0), F.q(L, 0), H2, F.q(S4, R));
  T(V[15], V[0], I2, V[14]);
  T(I2, H2, V[2], V[14]);
  T(H2, V[1], lerp(V[1], V[2], 0.5), V[2]);
  T(V[14], V[2], V[3], V[13]);
  T(V[13], V[3], V[4], V[12]);
  T(V[12], lerp(V[12], V[4], 0.5), V[4], V[11]);
  T(V[10], V[11], V[8], V[9]);
  T(V[11], V[4], lerp(V[4], V[8], 0.5), V[8]);
  T(V[4], V[5], V[6], V[7]);

  // Pale coping strip just below the top of the parapets
  for (let i = 1; i < nv; i++) {
    vert(W[i].q(0, 0.03), W[i].q(W[i].L, 0.03), YT - 0.1, YT, 'concreto', 0x8a5a48);
  }
  [[0, S1, 0], [S1, S2, R], [S3, S4, R], [S4, L, 0]].forEach(t =>
    vert(F.q(t[0], t[2] + 0.03), F.q(t[1], t[2] + 0.03), YT - 0.1, YT, 'concreto', 0x8a5a48));

  // Stair and lift heads, chimneys
  caja(11, 17.5, YR - 0.1, 21.8, 22, 29, 'ladrillo', BRICK);
  caja(10.9, 17.6, 21.8, 22.0, 21.9, 29.1, 'concreto', CREMA);
  caja(17.2, 19.4, YR - 0.1, 21.5, 9.2, 11.2, 'ladrillo', BRICK);
  caja(30, 36, YR - 0.1, 21.5, 42.2, 46.8, 'ladrillo', BRICK);
  caja(29.9, 36.1, 21.5, 21.7, 42.1, 46.9, 'concreto', CREMA);
  caja(8.5, 9.5, YR - 0.1, 20.8, 32, 33, 'ladrillo', BRICK2);
  caja(45, 46, YR - 0.1, 20.8, 44, 45, 'ladrillo', BRICK2);
  ventana('frente', 13, 15.4, 20.2, 21.3, 22, { vidrio: 0x8d9aa3, marco: ALU, nx: 2 });
}
