export const medidas = { ancho: 38.9, fondo: 51.8, alto: 11.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9c999, ROJO = 0xa6523a, MARCO = 0x2b2825, GRIS = 0x8d8a83, REMATE = 0xb9ad88, MANCHA = 0xa39a82;
  const VID = [0x39424a, 0x8f979d, 0x2c3238, 0x6d767e];
  const H = 11, HR = 10.6, HC = 11.7, PISO = 2.6;

  // outline, going left to right as seen from outside
  const P0 = [0.5, 5.4], P1 = [2.3, 4.8], Q2 = [5.8, 6.9], C1 = [5.9, 8.7], C2 = [7.9, 8.7],
    B0 = [8.0, 8.0], B1 = [7.02, 4.9], G = [6.5, 3.25], R = [15.1, 0.13], E = [20.4, 5.8],
    N1 = [13.8, 25], S = [19.7, 34.3], S2 = [13.3, 33.4], S3 = [14, 44.3], D1 = [38.7, 44.7],
    D2 = [38.4, 51.6], BL = [0.8, 51.6], M2 = [6.5, 34.6], M1 = [6.9, 26.5], K = [7.2, 12.9], W = [0.45, 13.6];

  const largo = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const punto = (A, B, s, y, off) => {
    const L = largo(A, B), dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L;
    return [A[0] + dx * s + dz * off, y, A[1] + dz * s - dx * off];
  };
  const q = (A, B, s0, s1, y0, y1, off, mat, col) =>
    cuad(punto(A, B, s1, y0, off), punto(A, B, s0, y0, off), punto(A, B, s0, y1, off), punto(A, B, s1, y1, off), mat, col);
  const tri = (a, b, c, mat, col) =>
    cuad([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], b, c, a, mat, col);
  const en = (p, y) => [p[0], y, p[1]];

  let cuenta = 0;
  const vent = (A, B, s0, s1, y0, y1, nx, base) => {
    const m = 0.07;
    q(A, B, s0, s1, y0, y1, base + 0.03, 'metal', MARCO);
    const w = (s1 - s0 - m * (nx + 1)) / nx;
    const col = VID[(cuenta * 7 + (cuenta >> 2)) % 4];
    cuenta++;
    for (let i = 0; i < nx; i++) {
      const a = s0 + m + i * (w + m);
      q(A, B, a, a + w, y0 + m, y1 - m, base + 0.06, 'vidrio', col);
    }
  };
  // red vertical strip with one row of windows per storey
  const zona = (A, B, s0, s1, vs) => {
    q(A, B, s0, s1, 0, 10.2, 0.03, 'liso', ROJO);
    for (let f = 0; f < 4; f++)
      for (const v of vs) vent(A, B, v[0], v[1], 1.0 + f * PISO, 2.38 + f * PISO, v[2], 0.03);
  };
  const chicas = (A, B, s, base, w) => {
    for (let f = 0; f < 4; f++) vent(A, B, s - w / 2, s + w / 2, 1.65 + f * PISO, 2.15 + f * PISO, 1, base);
  };
  // projecting red strip of the blank gables
  const franja = (A, B, s0, s1, top) => {
    const o = 0.12;
    q(A, B, s0, s1, 0, top, o, 'liso', ROJO);
    for (const s of [s0, s1])
      cuad(punto(A, B, s, 0, 0), punto(A, B, s, 0, o), punto(A, B, s, top, o), punto(A, B, s, top, 0), 'liso', 0x8c432f);
    cuad(punto(A, B, s0, top, 0), punto(A, B, s0, top, o), punto(A, B, s1, top, o), punto(A, B, s1, top, 0), 'liso', 0x6d3b2c);
    q(A, B, s0, s1, top - 0.35, top, o + 0.015, 'liso', 0x6f3a2b);
    chicas(A, B, (s0 + s1) / 2, o, 0.55);
  };
  // repeated apartment modules for the long sides
  const modulos = (A, B) => {
    const L = largo(A, B), n = Math.max(1, Math.floor((L - 0.6) / 4.7)), paso = L / n;
    for (let i = 0; i < n; i++) {
      const c = paso * (i + 0.5), a = c - 1.75;
      if (i % 2 === 0) zona(A, B, a, a + 3.5, [[a + 0.2, a + 1.2, 1], [a + 1.5, a + 3.3, 2]]);
      else zona(A, B, a, a + 3.5, [[a + 0.2, a + 2.0, 2], [a + 2.3, a + 3.3, 1]]);
    }
  };

  // solid cores
  caja(8.5, 13.9, 0, 10.5, 9.2, 23.5, 'liso', CREMA);
  caja(14.3, 38.2, 0, 10.5, 45, 51.3, 'liso', CREMA);

  // perimeter walls with coping
  const per = [P0, P1, Q2, C1, C2, B0, B1, G, R, E, N1, S, S2, S3, D1, D2, BL, M2, M1, K, W];
  for (let i = 0; i < per.length; i++) {
    const A = per[i], B = per[(i + 1) % per.length], L = largo(A, B);
    q(A, B, 0, L, 0, H, 0, 'liso', CREMA);
    if (A !== G && A !== W && A !== D1) q(A, B, 0, L, H - 0.1, H, 0.03, 'liso', REMATE);
  }

  // main gable (street)
  const Lg = largo(G, R);
  const cum = [(G[0] + R[0]) / 2, HC, (G[1] + R[1]) / 2];
  tri(en(G, H), en(R, H), cum, 'liso', CREMA);
  franja(G, R, Lg * 0.39, Lg * 0.575, 10.95);
  // weathering and exposed plaster
  q(G, R, 6.3, 8.9, 10.68, 10.88, 0.015, 'concreto', MANCHA);
  q(G, R, 7.85, 8.3, 9.0, 10.68, 0.015, 'concreto', MANCHA);
  q(G, R, 7.2, 7.85, 9.35, 9.6, 0.015, 'concreto', MANCHA);
  q(G, R, 7.4, 7.85, 10.1, 10.25, 0.015, 'concreto', MANCHA);
  q(G, R, 7.95, 8.15, 8.5, 9.0, 0.015, 'concreto', MANCHA);
  q(G, R, 0.1, 3.4, 10.75, 10.95, 0.015, 'liso', 0xb9ac84);
  // floodlight over the lowest small window
  caja(10.25, 10.55, 2.6, 2.75, 1.45, 1.95, 'metal', 0x4a4744);

  // front court: window walls around the recessed stair
  zona(P1, Q2, 0.05, 4.03, [[0.25, 1.6, 1], [1.95, 3.85, 2]]);
  zona(B0, B1, 0.05, 3.2, [[0.2, 1.9, 2], [2.15, 3.0, 1]]);
  pano('frente', 5.95, 7.85, 0, 10.2, 8.67, 'liso', ROJO);
  for (let f = 0; f < 4; f++)
    ventana('frente', 6.05, 7.75, 1.0 + f * PISO, 2.38 + f * PISO, 8.67, { vidrio: VID[(f * 2 + 2) % 4], marco: MARCO, nx: 2 });

  // left gable
  const cumA = [(P0[0] + W[0]) / 2, HC, 9.5];
  tri(en(W, H), en(P0, H), cumA, 'liso', CREMA);
  franja(W, P0, 3.3, 4.9, 10.95);

  // right side of the front block
  zona(R, E, 1.7, 5.2, [[1.95, 2.95, 1], [3.25, 5.0, 2]]);
  zona(R, E, 5.7, 7.5, [[5.85, 7.35, 2]]);
  modulos(E, N1);
  modulos(N1, S);
  modulos(S, S2);
  modulos(S2, S3);
  modulos(S3, D1);
  modulos(D2, BL);
  modulos(M2, M1);
  modulos(M1, K);
  modulos(K, W);

  // rear-left wing seen from the street
  franja(BL, M2, 2.2, 3.8, 10.6);
  zona(BL, M2, 8.6, 11.2, [[8.9, 10.9, 2]]);
  for (let f = 0; f < 4; f++) vent(BL, M2, 12.4, 13.3, 1.2 + f * PISO, 2.15 + f * PISO, 1, 0);
  zona(BL, M2, 14.4, 17.6, [[14.6, 15.5, 1], [15.8, 17.4, 2]]);

  // rear-right gable
  const cumD = [38.55, HC, 48.15];
  tri(en(D1, H), en(D2, H), cumD, 'liso', CREMA);
  franja(D1, D2, 2.7, 4.2, 10.95);

  // flat roofs behind the parapets
  const rq = (a, b, c, d) => cuad(en(d, HR), en(c, HR), en(b, HR), en(a, HR), 'concreto', GRIS);
  const rt = (a, b, c) => tri(en(c, HR), en(b, HR), en(a, HR), 'concreto', GRIS);
  rq(P0, P1, Q2, W);
  rt(W, Q2, C1);
  rt(W, C1, K);
  rt(C1, C2, K);
  rq(K, C2, E, N1);
  rq(G, R, E, B0);
  rt(C2, B0, E);
  rt(K, N1, M1);
  rt(N1, S, S2);
  rq(M1, N1, S2, M2);
  rq(M2, S2, S3, BL);
  rq(S3, D1, D2, BL);

  // low pitched roof behind the main gable
  const TEJA = 0x9a968c, fx = 0.341 * 10, fz = 0.94 * 10;
  const G2 = [G[0] + fx, G[1] + fz], R2 = [R[0] + fx, R[1] + fz];
  const cum2 = [cum[0] + fx, HC, cum[2] + fz];
  cuad(en(G, H), en(G2, H), cum2, cum, 'concreto', TEJA);
  cuad(cum, cum2, en(R2, H), en(R, H), 'concreto', TEJA);
  tri(en(R2, H), en(G2, H), cum2, 'liso', CREMA);
  for (const [a, b] of [[G2, G], [R, R2], [R2, G2]])
    cuad(en(b, HR), en(a, HR), en(a, H), en(b, H), 'liso', CREMA);

  // low pitched roof behind the left gable
  const A2 = [5.75, 6.95], A3 = [5.75, 12.95], cumA2 = [5.75, HC, 9.8];
  tri(en(P0, H), cumA2, en(A2, H), 'concreto', TEJA);
  tri(en(P0, H), cumA, cumA2, 'concreto', TEJA);
  tri(en(W, H), cumA2, cumA, 'concreto', TEJA);
  tri(en(W, H), en(A3, H), cumA2, 'concreto', TEJA);
  tri(en(A3, H), en(A2, H), cumA2, 'liso', CREMA);
  for (const [a, b] of [[P0, A2], [A2, A3], [A3, W]])
    cuad(en(b, HR), en(a, HR), en(a, H), en(b, H), 'liso', CREMA);

  // pitched roof of the rear bar
  cuad([14, H, 44.7], [14, HC, 48.15], cumD, en(D1, H), 'concreto', TEJA);
  cuad([14, HC, 48.15], [14, H, 51.6], en(D2, H), cumD, 'concreto', TEJA);
  tri([14, H, 44.7], [14, H, 51.6], [14, HC, 48.15], 'liso', CREMA);
  cuad([14, HR, 44.7], [14, HR, 51.6], [14, H, 51.6], [14, H, 44.7], 'liso', CREMA);

  // satellite dish on the left wing
  caja(2.0, 2.07, HR, 11.4, 5.1, 5.17, 'metal', 0x77777a);
  cuad([1.75, 11.15, 5.08], [2.3, 11.15, 5.08], [2.3, 11.68, 5.2], [1.75, 11.68, 5.2], 'metal', 0xc4c6c6);
}
