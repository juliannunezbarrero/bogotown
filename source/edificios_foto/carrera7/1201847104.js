export const medidas = { ancho: 37.2, fondo: 26.3, alto: 38 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xecedee, B = 0x8c8a79, BD = 0x77766a, M = 0x3b3732, G = 0x4b5358, GD = 0x323a42;
  const CORT = 0x8d8874, NEG = 0x24262a;
  const Y0 = 4.3, H = 2.8, N = 11, YT = Y0 + N * H; // 35.1
  const YP = YT + 0.25;

  // horizontal face looking down (boxes have no underside)
  const sofito = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- MAIN VOLUMES ----------
  const vol = [
    [8, 13.7, 5.0, 15.2],      // left front body
    [13.7, 28, 5.7, 15.2],     // centre
    [28, 30.4, 2.9, 15.2],     // right wing, inner strip
    [30.4, 37, 2.5, 24.5],     // right wing, outer strip
    [8, 30.4, 15.2, 26]        // rear centre
  ];
  for (const [x0, x1, z0, z1] of vol) {
    caja(x0, x1, Y0, YP, z0, z1, 'liso', W);
    sofito(x0, x1, z0, z1, Y0, B);
  }
  // rear left wing, down to the ground
  caja(2.5, 8, 0, YP, 15, 26, 'liso', W);
  caja(6, 8, 0, YP - 0.3, 14.2, 15, 'liso', W);

  // beige band at the foot of the raised body
  caja(7.96, 13.74, Y0 - 0.12, Y0 + 0.16, 4.94, 5.1, 'liso', B);
  caja(13.7, 28, Y0 - 0.12, Y0 + 0.16, 5.64, 5.8, 'liso', B);
  caja(27.95, 30.4, Y0 - 0.12, Y0 + 0.16, 2.84, 3.0, 'liso', B);
  caja(30.36, 37.05, Y0 - 0.12, Y0 + 0.16, 2.44, 2.6, 'liso', B);
  caja(36.95, 37.05, Y0 - 0.12, Y0 + 0.16, 2.5, 24.5, 'liso', B);
  caja(7.95, 8.05, Y0 - 0.12, Y0 + 0.16, 5, 14.2, 'liso', B);

  // ---------- ROOF AND EAVES ----------
  const alero = (x0, x1, z0, z1) => {
    caja(x0, x1, YT + 0.1, YT + 0.85, z0, z1, 'concreto', BD);
    sofito(x0, x1, z0, z1, YT + 0.1, B);
  };
  alero(7.9, 14.1, 4.0, 6.6);
  alero(14.1, 27.2, 4.4, 7.2);
  alero(27.2, 30.4, 1.9, 7.2);
  alero(30.4, 37.15, 1.5, 4.6);
  alero(2.4, 8, 25.3, 26.2);
  // roof surfaces
  techo(8, 37, 5.7, 15.2, YP + 0.02, 'concreto', 0x8f8e88);
  techo(2.5, 30.4, 15.2, 26, YP + 0.02, 'concreto', 0x8f8e88);
  techo(30.4, 37, 15.2, 24.5, YP + 0.02, 'concreto', 0x8f8e88);
  // thin parapet copings
  caja(7.95, 8.15, YP, YP + 0.2, 6.6, 15.2, 'liso', BD);
  caja(2.45, 2.65, YP, YP + 0.2, 15, 25.4, 'liso', BD);
  caja(2.5, 8, YP, YP + 0.2, 14.95, 15.15, 'liso', BD);
  caja(36.85, 37.05, YP, YP + 0.2, 4.6, 24.5, 'liso', BD);
  caja(8, 30.4, YP, YP + 0.2, 25.85, 26.05, 'liso', BD);
  caja(30.4, 37, YP, YP + 0.2, 24.35, 24.55, 'liso', BD);
  // lift and machine room, set back
  caja(17, 24.5, YP, 37.8, 13, 19, 'liso', 0xdcdcd8);
  caja(16.8, 24.7, 37.75, 38, 12.8, 19.2, 'concreto', BD);
  pano('frente', 20, 21, YP, YP + 2, 12.98, 'metal', 0x55575a);

  // ---------- PROJECTING DARK GLASS BAY ----------
  const bx0 = 18.9, bx1 = 23.6, bz = 5.0;
  caja(bx0, bx1, Y0 + 0.1, YT + 0.1, bz, 5.75, 'vidrio', GD);
  sofito(bx0, bx1, bz, 5.75, Y0 + 0.1, B);
  for (let i = 0; i <= N; i++) {
    const y = Y0 + 0.1 + i * H;
    caja(bx0 - 0.05, bx1 + 0.05, y - 0.04, y + 0.08, bz - 0.06, 5.75, 'metal', NEG);
    if (i < N) {
      // lower fixed pane line
      caja(bx0 - 0.02, bx1 + 0.02, y + 0.95, y + 1.0, bz - 0.04, 5.72, 'metal', NEG);
      pano('frente', bx0 + 0.05, bx1 - 0.05, y + 1.02, y + H - 0.06, bz - 0.02, 'vidrio',
        i === 0 ? 0x80767c : i === 2 ? 0x85847a : i % 3 === 1 ? 0x46505a : 0x39424b);
    }
  }
  for (let k = 0; k <= 3; k++) {
    const x = bx0 + k * (bx1 - bx0) / 3;
    caja(x - 0.03, x + 0.03, Y0 + 0.1, YT + 0.1, bz - 0.05, bz + 0.02, 'metal', NEG);
  }
  baranda('frente', bx0, bx1, Y0 + 0.65, bz - 0.08, { alto: 1.1, color: NEG, cada: 1.55 });

  // ---------- WINDOWS, FLOOR BY FLOOR ----------
  for (let i = 0; i < N; i++) {
    const f = Y0 + i * H, a = f + 1.0, b = f + 2.72;
    const g1 = i === 0 ? 0x8a8287 : (i % 4 === 2 ? 0x687074 : G);
    const g2 = i === 0 ? CORT : (i % 3 === 1 ? 0x596064 : G);
    const g3 = i === 0 || i === 7 ? CORT : (i % 3 === 2 ? 0x6a6e6b : G);
    // front
    ventana('frente', 10.3, 13.4, a, b, 5.0, { vidrio: g1, marco: M, nx: 2 });
    ventana('frente', 15.7, 18.3, a, b, 5.7, { vidrio: g2, marco: M });
    pano('frente', 15.95, 16.0, a, b, 5.67, 'metal', M);
    ventana('frente', 23.85, 26.3, a, b, 5.7, { vidrio: g2, marco: M });
    ventana('frente', 28.95, 29.5, a, b, 2.9, { vidrio: GD, marco: M });
    ventana('frente', 31.7, 34.4, a, b, 2.5, { vidrio: g3, marco: M });
    // projecting dark sills
    caja(10.25, 13.45, a - 0.09, a, 4.88, 5.02, 'liso', M);
    caja(15.65, 18.35, a - 0.09, a, 5.58, 5.72, 'liso', M);
    caja(23.8, 26.35, a - 0.09, a, 5.58, 5.72, 'liso', M);
    caja(31.65, 34.45, a - 0.09, a, 2.38, 2.52, 'liso', M);
    // narrow window on the return of the right wing
    ventana('izq', 4.0, 4.55, a, b, 28, { vidrio: GD, marco: M });

    // rear left wing, face towards the street: staggered pair + glazed corner bay
    ventana('frente', 3.3, 4.3, f + 1.95, f + 2.5, 15, { vidrio: G, marco: M });
    ventana('frente', 4.35, 5.4, f + 1.3, f + 2.5, 15, { vidrio: GD, marco: M });
    caja(5.85, 7.5, f + 1.2, f + 2.5, 13.7, 14.25, 'vidrio', 0x505a5e);
    caja(5.8, 7.55, f + 1.08, f + 1.2, 13.65, 14.25, 'liso', M);
    caja(5.8, 7.55, f + 2.5, f + 2.6, 13.65, 14.25, 'liso', M);
    caja(6.62, 6.68, f + 1.2, f + 2.5, 13.66, 13.72, 'metal', M);
    sofito(5.8, 7.55, 13.65, 14.25, f + 1.08, B);

    // right side (inferred)
    ventana('der', 6.2, 8.6, a, b, 37, { vidrio: G, marco: M });
    ventana('der', 12.2, 13.2, a + 0.5, b, 37, { vidrio: GD, marco: M });
    ventana('der', 17.6, 20.2, a, b, 37, { vidrio: G, marco: M });

    // back (inferred)
    ventana('fondo', 4.2, 6.6, a, b, 26, { vidrio: G, marco: M });
    ventana('fondo', 10.4, 13.0, a, b, 26, { vidrio: G, marco: M });
    ventana('fondo', 15.6, 16.6, a + 0.5, b, 26, { vidrio: GD, marco: M });
    ventana('fondo', 19.0, 20.0, a + 0.5, b, 26, { vidrio: GD, marco: M });
    ventana('fondo', 23.6, 26.2, a, b, 26, { vidrio: G, marco: M });
    ventana('fondo', 32.4, 35.0, a, b, 24.5, { vidrio: G, marco: M });
  }

  // ---------- LEFT SIDE: CONTINUOUS DARK VERTICAL STRIP ----------
  pano('izq', 7.4, 8.5, Y0 + 0.16, YT, 7.97, 'vidrio', 0x2b2527);
  caja(7.93, 8.02, Y0 + 0.16, YT, 7.34, 7.42, 'metal', NEG);
  caja(7.93, 8.02, Y0 + 0.16, YT, 8.48, 8.56, 'metal', NEG);
  for (let i = 0; i < N; i++) {
    const f = Y0 + i * H;
    caja(7.93, 8.02, f + 0.95, f + 1.03, 7.4, 8.5, 'metal', NEG);
    caja(7.93, 8.02, f + 2.62, f + 2.72, 7.4, 8.5, 'metal', NEG);
    const c = i === 0 ? 0x8b8284 : i === N - 1 ? 0x8b9698 : i === N - 2 ? 0x77694a : i % 2 ? 0x3d2229 : 0x3a332c;
    pano('izq', 7.44, 8.46, f + 1.05, f + 2.6, 7.955, 'vidrio', c);
  }
  // downpipe at the left front corner
  caja(8.35, 8.45, Y0, YT + 0.1, 4.92, 5.02, 'metal', 0xc4c6c6);

  // ---------- OPEN GROUND FLOOR ON PILOTIS ----------
  caja(8, 30.4, 0, Y0, 10.5, 25.9, 'liso', 0xd8d8d2);
  caja(30.4, 36.8, 0, Y0, 10.5, 24.4, 'liso', 0xd8d8d2);
  const col = (x, z, w, d) => {
    caja(x - w / 2, x + w / 2, 0, Y0, z, z + d, 'concreto', B);
    caja(x - w / 2 - 0.06, x + w / 2 + 0.06, 0, 0.25, z - 0.06, z + d + 0.06, 'concreto', BD);
  };
  col(13.7, 5.3, 0.85, 1.5);
  col(8.6, 5.3, 0.85, 1.5);
  col(18.9, 6.4, 0.85, 1.3);
  col(24.4, 6.0, 0.9, 1.6);
  col(29.0, 3.2, 1.0, 1.6);
  col(34.4, 2.8, 1.0, 1.6);
  col(36.3, 8.4, 0.9, 1.2);
  // planters against the ground-floor wall
  caja(8, 16.6, 0, 1.3, 9.4, 10.5, 'concreto', B);
  caja(8, 16.6, 1.3, 1.42, 9.32, 10.5, 'concreto', BD);
  caja(25.2, 36.8, 0, 1.3, 9.4, 10.5, 'concreto', B);
  caja(25.2, 36.8, 1.3, 1.42, 9.32, 10.5, 'concreto', BD);
  // dark service openings on the back wall
  pano('frente', 11, 15.6, 1.42, 3.9, 10.47, 'liso', 0x3a3b38);
  ventana('frente', 31.2, 32, 1.7, 3.7, 10.5, { vidrio: GD, marco: M });
  // entrance: steps, landing, glazed lobby
  for (let s = 0; s < 5; s++)
    caja(17.4 + s * 0.12, 24.8 - s * 0.12, s * 0.16, (s + 1) * 0.16, 8.0 + s * 0.32, 10.5, 'concreto', 0xa9a69a);
  ventana('frente', 17.9, 20.1, 0.8, 3.7, 10.5, { vidrio: GD, marco: M, nx: 2 });
  ventana('frente', 20.2, 22.2, 0.8, 3.7, 10.5, { vidrio: 0x3c4244, marco: 0x5a4632, nx: 2, grosor: 0.1 });
  ventana('frente', 22.3, 24.4, 0.8, 3.7, 10.5, { vidrio: GD, marco: M, nx: 2 });
  // service doors at the back
  pano('fondo', 12, 14.4, 0, 2.5, 25.94, 'metal', 0x6b6d6c);
  ventana('fondo', 18, 21, 1.2, 2.8, 25.9, { vidrio: G, marco: M, nx: 2 });

  // ---------- OBLIQUE ENTRANCE CANOPY ----------
  const P = [[18.7, 5.75], [22.4, -1.0], [29.7, 0.5], [28.0, 5.75]];
  const cy0 = 4.42, cy1 = 4.98;
  const at = (p, y) => [p[0], y, p[1]];
  cuad(at(P[0], cy1), at(P[1], cy1), at(P[2], cy1), at(P[3], cy1), 'concreto', 0x9a988a);
  cuad(at(P[0], cy0 - 0.2), at(P[1], cy0), at(P[2], cy0), at(P[3], cy0 - 0.2), 'liso', 0xa5a291);
  cuad(at(P[0], cy0 - 0.2), at(P[1], cy0), at(P[1], cy1), at(P[0], cy1), 'concreto', B);
  cuad(at(P[1], cy0), at(P[2], cy0), at(P[2], cy1), at(P[1], cy1), 'concreto', B);
  cuad(at(P[2], cy0), at(P[3], cy0 - 0.2), at(P[3], cy1), at(P[2], cy1), 'concreto', B);

  // ---------- LOW LEFT ANNEX WITH TERRACE ----------
  caja(0.2, 8, 0, 4.6, 9.9, 15, 'liso', 0xe4e5e2);            // recessed white wall
  caja(0.2, 8, 0, 1.4, 9.0, 9.9, 'concreto', B);              // planter
  caja(0.2, 8, 1.4, 1.55, 8.9, 9.95, 'concreto', BD);
  caja(0.2, 8, 3.55, 4.6, 9.0, 9.95, 'concreto', B);          // upper beam
  sofito(0.2, 8, 9.0, 9.9, 3.55, BD);
  caja(0.1, 8, 4.6, 4.75, 8.9, 15, 'concreto', BD);           // terrace slab
  caja(0.1, 0.6, 0, 4.6, 8.9, 15, 'concreto', B);             // end pier
  caja(0.2, 2.5, 0, 3.2, 15, 26, 'concreto', B);              // rear service strip
  for (const x of [3.0, 6.0]) {
    caja(x - 0.1, x + 0.1, 0.7, 0.9, 8.88, 9.02, 'metal', NEG);
    caja(x - 0.1, x + 0.1, 3.95, 4.15, 8.88, 9.02, 'metal', NEG);
  }
  baranda('frente', 3.4, 7.95, 4.75, 9.1, { alto: 1.4, color: NEG, cada: 0.2 });
  baranda('izq', 9.1, 14.9, 4.75, 3.4, { alto: 1.4, color: NEG, cada: 0.25 });
}
