export const medidas = { ancho: 15.4, fondo: 21.5, alto: 12.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W0 = 0.8, W1 = 15.25, L = 21.3;
  const STONE = 0x2d2b2e, JOINT = 0x454046, RED = 0x8f2e33, NAVY = 0x1b2442;
  const GLASS = 0x5f7476, FRAME = 0x9aa1a3, DARK = 0x33383b, METAL = 0x7d8589;
  const WHITE = 0xf2f2f2, PINK = 0xe5465a;

  // main volume
  caja(W0, W1, 0, 11.4, 0, L, 'concreto', 0x55585b);
  techo(W0 + 0.1, W1 - 0.1, 0.1, L - 0.1, 11.42, 'concreto', 0x85857f);

  // helpers for the two street faces: u runs left to right as seen from the street,
  // o is the distance outwards from the wall
  function face(cara){
    const f = cara === 'frente';
    const P = (u, y, o) => f ? [u, y, -o] : [W0 - o, y, L - u];
    const B = (u0, u1, y0, y1, o0, o1, m, c) => f
      ? caja(u0, u1, y0, y1, -o1, -o0, m, c)
      : caja(W0 - o1, W0 - o0, y0, y1, L - u1, L - u0, m, c);
    const at = (o) => f ? -o : W0 - o;
    const V = (u0, u1, y0, y1, o, op) => f
      ? ventana(cara, u0, u1, y0, y1, at(o), op)
      : ventana(cara, L - u1, L - u0, y0, y1, at(o), op);
    const N = (u0, u1, y0, y1, o, m, c) => f
      ? pano(cara, u0, u1, y0, y1, at(o), m, c)
      : pano(cara, L - u1, L - u0, y0, y1, at(o), m, c);
    const A = (u0, u1, y0, y1, o, t, op) => f
      ? aviso(cara, u0, u1, y0, y1, at(o), t, op)
      : aviso(cara, L - u1, L - u0, y0, y1, at(o), t, op);
    return {P, B, V, N, A};
  }

  // tall upper glazing with blinds, transoms and the inner guard rail
  function upper(F, u0, u1, y1, n, blinds){
    F.V(u0, u1, 5.75, y1, 0, {vidrio: GLASS, marco: FRAME, grosor: 0.06, saliente: 0.07, nx: n, ny: 1});
    const w = (u1 - u0) / n;
    for (let i = 0; i < n; i++){
      const d = blinds[i % blinds.length];
      if (d > 0) F.N(u0 + i * w + 0.07, u0 + (i + 1) * w - 0.07, y1 - d, y1 - 0.08, 0.045, 'vidrio', 0xaab4b1);
    }
    F.N(u0 + 0.07, u1 - 0.07, 5.82, 6.25, 0.045, 'vidrio', 0xb4bcb9);
    for (const y of [6.28, 6.5, 9.2]) F.B(u0, u1, y, y + 0.045, 0, 0.075, 'metal', FRAME);
  }

  // shopfront glazing
  function shop(F, u0, u1, n){
    F.B(u0, u1, 0, 0.25, 0, 0.09, 'concreto', 0x3a3b3d);
    F.V(u0, u1, 0.25, 4.05, 0, {vidrio: 0x3f5054, marco: 0x8a9194, grosor: 0.07, saliente: 0.07, nx: n, ny: 1});
    F.B(u0, u1, 2.75, 2.82, 0, 0.08, 'metal', 0x8a9194);
  }

  function band(F, u0, u1){
    F.B(u0, u1, 4.05, 5.75, 0, 0.14, 'liso', NAVY);
  }

  // red cornice plus louvred parapet
  function crown(F, u0, u1){
    F.B(u0, u1, 10.5, 11.4, 0, 0.65, 'liso', RED);
    F.B(u0, u1, 11.4, 12.1, 0.38, 0.44, 'metal', 0x4c5256);
    for (let i = 0; i < 4; i++)
      F.B(u0, u1, 11.48 + i * 0.18, 11.57 + i * 0.18, 0.44, 0.5, 'metal', METAL);
    F.B(u0, u1, 12.1, 12.2, 0.34, 0.52, 'metal', 0x8d9497);
    const n = Math.max(2, Math.round((u1 - u0) / 1.5));
    for (let i = 0; i <= n; i++){
      const u = u0 + (u1 - u0 - 0.06) * i / n;
      F.B(u, u + 0.06, 11.4, 12.1, 0.44, 0.52, 'metal', 0x5f666a);
    }
  }

  function heart(F, c, y, s, o, col){
    const pts = [[0, -1], [0.62, -0.42], [0.98, 0.2], [0.9, 0.7], [0.5, 0.92], [0.15, 0.78], [0, 0.5]];
    for (let k = -1; k <= 1; k += 2){
      const q = pts.map(p => F.P(c + k * p[0] * s, y + p[1] * s, o));
      cuad(q[0], q[1], q[2], q[6], 'liso', col);
      cuad(q[6], q[2], q[3], q[5], 'liso', col);
      cuad(q[5], q[3], q[4], q[5], 'liso', col);
    }
  }

  // dark stone portal frame, recessed glazing, sign, canopy and entrance
  function portal(F, u0, u1, leg, D, n, canopy, doors){
    const a = u0 + leg, b = u1 - leg, T = 12.3, H = 10.95;
    F.B(u0, a, 0, H, 0, D, 'liso', STONE);
    F.B(b, u1, 0, H, 0, D, 'liso', STONE);
    F.B(u0, u1, H, T, -0.35, D, 'liso', STONE);
    // tile joints
    for (let y = 0.6; y < T - 0.1; y += 0.6){
      if (y < H){
        F.N(u0, a, y, y + 0.02, D + 0.008, 'liso', JOINT);
        F.N(b, u1, y, y + 0.02, D + 0.008, 'liso', JOINT);
      } else F.N(u0, u1, y, y + 0.02, D + 0.008, 'liso', JOINT);
    }
    for (const c of [u0 + leg / 2, u1 - leg / 2])
      F.N(c - 0.01, c + 0.01, 0, T, D + 0.008, 'liso', JOINT);
    for (let u = a; u < b; u += 0.65)
      F.N(u, u + 0.02, H, T, D + 0.008, 'liso', JOINT);

    upper(F, a, b, H, n, [0, 1.6, 0]);
    band(F, a, b);
    shop(F, a, b, n * 2);
    // sign with heart logo
    const w = b - a, hc = a + w * 0.23;
    heart(F, hc, 4.92, 0.62, 0.155, 0xd8404f);
    heart(F, hc, 4.94, 0.47, 0.17, WHITE);
    F.N(hc - 0.17, hc + 0.17, 4.68, 5.05, 0.18, 'liso', NAVY);
    F.N(hc - 0.09, hc + 0.09, 5.08, 5.24, 0.18, 'liso', NAVY);
    F.A(a + w * 0.46, b - 0.1, 4.95, 5.42, 0.16, '"Amamos', {fondo: NAVY, tinta: WHITE});
    F.A(a + w * 0.46, b - 0.1, 4.45, 4.92, 0.16, 'la Vida"', {fondo: NAVY, tinta: WHITE});
    // canopy
    F.B(a, b, 3.2, 3.3, 0, canopy, 'metal', 0x858c8f);
    if (canopy > D) F.B(u0 - 0.15, u1 + 0.15, 3.2, 3.3, D, canopy, 'metal', 0x858c8f);
    // sliding entrance
    if (doors){
      const m = (a + b) / 2;
      F.B(m - 1.1, m + 1.1, 0, 0.06, 0, 0.16, 'metal', METAL);
      F.V(m - 1.05, m, 0.06, 2.75, 0.1, {vidrio: 0x2e3b3f, marco: 0xa4abad, grosor: 0.08});
      F.V(m, m + 1.05, 0.06, 2.75, 0.1, {vidrio: 0x2e3b3f, marco: 0xa4abad, grosor: 0.08});
      F.B(m - 1.1, m + 1.1, 2.75, 2.9, 0, 0.18, 'metal', METAL);
      F.B(m - 1.1, m - 1.05, 0, 2.75, 0, 0.16, 'metal', METAL);
      F.B(m + 1.05, m + 1.1, 0, 2.75, 0, 0.16, 'metal', METAL);
    }
  }

  function santaRosa(F, u0, u1){
    F.A(u0, u1, 4.95, 5.6, 0.16, 'SANTA ROSA', {fondo: NAVY, tinta: PINK});
    F.A(u0, u1, 4.2, 4.85, 0.16, 'DROGUERIAS', {fondo: NAVY, tinta: WHITE});
  }
  function pbx(F, u0, u1){
    F.A(u0, u0 + (u1 - u0) * 0.5, 5.2, 5.58, 0.16, 'DOMICILIOS', {fondo: NAVY, tinta: WHITE});
    F.A(u0, u1, 4.3, 5.08, 0.16, 'PBX 271 2352', {fondo: NAVY, tinta: PINK});
  }
  // advertising vinyls on the upper corner glass
  function posters(F, u0, u1){
    const w = (u1 - u0) / 3;
    F.A(u0, u0 + w - 0.04, 6.6, 8.5, 0.085, 'LIB-HB', {fondo: 0x9fd0dc, tinta: 0x2788a8});
    F.N(u0 + w, u0 + 2 * w - 0.04, 6.6, 8.5, 0.085, 'liso', 0x4fa394);
    F.N(u0 + w + 0.25, u0 + 2 * w - 0.35, 6.6, 7.9, 0.095, 'liso', 0xc3d8d2);
    F.N(u0 + 2 * w, u1, 6.6, 8.5, 0.085, 'liso', 0x83bfb0);
    F.N(u0 + 2 * w + 0.3, u1 - 0.25, 6.9, 8.1, 0.095, 'liso', 0x35786f);
  }

  // ---------- MAIN FACADE ----------
  const M = face('frente');
  upper(M, W0, 5.0, 10.5, 3, [0, 1.3, 1.3]);
  shop(M, W0, 5.0, 4);
  band(M, W0, 5.0);
  santaRosa(M, 1.0, 4.8);
  posters(M, 0.95, 4.6);
  crown(M, 0.15, 5.0);

  upper(M, 11.2, W1, 10.5, 3, [0, 0, 0]);
  shop(M, 11.2, W1, 4);
  band(M, 11.2, W1);
  pbx(M, 11.3, 15.15);
  crown(M, 11.2, 15.38);

  portal(M, 5.0, 11.2, 1.33, 0.85, 2, 1.25, true);

  // coloured corner columns
  M.B(W0, W0 + 0.3, 0, 4.05, 0, 0.12, 'liso', 0x7fa648);
  M.B(14.8, 15.08, 0, 4.05, 0, 0.12, 'liso', 0x3f78b4);
  M.B(14.8, 15.08, 5.75, 10.5, 0, 0.1, 'liso', 0x5d8fc0);

  // BIB logo with the blue cross
  M.B(6.5, 8.6, 11.55, 12.2, 0.85, 0.95, 'liso', 0x3b3a40);
  M.B(7.33, 8.03, 11.45, 12.93, 0.85, 0.98, 'liso', 0x2e6296);
  M.B(7.1, 8.26, 12.22, 12.65, 0.85, 0.97, 'liso', 0x2e6296);
  M.A(6.5, 8.6, 11.57, 12.18, 1.0, 'BIB', {fondo: 0x3b4a60, tinta: WHITE});
  M.B(6.5, 8.6, 11.57, 12.18, 0.94, 0.99, 'liso', 0x3b4a60);
  M.B(7.6, 7.76, 12.62, 12.8, 0.98, 1.0, 'liso', WHITE);
  M.B(7.45, 7.91, 12.45, 12.55, 0.98, 1.0, 'liso', WHITE);

  // ---------- LEFT (SIDE STREET) FACADE ----------
  const S = face('izq');
  // rear bay
  upper(S, 0, 8.9, 10.5, 6, [1.6, 1.3, 0, 2.6, 2.6, 1.3]);
  shop(S, 0, 8.9, 7);
  band(S, 0, 8.9);
  santaRosa(S, 3.6, 8.3);
  S.B(3.0, 3.35, 5.75, 10.5, 0, 0.09, 'liso', 0x6d9ac4);
  crown(S, 0, 8.9);
  // corner bay
  upper(S, 15.7, L, 10.5, 4, [2.6, 2.2, 1.8, 0]);
  shop(S, 15.7, L, 5);
  band(S, 15.7, L);
  pbx(S, 15.95, 21.1);
  posters(S, 19.0, 21.2);
  crown(S, 15.7, L);
  S.B(15.8, 20.6, 3.25, 4.05, 0, 0.11, 'liso', 0x2b4f9e);
  S.A(15.9, 18.6, 3.35, 3.95, 0.13, 'DROGUERIA', {fondo: 0x2b4f9e, tinta: WHITE});
  S.A(18.7, 20.5, 3.4, 3.9, 0.13, 'ORDENA AQUI', {fondo: 0xd8573c, tinta: WHITE});
  // rooftop gym sign
  S.B(16.0, 20.4, 11.42, 12.28, 0.5, 0.6, 'metal', 0x565c60);
  S.A(16.0, 20.4, 11.42, 12.28, 0.62, 'GIMNASIO', {fondo: 0x565c60, tinta: WHITE});

  portal(S, 8.9, 15.7, 1.4, 0.77, 3, 0.7, false);

  // ---------- RIGHT PARTY WALL ----------
  pano('der', 0, L, 0, 11.4, W1 + 0.01, 'concreto', 0x8f8e89);
  pano('der', 0, 0.45, 0, 10.5, W1 + 0.02, 'liso', 0xcfd0cd);
  caja(W1 - 0.2, W1 + 0.05, 11.4, 12.2, 0, L, 'concreto', 0x48494c);

  // ---------- BACK ----------
  pano('fondo', W0, W1, 0, 11.4, L + 0.01, 'concreto', 0x8f8e89);
  caja(W0, W1, 11.4, 12.2, L - 0.2, L + 0.04, 'concreto', 0x6d6d6b);
  rejilla(2.2, 13.8, 6.4, 9.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, L + 0.02, {vidrio: GLASS, marco: DARK, nx: 2, ny: 2});
  }, {margenX: 0.4, margenY: 0.3});
  ventana('fondo', 3, 4.1, 0.05, 2.3, L + 0.02, {vidrio: 0x3b4649, marco: DARK});

  // ---------- ROOF ----------
  caja(10.6, 14, 11.4, 12.15, 14.5, 18.5, 'concreto', 0x77777a);
  caja(4, 6, 11.4, 12.0, 15, 17, 'metal', 0x9a9fa1);
  caja(4, 5.6, 11.4, 11.95, 8, 9.4, 'metal', 0x9a9fa1);
}
