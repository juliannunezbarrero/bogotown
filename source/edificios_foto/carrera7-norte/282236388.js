export const medidas = { ancho: 30.2, fondo: 47.9, alto: 41.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb06a48, LAD2 = 0x9c5a3d, CREMA = 0xd3c7ae, PIEDRA = 0xc6b89c, JUNTA = 0xa39678;
  const PIZ = 0x3b3e44, PIZ2 = 0x24262a, NEGRO = 0x1b1c1f, ALERO = 0x655d59, MET = 0x8d857c, MARCO = 0x4a4744;
  const vid = [0x5d6b75, 0x7d8a90, 0x46525b, 0x95a0a3, 0x55636d];
  const X0 = 1.6, X1 = 28.6, F = 21.9, B = 44.0, Y0 = 5.2, H = 2.75, N = 12, T = Y0 + N * H;
  const XA = 11.3, XB = 19.2, R = F + 1.6, G0 = 33.5, G1 = 34.7;

  // ---- oblique helpers ----
  function muro(p, q, y0, y1, mat, col, off, t0, t1) {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const o = off || 0, nx = dz / L * o, nz = -dx / L * o;
    const a = t0 === undefined ? 0 : t0, b = t1 === undefined ? 1 : t1;
    const ax = p[0] + dx * a + nx, az = p[1] + dz * a + nz;
    const bx = p[0] + dx * b + nx, bz = p[1] + dz * b + nz;
    cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], mat, col);
  }
  function prisma(P, y0, y1, mat, col, colBajo) {
    for (let i = 0; i < 4; i++) muro(P[i], P[(i + 1) % 4], y0, y1, mat, col);
    const c = y => P.map(p => [p[0], y, p[1]]);
    const s = c(y1), b = c(y0);
    cuad(s[0], s[1], s[2], s[3], mat, col);
    if (y0 > 0) cuad(b[0], b[1], b[2], b[3], 'liso', colBajo || col);
  }

  // ---- slate podium ----
  caja(1.2, 29.0, 0, Y0, 21.7, 44.3, 'concreto', PIZ);
  caja(18.3, 29.1, 0, Y0, 18.5, 21.8, 'concreto', PIZ);
  for (let k = 1; k < 6; k++) {
    const y = k * 0.87;
    pano('frente', 1.2, 18.3, y, y + 0.05, 21.68, 'liso', PIZ2);
    pano('izq', 21.7, 44.3, y, y + 0.05, 1.18, 'liso', PIZ2);
    pano('der', 21.8, 44.3, y, y + 0.05, 29.02, 'liso', PIZ2);
    pano('der', 18.5, 21.8, y, y + 0.05, 29.12, 'liso', PIZ2);
    pano('fondo', 1.2, 29.0, y, y + 0.05, 44.32, 'liso', PIZ2);
  }

  // ---- low oblique wing: stone front, slate flank ----
  const P1 = [21.8, 12.9], P2 = [25.1, 11.55], P3 = [29.1, 18.5], P4 = [18.3, 18.5];
  prisma([P1, P2, P3, P4], 0, Y0, 'concreto', PIZ);
  muro(P1, P2, 0, Y0, 'concreto', PIEDRA, 0.02);
  for (let k = 1; k < 9; k++) muro(P1, P2, k * 0.58, k * 0.58 + 0.03, 'liso', JUNTA, 0.03);
  for (let k = 1; k < 6; k++) muro(P2, P3, k * 0.87, k * 0.87 + 0.05, 'liso', PIZ2, 0.02);
  muro(P1, P2, 0.1, 2.5, 'metal', MARCO, 0.04, 0.12, 0.88);
  for (let k = 0; k < 4; k++) muro(P1, P2, 0.2 + k * 0.58, 0.7 + k * 0.58, 'vidrio', 0x59656c, 0.06, 0.15, 0.85);
  muro(P1, P2, 3.9, 4.4, 'vidrio', 0x353d43, 0.05, 0.5, 0.85);

  // ---- entrance canopy and gatehouse ----
  const A = [14.5, 1.0], C = [18.1, 0.1], D = [19.2, 4.0], E = [19.2, 10.3], S = [21.6, 12.9], U = [18.2, 18.35];
  const V = [15.14, 4.0], W = [16.49, 10.3];
  const yb = 3.3, yt = 5.75, SOF = 0x8a6b4c;
  prisma([A, C, D, V], yb, yt, 'concreto', PIEDRA, SOF);
  prisma([V, D, E, W], yb, yt, 'concreto', PIEDRA, SOF);
  prisma([W, E, S, U], yb, yt, 'concreto', PIEDRA, SOF);
  prisma([A, C, [18.6, 1.9], [14.9, 2.8]], 0, yb, 'concreto', PIEDRA);
  prisma([W, E, S, U], 0, yb, 'liso', NEGRO);
  for (let k = 1; k < 4; k++) {
    const y = yb + k * 0.61;
    muro(A, C, y, y + 0.03, 'liso', JUNTA, 0.02);
    muro(C, D, y, y + 0.03, 'liso', JUNTA, 0.02);
    muro(E, S, y, y + 0.03, 'liso', JUNTA, 0.02);
    muro(U, A, y, y + 0.03, 'liso', JUNTA, 0.02);
  }
  for (let k = 1; k < 6; k++) muro(A, C, k * 0.61 - 0.3, k * 0.61 - 0.27, 'liso', JUNTA, 0.02);
  for (let k = 0; k < 14; k++) {
    const z = 3.1 + k * 0.38;
    caja(15.5 + k * 0.06, 18.75, yb - 0.05, yb + 0.02, z, z + 0.06, 'liso', 0x5f4630);
  }
  caja(19.1, 19.24, 3.85, 5.25, 4.1, 10.1, 'liso', NEGRO);
  aviso('der', 4.15, 10.05, 3.9, 5.2, 19.26, 'Reserva de la Sierra', {fondo: 0x202124, tinta: 0xf2efe6});
  caja(16.6, 19.0, 0, yb, 8.4, 10.35, 'liso', NEGRO);
  ventana('der', 8.6, 10.1, 1.0, 2.6, 19.0, {vidrio: 0x5a666d, marco: MARCO, ny: 3});
  ventana('frente', 16.9, 18.7, 1.0, 2.6, 8.4, {vidrio: 0x5a666d, marco: MARCO, nx: 2});
  muro(E, S, 0.5, 2.7, 'metal', MET, 0.03, 0.12, 0.88);
  for (let k = 0; k < 4; k++) muro(E, S, 0.57 + k * 0.53, 1.02 + k * 0.53, 'vidrio', 0x4d5960, 0.05, 0.15, 0.85);
  for (let k = 0; k < 6; k++) caja(16.7, 18.9, 0.12 + k * 0.14, 0.21 + k * 0.14, 8.32, 8.42, 'liso', 0x8c4529);

  // ---- tower volumes ----
  caja(X0, XA, Y0, T, F, G0, 'ladrillo', LAD);
  caja(XB, X1, Y0, T, F, G0, 'ladrillo', LAD);
  caja(XA, XB, Y0, T, R, G0, 'ladrillo', LAD);
  caja(X0 + 1.2, X1 - 1.2, Y0, T, G0, G1, 'ladrillo', LAD2);
  caja(X0, X1, Y0, T, G1, B, 'ladrillo', LAD);
  // cream window strips
  const SA = 8.5, SB = 10.85, SC = 19.6, SD = 21.9;
  caja(SA, SB, Y0, T, F - 0.05, F + 0.1, 'liso', CREMA);
  caja(SC, SD, Y0, T, F - 0.05, F + 0.1, 'liso', CREMA);
  caja(SA, SB, Y0, T, B - 0.1, B + 0.05, 'liso', CREMA);
  caja(SC, SD, Y0, T, B - 0.1, B + 0.05, 'liso', CREMA);
  // brick fins rising above the roof
  caja(SB, XA, Y0, T + 2.5, F - 0.2, F + 2.6, 'ladrillo', LAD);
  caja(XB, SC, Y0, T + 2.5, F - 0.2, F + 2.6, 'ladrillo', LAD);
  caja(14.8, 15.35, Y0, T + 1.5, F - 0.3, R + 0.3, 'ladrillo', LAD2);

  // ---- side bays (cream columns with glazed fronts) ----
  const bahias = [[26.4, 29.2], [39.6, 42.6]];
  for (const b of bahias) {
    caja(0.98, X0 + 0.1, Y0 - 0.7, T, b[0], b[1], 'liso', CREMA);
    caja(X1 - 0.1, 29.18, Y0 - 0.7, T, b[0], b[1], 'liso', CREMA);
  }

  // ---- storeys ----
  const NS = 6;
  const zc = x => {
    const u = (x - (XA + XB) / 2) / ((XB - XA) / 2);
    return 21.5 - 1.0 * (1 - u * u);
  };
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    const g = k => vid[(i * 3 + k * 2 + (i * k) % 3) % 5];
    // front brick windows
    const wx = [2.95, 5.7, 23.15, 25.8];
    for (let k = 0; k < 4; k++)
      ventana('frente', wx[k], wx[k] + 1.4, y + 0.75, y + 2.25, F, {vidrio: g(k), marco: MARCO, nx: 2});
    // front strip windows
    ventana('frente', SA + 0.05, SB - 0.05, y + 0.8, y + 2.2, F - 0.05, {vidrio: g(4), marco: MARCO, nx: 2});
    ventana('frente', SC + 0.05, SD - 0.05, y + 0.8, y + 2.2, F - 0.05, {vidrio: g(5), marco: MARCO, nx: 2});
    // balcony doors
    ventana('frente', XA + 0.15, 14.7, y + 0.08, y + 2.3, R, {vidrio: 0x3f4a50, marco: MARCO, nx: 2});
    ventana('frente', 15.45, XB - 0.15, y + 0.08, y + 2.3, R, {vidrio: 0x4a555b, marco: MARCO, nx: 2});

    // curved balcony
    const yA = y - 0.4, yB = y + 0.35;
    for (let s = 0; s < NS; s++) {
      const xa = XA + (XB - XA) * s / NS, xb = XA + (XB - XA) * (s + 1) / NS;
      const za = zc(xa), zb = zc(xb);
      cuad([xa, yA, za], [xb, yA, zb], [xb, yB, zb], [xa, yB, za], 'liso', CREMA);
      cuad([xa, y, za], [xb, y, zb], [xb, y, R], [xa, y, R], 'liso', 0xa89d89);
      cuad([xa, yA, za], [xb, yA, zb], [xb, yA, R], [xa, yA, R], 'liso', 0xb9ad97);
      for (let r = 0; r < 4; r++) {
        const yr = yB + 0.16 + r * 0.2, h = r === 3 ? 0.07 : 0.035;
        cuad([xa, yr, za + 0.05], [xb, yr, zb + 0.05], [xb, yr + h, zb + 0.05], [xa, yr + h, za + 0.05], 'metal', MET);
      }
      if ((i === 1 && s > 2) || (i === 4 && s < 3) || (i === 10 && s < 3) || (i === 2 && s > 2))
        cuad([xa, yB, za + 0.1], [xb, yB, zb + 0.1], [xb, y + 2.35, zb + 0.1], [xa, y + 2.35, za + 0.1], 'vidrio', 0x8b9a9f);
      if (s > 0) {
        caja(xa - 0.025, xa + 0.025, yB - 0.05, yB + 0.8, za + 0.03, za + 0.08, 'metal', MET);
        caja(xa - 0.07, xa + 0.07, yA - 0.14, yA + 0.02, za + 0.04, za + 0.5, 'liso', 0xa4967e);
      }
    }
    for (const x of [XA, XB])
      cuad([x, yA, zc(x)], [x, yA, F], [x, yB, F], [x, yB, zc(x)], 'liso', CREMA);

    // sides
    for (const b of bahias) {
      ventana('izq', b[0] + 0.06, b[1] - 0.06, y + 0.6, y + 2.3, 0.98, {vidrio: g(1), marco: MARCO, saliente: 0.03, nx: 2});
      ventana('der', b[0] + 0.06, b[1] - 0.06, y + 0.6, y + 2.3, 29.18, {vidrio: g(2), marco: MARCO, saliente: 0.03, nx: 2});
      pano('frente', 1.03, X0 - 0.04, y + 0.6, y + 2.3, b[0] - 0.02, 'vidrio', g(1));
      pano('fondo', 1.03, X0 - 0.04, y + 0.6, y + 2.3, b[1] + 0.02, 'vidrio', g(1));
      pano('frente', X1 + 0.04, 29.13, y + 0.6, y + 2.3, b[0] - 0.02, 'vidrio', g(2));
      pano('fondo', X1 + 0.04, 29.13, y + 0.6, y + 2.3, b[1] + 0.02, 'vidrio', g(2));
    }
    for (const z of [30.9, 36.3]) {
      ventana('izq', z, z + 1.4, y + 0.75, y + 2.25, X0, {vidrio: g(3), marco: MARCO});
      ventana('der', z, z + 1.4, y + 0.75, y + 2.25, X1, {vidrio: g(4), marco: MARCO});
    }

    // back (cheap windows)
    const atras = (a0, a1, y0, y1, p, c) => {
      pano('fondo', a0, a1, y0, y1, p + 0.02, 'metal', MARCO);
      const m = (a0 + a1) / 2;
      pano('fondo', a0 + 0.07, m - 0.03, y0 + 0.07, y1 - 0.07, p + 0.04, 'vidrio', c);
      pano('fondo', m + 0.03, a1 - 0.07, y0 + 0.07, y1 - 0.07, p + 0.04, 'vidrio', c);
    };
    for (let k = 0; k < 4; k++) atras(wx[k], wx[k] + 1.4, y + 0.75, y + 2.25, B, g(k));
    atras(SA + 0.05, SB - 0.05, y + 0.8, y + 2.2, B + 0.05, g(2));
    atras(SC + 0.05, SD - 0.05, y + 0.8, y + 2.2, B + 0.05, g(3));
    atras(11.8, 14.8, y + 0.5, y + 2.3, B, g(1));
    atras(15.6, 18.7, y + 0.5, y + 2.3, B, g(4));
  }

  // ---- eaves and roof ----
  const RT = T + 0.32;
  caja(0.95, SB, T, RT, F - 0.6, R + 1, 'liso', ALERO);
  caja(SC, 29.2, T, RT, F - 0.6, R + 1, 'liso', ALERO);
  caja(XA, XB, T, RT, R, R + 1, 'liso', ALERO);
  caja(0.95, 29.2, T, RT, R + 1, B + 0.5, 'liso', ALERO);
  techo(1.3, 28.9, R + 1.1, B + 0.2, RT + 0.02, 'concreto', 0x9a938a);
  const op = {alto: 0.8, color: MET, cada: 1.6};
  baranda('frente', 1.1, SB, RT, F - 0.45, op);
  baranda('frente', SC, 29.05, RT, F - 0.45, op);
  baranda('izq', F - 0.45, B + 0.35, RT, 1.1, op);
  baranda('der', F - 0.45, B + 0.35, RT, 29.05, op);
  baranda('fondo', 1.1, 29.05, RT, B + 0.35, op);

  // pergola above the top balcony, between the fins
  caja(XA - 0.05, XB + 0.05, T + 1.0, T + 1.18, F - 0.15, F, 'liso', CREMA);
  caja(XA - 0.05, XB + 0.05, T + 1.0, T + 1.18, F + 2.2, F + 2.35, 'liso', CREMA);
  for (let k = 0; k < 12; k++) {
    const x = XA + 0.3 + k * 0.65;
    caja(x, x + 0.1, T + 1.15, T + 1.3, F - 0.2, F + 2.45, 'liso', CREMA);
  }

  // metal pergola on the right terrace
  for (const z of [F, F + 3.4]) {
    caja(SC - 0.05, 28.5, T + 1.55, T + 1.67, z, z + 0.1, 'metal', MET);
    for (let k = 0; k < 4; k++) {
      const x = 20.0 + k * 2.8;
      caja(x, x + 0.1, RT - 0.05, T + 1.6, z, z + 0.1, 'metal', MET);
    }
  }
  for (let k = 0; k < 12; k++) {
    const x = 19.9 + k * 0.77;
    caja(x, x + 0.06, T + 1.63, T + 1.72, F - 0.1, F + 3.6, 'metal', MET);
  }

  // stair and lift penthouse
  caja(11.6, 18.9, RT - 0.05, T + 2.7, 29.5, 37.5, 'ladrillo', LAD);
  caja(11.4, 19.1, T + 2.7, T + 2.9, 29.3, 37.7, 'liso', ALERO);
  ventana('frente', 13.2, 17.2, T + 1.2, T + 2.2, 29.5, {vidrio: 0x55636d, marco: MARCO, nx: 3});
}
