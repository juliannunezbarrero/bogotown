export const medidas = { ancho: 39.8, fondo: 26.1, alto: 21.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x86654f, LAD2 = 0x74543f, LADB = 0x6b4a38, AZUL = 0x8f9db0, AZUL2 = 0x7b899c;
  const MARCO = 0x2f2925, TUBO = 0x4a3028, OSC = 0x25272a, LOSA = 0x8c8a85;
  const S = 2.9, H = 2.6, TOP = 19.9, TOPA = 20.4, ROOF = 19.3;
  const PAL = [0xb4bcbf, 0x6d777d, 0xa3adb1, 0x59636a, 0xc0c4c2, 0x7f8a90, 0x4a5359];

  // Oblique facade frame: origin, direction (to the viewer's right), outward normal
  const marcoF = (ox, oz, dx, dz, nx, nz) => (s, y, o) => [ox + dx * s + nx * o, y, oz + dz * s + nz * o];
  const q = (f, s0, s1, y0, y1, o, m, c) =>
    cuad(f(s0, y0, o), f(s1, y0, o), f(s1, y1, o), f(s0, y1, o), m, c);
  const lado = (f, s, y0, y1, o0, o1, m, c) =>
    cuad(f(s, y0, o0), f(s, y0, o1), f(s, y1, o1), f(s, y1, o0), m, c);
  const plano = (f, s0, s1, y, o0, o1, m, c) =>
    cuad(f(s0, y, o0), f(s1, y, o0), f(s1, y, o1), f(s0, y, o1), m, c);
  const bloque = (f, s0, s1, y0, y1, o0, o1, m, c) => {
    q(f, s0, s1, y0, y1, o1, m, c);
    lado(f, s0, y0, y1, o0, o1, m, c);
    lado(f, s1, y0, y1, o0, o1, m, c);
    plano(f, s0, s1, y1, o0, o1, m, c);
    plano(f, s0, s1, y0, o0, o1, m, c);
  };
  const vent = (f, s0, s1, y0, y1, vid, vs, hs, sill, base) => {
    const b = base || 0, g = 0.06, o = b + 0.07;
    q(f, s0, s1, y0, y1, b + 0.03, 'vidrio', vid);
    q(f, s0, s1, y0, y0 + g, o, 'metal', MARCO);
    q(f, s0, s1, y1 - g, y1, o, 'metal', MARCO);
    q(f, s0, s0 + g, y0 + g, y1 - g, o, 'metal', MARCO);
    q(f, s1 - g, s1, y0 + g, y1 - g, o, 'metal', MARCO);
    lado(f, s0, y0, y1, b, o, 'metal', MARCO);
    lado(f, s1, y0, y1, b, o, 'metal', MARCO);
    plano(f, s0, s1, y1, b, o, 'metal', MARCO);
    plano(f, s0, s1, y0, b, o, 'metal', MARCO);
    for (const v of vs) {
      const c = s0 + (s1 - s0) * v;
      q(f, c - 0.03, c + 0.03, y0 + g, y1 - g, b + 0.06, 'metal', MARCO);
    }
    for (const h of hs) {
      const c = y0 + (y1 - y0) * h;
      q(f, s0 + g, s1 - g, c - 0.03, c + 0.03, b + 0.055, 'metal', MARCO);
    }
    if (sill) bloque(f, s0 - 0.08, s1 + 0.08, y0 - 0.13, y0, b, b + 0.1, 'ladrillo', LADB);
  };
  const rend = (f, s0, s1, y1) => {
    q(f, s0, s1, y1 - 0.3, y1, 0.02, 'metal', 0x1d1c1c);
    q(f, s0, s1, y1 - 0.17, y1 - 0.13, 0.035, 'metal', 0x55504b);
    bloque(f, s0 - 0.05, s1 + 0.05, y1 - 0.42, y1 - 0.3, 0, 0.08, 'ladrillo', LADB);
  };

  // Plan points
  const O = [18.4, 1.09], A = [34.2, 7.35], P1 = [35.33, 6.94], P2 = [39.65, 12.94];
  const R1 = [39.1, 13.5], R2 = [39.1, 25.9], BL = [18.4, 25.9], M = [34.2, 25.9];
  const muro = (a, b, y0, y1, m, c) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  const losa = (a, b, c, d, y, m, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], m, col);

  const FM = marcoF(O[0], O[1], 0.9297, 0.3684, 0.3684, -0.9297);   // main brick facade, 17 m
  const FA = marcoF(P1[0], P1[1], 0.5843, 0.8116, 0.8116, -0.5843); // blue facade, 7.39 m
  const FR = marcoF(39.1, 13.5, 0, 1, 1, 0);                        // right brick facade, 12.4 m
  const FI = marcoF(18.4, 1.09, 0, 1, -1, 0);                       // left side

  // ---------- Upper volume ----------
  const B0 = 7.4, B1 = 8.7, PB = 0.95; // recessed balconies
  q(FM, 0, B0, S, TOP, 0, 'ladrillo', LAD);
  q(FM, B1, 17, S, TOP, 0, 'ladrillo', LAD);
  let yAnt = S;
  for (let i = 0; i < 6; i++) {
    const yb = 3.65 + i * H, yt = 5.55 + i * H;
    q(FM, B0, B1, yAnt, yb, 0, 'ladrillo', LAD);
    q(FM, B0, B1, yb, yt, -PB, 'ladrillo', LAD2);
    lado(FM, B0, yb, yt, -PB, 0, 'ladrillo', LAD2);
    lado(FM, B1, yb, yt, -PB, 0, 'ladrillo', LAD2);
    plano(FM, B0, B1, yb, -PB, 0, 'ladrillo', LADB);
    plano(FM, B0, B1, yt, -PB, 0, 'concreto', 0x9a958c);
    vent(FM, B0 + 0.35, B1 - 0.1, yb + 0.75, yt - 0.12, PAL[(i * 3 + 1) % 7], [0.5], [], true, -PB);
    // Toothed brickwork at the edges of the recess
    for (let k = 0; k < 5; k++) {
      const y = yb + 0.15 + k * 0.36;
      bloque(FM, B0, B0 + 0.12, y, y + 0.15, -0.3, 0.03, 'ladrillo', LADB);
      q(FM, B1, B1 + 0.12, y, y + 0.15, 0.02, 'ladrillo', LADB);
    }
    yAnt = yt;
  }
  q(FM, B0, B1, yAnt, TOP, 0, 'ladrillo', LAD);

  muro(R1, R2, S, TOP, 'ladrillo', LAD);
  muro(O, [18.4, 14.9], S, TOP, 'ladrillo', LAD);
  pano('fondo', 18.4, 39.1, S, TOP, 25.9, 'ladrillo', LAD);
  // Blue volume
  muro(A, P1, S, TOPA, 'liso', AZUL2);
  muro(P1, P2, S, TOPA, 'liso', AZUL);
  muro(P2, R1, S, TOPA, 'liso', AZUL2);
  muro(R1, A, ROOF, TOPA, 'liso', AZUL2);
  losa(A, P1, P2, R1, TOPA, 'liso', 0x9aa6b5);
  losa(A, P1, P2, R1, S, 'liso', AZUL2);
  // Roof and soffit
  losa(O, A, M, BL, ROOF, 'concreto', LOSA);
  losa(A, R1, R2, M, ROOF, 'concreto', LOSA);
  losa(O, A, M, BL, S, 'concreto', 0x55504a);
  losa(A, R1, R2, M, S, 'concreto', 0x55504a);

  // Left rear wing
  caja(3.9, 18.4, 0, ROOF, 14.9, 25.9, 'ladrillo', LAD);
  techo(3.9, 18.4, 14.9, 25.9, ROOF + 0.02, 'concreto', LOSA);
  caja(3.9, 18.4, ROOF, TOP, 14.9, 15.1, 'ladrillo', LAD);
  caja(3.9, 18.4, ROOF, TOP, 25.7, 25.9, 'ladrillo', LAD);
  caja(3.9, 4.1, ROOF, TOP, 15.1, 25.7, 'ladrillo', LAD);
  caja(0.1, 3.9, 0, 3, 14.9, 17.4, 'ladrillo', LAD2);

  // Parapet copings and roof housing
  bloque(FM, 0, 17, TOP - 0.1, TOP + 0.03, -0.2, 0.04, 'ladrillo', LADB);
  bloque(FR, 0, 12.4, TOP - 0.1, TOP + 0.03, -0.2, 0.04, 'ladrillo', LADB);
  bloque(FI, 0, 13.8, TOP - 0.1, TOP + 0.03, -0.2, 0.04, 'ladrillo', LADB);
  caja(18.4, 39.1, TOP - 0.1, TOP + 0.03, 25.7, 25.93, 'ladrillo', LADB);
  caja(23, 27.5, ROOF, 21.5, 16.5, 21, 'ladrillo', LAD2);
  caja(22.9, 27.6, 21.45, 21.6, 16.4, 21.1, 'concreto', LOSA);

  // Soldier course above the overhang
  q(FM, 0, 17, S, S + 0.27, 0.025, 'ladrillo', LADB);
  q(FR, 0, 12.4, S, S + 0.27, 0.025, 'ladrillo', LADB);
  q(FI, 0, 13.8, S, S + 0.27, 0.025, 'ladrillo', LADB);

  // ---------- Windows of the six upper storeys ----------
  for (let i = 0; i < 6; i++) {
    const y0 = 3.9 + i * H, y1 = 5.5 + i * H;
    const c = k => PAL[(i * 2 + k * 3 + (i * k) % 3) % 7];
    // Main facade
    vent(FM, 1.5, 3.2, y0, y1, c(1), [0.72], [], true);
    rend(FM, 4.1, 4.7, y1);
    vent(FM, 4.9, 6.9, y0 - 0.1, y1, c(2), [0.3, 0.7], [0.25], true);
    vent(FM, 9.1, 10.7, y0, y1, c(4), [0.27], [], true);
    rend(FM, 11.7, 12.4, y1);
    vent(FM, 13.4, 15, y0, y1, c(0), [0.72], [], true);
    // Blue facade
    vent(FA, 0.8, 3.25, y0 - 0.15, y1, c(3), [0.17], [0.25], false);
    vent(FA, 4.05, 6.6, y0 - 0.15, y1, i === 0 ? 0xa98436 : c(5), [0.83], [0.25], false);
    if (i > 0) q(FA, 0, 7.39, S + i * H - 0.01, S + i * H + 0.02, 0.012, 'liso', AZUL2);
    // Right facade
    vent(FR, 1.3, 2.8, y0, y1, i === 0 ? 0xb8963f : c(2), [0.7], [], true);
    rend(FR, 3.7, 4.35, y1);
    vent(FR, 5.2, 6.7, y0, y1, i === 0 ? 0xb5ab84 : c(0), [0.3], [], true);
    vent(FR, 7.6, 9.1, y0, y1, c(4), [0.7], [], true);
    vent(FR, 10.4, 11.9, y0, y1, c(6), [0.5], [], true);
    // Left side
    vent(FI, 5, 6.6, y0, y1, c(5), [0.3], [], true);
    // Front and left side of the rear wing
    for (let j = 0; j < 3; j++) {
      const x = 5.6 + j * 4.3;
      ventana('frente', x, x + 1.7, y0, y1, 14.9, {vidrio: c(j + 1), marco: MARCO, nx: 2, ny: 1});
    }
    for (let j = 0; j < 2; j++) {
      const z = 17.8 + j * 4.2;
      ventana('izq', z, z + 1.6, y0, y1, 3.9, {vidrio: c(j), marco: MARCO, nx: 2, ny: 1});
    }
    // Back
    for (let j = 0; j < 8; j++) {
      const x = 5.6 + j * 4.2;
      ventana('fondo', x, x + 1.7, y0, y1, 25.9, {vidrio: c(j), marco: MARCO, nx: 2, ny: 1});
    }
  }

  // Downpipes
  for (const s of [8.88, 15.2]) bloque(FM, s, s + 0.09, S, TOP, 0, 0.09, 'metal', TUBO);
  for (const s of [4.75, 7.1, 9.6]) bloque(FR, s, s + 0.08, S, TOP, 0, 0.08, 'metal', TUBO);
  bloque(FI, 4.7, 4.79, S, TOP, 0, 0.09, 'metal', TUBO);

  // Building name in small dark letters above the entrance (two lines)
  for (let k = 0; k < 22; k++) {
    if (k === 5 || k === 10 || k === 13 || k === 16) continue;
    const s = 5.2 + k * 0.11;
    q(FM, s, s + 0.065, 3.45, 3.56, 0.03, 'metal', 0x2a211c);
    if (k > 5 && k < 17) q(FM, s, s + 0.065, 3.27, 3.37, 0.03, 'metal', 0x2a211c);
  }

  // ---------- Recessed ground floor ----------
  const FG = marcoF(18.4, 1.95, 0.9297, 0.3684, 0.3684, -0.9297);
  const LG = 19.146, G1 = [36.2, 9.004], G2 = [38.4, 12.5];
  const E0 = 5.3, E1 = 7.9, PE = 1.4;
  q(FG, 0, E0, 0, S, 0, 'ladrillo', LAD2);
  q(FG, E1, LG, 0, S, 0, 'ladrillo', LAD2);
  lado(FG, E0, 0, S, -PE, 0, 'ladrillo', LAD2);
  lado(FG, E1, 0, S, -PE, 0, 'ladrillo', LAD2);
  q(FG, E0, E1, 0, S, -PE, 'ladrillo', LADB);
  plano(FG, E0, E1, 0.05, -PE, 0, 'concreto', 0x77726a);
  vent(FG, 6.1, 7.85, 0.05, 2.6, 0x8a9896, [0.5], [], false, -PE);
  for (const s of [1.2, 3.3, 9.15, 10.95])
    vent(FG, s, s + 0.88, 1.45, 2.4, 0x7e8f97, [0.5], [0.33, 0.66], true);
  muro(G1, G2, 0, S, 'ladrillo', LAD2);
  muro(G2, [38.4, 25.9], 0, S, 'ladrillo', LAD2);
  muro([18.4, 1.95], [18.4, 14.9], 0, S, 'ladrillo', LAD2);
  pano('fondo', 18.4, 38.4, 0, S, 25.9, 'ladrillo', LAD2);

  // Garage gates on the right side, with diagonal slats
  const FP = marcoF(38.4, 0, 0, 1, 1, 0);
  for (const [z0, z1] of [[17, 19.9], [20.6, 23.6]]) {
    q(FP, z0, z1, 0, 2.75, 0.03, 'metal', OSC);
    bloque(FP, z0 - 0.08, z0, 0, 2.83, 0, 0.1, 'metal', 0x1b1c1e);
    bloque(FP, z1, z1 + 0.08, 0, 2.83, 0, 0.1, 'metal', 0x1b1c1e);
    bloque(FP, z0, z1, 2.75, 2.83, 0, 0.1, 'metal', 0x1b1c1e);
    const w = (z1 - z0) / 2;
    for (let p = 0; p < 2; p++) {
      const a = z0 + p * w;
      q(FP, a + w - 0.03, a + w + 0.03, 0, 2.75, 0.06, 'metal', 0x3d4043);
      for (let k = 0; k < 7; k++) {
        const y = 0.12 + k * 0.23;
        const ya = p ? y + 0.95 : y, yb = p ? y : y + 0.95;
        cuad(FP(a, ya, 0.05), FP(a + w, yb, 0.05), FP(a + w, yb + 0.05, 0.05), FP(a, ya + 0.05, 0.05), 'metal', 0x44474a);
      }
    }
  }
  aviso('der', 21.9, 22.5, 1.55, 1.8, 38.48, 'GARAJE', {fondo: 0xd9622b, tinta: 0x1d1d1d});
  aviso('der', 23.85, 24.4, 1.1, 1.75, 38.43, 'NO PARQUEAR', {fondo: 0xf0eeea, tinta: 0xc0302a});

  // Rear ground-floor openings
  for (let j = 0; j < 7; j++) {
    const x = 6 + j * 4.4;
    ventana('fondo', x, x + 1.1, 1.5, 2.4, 25.9, {vidrio: 0x6d777d, marco: MARCO, nx: 2, ny: 1});
  }
  ventana('frente', 1.2, 2.6, 1.2, 2.3, 14.9, {vidrio: 0x6d777d, marco: MARCO, nx: 2, ny: 1});
}
