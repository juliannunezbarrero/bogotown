export const medidas = { ancho: 8.0, fondo: 22.8, alto: 13.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c6149, BR2 = 0x8f5742, MARCO = 0x2b2a29, NEGRO = 0x1b1b1c, CONC = 0xa39c92;
  const X = 7.9, XG = 7.2;            // upper wall plane / recessed ground floor plane
  const ZC = 3.26, ZE = 20.16;        // upper corner and upper rear end
  const YS = 4.2, YR = 13.0, YT = 13.5;
  const K = Math.sqrt(1 + 0.4 * 0.4);
  const ux = 1 / K, uz = 0.4 / K;
  const LF = X * K, LG = XG * K;
  // point on the oblique front: s along it, o outwards, z0 = depth at x=0
  const P = (z0, s, y, o) => [s * ux + o * uz, y, z0 + s * uz - o * ux];
  const quadF = (z0, s0, s1, y0, y1, o, mat, col) =>
    cuad(P(z0, s0, y0, o), P(z0, s1, y0, o), P(z0, s1, y1, o), P(z0, s0, y1, o), mat, col);
  const barF = (z0, s0, s1, y0, y1, o, col) => {
    quadF(z0, s0, s1, y0, y1, o, 'metal', col);
    cuad(P(z0, s0, y0, 0), P(z0, s0, y0, o), P(z0, s0, y1, o), P(z0, s0, y1, 0), 'metal', col);
    cuad(P(z0, s1, y0, 0), P(z0, s1, y0, o), P(z0, s1, y1, o), P(z0, s1, y1, 0), 'metal', col);
    cuad(P(z0, s0, y1, 0), P(z0, s1, y1, 0), P(z0, s1, y1, o), P(z0, s0, y1, o), 'metal', col);
    cuad(P(z0, s0, y0, 0), P(z0, s1, y0, 0), P(z0, s1, y0, o), P(z0, s0, y0, o), 'metal', col);
  };
  const winF = (z0, s0, s1, y0, y1, divs, vid) => {
    const g = 0.06, o = 0.05;
    quadF(z0, s0, s1, y0, y1, 0.02, 'vidrio', vid);
    barF(z0, s0, s1, y0, y0 + g, o, MARCO);
    barF(z0, s0, s1, y1 - g, y1, o, MARCO);
    barF(z0, s0, s0 + g, y0, y1, o, MARCO);
    barF(z0, s1 - g, s1, y0, y1, o, MARCO);
    for (const d of divs) barF(z0, d - 0.025, d + 0.025, y0, y1, o, MARCO);
  };

  // ---------- GROUND FLOOR (recessed) + low rear annex ----------
  caja(0, XG, 0, YS, 3.78, 22.6, 'ladrillo', BR2);
  quadF(0.9, 0, LG, 0, YS, 0, 'ladrillo', BR2);
  pano('izq', 0.9, 3.78, 0, YS, 0, 'ladrillo', BR2);
  // annex parapet and clay tile coping
  caja(XG - 0.2, XG, YS, 4.4, ZE, 22.6, 'ladrillo', BR2);
  caja(0, XG - 0.2, YS, 4.4, 22.4, 22.6, 'ladrillo', BR2);
  caja(XG - 0.25, XG + 0.15, 4.4, 4.5, ZE, 22.65, 'liso', 0xa9784f);
  techo(0, XG - 0.2, ZE, 22.4, YS + 0.02, 'concreto', 0x8a857d);

  // ---------- UPPER VOLUME (three storeys, cantilevered) ----------
  caja(0, X, YS, YR, ZC, ZE, 'ladrillo', BR);
  quadF(0.1, 0, LF, YS, YT, 0, 'ladrillo', BR);
  pano('izq', 0.1, ZC, YS, YT, 0, 'ladrillo', BR);
  cuad([0, YS, 0.1], [X, YS, ZC], [X, YS, ZE], [0, YS, ZE], 'concreto', CONC);
  cuad([0, YR + 0.02, 0.1], [X, YR + 0.02, ZC], [X, YR + 0.02, ZE], [0, YR + 0.02, ZE], 'concreto', 0x77736d);
  // thin concrete edge at the overhang
  caja(X, X + 0.02, YS, YS + 0.1, ZC, ZE, 'concreto', CONC);
  quadF(0.1, 0, LF, YS, YS + 0.1, 0.02, 'concreto', CONC);
  // parapet
  caja(X - 0.2, X, YR, YT, ZC, ZE, 'ladrillo', BR);
  caja(0, 0.2, YR, YT, 0.3, ZE, 'ladrillo', BR);
  caja(0.2, X - 0.2, YR, YT, ZE - 0.2, ZE, 'ladrillo', BR);
  quadF(0.1, 0.08, LF - 0.1, YR, YT, -0.2, 'ladrillo', BR);
  cuad(P(0.1, 0, YT, 0), P(0.1, LF, YT, 0), P(0.1, LF - 0.1, YT, -0.2), P(0.1, 0.08, YT, -0.2), 'ladrillo', BR2);
  // low roof elements, hidden behind the parapet
  caja(1.2, 2.6, YR, 13.4, 11.5, 13, 'concreto', 0x99948b);
  caja(4.4, 5.4, YR, 13.3, 7.5, 8.5, 'metal', 0x9aa0a3);

  // ---------- UPPER WINDOWS ----------
  const sills = [5.5, 8.15, 10.8], H = 1.62;
  const cort = [0xa9adae, 0xb3a9a6, 0xb4babd];
  const ancha = [0xa3a7a8, 0x9da4a8, 0xa9b1b5];
  const w3 = [0x6d6a68, 0xc3cccf, 0x64808f];
  const w4 = [0x8b7f74, 0xc0c8ca, 0x7fa0b2];
  const side = 0.48;
  const VD = (a0, a1, y0, y1, l, r, nx, vid) => {
    const b0 = l ? a0 + side : a0, b1 = r ? a1 - side : a1;
    if (l) ventana('der', a0, b0, y0, y1, X, {vidrio: 0x5d676c, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 1, ny: 2});
    if (r) ventana('der', b1, a1, y0, y1, X, {vidrio: 0x5d676c, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 1, ny: 2});
    ventana('der', b0, b1, y0, y1, X, {vidrio: vid, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: nx, ny: 1});
  };
  for (let f = 0; f < 3; f++) {
    const y0 = sills[f], y1 = y0 + H;
    // long side facade
    VD(ZC + 0.01, ZC + 3.1, y0, y1, false, true, 2, cort[f]);
    VD(ZC + 4.05, ZC + 9.5, y0, y1, true, true, 2, ancha[f]);
    VD(ZC + 10.35, ZC + 13.4, y0, y1, true, true, 1, w3[f]);
    VD(ZC + 14.2, ZC + 16.65, y0, y1, true, false, 1, w4[f]);
    // oblique front facade
    winF(0.1, 0.8, 3.0, y0, y1, [1.3, 2.15], 0x7d868a);
    winF(0.1, 5.4, 6.95, y0, y1, [6.45], cort[f]);
    winF(0.1, 7.55, LF, y0, y1, [], cort[f]);
    // brick sill course
    caja(X, X + 0.03, y0 - 0.1, y0, ZC + 4.05, ZC + 9.5, 'ladrillo', BR2);
    // vents
    caja(X, X + 0.04, y0 - 0.5, y0 - 0.25, ZC + 4.25, ZC + 4.55, 'concreto', 0xb5ab9c);
    if (f > 0) caja(X, X + 0.04, y0 - 0.45, y0 - 0.22, ZC + 10.4, ZC + 10.65, 'concreto', 0xb5ab9c);
    // back (inferred)
    ventana('fondo', 1.2, 3.0, y0, y1, ZE, {vidrio: 0x7d888d, marco: MARCO, nx: 2});
    ventana('fondo', 4.9, 6.7, y0, y1, ZE, {vidrio: 0x7d888d, marco: MARCO, nx: 2});
  }
  // banner, building name, street plates
  aviso('der', ZC + 4.65, ZC + 8.9, 11.72, 12.3, X + 0.06, 'CONTADORES EXPRESS NYR', {fondo: 0xd9dcdd, tinta: 0x8c4a4a});
  aviso('der', ZC + 7.2, ZC + 9.1, 4.42, 4.66, X + 0.015, 'CALLE', {fondo: BR, tinta: 0xe2ddd4});
  pano('der', ZC + 0.12, ZC + 0.72, 4.42, 4.68, X + 0.03, 'liso', 0x1f6b4a);
  quadF(0.1, LF - 0.85, LF - 0.3, 4.42, 4.68, 0.03, 'liso', 0x1f6b4a);
  aviso('der', ZC + 11.5, ZC + 12.2, 5.95, 6.8, X + 0.06, 'SE ARRIENDA', {fondo: 0xe6e8ea, tinta: 0x35559a});

  // ---------- GROUND FLOOR OPENINGS ----------
  const gy0 = 2.65, gy1 = 4.08;
  const reja = (a0, a1, nx) => ventana('der', a0, a1, gy0, gy1, XG,
    {vidrio: 0x596064, marco: 0x353433, grosor: 0.045, saliente: 0.05, nx: nx, ny: 2});
  reja(ZC + 0.9, ZC + 2.8, 8);
  reja(ZC + 3.75, ZC + 5.8, 8);
  reja(ZC + 9.8, ZC + 13.9, 16);
  ventana('der', ZC + 14.9, ZC + 15.6, 3.45, 4.0, XG, {vidrio: 0x4c5356, marco: MARCO, grosor: 0.05, nx: 2});
  reja(ZC + 16.6, ZC + 18.8, 9);
  // white framed entrance
  ventana('der', ZC + 6.7, ZC + 8.95, 1.6, 4.05, XG, {vidrio: 0x9fb0b4, marco: 0xdfe3e2, grosor: 0.09, saliente: 0.07, nx: 4, ny: 3});
  caja(XG, XG + 0.08, 2.9, 3.2, ZC + 6.2, ZC + 6.4, 'liso', 0xd5d3cc);
  aviso('der', ZC + 10.5, ZC + 12.2, 3.3, 3.8, XG + 0.06, 'SE ARRIENDA', {fondo: 0xe8dedb, tinta: 0xb3262b});
  aviso('der', ZC + 17.2, ZC + 18.5, 3.3, 3.75, XG + 0.06, 'SE VENDE', {fondo: 0xe8dedb, tinta: 0xb3262b});
  aviso('der', ZC + 1.5, ZC + 2.4, 3.1, 3.7, XG + 0.06, 'SE VENDE', {fondo: 0xe6e4e0, tinta: 0xb3262b});
  // front ground windows with grilles
  const dv = (a, b, n) => { const r = []; for (let i = 1; i < n; i++) r.push(a + (b - a) * i / n); return r; };
  winF(0.9, 0.9, 3.1, gy0, gy1, dv(0.9, 3.1, 7), 0x596064);
  winF(0.9, 5.3, 6.9, gy0, gy1, dv(5.3, 6.9, 6), 0x596064);
  // semi-basement openings
  const sotF = (a, b, y1) => {
    quadF(0.9, a, b, 0.1, y1, 0.02, 'liso', NEGRO);
    for (const d of dv(a, b, 10)) quadF(0.9, d - 0.02, d + 0.02, 0.1, y1, 0.035, 'metal', 0x3a3a3b);
    barF(0.9, a, b, y1 - 0.06, y1, 0.05, MARCO);
  };
  sotF(0.9, 3.2, 1.35);
  sotF(4.3, 6.8, 1.75);
  // garage under the building
  pano('der', 16.4, 21.6, 0.05, 1.8, XG + 0.02, 'liso', NEGRO);
  for (let i = 0; i <= 26; i++) {
    const z = 16.4 + i * 0.2;
    pano('der', z - 0.02, z + 0.02, 0.05, 1.8, XG + 0.035, 'metal', 0x3d3d3f);
  }
  caja(XG, XG + 0.06, 1.8, 1.95, 16.3, 21.7, 'concreto', CONC);

  // ---------- ENTRANCE STAIR ----------
  caja(XG, 7.72, 0, 1.6, ZC + 6.4, 12.25, 'ladrillo', BR2);
  caja(XG, 7.74, 1.6, 1.64, ZC + 6.4, 12.25, 'concreto', CONC);
  for (let i = 0; i < 9; i++) {
    const z = 12.25 + i * 0.34;
    caja(XG, 7.7, 0, 1.44 - i * 0.16, z, z + 0.34, 'ladrillo', 0x86503d);
  }
  // sloping brick cheek of the stair
  cuad([7.74, 0, 12.25], [7.74, 0, 15.5], [7.74, 0.35, 15.5], [7.74, 1.95, 12.25], 'ladrillo', BR2);
  baranda('der', ZC + 6.45, 12.2, 1.64, 7.68, {alto: 0.9, color: NEGRO, cada: 0.2});

  // ---------- PERIMETER RAILING ----------
  caja(7.76, 7.9, 0, 0.3, 3.32, 22.6, 'ladrillo', BR2);
  caja(XG, 7.9, 0, 2.0, 22.4, 22.6, 'liso', 0xc9b09c);
  baranda('der', 3.35, 22.4, 0.3, 7.84, {alto: 1.7, color: NEGRO, cada: 0.17});
  for (const z of [3.4, 7.2, 10.6, 13.8, 16.3, 19.3, 22.3])
    caja(7.79, 7.88, 0, 2.05, z - 0.045, z + 0.045, 'metal', NEGRO);
  quadF(0.1, 0.05, LF - 0.05, 0, 0.3, -0.08, 'ladrillo', BR2);
  quadF(0.1, 0.05, LF - 0.05, 0.36, 0.42, -0.08, 'metal', NEGRO);
  quadF(0.1, 0.05, LF - 0.05, 1.9, 1.96, -0.08, 'metal', NEGRO);
  for (let i = 0; i <= 49; i++) {
    const s = 0.08 + i * 0.17;
    quadF(0.1, s - 0.015, s + 0.015, 0.25, 2.0, -0.08, 'metal', NEGRO);
  }
  // side return joining the front railing to the party wall
  caja(0, 0.12, 0, 2.0, 0.2, 1.0, 'ladrillo', BR2);
}
