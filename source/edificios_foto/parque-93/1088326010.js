export const medidas = { ancho: 40, fondo: 30.8, alto: 21.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3603f, BR2 = 0xb0704e, BRD = 0x7c4530, CO = 0xb9b3a0, CR = 0xcfcbbf;
  const MK = 0x2b2622, GL = 0x9fb0bd, DK = 0x17171a, RO = 0x85807a;
  const F = 0.2, U = 1.4, B = 28, X0 = 0.1, X1 = 39.9;
  const L = [0, 0, 3.3, 6.3, 9.2, 12.1, 15.0]; // floor levels (index = storey)
  const sill = f => L[f] + 0.78, head = f => L[f] + 2.72;

  // underside of an overhang
  const bajo = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);

  // ---------- main masses ----------
  caja(X0, X1, 0, 3.2, 3.0, B, 'ladrillo', BR);
  caja(X0, X1, 0, 3.5, B, 30.6, 'ladrillo', BR);
  techo(X0, X1, B, 30.6, 3.52, 'concreto', RO);
  caja(5.2, 36, 3.2, 18.5, U, B, 'ladrillo', BR);
  caja(X0, 5.2, 3.2, 12.2, U, B, 'ladrillo', BR);
  caja(X0, 5.2, 12.2, 15.1, 3.6, B, 'ladrillo', BR);
  caja(X0, 5.2, 15.1, 18.5, U, B, 'ladrillo', BR);
  caja(36, X1, 3.2, 15.2, U, B, 'ladrillo', BR);
  caja(36, X1, 15.2, 18.5, 6, B, 'ladrillo', BR);
  // stepped front volumes, each with a terrace on top
  caja(4, 15.7, 3.2, 6.7, F, U, 'ladrillo', BR);
  caja(15.7, 23.5, 3.2, 9.6, F, U, 'ladrillo', BR);
  caja(23.5, 36, 3.2, 12.5, F, U, 'ladrillo', BR);
  techo(4, 15.7, F, U, 6.72, 'ladrillo', BR2);
  techo(15.7, 23.5, F, U, 9.62, 'ladrillo', BR2);
  techo(23.5, 36, F, U, 12.52, 'ladrillo', BR2);
  // soldier courses crowning the terraces and at the base of the 2nd floor
  pano('frente', 4, 15.7, 6.45, 6.7, F - 0.02, 'ladrillo', BR2);
  pano('frente', 15.7, 23.5, 9.35, 9.6, F - 0.02, 'ladrillo', BR2);
  pano('frente', 23.5, 36, 12.25, 12.5, F - 0.02, 'ladrillo', BR2);
  caja(4, 36, 3.2, 3.75, F - 0.08, F + 0.1, 'ladrillo', BR2);

  // terrace railings
  const rail = { alto: 0.85, color: 0x1c1c1e, cada: 0.2 };
  baranda('frente', 4.1, 15.7, 6.7, F + 0.1, rail);
  baranda('izq', F + 0.1, U, 6.7, 4.1, rail);
  baranda('frente', 15.75, 23.5, 9.6, F + 0.1, rail);
  baranda('izq', F + 0.1, U, 9.6, 15.8, rail);
  baranda('frente', 23.6, 35.9, 12.5, F + 0.1, rail);
  baranda('izq', F + 0.1, U, 12.5, 23.6, rail);
  baranda('der', F + 0.1, U, 12.5, 35.9, rail);
  // left corner balcony, 5th floor
  techo(X0, 5.2, U, 3.6, 12.22, 'concreto', RO);
  baranda('frente', X0 + 0.1, 5.2, 12.2, U + 0.1, rail);
  baranda('izq', U + 0.1, 3.6, 12.2, X0 + 0.1, rail);
  bajo(X0, 5.2, U, 3.6, 15.09, 'concreto', CO);
  caja(X0, 5.2, 15.1, 15.55, U - 0.08, U + 0.1, 'concreto', CR);
  // right corner terrace, 6th floor
  techo(36, X1, U, 6, 15.22, 'concreto', RO);
  baranda('frente', 36, X1 - 0.1, 15.2, U + 0.1, rail);
  baranda('der', U + 0.1, 6, 15.2, X1 - 0.1, rail);
  pano('frente', 36, X1, 14.95, 15.2, U - 0.02, 'ladrillo', BR2);

  // ---------- windows ----------
  const orla = (a0, a1, y0, y1, p) => {
    pano('frente', a0 - 0.12, a1 + 0.12, y1, y1 + 0.24, p - 0.02, 'ladrillo', BR2);
    pano('frente', a0 - 0.12, a1 + 0.12, y0 - 0.14, y0, p - 0.02, 'ladrillo', BR2);
  };
  const win = (a0, a1, f, p) => {
    const y0 = sill(f), y1 = head(f), ym = y0 + 0.55;
    orla(a0, a1, y0, y1, p);
    ventana('frente', a0, a1, ym, y1, p, { vidrio: GL, marco: MK, nx: 2, ny: 1 });
    ventana('frente', a0, a1, y0, ym, p, { vidrio: GL, marco: MK, grosor: 0.05 });
  };
  const wide = (c, f, p) => {
    const a0 = c - 2.3, a1 = c + 2.3, y0 = sill(f), y1 = head(f), ym = y0 + 0.55;
    orla(a0, a1, y0, y1, p);
    ventana('frente', a0, a0 + 0.35, ym, y1, p, { vidrio: GL, marco: MK, grosor: 0.05 });
    ventana('frente', a0 + 0.35, a1 - 0.35, ym, y1, p, { vidrio: GL, marco: MK });
    ventana('frente', a1 - 0.35, a1, ym, y1, p, { vidrio: GL, marco: MK, grosor: 0.05 });
    ventana('frente', a0, a1, y0, ym, p, { vidrio: GL, marco: MK, nx: 2, ny: 1, grosor: 0.05 });
  };
  const C1 = 12.2, C2 = 27.6;
  for (let f = 2; f <= 6; f++) {
    win(1.4, 3.6, f, f === 5 ? 3.6 : U);
    win(5.5, 7.9, f, f === 2 ? F : U);
    win(16.8, 19.1, f, f <= 3 ? F : U);
    win(20.8, 23.1, f, f <= 3 ? F : U);
    win(32.1, 34.5, f, f <= 4 ? F : U);
    win(36.7, 38.9, f, f === 6 ? 6 : U);
  }
  wide(C1, 2, F); wide(C1, 3, U); wide(C1, 4, U);
  wide(C2, 2, F); wide(C2, 3, F); wide(C2, 4, F); wide(C2, 5, U);
  caja(C1 - 2.4, C1 + 2.4, 9.15, 9.9, U - 0.1, U + 0.1, 'concreto', CR);

  // ---------- projecting bays with corbels and arched crown ----------
  const bay = (c, y0) => {
    const h = 3.9, zf = 0.4, xa = c - h, xb = c + h;
    caja(xa, xb, y0, 18.5, zf, U, 'ladrillo', BR);
    bajo(xa, xb, zf, U, y0 - 0.01, 'concreto', CO);
    for (const [a, b] of [[xa, xa + 1.4], [xb - 1.4, xb]]) {
      caja(a, b, y0, 18.5, zf - 0.15, zf + 0.05, 'ladrillo', BR);
      bajo(a, b, zf - 0.15, zf + 0.05, y0 - 0.01, 'ladrillo', BRD);
      // stepped brick corbels
      const n = 8, hs = 1.5 / n;
      for (let i = 0; i < n; i++) {
        const z = U - (i + 1) * (U - zf + 0.1) / n;
        const y = y0 - 1.5 + i * hs;
        caja(a, b, y, y + hs, z, U + 0.05, 'ladrillo', i % 2 ? BR : BRD);
        bajo(a, b, z, U, y, 'ladrillo', BRD);
      }
      caja(a - 0.05, b + 0.05, 18.5, 18.85, zf - 0.3, U + 0.3, 'concreto', CO);
    }
    // concrete spandrel under the bay windows
    caja(c - 2.5, c + 2.5, y0, y0 + 0.7, zf - 0.1, zf + 0.05, 'concreto', CR);
    // arched crown
    const N = 12, R = 3.0, zb = 5, zc = zf - 0.3;
    const top = t => 18.85 + 1.45 * (1 - t * t);
    for (let i = 0; i < N; i++) {
      const t0 = -1 + 2 * i / N, t1 = -1 + 2 * (i + 1) / N;
      const x0 = c + R * t0, x1 = c + R * t1, a = top(t0), b = top(t1);
      cuad([x0, 18.45, zf - 0.02], [x1, 18.45, zf - 0.02], [x1, b, zf - 0.02], [x0, a, zf - 0.02], 'ladrillo', BR);
      cuad([x0, 18.45, zb], [x1, 18.45, zb], [x1, b, zb], [x0, a, zb], 'ladrillo', BR);
      cuad([x0, a, zc], [x1, b, zc], [x1, b, zb], [x0, a, zb], 'concreto', CO);
      cuad([x0, a - 0.38, zc], [x1, b - 0.38, zc], [x1, b, zc], [x0, a, zc], 'concreto', CO);
      cuad([x0, a - 0.38, zc], [x1, b - 0.38, zc], [x1, b - 0.38, zf], [x0, a - 0.38, zf], 'concreto', CO);
    }
    for (const s of [-1, 1]) {
      const x = c + s * R;
      cuad([x, 18.45, zc], [x, 18.45, zb], [x, 18.85, zb], [x, 18.85, zc], 'concreto', CO);
    }
    // arched window of the 6th floor
    const W = 2.3, yb = 15.78, g = zf - 0.05, m = zf - 0.1;
    const gt = t => 17.75 + 1.35 * (1 - t * t);
    for (let i = 0; i < N; i++) {
      const t0 = -1 + 2 * i / N, t1 = -1 + 2 * (i + 1) / N;
      const x0 = c + W * t0, x1 = c + W * t1, a = gt(t0), b = gt(t1);
      cuad([x0, yb, g], [x1, yb, g], [x1, b, g], [x0, a, g], 'vidrio', GL);
      cuad([x0, a - 0.05, m], [x1, b - 0.05, m], [x1, b + 0.07, m], [x0, a + 0.07, m], 'metal', MK);
      cuad([x0, a + 0.07, m], [x1, b + 0.07, m], [x1, b + 0.07, zf], [x0, a + 0.07, zf], 'metal', MK);
    }
    for (const y of [yb, 16.4, 17.7]) caja(c - W, c + W, y, y + 0.07, m, zf, 'metal', MK);
    for (const x of [c - W, c + W - 0.07]) caja(x, x + 0.07, yb, 17.8, m, zf, 'metal', MK);
    for (const x of [c - W + 0.4, c + W - 0.47]) caja(x, x + 0.06, 16.4, 18.1, m, zf, 'metal', MK);
    caja(c - 0.03, c + 0.03, yb, 16.4, m, zf, 'metal', MK);
    if (y0 < 13) {
      wide(c, 5, zf);
      caja(c - 2.5, c + 2.5, 15.0, 15.72, zf - 0.1, zf + 0.05, 'concreto', CR);
    }
  };
  bay(C1, L[5]);
  bay(C2, L[6]);

  // toothed brick corner on the left edge
  for (let y = 3.5; y < 12; y += 0.36) caja(0.03, 0.35, y, y + 0.18, U - 0.06, U + 0.25, 'ladrillo', BR2);

  // ---------- ground floor ----------
  bajo(X0, X1, U, 3.0, 3.18, 'concreto', 0x8d8778);
  bajo(4, 36, F, U, 3.19, 'concreto', CO);
  caja(4, 8.2, 3.0, 3.2, 0.4, U, 'concreto', CO);
  caja(15.6, 36, 3.0, 3.2, 0.4, U, 'concreto', CO);
  caja(X0, 4, 3.05, 3.3, 1.1, U + 0.1, 'concreto', CO);
  caja(36, X1, 3.05, 3.3, 1.1, U + 0.1, 'concreto', CO);
  const piers = [[X0, 1.2], [7.3, 9.5], [14.4, 17], [19.5, 21], [23, 25.5], [28, 29.8], [32.3, 33.5], [38.5, X1]];
  for (const [a, b] of piers) {
    const z = (a < 4 || b > 36) ? 1.12 : 0.9;
    caja(a, b, 0, 3.2, z, 3.05, 'ladrillo', BR);
    for (let k = 1; k <= 7; k++) {
      if (a === 7.3 && k > 3) continue;
      pano('frente', a, b, k * 0.4, k * 0.4 + 0.045, z - 0.015, 'ladrillo', BRD);
    }
  }
  // garages: dark recess behind iron gates
  const reja = (a, b, y, h, z, cada) => {
    baranda('frente', a, b, y, z, { alto: h, color: 0x202024, cada });
    caja(a, b, y + h * 0.5, y + h * 0.5 + 0.05, z - 0.02, z + 0.03, 'metal', 0x202024);
  };
  for (const [a, b] of [[1.2, 7.3], [33.5, 38.5]]) {
    pano('frente', a, b, 0, 3.15, 2.97, 'metal', DK);
    reja(a, b, 0, 2.95, 1.4, 0.17);
    caja((a + b) / 2 - 0.05, (a + b) / 2 + 0.05, 0, 3.1, 1.36, 1.46, 'metal', 0x202024);
  }
  // ground-floor windows with grilles
  for (const [a, b] of [[17, 19.5], [21, 23], [25.5, 28], [29.8, 32.3]]) {
    caja(a, b, 0, 0.9, 1.25, 3.05, 'ladrillo', BR);
    techo(a, b, 1.25, 3.0, 0.92, 'ladrillo', BR2);
    ventana('frente', a, b, 0.92, 3.0, 2.98, { vidrio: 0x3a434b, marco: MK, nx: 2, ny: 1 });
    reja(a, b, 0.9, 2.05, 1.4, 0.2);
  }
  // entrance: glass doors behind the iron gate
  ventana('frente', 9.5, 14.4, 0.02, 3.0, 2.98, { vidrio: 0x46515a, marco: MK, nx: 4, ny: 1 });
  reja(9.5, 14.4, 0, 2.8, 1.3, 0.17);
  for (const x of [9.5, 10.85, 11.95, 13.05, 14.32]) caja(x, x + 0.08, 0, 3.15, 1.26, 1.36, 'metal', 0x2c3036);
  caja(11.85, 12.15, 1.25, 1.45, 1.22, 1.3, 'metal', 0x4a4a4c);
  // portal lintel with shallow brick arch
  const PZ = -0.3;
  caja(8.2, 15.7, 3.2, 3.95, PZ, F + 0.05, 'ladrillo', BR);
  pano('frente', 8.2, 15.7, 3.7, 3.95, PZ - 0.02, 'ladrillo', BR2);
  for (const [a, b] of [[8.2, 9.1], [14.8, 15.7]]) {
    caja(a, b, 2.8, 3.2, PZ, 0.95, 'ladrillo', BR);
    bajo(a, b, PZ, 0.95, 2.8, 'ladrillo', BRD);
  }
  for (let i = 0; i < 10; i++) {
    const t0 = -1 + i / 5, t1 = -1 + (i + 1) / 5;
    const x0 = 11.95 + 2.85 * t0, x1 = 11.95 + 2.85 * t1;
    const a = 2.82 + 0.34 * (1 - t0 * t0), b = 2.82 + 0.34 * (1 - t1 * t1);
    cuad([x0, a, PZ], [x1, b, PZ], [x1, 3.21, PZ], [x0, 3.21, PZ], 'ladrillo', BR);
    cuad([x0, a, PZ], [x1, b, PZ], [x1, b, U], [x0, a, U], 'ladrillo', BRD);
    cuad([x0, a, PZ - 0.02], [x1, b, PZ - 0.02], [x1, b + 0.12, PZ - 0.02], [x0, a + 0.12, PZ - 0.02], 'ladrillo', BR2);
  }
  // name and address on the brick pier
  const letra = { fondo: BR, tinta: 0x1d1512 };
  aviso('frente', 7.6, 9.2, 2.34, 2.66, 0.87, 'URBINO', letra);
  aviso('frente', 7.6, 9.2, 1.98, 2.3, 0.87, 'CRA 9A', letra);
  aviso('frente', 7.5, 9.3, 1.62, 1.94, 0.87, 'Nº93-51/61', letra);

  // ---------- side and rear facades ----------
  const op = { vidrio: GL, marco: MK, nx: 2, ny: 1 };
  for (let f = 2; f <= 6; f++) {
    for (let k = 0; k < 5; k++) {
      const z = 7.2 + k * 4.2;
      ventana('izq', z, z + 1.8, sill(f), head(f), X0, op);
      ventana('der', z, z + 1.8, sill(f), head(f), X1, op);
      pano('izq', z - 0.1, z + 1.9, head(f), head(f) + 0.22, X0 - 0.02, 'ladrillo', BR2);
      pano('der', z - 0.1, z + 1.9, head(f), head(f) + 0.22, X1 + 0.02, 'ladrillo', BR2);
    }
    rejilla(1, 39, sill(f), head(f), 9, 1, (a0, a1, y0, y1) => {
      const c = (a0 + a1) / 2;
      ventana('fondo', c - 1.15, c + 1.15, y0, y1, B, op);
      pano('fondo', c - 1.25, c + 1.25, y1, y1 + 0.22, B + 0.02, 'ladrillo', BR2);
    }, { margenX: 0, margenY: 0 });
  }
  for (const x of [6, 14, 24, 32]) ventana('fondo', x, x + 2.2, 0.9, 2.7, 30.6, op);

  // ---------- roof ----------
  techo(X0, 36, U, B, 18.52, 'concreto', RO);
  techo(36, X1, 6, B, 18.52, 'concreto', RO);
  caja(X0, 36, 18.45, 18.85, U - 0.2, U + 0.25, 'concreto', CO);
  bajo(X0, 36, U - 0.2, U, 18.45, 'concreto', CO);
  caja(X0, X0 + 0.3, 18.5, 18.85, U, B, 'concreto', CO);
  caja(X1 - 0.3, X1, 18.5, 18.85, 6, B, 'concreto', CO);
  caja(36, X1, 18.5, 18.85, 5.9, 6.3, 'concreto', CO);
  caja(35.75, 36.05, 18.5, 18.85, U, 6.2, 'concreto', CO);
  caja(X0, X1, 18.5, 18.85, B - 0.3, B, 'concreto', CO);
  // stair and lift core, chimneys
  caja(16.8, 23.2, 18.5, 21.2, 13, 19, 'ladrillo', BR);
  caja(16.7, 23.3, 21.2, 21.4, 12.9, 19.1, 'concreto', CO);
  for (const [x, z] of [[2.6, 7], [21.2, 4.5], [34, 9]]) {
    caja(x, x + 1.3, 18.5, 20.9, z, z + 1, 'ladrillo', BR);
    caja(x - 0.08, x + 1.38, 20.9, 21.1, z - 0.08, z + 1.08, 'concreto', CO);
  }
}
