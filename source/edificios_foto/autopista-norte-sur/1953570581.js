export const medidas = { ancho: 17.1, fondo: 23.2, alto: 23.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa8694c, B2 = 0x8f5540, ROJO = 0x7d4239, CORN = 0x5b5249, GRIS = 0x8b8f98;
  const V = 0x9fb4bd, VC = 0xa9bcc0, VO = 0x3c4a50, M = 0x5d625f, MC = 0xb9b4a6, OSC = 0x2c2624, TE = 0x77736c;
  const L = 0.1, R = 16.85, F = 23.0;
  const y0k = k => 4.6 + 2.9 * k;

  // ---------- main volumes ----------
  caja(L, R, 0, 3.3, 7, F, 'ladrillo', B);
  caja(L, R, 3.3, 6.05, 7, F, 'ladrillo', B);
  caja(L, R, 6.05, 7.4, 7, F, 'ladrillo', B);
  caja(L, 6.6, 3.3, 7.4, 0, 7, 'ladrillo', B);
  caja(6.6, R, 6.05, 7.4, 0, 7, 'ladrillo', B);
  caja(L, 6.9, 7.4, 18.1, 0, 3.3, 'ladrillo', B);
  caja(L, R, 7.4, 21.1, 3.3, F, 'ladrillo', B);

  // ---------- ground floor, left: garage void ----------
  caja(L, 0.5, 0, 3.3, 0.5, 7, 'ladrillo', B2);
  pano('frente', 0.5, 4.0, 0, 3.3, 6.97, 'liso', OSC);
  pano('frente', 1.0, 3.6, 0, 2.5, 6.94, 'metal', 0x4a4340);
  techo(0.5, 4.0, 0.5, 7, 0.02, 'concreto', 0x55504a);
  caja(4.0, 6.6, 0, 3.3, 1.7, 7, 'ladrillo', B2);
  caja(4.0, 6.6, 0, 2.35, 0.6, 1.7, 'ladrillo', B);
  caja(5.9, 6.6, 2.35, 3.3, 0.6, 1.7, 'ladrillo', B);
  ventana('frente', 4.1, 5.95, 0.95, 2.2, 0.6, {vidrio: 0x7f8d86, marco: 0x3a3632, grosor: 0.08});
  ventana('izq', 0.75, 1.6, 0.95, 2.2, 4.0, {vidrio: 0x7f8d86, marco: 0x3a3632});
  ventana('der', 2.2, 3.2, 1.6, 2.9, 6.6, {vidrio: V, marco: M, nx: 2});
  caja(3.9, 6.4, 0, 0.25, 0.1, 0.6, 'ladrillo', B2);
  techo(3.95, 6.35, 0.12, 0.6, 0.27, 'liso', 0x4d6534);

  // ---------- recessed entrance with steps ----------
  caja(6.6, 8.1, 0, 0.8, 2.2, 7, 'concreto', 0x9a9184);
  for (let i = 0; i < 4; i++) caja(6.85, 7.9, 0, 0.16 * (i + 1), 0.8 + i * 0.35, 2.2, 'concreto', 0xa39a8b);
  caja(6.6, 6.85, 0, 1.0, 0.4, 2.2, 'ladrillo', B);
  caja(7.9, 8.1, 0, 1.0, 0.4, 2.2, 'ladrillo', B);
  caja(6.6, 8.1, 0.8, 3.3, 5, 7, 'liso', 0x3b3836);
  ventana('frente', 6.75, 7.95, 0.8, 3.0, 5, {vidrio: VO, marco: 0x777b7c, nx: 2});

  // ---------- gray ground-floor wall, planter and letting sign ----------
  caja(8.1, 12.6, 0, 3.3, 2.2, 7, 'liso', GRIS);
  for (let i = 1; i < 4; i++) pano('frente', 8.1, 12.6, i * 0.8, i * 0.8 + 0.03, 2.18, 'liso', 0x6c7078);
  for (let i = 1; i < 3; i++) pano('frente', 8.1 + i * 1.5, 8.13 + i * 1.5, 0, 3.3, 2.18, 'liso', 0x6c7078);
  caja(8.1, 12.4, 0, 0.75, 0.1, 2.2, 'ladrillo', B);
  techo(8.25, 12.25, 0.25, 2.15, 0.77, 'liso', 0x4d6534);
  baranda('frente', 8.15, 12.35, 0.75, 0.15, {alto: 0.2, color: 0x8b9489, cada: 1.4});
  aviso('frente', 11.0, 12.4, 1.65, 2.1, 2.15, 'ARRIENDO', {fondo: 0xc9343a, tinta: 0xffffff});
  aviso('frente', 11.0, 12.4, 1.25, 1.65, 2.15, 'LOCAL / OFICINA', {fondo: 0xc9343a, tinta: 0xffffff});
  aviso('frente', 11.0, 12.4, 0.85, 1.25, 2.15, '317 570 1917', {fondo: 0xc9343a, tinta: 0xffffff});

  // ---------- double-height recessed corner ----------
  caja(12.2, 15.0, 3.3, 6.05, 2.6, 7, 'vidrio', VO);
  caja(12.6, 15.0, 0, 3.3, 2.6, 7, 'vidrio', VO);
  for (let i = 0; i < 4; i++) caja(12.6, 16.0, 0, 0.17 * (i + 1), 0.6 + i * 0.36, 2.6, 'concreto', 0x9c8f80);
  caja(12.62, 12.95, 0.6, 3.3, 2.15, 2.65, 'liso', GRIS);
  caja(14.85, 15.15, 0.6, 3.3, 2.15, 2.65, 'liso', GRIS);
  caja(12.62, 15.15, 2.95, 3.35, 2.15, 2.65, 'liso', GRIS);
  ventana('frente', 12.95, 14.85, 0.68, 2.95, 2.6, {vidrio: 0x66757a, marco: 0xc3c6c6, nx: 2, ny: 2});
  ventana('frente', 12.25, 15.0, 3.4, 6.0, 2.6, {vidrio: VO, marco: M, nx: 3, ny: 2});
  ventana('der', 2.7, 6.95, 0.1, 6.0, 15.0, {vidrio: VO, marco: M, nx: 4, ny: 4});
  ventana('frente', 15.1, 16.75, 0.1, 6.0, 7, {vidrio: VO, marco: M, nx: 2, ny: 4});

  // round concrete column
  {
    const n = 14, cx = 16.35, cz = 0.55, r = 0.36;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a), xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, 0, za], [xb, 0, zb], [xb, 6.05, zb], [xa, 6.05, za], 'concreto', 0x988d80);
    }
  }

  // ---------- second-floor glass box under the brick band ----------
  caja(6.6, 12.2, 3.3, 6.05, 0.25, 7, 'vidrio', 0x86a9bd);
  caja(6.6, 12.25, 3.22, 3.36, 0.2, 7, 'liso', 0x4b4a48);
  for (let i = 0; i <= 5; i++) {
    const x = 6.6 + i * 1.11;
    pano('frente', x, x + 0.05, 3.36, 6.05, 0.23, 'metal', M);
  }
  for (let j = 1; j < 4; j++) pano('frente', 6.6, 12.2, 3.36 + j * 0.67, 3.4 + j * 0.67, 0.22, 'metal', M);

  // ---------- curtain wall with curved corner, storeys 3 to 6 ----------
  const cy0 = 7.4, cy1 = 18.1, gz = 0.3, cx = 15.2, cz = 1.5, rr = 1.2;
  caja(6.9, cx, cy0, cy1, gz, 3.3, 'vidrio', VC);
  caja(cx, cx + rr, cy0, cy1, cz, 3.3, 'vidrio', VC);
  const na = 10, nf = 8, hf = (cy1 - cy0) / nf;
  const arco = (r, i) => {
    const a = (Math.PI / 2) * i / na;
    return [cx + r * Math.sin(a), cz - r * Math.cos(a)];
  };
  for (let i = 0; i < na; i++) {
    const p = arco(rr, i), q = arco(rr, i + 1);
    cuad([p[0], cy0, p[1]], [q[0], cy0, q[1]], [q[0], cy1, q[1]], [p[0], cy1, p[1]], 'vidrio', VC);
    const s = arco(rr + 0.02, i), t = arco(rr + 0.02, i + 1);
    for (let j = 1; j < nf; j++) {
      const y = cy0 + j * hf;
      cuad([s[0], y, s[1]], [t[0], y, t[1]], [t[0], y + 0.035, t[1]], [s[0], y + 0.035, s[1]], 'metal', 0x6d7776);
    }
  }
  for (let j = 1; j < nf; j++) {
    const y = cy0 + j * hf;
    pano('frente', 6.9, cx, y, y + 0.035, gz - 0.02, 'metal', 0x6d7776);
    pano('der', cz, 3.3, y, y + 0.035, cx + rr + 0.02, 'metal', 0x6d7776);
  }
  for (let i = 0; i <= 6; i++) {
    const x = 6.92 + i * (cx - 6.96) / 6;
    pano('frente', x, x + 0.035, cy0, cy1, gz - 0.025, 'metal', 0x6d7776);
  }
  pano('der', cz, cz + 0.04, cy0, cy1, cx + rr + 0.025, 'metal', 0x6d7776);
  pano('der', 2.4, 2.44, cy0, cy1, cx + rr + 0.025, 'metal', 0x6d7776);

  // ---------- top storey ----------
  caja(1.3, 6.9, 18.1, 21.1, 0, 3.3, 'ladrillo', B);
  caja(L, 1.3, 18.1, 21.1, 1.5, 3.3, 'ladrillo', B);
  caja(L, 1.3, 18.1, 18.4, 0, 0.2, 'ladrillo', B2);
  caja(L, 0.3, 18.1, 18.4, 0.2, 1.5, 'ladrillo', B2);
  techo(0.3, 1.3, 0.2, 1.5, 18.12, 'concreto', TE);
  caja(6.9, 11.4, 18.1, 18.7, 0, 3.3, 'ladrillo', B);
  caja(11.4, R, 18.1, 21.1, 0, 3.3, 'ladrillo', B);
  pano('frente', 6.9, R, 18.1, 18.2, -0.02, 'liso', CORN);
  pano('der', 0, 3.3, 18.1, 18.2, R + 0.02, 'liso', CORN);
  caja(6.9, 11.4, 18.7, 21.1, 1.5, 3.3, 'ladrillo', B);
  techo(6.9, 11.4, 0, 1.5, 18.72, 'concreto', 0x8d8478);
  baranda('frente', 6.95, 11.35, 18.7, 0.08, {alto: 1.0, color: 0x35383a, cada: 0.16});
  pano('frente', 6.95, 11.35, 19.15, 19.2, 0.06, 'metal', 0x35383a);

  // stepped cornices
  caja(1.15, 7.0, 20.95, 21.2, -0.14, 3.3, 'liso', 0x6a5f54);
  caja(1.02, 7.1, 21.2, 21.5, -0.28, 3.4, 'liso', CORN);
  caja(11.3, 16.97, 20.95, 21.2, -0.14, 3.3, 'liso', 0x6a5f54);
  caja(11.2, 17.08, 21.2, 21.5, -0.28, 3.4, 'liso', CORN);
  techo(1.2, 6.95, -0.1, 3.3, 21.52, 'concreto', TE);
  techo(11.4, 16.9, -0.1, 3.3, 21.52, 'concreto', TE);

  // central glazed gable
  const gx0 = 7.0, gx1 = 11.3, gm = 9.15, gy = 21.1, gp = 22.8, g = 1.45, gb = 6.5;
  ventana('frente', 7.15, 11.15, 18.75, 21.05, 1.5, {vidrio: V, marco: 0x494c4b, nx: 4, ny: 2});
  cuad([gx0, gy, g], [gx1, gy, g], [gm + 0.05, gp, g], [gm - 0.05, gp, g], 'vidrio', V);
  cuad([gx0, gy, gb], [gx1, gy, gb], [gm + 0.05, gp, gb], [gm - 0.05, gp, gb], 'ladrillo', B);
  for (const s of [-1, 1]) {
    const xe = gm + s * 2.3, ze = 1.1;
    cuad([xe, gy, ze], [gm, gp + 0.2, ze], [gm, gp + 0.2, gb], [xe, gy, gb], 'liso', CORN);
    cuad([xe, gy, ze], [gm, gp + 0.2, ze], [gm, gp - 0.12, ze], [gm + s * 1.88, gy, ze], 'liso', 0x6a5f54);
    cuad([gm + s * 1.88, gy, ze], [gm, gp - 0.12, ze], [gm, gp - 0.12, g], [gm + s * 1.88, gy, g], 'liso', CORN);
  }
  caja(gm - 0.03, gm + 0.03, gy, gp - 0.05, g - 0.04, g + 0.02, 'metal', 0x494c4b);
  // arched mullion
  for (let i = 0; i < 10; i++) {
    const a = Math.PI * i / 10, b = Math.PI * (i + 1) / 10, r1 = 1.05, r2 = 0.98, zz = g - 0.03;
    cuad([gm + r1 * Math.cos(a), gy + r1 * Math.sin(a), zz], [gm + r1 * Math.cos(b), gy + r1 * Math.sin(b), zz],
         [gm + r2 * Math.cos(b), gy + r2 * Math.sin(b), zz], [gm + r2 * Math.cos(a), gy + r2 * Math.sin(a), zz], 'metal', 0x494c4b);
  }

  // ---------- brick facade windows ----------
  const vent = (cara, a0, a1, y0, y1, p, d) => {
    // d: outward direction of the face
    pano(cara, a0 - 0.18, a1 + 0.18, y0 - 0.18, y1 + 0.18, p + d * 0.012, 'ladrillo', B2);
    ventana(cara, a0, a1, y0, y1, p, {vidrio: V, marco: MC, grosor: 0.06});
    if (cara === 'frente') caja(a0 - 0.18, a1 + 0.18, y0 - 0.2, y0 - 0.08, p - 0.07, p, 'ladrillo', B2);
  };
  for (let k = 0; k < 6; k++) {
    const y = y0k(k);
    vent('frente', 1.75, 3.15, y, y + 1.5, 0, -1);
    vent('frente', 4.5, 5.9, y, y + 1.5, 0, -1);
    vent('frente', 0.42, 0.88, y, y + 1.4, k === 5 ? 1.5 : 0, -1);
  }
  vent('frente', 12.6, 13.85, 19.1, 20.5, 0, -1);
  vent('frente', 14.95, 16.2, 19.1, 20.5, 0, -1);

  // orange flower decal in the second-floor window
  for (const q of [[5.3, 5.62], [5.12, 5.42], [5.48, 5.42], [5.19, 5.18], [5.41, 5.18]])
    caja(q[0] - 0.09, q[0] + 0.09, q[1] - 0.09, q[1] + 0.09, -0.075, 0, 'liso', 0xd9603f);

  // front letting banner
  caja(1.45, 6.2, 8.98, 10.32, -0.1, 0, 'liso', 0xe6dcd8);
  aviso('frente', 1.6, 6.05, 9.86, 10.32, -0.12, 'ARRIENDO OFICINA', {fondo: 0xcf4147, tinta: 0xffffff});
  aviso('frente', 1.6, 6.05, 9.42, 9.86, -0.12, '230 m - 585 m', {fondo: 0xcf4147, tinta: 0xffffff});
  aviso('frente', 1.6, 6.05, 8.98, 9.42, -0.12, '317 570 1917', {fondo: 0xcf4147, tinta: 0x2a2020});

  // ---------- right side ----------
  const zs = [4.6, 9.0, 13.4, 17.8];
  for (let k = 0; k < 6; k++) for (let i = 0; i < 4; i++) {
    if (i === 0 && k < 2) continue;
    const y = y0k(k);
    vent('der', zs[i], zs[i] + 1.5, y, y + 1.5, R, 1);
  }
  vent('der', 1.0, 2.3, 19.1, 20.5, R, 1);
  ventana('der', 7.4, 11.6, 0.1, 3.0, R, {vidrio: VO, marco: M, nx: 4, ny: 2});
  ventana('der', 12.6, 16.8, 0.1, 3.0, R, {vidrio: VO, marco: M, nx: 4, ny: 2});
  // vertical banner
  caja(R, R + 0.06, 6.2, 10.12, 4.55, 6.15, 'liso', 0xc9343a);
  const t1 = 'ARRIENDO', t2 = 'OFICINAS', hl = 3.92 / 8;
  for (let i = 0; i < 8; i++) {
    const yb = 10.12 - (i + 1) * hl;
    aviso('der', 4.6, 5.33, yb, yb + hl, R + 0.08, t1[i], {fondo: 0xc9343a, tinta: 0xffffff});
    aviso('der', 5.37, 6.1, yb, yb + hl, R + 0.08, t2[i], {fondo: 0xc9343a, tinta: 0xffffff});
  }

  // ---------- left side: painted blank party wall ----------
  caja(L, 0.45, 21.1, 22.0, 1.5, F, 'ladrillo', B);
  pano('izq', 3.0, F, 0, 22.0, L - 0.03, 'liso', ROJO);
  for (let k = 1; k < 7; k++) pano('izq', 3.0, F, 3.3 + 2.9 * k - 0.05, 3.3 + 2.9 * k, L - 0.045, 'liso', 0x6c372f);
  caja(L - 0.05, 0.5, 22.0, 22.08, 1.45, F, 'concreto', 0x8a8178);

  // ---------- back ----------
  rejilla(1.0, 16.0, 3.3, 20.7, 4, 6, (a0, a1, y0, y1) => {
    const m = (a0 + a1) / 2;
    ventana('fondo', m - 0.8, m + 0.8, y0 + 1.2, y0 + 2.6, F, {vidrio: V, marco: MC, nx: 2});
  });
  pano('fondo', 7.6, 9.2, 0, 2.3, F + 0.03, 'metal', 0x5a5550);
  ventana('fondo', 2.0, 4.6, 1.2, 2.5, F, {vidrio: V, marco: MC, nx: 3});
  ventana('fondo', 12.2, 14.8, 1.2, 2.5, F, {vidrio: V, marco: MC, nx: 3});

  // ---------- roof ----------
  techo(0.45, R - 0.2, 3.4, F - 0.2, 21.13, 'concreto', TE);
  caja(R - 0.2, R, 21.1, 21.6, 3.4, F, 'ladrillo', B);
  caja(0.45, R - 0.2, 21.1, 21.6, F - 0.2, F, 'ladrillo', B);
  caja(R - 0.25, R + 0.05, 21.6, 21.68, 3.4, F + 0.04, 'concreto', 0x8a8178);
  caja(0.45, R - 0.25, 21.6, 21.68, F - 0.24, F + 0.04, 'concreto', 0x8a8178);
  caja(5.5, 9.5, 21.1, 22.9, 12, 16, 'ladrillo', B2);
  techo(5.5, 9.5, 12, 16, 22.92, 'concreto', TE);
  pano('frente', 7.0, 7.9, 21.13, 22.75, 11.97, 'metal', 0x5a5550);
  caja(12, 13.4, 21.1, 21.9, 14, 15.2, 'metal', 0x9a9d9c);
}
