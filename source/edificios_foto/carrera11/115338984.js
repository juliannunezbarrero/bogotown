export const medidas = { ancho: 37.3, fondo: 35.3, alto: 39 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.8, X1 = 36.4, Z0 = 0, Z1 = 32;
  const R = 32.8, H = 39, HB = 36.9;      // glass roof, top of frame, underside of frame beam
  const IN = 0.5;                         // glass recess behind the white frame
  const PW = 4.2, PD = 3.6, PB = 2.2;     // pier width, front pier depth, back pier depth
  const BLANCO = 0xdcdbd7, JUNTA = 0xb2b2af, PERFIL = 0x4b545b, NEGRO = 0x24272a;
  const GA = [0x7f909d, 0x778894, 0x8797a3], GS = [0x647581, 0x5d6d79, 0x6a7b87];
  const GO = [0x2f3a42, 0x28323a, 0x35414a];

  const out = (c, p, d) => (c === 'frente' || c === 'izq') ? p - d : p + d;
  // box attached to a face, projecting d outwards
  const barra = (c, a0, a1, y0, y1, p, d, mat, col) => {
    const q = out(c, p, d), lo = Math.min(p, q), hi = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, lo, hi, mat, col);
    else caja(lo, hi, y0, y1, a0, a1, mat, col);
  };

  // ---------- main glass volume ----------
  const bx0 = X0 + IN, bx1 = X1 - IN, bz0 = Z0 + IN, bz1 = Z1 - IN;
  caja(bx0, bx1, 0, R, bz0, bz1, 'liso', 0x3a444c);
  techo(bx0, bx1, bz0, bz1, R + 0.02, 'concreto', 0x8f908d);

  // ---------- white frame: four piers and ring beam ----------
  caja(X0, X0 + PW, 0, H, Z0, Z0 + PD, 'liso', BLANCO);
  caja(X1 - PW, X1, 0, H, Z0, Z0 + PD, 'liso', BLANCO);
  caja(X0, X0 + PW, 0, H, Z1 - PB, Z1, 'liso', BLANCO);
  caja(X1 - PW, X1, 0, H, Z1 - PB, Z1, 'liso', BLANCO);
  caja(X0 + PW, X1 - PW, HB, H, Z0, Z0 + 2.1, 'liso', BLANCO);
  caja(X0 + PW, X1 - PW, HB, H, Z1 - 2.1, Z1, 'liso', BLANCO);
  caja(X0, X0 + 2.1, HB, H, Z0 + PD, Z1 - PB, 'liso', BLANCO);
  caja(X1 - 2.1, X1, HB, H, Z0 + PD, Z1 - PB, 'liso', BLANCO);

  // cladding joints
  const juntasPilar = (c, a0, a1, p) => {
    const q = out(c, p, 0.012);
    for (let y = 0.75; y < H - 0.2; y += 0.75) pano(c, a0, a1, y, y + 0.025, q, 'liso', JUNTA);
    const n = Math.max(2, Math.round((a1 - a0) / 1.4));
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      pano(c, a - 0.01, a + 0.01, 0, H, q, 'liso', JUNTA);
    }
  };
  juntasPilar('frente', X0, X0 + PW, Z0);
  juntasPilar('frente', X1 - PW, X1, Z0);
  juntasPilar('fondo', X0, X0 + PW, Z1);
  juntasPilar('fondo', X1 - PW, X1, Z1);
  juntasPilar('izq', Z0, Z0 + PD, X0);
  juntasPilar('izq', Z1 - PB, Z1, X0);
  juntasPilar('der', Z0, Z0 + PD, X1);
  juntasPilar('der', Z1 - PB, Z1, X1);
  const juntasViga = (c, a0, a1, p) => {
    const q = out(c, p, 0.012), n = Math.round((a1 - a0) / 1.4);
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      pano(c, a - 0.012, a + 0.012, HB, H, q, 'liso', JUNTA);
    }
    for (let k = 1; k < 3; k++) {
      const y = HB + (H - HB) * k / 3;
      pano(c, a0, a1, y, y + 0.025, q, 'liso', JUNTA);
    }
  };
  juntasViga('frente', X0 + PW, X1 - PW, Z0);
  juntasViga('fondo', X0 + PW, X1 - PW, Z1);
  juntasViga('izq', Z0 + PD, Z1 - PB, X0);
  juntasViga('der', Z0 + PD, Z1 - PB, X1);

  // ---------- curtain wall ----------
  const niveles = [[0, 3.3, 4.0], [4.0, 6.9, 7.6]];
  for (let i = 0; i < 7; i++) {
    const y = 7.6 + i * 3.6;
    niveles.push([y, y + 2.5, y + 3.6]);
  }
  const cortina = (c, a0, a1, p, n) => {
    const w = (a1 - a0) / n, q = out(c, p, 0.02);
    niveles.forEach((nv, f) => {
      for (let i = 0; i < n; i++) {
        const k = (i * 5 + f * 7 + ((i * f) % 4)) % 3;
        const bajo = f < 2;
        const u0 = a0 + i * w, u1 = u0 + w;
        pano(c, u0, u1, nv[0], nv[1], q, 'vidrio', bajo ? GO[k] : GA[k]);
        pano(c, u0, u1, nv[1], nv[2], q, 'vidrio', bajo ? 0x3b4650 : GS[k]);
      }
      barra(c, a0, a1, nv[1] - 0.025, nv[1] + 0.025, p, 0.06, 'metal', PERFIL);
      barra(c, a0, a1, nv[2] - 0.03, nv[2] + 0.03, p, 0.07, 'metal', PERFIL);
    });
    for (let i = 0; i <= n; i++) {
      const a = Math.min(a1 - 0.025, Math.max(a0 + 0.025, a0 + i * w));
      barra(c, a - 0.025, a + 0.025, 0, R, p, 0.08, 'metal', PERFIL);
    }
    barra(c, a0, a1, R - 0.12, R + 0.25, p, 0.1, 'metal', 0x7d868c);
  };
  const FA = X0 + PW, FB = X1 - PW, N = 16, W = (FB - FA) / N;
  cortina('frente', FA, FB, bz0, N);
  cortina('izq', Z0 + PD, Z1 - PB, bx0, 15);
  cortina('der', Z0 + PD, Z1 - PB, bx1, 15);
  cortina('fondo', 15, 22.6, bz1, 4);

  // ---------- rear service volumes ----------
  [[5.1, 15], [22.6, 32.1]].forEach(v => {
    caja(v[0], v[1], 0, R, bz1 - 0.1, 35.1, 'concreto', 0xc3c2bd);
    techo(v[0], v[1], bz1, 35.1, R + 0.03, 'concreto', 0x8f908d);
    niveles.forEach((nv, f) => {
      pano('fondo', v[0], v[1], nv[2] - 0.05, nv[2], 35.115, 'liso', 0x9c9c98);
      if (f === 0) {
        ventana('fondo', v[0] + 3.4, v[0] + 6, 0.05, 2.7, 35.1, {vidrio: 0x303a41, marco: PERFIL, nx: 2});
        return;
      }
      rejilla(v[0] + 0.7, v[1] - 0.7, nv[0] + 0.9, nv[1], 3, 1, (a0, a1, y0, y1) =>
        ventana('fondo', a0, a1, y0, y1, 35.1, {vidrio: 0x667783, marco: PERFIL, nx: 2}), {margenX: 0.35, margenY: 0});
    });
  });

  // ---------- ground floor: shopfront on the right ----------
  const col = i => FA + i * W;
  for (let i = 10; i < 16; i++)
    ventana('frente', col(i) + 0.03, col(i + 1) - 0.03, 0.35, 3.25, bz0 - 0.03,
      {vidrio: 0x8d9b9d, marco: 0x30373c, grosor: 0.05, saliente: 0.07});
  // warm interior wall tone behind the darker left panes
  pano('frente', col(2) + 0.05, col(3) - 0.05, 0.4, 3.2, bz0 - 0.035, 'vidrio', 0x4d3b22);
  // horizontal frosted lines on the left and entrance glazing
  const E0 = col(4), E1 = col(9);

  // ---------- entrance: double-height glass screen, doors, steel portal ----------
  const pe = bz0 - 0.3;
  caja(E0, E1, 0, 6.9, pe, bz0, 'liso', 0x2b2426);
  for (let i = 0; i < 5; i++) {
    const a = E0 + i * W, b = a + W;
    pano('frente', a, b, 3.1, 4.0, pe - 0.015, 'vidrio', 0x38434b);
    pano('frente', a, b, 4.0, 6.9, pe - 0.015, 'vidrio', i % 2 ? 0x30282c : 0x292d33);
    const puerta = i === 2 || i === 3;
    ventana('frente', a + 0.02, b - 0.02, 0.4, 3.05, pe,
      {vidrio: puerta ? 0x14181b : 0x424e55, marco: 0xaeb4b6, grosor: 0.05, saliente: 0.06, nx: puerta ? 2 : 1});
    if (!puerta) for (let k = 0; k < 3; k++)
      pano('frente', a + 0.08, b - 0.08, 1.2 + k * 0.13, 1.26 + k * 0.13, pe - 0.04, 'liso', 0xc9cfd1);
    // point fixings
    [3.95, 5.4, 6.7].forEach(y => barra('frente', a + 0.1, a + 0.18, y, y + 0.08, pe, 0.07, 'metal', 0xb9bec0));
  }
  for (let i = 0; i <= 5; i++) {
    const a = Math.min(E1 - 0.03, Math.max(E0 + 0.03, E0 + i * W));
    barra('frente', a - 0.03, a + 0.03, 3.1, 6.9, pe, 0.08, 'metal', PERFIL);
  }
  barra('frente', E0, E1, 3.05, 3.2, pe, 0.3, 'metal', 0xc4c8c9);
  barra('frente', E0, E1, 6.84, 6.94, pe, 0.1, 'metal', PERFIL);
  barra('frente', E0, E0 + 0.1, 0.4, 3.1, pe, 0.15, 'metal', 0xc4c8c9);
  barra('frente', E1 - 0.1, E1, 0.4, 3.1, pe, 0.15, 'metal', 0xc4c8c9);

  // ---------- black granite plinth, water mirror, deck and ramp ----------
  const D0 = E0 - 0.6, D1 = E1 + 1.6, RA = D0 - 3.4;
  const estanque = (a0, a1) => {
    caja(a0, a1, 0, 0.22, -1.2, bz0, 'liso', 0x1d2326);
    pano('frente', a0, a1, 0, 0.22, -1.21, 'liso', NEGRO);
    techo(a0, a1, -1.05, -0.01, 0.24, 'vidrio', 0x2c373b);
    caja(a0, a1, 0, 0.42, -1.3, -1.05, 'liso', NEGRO);
  };
  estanque(X0, RA);
  estanque(D1, X1);
  caja(RA, D0, 0, 0.22, -0.3, bz0, 'liso', 0x1d2326);
  caja(D0, D1, 0, 0.4, -1.15, bz0, 'concreto', 0x77736f);
  caja(D0, D1, 0, 0.2, -1.48, -1.15, 'concreto', 0x5a5754);
  // ramp rising towards the deck
  cuad([RA, 0.02, -1.3], [D0, 0.4, -1.3], [D0, 0.4, -0.3], [RA, 0.02, -0.3], 'concreto', 0x7f7b77);
  cuad([RA, 0, -1.3], [D0, 0, -1.3], [D0, 0.4, -1.3], [RA, 0.02, -1.3], 'liso', NEGRO);
  [-1.28, -0.34].forEach(z => {
    for (let i = 0; i <= 3; i++) {
      const x = RA + 0.05 + (D0 - RA - 0.1) * i / 3, y = 0.4 * i / 3;
      caja(x - 0.025, x + 0.025, 0, y + 0.95, z, z + 0.05, 'metal', 0x3a3d40);
    }
    [0.5, 0.92].forEach(h => cuad([RA, h, z], [D0, h + 0.4, z], [D0, h + 0.46, z], [RA, h + 0.06, z], 'metal', 0x3a3d40));
  });
  baranda('frente', E1 + 0.3, D1 - 0.05, 0.4, -1.05, {alto: 0.9, color: 0x3a3d40, cada: 0.7});
  // dark base strips along the sides
  barra('izq', Z0 + PD, Z1 - PB, 0, 0.35, bx0, 0.45, 'liso', NEGRO);
  barra('der', Z0 + PD, Z1 - PB, 0, 0.35, bx1, 0.45, 'liso', NEGRO);

  // ---------- signs ----------
  aviso('frente', 26.6, 33.8, 37.2, 38.75, Z0 - 0.04, 'Semana', {fondo: BLANCO, tinta: 0x4a4650});
  aviso('frente', 33.1, 34.7, 2.35, 2.7, Z0 - 0.03, '77A-49/65', {fondo: BLANCO, tinta: 0x55575a});

  // ---------- roof ----------
  // louvred plant screens behind the front parapet
  const persiana = (c, a0, a1, p, h) => {
    barra(c, a0, a1, R, R + h, p, -0.25, 'metal', 0x69737a);
    for (let y = R + 0.3; y < R + h; y += 0.25)
      barra(c, a0, a1, y, y + 0.07, p, 0.07, 'metal', 0x8b959b);
  };
  persiana('frente', FA, FA + 10.4, bz0 + 0.5, 1.7);
  persiana('frente', FB - 8.7, FB, bz0 + 0.5, 1.7);
  persiana('izq', Z0 + PD, 17, bx0 + 0.5, 1.7);
  baranda('izq', 17, Z1 - PB, R, bx0 + 0.3, {alto: 1.1, color: 0x7d868c, vidrio: 0x8799a3});
  baranda('frente', FA + 10.4, FB - 8.7, R, bz0 + 0.3, {alto: 1, color: 0x7d868c, vidrio: 0x8799a3});
  baranda('fondo', 15, 22.6, R, bz1 - 0.3, {alto: 1, color: 0x7d868c, cada: 0.6});
  // white parapet blocks on the right side
  caja(bx1 - 0.8, bx1 - 0.3, R, R + 1.1, Z0 + PD, Z1 - PB, 'liso', 0xc9c9c5);
  [9, 16.5, 24].forEach(z => caja(bx1 - 1.5, bx1 - 0.2, R, R + 2.3, z, z + 1.4, 'liso', BLANCO));
  // lift overrun and machinery
  caja(12.5, 24.5, R, R + 3.1, 13, 23.5, 'concreto', 0xbdbdb8);
  techo(12.3, 24.7, 12.8, 23.7, R + 3.12, 'concreto', 0x858683);
  pano('frente', 14, 17, R + 0.7, R + 2.5, 12.98, 'metal', 0x747d83);
  pano('frente', 20, 23, R + 0.7, R + 2.5, 12.98, 'metal', 0x747d83);
  pano('der', 16, 17.1, R, R + 2.2, 24.52, 'metal', 0x656d72);
  for (let i = 0; i < 3; i++) {
    caja(7 + i * 7.5, 10 + i * 7.5, R, R + 1.5, 25.5, 28, 'metal', 0x9aa1a4);
    techo(7.4 + i * 7.5, 9.6 + i * 7.5, 25.9, 27.6, R + 1.52, 'metal', 0x4e5559);
  }
}
