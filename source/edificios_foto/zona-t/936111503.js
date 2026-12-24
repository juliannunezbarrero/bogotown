export const medidas = { ancho: 11.9, fondo: 29.8, alto: 26.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa38d6f, BR2 = 0x8f7657, SL = 0x363b42, SL2 = 0x2b3036, MK = 0x1b1e21;
  const GL = 0xb3bfc3, GL2 = 0x87959c, GD = 0x15191c, RAIL = 0xb9c9cc;
  const H = 2.85, N = 7, S0 = 4.4, F0 = 4.2, ROOF = 24.15, YB = 3.25;
  const g = {vidrio: GL, marco: MK, grosor: 0.06, saliente: 0.05};
  const win = (c, a0, a1, y0, y1, p, o) => ventana(c, a0, a1, y0, y1, p, Object.assign({}, g, o || {}));
  const soffit = (x0, x1, z0, z1, y, col) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- massing ----------
  caja(0.35, 9.5, YB, ROOF, 1.9, 17.6, 'ladrillo', BR);
  caja(0.35, 5.0, YB, ROOF, 1.0, 1.9, 'ladrillo', BR);
  caja(0.35, 9.5, 0, YB, 2.0, 17.6, 'ladrillo', BR);
  caja(0.35, 11.25, 0, ROOF, 17.6, 29.3, 'ladrillo', BR);

  // ---------- ground floor, recessed under the overhang ----------
  caja(0.35, 1.25, 0, YB, 1.2, 2.0, 'ladrillo', BR);
  caja(8.8, 9.5, 0, YB, 1.2, 2.0, 'ladrillo', BR);
  caja(1.25, 8.8, 2.95, YB, 1.6, 2.0, 'ladrillo', BR2);
  caja(1.25, 8.8, 0, 0.18, 1.85, 2.0, 'concreto', 0x4a4a48);
  const gx = [1.25, 3.05, 4.5, 6.7, 8.8];
  for (let i = 0; i < 4; i++) {
    win('frente', gx[i] + 0.06, gx[i + 1] - 0.06, 0.18, 2.95, 2.0, {vidrio: GD, nx: 2, grosor: 0.07});
    if (i > 0) caja(gx[i] - 0.07, gx[i] + 0.07, 0, 2.95, 1.86, 2.0, 'metal', MK);
  }
  soffit(0.35, 4.6, 1.0, 2.0, YB - 0.01, BR2);
  soffit(0.7, 4.25, 0.55, 1.0, YB - 0.01, SL2);
  soffit(4.6, 9.75, 0.15, 2.0, YB - 0.01, SL2);

  // ---------- front, left bay: slate frame ----------
  caja(0.7, 0.95, YB, ROOF + 0.35, 0.55, 1.0, 'liso', SL);
  caja(3.95, 4.25, YB, ROOF + 0.35, 0.55, 1.0, 'liso', SL);
  caja(0.95, 3.95, YB, S0 - 0.03, 0.56, 1.0, 'liso', SL);
  for (let k = 0; k < N; k++) {
    const s = S0 + k * H, t = s + 1.85;
    if (k > 0) caja(0.95, 3.95, s - 0.2, s, 0.68, 1.0, 'ladrillo', BR);
    caja(0.95, 3.95, t, s + 2.3, 0.82, 1.0, 'ladrillo', BR2);
    caja(0.95, 3.95, s + 2.3, s + 2.65, 0.58, 1.0, 'liso', SL);
    soffit(0.95, 3.95, 0.58, 0.82, s + 2.29, SL2);
    if (k === 1) {
      win('frente', 0.95, 1.4, s, s + 0.6, 1.0);
      win('frente', 0.95, 1.4, s + 0.6, t, 1.0);
      win('frente', 1.4, 2.1, s, t, 1.0);
      caja(2.1, 2.25, s, t, 0.72, 1.0, 'liso', SL);
      win('frente', 2.25, 3.5, s, t, 1.0);
      win('frente', 3.5, 3.95, s, s + 0.6, 1.0);
      win('frente', 3.5, 3.95, s + 0.6, t, 1.0);
    } else {
      const splitL = k === 0 || k >= 3;
      if (splitL) {
        win('frente', 0.95, 1.45, s, s + 0.55, 1.0);
        win('frente', 0.95, 1.45, s + 0.55, t, 1.0);
      } else win('frente', 0.95, 1.45, s, t, 1.0);
      win('frente', 1.45, 3.45, s, t, 1.0, {nx: k === 3 ? 2 : 1});
      if (k === 0) win('frente', 3.45, 3.95, s, t, 1.0);
      else {
        win('frente', 3.45, 3.95, s, s + 0.6, 1.0);
        win('frente', 3.45, 3.95, s + 0.6, t, 1.0);
      }
    }
  }

  // ---------- front, right bay: projecting slate box on level 2 ----------
  caja(4.6, 9.75, YB, 4.45, 0.15, 1.9, 'liso', SL);
  caja(4.6, 5.05, 4.45, 6.7, 0.15, 1.9, 'liso', SL);
  caja(9.25, 9.75, 4.45, 6.7, 0.15, 1.9, 'liso', SL);
  caja(4.6, 9.75, 6.7, 7.05, 0.15, 1.9, 'liso', SL);
  caja(5.05, 9.25, 4.45, 6.7, 0.5, 1.9, 'ladrillo', BR);
  caja(5.05, 9.25, 6.32, 6.7, 0.3, 0.5, 'ladrillo', BR2);
  win('frente', 5.05, 5.82, 4.45, 6.32, 0.5);
  win('frente', 5.82, 6.32, 4.45, 4.98, 0.5, {grosor: 0.09});
  win('frente', 5.82, 6.32, 4.98, 6.32, 0.5, {grosor: 0.09});
  win('frente', 6.32, 8.1, 4.45, 6.32, 0.5);
  win('frente', 8.1, 9.25, 4.45, 6.32, 0.5);
  // slate cladding joints
  for (let j = 1; j < 4; j++) {
    pano('frente', 4.6, 9.75, YB + j * 0.3, YB + j * 0.3 + 0.015, 0.14, 'liso', SL2);
    pano('frente', 0.95, 3.95, YB + j * 0.3, YB + j * 0.3 + 0.015, 0.55, 'liso', SL2);
  }
  caja(7.9, 9.4, 3.8, 4.12, 0.1, 0.15, 'metal', 0xb9bcbd);
  aviso('frente', 7.92, 9.38, 3.82, 4.1, 0.09, 'Calle 80   9-69', {fondo: 0xc3c6c7, tinta: 0x25282b});

  // ---------- balconies, levels 3 to 8, and top canopy ----------
  for (let k = 1; k <= N; k++) {
    const f = F0 + k * H;
    if (k > 1) {
      caja(4.95, 9.7, f - 0.35, f, 0.15, 1.9, 'liso', SL);
      soffit(4.95, 9.7, 0.15, 1.9, f - 0.36, SL2);
    }
    if (k === N) break;
    const xl = k === 1 ? 4.7 : 5.02, xr = 9.64;
    baranda('frente', xl, xr, f, 0.22, {alto: 1.0, color: MK, vidrio: RAIL, cada: 0.95});
    baranda('der', 0.22, 1.88, f, xr, {alto: 1.0, color: MK, vidrio: RAIL, cada: 0.9});
    baranda('izq', 0.22, k === 1 ? 0.98 : 0.98, f, xl, {alto: 1.0, color: MK, vidrio: RAIL, cada: 0.9});
    win('frente', 5.1, 5.45, f + 0.04, f + 2.15, 1.9, {vidrio: GL2});
    win('frente', 5.45, 7.2, f + 0.04, f + 2.15, 1.9, {vidrio: GL2, nx: k === 1 ? 1 : 2});
    win('frente', 7.2, 9.3, f + 0.04, f + 2.15, 1.9, {vidrio: k % 2 ? GL : GL2, nx: 3});
    caja(5.0, 9.5, f + 2.15, f + 2.5, 1.75, 1.9, 'ladrillo', BR2);
  }

  // ---------- helpers for the slate window strips ----------
  const block = (c, p, a0, a1, y0, y1, d, m, col) => {
    if (c === 'izq') caja(p - d, p, y0, y1, a0, a1, m, col);
    else if (c === 'der') caja(p, p + d, y0, y1, a0, a1, m, col);
    else caja(a0, a1, y0, y1, p, p + d, m, col); // fondo
  };
  const strip = (c, p, a0, a1, d, k0, open, flip) => {
    const yb = S0 + k0 * H - 0.45;
    block(c, p, a0, a0 + 0.25, yb, ROOF + 0.3, d, 'liso', SL);
    block(c, p, a1 - 0.25, a1, yb, ROOF + 0.3, d, 'liso', SL);
    block(c, p, a0 + 0.25, a1 - 0.25, yb, yb + 0.4, d * 0.9, 'liso', SL);
    const i0 = a0 + 0.25, i1 = a1 - 0.25;
    for (let k = k0; k < N; k++) {
      const s = S0 + k * H, t = s + 1.85;
      block(c, p, i0, i1, s + 2.3, s + 2.7, d * 0.9, 'liso', SL);
      block(c, p, i0, i1, t, s + 2.3, d * 0.4, 'ladrillo', BR2);
      if (open && k % 2 === 1) {
        win(c, i0, i1, s, t, p, {vidrio: 0x3a4348, nx: 2});
        baranda(c, i0, i1, s - 0.15, c === 'izq' ? p - d * 0.7 : p + d * 0.7, {alto: 0.95, color: MK, vidrio: RAIL, cada: 1});
      } else {
        const m = flip ? i1 - 0.6 : i0 + 0.6;
        const n0 = flip ? m : i0, n1 = flip ? i1 : m;
        win(c, flip ? i0 : m, flip ? m : i1, s, t, p);
        win(c, n0, n1, s, s + 0.6, p);
        win(c, n0, n1, s + 0.6, t, p);
      }
    }
  };

  // ---------- left side ----------
  const L = 0.35;
  caja(0.03, L, 0, 3.6, 12.6, 29.3, 'ladrillo', BR);
  caja(0.02, L, 3.6, 3.9, 12.6, 29.3, 'liso', SL);
  caja(L - 0.06, L, 5.4, 7.2, 4.6, 5.15, 'liso', SL);
  win('izq', 4.68, 5.07, 5.5, 7.1, L - 0.06, {vidrio: 0x3a4348});
  strip('izq', L, 8.6, 11.5, 0.31, 0, false, false);
  strip('izq', L, 13.0, 16.0, 0.31, 0, false, false);
  strip('izq', L, 21.6, 24.3, 0.31, 0, true, false);
  for (let k = 0; k < N; k++) {
    const s = S0 + k * H;
    win('izq', 11.9, 12.6, s + 0.2, s + 1.85, L, {vidrio: GL2});
    win('izq', 16.7, 17.7, s, s + 1.85, L);
    win('izq', 19.6, 20.8, s + 0.2, s + 1.85, L, {nx: 2});
    if (k < 4 || k > 5) win('izq', 25.4, 27.4, s, s + 1.85, L, {nx: 2});
  }
  // short slate bay near the back, two upper levels
  {
    const y0 = S0 + 4 * H - 0.35, y1 = S0 + 5 * H + 2.2;
    caja(0.04, L, y0, y1, 25.2, 25.45, 'liso', SL);
    caja(0.04, L, y0, y1, 27.35, 27.6, 'liso', SL);
    caja(0.04, L, y0, y0 + 0.3, 25.45, 27.35, 'liso', SL);
    caja(0.04, L, y1 - 0.3, y1, 25.45, 27.35, 'liso', SL);
    caja(0.06, L, S0 + 4 * H + 1.9, S0 + 5 * H - 0.05, 25.45, 27.35, 'liso', SL);
    for (let k = 4; k < 6; k++) win('izq', 25.45, 27.35, S0 + k * H, S0 + k * H + 1.85, L, {nx: 2});
  }

  // ---------- right side ----------
  strip('der', 9.5, 10.4, 13.8, 0.27, 0, false, true);
  for (let k = 0; k < N; k++) {
    const s = S0 + k * H;
    win('der', 14.5, 15.4, s + 0.2, s + 1.85, 9.5, {vidrio: GL2});
    win('frente', 9.95, 10.95, s + 0.2, s + 1.75, 17.6, {nx: 2});
    win('der', 19.6, 21.2, s + 0.2, s + 1.75, 11.25, {nx: 2});
    win('der', 24.4, 26.4, s + 0.2, s + 1.75, 11.25, {nx: 2});
  }

  // ---------- back ----------
  const B = 29.3;
  strip('fondo', B, 1.7, 4.3, 0.24, 0, false, false);
  for (let k = 0; k < N; k++) {
    const s = S0 + k * H;
    win('fondo', 5.0, 10.4, s, s + 1.8, B, {nx: 4});
    caja(4.8, 10.6, s - 0.2, s - 0.03, B, B + 0.12, 'concreto', 0x9a8d7a);
    win('fondo', 0.65, 1.3, s + 0.4, s + 1.7, B, {vidrio: GL2});
  }
  win('fondo', 5.0, 10.4, 0.2, 2.7, B, {vidrio: GL2, nx: 5});
  caja(2.0, 3.0, 0, 2.3, B, B + 0.06, 'metal', SL2);

  // ---------- roof ----------
  techo(0.35, 9.5, 1.0, 17.6, ROOF + 0.02, 'concreto', 0x8b8a86);
  techo(0.35, 11.25, 17.6, 29.3, ROOF + 0.02, 'concreto', 0x8b8a86);
  const P = ROOF + 0.4;
  caja(0.35, 9.5, ROOF, P, 1.0, 1.2, 'ladrillo', BR);
  caja(0.35, 0.55, ROOF, P, 1.2, 29.3, 'ladrillo', BR);
  caja(9.3, 9.5, ROOF, P, 1.2, 17.6, 'ladrillo', BR);
  caja(9.5, 11.25, ROOF, P, 17.6, 17.8, 'ladrillo', BR);
  caja(11.05, 11.25, ROOF, P, 17.8, 29.3, 'ladrillo', BR);
  caja(0.55, 11.05, ROOF, P, 29.1, 29.3, 'ladrillo', BR);
  baranda('fondo', 0.45, 11.15, P, 29.2, {alto: 0.75, color: MK, vidrio: RAIL, cada: 1.4});
  baranda('izq', 18.0, 29.2, P, 0.45, {alto: 0.75, color: MK, vidrio: RAIL, cada: 1.4});
  baranda('der', 17.7, 29.2, P, 11.15, {alto: 0.75, color: MK, vidrio: RAIL, cada: 1.4});
  // stair and lift core
  caja(3.8, 7.2, ROOF, 26.2, 12.6, 17.2, 'ladrillo', BR);
  caja(3.7, 7.3, 26.2, 26.35, 12.5, 17.3, 'concreto', 0x77756f);
  win('fondo', 4.3, 5.3, ROOF + 0.05, 26.0, 17.2, {vidrio: GL2});
  // brick chimneys
  caja(4.2, 5.0, ROOF, 26.55, 26.6, 27.6, 'ladrillo', BR);
  caja(4.12, 5.08, 26.55, 26.7, 26.52, 27.68, 'concreto', 0x8a7c68);
  caja(9.6, 10.4, ROOF, 26.55, 26.6, 27.6, 'ladrillo', BR);
  caja(9.52, 10.48, 26.55, 26.7, 26.52, 27.68, 'concreto', 0x8a7c68);
  // pergola between the chimneys
  for (const x of [5.2, 9.3]) for (const z of [24.2, 28.0])
    caja(x, x + 0.1, ROOF, 26.0, z, z + 0.1, 'metal', SL2);
  caja(5.1, 9.5, 26.0, 26.14, 24.2, 24.3, 'metal', SL2);
  caja(5.1, 9.5, 26.0, 26.14, 28.0, 28.1, 'metal', SL2);
  for (let i = 0; i < 9; i++)
    caja(5.2 + i * 0.51, 5.28 + i * 0.51, 26.1, 26.22, 24.0, 28.3, 'metal', SL2);
}
