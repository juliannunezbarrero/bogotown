export const medidas = { ancho: 12.9, fondo: 15.7, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STUCO = 0xcdb887, STUCO2 = 0xc2ac7c, FASCIA = 0xb7a88b, BORDE = 0x6f675b,
        BANDA = 0x958770, SOFITO = 0xb39c7a, TECHO = 0x8b847a, BLANCO = 0xdcd8cc,
        MEDIANERA = 0xa39a88, VID = 0x39444a, MARCO = 0x85837c, CLARO = 0xc6c8c6, ALF = 0xa8967a;
  const Y1 = 2.7, YE = 5.55, YT = 6.2, VM = 1.12, XR = 12.88;

  // Oblique system: u along the main facade, v towards the inside
  const P = (u, v) => [u * 0.8307 + v * 0.5567, 7.3 - u * 0.5567 + v * 0.8307];
  // Left facade: t from the corner towards the back, d towards the inside
  const Q = (t, d) => [t * 0.6843 + d * 0.7292, 7.3 + t * 0.7292 - d * 0.6843];

  // Wall frame from p to q; s = 1 if the outside is on the right-hand normal
  const marcoPared = (p, q, s) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz * s, nz = -ux * s;
    return { L, pt: (a, y, d) => [p[0] + ux * a + nx * d, y, p[1] + uz * a + nz * d] };
  };
  const plano = (F, a0, a1, y0, y1, d, mat, col) =>
    cuad(F.pt(a0, y0, d), F.pt(a1, y0, d), F.pt(a1, y1, d), F.pt(a0, y1, d), mat, col);
  const bloque = (F, a0, a1, y0, y1, d0, d1, mat, col) => {
    plano(F, a0, a1, y0, y1, d1, mat, col);
    cuad(F.pt(a0, y1, d1), F.pt(a1, y1, d1), F.pt(a1, y1, d0), F.pt(a0, y1, d0), mat, col);
    cuad(F.pt(a0, y0, d0), F.pt(a1, y0, d0), F.pt(a1, y0, d1), F.pt(a0, y0, d1), mat, col);
    cuad(F.pt(a0, y0, d0), F.pt(a0, y0, d1), F.pt(a0, y1, d1), F.pt(a0, y1, d0), mat, col);
    cuad(F.pt(a1, y0, d1), F.pt(a1, y0, d0), F.pt(a1, y1, d0), F.pt(a1, y1, d1), mat, col);
  };

  // Recessed window with frame, mullions, bars and sill
  const hueco = (F, h) => {
    const { a0, a1, y0, y1 } = h, R = -0.16, col = h.marco || MARCO, g = 0.06;
    cuad(F.pt(a0, y0, 0), F.pt(a0, y0, R), F.pt(a0, y1, R), F.pt(a0, y1, 0), 'liso', STUCO2);
    cuad(F.pt(a1, y0, 0), F.pt(a1, y0, R), F.pt(a1, y1, R), F.pt(a1, y1, 0), 'liso', STUCO2);
    cuad(F.pt(a0, y1, 0), F.pt(a1, y1, 0), F.pt(a1, y1, R), F.pt(a0, y1, R), 'liso', STUCO2);
    cuad(F.pt(a0, y0, 0), F.pt(a1, y0, 0), F.pt(a1, y0, R), F.pt(a0, y0, R), 'liso', ALF);
    if (h.puerta) {
      plano(F, a0, a1, y0, y1, R, 'liso', 0x5b4634);
      bloque(F, a0, a0 + g, y0, y1, R, -0.08, 'metal', col);
      bloque(F, a1 - g, a1, y0, y1, R, -0.08, 'metal', col);
      bloque(F, a0, a1, y1 - g, y1, R, -0.08, 'metal', col);
      plano(F, a0 + 0.2, a1 - 0.2, y0 + 1.3, y1 - 0.25, R + 0.03, 'vidrio', VID);
      return;
    }
    plano(F, a0, a1, y0, y1, R, 'vidrio', VID);
    bloque(F, a0, a0 + g, y0, y1, R, -0.07, 'metal', col);
    bloque(F, a1 - g, a1, y0, y1, R, -0.07, 'metal', col);
    bloque(F, a0, a1, y0, y0 + g, R, -0.07, 'metal', col);
    bloque(F, a0, a1, y1 - g, y1, R, -0.07, 'metal', col);
    const nx = h.nx || 2;
    for (let i = 1; i < nx; i++) {
      const m = a0 + (a1 - a0) * i / nx;
      bloque(F, m - 0.03, m + 0.03, y0, y1, R, -0.075, 'metal', col);
    }
    if (h.trav) {
      const ty = y0 + (y1 - y0) * h.trav;
      bloque(F, a0, a1, ty - 0.03, ty + 0.03, R, -0.075, 'metal', col);
    }
    const nb = h.rejas || 0;
    for (let i = 1; i < nb; i++) {
      const y = y0 + (y1 - y0) * i / nb;
      plano(F, a0, a1, y - 0.011, y + 0.011, -0.1, 'metal', 0x9b9d9a);
    }
    const nv = h.barras || 0;
    for (let i = 1; i < nv; i++) {
      const a = a0 + (a1 - a0) * i / nv;
      plano(F, a - 0.01, a + 0.01, y0, y1, -0.105, 'metal', 0x9b9d9a);
    }
    bloque(F, a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, 0, 0.1, 'concreto', ALF);
  };

  // Wall with real openings, sorted by a0
  const muro = (F, a0, a1, y0, y1, col, hs) => {
    let a = a0;
    for (const h of hs) {
      if (h.a0 > a) plano(F, a, h.a0, y0, y1, 0, 'concreto', col);
      if (h.y0 > y0) plano(F, h.a0, h.a1, y0, h.y0, 0, 'concreto', col);
      if (h.y1 < y1) plano(F, h.a0, h.a1, h.y1, y1, 0, 'concreto', col);
      hueco(F, h);
      a = h.a1;
    }
    if (a < a1) plano(F, a, a1, y0, y1, 0, 'concreto', col);
  };

  const UE = 14.755;    // right end of the facade, at the party wall
  const UB = 7.85;      // end of the projecting upper block
  const UT = 11.1;      // start of the terrace
  const FM = marcoPared(P(0, VM), P(UE, VM), 1);
  const FB = marcoPared(P(0, 0.5), P(UE, 0.5), 1);
  const LG = marcoPared(Q(0, 1.0), Q(8.9, 1.0), -1);
  const LU = marcoPared(Q(0, 0.5), Q(8.9, 0.5), -1);
  const G0 = P(1.198, VM), G1 = Q(8.9, 1.0), U0 = P(0.59, 0.5), U1 = Q(8.9, 0.5);

  // ---------- Main facade, ground floor ----------
  const chica = { y0: 1.3, y1: 2.45, nx: 2, trav: 0.55, rejas: 7, marco: CLARO };
  muro(FM, 1.198, UE, 0, Y1, STUCO, [
    { a0: 3.15, a1: 4.95, y0: 0.55, y1: 2.55, nx: 3, trav: 0.76, rejas: 9, barras: 12 },
    { a0: 6.0, a1: 7.75, y0: 0.55, y1: 2.55, nx: 3, trav: 0.76, rejas: 9, barras: 12 },
    { a0: 9.15, a1: 10.28, ...chica },
    { a0: 11.0, a1: 12.12, ...chica },
    { a0: 12.8, a1: 13.92, ...chica }
  ]);
  bloque(FM, 1.198, 14.7, 0, 0.22, 0, 0.025, 'concreto', 0xa8987a);

  // ---------- Main facade, upper floor ----------
  muro(FB, 0.59, UB, Y1, YE, STUCO, [
    { a0: 2.35, a1: 4.2, y0: 3.75, y1: 5.4, nx: 3, trav: 0.72, barras: 9 },
    { a0: 5.4, a1: 7.25, y0: 3.75, y1: 5.4, nx: 3, trav: 0.72, barras: 9 }
  ]);
  plano(FB, 3.05, 3.45, 4.2, 5.0, -0.09, 'liso', 0xc9c3d2);
  const FS = marcoPared(P(UB, 0.5), P(UB, VM), 1);
  plano(FS, 0, FS.L, Y1, YE, 0, 'concreto', STUCO2);
  muro(FM, UB, UT, Y1, YE, STUCO, [
    { a0: 9.12, a1: 10.28, y0: 3.98, y1: 5.35, nx: 2, trav: 0.7, barras: 6 }
  ]);
  // Bands between floors
  bloque(FM, UB, 14.7, 2.7, 2.98, 0, 0.08, 'concreto', BANDA);
  bloque(FB, 0.59, UB, 2.7, 2.95, 0, 0.04, 'concreto', 0xbda87c);
  bloque(LU, 0.59, 8.9, 2.7, 2.95, 0, 0.04, 'concreto', 0xbda87c);

  // ---------- Terrace ----------
  const YP = 4.6;
  plano(FM, UT, UE, Y1, YP, 0, 'concreto', STUCO);
  plano(FM, UT, 14.65, 3.0, YP, -0.15, 'concreto', BLANCO);
  bloque(FM, UT, 14.7, YP, YP + 0.07, -0.17, 0.04, 'concreto', 0x5f574b);
  const T0 = P(UT, VM), T1 = P(UE, VM), T2 = P(13.763, 2.6), T3 = P(UT, 2.6);
  const q3 = (a, b, c, d, y, mat, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], mat, col);
  q3(T0, T1, T2, T3, 3.0, 'concreto', 0x9a8f80);
  const FTL = marcoPared(T0, T3, 1);
  plano(FTL, 0, FTL.L, 3.0, YE, 0, 'liso', BLANCO);
  const FT = marcoPared(T3, T2, 1);
  muro(FT, 0, FT.L, 3.0, YE, BLANCO, [
    { a0: 0.3, a1: 2.45, y0: 4.0, y1: 5.4, nx: 4, trav: 0.65, marco: CLARO }
  ]);
  // Coiled razor wire on the parapet
  for (let k = 0; k < 15; k++) {
    const c = UT + 0.32 + k * 0.215, r = 0.25, n = 8, cy = YP + 0.05 + r;
    for (let i = 0; i < n; i++) {
      const g0 = i * 2 * Math.PI / n, g1 = (i + 1) * 2 * Math.PI / n;
      const pt = (g, rr) => FM.pt(c + Math.cos(g) * rr, cy + Math.sin(g) * rr, -0.07 + Math.cos(g) * 0.08);
      cuad(pt(g0, r), pt(g1, r), pt(g1, r - 0.018), pt(g0, r - 0.018), 'metal', 0xb9bab8);
    }
  }

  // ---------- Left facade (side street) ----------
  muro(LG, 1.3, 8.9, 0, Y1, STUCO, [
    { a0: 2.4, a1: 4.0, y0: 0.55, y1: 2.5, nx: 3, trav: 0.76, rejas: 9, barras: 10 },
    { a0: 5.85, a1: 6.5, y0: 1.2, y1: 2.45, nx: 2, trav: 0.6, rejas: 6 },
    { a0: 7.3, a1: 8.3, y0: 0.1, y1: 2.35, puerta: true }
  ]);
  bloque(LG, 7.15, 8.45, 0, 0.1, 0, 0.35, 'concreto', 0x9a9080);
  muro(LU, 0.59, 8.9, Y1, YE, STUCO, [
    { a0: 5.2, a1: 7.9, y0: 3.75, y1: 5.4, nx: 4, trav: 0.72 }
  ]);
  // "Vendo" poster in the window
  plano(LU, 5.95, 6.5, 4.45, 5.05, -0.06, 'liso', 0xe4dcd8);
  plano(LU, 6.0, 6.45, 4.8, 4.95, -0.055, 'liso', 0xc23a3a);
  plano(LU, 6.05, 6.4, 4.58, 4.66, -0.055, 'liso', 0xc23a3a);

  // Underside of the projecting upper floor
  const B1 = [6.75, 14.95];
  q3(U0, P(UB, 0.5), P(UB, VM), G0, Y1, 'concreto', SOFITO);
  q3(U0, G0, G1, U1, Y1, 'concreto', SOFITO);
  q3(U1, G1, [(G1[0] + B1[0]) / 2, (G1[1] + B1[1]) / 2], B1, Y1, 'concreto', SOFITO);

  // ---------- Party walls, patio and back ----------
  const pared = (p, q, y0, y1, col, hs) => {
    const F = marcoPared(p, q, 1);
    muro(F, 0, F.L, y0, y1, col, hs || []);
  };
  pared([XR, 0.016], [XR, 7.6], 0, 3.0, MEDIANERA);
  pared([XR, 0.22], [XR, 7.6], 3.0, YE, MEDIANERA);
  pared([XR, 7.6], [9.75, 7.6], 0, YE, STUCO2, [
    { a0: 1.0, a1: 2.2, y0: 3.95, y1: 5.2, nx: 2, trav: 0.7 }
  ]);
  pared([9.75, 7.6], [9.75, 10.5], 0, YE, STUCO2, [
    { a0: 0.8, a1: 2.0, y0: 3.95, y1: 5.2, nx: 2, trav: 0.7 }
  ]);
  pared([9.75, 10.5], [XR, 10.55], 0, YE, STUCO2);
  pared([XR, 10.55], [XR, 15.5], 0, YE, MEDIANERA);
  pared([XR, 15.5], B1, 0, Y1, STUCO2, [
    { a0: 1.0, a1: 2.4, y0: 1.1, y1: 2.4, nx: 2, trav: 0.7 },
    { a0: 3.9, a1: 5.3, y0: 1.1, y1: 2.4, nx: 2, trav: 0.7 }
  ]);
  pared([XR, 15.5], B1, Y1, YE, STUCO2, [
    { a0: 1.0, a1: 2.4, y0: 3.95, y1: 5.3, nx: 2, trav: 0.7 },
    { a0: 3.9, a1: 5.3, y0: 3.95, y1: 5.3, nx: 2, trav: 0.7 }
  ]);
  pared(B1, G1, 0, Y1, STUCO2);
  pared(B1, U1, Y1, YE, STUCO2);

  // ---------- Flat roof with deep eaves and stepped fascia ----------
  const A = [0, 7.3], B = [9.4, 1.0], J = [10.07, 2.12], R = [XR, 0.22],
        K = [9.88, 7.7], E = [XR, 7.7], I1 = [0.376, 7.7], K2 = [9.88, 10.35], I2 = [2.862, 10.35],
        C1 = [6.1, 13.8], C2 = [6.3, 15.1], N1 = [9.88, 13.8], N2 = [9.88, 15.42],
        S1 = [XR, 10.42], S2 = [XR, 15.68];
  const losas = [
    [A, B, J, K], [A, K, [5, 7.7], I1], [J, R, E, K], [I1, K, K2, I2],
    [I2, K2, N1, C1], [C1, N1, N2, C2], [K2, S1, S2, N2]
  ];
  for (const l of losas) {
    q3(l[0], l[1], l[2], l[3], YE, 'concreto', SOFITO);
    q3(l[0], l[1], l[2], l[3], YT - 0.08, 'concreto', TECHO);
  }
  const borde = [A, B, J, R, E, K, K2, S1, S2, C2, C1];
  for (let i = 0; i < borde.length; i++) {
    const F = marcoPared(borde[i], borde[(i + 1) % borde.length], 1);
    plano(F, 0, F.L, YE, YT - 0.09, 0, 'concreto', FASCIA);
    plano(F, 0, F.L, YT - 0.09, YT, 0, 'concreto', BORDE);
    // Inner lip of the roof edge
    cuad(F.pt(0, YT, 0), F.pt(F.L, YT, 0), F.pt(F.L, YT - 0.08, -0.12), F.pt(0, YT - 0.08, -0.12), 'concreto', BORDE);
  }
}
