export const medidas = { ancho: 25.5, fondo: 17.8, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694a, BR2 = 0x95573c, DK = 0x45494b, DK2 = 0x2b2d30, FR = 0x17191b;
  const GR = 0xa19d93, GL = 0x64737f, GC = 0xb4bcbf, GD = 0x3c4750;
  const S = 3.9, TOP = 16.3, ROOF = 15.3;
  const F = [4.1, 6.85, 9.6, 12.35];
  const XS = 25.2; // brick plane of the right facade
  const XD = 25.02; // recessed dark plane of the right facade
  const ZD = 0.24; // recessed dark plane of the main facade

  // box with an underside
  const bloque = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };
  const V = (cara, a0, a1, y0, y1, p, nx, ny, vidrio) =>
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vidrio, marco: FR, nx: nx, ny: ny, grosor: 0.07, saliente: 0.06});

  // ---------- UPPER MASSING ----------
  bloque(0.05, 25.0, S, ROOF, 0.25, 7.6, 'concreto', GR);
  bloque(4.1, 25.0, S, ROOF, 7.6, 14.2, 'concreto', GR);
  bloque(4.1, 12.15, S, ROOF, 14.2, 17.6, 'concreto', GR);
  bloque(17.05, 25.0, S, ROOF, 14.2, 17.6, 'concreto', GR);
  pano('frente', 0.05, 25.0, S, 15, ZD, 'concreto', DK);
  pano('der', 0.25, 17.6, S, 15, 25.01, 'concreto', DK);

  // ---------- GROUND FLOOR MASSING (set back) ----------
  caja(0.05, 24.8, 0, S, 4, 7.6, 'liso', DK);
  caja(4.1, 24.8, 0, S, 7.6, 14.2, 'liso', DK);
  caja(4.1, 12.15, 0, S, 14.2, 17.5, 'liso', DK);
  caja(17.05, 24.8, 0, S, 14.2, 17.5, 'liso', DK);
  caja(0.05, 0.4, 0, S, 0.25, 4, 'concreto', GR);
  caja(6.3, 16.2, 0, S, 1.8, 4, 'liso', DK);
  caja(22.2, 24.8, 0, S, 0.4, 4, 'liso', DK);
  pano('izq', 0.25, 7.6, 0, S, 0.04, 'concreto', GR);

  // ---------- BRICK SKIN, MAIN FACADE ----------
  const bf = (a0, a1, y0, y1) => bloque(a0, a1, y0, y1, 0, 0.25, 'ladrillo', BR);
  bf(0, 5.9, S, 9.5);
  bf(0, 0.5, 9.5, 14.85);
  bf(10.9, 14.7, S, 10.7);
  bf(17.3, 24.1, S, 10.15);
  bf(0, XS, 14.85, TOP);

  // ---------- BRICK SKIN, RIGHT FACADE ----------
  const bs = (z0, z1, y0, y1) => bloque(25.0, XS, y0, y1, z0, z1, 'ladrillo', BR);
  bs(1.25, 7.0, S, 14.85);
  bs(9.85, 17.6, S, 9.2);
  bs(7.0, 17.6, 9.2, 9.7);
  bs(16.6, 17.6, 9.7, 14.85);
  bs(13.15, 16.6, 12.1, 14.85);
  bs(0.25, 17.6, 14.85, TOP);

  // soldier-course bands
  for (const r of [[0, 5.9], [10.9, 14.7], [17.3, 24.1]])
    pano('frente', r[0], r[1], S, S + 0.5, -0.01, 'ladrillo', BR2);
  pano('der', 1.25, 7.0, S, S + 0.5, XS + 0.01, 'ladrillo', BR2);
  pano('der', 9.85, 17.6, S, S + 0.5, XS + 0.01, 'ladrillo', BR2);
  pano('frente', 0, XS, TOP - 0.22, TOP, -0.01, 'ladrillo', BR2);
  pano('der', 0, 17.6, TOP - 0.22, TOP, XS + 0.01, 'ladrillo', BR2);

  // parapets on the remaining edges
  caja(0.05, 0.25, ROOF, TOP, 0.25, 7.6, 'concreto', GR);
  caja(0.25, 4.3, ROOF, TOP, 7.4, 7.6, 'concreto', GR);
  caja(4.1, 4.3, ROOF, TOP, 7.6, 17.6, 'concreto', GR);
  caja(4.3, 12.15, ROOF, TOP, 17.4, 17.6, 'concreto', GR);
  caja(11.95, 12.15, ROOF, TOP, 14.2, 17.4, 'concreto', GR);
  caja(11.95, 17.25, ROOF, TOP, 14.0, 14.2, 'concreto', GR);
  caja(17.05, 17.25, ROOF, TOP, 14.2, 17.4, 'concreto', GR);
  caja(17.05, 25.0, ROOF, TOP, 17.4, 17.6, 'concreto', GR);

  // ---------- GLAZED CORNER BAY ----------
  bloque(24.1, 25.35, S - 0.15, 14.85, -0.15, 0.8, 'liso', DK);
  bloque(24.1, 25.24, S - 0.15, 14.85, 0.8, 1.28, 'liso', DK);
  for (let k = 0; k < 4; k++) {
    const f = F[k];
    V('frente', 24.17, 25.32, f + 0.4, f + 2.4, -0.15, 1, 2, GL);
    V('der', -0.1, 0.75, f + 0.4, f + 2.4, 25.35, 1, 2, GL);
    bloque(24.1, 25.42, f + 0.24, f + 0.34, -0.23, 0.82, 'ladrillo', BR);
  }

  // ---------- RAILINGS WITH HORIZONTAL BARS ----------
  const railF = (a0, a1, y) => {
    bloque(a0, a1, y - 0.14, y, -0.32, 0.25, 'liso', DK2);
    for (let i = 0; i < 5; i++) {
      const h = y + 0.18 + i * 0.19;
      caja(a0, a1, h, h + 0.04, -0.32, -0.28, 'metal', FR);
      caja(a0, a0 + 0.04, h, h + 0.04, -0.28, 0.25, 'metal', FR);
      caja(a1 - 0.04, a1, h, h + 0.04, -0.28, 0.25, 'metal', FR);
    }
    const n = Math.max(1, Math.round((a1 - a0) / 1.15));
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.05) * i / n;
      caja(x, x + 0.05, y, y + 0.98, -0.33, -0.27, 'metal', FR);
    }
  };
  const railS = (z0, z1, y) => {
    bloque(25.0, 25.37, y - 0.12, y, z0, z1, 'liso', DK2);
    for (let i = 0; i < 5; i++) {
      const h = y + 0.18 + i * 0.18;
      caja(25.33, 25.37, h, h + 0.035, z0, z1, 'metal', FR);
    }
    const n = Math.max(1, Math.round((z1 - z0) / 1.15));
    for (let i = 0; i <= n; i++) {
      const z = z0 + (z1 - z0 - 0.05) * i / n;
      caja(25.32, 25.38, y, y + 0.94, z, z + 0.05, 'metal', FR);
    }
  };

  // ---------- MAIN FACADE WINDOWS ----------
  const sillF = (a0, a1, y) => caja(a0 - 0.06, a1 + 0.06, y - 0.1, y, -0.07, 0.02, 'ladrillo', BR2);
  for (let k = 0; k < 2; k++) {
    const f = F[k];
    V('frente', 0.9, 2.5, f + 1, f + 2.4, 0, 2, 1, GC); sillF(0.9, 2.5, f + 1);
    V('frente', 2.8, 3.35, f + 1.75, f + 2.3, 0, 2, 1, GD); sillF(2.8, 3.35, f + 1.75);
    V('frente', 3.75, 5.6, f + 1, f + 2.4, 0, 2, 1, GL); sillF(3.75, 5.6, f + 1);
    pano('frente', 3.8, 5.55, f + 2.07, f + 2.12, -0.05, 'metal', FR);
    V('frente', 6.1, 10.7, f + 0.2, f + 2.35, ZD, 4, 1, GC);
    railF(6.0, 10.8, f + 0.1);
    V('frente', 14.95, 17.1, f + 0.2, f + 2.35, ZD, 2, 1, GL);
    railF(14.8, 17.2, f + 0.1);
    V('frente', 18.5, 20.9, f + 1, f + 2.45, 0, 2, 1, k ? GL : GC); sillF(18.5, 20.9, f + 1);
  }
  aviso('frente', 19.95, 20.65, F[0] + 1.6, F[0] + 2.05, -0.08, 'SE VENDE', {fondo: 0xf0eeea, tinta: 0xc02a30});
  // storey 4
  V('frente', 0.8, 5.4, F[2] + 0.75, F[2] + 2.15, ZD, 4, 1, GC);
  aviso('frente', 2.75, 3.45, F[2] + 1.1, F[2] + 1.65, 0.15, 'SE VENDE', {fondo: 0xf0eeea, tinta: 0xc02a30});
  V('frente', 6.1, 10.7, F[2] + 0.2, F[2] + 2.3, ZD, 4, 1, GL);
  railF(6.0, 10.8, F[2] + 0.1);
  V('frente', 11.0, 14.6, F[2] + 1.3, F[2] + 2.3, ZD, 4, 1, GL);
  V('frente', 14.95, 17.1, F[2] + 0.2, F[2] + 2.3, ZD, 2, 1, GC);
  railF(14.8, 17.2, F[2] + 0.1);
  V('frente', 21.05, 24.0, F[2] + 0.62, F[2] + 2.25, ZD, 3, 1, GL);
  // double-height glazing
  V('frente', 18.5, 20.75, F[2] + 0.62, F[3] + 2.45, ZD, 2, 4, GC);
  // storey 5
  V('frente', 0.7, 1.35, F[3] + 1.75, F[3] + 2.3, ZD, 2, 1, GD);
  V('frente', 1.9, 4.8, F[3] + 0.2, F[3] + 2.4, ZD, 3, 1, GC);
  railF(1.8, 4.9, F[3] + 0.1);
  V('frente', 5.6, 10.3, F[3] + 0.2, F[3] + 2.4, ZD, 4, 1, GL);
  railF(5.5, 10.4, F[3] + 0.1);
  V('frente', 11.3, 14.5, F[3] + 0.2, F[3] + 2.4, ZD, 3, 1, GC);
  railF(11.2, 14.6, F[3] + 0.1);
  V('frente', 14.7, 17.2, F[3] + 0.2, F[3] + 2.4, ZD, 2, 1, GC);
  V('frente', 21.05, 24.0, F[3] + 0.2, F[3] + 2.4, ZD, 3, 1, GL);
  railF(20.95, 24.08, F[3] + 0.1);

  // tall louvre in the brick panel
  const L0 = F[0] + 0.9, L1 = F[2] + 0.4;
  pano('frente', 11.8, 14.1, L0, L1, -0.01, 'liso', 0x141618);
  caja(11.74, 11.82, L0, L1, -0.09, 0, 'metal', FR);
  caja(14.08, 14.16, L0, L1, -0.09, 0, 'metal', FR);
  for (let i = 0; i < 20; i++) {
    const y = L0 + (L1 - L0 - 0.08) * i / 19;
    caja(11.8, 14.1, y, y + 0.08, -0.08, 0, 'metal', 0x34383b);
  }

  // ---------- RIGHT FACADE WINDOWS ----------
  const sillS = (a0, a1, y) => caja(XS - 0.02, XS + 0.07, y - 0.1, y, a0 - 0.06, a1 + 0.06, 'ladrillo', BR2);
  const VS = (a0, a1, y0, y1, nx, ny, g) => { V('der', a0, a1, y0, y1, XS, nx, ny, g); sillS(a0, a1, y0); };
  for (let k = 0; k < 4; k++) {
    VS(1.4, 3.05, F[k] + 0.9, F[k] + 2.4, 2, 1, GL);
    pano('der', 1.45, 3.0, F[k] + 1.33, F[k] + 1.38, XS + 0.05, 'metal', FR);
    if (k < 3) VS(4.2, 6.15, F[k] + 1, F[k] + 2.4, k === 1 ? 4 : 2, 1, k === 0 ? GC : GL);
  }
  for (let k = 0; k < 2; k++) {
    const f = F[k];
    V('der', 7.1, 9.75, f + 0.45, f + 2.4, XD, 2, 1, GC);
    caja(25.0, 25.1, f + 1.02, f + 1.09, 7.15, 9.7, 'metal', FR);
    bloque(25.0, 25.24, f + 0.32, f + 0.42, 7.0, 9.85, 'ladrillo', BR);
    VS(10.7, 12.95, f + 1, f + 2.4, 2, 1, GC);
    VS(13.95, 16.42, f + 1, f + 2.4, 2, 1, GC);
  }
  // storeys 4 and 5
  VS(4.55, 6.95, F[3] + 1.9, F[3] + 2.35, 4, 1, GD);
  V('der', 7.25, 9.0, F[2] + 0.2, F[2] + 2.2, XD, 2, 1, GD);
  V('der', 7.25, 9.0, F[3] + 0.3, F[3] + 2.4, XD, 2, 1, GC);
  railS(7.1, 9.1, F[3] + 0.15);
  V('der', 9.25, 13.1, F[2] + 0.2, F[2] + 2.3, XD, 4, 1, GC);
  V('der', 9.25, 13.1, F[2] + 2.3, F[3] + 2.45, XD, 3, 1, GC);
  for (let i = 1; i < 14; i++) { // blinds
    const y = F[2] + 2.42 + i * 0.19;
    pano('der', 9.35, 13.0, y, y + 0.03, XD + 0.035, 'liso', 0x8f989b);
  }
  caja(25.0, 25.17, F[2] + 0.1, 14.85, 9.08, 9.24, 'metal', FR);
  caja(25.0, 25.17, F[2] + 0.1, 14.85, 13.06, 13.16, 'metal', FR);
  V('der', 13.2, 16.5, F[2] + 0.2, F[2] + 2.4, XD, 2, 1, GC);
  railS(7.1, 16.6, F[2] + 0.15);
  VS(14.0, 16.35, F[3] + 0.65, F[3] + 2.4, 2, 1, GC);
  railS(13.9, 16.45, F[3] + 0.6);
  // vents, notice and service panel
  pano('der', 6.35, 6.85, F[2] + 0.55, F[2] + 0.7, XS + 0.02, 'metal', 0x4b342a);
  pano('der', 6.35, 6.85, F[2] + 2.3, F[2] + 2.45, XS + 0.02, 'metal', 0x4b342a);
  aviso('der', 4.2, 4.85, 4.02, 4.42, XS + 0.03, 'AVISO', {fondo: 0xe3c02f, tinta: 0x222222});
  pano('der', 5.5, 6.3, 4.5, 4.98, XS + 0.02, 'liso', 0xc9ae98);

  // right facade, ground floor
  const gz = [[0.6, 2.4, 2], [4.1, 6.4, 2], [6.9, 9.3, 2], [9.55, 12.9, 3], [13.9, 16.5, 4]];
  for (const g of gz) {
    V('der', g[0], g[1], 1.75, 3.75, 24.8, g[2], 1, GL);
    caja(24.78, 24.88, 2.85, 2.93, g[0], g[1], 'metal', FR);
  }
  caja(24.8, 24.9, 1.6, 1.7, 0.4, 17.5, 'liso', DK2);
  caja(24.8, 25.0, 0, S, 6.5, 6.8, 'liso', DK);
  caja(24.8, 25.0, 0, S, 13.0, 13.7, 'liso', DK);
  aviso('der', 2.75, 3.25, 2.85, 3.0, 24.83, 'EDIFICIO', {fondo: 0xdedede, tinta: 0x222222});

  // ---------- MAIN FACADE, GROUND FLOOR ----------
  // garage
  pano('frente', 0.4, 6.3, 0, S, 3.97, 'liso', 0x1d1e20);
  caja(2.35, 2.65, 0, S, 0.6, 1.0, 'liso', DK2);
  for (let i = 0; i < 14; i++) {
    const y = 0.15 + i * 0.25;
    caja(0.4, 2.35, y, y + 0.09, 0.75, 0.82, 'metal', 0x303236);
    caja(2.65, 6.0, y, y + 0.17, 0.75, 0.82, 'metal', 0x27292c);
  }
  caja(6.0, 6.35, 0, S, 0.4, 1.8, 'liso', DK2);
  aviso('frente', 1.2, 1.75, 1.8, 2.1, 0.72, 'PARQUEADERO', {fondo: 0xe8e4e0, tinta: 0xa03030});
  // glazed lobby front behind planter
  V('frente', 6.8, 10.9, 1.2, 3.6, 1.8, 4, 1, GD);
  V('frente', 11.2, 15.3, 1.2, 3.6, 1.8, 4, 1, GD);
  caja(15.6, 16.2, 0, S, 0.35, 1.8, 'liso', DK);
  // planter and access ramp railing
  caja(7.0, 16.8, 0, 0.95, -0.55, 0.35, 'ladrillo', BR2);
  caja(7.0, 16.2, 0, 0.8, 0.35, 1.8, 'liso', 0x3d4a2c);
  baranda('frente', 7.0, 16.8, 0.95, -0.5, {alto: 0.8, color: 0xa9adb0, cada: 1.4});
  // entrance: landing, stairs, doors
  caja(16.2, 22.2, 0, 1.2, 2.0, 4, 'concreto', 0x77787a);
  caja(16.2, 17.2, 0, 1.2, 0.35, 2.0, 'liso', DK);
  for (let i = 0; i < 7; i++)
    caja(17.2, 22.2, 0, 1.2 * (i + 1) / 8, -0.1 + i * 0.3, 2.0, 'concreto', i % 2 ? 0x7d7e80 : 0x8a8b8c);
  V('frente', 16.4, 18.3, 1.2, 3.7, 4, 2, 2, GL);
  V('frente', 18.4, 20.2, 1.2, 3.7, 4, 2, 1, GL);
  pano('frente', 20.4, 22.2, 1.2, S, 3.98, 'liso', DK2);
  baranda('der', 0.2, 2.0, 1.2, 17.15, {alto: 0.9, color: 0xa9adb0, cada: 0.6});
  aviso('frente', 20.7, 21.5, 2.3, 2.8, 3.95, 'EDIFICIO', {fondo: 0x55585a, tinta: 0xe8e8e8});
  // corner room
  V('frente', 22.55, 24.65, 1.75, 3.7, 0.4, 1, 1, GC);
  caja(22.6, 24.6, 2.8, 2.88, 0.32, 0.42, 'metal', FR);
  caja(22.2, 24.9, 1.55, 1.68, 0.3, 0.42, 'liso', DK2);

  // ---------- LEFT PARTY WALL ----------
  for (let k = 0; k < 4; k++)
    pano('izq', 0.25, 7.6, F[k] - 0.2, F[k] + 0.12, 0.03, 'concreto', 0xc4c1b8);
  pano('izq', 1.9, 2.3, 0, ROOF, 0.025, 'concreto', 0xc4c1b8);

  // ---------- BACK (inferred) ----------
  for (let k = 0; k < 4; k++) {
    const f = F[k];
    V('fondo', 1.2, 2.8, f + 1, f + 2.3, 7.6, 2, 1, GL);
    V('fondo', 5.2, 7.2, f + 1, f + 2.3, 17.6, 2, 1, GL);
    V('fondo', 8.9, 10.9, f + 1, f + 2.3, 17.6, 2, 1, GL);
    V('fondo', 13.4, 15.8, f + 0.8, f + 2.3, 14.2, 3, 1, GL);
    V('fondo', 18.2, 20.2, f + 1, f + 2.3, 17.6, 2, 1, GL);
    V('fondo', 21.8, 23.8, f + 1, f + 2.3, 17.6, 2, 1, GL);
    V('izq', 10.2, 11.8, f + 1, f + 2.3, 4.1, 2, 1, GL);
    pano('fondo', 4.1, 12.15, f - 0.15, f + 0.1, 17.61, 'concreto', 0xc4c1b8);
    pano('fondo', 17.05, 25.0, f - 0.15, f + 0.1, 17.61, 'concreto', 0xc4c1b8);
  }

  // ---------- ROOF ----------
  techo(0.25, 25.0, 0.25, 7.4, ROOF + 0.02, 'concreto', 0x8b8780);
  techo(4.3, 25.0, 7.4, 14.0, ROOF + 0.02, 'concreto', 0x8b8780);
  // glazed terrace enclosure with slanted panes, wrapping the corner
  const CG = 0xd3d5cd, y0 = TOP, y1 = 17.4;
  caja(10, 23.9, ROOF, y1, 1.3, 4.5, 'vidrio', CG);
  caja(21, 23.9, ROOF, y1, 4.5, 9.5, 'vidrio', CG);
  inclinado(10, 23.9, y0, 0.2, y1, 1.3, 'vidrio', CG);
  cuad([23.9, y0, 0.2], [25.0, y0, 0.2], [23.9, y1, 1.3], [23.9, y1, 1.25], 'vidrio', CG);
  cuad([25.0, y0, 0.2], [25.0, y0, 9.5], [23.9, y1, 9.5], [23.9, y1, 1.3], 'vidrio', CG);
  cuad([10, y0, 0.2], [10, 16.85, 0.75], [10, y1, 1.3], [10, y0, 1.3], 'vidrio', CG);
  cuad([25.0, y0, 9.5], [24.45, 16.85, 9.5], [23.9, y1, 9.5], [23.9, y0, 9.5], 'vidrio', CG);
  for (let i = 0; i <= 9; i++) {
    const x = 10 + i * 1.53;
    cuad([x, y0 + 0.03, 0.18], [x + 0.08, y0 + 0.03, 0.18], [x + 0.08, y1 + 0.03, 1.28], [x, y1 + 0.03, 1.28], 'metal', FR);
  }
  for (let i = 0; i <= 5; i++) {
    const z = 1.3 + i * 1.62;
    cuad([25.02, y0 + 0.03, z], [25.02, y0 + 0.03, z + 0.08], [23.92, y1 + 0.03, z + 0.08], [23.92, y1 + 0.03, z], 'metal', FR);
  }
  caja(10, 23.95, y1 - 0.02, y1 + 0.08, 1.25, 1.35, 'metal', FR);
  caja(23.85, 23.95, y1 - 0.02, y1 + 0.08, 1.35, 9.5, 'metal', FR);
  caja(10, 25.05, y0, y0 + 0.07, 0.12, 0.22, 'metal', FR);
  caja(24.98, 25.08, y0, y0 + 0.07, 0.22, 9.5, 'metal', FR);
  // stair and lift housing
  caja(12.6, 16.6, ROOF, 17.6, 8, 12, 'concreto', GR);
  caja(12.5, 16.7, 17.6, 17.75, 7.9, 12.1, 'concreto', 0x8b8780);
  pano('frente', 14, 14.9, ROOF, 17.35, 7.98, 'metal', DK);
}
