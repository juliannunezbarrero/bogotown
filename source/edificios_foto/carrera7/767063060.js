export const medidas = { ancho: 22.6, fondo: 49.2, alto: 64.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e1dc, W2 = 0xd3d0ca, SOF = 0xb9b6b0, JUNTA = 0xc4c1bb;
  const GL = 0x2b3238, MK = 0x3a3d40, AZUL = 0x0f3f9e, ROOF = 0x8f8d89;
  const PB = 4.3, H = 3.2, BANDA = 1.85, N = 18;
  const YT = PB + N * H, YP = YT + 1.5;

  // helper for a facade running from A to B (x,z), inward normal = (-dz, dx)
  function cara(A, B){
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const pt = (s, k, y) => [A[0] + ux * s - uz * k, y, A[1] + uz * s + ux * k];
    const muro = (s0, s1, y0, y1, k, mat, col) =>
      cuad(pt(s0, k, y0), pt(s1, k, y0), pt(s1, k, y1), pt(s0, k, y1), mat, col);
    return { L, pt, muro };
  }

  // recessed horizontal window strip, with end piers, sill, soffit and reveals
  function franja(f, e0, e1, y0, y1, d, lado, nx, ny){
    const { L, pt, muro } = f, a = e0, b = L - e1;
    muro(0, a, y0, y1, 0, 'liso', W);
    muro(b, L, y0, y1, 0, 'liso', W);
    cuad(pt(a, 0, y1), pt(b, 0, y1), pt(b, d, y1), pt(a, d, y1), 'liso', SOF);
    if (y0 > 0.1) cuad(pt(a, 0, y0), pt(b, 0, y0), pt(b, d, y0), pt(a, d, y0), 'liso', W2);
    cuad(pt(a, 0, y0), pt(a, d, y0), pt(a, d, y1), pt(a, 0, y1), 'liso', W2);
    cuad(pt(b, 0, y0), pt(b, d, y0), pt(b, d, y1), pt(b, 0, y1), 'liso', W2);
    if (lado) {
      const P = pt(a, d, 0), Q = pt(b, d, 0);
      const enX = lado === 'frente' || lado === 'fondo';
      const u = enX ? P[0] : P[2], v = enX ? Q[0] : Q[2], p = enX ? P[2] : P[0];
      ventana(lado, Math.min(u, v), Math.max(u, v), y0, y1, p,
        { vidrio: GL, marco: MK, grosor: 0.06, saliente: 0.05, nx, ny });
    } else {
      muro(a, b, y0, y1, d, 'vidrio', GL);
      for (let i = 1; i < nx; i++) {
        const s = a + (b - a) * i / nx;
        muro(s - 0.03, s + 0.03, y0, y1, d - 0.04, 'metal', MK);
      }
    }
  }

  // ---------- TOWER ----------
  const F0 = [0, 6.8], F1 = [7, 1.8], F2 = [20.2, 1.8], F3 = [22.6, 0], F4 = [22.6, 33], F5 = [0, 33];
  const chaflan = cara(F0, F1), frente = cara(F1, F2), pilar = cara(F2, F3);
  const der = cara(F3, F4), fondo = cara(F4, F5), izq = cara(F5, F0);

  // solid cores behind the glass
  caja(7.3, 21.6, 0, YT + 0.4, 2.8, 32, 'liso', 0x55565a);
  caja(1.0, 7.3, 0, YT + 0.4, 7.9, 32, 'liso', 0x55565a);

  // splayed corner pier, full height
  pilar.muro(0, pilar.L, 0, YP, 0, 'liso', W);

  const caras = [
    { f: chaflan, e0: 0.7, e1: 0.35, lado: null, nx: 5 },
    { f: frente, e0: 0.35, e1: 0.3, lado: 'frente', nx: 8 },
    { f: der, e0: 1.2, e1: 1.0, lado: 'der', nx: 16 },
    { f: fondo, e0: 1.2, e1: 1.2, lado: 'fondo', nx: 6 },
    { f: izq, e0: 1.2, e1: 0.7, lado: 'izq', nx: 7 }
  ];
  for (const c of caras) {
    for (let i = 0; i < N; i++) {
      const y = PB + i * H;
      c.f.muro(0, c.f.L, y, y + BANDA, 0, 'liso', W);
      franja(c.f, c.e0, c.e1, y + BANDA, y + H, 0.7, c.lado, c.nx, 1);
    }
    c.f.muro(0, c.f.L, YT, YP, 0, 'liso', W);
    // parapet thickness
    const t = 0.3, q = c.f;
    cuad(q.pt(t, 0, YP), q.pt(q.L, 0, YP), q.pt(q.L, 0.35, YP), q.pt(t, 0.35, YP), 'liso', W2);
    q.muro(t, q.L, YT + 0.6, YP, 0.35, 'liso', W2);
  }

  // faint panel joints on the front bands
  for (let i = 0; i <= N; i++) {
    const y = PB + i * H, y1 = i === N ? YP : y + BANDA;
    for (let k = 1; k < 4; k++) {
      const x = 7 + 13.2 * k / 4;
      pano('frente', x - 0.02, x + 0.02, y, y1, 1.785, 'liso', JUNTA);
    }
  }

  // ---------- ROOF ----------
  const YR = YT + 0.6;
  techo(0, 22.6, 6.8, 33, YR, 'concreto', ROOF);
  techo(7, 22.6, 1.8, 6.8, YR, 'concreto', ROOF);
  cuad([0, YR, 6.8], [3.5, YR, 4.3], [7, YR, 1.8], [7, YR, 6.8], 'concreto', ROOF);
  cuad([20.2, YR, 1.8], [21.4, YR, 0.9], [22.6, YR, 0], [22.6, YR, 1.8], 'concreto', ROOF);
  caja(9, 22.0, YT + 0.3, 64.5, 4.5, 23, 'liso', W2);
  techo(9.2, 21.8, 4.7, 22.8, 64.53, 'concreto', ROOF);
  caja(3, 7, YT + 0.3, YP + 0.5, 14, 19, 'metal', 0x9a9c9d);
  caja(4, 8, YT + 0.3, YP + 0.3, 24, 29, 'metal', 0x9a9c9d);

  // ---------- GROUND FLOOR: BANK ----------
  franja(frente, 0.35, 0.3, 0, PB, 0.9, 'frente', 8, 2);
  caja(13.1, 13.65, 0, PB, 2.1, 2.75, 'liso', W);
  caja(7.35, 19.9, 2.6, 3.5, 2.0, 2.75, 'liso', AZUL);
  aviso('frente', 10.0, 17.0, 2.66, 3.44, 1.97, 'Banco de Bogotá', { fondo: AZUL, tinta: 0xffffff });
  caja(17.2, 17.8, 2.75, 3.35, 1.94, 2.02, 'liso', 0xd8232f);
  caja(17.4, 17.65, 2.9, 3.2, 1.91, 1.96, 'liso', 0xf6c22d);
  // glass door of the branch
  caja(15.2, 15.3, 0, 2.6, 2.52, 2.75, 'metal', 0xb8bcc0);
  caja(17.2, 17.3, 0, 2.6, 2.52, 2.75, 'metal', 0xb8bcc0);
  caja(15.2, 17.3, 2.3, 2.4, 2.52, 2.75, 'metal', 0xb8bcc0);

  franja(chaflan, 0.7, 0.35, 0, PB, 0.9, null, 5, 1);
  const cl = chaflan.L;
  chaflan.muro(0.7, cl - 0.35, 2.3, 3.1, 0.35, 'liso', AZUL);
  chaflan.muro(0.7, cl - 0.35, 3.1, PB, 0.6, 'liso', 0x2463b8);
  chaflan.muro(3.0, 6.6, 2.58, 2.82, 0.32, 'liso', 0xffffff);
  chaflan.muro(6.85, 7.35, 2.45, 2.95, 0.32, 'liso', 0xd8232f);
  chaflan.muro(6.98, 7.22, 2.58, 2.82, 0.29, 'liso', 0xf6c22d);

  // ---------- GROUND FLOOR: RIGHT SIDE, colonnade and entrance ----------
  franja(der, 1.2, 1.0, 0, PB, 0.9, 'der', 18, 2);
  for (let k = 1; k < 6; k++) {
    const z = 1.2 + 30.8 * k / 6;
    caja(21.9, 22.58, 0, PB, z - 0.3, z + 0.3, 'liso', W);
  }
  caja(21.6, 22.55, 2.85, 3.1, 17.0, 21.4, 'metal', 0x6d7073);
  for (const z of [17.3, 18.6, 19.85, 21.1])
    caja(21.6, 21.85, 0, 2.85, z - 0.05, z + 0.05, 'metal', 0xb8bcc0);

  // left side and back ground floors
  franja(izq, 1.2, 0.7, 0, PB, 0.9, 'izq', 12, 2);
  for (let k = 1; k < 5; k++) {
    const z = 7.5 + 24.3 * k / 5;
    caja(0.02, 0.7, 0, PB, z - 0.3, z + 0.3, 'liso', W);
  }
  fondo.muro(0, fondo.L, 0, PB, 0, 'liso', W2);

  // ---------- LOW REAR ANNEX ----------
  const YA = 8.7;
  caja(4.1, 21.5, 0, 8.2, 32.5, 48.1, 'liso', 0x55565a);
  const anexo = [
    { f: cara([22.6, 33], [22.6, 49.2]), lado: 'der', nx: 8 },
    { f: cara([22.6, 49.2], [3, 49.2]), lado: 'fondo', nx: 8 },
    { f: cara([3, 49.2], [3, 33]), lado: 'izq', nx: 6 }
  ];
  for (const c of anexo) {
    franja(c.f, 0.8, 0.8, 0, PB, 0.9, c.lado, c.nx, 2);
    c.f.muro(0, c.f.L, PB, PB + BANDA, 0, 'liso', W);
    franja(c.f, 0.8, 0.8, PB + BANDA, PB + H, 0.7, c.lado, c.nx, 1);
    c.f.muro(0, c.f.L, PB + H, YA, 0, 'liso', W);
    c.f.muro(0, c.f.L, 8.3, YA, 0.3, 'liso', W2);
    cuad(c.f.pt(0, 0, YA), c.f.pt(c.f.L, 0, YA), c.f.pt(c.f.L, 0.3, YA), c.f.pt(0, 0.3, YA), 'liso', W2);
  }
  techo(3, 22.6, 33, 49.2, 8.3, 'concreto', ROOF);
  caja(8, 12, 8.1, 9.6, 38, 42, 'metal', 0x9a9c9d);
}
